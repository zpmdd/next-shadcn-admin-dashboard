import { requireUser } from "@/server/auth";
import { endpoint, json, sameOrigin } from "@/server/http";
import { copyProduct } from "@/server/products";
export function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  return endpoint(async () => {
    sameOrigin(request);
    await requireUser("manageCatalog");
    return json(await copyProduct((await params).id), 201);
  });
}
