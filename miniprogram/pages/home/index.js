const api = require('../../services/api');
const env = require('../../config/env');

const TAB_ROUTES = [
  '/pages/home/index',
  '/pages/goods/list/index',
  '/pages/diy/index',
  '/pages/merchant/list/index',
  '/pages/mine/index',
];

Page({
  data: {
    home: {
      banners: [],
      entries: [],
      season: {},
      stats: {},
      goods: [],
      articles: [],
    },
    loading: true,
    error: '',
    demo: env.DEMO,
  },

  onLoad() {
    this.load();
  },

  onPullDownRefresh() {
    this.load().finally(() => wx.stopPullDownRefresh());
  },

  async load() {
    this.setData({ loading: true, error: '' });
    try {
      const home = await api.getHome();
      this.setData({ home, loading: false });
    } catch (error) {
      this.setData({ error: error.message || '加载失败', loading: false });
    }
  },

  onTapEntry(event) {
    const path = event.currentTarget.dataset.path;
    if (!path) {
      wx.showToast({ title: '该功能第 2—5 周接入', icon: 'none' });
      return;
    }
    if (TAB_ROUTES.indexOf(path) > -1) {
      wx.switchTab({ url: path });
      return;
    }
    wx.navigateTo({
      url: path,
      fail: () => wx.showToast({ title: '页面建设中', icon: 'none' }),
    });
  },

  onTapGoods(event) {
    const id = event.detail.id;
    wx.navigateTo({ url: '/pages/goods/detail/index?id=' + id });
  },

  onTapArticle(event) {
    const id = event.currentTarget.dataset.id;
    wx.navigateTo({ url: '/pages/article/detail/index?id=' + id });
  },

  onTapSeason() {
    const id = this.data.home.season.goodsId;
    if (id) {
      wx.navigateTo({ url: '/pages/goods/detail/index?id=' + id });
    }
  },

  goMall() {
    wx.switchTab({ url: '/pages/goods/list/index' });
  },

  onSearchTap() {
    wx.showToast({ title: '搜索第 2 周接入', icon: 'none' });
  },

  onShareAppMessage() {
    return {
      title: '宛艾润乡 · 道地宛艾，一物一码',
      path: '/pages/home/index',
    };
  },
});
