// src/components/comuni/Intestazione.tsx
import { Suspense } from "react";
import { Saldo } from "./Saldo";

export function Intestazione({
  titolo,
  meta,
}: {
  titolo: string;
  meta?: string;
}) {
  return (
    <header className="flex h-14 items-center justify-between border-b border-border-subtle bg-bg-surface px-4">
      <h1 className="text-[20px] font-semibold leading-7 tracking-[-0.01em] text-text-primary">
        {titolo}
      </h1>
      <div className="flex items-center gap-3">
        {meta && (
          <span className="text-[13px] font-medium text-text-secondary">
            {meta}
          </span>
        )}
        <Suspense>
          <Saldo />
        </Suspense>
      </div>
    </header>
  );
}
