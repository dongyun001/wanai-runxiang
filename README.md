# 宛艾润乡 · 微信小程序

南阳宛艾主题的助农小程序（三创赛项目）。当前处于**校赛演示版（A 阶段）**开发中：一套代码、两套数据，A 阶段全 Mock，B 阶段换云开发真实数据。

## 当前状态（2026-12-04）

- 工程骨架完成：5 个 tab、3 个分包、39 条路由。
- 数据层完成：`services/api.js` 单入口 + Mock/云开发双适配器 + 种子数据 + 可重置的运行时数据。
- 可跑页面：首页、商城列表、商品详情、线下商家列表、我的、演示控制台。
- 其余 33 个页面为占位页，按 [docs/开发实施计划.md](docs/开发实施计划.md) 逐周替换。

## 快速开始

1. 微信开发者工具 → 导入项目 → 选择本目录（`project.config.json` 在根目录）。
2. AppID 可先用 `touristappid` 体验；正式开发时替换 `project.config.json` 里的 `appid`。
3. 直接编译即可看到首页，默认 `MODE = 'mock'`，不需要云环境。

## 目录结构

```text
miniprogram/
├─ app.js / app.json / app.wxss     # 入口、路由、全局样式
├─ config/env.js                    # 数据源开关（mock / cloud）
├─ services/
│  ├─ api.js                        # 页面唯一数据入口
│  ├─ contracts.js                  # 接口与字段约定
│  └─ adapters/mock.js | cloud.js   # 两套数据源实现
├─ mock/
│  ├─ seed/                         # 只读种子数据（商品、文章、商家、农户、题库…）
│  └─ runtime.js                    # 演示中产生的订单/预约/评价，可一键重置
├─ components/goods-card/           # 商品卡
├─ pages/                           # 主包页面
├─ packageAI/ packageDIY/ packageMerchant/  # 三个分包
scripts/
├─ scaffold-pages.js                # 补齐缺失占位页（不覆盖已有）
└─ validate.js                      # 路由 / JSON / JS 语法自检
```

## 主体与版本策略（已定）

- 校赛阶段：**个人主体 + 测试号 / 体验版**，不申请支付、不做备案发布。
- 个人主体的硬限制：**不能开通微信支付、不能用手机号快速验证**。这两项只在 B 阶段（真实交易）才需要。
- 省赛若坚持展示真实支付，最晚 **1 月**启动个体户/企业主体（主体变更或新注册）；否则 B 阶段继续模拟支付，验收口径改为“模拟支付 + 真实预约核销”。

## 数据源怎么切

- 页面只 `require('services/api')`，**禁止**直接读 `mock/` 或云数据库。
- A 阶段：`config/env.js` 里 `MODE = 'mock'`。
- B 阶段：填 `CLOUD_ENV`，把 `MODE` 改成 `'cloud'`，逐个实现 `adapters/cloud.js` 的方法即可，页面不动。

## 演示控制台

「我的」页 → 长按底部版本号 5 次：

- 切换顾客 / 农户 / 商家身份；
- 一键重置演示数据（清空本次演示产生的订单、预约、评价）；
- 查看订单、预约、核销、分享等演示数据概览。

## 自检

```bash
node scripts/validate.js          # 路由、JSON、JS 语法
node scripts/scaffold-pages.js    # 补齐缺失占位页，不覆盖已开发页面
```

## 当前已知限制

- 图片暂用渐变占位块，等视觉素材接入后替换 `cover` 字段。
- Vant Weapp 尚未接入（需要 `npm install` 后在开发者工具里「构建 npm」）。
- 支付、AI、真实预约库存均为模拟，B 阶段接入。
- 手机号绑定未接入（个人主体不可用，B 阶段换企业/个体户主体后再做）。

## 下一步（第 2 周）

1. 问卷引擎（新手问卷 + 体质测评共用）。
2. 科普列表与详情。
3. 首页接入全量 Mock 楼层与入口跳转。
4. 结果页推荐（3 商品 + 1 DIY + 1 商家）。
