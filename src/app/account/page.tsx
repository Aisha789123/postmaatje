import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentUserId } from "@/auth";
import { AccountSettings, DeleteEverything } from "@/components/account-settings";
import { EmailForm, PasswordForm } from "@/components/credential-forms";
import { PushToggle } from "@/components/push-toggle";
import { db } from "@/lib/db";
import { fill } from "@/lib/format";
import { getMessages } from "@/lib/i18n";
import { fileRetentionDays } from "@/lib/retention";
import { logout } from "../login/actions";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).account.title };
}

export default async function AccountPage() {
  const userId = await currentUserId();
  if (!userId) redirect("/login");
  const user = await db.user.findUnique({ where: { id: userId } });
  if (!user) redirect("/login");
  const t = await getMessages();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-3xl font-bold">{t.account.title}</h1>
        <p className="text-lg">{fill(t.account.loggedIn, { email: user.email })}</p>
      </div>
      <AccountSettings
        initial={{ keepFiles: user.keepFiles, emailReminders: user.emailReminders }}
        days={fileRetentionDays()}
      />
      <PushToggle />
      <EmailForm hasPassword={Boolean(user.passwordHash)} />
      <PasswordForm hasPassword={Boolean(user.passwordHash)} />
      <section className="panel space-y-3" aria-labelledby="export-title">
        <h2 id="export-title" className="text-2xl font-bold">
          {t.account.exportTitle}
        </h2>
        <p>{t.account.exportText}</p>
        <a href="/api/account/export" download className="button-quiet">
          {t.account.exportButton}
        </a>
      </section>
      <form action={logout}>
        <button type="submit" className="button-quiet">
          {t.auth.logout}
        </button>
      </form>
      <DeleteEverything />
    </div>
  );
}
