// services/interfaces.ts —— 业务域接口契约
// mock 与 remote 实现必须严格匹配这些签名，页面只认这些接口。
import type {
  Pet, User, Product, InventoryItem, RewardBox, Task,
  Friend, InteractionNotice, DiaryEntry, WeeklyReport,
} from './types'

export interface PetService {
  getPet(): Promise<Pet>
  addEnergy(delta: number): Promise<Pet>
  touch(): Promise<Pet>  // 抚摸，增加亲密/任务进度
}

export interface UserService {
  getUser(): Promise<User>
}

export interface CheckinService {
  /** 当月签到记录 */
  getRecords(year: number, month: number): Promise<{ date: string; ressigned: boolean }[]>
  /** 今日签到 */
  checkinToday(): Promise<{ ok: boolean; already: boolean; energyGain: number }>
  /** 补签某历史日 */
  ressign(date: string): Promise<{ ok: boolean; energyGain: number }>
  /** 当月累计天数 */
  monthlyCount(year: number, month: number): Promise<number>
}

export interface ShopService {
  /** 灵光潮（时尚）商品列表 */
  listFashion(): Promise<Product[]>
  /** 精力商品列表 */
  listEnergy(): Promise<Product[]>
  /** 商品详情 */
  getDetail(id: string): Promise<Product | undefined>
  /** 购买：校验限购、扣精力、入库 */
  purchase(id: string): Promise<{ ok: boolean; reason?: string }>
}

export interface InventoryService {
  list(): Promise<InventoryItem[]>
  add(productId: string, name: string): Promise<InventoryItem[]>
  countOf(productId: string): Promise<number>
}

export interface RewardsService {
  getBoxes(): Promise<RewardBox[]>
  claimBox(id: string): Promise<{ ok: boolean; reason?: string }>
  getTasks(): Promise<Task[]>
  advanceTask(id: string, step?: number): Promise<Task[]>
}

export interface FriendsService {
  list(): Promise<Friend[]>
  getNotices(): Promise<InteractionNotice[]>
  poke(friendId: string): Promise<{ ok: boolean }>
  markAllRead(): Promise<void>
  hasUnread(): Promise<boolean>
  addFriend(): Promise<{ ok: boolean }>  // 占位
}

export interface DiaryService {
  list(date: string): Promise<DiaryEntry[]>
  add(content: string): Promise<DiaryEntry[]>
  companionDays(): Promise<number>
}

export interface WeeklyReportService {
  get(): Promise<WeeklyReport>
}

/** 全部业务域 */
export interface Services {
  pet: PetService
  user: UserService
  checkin: CheckinService
  shop: ShopService
  inventory: InventoryService
  rewards: RewardsService
  friends: FriendsService
  diary: DiaryService
  weeklyReport: WeeklyReportService
}
