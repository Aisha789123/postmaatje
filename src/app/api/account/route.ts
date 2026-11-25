import { z } from "zod";
import { currentUserId } from "@/auth";
import { errorResponse, unauthorized } from "@/lib/api";
import { db } from "@/lib/db";

const settingsSchema = z.object({
  keepFiles: z.boolean().optional(),
  emailReminders: z.boolean().optional(),
});

const settings = { email: true, keepFiles: true, emailReminders: true } as const;

export async function GET() {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  return Response.json(await db.user.findUnique({ where: { id: userId }, select: settings }));
}

export async function PATCH(request: Request) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  try {
    const data = settingsSchema.parse(await request.json());
    return Response.json(await db.user.update({ where: { id: userId }, data, select: settings }));
  } catch (error) {
    return errorResponse(error);
  }
}

// Removes the account and, through cascading deletes, every letter, file and subscription.
export async function DELETE() {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  await db.user.delete({ where: { id: userId } });
  return new Response(null, { status: 204 });
}
