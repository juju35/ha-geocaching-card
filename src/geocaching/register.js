import { pickerDefine } from "../card-picker.js";
import { GeocachingCard } from "./card.js";
import { GeocachingCardEditor } from "./editor.js";
import { GeocachingMiniCard } from "./mini.js";

const GEOCACHING_CARD_VERSION = "__VERSION__";

pickerDefine("geocaching-card-editor", GeocachingCardEditor);
for (const [type, Card] of [
  ["geocaching-card", GeocachingCard],
  ["geocaching-mini-card", GeocachingMiniCard],
]) {
  pickerDefine(type, Card);
  (window.customCards ??= []).push({
    type,
    version: GEOCACHING_CARD_VERSION,
    name: type === "geocaching-card" ? "Geocaching" : "Geocaching Mini",
    preview: true,
    description: "Plan a family hunt around nearby caches and keep a map of finds",
    documentationURL: "https://github.com/juju35/ha-geocaching-card",
  });
}

console.info(`%c HA-GEOCACHING-CARD %c v${GEOCACHING_CARD_VERSION} `, "background:#15803d;color:#fff;font-weight:700", "");
