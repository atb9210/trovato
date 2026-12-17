import { and, count, desc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { ricerche } from "./schema";

export const elenco = (utente: string) =>
  db.select().from(ricerche).where(eq(ricerche.utente, utente)).orderBy(desc(ricerche.id));

export const quante = async (utente: string) =>
  (await db.select({ n: count() }).from(ricerche).where(eq(ricerche.utente, utente)))[0].n;

export const inserisci = async (valori: typeof ricerche.$inferInsert) =>
  (await db.insert(ricerche).values(valori).returning())[0];

// il filtro sull'utente impedisce di toccare le ricerche degli altri
export const elimina = (id: number, utente: string) =>
  db.delete(ricerche).where(and(eq(ricerche.id, id), eq(ricerche.utente, utente))).returning();
