// src/components/nuova/FormRicerca.tsx
"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { creaRicerca, REGIONI } from "@/lib/contratto";
import { nomeRegione } from "@/lib/formato";
import { SceltaFrequenza } from "./SceltaFrequenza";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";

type StatoForm = { errore: string | null };

export function FormRicerca({ bloccato }: { bloccato: boolean }) {
  const router = useRouter();

  async function azione(_prev: StatoForm, fd: FormData): Promise<StatoForm> {
    const res = await creaRicerca({
      parola: String(fd.get("parola") ?? ""),
      regione: String(fd.get("regione") ?? ""),
      prezzoMax: String(fd.get("prezzoMax") ?? ""),
      frequenza: String(fd.get("frequenza") ?? "30"),
    });
    if (!res.ok) {
      return { errore: "Controlla i dati inseriti o riprova." };
    }
    router.push("/ricerche");
    router.refresh();
    return { errore: null };
  }

  const [stato, formAction, inCorso] = useActionState(azione, { errore: null });
  const disabilitato = bloccato || inCorso;

  return (
    <form action={formAction} className="flex flex-col gap-4 p-4">
      {stato.errore && <AvvisoErrore messaggio={stato.errore} />}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="parola" className="text-[14px] font-medium leading-5 text-text-primary">
          Parola cercata
        </label>
        <input
          id="parola"
          name="parola"
          type="text"
          required
          minLength={2}
          maxLength={60}
          disabled={disabilitato}
          placeholder="es. ThinkPad X1 Carbon"
          className="campo disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-bg-subtle disabled:text-text-muted"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="regione" className="text-[14px] font-medium leading-5 text-text-primary">
          Regione
        </label>
        <select
          id="regione"
          name="regione"
          defaultValue=""
          disabled={disabilitato}
          className="campo disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-bg-subtle disabled:text-text-muted"
        >
          <option value="">Tutta Italia</option>
          {REGIONI.map((slug) => (
            <option key={slug} value={slug}>
              {nomeRegione(slug)}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="prezzoMax" className="text-[14px] font-medium leading-5 text-text-primary">
          Prezzo massimo (facoltativo)
        </label>
        <input
          id="prezzoMax"
          name="prezzoMax"
          type="number"
          min={1}
          step={1}
          disabled={disabilitato}
          placeholder="Nessun limite"
          className="campo disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-bg-subtle disabled:text-text-muted"
        />
      </div>

      <SceltaFrequenza disabilitato={disabilitato} />

      <button
        type="submit"
        disabled={disabilitato}
        className="btn-pieno mt-2 disabled:cursor-not-allowed disabled:border disabled:border-border-subtle disabled:bg-bg-subtle disabled:text-text-muted"
      >
        {inCorso ? "Salvataggio..." : "Salva ricerca"}
      </button>
    </form>
  );
}
