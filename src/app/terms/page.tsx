import type { Metadata } from "next";
import { Sections } from "@/components/sections";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).terms.title };
}

export default async function TermsPage() {
  const t = await getMessages();
  return (
    <div className="narrow section space-y-6">
      <h1 className="text-3xl font-bold">{t.terms.title}</h1>
      <Sections sections={t.terms.sections} />
    </div>
  );
}
