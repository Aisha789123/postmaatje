import { z } from "zod";
import { apiError, errorResponse, notFound } from "@/lib/api";
import { maskEmail } from "@/lib/admin";
import { logAction, notAdmin, requireAdmin } from "@/lib/admin-access";
import { db } from "@/lib/db";

type Context = { params: Promise<{ id: string }> };

const changesSchema = z.object({ blocked: z.boolean() });

export async function PATCH(request: Request, { params }: Context) {
  const admin = await requireAdmin();
  if (!admin) return notAdmin();
  const { id } = await params;
  if (id === admin.id) return apiError("self", 400);
  try {
    const { blocked } = changesSchema.parse(await request.json());
    const { count } = await db.user.updateMany({
      where: { id },
      data: { blockedAt: blocked ? new Date() : null },
    });
    if (!count) return notFound();
    await logAction(admin, blocked ? "user.block" : "user.unblock", id);
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(_request: Request, { params }: Context) {
  const admin = await requireAdmin();
  if (!admin) return notAdmin();
  const { id } = await params;
  if (id === admin.id) return apiError("self", 400);
  const user = await db.user.findUnique({ where: { id }, select: { email: true } });
  if (!user) return notFound();
  await db.user.delete({ where: { id } });
  await logAction(admin, "user.delete", id, maskEmail(user.email));
  return new Response(null, { status: 204 });
}
