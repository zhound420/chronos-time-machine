import * as THREE from "../vendor/three.module.js";
import { CITIES } from "../data/cities.js";
import { latLonToVec3, samplePolygon, mulberry32, clamp } from "./util.js";

// Tone palette indices used by the territory shader.
export const TONES = ["gold", "amber", "bronze", "steel", "teal", "blue"];
const TONE_COLORS = [
  [0.93, 0.76, 0.40], // gold
  [0.92, 0.56, 0.26], // amber
  [0.86, 0.55, 0.42], // bronze
  [0.58, 0.75, 0.90], // steel
  [0.38, 0.80, 0.74], // teal
  [0.36, 0.80, 0.98], // blue (hypothetical)
];

const TERRITORY_VERT = /* glsl */`
  attribute float aBirth;
  attribute float aDeath;
  attribute float aTone;
  attribute float aSeed;
  uniform float uYear;
  uniform float uPixelRatio;
  uniform float uSizeScale;
  uniform vec3 uColors[6];
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSeed;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float fadeIn = smoothstep(aBirth - 6.0, aBirth + 22.0, uYear);
    float fadeOut = 1.0 - smoothstep(aDeath - 14.0, aDeath + 10.0, uYear);
    vAlpha = fadeIn * fadeOut;
    int idx = int(aTone + 0.5);
    vColor = uColors[idx];
    vSeed = aSeed;
    float size = (1.55 + aSeed * 1.25) * uSizeScale;
    gl_PointSize = size * uPixelRatio * (2.55 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }`;

const TERRITORY_FRAG = /* glsl */`
  uniform float uHypo;
  varying float vAlpha;
  varying vec3 vColor;
  varying float vSeed;
  void main() {
    if (vAlpha < 0.02) discard;
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    float a = smoothstep(0.5, 0.12, d) * vAlpha * (0.5 + 0.5 * vSeed);
    if (a < 0.02) discard;
    vec3 col = vColor;
    if (uHypo > 0.5) a *= 0.9;
    gl_FragColor = vec4(col, a * 0.85);
  }`;

function makeTerritoryMaterial(hypo) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uYear: { value: -3000 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      uSizeScale: { value: hypo ? 1.15 : 1.0 },
      uHypo: { value: hypo ? 1 : 0 },
      uColors: { value: TONE_COLORS.map((c) => new THREE.Vector3(...c)) },
    },
    vertexShader: TERRITORY_VERT,
    fragmentShader: TERRITORY_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

// ─────────────────────────────────────────────────────────────────
// TerritoryLayer — all civilization dot clouds + hypothetical overlays.
// ─────────────────────────────────────────────────────────────────
export class TerritoryLayer {
  constructor(scene, civs) {
    this.scene = scene;
    this.civs = civs;
    this.civById = new Map(civs.map((c) => [c.id, c]));
    this.pointCiv = [];   // point index → civ id
    this.centroids = new Map(); // civ id → {lat, lng}

    this.group = new THREE.Group();
    scene.add(this.group);

    this._build();
    this._buildCities();
  }

  _build() {
    const rng = mulberry32(4242);
    const positions = [], births = [], deaths = [], tones = [], seeds = [];
    const STEP = 1.05;

    for (const civ of this.civs) {
      const toneIdx = Math.max(0, TONES.indexOf(civ.tone || "gold"));
      const cx = [], cy = [], cz = [];
      for (const era of civ.eras) {
        for (const ring of era.polys) {
          const pts = samplePolygon(ring, STEP, rng);
          for (const [lng, lat, seed] of pts) {
            const v = latLonToVec3(lat, lng, 1.012 + rng() * 0.005);
            positions.push(v.x, v.y, v.z);
            births.push(era.from);
            deaths.push(era.to);
            tones.push(toneIdx);
            seeds.push(seed);
            this.pointCiv.push(civ.id);
            cx.push(v.x); cy.push(v.y); cz.push(v.z);
          }
        }
      }
      if (cx.length) {
        const lat = 90 - (Math.acos(clamp(cy.reduce((a, b) => a + b, 0) / cx.length, -1, 1)) * 180) / Math.PI;
        const lng = (Math.atan2(cx.reduce((a, b) => a + b, 0) / cx.length, cz.reduce((a, b) => a + b, 0) / cx.length) * 180) / Math.PI;
        this.centroids.set(civ.id, { lat, lng });
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("aBirth", new THREE.Float32BufferAttribute(births, 1));
    geo.setAttribute("aDeath", new THREE.Float32BufferAttribute(deaths, 1));
    geo.setAttribute("aTone", new THREE.Float32BufferAttribute(tones, 1));
    geo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));

    this.material = makeTerritoryMaterial(false);
    this.points = new THREE.Points(geo, this.material);
    this.points.renderOrder = 3;
    this.group.add(this.points);
    this.count = positions.length / 3;
  }

  // ── cities: grow with population, fade when abandoned ──
  _buildCities() {
    const positions = [], births = [], peaks = [], pops = [], deaths = [], seeds = [];
    for (const city of CITIES) {
      const v = latLonToVec3(city.lat, city.lng, 1.024);
      positions.push(v.x, v.y, v.z);
      births.push(city.founded);
      peaks.push(city.peakYear);
      pops.push(clamp(Math.log10(Math.max(1000, city.peakPop)) / 6, 0.2, 1));
      deaths.push(city.decline || 4000);
      seeds.push((city.name.length * 37 % 100) / 100);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("aBirth", new THREE.Float32BufferAttribute(births, 1));
    geo.setAttribute("aPeak", new THREE.Float32BufferAttribute(peaks, 1));
    geo.setAttribute("aPop", new THREE.Float32BufferAttribute(pops, 1));
    geo.setAttribute("aDeath", new THREE.Float32BufferAttribute(deaths, 1));
    geo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uYear: { value: -3000 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
      },
      vertexShader: /* glsl */`
        attribute float aBirth;
        attribute float aPeak;
        attribute float aPop;
        attribute float aDeath;
        attribute float aSeed;
        uniform float uYear;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vGlow;
        void main() {
          float born = smoothstep(aBirth - 2.0, aBirth + 30.0, uYear);
          float grown = smoothstep(aBirth, aPeak, uYear);
          float died = 1.0 - smoothstep(aDeath, aDeath + 220.0, uYear);
          float pop = born * grown * died * (0.35 + 0.65 * aPop);
          vAlpha = born * died;
          vGlow = pop;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float size = 2.2 + 6.5 * pop;
          gl_PointSize = size * uPixelRatio * (2.55 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        varying float vAlpha;
        varying float vGlow;
        void main() {
          if (vAlpha < 0.02) discard;
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float core = smoothstep(0.16, 0.02, d);
          float halo = smoothstep(0.5, 0.05, d) * 0.55;
          float a = (core + halo * vGlow) * vAlpha;
          if (a < 0.02) discard;
          vec3 col = mix(vec3(0.98, 0.90, 0.72), vec3(1.0, 0.85, 0.5), vGlow);
          gl_FragColor = vec4(col, a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.cityPoints = new THREE.Points(geo, mat);
    this.cityPoints.renderOrder = 4;
    this.group.add(this.cityPoints);
    this.cityMaterial = mat;
  }

  setYear(year) {
    this.material.uniforms.uYear.value = year;
    this.cityMaterial.uniforms.uYear.value = year;
    if (this.hypoMaterial) this.hypoMaterial.uniforms.uYear.value = year;
  }

  // ── hypothetical overlay (Butterfly Effect mode) ──
  setHypothesis(patch) {
    if (this.hypoPoints) {
      this.group.remove(this.hypoPoints);
      this.hypoPoints.geometry.dispose();
      this.hypoPoints = null;
      this.hypoMaterial = null;
    }
    if (!patch) return;
    const rng = mulberry32(9001);
    const positions = [], births = [], deaths = [], tones = [], seeds = [];
    for (const era of patch.eras) {
      for (const ring of era.polys) {
        const pts = samplePolygon(ring, 1.05, rng);
        for (const [lng, lat, seed] of pts) {
          const v = latLonToVec3(lat, lng, 1.016 + rng() * 0.005);
          positions.push(v.x, v.y, v.z);
          births.push(era.from);
          deaths.push(era.to);
          tones.push(5);
          seeds.push(seed);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("aBirth", new THREE.Float32BufferAttribute(births, 1));
    geo.setAttribute("aDeath", new THREE.Float32BufferAttribute(deaths, 1));
    geo.setAttribute("aTone", new THREE.Float32BufferAttribute(tones, 1));
    geo.setAttribute("aSeed", new THREE.Float32BufferAttribute(seeds, 1));
    this.hypoMaterial = makeTerritoryMaterial(true);
    this.hypoPoints = new THREE.Points(geo, this.hypoMaterial);
    this.hypoPoints.renderOrder = 5;
    this.group.add(this.hypoPoints);
  }
}