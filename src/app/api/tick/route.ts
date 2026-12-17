import { giro } from "@/modules/giro/giro";

export const maxDuration = 300;

// Chiamata da QStash ogni 15 minuti, con header Authorization: Bearer <TICK_SECRET>
// (in QStash: Upstash-Forward-Authorization)
export async function POST(req: Request) {
  const segreto = process.env.TICK_SECRET;
  if (!segreto || req.headers.get("authorization") !== `Bearer ${segreto}`) {
    return new Response("non autorizzato", { status: 401 });
  }
  return Response.json(await giro());
}
