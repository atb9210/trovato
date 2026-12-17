"use server";
import { BrowserUse } from "browser-use-sdk/v3";
import { z } from "zod";
import { azione } from "@/lib/azione";

const QSTASH = "https://qstash-eu-central-1.upstash.io";

const saldoBrowser = async () =>
  (await new BrowserUse({ apiKey: process.env.BROWSER_USE_API_KEY }).billing.account()).totalCreditsBalanceUsd;

// messaggi pubblicati da mezzanotte UTC, quando il piano gratis azzera il conteggio
async function chiamateOggi() {
  const da = new Date().setUTCHours(0, 0, 0, 0);
  const r = await fetch(`${QSTASH}/v2/events?state=CREATED&fromDate=${da}&count=1000`, {
    headers: { authorization: `Bearer ${process.env.QSTASH_TOKEN}` },
  });
  if (!r.ok) throw new Error(`QStash ${r.status}`);
  return ((await r.json()) as { events: unknown[] }).events.length;
}

// un servizio che non risponde non deve rompere la pagina: null e non si mostra
export const leggiConsumi = azione(z.void(), async () => {
  const [saldo, qstash] = await Promise.all([saldoBrowser().catch(() => null), chiamateOggi().catch(() => null)]);
  return { saldo, qstash };
});
