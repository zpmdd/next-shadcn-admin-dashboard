import { addDays, format } from "date-fns";
import { ClipboardCheck, Globe, Orbit, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { displayLabel } from "@/lib/display-labels";

const today = new Date();

const projects = [
  {
    title: "第二季度路线图",
    status: "In Progress",
    description: "提高交付的质量和效率。",
    progress: 68,
    due: `Due ${format(addDays(today, 9), "M月d日")}`,
    icon: Orbit,
  },
  {
    title: "网站改版",
    status: "Planning",
    description: "提升网站的清晰度、现代感和速度。",
    progress: 42,
    due: `Due ${format(addDays(today, 21), "M月d日")}`,
    icon: Globe,
  },
  {
    title: "新手引导",
    status: "Planning",
    description: "精简首次使用步骤。",
    progress: 31,
    due: `Due ${format(addDays(today, 18), "M月d日")}`,
    icon: ClipboardCheck,
  },
] as const;

export function ProjectsSection() {
  return (
    <section className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl tracking-tight">项目</h2>
        <div className="flex items-center gap-2">
          <Select defaultValue="active">
            <SelectTrigger className="w-28">
              <SelectValue placeholder="活跃" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="active">活跃</SelectItem>
                <SelectItem value="planning">规划中</SelectItem>
                <SelectItem value="completed">已完成</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Plus data-icon="inline-start" />
            新建
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.title} className="shadow-xs">
            <CardHeader>
              <CardTitle>
                <div className="flex items-center gap-2">
                  <project.icon className="text-muted-foreground size-4" />
                  <span>{project.title}</span>
                </div>
              </CardTitle>
              <CardAction>
                <Badge variant="outline">{displayLabel(project.status)}</Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-1">
                <div className="text-sm leading-none">{project.description}</div>
                <div className="flex items-center gap-3">
                  <Progress value={project.progress} className="h-2" />
                  <span className="shrink-0 text-sm">{project.progress}%</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="py-2.5">
              <span className="text-muted-foreground">{project.due}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
