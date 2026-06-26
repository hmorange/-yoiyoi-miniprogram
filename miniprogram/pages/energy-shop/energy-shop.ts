// 03-02 精力商城
import { services } from '../../services/index'
import type { Product } from '../../services/types'

Page({
  data: {
    products: [] as Product[],
  },

  async onShow() {
    const products = await services.shop.listEnergy()
    this.setData({ products })
  },

  onProductTap(e: any) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({ url: `/pages/shop-detail-energy/shop-detail-energy?id=${id}` })
  },

  async onQuickBuy(e: any) {
    const { id } = e.currentTarget.dataset
    const res = await services.shop.purchase(id)
    if (res.ok) {
      wx.showToast({ title: '购买成功，已放入背包', icon: 'none' })
    } else {
      wx.showToast({ title: res.reason || '购买失败', icon: 'none' })
    }
  },
})
