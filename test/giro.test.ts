import { beforeAll, expect, test, vi } from "vitest";
import type { Annuncio, Motore } from "@/modules/giro/motore";
import { preparaDb } from "./prepara";

beforeAll(preparaDb);

const annuncio = (urn: string, titolo: string, prezzo = 300): Annuncio =>
  ({ urn, titolo, prezzo, comune: "Padova", url: `https://x/${urn}`, data: "2026-12-17 10:00:00" });

const finto = (lista: Annuncio[] | null, costo: number | null = null): Motore => ({
  cerca: async (r) => ({
    annunci: new Map(lista ? r.map((x) => [x.id, lista]) : []), sessione: crypto.randomUUID(), costoUsd: 0.001,
  }),
  costo: async () => costo,
});

test("primo giro silenzioso, poi avvisa solo i nuovi e pertinenti", async () => {
  const { giro } = await import("@/modules/giro/giro");
  const { inserisci } = await import("@/modules/ricerche/query");
  const { salva } = await import("@/modules/profili/query");
  await inserisci({ utente: "a", parola: "iphone 13", prezzoMax: 400, frequenza: 15 });
  await salva("a", "12345678");
  vi.stubEnv("TELEGRAM_BOT_TOKEN", "finto");
  const invio = vi.fn(async () => new Response("ok"));
  vi.stubGlobal("fetch", invio);
  const t = Date.now();

  expect(await giro(finto([annuncio("1", "iPhone 13")]), t)).toEqual({ ricerche: 1, nuovi: 0 });
  expect((await giro(finto([]), t + 60_000)).ricerche).toBe(0);
  const lista = [annuncio("1", "iPhone 13"), annuncio("2", "iPhone 13 pro"),
    annuncio("3", "iPad Pro 13"), annuncio("4", "iPhone 13", 900)];
  expect((await giro(finto(lista), t + 15 * 60_000)).nuovi).toBe(1);
  expect(invio).toHaveBeenCalledTimes(1);
});

test("una ricerca fallita resta in scadenza e il costo viene riletto", async () => {
  const { giro } = await import("@/modules/giro/giro");
  const { db } = await import("@/lib/db");
  const { sessioni } = await import("@/modules/giro/schema");
  const dopo = Date.now() + 60 * 60_000;
  await giro(finto(null), dopo);
  expect((await giro(finto([], 0.002), dopo + 1)).ricerche).toBe(1);
  const righe = await db.select().from(sessioni);
  expect(righe.filter((r) => r.definitivo && r.costoUsd === 0.002).length).toBeGreaterThan(0);
});
