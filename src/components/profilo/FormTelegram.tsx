// src/components/profilo/FormTelegram.tsx
"use client";

import { useState, useTransition } from "react";
import { salvaProfilo } from "@/lib/contratto";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";
import { Campo } from "@/components/comuni/Campo";

export function FormTelegram({ chatAttuale }: { chatAttuale: string | null }) {
  const [stato, setStato] = useState<{ errore?: string; salvato?: boolean }>({});
  const [inCorso, avvia] = useTransition();

  function invia(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const telegramChat = String(new FormData(e.currentTarget).get("telegramChat")).trim();
    avvia(async () => {
      const res = await salvaProfilo({ telegramChat });
      setStato(res.ok ? { salvato: true } : { errore: "ID chat non valido. Riprova." });
    });
  }

  return (
    <form onSubmit={invia} className="flex flex-col gap-3">
      {stato.errore && <AvvisoErrore messaggio={stato.errore} />}
      <Campo id="telegramChat" etichetta="ID chat Telegram">
        <input
          id="telegramChat"
          name="telegramChat"
          type="text"
          defaultValue={chatAttuale ?? ""}
          placeholder="es. 123456789"
          className="campo"
        />
      </Campo>
      <ol className="list-decimal space-y-1 pl-4 text-[13px] leading-[18px] text-text-secondary">
        <li>Apri Telegram e cerca @userinfobot.</li>
        <li>Invia /start per leggere il tuo ID numerico.</li>
        <li>Incolla il numero e salva.</li>
      </ol>
      <button type="submit" disabled={inCorso} className="btn-pieno">
        {inCorso ? "Salvataggio..." : "Salva ID chat"}
      </button>
      {stato.salvato && (
        <p className="text-[13px] font-medium text-brand-text">ID chat salvato.</p>
      )}
    </form>
  );
}
