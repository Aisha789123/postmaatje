import type { Metadata } from "next";
import Link from "next/link";
import { requireUserId } from "@/auth";
import { Icon } from "@/components/icon";
import { LetterSketch } from "@/components/letter-sketch";
import { UrgencyLabel } from "@/components/urgency-label";
import { db } from "@/lib/db";
import { fill, formatDate, formatDaysUntil } from "@/lib/format";
import { getLanguageCode } from "@/lib/i18n";
import type { LanguageCode } from "@/lib/languages";
import { upcomingDeadlines } from "@/lib/letters";
import { messages, type Messages } from "@/messages";

// Personal data: always rendered for this request, never cached.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return { title: messages[await getLanguageCode()].letters.title };
}

export default async function LettersPage() {
  const language = await getLanguageCode();
  const t = messages[language];
  const userId = await requireUserId("/letters");

  const [deadlines, letters] = await Promise.all([
    upcomingDeadlines(userId),
    db.letter.findMany({ where: { userId }, orderBy: { createdAt: "desc" } }),
  ]);
  const open = letters.filter((letter) => letter.status !== "DONE");
  const done = letters.filter((letter) => letter.status === "DONE");

  if (letters.length === 0) {
    return (
      <div className="content section space-y-6">
        <h1 className="text-3xl font-bold">{t.letters.title}</h1>
        <section className="panel flex flex-col items-center gap-4 py-10 text-center">
          <div className="w-40">
            <LetterSketch />
          </div>
          <h2 className="text-2xl font-bold">{t.letters.emptyTitle}</h2>
          <p className="max-w-md text-lg">{t.letters.empty}</p>
          <Link href="/upload" className="button">
            {t.nav.upload}
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="content section space-y-[48px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{t.letters.title}</h1>
        <Link href="/upload" className="button">
          {t.nav.upload}
        </Link>
      </div>

      <section aria-labelledby="soon-title">
        <h2 id="soon-title" className="mb-4 text-2xl font-bold">
          {t.letters.soonTitle}
        </h2>
        {deadlines.length === 0 ? (
          <p className="text-lg">{t.letters.noDeadlines}</p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {deadlines.map((deadline) => {
              const date = deadline.date.toISOString();
              return (
                <li key={deadline.id}>
                  <CardLink href={`/letters/${deadline.letter.id}`}>
                    <span className="block text-2xl leading-tight font-bold">
                      {formatDate(date, language)}
                    </span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="rounded-full bg-primary-soft px-3 py-0.5 text-base font-bold text-primary">
                        {formatDaysUntil(date, language)}
                      </span>
                      <span className="font-bold">{deadline.label}</span>
                    </span>
                    <span className="mt-1 block text-muted">{deadline.letter.subject}</span>
                  </CardLink>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <LetterList title={t.letters.open} letters={open} language={language} t={t} />
      <LetterList title={t.letters.done} letters={done} language={language} t={t} />
    </div>
  );
}

type LetterSummary = Awaited<ReturnType<typeof db.letter.findMany>>[number];

function LetterList({
  title,
  letters,
  language,
  t,
}: {
  title: string;
  letters: LetterSummary[];
  language: LanguageCode;
  t: Messages;
}) {
  if (letters.length === 0) return null;
  return (
    <section aria-label={title}>
      <h2 className="mb-4 text-2xl font-bold">{title}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {letters.map((letter) => (
          <li key={letter.id}>
            <CardLink href={`/letters/${letter.id}`}>
              <span className="flex flex-wrap items-center gap-2">
                <UrgencyLabel urgency={letter.urgency} t={t} />
                <span className="rounded-full bg-paper px-3 py-0.5">
                  {t.result.statuses[letter.status]}
                </span>
              </span>
              <span className="mt-2 block text-xl font-bold">{letter.subject}</span>
              <span className="block">{letter.sender}</span>
              <span className="block text-muted">
                {fill(t.letters.added, {
                  date: formatDate(letter.createdAt.toISOString(), language),
                })}
              </span>
            </CardLink>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CardLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="panel flex h-full items-center gap-4 no-underline transition-colors hover:border-primary hover:bg-primary-soft/40"
    >
      <span className="min-w-0 flex-1 break-words">{children}</span>
      <span className="text-primary">
        <Icon name="arrow" size={28} />
      </span>
    </Link>
  );
}
