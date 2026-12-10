"use client";

import * as React from "react";

import { type ColumnDef, type SortingState, useTable } from "@tanstack/react-table";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { type DataTableFeatures, dataTableFeatures } from "@/lib/data-table-features";
import { displayLabel } from "@/lib/display-labels";
import { formatCurrency } from "@/lib/utils";

type LedgerPriority = "Escalate" | "Coach" | "Reforecast" | null;

type LedgerRow = {
  id: number;
  account: string;
  dealId: string;
  stage: string;
  blocker: string;
  owner: string;
  idleDays: number;
  closeVariance: string;
  priority: LedgerPriority;
  nextAction: string;
  riskScore: number;
};

const LEDGER_ROWS: LedgerRow[] = [
  {
    id: 1,
    account: "Oscorp Labs",
    dealId: "OPP-489",
    stage: "Legal",
    blocker: "预计成交日期已过 35 天",
    owner: "Leila Zhang",
    idleDays: 36,
    closeVariance: "35d overdue",
    priority: "Escalate",
    nextAction: "参加下次客户电话会议，重新商定成交计划。",
    riskScore: 81,
  },
  {
    id: 2,
    account: "Hooli AI",
    dealId: "OPP-475",
    stage: "Qualification",
    blocker: "预计成交日期已过 28 天",
    owner: "Omar Ali",
    idleDays: 33,
    closeVariance: "28d overdue",
    priority: "Coach",
    nextAction: "复盘商机策略，解决阻碍阶段推进的问题。",
    riskScore: 76,
  },
  {
    id: 3,
    account: "Globex Systems",
    dealId: "OPP-447",
    stage: "Qualification",
    blocker: "预计成交日期已过 37 天",
    owner: "Sofia Bautista",
    idleDays: 34,
    closeVariance: "37d overdue",
    priority: "Coach",
    nextAction: "复盘商机策略，解决阻碍阶段推进的问题。",
    riskScore: 75,
  },
  {
    id: 4,
    account: "Umbrella Corp",
    dealId: "OPP-459",
    stage: "Legal",
    blocker: "预计成交日期已过 24 天",
    owner: "Leila Zhang",
    idleDays: 29,
    closeVariance: "24d overdue",
    priority: "Coach",
    nextAction: "复盘商机策略，解决阻碍阶段推进的问题。",
    riskScore: 72,
  },
  {
    id: 5,
    account: "Acme Industries",
    dealId: "OPP-421",
    stage: "Negotiation",
    blocker: "预计成交日期已过 32 天",
    owner: "Leila Zhang",
    idleDays: 31,
    closeVariance: "32d overdue",
    priority: "Coach",
    nextAction: "复盘商机策略，解决阻碍阶段推进的问题。",
    riskScore: 69,
  },
  {
    id: 6,
    account: "Wayne Devices",
    dealId: "OPP-471",
    stage: "Proposal",
    blocker: "预计成交日期已过 22 天",
    owner: "Sofia Bautista",
    idleDays: 32,
    closeVariance: "22d overdue",
    priority: "Reforecast",
    nextAction: "调整预测分类和预计成交日期。",
    riskScore: 56,
  },
  {
    id: 7,
    account: "Aperture Health",
    dealId: "OPP-497",
    stage: "Proposal",
    blocker: "预计成交日期已过 20 天",
    owner: "Omar Ali",
    idleDays: 30,
    closeVariance: "20d overdue",
    priority: "Reforecast",
    nextAction: "调整预测分类和预计成交日期。",
    riskScore: 50,
  },
  {
    id: 8,
    account: "Northwind Labs",
    dealId: "OPP-438",
    stage: "Proposal",
    blocker: "预计成交日期已过 14 天",
    owner: "Julian Singh",
    idleDays: 23,
    closeVariance: "14d overdue",
    priority: null,
    nextAction: "当前无需干预。",
    riskScore: 42,
  },
  {
    id: 9,
    account: "Stark Logistics",
    dealId: "OPP-463",
    stage: "Negotiation",
    blocker: "预计成交日期已过 10 天",
    owner: "Julian Singh",
    idleDays: 21,
    closeVariance: "10d overdue",
    priority: null,
    nextAction: "当前无需干预。",
    riskScore: 39,
  },
  {
    id: 10,
    account: "Soylent Foods",
    dealId: "OPP-482",
    stage: "Negotiation",
    blocker: "预计成交日期已过 5 天",
    owner: "Julian Singh",
    idleDays: 24,
    closeVariance: "5d overdue",
    priority: null,
    nextAction: "当前无需干预。",
    riskScore: 31,
  },
];

const priorityTone: Record<Exclude<LedgerPriority, null>, string> = {
  Escalate: "border-destructive/35 bg-destructive/10 text-destructive",
  Coach: "border-primary/35 bg-primary/10 text-primary",
  Reforecast: "border-amber-500/35 bg-amber-500/10 text-amber-700",
};

const ledgerColumns: ColumnDef<DataTableFeatures, LedgerRow>[] = [
  {
    accessorKey: "account",
    header: "账号",
    cell: ({ row }) => (
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium">{row.original.account}</p>
        <p className="text-muted-foreground text-xs">
          {row.original.dealId} · {displayLabel(row.original.stage)}
        </p>
      </div>
    ),
  },
  {
    accessorKey: "blocker",
    header: "阻塞事项",
    cell: ({ row }) => <div className="max-w-44 text-xs whitespace-normal">{row.original.blocker}</div>,
  },
  {
    accessorKey: "owner",
    header: "所有者",
    cell: ({ row }) => <span className="text-xs">{row.original.owner}</span>,
  },
  {
    accessorKey: "idleDays",
    header: "停滞天数",
    cell: ({ row }) => <span className="text-xs tabular-nums">{row.original.idleDays}天</span>,
  },
  {
    accessorKey: "closeVariance",
    header: "成交预测偏差",
    cell: ({ row }) => <span className="text-xs tabular-nums">{row.original.closeVariance}</span>,
  },
  {
    accessorKey: "nextAction",
    header: "下一步",
    cell: ({ row }) => (
      <div className="flex max-w-64 flex-col gap-1 whitespace-normal">
        {row.original.priority ? (
          <Badge variant="outline" className={cn("text-[10px] uppercase", priorityTone[row.original.priority])}>
            {displayLabel(row.original.priority)}
          </Badge>
        ) : null}
        <p className="text-xs">{row.original.nextAction}</p>
      </div>
    ),
  },
  {
    accessorKey: "riskScore",
    header: ({ column }) => (
      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          className="-mr-2 h-8 px-2 text-xs"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          风险分级
        </Button>
      </div>
    ),
    cell: ({ row }) => (
      <div className="flex justify-end">
        <Badge
          variant="outline"
          className={cn(
            "min-w-12 justify-center font-medium tabular-nums",
            row.original.riskScore >= 80 && "border-destructive/35 bg-destructive/10 text-destructive",
            row.original.riskScore >= 65 &&
              row.original.riskScore < 80 &&
              "border-amber-500/35 bg-amber-500/10 text-amber-700",
          )}
        >
          {row.original.riskScore}
        </Badge>
      </div>
    ),
  },
];

export function ActionsRiskLedger() {
  const [sorting, setSorting] = React.useState<SortingState>([{ id: "riskScore", desc: true }]);

  const table = useTable({
    features: dataTableFeatures,
    data: LEDGER_ROWS,
    columns: ledgerColumns,
    getRowId: (row) => String(row.id),
    state: { sorting },
    onSortingChange: setSorting,
  });

  return (
    <Card className="min-w-0 shadow-xs">
      <CardHeader>
        <CardTitle>营收风险台账</CardTitle>
        <CardDescription>查看高压力账户的阻塞事项、后续行动及负责人。</CardDescription>
        <CardAction>
          <Badge variant="outline" className="font-medium tabular-nums">
            {LEDGER_ROWS.length} 账户
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="bg-muted/20 grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-3 rounded-lg border p-3 text-sm">
          <LedgerStat label="关键风险账户" value="1" detail="本期风险评分达到 80 分" />
          <LedgerStat label="待升级事项" value="1" detail="未来 7 天" />
          <LedgerStat label="无活动天数中位数" value="31 天" detail="当前筛选时段" />
          <LedgerStat
            label="逾期营收"
            value={formatCurrency(1084000, { noDecimals: true })}
            detail="已超过预计成交日期"
          />
        </div>

        <div className="min-w-0 overflow-hidden rounded-lg border">
          <Table>
            <TableHeader className="bg-muted/30">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead key={header.id}>
                      {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}

function LedgerStat({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className="text-base font-semibold tabular-nums">{value}</p>
      <p className="text-muted-foreground text-xs">{detail}</p>
    </div>
  );
}
