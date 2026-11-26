import { notFound } from "@/lib/api";
import { listMessages } from "@/lib/admin";
import { requireAdmin } from "@/lib/admin-access";

export async function GET() {
  if (!(await requireAdmin())) return notFound();
  return Response.json({ messages: await listMessages() });
}
