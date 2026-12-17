import { z } from "zod";

// Ogni ricerca costa credito Browser Use: il limite protegge la spesa
export const LIMITE_RICERCHE = 5;

export const FREQUENZE = [
  { minuti: 15, testo: "15 minuti" }, { minuti: 30, testo: "30 minuti" },
  { minuti: 60, testo: "1 ora" }, { minuti: 180, testo: "3 ore" },
  { minuti: 360, testo: "6 ore" }, { minuti: 720, testo: "12 ore" },
  { minuti: 1440, testo: "1 giorno" },
] as const;

export const REGIONI = [
  "abruzzo", "basilicata", "calabria", "campania", "emilia-romagna", "friuli-venezia-giulia",
  "lazio", "liguria", "lombardia", "marche", "molise", "piemonte", "puglia", "sardegna", "sicilia",
  "toscana", "trentino-alto-adige", "umbria", "valle-d-aosta", "veneto",
] as const;

// I moduli HTML mandano "" per i campi lasciati vuoti
const vuoto = <S extends z.ZodType>(s: S) => z.preprocess((v) => (v === "" ? null : v), s.nullable().default(null));

export const nuovaRicerca = z.object({
  parola: z.string().trim().min(2).max(60),
  regione: vuoto(z.enum(REGIONI)),
  prezzoMax: vuoto(z.coerce.number().int().positive().max(1_000_000)),
  frequenza: z.coerce.number().pipe(z.literal(FREQUENZE.map((f) => f.minuti))),
});

export const unaRicerca = z.object({ id: z.coerce.number().int().positive() });
