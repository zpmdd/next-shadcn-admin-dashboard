import type { Metadata } from "next";

import { pageUser } from "@/server/auth";
import { listRoles } from "@/server/directory";

import { RestrictedAccess } from "../_components/restricted-access";
import { Roles } from "./_components/roles";

export const metadata: Metadata = {
  title: "角色与权限 · Studio Admin",
  description: "查看访问级别并管理角色与权限。",
  alternates: {
    canonical: "/dashboard/roles",
  },
};

export default async function Page() {
  const user = await pageUser("/dashboard/roles");
  if (!user.viewDirectory) return <RestrictedAccess />;
  const roles = await listRoles();
  return <Roles roles={roles} />;
}
