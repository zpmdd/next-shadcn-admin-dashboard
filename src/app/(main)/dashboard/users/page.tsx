import type { Metadata } from "next";

import { pageUser } from "@/server/auth";
import { listUsers } from "@/server/directory";

import { RestrictedAccess } from "../_components/restricted-access";
import { Users } from "./_components/users";

export const metadata: Metadata = {
  title: "用户管理 · Studio Admin",
  description: "浏览、筛选和管理用户账号。",
  alternates: {
    canonical: "/dashboard/users",
  },
};

export default async function Page() {
  const user = await pageUser("/dashboard/users");
  if (!user.viewDirectory) return <RestrictedAccess />;
  const users = await listUsers();
  return <Users users={users} />;
}
