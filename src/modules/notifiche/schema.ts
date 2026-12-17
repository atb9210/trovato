import { sqliteTable, text } from "drizzle-orm/sqlite-core";

// un browser iscritto alle notifiche; un utente può averne più d'uno
export const iscrizioni = sqliteTable("iscrizioni", {
  endpoint: text("endpoint").primaryKey(),
  utente: text("utente").notNull(),
  p256dh: text("p256dh").notNull(),
  auth: text("auth").notNull(),
});
