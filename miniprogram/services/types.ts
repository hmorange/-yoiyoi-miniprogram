// services/types.ts —— 跨业务域共享的数据模型

/** 宠物（呦呦）状态 */
export interface Pet {
  id: string
  name: string             // 主人昵称（如「木木」）—— 原型里宠物以主人昵称展示
  avatar: string
  intimacyTitle: string    // 亲密称号，如「依偎同伴」
  energy: number           // 当前精力值
  energyMax: number        // 精力上限
  online: boolean          // 在线/离线
  mbti: MbtiDimension      // 当前性格维度
  mbtiType: string         // 如 'ENFP'
}

/** MBTI 四维度（百分比 0~100，取较强一侧） */
export interface MbtiDimension {
  ei: number  // E 外向占比 (>50 => E)
  sn: number  // N 直觉占比
  tf: number  // F 感性占比
  jp: number  // P 知觉占比
}

/** 用户 */
export interface User {
  id: string
  name: string
  avatar: string
  // 统计徽章
  copperCoin: number
  makeup: number
  interaction: number
}

/** 商品 */
export interface Product {
  id: string
  name: string
  image: string
  originPrice: number
  price: number
  discount?: string        // 折扣文案，如 '83折' / '5折'
  tags: string[]           // ['热卖中']
  desc: string             // 商品故事/描述
  attrs: { label: string; value: string }[]  // 属性表
  category: 'fashion' | 'energy'  // 灵光潮(时尚) / 精力类
  limitPurchase?: number   // 限购次数（如首月 1 次）
  special?: string         // 特殊标签，如「仅限·首月」
}

/** 背包道具 */
export interface InventoryItem {
  productId: string
  name: string
  count: number
  acquiredAt: number
}

/** 签到记录 */
export interface CheckinRecord {
  date: string             // 'YYYY-MM-DD'
  ressigned: boolean       // 是否补签
}

/** 奖励箱 */
export interface RewardBox {
  id: string
  image: string
  status: 'claimed' | 'available' | 'locked'  // 已领取/可领取/开发中
}

/** 每日任务 */
export interface Task {
  id: string
  title: string
  desc: string
  icon: string
  progress: number
  target: number
  done: boolean
  action?: string          // 去完成按钮文案
  actionTarget?: string    // 跳转页
}

/** 好友 */
export interface Friend {
  id: string
  name: string
  avatar: string
  level: number
  active: number           // 活跃值
  online: boolean
}

/** 互动通知 */
export interface InteractionNotice {
  id: string
  fromName: string
  text: string
  date: string
  read: boolean
}

/** 日记 */
export interface DiaryEntry {
  id: string
  date: string             // 'YYYY-MM-DD'
  time: string             // 'HH:mm'
  title?: string
  content: string
  type: 'diary' | 'os'     // 普通日记 / 内心 OS
}

/** 养成周报 */
export interface WeeklyReport {
  period: string           // '2026-06-14 ~ 2026-06-20'
  mbti: MbtiDimension
  mbtiType: string
  summary: string          // 性格变化描述
  mood: number             // 心情指数 %
  interactions: number     // 互动次数
}
