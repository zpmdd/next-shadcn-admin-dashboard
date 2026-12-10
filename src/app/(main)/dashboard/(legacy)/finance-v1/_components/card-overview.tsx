"use client";

import { addDays, format } from "date-fns";
import { Home, Receipt, Sparkles, Zap } from "lucide-react";
import { siApple, siMastercard } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatCurrency } from "@/lib/utils";

const now = new Date();

const upcomingPayments = [
  {
    id: 1,
    icon: Home,
    title: "公寓租金",
    amount: 1200,
    date: `Due on ${format(addDays(now, 2), "yyyy年M月d日")}`,
  },
  {
    id: 2,
    icon: Zap,
    title: "电费账单",
    amount: 75,
    date: `Due on ${format(addDays(now, 2), "yyyy年M月d日")}`,
  },
  {
    id: 3,
    icon: Sparkles,
    title: "ChatGPT Plus",
    amount: 20,
    date: `Due on ${format(addDays(now, 7), "yyyy年M月d日")}`,
  },
  {
    id: 4,
    icon: Receipt,
    title: "信用卡还款",
    amount: 420,
    date: `Due on ${format(addDays(now, 9), "yyyy年M月d日")}`,
  },
];

export function CardOverview() {
  return (
    <Card className="shadow-xs">
      <CardHeader className="items-center">
        <CardTitle>我的卡片</CardTitle>
        <CardDescription>已添加 1 张卡片（共 4 张）· 查看主卡和即将到期的付款</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid w-full place-items-center">
            <div className="bg-primary relative flex aspect-8/5 w-full max-w-100 flex-col justify-between overflow-hidden rounded-xl p-6">
              <div className="flex items-start justify-between">
                <SimpleIcon icon={siApple} className="fill-primary-foreground size-5 sm:size-8" />
              </div>

              <div className="space-y-1">
                <p className="text-primary-foreground/90 font-mono text-sm tracking-[0.15em] sm:text-lg">
                  •••• •••• •••• 2301
                </p>
              </div>

              <div className="flex items-end justify-between">
                <div className="space-y-2">
                  <p className="text-primary-foreground font-mono text-sm font-medium tracking-wide uppercase">
                    Arham Khan
                  </p>
                  <div className="flex gap-6">
                    <div>
                      <p className="text-primary-foreground/80 text-[10px] tracking-wider uppercase">有效期至</p>
                      <p className="text-primary-foreground/80 font-mono text-xs">06/30</p>
                    </div>
                    <div>
                      <p className="text-primary-foreground/80 text-[10px] tracking-wider uppercase">CVV</p>
                      <p className="text-primary-foreground/80 font-mono text-xs">•••</p>
                    </div>
                  </div>
                </div>
                <SimpleIcon icon={siMastercard} className="fill-primary-foreground/80 size-7 sm:size-10" />
              </div>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">卡片类型</span>
              <span className="font-medium tabular-nums">虚拟卡</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">账单周期</span>
              <span className="font-medium tabular-nums">每月 21 日</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">卡片额度</span>
              <span className="font-medium tabular-nums">$62,000.00</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">可用余额</span>
              <span className="font-medium tabular-nums">$13,100.06</span>
            </div>
          </div>

          <div className="space-y-1">
            <Button className="w-full" size="sm">
              管理卡片
            </Button>

            <Button className="w-full" variant="outline" size="sm">
              添加卡片
            </Button>
          </div>
          <Separator />

          <div className="space-y-4">
            <h6 className="text-muted-foreground text-sm uppercase">即将到期的付款</h6>

            <div className="space-y-4">
              {upcomingPayments.map((transaction) => (
                <div key={transaction.id} className="flex items-center gap-2">
                  <div className="bg-muted flex size-10 shrink-0 items-center justify-center rounded-full">
                    <transaction.icon className="text-muted-foreground size-5" />
                  </div>
                  <div className="flex w-full items-end justify-between">
                    <div>
                      <p className="text-sm font-medium">{transaction.title}</p>
                      <p className="text-muted-foreground text-xs">{transaction.date}</p>
                    </div>
                    <div>
                      <span className="text-destructive text-sm leading-none font-medium tabular-nums">
                        {formatCurrency(transaction.amount, {
                          noDecimals: true,
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button className="w-full" size="sm" variant="outline">
              查看全部付款
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
