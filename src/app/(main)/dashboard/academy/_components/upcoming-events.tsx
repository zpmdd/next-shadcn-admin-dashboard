import { addDays, format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { displayLabel } from "@/lib/display-labels";

const upcomingEvents = [
  {
    dayOffset: 6,
    title: "科学展览",
    time: "08:30 AM - 12:30 PM",
    type: "On Campus",
  },
  {
    dayOffset: 9,
    title: "家长会",
    time: "02:00 PM - 05:00 PM",
    type: "Meeting",
  },
  {
    dayOffset: 12,
    title: "校内体育日",
    time: "09:00 AM - 04:00 PM",
    type: "Sports",
  },
  {
    dayOffset: 15,
    title: "11 年级模拟考试",
    time: "09:00 AM - 12:00 PM",
    type: "Exam",
  },
  {
    dayOffset: 18,
    title: "教研组规划会",
    time: "03:30 PM - 04:30 PM",
    type: "Meeting",
  },
];

export function UpcomingEvents() {
  const today = new Date();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">即将举行的活动</CardTitle>
        <CardAction className="text-muted-foreground flex items-center gap-1 text-xs">
          查看日历 <ArrowRight className="size-4" />
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {upcomingEvents.map((event) => {
          const eventDate = addDays(today, event.dayOffset);

          return (
            <div key={event.title} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="size-11 shrink-0 overflow-hidden rounded-sm border">
                  <div className="bg-muted grid h-1/3 place-items-center border-b text-[10px] leading-none font-medium uppercase">
                    {format(eventDate, "MMM", { locale: zhCN })}
                  </div>
                  <div className="grid h-2/3 place-items-center text-lg leading-none">{format(eventDate, "d")}</div>
                </div>

                <div className="flex min-w-0 flex-col gap-1">
                  <div className="truncate text-sm leading-none font-medium">{event.title}</div>
                  <div className="text-muted-foreground text-xs leading-none">{event.time}</div>
                </div>
              </div>
              <Badge variant="outline" className="shrink-0 rounded-md px-2.5 py-1 text-[10px] font-medium">
                {displayLabel(event.type)}
              </Badge>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
