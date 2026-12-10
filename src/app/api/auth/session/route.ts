import { authenticate, currentUser, logout } from "@/server/auth";
import { endpoint, json, readJson, sameOrigin } from "@/server/http";
export function GET() {
  return endpoint(async () => json({ user: await currentUser() }));
}
export function POST(request: Request) {
  return endpoint(async () => {
    sameOrigin(request);
    await authenticate(await readJson(request), false);
    return json({ ok: true });
  });
}
export function DELETE(request: Request) {
  return endpoint(async () => {
    sameOrigin(request);
    await logout();
    return json({ ok: true });
  });
}
