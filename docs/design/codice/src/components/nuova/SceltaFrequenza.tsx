// src/components/nuova/SceltaFrequenza.tsx
import { FREQUENZE } from "@/lib/contratto";

export function SceltaFrequenza({
  valorePredefinito = 30,
  disabilitato = false,
}: {
  valorePredefinito?: number;
  disabilitato?: boolean;
}) {
  return (
    <fieldset disabled={disabilitato} className="flex flex-col gap-2">
      <legend className="text-[14px] font-medium leading-5 text-text-primary">
        Frequenza
      </legend>
      <div className="grid grid-cols-4 gap-2">
        {FREQUENZE.map((f) => (
          <label
            key={f.minuti}
            className="flex min-h-11 cursor-pointer items-center justify-center rounded-[10px] border border-border-strong bg-bg-surface px-2 text-[14px] font-medium text-text-primary has-checked:border-[1.5px] has-checked:border-brand has-checked:bg-bg-accent-soft has-checked:font-semibold has-checked:text-brand-text has-disabled:cursor-not-allowed has-disabled:border-border-subtle has-disabled:bg-bg-subtle has-disabled:text-text-muted"
          >
            <input
              type="radio"
              name="frequenza"
              value={String(f.minuti)}
              defaultChecked={f.minuti === valorePredefinito}
              className="sr-only"
            />
            <span>{f.testo}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
