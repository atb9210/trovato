import { expect, test } from "vitest";
import { pertinente } from "@/modules/giro/filtro";

const ok = (titolo: string, cercato: string) => pertinente({ titolo, prezzo: 100 }, cercato, null);

test("tra virgolette le parole devono essere esatte e di seguito", () => {
  expect(ok("MacBook Pro 14 M1 Pro", "macbook “M1 pro”")).toBe(true);
  expect(ok("MacBook Pro 13 M1", "macbook “M1 pro”")).toBe(false);
  expect(ok("Thinkpad X1 Carbon 16 GB", 'thinkpad "X1" "16GB"')).toBe(true);
  expect(ok("Thinkpad X13", 'thinkpad "X1"')).toBe(false);
});
