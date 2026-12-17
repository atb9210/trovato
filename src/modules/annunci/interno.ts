import { db } from "@/lib/db";
import { annunci } from "./schema";

// true se l'annuncio non era ancora stato visto da questa ricerca
export const salva = async (valori: typeof annunci.$inferInsert) =>
  (await db.insert(annunci).values(valori).onConflictDoNothing().returning()).length > 0;
