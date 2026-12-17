"use server";
import { z } from "zod";
import { azione } from "@/lib/azione";
import { soloProprietario } from "@/modules/demo/proprietario";
import { avviaGiro } from "@/modules/giro/avvio";
import { ErroreApp } from "@/lib/risultato";
import * as query from "./query";
import { LIMITE_RICERCHE, nuovaRicerca, unaRicerca } from "./validazione";

export const elencoRicerche = azione(z.void(), (_, utente) => query.elenco(utente));

// ponytail: conteggio e inserimento non atomici, al massimo si supera il limite di poco
export const creaRicerca = azione(nuovaRicerca, async (dati, utente) => {
  await soloProprietario();
  if ((await query.quante(utente)) >= LIMITE_RICERCHE) throw new ErroreApp("limite_ricerche");
  const ricerca = await query.inserisci({ ...dati, utente });
  // primo controllo subito, senza aspettare il prossimo scatto di QStash
  // ponytail: se coincide con lo scatto si paga un giro doppio; serve un blocco solo con molti utenti
  await avviaGiro();
  return ricerca;
});

export const eliminaRicerca = azione(unaRicerca, async ({ id }, utente) => {
  await soloProprietario();
  if (!(await query.elimina(id, utente)).length) throw new ErroreApp("non_trovato");
});
