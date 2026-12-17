import { beforeAll, expect, test, vi } from "vitest";
import { preparaDb } from "./prepara";

const sessione = vi.hoisted(() => ({ userId: null as string | null }));
vi.mock("@clerk/nextjs/server", () => ({ auth: async () => sessione }));
vi.mock("next/server", () => ({ after: () => {} }));
beforeAll(preparaDb);

const dati = { parola: "ps5", regione: "", prezzoMax: "", frequenza: "60" };

test("accesso, validazione, limite e proprietà delle ricerche", async () => {
  const c = await import("@/modules/ricerche/controller");
  expect(await c.creaRicerca(dati)).toEqual({ ok: false, errore: "non_autorizzato" });

  sessione.userId = "a";
  expect(await c.creaRicerca({ ...dati, frequenza: "1" })).toEqual({ ok: false, errore: "dati_non_validi" });
  const prima = await c.creaRicerca(dati);
  if (!prima.ok) throw new Error(prima.errore);
  expect(prima.dati).toMatchObject({ regione: null, prezzoMax: null, frequenza: 60 });
  for (let i = 0; i < 4; i++) await c.creaRicerca(dati);
  expect(await c.creaRicerca(dati)).toEqual({ ok: false, errore: "limite_ricerche" });

  sessione.userId = "b";
  expect(await c.eliminaRicerca({ id: prima.dati.id })).toEqual({ ok: false, errore: "non_trovato" });
  expect(await c.elencoRicerche()).toEqual({ ok: true, dati: [] });
});

test("eliminando una ricerca spariscono i suoi annunci", async () => {
  const { inserisci, elimina } = await import("@/modules/ricerche/query");
  const { salva } = await import("@/modules/annunci/interno");
  const { recenti } = await import("@/modules/annunci/query");
  const r = await inserisci({ utente: "c", parola: "ps5", frequenza: 60 });
  await salva({ ricercaId: r.id, urn: "1", titolo: "ps5", url: "u" });
  expect(await recenti("c")).toHaveLength(1);
  await elimina(r.id, "c");
  expect(await recenti("c")).toHaveLength(0);
});
