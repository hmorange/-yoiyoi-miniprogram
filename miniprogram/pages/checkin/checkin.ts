// 02-checkin 每日签到
import { services } from '../../services/index'

const ENERGY_GAIN_CHECKIN = 10

interface DayCell {
  key: string
  day: number
  date: string       // YYYY-MM-DD
  checked: boolean
  ressignable: boolean
  today: boolean
  future: boolean
}

Page({
  data: {
    days: [] as DayCell[],
    monthlyCount: 0,
    monthLabel: '',
    todayChecked: false,
    energyGain: ENERGY_GAIN_CHECKIN,
  },

  async onLoad() {
    await this.refresh()
  },

  async refresh() {
    const now = new Date()
    const y = now.getFullYear()
    const m = now.getMonth() + 1
    const todayStr = this.fmt(y, m, now.getDate())

    const records = await services.checkin.getRecords(y, m)
    const checkedSet = new Set(records.map((r) => r.date))
    const count = await services.checkin.monthlyCount(y, m)

    const daysInMonth = new Date(y, m, 0).getDate()
    const days: DayCell[] = []
    for (let d = 1; d <= daysInMonth; d++) {
      const date = this.fmt(y, m, d)
      const checked = checkedSet.has(date)
      const isToday = date === todayStr
      const future = !isToday && new Date(date) > now
      days.push({
        key: date,
        day: d,
        date,
        checked,
        // 过去且未签且非今日 => 可补签
        ressignable: !checked && !future && !isToday && new Date(date) < new Date(todayStr),
        today: isToday,
        future,
      })
    }

    this.setData({
      days,
      monthlyCount: count,
      monthLabel: String(m),
      todayChecked: checkedSet.has(todayStr),
    })
  },

  fmt(y: number, m: number, d: number) {
    return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`
  },

  async onCheckinToday() {
    if (this.data.todayChecked) {
      wx.showToast({ title: '今日已签到', icon: 'none' })
      return
    }
    const res = await services.checkin.checkinToday()
    if (res.ok) {
      wx.showToast({ title: `签到成功 +${res.energyGain}精力`, icon: 'success' })
      await this.refresh()
    } else if (res.already) {
      wx.showToast({ title: '今日已签到', icon: 'none' })
    }
  },

  async onDayTap(e: any) {
    const { date, ressignable } = e.currentTarget.dataset
    if (!ressignable) return
    const res = await services.checkin.ressign(date)
    if (res.ok) {
      wx.showToast({ title: `补签成功 +${res.energyGain}精力`, icon: 'success' })
      await this.refresh()
    }
  },
})
