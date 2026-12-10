import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { appendFileSync, chmodSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir, userInfo } from "node:os";
import { join } from "node:path";
import { parseEnv } from "node:util";

const base = join(homedir(), ".local/share/studio-admin");
const data = join(base, "postgres");
const socket = join(base, "run");
const secret = join(base, "db-password");
const port = "55432";
process.umask(0o077);
mkdirSync(socket, { recursive: true, mode: 0o700 });
if (!existsSync(secret)) writeFileSync(secret, randomBytes(32).toString("hex"), { flag: "wx", mode: 0o600 });
const password = readFileSync(secret, "utf8").trim();
if (!/^[a-f0-9]{64}$/.test(password)) throw new Error("本地数据库凭据格式异常。");
const url = `postgresql://studio_app:${password}@127.0.0.1:${port}/studio_admin`;
const previousEnv = existsSync(".env.local") ? readFileSync(".env.local", "utf8") : null;
const configured = previousEnv === null ? undefined : parseEnv(previousEnv).DATABASE_URL;
if (configured !== undefined && configured !== url) {
  throw new Error(".env.local 已配置其他 DATABASE_URL，可直接运行 db:migrate。");
}
if (!existsSync(join(data, "PG_VERSION"))) {
  execFileSync(
    "initdb",
    ["-D", data, "--auth-local=peer", "--auth-host=scram-sha-256", "--encoding=UTF8", "--locale=C"],
    { stdio: "inherit" },
  );
}
let running = true;
try {
  execFileSync("pg_ctl", ["-D", data, "status"], { stdio: "ignore" });
} catch {
  running = false;
}
if (!running) {
  execFileSync(
    "pg_ctl",
    ["-D", data, "-l", join(base, "postgres.log"), "-o", `-h 127.0.0.1 -p ${port} -k "${socket}"`, "-w", "start"],
    { stdio: "inherit" },
  );
}
const psql = (sql) =>
  execFileSync(
    "psql",
    ["-X", "-h", socket, "-p", port, "-U", userInfo().username, "-d", "postgres", "-At", "-v", "ON_ERROR_STOP=1"],
    { input: sql, encoding: "utf8" },
  ).trim();
if (psql("SELECT 1 FROM pg_roles WHERE rolname='studio_app'") !== "1") {
  psql(`CREATE ROLE studio_app LOGIN PASSWORD '${password}'`);
}
if (psql("SELECT 1 FROM pg_database WHERE datname='studio_admin'") !== "1") {
  psql("CREATE DATABASE studio_admin OWNER studio_app");
}
if (previousEnv === null) writeFileSync(".env.local", `DATABASE_URL=${url}\n`, { flag: "wx", mode: 0o600 });
else if (configured === undefined) {
  chmodSync(".env.local", 0o600);
  appendFileSync(".env.local", `\nDATABASE_URL=${url}\n`);
}
console.log("Studio Admin PostgreSQL 已就绪，地址 127.0.0.1:55432，库名 studio_admin。");
