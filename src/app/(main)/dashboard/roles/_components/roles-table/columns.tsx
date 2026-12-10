"use client";
import type { ColumnDef } from "@tanstack/react-table";
import { format, parse } from "date-fns";
import { MoreVertical } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DataTableFeatures } from "@/lib/data-table-features";
import { displayLabel } from "@/lib/display-labels";

import type { Role } from "./data";

export const rolesColumns: ColumnDef<DataTableFeatures, Role>[] = [
  {
    id: "group",
    accessorKey: "group",
    filterFn: "equalsString",
    enableHiding: true,
  },
  {
    id: "search",
    accessorFn: (row) =>
      [
        row.role,
        displayLabel(row.role),
        row.owner,
        ...row.permissionSets,
        ...row.permissionSets.map(displayLabel),
      ].join(" "),
    filterFn: "includesString",
    enableHiding: true,
  },
  {
    id: "role",
    accessorKey: "role",
    header: "角色",
    size: 180,
    minSize: 180,
    cell: ({ row }) => <span className="text-sm font-medium">{displayLabel(row.original.role)}</span>,
  },
  {
    id: "accessLevel",
    accessorKey: "accessLevel",
    header: "访问级别",
    size: 120,
    cell: ({ row }) => (
      <Badge className="rounded-sm" variant="outline">
        {displayLabel(row.original.accessLevel)}
      </Badge>
    ),
  },
  {
    id: "users",
    accessorKey: "users",
    header: "用户",
    size: 70,
    cell: ({ row }) => <span className="text-sm">{row.original.users}</span>,
  },
  {
    id: "permissionSets",
    accessorFn: (row) => row.permissionSets.join(" "),
    header: "权限集",
    size: 310,
    cell: ({ row }) => (
      <div className="flex flex-wrap items-center justify-start gap-2">
        {row.original.permissionSets.slice(0, 3).map((set) => (
          <Badge className="rounded-sm" variant="outline" key={set}>
            {displayLabel(set)}
          </Badge>
        ))}
        {row.original.permissionSets.length > 3 ? (
          <span className="text-sm tabular-nums">+{row.original.permissionSets.length - 3}</span>
        ) : null}
      </div>
    ),
  },
  {
    id: "lastReview",
    accessorKey: "lastReview",
    header: "上次审查",
    size: 120,
    cell: ({ row }) => (
      <span className="text-sm">
        {format(parse(row.original.lastReview, "MMM d, yyyy", new Date()), "yyyy年M月d日")}
      </span>
    ),
  },
  {
    id: "owner",
    accessorKey: "owner",
    header: "所有者",
    size: 110,
    filterFn: "equalsString",
    cell: ({ row }) => <span className="text-sm">{displayLabel(row.original.owner)}</span>,
  },
  {
    id: "status",
    accessorKey: "status",
    header: "状态",
    size: 130,
    filterFn: "equalsString",
    cell: ({ row }) => (
      <Badge className="rounded-sm" variant="outline">
        {displayLabel(row.original.status)}
      </Badge>
    ),
  },
  {
    id: "actions",
    header: "",
    size: 70,
    cell: ({ row }) => {
      const isSystemRole = row.original.group === "System roles";
      const needsReview = row.original.status === "Needs review";

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon-sm" aria-label={`「${displayLabel(row.original.role)}」的角色操作`}>
              <MoreVertical />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48" align="end">
            <DropdownMenuGroup>
              {needsReview ? <DropdownMenuItem>审查变更</DropdownMenuItem> : null}
              <DropdownMenuItem>查看详情</DropdownMenuItem>
              <DropdownMenuItem disabled={isSystemRole}>编辑角色</DropdownMenuItem>
              <DropdownMenuItem disabled={isSystemRole}>复制角色</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>审查权限</DropdownMenuItem>
              <DropdownMenuItem>管理成员</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem disabled={isSystemRole} variant="destructive">
                归档角色
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
    enableColumnFilter: false,
  },
];
