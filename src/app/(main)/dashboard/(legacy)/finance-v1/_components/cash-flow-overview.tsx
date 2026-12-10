"use client";

import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";

const chartData = [
  { month: "Jan", income: 5900, expenses: -4200 },
  { month: "Feb", income: 3800, expenses: -6100 },
  { month: "Mar", income: 5200, expenses: -5600 },
  { month: "Apr", income: 7100, expenses: -3200 },
  { month: "May", income: 4500, expenses: -4400 },
  { month: "Jun", income: 6100, expenses: -3600 },
  { month: "Jul", income: 3300, expenses: -5200 },
  { month: "Aug", income: 4300, expenses: -4000 },
  { month: "Sep", income: 7200, expenses: -5800 },
  { month: "Oct", income: 5600, expenses: -4600 },
  { month: "Nov", income: 3600, expenses: -6400 },
  { month: "Dec", income: 4700, expenses: -3400 },
];

const chartConfig = {
  income: {
    label: "收入",
    color: "var(--chart-1)",
  },
  expenses: {
    label: "支出",
    color: "var(--chart-2)",
  },
} as ChartConfig;

export function CashFlowOverview() {
  const totalIncome = chartData.reduce((acc, item) => acc + item.income, 0);
  const totalExpenses = chartData.reduce((acc, item) => acc + Math.abs(item.expenses), 0);
  return (
    <Card>
      <CardHeader>
        <CardTitle>现金流总览</CardTitle>
        <CardDescription>查看各月收支和净现金流。</CardDescription>
        <CardAction>
          <Select defaultValue="this-year">
            <SelectTrigger size="sm" className="w-37">
              <SelectValue placeholder="选择时间段" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="this-month">本月</SelectItem>
                <SelectItem value="last-6-months">最近 6 个月</SelectItem>
                <SelectItem value="ytd">今年至今</SelectItem>
                <SelectItem value="this-year">今年</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent>
        <Separator />
        <div className="flex items-start justify-between gap-2 py-5 md:items-stretch md:gap-0">
          <div className="flex flex-1 items-center justify-center gap-2">
            <div className="bg-chart-1 flex size-10 shrink-0 items-center justify-center rounded-full">
              <ArrowDownLeft className="stroke-background size-6" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs uppercase">收入</p>
              <p className="font-medium tabular-nums">{formatCurrency(totalIncome, { noDecimals: true })}</p>
            </div>
          </div>
          <Separator orientation="vertical" className="h-auto! self-stretch" />
          <div className="flex flex-1 items-center justify-center gap-2">
            <div className="bg-chart-2 flex size-10 shrink-0 items-center justify-center rounded-full">
              <ArrowUpRight className="stroke-background size-6" />
            </div>
            <div>
              <p className="text-muted-foreground text-xs uppercase">支出</p>
              <p className="font-medium tabular-nums">{formatCurrency(totalExpenses, { noDecimals: true })}</p>
            </div>
          </div>
        </div>
        <Separator />
        <ChartContainer className="max-h-72 w-full" config={chartConfig}>
          <BarChart
            stackOffset="sign"
            margin={{ left: -25, right: 0, top: 25, bottom: 0 }}
            accessibilityLayer
            data={chartData}
          >
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickMargin={8}
              tickFormatter={(value) => {
                const abs = Math.abs(value);
                const formatted = abs >= 1000 ? `${abs / 1000}k` : `${abs}`;
                return value < 0 ? `-${formatted}` : formatted;
              }}
              ticks={[-8000, -4000, 0, 4000, 8000]}
            />
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <ReferenceLine y={0} stroke="var(--border)" />
            <Bar dataKey="income" stackId="a" fill={chartConfig.income.color} radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" stackId="a" fill={chartConfig.expenses.color} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
