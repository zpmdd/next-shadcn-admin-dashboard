export const analyticsPeriods = [
  { value: "last-7-days", label: "最近 7 天" },
  { value: "last-4-weeks", label: "最近 4 周" },
  { value: "last-3-months", label: "最近 3 个月" },
  { value: "year-to-date", label: "今年至今" },
] as const;

export type AnalyticsPeriod = (typeof analyticsPeriods)[number]["value"];

export function getAnalyticsPeriod(value: string | string[] | undefined): AnalyticsPeriod {
  return analyticsPeriods.find((period) => period.value === value)?.value ?? "last-4-weeks";
}
