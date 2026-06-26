// app.ts
import { seedIfFirstRun } from './mock/storage'

App<IAppOption>({
  globalData: {},
  onLaunch() {
    // 数据层：首次启动注入种子数据（mock 持久化）
    seedIfFirstRun()

    // 登录占位（DATA_SOURCE=mock 时后端未启用，暂不使用 code）
    wx.login({
      success: (res) => {
        // TODO: 接后端后用 res.code 换 openId/sessionKey
        console.debug('[app] wx.login code', res.code)
      },
    })
  },
})
