# 云函数（B 阶段）

A 阶段全部走本地 Mock，本目录暂不启用。

计划中的云函数：

| 函数 | 用途 |
| --- | --- |
| `login` | 换取 openid、初始化用户与角色 |
| `verifyBooking` | 商家核销，校验权限与重复核销 |
| `wxacode` | 生成小程序码（农户故事海报、溯源） |
| `resetDemo` | 重置演示数据（A 阶段可选） |
| `aiText` / `aiVision` | 真实 AI 接口中转，密钥不落前端 |
| `payNotify` | 微信支付回调，幂等处理 |

接入顺序见 `docs/开发实施计划.md` 第 6 节 B 阶段排期。
