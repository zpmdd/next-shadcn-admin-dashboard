import { requireUser } from "@/server/auth";
import { listUsers } from "@/server/directory";
import { endpoint, json } from "@/server/http";
export function GET() {
  return endpoint(async () => {
    await requireUser("viewDirectory");
    return json({ items: await listUsers() });
  });
}
