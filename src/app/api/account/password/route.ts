import { z } from "zod";
import { currentUserId, passwordSchema } from "@/auth";
import { apiError, errorResponse, unauthorized } from "@/lib/api";
import { db } from "@/lib/db";
import { checkPassword, hashPassword } from "@/lib/password";

const bodySchema = z.object({
  current: z.string().max(200).optional(),
  password: passwordSchema,
});

export async function PATCH(request: Request) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  try {
    const { current, password } = bodySchema.parse(await request.json());
    const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
    if (!(await checkPassword(user.passwordHash, current))) return apiError("wrongPassword", 400);
    await db.user.update({
      where: { id: userId },
      data: { passwordHash: await hashPassword(password) },
    });
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
