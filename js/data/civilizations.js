import { CIVS1 } from "./civilizations1.js";
import { CIVS2 } from "./civilizations2.js";

export const CIVILIZATIONS = [...CIVS1, ...CIVS2];

export const CIV_BY_ID = new Map(CIVILIZATIONS.map((c) => [c.id, c]));

export function civSpan(civ) {
  let min = Infinity, max = -Infinity;
  for (const e of civ.eras) {
    if (e.from < min) min = e.from;
    if (e.to > max) max = e.to;
  }
  return { min, max };
}

// Civilizations alive in a given year (for captions / index hints).
export function civsAlive(year) {
  return CIVILIZATIONS.filter((c) => c.eras.some((e) => year >= e.from && year <= e.to));
}

export const REGIONS = [...new Set(CIVILIZATIONS.map((c) => c.region))];