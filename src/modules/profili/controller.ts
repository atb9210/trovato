"use server";
import { z } from "zod";
import { azione } from "@/lib/azione";
import * as query from "./query";

const profilo = z.object({
  // l'id di una chat Telegram è un numero; vuoto = nessun avviso
  telegramChat: z.union([z.literal("").transform(() => null), z.string().trim().regex(/^-?\d{5,20}$/)]),
});

export const leggiProfilo = azione(z.void(), (_, utente) => query.leggi(utente));

export const salvaProfilo = azione(profilo, async ({ telegramChat }, utente) => {
  await query.salva(utente, telegramChat);
});
