import { CIVILIZATIONS, CIV_BY_ID, civSpan, REGIONS } from "../data/civilizations.js";
import { EVENTS, EVENT_TYPES } from "../data/events.js";
import { SCENARIOS } from "../data/scenarios.js";
import { formatYear } from "../core/util.js";

// ─────────────────────────────────────────────────────────────────
// Panels — all drawer/modal content rendering.
// ─────────────────────────────────────────────────────────────────

export function openDrawer(id) {
  const all = ["index-drawer", "info-drawer", "events-drawer", "butterfly-drawer"];
  for (const d of all) {
    if (d === id) {
      document.getElementById(d).classList.remove("hidden");
    } else if (
      (d === "info-drawer" && id === "events-drawer") ||
      (d === "events-drawer" && id === "info-drawer")
    ) {
      // list + detail live on opposite sides; let them coexist
    } else {
      document.getElementById(d).classList.add("hidden");
    }
  }
}
export function closeDrawers() {
  for (const d of ["index-drawer", "info-drawer", "events-drawer", "butterfly-drawer"]) {
    document.getElementById(d).classList.add("hidden");
  }
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ── Civilization index ──
export function buildIndex(onSelect) {
  const list = document.getElementById("index-list");
  const search = document.getElementById("index-search");
  const render = () => {
    const q = search.value.trim().toLowerCase();
    list.innerHTML = "";
    for (const region of REGIONS) {
      const civs = CIVILIZATIONS.filter((c) => c.region === region && (!q || c.name.toLowerCase().includes(q)));
      if (!civs.length) continue;
      const h = document.createElement("div");
      h.className = "index-region";
      h.textContent = region;
      list.appendChild(h);
      for (const civ of civs) {
        const { min, max } = civSpan(civ);
        const el = document.createElement("div");
        el.className = "index-item";
        el.innerHTML = `<span class="nm">${esc(civ.name)}</span><span class="dt">${formatYear(min)} – ${formatYear(max)}</span>`;
        el.addEventListener("click", () => onSelect(civ));
        list.appendChild(el);
      }
    }
  };
  search.addEventListener("input", render);
  render();
}

// ── Civilization detail ──
export function showCiv(civ, onFocus) {
  const { min, max } = civSpan(civ);
  const body = document.getElementById("info-body");
  document.getElementById("info-title").textContent = civ.name;

  const eraChips = civ.eras.map((e) =>
    `<span class="era-chip">${esc(e.name)} <em>${formatYear(e.from)}–${formatYear(e.to)}</em></span>`).join("");
  const rulers = civ.rulers.map((r) =>
    `<li><span class="k"><b>${esc(r.name)}</b></span><span>${esc(r.span)} — ${esc(r.note)}</span></li>`).join("");
  const list = (arr) => arr.map((x) => `<li>${esc(x)}</li>`).join("");

  body.innerHTML = `
    <div class="info-sub">${esc(civ.region)}</div>
    <div class="info-dates">${formatYear(min)} — ${formatYear(max)}</div>
    <div class="badge-row">
      <span class="badge verified">verified chronology</span>
      <span class="badge approx">approximate boundaries</span>
    </div>
    <p class="info-summary" style="margin-top:12px">${esc(civ.summary)}</p>
    ${civ.population ? `<div class="info-h">Population</div><p class="info-summary" style="margin:0">${esc(civ.population)}</p>` : ""}
    <div class="info-h">Periods</div>
    <div class="era-strip">${eraChips}</div>
    <div class="info-h">Rulers & notable figures</div>
    <ul class="kv-list">${rulers}</ul>
    <div class="info-h">Achievements</div>
    <ul class="kv-list">${list(civ.achievements)}</ul>
    <div class="info-h">Landmarks</div>
    <ul class="kv-list">${list(civ.landmarks)}</ul>
    <div class="info-h">Conflicts & turning points</div>
    <ul class="kv-list">${list(civ.conflicts)}</ul>
    <button class="focus-btn" id="civ-focus">◈ Focus the globe here</button>
  `;
  body.scrollTop = 0;
  document.getElementById("civ-focus").addEventListener("click", () => onFocus(civ));
  openDrawer("info-drawer");
}

// ── City detail ──
export function showCity(city) {
  const body = document.getElementById("info-body");
  document.getElementById("info-title").textContent = city.name;
  body.innerHTML = `
    <div class="info-sub">City</div>
    <div class="info-dates">founded ${formatYear(city.founded)} · peak ${formatYear(city.peakYear)}</div>
    <div class="badge-row"><span class="badge verified">verified location</span><span class="badge approx">population estimated</span></div>
    <p class="info-summary" style="margin-top:12px">${esc(city.note)}</p>
    <div class="info-h">Estimated peak population</div>
    <p class="info-summary" style="margin:0">≈ ${city.peakPop.toLocaleString()} inhabitants (scholarly estimate, contested)</p>
    ${city.decline ? `<div class="info-h">Decline</div><p class="info-summary" style="margin:0">Declines from ${formatYear(city.decline)} onward.</p>` : ""}
  `;
  body.scrollTop = 0;
  openDrawer("info-drawer");
}

// ── Event detail ──
export function showEvent(ev) {
  const body = document.getElementById("info-body");
  document.getElementById("info-title").textContent = ev.title;
  const t = EVENT_TYPES[ev.type] || { label: ev.type, color: "#d9b45b" };
  const civ = ev.civ ? CIV_BY_ID.get(ev.civ) : null;
  body.innerHTML = `
    <div class="info-sub" style="color:${t.color}">${esc(t.label)}</div>
    <div class="info-dates">${formatYear(ev.year)}</div>
    <div class="badge-row"><span class="badge verified">verified event</span></div>
    <p class="info-summary" style="margin-top:12px">${esc(ev.desc)}</p>
    ${civ ? `<p class="info-summary" style="margin:0;color:var(--gold)">Related: ${esc(civ.name)}</p>` : ""}
    <button class="focus-btn" id="event-focus">◈ Fly to ${esc(ev.title)}</button>
  `;
  body.scrollTop = 0;
  document.getElementById("event-focus").addEventListener("click", () => focusEvent(ev));
  openDrawer("info-drawer");
}

let focusEvent = () => {};
export function setEventFocusHandler(fn) { focusEvent = fn; }

// ── Events list with type filters ──
export function buildEventsList(onSelect, isActive) {
  const filters = document.getElementById("event-filters");
  const list = document.getElementById("events-list");
  let activeType = null;

  const renderFilters = () => {
    filters.innerHTML = "";
    const all = document.createElement("button");
    all.className = "filter-chip" + (activeType === null ? " on" : "");
    all.textContent = "All";
    all.addEventListener("click", () => { activeType = null; renderFilters(); renderList(); });
    filters.appendChild(all);
    for (const [key, t] of Object.entries(EVENT_TYPES)) {
      const b = document.createElement("button");
      b.className = "filter-chip" + (activeType === key ? " on" : "");
      b.textContent = t.label;
      b.addEventListener("click", () => { activeType = key; renderFilters(); renderList(); });
      filters.appendChild(b);
    }
  };

  const renderList = () => {
    const evs = EVENTS
      .filter((e) => !activeType || e.type === activeType)
      .sort((a, b) => a.year - b.year);
    list.innerHTML = "";
    for (const ev of evs) {
      const t = EVENT_TYPES[ev.type] || { color: "#d9b45b" };
      const el = document.createElement("div");
      el.className = "event-item" + (isActive && isActive(ev) ? " active" : "");
      el.innerHTML = `
        <div class="ev-top">
          <span class="ev-dot" style="background:${t.color};color:${t.color}"></span>
          <span class="ev-year">${formatYear(ev.year)}</span>
          <span class="ev-title">${esc(ev.title)}</span>
        </div>
        <div class="ev-desc">${esc(ev.desc)}</div>`;
      el.addEventListener("click", () => onSelect(ev));
      list.appendChild(el);
    }
  };

  renderFilters();
  renderList();
  return { refresh: renderList };
}

// ── Butterfly scenarios ──
export function buildScenarioList(onSelect) {
  const list = document.getElementById("scenario-list");
  list.innerHTML = "";
  for (const sc of SCENARIOS) {
    const el = document.createElement("div");
    el.className = "scenario-card";
    el.dataset.id = sc.id;
    el.innerHTML = `
      <h3>${esc(sc.title)}</h3>
      <div class="pivot">◇ ${esc(sc.pivot.label)}</div>
      <p>${esc(sc.divergence.slice(0, 130))}…</p>`;
    el.addEventListener("click", () => onSelect(sc));
    list.appendChild(el);
  }
}

export function showScenario(sc, onClear) {
  const detail = document.getElementById("scenario-detail");
  const clearBtn = document.getElementById("scenario-clear");
  detail.classList.remove("hidden");
  clearBtn.classList.remove("hidden");
  detail.innerHTML = `
    <div class="hyp-head">
      <span class="badge hypo">hypothetical scenario</span>
    </div>
    <h3>${esc(sc.title)}</h3>
    <div class="pivot-year">${esc(sc.pivot.label)}</div>
    <div class="diverge">${esc(sc.divergence)}</div>
    <div class="info-h">Plausible consequences</div>
    <ul class="consequence-list">
      ${sc.outcomes.map((o) => `<li>${esc(o)}</li>`).join("")}
    </ul>
    <div class="disclaimer">⚠ ${esc(sc.confidence)}<br>This is speculation generated for exploration — not historical fact.</div>
  `;
  detail.scrollTop = 0;
  clearBtn.onclick = onClear;
}

export function clearScenarioDetail() {
  document.getElementById("scenario-detail").classList.add("hidden");
  document.getElementById("scenario-clear").classList.add("hidden");
}

export function markScenarioActive(id) {
  for (const el of document.querySelectorAll(".scenario-card")) {
    el.classList.toggle("active", el.dataset.id === id);
  }
}