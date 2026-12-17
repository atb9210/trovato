// I migliori: almeno il 30% sotto la media della loro ricerca, al massimo 3
const SOGLIA = 0.7;
const MASSIMO = 3;

type Voce = { ricercaId: number; prezzo: number | null };

export function migliori<T extends Voce>(annunci: T[]): T[] {
  const conPrezzo = annunci.filter((a) => a.prezzo != null);
  const media = new Map([...Map.groupBy(conPrezzo, (a) => a.ricercaId)]
    .map(([id, g]) => [id, g.reduce((s, a) => s + a.prezzo!, 0) / g.length]));
  const rapporto = (a: T) => a.prezzo! / media.get(a.ricercaId)!;
  return conPrezzo.filter((a) => rapporto(a) < SOGLIA).sort((a, b) => rapporto(a) - rapporto(b)).slice(0, MASSIMO);
}
