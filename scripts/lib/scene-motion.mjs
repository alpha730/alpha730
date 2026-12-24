// SVG image documents have no parent CSS or script. Keep each scene's moving
// marks in its own viewBox so they stay aligned with the illustrated plate.
const leafPath = "M-7 2Q-9-1-11-3L-5-3-7-8-2-6 1-11 3-5 8-7 7-2 11-1Q4 7-3 4L-8 8";

export const coverMotion = `
  @keyframes leaf-fall {
    0% { opacity: 0; transform: translate(0, -12px) rotate(-32deg) scaleX(.78) }
    12% { opacity: .93 }
    40% { transform: translate(-54px, 88px) rotate(52deg) scaleX(.51) }
    70% { opacity: .82; transform: translate(-19px, 167px) rotate(138deg) scaleX(.86) }
    100% { opacity: 0; transform: translate(-104px, 274px) rotate(275deg) scaleX(.62) }
  }
  .leaf { animation: leaf-fall var(--fall) linear var(--delay) infinite }
  @keyframes wind { 0%, 100% { transform: translateX(30px) } 50% { transform: translateX(-48px) } }
  .wind { animation: wind 15s ease-in-out infinite }
`;

export function coverEffects() {
  const leaves = [
    [766, 41, 0.83, 10.8, -8], [716, 72, 0.76, 9.8, -4], [692, 34, 1.03, 10, -6],
    [658, 81, 0.62, 12, -2], [789, 117, 0.82, 9.4, -8], [732, 121, 0.99, 10.1, -3],
    [612, 60, 0.81, 11.3, -5], [744, 32, 1.08, 10.6, -1], [802, 74, 0.78, 12.4, -11],
    [668, 39, 0.72, 10.2, -8.1], [701, 112, 0.85, 11.6, -10], [785, 65, 0.66, 9, -5.5],
  ];
  const colors = ["#be5b3b", "#a94432", "#de8b56"];
  return `<defs><linearGradient id="snow-drift"><stop stop-color="#c5d8e9" stop-opacity="0"/><stop offset=".6" stop-color="#c5d8e9" stop-opacity=".17"/><stop offset="1" stop-color="#c5d8e9" stop-opacity="0"/></linearGradient></defs>
<g class="wind" aria-hidden="true" fill="none" stroke="url(#snow-drift)" stroke-linecap="round"><path d="M372 331q117 5 227-22t223-16" stroke-width="5"/><path d="M400 349q144-4 266-28t178-18" stroke-width="2"/></g>` +
    leaves.map(([x, y, scale, duration, delay], i) =>
      `<g transform="translate(${x} ${y})" aria-hidden="true"><g class="leaf" opacity="0" style="--fall:${duration}s;--delay:${delay}s"><path d="${leafPath}" transform="scale(${scale})" fill="${colors[i % colors.length]}" stroke="#391b1b" stroke-width="1.1" stroke-linejoin="round"/><path d="M-5 4 4-4" transform="scale(${scale})" stroke="#fdb178" stroke-opacity=".68" stroke-width=".65"/></g></g>`).join("");
}

const figure = (name, css, marks) => ({ name, css, marks });

export const chapterScenes = {
  "sandbox.jpg": figure("Who gave the order?", `
    @keyframes inspect-seal {
      0%, 18%, 85%, 100% { opacity: 0; stroke-dashoffset: 1 }
      44%, 66% { opacity: .9; stroke-dashoffset: 0 }
      76% { opacity: 0; stroke-dashoffset: 0 }
    }
    .seal { animation: inspect-seal 6s ease-in-out -1s infinite }
  `, `<circle class="seal" cx="132" cy="108" r="16" fill="none" stroke="#992b20"
    stroke-width="2" stroke-linecap="round" pathLength="1" stroke-dasharray="1" opacity="0"/>`),
  "wall.jpg": figure("A signal along the Wall", `
    @keyframes beacon { 0%, 100% { opacity: .2 } 20%, 45% { opacity: 1 } 34%, 65% { opacity: .48 } }
    .beacon { animation: beacon 3.4s ease-in-out var(--signal) infinite }
    @keyframes snow { from { opacity: 0; transform: translate(22px, -36px) } 20%, 68% { opacity: .72 } to { opacity: 0; transform: translate(-71px, 91px) } }
    .snow { animation: snow 8s linear var(--delay) infinite }
  `, `<defs><radialGradient id="beacon"><stop stop-color="#ffe6a5" stop-opacity=".9"/><stop offset=".23" stop-color="#ffac58" stop-opacity=".48"/><stop offset="1" stop-color="#ff773f" stop-opacity="0"/></radialGradient></defs>
  <ellipse class="beacon" cx="174" cy="102" rx="16" ry="14" fill="url(#beacon)" opacity=".42" style="--signal:-.5s"/>
  <ellipse class="beacon" cx="264" cy="94" rx="15" ry="13" fill="url(#beacon)" opacity=".42" style="--signal:-1.8s"/>
  <ellipse class="beacon" cx="216" cy="143" rx="19" ry="19" fill="url(#beacon)" opacity=".35" style="--signal:-2.6s"/>
  ${[[53, 8], [121, 35], [285, 52], [200, 30], [228, 105], [328, 10], [84, 101], [293, 128], [238, 3], [156, 15]].map(([x, y], i) =>
    `<path class="snow" d="M${x} ${y}l-2.9 2.3" stroke="#d8eafa" stroke-width="1.35" stroke-linecap="round" opacity="0" style="--delay:-${i * 0.81}s"/>`).join("")}`),

  "raven.jpg": figure("The valley comes into focus", `
    @keyframes survey {
      0%, 77%, 100% { opacity: 0; transform: translateY(-46px) }
      9%, 43% { opacity: .86 }
      59%, 76% { opacity: 0; transform: translateY(81px) }
    }
    .survey { animation: survey 6.4s ease-in-out infinite }
    @keyframes sightline { 0%, 74%, 100% { opacity: .25 } 37%, 56% { opacity: .98 } }
    .sightline { animation: sightline 6.4s ease-in-out infinite }
  `, `<defs><linearGradient id="scan"><stop stop-color="#b7e4ff" stop-opacity="0"/><stop offset=".5" stop-color="#c6edff" stop-opacity=".8"/><stop offset="1" stop-color="#b7e4ff" stop-opacity="0"/></linearGradient></defs>
  <g class="sightline" fill="none" stroke="#bfe4f7" stroke-width="1" opacity=".36">
    <ellipse cx="145" cy="115" rx="80" ry="29" stroke-dasharray="2 5"/>
    <ellipse cx="145" cy="115" rx="54" ry="17" stroke-opacity=".75"/>
    <path d="M139 115h12m-6-6v12M95 100l-15-14H64m126 35 24 17h16"/>
  </g>
  <g class="survey" opacity="0" fill="url(#scan)"><path d="M28 83h240v1H28z"/><path d="M28 84h240v11H28z" opacity=".25"/></g>`),

  "scroll.jpg": figure("A visit, set down in ink", `
    @keyframes candle { 0%,100% { opacity: .55 } 13%, 55% { opacity: 1 } 29%, 71% { opacity: .25 } }
    .candle { animation: candle 2.9s ease-in-out infinite }
    @keyframes ink { 0%, 17% { stroke-dashoffset: 1; opacity: 0 } 31% { opacity: .75 } 53%, 80% { stroke-dashoffset: 0; opacity: .75 } 100% { stroke-dashoffset: 0; opacity: 0 } }
    .ink { animation: ink 7.4s ease-in-out var(--write) infinite }
  `, `<defs><radialGradient id="candle"><stop stop-color="#fff3bb" stop-opacity=".92"/><stop offset=".45" stop-color="#ffc369" stop-opacity=".42"/><stop offset="1" stop-color="#ff9d3d" stop-opacity="0"/></radialGradient></defs>
  <ellipse class="candle" cx="63" cy="26" rx="25" ry="24" fill="url(#candle)" opacity=".46"/>
  <g fill="none" stroke="#713b27" stroke-linecap="round" stroke-width="1.2">
    <path class="ink" pathLength="1" stroke-dasharray="1" d="M89 130q17-2 19-3t3 1 5-1l29-4m3-1 13-2" opacity="0" style="--write:-.6s"/>
    <path class="ink" pathLength="1" stroke-dasharray="1" d="M92 138q11-3 25-3l22-4m4 0 11-2" opacity="0" style="--write:-.2s"/>
    <path class="ink" pathLength="1" stroke-dasharray="1" d="M100 144l17-2q20-4 28-3l14-3" opacity="0" style="--write:.2s"/>
  </g>`),

  "dragon.jpg": figure("The eye comes into focus", `
    @keyframes lock-on {
      0%, 12%, 100% { opacity: .12; transform: scale(1.14) }
      35%, 58% { opacity: .72; transform: scale(1) }
      78% { opacity: .12; transform: scale(1) }
    }
    .lock { transform-origin: 0 0; animation: lock-on 7.4s ease-in-out -1.2s infinite }
    @keyframes iris-scan {
      0%, 31% { opacity: 0; transform: translateX(-50px) }
      41% { opacity: .62 }
      57% { opacity: .54 }
      69%, 100% { opacity: 0; transform: translateX(50px) }
    }
    .iris-scan { animation: iris-scan 7.4s ease-in-out -1.2s infinite }
  `, `<g transform="translate(205 88)">
    <defs>
      <clipPath id="iris-aperture"><ellipse rx="49" ry="31"/></clipPath>
      <linearGradient id="iris-scan-light">
        <stop stop-color="#f2c57f" stop-opacity="0"/><stop offset="1" stop-color="#ffe2a6" stop-opacity=".45"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#iris-aperture)">
      <g class="iris-scan" opacity="0">
        <path d="M-8-32H0v64h-8Z" fill="url(#iris-scan-light)"/>
        <path d="M0-32v64" stroke="#ffe2a6" stroke-width="1.4"/>
      </g>
    </g>
    <g class="lock" opacity="0" fill="none" stroke="#ebbd77" stroke-width="1.5" stroke-linecap="round">
    <path d="M-30-36h-10v10m70-10h10v10m0 52v10H30m-60 0h-10V26"/>
    </g>
  </g>`),
  "drishti.jpg": figure("A lantern signals from the tower", `
    @keyframes alert-glow { 0%, 100% { opacity: .24 } 45% { opacity: .65 } }
    .alert-glow { animation: alert-glow 4s ease-in-out infinite }
  `, `<defs><radialGradient id="lantern"><stop stop-color="#ffd891" stop-opacity=".75"/><stop offset="1" stop-color="#ff9d44" stop-opacity="0"/></radialGradient></defs>
  <ellipse class="alert-glow" cx="186" cy="58" rx="45" ry="36" fill="url(#lantern)" opacity=".24"/>`),

  "cherry.jpg": figure("One entry stands out", `
    @keyframes ledger-light { 0%, 100% { opacity: .12 } 50% { opacity: .42 } }
    .ledger-light { animation: ledger-light 6s ease-in-out infinite }
  `, `<defs><radialGradient id="page-light"><stop stop-color="#ffe8b7" stop-opacity=".53"/><stop offset="1" stop-color="#ffe8b7" stop-opacity="0"/></radialGradient></defs>
  <ellipse class="ledger-light" cx="184" cy="91" rx="88" ry="62" fill="url(#page-light)" opacity=".12"/>`),
};

export function chapterEffects(scene) {
  return `<svg x="24" y="89" width="344" height="188" viewBox="0 0 344 188" overflow="hidden" aria-hidden="true">${scene.marks}</svg>`;
}

export const ravenMotion = `
  @keyframes flight { 0%, 100% { transform: translate(0, 0) } 49% { transform: translate(10px, -5px) } }
  .raven-flight { animation: flight 5s ease-in-out infinite }
  @keyframes wing { 0%, 100% { transform: rotate(0) } 26% { transform: rotate(-11deg) } 43% { transform: rotate(4deg) } }
  .raven-wing { transform-origin: 620px 111px; animation: wing 5s ease-in-out infinite }
`;
