# Studio Admin 简体中文版

基于 Studio Admin 的 Radix UI 版本，使用 Next.js、React、TypeScript、Tailwind CSS 和 shadcn/ui。这个 fork 在 `codex/zh-cn` 分支维护简体中文界面，涵盖数据看板、管理页面、表单提示、图表和移动端菜单。

![中文版业务总览](docs/zh-CN/desktop-light.jpg)

## 本地运行

本地验证环境为 Node.js 26.8.2、npm 11.19.1 和 PostgreSQL 17。以下命令创建专用本地数据库、导入演示数据，并生成管理员账号。

```sh
git clone --branch codex/zh-cn https://github.com/zpmdd/next-shadcn-admin-dashboard.git
cd next-shadcn-admin-dashboard
npm ci
npm run db:local
npm run db:migrate
npm run db:seed
npm run db:admin
npm run dev -- --hostname 127.0.0.1 --port 3301
```

服务启动后打开[本地业务总览](http://127.0.0.1:3301/dashboard/default)。顶部可搜索页面和切换主题，左侧导航可进入 CRM、财务、数据分析、电商、物流、人力资源以及商品、任务、发票等页面。

## 业务数据

- 在[商品管理](http://127.0.0.1:3301/dashboard/products)中新增、编辑或复制商品后，刷新页面即可核对保存结果。中文搜索、分类、状态和分页均在 PostgreSQL 中查询。
- [电商看板](http://127.0.0.1:3301/dashboard/ecommerce)支持创建订单、查看成交明细、登记收款、按时段汇总、查看实时库存与累计热销榜。原模板的流量、渠道和评价示例单独标注。
- 邮箱登录、注册和退出使用服务端会话。首次管理员凭据的本地路径由 `db:admin` 输出。自行注册的账号可查看商品，管理员可写入业务数据和查看用户、角色目录。
- 配置已有 PostgreSQL、查看表结构、调用 API 和运行联调测试的步骤见[数据库与业务接口](docs/zh-CN/database.md)。

## 维护文档

| 文档 | 用途 |
| --- | --- |
| [中文维护与验收记录](docs/zh-CN/README.md) | 本地启动、上游同步命令、Chrome 操作步骤和实测截图 |
| [贡献指南](CONTRIBUTING.md) | 代码目录、汉化约定、提交方式和 PR 目标分支 |
| [数据库与业务接口](docs/zh-CN/database.md) | 初次建库、权限、数据口径、API 和联调测试 |

## 上游与许可

原作者为 Mohammed Arham Khan，项目采用 MIT 许可。上游英文说明保留了模板的完整功能清单、其他组件版本、历史分支和部署入口。[上游英文 README](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/main/README.md) · [原版在线演示](https://studio-admin.arhamkhnz.com/) · [MIT 许可证](LICENSE)
