import {
  Banknote,
  Bitcoin,
  Calendar,
  ChartBar,
  CheckSquare,
  ContactRound,
  Fingerprint,
  FolderOpen,
  Forklift,
  Gauge,
  GraduationCap,
  HeartPulse,
  Hotel,
  Kanban,
  LayoutDashboard,
  ListTodo,
  Lock,
  type LucideIcon,
  Mail,
  MessageSquare,
  Package,
  ReceiptText,
  ScanBarcode,
  Server,
  ShoppingBag,
  SquareArrowUpRight,
  Stethoscope,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";

export type NavBadge = "new" | "updated" | "soon";

export interface NavSubItem {
  id: string;
  title: string;
  url: string;
  icon?: LucideIcon;
  badge?: NavBadge;
  disabled?: boolean;
  newTab?: boolean;
}

interface NavItemBase {
  id: string;
  title: string;
  icon?: LucideIcon;
  badge?: NavBadge;
  disabled?: boolean;
  newTab?: boolean;
}

export interface NavMainLinkItem extends NavItemBase {
  url: string;
  subItems?: never;
}

export interface NavMainParentItem extends NavItemBase {
  subItems: NavSubItem[];
}

export type NavMainItem = NavMainLinkItem | NavMainParentItem;

export interface NavGroup {
  id: number;
  label?: string;
  items: NavMainItem[];
}

export const sidebarItems: NavGroup[] = [
  {
    id: 1,
    label: "数据看板",
    items: [
      {
        id: "default",
        title: "总览",
        url: "/dashboard/default",
        icon: LayoutDashboard,
      },
      {
        id: "crm",
        title: "CRM",
        url: "/dashboard/crm",
        icon: ChartBar,
      },
      {
        id: "finance",
        title: "财务",
        url: "/dashboard/finance",
        icon: Banknote,
      },
      {
        id: "analytics",
        title: "数据分析",
        url: "/dashboard/analytics",
        icon: Gauge,
      },
      {
        id: "productivity",
        title: "工作效率",
        url: "/dashboard/productivity",
        icon: ListTodo,
      },
      {
        id: "ecommerce",
        title: "电商",
        url: "/dashboard/ecommerce",
        icon: ShoppingBag,
      },
      {
        id: "academy",
        title: "教学",
        url: "/dashboard/academy",
        icon: GraduationCap,
      },
      {
        id: "logistics",
        title: "物流",
        url: "/dashboard/logistics",
        icon: Forklift,
      },
      {
        id: "infrastructure",
        title: "基础设施",
        url: "/dashboard/infrastructure",
        icon: Server,
      },
      {
        id: "file-manager",
        title: "文件管理",
        url: "/dashboard/file-manager",
        icon: FolderOpen,
      },
      {
        id: "patient-monitoring",
        title: "患者监测",
        url: "/dashboard/patient-monitoring",
        icon: HeartPulse,
      },
      {
        id: "crypto",
        title: "加密资产",
        url: "/dashboard/crypto",
        icon: Bitcoin,
        badge: "new",
      },
      {
        id: "healthcare",
        title: "医疗",
        url: "/dashboard/coming-soon",
        icon: Stethoscope,
        badge: "soon",
        disabled: true,
      },
      {
        id: "pos",
        title: "收银",
        url: "/dashboard/coming-soon",
        icon: ScanBarcode,
        badge: "soon",
        disabled: true,
      },
      {
        id: "hr",
        title: "人力资源",
        url: "/dashboard/hr",
        icon: ContactRound,
        badge: "new",
      },
      {
        id: "restaurant",
        title: "餐饮",
        url: "/dashboard/coming-soon",
        icon: UtensilsCrossed,
        badge: "soon",
        disabled: true,
      },
      {
        id: "hotel",
        title: "酒店",
        url: "/dashboard/coming-soon",
        icon: Hotel,
        badge: "soon",
        disabled: true,
      },
    ],
  },
  {
    id: 2,
    label: "页面",
    items: [
      {
        id: "products",
        title: "商品",
        url: "/dashboard/products",
        icon: Package,
        badge: "new",
      },
      {
        id: "email",
        title: "邮箱",
        url: "/dashboard/mail",
        icon: Mail,
      },
      {
        id: "chat",
        title: "聊天",
        url: "/dashboard/chat",
        icon: MessageSquare,
      },
      {
        id: "calendar",
        title: "日历",
        url: "/dashboard/calendar",
        icon: Calendar,
      },
      {
        id: "kanban",
        title: "看板任务",
        url: "/dashboard/kanban",
        icon: Kanban,
        badge: "updated",
      },
      {
        id: "tasks",
        title: "任务",
        url: "/dashboard/tasks",
        icon: CheckSquare,
      },
      {
        id: "invoice",
        title: "发票",
        url: "/dashboard/invoice",
        icon: ReceiptText,
      },
      {
        id: "profile",
        title: "个人资料",
        url: "/dashboard/profile",
        icon: UserRound,
      },
      {
        id: "users",
        title: "用户",
        url: "/dashboard/users",
        icon: Users,
      },
      {
        id: "roles",
        title: "角色",
        url: "/dashboard/roles",
        icon: Lock,
      },
      {
        id: "authentication",
        title: "身份验证",
        icon: Fingerprint,
        subItems: [
          { id: "auth-login-v1", title: "登录 v1", url: "/auth/v1/login", newTab: true },
          { id: "auth-login-v2", title: "登录 v2", url: "/auth/v2/login", newTab: true },
          { id: "auth-register-v1", title: "注册 v1", url: "/auth/v1/register", newTab: true },
          { id: "auth-register-v2", title: "注册 v2", url: "/auth/v2/register", newTab: true },
        ],
      },
    ],
  },
  {
    id: 3,
    label: "旧版",
    items: [
      {
        id: "legacy-dashboards",
        title: "数据看板",
        subItems: [
          { id: "legacy-default", title: "总览 v1", url: "/dashboard/default-v1" },
          { id: "legacy-crm", title: "CRM v1", url: "/dashboard/crm-v1" },
          { id: "legacy-finance", title: "财务 v1", url: "/dashboard/finance-v1" },
          { id: "legacy-analytics", title: "数据分析 v1", url: "/dashboard/analytics-v1" },
        ],
      },
    ],
  },
  {
    id: 4,
    label: "其他",
    items: [
      {
        id: "others",
        title: "其他",
        url: "/dashboard/coming-soon",
        icon: SquareArrowUpRight,
        badge: "soon",
        disabled: true,
      },
    ],
  },
];
