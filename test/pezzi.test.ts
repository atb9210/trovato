import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";
import { pertinente } from "@/modules/giro/filtro";
import { leggiAnnuncio, urlSubito } from "@/modules/giro/subito";

test("filtro, indirizzo e lettura annuncio", () => {
  expect(pertinente({ titolo: "iPhone 13 pro", prezzo: 399 }, "iphone 13", 400)).toBe(true);
  expect(pertinente({ titolo: 'IPAD PRO 13" M4', prezzo: 899 }, "iphone 13", null)).toBe(false);
  const t = (titolo: string, cercato: string) => pertinente({ titolo, prezzo: 1 }, cercato, null);
  expect(t("ThinkPad X13 Gen 2", "thinkpad x1")).toBe(true);
  expect(t("ThinkPad X13 Gen 2", 'thinkpad "x1"')).toBe(false);
  expect(t("ThinkPad X1 Carbon 16 GB", "thinkpad “x1” “16gb”")).toBe(true);
  expect(t("MacBook Air M1 in promo", 'macbook "pro"')).toBe(false);
  expect(urlSubito({ parola: 'thinkpad "x1"', regione: null })).toContain("q=thinkpad%20x1");
  expect(urlSubito({ parola: "ps 5", regione: null })).toContain("annunci-italia/vendita/usato/?qso=true&q=ps%205");
  expect(leggiAnnuncio({ urn: "u", subject: "t", features: { "/price": { values: [{ key: "120" }] } } }).prezzo).toBe(120);
});

test("nessun file di codice supera le 80 righe", () => {
  const lunghi = readdirSync("src", { recursive: true, encoding: "utf8" })
    .filter((f) => /\.tsx?$/.test(f) && readFileSync(join("src", f), "utf8").split("\n").length > 81);
  expect(lunghi).toEqual([]);
});
