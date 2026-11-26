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
      <section aria-labelledby="intro-title" className="section">
        <div className="wide grid items-center gap-10 md:grid-cols-2 lg:gap-16">
          <div className="space-y-6">
            <h1
              id="intro-title"
              className="text-4xl leading-tight font-bold sm:text-5xl sm:leading-tight"
            >
              {t.home.title}
            </h1>
            <p className="measure text-xl sm:text-2xl sm:leading-relaxed">{t.home.lead}</p>
            <Link href="/upload" className="button w-full px-8 sm:w-auto">
              {t.home.start}
            </Link>
          </div>
          <div className="mx-auto w-64 sm:w-80 md:w-full md:max-w-md">
            <LetterSketch />
          </div>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="section border-y border-line bg-white">
        <div className="wide">
          <h2 id="steps-title" className="mb-10 text-3xl font-bold">
            {t.home.stepsTitle}
          </h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {t.home.steps.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-4 rounded-2xl bg-paper p-6 lg:p-8">
                <span
                  aria-hidden="true"
                  className="flex size-[48px] shrink-0 items-center justify-center rounded-full bg-primary text-xl leading-none font-bold text-white"
                >
                  {index + 1}
                </span>
                <h3 className="text-xl font-bold">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="example-title" className="section">
        <div className="wide grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4">
            <h2 id="example-title" className="text-3xl font-bold">
              {t.home.exampleTitle}
            </h2>
            <p className="measure text-lg">{t.home.exampleText}</p>
          </div>
          <div className="space-y-6">
            <ExampleExplanation language={language} t={t} />
            <Link href="/upload" className="button-quiet">
              {t.home.exampleMore}
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="kinds-title" className="section pt-0 lg:pt-0">
        <div className="wide">
          <h2 id="kinds-title" className="mb-6 text-3xl font-bold">
            {t.home.kindsTitle}
          </h2>
          <ul className="flex flex-wrap gap-3">
            {t.home.kinds.map((kind) => (
              <li key={kind} className="rounded-full border border-line bg-white px-5 py-2">
                {kind}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="privacy-title" className="section bg-primary-soft">
        <div className="wide space-y-4">
          <h2 id="privacy-title" className="text-3xl font-bold">
            {t.home.privacyTitle}
          </h2>
          <p className="measure text-lg">{t.home.privacyText}</p>
          <Link href="/privacy" className="link inline-block">
            {t.home.privacyLink}
          </Link>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="section bg-white">
        <div className="content space-y-6">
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
