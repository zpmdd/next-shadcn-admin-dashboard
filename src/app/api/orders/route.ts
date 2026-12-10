import { requireUser } from "@/server/auth";
import { endpoint, json, readJson, sameOrigin } from "@/server/http";
import { createOrder, listOrders } from "@/server/orders";
export function GET(request: Request) {
  return endpoint(async () => {
    await requireUser("viewOrders");
    return json(await listOrders(new URL(request.url).searchParams));
  });
}
export function POST(request: Request) {
  return endpoint(async () => {
    sameOrigin(request);
    const user = await requireUser("manageCatalog");
    const result = await createOrder(await readJson(request), user.id);
    return json(result.order, result.created ? 201 : 200);
  });
}
