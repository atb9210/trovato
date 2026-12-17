// src/lib/formato.ts
const NOMI_REGIONI: Record<string, string> = {
  "tutta-italia": "Tutta Italia",
  abruzzo: "Abruzzo",
  basilicata: "Basilicata",
  calabria: "Calabria",
  campania: "Campania",
  "emilia-romagna": "Emilia-Romagna",
  "friuli-venezia-giulia": "Friuli-Venezia Giulia",
  lazio: "Lazio",
  liguria: "Liguria",
  lombardia: "Lombardia",
  marche: "Marche",
  molise: "Molise",
  piemonte: "Piemonte",
  puglia: "Puglia",
  sardegna: "Sardegna",
  sicilia: "Sicilia",
  toscana: "Toscana",
  "trentino-alto-adige": "Trentino-Alto Adige",
  umbria: "Umbria",
  "valle-d-aosta": "Valle d'Aosta",
  veneto: "Veneto",
};

export function nomeRegione(slug: string | null): string {
  if (!slug) return "Tutta Italia";
  return NOMI_REGIONI[slug] ?? slug;
}

export function formatPrezzo(prezzo: number | null): string {
  if (prezzo === null) return "Prezzo non indicato";
  return `${prezzo.toLocaleString("it-IT")} €`;
}

// Subito manda l'ora italiana senza fuso: si confronta con l'ora italiana di adesso
const oraDiRoma = () => new Date().toLocaleString("sv-SE", { timeZone: "Europe/Rome" });
const inMs = (data: string) => Date.parse(`${data.replace(" ", "T")}Z`);

export function tempoRelativo(data: string | null, adesso = oraDiRoma()): string {
  if (!data) return "Ora";
  const min = Math.floor((inMs(adesso) - inMs(data)) / 60_000);
  if (Number.isNaN(min)) return data;
  if (min < 1) return "Ora";
  if (min < 60) return `${min} min fa`;
  if (min < 1440) return `${Math.floor(min / 60)} h fa`;
  return `${Math.floor(min / 1440)} g fa`;
}

export function formatOra(ms: number): string {
  if (!ms) return "—";
  return new Date(ms).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" });
}
