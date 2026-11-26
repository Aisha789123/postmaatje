import Link from "next/link";
import { ExampleExplanation } from "@/components/example-explanation";
import { FaqList } from "@/components/faq-list";
import { LetterSketch } from "@/components/letter-sketch";
import { getLanguageCode } from "@/lib/i18n";
import { messages } from "@/messages";

export default async function HomePage() {
  const language = await getLanguageCode();
  const t = messages[language];

  return (
    <div className="space-y-12">
      <section
        className="flex flex-col gap-6 sm:flex-row sm:items-center"
        aria-labelledby="intro-title"
      >
        <div className="flex-1 space-y-5">
          <h1 id="intro-title" className="text-3xl leading-tight font-bold sm:text-4xl">
            {t.home.title}
          </h1>
          <p className="text-xl">{t.home.lead}</p>
          <Link href="/upload" className="button w-full sm:w-auto">
            {t.home.start}
          </Link>
        </div>
        <div className="flex justify-center sm:w-56">
          <LetterSketch />
        </div>
      </section>

      <section aria-labelledby="steps-title">
        <h2 id="steps-title" className="mb-5 text-2xl font-bold">
          {t.home.stepsTitle}
        </h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {t.home.steps.map((step, index) => (
            <li key={step.title} className="panel flex gap-4 sm:flex-col">
              <span
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-white"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ExampleExplanation language={language} t={t} />

      <section aria-labelledby="kinds-title">
        <h2 id="kinds-title" className="mb-4 text-2xl font-bold">
          {t.home.kindsTitle}
        </h2>
        <ul className="flex flex-wrap gap-2">
          {t.home.kinds.map((kind) => (
            <li key={kind} className="rounded-full border border-line bg-white px-4 py-2">
              {kind}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel border-primary" aria-labelledby="privacy-title">
        <h2 id="privacy-title" className="mb-2 text-xl font-bold">
          {t.home.privacyTitle}
        </h2>
        <p className="mb-3">{t.home.privacyText}</p>
        <Link href="/privacy" className="link">
          {t.home.privacyLink}
        </Link>
      </section>

      <section aria-labelledby="faq-title" className="space-y-4">
        <h2 id="faq-title" className="text-2xl font-bold">
          {t.home.faqTitle}
        </h2>
        <FaqList items={t.faq.items.slice(0, 4)} />
        <Link href="/faq" className="link inline-block">
          {t.home.faqMore}
        </Link>
      </section>
    </div>
  );
}
