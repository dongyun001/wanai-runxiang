const api = require('../../services/api');
const env = require('../../config/env');

const ROLE_TEXT = {
  customer: '顾客',
  farmer: '农户',
  merchant: '商家',
};

const BASE_ENTRIES = [
  { name: '我的订单', path: '/pages/order/list/index' },
  { name: '我的预约', path: '/pages/booking/list/index' },
  { name: '我的评价', path: '/pages/review/list/index' },
  { name: '地址管理', path: '/pages/mine/address/index' },
  { name: '常见问题', path: '/pages/mine/faq/index' },
  { name: '关于我们', path: '/pages/mine/about/index' },
];

Page({
  data: {
    role: 'customer',
    roleText: '顾客',
    entries: BASE_ENTRIES,
    version: env.VERSION,
    demo: env.DEMO,
  },

  onShow() {
    this.refresh();
  },

  async refresh() {
    const role = await api.getRole();
    const entries = BASE_ENTRIES.slice();
    if (role === 'farmer') {
      entries.unshift({ name: '农户工作台', path: '/packageMerchant/pages/workbench/index' });
    }
    if (role === 'merchant') {
      entries.unshift({ name: '商家核销', path: '/packageMerchant/pages/verify/index' });
    }
    this.setData({
      role,
      roleText: ROLE_TEXT[role] || '顾客',
      entries,
    });
  },

  onTapEntry(event) {
    wx.navigateTo({
      url: event.currentTarget.dataset.path,
      fail: () => wx.showToast({ title: '页面建设中', icon: 'none' }),
    });
  },

  onVersionLongPress() {
    this.versionTaps = (this.versionTaps || 0) + 1;
    clearTimeout(this.versionTimer);
    this.versionTimer = setTimeout(() => {
      this.versionTaps = 0;
    }, 1500);

    if (this.versionTaps >= 5) {
      this.versionTaps = 0;
      wx.navigateTo({ url: '/pages/demo/console/index' });
    } else {
      wx.showToast({ title: '再长按 ' + (5 - this.versionTaps) + ' 次进入演示控制台', icon: 'none' });
    }
  },
});
