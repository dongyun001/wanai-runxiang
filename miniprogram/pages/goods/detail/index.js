const api = require('../../../services/api');

Page({
  data: {
    id: '',
    goods: null,
    skuIndex: 0,
    qty: 1,
    loading: true,
    error: '',
  },

  onLoad(options) {
    this.setData({ id: options.id || '' });
    this.load();
  },

  async load() {
    this.setData({ loading: true, error: '' });
    try {
      const goods = await api.getGoodsDetail(this.data.id);
      this.setData({ goods, loading: false });
    } catch (error) {
      this.setData({ error: error.message || '加载失败', loading: false });
    }
  },

  onSelectSku(event) {
    this.setData({ skuIndex: Number(event.currentTarget.dataset.index) });
  },

  onQtyMinus() {
    if (this.data.qty <= 1) return;
    this.setData({ qty: this.data.qty - 1 });
  },

  onQtyPlus() {
    if (this.data.qty >= 9) return;
    this.setData({ qty: this.data.qty + 1 });
  },

  onTapTrace() {
    const batchId = this.data.goods.trace && this.data.goods.trace.batchId;
    if (!batchId) return wx.showToast({ title: '该商品暂未绑定批次', icon: 'none' });
    wx.navigateTo({ url: '/pages/trace/index?batchId=' + batchId });
  },

  onTapFarmer() {
    const farmerId = this.data.goods.farmer && this.data.goods.farmer.id;
    if (!farmerId) return;
    wx.navigateTo({ url: '/pages/farmer/detail/index?id=' + farmerId });
  },

  onTapMerchant(event) {
    const id = event.currentTarget.dataset.id;
    wx.navigateTo({ url: '/packageMerchant/pages/detail/index?id=' + id });
  },

  onBuy() {
    wx.showToast({ title: '下单流程第 3 周接入', icon: 'none' });
  },

  onCart() {
    wx.showToast({ title: '购物车第 3 周接入', icon: 'none' });
  },

  onService() {
    wx.showToast({ title: '客服接入中', icon: 'none' });
  },
});
