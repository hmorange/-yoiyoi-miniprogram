// 08-profile 我的
import { services } from '../../services/index'
import type { User } from '../../services/types'

Page({
  data: {
    user: { name: '', avatar: '', copperCoin: 0, makeup: 0, interaction: 0 } as User,
  },

  async onShow() {
    const user = await services.user.getUser()
    this.setData({ user })
  },

  goShop() {
    wx.switchTab({ url: '/pages/shop/shop' })
  },

  goFriends() {
    wx.navigateTo({ url: '/pages/friends/friends' })
  },

  onMenu() {
    wx.showToast({ title: '功能开发中', icon: 'none' })
  },

  onBack() { wx.navigateBack() },
})
