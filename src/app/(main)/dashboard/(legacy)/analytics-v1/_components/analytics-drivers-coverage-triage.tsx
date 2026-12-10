import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function DriversCoverageTriage() {
  const leverOptions = [
    {
      key: "deal",
      label: "增加 1 个企业商机",
      value: "+$72,133 weighted",
      context: "32% of gap",
    },
    {
      key: "conversion",
      label: "转化率提高 5 个百分点",
      value: "+$49,182/month",
      context: "22% of gap",
    },
    {
      key: "cycle",
      label: "周期缩短 4 天",
      value: "+$90,167/day",
      context: "40% of gap",
    },
  ] as const;

  return (
    <Card className="shadow-xs">
      <CardHeader>
        <CardTitle>管道覆盖诊断</CardTitle>
        <CardDescription>本轮预测的决策顺序</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="destructive" className="rounded-md font-medium">
            有风险
          </Badge>
          <Badge variant="outline" className="font-medium tabular-nums">
            1.9x / 3.0x
          </Badge>
          <Badge variant="outline" className="font-medium tabular-nums">
            缺口 $222,930
          </Badge>
          <Badge variant="outline" className="font-medium tabular-nums">
            4 个商机 · 预计 10 天
          </Badge>
        </div>

        <p className="text-muted-foreground text-xs">覆盖率未达标，优先增加合格商机并缩短成交周期。</p>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {leverOptions.map((lever) => (
            <div key={lever.key} className="bg-muted/20 space-y-1 rounded-md border px-2.5 py-2">
              <p className="text-muted-foreground text-xs">{lever.label}</p>
              <p className="text-sm font-semibold tabular-nums">{lever.value}</p>
              <p className="text-muted-foreground text-xs">{lever.context}</p>
            </div>
          ))}
        </div>

        <div className="bg-muted/20 flex flex-wrap items-center justify-between gap-2 rounded-md border px-3 py-2">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="text-muted-foreground">
              所有者： <span className="text-foreground font-medium">Leila Zhang</span>
            </span>
            <span className="text-muted-foreground">
              重点： <span className="text-foreground">最能填补缺口的商机</span>
            </span>
            <span className="text-muted-foreground">
              截止： <span className="text-foreground">下次预测会议前</span>
            </span>
          </div>
          <Button variant="secondary" size="sm" className="h-7 px-3 text-xs">
            查看排名前 5 的商机
          </Button>
        </div>

        <div className="bg-muted/10 space-y-1 rounded-md border border-dashed px-3 py-2.5">
          <p className="text-muted-foreground text-xs">
            最快方案： <span className="text-foreground font-medium">周期缩短 4 天</span> 可补足 40% 的缺口。
          </p>
          <p className="text-muted-foreground text-xs">
            优先顺序： <span className="text-foreground">成交周期</span> 优先于净新增量。
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
