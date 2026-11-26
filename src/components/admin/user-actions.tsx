"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { fill } from "@/lib/format";
import { adminText } from "@/messages/admin";
import { Menu, menuItemClass } from "../menu";

const text = adminText.users;

// The "..." menu per user. Blocking can be undone and needs no extra step; deleting asks to
// type the e-mail address, so it cannot happen by a slip of the finger.
export function UserActions({
  id,
  email,
  blocked,
}: {
  id: string;
  email: string;
  blocked: boolean;
}) {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const titleId = useId();
  const url = `/api/admin/users/${id}`;

  async function send(init: RequestInit) {
    setBusy(true);
    await fetch(url, init);
    setBusy(false);
    router.refresh();
  }

  function setBlocked(value: boolean) {
    return send({
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ blocked: value }),
    });
  }

  async function remove() {
    await send({ method: "DELETE" });
    dialog.current?.close();
  }

  return (
    <>
      <Menu
        label={fill(text.actionsFor, { email })}
        buttonClass="flex size-10 items-center justify-center rounded-lg border-2 border-line bg-white text-xl leading-none font-bold hover:border-primary"
        button={<span aria-hidden="true">⋯</span>}
      >
        <button type="button" className={menuItemClass} onClick={() => setBlocked(!blocked)}>
          {blocked ? text.unblock : text.block}
        </button>
        <button
          type="button"
          className={`${menuItemClass} text-urgent`}
          onClick={() => {
            setTyped("");
            dialog.current?.showModal();
          }}
        >
          {text.delete}
        </button>
      </Menu>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-2xl border border-line bg-white p-6 text-start text-ink backdrop:bg-ink/50"
      >
        <h2 id={titleId} className="mb-2 text-xl font-bold">
          {text.delete}: <span className="break-all">{email}</span>
        </h2>
        <p className="mb-4">{text.deleteConfirm}</p>
        <label className="label" htmlFor={`${titleId}-email`}>
          {text.typeEmail}
        </label>
        <input
          id={`${titleId}-email`}
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
          autoComplete="off"
          className="field mb-6"
        />
        <div className="flex flex-wrap justify-end gap-3">
          <button type="button" className="button-quiet" onClick={() => dialog.current?.close()}>
            {text.cancel}
          </button>
          <button
            type="button"
            className="button-quiet border-urgent text-urgent hover:bg-urgent-soft"
            disabled={busy || typed.trim().toLowerCase() !== email.toLowerCase()}
            onClick={remove}
          >
            {text.delete}
          </button>
        </div>
      </dialog>
    </>
  );
}
