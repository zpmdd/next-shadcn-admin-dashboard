"use client";

import { WalletMinimal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

export function PrimaryAccount() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <div className="flex items-center gap-2">
            <span className="bg-muted grid size-7 place-content-center rounded-sm">
              <WalletMinimal className="size-5" />
            </span>
            主账户
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-0.5">
          <p className="text-xl font-medium tabular-nums">{formatCurrency(12450, { noDecimals: true })}</p>

          <p className="text-muted-foreground text-xs">可用余额</p>
        </div>

        <div className="flex items-center gap-2">
          <Button className="flex-1" size="sm">
            付款
          </Button>
          <Button className="flex-1" size="sm" variant="outline">
            收款申请
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
