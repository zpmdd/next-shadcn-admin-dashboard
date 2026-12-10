import { TrendingUp } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item";

export function FinanceNotification() {
  return (
    <Item className="rounded-xl" variant="outline">
      <ItemMedia variant="icon">
        <TrendingUp />
      </ItemMedia>
      <ItemContent>
        <ItemTitle>信用评分已更新</ItemTitle>
        <ItemDescription>信用评分上升 14 分，现为 782 分。</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          查看详情
        </Button>
      </ItemActions>
    </Item>
  );
}
