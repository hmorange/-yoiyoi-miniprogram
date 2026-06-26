// 06-friends 好友圈
import { services } from '../../services/index'
import type { User, Friend, InteractionNotice } from '../../services/types'

Page({
  data: {
    user: { name: '', avatar: '', copperCoin: 0, makeup: 0, interaction: 0 } as User,
    friends: [] as Friend[],
    notices: [] as InteractionNotice[],
  },

  async onShow() {
    const [user, friends, notices] = await Promise.all([
      services.user.getUser(),
      services.friends.list(),
      services.friends.getNotices(),
    ])
    this.setData({ user, friends, notices })
    // 进入好友圈即清除未读，联动首页红点消失
    await services.friends.markAllRead()
  },

  async onPoke(e: any) {
    const { id, name } = e.currentTarget.dataset
    const res = await services.friends.poke(id)
    if (res.ok) {
      wx.showToast({ title: `戳了戳 ${name}`, icon: 'none' })
      const notices = await services.friends.getNotices()
      this.setData({ notices })
    }
  },

  async onAdd() {
    wx.showToast({ title: '功能开发中', icon: 'none' })
  },

  onBack() { wx.navigateBack() },
})
