// A letter with the parts PostMaatje points out: a date, an amount and steps to tick off.
export function LetterSketch() {
  return (
    <svg viewBox="0 0 220 200" className="h-auto w-full max-w-56" aria-hidden="true">
      <rect
        x="20"
        y="10"
        width="150"
        height="180"
        rx="10"
        fill="white"
        stroke="#d8d1c2"
        strokeWidth="2"
      />
      <rect x="38" y="30" width="60" height="9" rx="4" fill="#1d5c55" />
      <rect x="38" y="52" width="110" height="6" rx="3" fill="#d8d1c2" />
      <rect x="38" y="66" width="96" height="6" rx="3" fill="#d8d1c2" />
      <rect x="32" y="80" width="126" height="20" rx="6" fill="#fbeed2" />
      <rect x="38" y="87" width="70" height="6" rx="3" fill="#d9892b" />
      <rect x="38" y="110" width="104" height="6" rx="3" fill="#d8d1c2" />
      <rect x="38" y="124" width="84" height="6" rx="3" fill="#d8d1c2" />
      <rect x="38" y="148" width="50" height="6" rx="3" fill="#d8d1c2" />
      <g transform="translate(120 120)">
        <rect width="92" height="72" rx="12" fill="#1d5c55" />
        {[18, 38, 58].map((y, index) => (
          <g key={y}>
            <rect x="12" y={y - 7} width="14" height="14" rx="4" fill="white" />
            {index < 2 && (
              <path
                d={`M15 ${y} l3 3 l5 -6`}
                fill="none"
                stroke="#1d5c55"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <rect x="32" y={y - 3} width={index === 1 ? 36 : 46} height="6" rx="3" fill="#e2eeea" />
          </g>
        ))}
      </g>
    </svg>
  );
}
