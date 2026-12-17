import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import type { Motore } from "./motore";
import { sessioni } from "./schema";

// Il costo del proxy arriva dopo la chiusura: si rilegge al giro successivo
export async function aggiornaCosti(motore: Motore) {
  const aperte = await db.select().from(sessioni).where(eq(sessioni.definitivo, false)).limit(5);
  for (const { id } of aperte) {
    const costoUsd = await motore.costo(id).catch(() => null);
    if (costoUsd != null) await db.update(sessioni).set({ costoUsd, definitivo: true }).where(eq(sessioni.id, id));
  }
}

export const registra = (riga: typeof sessioni.$inferInsert) => db.insert(sessioni).values(riga);
