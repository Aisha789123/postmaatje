import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).organizations.title };
}

export default async function OrganizationsPage() {
  const t = await getMessages();
  const page = t.organizations;

  return (
    <div className="space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold">{page.title}</h1>
        <p className="text-xl">{page.lead}</p>
      </div>

      <section aria-labelledby="benefits-title">
        <h2 id="benefits-title" className="mb-4 text-2xl font-bold">
          {page.benefitsTitle}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {page.benefits.map((benefit) => (
            <li key={benefit} className="panel border-s-4 border-s-primary text-lg">
              {benefit}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-title">
        <h2 id="how-title" className="mb-4 text-2xl font-bold">
          {page.howTitle}
        </h2>
        <ol className="space-y-3">
          {page.how.map((step, index) => (
            <li key={step} className="flex gap-4 text-lg">
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white"
              >
                {index + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
        <p className="notice mt-5">{page.privacyText}</p>
      </section>

      <section className="panel space-y-4" aria-labelledby="form-title">
        <h2 id="form-title" className="text-2xl font-bold">
          {page.formTitle}
        </h2>
        <p className="text-lg">{page.formText}</p>
        <ContactForm kind="ORGANIZATION" />
      </section>
    </div>
  );
}
