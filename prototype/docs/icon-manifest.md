# 图标状态清单 · v0.3

首批最终清单尚未提供，以下不是已确认的专业图标交付。专业语义图标集中在 `src/components/CAEIcon.tsx`（样式 `CAEIcon.module.css`，配色 `src/styles/tokens.css` 中的 `--ci-*`），均为本轮原型占位，语义待专业复核。

## 视觉规则（原型设计决策）

- 共用 32×32 viewBox，等轴测风格：高饱和三面明暗（顶面浅、左面中、右面深）+ 半透明同色描边；前立棱与顶面前棱用白色高光表现受光边；网格线为白色线框。
- 分析步用三个阶段标记与时间轴表达执行顺序。
- 质感（参考 Dribbble/Behance 上等轴测图标集的常见做法，未复制具体作品）：统一左上光源，三面使用渐变而非纯色；几何体使用同色系深蓝描边（`--ci-geo-ink`）；顶面前棱内侧加白色高光；20px 及以上为落地物体（部件、网格、节点、种子、装配、材料）加柔和投影；材料球、节点与角标使用径向/纵向渐变。渐变按实例生成，CSS 通过 `--cig-*` 引用，缺失时回退到纯色 token。
- 色彩分类：几何/网格为蓝，材料/截面为紫，分析步/优化历程为青绿，载荷/约束为橙红，选中对象（节点、种子、设计域）为琥珀。
- 光学尺寸：描边按屏幕像素保持清晰（大图标 1.35px，小图标 1.15px）；小于 20px 时省略细节线。
- 动作角标（右下圆形）：add 新建、edit 编辑、manage 管理、delete 删除（红）、move 平移、rotate 旋转、view 显示/隐藏、assign 指派。角标表达动作，主体表达对象。
- 视口工具条与视图方向面板统一使用 CAEIcon（等轴测、适合窗口与 Ribbon 同图标），不再使用通用线性图标。
- Figma 基线中的待接入命令保留彩色图标，以 aria-disabled 和 title 标记；点击仅说明未接入原因，不执行命令。操作会话锁定时使用原生 disabled。

## 对象图标

| 名称 | 演示语义 | 来源/状态 |
| --- | --- | --- |
| part | 部件 | 本轮 SVG 占位；待确认 |
| instance | 装配实例 | 本轮 SVG 占位；待确认 |
| material | 材料样片 | 本轮 SVG 占位；待确认 |
| section | 截面（I 形截面示意） | 本轮 SVG 占位；待确认 |
| step | 分析步（三个阶段与时间方向） | 本轮 SVG 占位；待确认 |
| interaction | 相互作用/接触面 | 本轮 SVG 占位；待确认 |
| load | 载荷（分布力示意） | 本轮 SVG 占位；待确认 |
| boundary | 边界条件（固定支座示意） | 本轮 SVG 占位；待确认 |
| nodes | 节点集合（所选节点为琥珀色，其余节点为灰色） | 本轮 SVG 占位；待确认 |
| elements | 单元集合 | 本轮 SVG 占位；待确认 |
| mesh | 网格生成 | 本轮 SVG 占位；待确认 |
| seed | 种子布置 | 本轮 SVG 占位；待确认 |
| elementType | 单元类型（四面体示意） | 本轮 SVG 占位；待确认 |
| domain | 设计域/优化对象 | 本轮 SVG 占位；待确认 |
| task | 优化任务（目标收敛曲线） | 本轮 SVG 占位；待确认 |
| fit | 适合窗口 | 本轮 SVG 占位；待确认 |
| iso | 等轴测视图 | 本轮 SVG 占位；待确认 |
| treePanel | 模型树面板开关 | 本轮 SVG 占位；待确认 |
| logPanel | 信息窗口面板开关 | 本轮 SVG 占位；待确认 |
| viewIso / viewTop / viewFront / viewRight | 视图方向（立方体，观察面为蓝，其余面浅灰；等轴测三面全亮） | 本轮 SVG 占位；待确认 |
| viewBack / viewLeft / viewBottom | 相反方向使用淡蓝面与虚线边区分 | 按 R18 标准视图入口补齐的原型图标 |
| zoomIn / zoomOut | 视口放大/缩小（放大镜） | 本轮 SVG 占位；待确认 |
| wireframe | 显示三角面边线（三角剖分立方体） | 本轮 SVG 占位；待确认 |
| box | 旧名称，等同 part | 兼容别名 |

通用界面动作（关闭、搜索、展开、模型树/信息窗口开关等）来自 npm `lucide-react`，遵循包内 ISC 许可，不冒充专业 CAE 图标。模型树子对象仍复用通用 Box/Folder 标记。应用标志亦为临时几何标记，并非品牌标志交付。

## 结果模块图标 · R07 工作台评审

| 组合 | 图标命名 | 识别方式 |
| --- | --- | --- |
| 显示模式 | resultLinear / resultHarmonic | 蓝色轴线与线性、简谐曲线，琥珀采样点 |
| 网格结果 | resultContour / resultDeform / resultCut / resultLegend | 蓝灰立体网格、色阶面、原形虚线与剖切面 |
| 帧与动画 | resultPrev / resultPlay / resultPause / resultNext / resultStop | 浅色底座和蓝色实心轮廓 |
| 查找关键位置 | resultProbe / resultClear / resultMax / resultMin | 网格及选中点、删除角标和曲线端点 |
| 输出与公式 | resultExport / resultReport / resultFormula | 蓝白叠层纸张、导出箭头、报告柱形和函数符号 |
| 窗口布局 | resultSide / resultThree / resultFour / resultSingle | 与既有面板图标共用蓝色填充和可辨识分栏 |

22 项仍为原型语义评审稿。结果模块上下文栏的「图标与状态」提供默认、适用的选中态和禁用态对照。

## R18 增补图标

| 范围 | 图标命名 | 识别方式 |
| --- | --- | --- |
| 材料显示 | topologyDensity / topologyRetained / topologyRemoved | 色阶格、保留轮廓和移除格 |
| 评价与阈值 | topologyObjective / topologyConstraint / topologyThresholdReset | 目标曲线、带限制线的约束历史和阈值复位 |
| 装配与相互作用 | transfer / surface / referencePoint / connector | 位置箭头、方盒单面高亮、局部坐标轴和两端点连接单元 |
| 载荷与边界 | pointForce / pressure / gravity / boundary / velocity / acceleration / temperature | 点载荷、面压力、重力和四种边界条件 |
| 约束 | contactPair / tie | 面内相向箭头和对应点连线 |
| 分析及优化 | massScaling / smooth | 砝码与乘号、由粗糙至圆滑的轮廓 |

新增 SVG 延续原工作台的 32×32 图标网格与语义色，状态随 Ribbon 命令呈现。其余入口按功能语义复用既有图形或角标。

## 11 月 19 日评审修改

模块命令与候选图标的映射见 `src/features/ribbon/modelingRibbon.ts`。对象创建按钮使用无加号的主体图标，管理器使用共用底图与对象角标，位移动作共用实例主体。结构结果使用同一视觉规格的云图、变形与剖切大图标开关。目标历史与约束历史补齐参考线。新增图形见工作台，独立图标库保留为 R18 原版参考。
