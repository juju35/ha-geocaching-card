// Data model for ha-geocaching-card: nearby caches, distance sorting, and found logbook.

const LAYOUTS = new Set(["hunt", "map", "logbook"]);

const rows = (v) => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);
const num = (v) => (v == null || v === "" || !Number.isFinite(Number(v)) ? null : Number(v));

export function resolveCaches(config = {}, foundSet = new Set()) {
  const caches = rows(config.caches);
  const counts = new Map();
  const seen = new Set();
  for (const cache of caches) counts.set(cache.name, (counts.get(cache.name) ?? 0) + 1);
  return caches
    .map((c, idx) => {
      const code = c.code || c.id || `GC${idx + 1}`;
      const todoKey = !c.name || counts.get(c.name) > 1 ? String(code) : c.name;
      // Ticked off by its name before another one took the same: it is the first of them.
      const first = !seen.has(c.name);
      seen.add(c.name);
      const found = Boolean(c.found || foundSet.has(code) || foundSet.has(todoKey) || (first && foundSet.has(c.name)));
      const distKm = num(c.distance_km);
      return {
        code,
        todoKey,
        name: c.name || code,
        distanceKm: distKm,
        difficulty: num(c.difficulty),
        terrain: num(c.terrain),
        size: c.size || "",
        foundDate: c.found_date || "",
        finder: c.finder || "",
        x: num(c.x) ?? 45 + ((idx * 75) % 230),
        y: num(c.y) ?? 22 + ((idx * 29) % 44),
        found,
        tone: found ? "ok" : distKm != null && distKm <= 2 ? "amber" : "idle",
      };
    })
    .sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity) || 0);
}

export function normalizeConfig(config = {}) {
  const layout = LAYOUTS.has(config.layout) ? config.layout : "hunt";
  const theme = ["auto", "day", "night"].includes(config.illustration_theme) ? config.illustration_theme : "auto";
  return {
    ...config,
    layout,
    illustration: config.illustration !== false,
    illustration_theme: theme,
    zoom: config.zoom !== false,
    caches: Array.isArray(config.caches) ? config.caches : [],
  };
}
