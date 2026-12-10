import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return (
    <div className="flex h-full flex-col items-center justify-center space-y-2 text-center">
      <h1 className="text-2xl font-semibold">页面未找到</h1>
      <p className="text-muted-foreground">此页面正在开发，将在后续更新中开放。</p>
    </div>
  );
}
