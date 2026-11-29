import { neon } from "@neondatabase/serverless";
import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL is not set");
}

const isNeon = url.includes("neon.tech");

const globalForDb = globalThis as unknown as { pgPool?: Pool };

function createDb() {
  if (isNeon) {
    return drizzleNeon(neon(url!), { schema });
  }
  const pool = globalForDb.pgPool ?? new Pool({ connectionString: url });
  globalForDb.pgPool = pool;
  return drizzlePg(pool, { schema });
}

export const db = createDb() as unknown as NodePgDatabase<typeof schema>;
