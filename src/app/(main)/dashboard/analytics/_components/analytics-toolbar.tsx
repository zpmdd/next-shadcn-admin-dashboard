"use client";

import { useRouter } from "next/navigation";

import { Ellipsis, FileDown, FileUp, RefreshCw, Share2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { type AnalyticsPeriod, analyticsPeriods } from "./analytics-period";

export function AnalyticsToolbar({ period }: { period: AnalyticsPeriod }) {
  const router = useRouter();

  function changePeriod(value: string) {
    const url = new URL(window.location.href);
    url.searchParams.set("period", value);
    router.replace(url.pathname + url.search + url.hash, { scroll: false });
  }

  return (
    <div className="flex items-center gap-2">
      <Select value={period} onValueChange={changePeriod}>
        <SelectTrigger aria-label="流量质量时间范围" className="w-34">
          <SelectValue placeholder="选择时间范围" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {analyticsPeriods.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon" variant="outline" aria-label="更多分析操作">
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuLabel>分析操作</DropdownMenuLabel>
            <DropdownMenuItem>
              <FileDown />
              导出报告
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileUp />
              导入数据
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Share2 />
              分享看板
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem>
              <RefreshCw />
              刷新指标
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
