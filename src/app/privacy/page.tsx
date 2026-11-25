import type { Metadata } from "next";
import { ClearDevice } from "@/components/clear-device";
import { fill } from "@/lib/format";
import { getMessages } from "@/lib/i18n";
import { fileRetentionDays } from "@/lib/retention";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).privacy.title };
}

export default async function PrivacyPage() {
  const t = await getMessages();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t.privacy.title}</h1>
      <p className="text-xl">{t.privacy.lead}</p>
      {t.privacy.sections.map((section) => (
        <section key={section.title} className="panel">
          <h2 className="mb-2 text-xl font-bold">{section.title}</h2>
          <p className="text-lg">{fill(section.text, { days: fileRetentionDays() })}</p>
        </section>
      ))}
      <ClearDevice />
    </div>
  );
}
