import type { Metadata } from "next";
import { requireUserId } from "@/auth";
import { AccountSettings, DeleteEverything } from "@/components/account-settings";
import { EmailForm, PasswordForm } from "@/components/credential-forms";
import { LogoutButton } from "@/components/logout-button";
import { PushToggle } from "@/components/push-toggle";
import { db } from "@/lib/db";
import { fill } from "@/lib/format";
import { getMessages } from "@/lib/i18n";
import { fileRetentionDays } from "@/lib/retention";

// Personal data: always rendered for this request, never cached.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getMessages()).account.title };
}

export default async function AccountPage() {
  const userId = await requireUserId("/account");
  const user = await db.user.findUniqueOrThrow({ where: { id: userId } });
  const t = await getMessages();

  return (
    <div className="narrow section space-y-6">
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
      <LogoutButton className="button-quiet" />
      <DeleteEverything />
    </div>
  );
}
