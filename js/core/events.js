import * as THREE from "../vendor/three.module.js";
import { EVENTS, EVENT_TYPES } from "../data/events.js";
import { latLonToVec3, glowTexture } from "./util.js";

// ─────────────────────────────────────────────────────────────────
// EventLayer — animated diamond markers for historical events.
// Visible in Events mode; pulses; selectable via raycast.
// ─────────────────────────────────────────────────────────────────
export class EventLayer {
  constructor(scene) {
    this.group = new THREE.Group();
    this.group.visible = false;
    scene.add(this.group);

    this.markers = [];
    const geo = new THREE.OctahedronGeometry(0.0085, 0);

    for (const ev of EVENTS) {
      const type = EVENT_TYPES[ev.type] || { color: "#d9b45b" };
      const color = new THREE.Color(type.color);
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.95 });
      const mesh = new THREE.Mesh(geo, mat);
      const pos = latLonToVec3(ev.lat, ev.lng, 1.035);
      mesh.position.copy(pos);
      mesh.lookAt(0, 0, 0);
      mesh.userData.event = ev;
      mesh.renderOrder = 6;

      // soft glow halo
      const haloMat = new THREE.SpriteMaterial({
        color,
        map: glowTexture(),
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const halo = new THREE.Sprite(haloMat);
      halo.scale.setScalar(0.04);
      mesh.add(halo);

      this.group.add(mesh);
      this.markers.push({ mesh, halo, ev, phase: Math.random() * Math.PI * 2 });
    }
  }

  setVisible(v) {
    this.group.visible = v;
  }

  update(time, selectedId) {
    if (!this.group.visible) return;
    for (const m of this.markers) {
      const sel = m.ev.id === selectedId;
      const pulse = 1 + 0.22 * Math.sin(time * 2.4 + m.phase);
      const s = sel ? pulse * 1.7 : pulse;
      m.mesh.scale.setScalar(s);
      m.halo.scale.setScalar(sel ? 0.07 : 0.04);
      m.halo.material.opacity = sel ? 0.55 : 0.3;
      m.mesh.material.opacity = sel ? 1 : 0.9;
    }
  }

  pick(raycaster) {
    if (!this.group.visible) return null;
    const meshes = this.markers.map((m) => m.mesh);
    const hits = raycaster.intersectObjects(meshes, false);
    return hits.length ? hits[0].object.userData.event : null;
  }
}