const env = require('../config/env');
const adapter = env.MODE === 'cloud' ? require('./adapters/cloud') : require('./adapters/mock');

/**
 * 页面唯一的数据入口。
 * 换数据源只改 config/env.js，页面代码不动。
 */
const api = {};
Object.keys(adapter).forEach((name) => {
  api[name] = function () {
    return adapter[name].apply(null, arguments);
  };
});

module.exports = api;
