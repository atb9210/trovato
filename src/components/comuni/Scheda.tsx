export function Scheda({ titolo, children }: { titolo: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-[12px] border border-border-subtle bg-bg-surface p-4">
      <h2 className="text-[15px] font-semibold leading-5 text-text-primary">{titolo}</h2>
      {children}
    </section>
  );
}
