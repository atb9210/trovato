import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";

// Turso in produzione, file locale in sviluppo
export const db = drizzle(createClient({
  url: process.env.TURSO_DATABASE_URL || "file:local.db",
  authToken: process.env.TURSO_AUTH_TOKEN,
}));
