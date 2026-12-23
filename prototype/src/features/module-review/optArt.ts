/** Art for the OPT review. Faces use the shared 32×32 CAE palette. */
const blue = "#1d4796";
const teal = "#247e75";
const amber = "#b2600a";
const danger = "#c7463a";
const paper = "#ffffff";

type Tone = "geo" | "pale" | "acc" | "teal";
const edge = (tone: Tone) =>
  ({ geo: blue, pale: "#7f97b1", acc: amber, teal })[tone];

const path = (d: string, color = blue, width = 1.5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
// A narrow light keyline separates foreground actions from the edges they cross.
const actionPath = (d: string, color = teal, width = 2) =>
  path(d, paper, width + 2) + path(d, color, width);
const fillPath = (d: string, color: string) =>
  `<path d="${d}" fill="${color}"/>`;
const rect = (x: number, y: number, w: number, h: number, color: string, stroke: string, rx = 1.5) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}" stroke="${stroke}" stroke-width="1"/>`;
const dot = (x: number, y: number, radius: number, color = teal) =>
  `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}"/>`;
const face = (d: string, tone: Tone, side: "Top" | "Left" | "Right") =>
  `<path d="${d}" fill="url(#${tone}${side})" stroke="${edge(tone)}" stroke-width=".85" stroke-linejoin="round"/>`;
const ground = (x = 16, y = 27, r = 11) =>
  `<ellipse class="shadow" cx="${x}" cy="${y}" rx="${r}" ry="1.8"/>`;
const shadow = ground();
const move = (x: number, y: number, detail: string) =>
  `<g transform="translate(${x} ${y})">${detail}</g>`;

function box(cx = 15, y = 5, half = 10, wall = 10, tone: Tone = "teal") {
  const left = cx - half;
  const right = cx + half;
  const upper = y + half / 2;
  const middle = y + half;
  return (
    face(`M${cx} ${y} ${right} ${upper} ${cx} ${middle} ${left} ${upper}Z`, tone, "Top") +
    face(`M${left} ${upper} ${cx} ${middle}V${middle + wall}L${left} ${upper + wall}Z`, tone, "Left") +
    face(`M${cx} ${middle} ${right} ${upper}V${upper + wall}L${cx} ${middle + wall}Z`, tone, "Right") +
    path(`M${left + 2} ${upper} ${cx} ${middle - .6} ${right - 2} ${upper} M${cx} ${middle + 1}v${wall - 2}`, paper, .75)
  );
}

function windowCard(detail: string, x = 4, y = 6, width = 24, height = 20, tone: Tone = "geo") {
  const corner = x + width;
  return (
    rect(x + 1.4, y + 1.6, width, height, `url(#${tone}Left)`, edge(tone)) +
    rect(x, y, width, height, `url(#${tone}Top)`, edge(tone)) +
    face(`M${x + 1.5} ${y}H${corner - 1.5}Q${corner} ${y} ${corner} ${y + 1.5}V${y + 5}H${x}V${y + 1.5}Q${x} ${y} ${x + 1.5} ${y}Z`, tone, "Right") +
    path(`M${x + 2} ${y + 1}H${corner - 2}`, paper, .65) +
    dot(x + 3.3, y + 2.9, .8, paper) +
    detail
  );
}

function document(detail: string, x = 7, y = 3) {
  return move(x, y,
    face("M2 2h12l6 6v18H2z", "pale", "Left") +
    face("M0 0h12l6 6v18H0z", "pale", "Top") +
    face("M12 0v6h6z", "geo", "Left") +
    path("M1.5 22.4V1.6h9", paper, .75) +
    detail,
  );
}

function folder(detail = "") {
  return shadow +
    face("M4 8h9l3 3h11v14H4z", "geo", "Left") +
    face("M4 14h24l-3 12H6z", "geo", "Top") +
    path("M6 15h20", paper, .8) +
    detail;
}

function badge(action: string, tone: Tone = "geo") {
  return `<circle cx="24.5" cy="24.5" r="5" fill="url(#${tone}Top)" stroke="${edge(tone)}" stroke-width="1.05"/>` + action;
}

function tile(x: number, y: number, tone: Tone = "teal", w = 9, h = 7) {
  return rect(x + 1.1, y + 1.3, w, h, `url(#${tone}Right)`, edge(tone), 1) +
    rect(x, y, w, h, `url(#${tone}Top)`, edge(tone), 1) +
    path(`M${x + 2} ${y + 2}h${w - 4}`, paper, .72);
}

function workflow() {
  return path("M9 10v5h14v-5M16 15v6", teal, 1.6) +
    tile(3, 4) + tile(20, 4) + tile(12, 20, "acc", 8, 7);
}

function lock(open = false, vertical = false) {
  const x = vertical ? 5 : 0;
  return ground(16 + x, 26, 9) +
    (vertical ? path("M5.5 5.5v21M2.8 8.4l2.7-2.9 2.7 2.9M2.8 23.6l2.7 2.9 2.7-2.9", blue, 1.75) : "") +
    move(x, 0,
      path(open ? "M12 14V9a5 5 0 0 1 10 0v1" : "M11 15V9a5 5 0 0 1 10 0v6", blue, 2.35) +
      rect(8, 14, 16, 12, "url(#geoLeft)", blue, 2.4) +
      path("M10 16h12", paper, .85) +
      dot(16, 19, 1.45, blue) +
      path("M16 19v3", blue, 1),
    );
}

const closeMark = path("m22.7 22.7 3.8 3.8m0-3.8-3.8 3.8", amber, 1.4);
const addMark = path("M22 24.5h5m-2.5-2.5v5", blue, 1.5);
const ports = [tile(2, 12, "geo", 5, 6), tile(25, 12, "acc", 5, 6)];
const dataCylinder =
  `<path d="M2 11h9v8.5c0 2.8-9 2.8-9 0z" fill="url(#tealLeft)" stroke="${teal}" stroke-width="1"/>` +
  `<ellipse cx="6.5" cy="11" rx="4.5" ry="2.3" fill="url(#tealTop)" stroke="${teal}" stroke-width="1"/>` +
  path("M2.4 15.6c1.2 1.5 7 1.5 8.2 0", paper, .85);
const cross = path("M13 16l6 6m0-6-6 6", amber, 1.75);
const rows = path("M3 10h11m-11 4h11m-11 4h7", blue, 1.25);

function disk(detail = "") {
  return shadow +
    face("M5 5h19l4 4v18H5z", "geo", "Left") +
    face("M4 4h19l3 3v18H4z", "geo", "Top") +
    rect(8, 4.4, 14, 8.7, "url(#paleLeft)", blue, .7) +
    rect(8, 17, 14, 7.8, "url(#paleTop)", blue, .7) +
    path("M17 6.4v4.6M11 20.3h8", blue, 1.4) +
    detail;
}

function turnaround(redo = false) {
  const art = face("M3 15 13 6V11C23 11 28 16 29 25Q23 18 13 19V24Z", "teal", "Left") +
    path("M5 15 12 8.6M14 12.3Q22 12.3 25.5 18", paper, .8);
  return redo ? `<g transform="translate(32 0) scale(-1 1)">${art}</g>` : art;
}

function dataChart(trend = false, framed = false) {
  const bars = face("M8 21h4v5H8z", "geo", "Left") +
    face("M15 17h4v9h-4z", "teal", "Left") +
    face("M22 13h4v13h-4z", "acc", "Left");
  return (framed ? rect(2.7, 4.5, 26.6, 24.5, "url(#paleTop)", "#7f97b1") : "") +
    path("M5 8v18h22") + bars +
    (trend ? path("M8 17l6-4 5 1 6-6m-3 0h3v3", amber, 1.45) : "");
}

const parallelFit = path("M3 16H7M7 9V23M7 9H11M7 23H11", blue, 1.8) +
  [3, 17].map(y => move(11, y, rect(0,0,18,11,"url(#tealTop)",teal) +
    path("M2 9C6 9 7 1 11 3L16 7",teal,1.8))).join("");
const parallelDesign = tile(8, 3, "geo", 19, 19) + tile(4, 8, "geo", 19, 19) +
  path("M10 9V26M17 9V26M5 14H22M5 21H22", blue, .9) +
  dot(7.3,17.5,2,amber) + dot(13.5,11.5,2,amber) + dot(20,24,2,amber);

function dataTransfer(importing: boolean) {
  const arrow = importing ? "M28.5 20H14m3.8-3.8L14 20l3.8 3.8" : "M14 20h14.5m-3.8-3.8L28.5 20l-3.8 3.8";
  return windowCard(path("M7 15h9", teal, 1.45), 3, 5, 20, 20, "teal") +
    actionPath(arrow, blue, 2.05);
}

function plot(detail: string) {
  return rect(4, 5, 24, 22, "url(#paleTop)", "#7f97b1", 1.5) +
    path("M8 10v13h16", "#7f97b1", 1.15) +
    detail;
}

const plotDots = [[10, 13], [15, 13], [21, 13], [10, 18], [15, 18], [21, 18], [10, 22], [15, 22], [21, 22]];
const play = face("M12 10l10 6-10 6z", "acc", "Left");
const button = rect(5, 5, 22, 22, "url(#tealTop)", teal, 2) + path("M7 7h18", paper, .8);
const pauseBars = face("M11 10h3v12h-3zM18 10h3v12h-3z", "teal", "Right");

export const optArt = {
  removeBox: shadow + windowCard(path("M9 15h12m-12 4h8", blue, 1.1), 4, 5, 24, 20, "teal") +
    badge(path("M22 24.5h5", danger, 1.8), "acc"),
  insertBox: shadow + windowCard(path("M6 16h4m6 0h4", teal, 1.5) + tile(10, 13, "teal", 7, 5), 3, 5, 24, 20, "teal") +
    badge(addMark),
  dataLink: dataCylinder + tile(25, 13, "acc", 5, 6) + actionPath("M12 16h10.5m-3.6-3.6L22.5 16l-3.6 3.6", teal, 1.9),
  sendSignal: tile(3, 12, "geo", 7, 7) + dot(14, 15.5, 1.6, amber) +
    face("M16.5 14h5v-4.5l7 6-7 6V17h-5z", "acc", "Left"),
  signalLink: path("M6 15h6l2-5 4 10 2-5h6", amber, 2.1) + ports.join(""),
  workflow: workflow(),
  exportWorkflow: '<g transform="translate(0 8) scale(.72)">' + workflow() +
    '</g>' + actionPath("M20 12 28 4m-6.5 0H28v6.5", blue, 2.15),
  lock: lock(),
  unlock: lock(true),
  lockVertical: lock(false, true),
  unlockVertical: lock(true, true),
  project: folder() + document(path("M3.5 11h11m-11 3.5h8", teal, 1.1), 9, 2) +
    face("M4 15h24l-3 11H6z", "geo", "Left") +
    path("M6 16h20", paper, .75) + path("M9 20h8", blue, 1.25),
  validate: windowCard(path("m10 18 3.4 3.2 8.5-8", teal, 2)),
  copy: document("", 9, 2) + document(rows, 4, 4.5),
  cut: path("M10 11L16 16 27 24M10 21L16 16 27 8", blue, 1.65) +
    dot(16, 16, 2.1, blue) + dot(16, 16, .9, paper) +
    `<circle cx="7.5" cy="9" r="3.5" fill="url(#tealTop)" stroke="${teal}"/><circle cx="7.5" cy="23" r="3.5" fill="url(#accTop)" stroke="${amber}"/>`,
  delete: shadow + face("M8 11h16l-2 15H10z", "pale", "Left") +
    face("M7 8h18v3H7z", "geo", "Top") + path("M13 8V5h6v3", blue, 1.35) + cross,
  edit: path("M5 26h22", "#7f97b1", 1.15) +
    face("M7 20 21 6l5 5-14 14-6 1z", "geo", "Left") +
    face("M20 7l3-3 5 5-3 3z", "pale", "Top") +
    path("m8.5 20.5 3 3M9 20 21 8", paper, 1) + fillPath("M6 26l1.5-4.5 3 3z", blue),
  paste: shadow + rect(6, 7, 20, 20, "url(#geoLeft)", blue) +
    rect(10, 10, 12, 13, "url(#paleTop)", blue) +
    rect(11, 5, 10, 6, "url(#accTop)", amber) + path("M13 15h6m-6 4h6", blue, 1.2),
  redo: turnaround(true),
  undo: turnaround(),
  find: plot(path("m9 20 4-4 3 1 6-4", teal, 1.45)) +
    `<circle cx="19.5" cy="13.5" r="5.8" fill="#fff" fill-opacity=".5" stroke="${blue}" stroke-width="1.8"/>` +
    path("m24 18 5 5", blue, 2.65),
  overflow: rect(5, 7, 22, 18, "url(#paleTop)", "#7f97b1") +
    fillPath("M10 13h12l-6 7z", blue),
  closeAll: windowCard("", 7, 4, 20, 16, "pale") +
    windowCard("", 3, 8, 21, 17) + badge(closeMark, "acc"),
  closeCurrent: windowCard(path("M9 16h10m-10 4h8", blue, 1), 4, 6, 23, 18) + badge(closeMark, "acc"),
  new: ground(13, 22, 9) + box(13, 5, 8, 9, "teal") + badge(addMark),
  open: folder(face("M17 9h7v4h-7z", "acc", "Left")),
  publish: folder(actionPath("M19 19.5v-16m-4 4 4-4 4 4", teal, 2.2)),
  save: disk(),
  saveAs: disk(badge(path("m22 26.5 4.6-4.6 1 1-4.6 4.6-1.6.5z", amber, 1.05), "acc")),
  parentDirectory: folder(actionPath("M22 21H12V11m-3.5 3.5L12 11l3.5 3.5", blue, 1.95)),
  pythonScript: document(path("M4 18V9h3a2.5 2.5 0 0 1 0 5H4M10 12l2.5 5 2.5-5m-2.5 5-2 4", blue, 1.8)),
  report: document(path("M3.5 10.5h11m-11 3h9", blue, 1.2) +
    fillPath("M4 20v-3h2.2v3m2 0v-4h2.2v4m2 0v-5.2h2.2V20z", teal)),
  table: windowCard(path("M5 14h21m-21 5h21m-15-8v13m7-13v13", "#557490", 1.2) +
    rect(18.4, 19.3, 8.3, 4.9, "url(#accTop)", amber, .2), 4, 6, 23, 18, "teal"),
  dataExport: dataTransfer(false),
  dataImport: dataTransfer(true),
  results: dataChart(),
  chart: dataChart(true, true),
  plugin: shadow + face("M5 9H12A4 4 0 1 1 19 9H25V15A4 4 0 1 1 25 22V27H17A4 4 0 1 0 10 27H5V21A4 4 0 1 0 5 14Z", "geo", "Left") +
    path("M8 11H21", paper, .9),
  settings: face("M13 4h6l1 3 2 1 3-1 3 5-2 2v3l2 2-3 5-3-1-2 1-1 4h-6l-1-4-2-1-3 1-3-5 2-2v-3l-2-2 3-5 3 1 2-1z", "teal", "Left") +
    `<circle cx="16" cy="16" r="4.8" fill="url(#paleTop)" stroke="${teal}" stroke-width="1.15"/>`,
  parallelApproximation: parallelFit,
  estimation: plot(
    face("M10 19h3v4h-3zm4-5h3v9h-3zm4 2h3v7h-3z", "teal", "Left") +
    face("M22 19h2v4h-2z", "acc", "Left"),
  ),
  experiment: plot(plotDots.map(([x, y], i) => dot(x, y, 1.36, i % 3 === 1 ? amber : teal)).join("")),
  parallelExperiment: parallelDesign,
  multidisciplinary: path("M8 7l8 9 8-9M8 25l8-9 8 9", teal, 1.45) +
    tile(3, 4, "teal", 8, 5) + tile(21, 4, "geo", 8, 5) +
    tile(3, 22, "acc", 8, 5) + tile(21, 22, "teal", 8, 5) + dot(16, 16, 2.4, teal),
  optimizationModel: ground(16, 26) + box(16, 4, 11, 11, "teal") +
    path("m8 15 5 5v4m0-4 4-5 7-3", paper, 1.4),
  multipleObjective: plot(path("M11 11q2 9 12 9", teal, 1.55) +
    dot(11, 11.8, 1.95, amber) + dot(15.8, 17.5, 1.95, amber) + dot(23, 20, 1.95, amber)),
  singleObjective: plot(path("M10 12q7 16 14 0", teal, 1.7) + dot(17, 20, 2.35, amber)),
  sensitivity: plot(face("M9 12h13v2H9zM9 17h9v2H9z", "teal", "Left") +
    face("M9 22h5v2H9z", "acc", "Left")),
  sixSigma: plot(path("M9 21q4 0 5-6 2-7 4 0 1 6 6 6", teal, 1.6) +
    path("M10.5 11v10m12-10v10", amber, 1.3)),
  surrogate: plot(path("M9 21q2-8 7-7 4 0 8-4", teal, 1.5) +
    dot(10, 19, 1.35, amber) + dot(14, 15, 1.35, amber) +
    dot(19, 16, 1.35, amber) + dot(23, 11, 1.35, amber)),
  pause: button + pauseBars,
  restart: play + path("M25 16a9 9 0 1 1-3.9-7.4M21.4 4.6v4.6h4.6", teal, 1.8),
  run: button + play,
  stop: button + face("M11 11h10v10H11z", "acc", "Left"),
};

const applicationSymbols = {
  abaqus: face("M0 2 5 0 9 3 6 8 1 9z", "geo", "Top") +
    face("M0 2 5 0 6 5z", "geo", "Left") + face("M1 9 6 5 6 8z", "acc", "Left") +
    path("M9 3 6 5 1 9", blue, .8),
  adams: path("M1.6 7.5 7.3 2.2", blue, 1.65) + dot(1.5, 7.6, 1.55, teal) + dot(7.6, 2, 1.55, blue),
  amesim: path("M0 1h7v7H1V4h7", teal, 1.2) + dot(4.3, 1, 1.25, blue) + dot(4.3, 8, 1.25, blue),
  ansys: path("M2 1v3h5V1M4.5 4v4", blue, 1.05) + dot(2, 1, 1.4) + dot(7, 1, 1.4) + dot(4.5, 8, 1.4, amber),
  catia: face("M0 7Q1 1 4 1q3 2 5-1-1 6-4 8Q3 6 0 7z", "geo", "Left") +
    path("M1.5 4.6q1.6-1.8 3.4-.7t2.7-1.3", paper, .85),
  cfx: path("M0 1q3 5 8 3M0 7q3-4 8-3", teal, 1.05) + path("m6 2 2 2-2 2", blue, 1.1),
  codeV: path("M-.1 3h4.6L9.3.6M-.1 6h4.6l4.8 2.4", amber, .9) +
    face("M2.4 0h3.4q-2 4.5 0 9H2.4q2-4.5 0-9z", "geo", "Left"),
  excel: path("M0 0h9v9H0zM0 3h9M0 6h9M3 0v9M6 0v9", teal, .85) + fillPath("M6 6h3v3H6z", "#ffc35c"),
  parser: path("M0 0h4.2v8.4H0zM1 2.2h2.2M1 4.4h2.2", blue, 1.05) + path("M4.8 4.2h4.2M7 2.2l2 2-2 2", teal, 1.15),
  fluent: path("M0 2q3-4 8 1M0 5q3-4 8 1M0 8q3-4 8 1", teal, 1.15),
  hyperworks: path("M1 1h7v7H1zM1 1l7 7M8 1 1 8", blue, 1) + dot(4.5, 4.5, 1.3, amber),
  local: rect(0,1,9,6,"url(#geoTop)",blue,.6) + path("M4.5 7v2M2 9h5M1 3h7",blue,.85),
  nastran: face("M0 2l8-2v3L0 5z", "geo", "Left") + face("M0 6l8-2v3L0 9z", "geo", "Right") +
    path("M2 4.3v1.3m4-2.2v1.3", blue, 1.4),
  op2: rect(.3, .1, 8, 8.4, "url(#paleTop)", blue, .9) + path("M2 3.2h4m-4 2.5h1m1 0h2", teal, 1.1),
  proe: face("M0 1 3.5 0v4.5L7 3l2 .8L3.5 6.5 0 5z", "geo", "Top") +
    face("M0 5l3.5 1.5L9 3.8v2.6L3.5 9 0 7.5z", "geo", "Left"),
  pythonFallback: rect(0, 1, 9, 7, "url(#tealTop)", teal, .8) + path("M1 3h7m-5 2-1 1 1 1m3-2 1 1-1 1", teal, .8),
  recurDyn: path("M1 5.3a3.4 3.4 0 1 1 5.5 3m2-.1-2 .1.1-2.1", teal, 1.35) +
    dot(4.5, 4.5, 1.5, blue),
  sigFit: path("M0 1q4 1.5 4 6m4-5q-1 3-4 5M0 7h8", teal, 1.05) + dot(4.2, 7, 1.25, amber),
  sipesc: path("M4.5 0 9 2.2v4.6L4.5 9 0 6.8V2.2zM0 2.2l4.5 2.3L9 2.2M4.5 4.5V9", blue, 1.1),
  solidWorks: face("M0 5 4.2 3 9 5l-4.5 2z", "geo", "Top") +
    face("M0 5l4.5 2v2L0 7z", "geo", "Left") + face("M4.5 7 9 5v2L4.5 9z", "geo", "Right") +
    actionPath("M5 4V-.6M3.3 1.1 5-.6l1.7 1.7", teal, 1.05),
  thermal: path("M3 5.8V1a1.2 1.2 0 0 1 2.4 0v4.8a2 2 0 1 1-2.4 0z", amber, 1.05) + dot(4.2, 7.4, 1.1, amber),
  nx: path("M0 7h8M2 9V1m1 5 4-4", blue, 1.05) + path("M4.5 2H7v2.5", teal, 1.05),
  virtualLab: path("M0 5h1.5l1-3 1.6 6 1.7-8L7 5h2", teal, 1.15),
};

export function optApplicationArt(name: keyof typeof applicationSymbols) {
  return portBox(`<g transform="translate(8 7.5) scale(1.62)">${applicationSymbols[name]}</g>`);
}

export function portBox(detail: string) {
  return shadow +
    rect(6.5, 6, 21.5, 21, "url(#geoLeft)", blue, 2) +
    rect(4.5, 4, 21.5, 21, "url(#paleTop)", blue, 2) +
    path("M7 5.5h16.5", paper, .9) +
    detail +
    rect(1.5, 14, 4, 5, "url(#geoTop)", blue, .75) +
    rect(25.5, 14, 4, 5, "url(#accTop)", amber, .75);
}

export const pen = { path, actionPath, fillPath, rect, dot, face, move, box, windowCard, document, folder, badge, tile, disk, blue, teal, amber, danger, paper };
