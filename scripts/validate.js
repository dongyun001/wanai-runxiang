/**
 * 骨架自检：
 * 1. app.json 里声明的页面文件是否齐全；
 * 2. 所有 JS 是否能通过语法检查；
 * 3. 所有 JSON 是否能解析；
 * 4. tabBar 是否指向已声明页面。
 * 用法：node scripts/validate.js
 */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const MP = path.join(ROOT, 'miniprogram');
const errors = [];

function walk(dir, files) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
    if (entry.name === 'node_modules' || entry.name === 'miniprogram_npm') return;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  });
}

const app = JSON.parse(fs.readFileSync(path.join(MP, 'app.json'), 'utf8'));

const routes = app.pages.slice();
(app.subpackages || []).forEach((pkg) => {
  pkg.pages.forEach((page) => routes.push(pkg.root + '/' + page));
});

routes.forEach((route) => {
  ['.js', '.json', '.wxml'].forEach((ext) => {
    const file = path.join(MP, route + ext);
    if (!fs.existsSync(file)) errors.push('缺少页面文件：' + route + ext);
  });
});

(app.tabBar.list || []).forEach((item) => {
  if (routes.indexOf(item.pagePath) === -1) {
    errors.push('tabBar 指向未声明页面：' + item.pagePath);
  }
});

const files = [];
walk(MP, files);
walk(path.join(ROOT, 'scripts'), files);

files.forEach((file) => {
  if (file.endsWith('.json')) {
    try {
      JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (e) {
      errors.push('JSON 解析失败：' + path.relative(ROOT, file) + ' → ' + e.message);
    }
  }
  if (file.endsWith('.js')) {
    try {
      execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
    } catch (e) {
      errors.push('JS 语法错误：' + path.relative(ROOT, file) + '\n' + e.stderr.toString());
    }
  }
});

console.log('页面路由：' + routes.length + ' 条');
console.log('检查文件：' + files.length + ' 个');

if (errors.length) {
  console.error('\n发现 ' + errors.length + ' 个问题：');
  errors.forEach((msg) => console.error('- ' + msg));
  process.exit(1);
}

console.log('自检通过 ✅');
