"use client";
import { useState } from "react";

import { useRouter } from "next/navigation";

import { Plus, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { apiRequest, jsonRequest } from "@/lib/api-client";

import type { ProductPage } from "../../products/_components/data";
export function CreateOrder() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<number[]>([0]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [attempt, setAttempt] = useState<{ payload: string; id: string } | null>(null);
  function changeOpen(value: boolean) {
    if (saving) return;
    setOpen(value);
    if (value) {
      setLines([0]);
      setError("");
      setAttempt(null);
    }
  }
  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <Plus data-icon="inline-start" />
          新建订单
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>新建订单</DialogTitle>
          <DialogDescription>按当前商品单价创建待付款订单并扣减可用库存。</DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-5"
          onSubmit={async (event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            setSaving(true);
            setError("");
            try {
              const customer = String(form.get("customer")).trim();
              const items = await Promise.all(
                lines.map(async (line) => {
                  const sku = String(form.get(`sku-${line}`))
                    .trim()
                    .toUpperCase();
                  const result = await apiRequest<ProductPage>(
                    `/api/products?sku=${encodeURIComponent(sku)}&pageSize=1`,
                  );
                  if (!result.items[0]) throw new Error(`找不到 SKU「${sku}」。`);
                  return { productId: result.items[0].id, quantity: Number(form.get(`quantity-${line}`)) };
                }),
              );
              const payload = JSON.stringify({ customer, items });
              const requestId = attempt?.payload === payload ? attempt.id : crypto.randomUUID();
              setAttempt({ payload, id: requestId });
              const order = await apiRequest<{ id: string }>(
                "/api/orders",
                jsonRequest("POST", { customer, items, requestId }),
              );
              setOpen(false);
              toast.success(`订单 #${order.id} 已创建。`);
              router.refresh();
            } catch (err) {
              setError(err instanceof Error ? err.message : "创建失败。");
            } finally {
              setSaving(false);
            }
          }}
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="order-customer">客户名称</FieldLabel>
              <Input id="order-customer" name="customer" maxLength={150} required />
            </Field>
            {lines.map((line, index) => (
              <div className="grid grid-cols-[minmax(0,1fr)_5rem_auto] items-end gap-2" key={line}>
                <Field>
                  <FieldLabel htmlFor={`order-sku-${line}`}>商品 SKU</FieldLabel>
                  <Input id={`order-sku-${line}`} name={`sku-${line}`} required maxLength={40} />
                </Field>
                <Field>
                  <FieldLabel htmlFor={`order-qty-${line}`}>数量</FieldLabel>
                  <Input
                    id={`order-qty-${line}`}
                    name={`quantity-${line}`}
                    type="number"
                    min={1}
                    max={1000000}
                    defaultValue={1}
                    required
                  />
                </Field>
                <Button
                  aria-label={`移除第 ${index + 1} 项`}
                  type="button"
                  size="icon"
                  variant="ghost"
                  disabled={lines.length === 1 || saving}
                  onClick={() => setLines(lines.filter((v) => v !== line))}
                >
                  <X />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              disabled={saving || lines.length >= 100}
              onClick={() => setLines([...lines, Math.max(...lines) + 1])}
            >
              添加商品行
            </Button>
          </FieldGroup>
          {error && <FieldError role="alert">{error}</FieldError>}
          <DialogFooter>
            <Button type="button" variant="outline" disabled={saving} onClick={() => changeOpen(false)}>
              取消
            </Button>
            <Button type="submit" disabled={saving}>
              创建订单
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
