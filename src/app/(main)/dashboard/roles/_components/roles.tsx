"use client";
import { useState } from "react";

import { type ColumnFiltersState, type PaginationState, useTable } from "@tanstack/react-table";
import { AlertTriangle, ChevronRight, Search } from "lucide-react";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { dataTableFeatures } from "@/lib/data-table-features";
import { displayLabel } from "@/lib/display-labels";

import { rolesColumns } from "./roles-table/columns";
import type { Role } from "./roles-table/data";
import { RolesTable } from "./roles-table/table";

function getRoleTypeFilter(groupFilter: string) {
  if (groupFilter === "System roles") {
    return "System";
  }

  if (groupFilter === "Custom roles") {
    return "Custom";
  }

  return "All";
}

function getRoleGroupFilterValue(typeFilter: string) {
  if (typeFilter === "System") {
    return "System roles";
  }

  if (typeFilter === "Custom") {
    return "Custom roles";
  }

  return undefined;
}

export function Roles({ roles }: { roles: Role[] }) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 12,
  });

  const table = useTable({
    features: dataTableFeatures,
    data: roles,
    columns: rolesColumns,
    defaultColumn: {
      size: 140,
      minSize: 80,
      maxSize: 420,
    },
    state: { columnFilters, pagination },
    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    autoResetPageIndex: false,
    initialState: {
      columnVisibility: { group: false, search: false },
    },
  });

  const search = (table.getColumn("search")?.getFilterValue() as string | undefined) ?? "";
  const groupFilter = (table.getColumn("group")?.getFilterValue() as string | undefined) ?? "";
  const reviewRoles = roles.filter((r) => r.status === "Needs review");
  const permissionSets = Array.from(new Set(roles.flatMap((r) => r.permissionSets))).sort();
  const typeFilter = getRoleTypeFilter(groupFilter);
  const ownerFilter = (table.getColumn("owner")?.getFilterValue() as string | undefined) ?? "All";
  const statusFilter = (table.getColumn("status")?.getFilterValue() as string | undefined) ?? "All";

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl tracking-tight">角色与权限</h1>
          <p className="text-muted-foreground text-sm">查看组织角色、成员人数和权限集。</p>
        </div>
      </div>

      <Tabs className="h-full gap-4" defaultValue="roles">
        <TabsList
          variant="line"
          className="w-full justify-start gap-2 border-b ps-0 *:data-[slot=tabs-trigger]:flex-none"
        >
          <TabsTrigger value="roles">角色</TabsTrigger>
          <TabsTrigger value="permission-sets">权限集</TabsTrigger>
          <TabsTrigger value="access-reviews">访问审查</TabsTrigger>
        </TabsList>

        <TabsContent value="roles">
          <div className="flex flex-col gap-4">
            {reviewRoles.length > 0 && (
              <Alert className="border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-50">
                <AlertTriangle className="size-4" />
                <AlertTitle>需要审查</AlertTitle>
                <AlertDescription>共有 {reviewRoles.length} 个角色待审查。</AlertDescription>
                <AlertAction>
                  <Button
                    size="sm"
                    variant="link"
                    onClick={() => {
                      table.getColumn("status")?.setFilterValue("Needs review");
                      table.setPageIndex(0);
                    }}
                  >
                    查看角色
                    <ChevronRight data-icon="inline-end" />
                  </Button>
                </AlertAction>
              </Alert>
            )}

            <div className="border-border/70 bg-background overflow-hidden rounded-xl border">
              <div className="flex flex-col items-stretch gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <InputGroup className="h-7 w-full rounded-md sm:w-82">
                  <InputGroupAddon>
                    <Search />
                  </InputGroupAddon>
                  <InputGroupInput
                    className="h-7"
                    aria-label="搜索角色"
                    placeholder="搜索角色…"
                    value={search}
                    onChange={(e) => {
                      table.getColumn("search")?.setFilterValue(e.target.value || undefined);
                      table.setPageIndex(0);
                    }}
                  />
                </InputGroup>

                <div className="flex flex-wrap items-center gap-2">
                  <Select
                    value={typeFilter}
                    onValueChange={(v) => {
                      table.getColumn("group")?.setFilterValue(getRoleGroupFilterValue(v));
                      table.setPageIndex(0);
                    }}
                  >
                    <SelectTrigger size="sm">
                      <span className="text-muted-foreground">类型：</span>
                      <SelectValue placeholder="全部" />
                    </SelectTrigger>
                    <SelectContent position="popper" align="start">
                      <SelectGroup>
                        <SelectItem value="All">全部</SelectItem>
                        <SelectItem value="System">系统</SelectItem>
                        <SelectItem value="Custom">自定义</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>

                  <Select
                    value={ownerFilter}
                    onValueChange={(v) => {
                      table.getColumn("owner")?.setFilterValue(v === "All" ? undefined : v);
                      table.setPageIndex(0);
                    }}
                  >
                    <SelectTrigger size="sm">
                      <span className="text-muted-foreground">所有者：</span>
                      <SelectValue placeholder="全部" />
                    </SelectTrigger>
                    <SelectContent position="popper" align="start">
                      <SelectGroup>
                        <SelectItem value="All">全部</SelectItem>
                        {[...new Set(roles.map((r) => r.owner))].map((owner) => (
                          <SelectItem key={owner} value={owner}>
                            {owner === "System" ? "系统" : owner}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>

                  <Select
                    value={statusFilter}
                    onValueChange={(v) => {
                      table.getColumn("status")?.setFilterValue(v === "All" ? undefined : v);
                      table.setPageIndex(0);
                    }}
                  >
                    <SelectTrigger size="sm">
                      <span className="text-muted-foreground">状态：</span>
                      <SelectValue placeholder="全部" />
                    </SelectTrigger>
                    <SelectContent position="popper" align="start">
                      <SelectGroup>
                        <SelectItem value="All">全部</SelectItem>
                        <SelectItem value="Active">活跃</SelectItem>
                        <SelectItem value="Needs review">待审查</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <RolesTable table={table} />
            </div>
          </div>
        </TabsContent>
        <TabsContent value="permission-sets">
          <div className="grid gap-2 rounded-xl border p-4 sm:grid-cols-2">
            {permissionSets.map((set) => (
              <div key={set} className="flex flex-wrap justify-between gap-2 border-b py-2 text-sm">
                <span>{displayLabel(set)}</span>
                <span className="text-muted-foreground">
                  {roles.filter((r) => r.permissionSets.includes(set)).length} 个角色
                </span>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="access-reviews">
          <div className="grid gap-2 rounded-xl border p-4">
            {reviewRoles.length
              ? reviewRoles.map((r) => (
                  <div key={r.role} className="flex flex-wrap justify-between gap-2 border-b py-2 text-sm">
                    <span>{displayLabel(r.role)}</span>
                    <span className="text-muted-foreground">{displayLabel(r.owner)} · 待审查</span>
                  </div>
                ))
              : "暂无待审查的角色。"}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
