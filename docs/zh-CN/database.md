# 数据库与业务接口

Studio Admin 使用 Next.js 的 Node.js 服务端连接 PostgreSQL。商品、商品图片、订单、用户目录、角色和会话保存在数据库中。电商看板的订单指标与近期订单读取同一组订单记录。

## 启动与初始化

本地运行需要 Node.js 22.22 或更新版本、npm，以及可在 PATH 中找到的 PostgreSQL 17 命令。以下命令在仓库根目录执行。

```sh
npm ci
npm run db:local
npm run db:migrate
npm run db:seed
npm run db:admin
npm run dev -- --hostname 127.0.0.1 --port 3301
```

- `db:local` 在当前用户的 `~/.local/share/studio-admin/postgres` 中初始化专用实例，监听 `127.0.0.1:55432`。应用使用独立的 `studio_app` 账户访问 `studio_admin` 库。重新开机后再运行此命令即可启动原库。
- 使用已有 PostgreSQL 时，将仓库根目录的 `.env.example` 复制为 `.env.local` 并填写服务端 `DATABASE_URL`，然后从 `db:migrate` 开始执行。运行迁移的账号需要相应表结构权限。连接串保存在服务端。
- `db:migrate` 按文件名顺序执行 SQL，在事务里记录文件校验和。数据库锁串行化并发初始化。后续变更应新增迁移文件。
- `db:seed` 可选。它一次性导入 24 件商品、34 笔历史订单和 25 名示例目录用户。重复执行会跳过已导入批次，已有业务编辑会保留。示例用户没有登录密码。
- `db:admin` 创建 `admin@studio.local` 并生成随机密码，终端输出当前系统用户专属凭据文件的路径。可用 `npm run db:admin -- name@example.com` 创建指定邮箱的新管理员。已有邮箱会保留原账户。
- 用管理员账号打开[商品管理](http://127.0.0.1:3301/dashboard/products)或[电商看板](http://127.0.0.1:3301/dashboard/ecommerce)。通过网页自行注册的账号获得商品目录查看权限。管理员可写入商品和订单，并读取用户与角色目录。

## 表与数据口径

| 表 | 关键字段与用途 |
| --- | --- |
| `products`、`product_images` | 大写唯一 SKU、精确到分的美元价格、库存、累计销量、编辑版本。每件商品最多保存 5 张图片，每张上限 5 MiB。 |
| `orders` | 客户显示名称、下单时刻、支付及履约状态、精确金额、件数、来源。新单额外保存请求编号、请求摘要和创建账号。 |
| `order_items` | 商品外键及下单时的名称、SKU、单价、数量。商品后续改价不会改变订单。 |
| `users`、`roles` | 用户通过外键关联角色。角色人数按实际关联统计。角色资料中的权限集用于目录展示，接口授权依据角色的服务端权限字段。 |
| `sessions` | 记录会话令牌摘要与过期时间。密码使用独立盐和 scrypt。浏览器使用 HttpOnly Cookie，生产环境需 HTTPS。 |

商品新增、编辑和复制成功后会重新查询目录。编辑请求带上读取时的 `version`。订单占用库存或其他编辑更新了同一商品时，旧版本会收到 HTTP 409。可通过编辑状态归档商品。

新建订单在一个事务内锁定按固定顺序排列的商品，核对上架状态与库存，按库中单价生成明细并扣减库存。客户端生成 UUID 格式的 `requestId`。相同请求重试返回原订单，用同一编号提交不同内容会收到 409。登记收款后，已付款金额和商品销量各计入一次。收款按钮记录已在线下或其他渠道确认的到账结果。

历史订单样例只有客户显示名称、总额、件数与状态，因此明细为空。客户名称作为订单快照保存。导入时将未标时区的样例日期解释为北京时间。订单指标按北京时间的下单日期统计，已付款金额只累计当前状态为 `Paid` 的订单，以美元展示。近期订单表显示所选时段最新 100 笔，指标统计整个所选时段。库存卡按当前上架商品的 SKU 数统计，1 至 10 件计入低库存。热销榜按商品累计销量排序，包括导入的历史销量和新登记的收款。两张卡片独立于订单时段筛选。流量、渠道、评价等模板卡片在看板的“模板示例”区域展示。

## HTTP 接口

同站前端在登录后使用会话 Cookie。JSON 请求设置 `Content-Type: application/json`。校验、未登录、无权限、记录不存在、冲突分别使用 400、401、403、404、409，错误消息位于 `error` 字段。

| 方法和路径 | 用途 |
| --- | --- |
| `POST /api/auth/register`、`POST /api/auth/session` | 注册或登录。提交 `email`、`password`。登录可传 `remember: true` 来保留会话 30 天，普通会话的服务端有效期为 12 小时。 |
| `GET /api/auth/session`、`DELETE /api/auth/session` | 读取当前身份或退出，退出同时撤销服务端会话。 |
| `GET /api/products` | 可传 `search`、`sku`、`category`、`status`、`page`、`pageSize`。中文分类可用搜索词匹配。返回 `items`、`total` 和页码。 |
| `POST /api/products` | 管理员提交 `name, sku, category, status, price, stock, description`。上传图片时改用 multipart 表单，每张文件重复使用 `images` 字段。 |
| `GET /api/products/{id}`、`PATCH /api/products/{id}` | 读取详情及图片序号，或提交完整可编辑字段与 `version` 保存更改。 |
| `POST /api/products/{id}/duplicate`、`GET /api/products/{id}/images/{position}` | 复制为新 SKU 的草稿，或读取通过会话鉴权的图片。 |
| `GET /api/orders`、`GET /api/orders/{id}` | 按 `period,page,pageSize` 查询订单，或读取订单及成交价明细。金额使用十进制字符串。 |
| `POST /api/orders` | 传 `requestId, customer, items`。每行包含 `productId, quantity`。首次成功返回 201，重复提交同一订单返回 200。 |
| `POST /api/orders/{id}/payment` | 管理员将应用创建的订单登记为已收款，重复提交不会重复计入销量。 |
| `GET /api/analytics/ecommerce` | 按 `period` 返回已付款金额、订单数、总件数、待付款数、退款数及每日趋势。 |
| `GET /api/analytics/catalog` | 查询当前库存分布与累计销量前三名。 |
| `GET /api/users`、`GET /api/roles` | 管理员读取用户目录与角色目录。 |

`page` 从 1 开始，接口每页最多返回 100 条。`period` 可取 `all`、`this-month`、`last-month`、`last-30-days`、`year-to-date`。来源校验默认使用本次请求的地址。部署到反向代理后可用 `APP_ORIGIN` 配置浏览器使用的完整源地址。

## 本地联调

启动数据库和开发服务后运行 `npm run test:business`。测试通过正常登录接口检查权限，提交带图片商品，验证刷新读取、SKU 冲突和过期版本，创建订单并重试，核对成交价快照、并发扣库存、重复收款和实际库中余额。测试创建自己的账号、商品与订单，并在结束时清理。默认页面地址为 `http://127.0.0.1:3301`，可通过 `STUDIO_TEST_BASE_URL` 指向连接同一开发数据库的其他本地端口。


## 验收记录

2026 年 12 月 10 日在本机 PostgreSQL 17 验收。空库执行两次迁移后导入样例，修改一件商品库存并重跑种子，修改后的库存得到保留。HTTP 联调覆盖只读账号权限、商品图片、并发版本冲突、同一请求重试、末批库存争用和重复登记收款。

Chrome 中新增单价 18.75 美元的商品，刷新后编辑库存至 12，复制草稿并创建 2 件商品的订单。页面和数据库均显示库存 10、销量 2、订单金额 37.50 美元，订单明细保留了成交单价。测试数据随后清理。截图展示初始样例库，其中 34 笔订单有 19 笔已付款，合计 19,065.00 美元。

![桌面浅色电商看板](ecommerce-database.jpg)

[查看手机深色看板截图](ecommerce-database-mobile.jpg)
