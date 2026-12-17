import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trovato",
  description: "Avvisi sui nuovi annunci di Subito",
};

// cover: senza, su iPhone env(safe-area-inset-*) vale zero
export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ClerkProvider signInFallbackRedirectUrl="/annunci">
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
