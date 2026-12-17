// src/components/comuni/BarraNav.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icona, type NomeIcona } from "./Icona";

const VOCI: { href: string; label: string; icona: NomeIcona }[] = [
  { href: "/annunci", label: "Annunci", icona: "annunci" },
  { href: "/ricerche", label: "Ricerche", icona: "ricerche" },
  { href: "/nuova", label: "Nuova", icona: "nuova" },
  { href: "/profilo", label: "Profilo", icona: "profilo" },
];

export function BarraNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigazione principale"
      className="fixed bottom-0 left-1/2 z-20 grid w-full max-w-[640px] -translate-x-1/2 grid-cols-4 border-t border-border-subtle bg-bg-surface px-2 pt-1.5 pb-[calc(6px+env(safe-area-inset-bottom))]"
    >
      {VOCI.map((voce) => {
        const attiva = pathname.startsWith(voce.href);
        return (
          <Link
            key={voce.href}
            href={voce.href}
            aria-current={attiva ? "page" : undefined}
            className={`flex min-h-12 flex-col items-center justify-center gap-1 rounded-[10px] text-[11px] font-medium leading-3.5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-focus-ring ${
              attiva ? "text-brand-text" : "text-text-secondary"
            }`}
          >
            <Icona nome={voce.icona} dimensione={22} />
            <span>{voce.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
