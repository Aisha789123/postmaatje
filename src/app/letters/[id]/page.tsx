import { notFound, redirect } from "next/navigation";
import { currentUserId } from "@/auth";
import { SavedLetter } from "@/components/saved-letter";
import { db } from "@/lib/db";
import { getLanguageCode } from "@/lib/i18n";
import { isLanguageCode } from "@/lib/languages";
import { findLetter, letterView } from "@/lib/letters";

export default async function LetterPage({ params }: { params: Promise<{ id: string }> }) {
  const userId = await currentUserId();
  if (!userId) redirect("/login");
  const letter = await findLetter(userId, (await params).id);
  if (!letter) notFound();

  // Open in the reader's language if it is already there; translating happens on request.
  const preferred = await getLanguageCode();
  const hasPreferred = await db.explanation.count({
    where: { letterId: letter.id, language: preferred },
  });
  const language = hasPreferred || !isLanguageCode(letter.language) ? preferred : letter.language;

  return <SavedLetter letter={await letterView(letter, language)} />;
}
