const api = require('../../../services/api');
const env = require('../../../config/env');

const ROLES = [
  { id: 'customer', name: '顾客' },
  { id: 'farmer', name: '农户' },
  { id: 'merchant', name: '商家' },
];

Page({
  data: {
    mode: env.MODE,
    version: env.VERSION,
    roles: ROLES,
    role: 'customer',
    dashboard: {},
    loading: false,
  },

  onShow() {
    this.load();
  },

  async load() {
    const role = await api.getRole();
    const dashboard = await api.getDashboard();
    this.setData({ role, dashboard });
  },

  async onSwitchRole(event) {
    const role = event.currentTarget.dataset.role;
    if (role === this.data.role) return;
    await api.switchRole(role);
    this.setData({ role });
    wx.showToast({ title: '已切换为' + (role === 'farmer' ? '农户' : role === 'merchant' ? '商家' : '顾客'), icon: 'none' });
  },

  async onReset() {
    const confirm = await new Promise((resolve) => {
      wx.showModal({
        title: '重置演示数据',
        content: '将清空本次演示产生的订单、预约与评价，恢复初始状态。',
        success: (res) => resolve(res.confirm),
        fail: () => resolve(false),
      });
    });
    if (!confirm) return;
    await api.resetDemo();
    await this.load();
    wx.showToast({ title: '已恢复初始状态', icon: 'success' });
  },

  goHome() {
    wx.switchTab({ url: '/pages/home/index' });
  },
});
