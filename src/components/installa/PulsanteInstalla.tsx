"use client";

import { useEffect, useState } from "react";

type Richiesta = Event & { prompt: () => Promise<unknown> };

// solo dove il browser lo permette (Chrome su Android e computer): altrove restano le istruzioni
export function PulsanteInstalla() {
  const [richiesta, setRichiesta] = useState<Richiesta | null>(null);

  useEffect(() => {
    const tieni = (e: Event) => {
      e.preventDefault();
      setRichiesta(e as Richiesta);
    };
    window.addEventListener("beforeinstallprompt", tieni);
    return () => window.removeEventListener("beforeinstallprompt", tieni);
  }, []);

  if (!richiesta) return null;
  return (
    <button type="button" className="btn-pieno" onClick={() => richiesta.prompt().then(() => setRichiesta(null))}>
      Installa ora
    </button>
  );
}
