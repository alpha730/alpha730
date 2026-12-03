import { C, folio, panel, plate, rect, rule, sheet } from "./book.mjs";
import { actionStrip, chainDrawing, colophonArt } from "./comic-panels.mjs";
import { chapterEffects, chapterScenes, coverEffects, coverMotion, ravenMotion } from "./scene-motion.mjs";

const light = { fill: C.ivory };
const centered = { anchor: "middle" };
const masthead = "THE NORTHERN CHRONICLE";
const heroArt = "An inked weirwood with red leaves rises above a snowy northern keep.";

export const chapterFilename = (mission, index) => mission.panel ?? `chapter-${index + 1}.svg`;

export function hero(person) {
  const w = 800, h = 456;
  const [first, ...last] = person.name.toUpperCase().split(" ");
  return folio(w, h, `${person.name} · The Northern Chronicle`, `${person.role}. ${heroArt}`, ({ label, heading, body }) =>
    sheet(w, h) +
    panel(14, 14, 772, 54, C.teal) +
    rect(15.5, 15.5, 769, 51, "url(#dots)") +
    heading(masthead, 31, 52, 36, light) +
    panel(594, 25, 176, 32, C.gilt) +
    body(`@${person.github}`, 682, 49, 25, centered) +
    panel(14, 79, 772, 308, C.night) +
    plate("hero.jpg", 16, 81, 768, 304, heroArt) +
    `<svg x="16" y="81" width="768" height="304" viewBox="0 0 800 340" preserveAspectRatio="none" overflow="hidden">${coverEffects()}</svg>` +
    panel(16, 81, 768, 304) +
    panel(35, 104, 250, 37, C.gilt) +
    label("THE WATCH BEGINS", 49, 131, 25, { fill: C.ink, ls: 1 }) +
    heading(first, 44, 243, 116, { fill: C.ivory, stroke: C.ink, sw: 7, ls: 2.1 }) +
    heading(last.join(" "), 47, 349, 116, { fill: C.gilt, stroke: C.ink, sw: 7, ls: 2.1 }) +
    panel(14, 397, 772, 45, C.paper) +
    body(person.role, 400, 427, 28, centered), coverMotion);
}

export function chaptersTitle() {
  return folio(800, 96, "Selected work", "Four projects told in comic panels.", ({ heading, body }) =>
    sheet(800, 96) + panel(14, 14, 772, 68, C.gilt) +
    '<path d="M396 15h388v66H460Z" fill="url(#dots)"/>' +
    heading("Selected Work", 30, 66, 50) +
    `<g class="section-arrow"><path d="M745 48h19m-8-8 8 8-8 8" fill="none" stroke="${C.ink}" stroke-width="3"/></g>` +
    body("The journey from ice to fire", 721, 58, 26, { anchor: "end" }), `
      @keyframes section-arrow { 0%, 100% { transform: translateX(-5px) } 40% { transform: translateX(0) } }
      .section-arrow { animation: section-arrow 6s ease-in-out infinite }
    `);
}

export function chapterCard(mission) {
  const w = 392, h = 553;
  const [number, title] = mission.banner.split(" · ");
  const scene = chapterScenes[mission.art];
  const summary = `${mission.title}. ${mission.blurb} ${mission.highlight}. Stack: ${mission.stack.join(", ")}.`;
  return folio(w, h, `${title} · ${mission.title}`, `${mission.artAlt}. ${summary}`, ({ label, heading, body, prose }) =>
    sheet(w, h) + panel(14, 14, 364, 60, C.night) +
    rect(16, 16, 360, 56, "url(#dots)") +
    panel(20, 21, 55, 46, C.gilt) +
    heading(number, 47, 56, 28, centered) +
    heading(title, 86, 57, 32, light) +
    panel(23, 88, 346, 190, C.night) +
    plate(mission.art, 24, 89, 344, 188, mission.artAlt) +
    chapterEffects(scene) +
    panel(31, 239, 285, 32, C.gilt, 2) +
    body(scene.name, 42, 260, 15) +
    actionStrip(mission.art, label) +
    body(mission.title, 24, 388, 21) +
    prose(mission.blurb, 24, 414, 16, 19, 344, { fill: C.muted }) +
    panel(24, 469, 344, 29, "#ecd4aa", 1.6) +
    body(mission.highlight, 32, 489, 14, { fill: C.wine }) +
    prose(mission.stack.join(" · "), 24, 523, 14, 16, 344, { fill: C.muted }), scene.css);
}

export function chain({ chain: disciplines }) {
  const w = 800, h = 515;
  const description = disciplines.map((d) => `${d.label} (${d.metal}): ${d.items.join(", ")}.`).join(" ");
  return folio(w, h, "The Maester's Chain", description, ({ heading, label, prose }) =>
    sheet(w, h) +
    panel(14, 14, 772, 66, C.teal) +
    rect(16, 16, 768, 62, "url(#dots)") +
    heading("The Maester’s Chain", 32, 66, 48, light) +
    label("THE TOOLKIT", 764, 58, 25, { fill: C.ivory, anchor: "end" }) +
    panel(14, 91, 772, 137, "#d4ba87") +
    rect(16, 93, 768, 133, "url(#dots)") +
    `<g class="chain-print">${chainDrawing(disciplines)}</g>` +
    disciplines.map((d, i) => {
      const x = 24 + (i % 2) * 381;
      const y = 242 + Math.floor(i / 2) * 86;
      return panel(x, y, 370, 76, (i % 2) ? "#f1dfb9" : "#e9d6ae", 2) +
        panel(x + 13, y + 11, 17, 17, d.color, 1.8) +
        label(d.label, x + 39, y + 27, 25, { fill: C.ink, ls: 0.3 }) +
        prose(d.items.join(" · "), x + 14, y + 49, 25, 22, 341, { fill: C.muted });
    }).join(""), `
      @keyframes chain-print { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
      .chain-print { animation: chain-print 8s ease-in-out infinite }
    `);
}

export function footer({ person }) {
  const w = 800, h = 234;
  return folio(w, h, "Send a Raven", `Find ${person.name} as @${person.github}. An inked raven flies over a northern keep.`, ({ heading, body }) =>
    sheet(w, h) + panel(14, 14, 772, 206, C.teal) +
    rect(16, 16, 768, 202, "url(#dots)") +
    colophonArt + panel(14, 14, 772, 206) +
    panel(32, 52, 473, 107, C.gilt) +
    heading("Send a Raven", 54, 131, 70) +
    rule(58, 173, 267, C.ivory) +
    body(`@${person.github}`, 56, 201, 27, light), ravenMotion);
}
