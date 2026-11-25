"use client";

import { useEffect, useState } from "react";
import { useI18n } from "./i18n";

type InstallPrompt = Event & { prompt: () => Promise<void> };

// Chrome and Edge offer installing through this event; iOS uses "Add to Home Screen".
export function InstallButton() {
  const { t } = useI18n();
  const [installPrompt, setInstallPrompt] = useState<InstallPrompt | null>(null);

  useEffect(() => {
    function capture(event: Event) {
      event.preventDefault();
      setInstallPrompt(event as InstallPrompt);
    }
    window.addEventListener("beforeinstallprompt", capture);
    return () => window.removeEventListener("beforeinstallprompt", capture);
  }, []);

  if (!installPrompt) return null;
  return (
    <button
      type="button"
      className="button-quiet"
      onClick={async () => {
        await installPrompt.prompt();
        setInstallPrompt(null);
      }}
    >
      {t.install.button}
    </button>
  );
}
