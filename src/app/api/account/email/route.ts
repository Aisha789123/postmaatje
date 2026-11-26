import { z } from "zod";
import { currentUserId } from "@/auth";
import { apiError, errorResponse, unauthorized } from "@/lib/api";
import { db } from "@/lib/db";
import { checkPassword } from "@/lib/password";

const bodySchema = z.object({
  email: z.email().transform((email) => email.toLowerCase()),
  password: z.string().max(200).optional(),
});

export async function PATCH(request: Request) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  try {
    const { email, password } = bodySchema.parse(await request.json());
    const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
    if (!(await checkPassword(user.passwordHash, password))) return apiError("wrongPassword", 400);
    if (await db.user.findUnique({ where: { email } })) return apiError("taken", 409);
    await db.user.update({ where: { id: userId }, data: { email, emailVerified: null } });
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
