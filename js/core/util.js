import * as THREE from "../vendor/three.module.js";

export const DEG2RAD = Math.PI / 180;

// ── year formatting ──────────────────────────────────────────────
export function formatYear(y) {
  const v = Math.round(y);
  if (v < 0) return `${Math.max(1, -v)} BCE`;
  if (v === 0) return "1 BCE";
  return `${v} CE`;
}

export function formatYearShort(y) {
  const v = Math.round(y);
  if (v < 0) return `${Math.max(1, -v)} BCE`;
  return `${v}`;
}

// ── easing ───────────────────────────────────────────────────────
export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

// ── deterministic RNG (mulberry32) ───────────────────────────────
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ── geo helpers ──────────────────────────────────────────────────
export function latLonToVec3(lat, lng, r) {
  const phi = (90 - lat) * DEG2RAD;
  const theta = lng * DEG2RAD;
  return new THREE.Vector3().setFromSphericalCoords(r, phi, theta);
}

export function pointInPolygon(lng, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1];
    const xj = ring[j][0], yj = ring[j][1];
    const intersect = ((yi > lat) !== (yj > lat)) &&
      (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

export function polygonBounds(ring) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const [x, y] of ring) {
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  return { minX, maxX, minY, maxY };
}

// Sample points on a ~step° grid inside a polygon, with jitter.
// Returns [[lng, lat, seed], ...]
export function samplePolygon(ring, step, rng, jitter = 0.35) {
  const { minX, maxX, minY, maxY } = polygonBounds(ring);
  const pts = [];
  const n = Math.max(2, Math.round((maxX - minX) / step));
  const m = Math.max(2, Math.round((maxY - minY) / step));
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      const lng = minX + ((i + 0.5) / (n + 1)) * (maxX - minX) + (rng() - 0.5) * step * jitter * 2;
      const lat = minY + ((j + 0.5) / (m + 1)) * (maxY - minY) + (rng() - 0.5) * step * jitter * 2;
      if (lng < -180 || lng > 180 || lat < -85 || lat > 85) continue;
      if (pointInPolygon(lng, lat, ring)) {
        pts.push([lng, lat, rng()]);
      }
    }
  }
  return pts;
}

// ── misc ─────────────────────────────────────────────────────────
export function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }

// Radial glow texture for sprites (prevents untextured square sprites).
let _glowTex = null;
export function glowTexture() {
  if (_glowTex) return _glowTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.55)");
  g.addColorStop(0.6, "rgba(255,255,255,0.12)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  _glowTex = new THREE.CanvasTexture(c);
  return _glowTex;
}

// Spherical interpolation along a great circle between two unit vectors.
export function slerpUnit(a, b, t) {
  const dot = clamp(a.dot(b), -1, 1);
  const omega = Math.acos(dot);
  if (omega < 1e-5) return a.clone().lerp(b, t).normalize();
  const s0 = Math.sin((1 - t) * omega) / Math.sin(omega);
  const s1 = Math.sin(t * omega) / Math.sin(omega);
  return new THREE.Vector3(
    a.x * s0 + b.x * s1,
    a.y * s0 + b.y * s1,
    a.z * s0 + b.z * s1
  );
}