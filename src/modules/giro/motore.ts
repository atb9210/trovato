// Un motore cerca gli annunci e dice quanto è costato. Per aggiungerne un altro
// (estensione, API) basta un nuovo oggetto Motore: il resto dell'app non cambia.
import { BrowserUse } from "browser-use-sdk/v4";
import { chromium, type Page } from "playwright-core";
import { leggiAnnuncio, urlSubito } from "./subito";

export type Cercata = { id: number; parola: string; regione: string | null };
export type Annuncio = { urn: string; titolo: string; prezzo: number | null; comune: string | null; url: string; data: string | null };
export type Motore = {
  cerca: (ricerche: Cercata[]) => Promise<{ annunci: Map<number, Annuncio[]>; sessione: string; costoUsd: number | null }>;
  costo: (sessione: string) => Promise<number | null>;
};

const client = () => new BrowserUse({ apiKey: process.env.BROWSER_USE_API_KEY });

const somma = (s: { browserCost?: unknown; proxyCost?: unknown }) => {
  const totale = Number(s.browserCost ?? NaN) + Number(s.proxyCost ?? NaN);
  return Number.isNaN(totale) ? null : totale;
};

async function leggiPagina(page: Page, r: Cercata) {
  await page.goto(urlSubito(r), { waitUntil: "domcontentloaded", timeout: 30_000 });
  const lista = await page.$eval("#__NEXT_DATA__", (e) =>
    JSON.parse(e.textContent!).props.pageProps.initialState.items.originalList);
  return (lista as unknown[]).map(leggiAnnuncio);
}

export const browserUse: Motore = {
  costo: async (sessione) => somma(await client().browsers.get(sessione)),
  // Tutte le ricerche in una sola sessione: il tempo browser si paga una volta
  async cerca(ricerche) {
    const { browsers } = client();
    const { id, cdpUrl } = await browsers.create({ proxyCountryCode: "it", timeout: 5 });
    const annunci = new Map<number, Annuncio[]>();
    let costoUsd: number | null = null;
    try {
      const contesto = (await chromium.connectOverCDP(cdpUrl!)).contexts()[0];
      const page = contesto.pages()[0] ?? (await contesto.newPage());
      // solo il documento HTML: il traffico proxy si paga, i dati sono in __NEXT_DATA__
      await page.route("**/*", (r) => (r.request().resourceType() === "document" ? r.continue() : r.abort()));
      for (const r of ricerche) {
        await leggiPagina(page, r).then((l) => annunci.set(r.id, l))
          .catch((e) => console.error(`ricerca ${r.id} fallita`, e));
      }
    } finally {
      costoUsd = somma(await browsers.stop(id));
    }
    return { annunci, sessione: id, costoUsd };
  },
};
