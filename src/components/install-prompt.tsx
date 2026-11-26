"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useI18n } from "./i18n";

type InstallEvent = Event & { prompt: () => Promise<void> };

const dismissedKey = "postmaatje:install-dismissed";

// Only on phones, only when the app is not installed yet, and never again after closing.
// Android offers an install event; on iPhone we explain how to do it by hand.
export function InstallPrompt() {
  const { t } = useI18n();
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);
  const [closed, setClosed] = useState(false);
  const ios = useSyncExternalStore(subscribeNothing, offerOnIphone, () => false);

  useEffect(() => {
    if (!onPhone() || installed() || dismissed()) return;
    function capture(event: Event) {
      event.preventDefault();
      setInstallEvent(event as InstallEvent);
    }
    window.addEventListener("beforeinstallprompt", capture);
    return () => window.removeEventListener("beforeinstallprompt", capture);
  }, []);

  function close() {
    setClosed(true);
    try {
      localStorage.setItem(dismissedKey, "1");
    } catch {
      // Then it may show up again next visit.
    }
  }

  if (closed || (!installEvent && !ios)) return null;
  return (
    <div
      role="dialog"
      aria-label={t.install.button}
      className="fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-40 flex items-start gap-3 rounded-2xl border border-line bg-white p-4 shadow-lg"
    >
      <div className="flex-1 space-y-3">
        <p>{installEvent ? t.install.text : t.install.ios}</p>
        {installEvent && (
          <button
            type="button"
            className="button min-h-12 px-4 text-base"
            onClick={async () => {
              await installEvent.prompt();
              close();
            }}
          >
            {t.install.button}
          </button>
        )}
      </div>
      <button
        type="button"
        onClick={close}
        aria-label={t.install.close}
        className="flex size-11 shrink-0 items-center justify-center rounded-full text-2xl leading-none hover:bg-paper"
      >
        <span aria-hidden="true">×</span>
      </button>
    </div>
  );
}

function subscribeNothing() {
  return () => {};
}

function offerOnIphone() {
  return /iPhone|iPad/.test(navigator.userAgent) && onPhone() && !installed() && !dismissed();
}

function onPhone() {
  return window.matchMedia("(pointer: coarse) and (max-width: 768px)").matches;
}

function installed() {
  return window.matchMedia("(display-mode: standalone)").matches;
}

function dismissed() {
  try {
    return localStorage.getItem(dismissedKey) === "1";
  } catch {
    return false;
  }
}
