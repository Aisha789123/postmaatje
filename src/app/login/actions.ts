"use server";

import { AuthError } from "next-auth";
import { z } from "zod";
import { credentialsSchema, endSession, signIn } from "@/auth";
import { createUser } from "@/lib/users";

export type FormState =
  { error: "wrong" | "taken" | "invalid" | "email" | "mail" } | { sent: true } | null;

const emailSchema = z.email();

// Only paths on this site, so a link cannot send someone elsewhere after logging in.
function nextPath(form: FormData): string {
  const next = String(form.get("next") ?? "");
  return next.startsWith("/") && !next.startsWith("//") ? next : "/letters";
}

export async function login(_state: FormState, form: FormData): Promise<FormState> {
  try {
    await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      remember: form.get("remember") ?? "",
      redirectTo: nextPath(form),
    });
  } catch (error) {
    if (error instanceof AuthError) return { error: "wrong" };
    throw error;
  }
  return null;
}

// Shows the result in the form instead of redirecting. If the mail server cannot be reached,
// the visitor gets a clear message; the log gets the error name only, never the address.
export async function sendLink(_state: FormState, form: FormData): Promise<FormState> {
  const email = emailSchema.safeParse(form.get("email"));
  if (!email.success) return { error: "email" };
  // Auth.js catches a failing mail server itself and answers with an address that has ?error=.
  const result: unknown = await signIn("nodemailer", {
    email: email.data.toLowerCase(),
    redirectTo: nextPath(form),
    redirect: false,
  }).catch((error: unknown) => error);
  if (typeof result !== "string" || new URL(result, "http://local").searchParams.has("error")) {
    console.error("Login mail failed:", result instanceof Error ? result.name : "mail not sent");
    return { error: "mail" };
  }
  return { sent: true };
}

export async function register(_state: FormState, form: FormData): Promise<FormState> {
  const parsed = credentialsSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: "invalid" };
  if (!(await createUser(parsed.data.email, parsed.data.password))) return { error: "taken" };
  return login(null, form);
}

export async function logout() {
  await endSession();
}
