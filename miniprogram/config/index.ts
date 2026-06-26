// config/index.ts —— 全局配置与数据来源开关
// 改 DATA_SOURCE 即可整体切换 mock / remote，页面零改动。

export const DATA_SOURCE: 'mock' | 'remote' = 'mock'

// remote 实现的接口基址（后端未就绪，仅占位）
export const API_BASE_URL = 'https://api.example.com'

// mock 模拟网络延迟区间（毫秒）
export const MOCK_DELAY = { min: 100, max: 300 }
