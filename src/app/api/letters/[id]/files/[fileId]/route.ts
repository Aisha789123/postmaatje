import { currentUserId } from "@/auth";
import { notFound, unauthorized } from "@/lib/api";
import { db } from "@/lib/db";

type Context = { params: Promise<{ id: string; fileId: string }> };

export async function GET(_request: Request, { params }: Context) {
  const userId = await currentUserId();
  if (!userId) return unauthorized();
  const { id, fileId } = await params;
  const file = await db.letterFile.findFirst({
    where: { id: fileId, letterId: id, letter: { userId } },
  });
  if (!file) return notFound();
  return new Response(file.data, {
    headers: {
      "Content-Type": file.mediaType,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
