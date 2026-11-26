import type { Metadata } from "next";
import Link from "next/link";
import { PasswordForm } from "@/components/auth-forms";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).auth.registerTitle };
}

export default async function RegisterPage() {
  const t = await getMessages();

  return (
    <div className="narrow max-w-xl space-y-8">
      <div>
        <h1 className="mb-3 text-3xl font-bold">{t.auth.registerTitle}</h1>
        <p className="text-lg">{t.auth.why}</p>
      </div>
      <section className="panel">
        <PasswordForm mode="register" />
        <p className="mt-4">
          {t.auth.hasAccount}{" "}
          <Link href="/login" className="link">
            {t.auth.login}
          </Link>
        </p>
      </section>
    </div>
  );
}
