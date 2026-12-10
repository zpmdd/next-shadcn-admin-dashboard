import { setDate, setHours, setMinutes, startOfMonth } from "date-fns";

const monthStart = startOfMonth(new Date());
const currentYear = new Date().getFullYear();
const d = (day: number) => setDate(monthStart, day);
const dt = (day: number, hour: number, min = 0) => setMinutes(setHours(setDate(monthStart, day), hour), min);

export const demoEvents = [
  { title: "月度规划", start: dt(1, 9, 30), end: dt(1, 10, 30) },
  { title: "设计评审", start: dt(3, 11), end: dt(3, 12) },
  { title: "客户沟通", start: dt(4, 15), end: dt(4, 15, 45) },
  { title: "产品工作坊", start: d(7), end: d(9), allDay: true },
  { groupId: "standup", title: "团队站会", start: dt(9, 10) },
  { title: "财务同步会", start: dt(10, 14, 30), end: dt(10, 15) },
  { title: "专注时段", start: dt(12, 9), end: dt(12, 12), display: "background" },
  { title: "迭代计划会", start: dt(15, 9, 30), end: dt(15, 11) },
  { groupId: "standup", title: "团队站会", start: dt(16, 10) },
  { title: "运维交接", start: dt(18, 16), end: dt(18, 16, 45) },
  { title: "季度报告截止", start: d(24), allDay: true },
  { title: "整理日", start: d(28), allDay: true },
  { title: "Arham Khan 的生日", start: new Date(currentYear, 8, 6), allDay: true },
];
