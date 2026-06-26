// mock/storage.ts —— storage 工具 + 种子初始化 + 模拟延迟
import { MOCK_DELAY } from '../config/index'
import { SEED } from './seed'

const STORAGE_KEY = 'pet_app_state_v1'
const SEED_FLAG = 'pet_app_seeded_v1'

interface Store {
  [domain: string]: any
}

/** 读取整个状态树 */
export function readAll(): Store {
  return wx.getStorageSync(STORAGE_KEY) || {}
}

/** 读取某业务域 */
export function read<T = any>(domain: string): T | undefined {
  const all = readAll()
  return all[domain] as T | undefined
}

/** 写入某业务域 */
export function write(domain: string, value: any): void {
  const all = readAll()
  all[domain] = value
  wx.setStorageSync(STORAGE_KEY, all)
}

/** 首次启动注入种子数据 */
export function seedIfFirstRun(): void {
  if (wx.getStorageSync(SEED_FLAG)) return
  wx.setStorageSync(STORAGE_KEY, SEED)
  wx.setStorageSync(SEED_FLAG, true)
}

/** 模拟网络延迟后 resolve */
export function delay<T>(value: T): Promise<T> {
  const { min, max } = MOCK_DELAY
  const ms = Math.floor(min + Math.random() * (max - min))
  return new Promise((resolve) => setTimeout(() => resolve(value), ms))
}

/** 今日 'YYYY-MM-DD' */
export function todayStr(d: Date = new Date()): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}
