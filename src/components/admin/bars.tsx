import { adminText } from "@/messages/admin";

// A plain table with a bar in each row: readable by screen readers and on small screens.
export function Bars({ title, rows }: { title: string; rows: { label: string; count: number }[] }) {
  const max = Math.max(1, ...rows.map((row) => row.count));

  return (
    <section className="panel">
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      {rows.length === 0 ? (
        <p className="text-muted">{adminText.stats.none}</p>
      ) : (
        <table className="w-full text-base">
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="w-32 py-1 pe-3 text-start font-normal whitespace-nowrap">
                  {row.label}
                </th>
                <td className="w-full py-1" aria-hidden="true">
                  <div
                    className="h-4 rounded-sm bg-primary"
                    style={{ width: `${(row.count / max) * 100}%` }}
                  />
                </td>
                <td className="py-1 ps-3 text-end font-bold tabular-nums">{row.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
