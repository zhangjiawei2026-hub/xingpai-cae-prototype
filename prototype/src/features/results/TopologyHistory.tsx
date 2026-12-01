import { useId } from "react";
import {
  topologyHistory,
  type TopologyHistoryKind,
  type TopologyResult,
} from "./topologyResult";
import s from "./Results.module.css";

const ticks = [0, 0.25, 0.5, 0.75, 1];
const chart = { left: 46, right: 484, top: 18, bottom: 155 };

export function TopologyHistory({
  kind,
  topology,
}: {
  kind: TopologyHistoryKind;
  topology: TopologyResult;
}) {
  const titleId = useId();
  const history = topologyHistory(topology, kind);
  if (!history) return <p>当前设计域暂无已保存的示意历史。</p>;
  const {
    rows,
    referenceLabel,
    reference,
    seriesLabel,
    task,
    region,
    hasFinal,
  } = history;
  const first = rows[0].iteration;
  const last = rows[rows.length - 1].iteration;
  const x = (iteration: number) =>
    chart.left +
    ((iteration - first) / (last - first || 1)) * (chart.right - chart.left);
  const y = (value: number) =>
    chart.bottom - value * (chart.bottom - chart.top);

  return (
    <div className={s.history}>
      <p>
        {task} · {region} · 示意数据
      </p>
      <figure className={s.historyFigure}>
        <svg viewBox="0 0 500 195" role="img" aria-labelledby={titleId}>
          <title id={titleId}>{`${seriesLabel}随已保存迭代变化的示意曲线`}</title>
          {ticks.map((value) => (
            <g key={value}>
              <line
                className={s.historyGrid}
                x1={chart.left}
                x2={chart.right}
                y1={y(value)}
                y2={y(value)}
              />
              <text
                className={s.historyTick}
                x={chart.left - 8}
                y={y(value)}
                textAnchor="end"
                dominantBaseline="middle"
              >
                {value}
              </text>
            </g>
          ))}
          <line
            className={s.historyReference}
            x1={chart.left}
            x2={chart.right}
            y1={y(reference)}
            y2={y(reference)}
          />
          <polyline
            className={s.historySeries}
            points={rows
              .map(({ iteration, value }) => `${x(iteration)},${y(value)}`)
              .join(" ")}
          />
          {rows.map(({ iteration, value, current }) => (
            <g key={iteration}>
              <circle
                className={s.historyPoint}
                data-current={current || undefined}
                cx={x(iteration)}
                cy={y(value)}
                r={current ? 5 : 3.5}
              >
                <title>{`迭代 ${iteration} · ${value.toFixed(2)}${current ? " · 当前" : ""}`}</title>
              </circle>
              <text
                className={s.historyTick}
                x={x(iteration)}
                y={chart.bottom + 17}
                textAnchor="middle"
              >
                {iteration}
              </text>
            </g>
          ))}
          <text
            className={s.historyTick}
            x={(chart.left + chart.right) / 2}
            y={188}
            textAnchor="middle"
          >
            迭代
          </text>
        </svg>
        <figcaption>
          <span>
            <i className={s.historySample} />
            {seriesLabel}
          </span>
          <span>
            <i className={s.historySampleReference} />
            {referenceLabel} {reference.toFixed(2)}
          </span>
        </figcaption>
      </figure>
      <table className={s.historyTable} aria-label={`${seriesLabel}示意数据`}>
        <thead>
          <tr>
            <th scope="col">迭代</th>
            <th scope="col">{seriesLabel}</th>
            <th scope="col">
              {kind === "objective" ? "与参考值差" : "约束状态"}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ iteration, value, current }) => (
            <tr key={iteration} data-current={current || undefined}>
              <th scope="row">
                {iteration}
                {current && " · 当前"}
              </th>
              <td>{value.toFixed(2)}</td>
              <td>
                {kind === "objective"
                  ? (value - reference).toFixed(2)
                  : value <= reference
                    ? "满足示意上限"
                    : "超出示意上限"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!hasFinal && <p>当前任务尚无已保存的最终迭代。</p>}
    </div>
  );
}
