// Per il giro dei controlli, che non ha un utente collegato
import { asc, eq, lte } from "drizzle-orm";
import { db } from "@/lib/db";
import { ricerche, type Ricerca } from "./schema";

export type { Ricerca };

export const inScadenza = (adesso: number, limite: number) =>
  db.select().from(ricerche).where(lte(ricerche.prossimo, adesso)).orderBy(asc(ricerche.prossimo)).limit(limite);

// un minuto di margine, così un giro ogni 15 minuti non salta per pochi secondi
export const rimanda = ({ id, frequenza }: Ricerca, adesso: number) =>
  db.update(ricerche).set({ avviata: true, prossimo: adesso + (frequenza - 1) * 60_000 }).where(eq(ricerche.id, id));
