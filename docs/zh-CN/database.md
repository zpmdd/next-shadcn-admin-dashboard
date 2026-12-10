# 数据库接入建议

**新建业务系统时，推荐 PostgreSQL。** 商品、订单明细、客户、用户和角色之间有明确关联。唯一约束可防止重复 SKU，外键可约束订单明细引用的订单和商品，同一份业务数据也可以按日期和状态汇总为看板指标。[PostgreSQL 约束](https://www.postgresql.org/docs/current/ddl-constraints.html) · [聚合函数](https://www.postgresql.org/docs/current/functions-aggregate.html)

## 当前数据从哪里来

| 界面 | 当前行为 |
| --- | --- |
| 商品 | [商品列表](../../src/app/%28main%29/dashboard/products/_components/products.tsx)从演示数组初始化，编辑和复制在 React 状态中完成。[新增抽屉](../../src/app/%28main%29/dashboard/products/_components/add-product-drawer.tsx)负责表单校验。 |
| 订单和看板 | 电商订单来自[本地 JSON](../../src/app/%28main%29/dashboard/ecommerce/_components/recent-orders-table/data.json)。样例金额含美元符号，日期是未标明时区的字符串。接入真实数据时，金额与币种分别存储，交易时间按业务时区解释，再由界面格式化展示。 |
| 账号 | [登录](../../src/app/%28main%29/auth/_components/login-form.tsx)和[注册](../../src/app/%28main%29/auth/_components/register-form.tsx)会校验字段并展示示例通知。生产登录需要身份验证和服务端会话。 |

## 按用途选择

- **预览或二次设计**可以直接使用随仓库提供的示例数据。
- **给已有业务系统增加看板**时，优先由 Next.js 服务端调用现有业务 API，或查询已授权的只读报表视图。指标沿用原系统的状态、日期和币种口径。
- **新建带编辑功能的后台**可以让 PostgreSQL 作为业务主库，本地开发和部署使用相同的表结构。希望同时使用托管数据库、认证和文件存储时，可以选 Supabase 提供的 PostgreSQL。[Supabase 数据库](https://supabase.com/docs/guides/database/overview)

## 建议先接商品页

1. 根据[商品类型](../../src/app/%28main%29/dashboard/products/_components/data.ts)建立 `products` 表。商品编号用稳定的主键，SKU 统一大小写并设置唯一约束，价格使用精确数值类型，库存使用非负整数。分类和状态继续存现有枚举值，中文名称由界面映射。
2. 先让商品列表从 Next.js 服务端读取数据，再把新增、编辑和复制接到同一组服务端写入操作。写入前检查会话和权限，在服务端重新校验字段，并处理并发提交产生的 SKU 冲突。数据库连接串保存在服务端环境变量中。
3. 验收时新增一件商品，刷新后核对记录，再编辑库存、尝试重复 SKU，并验证分类筛选和分页。商品读写跑通后，再增加订单和订单明细，按交易时的数量、单价、币种与支付状态汇总营业额。
