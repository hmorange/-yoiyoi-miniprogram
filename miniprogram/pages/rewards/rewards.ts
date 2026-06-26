// 05-rewards 成长奖励
import { services } from '../../services/index'
import type { RewardBox, Task } from '../../services/types'

Page({
  data: {
    boxes: [] as RewardBox[],
    tasks: [] as Task[],
    progressPct: 0,
    doneCount: 0,
  },

  async onShow() {
    const [boxes, tasks] = await Promise.all([
      services.rewards.getBoxes(),
      services.rewards.getTasks(),
    ])
    const claimed = boxes.filter((b) => b.status === 'claimed').length
    const available = boxes.filter((b) => b.status !== 'locked').length
    const doneCount = tasks.filter((t) => t.done).length
    this.setData({
      boxes,
      tasks,
      progressPct: available ? Math.round((claimed / available) * 100) : 0,
      doneCount,
    })
  },

  async onClaim(e: any) {
    const { id } = e.currentTarget.dataset
    const res = await services.rewards.claimBox(id)
    if (res.ok) {
      wx.showToast({ title: '领取成功', icon: 'success' })
      await this.onShow()
    } else {
      wx.showToast({ title: res.reason || '不可领取', icon: 'none' })
    }
  },

  onTaskAction(e: any) {
    const { target } = e.currentTarget.dataset
    if (!target) return
    if (target.startsWith('/pages/home')) {
      wx.switchTab({ url: '/pages/home/home' })
    } else {
      wx.navigateTo({ url: target })
    }
  },

  onBack() { wx.navigateBack() },
})
