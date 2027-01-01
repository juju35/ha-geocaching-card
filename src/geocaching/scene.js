// 90 px illustrated banner scenes (day/night, 3 layouts) and SVG icon paths.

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

  return `<svg class="scene" viewBox="0 0 520 90" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <defs><linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${skyTop}"/><stop offset="100%" stop-color="${skyBot}"/></linearGradient></defs>
    <rect width="520" height="90" fill="url(#${uid}-sky)"/>
    <g transform="translate(0,8)">${motif}</g>
    <rect y="82" width="520" height="8" fill="${ground}"/>
    <path d="M0 85.5 H520 M40 82 V85.5 M130 82 V85.5 M220 82 V85.5 M310 82 V85.5 M400 82 V85.5 M490 82 V85.5 M85 85.5 V90 M175 85.5 V90 M265 85.5 V90 M355 85.5 V90 M445 85.5 V90" stroke="rgba(0,0,0,0.18)" stroke-width=".7" fill="none"/>
    <rect y="82" width="520" height="1" fill="rgba(255,255,255,0.22)"/>
  </svg>`;
}
