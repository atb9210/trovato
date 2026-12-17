// src/app/(app)/profilo/page.tsx
import { currentUser } from "@clerk/nextjs/server";
import { SignOutButton } from "@clerk/nextjs";
import { Intestazione } from "@/components/comuni/Intestazione";
import { Notifiche } from "@/components/profilo/Notifiche";
import { Scheda } from "@/components/comuni/Scheda";
import { AvvisoSolaLettura } from "@/components/comuni/AvvisoSolaLettura";
import { sonoProprietario } from "@/lib/contratto";
import Link from "next/link";

export default async function PaginaProfilo() {
  const utente = await currentUser();
  const proprietario = await sonoProprietario();

  const email =
    utente?.primaryEmailAddress?.emailAddress ??
    utente?.emailAddresses[0]?.emailAddress ??
    "Account attivo";

  return (
    <>
      <Intestazione titolo="Profilo" />
      <div className="flex flex-col gap-4 p-4">
        <Scheda titolo="Account">
          <p className="text-[14px] text-text-secondary">{email}</p>
        </Scheda>

        {/* Telegram resta nel codice (FormTelegram), per ora non si mostra */}
        <Scheda titolo="Notifiche">
          {proprietario ? <Notifiche /> : <AvvisoSolaLettura />}
        </Scheda>

        <Scheda titolo="App">
          <Link href="/installa" className="btn-secondario">Installa sul telefono</Link>
        </Scheda>

        <Scheda titolo="Sessione">
          <SignOutButton>
            <button type="button" className="btn-secondario w-full">
              Esci dall&apos;account
            </button>
          </SignOutButton>
        </Scheda>
      </div>
    </>
  );
}
