const homeSeed = require('../../mock/seed/home');
const goodsSeed = require('../../mock/seed/goods');
const articleSeed = require('../../mock/seed/articles');
const merchantSeed = require('../../mock/seed/merchants');
const farmerSeed = require('../../mock/seed/farmers');
const traceSeed = require('../../mock/seed/traces');
const quizSeed = require('../../mock/seed/quizzes');
const reviewSeed = require('../../mock/seed/reviews');
const aiPlanSeed = require('../../mock/seed/aiPlans');
const runtime = require('../../mock/runtime');
const { formatPrice, formatTime, formatDate } = require('../../utils/format');

const ORDER_STATUS_TEXT = {
  PENDING_PAY: '待付款',
  PENDING_SHIP: '待发货',
  SHIPPED: '待收货',
  COMPLETED: '已完成',
  REFUNDING: '售后中',
  CANCELLED: '已取消',
};

const BOOKING_STATUS_TEXT = {
  PENDING: '待使用',
  PENDING_CONFIRM: '待确认',
  COMPLETED: '已完成',
  CANCELLED: '已取消',
  NO_SHOW: '已爽约',
  EXPIRED: '已过期',
};

const PERIODS = [
  { id: 'p_am', label: '09:30-11:30' },
  { id: 'p_pm1', label: '13:30-15:30' },
  { id: 'p_pm2', label: '15:30-17:30' },
];

const delay = (ms = 120) => new Promise((resolve) => setTimeout(resolve, ms));
const reject = (message) => Promise.reject(new Error(message));

function presentGoods(goods) {
  return Object.assign({}, goods, {
    priceText: formatPrice(goods.price),
    originPriceText: goods.originPrice ? formatPrice(goods.originPrice) : '',
    initial: (goods.title || '艾').slice(0, 1),
  });
}

function presentMerchant(merchant) {
  return Object.assign({}, merchant, {
    initial: (merchant.name || '店').slice(0, 1),
    distanceText: merchant.distance + 'km',
    ratingText: Number(merchant.rating || 0).toFixed(1),
    partnerText: merchant.isPartner ? '可预约' : '仅推荐',
  });
}

function presentOrder(order) {
  return Object.assign({}, order, {
    statusText: ORDER_STATUS_TEXT[order.status] || order.status,
    amountText: formatPrice(order.amount),
    createdAtText: formatTime(order.createdAt),
  });
}

function normalizeBooking(booking) {
  if (booking.status === 'PENDING' && booking.date < formatDate(Date.now())) {
    return Object.assign({}, booking, { status: 'EXPIRED' });
  }
  return booking;
}

function presentBooking(booking) {
  const merchant = merchantSeed.find((m) => m.id === booking.merchantId);
  return Object.assign({}, normalizeBooking(booking), {
    statusText: BOOKING_STATUS_TEXT[normalizeBooking(booking).status] || booking.status,
    merchantName: merchant ? merchant.name : '未知商家',
    merchantAddress: merchant ? merchant.address : '',
    dateText: booking.date + ' ' + booking.period,
  });
}

async function getHome() {
  await delay();
  const rt = runtime.read();
  return {
    banners: homeSeed.banners,
    entries: homeSeed.entries,
    season: homeSeed.season,
    stats: {
      orders: homeSeed.baseStats.orders + rt.orders.length,
      farmers: homeSeed.baseStats.farmers + farmerSeed.length,
      shares: homeSeed.baseStats.shares + rt.shares.length,
    },
    goods: goodsSeed.filter((g) => g.status === 'on').slice(0, 4).map(presentGoods),
    articles: articleSeed.slice(0, 2),
  };
}

async function getGoodsList(query) {
  await delay();
  const q = query || {};
  let list = goodsSeed.filter((g) => g.status === 'on');
  if (q.categoryId) {
    list = list.filter((g) => g.categoryId === q.categoryId);
  }
  if (q.keyword) {
    const keyword = q.keyword.trim();
    list = list.filter((g) => g.title.indexOf(keyword) > -1);
  }
  if (q.sort === 'sales') {
    list = list.slice().sort((a, b) => b.sales - a.sales);
  }
  if (q.sort === 'price_asc') {
    list = list.slice().sort((a, b) => a.price - b.price);
  }
  return list.map(presentGoods);
}

async function getGoodsDetail(id) {
  await delay();
  const goods = goodsSeed.find((g) => g.id === id);
  if (!goods) return reject('商品不存在或已下架');
  const trace = traceSeed.find((t) => t.batchId === goods.traceBatchId) || null;
  const farmer = farmerSeed.find((f) => f.id === goods.farmerId) || null;
  const merchants = merchantSeed
    .filter((m) => (goods.merchantIds || []).indexOf(m.id) > -1)
    .map(presentMerchant);
  return Object.assign(presentGoods(goods), { trace, farmer, merchants });
}

async function getArticleList(query) {
  await delay();
  const q = query || {};
  let list = articleSeed.slice();
  if (q.category && q.category !== '全部') {
    list = list.filter((a) => a.category === q.category);
  }
  return list.map((item) => {
    const copy = Object.assign({}, item);
    delete copy.content;
    return copy;
  });
}

async function getArticle(id) {
  await delay();
  const article = articleSeed.find((a) => a.id === id);
  if (!article) return reject('文章不存在');
  const goods = goodsSeed.filter((g) => (article.relatedGoods || []).indexOf(g.id) > -1).map(presentGoods);
  return Object.assign({}, article, { goods });
}

async function getMerchantList(query) {
  await delay();
  const q = query || {};
  let list = merchantSeed.slice();
  if (q.type && q.type !== '全部') {
    list = list.filter((m) => m.type === q.type);
  }
  if (q.onlyPartner) {
    list = list.filter((m) => m.isPartner);
  }
  return list.map(presentMerchant);
}

async function getMerchantDetail(id) {
  await delay();
  const merchant = merchantSeed.find((m) => m.id === id);
  if (!merchant) return reject('商家不存在');
  return presentMerchant(merchant);
}

async function getSlots(merchantId, date) {
  await delay(80);
  const rt = runtime.read();
  return PERIODS.map((period) => {
    const capacity = 6;
    const used = rt.bookings.filter(
      (b) =>
        b.merchantId === merchantId &&
        b.date === date &&
        b.period === period.label &&
        (b.status === 'PENDING' || b.status === 'COMPLETED')
    ).length;
    return {
      id: period.id,
      label: period.label,
      capacity,
      remaining: Math.max(0, capacity - used),
    };
  });
}

function uniqueCode6(bookings) {
  const used = {};
  bookings.forEach((b) => {
    if (b.status === 'PENDING' || b.status === 'PENDING_CONFIRM') used[b.code6] = true;
  });
  let code = '';
  do {
    code = String(Math.floor(100000 + Math.random() * 900000));
  } while (used[code]);
  return code;
}

async function createBooking(payload) {
  await delay();
  const data = payload || {};
  if (!data.merchantId || !data.projectId) return reject('请选择体验项目');
  if (!data.date || !data.period) return reject('请选择日期与时段');
  if (!data.contactName || !data.phone) return reject('请填写联系人与手机号');

  const rt = runtime.read();
  const merchant = merchantSeed.find((m) => m.id === data.merchantId);
  if (!merchant) return reject('商家不存在');
  if (!merchant.isPartner) return reject('该商家暂未开放预约');

  const project = (merchant.projects || []).find((p) => p.id === data.projectId);
  if (!project) return reject('体验项目不存在');

  const slots = await getSlots(data.merchantId, data.date);
  const slot = slots.find((s) => s.label === data.period);
  if (!slot || slot.remaining <= 0) return reject('该时段已约满，请换一个时段');

  const booking = {
    id: 'b_' + ++rt.seq,
    openid: 'demo',
    merchantId: data.merchantId,
    projectId: data.projectId,
    projectName: project.name,
    date: data.date,
    period: data.period,
    people: Math.max(1, Number(data.people) || 1),
    contactName: data.contactName,
    phone: data.phone,
    note: data.note || '',
    code6: uniqueCode6(rt.bookings),
    status: 'PENDING',
    createdAt: Date.now(),
  };
  rt.bookings.unshift(booking);
  runtime.write(rt);
  return presentBooking(booking);
}

async function getBookingList() {
  await delay();
  const rt = runtime.read();
  return rt.bookings
    .slice()
    .sort((a, b) => b.createdAt - a.createdAt)
    .map(presentBooking);
}

async function cancelBooking(id) {
  await delay();
  const rt = runtime.read();
  const booking = rt.bookings.find((b) => b.id === id);
  if (!booking) return reject('预约不存在');
  if (booking.status !== 'PENDING') return reject('当前状态不可取消');
  booking.status = 'CANCELLED';
  booking.cancelledAt = Date.now();
  runtime.write(rt);
  return presentBooking(booking);
}

async function verifyBooking(input) {
  await delay();
  const key = String(input || '').trim();
  if (!key) return reject('请输入核销码');
  const rt = runtime.read();
  const booking = rt.bookings.find((b) => b.code6 === key || 'B:' + b.id === key);
  if (!booking) return reject('核销码不存在');
  if (booking.status === 'COMPLETED') return reject('该预约已核销，请勿重复操作');
  if (booking.status !== 'PENDING') return reject('该预约当前状态不可核销');
  booking.status = 'COMPLETED';
  booking.verifiedAt = Date.now();
  booking.verifiedBy = 'demo-merchant';
  runtime.write(rt);
  return presentBooking(booking);
}

async function createOrder(payload) {
  await delay(160);
  const data = payload || {};
  const goods = goodsSeed.find((g) => g.id === data.goodsId);
  if (!goods) return reject('商品不存在');
  const sku = (goods.skus || []).find((s) => s.id === data.skuId) || (goods.skus || [])[0];
  const qty = Math.max(1, Number(data.qty) || 1);
  const price = sku ? sku.price : goods.price;
  const rt = runtime.read();
  const order = {
    id: 'o_' + ++rt.seq,
    openid: 'demo',
    status: 'PENDING_PAY',
    payMode: 'mock',
    items: [
      {
        goodsId: goods.id,
        title: goods.title,
        skuName: sku ? sku.name : '默认',
        price,
        qty,
        initial: goods.title.slice(0, 1),
      },
    ],
    amount: Number((price * qty).toFixed(2)),
    address: data.address || {
      name: '张同学',
      phone: '138****0000',
      detail: '河南省南阳市宛城区仲景路 88 号',
    },
    remark: data.remark || '',
    createdAt: Date.now(),
  };
  rt.orders.unshift(order);
  runtime.write(rt);
  return presentOrder(order);
}

async function mockPay(orderId) {
  await delay(600);
  const rt = runtime.read();
  const order = rt.orders.find((o) => o.id === orderId);
  if (!order) return reject('订单不存在');
  if (order.status !== 'PENDING_PAY') return reject('订单状态不可支付');
  order.status = 'PENDING_SHIP';
  order.paidAt = Date.now();
  runtime.write(rt);
  return presentOrder(order);
}

async function getOrderList(status) {
  await delay();
  const rt = runtime.read();
  let list = rt.orders.slice();
  if (status && status !== 'ALL') {
    list = list.filter((o) => o.status === status || (status === 'AFTER_SALE' && o.status === 'REFUNDING'));
  }
  return list.sort((a, b) => b.createdAt - a.createdAt).map(presentOrder);
}

async function getOrderDetail(id) {
  await delay();
  const rt = runtime.read();
  const order = rt.orders.find((o) => o.id === id);
  if (!order) return reject('订单不存在');
  return presentOrder(order);
}

async function cancelOrder(id) {
  await delay();
  const rt = runtime.read();
  const order = rt.orders.find((o) => o.id === id);
  if (!order) return reject('订单不存在');
  if (order.status !== 'PENDING_PAY') return reject('当前状态不可取消');
  order.status = 'CANCELLED';
  runtime.write(rt);
  return presentOrder(order);
}

async function getTrace(batchId) {
  await delay(80);
  const trace = traceSeed.find((t) => t.batchId === batchId);
  if (!trace) return reject('批次不存在');
  const goods = goodsSeed.find((g) => g.id === trace.goodsId);
  const farmer = goods ? farmerSeed.find((f) => f.id === goods.farmerId) : null;
  return Object.assign({}, trace, { goods: goods ? presentGoods(goods) : null, farmer });
}

async function getReviewList(merchantId) {
  await delay();
  const rt = runtime.read();
  const list = reviewSeed
    .filter((r) => r.merchantId === merchantId)
    .concat(rt.reviews.filter((r) => r.merchantId === merchantId));
  return list
    .sort((a, b) => b.createdAt - a.createdAt)
    .map((r) =>
      Object.assign({}, r, {
        createdAtText: formatTime(r.createdAt),
        replyText: r.reply ? r.reply.content : '',
      })
    );
}

async function createReview(payload) {
  await delay();
  const data = payload || {};
  const rt = runtime.read();
  const booking = rt.bookings.find((b) => b.id === data.bookingId);
  if (!booking) return reject('预约不存在');
  if (booking.status !== 'COMPLETED') return reject('到店核销后才能评价');
  if (rt.reviews.some((r) => r.bookingId === data.bookingId)) return reject('该预约已评价');
  const rating = Number(data.rating);
  if (!(rating >= 1 && rating <= 5)) return reject('请选择 1—5 星评分');
  const content = String(data.content || '').trim();
  if (content.length < 2) return reject('请填写评价内容');
  if (content.length > 200) return reject('评价内容不超过 200 字');
  const review = {
    id: 'r_' + ++rt.seq,
    bookingId: data.bookingId,
    merchantId: booking.merchantId,
    openid: 'demo',
    user: '演示用户',
    rating,
    content,
    images: [],
    reply: null,
    status: 'APPROVED',
    createdAt: Date.now(),
  };
  rt.reviews.unshift(review);
  runtime.write(rt);
  return Object.assign({}, review, { createdAtText: formatTime(review.createdAt) });
}

async function replyReview() {
  return reject('商家回复将在省赛阶段开放');
}

async function getQuiz(type) {
  await delay(80);
  const quiz = quizSeed[type];
  if (!quiz) return reject('问卷不存在');
  return {
    id: quiz.id,
    type: quiz.type,
    title: quiz.title,
    intro: quiz.intro,
    questions: quiz.questions,
  };
}

function pickBestResult(tags, resultMap) {
  const priority = ['gift', 'sleep', 'cold', 'offline', 'foot', 'sachet', 'freq', 'light', 'new'];
  const counts = {};
  tags.forEach((tag) => {
    counts[tag] = (counts[tag] || 0) + 1;
  });
  const keys = Object.keys(counts).sort((a, b) => {
    if (counts[b] !== counts[a]) return counts[b] - counts[a];
    return priority.indexOf(a) - priority.indexOf(b);
  });
  return keys.length ? keys[0] : 'default';
}

async function submitQuiz(type, answers) {
  await delay(200);
  const quiz = quizSeed[type];
  if (!quiz) return reject('问卷不存在');
  const picks = (answers || [])
    .map((index, i) => (quiz.questions[i] ? quiz.questions[i].options[index] : null))
    .filter(Boolean);
  if (picks.length !== quiz.questions.length) return reject('请完成所有题目');

  let result;
  if (type === 'newbie') {
    const tags = [];
    picks.forEach((option) => (option.tags || []).forEach((tag) => tags.push(tag)));
    const key = pickBestResult(tags, quiz.resultMap);
    const map = quiz.resultMap[key] || quiz.resultMap.default;
    result = {
      mainType: map.mainType,
      subType: '',
      goodsIds: map.goodsIds,
      usage: map.usage,
      taboo: map.taboo,
    };
  } else {
    const scores = {};
    picks.forEach((option) => {
      Object.keys(option.scores || {}).forEach((key) => {
        scores[key] = (scores[key] || 0) + option.scores[key];
      });
    });
    const sorted = Object.keys(scores).sort((a, b) => scores[b] - scores[a]);
    const main = sorted[0] || 'calm';
    const sub = sorted[1] || '';
    const map = quiz.resultMap[main] || quiz.resultMap.calm;
    result = {
      mainType: map.mainType,
      subType: sub ? quiz.labelMap[sub] || '' : '',
      goodsIds: map.goodsIds,
      usage: map.usage,
      taboo: map.taboo,
    };
  }

  const rt = runtime.read();
  const record = Object.assign(
    {
      id: 'q_' + ++rt.seq,
      type,
      answers: answers || [],
      createdAt: Date.now(),
    },
    result
  );
  rt.quizResults.unshift(record);
  runtime.write(rt);
  return record;
}

async function getQuizResult(id) {
  await delay(80);
  const rt = runtime.read();
  const record = rt.quizResults.find((item) => item.id === id);
  if (!record) return reject('测评结果不存在');
  const goods = goodsSeed.filter((g) => record.goodsIds.indexOf(g.id) > -1).map(presentGoods);
  return Object.assign({}, record, { goods });
}

function matchPlans(params) {
  const values = Object.keys(params || {})
    .map((key) => params[key])
    .filter(Boolean);
  const scored = aiPlanSeed
    .map((plan) => ({
      plan,
      score: (plan.match || []).filter((tag) => values.indexOf(tag) > -1).length,
    }))
    .sort((a, b) => b.score - a.score);
  const hit = scored.filter((item) => item.score > 0).map((item) => item.plan);
  return (hit.length ? hit : aiPlanSeed).slice(0, 3);
}

async function aiUsage(params) {
  await delay(300);
  return matchPlans(params);
}

async function aiMatch(params) {
  await delay(300);
  return matchPlans(params);
}

async function aiCopy(params) {
  await delay(400);
  const data = params || {};
  const name = data.name || '李秀兰';
  const village = data.village || '宛城区艾庄村';
  const product = data.product || '宛艾香囊';
  const years = data.years || 20;
  return {
    title: name + '家的' + product + '｜' + village + ' · ' + years + ' 年种植',
    detail:
      '来自' +
      village +
      '的' +
      product +
      '，由' +
      name +
      '一家按传统方式晾晒、分拣。' +
      '我们保留了小批量手工制作的方式，每一批都可以查到采摘与加工记录。',
    moment: '今年的艾草晒好了，做了一批' + product + '，喜欢艾香的可以试试。',
    notice: '以上内容为 AI 生成初稿，需运营核实后发布。',
  };
}

async function getWorkbench() {
  await delay();
  const rt = runtime.read();
  return {
    farmer: farmerSeed[0],
    stats: {
      products: farmerSeed[0].goodsIds.length,
      pending: rt.submissions.filter((s) => s.status === 'PENDING').length,
      orders: rt.orders.length,
    },
    submissions: rt.submissions.slice().sort((a, b) => b.createdAt - a.createdAt),
  };
}

async function submitGoods(payload) {
  await delay(300);
  const data = payload || {};
  if (!data.name) return reject('请填写商品名称');
  const rt = runtime.read();
  const submission = {
    id: 'sub_' + ++rt.seq,
    name: data.name,
    price: data.price || '',
    intro: data.intro || '',
    status: 'PENDING',
    createdAt: Date.now(),
  };
  rt.submissions.unshift(submission);
  runtime.write(rt);
  return submission;
}

async function getFarmer(id) {
  await delay(80);
  const farmer = farmerSeed.find((f) => f.id === id);
  if (!farmer) return reject('农户不存在');
  const goods = goodsSeed.filter((g) => farmer.goodsIds.indexOf(g.id) > -1).map(presentGoods);
  return Object.assign({}, farmer, { goods });
}

async function getPosterConfig(params) {
  await delay(80);
  const data = params || {};
  const farmer = farmerSeed.find((f) => f.id === data.id) || farmerSeed[0];
  return {
    width: 750,
    height: 1200,
    title: '我买的艾草，来自这位种了 ' + farmer.years + ' 年艾草的农户',
    farmer,
    story: farmer.story,
    qrText: '小程序码占位 · B 阶段接入 wxacode',
  };
}

async function getDashboard() {
  await delay(80);
  const rt = runtime.read();
  return {
    orders: rt.orders.length,
    paidOrders: rt.orders.filter((o) => o.status !== 'PENDING_PAY' && o.status !== 'CANCELLED').length,
    bookings: rt.bookings.length,
    verified: rt.bookings.filter((b) => b.status === 'COMPLETED').length,
    reviews: reviewSeed.length + rt.reviews.length,
    shares: homeSeed.baseStats.shares + rt.shares.length,
    farmers: homeSeed.baseStats.farmers + farmerSeed.length,
  };
}

async function track(event, payload) {
  const rt = runtime.read();
  rt.events.unshift({ event, payload: payload || {}, at: Date.now() });
  rt.events = rt.events.slice(0, 200);
  runtime.write(rt);
  return true;
}

async function resetDemo() {
  runtime.reset();
  return true;
}

async function switchRole(role) {
  if (['customer', 'farmer', 'merchant'].indexOf(role) === -1) return reject('角色不存在');
  runtime.setRole(role);
  return role;
}

async function getRole() {
  return runtime.getRole();
}

async function login() {
  await delay(200);
  return { openid: 'demo', role: runtime.getRole(), nickname: '演示用户' };
}

module.exports = {
  getHome,
  getGoodsList,
  getGoodsDetail,
  getArticleList,
  getArticle,
  getMerchantList,
  getMerchantDetail,
  getSlots,
  createBooking,
  getBookingList,
  cancelBooking,
  verifyBooking,
  createOrder,
  mockPay,
  getOrderList,
  getOrderDetail,
  cancelOrder,
  getTrace,
  getReviewList,
  createReview,
  replyReview,
  getQuiz,
  submitQuiz,
  getQuizResult,
  aiUsage,
  aiMatch,
  aiCopy,
  getWorkbench,
  submitGoods,
  getFarmer,
  getPosterConfig,
  getDashboard,
  track,
  resetDemo,
  switchRole,
  getRole,
  login,
};
