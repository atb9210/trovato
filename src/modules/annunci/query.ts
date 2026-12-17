import { desc, eq, getTableColumns } from "drizzle-orm";
import { db } from "@/lib/db";
import { ricerche } from "@/modules/ricerche/schema";
import { annunci } from "./schema";

export const recenti = (utente: string) =>
  db.select({ ...getTableColumns(annunci), parola: ricerche.parola }).from(annunci)
    .innerJoin(ricerche, eq(annunci.ricercaId, ricerche.id))
    .where(eq(ricerche.utente, utente)).orderBy(desc(annunci.data)).limit(50);
