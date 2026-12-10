import type React from "react";

import { type OrderFilter, orderFilterLabels } from "./schema";

export function formatOrderCount(filter: OrderFilter, count: number) {
  const orderCount = count.toLocaleString("zh-CN");
  return filter === "All" ? `共 ${orderCount} 笔订单` : `${orderFilterLabels[filter]} · ${orderCount} 笔订单`;
}

export function formatSelectedOrderCount(count: number) {
  return `已选择 ${count.toLocaleString("zh-CN")} 笔订单`;
}

export function preventPaginationNavigation(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
}
