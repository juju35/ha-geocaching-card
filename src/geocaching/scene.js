// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

export const GC_ICONS = {
  pin: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z",
  expand: "M10 4H4v6h2V6h4V4zm10 6V4h-6v2h4v4h2zm-6 10h6v-6h-2v4h-4v2zM4 14v6h6v-2H6v-4H4z",
  collapse: "M8 4v4H4v2h6V4H8zm8 0v6h6V8h-4V4h-2zm-6 10H4v2h4v4h2v-6zm8 0v6h2v-4h4v-2h-6z",
};

export const svgPath = (d, size = 18) =>
  `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;

export function zoomButton(open, t) {
  const icon = open ? GC_ICONS.collapse : GC_ICONS.expand;
  const label = t(open ? "zoom_out" : "zoom_in");
  return `<button class="zoom" type="button" title="${label}" aria-label="${label}" aria-expanded="${open}">${svgPath(icon, 15)}</button>`;
}

export function geocachingScene({ layout, night, uid }) {
  const skyTop = night ? "#0b2419" : "#dcfce7";
  const skyBot = night ? "#14532d" : "#bbf7d0";
  const ground = night ? "#052e16" : "#15803d";

  let motif = "";
  if (layout === "map") {
    motif = `
      <path d="M270 30 Q350 18 420 34 T490 28" stroke="#15803d" stroke-width="1.5" fill="none" opacity="0.45"/>
      <path d="M270 50 Q360 38 430 52 T490 48" stroke="#15803d" stroke-width="1.5" fill="none" opacity="0.45"/>
      <circle cx="345" cy="36" r="6" fill="#d97706"/>
      <circle cx="425" cy="48" r="6" fill="#15803d"/>`;
  } else if (layout === "logbook") {
    motif = `
      <rect x="358" y="36" width="66" height="36" rx="6" fill="#15803d"/>
      <rect x="366" y="42" width="50" height="8" rx="3" fill="#bbf7d0"/>
      <circle cx="391" cy="60" r="6" fill="#fbbf24"/>`;
  } else {
    motif = `
      <polygon points="335,74 352,30 369,74" fill="#166534"/>
      <polygon points="365,74 385,22 405,74" fill="#15803d"/>
      <circle cx="435" cy="38" r="14" fill="none" stroke="#d97706" stroke-width="2.5"/>
      <polygon points="435,28 439,38 435,48 431,38" fill="#d97706"/>`;
  }

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <rect y="74" width="520" height="16" fill="${ground}" opacity="0.45"/>
    ${motif}
  </svg>`;
}
