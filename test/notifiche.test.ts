import { beforeAll, expect, test, vi } from "vitest";
import { preparaDb } from "./prepara";

const invia = vi.hoisted(() => vi.fn());
vi.mock("web-push", () => ({ sendNotification: invia }));
vi.mock("@clerk/nextjs/server", () => ({ auth: async () => ({ userId: "a" }) }));

beforeAll(preparaDb);

const keys = { p256dh: "p", auth: "s" };
const avviso = { titolo: "300 € · Padova", testo: "iPhone", url: "https://x/1" };

test("accetta solo i servizi push dei browser", async () => {
  const { attivaNotifiche } = await import("@/modules/notifiche/controller");
  expect((await attivaNotifiche({ endpoint: "https://evil.example/x", keys })).ok).toBe(false);
  expect((await attivaNotifiche({ endpoint: "https://web.push.apple.com/abc", keys })).ok).toBe(true);
});

test("invia e toglie le iscrizioni scadute", async () => {
  const { notifica } = await import("@/modules/notifiche/push");
  vi.stubEnv("NEXT_PUBLIC_VAPID_PUBLIC_KEY", "pub");
  vi.stubEnv("VAPID_PRIVATE_KEY", "priv");
  invia.mockRejectedValueOnce({ statusCode: 410 });
  await notifica("a", avviso);
  await notifica("a", avviso);
  expect(invia).toHaveBeenCalledTimes(1);
});
