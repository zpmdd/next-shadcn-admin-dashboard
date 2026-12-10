import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Studio Admin",
  url: "https://studio-admin.arhamkhnz.com",
  repository: "https://github.com/arhamkhnz/next-shadcn-admin-dashboard",
  version: packageJson.version,
  copyright: `© ${currentYear}, Studio Admin.`,
  meta: {
    title: "Studio Admin 开源后台看板",
    description:
      "采用 MIT 许可的 shadcn/ui 后台模板，内含 25 个以上的页面，提供 Radix UI、Base UI、React Aria 和 TanStack Start 版本。",
  },
};
