// src/app/(app)/profilo/page.tsx
import { currentUser } from "@clerk/nextjs/server";
import { SignOutButton } from "@clerk/nextjs";
import { leggiProfilo } from "@/lib/contratto";
import { Intestazione } from "@/components/comuni/Intestazione";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";
import { FormTelegram } from "@/components/profilo/FormTelegram";

export const dynamic = "force-dynamic";

export default async function PaginaProfilo() {
  const [utente, profilo] = await Promise.all([
    currentUser(),
    leggiProfilo(undefined),
  ]);

  const email =
    utente?.primaryEmailAddress?.emailAddress ??
    utente?.emailAddresses[0]?.emailAddress ??
    "Account attivo";

  return (
    <>
      <Intestazione titolo="Profilo" />
      <div className="flex flex-col gap-4 p-4">
        <section className="rounded-[12px] border border-border-subtle bg-bg-surface p-4">
          <h2 className="text-[15px] font-semibold leading-5 text-text-primary">Account</h2>
          <p className="mt-1 text-[14px] text-text-secondary">{email}</p>
        </section>

        <section className="rounded-[12px] border border-border-subtle bg-bg-surface p-4">
          <h2 className="mb-3 text-[15px] font-semibold leading-5 text-text-primary">
            Avvisi Telegram
          </h2>
          {profilo.ok ? (
            <FormTelegram chatAttuale={profilo.dati.telegramChat} />
          ) : (
            <AvvisoErrore messaggio="Impossibile leggere il profilo." />
          )}
        </section>

        <section className="rounded-[12px] border border-border-subtle bg-bg-surface p-4">
          <h2 className="mb-3 text-[15px] font-semibold leading-5 text-text-primary">
            Sessione
          </h2>
          <SignOutButton>
            <button type="button" className="btn-secondario w-full">
              Esci dall&apos;account
            </button>
          </SignOutButton>
        </section>
      </div>
    </>
  );
}
