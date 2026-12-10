import Link from "next/link";

import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-sm leading-none font-medium">邮件预览</h1>
          <p className="text-muted-foreground text-sm">此处预览独立邮件页面，可打开完整页面查看更多内容。</p>
        </div>
        <Button asChild variant="ghost" size="icon-sm">
          <Link href="/mail" prefetch={false} target="_blank" rel="noreferrer" aria-label="在新标签页打开邮件">
            <ExternalLink />
          </Link>
        </Button>
      </div>

      <iframe src="/mail" title="邮件预览" className="bg-background min-h-0 flex-1 rounded-lg border" />
    </div>
  );
}
