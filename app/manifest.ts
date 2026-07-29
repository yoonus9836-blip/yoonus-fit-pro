import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Yoonus Fit Pro",
    short_name: "Yoonus Fit",
    description: "Personal gym planner and workout log for Yoonus",
    start_url: "/",
    display: "standalone",
    background_color: "#07110d",
    theme_color: "#07110d",
    orientation: "portrait",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }
    ]
  };
}
