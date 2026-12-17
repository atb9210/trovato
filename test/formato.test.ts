import { expect, test } from "vitest";
import { nomeRegione, tempoRelativo } from "@/lib/formato";
import { REGIONI } from "@/modules/ricerche/validazione";

test("ogni regione ha un nome leggibile", () => {
  for (const r of REGIONI) expect(nomeRegione(r)).not.toBe(r);
});

test("tempo trascorso sull'ora italiana, estate compresa", () => {
  expect(tempoRelativo("2026-07-01 10:00:00", "2026-07-01 10:04:00")).toBe("4 min fa");
  expect(tempoRelativo("2026-12-01 10:00:00", "2026-12-02 11:00:00")).toBe("1 g fa");
});
