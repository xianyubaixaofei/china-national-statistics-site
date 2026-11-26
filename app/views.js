// 页面渲染与路由：每个板块一个 hash 路由，全部由导航链接可达。
// 所有数字都取自 data.js，页面底部统一标注年份与来源口径。
window.Views = (function () {
  var S = window.STATS;
  var C = window.Charts;

  function sourceLine(extra) {
    return '<p class="source">数据来源：' + C.esc(S.meta.sourceShort) + '（2025 年 2 月 28 日发布）' +
      (extra ? '；' + C.esc(extra) : '') + '。年度数据为初步核算数。</p>';
  }

  function kpiCard(k) {
    return '<article class="kpi"><p class="kpi-label">' + C.esc(k.label) + '</p>' +
      '<p class="kpi-value">' + C.esc(k.value) + '<span class="kpi-unit"> ' + C.esc(k.unit) + '</span></p>' +
      '<p class="kpi-change">' + C.esc(k.change) + '</p><p class="kpi-note">' + C.esc(k.note) + '</p></article>';
  }

  function section(title, inner, sourceExtra) {
    return '<section class="card"><h2>' + C.esc(title) + '</h2>' + inner + sourceLine(sourceExtra) + '</section>';
  }

  // ---------- 总览 ----------
  function overview() {
    var cards = S.headline.map(kpiCard).join('');
    var gdpBars = C.barChart(S.gdpHistory.map(function (d) {
      return { label: String(d.year), value: d.gdp, digits: 2, title: d.year + ' 年 GDP：' + d.gdp + ' 万亿元' };
    }), { aria: '2015–2024 年国内生产总值柱状图', digits: 1, valueLabel: function (d) { return d.value.toFixed(0); } });
    var ind = C.donutChart(S.industry.map(function (d, i) {
      return { name: d.name, value: d.value, color: [ '#c0392b', '#2c5f8a', '#0f766e' ][i] };
    }), { centerLabel: 'GDP', centerValue: '134.91 万亿', digits: 0, aria: '三次产业增加值占比环形图' });
    var indLegend = C.legend(S.industry.map(function (d, i) {
      return { name: d.name, color: [ '#c0392b', '#2c5f8a', '#0f766e' ][i], note: d.value.toLocaleString('en-US') + ' 亿元 · 占 ' + d.share + '% · +' + d.growth + '%' };
    }));
    var society = S.society.map(function (d) {
      return '<article class="fact"><p class="fact-value">' + C.esc(d.value) + ' <span>' + C.esc(d.unit) + '</span></p><p class="fact-label">' + C.esc(d.label) + '</p><p class="fact-note">' + C.esc(d.note) + '</p></article>';
    }).join('');
    return '' +
      '<header class="hero"><p class="eyebrow">中国 · 2024 年度官方统计</p>' +
      '<h1>数观中国</h1><p class="lede">一个国家的数字，一眼看清：人口、经济、就业、消费、贸易与省份对比，' +
      '全部取自国家统计局已发布的 2024 年统计公报，每处数字都标明年份与口径。</p>' +
      '<nav class="quick-links" aria-label="快速入口">' +
      '<a href="#/population">人口</a><a href="#/gdp">GDP 与产业</a><a href="#/employment">就业与收入</a>' +
      '<a href="#/consumption">消费与物价</a><a href="#/trade">对外贸易</a><a href="#/provinces">省份对比</a></nav></header>' +
      '<div class="kpi-grid">' + cards + '</div>' +
      section('十年 GDP：从 68.89 万亿到 134.91 万亿',
        '<div class="chart">' + gdpBars + '</div><p class="caption">国内生产总值（现价），单位：万亿元。2024 年首次站上 130 万亿元台阶，同比增长 5.0%。</p>') +
      '<div class="two-col">' +
      section('三次产业结构（2024 年）', '<div class="chart-narrow">' + ind + '</div>' + indLegend) +
      section('三大需求拉动 GDP 增长',
        '<div class="chart">' + C.barChart(S.demand.map(function (d) { return { label: d.name, value: d.points, title: d.name + '拉动 GDP 增长 ' + d.points + ' 个百分点' }; }),
          { aria: '三大需求拉动 GDP 增长柱状图', digits: 1, valueLabel: function (d) { return '+' + d.value.toFixed(1) + ' 点'; } }) + '</div>' +
        '<p class="caption">2024 年内需对经济增长贡献率为 69.7%，货物和服务净出口贡献率为 30.3%。</p>') +
      '</div>' +
      section('社会发展速览', '<div class="fact-grid">' + society + '</div>');
  }

  // ---------- 人口 ----------
  function population() {
    var p = S.population;
    var line = C.lineChart(p.history.map(function (d) {
      return { label: String(d.year), value: d.pop, title: d.year + ' 年末人口 ' + d.pop.toLocaleString('en-US') + ' 万人' };
    }), { aria: '2015–2024 年年末总人口折线图', digits: 0, unit: ' 万人' });
    var ageDonut = C.donutChart(p.age.slice(0, 3).map(function (d, i) {
      return { name: d.name, value: d.value, color: [ '#2c5f8a', '#0f766e', '#c0392b' ][i] };
    }), { centerLabel: '年末人口', centerValue: '14.08 亿人', digits: 0, aria: '年龄结构环形图' });
    var ageLegend = C.legend(p.age.slice(0, 3).map(function (d, i) {
      return { name: d.name, color: [ '#2c5f8a', '#0f766e', '#c0392b' ][i], note: d.value.toLocaleString('en-US') + ' 万人 · 占 ' + d.share + '%' };
    }));
    return '' +
      '<header class="page-head"><h1>人口</h1><p class="lede">2024 年末全国人口 14.08 亿人，比上年末减少 139 万人；' +
      '城镇常住人口 9.44 亿人，常住人口城镇化率 67.00%。</p></header>' +
      section('年末总人口：十年走势（万人）', '<div class="chart">' + line + '</div>' +
        '<p class="caption">2022 年起人口总量连续三年小幅下降，2024 年自然增长率为 −0.99‰。</p>') +
      '<div class="two-col">' +
      section('年龄结构（2024 年末）', '<div class="chart-narrow">' + ageDonut + '</div>' + ageLegend +
        '<p class="caption">65 岁及以上人口 22,023 万人，占 15.6%。</p>') +
      section('出生与死亡（2024 年）',
        '<dl class="stat-list">' +
        '<div><dt>出生人口</dt><dd>954 万人 · 出生率 6.77‰</dd></div>' +
        '<div><dt>死亡人口</dt><dd>1,093 万人 · 死亡率 7.76‰</dd></div>' +
        '<div><dt>自然增长率</dt><dd>−0.99‰</dd></div>' +
        '<div><dt>性别构成</dt><dd>男性 71,909 万人，女性 68,919 万人，总人口性别比 104.34</dd></div>' +
        '<div><dt>城乡构成</dt><dd>城镇常住人口 94,350 万人，乡村常住人口 46,478 万人</dd></div>' +
        '</dl>') +
      '</div>';
  }

  // ---------- GDP 与产业 ----------
  function gdp() {
    var bars = C.barChart(S.gdpHistory.map(function (d) {
      return { label: String(d.year), value: d.gdp, title: d.year + ' 年 GDP：' + d.gdp + ' 万亿元' };
    }), { aria: '2015–2024 年国内生产总值柱状图', digits: 1, valueLabel: function (d) { return d.value.toFixed(0); } });
    var quarters = C.barChart(S.gdpQuarters.map(function (d) {
      return { label: d.q, value: d.growth, title: d.q + ' GDP 同比增长 ' + d.growth + '%' };
    }), { aria: '2024 年分季度 GDP 增速柱状图', digits: 1, valueLabel: function (d) { return '+' + d.value.toFixed(1) + '%'; } });
    var rows = S.industry.map(function (d) {
      return '<tr><td>' + C.esc(d.name) + '（' + C.esc(d.desc) + '）</td><td>' + d.value.toLocaleString('en-US') + ' 亿元</td><td>' + d.share + '%</td><td>+' + d.growth + '%</td></tr>';
    }).join('');
    return '' +
      '<header class="page-head"><h1>GDP 与产业结构</h1><p class="lede">2024 年国内生产总值 134.91 万亿元，同比增长 5.0%；' +
      '人均 GDP 95,749 元，比上年增长 5.1%。</p></header>' +
      section('国内生产总值：2015–2024（万亿元）', '<div class="chart">' + bars + '</div>' +
        '<p class="caption">十年间经济总量从 68.89 万亿元增至 134.91 万亿元，接近翻番。</p>') +
      '<div class="two-col">' +
      section('分季度增速（2024 年，同比）', '<div class="chart">' + quarters + '</div><p class="caption">四季度增速回升至 5.4%，比三季度加快 0.8 个百分点。</p>') +
      section('人均 GDP', '<p class="big-number">95,749 <span>元</span></p><p class="caption">比上年增长 5.1%。国民总收入 133.97 万亿元，比上年增长 5.1%；全员劳动生产率 173,898 元/人，比上年提高 4.9%。</p>') +
      '</div>' +
      section('三次产业（2024 年）',
        '<table class="data-table"><thead><tr><th>产业</th><th>增加值</th><th>占 GDP 比重</th><th>同比增速</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<p class="caption">服务业增加值占 GDP 比重 56.7%，对经济增长贡献率为 56.2%；全部工业增加值增长 5.7%。</p>');
  }

  // ---------- 就业与收入 ----------
  function employment() {
    var inc = S.employment.income;
    var bars = C.barChart([
      { label: '全国 2023', value: inc.national.y2023, title: '2023 年全国人均可支配收入 39,218 元' },
      { label: '全国 2024', value: inc.national.y2024, title: '2024 年全国人均可支配收入 41,314 元' },
      { label: '城镇 2024', value: inc.urban.y2024, title: '2024 年城镇居民人均可支配收入 54,188 元' },
      { label: '农村 2024', value: inc.rural.y2024, title: '2024 年农村居民人均可支配收入 23,119 元' }
    ], { aria: '人均可支配收入对比柱状图', digits: 0, valueLabel: function (d) { return d.value.toLocaleString('en-US'); } });
    return '' +
      '<header class="page-head"><h1>就业与收入</h1><p class="lede">2024 年城镇新增就业 1,256 万人，连续 4 年保持在 1,200 万人以上；' +
      '全国城镇调查失业率平均值 5.1%，比上年下降 0.1 个百分点。</p></header>' +
      '<div class="two-col">' +
      section('就业（2024 年）',
        '<dl class="stat-list">' +
        '<div><dt>城镇新增就业</dt><dd>1,256 万人，比上年多增 12 万人</dd></div>' +
        '<div><dt>城镇调查失业率</dt><dd>平均值 5.1%（12 月份 5.1%）</dd></div>' +
        '<div><dt>农民工总量</dt><dd>29,973 万人，比上年增长 0.7%</dd></div>' +
        '<div><dt>外出 / 本地农民工</dt><dd>17,871 万人 / 12,102 万人</dd></div>' +
        '</dl>') +
      section('人均可支配收入（元）', '<div class="chart">' + bars + '</div>' +
        '<p class="caption">2024 年全国居民人均可支配收入 41,314 元，名义增长 5.3%，实际增长 5.1%；城乡居民收入比为 2.34:1。</p>') +
      '</div>' +
      section('城乡收入差距在收窄',
        '<p class="body-text">2024 年农村居民人均可支配收入 23,119 元，名义增长 6.6%，快于城镇居民的 5.0%。' +
        '按可支配收入分组，低收入组与高收入组之间仍有差距，全部数字均为国家统计局住户调查的年度结果。</p>');
  }

  // ---------- 消费与物价 ----------
  function consumption() {
    var c = S.consumption;
    var bars = C.barChart(c.retailHistory.map(function (d) {
      return { label: String(d.year), value: d.value, title: d.year + ' 年社会消费品零售总额 ' + d.value.toLocaleString('en-US') + ' 亿元' };
    }), { aria: '2020–2024 年社会消费品零售总额柱状图', digits: 0, valueLabel: function (d) { return (d.value / 10000).toFixed(1) + ' 万亿'; } });
    return '' +
      '<header class="page-head"><h1>消费与物价</h1><p class="lede">2024 年社会消费品零售总额 487,895 亿元，比上年增长 3.5%；' +
      '居民消费价格比上年上涨 0.2%，工业生产者出厂价格下降 2.2%。</p></header>' +
      section('社会消费品零售总额（亿元）', '<div class="chart">' + bars + '</div>' +
        '<p class="caption">2024 年网上零售额 155,225 亿元，比上年增长 7.2%。</p>') +
      '<div class="two-col">' +
      section('物价（2024 年）',
        '<dl class="stat-list">' +
        '<div><dt>居民消费价格 CPI</dt><dd>比上年上涨 0.2%</dd></div>' +
        '<div><dt>工业生产者出厂价格 PPI</dt><dd>比上年下降 2.2%</dd></div>' +
        '</dl><p class="caption">物价总体温和，消费市场保持恢复态势。</p>') +
      section('投资（2024 年）',
        '<dl class="stat-list">' +
        '<div><dt>全社会固定资产投资</dt><dd>514,374 亿元，比上年增长 3.2%</dd></div>' +
        '</dl><p class="caption">投资结构继续优化，高技术产业投资保持较快增长。</p>') +
      '</div>';
  }

  // ---------- 对外贸易 ----------
  function trade() {
    var t = S.trade;
    var bars = C.barChart(t.history.map(function (d) {
      return { label: String(d.year), value: d.total, title: d.year + ' 年货物进出口 ' + d.total + ' 万亿元（出口 ' + d.exports + ' 万亿，进口 ' + d.imports + ' 万亿）' };
    }), { aria: '2020–2024 年货物进出口总额柱状图', digits: 2, valueLabel: function (d) { return d.value.toFixed(2); } });
    var split = C.donutChart([
      { name: '出口', value: t.exports, color: '#c0392b' },
      { name: '进口', value: t.imports, color: '#2c5f8a' }
    ], { centerLabel: '进出口总额', centerValue: '43.85 万亿', digits: 0, aria: '出口与进口占比环形图' });
    return '' +
      '<header class="page-head"><h1>对外贸易</h1><p class="lede">2024 年货物进出口总额 438,468 亿元，比上年增长 3.8%，规模创历史新高；' +
      '货物贸易顺差 70,622 亿元。</p></header>' +
      section('货物进出口总额：2020–2024（万亿元）', '<div class="chart">' + bars + '</div>' +
        '<p class="caption">' + C.esc(t.note) + '</p>') +
      '<div class="two-col">' +
      section('出口与进口（2024 年）', '<div class="chart-narrow">' + split + '</div>' +
        C.legend([
          { name: '出口', color: '#c0392b', note: '254,545 亿元 · +7.1%' },
          { name: '进口', color: '#2c5f8a', note: '183,923 亿元 · +2.3%' }
        ])) +
      section('贸易顺差', '<p class="big-number">70,622 <span>亿元</span></p>' +
        '<p class="caption">出口增长快于进口，净出口拉动 GDP 增长 1.5 个百分点，对经济增长贡献率为 30.3%，比上年明显提升。</p>') +
      '</div>';
  }

  // ---------- 省份对比 ----------
  var provinceSort = { key: 'gdp', dir: -1 };
  var provinceQuery = '';

  function provinceRows() {
    var list = S.provinces.filter(function (p) {
      return !provinceQuery || p.name.indexOf(provinceQuery) !== -1;
    }).slice();
    list.sort(function (a, b) {
      return (a[provinceSort.key] - b[provinceSort.key]) * provinceSort.dir;
    });
    if (!list.length) return '<tr><td colspan="4">没有匹配“' + C.esc(provinceQuery) + '”的省份，请换个关键词。</td></tr>';
    return list.map(function (p, i) {
      return '<tr><td>' + (i + 1) + ' · ' + C.esc(p.name) + '</td><td>' + p.gdp.toLocaleString('en-US') + ' 亿元</td><td>+' + p.growth.toFixed(1) + '%</td><td>' + p.perCapita.toLocaleString('en-US') + ' 元</td></tr>';
    }).join('');
  }

  function provinces() {
    var top10 = C.hbarChart(S.provinces.slice(0, 10).map(function (p) {
      return { label: p.name, value: p.gdp, title: p.name + ' 2024 年 GDP ' + p.gdp.toLocaleString('en-US') + ' 亿元' };
    }), { aria: 'GDP 前十省份横向条形图', digits: 0, valueLabel: function (d) { return (d.value / 10000).toFixed(2) + ' 万亿'; }, footnote: '单位：亿元。广东、江苏两省合计占全国 GDP 约两成。' });
    var perCapita = S.provinces.slice().sort(function (a, b) { return b.perCapita - a.perCapita; }).slice(0, 5).map(function (p, i) {
      return '<li><span class="rank">' + (i + 1) + '</span> ' + C.esc(p.name) + ' — ' + p.perCapita.toLocaleString('en-US') + ' 元</li>';
    }).join('');
    var sortBtn = function (key, label) {
      var active = provinceSort.key === key;
      var arrow = active ? (provinceSort.dir === -1 ? ' ↓' : ' ↑') : '';
      return '<button type="button" class="sort-btn' + (active ? ' active' : '') + '" data-sort="' + key + '">' + label + arrow + '</button>';
    };
    return '' +
      '<header class="page-head"><h1>区域 · 省份对比</h1><p class="lede">2024 年广东 GDP 141,634 亿元，连续 36 年居全国首位；' +
      '江苏 137,008 亿元紧随其后。广东、江苏两省合计占全国 GDP 约 20.7%。</p></header>' +
      section('GDP 前十省份（2024 年，亿元）', '<div class="chart">' + top10 + '</div>') +
      section('省份总表（GDP 前 13 名，2024 年）',
        '<div class="table-tools"><label>搜索省份 <input id="prov-search" type="search" placeholder="例如：广东" value="' + C.esc(provinceQuery) + '" aria-label="搜索省份"></label>' +
        '<span class="sort-group">排序：' + sortBtn('gdp', 'GDP') + sortBtn('growth', '增速') + sortBtn('perCapita', '人均 GDP') + '</span></div>' +
        '<table class="data-table"><thead><tr><th>省份</th><th>GDP</th><th>同比增速</th><th>人均 GDP</th></tr></thead><tbody id="prov-body">' + provinceRows() + '</tbody></table>',
        S.meta.provinceSource) +
      section('人均 GDP 前五名（2024 年）', '<ol class="ranked">' + perCapita + '</ol>' +
        '<p class="caption">北京人均 GDP 228,167 元，上海 217,140 元，分列第一、第二位；全国人均 GDP 为 95,749 元。</p>');
  }

  // ---------- 数据说明 ----------
  function about() {
    return '' +
      '<header class="page-head"><h1>数据说明</h1><p class="lede">本站的每一处数字都有出处：只收已发布的官方统计，拿不准的数字不放。</p></header>' +
      section('来源',
        '<p class="body-text">' + C.esc(S.meta.sourceFull) + '</p>' +
        '<p class="body-text">' + C.esc(S.meta.provinceSource) + '</p>') +
      section('口径',
        '<ul class="notes">' +
        '<li>国内生产总值、三次产业增加值与分季度增速均为初步核算数；GDP 历史系列为修订后现价数。</li>' +
        '<li>人口指年末全国人口，包括 31 个省、自治区、直辖市和现役军人的人口，不包括居住在 31 个省、自治区、直辖市的港澳台居民和外籍人员。</li>' +
        '<li>人均可支配收入为全国居民人均可支配收入；城乡收入比按现价计算。</li>' +
        '<li>地区生产总值由各地区分别核算，与全国数口径不同，合计与全国数不完全相等。</li>' +
        '<li>本站为独立制作的数据可视化站点，与国家统计局及任何官方机构无关；数字以原始公报为准。</li>' +
        '</ul>') +
      section('更新',
        '<p class="body-text">本站收录截至 2024 年度的官方统计。2025 年统计公报发布后，本站将按新公报更新数字并注明年份。</p>');
  }

  var ROUTES = {
    '/': overview, '/population': population, '/gdp': gdp,
    '/employment': employment, '/consumption': consumption,
    '/trade': trade, '/provinces': provinces, '/about': about
  };

  function render() {
    var hash = (window.location.hash || '#/').replace(/^#/, '');
    var view = ROUTES[hash] || ROUTES['/'];
    var main = document.getElementById('view');
    main.innerHTML = view();
    document.querySelectorAll('.nav a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + hash);
    });
    bindProvinceTools();
    window.scrollTo(0, 0);
  }

  function bindProvinceTools() {
    var search = document.getElementById('prov-search');
    if (search) {
      search.addEventListener('input', function () {
        provinceQuery = search.value.trim();
        var body = document.getElementById('prov-body');
        if (body) body.innerHTML = provinceRows();
      });
    }
    document.querySelectorAll('[data-sort]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-sort');
        if (provinceSort.key === key) provinceSort.dir *= -1;
        else { provinceSort.key = key; provinceSort.dir = -1; }
        render();
      });
    });
  }

  return { render: render };
})();
