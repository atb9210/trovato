// src/components/comuni/StatoVuoto.tsx
import Link from "next/link";
import { Icona } from "./Icona";

export function StatoVuoto({
  titolo,
  descrizione,
  azioneLabel,
  azioneHref,
}: {
  titolo: string;
  descrizione: string;
  azioneLabel?: string;
  azioneHref?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
      <span className="text-text-muted">
        <Icona nome="vuoto" dimensione={32} />
      </span>
      <h2 className="text-[17px] font-semibold leading-6 text-text-primary">
        {titolo}
      </h2>
      <p className="max-w-[280px] text-[14px] leading-5 text-text-secondary">
        {descrizione}
      </p>
      {azioneLabel && azioneHref && (
        <Link href={azioneHref} className="btn-pieno mt-1">
          {azioneLabel}
        </Link>
      )}
    </div>
  );
}
