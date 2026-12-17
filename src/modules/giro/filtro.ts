import type { Annuncio } from "./motore";

// "16 GB" e "16gb" sono la stessa parola
const parole = (t: string) =>
  t.toLowerCase().replace(/(\d)\s+(gb|tb)(?![\p{L}\p{N}])/gu, "$1$2").split(/[^\p{L}\p{N}]+/u).filter(Boolean);

// anche le virgolette curve dei telefoni
const VIRGOLETTE = /["“”«»]([^"“”«»]*)["“”«»]/g;

// Il titolo deve contenere tutte le parole cercate (cercando "iphone 13" Subito restituisce anche altro).
// Senza virgolette basta l'inizio della parola; tra virgolette servono le parole esatte, di seguito.
export function pertinente(a: Pick<Annuncio, "titolo" | "prezzo">, cercato: string, prezzoMax: number | null) {
  const titolo = parole(a.titolo);
  const frasi = [...cercato.matchAll(VIRGOLETTE)].map((m) => parole(m[1]).join(" "));
  const unito = ` ${titolo.join(" ")} `;
  const tutte = frasi.every((frase) => !frase || unito.includes(` ${frase} `)) &&
    parole(cercato.replace(VIRGOLETTE, " ")).every((p) => titolo.some((t) => t.startsWith(p)));
  return tutte && (prezzoMax == null || (a.prezzo != null && a.prezzo <= prezzoMax));
}
