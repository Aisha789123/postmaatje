import { currentUserId } from "@/auth";
import { notFound, unauthorized } from "@/lib/api";
import { buildIcs } from "@/lib/calendar";
import { db } from "@/lib/db";
import { getMessages } from "@/lib/i18n";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const letter = await db.letter.findFirst({
    where: { id: (await params).id, userId },
    include: { deadlines: true },
  });
  if (!letter) return notFound();

  const t = await getMessages();
  const ics = buildIcs(
    letter.deadlines.map((deadline) => ({
      uid: deadline.id,
      date: deadline.date.toISOString(),
      title: `${deadline.label}: ${letter.subject}`,
      description: t.reminder.calendarText,
    })),
  );
  return new Response(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="postmaatje.ics"',
    },
  });
}
