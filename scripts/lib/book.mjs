import { readFileSync } from "node:fs";
import { Type } from "./type.mjs";

export const C = {
  paper: "#f7e9cb", edge: "#c6af83", ink: "#151f24", muted: "#34434a",
  wine: "#9d332b", gold: "#ad6b1e", night: "#132d35", ivory: "#ffefcf",
  gilt: "#ffc65c", teal: "#20686b", red: "#b73f32",
};

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

export function words(max, T, font, size, copy) {
  const lines = [];
  let line = "";
  for (const word of copy.match(/\S+(?: ·)?/g) ?? []) {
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
    heading: (s, x, y, size, extra) => set("display", s, x, y, size, { ls: 1, ...extra }),
    body: (s, x, y, size, extra) => set("sans", s, x, y, size, extra),
    prose: (s, x, y, size, step, max, extra) => words(max, T, "sans", size, s)
      .map((line, i) => set("sans", line, x, y + step * i, size, extra)).join(""),
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title><desc id="d">${esc(description)}</desc>
${motion ? `<style>@media (prefers-reduced-motion: no-preference) {
${motion.trim()}
}</style>` : ""}
<defs>${T.defs()}
<pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="${C.ink}" opacity=".22"/></pattern>
</defs>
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

export const panel = (x, y, w, h, fill = "none", weight = 3) =>
  rect(x, y, w, h, fill, `stroke="${C.ink}" stroke-width="${weight}"`);

export const sheet = (w, h) =>
  rect(0, 0, w, h, C.paper) + panel(3, 3, w - 6, h - 6, "none", 5);

export function plate(name, x, y, w, h, alt) {
  const bytes = readFileSync(new URL(`../art/comic/${name}`, import.meta.url));
  return `<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" href="data:image/jpeg;base64,${bytes.toString("base64")}"><title>${esc(alt)}</title></image>`;
}
