import "server-only";
import { db } from "./database";
export type StockCounts = { healthy: number; low: number; empty: number };
type Seller = { id: string; name: string; category: string; sold: number; share: number };
export async function catalogSummary() {
  const { rows } = await db().query<{ stock: StockCounts; top: Seller[] }>(`WITH ranked AS (
    SELECT id,name,category,sold,round(100.0*sold/nullif(sum(sold) OVER (),0),1) AS share
    FROM products WHERE sold>0 ORDER BY sold DESC,id LIMIT 3
  )
  SELECT jsonb_build_object('healthy',count(*) FILTER(WHERE stock>10),'low',count(*) FILTER(WHERE stock BETWEEN 1 AND 10),
    'empty',count(*) FILTER(WHERE stock=0)) AS stock,
    coalesce((SELECT jsonb_agg(to_jsonb(r) ORDER BY r.sold DESC,r.id) FROM ranked r),'[]') AS top
    FROM products WHERE status='Active'`);
  return rows[0];
}
export type CatalogSummary = Awaited<ReturnType<typeof catalogSummary>>;
