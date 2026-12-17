// npm run check: un giro vero su un database in memoria (usa credito Browser Use)
import assert from "node:assert";
process.env.TURSO_DATABASE_URL = ":memory:";
delete process.env.TELEGRAM_BOT_TOKEN;
const { giro, pertinente } = await import("./giro.ts");
const { db, preparaSchema } = await import("./db.ts");

assert(pertinente({ titolo: "iPhone 13 pro 256gb", prezzo: 399 }, "iphone 13", 400));
assert(!pertinente({ titolo: 'IPAD PRO 13" M4', prezzo: 899 }, "iphone 13", null));
assert(!pertinente({ titolo: "iPhone 13", prezzo: 450 }, "iphone 13", 400));

if (process.env.BROWSER_USE_API_KEY) {
  await preparaSchema();
  await db.execute("INSERT INTO ricerche (utente, parola, frequenza) VALUES ('prova','iphone 13','15m'), ('prova','ps5','1h')");
  console.log(await giro());
  console.log((await db.execute("SELECT ricerca_id, titolo, prezzo, comune FROM annunci GROUP BY ricerca_id")).rows);
  assert.equal((await giro()).ricerche, 0, "nessuna ricerca in scadenza subito dopo");
}
console.log("ok");
