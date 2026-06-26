// 03-shop 商城
import { services } from '../../services/index'
import type { Product } from '../../services/types'

Page({
  data: {
    products: [] as Product[],
  },

  async onShow() {
    const products = await services.shop.listFashion()
    this.setData({ products })
  },

  onProductTap(e: any) {
    const { id } = e.currentTarget.dataset
    // 灵光潮 → 详情；一团灵光 → 精力商城
    if (id === 'p_ytuan') {
      wx.navigateTo({ url: '/pages/energy-shop/energy-shop' })
    } else {
      wx.navigateTo({ url: `/pages/shop-detail-lingguang/shop-detail-lingguang?id=${id}` })
    }
  },
})
