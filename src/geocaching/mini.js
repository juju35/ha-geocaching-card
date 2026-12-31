import { GeocachingCard } from "./card.js";

export class GeocachingMiniCard extends GeocachingCard {
  constructor() {
    super();
    this.mini = true;
    this.open = false;
  }
}
