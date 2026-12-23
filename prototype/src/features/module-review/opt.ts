import { brandMark, products } from "./optProducts";
import { additions } from "./optAdditions";
import type { ReviewIcon } from "./types";
import { optApplicationArt, optArt } from "./optArt";

type CommandArt = keyof typeof optArt;
type ApplicationArt = Parameters<typeof optApplicationArt>[0] | "matlab" | "python";
type Row<Art> = [number, Art, string, string];

function sourcedIcon(
  [row, name, label, meaning]: Row<string>,
  group: string,
  art: string,
  priority: boolean,
): ReviewIcon {
  return {
    id: `opt-${row}-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
    label,
    group,
    source: `SiPESC.OPT!B${row}:C${row}`,
    meaning,
    art,
    priority,
  };
}

function commands(group: string, rows: Row<CommandArt>[]): ReviewIcon[] {
  return rows.map((row) => sourcedIcon(row, group, optArt[row[1]], true));
}

const applications: Row<ApplicationArt>[] = [
  [33, "abaqus", "Abaqus计算盒", "计算盒端口内放置三角划分，表示网格分析适配。"],
  [34, "adams", "Adams计算盒", "连杆与两端转动节点表示多体运动适配。"],
  [35, "amesim", "AMESim计算盒", "转折管路与连接点表示系统仿真适配。"],
  [36, "ansys", "Ansys Workbench计算盒", "两个输入节点汇入一个下游节点，表示 Workbench 流程适配。"],
  [37, "catia", "CATIA计算盒", "连贯的曲面片表示 CAD 几何适配。"],
  [38, "cfx", "CFX计算盒", "两条流线在出口相汇，表示流体计算适配。"],
  [39, "codeV", "CODE V计算盒", "两束射线穿过透镜后偏折，表示光学计算适配。"],
  [40, "excel", "Excel计算盒", "高亮的表格单元表示电子表格适配。"],
  [41, "parser", "文件解析计算盒", "从文档伸出的箭头表示提取文件内容。"],
  [42, "fluent", "Fluent计算盒", "同向连续流线表示流体计算适配。"],
  [43, "hyperworks", "HyperWorks计算盒", "方形交叉网格与中心节点表示有限元模型适配。"],
  [44, "local", "本地应用计算盒", "桌面显示器表示本地应用，区别于命令行提示符。"],
  [45, "matlab", "MATLAB计算盒", "起伏曲面表示数值计算与曲面图形适配。"],
  [46, "nastran", "Nastran计算盒", "分层的结构单元表示结构有限元适配。"],
  [47, "op2", "OP2计算盒", "带记录条目的结果文件表示 OP2 文件适配。"],
  [48, "proe", "Pro/E计算盒", "折线截面形成的实体表示 CAD 模型适配。"],
  [49, "python", "Python计算盒", "双蛇图形标识 Python，两侧端口表示脚本的输入与输出。"],
  [50, "pythonFallback", "Python计算盒备用图标", "端口盒中的脚本窗口保留 Python 入口含义。"],
  [51, "recurDyn", "RecurDyn计算盒", "包围关节点的回转箭头表示多体动力学适配。"],
  [52, "sigFit", "SIGFit计算盒", "光路与曲面焦点表示光机模型适配。"],
  [53, "sipesc", "SiPESC计算盒", "等轴测六面体表示 SiPESC 平台计算适配。"],
  [54, "solidWorks", "SolidWorks计算盒", "实体与拉伸方向表示机械 CAD 模型适配。"],
  [55, "thermal", "热分析计算盒", "琥珀色温度计区别于普通有限元适配。"],
  [56, "nx", "UG/NX计算盒", "局部轴与空间方向线表示 CAD 几何适配。"],
  [57, "virtualLab", "Virtual.Lab计算盒", "振动波形表示仿真分析适配。"],
];

// Replace this set when a new visual review is delivered. Caption-only changes do not count.
const revisedArtIds = new Set([
  "opt-33-abaqus", "opt-37-catia", "opt-39-code-v", "opt-54-solid-works", "opt-app-mc",
  "opt-5-data-link", "opt-29-publish", "opt-32-parent-directory",
  "opt-extra-15-最优参数回写", "opt-extra-19-远程提交", "opt-extra-19-获取远程结果",
]);
export const optIcons: ReviewIcon[] = [
  ...commands("计算盒与连接", [
    [3, "removeBox", "移除计算盒", "计算盒窗口右下的减号表示从工作流移除该节点。"],
    [4, "insertBox", "插入计算盒", "两个端口之间的节点与加号表示插入计算盒。"],
    [5, "dataLink", "数据连接", "青色圆柱数据源通过连续箭头连到接收端口。"],
    [6, "sendSignal", "发送信号", "单个源端口向外发出琥珀箭头。台账将此项列为预留资源。"],
    [7, "signalLink", "信号连接", "连接两个端口的琥珀脉冲线表示信号通道。"],
  ]),
  ...commands("工作流与项目", [
    [8, "workflow", "工作流/任务", "三块计算节点和分支连线表示可编排的流程。"],
    [9, "exportWorkflow", "导出工作流视图", "外指箭头从流程图主体伸出，表示导出流程视图。"],
    [10, "lock", "锁定模块位置", "闭合锁梁表示禁止移动模块。"],
    [11, "unlock", "解锁模块位置", "打开的锁梁解除位置锁定。"],
    [12, "lockVertical", "锁定模块垂直位置", "闭锁旁的纵向双箭头标记受限方向。"],
    [13, "unlockVertical", "解锁模块垂直位置", "开锁旁的纵向双箭头标记可恢复移动的方向。"],
    [14, "project", "项目", "文件夹容纳项目文档，表示工作流项目容器。"],
    [15, "validate", "验证工作流", "视图窗口中的对勾表示检查当前流程。"],
  ]),
  ...commands("基础编辑", [
    [16, "copy", "复制", "错位叠放的两张文档表示复制。"],
    [17, "cut", "剪切", "剪刀的双刃与指环表达剪切。"],
    [18, "delete", "删除", "容器与叉号表示删除对象。"],
    [19, "edit", "编辑", "蓝色斜铅笔及底线表示编辑内容。"],
    [20, "paste", "粘贴", "带夹扣的剪贴板与纸页表示粘贴。"],
    [21, "redo", "重做", "向右回转的箭头表示再次执行已撤销的动作。"],
    [22, "undo", "撤销", "向左回转的箭头表示撤回上一步。"],
    [23, "find", "查找", "覆盖在内容上的放大镜表示查找。"],
    [24, "overflow", "功能区更多命令", "按钮边框内的下三角表示展开功能区命令。"],
  ]),
  ...commands("文件操作", [
    [25, "closeAll", "关闭全部模型", "两层错开的模型窗口共享关闭标记。"],
    [26, "closeCurrent", "关闭当前模型", "单个模型窗口的关闭标记限定作用对象。"],
    [27, "new", "新建/生成", "立体对象与加号表示生成新资源。"],
    [28, "open", "打开", "打开的文件夹内露出资源页。"],
    [29, "publish", "发布", "向上越出文件夹的箭头表示发布到外部。"],
    [30, "save", "保存", "磁盘主体表示保存当前内容。"],
    [31, "saveAs", "另存为", "磁盘右下角的笔形角标表示为副本指定新名称。"],
    [32, "parentDirectory", "返回上一级目录", "文件夹内向上折回的箭头标记父目录。"],
  ]),
  ...applications.map((row) => {
    const key = row[1];
    const artwork = key === "matlab" || key === "python"
      ? brandMark(key) : { art: optApplicationArt(key) };
    return { ...sourcedIcon(row, "软件与脚本计算盒", artwork.art, false), ...artwork };
  }),
  ...commands("脚本、数据与结果", [
    [58, "pythonScript", "Python脚本", "文档中的 Py 字样标记脚本编辑入口。"],
    [59, "report", "报告", "带折角、文本和小图表的纸张表示生成报告。"],
    [60, "table", "数据表", "网格与选中单元表示结构化表格数据。"],
    [61, "dataExport", "数据导出", "向右箭头越过窗口右边框指向外部。"],
    [62, "dataImport", "数据导入", "向左箭头穿过窗口右边框指向内部。"],
    [63, "results", "结果", "同一坐标轴上的多色柱表示结果入口。"],
    [64, "chart", "数据图表", "有边框的绘图区域叠加柱列和趋势线。"],
  ]),
  ...commands("系统", [
    [65, "plugin", "插件", "拼图的凸头与凹槽表示扩展组件。"],
    [66, "settings", "设置", "带中心孔的等尺寸齿轮表示系统首选项。"],
  ]),
  ...commands("优化任务", [
    [67, "parallelApproximation", "并行近似模型", "一条分流线进入两个带青色拟合曲线的模型节点。台账将此项列为预留资源。"],
    [68, "estimation", "估计/可靠性分析", "青色样本柱与琥珀色尾部柱示意样本分布和尾部风险。"],
    [69, "experiment", "试验设计/田口方法", "规则矩阵内的选中采样点表示不同的实验组合。"],
    [70, "parallelExperiment", "并行试验设计", "叠放的试验矩阵与错位的橙色采样点表示多组试验并行。台账将此项列为预留资源。"],
    [71, "multidisciplinary", "多学科优化", "多个计算节点汇合到同一协调节点。"],
    [72, "optimizationModel", "优化模型", "模型立体底座上的关系线表示优化模型本体。"],
    [73, "multipleObjective", "多目标优化", "沿权衡曲线分布的多个琥珀点表示多目标解。"],
    [74, "singleObjective", "单目标优化", "目标曲线仅突出一个极值代表点。"],
    [75, "sensitivity", "敏感性分析", "不同长度的水平条表示输入因素影响程度。"],
    [76, "sixSigma", "六西格玛分析", "分布曲线两侧的对称界线表示波动评估。"],
    [77, "surrogate", "代理模型", "原始样本点和青色拟合曲线表示近似模型。"],
  ]),
  ...commands("运行控制", [
    [78, "pause", "暂停", "并排双竖条表示暂停运行。"],
    [79, "restart", "重新运行", "播放三角和循环箭头表示再次运行。"],
    [80, "run", "运行", "琥珀色播放三角表示开始运行。"],
    [81, "stop", "停止", "琥珀实心方形表示停止当前运行。"],
  ]),
  ...additions,
  ...products,
].map((icon) => revisedArtIds.has(icon.id) ? { ...icon, revised: true } : icon);
