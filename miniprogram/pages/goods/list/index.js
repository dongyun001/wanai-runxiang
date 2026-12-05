const api = require('../../../services/api');

const CATEGORIES = [
  { id: '', name: '全部' },
  { id: 'sachet', name: '香囊' },
  { id: 'footbath', name: '足浴包' },
  { id: 'moxa', name: '艾条' },
  { id: 'pillow', name: '艾枕' },
];

Page({
  data: {
    categories: CATEGORIES,
    activeCategory: '',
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
      const list = await api.getGoodsList({
        categoryId: this.data.activeCategory,
        sort: 'sales',
      });
      this.setData({ list, loading: false });
    } catch (error) {
      this.setData({ error: error.message || '加载失败', loading: false });
    }
  },

  onTapCategory(event) {
    const id = event.currentTarget.dataset.id;
    if (id === this.data.activeCategory) return;
    this.setData({ activeCategory: id }, () => this.load());
  },

  onTapGoods(event) {
    wx.navigateTo({ url: '/pages/goods/detail/index?id=' + event.detail.id });
  },
});
