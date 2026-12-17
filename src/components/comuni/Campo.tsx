export function Campo({ id, etichetta, children }: { id: string; etichetta: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[14px] font-medium leading-5 text-text-primary">{etichetta}</label>
      {children}
    </div>
  );
}
