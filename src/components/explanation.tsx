"use client";

import Link from "next/link";
import { deadlinesOf, type Analysis, type Fact } from "@/lib/analysis";
import { buildIcs } from "@/lib/calendar";
import { downloadFile } from "@/lib/download";
import { fill, formatDaysUntil } from "@/lib/format";
import { getLanguage, languages, type LanguageCode } from "@/lib/languages";
import { CopyButton } from "./copy-button";
import { DraftLetter } from "./draft-letter";
import { useI18n } from "./i18n";
import { Icon } from "./icon";
import { ReadAloud } from "./read-aloud";
import { UrgencyLabel } from "./urgency-label";

type Props = {
  explanation: Analysis;
  language: LanguageCode;
  doneSteps: number[];
  translating: boolean;
  onToggleStep: (index: number) => void;
  onLanguage: (language: LanguageCode) => void;
};

export function Explanation(props: Props) {
  const { explanation, language } = props;
  const { t } = useI18n();

  if (!explanation.readable) {
    return (
      <div className="panel space-y-4" lang={language} dir={getLanguage(language).dir}>
        <h1 className="text-2xl font-bold">{t.result.unreadable}</h1>
        <p className="text-lg">{explanation.summary}</p>
        <Link href="/upload" className="button">
          {t.result.tryAgain}
        </Link>
      </div>
    );
  }

  return (
    // On wide screens dates and amounts stay in view next to the explanation; on phones they
    // follow right after the steps.
    <div
      className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start [&>*]:min-w-0"
      lang={language}
      dir={getLanguage(language).dir}
    >
      <div className="lg:col-start-1">
        <Summary {...props} />
      </div>
      <div className="lg:col-start-1">
        <Steps {...props} />
      </div>
      <div className="lg:sticky lg:top-6 lg:col-start-2 lg:row-span-5 lg:row-start-1">
        <Facts explanation={explanation} language={language} />
      </div>
      <section className="panel lg:col-start-1" aria-labelledby="ignored-title">
        <h2 id="ignored-title" className="mb-2 text-2xl font-bold">
          {t.result.ifIgnoredTitle}
        </h2>
        <p className="text-lg">{explanation.ifIgnored}</p>
      </section>
      <div className="lg:col-start-1">
        <Help explanation={explanation} />
      </div>
      {explanation.draft && (
        <div className="lg:col-start-1">
          <DraftLetter key={explanation.draft} draft={explanation.draft} />
        </div>
      )}
    </div>
  );
}

function Summary({ explanation, language, translating, onLanguage }: Props) {
  const { t } = useI18n();
  const readParts = [
    explanation.subject,
    `${t.result.from}: ${explanation.sender}`,
    explanation.summary,
    t.result.stepsTitle,
    ...explanation.steps,
    ...deadlinesOf(explanation).map((fact) => `${fact.label}: ${fact.value}`),
    t.result.ifIgnoredTitle,
    explanation.ifIgnored,
  ];

  return (
    <section className="panel space-y-4" aria-labelledby="letter-title">
      <UrgencyLabel urgency={explanation.urgency} t={t} explain />
      <h1 id="letter-title" className="text-3xl leading-tight font-bold">
        {explanation.subject}
      </h1>
      <p className="text-lg">
        <span className="font-bold">{t.result.from}:</span> {explanation.sender}
      </p>
      <div>
        <h2 className="mb-1 text-xl font-bold">{t.result.summaryTitle}</h2>
        <p className="text-lg">{explanation.summary}</p>
      </div>
      <p className="flex items-center gap-2 text-base text-muted">
        <Icon name="info" size={20} />
        {t.common.disclaimer}
      </p>
      <div className="flex flex-wrap items-end gap-4 border-t border-line pt-4">
        <ReadAloud key={language} parts={readParts} language={language} />
        <label className="flex flex-col">
          <span className="font-bold">{t.result.language}</span>
          <select
            value={language}
            disabled={translating}
            onChange={(event) => onLanguage(event.target.value as LanguageCode)}
            className="min-h-12 rounded-xl border-2 border-muted bg-white px-3"
          >
            {languages.map((option) => (
              <option key={option.code} value={option.code} lang={option.code}>
                {option.name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p aria-live="polite" className="font-bold">
        {translating && t.result.translating}
      </p>
    </section>
  );
}

function Steps({ explanation, doneSteps, onToggleStep }: Props) {
  const { t } = useI18n();
  const total = explanation.steps.length;
  const done = doneSteps.filter((index) => index < total).length;

  return (
    <section className="panel" aria-labelledby="steps-title">
      <h2 id="steps-title" className="text-2xl font-bold">
        {t.result.stepsTitle}
      </h2>
      {total === 0 ? (
        <p className="mt-2 text-lg">{t.result.noSteps}</p>
      ) : (
        <>
          <p className="mb-4 text-muted">{fill(t.result.progress, { done, total })}</p>
          <ul className="space-y-3">
            {explanation.steps.map((step, index) => (
              <li key={step}>
                <label className="flex cursor-pointer items-start gap-4 rounded-xl border-2 border-line p-4 has-[:checked]:border-calm has-[:checked]:bg-calm-soft">
                  <input
                    type="checkbox"
                    checked={doneSteps.includes(index)}
                    onChange={() => onToggleStep(index)}
                    className="mt-0.5 size-7 shrink-0 accent-primary"
                  />
                  <span className="text-lg">{step}</span>
                </label>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function Facts({ explanation, language }: { explanation: Analysis; language: LanguageCode }) {
  const { t } = useI18n();
  if (explanation.facts.length === 0) return null;
  const deadlines = deadlinesOf(explanation);
  const others = explanation.facts.filter((fact) => !deadlines.includes(fact));

  function addToCalendar(fact: Fact) {
    const ics = buildIcs([
      {
        uid: encodeURIComponent(`${fact.date}-${explanation.subject}-${fact.label}`),
        date: fact.date!,
        title: `${fact.label}: ${explanation.subject}`,
        description: t.reminder.calendarText,
      },
    ]);
    downloadFile("postmaatje.ics", ics, "text/calendar;charset=utf-8");
  }

  return (
    <section className="panel" aria-labelledby="facts-title">
      <h2 id="facts-title" className="text-2xl font-bold">
        {t.result.factsTitle}
      </h2>
      <p className="mb-4 text-muted">{t.result.factsText}</p>
      <ul className="space-y-4">
        {[...deadlines, ...others].map((fact, index) => (
          <li key={`${fact.kind}-${index}`} className="rounded-xl border-2 border-line p-4">
            <p className="font-bold">{fact.label}</p>
            <p className="text-2xl font-bold break-words" dir="ltr">
              {fact.value}
            </p>
            {fact.date && fact.kind === "deadline" && (
              <p className="font-bold text-primary">{formatDaysUntil(fact.date, language)}</p>
            )}
            <figure className="mt-3 border-s-4 border-stamp ps-3">
              <figcaption className="text-muted">{t.result.quote}</figcaption>
              <blockquote lang="nl" dir="ltr" className="italic">
                {fact.quote}
              </blockquote>
            </figure>
            <div className="mt-3 flex flex-wrap gap-3">
              {fact.date && fact.kind === "deadline" && (
                <button type="button" className="button-quiet" onClick={() => addToCalendar(fact)}>
                  <Icon name="calendar" />
                  {t.result.calendar}
                </button>
              )}
              {["amount", "reference", "iban"].includes(fact.kind) && (
                <CopyButton text={fact.value} />
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Help({ explanation }: { explanation: Analysis }) {
  const { t } = useI18n();
  if (explanation.help.length === 0) return null;

  return (
    <section className="panel" aria-labelledby="help-title">
      <h2 id="help-title" className="mb-4 text-2xl font-bold">
        {t.result.helpTitle}
      </h2>
      <ul className="space-y-4">
        {explanation.help.map((item) => (
          <li key={item.id} className="border-s-4 border-primary ps-4">
            <p className="text-lg font-bold">{t.help[item.id].name}</p>
            <p>{t.help[item.id].text}</p>
            <p className="text-muted">{item.reason}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-muted">{t.result.helpText}</p>
    </section>
  );
}
