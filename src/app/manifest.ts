import type { MetadataRoute } from "next";

// "Aggiungi a schermata Home": si apre a tutto schermo, come un'app
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trovato",
    short_name: "Trovato",
    start_url: "/annunci",
    display: "standalone",
    background_color: "#F4F4F5",
    theme_color: "#C2410C",
    icons: [
      { src: "/icona-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icona-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icona-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
