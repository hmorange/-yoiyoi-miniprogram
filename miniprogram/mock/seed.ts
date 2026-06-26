// mock/seed.ts —— 种子数据（首次启动注入）
// 图片沿用原型 modao 占位图，便于视觉对照。

export const SEED = {
  pet: {
    id: 'pet_1',
    name: '木木',
    avatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/f91ed5eede0a43888c11409c4eaa29b4.jpg',
    intimacyTitle: '依偎同伴',
    energy: 120,
    energyMax: 120,
    online: false,
    mbtiType: 'ENFP',
    mbti: { ei: 61.1, sn: 77.1, tf: 79.2, jp: 85.3 },
  },

  user: {
    id: 'u_1',
    name: '木木',
    avatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/63ea83e6d320435fbf03cde419dff281.jpg',
    copperCoin: 11,
    makeup: 2,
    interaction: 1,
  },

  // 商城：灵光潮列表 + 精力商城列表
  productsFashion: [
    {
      id: 'p_lingguang',
      name: '灵光潮',
      image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/66889fe0c6aa430a9d9d0e6c17f3a254.jpg',
      originPrice: 360,
      price: 299,
      discount: '83折',
      tags: ['热卖中'],
      desc: '灵感如潮汐一样涌来，被凝结在这一颗剔透的魔法球中。使用后，呦呦将进入长达 365 天的"无限精力"状态，所有互动冷却时间减半。',
      attrs: [
        { label: '有效期限', value: '永久道具 (状态持续1年)' },
        { label: '适用对象', value: '全系列呦呦通用' },
      ],
      category: 'fashion',
    },
    {
      id: 'p_ytuan',
      name: '一团灵光',
      image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/03f2f795dfcb48348485675344c484cc.jpg',
      originPrice: 89.8,
      price: 85,
      discount: '95折',
      tags: [],
      desc: '被小心收集起来的光束，瓶身摸上去凉凉的，使用后可以保持90天的无限精力状态。',
      attrs: [
        { label: '有效期限', value: '状态持续90天' },
        { label: '适用对象', value: '全系列呦呦通用' },
      ],
      category: 'fashion',
    },
  ],
  productsEnergy: [
    {
      id: 'p_yidian',
      name: '一点灵光',
      image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/8f47723554274355854e449e29f63716.jpg',
      originPrice: 29.9,
      price: 14.8,
      discount: '5折',
      tags: [],
      desc: '在宇宙中游荡的光，和呦呦的眼睛一样明亮。这是一团被捕捉到的纯净光子，使用后可以保持30天的无限精力状态。',
      attrs: [
        { label: '持续时长', value: '30 天' },
        { label: '购买限制', value: '账号首月限购 1 次' },
      ],
      category: 'energy',
      limitPurchase: 1,
      special: '仅限·首月',
    },
    {
      id: 'p_weiliang',
      name: '微量光子（100 lm）',
      image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/1251b17e017d4ec383dd6b3e36ec188a.jpg',
      originPrice: 12,
      price: 9.9,
      tags: ['热卖'],
      desc: '微量的光子，瓶口停着一只发光的小蝴蝶。',
      attrs: [],
      category: 'energy',
    },
    {
      id: 'p_lanjing',
      name: '蓝晶簇精力片',
      image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/51c3e5618fff43c3a35d5d3dbf343c6e.jpg',
      price: 45,
      tags: [],
      desc: '蓝晶晶簇制成的精力片，清凉提神。',
      attrs: [],
      category: 'energy',
    },
  ],

  inventory: [] as any[],

  // 签到：已签日期数组
  checkin: {
    records: [] as { date: string; ressigned: boolean }[],
  },

  // 奖励
  rewards: {
    boxes: [
      { id: 'rb1', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/9aca7cde157d43f59a7c5306e6551808.jpg', status: 'claimed' },
      { id: 'rb2', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/c2f496256490418dbe8f9b81264c31fc.jpg', status: 'available' },
      { id: 'rb3', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/9774d8387bb045319a4b79032089955d.jpg', status: 'available' },
      { id: 'rb4', image: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/7369c4461c1947708f11df6b0335b4d4.jpg', status: 'locked' },
    ],
    tasks: [
      { id: 't_login', title: '登录游戏', desc: '日常登录即可获得精力', icon: 'check-fill', progress: 1, target: 1, done: true },
      { id: 't_share', title: '分享动态', desc: '让更多人认识呦呦', icon: 'share-forward-fill', progress: 0, target: 1, done: false, action: '去分享', actionTarget: '/pages/friends/friends' },
      { id: 't_touch', title: '抚摸呦呦', desc: '与呦呦互动', icon: 'heart-fill', progress: 0, target: 3, done: false, action: '去抚摸', actionTarget: '/pages/home/home' },
    ],
  },

  // 好友
  friends: {
    list: [
      { id: 'f1', name: "球球's 圆圆", avatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/eb8cc37f52094938a262e438ded0887c.jpg', level: 11, active: 2, online: true },
      { id: 'f2', name: '大福', avatar: 'https://modao.cc/agent-py/media/generated_images/2026-06-25/eb8cc37f52094938a262e438ded0887c.jpg', level: 5, active: 0, online: false },
    ],
    notices: [
      { id: 'n1', fromName: "球球's 圆圆", text: '戳了戳 木木！', date: '2025-11-09', read: false },
    ],
  },

  // 心事日记
  diary: {
    companionDays: 231,
    entries: [
      { id: 'd1', date: '', time: '22:00', title: '今天也是被爱着的崽', content: '今天被夸可爱的时候，整个毛球都要烧起来啦，果然主人的怀抱最温暖了...', type: 'diary' },
      { id: 'd2', date: '', time: '21:31', content: '刚才她指尖蹭过我额头的温度，像千绪之森刚冒头的嫩芽，痒痒的又很安心。', type: 'os' },
    ],
  },

  // 周报
  weeklyReport: {
    period: '2026-06-14 ~ 2026-06-20',
    mbtiType: 'ENFP',
    mbti: { ei: 61.1, sn: 77.1, tf: 79.2, jp: 85.3 },
    summary: '这一周呦呦的性格还保持着原本的状态。如果想让它的性格有所改变，可以尝试带它去不同的场景探索哦~',
    mood: 89,
    interactions: 124,
  },
}
