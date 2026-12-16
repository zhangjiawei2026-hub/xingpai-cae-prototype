import type { ReviewIcon, WorkspaceDemo } from "./types";

const shadow = '<ellipse class="shadow" cx="16" cy="27.4" rx="11.3" ry="2.5"/>';
const blue = "#346fce";
const navy = "#1d4796";
const amber = "#f28a12";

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

const reflector = `
  <ellipse class="shadow" cx="19" cy="24.5" rx="9" ry="1.8"/>
  <path class="edge" fill="url(#geoRight)" d="M5 9c1.8 10 8.4 15.7 16.7 15.2 3.4-.2 5.8-2.1 6.5-4.9l-1.7-3.4L7.4 7.3z"/>
  <path class="edge" fill="url(#geoTop)" d="M5 9c4.5-2.8 11-1.6 16 1.2 4.6 2.6 7.2 6.2 7.2 9.1-4.3 2.8-10.4 1.8-15.6-.9C8 16 5.2 12.5 5 9Z"/>
  <path class="highlight" d="M6.8 10c4.2-2.2 9.6-1 13.7 1.3"/>
  <path d="M7 11.4c4 .2 9 1.8 12.7 4.6m-10.4.2c3-.1 5.9.9 8.1 2.5" fill="none" stroke="#5989c6" stroke-width=".75"/>
  <path class="line" d="m16.4 17.8 4.8-10.5"/>
  <circle cx="21.3" cy="7" r="2.3" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>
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
    id: "em-new", label: "New", labelZh: "新建项目", group: tabs.ribbon, source: "电磁!B5:B7",
    meaning: "新建电磁项目。项目文档叠加新建角标。",
    art: `${shadow}${document}
      <circle cx="23" cy="22" r="5.9" fill="url(#geoRight)" stroke="${navy}" stroke-width=".85"/>
      <path d="M20 22h6m-3-3v6" fill="none" stroke="#fff" stroke-width="1.45" stroke-linecap="round"/>`,
  },
  {
    id: "em-import", label: "Import", labelZh: "导入", group: tabs.ribbon, source: "电磁!C5:C7",
    meaning: "导入电磁模型文件。箭头朝向波形文档。",
    art: `${shadow}${document}${wave("M8.5 18.9q2.4-3.3 4.8 0t4.8 0")}
      <path d="M29 21h-7v-3.2l-5 5 5 4.9v-3.2h7z" fill="url(#accLeft)" stroke="#b2600a" stroke-width=".85"/>`,
  },
  {
    id: "em-reflector", label: "Reflector", labelZh: "反射面", group: tabs.ribbon, source: "电磁!D5:D7、F10:F12", priority: true,
    meaning: "反射面。凹形曲面和馈源参考点复用于 Ribbon 与模型树。",
    art: reflector,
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
    id: "em-results", label: "Results", labelZh: "结果", group: tabs.ribbon, source: "电磁!G5:G7",
    meaning: "进入结果。折线和右上出口箭头对应原 Ribbon 图标。",
    art: `${graph}${wave("M8 22l5-5 4 1.5 7-8")}
      <path d="m19.5 10.4 5.2-.6-.3 5.4" fill="none" stroke="${blue}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="17" cy="18.5" r="1.7" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  },
  {
    id: "em-reset", label: "Reset", labelZh: "恢复默认", group: tabs.ribbon, source: "电磁!H5:H7",
    meaning: "恢复预设。回转箭头围绕设置滑块。",
    art: `
      <path d="M8.3 10.1a11 11 0 1 1-1 13" fill="none" stroke="${blue}" stroke-width="2.8" stroke-linecap="round"/>
      <path d="m6.2 7.2.1 7.3 6.9-1.8z" fill="url(#geoLeft)" stroke="${navy}" stroke-width=".7"/>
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
    id: "em-settings", label: "Project Settings", labelZh: "项目设置", group: tabs.model, source: "电磁!C10:C12",
    meaning: "项目级设置。文件夹上的滑块表示参数配置。",
    art: `${shadow}${folder}
      <path class="line" d="M9 18h13m-13 4h13"/>
      <circle cx="13" cy="18" r="1.65" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>
      <circle cx="19" cy="22" r="1.65" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>`,
  },
  {
    id: "em-imported", label: "Model Import", labelZh: "模型导入", group: tabs.model, source: "电磁!D10:D12",
    meaning: "导入模型的数据节点。保留导入文档和波形，叠加几何模型标记。",
    art: `${shadow}${document}${wave("M8.5 18.9q2.4-3.3 4.8 0t4.8 0")}
      <path class="edge" d="m18 21 5-2.5 5 2.5v4.6l-5 2.5-5-2.5z" fill="url(#geoRight)"/>
      <path class="edge" d="m18 21 5-2.5 5 2.5-5 2.5z" fill="url(#geoTop)"/>
      <path class="edge" d="M23 23.5v4.6" fill="none"/>`,
  },
  {
    id: "em-deformed-nodes", label: "Deformed Nodes", labelZh: "变形节点", group: tabs.model, source: "电磁!E10:E12",
    meaning: "变形节点。虚线表示原始节点位置，曲面网格和位移端点表示变形后位置。",
    art: `
      <path d="M4 22 15 16 28 22 15 29Z" fill="none" stroke="#8298b1" stroke-width="1.05" stroke-dasharray="2.2 1.8"/>
      <path class="edge" d="M4 18Q12 14 15 8Q23 12 28 18L15 24Z" fill="url(#geoTop)"/>
      <path d="M4 18Q16 17 28 18M9.5 21Q17 16 21 12M15 24Q21 21 24 15M10 14Q14 17 21.5 21" fill="none" stroke="#4976b6" stroke-width=".8"/>
      <path class="accent" d="M15.1 15.8V8.2m-2.1 4.5 2.1-3.2 2.2 3.2"/>
      <circle cx="15.2" cy="8.2" r="2.15" fill="url(#accTop)" stroke="#b2600a" stroke-width=".75"/>
      <circle cx="9.5" cy="21" r="1.2" fill="#e6f0ff" stroke="${navy}" stroke-width=".65"/>
      <circle cx="21.5" cy="21" r="1.2" fill="#e6f0ff" stroke="${navy}" stroke-width=".65"/>`,
  },
  {
    id: "em-feed", label: "Feed Source", labelZh: "馈源", group: tabs.model, source: "电磁!E5、E7、G10:G12",
    meaning: "馈源。带底座的馈口和传播波纹。E5 原图与模型树 G10 相同，E6 的命令名称待确认。",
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
    id: "em-post-process", label: "Post-process", labelZh: "后处理", group: tabs.results, source: "电磁!B15:B17",
    meaning: "后处理结果容器。叠放的图表表示一组结果。",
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
    id: "em-gain", label: "Gain", labelZh: "增益", group: tabs.results, source: "电磁!D15:D17", priority: true,
    meaning: "增益。主方向的单峰曲线和纵向标尺共同表示响应幅值。",
    art: `${graph}
      <path d="M7 23c4.2 0 4.5-12 9.2-12 5 0 5.7 12 9.3 12z" fill="url(#geoTop)" stroke="${navy}" stroke-width="1.15"/>
      <path class="accent" d="M16.2 11H24m0 1.9v8.7m-1.8-1.5 1.8 1.8 1.8-1.8m-3.6-5.2 1.8-1.9 1.8 1.9"/>
      <circle cx="16.2" cy="11" r="1.6" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  },
  {
    id: "em-side-lobe", label: "Side Lobe Level", labelZh: "旁瓣电平", group: tabs.results, source: "电磁!E15:E17", priority: true,
    meaning: "旁瓣电平。主瓣为蓝色，旁侧峰值以琥珀标记和参考线指出。",
    art: `${graph}
      ${wave("M7 23c2.5 0 2.2-4.8 4.5-4.8s2.5 4.8 4.4 4.8c1.4 0 2.3-13 5-13 2.6 0 3.4 13 5.2 13")}
      <path d="M6 18.2h5.5" fill="none" stroke="#b2600a" stroke-width="1" stroke-dasharray="1.5 1"/>
      <circle cx="11.5" cy="18.2" r="2" fill="url(#accTop)" stroke="#b2600a" stroke-width=".85"/>`,
  },
  {
    id: "em-beamwidth", label: "Half-power Beamwidth", labelZh: "半功率波束宽度", group: tabs.results, source: "电磁!F15:F17", priority: true,
    meaning: "半功率波束宽度。两条射线标出主瓣半功率点之间的夹角。",
    art: `${polar}
      <path class="edge" d="M6 16C14 14 17 7 22 7.5c7 .5 7 16.5 0 17C17 25 14 18 6 16Z" fill="url(#geoTop)"/>
      <path class="accent" d="m6 16 17.1-6.8M6 16l17.1 6.8M15 12.4a9.7 9.7 0 0 1 0 7.2"/>
      <circle cx="23.1" cy="9.2" r="1.3" fill="${amber}"/>
      <circle cx="23.1" cy="22.8" r="1.3" fill="${amber}"/>`,
  },
];

const sceneDish = "M188 78C224 61 271 58 312 81c51 29 78 74 62 105-11 21-43 28-81 14-51-19-95-65-105-122Z";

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
  const selectedOutlines: Record<string, string> = {
    "em-project": '<path d="M166 100V52h47m167 0h33v48m0 122v53h-42m-158 0h-47v-53" fill="none" stroke="#83d7ed" stroke-width="1.45" stroke-dasharray="5 4"/>',
    "em-reflector": `<path d="${sceneDish}" fill="none" stroke="#f1ba62" stroke-width="2.15"/>`,
    "em-feed": '<ellipse cx="349" cy="95" rx="25" ry="23" fill="none" stroke="#f1ba62" stroke-width="1.7" stroke-dasharray="4 3"/>',
  };
  const selection = selectedOutlines[icon] ?? "";
  return `
    <defs>
      <linearGradient id="em-scene-dish" x1="0" x2="1" y1="0" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#b7d6f8"/><stop offset=".45" stop-color="#668ab1"/><stop offset="1" stop-color="#285277"/>
      </linearGradient>
      <linearGradient id="em-scene-mast" x1="0" x2="1">
        <stop stop-color="#8faccc"/><stop offset="1" stop-color="#3e5e7e"/>
      </linearGradient>
      <clipPath id="em-scene-surface">
        <path d="${sceneDish}"/>
      </clipPath>
    </defs>
    <g transform="translate(${patternActive ? -12 : 39} 8)">
      <ellipse cx="301" cy="251" rx="113" ry="17" fill="#0a1424" opacity=".4"/>
      <path d="m236 241 65-22 61 22-62 25z" fill="#28435b" stroke="#54718c" stroke-width="1.15"/>
      <path d="m236 241 64 25 62-25v9l-62 25-64-25z" fill="#21374d" stroke="#54718c" stroke-width="1.1"/>
      <path d="m251 241 50-16 46 16-47 18z" fill="#466680" opacity=".68"/>
      <path d="m286 236 5-45 20-7 1 49-13 8z" fill="url(#em-scene-mast)" stroke="#a9c1d8" stroke-width="1"/>
      <path d="M188 78c-15 31 9 88 61 126 39 29 94 38 121 4 4-6 5-13 4-22-13 18-42 19-80 6C241 174 205 127 188 78Z" fill="#335879" stroke="#6d96bf" stroke-width="1.35"/>
      <path d="${sceneDish}" fill="url(#em-scene-dish)" stroke="#aac8ea" stroke-width="1.7"/>
      <g clip-path="url(#em-scene-surface)" fill="none" stroke="${imported ? "#83d7ed" : "#d6e8fa"}" stroke-width="${imported ? 1.4 : .95}" opacity="${imported ? .85 : .54}">
        <path d="M185 80c70 22 133 66 189 106M199 68c63 18 134 59 183 110M223 63c58 14 117 52 158 98M247 62c54 12 94 33 124 74"/>
        <path d="M187 96c65 25 134 82 178 99M196 120c59 24 107 63 153 84M220 158c42 19 67 38 96 48"/>
        <path d="M197 66c-2 30 11 65 39 86m-15-87c-2 24 17 67 43 87m-20-90c-2 25 17 80 48 104m-19-103c0 25 18 84 56 117m-20-107c1 30 19 90 53 119m-18-95c4 32 21 63 34 76"/>
      </g>
      <path d="M189 78c13 48 50 99 102 120" fill="none" stroke="#79c9ee" stroke-width="2.15"/>
      <path d="M267 152 338 98m-21 71 21-71" fill="none" stroke="#b8d2ed" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="m331 101 17-17 15 12-18 15z" fill="#f1ba62" stroke="#ffe0a6" stroke-width="1.6"/>
      <path d="m348 84 8-4 12 10-5 6z" fill="#ffdfaa" stroke="#e1a957" stroke-width="1.1"/>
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
    { label: "Model Import", detail: "导入数据 · 反射面模型", icon: "em-imported" },
    { label: "Reflector", detail: "反射面 · 凹形曲面", icon: "em-reflector" },
    { label: "Feed Source", detail: "馈源 · 反射面焦区示意", icon: "em-feed" },
    { label: "Solver Settings", detail: "求解设置 · 参数入口", icon: "em-solver-settings" },
    { label: "Radiation Pattern", detail: "后处理 · 主瓣与旁瓣示意", icon: "em-radiation-pattern" },
  ],
  initialTool: "em-reflector",
  initialObject: 2,
  scene: renderElectromagneticScene("em-reflector"),
};

export const electromagneticScenes = electromagneticDemo.tree.map(({ icon }) =>
  renderElectromagneticScene(icon),
);
