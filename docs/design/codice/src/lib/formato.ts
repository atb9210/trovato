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
  "valle-daosta": "Valle d'Aosta",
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

export function tempoRelativo(dataIt: string | null): string {
  if (!dataIt) return "Ora";
  const iso = dataIt.replace(" ", "T") + "+01:00";
  const ms = Date.parse(iso);
  if (Number.isNaN(ms)) return dataIt;
  const diffMin = Math.max(0, Math.floor((Date.now() - ms) / 60000));
  if (diffMin < 1) return "Ora";
  if (diffMin < 60) return `${diffMin} min fa`;
  const diffOre = Math.floor(diffMin / 60);
  if (diffOre < 24) return `${diffOre} h fa`;
  return `${Math.floor(diffOre / 24)} g fa`;
}

export function formatOra(msEpoch: number): string {
  if (!msEpoch) return "—";
  return new Date(msEpoch).toLocaleTimeString("it-IT", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
