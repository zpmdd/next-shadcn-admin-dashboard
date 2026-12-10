import { Client } from "pg";

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";

const base = new URL(process.env.STUDIO_TEST_BASE_URL ?? "http://127.0.0.1:3301");
const database = new URL(process.env.DATABASE_URL ?? "");
const loopback = new Set(["127.0.0.1", "localhost", "[::1]"]);
if (!loopback.has(base.hostname) || !loopback.has(database.hostname))
  throw new Error("此测试只接受本地页面和本地数据库。");
const db = new Client({ connectionString: database.href });
const run = randomUUID();
const email = `smoke-${run}@example.test`;
const password = randomUUID();
const sku = `T-${run}`.toUpperCase();
let cookie = "";
let userId;
const productIds = [];
const png = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Zl1sAAAAASUVORK5CYII=",
  "base64",
);

async function call(method, path, data, expected = 200) {
  const headers = { Origin: base.origin };
  if (cookie) headers.Cookie = cookie;
  let body = data;
  if (data !== undefined && !(data instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(data);
  }
  const res = await fetch(new URL(path, base), { method, headers, body });
  assert.equal(res.status, expected, `${method} ${path} 返回 ${res.status}，预期 ${expected}`);
  if (res.headers.has("set-cookie")) cookie = res.headers.get("set-cookie").split(";")[0];
  return res.json();
}

await db.connect();
try {
  await call("GET", "/api/products", undefined, 401);
  await call("POST", "/api/auth/register", { email, password }, 201);
  const accountId = (await call("GET", "/api/auth/session")).user.id;
  const local = await db.query("SELECT role FROM users WHERE id=$1 AND email=$2", [accountId, email]);
  assert.equal(local.rows[0]?.role, "Guest", "请将页面和测试脚本连接到同一数据库。");
  userId = accountId;
  await call("POST", "/api/products", {}, 403);
  await call("GET", "/api/users", undefined, 403);
  await call("DELETE", "/api/auth/session");
  await call("POST", "/api/auth/session", { email, password: "incorrect-password" }, 401);
  await db.query("UPDATE users SET role='Admin' WHERE id=$1 AND email=$2", [userId, email]);
  await call("POST", "/api/auth/session", { email, password, remember: true });
  const users = await call("GET", "/api/users");
  assert(users.items.some((u) => u.email === email));
  assert((await call("GET", "/api/roles")).items.some((r) => r.role === "Admin" && r.users > 0));

  const product = {
    name: "联调库存商品",
    sku,
    category: "Electronics",
    status: "Active",
    description: "测试图片与成交价快照",
    price: 12.35,
    stock: 10,
  };
  const form = new FormData();
  for (const [key, value] of Object.entries(product)) form.append(key, String(value));
  form.append("images", new Blob([png], { type: "image/png" }), "sample.png");
  const created = await call("POST", "/api/products", form, 201);
  productIds.push(created.id);
  assert.deepEqual(created.images, [1]);
  const img = await fetch(new URL(`/api/products/${created.id}/images/1`, base), { headers: { Cookie: cookie } });
  assert.deepEqual(Buffer.from(await img.arrayBuffer()), png);
  const update = { ...product, name: "已保存的库存商品", version: created.version };
  await call("PATCH", `/api/products/${created.id}`, update);
  await call("PATCH", `/api/products/${created.id}`, update, 409);
  await call("POST", "/api/products", { ...product, sku: sku.toLowerCase() }, 409);
  const copied = await call("POST", `/api/products/${created.id}/duplicate`, undefined, 201);
  productIds.push(copied.id);
  assert.equal(copied.status, "Draft");
  assert.deepEqual(copied.images, [1]);
  const page = await call("GET", `/api/products?sku=${sku}&category=Electronics&status=Active&page=1&pageSize=1`);
  assert.equal(page.items[0].name, update.name);
  assert.equal(page.total, 1);
  assert.equal((await call("GET", `/api/products?sku=${sku}&page=2&pageSize=1`)).items.length, 0);

  const order = { requestId: randomUUID(), customer: "联调客户", items: [{ productId: created.id, quantity: 3 }] };
  const first = await call("POST", "/api/orders", order, 201);
  const other = await call("POST", "/api/orders", order);
  assert.equal(first.id, other.id);
  assert.equal(first.total, "37.05");
  assert.equal(first.items[0].unitPrice, "12.35");
  await call("POST", "/api/orders", { ...order, customer: "不同客户" }, 409);
  const balance = await call("GET", `/api/products/${created.id}`);
  assert.equal(balance.stock, 7);
  await call("PATCH", `/api/products/${created.id}`, {
    ...product,
    price: 19.99,
    stock: balance.stock,
    version: balance.version,
  });
  assert.equal((await call("GET", `/api/orders/${first.id}`)).items[0].unitPrice, "12.35");
  const before = await call("GET", "/api/analytics/ecommerce");
  await Promise.all([call("POST", `/api/orders/${first.id}/payment`), call("POST", `/api/orders/${first.id}/payment`)]);
  const after = await call("GET", "/api/analytics/ecommerce");
  assert.equal(Math.round((after.revenue - before.revenue) * 100), 3705);
  const stockBefore = (await call("GET", "/api/analytics/catalog")).stock;
  const raceOrder = () =>
    fetch(new URL("/api/orders", base), {
      method: "POST",
      headers: { Cookie: cookie, Origin: base.origin, "Content-Type": "application/json" },
      body: JSON.stringify({ ...order, requestId: randomUUID(), items: [{ productId: created.id, quantity: 7 }] }),
    });
  const races = await Promise.all([raceOrder(), raceOrder()]);
  assert.deepEqual(races.map((r) => r.status).sort(), [201, 409]);
  const summary = await call("GET", "/api/analytics/catalog");
  assert.equal(summary.stock.empty, stockBefore.empty + 1);
  assert.equal(summary.stock.low, stockBefore.low - 1);
  assert(summary.top.length <= 3);
  const totals = await db.query("SELECT stock,sold::int FROM products WHERE id=$1", [created.id]);
  assert.deepEqual(totals.rows[0], { stock: 0, sold: 3 });
  await call("DELETE", "/api/auth/session");
  await call("GET", "/api/orders", undefined, 401);
  console.log("通过：账户权限、商品与图片持久化、SKU 和版本冲突、订单重试、并发库存、收款统计、退出会话。");
} finally {
  try {
    await db.query("BEGIN");
    if (userId) {
      await db.query("DELETE FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE created_by=$1)", [userId]);
      await db.query("DELETE FROM orders WHERE created_by=$1", [userId]);
      await db.query("DELETE FROM products WHERE id=ANY($1::text[])", [productIds]);
      await db.query("DELETE FROM users WHERE id=$1 AND email=$2", [userId, email]);
    }
    await db.query("COMMIT");
  } finally {
    await db.end();
  }
}
