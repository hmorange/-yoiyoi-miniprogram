# Yooyo 微信小程序 Demo

这是一个微信小程序前端 Demo，使用 TypeScript、WXML、LESS 与本地 mock 数据实现宠物陪伴、签到、商城、日记、好友圈、奖励和周报等页面。

## 公开仓库说明

本公开版本已将 `project.config.json` 中的 `appid` 设置为 `touristappid`，并且不提交 `project.private.config.json`。

如果你要用自己的微信小程序账号运行或上传，请在本地将 `project.config.json` 的：

```json
"appid": "touristappid"
```

替换为你自己的小程序 AppID。

不要把 AppSecret、后端 token、数据库密码、支付密钥等写进前端代码或提交到 GitHub。

## 本地运行

1. 安装微信开发者工具。
2. 导入项目根目录。
3. 选择小程序项目。
4. 如果只是预览 Demo，可使用游客/测试 AppID。
5. 如果要上传到微信后台，请替换为自己的真实 AppID。

## 数据源

当前默认使用本地 mock 数据：

```ts
export const DATA_SOURCE: 'mock' | 'remote' = 'mock'
```

位置：`miniprogram/config/index.ts`

如果后续接入真实后端，可以改为：

```ts
export const DATA_SOURCE: 'mock' | 'remote' = 'remote'
```

并配置：

```ts
export const API_BASE_URL = 'https://your-api.example.com'
```
