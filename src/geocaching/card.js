import { CardBase, esc } from "./base.js";
import { DoneList } from "./done.js";
import { GC_ICONS, geocachingScene, svgPath, zoomButton } from "./scene.js";
import { GC_CSS } from "./styles.js";
import { normalizeConfig, resolveCaches } from "./model.js";

export class GeocachingCard extends CardBase {
  static prefix = "gc";
  static css = GC_CSS;

  static getStubConfig() {
    return {
      layout: "hunt",
      caches: [
        { code: "GC9A10", name: "Old Mill Bridge", distance_km: 1.2, difficulty: 2, terrain: 2.5, size: "Small", found: false },
        { code: "GC8F42", name: "Pine Ridge Lookout", distance_km: 3.4, difficulty: 1.5, terrain: 3, size: "Regular", found: true, found_date: "2026-08-12", finder: "Family" },
      ],
    };
  }

  static getConfigElement() {
    return document.createElement("geocaching-card-editor");
  }

  _normalize(config) {
    return normalizeConfig(config);
  }

  _configured() {
    this._done ??= new DoneList(() => this._render());
  }

  _sync() {
    if (this._config && this.isConnected) this._done.sync(this._hass, this._config.todo_entity);
  }

  _release() {
    this._done?.stop();
  }

  _watched() {
    return [this._config.todo_entity].filter(Boolean);
  }

  // Without a to-do list to keep it, nothing can be ticked off.
  get _canTick() {
    const list = this._hass?.states?.[this._config.todo_entity];
    return Boolean(list && !["unknown", "unavailable"].includes(list.state));
  }

  _act(target) {
    const name = target.closest("[data-done]")?.dataset.done;
    if (name && this._canTick) this._done.complete(this._hass, this._config.todo_entity, name);
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  _km(c) {
    return c.distanceKm == null ? "" : `${c.distanceKm.toLocaleString(this._hass?.language || "en")} km`;
  }

  _huntBody(caches) {
    if (!caches.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="list">${caches
      .map((c) => {
        const action = c.found ? `<span class="sbadge">${esc(this._t("found"))}</span>` : this._canTick ? `<button type="button" data-done="${esc(c.todoKey)}">${esc(this._t("mark_found"))}</button>` : "";
        return `<div class="tile tone-${c.tone}">
          <div class="kv"><strong>${esc(c.name)}</strong>${action}</div>
          <div class="kv" style="margin-top:4px"><span>${esc([c.code, this._km(c)].filter(Boolean).join(" · "))}</span><span>${c.difficulty == null || c.terrain == null ? "" : `D${c.difficulty} / T${c.terrain}`}</span></div>
        </div>`;
      })
      .join("")}</div>`;
  }

  _mapBody(caches) {
    if (!caches.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    const pins = caches
      .map(
        (c) => `<circle cx="${c.x}" cy="${c.y}" r="6" fill="${c.found ? "#15803d" : "#d97706"}"/>
          <text x="${c.x}" y="${c.y + 15}" text-anchor="middle" font-size="9" fill="currentColor">${esc(c.code)}</text>`,
      )
      .join("");
    const mapTile = `<div class="tile"><svg class="topo" viewBox="0 0 320 84">
      <path d="M10 24 Q120 10 210 28 T310 20" stroke="currentColor" opacity="0.18" fill="none"/>
      <path d="M10 56 Q140 42 220 60 T310 50" stroke="currentColor" opacity="0.18" fill="none"/>
      ${pins}
    </svg></div>`;
    return `<div class="list">${mapTile}${caches
      .map((c) => `<div class="tile tone-${c.tone}"><div class="kv"><strong>${esc(c.name)}</strong><span>${this._km(c)}</span></div></div>`)
      .join("")}</div>`;
  }

  _logbookBody(caches) {
    const found = caches.filter((c) => c.found);
    if (!found.length) return `<div class="empty">${esc(this._t("empty_logbook"))}</div>`;
    return `<div class="list">${found
      .map(
        (c) => `<div class="tile tone-ok">
          <div class="kv"><strong>${esc(c.name)}</strong>${c.size ? `<span class="sbadge">${esc(c.size)}</span>` : ""}</div>
          <div class="kv" style="margin-top:4px"><span>${esc(c.finder)}</span><span>${esc(c.foundDate || this._t("found"))}</span></div>
        </div>`,
      )
      .join("")}</div>`;
  }

  _render() {
    if (!this._config) return;
    const cfg = this._config;
    const hass = this._hass || { language: "en", states: {}, themes: { darkMode: false } };
    const dark = Boolean(hass.themes?.darkMode);
    const night = cfg.illustration_theme === "auto" ? dark : cfg.illustration_theme === "night";
    const caches = resolveCaches(cfg, this._done.names());
    const foundCount = caches.filter((c) => c.found).length;
    const tone = foundCount === caches.length && caches.length > 0 ? "ok" : caches.some((c) => c.tone === "amber") ? "amber" : "idle";

    const title = cfg.title || this._t("card_title");
    // The next one to look for: the nearest that is not found yet.
    const next = caches.find((c) => !c.found);
    const sub = caches.length ? [`${foundCount}/${caches.length} ${this._t("found")}`, next && this._km(next)].filter(Boolean).join(" · ") : this._t("empty");
    const pillTxt = `${foundCount}/${caches.length}`;

    const look = `banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}`;
    const art = cfg.illustration ? `${geocachingScene({ night, uid: this._uid, distance: next ? this._km(next).replace(/ km$/, "") || "?" : "", found: caches.slice(0, 2).map((c) => c.found) })}<div class="scrim"></div>` : "";
    const head = `<div class="head">
        <div class="badge">${svgPath(GC_ICONS.pin)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}`;

    let body = "";
    if (!this.mini || this.open) {
      const inner =
        cfg.layout === "map"
          ? this._mapBody(caches)
          : cfg.layout === "logbook"
            ? this._logbookBody(caches)
            : this._huntBody(caches);
      body = `<div class="body">${inner}</div>`;
    }

    this._fill(`${dark ? "dark" : ""} tone-${tone}`.trim(), { look, art, head, body });
  }
}
