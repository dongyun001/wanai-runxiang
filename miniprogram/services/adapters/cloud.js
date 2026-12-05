/**
 * 云开发适配器（B 阶段实现）。
 * A 阶段不会走到这里：config/env.js 的 MODE = 'mock'。
 * 实现顺序按开发实施计划的 B 阶段：交易 → 供给 → 线下 → AI。
 */
const NAMES = [
  'getHome',
  'getGoodsList',
  'getGoodsDetail',
  'getArticleList',
  'getArticle',
  'getMerchantList',
  'getMerchantDetail',
  'getSlots',
  'createBooking',
  'getBookingList',
  'cancelBooking',
  'verifyBooking',
  'createOrder',
  'mockPay',
  'getOrderList',
  'getOrderDetail',
  'cancelOrder',
  'getTrace',
  'getReviewList',
  'createReview',
  'replyReview',
  'getQuiz',
  'submitQuiz',
  'getQuizResult',
  'aiUsage',
  'aiMatch',
  'aiCopy',
  'getWorkbench',
  'submitGoods',
  'getFarmer',
  'getPosterConfig',
  'getDashboard',
  'track',
  'resetDemo',
  'switchRole',
  'getRole',
  'login',
];

const impl = {};
NAMES.forEach((name) => {
  impl[name] = function notImplemented() {
    return Promise.reject(
      new Error('云开发适配器未实现：' + name + '（B 阶段接入，见开发实施计划第 6 节）')
    );
  };
});

module.exports = impl;
