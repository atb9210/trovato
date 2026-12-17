// src/components/ricerche/ModaleConferma.tsx
"use client";

import { useEffect, useRef } from "react";

export function ModaleConferma({
  parola,
  inCorso,
  onAnnulla,
  onConferma,
}: {
  parola: string | null;
  inCorso: boolean;
  onAnnulla: () => void;
  onConferma: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (parola && !el.open) el.showModal();
    if (!parola && el.open) el.close();
  }, [parola]);

  return (
    <dialog
      ref={ref}
      onCancel={onAnnulla}
      className="m-auto w-full max-w-[358px] rounded-[12px] border border-border-subtle bg-bg-surface p-5 text-text-primary backdrop:bg-backdrop"
    >
      <h2 className="text-[17px] font-semibold leading-6">
        Eliminare questa ricerca?
      </h2>
      <p className="mt-2 text-[14px] leading-5 text-text-secondary">
        Verranno eliminati anche gli annunci trovati per &ldquo;{parola}&rdquo;.
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={inCorso}
          onClick={onAnnulla}
          className="btn-secondario"
        >
          Annulla
        </button>
        <button
          type="button"
          disabled={inCorso}
          onClick={onConferma}
          className="btn-distruttivo"
        >
          Elimina
        </button>
      </div>
    </dialog>
  );
}
