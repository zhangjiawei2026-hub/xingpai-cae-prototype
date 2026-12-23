import { brandMark, products, type Brand } from "./optProducts";
import { additions } from "./optAdditions";
import type { ReviewIcon } from "./types";
import { optApplicationArt, optArt } from "./optArt";

type CommandArt = keyof typeof optArt;
type LocalAppArt = Parameters<typeof optApplicationArt>[0];
type ApplicationArt = LocalAppArt | Brand;
type Row<Art> = [number, Art, string, string];

const localApplicationKeys = new Set<string>(["parser", "local", "op2", "pythonFallback"]);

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
  [33, "abaqus", "Abaqus计算盒", "计算盒内嵌入 Abaqus 透明标识，左右端口表示输入与输出。"],
  [34, "adams", "Adams计算盒", "计算盒内嵌入 Adams 透明标识，左右端口表示输入与输出。"],
  [35, "amesim", "AMESim计算盒", "计算盒内嵌入 AMESim 透明标识，左右端口表示输入与输出。"],
  [36, "ansys", "Ansys Workbench计算盒", "计算盒内嵌入 Ansys Workbench 透明标识，左右端口表示输入与输出。"],
  [37, "catia", "CATIA计算盒", "计算盒内嵌入 CATIA 透明标识，左右端口表示输入与输出。"],
  [38, "cfx", "CFX计算盒", "计算盒内嵌入 CFX 透明标识，左右端口表示输入与输出。"],
  [39, "codeV", "CODE V计算盒", "计算盒内嵌入 CODE V 透明标识，左右端口表示输入与输出。"],
  [40, "excel", "Excel计算盒", "计算盒内嵌入 Excel 透明标识，左右端口表示输入与输出。"],
  [41, "parser", "文件解析计算盒", "从文档伸出的箭头表示提取文件内容。"],
  [42, "fluent", "Fluent计算盒", "计算盒内嵌入 Fluent 透明标识，左右端口表示输入与输出。"],
  [43, "hyperworks", "HyperWorks计算盒", "计算盒内嵌入 HyperWorks 透明标识，左右端口表示输入与输出。"],
  [44, "local", "本地应用计算盒", "桌面显示器表示本地应用，区别于命令行提示符。"],
  [45, "matlab", "MATLAB计算盒", "计算盒内嵌入 MATLAB 透明标识，左右端口表示输入与输出。"],
  [46, "nastran", "Nastran计算盒", "计算盒内嵌入 Nastran 透明标识，左右端口表示输入与输出。"],
  [47, "op2", "OP2计算盒", "带记录条目的结果文件表示 OP2 文件适配。"],
  [48, "proe", "Pro/E计算盒", "计算盒内嵌入 Pro/E 透明标识，左右端口表示输入与输出。"],
  [49, "python", "Python计算盒", "计算盒内嵌入 Python 透明标识，左右端口表示脚本输入与输出。"],
  [50, "pythonFallback", "Python计算盒备用图标", "端口盒中的脚本窗口保留 Python 入口含义。"],
  [51, "recurDyn", "RecurDyn计算盒", "计算盒内嵌入 RecurDyn 透明标识，左右端口表示输入与输出。"],
  [52, "sigFit", "SIGFit计算盒", "计算盒内嵌入 SIGFit 透明标识，左右端口表示输入与输出。"],
  [53, "sipesc", "SiPESC计算盒", "计算盒内嵌入 SiPESC 透明标识，左右端口表示输入与输出。"],
  [54, "solidWorks", "SolidWorks计算盒", "计算盒内嵌入 SolidWorks 透明标识，左右端口表示输入与输出。"],
  [55, "thermal", "热分析计算盒", "计算盒内嵌入热分析标识，左右端口表示输入与输出。"],
  [56, "nx", "UG/NX计算盒", "计算盒内嵌入 UG/NX 透明标识，左右端口表示输入与输出。"],
  [57, "virtualLab", "Virtual.Lab计算盒", "计算盒内嵌入 Virtual.Lab 透明标识，左右端口表示输入与输出。"],
];

// Replace this set when a new visual review is delivered. Caption-only changes do not count.
const revisedArtIds = new Set([
  "opt-33-abaqus", "opt-34-adams", "opt-35-amesim", "opt-36-ansys", "opt-37-catia",
  "opt-38-cfx", "opt-39-code-v", "opt-40-excel", "opt-41-parser", "opt-42-fluent",
  "opt-43-hyperworks", "opt-45-matlab", "opt-46-nastran", "opt-48-proe", "opt-49-python",
  "opt-51-recur-dyn", "opt-52-sig-fit", "opt-53-sipesc", "opt-54-solid-works",
  "opt-55-thermal", "opt-56-nx", "opt-57-virtual-lab", "opt-app-sl", "opt-app-pa",
  "opt-5-data-link", "opt-12-lock-vertical", "opt-13-unlock-vertical",
  "opt-61-data-export", "opt-62-data-import", "opt-79-restart",
  "opt-extra-9-中英文切换", "opt-extra-10-变量映射", "opt-extra-11-循环迭代",
  "opt-extra-12-变量上下限", "opt-extra-14-运行中", "opt-extra-15-学科耦合",
  "opt-extra-15-方案对比", "opt-extra-15-失败重试", "opt-extra-17-自适应边界",
  "opt-extra-19-单步执行", "opt-extra-20-复算验证", "opt-extra-23-多图联动",
  "opt-extra-23-切换坐标轴", "opt-extra-24-结果变量切换", "opt-extra-25-双窗口视角同步",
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
    const artwork = localApplicationKeys.has(key)
      ? { art: optApplicationArt(key as LocalAppArt) }
      : brandMark(key as Brand);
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
