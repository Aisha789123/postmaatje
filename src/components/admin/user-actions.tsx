"use client";

import { useRouter } from "next/navigation";
import { adminText } from "@/messages/admin";
import { ConfirmButton } from "../confirm-button";

export function UserActions({ id, blocked }: { id: string; blocked: boolean }) {
  const router = useRouter();
  const text = adminText.users;
  const url = `/api/admin/users/${id}`;

  async function setBlocked(value: boolean) {
    await fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ blocked: value }),
    });
    router.refresh();
  }

  async function remove() {
    await fetch(url, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="flex flex-wrap gap-2">
      {blocked ? (
        <button type="button" className="button-quiet" onClick={() => setBlocked(false)}>
          {text.unblock}
        </button>
      ) : (
        <ConfirmButton
          label={text.block}
          text={text.blockConfirm}
          onConfirm={() => setBlocked(true)}
        />
      )}
      <ConfirmButton label={text.delete} text={text.deleteConfirm} onConfirm={remove} />
    </div>
  );
}
