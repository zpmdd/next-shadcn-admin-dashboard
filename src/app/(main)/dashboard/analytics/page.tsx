import type { Metadata } from "next";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { AnalyticsKpiStrip } from "./_components/analytics-kpi-strip";
import { getAnalyticsPeriod } from "./_components/analytics-period";
import { AnalyticsToolbar } from "./_components/analytics-toolbar";
import { RealtimeVisitors } from "./_components/realtime-visitors";
import { TopPages } from "./_components/top-pages";
import { TopTrafficSources } from "./_components/top-traffic-sources";
import { TrafficQuality } from "./_components/traffic-quality";

// Import this stylesheet in any page or component that renders country flag classes.
import "@/styles/flag-icons/flags.css";

export const metadata: Metadata = {
  title: "数据分析 · Studio Admin",
  description: "查看流量、实时访客、页面表现和转化情况。",
  alternates: {
    canonical: "/dashboard/analytics",
  },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ period?: string | string[] }> }) {
  const period = getAnalyticsPeriod((await searchParams).period);
  return (
    <div className="flex flex-col gap-4">
      <div className="space-y-1">
        <h1 className="text-3xl tracking-tight">你好，Aiy</h1>
        <p className="text-muted-foreground text-sm">在一个页面上查看流量、互动和转化表现。</p>
      </div>

      <Tabs defaultValue="overview" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <TabsList className="gap-1">
            <TabsTrigger value="overview">总览</TabsTrigger>
            <TabsTrigger value="audience">受众</TabsTrigger>
            <TabsTrigger value="acquisition">获客</TabsTrigger>
            <TabsTrigger value="engagement">互动</TabsTrigger>
            <TabsTrigger value="conversions">转化</TabsTrigger>
          </TabsList>

          <AnalyticsToolbar period={period} />
        </div>

        <TabsContent value="overview" className="flex flex-col gap-4">
          <AnalyticsKpiStrip />

          <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-12">
            <div className="xl:col-span-7">
              <TrafficQuality period={period} />
            </div>
            <div className="xl:col-span-5">
              <RealtimeVisitors />
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 xl:grid-cols-12">
            <div className="xl:col-span-7">
              <TopPages />
            </div>
            <div className="xl:col-span-5 xl:col-start-8">
              <TopTrafficSources />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="audience">
          <div className="border-border text-muted-foreground flex h-64 items-center justify-center rounded-xl border border-dashed">
            受众视图即将上线。
          </div>
        </TabsContent>

        <TabsContent value="acquisition">
          <div className="border-border text-muted-foreground flex h-64 items-center justify-center rounded-xl border border-dashed">
            获客视图即将上线。
          </div>
        </TabsContent>

        <TabsContent value="engagement">
          <div className="border-border text-muted-foreground flex h-64 items-center justify-center rounded-xl border border-dashed">
            互动视图即将上线。
          </div>
        </TabsContent>

        <TabsContent value="conversions">
          <div className="border-border text-muted-foreground flex h-64 items-center justify-center rounded-xl border border-dashed">
            转化视图即将上线。
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
