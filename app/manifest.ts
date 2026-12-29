import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/** Used when someone adds the site to their phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Sinan K, web and app developer",
    short_name: "Sinan K",
    description: "Websites, apps, online stores and AI tools for businesses in Perambra, Kozhikode and across Kerala.",
    start_url: "/",
    display: "browser",
    background_color: "#f5f3f8",
    theme_color: "#2fbf7b",
    icons: [
      { src: "/icons/192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
