import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export function WeeklySummaryCard() {
  return (
    <Card className="shadow-xs">
      <CardHeader>
        <CardTitle>本周</CardTitle>
        <CardAction>
          <Button variant="ghost" size="sm" className="text-muted-foreground">
            查看全部
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-muted-foreground">进展顺利，继续保持。</p>
        <div className="flex flex-col gap-2">
          <div className="font-medium">已完成 6 个目标中的 4 个</div>
          <Progress value={66} className="h-2" />
        </div>
      </CardContent>
    </Card>
  );
}
