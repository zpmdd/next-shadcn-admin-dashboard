import type { Metadata } from "next";

import { Chat } from "./_components/chat";
import { conversations } from "./_components/data";

export const metadata: Metadata = {
  title: "聊天 · Studio Admin",
  description: "搜索会话、查看消息、添加内部备注并浏览联系人信息。",
  alternates: {
    canonical: "/chat",
  },
};

export default function Page() {
  return <Chat conversations={conversations} />;
}
