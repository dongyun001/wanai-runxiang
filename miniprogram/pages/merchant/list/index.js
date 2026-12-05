const api = require('../../../services/api');

const TYPES = ['全部', '手作', '艾灸', '采摘'];

Page({
  data: {
    types: TYPES,
    activeType: '全部',
    list: [],
    loading: true,
    error: '',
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
      const list = await api.getMerchantList({
        type: this.data.activeType,
      });
      this.setData({ list, loading: false });
    } catch (error) {
      this.setData({ error: error.message || '加载失败', loading: false });
    }
  },

  onTapType(event) {
    const type = event.currentTarget.dataset.type;
    if (type === this.data.activeType) return;
    this.setData({ activeType: type }, () => this.load());
  },

  onTapMerchant(event) {
    const id = event.currentTarget.dataset.id;
    wx.navigateTo({ url: '/packageMerchant/pages/detail/index?id=' + id });
  },
});
