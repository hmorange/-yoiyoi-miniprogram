// 04-mbti 性格养成
import { services } from '../../services/index'

interface Dim {
  key: string
  left: string
  right: string
  leftPct: number
  rightPct: number
  leftActive: boolean
  rightActive: boolean
}

Page({
  data: {
    pet: { name: '', mbtiType: '' },
    date: '',
    dims: [] as Dim[],
  },

  async onShow() {
    const pet = await services.pet.getPet()
    const m = pet.mbti
    const dims: Dim[] = [
      { key: 'EI', left: '外向 (E)', right: '内向 (I)', leftPct: m.ei, rightPct: +(100 - m.ei).toFixed(1), leftActive: m.ei >= 50, rightActive: m.ei < 50 },
      { key: 'SN', left: '实感 (S)', right: '直觉 (N)', leftPct: +(100 - m.sn).toFixed(1), rightPct: m.sn, leftActive: m.sn < 50, rightActive: m.sn >= 50 },
      { key: 'TF', left: '理性 (T)', right: '感性 (F)', leftPct: +(100 - m.tf).toFixed(1), rightPct: m.tf, leftActive: m.tf < 50, rightActive: m.tf >= 50 },
      { key: 'JP', left: '判断 (J)', right: '知觉 (P)', leftPct: +(100 - m.jp).toFixed(1), rightPct: m.jp, leftActive: m.jp < 50, rightActive: m.jp >= 50 },
    ]
    const d = new Date()
    this.setData({
      pet,
      dims,
      date: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
    })
  },

  onBack() { wx.navigateBack() },
  goReport() { wx.navigateTo({ url: '/pages/weekly-report/weekly-report' }) },
})
