import { requireUser } from "@/server/auth";
import { endpoint, json } from "@/server/http";
import { ecommerceMetrics, periodSchema } from "@/server/orders";
export function GET(request: Request) {
  return endpoint(async () => {
    await requireUser("viewOrders");
    return json(await ecommerceMetrics(periodSchema.parse(new URL(request.url).searchParams.get("period") ?? "all")));
  });
}
