import * as THREE from "../vendor/three.module.js";
import { clamp, easeInOutCubic, DEG2RAD } from "./util.js";

// ─────────────────────────────────────────────────────────────────
// SceneApp — renderer, camera, custom orbit controls with inertia,
// cinematic fly-to tweens, and the render pass API (used by compare mode).
// ─────────────────────────────────────────────────────────────────
export class SceneApp {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x0a0d13, 1);

    this.scene = new THREE.Scene();
    this.scene.fog = null;

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.05, 200);

    // spherical camera state
    this.sph = { r: 2.9, phi: 74 * DEG2RAD, theta: 20 * DEG2RAD };
    this.target = { r: 2.9, phi: 74 * DEG2RAD, theta: 20 * DEG2RAD };
    this.vel = { phi: 0, theta: 0 };

    this.tween = null;       // camera fly tween
    this.idle = 0;           // seconds since last interaction
    this.autoRotate = true;
    this.onInteract = null;  // callback

    this._pointers = new Map();
    this._pinchDist = 0;
    this._dragging = false;

    this._bindEvents();
    this.resize();
    this.updateCamera(0);
  }

  _bindEvents() {
    const c = this.canvas;
    c.addEventListener("pointerdown", (e) => {
      c.setPointerCapture(e.pointerId);
      this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this._pointers.size === 2) {
        const [a, b] = [...this._pointers.values()];
        this._pinchDist = Math.hypot(a.x - b.x, a.y - b.y);
      }
      this._dragging = true;
      this.tween = null;
      this.idle = 0;
      this.vel.phi = 0; this.vel.theta = 0;
      c.classList.add("dragging");
      if (this.onInteract) this.onInteract();
    });
    c.addEventListener("pointermove", (e) => {
      if (!this._pointers.has(e.pointerId)) return;
      const prev = this._pointers.get(e.pointerId);
      const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      this._pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this._pointers.size === 1) {
        const k = 0.0052;
        this.target.theta -= dx * k;
        this.target.phi = clamp(this.target.phi - dy * k, 0.12, Math.PI - 0.12);
        this.vel.theta = -dx * k;
        this.vel.phi = -dy * k;
      } else if (this._pointers.size === 2) {
        const [a, b] = [...this._pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (this._pinchDist > 0) {
          this.target.r = clamp(this.target.r * (this._pinchDist / dist), 1.35, 6.5);
        }
        this._pinchDist = dist;
      }
      this.idle = 0;
    });
    const up = (e) => {
      this._pointers.delete(e.pointerId);
      if (this._pointers.size < 2) this._pinchDist = 0;
      if (this._pointers.size === 0) {
        this._dragging = false;
        c.classList.remove("dragging");
      }
    };
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    c.addEventListener("wheel", (e) => {
      e.preventDefault();
      this.tween = null;
      this.idle = 0;
      this.target.r = clamp(this.target.r * Math.exp(e.deltaY * 0.0011), 1.35, 6.5);
      if (this.onInteract) this.onInteract();
    }, { passive: false });
  }

  // Fly the camera to a geographic location.
  flyTo(lat, lng, radius = null, duration = 1.7) {
    const phi = (90 - lat) * DEG2RAD;
    let theta = lng * DEG2RAD;
    // choose nearest equivalent angle to avoid long-way spins
    const cur = this.target.theta;
    const twoPi = Math.PI * 2;
    theta = cur + ((theta - cur) % twoPi + 3 * Math.PI) % twoPi - Math.PI;
    this.tween = {
      t: 0, duration,
      fromPhi: this.sph.phi, fromTheta: this.sph.theta, fromR: this.sph.r,
      toPhi: phi, toTheta: theta,
      toR: radius !== null ? clamp(radius, 1.35, 6.5) : this.target.r,
    };
    this.target.phi = phi; this.target.theta = theta;
    if (radius !== null) this.target.r = clamp(radius, 1.35, 6.5);
    this.vel.phi = 0; this.vel.theta = 0;
  }

  updateCamera(dt) {
    if (this.tween) {
      const tw = this.tween;
      tw.t += dt;
      const k = easeInOutCubic(clamp(tw.t / tw.duration, 0, 1));
      this.sph.phi = tw.fromPhi + (tw.toPhi - tw.fromPhi) * k;
      this.sph.theta = tw.fromTheta + (tw.toTheta - tw.fromTheta) * k;
      this.sph.r = tw.fromR + (tw.toR - tw.fromR) * k;
      if (tw.t >= tw.duration) this.tween = null;
    } else {
      // inertia
      if (!this._dragging) {
        this.target.theta += this.vel.theta;
        this.target.phi = clamp(this.target.phi + this.vel.phi, 0.12, Math.PI - 0.12);
        this.vel.theta *= 0.92;
        this.vel.phi *= 0.92;
      }
      // idle auto-rotate
      this.idle += dt;
      if (this.autoRotate && this.idle > 8 && !this.tween) {
        this.target.theta += dt * 0.018;
      }
      const s = 1 - Math.pow(0.0001, dt); // frame-rate independent damping
      this.sph.phi += (this.target.phi - this.sph.phi) * s;
      this.sph.theta += (this.target.theta - this.sph.theta) * s;
      this.sph.r += (this.target.r - this.sph.r) * s;
    }

    const p = new THREE.Vector3().setFromSphericalCoords(this.sph.r, this.sph.phi, this.sph.theta);
    this.camera.position.copy(p);
    this.camera.lookAt(0, 0, 0);
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // Render with optional year uniform updates handled by caller.
  render() {
    this.renderer.render(this.scene, this.camera);
  }
}