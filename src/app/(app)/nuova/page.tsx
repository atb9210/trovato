// src/app/(app)/nuova/page.tsx
import { elencoRicerche, sonoProprietario, LIMITE_RICERCHE } from "@/lib/contratto";
import { Intestazione } from "@/components/comuni/Intestazione";
import { AvvisoSolaLettura } from "@/components/comuni/AvvisoSolaLettura";
import { FormRicerca } from "@/components/nuova/FormRicerca";

export default async function PaginaNuova() {
  const res = await elencoRicerche(undefined);
  const totale = res.ok ? res.dati.length : 0;
  const limite = totale >= LIMITE_RICERCHE;
  const proprietario = await sonoProprietario();

  return (
    <>
      <Intestazione titolo="Nuova ricerca" meta={`${totale} / ${LIMITE_RICERCHE}`} />
      {!proprietario && (
        <div className="px-4 pt-4">
          <AvvisoSolaLettura />
        </div>
      )}
      {limite && (
        <div
          role="status"
          className="mx-4 mt-4 rounded-[12px] border border-brand bg-bg-accent-soft p-3.5 text-[14px] leading-5 text-text-primary"
        >
          Hai raggiunto il limite di {LIMITE_RICERCHE} ricerche. Elimina una ricerca esistente per aggiungerne una nuova.
        </div>
      )}
      <FormRicerca bloccato={limite || !proprietario} />
    </>
  );
}
