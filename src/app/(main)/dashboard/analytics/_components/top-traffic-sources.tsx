"use client";

import { Ellipsis } from "lucide-react";
import { Bar, BarChart, CartesianGrid, LabelList, type LabelProps, XAxis, YAxis } from "recharts";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const chartConfig = {
  visitors: {
    color: "var(--chart-1)",
    label: "访客",
  },
} satisfies ChartConfig;

type TrafficSourceDatum = {
  label: string;
  source: string;
  visitors: number;
};

const sourcesData: TrafficSourceDatum[] = [
  { label: "89.4k", source: "自然搜索", visitors: 89_400 },
  { label: "55.2k", source: "直接访问", visitors: 55_200 },
  { label: "38.1k", source: "社交媒体", visitors: 38_100 },
  { label: "30.4k", source: "推荐流量", visitors: 30_400 },
  { label: "22.7k", source: "付费流量", visitors: 22_700 },
];

const campaignsData: TrafficSourceDatum[] = [
  { label: "16.8k", source: "春季发布", visitors: 16_800 },
  { label: "12.0k", source: "邮件简报", visitors: 12_000 },
  { label: "7.7k", source: "再营销", visitors: 7700 },
  { label: "5.9k", source: "品牌搜索", visitors: 5900 },
  { label: "4.3k", source: "合作伙伴", visitors: 4300 },
];

const referrersData: TrafficSourceDatum[] = [
  { label: "18.4k", source: "Google", visitors: 18_400 },
  { label: "8.9k", source: "LinkedIn", visitors: 8900 },
  { label: "5.7k", source: "Product Hunt", visitors: 5700 },
  { label: "4.8k", source: "GitHub", visitors: 4800 },
  { label: "3.6k", source: "Medium", visitors: 3600 },
];

function renderValueLabel(props: LabelProps) {
  const { height, value, y } = props;

  return (
    <text
      className="fill-foreground"
      dominantBaseline="middle"
      dx={-6}
      fontSize={14}
      textAnchor="end"
      x="100%"
      y={Number(y) + Number(height) / 2}
    >
      {value}
    </text>
  );
}

function TrafficSourceBarChart({ data }: { data: TrafficSourceDatum[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-64 w-full">
      <BarChart
        accessibilityLayer
        data={data}
        layout="vertical"
        margin={{
          left: 0,
          right: 48,
        }}
      >
        <CartesianGrid horizontal={false} vertical={false} />
        <YAxis dataKey="source" hide tickLine={false} tickMargin={10} type="category" />
        <XAxis dataKey="visitors" hide type="number" />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
        <Bar barSize={40} dataKey="visitors" fill="var(--color-visitors)" fillOpacity={0.5} radius={8}>
          <LabelList className="fill-foreground" dataKey="source" fontSize={14} offset={12} position="insideLeft" />
          <LabelList content={renderValueLabel} dataKey="label" />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

export function TopTrafficSources() {
  return (
    <Card className="h-full gap-2">
      <CardHeader>
        <CardTitle className="font-normal">流量来源</CardTitle>
        <CardAction>
          <Ellipsis className="size-4" />
        </CardAction>
      </CardHeader>

      <CardContent className="px-0">
        <Tabs defaultValue="sources" className="flex flex-col gap-3">
          <TabsList className="w-full justify-start border-b px-2.5" variant="line">
            <TabsTrigger className="flex-none font-normal" value="sources">
              来源
            </TabsTrigger>
            <TabsTrigger className="flex-none font-normal" value="campaigns">
              推广活动
            </TabsTrigger>
            <TabsTrigger className="flex-none font-normal" value="referrers">
              引荐网站
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sources" className="px-4">
            <TrafficSourceBarChart data={sourcesData} />
          </TabsContent>

          <TabsContent value="campaigns" className="px-4">
            <TrafficSourceBarChart data={campaignsData} />
          </TabsContent>
          <TabsContent value="referrers" className="px-4">
            <TrafficSourceBarChart data={referrersData} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
