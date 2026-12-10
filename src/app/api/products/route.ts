import { requireUser } from "@/server/auth";
import { endpoint, json, sameOrigin } from "@/server/http";
import { createProduct, listProducts } from "@/server/products";
export function GET(request: Request) {
  return endpoint(async () => {
    await requireUser();
    return json(await listProducts(new URL(request.url).searchParams));
  });
}
export function POST(request: Request) {
  return endpoint(async () => {
    sameOrigin(request);
    await requireUser("manageCatalog");
    return json(await createProduct(request), 201);
  });
}
