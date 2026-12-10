"use client";

import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { PackagePlus, X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/api-client";
import { displayLabel } from "@/lib/display-labels";

import { categories, statuses } from "./data";
import { maxProductImageSize, ProductImagesField, productImageTypes } from "./product-images-field";

const productSchema = z.object({
  name: z.string().trim().min(1, "请输入商品名称。").max(100, "最多填写 100 个字符。"),
  description: z.string().trim().min(1, "请输入商品说明。").max(2000, "最多填写 2,000 个字符。"),
  images: z
    .array(z.custom<File>((value) => typeof File !== "undefined" && value instanceof File))
    .max(5, "最多选择 5 张图片。")
    .refine((files) => files.every((file) => productImageTypes.includes(file.type)), "请选择 JPG、PNG 或 WebP 图片。")
    .refine(
      (files) => files.every((file) => file.size > 0 && file.size <= maxProductImageSize),
      "每张图片须为非空文件，且不大于 5 MB。",
    ),
  sku: z
    .string()
    .trim()
    .min(1, "请输入 SKU。")
    .max(40, "SKU 最多填写 40 个字符。")
    .regex(/^[A-Za-z0-9_-]+$/, "SKU 只能包含英文字母、数字、连字符或下划线。"),
  category: z.enum(categories),
  status: z.enum(statuses),
  price: z
    .string()
    .min(1, "请输入价格。")
    .regex(/^\d+(\.\d{1,2})?$/, "价格须为非负数，最多保留两位小数。")
    .refine((value) => Number(value) <= 1_000_000, "价格不能超过 1,000,000 美元。"),
  stock: z
    .string()
    .min(1, "请输入库存数量。")
    .regex(/^\d+$/, "库存须为非负整数。")
    .refine((value) => Number(value) <= 1_000_000, "库存不能超过 1,000,000 件。"),
});

type ProductFormValues = z.infer<typeof productSchema>;

export function AddProductDrawer({ onCreated }: { onCreated: () => void }) {
  const [open, setOpen] = useState(false);
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    mode: "onBlur",
    defaultValues: {
      name: "",
      description: "",
      images: [],
      sku: "",
      category: "Clothing",
      status: "Draft",
      price: "",
      stock: "0",
    },
  });
  const { errors } = form.formState;

  return (
    <Drawer
      direction="right"
      open={open}
      onOpenChange={(open) => {
        if (form.formState.isSubmitting) return;
        setOpen(open);
        if (!open) form.reset();
      }}
    >
      <DrawerTrigger asChild>
        <Button size="sm">
          <PackagePlus data-icon="inline-start" />
          添加商品
        </Button>
      </DrawerTrigger>
      <DrawerContent className="data-[vaul-drawer-direction=right]:w-full data-[vaul-drawer-direction=right]:sm:max-w-lg">
        <DrawerHeader className="shrink-0 border-b">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <DrawerTitle>添加商品</DrawerTitle>
              <DrawerDescription>填写商品详情、价格和库存。</DrawerDescription>
            </div>
            <DrawerClose asChild>
              <Button variant="ghost" size="icon-sm" aria-label="关闭添加商品">
                <X />
              </Button>
            </DrawerClose>
          </div>
        </DrawerHeader>
        <form
          className="flex min-h-0 flex-1 flex-col"
          noValidate
          onSubmit={form.handleSubmit(async ({ images, ...values }) => {
            const body = new FormData();
            for (const [key, value] of Object.entries(values)) body.append(key, value);
            for (const file of images) body.append("images", file);
            try {
              await apiRequest("/api/products", { method: "POST", body });
              form.reset();
              setOpen(false);
              onCreated();
              toast.success("商品已保存。");
            } catch (err) {
              form.setError("root", { message: err instanceof Error ? err.message : "商品保存失败。" });
            }
          })}
        >
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <FieldGroup>
              <Field data-invalid={!!errors.name}>
                <FieldLabel htmlFor="add-product-name">商品名称</FieldLabel>
                <Input
                  id="add-product-name"
                  placeholder="例如：有机棉圆领 T 恤"
                  autoComplete="off"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "add-product-name-error" : undefined}
                  {...form.register("name")}
                />
                {errors.name && <FieldError id="add-product-name-error">{errors.name.message}</FieldError>}
              </Field>
              <Field data-invalid={!!errors.description}>
                <FieldLabel htmlFor="add-product-description">说明</FieldLabel>
                <Textarea
                  id="add-product-description"
                  rows={4}
                  className="max-h-48 min-h-24"
                  placeholder="描述商品、材质及其主要特点。"
                  aria-invalid={!!errors.description}
                  aria-describedby={errors.description ? "add-product-description-error" : undefined}
                  {...form.register("description")}
                />
                {errors.description && (
                  <FieldError id="add-product-description-error">{errors.description.message}</FieldError>
                )}
              </Field>
              <Controller
                name="images"
                control={form.control}
                defaultValue={[]}
                render={({ field, fieldState }) => (
                  <ProductImagesField
                    files={field.value}
                    inputRef={field.ref}
                    onBlur={field.onBlur}
                    error={fieldState.error?.message}
                    onChange={(files) => {
                      form.setValue("images", files, { shouldValidate: true, shouldDirty: true, shouldTouch: true });
                    }}
                  />
                )}
              />
              <Field data-invalid={!!errors.sku}>
                <FieldLabel htmlFor="add-product-sku">SKU</FieldLabel>
                <Input
                  id="add-product-sku"
                  placeholder="例如：CL-TEE-105"
                  autoComplete="off"
                  aria-invalid={!!errors.sku}
                  aria-describedby={errors.sku ? "add-product-sku-error" : undefined}
                  {...form.register("sku")}
                />
                {errors.sku && <FieldError id="add-product-sku-error">{errors.sku.message}</FieldError>}
              </Field>
              <FieldGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Controller
                  name="category"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="add-product-category">分类</FieldLabel>
                      <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger
                          id="add-product-category"
                          ref={field.ref}
                          onBlur={field.onBlur}
                          className="w-full"
                          aria-invalid={fieldState.invalid}
                          aria-describedby={fieldState.error ? "add-product-category-error" : undefined}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>
                                {displayLabel(category)}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {fieldState.error && (
                        <FieldError id="add-product-category-error">{fieldState.error.message}</FieldError>
                      )}
                    </Field>
                  )}
                />
                <Controller
                  name="status"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="add-product-status">状态</FieldLabel>
                      <Select name={field.name} value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger
                          id="add-product-status"
                          ref={field.ref}
                          onBlur={field.onBlur}
                          className="w-full"
                          aria-invalid={fieldState.invalid}
                          aria-describedby={fieldState.error ? "add-product-status-error" : undefined}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectGroup>
                            {statuses.map((status) => (
                              <SelectItem key={status} value={status}>
                                {displayLabel(status)}
                              </SelectItem>
                            ))}
                          </SelectGroup>
                        </SelectContent>
                      </Select>
                      {fieldState.error && (
                        <FieldError id="add-product-status-error">{fieldState.error.message}</FieldError>
                      )}
                    </Field>
                  )}
                />
                <Field data-invalid={!!errors.price}>
                  <FieldLabel htmlFor="add-product-price">价格（美元）</FieldLabel>
                  <Input
                    id="add-product-price"
                    type="number"
                    min="0"
                    max="1000000"
                    step="0.01"
                    placeholder="0.00"
                    aria-invalid={!!errors.price}
                    aria-describedby={errors.price ? "add-product-price-error" : undefined}
                    {...form.register("price")}
                  />
                  {errors.price && <FieldError id="add-product-price-error">{errors.price.message}</FieldError>}
                </Field>
                <Field data-invalid={!!errors.stock}>
                  <FieldLabel htmlFor="add-product-stock">库存数量</FieldLabel>
                  <Input
                    id="add-product-stock"
                    type="number"
                    min="0"
                    max="1000000"
                    step="1"
                    aria-invalid={!!errors.stock}
                    aria-describedby={errors.stock ? "add-product-stock-error" : undefined}
                    {...form.register("stock")}
                  />
                  {errors.stock && <FieldError id="add-product-stock-error">{errors.stock.message}</FieldError>}
                </Field>
              </FieldGroup>
              {errors.root && <FieldError role="alert">{errors.root.message}</FieldError>}
            </FieldGroup>
          </div>
          <DrawerFooter className="shrink-0 border-t sm:flex-row sm:justify-end">
            <DrawerClose asChild>
              <Button type="button" variant="outline">
                取消
              </Button>
            </DrawerClose>
            <Button disabled={form.formState.isSubmitting} type="submit">
              {form.formState.isSubmitting ? "正在保存…" : "保存商品"}
            </Button>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
