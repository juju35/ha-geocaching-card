import { pickerDefine } from "../card-picker.js";
import { GeocachingCard } from "./card.js";
import { GeocachingMiniCard } from "./mini.js";
import { GeocachingCardEditor } from "./editor.js";

if (!customElements.get("geocaching-card-editor")) {
  customElements.define("geocaching-card-editor", GeocachingCardEditor);
}
pickerDefine("geocaching-card", GeocachingCard, "Geocaching", "Plan a family hunt around nearby caches and keep a map of finds.");
pickerDefine("geocaching-mini-card", GeocachingMiniCard, "Geocaching (Mini)", "Compact geocaching header with expandable nearby cache list.", false);
