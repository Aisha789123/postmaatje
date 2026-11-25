import { currentUserId } from "@/auth";
import { analyzeLetter } from "@/lib/ai";
import { errorResponse, unauthorized } from "@/lib/api";
import { db } from "@/lib/db";
import { readLetterForm } from "@/lib/letter-input";
import { saveLetter } from "@/lib/letters";

export const maxDuration = 300;

export async function GET() {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const letters = await db.letter.findMany({
    where: { userId },
    select: {
      id: true,
      sender: true,
      subject: true,
      urgency: true,
      status: true,
      createdAt: true,
      deadlines: { select: { date: true, label: true }, orderBy: { date: "asc" } },
    },
    orderBy: { createdAt: "desc" },
  });
  return Response.json({ letters });
}

// Unreadable letters are not saved; the client gets the explanation of what went wrong.
export async function POST(request: Request) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  try {
    const { pages, language } = await readLetterForm(await request.formData());
    const explanation = await analyzeLetter(pages, language);
    if (!explanation.readable) return Response.json({ explanation, language });
    const letter = await saveLetter(userId, explanation, language, pages);
    return Response.json({ id: letter.id, explanation, language }, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
