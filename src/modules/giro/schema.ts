import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Una riga per sessione browser, per vedere la spesa vera
export const sessioni = sqliteTable("sessioni", {
  id: text("id").primaryKey(),
  quando: integer("quando").notNull(),
  ricerche: integer("ricerche").notNull(),
  costoUsd: real("costo_usd"),
  definitivo: integer("definitivo", { mode: "boolean" }).notNull().default(false),
});
