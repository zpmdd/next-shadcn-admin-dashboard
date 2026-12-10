"use client";

import {
  Building2,
  Calendar,
  CheckCircle2,
  Globe,
  Link,
  Mail,
  MapPin,
  Monitor,
  MoreHorizontal,
  Phone,
  PhoneCall,
  Tag,
  UserRound,
  X,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { displayLabel } from "@/lib/display-labels";
import { getInitials } from "@/lib/utils";

import type { Contact } from "./data";

interface ChatProfileDetailsProps {
  contact: Contact;
  onClose?: () => void;
}

export function ChatProfileDetails({ contact, onClose }: ChatProfileDetailsProps) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-4 overflow-y-auto p-4">
      <div className="flex items-start gap-3">
        <Avatar size="lg" className="shrink-0">
          <AvatarFallback className="bg-background">{getInitials(contact.name)}</AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="truncate leading-5 font-medium">{contact.name}</div>
          <div className="text-muted-foreground truncate text-xs">{displayLabel(contact.role)}</div>
        </div>

        <Button variant="ghost" size="icon-sm" aria-label="关闭资料" onClick={onClose}>
          <X />
        </Button>
      </div>

      <div className="flex gap-2">
        <Button size="icon-sm" variant="ghost" aria-label="邮箱">
          <Mail className="size-3.5" />
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label="通话">
          <PhoneCall className="size-3.5" />
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label="日程">
          <Calendar className="size-3.5" />
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label="复制链接">
          <Link className="size-3.5" />
        </Button>
        <Button size="icon-sm" variant="ghost" aria-label="更多">
          <MoreHorizontal className="size-3.5" />
        </Button>
      </div>

      <Tabs defaultValue="details">
        <TabsList variant="line" className="w-full justify-between border-b px-0 **:data-[slot=tabs-trigger]:flex-1">
          <TabsTrigger value="details">详情</TabsTrigger>
          <TabsTrigger value="files">文件</TabsTrigger>
          <TabsTrigger value="activity">动态</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Mail className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">邮箱</span>
            <span className="ml-auto truncate text-sm">{contact.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">电话</span>
            <span className="ml-auto truncate text-sm">{contact.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">网站</span>
            <span className="ml-auto truncate text-sm">{contact.website}</span>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Building2 className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">公司</span>
            <span className="ml-auto truncate text-sm">{contact.company}</span>
          </div>
          <div className="flex items-center gap-2">
            <UserRound className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">角色</span>
            <span className="ml-auto truncate text-sm">{displayLabel(contact.role)}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">阶段</span>
            <Badge variant="secondary" className="ml-auto">
              {displayLabel(contact.status)}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">合格起始时间</span>
            <span className="ml-auto truncate text-sm">{contact.qualifiedAt}</span>
          </div>
          <div className="flex items-center gap-2">
            <Monitor className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">时区</span>
            <span className="ml-auto truncate text-sm">{contact.timezone}</span>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-3 text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">位置</span>
            <span className="ml-auto truncate text-sm">{contact.location}</span>
          </div>
          <div className="flex items-start gap-2">
            <Tag className="text-muted-foreground size-4 shrink-0" />
            <span className="text-muted-foreground text-sm">标签</span>
            <div className="ml-auto flex flex-wrap justify-end gap-1">
              {contact.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {displayLabel(tag)}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
