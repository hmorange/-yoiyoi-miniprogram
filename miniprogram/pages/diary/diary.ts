// 07-diary 心事日记
import { services } from '../../services/index'
import type { DiaryEntry } from '../../services/types'

interface WeekDay { label: string; d: number; active: boolean; hasEntry: boolean }

Page({
  data: {
    entries: [] as DiaryEntry[],
    companionDays: 0,
    monthLabel: '',
    week: [] as WeekDay[],
  },

  async onShow() {
    const [entries, companionDays] = await Promise.all([
      services.diary.list(''),
      services.diary.companionDays(),
    ])
    const now = new Date()
    const monthLabel = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, '0')}`
    this.setData({ entries, companionDays, monthLabel, week: this.buildWeek(now) })
  },

  buildWeek(now: Date): WeekDay[] {
    const labels = ['日', '一', '二', '三', '四', '五', '六']
    const today = now.getDate()
    const week: WeekDay[] = []
    // 当周 7 天（以今天为中点偏移，简化为最近 7 天）
    for (let i = -3; i <= 3; i++) {
      const d = new Date(now)
      d.setDate(today + i)
      const dd = d.getDate()
      week.push({
        label: labels[d.getDay()],
        d: dd,
        active: i === 0,
        hasEntry: i < 0, // 简化：历史日标记有日记
      })
    }
    return week
  },

  onAdd() {
    wx.showModal({
      title: '记录心情',
      editable: true,
      placeholderText: '今天想对呦呦说什么？',
      success: async (res) => {
        if (res.confirm && res.content && res.content.trim()) {
          const entries = await services.diary.add(res.content.trim())
          this.setData({ entries })
          wx.showToast({ title: '已记录', icon: 'success' })
        }
      },
    })
  },

  onBack() { wx.navigateBack() },
})
