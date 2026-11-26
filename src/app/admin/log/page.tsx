import { listLog } from "@/lib/admin";
import { adminText } from "@/messages/admin";

export default async function AdminLogPage() {
  const log = await listLog();
  const text = adminText.log;
  if (log.length === 0) return <p className="panel">{text.empty}</p>;

  return (
    <div className="panel overflow-x-auto p-0 sm:p-0">
      <table className="w-full text-base">
        <thead className="bg-paper text-start">
          <tr>
            {[text.when, text.who, text.what, text.target].map((heading) => (
              <th key={heading} scope="col" className="px-4 py-2 text-start">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {log.map((entry) => (
            <tr key={entry.id} className="border-t border-line">
              <td className="px-4 py-2 whitespace-nowrap">
                {entry.createdAt.toLocaleString("nl-NL", {
                  dateStyle: "short",
                  timeStyle: "short",
                  timeZone: "Europe/Amsterdam",
                })}
              </td>
              <td className="px-4 py-2 break-all">{entry.adminEmail}</td>
              <td className="px-4 py-2">{text.actions[entry.action] ?? entry.action}</td>
              <td className="px-4 py-2 font-mono text-sm">{entry.targetId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
