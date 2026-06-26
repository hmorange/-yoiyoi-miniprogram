// 01-home 首页
import { services } from '../../services/index'

Page({
  data: {
    pet: {
      name: '',
      avatar: '',
      intimacyTitle: '',
      energy: 0,
      energyMax: 0,
      online: false,
    },
    hasUnread: false,
  },

  async onShow() {
    // onShow 拉取，使签到/购买返回后能刷新精力与红点
    const pet = await services.pet.getPet()
    const hasUnread = await services.friends.hasUnread()
    this.setData({ pet, hasUnread })
  },

  goCheckin() {
    wx.navigateTo({ url: '/pages/checkin/checkin' })
  },
  goShop() {
    wx.switchTab({ url: '/pages/shop/shop' })
  },
  goRewards() {
    wx.navigateTo({ url: '/pages/rewards/rewards' })
  },
  goFriends() {
    wx.navigateTo({ url: '/pages/friends/friends' })
  },
  goWeeklyReport() {
    wx.navigateTo({ url: '/pages/weekly-report/weekly-report' })
  },
})
