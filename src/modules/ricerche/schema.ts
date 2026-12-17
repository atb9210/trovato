import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const ricerche = sqliteTable("ricerche", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  utente: text("utente").notNull(),
  parola: text("parola").notNull(),
  regione: text("regione"),
  prezzoMax: integer("prezzo_max"),
  frequenza: integer("frequenza").notNull(), // minuti
  prossimo: integer("prossimo").notNull().default(0),
  // falso fino al primo giro: gli annunci già online non generano avvisi
  avviata: integer("avviata", { mode: "boolean" }).notNull().default(false),
}, (t) => [index("ricerche_utente").on(t.utente), index("ricerche_prossimo").on(t.prossimo)]);

export type Ricerca = typeof ricerche.$inferSelect;
