"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { type PaginationState, useTable } from "@tanstack/react-table";
import { Search } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { apiRequest } from "@/lib/api-client";
import { dataTableFeatures } from "@/lib/data-table-features";
import { displayLabel } from "@/lib/display-labels";

import { AddProductDrawer } from "./add-product-drawer";
import { categories, type ProductPage, type StoredProduct, statuses } from "./data";
import { ProductForm } from "./product-form";
import { createProductsColumns } from "./products-columns";
import { ProductsTable } from "./products-table";

const defaultFilters = { search: "", status: "All", category: "All" };
export function Products({ canManage }: { canManage: boolean }) {
  const [filters, setFilters] = useState(defaultFilters);
  const { search, status, category } = filters;
  const [pagination, setPagination] = useState<PaginationState>({ pageIndex: 0, pageSize: 10 });
  const [result, setResult] = useState<Pick<ProductPage, "items" | "total">>({ items: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editor, setEditor] = useState<StoredProduct | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    const params = new URLSearchParams({
      page: String(pagination.pageIndex + 1),
      pageSize: String(pagination.pageSize),
    });
    if (search) params.set("search", search);
    if (status !== "All") params.set("status", status);
    if (category !== "All") params.set("category", category);
    const timer = window.setTimeout(
      async () => {
        try {
          const page = await apiRequest<ProductPage>(`/api/products?${params}`, { signal: controller.signal });
          if (!controller.signal.aborted) setResult(page);
        } catch (err) {
          if (!controller.signal.aborted) {
            setResult({ items: [], total: 0 });
            setError(err instanceof Error ? err.message : "商品加载失败。");
          }
        } finally {
          if (!controller.signal.aborted) setLoading(false);
        }
      },
      search ? 180 : 0,
    );
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [search, status, category, pagination]);

  const resetFilters = useCallback(() => {
    setFilters(defaultFilters);
    setPagination((p) => ({ ...p, pageIndex: 0 }));
  }, []);
  function changeFilter(key: keyof typeof filters, value: string) {
    setFilters((f) => ({ ...f, [key]: value }));
    setPagination((p) => ({ ...p, pageIndex: 0 }));
  }
  const duplicateProduct = useCallback(
    async (product: StoredProduct) => {
      try {
        await apiRequest(`/api/products/${encodeURIComponent(product.id)}/duplicate`, { method: "POST" });
        resetFilters();
        toast.success("已复制为草稿。");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "复制失败。");
      }
    },
    [resetFilters],
  );
  const columns = useMemo(() => createProductsColumns(setEditor, duplicateProduct), [duplicateProduct]);
  const table = useTable({
    features: dataTableFeatures,
    data: result.items,
    columns,
    initialState: { columnVisibility: { search: false, actions: canManage } },
    state: { pagination },
    rowCount: result.total,
    manualPagination: true,
    manualFiltering: true,
    getRowId: (row) => row.id,
    onPaginationChange: setPagination,
    enableRowSelection: true,
    enableSorting: false,
    autoResetPageIndex: false,
  });
  return (
    <div data-content-padding="false">
      <div className="flex h-[calc(100dvh-var(--dashboard-header-height))] min-h-0 min-w-0 flex-col gap-4 md:gap-6">
        <div className="flex shrink-0 flex-wrap items-end justify-between gap-4 px-4 pt-4 md:px-6 md:pt-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-3xl leading-none font-normal tracking-tight">商品</h1>
            <p className="text-muted-foreground text-sm">
              {canManage ? "管理商品目录、库存、定价和上架状态。" : "浏览商品目录、库存和定价。当前账号具有查看权限。"}
            </p>
          </div>
          {canManage && <AddProductDrawer onCreated={resetFilters} />}
        </div>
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
              onChange={(event) => changeFilter("search", event.target.value)}
            />
          </InputGroup>
          <div className="flex flex-wrap items-center gap-2">
            {(search || status !== "All" || category !== "All") && (
              <Button variant="ghost" size="sm" onClick={resetFilters}>
                清除筛选
              </Button>
            )}
            <Select value={status} onValueChange={(value) => changeFilter("status", value)}>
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
            <Select value={category} onValueChange={(value) => changeFilter("category", value)}>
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
        {error ? (
          <div role="alert" className="flex items-center gap-3 px-4 md:px-6">
            {error}
            <Button variant="outline" size="sm" onClick={() => setPagination((p) => ({ ...p }))}>
              重试
            </Button>
          </div>
        ) : (
          <ProductsTable table={table} onReset={resetFilters} loading={loading} />
        )}
        {editor && (
          <ProductForm
            product={editor}
            readOnly={!canManage}
            onClose={() => {
              setEditor(null);
              setPagination((p) => ({ ...p }));
            }}
            onSaved={() => {
              setEditor(null);
              resetFilters();
            }}
          />
        )}
      </div>
    </div>
  );
}
