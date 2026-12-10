import type { ColumnDef } from "@tanstack/react-table";
import { Subscribe } from "@tanstack/react-table";
import { MoreHorizontal } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DataTableFeatures } from "@/lib/data-table-features";

import type { OrderRow } from "./schema";

function formatOrderDate(date: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(date));
}

function PaymentBadge({ status }: { status: OrderRow["payment"] }) {
  if (status === "Paid") {
    return (
      <Badge
        className="border-green-700/25 text-green-700 dark:border-green-300/25 dark:text-green-300"
        variant="outline"
      >
        <span className="size-1.5 rounded-full bg-current" />
        已付款
      </Badge>
    );
  }

  if (status === "Refunded") {
    return (
      <Badge variant="destructive">
        <span className="size-1.5 rounded-full bg-current" />
        已退款
      </Badge>
    );
  }

  return (
    <Badge
      className="border-yellow-700/25 text-yellow-700 dark:border-yellow-300/25 dark:text-yellow-300"
      variant="outline"
    >
      <span className="size-1.5 rounded-full bg-current" />
      待付款
    </Badge>
  );
}

function FulfillmentBadge({ status }: { status: OrderRow["fulfillment"] }) {
  if (status === "Fulfilled") {
    return (
      <Badge
        className="border-green-700/25 text-green-700 dark:border-green-300/25 dark:text-green-300"
        variant="outline"
      >
        <span className="size-1.5 rounded-full bg-current" />
        已履约
      </Badge>
    );
  }

  if (status === "Returned") {
    return (
      <Badge variant="destructive">
        <span className="size-1.5 rounded-full bg-current" />
        已退货
      </Badge>
    );
  }

  return (
    <Badge variant="destructive">
      <span className="size-1.5 rounded-full bg-current" />
      待履约
    </Badge>
  );
}

export function createOrderColumns(onDetail: (id: string) => void): ColumnDef<DataTableFeatures, OrderRow>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <div className="w-10">
          <Subscribe
            source={table.atoms.rowSelection}
            selector={() =>
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected() && "indeterminate")
            }
          >
            {(checked) => (
              <Checkbox
                aria-label="选择所有订单"
                checked={checked}
                onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
              />
            )}
          </Subscribe>
        </div>
      ),
      cell: ({ row }) => (
        <div className="w-10">
          <Subscribe source={row.table.atoms.rowSelection} selector={(selection) => Boolean(selection?.[row.id])}>
            {(checked) => (
              <Checkbox
                aria-label={`选择订单 ${row.original.id}`}
                checked={checked}
                onCheckedChange={(value) => row.toggleSelected(!!value)}
              />
            )}
          </Subscribe>
        </div>
      ),
      enableHiding: false,
      enableSorting: false,
    },
    {
      accessorKey: "id",
      header: "订单",
      cell: ({ row }) => (
        <div className="flex flex-col gap-0.5">
          <div className="leading-none font-medium">{row.original.id}</div>
          <div className="text-muted-foreground text-xs">{row.original.items.replace(/ items?$/, " 件商品")}</div>
        </div>
      ),
      enableHiding: false,
    },
    {
      accessorKey: "customer",
      header: "客户",
    },
    {
      id: "statusSummary",
      header: "状态",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <PaymentBadge status={row.original.payment} />
          <FulfillmentBadge status={row.original.fulfillment} />
        </div>
      ),
      filterFn: (row, _columnId, value) => {
        if (value === "Needs action") {
          return (
            row.original.payment === "Pending" ||
            row.original.payment === "Refunded" ||
            row.original.fulfillment === "Unfulfilled" ||
            row.original.fulfillment === "Returned"
          );
        }

        if (value === "Unfulfilled") {
          return row.original.fulfillment === "Unfulfilled";
        }

        if (value === "Unpaid") {
          return row.original.payment === "Pending";
        }

        if (value === "Returns") {
          return row.original.payment === "Refunded" || row.original.fulfillment === "Returned";
        }

        return true;
      },
    },
    {
      accessorKey: "total",
      header: () => <div className="w-28">总计</div>,
      cell: ({ row }) => <div className="w-28 tabular-nums">{row.original.total}</div>,
    },
    {
      accessorKey: "date",
      header: () => <div className="w-44">日期</div>,
      cell: ({ row }) => <div className="text-muted-foreground w-44">{formatOrderDate(row.original.date)}</div>,
    },
    {
      id: "actions",
      header: () => <div className="flex w-full justify-end">操作</div>,
      cell: ({ row }) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <div className="flex w-full justify-end">
              <Button aria-label="打开订单操作" size="icon-sm" variant="ghost">
                <MoreHorizontal />
              </Button>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuLabel>订单操作</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem onSelect={() => onDetail(row.original.id.slice(1))}>查看订单</DropdownMenuItem>
              <DropdownMenuItem
                onSelect={async () => {
                  try {
                    await navigator.clipboard.writeText(row.original.id);
                    toast.success("已复制订单编号。");
                  } catch {
                    toast.error("无法复制订单编号。");
                  }
                }}
              >
                复制订单编号
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      enableHiding: false,
      enableSorting: false,
    },
  ];
}
