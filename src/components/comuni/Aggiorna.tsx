"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// il service worker avvisa l'app aperta quando arriva una push: si rilegge in quel momento
export function Aggiorna() {
  const router = useRouter();
  useEffect(() => {
    const sw = navigator.serviceWorker;
    if (!sw) return;
    const rileggi = () => router.refresh();
    sw.addEventListener("message", rileggi);
    sw.startMessages();
    return () => sw.removeEventListener("message", rileggi);
  }, [router]);
  return null;
}
