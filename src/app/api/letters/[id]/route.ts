import { z } from "zod";
import { currentUserId } from "@/auth";
import { errorResponse, notFound, unauthorized } from "@/lib/api";
import { db } from "@/lib/db";
import { requestLanguage } from "@/lib/i18n";
import { findLetter, letterView } from "@/lib/letters";
import { statuses } from "@/lib/status";

type Context = { params: Promise<{ id: string }> };

const changesSchema = z.object({
  status: z.enum(statuses).optional(),
  doneSteps: z.array(z.int().min(0).max(100)).max(100).optional(),
});

export async function GET(request: Request, { params }: Context) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const letter = await findLetter(userId, (await params).id);
  if (!letter) return notFound();
  try {
    return Response.json(await letterView(letter, await requestLanguage(request)));
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PATCH(request: Request, { params }: Context) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  try {
    const changes = changesSchema.parse(await request.json());
    const { count } = await db.letter.updateMany({
      where: { id: (await params).id, userId },
      data: changes,
    });
    return count ? new Response(null, { status: 204 }) : notFound();
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const { count } = await db.letter.deleteMany({ where: { id: (await params).id, userId } });
  return count ? new Response(null, { status: 204 }) : notFound();
}
