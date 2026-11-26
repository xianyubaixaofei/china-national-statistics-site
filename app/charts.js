// 手绘 SVG 图表：无第三方库，所有图形都由本站代码在浏览器里算出。
// 每个图表都带 <title>，鼠标悬停可读数值；颜色只用本站的色板。
window.Charts = (function () {
  var INK = '#1c2b3a';
  var MUTED = '#5d6d7d';
  var RED = '#c0392b';
  var TEAL = '#0f766e';
  var GOLD = '#b7791f';
  var BLUE = '#2c5f8a';
  var GRID = '#e3e0d8';
  var PALETTE = [RED, TEAL, GOLD, BLUE, '#7d5ba6', '#4d7c0f'];

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function fmt(n, digits) {
    return Number(n).toLocaleString('en-US', {
      minimumFractionDigits: digits == null ? 0 : digits,
      maximumFractionDigits: digits == null ? 0 : digits
    });
  }

  // 垂直柱状图：data = [{label, value, title?}]，valueLabel 为柱顶数字的格式化函数
  function barChart(data, opts) {
    opts = opts || {};
    var w = opts.width || 720, h = opts.height || 300;
    var padL = 8, padR = 8, padT = 28, padB = 30;
    var max = Math.max.apply(null, data.map(function (d) { return d.value; })) * 1.08;
    var bw = (w - padL - padR) / data.length;
    var barW = Math.min(46, bw * 0.62);
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || '柱状图') + '">');
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var y = padT + (h - padT - padB) * (1 - f);
      parts.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="' + GRID + '"/>');
    });
    data.forEach(function (d, i) {
      var bh = (h - padT - padB) * (d.value / max);
      var x = padL + i * bw + (bw - barW) / 2;
      var y = h - padB - bh;
      var color = opts.colorAt ? opts.colorAt(d, i) : (i === data.length - 1 ? RED : BLUE);
      parts.push('<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + Math.max(bh, 1).toFixed(1) + '" fill="' + color + '" rx="2"><title>' + esc(d.title || (d.label + '：' + fmt(d.value, opts.digits))) + '</title></rect>');
      parts.push('<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle" font-size="12" fill="' + INK + '">' + esc(opts.valueLabel ? opts.valueLabel(d) : fmt(d.value, opts.digits)) + '</text>');
      parts.push('<text x="' + (padL + i * bw + bw / 2).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="12" fill="' + MUTED + '">' + esc(d.label) + '</text>');
    });
    parts.push('</svg>');
    return parts.join('');
  }

  // 横向条形图：data = [{label, value}]，按 value 降序画
  function hbarChart(data, opts) {
    opts = opts || {};
    var w = opts.width || 720;
    var rowH = opts.rowHeight || 34;
    var h = data.length * rowH + 36;
    var max = Math.max.apply(null, data.map(function (d) { return d.value; }));
    var labelW = opts.labelWidth || 64;
    var valW = opts.valueWidth || 110;
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || '横向条形图') + '">');
    data.forEach(function (d, i) {
      var y = 8 + i * rowH;
      var bw = (w - labelW - valW - 16) * (d.value / max);
      var color = opts.colorAt ? opts.colorAt(d, i) : PALETTE[i % PALETTE.length];
      parts.push('<text x="0" y="' + (y + 15) + '" font-size="13" fill="' + INK + '">' + esc(d.label) + '</text>');
      parts.push('<rect x="' + labelW + '" y="' + y + '" width="' + Math.max(bw, 2).toFixed(1) + '" height="20" fill="' + color + '" rx="2"><title>' + esc(d.title || (d.label + '：' + fmt(d.value, opts.digits))) + '</title></rect>');
      parts.push('<text x="' + (labelW + bw + 8).toFixed(1) + '" y="' + (y + 15) + '" font-size="12" fill="' + MUTED + '">' + esc(opts.valueLabel ? opts.valueLabel(d) : fmt(d.value, opts.digits)) + '</text>');
    });
    parts.push('<text x="0" y="' + (h - 8) + '" font-size="12" fill="' + MUTED + '">' + esc(opts.footnote || '') + '</text>');
    parts.push('</svg>');
    return parts.join('');
  }

  // 折线图：data = [{label, value}]
  function lineChart(data, opts) {
    opts = opts || {};
    var w = opts.width || 720, h = opts.height || 300;
    var padL = 52, padR = 16, padT = 30, padB = 30;
    var vals = data.map(function (d) { return d.value; });
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var span = (max - min) || 1;
    min -= span * 0.25; max += span * 0.25;
    function X(i) { return padL + i * (w - padL - padR) / (data.length - 1); }
    function Y(v) { return padT + (h - padT - padB) * (1 - (v - min) / (max - min)); }
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || '折线图') + '">');
    [0, 0.5, 1].forEach(function (f) {
      var v = min + (max - min) * f;
      var y = Y(v);
      parts.push('<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="' + GRID + '"/>');
      parts.push('<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + fmt(v, opts.digits) + '</text>');
    });
    var pts = data.map(function (d, i) { return X(i).toFixed(1) + ',' + Y(d.value).toFixed(1); }).join(' ');
    parts.push('<polyline points="' + pts + '" fill="none" stroke="' + RED + '" stroke-width="2.5" stroke-linejoin="round"/>');
    data.forEach(function (d, i) {
      parts.push('<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(d.value).toFixed(1) + '" r="4" fill="#fff" stroke="' + RED + '" stroke-width="2"><title>' + esc(d.label + '：' + fmt(d.value, opts.digits) + (opts.unit || '')) + '</title></circle>');
      if (i === 0 || i === data.length - 1 || i % 3 === 2) {
        parts.push('<text x="' + X(i).toFixed(1) + '" y="' + (Y(d.value) - 10).toFixed(1) + '" text-anchor="middle" font-size="11" fill="' + INK + '">' + fmt(d.value, opts.digits) + '</text>');
      }
      parts.push('<text x="' + X(i).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(d.label) + '</text>');
    });
    parts.push('</svg>');
    return parts.join('');
  }

  // 环形图：data = [{name, value, color?}]，中间显示总计
  function donutChart(data, opts) {
    opts = opts || {};
    var size = opts.size || 240;
    var cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
    var total = data.reduce(function (s, d) { return s + d.value; }, 0);
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(opts.aria || '环形图') + '">');
    var start = -Math.PI / 2;
    data.forEach(function (d, i) {
      var frac = d.value / total;
      var end = start + frac * Math.PI * 2;
      var large = frac > 0.5 ? 1 : 0;
      var x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
      var x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
      var xi1 = cx + inner * Math.cos(end), yi1 = cy + inner * Math.sin(end);
      var xi2 = cx + inner * Math.cos(start), yi2 = cy + inner * Math.sin(start);
      var color = d.color || PALETTE[i % PALETTE.length];
      parts.push('<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' L ' + xi1.toFixed(1) + ' ' + yi1.toFixed(1) + ' A ' + inner + ' ' + inner + ' 0 ' + large + ' 0 ' + xi2.toFixed(1) + ' ' + yi2.toFixed(1) + ' Z" fill="' + color + '"><title>' + esc(d.name + '：' + fmt(d.value, opts.digits) + '（' + (frac * 100).toFixed(1) + '%）') + '</title></path>');
      start = end;
    });
    parts.push('<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="13" fill="' + MUTED + '">' + esc(opts.centerLabel || '合计') + '</text>');
    parts.push('<text x="' + cx + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">' + esc(opts.centerValue || fmt(total, opts.digits)) + '</text>');
    parts.push('</svg>');
    return parts.join('');
  }

  // 图例
  function legend(data) {
    return '<ul class="legend">' + data.map(function (d, i) {
      var color = d.color || PALETTE[i % PALETTE.length];
      return '<li><span class="swatch" style="background:' + color + '"></span>' + esc(d.name) + ' — ' + esc(d.note || '') + '</li>';
    }).join('') + '</ul>';
  }

  return { barChart: barChart, hbarChart: hbarChart, lineChart: lineChart, donutChart: donutChart, legend: legend, fmt: fmt, esc: esc };
})();
