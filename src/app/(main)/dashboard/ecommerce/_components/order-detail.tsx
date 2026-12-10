"use client";
import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { apiRequest } from "@/lib/api-client";

type Detail = {
  customer: string;
  total: string;
  itemCount: number;
  source: string;
  payment: string;
  items: { productId: string; name: string; sku: string; unitPrice: string; quantity: number }[];
};
export function OrderDetail({ id, canManage, onClose }: { id: string; canManage: boolean; onClose: () => void }) {
  const router = useRouter();
  const [order, setOrder] = useState<Detail | null>(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const url = `/api/orders/${encodeURIComponent(id)}`;
  useEffect(() => {
    const c = new AbortController();
    apiRequest<Detail>(url, { signal: c.signal })
      .then((value) => {
        if (!c.signal.aborted) setOrder(value);
      })
      .catch((err) => {
        if (!c.signal.aborted) setError(err.message);
      });
    return () => c.abort();
  }, [url]);
  async function recordPayment() {
    setSaving(true);
    try {
      setOrder(await apiRequest<Detail>(`${url}/payment`, { method: "POST" }));
      setError("");
      router.refresh();
      toast.success("已登记收款。");
    } catch (err) {
      setError(err instanceof Error ? err.message : "登记失败。");
    } finally {
      setSaving(false);
    }
  }
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[85dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>订单 #{id}</DialogTitle>
          <DialogDescription>
            {order ? `${order.customer} · ${order.itemCount} 件商品 · USD ${order.total}` : "正在读取订单…"}
          </DialogDescription>
        </DialogHeader>
        {error && <p role="alert">{error}</p>}
        {order?.source === "import" && (
          <p className="text-muted-foreground text-sm">历史数据仅提供订单总额和商品件数。</p>
        )}
        {order?.items.map((item) => (
          <div key={item.productId} className="grid gap-1 border-b pb-2">
            <span>{item.name}</span>
            <span className="text-muted-foreground text-sm">
              {item.sku} · USD {item.unitPrice} × {item.quantity}
            </span>
          </div>
        ))}
        {order?.source === "app" && <p className="text-sm">{order.payment === "Paid" ? "已登记收款" : "待付款"}</p>}
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            关闭
          </Button>
          {canManage && order?.source === "app" && order.payment === "Pending" && (
            <Button disabled={saving} onClick={recordPayment}>
              登记已收款
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
