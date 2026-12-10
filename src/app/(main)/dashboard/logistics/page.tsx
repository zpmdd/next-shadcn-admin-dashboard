import type { Metadata } from "next";

import { Logistics } from "./_components/logistics";

// Import this stylesheet in any page or component that renders country flag classes.
import "@/styles/flag-icons/flags.css";

export const metadata: Metadata = {
  title: "物流看板 · Studio Admin",
  description: "查看运单进度、配送状态、路线图、货物明细和运输信息。",
  alternates: {
    canonical: "/dashboard/logistics",
  },
};

export default function Page() {
  return <Logistics />;
}
