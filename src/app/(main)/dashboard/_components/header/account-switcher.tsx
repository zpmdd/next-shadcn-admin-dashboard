"use client";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { getInitials } from "@/lib/utils";
import type { SessionUser } from "@/server/auth";

import { AccountMenuItems } from "./account-menu-items";
export function AccountSwitcher({ user }: { user: SessionUser | null }) {
  const name = user?.name ?? "访客";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`打开账户菜单，当前为 ${name}`}
        className="focus-visible:outline-ring rounded-lg"
      >
        <Avatar className="size-8 rounded-lg">
          <AvatarFallback>{getInitials(name)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="max-w-72 min-w-56 rounded-lg" side="bottom" align="end" sideOffset={4}>
        <AccountMenuItems user={user} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
