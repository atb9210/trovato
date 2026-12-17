// src/components/ricerche/ListaRicerche.tsx
"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { eliminaRicerca } from "@/lib/contratto";
import { RigaRicerca, type RicercaItem } from "./RigaRicerca";
import { ModaleConferma } from "./ModaleConferma";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";

export function ListaRicerche({ ricerche }: { ricerche: RicercaItem[] }) {
  const router = useRouter();
  const [daEliminare, setDaEliminare] = useState<RicercaItem | null>(null);
  const [errore, setErrore] = useState<string | null>(null);
  const [inCorso, startTransition] = useTransition();

  // riserva per chi ha le notifiche spente: senza push non arriva nessun evento
  const inAttesa = ricerche.some((r) => !r.avviata);
  useEffect(() => {
    if (!inAttesa) return;
    const timer = setInterval(() => router.refresh(), 10_000);
    return () => clearInterval(timer);
  }, [inAttesa, router]);

  function conferma() {
    if (!daEliminare) return;
    const target = daEliminare;
    setErrore(null);
    startTransition(async () => {
      const res = await eliminaRicerca({ id: target.id });
      setDaEliminare(null);
      if (res.ok) {
        router.refresh();
      } else {
        setErrore(res.errore === "sola_lettura" ? "Demo in sola lettura: non puoi eliminare." : "Impossibile eliminare la ricerca. Riprova.");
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
