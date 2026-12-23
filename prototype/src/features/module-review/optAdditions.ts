import { pen, portBox } from "./optArt";
import type { ReviewIcon } from "./types";

const {
  path: p,
  actionPath,
  rect,
  dot,
  face,
  box,
  windowCard: win,
  document: doc,
  folder,
  badge,
  tile,
  disk,
  blue,
  teal,
  amber,
  danger,
  paper,
  fillPath: fill,
} = pen;
const orange = "#ed8c20";
const text = (value: string, x = 16, y = 21, size = 15, color = blue) =>
  `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-weight="bold" text-anchor="middle" font-size="${size}" fill="${color}">${value}</text>`;
const ring = (x = 16, y = 16, r = 10, color = blue) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${color}" stroke-width="1.7"/>`;
const points = (xy: number[][], color = teal, r = 1.9) =>
  xy.map(([x, y]) => dot(x, y, r, color)).join("");
const sample = [
  [9, 19],
  [11, 11],
  [16, 16],
  [21, 8],
  [23, 19],
  [26, 13],
];
const scatter = points(sample);
const frame = rect(4, 5, 24, 22, "url(#paleTop)", blue, 2);
const chart = (art: string) => p("M5 4V26H29", blue, 1.6) + art;
const fit = p("M7 22Q13 6 18 12T28 7", teal, 2);
const bars = face(
  "M7 24V16H11V24ZM14 24V7H18V24ZM21 24V12H25V24Z",
  "geo",
  "Left",
);
const reverse = (art: string) =>
  `<g transform="translate(32 0) scale(-1 1)">${art}</g>`;
const turn =
  p("M24.2 10.2A9.8 9.8 0 1 0 24.8 21.2", teal, 2.3) +
  p("M21 5.6L25 10.6L19.4 12.2", teal, 2.1);
const syncMark =
  dot(23, 23, 7.7, paper) +
  p("M26.2 20.2A4.4 4.4 0 1 0 26.8 25.2", teal, 1.75) +
  p("M24.2 17.5L26.8 20.5L23.4 21.6", teal, 1.65);
const ok = "M21.5 24l2 2.5 4-4.5",
  cross = "M22 22l5 5m0-5-5 5",
  plus = "M21 24.5h7m-3.5-3.5v7";
const tag = (d: string, color = blue) =>
  badge(p(d, color, 1.8), color === blue ? "geo" : "acc");
const check = tag(ok, teal),
  add = tag(plus, amber),
  remove = tag(cross, danger);
const play = face("M10 6L24 16 10 26Z", "acc", "Left");
const start = badge(fill("M23 21L28 24.5 23 28Z", teal));
const graph =
  p("M8 16H15V8H23M15 16V24H23", blue, 1.7) +
  tile(3, 12, "geo", 8, 7) +
  tile(20, 4, "teal", 8, 7) +
  tile(20, 20, "teal", 8, 7);
const target = ring() + ring(16, 16, 5, teal) + dot(16, 16, 2.5, orange);
const star = face(
  "M16 3L20 12 30 13 22 20 24 29 16 24 8 29 10 20 2 13 12 12Z",
  "acc",
  "Left",
);
const cloud = face(
  "M8 23A6 6 0 0 1 8 11A8 8 0 0 1 24 12A5.5 5.5 0 0 1 24 23Z",
  "geo",
  "Top",
);
const pulse = p("M6 18H11L14 12L18 23L21 16H26", teal, 2);
const sliders =
  p("M5 8H27M5 16H27M5 24H27", blue, 2) +
  points(
    [
      [11, 8],
      [22, 16],
      [14, 24],
    ],
    orange,
    3.5,
  );
const variable = frame + text("x", 12, 20, 16);
const beam = face("M3 9Q16 24 29 9V16Q16 31 3 16Z", "geo", "Left");
const scale = ["#356dcf", "#4daee1", "#45b897", "#ffbd48", "#e45734"];
const legend = (x: number) =>
  scale.map((c, i) => rect(x, 23 - i * 5, 5, 5, c, c, 0)).join("");
const field =
  rect(4, 6, 24, 20, scale[0], blue) +
  scale
    .slice(1)
    .map((c, i) =>
      fill(`M5 ${8 + i * 4}Q17 ${22 + i * 3} 27 ${7 + i * 4}V25H5Z`, c),
    )
    .join("");
const solid = box(16, 4, 12, 12, "geo");
const contour =
  solid +
  fill("M4 10Q16 21 28 10V22L16 28 4 22Z", scale[2]) +
  fill("M4 14Q16 26 28 14V22L16 28 4 22Z", scale[3]) +
  fill("M4 18L16 24 28 18V22L16 28 4 22Z", scale[4]) +
  p("M4 10V22L16 28 28 22V10M16 16V28", blue, 1);
const status = (art: string, color = blue) => dot(16, 16, 12, color) + art;
const white = (d: string) => p(d, paper, 2.6);
const grid = (colors: string[]) =>
  colors
    .map((color, i) =>
      rect(
        4 + (i % 3) * 8.5,
        4 + Math.floor(i / 3) * 8.5,
        7,
        7,
        color,
        color,
        0.6,
      ),
    )
    .join("");
const mini = (art: string, x: number, y: number, s = 0.55) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${art}</g>`;
const pair = (a: string, b: string) =>
  mini(a, 0, 2, 0.59) + mini(b, 13, 11, 0.59);
const split = win(p("M16 11V25", blue) + p("M7 21l5-6M19 15l5 6", teal, 2));
const samplePlot = chart(scatter);
const list = doc(p("M4 9H14M4 13H14M4 17H11", blue, 1.7));
// Reserve the bottom of the sheet for the transfer, away from the text rows.
const transferSheet = doc(p("M3.5 9h10m-10 4h7", blue, 1.45), 7, 3);
const queue = [4, 13, 22]
  .map(
    (y, i) =>
      rect(5, y, 22, 6, i ? "url(#geoTop)" : "url(#tealTop)", blue) +
      dot(9, y + 3, 1.6, i ? blue : orange),
  )
  .join("");
const bounds = p(
  "M4.5 5V27M27.5 5V27M8 16H24M11.5 12.2L7.8 16 11.5 19.8M20.5 12.2L24.2 16 20.5 19.8",
  blue,
  1.95,
);
const funnel = face("M3 5H29L19 17V25L13 28V17Z", "geo", "Left");
const exportMark = tag("M22 27L27 22M22 22H27V27", teal);
const clock = ring() + p("M16 9V16L22 19", teal, 2);
const movie =
  frame +
  p(
    "M5 10H27M5 22H27M10 6V10M16 6V10M22 6V10M10 22V26M16 22V26M22 22V26",
    blue,
    1.4,
  ) +
  fill("M13 12L21 16 13 20Z", teal);

export const additions: ReviewIcon[] = [];
function group(
  section: number,
  group: string,
  items: [string, string, string][],
) {
  for (const [label, art, meaning] of items)
    additions.push({
      id: `opt-extra-${section}-${label}`,
      group,
      label,
      art,
      meaning,
      source: `图标(1).txt · 第 ${section} 条`,
    });
}
group(3, "仿真结果查看", [
  ["三维模型显示", solid, "三个可见面表示立体模型"],
  ["三维云图显示", contour, "色带跨越实体的两个侧面"],
  ["二维云图显示", field, "平面内的分色区域显示场分布"],
]);
group(6, "项目管理", [
  ["新建项目", folder() + add, "文件夹加号"],
  ["保存项目", folder() + mini(disk(), 14, 12, 0.62), "项目文件夹与磁盘"],
  [
    "加载项目",
    folder() + actionPath("M19 3.5v16m-4-4 4 4 4-4", teal, 2.2),
    "向下箭头载入项目",
  ],
]);
group(7, "优化任务", [
  [
    "并行优化",
    p("M16 9V16M6 22V16H26V22", blue, 2) +
      mini(target, 7, -1, 0.56) +
      [2, 12, 22].map((x) => tile(x, 21, "teal", 7, 6)).join(""),
    "同一目标分配给三个计算节点",
  ],
]);
group(8, "运行控制", [
  ["任务监控", win(pulse), "监视器显示任务活动"],
  ["远程监控", cloud + pulse, "云端任务活动"],
  [
    "缓存清理",
    queue +
      mini(
        face("M4 20L19 4 29 14 15 28H11Z", "acc", "Left") + p("M10 14L21 24"),
        12,
        11,
        0.65,
      ),
    "橡皮擦清除缓存块",
  ],
  [
    "求解设置",
    sliders +
      mini(
        tile(5, 5, "teal", 20, 20) + p("M10 9V21M16 9V21M22 9V21", teal, 3),
        14,
        13,
        0.6,
      ),
    "滑块调整计算核心的并发和线程数",
  ],
]);
group(9, "界面设置", [
  ["字体字号", text("A", 11, 24, 23) + text("a", 24, 24, 14, teal), "两种字号"],
  [
    "界面风格",
    win(rect(7, 13, 8, 10, blue, blue) + rect(17, 13, 8, 10, teal, teal)),
    "窗口主题配色",
  ],
  [
    "中英文切换",
    text("中", 10, 15, 14) +
      text("A", 23, 28, 14, teal) +
      p("M19 6.5h7.5v6m-2.3-2.3 2.3 2.3 2.3-2.3M13 25.5H5.5v-6m-2.3 2.3 2.3-2.3 2.3 2.3", amber, 1.65),
    "中文和英文双向切换",
  ],
]);
group(10, "变量与数据传递", [
  ["变量管理", doc(p("M3.5 9h10m-10 4h7m-7 4h4", blue, 1.45)) +
    dot(24, 23, 6, paper) + rect(18.7, 17.7, 10.6, 10.6, "url(#tealTop)", teal, 2) + text("x", 24, 26.5, 12, teal), "变量清单"],
  [
    "输入变量",
    rect(8, 5, 20, 22, "url(#paleTop)", blue, 2) + text("x", 21.5, 20.5, 14) +
      actionPath("M2.5 16h11m-3.5-3.5 3.5 3.5-3.5 3.5"),
    "箭头进入变量框",
  ],
  [
    "输出响应",
    rect(4, 5, 18, 22, "url(#paleTop)", blue, 2) + text("y", 10.5, 19.5, 14) +
      actionPath("M16.5 16H29m-3.5-3.5L29 16l-3.5 3.5"),
    "响应 y 向外传递",
  ],
  [
    "设计变量",
    variable + rect(17, 16, 13, 13, paper, blue) + mini(sliders, 16, 15, 0.46),
    "可调整的变量",
  ],
  [
    "固定参数",
    variable + mini(ring(16, 12, 8) + tile(5, 12, "acc", 21, 15), 14, 13, 0.59),
    "挂锁固定变量",
  ],
  ["共享变量", graph + text("x", 9, 11, 12), "同一变量分给两个节点"],
  [
    "耦合变量",
    ring(10, 16, 7.5) +
      ring(22, 16, 7.5, teal) +
      text("x", 9, 19.5, 11) +
      text("y", 23, 18.5, 11, teal),
    "相互关联的两个变量",
  ],
  [
    "变量映射",
    text("x", 8, 13.5, 14) +
      text("y", 22, 27, 14, teal) +
      p("M15 9h7v7m-2.8-2.8 2.8 2.8 2.8-2.8", amber, 1.85),
    "将 x 对应到 y",
  ],
]);
group(11, "工作流配置", [
  ["公式计算盒", portBox(p("M8 8v13h15", blue, 1.4) + p("M10 18q3 0 5-5t7-4", teal, 2) + dot(15, 13, 1.8, amber)), "曲线上的求值点表示公式计算"],
  [
    "自研程序计算盒",
    portBox(p("M11 10L7 15 11 20M20 10L24 15 20 20M17 8L14 22", teal, 2)),
    "端口内的程序代码",
  ],
  [
    "输入文件模板",
    doc(rect(3, 9, 12, 5, "url(#geoTop)", blue) + p("M3 18H15")),
    "文档中的待填字段",
  ],
  ["参数写入", transferSheet + actionPath("M2.5 22H16m-3.8-3.8L16 22l-3.8 3.8"), "写入文件字段"],
  ["结果提取", transferSheet + actionPath("M16 22h13m-3.8-3.8L29 22l-3.8 3.8"), "将结果从文档提取出来"],
  [
    "条件分支",
    graph + face("M9 16L15 10 21 16 15 22Z", "acc", "Left"),
    "菱形判断后分流",
  ],
  [
    "循环迭代",
    p("M6.5 13A10 10 0 0 1 24.5 9.5M25.5 19A10 10 0 0 1 7.5 22.5", teal, 2.2) +
      p("M21 5.2L25.2 9.8L19.6 11.6M11 26.8L6.8 22.2L12.4 20.4", teal, 2.0),
    "往复循环的两道箭头",
  ],
  [
    "断开连接",
    p("M3 16H11M21 16H29M17 5L12 13 20 19 15 27", danger, 2) +
      points(
        [
          [5, 16],
          [27, 16],
        ],
        blue,
        3,
      ),
    "两端口间的断裂线",
  ],
]);
group(12, "优化设置", [
  ["目标函数", target + text("ƒ", 24, 28, 17, blue), "函数与目标靶"],
  [
    "最小化",
    chart(p("M8 7Q17 37 27 7", teal, 2) + dot(17, 22, 3, orange)),
    "标记曲线谷底",
  ],
  [
    "最大化",
    chart(p("M8 22Q17 -8 27 22", teal, 2) + dot(17, 7, 3, orange)),
    "标记曲线峰顶",
  ],
  ["逼近指定值", ring(19, 16, 10.5) + ring(19, 16, 5.5, teal) + dot(19, 16, 2.3, orange) +
    actionPath("M2.5 16h11.8m-3.5-3.5 3.5 3.5-3.5 3.5", teal, 1.9), "箭头指向靶心"],
  ["等式约束", frame + text("=", 16, 23, 22), "严格相等"],
  ["不等式约束", frame + text("≤", 16, 23, 20), "单侧限制"],
  ["变量上下限", bounds + text("x", 16, 13, 12, teal), "两端限位约束变量区间"],
  [
    "收敛判据",
    chart(
      p("M7 5L11 20 15 12 19 17 23 15 28 16", teal, 2) +
        p("M7 16H28", amber, 1),
    ) + check,
    "振幅逐渐收敛到阈值",
  ],
]);
group(13, "采样、建模与分析", [
  ["生成样本", samplePlot + mini(star, 14, -1, 0.56), "星形标记生成新采样点"],
  ["追加样本", samplePlot + add, "样本集增加点位"],
  ["代理模型训练", chart(scatter + fit), "由散点拟合曲线"],
  ["模型预测", chart(fit + ring(26, 9, 3, orange)), "曲线末端预测值"],
  [
    "交叉验证",
    pair(grid(Array(9).fill(teal)), grid(Array(9).fill(blue))) + check,
    "轮换数据分组并验证",
  ],
  [
    "递进式代理优化",
    chart(p("M7 22H13V16H19V10H26", teal, 2.5) + mini(target, 17, -1, 0.5)),
    "逐级接近目标",
  ],
  [
    "优化历程图",
    chart(
      p("M7 7L11 13 14 10 18 18 22 16 27 22", blue, 2) +
        dot(27, 22, 2.5, orange),
    ),
    "目标随迭代变化",
  ],
  [
    "Pareto 前沿图",
    chart(scatter + p("M8 7Q10 24 27 23", orange, 2.4)),
    "标出解集的前沿边界",
  ],
]);
group(14, "通用状态角标", [
  [
    "未配置",
    status(text("?", 16, 23, 20, paper), "#687e97"),
    "问号表示缺少配置",
  ],
  ["待运行", status(fill("M12 9L23 16 12 23Z", paper)), "等待启动"],
  [
    "排队中",
    status(white("M10 9H22M10 23H22M11 10L21 22M21 10L11 22"), amber),
    "沙漏表示等待资源",
  ],
  [
    "运行中",
    status(white("M22 13A6.8 6.8 0 1 0 22 19.8M18 13H23V8"), teal),
    "旋转箭头表示正在执行",
  ],
  ["已暂停", status(white("M13 10V22M19 10V22"), amber), "双竖条表示挂起"],
  ["已完成", status(white("M9 16L14 21 23 11"), teal), "勾号表示完成"],
  [
    "运行失败",
    status(white("M16 9V17") + dot(16, 22, 1.7, paper), danger),
    "感叹号表示失败",
  ],
  [
    "已取消",
    status(white("M11 11L21 21M21 11L11 21"), "#687e97"),
    "叉号表示取消",
  ],
]);
group(15, "流程与方案操作", [
  [
    "学科耦合",
    pair(solid, chart(bars)) +
      actionPath("M18 5.5H26V12.5m-2.4-2.4 2.4 2.4 2.4-2.4M14 26.5H6V19.5m-2.4 2.4 2.4-2.4 2.4 2.4", teal, 1.75),
    "模型与数据双向关联",
  ],
  ["子流程", win(mini(graph, 7, 10, 0.53)), "容器中嵌套流程"],
  ["批量提交", queue + exportMark, "成批任务向外提交"],
  [
    "断点续算",
    p("M6 5V27", blue, 3) + play + dot(6, 16, 3, teal),
    "从记录点继续运行",
  ],
  ["失败重试", turn + text("!", 16, 21, 15, danger), "重新执行异常任务"],
  [
    "方案对比",
    pair(list, list) + actionPath("M17.5 6.5H28M24 3L28 6.5 24 10", teal, 1.85),
    "并列核对方案清单",
  ],
  [
    "最优参数回写",
    transferSheet + mini(star, 15.5, 0, 0.48) + actionPath("M29 22H16m3.8-3.8L16 22l3.8 3.8"),
    "将优选值返回参数文件",
  ],
  ["图表导出", chart(bars) + exportMark, "导出绘图结果"],
]);
group(16, "工作流界面", [
  [
    "项目树",
    p("M7 6V25H15M7 15H15", blue, 2) +
      tile(3, 3, "geo", 10, 6) +
      tile(15, 12, "teal", 11, 5) +
      tile(15, 22, "teal", 11, 5),
    "项目与子项的层级",
  ],
  [
    "工具箱",
    rect(10, 4, 12, 8, paper, blue) +
      tile(4, 10, "geo", 23, 15) +
      p("M5 17H27", blue) +
      rect(13, 14, 6, 6, orange, amber),
    "带提手和锁扣的工具箱",
  ],
  [
    "属性面板",
    win(p("M13 11V25M5 16H27M5 21H27") + p("M16 13H23M16 19H20", teal, 2)),
    "属性名与值分栏",
  ],
  [
    "日志窗口",
    win(p("M8 14H23M8 18H20M8 22H17", blue) + dot(23, 22, 1.7, orange)),
    "逐行日志与消息标记",
  ],
  ["分屏对比", split, "竖向分割窗口"],
  ["自动布局", graph + mini(star, 9, -1, 0.44), "自动整理流程节点"],
  [
    "节点对齐",
    p("M5 3V29", blue, 2) +
      [14, 20, 10].map((w, i) => tile(8, 4 + i * 9, "geo", w, 5)).join(""),
    "三个节点左对齐",
  ],
  [
    "等距分布",
    [3, 13, 23].map((x) => tile(x, 8, "teal", 5, 14)).join("") +
      p("M3 25H29M6 23V27M16 23V27M26 23V27"),
    "相等的中心间距",
  ],
  [
    "展开或折叠子流程",
    frame + p("M9 14L16 8 23 14M9 18L16 24 23 18", teal, 2),
    "双向折叠箭头",
  ],
  [
    "定位出错节点",
    graph + ring(24, 23, 6, danger) + dot(24, 23, 3, danger),
    "红圈定位流程异常",
  ],
]);
group(17, "优化算法", [
  [
    "算法库",
    [4, 12, 20]
      .map((x, i) =>
        tile(x, 5 + i * 2, i === 1 ? "teal" : "geo", 6, 19 - i * 2),
      )
      .join("") + p("M3 27H29", blue, 2),
    "并排算法手册",
  ],
  ["智能优化", target + mini(star, 16, -1, 0.5), "智能搜索目标"],
  ["算法自动选择", queue + check, "从算法列表选定一项"],
  ["参数自动调优", sliders + mini(star, 13, 0, 0.6), "自动调节参数滑块"],
  ["自适应边界", bounds + mini(turn, 9, 0, 0.43), "自动调整边界区间"],
  ["连续优化", chart(fit), "连续可变的函数"],
  [
    "离散优化",
    chart(
      points(
        [
          [9, 20],
          [14, 14],
          [19, 9],
          [25, 16],
        ],
        blue,
        2.6,
      ),
    ),
    "离散取值点",
  ],
  [
    "混合变量优化",
    chart(
      fit +
        points(
          [
            [10, 17],
            [15, 11],
            [22, 13],
          ],
          orange,
          2.4,
        ),
    ),
    "连续曲线和离散节点",
  ],
  [
    "终止条件",
    clock + badge(rect(22, 22, 5, 5, danger, danger, 0.2)),
    "满足条件后停止",
  ],
]);
group(18, "样本与建模", [
  ["样本清理", samplePlot + remove, "移除无效样本"],
  [
    "训练集与测试集划分",
    chart(
      points(sample.slice(0, 3)) +
        points(sample.slice(3), orange) +
        p("M19 5V24", blue),
    ),
    "按分隔线划分两组样本",
  ],
  ["自动选模", chart(fit) + check, "勾选拟合模型"],
  [
    "模型精度评价",
    chart(fit) + mini(target, 13, 12, 0.6),
    "检查拟合对目标的偏差",
  ],
  [
    "模型对比",
    chart(fit + p("M7 17Q15 22 27 6", orange, 2)),
    "比较两条拟合曲线",
  ],
  [
    "模型融合",
    chart(
      p("M7 6Q13 6 16 14T28 12M7 22Q12 22 16 14", teal, 2) +
        dot(16, 14, 2.6, orange),
    ),
    "两条曲线汇成一条",
  ],
]);
group(19, "任务调度", [
  [
    "远程提交",
    cloud + actionPath("M16 28V13m-4 4 4-4 4 4", teal, 2.15),
    "向云端上传任务",
  ],
  ["任务队列", queue, "首项高亮的任务列表"],
  ["运行选中节点", graph + start, "在选定节点启动"],
  [
    "单步执行",
    tile(3, 11, "geo", 8, 9) +
      tile(21, 11, "teal", 8, 9) +
      actionPath("M11.5 16H19.5M16 12.5L19.5 16 16 19.5", amber, 1.95),
    "向下一节点推进一步",
  ],
  [
    "资源占用",
    p("M4 23A12 12 0 0 1 28 23", teal, 4) +
      p("M16 22L23 12", amber, 2) +
      dot(16, 22, 3, blue),
    "负载仪表指针",
  ],
  [
    "异常信息",
    face("M16 3L30 27H2Z", "acc", "Left") + text("!", 16, 24, 17, danger),
    "警告三角与感叹号",
  ],
  [
    "获取远程结果",
    cloud + actionPath("M16 13v15m-4-4 4 4 4-4", teal, 2.15),
    "从云端下载结果",
  ],
]);
group(20, "方案选优", [
  [
    "初始方案",
    list +
      mini(
        fill("M6 5H26L20 12 26 19H6Z", teal) + p("M6 4V29", blue, 3),
        15,
        10,
        0.57,
      ),
    "起点旗帜表示基准方案",
  ],
  ["最优方案", list + mini(star, 11, 10, 0.64), "星标优选方案"],
  [
    "折中方案",
    list + dot(23, 22, 7, teal) + fill("M23 15A7 7 0 0 1 23 29Z", orange),
    "等分圆表示权衡",
  ],
  ["可行解", list + check, "满足约束的方案"],
  ["不可行解", list + remove, "未满足约束的方案"],
  [
    "约束违反量",
    chart(bars + p("M5 13H28", danger, 2) + fill("M14 6H18V12H14Z", danger)),
    "标尺上方标出超限量",
  ],
  [
    "筛选非支配解",
    funnel +
      points(
        [
          [10, 9],
          [16, 11],
          [22, 8],
        ],
        amber,
        2,
      ) +
      check,
    "漏斗保留前沿解",
  ],
  ["复算验证", turn + check, "重新计算并验证"],
]);
group(21, "统计图表", [
  ["二维散点图", samplePlot, "平面坐标中的样本点"],
  [
    "三维散点图",
    p("M14 3V21L3 27M14 21L28 28", blue, 1.7) +
      scatter +
      dot(18, 24, 2, orange),
    "三个空间坐标轴上的点云",
  ],
  [
    "折线图",
    chart(
      p("M8 20L14 10 20 17 27 7", teal, 2) +
        points(
          [
            [8, 20],
            [14, 10],
            [20, 17],
            [27, 7],
          ],
          blue,
        ),
    ),
    "按顺序连接数据点",
  ],
  [
    "饼图",
    dot(15, 17, 12, teal) +
      fill("M15 17L4 12A12 12 0 0 1 15 5Z", blue) +
      fill("M17 15V3A12 12 0 0 1 29 15Z", orange),
    "分区扇形表示占比",
  ],
  [
    "箱线图",
    chart(
      p("M17 4V24M12 4H22M12 23H22") +
        rect(11, 9, 12, 10, "url(#geoTop)", blue) +
        p("M11 14H23", teal, 2),
    ),
    "上下须与四分位箱体",
  ],
  [
    "小提琴图",
    chart(
      face(
        "M17 4C10 7 17 10 11 15S13 23 17 24C21 23 29 20 23 15S24 7 17 4Z",
        "teal",
        "Left",
      ) + p("M17 7V21", blue),
    ),
    "镜像密度轮廓",
  ],
  [
    "热力图",
    grid([0, 1, 2, 1, 3, 4, 2, 4, 3].map((i) => scale[i])),
    "色块编码数值高低",
  ],
]);
group(22, "优化分析图表", [
  [
    "主效应图",
    chart(
      p("M8 20L17 15 26 7", teal, 2) +
        points(
          [
            [8, 20],
            [17, 15],
            [26, 7],
          ],
          blue,
          2.5,
        ) +
        p("M6 14H28", amber, 1),
    ),
    "各水平均值与基准线",
  ],
  [
    "交互效应图",
    chart(p("M8 7L26 22", orange, 2.4) + p("M8 21L26 8", teal, 2.4)),
    "两因素趋势交叉",
  ],
  [
    "参数影响图",
    chart(p("M7 8H27M7 15H20M7 22H13", teal, 4)),
    "水平条按影响强度排序",
  ],
  [
    "相关矩阵图",
    grid([0, 1, 4, 1, 0, 3, 4, 3, 0].map((i) => scale[i])),
    "沿对角线对称的相关系数",
  ],
  [
    "响应面图",
    face("M3 12Q10 1 18 9T29 6L26 21Q20 30 13 21T3 25Z", "teal", "Left") +
      p("M4 18Q10 8 16 16T28 13M12 6L9 19M21 11L18 24", blue, 1.2),
    "带网格的起伏曲面",
  ],
  [
    "等高线图",
    '<g transform="rotate(-32 16 16) scale(1 .7)">' +
      ring(16, 23, 13) +
      ring(17, 23, 8, teal) +
      ring(18, 23, 4, orange) +
      "</g>",
    "同值闭合轮廓",
  ],
  [
    "三元相图",
    p("M16 3L29 26H3ZM10 15H22L16 26Z", blue) +
      points(
        [
          [16, 11],
          [10, 22],
          [21, 20],
        ],
        teal,
        2.2,
      ),
    "三角坐标内的组分点",
  ],
  [
    "平行坐标图",
    p("M5 5V27M12 5V27M20 5V27M27 5V27") +
      p("M5 10L12 22 20 13 27 18", teal, 2) +
      p("M5 20L12 12 20 22 27 7", orange, 2),
    "多轴连接同一方案",
  ],
  [
    "降维投影图",
    points([
      [6, 7],
      [12, 4],
      [17, 10],
      [25, 6],
    ]) +
      p("M6 10L10 23M17 13V23M25 9L22 23") +
      p("M4 25H28", teal, 2) +
      points(
        [
          [10, 25],
          [17, 25],
          [22, 25],
        ],
        orange,
      ),
    "高维点投到低维轴上",
  ],
  [
    "聚类散点图",
    chart(
      points(
        [
          [10, 8],
          [15, 10],
          [11, 13],
        ],
        teal,
        2.3,
      ) +
        points(
          [
            [20, 18],
            [26, 17],
            [23, 22],
          ],
          orange,
          2.3,
        ),
    ),
    "两簇相邻样本",
  ],
  [
    "预测值与真实值对比图",
    chart(
      p("M6 25L27 4", blue) +
        points(
          [
            [10, 18],
            [14, 20],
            [16, 12],
            [21, 13],
            [25, 6],
          ],
          orange,
        ),
    ),
    "点到对角线的距离表示预测偏差",
  ],
  [
    "残差图",
    chart(
      p("M5 15H29", blue) +
        p("M10 8V15M16 22V15M23 10V15", teal) +
        points(
          [
            [10, 8],
            [16, 22],
            [23, 10],
          ],
          orange,
        ),
    ),
    "零线两侧的误差",
  ],
]);
group(23, "图表交互", [
  [
    "框选数据点",
    samplePlot + rect(7, 8, 12, 14, "none", amber, 0),
    "框住部分样本",
  ],
  [
    "多图联动",
    pair(chart(bars), chart(fit)) +
      actionPath("M18 5.5H26V13m-2.4-2.4 2.4 2.4 2.4-2.4M14 26.5H6V19m-2.4 2.4 2.4-2.4 2.4 2.4", teal, 1.75),
    "两图联动更新",
  ],
  ["从图中定位方案", samplePlot + ring(16, 16, 6, orange), "圈出对应方案点"],
  [
    "显示数据标签",
    samplePlot + rect(14, 2, 16, 10, paper, blue) + text("12", 22, 10, 9),
    "散点上显示数值",
  ],
  ["切换坐标轴", chart(mini(turn, 4, 1, 0.8)), "交换横纵坐标"],
]);
group(24, "仿真后处理", [
  ["变形显示", beam, "弯曲后的梁"],
  ["变形前后对照", beam + p("M3 6H29V12H3Z", teal), "直梁轮廓和变形结果叠加"],
  [
    "等值面",
    solid + face("M2 17Q9 8 16 15T30 13L22 23Q17 26 10 20Z", "acc", "Left"),
    "穿过体内的等值曲面",
  ],
  [
    "切片",
    solid + face("M1 15L16 8 31 15 16 22Z", "teal", "Left"),
    "平面切过立体模型",
  ],
  [
    "流线",
    [0, 6, 12]
      .map((y, i) => pen.move(0, y, p("M3 10C11 -1 19 20 28 7", scale[i], 2.3)))
      .join(""),
    "连续弯曲的流动轨迹",
  ],
  [
    "矢量图",
    [0, 1, 2, 3, 4, 5]
      .map((i) =>
        pen.move(
          3 + (i % 3) * 9,
          5 + Math.floor(i / 3) * 13,
          p(
            i < 3 ? "M0 7L7 0M2 0H7V5" : "M0 0L7 7M2 7H7V2",
            i < 3 ? blue : teal,
            1.7,
          ),
        ),
      )
      .join(""),
    "不同位置的方向箭头",
  ],
  ["结果变量切换", field + syncMark, "云图叠加切换箭头"],
  ["色标设置", legend(4) + mini(sliders, 9, 4, 0.76), "分级色标与调节滑块"],
  [
    "极值标记",
    field + ring(22, 21, 3, paper) + ring(9, 10, 3, paper),
    "圈出场值两端",
  ],
  [
    "探针取值",
    field +
      p("M12 19L26 4", blue, 3) +
      dot(12, 19, 3, paper) +
      dot(12, 19, 1.6, blue),
    "探针尖端读取局部结果",
  ],
]);
group(25, "方案对比与动画", [
  ["双窗口视角同步", split + syncMark, "分屏窗口同步旋转"],
  ["统一色标", pair(field, field) + legend(13), "两个结果共享一条色标"],
  ["上一时间步", reverse(play) + p("M5 7V25", teal, 3), "向左回退一帧"],
  ["下一时间步", play + p("M27 7V25", teal, 3), "向右前进一帧"],
  ["动画播放", movie, "胶片中的播放键"],
  ["导出动画", movie + exportMark, "胶片与导出箭头"],
]);
