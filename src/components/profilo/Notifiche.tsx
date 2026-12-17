"use client";

import { useEffect, useState } from "react";
import { attivaNotifiche, disattivaNotifiche } from "@/lib/contratto";
import { AvvisoErrore } from "@/components/comuni/AvvisoErrore";

const registra = () => navigator.serviceWorker.register("/sw.js").then(() => navigator.serviceWorker.ready);

export function Notifiche() {
  // undefined = sto controllando, null = spente
  const [iscrizione, setIscrizione] = useState<PushSubscription | null>();
  const [supportate, setSupportate] = useState(true);
  const [errore, setErrore] = useState<string | null>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) return setSupportate(false);
    registra().then((r) => r.pushManager.getSubscription()).then((i) => {
      setIscrizione(i);
      // il browser può avere un'iscrizione che il server ha perso: la rimanda
      if (i) attivaNotifiche(i.toJSON() as Parameters<typeof attivaNotifiche>[0]).catch(console.error);
    }).catch(() => setSupportate(false));
  }, []);

  async function cambia() {
    setErrore(null);
    try {
      if (iscrizione) {
        await disattivaNotifiche({ endpoint: iscrizione.endpoint });
        await iscrizione.unsubscribe();
        return setIscrizione(null);
      }
      const nuova = await (await registra()).pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
      });
      const res = await attivaNotifiche(nuova.toJSON() as Parameters<typeof attivaNotifiche>[0]);
      if (!res.ok) throw new Error(res.errore);
      setIscrizione(nuova);
    } catch {
      setErrore("Non riuscito. Controlla di aver consentito le notifiche.");
    }
  }

  if (!supportate) {
    return <p className="text-[14px] text-text-secondary">Questo browser non le supporta. Su iPhone aggiungi prima l&apos;app alla schermata Home.</p>;
  }
  return (
    <>
      {errore && <AvvisoErrore messaggio={errore} />}
      <button type="button" onClick={cambia} disabled={iscrizione === undefined} className={iscrizione ? "btn-secondario" : "btn-pieno"}>
        {iscrizione ? "Disattiva notifiche" : "Attiva notifiche"}
      </button>
    </>
  );
}
