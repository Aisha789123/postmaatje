"use client";

import { useEffect, useId, useRef, useState } from "react";

// A button that opens a small panel. Closes on Escape, on a click outside and after a choice.
export function Menu({
  label,
  button,
  buttonClass,
  children,
}: {
  label: string;
  button: React.ReactNode;
  buttonClass: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function close(event: Event) {
      if (
        event instanceof KeyboardEvent
          ? event.key === "Escape"
          : !root.current?.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [open]);

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={buttonClass}
      >
        {button}
        <span className="sr-only">{label}</span>
      </button>
      {open && (
        <div
          id={panelId}
          onClick={(event) => (event.target as HTMLElement).closest("a, button") && setOpen(false)}
          className="absolute end-0 z-20 mt-2 min-w-52 rounded-xl border border-line bg-white p-2 shadow-lg"
        >
          {children}
        </div>
      )}
    </div>
  );
}

export const menuItemClass =
  "flex w-full items-center rounded-lg px-3 py-3 text-start font-bold text-ink no-underline hover:bg-primary-soft aria-[current=true]:bg-primary-soft";
