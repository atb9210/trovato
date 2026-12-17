import { leggiConsumi } from "@/lib/contratto";

export async function Saldo() {
  const res = await leggiConsumi(undefined);
  if (!res.ok) return null;
  const { saldo, qstash } = res.dati;
  return (
    <div className="flex flex-col items-end text-[12px] font-medium leading-4 text-text-secondary">
      {saldo != null && <span title="Credito Browser Use rimasto">Saldo ${Number(saldo).toFixed(2)}</span>}
      {qstash != null && <span title="Chiamate QStash di oggi">QStash {qstash}/1000</span>}
    </div>
  );
}
