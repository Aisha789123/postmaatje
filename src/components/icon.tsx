const paths = {
  camera:
    "M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm8 3.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z",
  file: "M6 3h8l4 4v14H6V3Zm8 0v4h4M9 12h6M9 16h6",
  up: "M12 19V5m-6 6 6-6 6 6",
  trash: "M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13",
  calendar: "M4 6h16v14H4V6Zm0 4h16M8 3v5m8-5v5",
  speaker: "M4 9h4l5-4v14l-5-4H4V9Zm12 0a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12",
  stop: "M7 7h10v10H7z",
  copy: "M9 9h11v11H9V9Zm-5 6V4h11",
  download: "M12 4v11m-5-5 5 5 5-5M5 20h14",
  check: "m5 12 5 5 9-10",
  arrow: "M5 12h14m-6-6 6 6-6 6",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-11v6m0-9v.01",
  inbox: "M3 13h5l2 3h4l2-3h5M3 13l2.5-8h13L21 13v6H3v-6Z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  shield: "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z",
} as const;

export function Icon({ name, size = 24 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={name === "arrow" ? "shrink-0 rtl:-scale-x-100" : "shrink-0"}
    >
      <path d={paths[name]} />
    </svg>
  );
}
