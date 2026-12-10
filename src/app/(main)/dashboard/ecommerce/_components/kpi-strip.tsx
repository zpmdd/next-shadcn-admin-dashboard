"use client";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import type { Metrics } from "@/server/orders";

const chartConfig = { revenue: { label: "已付款金额（美元）", color: "var(--foreground)" } } satisfies ChartConfig;
const money = new Intl.NumberFormat("zh-CN", { style: "currency", currency: "USD" });
export function KpiStrip({ metrics }: { metrics: Metrics }) {
  const cards = [
    { name: "已付款金额", value: money.format(metrics.revenue), detail: `${metrics.paidOrders} 笔已付款订单` },
    { name: "订单总量", value: metrics.orders, detail: "按下单日期统计" },
    { name: "商品件数", value: metrics.units, detail: "所选订单的商品数量合计" },
    { name: "待付款订单", value: metrics.pending, detail: `另有 ${metrics.refunds} 笔已退款订单` },
  ];
  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:col-span-12 xl:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.name}>
            <CardHeader>
              <CardTitle>{card.name}</CardTitle>
              <CardDescription>{card.detail}</CardDescription>
            </CardHeader>
            <CardContent className="text-3xl tracking-tight tabular-nums">
              {card.value.toLocaleString("zh-CN")}
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="xl:col-span-12">
        <CardHeader>
          <CardTitle>每日已付款金额</CardTitle>
          <CardDescription>按北京时间归入下单日期，单位为美元。</CardDescription>
        </CardHeader>
        <CardContent>
          {metrics.daily.length ? (
            <ChartContainer config={chartConfig} className="h-60 w-full">
              <LineChart data={metrics.daily} margin={{ left: 4, right: 18, top: 12, bottom: 4 }} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="day" tickMargin={8} minTickGap={32} />
                <YAxis width={68} tickFormatter={(v) => `$${v}`} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line
                  type="linear"
                  dataKey="revenue"
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  isAnimationActive={false}
                  dot={metrics.daily.length <= 31 ? { r: 3 } : false}
                />
              </LineChart>
            </ChartContainer>
          ) : (
            <p className="text-muted-foreground py-8 text-center">所选时段暂无订单。</p>
          )}
        </CardContent>
      </Card>
    </>
  );
}
