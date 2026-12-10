import { Client } from "pg";
import { z } from "zod";

import orders from "../src/app/(main)/dashboard/ecommerce/_components/recent-orders-table/data.json";
import { products } from "../src/app/(main)/dashboard/products/_components/data";
import { roles } from "../src/app/(main)/dashboard/roles/_components/roles-table/data";
import { users } from "../src/app/(main)/dashboard/users/_components/data";
import { hashPassword } from "../src/server/password";
import { createHash, randomBytes } from "node:crypto";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

async function migrate(db: Client) {
  await db.query(
    "CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, checksum text NOT NULL, applied_at timestamptz NOT NULL DEFAULT now())",
  );
  for (const name of (await readdir("db/migrations")).filter((name) => name.endsWith(".sql")).sort()) {
    const sql = await readFile(join("db/migrations", name), "utf8");
    const checksum = createHash("sha256").update(sql).digest("hex");
    const prior = await db.query("SELECT checksum FROM schema_migrations WHERE name=$1", [name]);
    if (prior.rowCount) {
      if (prior.rows[0].checksum !== checksum) throw new Error(`已执行的迁移被修改：${name}`);
      continue;
    }
    await db.query(sql);
    await db.query("INSERT INTO schema_migrations(name,checksum) VALUES ($1,$2)", [name, checksum]);
    console.log(`已应用迁移 ${name}`);
  }
}
async function seed(db: Client) {
  await db.query(
    "CREATE TABLE IF NOT EXISTS seed_history (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())",
  );
  const batch = await db.query(
    "INSERT INTO seed_history(name) VALUES ('studio-demo-v1') ON CONFLICT DO NOTHING RETURNING name",
  );
  if (!batch.rowCount) return console.log("此批演示数据已导入。");
  await db.query("SET LOCAL TIME ZONE 'Asia/Shanghai'");
  for (const r of roles) {
    await db.query(
      "INSERT INTO roles(name,role_group,access_level,permission_sets,review_date,owner,status) VALUES($1,$2,$3,$4,to_date($5,'Mon DD, YYYY'),$6,$7) ON CONFLICT DO NOTHING",
      [r.role, r.group, r.accessLevel, r.permissionSets, r.lastReview, r.owner, r.status],
    );
  }
  for (const u of users) {
    await db.query("INSERT INTO roles(name) VALUES($1) ON CONFLICT DO NOTHING", [u.role]);
    await db.query(
      `INSERT INTO users(email,name,role,status,team,workspaces,joined_at,last_active_at)
      VALUES($1,$2,$3,$4,$5,$6,to_timestamp($7,'DD Mon YYYY, HH12:MI AM'),now()-$8*interval '1 minute') ON CONFLICT DO NOTHING`,
      [u.email, u.name, u.role, u.status, u.team, u.workspace, u.joinedDate, u.lastActive],
    );
  }
  for (const p of products) {
    await db.query(
      "INSERT INTO products(id,name,sku,category,status,price,stock,sold) VALUES($1,$2,$3,$4,$5,$6,$7,$8) ON CONFLICT DO NOTHING",
      [p.id, p.name, p.sku, p.category, p.status, p.price, p.stock, p.sold],
    );
  }
  for (const o of orders) {
    await db.query(
      `INSERT INTO orders(id,customer_name,ordered_at,payment,fulfillment,total,item_count,source)
      VALUES($1,$2,$3,$4,$5,$6,$7,'import') ON CONFLICT DO NOTHING`,
      [
        o.id.slice(1),
        o.customer,
        o.date,
        o.payment,
        o.fulfillment,
        o.total.replace(/[$,]/g, ""),
        Number.parseInt(o.items, 10),
      ],
    );
  }
  console.log(`已处理 ${products.length} 件商品、${orders.length} 笔订单和 ${users.length} 名目录用户。`);
}
async function main() {
  if (!process.env.DATABASE_URL) throw new Error("请先配置 DATABASE_URL 或运行 npm run db:local。");
  const db = new Client({ connectionString: process.env.DATABASE_URL });
  await db.connect();
  let createdFile: string | undefined;
  try {
    await db.query("BEGIN");
    await db.query("SELECT pg_advisory_xact_lock(2031100101)");
    switch (process.argv[2]) {
      case "migrate":
        await migrate(db);
        break;
      case "seed":
        await seed(db);
        break;
      case "admin": {
        const email = z
          .email()
          .max(254)
          .parse((process.argv[3] ?? "admin@studio.local").trim().toLowerCase());
        const password = randomBytes(24).toString("base64url");
        const dir = join(homedir(), ".local/share/studio-admin");
        await mkdir(dir, { recursive: true, mode: 0o700 });
        const file = join(dir, `admin-${createHash("sha256").update(email).digest("hex").slice(0, 12)}.txt`);
        const account = await db.query(
          "INSERT INTO users(email,name,role,password_hash) VALUES($1,'本地管理员','Admin',$2) ON CONFLICT(email) DO NOTHING RETURNING id",
          [email, await hashPassword(password)],
        );
        if (!account.rowCount) throw new Error("此邮箱已有账号，请使用现有凭据或换一个管理员邮箱。");
        await writeFile(file, `邮箱 ${email}\n密码 ${password}\n`, { flag: "wx", mode: 0o600 });
        createdFile = file;
        break;
      }
      default:
        throw new Error("支持 migrate、seed、admin。");
    }
    await db.query("COMMIT");
    if (createdFile) console.log(`管理员凭据已保存到 ${createdFile}`);
  } catch (error) {
    await db.query("ROLLBACK");
    if (createdFile) await rm(createdFile);
    throw error;
  } finally {
    await db.end();
  }
}
main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
