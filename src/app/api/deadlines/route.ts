import { currentUserId } from "@/auth";
import { unauthorized } from "@/lib/api";
import { upcomingDeadlines } from "@/lib/letters";

export async function GET() {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  return Response.json({ deadlines: await upcomingDeadlines(userId) });
}
