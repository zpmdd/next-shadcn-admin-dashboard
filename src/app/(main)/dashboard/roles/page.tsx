import type { Metadata } from "next";

import { Roles } from "./_components/roles";
import { roles } from "./_components/roles-table/data";

export const metadata: Metadata = {
  title: "角色与权限 · Studio Admin",
  description: "查看访问级别并管理角色与权限。",
  alternates: {
    canonical: "/dashboard/roles",
  },
};

export default function Page() {
  return <Roles roles={roles} />;
}
