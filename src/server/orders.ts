import "server-only";

import type { PoolClient } from "pg";
import { z } from "zod";

import { db, transaction } from "./database";
import { ApiError } from "./http";
import { createHash } from "node:crypto";

export const periods = ["all", "this-month", "last-month", "last-30-days", "year-to-date"] as const;
export type Period = (typeof periods)[number];
export const periodSchema = z.enum(periods);
const localDay = "(now() AT TIME ZONE 'Asia/Shanghai')::date";
const startDay = `CASE $1::text WHEN 'this-month' THEN date_trunc('month',${localDay})
 WHEN 'last-month' THEN date_trunc('month',${localDay})-interval '1 month'
 WHEN 'last-30-days' THEN ${localDay}-29 WHEN 'year-to-date' THEN date_trunc('year',${localDay}) ELSE '-infinity'::timestamp END`;
const endDay = `CASE $1::text WHEN 'last-month' THEN date_trunc('month',${localDay}) ELSE ${localDay}+1 END`;
const periodFilter = `ordered_at >= ((${startDay}) AT TIME ZONE 'Asia/Shanghai') AND ordered_at < ((${endDay}) AT TIME ZONE 'Asia/Shanghai')`;
type OrderSummary = {
  id: string;
  customer: string;
  date: Date;
  payment: "Pending" | "Paid" | "Refunded";
  fulfillment: "Fulfilled" | "Returned" | "Unfulfilled";
  total: string;
  currency: string;
  itemCount: number;
  source: "import" | "app";
};
const orderColumns =
  'id::text,customer_name AS customer,ordered_at AS date,payment,fulfillment,total,currency,item_count AS "itemCount",source';
const listSchema = z.object({
  period: periodSchema.default("all"),
  page: z.coerce.number().int().min(1).max(1000000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
});
export async function listOrders(params: URLSearchParams) {
  const { period, page, pageSize } = listSchema.parse(Object.fromEntries(params));
  const { rows } = await db().query<OrderSummary>(
    `SELECT ${orderColumns} FROM orders WHERE ${periodFilter}
    ORDER BY ordered_at DESC,id DESC LIMIT $2 OFFSET $3`,
    [period, pageSize, (page - 1) * pageSize],
  );
  return { items: rows, page, pageSize };
}
export interface Metrics {
  revenue: number;
  orders: number;
  paidOrders: number;
  units: number;
  pending: number;
  refunds: number;
  daily: { day: string; revenue: number; orders: number }[];
}
export async function ecommerceMetrics(period: Period) {
  const { rows } = await db().query<Metrics>(
    `WITH filtered AS MATERIALIZED (SELECT * FROM orders WHERE ${periodFilter}),
    daily AS (SELECT (ordered_at AT TIME ZONE 'Asia/Shanghai')::date AS day,
      coalesce(sum(total) FILTER(WHERE payment='Paid'),0) AS revenue,count(*)::int AS orders FROM filtered GROUP BY 1),
    bounds AS (SELECT
      CASE WHEN $1='all' THEN min(day) ELSE (${startDay})::date END AS first_day,
      CASE WHEN $1='all' THEN max(day) ELSE (${endDay})::date-1 END AS last_day
      FROM daily HAVING count(*)>0),
    calendar AS (SELECT b.first_day+offset_days AS day FROM bounds b
      CROSS JOIN LATERAL generate_series(0,b.last_day-b.first_day) AS series(offset_days))
    SELECT coalesce(sum(total) FILTER(WHERE payment='Paid'),0)::float8 AS revenue,count(*)::int AS orders,
    count(*) FILTER(WHERE payment='Paid')::int AS "paidOrders",coalesce(sum(item_count),0)::float8 AS units,
    count(*) FILTER(WHERE payment='Pending')::int AS pending,count(*) FILTER(WHERE payment='Refunded')::int AS refunds,
    coalesce((SELECT jsonb_agg(jsonb_build_object('day',c.day,'revenue',coalesce(d.revenue,0),'orders',coalesce(d.orders,0)) ORDER BY c.day) FROM calendar c LEFT JOIN daily d USING(day)),'[]') AS daily FROM filtered`,
    [period],
  );
  return rows[0];
}
function checkOrderId(id: string) {
  if (!/^[1-9]\d{0,17}$/.test(id)) throw new ApiError(404, "找不到该订单。");
}
export async function orderDetail(id: string, client: Pick<PoolClient, "query"> = db()) {
  checkOrderId(id);
  const { rows } = await client.query<OrderSummary>(`SELECT ${orderColumns} FROM orders WHERE id=$1`, [id]);
  if (!rows.length) throw new ApiError(404, "找不到该订单。");
  const lines = await client.query(
    `SELECT product_id AS "productId",product_name AS name,sku,unit_price AS "unitPrice",quantity FROM order_items WHERE order_id=$1 ORDER BY product_id`,
    [id],
  );
  return { ...rows[0], items: lines.rows };
}
const orderSchema = z.object({
  requestId: z.uuid(),
  customer: z.string().trim().min(1, "请填写客户名称。").max(150),
  items: z
    .array(z.object({ productId: z.string().min(1).max(64), quantity: z.int().min(1).max(1000000) }))
    .min(1)
    .max(100),
});
export async function createOrder(input: unknown, userId: string) {
  const { requestId, customer, items } = orderSchema.parse(input);
  items.sort((a, b) => a.productId.localeCompare(b.productId, "en"));
  const ids = items.map((i) => i.productId);
  if (new Set(ids).size !== ids.length) throw new ApiError(400, "同一商品请合并数量后提交。");
  const quantities = items.map((i) => i.quantity);
  const hash = createHash("sha256")
    .update(JSON.stringify([userId, customer, items]))
    .digest("hex");
  return transaction(async (client) => {
    await client.query("SELECT pg_advisory_xact_lock(hashtextextended($1,0))", [requestId]);
    const prior = await client.query("SELECT id,request_hash FROM orders WHERE request_id=$1", [requestId]);
    if (prior.rowCount) {
      if (prior.rows[0].request_hash !== hash) throw new ApiError(409, "该请求编号已用于其他订单。");
      return { order: await orderDetail(String(prior.rows[0].id), client), created: false };
    }
    const locked = await client.query<{ id: string; status: string; stock: number }>(
      "SELECT id,status,stock FROM products WHERE id=ANY($1::text[]) ORDER BY id FOR UPDATE",
      [ids],
    );
    const products = new Map(locked.rows.map((p) => [p.id, p]));
    for (const line of items) {
      const product = products.get(line.productId);
      if (product?.status !== "Active" || product.stock < line.quantity)
        throw new ApiError(409, "商品未上架或可用库存不足。");
    }
    const result = await client.query(
      `INSERT INTO orders(customer_name,total,item_count,source,request_id,request_hash,created_by)
      SELECT $1,sum(p.price*l.qty),sum(l.qty),'app',$2,$3,$4 FROM unnest($5::text[],$6::int[]) AS l(id,qty)
      JOIN products p ON p.id=l.id RETURNING id`,
      [customer, requestId, hash, userId, ids, quantities],
    );
    const id: string = result.rows[0].id;
    await client.query(
      `INSERT INTO order_items(order_id,product_id,product_name,sku,unit_price,quantity)
      SELECT $1,p.id,p.name,p.sku,p.price,l.qty FROM unnest($2::text[],$3::int[]) AS l(id,qty) JOIN products p ON p.id=l.id`,
      [id, ids, quantities],
    );
    await client.query(
      `UPDATE products p SET stock=stock-l.quantity,version=version+1 FROM order_items l WHERE l.order_id=$1 AND p.id=l.product_id`,
      [id],
    );
    return { order: await orderDetail(id, client), created: true };
  });
}
export async function markPaid(id: string) {
  checkOrderId(id);
  return transaction(async (client) => {
    const { rows } = await client.query("SELECT source,payment FROM orders WHERE id=$1 FOR UPDATE", [id]);
    if (!rows.length) throw new ApiError(404, "找不到该订单。");
    if (rows[0].source !== "app") throw new ApiError(409, "历史汇总订单只读。");
    if (rows[0].payment === "Pending") {
      await client.query(
        "SELECT p.id FROM products p JOIN order_items i ON p.id=i.product_id WHERE i.order_id=$1 ORDER BY p.id FOR UPDATE OF p",
        [id],
      );
      await client.query("UPDATE orders SET payment='Paid' WHERE id=$1", [id]);
      await client.query(
        "UPDATE products p SET sold=sold+l.quantity,version=version+1 FROM order_items l WHERE l.order_id=$1 AND p.id=l.product_id",
        [id],
      );
    }
    return orderDetail(id, client);
  });
}
