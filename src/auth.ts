import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth from "next-auth";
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
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
});

export async function currentUserId(): Promise<string | null> {
  const session = await auth();
  return session?.user?.id ?? null;
}

export async function currentUser() {
  const id = await currentUserId();
  return id ? db.user.findUnique({ where: { id }, select: { id: true, email: true } }) : null;
}
