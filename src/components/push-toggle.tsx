"use client";

import { useEffect, useState } from "react";
import { useI18n } from "./i18n";

type State = "loading" | "unsupported" | "blocked" | "off" | "on";

const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

export function PushToggle() {
  const { t } = useI18n();
  const [state, setState] = useState<State>("loading");

  useEffect(() => {
    currentState().then(setState);
  }, []);

  async function enable() {
    if ((await Notification.requestPermission()) !== "granted") return setState("blocked");
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: decodeKey(publicKey),
    });
    const response = await fetch("/api/push", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(subscription.toJSON()),
    });
    setState(response.ok ? "on" : "off");
  }

  async function disable() {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    if (subscription) {
      await fetch("/api/push", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ endpoint: subscription.endpoint }),
      });
      await subscription.unsubscribe();
    }
    setState("off");
  }

  const text = {
    loading: null,
    unsupported: t.account.pushUnsupported,
    blocked: t.account.pushBlocked,
    off: null,
    on: t.account.pushEnabled,
  }[state];

  return (
    <section className="panel space-y-3" aria-labelledby="push-title">
      <h2 id="push-title" className="text-2xl font-bold">
        {t.account.pushTitle}
      </h2>
      <p>{t.account.pushText}</p>
      {text && (
        <p role="status" className="font-bold">
          {text}
        </p>
      )}
      {state === "off" && (
        <button type="button" onClick={enable} className="button">
          {t.account.pushOn}
        </button>
      )}
      {state === "on" && (
        <button type="button" onClick={disable} className="button-quiet">
          {t.account.pushOff}
        </button>
      )}
    </section>
  );
}

async function currentState(): Promise<State> {
  if (!publicKey || !("serviceWorker" in navigator) || !("PushManager" in window)) {
    return "unsupported";
  }
  if (Notification.permission === "denied") return "blocked";
  // No worker during development, see ServiceWorker.
  const registration = await navigator.serviceWorker.getRegistration();
  if (!registration) return "unsupported";
  return (await registration.pushManager.getSubscription()) ? "on" : "off";
}

function decodeKey(base64: string): Uint8Array<ArrayBuffer> {
  const padded = (base64 + "=".repeat((4 - (base64.length % 4)) % 4))
    .replace(/-/g, "+")
    .replace(/_/g, "/");
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}
