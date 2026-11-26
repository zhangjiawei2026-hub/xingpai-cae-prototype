import {
  currentResult,
  datasets,
  layouts,
  resultGrid,
  structuralDemoSampler,
  type ResultReview,
} from "./resultState";
import {
  demoDensity,
  materialDisplays,
  materialRule,
  resultKinds,
  showDensity,
  topologyHistory,
  topologyTasks,
} from "./topologyResult";

export const demoProvenance = "SiPESC.PRE 原型示意数据";

export function resultSnapshot({
  kind,
  result,
  topology,
}: Pick<ResultReview, "kind" | "result" | "topology">) {
  const context = currentResult(result);
  const isTopology = kind === "topology";
  const task = topologyTasks[topology.task];
  const region = task.regions.find((item) => item.id === topology.region);
  const dataset = isTopology ? task.label : datasets[result.dataset].label;
  const layer = isTopology
    ? (region?.label ?? "示意设计域")
    : context.step.label;
  const point = isTopology
    ? `迭代 ${topology.iteration}${topology.iteration === task.final ? "（最终）" : ""}`
    : context.frame.label;
  const field = isTopology
    ? (materialDisplays.find(({ id }) => id === topology.display)?.label ??
      "密度")
    : [context.label, result.component].filter(Boolean).join(" / ");
  const clipping = result.cut
    ? `${result.plane} · 偏移 ${result.offset}% · ${result.flip ? "反向" : "正向"}`
    : "关闭";
  const layout =
    layouts.find((item) => item.id === result.layout)?.label ?? "单窗口";
  const probes = result.markers.reduce((count, pane) => count + pane.length, 0);
  const settings = [
    [isTopology ? "任务" : "结果数据", dataset],
    [isTopology ? "设计域" : "分析步", layer],
    [isTopology ? "当前迭代" : "帧或振型", point],
    [isTopology ? "材料显示" : "结果字段", field],
    ["剖切", clipping],
    ["布局", layout],
    ["会话探针数", String(probes)],
    ...(isTopology
      ? [
          ["阈值筛选", materialRule(topology.display, topology.threshold)],
          ["相对密度阈值", String(topology.threshold)],
        ]
      : [
          ["云图", result.cloud ? "显示" : "隐藏"],
          [
            "云图范围",
            result.range === "manual"
              ? `示意范围 ${result.minimum} 至 ${result.maximum}`
              : "自动范围",
          ],
          [
            "变形",
            result.deform
              ? result.scaleMode === "manual"
                ? `手动 ${result.scale}×`
                : "自动"
              : "关闭",
          ],
          [
            "显示方式",
            result.harmonic ? `简谐 · ${result.phase}°` : "常规线性",
          ],
        ]),
  ];
  const structuralSample = structuralDemoSampler(result);
  const cells = Array.from(
    { length: resultGrid.columns * resultGrid.rows },
    (_, index) => {
      const column = Math.floor(index / resultGrid.rows);
      const row = index % resultGrid.rows;
      const value = isTopology
        ? demoDensity(column, row, topology)
        : structuralSample(column, row);
      return {
        column: column + 1,
        row: row + 1,
        value,
        retained: !isTopology || showDensity(value, topology),
      };
    },
  );

  return {
    kind,
    title: resultKinds[kind],
    dataset,
    layer,
    point,
    field,
    clipping,
    threshold: isTopology ? topology.threshold : undefined,
    settings,
    cells,
    valueLabel: isTopology ? "相对密度（示意）" : "色阶输入（示意，无量纲）",
    objective: isTopology ? topologyHistory(topology, "objective") : null,
    constraint: isTopology ? topologyHistory(topology, "constraint") : null,
  };
}

export type ResultSnapshot = ReturnType<typeof resultSnapshot>;

export function resultCsv(snapshot: ResultSnapshot) {
  const rows = [
    [
      "数据性质",
      "结果类型",
      "数据或任务",
      "分析步或设计域",
      "帧或当前迭代",
      "字段或材料显示",
      "剖切设置",
      "相对密度阈值",
      "示意单元列",
      "示意单元行",
      snapshot.valueLabel,
      "材料显示筛选",
    ],
    ...snapshot.cells.map((cell) => [
      demoProvenance,
      snapshot.title,
      snapshot.dataset,
      snapshot.layer,
      snapshot.point,
      snapshot.field,
      snapshot.clipping,
      snapshot.threshold ?? "",
      cell.column,
      cell.row,
      cell.value.toFixed(snapshot.kind === "topology" ? 2 : 4),
      snapshot.kind === "topology" ? (cell.retained ? "显示" : "隐藏") : "",
    ]),
  ];
  return (
    "\uFEFF" +
    rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\r\n")
  );
}

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character] ?? character,
  );

export function resultHtml(snapshot: ResultSnapshot) {
  const values = snapshot.cells.map((cell) => cell.value);
  const shown = snapshot.cells.filter((cell) => cell.retained).length;
  const settings = snapshot.settings
    .map(
      ([label, value]) =>
        `<tr><th scope="row">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`,
    )
    .join("");
  const histories = [snapshot.objective, snapshot.constraint]
    .map((history) => {
      if (!history) return "";
      const rows = history.rows
        .map(
          ({ iteration, value, current }) =>
            `<tr><th scope="row">${iteration}${current ? " · 当前" : ""}</th><td>${value.toFixed(2)}</td></tr>`,
        )
        .join("");
      return `<section><h2>${escapeHtml(history.seriesLabel)}历史</h2><p>${escapeHtml(history.referenceLabel)} ${history.reference.toFixed(2)}</p><table><thead><tr><th scope="col">迭代</th><th scope="col">示意值</th></tr></thead><tbody>${rows}</tbody></table>${history.hasFinal ? "" : "<p>当前任务尚无已保存的最终迭代。</p>"}</section>`;
    })
    .join("");
  const title = `${snapshot.title}示意报告`;
  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(title)}</title><style>
body{margin:36px auto;padding:0 20px;max-width:760px;font:15px/1.65 system-ui,sans-serif;color:#26384e}
header{border-bottom:2px solid #236cba;margin-bottom:24px}h1{margin:0;font-size:28px}h2{margin:24px 0 8px;font-size:18px}
table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:8px 12px;border-bottom:1px solid #dce5ee}th{font-weight:600;background:#f5f8fc}
</style></head><body><header><h1>${escapeHtml(title)}</h1><p>${demoProvenance} · 会话内结果快照</p></header>
<section><h2>结果设置</h2><table><tbody>${settings}</tbody></table></section>
<section><h2>示意网格统计</h2><p>共 ${snapshot.cells.length} 个示意单元${snapshot.kind === "topology" ? `，${shown} 个通过当前材料显示筛选` : ""}。${escapeHtml(snapshot.valueLabel)} ${Math.min(...values).toFixed(2)} 至 ${Math.max(...values).toFixed(2)}。</p></section>
${histories}</body></html>`;
}

export function downloadResult(
  snapshot: ResultSnapshot,
  format: "csv" | "html",
) {
  const csv = format === "csv";
  const file = new Blob([csv ? resultCsv(snapshot) : resultHtml(snapshot)], {
    type: csv ? "text/csv;charset=utf-8" : "text/html;charset=utf-8",
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = `SiPESC-PRE-${snapshot.title}-${csv ? "示意数据" : "示意报告"}.${format}`;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
  }
}
