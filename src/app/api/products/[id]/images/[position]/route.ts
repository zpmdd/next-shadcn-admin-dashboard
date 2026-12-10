import { requireUser } from "@/server/auth";
import { endpoint } from "@/server/http";
import { getImage } from "@/server/products";
export function GET(_request: Request, { params }: { params: Promise<{ id: string; position: string }> }) {
  return endpoint(async () => {
    await requireUser();
    const { id, position } = await params;
    return getImage(id, position);
  });
}
