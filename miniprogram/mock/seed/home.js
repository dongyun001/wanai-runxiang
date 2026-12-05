module.exports = {
  banners: [
    {
      id: 'bn_001',
      title: '端午安康 · 香囊定制',
      subtitle: '刻上你的祝福，一周内发出',
      bg: 'linear-gradient(135deg, #4A7C59 0%, #83AE92 100%)',
      path: '/pages/diy/index',
    },
    {
      id: 'bn_002',
      title: '道地宛艾 · 一物一码',
      subtitle: '扫码看看这块地的故事',
      bg: 'linear-gradient(135deg, #8C6A3F 0%, #C8A45D 100%)',
      path: '/pages/trace/index',
    },
    {
      id: 'bn_003',
      title: '3 分钟测体质',
      subtitle: '看看哪种艾草用法适合你',
      bg: 'linear-gradient(135deg, #5B7C8D 0%, #9DB8C4 100%)',
      path: '/pages/quiz/intro/index',
    },
  ],

  entries: [
    { id: 'e_01', name: '测体质', icon: '🌿', path: '/pages/quiz/intro/index' },
    { id: 'e_02', name: 'AI 识艾', icon: '📷', path: '' },
    { id: 'e_03', name: 'AI 问用途', icon: '💡', path: '' },
    { id: 'e_04', name: '艾草学堂', icon: '📖', path: '/pages/article/list/index' },
    { id: 'e_05', name: '扫码溯源', icon: '🔍', path: '/pages/trace/index' },
    { id: 'e_06', name: 'DIY 灵感', icon: '🧵', path: '' },
    { id: 'e_07', name: '工坊店铺', icon: '🏡', path: '/pages/merchant/list/index' },
    { id: 'e_08', name: '助农基地', icon: '🌾', path: '' },
    { id: 'e_09', name: '全部商品', icon: '🛒', path: '/pages/goods/list/index' },
    { id: 'e_10', name: '活动专区', icon: '🎁', path: '' },
  ],

  season: {
    term: '大雪',
    tip: '艾草泡脚：水温 40℃、15 分钟，睡前一次即可',
    goodsId: 'g_002',
  },

  baseStats: {
    orders: 1286,
    farmers: 21,
    shares: 462,
  },
};
