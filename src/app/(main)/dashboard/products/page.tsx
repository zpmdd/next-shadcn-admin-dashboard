import type { Metadata } from "next";

import { pageUser } from "@/server/auth";

import { Products } from "./_components/products";

export const metadata: Metadata = {
  title: "商品管理 · Studio Admin",
  description: "管理商品分类、库存、供应状态、定价和销量。",
  alternates: { canonical: "/dashboard/products" },
};

export default async function Page() {
  const user = await pageUser("/dashboard/products");
  return <Products canManage={user.manageCatalog} />;
}
