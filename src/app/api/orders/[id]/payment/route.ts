import { requireUser } from "@/server/auth";
import { endpoint, json, sameOrigin } from "@/server/http";
import { markPaid } from "@/server/orders";
export function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return endpoint(async () => {
    sameOrigin(request);
    await requireUser("manageCatalog");
    return json(await markPaid((await params).id));
  });
}
