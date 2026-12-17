import { auth } from "@clerk/nextjs/server";
import { Suspense } from "react";
import { Aggiorna } from "@/components/comuni/Aggiorna";
import { BarraNav } from "@/components/comuni/BarraNav";
import Caricamento from "./loading";

async function Protetto({ children }: { children: React.ReactNode }) {
  await auth.protect();
  return children;
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[640px] border-x border-border-subtle bg-bg-surface pb-[calc(96px+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)]">
      <Suspense fallback={<Caricamento />}>
        <Protetto>{children}</Protetto>
      </Suspense>
      <Aggiorna />
      <Suspense>
        <BarraNav />
      </Suspense>
    </div>
  );
}
