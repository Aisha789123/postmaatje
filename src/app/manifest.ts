import type { MetadataRoute } from "next";
import { getMessages } from "@/lib/i18n";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const t = await getMessages();
  return {
    name: "PostMaatje",
    short_name: "PostMaatje",
    description: t.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f6f3ec",
    theme_color: "#1d5c55",
    icons: [192, 512].flatMap((size) => [
      { src: `/app-icon/${size}`, sizes: `${size}x${size}`, type: "image/png", purpose: "any" },
      {
        src: `/app-icon/${size}?maskable`,
        sizes: `${size}x${size}`,
        type: "image/png",
        purpose: "maskable",
      },
    ]),
  };
}
