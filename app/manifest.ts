import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CNC Intelligence",
    short_name: "CNC Intelligence",
    description: "AI consulting and custom software development for Malaysia and Singapore.",
    start_url: "/",
    display: "browser",
    background_color: "#17212b",
    theme_color: "#17212b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
