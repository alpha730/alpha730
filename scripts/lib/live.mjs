import { C, folio, lozenge, panel, rect, rule, sheet } from "./book.mjs";

const torchMotion = `
  @keyframes torch {
    0%, 100% { transform: scale(.88, .86); fill: #792f39 }
    37% { transform: scale(1.05, 1.18); fill: #b05a31 }
    62% { transform: scale(.92, .95); fill: #8d4931 }
  }
  .torch { transform-box: fill-box; transform-origin: center bottom; animation: torch 2.4s ease-in-out var(--phase) infinite }
`;
const ledgerMotion = `
  @keyframes ink-dry { 0% { opacity: .54 } 100% { opacity: 1 } }
  .fresh-ink { animation: ink-dry 1.15s ease-out var(--phase) both }
`;

// Both the offline build and the daily workflow draw from the same saved data shapes.
export function watchSvg(data) {
  const w = 800, h = 283;
  const weeks = data?.weeks?.slice(-52) ?? [];
  const lit = weeks.filter((v) => v > 0).length;
  const note = weeks.length
    ? `${lit} weeks with public contributions · as of ${data.date}`
    : "Weekly history awaiting refresh";
  const description = data
    ? `${data.total} public contributions in the last 12 months. ${note}.`
    : "No public contribution data has been collected yet.";
  return folio(w, h, "The Long Watch", description, ({ heading, label, body }) => {
    const wall = `<path d="M40 212v-27h12v-13h14v13h14v-13h14v13h612v-13h14v13h14v-13h14v13h12v27Z" fill="#e1caa5" stroke="${C.edge}"/>`;
    const lamps = weeks.map((v, i) => {
      const x = 79 + i * 12.6;
      return v > 0
        ? `<path class="torch" d="M${x} 188q6 6 3 11a3.6 3.6 0 1 1-6-4q2 1 3-7Z" fill="${C.wine}" style="--phase:-${(i % 7) * 0.32}s"/>`
        : `<circle cx="${x}" cy="198" r="2" fill="#9f8867"/>`;
    }).join("");
    return sheet(w, h) +
      panel(14, 14, 772, 107, C.night) +
      rect(16, 16, 768, 103, "url(#dots)") +
      label("CONTRIBUTION LEDGER", 38, 48, 25, { fill: C.gilt }) +
      heading("The Long Watch", 37, 104, 54, { fill: C.ivory }) +
      panel(651, 37, 111, 69, C.gilt) +
      heading(data ? String(data.total) : "—", 706, 92, 52, { anchor: "middle" }) +
      body("Public contributions · last 12 months", 42, 149, 25, { fill: C.muted }) +
      wall + lamps +
      body(note, 42, 252, 25, { fill: C.muted });
  }, torchMotion);
}

export function langSvg(data) {
  const w = 392, h = 324;
  const rows = data?.rows ?? [];
  const description = rows.length
    ? "Public, non-fork repository languages by bytes: " + rows.map((r) => `${r.name} ${r.pct < 0.1 ? "<0.1" : r.pct.toFixed(1)}%`).join(", ") + "."
    : "No language data has been collected yet.";
  return folio(w, h, "Top Languages", description, ({ heading, body }) =>
    sheet(w, h) +
    panel(14, 14, 364, 55, C.gilt) +
    heading("Top Languages", 23, 54, 35) +
    rows.map(({ name, pct }, i) => {
      const y = 94 + i * 31;
      const bar = Math.min(115, Math.max(2, pct / rows[0].pct * 115));
      return body(name, 24, y + 9, 15) +
        rect(154, y, 115, 9, "#dcc7a7") +
        rect(154, y, bar, 9, i === 0 ? C.wine : C.gold, `class="fresh-ink" style="--phase:${i * 80}ms"`) +
        body(`${pct < 0.1 ? "<0.1" : pct.toFixed(1)}%`, 368, y + 9, 15, { anchor: "end" });
    }).join("") +
    body(rows.length ? `Public, non-fork repos · by bytes · ${data.date}` : "Awaiting the first refresh", 24, 298, 13, { fill: C.muted }), ledgerMotion);
}

export function activitySvg(data) {
  const w = 392, h = 324;
  const weeks = data?.weeks?.slice(-26) ?? [];
  const peak = Math.max(0, ...weeks);
  const base = 235, left = 25, right = 367;
  const step = (right - left) / 26;
  const description = data
    ? `${data.total} public contributions in the last 26 weeks, with ${peak} in the busiest week.`
    : "No weekly contribution data has been collected yet.";
  return folio(w, h, "Recent Activity", description, ({ heading, body }) =>
    sheet(w, h) +
    panel(14, 14, 364, 55, C.teal) +
    heading("Recent Activity", 23, 54, 35, { fill: C.ivory }) +
    body(data ? `${data.total} contributions · peak week ${peak}` : "Awaiting the first refresh", 24, 98, 15, { fill: C.muted }) +
    [115, 155, 195, base].map((y) => rule(left, y, right)).join("") +
    weeks.map((v, i) => {
      const bar = v ? Math.max(3, Math.round(v / peak * 120)) : 2;
      const x = left + (26 - weeks.length + i) * step + 2;
      return rect(x.toFixed(2), base - bar, (step - 4).toFixed(2), bar,
        v === 0 ? C.edge : v === peak ? C.wine : C.gold,
        v ? `class="fresh-ink" style="--phase:${i * 24}ms"` : "");
    }).join("") +
    lozenge(left, 253, 2) + lozenge(right, 253, 2) +
    body("26 weeks ago", left + 8, 257, 13, { fill: C.muted }) +
    body("Latest week", right - 8, 257, 13, { anchor: "end", fill: C.muted }) +
    body(data ? `Public contributions · ${data.date}` : "Public contributions", 24, 298, 13, { fill: C.muted }), ledgerMotion);
}
