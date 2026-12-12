import { useState } from "react";
import { ArrowUpRight, Box, ChevronDown, Layers3 } from "lucide-react";
import { groupReviewIcons, iconImageSource, svgImageSource } from "./iconArtwork";
import type { ReviewIcon, WorkspaceDemo } from "./types";
import s from "./ModuleReview.module.css";

interface Props {
  demo: WorkspaceDemo;
  icons: ReviewIcon[];
  scenes?: string[];
  embedded?: boolean;
}

export function WorkspaceSketch({ demo, icons, scenes, embedded }: Props) {
  const [tool, setTool] = useState(demo.initialTool);
  const [object, setObject] = useState(demo.initialObject);
  const findIcon = (id: string) => icons.find((icon) => icon.id === id);
  const activeTool = findIcon(tool);
  const selection = demo.tree[object];
  const ribbonGroups = groupReviewIcons(demo.ribbon.flatMap((id) => findIcon(id) ?? []));
  const scene = scenes?.[object] ?? demo.scene;
  const viewportSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 310">${scene}</svg>`;

  return (
    <section
      className={s.sketch}
      aria-label={`${demo.title}工作台示意`}
      data-embedded={embedded || undefined}
    >
      <div className={s.ribbon} aria-label="功能区">
        {[...ribbonGroups].map(([group, tools]) => (
          <div key={group} className={s.ribbonGroup}>
            <div>
              {tools.map((icon) => (
                <button
                  key={icon.id}
                  type="button"
                  title={icon.labelZh ? `${icon.label} · ${icon.meaning}` : icon.meaning}
                  aria-pressed={tool === icon.id}
                  onClick={() => {
                    setTool(icon.id);
                    const target = demo.tree.findIndex((item) => item.icon === icon.id);
                    if (target !== -1) setObject(target);
                  }}
                >
                  <img src={iconImageSource(icon.art)} width={29} height={29} alt="" />
                  <span>{icon.labelZh ?? icon.label}</span>
                </button>
              ))}
            </div>
            <span className={s.ribbonLabel}>{group}</span>
          </div>
        ))}
      </div>
      <div className={s.context}>
        <Box size={13} aria-hidden="true" />
        <span>{demo.context}</span>
        <span className={s.contextDivider} />
        <span>当前工具</span>
        <strong>{activeTool?.labelZh ?? activeTool?.label}</strong>
        <span className={s.schematic}>界面示意</span>
        {embedded && (
          <a href={`${import.meta.env.BASE_URL}?review=modules#lattice`} className={s.inlineLink}>
            点阵图标 <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className={s.dock}>
        <aside className={s.modelTree} aria-label="模型树">
          <h3>模型树</h3>
          <div className={s.treeHeading}><ChevronDown size={12} /><Layers3 size={13} /> {demo.title}</div>
          <ul>
            {demo.tree.map((item, index) => {
              const icon = findIcon(item.icon);
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    aria-pressed={object === index}
                    onClick={() => setObject(index)}
                  >
                    {icon && <img src={iconImageSource(icon.art)} width={17} height={17} alt="" />}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>
        <div className={s.viewport} aria-label={`${demo.title}模型示意`}>
          <div className={s.viewportLabel}><span />{selection?.label ?? demo.title}</div>
          <img src={svgImageSource(viewportSvg)} alt={`${demo.title}演示模型`} />
          <svg className={s.axes} viewBox="0 0 56 55" width={56} height={55} aria-hidden="true">
            <path d="M25 34 47 43" stroke="#d9534a" />
            <path d="M25 34 8 44" stroke="#6cb588" />
            <path d="M25 34V9" stroke="#76a9ee" />
            <circle cx="25" cy="34" r="2.5" fill="#d1e0f1" />
            <g fontSize="9" fontFamily="monospace">
              <text x="47" y="49" fill="#e99b99">X</text>
              <text x="2" y="50" fill="#9fd5b2">Y</text>
              <text x="29" y="13" fill="#a9c7ee">Z</text>
            </g>
          </svg>
        </div>
        <aside className={s.properties} aria-label="选中对象与工具">
          <h3>属性</h3>
          <dl>
            <dt>选中对象</dt><dd>{selection?.label}</dd>
            <dt>对象说明</dt><dd>{selection?.detail}</dd>
            <dt>当前工具</dt><dd>{activeTool?.labelZh ?? activeTool?.label}</dd>
          </dl>
          <div className={s.propertyNote}>{activeTool?.meaning}</div>
        </aside>
      </div>
      <div className={s.statusBar}>
        <span><i /> 浏览演示模型</span>
        <span>仅预览对象与工具状态</span>
      </div>
    </section>
  );
}
