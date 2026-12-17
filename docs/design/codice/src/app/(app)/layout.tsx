// src/app/(app)/layout.tsx
import { auth } from "@clerk/nextjs/server";
import { BarraNav } from "@/components/comuni/BarraNav";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await auth.protect();

  return (
    <div className="mx-auto min-h-dvh max-w-[640px] border-x border-border-subtle bg-bg-surface pb-[calc(80px+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)]">
      {children}
      <BarraNav />
    </div>
  );
}
