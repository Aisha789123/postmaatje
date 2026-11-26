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
    <>
      <section
        aria-labelledby="intro-title"
        className="grid items-center gap-10 pb-14 lg:grid-cols-[3fr_2fr] lg:pb-20"
      >
        <div className="space-y-6">
          <h1
            id="intro-title"
            className="measure text-4xl leading-tight font-bold sm:text-5xl sm:leading-tight"
          >
            {t.home.title}
          </h1>
          <p className="measure text-xl sm:text-2xl sm:leading-relaxed">{t.home.lead}</p>
          <Link href="/upload" className="button w-full px-8 sm:w-auto">
            {t.home.start}
          </Link>
        </div>
        <div className="flex justify-center">
          <div className="w-64 sm:w-80 lg:w-96">
            <LetterSketch />
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="band border-y border-line bg-white py-14">
        <h2 id="steps-title" className="mb-8 text-3xl font-bold">
          {t.home.stepsTitle}
        </h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {t.home.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-2xl bg-paper p-6 md:flex-col">
              <span
                className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-white"
                aria-hidden="true"
              >
                {index + 1}
              </span>
              <div className="space-y-1">
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        aria-labelledby="example-title"
        className="grid items-start gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20"
      >
        <div className="space-y-5">
          <h2 id="example-title" className="text-3xl font-bold">
            {t.home.exampleTitle}
          </h2>
          <p className="measure text-lg">{t.home.exampleText}</p>
          <div className="space-y-3">
            <h3 className="font-bold">{t.home.kindsTitle}</h3>
            <ul className="flex flex-wrap gap-2">
              {t.home.kinds.map((kind) => (
                <li key={kind} className="rounded-full border border-line bg-white px-4 py-2">
                  {kind}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/upload" className="button-quiet">
            {t.home.exampleMore}
          </Link>
        </div>
        <ExampleExplanation language={language} t={t} />
      </section>

      <section
        aria-labelledby="faq-title"
        className="band -mb-10 grid gap-10 border-t border-line bg-primary-soft py-14 sm:-mb-14 lg:grid-cols-[2fr_3fr] lg:gap-16"
      >
        <div className="space-y-4">
          <h2 id="privacy-title" className="text-3xl font-bold">
            {t.home.privacyTitle}
          </h2>
          <p className="measure text-lg">{t.home.privacyText}</p>
          <Link href="/privacy" className="link inline-block">
            {t.home.privacyLink}
          </Link>
        </div>
        <div className="space-y-4">
          <h2 id="faq-title" className="text-3xl font-bold">
            {t.home.faqTitle}
          </h2>
          <FaqList items={t.faq.items.slice(0, 4)} />
          <Link href="/faq" className="link inline-block">
            {t.home.faqMore}
          </Link>
        </div>
      </section>
    </>
  );
}
