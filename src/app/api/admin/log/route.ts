import { listLog } from "@/lib/admin";
import { notAdmin, requireAdmin } from "@/lib/admin-access";

export async function GET() {
  if (!(await requireAdmin())) return notAdmin();
  return Response.json({ log: await listLog() });
}
