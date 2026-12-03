import { readFileSync } from "node:fs";
import { Type } from "./type.mjs";

export const C = {
  paper: "#f5ebd7", edge: "#c6ad81", ink: "#241e1b", muted: "#5f5045",
  wine: "#792f39", gold: "#a16f36", night: "#101a22", ivory: "#fff4dc",
  gilt: "#dec08b", line: "#8b7658",
};

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function words(max, T, font, size, copy) {
  const lines = [];
  let line = "";
  for (const word of copy.split(/\s+/)) {
    const next = line ? line + " " + word : word;
    if (line && T.width(font, next, size) > max) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  return [...lines, line];
}

export function folio(width, height, title, description, compose, motion = "") {
  const T = new Type();
  const set = (font, copy, x, y, size, extra = {}) =>
    T.text(font, copy, { x, y, size, fill: C.ink, ...extra });
  const art = compose({
    label: (s, x, y, size, extra) => set("sans", s, x, y, size, { fill: C.wine, ls: 1.55, ...extra }),
    heading: (s, x, y, size, extra) => set("serif", s, x, y, size, extra),
    body: (s, x, y, size, extra) => set("sans", s, x, y, size, extra),
    prose: (s, x, y, size, step, max, extra) => words(max, T, "sans", size, s)
      .map((line, i) => set("sans", line, x, y + step * i, size, extra)).join(""),
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title><desc id="d">${esc(description)}</desc>
${motion ? `<style>@media (prefers-reduced-motion: no-preference) {
${motion.trim()}
}</style>` : ""}
<defs>${T.defs()}<linearGradient id="paper" x2="0" y2="1"><stop stop-color="#fff6e3"/><stop offset=".6" stop-color="${C.paper}"/><stop offset="1" stop-color="#ead8b9"/></linearGradient>
<linearGradient id="shade"><stop stop-color="#0b141b" stop-opacity=".96"/><stop offset=".5" stop-color="#0b141b" stop-opacity=".73"/><stop offset=".8" stop-color="#0b141b" stop-opacity=".09"/><stop offset="1" stop-color="#0b141b" stop-opacity="0"/></linearGradient></defs>
${art}
</svg>
`;
}

export const rect = (x, y, w, h, fill, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;

export const rule = (x, y, end, color = C.edge) =>
  `<path d="M${x} ${y}H${end}" stroke="${color}"/>`;

export const lozenge = (x, y, r, color = C.gold) =>
  `<path d="M${x} ${y-r}l${r} ${r}-${r} ${r}-${r}-${r}Z" fill="${color}"/>`;

export function frame(w, h, dark = false) {
  const border = dark ? C.line : C.edge;
  const corners = [[16, 16, 1, 1], [w - 16, 16, -1, 1], [16, h - 16, 1, -1], [w - 16, h - 16, -1, -1]];
  return rect(7, 7, w - 14, h - 14, "none", `stroke="${border}"`) +
    corners.map(([x, y, sx, sy]) => `<g transform="translate(${x} ${y}) scale(${sx * 0.74} ${sy * 0.74})" fill="none" stroke="${border}"><path d="M0 17V0H17M0 9 9 0M4 18V4H18"/><circle cx="10" cy="10" r="2"/></g>`).join("");
}

export const sheet = (w, h) => rect(0, 0, w, h, "url(#paper)") + frame(w, h);

export function plate(name, x, y, w, h, alt) {
  const bytes = readFileSync(new URL(`../art/chronicle/${name}`, import.meta.url));
  return `<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" href="data:image/jpeg;base64,${bytes.toString("base64")}"><title>${esc(alt)}</title></image>`;
}
