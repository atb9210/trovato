"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { creaRicerca } from "@/lib/contratto";
import { REGIONI } from "@/lib/contratto";
import type { Errore } from "@/lib/contratto";
import { nomeRegione } from "@/lib/formato";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";
import { Campo } from "@/components/comuni/Campo";
import { SceltaFrequenza } from "./SceltaFrequenza";

const MESSAGGI: Record<Errore, string> = {
  non_autorizzato: "Sessione scaduta: accedi di nuovo.",
  dati_non_validi: "Controlla i dati: la parola va da 2 a 60 caratteri, il prezzo è un numero intero.",
  non_trovato: "Ricerca non trovata.",
  sola_lettura: "Demo in sola lettura.",
  limite_ricerche: "Hai raggiunto il limite di ricerche.",
  servizio_non_disponibile: "Servizio non disponibile. Riprova tra poco.",
};

export function FormRicerca({ bloccato }: { bloccato: boolean }) {
  const router = useRouter();
  const [errore, setErrore] = useState<Errore | null>(null);
  const [inCorso, avvia] = useTransition();

  function invia(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const dati = Object.fromEntries(new FormData(form)) as Parameters<typeof creaRicerca>[0];
    avvia(async () => {
      const res = await creaRicerca(dati);
      if (!res.ok) return setErrore(res.errore);
      setErrore(null);
      form.reset();
      router.push("/ricerche");
      router.refresh();
    });
  }

  return (
    <form onSubmit={invia} className="p-4">
      <fieldset disabled={bloccato || inCorso} className="flex flex-col gap-4">
        {errore && <AvvisoErrore messaggio={MESSAGGI[errore]} />}
        <Campo id="parola" etichetta="Parola cercata">
          <input id="parola" name="parola" required minLength={2} maxLength={60} placeholder={'es. ThinkPad "X1" Carbon'} className="campo" />
          <p className="text-[13px] leading-[18px] text-text-secondary">
            Tra virgolette il testo deve comparire identico nel titolo: &quot;M1 Pro&quot; esclude M1, &quot;X1&quot; esclude X13.
          </p>
        </Campo>
        <Campo id="regione" etichetta="Regione">
          <select id="regione" name="regione" className="campo">
            <option value="">Tutta Italia</option>
            {REGIONI.map((slug) => <option key={slug} value={slug}>{nomeRegione(slug)}</option>)}
          </select>
        </Campo>
        <Campo id="prezzoMax" etichetta="Prezzo massimo (facoltativo)">
          <input id="prezzoMax" name="prezzoMax" type="number" min={1} step={1} placeholder="Nessun limite" className="campo" />
        </Campo>
        <SceltaFrequenza />
        <button type="submit" className="btn-pieno mt-2">{inCorso ? "Salvataggio..." : "Salva ricerca"}</button>
      </fieldset>
    </form>
  );
}
