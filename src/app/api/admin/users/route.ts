import { listUsers, parseUserQuery } from "@/lib/admin";
import { notAdmin, requireAdmin } from "@/lib/admin-access";

// Same query parameters as the admin page: q, status, sort, dir and page.
export async function GET(request: Request) {
  if (!(await requireAdmin())) return notAdmin();
  return Response.json(await listUsers(parseUserQuery(new URL(request.url).searchParams)));
}
