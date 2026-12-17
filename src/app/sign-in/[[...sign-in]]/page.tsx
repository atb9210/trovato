import { SignIn } from "@clerk/nextjs";
import Link from "next/link";
import { Suspense } from "react";
import { entraDemo } from "@/lib/contratto";

// Con il ticket è Clerk a completare l'accesso; senza, c'è solo il pulsante demo
async function Accesso({ searchParams }: Pick<PageProps<"/sign-in/[[...sign-in]]">, "searchParams">) {
  if ((await searchParams).__clerk_ticket) return <SignIn withSignUp={false} />;
  return (
    <form action={entraDemo} className="flex w-full max-w-sm flex-col gap-4 text-center">
      <h1 className="text-[28px] font-bold text-text-primary">Trovato</h1>
      <p className="text-[15px] text-text-secondary">
        Avvisi sui nuovi annunci di Subito. Questa è una demo: non serve registrarsi.
      </p>
      <button type="submit" className="btn-pieno">Entra nella demo</button>
      <details className="text-[13px] text-text-secondary">
        <summary>Sono il proprietario</summary>
        <input name="codice" type="password" aria-label="Codice proprietario" autoComplete="current-password" className="campo mt-2" />
      </details>
      <Link href="/installa" className="text-[14px] font-medium text-brand-text">Installa su iPhone o Android</Link>
    </form>
  );
}

export default function PaginaAccesso({ searchParams }: PageProps<"/sign-in/[[...sign-in]]">) {
  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <Suspense>
        <Accesso searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
