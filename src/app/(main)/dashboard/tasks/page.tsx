import type { Metadata } from "next";

import { tasks } from "./_components/data";
import { Tasks } from "./_components/tasks";

export const metadata: Metadata = {
  title: "任务管理 · Studio Admin",
  description: "集中搜索、筛选、整理和跟踪任务。",
  alternates: {
    canonical: "/dashboard/tasks",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-3xl tracking-tight">欢迎回来！</h2>
        <p className="text-muted-foreground">以下是你本月的任务清单。</p>
      </div>
      <Tasks data={tasks} />
    </div>
  );
}
