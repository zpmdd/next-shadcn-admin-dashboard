import "server-only";
import { cache } from "react";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import type { PoolClient } from "pg";
import { z } from "zod";

import { db, transaction } from "./database";
import { ApiError } from "./http";
import { hashPassword, matchesPassword } from "./password";
import { createHash, randomBytes } from "node:crypto";

export type Permission = "manageCatalog" | "viewOrders" | "viewDirectory";
export type SessionUser = { id: string; name: string; email: string; role: string } & Record<Permission, boolean>;
const cookieName = "studio_session";
const digest = (value: string) => createHash("sha256").update(value).digest("hex");
const credentialsSchema = z.object({
  email: z
    .email("请输入有效的邮箱地址。")
    .max(254)
    .transform((value) => value.toLowerCase()),
  password: z.string().min(6, "密码至少需要 6 个字符。").max(128, "密码最多 128 个字符。"),
  remember: z.boolean().optional(),
});
export const currentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const result = await db().query<SessionUser>(
    `SELECT u.id,u.name,u.email,u.role,r.manage_catalog AS "manageCatalog",
    r.view_orders AS "viewOrders",r.view_directory AS "viewDirectory" FROM sessions s
    JOIN users u ON u.id=s.user_id JOIN roles r ON r.name=u.role
    WHERE s.token_hash=$1 AND s.expires_at>now() AND u.status='Active'`,
    [digest(token)],
  );
  return result.rows[0] ?? null;
});
export async function requireUser(permission?: Permission) {
  const user = await currentUser();
  if (!user) throw new ApiError(401, "请先登录。");
  if (permission && !user[permission]) throw new ApiError(403, "当前账号没有此操作的权限。");
  return user;
}
export async function pageUser(path: string) {
  const user = await currentUser();
  if (!user) redirect(`/auth/v1/login?next=${encodeURIComponent(path)}`);
  return user;
}
async function startSession(client: PoolClient, userId: string, oldToken: string | undefined, remember: boolean) {
  const token = randomBytes(32).toString("hex");
  const seconds = remember ? 30 * 86400 : 12 * 3600;
  await client.query("DELETE FROM sessions WHERE expires_at<=now() OR token_hash=$1", [
    oldToken ? digest(oldToken) : "",
  ]);
  await client.query(
    "INSERT INTO sessions(token_hash,user_id,expires_at) VALUES($1,$2, now()+$3*interval '1 second')",
    [digest(token), userId, seconds],
  );
  await client.query("UPDATE users SET last_active_at=now() WHERE id=$1", [userId]);
  return { token, seconds };
}
export async function authenticate(input: unknown, register: boolean) {
  const { email, password, remember } = credentialsSchema.parse(input);
  if (register && password.length < 10) throw new ApiError(400, "新账号密码至少需要 10 个字符。");
  const jar = await cookies();
  const { token, seconds } = await transaction(async (client) => {
    let id: string;
    if (register) {
      const result = await client.query(
        "INSERT INTO users(email,name,role,password_hash) VALUES($1,$2,'Guest',$3) RETURNING id",
        [email, email.split("@")[0], await hashPassword(password)],
      );
      id = result.rows[0].id;
    } else {
      const result = await client.query("SELECT id,password_hash,status FROM users WHERE email=$1", [email]);
      const account = result.rows[0];
      if (!(await matchesPassword(password, account?.password_hash ?? null)) || account?.status !== "Active")
        throw new ApiError(401, "邮箱或密码不正确，或账号当前不可用。");
      id = account.id;
    }
    return startSession(client, id, jar.get(cookieName)?.value, Boolean(remember));
  });
  jar.set(cookieName, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    ...(remember ? { maxAge: seconds } : {}),
  });
}
export async function logout() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) await db().query("DELETE FROM sessions WHERE token_hash=$1", [digest(token)]);
  jar.delete(cookieName);
}
