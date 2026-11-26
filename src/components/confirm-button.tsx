"use client";

import { useId, useRef, useState } from "react";
import { useI18n } from "./i18n";

const dangerClass = "button-quiet border-urgent text-urgent hover:bg-urgent-soft";

// A button that asks "are you sure?" in a modal dialog before doing something that cannot be undone.
export function ConfirmButton({
  label,
  text,
  onConfirm,
}: {
  label: string;
  text: string;
  onConfirm: () => Promise<void> | void;
}) {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const titleId = useId();

  async function confirm() {
    setBusy(true);
    await onConfirm();
    setBusy(false);
    dialog.current?.close();
  }

  return (
    <>
      <button type="button" className={dangerClass} onClick={() => dialog.current?.showModal()}>
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-2xl border border-line bg-white p-6 text-ink backdrop:bg-ink/50"
      >
        <h2 id={titleId} className="mb-3 text-xl font-bold">
          {label}
        </h2>
        <p className="mb-6">{text}</p>
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" className="button-quiet" onClick={() => dialog.current?.close()}>
            {t.common.cancel}
          </button>
          <button type="button" className={dangerClass} disabled={busy} onClick={confirm}>
            {label}
          </button>
        </div>
      </dialog>
    </>
  );
}
