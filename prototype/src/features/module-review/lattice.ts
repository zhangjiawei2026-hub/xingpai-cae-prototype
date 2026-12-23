import type { ReviewIcon, WorkspaceDemo } from "./types";

// Keep a common 2:1 projection. Adjacent faces share the exact same vertices.
const face = (d: string, tone: string, edge = "edge") =>
  `<path d="${d}" class="${edge}" fill="url(#${tone})"/>`;
const shine = (d: string) => `<path d="${d}" class="highlight"/>`;
const blueBlock = face("M4 10 14 5 24 10 14 15Z", "geoTop") +
  face("M4 10 14 15V26L4 21Z", "geoLeft") +
  face("M14 15 24 10V21L14 26Z", "geoRight") + shine("M5.5 11.7 13 15.5V24");

type PlanePoint = readonly [number, number];
// The visible rim runs left to right. Extrude only visible walls to avoid
// fragments of hidden edges at concave corners.
function prism(rim: PlanePoint[], back: PlanePoint[], height: number, tone = "geo") {
  const edge = tone === "acc" ? "#a45c0c" : tone === "pale" ? "#8199b7" : "#1d4796";
  const walls = rim.slice(1).map(([x,y],i) => {
    const [u,v] = rim[i];
    const side = y > v ? "Left" : "Right";
    return `<path d="M${u} ${v}L${x} ${y}v${height}L${u} ${v+height}Z" fill="url(#${tone}${side})"/>`;
  }).join("");
  const top = [...rim,...back].join(" ");
  return `<g stroke="${edge}" stroke-width=".95">${walls}<polygon points="${top}" fill="url(#${tone}Top)"/></g>`;
}
const difference = prism([[3,11],[9,14],[16,10.5],[23,14],[29,11]], [[16,4.5]], 11) +
  shine("M4.5 11 16 5.25 27.5 11") +
  '<path d="M9.6 13.7 16 10.5 22.4 13.7" fill="none" stroke="#e88919" stroke-width="1.25"/>';
const union = prism([[3,10],[12,14.5],[16,12.5],[20,14.5],[29,10]], [[20,5.5],[16,7.5],[12,5.5]], 11) +
  shine("M4.5 10 12 6.25 16 8.25 20 6.25 27.5 10");
// Two equal blocks offset horizontally by eight units. The common
// diamond shares all four edges with the exposed portions of their tops.
const intersection = prism([[2,11],[12,16],[22,11]], [[12,6]], 10, "pale") +
  prism([[10,11],[20,16],[30,11]], [[20,6]], 10, "pale") +
  prism([[10,11],[16,14],[22,11]], [[16,8]], 10, "acc") +
  shine("M11.5 12.8 15.2 14.6V22.5");

const honeycomb = [0,1].flatMap(row => [0,1].map(col =>
  `<path transform="translate(${8.5+col*8} ${10.25+row*7+col*2.67})" d="M0 -2.7 2.8 -1.3V1.3L0 2.7 -2.8 1.3V-1.3Z"/>`,
)).join("");
const artwork = {
  variable: '<path d="M5 8 23 5l4 3v15l-18 4-4-3Z" class="edge" fill="url(#geoRight)"/><path d="M5 8 23 5v16L5 24Z" class="edge" fill="url(#geoTop)"/><path class="line" d="m8.5 13 11-2m-11 7 11-2"/><circle cx="12" cy="12.3" r="1.65" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/><circle cx="16.5" cy="16.5" r="1.65" fill="url(#geoRight)" stroke="#1d4796" stroke-width=".85"/><path class="highlight" d="m6 9 15-2.6"/>',
  primitive: `${blueBlock}<path d="M19.8 17v7c0 2.8 8.4 2.8 8.4 0v-7c0 2.8-8.4 2.8-8.4 0Z" class="quiet" fill="url(#paleLeft)"/><ellipse cx="24" cy="17" rx="4.2" ry="2.2" class="quiet" fill="url(#paleTop)"/><circle cx="12" cy="24" r="4.4" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  surface: face("M3 16Q9 4 16 9T29 8V16Q23 30 16 25Q12 22 7 26Q3 28 3 24Z","geoRight") +
    face("M3 16Q9 4 16 9T29 8Q27 19 22 21Q19 22 16 19T7 21Q2 24 3 16Z","geoTop") +
    '<g fill="#f4f8fc" stroke="#1d4796" stroke-width=".95"><ellipse cx="10" cy="14" rx="4.2" ry="2.1" transform="rotate(-36 10 14)"/><ellipse cx="22" cy="15.7" rx="3.8" ry="1.85" transform="rotate(-29 22 15.7)"/></g>' +
    shine("M5 14Q10 6 15.5 10"),
  planar: face("M4 7 10 4 28 10 22 13Z","geoTop") +
    face("M22 13 28 10V25L22 28Z","geoRight") +
    face("M4 7 22 13V28L4 22Z","geoLeft") +
    `<g fill="#f4f9ff" stroke="#1d4796" stroke-width=".85" transform="translate(0 2)">${honeycomb}</g>`,
  strut: '<path d="m4 9 12-6 12 6v14l-12 6-12-6ZM4 9l12 6 12-6M16 15v14M10 6l12 6v14M22 6 10 12v14M4 16l12 6 12-6" fill="none" stroke="#1d4796" stroke-width="2.45"/><path d="m4 9 12-6 12 6M4 9l12 6 12-6M4 16l12 6 12-6M10 6l12 6m0-6-12 6M16 15v14" fill="none" stroke="#a4caff" stroke-width="1.15"/><circle cx="16" cy="15" r="1.6" fill="#ffc35c" stroke="#b2600a" stroke-width=".7"/>',
  convert: face("M3 10 11 6 19 10 11 14Z","paleTop","quiet") +
    face("M3 10 11 14V23L3 19Z","paleLeft","quiet") +
    face("M11 14 19 10V19L11 23Z","paleRight","quiet") +
    face("M16 18V24C16 28 29 28 29 24V18Z","geoLeft") +
    '<ellipse cx="22.5" cy="18" rx="6.5" ry="3" fill="url(#geoTop)" class="edge"/>' +
    '<path d="M16 5.5Q24 3 25.8 11.2M22.2 8.6L25.8 11.4 28.2 7.6" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M16 5.5Q24 3 25.8 11.2M22.2 8.6L25.8 11.4 28.2 7.6" fill="none" stroke="#e88417" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  move: `<g transform="translate(.5 4) scale(.77)">${blueBlock}</g>` +
    '<path d="M23 16.5V5.2M19.6 8.8L23 5.2 26.4 8.8M19.5 22.5H28.8M25.2 19.1L28.8 22.5 25.2 25.9" fill="none" stroke="#fff" stroke-opacity=".9" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M23 16.5V5.2M19.6 8.8L23 5.2 26.4 8.8M19.5 22.5H28.8M25.2 19.1L28.8 22.5 25.2 25.9" fill="none" stroke="#e88417" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>',
  intersection,
  difference,
  union,
  offset: '<path d="M4 8 22 5l5 4v15l-18 4-5-4Z" class="edge" fill="url(#geoRight)"/><path d="M4 8 22 5v15L4 24Z" class="edge" fill="url(#geoTop)"/><path d="m8 11 10-2v8l-10 2Z" fill="#eff5fb" class="edge"/><path d="M8 11 5 9m13 0 3-3m-3 11 3 2M8 19l-3 4" class="accent"/>',
  invert: '<path class="edge" fill="url(#geoTop)" d="M4 10 16 4l12 6-12 6Z"/><path class="edge" fill="url(#geoLeft)" d="M4 10v13l12 6V16Z"/><path class="edge" fill="url(#paleLeft)" d="M16 16v13l12-6V10Z"/><path d="M16 17c-8-3-8 8 0 8Z" fill="#edf5ff" stroke="#1d4796" stroke-width=".8"/><path d="M16 17c8-9 9 2 0 8Z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".8"/>',
  smooth: `<g transform="translate(-.5 2) scale(.78)">${blueBlock}</g>` +
    face("M13 16Q13 14 16 12.5L20 10.5Q22 9.5 24 10.5L27 12Q29 13 29 16V22Q29 24 26 25.5L23 27Q21 28 19 27L16 25.5Q13 24 13 21Z","geoLeft") +
    face("M21 19Q22 19 24 18L27 16.5Q29 15.5 29 14.5V22Q29 24 26 25.5L23 27Q22 27.5 21 27.5Z","geoRight") +
    face("M13 15Q13 13.5 16 12L19 10.5Q21 9.5 23 10.5L27 12.5Q31 14.5 27 16.5L24 18Q21 19.5 18 18L15 16.5Q13 15.5 13 15Z","geoTop") + shine("M15.5 15.7 19 17.4Q21 18.4 23 17.4L27 15.4"),
};

const base: Record<keyof typeof artwork, [number, number, number]> = {
  variable: [15, 26.7, 10], primitive: [16, 27.7, 12], surface: [16, 26, 12],
  planar: [17, 27, 11], strut: [16, 28.5, 11], convert: [22, 26.8, 8],
  move: [11, 24, 9], intersection: [16, 25.7, 13], difference: [16, 24.8, 13],
  union: [16, 25.3, 13], offset: [15, 27, 10], invert: [16, 28.5, 11], smooth: [20, 27, 10],
};
function contactShadow(key: keyof typeof artwork) {
  const [x,y,r] = base[key];
  return `<ellipse class="shadow" cx="${x}" cy="${y}" rx="${r}" ry="1.9"/>`;
}

const rows: [keyof typeof artwork, string, string, string, string][] = [
  ["variable", "变量", "定义", "B", "参数面板上的滑轨和两个调节位置表示可编辑变量。"],
  ["primitive", "基元", "创建", "C", "以立方体、圆柱、球体表示基本形体。"],
  ["surface", "曲面点阵", "创建", "D", "以连续起伏的曲面和贯通孔洞表示周期曲面。"],
  ["planar", "平面点阵", "创建", "E", "以六边形平面单元沿厚度方向延展表示阵列。"],
  ["strut", "支柱点阵", "创建", "F", "以相交杆件、连接节点和空间单元表示支柱网络。"],
  ["convert", "转换", "转换与定位", "G", "以两种表示和转换方向表示几何表达切换。"],
  ["move", "移动主体", "转换与定位", "H", "以主体和两个方向箭头表示空间定位。"],
  ["intersection", "相交", "布尔运算", "I", "浅色表示两个输入主体，橙色突出共有体积。"],
  ["difference", "相减", "布尔运算", "J", "实体上的缺角表示从第一个主体扣除重叠体积。"],
  ["union", "相加", "布尔运算", "K", "两个主体合并为一个有连续边界的实体。"],
  ["offset", "偏移", "形状修改", "L", "以内外等距轮廓表示隐式边界偏移。"],
  ["invert", "反转", "形状修改", "M", "以内外区域在剖面两侧交换表示隐式场反转。"],
  ["smooth", "平滑化", "形状修改", "N", "以硬棱原形和圆角结果表示外形平滑。"],
];

export const latticeIcons: ReviewIcon[] = rows.map(([key, label, group, cell, meaning]) => ({
  id: `lattice-${key}`, label, group, source: `点阵!${cell}7`, meaning,
  art: contactShadow(key) + artwork[key], priority: true,
  revised: key === "convert" || key === "move" ? true : undefined,
}));

type Point = readonly [number, number, number];
const project = ([x, y, z]: Point) => [320 + (x - y) * 28, 162 + (x + y) * 13 - z * 35].join(",");
function strutScene() {
  const layers: string[] = [];
  for (let z = 0; z <= 3; z++) {
    for (let x = -2; x <= 2; x++) {
      for (let y = -2; y <= 2; y++) {
        const point: Point = [x, y, z];
        const ends: Point[] = [];
        if (x < 2) ends.push([x + 1, y, z]);
        if (y < 2) ends.push([x, y + 1, z]);
        if (z > 0) ends.push([x, y, z - 1]);
        if (x < 2 && z < 3 && (x + y + z) % 2 === 0)
          ends.push([x + 1, y, z + 1]);
        const front = x + y > 1;
        const selected = x >= 1 && y >= 1 && z >= 1;
        const rails = ends.map((end) => `<polyline points="${project(point)} ${project(end)}"/>`).join("");
        layers.push(`<g fill="none" stroke-linecap="round"><g stroke="#101b27" stroke-width="7">${rails}</g><g stroke="${selected ? "#eab066" : front ? "#8ab9e9" : "#507ca2"}" stroke-width="4">${rails}</g><g transform="translate(${project(point)})"><circle r="3.6" fill="${selected ? "#f2c27e" : "#9bc8e9"}" stroke="#233a50" stroke-width=".9"/></g></g>`);
      }
    }
  }
  return `<g transform="translate(0 18)"><ellipse cx="320" cy="205" rx="148" ry="36" fill="#0f1a25" opacity=".62"/>${layers.join("")}</g>`;
}

function surfaceScene() {
  const boundary: PlanePoint[] = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];
  const surface = (x: number, y: number) => {
    const z = .65 * Math.sin(x * 1.6) * Math.cos(y * 1.6);
    return project([x * 1.15, y * 1.15, z + 1.4]);
  };
  const tiles: string[] = [];
  for (let x = -2; x <= 2; x++) {
    for (let y = -2; y <= 2; y++) {
      const outer = boundary.map(([dx, dy]) => surface(x + dx / 2, y + dy / 2));
      const inner = boundary.map(([dx, dy]) => {
        const span = Math.hypot(dx, dy);
        return surface(x + dx * .28 / span, y + dy * .28 / span);
      });
      const faces = outer.map((a, index) => {
        const next = (index + 1) % outer.length;
        const points = [a, outer[next], inner[next], inner[index]].join(" ");
        const tones = ["#78a9cf", "#6998bd", "#5c8db2", "#4b7da5", "#3b688d", "#4d7fa4", "#608fb4", "#6e9fc2"];
        return `<polygon points="${points}" fill="${tones[index]}" stroke="${tones[index]}" stroke-width=".7"/>`;
      }).join("");
      tiles.push(faces + `<polygon points="${inner.join(" ")}" fill="none" stroke="#a2c9e2" stroke-width="1.15" stroke-linejoin="round"/>`);
    }
  }
  return `<ellipse cx="320" cy="222" rx="153" ry="37" fill="#101b27" opacity=".65"/>${tiles.join("")}`;
}

function planarScene() {
  const radius = .49;
  const spacing = Math.sqrt(3) * radius;
  const hex = (x: number, y: number, scale: number, depth = 0) =>
    Array.from({ length: 6 }, (_, i) => {
      const angle = i * Math.PI / 3 - Math.PI / 2;
      return project([x + Math.cos(angle) * radius * scale, y + Math.sin(angle) * radius * scale, 1.2 - depth]);
    });
  const cells: string[] = [];
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 7; x++) {
      const centerX = (x - 3 + (y % 2) * .5) * spacing;
      const centerY = (y - 2) * 1.5 * radius;
      const top = hex(centerX, centerY, 1);
      const lower = hex(centerX, centerY, 1, .82);
      const hole = hex(centerX, centerY, .61);
      const bottom = hex(centerX, centerY, .61, .23);
      const selected = x === 6 && y === 4;
      const wall = (a: string[], b: string[], index: number) =>
        [a[index], a[(index + 1) % 6], b[(index + 1) % 6], b[index]].join(" ");
      cells.push(`
        <polygon points="${wall(top, lower, 1)}" fill="#406990" stroke="#678eaf"/>
        <polygon points="${wall(top, lower, 2)}" fill="#315575" stroke="#638cad"/>
        <polygon points="${wall(top, lower, 3)}" fill="#2e5174" stroke="#537fa0"/>
        <polygon points="${bottom.join(" ")}" fill="#263d55"/>
        <path d="M${top.join("L")}Z M${hole.join("L")}Z" fill="${selected ? "#e0b376" : "#92b8da"}" stroke="#bed7ed" stroke-width=".8" fill-rule="evenodd"/>
        <polygon points="${wall(hole, bottom, 0)}" fill="#547899"/>
        <polygon points="${wall(hole, bottom, 5)}" fill="#4b7394"/>
      `);
    }
  }
  return `<g transform="translate(0 16)"><ellipse cx="320" cy="201" rx="147" ry="27" fill="#101b27" opacity=".65"/>${cells.join("")}</g>`;
}

export const latticeScenes = [strutScene(), surfaceScene(), planarScene()];

export const latticeDemo: WorkspaceDemo = {
  title: "隐式建模",
  context: "部件 / 点阵样件",
  initialTool: "lattice-strut",
  initialObject: 0,
  ribbon: latticeIcons.map(({ id }) => id),
  tree: [
    { label: "支柱点阵", detail: "杆件和节点组成的空间单元", icon: "lattice-strut" },
    { label: "曲面点阵", detail: "具有周期孔洞的连续曲面", icon: "lattice-surface" },
    { label: "平面点阵", detail: "平面蜂窝单元沿厚度方向延展", icon: "lattice-planar" },
  ],
  scene: latticeScenes[0],
};
