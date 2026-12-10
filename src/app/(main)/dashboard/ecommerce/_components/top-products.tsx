import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { displayLabel } from "@/lib/display-labels";
import type { CatalogSummary } from "@/server/catalog-summary";

export function TopProducts({ products }: { products: CatalogSummary["top"] }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>累计热销商品</CardTitle>
        <CardDescription>按累计销量排名，占比按全目录销量计算。</CardDescription>
        <CardAction>
          <Button asChild size="icon-sm" variant="ghost">
            <Link href="/dashboard/products" aria-label="查看商品目录">
              <ArrowUpRight />
            </Link>
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        {products.length ? (
          <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-4 gap-y-3">
            <div className="text-muted-foreground text-xs">商品</div>
            <div className="text-muted-foreground text-xs">占比</div>
            <div className="text-muted-foreground text-xs">销量</div>
            {products.map((product) => (
              <div className="contents text-sm" key={product.id}>
                <div className="min-w-0">
                  <div className="truncate font-medium" title={product.name}>
                    {product.name}
                  </div>
                  <div className="text-muted-foreground text-xs">{displayLabel(product.category)}</div>
                </div>
                <span className="text-muted-foreground tabular-nums">{product.share}%</span>
                <span className="text-right font-medium tabular-nums">{product.sold.toLocaleString("zh-CN")} 件</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-sm">暂无销量记录。</p>
        )}
      </CardContent>
    </Card>
  );
}
