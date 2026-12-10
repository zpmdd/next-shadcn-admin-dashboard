"use client";

import { addDays, differenceInCalendarDays, format, parseISO, startOfYear, subDays, subMonths } from "date-fns";
import { Ellipsis } from "lucide-react";
import { CartesianGrid, ComposedChart, Line, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

import type { AnalyticsPeriod } from "./analytics-period";

const qualitySeries = [
  { date: "2026-04-01T00:00:00.000Z", actualQuality: 0.4, baselineQuality: -1.2 },
  { date: "2026-04-01T08:00:00.000Z", actualQuality: 0.1, baselineQuality: -0.9 },
  { date: "2026-04-01T16:00:00.000Z", actualQuality: 0.8, baselineQuality: -1.4 },
  { date: "2026-04-02T00:00:00.000Z", actualQuality: 1.5, baselineQuality: -1.1 },
  { date: "2026-04-02T08:00:00.000Z", actualQuality: 2.4, baselineQuality: -0.7 },
  { date: "2026-04-02T16:00:00.000Z", actualQuality: 2.6, baselineQuality: -0.2 },
  { date: "2026-04-03T00:00:00.000Z", actualQuality: 2.3, baselineQuality: -0.5 },
  { date: "2026-04-03T08:00:00.000Z", actualQuality: 3.1, baselineQuality: 0.3 },
  { date: "2026-04-03T16:00:00.000Z", actualQuality: 2.8, baselineQuality: -0.1 },
  { date: "2026-04-04T00:00:00.000Z", actualQuality: 3.6, baselineQuality: 0.8 },
  { date: "2026-04-04T08:00:00.000Z", actualQuality: 2.9, baselineQuality: 0.2 },
  { date: "2026-04-04T16:00:00.000Z", actualQuality: 1.2, baselineQuality: 1 },
  { date: "2026-04-05T00:00:00.000Z", actualQuality: -0.4, baselineQuality: 1.6 },
  { date: "2026-04-05T08:00:00.000Z", actualQuality: -1.1, baselineQuality: 0.8 },
  { date: "2026-04-05T16:00:00.000Z", actualQuality: -0.2, baselineQuality: 0.4 },
  { date: "2026-04-06T00:00:00.000Z", actualQuality: -1.5, baselineQuality: 1.3 },
  { date: "2026-04-06T08:00:00.000Z", actualQuality: -2.2, baselineQuality: 2.2 },
  { date: "2026-04-06T16:00:00.000Z", actualQuality: -1.4, baselineQuality: 2.9 },
  { date: "2026-04-07T00:00:00.000Z", actualQuality: -2.8, baselineQuality: 1.1 },
  { date: "2026-04-07T08:00:00.000Z", actualQuality: -1.8, baselineQuality: 0.3 },
  { date: "2026-04-07T16:00:00.000Z", actualQuality: -4.7, baselineQuality: 1.8 },
  { date: "2026-04-08T00:00:00.000Z", actualQuality: -2.8, baselineQuality: 1.4 },
  { date: "2026-04-08T08:00:00.000Z", actualQuality: -0.9, baselineQuality: 2.3 },
  { date: "2026-04-08T16:00:00.000Z", actualQuality: 0.6, baselineQuality: 1.7 },
  { date: "2026-04-09T00:00:00.000Z", actualQuality: 1.3, baselineQuality: 2.6 },
  { date: "2026-04-09T08:00:00.000Z", actualQuality: -0.4, baselineQuality: 2.2 },
  { date: "2026-04-09T16:00:00.000Z", actualQuality: -1.5, baselineQuality: 3.2 },
  { date: "2026-04-10T00:00:00.000Z", actualQuality: 4.1, baselineQuality: 5.8 },
  { date: "2026-04-10T08:00:00.000Z", actualQuality: 3.4, baselineQuality: 4.7 },
  { date: "2026-04-10T16:00:00.000Z", actualQuality: 2.7, baselineQuality: 3.6 },
  { date: "2026-04-11T00:00:00.000Z", actualQuality: 3.5, baselineQuality: 4.2 },
  { date: "2026-04-11T08:00:00.000Z", actualQuality: 2.6, baselineQuality: 2.9 },
  { date: "2026-04-11T16:00:00.000Z", actualQuality: 3.2, baselineQuality: 3.7 },
  { date: "2026-04-12T00:00:00.000Z", actualQuality: 2.4, baselineQuality: 2.8 },
  { date: "2026-04-12T08:00:00.000Z", actualQuality: 3, baselineQuality: 3.4 },
  { date: "2026-04-12T16:00:00.000Z", actualQuality: -2, baselineQuality: 2.6 },
  { date: "2026-04-13T00:00:00.000Z", actualQuality: -1.2, baselineQuality: 4 },
  { date: "2026-04-13T08:00:00.000Z", actualQuality: 0.4, baselineQuality: 2.7 },
  { date: "2026-04-13T16:00:00.000Z", actualQuality: 1.8, baselineQuality: 3.6 },
  { date: "2026-04-14T00:00:00.000Z", actualQuality: 1.2, baselineQuality: 4.1 },
  { date: "2026-04-14T08:00:00.000Z", actualQuality: 2.8, baselineQuality: 2.5 },
  { date: "2026-04-14T16:00:00.000Z", actualQuality: 2.2, baselineQuality: 1.4 },
  { date: "2026-04-15T00:00:00.000Z", actualQuality: 3, baselineQuality: -0.4 },
  { date: "2026-04-15T08:00:00.000Z", actualQuality: 2.5, baselineQuality: -1.4 },
  { date: "2026-04-15T16:00:00.000Z", actualQuality: 4.3, baselineQuality: -0.8 },
  { date: "2026-04-16T00:00:00.000Z", actualQuality: 3.7, baselineQuality: -0.3 },
  { date: "2026-04-16T08:00:00.000Z", actualQuality: 2.9, baselineQuality: -1.2 },
  { date: "2026-04-16T16:00:00.000Z", actualQuality: 2.1, baselineQuality: -0.6 },
  { date: "2026-04-17T00:00:00.000Z", actualQuality: 1.6, baselineQuality: 0.1 },
  { date: "2026-04-17T08:00:00.000Z", actualQuality: 3, baselineQuality: 0.9 },
  { date: "2026-04-17T16:00:00.000Z", actualQuality: 3.4, baselineQuality: 1.4 },
  { date: "2026-04-18T00:00:00.000Z", actualQuality: 2.8, baselineQuality: 1.9 },
  { date: "2026-04-18T08:00:00.000Z", actualQuality: 4, baselineQuality: 2.6 },
  { date: "2026-04-18T16:00:00.000Z", actualQuality: 4.8, baselineQuality: 3.4 },
  { date: "2026-04-19T00:00:00.000Z", actualQuality: 5.2, baselineQuality: 4 },
  { date: "2026-04-19T08:00:00.000Z", actualQuality: 4.4, baselineQuality: 3.6 },
  { date: "2026-04-19T16:00:00.000Z", actualQuality: 4.8, baselineQuality: 4.7 },
  { date: "2026-04-20T00:00:00.000Z", actualQuality: 5.7, baselineQuality: 5.3 },
  { date: "2026-04-20T08:00:00.000Z", actualQuality: 4.6, baselineQuality: 4.8 },
  { date: "2026-04-20T16:00:00.000Z", actualQuality: 4.3, baselineQuality: 4.5 },
  { date: "2026-04-21T00:00:00.000Z", actualQuality: 4.9, baselineQuality: 5 },
  { date: "2026-04-21T08:00:00.000Z", actualQuality: 4.4, baselineQuality: 4.2 },
  { date: "2026-04-21T16:00:00.000Z", actualQuality: 5.3, baselineQuality: 5.6 },
  { date: "2026-04-22T00:00:00.000Z", actualQuality: 4.8, baselineQuality: 5.1 },
  { date: "2026-04-22T08:00:00.000Z", actualQuality: 4.2, baselineQuality: 4.7 },
  { date: "2026-04-22T16:00:00.000Z", actualQuality: 4.7, baselineQuality: 4.2 },
  { date: "2026-04-23T00:00:00.000Z", actualQuality: 5.4, baselineQuality: 5 },
  { date: "2026-04-23T08:00:00.000Z", actualQuality: 4.8, baselineQuality: 4.5 },
  { date: "2026-04-23T16:00:00.000Z", actualQuality: 5.6, baselineQuality: 5.8 },
  { date: "2026-04-24T00:00:00.000Z", actualQuality: 4.9, baselineQuality: 5.2 },
  { date: "2026-04-24T08:00:00.000Z", actualQuality: 5.2, baselineQuality: 4.7 },
  { date: "2026-04-24T16:00:00.000Z", actualQuality: 4.5, baselineQuality: 4.3 },
  { date: "2026-04-25T00:00:00.000Z", actualQuality: 4.9, baselineQuality: 5.1 },
  { date: "2026-04-25T08:00:00.000Z", actualQuality: 5.4, baselineQuality: 5.6 },
  { date: "2026-04-25T16:00:00.000Z", actualQuality: 4.8, baselineQuality: 5 },
  { date: "2026-04-26T00:00:00.000Z", actualQuality: 5.2, baselineQuality: 5.4 },
  { date: "2026-04-26T08:00:00.000Z", actualQuality: 4.7, baselineQuality: 4.8 },
  { date: "2026-04-26T16:00:00.000Z", actualQuality: 5.1, baselineQuality: 5.2 },
  { date: "2026-04-27T00:00:00.000Z", actualQuality: 4.5, baselineQuality: 4.7 },
  { date: "2026-04-27T08:00:00.000Z", actualQuality: 5, baselineQuality: 5.3 },
  { date: "2026-04-27T16:00:00.000Z", actualQuality: 4.6, baselineQuality: 5 },
  { date: "2026-04-28T00:00:00.000Z", actualQuality: 5.2, baselineQuality: 5.6 },
  { date: "2026-04-28T08:00:00.000Z", actualQuality: 4.4, baselineQuality: 5.1 },
  { date: "2026-04-28T16:00:00.000Z", actualQuality: 4.8, baselineQuality: 4.8 },
];

const chartConfig = {
  actualQuality: {
    color: "var(--chart-3)",
    label: "实际质量",
  },
  baselineQuality: {
    color: "var(--muted-foreground)",
    label: "基准质量",
  },
} satisfies ChartConfig;

const chartData = qualitySeries.map((sample) => ({ ...sample, timestamp: Date.parse(sample.date) }));
const lastSample = qualitySeries[qualitySeries.length - 1];
// Resolve calendar boundaries against the newest UTC sample in the demo.
const lastDay = parseISO(lastSample.date.slice(0, 10));
const firstDays: Record<AnalyticsPeriod, Date> = {
  "last-7-days": subDays(lastDay, 6),
  "last-4-weeks": subDays(lastDay, 27),
  "last-3-months": addDays(subMonths(lastDay, 3), 1),
  "year-to-date": startOfYear(lastDay),
};
const dateLabel = new Intl.DateTimeFormat("zh-CN", { month: "short", day: "numeric", timeZone: "UTC" });
const timeLabel = new Intl.DateTimeFormat("zh-CN", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
  hourCycle: "h23",
});

function utcMidnight(day: Date) {
  return Date.UTC(day.getFullYear(), day.getMonth(), day.getDate());
}

export function TrafficQuality({ period }: { period: AnalyticsPeriod }) {
  const start = firstDays[period];
  const startTime = utcMidnight(start);
  const samples = chartData.filter((sample) => sample.timestamp >= startTime);
  const daySpan = differenceInCalendarDays(lastDay, start);
  const ticks = Array.from({ length: 4 }, (_, index) => utcMidnight(addDays(start, Math.round((daySpan * index) / 3))));
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="font-normal">流量质量</CardTitle>
        <CardDescription>
          {format(start, "yyyy年M月d日")} 至 {format(lastDay, "M月d日")} · {samples.length} 个样本
        </CardDescription>
        <CardAction>
          <Ellipsis className="size-4" />
        </CardAction>
      </CardHeader>

      <CardContent>
        <ChartContainer config={chartConfig} className="h-68 w-full">
          <ComposedChart data={samples} margin={{ bottom: 0, left: 0, right: 0, top: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="timestamp"
              axisLine={false}
              domain={[startTime, Date.parse(lastSample.date)]}
              interval="preserveStartEnd"
              tickFormatter={(time: number) => dateLabel.format(time)}
              tickLine={false}
              tickMargin={14}
              ticks={ticks}
              type="number"
            />
            <YAxis
              axisLine={false}
              domain={[-6, 6]}
              tickFormatter={(value) => `${value}%`}
              tickLine={false}
              tickMargin={10}
              width={44}
            />
            <ChartTooltip
              cursor={false}
              content={({ active, payload }) => (
                <ChartTooltipContent
                  active={active}
                  className="min-w-40"
                  payload={payload?.map((point) => ({ ...point, value: `${point.value}%` }))}
                  labelFormatter={(_, entries) => `${timeLabel.format(entries[0].payload.timestamp)} UTC`}
                />
              )}
            />
            <Line
              dataKey="baselineQuality"
              dot={false}
              stroke="var(--color-baselineQuality)"
              strokeOpacity={0.65}
              strokeDasharray="4 4"
              strokeWidth={1.75}
              type="linear"
            />
            <Line
              dataKey="actualQuality"
              dot={false}
              activeDot={{ r: 4 }}
              stroke="var(--color-actualQuality)"
              strokeWidth={2.5}
              type="linear"
            />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
