"use server";
import { clerkClient } from "@clerk/nextjs/server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIE, eProprietario } from "./proprietario";

export async function sonoProprietario() {
  return eProprietario();
}

// Pubblica di proposito: apre l'unico account demo, senza password da digitare
export async function entraDemo(dati: FormData) {
  const codice = process.env.CODICE_PROPRIETARIO;
  // con il codice giusto questo dispositivo può modificare per un anno
  if (codice && dati.get("codice") === codice) {
    (await cookies()).set(COOKIE, codice, { httpOnly: true, secure: true, sameSite: "lax", maxAge: 60 * 60 * 24 * 365 });
  }
  const userId = process.env.DEMO_USER_ID;
  if (!userId) throw new Error("DEMO_USER_ID mancante");
  const clerk = await clerkClient();
  const { token } = await clerk.signInTokens.createSignInToken({ userId, expiresInSeconds: 60 });
  redirect(`/sign-in?__clerk_ticket=${token}`);
}
