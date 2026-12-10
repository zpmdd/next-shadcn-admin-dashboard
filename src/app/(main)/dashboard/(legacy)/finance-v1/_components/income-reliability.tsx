"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";

export function IncomeReliability() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>收入稳定性</CardTitle>
        <CardDescription>了解近期收入是否稳定。</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Separator />
        <div className="space-y-0.5">
          <p className="text-xl font-medium">高度稳定</p>
          <p className="text-muted-foreground text-xs">基于最近 6 个月的收入</p>
        </div>
        <Separator />
        <div className="flex justify-between">
          <div className="space-y-0.5">
            <p className="text-lg font-medium">固定收入</p>
            <p className="text-muted-foreground text-xs">定期 · 可预测</p>
          </div>
          <p className="text-lg font-medium">{formatCurrency(90000, { noDecimals: true })}</p>
        </div>
        <Separator />
        <div className="flex justify-between">
          <div className="space-y-0.5">
            <p className="text-lg font-medium">浮动收入</p>
            <p className="text-muted-foreground text-xs">来源波动</p>
          </div>
          <p className="text-lg font-medium">{formatCurrency(46500, { noDecimals: true })}</p>
        </div>
        <Separator />
        <p className="text-muted-foreground text-xs">
          稳定性趋势： <span className="text-primary font-medium">稳定</span>
        </p>
      </CardContent>
    </Card>
  );
}
