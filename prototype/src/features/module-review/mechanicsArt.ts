import { cubeOutline, viewFaces } from "../../components/viewFaces";

const ellipse = (x: number, y: number, rx: number, ry: number) =>
  `<ellipse class="shadow" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const surface = (shape: string, tone = "geoTop", edge = "edge") =>
  `<path class="${edge}" d="${shape}" fill="url(#${tone})"/>`;
const line = (shape: string, style = "line") =>
  `<path class="${style}" fill="none" d="${shape}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x: number, y: number, r = 1.8, tone = "acc") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${tone}Top)" stroke="${tone === "acc" ? "#b2600a" : "#1d4796"}" stroke-width=".85"/>`;

const amber = "#e88417";
const forceTone = "#ec5931";
const blue = "#2e6cd1";
const f = (n: number) => Number(n.toFixed(2));

interface ArrowOpts {
  width?: number;
  head?: number;
  spread?: number;
  both?: boolean;
  halo?: boolean;
}

function tipPath(x: number, y: number, ux: number, uy: number, head: number, spread: number) {
  const bx = x - ux * head;
  const by = y - uy * head;
  const ix = x - ux * (head * 0.78);
  const iy = y - uy * (head * 0.78);
  const nx = -uy * spread;
  const ny = ux * spread;
  return `M${f(x)} ${f(y)}L${f(bx + nx)} ${f(by + ny)}L${f(ix)} ${f(iy)}L${f(bx - nx)} ${f(by - ny)}Z`;
}

/** Mathematically tangent-aligned vector arrow with optional halo separation. */
function vecArrow(x1: number, y1: number, x2: number, y2: number, tone = blue, opts: ArrowOpts = {}) {
  const { width = 1.9, head = 4.5, spread = 2.35, both = false, halo = false } = opts;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const sx = both ? x1 + ux * (head * 0.72) : x1;
  const sy = both ? y1 + uy * (head * 0.72) : y1;
  const ex = x2 - ux * (head * 0.72);
  const ey = y2 - uy * (head * 0.72);
  const stem = `M${f(sx)} ${f(sy)}L${f(ex)} ${f(ey)}`;
  const hEnd = tipPath(x2, y2, ux, uy, head, spread);
  const hStart = both ? tipPath(x1, y1, -ux, -uy, head, spread) : "";
  const heads = hEnd + hStart;
  const haloMarkup = halo
    ? `<path d="${stem}" stroke="#fff" stroke-opacity=".92" stroke-width="${f(width + 2)}" fill="none" stroke-linecap="round"/>` +
      `<path d="${heads}" fill="#fff" stroke="#fff" stroke-opacity=".92" stroke-width="2" stroke-linejoin="round"/>`
    : "";
  return haloMarkup +
    `<path d="${stem}" stroke="${tone}" stroke-width="${width}" fill="none" stroke-linecap="round"/>` +
    `<path d="${heads}" fill="${tone}" stroke="${tone}" stroke-width=".55" stroke-linejoin="round"/>`;
}

/** Curved/elbow arrow with exact tangent-aligned arrowhead at (tx, ty) in degrees. */
function pathArrow(
  stem: string,
  tx: number,
  ty: number,
  angleDeg: number,
  tone = blue,
  opts: { width?: number; head?: number; spread?: number; halo?: boolean } = {},
) {
  const { width = 1.9, head = 4.4, spread = 2.3, halo = false } = opts;
  const rad = (angleDeg * Math.PI) / 180;
  const headD = tipPath(tx, ty, Math.cos(rad), Math.sin(rad), head, spread);
  const haloMarkup = halo
    ? `<path d="${stem}" stroke="#fff" stroke-opacity=".92" stroke-width="${f(width + 2)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="${headD}" fill="#fff" stroke="#fff" stroke-opacity=".92" stroke-width="2" stroke-linejoin="round"/>`
    : "";
  return haloMarkup +
    `<path d="${stem}" stroke="${tone}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${headD}" fill="${tone}" stroke="${tone}" stroke-width=".55" stroke-linejoin="round"/>`;
}

function block(x: number, y: number, w: number, h: number, tone = "geo") {
  const d = w / 2;
  const edge = tone === "pale" ? "quiet" : "edge";
  return (
    surface(`M${x - w} ${y + d}L${x} ${y + w}v${h}l-${w} -${d}Z`, `${tone}Left`, edge) +
    surface(`M${x} ${y + w}L${x + w} ${y + d}v${h}l-${w} ${d}Z`, `${tone}Right`, edge) +
    surface(`M${x} ${y}l${w} ${d}-${w} ${d}-${w} -${d}Z`, `${tone}Top`, edge) +
    line(`M${x - w + 1} ${y + d - 0.4}l${w - 1} ${d - 0.4} ${w - 1} -${d + 0.4}`, "highlight")
  );
}

const geometry = ellipse(16, 25, 12, 2) + block(16, 4, 11, 10);
const cubeWire =
  line("M16 3 28 9v13L16 28 4 22V9z M4 9l12 6 12-6m-12 6v13", "line") +
  dot(16, 3, 1.6) + dot(4, 9, 1.6) + dot(28, 9, 1.6) + dot(16, 15, 1.7) + dot(16, 28, 1.6);
const sphere =
  ellipse(16, 25.8, 10, 2) +
  `<circle cx="16" cy="15" r="10.7" class="edge" fill="url(#geoLeft)"/>` +
  line("M8.6 14.4c.6-3.8 3.3-6 6.7-6.8", "highlight");
const sphereWire =
  `<circle cx="16" cy="15" r="10.6" class="line"/><ellipse cx="16" cy="15" rx="4.8" ry="10.6" class="line"/>` +
  line("M5.4 15h21.2") + dot(16, 4.4, 1.5) + dot(16, 25.6, 1.5) + dot(5.4, 15, 1.5) + dot(26.6, 15, 1.5);

function cylinder(wire = false) {
  if (wire) {
    // Review R25: clean cylinder wireframe without crossing diagonal lines.
    return (
      ellipse(16, 26.8, 9.5, 2) +
      `<path d="M8 9.2v13.8a8 3.4 0 0 0 16 0V9.2Z" fill="url(#paleTop)" fill-opacity=".55" stroke="none"/>` +
      `<ellipse cx="16" cy="23" rx="8" ry="3.4" fill="none" stroke="#1d4796" stroke-width="1.15"/>` +
      `<path d="M8 9.2v13.8M24 9.2v13.8" fill="none" stroke="#1d4796" stroke-width="1.15" stroke-linecap="round"/>` +
      `<ellipse cx="16" cy="9.2" rx="8" ry="3.4" fill="url(#paleTop)" stroke="#1d4796" stroke-width="1.15"/>` +
      dot(8, 9.2, 1.45) + dot(24, 9.2, 1.45) + dot(8, 23, 1.45) + dot(24, 23, 1.45)
    );
  }
  return (
    ellipse(16, 27, 10.5, 2.4) +
    surface("M7 8.5h18v15c-4 5-14 5-18 0Z", "geoRight") +
    `<ellipse cx="16" cy="8.5" rx="9" ry="4.6" class="edge" fill="url(#geoTop)"/>` +
    line("M9 11v11c1.3 1.4 3 2.1 5.4 2.5", "highlight")
  );
}

// Review R12 / R68: stacked isometric material swatches (silver, solid amber, blue).
function swatchLayer(y: number, tone: "pale" | "acc" | "geo", stroke: string) {
  const h = 2.15;
  const face = (d: string, shade: "Top" | "Left" | "Right") =>
    `<path d="${d}" fill="url(#${tone}${shade})" stroke="${stroke}" stroke-width=".85" stroke-linejoin="round"/>`;
  return (
    face(`M6 ${y + 5} 16 ${y + 10}v${h}L6 ${y + 5 + h}Z`, "Left") +
    face(`M16 ${y + 10} 26 ${y + 5}v${h}L16 ${y + 10 + h}Z`, "Right") +
    face(`M16 ${y} 26 ${y + 5} 16 ${y + 10} 6 ${y + 5}Z`, "Top")
  );
}
const material =
  ellipse(16, 27.6, 10.5, 1.9) +
  swatchLayer(15.2, "geo", "#1d4796") +
  swatchLayer(10.2, "acc", "#b2600a") +
  swatchLayer(5.2, "pale", "#7f97b1") +
  line("M8 10.2 16 14.2 24 10.2", "highlight");

// Review R13 / R69: extruded isometric I-beam with front amber cross-section connected to beam axis.
const section =
  ellipse(16, 27.4, 11.5, 2) +
  surface("M5.5 13 18 5.8 26.5 10 14 17.2Z", "geoTop") +
  surface("M14 17.2 26.5 10v2.5L14 19.7Z", "geoRight") +
  surface("M11 18.2 23.5 11v5.6L11 23.8Z", "geoRight") +
  surface("M11 23.8 23.5 16.6 26.5 18.1 14 25.3Z", "geoTop") +
  surface("M14 25.3 26.5 18.1v2.5L14 27.8Z", "geoRight") +
  line("M7 12.8 18 6.6 25 10", "highlight") +
  `<path d="M5.5 13 14 17.2v2.5L11 18.2v5.6l3 1.5v2.5L5.5 23.6v-2.5l3 1.5V17l-3-1.5Z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".9" stroke-linejoin="round"/>`;

// Review R14: front-view circle with diagonal double-headed diameter dimension line.
const circular =
  `<circle cx="16" cy="16" r="11.5" class="edge" fill="url(#geoLeft)" stroke-width="1.25"/>` +
  line("M8.6 13.5a8.5 8.5 0 0 1 6.2-5.9", "highlight") +
  vecArrow(8.4, 23.6, 23.6, 8.4, amber, { both: true, width: 1.9, head: 4.3, spread: 2.25 }) +
  `<circle cx="16" cy="16" r="1.5" fill="#1d4796"/>`;

// Review R15: front-view horizontal rectangle with explicit width (top) and height (right) dimension lines.
const rectSection =
  `<rect x="4" y="12.5" width="17.5" height="13.5" rx=".7" class="edge" fill="url(#geoLeft)" stroke-width="1.2"/>` +
  line("M5.4 13.9h14.6", "highlight") +
  `<path d="M4 4.5v5.4M21.5 4.5v5.4M23.6 12.5h5M23.6 26h5" fill="none" stroke="${amber}" stroke-width="1.25" stroke-linecap="round"/>` +
  vecArrow(4.9, 7.1, 20.6, 7.1, amber, { both: true, width: 1.75, head: 3.7, spread: 1.95 }) +
  vecArrow(26.1, 13.4, 26.1, 25.1, amber, { both: true, width: 1.75, head: 3.5, spread: 1.9 });

// Review R16: curved thin shell strip with opposing thickness dimension arrows at right edge.
const shellSection =
  surface("M4 24.5C5.2 12.5 11.5 9.2 17.5 13.8c2.6 2 5 2.4 10.2 2.4v3.6c-5.4 0-8.4-.7-11.2-2.8-4.5-3.4-9-1.5-10.5 7.5Z", "geoLeft") +
  line("M5.6 19.5C7.6 12.2 12.2 11 17 14.5c2.2 1.6 4.4 2.1 8.5 2.2", "highlight") +
  `<path d="M21.8 16.2h6.8M21.8 19.8h6.8" fill="none" stroke="${amber}" stroke-width="1.3" stroke-linecap="round"/>` +
  vecArrow(25.4, 6.2, 25.4, 15.1, amber, { width: 1.8, head: 4.0, spread: 2.1 }) +
  vecArrow(25.4, 28.5, 25.4, 20.9, amber, { width: 1.8, head: 4.0, spread: 2.1 });

const bodyGroup =
  ellipse(16, 27, 13, 2) + block(9, 14, 6, 5) +
  surface("M21 18h7v7c-2 2-5 2-7 0Z", "geoRight") +
  `<ellipse cx="24.5" cy="18" rx="3.5" ry="2" class="edge" fill="url(#geoTop)"/><circle cx="19" cy="10" r="5.4" class="edge" fill="url(#geoLeft)"/>` +
  line("M15.8 9.5c.2-1.4 1.1-2.3 2.3-2.6", "highlight");

const folder =
  ellipse(16, 25, 12, 2) +
  surface("M4.5 8.5h8l2.5 2.5h12.5v14H4.5z", "paleLeft", "quiet") +
  surface("M4.5 25l3-11.5h21l-3 11.5Z", "geoLeft") +
  line("M8 14h18", "highlight");
const doc =
  surface("M7 4h13l5 5v19H7z", "paleLeft", "quiet") +
  surface("M20 4v5h5z", "geoTop") +
  line("M11 13h9m-9 4h9m-9 4h6", "quiet");
const floppy =
  ellipse(16, 27, 11, 2) +
  surface("M6 5h18l3 3v18H6z", "geoLeft") +
  surface("M10 5h11v8H10zm0 13h13v8H10z", "paleTop") +
  line("M18.5 6.2v5", "line") + dot(16, 21.5, 1.6);
const openBook =
  surface("M16 8c-4-3-7-3-12-2v17c4-1 8-1 12 2Z", "paleTop", "quiet") +
  surface("M16 8c4-3 7-3 12-2v17c-4-1-8-1-12 2Z", "geoTop") +
  line("M7 11c3-.2 5 .4 7 1.5m-7 3c3-.2 5 .4 7 1.5m8-6 4-.8m-4 5 4-.8", "quiet");
const saveAs = `<g transform="translate(-3 0)">${floppy}</g>` +
  pathArrow("M22.5 9.5h5v11.8", 27.5, 24.5, 90, blue, { width: 1.95, head: 4.4, spread: 2.3, halo: true });
const fileMenu = `<g transform="translate(-1 3)">${folder}</g><g transform="translate(12 0) scale(.58)">${doc}</g>`;
const exportBadgeArrow = vecArrow(18, 22, 29.5, 22, blue, { width: 2.0, head: 4.6, spread: 2.4, halo: true });
const importBadgeArrow = vecArrow(29.5, 22, 18, 22, amber, { width: 2.0, head: 4.6, spread: 2.4, halo: true });
const check =
  `<path d="m18.5 22.5 3.3 3.2 6.2-7.8" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="m18.5 22.5 3.3 3.2 6.2-7.8" fill="none" stroke="#1e877c" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/>`;
const add = `<circle cx="24" cy="23" r="5.5" fill="url(#geoRight)" stroke="#1d4796" stroke-width=".85"/><path d="M24 20v6m-3-3h6" stroke="white" stroke-width="1.3" stroke-linecap="round"/>`;
const eye =
  `<path d="M1 7q7-7.5 14 0Q8 14.5 1 7Z" fill="url(#paleTop)" stroke="#1d4796" stroke-width="1.05" stroke-linejoin="round"/>` +
  `<circle cx="8" cy="7" r="2.7" fill="url(#geoRight)" class="edge"/>` +
  `<circle cx="7.2" cy="6.2" r=".8" fill="#fff"/>`;

const axes =
  vecArrow(0, 0, 0, -12.5, "#3b72d4", { width: 1.75, head: 3.9, spread: 2.0 }) +
  vecArrow(0, 0, 11.2, 4.8, "#d9534a", { width: 1.75, head: 3.9, spread: 2.0 }) +
  vecArrow(0, 0, -11.2, 4.8, "#2e9674", { width: 1.75, head: 3.9, spread: 2.0 }) +
  dot(0, 0, 1.5);
const marker = block(16, 19, 10, 2, "pale") + `<g transform="translate(16 21)">${axes}</g>`;

// Review R18: asymmetric L-bracket with mounting holes and prominent center-of-mass crosshair target.
const rigid =
  ellipse(16, 28, 12.8, 2) +
  surface("M3.8 20.6 15.2 14.8 28.4 21.4 17 27.2Z", "geoTop") +
  surface("M3.8 20.6 17 27.2v2.7L3.8 23.3Z", "geoLeft") +
  surface("M17 27.2 28.4 21.4v2.7L17 29.9Z", "geoRight") +
  surface("M8.2 18.2V8.2Q8.2 5.4 10.6 4.4l3-1.4q2.4-1 4.6.2l1.8.9-4.4 2.2v12Z", "geoTop") +
  surface("M8.2 8.2Q8.2 6 10.2 6.8l4.2 2.1q1.4.8 1.4 2.6v9.8L8.2 17.5Z", "geoLeft") +
  surface("M15.8 11.5q0-1.8-1.4-2.6l4.2-2.1q1.4.8 1.4 2.6v9.8l-4.2 2.1Z", "geoRight") +
  line("M9.8 6.4 13.6 4.6", "highlight") +
  `<ellipse cx="12" cy="12.5" rx="1.65" ry="2.2" fill="#2756a6" stroke="#1d4796" stroke-width=".65"/>` +
  `<ellipse cx="11.2" cy="22.4" rx="2.1" ry="1.05" fill="#2756a6" stroke="#1d4796" stroke-width=".65"/>` +
  `<ellipse cx="23.8" cy="21.4" rx="2" ry="1" fill="#2756a6" stroke="#1d4796" stroke-width=".65"/>` +
  `<circle cx="19.6" cy="20.4" r="3.9" fill="#fff" fill-opacity=".88" stroke="none"/>` +
  `<path d="M19.6 15.8v9.2M15 20.4h9.2" fill="none" stroke="#c85f0a" stroke-width="1.5" stroke-linecap="round"/>` +
  `<circle cx="19.6" cy="20.4" r="2.0" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`;

// Review R26: irregular faceted polyhedron mesh + downward import arrow into tray.
const objGeometry =
  ellipse(13.5, 26.8, 9.5, 1.8) +
  surface("M13.5 4.2 21.8 7.6 24.4 15.8 19 23.2 9.5 24 4.2 17.5 6.2 9Z", "geoLeft") +
  surface("M13.5 4.2 21.8 7.6 15.8 12.6 6.2 9Z", "geoTop") +
  surface("M21.8 7.6 24.4 15.8 15.8 12.6Z", "geoRight") +
  surface("M15.8 12.6 24.4 15.8 19 23.2 13.8 18.8Z", "geoRight") +
  surface("M6.2 9 15.8 12.6 13.8 18.8 4.2 17.5Z", "geoLeft") +
  `<path d="M13.5 4.2 15.8 12.6 9.5 24M6.2 9 13.8 18.8 19 23.2M21.8 7.6 15.8 12.6 24.4 15.8M4.2 17.5 15.8 12.6" fill="none" stroke="#e6f2ff" stroke-width=".8" stroke-linejoin="round"/>` +
  `<path d="M20 26.2v2.2h8.6v-2.2" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M20 26.2v2.2h8.6v-2.2" fill="none" stroke="#1d4796" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` +
  vecArrow(24.3, 15.5, 24.3, 25.8, blue, { width: 1.9, head: 4.2, spread: 2.25, halo: true });

const geometryMenu = `<g transform="translate(0 9) scale(.7)">${geometry}</g><g transform="translate(16 2) scale(.52)">${sphereWire}</g>` +
  vecArrow(28.5, 22, 18, 22, blue, { width: 1.9, head: 4.3, spread: 2.25, halo: true });
const beam =
  ellipse(11, 26.3, 9, 1.7) +
  surface("M5 19 24 8l4 3-19 11Z", "geoTop") +
  surface("M9 22 28 11v5L9 27z", "geoRight") +
  surface("M5 19 9 22v5l-4-3z", "geoLeft") +
  dot(6, 22, 2) + dot(27, 13, 2);

function cable(variable = false) {
  return (
    `<path d="M5 8c5 0 5 15 11 15S22 8 27 8" fill="none" stroke="#34506f" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M5 8c5 0 5 15 11 15S22 8 27 8" fill="none" stroke="#9bbefa" stroke-width="1.4" stroke-linecap="round"/>` +
    dot(5, 8) + dot(27, 8) +
    (variable ? vecArrow(6.5, 27, 25.5, 27, blue, { both: true, width: 1.85, head: 4.2, spread: 2.2 }) : "")
  );
}

// Review R32/R33/R34 & R86/R87/R88: shared wavy ANCF shell silhouette;
// ANCF shows two gradient vectors from one node; ANCF_4 has 4 corners; ANCF_8 adds 4 edge midpoints.
const ancfSurface =
  "M5 14C9.5 9.2 14 9.5 17 12.6S23 14.8 26.5 10L28 22.5C24.2 26.4 19.6 26.2 16.4 23.2S9.8 21.4 6.6 26Z";

function shell(form: "plain" | "reissner" | "generic" | "four" | "eight") {
  if (form === "generic") {
    const nx = 15.6;
    const ny = 11.4;
    return (
      ellipse(17, 27.6, 10.5, 1.8) +
      surface(ancfSurface, "geoLeft") +
      line("M7 14.5C10.5 11 14 11.2 16.5 13.5", "highlight") +
      vecArrow(nx, ny, nx, 2.8, blue, { width: 2.0, head: 4.5, spread: 2.4, halo: true }) +
      vecArrow(nx, ny, 25.4, 16.2, blue, { width: 2.0, head: 4.5, spread: 2.4, halo: true }) +
      dot(nx, ny, 2.35)
    );
  }
  if (form === "four") {
    const corners: [number, number][] = [[5, 14], [26.5, 10], [28, 22.5], [6.6, 26]];
    return (
      ellipse(17, 27.6, 10.5, 1.8) +
      surface(ancfSurface, "geoLeft") +
      corners.map(([x, y]) => dot(x, y, 2.2)).join("")
    );
  }
  if (form === "eight") {
    const pts: [number, number][] = [
      [5, 14], [15.8, 11.5], [26.5, 10],
      [27.3, 16.3], [28, 22.5], [17.3, 24.3],
      [6.6, 26], [5.8, 20],
    ];
    return (
      ellipse(17, 27.6, 10.5, 1.8) +
      surface(ancfSurface, "geoLeft") +
      pts.map(([x, y]) => dot(x, y, 2.0)).join("")
    );
  }
  const shape = form === "reissner" ? "M3 11 23 5l6 17-20 6z" : "M4 11 24 5l4 16-20 6z";
  const nodes = form === "reissner"
    ? [[3, 11], [23, 5], [29, 22], [9, 28]]
    : [[4, 11], [24, 5], [28, 21], [8, 27]];
  const seams = form === "plain" ? "M4 11 28 21M24 5 8 27" : "M13 8l6 17M6 19l20-6";
  return ellipse(11, 27, 10, 1.8) + surface(shape, "geoLeft") + line(seams, "highlight") +
    nodes.map(([x, y]) => dot(x, y, 1.75)).join("");
}

const jointBase = surface("M4 13h24v8H4z", "geoLeft") +
  surface("m4 13 3-3h18l3 3z", "geoTop") +
  `<circle cx="16" cy="17" r="5.4" class="edge" fill="url(#paleLeft)"/>` +
  dot(16, 17, 2.2);
const rotate = pathArrow("M6.5 10.5c3.8-6.4 12.2-7.3 17.5-2.6", 26.2, 10.1, 44, blue, { width: 1.9, head: 4.3, spread: 2.25 });
const joint = ellipse(16, 22.4, 11, 1.8) + jointBase + rotate;
const motorMark = `<path d="m17 10-5 8h4l-1.2 6 6-9h-4l1.9-5Z" fill="url(#accLeft)" stroke="#b2600a" stroke-width=".8"/>`;
const motor = ellipse(16, 24, 12, 2) + surface("M4 12h24v10H4z", "geoLeft") +
  `<circle cx="16" cy="17" r="7" class="edge" fill="url(#geoTop)"/>` + rotate + motorMark;
const driven = ellipse(16, 22.4, 11, 1.8) + jointBase +
  `<path d="M5 8h3l2.7-3.8 3.3 5.2 3.4-3.6 2.6 2.1h6" fill="none" stroke="${blue}" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>` +
  vecArrow(16, 9.5, 16, 15.2, amber, { width: 1.75, head: 3.7, spread: 2.0, halo: true });

const generic = surface("M4 13h7v8H4zm17 0h7v8h-7z", "geoLeft") +
  surface("m16 11 5 6-5 6-5-6z", "paleTop") +
  vecArrow(21, 7, 10, 7, blue, { width: 1.8, head: 4.0, spread: 2.1 }) +
  vecArrow(11, 27, 22, 27, blue, { width: 1.8, head: 4.0, spread: 2.1 });
const general = jointBase + rotate +
  vecArrow(10, 27, 24.5, 27, blue, { width: 1.9, head: 4.3, spread: 2.25 });
const linkBracket = surface("M3 23 5.5 15h5l2.5 8z", "geoLeft");
const frameLink = `<g stroke-width="2.05" stroke-linecap="round" fill="none">
  <path d="M23 18V8" stroke="#3c74d6"/>
  <path d="m23 18 6.5 5" stroke="#d9534a"/>
  <path d="m23 18-6.5 5" stroke="#3a9d5d"/>
</g>` + dot(23, 18, 2);

function pointLink(kind: "point" | "frame" | "direction") {
  if (kind === "point") {
    return linkBracket + `<g transform="translate(16 0)">${linkBracket}</g>` +
      '<path d="M8 15h16" fill="none" stroke="#34506f" stroke-width="1.9"/>' +
      dot(8, 15, 2.45) + dot(24, 15, 2.45);
  }
  if (kind === "direction") {
    return frameLink + vecArrow(3.5, 18, 19.5, 18, blue, { width: 2.15, head: 4.8, spread: 2.55, halo: true });
  }
  return linkBracket + frameLink +
    '<path d="M8 15q7-8 14.4 1.6" fill="none" stroke="#34506f" stroke-width="1.85" stroke-dasharray="2.2 1.65"/>' +
    dot(8, 15, 2.45);
}

function spring(helical: boolean) {
  return (
    ellipse(16, 26, 12, 1.7) +
    surface("M4 10h4v15H4zm20 0h4v15h-4z", "geoRight") +
    (helical
      ? line("M8 14Q10 6 12 14T16 14T20 14T24 14")
      : line("M8 14l2-3 3 6 3-6 3 6 3-6 2 3")) +
    line("M8 22h6m4 0h6") +
    surface("M13 19h6v6h-6z", "paleTop") + dot(8, 22, 1.4) + dot(24, 22, 1.4) +
    (helical ? pathArrow("M11 6q5-3 9.2 0", 22.5, 7.6, 36, amber, { width: 1.75, head: 3.9, spread: 2.0 }) : "")
  );
}

// Review R44: horizontal telescopic linear actuator with parallel double-headed arrow above.
const linearDrive =
  ellipse(15.5, 26.4, 12, 1.7) +
  vecArrow(6.5, 9, 25.5, 9, blue, { both: true, width: 1.95, head: 4.3, spread: 2.25 }) +
  surface("M18 18.4h8.6v4.2H18Z", "paleLeft") +
  surface("M25.8 17.5h2.7v6h-2.7Z", "geoRight") +
  surface("M5.5 16h12v9h-12Z", "geoLeft") +
  `<rect x="3.5" y="15.2" width="2.6" height="10.6" rx=".7" class="edge" fill="url(#geoRight)"/>` +
  `<rect x="16.5" y="15.2" width="2.6" height="10.6" rx=".7" class="edge" fill="url(#geoRight)"/>` +
  line("M7 17.7h8.8", "highlight");

// Review R45: two end blocks joined by a solid horizontal bar with a single straight drive arrow above (no lightning).
const rigidDrive =
  ellipse(16, 27.6, 12, 1.7) +
  vecArrow(6, 8.5, 26, 8.5, blue, { width: 2.05, head: 4.8, spread: 2.5 }) +
  surface("M9.5 18.6h13v4.4h-13Z", "geoRight") +
  `<rect x="4" y="14.2" width="5.8" height="12.6" rx=".9" class="edge" fill="url(#geoLeft)"/>` +
  `<rect x="22.2" y="14.2" width="5.8" height="12.6" rx=".9" class="edge" fill="url(#geoLeft)"/>` +
  line("M5.5 15.8v9.4M23.7 15.8v9.4", "highlight");

// Review R49: two links sharing one amber pin without DOF arrows.
const hinge =
  ellipse(16, 27.6, 11, 1.7) +
  `<path d="M16.2 23.8 24.4 7.6" fill="none" stroke="#1d4796" stroke-width="6.4" stroke-linecap="round"/>` +
  `<path d="M16.2 23.8 24.4 7.6" fill="none" stroke="url(#geoTop)" stroke-width="4.4" stroke-linecap="round"/>` +
  `<path d="M5.6 23.8h10.6" fill="none" stroke="#1d4796" stroke-width="6.4" stroke-linecap="round"/>` +
  `<path d="M5.6 23.8h10.6" fill="none" stroke="url(#geoLeft)" stroke-width="4.4" stroke-linecap="round"/>` +
  line("M6.4 22.3h7.8M17.8 20.6 23.4 9.5", "highlight") +
  dot(16.2, 23.8, 2.75);

const plate = ellipse(16, 27, 11, 1.8) + block(16, 15, 11, 3, "pale") + dot(16, 19, 2);
const torqueArrow = pathArrow("M7.5 12c4.5-8.2 13-8.2 17.8-1.4", 26.8, 13.6, 56, forceTone, { width: 2.0, head: 4.5, spread: 2.35, halo: true });
const directForce = vecArrow(16, 3.8, 16, 19.6, forceTone, { width: 2.1, head: 4.8, spread: 2.6, halo: true });
const torque = plate + line("M16 18v-9", "accent") + dot(16, 8, 2.2) + torqueArrow;
const force = plate + directForce;
const forceTorque =
  plate +
  vecArrow(13.5, 4.2, 13.5, 19.5, forceTone, { width: 2.0, head: 4.5, spread: 2.4, halo: true }) +
  pathArrow("M19.5 10c6.5 0 8.5 4.8 5.2 9.4", 22.4, 21.8, 135, forceTone, { width: 1.9, head: 4.3, spread: 2.25, halo: true });
const loads =
  plate +
  vecArrow(7.5, 4.2, 7.5, 16.5, forceTone, { width: 1.75, head: 3.9, spread: 2.05, halo: true }) +
  vecArrow(16, 2.5, 16, 15.2, forceTone, { width: 1.75, head: 3.9, spread: 2.05, halo: true }) +
  vecArrow(24.5, 4.2, 24.5, 16.5, forceTone, { width: 1.75, head: 3.9, spread: 2.05, halo: true });

// Crisp geometric italic v and a glyphs (font-independent).
const glyphV = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-3.1-3.6L-1 3.6h1.3L3.5-3.6" fill="none" stroke="${blue}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const glyphA = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-2.2-2.6c1-.8 2.8-.9 3.9-.2.8.5.9 1.6.6 3l-.6 3.3M2.1.3c-1.8-.2-4.2.2-4.5 1.8-.2 1.2.8 1.9 2.1 1.8 1.2-.1 2.1-.9 2.6-2" fill="none" stroke="${blue}" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/></g>`;

const rigidMotion =
  '<path d="m8 15 5 2.5v6L8 26l-5-2.5v-6z" fill="none" stroke="#6a859d" stroke-width="1.25" stroke-dasharray="1.75 1.4"/>' +
  block(24, 14, 5.5, 6) +
  vecArrow(5, 8.5, 27.5, 8.5, blue, { width: 2.0, head: 4.8, spread: 2.5 });

// Review R52: solid block + rightward arrow + italic v.
const rigidVelocity =
  ellipse(10.5, 25.5, 6.8, 1.5) +
  block(10.5, 12, 6, 6.5) +
  vecArrow(15, 8.5, 28, 8.5, blue, { width: 2.05, head: 4.7, spread: 2.45 }) +
  glyphV(23, 21.2, 1.05);

// Review R53: solid block + single rightward arrow + italic a (no orange arrow).
const rigidAcceleration =
  ellipse(10.5, 25.5, 6.8, 1.5) +
  block(10.5, 12, 6, 6.5) +
  vecArrow(15, 8.5, 28, 8.5, blue, { width: 2.05, head: 4.7, spread: 2.45 }) +
  glyphA(23, 21.4, 1.08);

// Review R52/R56: standalone velocity command shows only point + vector arrow + v (no trajectory dash).
const velocity =
  `<circle cx="8" cy="20" r="3.7" class="edge" fill="url(#geoLeft)" stroke-width="1.15"/>` +
  vecArrow(11.8, 20, 27.8, 20, blue, { width: 2.1, head: 4.9, spread: 2.55 }) +
  glyphV(18.6, 11.4, 1.05);

const drivenMotion =
  `<g transform="translate(-2 7) scale(.74)">${block(14, 6, 9, 8, "pale")}</g><g transform="translate(15 14) scale(.56)">${motor}</g>` +
  vecArrow(5.5, 7, 27.5, 7, blue, { width: 2.0, head: 4.7, spread: 2.45, halo: true });

// Review R57: hinged leaf assembly with edit pencil at bottom-right.
const changeConstraint =
  ellipse(14.5, 25.5, 9.5, 1.7) +
  surface("M5.5 11.5 13 8v12l-7.5 3.5Z", "geoLeft") +
  surface("M16.5 8 24 11.5v12L16.5 20Z", "geoRight") +
  `<rect x="13" y="7" width="3.6" height="14" rx="1.6" class="edge" fill="url(#geoTop)"/>` +
  dot(14.8, 15.5, 1.85) +
  `<circle cx="9.2" cy="14" r="1.1" fill="#e8f2ff" stroke="#1d4796" stroke-width=".65"/>` +
  `<circle cx="9.2" cy="19.5" r="1.1" fill="#e8f2ff" stroke="#1d4796" stroke-width=".65"/>` +
  `<circle cx="20.4" cy="14" r="1.1" fill="#e8f2ff" stroke="#1d4796" stroke-width=".65"/>` +
  `<path d="m17.5 28 1.7-5 6.8-6.8 3.2 3.2-6.8 6.8Z" fill="#fff" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>` +
  `<path d="m17.8 27.7 1.6-4.7 6.5-6.5 3.1 3.1-6.5 6.5Z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".95" stroke-linejoin="round"/>` +
  `<path d="m24.5 17.9 3.1 3.1" stroke="#b2600a" stroke-width=".85"/><path d="m17.8 27.7 1.2-3.4 2.2 2.2Z" fill="#1d4796"/>`;

// Review R58 / R59: framing brackets with magnifying glass (+/-).
const zoomFrame =
  `<path d="M5 10V5h5M22 5h5v5M27 22v5h-5M10 27H5v-5" fill="none" stroke="#284f89" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<circle cx="14.8" cy="14.8" r="5.8" fill="url(#geoTop)" stroke="#1d4796" stroke-width="1.45"/>` +
  `<path d="m19.2 19.2 4.8 4.8" fill="none" stroke="#1d4796" stroke-width="2.4" stroke-linecap="round"/>`;
const scaleUp = zoomFrame + `<path d="M12.2 14.8h5.2M14.8 12.2v5.2" fill="none" stroke="#1d4796" stroke-width="1.65" stroke-linecap="round"/>`;
const scaleDown = zoomFrame + `<path d="M12.2 14.8h5.2" fill="none" stroke="#1d4796" stroke-width="1.65" stroke-linecap="round"/>`;

const lock =
  surface("M4 14h9v9H4zm15 0h9v9h-9z", "geoLeft") +
  line("M6 14v-3a2.5 2.5 0 1 1 5 0v3m10 0v-4a2.5 2.5 0 0 1 5 0", "accent") +
  vecArrow(9, 27.2, 24, 27.2, blue, { width: 1.85, head: 4.2, spread: 2.2 });
const constraint = jointBase + surface("M12 16h8v7h-8z", "accTop") +
  line("M14 16v-3a2 2 0 1 1 4 0v3", "accent");
const gravity = ellipse(15, 26, 11, 2) +
  `<circle cx="12" cy="14" r="7.4" fill="url(#geoLeft)" class="edge"/>` +
  line("M4 24h23m-21 0-2 3m7-3-2 3m7-3-2 3m7-3-2 3m7-3-2 3", "quiet") +
  vecArrow(24.5, 5.5, 24.5, 21.5, forceTone, { width: 2.0, head: 4.6, spread: 2.4 });

const cog =
  surface("M13 3h6l1 4 3 1 3-1 3 5-3 3v3l3 3-3 5-4-1-2 1-1 4h-6l-1-4-2-1-4 1-3-5 3-3v-3l-3-3 3-5 3 1 3-1z", "geoLeft") +
  `<circle cx="16" cy="16.5" r="5.1" fill="url(#paleTop)" class="edge"/>`;
const solveSettings = cog + surface("M10 11h12v11H10z", "paleTop") +
  line("M12 14.5h8m-8 4h8") + dot(14, 14.5, 1.25, "geo") + dot(18, 18.5, 1.25, "geo");
const solve = cog + `<path d="m14 13 6 3.5-6 3.5z" fill="url(#tealRight)" stroke="#26766d" stroke-width=".75"/>`;
const chart =
  surface("M5 6h19l3 3v17H5z", "paleTop", "quiet") +
  line("M8 22h15M9 21V10", "quiet") +
  `<path d="m10 17 4-4 3 4 4-6 3 2" fill="none" stroke="#278779" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
const archive =
  block(16, 11, 10, 7, "pale") + surface("M5 9h22v5H5z", "geoLeft") +
  vecArrow(16, 3.5, 16, 20.5, blue, { width: 2.0, head: 4.6, spread: 2.45, halo: true });
const post = chart + `<circle cx="23.7" cy="22.3" r="4.1" fill="url(#geoTop)" class="edge"/>` + line("m26.8 25.4 3 3", "line");
const play =
  surface("M4 6h24v19H4z", "geoTop") +
  `<path d="m13 10 10 5.5L13 21z" fill="url(#tealRight)" stroke="#29766d" stroke-width=".9"/>`;
const monitorPlay = play + line("M7 28h18", "quiet") + dot(16, 28, 1.5);

function treeObject(art: string) {
  return line("M4 6v20m0-10h6", "line") +
    dot(4, 6, 1.65, "geo") + dot(4, 26, 1.65, "geo") +
    `<g transform="translate(8 4) scale(.74)">${art}</g>`;
}

const outputSettings =
  chart + surface("M17 15h13v13H17z", "geoTop") +
  line("M20 19h7m-7 5h7") + dot(22, 19, 1.35, "geo") + dot(25, 24, 1.35, "geo");

// Review R99–R103: near faces use solid vivid blue; far faces (back/left/bottom)
// use see-through translucent blue with a crisp dashed blue outline.
function viewCube(side: "iso" | "front" | "back" | "left" | "right" | "top" | "bottom") {
  if (side === "iso") {
    return (["top", "front", "right"] as const).map((face, i) =>
      `<path d="${viewFaces[face]}" fill="url(#geo${["Top", "Left", "Right"][i]})"/>`,
    ).join("") + `<path d="${cubeOutline}" stroke="#1d4796" stroke-width="1.05" fill="none" stroke-linejoin="round"/>`;
  }
  const hidden = side === "back" || side === "left" || side === "bottom";
  const baseOpacity = hidden ? ' fill-opacity=".68"' : "";
  const base = (["top", "front", "right"] as const).map((face, i) =>
    `<path d="${viewFaces[face]}" fill="url(#pale${["Top", "Left", "Right"][i]})"${baseOpacity}/>`,
  ).join("");
  if (hidden) {
    return base +
      `<path d="${cubeOutline}" stroke="#879eb8" stroke-width="1" fill="none" stroke-linejoin="round"/>` +
      `<path d="${viewFaces[side]}" fill="#5893ea" fill-opacity=".36" stroke="#2563c9" stroke-width="1.45" stroke-dasharray="2.5 1.8" stroke-linejoin="round"/>`;
  }
  const tone = side === "top" ? "geoTop" : side === "right" ? "geoRight" : "geoLeft";
  return base +
    `<path d="${cubeOutline}" stroke="#879eb8" stroke-width="1" fill="none" stroke-linejoin="round"/>` +
    `<path d="${viewFaces[side]}" fill="url(#${tone})" stroke="#1d4796" stroke-width="1.15" stroke-linejoin="round"/>`;
}

const smallCube = `<g transform="translate(5 5) scale(.68)">${geometry}</g>`;
const fit = line("M4 10V4h6m12 0h6v6m0 12v6h-6m-12 0H4v-6") + smallCube;
const focus =
  `<circle cx="16" cy="16" r="9.8" class="quiet" fill="none"/>` +
  line("M16 3v4m0 18v4M3 16h4m18 0h4") + dot(16, 16, 2.8);
const reset = smallCube + pathArrow("M8.2 8.2A11.3 11.3 0 1 1 5.2 19.2", 5.8, 12.2, 260, blue, { width: 1.95, head: 4.5, spread: 2.35, halo: true });
// Review R93: isometric I-beam + eye at bottom-right.
const showSection = `<g transform="translate(-1.5 -1) scale(.86)">${section}</g><g transform="translate(15 16.5) scale(.92)">${eye}</g>`;
// Review R105: isometric I-beam + small blue funnel at bottom-right.
const filterSection =
  `<g transform="translate(-1.5 -1.5) scale(.82)">${section}</g>` +
  `<path d="M17.5 17.5h11.5v2.2l-4.2 4.6v4.6l-3.1 1.2v-5.8l-4.2-4.6Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>` +
  surface("M17.5 17.5h11.5v2.2l-4.2 4.6v4.6l-3.1 1.2v-5.8l-4.2-4.6Z", "geoLeft");
const selectElement = shell("plain") + `<path d="m20 17 1.5 12 3-4 4 .7z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".9"/>`;
const viewMenu = smallCube + rotate + `<path d="M13 26h6l-3 3.5z" fill="${blue}"/>`;
const filter = surface("M5 7h22v4l-8 9v5l-6 2v-7l-8-9z", "geoLeft") + dot(27, 8, 2.1);

const sheet =
  ellipse(16, 26, 14, 2.2) + surface("M3 19 8 8l8 6-5 12z", "geoLeft") +
  surface("M11 26l5-12 8-8-4 13Z", "geoTop") +
  surface("M20 19l4-13 5 5-3 13Z", "geoRight") +
  line("M4.5 19l6 5.4", "highlight") +
  `<path d="M11 26 16 14 24 6" fill="none" stroke="#e5a144" stroke-width="1.1" stroke-dasharray="3 2"/>`;
const smallSheet = `<g transform="translate(-.8 3) scale(.87)">${sheet}</g>`;
const dimension = smallSheet +
  `<path d="M5.5 2.5v5.5M26.5 2.5v5.5" fill="none" stroke="${amber}" stroke-width="1.25" stroke-linecap="round"/>` +
  vecArrow(6.2, 5.2, 25.8, 5.2, amber, { both: true, width: 1.75, head: 3.9, spread: 2.0 });

// Review R119: circular envelope (concentric circular envelope ring + amber radial range arrow).
const envelopeParameters =
  `<circle cx="16" cy="16" r="11.6" fill="url(#geoTop)" stroke="#1d4796" stroke-width="1.25"/>` +
  `<circle cx="16" cy="16" r="6.4" fill="url(#paleTop)" stroke="#1d4796" stroke-width="1.05"/>` +
  `<circle cx="16" cy="16" r="11.6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width=".7" stroke-dasharray="2.4 2.2"/>` +
  vecArrow(19.6, 12.4, 26.2, 5.8, amber, { both: true, width: 1.85, head: 3.9, spread: 2.05, halo: true });

const envelope3d =
  surface("M3 21 12 12l6 2 10 8-11 5Z", "geoLeft") +
  surface("M4 15 13 6l6 2 9 9-10 5z", "geoTop") +
  `<path d="M4 15v6m9-15-1 6m7-4-1 6m10 3v5" fill="none" stroke="#436a9e" stroke-width="1" stroke-dasharray="1.5 1.1"/>` +
  line("M7 16l8-6 10 8m-15 1 6-5 6 6", "highlight");
const meshPlane = surface("M4 12 18 5l10 6-14 16L4 20z", "geoLeft") +
  line("M4.8 12.5 14 25.8 18 6 4.8 19.6 27 11.4 4.8 12.5 20.5 18.8 18 6", "highlight");
const contour =
  surface("M3 23 12 7l7 3 4 7 6 3-10 7z", "geoLeft") +
  `<path d="m12 7 7 3 4 7 4 2-9 1-5-4-6 1z" fill="url(#tealLeft)" stroke="#3c7770" stroke-width=".65"/><path d="m12 7 7 3 3 5-6 .5-6-3z" fill="url(#accLeft)" stroke="#b2600a" stroke-width=".65"/>` +
  line("m7 17 6-1 5 4 9-1m-23 4 9-3 6 4 7-2", "highlight");
const clock =
  `<circle cx="16" cy="16" r="10.5" fill="url(#paleTop)" class="edge"/><path d="M16 5.5a10.5 10.5 0 0 1 10.5 10.5" fill="none" stroke="#e89226" stroke-width="2.25" stroke-linecap="round"/>` +
  line("M16 10v6.3l4.3 2.7");

// Review R120: folded panel with clear crease ridges + green checkmark.
const polyCheck =
  ellipse(14.5, 26.2, 11.5, 1.8) +
  surface("M3.5 18 8.5 7.5 16 13 11 24Z", "geoLeft") +
  surface("M11 24 16 13 24 6 20.5 17.5Z", "geoTop") +
  surface("M20.5 17.5 24 6 28.5 11.5 25.5 21.5Z", "geoRight") +
  line("M5.2 17.8 10.5 22.6", "highlight") +
  `<path d="M11 24 16 13 24 6" fill="none" stroke="#e5a144" stroke-width="1.2" stroke-dasharray="2.8 1.8"/>` +
  check;

const taskLog = doc + `<circle cx="23.8" cy="22.2" r="5.9" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>` +
  line("M23.8 19.2v3m0 2.5v.15", "accent");
const dynamicEnvelope =
  '<ellipse cx="13" cy="18" rx="10" ry="7.5" transform="rotate(-28 13 18)" fill="url(#geoTop)" class="edge"/>' +
  '<ellipse cx="19" cy="18" rx="10" ry="7.5" transform="rotate(28 19 18)" fill="none" stroke="#c76c09" stroke-width="1.25" stroke-dasharray="3 2.2"/>' +
  pathArrow("M9 7Q15 2.5 22.2 6.2", 25, 8.2, 34, amber, { width: 1.85, head: 4.1, spread: 2.15 });
const angle =
  surface("M5 24h23L10 6z", "geoTop") +
  line("M10 6v18m0-3h3v3", "highlight") +
  `<path d="M21 24a7 7 0 0 1 2.3-5.5" fill="none" stroke="#e88417" stroke-width="1.5"/>` +
  dot(10, 6, 1.5);
const closure = surface("M4 14 13 5l15 9-9 13Z", "geoTop") +
  line("M4 14h24M13 5l6 22", "highlight") +
  dot(4, 14, 1.55) + dot(13, 5, 1.55) + dot(28, 14, 1.55) + dot(19, 27, 1.55);
const ratio =
  surface("M5 8h19v5H5z", "geoLeft") +
  surface("M5 19h12v5H5z", "geoTop") +
  line("M5 6v9m19-9v9M5 17v9m12-9v9") +
  line("M22 25l6-9", "accent") + dot(23, 17, 1.1) + dot(27, 24, 1.1);
const driveForce = force + line("M7 15V7h5m-5 3.7h3.7", "accent");
const magnifier =
  `<circle cx="24" cy="19" r="5" class="edge" fill="url(#paleTop)"/>` +
  line("m27.5 22.5 3 3");

export const mechanicsArt = {
  file: fileMenu,
  open: folder + vecArrow(19.5, 2.8, 19.5, 16.5, blue, { width: 2.05, head: 4.7, spread: 2.5, halo: true }),
  save: floppy, saveAs, material, section, circular, rectSection, shellSection, bodyGroup,
  rigid, geometry, sphere, cylinder: cylinder(), geometryMenu, cubeWire, sphereWire,
  cylinderWire: cylinder(true), objGeometry, beam, cable: cable(), varCable: cable(true),
  shell: shell("plain"), reissner: shell("reissner"), ancf: shell("generic"),
  ancf4: shell("four"), ancf8: shell("eight"),
  joint, motor, generic, general, pointPoint: pointLink("point"), pointFrame: pointLink("frame"),
  dirFrame: pointLink("direction"), spring: spring(false), coil: spring(true), linearDrive,
  rigidDrive, torque, force, forceTorque, hinge, loads,
  rigidMotion, rigidVelocity, rigidAcceleration, driven,
  velocity, drivenMotion, changeConstraint, scaleUp, scaleDown, lock, cog, solve, solveSettings,
  outputSettings, environment: `<g transform="translate(9 7) scale(.66)">${cog}</g>` +
    line("M3 8h9m-9 8h9m-9 8h9", "line") + dot(5, 8, 1.45) + dot(10, 16, 1.45) + dot(6, 24, 1.45),
  gravity, archive, post, marker, constraint, chart, monitorPlay, focus, reset, fit, showSection, filterSection,
  treeBodies: treeObject(bodyGroup), treeElements: treeObject(beam), treeConnectors: treeObject(joint),
  treeMotions: treeObject(rigidMotion), treeForces: treeObject(loads), treeSimulation: treeObject(solve),
  treeResults: treeObject(chart),
  selectElement, viewMenu, filter, viewIso: viewCube("iso"), viewFront: viewCube("front"),
  viewBack: viewCube("back"), viewLeft: viewCube("left"), viewRight: viewCube("right"),
  viewTop: viewCube("top"), viewBottom: viewCube("bottom"),
  showAll: bodyGroup + `<g transform="translate(18 2) scale(.68)">${eye}</g>`,
  showDrive: motor + `<g transform="translate(20 1) scale(.56)">${eye}</g>`,
  newFile: doc + add, docImport: doc + importBadgeArrow, docExport: doc + exportBadgeArrow,
  sheet, dimension, envelopeParameters, envelope3d, polyCheck,
  preview: `<g transform="translate(0 2) scale(.88)">${cubeWire}</g><g transform="translate(14 16)">${eye}</g>`,
  stepExport: `<g transform="translate(-2 0)">${geometry}</g>` + exportBadgeArrow,
  meshPlane, meshSettings: `<g transform="translate(0 0) scale(.82)">${meshPlane}</g><g transform="translate(13 13) scale(.56)">${cog}</g>`,
  play, clock, taskLog, resultImport: chart + importBadgeArrow, contour,
  viewRotate: smallCube + pathArrow("M6 12A11 11 0 0 1 25.5 10.2", 27.6, 13.8, 58, blue, { width: 1.9, head: 4.3, spread: 2.25, halo: true }),
  dynamicEnvelope, driveForce, resultExport: chart + exportBadgeArrow, angle, closure, ratio,
  parameterCheck: surface("M6 5h19v22H6z", "paleTop", "quiet") +
    line("M9 11h13m-13 5h8m-8 5h5", "quiet") + dot(13, 11, 1.5, "geo") +
    dot(11, 16, 1.25, "geo") + check,
  openBook,
  equation: surface("M4 5h24v22H4z", "paleTop", "quiet") +
    `<path d="M7 22c3-1 3-5 4-10 .4-2 1.7-3.6 4-3m-8 6h7M18 12l7 9m0-9-7 9"
      fill="none" stroke="#1d4796" stroke-width="1.7" stroke-linecap="round"/>`,
  info: `<circle cx="16" cy="16" r="10.4" class="edge" fill="url(#geoTop)"/>` + line("M16 14v7m0-10v.15"),
  gridMenu: surface("M5 5h9v9H5zm13 0h9v9h-9zM5 18h9v9H5z", "geoLeft") +
    surface("M18 18h9v9h-9z", "paleTop", "quiet"),
  jsonImport: doc + importBadgeArrow + line("M12 10h-2v5l-2 1 2 1v5h2m6-12h2v3m-2 9h2v-2", "line"),
  createModel: sheet + add,
  jsonCreate: `<g transform="translate(-2 2) scale(.74)">${doc}</g><g transform="translate(11 10) scale(.62)">${sheet}</g>` +
    vecArrow(14.5, 8, 27.5, 8, blue, { width: 1.9, head: 4.3, spread: 2.25, halo: true }),
  modelDisplay: `<g transform="translate(-.5 2) scale(.82)">${sheet}</g>` + magnifier,
  solidMesh: `<g transform="translate(0 1) scale(.66)">${geometry}</g><g transform="translate(12 10) scale(.67)">${meshPlane}</g>`,
};
