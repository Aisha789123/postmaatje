import { useId } from "react";
import { fill } from "@/lib/format";
import { adminText } from "@/messages/admin";

type Row = { label: string; count: number };

const width = 640;
const height = 220;
const top = 24;
const bottom = 28;
const gap = 4;

// A single series of counts as vertical bars. Screen readers get a short summary and the
// numbers are always available as a table, so the chart is never the only way to read them.
export function BarChart({ title, rows }: { title: string; rows: Row[] }) {
  const id = useId();
  const max = Math.max(1, ...rows.map((row) => row.count));
  const peak = rows.reduce((best, row) => (row.count > best.count ? row : best), rows[0]);
  const total = rows.reduce((sum, row) => sum + row.count, 0);
  const slot = width / rows.length;
  const barWidth = Math.max(4, slot - gap);
  const plot = height - top - bottom;
  const labelEvery = rows.length > 8 ? 2 : 1;

  return (
    <section className="panel space-y-3" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="text-xl font-bold">
        {title}
      </h2>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby={`${id}-title ${id}-summary`}
        className="h-auto w-full"
      >
        <desc id={`${id}-summary`}>
          {fill(adminText.stats.summary, { total, peak: peak.count, period: peak.label })}
        </desc>
        {rows.map((row, index) => {
          const barHeight = (row.count / max) * plot;
          const x = index * slot + gap / 2;
          const y = top + plot - barHeight;
          const labelled = row.count > 0 && (row === peak || index === rows.length - 1);
          return (
            <g key={row.label}>
              <title>{`${row.label}: ${row.count}`}</title>
              <rect x={index * slot} y={top} width={slot} height={plot} fill="transparent" />
              {barHeight > 0 && (
                <path
                  d={bar(x, y, barWidth, barHeight)}
                  className="fill-primary transition-opacity hover:opacity-80"
                />
              )}
              {labelled && (
                <text
                  x={x + barWidth / 2}
                  y={y - 6}
                  textAnchor="middle"
                  className="fill-ink text-[13px] font-bold"
                >
                  {row.count}
                </text>
              )}
              {index % labelEvery === (rows.length - 1) % labelEvery && (
                <text
                  x={x + barWidth / 2}
                  y={height - 8}
                  textAnchor="middle"
                  className="fill-muted text-[12px]"
                >
                  {row.label}
                </text>
              )}
            </g>
          );
        })}
        <line
          x1={0}
          x2={width}
          y1={top + plot}
          y2={top + plot}
          className="stroke-line"
          strokeWidth={1}
        />
      </svg>
      <details>
        <summary className="cursor-pointer text-base font-bold text-primary">
          {adminText.stats.showTable}
        </summary>
        <table className="mt-2 w-full text-base">
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-t border-line">
                <th scope="row" className="py-1 text-start font-normal">
                  {row.label}
                </th>
                <td className="py-1 text-end tabular-nums">{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}

// Rounded at the top (4px), square on the baseline.
function bar(x: number, y: number, w: number, h: number) {
  const r = Math.min(4, w / 2, h);
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`;
}
