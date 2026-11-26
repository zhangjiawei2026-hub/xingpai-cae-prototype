import { describe, expect, it } from "vitest";
import { reducer } from "../src/app/reducer";
import { initialState } from "../src/data/demo";
import type { Action, SelectionSession } from "../src/types/domain";
const open = () =>
  reducer(initialState(), { type: "open", command: "nodeSet" });
const session: SelectionSession = {
  owner: "nodeSet",
  target: "nodes",
  entity: "Node",
  ids: [1],
};
const add: Action = {
  type: "addSet",
  value: { id: "new", name: "Set-review", nodes: [1, 2] },
};
describe("工作区状态边界", () => {
  it("命令和拾取期间拒绝重置，结束命令后允许恢复", () => {
    const editing = open();
    expect(reducer(editing, { type: "reset" })).toBe(editing);
    const picking = reducer(editing, { type: "pick", session });
    expect(reducer(picking, { type: "reset" })).toBe(picking);
    const saved = reducer(editing, add);
    expect(reducer(saved, { type: "reset" }).models).toEqual(initialState().models);
  });
  it("拾取取消不生成对象，且不修改进入时传入的选择", () => {
    const picking = reducer(open(), { type: "pick", session });
    const changed = reducer(picking, { type: "toggle", id: 2 });
    expect(session.ids).toEqual([1]);
    expect(changed.selection?.ids).toEqual([1, 2]);
    const canceled = reducer(changed, { type: "pickCancel" });
    expect(canceled.selection).toBeNull();
    expect(canceled.selectionResult).toBeNull();
    expect(canceled.models["Model-1"].sets).toEqual(
      initialState().models["Model-1"].sets,
    );
  });
  it("确认结果带回正确目标，消费后不泄漏到后续字段", () => {
    const picking = reducer(open(), { type: "pick", session });
    const confirmed = reducer(picking, { type: "pickConfirm" });
    expect(confirmed.selectionResult).toEqual({ target: "nodes", ids: [1] });
    expect(
      reducer(confirmed, { type: "consumeResult" }).selectionResult,
    ).toBeNull();
  });
  it("再次点击同一对象取消选中", () => {
    const picking = reducer(open(), { type: "pick", session });
    expect(reducer(picking, { type: "toggle", id: 1 }).selection?.ids).toEqual(
      [],
    );
  });
  it("未发起命令、错误 owner 或选择中不能提交", () => {
    const state = initialState();
    expect(reducer(state, add)).toBe(state);
    expect(
      reducer(open(), {
        type: "pick",
        session: { ...session, owner: "domain" },
      }).selection,
    ).toBeNull();
    const picking = reducer(open(), { type: "pick", session });
    expect(reducer(picking, add)).toBe(picking);
  });
  it("活动命令锁定模型、模块和分析步上下文", () => {
    const state = open();
    expect(reducer(state, { type: "model", value: "Model-Empty" })).toBe(state);
    expect(reducer(state, { type: "module", value: "Step" })).toBe(state);
    expect(reducer(state, { type: "step", value: "Initial" })).toBe(state);
  });
  it("提交只修改当前模型并释放命令，不改变基线", () => {
    const state = open();
    const next = reducer(state, add);
    expect(next.models["Model-1"].sets).toHaveLength(2);
    expect(next.models["Model-Empty"]).toBe(state.models["Model-Empty"]);
    expect(state.models["Model-1"].sets).toHaveLength(1);
    expect(next.command).toBeNull();
    expect(next.selectedTree).toBe("new");
  });
  it("空模型不能发起演示创建命令", () => {
    const state = reducer(initialState(), {
      type: "model",
      value: "Model-Empty",
    });
    expect(reducer(state, { type: "open", command: "domain" })).toBe(state);
  });
  it("取消表单清空选择与回传结果，随后命令切换到合适模块", () => {
    const canceled = reducer(reducer(open(), { type: "pick", session }), {
      type: "close",
    });
    expect(canceled.command).toBeNull();
    expect(canceled.selection).toBeNull();
    const next = reducer(canceled, { type: "open", command: "domain" });
    expect(next.module).toBe("Optimization");
    expect(next.selectionResult).toBeNull();
  });
});

describe("已有对象编辑", () => {
  it("载荷草稿可从树按 ID 编辑、取消和更新，且按模型隔离", () => {
    const initial = initialState();
    const creation = reducer(initial, { type: "open", command: "load" });
    const draft = {
      id: "load-1", name: "Review-load", stepId: "", region: "fixture",
      cf1: "12.5", cf2: "", cf3: "", follow: false,
    };
    const saved = reducer(creation, { type: "saveLoad", value: draft });
    expect(saved.module).toBe("Load");
    expect(saved.command).toBeNull();
    expect(saved.selectedTree).toBe(draft.id);
    expect(saved.models["Model-Empty"].loads).toBeUndefined();
    const editing = reducer(saved, { type: "open", command: "load", id: draft.id });
    expect(reducer(editing, { type: "close" }).models).toBe(saved.models);
    const updated = { ...draft, cf1: "20" };
    expect(reducer(editing, { type: "saveLoad", value: updated }).models["Model-1"].loads).toEqual([updated]);
    expect(reducer(saved, { type: "open", command: "load", id: "stale" })).toBe(saved);
  });
  it("取消保留原对象，保存按 ID 替换且不新增", () => {
    const original = initialState();
    const editing = reducer(original, {
      type: "open",
      command: "nodeSet",
      id: "fixture",
    });
    expect(reducer(editing, { type: "close" }).models).toBe(original.models);
    const saved = reducer(editing, {
      type: "addSet",
      value: { id: "fixture", name: "Changed", nodes: [8] },
    });
    expect(saved.models["Model-1"].sets).toEqual([
      { id: "fixture", name: "Changed", nodes: [8] },
    ]);
    expect(original.models["Model-1"].sets[0].name).toBe("Fixture-nodes");
    expect(saved.editingId).toBeUndefined();
  });
  it("拒绝不存在的对象及提交 ID 错配", () => {
    const state = initialState();
    expect(
      reducer(state, { type: "open", command: "domain", id: "fixture" }),
    ).toBe(state);
    const editing = reducer(state, {
      type: "open",
      command: "nodeSet",
      id: "fixture",
    });
    expect(reducer(editing, add)).toBe(editing);
  });
});

describe("节点集合归属", () => {
  const value = (id: string, name = "Shared-name") => ({
    id,
    name,
    nodes: [1, 2],
  });

  it("部件与装配可保存同名集合，同一归属的名称和同一模型的 ID 保持唯一", () => {
    const part = reducer(initialState(), {
      type: "open",
      command: "nodeSet",
      nodeSetOwnerId: "part",
    });
    expect(part.module).toBe("Part");
    const partSaved = reducer(part, { type: "addSet", value: value("part-set") });
    const assembly = reducer(partSaved, {
      type: "open",
      command: "nodeSet",
      nodeSetOwnerId: "instance",
    });
    expect(assembly.module).toBe("Assembly");
    expect(reducer(assembly, { type: "addSet", value: value("part-set") })).toBe(assembly);
    const saved = reducer(assembly, { type: "addSet", value: value("instance-set") });
    expect(saved.models["Model-1"].sets).toEqual([
      initialState().models["Model-1"].sets[0],
      { ...value("part-set"), ownerId: "part" },
      { ...value("instance-set"), ownerId: "instance" },
    ]);
    expect(saved.nodeSetOwnerId).toBeUndefined();
    const duplicate = reducer(saved, {
      type: "open",
      command: "nodeSet",
      nodeSetOwnerId: "instance",
    });
    expect(reducer(duplicate, { type: "addSet", value: value("duplicate") })).toBe(duplicate);
  });

  it("从树编辑保留已存归属，旧集合和全局入口保持模型级", () => {
    const scoped = reducer(
      reducer(initialState(), { type: "open", command: "nodeSet", nodeSetOwnerId: "part" }),
      { type: "addSet", value: value("owned") },
    );
    const otherModule = reducer(scoped, { type: "module", value: "Assembly" });
    const edit = reducer(otherModule, { type: "open", command: "nodeSet", id: "owned" });
    expect(edit.module).toBe("Part");
    expect(edit.nodeSetOwnerId).toBe("part");
    const canceled = reducer(edit, { type: "close" });
    expect(canceled.models).toBe(scoped.models);
    expect(canceled.nodeSetOwnerId).toBeUndefined();
    const renamed = reducer(edit, { type: "addSet", value: value("owned", "Renamed") });
    expect(renamed.models["Model-1"].sets[1]).toEqual({
      ...value("owned", "Renamed"),
      ownerId: "part",
    });
    const legacy = reducer(otherModule, { type: "open", command: "nodeSet", id: "fixture" });
    expect(legacy.nodeSetOwnerId).toBeUndefined();
    const model = reducer(otherModule, { type: "open", command: "nodeSet" });
    expect(model.module).toBe("Mesh");
    const modelSaved = reducer(model, { type: "addSet", value: value("model-set") });
    expect(modelSaved.models["Model-1"].sets[2]).toEqual(value("model-set"));
  });
});


describe("分析步按来源位置插入", () => {
  const step = (id: string) => ({ id, name: id, procedure: "静力，通用", nonlinear: false, increment: "auto" as const, initial: "", min: "", max: "", iterations: "" });
  it("支持 Initial 后、中间和默认末尾插入，不修改原列表", () => {
    let state = initialState();
    const save = (id: string, afterId?: string) => {
      const previous = state;
      state = reducer(reducer(state, { type: "open", command: "step" }), { type: "addStep", value: step(id), afterId });
      expect(previous.models["Model-1"].steps.some(s => s.id === id)).toBe(false);
    };
    save("A"); save("B"); save("first", "initial"); save("middle", "A");
    expect(state.models["Model-1"].steps.map(s => s.id)).toEqual(["first", "A", "middle", "B"]);
    expect(state.models["Model-Empty"].steps).toEqual([]);
  });
  it("无效插入目标被拒绝，编辑已有步骤保留位置", () => {
    const base = reducer(reducer(initialState(), { type: "open", command: "step" }), { type: "addStep", value: step("A") });
    const creating = reducer(base, { type: "open", command: "step" });
    expect(reducer(creating, { type: "addStep", value: step("B"), afterId: "missing" })).toBe(creating);
    const editing = reducer(base, { type: "open", command: "step", id: "A" });
    const saved = reducer(editing, { type: "addStep", value: { ...step("A"), name: "Renamed" }, afterId: "missing" });
    expect(saved.models["Model-1"].steps).toEqual([{ ...step("A"), name: "Renamed" }]);
  });
});
