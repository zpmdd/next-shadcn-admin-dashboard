import { requireUser } from "@/server/auth";
import { catalogSummary } from "@/server/catalog-summary";
import { endpoint, json } from "@/server/http";
export function GET() {
  return endpoint(async () => {
    await requireUser("viewOrders");
    return json(await catalogSummary());
  });
}
