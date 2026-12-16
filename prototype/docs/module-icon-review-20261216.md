# OPT 图标增补与标准视图修订

本轮依据《图标(1).txt》25 条意见和多体视图截图。原有 79 项保留标黄信息，新增 196 项分为 8 个工具入口、46 款软件和 142 个功能图标。评审页共 275 个 OPT 图标，五模块合计 446 个。新增内容只提供图标，未接入求解或软件调用。

运行 npm ci 和 npm run dev 后，在服务地址后加 /?review=modules#opt 进入 OPT。多体标准视图可在 /?review=modules#multibody 搜索“标准视图”。工作台与图标库共用立方体六面投影，统一以完整蓝色面标记方向。

## 标识核对

计算盒保持输入输出端口。11 项使用官网图形，41 项使用官网图形配产品缩写，14 项暂用简写，另有 5 个工具图形和 4 个格式或工具缩写。官网图形含网站图标和厂商标识，仍需与目标安装版本的产品图标核对。来源保存在 marks.json 及评审详情中。部分 SVG 内嵌位图，缩写使用文本。需固定显示效果时可使用 PNG。

暂用简写的 14 项为 Nastran、RecurDyn、SIGFit、SiPESC、AICFD、SYSWELD、FDS、ANSA、Smokeview、META、FieldView、Gnuplot、Pointwise、Gmsh。
