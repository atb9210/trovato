import { after } from "next/server";
import { giro } from "./giro";

const QSTASH = "https://qstash-eu-central-1.upstash.io";
const TICK = "https://snipedeal.vercel.app/api/tick";

async function pubblica(token: string) {
  const r = await fetch(`${QSTASH}/v2/publish/${TICK}`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "upstash-forward-authorization": `Bearer ${process.env.TICK_SECRET}`,
      "upstash-retries": "0",
    },
  });
  if (!r.ok) throw new Error(`QStash ${r.status}`);
}

// Primo controllo di una ricerca: passa da QStash come quelli periodici.
// Senza token (in locale QStash non può raggiungere il computer) parte qui, dopo la risposta.
export async function avviaGiro() {
  const token = process.env.QSTASH_PUBLISH_TOKEN;
  // se la pubblicazione fallisce, la ricerca resta in scadenza e la prende lo scatto successivo
  if (token) await pubblica(token).catch(console.error);
  else after(() => giro().catch(console.error));
}
