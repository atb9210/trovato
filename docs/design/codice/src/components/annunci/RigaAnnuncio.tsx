// src/components/annunci/RigaAnnuncio.tsx
import { formatPrezzo, tempoRelativo } from "@/lib/formato";

export type AnnuncioItem = {
  ricercaId: number;
  urn: string;
  titolo: string;
  prezzo: number | null;
  comune: string | null;
  url: string;
  data: string | null;
  parola: string;
};

export function RigaAnnuncio({
  annuncio,
  nuovo = false,
}: {
  annuncio: AnnuncioItem;
  nuovo?: boolean;
}) {
  return (
    <a
      href={annuncio.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex min-h-11 flex-col gap-1.5 border-b border-border-subtle py-3.5 active:bg-bg-subtle focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring ${
        nuovo
          ? "border-l-[3px] border-l-brand bg-bg-accent-soft pr-4 pl-[13px]"
          : "bg-bg-surface px-4"
      }`}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[20px] font-bold leading-6 tracking-[-0.02em] text-text-primary">
          {formatPrezzo(annuncio.prezzo)}
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          {nuovo && (
            <span className="inline-flex h-6 items-center rounded-[6px] border border-brand bg-bg-accent-soft px-2 text-[12px] font-semibold text-brand-text">
              Nuovo
            </span>
          )}
          <span className="text-[13px] leading-[18px] text-text-secondary">
            {tempoRelativo(annuncio.data)}
          </span>
        </div>
      </div>
      <p className="line-clamp-2 text-[15px] font-semibold leading-5 text-text-primary">
        {annuncio.titolo}
      </p>
      <div className="mt-0.5 flex items-center justify-between gap-2">
        <span className="truncate text-[13px] leading-[18px] text-text-secondary">
          {annuncio.comune ?? "Comune non indicato"}
        </span>
        <span className="inline-flex h-6 shrink-0 items-center rounded-[6px] border border-border-subtle bg-bg-canvas px-2 text-[12px] font-semibold text-text-secondary">
          {annuncio.parola}
        </span>
      </div>
    </a>
  );
}
