const storage = require('./storage');

/**
 * 统一埋点出口。A 阶段写本地 storage，B 阶段在 cloud 适配器里替换为写 events 集合。
 */
function track(event, payload) {
  try {
    const list = storage.get('events', []);
    list.unshift({ event, payload: payload || {}, at: Date.now() });
    storage.set('events', list.slice(0, 200));
  } catch (e) {
    // 埋点失败不影响主流程
  }
}

module.exports = { track };
