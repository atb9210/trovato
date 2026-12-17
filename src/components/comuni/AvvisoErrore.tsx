// src/components/comuni/AvvisoErrore.tsx
import { Icona } from "./Icona";

export function AvvisoErrore({
  messaggio,
  onRiprova,
}: {
  messaggio: string;
  onRiprova?: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-[12px] border border-danger bg-bg-danger-soft p-3.5 text-[14px] leading-5 text-danger"
    >
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0">
          <Icona nome="avviso" dimensione={18} />
        </span>
        <span>{messaggio}</span>
      </div>
      {onRiprova && (
        <button type="button" onClick={onRiprova} className="btn-secondario self-start">
          Riprova
        </button>
      )}
    </div>
  );
}
