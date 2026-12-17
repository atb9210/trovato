import Link from "next/link";
import { Scheda } from "@/components/comuni/Scheda";
import { PulsanteInstalla } from "@/components/installa/PulsanteInstalla";

const APRI = "Apri Trovato dall'icona e, in Profilo, attiva le notifiche.";
const GUIDE = [
  { titolo: "iPhone e iPad (Safari)", passi: ["Apri questa pagina in Safari.", "Tocca Condividi, il quadrato con la freccia.", "Scegli «Aggiungi alla schermata Home», poi «Aggiungi».", APRI] },
  { titolo: "Android (Chrome)", passi: ["Apri questa pagina in Chrome.", "Tocca il menu con i tre puntini.", "Scegli «Installa app» o «Aggiungi a schermata Home».", APRI] },
];

export default function PaginaInstalla() {
  return (
    <main className="mx-auto flex w-full max-w-[640px] flex-col gap-4 p-4 pt-[calc(16px+env(safe-area-inset-top))]">
      <h1 className="text-[20px] font-semibold text-text-primary">Installa Trovato</h1>
      <PulsanteInstalla />
      {GUIDE.map(({ titolo, passi }) => (
        <Scheda key={titolo} titolo={titolo}>
          <ol className="list-decimal pl-5 text-[14px] leading-6 text-text-secondary">
            {passi.map((p) => <li key={p}>{p}</li>)}
          </ol>
        </Scheda>
      ))}
      <Link href="/annunci" className="btn-secondario">Torna all&apos;app</Link>
    </main>
  );
}
