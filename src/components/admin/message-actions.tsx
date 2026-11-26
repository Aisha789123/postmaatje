"use client";

import { useRouter } from "next/navigation";
import { adminText } from "@/messages/admin";

export function MessageActions({ id, handled }: { id: string; handled: boolean }) {
  const router = useRouter();

  async function toggle() {
    await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ handled: !handled }),
    });
    router.refresh();
  }

  return (
    <button type="button" className="button-quiet" onClick={toggle}>
      {handled ? adminText.messages.reopen : adminText.messages.markHandled}
    </button>
  );
}
