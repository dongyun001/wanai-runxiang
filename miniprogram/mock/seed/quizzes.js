module.exports = {
  newbie: {
    id: 'q_newbie',
    type: 'newbie',
    title: '3 分钟看懂艾草',
    intro: '6 个小问题，帮你找到第一件适合的艾草产品。',
    questions: [
      {
        id: 'n_1',
        title: '你用过艾草吗？',
        options: [
          { label: '没用过', tags: ['new'] },
          { label: '偶尔用', tags: ['light'] },
          { label: '经常用', tags: ['freq'] },
        ],
      },
      {
        id: 'n_2',
        title: '你最想解决什么？',
        options: [
          { label: '手脚凉、怕冷', tags: ['cold'] },
          { label: '睡不好、容易累', tags: ['sleep'] },
          { label: '想送人', tags: ['gift'] },
        ],
      },
      {
        id: 'n_3',
        title: '你更喜欢哪种形式？',
        options: [
          { label: '在家泡脚', tags: ['foot'] },
          { label: '香囊 / 枕边', tags: ['sachet'] },
          { label: '线下体验', tags: ['offline'] },
        ],
      },
    ],
    resultMap: {
      default: {
        mainType: '艾草新手',
        goodsIds: ['g_002', 'g_001'],
        usage: ['睡前泡脚 15 分钟，水温 40℃ 左右', '香囊放在枕边或衣柜'],
        taboo: '孕妇、皮肤破损、对艾草过敏者慎用',
      },
      cold: {
        mainType: '偏寒体质',
        goodsIds: ['g_002', 'g_003'],
        usage: ['艾叶泡脚，微微出汗即止', '注意脚部保暖，避免空腹泡脚'],
        taboo: '糖尿病足、静脉曲张者请遵医嘱',
      },
      sleep: {
        mainType: '睡眠困扰',
        goodsIds: ['g_004', 'g_001'],
        usage: ['艾绒枕日常使用，内胆定期晾晒', '香囊放枕边，保持通风'],
        taboo: '对艾草气味敏感者慎用',
      },
      gift: {
        mainType: '送礼场景',
        goodsIds: ['g_001', 'g_004'],
        usage: ['端午香囊可刻字，适合送长辈与朋友', '礼盒装更适合正式场合'],
        taboo: '孕妇慎用；过敏体质请先确认',
      },
    },
  },

  constitution: {
    id: 'q_constitution',
    type: 'constitution',
    title: '体质倾向测评',
    intro: '12—14 题，约 3 分钟。结果仅作日常养生参考，不构成医疗诊断。',
    questions: [
      {
        id: 'c_1',
        title: '你平时怕冷吗？',
        options: [
          { label: '很怕冷，手脚常年凉', scores: { yang: 2, cold: 1 } },
          { label: '一般', scores: { calm: 1 } },
          { label: '容易上火', scores: { heat: 1 } },
        ],
      },
      {
        id: 'c_2',
        title: '你的睡眠怎么样？',
        options: [
          { label: '入睡难', scores: { qi: 2 } },
          { label: '睡得沉', scores: { calm: 1 } },
          { label: '多梦易醒', scores: { qi: 1, heat: 1 } },
        ],
      },
      {
        id: 'c_3',
        title: '白天容易疲劳吗？',
        options: [
          { label: '经常', scores: { qi: 2 } },
          { label: '偶尔', scores: { qi: 1 } },
          { label: '很少', scores: { calm: 1 } },
        ],
      },
    ],
    labelMap: {
      yang: '偏阳虚',
      cold: '偏寒湿',
      qi: '偏气虚',
      calm: '平和',
      heat: '偏湿热',
    },
    resultMap: {
      yang: {
        mainType: '偏阳虚',
        goodsIds: ['g_002', 'g_003'],
        usage: ['睡前艾叶泡脚，水温 40℃、15 分钟', '注意腰腹与脚部保暖'],
        taboo: '孕妇、皮肤破损者慎用；艾灸需在通风环境',
      },
      cold: {
        mainType: '偏寒湿',
        goodsIds: ['g_002', 'g_001'],
        usage: ['泡脚可加生姜花椒', '雨天减少生冷饮食'],
        taboo: '糖尿病足、静脉曲张者请遵医嘱',
      },
      qi: {
        mainType: '偏气虚',
        goodsIds: ['g_004', 'g_002'],
        usage: ['规律作息，泡脚不宜过晚', '艾绒枕辅助放松'],
        taboo: '如有持续乏力，请及时就医',
      },
      calm: {
        mainType: '平和',
        goodsIds: ['g_001', 'g_004'],
        usage: ['日常香囊、枕边使用即可', '节气变化时适度泡脚'],
        taboo: '过敏体质首次使用先小范围试用',
      },
      heat: {
        mainType: '偏湿热',
        goodsIds: ['g_001'],
        usage: ['减少长时间高温泡脚', '香囊以清淡气味为主'],
        taboo: '口干、易上火期间减少艾灸频次',
      },
    },
  },
};
