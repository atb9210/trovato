// src/app/(app)/error.tsx
"use client";

import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";

export default function ErroreSchermata({
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <div className="p-4">
      <AvvisoErrore
        messaggio="Si è verificato un problema imprevisto. Riprova."
        onRiprova={retry}
      />
    </div>
  );
}
