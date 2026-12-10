interface PersonReference {
  name: string;
  role: string;
  initials: string;
}

export interface ProfileDocument {
  id: string;
  name: string;
  category: string;
  updatedAt: string;
  status: "Signed" | "Current";
  isRestricted: boolean;
}

export interface ProfileRecord {
  name: string;
  preferredName: string;
  legalName: string;
  pronouns: string;
  initials: string;
  avatar: string;
  engagementStatus: "Active";
  jobTitle: string;
  jobLevel: string;
  department: string;
  team: string;
  currentProject: string;
  workEmail: string;
  personalEmail: string;
  workPhone: string;
  workplace: string;
  timeZone: string;
  contractorId: string;
  startDate: string;
  engagementLength: string;
  employmentType: string;
  weeklyHours: string;
  schedule: string;
  contractingEntity: string;
  noticePeriod: string;
  dateOfBirth: string;
  address: string;
  emergencyContact: string;
  emergencyPhone: string;
  manager: PersonReference;
  bio: string;
  leavePolicy: string;
  annualLeaveAllowance: string;
  remainingLeave: string;
  carriedOverLeave: string;
  usedLeave: string;
  scheduledLeave: string;
  pendingLeaveRequests: string;
  leaveYear: string;
  nextLeave: string;
  lastWorkingDay: string;
  updatedBy: string;
  updatedAt: string;
  documents: ProfileDocument[];
}

export const profile: ProfileRecord = {
  name: "Arham Khan",
  preferredName: "Arham",
  legalName: "Arham Khan",
  pronouns: "他",
  initials: "AK",
  avatar: "https://avatars.githubusercontent.com/u/43849669",
  engagementStatus: "Active",
  jobTitle: "软件工程师",
  jobLevel: "高级",
  department: "Product",
  team: "Product",
  currentProject: "自动投标助手",
  workEmail: "hello@arhamkhnz.com",
  personalEmail: "arhamkhnz@gmail.com",
  workPhone: "+1 (415) 555-0148",
  workplace: "远程办公",
  timeZone: "UTC+5:30",
  contractorId: "WS-2301",
  startDate: "2022年3月18日",
  engagementLength: "4 年 4 个月",
  employmentType: "承包人员",
  weeklyHours: "40 小时",
  schedule: "周一至周五 · 09:00–17:30",
  contractingEntity: "Studio Technologies Pte. Ltd.",
  noticePeriod: "30 天",
  dateOfBirth: "1993年9月9日",
  address: "1842 Valencia Street, San Francisco, CA 94110",
  emergencyContact: "Ammar K. · 兄弟",
  emergencyPhone: "+1 (510) 555-0177",
  manager: {
    name: "Pravi K.",
    role: "产品负责人",
    initials: "PK",
  },
  bio: "Arham 是产品团队的软件工程师，负责招投标管理软件及自动投标助手。他的工作覆盖商机发现、需求分析、文档准备、合规检查、定价和提交，并致力于把复杂招投标流程做成稳定易用的产品。",
  leavePolicy: "合同休假额度",
  annualLeaveAllowance: "25 天",
  remainingLeave: "18 天",
  carriedOverLeave: "0 天",
  usedLeave: "7 天",
  scheduledLeave: "5 天",
  pendingLeaveRequests: "0",
  leaveYear: "2026年1月1日至12月31日",
  nextLeave: "2026年8月24日至28日",
  lastWorkingDay: "2026年10月3日",
  updatedBy: "Arham Khan",
  updatedAt: "2026年8月8日",
  documents: [
    {
      id: "doc-1",
      name: "承包合同",
      category: "Contract",
      updatedAt: "2022年3月18日",
      status: "Signed",
      isRestricted: false,
    },
    {
      id: "doc-2",
      name: "保密协议",
      category: "Compliance",
      updatedAt: "2022年3月18日",
      status: "Signed",
      isRestricted: true,
    },
    {
      id: "doc-4",
      name: "信息安全政策确认书",
      category: "Policy",
      updatedAt: "2026年1月8日",
      status: "Current",
      isRestricted: false,
    },
  ],
};
