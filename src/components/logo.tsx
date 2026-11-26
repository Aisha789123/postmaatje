export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-ink sm:text-xl">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 sm:size-9">
        <rect x="2" y="7" width="26" height="19" rx="4" className="fill-primary" />
        <path
          d="M5.5 11 15 18l9.5-7"
          fill="none"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="26.5" cy="7.5" r="4.5" className="fill-stamp" stroke="white" strokeWidth="2" />
      </svg>
      <span dir="ltr">
        Post<span className="text-primary">Maatje</span>
      </span>
    </span>
  );
}
