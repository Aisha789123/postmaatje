import { credentialsSchema } from "@/auth";
import { apiError, errorResponse } from "@/lib/api";
import { createUser } from "@/lib/users";

export async function POST(request: Request) {
  try {
    const { email, password } = credentialsSchema.parse(await request.json());
    if (!(await createUser(email, password))) return apiError("taken", 409);
    return new Response(null, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
