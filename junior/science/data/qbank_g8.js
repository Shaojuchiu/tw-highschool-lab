/* 國中理化八年級 5 倍混合題庫（36 題原創會考素養靜態題＋18 組確定性參數產生器，含 10 組動態實驗讀圖題） */
(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function fmtNum(n) {
    var r = Math.round(n * 1000) / 1000;
    if (r === 0) r = 0;
    return r < 0 ? "−" + String(Math.abs(r)) : String(r);
  }

  function getSvgHelper() {
    if (typeof window !== "undefined" && window.TW_STEM_SVG) return window.TW_STEM_SVG;
    if (typeof globalThis !== "undefined" && globalThis.TW_STEM_SVG) return globalThis.TW_STEM_SVG;
    return null;
  }

  function buildOptions(correctObj, wrongObjs, v) {
    var ansIdx = ((v % 4) + 4) % 4;
    var slots = new Array(4);
    slots[ansIdx] = { text: String(correctObj.text), reason: String(correctObj.reason) };
    var wi = 0;
    for (var i = 0; i < 4; i++) {
      if (i === ansIdx) continue;
      var w = wrongObjs[wi++];
      slots[i] = { text: String(w.text), reason: String(w.reason) };
    }
    var options = [];
    var optionAnalysis = {};
    for (var j = 0; j < 4; j++) {
      var lbl = LABELS[j];
      options.push({ label: lbl, text: slots[j].text });
      optionAnalysis[lbl] = slots[j].reason;
    }
    return {
      options: options,
      answer: LABELS[ansIdx],
      optionAnalysis: optionAnalysis
    };
  }

  var generators = [
    /* ==================== Ch1 (jh8-1-u1) 3 Generators ==================== */
    {
      id: "jhs8-u1-gen1",
      templateId: "jhs8-u1-gen1",
      unitId: "jh8-1-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var v1List = [30, 40, 45, 50, 60];
        var dVList = [15, 20, 25, 30];
        var densList = [2.4, 2.5, 2.8, 3.0, 3.2, 3.6, 4.0];
        var v1 = v1List[v % v1List.length];
        var dV = dVList[Math.floor(v / 5) % dVList.length];
        var dens = densList[v % densList.length];
        var v2 = v1 + dV;
        var mass = Math.round(dens * dV * 10) / 10;
        var w1 = fmtNum(mass / v2);
        var w2 = fmtNum(mass / v1);
        var w3 = fmtNum(dens + 0.8);
        if (w1 === fmtNum(dens)) w1 = fmtNum(dens - 0.5);
        if (w2 === fmtNum(dens) || w2 === w1) w2 = fmtNum(dens + 1.2);
        var built = buildOptions(
          { text: fmtNum(dens) + " g/cm³", reason: "正確：體積 V ＝ " + v2 + " − " + v1 + " ＝ " + dV + " cm³，密度 D ＝ " + fmtNum(mass) + " ÷ " + dV + " ＝ " + fmtNum(dens) + " g/cm³。" },
          [
            { text: w1 + " g/cm³", reason: "錯誤：誤直接用最終液面刻度 " + v2 + " mL 當作物體體積相除。" },
            { text: w2 + " g/cm³", reason: "錯誤：誤直接用原本水量 " + v1 + " mL 當作物體體積相除。" },
            { text: w3 + " g/cm³", reason: "錯誤：除法運算或排水體積差計算失誤。" }
          ],
          v
        );
        return {
          id: "jhs8-u1-gen1-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・排水法測密度",
          stem: "以天平測得一不溶於水的礦石質量為 " + fmtNum(mass) + " g。將此礦石完全浸沒於裝有 " + v1 + " mL 水的量筒後，水面上升至 " + v2 + " mL 刻度處，則此礦石的密度為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由排水法求礦石體積：V ＝ " + v2 + " − " + v1 + " ＝ " + dV + " cm³。",
              "代入密度公式：D ＝ M / V ＝ " + fmtNum(mass) + " ÷ " + dV + " ＝ " + fmtNum(dens) + " g/cm³。"
            ],
            conceptBasis: "不規則沉體體積為投入前後量筒水面刻度差 ΔV。",
            formula: "D ＝ M / (V₂ − V₁) ＝ " + fmtNum(dens) + " g/cm³",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u1-gen2",
      templateId: "jhs8-u1-gen2",
      unitId: "jh8-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var pairs = [
          [2.5, 0.8],
          [3.0, 1.2],
          [2.4, 0.6],
          [3.5, 1.5],
          [2.8, 0.8],
          [4.0, 1.5],
          [2.6, 0.9],
          [3.2, 1.2]
        ];
        var p = pairs[v % pairs.length];
        var dA = p[0];
        var dB = p[1];
        var diff = Math.round((dA - dB) * 10) / 10;
        var xMax = 40;
        var ptsA = [];
        var ptsB = [];
        for (var x = 0; x <= xMax; x += 10) {
          ptsA.push([x, Math.round(dA * x * 10) / 10]);
          ptsB.push([x, Math.round(dB * x * 10) / 10]);
        }
        var yTop = Math.ceil((dA * xMax) / 20) * 20;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "甲、乙兩純物質之質量−體積（M−V）實驗折線圖",
              xLabel: "體積 V (cm³)",
              yLabel: "質量 M (g)",
              xMin: 0,
              xMax: xMax,
              yMin: 0,
              yMax: yTop,
              xTicks: [0, 10, 20, 30, 40],
              yTicks: [0, Math.round(yTop / 2), yTop],
              series: [
                { name: "物質甲", color: "#dc2626", points: ptsA },
                { name: "物質乙", color: "#2563eb", points: ptsB }
              ]
            })
          : "";
        var built = buildOptions(
          { text: fmtNum(diff) + " g/cm³", reason: "正確：由圖讀出 V＝20 cm³ 時，M甲＝" + fmtNum(dA * 20) + " g（D甲＝" + fmtNum(dA) + "）、M乙＝" + fmtNum(dB * 20) + " g（D乙＝" + fmtNum(dB) + "），密度差 ＝ " + fmtNum(dA) + " − " + fmtNum(dB) + " ＝ " + fmtNum(diff) + " g/cm³。" },
          [
            { text: fmtNum(dA + dB) + " g/cm³", reason: "錯誤：誤將甲、乙兩物質密度相加而非相減。" },
            { text: fmtNum(dA) + " g/cm³", reason: "錯誤：這是物質甲單獨的密度，忘記減去物質乙的密度。" },
            { text: fmtNum(diff * 10) + " g/cm³", reason: "錯誤：取 V＝10 cm³ 的質量差卻忘記除以體積 10 cm³。" }
          ],
          v
        );
        return {
          id: "jhs8-u1-gen2-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・M−V 折線圖求密度差",
          stem: "如圖為實驗室測得甲、乙兩種純物質在不同體積下的質量變化折線圖。請直接由圖讀取數據，計算「物質甲與物質乙的密度差（D甲 − D乙）」為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "在圖上選取體積 V ＝ 20 cm³ 對應的質量讀數：M甲 ＝ " + fmtNum(dA * 20) + " g，M乙 ＝ " + fmtNum(dB * 20) + " g。",
              "分別計算密度：D甲 ＝ " + fmtNum(dA * 20) + " ÷ 20 ＝ " + fmtNum(dA) + " g/cm³；D乙 ＝ " + fmtNum(dB * 20) + " ÷ 20 ＝ " + fmtNum(dB) + " g/cm³。",
              "兩者密度差 ＝ " + fmtNum(dA) + " − " + fmtNum(dB) + " ＝ " + fmtNum(diff) + " g/cm³。"
            ],
            conceptBasis: "M−V 圖通過原點之直線斜率 ΔM/ΔV 即為該純物質密度。",
            formula: "D甲 − D乙 ＝ " + fmtNum(dA) + " − " + fmtNum(dB) + " ＝ " + fmtNum(diff) + " g/cm³",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u1-gen3",
      templateId: "jhs8-u1-gen3",
      unitId: "jh8-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var configs = [
          { name: "甲杯", salt: 20, water: 80, pct: 20 },
          { name: "乙杯", salt: 25, water: 75, pct: 25 },
          { name: "丙杯", salt: 30, water: 120, pct: 20 },
          { name: "丁杯", salt: 40, water: 160, pct: 20 }
        ];
        var saltSet = [15, 25, 30, 40, 20];
        var sA = saltSet[v % saltSet.length];
        var sB = saltSet[(v + 1) % saltSet.length];
        var sC = saltSet[(v + 2) % saltSet.length];
        var sD = saltSet[(v + 3) % saltSet.length];
        var water = 100;
        var tgtIdx = v % 4;
        var names = ["甲杯", "乙杯", "丙杯", "丁杯"];
        var salts = [sA, sB, sC, sD];
        var tgtName = names[tgtIdx];
        var tgtSalt = salts[tgtIdx];
        var ansPct = Math.round((tgtSalt / (tgtSalt + water)) * 1000) / 10;
        var w1 = fmtNum(tgtSalt);
        var w2 = fmtNum(Math.round((tgtSalt / (water - tgtSalt)) * 1000) / 10);
        var w3 = fmtNum(Math.round(((water) / (tgtSalt + water)) * 1000) / 10);
        if (w1 === fmtNum(ansPct)) w1 = fmtNum(ansPct + 5);
        if (w2 === fmtNum(ansPct) || w2 === w1) w2 = fmtNum(ansPct + 8);
        if (w3 === fmtNum(ansPct) || w3 === w1 || w3 === w2) w3 = fmtNum(ansPct - 4);
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "各燒杯完全溶解於 100 g 水中的食鹽質量（g）",
              yLabel: "食鹽質量 (g)",
              yMax: 50,
              bars: [
                { label: "甲杯", value: sA, valueText: sA + "g" },
                { label: "乙杯", value: sB, valueText: sB + "g" },
                { label: "丙杯", value: sC, valueText: sC + "g" },
                { label: "丁杯", value: sD, valueText: sD + "g" }
              ]
            })
          : "";
        var built = buildOptions(
          { text: fmtNum(ansPct) + "%", reason: "正確：由圖讀出" + tgtName + "含食鹽 " + tgtSalt + " g，溶液總重 ＝ " + tgtSalt + " ＋ 100 ＝ " + (tgtSalt + 100) + " g，重量百分濃度 ＝ (" + tgtSalt + " / " + (tgtSalt + 100) + ") × 100% ≈ " + fmtNum(ansPct) + "%。" },
          [
            { text: w1 + "%", reason: "錯誤：誤直接把溶質除以溶劑（100 g 水），忘記分母應為「溶液總質量」。" },
            { text: w2 + "%", reason: "錯誤：分母誤算成「水重 − 溶質重」。" },
            { text: w3 + "%", reason: "錯誤：算出的是「溶劑（水）」所占的重量百分比，非溶質濃度。" }
          ],
          v
        );
        return {
          id: "jhs8-u1-gen3-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・重量百分濃度計算",
          stem: "實驗室在四個燒杯中各倒入 100 g 純水，並分別加入不同質量的食鹽攪拌至完全溶解（均未飽和），各杯加入的食鹽質量如柱狀圖所示。請依圖計算「" + tgtName + "」的重量百分濃度約為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由柱狀圖讀出" + tgtName + "加入食鹽質量為 " + tgtSalt + " g。",
              "溶液總質量 ＝ 溶質 ＋ 水 ＝ " + tgtSalt + " ＋ 100 ＝ " + (tgtSalt + 100) + " g。",
              "重量百分濃度 P% ＝ (" + tgtSalt + " ÷ " + (tgtSalt + 100) + ") × 100% ≈ " + fmtNum(ansPct) + "%。"
            ],
            conceptBasis: "重量百分濃度分母必為「溶質＋溶劑」之溶液總重。",
            formula: "P% ＝ [" + tgtSalt + " / (" + tgtSalt + " ＋ 100)] × 100% ≈ " + fmtNum(ansPct) + "%",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch2 (jh8-1-u2) 3 Generators ==================== */
    {
      id: "jhs8-u2-gen1",
      templateId: "jhs8-u2-gen1",
      unitId: "jh8-1-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var temps = [15, 20, 25, 30, 10];
        var dtList = [2.0, 2.5, 3.0, 4.0];
        var t = temps[v % temps.length];
        var dt = dtList[Math.floor(v / 5) % dtList.length];
        var speed = 331 + 0.6 * t;
        var dist = Math.round((speed * dt) / 2 * 10) / 10;
        var built = buildOptions(
          { text: fmtNum(dist) + " 公尺", reason: "正確：氣溫 " + t + "°C 時聲速 v ＝ 331 ＋ 0.6 × " + t + " ＝ " + fmtNum(speed) + " m/s，山壁距離 d ＝ (" + fmtNum(speed) + " × " + fmtNum(dt) + ") ÷ 2 ＝ " + fmtNum(dist) + " 公尺。" },
          [
            { text: fmtNum(dist * 2) + " 公尺", reason: "錯誤：忘記除以 2，算出的是聲音往返總路程。" },
            { text: fmtNum(Math.round((331 * dt) / 2 * 10) / 10) + " 公尺", reason: "錯誤：直接以 0°C 聲速 331 m/s 計算，未加上 0.6 × " + t + "。" },
            { text: fmtNum(Math.round(dist / 2 * 10) / 10) + " 公尺", reason: "錯誤：多除以一次 2。" }
          ],
          v
        );
        return {
          id: "jhs8-u2-gen1-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・氣溫聲速與回聲測距",
          stem: "在氣溫為 " + t + "°C 的山谷中（空氣聲速公式 v ＝ 331 ＋ 0.6t m/s），登山客朝對面山壁鳴笛，經過 " + fmtNum(dt) + " 秒後聽到回聲。請問登山客距離山壁多少公尺？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先計算 " + t + "°C 時空氣聲速：v ＝ 331 ＋ 0.6 × " + t + " ＝ " + fmtNum(speed) + " m/s。",
              "回聲為聲音往返一次，故單程距離 d ＝ (v · Δt) / 2 ＝ (" + fmtNum(speed) + " × " + fmtNum(dt) + ") / 2 ＝ " + fmtNum(dist) + " 公尺。"
            ],
            conceptBasis: "空氣聲速隨攝氏溫度線性上升，回聲測距須取往返時間之一半。",
            formula: "d ＝ [(331 ＋ 0.6×" + t + ") × " + fmtNum(dt) + "] / 2 ＝ " + fmtNum(dist) + " m",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u2-gen2",
      templateId: "jhs8-u2-gen2",
      unitId: "jh8-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var fList = [2, 3, 4, 5];
        var lamList = [10, 12, 15, 20, 25];
        var freq = fList[v % fList.length];
        var lam = lamList[Math.floor(v / 4) % lamList.length];
        var vel = freq * lam;
        var pts = [];
        for (var t = 0; t <= 4; t++) {
          pts.push([t, vel * t]);
        }
        var yMax = Math.ceil((vel * 4 * 1.15) / 20) * 20;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "連續繩波波前傳遞距離與時間關係圖",
              xLabel: "時間 t (s)",
              yLabel: "傳遞距離 x (cm)",
              xMin: 0,
              xMax: 4,
              yMin: 0,
              yMax: yMax,
              xTicks: [0, 1, 2, 3, 4],
              yTicks: [0, Math.round(yMax / 2), yMax],
              series: [{ name: "波前距離 x(t)", color: "#2563eb", points: pts }]
            })
          : "";
        var w1 = fmtNum(vel * lam);
        var w2 = fmtNum(lam / freq);
        var w3 = fmtNum(freq * 2);
        if (w2 === fmtNum(freq)) w2 = fmtNum(freq + 1.5);
        var built = buildOptions(
          { text: fmtNum(freq) + " Hz", reason: "正確：由圖讀出 t＝2 s 時波前進 " + (vel * 2) + " cm，得波速 v ＝ " + vel + " cm/s；再由 v ＝ fλ 得 f ＝ " + vel + " ÷ " + lam + " ＝ " + freq + " Hz。" },
          [
            { text: w3 + " Hz", reason: "錯誤：將波速計算多乘以 2 或將半波長當全波長。" },
            { text: w2 + " Hz", reason: "錯誤：公式移項錯誤，將波長與頻率乘除搞混。" },
            { text: fmtNum(vel) + " Hz", reason: "錯誤：" + vel + " cm/s 是波速而非頻率，忘記除以波長 " + lam + " cm。" }
          ],
          v
        );
        return {
          id: "jhs8-u2-gen2-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・波前距離折線與頻率計算",
          stem: "實驗室觀測一連續週期繩波的傳播，測得波前傳遞距離隨時間變化的關係如折線圖所示。若另測得此繩波相鄰兩波峰的距離為 " + lam + " cm，請依圖中數據求此繩波的振動頻率為多少 Hz？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀取數據（如 t ＝ 2 s 時距離 x ＝ " + vel * 2 + " cm），求得波速 v ＝ " + vel * 2 + " ÷ 2 ＝ " + vel + " cm/s。",
              "相鄰兩波峰距離即波長 λ ＝ " + lam + " cm。",
              "套用 v ＝ f · λ ⇒ f ＝ v / λ ＝ " + vel + " ÷ " + lam + " ＝ " + freq + " Hz。"
            ],
            conceptBasis: "由距離−時間圖斜率求波速 v，再以 f ＝ v / λ 算出頻率。",
            formula: "v ＝ " + vel + " cm/s；f ＝ " + vel + " / " + lam + " ＝ " + freq + " Hz",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u2-gen3",
      templateId: "jhs8-u2-gen3",
      unitId: "jh8-1-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var configs = [
          { f: 10, p: 15, q: 30, m: 2 },
          { f: 12, p: 20, q: 30, m: 1.5 },
          { f: 15, p: 20, q: 60, m: 3 },
          { f: 10, p: 30, q: 15, m: 0.5 },
          { f: 12, p: 18, q: 36, m: 2 },
          { f: 20, p: 30, q: 60, m: 2 },
          { f: 15, p: 60, q: 20, m: 0.33 },
          { f: 10, p: 12, q: 60, m: 5 }
        ];
        var cfg = configs[v % configs.length];
        var built = buildOptions(
          { text: "鏡後 " + cfg.q + " cm（倒立實像）", reason: "正確：代入 1/" + cfg.p + " ＋ 1/q ＝ 1/" + cfg.f + " ⇒ 1/q ＝ 1/" + cfg.f + " − 1/" + cfg.p + " ＝ 1/" + cfg.q + " ⇒ q ＝ ＋" + cfg.q + " cm，為鏡後倒立實像。" },
          [
            { text: "鏡後 " + (cfg.p + cfg.f) + " cm（倒立實像）", reason: "錯誤：誤直接將物距與焦距相加，未取倒數通分。" },
            { text: "鏡前 " + cfg.q + " cm（正立虛像）", reason: "錯誤：物距 p ＝ " + cfg.p + " cm ＞ f (" + cfg.f + " cm)，故成鏡後實像而非鏡前虛像。" },
            { text: "鏡後 " + Math.abs(cfg.p - cfg.f) + " cm（倒立實像）", reason: "錯誤：誤直接拿物距減焦距作為像距。" }
          ],
          v
        );
        return {
          id: "jhs8-u2-gen3-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化・薄透鏡公式定量計算 [超綱延伸]",
          stem: "[超綱延伸] 一焦距 f ＝ " + cfg.f + " cm 的凸透鏡，將發光蠟燭置於鏡前 p ＝ " + cfg.p + " cm 處。利用高中薄透鏡公式 1/p ＋ 1/q ＝ 1/f，請問清晰成像的位置與性質為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "代入薄透鏡公式：1/" + cfg.p + " ＋ 1/q ＝ 1/" + cfg.f + "。",
              "移項求 1/q ＝ 1/" + cfg.f + " − 1/" + cfg.p + " ＝ 1/" + cfg.q + "，故像距 q ＝ ＋" + cfg.q + " cm。",
              "因 q ＞ 0，故在透鏡後方 " + cfg.q + " cm 處形成倒立實像。"
            ],
            conceptBasis: "[超綱延伸] 高斯薄透鏡公式 1/p ＋ 1/q ＝ 1/f，q ＞ 0 表鏡後倒立實像。",
            formula: "1/" + cfg.p + " ＋ 1/q ＝ 1/" + cfg.f + " ⇒ q ＝ ＋" + cfg.q + " cm",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch3 (jh8-1-u3) 3 Generators ==================== */
    {
      id: "jhs8-u3-gen1",
      templateId: "jhs8-u3-gen1",
      unitId: "jh8-1-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var mList = [100, 150, 200, 250, 300];
        var dTList = [20, 30, 40, 50];
        var tMinList = [4, 5, 6, 10];
        var m = mList[v % mList.length];
        var dT = dTList[Math.floor(v / 5) % dTList.length];
        var tMin = tMinList[v % tMinList.length];
        var totalH = m * dT;
        var rate = totalH / tMin;
        var tStart = 20;
        var tEnd = tStart + dT;
        var built = buildOptions(
          { text: fmtNum(rate) + " cal/min", reason: "正確：水吸收熱量 H ＝ " + m + " × 1 × (" + tEnd + " − " + tStart + ") ＝ " + totalH + " cal，每分鐘供熱 ＝ " + totalH + " ÷ " + tMin + " ＝ " + fmtNum(rate) + " cal/min。" },
          [
            { text: fmtNum(totalH) + " cal/min", reason: "錯誤：" + totalH + " cal 是 " + tMin + " 分鐘的總熱量，忘記除以加熱時間。" },
            { text: fmtNum((m * tEnd) / tMin) + " cal/min", reason: "錯誤：誤將末溫 " + tEnd + "°C 直接代入溫差 ΔT。" },
            { text: fmtNum(rate * 0.5) + " cal/min", reason: "錯誤：乘除計算少了 2 倍（誤將加熱時間多乘以 2）。" }
          ],
          v
        );
        return {
          id: "jhs8-u3-gen1-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・比熱與穩定熱源供熱率",
          stem: "將 " + m + " g、初溫 " + tStart + "°C 的純水（比熱 1.0 cal/g·°C）置於穩定熱源上加熱 " + tMin + " 分鐘後，水溫升高至 " + tEnd + "°C。假設無熱量散失，請問此熱源每分鐘供應多少卡的熱量？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "計算溫差 ΔT ＝ " + tEnd + " − " + tStart + " ＝ " + dT + "°C。",
              "水吸收總熱量 H ＝ m · s · ΔT ＝ " + m + " × 1 × " + dT + " ＝ " + totalH + " cal。",
              "每分鐘供熱量 ＝ " + totalH + " ÷ " + tMin + " ＝ " + fmtNum(rate) + " cal/min。"
            ],
            conceptBasis: "穩定熱源每分鐘供熱率 ＝ 總吸熱量 (m·s·ΔT) ÷ 加熱分鐘數。",
            formula: "H/t ＝ (" + m + " × 1 × " + dT + ") / " + tMin + " ＝ " + fmtNum(rate) + " cal/min",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u3-gen2",
      templateId: "jhs8-u3-gen2",
      unitId: "jh8-1-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var configs = [
          { dTw: 5, dTo: 10, sO: 0.5 },
          { dTw: 4, dTo: 10, sO: 0.4 },
          { dTw: 6, dTo: 10, sO: 0.6 },
          { dTw: 5, dTo: 8, sO: 0.625 },
          { dTw: 3, dTo: 12, sO: 0.25 },
          { dTw: 8, dTo: 10, sO: 0.8 }
        ];
        var cfg = configs[v % configs.length];
        var t0 = 20;
        var ptsW = [];
        var ptsO = [];
        for (var min = 0; min <= 4; min++) {
          ptsW.push([min, t0 + cfg.dTw * min]);
          ptsO.push([min, t0 + cfg.dTo * min]);
        }
        var yMax = Math.ceil((t0 + cfg.dTo * 4 + 10) / 10) * 10;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "等質量純水與液體乙於相同熱源下之升溫曲線",
              xLabel: "加熱時間 t (min)",
              yLabel: "溫度 T (°C)",
              xMin: 0,
              xMax: 4,
              yMin: 0,
              yMax: yMax,
              xTicks: [0, 1, 2, 3, 4],
              yTicks: [0, 20, Math.round(yMax / 2), yMax],
              series: [
                { name: "液體乙", color: "#dc2626", points: ptsO },
                { name: "純水 (s＝1.0)", color: "#2563eb", points: ptsW }
              ]
            })
          : "";
        var sAns = fmtNum(cfg.sO);
        var w1 = fmtNum(Math.round((1 / cfg.sO) * 100) / 100);
        var w2 = fmtNum(Math.round((cfg.sO / 2) * 100) / 100);
        var w3 = fmtNum(Math.round((cfg.sO + 0.3) * 100) / 100);
        var built = buildOptions(
          { text: sAns + " cal/g·°C", reason: "正確：由圖讀出加熱 4 分鐘時，水升溫 " + cfg.dTw * 4 + "°C、液體乙升溫 " + cfg.dTo * 4 + "°C。等質量且吸熱相同 ⇒ s乙 ＝ 1.0 × (" + cfg.dTw * 4 + " / " + cfg.dTo * 4 + ") ＝ " + sAns + " cal/g·°C。" },
          [
            { text: w1 + " cal/g·°C", reason: "錯誤：誤把比熱與溫差當成正比（升溫愈快比熱反而愈小）。" },
            { text: w2 + " cal/g·°C", reason: "錯誤：比例計算少乘以 2。" },
            { text: w3 + " cal/g·°C", reason: "錯誤：讀圖誤用末溫而非溫差 ΔT 計算比值。" }
          ],
          v
        );
        return {
          id: "jhs8-u3-gen2-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・T−t 曲線求未知液體比熱",
          stem: "實驗室取等質量的純水（比熱 1.0 cal/g·°C）與未知液體乙，置於完全相同的穩定熱源上加熱（無熱量散失），其溫度隨加熱時間變化的折線如圖所示。請依圖中數據，計算未知液體乙的比熱為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由圖讀取初溫皆為 20°C，加熱 4 分鐘後：純水末溫 " + (20 + cfg.dTw * 4) + "°C（ΔT水 ＝ " + cfg.dTw * 4 + "°C），液體乙末溫 " + (20 + cfg.dTo * 4) + "°C（ΔT乙 ＝ " + cfg.dTo * 4 + "°C）。",
              "相同熱源加熱相同時間，兩者吸收熱量相等：m · s水 · ΔT水 ＝ m · s乙 · ΔT乙。",
              "消去 m 得 s乙 ＝ 1.0 × (" + cfg.dTw * 4 + " ÷ " + cfg.dTo * 4 + ") ＝ " + sAns + " cal/g·°C。"
            ],
            conceptBasis: "等質量、吸熱相同時，物質比熱 s 與溫度變化 ΔT 成反比。",
            formula: "s乙 ＝ s水 × (ΔT水 / ΔT乙) ＝ " + sAns + " cal/g·°C",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u3-gen3",
      templateId: "jhs8-u3-gen3",
      unitId: "jh8-1-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var elems = [
          { sym: "鈹 (Be)", z: 4, a: 9, n: 5 },
          { sym: "氟 (F)", z: 9, a: 19, n: 10 },
          { sym: "鈉 (Na)", z: 11, a: 23, n: 12 },
          { sym: "鋁 (Al)", z: 13, a: 27, n: 14 },
          { sym: "磷 (P)", z: 15, a: 31, n: 16 },
          { sym: "氯 (Cl)", z: 17, a: 35, n: 18 }
        ];
        var start = v % 3;
        var subset = [elems[start], elems[start + 1], elems[start + 2], elems[start + 3]];
        var tgt = subset[v % 4];
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "四種電中性原子之質量數（A）對照圖",
              yLabel: "質量數 A",
              yMax: 40,
              bars: subset.map(function (el) {
                return { label: el.sym, value: el.a, valueText: String(el.a) };
              })
            })
          : "";
        var built = buildOptions(
          { text: tgt.n + " 個", reason: "正確：由圖讀出" + tgt.sym + "質量數 A ＝ " + tgt.a + "，扣除原子序（質子數）" + tgt.z + "，得中子數 ＝ " + tgt.a + " − " + tgt.z + " ＝ " + tgt.n + " 個。" },
          [
            { text: tgt.z + " 個", reason: "錯誤：" + tgt.z + " 是質子數（原子序），非中子數。" },
            { text: tgt.a + " 個", reason: "錯誤：" + tgt.a + " 是質量數（質子數＋中子數）。" },
            { text: (tgt.a + tgt.z) + " 個", reason: "錯誤：誤將質量數與質子數相加。" }
          ],
          v
        );
        return {
          id: "jhs8-u3-gen3-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・質量數柱狀圖求中子數",
          stem: "如圖為四種常見元素電中性原子的質量數（A）柱狀對照圖。已知「" + tgt.sym + "」的原子序（質子數）為 " + tgt.z + "，請依圖中數據求一個" + tgt.sym + "原子核內的中子數為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由柱狀圖讀出" + tgt.sym + "的質量數 A ＝ " + tgt.a + "。",
              "由公式「質量數 ＝ 質子數 ＋ 中子數」，得中子數 ＝ " + tgt.a + " − " + tgt.z + " ＝ " + tgt.n + " 個。"
            ],
            conceptBasis: "中子數 ＝ 質量數 − 原子序（質子數）。",
            formula: "中子數 ＝ " + tgt.a + " − " + tgt.z + " ＝ " + tgt.n,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch4 (jh8-2-u1) 3 Generators ==================== */
    {
      id: "jhs8-u4-gen1",
      templateId: "jhs8-u4-gen1",
      unitId: "jh8-2-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var mols = [
          { name: "二氧化碳 (CO₂)", mw: 44, atoms: 3 },
          { name: "水蒸氣 (H₂O)", mw: 18, atoms: 3 },
          { name: "甲烷 (CH₄)", mw: 16, atoms: 5 },
          { name: "氨氣 (NH₃)", mw: 17, atoms: 4 }
        ];
        var nMolList = [0.5, 1.5, 2.0, 2.5, 3.0];
        var mObj = mols[v % mols.length];
        var nMol = nMolList[Math.floor(v / 4) % nMolList.length];
        var mass = Math.round(nMol * mObj.mw * 10) / 10;
        var totalAtoms = Math.round(nMol * mObj.atoms * 10) / 10;
        var built = buildOptions(
          { text: fmtNum(totalAtoms) + " mol", reason: "正確：分子莫耳數 ＝ " + fmtNum(mass) + " ÷ " + mObj.mw + " ＝ " + fmtNum(nMol) + " mol，每分子含 " + mObj.atoms + " 個原子，故總原子數 ＝ " + fmtNum(nMol) + " × " + mObj.atoms + " ＝ " + fmtNum(totalAtoms) + " mol。" },
          [
            { text: fmtNum(nMol) + " mol", reason: "錯誤：" + fmtNum(nMol) + " mol 是「分子」莫耳數，忘記乘以每分子含有的 " + mObj.atoms + " 個原子。" },
            { text: fmtNum(totalAtoms * 2) + " mol", reason: "錯誤：原子數計算多乘以 2。" },
            { text: fmtNum(Math.round(nMol * (mObj.atoms - 1) * 10) / 10) + " mol", reason: "錯誤：漏算單一分子中的其中 1 個原子（誤以 " + (mObj.atoms - 1) + " 個原子計算）。" }
          ],
          v
        );
        return {
          id: "jhs8-u4-gen1-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・莫耳數與總原子數換算",
          stem: "已知 " + mObj.name + " 的分子量為 " + mObj.mw + "。請問 " + fmtNum(mass) + " g 的 " + mObj.name + " 氣體中，共含有多少莫耳的「原子」？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "計算分子莫耳數：n ＝ " + fmtNum(mass) + " ÷ " + mObj.mw + " ＝ " + fmtNum(nMol) + " mol。",
              "每個分子由 " + mObj.atoms + " 個原子組成，故總原子莫耳數 ＝ " + fmtNum(nMol) + " × " + mObj.atoms + " ＝ " + fmtNum(totalAtoms) + " mol。"
            ],
            conceptBasis: "總原子莫耳數 ＝ (質量 / 分子量) × 每分子原子數。",
            formula: "n原子 ＝ (" + fmtNum(mass) + " / " + mObj.mw + ") × " + mObj.atoms + " ＝ " + fmtNum(totalAtoms) + " mol",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u4-gen2",
      templateId: "jhs8-u4-gen2",
      unitId: "jh8-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var configs = [
          { sub: "鎂帶 (Mg)", prod: "氧化鎂 (MgO)", ratio: 1.67, stepX: 12, stepY: 20, targetX: 36, ansY: 60 },
          { sub: "碳酸鈣 (CaCO₃)", prod: "二氧化碳 (CO₂)", ratio: 0.44, stepX: 25, stepY: 11, targetX: 75, ansY: 33 },
          { sub: "碳粉 (C)", prod: "二氧化碳 (CO₂)", ratio: 3.67, stepX: 6, stepY: 22, targetX: 18, ansY: 66 },
          { sub: "銅粉 (Cu)", prod: "氧化銅 (CuO)", ratio: 1.25, stepX: 16, stepY: 20, targetX: 48, ansY: 60 }
        ];
        var cfg = configs[v % configs.length];
        var mult = 1 + (Math.floor(v / 4) % 2);
        var pts = [];
        for (var k = 0; k <= 4; k++) {
          pts.push([cfg.stepX * k, cfg.stepY * k]);
        }
        var tgtX = cfg.stepX * (2 + (v % 3)) * mult;
        var ansY = cfg.stepY * (2 + (v % 3)) * mult;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: cfg.sub + "完全反應與生成" + cfg.prod + "質量關係圖",
              xLabel: "反應物" + cfg.sub + "質量 (g)",
              yLabel: "生成" + cfg.prod + "質量 (g)",
              xMin: 0,
              xMax: cfg.stepX * 4,
              yMin: 0,
              yMax: Math.ceil(cfg.stepY * 4 * 1.15),
              xTicks: [0, cfg.stepX, cfg.stepX * 2, cfg.stepX * 3, cfg.stepX * 4],
              yTicks: [0, cfg.stepY * 2, cfg.stepY * 4],
              series: [{ name: cfg.prod + "產量", color: "#059669", points: pts }]
            })
          : "";
        var built = buildOptions(
          { text: ansY + " g", reason: "正確：由圖讀出每 " + cfg.stepX + " g " + cfg.sub + "完全反應生成 " + cfg.stepY + " g " + cfg.prod + "，依定比關係 " + tgtX + " g 可生成 " + ansY + " g。" },
          [
            { text: (ansY + cfg.stepY) + " g", reason: "錯誤：比例倍數多算一格。" },
            { text: Math.max(1, ansY - cfg.stepY) + " g", reason: "錯誤：比例倍數少算一格。" },
            { text: tgtX + " g", reason: "錯誤：誤以為生成物質量直接等於反應物質量。" }
          ],
          v
        );
        return {
          id: "jhs8-u4-gen2-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・化學計量定比關係折線",
          stem: "如圖為實驗室測得不同質量的" + cfg.sub + "完全反應時，所生成" + cfg.prod + "質量的實驗折線圖。若今取 " + tgtX + " g 的" + cfg.sub + "使其完全反應，請依圖中比例關係推算可生成多少克" + cfg.prod + "？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "從折線圖讀取一組整齊座標點：當" + cfg.sub + "為 " + cfg.stepX * 2 + " g 時，生成" + cfg.prod + "為 " + cfg.stepY * 2 + " g。",
              "依定比定律列比例式：" + cfg.stepX * 2 + " : " + cfg.stepY * 2 + " ＝ " + tgtX + " : m。",
              "解得 m ＝ " + ansY + " g。"
            ],
            conceptBasis: "化學反應中參與反應物與生成物質量成固定正比（定比定律）。",
            formula: "m ＝ " + tgtX + " × (" + cfg.stepY + " / " + cfg.stepX + ") ＝ " + ansY + " g",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u4-gen3",
      templateId: "jhs8-u4-gen3",
      unitId: "jh8-2-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var cases = [
          { nMg: 1, nO2: 2, lim: "Mg", nMgO: 1, mMgO: 40 },
          { nMg: 4, nO2: 1, lim: "O₂", nMgO: 2, mMgO: 80 },
          { nMg: 3, nO2: 2, lim: "Mg", nMgO: 3, mMgO: 120 },
          { nMg: 5, nO2: 2, lim: "O₂", nMgO: 4, mMgO: 160 },
          { nMg: 6, nO2: 2, lim: "O₂", nMgO: 4, mMgO: 160 },
          { nMg: 2, nO2: 3, lim: "Mg", nMgO: 2, mMgO: 80 }
        ];
        var c = cases[v % cases.length];
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "密閉容器投入之 Mg 與 O₂ 初始莫耳數（mol）",
              yLabel: "莫耳數 (mol)",
              yMax: 7,
              bars: [
                { label: "鎂 (Mg)", value: c.nMg, valueText: c.nMg + " mol" },
                { label: "氧氣 (O₂)", value: c.nO2, valueText: c.nO2 + " mol" }
              ]
            })
          : "";
        var otherN = c.lim === "Mg" ? c.nO2 * 2 : c.nMg;
        var wrongMass1 = otherN * 40;
        var wrongMass2 = (c.nMg + c.nO2) * 40;
        var wrongMass3 = c.mMgO / 2;
        var built = buildOptions(
          { text: c.mMgO + " g", reason: "正確：2Mg ＋ O₂ → 2MgO，由圖讀出 Mg＝" + c.nMg + " mol、O₂＝" + c.nO2 + " mol，比較 " + c.nMg + "/2 與 " + c.nO2 + "/1 知 " + c.lim + " 為限量試劑，最多生成 " + c.nMgO + " mol MgO ＝ " + c.mMgO + " g。" },
          [
            { text: wrongMass1 + " g", reason: "錯誤：誤用過量試劑推算生成 MgO 莫耳數。" },
            { text: wrongMass2 + " g", reason: "錯誤：誤將兩反應物莫耳數直接相加乘以 40。" },
            { text: wrongMass3 + " g", reason: "錯誤：係數比換算少了 2 倍。" }
          ],
          v
        );
        return {
          id: "jhs8-u4-gen3-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化讀圖・限量試劑柱狀圖計算 [超綱延伸]",
          stem: "[超綱延伸] 鎂帶在氧氣中燃燒的反應式為 2Mg ＋ O₂ → 2MgO（MgO 分子量 ＝ 40）。密閉容器內初始投入的 Mg 與 O₂ 莫耳數如柱狀圖所示，請依圖判別限量試劑，並計算完全反應後最多可生成多少克氧化鎂（MgO）？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由柱狀圖讀出初始投入 n(Mg) ＝ " + c.nMg + " mol，n(O₂) ＝ " + c.nO2 + " mol。",
              "依係數比 2 : 1 檢驗限量試劑：Mg 為 " + c.nMg + "/2 ＝ " + fmtNum(c.nMg / 2) + "，O₂ 為 " + c.nO2 + "/1 ＝ " + c.nO2 + "，較小者 " + c.lim + " 為限量試劑。",
              "由限量試劑推算生成 MgO ＝ " + c.nMgO + " mol，質量 ＝ " + c.nMgO + " × 40 ＝ " + c.mMgO + " g。"
            ],
            conceptBasis: "[超綱延伸] 雙反應物皆給定時，以 (莫耳數/係數) 較小者為限量試劑決定產量。",
            formula: "m(MgO) ＝ " + c.nMgO + " × 40 ＝ " + c.mMgO + " g",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch5 (jh8-2-u2) 3 Generators ==================== */
    {
      id: "jhs8-u5-gen1",
      templateId: "jhs8-u5-gen1",
      unitId: "jh8-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var vEqList = [10, 15, 20, 25, 30];
        var vEq = vEqList[v % vEqList.length];
        var cBase = [0.2, 0.4, 0.5, 0.6][Math.floor(v / 5) % 4];
        var vAcid = 20;
        var cAcid = Math.round((cBase * vEq / vAcid) * 1000) / 1000;
        var pts = [
          [0, 1.0],
          [Math.round(vEq * 0.5), 1.4],
          [Math.round(vEq * 0.8), 2.1],
          [vEq, 7.0],
          [Math.round(vEq * 1.2), 11.8],
          [Math.round(vEq * 1.5), 12.6]
        ];
        var xMax = Math.ceil(vEq * 1.6 / 5) * 5;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "以 NaOH 水溶液滴定 20 mL 鹽酸之 pH 曲線",
              xLabel: "加入 NaOH 體積 (mL)",
              yLabel: "溶液 pH 值",
              xMin: 0,
              xMax: xMax,
              yMin: 0,
              yMax: 14,
              xTicks: [0, vEq, xMax],
              yTicks: [0, 7, 14],
              series: [{ name: "滴定 pH 曲線", color: "#2563eb", points: pts }]
            })
          : "";
        var w1 = fmtNum(Math.round((cBase * vAcid / vEq) * 100) / 100);
        if (w1 === fmtNum(cAcid)) w1 = fmtNum(cAcid * 2);
        var w2 = fmtNum(Math.round((cAcid / 2) * 100) / 100);
        var w3 = fmtNum(Math.round((cAcid + 0.25) * 100) / 100);
        var built = buildOptions(
          { text: fmtNum(cAcid) + " M", reason: "正確：由圖讀出 pH＝7 中和點消耗 NaOH 體積為 " + vEq + " mL，由 C酸·V酸 ＝ C鹼·V鹼 得 C酸 ＝ (" + fmtNum(cBase) + " × " + vEq + ") ÷ 20 ＝ " + fmtNum(cAcid) + " M。" },
          [
            { text: w1 + " M", reason: "錯誤：將酸與鹼的體積代入位置顛倒。" },
            { text: w2 + " M", reason: "錯誤：莫耳數換算少乘以 2。" },
            { text: w3 + " M", reason: "錯誤：中和點體積讀取偏差。" }
          ],
          v
        );
        return {
          id: "jhs8-u5-gen1-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・酸鹼滴定 pH 曲線求濃度",
          stem: "實驗室取 20 mL 未知濃度的鹽酸（HCl）置於錐形瓶中，以濃度 " + fmtNum(cBase) + " M 的氫氧化鈉（NaOH）水溶液進行滴定，測得溶液 pH 值隨加入 NaOH 體積變化如圖所示。請由圖讀出完全中和點（pH ＝ 7），推算此鹽酸的莫耳濃度為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由滴定曲線讀出 pH ＝ 7 時，消耗 NaOH 體積 V鹼 ＝ " + vEq + " mL。",
              "強酸強鹼 1：1 中和滿足 n(H⁺) ＝ n(OH⁻) ⇒ C酸 × 20 ＝ " + fmtNum(cBase) + " × " + vEq + "。",
              "解得 C酸 ＝ " + fmtNum(cAcid) + " M。"
            ],
            conceptBasis: "強酸強鹼中和點（pH＝7）時，H⁺ 與 OH⁻ 莫耳數恰好相等。",
            formula: "C酸 ＝ (" + fmtNum(cBase) + " × " + vEq + ") / 20 ＝ " + fmtNum(cAcid) + " M",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u5-gen2",
      templateId: "jhs8-u5-gen2",
      unitId: "jh8-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var sets = [
          { t20: 60, t30: 30, t40: 15, t50: 10 },
          { t20: 80, t30: 40, t40: 20, t50: 16 },
          { t20: 90, t30: 45, t40: 30, t50: 15 },
          { t20: 72, t30: 36, t40: 18, t50: 12 }
        ];
        var s = sets[v % sets.length];
        var ratio = Math.round((s.t20 / s.t40) * 100) / 100;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "不同溫度下硫沉澱遮住瓶底十字所需時間（秒）",
              yLabel: "反應時間 t (秒)",
              yMax: Math.ceil(s.t20 * 1.15),
              bars: [
                { label: "20°C", value: s.t20, valueText: s.t20 + "s" },
                { label: "30°C", value: s.t30, valueText: s.t30 + "s" },
                { label: "40°C", value: s.t40, valueText: s.t40 + "s" },
                { label: "50°C", value: s.t50, valueText: s.t50 + "s" }
              ]
            })
          : "";
        var w1 = fmtNum(Math.round((s.t40 / s.t20) * 100) / 100);
        var w2 = fmtNum(s.t20 - s.t40);
        var w3 = fmtNum(Math.round((s.t20 / s.t50) * 100) / 100);
        if (w3 === fmtNum(ratio)) w3 = fmtNum(ratio + 2);
        var built = buildOptions(
          { text: fmtNum(ratio) + " 倍", reason: "正確：由圖讀出 20°C 需 " + s.t20 + " 秒、40°C 需 " + s.t40 + " 秒。反應速率 R 與時間 t 成反比，故 R(40°C)/R(20°C) ＝ " + s.t20 + " ÷ " + s.t40 + " ＝ " + fmtNum(ratio) + " 倍。" },
          [
            { text: w1 + " 倍", reason: "錯誤：將反應速率誤當成與時間成正比（時間愈短其實速率愈快）。" },
            { text: w2 + " 倍", reason: "錯誤：誤直接拿兩者時間相減當作速率倍數。" },
            { text: w3 + " 倍", reason: "錯誤：看錯柱狀圖對應的溫度欄位（誤讀成 50°C）。" }
          ],
          v
        );
        return {
          id: "jhs8-u5-gen2-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・反應速率與溫度時間柱狀圖",
          stem: "進行硫代硫酸鈉與鹽酸反應實驗時，記錄不同溫度下黃色硫沉澱完全遮住瓶底十字所需的時間如柱狀圖所示。請依圖中數據計算，40°C 時的平均反應速率是 20°C 時的幾倍？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由柱狀圖讀出：20°C 所需時間 t₁ ＝ " + s.t20 + " s，40°C 所需時間 t₂ ＝ " + s.t40 + " s。",
              "遮住十字代表生成相同質量的硫沉澱，故平均反應速率 R ∝ 1 / t。",
              "速率比 R(40°C) / R(20°C) ＝ t₁ / t₂ ＝ " + s.t20 + " ÷ " + s.t40 + " ＝ " + fmtNum(ratio) + " 倍。"
            ],
            conceptBasis: "生成等量沉澱時，反應速率與所需時間成反比（R ∝ 1/t）。",
            formula: "R₄₀ / R₂₀ ＝ " + s.t20 + " / " + s.t40 + " ＝ " + fmtNum(ratio) + " 倍",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u5-gen3",
      templateId: "jhs8-u5-gen3",
      unitId: "jh8-2-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var p0List = [1, 2, 3];
        var kList = [1, 2, 3];
        var p0 = p0List[v % p0List.length];
        var k = kList[Math.floor(v / 3) % kList.length];
        var factor = Math.pow(10, k);
        var pNew = p0 + k;
        var supK = k === 1 ? "¹" : k === 2 ? "²" : "³";
        var built = buildOptions(
          { text: "pH ＝ " + pNew, reason: "正確：強酸稀釋 " + factor + " 倍（10" + supK + " 倍），[H⁺] 降為原來的 1/" + factor + "，pH 增加 " + k + " 單位 ⇒ " + p0 + " ＋ " + k + " ＝ " + pNew + "。" },
          [
            { text: "pH ＝ " + Math.max(0, p0 - k), reason: "錯誤：稀釋使酸性減弱，pH 應上升而非下降。" },
            { text: "pH ＝ " + (p0 * factor), reason: "錯誤：誤將 pH 直接乘以稀釋倍數（pH 為對數標尺，非線性）。" },
            { text: "pH ＝ " + (pNew + 2), reason: "錯誤：對數指數換算偏差 2 單位。" }
          ],
          v
        );
        return {
          id: "jhs8-u5-gen3-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化・強酸稀釋與 pH 對數計算 [超綱延伸]",
          stem: "[超綱延伸] 在 25°C 下，取一杯 pH ＝ " + p0 + " 的強酸鹽酸水溶液，加入純水使其總體積稀釋為原本的 " + factor + " 倍。利用高中公式 pH ＝ −log[H⁺]，稀釋後此溶液的 pH 值將變為多少？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "稀釋前 pH ＝ " + p0 + " ⇒ [H⁺] ＝ 10⁻" + (p0 === 1 ? "¹" : p0 === 2 ? "²" : "³") + " M。",
              "稀釋 " + factor + " 倍（即 10 的 " + k + " 次方倍）後，[H⁺] 變為原來的 1/" + factor + "。",
              "由 pH ＝ −log[H⁺]，pH 上升 " + k + " 單位，變為 " + p0 + " ＋ " + k + " ＝ " + pNew + "。"
            ],
            conceptBasis: "[超綱延伸] 25°C 下強酸稀釋 10ᵏ 倍時，pH 值上升 k 單位（不超過 7）。",
            formula: "pH後 ＝ " + p0 + " ＋ log(" + factor + ") ＝ " + pNew,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch6 (jh8-2-u3) 3 Generators ==================== */
    {
      id: "jhs8-u6-gen1",
      templateId: "jhs8-u6-gen1",
      unitId: "jh8-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var l0A = 10 + (v % 3) * 2;
        var l0B = 12 + (v % 3) * 2;
        var slopeA = 0.2;
        var slopeB = 0.1;
        var ptsA = [];
        var ptsB = [];
        for (var f = 0; f <= 40; f += 10) {
          ptsA.push([f, Math.round((l0A + slopeA * f) * 10) / 10]);
          ptsB.push([f, Math.round((l0B + slopeB * f) * 10) / 10]);
        }
        var tgtF = 50 + (v % 4) * 10;
        var ansLenA = Math.round((l0A + slopeA * tgtF) * 10) / 10;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "甲、乙兩彈簧全長 L 與所掛砝碼重 F 關係圖",
              xLabel: "外力 F (gw)",
              yLabel: "彈簧全長 L (cm)",
              xMin: 0,
              xMax: 40,
              yMin: 0,
              yMax: 26,
              xTicks: [0, 10, 20, 30, 40],
              yTicks: [0, 10, 20, 26],
              series: [
                { name: "彈簧甲", color: "#dc2626", points: ptsA },
                { name: "彈簧乙", color: "#2563eb", points: ptsB }
              ]
            })
          : "";
        var built = buildOptions(
          { text: fmtNum(ansLenA) + " cm", reason: "正確：由圖讀出彈簧甲原長 L₀ ＝ " + l0A + " cm，每加 10 gw 伸長 2 cm；掛 " + tgtF + " gw 伸長 " + fmtNum(slopeA * tgtF) + " cm，全長 ＝ " + l0A + " ＋ " + fmtNum(slopeA * tgtF) + " ＝ " + fmtNum(ansLenA) + " cm。" },
          [
            { text: fmtNum(slopeA * tgtF) + " cm", reason: "錯誤：" + fmtNum(slopeA * tgtF) + " cm 只是「伸長量」，忘記加回彈簧原長 " + l0A + " cm。" },
            { text: fmtNum(l0B + slopeB * tgtF) + " cm", reason: "錯誤：誤讀成「彈簧乙」的數據線。" },
            { text: fmtNum(ansLenA + 4) + " cm", reason: "錯誤：伸長量斜率計算失誤。" }
          ],
          v
        );
        return {
          id: "jhs8-u6-gen1-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・虎克定律彈簧全長折線",
          stem: "如圖為甲、乙兩條彈簧在彈性限度內，懸掛不同重量砝碼時測得的「彈簧全長 L」與「外力 F」折線圖。若將「彈簧甲」改掛一個重 " + tgtF + " gw 的砝碼（仍在彈性限度內），請依圖推算彈簧甲的總長度將變為多少公分？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀取彈簧甲數據：F ＝ 0 時原長 L₀ ＝ " + l0A + " cm；F ＝ 20 gw 時全長 " + (l0A + 4) + " cm（伸長 4 cm，即每 10 gw 伸長 2 cm）。",
              "掛 " + tgtF + " gw 時伸長量 ΔL ＝ " + tgtF + " × 0.2 ＝ " + fmtNum(slopeA * tgtF) + " cm。",
              "彈簧甲全長 ＝ " + l0A + " ＋ " + fmtNum(slopeA * tgtF) + " ＝ " + fmtNum(ansLenA) + " cm。"
            ],
            conceptBasis: "虎克定律為「伸長量」與外力成正比，總長度 ＝ 原長 L₀ ＋ 伸長量。",
            formula: "L ＝ " + l0A + " ＋ 0.2 × " + tgtF + " ＝ " + fmtNum(ansLenA) + " cm",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u6-gen2",
      templateId: "jhs8-u6-gen2",
      unitId: "jh8-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var configs = [
          { vol: 100, dens: 1.2, w: 120 },
          { vol: 100, dens: 1.4, w: 140 },
          { vol: 50, dens: 1.2, w: 60 },
          { vol: 80, dens: 1.5, w: 120 }
        ];
        var cfg = configs[v % configs.length];
        var bAlc = Math.round(cfg.vol * 0.8);
        var bWat = Math.round(cfg.vol * 1.0);
        var bSalt = cfg.w;
        var bHg = cfg.w;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "同一實心物體置於四種液體中所受浮力（gw）",
              yLabel: "所受浮力 B (gw)",
              yMax: Math.ceil(cfg.w * 1.25),
              bars: [
                { label: "酒精(0.8)", value: bAlc, valueText: bAlc + "gw" },
                { label: "純水(1.0)", value: bWat, valueText: bWat + "gw" },
                { label: "濃鹽水(1.6)", value: bSalt, valueText: bSalt + "gw" },
                { label: "水銀(13.6)", value: bHg, valueText: bHg + "gw" }
              ]
            })
          : "";
        var built = buildOptions(
          { text: fmtNum(cfg.dens) + " g/cm³", reason: "正確：由圖見濃鹽水與水銀中浮力持平於 " + cfg.w + " gw，可知此物為浮體 ⇒ 物重 W ＝ " + cfg.w + " g；又在純水 (d＝1.0) 中浮力較小為 " + bWat + " gw（沉體）⇒ 體積 V ＝ " + bWat + " cm³，故密度 D ＝ " + cfg.w + " ÷ " + bWat + " ＝ " + fmtNum(cfg.dens) + " g/cm³。" },
          [
            { text: fmtNum(Math.round((bWat / cfg.w) * 100) / 100) + " g/cm³", reason: "錯誤：將質量與體積分子分母倒置。" },
            { text: "0.8 g/cm³", reason: "錯誤：若密度為 0.8，在純水中應為浮體，不會受較小浮力。" },
            { text: "1.6 g/cm³", reason: "錯誤：1.6 g/cm³ 是濃鹽水密度，非該物體密度。" }
          ],
          v
        );
        return {
          id: "jhs8-u6-gen2-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・多液體浮力柱狀圖反推密度",
          stem: "將同一實心物體依序放入四種不同密度（括號內單位為 g/cm³）的液體中，測得其所受浮力如柱狀圖所示。請依圖判別該物體在各液體中的浮沉狀態，並計算此物體的密度為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "觀察柱狀圖：在濃鹽水與水銀中浮力不再上升而持平於 " + cfg.w + " gw，表示物體浮起，故物體質量 M ＝ W ＝ " + cfg.w + " g。",
              "在純水（d ＝ 1.0 g/cm³）中浮力為 " + bWat + " gw ＜ " + cfg.w + " gw，表示完全沉底，故體積 V ＝ B水 / d水 ＝ " + bWat + " cm³。",
              "計算物體密度：D ＝ M / V ＝ " + cfg.w + " ÷ " + bWat + " ＝ " + fmtNum(cfg.dens) + " g/cm³。"
            ],
            conceptBasis: "浮力隨液體密度達上限持平即等於物重（浮體）；在純水沉底時浮力數值即等於物體體積。",
            formula: "D ＝ M / V ＝ " + cfg.w + " / " + bWat + " ＝ " + fmtNum(cfg.dens) + " g/cm³",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhs8-u6-gen3",
      templateId: "jhs8-u6-gen3",
      unitId: "jh8-2-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var a1List = [2, 4, 5, 8];
        var ratioList = [20, 25, 40, 50];
        var f1List = [15, 20, 25, 30];
        var a1 = a1List[v % a1List.length];
        var ratio = ratioList[Math.floor(v / 4) % ratioList.length];
        var a2 = a1 * ratio;
        var f1 = f1List[v % f1List.length];
        var f2 = f1 * ratio;
        var built = buildOptions(
          { text: f2 + " kgw", reason: "正確：依帕斯卡原理 F₁/A₁ ＝ F₂/A₂ ⇒ F₂ ＝ " + f1 + " × (" + a2 + " / " + a1 + ") ＝ " + f1 + " × " + ratio + " ＝ " + f2 + " kgw。" },
          [
            { text: (f1 * a2) + " kgw", reason: "錯誤：忘記除以小活塞面積 A₁ ＝ " + a1 + " cm²。" },
            { text: Math.round(f2 / 2) + " kgw", reason: "錯誤：面積比例少乘以 2。" },
            { text: (f1 + a2 - a1) + " kgw", reason: "錯誤：誤以為大活塞出力等於小力加上面積差。" }
          ],
          v
        );
        return {
          id: "jhs8-u6-gen3-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化・帕斯卡液壓機力放大計算 [超綱延伸]",
          stem: "[超綱延伸] 某液壓千斤頂的小活塞截面積為 " + a1 + " cm²，大活塞截面積為 " + a2 + " cm²。依據帕斯卡原理（F₁ / A₁ ＝ F₂ / A₂），若在小活塞施加 " + f1 + " kgw 的向下推力，大活塞最多可頂起多少 kgw 的重物？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "密閉靜止液體兩端壓力相等：P ＝ F₁ / A₁ ＝ F₂ / A₂。",
              "代入數據：" + f1 + " / " + a1 + " ＝ F₂ / " + a2 + "。",
              "解得 F₂ ＝ " + f1 + " × (" + a2 + " ÷ " + a1 + ") ＝ " + f2 + " kgw。"
            ],
            conceptBasis: "[超綱延伸] 帕斯卡液壓機輸出推力與活塞截面積成正比。",
            formula: "F₂ ＝ " + f1 + " × (" + a2 + " / " + a1 + ") ＝ " + f2 + " kgw",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    }
  ];

  /* ==================== 36 題原創會考素養靜態題（每單元 6 題） ==================== */
  var staticByUnit = {
    "jh8-1-u1": [
      {
        id: "jhs8-u1-sq1",
        unitId: "jh8-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考實驗・上皿天平歸零操作",
        stem: "小強使用等臂上皿天平測量藥品前，尚未放任何物體就發現指針偏向中央刻度線的「右側」。請問小強在歸零時，應如何調整校準螺絲？",
        options: [
          { label: "A", text: "將右邊校準螺絲向右旋出，或左邊向右旋入" },
          { label: "B", text: "將左邊校準螺絲向左旋出，或右邊向左旋入" },
          { label: "C", text: "直接在左盤放置一個 1 g 砝碼抵銷" },
          { label: "D", text: "無須歸零，直接把待測物放右盤即可" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "上皿天平指針偏右，代表右側較重、左側較輕。",
            "為使天平平衡，須將重心向左移動，故應將校準螺絲向「左」旋動（左螺絲向左旋出，或右螺絲向左旋入）。"
          ],
          conceptBasis: "天平歸零口訣：「指針偏右（右重），螺絲左調；指針偏左（左重），螺絲右調」。",
          formula: "右重 ⇒ 校準螺絲左調",
          optionAnalysis: {
            A: "錯誤：向右旋會使右側更重，偏轉更嚴重。",
            B: "正確：向左旋動校準螺絲可增加左側力矩使指針回正。",
            C: "錯誤：歸零不可靠擺放砝碼取代。",
            D: "錯誤：未歸零會產生系統誤差，且待測物慣例放左盤。"
          }
        }
      },
      {
        id: "jhs8-u1-sq2",
        unitId: "jh8-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・水在 4°C 密度最大特性",
        stem: "寒冬時高緯度地區的湖泊表面會結上一層厚冰，但湖底深處的魚群依然能存活。此現象最主要與水的哪項物理特性有關？",
        options: [
          { label: "A", text: "純水在 0°C 時密度最大，冰塊比水重會沉底" },
          { label: "B", text: "純水在 4°C 時密度最大，冰塊密度小於水而浮於湖面隔絕冷空氣" },
          { label: "C", text: "純水比熱極小，湖水溫度極易隨氣溫驟降" },
          { label: "D", text: "冰塊是熱的良導體，可將太陽熱量快速傳至湖底" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "純水在 4°C 時密度最大（1.0 g/cm³），因此 4°C 的水會沉積在湖底。",
            "當表層水冷卻至 0°C 結冰時，冰的密度約 0.9 g/cm³ 小於水而浮在湖面，且冰是熱的不良導體，能阻隔冷空氣保護湖底 4°C 生態。"
          ],
          conceptBasis: "水在 4°C 密度最大且冰密度小於水，造就寒帶湖泊由表面開始結冰。",
          formula: "D(4°C 水) ＝ 1.0 ＞ D(0°C 冰) ≈ 0.9 g/cm³",
          optionAnalysis: {
            A: "錯誤：純水是 4°C 密度最大，且冰密度小於水會上浮。",
            B: "正確：4°C 水沉底、冰浮湖面隔絕冷空氣。",
            C: "錯誤：純水比熱極大，不易劇烈降溫。",
            D: "錯誤：冰是熱的不良導體。"
          }
        }
      },
      {
        id: "jhs8-u1-sq3",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・重錘排水法測浮體密度",
        stem: "欲測量一塊會浮於水面的木塊（質量 30 g）的密度，實驗室改用「重錘排水法」：將鐵塊單獨沉入裝水的量筒，水面刻度為 55 mL；再用細線將木塊與鐵塊綁在一起共同完全沒入水中，水面上升至 105 mL。則此木塊密度為何？",
        options: [
          { label: "A", text: "0.30 g/cm³" },
          { label: "B", text: "0.55 g/cm³" },
          { label: "C", text: "0.60 g/cm³" },
          { label: "D", text: "1.20 g/cm³" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "兩次刻度皆包含「原水＋鐵塊」，故相減直接得木塊體積：V木 ＝ 105 − 55 ＝ 50 cm³。",
            "計算木塊密度：D木 ＝ M / V ＝ 30 ÷ 50 ＝ 0.60 g/cm³（小於 1.0，符合浮體條件）。"
          ],
          conceptBasis: "重錘法利用前後水位差直接抵銷重錘與原水體積，求得浮體真實體積。",
          formula: "D木 ＝ 30 / (105 − 55) ＝ 0.60 g/cm³",
          optionAnalysis: {
            A: "錯誤：誤直接除以 105 mL 估算。",
            B: "錯誤：誤用 30 ÷ 55 計算。",
            C: "正確：體積 50 cm³，30 ÷ 50 ＝ 0.60 g/cm³。",
            D: "錯誤：浮體密度必小於水（1.0 g/cm³），1.20 不合理。"
          }
        }
      },
      {
        id: "jhs8-u1-sq4",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・食鹽水配製與濃度稀釋",
        stem: "保健室欲配製生理食鹽水，將 200 g、重量百分濃度 15% 的食鹽水稀釋成重量百分濃度 5% 的食鹽水，請問需要加入多少克純水？",
        options: [
          { label: "A", text: "200 g" },
          { label: "B", text: "400 g" },
          { label: "C", text: "600 g" },
          { label: "D", text: "300 g" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "稀釋前後食鹽（溶質）質量守恆：m溶質 ＝ 200 × 15% ＝ 30 g。",
            "設稀釋後總溶液重為 W，則 30 / W ＝ 5% ⇒ W ＝ 30 ÷ 0.05 ＝ 600 g。",
            "需加入純水質量 ＝ 600 − 200 ＝ 400 g。"
          ],
          conceptBasis: "加水稀釋溶質質量不變：M₁·P₁ ＝ M₂·P₂，加水量 ＝ M₂ − M₁。",
          formula: "200 × 15% ＝ (200 ＋ m水) × 5% ⇒ m水 ＝ 400 g",
          optionAnalysis: {
            A: "錯誤：加水 200 g 僅使濃度減半為 7.5%。",
            B: "正確：總重由 200 g 增至 600 g，需加水 400 g。",
            C: "錯誤：600 g 是稀釋後的「溶液總質量」，忘記扣除原本的 200 g。",
            D: "錯誤：比例計算失誤。"
          }
        }
      },
      {
        id: "jhs8-u1-sq5",
        unitId: "jh8-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・ppm 微量濃度換算 [超綱延伸]",
        stem: "[超綱延伸] 台灣飲用水水質標準規定水中「鉛」含量不得超過 0.01 ppm（1 ppm ＝ 1 mg/kg）。若某自來水廠抽取 500 kg 飲用水樣本進行檢測，則此樣本中最多允許含有多少毫克（mg）的鉛？",
        options: [
          { label: "A", text: "0.05 mg" },
          { label: "B", text: "0.5 mg" },
          { label: "C", text: "5.0 mg" },
          { label: "D", text: "50 mg" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "由定義 1 ppm ＝ 1 mg 溶質 / 1 kg 溶液，知 0.01 ppm ＝ 0.01 mg / kg。",
            "500 kg 水樣最大允許鉛含量 ＝ 0.01 mg/kg × 500 kg ＝ 5.0 mg。"
          ],
          conceptBasis: "[超綱延伸] 百萬分點濃度 ppm 在稀水溶液中直接等於 mg/kg（或 mg/L）。",
          formula: "m(Pb) ＝ 0.01 mg/kg × 500 kg ＝ 5.0 mg",
          optionAnalysis: {
            A: "錯誤：小數點位移少了 100 倍。",
            B: "錯誤：小數點位移少了 10 倍。",
            C: "正確：0.01 × 500 ＝ 5.0 mg。",
            D: "錯誤：多乘以 10。"
          }
        }
      },
      {
        id: "jhs8-u1-sq6",
        unitId: "jh8-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・兩濃溶液混合濃度 [超綱延伸]",
        stem: "[超綱延伸] 將 200 mL、濃度 1.0 M 的葡萄糖水溶液，與 300 mL、濃度 2.0 M 的葡萄糖水溶液均勻混合（假設混合後體積具加成性），則混合後溶液的體積莫耳濃度為何？",
        options: [
          { label: "A", text: "1.4 M" },
          { label: "B", text: "1.5 M" },
          { label: "C", text: "1.6 M" },
          { label: "D", text: "1.8 M" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "依溶質總莫耳數守恆：C₁V₁ ＋ C₂V₂ ＝ C混(V₁ ＋ V₂)。",
            "代入數據：(1.0 × 200) ＋ (2.0 × 300) ＝ C混 × (200 ＋ 300)。",
            "800 ＝ 500 · C混 ⇒ C混 ＝ 800 ÷ 500 ＝ 1.6 M。"
          ],
          conceptBasis: "[超綱延伸] 同溶質溶液混合遵守總莫耳數守恆，C混為體積加權平均。",
          formula: "C混 ＝ (1.0×200 ＋ 2.0×300) / 500 ＝ 1.6 M",
          optionAnalysis: {
            A: "錯誤：加權方向顛倒，誤算成 (1.0×300＋2.0×200)/500 ＝ 1.4 M。",
            B: "錯誤：誤直接取算術平均 (1.0＋2.0)/2 ＝ 1.5 M，忽略兩者體積不等。",
            C: "正確：總溶質 0.8 mol 除以總體積 0.5 L 得 1.6 M。",
            D: "錯誤：運算誤差。"
          }
        }
      }
    ],

    "jh8-1-u2": [
      {
        id: "jhs8-u2-sq1",
        unitId: "jh8-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・樂器音調與聲音三要素",
        stem: "音樂課上，老師用相同的力道先後敲擊兩支長短不同的金屬鐵琴片，發現較短的琴片發出較尖銳的高音，較長的琴片發出較低沉的低音。這是因為兩者發出的聲波哪項物理量不同？",
        options: [
          { label: "A", text: "振幅不同，導致響度不同" },
          { label: "B", text: "振動頻率不同，導致音調不同" },
          { label: "C", text: "在空氣中的傳播波速不同" },
          { label: "D", text: "波形不同，導致音色不同" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "短琴片振動較快（頻率較高），發出高音；長琴片振動較慢（頻率較低），發出低音。",
            "聲音高低即「音調」，完全由振動頻率決定；在相同氣溫空氣中兩者聲速完全相同。"
          ],
          conceptBasis: "輕、薄、短、細、緊的發音體振動頻率高，音調高。",
          formula: "音調 ↔ 頻率 f",
          optionAnalysis: {
            A: "錯誤：相同力道敲擊，主要差異在於高低音（音調）而非大小聲（響度）。",
            B: "正確：長短改變振動頻率，進而改變音調高低。",
            C: "錯誤：同一室溫空氣中，高低音傳播速率完全相等。",
            D: "錯誤：同材質鐵琴片音色相近，題幹強調高低音差異。"
          }
        }
      },
      {
        id: "jhs8-u2-sq2",
        unitId: "jh8-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・平面鏡成像與鏡子移動",
        stem: "小芳站在直立的穿衣鏡（平面鏡）前 1.5 公尺處照鏡子。若小芳朝平面鏡方向往前走 0.4 公尺，請問此時小芳與她在鏡中所成的「像」相距多少公尺？",
        options: [
          { label: "A", text: "1.1 公尺" },
          { label: "B", text: "1.9 公尺" },
          { label: "C", text: "2.2 公尺" },
          { label: "D", text: "2.6 公尺" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "往前走 0.4 公尺後，小芳距平面鏡的新物距 ＝ 1.5 − 0.4 ＝ 1.1 公尺。",
            "平面鏡成像遵守「物距 ＝ 像距」，故像距亦為 1.1 公尺。",
            "人與像的總距離 ＝ 1.1 ＋ 1.1 ＝ 2.2 公尺。"
          ],
          conceptBasis: "平面鏡成像物距恆等於像距，人與像的距離為物距的 2 倍。",
          formula: "人像距 ＝ 2 × (1.5 − 0.4) ＝ 2.2 m",
          optionAnalysis: {
            A: "錯誤：1.1 公尺是人到鏡面的距離，非人到像的距離。",
            B: "錯誤：誤以為往前走反而距離變遠。",
            C: "正確：新物距 1.1 公尺，人與像相距 2.2 公尺。",
            D: "錯誤：忘記像也同步靠近鏡面 0.4 公尺，誤算成 3.0 − 0.4 ＝ 2.6。"
          }
        }
      },
      {
        id: "jhs8-u2-sq3",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・凸透鏡半遮擋與燭火成像",
        stem: "理化課進行凸透鏡成像實驗，蠟燭在紙屏上已形成清晰的倒立放大實像。若同學拿一張不透光黑紙將凸透鏡的「下半部」完全遮住，紙屏上的像會發生什麼變化？",
        options: [
          { label: "A", text: "倒立實像的下半部消失，只剩上半部" },
          { label: "B", text: "倒立實像的上半部消失，只剩下半部" },
          { label: "C", text: "像的形狀依然完整不缺，但整體亮度變暗" },
          { label: "D", text: "紙屏上完全無法成像" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "物體上每一個發光點射出的無數條光線會布滿整個凸透鏡，經折射後全數會聚於像點。",
            "遮住透鏡下半部後，來自物體各點的光線仍能穿過上半部透鏡會聚成完整的像，僅進光量減半使像變暗。"
          ],
          conceptBasis: "透鏡成像由整個鏡面共同會聚光線，局部遮擋不影響像的完整性，只降低亮度。",
          formula: "進光面積減半 ⇒ 像完整、亮度減半",
          optionAnalysis: {
            A: "錯誤：不會缺少下半部。",
            B: "錯誤：不會缺少上半部。",
            C: "正確：像依然完整，僅因進光量減少而變暗。",
            D: "錯誤：上半部透鏡仍可正常折射會聚光線成像。"
          }
        }
      },
      {
        id: "jhs8-u2-sq4",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・色光吸收反射與濾光片",
        stem: "在完全黑暗的暗室中，將一朵「紅花、綠葉」的盆栽置於純「藍光」手電筒的照射下，人眼會看到紅花與綠葉分別呈現什麼顏色？",
        options: [
          { label: "A", text: "紅花呈黑色，綠葉呈黑色" },
          { label: "B", text: "紅花呈紫色，綠葉呈青色" },
          { label: "C", text: "紅花呈紅色，綠葉呈黑色" },
          { label: "D", text: "紅花呈黑色，綠葉呈綠色" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "不透明物體的顏色由其「反射的色光」決定：紅花只反射紅光、吸收其餘色光；綠葉只反射綠光、吸收其餘色光。",
            "在純藍光照射下，藍光既不被紅花反射也不被綠葉反射，兩者皆將藍光完全吸收，故看起來均呈「黑色」。"
          ],
          conceptBasis: "不透明物體僅反射自身顏色的色光，無對應色光照射時呈黑色。",
          formula: "藍光照射紅花／綠葉 ⇒ 皆吸收 ⇒ 呈現黑色",
          optionAnalysis: {
            A: "正確：紅花與綠葉皆吸收藍光，無光反射入眼，故皆呈黑色。",
            B: "錯誤：紫色與青色是色光疊加結果，非單色光照射吸收結果。",
            C: "錯誤：沒有紅光來源，紅花無法反射紅光。",
            D: "錯誤：沒有綠光來源，綠葉無法反射綠光。"
          }
        }
      },
      {
        id: "jhs8-u2-sq5",
        unitId: "jh8-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "會考進階・近視眼成因與鏡片焦距 [超綱延伸]",
        stem: "[超綱延伸] 驗光師檢查小明的眼睛，發現他看遠方黑板時，平行光線經水晶體折射後會聚在「視網膜前方」。下列關於小明視力異常類型與配戴眼鏡的敘述何者正確？",
        options: [
          { label: "A", text: "遠視眼，應配戴具正焦距（f ＞ 0）的凸透鏡" },
          { label: "B", text: "近視眼，應配戴具負焦距（f ＜ 0）的凹透鏡" },
          { label: "C", text: "近視眼，應配戴具正焦距（f ＞ 0）的凸透鏡" },
          { label: "D", text: "老花眼，應配戴具負焦距（f ＜ 0）的凹透鏡" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "遠處物體成像在視網膜「前方」，表示眼球前後徑過長或水晶體折光力太強，屬於「近視眼」。",
            "矯正近視須先將光線略微「發散」使像後移至視網膜上，故應配戴凹透鏡（薄透鏡公式中焦距 f ＜ 0）。"
          ],
          conceptBasis: "[超綱延伸] 近視成像在視網膜前，配戴發散凹透鏡（f ＜ 0）矯正。",
          formula: "近視 → 像在視網膜前 → 凹透鏡 (f ＜ 0)",
          optionAnalysis: {
            A: "錯誤：遠視眼成像在視網膜後方。",
            B: "正確：近視眼須配戴凹透鏡（負焦距）發散光線。",
            C: "錯誤：凸透鏡會讓光線更提前會聚，使近視更模糊。",
            D: "錯誤：老花眼看近物模糊，須配戴凸透鏡輔助會聚。"
          }
        }
      },
      {
        id: "jhs8-u2-sq6",
        unitId: "jh8-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・聲波跨介質頻率與波長變化 [超綱延伸]",
        stem: "[超綱延伸] 一艘探測船發射頻率為 34000 Hz 的超聲波，由空氣（聲速 340 m/s）垂直射入海水（聲速 1530 m/s）探測海底地形。請問此超聲波進入海水中後，其頻率與波長分別變為何？",
        options: [
          { label: "A", text: "頻率 34000 Hz；波長 0.045 m（變長為 4.5 倍）" },
          { label: "B", text: "頻率 153000 Hz；波長 0.01 m（維持不變）" },
          { label: "C", text: "頻率 34000 Hz；波長 0.01 m（維持不變）" },
          { label: "D", text: "頻率 7555 Hz；波長 0.045 m" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "波跨介質傳播時，頻率由波源決定恆不變，故進入海水後頻率仍為 34000 Hz。",
            "在空氣中波長 λ₁ ＝ 340 / 34000 ＝ 0.01 m；在海水中波長 λ₂ ＝ 1530 / 34000 ＝ 0.045 m（變長為 1530/340 ＝ 4.5 倍）。"
          ],
          conceptBasis: "[超綱延伸] 跨介質時 f 不變，故 λ₂ / λ₁ ＝ v₂ / v₁。",
          formula: "λ₂ ＝ 1530 / 34000 ＝ 0.045 m",
          optionAnalysis: {
            A: "正確：頻率不變為 34000 Hz，因水中聲速快 4.5 倍故波長變長為 0.045 m。",
            B: "錯誤：跨介質時頻率不會隨波速改變。",
            C: "錯誤：波長會隨波速成正比變長，不會維持 0.01 m。",
            D: "錯誤：頻率維持不變，不會變小。"
          }
        }
      }
    ],

    "jh8-1-u3": [
      {
        id: "jhs8-u3-sq1",
        unitId: "jh8-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・沿海海陸風與比熱差異",
        stem: "夏日晴朗的白天，海邊沙灘通常吹著由海洋吹向陸地的涼爽「海風」。造成此現象最核心的物理原因為何？",
        options: [
          { label: "A", text: "海水比熱小於砂石，白天海水升溫較快" },
          { label: "B", text: "砂石比熱小於海水，白天陸地升溫快、熱空氣上升，海面冷空氣補入" },
          { label: "C", text: "海水密度大於砂石，故水氣直接推擠陸地空氣" },
          { label: "D", text: "白天太陽僅照射陸地而不照射海面" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "砂石比熱約 0.2 cal/g·°C，遠小於海水比熱（約 1.0 cal/g·°C）。",
            "白天受日照吸熱時，陸地砂石升溫較快，上方空氣受熱膨脹上升形成低壓，海面較冷空氣流向陸地形成海風（熱對流）。"
          ],
          conceptBasis: "比熱小的陸地白天升溫快，引發由海吹向陸的對流（海風）。",
          formula: "s砂 ＜ s水 ⇒ 白天 ΔT陸 ＞ ΔT海 ⇒ 吹海風",
          optionAnalysis: {
            A: "錯誤：水的比熱大於砂石，非小於。",
            B: "正確：砂石比熱小升溫快，觸發海面冷空氣流向陸地的熱對流。",
            C: "錯誤：砂石密度大於海水，且成因是比熱與對流。",
            D: "錯誤：太陽同時照射陸地與海面。"
          }
        }
      },
      {
        id: "jhs8-u3-sq2",
        unitId: "jh8-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・三態變化吸放熱辨識",
        stem: "炎炎夏日從冰箱拿出一瓶冰涼的飲料放在桌上，不久瓶身外壁便凝結出許多小水珠；而在手上塗抹酒精時則會感覺一陣冰涼。請問「水珠凝結」與「酒精蒸發」分別屬於吸熱還是放熱過程？",
        options: [
          { label: "A", text: "兩者皆為吸熱" },
          { label: "B", text: "兩者皆為放熱" },
          { label: "C", text: "水珠凝結為放熱，酒精蒸發為吸熱" },
          { label: "D", text: "水珠凝結為吸熱，酒精蒸發為放熱" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "空氣中水蒸氣遇冷瓶壁由「氣態→液態（凝結）」釋出熱量，屬放熱過程。",
            "手上液態酒精由「液態→氣態（蒸發）」從皮膚吸收熱量，屬吸熱過程，故感到冰涼。"
          ],
          conceptBasis: "固→液→氣（熔化、汽化、昇華）必吸熱；氣→液→固（凝結、凝固、凝華）必放熱。",
          formula: "凝結（氣→液）：放熱；蒸發（液→氣）：吸熱",
          optionAnalysis: {
            A: "錯誤：凝結為放熱過程。",
            B: "錯誤：蒸發為吸熱過程。",
            C: "正確：凝結放熱、蒸發吸熱。",
            D: "錯誤：吸放熱判斷完全相反。"
          }
        }
      },
      {
        id: "jhs8-u3-sq3",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・自製溫標線性換算",
        stem: "阿明自製了一支未刻標準溫度的液體溫度計，放入 1 atm 的冰水共存液中液柱高 4 cm，放入沸水中液柱高 24 cm。若將此溫度計放入一杯溫水中，測得液柱高 12 cm，則此溫水的攝氏溫度為何？",
        options: [
          { label: "A", text: "32°C" },
          { label: "B", text: "40°C" },
          { label: "C", text: "50°C" },
          { label: "D", text: "60°C" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "0°C 對應 4 cm，100°C 對應 24 cm，總長差 24 − 4 ＝ 20 cm 對應 100°C（每 1 cm 代表 5°C）。",
            "液柱高 12 cm 時，比 0°C 高出 12 − 4 ＝ 8 cm。",
            "對應攝氏溫度 T ＝ (8 / 20) × 100°C ＝ 40°C。"
          ],
          conceptBasis: "均勻管徑液體溫度計液柱長與溫度成線性比例：(T − 0)/(100 − 0) ＝ (L − L₀)/(L₁₀₀ − L₀)。",
          formula: "T ＝ [(12 − 4) / (24 − 4)] × 100 ＝ 40°C",
          optionAnalysis: {
            A: "錯誤：比例運算失誤。",
            B: "正確：(8/20) × 100 ＝ 40°C。",
            C: "錯誤：忘記扣除 0°C 基準高度 4 cm，誤算成 (12/24)×100 ＝ 50°C。",
            D: "錯誤：誤算成 (12/20)×100 ＝ 60°C。"
          }
        }
      },
      {
        id: "jhs8-u3-sq4",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・不鏽鋼真空保溫瓶防傳熱機制",
        stem: "市售不鏽鋼真空保溫瓶能長時間維持熱水溫度，其構造包含：(甲) 雙層不鏽鋼間抽成真空；(乙) 內壁拋光如鏡面；(丙) 瓶口加裝密合塑膠蓋。請問(甲)與(乙)分別主要阻絕哪種傳熱方式？",
        options: [
          { label: "A", text: "(甲) 阻絕輻射；(乙) 阻絕傳導與對流" },
          { label: "B", text: "(甲) 阻絕傳導與對流；(乙) 阻絕熱輻射" },
          { label: "C", text: "(甲) 僅阻絕對流；(乙) 僅阻絕傳導" },
          { label: "D", text: "(甲) 與 (乙) 皆只能阻絕熱傳導" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "熱傳導與熱對流皆需仰賴物質介質傳遞，因此(甲)雙層真空夾層能有效阻絕「傳導與對流」。",
            "熱輻射不需介質（可在真空中傳播），因此(乙)光滑亮面內壁可將紅外線熱輻射反射回瓶內，有效阻絕「熱輻射」。"
          ],
          conceptBasis: "真空防傳導與對流；亮面鍍銀反射防熱輻射。",
          formula: "真空 → 防傳導＋對流；亮面 → 防輻射",
          optionAnalysis: {
            A: "錯誤：(甲)與(乙)的功能完全顛倒。",
            B: "正確：真空無介質阻絕傳導與對流，亮面反射熱輻射。",
            C: "錯誤：真空同時阻絕傳導與對流，亮面防的是輻射。",
            D: "錯誤：忽略對流與輻射的阻絕設計。"
          }
        }
      },
      {
        id: "jhs8-u3-sq5",
        unitId: "jh8-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・陰離子與陽離子電子數比較 [超綱延伸]",
        stem: "[超綱延伸] 已知氟（₉F）、氖（₁₀Ne）、鈉（₁₁Na）、鎂（₁₂Mg）的原子序分別為 9、10、11、12。下列四種微粒中，哪一組的「核外電子總數完全相同」（互為等電子體）？",
        options: [
          { label: "A", text: "F⁻、Ne、Na⁺、Mg²⁺（皆為 10 個電子）" },
          { label: "B", text: "F、Ne、Na、Mg（皆為 10 個電子）" },
          { label: "C", text: "F⁺、Ne、Na⁻、Mg²⁻（皆為 10 個電子）" },
          { label: "D", text: "F⁻、Na⁺、Mg⁺（皆為 10 個電子）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "計算各微粒電子數：F⁻ ＝ 9 ＋ 1 ＝ 10；Ne ＝ 10；Na⁺ ＝ 11 − 1 ＝ 10；Mg²⁺ ＝ 12 − 2 ＝ 10。",
            "四者核外電子組態皆為 (2, 8)，達到與鈍氣氖相同的安定八隅體結構。"
          ],
          conceptBasis: "[超綱延伸] 主族元素易得失電子以達到鄰近鈍氣的安定八隅體電子數。",
          formula: "e⁻(F⁻) ＝ e⁻(Ne) ＝ e⁻(Na⁺) ＝ e⁻(Mg²⁺) ＝ 10",
          optionAnalysis: {
            A: "正確：四種微粒均含 10 個電子。",
            B: "錯誤：中性原子的電子數分別為 9、10、11、12，互不相同。",
            C: "錯誤：離子電性符號全反（F 易得電子成 F⁻，金屬易失電子成陽離子）。",
            D: "錯誤：Mg⁺ 含 12 − 1 ＝ 11 個電子，與其他兩者不同。"
          }
        }
      },
      {
        id: "jhs8-u3-sq6",
        unitId: "jh8-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・100°C 水蒸氣燙傷與汽化熱 [超綱延伸]",
        stem: "[超綱延伸] 廚房烹飪時，100°C 的水蒸氣噴到皮膚所造成的燙傷，往往比同質量的 100°C 滾水嚴重得多。依熱學相變潛熱觀點，最主要的原因為何？",
        options: [
          { label: "A", text: "100°C 水蒸氣的溫度比 100°C 滾水高很多" },
          { label: "B", text: "水蒸氣凝結成 100°C 液態水時，每克會先額外釋出 540 cal 的巨額潛熱" },
          { label: "C", text: "水蒸氣的比熱比液態水大 10 倍" },
          { label: "D", text: "水蒸氣密度大於液態水，衝擊力較大" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "兩者初始溫度皆為 100°C，但 100°C 水蒸氣接觸皮膚會先「凝結」為 100°C 液態水，此相變過程每克即放出高達 540 cal 的汽化潛熱（約等同 1 g 滾水降至 37°C 放熱 63 cal 的 8.5 倍！）。",
            "隨後再由 100°C 液態水冷卻至體溫，因此總放熱量遠大於同質量滾水。"
          ],
          conceptBasis: "[超綱延伸] 水的汽化熱高達 540 cal/g，凝結時將全數釋放給皮膚造成重度燙傷。",
          formula: "H總放 ＝ m·540 ＋ m·1·(100 − T皮膚)",
          optionAnalysis: {
            A: "錯誤：兩者溫度都是 100°C。",
            B: "正確：水蒸氣凝結釋放 540 cal/g 巨額相變潛熱是主因。",
            C: "錯誤：水蒸氣比熱（約 0.48）反而小於液態水（1.0）。",
            D: "錯誤：水蒸氣密度遠小於液態水。"
          }
        }
      }
    ],

    "jh8-2-u1": [
      {
        id: "jhs8-u4-sq1",
        unitId: "jh8-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考實驗・開放與密閉容器質量守恆",
        stem: "實驗室將鋼絲絨（主要成分為鐵 Fe）置於開放的蒸發皿中點火燃燒，完全反應後將剩餘固體（氧化鐵）放上電子天平秤重，發現質量比原本的鋼絲絨「增加」了。關於此現象的解釋，何者正確？",
        options: [
          { label: "A", text: "金屬燃燒會產生新原子，因此違反質量守恆定律" },
          { label: "B", text: "仍遵守質量守恆，增加的質量等於參與反應的空氣中氧氣質量" },
          { label: "C", text: "氧化鐵吸收了實驗室的水分導致變重" },
          { label: "D", text: "高溫使鐵原子本身質量變大" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "鐵燃燒的反應式為 4Fe ＋ 3O₂ → 2Fe₂O₃。",
            "在開放系統中，空氣中的氧氣（O₂）與鐵化合生成固態氧化鐵，因此秤得固體質量增加，而增加量恰好等於化合進去的氧氣質量，完全遵守質量守恆定律。"
          ],
          conceptBasis: "所有化學反應必遵守質量守恆；開放系統秤重變化係因氣體參與或逸散。",
          formula: "m(Fe) ＋ m(O₂) ＝ m(Fe₂O₃)",
          optionAnalysis: {
            A: "錯誤：化學反應絕不違反質量守恆定律，不會憑空產生新原子。",
            B: "正確：增加的質量即參與化合的氧氣質量。",
            C: "錯誤：主要是與氧氣化合生成氧化鐵，非單純吸水。",
            D: "錯誤：原子本身質量不會因溫度改變。"
          }
        }
      },
      {
        id: "jhs8-u4-sq2",
        unitId: "jh8-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考觀念・金屬燃燒火焰與氧化物酸鹼性",
        stem: "在空氣中以酒精燈點燃金屬「鎂帶」與非金屬「硫粉」，並將燃燒後的氧化物分別溶於水中，滴入石蕊試紙檢驗。關於兩者燃燒現象與水溶液酸鹼性，何者正確？",
        options: [
          { label: "A", text: "鎂帶發出強烈白光，氧化物水溶液呈鹼性（使紅石蕊變藍）" },
          { label: "B", text: "硫粉發出強烈白光，氧化物水溶液呈鹼性" },
          { label: "C", text: "鎂帶發出藍紫色火焰，氧化物水溶液呈酸性" },
          { label: "D", text: "兩者氧化物溶於水皆呈酸性" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "鎂帶燃燒發出刺眼強烈白光，生成白色氧化鎂（MgO），溶於水生成氫氧化鎂 Mg(OH)₂ 呈「鹼性」（紅石蕊變藍）。",
            "硫粉燃燒產生刺激性藍紫色火焰與二氧化硫（SO₂），溶於水生成亞硫酸（H₂SO₃）呈「酸性」（藍石蕊變紅）。"
          ],
          conceptBasis: "金屬氧化物溶於水多呈鹼性，非金屬氧化物溶於水多呈酸性。",
          formula: "MgO ＋ H₂O → Mg(OH)₂ (鹼)　｜　SO₂ ＋ H₂O → H₂SO₃ (酸)",
          optionAnalysis: {
            A: "正確：鎂帶白光且 MgO 水溶液呈鹼性。",
            B: "錯誤：硫粉是藍紫色火焰，且 SO₂ 溶水呈酸性。",
            C: "錯誤：火焰顏色與酸鹼性皆與硫粉混淆。",
            D: "錯誤：金屬氧化物溶水呈鹼性非酸性。"
          }
        }
      },
      {
        id: "jhs8-u4-sq3",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・鎂帶在二氧化碳中繼續燃燒",
        stem: "將點燃的鎂帶迅速伸入裝滿二氧化碳（CO₂）氣體的廣口瓶中，觀察到鎂帶非但沒有熄滅，反而繼續劇烈燃燒，且瓶壁出現黑色斑點與白色粉末。下列關於此反應的敘述何者錯誤？",
        options: [
          { label: "A", text: "黑色斑點為碳粒（C），白色粉末為氧化鎂（MgO）" },
          { label: "B", text: "由此實驗可證明對氧活性大小：Mg ＞ C" },
          { label: "C", text: "二氧化碳（CO₂）在此反應中失去氧，扮演「氧化劑」" },
          { label: "D", text: "若改用燃燒中的銅線伸入 CO₂ 瓶中，也會產生相同的黑色碳粒" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "反應式：2Mg ＋ CO₂ → 2MgO（白）＋ C（黑）。",
            "鎂對氧活性大於碳，能將 CO₂ 中的氧搶走；Mg 得氧氧化作還原劑，CO₂ 失氧還原作氧化劑。",
            "銅對氧活性遠小於碳（C ＞ Cu），無法奪取 CO₂ 的氧，故銅線伸入 CO₂ 瓶中無法反應。"
          ],
          conceptBasis: "對氧活性 Mg ＞ C ＞ Cu，故鎂能還原 CO₂，但銅不能。",
          formula: "2Mg ＋ CO₂ → 2MgO ＋ C",
          optionAnalysis: {
            A: "錯誤（此敘述正確）：白色為 MgO、黑色為 C。",
            B: "錯誤（此敘述正確）：鎂能搶走 CO₂ 的氧，證實 Mg 活性大於 C。",
            C: "錯誤（此敘述正確）：CO₂ 失去氧發生還原，即為氧化劑。",
            D: "正確（此敘述錯誤）：銅對氧活性小於碳，無法還原二氧化碳。"
          }
        }
      },
      {
        id: "jhs8-u4-sq4",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・高爐煉鐵與熔渣功能",
        stem: "工業高爐煉鐵時，除了投入赤鐵礦（Fe₂O₃）與焦煤（C）之外，還會額外加入「灰石（CaCO₃）」。請問加入灰石的主要化學目的為何？",
        options: [
          { label: "A", text: "直接作為還原劑，將氧化鐵還原成純鐵" },
          { label: "B", text: "受熱分解成氧化鈣後，與泥沙（SiO₂）結合為熔渣浮於鐵水上層，去除雜質並防止鐵再氧化" },
          { label: "C", text: "降低高爐溫度，避免液態鐵沸騰汽化" },
          { label: "D", text: "增加生鐵的含碳量，使其變成不鏽鋼" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "灰石（CaCO₃）在高爐高溫下分解為氧化鈣（CaO）與 CO₂。",
            "CaO 與鐵礦中夾雜的泥沙（SiO₂）反應生成矽酸鈣（CaSiO₃，俗稱熔渣），其密度比鐵水小而浮在上層，不僅除去雜質，更能隔絕空氣防止剛煉出的液態鐵再度氧化。"
          ],
          conceptBasis: "高爐煉鐵中：焦煤作還原劑與熱源，灰石除泥沙雜質成熔渣防氧化。",
          formula: "CaCO₃ → CaO ＋ CO₂；CaO ＋ SiO₂ → CaSiO₃（熔渣）",
          optionAnalysis: {
            A: "錯誤：還原劑是焦煤（C）及其產生的一氧化碳（CO）。",
            B: "正確：灰石轉化為 CaO 捕捉泥沙成熔渣浮於上層防氧化。",
            C: "錯誤：高爐需維持高溫熔融狀態。",
            D: "錯誤：高爐煉出的是含碳量高的生鐵，不鏽鋼須另加鉻鎳冶煉。"
          }
        }
      },
      {
        id: "jhs8-u4-sq5",
        unitId: "jh8-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖計算・未知化學式推導與質量守恆 [超綱延伸]",
        stem: "[超綱延伸] 某未知氣態碳氫化合物 X 在足量氧氣中完全燃燒的平衡反應式為：2X ＋ 7O₂ → 4CO₂ ＋ 6H₂O。依據原子不滅原理，請問 X 的分子式與 1 莫耳 X 的質量（分子量）分別為何？",
        options: [
          { label: "A", text: "C₂H₆，分子量 30" },
          { label: "B", text: "C₂H₄，分子量 28" },
          { label: "C", text: "C₃H₈，分子量 44" },
          { label: "D", text: "C₂H₆O，分子量 46" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "統計生成物總原子數：C ＝ 4 個、H ＝ 6×2 ＝ 12 個、O ＝ 4×2 ＋ 6×1 ＝ 14 個。",
            "反應物 7O₂ 已提供 14 個 O 原子，故 2X 中不含氧原子，僅含 4 個 C 與 12 個 H。",
            "除以係數 2 得單一分子 X ＝ C₂H₆（乙烷），分子量 ＝ 12×2 ＋ 1×6 ＝ 30。"
          ],
          conceptBasis: "[超綱延伸] 利用反應前後各元素原子總數守恆反推未知反應物分子式。",
          formula: "2X ＝ C₄H₁₂ ⇒ X ＝ C₂H₆ (Mw ＝ 30)",
          optionAnalysis: {
            A: "正確：C₂H₆ 含 2 碳 6 氫，分子量為 30。",
            B: "錯誤：若為 C₂H₄，2 個分子僅含 8 個 H，無法生成 6H₂O。",
            C: "錯誤：C₃H₈ 燃燒係數為 1, 5, 3, 4。",
            D: "錯誤：兩側氧原子數已由 7O₂ 完全平衡，故 X 不含氧。"
          }
        }
      },
      {
        id: "jhs8-u4-sq6",
        unitId: "jh8-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・氧化數升降判別 [超綱延伸]",
        stem: "[超綱延伸] 在工業製備矽晶圓的關鍵反應 SiO₂ ＋ 2C → Si ＋ 2CO 中（氧氧化數恆為 −2，單質氧化數為 0），關於矽（Si）與碳（C）的氧化數變化與角色，下列何者正確？",
        options: [
          { label: "A", text: "Si 氧化數由 ＋4 降至 0（還原），C 氧化數由 0 升至 ＋2（氧化）" },
          { label: "B", text: "Si 氧化數由 ＋2 降至 0（還原），C 氧化數由 0 升至 ＋4（氧化）" },
          { label: "C", text: "Si 氧化數上升作還原劑，C 氧化數下降作氧化劑" },
          { label: "D", text: "Si 與 C 氧化數皆未改變，非氧化還原反應" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "在 SiO₂ 中，2 個 O 共帶 −4，故 Si 氧化數為 ＋4；反應後變為單質 Si（氧化數 0），氧化數下降發生還原。",
            "單質 C 氧化數為 0；在 CO 中 O 為 −2，故 C 氧化數升為 ＋2，發生氧化作還原劑。"
          ],
          conceptBasis: "[超綱延伸] 化合物中各原子氧化數總和為 0，藉此精準追蹤電子轉移方向。",
          formula: "Si (＋4 → 0，還原)；C (0 → ＋2，氧化)",
          optionAnalysis: {
            A: "正確：Si 由 ＋4 降至 0，C 由 0 升至 ＋2。",
            B: "錯誤：SiO₂ 中 Si 為 ＋4，CO 中 C 為 ＋2。",
            C: "錯誤：氧化與還原角色顛倒。",
            D: "錯誤：單質參與且生成，必為氧化還原反應。"
          }
        }
      }
    ],

    "jh8-2-u2": [
      {
        id: "jhs8-u5-sq1",
        unitId: "jh8-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・電解質與非電解質辨識",
        stem: "實驗室有四杯澄清透明液體：(甲) 蔗糖水溶液；(乙) 食鹽水溶液；(丙) 酒精水溶液；(丁) 稀鹽酸。若以燈泡串聯碳棒電極逐一測試導電性，請問哪幾杯會使燈泡發亮？",
        options: [
          { label: "A", text: "甲、丙" },
          { label: "B", text: "乙、丁" },
          { label: "C", text: "乙、丙、丁" },
          { label: "D", text: "甲、乙、丙、丁全部發亮" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "食鹽（NaCl）為鹽類、鹽酸（HCl）為強酸，兩者溶於水皆會解離出自由移動的離子，屬「電解質」，可導電使燈泡發亮。",
            "蔗糖與酒精溶於水皆以分子狀態存在、不解離出離子，屬「非電解質」，無法導電。"
          ],
          conceptBasis: "酸、鹼、鹽類水溶液為電解質可導電；糖類與醇類為非電解質不導電。",
          formula: "可導電電解質：NaCl(aq)、HCl(aq)",
          optionAnalysis: {
            A: "錯誤：蔗糖與酒精皆為非電解質，不導電。",
            B: "正確：僅食鹽水（乙）與稀鹽酸（丁）能解離導電。",
            C: "錯誤：酒精（丙）雖含 −OH 但不解離，非電解質。",
            D: "錯誤：非所有水溶液都能導電。"
          }
        }
      },
      {
        id: "jhs8-u5-sq2",
        unitId: "jh8-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・濃硫酸稀釋安全操作",
        stem: "稀釋濃硫酸（H₂SO₄）時會釋出大量熱量。為避免液體沸騰濺出造成嚴重灼傷，實驗室規定的正確稀釋步驟為何？",
        options: [
          { label: "A", text: "將大量純水快速倒入濃硫酸中並用力搖晃" },
          { label: "B", text: "將濃硫酸沿著玻璃棒緩慢倒入大量水中，並不斷攪拌散熱" },
          { label: "C", text: "兩者同時對倒並立即蓋上瓶塞密閉" },
          { label: "D", text: "先將純水煮沸後再倒入濃硫酸" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "濃硫酸密度（約 1.84 g/cm³）遠大於水，且稀釋劇烈放熱。",
            "將「酸緩慢倒入水中」可使濃硫酸下沉並藉由大量水（比熱大）均勻吸收熱量；若反過來加水入酸，水浮在表面瞬間沸騰會使強酸四處噴濺。"
          ],
          conceptBasis: "稀釋濃硫酸安全口訣：「酸入水，沿玻棒，慢攪拌」。",
          formula: "濃 H₂SO₄（重）緩慢倒入大量 H₂O（比熱大）",
          optionAnalysis: {
            A: "錯誤：水倒入濃硫酸會導致表面水瞬間沸騰噴濺強酸，極度危險。",
            B: "正確：酸入水沿玻棒緩慢攪拌最安全。",
            C: "錯誤：不可密閉或同時對倒。",
            D: "錯誤：不可使用沸水，以免劇烈噴濺。"
          }
        }
      },
      {
        id: "jhs8-u5-sq3",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・大理石顆粒大小與反應速率",
        stem: "小琳取兩份質量皆為 5 g 的碳酸鈣（甲為塊狀大理石，乙為研細的大理石粉），分別投入過量且濃度體積相同的稀鹽酸中反應。關於兩組反應初期冒泡速率與最終產生二氧化碳總體積的比較，何者正確？",
        options: [
          { label: "A", text: "初期速率：乙 ＞ 甲；CO₂ 總體積：甲 ＝ 乙" },
          { label: "B", text: "初期速率：乙 ＞ 甲；CO₂ 總體積：乙 ＞ 甲" },
          { label: "C", text: "初期速率：甲 ＞ 乙；CO₂ 總體積：甲 ＝ 乙" },
          { label: "D", text: "初期速率：甲 ＝ 乙；CO₂ 總體積：乙 ＞ 甲" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "粉末狀（乙）的接觸表面積遠大於塊狀（甲），與鹽酸有效碰撞頻率高，故初期反應速率乙 ＞ 甲。",
            "兩組投入的碳酸鈣質量相同（皆為 5 g）且鹽酸皆過量，因此最終完全反應生成的 CO₂ 總體積相等（甲 ＝ 乙）。"
          ],
          conceptBasis: "增大固體表面積僅加速反應速率，不改變限量反應物決定的最終產物總量。",
          formula: "CaCO₃ ＋ 2HCl → CaCl₂ ＋ H₂O ＋ CO₂↑",
          optionAnalysis: {
            A: "正確：粉末反應較快，但因 5 g CaCO₃ 相同故最終氣體總量相等。",
            B: "錯誤：磨成粉末不會增加碳酸鈣的質量，總產氣量不變。",
            C: "錯誤：粉末接觸面積大，速率應快於塊狀。",
            D: "錯誤：速率與總量判斷皆誤。"
          }
        }
      },
      {
        id: "jhs8-u5-sq4",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・肥皂去污原理與硬水",
        stem: "關於肥皂（脂肪酸鈉）的製作與去污原理，下列敘述何者正確？",
        options: [
          { label: "A", text: "肥皂分子具有「長鏈親水端」與「離子親油端」" },
          { label: "B", text: "清洗衣物油污時，肥皂分子的親油端會插入油污中，親水端朝外溶於水將油污帶走" },
          { label: "C", text: "肥皂水溶液呈酸性，因此能中和皮膚油脂" },
          { label: "D", text: "肥皂是由有機酸與醇類經酯化反應製得" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "肥皂分子結構為：長碳氫鏈屬「親油端（疏水端）」，帶電羧酸鈉端（−COO⁻Na⁺）屬「親水端」。",
            "去污時親油端包圍並插入油滴，親水端向外與水分子結合，形成微胞乳化懸浮於水中隨水流沖走。"
          ],
          conceptBasis: "肥皂由油脂＋強鹼「皂化」製得（水溶液呈弱鹼性），靠親油端抓油、親水端帶水去污。",
          formula: "親油端（碳鏈）→ 抓油污；親水端（−COO⁻）→ 溶於水",
          optionAnalysis: {
            A: "錯誤：長碳鏈是「親油端」，離子頭端才是「親水端」。",
            B: "正確：親油端插入油污、親水端朝外形成微胞帶走油污。",
            C: "錯誤：肥皂水溶液呈弱鹼性（使石蕊試紙變藍）。",
            D: "錯誤：肥皂是「皂化反應」產物，非酯化反應。"
          }
        }
      },
      {
        id: "jhs8-u5-sq5",
        unitId: "jh8-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・強酸與強鹼混合後剩餘 pH [超綱延伸]",
        stem: "[超綱延伸] 25°C 時，將 50 mL、濃度 0.03 M 的鹽酸（HCl）與 50 mL、濃度 0.01 M 的氫氧化鈉（NaOH）混合均勻。利用 pH ＝ −log[H⁺]，請問混合後溶液的 pH 值為何？",
        options: [
          { label: "A", text: "pH ＝ 2" },
          { label: "B", text: "pH ＝ 3" },
          { label: "C", text: "pH ＝ 7" },
          { label: "D", text: "pH ＝ 12" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "計算 H⁺ 與 OH⁻ 毫莫耳數（mmol）：n(H⁺) ＝ 50 × 0.03 ＝ 1.5 mmol；n(OH⁻) ＝ 50 × 0.01 ＝ 0.5 mmol。",
            "中和後剩餘 H⁺ ＝ 1.5 − 0.5 ＝ 1.0 mmol。",
            "混合總體積 ＝ 50 ＋ 50 ＝ 100 mL，故剩餘 [H⁺] ＝ 1.0 mmol / 100 mL ＝ 0.01 M ＝ 10⁻² M。",
            "代入對數公式：pH ＝ −log(10⁻²) ＝ 2。"
          ],
          conceptBasis: "[超綱延伸] 酸鹼混合先算剩餘 H⁺（或 OH⁻）莫耳數，再除以「混合後總體積」求濃度與 pH。",
          formula: "[H⁺] ＝ (1.5 − 0.5) / 100 ＝ 10⁻² M ⇒ pH ＝ 2",
          optionAnalysis: {
            A: "正確：剩餘 [H⁺] ＝ 0.01 M，對應 pH ＝ 2。",
            B: "錯誤：濃度小數點計算偏差 10 倍。",
            C: "錯誤：H⁺ 多於 OH⁻，未達中性。",
            D: "錯誤：溶液呈酸性而非鹼性。"
          }
        }
      },
      {
        id: "jhs8-u5-sq6",
        unitId: "jh8-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "會考進階・乾餾竹筷產物與聚合物分類 [超綱延伸]",
        stem: "[超綱延伸] 實驗室以鋁箔紙緊密包裹竹筷進行「隔絕空氣加熱（乾餾）」，結果冒出可燃性白煙、滴出焦油與酸性醋酸液體，最後剩下黑色木炭。請問「隔絕空氣」的主要目的，以及塑膠寶特瓶（PET）的聚合物結構分別為何？",
        options: [
          { label: "A", text: "防止竹筷直接燃燒灰化；寶特瓶為鏈狀（熱塑性）聚合物" },
          { label: "B", text: "增加氧氣助燃；寶特瓶為網狀（熱固性）聚合物" },
          { label: "C", text: "防止竹筷直接燃燒灰化；寶特瓶為網狀（熱固性）聚合物" },
          { label: "D", text: "降低加熱溫度；寶特瓶為天然聚合物" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "竹筷乾餾屬於「隔絕空氣的熱分解（化學變化）」，包裹鋁箔是為了隔絕氧氣，避免竹筷直接燃燒變成 CO₂ 與灰燼。",
            "寶特瓶（PET）可回收加熱熔融再重塑，屬於「鏈狀（熱塑性）合成聚合物」。"
          ],
          conceptBasis: "[超綱延伸] 乾餾須隔絕空氣防止燃燒氧化；熱塑性聚合物為鏈狀結構可回收重塑。",
          formula: "乾餾＝隔絕空氣熱分解；PET＝鏈狀熱塑性聚合物",
          optionAnalysis: {
            A: "正確：隔絕氧氣防止直接燃燒，且 PET 屬鏈狀熱塑性聚合物。",
            B: "錯誤：乾餾是隔絕氧氣非助燃，且 PET 非網狀熱固性。",
            C: "錯誤：寶特瓶可加熱軟化回收，屬鏈狀熱塑性。",
            D: "錯誤：PET 為人工合成聚合物，非天然聚合物。"
          }
        }
      }
    ],

    "jh8-2-u3": [
      {
        id: "jhs8-u6-sq1",
        unitId: "jh8-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・固體壓力與受力面積",
        stem: "在鬆軟的雪地行走時，雙腳直接踩踏會深陷雪中，但穿上寬大的「雪鞋」後就能平穩行走不致下陷。此現象與下列哪個物理公式的應用最直接相關？",
        options: [
          { label: "A", text: "P ＝ F / A：體重不變下，增大接觸面積 A 可大幅減小對雪地的壓力 P" },
          { label: "B", text: "P ＝ h · d：穿上雪鞋減小了雪地深度" },
          { label: "C", text: "F ＝ k · Δx：雪鞋增加了腳底的彈性力" },
          { label: "D", text: "B ＝ V · d：雪鞋減輕了人體的總重量" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "人體對雪地的正向作用力 F 等於體重（穿雪鞋幾乎不減輕體重）。",
            "由固體壓力公式 P ＝ F / A，雪鞋大幅增大腳底與雪地的接觸面積 A，使單位面積所受壓力 P 顯著降低，因此不易陷入雪中。"
          ],
          conceptBasis: "相同正向力下，受力面積愈大，壓力愈小（P ∝ 1/A）。",
          formula: "P ＝ F / A（A ↑ ⇒ P ↓）",
          optionAnalysis: {
            A: "正確：增大受力面積以降低壓力。",
            B: "錯誤：P ＝ h·d 適用於靜止液體內部壓力。",
            C: "錯誤：雪鞋原理非彈簧虎克定律。",
            D: "錯誤：雪鞋無法減輕人體重量。"
          }
        }
      },
      {
        id: "jhs8-u6-sq2",
        unitId: "jh8-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考實驗・連通管與水底液壓比較",
        stem: "三個形狀不同（分別為上寬下窄、直筒圓柱、上窄下寬）但底面積完全相同的玻璃杯，全部倒入純水至「水面高度皆為 15 cm」。請問三杯水對各自「杯底」產生的液體壓力大小關係為何？",
        options: [
          { label: "A", text: "上寬下窄杯最大（因裝水最多）" },
          { label: "B", text: "上窄下寬杯最大" },
          { label: "C", text: "三者杯底液體壓力完全相等" },
          { label: "D", text: "直筒圓柱杯最大" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "靜止液體內部壓力公式為 P ＝ h · d，僅取決於「液面下垂直深度 h」與「液體密度 d」。",
            "三杯皆裝純水（d 相同）且水面深度皆為 15 cm（h 相同），故杯底液體壓力皆為 15 gw/cm²，完全相等（與裝水總量或杯形無關）。"
          ],
          conceptBasis: "液壓只看深度與液體密度（P ＝ h·d），與容器形狀及水量無關（水靜力弔詭）。",
          formula: "P₁ ＝ P₂ ＝ P₃ ＝ 15 × 1.0 ＝ 15 gw/cm²",
          optionAnalysis: {
            A: "錯誤：杯壁斜面的分力會分擔多餘水重，杯底液壓仍只看深度 h。",
            B: "錯誤：杯形不影響同一深度的液壓。",
            C: "正確：同液體且同水深 15 cm，三者杯底液壓相等。",
            D: "錯誤：三者液壓相等。"
          }
        }
      },
      {
        id: "jhs8-u6-sq3",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・貨輪由淡水河駛入海港",
        stem: "一艘載滿貨物的貨輪由淡水河（密度 1.00 g/cm³）平穩駛入海水港（密度 1.03 g/cm³）的過程中（忽略油耗重量變化），請問貨輪所受的「浮力大小」與「船身吃水深度（沒入水下體積）」如何變化？",
        options: [
          { label: "A", text: "浮力變大，吃水深度變淺（船身上浮）" },
          { label: "B", text: "浮力不變，吃水深度變淺（船身上浮）" },
          { label: "C", text: "浮力不變，吃水深度變深（船身下沉）" },
          { label: "D", text: "浮力變小，吃水深度不變" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "貨輪始終漂浮於水面（浮體），故所受浮力恆等於船體總重 W，因此「浮力大小不變」。",
            "由 B ＝ V下 · d液 ＝ 定值，當液體密度 d液 由 1.00 增至 1.03 時，沒入體積 V下 必須減小，故船身略微上浮、吃水深度變淺。"
          ],
          conceptBasis: "浮體進入較高密度液體時，浮力恆等於物重（不變），但沒入液面下體積變小。",
          formula: "B ＝ W ＝ V下 · d液（d液 ↑ ⇒ V下 ↓）",
          optionAnalysis: {
            A: "錯誤：浮體浮力恆等於物重，不會因海水密度大而變大。",
            B: "正確：浮力不變，因海水密度較大故吃水變淺。",
            C: "錯誤：密度變大時所需排開體積變小，應變淺非變深。",
            D: "錯誤：浮力不變且吃水會改變。"
          }
        }
      },
      {
        id: "jhs8-u6-sq4",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・托里切利氣壓計管內混入空氣",
        stem: "在海平面（1 標準大氣壓 ＝ 76 cmHg）進行托里切利實驗時，小哲不小心讓少量空氣殘留在長玻璃管頂端，導致管內水銀柱垂直高度僅停在 71 cm 處。請問此時玻璃管頂端密閉空氣的氣壓為何？",
        options: [
          { label: "A", text: "0 cmHg（真空）" },
          { label: "B", text: "5 cmHg" },
          { label: "C", text: "71 cmHg" },
          { label: "D", text: "76 cmHg" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "取槽內水銀液面水平處列壓力平衡：管外大氣壓力 ＝ 管內水銀柱壓力 ＋ 管頂殘留空氣壓力。",
            "代入數據：76 cmHg ＝ 71 cmHg ＋ P空氣 ⇒ P空氣 ＝ 76 − 71 ＝ 5 cmHg。"
          ],
          conceptBasis: "管外大氣壓由「管內水銀柱」與「管頂密閉氣體」共同支撐平衡。",
          formula: "P空氣 ＝ P大氣 − h水銀 ＝ 76 − 71 ＝ 5 cmHg",
          optionAnalysis: {
            A: "錯誤：若管頂為真空，水銀柱應達 76 cm。",
            B: "正確：76 − 71 ＝ 5 cmHg。",
            C: "錯誤：71 cmHg 是水銀柱本身產生的液壓。",
            D: "錯誤：76 cmHg 是外界標準大氣壓。"
          }
        }
      },
      {
        id: "jhs8-u6-sq5",
        unitId: "jh8-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・U 形管雙液體分界面平衡 [超綱延伸]",
        stem: "[超綱延伸] 一兩端開口的 U 形玻璃管內先裝入純水（密度 1.0 g/cm³），再從右側管口緩慢倒入互不相溶的未知油類，靜止平衡後測得「油水最低分界水平面」上方，左側水柱高為 16 cm、右側油柱高為 20 cm。請問此未知油類的密度為何？",
        options: [
          { label: "A", text: "0.80 g/cm³" },
          { label: "B", text: "0.90 g/cm³" },
          { label: "C", text: "1.25 g/cm³" },
          { label: "D", text: "1.60 g/cm³" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "取 U 形管中油水最低分界水平面，該處左右兩側同屬連續靜止液體，故壓力相等：P左 ＝ P右。",
            "列式：h水 · d水 ＝ h油 · d油 ⇒ 16 × 1.0 ＝ 20 × d油。",
            "解得 d油 ＝ 16 ÷ 20 ＝ 0.80 g/cm³。"
          ],
          conceptBasis: "[超綱延伸] U 形管雙液體平衡時，分界面上方液柱高度與密度成反比（h₁d₁ ＝ h₂d₂）。",
          formula: "d油 ＝ (16 × 1.0) / 20 ＝ 0.80 g/cm³",
          optionAnalysis: {
            A: "正確：16 × 1.0 ÷ 20 ＝ 0.80 g/cm³。",
            B: "錯誤：比例計算失誤。",
            C: "錯誤：分子分母倒置算成 20 ÷ 16 ＝ 1.25 g/cm³（若大於 1 油會沉底）。",
            D: "錯誤：小數點位移錯誤。"
          }
        }
      },
      {
        id: "jhs8-u6-sq6",
        unitId: "jh8-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・靜摩擦係數與疊加正向力 [超綱延伸]",
        stem: "[超綱延伸] 一個重 200 gw 的木塊置於水平桌面上，已知木塊與桌面間的靜摩擦係數 μₛ ＝ 0.4（最大靜摩擦力 fₛ,max ＝ μₛ · N）。若在木塊上方再疊放一個重 300 gw 的砝碼，則推動此木塊至少需要施加多少 gw 的水平推力？",
        options: [
          { label: "A", text: "80 gw" },
          { label: "B", text: "120 gw" },
          { label: "C", text: "200 gw" },
          { label: "D", text: "500 gw" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "疊放砝碼後，桌面承受的總正向力 N ＝ 200 ＋ 300 ＝ 500 gw。",
            "代入最大靜摩擦力公式：fₛ,max ＝ μₛ · N ＝ 0.4 × 500 ＝ 200 gw。"
          ],
          conceptBasis: "[超綱延伸] 最大靜摩擦力等於靜摩擦係數乘以總正向力（fₛ,max ＝ μₛN）。",
          formula: "fₛ,max ＝ 0.4 × (200 ＋ 300) ＝ 200 gw",
          optionAnalysis: {
            A: "錯誤：80 gw 僅為未疊砝碼前（200 × 0.4）的最大靜摩擦力。",
            B: "錯誤：120 gw 僅以砝碼重（300 × 0.4）計算，漏算木塊本身重量。",
            C: "正確：總正向力 500 gw × 0.4 ＝ 200 gw。",
            D: "錯誤：500 gw 是總正向力，忘記乘以靜摩擦係數 0.4。"
          }
        }
      }
    ]
  };

  window.JH_SCIENCE_EXTRA_G8 = {
    gradeId: "jh8",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
