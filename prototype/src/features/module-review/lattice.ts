import type { ReviewIcon, WorkspaceDemo } from "./types";

const ground = '<ellipse class="shadow" cx="16" cy="29" rx="13" ry="2.8"/>';
const blueBlock = '<path class="edge" fill="url(#geoTop)" d="M4 10 14 5l10 5-10 5Z"/><path class="edge" fill="url(#geoLeft)" d="M4 10v10l10 5V15Z"/><path class="edge" fill="url(#geoRight)" d="M14 15v10l10-5V10Z"/><path class="highlight" d="m5.5 10.5 8.5 4.2v8.6"/>';
type PlanePoint = readonly [number, number];
type BooleanKind = "union" | "intersect" | "subtract";

function booleanArt(kind: BooleanKind) {
  const first: PlanePoint[] = [[0, 0], [2.55, 0], [2.55, 2], [0, 2]];
  const second: PlanePoint[] = [[1, .7], [3.85, .7], [3.85, 2.75], [1, 2.75]];
  const result: Record<BooleanKind, PlanePoint[]> = {
    union: [[0, 0], [2.55, 0], [2.55, .7], [3.85, .7], [3.85, 2.75], [1, 2.75], [1, 2], [0, 2]],
    intersect: [[1, .7], [2.55, .7], [2.55, 2], [1, 2]],
    subtract: [[0, 0], [2.55, 0], [2.55, .7], [1, .7], [1, 2], [0, 2]],
  };
  const position = ([x, y]: PlanePoint, z = 0) => `${13 + (x - y) * 4.3},${12 + (x + y) * 2 - z}`;
  const outline = (points: PlanePoint[], z = 0) => points.map((point) => position(point, z)).join(" ");
  const accent = kind === "intersect";
  const tone = accent ? "acc" : "geo";
  const stroke = accent ? "#9b570c" : "#1d4796";
  const solid = result[kind];
  const sides = solid.flatMap((a, i) => {
    const b = solid[(i + 1) % solid.length];
    if (b[0] >= a[0] && b[1] <= a[1]) return [];
    const points = [position(a, 7), position(b, 7), position(b), position(a)].join(" ");
    return `<polygon points="${points}" fill="url(#${tone}${a[0] === b[0] ? "Right" : "Left"})"/>`;
  }).join("");
  const guide = kind === "union" ? "" : [first, second].map((points) =>
    `<polygon points="${outline(points, 7)}" fill="#e6edf5" fill-opacity=".82" stroke="#69849f" stroke-dasharray="2.1 1.5" stroke-width="1.15"/>`,
  ).join("");
  return `${guide}<g stroke="${stroke}" stroke-width="1">
    ${sides}<polygon points="${outline(solid, 7)}" fill="url(#${tone}Top)"/>
  </g>${kind === "subtract" ? `<polyline points="${outline([[2.55,.7],[1,.7],[1,2]], 7)}" fill="none" stroke="#e69a32" stroke-width="1.35"/>` : ""}`;
}

const honeycomb = '<path d="m7 11 3-1 3 2v3l-3 1-3-2zm7 3 3-1 3 2v3l-3 1-3-2zm-7 4 3-1 3 2v3l-3 1-3-2zm7 3 3-1 3 2v3l-3 1-3-2z"/>';
const artwork = {
  variable: '<path d="M5 8 23 5l4 3v15l-18 4-4-3Z" class="edge" fill="url(#geoRight)"/><path d="M5 8 23 5v16L5 24Z" class="edge" fill="url(#geoTop)"/><path class="line" d="m8.5 13 11-2m-11 7 11-2"/><circle cx="12" cy="12.3" r="1.65" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/><circle cx="16.5" cy="16.5" r="1.65" fill="url(#geoRight)" stroke="#1d4796" stroke-width=".85"/><path class="highlight" d="m6 9 15-2.6"/>',
  primitive: `${blueBlock}<path d="M19.8 17v7c0 2.8 8.4 2.8 8.4 0v-7c0 2.8-8.4 2.8-8.4 0Z" class="quiet" fill="url(#paleLeft)"/><ellipse cx="24" cy="17" rx="4.2" ry="2.2" class="quiet" fill="url(#paleTop)"/><circle cx="12" cy="24" r="4.4" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  surface: '<path d="M3.5 14C8 8 10.5 6 15 10.5c4 4 5.5 2 9-1 2-2 4 0 4.5 2.5l-.6 8.4c-2.8 5.8-6.5 8-10 4.8-5-3.8-9.5 3-14.6.2-1.5-1.4-.9-6.7.2-11.4Z" class="edge" fill="url(#geoRight)"/><path d="M3.5 14C8 8 10.5 6 15 10.5c4 4 5.5 2 9-1 2-2 4 0 4.5 2.5-.4 3.3-3.7 6.9-6.7 8.6-3.8 1.8-5.2-3.2-8.5-2.5-3.4.7-8.6 5.4-10.4 2.9-1.5-1.9-.7-4 .6-7Z" class="edge" fill="url(#geoTop)"/><path d="M7.1 16.5c1.5-4 7.8-5.8 7.3-2.2-.5 3.6-8.6 6.6-7.3 2.2Zm12.9-.9c2.5-2.9 5.9-3.6 5.1-.8-.8 3.3-7.4 3.6-5.1.8Z" fill="#f6f9fc" stroke="#1d4796" stroke-width="1"/><path class="highlight" d="M5.6 13.8c3.7-4.8 6-4.9 8.8-2.1m6 8.7c2-1.1 4.1-2.8 5.9-5"/>',
  planar: `<path d="m4 7 7-3 17 6v15l-6 3-18-6Z" class="edge" fill="url(#geoRight)"/><path d="m4 7 7-3 17 6-6 3Z" class="edge" fill="url(#geoTop)"/><path d="m4 7 18 6v15L4 22Z" class="edge" fill="url(#geoLeft)"/><g fill="#edf5ff" stroke="#1d4796" stroke-width=".95">${honeycomb}</g><path class="highlight" d="m5.4 8.1 15.5 5.4"/>`,
  strut: '<path d="m4 9 12-6 12 6v14l-12 6-12-6ZM4 9l12 6 12-6M16 15v14M10 6l12 6v14M22 6 10 12v14M4 16l12 6 12-6" fill="none" stroke="#1d4796" stroke-width="2.45"/><path d="m4 9 12-6 12 6M4 9l12 6 12-6M4 16l12 6 12-6M10 6l12 6m0-6-12 6M16 15v14" fill="none" stroke="#a4caff" stroke-width="1.15"/><circle cx="16" cy="15" r="1.6" fill="#ffc35c" stroke="#b2600a" stroke-width=".7"/>',
  convert: '<path d="m3 11 7-4 7 4v8l-7 4-7-4Z" fill="url(#paleTop)" class="quiet"/><path d="m3 11 7 4 7-4m-7 4v8" class="quiet" fill="none"/><ellipse cx="23" cy="20" rx="6" ry="3" fill="url(#geoTop)" class="edge"/><path d="M17 20v4c0 4 12 4 12 0v-4c0 4-12 4-12 0Z" fill="url(#geoLeft)" class="edge"/><path class="accent" d="M16 6c4-2 8 0 9 4m-3-1 3 2 2-3"/>',
  move: `<g transform="translate(2 5) scale(.69)">${blueBlock}</g><path d="M19 22l9 1m-3-4 3 4-4 3M20 17l1-10m-4 4 4-4 3 4" class="accent"/><path d="m13 22-4 5" class="line"/>`,
  intersection: booleanArt("intersect"),
  difference: booleanArt("subtract"),
  union: booleanArt("union"),
  offset: '<path d="M4 8 22 5l5 4v15l-18 4-5-4Z" class="edge" fill="url(#geoRight)"/><path d="M4 8 22 5v15L4 24Z" class="edge" fill="url(#geoTop)"/><path d="m8 11 10-2v8l-10 2Z" fill="#eff5fb" class="edge"/><path d="M8 11 5 9m13 0 3-3m-3 11 3 2M8 19l-3 4" class="accent"/>',
  invert: '<path class="edge" fill="url(#geoTop)" d="M4 10 16 4l12 6-12 6Z"/><path class="edge" fill="url(#geoLeft)" d="M4 10v13l12 6V16Z"/><path class="edge" fill="url(#paleLeft)" d="M16 16v13l12-6V10Z"/><path d="M16 17c-8-3-8 8 0 8Z" fill="#edf5ff" stroke="#1d4796" stroke-width=".8"/><path d="M16 17c8-9 9 2 0 8Z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".8"/>',
  smooth: `<g transform="translate(-.5 4) scale(.69)">${blueBlock}</g><path d="M14 18q0-3 4-5l4-2q2-1 5 1l2 2q2 2 1 5l-1 4q-1 3-4 4l-4 1q-3 0-5-2-2-2-2-5Z" class="edge" fill="url(#geoLeft)"/><path d="M15 17q2-4 8-5 4 0 6 3l-6 4q-3 1-8-2Z" class="edge" fill="url(#geoTop)"/><path class="highlight" d="M17 17q2 3 6 2l4-2"/>`,
};

const rows: [keyof typeof artwork, string, string, string, string][] = [
  ["variable", "变量", "定义", "B", "参数面板上的滑轨和两个调节位置表示可编辑变量。"],
  ["primitive", "基元", "创建", "C", "以立方体、圆柱、球体表示基本形体。"],
  ["surface", "曲面点阵", "创建", "D", "以连续起伏的曲面和贯通孔洞表示周期曲面。"],
  ["planar", "平面点阵", "创建", "E", "以六边形平面单元沿厚度方向延展表示阵列。"],
  ["strut", "支柱点阵", "创建", "F", "以相交杆件、连接节点和空间单元表示支柱网络。"],
  ["convert", "转换", "转换与定位", "G", "以两种表示和转换方向表示几何表达切换。"],
  ["move", "移动主体", "转换与定位", "H", "以主体和两个方向箭头表示空间定位。"],
  ["intersection", "相交", "布尔运算", "I", "两件主体用虚线示意，仅共有体积保留为实体。"],
  ["difference", "相减", "布尔运算", "J", "实体上的缺角表示从第一个主体扣除重叠体积。"],
  ["union", "相加", "布尔运算", "K", "两个主体合并为一个有连续边界的实体。"],
  ["offset", "偏移", "形状修改", "L", "以内外等距轮廓表示隐式边界偏移。"],
  ["invert", "反转", "形状修改", "M", "以内外区域在剖面两侧交换表示隐式场反转。"],
  ["smooth", "平滑化", "形状修改", "N", "以硬棱原形和圆角结果表示外形平滑。"],
];

export const latticeIcons: ReviewIcon[] = rows.map(([key, label, group, cell, meaning]) => ({
  id: `lattice-${key}`, label, group, source: `点阵!${cell}7`, meaning,
  art: ground + artwork[key], priority: true,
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
