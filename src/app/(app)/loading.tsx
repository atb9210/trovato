// src/app/(app)/loading.tsx
import { ScheletroRiga } from "@/components/comuni/ScheletroRiga";

export default function Caricamento() {
  return (
    <div aria-busy="true">
      <div className="flex h-14 items-center border-b border-border-subtle bg-bg-surface px-4">
        <div className="h-5 w-28 rounded-[6px] bg-skeleton" />
      </div>
      <ScheletroRiga />
      <ScheletroRiga />
      <ScheletroRiga />
      <ScheletroRiga />
    </div>
  );
}
