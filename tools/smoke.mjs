// Data integrity smoke test — run with: node tools/smoke.mjs
import { CIVILIZATIONS, CIV_BY_ID, civSpan } from "../js/data/civilizations.js";
import { EVENTS, EVENT_TYPES } from "../js/data/events.js";
import { CITIES } from "../js/data/cities.js";
import { ROUTES } from "../js/data/routes.js";
import { SCENARIOS } from "../js/data/scenarios.js";
import { LAND_RINGS } from "../js/data/land.js";
import { samplePolygon, mulberry32, latLonToVec3 } from "../js/core/util.js";

let fails = 0;
const ok = (cond, msg) => { if (!cond) { fails++; console.error("FAIL:", msg); } };

// Civilizations
ok(CIVILIZATIONS.length >= 20, `need ≥20 civs, got ${CIVILIZATIONS.length}`);
const ids = new Set();
let eraCount = 0, polyCount = 0;
for (const c of CIVILIZATIONS) {
  ok(!ids.has(c.id), `duplicate civ id ${c.id}`);
  ids.add(c.id);
  ok(c.name && c.region && c.summary, `civ ${c.id} missing fields`);
  ok(Array.isArray(c.eras) && c.eras.length > 0, `civ ${c.id} has no eras`);
  for (const e of c.eras) {
    eraCount++;
    ok(e.from < e.to, `civ ${c.id} era ${e.name} bad range`);
    ok(e.from >= -3200 && e.to <= 2100, `civ ${c.id} era out of timeline: ${e.from}..${e.to}`);
    for (const ring of e.polys) {
      polyCount++;
      ok(ring.length >= 3, `civ ${c.id} era ${e.name} ring too small`);
      for (const [lng, lat] of ring) {
        ok(lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90, `civ ${c.id} bad coord ${lng},${lat}`);
      }
    }
  }
  for (const r of (c.rulers || [])) ok(r.name && r.span, `civ ${c.id} bad ruler`);
  ok((c.achievements || []).length > 0, `civ ${c.id} no achievements`);
  ok((c.landmarks || []).length > 0, `civ ${c.id} no landmarks`);
  const { min, max } = civSpan(c);
  ok(min < max, `civ ${c.id} span invalid`);
}
console.log(`civs: ${CIVILIZATIONS.length}, eras: ${eraCount}, polygons: ${polyCount}`);

// Events reference valid civs & types
for (const ev of EVENTS) {
  ok(EVENT_TYPES[ev.type], `event ${ev.id} bad type ${ev.type}`);
  if (ev.civ) ok(CIV_BY_ID.has(ev.civ), `event ${ev.id} references missing civ ${ev.civ}`);
  ok(ev.year >= -3000 && ev.year <= 2026, `event ${ev.id} year out of range: ${ev.year}`);
  ok(ev.lat >= -90 && ev.lat <= 90 && ev.lng >= -180 && ev.lng <= 180, `event ${ev.id} bad coords`);
}
console.log(`events: ${EVENTS.length}`);

// Cities
for (const c of CITIES) {
  ok(c.name && c.lat !== undefined && c.lng !== undefined, `city ${c.name} missing coords`);
  ok(c.founded <= c.peakYear, `city ${c.name} founded after peak`);
  ok(c.peakPop > 0, `city ${c.name} bad pop`);
  if (c.decline) ok(c.decline > c.peakYear - 400, `city ${c.name} odd decline ${c.decline}`);
}
console.log(`cities: ${CITIES.length}`);

// Routes
for (const r of ROUTES) {
  ok(r.via.length >= 2, `route ${r.id} too few waypoints`);
  ok(r.from < r.to, `route ${r.id} bad range`);
  ok(r.kind === "trade" || r.kind === "migration", `route ${r.id} bad kind`);
  for (const [lng, lat] of r.via) ok(lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90, `route ${r.id} bad coord`);
}
console.log(`routes: ${ROUTES.length}`);

// Scenarios
for (const s of SCENARIOS) {
  ok(s.title && s.divergence && s.outcomes?.length >= 3, `scenario ${s.id} incomplete`);
  ok(s.pivot && s.pivot.year !== undefined, `scenario ${s.id} no pivot`);
  if (s.patch) {
    ok(s.patch.eras?.length > 0, `scenario ${s.id} patch has no eras`);
    for (const e of s.patch.eras) for (const ring of e.polys) for (const [lng, lat] of ring)
      ok(lng >= -180 && lng <= 180 && lat >= -90 && lat <= 90, `scenario ${s.id} bad coord`);
  }
}
console.log(`scenarios: ${SCENARIOS.length}`);

// Land rings
ok(LAND_RINGS.length > 50, "land rings missing");
let landPts = 0;
for (const rings of LAND_RINGS) for (const r of rings) landPts += r.length;
console.log(`land polys: ${LAND_RINGS.length}, pts: ${landPts}`);

// Sampling perf + dot estimate (mirrors territory build)
const t0 = Date.now();
const rng = mulberry32(1);
let dots = 0;
for (const c of CIVILIZATIONS) for (const e of c.eras) for (const ring of e.polys) {
  dots += samplePolygon(ring, 1.05, rng).length;
}
const ms = Date.now() - t0;
console.log(`territory sample: ${dots} dots in ${ms}ms`);
ok(ms < 4000, `sampling too slow: ${ms}ms`);

// latLonToVec3 sanity
const v = latLonToVec3(0, 0, 1);
ok(Math.abs(v.z - 1) < 1e-9 && Math.abs(v.x) < 1e-9 && Math.abs(v.y) < 1e-9, "latLon(0,0) should be +Z");

console.log(fails === 0 ? "\n✔ ALL CHECKS PASSED" : `\n✘ ${fails} FAILURES`);
process.exit(fails === 0 ? 0 : 1);