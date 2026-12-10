import { Download, FileText, LockKeyhole } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { displayLabel } from "@/lib/display-labels";

import type { ProfileDocument } from "./profile-data";

export function ProfileDocuments({ documents }: { documents: ProfileDocument[] }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-base font-medium">文档</h2>
        <Button size="sm">
          <FileText data-icon="inline-start" />
          添加文档
        </Button>
      </div>

      <Table className="border-y">
        <TableCaption className="sr-only">附在此承包人员资料中的文档</TableCaption>
        <TableHeader className="[&_th]:h-8">
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-2/5">
              <span className="sr-only">文档</span>
            </TableHead>
            <TableHead>分类</TableHead>
            <TableHead>已更新</TableHead>
            <TableHead>状态</TableHead>
            <TableHead className="text-right">访问权限</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((document) => (
            <TableRow key={document.id}>
              <TableCell className="font-medium">{document.name}</TableCell>
              <TableCell className="text-muted-foreground">{displayLabel(document.category)}</TableCell>
              <TableCell className="text-muted-foreground">{document.updatedAt}</TableCell>
              <TableCell>
                <Badge className="rounded-sm" variant="outline">
                  {displayLabel(document.status)}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                {document.isRestricted ? (
                  <span className="text-muted-foreground inline-flex items-center gap-1.5 text-xs" title="受限">
                    <LockKeyhole aria-hidden="true" className="size-3.5" />
                    受限
                  </span>
                ) : (
                  <Button aria-label={`下载 ${document.name}`} size="icon-sm" variant="ghost">
                    <Download />
                  </Button>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
