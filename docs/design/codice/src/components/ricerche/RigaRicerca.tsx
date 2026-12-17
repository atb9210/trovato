// src/components/ricerche/RigaRicerca.tsx
import { formatOra, nomeRegione } from "@/lib/formato";
import { Icona } from "@/components/comuni/Icona";

export type RicercaItem = {
  id: number;
  parola: string;
  regione: string | null;
  prezzoMax: number | null;
  frequenza: number;
  prossimo: number;
  avviata: boolean;
};

export function RigaRicerca({
  ricerca,
  onChiediElimina,
}: {
  ricerca: RicercaItem;
  onChiediElimina: (ricerca: RicercaItem) => void;
}) {
  const ultimo =
    ricerca.avviata && ricerca.prossimo > 0
      ? formatOra(ricerca.prossimo - ricerca.frequenza * 60_000)
      : null;

  return (
    <div className="flex items-start justify-between gap-2 border-b border-border-subtle bg-bg-surface px-4 py-3.5">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="text-[15px] font-semibold leading-5 text-text-primary">
          {ricerca.parola}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex h-6 items-center rounded-[6px] border border-border-subtle bg-bg-canvas px-2 text-[12px] font-semibold text-text-secondary">
            {nomeRegione(ricerca.regione)}
          </span>
          <span className="inline-flex h-6 items-center rounded-[6px] border border-border-subtle bg-bg-canvas px-2 text-[12px] font-semibold text-text-secondary">
            {ricerca.prezzoMax !== null ? `Max ${ricerca.prezzoMax} €` : "Senza limite"}
          </span>
          <span className="inline-flex h-6 items-center rounded-[6px] border border-border-subtle bg-bg-canvas px-2 text-[12px] font-semibold text-text-secondary">
            {ricerca.frequenza} min
          </span>
        </div>
        {!ricerca.avviata ? (
          <div className="text-[13px] font-medium leading-[18px] text-brand-text">
            Primo controllo in corso
          </div>
        ) : (
          <div className="flex flex-col gap-0.5 text-[13px] leading-[18px] text-text-secondary">
            <span>Ultimo controllo: {ultimo}</span>
            <span>Prossimo controllo: {formatOra(ricerca.prossimo)}</span>
          </div>
        )}
      </div>
      <button
        type="button"
        aria-label={`Elimina ${ricerca.parola}`}
        onClick={() => onChiediElimina(ricerca)}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-text-secondary active:bg-bg-danger-soft active:text-danger focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-danger"
      >
        <Icona nome="elimina" dimensione={18} />
      </button>
    </div>
  );
}
