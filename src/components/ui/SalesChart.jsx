import { useId, useMemo, useState } from "react";
import { formatCompactINR, formatFullINR } from "../../utils/formatCurrency";

const WIDTH = 760;
const HEIGHT = 300;
const PAD = { top: 24, right: 16, bottom: 36, left: 56 };
const PLOT_W = WIDTH - PAD.left - PAD.right;
const PLOT_H = HEIGHT - PAD.top - PAD.bottom;
const SERIES_COLOR = "#0d9488"; // teal-600, matches the site's brand hue
const GRID_COLOR = "#e7e7e7";
const BASELINE_COLOR = "#c2c2c2";
const TEXT_SECONDARY = "#64748b"; // slate-500

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  return Array.from({ length: count + 1 }, (_, i) => min + step * i);
}

export default function SalesChart({ data, title, subtitle }) {
  const gradientId = useId();
  const [activeIndex, setActiveIndex] = useState(null);
  const [showTable, setShowTable] = useState(false);

  const values = data.map((d) => d.value);
  const rawMin = Math.min(...values);
  const rawMax = Math.max(...values);
  const range = rawMax - rawMin || 1;
  const yMin = Math.max(0, rawMin - range * 0.25);
  const yMax = rawMax + range * 0.15;

  const stepX = data.length > 1 ? PLOT_W / (data.length - 1) : 0;

  const scaleX = (i) => PAD.left + i * stepX;
  const scaleY = (v) =>
    PAD.top + PLOT_H - ((v - yMin) / (yMax - yMin)) * PLOT_H;

  const points = useMemo(
    () => data.map((d, i) => ({ x: scaleX(i), y: scaleY(d.value), ...d })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [data, yMin, yMax, stepX]
  );

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${
    PAD.top + PLOT_H
  } L ${points[0].x} ${PAD.top + PLOT_H} Z`;

  const ticks = niceTicks(yMin, yMax, 4);
  const active = activeIndex !== null ? points[activeIndex] : null;

  function handlePointerMove(event) {
    const svg = event.currentTarget;
    const rect = svg.getBoundingClientRect();
    const scaleFactor = WIDTH / rect.width;
    const localX = (event.clientX - rect.left) * scaleFactor;
    const index = Math.round((localX - PAD.left) / stepX);
    setActiveIndex(Math.min(Math.max(index, 0), data.length - 1));
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {title && (
            <h3 className="text-base font-semibold text-slate-900">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowTable((prev) => !prev)}
          className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-teal-300 hover:text-teal-700"
        >
          {showTable ? "View chart" : "View as table"}
        </button>
      </div>

      {showTable ? (
        <div className="mt-4 max-h-72 overflow-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-500">
                <th className="py-2 font-semibold">Month</th>
                <th className="py-2 font-semibold">Sales</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d) => (
                <tr key={d.month} className="border-b border-slate-50">
                  <td className="py-2 text-slate-700">{d.month}</td>
                  <td className="py-2 font-medium tabular-nums text-slate-900">
                    {formatFullINR(d.value)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="relative mt-4">
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            className="w-full"
            role="img"
            aria-label={`${title ?? "Sales"} line chart, ${data.length} months`}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setActiveIndex(null)}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={SERIES_COLOR} stopOpacity="0.12" />
                <stop offset="100%" stopColor={SERIES_COLOR} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* gridlines + y ticks */}
            {ticks.map((t) => {
              const y = scaleY(t);
              return (
                <g key={t}>
                  <line
                    x1={PAD.left}
                    x2={WIDTH - PAD.right}
                    y1={y}
                    y2={y}
                    stroke={GRID_COLOR}
                    strokeWidth="1"
                  />
                  <text
                    x={PAD.left - 10}
                    y={y}
                    textAnchor="end"
                    dominantBaseline="middle"
                    fontSize="11"
                    fill={TEXT_SECONDARY}
                  >
                    {formatCompactINR(Math.round(t))}
                  </text>
                </g>
              );
            })}

            {/* baseline */}
            <line
              x1={PAD.left}
              x2={WIDTH - PAD.right}
              y1={PAD.top + PLOT_H}
              y2={PAD.top + PLOT_H}
              stroke={BASELINE_COLOR}
              strokeWidth="1"
            />

            {/* x labels */}
            {points.map((p, i) => (
              <text
                key={p.month}
                x={p.x}
                y={HEIGHT - 10}
                textAnchor="middle"
                fontSize="11"
                fill={TEXT_SECONDARY}
              >
                {i % 2 === 0 || data.length <= 6 ? p.month : ""}
              </text>
            ))}

            <path d={areaPath} fill={`url(#${gradientId})`} />
            <path
              d={linePath}
              fill="none"
              stroke={SERIES_COLOR}
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />

            {/* end-of-line marker, always visible */}
            <circle
              cx={points[points.length - 1].x}
              cy={points[points.length - 1].y}
              r="5"
              fill={SERIES_COLOR}
              stroke="#ffffff"
              strokeWidth="2"
            />

            {active && (
              <>
                <line
                  x1={active.x}
                  x2={active.x}
                  y1={PAD.top}
                  y2={PAD.top + PLOT_H}
                  stroke={BASELINE_COLOR}
                  strokeWidth="1"
                />
                <circle
                  cx={active.x}
                  cy={active.y}
                  r="5"
                  fill={SERIES_COLOR}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </>
            )}

            {/* invisible per-column hit targets for keyboard + pointer */}
            {points.map((p, i) => (
              <rect
                key={`hit-${p.month}`}
                x={PAD.left + i * stepX - stepX / 2}
                y={PAD.top}
                width={stepX}
                height={PLOT_H}
                fill="transparent"
                tabIndex={0}
                aria-label={`${p.month}: ${formatFullINR(p.value)}`}
                onFocus={() => setActiveIndex(i)}
                onBlur={() => setActiveIndex(null)}
              />
            ))}
          </svg>

          {active && (
            <div
              className="pointer-events-none absolute flex -translate-x-1/2 flex-col items-center rounded-lg bg-slate-900 px-3 py-2 text-center shadow-lg"
              style={{
                left: `${(active.x / WIDTH) * 100}%`,
                top: `${(active.y / HEIGHT) * 100}%`,
                transform: "translate(-50%, calc(-100% - 10px))",
              }}
            >
              <span className="text-sm font-semibold text-white">
                {formatFullINR(active.value)}
              </span>
              <span className="text-[11px] text-slate-300">{active.month}</span>
            </div>
          )}
        </div>
      )}
      <p className="mt-2 text-xs text-slate-400">
        Sample data for now — will be updated from your sales records.
      </p>
    </div>
  );
}
