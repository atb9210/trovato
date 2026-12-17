import { cookies } from "next/headers";
import { ErroreApp } from "@/lib/risultato";

export const COOKIE = "proprietario";

// La demo è pubblica: senza il codice si guarda soltanto. Senza CODICE_PROPRIETARIO (locale, test) è tutto aperto.
export async function eProprietario() {
  const codice = process.env.CODICE_PROPRIETARIO;
  return !codice || (await cookies()).get(COOKIE)?.value === codice;
}

export async function soloProprietario() {
  if (!(await eProprietario())) throw new ErroreApp("sola_lettura");
}
