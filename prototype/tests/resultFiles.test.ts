import { describe, expect, it } from "vitest";

import {
  demoProvenance,
  resultCsv,
  resultHtml,
  resultSnapshot,
} from "../src/features/results/resultFiles";
import {
  initialResult,
  resultGrid,
  structuralDemoSampler,
} from "../src/features/results/resultState";
import {
  demoDensity,
  initialTopology,
  topologyHistory,
} from "../src/features/results/topologyResult";

describe("拓扑示意历史", () => {
  it("跟随设计域与已保存的迭代，单独标记当前迭代", () => {
    const state = { ...initialTopology(), region: "local", iteration: 5 };
    const objective = topologyHistory(state, "objective");
    const constraint = topologyHistory(state, "constraint");
    expect(objective?.region).toBe("局部设计域（示例）");
    expect(objective?.rows.map((row) => row.iteration)).toEqual([0, 5, 10, 20]);
    expect(objective?.rows.filter((row) => row.current)).toEqual([
      { iteration: 5, value: 0.83, current: true },
    ]);
    expect(objective?.reference).toBe(0.6);
    expect(constraint?.rows[0].value).toBeGreaterThan(constraint!.reference);
    expect(constraint?.rows.at(-1)?.value).toBeLessThan(constraint!.reference);
  });

  it("中间任务的历史不扩展到不存在的最终迭代", () => {
    const history = topologyHistory(
      initialTopology("intermediate"),
      "objective",
    );
    expect(history?.hasFinal).toBe(false);
    expect(history?.rows.map((row) => row.iteration)).toEqual([0, 4, 8]);
  });
});

describe("结果文件快照", () => {
  it("结构 CSV 复用当前视图示意色阶输入，报告记录当前剖切", () => {
    const result = initialResult();
    result.phase = 90;
    result.cut = true;
    result.plane = "XZ";
    result.offset = 5;
    result.flip = true;
    const snapshot = resultSnapshot({
      kind: "structural",
      result,
      topology: initialTopology(),
    });
    const csv = resultCsv(snapshot);
    expect(snapshot.cells).toHaveLength(resultGrid.rows * resultGrid.columns);
    expect(snapshot.cells[0].value).toBe(structuralDemoSampler(result)(0, 0));
    expect(csv.startsWith("\uFEFF")).toBe(true);
    expect(csv.split("\r\n")).toHaveLength(49);
    expect(csv).toContain(demoProvenance);
    expect(csv).toContain("色阶输入（示意，无量纲）");
    expect(resultHtml(snapshot)).toContain("XZ · 偏移 5% · 反向");
    expect(resultHtml(snapshot)).not.toContain("归一化目标值历史");
  });

  it("拓扑 CSV 保留材料显示筛选状态，报告包含当前任务的历史", () => {
    const topology = {
      ...initialTopology("intermediate"),
      display: "removed" as const,
    };
    const snapshot = resultSnapshot({
      kind: "topology",
      result: initialResult(),
      topology,
    });
    const csv = resultCsv(snapshot);
    expect(csv).toContain("相对密度（示意）");
    expect(snapshot.cells[0].value).toBe(demoDensity(0, 0, topology));
    expect(snapshot.cells[0].retained).toBe(false);
    const report = resultHtml(snapshot);
    expect(report).toContain(demoProvenance);
    expect(report).toContain("约束示意值历史");
    expect(report).toContain("当前任务尚无已保存的最终迭代。");
    expect(report).toContain("8 · 当前");
    expect(report).not.toContain("<script");
  });
});
