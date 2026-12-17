import { auth } from "@clerk/nextjs/server";
import type { z } from "zod";
import { ErroreApp, type Errore, type Risultato } from "./risultato";

const no = (errore: Errore) => ({ ok: false, errore }) as const;

// Ogni controller passa da qui: prima la sessione, poi l'input, poi la logica.
export const azione =
  <S extends z.ZodType, T>(schema: S, esegui: (dati: z.output<S>, utente: string) => Promise<T>) =>
  async (input: z.input<S>): Promise<Risultato<T>> => {
    // fuori dal try: auth() segnala a Next che la pagina è dinamica, e il catch lo nasconderebbe
    const { userId } = await auth();
    try {
      if (!userId) return no("non_autorizzato");
      const letto = schema.safeParse(input);
      if (!letto.success) return no("dati_non_validi");
      return { ok: true, dati: await esegui(letto.data, userId) };
    } catch (e) {
      if (e instanceof ErroreApp) return no(e.codice);
      console.error(e);
      return no("servizio_non_disponibile");
    }
  };
