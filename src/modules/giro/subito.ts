import type { Annuncio, Cercata } from "./motore";

export const urlSubito = (r: Pick<Cercata, "parola" | "regione">) =>
  `https://www.subito.it/annunci-${r.regione || "italia"}/vendita/usato/?qso=true&q=${encodeURIComponent(r.parola.replace(/["“”«»]/g, ""))}`;

/* eslint-disable @typescript-eslint/no-explicit-any */
export function leggiAnnuncio(x: any): Annuncio {
  const prezzo = parseInt(String(x.features?.["/price"]?.values?.[0]?.key ?? ""), 10);
  return {
    urn: x.urn, titolo: x.subject, url: x.urls?.default,
    prezzo: Number.isNaN(prezzo) ? null : prezzo,
    comune: x.geo?.town?.value ?? null, data: x.date ?? null,
  };
}
