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

test("Each standard view has its own graphic", () => {
  const views = multibodyIcons.filter(
    (i) => i.group.includes("标准视图") && i.label.endsWith("视图"),
  );
  expect(new Set(views.map((i) => i.art)).size).toBe(7);
});
