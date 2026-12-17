// src/components/comuni/BarraNav.tsx
"use client";

import Link, { useLinkStatus } from "next/link";
import { usePathname } from "next/navigation";
import { Icona, type NomeIcona } from "./Icona";

const VOCI: { href: string; label: string; icona: NomeIcona }[] = [
  { href: "/annunci", label: "Annunci", icona: "annunci" },
  { href: "/ricerche", label: "Ricerche", icona: "ricerche" },
  { href: "/nuova", label: "Nuova", icona: "nuova" },
  { href: "/profilo", label: "Profilo", icona: "profilo" },
];

// si accende al tocco, senza aspettare che la pagina nuova arrivi
function Voce({ icona, label }: { icona: NomeIcona; label: string }) {
  const { pending } = useLinkStatus();
  return (
    <span className={`flex flex-col items-center gap-1 ${pending ? "text-brand-text" : ""}`}>
      <Icona nome={icona} dimensione={22} />
      <span>{label}</span>
    </span>
  );
}

export function BarraNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigazione principale"
      className="fixed bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 z-20 grid w-[calc(100%-32px)] max-w-[420px] -translate-x-1/2 grid-cols-4 gap-1 rounded-full border border-border-subtle bg-bg-surface/75 p-1.5 shadow-lg shadow-black/10 backdrop-blur-xl backdrop-saturate-150"
    >
      {VOCI.map((voce) => {
        const attiva = pathname.startsWith(voce.href);
        return (
          <Link
            key={voce.href}
            href={voce.href}
            aria-current={attiva ? "page" : undefined}
            className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-full text-[11px] transition active:scale-90 font-medium leading-3.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring ${
              attiva ? "bg-bg-accent-soft text-brand-text" : "text-text-secondary"
            }`}
          >
            <Voce icona={voce.icona} label={voce.label} />
          </Link>
        );
      })}
    </nav>
  );
}
