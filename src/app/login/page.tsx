import type { Metadata } from "next";
import Link from "next/link";
import { LinkForm, PasswordForm } from "@/components/auth-forms";
import { getMessages } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).auth.loginTitle };
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; next?: string }>;
}) {
  const t = await getMessages();
  const { sent, next } = await searchParams;

  if (sent) {
    return (
      <div className="narrow section">
        <div className="panel space-y-3">
          <h1 className="text-3xl font-bold">{t.auth.loginTitle}</h1>
          <p role="status" className="text-lg">
            {t.auth.linkSent}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="narrow section space-y-8">
      <div>
        <h1 className="mb-3 text-3xl font-bold">{t.auth.loginTitle}</h1>
        <p className="text-lg">{t.auth.why}</p>
      </div>
      <section className="panel">
        <PasswordForm mode="login" next={next} />
        <p className="mt-4">
          {t.auth.noAccount}{" "}
          <Link href="/register" className="link">
            {t.auth.register}
          </Link>
        </p>
      </section>
      <section className="panel space-y-3" aria-labelledby="link-title">
        <h2 id="link-title" className="text-xl font-bold">
          {t.auth.linkTitle}
        </h2>
        <p>{t.auth.linkText}</p>
        <LinkForm next={next} />
      </section>
    </div>
  );
}
