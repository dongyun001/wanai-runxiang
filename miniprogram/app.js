const env = require('./config/env');
const storage = require('./utils/storage');

App({
  globalData: {
    mode: env.MODE,
    role: 'customer',
    user: null,
  },

  onLaunch() {
    if (env.MODE === 'cloud' && env.CLOUD_ENV) {
      wx.cloud.init({
        env: env.CLOUD_ENV,
        traceUser: true,
      });
    }
    this.globalData.role = storage.get('role', 'customer');
  },
});
