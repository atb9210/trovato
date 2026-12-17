// src/app/(app)/annunci/page.tsx
import { elencoAnnunci, elencoRicerche, migliori } from "@/lib/contratto";
import { Intestazione } from "@/components/comuni/Intestazione";
import { StatoVuoto } from "@/components/comuni/StatoVuoto";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";
import { RigaAnnuncio } from "@/components/annunci/RigaAnnuncio";

export default async function PaginaAnnunci() {
  const [resAnnunci, resRicerche] = await Promise.all([
    elencoAnnunci(undefined),
    elencoRicerche(undefined),
  ]);

  if (!resAnnunci.ok) {
    return (
      <>
        <Intestazione titolo="Annunci" />
        <div className="p-4">
          <AvvisoErrore messaggio="Impossibile caricare gli annunci al momento. Riprova." />
        </div>
      </>
    );
  }

  const ricerche = resRicerche.ok ? resRicerche.dati : [];
  const inCorso = ricerche.length > 0 && ricerche.every((r) => !r.avviata);

  // i migliori in cima, il resto resta in ordine di data
  const top = migliori(resAnnunci.dati);
  const lista = [...top, ...resAnnunci.dati.filter((a) => !top.includes(a))];

  return (
    <>
      <Intestazione titolo="Annunci" />
      {resAnnunci.dati.length === 0 ? (
        inCorso ? (
          <StatoVuoto
            titolo="Primo controllo in corso"
            descrizione="Stiamo cercando i primi annunci per le tue ricerche."
          />
        ) : (
          <StatoVuoto
            titolo="Nessun annuncio ancora"
            descrizione="Crea una ricerca per ricevere gli annunci nuovi su Subito."
            azioneLabel="Crea ricerca"
            azioneHref="/nuova"
          />
        )
      ) : (
        <div>
          {lista.map((item) => (
            <RigaAnnuncio key={`${item.ricercaId}-${item.urn}`} annuncio={item} evidenza={top.includes(item)} />
          ))}
        </div>
      )}
    </>
  );
}
