import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { displayLabel } from "@/lib/display-labels";
import { formatCurrency } from "@/lib/utils";

const NEXT_INTERVENTIONS = [
  {
    dealId: "OPP-489",
    priority: "Escalate",
    owner: "Leila Zhang",
    risk: 81,
    recommendation: "参加下次客户电话会议，重新商定成交计划。",
  },
  {
    dealId: "OPP-475",
    priority: "Coach",
    owner: "Omar Ali",
    risk: 76,
    recommendation: "复盘商机策略，解决阻碍阶段推进的问题。",
  },
  {
    dealId: "OPP-447",
    priority: "Coach",
    owner: "Sofia Bautista",
    risk: 75,
    recommendation: "复盘商机策略，解决阻碍阶段推进的问题。",
  },
] as const;

export function ActionsManagerQueue() {
  return (
    <Card className="h-full shadow-xs">
      <CardHeader>
        <CardTitle>经理处理队列</CardTitle>
        <CardDescription>在确认预测前处理升级、辅导与重预测事项</CardDescription>
      </CardHeader>

      <CardContent className="flex h-full flex-col gap-4">
        <div className="flex h-full flex-col gap-3">
          <div className="grid grid-cols-2 gap-2">
            <StatCard label="待跟进商机" value="7" />
            <StatCard label="涉及营收" value={formatCurrency(811000, { noDecimals: true })} mono />
            <StatCard label="参与的负责人" value="3" />
            <StatCard label="风险中位数" value="72" mono />
          </div>

          <div className="bg-muted/20 space-y-2 rounded-md border px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-muted-foreground text-xs">干预方式分布</p>
              <Badge variant="outline" className="h-5 px-2 text-[11px] tabular-nums">
                升级处理 {formatCurrency(174000, { noDecimals: true })}
              </Badge>
            </div>
            <div className="space-y-1.5">
              <div className="bg-background/70 flex items-center justify-between rounded-md border px-2.5 py-1.5">
                <span className="text-xs">升级处理</span>
                <span className="text-muted-foreground text-xs tabular-nums">
                  1 个商机 · 14% · {formatCurrency(174000, { noDecimals: true })}
                </span>
              </div>
              <div className="bg-background/70 flex items-center justify-between rounded-md border px-2.5 py-1.5">
                <span className="text-xs">辅导</span>
                <span className="text-muted-foreground text-xs tabular-nums">
                  4 个商机 · 57% · {formatCurrency(478000, { noDecimals: true })}
                </span>
              </div>
              <div className="bg-background/70 flex items-center justify-between rounded-md border px-2.5 py-1.5">
                <span className="text-xs">重新预测</span>
                <span className="text-muted-foreground text-xs tabular-nums">
                  2 个商机 · 29% · {formatCurrency(159000, { noDecimals: true })}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-muted/20 space-y-2 rounded-md border px-3 py-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-muted-foreground text-xs">经理关注重点</p>
              <span className="text-muted-foreground text-xs tabular-nums">本预测周期</span>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="bg-background/70 flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5">
                <span>辅导队列</span>
                <span className="text-muted-foreground tabular-nums">
                  4 个商机 · {formatCurrency(478000, { noDecimals: true })}
                </span>
              </div>

              <div className="bg-background/70 flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5">
                <span>主要负责人</span>
                <span className="text-muted-foreground tabular-nums">Leila Zhang · 3 个商机</span>
              </div>

              <div className="bg-background/70 flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5">
                <span>停滞的销售管道</span>
                <span className="text-muted-foreground tabular-nums">
                  8 个商机 · {formatCurrency(1151000, { noDecimals: true })}
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-2">
            <p className="text-muted-foreground text-xs">后续干预</p>

            {NEXT_INTERVENTIONS.map((item) => (
              <div
                key={`${displayLabel(item.priority)}-${item.dealId}`}
                className="space-y-1 rounded-md border px-3 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium">{item.dealId}</span>
                  <Badge variant="outline" className="h-5 px-2 text-[11px]">
                    {displayLabel(item.priority)}
                  </Badge>
                </div>
                <p className="text-muted-foreground text-xs">
                  {item.owner} · {item.risk} 风险
                </p>
                <p className="text-xs">{item.recommendation}</p>
              </div>
            ))}
          </div>

          <div className="bg-muted/20 flex items-center justify-between gap-2 rounded-md border px-3 py-2">
            <span className="text-muted-foreground text-xs">暂无需行动</span>
            <span className="text-xs font-medium tabular-nums">3 个商机</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function StatCard({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="bg-muted/20 rounded-md border px-2.5 py-2">
      <p className="text-muted-foreground text-xs">{label}</p>
      <p className={mono ? "text-base font-semibold tabular-nums" : "text-base font-semibold"}>{value}</p>
    </div>
  );
}
