import { Ellipsis } from "lucide-react";

import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const pages = [
  { bounce: "24%", path: "/dashboard", time: "3 分 12 秒", views: "64.2k" },
  { bounce: "31%", path: "/pricing", time: "2 分 8 秒", views: "41.8k" },
  { bounce: "18%", path: "/docs/getting-started", time: "4 分 44 秒", views: "28.6k" },
  { bounce: "22%", path: "/blog/analytics-guide", time: "5 分 6 秒", views: "19.3k" },
  { bounce: "42%", path: "/contact", time: "1 分 18 秒", views: "8.9k" },
];

export function TopPages() {
  return (
    <Card className="h-full gap-2">
      <CardHeader>
        <CardTitle className="font-normal">页面表现</CardTitle>
        <CardAction>
          <Ellipsis className="size-4" />
        </CardAction>
      </CardHeader>

      <CardContent className="px-0">
        <Table className="[&_td:first-child]:pl-4 [&_td:last-child]:pr-4 [&_th:first-child]:pl-4 [&_th:last-child]:pr-4">
          <TableHeader className="[&_tr]:border-border/50">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-8" />
              <TableHead className="h-8 w-24 text-right font-normal">浏览量</TableHead>
              <TableHead className="h-8 w-24 text-right font-normal">平均停留</TableHead>
              <TableHead className="h-8 w-20 text-right font-normal">跳出率</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="[&_tr]:border-border/50">
            {pages.map((page) => (
              <TableRow className="hover:bg-transparent" key={page.path}>
                <TableCell className="max-w-0 truncate py-4 font-medium">{page.path}</TableCell>
                <TableCell className="text-right tabular-nums">{page.views}</TableCell>
                <TableCell className="text-muted-foreground text-right tabular-nums">{page.time}</TableCell>
                <TableCell className="text-muted-foreground text-right tabular-nums">{page.bounce}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
