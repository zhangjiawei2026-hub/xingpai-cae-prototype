import marks from "./marks.json";
import { pen, portBox } from "./optArt";
import type { ReviewIcon } from "./types";

type Product = [string, string, (keyof typeof marks)?];
const legacy = {
  abaqus: ["Abaqus", "AB", "catia"],
  adams: ["Adams", "Ad", "hexagon"],
  amesim: ["AMESim", "AM", "nx"],
  ansys: ["Workbench", "WB", "ansys"],
  catia: ["CATIA", "CA", "catia"],
  cfx: ["CFX", "CFX", "ansys"],
  codeV: ["CODE V", "CV", "codeV"],
  excel: ["Excel", "X", "excel"],
  fluent: ["Fluent", "FL", "ansys"],
  hyperworks: ["HyperWorks", "HW", "hw2"],
  matlab: ["MATLAB", "M", "matlab"],
  nastran: ["Nastran", "NA"],
  op2: ["OP2", "OP2"],
  proe: ["Pro/E", "PE", "ptc"],
  python: ["Python", "Py", "python"],
  recurDyn: ["RecurDyn", "RD"],
  sigFit: ["SIGFit", "SF"],
  sipesc: ["SiPESC", "Si"],
  solidWorks: ["SolidWorks", "SW", "catia"],
  nx: ["UG/NX", "NX", "nx"],
  virtualLab: ["Virtual.Lab", "VL", "nx"],
} satisfies Record<string, Product>;
const groups: [string, Product[]][] = [
  [
    "工具树",
    [
      ["Simulink", "SL"],
      ["Approximation", "Ap"],
      ["CmdApplication", ">_"],
      ["JavaScript", "JS"],
      ["Launch", "GO"],
      ["SshRemoteApplication", "SSH"],
      ["MCPLUSPLUS", "C++"],
      ["Multiple", "MP"],
    ],
  ],
  [
    "设计、网格及仿真",
    [
      ["ICEM CFD", "IC", "ansys"],
      ["HyperMesh", "HM", "hw2"],
      ["STAR-CCM+", "S+", "nx"],
      ["CONVERGE", "CO", "converge"],
      ["AICFD", "AI"],
      ["CAESES", "CS", "caeses"],
      ["SYSWELD", "SY"],
      ["DEFORM", "DF", "deform"],
      ["COMSOL Multiphysics", "CM", "comsol"],
      ["FDS", "FD"],
      ["ANSA", "AN"],
      ["LS-DYNA", "DY", "ansys"],
    ],
  ],
  [
    "后处理及数据分析",
    [
      ["Tecplot 360", "360", "tech"],
      ["Tecplot Focus", "TF", "tech"],
      ["EnSight", "ES", "ansys"],
      ["Smokeview", "SV"],
      ["ParaView", "PV", "paraview"],
      ["HyperView", "HV", "hw2"],
      ["HyperGraph", "HG", "hw2"],
      ["CFD-Post", "CP", "ansys"],
      ["META", "ME"],
      ["LS-PrePost", "PP", "ansys"],
      ["FieldView", "FV"],
      ["OriginPro", "OP", "origin"],
      ["Abaqus/Viewer", "AV", "catia"],
      ["Gnuplot", "GP"],
    ],
  ],
  [
    "CAD 及前处理",
    [
      ["Creo Parametric", "CR", "ptc"],
      ["Solid Edge", "SE", "nx"],
      ["Autodesk Inventor", "I", "autodesk"],
      ["AutoCAD", "A", "autodesk"],
      ["Pointwise", "PW"],
      ["Gmsh", "Gm"],
      ["Patran", "PA", "hexagon"],
    ],
  ],
  [
    "结构、流体及传热",
    [
      ["Ansys Mechanical", "MA", "ansys"],
      ["OptiStruct", "OS", "hw2"],
      ["Radioss", "RA", "hw2"],
      ["Marc", "MC", "hexagon"],
      ["Simcenter FLOEFD", "FE", "nx"],
      ["FLOW-3D", "F3", "flow"],
      ["OpenFOAM", "OF", "openfoam"],
    ],
  ],
  [
    "系统仿真、光学及电磁",
    [
      ["GT-SUITE", "GT", "gt"],
      ["Dymola", "DM", "catia"],
      ["Simcenter 3D", "3D", "nx"],
      ["Zemax OpticStudio", "ZO", "ansys"],
      ["HFSS", "HF", "ansys"],
      ["CST Studio Suite", "ST", "catia"],
    ],
  ],
];

const { path, rect, fillPath, blue, teal, amber, paper } = pen;
const toolMarks: Record<string, string> = {
  SL:
    path("M7 15h4m9 0h4M22 16v5H9v-4", blue) +
    fillPath("M11 9L21 15 11 20Z", "#ee8426"),
  Ap:
    path("M8 20Q15 1 23 18", teal, 2) +
    pen.dot(11, 13, 1.6, amber) +
    pen.dot(17, 11, 1.6, amber) +
    pen.dot(21, 17, 1.6, amber),
  ">_":
    rect(7, 8, 17, 14, "#203b5d", blue) +
    path("M10 11l4 4-4 4m6 0h5", paper, 1.7),
  GO: fillPath("M9 7L23 15 9 23Z", teal) + path("M22 9v12", blue),
  MP: pen.tile(8, 8, "geo", 10, 8) + pen.tile(12, 12, "teal", 10, 8),
};
function product([name, code, key]: Product) {
  const single =
    key &&
    [
      "excel",
      "python",
      "matlab",
      "converge",
      "comsol",
      "caeses",
      "openfoam",
      "paraview",
      "origin",
      "gt",
      "deform",
    ].includes(key);
  const size = single ? 16 : 9;
  const mark = key
    ? `<image x="${15.25 - size / 2}" y="${single ? 6.5 : 5}" width="${size}" height="${size}" href="${marks[key][1]}"/>`
    : "";
  const color =
    code === "A"
      ? "#bc183f"
      : code === "I"
        ? "#b75c00"
        : code === "JS"
          ? "#272412"
          : blue;
  const letters = `<text x="15.25" y="${key ? 23 : 19.5}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="${key ? 10 : 13}" textLength="${code.length === 1 ? 6 : 16}" lengthAdjust="spacingAndGlyphs" fill="${color}">${code}</text>`;
  const detail =
    toolMarks[code] ??
    mark +
      (single
        ? ""
        : (code === "JS" ? rect(7, 6, 17, 17, "#f7df1e", "#dbbd18") : "") +
          letters);
  const meaning = toolMarks[code]
    ? "独立工具图形"
    : ["OP2", "JS", "SSH", "C++"].includes(code)
      ? "工具或格式简写"
      : single
        ? "官网图标"
        : key
          ? "官网标识与产品缩写"
          : "产品简写示意，待核对原标";
  return {
    art: portBox(detail),
    meaning: `${name} · ${meaning}。左右端口表示输入与输出。`,
    markUrl: key ? marks[key][0] : undefined,
  };
}
export function branded(key: keyof typeof legacy) {
  return product(legacy[key]);
}
export const products: ReviewIcon[] = groups.flatMap(([category, items]) =>
  items.map((item) => ({
    id:
      "opt-app-" +
      item[1].replace(">_", "cmd").replaceAll("+", "plus").toLowerCase(),
    group: "计算盒 · " + category,
    label: item[0] + "计算盒",
    source: "图标(1).txt · 第 4 条",
    ...product(item),
  })),
);
