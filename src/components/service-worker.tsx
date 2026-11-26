"use client";

import { useEffect } from "react";

// Only in production. During development scripts and styles keep the same file names, so a
// service worker would go on serving old versions; any worker left from before is removed.
export function ServiceWorker() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js");
      return;
    }
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => registrations.forEach((registration) => registration.unregister()));
    caches.keys().then((keys) => keys.forEach((key) => caches.delete(key)));
  }, []);
  return null;
}
