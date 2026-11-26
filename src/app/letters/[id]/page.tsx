import { notFound } from "next/navigation";
import { requireUserId } from "@/auth";
import { SavedLetter } from "@/components/saved-letter";
import { db } from "@/lib/db";
import { getLanguageCode } from "@/lib/i18n";
import { isLanguageCode } from "@/lib/languages";
import { findLetter, letterView } from "@/lib/letters";

// Personal data: always rendered for this request, never cached.
export const dynamic = "force-dynamic";

export default async function LetterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const userId = await requireUserId(`/letters/${id}`);
  const letter = await findLetter(userId, id);
  if (!letter) notFound();

  // Open in the reader's language if it is already there; translating happens on request.
  const preferred = await getLanguageCode();
  const hasPreferred = await db.explanation.count({
    where: { letterId: letter.id, language: preferred },
  });
  const language = hasPreferred || !isLanguageCode(letter.language) ? preferred : letter.language;

  return (
    <div className="wide section">
      <SavedLetter letter={await letterView(letter, language)} />
    </div>
  );
}
