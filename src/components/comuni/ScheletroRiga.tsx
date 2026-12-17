// src/components/comuni/ScheletroRiga.tsx
export function ScheletroRiga() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col gap-2 border-b border-border-subtle bg-bg-surface px-4 py-3.5"
    >
      <div className="flex items-center justify-between">
        <div className="h-5 w-20 rounded-[6px] bg-skeleton" />
        <div className="h-3.5 w-14 rounded-[6px] bg-skeleton" />
      </div>
      <div className="h-4 w-11/12 rounded-[6px] bg-skeleton" />
      <div className="h-3.5 w-3/5 rounded-[6px] bg-skeleton" />
    </div>
  );
}
