// mock/index.ts —— 全部业务域的 mock 实现（wx.storage 真持久化 + 模拟延迟）
import { read, write, delay, todayStr } from './storage'
import { SEED } from './seed'
import type {
  Pet, User, Product, InventoryItem, RewardBox, Task,
  Friend, InteractionNotice, DiaryEntry, WeeklyReport,
} from '../services/types'
import type { Services } from '../services/interfaces'

const ENERGY_GAIN_CHECKIN = 10
const ENERGY_GAIN_RESSIGN = 5

// ── pet ─────────────────────────────────────────
const pet: Services['pet'] = {
  getPet() {
    return delay(read<Pet>('pet')!)
  },
  addEnergy(delta) {
    const p = read<Pet>('pet')!
    p.energy = Math.min(p.energyMax, Math.max(0, p.energy + delta))
    write('pet', p)
    return delay(p)
  },
  touch() {
    const p = read<Pet>('pet')!
    // 抚摸推进任务进度
    const r = read<any>('rewards')!
    const t = r.tasks.find((x: Task) => x.id === 't_touch')
    if (t && !t.done) {
      t.progress = Math.min(t.target, t.progress + 1)
      t.done = t.progress >= t.target
    }
    write('rewards', r)
    return delay(p)
  },
}

// ── user ────────────────────────────────────────
const user: Services['user'] = {
  getUser() {
    return delay(read<User>('user')!)
  },
}

// ── checkin ─────────────────────────────────────
function isSameMonth(dateStr: string, y: number, m: number) {
  const [yy, mm] = dateStr.split('-').map(Number)
  return yy === y && mm === m
}
const checkin: Services['checkin'] = {
  getRecords(y, m) {
    const c = read<{ records: { date: string; ressigned: boolean }[] }>('checkin')!
    return delay(c.records.filter((r) => isSameMonth(r.date, y, m)))
  },
  checkinToday() {
    const c = read<{ records: { date: string; ressigned: boolean }[] }>('checkin')!
    const today = todayStr()
    if (c.records.some((r) => r.date === today)) {
      return delay({ ok: false, already: true, energyGain: 0 })
    }
    c.records.push({ date: today, ressigned: false })
    write('checkin', c)
    // 加精力
    const p = read<Pet>('pet')!
    p.energy = Math.min(p.energyMax, p.energy + ENERGY_GAIN_CHECKIN)
    write('pet', p)
    return delay({ ok: true, already: false, energyGain: ENERGY_GAIN_CHECKIN })
  },
  ressign(dateStr) {
    const c = read<{ records: { date: string; ressigned: boolean }[] }>('checkin')!
    if (c.records.some((r) => r.date === dateStr)) {
      return delay({ ok: false, energyGain: 0 })
    }
    c.records.push({ date: dateStr, ressigned: true })
    write('checkin', c)
    const p = read<Pet>('pet')!
    p.energy = Math.min(p.energyMax, p.energy + ENERGY_GAIN_RESSIGN)
    write('pet', p)
    return delay({ ok: true, energyGain: ENERGY_GAIN_RESSIGN })
  },
  monthlyCount(y, m) {
    const c = read<{ records: { date: string; ressigned: boolean }[] }>('checkin')!
    return delay(c.records.filter((r) => isSameMonth(r.date, y, m)).length)
  },
}

// ── shop ────────────────────────────────────────
const shop: Services['shop'] = {
  listFashion() {
    return delay(read<Product[]>('productsFashion')!)
  },
  listEnergy() {
    return delay(read<Product[]>('productsEnergy')!)
  },
  getDetail(id) {
    const a = read<Product[]>('productsFashion') || []
    const b = read<Product[]>('productsEnergy') || []
    return delay([...a, ...b].find((p) => p.id === id))
  },
  async purchase(id) {
    const detail = await this.getDetail(id)
    if (!detail) return { ok: false, reason: '商品不存在' }
    // 限购校验
    if (detail.limitPurchase) {
      const inv = read<InventoryItem[]>('inventory') || []
      const found = inv.find((i) => i.productId === id)
      const owned = (found && found.count) || 0
      if (owned >= detail.limitPurchase) {
        return { ok: false, reason: '已达限购上限' }
      }
    }
    // 入库
    const inv = read<InventoryItem[]>('inventory') || []
    const exist = inv.find((i) => i.productId === id)
    if (exist) exist.count += 1
    else inv.push({ productId: id, name: detail.name, count: 1, acquiredAt: Date.now() })
    write('inventory', inv)
    return { ok: true }
  },
}

// ── inventory ───────────────────────────────────
const inventory: Services['inventory'] = {
  list() {
    return delay(read<InventoryItem[]>('inventory') || [])
  },
  add(productId, name) {
    const inv = read<InventoryItem[]>('inventory') || []
    const exist = inv.find((i) => i.productId === productId)
    if (exist) exist.count += 1
    else inv.push({ productId, name, count: 1, acquiredAt: Date.now() })
    write('inventory', inv)
    return delay(inv)
  },
  countOf(productId) {
    const inv = read<InventoryItem[]>('inventory') || []
    const found = inv.find((i) => i.productId === productId)
    return delay((found && found.count) || 0)
  },
}

// ── rewards ─────────────────────────────────────
const rewards: Services['rewards'] = {
  getBoxes() {
    return delay(read<{ boxes: RewardBox[]; tasks: Task[] }>('rewards')!.boxes)
  },
  claimBox(id) {
    const r = read<{ boxes: RewardBox[]; tasks: Task[] }>('rewards')!
    const box = r.boxes.find((b) => b.id === id)
    if (!box) return delay({ ok: false, reason: '奖励不存在' })
    if (box.status === 'claimed') return delay({ ok: false, reason: '已领取' })
    if (box.status === 'locked') return delay({ ok: false, reason: '尚未解锁' })
    box.status = 'claimed'
    write('rewards', r)
    // 加精力作为奖励
    const p = read<Pet>('pet')!
    p.energy = Math.min(p.energyMax, p.energy + ENERGY_GAIN_CHECKIN)
    write('pet', p)
    return delay({ ok: true })
  },
  getTasks() {
    return delay(read<{ boxes: RewardBox[]; tasks: Task[] }>('rewards')!.tasks)
  },
  advanceTask(id, step = 1) {
    const r = read<{ boxes: RewardBox[]; tasks: Task[] }>('rewards')!
    const t = r.tasks.find((x) => x.id === id)
    if (t && !t.done) {
      t.progress = Math.min(t.target, t.progress + step)
      t.done = t.progress >= t.target
    }
    write('rewards', r)
    return delay(r.tasks)
  },
}

// ── friends ─────────────────────────────────────
const friends: Services['friends'] = {
  list() {
    return delay(read<{ list: Friend[]; notices: InteractionNotice[] }>('friends')!.list)
  },
  getNotices() {
    return delay(read<{ list: Friend[]; notices: InteractionNotice[] }>('friends')!.notices)
  },
  poke(friendId) {
    // mock 记录一次互动（写入通知给自己，演示效果）
    const f = read<{ list: Friend[]; notices: InteractionNotice[] }>('friends')!
    const friend = f.list.find((x) => x.id === friendId)
    if (friend) {
      f.notices.unshift({
        id: 'n_' + Date.now(),
        fromName: '我',
        text: `戳了戳 ${friend.name}！`,
        date: todayStr(),
        read: true,
      })
      write('friends', f)
    }
    return delay({ ok: true })
  },
  markAllRead() {
    const f = read<{ list: Friend[]; notices: InteractionNotice[] }>('friends')!
    f.notices.forEach((n) => (n.read = true))
    write('friends', f)
    return delay(undefined)
  },
  hasUnread() {
    const f = read<{ list: Friend[]; notices: InteractionNotice[] }>('friends')!
    return delay(f.notices.some((n) => !n.read))
  },
  addFriend() {
    return delay({ ok: false })  // 占位
  },
}

// ── diary ───────────────────────────────────────
const diary: Services['diary'] = {
  list(dateStr) {
    const d = read<{ companionDays: number; entries: DiaryEntry[] }>('diary')!
    // dateStr 为空时返回全部（首版简化），有值则按日期匹配
    const list = dateStr ? d.entries.filter((e) => (e.date || '') === dateStr) : d.entries
    return delay(list)
  },
  add(content) {
    const d = read<{ companionDays: number; entries: DiaryEntry[] }>('diary')!
    const now = new Date()
    const entry: DiaryEntry = {
      id: 'd_' + Date.now(),
      date: todayStr(now),
      time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      content,
      type: 'diary',
    }
    d.entries.unshift(entry)
    write('diary', d)
    return delay(d.entries)
  },
  companionDays() {
    return delay(read<{ companionDays: number; entries: DiaryEntry[] }>('diary')!.companionDays)
  },
}

// ── weeklyReport ────────────────────────────────
const weeklyReport: Services['weeklyReport'] = {
  get() {
    return delay(read<WeeklyReport>('weeklyReport')!)
  },
}

/** mock 全量实现 */
export const mockServices: Services = {
  pet,
  user,
  checkin,
  shop,
  inventory,
  rewards,
  friends,
  diary,
  weeklyReport,
}

// 兜底引用 SEED，确保 seed.ts 被纳入编译（storage.ts 也引用它）
export const __seedRef = SEED
