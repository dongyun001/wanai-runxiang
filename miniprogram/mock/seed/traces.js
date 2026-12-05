function buildTrace(batchId, goodsId, place, owner, harvestDate, queryCount) {
  return {
    batchId,
    goodsId,
    place,
    steps: [
      { key: 'plant', label: '种植', date: '2026-03-12', place, owner, image: '' },
      { key: 'pick', label: '采摘', date: harvestDate, place, owner, image: '' },
      { key: 'process', label: '加工', date: '2026-06-02', place: '合作社加工点', owner: '王师傅', image: '' },
      { key: 'qc', label: '质检', date: '2026-06-05', place: '第三方检测机构', owner: '质检员', image: '' },
      { key: 'ship', label: '发货', date: '2026-06-08', place: '南阳仓', owner: '仓管', image: '' },
    ],
    quality: {
      items: [
        { name: '含水率', result: '合格' },
        { name: '含绒量', result: '达标' },
        { name: '霉变 / 虫蛀', result: '未检出' },
      ],
      reportImage: '',
    },
    queryCount,
    isDemo: true,
  };
}

module.exports = [
  buildTrace('b_001', 'g_001', '宛城区艾庄村东坡地', '李秀兰', '2026-05-28', 37),
  buildTrace('b_002', 'g_002', '卧龙区蒲山镇河滩地', '王建国', '2026-06-01', 152),
  buildTrace('b_003', 'g_003', '宛城区艾庄村西岗地', '李秀兰', '2025-06-10', 89),
  buildTrace('b_004', 'g_004', '卧龙区蒲山镇旱地', '王建国', '2026-05-30', 24),
];
