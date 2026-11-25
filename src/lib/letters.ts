import type { Prisma } from "@/generated/prisma/client";
import { translateAnalysis, type LetterPage } from "./ai";
import { deadlinesOf, parseAnalysis, type Analysis } from "./analysis";
import { db } from "./db";
import type { LanguageCode } from "./languages";

export const statuses = ["NEW", "IN_PROGRESS", "DONE"] as const;
export type Status = (typeof statuses)[number];

export type LetterView = {
  id: string;
  status: Status;
  doneSteps: number[];
  createdAt: string;
  language: LanguageCode;
  explanation: Analysis;
  files: { id: string; mediaType: string }[];
};

type StoredLetter = NonNullable<Awaited<ReturnType<typeof findLetter>>>;

export async function saveLetter(
  userId: string,
  analysis: Analysis,
  language: LanguageCode,
  pages: LetterPage[],
) {
  const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
  return db.letter.create({
    data: {
      userId,
      sender: analysis.sender,
      subject: analysis.subject,
      urgency: analysis.urgency,
      language,
      explanations: { create: { language, data: analysis } },
      deadlines: {
        create: deadlinesOf(analysis).map((fact) => ({
          date: new Date(fact.date!),
          label: fact.label,
        })),
      },
      files: { create: user.keepFiles ? pages.flatMap(toFile) : [] },
    },
  });
}

function toFile(page: LetterPage) {
  if (page.type === "text") return [];
  const mediaType = page.type === "pdf" ? "application/pdf" : page.mediaType;
  return [{ mediaType, data: new Uint8Array(page.data) }];
}

export function findLetter(userId: string, id: string) {
  return db.letter.findFirst({
    where: { id, userId },
    include: { files: { select: { id: true, mediaType: true } } },
  });
}

// Explanations are stored per language. A missing language is translated once from the
// original explanation and kept, so switching back and forth costs nothing.
async function explanationFor(letter: StoredLetter, language: LanguageCode): Promise<Analysis> {
  const existing = await db.explanation.findUnique({
    where: { letterId_language: { letterId: letter.id, language } },
  });
  if (existing) return parseAnalysis(existing.data);

  const original = await db.explanation.findUniqueOrThrow({
    where: { letterId_language: { letterId: letter.id, language: letter.language } },
  });
  const translated = await translateAnalysis(parseAnalysis(original.data), language);
  await db.explanation.create({
    data: { letterId: letter.id, language, data: translated as Prisma.InputJsonValue },
  });
  return translated;
}

export async function letterView(letter: StoredLetter, language: LanguageCode): Promise<LetterView> {
  return {
    id: letter.id,
    status: letter.status,
    doneSteps: letter.doneSteps,
    createdAt: letter.createdAt.toISOString(),
    language,
    explanation: await explanationFor(letter, language),
    files: letter.files,
  };
}

export function upcomingDeadlines(userId: string, days = 60) {
  const today = new Date(new Date().toISOString().slice(0, 10));
  return db.deadline.findMany({
    where: {
      letter: { userId, status: { not: "DONE" } },
      date: { gte: today, lte: new Date(today.getTime() + days * 86_400_000) },
    },
    include: { letter: { select: { id: true, subject: true } } },
    orderBy: { date: "asc" },
  });
}
