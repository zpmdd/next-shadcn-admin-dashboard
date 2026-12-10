import { CalendarDays, CircleCheck, Clock3 } from "lucide-react";

import { Separator } from "@/components/ui/separator";

import type { ProfileRecord } from "./profile-data";

export function ProfileStatusSidebar({ profile }: { profile: ProfileRecord }) {
  return (
    <aside>
      <div className="flex flex-col gap-4">
        <h2 className="font-heading text-sm font-medium">记录状态</h2>
        <div className="flex items-start gap-2">
          <CircleCheck aria-hidden="true" className="text-muted-foreground mt-0.5 size-4" />
          <div>
            <p className="text-sm font-medium">在职承包人员</p>
            <p className="text-muted-foreground text-xs">合同与访问权限有效</p>
          </div>
        </div>
        <p className="text-muted-foreground text-xs">
          已更新 {profile.updatedAt} 由 {profile.updatedBy}
        </p>
      </div>

      <Separator className="my-4" />

      <div className="flex flex-col gap-3">
        <h2 className="font-heading text-sm font-medium">即将举行的活动</h2>
        <div className="flex flex-col">
          <div className="flex gap-3 py-2.5">
            <CalendarDays aria-hidden="true" className="text-muted-foreground mt-0.5 size-4" />
            <div>
              <p className="text-sm font-medium">休假</p>
              <p className="text-muted-foreground text-xs">{profile.nextLeave}</p>
            </div>
          </div>
          <Separator />
          <div className="flex gap-3 py-2.5">
            <Clock3 aria-hidden="true" className="text-muted-foreground mt-0.5 size-4" />
            <div>
              <p className="text-sm font-medium">最后工作日</p>
              <p className="text-muted-foreground text-xs">{profile.lastWorkingDay}</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
