import { expect, test, vi } from "vitest";

const biscotti = vi.hoisted(() => ({ valore: undefined as string | undefined }));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: () => ({ value: biscotti.valore }) }) }));

test("senza il codice la demo è in sola lettura", async () => {
  const { soloProprietario } = await import("@/modules/demo/proprietario");
  vi.stubEnv("CODICE_PROPRIETARIO", "segreto");
  await expect(soloProprietario()).rejects.toThrow("sola_lettura");
  biscotti.valore = "segreto";
  await expect(soloProprietario()).resolves.toBeUndefined();
});
