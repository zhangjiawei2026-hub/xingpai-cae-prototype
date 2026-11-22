import type { CAEIconBadge, CAEIconName } from "../../components/CAEIcon";
import type { Command, Module } from "../../types/domain";

type RibbonAction = Command | "topologyResult" | "structuralResult";
export type RibbonCommand = {
  label: string;
  icon?: CAEIconName;
  badge?: CAEIconBadge;
  action?: RibbonAction;
  reason?: string;
};
type Column = { size: "large" | "small"; commands: RibbonCommand[] };
type RibbonGroup = { label: string; columns: Column[]; overflow?: boolean };

const command = (
  label: string,
  icon?: CAEIconName,
  badge?: CAEIconBadge,
  action?: RibbonAction,
  reason?: string,
): RibbonCommand => ({ label, icon, badge, action, reason });
const large = (entry: RibbonCommand): Column => ({
  size: "large",
  commands: [entry],
});
const small = (...commands: RibbonCommand[]): Column => ({
  size: "small",
  commands,
});
const group = (label: string, ...columns: Column[]): RibbonGroup => ({
  label,
  columns,
});
const secondary = (label: string, ...columns: Column[]): RibbonGroup => ({
  label,
  columns,
  overflow: true,
});

export const objectCommands = {
  nodeSet: { command: "nodeSet", label: "节点集合", icon: "nodes" },
  step: { command: "step", label: "分析步", icon: "step" },
  domain: { command: "domain", label: "设计域", icon: "domain" },
  load: { command: "load", label: "集中力", icon: "pointForce" },
} as const satisfies Record<
  Command,
  { command: Command; label: string; icon: CAEIconName }
>;

const nodes = command("节点集合", "nodes", undefined, "nodeSet");
const elements = command("单元集合", "elements");
const surface = command("表面", "surface");
const local = command("节点局部坐标系", "datum");

export const modelingRibbon: Record<
  Exclude<Module, "Results">,
  RibbonGroup[]
> = {
  Part: [
    secondary(
      "导入",
      small(
        command("导入几何", "part", "assign"),
        command("导入网格", "mesh", "assign"),
      ),
    ),
    group(
      "部件",
      large(command("部件", "part")),
      large(command("部件管理器", "part", "manage")),
    ),
    group(
      "几何处理",
      large(command("中面抽取", "midSurface")),
      large(command("几何清理", "geometryClean")),
    ),
    group("集合与表面", large(nodes), small(elements, surface)),
    secondary("基准", large(local)),
  ],
  Property: [
    group(
      "材料",
      large(command("材料", "material")),
      large(command("材料管理器", "material", "manage")),
    ),
    group(
      "截面",
      large(command("截面", "section")),
      large(command("截面管理器", "section", "manage")),
    ),
    group(
      "属性指派",
      small(
        command("截面指派", "sectionAssign"),
        command("属性检查", "checkProperty"),
      ),
    ),
    group(
      "方向与铺层",
      small(
        command("复合材料截面", "laminate"),
        command("材料方向", "fiber"),
        command("梁截面方向", "beamAxis"),
      ),
    ),
    secondary("集中属性", large(command("质量与转动惯量", "pointMass"))),
  ],
  Assembly: [
    group(
      "实例",
      large(command("实例", "instance")),
      large(command("实例管理器", "instance", "manage")),
    ),
    group(
      "位置变换",
      small(
        command("平移实例", "instance", "move"),
        command("旋转实例", "instance", "rotate"),
        command(
          "位置转移",
          "instance",
          "transfer",
          undefined,
          "操作方式与参数待确认",
        ),
      ),
    ),
    secondary("阵列", large(command("线性阵列", "array"))),
    group("装配区域", large(nodes), small(elements, surface)),
    secondary("基准", small(command("参考点", "referencePoint"), local)),
  ],
  Step: [
    group(
      "分析步",
      large(command("分析步", "step", undefined, "step")),
      large(command("分析步管理器", "step", "manage")),
    ),
    group("过程控制", large(command("分析设置", "analysisSettings"))),
    secondary("专项控制", large(command("质量缩放", "massScaling"))),
    group(
      "输出请求",
      small(
        command("场输出请求", "fieldOutput"),
        command("历史输出请求", "historyOutput"),
      ),
    ),
  ],
  Interaction: [
    group("接触属性", large(command("接触属性", "contactProperty"))),
    group(
      "接触定义",
      large(command("接触对", "contactPair")),
      large(command("通用接触", "generalContact")),
    ),
    group(
      "约束",
      small(
        command("绑定（Tie）", "tie"),
        command("运动学耦合", "kinematic"),
        command("柔性耦合", "flexible"),
      ),
    ),
    secondary(
      "其他约束",
      small(command("刚体", "rigid"), command("多点约束", "mpc")),
    ),
    group(
      "连接器",
      large(
        command(
          "CONN3D2",
          "connector",
          undefined,
          undefined,
          "二节点三维连接器，工程创建流程待确认",
        ),
      ),
      large(command("连接器管理器", "connector", "manage")),
    ),
    secondary(
      "相互作用管理",
      large(command("相互作用管理器", "interaction", "manage")),
    ),
  ],
  Load: [
    group(
      "机械载荷",
      large(command("集中力", "pointForce", undefined, "load")),
      large(command("压力", "load")),
      large(command("重力", "gravity")),
    ),
    group(
      "边界条件",
      large(command("位移 / 固定边界", "boundary")),
      small(
        command("速度边界", "velocity"),
        command("加速度边界", "acceleration"),
        command("温度边界", "temperature"),
      ),
    ),
    group("连接器运动", large(command("连接器运动", "motion"))),
    secondary(
      "预定义场",
      large(
        command(
          "预定义场",
          "predefinedField",
          undefined,
          undefined,
          "工程配置待确认",
        ),
      ),
    ),
    group(
      "幅值与管理",
      large(command("幅值", "amplitude")),
      large(command("工况条件管理器", "load", "manage")),
    ),
  ],
  Mesh: [
    group(
      "网格尺寸",
      small(command("全局尺寸", "seed"), command("局部尺寸", "localSize")),
    ),
    group(
      "网格控制",
      large(command("网格控制", "meshControl")),
      large(command("单元类型", "elementType")),
    ),
    group(
      "网格生成",
      large(command("划分网格", "mesh")),
      small(
        command("重新划分", "mesh", "edit"),
        command("清除网格", "mesh", "delete"),
      ),
    ),
    secondary(
      "质量检查",
      small(
        command("网格质量检查", "meshQuality"),
        command("法向检查", "normals"),
        command("自由边检查", "freeEdges"),
      ),
    ),
    group(
      "网格编辑",
      large(nodes),
      small(command("节点编辑", "nodeEdit"), elements),
    ),
  ],
  Solve: [
    group(
      "作业",
      large(command("作业", "job")),
      large(command("作业管理器", "job", "manage")),
    ),
  ],
  Optimization: [
    group(
      "拓扑优化",
      large(command("设计域", "domain", undefined, "domain")),
      small(
        command("响应", "topologyObjective"),
        command("组合响应", "topologyObjective", "assign"),
        command("目标约束", "topologyConstraint"),
      ),
    ),
    group(
      "求解控制",
      large(command("优化控制参数", "analysisSettings")),
      large(command("优化算法", "meshControl")),
    ),
    secondary(
      "高级算法控制",
      small(
        command("插值函数", "resultFormula"),
        command("过滤算法", "mesh", "view"),
      ),
    ),
    group(
      "求解",
      small(
        command("优化求解", "job"),
        command("运行监控", "topologyObjective", "view"),
      ),
    ),
    group(
      "后处理",
      large(
        command("拓扑优化结果", "topologyDensity", undefined, "topologyResult"),
      ),
      large(
        command("有限元结果", "resultContour", undefined, "structuralResult"),
      ),
    ),
    secondary("光顺", large(command("光顺", "surface", "edit"))),
  ],
};
