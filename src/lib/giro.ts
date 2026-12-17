import { db, preparaSchema } from "./db.ts";
import { FREQUENZE, type Frequenza } from "./frequenze.ts";
import { browserUse, type Annuncio, type Motore } from "./motore.ts";

// Il titolo deve contenere tutte le parole cercate (cercando "iphone 13" Subito restituisce anche altro)
export function pertinente(a: Pick<Annuncio, "titolo" | "prezzo">, parola: string, prezzoMax: number | null) {
  const titolo = a.titolo.toLowerCase().split(/[^\p{L}\p{N}]+/u);
  const tutte = parola.toLowerCase().split(/\s+/).every((p) => titolo.some((t) => t.startsWith(p)));
  return tutte && (prezzoMax == null || (a.prezzo != null && a.prezzo <= prezzoMax));
}

async function avvisa(testo: string) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  if (!token || !chat) return;
  await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text: testo }),
  });
}

// ponytail: massimo 20 ricerche a giro, per stare nei tempi di una funzione; dividere in più messaggi QStash se serve
export async function giro(motore: Motore = browserUse, adesso = Date.now()) {
  await preparaSchema();
  const { rows } = await db.execute({
    sql: "SELECT * FROM ricerche WHERE prossimo <= ? ORDER BY prossimo LIMIT 20", args: [adesso],
  });
  if (!rows.length) return { ricerche: 0, nuovi: 0, costoUsd: 0 };

  const esito = await motore(rows.map((r) => ({
    id: Number(r.id), parola: String(r.parola), regione: r.regione as string | null,
  })));
  let nuovi = 0;
  for (const r of rows) {
    const lista = esito.annunci.get(Number(r.id));
    if (!lista) continue;
    for (const a of lista.filter((x) => pertinente(x, String(r.parola), r.prezzo_max as number | null))) {
      const { rowsAffected } = await db.execute({
        sql: "INSERT OR IGNORE INTO annunci VALUES (?,?,?,?,?,?,?)",
        args: [r.id, a.urn, a.titolo, a.prezzo, a.comune, a.url, a.data],
      });
      // al primo giro si memorizza soltanto: niente raffica di avvisi su annunci vecchi
      if (rowsAffected && r.avviata) {
        nuovi++;
        await avvisa(`${a.titolo}\n${a.prezzo ?? "?"} € · ${a.comune ?? ""}\n${a.url}`);
      }
    }
    // un minuto di margine, così un tick da 15 minuti non salta per pochi secondi
    await db.execute({
      sql: "UPDATE ricerche SET avviata = 1, prossimo = ? WHERE id = ?",
      args: [adesso + (FREQUENZE[r.frequenza as Frequenza] - 1) * 60_000, r.id],
    });
  }
  await db.execute({
    sql: "INSERT INTO sessioni VALUES (?,?,?,?)", args: [esito.sessione, adesso, rows.length, esito.costoUsd],
  });
  return { ricerche: rows.length, nuovi, costoUsd: esito.costoUsd };
}
