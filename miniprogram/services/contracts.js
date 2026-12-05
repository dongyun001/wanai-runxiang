/**
 * 数据契约（A 阶段以注释为准，B 阶段换成 TypeScript 或 JSON Schema）。
 *
 * 约定：
 * 1. 金额单位统一为「元」（Number，页面展示保留两位小数）；B 阶段接微信支付时在支付层转「分」。
 * 2. 所有接口返回 Promise，失败统一 reject(Error)，页面 catch 后展示错误态。
 * 3. 所有 Mock 记录带 isDemo: true，演示环境可据此显示标识。
 * 4. 页面禁止直接引用 mock/ 或云数据库，只能调 services/api.js。
 *
 * 核心返回结构：
 * goods   { id, title, subtitle, categoryId, cover, images[], price, originPrice, sales,
 *           stock, tags[], traceBatchId, farmerId, merchantIds[], ingredients, usage,
 *           taboo, storage, desc, skus[], status, sort }
 * article { id, title, cover, category, tags[], summary, content, video, taboo,
 *           relatedGoods[], relatedMerchantTypes[], publishAt, views }
 * merchant{ id, name, type, cover, images[], intro, address, distance, phone, businessHours,
 *           priceRange, rating, reviewCount, isPartner, projects[] }
 * booking { id, merchantId, projectId, projectName, date, period, people, contactName,
 *           phone, note, code6, status, verifiedAt, verifiedBy }
 * order   { id, status, payMode, items[], amount, address, remark, createdAt, paidAt }
 */
module.exports = {};
