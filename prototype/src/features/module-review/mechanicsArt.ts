const ellipse = (x: number, y: number, rx: number, ry: number) =>
  `<ellipse class="shadow" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
const surface = (shape: string, tone = "geoTop", edge = "edge") =>
  `<path class="${edge}" d="${shape}" fill="url(#${tone})"/>`;
const line = (shape: string, style = "line") =>
  `<path class="${style}" fill="none" d="${shape}" stroke-linecap="round" stroke-linejoin="round"/>`;
const dot = (x: number, y: number, r = 1.8, tone = "acc") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${tone}Top)" stroke="${tone === "acc" ? "#b2600a" : "#1d4796"}" stroke-width=".85"/>`;
const arrow = (stem: string, head: string, tone = "#346fce") =>
  `<path d="${stem}" stroke="${tone}" stroke-width="1.9" fill="none" stroke-linecap="round"/><path d="${head}" fill="${tone}"/>`;
const amber = "#e88417";
const forceTone = "#ec5931";
const blue = "#346fce";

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

const geometry = ellipse(16, 27, 13, 2.7) + block(16, 4, 11, 10);
const cubeWire =
  line("M16 3 28 9v13L16 28 4 22V9z M4 9l12 6 12-6m-12 6v13", "line") +
  dot(16, 3, 1.6) + dot(4, 9, 1.6) + dot(28, 9, 1.6) + dot(16, 15, 1.7) + dot(16, 28, 1.6);
const sphere =
  ellipse(16, 27, 11, 2.8) +
  `<circle cx="16" cy="15" r="10.7" class="edge" fill="url(#geoLeft)"/>` +
  line("M8.6 14.4c.6-3.8 3.3-6 6.7-6.8", "highlight");
const sphereWire =
  `<circle cx="16" cy="15" r="10.6" class="line"/><ellipse cx="16" cy="15" rx="4.8" ry="10.6" class="line"/>` +
  line("M5.4 15h21.2") + dot(16, 4.4, 1.5) + dot(16, 25.6, 1.5) + dot(5.4, 15, 1.5) + dot(26.6, 15, 1.5);

function cylinder(wire = false) {
  return (
    ellipse(16, 27, 10.5, 2.4) +
    surface("M7 8.5h18v15c-4 5-14 5-18 0Z", wire ? "paleTop" : "geoRight") +
    `<ellipse cx="16" cy="8.5" rx="9" ry="4.6" class="edge" fill="url(#geoTop)"/>` +
    (wire
      ? line("M7 8.5 25 23.5M25 8.5 7 23.5") + dot(7, 8.5, 1.35) + dot(25, 8.5, 1.35) + dot(25, 23, 1.35) + dot(7, 23, 1.35)
      : line("M9 11v11c1.3 1.4 3 2.1 5.4 2.5", "highlight"))
  );
}

const material =
  cylinder() + line("M7 15.5c4 5 14 5 18 0M7 20c4 5 14 5 18 0", "highlight") +
  `<ellipse cx="16" cy="8.5" rx="5.5" ry="2.5" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`;
const section = block(15, 4, 10, 10) +
  `<path d="m16 17 9-4v2.4l-3 1.3v5.2l3-1.3v2.4l-9 4v-2.4l3-1.3v-5.2l-3 1.3Z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>`;
const circular =
  `<ellipse cx="14.5" cy="17" rx="10" ry="7.6" transform="rotate(-24 14.5 17)" class="edge" fill="url(#geoLeft)"/><ellipse cx="14.5" cy="17" rx="5.1" ry="4" transform="rotate(-24 14.5 17)" class="edge" fill="#f6f9fc"/>` +
  arrow("M28 5l-7 7", "m20 13 1-5 4 4z", amber);
const rectSection =
  surface("M5 9 9 5h19v16l-4 4H5z", "geoRight") +
  surface("M5 9h19v16H5z", "geoLeft") +
  surface("M10 13h9v8h-9z", "paleTop") +
  line("M5 9h19l4-4", "highlight");
const shellSection =
  surface("M4 21c4-9 9-12 14-7 3 2 6 3 10-3v5c-4 6-8 5-12 2s-8 1-12 7Z", "geoLeft") +
  line("M4 21c4-9 9-12 14-7 3 2 6 3 10-3", "highlight") +
  line("M21 11h6m-3-3v9m-3 0h6", "accent");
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
  arrow("M23 9h5v12", "m28 25-3.2-5h6.4z", blue);
const fileMenu = `<g transform="translate(-1 3)">${folder}</g><g transform="translate(12 0) scale(.58)">${doc}</g>`;
const right = arrow("M8 16h16", "m28 16-6-4v8z", blue);
const left = arrow("M24 16H8", "m4 16 6-4v8z", amber);
const rightSmall = `<g transform="translate(11.5 9) scale(.68)">${right}</g>`;
const leftSmall = `<g transform="translate(13 9) scale(.68)">${left}</g>`;
const check = `<path d="m19 22 3.1 3 5.6-7.1" fill="none" stroke="#1e877c" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/>`;
const add = `<circle cx="24" cy="23" r="5.5" fill="url(#geoRight)" stroke="#1d4796" stroke-width=".85"/><path d="M24 20v6m-3-3h6" stroke="white" stroke-width="1.3" stroke-linecap="round"/>`;
const eye =
  surface("M1 7q7-8 14 0Q8 15 1 7Z", "paleTop", "quiet") +
  `<circle cx="8" cy="7" r="2.6" fill="url(#geoRight)" class="edge"/>`;

const axes =
  arrow("M0 0V-10", "m0-13-2.6 4h5.2z", "#5886da") +
  arrow("M0 0l9 4", "m12 5-4 .7 1.6-3.5z", "#d9534a") +
  arrow("M0 0l-9 4", "m-12 5 4-.4-1.2-3.3z", "#379778") +
  dot(0, 0, 1.45);
const marker = block(16, 19, 10, 2, "pale") + `<g transform="translate(16 21)">${axes}</g>`;
const rigid =
  geometry + `<path d="m16 12 4.6 2.5v4l-4.6 2.3-4.6-2.3v-4z" fill="url(#paleTop)" class="edge"/>` +
  dot(16, 16, 1.7);
const objGeometry = geometry + line("M6 21 16 10l11 11M16 26V10", "highlight") +
  arrow("M28 3v8", "m28 14-3.3-5.5h6.6z", blue);
const geometryMenu = `<g transform="translate(0 9) scale(.7)">${geometry}</g><g transform="translate(16 2) scale(.52)">${sphereWire}</g>` +
  arrow("M27 22h-7", "m17 22 4.5-2.8v5.6z", blue);
const beam =
  ellipse(16, 25, 12, 2) +
  surface("M5 19 24 8l4 3-19 11Z", "geoTop") +
  surface("M9 22 28 11v5L9 27z", "geoRight") +
  surface("M5 19 9 22v5l-4-3z", "geoLeft") +
  dot(6, 22, 2) + dot(27, 13, 2);
function cable(variable = false) {
  return (
    `<path d="M5 8c5 0 5 15 11 15S22 8 27 8" fill="none" stroke="#34506f" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M5 8c5 0 5 15 11 15S22 8 27 8" fill="none" stroke="#9bbefa" stroke-width="1.4" stroke-linecap="round"/>` +
    dot(5, 8) + dot(27, 8) +
    (variable ? arrow("M9 27h14", "m6 27 4-2.6v5.2zm20 0-4-2.6v5.2z", blue) : "")
  );
}
function shell(form: "plain" | "reissner" | "generic" | "four" | "eight") {
  const shape = form === "reissner"
    ? "M3 11 23 5l6 17-20 6z"
    : form === "plain"
      ? "M4 11 24 5l4 16-20 6z"
      : "M3 21c7-13 10-13 13-8S23 23 29 9l-3 14c-4 9-10 3-13-1-2-3-5-1-8 4Z";
  const nodes =
    form === "reissner" ? [[3, 11], [23, 5], [29, 22], [9, 28]] :
    form === "plain" ? [[4, 11], [24, 5], [28, 21], [8, 27]] :
    form === "generic" ? [[3, 21], [29, 9]] :
    form === "four" ? [[3, 21], [29, 9], [26, 23], [5, 26]] :
    [[3, 21], [10, 11], [16, 13], [22, 17], [29, 9], [26, 23], [17, 26], [5, 26]];
  const seams = form === "plain" ? "M4 11 28 21M24 5 8 27" :
    form === "reissner" ? "M13 8l6 17M6 19l20-6" :
    "M4 23c7-9 9-8 12-3s8 5 11-3";
  return ellipse(16, 27, 12, 2) + surface(shape, "geoLeft") + line(seams, "highlight") +
    nodes.map(([x, y]) => dot(x, y, form === "eight" ? 1.35 : 1.75)).join("");
}

const jointBase = surface("M4 13h24v8H4z", "geoLeft") +
  surface("m4 13 3-3h18l3 3z", "geoTop") +
  `<circle cx="16" cy="17" r="5.4" class="edge" fill="url(#paleLeft)"/>` +
  dot(16, 17, 2.2);
const rotate = arrow("M6 11c4-7 13-8 18-3", "m27 10-6-1 2-4z", blue);
const joint = ellipse(16, 24, 12, 2.2) + jointBase + rotate;
const motorMark = `<path d="m17 10-5 8h4l-1.2 6 6-9h-4l1.9-5Z" fill="url(#accLeft)" stroke="#b2600a" stroke-width=".8"/>`;
const motor = ellipse(16, 24, 12, 2) + surface("M4 12h24v10H4z", "geoLeft") +
  `<circle cx="16" cy="17" r="7" class="edge" fill="url(#geoTop)"/>` + rotate + motorMark;
const driven = jointBase + ellipse(16, 25, 11, 2) +
  `<path d="M5 8h3l2.7-3.8 3.3 5.2 3.4-3.6 2.6 2.1h6" fill="none" stroke="#346fce" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>` +
  arrow("M16 10v3.3", "m16 15-2.8-3.8h5.6z", amber);

const generic = surface("M4 13h7v8H4zm17 0h7v8h-7z", "geoLeft") +
  surface("m16 11 5 6-5 6-5-6z", "paleTop") +
  arrow("M12 7h8m0 20h-8", "m9 7 4-2.5v5zm14 20-4-2.5v5z", blue);
const general = jointBase + rotate +
  arrow("M12 27h11", "m26 27-4-2.6v5.2z", blue);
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
    return frameLink + '<path d="M3.5 18h12" fill="none" stroke="#346fce" stroke-width="2.45"/>' +
      '<path d="m19 18-6-4v8z" fill="#346fce"/>';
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
      ? line("M8 15c3-10 4-8 6-2l2 5c4-11 5-13 8-3")
      : line("M8 15l3-4 3 8 4-8 3 8 3-4")) +
    line("M8 22h6m4 0h6") +
    surface("M13 19h6v6h-6z", "paleTop") + dot(8, 22, 1.4) + dot(24, 22, 1.4) +
    (helical ? arrow("M12 5q5-3 8 0", "m22 7-4-.5 2.4-3z", amber) : "")
  );
}
const linearDrive = beam + arrow("M8 6h16", "m5 6 5-3.3v6.6zm22 0-5-3.3v6.6z", blue);
const rigidDrive = jointBase + motorMark + arrow("M7 7h17", "m27 7-5-3.4v6.8z", blue);

const plate = ellipse(16, 27, 11, 1.8) + block(16, 15, 11, 3, "pale") + dot(16, 19, 2);
const torqueArrow = arrow("M7 12c5-9 14-9 19-1", "m28 14-6-2 4.8-3.1z", forceTone);
const directForce = arrow("M16 4v12", "m16 20-4.2-6.1h8.4z", forceTone);
const torque = plate + line("M16 18v-9", "accent") + dot(16, 8, 2.2) + torqueArrow;
const force = plate + directForce;
const forceTorque =
  plate + arrow("M14 5v12", "m14 20-3.6-5.4h7.2z", forceTone) +
  arrow("M20 10c7 0 9 5 5 10", "m22 23 .3-5.7 4.8 2.8z", forceTone);
const loads =
  plate + arrow("M16 2v10m-9-8v9m18-9v9", "m16 15-3-4h6zm-9 1-2.8-4h5.6zm18 0-2.8-4h5.6z", forceTone);
function travel(trails: number) {
  if (trails === 0) {
    return '<path d="m8 15 5 2.5v6L8 26l-5-2.5v-6z" fill="none" stroke="#6a859d" stroke-width="1.25" stroke-dasharray="1.75 1.4"/>' +
      block(24, 14, 5.5, 6) + arrow("M5 9h18", "m28 9-6-3.7v7.4z", blue);
  }
  const marks = trails === 1
    ? '<path d="M14 19h10m-10 4h6" fill="none" stroke="#7f97b1" stroke-width="1.55"/>'
    : arrow("M16 17h7", "m28 17-5-3.4v6.8z", amber);
  return marks + block(8.5, 14, 5.5, 6) + arrow("M8 8h15.5", "m29 8-6-3.8v7.6z", blue);
}
const velocity = '<circle cx="8" cy="16" r="4.25" class="edge" fill="url(#geoTop)"/>' +
  arrow("M12.5 16h11", "m29 16-6-4v8z", blue) + '<path class="quiet" d="M5.5 26h20" fill="none" stroke-dasharray="1.7 1.4"/>';
const drivenMotion =
  `<g transform="translate(-2 7) scale(.74)">${block(14, 6, 9, 8, "pale")}</g><g transform="translate(15 14) scale(.56)">${motor}</g>` +
  arrow("M6 7h18", "m28 7-5.5-3.8v7.6z", blue);
const changeConstraint = jointBase + rotate +
  arrow("M26 25c-4 5-13 6-18 2", "m5 25 6 .2-2.6 4.3z", blue);
const scaleUp = plate + arrow("M16 17V5M12 15 5 8m15 7 7-7", "m16 2-3.6 5.5h7.2zM3 6l5 .8-3.6 3.6zM29 6l-5 .8 3.6 3.6z", blue);
const scaleDown = plate + arrow("M16 3v10M5 6l7 7m15-7-7 7", "m16 16-3.6-5.5h7.2zm-2 0-5-.9 3.6-3.6zm4 0 5-.9-3.6-3.6z", blue);
const lock =
  surface("M4 14h9v9H4zm15 0h9v9h-9z", "geoLeft") +
  line("M6 14v-3a2.5 2.5 0 1 1 5 0v3m10 0v-4a2.5 2.5 0 0 1 5 0", "accent") +
  arrow("M10 27h11", "m24 27-4-2.6v5.2z", blue);
const constraint = jointBase + surface("M12 16h8v7h-8z", "accTop") +
  line("M14 16v-3a2 2 0 1 1 4 0v3", "accent");
const gravity = ellipse(15, 26, 11, 2) +
  `<circle cx="12" cy="14" r="7.4" fill="url(#geoLeft)" class="edge"/>` +
  line("M4 24h23m-21 0-2 3m7-3-2 3m7-3-2 3m7-3-2 3m7-3-2 3", "quiet") +
  arrow("M24 6v12", "m24 22-3.6-5.7h7.2z", forceTone);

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
  arrow("M16 4v13", "m16 21-3.8-5.8h7.6z", blue);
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

function viewCube(side: "iso" | "front" | "back" | "left" | "right" | "top" | "bottom") {
  const reverse = ["back", "left", "bottom"].includes(side);
  const selectedFace = side === "back" ? "front" : side === "left" ? "right" : side === "bottom" ? "top" : side;
  const faces = [
    ["top", "M16 4 27 10l-11 6L5 10Z", "geoTop", "paleTop", "M16 7 23 10l-7 3-7-3Z"],
    ["front", "M5 10l11 6v12.5L5 22.5Z", "geoLeft", "paleLeft", "M7.7 14.5l5.8 3v6.8l-5.8-3Z"],
    ["right", "M16 16l11-6v12.5l-11 6Z", "geoRight", "paleRight", "M18.5 18l5.8-3v6.6l-5.8 3.2Z"],
  ];
  return faces.map(([face, shape, lit, pale, marker]) => {
    const highlighted = side === "iso" || selectedFace === face;
    if (highlighted && reverse) {
      return surface(shape, pale, "quiet") +
        `<path d="${marker}" fill="#c7ddfa" stroke="#346fce" stroke-width="1.35" stroke-dasharray="1.9 1.45"/>`;
    }
    return surface(shape, highlighted ? lit : pale, highlighted ? "edge" : "quiet");
  }).join("");
}
const smallCube = `<g transform="translate(5 5) scale(.68)">${geometry}</g>`;
const fit = line("M4 10V4h6m12 0h6v6m0 12v6h-6m-12 0H4v-6") + smallCube;
const focus =
  `<circle cx="16" cy="16" r="9.8" class="quiet" fill="none"/>` +
  line("M16 3v4m0 18v4M3 16h4m18 0h4") + dot(16, 16, 2.8);
const reset = smallCube + arrow("M7 9A11.5 11.5 0 1 1 5 19", "M5 13 5 6l5 3z", blue);
const showSection = `<g transform="translate(-1 5) scale(.85)">${rectSection}</g><g transform="translate(18 2) scale(.78)">${eye}</g>`;
const selectElement = shell("plain") + `<path d="m20 17 1.5 12 3-4 4 .7z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".9"/>`;
const viewMenu = smallCube + rotate + `<path d="M13 26h6l-3 3.5z" fill="#346fce"/>`;
const filter = surface("M5 7h22v4l-8 9v5l-6 2v-7l-8-9z", "geoLeft") + dot(27, 8, 2.1);

const sheet =
  ellipse(16, 26, 14, 2.2) + surface("M3 19 8 8l8 6-5 12z", "geoLeft") +
  surface("M11 26l5-12 8-8-4 13Z", "geoTop") +
  surface("M20 19l4-13 5 5-3 13Z", "geoRight") +
  line("M4 19l7 7 5-12 8-8", "highlight") +
  `<path d="m11 26 5-12 8-8" fill="none" stroke="#e5a144" stroke-width="1.1" stroke-dasharray="1.7 1.2"/>`;
const smallSheet = `<g transform="translate(-.8 3) scale(.87)">${sheet}</g>`;
const dimension = smallSheet + arrow("M7 5h17", "m4 5 4-2.4v4.8zm23 0-4-2.4v4.8z", amber) +
  line("M6 3v5m19-5v5","accent");
const envelopeParameters =
  surface("M3 16 16 5l13 11-13 11Z", "geoTop") +
  surface("M9 16l7-6 7 6-7 6Z", "paleTop") +
  arrow("M24 18l-4-2", "m18 15 3.4-.2-1.1 2.6zm10 5-3.5.3 1.2-2.7z", amber);
const envelope3d =
  surface("M3 21 12 12l6 2 10 8-11 5Z", "geoLeft") +
  surface("M4 15 13 6l6 2 9 9-10 5z", "geoTop") +
  `<path d="M4 15v6m9-15-1 6m7-4-1 6m10 3v5" fill="none" stroke="#436a9e" stroke-width="1" stroke-dasharray="1.5 1.1"/>` +
  line("M7 16l8-6 10 8m-15 1 6-5 6 6", "highlight");
const meshPlane = surface("M4 12 18 5l10 6-14 16L4 20z", "geoLeft") +
  line("M4 12l10 15m-3-18 10 10M11 9l3 18m4-22-4 22m14-16-24 9M4 12l24-1M20 20l-16-8", "highlight");
const contour =
  surface("M3 23 12 7l7 3 4 7 6 3-10 7z", "geoLeft") +
  `<path d="m12 7 7 3 4 7 4 2-9 1-5-4-6 1z" fill="url(#tealLeft)" stroke="#3c7770" stroke-width=".65"/><path d="m12 7 7 3 3 5-6 .5-6-3z" fill="url(#accLeft)" stroke="#b2600a" stroke-width=".65"/>` +
  line("m7 17 6-1 5 4 9-1m-23 4 9-3 6 4 7-2", "highlight");
const clock =
  `<circle cx="16" cy="16" r="10.5" fill="url(#paleTop)" class="edge"/><path d="M16 5.5a10.5 10.5 0 0 1 10.5 10.5" fill="none" stroke="#e89226" stroke-width="2.25" stroke-linecap="round"/>` +
  line("M16 10v6.3l4.3 2.7");
const polyCheck = surface("M5 12 14 5l11 3 3 9-8 10-12-1Z", "geoTop") + check;
const taskLog = doc + `<circle cx="23.8" cy="22.2" r="5.9" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>` +
  line("M23.8 19.2v3m0 2.5v.15", "accent");
const dynamicEnvelope =
  `<ellipse cx="15" cy="16" rx="11" ry="8.5" transform="rotate(-25 15 16)" fill="url(#geoTop)" class="edge"/><ellipse cx="18" cy="15" rx="11.5" ry="8.5" transform="rotate(17 18 15)" fill="none" stroke="#d38525" stroke-width="1.35" stroke-dasharray="2.1 1.5"/>` +
  arrow("M16 5q5-1 8 2", "m27 9-4-.4 1.5-3.4z", amber);
const angle =
  surface("M5 24h23L10 6z", "geoTop") +
  line("M10 6v18m0-3h3v3","highlight") +
  `<path d="M21 24a7 7 0 0 1 2.3-5.5" fill="none" stroke="#e88417" stroke-width="1.5"/>` +
  dot(10, 6, 1.5);
const closure = surface("M4 14 13 5l15 9-9 13Z", "geoTop") +
  line("M4 14h24M13 5l6 22", "highlight") +
  dot(4, 14, 1.55) + dot(13, 5, 1.55) + dot(28, 14, 1.55) + dot(19, 27, 1.55);
const ratio =
  surface("M5 8h19v5H5z", "geoLeft") +
  surface("M5 19h12v5H5z", "geoTop") +
  line("M5 6v9m19-9v9M5 17v9m12-9v9") +
  line("M23 24l5-7", "accent");
const driveForce = force + line("M7 15V7h5m-5 3.7h3.7", "accent");
const magnifier =
  `<circle cx="24" cy="19" r="5" class="edge" fill="url(#paleTop)"/>` +
  line("m27.5 22.5 3 3");

export const mechanicsArt = {
  file: fileMenu,
  open: folder + `<g transform="translate(2 -1) scale(.9)">${arrow("M20 2v12", "m20 17-4-5.5h8z", blue)}</g>`,
  save: floppy, saveAs, material, section, circular, rectSection, shellSection, bodyGroup,
  rigid, geometry, sphere, cylinder: cylinder(), geometryMenu, cubeWire, sphereWire,
  cylinderWire: cylinder(true), objGeometry, beam, cable: cable(), varCable: cable(true),
  shell: shell("plain"), reissner: shell("reissner"), ancf: shell("generic"),
  ancf4: shell("four"), ancf8: shell("eight"),
  joint, motor, generic, general, pointPoint: pointLink("point"), pointFrame: pointLink("frame"),
  dirFrame: pointLink("direction"), spring: spring(false), coil: spring(true), linearDrive,
  rigidDrive, torque, force, forceTorque, hinge: jointBase, loads,
  rigidMotion: travel(0), rigidVelocity: travel(1), rigidAcceleration: travel(2), driven,
  velocity, drivenMotion, changeConstraint, scaleUp, scaleDown, lock, cog, solve, solveSettings,
  outputSettings, environment: `<g transform="translate(9 7) scale(.66)">${cog}</g>` +
    line("M3 8h9m-9 8h9m-9 8h9","line") + dot(5,8,1.45) + dot(10,16,1.45) + dot(6,24,1.45),
  gravity, archive, post, marker, constraint, chart, monitorPlay, focus, reset, fit, showSection,
  treeBodies: treeObject(bodyGroup), treeElements: treeObject(beam), treeConnectors: treeObject(joint),
  treeMotions: treeObject(travel(0)), treeForces: treeObject(loads), treeSimulation: treeObject(solve),
  treeResults: treeObject(chart),
  selectElement, viewMenu, filter, viewIso: viewCube("iso"), viewFront: viewCube("front"),
  viewBack: viewCube("back"), viewLeft: viewCube("left"), viewRight: viewCube("right"),
  viewTop: viewCube("top"), viewBottom: viewCube("bottom"),
  showAll: bodyGroup + `<g transform="translate(18 2) scale(.68)">${eye}</g>`,
  showDrive: motor + `<g transform="translate(20 1) scale(.56)">${eye}</g>`,
  newFile: doc + add, docImport: doc + leftSmall, docExport: doc + rightSmall,
  sheet, dimension, envelopeParameters, envelope3d, polyCheck,
  preview: `<g transform="translate(0 2) scale(.88)">${cubeWire}</g><g transform="translate(14 16)">${eye}</g>`,
  stepExport: `<g transform="translate(-2 0)">${geometry}</g>` + rightSmall,
  meshPlane, meshSettings: `<g transform="translate(0 0) scale(.82)">${meshPlane}</g><g transform="translate(13 13) scale(.56)">${cog}</g>`,
  play, clock, taskLog, resultImport: chart + leftSmall, contour,
  viewRotate: smallCube + arrow("M6 12A11 11 0 0 1 26 11", "m28 15-6-3 4.8-3.5z", blue),
  dynamicEnvelope, driveForce, resultExport: chart + rightSmall, angle, closure, ratio,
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
  jsonImport: doc + leftSmall + line("M12 10h-2v5l-2 1 2 1v5h2m6-12h2v3m-2 9h2v-2","line"),
  createModel: sheet + add,
  jsonCreate: `<g transform="translate(-2 2) scale(.74)">${doc}</g><g transform="translate(11 10) scale(.62)">${sheet}</g>` +
    arrow("M15 8h10", "m28 8-4-2.8v5.6z", blue),
  modelDisplay: `<g transform="translate(-.5 2) scale(.82)">${sheet}</g>` + magnifier,
  solidMesh: `<g transform="translate(0 1) scale(.66)">${geometry}</g><g transform="translate(12 10) scale(.67)">${meshPlane}</g>`,
};
