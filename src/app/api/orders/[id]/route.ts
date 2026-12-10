import { requireUser } from "@/server/auth";
import { endpoint, json } from "@/server/http";
import { orderDetail } from "@/server/orders";
export function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  return endpoint(async () => {
    await requireUser("viewOrders");
    return json(await orderDetail((await params).id));
  });
}
