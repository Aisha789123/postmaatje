"use server";

import { AuthError } from "next-auth";
import { z } from "zod";
import { credentialsSchema, endSession, signIn } from "@/auth";
import { createUser } from "@/lib/users";

export type FormState = { error: "wrong" | "taken" | "invalid" | "email" } | null;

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
      redirectTo: nextPath(form),
    });
  } catch (error) {
    if (error instanceof AuthError) return { error: "wrong" };
    throw error;
  }
  return null;
}

export async function sendLink(_state: FormState, form: FormData): Promise<FormState> {
  const email = emailSchema.safeParse(form.get("email"));
  if (!email.success) return { error: "email" };
  await signIn("nodemailer", { email: email.data.toLowerCase(), redirectTo: nextPath(form) });
  return null;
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
