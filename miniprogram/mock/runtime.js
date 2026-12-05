const storage = require('../utils/storage');
const { dateOffset } = require('../utils/format');

const KEY = 'runtime';
const DAY = 24 * 60 * 60 * 1000;

/**
 * 演示运行时数据：种子数据是只读的，这里放"本次演示过程中新产生"的订单/预约/评价。
 * reset() 清掉本对象即可恢复初始状态，种子数据不受影响。
 */
function buildDefault() {
  const now = Date.now();
  return {
    seq: 2000,
    role: 'customer',
    quizResults: [],
    submissions: [],
    orders: [
      {
        id: 'o_1001',
        openid: 'demo',
        status: 'SHIPPED',
        payMode: 'mock',
        items: [
          {
            goodsId: 'g_001',
            title: '端午安神香囊',
            skuName: '标准款',
            price: 39.9,
            qty: 1,
            initial: '端',
          },
        ],
        amount: 39.9,
        address: {
          name: '张同学',
          phone: '138****0000',
          detail: '河南省南阳市宛城区仲景路 88 号',
        },
        remark: '',
        createdAt: now - 2 * DAY,
        paidAt: now - 2 * DAY,
      },
      {
        id: 'o_1002',
        openid: 'demo',
        status: 'COMPLETED',
        payMode: 'mock',
        items: [
          {
            goodsId: 'g_002',
            title: '艾叶足浴包',
            skuName: '10 包装',
            price: 29.9,
            qty: 2,
            initial: '艾',
          },
        ],
        amount: 59.8,
        address: {
          name: '张同学',
          phone: '138****0000',
          detail: '河南省南阳市宛城区仲景路 88 号',
        },
        remark: '放门口即可',
        createdAt: now - 6 * DAY,
        paidAt: now - 6 * DAY,
        completedAt: now - 3 * DAY,
      },
    ],
    bookings: [
      {
        id: 'b_1001',
        openid: 'demo',
        merchantId: 'm_001',
        projectId: 'p_001',
        projectName: '香囊手作体验',
        date: dateOffset(3),
        period: '09:30-11:30',
        people: 2,
        contactName: '张同学',
        phone: '138****0000',
        note: '',
        code6: '382915',
        status: 'PENDING',
        createdAt: now - DAY,
      },
      {
        id: 'b_1002',
        openid: 'demo',
        merchantId: 'm_001',
        projectId: 'p_002',
        projectName: '艾草花束',
        date: dateOffset(-2),
        period: '13:30-15:30',
        people: 1,
        contactName: '张同学',
        phone: '138****0000',
        note: '',
        code6: '104726',
        status: 'COMPLETED',
        createdAt: now - 5 * DAY,
        verifiedAt: now - 2 * DAY,
        verifiedBy: 'demo-merchant',
      },
    ],
    reviews: [],
    shares: [],
    events: [],
  };
}

function read() {
  const stored = storage.get(KEY, null);
  return stored || buildDefault();
}

function write(runtime) {
  storage.set(KEY, runtime);
}

function reset() {
  storage.remove(KEY);
}

function getRole() {
  return read().role || 'customer';
}

function setRole(role) {
  const runtime = read();
  runtime.role = role;
  write(runtime);
  storage.set('role', role);
}

module.exports = { read, write, reset, getRole, setRole };
