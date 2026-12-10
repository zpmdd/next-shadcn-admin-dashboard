import { authenticate } from "@/server/auth";
import { endpoint, json, readJson, sameOrigin } from "@/server/http";
export function POST(request: Request) {
  return endpoint(async () => {
    sameOrigin(request);
    await authenticate(await readJson(request), true);
    return json({ ok: true }, 201);
  });
}
