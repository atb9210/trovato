// Minuti tra un controllo e l'altro
export const FREQUENZE = { "15m": 15, "30m": 30, "1h": 60, "3h": 180, "6h": 360, "12h": 720, "24h": 1440 } as const;
export type Frequenza = keyof typeof FREQUENZE;
