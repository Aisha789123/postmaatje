import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).faq.title };
}

export default async function FaqPage() {
  const t = await getMessages();
  return (
    <div className="narrow section space-y-6">
      <h1 className="text-3xl font-bold">{t.faq.title}</h1>
      <FaqList items={t.faq.items} />
    </div>
  );
}
