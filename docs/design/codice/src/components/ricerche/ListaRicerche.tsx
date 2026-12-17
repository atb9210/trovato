// src/components/ricerche/ListaRicerche.tsx
"use client";

import { useState, useTransition } from "react";
import { eliminaRicerca } from "@/lib/contratto";
import { RigaRicerca, type RicercaItem } from "./RigaRicerca";
import { ModaleConferma } from "./ModaleConferma";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";

export function ListaRicerche({ iniziali }: { iniziali: RicercaItem[] }) {
  const [ricerche, setRicerche] = useState(iniziali);
  const [daEliminare, setDaEliminare] = useState<RicercaItem | null>(null);
  const [errore, setErrore] = useState<string | null>(null);
  const [inCorso, startTransition] = useTransition();

  function conferma() {
    if (!daEliminare) return;
    const target = daEliminare;
    setErrore(null);
    startTransition(async () => {
      const res = await eliminaRicerca({ id: target.id });
      setDaEliminare(null);
      if (res.ok) {
        setRicerche((prev) => prev.filter((r) => r.id !== target.id));
      } else {
        setErrore("Impossibile eliminare la ricerca. Riprova.");
      }
    });
  }

  return (
    <>
      {errore && (
        <div className="p-4">
          <AvvisoErrore messaggio={errore} />
        </div>
      )}
      <div>
        {ricerche.map((r) => (
          <RigaRicerca key={r.id} ricerca={r} onChiediElimina={setDaEliminare} />
        ))}
      </div>
      <ModaleConferma
        parola={daEliminare?.parola ?? null}
        inCorso={inCorso}
        onAnnulla={() => setDaEliminare(null)}
        onConferma={conferma}
      />
    </>
  );
}
