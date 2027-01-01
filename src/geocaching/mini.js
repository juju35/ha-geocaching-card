import { GeocachingCard } from "./card.js";

export class GeocachingMiniCard extends GeocachingCard {
  mini = true;

  static getConfigElement() {
    const editor = GeocachingCard.getConfigElement();
    editor.mini = true;
    return editor;
  }

  getGridOptions() {
    return this.open ? { columns: 12, min_columns: 6 } : { columns: 6, min_columns: 6 };
  }
}
