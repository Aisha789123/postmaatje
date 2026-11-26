import Link from "next/link";
import { listLog } from "@/lib/admin";
import { fill } from "@/lib/format";
import { adminText } from "@/messages/admin";

const text = adminText.log;

export default async function AdminLogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1);
  const { entries, pages } = await listLog(page);
  if (entries.length === 0) return <p className="panel">{text.empty}</p>;

  return (
    <div className="space-y-6">
      <table className="hidden w-full rounded-2xl border border-line bg-white text-base md:table">
        <thead>
          <tr className="border-b border-line">
            {[text.when, text.who, text.what, text.target].map((heading) => (
              <th key={heading} scope="col" className="px-4 py-3 text-start">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id} className="border-b border-line last:border-0">
              <td className="px-4 py-3 whitespace-nowrap">{when(entry.createdAt)}</td>
              <td className="px-4 py-3 break-all">{entry.adminEmail}</td>
              <td className="px-4 py-3">{text.actions[entry.action] ?? entry.action}</td>
              <td className="px-4 py-3 break-all">{entry.target ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="divide-y divide-line rounded-2xl border border-line bg-white md:hidden">
        {entries.map((entry) => (
          <li key={entry.id} className="space-y-1 px-4 py-3">
            <p className="font-bold">{text.actions[entry.action] ?? entry.action}</p>
            <p className="break-all">{entry.target ?? "—"}</p>
            <p className="text-sm text-muted">
              {when(entry.createdAt)} · {entry.adminEmail}
            </p>
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <nav
          aria-label={fill(adminText.users.page, { page, pages })}
          className="flex items-center gap-4"
        >
          {page > 1 && (
            <Link href={`/admin/log?page=${page - 1}`} className="button-quiet">
              {adminText.users.previous}
            </Link>
          )}
          <span>{fill(adminText.users.page, { page, pages })}</span>
          {page < pages && (
            <Link href={`/admin/log?page=${page + 1}`} className="button-quiet">
              {adminText.users.next}
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}

function when(value: Date) {
  return value.toLocaleString("nl-NL", {
    dateStyle: "short",
    timeStyle: "short",
    timeZone: "Europe/Amsterdam",
  });
}
