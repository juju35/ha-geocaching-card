// Data model for ha-geocaching-card: nearby caches, distance sorting, and found logbook.

const LAYOUTS = new Set(["hunt", "map", "logbook"]);

export function resolveCaches(config = {}, foundSet = new Set()) {
  const list = Array.isArray(config.caches) ? config.caches : [];
  return list
    .map((c, idx) => {
      const code = c.code || c.id || `GC${idx + 1}`;
      const found = Boolean(c.found || foundSet.has(code));
      const distKm = Number(c.distance_km) || 0;
      return {
        code,
        name: c.name || code,
        distanceKm: distKm,
        difficulty: Number(c.difficulty) || 1.5,
        terrain: Number(c.terrain) || 1.5,
        size: c.size || "Regular",
        foundDate: c.found_date || "",
        finder: c.finder || "Family",
        x: Number.isFinite(Number(c.x)) ? Number(c.x) : 45 + ((idx * 75) % 230),
        y: Number.isFinite(Number(c.y)) ? Number(c.y) : 22 + ((idx * 29) % 44),
        found,
        tone: found ? "ok" : distKm <= 2 ? "amber" : "idle",
      };
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);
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
