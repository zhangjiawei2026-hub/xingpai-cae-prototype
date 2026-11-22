import { MODULES, MODULE_LABELS } from "../data/demo";
import { initialState } from "../data/demo";
import { demoNodeSetOwners } from "../types/domain";
import type { Action, WorkState } from "../types/domain";

export function reducer(state: WorkState, action: Action): WorkState {
  const current = state.models[state.model];
  const changed = (message: string) => ({
    logs: [...state.logs, message],
    notice: message,
  });
  switch (action.type) {
    case "module":
      return state.command
        ? state
        : {
            ...state,
            module: action.value,
            selection: null,
            selectedTree: "",
            notice: `当前模块：${MODULE_LABELS[MODULES.indexOf(action.value)]}`,
          };
    case "model":
      return state.command || !state.models[action.value]
        ? state
        : {
            ...state,
            model: action.value,
            step: "Initial",
            selectedTree: "",
            selection: null,
            notice: `当前模型：${action.value}`,
          };
    case "step":
      return state.command ||
        (action.value !== "Initial" &&
          !current.steps.some((step) => step.name === action.value))
        ? state
        : { ...state, step: action.value };
    case "tree":
      return { ...state, selectedTree: action.value };
    case "open": {
      if (
        state.command ||
        state.model === "Model-Empty" ||
        (action.id !== undefined &&
          !{
            nodeSet: current.sets,
            step: current.steps,
            domain: current.domains,
            load: current.loads ?? [],
          }[action.command].some((v) => v.id === action.id))
      ) return state;
      const nodeSetOwnerId = action.command !== "nodeSet" ? undefined
        : action.id === undefined ? action.nodeSetOwnerId
          : current.sets.find((set) => set.id === action.id)?.ownerId;
      return {
        ...state,
        module: nodeSetOwnerId ? demoNodeSetOwners[nodeSetOwnerId].module
          : ({ nodeSet: "Mesh", step: "Step", domain: "Optimization", load: "Load" } as const)[action.command],
        command: action.command,
        editingId: action.id,
        nodeSetOwnerId,
        selection: null,
        selectionResult: null,
      };
    }
    case "close":
      return {
        ...state,
        command: null,
        editingId: undefined,
        nodeSetOwnerId: undefined,
        selection: null,
        selectionResult: null,
        notice: "已取消编辑，演示数据未更改",
      };
    case "pick":
      return state.command !== action.session.owner || state.selection
        ? state
        : {
            ...state,
            selection: { ...action.session, ids: [...action.session.ids] },
            selectionResult: null,
          };
    case "toggle":
      return !state.selection
        ? state
        : {
            ...state,
            selection: {
              ...state.selection,
              ids: state.selection.ids.includes(action.id)
                ? state.selection.ids.filter((id) => id !== action.id)
                : [...state.selection.ids, action.id],
            },
          };
    case "pickCancel":
      return {
        ...state,
        selection: null,
        selectionResult: null,
        notice: "已取消拾取，保留原字段值",
      };
    case "pickConfirm":
      return !state.selection
        ? state
        : {
            ...state,
            selectionResult: {
              target: state.selection.target,
              ids: [...state.selection.ids],
            },
            selection: null,
          };
    case "consumeResult":
      return { ...state, selectionResult: null };
    case "addSet": {
      const { id, name, nodes } = action.value;
      const ownerId = state.nodeSetOwnerId;
      if (
        state.command !== "nodeSet" ||
        state.selection ||
        (state.editingId !== undefined && id !== state.editingId) ||
        current.sets.some((set) =>
          set.id !== state.editingId &&
          (set.id === id || (set.ownerId === ownerId && set.name === name))
        )
      )
        return state;
      const value = { id, name, nodes, ...(ownerId && { ownerId }) };
      return {
        ...state,
        models: {
          ...state.models,
          [state.model]: {
            ...current,
            sets: state.editingId
              ? current.sets.map((v) =>
                  v.id === state.editingId ? value : v,
                )
              : [...current.sets, value],
          },
        },
        command: null,
        editingId: undefined,
        nodeSetOwnerId: undefined,
        selectionResult: null,
        selectedTree: id,
        ...changed(
          `[演示] 已${state.editingId ? "更新" : "创建"}节点集合 ${name} · ${ownerId ? demoNodeSetOwners[ownerId].label : "模型级"} · ${nodes.length} 个节点`,
        ),
      };
    }
    case "addStep": {
      if (
        state.command !== "step" ||
        state.selection ||
        (state.editingId && action.value.id !== state.editingId)
      )
        return state;
      // IDs determine insertion; names remain editable display labels. Older
      // callers without an insertion target keep the previous append behavior.
      const insertAt = action.afterId === "initial"
        ? 0
        : action.afterId === undefined
          ? current.steps.length
          : current.steps.findIndex((step) => step.id === action.afterId) + 1;
      if (!state.editingId && action.afterId !== undefined &&
          action.afterId !== "initial" && insertAt === 0) return state;
      const steps = state.editingId
        ? current.steps.map((step) => step.id === state.editingId ? action.value : step)
        : [...current.steps.slice(0, insertAt), action.value, ...current.steps.slice(insertAt)];
      return {
        ...state,
        models: {
          ...state.models,
          [state.model]: {
            ...current,
            steps,
          },
        },
        step: action.value.name,
        command: null,
        editingId: undefined,
        selectionResult: null,
        selectedTree: action.value.id,
        ...changed(
          `[演示] 已${state.editingId ? "更新" : "创建"}分析步 ${action.value.name} · 未执行计算`,
        ),
      };
    }
    case "addDomain": {
      if (
        state.command !== "domain" ||
        state.selection ||
        (state.editingId && action.value.id !== state.editingId)
      )
        return state;
      return {
        ...state,
        models: {
          ...state.models,
          [state.model]: {
            ...current,
            domains: state.editingId
              ? current.domains.map((v) =>
                  v.id === state.editingId ? action.value : v,
                )
              : [...current.domains, action.value],
          },
        },
        command: null,
        editingId: undefined,
        selectionResult: null,
        selectedTree: action.value.id,
        ...changed(
          `[演示] 已${state.editingId ? "更新" : "创建"}设计域 ${action.value.name} · ${action.value.elements.length} 个演示单元`,
        ),
      };
    }
    case "saveLoad": {
      if (state.command !== "load" || state.selection ||
          (state.editingId && state.editingId !== action.value.id)) return state;
      const loads = current.loads ?? [];
      return {
        ...state,
        models: {
          ...state.models,
          [state.model]: {
            ...current,
            loads: state.editingId
              ? loads.map(load => load.id === state.editingId ? action.value : load)
              : [...loads, action.value],
          },
        },
        command: null,
        editingId: undefined,
        selectedTree: action.value.id,
        ...changed(`[演示] 已保存载荷草稿 ${action.value.name}，仅本次会话有效`),
      };
    }
    case "notice":
      return { ...state, notice: action.value };
    case "reset":
      return state.command || state.selection ? state : initialState();
  }
}
