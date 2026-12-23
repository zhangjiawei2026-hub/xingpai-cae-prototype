import type { ReviewIcon, WorkspaceDemo } from "./types";

const shadow = '<ellipse class="shadow" cx="16" cy="27.4" rx="11.3" ry="2.5"/>';
const blue = "#2e6cd1";
const navy = "#1d4796";
const amber = "#e88417";
const f = (n: number) => Number(n.toFixed(2));

function tipPath(x: number, y: number, ux: number, uy: number, head: number, spread: number) {
  const bx = x - ux * head;
  const by = y - uy * head;
  const ix = x - ux * (head * 0.78);
  const iy = y - uy * (head * 0.78);
  const nx = -uy * spread;
  const ny = ux * spread;
  return `M${f(x)} ${f(y)}L${f(bx + nx)} ${f(by + ny)}L${f(ix)} ${f(iy)}L${f(bx - nx)} ${f(by - ny)}Z`;
}

function vecArrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  tone = blue,
  opts: { width?: number; head?: number; spread?: number; both?: boolean; halo?: boolean } = {},
) {
  const { width = 1.9, head = 4.3, spread = 2.25, both = false, halo = false } = opts;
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
  const heads = tipPath(x2, y2, ux, uy, head, spread) + (both ? tipPath(x1, y1, -ux, -uy, head, spread) : "");
  const haloMarkup = halo
    ? `<path d="${stem}" stroke="#fff" stroke-opacity=".92" stroke-width="${f(width + 2)}" fill="none" stroke-linecap="round"/>` +
      `<path d="${heads}" fill="#fff" stroke="#fff" stroke-opacity=".92" stroke-width="2" stroke-linejoin="round"/>`
    : "";
  return haloMarkup +
    `<path d="${stem}" stroke="${tone}" stroke-width="${width}" fill="none" stroke-linecap="round"/>` +
    `<path d="${heads}" fill="${tone}" stroke="${tone}" stroke-width=".55" stroke-linejoin="round"/>`;
}

function pathArrow(
  stem: string,
  tx: number,
  ty: number,
  angleDeg: number,
  tone = blue,
  opts: { width?: number; head?: number; spread?: number; halo?: boolean } = {},
) {
  const { width = 2.0, head = 4.5, spread = 2.35, halo = false } = opts;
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

// Shared object silhouettes let the tree, command, and result icons keep their visual relationship.
const document = `
  <path class="quiet" d="M7 4.5h12l6 6v15H7z" fill="url(#paleLeft)"/>
  <path class="edge" d="M5 6.5h12l6 6v15H5z" fill="url(#geoTop)"/>
  <path class="edge" d="M17 6.5v6h6" fill="url(#geoLeft)"/>
  <path class="highlight" d="M7 8.5h8"/>
`;

const wave = (d: string) =>
  `<path d="${d}" fill="none" stroke="${blue}" stroke-width="1.6" stroke-linecap="round"/>`;

const graph = `
  <path class="quiet" d="M4 8h23v17H4z" fill="url(#paleTop)"/>
  <path d="M10 9v15m6-15v15m6-15v15M5 13h21M5 19h21" fill="none" stroke="#c1d2e7" stroke-width=".55"/>
  <path class="line" d="M5 8v17h23"/>
`;

// Review R153: planar phased-array antenna panel (rectangular mounting frame + 4x3 blue array elements + emitted waves).
const arrayCells = [0, 1, 2].flatMap((row) =>
  [0, 1, 2, 3].map((col) =>
    `<rect x="${6.1 + col * 5.05}" y="${10.3 + row * 4.15}" width="4.15" height="3.2" rx=".45" fill="url(#geoRight)" stroke="${navy}" stroke-width=".65"/>`,
  ),
).join("");
const phasedArray = `
  <ellipse class="shadow" cx="16" cy="27.4" rx="12.2" ry="1.9"/>
  <rect x="3.2" y="7.8" width="25.6" height="17.8" rx="1.6" fill="url(#paleTop)" stroke="${navy}" stroke-width="1.05"/>
  <path class="highlight" d="M4.8 9.2h22.4"/>
  ${arrayCells}
  <circle cx="4.8" cy="9.2" r=".55" fill="#7f97b1"/><circle cx="27.2" cy="9.2" r=".55" fill="#7f97b1"/>
  <circle cx="4.8" cy="24.2" r=".55" fill="#7f97b1"/><circle cx="27.2" cy="24.2" r=".55" fill="#7f97b1"/>
  <path d="M11.5 5.4a7.5 7.5 0 0 1 9 0M13.5 3.1a10.5 10.5 0 0 1 5 0" fill="none" stroke="${amber}" stroke-width="1.35" stroke-linecap="round"/>
`;

const feed = `
  ${shadow}
  <path class="edge" d="M5 19.5 16 14 27 19.5V24L16 29.5 5 24Z" fill="url(#geoRight)"/>
  <path class="edge" d="M5 19.5 16 14 27 19.5 16 25Z" fill="url(#geoTop)"/>
  <path class="highlight" d="M7 19.6 16 24 25 19.6"/>
  <path class="line" d="M16 19.5V13"/>
  <path class="edge" d="m12 12.7 5.8-5.3 2.9 3-5.8 5.3z" fill="url(#geoLeft)"/>
  <path d="m17.8 7.4 3.3-3 3.4 4.9-3.8 1.1z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>
  ${wave("M23.3 5Q25 6 25.5 8M24.6 2.2Q28 3.7 28.7 7.4")}
`;

const folder = `
  <path class="edge" d="M3.5 9.5H13l2.5 2.8h12.8v13.3L4.7 26.8z" fill="url(#geoRight)"/>
  <path class="edge" d="m4.7 13.7 23.6-1.4-1 12.4L4.7 26.8z" fill="url(#geoTop)"/>
  <path class="highlight" d="m6.4 15.3 19.9-1.2"/>
`;

const polar = `
  <circle cx="16" cy="16" r="12.2" fill="url(#paleTop)" stroke="#91a8c3" stroke-width=".85"/>
  <circle cx="16" cy="16" r="7.5" fill="none" stroke="#b5c9e2" stroke-width=".7"/>
  <path d="M3.5 16h25M16 3.5v25" fill="none" stroke="#a4b9d4" stroke-width=".7"/>
`;

const tabs = {
  ribbon: "主菜单 · 电磁工作流",
  model: "模型树 · 项目与前处理",
  results: "模型树 · 后处理结果",
} as const;

export const electromagneticIcons: ReviewIcon[] = [
  {
    id: "em-new", label: "New", labelZh: "新建阵列", group: tabs.ribbon, source: "电磁!B5:B7", revised: true,
    meaning: "新建阵列（原表记作新建项目，已与程序名称对齐）。项目文档叠加新建角标。",
    art: `${shadow}${document}
      <circle cx="23" cy="22" r="5.9" fill="url(#geoRight)" stroke="${navy}" stroke-width=".85"/>
      <path d="M20 22h6m-3-3v6" fill="none" stroke="#fff" stroke-width="1.45" stroke-linecap="round"/>`,
  },
  {
    id: "em-import", label: "Import", labelZh: "导入", group: tabs.ribbon, source: "电磁!C5:C7", revised: true,
    meaning: "导入电磁模型文件。箭头朝向波形文档（注：当前程序中暂未找到对应入口）。",
    art: `${shadow}${document}${wave("M8.5 18.9q2.4-3.3 4.8 0t4.8 0")}
      ${vecArrow(29.2, 22.2, 16.8, 22.2, amber, { width: 2.2, head: 4.9, spread: 2.6, halo: true })}`,
  },
  {
    id: "em-reflector", label: "Reflector", labelZh: "天线模型", group: tabs.ribbon, source: "电磁!D5:D7、F10:F12", priority: true, revised: true,
    meaning: "天线模型（相控阵，原表记作反射面）。矩形基板与规则排布的蓝色相控阵阵元，对应从模型文件提取阵列参数。",
    art: phasedArray,
  },
  {
    id: "em-solve", label: "Solve", labelZh: "求解", group: tabs.ribbon, source: "电磁!F5:F7",
    meaning: "电磁求解指令。计算块承载波形，并以运行箭头表示启动。",
    art: `${shadow}
      <path class="edge" d="m4 16 12-6 12 6v7l-12 6-12-6z" fill="url(#geoRight)"/>
      <path class="edge" d="m4 16 12-6 12 6-12 6z" fill="url(#geoTop)"/>
      <path class="highlight" d="m6 16.4 9.8 4.6"/>
      ${wave("M4.5 9.8q3.2-5.7 6.4 0t6.4 0")}
      <path d="m18.7 13.5 7.1 4.2-7.1 4.3z" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  },
  {
    id: "em-results", label: "Results", labelZh: "结果", group: tabs.ribbon, source: "电磁!G5:G7", revised: true,
    meaning: "进入结果。折线和右上出口箭头对应原 Ribbon 图标（注：当前程序中暂未找到对应入口，建议核对是否与后处理报告重复）。",
    art: `${graph}
      <path d="M8 22l5-5 4 1.5" fill="none" stroke="${blue}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
      ${vecArrow(17, 18.5, 25.2, 9.8, blue, { width: 1.9, head: 4.3, spread: 2.25, halo: true })}
      <circle cx="17" cy="18.5" r="1.7" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  },
  {
    id: "em-reset", label: "Reset", labelZh: "恢复默认", group: tabs.ribbon, source: "电磁!H5:H7", revised: true,
    meaning: "恢复预设。回转箭头围绕设置滑块（注：当前程序中暂未找到对应入口）。",
    art: `
      ${pathArrow("M8.8 9.8a10.6 10.6 0 1 1-1.2 12.6", 7.4, 12.6, 252, blue, { width: 2.35, head: 4.9, spread: 2.55 })}
      <path class="line" d="M12 17h10m-10 4h10"/>
      <circle cx="15" cy="17" r="1.5" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>
      <circle cx="19" cy="21" r="1.5" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>`,
  },
  {
    id: "em-project", label: "Project <n>", labelZh: "项目 <n>", group: tabs.model, source: "电磁!B10:B12",
    meaning: "电磁项目根节点。文件夹收纳带波形的任务文档。",
    art: `${shadow}
      <path class="quiet" d="M11 3h11l4 4v13H11z" fill="url(#paleTop)"/>
      <path class="quiet" d="M22 3v4h4" fill="url(#paleLeft)"/>
      ${wave("M13 8q1.5-2.2 3 0t3 0")}
      ${folder}
      <path d="M9 19h6" stroke="${blue}" stroke-width="1.4" stroke-linecap="round"/>`,
  },
  {
    id: "em-settings", label: "Project Settings", labelZh: "模型配置", group: tabs.model, source: "电磁!C10:C12", revised: true,
    meaning: "模型配置（原表记作项目设置）。设置天线阵元分布并导入耦合误差文件。",
    art: `${shadow}${folder}
      <path class="line" d="M9 18h13m-13 4h13"/>
      <circle cx="13" cy="18" r="1.65" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>
      <circle cx="19" cy="22" r="1.65" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>`,
  },
  {
    id: "em-imported", label: "Model Import", labelZh: "模型导入", group: tabs.model, source: "电磁!D10:D12", revised: true,
    meaning: "模型导入（体现耦合变形结果）。文档叠加虚线原始轮廓、弯曲变形网格与位错箭头。",
    art: `${shadow}${document}${wave("M8.2 15.8q2.2-2.6 4.4 0t4.4 0")}
      <path d="M13 26.4 21 22.4 29.5 26.4 21 30.2Z" fill="#fff" fill-opacity=".88" stroke="#7f97b1" stroke-width=".95" stroke-dasharray="1.8 1.3"/>
      <path class="edge" d="M13 23.8Q18 20.6 21 16.8Q26 19.6 29.5 23.8L21 27.6Z" fill="url(#geoLeft)"/>
      <path d="M16.2 25Q21 22.6 25.8 25M21 16.8V27.6" fill="none" stroke="#dbeaff" stroke-width=".75"/>
      ${vecArrow(21, 24.4, 21, 18.4, amber, { width: 1.5, head: 3.1, spread: 1.65, halo: true })}
      <circle cx="21" cy="16.8" r="1.75" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>`,
  },
  {
    id: "em-deformed-nodes", label: "Deformed Nodes", labelZh: "变形误差", group: tabs.model, source: "电磁!E10:E12", revised: true,
    meaning: "变形误差（原表记作变形节点）。从耦合变形结果中提取阵元的位置及姿态误差。",
    art: `
      <path d="M4 22 15 16 28 22 15 29Z" fill="none" stroke="#8298b1" stroke-width="1.05" stroke-dasharray="2.2 1.8"/>
      <path class="edge" d="M4 18Q12 14 15 8Q23 12 28 18L15 24Z" fill="url(#geoTop)"/>
      <path d="M4 18Q16 17 28 18M9.5 21Q17 16 21 12M15 24Q21 21 24 15M10 14Q14 17 21.5 21" fill="none" stroke="#4976b6" stroke-width=".8"/>
      ${vecArrow(15.2, 16.4, 15.2, 9.6, amber, { width: 1.75, head: 3.7, spread: 1.95, halo: true })}
      <circle cx="15.2" cy="8.2" r="2.15" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>
      <circle cx="9.5" cy="21" r="1.2" fill="#e6f0ff" stroke="${navy}" stroke-width=".65"/>
      <circle cx="21.5" cy="21" r="1.2" fill="#e6f0ff" stroke="${navy}" stroke-width=".65"/>`,
  },
  {
    id: "em-feed", label: "Feed Source", labelZh: "阵列单元配置", group: tabs.model, source: "电磁!E5、E7、G10:G12", revised: true,
    meaning: "阵列单元配置（原表记作馈源）。配置单元方向图文件及阵列预设幅相。",
    art: feed,
  },
  {
    id: "em-solver-settings", label: "Solver Settings", labelZh: "求解器设置", group: tabs.model, source: "电磁!H10:H12",
    meaning: "求解设置。计算波形旁的两组滑块表示控制参数。",
    art: `
      <rect class="edge" x="3.8" y="7" width="24.4" height="19" rx="2.5" fill="url(#geoTop)"/>
      <path class="highlight" d="M6 9h19"/>
      ${wave("M6.7 15.6q2.2-4 4.3 0t4.3 0")}
      <path class="line" d="M17 13h8m-8 7h8"/>
      <circle cx="20" cy="13" r="1.65" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>
      <circle cx="22.7" cy="20" r="1.65" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>`,
  },
  {
    id: "em-post-process", label: "Post-process", labelZh: "报告", group: tabs.results, source: "电磁!B15:B17", revised: true,
    meaning: "报告（原表记作后处理）。叠放的图表表示一组后处理结果与报告。",
    art: `
      <path class="quiet" d="M7 5h22v16H7z" fill="url(#paleLeft)"/>
      ${graph}
      <path d="M8.5 22v-4.5h3V22zm6 0v-7h3v7zm6 0V12h3v10z" fill="url(#geoLeft)" stroke="${navy}" stroke-width=".7"/>
      <path class="highlight" d="M6 9h16"/>`,
  },
  {
    id: "em-radiation-pattern", label: "Radiation Pattern", labelZh: "辐射方向图", group: tabs.results, source: "电磁!C15:C17", priority: true,
    meaning: "辐射方向图。以极坐标上的主瓣及后瓣表示方向性。",
    art: `${polar}
      <path class="edge" fill="url(#geoLeft)" d="M16 16c-6.5-3.9-8.2-2.4-8.2 0s1.7 3.9 8.2 0c4.1-7 8.4-8.4 10.1-4.1 1.1 2.6 1.1 5.6 0 8.2-1.7 4.3-6 2.9-10.1-4.1Z"/>
      <circle cx="16" cy="16" r="1.4" fill="url(#accTop)" stroke="#b2600a" stroke-width=".65"/>`,
  },
  {
    id: "em-gain", label: "Gain", labelZh: "增益", group: tabs.results, source: "电磁!D15:D17", priority: true, revised: true,
    meaning: "增益。主方向的单峰曲线和纵向双向标尺共同表示响应幅值（注：当前程序中暂未找到对应入口）。",
    art: `${graph}
      <path d="M7 23c4.2 0 4.5-12 9.2-12 5 0 5.7 12 9.3 12z" fill="url(#geoTop)" stroke="${navy}" stroke-width="1.15"/>
      <path d="M16.2 11H24.6" fill="none" stroke="${amber}" stroke-width="1.2" stroke-dasharray="1.6 1.2"/>
      ${vecArrow(23.8, 11.4, 23.8, 22.8, amber, { both: true, width: 1.55, head: 3.2, spread: 1.75 })}
      <circle cx="16.2" cy="11" r="1.6" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  },
  {
    id: "em-side-lobe", label: "Side Lobe Level", labelZh: "旁瓣电平", group: tabs.results, source: "电磁!E15:E17", priority: true,
    meaning: "旁瓣电平。主瓣为蓝色，旁侧峰值以琥珀标记和参考线指出（注：当前程序中暂未找到对应入口）。",
    art: `${graph}
      ${wave("M7 23c2.5 0 2.2-4.8 4.5-4.8s2.5 4.8 4.4 4.8c1.4 0 2.3-13 5-13 2.6 0 3.4 13 5.2 13")}
      <path d="M6 18.2h5.5" fill="none" stroke="#b2600a" stroke-width="1" stroke-dasharray="1.5 1"/>
      <circle cx="11.5" cy="18.2" r="2" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  },
  {
    id: "em-beamwidth", label: "Half-power Beamwidth", labelZh: "半功率波束宽度", group: tabs.results, source: "电磁!F15:F17", priority: true, revised: true,
    meaning: "半功率波束宽度。采用与增益、旁瓣电平统一的直角坐标方向图，以主瓣半功率处的双向箭头标出波束宽度（注：当前程序中暂未找到对应入口）。",
    art: `${graph}
      <path d="M6.4 22.8C7.8 16.8 9.8 16.5 11.2 22.2c1 3 1.7-12.4 5.1-12.4s4.1 15.4 5.1 12.4c1.4-5.7 3.4-5.4 4.8.6" fill="none" stroke="${navy}" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
      ${vecArrow(13.0, 16.4, 19.6, 16.4, amber, { both: true, width: 1.5, head: 2.9, spread: 1.6, halo: true })}
      <circle cx="13.2" cy="16.4" r="1.25" fill="url(#accTop)" stroke="#b2600a" stroke-width=".7"/>
      <circle cx="19.4" cy="16.4" r="1.25" fill="url(#accTop)" stroke="#b2600a" stroke-width=".7"/>`,
  },
];

// Planar phased-array antenna demo scene matching the customer's phased-array model.
const arrayPlate = "M138 92 436 56 462 178 164 214Z";
const arrayBack = "M138 92 164 214 156 221 130 99Z";
const arrayBottom = "M164 214 462 178 454 185 156 221Z";

function phasedArrayGrid(highlightDeformed: boolean, highlightUnit: boolean) {
  const cols = 12;
  const rows = 5;
  const cells: string[] = [];
  const p = (u: number, v: number): [number, number] => {
    const x = 158 + u * 268 + v * 21;
    const y = 104 - u * 32 + v * 94 + (highlightDeformed ? Math.sin(u * Math.PI) * -9 : 0);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  };
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const u0 = (c + 0.14) / cols;
      const u1 = (c + 0.86) / cols;
      const v0 = (r + 0.14) / rows;
      const v1 = (r + 0.86) / rows;
      const pts = [p(u0, v0), p(u1, v0), p(u1, v1), p(u0, v1)].map((pt) => pt.join(",")).join(" ");
      const activeUnit = highlightUnit && r === 2 && c === 5;
      cells.push(
        `<polygon points="${pts}" fill="${activeUnit ? "#f1ba62" : "url(#em-cell)"}" stroke="${activeUnit ? "#fff0c8" : highlightDeformed ? "#83d7ed" : "#89b7e8"}" stroke-width="${activeUnit ? 1.5 : 0.75}"/>`,
      );
    }
  }
  return cells.join("");
}

const radiationInset = `
  <g transform="translate(455 75)">
    <rect width="143" height="126" rx="6" fill="#203448" fill-opacity=".8" stroke="#587691" stroke-width="1.05"/>
    <circle cx="67" cy="63" r="45" fill="none" stroke="#62839b" stroke-opacity=".67"/>
    <circle cx="67" cy="63" r="27" fill="none" stroke="#62839b" stroke-opacity=".65"/>
    <path d="M17 63h111M67 13v101" fill="none" stroke="#62839b" stroke-width="1" stroke-dasharray="3 4"/>
    <path d="M67 63c-16-6-23-4-24 0 1 4 8 6 24 0 16-15 29-22 39-16 10 6 10 25 0 32-10 6-23-1-39-16Z" fill="#60c5d6" fill-opacity=".25" stroke="#83d7ed" stroke-width="1.55"/>
    <path d="M67 63c-10-12-11-25-5-28 7-2 13 7 5 28m0 0c-9 9-10 20-4 22 5 2 8-8 4-22" fill="#60c5d6" fill-opacity=".13" stroke="#83d7ed" stroke-width="1.15"/>
    <circle cx="67" cy="63" r="2.6" fill="#f1ba62"/>
  </g>
`;

function renderElectromagneticScene(icon: string) {
  const imported = icon === "em-imported";
  const patternActive = icon === "em-radiation-pattern";
  const unitActive = icon === "em-feed";
  const selectedOutlines: Record<string, string> = {
    "em-project": '<path d="M122 92V44h48m254 0h48v48m0 100v48h-48m-254 0h-48v-48" fill="none" stroke="#83d7ed" stroke-width="1.5" stroke-dasharray="5 4"/>',
    "em-reflector": `<path d="${arrayPlate}" fill="none" stroke="#f1ba62" stroke-width="2.2"/>`,
    "em-feed": '<ellipse cx="295" cy="134" rx="28" ry="22" fill="none" stroke="#f1ba62" stroke-width="1.8" stroke-dasharray="4 3"/>',
  };
  const selection = selectedOutlines[icon] ?? "";
  return `
    <defs>
      <linearGradient id="em-frame" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#d2e4f8"/><stop offset=".5" stop-color="#9cb9d8"/><stop offset="1" stop-color="#6989ac"/>
      </linearGradient>
      <linearGradient id="em-cell" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#4e89e2"/><stop offset="1" stop-color="#224e9a"/>
      </linearGradient>
      <linearGradient id="em-scene-mast" x1="0" x2="1">
        <stop stop-color="#8faccc"/><stop offset="1" stop-color="#3e5e7e"/>
      </linearGradient>
    </defs>
    <g transform="translate(${patternActive ? -48 : 22} 8)">
      <ellipse cx="301" cy="256" rx="140" ry="18" fill="#0a1424" opacity=".44"/>
      <path d="m236 244 65-20 61 20-62 22z" fill="#28435b" stroke="#54718c" stroke-width="1.15"/>
      <path d="m236 244 64 22 62-22v8l-62 22-64-22z" fill="#21374d" stroke="#54718c" stroke-width="1.1"/>
      <path d="m287 238 4-44 20-5 1 48-13 7z" fill="url(#em-scene-mast)" stroke="#a9c1d8" stroke-width="1"/>
      <path d="${arrayBack}" fill="#35587a" stroke="#759bc2" stroke-width="1.1"/>
      <path d="${arrayBottom}" fill="#2b4a68" stroke="#759bc2" stroke-width="1.1"/>
      <path d="${arrayPlate}" fill="url(#em-frame)" stroke="#bfd8f5" stroke-width="1.6"/>
      ${imported ? `<path d="${arrayPlate}" fill="none" stroke="#83d7ed" stroke-width="1.2" stroke-dasharray="5 3" opacity=".8"/>` : ""}
      ${phasedArrayGrid(imported, unitActive)}
      <path d="M265 44a62 24 -8 0 1 68-8M279 26a86 30 -8 0 1 42-5" fill="none" stroke="#f1ba62" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>
      ${selection}
      ${patternActive ? radiationInset : ""}
    </g>
  `;
}

export const electromagneticDemo: WorkspaceDemo = {
  title: "电磁分析",
  context: "Project · Electromagnetics-01",
  ribbon: ["em-new", "em-import", "em-reflector", "em-solve", "em-results", "em-reset"],
  tree: [
    { label: "Project 01", detail: "电磁项目 · 界面示意", icon: "em-project" },
    { label: "模型导入", detail: "导入数据 · 耦合变形模型", icon: "em-imported" },
    { label: "天线模型", detail: "相控阵 · 阵列参数提取", icon: "em-reflector" },
    { label: "阵列单元配置", detail: "单元方向图 · 阵列预设幅相", icon: "em-feed" },
    { label: "求解器设置", detail: "求解设置 · 参数入口", icon: "em-solver-settings" },
    { label: "辐射方向图", detail: "后处理 · 主瓣与旁瓣示意", icon: "em-radiation-pattern" },
  ],
  initialTool: "em-reflector",
  initialObject: 2,
  scene: renderElectromagneticScene("em-reflector"),
};

export const electromagneticScenes = electromagneticDemo.tree.map(({ icon }) =>
  renderElectromagneticScene(icon),
);
