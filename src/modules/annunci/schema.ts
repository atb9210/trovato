import { integer, primaryKey, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { ricerche } from "@/modules/ricerche/schema";

export const annunci = sqliteTable("annunci", {
  ricercaId: integer("ricerca_id").notNull().references(() => ricerche.id, { onDelete: "cascade" }),
  urn: text("urn").notNull(),
  titolo: text("titolo").notNull(),
  prezzo: integer("prezzo"),
  comune: text("comune"),
  url: text("url").notNull(),
  data: text("data"),
}, (t) => [primaryKey({ columns: [t.ricercaId, t.urn] })]);
