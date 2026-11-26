"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { errorText } from "@/lib/errors";
import { useI18n } from "./i18n";

type Status = { ok: boolean; text: string } | null;

function useAccountForm(url: string, success: string) {
  const { t } = useI18n();
  const router = useRouter();
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    const response = await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    setBusy(false);
    if (response?.ok) {
      form.reset();
      setStatus({ ok: true, text: success });
      router.refresh();
      return;
    }
    const data = await response?.json().catch(() => null);
    setStatus({
      ok: false,
      text: errorText(t, data?.error === "invalid" ? "password" : data?.error),
    });
  }

  return { submit, status, busy };
}

export function EmailForm({ hasPassword }: { hasPassword: boolean }) {
  const { t } = useI18n();
  const { submit, status, busy } = useAccountForm("/api/account/email", t.account.emailChanged);

  return (
    <AccountForm title={t.account.emailTitle} onSubmit={submit} status={status} busy={busy}>
      <Field name="email" type="email" label={t.account.newEmail} autoComplete="email" />
      {hasPassword && (
        <Field
          name="password"
          type="password"
          label={t.account.currentPassword}
          autoComplete="current-password"
        />
      )}
    </AccountForm>
  );
}

export function PasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const { t } = useI18n();
  const { submit, status, busy } = useAccountForm(
    "/api/account/password",
    t.account.passwordChanged,
  );

  return (
    <AccountForm title={t.account.passwordTitle} onSubmit={submit} status={status} busy={busy}>
      {hasPassword ? (
        <Field
          name="current"
          type="password"
          label={t.account.currentPassword}
          autoComplete="current-password"
        />
      ) : (
        <p>{t.account.noPassword}</p>
      )}
      <Field
        name="password"
        type="password"
        label={t.account.newPassword}
        autoComplete="new-password"
        minLength={8}
      />
    </AccountForm>
  );
}

function AccountForm({
  title,
  onSubmit,
  status,
  busy,
  children,
}: {
  title: string;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  status: Status;
  busy: boolean;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  return (
    <form onSubmit={onSubmit} className="panel space-y-4">
      <h2 className="text-2xl font-bold">{title}</h2>
      {children}
      {status && (
        <p role={status.ok ? "status" : "alert"} className={status.ok ? "notice" : "alert"}>
          {status.text}
        </p>
      )}
      <button type="submit" className="button-quiet" disabled={busy}>
        {t.account.change}
      </button>
    </form>
  );
}

function Field({ name, label, ...input }: React.ComponentProps<"input"> & { label: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <input id={id} name={name} required className="field" {...input} />
    </div>
  );
}
