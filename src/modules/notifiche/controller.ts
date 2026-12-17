"use server";
import { z } from "zod";
import { azione } from "@/lib/azione";
import { soloProprietario } from "@/modules/demo/proprietario";
import * as query from "./query";

// Il server chiamerà questo indirizzo: solo i servizi push dei browser
const SERVIZI = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)$/;

const iscrizione = z.object({
  endpoint: z.url({ protocol: /^https$/, hostname: SERVIZI }),
  keys: z.object({ p256dh: z.string().min(1).max(200), auth: z.string().min(1).max(100) }),
});

export const attivaNotifiche = azione(iscrizione, async ({ endpoint, keys }, utente) => {
  await soloProprietario();
  await query.salva({ endpoint, utente, ...keys });
});

export const disattivaNotifiche = azione(z.object({ endpoint: z.string() }), async ({ endpoint }, utente) => {
  await soloProprietario();
  await query.elimina(endpoint, utente);
});
