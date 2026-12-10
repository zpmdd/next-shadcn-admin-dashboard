"use client";
import { useRouter } from "next/navigation";

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Period } from "@/server/orders";
export function PeriodSelect({ period }: { period: Period }) {
  const router = useRouter();
  return (
    <Select value={period} onValueChange={(value) => router.push(`/dashboard/ecommerce?period=${value}`)}>
      <SelectTrigger size="sm" aria-label="订单统计时段">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {Object.entries({
            all: "全部时间",
            "this-month": "本月",
            "last-month": "上月",
            "last-30-days": "最近 30 天",
            "year-to-date": "今年至今",
          }).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
