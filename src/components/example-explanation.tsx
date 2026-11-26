import Link from "next/link";
import { exampleAnalysis } from "@/lib/ai/mock";
import { deadlinesOf } from "@/lib/analysis";
import { formatDaysUntil } from "@/lib/format";
import type { LanguageCode } from "@/lib/languages";
import type { Messages } from "@/messages";
import { Icon } from "./icon";
import { UrgencyLabel } from "./urgency-label";

// A static preview of what someone gets back, using the example letter.
export function ExampleExplanation({ language, t }: { language: LanguageCode; t: Messages }) {
  const example = exampleAnalysis(language);
  const [deadline] = deadlinesOf(example);

  return (
    <section aria-labelledby="example-title" className="space-y-4">
      <div>
        <h2 id="example-title" className="text-2xl font-bold">
          {t.home.exampleTitle}
        </h2>
        <p className="text-muted">{t.home.exampleText}</p>
      </div>
      <div className="panel space-y-4 shadow-sm">
        <UrgencyLabel urgency={example.urgency} t={t} explain />
        <p className="text-2xl leading-tight font-bold">{example.subject}</p>
        <p className="text-lg">{example.summary}</p>
        <div className="rounded-xl border-2 border-line p-4">
          <p className="font-bold">{deadline.label}</p>
          <p className="text-xl font-bold" dir="ltr">
            {deadline.value}
          </p>
          <p className="font-bold text-primary">{formatDaysUntil(deadline.date!, language)}</p>
          <p className="mt-2 border-s-4 border-stamp ps-3 text-muted">
            {t.result.quote}{" "}
            <span lang="nl" dir="ltr" className="italic">
              {deadline.quote}
            </span>
          </p>
        </div>
        <div>
          <p className="mb-2 font-bold">{t.result.stepsTitle}</p>
          <ul className="space-y-2">
            {example.steps.slice(0, 3).map((step, index) => (
              <li key={step} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={`mt-1 flex size-6 shrink-0 items-center justify-center rounded-md border-2 ${index === 0 ? "border-calm bg-calm text-white" : "border-muted"}`}
                >
                  {index === 0 && <Icon name="check" size={16} />}
                </span>
                {step}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <Link href="/upload" className="link inline-block">
        {t.home.exampleMore}
      </Link>
    </section>
  );
}
