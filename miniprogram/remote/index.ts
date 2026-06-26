// remote/index.ts —— remote 骨架（wx.request 占位，签名与 mock 严格一致）
// 后端未就绪：失败抛明确错误，不伪装成功。
import { API_BASE_URL } from '../config/index'
import type { Services } from '../services/interfaces'

/** 统一请求封装：返回 Promise，失败时 reject（页面可据此提示） */
function request<T>(path: string, method: 'GET' | 'POST' = 'GET', data?: any): Promise<T> {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${API_BASE_URL}${path}`,
      method,
      data,
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data as T)
        } else {
          reject(new Error(`[remote] ${path} → HTTP ${res.statusCode}`))
        }
      },
      fail: (err) => {
        reject(new Error(`[remote] ${path} 网络失败: ${err.errMsg}`))
      },
    })
  })
}

// 各域签名与 mock/index.ts 一一对应；后端接口路径占位待定。
export const remoteServices: Services = {
  pet: {
    getPet: () => request('/pet'),
    addEnergy: (delta) => request('/pet/energy', 'POST', { delta }),
    touch: () => request('/pet/touch', 'POST'),
  },
  user: {
    getUser: () => request('/user'),
  },
  checkin: {
    getRecords: (y, m) => request(`/checkin/records?y=${y}&m=${m}`),
    checkinToday: () => request('/checkin/today', 'POST'),
    ressign: (date) => request('/checkin/ressign', 'POST', { date }),
    monthlyCount: (y, m) => request(`/checkin/count?y=${y}&m=${m}`),
  },
  shop: {
    listFashion: () => request('/shop/fashion'),
    listEnergy: () => request('/shop/energy'),
    getDetail: (id) => request(`/shop/${id}`),
    purchase: (id) => request('/shop/purchase', 'POST', { id }),
  },
  inventory: {
    list: () => request('/inventory'),
    add: (productId, name) => request('/inventory', 'POST', { productId, name }),
    countOf: (productId) => request(`/inventory/count?productId=${productId}`),
  },
  rewards: {
    getBoxes: () => request('/rewards/boxes'),
    claimBox: (id) => request('/rewards/claim', 'POST', { id }),
    getTasks: () => request('/rewards/tasks'),
    advanceTask: (id, step) => request('/rewards/tasks/advance', 'POST', { id, step }),
  },
  friends: {
    list: () => request('/friends'),
    getNotices: () => request('/friends/notices'),
    poke: (friendId) => request('/friends/poke', 'POST', { friendId }),
    markAllRead: () => request('/friends/notices/read', 'POST'),
    hasUnread: () => request('/friends/notices/unread'),
    addFriend: () => request('/friends/add', 'POST'),
  },
  diary: {
    list: (date) => request(`/diary?date=${date}`),
    add: (content) => request('/diary', 'POST', { content }),
    companionDays: () => request('/diary/companion-days'),
  },
  weeklyReport: {
    get: () => request('/weekly-report'),
  },
}
