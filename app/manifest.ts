import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fff8ec",
    theme_color: "#f47c20",
    orientation: "portrait",
    lang: "te-IN",
    icons: [
      {
        src: "/icons/devotional-icon.svg",
        sizes: "512x512",
        type: "image/svg+xml",
        purpose: "maskable"
      }
    ],
    categories: ["news", "lifestyle", "religion"],
    shortcuts: [
      { name: "పంచాంగం", short_name: "పంచాంగం", url: "/panchangam" },
      { name: "లైవ్ దర్శనం", short_name: "Live", url: "/live-darshan" },
      { name: "సెర్చ్", short_name: "Search", url: "/search" }
    ]
  };
}
