import { currentUserId } from "@/auth";
import { unauthorized } from "@/lib/api";
import { db } from "@/lib/db";

// Everything stored about the user, as the GDPR right of access asks. Only the password
// hash and login tokens are left out.
export async function GET() {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const user = await db.user.findUniqueOrThrow({
    where: { id: userId },
    select: {
      email: true,
      createdAt: true,
      keepFiles: true,
      emailReminders: true,
      letters: {
        select: {
          sender: true,
          subject: true,
          urgency: true,
          status: true,
          language: true,
          doneSteps: true,
          createdAt: true,
          updatedAt: true,
          explanations: { select: { language: true, data: true, createdAt: true } },
          deadlines: { select: { date: true, label: true, remindedAt: true } },
          files: { select: { mediaType: true, data: true, createdAt: true } },
        },
      },
      subscriptions: { select: { endpoint: true, createdAt: true } },
    },
  });
  const data = {
    ...user,
    letters: user.letters.map((letter) => ({
      ...letter,
      files: letter.files.map((file) => ({
        ...file,
        data: Buffer.from(file.data).toString("base64"),
      })),
    })),
  };
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="postmaatje-gegevens.json"',
    },
  });
}
