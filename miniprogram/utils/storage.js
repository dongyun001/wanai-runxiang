const PREFIX = 'demo:';

function get(key, fallback) {
  const value = wx.getStorageSync(PREFIX + key);
  return value === '' || value === undefined ? fallback : value;
}

function set(key, value) {
  wx.setStorageSync(PREFIX + key, value);
}

function remove(key) {
  wx.removeStorageSync(PREFIX + key);
}

module.exports = { get, set, remove, PREFIX };
