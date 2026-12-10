"use client";

import Link from "next/link";

import { ArrowUpRight, PackageCheck, PackageX, TriangleAlert } from "lucide-react";
import { Label, Pie, PieChart } from "recharts";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import type { StockCounts } from "@/server/catalog-summary";

const chartConfig = {
  "in-stock": {
    label: "库存充足",
    color: "var(--chart-2)",
  },
  "low-stock": {
    label: "库存不足",
    color: "var(--chart-1)",
  },
  "out-of-stock": {
    label: "缺货",
    color: "var(--destructive)",
  },
} satisfies ChartConfig;

export function Inventory({ stock }: { stock: StockCounts }) {
  const total = stock.healthy + stock.low + stock.empty;
  const availablePercent = total ? Math.round((100 * (stock.healthy + stock.low)) / total) : 0;
  const inventorySummary = [
    { icon: PackageCheck, label: "库存充足", value: stock.healthy, fill: "var(--color-in-stock)" },
    { icon: TriangleAlert, label: "库存不足", value: stock.low, fill: "var(--color-low-stock)" },
    { icon: PackageX, label: "缺货", value: stock.empty, fill: "var(--color-out-of-stock)" },
  ];
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-muted-foreground text-sm font-normal">库存</CardTitle>
        <CardDescription className="text-foreground text-xl leading-none tracking-tight tabular-nums">
          {total ? `${availablePercent}% 的上架商品有货` : "暂无上架商品"}
        </CardDescription>
        <CardAction>
          <Button size="icon-sm" variant="ghost" asChild>
            <Link href="/dashboard/products" aria-label="查看商品库存">
              <ArrowUpRight />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ChartContainer config={chartConfig} className="mx-auto h-30 w-full">
          <PieChart>
            <Pie
              cx="50%"
              cy="100%"
              cornerRadius={6}
              data={inventorySummary}
              dataKey="value"
              endAngle={0}
              innerRadius={80}
              outerRadius={110}
              paddingAngle={2}
              startAngle={180}
              stroke="var(--card)"
              strokeWidth={1}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text textAnchor="middle" x={viewBox.cx} y={viewBox.cy}>
                        <tspan
                          className="fill-foreground text-2xl font-medium tabular-nums"
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 22}
                        >
                          {availablePercent}%
                        </tspan>
                        <tspan className="fill-muted-foreground text-xs" x={viewBox.cx} y={(viewBox.cy || 0) + 38}>
                          有货
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
        <Separator />

        <div className="grid grid-cols-3 divide-x">
          {inventorySummary.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-3 text-center">
              <div className="bg-muted grid size-9 place-items-center rounded-full">
                <item.icon className="text-muted-foreground size-4" />
              </div>
              <div>
                <div className="text-muted-foreground text-xs leading-none">{item.label}</div>
                <div className="text-sm font-medium tabular-nums">{item.value.toLocaleString("zh-CN")}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
