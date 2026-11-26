import type { Metadata } from "next";
import { ClearDevice } from "@/components/clear-device";
import { Sections } from "@/components/sections";
import { getMessages } from "@/lib/i18n";
import { fileRetentionDays } from "@/lib/retention";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).privacy.title };
}

export default async function PrivacyPage() {
  const t = await getMessages();

  return (
    <div className="narrow section space-y-6">
      <h1 className="text-3xl font-bold">{t.privacy.title}</h1>
      <p className="text-xl">{t.privacy.lead}</p>
      <Sections sections={t.privacy.sections} values={{ days: fileRetentionDays() }} />
      <ClearDevice />
    </div>
  );
}
