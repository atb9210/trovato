import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { iscrizioni } from "./schema";

export const diUtente = (utente: string) => db.select().from(iscrizioni).where(eq(iscrizioni.utente, utente));

// stesso browser, altro accesso: l'iscrizione passa al nuovo utente
export const salva = (v: typeof iscrizioni.$inferInsert) =>
  db.insert(iscrizioni).values(v).onConflictDoUpdate({ target: iscrizioni.endpoint, set: v });

export const elimina = (endpoint: string, utente: string) =>
  db.delete(iscrizioni).where(and(eq(iscrizioni.endpoint, endpoint), eq(iscrizioni.utente, utente)));
