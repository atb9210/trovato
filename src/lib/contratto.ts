// L'unica porta del frontend verso il backend.
export { creaRicerca, elencoRicerche, eliminaRicerca } from "@/modules/ricerche/controller";
export { elencoAnnunci } from "@/modules/annunci/controller";
export { leggiProfilo, salvaProfilo } from "@/modules/profili/controller";
export { attivaNotifiche, disattivaNotifiche } from "@/modules/notifiche/controller";
export { migliori } from "@/modules/annunci/migliori";
export { leggiConsumi } from "@/modules/consumi/controller";
export { entraDemo, sonoProprietario } from "@/modules/demo/controller";
export { FREQUENZE, REGIONI, LIMITE_RICERCHE } from "@/modules/ricerche/validazione";
export type { Errore, Risultato } from "./risultato";
