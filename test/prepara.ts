// Database vuoto su file temporaneo, con le migrazioni vere
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { migrate } from "drizzle-orm/libsql/migrator";

export async function preparaDb() {
  process.env.TURSO_DATABASE_URL = `file:${join(mkdtempSync(join(tmpdir(), "snipedeal-")), "test.db")}`;
  delete process.env.TURSO_AUTH_TOKEN;
  const { db } = await import("@/lib/db");
  await migrate(db, { migrationsFolder: "migrazioni" });
}
