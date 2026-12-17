import { salva } from "@/modules/annunci/interno";
import { notifica } from "@/modules/notifiche/push";
import { chatDi } from "@/modules/profili/interno";
import { inScadenza, rimanda, type Ricerca } from "@/modules/ricerche/interno";
import { aggiornaCosti, registra } from "./costi";
import { pertinente } from "./filtro";
import { browserUse, type Annuncio, type Motore } from "./motore";
import { avvisa } from "./telegram";

// ponytail: massimo 20 ricerche a giro, per stare nei tempi di una funzione; dividere in più messaggi QStash se serve
const PER_GIRO = 20;

async function registraNuovi(ricerca: Ricerca, trovati: Annuncio[]) {
  const chat = await chatDi(ricerca.utente);
  let nuovi = 0;
  let salvati = 0;
  for (const a of trovati.filter((x) => pertinente(x, ricerca.parola, ricerca.prezzoMax))) {
    // al primo giro si memorizza soltanto: niente raffica di avvisi su annunci vecchi
    if (!(await salva({ ...a, ricercaId: ricerca.id }))) continue;
    salvati++;
    if (!ricerca.avviata) continue;
    nuovi++;
    await notifica(ricerca.utente, { titolo: `${a.prezzo ?? "?"} € · ${a.comune ?? "Subito"}`, testo: a.titolo, url: a.url });
    if (chat) await avvisa(chat, a).catch(console.error);
  }
  // una sola notifica a fine primo giro: dice che la ricerca è pronta
  if (!ricerca.avviata) {
    await notifica(ricerca.utente, { titolo: "Ricerca pronta", testo: `${ricerca.parola}: ${salvati} annunci`, url: "/annunci" });
  }
  return nuovi;
}

export async function giro(motore: Motore = browserUse, adesso = Date.now()) {
  await aggiornaCosti(motore);
  const scadute = await inScadenza(adesso, PER_GIRO);
  if (!scadute.length) return { ricerche: 0, nuovi: 0 };

  const esito = await motore.cerca(scadute);
  let nuovi = 0;
  for (const ricerca of scadute) {
    const trovati = esito.annunci.get(ricerca.id);
    if (!trovati) continue; // fallita: resta in scadenza e riprova al giro dopo
    nuovi += await registraNuovi(ricerca, trovati);
    await rimanda(ricerca, adesso);
  }
  await registra({ id: esito.sessione, quando: adesso, ricerche: scadute.length, costoUsd: esito.costoUsd });
  return { ricerche: scadute.length, nuovi };
}
