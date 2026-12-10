"use client";
import Link from "next/link";

import { LogIn, LogOut } from "lucide-react";
import { toast } from "sonner";

import {
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { apiRequest } from "@/lib/api-client";
import { displayLabel } from "@/lib/display-labels";
import type { SessionUser } from "@/server/auth";
export function AccountMenuItems({ user }: { user: SessionUser | null }) {
  return (
    <>
      <DropdownMenuLabel className="grid min-w-0 gap-1">
        <span className="truncate">{user?.name ?? "访客"}</span>
        <span className="text-muted-foreground truncate font-normal">
          {user ? `${user.email} · ${displayLabel(user.role)}` : "尚未登录"}
        </span>
      </DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        {user ? (
          <DropdownMenuItem
            onSelect={async () => {
              try {
                await apiRequest("/api/auth/session", { method: "DELETE" });
                window.location.assign("/auth/v1/login");
              } catch (err) {
                toast.error(err instanceof Error ? err.message : "退出失败。");
              }
            }}
          >
            <LogOut />
            退出登录
          </DropdownMenuItem>
        ) : (
          <DropdownMenuItem asChild>
            <Link href="/auth/v1/login">
              <LogIn />
              登录账号
            </Link>
          </DropdownMenuItem>
        )}
      </DropdownMenuGroup>
    </>
  );
}
