// 中国国家统计数据：全部数字来自已发布的官方统计。
// 主来源：国家统计局《中华人民共和国 2024 年国民经济和社会发展统计公报》
// （2025 年 2 月 28 日发布）；省份数据为各省、自治区、直辖市统计局
// 2024 年统计公报的初步核算数。凡未核实的数字一律不收录。
// 单位说明：亿元 = 100 million yuan；万人 = 10,000 people。

window.STATS = {
  meta: {
    year: 2024,
    sourceShort: '国家统计局《2024 年国民经济和社会发展统计公报》',
    sourceFull: '国家统计局《中华人民共和国 2024 年国民经济和社会发展统计公报》，2025 年 2 月 28 日发布。',
    provinceSource: '各省、自治区、直辖市统计局 2024 年国民经济和社会发展统计公报（初步核算数）。',
    note: '本年度数据为初步核算数；地区生产总值合计与全国数由不同口径核算，不完全相等。'
  },

  // ---- 2024 年核心指标 ----
  headline: [
    { key: 'gdp', label: '国内生产总值', value: '134.91', unit: '万亿元', change: '+5.0%', note: '比上年增长 5.0%' },
    { key: 'population', label: '年末全国人口', value: '14.08', unit: '亿人', change: '−139 万人', note: '比上年末减少 139 万人' },
    { key: 'income', label: '人均可支配收入', value: '41,314', unit: '元', change: '+5.3%', note: '名义增长 5.3%，实际增长 5.1%' },
    { key: 'jobs', label: '城镇新增就业', value: '1,256', unit: '万人', change: '连续 4 年超 1,200 万', note: '城镇调查失业率平均值 5.1%' }
  ],

  // ---- GDP：十年走势（万亿元，现价，修订后系列）----
  gdpHistory: [
    { year: 2015, gdp: 68.89 }, { year: 2016, gdp: 74.41 },
    { year: 2017, gdp: 82.08 }, { year: 2018, gdp: 90.03 },
    { year: 2019, gdp: 98.65 }, { year: 2020, gdp: 101.36 },
    { year: 2021, gdp: 114.92 }, { year: 2022, gdp: 120.47 },
    { year: 2023, gdp: 129.43 }, { year: 2024, gdp: 134.91 }
  ],

  // ---- 2024 年季度增速（同比，%）----
  gdpQuarters: [
    { q: '一季度', growth: 5.3 }, { q: '二季度', growth: 4.7 },
    { q: '三季度', growth: 4.6 }, { q: '四季度', growth: 5.4 }
  ],

  // ---- 三次产业（2024 年，增加值亿元，占比 %，增速 %）----
  industry: [
    { name: '第一产业', value: 91414, share: 6.8, growth: 3.5, desc: '农林牧渔业' },
    { name: '第二产业', value: 492087, share: 36.5, growth: 5.3, desc: '工业和建筑业' },
    { name: '第三产业', value: 765583, share: 56.7, growth: 5.0, desc: '服务业' }
  ],

  // ---- 三大需求对 GDP 增长的拉动（百分点）----
  demand: [
    { name: '最终消费支出', points: 2.2 },
    { name: '资本形成总额', points: 1.3 },
    { name: '货物和服务净出口', points: 1.5 }
  ],

  // ---- 人口 ----
  population: {
    total: 140828, totalUnit: '万人',
    urban: 94350, rural: 46478,
    urbanRate: 67.00,
    births: 954, birthRate: 6.77,
    deaths: 1093, deathRate: 7.76,
    naturalRate: -0.99,
    male: 71909, female: 68919, sexRatio: 104.34,
    age: [
      { name: '0–14 岁', value: 23014, share: 16.3 },
      { name: '15–59 岁', value: 85798, share: 60.9 },
      { name: '60 岁及以上', value: 31031, share: 22.0 },
      { name: '65 岁及以上', value: 22023, share: 15.6 }
    ],
    history: [
      { year: 2015, pop: 137462 }, { year: 2016, pop: 138271 },
      { year: 2017, pop: 139008 }, { year: 2018, pop: 139538 },
      { year: 2019, pop: 140005 }, { year: 2020, pop: 141178 },
      { year: 2021, pop: 141260 }, { year: 2022, pop: 141175 },
      { year: 2023, pop: 140967 }, { year: 2024, pop: 140828 }
    ]
  },

  // ---- 就业与收入 ----
  employment: {
    newJobs: 1256, unemployment: 5.1,
    migrants: 29973, migrantGrowth: 0.7,
    migrantOut: 17871, migrantLocal: 12102,
    income: {
      national: { y2024: 41314, y2023: 39218, growth: 5.3 },
      urban: { y2024: 54188, y2023: 51821, growth: 5.0 },
      rural: { y2024: 23119, y2023: 21691, growth: 6.6 }
    },
    urbanRuralRatio: 2.34
  },

  // ---- 消费与物价 ----
  consumption: {
    retail: 487895, retailGrowth: 3.5,
    retailHistory: [
      { year: 2020, value: 391981 }, { year: 2021, value: 440823 },
      { year: 2022, value: 439733 }, { year: 2023, value: 471495 },
      { year: 2024, value: 487895 }
    ],
    onlineRetail: 155225, onlineGrowth: 7.2,
    cpi: 0.2, ppi: -2.2,
    fixedInvestment: 514374, fixedGrowth: 3.2
  },

  // ---- 对外贸易（亿元）----
  trade: {
    total: 438468, totalGrowth: 3.8,
    exports: 254545, exportGrowth: 7.1,
    imports: 183923, importGrowth: 2.3,
    surplus: 70622,
    history: [
      { year: 2020, total: 32.16, exports: 17.93, imports: 14.22 },
      { year: 2021, total: 39.10, exports: 21.73, imports: 17.37 },
      { year: 2022, total: 42.07, exports: 23.97, imports: 18.10 },
      { year: 2023, total: 41.76, exports: 23.77, imports: 17.99 },
      { year: 2024, total: 43.85, exports: 25.45, imports: 18.41 }
    ],
    note: '货物进出口总额连续八年保持全球第一。'
  },

  // ---- 省份对比：2024 年 GDP 前 13 名（亿元，增速 %，人均 GDP 元）----
  provinces: [
    { name: '广东', gdp: 141634, growth: 3.5, perCapita: 111146 },
    { name: '江苏', gdp: 137008, growth: 5.8, perCapita: 160694 },
    { name: '山东', gdp: 98566, growth: 5.7, perCapita: 97575 },
    { name: '浙江', gdp: 90131, growth: 5.5, perCapita: 135565 },
    { name: '四川', gdp: 64697, growth: 5.7, perCapita: 77333 },
    { name: '河南', gdp: 63590, growth: 5.1, perCapita: 64888 },
    { name: '湖北', gdp: 60013, growth: 5.8, perCapita: 102832 },
    { name: '福建', gdp: 57761, growth: 5.5, perCapita: 137920 },
    { name: '上海', gdp: 53927, growth: 5.0, perCapita: 217140 },
    { name: '湖南', gdp: 53231, growth: 4.8, perCapita: 81225 },
    { name: '安徽', gdp: 50625, growth: 5.8, perCapita: 82694 },
    { name: '北京', gdp: 49843, growth: 5.2, perCapita: 228167 },
    { name: '河北', gdp: 47527, growth: 5.4, perCapita: 64352 }
  ],

  // ---- 社会与发展 ----
  society: [
    { label: '粮食总产量', value: '70,650', unit: '万吨', note: '比上年增长 1.6%，首次突破 1.4 万亿斤' },
    { label: '研发经费投入强度', value: '2.68', unit: '%', note: '占 GDP 比重，比上年提高 0.1 个百分点' },
    { label: '基本养老保险覆盖', value: '10.7', unit: '亿人', note: '年末全国基本养老保险参保人数' },
    { label: '基本医疗保险覆盖', value: '13.3', unit: '亿人', note: '年末全国基本医疗保险参保人数' },
    { label: '九年义务教育巩固率', value: '95.9', unit: '%', note: '比上年提高 0.2 个百分点' },
    { label: '高中阶段毛入学率', value: '92.0', unit: '%', note: '比上年提高 0.2 个百分点' },
    { label: '全部工业增加值增速', value: '+5.7', unit: '%', note: '比上年增长 5.7%' },
    { label: '能源自给率', value: '80', unit: '% 以上', note: '能源安全保障能力持续提升' }
  ]
};
