
## Stack e regole

- Next.js App Router, TypeScript, Tailwind 4, Drizzle + Turso, Clerk, Zod, Vitest, Vercel.
- Backend in `src/modules/<dominio>`; il frontend passa solo da `src/lib/contratto.ts`.
- Frontend a componenti: ogni elemento ripetuto diventa un componente (`components/comuni` se condiviso). Le pagine compongono, non riscrivono markup.
- File piccoli, codice leggibile, poche righe.
