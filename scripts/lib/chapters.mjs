import { C, folio, frame, lozenge, plate, rect, rule, sheet } from "./book.mjs";
import { chainEffects, chainMotion, chapterEffects, chapterScenes, coverEffects, coverMotion, ravenEffects, ravenMotion } from "./scene-motion.mjs";

const centered = { anchor: "middle" };
const light = { fill: C.ivory };
const gilded = { fill: C.gilt, ls: 2.6 };
const heroArt = "A red-leafed weirwood stands above a snowy keep.";
const chainArt = "Forged links in iron, bronze, gold, silver, black iron and copper.";
const footerArt = "A raven lifts over a winter fortress at first light.";

export function hero(person) {
  const w = 800, h = 389;
  return folio(w, h, `${person.name} · A Chronicle of Code`, `${person.role}. ${heroArt}`, ({ label, heading, body }) =>
    rect(0, 0, w, h, C.night) + plate("hero.jpg", 0, 0, w, h, heroArt) +
    coverEffects() + rect(0, 0, w, h, "url(#shade)") + frame(w, h, true) +
    label("A CHRONICLE OF CODE", 44, 79, 26, gilded) +
    heading(person.name, 43, 164, 76, light) +
    lozenge(49, 195, 5, C.gilt) + rule(62, 195, 291, C.line) +
    person.role.split(" · ").map((role, i) => body(role, 44, 239 + i * 34, 29, light)).join("") +
    label(`@${person.github}`, 44, 352, 25, { ...gilded, ls: 1.2 }), coverMotion);
}

export function chaptersTitle() {
  return folio(800, 104, "Selected work", "Four projects, told as chapters.", ({ heading }) =>
    sheet(800, 104) + rule(46, 51, 200) + rule(600, 51, 754) +
    `<g class="gilding">${lozenge(213, 51, 6)}${lozenge(587, 51, 6)}</g>` +
    heading("Selected Work", 400, 65, 45, centered), `
      @keyframes gilding { 0%, 100% { opacity: .58 } 34%, 43% { opacity: 1 } }
      .gilding { animation: gilding 7s ease-in-out infinite }
    `);
}

export function chapterCard(mission) {
  const w = 392, h = 496;
  const [number, chapter] = mission.banner.split(" · ");
  const scene = chapterScenes[mission.art];
  const source = `${mission.title}. ${mission.blurb} ${mission.highlight ?? ""} Stack: ${mission.stack.join(", ")}.`;
  return folio(w, h, `${chapter} · ${mission.title}`, `${mission.artAlt}. ${source}`, ({ label, heading, body, prose }) =>
    sheet(w, h) +
    label(`CHAPTER ${number}`, 24, 37, 13) + rule(137, 32, 368) +
    heading(chapter, 24, 73, 29, { fill: C.ink, ls: 0.3 }) +
    rect(23, 88, 346, 190, C.line) +
    plate(mission.art, 24, 89, 344, 188, mission.artAlt) +
    (scene ? chapterEffects(scene) +
      rect(24, 249, 344, 28, "#121820", 'opacity=".87"') +
      lozenge(38, 263, 3.5, C.gilt) +
      body(scene.name, 50, 268, 14, light) : "") +
    heading(mission.title, 24, 312, 25) +
    prose(mission.blurb, 24, 340, 16, 20, 344, { fill: C.muted }) +
    lozenge(28, 410, 4, C.wine) +
    body(mission.highlight, 40, 415, 15, { fill: C.wine }) +
    rule(24, 433, 368) +
    prose(mission.stack.join(" · "), 24, 460, 15, 18, 344, { fill: C.muted }), scene?.css);
}

export function chain({ chain: disciplines }) {
  const w = 800, h = 600;
  const description = disciplines.map((d) => `${d.label} (${d.metal}): ${d.items.join(", ")}.`).join(" ");
  return folio(w, h, "The Maester’s Chain", `${chainArt} ${description}`, ({ heading, label, prose }) =>
    sheet(w, h) +
    heading("The Maester’s Chain", 400, 72, 49, centered) +
    label("TOOLS BY DISCIPLINE", 400, 113, 25, centered) +
    rect(29, 135, 742, 166, C.line) + plate("chain.jpg", 30, 136, 740, 164, chainArt) + chainEffects +
    disciplines.map((d, i) => {
      const x = 41 + (i % 2) * 377;
      const y = 344 + Math.floor(i / 2) * 88;
      return lozenge(x + 5, y - 9, 5, d.color) +
        label(d.label, x + 19, y, 25, { ls: 0.7 }) +
        prose(d.items.join(" · "), x + 19, y + 30, 26, 26, 332, { fill: C.muted });
    }).join(""), chainMotion);
}

export function footer({ person }) {
  const w = 800, h = 238;
  return folio(w, h, "Send a Raven", `Find ${person.name} on GitHub as @${person.github}. ${footerArt}`, ({ heading, label }) =>
    rect(0, 0, w, h, C.night) + plate("footer.jpg", 0, 0, w, h, footerArt) +
    ravenEffects + rect(0, 0, w, h, "url(#shade)") + frame(w, h, true) +
    rule(45, 65, 131, C.line) + lozenge(142, 65, 4, C.gilt) +
    heading("Send a Raven", 43, 133, 63, light) +
    label(`@${person.github}`, 45, 181, 26, gilded), ravenMotion);
}
