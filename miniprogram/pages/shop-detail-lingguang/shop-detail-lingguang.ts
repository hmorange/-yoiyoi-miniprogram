// 03-01 灵光潮详情
import { services } from '../../services/index'
import type { Product } from '../../services/types'

Page({
  data: {
    id: '',
    product: null as Product | null,
  },

  async onLoad(options: any) {
    const id = options.id || 'p_lingguang'
    const product = await services.shop.getDetail(id)
    this.setData({ id, product })
  },

  onBack() {
    wx.navigateBack()
  },

  async onPurchase() {
    const res = await services.shop.purchase(this.data.id)
    if (res.ok) {
      wx.showToast({ title: '支付成功！商品已放入背包', icon: 'none' })
    } else {
      wx.showToast({ title: res.reason || '购买失败', icon: 'none' })
    }
  },
})
