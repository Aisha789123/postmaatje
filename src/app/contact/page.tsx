import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).contact.title };
}

export default async function ContactPage() {
  const t = await getMessages();
  return (
    <div className="narrow section space-y-6">
      <h1 className="text-3xl font-bold">{t.contact.title}</h1>
      <p className="text-lg">{t.contact.lead}</p>
      <div className="panel">
        <ContactForm kind="CONTACT" />
      </div>
    </div>
  );
}
