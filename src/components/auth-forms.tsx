"use client";

import { useActionState } from "react";
import { login, register, sendLink, type FormState } from "@/app/login/actions";
import { errorText } from "@/lib/errors";
import { useI18n } from "./i18n";

type Action = (state: FormState, form: FormData) => Promise<FormState>;

export function PasswordForm({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const { t } = useI18n();
  return (
    <AuthForm action={mode === "login" ? login : register} submit={t.auth[mode]} next={next}>
      <EmailField id={`${mode}-email`} />
      <div>
        <label htmlFor={`${mode}-password`} className="label">
          {t.auth.password}
        </label>
        <input
          id={`${mode}-password`}
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          aria-describedby={mode === "register" ? "password-hint" : undefined}
          className="field"
        />
        {mode === "register" && (
          <p id="password-hint" className="mt-1 text-muted">
            {t.auth.passwordHint}
          </p>
        )}
      </div>
      {mode === "login" && (
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="remember"
            aria-describedby="remember-hint"
            className="mt-1 size-6 shrink-0 accent-primary"
          />
          <span>
            <span className="block font-bold">{t.auth.remember}</span>
            <span id="remember-hint" className="block text-muted">
              {t.auth.rememberHint}
            </span>
          </span>
        </label>
      )}
    </AuthForm>
  );
}

export function LinkForm({ next }: { next?: string }) {
  const { t } = useI18n();
  return (
    <AuthForm action={sendLink} submit={t.auth.linkButton} next={next}>
      <EmailField id="link-email" />
    </AuthForm>
  );
}

function AuthForm({
  action,
  submit,
  next,
  children,
}: {
  action: Action;
  submit: string;
  next?: string;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const [state, formAction, pending] = useActionState(action, null);
  if (state && "sent" in state) {
    return (
      <p role="status" className="notice text-lg">
        {t.auth.linkSent}
      </p>
    );
  }
  return (
    <form action={formAction} className="space-y-4">
      {next && <input type="hidden" name="next" value={next} />}
      {children}
      {state && "error" in state && (
        <p role="alert" className="alert">
          {errorText(t, state.error)}
        </p>
      )}
      <button type="submit" className="button w-full" disabled={pending}>
        {submit}
      </button>
    </form>
  );
}

function EmailField({ id }: { id: string }) {
  const { t } = useI18n();
  return (
    <div>
      <label htmlFor={id} className="label">
        {t.auth.email}
      </label>
      <input id={id} name="email" type="email" required autoComplete="email" className="field" />
    </div>
  );
}
