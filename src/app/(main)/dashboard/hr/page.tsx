import { Plus } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { displayLabel } from "@/lib/display-labels";

import { AttendanceOverview } from "./_components/attendance-overview";
import { departments } from "./_components/data";
import { EmployeeTenure } from "./_components/employee-tenure";
import { GenderDistribution } from "./_components/gender-distribution";
import { HiringPipeline } from "./_components/hiring-pipeline";
import { KpiCards } from "./_components/kpi-cards";
import { OvertimeOverview } from "./_components/overtime-overview";

export const metadata: Metadata = {
  title: "人力资源看板 · Studio Admin",
  description: "查看人员指标、出勤、加班、任职年限和招聘进展。",
  alternates: {
    canonical: "/dashboard/hr",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-none tracking-tight">早上好，Arham</h1>
          <p className="text-muted-foreground text-sm">以下是你团队今天的概况。</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select defaultValue="all">
            <SelectTrigger size="sm" aria-label="部门">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" align="end">
              <SelectGroup>
                <SelectItem value="all">全部部门</SelectItem>
                {departments.map((department) => (
                  <SelectItem key={department} value={department}>
                    {displayLabel(department)}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button type="button" size="sm">
            <Plus data-icon="inline-start" />
            添加员工
          </Button>
        </div>
      </header>
      <KpiCards />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <AttendanceOverview />
        <OvertimeOverview />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <EmployeeTenure />
        <GenderDistribution />
        <HiringPipeline />
      </div>
    </div>
  );
}
