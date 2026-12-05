import * as THREE from "../vendor/three.module.js";
import { ROUTES } from "../data/routes.js";
import { latLonToVec3, slerpUnit } from "./util.js";

// ─────────────────────────────────────────────────────────────────
// RouteLayer — glowing trade/migration arcs with travelling pulses.
// Gold for trade, electric blue for migrations. Visibility is gated
// by each route's active year range.
// ─────────────────────────────────────────────────────────────────
export class RouteLayer {
  constructor(scene) {
    this.group = new THREE.Group();
    scene.add(this.group);
    this.routes = [];
    this.time = 0;

    for (const route of ROUTES) {
      this._buildRoute(route);
    }
  }

  _buildRoute(route) {
    const pts = [];
    const n = route.via.length;
    for (let i = 0; i < n - 1; i++) {
      const a = latLonToVec3(route.via[i][1], route.via[i][0], 1).normalize();
      const b = latLonToVec3(route.via[i + 1][1], route.via[i + 1][0], 1).normalize();
      const segs = 10;
      for (let s = 0; s < segs; s++) {
        const t = s / segs;
        const v = slerpUnit(a, b, t);
        const lift = 1.018 + 0.05 * Math.sin(Math.PI * t) * Math.min(1, a.distanceTo(b) * 1.4);
        pts.push(v.clone().multiplyScalar(lift));
      }
    }
    const last = latLonToVec3(route.via[n - 1][1], route.via[n - 1][0], 1).normalize();
    pts.push(last.multiplyScalar(1.018));

    const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.35);
    const tube = new THREE.TubeGeometry(curve, 160, 0.0016, 5, false);

    const isTrade = route.kind === "trade";
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uActive: { value: 0 },
        uColor: { value: new THREE.Color(isTrade ? 0xd9b45b : 0x59c7f0) },
        uSpeed: { value: isTrade ? 0.055 : 0.04 },
        uRepeat: { value: isTrade ? 2.0 : 1.4 },
      },
      vertexShader: /* glsl */`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: /* glsl */`
        uniform float uTime;
        uniform float uActive;
        uniform vec3 uColor;
        uniform float uSpeed;
        uniform float uRepeat;
        varying vec2 vUv;
        void main() {
          float f = fract(uTime * uSpeed - vUv.x * uRepeat);
          float head = pow(max(0.0, 1.0 - f), 9.0);
          float base = 0.22;
          float a = uActive * (base + head * 1.1);
          if (a < 0.015) discard;
          gl_FragColor = vec4(uColor * (0.55 + head * 1.6), a);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const mesh = new THREE.Mesh(tube, mat);
    mesh.renderOrder = 2;
    this.group.add(mesh);
    this.routes.push({ data: route, mesh, mat, active: 0 });
  }

  update(dt, year) {
    this.time += dt;
    for (const r of this.routes) {
      const d = r.data;
      const target = year >= d.from && year <= d.to ? 1 : 0;
      r.active += (target - r.active) * Math.min(1, dt * 3.2);
      r.mat.uniforms.uTime.value = this.time;
      r.mat.uniforms.uActive.value = r.active;
      r.mesh.visible = r.active > 0.01;
    }
  }

  setYearUniformOnly(year) {
    for (const r of this.routes) {
      const d = r.data;
      const target = year >= d.from && year <= d.to ? 1 : 0;
      r.mat.uniforms.uActive.value = target;
      r.mesh.visible = target > 0;
    }
  }
}