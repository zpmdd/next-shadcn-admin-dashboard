import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
export function RestrictedAccess() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>当前账号没有查看权限</EmptyTitle>
        <EmptyDescription>请联系管理员开通访问权限。</EmptyDescription>
      </EmptyHeader>
      <Button variant="outline" asChild>
        <Link href="/dashboard/products">返回商品目录</Link>
      </Button>
    </Empty>
  );
}
