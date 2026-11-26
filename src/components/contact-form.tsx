"use client";

import { useId, useState } from "react";
import { errorText } from "@/lib/errors";
import { useI18n } from "./i18n";

export function ContactForm({ kind }: { kind: "CONTACT" | "ORGANIZATION" }) {
  const { t } = useI18n();
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const response = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind, ...Object.fromEntries(new FormData(event.currentTarget)) }),
    }).catch(() => null);
    setState(response?.ok ? "sent" : "error");
  }

  if (state === "sent") {
    return (
      <p role="status" className="notice text-lg">
        {t.form.sent}
      </p>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field name="name" label={t.form.name} autoComplete="name" />
      <Field name="email" type="email" label={t.form.email} autoComplete="email" />
      {kind === "ORGANIZATION" && (
        <Field name="organization" label={t.form.organization} autoComplete="organization" />
      )}
      <MessageField label={t.form.message} />
      <div className="hidden" aria-hidden="true">
        <label>
          {t.form.website}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="text-muted">{t.form.note}</p>
      {state === "error" && (
        <p role="alert" className="alert">
          {errorText(t, null)}
        </p>
      )}
      <button type="submit" className="button" disabled={state === "sending"}>
        {t.form.send}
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
      <input id={id} name={name} required maxLength={200} className="field" {...input} />
    </div>
  );
}

function MessageField({ label }: { label: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <textarea id={id} name="message" required maxLength={5000} rows={6} className="field" />
    </div>
  );
}
