// src/app/(app)/ricerche/page.tsx
import { elencoRicerche, LIMITE_RICERCHE } from "@/lib/contratto";
import { Intestazione } from "@/components/comuni/Intestazione";
import { StatoVuoto } from "@/components/comuni/StatoVuoto";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";
import { ListaRicerche } from "@/components/ricerche/ListaRicerche";

export const dynamic = "force-dynamic";

export default async function PaginaRicerche() {
  const res = await elencoRicerche(undefined);

  if (!res.ok) {
    return (
      <>
        <Intestazione titolo="Ricerche" />
        <div className="p-4">
          <AvvisoErrore messaggio="Impossibile caricare le ricerche. Riprova." />
        </div>
      </>
    );
  }

  return (
    <>
      <Intestazione
        titolo="Ricerche"
        meta={`${res.dati.length} / ${LIMITE_RICERCHE}`}
      />
      {res.dati.length === 0 ? (
        <StatoVuoto
          titolo="Nessuna ricerca attiva"
          descrizione="Aggiungi una ricerca per iniziare a monitorare Subito."
          azioneLabel="Nuova ricerca"
          azioneHref="/nuova"
        />
      ) : (
        <ListaRicerche iniziali={res.dati} />
      )}
    </>
  );
}
