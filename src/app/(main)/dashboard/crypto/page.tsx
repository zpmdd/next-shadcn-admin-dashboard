import { Wallet } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

import { AccountActivityTable } from "./_components/account-activity";
import { displayCurrencies } from "./_components/data";
import { ExchangeAllocation } from "./_components/exchange-allocation";
import { ExchangeCard } from "./_components/exchange-card";
import { MonthlyPnl } from "./_components/monthly-pnl";
import { PortfolioHoldings } from "./_components/portfolio-holdings";
import { PriceChart } from "./_components/price-chart";

export const metadata: Metadata = {
  title: "加密资产看板 · Studio Admin",
  description: "查看持仓、价格走势、交易所分布和账户动态。",
  alternates: {
    canonical: "/dashboard/crypto",
  },
};

export default function Page() {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl tracking-tight">加密资产总览</h1>
          <p className="text-muted-foreground text-sm">查看投资组合、市场价格和最近动态。</p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="USD">
            <SelectTrigger size="sm" aria-label="显示币种">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" align="end">
              <SelectGroup>
                {displayCurrencies.map((currency) => (
                  <SelectItem key={currency} value={currency} disabled={currency !== "USD"}>
                    {currency}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Button size="sm" type="button">
            <Wallet data-icon="inline-start" />
            连接钱包
          </Button>
        </div>
      </div>
      <PortfolioHoldings />
      <PriceChart />
      <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
        <ExchangeAllocation />
        <ExchangeCard />
        <MonthlyPnl />
      </div>
      <AccountActivityTable />
    </div>
  );
}
