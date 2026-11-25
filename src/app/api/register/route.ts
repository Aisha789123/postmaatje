import { credentialsSchema } from "@/auth";
import { apiError, errorResponse } from "@/lib/api";
import { db } from "@/lib/db";
import { hashPassword } from "@/lib/password";

export async function POST(request: Request) {
  try {
    const { email, password } = credentialsSchema.parse(await request.json());
    if (await db.user.findUnique({ where: { email } })) return apiError("taken", 409);
    await db.user.create({ data: { email, passwordHash: await hashPassword(password) } });
    return new Response(null, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
