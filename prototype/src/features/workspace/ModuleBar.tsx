import { useState } from "react";
import { useStore } from "../../app/Store";
import { MODULES, MODULE_LABELS } from "../../data/demo";
import s from "./Workspace.module.css";

const styles = [
  { value: "line", label: "线条" },
  { value: "tabs", label: "页签" },
  { value: "block", label: "色块" },
] as const;
interface Props {
  implicitOpen: boolean;
  setImplicitOpen: (open: boolean) => void;
}

export function ModuleBar({ implicitOpen, setImplicitOpen }: Props) {
  const { state, dispatch } = useStore();
  const [style, setStyle] = useState<(typeof styles)[number]["value"]>("tabs");
  return (
    <div className={s.moduleBar} data-module-style={style}>
      <nav
        className={s.modules}
        aria-label="分析模块"
        onKeyDown={(event) => {
          if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
            return;
          const items = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
              "button:not(:disabled)",
            ),
          );
          if (!items.length) return;
          const index = items.indexOf(
            document.activeElement as HTMLButtonElement,
          );
          event.preventDefault();
          const offset = event.key === "ArrowRight" ? 1 : -1;
          const next =
            event.key === "Home"
              ? 0
              : event.key === "End"
                ? items.length - 1
                : (index + offset + items.length) % items.length;
          items[next].focus();
          items[next].click();
        }}
      >
        {MODULES.map((module, index) => (
          <button
            key={module}
            disabled={!!state.command}
            aria-current={!implicitOpen && state.module === module ? "page" : undefined}
            onClick={() => {
              setImplicitOpen(false);
              if (!implicitOpen || state.module !== module) dispatch({ type: "module", value: module });
            }}
          >
            <span>{MODULE_LABELS[index]}</span>
          </button>
        ))}
        <button
          disabled={!!state.command || !!state.selection}
          aria-current={implicitOpen ? "page" : undefined}
          onClick={() => setImplicitOpen(true)}
        >
          <span>隐式建模</span>
        </button>
      </nav>
      <div className={s.styleCompare}>
        <span id="module-style-label">样式对比</span>
        <div
          role="radiogroup"
          aria-labelledby="module-style-label"
          className={s.styleOptions}
        >
          {styles.map((option) => (
            <label key={option.value} title={`预览${option.label}标签栏`}>
              <input
                type="radio"
                name="module-style"
                value={option.value}
                checked={style === option.value}
                disabled={!!state.command}
                onChange={() => setStyle(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
