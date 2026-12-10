import { format, isToday, isYesterday, subDays } from "date-fns";
import { BookOpen, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const today = new Date();

function formatNoteDate(date: Date) {
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  return format(date, "M月d日");
}

const recentNotes = [
  { title: "可扩展的设计原则", date: formatNoteDate(today), icon: FileText },
  { title: `${format(today, "M月")}创作构想`, date: formatNoteDate(subDays(today, 1)), icon: FileText },
  { title: "本周心得", date: formatNoteDate(subDays(today, 4)), icon: FileText },
  { title: "我正在读的书", date: formatNoteDate(subDays(today, 5)), icon: BookOpen },
] as const;

export function RecentNotesCard() {
  return (
    <Card className="shadow-xs">
      <CardHeader>
        <CardTitle>最近笔记</CardTitle>
        <CardAction>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            查看全部
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {recentNotes.map((note) => (
          <div key={note.title} className="flex items-start gap-4">
            <note.icon className="text-muted-foreground size-5" />
            <div className="min-w-0">
              <div className="truncate text-sm leading-none font-medium">{note.title}</div>
              <div className="text-muted-foreground text-xs">{note.date}</div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
