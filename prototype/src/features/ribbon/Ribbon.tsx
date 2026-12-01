import { useId, useState } from "react";
import { MoreHorizontal } from "lucide-react";
import { useStore } from "../../app/Store";
import { CAEIcon } from "../../components/CAEIcon";
import { rememberDialogTrigger } from "../../components/dialogFocus";
import type { ResultKind } from "../results/topologyResult";
import { modelingRibbon, type RibbonCommand } from "./modelingRibbon";
import s from "../workspace/Workspace.module.css";

export function Ribbon({
  onOpenResults,
}: {
  onOpenResults: (kind: ResultKind) => void;
}) {
  const { state, dispatch } = useStore();
  const id = useId();
  const [anchor, setAnchor] = useState({ left: 0, top: 0 });
  if (state.module === "Results") return null;
  const empty = state.model === "Model-Empty";
  const showReferenceAppearance = !empty && !state.command;
  const groups = modelingRibbon[state.module];
  const overflow = groups.filter((group) => group.overflow);

  function renderCommand(
    { label, icon, badge, action, reason }: RibbonCommand,
    inOverflow = false,
  ) {
    const result = action === "topologyResult" || action === "structuralResult";
    const run =
      action &&
      ((trigger: HTMLButtonElement) => {
        if (result) {
          onOpenResults(
            action === "topologyResult" ? "topology" : "structural",
          );
        } else {
          rememberDialogTrigger(trigger);
          dispatch({
            type: "open",
            command: action,
            nodeSetOwnerId:
              action === "nodeSet"
                ? state.module === "Part"
                  ? "part"
                  : state.module === "Assembly"
                    ? "instance"
                    : undefined
                : undefined,
          });
        }
      });
    const disabledReason = !run
      ? (reason ?? "当前原型仅展示入口")
      : state.command
        ? "请先结束当前命令"
        : empty && !result
          ? "当前模型没有部件"
          : "";

    return (
      <button
        key={label}
        className={s.largeCommand}
        disabled={!!disabledReason}
        data-reference={(!action && showReferenceAppearance) || undefined}
        title={disabledReason ? `${label} · ${disabledReason}` : label}
        onClick={run ? (event) => run(event.currentTarget) : undefined}
      >
        {icon && (
          <CAEIcon name={icon} size={inOverflow ? 20 : 32} badge={badge} />
        )}
        <span>{label}</span>
      </button>
    );
  }

  return (
    <section key={state.module} className={s.ribbon} aria-label="Ribbon 功能区">
      {groups.map(({ label, columns, overflow }) => (
        <div
          className={s.ribbonGroup}
          role="group"
          aria-label={label}
          data-overflow={overflow || undefined}
          key={label}
        >
          <div className={s.ribbonItems}>
            {columns.map(({ size, commands }) => (
              <div
                className={size === "small" ? s.smallCommands : s.largeColumn}
                data-count={commands.length}
                key={commands[0].label}
              >
                {commands.map((command) => renderCommand(command))}
              </div>
            ))}
          </div>
        </div>
      ))}
      {!!overflow.length && (
        <div
          className={`${s.ribbonGroup} ${s.ribbonOverflow}`}
          role="group"
          aria-label="低频功能"
        >
          <button
            className={s.largeCommand}
            aria-label="更多模块命令"
            popoverTarget={id}
            onClick={(event) => {
              const box = event.currentTarget.getBoundingClientRect();
              setAnchor({
                left: Math.min(box.left, window.innerWidth - 245),
                top: box.bottom + 4,
              });
            }}
          >
            <MoreHorizontal size={25} aria-hidden="true" />
            <span>更多</span>
          </button>
          <div
            id={id}
            popover="auto"
            className={s.ribbonOverflowPanel}
            role="group"
            aria-label="更多模块命令"
            style={anchor}
          >
            {overflow.map((group) => (
              <div key={group.label} role="group" aria-label={group.label}>
                <span>{group.label}</span>
                {group.columns.flatMap((column) =>
                  column.commands.map((command) =>
                    renderCommand(command, true),
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
