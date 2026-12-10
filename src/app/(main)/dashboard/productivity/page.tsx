import type { Metadata } from "next";

import { CalendarPanel } from "./_components/calendar-panel";
import { FocusCard } from "./_components/focus-card";
import { ProjectsSection } from "./_components/projects-section";
import { QuickActions } from "./_components/quick-actions";
import { QuoteCard } from "./_components/quote-card";
import { RecentNotesCard } from "./_components/recent-notes-card";
import { SummaryCards } from "./_components/summary-cards";
import { TasksSection } from "./_components/tasks-section";
import { WeeklySummaryCard } from "./_components/weekly-summary-card";

export const metadata: Metadata = {
  title: "工作效率看板 · Studio Admin",
  description: "集中管理任务、项目、专注时间、笔记、日程和每周进度。",
  alternates: {
    canonical: "/dashboard/productivity",
  },
};

export default function Page() {
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(15rem,1fr)]">
      <section className="min-w-0">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-foreground text-3xl leading-none tracking-tight">早上好，Arham。</h1>
            <p className="text-muted-foreground text-lg leading-none">安排好今天的工作。</p>
          </div>
          <SummaryCards />
          <TasksSection />
          <ProjectsSection />
          <QuickActions />
          <QuoteCard />
        </div>
      </section>

      <section className="flex min-w-0 flex-col gap-6">
        <CalendarPanel />
        <FocusCard />
        <RecentNotesCard />
        <WeeklySummaryCard />
      </section>
    </div>
  );
}
