import Link from "next/link";

import { siX } from "simple-icons";

import { SimpleIcon } from "@/components/simple-icon";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function SupportCard() {
  return (
    <Card size="sm" className="overflow-hidden shadow-none group-data-[collapsible=icon]:hidden">
      <CardHeader className="min-w-0 px-4">
        <CardTitle className="truncate text-sm">有想法？</CardTitle>
        <CardDescription className="line-clamp-3">
          欢迎通过{" "}
          <Link
            href="https://x.com/arhamkhnz"
            target="_blank"
            rel="noreferrer"
            aria-label="X 上联系"
            className="text-foreground inline-flex items-center"
          >
            <SimpleIcon icon={siX} aria-hidden className="fill-foreground size-3" />
          </Link>{" "}
          联系我，或发送
          <Link
            href="https://github.com/arhamkhnz#want-to-connect"
            target="_blank"
            rel="noreferrer"
            className="text-foreground hover:underline"
          >
            电子邮件
          </Link>
          。
        </CardDescription>
      </CardHeader>
    </Card>
  );
}
