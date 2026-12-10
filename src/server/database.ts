import "server-only";
import { Pool, type PoolClient } from "pg";

const state = globalThis as typeof globalThis & { studioPool?: Pool };
export function db() {
  if (!process.env.DATABASE_URL) throw new Error("请配置 DATABASE_URL。");
  if (!state.studioPool) {
    state.studioPool = new Pool({ connectionString: process.env.DATABASE_URL, max: 8, connectionTimeoutMillis: 5000 });
    state.studioPool.on("error", () => console.error("PostgreSQL 空闲连接已断开。"));
  }
  return state.studioPool;
}
export async function transaction<T>(work: (client: PoolClient) => Promise<T>) {
  const client = await db().connect();
  try {
    await client.query("BEGIN");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
