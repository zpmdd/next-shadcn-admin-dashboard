import type { Metadata } from "next";

import { pageUser } from "@/server/auth";
import { catalogSummary } from "@/server/catalog-summary";
import { ecommerceMetrics, listOrders, periodSchema } from "@/server/orders";

import { RestrictedAccess } from "../_components/restricted-access";
import { CustomerReviews } from "./_components/customer-reviews";
import { Inventory } from "./_components/inventory";
import { KpiStrip } from "./_components/kpi-strip";
import { PeriodSelect } from "./_components/period-select";
import { RecentOrders } from "./_components/recent-orders";
import { StoreTraffic } from "./_components/store-traffic";
import { TopProducts } from "./_components/top-products";
import { TrafficSources } from "./_components/traffic-sources";

export const metadata: Metadata = {
  title: "电商看板 · Studio Admin",
  description: "查看销售、订单、店铺流量、库存、商品和评价。",
  alternates: {
    canonical: "/dashboard/ecommerce",
  },
};

export default async function Page({ searchParams }: { searchParams: Promise<{ period?: string }> }) {
  const user = await pageUser("/dashboard/ecommerce");
  if (!user.viewOrders) return <RestrictedAccess />;
  const selected = periodSchema.safeParse((await searchParams).period);
  const period = selected.success ? selected.data : "all";
  const [metrics, orders, catalog] = await Promise.all([
    ecommerceMetrics(period),

    listOrders(new URLSearchParams({ period, pageSize: "100" })),
    catalogSummary(),
  ]);
  const recent = orders.items.map((order) => ({
    id: `#${order.id}`,
    date: order.date.toISOString(),
    customer: order.customer,
    payment: order.payment,
    total: `$${Number(order.total).toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    items: `${String(order.itemCount)} 件商品`,
    fulfillment: order.fulfillment,
  }));
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl leading-none tracking-tight">店铺总览</h1>
        <PeriodSelect period={period} />
      </div>
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <KpiStrip metrics={metrics} />
        <div className="xl:col-span-12">
          <RecentOrders key={period} recentOrders={recent} canManage={user.manageCatalog} />
        </div>
        <div className="xl:col-span-6">
          <TopProducts products={catalog.top} />
        </div>
        <div className="xl:col-span-6">
          <Inventory stock={catalog.stock} />
        </div>
        <h2 className="mt-2 text-xl tracking-tight xl:col-span-12">模板示例</h2>
        <div className="xl:col-span-5">
          <StoreTraffic />
        </div>
        <div className="xl:col-span-7">
          <TrafficSources />
        </div>
        <div className="xl:col-span-12">
          <CustomerReviews />
        </div>
      </div>
    </div>
  );
}
