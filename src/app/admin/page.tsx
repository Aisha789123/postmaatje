import { BarChart } from "@/components/admin/bar-chart";
import { Bars } from "@/components/admin/bars";
import { Icon } from "@/components/icon";
import { stats } from "@/lib/admin";
import type { Category } from "@/lib/analysis";
import { isLanguageCode, getLanguage } from "@/lib/languages";
import { adminText } from "@/messages/admin";

export default async function AdminOverviewPage() {
  const data = await stats();
  const text = adminText.stats;

  return (
    <div className="space-y-4">
      <p className="flex items-center gap-2 text-base text-muted">
        <Icon name="info" size={20} />
        {adminText.privacy}
      </p>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Total label={text.accounts} value={data.accounts} />
        <Total label={text.letters} value={data.letters} />
        <Total label={text.newAccounts} value={data.newAccounts} />
        <Total label={text.openMessages} value={data.openMessages} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <BarChart
          title={text.perDay}
          rows={data.perDay.map((row) => ({ label: shortDate(row.period), count: row.count }))}
        />
        <BarChart
          title={text.perWeek}
          rows={data.perWeek.map((row) => ({ label: shortDate(row.period), count: row.count }))}
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <Bars
          title={text.languages}
          rows={data.languages.map((row) => ({
            label: isLanguageCode(row.key) ? getLanguage(row.key).name : row.key,
            count: row.count,
          }))}
        />
        <Bars
          title={text.categories}
          rows={data.categories.map((row) => ({
            label: adminText.categories[row.key as Category] ?? row.key,
            count: row.count,
          }))}
        />
      </div>
    </div>
  );
}

function Total({ label, value }: { label: string; value: number }) {
  return (
    <div className="panel">
      <p className="text-muted">{label}</p>
      <p className="text-4xl font-bold tabular-nums">{value}</p>
    </div>
  );
}

function shortDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}
