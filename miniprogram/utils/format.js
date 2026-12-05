function pad(n) {
  return n < 10 ? '0' + n : '' + n;
}

/** 金额展示：统一保留两位小数（数据源存储单位为元） */
function formatPrice(value) {
  return Number(value || 0).toFixed(2);
}

function formatTime(timestamp) {
  const d = new Date(timestamp || Date.now());
  return (
    d.getFullYear() +
    '-' +
    pad(d.getMonth() + 1) +
    '-' +
    pad(d.getDate()) +
    ' ' +
    pad(d.getHours()) +
    ':' +
    pad(d.getMinutes())
  );
}

function formatDate(timestamp) {
  const d = new Date(timestamp || Date.now());
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
}

function dateOffset(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return formatDate(d.getTime());
}

module.exports = { formatPrice, formatTime, formatDate, dateOffset };
