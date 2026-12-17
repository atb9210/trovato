// Un motore riceve le ricerche e restituisce gli annunci. Per aggiungerne un altro
// (estensione, API) basta un nuovo oggetto Motore: il resto dell'app non cambia.
import { BrowserUse } from "browser-use-sdk/v4";
import { chromium } from "playwright-core";

export type Ricerca = { id: number; parola: string; regione: string | null };
export type Annuncio = { urn: string; titolo: string; prezzo: number | null; comune: string | null; url: string; data: string | null };
export type Esito = { annunci: Map<number, Annuncio[]>; sessione: string; costoUsd: number | null };
export type Motore = (ricerche: Ricerca[]) => Promise<Esito>;

export const urlSubito = (r: Pick<Ricerca, "parola" | "regione">) =>
  `https://www.subito.it/annunci-${r.regione || "italia"}/vendita/usato/?q=${encodeURIComponent(r.parola)}`;

/* eslint-disable @typescript-eslint/no-explicit-any */
export function leggiAnnuncio(x: any): Annuncio {
  const prezzo = parseInt(String(x.features?.["/price"]?.values?.[0]?.key ?? ""), 10);
  return {
    urn: x.urn, titolo: x.subject, url: x.urls?.default,
    prezzo: Number.isNaN(prezzo) ? null : prezzo,
    comune: x.geo?.town?.value ?? null, data: x.date ?? null,
  };
}

// Tutte le ricerche in una sola sessione: il tempo browser si paga una volta
export const browserUse: Motore = async (ricerche) => {
  const client = new BrowserUse({ apiKey: process.env.BROWSER_USE_API_KEY });
  const { id, cdpUrl } = await client.browsers.create({ proxyCountryCode: "it", timeout: 5 });
  const annunci = new Map<number, Annuncio[]>();
  let fine: any;
  try {
    const cdp = await chromium.connectOverCDP(cdpUrl!);
    const contesto = cdp.contexts()[0];
    const page = contesto.pages()[0] ?? (await contesto.newPage());
    // solo il documento HTML: il traffico proxy si paga, i dati sono in __NEXT_DATA__
    await page.route("**/*", (r) => (r.request().resourceType() === "document" ? r.continue() : r.abort()));
    for (const r of ricerche) {
      try {
        await page.goto(urlSubito(r), { waitUntil: "domcontentloaded", timeout: 30_000 });
        const lista = await page.$eval("#__NEXT_DATA__", (e) =>
          JSON.parse(e.textContent!).props.pageProps.initialState.items.originalList);
        annunci.set(r.id, lista.map(leggiAnnuncio));
      } catch (errore) {
        console.error(`ricerca ${r.id} fallita`, errore); // resta in scadenza, riprova al giro dopo
      }
    }
  } finally {
    fine = await client.browsers.stop(id);
  }
  const costo = Number(fine?.browserCost ?? NaN) + Number(fine?.proxyCost ?? NaN);
  return { annunci, sessione: id, costoUsd: Number.isNaN(costo) ? null : costo };
};
