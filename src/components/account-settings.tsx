"use client";

import { useState } from "react";
import { logout } from "@/app/login/actions";
import { fill } from "@/lib/format";
import { clearLocalData } from "@/lib/local-letter";
import { useI18n } from "./i18n";

type Settings = { keepFiles: boolean; emailReminders: boolean };

export function AccountSettings({ initial, days }: { initial: Settings; days: number }) {
  const { t } = useI18n();
  const [settings, setSettings] = useState(initial);
  const [saved, setSaved] = useState(false);

  async function change(name: keyof Settings, value: boolean) {
    setSaved(false);
    setSettings((current) => ({ ...current, [name]: value }));
    const response = await fetch("/api/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [name]: value }),
    });
    setSaved(response.ok);
  }

  return (
    <section className="panel space-y-4" aria-labelledby="settings-title">
      <h2 id="settings-title" className="text-2xl font-bold">
        {t.account.settings}
      </h2>
      <Toggle
        checked={settings.keepFiles}
        onChange={(value) => change("keepFiles", value)}
        label={t.account.keepFiles}
        hint={fill(t.account.keepFilesText, { days })}
      />
      <Toggle
        checked={settings.emailReminders}
        onChange={(value) => change("emailReminders", value)}
        label={t.account.emailReminders}
      />
      <p role="status" className="font-bold text-calm">
        {saved && t.account.saved}
      </p>
    </section>
  );
}

function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-4">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 size-7 shrink-0 accent-primary"
      />
      <span>
        <span className="block text-lg font-bold">{label}</span>
        {hint && <span className="block text-muted">{hint}</span>}
      </span>
    </label>
  );
}

export function DeleteEverything() {
  const { t } = useI18n();

  async function remove() {
    if (!confirm(t.account.deleteConfirm)) return;
    await fetch("/api/account", { method: "DELETE" });
    clearLocalData();
    await logout();
  }

  return (
    <section className="panel space-y-3 border-urgent" aria-labelledby="delete-title">
      <h2 id="delete-title" className="text-2xl font-bold">
        {t.account.deleteTitle}
      </h2>
      <p>{t.account.deleteText}</p>
      <button
        type="button"
        onClick={remove}
        className="button-quiet border-urgent text-urgent hover:bg-urgent-soft"
      >
        {t.account.deleteButton}
      </button>
    </section>
  );
}
