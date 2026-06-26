// 04-01 养成周报
import { services } from '../../services/index'

interface WDim { key: string; label: string; pct: number }

Page({
  data: {
    report: { period: '', summary: '', mood: 0, interactions: 0 },
    dims: [] as WDim[],
  },

  async onLoad() {
    const report = await services.weeklyReport.get()
    const m = report.mbti
    const dims: WDim[] = [
      { key: 'E', label: '外向 E', pct: m.ei },
      { key: 'N', label: '直觉 N', pct: m.sn },
      { key: 'F', label: '感性 F', pct: m.tf },
      { key: 'P', label: '知觉 P', pct: m.jp },
    ]
    this.setData({ report, dims })
  },

  onBack() { wx.navigateBack() },
})
