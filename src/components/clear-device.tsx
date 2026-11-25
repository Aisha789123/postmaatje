"use client";

import { useState } from "react";
import { clearLocalData } from "@/lib/local-letter";
import { useI18n } from "./i18n";

export function ClearDevice() {
  const { t } = useI18n();
  const [cleared, setCleared] = useState(false);

  return (
    <div className="space-y-3">
      <button
        type="button"
        className="button-quiet border-urgent text-urgent hover:bg-urgent-soft"
        onClick={() => {
          clearLocalData();
          setCleared(true);
        }}
      >
        {t.privacy.clearDevice}
      </button>
      <p role="status" className="font-bold">
        {cleared && t.privacy.cleared}
      </p>
    </div>
  );
}
