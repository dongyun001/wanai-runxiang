/**
 * 全局环境配置。
 * MODE = 'mock'  校赛演示版：读本地种子数据，不依赖云环境。
 * MODE = 'cloud' 省赛/上线版：读云数据库，CLOUD_ENV 必填。
 * 页面永远只调 services/api.js，本文件是唯一的数据源开关。
 */
module.exports = {
  MODE: 'mock',
  CLOUD_ENV: '',
  DEMO: true,
  VERSION: '0.1.0',

  // B 阶段逐模块灰度用，A 阶段全部走 mock
  FEATURES: {
    order: 'mock',
    booking: 'mock',
  },
};
