import { ArrowUpRight } from "lucide-react";

import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { displayLabel } from "@/lib/display-labels";

const categories = [
  {
    name: "服装",
    share: 44,
    color: "var(--chart-3)",
  },
  {
    name: "配饰",
    share: 32,
    color: "var(--chart-2)",
  },
  {
    name: "家居",
    share: 24,
    color: "var(--chart-1)",
  },
] as const;

const products = [
  {
    name: "亚麻衬衫外套",
    category: "Apparel",
    share: "31%",
    sales: "$14,820",
  },
  {
    name: "日常托特包",
    category: "Accessories",
    share: "24%",
    sales: "$11,460",
  },
  {
    name: "陶瓷花盆",
    category: "Home",
    share: "18%",
    sales: "$8,930",
  },
] as const;

export function TopProducts() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-muted-foreground text-sm font-normal">热销商品</CardTitle>
        <CardDescription className="text-foreground text-xl leading-none tracking-tight tabular-nums">
          占销售额的 73%
        </CardDescription>
        <CardAction>
          <ArrowUpRight className="size-4" />
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div aria-label="各品类销售额" className="bg-muted flex h-2 gap-1 overflow-hidden" role="img">
            {categories.map((category) => (
              <div
                aria-hidden="true"
                key={category.name}
                className="rounded-md"
                style={{
                  backgroundColor: category.color,
                  width: `${category.share}%`,
                }}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <div className="flex items-center gap-1" key={category.name}>
                <span aria-hidden="true" className="size-2 rounded-full" style={{ backgroundColor: category.color }} />
                <span className="text-muted-foreground text-xs">{category.name}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-[1fr_auto_auto] gap-x-4 gap-y-3">
          <div className="text-muted-foreground text-xs">商品</div>
          <div className="text-muted-foreground text-xs">占比</div>
          <div className="text-muted-foreground text-xs">销售额</div>

          {products.map((product) => (
            <div className="contents text-sm" key={product.name}>
              <div className="min-w-0">
                <div className="truncate font-medium">{product.name}</div>
                <div className="text-muted-foreground text-xs">{displayLabel(product.category)}</div>
              </div>
              <div className="text-muted-foreground self-center tabular-nums">{product.share}</div>
              <div className="self-center font-medium tabular-nums">{product.sales}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
