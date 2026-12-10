"use client";

import { useState } from "react";

import { XIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest, jsonRequest } from "@/lib/api-client";
import { displayLabel } from "@/lib/display-labels";

import { type Category, categories, type ProductStatus, type StoredProduct, statuses } from "./data";

interface ProductFormProps {
  product: StoredProduct;
  readOnly: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export function ProductForm({ product, readOnly, onClose, onSaved }: ProductFormProps) {
  const [saving, setSaving] = useState(false);
  const [category, setCategory] = useState<Category>(product.category);
  const [status, setStatus] = useState<ProductStatus>(product.status);
  const [error, setError] = useState("");

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open && !saving) onClose();
      }}
    >
      <DialogContent showCloseButton={false} className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{readOnly ? "商品详情" : "编辑商品"}</DialogTitle>
          <DialogDescription>查看商品资料、价格和库存。</DialogDescription>
        </DialogHeader>
        <form
          className="flex flex-col gap-5"
          onSubmit={async (event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const name = String(form.get("name") ?? "").trim();
            const sku = String(form.get("sku") ?? "")
              .trim()
              .toUpperCase();
            const price = Number(form.get("price"));
            const stock = Number(form.get("stock"));
            if (!name || !sku || !Number.isFinite(price) || price < 0 || !Number.isSafeInteger(stock) || stock < 0) {
              setError("请填写商品名称和唯一的 SKU，价格须为非负数，库存须为非负整数。");
              return;
            }
            if (readOnly || saving) return;
            setSaving(true);
            setError("");
            try {
              await apiRequest(
                `/api/products/${encodeURIComponent(product.id)}`,
                jsonRequest("PATCH", {
                  name,
                  sku,
                  price,
                  stock,
                  category,
                  status,
                  description: String(form.get("description") ?? ""),
                  version: product.version,
                }),
              );
              toast.success("商品已保存。");
              onSaved();
            } catch (err) {
              setError(err instanceof Error ? err.message : "保存失败。");
            } finally {
              setSaving(false);
            }
          }}
        >
          <fieldset disabled={readOnly || saving} className="min-w-0">
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="product-name">商品名称</FieldLabel>
                <Input id="product-name" name="name" defaultValue={product.name} required maxLength={100} />
              </Field>
              <Field>
                <FieldLabel htmlFor="product-description">说明</FieldLabel>
                <Textarea
                  id="product-description"
                  name="description"
                  defaultValue={product.description}
                  maxLength={2000}
                />
              </Field>
              {product.images.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {product.images.map((position) => (
                    <a
                      key={position}
                      className="text-primary text-sm underline"
                      href={`/api/products/${encodeURIComponent(product.id)}/images/${position}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      商品图片 {position}
                    </a>
                  ))}
                </div>
              )}
              <Field>
                <FieldLabel htmlFor="product-sku">SKU</FieldLabel>
                <Input
                  id="product-sku"
                  name="sku"
                  defaultValue={product.sku}
                  required
                  maxLength={40}
                  onChange={() => setError("")}
                />
              </Field>
              <FieldGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="product-category">分类</FieldLabel>
                  <Select value={category} onValueChange={(value) => setCategory(value as Category)}>
                    <SelectTrigger id="product-category" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {categories.map((item) => (
                          <SelectItem key={item} value={item}>
                            {displayLabel(item)}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="product-status">状态</FieldLabel>
                  <Select value={status} onValueChange={(value) => setStatus(value as ProductStatus)}>
                    <SelectTrigger id="product-status" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        {statuses.map((item) => (
                          <SelectItem key={item} value={item}>
                            {displayLabel(item)}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
                <Field>
                  <FieldLabel htmlFor="product-price">价格（美元）</FieldLabel>
                  <Input
                    id="product-price"
                    name="price"
                    type="number"
                    min="0"
                    max="1000000"
                    step="0.01"
                    defaultValue={product.price}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="product-stock">库存数量</FieldLabel>
                  <Input
                    id="product-stock"
                    name="stock"
                    type="number"
                    min="0"
                    max="1000000"
                    step="1"
                    defaultValue={product.stock}
                    required
                  />
                </Field>
              </FieldGroup>
            </FieldGroup>
          </fieldset>
          {error && <FieldError role="alert">{error}</FieldError>}
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                {readOnly ? "关闭" : "取消"}
              </Button>
            </DialogClose>
            {!readOnly && (
              <Button type="submit" disabled={saving}>
                {saving ? "正在保存…" : "保存更改"}
              </Button>
            )}
          </DialogFooter>
        </form>
        <DialogClose asChild>
          <Button variant="ghost" size="icon-sm" className="absolute top-2 right-2" aria-label="关闭商品表单">
            <XIcon />
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
