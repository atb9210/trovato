import type { Annuncio } from "./motore";

export async function avvisa(chat: string, a: Annuncio) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return;
  const risposta = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chat, text: `${a.titolo}\n${a.prezzo ?? "?"} € · ${a.comune ?? ""}\n${a.url}` }),
  });
  // un avviso fallito non deve fermare il giro
  if (!risposta.ok) console.error("telegram", risposta.status, await risposta.text());
}
