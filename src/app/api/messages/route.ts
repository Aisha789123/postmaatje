import { z } from "zod";
import { errorResponse } from "@/lib/api";
import { db } from "@/lib/db";

const messageSchema = z.object({
  kind: z.enum(["CONTACT", "ORGANIZATION"]),
  name: z.string().trim().min(1).max(200),
  email: z.email().max(200),
  organization: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1).max(5000),
  website: z.string().optional(),
});

// "website" is a field people never see. Bots fill it in; their message is dropped quietly.
export async function POST(request: Request) {
  try {
    const { website, ...data } = messageSchema.parse(await request.json());
    if (!website) await db.contactMessage.create({ data });
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
