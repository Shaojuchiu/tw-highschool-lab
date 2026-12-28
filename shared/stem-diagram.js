/* ==========================================================================
   台灣國高中全科互動學習網｜多變因數理實驗圖表動態 SVG 產生器
   - 零外部依賴、純字串輸出標準 viewBox="0 0 480 240" SVG（安全座標零重疊）
   - 供高／國中數理化生地科參數化題庫（qbank_g*.js）生成多變因實驗圖表題
   ========================================================================== */
(function (global) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function r1(n) {
    return Math.round(n * 10) / 10;
  }

  /**
   * 多變因實驗折線圖（支援 1～3 條對照實驗組曲線＋數據點標註）
   * @param {Object} cfg
   *  - title: 圖表標題
   *  - xLabel / yLabel: 座標軸單位名稱
   *  - xMin / xMax / yMin / yMax: 數值範圍
   *  - xTicks / yTicks: 刻度陣列（可選）
   *  - series: [{ name, color, dashed, points: [[x, y], ...] }]
   */
  function lineChart(cfg) {
    var W = 480;
    var H = 240;
    var padL = 56;
    var padR = 24;
    var padT = 46;
    var padB = 42;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;

    var xMin = typeof cfg.xMin === 'number' ? cfg.xMin : 0;
    var xMax = typeof cfg.xMax === 'number' ? cfg.xMax : 10;
    var yMin = typeof cfg.yMin === 'number' ? cfg.yMin : 0;
    var yMax = typeof cfg.yMax === 'number' ? cfg.yMax : 10;
    if (xMax <= xMin) xMax = xMin + 1;
    if (yMax <= yMin) yMax = yMin + 1;

    var xTicks = Array.isArray(cfg.xTicks) && cfg.xTicks.length ? cfg.xTicks : [xMin, (xMin + xMax) / 2, xMax];
    var yTicks = Array.isArray(cfg.yTicks) && cfg.yTicks.length ? cfg.yTicks : [yMin, (yMin + yMax) / 2, yMax];

    function sx(x) {
      return r1(padL + ((x - xMin) / (xMax - xMin)) * plotW);
    }
    function sy(y) {
      return r1(padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH);
    }

    var parts = [];
    parts.push('<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(cfg.title || '實驗折線圖') + '">');
    parts.push('<rect x="2" y="2" width="476" height="236" rx="10" fill="#ffffff" stroke="#cbd5e1"/>');
    parts.push('<text x="240" y="22" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">' + esc(cfg.title || '多變因實驗數據圖') + '</text>');

    /* 格線與刻度 */
    for (var yi = 0; yi < yTicks.length; yi++) {
      var yv = yTicks[yi];
      var py = sy(yv);
      parts.push('<line x1="' + padL + '" y1="' + py + '" x2="' + (W - padR) + '" y2="' + py + '" stroke="#e2e8f0" stroke-width="1"/>');
      parts.push('<text x="' + (padL - 8) + '" y="' + r1(py + 4) + '" text-anchor="end" font-size="10.5" fill="#475569">' + esc(r1(yv)) + '</text>');
    }
    for (var xi = 0; xi < xTicks.length; xi++) {
      var xv = xTicks[xi];
      var px = sx(xv);
      parts.push('<line x1="' + px + '" y1="' + padT + '" x2="' + px + '" y2="' + (H - padB) + '" stroke="#f1f5f9" stroke-width="1"/>');
      var xAnchor = (xi === 0 && Math.abs(px - padL) < 2) ? 'start' : (xi === xTicks.length - 1 && Math.abs(px - (W - padR)) < 2 ? 'end' : 'middle');
      parts.push('<text x="' + px + '" y="' + (H - padB + 17) + '" text-anchor="' + xAnchor + '" font-size="10.5" fill="#475569">' + esc(r1(xv)) + '</text>');
    }

    /* 主座標軸與軸標籤 */
    parts.push('<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="#334155" stroke-width="1.8"/>');
    parts.push('<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#334155" stroke-width="1.8"/>');
    if (cfg.xLabel) {
      parts.push('<text x="' + r1(padL + plotW / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">' + esc(cfg.xLabel) + '</text>');
    }
    if (cfg.yLabel) {
      parts.push('<text x="15" y="' + r1(padT + plotH / 2) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" transform="rotate(-90 15 ' + r1(padT + plotH / 2) + ')">' + esc(cfg.yLabel) + '</text>');
    }

    /* 繪製多組曲線與頂部圖例 */
    var series = Array.isArray(cfg.series) ? cfg.series : [];
    var defaultColors = ['#2563eb', '#dc2626', '#059669'];
    var legendStep = series.length > 0 ? Math.min(145, Math.floor(380 / series.length)) : 140;
    var legendStartX = Math.max(58, Math.round(240 - (legendStep * series.length) / 2));

    for (var s = 0; s < series.length; s++) {
      var ser = series[s];
      var col = ser.color || defaultColors[s % defaultColors.length];
      var pts = Array.isArray(ser.points) ? ser.points : [];
      if (pts.length >= 2) {
        var poly = pts.map(function (p) { return sx(p[0]) + ',' + sy(p[1]); }).join(' ');
        parts.push(
          '<polyline fill="none" stroke="' + esc(col) + '" stroke-width="2.4"' +
          (ser.dashed ? ' stroke-dasharray="6 4"' : '') +
          ' points="' + poly + '"/>'
        );
      }
      for (var pIdx = 0; pIdx < pts.length; pIdx++) {
        parts.push('<circle cx="' + sx(pts[pIdx][0]) + '" cy="' + sy(pts[pIdx][1]) + '" r="3.4" fill="#ffffff" stroke="' + esc(col) + '" stroke-width="2"/>');
      }
      /* 圖例置於標題下方安全帶 y=37 */
      var lx = legendStartX + s * legendStep;
      parts.push('<line x1="' + lx + '" y1="36" x2="' + (lx + 16) + '" y2="36" stroke="' + esc(col) + '" stroke-width="2.6"' + (ser.dashed ? ' stroke-dasharray="4 3"' : '') + '/>');
      parts.push('<text x="' + (lx + 21) + '" y="40" font-size="10.5" font-weight="700" fill="' + esc(col) + '">' + esc(ser.name || ('組別 ' + (s + 1))) + '</text>');
    }

    parts.push('</svg>');
    return parts.join('');
  }

  /**
   * 多組控制變因對照柱狀圖（適合 3～5 組實驗對比）
   */
  function barChart(cfg) {
    var W = 480;
    var H = 240;
    var padL = 56;
    var padR = 24;
    var padT = 38;
    var padB = 46;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var bars = Array.isArray(cfg.bars) ? cfg.bars : [];
    var maxVal = typeof cfg.yMax === 'number' && cfg.yMax > 0
      ? cfg.yMax
      : Math.max.apply(null, bars.map(function (b) { return Number(b.value || 0); }).concat([1])) * 1.2;

    var parts = [];
    parts.push('<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(cfg.title || '實驗對照柱狀圖') + '">');
    parts.push('<rect x="2" y="2" width="476" height="236" rx="10" fill="#ffffff" stroke="#cbd5e1"/>');
    parts.push('<text x="240" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">' + esc(cfg.title || '多組實驗對照圖') + '</text>');

    for (var t = 0; t <= 4; t++) {
      var val = (maxVal / 4) * t;
      var py = r1(padT + plotH - (t / 4) * plotH);
      parts.push('<line x1="' + padL + '" y1="' + py + '" x2="' + (W - padR) + '" y2="' + py + '" stroke="#e2e8f0" stroke-width="1"/>');
      parts.push('<text x="' + (padL - 8) + '" y="' + r1(py + 4) + '" text-anchor="end" font-size="10.5" fill="#475569">' + esc(r1(val)) + '</text>');
    }
    parts.push('<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="#334155" stroke-width="1.8"/>');
    parts.push('<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#334155" stroke-width="1.8"/>');
    if (cfg.yLabel) {
      parts.push('<text x="15" y="' + r1(padT + plotH / 2) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b" transform="rotate(-90 15 ' + r1(padT + plotH / 2) + ')">' + esc(cfg.yLabel) + '</text>');
    }

    var palette = ['#2563eb', '#0d9488', '#d97706', '#7c3aed', '#e11d48'];
    var n = Math.max(1, bars.length);
    var slotW = plotW / n;
    var barW = Math.min(54, slotW * 0.56);

    for (var i = 0; i < bars.length; i++) {
      var b = bars[i];
      var v = Math.max(0, Number(b.value || 0));
      var bh = r1((v / maxVal) * plotH);
      var bx = r1(padL + i * slotW + (slotW - barW) / 2);
      var by = r1(padT + plotH - bh);
      var col = b.color || palette[i % palette.length];
      parts.push('<rect x="' + bx + '" y="' + by + '" width="' + r1(barW) + '" height="' + bh + '" rx="5" fill="' + esc(col) + '" opacity="0.88"/>');
      parts.push('<text x="' + r1(bx + barW / 2) + '" y="' + r1(by - 5) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + esc(b.valueText != null ? b.valueText : r1(v)) + '</text>');
      parts.push('<text x="' + r1(bx + barW / 2) + '" y="' + (H - padB + 17) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">' + esc(b.label || ('組 ' + (i + 1))) + '</text>');
    }

    parts.push('</svg>');
    return parts.join('');
  }

  global.TW_STEM_SVG = {
    lineChart: lineChart,
    barChart: barChart
  };
})(typeof window !== 'undefined' ? window : globalThis);
