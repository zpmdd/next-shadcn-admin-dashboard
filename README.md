# Studio Admin 简体中文版

基于 Studio Admin 的 Radix UI 版本，使用 Next.js、React、TypeScript、Tailwind CSS 和 shadcn/ui。这个 fork 在 `codex/zh-cn` 分支维护简体中文界面，涵盖数据看板、管理页面、表单提示、图表和移动端菜单。

![中文版业务总览](docs/zh-CN/desktop-light.jpg)

## 本地运行

本地验证环境为 Node.js 26.8.2 和 npm 11.19.1。首次预览使用仓库附带的演示数据，无需配置数据库。

```sh
git clone --branch codex/zh-cn https://github.com/zpmdd/next-shadcn-admin-dashboard.git
cd next-shadcn-admin-dashboard
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3301
```

服务启动后打开[本地业务总览](http://127.0.0.1:3301/dashboard/default)。顶部可搜索页面和切换主题，左侧导航可进入 CRM、财务、数据分析、电商、物流、人力资源以及商品、任务、发票等页面。

## 数据与演示行为

- 业务示例来自页面目录中的 TypeScript 和 JSON 文件。商品编辑和复制保存在当前页面状态中，重新加载后恢复示例数据。新增商品抽屉用于校验表单。
- 登录和注册页会在页面通知里显示所填字段，包括密码。预览这两个表单时请使用虚构信息。
- 要将商品、客户和订单持久化，推荐 PostgreSQL。给已有业务系统加看板时，也可以从 Next.js 服务端接入现有 API 或报表视图。具体取舍和首个接入页面见[数据库接入建议](docs/zh-CN/database.md)。

## 维护文档

| 文档 | 用途 |
| --- | --- |
| [中文维护与验收记录](docs/zh-CN/README.md) | 本地启动、上游同步命令、Chrome 操作步骤和实测截图 |
| [贡献指南](CONTRIBUTING.md) | 代码目录、汉化约定、提交方式和 PR 目标分支 |
| [数据库接入建议](docs/zh-CN/database.md) | 现有数据来源、PostgreSQL 选型和商品页接入顺序 |

## 上游与许可

原作者为 Mohammed Arham Khan，项目采用 MIT 许可。上游英文说明保留了模板的完整功能清单、其他组件版本、历史分支和部署入口。[上游英文 README](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/main/README.md) · [原版在线演示](https://studio-admin.arhamkhnz.com/) · [MIT 许可证](LICENSE)
