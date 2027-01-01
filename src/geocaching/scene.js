// The illustrated header (90 px, by day and by night) and the icons.
import { cloud, disc, fir, GREEN, leaves, line, meadow, moon, oval, place, rect, round, sceneSvg, shadow, shape, srand, stone, text, times } from "./scene-kit.js";

export const GC_ICONS = {
  pin: "M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z",
  expand: "M10,21V19H6.41L10.91,14.5L9.5,13.09L5,17.59V14H3V21H10M14.5,10.91L19,6.41V10H21V3H14V5H17.59L13.09,9.5L14.5,10.91Z",
  collapse: "M19.5,3.09L15,7.59V4H13V11H20V9H16.41L20.91,4.5L19.5,3.09M4,13V15H7.59L3.09,19.5L4.5,20.91L9,16.41V20H11V13H4Z",
};

export const svgPath = (d, cls = "icon") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(open ? GC_ICONS.collapse : GC_ICONS.expand)}</button>`;
}

// A map, a compass and a receiver on a rock, in the mountains. `distance`: that of the next cache, on the receiver;
// `found`: one flag for each of the two nearest caches, whose pins are green once found.
const drawGeocaching = ({ night, distance, found }) => {
  srand(23);
  const peaks = shape("M200 66L262 26L292 46L330 12L372 48L404 28L450 60L520 34V84H200Z", "#a9bfd0") + shape("M330 12L346 26L338 30L332 25L324 31L316 24ZM262 26L273 34L264 36L256 31ZM404 28L414 35L406 38L396 34Z", "#ffffff") +
    shape("M330 12L372 48L360 66L338 42Z", "#93abc0") + shape("M0 72Q120 56 240 66T430 62T520 58V84H0Z", "#9fc08c");
  const map = shadow(0, 1, 52, 0.28) + shape("M-48-3L-24-8L0-3L24-8L50-3L42-38L20-43L0-38L-20-43L-40-38Z", "#eadfb8") +
    shape("M-24-8L0-3V-38L-20-43ZM24-8L50-3L42-38L20-43Z", "#dccf9f", 'opacity=".75"') + shape("M-45-16Q-30-24-17-18T6-20T46-22L48-12Q30-16 18-10T-10-10T-46-9Z", "#bcd6a0") +
    line("M-37-30Q-28-38-20-32T-24-22Q-36-20-37-30M-33-30Q-28-35-23-31T-26-25Q-33-24-33-30M8-31Q18-39 30-33T28-22Q10-20 8-31M13-30Q19-36 26-32T25-25Q14-23 13-30M17-29.6Q20-32 23-30.4", "#c08f55", 0.7) +
    line("M-42-12Q-20-18-4-14T22-17T46-26", "#5f9fd0", 1.8) + line("M-30-12L-16-22L0-26L14-14L30-28", "#c0392b", 1.3, 'stroke-dasharray="3 2.4"') +
    line("M-24-8L-20-43M0-3V-38M24-8L20-43", "#b9a976", 0.6);
  const pin = (x, y, c, d) => place(x, y, oval(0.8, 0.3, 2.6, 0.9, "#1b2430", 'opacity=".3"') + shape("M0 0Q-5.6-7-5.6-11A5.6 5.6 0 0 1 5.6-11Q5.6-7 0 0Z", c) +
    shape("M2-16.2A5.6 5.6 0 0 1 5.6-11Q5.6-7 0 0Q3.4-9 2-16.2Z", d) + disc(0, -11, 2.1, "#ffffff"));
  const compass = shadow(0, 1, 20, 0.3) + disc(0, -19, 20, "#9c6b1f") + disc(0, -19, 18.4, "#e3b04b") + disc(0, -19, 15.6, "#fbf7ea") +
    line(times(24, (i) => { const a = (i * Math.PI) / 12; const q = i % 6 ? 13.6 : 12; return `M${round(Math.cos(a) * q)} ${round(-19 + Math.sin(a) * q)}L${round(Math.cos(a) * 15)} ${round(-19 + Math.sin(a) * 15)}`; }), "#5b5f66", 0.6) +
    text(0, -26.6, 5.4, "#39424d", "N") + shape("M-2.4-20L6.5-30L2.4-18Z", "#d23b2e") + shape("M2.4-18L-6.5-8L-2.4-20Z", "#51606f") +
    disc(0, -19, 1.7, "#e3b04b") + line("M-12-29Q-6-35 2-34.4", "#ffffff", 1.2, 'opacity=".8"') + rect(-3, -43, 6, 4.5, "#9c6b1f", 1.5) +
    line("M-4-44.5Q0-50 4-44.5", "#9c6b1f", 1.4);
  const gps = shadow(0, 0, 15, 0.3) + shape("M-13 0Q-14-36-10-40H10Q14-36 13 0Z", "#e0862a") + shape("M8-40H10Q14-36 13 0H9Q11-30 8-40Z", "#b4651a") +
    rect(-9.6, -36, 19.2, 20, "#25323c", 2) + rect(6, -48, 4.6, 9, "#323d46", 1.6) + [-6, 0, 6].map((x) => disc(x, -7, 2.2, "#3a4651") +
    disc(x - 0.5, -7.6, 0.8, "#71808c")).join("");
  // The first pin still to find: someone walks to it on the map.
  const target = found.indexOf(false);
  const walker = target < 0 ? "" : `<g class="walker${target ? "" : " left"}">${disc(0, 0, 4.4, "#2563eb", 'opacity=".28"') + disc(0, 0, 2.6, "#ffffff") + disc(0, 0, 1.8, "#2563eb")}</g>`;
  const pins = found.map((ok, i) => `<g class="${i === target ? "target" : ""}">${pin(i ? 405 : 352, i ? 47 : 53, ok ? "#2f9e59" : "#e0862a", ok ? "#1f7a42" : "#b4651a")}</g>`).join("");
  const ink = night ? "#123020" : "#22402c";
  const screen = distance ? text(464, 52.5, Math.min(7.6, 27 / distance.length), ink, distance) + text(464, 60, 6, ink, "km") : line("M459 53.5L462.6 57L469 49.6", ink, 1.8);
  return {
    sky: ["#a8d6ee", "#f2f6e6"],
    back: cloud(232, 20, 0.7) + cloud(470, 14, 0.8) + peaks + times(6, (i) => fir(470 + i * 10, 74 + (i % 2) * 2, 26 +
      (i % 3) * 6, ["#58886a", "#6a9a78", "#88b38e"])) + times(4, (i) => fir(246 + i * 11, 75, 20 + (i % 2) * 7, ["#58886a", "#6a9a78", "#88b38e"])),
    front: shape("M270 82Q272 74 290 73.4L420 71.6Q506 71 520 77V82Z", "#8d9296") + shape("M272 78Q280 74 292 73.4L420 71.6Q500 71 518 76Q440 73.6 380 75.4T272 78Z", "#b9bdbe") +
      line("M310 77l6 4M392 76l-4 5M462 75l8 6", "#6c7378", 0.7) + place(376, 76, map) + walker + pins + `<g class="wide">${place(306, 79, compass, 0.92)}</g>` +
      place(464, 79, gps) + leaves(508, 74, 9, GREEN) + stone(492, 82, 16, 8),
    ground: meadow("#6f8f52", "#56753f"),
    glow: (night ? moon(430, 14) : "") + rect(454.4, 43, 19.2, 20, night ? "#8fd0a0" : "#cfe6c2", 2) + screen,
  };
};

export const geocachingScene = (state) => sceneSvg(drawGeocaching, state);
