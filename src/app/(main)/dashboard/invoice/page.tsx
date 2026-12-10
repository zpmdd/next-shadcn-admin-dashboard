import { Save, Send } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";

import { Invoice } from "./_components/invoice";

export const metadata: Metadata = {
  title: "发票管理 · Studio Admin",
  description: "创建、预览、保存并发送客户发票。",
  alternates: {
    canonical: "/dashboard/invoice",
  },
};

export default function Page() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl leading-none font-medium tracking-tight">新建发票</h1>
          <p className="text-muted-foreground text-sm">填写发票详情、确认预览后发送给客户。</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button type="button" variant="outline">
            <Save data-icon="inline-start" />
            保存草稿
          </Button>
          <Button type="button">
            <Send data-icon="inline-start" />
            发送发票
          </Button>
        </div>
      </div>

      <Invoice />
    </div>
  );
}
