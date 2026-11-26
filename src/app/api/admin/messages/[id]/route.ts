import { z } from "zod";
import { errorResponse, notFound } from "@/lib/api";
import { logAction, notAdmin, requireAdmin } from "@/lib/admin-access";
import { db } from "@/lib/db";

const changesSchema = z.object({ handled: z.boolean() });

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin) return notAdmin();
  const { id } = await params;
  try {
    const { handled } = changesSchema.parse(await request.json());
    const { count } = await db.contactMessage.updateMany({
      where: { id },
      data: { handledAt: handled ? new Date() : null },
    });
    if (!count) return notFound();
    await logAction(admin, handled ? "message.handled" : "message.reopened", id);
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
