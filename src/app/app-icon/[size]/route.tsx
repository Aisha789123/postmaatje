import { ImageResponse } from "next/og";

// PNG icons for the home screen. Maskable icons keep the logo inside the safe zone.
export async function GET(request: Request, { params }: { params: Promise<{ size: string }> }) {
  const size = (await params).size === "512" ? 512 : 192;
  const maskable = new URL(request.url).searchParams.has("maskable");
  const scale = maskable ? 0.6 : 0.8;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: maskable ? "#1d5c55" : "#f6f3ec",
        }}
      >
        <svg width={size * scale} height={size * scale} viewBox="0 0 32 32">
          <rect x="2" y="7" width="26" height="19" rx="4" fill={maskable ? "#f6f3ec" : "#1d5c55"} />
          <path
            d="M5.5 11 15 18l9.5-7"
            fill="none"
            stroke={maskable ? "#1d5c55" : "white"}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="26.5" cy="7.5" r="4.5" fill="#d9892b" stroke="white" strokeWidth="2" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
