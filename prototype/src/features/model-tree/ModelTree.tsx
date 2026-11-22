import { moveFocus } from "../../components/keyboard";
import { rememberDialogTrigger } from "../../components/dialogFocus";
import { useEffect, useState, useRef } from "react";
import {
  Search,
  ChevronDown,
  ChevronRight,
  MoreHorizontal,
  Box,
  Folder,
  Layers,
  X,
  Workflow,
} from "lucide-react";
import { useStore } from "../../app/Store";
import { CAEIcon, type CAEIconName } from "../../components/CAEIcon";
import { demoNodeSetOwners } from "../../types/domain";
import type { Command, NodeSetOwnerId } from "../../types/domain";
import { objectCommands } from "../ribbon/modelingRibbon";
import s from "../workspace/Workspace.module.css";
interface TreeObject {
  id: string;
  name: string;
  branch?: {
    label: string;
    icon: CAEIconName;
    items: ReadonlyArray<{ id: string; name: string }>;
  };
}
interface MenuAction {
  command?: Command;
  editingId?: string;
  nodeSetOwnerId?: NodeSetOwnerId;
}
interface Group {
  id: string;
  label: string;
  icon: CAEIconName;
  command?: Command;
  children: TreeObject[];
}
export interface TreeViewState {
  style: "original" | "compact";
  tab: "model" | "result";
  search: string;
  expanded: string[];
}
export const initialTreeView = (): TreeViewState => ({
  style: "original",
  tab: "model",
  search: "",
  expanded: ["parts", "sets", "steps", "loads", "optimization", "task"],
});
export function ModelTree({
  onClose,
  onOpenResults,
  viewState,
  onViewChange,
}: {
  onClose: () => void;
  onOpenResults: () => void;
  viewState: TreeViewState;
  onViewChange: (changes: Partial<TreeViewState>) => void;
}) {
  const { state, dispatch } = useStore();
  const treeRef = useRef<HTMLDivElement>(null);
  const focusedId = useRef("");
  const revealedSetId = useRef("");
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTrigger = useRef<HTMLElement | null>(null);
  const model = state.models[state.model],
    empty = state.model === "Model-Empty";
  const { style: treeStyle, tab, search, expanded } = viewState;
  const setTab = (tab: TreeViewState["tab"]) => onViewChange({ tab });
  const setSearch = (search: string) => onViewChange({ search });
  const setExpanded = (expanded: string[]) => onViewChange({ expanded });
  const [menu, setMenu] = useState<
    (MenuAction & { x: number; y: number }) | null
  >(null);
  useEffect(() => {
    if (menu)
      menuRef.current
        ?.querySelector<HTMLButtonElement>("button:not(:disabled)")
        ?.focus();
  }, [menu]);
  useEffect(() => {
    const close = () => setMenu(null),
      escape = (e: KeyboardEvent) => {
        if (e.key === "Escape" && menu) {
          close();
          menuTrigger.current?.focus();
        }
      };
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);
  const selectedOwnerId = model.sets.find(
    (set) => set.id === state.selectedTree,
  )?.ownerId;
  useEffect(() => {
    if (!selectedOwnerId || revealedSetId.current === state.selectedTree)
      return;
    revealedSetId.current = state.selectedTree;
    const groupId = selectedOwnerId === "part" ? "parts" : "assembly";
    const missing = [groupId, selectedOwnerId].filter(
      (id) => !expanded.includes(id),
    );
    if (missing.length) onViewChange({ expanded: [...expanded, ...missing] });
  }, [expanded, onViewChange, selectedOwnerId, state.selectedTree]);
  const ownedSets = (id: NodeSetOwnerId, name: string): TreeObject => ({
    id,
    name,
    branch: {
      label: `${demoNodeSetOwners[id].label} 节点集合`,
      icon: "nodes",
      items: model.sets.filter((set) => set.ownerId === id),
    },
  });
  const groups: Group[] = [
    {
      id: "parts",
      label: "部件",
      icon: "part",
      children: empty
        ? []
        : [ownedSets("part", `${demoNodeSetOwners.part.label} · 安装支架`)],
    },
    { id: "materials", label: "材料", icon: "material", children: [] },
    { id: "sections", label: "截面", icon: "section", children: [] },
    {
      id: "assembly",
      label: "装配",
      icon: "instance",
      children: empty
        ? []
        : [ownedSets("instance", demoNodeSetOwners.instance.label)],
    },
    {
      id: "steps",
      label: "分析步",
      icon: "step",
      command: "step",
      children: [
        { id: "initial", name: "Initial" },
        ...model.steps.map((v) => ({ id: v.id, name: v.name })),
      ],
    },
    {
      id: "interactions",
      label: "相互作用",
      icon: "interaction",
      children: [],
    },
    {
      id: "loads",
      label: "载荷",
      icon: "load",
      command: "load",
      children: model.loads ?? [],
    },
    { id: "boundaries", label: "边界条件", icon: "boundary", children: [] },
    {
      id: "sets",
      label: "节点集合",
      icon: "nodes",
      command: "nodeSet",
      children: model.sets.filter((set) => !set.ownerId),
    },
    { id: "elements", label: "单元集合", icon: "elements", children: [] },
    {
      id: "optimization",
      label: "优化任务",
      icon: "task",
      command: "domain",
      children: empty
        ? []
        : [
            {
              id: "task",
              name: "Task-1 · 拓扑优化",
              branch: {
                label: "Task-1 设计域",
                icon: "domain",
                items: model.domains,
              },
            },
          ],
    },
  ];
  const searchTerm = search.toLowerCase();
  const nameMatches = (name: string) => name.toLowerCase().includes(searchTerm);
  const childMatches = (child: TreeObject) =>
    nameMatches(child.name) ||
    child.branch?.items.some((item) => nameMatches(item.name));
  const matches = (group: Group) =>
    nameMatches(group.label) || group.children.some(childMatches);
  const editCommand = (id: string) => {
    const items = {
      nodeSet: model.sets,
      step: model.steps,
      load: model.loads ?? [],
      domain: model.domains,
    };
    return (Object.keys(items) as Command[]).find((command) =>
      items[command].some((item) => item.id === id),
    );
  };
  const editObject = (id: string, trigger: HTMLElement) => {
    const command = editCommand(id);
    if (!command) return;
    rememberDialogTrigger(trigger);
    dispatch({ type: "open", command, id });
  };
  const openMenu = (
    trigger: HTMLElement,
    action: MenuAction = {},
    point?: { x: number; y: number },
  ) => {
    if (empty || state.command) return;
    menuTrigger.current = trigger;
    const rect = trigger.getBoundingClientRect();
    setMenu({
      x: point?.x ?? rect.left,
      y: point?.y ?? rect.bottom,
      ...action,
    });
  };
  const openObjectMenu = (
    trigger: HTMLElement,
    point?: { x: number; y: number },
  ) => {
    const id = trigger.dataset.id!;
    const editing = editCommand(id);
    const nodeSetOwnerId = id === "part" || id === "instance" ? id : undefined;
    const command =
      editing ??
      (nodeSetOwnerId
        ? "nodeSet"
        : groups.find((group) => group.id === id)?.command);
    if (!command) return false;
    openMenu(
      trigger,
      { command, editingId: editing ? id : undefined, nodeSetOwnerId },
      point,
    );
    return true;
  };
  useEffect(() => {
    const items = Array.from(
      treeRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="treeitem"]',
      ) ?? [],
    );
    const current =
      items.find((item) => item.dataset.id === focusedId.current) ?? items[0];
    items.forEach((item) => {
      item.tabIndex = item === current ? 0 : -1;
    });
    if (current) focusedId.current = current.dataset.id ?? "";
  });
  return (
    <aside
      className={s.sidebar}
      aria-label="模型导航"
      data-tree-style={treeStyle}
    >
      <div className={s.treeTabs}>
        <div
          className={s.treeTabList}
          role="tablist"
          aria-label="导航树类型"
          onKeyDown={(e) => moveFocus(e, "tab")}
        >
          <button
            role="tab"
            aria-selected={tab === "model"}
            tabIndex={tab === "model" ? 0 : -1}
            aria-controls="tree-panel"
            id="model-tab"
            onClick={() => setTab("model")}
          >
            模型
          </button>
          <button
            role="tab"
            aria-selected={tab === "result"}
            tabIndex={tab === "result" ? 0 : -1}
            aria-controls="tree-panel"
            id="result-tab"
            onClick={() => setTab("result")}
          >
            结果
          </button>
        </div>
        <select
          className={s.treeStyleSelect}
          aria-label="模型树样式"
          value={treeStyle}
          onChange={(e) =>
            onViewChange({ style: e.target.value as TreeViewState["style"] })
          }
        >
          <option value="original">现有方案</option>
          <option value="compact">轮廓方案</option>
        </select>
        <button className={s.iconButton} title="收起模型树" onClick={onClose}>
          <X size={13} />
        </button>
      </div>
      <div
        className={s.treeContent}
        id="tree-panel"
        role="tabpanel"
        aria-labelledby={tab === "model" ? "model-tab" : "result-tab"}
      >
        {tab === "result" ? (
          <div className={s.resultEmpty}>
            <Workflow size={27} />
            <strong>暂无计算结果</strong>
            <p>
              当前原型未连接求解器。
              <br />
              可以打开工作台示意结果体验查看流程。
            </p>
            <button
              className={s.iconButton}
              onClick={onOpenResults}
              disabled={!!state.command}
            >
              查看示意结果
            </button>
          </div>
        ) : (
          <>
            <div className={s.treeSearch}>
              <Search size={13} />
              <input
                aria-label="搜索模型树"
                value={search}
                placeholder="搜索对象…"
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className={s.treeRoot}>
              <Layers size={15} />
              <strong>{state.model}</strong>
              <span>演示</span>
              <button
                id="tree-menu-trigger"
                title="创建对象菜单"
                disabled={empty || !!state.command}
                aria-haspopup="menu"
                aria-expanded={
                  !!menu && menuTrigger.current?.id === "tree-menu-trigger"
                }
                onClick={(e) => {
                  e.stopPropagation();
                  openMenu(e.currentTarget);
                }}
              >
                <MoreHorizontal size={15} />
              </button>
            </div>
            <div
              ref={treeRef}
              role="tree"
              aria-label="模型对象"
              className={s.tree}
              onFocus={(e) => {
                const target = e.target as HTMLElement;
                if (target.getAttribute("role") !== "treeitem") return;
                focusedId.current = target.dataset.id ?? "";
                treeRef.current
                  ?.querySelectorAll<HTMLElement>('[role="treeitem"]')
                  .forEach((item) => {
                    item.tabIndex = item === target ? 0 : -1;
                  });
              }}
              onKeyDown={(e) => {
                const target = e.target as HTMLElement;
                if (target.getAttribute("role") !== "treeitem") return;
                const items = Array.from(
                  treeRef.current!.querySelectorAll<HTMLElement>(
                    '[role="treeitem"]',
                  ),
                );
                const index = items.indexOf(target);
                const id = target.dataset.id!;
                let next: HTMLElement | undefined;
                if (e.key === "ArrowDown")
                  next = items[Math.min(items.length - 1, index + 1)];
                else if (e.key === "ArrowUp")
                  next = items[Math.max(0, index - 1)];
                else if (e.key === "Home") next = items[0];
                else if (e.key === "End") next = items.at(-1);
                else if (e.key === "ArrowRight") {
                  if (target.getAttribute("aria-expanded") === "false")
                    setExpanded([...expanded, id]);
                  else if (items[index + 1]?.dataset.parent === id)
                    next = items[index + 1];
                } else if (e.key === "ArrowLeft") {
                  if (
                    target.getAttribute("aria-expanded") === "true" &&
                    !search
                  )
                    setExpanded(expanded.filter((v) => v !== id));
                  else
                    next = items.find(
                      (item) => item.dataset.id === target.dataset.parent,
                    );
                } else if (e.key === "F2") editObject(id, target);
                else if (
                  e.key === "ContextMenu" ||
                  (e.shiftKey && e.key === "F10")
                ) {
                  if (!openObjectMenu(target)) return;
                } else return;
                e.preventDefault();
                next?.focus();
              }}
              onDoubleClick={(e) => {
                const target = (e.target as HTMLElement).closest<HTMLElement>(
                  '[role="treeitem"]',
                );
                if (target) editObject(target.dataset.id!, target);
              }}
              onContextMenu={(e) => {
                const target = (e.target as HTMLElement).closest<HTMLElement>(
                  '[role="treeitem"]',
                );
                if (!target) return;
                const point =
                  e.clientX || e.clientY
                    ? { x: e.clientX, y: e.clientY }
                    : undefined;
                if (openObjectMenu(target, point)) e.preventDefault();
              }}
            >
              {groups.filter(matches).map((group) => {
                const open = expanded.includes(group.id) || !!search;
                return (
                  <div key={group.id}>
                    <div className={s.treeRow}>
                      <button
                        role="treeitem"
                        data-id={group.id}
                        aria-level={1}
                        tabIndex={-1}
                        aria-expanded={open}
                        onClick={() =>
                          setExpanded(
                            open
                              ? expanded.filter((x) => x !== group.id)
                              : [...expanded, group.id],
                          )
                        }
                      >
                        {treeStyle === "compact" ? (
                          <span className={s.treeExpander} aria-hidden="true">
                            {open ? "−" : "+"}
                          </span>
                        ) : open ? (
                          <ChevronDown size={12} />
                        ) : (
                          <ChevronRight size={12} />
                        )}
                        <CAEIcon name={group.icon} size={16} />
                        <span>{group.label}</span>
                        <small>{group.children.length}</small>
                      </button>
                      {group.command && !empty && (
                        <button
                          className={s.treeCreate}
                          tabIndex={-1}
                          disabled={!!state.command}
                          aria-haspopup="menu"
                          aria-label={`${group.label}操作`}
                          title={`${group.label}操作`}
                          onClick={(event) => {
                            event.stopPropagation();
                            openMenu(event.currentTarget, {
                              command: group.command,
                            });
                          }}
                        >
                          <MoreHorizontal size={13} />
                        </button>
                      )}
                    </div>
                    {open && group.children.length > 0 && (
                      <div role="group">
                        {group.children
                          .filter(
                            (child) =>
                              nameMatches(group.label) || childMatches(child),
                          )
                          .map((child) => {
                            const branch = child.branch;
                            const branchOpen =
                              expanded.includes(child.id) || !!search;
                            const branchItems = branch?.items.filter(
                              (item) =>
                                nameMatches(group.label) ||
                                nameMatches(child.name) ||
                                nameMatches(item.name),
                            );
                            const expandable =
                              child.id === "task" || !!branch?.items.length;
                            const branchId =
                              branchOpen && branchItems?.length
                                ? `tree-${child.id}-children`
                                : undefined;
                            return (
                              <div key={child.id}>
                                <button
                                  role="treeitem"
                                  data-id={child.id}
                                  data-parent={group.id}
                                  aria-level={2}
                                  tabIndex={-1}
                                  aria-selected={
                                    state.selectedTree === child.id
                                  }
                                  aria-expanded={
                                    expandable ? branchOpen : undefined
                                  }
                                  aria-owns={branchId}
                                  className={s.treeChild}
                                  title={child.name}
                                  onClick={() => {
                                    dispatch({ type: "tree", value: child.id });
                                    if (expandable)
                                      setExpanded(
                                        expanded.includes(child.id)
                                          ? expanded.filter(
                                              (id) => id !== child.id,
                                            )
                                          : [...expanded, child.id],
                                      );
                                    if (group.id === "steps")
                                      dispatch({
                                        type: "step",
                                        value: child.name,
                                      });
                                  }}
                                >
                                  <span
                                    className={s.treeLine}
                                    aria-hidden="true"
                                  />
                                  {expandable &&
                                    (branchOpen ? (
                                      <ChevronDown
                                        size={12}
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <ChevronRight
                                        size={12}
                                        aria-hidden="true"
                                      />
                                    ))}
                                  {group.id === "optimization" ? (
                                    <Folder size={13} aria-hidden="true" />
                                  ) : group.id === "loads" ? (
                                    <CAEIcon name="pointForce" size={13} />
                                  ) : group.id === "sets" ? (
                                    <CAEIcon name="nodes" size={13} />
                                  ) : (
                                    <Box size={13} aria-hidden="true" />
                                  )}
                                  <span>{child.name}</span>
                                </button>
                                {branch && branchId && (
                                  <div
                                    id={branchId}
                                    role="group"
                                    aria-label={branch.label}
                                    className={s.domainChildren}
                                  >
                                    {branchItems?.map((item) => (
                                      <button
                                        key={item.id}
                                        role="treeitem"
                                        data-id={item.id}
                                        data-parent={child.id}
                                        aria-level={3}
                                        tabIndex={-1}
                                        className={s.treeChild}
                                        aria-selected={
                                          state.selectedTree === item.id
                                        }
                                        onClick={() =>
                                          dispatch({
                                            type: "tree",
                                            value: item.id,
                                          })
                                        }
                                        title={item.name}
                                      >
                                        <span
                                          className={s.treeLine}
                                          aria-hidden="true"
                                        />
                                        <CAEIcon name={branch.icon} size={13} />
                                        <span>{item.name}</span>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            {!groups.some(matches) && (
              <p className={s.noMatch}>未找到匹配对象</p>
            )}
          </>
        )}
      </div>
      <div className={s.treeFoot}>
        <span>
          <i />
          会话内数据
        </span>
        <MoreHorizontal size={15} />
      </div>
      {menu && (
        <div
          className={s.contextMenu}
          style={{
            left: Math.min(menu.x, window.innerWidth - 200),
            top: Math.min(menu.y, window.innerHeight - 130),
          }}
          role="menu"
          aria-label={menu.editingId ? "对象操作" : "创建对象"}
          ref={menuRef}
          onKeyDown={(e) => {
            moveFocus(e, "menuitem");
            if (e.key === "Tab") {
              e.preventDefault();
              setMenu(null);
              menuTrigger.current?.focus();
            }
          }}
        >
          {Object.values(objectCommands)
            .filter((i) => !menu.command || menu.command === i.command)
            .map((i) => (
              <button
                role="menuitem"
                key={i.command}
                disabled={empty}
                onClick={() => {
                  rememberDialogTrigger(menuTrigger.current);
                  setMenu(null);
                  dispatch({
                    type: "open",
                    command: i.command,
                    id: menu.editingId,
                    nodeSetOwnerId: menu.nodeSetOwnerId,
                  });
                }}
              >
                {menu.editingId ? "编辑" : i.label}
              </button>
            ))}
        </div>
      )}
    </aside>
  );
}
