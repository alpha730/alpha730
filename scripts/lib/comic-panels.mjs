import { C, panel, rect } from "./book.mjs";

// The second strip translates the fantasy action into the project's real workflow.
const actions = {
  "sandbox.jpg": [
    ["READ MESSAGE", "M4 5h34v22H4zM4 5l17 13L38 5M4 27l12-13m22 13L26 14"],
    ["CHECK ACCESS", "M9 13h24v16H9zM14 13V9a7 7 0 0 1 14 0v4M21 19v5"],
  ],
  "wall.jpg": [
    ["TEST INPUT", "M3 5h23v17H3zM8 10h11m-11 5h7m15-2h11m-4-4 4 4-4 4"],
    ["CHECK ACTION", "M21 2l14 5v7q0 10-14 16Q7 24 7 14V7zM14 14l5 5 10-10"],
  ],
  "raven.jpg": [
    ["RADAR + OPTICAL", "M2 9l17-7 18 7-18 7zM2 16l17 7 18-7M2 23l17 7 18-7"],
    ["ASK THE SCENE", "M5 3h31v20H17L8 29v-6H5zM11 12h18m-18 5h12"],
  ],
  "scroll.jpg": [
    ["VOICE NOTE", "M2 16h5l3-7 5 15 5-22 6 27 6-19 4 6h5"],
    ["HEALTH RECORD", "M10 2h17l8 8v20H10zM27 2v8h8M15 14h14m-14 5h14m-14 5h10"],
  ],
  "dragon.jpg": [
    ["SCAN POSTER", "M6 10V4h9m12 0h9v6m0 14v6h-9m-12 0H6v-6M3 17h36"],
    ["CATCH LINGOS", "M21 2l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z"],
  ],
  "drishti.jpg": [
    ["WATCH FEEDS", "M3 6h26v19H3zM29 12l10-6v19l-10-6"],
    ["SEND ALERTS", "M21 3 38 28H4ZM21 12v7m0 4v1"],
  ],
  "cherry.jpg": [
    ["AUDIT LISTING", "M4 4h17v22H4zM8 10h9m-9 5h7m19 5 5 7M34 15a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z"],
    ["REWRITE COPY", "M15 4H5v23h23v-9M12 19l2-6L30 2l5 5-16 11zM27 5l5 5"],
  ],
};

export function actionStrip(art, label) {
  const copy = actions[art];
  return copy.map(([caption, icon], i) => {
    const x = 24 + i * 178;
    return panel(x, 292, 166, 62, i ? "#e5a64b" : "#b1c8bb") +
      rect(x + 1.5, 293.5, 163, 59, "url(#dots)") +
      `<path d="${icon}" transform="translate(${x + 62} 297) scale(.95)" fill="none" stroke="${C.ink}" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/>` +
      label(caption, x + 83, 345, 13, { anchor: "middle", fill: C.ink, ls: 0.7 });
  }).join("") + `<path d="M192 319h7m-4-3 4 3-4 3" fill="none" stroke="${C.ink}" stroke-width="1.7"/>`;
}

export function chainDrawing(disciplines) {
  return disciplines.map(({ color }, i) => {
    const center = 98 + 121 * i;
    const y = 170 + (i % 2 ? 10 : -3);
    const tilt = i % 2 ? 16 : -16;
    return `<g transform="translate(${center} ${y}) rotate(${tilt})" aria-hidden="true">
  <ellipse rx="69" ry="27" fill="none" stroke="${C.ink}" stroke-width="19"/>
  <ellipse rx="69" ry="27" fill="none" stroke="${color}" stroke-width="11"/>
  <path d="M-61-12C-34-31 17-32 49-19" fill="none" stroke="${C.ivory}" stroke-opacity=".76" stroke-width="3" stroke-linecap="round"/>
  <path d="M-44 17q34 14 69 8M-50 12l5 6m61 5 8 1" fill="none" stroke="${C.ink}" stroke-width="2.2"/>
</g>`;
  }).join("");
}

export const colophonArt = `<g aria-hidden="true">
  <path d="M374 220 475 147l17 10 47-27 55 24 32-24 41 22 53-38 62 33v73Z" fill="#4e8882" stroke="${C.ink}" stroke-width="3"/>
  <path d="M372 220q74-57 171-46l20 8 18-11 27 22 30-14 23 23 42-27 35 17 43-13v41Z" fill="#24545b" stroke="${C.ink}" stroke-width="3"/>
  <circle cx="642" cy="97" r="66" fill="${C.gilt}" stroke="${C.ink}" stroke-width="3"/>
  <circle cx="642" cy="97" r="64" fill="url(#dots)"/>
  <g class="raven-flight" fill="${C.ink}" stroke="${C.ink}" stroke-width="2.3" stroke-linejoin="round">
    <path d="M544 118q33-10 54-11 15-2 27-10 18-11 30 1l18 6-18 5q-18 22-51 18-13 3-27 12l4-12-17 9 2-11-16 7 7-11Z"/>
    <path class="raven-wing" d="M609 116q-33-20-51-66-5-12-9-36 17 12 27 35-4-18-2-24 12 12 21 34l-2-13 17 25q16 15 23 32-4 12-24 13Z"/>
    <path d="M616 114q-19 8-42 1m38-19q-18-18-30-44m22 42q-11-13-15-25" fill="none" stroke="#597d7e" stroke-width="1.7"/>
  </g>
  <path d="M728 214v-40h9v-11h9v11h7v-11h9v11h9v40Zm-40 0v-17h8v-8h7v8h9v-8h7v8h9v17Z" fill="${C.ink}"/>
</g>`;
