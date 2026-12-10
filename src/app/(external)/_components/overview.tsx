import Link from "next/link";

import { APP_CONFIG } from "@/config/app-config";

const includedScreens = [
  { name: "数据分析", href: "/dashboard/analytics" },
  { name: "CRM", href: "/dashboard/crm" },
  { name: "财务", href: "/dashboard/finance" },
  { name: "电商", href: "/dashboard/ecommerce" },
  { name: "工作效率", href: "/dashboard/productivity" },
  { name: "文件管理", href: "/dashboard/file-manager" },
  { name: "日历", href: "/dashboard/calendar" },
];

const editions = [
  {
    name: "Radix UI",
    repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
  },
  {
    name: "Base UI",
    repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui",
  },
  {
    name: "React Aria",
    repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard-aria",
  },
  {
    name: "TanStack Start",
    repository: "https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard",
  },
];

export function Overview() {
  return (
    <section aria-labelledby="overview-title">
      <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] md:gap-16">
        <div className="flex flex-col gap-10 md:gap-12">
          <div className="flex flex-col gap-4">
            <p className="text-muted-foreground text-xs font-medium">关于</p>
            <h2 className="text-xl leading-7 tracking-tight text-pretty" id="overview-title">
              基于 shadcn/ui 的开源后台模板，提供 25 个以上的页面。
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-muted-foreground text-xs font-medium">自定义界面</p>
            <p className="text-muted-foreground text-sm leading-6">
              可调整字体、主题、内容宽度、导航栏和侧栏布局。各版本采用对应的底层组件，整体设计保持一致。
            </p>
            <p className="text-muted-foreground text-sm leading-6">
              安装说明请参阅{" "}
              <a
                href={`${APP_CONFIG.repository}#getting-started`}
                className="text-foreground underline underline-offset-4"
              >
                GitHub 安装指南
              </a>
              。
            </p>
            <p className="text-muted-foreground text-sm leading-6">
              单独的界面模块请查看{" "}
              <a href="https://studio-blocks.arhamkhnz.com/" className="text-foreground underline underline-offset-4">
                Studio Blocks
              </a>
              。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:gap-10">
          <div className="flex flex-col gap-4">
            <h3 className="text-muted-foreground text-xs font-medium">精选页面</h3>
            <ul className="flex flex-col gap-1 text-sm">
              {includedScreens.map((screen) => (
                <li key={screen.name}>
                  <Link
                    className="decoration-border hover:decoration-foreground underline underline-offset-4 transition-colors"
                    href={screen.href}
                    prefetch={false}
                  >
                    {screen.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-4" id="variants">
            <h3 className="text-muted-foreground text-xs font-medium">版本</h3>
            <ul className="flex flex-col gap-1 text-sm">
              {editions.map((edition) => (
                <li key={edition.name}>
                  <a
                    className="decoration-border hover:decoration-foreground underline underline-offset-4 transition-colors"
                    href={edition.repository}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {edition.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
