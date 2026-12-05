/**
 * 生成占位页（只补齐缺失文件，不覆盖已开发页面）。
 * 用法：node scripts/scaffold-pages.js
 */
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..', 'miniprogram');

const pages = [
  ['pages/article/list/index', '艾草学堂'],
  ['pages/article/detail/index', '文章详情'],
  ['pages/quiz/intro/index', '测体质'],
  ['pages/quiz/run/index', '答题'],
  ['pages/quiz/result/index', '测评结果'],
  ['pages/order/confirm/index', '确认订单'],
  ['pages/order/result/index', '支付结果'],
  ['pages/order/list/index', '我的订单'],
  ['pages/order/detail/index', '订单详情'],
  ['pages/trace/index', '扫码溯源'],
  ['pages/booking/list/index', '我的预约'],
  ['pages/booking/detail/index', '预约详情'],
  ['pages/review/list/index', '评价'],
  ['pages/review/create/index', '写评价'],
  ['pages/farmer/detail/index', '农户故事'],
  ['pages/mine/login/index', '登录'],
  ['pages/mine/address/index', '地址管理'],
  ['pages/mine/faq/index', '常见问题'],
  ['pages/mine/about/index', '关于我们'],
  ['pages/diy/index', '定制'],
  ['packageAI/pages/usage/index', 'AI 用途助手'],
  ['packageAI/pages/match/index', '药材配伍'],
  ['packageAI/pages/plan/index', '方案详情'],
  ['packageDIY/pages/designer/index', '定制设计器'],
  ['packageDIY/pages/preview/index', '效果预览'],
  ['packageDIY/pages/inspiration/list/index', 'DIY 灵感'],
  ['packageDIY/pages/inspiration/detail/index', '灵感详情'],
  ['packageMerchant/pages/detail/index', '商家详情'],
  ['packageMerchant/pages/booking/index', '预约'],
  ['packageMerchant/pages/booking/success/index', '预约成功'],
  ['packageMerchant/pages/verify/index', '核销'],
  ['packageMerchant/pages/workbench/index', '农户工作台'],
  ['packageMerchant/pages/goods-submit/index', '提交商品'],
];

let created = 0;
let skipped = 0;

function writeIfMissing(file, content) {
  if (fs.existsSync(file)) {
    skipped += 1;
    return;
  }
  fs.writeFileSync(file, content, 'utf8');
  created += 1;
}

pages.forEach(([route, title]) => {
  const base = path.join(root, route);
  fs.mkdirSync(path.dirname(base), { recursive: true });

  writeIfMissing(base + '.js', 'Page({\n  data: {},\n});\n');

  writeIfMissing(
    base + '.json',
    JSON.stringify({ navigationBarTitleText: title, usingComponents: {} }, null, 2) + '\n'
  );

  writeIfMissing(
    base + '.wxml',
    '<view class="page placeholder">\n' +
      '  <view class="placeholder-card">\n' +
      '    <view class="placeholder-title">' + title + '</view>\n' +
      '    <view class="placeholder-desc">骨架页 · 待开发（见开发实施计划）</view>\n' +
      '  </view>\n' +
      '</view>\n'
  );
});

console.log('占位页处理完成：新建 ' + created + ' 个文件，跳过已存在 ' + skipped + ' 个文件。');
