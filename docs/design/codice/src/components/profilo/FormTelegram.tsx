// src/components/profilo/FormTelegram.tsx
"use client";

import { useActionState } from "react";
import { salvaProfilo } from "@/lib/contratto";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";

type StatoTelegram = { errore: string | null; salvato: boolean };

export function FormTelegram({ chatAttuale }: { chatAttuale: string | null }) {
  async function azione(_prev: StatoTelegram, fd: FormData): Promise<StatoTelegram> {
    const res = await salvaProfilo({
      telegramChat: String(fd.get("telegramChat") ?? "").trim(),
    });
    if (!res.ok) {
      return { errore: "ID chat non valido. Riprova.", salvato: false };
    }
    return { errore: null, salvato: true };
  }

  const [stato, formAction, inCorso] = useActionState(azione, {
    errore: null,
    salvato: false,
  });

  return (
    <form action={formAction} className="flex flex-col gap-3">
      {stato.errore && <AvvisoErrore messaggio={stato.errore} />}
      <label htmlFor="telegramChat" className="text-[14px] font-medium leading-5 text-text-primary">
        ID chat Telegram
      </label>
      <input
        id="telegramChat"
        name="telegramChat"
        type="text"
        defaultValue={chatAttuale ?? ""}
        placeholder="es. 123456789"
        className="campo"
      />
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
