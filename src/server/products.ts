import "server-only";

import type { PoolClient } from "pg";
import { z } from "zod";

import { categories, type StoredProduct, statuses } from "@/app/(main)/dashboard/products/_components/data";
import { displayLabel } from "@/lib/display-labels";

import { db, transaction } from "./database";
import { ApiError, boundedBody, readJson } from "./http";
import { randomUUID } from "node:crypto";

const price = z
  .union([z.number(), z.string()])
  .transform(String)
  .pipe(z.string().regex(/^\d+(\.\d{1,2})?$/, "价格最多保留两位小数。"))
  .transform(Number)
  .pipe(z.number().max(1000000));
const stock = z
  .union([z.number(), z.string()])
  .transform(String)
  .pipe(z.string().regex(/^\d+$/, "库存必须为非负整数。"))
  .transform(Number)
  .pipe(z.int().max(1000000));
const productSchema = z.object({
  name: z.string().trim().min(1, "请填写商品名称。").max(100),
  sku: z
    .string()
    .trim()
    .regex(/^[a-z0-9_-]{1,40}$/i, "SKU 格式有误。")
    .transform((s) => s.toUpperCase()),
  category: z.enum(categories),
  status: z.enum(statuses),
  price,
  stock,
  description: z.string().trim().max(2000),
});
const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).max(1000000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().max(150).default(""),
  sku: z
    .string()
    .trim()
    .min(1)
    .max(40)
    .transform((s) => s.toUpperCase())
    .optional(),
  category: z.enum(categories).optional(),
  status: z.enum(statuses).optional(),
});
const columns = `p.id,p.name,p.sku,p.category,p.status,p.price::float8 AS price,p.stock,p.sold::float8 AS sold,p.description,p.version,
  ARRAY(SELECT i.position FROM product_images i WHERE i.product_id=p.id ORDER BY i.position) AS images`;
export async function listProducts(params: URLSearchParams) {
  const { page, pageSize, search, category, status, sku } = paginationSchema.parse(Object.fromEntries(params));
  const localized = categories.filter((c) => displayLabel(c).toLowerCase().includes(search.toLowerCase()));
  const { rows } = await db().query<{ items: StoredProduct[]; total: number }>(
    `WITH filtered AS MATERIALIZED (
    SELECT p.* FROM products p WHERE ($1='' OR strpos(lower(p.name||' '||p.sku||' '||p.category),lower($1))>0 OR p.category=ANY($2))
    AND ($3::text IS NULL OR p.category=$3) AND ($4::text IS NULL OR p.status=$4) AND ($7::text IS NULL OR p.sku=$7)
  ), page_rows AS (SELECT ${columns},p.created_at FROM filtered p ORDER BY created_at DESC,id LIMIT $5 OFFSET $6)
  SELECT (SELECT count(*)::int FROM filtered) AS total,
    coalesce((SELECT jsonb_agg(to_jsonb(a)-'created_at' ORDER BY a.created_at DESC,a.id) FROM page_rows a),'[]') AS items`,
    [search, localized, category ?? null, status ?? null, pageSize, (page - 1) * pageSize, sku ?? null],
  );
  return { ...rows[0], page, pageSize };
}
export async function getProduct(id: string, client: Pick<PoolClient, "query"> = db()) {
  const { rows } = await client.query<StoredProduct>(`SELECT ${columns} FROM products p WHERE p.id=$1`, [id]);
  if (!rows.length) throw new ApiError(404, "找不到该商品。");
  return rows[0];
}
type Upload = { type: string; bytes: Buffer };
async function readProduct(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) {
    return { values: productSchema.parse(await readJson(request)), images: [] as Upload[] };
  }
  const body = await boundedBody(request, 26 * 1024 * 1024);
  let form: FormData;
  try {
    form = await body.formData();
  } catch {
    throw new ApiError(400, "商品表单格式有误。");
  }
  const values = productSchema.parse(Object.fromEntries(form));
  const files = form.getAll("images");
  if (files.length > 5) throw new ApiError(400, "最多上传 5 张商品图片。");
  const images: Upload[] = [];
  for (const file of files) {
    if (typeof file === "string" || !file.size || file.size > 5 * 1024 * 1024)
      throw new ApiError(400, "每张图片须为非空文件且不超过 5 MB。");
    const bytes = Buffer.from(await file.arrayBuffer());
    const valid =
      (file.type === "image/png" && bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a") ||
      (file.type === "image/jpeg" && bytes.subarray(0, 3).toString("hex") === "ffd8ff") ||
      (file.type === "image/webp" &&
        bytes.subarray(0, 4).toString() === "RIFF" &&
        bytes.subarray(8, 12).toString() === "WEBP");
    if (!valid) throw new ApiError(400, "图片内容必须是 PNG、JPG 或 WebP。");
    images.push({ type: file.type, bytes });
  }
  return { values, images };
}
export async function createProduct(request: Request) {
  const { values: p, images } = await readProduct(request);
  return transaction(async (client) => {
    const { rows } = await client.query(
      "INSERT INTO products(name,sku,category,status,price,stock,description) VALUES($1,$2,$3,$4,$5,$6,$7) RETURNING id",
      [p.name, p.sku, p.category, p.status, p.price, p.stock, p.description],
    );
    const id: string = rows[0].id;
    for (const [index, image] of images.entries())
      await client.query("INSERT INTO product_images(product_id,position,mime_type,content) VALUES($1,$2,$3,$4)", [
        id,
        index + 1,
        image.type,
        image.bytes,
      ]);
    return getProduct(id, client);
  });
}
export async function editProduct(id: string, input: unknown) {
  const p = productSchema.extend({ version: z.int().positive() }).parse(input);
  return transaction(async (client) => {
    const result = await client.query(
      `UPDATE products SET name=$1,sku=$2,category=$3,status=$4,price=$5,stock=$6,description=$7,version=version+1
      WHERE id=$8 AND version=$9`,
      [p.name, p.sku, p.category, p.status, p.price, p.stock, p.description, id, p.version],
    );
    if (!result.rowCount) {
      await getProduct(id, client);
      throw new ApiError(409, "商品已被更新，请重新打开商品后再编辑。");
    }
    return getProduct(id, client);
  });
}
export async function copyProduct(id: string) {
  return transaction(async (client) => {
    const result = await client.query(
      `INSERT INTO products(name,sku,category,status,price,stock,description)
      SELECT left(name,96)||'（副本）',$2,category,'Draft',price,stock,description FROM products WHERE id=$1 RETURNING id`,
      [id, `COPY-${randomUUID().replaceAll("-", "").toUpperCase()}`],
    );
    if (!result.rowCount) throw new ApiError(404, "找不到该商品。");
    const copy: string = result.rows[0].id;
    await client.query(
      "INSERT INTO product_images SELECT $2,position,mime_type,content FROM product_images WHERE product_id=$1",
      [id, copy],
    );
    return getProduct(copy, client);
  });
}
export async function getImage(id: string, position: string) {
  if (!/^[1-5]$/.test(position)) throw new ApiError(404, "图片不存在。");
  const { rows } = await db().query(
    "SELECT mime_type,content FROM product_images WHERE product_id=$1 AND position=$2",
    [id, position],
  );
  if (!rows.length) throw new ApiError(404, "图片不存在。");
  return new Response(new Uint8Array(rows[0].content), {
    headers: {
      "Content-Type": rows[0].mime_type,
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "private, no-store",
    },
  });
}
