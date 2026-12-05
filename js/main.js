import * as THREE from "./vendor/three.module.js";
import { SceneApp } from "./core/scene.js";
import { Earth } from "./core/earth.js";
import { TerritoryLayer } from "./core/territory.js";
import { RouteLayer } from "./core/routes.js";
import { EventLayer } from "./core/events.js";
import { CIVILIZATIONS, CIV_BY_ID, civSpan } from "./data/civilizations.js";
import { EVENTS } from "./data/events.js";
import { SCENARIOS } from "./data/scenarios.js";
import { CITIES } from "./data/cities.js";
import { clamp, easeInOutCubic, formatYear, glowTexture } from "./core/util.js";
import { Timeline, YEAR_MIN, YEAR_MAX } from "./ui/timeline.js";
import * as Panels from "./ui/panels.js";

// ─────────────────────────────────────────────────────────────────
// CHRONOS main — state, modes, interaction, render loop.
// ─────────────────────────────────────────────────────────────────

const canvas = document.getElementById("scene");
const sceneApp = new SceneApp(canvas);
const earth = new Earth(sceneApp.scene);
const territory = new TerritoryLayer(sceneApp.scene, CIVILIZATIONS);
const routes = new RouteLayer(sceneApp.scene);
const events = new EventLayer(sceneApp.scene);

const state = {
  mode: "explore",
  yearDisplay: YEAR_MIN,
  yearTarget: YEAR_MIN,
  selectedEventId: null,
  scenario: null,
};

// ── year tween (cinematic jumps) ──
let yearTween = null;
function tweenYear(to, duration = 1.4) {
  yearTween = { from: timeline.year, to: clamp(to, YEAR_MIN, YEAR_MAX), t: 0, duration };
}

// ── timeline ──
const timeline = new Timeline({
  onYear: (y) => { state.yearTarget = y; },
  onJump: (y) => { tweenYear(y); timeline.pulse(); },
  onPlayState: () => {},
});

// ── captions ──
function captionFor(y) {
  if (y < -2400) return "The first cities rise between the rivers";
  if (y < -1200) return "Bronze kings, chariots, and sea trade";
  if (y < -600) return "Collapse and renewal — iron changes everything";
  if (y < -323) return "Tyrants, hoplites, and the age of palaces";
  if (y < -31) return "The Hellenistic world after Alexander";
  if (y < 200) return "The Pax Romana — from Hadrian's Wall to the Sahara";
  if (y < 600) return "Plague, faith, and the transformation of empires";
  if (y < 900) return "Caliphates, Tang splendor, Frankish kingdoms";
  if (y < 1200) return "Cathedrals, caravans, and the Song cities";
  if (y < 1450) return "The Mongol century";
  if (y < 1750) return "Oceans, empires, and print";
  if (y < 1914) return "Revolutions and industry";
  return "The modern age";
}

// ── modes ──
const modeBtns = [...document.querySelectorAll(".mode-btn")];
function setMode(mode) {
  state.mode = mode;
  for (const b of modeBtns) b.classList.toggle("active", b.dataset.mode === mode);
  events.setVisible(mode === "events");
  document.getElementById("compare-overlay").classList.toggle("hidden", mode !== "compare");
  document.body.classList.toggle("compare", mode === "compare");
  hideTooltip();

  if (mode !== "butterfly" && state.scenario) clearScenario();
  if (mode === "events") { Panels.openDrawer("events-drawer"); refreshEventsList(); }
  else if (mode === "butterfly") Panels.openDrawer("butterfly-drawer");
  else Panels.closeDrawers();

  if (mode === "compare") {
    timeline.pause();
    document.getElementById("compare-a").value = -200;
    document.getElementById("compare-b").value = 200;
    updateCompareValues();
  }
}
for (const b of modeBtns) b.addEventListener("click", () => setMode(b.dataset.mode));

// ── compare mode ──
const cmpA = document.getElementById("compare-a");
const cmpB = document.getElementById("compare-b");
function updateCompareValues() {
  document.getElementById("compare-a-value").textContent = formatYear(parseFloat(cmpA.value));
  document.getElementById("compare-b-value").textContent = formatYear(parseFloat(cmpB.value));
}
cmpA.addEventListener("input", updateCompareValues);
cmpB.addEventListener("input", updateCompareValues);
document.getElementById("compare-swap").addEventListener("click", () => {
  const a = cmpA.value; cmpA.value = cmpB.value; cmpB.value = a;
  updateCompareValues();
});

// ── civilization index ──
Panels.buildIndex((civ) => {
  focusCiv(civ);
});
function focusCiv(civ) {
  const c = territory.centroids.get(civ.id);
  if (c) sceneApp.flyTo(c.lat, c.lng, 2.4);
  Panels.showCiv(civ, focusCiv);
}

// ── events ──
let eventsList = null;
function refreshEventsList() {
  if (eventsList) eventsList.refresh();
}
function selectEvent(ev, fly = true) {
  state.selectedEventId = ev.id;
  tweenYear(ev.year, 1.2);
  if (fly) sceneApp.flyTo(ev.lat, ev.lng, 2.2);
  Panels.showEvent(ev);
  refreshEventsList();
}
Panels.setEventFocusHandler((ev) => { sceneApp.flyTo(ev.lat, ev.lng, 2.0); });

eventsList = Panels.buildEventsList(
  (ev) => selectEvent(ev),
  (ev) => ev.id === state.selectedEventId
);

// ── butterfly ──
const pivotMarker = (() => {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0x59c7f0, transparent: true, opacity: 0.95 });
  const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.014, 0), mat);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    color: 0x59c7f0, map: glowTexture(), transparent: true, opacity: 0.4,
    blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  halo.scale.setScalar(0.09);
  g.add(m, halo);
  g.visible = false;
  sceneApp.scene.add(g);
  return { group: g, mesh: m, halo };
})();

Panels.buildScenarioList((sc) => activateScenario(sc));
function activateScenario(sc) {
  state.scenario = sc;
  territory.setHypothesis(sc.patch);
  Panels.showScenario(sc, clearScenario);
  Panels.markScenarioActive(sc.id);
  sceneApp.flyTo(sc.pivot.lat, sc.pivot.lng, 2.5);
  // travel to just after the divergence so hypothetical overlays are visible
  tweenYear(sc.patch ? sc.pivot.year + 150 : sc.pivot.year, 1.4);
  timeline.pause();
  timeline.pulse();
  if (sc.highlight && sc.highlight.city) {
    const city = CITIES.find((c) => c.name === sc.highlight.city);
    if (city) {
      pivotMarker.group.position.set(0, 0, 0);
      const v = new THREE.Vector3();
      // reuse latLon math inline
      const phi = (90 - city.lat) * Math.PI / 180, theta = city.lng * Math.PI / 180;
      v.setFromSphericalCoords(1.04, phi, theta);
      pivotMarker.group.position.copy(v);
      pivotMarker.group.visible = true;
    }
  } else {
    const phi = (90 - sc.pivot.lat) * Math.PI / 180, theta = sc.pivot.lng * Math.PI / 180;
    pivotMarker.group.position.setFromSphericalCoords(1.04, phi, theta);
    pivotMarker.group.visible = true;
  }
}
function clearScenario() {
  state.scenario = null;
  territory.setHypothesis(null);
  Panels.clearScenarioDetail();
  Panels.markScenarioActive(null);
  pivotMarker.group.visible = false;
}

// ── top-bar buttons ──
document.getElementById("btn-index").addEventListener("click", () => {
  const d = document.getElementById("index-drawer");
  if (d.classList.contains("hidden")) Panels.openDrawer("index-drawer");
  else Panels.closeDrawers();
});
document.getElementById("btn-about").addEventListener("click", () => {
  document.getElementById("about-modal").classList.remove("hidden");
});
for (const btn of document.querySelectorAll("[data-close]")) {
  btn.addEventListener("click", () => document.getElementById(btn.dataset.close).classList.add("hidden"));
}
document.getElementById("about-modal").addEventListener("click", (e) => {
  if (e.target.id === "about-modal") e.target.classList.add("hidden");
});

// ── keyboard ──
window.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT") return;
  const step = e.shiftKey ? 10 : 1;
  if (e.key === "ArrowRight") { timeline.pause(); timeline.setYear(timeline.year + step); }
  else if (e.key === "ArrowLeft") { timeline.pause(); timeline.setYear(timeline.year - step); }
  else if (e.key === " ") { e.preventDefault(); timeline.togglePlay(); }
  else if (e.key === "Escape") {
    document.getElementById("about-modal").classList.add("hidden");
    Panels.closeDrawers();
  }
});

// ── raycasting: hover + click ──
const raycaster = new THREE.Raycaster();
raycaster.params.Points.threshold = 0.028;
const mouse = new THREE.Vector2(-10, -10);
let mouseClient = { x: 0, y: 0 };
let lastRay = 0;
let hoverHit = null;

const tooltip = document.getElementById("tooltip");
function hideTooltip() { tooltip.classList.add("hidden"); }

function showTooltip(x, y, name, sub, kind) {
  tooltip.innerHTML = `<div class="tt-name">${name}</div><div class="tt-sub">${sub}</div>${kind ? `<div class="tt-kind">${kind}</div>` : ""}`;
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
  tooltip.classList.remove("hidden");
}

function castAt(nx, ny) {
  raycaster.setFromCamera(new THREE.Vector2(nx, ny), sceneApp.camera);
  const camDir = sceneApp.camera.position.clone().normalize();
  const facing = (p) => p.clone().normalize().dot(camDir) > 0.05;

  // events first
  if (state.mode === "events") {
    const ev = events.pick(raycaster);
    if (ev) return { kind: "event", ev };
  }
  // cities
  const cityHits = raycaster.intersectObject(territory.cityPoints, false);
  for (const h of cityHits) {
    if (!facing(h.point)) continue;
    return { kind: "city", city: CITIES[h.index], point: h.point };
  }
  // territories
  const terHits = raycaster.intersectObject(territory.points, false);
  for (const h of terHits) {
    if (!facing(h.point)) continue;
    const civId = territory.pointCiv[h.index];
    const civ = CIV_BY_ID.get(civId);
    if (!civ) continue;
    return { kind: "civ", civ, point: h.point };
  }
  return null;
}

canvas.addEventListener("pointermove", (e) => {
  mouseClient = { x: e.clientX, y: e.clientY };
  const now = performance.now();
  if (now - lastRay < 70) return;
  lastRay = now;
  if (sceneApp._dragging) { hideTooltip(); return; }
  const nx = (e.clientX / window.innerWidth) * 2 - 1;
  const ny = -(e.clientY / window.innerHeight) * 2 + 1;
  hoverHit = castAt(nx, ny);
  if (hoverHit) {
    canvas.classList.add("hot");
    if (hoverHit.kind === "city") {
      const c = hoverHit.city;
      showTooltip(e.clientX, e.clientY, c.name, `founded ${formatYear(c.founded)} · peak ${formatYear(c.peakYear)}`, "city");
    } else if (hoverHit.kind === "civ") {
      const civ = hoverHit.civ;
      const { min, max } = civSpan(civ);
      showTooltip(e.clientX, e.clientY, civ.name, `${formatYear(min)} — ${formatYear(max)}`, "civilization · click to inspect");
    } else if (hoverHit.kind === "event") {
      const ev = hoverHit.ev;
      showTooltip(e.clientX, e.clientY, ev.title, formatYear(ev.year), "event · click to witness");
    }
  } else {
    canvas.classList.remove("hot");
    hideTooltip();
  }
});

canvas.addEventListener("click", (e) => {
  if (!hoverHit) return;
  if (hoverHit.kind === "city") Panels.showCity(hoverHit.city);
  else if (hoverHit.kind === "civ") focusCiv(hoverHit.civ);
  else if (hoverHit.kind === "event") selectEvent(hoverHit.ev);
});

// ── hint ──
const hint = document.getElementById("hint");
let hintFaded = false;
function fadeHint() {
  if (hintFaded) return;
  hintFaded = true;
  hint.classList.add("faded");
}
setTimeout(fadeHint, 16000);
canvas.addEventListener("pointerdown", () => setTimeout(fadeHint, 4000), { once: true });

// ── resize ──
window.addEventListener("resize", () => sceneApp.resize());

// ─────────────────────────────────────────────────────────────────
// Render loop
// ─────────────────────────────────────────────────────────────────
const clock = new THREE.Clock();
let bootDone = false;

function applyYearToLayers(year) {
  territory.setYear(year);
  if (state.mode === "compare") routes.setYearUniformOnly(year);
}

function frame() {
  requestAnimationFrame(frame);
  const dt = Math.min(0.05, clock.getDelta());
  const t = clock.elapsedTime;

  // year tween (jumps)
  if (yearTween) {
    yearTween.t += dt;
    const k = easeInOutCubic(clamp(yearTween.t / yearTween.duration, 0, 1));
    timeline.setYear(yearTween.from + (yearTween.to - yearTween.from) * k, false, true);
    if (yearTween.t >= yearTween.duration) yearTween = null;
  }

  // playback
  timeline.tick(dt);

  // smooth displayed year
  const target = timeline.year;
  const diff = target - state.yearDisplay;
  if (Math.abs(diff) > 0.05) {
    state.yearDisplay += diff * Math.min(1, dt * 5.5);
  } else {
    state.yearDisplay = target;
  }

  // caption
  timeline.setContext(captionFor(Math.round(state.yearDisplay)));

  sceneApp.updateCamera(dt);

  if (state.mode === "compare") {
    // split-screen: two viewports, two years, one synchronized orientation
    const r = sceneApp.renderer;
    const w = window.innerWidth, h = window.innerHeight;
    const half = Math.floor(w / 2);
    routes.update(dt, parseFloat(cmpA.value));
    applyYearToLayers(parseFloat(cmpA.value));
    sceneApp.camera.aspect = half / h;
    sceneApp.camera.updateProjectionMatrix();
    r.setScissorTest(true);
    r.setViewport(0, 0, half, h);
    r.setScissor(0, 0, half, h);
    r.render(sceneApp.scene, sceneApp.camera);

    applyYearToLayers(parseFloat(cmpB.value));
    r.setViewport(half, 0, w - half, h);
    r.setScissor(half, 0, w - half, h);
    r.render(sceneApp.scene, sceneApp.camera);

    r.setScissorTest(false);
    r.setViewport(0, 0, w, h);
    sceneApp.camera.aspect = w / h;
    sceneApp.camera.updateProjectionMatrix();
  } else {
    applyYearToLayers(state.yearDisplay);
    routes.update(dt, state.yearDisplay);
    sceneApp.render();
  }

  events.update(t, state.selectedEventId);
  if (pivotMarker.group.visible) {
    const s = 1 + 0.25 * Math.sin(t * 3);
    pivotMarker.mesh.scale.setScalar(s);
    pivotMarker.halo.scale.setScalar(0.09 + 0.02 * Math.sin(t * 3));
  }

  if (!bootDone) {
    bootDone = true;
    setTimeout(() => document.getElementById("boot").classList.add("done"), 500);
  }
}

setMode("explore");
frame();

// Test/inspection hook
window.CHRONOS = {
  state,
  timeline,
  sceneApp,
  territory,
  routes,
  events,
  setMode,
  selectEvent,
  focusCiv,
  activateScenario,
  clearScenario,
  CIVILIZATIONS,
};