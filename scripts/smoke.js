/**
 * Mock 数据层冒烟测试（Node 环境，用内存 storage 代替 wx.storage）。
 * 用法：node scripts/smoke.js
 */
const store = {};

global.wx = {
  getStorageSync(key) {
    return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : '';
  },
  setStorageSync(key, value) {
    store[key] = value;
  },
  removeStorageSync(key) {
    delete store[key];
  },
};

const api = require('../miniprogram/services/adapters/mock');

function assert(condition, message) {
  if (!condition) throw new Error('断言失败：' + message);
}

(async () => {
  const home = await api.getHome();
  assert(home.goods.length === 4, '首页应有 4 个明星产品');
  assert(home.entries.length === 10, '金刚区应有 10 个入口');

  const list = await api.getGoodsList({ categoryId: 'sachet' });
  assert(list.length === 1 && list[0].id === 'g_001', '香囊分类应有 1 个商品');

  const detail = await api.getGoodsDetail('g_001');
  assert(detail.trace && detail.trace.batchId === 'b_001', '商品应带溯源批次');
  assert(detail.merchants.length === 2, '商品应关联 2 家工坊');

  const order = await api.createOrder({ goodsId: 'g_001', skuId: 's_001', qty: 2 });
  assert(order.amount === 79.8 && order.statusText === '待付款', '下单金额与状态正确');
  const paid = await api.mockPay(order.id);
  assert(paid.statusText === '待发货', '模拟支付后应为待发货');

  const booking = await api.createBooking({
    merchantId: 'm_001',
    projectId: 'p_001',
    date: '2027-01-01',
    period: '09:30-11:30',
    people: 2,
    contactName: '测试',
    phone: '13800000000',
  });
  assert(booking.code6.length === 6 && booking.statusText === '待使用', '预约应生成 6 位核销码');

  const verified = await api.verifyBooking(booking.code6);
  assert(verified.statusText === '已完成', '核销后应为已完成');

  const review = await api.createReview({ bookingId: booking.id, rating: 5, content: '体验很好' });
  assert(review.id && review.rating === 5, '核销后可评价');

  let duplicated = false;
  try {
    await api.verifyBooking(booking.code6);
  } catch (error) {
    duplicated = true;
  }
  assert(duplicated, '重复核销应报错');

  const quiz = await api.submitQuiz('newbie', [0, 1, 1]);
  assert(quiz.mainType === '睡眠困扰', '新手问卷结果映射正确');

  const dashboard = await api.getDashboard();
  assert(dashboard.verified >= 2, '看板应统计到已核销预约');

  console.log('Mock 数据层冒烟测试通过 ✅');
  console.log('订单：' + order.id + ' / 预约：' + booking.id + ' / 核销码：' + booking.code6);
  console.log('看板：' + JSON.stringify(dashboard));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
