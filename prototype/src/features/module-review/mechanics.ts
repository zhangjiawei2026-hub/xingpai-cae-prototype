import type { ReviewIcon, WorkspaceDemo } from "./types";
import { mechanicsArt as art } from "./mechanicsArt";

type IconSpec = [
  id: string,
  label: string,
  cell: string,
  meaning: string,
  art: string,
  priority?: boolean,
];

const revisedMechanicsIds = new Set([
  // 多体：评审表修改 + 箭头与视图优化
  "mb-open", "mb-save-as", "mb-material", "mb-section", "mb-circular", "mb-rect-section",
  "mb-shell-section", "mb-rigid", "mb-geometry-menu", "mb-cylinder-wire", "mb-obj-geometry",
  "mb-var-cable", "mb-ancf", "mb-ancf4", "mb-ancf8", "mb-joint", "mb-motor", "mb-generic",
  "mb-general", "mb-dir-frame", "mb-coil", "mb-linear-drive", "mb-rigid-drive", "mb-torque",
  "mb-force", "mb-force-torque", "mb-hinge", "mb-loads", "mb-rigid-motion",
  "mb-rigid-velocity", "mb-rigid-acceleration", "mb-driven", "mb-driven-motion",
  "mb-velocity", "mb-change-constraint", "mb-scale-up", "mb-scale-down", "mb-lock",
  "mb-gravity", "mb-archive", "mb-tree-material", "mb-tree-section", "mb-tree-connectors",
  "mb-tree-motions", "mb-tree-forces", "mb-tree-rigid", "mb-marker", "mb-tree-var-cable",
  "mb-tree-ancf", "mb-tree-ancf4", "mb-tree-ancf8", "mb-reset", "mb-show-section",
  "mb-view-menu", "mb-view-iso", "mb-view-front", "mb-view-back", "mb-view-left",
  "mb-view-right", "mb-view-top", "mb-view-bottom", "mb-filter-all", "mb-filter-sections",
  "mb-filter-geometry", "mb-filter-markers", "mb-filter-drives",
  // 折痕：评审表修改 + 箭头优化
  "crease-open-project", "crease-import-config", "crease-export-config",
  "crease-geometry-parameters", "crease-envelope-parameters", "crease-geometry-check",
  "crease-preview", "crease-step-model", "crease-import-results", "crease-view-control",
  "crease-dynamic-envelope", "crease-drive-force", "crease-export-results",
  "crease-parameter-check", "crease-import-json", "crease-json-generate",
]);

function iconGroup(prefix: string, sheet: string, group: string, rows: IconSpec[]): ReviewIcon[] {
  return rows.map(([id, label, cell, meaning, iconArt, priority]) => {
    const fullId = `${prefix}-${id}`;
    return {
      id: fullId,
      label,
      group,
      source: `${sheet}!${cell}`,
      meaning,
      art: iconArt,
      priority,
      revised: revisedMechanicsIds.has(fullId) || undefined,
    };
  });
}

export const multibodyIcons: ReviewIcon[] = [
  ...iconGroup("mb", "多体", "主菜单 · 文件、材料、截面与刚体", [
    ["file", "文件", "B5", "打开文件操作菜单的项目文件夹和文档", art.file],
    ["open", "打开项目", "C5", "带导入箭头的打开文件夹", art.open],
    ["save", "保存项目", "D5", "具有标签和写入窗口的软盘", art.save],
    ["save-as", "项目另存为", "E5", "软盘叠加另存箭头", art.saveAs],
    ["material", "材料", "F5", "三层叠放的材料样片（银灰、琥珀、蓝）", art.material],
    ["section", "截面", "G5", "工字形截面与梁轴立体相接", art.section],
    ["circular", "圆形截面", "H5", "正视圆面与双向直径尺寸线", art.circular, true],
    ["rect-section", "矩形截面", "I5", "正视矩形与宽、高双向尺寸标注", art.rectSection, true],
    ["shell-section", "壳截面", "J5", "曲面薄壳剖面与上下对向厚度标注", art.shellSection, true],
    ["body-group", "刚体", "K5", "盒、球、柱三个刚体形状", art.bodyGroup, true],
    ["rigid", "一般刚体", "L5", "带质心靶标的异形机械件，表示可独立定义质量属性的刚体", art.rigid, true],
    ["cube", "立方体", "M5", "具有三个可见面的立方体", art.geometry, true],
    ["sphere", "球体", "N5", "带左上高光的球体", art.sphere, true],
    ["cylinder", "圆柱体", "O5", "可见圆形顶面与柱壁", art.cylinder, true],
  ]),
  ...iconGroup("mb", "多体", "主菜单 · 几何、单元与连接件", [
    ["geometry-menu", "几何", "C12", "几何体与添加方向箭头", art.geometryMenu, true],
    ["cube-wire", "立方体几何", "D12", "立方体轮廓和顶点", art.cubeWire, true],
    ["sphere-wire", "球体几何", "E12", "球体经纬线轮廓和关键点", art.sphereWire, true],
    ["cylinder-wire", "圆柱体几何", "F12", "圆柱轮廓与两端圆面四个关键点", art.cylinderWire, true],
    ["obj-geometry", "OBJ 几何", "G12", "不规则三角面片网格模型与向下导入箭头", art.objGeometry, true],
    ["beam", "梁单元", "H12", "两端有节点的直梁", art.beam, true],
    ["cable", "索单元", "J12", "两端有节点的下垂索", art.cable, true],
    ["var-cable", "变长度索", "K12", "下垂索与双向长度箭头", art.varCable, true],
    ["shell", "壳单元", "L12", "带节点和三角划分的壳面", art.shell, true],
    ["reissner", "Reissner 壳单元", "M12", "四角节点和局部格线的平坦壳面", art.reissner, true],
    ["ancf", "ANCF 壳单元", "N12", "曲面壳面同一节点引出两支梯度矢量", art.ancf, true],
    ["ancf4", "ANCF_4 壳单元", "O12", "与八节点同投影的曲面壳面，仅标四角节点", art.ancf4, true],
    ["ancf8", "ANCF_8 壳单元", "P12", "四角与四边中点共八个等大节点，面心留空", art.ancf8, true],
    ["joint", "铰连接", "Q12", "共轴连接件与允许的转动方向", art.joint, true],
    ["motor", "电机", "R12", "连接轴、驱动符号和转动方向", art.motor, true],
  ]),
  ...iconGroup("mb", "多体", "主菜单 · 连接、运动与载荷", [
    ["generic", "通用约束", "B19", "两个连接端和可配置的中心约束", art.generic, true],
    ["general", "一般连接", "C19", "带移动与转动方向的一般连接", art.general, true],
    ["point-point", "Fnodea 点—点连接", "D19", "两个参考点与横向的实体连接线", art.pointPoint, true],
    ["point-frame", "Fnodea 点—坐标架连接", "E19", "选中点到坐标架原点的虚线", art.pointFrame, true],
    ["dir-frame", "Fnodea 方向—坐标架连接", "F19", "方向矢量指向坐标架", art.dirFrame, true],
    ["spring", "弹簧阻尼器", "G19", "线性弹簧、阻尼块和两个安装端", art.spring, true],
    ["coil", "螺旋弹簧阻尼器", "H19", "卷簧轮廓、阻尼块和两个安装端", art.coil, true],
    ["linear-drive", "线性驱动", "I19", "水平伸缩杆与平行于杆轴的双向箭头", art.linearDrive, true],
    ["rigid-drive", "刚性驱动", "J19", "实心杆连接两端块体与上方直线驱动箭头", art.rigidDrive, true],
    ["torque", "力矩", "K19", "作用在参考点周围的弧形力矩箭头", art.torque, true],
    ["force", "力", "L19", "指向单个作用点的直线载荷箭头", art.force, true],
    ["force-torque", "力—力矩", "M19", "同一作用点的直线箭头和弧形箭头", art.forceTorque, true],
    ["hinge", "关节", "N19", "两连杆共用一枚轴销，表示两物体之间的运动副", art.hinge, true],
    ["loads", "荷载", "O19", "面上三个平行的载荷箭头", art.loads, true],
  ]),
  ...iconGroup("mb", "多体", "主菜单 · 运动、求解与结果", [
    ["rigid-motion", "刚体运动", "B26", "从原刚体轮廓指向新位置的位移箭头", art.rigidMotion, true],
    ["rigid-velocity", "刚体速度运动", "C26", "实心刚体、速度矢量箭头与标记 v", art.rigidVelocity, true],
    ["rigid-acceleration", "刚体加速度运动", "D26", "实心刚体、单向矢量箭头与加速度标记 a", art.rigidAcceleration, true],
    ["driven", "受驱动", "E26", "驱动函数的曲线输入连接轴", art.driven, true],
    ["driven-motion", "受驱动运动", "F26", "驱动件和受其控制的几何运动方向", art.drivenMotion, true],
    ["velocity", "速度", "G26", "节点、速度矢量箭头与标记 v", art.velocity, true],
    ["change-constraint", "修改约束类型", "H26", "铰接件与右下角编辑铅笔，表示修改既有约束类型", art.changeConstraint, true],
    ["scale-up", "最大缩放", "I26", "四角取景框与放大镜加号", art.scaleUp, true],
    ["scale-down", "最小缩放", "J26", "四角取景框与放大镜减号", art.scaleDown, true],
    ["lock", "锁定/释放", "K26", "锁定与释放的成对状态和切换方向", art.lock, true],
    ["solve", "求解（求解器设置）", "L26", "带配置滑块的求解设置齿轮", art.solveSettings],
    ["output", "输出", "M26", "曲线输出页与配置滑块", art.outputSettings],
  ]),
  ...iconGroup("mb", "多体", "主菜单 · 仿真与模型树", [
    ["environment", "环境设置", "B33", "环境配置滑块与设置齿轮", art.environment, true],
    ["gravity", "重力", "C33", "球体及其竖直向下的重力方向", art.gravity, true],
    ["archive", "归档", "D33", "指向归档盒的收纳箭头", art.archive, true],
    ["solver", "求解器", "E33", "带运行三角标记的求解器齿轮", art.solve, true],
    ["post", "后处理", "F33", "后处理曲线页与局部查看标记", art.post, true],
    ["tree-material", "材料", "G33", "复用材料样片图标", art.material],
    ["tree-section", "截面", "H33", "复用 I 形截面图标", art.section],
    ["tree-bodies", "刚体", "I33", "模型树分支与复用的三种刚体几何", art.treeBodies],
    ["tree-elements", "单元", "J33", "模型树分支与代表单元类别的梁", art.treeElements],
    ["tree-connectors", "连接", "K33", "模型树分支与复用的铰连接", art.treeConnectors],
    ["tree-motions", "运动", "L33", "模型树分支与复用的刚体位移", art.treeMotions],
    ["tree-forces", "载荷", "M33", "模型树分支与载荷方向箭头", art.treeForces],
  ]),
  ...iconGroup("mb", "多体", "模型树 · 父节点与典型子节点", [
    ["tree-simulation", "仿真", "B40", "模型树分支与仿真求解齿轮", art.treeSimulation],
    ["tree-results", "结果", "C40", "模型树分支与分析历程结果页", art.treeResults, true],
    ["tree-post", "后处理", "D40", "复用后处理曲线页", art.post],
    ["animation", "动画", "E40", "带播放标记和时间点的视图", art.monitorPlay, true],
    ["tree-rigid", "刚体", "F40", "代表性一般刚体。按实际刚体种类可复用盒、球、柱", art.rigid],
    ["tree-body-geometry", "立方体/球体/圆柱体", "G40", "几何类型汇总。单个叶节点按类型复用盒、球或柱", art.bodyGroup],
    ["marker", "标记", "H40", "几何面上的原点和三轴标记", art.marker],
  ]),
  ...iconGroup("mb", "多体", "模型树 · 单元与连接子节点", [
    ["tree-beam", "梁单元", "B47", "复用主菜单梁单元图标", art.beam],
    ["tree-cable", "索单元", "C47", "复用主菜单索单元图标", art.cable],
    ["tree-var-cable", "变长度索", "D47", "复用主菜单变长度索图标", art.varCable],
    ["tree-reissner", "Reissner 壳单元", "E47", "复用主菜单 Reissner 壳图标", art.reissner],
    ["tree-ancf", "ANCF 壳单元", "F47", "复用主菜单 ANCF 壳图标", art.ancf],
    ["tree-ancf4", "ANCF_4 壳单元", "G47", "复用主菜单 ANCF_4 壳图标", art.ancf4],
    ["tree-ancf8", "ANCF_8 壳单元", "H47", "复用主菜单 ANCF_8 壳图标", art.ancf8],
    ["tree-constraint", "约束", "I47", "以闭锁标记强调连接自由度约束", art.constraint],
  ]),
  ...iconGroup("mb", "多体", "视图区 · 相机与显示", [
    ["focus", "聚焦当前节点", "B54", "将当前节点作为靶心对焦", art.focus],
    ["reset", "重置视图", "C54", "恢复相机的回转箭头与几何体", art.reset],
    ["fit", "适配可见对象", "D54", "用四角边界把可见几何纳入画面", art.fit],
    ["show-section", "显示截面", "E54", "眼睛标记与截面", art.showSection],
    ["select-element", "选择单元", "F54", "指针与带节点的单元面", art.selectElement],
    ["view-menu", "视图菜单", "G54", "几何体视图旋转与下拉箭头", art.viewMenu],
    ["filter-menu", "筛选菜单", "H54", "带标记的漏斗筛选", art.filter, true],
  ]),
  ...iconGroup("mb", "多体", "视图区 · 标准视图与筛选", [
    ["view-iso", "等轴测视图", "B61", "蓝色的三个可见面共同表示等轴测方向", art.viewIso],
    ["view-front", "前视图", "C61", "立方体正面的实色高亮", art.viewFront],
    ["view-back", "后视图", "D61", "透过立方体高亮完整后面，表示从后方观察", art.viewBack],
    ["view-left", "左视图", "E61", "透过立方体高亮完整左面，表示从左方观察", art.viewLeft],
    ["view-right", "右视图", "F61", "立方体右面的实色高亮", art.viewRight],
    ["view-top", "顶视图", "G61", "立方体顶面的实色高亮", art.viewTop],
    ["view-bottom", "底视图", "H61", "透过立方体高亮完整底面，表示从底方观察", art.viewBottom],
    ["filter-all", "全部", "I61", "可见标记和三类几何对象", art.showAll],
    ["filter-sections", "截面", "J61", "工字形截面与右下角漏斗，按截面类型筛选", art.filterSection],
    ["filter-geometry", "几何", "K61", "按几何对象筛选", art.geometryMenu],
    ["filter-markers", "标记", "L61", "按坐标标记筛选", art.marker],
    ["filter-constraints", "约束", "M61", "按连接约束筛选", art.constraint],
  ]),
  ...iconGroup("mb", "多体", "视图区 · 对象筛选", [
    ["filter-drives", "驱动", "B68", "可见标记和驱动对象", art.showDrive],
    ["filter-elements", "单元", "C68", "复用单元类别图形筛选单元", art.treeElements],
  ]),
];

export const creaseIcons: ReviewIcon[] = [
  ...iconGroup("crease", "折痕", "项目管理", [
    ["new-project", "新建项目", "D6", "带新建角标的空白项目文档", art.newFile],
    ["open-project", "打开项目", "D7", "打开文件夹与进入箭头", art.open],
    ["save-project", "保存项目", "D8", "具有标签和写入窗口的软盘", art.save],
    ["import-config", "导入配置", "D9", "配置文档和向内箭头", art.docImport],
    ["export-config", "导出配置", "D10", "配置文档和向外箭头", art.docExport],
  ]),
  ...iconGroup("crease", "折痕", "前处理", [
    ["fold-pattern", "构型选择", "D11", "蓝色起伏薄膜与琥珀色折线", art.sheet],
    ["geometry-parameters", "几何参数", "D12", "薄膜几何和双向尺寸线", art.dimension],
    ["envelope-parameters", "包络参数", "D13", "同心圆形包络边界与范围尺寸标记", art.envelopeParameters],
    ["geometry-check", "几何校核", "D14", "带折脊的折叠面片与绿色校核对勾", art.polyCheck],
    ["preview", "三维预览", "D15", "线框几何和查看标记", art.preview],
    ["step-model", "STEP模型", "D16", "立体模型和导出箭头", art.stepExport],
    ["fe-model", "有限元模型", "D17", "三角网格划分的薄膜面", art.meshPlane],
  ]),
  ...iconGroup("crease", "折痕", "仿真计算", [
    ["analysis-setup", "分析设置", "D18", "网格面和设置齿轮", art.meshSettings],
    ["compute-task", "计算任务", "D19", "视窗中的运行三角符号", art.play],
    ["task-status", "任务状态", "D20", "时钟和带进度的状态环", art.clock],
    ["compute-log", "计算日志", "D21", "文档和琥珀色状态标记", art.taskLog],
  ]),
  ...iconGroup("crease", "折痕", "后处理", [
    ["import-results", "导入结果", "D22", "曲线结果文件和导入箭头", art.resultImport],
    ["contour", "结果云图", "D23", "带等值分区的薄膜曲面", art.contour],
    ["view-control", "视图控制", "D24", "围绕视图对象的转动箭头", art.viewRotate],
    ["dynamic-envelope", "动态包络", "D25", "叠加两时刻的轮廓线", art.dynamicEnvelope],
    ["drive-force", "驱动力", "D26", "力箭头指向驱动作用点，F 表示驱动力", art.driveForce],
    ["energy-history", "历程能量", "D27", "随历程变化的能量曲线", art.chart],
    ["export-results", "结果导出", "D28", "曲线图表和导出箭头", art.resultExport],
  ]),
  ...iconGroup("crease", "折痕", "参数与工具", [
    ["dh-angle", "d-h-α计算", "D29", "尺寸线、角弧与三角关系", art.angle],
    ["unit-closure", "Unit4闭合", "D30", "四个角点构成闭合不等边四边形", art.closure],
    ["pb-range", "p/b范围", "D31", "两段不同长度的尺寸线与比值斜线", art.ratio],
    ["parameter-check", "参数检查", "D32", "带参数条目的校验卡和通过勾", art.parameterCheck],
    ["settings", "软件设置", "D33", "系统设置齿轮", art.cog],
  ]),
  ...iconGroup("crease", "折痕", "帮助", [
    ["guide", "操作指南", "D34", "翻开的操作指南", art.openBook],
    ["formula", "参数与公式", "D35", "公式卡上的函数符号 f 与自变量 x", art.equation],
    ["version", "版本信息", "D36", "圆形信息标记", art.info],
    ["features", "软件功能", "D37", "代表功能入口的四格", art.gridMenu],
  ]),
  ...iconGroup("crease", "折痕", "补充工具栏", [
    ["import-json", "导入JSON", "J8", "花括号文档和导入方向", art.jsonImport, true],
    ["create-model", "生成模型", "J9", "折叠薄膜与生成角标", art.createModel, true],
    ["json-generate", "JSON直接生成", "J10", "配置文件、转换箭头与折叠面", art.jsonCreate, true],
    ["display-model", "显示模型", "J11", "放大镜与薄膜几何", art.modelDisplay, true],
    ["solid-mesh", "实体/网格", "J12", "实体单元和三角网格对照", art.solidMesh, true],
    ["envelope-3d", "三维包络", "J13", "有空间间隔的两层薄膜包络面", art.envelope3d, true],
  ]),
];

const linkScene = `
    <defs>
      <linearGradient id="mb-deck" x2=".2" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#9fbce1"/><stop offset="1" stop-color="#5f7da6"/>
      </linearGradient>
      <linearGradient id="mb-link" x2=".2" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#c1d9fa"/><stop offset=".65" stop-color="#7fa6d5"/><stop offset="1" stop-color="#4a6e9b"/>
      </linearGradient>
      <linearGradient id="mb-gold" x2=".2" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="#fff0be"/><stop offset="1" stop-color="#d99437"/>
      </linearGradient>
    </defs>
    <ellipse cx="323" cy="249" rx="185" ry="24" fill="#0a1522" opacity=".56"/>
    <g stroke="#7895b7" stroke-width="1" stroke-linejoin="round">
      <path d="M130 222 379 205 493 235 245 265Z" fill="url(#mb-deck)"/>
      <path d="M130 222 245 265v13L130 235Z" fill="#4a6385"/>
      <path d="M245 265 493 235v13l-248 30Z" fill="#365273"/>
      <path d="M133 224 245 265l246-30" stroke="#c2d5ef" opacity=".78" fill="none"/>
      <path d="m162 219 26-41 28-2 21 39-33 9Z" fill="#435d82"/>
      <path d="m173 212 24-42 22 4 23 40-33 7Z" fill="#829bc1"/>
      <path d="m399 215 24-38 23 1 22 37-33 8Z" fill="#536e91"/>
      <path d="m402 211 23-40 23 5 23 37-34 6Z" fill="#9ab4d7"/>
    </g>
    <g fill="#293d55" stroke="#91a9c9" stroke-width=".7">
      <ellipse cx="157" cy="227" rx="4.6" ry="2"/><ellipse cx="221" cy="248" rx="4.6" ry="2"/>
      <ellipse cx="469" cy="235" rx="4.6" ry="2"/><ellipse cx="421" cy="225" rx="4.6" ry="2"/>
    </g>
    <g stroke-linecap="round" fill="none">
      <path d="m211 183 52-101 131 19 45 86" stroke="#233c5d" stroke-width="38"/>
      <path d="m211 176 52-101 131 19 45 86" stroke="#3f5f85" stroke-width="35"/>
      <path d="m211 170 52-100 131 19 45 86" stroke="url(#mb-link)" stroke-width="29"/>
      <path d="m209 162 52-99 130 19 43 86" stroke="#dceaff" stroke-width="2.3" opacity=".75"/>
    </g>
    <path d="M212 171 438 176" stroke="#7489a2" stroke-dasharray="5 5" opacity=".65"/>
    <g fill="#384e6b" stroke="#d5e6fa" stroke-width="2">
      <circle cx="211" cy="171" r="10"/><circle cx="263" cy="71" r="10"/>
      <circle cx="394" cy="89" r="10"/><circle cx="439" cy="176" r="10"/>
    </g>
    <path d="M395 41v33m-5-7 5 7 5-7" fill="none" stroke="#f38766" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
`;

const selectionStyle = 'fill="none" stroke="#f5bd6a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
const pointSelection = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#f7bb60" stroke="#8e5a22" stroke-width="1.1"/>`;
const linkMarks = [
  `<path d="M130 222 379 205 493 235 245 265Z" ${selectionStyle} stroke-dasharray="5 3"/>`,
  `<path d="m204 160 48-94m-35 112 55-104" ${selectionStyle}/>${pointSelection(263, 71, 4.5)}`,
  `<path d="m403 91 48 80m-66-75 44 84" ${selectionStyle}/>${pointSelection(439, 176, 4.5)}`,
  `${pointSelection(211, 171, 6.5)}
    <circle cx="211" cy="171" r="19" ${selectionStyle} stroke-dasharray="3 3"/>
    <path d="M184 171h-39l-25-26" ${selectionStyle}/>
    <text x="118" y="140" text-anchor="end" fill="#f6d9a9" font-size="12" font-family="sans-serif">铰连接-1</text>`,
  `${pointSelection(394, 89, 6)}
    <circle cx="394" cy="89" r="15" ${selectionStyle} stroke-dasharray="3 3"/>
    <path d="M410 89h39l24-16" ${selectionStyle}/>
    <text x="479" y="72" fill="#f6d9a9" font-size="12" font-family="sans-serif">集中力-1</text>`,
];

export const multibodyScenes = linkMarks.map((mark) => linkScene + mark);

export const multibodyDemo: WorkspaceDemo = {
  title: "连杆机构",
  context: "Model-1 / 连杆机构",
  ribbon: [
    "mb-rigid", "mb-joint", "mb-linear-drive", "mb-force",
    "mb-torque", "mb-force-torque", "mb-solver",
  ],
  tree: [
    { label: "基座", detail: "刚体 · 固定参考", icon: "mb-rigid" },
    { label: "驱动臂", detail: "刚体 · 立方体几何", icon: "mb-cube" },
    { label: "从动臂", detail: "刚体 · 立方体几何", icon: "mb-cube" },
    { label: "铰连接-1", detail: "连接 · 基座 ↔ 驱动臂", icon: "mb-joint" },
    { label: "集中力-1", detail: "载荷 · 作用于从动臂", icon: "mb-force" },
  ],
  initialTool: "mb-joint",
  initialObject: 3,
  scene: multibodyScenes[3],
};

type Point = readonly [number, number];
const foldUpper: readonly Point[] = [[147, 119], [195, 90], [241, 107], [287, 77], [335, 94], [380, 65], [427, 82], [464, 59]];
const foldMiddle: readonly Point[] = [[172, 163], [219, 137], [265, 151], [310, 124], [358, 143], [404, 111], [450, 128], [488, 108]];
const foldLower: readonly Point[] = [[193, 216], [241, 190], [291, 210], [335, 177], [383, 197], [429, 162], [471, 177], [509, 154]];
const plane = (points: readonly Point[]) => points.map((point) => point.join(",")).join(" ");
const alternatingTones = ["#5984ae", "#a2c8e3", "#5b82a9", "#b5cee5", "#577fae", "#a4c4df", "#5a7e9f"];
const middleTones = ["#35577e", "#779ec5", "#416b9a", "#9bbad6", "#3d6391", "#769ec3", "#3e6388"];

const foldPanels = alternatingTones.map((tone, index) => {
  const top = [foldUpper[index], foldUpper[index + 1], foldMiddle[index + 1], foldMiddle[index]];
  const bottom = [foldMiddle[index], foldMiddle[index + 1], foldLower[index + 1], foldLower[index]];
  return `
    <polygon points="${plane(bottom)}" fill="${middleTones[index]}" stroke="#a9c7e3" stroke-width=".85"/>
    <polygon points="${plane(top)}" fill="${tone}" stroke="#bdd7ee" stroke-width=".75"/>
    <path d="M${foldMiddle[index].join(" ")}L${foldLower[index + 1].join(" ")} M${foldUpper[index].join(" ")}L${foldMiddle[index + 1].join(" ")}" stroke="#d2e7ff" stroke-opacity=".32" fill="none"/>
  `;
}).join("");

const membraneScene = `
    <ellipse cx="335" cy="241" rx="175" ry="23" fill="#081421" opacity=".42"/>
    <path d="M126 102 456 43 533 165 200 236Z" stroke="#91aac9" fill="none" stroke-dasharray="6 5" opacity=".59"/>
    <path d="M126 102v35l74 99v-34m333-37v32l-333 71v-32" stroke="#718cae" fill="none" stroke-dasharray="6 5" opacity=".53"/>
    ${foldPanels}
    <polyline points="${plane(foldMiddle)}" fill="none" stroke="#a9c7e3" stroke-width="1.1" stroke-dasharray="5 3"/>
    <polyline points="${plane(foldLower)}" fill="none" stroke="#d1e7fc" opacity=".55"/>
`;
const foldBoundary = plane([...foldUpper, ...[...foldLower].reverse()]);
const markedFold = `<polyline points="${plane(foldMiddle)}" ${selectionStyle} stroke-dasharray="5 3"/>`;
const foldMarks = [
  `<polygon points="${foldBoundary}" ${selectionStyle}/>${markedFold}`,
  `${markedFold}${pointSelection(172, 163, 3.8)}${pointSelection(310, 124, 4)}${pointSelection(488, 108, 3.8)}
    <path d="M310 124 337 94h55" ${selectionStyle}/>
    <text x="392" y="90" fill="#ffe1b4" font-size="12" font-family="sans-serif">主折线</text>`,
  `<path d="M126 102 456 43 533 165 200 236ZM126 102v35l74 99v-34m333-37v32l-333 71v-32" ${selectionStyle} stroke-dasharray="6 4"/>`,
  `<path d="m291 210 44-33-25-53Z" fill="#e8a24f" fill-opacity=".4" stroke="#f5bd6a" stroke-width="1.5"/>`,
];

export const creaseScenes = foldMarks.map((mark) => membraneScene + mark);

export const creaseDemo: WorkspaceDemo = {
  title: "遮光罩折叠薄膜",
  context: "Model-1 / 折叠薄膜",
  ribbon: [
    "crease-fold-pattern", "crease-geometry-parameters", "crease-envelope-parameters",
    "crease-geometry-check", "crease-preview", "crease-fe-model", "crease-contour",
  ],
  tree: [
    { label: "折叠构型", detail: "前处理 · 遮光罩薄膜", icon: "crease-fold-pattern" },
    { label: "主折线", detail: "构型 · 薄膜折线", icon: "crease-geometry-parameters" },
    { label: "外部包络", detail: "几何 · 三维包络边界", icon: "crease-envelope-parameters" },
    { label: "薄膜单元", detail: "网格 · 三角单元示意", icon: "crease-fe-model" },
  ],
  initialTool: "crease-fold-pattern",
  initialObject: 0,
  scene: creaseScenes[0],
};
