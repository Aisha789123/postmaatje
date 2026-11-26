"use client";

import { usePathname } from "next/navigation";
import { useI18n } from "./i18n";

// Tells visitors the explanations are examples. Not shown in the admin area.
export function ExampleBanner() {
  const { t } = useI18n();
  if (usePathname().startsWith("/admin")) return null;
  return (
    <p className="bg-attention-soft py-2 text-center text-base text-attention">
      <span className="wide block">{t.common.example}</span>
    </p>
  );
}
