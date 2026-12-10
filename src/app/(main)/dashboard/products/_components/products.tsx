"use client";

import { useCallback, useMemo, useState } from "react";

import { useTable } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { dataTableFeatures } from "@/lib/data-table-features";
import { displayLabel } from "@/lib/display-labels";

import { categories, products as initialProducts, type Product, statuses } from "./data";
import { ProductForm } from "./product-form";
import { createProductsColumns } from "./products-columns";
import { ProductsTable } from "./products-table";

export function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [editor, setEditor] = useState<Product | null>(null);

  const editProduct = useCallback((product: Product) => setEditor(product), []);
  const duplicateProduct = useCallback((product: Product) => {
    const id = crypto.randomUUID();
    setProducts((current) => [
      {
        ...product,
        id,
        name: `${product.name}（副本）`,
        sku: `COPY-${id.replaceAll("-", "")}`,
        status: "Draft",
        sold: 0,
      },
      ...current,
    ]);
    toast.success("商品已复制为草稿。");
  }, []);
  const columns = useMemo(() => createProductsColumns(editProduct, duplicateProduct), [editProduct, duplicateProduct]);

  const table = useTable({
    features: dataTableFeatures,
    data: products,
    columns,
    initialState: {
      columnVisibility: { search: false },
      pagination: { pageIndex: 0, pageSize: 10 },
    },
    getRowId: (row) => row.id,
    autoResetPageIndex: false,
    enableRowSelection: true,
    enableSorting: false,
  });

  const search = (table.getColumn("search")?.getFilterValue() as string | undefined) ?? "";
  const status = (table.getColumn("status")?.getFilterValue() as string | undefined) ?? "All";
  const category = (table.getColumn("category")?.getFilterValue() as string | undefined) ?? "All";

  function filterColumn(id: string, value: string) {
    table.getColumn(id)?.setFilterValue(!value || (id !== "search" && value === "All") ? undefined : value);
    table.setPageIndex(0);
  }

  function resetFilters() {
    table.resetColumnFilters();
    table.setPageIndex(0);
  }

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-4">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 px-4 md:px-6">
        <InputGroup className="h-7 w-full rounded-[min(var(--radius-md),10px)] sm:w-64">
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
          <InputGroupInput
            className="h-7"
            type="text"
            aria-label="搜索商品"
            placeholder="搜索商品…"
            value={search}
            onChange={(event) => filterColumn("search", event.target.value)}
          />
        </InputGroup>
        <div className="flex flex-wrap items-center gap-2">
          {(search || status !== "All" || category !== "All") && (
            <Button variant="ghost" size="sm" onClick={resetFilters}>
              清除筛选
            </Button>
          )}
          <Select value={status} onValueChange={(value) => filterColumn("status", value)}>
            <SelectTrigger size="sm" aria-label="筛选商品状态" className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectGroup>
                <SelectItem value="All">全部状态</SelectItem>
                {statuses.map((item) => (
                  <SelectItem key={item} value={item}>
                    {displayLabel(item)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select value={category} onValueChange={(value) => filterColumn("category", value)}>
            <SelectTrigger size="sm" aria-label="筛选商品分类" className="w-44">
              <SelectValue />
            </SelectTrigger>
            <SelectContent align="end">
              <SelectGroup>
                <SelectItem value="All">全部分类</SelectItem>
                {categories.map((item) => (
                  <SelectItem key={item} value={item}>
                    {displayLabel(item)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <ProductsTable table={table} onReset={resetFilters} />

      {editor && (
        <ProductForm
          product={editor}
          products={products}
          onClose={() => setEditor(null)}
          onSave={(product) => {
            setProducts((current) => current.map((p) => (p.id === product.id ? product : p)));
            setEditor(null);
            resetFilters();
            toast.success("商品已保存到本次演示会话。");
          }}
        />
      )}
    </div>
  );
}
