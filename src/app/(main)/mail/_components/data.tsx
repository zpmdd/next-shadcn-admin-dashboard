import { Archive, CircleHelp, File, Inbox, Keyboard, type LucideIcon, Send, Star, Trash2 } from "lucide-react";
import { siFigma, siGoogledocs, siGooglephotos } from "simple-icons";

const arhamKhan = {
  name: "Arham Khan",
  email: "hello@arhamkhnz.com",
};

const weblabsStudio = {
  name: "Weblabs Studio",
  email: "contact@weblabs.studio",
};

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();
const hoursAgo = (hours: number) => minutesAgo(hours * 60);
const daysAgo = (days: number) => hoursAgo(days * 24);

export type Recipient = {
  name: string;
  email: string;
};

export type Attachment = {
  id: string;
  name: string;
  size: string;
  icon: typeof siFigma;
};

export type Mail = {
  id: string;
  accountId: number;
  from: Recipient;
  to: Recipient[];
  cc?: Recipient[];
  subject: string;
  body: string;
  receivedAt: string;
  folder: "inbox" | "drafts" | "sent" | "archive" | "trash";
  isRead: boolean;
  isPinned: boolean;
  isPriority: boolean;
  labels: string[];
  attachments?: Attachment[];
  messageCount?: number;
};

export type MailNavItem = {
  id: string;
  title: string;
  label?: string;
  icon: LucideIcon;
  isActive: boolean;
};

type MailNavigation = {
  navMain: MailNavItem[];
  folders: MailNavItem[];
  navFooter: MailNavItem[];
};

export const mails: Mail[] = [
  {
    id: "6c84fb90-12c4-11e1-840d-7b25c5ee775a",
    accountId: 1,
    from: {
      name: "William Smith",
      email: "williamsmith@example.com",
    },
    to: [arhamKhan],
    cc: [weblabsStudio],
    subject: "明天开会",
    body: "你好，我们明天开个会讨论项目吧。我已经看过项目细节，有一些想法想和大家分享。我们需要对齐下一步工作，确保项目顺利推进。\n\n请提前准备你的问题或建议，期待会上交流。\n\n祝好，William",
    receivedAt: minutesAgo(24),
    folder: "inbox",
    isRead: true,
    isPinned: true,
    isPriority: true,
    labels: ["会议", "工作", "重要"],
    attachments: [
      {
        id: "studio-admin-fig",
        name: "studio-admin.fig",
        size: "21 MB",
        icon: siFigma,
      },
      {
        id: "features-docx",
        name: "features.docx",
        size: "3.7 MB",
        icon: siGoogledocs,
      },
      {
        id: "preview-png",
        name: "preview.png",
        size: "2.3 MB",
        icon: siGooglephotos,
      },
    ],
  },
  {
    id: "110e8400-e29b-11d4-a716-446655440000",
    accountId: 2,
    from: {
      name: "Alice Smith",
      email: "alicesmith@example.com",
    },
    to: [weblabsStudio],
    subject: "回复：项目进展",
    body: "谢谢你发来的项目进展。报告我已经看过了，团队取得了很好的成绩，感谢大家的努力。\n\n我有几条小建议，已放在附件里。\n\n我们下次会议再讨论，继续保持。\n\n祝好，Alice",
    receivedAt: hoursAgo(2),
    folder: "inbox",
    isRead: true,
    isPinned: true,
    isPriority: false,
    labels: ["工作", "重要"],
    attachments: [
      {
        id: "project-notes-docx",
        name: "project-notes.docx",
        size: "1.8 MB",
        icon: siGoogledocs,
      },
    ],
    messageCount: 3,
  },
  {
    id: "3e7c3f6d-bdf5-46ae-8d90-171300f27ae2",
    accountId: 1,
    from: {
      name: "Bob Johnson",
      email: "bobjohnson@example.com",
    },
    to: [arhamKhan],
    subject: "周末计划",
    body: "周末有安排吗？我想去附近的山里徒步，我们有一阵子没一起做户外活动了。\n\n有兴趣的话告诉我，我们一起商量路线。去大自然放松一下也不错。\n\n期待你的回复。\n\nBob",
    receivedAt: daysAgo(1),
    folder: "inbox",
    isRead: true,
    isPinned: true,
    isPriority: false,
    labels: ["个人"],
  },
  {
    id: "61c35085-72d7-42b4-8d62-738f700d4b92",
    accountId: 1,
    from: {
      name: "Emily Davis",
      email: "emilydavis@example.com",
    },
    to: [arhamKhan],
    subject: "回复：预算问题",
    body: "关于即将启动的项目预算，我有个问题，资源分配似乎存在出入。\n\n我看过预算报告，发现有几项开支可以优化，同时兼顾项目质量。\n\n详细分析已经附上了，我们在下次会议讨论。\n\n谢谢，Emily",
    receivedAt: daysAgo(2),
    folder: "inbox",
    isRead: false,
    isPinned: true,
    isPriority: true,
    labels: ["工作", "预算"],
    attachments: [
      {
        id: "budget-analysis-docx",
        name: "budget-analysis.docx",
        size: "2.1 MB",
        icon: siGoogledocs,
      },
    ],
    messageCount: 2,
  },
  {
    id: "8f7b5db9-d935-4e42-8e05-1f1d0a3dfb97",
    accountId: 2,
    from: {
      name: "Michael Wilson",
      email: "michaelwilson@example.com",
    },
    to: [weblabsStudio],
    subject: "重要通知",
    body: "我想在团队会上宣布一项重要调整，涉及即将发布产品的策略。我们收到了测试用户的反馈，准备调整方案，让产品更符合客户需求。\n\n这项调整对项目很重要，期待和大家讨论。请提前准备你的看法。\n\nMichael",
    receivedAt: daysAgo(3),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: true,
    labels: ["会议", "工作", "重要"],
  },
  {
    id: "1f0f2c02-e299-40de-9b1d-86ef9e42126b",
    accountId: 1,
    from: {
      name: "Sarah Brown",
      email: "sarahbrown@example.com",
    },
    to: [arhamKhan],
    subject: "回复：方案反馈",
    body: "谢谢你对方案的反馈，很高兴你认为它有潜力。团队已逐项处理你提到的重点，现在项目有了更扎实的基础。\n\n已附上修订后的方案供你查看。\n\n如还有意见或建议，请告诉我。\n\n祝好，Sarah",
    receivedAt: daysAgo(5),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["工作"],
    attachments: [
      {
        id: "proposal-layout-fig",
        name: "proposal-layout.fig",
        size: "14 MB",
        icon: siFigma,
      },
    ],
  },
  {
    id: "17c0a96d-4415-42b1-8b4f-764efab57f66",
    accountId: 2,
    from: {
      name: "David Lee",
      email: "davidlee@example.com",
    },
    to: [weblabsStudio],
    cc: [arhamKhan],
    subject: "新项目构想",
    body: "我有一个新项目想和你讨论，计划把服务扩展到近几个月增长较快的细分市场。\n\n我已准备了详细方案，说明潜在收益和实施策略。\n\n这个项目可能会带来积极影响。我们约个会，看看它是否符合现有目标。\n\n祝好，David",
    receivedAt: daysAgo(8),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["会议", "工作", "重要"],
  },
  {
    id: "2f0130cb-39fc-44c4-bb3c-0a4337edaaab",
    accountId: 1,
    from: {
      name: "Olivia Wilson",
      email: "oliviawilson@example.com",
    },
    to: [arhamKhan],
    subject: "度假计划",
    body: "我们规划一下下个月的假期吧，你有什么想法？我在考虑去热带地区，整理了几个目的地供选择。\n\n我们也该休息一下了。请看看这些选项，告诉我你的偏好。\n\n确定后就可以提前安排，让旅程顺利一些。\n\nOlivia",
    receivedAt: daysAgo(12),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["个人"],
  },
  {
    id: "de305d54-75b4-431b-adb2-eb6b9e546014",
    accountId: 2,
    from: {
      name: "James Martin",
      email: "jamesmartin@example.com",
    },
    to: [weblabsStudio],
    subject: "回复：会议注册",
    body: "我已经完成下个月的会议注册。这次活动有不少交流机会，我期待参加各场议程并认识行业同行。\n\n已附上会议日程供参考。\n\n如果有希望我重点了解的主题或场次，请告诉我。\n\n祝好，James",
    receivedAt: daysAgo(18),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["工作", "会议"],
    attachments: [
      {
        id: "conference-schedule-png",
        name: "conference-schedule.png",
        size: "860 KB",
        icon: siGooglephotos,
      },
    ],
  },
  {
    id: "7dd90c63-00f6-40f3-bd87-5060a24e8ee7",
    accountId: 1,
    from: {
      name: "Sophia White",
      email: "sophiawhite@example.com",
    },
    to: [arhamKhan],
    subject: "团队聚餐",
    body: "下周一起聚餐庆祝项目进展吧。我们完成了几个重要里程碑，值得感谢大家的努力。\n\n我已经订好餐厅。请确认你能否参加，并告知饮食偏好。\n\n期待和大家一起度过愉快的晚上。\n\nSophia",
    receivedAt: daysAgo(24),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["会议", "工作"],
  },
  {
    id: "99a88f78-3eb4-4d87-87b7-7b15a49a0a05",
    accountId: 2,
    from: {
      name: "Daniel Johnson",
      email: "danieljohnson@example.com",
    },
    to: [weblabsStudio],
    subject: "征求反馈",
    body: "想听听你对最新项目交付物的意见。项目取得了很大进展，你的建议能帮助我们确认方向。\n\n交付材料已附上，我尤其想了解还有哪些地方可以提高质量或效率。\n\n感谢你抽时间审阅。\n\nDaniel",
    receivedAt: daysAgo(31),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["工作"],
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    accountId: 1,
    from: {
      name: "Ava Taylor",
      email: "avataylor@example.com",
    },
    to: [arhamKhan],
    subject: "回复：会议议程",
    body: "这是下周的会议议程，我列出了要讨论的主题和各项时长。\n\n如果还有补充议题或需要重点讨论的事项，请告诉我，我会加到议程里。\n\n期待会上交流。\n\nAva",
    receivedAt: daysAgo(45),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["会议", "工作"],
  },
  {
    id: "c1a0ecb4-2540-49c5-86f8-21e5ce79e4e6",
    accountId: 2,
    from: {
      name: "William Anderson",
      email: "williamanderson@example.com",
    },
    to: [weblabsStudio],
    subject: "产品发布进展",
    body: "产品发布按计划推进，我会在电话会上汇报。开发和市场团队都已取得明显进展。\n\n协调好各项工作有助于顺利发布。请提前准备问题或建议，方便会上讨论。\n\n祝好，William",
    receivedAt: daysAgo(62),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["会议", "工作", "重要"],
  },
  {
    id: "ba54eefd-4097-4949-99f2-2a9ae4d1a836",
    accountId: 1,
    from: {
      name: "Mia Harris",
      email: "miaharris@example.com",
    },
    to: [arhamKhan],
    subject: "回复：出行日程",
    body: "出行日程已收到，感谢你及时安排。行程和住宿我都核对过了，看起来没有问题。\n\n如果有值得一去的活动或景点，也欢迎推荐。\n\n期待这次旅程！\n\nMia",
    receivedAt: daysAgo(75),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["个人", "差旅"],
  },
  {
    id: "df09b6ed-28bd-4e0c-85a9-9320ec5179aa",
    accountId: 2,
    from: {
      name: "Ethan Clark",
      email: "ethanclark@example.com",
    },
    to: [weblabsStudio],
    subject: "团队建设活动",
    body: "我们为部门安排一次团队建设活动吧。团队协作与士气很重要，我调研了几种有趣的活动。\n\n请告诉我你的意见和可参加的时间，以便安排一场大家都能参与的活动。\n\nEthan",
    receivedAt: daysAgo(92),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["会议", "工作"],
  },
  {
    id: "d67c1842-7f8b-4b4b-9be1-1b3b1ab4611d",
    accountId: 1,
    from: {
      name: "Chloe Hall",
      email: "chloehall@example.com",
    },
    to: [arhamKhan],
    subject: "回复：预算审批",
    body: "项目预算已获财务部门批准，可以按计划推进。\n\n已附上最终预算供参考。请一起跟踪进度，确保项目按时并在预算范围内交付。\n\nChloe",
    receivedAt: daysAgo(118),
    folder: "inbox",
    isRead: true,
    isPinned: false,
    isPriority: false,
    labels: ["工作", "预算"],
  },
  {
    id: "6c9a7f94-8329-4d70-95d3-51f68c186ae1",
    accountId: 2,
    from: {
      name: "Samuel Turner",
      email: "samuelturner@example.com",
    },
    to: [weblabsStudio],
    subject: "周末徒步",
    body: "有人想周末一起去山里徒步吗？我们可以走几条风景好的路线，享受户外。\n\n我查了几条路线。有兴趣的话告诉我，我们再定具体安排。\n\nSamuel",
    receivedAt: daysAgo(145),
    folder: "inbox",
    isRead: false,
    isPinned: false,
    isPriority: false,
    labels: ["个人"],
  },
];

export const mailNavigation: MailNavigation = {
  navMain: [
    {
      id: "inbox",
      title: "收件箱",
      label: "18",
      icon: Inbox,
      isActive: true,
    },
    {
      id: "priority",
      title: "优先级",
      label: "3",
      icon: Star,
      isActive: false,
    },
  ],
  folders: [
    {
      id: "drafts",
      title: "草稿箱",
      label: "9",
      icon: File,
      isActive: false,
    },
    {
      id: "sent",
      title: "已发送",
      icon: Send,
      isActive: false,
    },
    {
      id: "archive",
      title: "归档",
      icon: Archive,
      isActive: false,
    },
    {
      id: "trash",
      title: "回收站",
      icon: Trash2,
      isActive: false,
    },
  ],
  navFooter: [
    {
      id: "help-feedback",
      title: "帮助与反馈",
      icon: CircleHelp,
      isActive: false,
    },
    {
      id: "keyboard-shortcuts",
      title: "键盘快捷键",
      icon: Keyboard,
      isActive: false,
    },
  ],
};

export const accounts = [
  {
    id: 1,
    label: "Arham Khan",
    email: "hello@arhamkhnz.com",
  },
  {
    id: 2,
    label: "Weblabs Studio",
    email: "contact@weblabs.studio",
  },
];
