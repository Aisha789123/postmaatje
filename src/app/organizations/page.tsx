import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icon";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).organizations.title };
}

export default async function OrganizationsPage() {
  const t = await getMessages();
  const page = t.organizations;

  return (
    <>
      <div className="wide section space-y-[48px] lg:space-y-[80px]">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">{page.title}</h1>
          <p className="measure text-xl">{page.lead}</p>
        </div>

        <section aria-labelledby="benefits-title">
          <h2 id="benefits-title" className="mb-4 text-2xl font-bold">
            {page.benefitsTitle}
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.benefits.map((benefit) => (
              <li key={benefit} className="panel space-y-3 text-lg">
                <span className="flex size-10 items-center justify-center rounded-full bg-primary-soft text-primary">
                  <Icon name="check" />
                </span>
                <p>{benefit}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="how-title" className="section border-y border-line bg-white">
        <div className="wide">
          <h2 id="how-title" className="mb-4 text-2xl font-bold">
            {page.howTitle}
          </h2>
          <ol className="grid gap-6 lg:grid-cols-3">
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
          <p className="notice measure mt-8">{page.privacyText}</p>
        </div>
      </section>

      <section
        className="wide section grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-16"
        aria-labelledby="form-title"
      >
        <div className="space-y-3">
          <h2 id="form-title" className="text-3xl font-bold">
            {page.formTitle}
          </h2>
          <p className="measure text-lg">{page.formText}</p>
        </div>
        <div className="panel">
          <ContactForm kind="ORGANIZATION" />
        </div>
      </section>
    </>
  );
}
