import { listLog } from "@/lib/admin";
import { notAdmin, requireAdmin } from "@/lib/admin-access";

// Newest first, 50 per page: ?page=2.
export async function GET(request: Request) {
  if (!(await requireAdmin())) return notAdmin();
  const page = Math.max(1, Math.floor(Number(new URL(request.url).searchParams.get("page"))) || 1);
  return Response.json(await listLog(page));
}
