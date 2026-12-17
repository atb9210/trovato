import { sendNotification } from "web-push";
import { diUtente, elimina } from "./query";

export type Avviso = { titolo: string; testo: string; url: string };

export async function notifica(utente: string, avviso: Avviso) {
  const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
  const privateKey = process.env.VAPID_PRIVATE_KEY;
  if (!publicKey || !privateKey) return;
  const messaggio = JSON.stringify(avviso);
  const vapidDetails = { subject: "https://snipedeal.vercel.app", publicKey, privateKey };
  const dispositivi = await diUtente(utente);
  console.log(`push a ${dispositivi.length} dispositivi: ${avviso.titolo}`);
  for (const { endpoint, p256dh, auth } of dispositivi) {
    try {
      await sendNotification({ endpoint, keys: { p256dh, auth } }, messaggio, { vapidDetails });
    } catch (e) {
      // 404 e 410: il browser ha annullato l'iscrizione. Un avviso fallito non ferma il giro.
      const stato = (e as { statusCode?: number }).statusCode;
      if (stato === 404 || stato === 410) await elimina(endpoint, utente);
      else console.error("push", stato ?? e);
    }
  }
}
