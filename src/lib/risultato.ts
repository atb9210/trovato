export type Errore =
  | "non_autorizzato"
  | "dati_non_validi"
  | "non_trovato"
  | "limite_ricerche"
  | "sola_lettura"
  | "servizio_non_disponibile";

export type Risultato<T> = { ok: true; dati: T } | { ok: false; errore: Errore };

export class ErroreApp extends Error {
  constructor(readonly codice: Errore) {
    super(codice);
  }
}
