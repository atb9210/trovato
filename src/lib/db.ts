import { createClient } from "@libsql/client";

// Turso in produzione, file locale in sviluppo
export const db = createClient({
  url: process.env.TURSO_DATABASE_URL || "file:local.db",
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export const preparaSchema = () =>
  db.executeMultiple(`
    CREATE TABLE IF NOT EXISTS ricerche (
      id INTEGER PRIMARY KEY, utente TEXT NOT NULL, parola TEXT NOT NULL,
      regione TEXT, prezzo_max INTEGER, frequenza TEXT NOT NULL,
      prossimo INTEGER NOT NULL DEFAULT 0, avviata INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS annunci (
      ricerca_id INTEGER NOT NULL REFERENCES ricerche(id) ON DELETE CASCADE,
      urn TEXT NOT NULL, titolo TEXT NOT NULL, prezzo INTEGER, comune TEXT,
      url TEXT NOT NULL, data TEXT, PRIMARY KEY (ricerca_id, urn));
    CREATE TABLE IF NOT EXISTS sessioni (
      id TEXT PRIMARY KEY, quando INTEGER NOT NULL, ricerche INTEGER NOT NULL, costo_usd REAL);
  `);
