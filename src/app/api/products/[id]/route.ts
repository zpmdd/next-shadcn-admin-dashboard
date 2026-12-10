import { requireUser } from "@/server/auth";
import { endpoint, json, readJson, sameOrigin } from "@/server/http";
import { editProduct, getProduct } from "@/server/products";

type Context = { params: Promise<{ id: string }> };
export function GET(_request: Request, { params }: Context) {
  return endpoint(async () => {
    await requireUser();
    return json(await getProduct((await params).id));
  });
}
export function PATCH(request: Request, { params }: Context) {
  return endpoint(async () => {
    sameOrigin(request);
    await requireUser("manageCatalog");
    return json(await editProduct((await params).id, await readJson(request)));
  });
}
