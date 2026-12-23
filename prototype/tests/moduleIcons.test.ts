import { expect, test } from "vitest";
import { optIcons } from "../src/features/module-review/opt";
import { multibodyIcons } from "../src/features/module-review/mechanics";

test("OPT additions keep spreadsheet priority separate and cover all 54 requested adapters", () => {
  const additions = optIcons.filter((i) => i.source.startsWith("图标(1).txt"));
  expect(additions).toHaveLength(196);
  expect(additions.some((i) => i.priority)).toBe(false);
  const adapters = additions.filter((i) => i.source.endsWith("第 4 条"));
  expect(adapters.filter((i) => i.group.endsWith("工具树"))).toHaveLength(8);
  expect(adapters).toHaveLength(54);
  expect(new Set(optIcons.map((i) => i.id)).size).toBe(optIcons.length);
  expect(new Set(optIcons.map((i) => i.art)).size).toBe(optIcons.length);
});

test("Calculation boxes use pictures with the software name outside the SVG", () => {
  const boxes = optIcons.filter((icon) => icon.group === "软件与脚本计算盒" ||
    icon.group.startsWith("计算盒 · ") || (icon.group === "工作流配置" && icon.label.endsWith("计算盒")));
  expect(boxes).toHaveLength(81);
  for (const icon of boxes) {
    expect(icon.label.replace(/计算盒.*$/, "").trim()).not.toBe("");
    expect(icon.art).not.toMatch(/<text\b|<foreignObject\b/i);
    expect(icon.meaning).not.toContain("缩写");
    if (icon.art.includes("<image")) {
      expect(icon.art).toContain('href="data:image/png;base64,');
      expect(icon.markUrl).toMatch(/^https:\/\//);
    } else {
      expect(icon.markUrl).toBeUndefined();
    }
  }
});
test("Each standard view has its own graphic", () => {
  const views = multibodyIcons.filter(
    (i) => i.group.includes("标准视图") && i.label.endsWith("视图"),
  );
  expect(new Set(views.map((i) => i.art)).size).toBe(7);
});
