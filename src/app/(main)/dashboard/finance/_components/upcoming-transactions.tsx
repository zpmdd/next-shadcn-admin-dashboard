"use client";

import { addDays, format, set } from "date-fns";
import { ChevronRight, Zap } from "lucide-react";
import { siClaude, siLinear, siResend } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";

const transactions = [
  {
    id: 1,
    title: "Claude Pro 订阅",
    date: format(set(addDays(new Date(), 2), { hours: 14, minutes: 45 }), "yyyy年M月d日 '·' HH:mm"),
    icon: siClaude,
  },
  {
    id: 2,
    title: "Resend Pro 团队版",
    date: format(set(addDays(new Date(), 4), { hours: 7, minutes: 0 }), "yyyy年M月d日 '·' HH:mm"),
    icon: siResend,
  },
  {
    id: 3,
    title: "Linear Plus 套餐",
    date: format(set(addDays(new Date(), 10), { hours: 7, minutes: 0 }), "yyyy年M月d日 '·' HH:mm"),
    icon: siLinear,
  },
];

export function UpcomingTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-normal">待支付账单</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h2 className="flex items-baseline text-3xl leading-none tracking-tight">
              <span className="font-normal">$1,245</span>
              <span className="text-muted-foreground text-xl">.00</span>
            </h2>
            <p className="text-muted-foreground text-sm leading-none">
              本月有 <span className="text-foreground font-medium">3</span> 笔账单待支付
            </p>
          </div>
          <div className="border-border bg-muted/70 flex w-max items-center gap-2 rounded-md border px-2 py-1.5 text-sm">
            <Zap className="fill-primary text-primary size-4" />
            <span className="text-muted-foreground">
              自动扣款将处理 <span className="text-foreground font-medium">$145.00</span> 今天
            </span>
          </div>
        </div>

        <ItemGroup>
          {transactions.map((transaction) => (
            <Item key={transaction.id} variant="outline" size="xs">
              <ItemMedia>
                <div className="bg-background grid size-9 place-items-center rounded-md border">
                  <SimpleIcon icon={transaction.icon} />
                </div>
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{transaction.title}</ItemTitle>
                <ItemDescription>{transaction.date}</ItemDescription>
              </ItemContent>
              <ItemActions>
                <ChevronRight className="text-muted-foreground size-5" />
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}
