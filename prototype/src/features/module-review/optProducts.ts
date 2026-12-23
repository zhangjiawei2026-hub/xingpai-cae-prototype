import marks from "./marks.json";
import { pen, portBox } from "./optArt";
import type { ReviewIcon } from "./types";

// Reviewed commercial software logos and transparent PNG marks embedded inside portBox.
export type Brand =
  | "abaqus" | "adams" | "amesim" | "ansys" | "catia" | "cfx" | "codeV"
  | "excel" | "fluent" | "hyperworks" | "matlab" | "simulink" | "nastran"
  | "patran" | "proe" | "python" | "recurDyn" | "sigFit" | "sipesc"
  | "solidWorks" | "thermal" | "nx" | "virtualLab"
  | "converge" | "caeses" | "comsol" | "openfoam" | "paraview" | "origin" | "flow" | "gt";
export function brandMark(key: Brand) {
  const [markUrl, data] = marks[key];
  return { art: portBox(`<image x="7.25" y="6.5" width="16" height="16" preserveAspectRatio="xMidYMid meet" href="${data}"/>`), markUrl };
}
const { path: line, face, rect, dot, fillPath, blue, teal, amber, paper } = pen;
const slab = (d: string) => face(d, "geo", "Left");
const patch = (d: string) => face(d, "teal", "Left");
const hot = (d: string) => face(d, "acc", "Left");
const axis = line("M8 8v13h15", blue, 1.25);
const pane = rect(7.5, 8, 15.5, 12.5, "url(#geoTop)", blue, 1);
const codeBrackets = line("M11 10l-4 5 4 5m9-10 4 5-4 5", teal, 2);
type Art = Pick<ReviewIcon, "art" | "markUrl">;
type Product = [id: string, name: string, meaning: string, icon: Art];
const symbol = (detail: string): Art => ({ art: portBox(detail) });
// IDs are retained for selection and SVG filenames; only the label names the software.
const groups: [string, Product[]][] = [
  ["工具树", [
    ["sl", "Simulink", "Simulink 商软透明标识", brandMark("simulink")],
    ["ap", "Approximation", "曲线拟合离散样本", symbol(line("M8 20Q15 1 23 18", teal, 2) + dot(10, 14, 1.5, amber) + dot(17, 10, 1.5, amber) + dot(22, 17, 1.5, amber))],
    ["cmd", "CmdApplication", "终端提示符", symbol(rect(7, 8, 17, 14, "#203b5d", blue) + line("M10 11l4 4-4 4m6 0h5", paper, 1.7))],
    ["js", "JavaScript", "代码括号中的脚本活动点", symbol(codeBrackets + dot(15.5, 15, 2.4, amber))],
    ["go", "Launch", "启动三角", symbol(patch("M10 7l12 8-12 8z"))],
    ["ssh", "SshRemoteApplication", "连接两端的远程终端", symbol(line("M11 13v5h8", teal, 2) + slab("M7 7h9v6H7z") + patch("M15 16h9v6h-9z"))],
    ["cplusplus", "MCPLUSPLUS", "代码封装成组件", symbol(slab("M8 10l7-3 8 3v9l-8 3-7-3z") + line("m12 12-2 3 2 3m7-6 2 3-2 3", paper, 1.65))],
    ["mp", "Multiple", "叠放的任务卡片", symbol(pen.tile(8, 8, "geo", 10, 8) + pen.tile(12, 12, "teal", 10, 8))],
  ]],
  ["设计、网格及仿真", [
    ["ic", "ICEM CFD", "弯管上的结构网格", symbol(patch("M8 8h7v5q0 3 7 3v6Q8 22 8 14z") + line("M8 12h7m-5 6 5-4m2 7 2-5", paper, 1.2))],
    ["hm", "HyperMesh", "铺满曲面的三角单元", symbol(slab("M8 9l12-2 3 12-13 3z") + line("M8 9l7 5 5-7m-10 15 5-8 8 5", blue, 1.2))],
    ["splus", "STAR-CCM+", "流线绕过圆柱截面", symbol(line("M7 12q4 0 6-3t10 0M7 17q4 0 6 3t10 0", teal, 1.7) + dot(15, 14.5, 3.3, blue))],
    ["co", "CONVERGE", "流线图形", brandMark("converge")],
    ["ai", "AICFD", "气流绕过翼型", symbol(line("M8 12q6-7 15-2M8 19q7 3 15-2", teal, 1.6) + slab("M9 15q2-6 14-2l-12 4q-2 0-2-2z"))],
    ["cs", "CAESES", "曲面图形", brandMark("caeses")],
    ["sy", "SYSWELD", "焊枪与两板之间的焊点", symbol(slab("M16 8l3-2 3 3-6 6-2-2z") + line("M8 20h5m5 0h5", blue, 2.6) + dot(15.5, 18, 2.2, amber))],
    ["df", "DEFORM", "压头与成形坯料", symbol(slab("M10 7h11v4l-3 3h-5l-3-3z") + hot("M8 21l3-5h9l3 5z"))],
    ["cm", "COMSOL Multiphysics", "多物理场产品图形", brandMark("comsol")],
    ["fd", "FDS", "火焰轮廓表示火灾模拟", symbol(hot("M16 6q1 5 5 8c4 7-4 10-9 7-5-3-2-8 0-10q0 3 2 3z") + fillPath("M16 14q6 7 0 7-4-1 0-7z", "#fff3d9"))],
    ["an", "ANSA", "边界上的网格控制点", symbol(line("M8 20l3-11 12 3-6 8zM11 9l6 11", blue) + dot(8, 20, 2, teal) + dot(11, 9, 2, teal) + dot(23, 12, 2, amber) + dot(17, 20, 2, teal))],
    ["dy", "LS-DYNA", "撞击块接近折皱的板", symbol(slab("M8 11h7v8H8z") + line("M17 15h3m2-7-3 4 4 4-3 5", amber, 1.8))],
  ]],
  ["后处理及数据分析", [
    ["360", "Tecplot 360", "闭合等值线中的场峰", symbol(patch("M8 17q-1-6 6-9t9 4q2 7-6 9t-9-4z") + line("M12 16q-1-4 4-5t3 5q-4 4-7 0z", paper, 1.4))],
    ["tf", "Tecplot Focus", "二维坐标中的采样曲线", symbol(axis + line("M10 17l4-5 4 3 5-6", teal, 1.6) + dot(18, 15, 2, amber))],
    ["es", "EnSight", "实体中的剖切平面", symbol(slab("M10 10l6-3 6 3v10l-6 3-6-3z") + patch("M7 15l9-4 8 3-9 4z"))],
    ["sv", "Smokeview", "上升的烟羽", symbol(patch("M10 21q5-3 2-6c-5-5 2-10 7-8-6 3 2 5 1 9q0 3-5 5z"))],
    ["pv", "ParaView", "三条彩色斜带", brandMark("paraview")],
    ["hv", "HyperView", "视窗中的变形梁", symbol(pane + patch("M9 12q6 6 12 0v4q-6 6-12 0z"))],
    ["hg", "HyperGraph", "两条对照的历程曲线", symbol(axis + line("M10 17l4-6 4 5 5-8", teal, 1.5) + line("M10 19l4-3 4 3 5-4", amber, 1.5))],
    ["cp", "CFD-Post", "切面上的速度矢量", symbol(slab("M7 19l4-11 13 2-4 11z") + line("m11 16 7-3m-2-2 3 2-2 3", teal, 1.8))],
    ["me", "META", "组合视窗并列显示图表与模型", symbol(pane + line("M16 9v10", blue) + line("M9 17l3-5 2 2", teal) + dot(20, 15, 2.1, amber))],
    ["pp", "LS-PrePost", "轮廓对比成形前后的板", symbol(line("M8 9h15", blue, 2) + patch("M8 13q7 7 15 0v4q-8 8-15 0z"))],
    ["fv", "FieldView", "观察场分布的眼形轮廓", symbol(patch("M7 15q8-12 17 0-9 12-17 0z") + dot(15.5, 15, 3, blue) + dot(16.3, 14.2, 1, paper))],
    ["op", "OriginPro", "曲线与数据网格", brandMark("origin")],
    ["av", "Abaqus/Viewer", "位移前后的网格轮廓", symbol(line("M8 9h14v8H8z", blue) + patch("M8 13q7 5 14 0v6q-7 5-14 0z") + line("M15 16v5", teal))],
    ["gp", "Gnuplot", "坐标轴上的周期曲线", symbol(axis + line("M9 16q3-14 7-2t7-2", teal, 1.9))],
  ]],
  ["CAD 及前处理", [
    ["cr", "Creo Parametric", "尺寸控制的轮廓", symbol(slab("M9 8h10v5h4v4H9z") + line("M9 21h13m-13-2v4m13-4v4", teal, 1.5))],
    ["se", "Solid Edge", "折弯的钣金边", symbol(slab("M8 8l8 3v6l7-3v4l-8 4-7-3z") + line("M9 10l5 2v8", paper, 1.2))],
    ["i", "Autodesk Inventor", "带中心轴孔的齿轮", symbol(hot("M13 7h5l1 3 3 1 1 4-2 2v3l-4 2-2-2-3 1-3-3 1-3-2-2 2-4 3 1z") + dot(15.5, 14.5, 2.5, paper))],
    ["a", "AutoCAD", "绘图角尺", symbol(slab("M8 21l14-14v14z") + fillPath("M14 18l5-5v5z", paper))],
    ["pw", "Pointwise", "曲线两端的网格控制点", symbol(line("M8 20Q10 8 23 9", blue, 2.1) + dot(9, 17, 2, teal) + dot(14, 11, 2, teal) + dot(22, 9, 2, amber))],
    ["gm", "Gmsh", "三维四面体网格", symbol(patch("M8 18l7-11 8 11-8 4z") + line("M15 7l1 10-8 1m8-1 7 1m-7-1-1 5", blue, 1.15))],
    ["pa", "Patran", "Patran 商软透明标识", brandMark("patran")],
  ]],
  ["结构、流体及传热", [
    ["ma", "Ansys Mechanical", "载荷下的悬臂梁", symbol(line("M9 8v13", blue, 2.4) + patch("M10 11q8 0 13 6v4q-5-6-13-6z"))],
    ["os", "OptiStruct", "去除材料后的轻量化支架", symbol(patch("M8 21V8h5q0 7 10 8v5z") + dot(11, 11, 1.4, paper) + dot(19.5, 18.5, 1.4, paper))],
    ["ra", "Radioss", "对撞间隙中的冲击脉冲", symbol(slab("M7 10l5 2v6l-5 2z") + slab("M24 10l-5 2v6l5 2z") + line("M16 8l-2 6 3 2-2 6", amber, 1.8))],
    ["mc", "Marc", "原始直杆与非线性屈曲后的杆形", symbol(line("M11 8v13", blue, 1.3) + hot("M11 8h4q10 6 0 13h-4q9-7 0-13z") + line("M8 7.5h9M8 21.5h9", blue, 1.8))],
    ["fe", "Simcenter FLOEFD", "气流经过散热鳍片", symbol(slab("M9 21V11h2v7h3V9h2v9h3v-7h2v10z") + line("M8 8q4-2 8-1t7-1", teal, 1.5))],
    ["f3", "FLOW-3D", "双色波面", brandMark("flow")],
    ["of", "OpenFOAM", "倒三角图形", brandMark("openfoam")],
  ]],
  ["系统仿真、光学及电磁", [
    ["gt", "GT-SUITE", "嵌套方块图形", brandMark("gt")],
    ["dm", "Dymola", "弹簧连接系统的质量块", symbol(line("M9 8h13m-7 0v2l3 1-6 2 6 2-3 2v1", blue, 1.45) + patch("M11 18h9v4h-9z"))],
    ["3d", "Simcenter 3D", "沿三个方向展开的仿真面", symbol(slab("M15 7l7 4-7 4-7-4z") + patch("M8 13l6 4v6l-6-4z") + hot("M17 17l6-4v6l-6 4z"))],
    ["zo", "Zemax OpticStudio", "平行光经过透镜汇聚", symbol(line("M7 10h7l9 5-9 5H7", amber, 1.4) + patch("M14 7q6 8 0 16-4-8 0-16z"))],
    ["hf", "HFSS", "天线辐射的同心波前", symbol(line("M9 21l4-6m-5-4q6 0 8 6m-7-10q10 0 13 11", teal, 1.8) + dot(9, 21, 1.8, blue))],
    ["st", "CST Studio Suite", "波导截面中的驻波", symbol(pane + line("M9 15q2-8 5 0t5 0 3 0", teal, 1.6))],
  ]],
];
export const products: ReviewIcon[] = groups.flatMap(([category, items]) =>
  items.map(([id, name, description, icon]) => ({
    id: `opt-app-${id}`, group: `计算盒 · ${category}`, label: `${name}计算盒`,
    source: "图标(1).txt · 第 4 条", ...icon,
    meaning: `${name} · ${description}（${icon.markUrl ? "官网图形" : "功能示意"}）。左右端口表示输入与输出。`,
  })),
);
