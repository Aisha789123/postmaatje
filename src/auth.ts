import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
import { redirect } from "next/navigation";
import { cache } from "react";
import Credentials from "next-auth/providers/credentials";
import Nodemailer from "next-auth/providers/nodemailer";
import { z } from "zod";
import { db } from "@/lib/db";
import { getMessages } from "@/lib/i18n";
import { sendMail } from "@/lib/mail";
import { verifyPassword } from "@/lib/password";

export const passwordSchema = z.string().min(8).max(200);

export const credentialsSchema = z.object({
  email: z.email().transform((email) => email.toLowerCase()),
  password: passwordSchema,
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  pages: { signIn: "/login", verifyRequest: "/login?sent=1" },
  // Auth errors can include e-mail addresses; only the error name is logged.
  logger: { error: (error) => console.error("Auth error:", error.name) },
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        const parsed = credentialsSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const user = await db.user.findUnique({ where: { email: parsed.data.email } });
        if (!user?.passwordHash) return null;
        if (!(await verifyPassword(parsed.data.password, user.passwordHash))) return null;
        return { id: user.id, email: user.email };
      },
    }),
    Nodemailer({
      server: process.env.SMTP_URL,
      from: process.env.MAIL_FROM,
      async sendVerificationRequest({ identifier, url }) {
        const t = await getMessages();
        await sendMail(
          identifier,
          t.auth.mailSubject,
          `${t.auth.mailText}\n\n${url}\n\n${t.auth.mailIgnore}`,
        );
      },
    }),
  ],
  callbacks: {
    // Blocked accounts cannot log in, neither with a password nor with an e-mail link.
    // The first time someone confirms an address through an e-mail link, a password that was
    // set before the address was confirmed is removed: it may have been chosen by someone else.
    async signIn({ user, account, email }) {
      if (!user.email) return true;
      const found = await db.user.findUnique({
        where: { email: user.email },
        select: { id: true, blockedAt: true, emailVerified: true, passwordHash: true },
      });
      if (found?.blockedAt) return false;
      const confirming = account?.provider === "nodemailer" && !email?.verificationRequest;
      if (found && confirming && !found.emailVerified && found.passwordHash) {
        await db.user.update({ where: { id: found.id }, data: { passwordHash: null } });
      }
      return true;
    },
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      session.issuedAt = token.iat;
      return session;
    },
  },
});

const activeInterval = 60 * 60 * 1000;

// The logged-in user, or null when logged out, deleted or blocked. A session is a signed
// token in a cookie; tokens issued before the last logout ("sessionsFrom") are refused, so
// logging out ends the session on the server too. Keeps "last active" up to date, at most
// once an hour. Cached per request.
export const currentUser = cache(async () => {
  const session = await auth();
  const id = session?.user?.id;
  if (!id) return null;
  const user = await db.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      role: true,
      emailVerified: true,
      blockedAt: true,
      lastActiveAt: true,
      sessionsFrom: true,
    },
  });
  if (!user || user.blockedAt || issuedBefore(session.issuedAt, user.sessionsFrom)) return null;
  if (!user.lastActiveAt || Date.now() - user.lastActiveAt.getTime() > activeInterval) {
    await db.user.update({ where: { id }, data: { lastActiveAt: new Date() } });
  }
  return user;
});

export async function currentUserId(): Promise<string | null> {
  return (await currentUser())?.id ?? null;
}

// For pages that need an account: without a valid session, go to login and come back after.
export async function requireUserId(path: string): Promise<string> {
  const id = await currentUserId();
  if (!id) redirect(`/login?next=${encodeURIComponent(path)}`);
  return id;
}

function issuedBefore(issuedAt: number | undefined, sessionsFrom: Date | null) {
  if (!sessionsFrom) return false;
  return !issuedAt || issuedAt < Math.floor(sessionsFrom.getTime() / 1000);
}

// Ends every session of the current user and removes the session cookie.
export async function endSession() {
  const id = (await auth())?.user?.id;
  if (id) await db.user.updateMany({ where: { id }, data: { sessionsFrom: new Date() } });
  await signOut({ redirect: false });
}
