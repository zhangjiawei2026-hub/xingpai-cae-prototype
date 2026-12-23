import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, Search, X } from "lucide-react";
import { electromagneticDemo, electromagneticIcons, electromagneticScenes } from "./electromagnetic";
import { latticeDemo, latticeIcons, latticeScenes } from "./lattice";
import { creaseDemo, creaseIcons, creaseScenes, multibodyDemo, multibodyIcons, multibodyScenes } from "./mechanics";
import { optIcons } from "./opt";
import { groupReviewIcons, iconImageSource, wrapIconSvg } from "./iconArtwork";
import type { ReviewIcon, WorkspaceDemo } from "./types";
import { WorkspaceSketch } from "./WorkspaceSketch";
import s from "./ModuleReview.module.css";

interface ReviewModule {
  id: string;
  label: string;
  icons: ReviewIcon[];
  demo?: WorkspaceDemo;
  scenes?: string[];
  sourceNote?: string;
}

const modules: ReviewModule[] = [
  { id: "opt", label: "SiPESC.OPT", icons: optIcons, sourceNote: "new 表示本轮视觉复核改过的图形。黄点沿用原表标记。新增项对应《图标(1).txt》条目。软件计算盒内已嵌入商软透明标识，完整软件名称见图标下方。" },
  { id: "multibody", label: "多体", icons: multibodyIcons, demo: multibodyDemo, scenes: multibodyScenes, sourceNote: "多体!I12 有黄色底色，名称待确认。" },
  { id: "crease", label: "折痕", icons: creaseIcons, demo: creaseDemo, scenes: creaseScenes, sourceNote: "主表有 32 条，汇总为 11。另列 6 条标黄示例也收录于此。" },
  { id: "electromagnetic", label: "电磁", icons: electromagneticIcons, demo: electromagneticDemo, scenes: electromagneticScenes, sourceNote: "已按评审意见将名称与程序对齐（新建阵列、天线模型、模型配置、变形误差、阵列单元配置、报告），天线模型已更新为相控阵，半功率波束宽度统一为直角坐标风格。" },
  { id: "lattice", label: "点阵", icons: latticeIcons, demo: latticeDemo, scenes: latticeScenes, sourceNote: "采用附件点阵!B7:N7 的 13 项标黄功能，归入前处理的「隐式建模」页签。表头汇总为 0。" },
];

function downloadIcon(icon: ReviewIcon) {
  const url = URL.createObjectURL(new Blob([wrapIconSvg(icon.art)], { type: "image/svg+xml" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${icon.id}.svg`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function isCalculationBoxGroup(group: string) {
  return group === "软件与脚本计算盒" || group.startsWith("计算盒 · ");
}
function TileLabel({ icon }: { icon: ReviewIcon }) {
  if (isCalculationBoxGroup(icon.group)) {
    const [name, variant] = icon.label.split("计算盒");
    return <span className={s.boxCaption}>{name}<small>计算盒{variant && ` · ${variant}`}</small></span>;
  }
  return <span>{icon.labelZh ?? icon.label}{icon.labelZh && <small className={s.originalLabel}>{icon.label}</small>}</span>;
}
function IconGallery({ module }: { module: ReviewModule }) {
  const [query, setQuery] = useState("");
  const [priorityOnly, setPriorityOnly] = useState(false);
  const [revisedOnly, setRevisedOnly] = useState(false);
  const [selectedId, setSelectedId] = useState(module.demo?.initialTool ?? module.icons[0]?.id);
  const search = query.trim().toLocaleLowerCase();
  const detail = useRef<HTMLElement>(null);
  const revisedCount = module.icons.filter((icon) => icon.revised).length;
  const filtered = module.icons.filter((icon) =>
    (!priorityOnly || icon.priority) &&
    (!revisedOnly || icon.revised) &&
    [icon.label, icon.labelZh, icon.group, icon.meaning, icon.source].some((value) => value?.toLocaleLowerCase().includes(search)),
  );
  const groups = groupReviewIcons(filtered);
  const selected = filtered.find((icon) => icon.id === selectedId) ?? filtered[0];

  return (
    <section className={s.gallery} aria-label={`${module.label}图标库`}>
      <header className={s.galleryHead}>
        <div>
          <h2>图标库</h2>
          <p role="status">{filtered.length === module.icons.length ? `${module.icons.length} 项（本轮 new ${revisedCount} 项）` : `${filtered.length} / ${module.icons.length} 项`}</p>
        </div>
        <div className={s.filters}>
          <label className={s.priorityFilter}>
            <input type="checkbox" checked={revisedOnly} onChange={(event) => setRevisedOnly(event.target.checked)} />
            仅看 new
          </label>
          <label className={s.priorityFilter}>
            <input type="checkbox" checked={priorityOnly} onChange={(event) => setPriorityOnly(event.target.checked)} />
            仅标黄
          </label>
          <label className={s.searchBox}>
            <Search size={15} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索图标或来源" aria-label="搜索图标或来源" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="清除搜索"><X size={14} /></button>}
          </label>
        </div>
      </header>
      {module.sourceNote && <p className={s.sourceNote}>{module.sourceNote}</p>}
      <div className={s.galleryBody}>
        <div className={s.iconGroups}>
          {selected && <button type="button" className={s.jumpDetail} onClick={() => detail.current?.focus()}>
            跳到所选图标详情
          </button>}
          {groups.size === 0 && <p className={s.empty}>没有找到符合条件的图标。</p>}
          {[...groups].map(([group, icons]) => (
            <section key={group} aria-label={group} className={s.iconGroup}>
              <h3>{group}</h3>
              <div className={s.iconGrid} data-boxes={isCalculationBoxGroup(group) || undefined}>
                {icons.map((icon) => (
                  <button
                    key={icon.id}
                    className={s.iconTile}
                    type="button"
                    aria-pressed={selected?.id === icon.id}
                    aria-label={icon.labelZh ? `${icon.labelZh} ${icon.label}` : icon.label}
                    aria-description={[icon.revised && "本轮修改", icon.priority && "需求表标黄"].filter(Boolean).join("，") || undefined}
                    onClick={() => setSelectedId(icon.id)}
                  >
                    {(icon.revised || icon.priority) && <span className={s.cornerMarks} aria-hidden="true">
                      {icon.revised && <span className={s.newBadge} title="本轮修改">new</span>}
                      {icon.priority && <span className={s.priorityDot} title="需求表标黄" />}
                    </span>}
                    <img alt="" src={iconImageSource(icon.art)} width={32} height={32} loading="lazy" />
                    <TileLabel icon={icon} />
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
        {selected && <aside ref={detail} tabIndex={-1} className={s.inspector} aria-label="图标详情">
          <div className={s.inspectorTitle}>
            <h3>{selected.labelZh ?? selected.label}</h3>
            {selected.revised && <span className={s.inspectorNew}>new 本轮修改</span>}
            {selected.priority && <span>标黄</span>}
          </div>
          {selected.labelZh && <p className={s.sourceLabel}>{selected.label}</p>}
          <div className={s.previewPatch}><img src={iconImageSource(selected.art)} alt="" width={76} height={76} /></div>
          <div className={s.sizes}>
            {[16, 24, 32].map((size) => <div key={size}>
              <img src={iconImageSource(selected.art)} alt="" width={size} height={size} />
              <span>{size} px</span>
            </div>)}
          </div>
          <dl>
            <dt>图形语义</dt><dd>{selected.meaning}</dd>
            {selected.markUrl && <><dt>图形来源</dt><dd><a href={selected.markUrl} target="_blank" rel="noreferrer">查看官网原图</a></dd></>}
            <dt>需求来源</dt><dd>{selected.source}</dd>
          </dl>
          <button type="button" className={s.download} onClick={() => downloadIcon(selected)}>
            <ArrowDownToLine size={15} aria-hidden="true" />下载 SVG
          </button>
        </aside>}
      </div>
    </section>
  );
}

export function ModuleReview() {
  const [moduleId, setModuleId] = useState(() => window.location.hash.slice(1) || "opt");
  useEffect(() => {
    document.title = "SiPESC.PRE · 新模块图标评审";
    const update = () => setModuleId(window.location.hash.slice(1) || "opt");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const active = modules.find(({ id }) => id === moduleId) ?? modules[0];

  return (
    <main className={s.review}>
      <header className={s.titleBar}>
        <div className={s.titleInner}>
          <a href={import.meta.env.BASE_URL}><ArrowLeft size={15} aria-hidden="true" /> 前处理工作台</a>
          <span className={s.titleSeparator} />
          <strong>SiPESC<span>.PRE</span></strong>
          <h1>新模块图标评审</h1>
        </div>
      </header>
      <nav className={s.moduleNav} aria-label="评审模块">
        <div>
          {modules.map((module) => (
            <a
              key={module.id}
              href={`#${module.id}`}
              aria-current={active.id === module.id ? "page" : undefined}
            >{module.label}<small>{module.icons.length}</small></a>
          ))}
        </div>
      </nav>
      <div className={s.content}>
        <div className={s.sectionTitle}>
          <h2>{active.label}</h2>
          {active.id === "lattice" && <a href={`${import.meta.env.BASE_URL}?module=implicit`} className={s.inlineLink}>打开前处理「隐式建模」 <ArrowUpRight size={15} aria-hidden="true" /></a>}
        </div>
        {active.demo && <WorkspaceSketch key={`sketch-${active.id}`} demo={active.demo} icons={active.icons} scenes={active.scenes} />}
        <IconGallery key={`gallery-${active.id}`} module={active} />
      </div>
    </main>
  );
}
