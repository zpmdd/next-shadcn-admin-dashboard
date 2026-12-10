# 参与 Studio Admin 中文版维护

中文界面、文档和验收修复集中在 `zpmdd/next-shadcn-admin-dashboard` 的 `codex/zh-cn` 分支。开发环境和首次克隆命令见[项目首页](README.md)。

## 修改位置

| 修改内容 | 目录 |
| --- | --- |
| 看板和管理页面 | `src/app/(main)/dashboard/<页面>/`，页面私有组件和示例数据在 `_components/` |
| 登录、注册、独立邮件和聊天页面 | `src/app/(main)/auth/`、`src/app/(main)/mail/`、`src/app/(main)/chat/` |
| 侧栏导航和公共界面 | `src/navigation/sidebar/`、`src/app/(main)/dashboard/_components/` |
| 共享状态的中文名称 | `src/lib/display-labels.ts` |
| 验收说明和截图 | `docs/zh-CN/` |

汉化时保留路由、表单字段、状态枚举及图表数据键。更改状态名称时，同时核对表格单元格、筛选选项和选中值。通用 UI 组件的定制在调用处完成，页面拆分和样式约定见[项目开发说明](AGENTS.md)。

## 提交改动

1. 从最新的 `codex/zh-cn` 建立工作分支。外部贡献者可先 fork 中文仓库，再把工作分支推到自己的 fork。
2. 用 `npm ci` 安装锁定版本的依赖。运行开发服务，从正常页面入口验证更改。涉及菜单、弹窗或表格时，在 Chrome 中分别检查桌面和手机宽度，记录实际操作与结果。
3. 将翻译、交互修复和文档按目的提交。提交说明可使用 `fix:`、`feat:` 或 `docs:` 前缀。仓库的提交钩子会生成主题预设，并让 Biome 检查暂存的代码。
4. 发起 PR 时，目标仓库选 `zpmdd/next-shadcn-admin-dashboard`，目标分支选 `codex/zh-cn`。说明受影响的页面、验证方式，并为可见的布局变化附上截图。

上游同步和合入后的检查项目见[中文维护与验收记录](docs/zh-CN/README.md#跟进上游更新)。向原作者提交通用改进时，可参考[上游英文贡献指南](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/blob/main/CONTRIBUTING.md)。
