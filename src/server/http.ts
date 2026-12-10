import "server-only";
import { ZodError } from "zod";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export function endpoint(run: () => Promise<Response>) {
  return run().catch((error: unknown) => {
    let status = 500;
    let message = "服务暂时不可用，请稍后重试。";
    if (error instanceof ApiError) {
      status = error.status;
      message = error.message;
    } else if (error instanceof ZodError) {
      status = 400;
      const issue = error.issues[0];
      message = issue && /[\u4e00-\u9fff]/.test(issue.message) ? issue.message : "提交的数据格式或取值有误。";
    } else if (error && typeof error === "object" && "code" in error && error.code === "23505") {
      status = 409;
      message = "记录已存在，请检查 SKU 或邮箱。";
    } else console.error("Studio Admin API 请求失败", error instanceof Error ? error.name : "unknown");
    return json({ error: message }, status);
  });
}
export function json(value: unknown, status = 200) {
  return Response.json(value, { status, headers: { "Cache-Control": "private, no-store" } });
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  const host = request.headers.get("host");
  const allowedOrigin = process.env.APP_ORIGIN;
  const matches = allowedOrigin
    ? origin === allowedOrigin
    : origin === url.origin || (host && origin === `${url.protocol}//${host}`);
  if (origin && !matches) {
    throw new ApiError(403, "此请求的来源无效。");
  }
  if (request.headers.get("sec-fetch-site") === "cross-site") throw new ApiError(403, "此请求的来源无效。");
}
export async function boundedBody(request: Request, limit: number) {
  if (Number(request.headers.get("content-length")) > limit) throw new ApiError(413, "上传内容超过大小限制。");
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, "缺少请求内容。");
  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > limit) {
      await reader.cancel();
      throw new ApiError(413, "上传内容超过大小限制。");
    }
    chunks.push(value);
  }
  return new Response(Buffer.concat(chunks), {
    headers: { "Content-Type": request.headers.get("content-type") ?? "" },
  });
}
export async function readJson(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json"))
    throw new ApiError(415, "请提交 JSON 格式的数据。");
  const body = await boundedBody(request, 65536);
  try {
    return (await body.json()) as unknown;
  } catch {
    throw new ApiError(400, "JSON 格式有误。");
  }
}
