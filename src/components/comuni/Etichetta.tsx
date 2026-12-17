export function Etichetta({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex h-6 shrink-0 items-center rounded-[6px] border border-border-subtle bg-bg-canvas px-2 text-[12px] font-semibold text-text-secondary">
      {children}
    </span>
  );
}
