import { File, FileArchive, FileChartColumn, FileImage, FileText } from "lucide-react";

export type FileKind = "document" | "spreadsheet" | "design" | "pdf" | "archive";
export type FileManagerView = "grid" | "list";

export const fileIcons = {
  archive: FileArchive,
  design: FileImage,
  document: FileText,
  pdf: File,
  spreadsheet: FileChartColumn,
} satisfies Record<FileKind, typeof File>;

export const fileKindLabels: Record<FileKind, string> = {
  archive: "压缩包",
  design: "设计文件",
  document: "文档",
  pdf: "PDF",
  spreadsheet: "电子表格",
};

export interface FileManagerFolder {
  id: string;
  name: string;
  fileCount: number;
  size: string;
  updatedAt: string;
}

export interface FileManagerFile {
  id: string;
  name: string;
  kind: FileKind;
  size: string;
  owner: string;
  ownerInitials: string;
  modifiedAt: string;
  shared: boolean;
  starred: boolean;
}

export const folders: FileManagerFolder[] = [
  {
    id: "brand-assets",
    name: "品牌素材",
    fileCount: 24,
    size: "1.8 GB",
    updatedAt: "12 分钟前",
  },
  {
    id: "product-design",
    name: "产品设计",
    fileCount: 38,
    size: "4.6 GB",
    updatedAt: "昨天",
  },
  {
    id: "legal-documents",
    name: "法律文件",
    fileCount: 16,
    size: "840 MB",
    updatedAt: "7月29日",
  },
  {
    id: "research",
    name: "研究资料",
    fileCount: 11,
    size: "620 MB",
    updatedAt: "7月27日",
  },
  {
    id: "marketing",
    name: "市场营销",
    fileCount: 29,
    size: "2.3 GB",
    updatedAt: "7月25日",
  },
  {
    id: "team-resources",
    name: "团队资源",
    fileCount: 18,
    size: "1.2 GB",
    updatedAt: "7月22日",
  },
];

export const files: FileManagerFile[] = [
  {
    id: "product-roadmap",
    name: "2027 产品路线图.pdf",
    kind: "pdf",
    size: "8.4 MB",
    owner: "Arham Khan",
    ownerInitials: "AK",
    modifiedAt: "5 分钟前",
    shared: true,
    starred: true,
  },
  {
    id: "design-system",
    name: "设计系统基础.fig",
    kind: "design",
    size: "24.1 MB",
    owner: "Aiy",
    ownerInitials: "AY",
    modifiedAt: "2 小时前",
    shared: true,
    starred: false,
  },
  {
    id: "campaign-performance",
    name: "推广活动表现.xlsx",
    kind: "spreadsheet",
    size: "2.7 MB",
    owner: "Ammar Khan",
    ownerInitials: "AM",
    modifiedAt: "昨天",
    shared: false,
    starred: false,
  },
  {
    id: "research-notes",
    name: "客户调研笔记.docx",
    kind: "document",
    size: "1.2 MB",
    owner: "Aiy",
    ownerInitials: "AY",
    modifiedAt: "2026年7月29日",
    shared: true,
    starred: true,
  },
  {
    id: "release-assets",
    name: "发布素材.zip",
    kind: "archive",
    size: "186 MB",
    owner: "Arham Khan",
    ownerInitials: "AK",
    modifiedAt: "2026年7月28日",
    shared: false,
    starred: false,
  },
  {
    id: "handoff-checklist",
    name: "交接检查清单.pdf",
    kind: "pdf",
    size: "940 KB",
    owner: "Ammar Khan",
    ownerInitials: "AM",
    modifiedAt: "2026年7月26日",
    shared: true,
    starred: false,
  },
  {
    id: "quarterly-budget",
    name: "季度预算预测.xlsx",
    kind: "spreadsheet",
    size: "3.8 MB",
    owner: "Arham Khan",
    ownerInitials: "AK",
    modifiedAt: "2026年7月24日",
    shared: true,
    starred: false,
  },
  {
    id: "mobile-app-prototype",
    name: "移动应用原型.fig",
    kind: "design",
    size: "18.6 MB",
    owner: "Ammar Khan",
    ownerInitials: "AM",
    modifiedAt: "2026年7月23日",
    shared: true,
    starred: true,
  },
  {
    id: "partnership-agreement",
    name: "合作协议.docx",
    kind: "document",
    size: "620 KB",
    owner: "Ammar Khan",
    ownerInitials: "AM",
    modifiedAt: "2026年7月21日",
    shared: false,
    starred: false,
  },
  {
    id: "product-launch-brief",
    name: "产品发布简报.pdf",
    kind: "pdf",
    size: "4.2 MB",
    owner: "Arham Khan",
    ownerInitials: "AK",
    modifiedAt: "2026年7月19日",
    shared: true,
    starred: false,
  },
  {
    id: "brand-exports",
    name: "品牌素材导出.zip",
    kind: "archive",
    size: "72 MB",
    owner: "Arham Khan",
    ownerInitials: "AK",
    modifiedAt: "2026年7月17日",
    shared: false,
    starred: false,
  },
];
