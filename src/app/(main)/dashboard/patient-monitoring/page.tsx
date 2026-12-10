import { format } from "date-fns";
import { Network, Printer, Volume2 } from "lucide-react";
import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { patients } from "./_components/data";
import { PatientMonitoring } from "./_components/patient-monitoring";

export const metadata: Metadata = {
  title: "患者监测看板 · Studio Admin",
  description: "查看实时生命体征、心电波形、患者趋势、警报和设备状态。",
  alternates: {
    canonical: "/dashboard/patient-monitoring",
  },
};

export default function Page() {
  const now = new Date();

  return (
    <div
      className="flex min-h-[calc(100svh-var(--dashboard-header-height))] min-w-0 flex-col"
      data-content-padding="false"
    >
      <div className="grid min-h-10 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-2 py-2 text-sm lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:py-0">
        <div className="truncate lg:overflow-visible">中央患者监测</div>
        <div className="whitespace-nowrap">{patients.length} 患者</div>
        <div className="text-muted-foreground col-span-2 flex items-center justify-between gap-5 lg:col-span-1 lg:justify-end">
          <span className="whitespace-nowrap tabular-nums">
            {format(now, "yyyy年M月d日")}&nbsp;&nbsp;{format(now, "HH:mm:ss")}
          </span>
          <Tooltip>
            <TooltipTrigger aria-label="报警声音已开启" className="inline-flex" type="button">
              <Volume2 aria-hidden="true" className="size-4" />
            </TooltipTrigger>
            <TooltipContent>报警声音已开启</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger aria-label="监测网络已连接" className="inline-flex" type="button">
              <Network aria-hidden="true" className="size-4" />
            </TooltipTrigger>
            <TooltipContent>监测网络已连接</TooltipContent>
          </Tooltip>
        </div>
      </div>
      <Separator />

      {/*
        data.ts holds the patients and PatientMonitoring renders the screen.
        use-patient-vital-series.ts repeats templates from waveform-data.ts,
        while use-realtime-tick.ts and realtime-utils.ts move the charts.
      */}
      <PatientMonitoring patients={patients} />

      <Separator />
      <footer className="flex flex-wrap gap-2 p-2 *:data-[slot=button]:h-11 *:data-[slot=button]:min-w-32 *:data-[slot=button]:flex-1 *:data-[slot=button]:rounded-none">
        <Button variant="outline">主界面</Button>
        <Button variant="outline">患者设置</Button>
        <Button variant="outline">报警回顾</Button>
        <Button variant="outline">波形回顾</Button>
        <Button variant="outline">趋势</Button>
        <Button variant="outline">
          <Printer data-icon="inline-start" />
          打印
        </Button>
        <Button variant="outline">
          <Volume2 data-icon="inline-start" />
          静音
        </Button>
        <Badge className="text-muted-foreground h-11 min-w-44 flex-1 rounded-none" variant="outline">
          C04 设备已连接
        </Badge>
      </footer>
    </div>
  );
}
