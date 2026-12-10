import type { Metadata } from "next";

import { users } from "./_components/data";
import { Users } from "./_components/users";

export const metadata: Metadata = {
  title: "用户管理 · Studio Admin",
  description: "浏览、筛选和管理用户账号。",
  alternates: {
    canonical: "/dashboard/users",
  },
};

export default function Page() {
  return <Users users={users} />;
}
