import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { profili } from "./schema";

export const leggi = async (utente: string) =>
  (await db.select().from(profili).where(eq(profili.utente, utente)))[0] ?? { utente, telegramChat: null };

export const salva = (utente: string, telegramChat: string | null) =>
  db.insert(profili).values({ utente, telegramChat })
    .onConflictDoUpdate({ target: profili.utente, set: { telegramChat } });
