import { z } from "zod";
import { currentUserId } from "@/auth";
import { errorResponse, unauthorized } from "@/lib/api";
import { db } from "@/lib/db";

const subscriptionSchema = z.object({
  endpoint: z.url(),
  keys: z.object({ p256dh: z.string(), auth: z.string() }),
});

export async function POST(request: Request) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  try {
    const { endpoint, keys } = subscriptionSchema.parse(await request.json());
    await db.pushSubscription.upsert({
      where: { endpoint },
      create: { userId, endpoint, ...keys },
      update: { userId, ...keys },
    });
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(request: Request) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  try {
    const { endpoint } = z.object({ endpoint: z.url() }).parse(await request.json());
    await db.pushSubscription.deleteMany({ where: { endpoint, userId } });
    return new Response(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
