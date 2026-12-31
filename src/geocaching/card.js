import { GC_ICONS, geocachingScene, svgPath, zoomButton } from "./scene.js";
import { GC_CSS } from "./styles.js";
import { normalizeConfig, resolveCaches } from "./model.js";
import { STRINGS } from "./i18n/strings.js";

export const gcWords = (h) => STRINGS[h?.language] || STRINGS[h?.language?.split("-")[0]] || STRINGS.en;

export const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

let uidSeq = 0;

export class GeocachingCard extends HTMLElement {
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

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._uid = `gc${++uidSeq}`;
    this._content = null;
    this._hassSig = null;
    this._found = new Set();
    this.open = false;
  }

  setConfig(config) {
    this._config = normalizeConfig(config);
    this._content = null;
    if (this._config.zoom === false) this.open = false;
    this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const ids = [];
    const sig = [hass?.language, Boolean(hass?.themes?.darkMode), ...ids.map((id) => hass?.states?.[id])];
    if (this._hassSig && sig.length === this._hassSig.length && sig.every((v, i) => v === this._hassSig[i])) return;
    this._hassSig = sig;
    this._render();
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return this.mini && !this.open ? 2 : 5;
  }

  connectedCallback() {
    this._render();
  }

  disconnectedCallback() {
  }

  _fill(className, html) {
    const content = `${className}\n${html}`;
    if (content === this._content) return false;
    this._content = content;
    let card = this.shadowRoot.querySelector("ha-card");
    if (!card) {
      this.shadowRoot.innerHTML = `<style>${GC_CSS}</style><ha-card class="${className}">${html}</ha-card>`;
      card = this.shadowRoot.querySelector("ha-card");
      card.addEventListener("click", (ev) => {
        const zoom = ev.target.closest(".zoom");
        if (zoom) {
          ev.stopPropagation();
          this.open = !this.open;
          this._render();
          if (ev.detail === 0) this.shadowRoot.querySelector(".zoom")?.focus({ preventScroll: true });
          return;
        }
        const btn = ev.target.closest("button[data-find]");
        if (btn) {
          this._found.add(btn.dataset.find);
          this._render();
        }
      });
      return true;
    }
    card.className = className;
    card.innerHTML = html;
    return true;
  }

  _t(key) {
    return gcWords(this._hass)[key] ?? STRINGS.en[key] ?? key;
  }

  _huntBody(caches) {
    if (!caches.length) return `<div class="empty">${esc(this._t("empty"))}</div>`;
    return `<div class="list">${caches
      .map((c) => {
        const action = c.found ? `<span class="sbadge">${esc(this._t("found"))}</span>` : `<button type="button" data-find="${esc(c.code)}">${esc(this._t("mark_found"))}</button>`;
        return `<div class="tile tone-${c.tone}">
          <div class="kv"><strong>${esc(c.name)}</strong>${action}</div>
          <div class="kv" style="margin-top:4px"><span>${esc(c.code)} · ${c.distanceKm} km</span><span>D${c.difficulty} / T${c.terrain}</span></div>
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
      .map((c) => `<div class="tile tone-${c.tone}"><div class="kv"><strong>${esc(c.name)}</strong><span>${c.distanceKm} km</span></div></div>`)
      .join("")}</div>`;
  }

  _logbookBody(caches) {
    const found = caches.filter((c) => c.found);
    if (!found.length) return `<div class="empty">${esc(this._t("empty_logbook"))}</div>`;
    return `<div class="list">${found
      .map(
        (c) => `<div class="tile tone-ok">
          <div class="kv"><strong>${esc(c.name)}</strong><span class="sbadge">${esc(c.size)}</span></div>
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
    const caches = resolveCaches(cfg, this._found);
    const foundCount = caches.filter((c) => c.found).length;
    const tone = foundCount === caches.length && caches.length > 0 ? "ok" : caches.some((c) => c.distanceKm <= 2) ? "amber" : "idle";

    const title = cfg.title || this._t("card_title");
    const sub = caches.length ? `${foundCount}/${caches.length} ${this._t("found")} · ${caches[0].distanceKm} km` : this._t("empty");
    const pillTxt = `${foundCount}/${caches.length}`;

    const header = `<header class="banner${night ? " night" : ""}${cfg.illustration ? "" : " plain"} tone-${tone}">
      ${cfg.illustration ? `${geocachingScene({ layout: cfg.layout, night, uid: this._uid })}<div class="scrim"></div>` : ""}
      <div class="head">
        <div class="badge">${svgPath(GC_ICONS.pin)}</div>
        <div class="titles">
          <div class="trow"><span class="name">${esc(title)}</span><span class="pill"><span class="dot"></span>${esc(pillTxt)}</span></div>
          <div class="sub">${esc(sub)}</div>
        </div>
      </div>
      ${this.mini && cfg.zoom ? zoomButton(this.open, (k) => this._t(k)) : ""}
    </header>`;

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

    this._fill(`${dark ? "dark" : ""} tone-${tone}`.trim(), `${header}${body}`);
  }
}
