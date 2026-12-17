// src/app/(app)/error.tsx
"use client";

import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";

export default function ErroreSchermata({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="p-4">
      <AvvisoErrore
        messaggio="Si è verificato un problema imprevisto. Riprova."
        onRiprova={reset}
      />
    </div>
  );
}
