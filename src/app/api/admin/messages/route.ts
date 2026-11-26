import { listMessages, parseMessageFilter } from "@/lib/admin";
import { notAdmin, requireAdmin } from "@/lib/admin-access";

// ?status=open (default), handled or all.
export async function GET(request: Request) {
  if (!(await requireAdmin())) return notAdmin();
  const filter = parseMessageFilter(new URL(request.url).searchParams.get("status"));
  return Response.json({ messages: await listMessages(filter) });
}
