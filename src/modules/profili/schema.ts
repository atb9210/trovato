import { sqliteTable, text } from "drizzle-orm/sqlite-core";

export const profili = sqliteTable("profili", {
  utente: text("utente").primaryKey(),
  telegramChat: text("telegram_chat"),
});
