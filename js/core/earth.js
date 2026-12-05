import * as THREE from "../vendor/three.module.js";
import { LAND_RINGS } from "../data/land.js";
import { latLonToVec3, pointInPolygon, mulberry32 } from "./util.js";

// ─────────────────────────────────────────────────────────────────
// Earth — ocean sphere, dot-matrix landmass, graticule, atmosphere
// glow, and a starfield. Land dots are generated once at load by
// grid-sampling the simplified Natural Earth coastline polygons.
// ─────────────────────────────────────────────────────────────────
export class Earth {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);

    this._ocean();
    this._graticule();
    this._landDots();
    this._atmosphere();
    this._stars();
  }

  _ocean() {
    const geo = new THREE.SphereGeometry(0.999, 96, 96);
    const mat = new THREE.MeshPhongMaterial({
      color: 0x0d1826,
      emissive: 0x060b14,
      specular: 0x24405e,
      shininess: 14,
    });
    this.ocean = new THREE.Mesh(geo, mat);
    this.group.add(this.ocean);

    const key = new THREE.DirectionalLight(0xcfe0ff, 1.15);
    key.position.set(6, 3.5, 4);
    this.group.add(key);
    const rim = new THREE.DirectionalLight(0x6a5326, 0.35);
    rim.position.set(-6, -2, -4);
    this.group.add(rim);
    this.group.add(new THREE.AmbientLight(0x2a3a52, 0.85));
  }

  _graticule() {
    const r = 1.0004;
    const pts = [];
    // meridians every 15°
    for (let lng = -180; lng < 180; lng += 15) {
      for (let lat = -84; lat < 84; lat += 4) {
        const a = latLonToVec3(lat, lng, r);
        const b = latLonToVec3(Math.min(84, lat + 4), lng, r);
        pts.push(a, b);
      }
    }
    // parallels every 15°
    for (let lat = -75; lat <= 75; lat += 15) {
      for (let lng = -180; lng < 180; lng += 4) {
        const a = latLonToVec3(lat, lng, r);
        const b = latLonToVec3(lat, lng + 4, r);
        pts.push(a, b);
      }
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: 0x24344a, transparent: true, opacity: 0.28 });
    this.group.add(new THREE.LineSegments(geo, mat));
  }

  _landDots() {
    const rng = mulberry32(1337);
    const positions = [];
    const shades = [];
    const STEP = 1.6; // degrees
    for (const rings of LAND_RINGS) {
      for (const ring of rings) {
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const [x, y] of ring) {
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
        const n = Math.max(2, Math.round((maxX - minX) / STEP));
        const m = Math.max(2, Math.round((maxY - minY) / STEP));
        for (let i = 0; i <= n; i++) {
          for (let j = 0; j <= m; j++) {
            const lng = minX + ((i + 0.5) / (n + 1)) * (maxX - minX) + (rng() - 0.5) * STEP * 0.5;
            const lat = minY + ((j + 0.5) / (m + 1)) * (maxY - minY) + (rng() - 0.5) * STEP * 0.5;
            if (lng < -180 || lng > 180 || lat < -85 || lat > 85) continue;
            if (!pointInPolygon(lng, lat, ring)) continue;
            const v = latLonToVec3(lat, lng, 1.0022 + rng() * 0.0016);
            positions.push(v.x, v.y, v.z);
            const s = 0.72 + rng() * 0.5;
            shades.push(s);
          }
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute("aShade", new THREE.Float32BufferAttribute(shades, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: { uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) } },
      vertexShader: /* glsl */`
        attribute float aShade;
        varying float vShade;
        uniform float uPixelRatio;
        void main() {
          vShade = aShade;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (1.7 * aShade + 0.55) * uPixelRatio * (2.4 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        varying float vShade;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.18, d);
          if (a < 0.03) discard;
          vec3 col = mix(vec3(0.22, 0.28, 0.36), vec3(0.40, 0.49, 0.60), vShade * 0.8);
          gl_FragColor = vec4(col, a * (0.62 + 0.38 * vShade));
        }`,
      transparent: true,
      depthWrite: false,
    });
    this.land = new THREE.Points(geo, mat);
    this.land.renderOrder = 1;
    this.group.add(this.land);
  }

  _atmosphere() {
    const geo = new THREE.SphereGeometry(1.17, 64, 64);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0x2f7fc4) },
        c: { value: 0.62 },
        p: { value: 3.6 },
      },
      vertexShader: /* glsl */`
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uColor;
        uniform float c;
        uniform float p;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(c - dot(vNormal, vec3(0.0, 0.0, 1.0)), p);
          intensity = clamp(intensity, 0.0, 1.0);
          gl_FragColor = vec4(uColor * intensity, intensity * 0.85);
        }`,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      transparent: true,
      depthWrite: false,
    });
    this.glow = new THREE.Mesh(geo, mat);
    this.group.add(this.glow);

    // inner rim light on the limb
    const geo2 = new THREE.SphereGeometry(1.008, 64, 64);
    const mat2 = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color(0x59c7f0) } },
      vertexShader: /* glsl */`
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        uniform vec3 uColor;
        varying vec3 vNormal;
        varying vec3 vView;
        void main() {
          float rim = 1.0 - abs(dot(vNormal, vView));
          float intensity = pow(rim, 4.5);
          gl_FragColor = vec4(uColor * intensity, intensity * 0.5);
        }`,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.rim = new THREE.Mesh(geo2, mat2);
    this.group.add(this.rim);
  }

  _stars() {
    const rng = mulberry32(77);
    const n = 1400;
    const pos = new Float32Array(n * 3);
    const sz = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const u = rng() * 2 - 1;
      const t = rng() * Math.PI * 2;
      const r = 55 + rng() * 20;
      const s = Math.sqrt(1 - u * u);
      pos[i * 3] = r * s * Math.cos(t);
      pos[i * 3 + 1] = r * u;
      pos[i * 3 + 2] = r * s * Math.sin(t);
      sz[i] = 0.4 + rng() * 1.4;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("aSize", new THREE.Float32BufferAttribute(sz, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) } },
      vertexShader: /* glsl */`
        attribute float aSize;
        uniform float uPixelRatio;
        varying float vA;
        void main() {
          vA = aSize;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * 1.6;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */`
        varying float vA;
        void main() {
          vec2 c = gl_PointCoord - 0.5;
          float d = length(c);
          float a = smoothstep(0.5, 0.1, d) * (0.25 + 0.3 * vA);
          if (a < 0.02) discard;
          gl_FragColor = vec4(0.72, 0.80, 0.92, a);
        }`,
      transparent: true,
      depthWrite: false,
    });
    this.stars = new THREE.Points(geo, mat);
    this.group.add(this.stars);
  }
}