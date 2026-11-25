import { unauthorized } from "@/lib/api";
import { deleteOldFiles, sendReminders } from "@/lib/jobs";

// Call once a day from a scheduler: POST with "Authorization: Bearer $CRON_SECRET".
export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return unauthorized();
  }
  const reminders = await sendReminders();
  const deletedFiles = await deleteOldFiles();
  return Response.json({ reminders, deletedFiles });
}
