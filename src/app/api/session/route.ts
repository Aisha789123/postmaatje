import { currentUser } from "@/auth";
import { unauthorized } from "@/lib/api";

// Keeps the login session alive ("Ingelogd blijven"). Checking the user also marks the
// session as seen.
export async function POST() {
  return (await currentUser()) ? new Response(null, { status: 204 }) : unauthorized();
}
