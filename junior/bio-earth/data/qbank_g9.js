/* 國中地球科學九年級 5 倍混合題庫（36 題原創會考素養靜態題＋18 組確定性參數產生器，含 12 組動態實驗讀圖題） */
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
    var ansText = String(correctObj.text);
    var used = {};
    used[ansText] = true;
    var cleanedWrongs = [];
    for (var k = 0; k < 3; k++) {
      var w = wrongObjs[k];
      var wText = String(w.text);
      var suffix = 1;
      while (used[wText]) {
        wText = String(w.text) + "（" + suffix + "）";
        suffix++;
      }
      used[wText] = true;
      cleanedWrongs.push({ text: wText, reason: String(w.reason) });
    }
    var slots = new Array(4);
    slots[ansIdx] = { text: ansText, reason: String(correctObj.reason) };
    var wi = 0;
    for (var i = 0; i < 4; i++) {
      if (i === ansIdx) continue;
      slots[i] = cleanedWrongs[wi++];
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
    /* ==================== Ch1 (jh9-1-u1) 3 Generators ==================== */
    {
      id: "jhbe9-u1-gen1",
      templateId: "jhbe9-u1-gen1",
      unitId: "jh9-1-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var hA = 32 + (v % 5) * 2;
        var hB = 24 + (v % 4) * 2;
        var hC = 14 + (v % 3) * 2;
        var hD = 8 + (v % 3);
        var diff = hA - hD;
        var w1 = hA - hB;
        var w2 = hB - hC;
        var w3 = hA + hD;
        if (w1 === diff || w1 <= 0) w1 = diff - 4;
        if (w2 === diff || w2 === w1 || w2 <= 0) w2 = diff + 4;
        if (w3 === diff || w3 === w1 || w3 === w2) w3 = diff + 8;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "同一透水含水層四口觀測井地下水面海拔高度（m）",
              yLabel: "水位海拔 (m)",
              yMax: 45,
              bars: [
                { label: "甲井", value: hA, valueText: hA + "m" },
                { label: "乙井", value: hB, valueText: hB + "m" },
                { label: "丙井", value: hC, valueText: hC + "m" },
                { label: "丁井", value: hD, valueText: hD + "m" }
              ]
            })
          : "";
        var built = buildOptions(
          { text: "由甲井流向丁井，最高與最低水位差 " + diff + " m", reason: "正確：地下水由高水位（甲井 " + hA + " m）流向低水位（丁井 " + hD + " m），水位差 ＝ " + hA + " − " + hD + " ＝ " + diff + " m。" },
          [
            { text: "由丁井流向甲井，最高與最低水位差 " + diff + " m", reason: "錯誤：地下水應由高水位流向低水位，流向相反。" },
            { text: "由甲井流向丁井，最高與最低水位差 " + w1 + " m", reason: "錯誤：誤算成甲井與乙井的局部水位差，而非最高與最低水位差。" },
            { text: "由甲井流向丁井，最高與最低水位差 " + w3 + " m", reason: "錯誤：誤將最高與最低水位高度相加而非相減。" }
          ],
          v
        );
        return {
          id: "jhbe9-u1-gen1-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化讀圖・地下水面高程與流向",
          stem: "如圖為某平原同一連續砂礫含水層中，由西向東排列之甲、乙、丙、丁四口觀測井所測得的地下水面海拔高度。請直接由圖讀取數據，判斷地下水整體流向以及最高與最低水位高度差為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由長條圖讀出四井水位：甲井 " + hA + " m（最高）、乙井 " + hB + " m、丙井 " + hC + " m、丁井 " + hD + " m（最低）。",
              "地下水受重力影響由高水位流向低水位（甲井 → 丁井），水位差 ＝ " + hA + " − " + hD + " ＝ " + diff + " m。"
            ],
            conceptBasis: "透水層中地下水沿地下水面坡度由高處向低處滲流。",
            formula: "Δh ＝ h甲 − h丁 ＝ " + hA + " − " + hD + " ＝ " + diff + " m",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u1-gen2",
      templateId: "jhbe9-u1-gen2",
      unitId: "jh9-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var v0 = 3.2 + (v % 4) * 0.4;
        var drop = 0.6 + (v % 3) * 0.1;
        var pts = [];
        for (var i = 0; i <= 4; i++) {
          var spd = Math.round(Math.max(0.3, v0 - i * drop) * 10) / 10;
          pts.push([i * 20, spd]);
        }
        var vTop = pts[0][1];
        var vEnd = pts[4][1];
        var diff = Math.round((vTop - vEnd) * 10) / 10;
        var w1 = Math.round((pts[0][1] - pts[2][1]) * 10) / 10;
        var w2 = Math.round((vTop + vEnd) * 10) / 10;
        var w3 = Math.round((vEnd) * 10) / 10;
        if (w1 === diff) w1 = Math.round((diff - 0.5) * 10) / 10;
        if (w3 === diff || w3 === w1) w3 = Math.round((diff + 0.5) * 10) / 10;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "某河川由源頭至出海口之平均流速變化折線圖",
              xLabel: "距源頭距離 (km)",
              yLabel: "流速 (m/s)",
              xMin: 0,
              xMax: 80,
              yMin: 0,
              yMax: 5,
              xTicks: [0, 20, 40, 60, 80],
              yTicks: [0, 2.5, 5],
              series: [
                { name: "河川平均流速", color: "#0284c7", points: pts }
              ]
            })
          : "";
        var built = buildOptions(
          { text: "流速減少 " + fmtNum(diff) + " m/s，80 km 出海口處最易形成三角洲沉積", reason: "正確：源頭（0 km）流速 " + fmtNum(vTop) + " m/s、出海口（80 km）流速 " + fmtNum(vEnd) + " m/s，減少 " + fmtNum(diff) + " m/s，流速最慢處沉積最強易成三角洲。" },
          [
            { text: "流速減少 " + fmtNum(diff) + " m/s，80 km 出海口處下切侵蝕最強形成 V 型谷", reason: "錯誤：V 型谷形成於流速最快的上游（0 km 附近），非流速最慢的出海口。" },
            { text: "流速減少 " + fmtNum(w1) + " m/s，80 km 出海口處最易形成三角洲沉積", reason: "錯誤：僅計算至中游（40 km）的流速差，未讀到 80 km 出海口。" },
            { text: "流速減少 " + fmtNum(w2) + " m/s，80 km 出海口處最易形成三角洲沉積", reason: "錯誤：誤將源頭與出海口流速相加而非相減。" }
          ],
          v
        );
        return {
          id: "jhbe9-u1-gen2-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・河川上中下游流速與地貌",
          stem: "如圖為某河川自上游源頭（0 km）至出海口（80 km）的平均流速變化折線圖。請由圖讀出數據，計算源頭至出海口流速共減少多少 m/s，並判斷 80 km 處最容易發育哪種地形？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀取：距離 0 km 處流速 ＝ " + fmtNum(vTop) + " m/s，距離 80 km 處流速 ＝ " + fmtNum(vEnd) + " m/s。",
              "流速減少量 ＝ " + fmtNum(vTop) + " − " + fmtNum(vEnd) + " ＝ " + fmtNum(diff) + " m/s；出海口流速最緩，泥沙大量堆積形成三角洲。"
            ],
            conceptBasis: "河川上游流速快以侵蝕為主（V 型谷），下游出海口流速慢以沉積為主（三角洲）。",
            formula: "Δv ＝ " + fmtNum(vTop) + " − " + fmtNum(vEnd) + " ＝ " + fmtNum(diff) + " m/s",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u1-gen3",
      templateId: "jhbe9-u1-gen3",
      unitId: "jh9-1-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var kList = [4, 5, 6, 8, 10];
        var aList = [50, 80, 100, 120];
        var dhList = [2, 3, 4, 6];
        var kVal = kList[v % kList.length];
        var aVal = aList[Math.floor(v / 5) % aList.length];
        var dh = dhList[v % dhList.length];
        var L = 200;
        var qAns = Math.round(kVal * aVal * (dh / L) * 100) / 100;
        var w1 = Math.round(qAns * 2 * 100) / 100;
        var w2 = Math.round(qAns * 0.5 * 100) / 100;
        var w3 = Math.round(kVal * dh * 100) / 100;
        if (w3 === qAns || w3 === w1 || w3 === w2) w3 = Math.round((qAns + 6) * 100) / 100;
        var built = buildOptions(
          { text: fmtNum(qAns) + " m³/日", reason: "正確：Q ＝ K · A · (Δh / L) ＝ " + kVal + " × " + aVal + " × (" + dh + " / " + L + ") ＝ " + fmtNum(qAns) + " m³/日。" },
          [
            { text: fmtNum(w1) + " m³/日", reason: "錯誤：水力坡度分母誤算為 100 m，導致滲流量算成兩倍。" },
            { text: fmtNum(w2) + " m³/日", reason: "錯誤：比例或截面積代入少算一半。" },
            { text: fmtNum(w3) + " m³/日", reason: "錯誤：漏乘截面積 A 或未除以井距 L。" }
          ],
          v
        );
        return {
          id: "jhbe9-u1-gen3-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "高中先修參數化・達西定律滲流量 [超綱延伸]",
          stem: "[超綱延伸] 某砂礫含水層透水係數 K ＝ " + kVal + " m/日、過水截面積 A ＝ " + aVal + " m²。相距 L ＝ " + L + " m 的兩口觀測井測得水位差 Δh ＝ " + dh + " m，依達西定律 Q ＝ K · A · (Δh / L)，每日地下水滲流量 Q 為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "計算水力坡度：Δh / L ＝ " + dh + " / " + L + " ＝ " + fmtNum(dh / L) + "。",
              "代入達西定律：Q ＝ " + kVal + " × " + aVal + " × " + fmtNum(dh / L) + " ＝ " + fmtNum(qAns) + " m³/日。"
            ],
            conceptBasis: "[超綱延伸] 達西定律描述飽和含水層地下水滲流量與透水係數、截面積及水力坡度成正比。",
            formula: "Q ＝ " + kVal + " × " + aVal + " × (" + dh + " / " + L + ") ＝ " + fmtNum(qAns) + " m³/日",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch2 (jh9-1-u2) 3 Generators ==================== */
    {
      id: "jhbe9-u2-gen1",
      templateId: "jhbe9-u2-gen1",
      unitId: "jh9-1-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var sets = [
          [2, 4, 6, 8],
          [1, 3, 5, 7],
          [2, 3, 6, 9],
          [1, 4, 7, 8],
          [3, 5, 7, 9]
        ];
        var s = sets[v % sets.length];
        var cnt = 0;
        for (var i = 0; i < 4; i++) {
          if (s[i] > 5.5) cnt++;
        }
        var diff = s[3] - s[0];
        var w1 = diff - 1;
        var w2 = diff + 1;
        var w3 = s[2] - s[1];
        if (w3 === diff || w3 === w1 || w3 === w2) w3 = diff + 2;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "甲、乙、丙、丁四種礦物之莫氏硬度測定值",
              yLabel: "莫氏硬度",
              yMax: 10,
              bars: [
                { label: "礦物甲", value: s[0], valueText: String(s[0]) },
                { label: "礦物乙", value: s[1], valueText: String(s[1]) },
                { label: "礦物丙", value: s[2], valueText: String(s[2]) },
                { label: "礦物丁", value: s[3], valueText: String(s[3]) }
              ]
            })
          : "";
        var built = buildOptions(
          { text: "共有 " + cnt + " 種可刮傷玻璃，且丁與甲的硬度差為 " + diff, reason: "正確：硬度大於玻璃（5.5）者有 " + cnt + " 種，且丁（" + s[3] + "）減甲（" + s[0] + "）＝ " + diff + "。" },
          [
            { text: "共有 " + (4 - cnt) + " 種可刮傷玻璃，且丁與甲的硬度差為 " + diff, reason: "錯誤：誤把「無法刮傷玻璃」的礦物數量當成可刮傷玻璃的數量。" },
            { text: "共有 " + cnt + " 種可刮傷玻璃，且丁與甲的硬度差為 " + w1, reason: "錯誤：硬度差相減計算少 1。" },
            { text: "共有 " + cnt + " 種可刮傷玻璃，且丁與甲的硬度差為 " + w2, reason: "錯誤：硬度差相減計算多 1。" }
          ],
          v
        );
        return {
          id: "jhbe9-u2-gen1-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化讀圖・莫氏硬度長條圖判讀",
          stem: "如圖為實驗室測得甲、乙、丙、丁四種礦物的莫氏硬度長條圖。已知普通玻璃片的莫氏硬度為 5.5，請直接由圖判讀：這四種礦物中有幾種能「在玻璃上留下刮痕」，以及最硬（丁）與最軟（甲）的硬度差為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由圖讀取四種礦物硬度：甲 ＝ " + s[0] + "、乙 ＝ " + s[1] + "、丙 ＝ " + s[2] + "、丁 ＝ " + s[3] + "。",
              "莫氏硬度大於 5.5 者才能刮傷玻璃，共 " + cnt + " 種；最大與最小硬度差 ＝ " + s[3] + " − " + s[0] + " ＝ " + diff + "。"
            ],
            conceptBasis: "莫氏硬度較大者可刻劃硬度較小者（玻璃約 5.5）。",
            formula: "硬度差 ＝ " + s[3] + " − " + s[0] + " ＝ " + diff,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u2-gen2",
      templateId: "jhbe9-u2-gen2",
      unitId: "jh9-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var cases = [
          {
            desc: "水平沉積岩層由下而上為甲、乙、丙；火成岩脈丁切穿甲與乙，但未切穿丙；斷層戊切穿甲、乙、丙與丁。",
            ans: "甲 → 乙 → 丁岩脈 → 丙 → 戊斷層",
            w1: "甲 → 乙 → 丙 → 丁岩脈 → 戊斷層",
            w2: "戊斷層 → 甲 → 乙 → 丙 → 丁岩脈",
            w3: "丁岩脈 → 甲 → 乙 → 戊斷層 → 丙",
            rAns: "正確：甲乙先沉積，丁切穿甲乙未切穿丙代表丁早於丙，最後戊切穿全部最晚發生。",
            r1: "錯誤：若丙先於丁，丁岩脈就應切穿丙或丙不該覆蓋在丁之上。",
            r2: "錯誤：斷層切穿所有地層與岩脈，必定是最晚發生的事件。",
            r3: "錯誤：丁岩脈切穿甲乙，不可能比甲乙更早形成。"
          },
          {
            desc: "水平沉積岩層由下而上為甲、乙、丙；斷層丁切穿甲與乙，但被乙頂部的波浪侵蝕面截斷；最上方覆蓋水平丙層；火成岩脈戊從底部一路貫穿甲、乙、侵蝕面與丙。",
            ans: "甲 → 乙 → 丁斷層 → 侵蝕面 → 丙 → 戊岩脈",
            w1: "甲 → 乙 → 丙 → 丁斷層 → 侵蝕面 → 戊岩脈",
            w2: "甲 → 乙 → 戊岩脈 → 丁斷層 → 侵蝕面 → 丙",
            w3: "侵蝕面 → 甲 → 乙 → 丙 → 丁斷層 → 戊岩脈",
            rAns: "正確：甲乙沉積後丁斷層錯動，再經侵蝕削平、沉積丙層，最後戊岩脈完整切穿最晚。",
            r1: "錯誤：丁斷層未切穿丙層，代表丁發生在丙沉積之前。",
            r2: "錯誤：戊岩脈完整貫穿丙層，必定晚於丙層沉積。",
            r3: "錯誤：侵蝕面截斷乙層頂部，不可能早於甲乙沉積。"
          },
          {
            desc: "由下而上為傾斜的甲（含三葉蟲）、乙（含菊石）兩層，其上方經波浪侵蝕面後覆蓋水平的丙層（含哺乳類化石），且岩脈丁僅切穿甲與乙。",
            ans: "甲 → 乙 → 丁岩脈 → 侵蝕面 → 丙",
            w1: "丙 → 侵蝕面 → 丁岩脈 → 乙 → 甲",
            w2: "甲 → 乙 → 丙 → 侵蝕面 → 丁岩脈",
            w3: "丁岩脈 → 甲 → 乙 → 丙 → 侵蝕面",
            rAns: "正確：古生代甲早於中生代乙，丁切穿甲乙後遭侵蝕，最後沉積新生代丙。",
            r1: "錯誤：將地質年代由新到老完全顛倒。",
            r2: "錯誤：丁岩脈未切穿丙層，不可能比丙層晚。",
            r3: "錯誤：丁岩脈不可能早於被它切穿的甲乙岩層。"
          }
        ];
        var c = cases[v % cases.length];
        var built = buildOptions(
          { text: c.ans, reason: c.rAns },
          [
            { text: c.w1, reason: c.r1 },
            { text: c.w2, reason: c.r2 },
            { text: c.w3, reason: c.r3 }
          ],
          v
        );
        return {
          id: "jhbe9-u2-gen2-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化・地質剖面疊置與截切定律",
          stem: "某處地質剖面紀錄如下：" + c.desc + " 請依疊置定律與截切定律，排出此地質事件由「最早發生到最晚發生」的正確順序？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "依疊置定律，未倒轉沉積岩由下往上愈來愈年輕。",
              "依截切定律，切穿他人者較晚發生，被侵蝕面截斷者早於侵蝕面與上覆新岩層。"
            ],
            conceptBasis: "疊置定律、截切定律與不整合侵蝕面的綜合時間排序。",
            formula: "正確順序（老 → 新）：" + c.ans,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u2-gen3",
      templateId: "jhbe9-u2-gen3",
      unitId: "jh9-1-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var tHalfList = [2, 3, 4, 5, 6];
        var T = tHalfList[v % tHalfList.length];
        var pts = [
          [0, 100],
          [T, 50],
          [2 * T, 25],
          [3 * T, 12.5]
        ];
        var askIdx = (v % 2 === 0) ? 2 : 3;
        var targetPct = askIdx === 2 ? "25%" : "12.5%";
        var ratioStr = askIdx === 2 ? "1：3" : "1：7";
        var ansAge = askIdx * T;
        var w1 = T;
        var w2 = (askIdx === 2 ? 3 : 2) * T;
        var w3 = (askIdx + 1) * T;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "某放射性母元素剩餘比例（%）隨地質時間（億年）衰變曲線",
              xLabel: "經過時間 (億年)",
              yLabel: "母元素剩餘 (%)",
              xMin: 0,
              xMax: 3 * T,
              yMin: 0,
              yMax: 100,
              xTicks: [0, T, 2 * T, 3 * T],
              yTicks: [0, 25, 50, 100],
              series: [
                { name: "放射性母元素 (%)", color: "#dc2626", points: pts }
              ]
            })
          : "";
        var built = buildOptions(
          { text: ansAge + " 億年", reason: "正確：母：子 ＝ " + ratioStr + " 代表母元素剩餘 " + targetPct + "，直接由衰變折線圖讀出對應時間為 " + ansAge + " 億年（即 " + askIdx + " 個半衰期）。" },
          [
            { text: w1 + " 億年", reason: "錯誤：" + w1 + " 億年僅為 1 個半衰期（母元素剩 50%，母：子 ＝ 1：1）。" },
            { text: w2 + " 億年", reason: "錯誤：半衰期個數讀錯（對應另一剩餘比例）。" },
            { text: w3 + " 億年", reason: "錯誤：誤多算了一個半衰期。" }
          ],
          v
        );
        return {
          id: "jhbe9-u2-gen3-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "高中先修參數化讀圖・同位素半衰期衰變曲線 [超綱延伸]",
          stem: "[超綱延伸] 如圖為某火成岩中放射性母元素剩餘百分比隨時間衰變的實驗折線圖。若地質學家在該岩脈測得現存「母元素與穩定子元素的原子個數比為 " + ratioStr + "」（假設初始完全無子元素），請直接由圖讀出此岩脈的絕對年齡為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "母：子 ＝ " + ratioStr + "，故母元素剩餘比例為 " + targetPct + "（經過 " + askIdx + " 個半衰期）。",
              "由折線圖讀出母元素降至 50% 之半衰期 T ＝ " + T + " 億年，降至 " + targetPct + " 對應時間 ＝ " + askIdx + " × " + T + " ＝ " + ansAge + " 億年。"
            ],
            conceptBasis: "[超綱延伸] 母元素剩餘比例 (1/2)ⁿ 對應經過 n 個半衰期，可由衰變曲線直接判讀絕對年齡。",
            formula: "t ＝ " + askIdx + " × " + T + " ＝ " + ansAge + " 億年",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch3 (jh9-1-u3) 3 Generators ==================== */
    {
      id: "jhbe9-u3-gen1",
      templateId: "jhbe9-u3-gen1",
      unitId: "jh9-1-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var mag = (5.8 + (v % 5) * 0.3).toFixed(1);
        var dA = 15 + (v % 3) * 5;
        var dB = 45 + (v % 4) * 5;
        var dC = 95 + (v % 3) * 10;
        var dD = 155 + (v % 4) * 10;
        var diff = dD - dA;
        var w1 = dC - dA;
        var w2 = dD + dA;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "同一次規模 " + mag + " 地震四個測站與震央之距離（km）",
              yLabel: "震央距 (km)",
              yMax: 200,
              bars: [
                { label: "甲站", value: dA, valueText: dA + "km" },
                { label: "乙站", value: dB, valueText: dB + "km" },
                { label: "丙站", value: dC, valueText: dC + "km" },
                { label: "丁站", value: dD, valueText: dD + "km" }
              ]
            })
          : "";
        var built = buildOptions(
          { text: "四站規模皆為 " + mag + "，甲站最接近震央且與丁站相距 " + diff + " km", reason: "正確：同一次地震全區規模皆為 " + mag + "；由圖讀出甲站最近（" + dA + " km）、丁站最遠（" + dD + " km），兩站震央距相差 " + diff + " km。" },
          [
            { text: "甲站規模大於丁站規模，且兩站震央距相差 " + diff + " km", reason: "錯誤：同一次地震各地的「規模」完全相同，隨距離變小的是「震度」。" },
            { text: "四站規模皆為 " + mag + "，甲站最接近震央且與丁站相距 " + w1 + " km", reason: "錯誤：誤讀成丙站與甲站的距離差。" },
            { text: "四站規模皆為 " + mag + "，丁站搖晃震度必定遠大於甲站", reason: "錯誤：在相同地質條件下，通常距離震央最近的甲站震度較大。" }
          ],
          v
        );
        return {
          id: "jhbe9-u3-gen1-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化讀圖・地震規模與震央距比較",
          stem: "如圖為某次芮氏規模 " + mag + " 地震發生後，甲、乙、丙、丁四個測站與震央的距離長條圖（假設四站地質條件相同）。請由圖判讀四站記錄到的地震規模與震央距關係，下列何者正確？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "同一次地震只對應單一地震規模（" + mag + "），不會因測站距離不同而改變。",
              "由圖讀出最近測站為甲站（" + dA + " km）、最遠測站為丁站（" + dD + " km），距離差 ＝ " + dD + " − " + dA + " ＝ " + diff + " km。"
            ],
            conceptBasis: "一次地震只有一個規模數值；震度則隨震央距增大而大致遞減。",
            formula: "Δd ＝ " + dD + " − " + dA + " ＝ " + diff + " km",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u3-gen2",
      templateId: "jhbe9-u3-gen2",
      unitId: "jh9-1-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var distList = [60, 90, 120, 150];
        var dTarget = distList[v % distList.length];
        var vp = 6;
        var vs = 3;
        var ptsP = [];
        var ptsS = [];
        for (var d = 0; d <= 180; d += 30) {
          ptsP.push([d, Math.round((d / vp) * 10) / 10]);
          ptsS.push([d, Math.round((d / vs) * 10) / 10]);
        }
        var tP = dTarget / vp;
        var tS = dTarget / vs;
        var dt = tS - tP;
        var w1 = tS;
        var w2 = tP + tS;
        var w3 = dt + 10;
        if (w1 === dt) w1 = dt + 5;
        if (w3 === w1 || w3 === w2) w3 = dt + 15;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "某地震測區 P 波與 S 波到達時間−震央距走時折線圖",
              xLabel: "震央距 d (km)",
              yLabel: "到達時間 t (s)",
              xMin: 0,
              xMax: 180,
              yMin: 0,
              yMax: 60,
              xTicks: [0, 60, 120, 180],
              yTicks: [0, 20, 40, 60],
              series: [
                { name: "S 波（較慢）", color: "#dc2626", points: ptsS },
                { name: "P 波（較快）", color: "#2563eb", points: ptsP }
              ]
            })
          : "";
        var built = buildOptions(
          { text: fmtNum(dt) + " 秒", reason: "正確：由圖讀出震央距 " + dTarget + " km 處，S 波到達時間為 " + fmtNum(tS) + " 秒、P 波為 " + fmtNum(tP) + " 秒，時距差 Δt ＝ " + fmtNum(tS) + " − " + fmtNum(tP) + " ＝ " + fmtNum(dt) + " 秒。" },
          [
            { text: fmtNum(w1) + " 秒", reason: "錯誤：直接讀出 S 波到達時間 " + fmtNum(w1) + " 秒，忘記減去 P 波到達時間。" },
            { text: fmtNum(w2) + " 秒", reason: "錯誤：誤將 P 波與 S 波到達時間相加而非相減。" },
            { text: fmtNum(w3) + " 秒", reason: "錯誤：縱軸刻度判讀或減法計算失誤。" }
          ],
          v
        );
        return {
          id: "jhbe9-u3-gen2-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・P 波與 S 波走時曲線求時距差",
          stem: "如圖為某次淺源地震的 P 波與 S 波走時折線圖。若某測站距離震央恰好為 " + dTarget + " km，請直接由圖讀取兩條折線數據，計算該測站收到 P 波與 S 波的到達時間差（Δt）為多少秒？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "在橫軸震央距 " + dTarget + " km 處向上對應：P 波到達時間 ＝ " + fmtNum(tP) + " s，S 波到達時間 ＝ " + fmtNum(tS) + " s。",
              "兩者到達時間差 Δt ＝ " + fmtNum(tS) + " − " + fmtNum(tP) + " ＝ " + fmtNum(dt) + " s。"
            ],
            conceptBasis: "P 波波速大於 S 波，兩波走時曲線在相同震央距處的縱座標差即為時距差 Δt。",
            formula: "Δt ＝ tₛ − tₚ ＝ " + fmtNum(tS) + " − " + fmtNum(tP) + " ＝ " + fmtNum(dt) + " s",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u3-gen3",
      templateId: "jhbe9-u3-gen3",
      unitId: "jh9-1-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var cases = [
          { m1: "6.5", m2: "5.5", dm: "1.0", ans: "32 倍", w1: "10 倍", w2: "64 倍", w3: "1000 倍", rAns: "正確：規模相差 1.0，釋放總能量相差約 32 倍。", r1: "錯誤：10 倍是規模差 1.0 時的地震波最大振幅比，非能量比。", r2: "錯誤：64 倍為計算失誤。", r3: "錯誤：1000 倍是規模相差 2.0 的能量倍數。" },
          { m1: "7.4", m2: "5.4", dm: "2.0", ans: "1000 倍", w1: "64 倍", w2: "100 倍", w3: "32 倍", rAns: "正確：規模相差 2.0，能量相差約 32 × 32 ≈ 1000 倍。", r1: "錯誤：誤把 32 乘以 2 得 64，應取平方。", r2: "錯誤：100 倍是規模差 2.0 時的最大振幅比（10²），非能量比。", r3: "錯誤：32 倍僅為規模相差 1.0 的能量比。" },
          { m1: "6.8", m2: "6.6", dm: "0.2", ans: "2 倍", w1: "6.4 倍", w2: "10 倍", w3: "32 倍", rAns: "正確：芮氏規模每相差 0.2，釋放能量約相差 2 倍（2⁵ ＝ 32）。", r1: "錯誤：誤將 32 × 0.2 ＝ 6.4 當線性比例計算。", r2: "錯誤：10 倍為規模差 1.0 的振幅比。", r3: "錯誤：32 倍是規模差 1.0 的能量比。" },
          { m1: "7.0", m2: "6.0", dm: "1.0", ans: "32 倍", w1: "10 倍", w2: "100 倍", w3: "1000 倍", rAns: "正確：規模差 1.0，釋放能量約相差 32 倍。", r1: "錯誤：10 倍是最大振幅比而非能量比。", r2: "錯誤：100 倍是規模差 2.0 的振幅比。", r3: "錯誤：1000 倍是規模差 2.0 的能量比。" }
        ];
        var c = cases[v % cases.length];
        var built = buildOptions(
          { text: c.ans, reason: c.rAns },
          [
            { text: c.w1, reason: c.r1 },
            { text: c.w2, reason: c.r2 },
            { text: c.w3, reason: c.r3 }
          ],
          v
        );
        return {
          id: "jhbe9-u3-gen3-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "高中先修參數化・芮氏規模能量倍數 [超綱延伸]",
          stem: "[超綱延伸] 已知地震芮氏規模每增加 1.0，釋放總能量約增加為 32 倍（每增加 0.2 約增加為 2 倍）。比較甲地震（規模 " + c.m1 + "）與乙地震（規模 " + c.m2 + "），甲地震釋放的總能量約為乙地震的幾倍？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "計算兩次地震規模差：ΔM ＝ " + c.m1 + " − " + c.m2 + " ＝ " + c.dm + "。",
              "依對數能量換算規則，ΔM ＝ " + c.dm + " 對應的能量倍數約為 " + c.ans + "。"
            ],
            conceptBasis: "[超綱延伸] 芮氏規模採對數定義：ΔM ＝ 0.2（×2）、ΔM ＝ 1.0（×32）、ΔM ＝ 2.0（×1000）。",
            formula: "ΔM ＝ " + c.dm + " ⇒ 能量比 ≈ " + c.ans,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch4 (jh9-2-u1) 3 Generators ==================== */
    {
      id: "jhbe9-u4-gen1",
      templateId: "jhbe9-u4-gen1",
      unitId: "jh9-2-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var satCurve = [
          [10, 10],
          [20, 20],
          [30, 30],
          [40, 50]
        ];
        var cases = [
          { temp: 20, sat: 20, act: 12, rh: 60 },
          { temp: 20, sat: 20, act: 16, rh: 80 },
          { temp: 30, sat: 30, act: 15, rh: 50 },
          { temp: 30, sat: 30, act: 24, rh: 80 },
          { temp: 40, sat: 50, act: 20, rh: 40 },
          { temp: 40, sat: 50, act: 35, rh: 70 }
        ];
        var c = cases[v % cases.length];
        var w1 = 100 - c.rh;
        var w2 = Math.round((c.act / 100) * 100);
        var w3 = c.rh + 15;
        if (w1 === c.rh) w1 = c.rh - 20;
        if (w2 === c.rh || w2 === w1) w2 = c.rh - 15;
        if (w3 >= 100 || w3 === w1 || w3 === w2) w3 = c.rh - 10;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "空氣飽和含水量隨氣溫變化實驗折線圖",
              xLabel: "氣溫 (°C)",
              yLabel: "飽和含水量 (g/m³)",
              xMin: 10,
              xMax: 40,
              yMin: 0,
              yMax: 50,
              xTicks: [10, 20, 30, 40],
              yTicks: [0, 10, 20, 30, 50],
              series: [
                { name: "飽和含水量", color: "#dc2626", points: satCurve }
              ]
            })
          : "";
        var built = buildOptions(
          { text: c.rh + "%", reason: "正確：由圖讀出 " + c.temp + "°C 之飽和含水量為 " + c.sat + " g/m³，故相對濕度 ＝ (" + c.act + " / " + c.sat + ") × 100% ＝ " + c.rh + "%。" },
          [
            { text: w1 + "%", reason: "錯誤：算成未飽和缺口比例或分子分母誤算。" },
            { text: w2 + "%", reason: "錯誤：誤直接把實際含水量數值當作相對濕度百分比。" },
            { text: w3 + "%", reason: "錯誤：飽和含水量查表刻度判讀錯誤。" }
          ],
          v
        );
        return {
          id: "jhbe9-u4-gen1-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化讀圖・飽和含水量曲線求相對濕度",
          stem: "如圖為某氣象實驗室繪製的空氣「飽和含水量隨氣溫變化」折線圖。若某日測得室溫為 " + c.temp + "°C，且空氣中實際水氣含量為 " + c.act + " g/m³，請直接由圖查出該氣溫下的飽和含水量，並計算當時的相對濕度為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "在橫軸氣溫 " + c.temp + "°C 對應折線圖縱軸，讀得飽和含水量 ＝ " + c.sat + " g/m³。",
              "代入相對濕度公式：RH ＝ (" + c.act + " / " + c.sat + ") × 100% ＝ " + c.rh + "%。"
            ],
            conceptBasis: "相對濕度 ＝ (實際水氣量 ÷ 同溫飽和含水量) × 100%。",
            formula: "RH ＝ (" + c.act + " / " + c.sat + ") × 100% ＝ " + c.rh + "%",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u4-gen2",
      templateId: "jhbe9-u4-gen2",
      unitId: "jh9-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var tPre = 24 + (v % 4);
        var drop = 8 + (v % 4) * 2;
        var tPost = tPre - drop;
        var pts = [
          [0, tPre - 1],
          [6, tPre],
          [12, tPre],
          [18, tPost + 2],
          [24, tPost]
        ];
        var w1 = drop - 2;
        var w2 = drop + 3;
        var w3 = tPost;
        if (w3 === drop || w3 === w1 || w3 === w2) w3 = drop + 5;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "某測站 24 小時內鋒面過境前後氣溫變化折線圖",
              xLabel: "時間 (小時)",
              yLabel: "氣溫 (°C)",
              xMin: 0,
              xMax: 24,
              yMin: 10,
              yMax: 30,
              xTicks: [0, 6, 12, 18, 24],
              yTicks: [10, 15, 20, 25, 30],
              series: [
                { name: "測站氣溫 (°C)", color: "#2563eb", points: pts }
              ]
            })
          : "";
        var built = buildOptions(
          { text: "冷鋒過境，12〜24 時氣溫共驟降 " + drop + "°C", reason: "正確：由圖讀出 12 時氣溫 " + tPre + "°C，24 時降至 " + tPost + "°C，氣溫大幅下降 " + drop + "°C，為典型冷鋒過境。" },
          [
            { text: "暖鋒過境，12〜24 時氣溫共驟降 " + drop + "°C", reason: "錯誤：暖鋒過境氣溫會「上升」而非驟降。" },
            { text: "冷鋒過境，12〜24 時氣溫共驟降 " + w1 + "°C", reason: "錯誤：誤讀至 18 時即停止計算，未算到 24 時最低溫。" },
            { text: "冷鋒過境，12〜24 時氣溫共驟降 " + w2 + "°C", reason: "錯誤：氣溫刻度讀取或減法計算有誤。" }
          ],
          v
        );
        return {
          id: "jhbe9-u4-gen2-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・冷鋒過境氣溫變化折線圖",
          stem: "如圖為台北氣象站某日 0〜24 時測得的氣溫變化折線圖。請直接由圖判讀 12〜24 時之間最可能有何種鋒面通過，以及這段期間氣溫共變化了多少度？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀取：12 時氣溫 ＝ " + tPre + "°C，24 時氣溫 ＝ " + tPost + "°C。",
              "氣溫明顯驟降 " + tPre + " − " + tPost + " ＝ " + drop + "°C，符合冷空氣進駐之冷鋒過境特徵。"
            ],
            conceptBasis: "冷鋒過境伴隨氣溫驟降、氣壓升高與偏北風增強。",
            formula: "ΔT ＝ " + tPre + " − " + tPost + " ＝ " + drop + "°C（下降）",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u4-gen3",
      templateId: "jhbe9-u4-gen3",
      unitId: "jh9-2-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var t0List = [26, 28, 30, 32];
        var hCloudList = [1, 1.5, 2];
        var hPeak = 3;
        var t0 = t0List[v % t0List.length];
        var hCloud = hCloudList[Math.floor(v / 4) % hCloudList.length];
        var wetH = hPeak - hCloud;
        var tPeak = t0 - 10 * hCloud - 6 * wetH;
        var tLee = tPeak + 10 * hPeak;
        var w1 = t0;
        var w2 = tLee - 4;
        var w3 = tLee + 4;
        if (w2 === w1) w2 = tLee - 6;
        var built = buildOptions(
          { text: fmtNum(tLee) + "°C", reason: "正確：迎風面 0→" + fmtNum(hCloud) + " km 乾絕熱降 " + fmtNum(10 * hCloud) + "°C，" + fmtNum(hCloud) + "→3 km 濕絕熱降 " + fmtNum(6 * wetH) + "°C 至山頂 " + fmtNum(tPeak) + "°C；背風面下沉 3 km 乾絕熱增溫 30°C，得 " + fmtNum(tLee) + "°C。" },
          [
            { text: fmtNum(w1) + "°C", reason: "錯誤：忽略凝結潛熱釋放，誤以為翻山後溫度與迎風面相同。" },
            { text: fmtNum(w2) + "°C", reason: "錯誤：飽和爬升段高度或濕絕熱直減率計算少算 4°C。" },
            { text: fmtNum(w3) + "°C", reason: "錯誤：誤將迎風面未飽和段也以濕絕熱計算，導致背風面溫度高估。" }
          ],
          v
        );
        return {
          id: "jhbe9-u4-gen3-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "高中先修參數化・乾濕絕熱與焚風溫度 [超綱延伸]",
          stem: "[超綱延伸] 一暖濕氣流自海平面（0 km，氣溫 " + t0 + "°C）沿迎風面爬升，於海拔 " + fmtNum(hCloud) + " km 處達露點開始凝結降雨，並翻越海拔 3 km 的山頂，最後沿背風面（全程未飽和）下沉至海平面（0 km）。已知乾絕熱直減率 10°C/km、濕絕熱直減率 6°C/km，則背風面海平面焚風氣溫為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "迎風面乾絕熱段（0→" + fmtNum(hCloud) + " km）：降溫 10 × " + fmtNum(hCloud) + " ＝ " + fmtNum(10 * hCloud) + "°C。",
              "迎風面濕絕熱段（" + fmtNum(hCloud) + "→3 km，共 " + fmtNum(wetH) + " km）：降溫 6 × " + fmtNum(wetH) + " ＝ " + fmtNum(6 * wetH) + "°C，故山頂溫度 ＝ " + fmtNum(tPeak) + "°C。",
              "背風面下沉 3 km 全程乾絕熱增溫 30°C：" + fmtNum(tPeak) + " ＋ 30 ＝ " + fmtNum(tLee) + "°C。"
            ],
            conceptBasis: "[超綱延伸] 迎風面飽和爬升每 1 km 比背風面下沉少降 4°C，故背風面淨增溫 ＝ 4 × 飽和爬升高度（km）。",
            formula: "T背 ＝ " + t0 + " ＋ 4 × " + fmtNum(wetH) + " ＝ " + fmtNum(tLee) + "°C",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch5 (jh9-2-u2) 3 Generators ==================== */
    {
      id: "jhbe9-u5-gen1",
      templateId: "jhbe9-u5-gen1",
      unitId: "jh9-2-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var lats = [
          { name: "嘉義（23.5°N）", lat: 23.5, mar: 66.5, jun: 90, sep: 66.5, dec: 43 },
          { name: "台北（25°N）", lat: 25, mar: 65, jun: 88.5, sep: 65, dec: 41.5 },
          { name: "東京（35°N）", lat: 35, mar: 55, jun: 78.5, sep: 55, dec: 31.5 },
          { name: "北海道（43°N）", lat: 43, mar: 47, jun: 70.5, sep: 47, dec: 23.5 }
        ];
        var c = lats[v % lats.length];
        var pts = [
          [3, c.mar],
          [6, c.jun],
          [9, c.sep],
          [12, c.dec]
        ];
        var diff = Math.round((c.jun - c.dec) * 10) / 10;
        var w1 = 23.5;
        var w2 = Math.round((c.jun - c.mar) * 10) / 10;
        var w3 = Math.round((90 - c.dec) * 10) / 10;
        if (w2 === w1) w2 = 30;
        if (w3 === diff || w3 === w1 || w3 === w2) w3 = 55;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: c.name + " 四季正午太陽仰角（度）變化折線圖",
              xLabel: "月份",
              yLabel: "正午仰角 (°)",
              xMin: 3,
              xMax: 12,
              yMin: 0,
              yMax: 90,
              xTicks: [3, 6, 9, 12],
              yTicks: [0, 30, 60, 90],
              series: [
                { name: "正午太陽仰角", color: "#d97706", points: pts }
              ]
            })
          : "";
        var built = buildOptions(
          { text: "6 月夏至最高，夏至與冬至正午仰角相差 " + fmtNum(diff) + "°", reason: "正確：由圖讀出 6 月夏至最高（" + fmtNum(c.jun) + "°）、12 月冬至最低（" + fmtNum(c.dec) + "°），兩者相差 " + fmtNum(diff) + "°（即 2 × 23.5°）。" },
          [
            { text: "6 月夏至最高，夏至與冬至正午仰角相差 " + fmtNum(w1) + "°", reason: "錯誤：23.5° 僅為夏至與春分之間的仰角差，夏至與冬至相差兩倍（47°）。" },
            { text: "12 月冬至最高，夏至與冬至正午仰角相差 " + fmtNum(diff) + "°", reason: "錯誤：北半球 6 月夏至仰角最高、12 月冬至最低。" },
            { text: "6 月夏至最高，夏至與冬至正午仰角相差 " + fmtNum(w3) + "°", reason: "錯誤：縱軸仰角差值判讀錯誤。" }
          ],
          v
        );
        return {
          id: "jhbe9-u5-gen1-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化讀圖・四季正午太陽仰角折線圖",
          stem: "如圖為北半球某觀測站記錄的 3、6、9、12 月正午太陽仰角變化折線圖。請直接由圖判讀該地哪個月份正午太陽仰角最高，以及全年最高與最低正午仰角相差多少度？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀取：6 月（夏至）正午仰角最高為 " + fmtNum(c.jun) + "°，12 月（冬至）最低為 " + fmtNum(c.dec) + "°。",
              "兩者相差 " + fmtNum(c.jun) + "° − " + fmtNum(c.dec) + "° ＝ " + fmtNum(diff) + "°（源於地球自轉軸傾斜 23.5° 的兩倍）。"
            ],
            conceptBasis: "北回歸線以北地區，夏至正午仰角最高、冬至最低，兩者仰角差恆為 47°。",
            formula: "Δθ ＝ " + fmtNum(c.jun) + "° − " + fmtNum(c.dec) + "° ＝ " + fmtNum(diff) + "°",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u5-gen2",
      templateId: "jhbe9-u5-gen2",
      unitId: "jh9-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var hiList = [3.6, 4.0, 4.2, 4.4, 3.8];
        var loList = [0.6, 0.8, 1.0, 1.2, 0.4];
        var hi = hiList[v % hiList.length];
        var lo = loList[Math.floor(v / 5) % loList.length];
        var mid = Math.round(((hi + lo) / 2) * 10) / 10;
        var tideRange = Math.round((hi - lo) * 10) / 10;
        var pts = [
          [0, mid],
          [6, hi],
          [12, lo],
          [18, hi],
          [24, lo]
        ];
        var w1 = hi;
        var w2 = Math.round((hi + lo) * 10) / 10;
        var w3 = Math.round((tideRange / 2) * 10) / 10;
        if (w1 === tideRange) w1 = Math.round((tideRange + 0.8) * 10) / 10;
        if (w3 === tideRange || w3 === w1) w3 = Math.round((tideRange - 0.8) * 10) / 10;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "某海港 24 小時內潮位高度隨時間變化折線圖",
              xLabel: "時間 (小時)",
              yLabel: "潮位高度 (m)",
              xMin: 0,
              xMax: 24,
              yMin: 0,
              yMax: 5,
              xTicks: [0, 6, 12, 18, 24],
              yTicks: [0, 1, 2, 3, 4, 5],
              series: [
                { name: "潮位高度 (m)", color: "#0284c7", points: pts }
              ]
            })
          : "";
        var built = buildOptions(
          { text: fmtNum(tideRange) + " m", reason: "正確：由圖讀出滿潮水位 " + fmtNum(hi) + " m、乾潮水位 " + fmtNum(lo) + " m，潮差 ＝ " + fmtNum(hi) + " − " + fmtNum(lo) + " ＝ " + fmtNum(tideRange) + " m。" },
          [
            { text: fmtNum(w1) + " m", reason: "錯誤：直接將滿潮水位當作潮差，忘記減去乾潮水位。" },
            { text: fmtNum(w2) + " m", reason: "錯誤：誤將滿潮與乾潮水位相加而非相減。" },
            { text: fmtNum(w3) + " m", reason: "錯誤：僅計算了振幅（潮差的一半），非完整潮差。" }
          ],
          v
        );
        return {
          id: "jhbe9-u5-gen2-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・潮位折線圖求潮差",
          stem: "如圖為某沿海漁港一日內潮位高度隨時間變化的觀測折線圖。請直接由圖讀取滿潮與乾潮水位，計算當日該漁港的「潮差」為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀取：滿潮最高水位 ＝ " + fmtNum(hi) + " m（6 時與 18 時），乾潮最低水位 ＝ " + fmtNum(lo) + " m（12 時與 24 時）。",
              "潮差 ＝ 滿潮水位 − 乾潮水位 ＝ " + fmtNum(hi) + " − " + fmtNum(lo) + " ＝ " + fmtNum(tideRange) + " m。"
            ],
            conceptBasis: "潮差定義為相鄰滿潮與乾潮之水位高度差。",
            formula: "潮差 ＝ " + fmtNum(hi) + " − " + fmtNum(lo) + " ＝ " + fmtNum(tideRange) + " m",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u5-gen3",
      templateId: "jhbe9-u5-gen3",
      unitId: "jh9-2-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var cases = [
          { mA: 1, mB: 6, ans: "甲星較亮，亮度為乙星的 100 倍", w1: "乙星較亮，亮度為甲星的 100 倍", w2: "甲星較亮，亮度為乙星的 5 倍", w3: "甲星較亮，亮度為乙星的 10000 倍", rAns: "正確：星等數值愈小愈亮，甲（1 等）比乙（6 等）小 5 等，亮 100 倍。", r1: "錯誤：誤以為星等數值愈大愈亮，方向相反。", r2: "錯誤：星等非線性倍數，差 5 等為 100 倍非 5 倍。", r3: "錯誤：10000 倍須相差 10 等。" },
          { mA: 2, mB: 12, ans: "甲星較亮，亮度為乙星的 10000 倍", w1: "乙星較亮，亮度為甲星的 10000 倍", w2: "甲星較亮，亮度為乙星的 200 倍", w3: "甲星較亮，亮度為乙星的 100 倍", rAns: "正確：甲（2 等）比乙（12 等）小 10 等（兩個 5 等），亮 100 × 100 ＝ 10000 倍。", r1: "錯誤：星等數值愈小愈亮，應是甲星較亮。", r2: "錯誤：誤將兩個 100 倍用相加而非相乘。", r3: "錯誤：100 倍僅為相差 5 等的亮度比。" },
          { mA: "−1", mB: 4, ans: "甲星較亮，亮度為乙星的 100 倍", w1: "乙星較亮，亮度為甲星的 100 倍", w2: "甲星較亮，亮度為乙星的 50 倍", w3: "甲星較亮，亮度為乙星的 1000 倍", rAns: "正確：4 − (−1) ＝ 5 等，且甲星 −1 等數值較小，故甲星比乙星亮 100 倍。", r1: "錯誤：負星等代表極明亮的恆星，甲星比乙星亮。", r2: "錯誤：對數倍率計算錯誤。", r3: "錯誤：相差 5 等為 100 倍而非 1000 倍。" }
        ];
        var c = cases[v % cases.length];
        var built = buildOptions(
          { text: c.ans, reason: c.rAns },
          [
            { text: c.w1, reason: c.r1 },
            { text: c.w2, reason: c.r2 },
            { text: c.w3, reason: c.r3 }
          ],
          v
        );
        return {
          id: "jhbe9-u5-gen3-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "高中先修參數化・視星等與亮度 100 倍換算 [超綱延伸]",
          stem: "[超綱延伸] 已知天文學規定星等每相差 5 等，亮度恰好相差 100 倍，且星等數值愈小愈亮。若地球上測得甲星視星等為 " + c.mA + " 等、乙星視星等為 " + c.mB + " 等，下列關於兩星表觀亮度的比較何者正確？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "星等數值愈小代表愈亮，故甲星（" + c.mA + " 等）比乙星（" + c.mB + " 等）明亮。",
              "每差 5 等亮度乘以 100 倍，依兩星視星等差值換算即得正解。"
            ],
            conceptBasis: "[超綱延伸] 視星等數值愈小愈亮，每差 5 等亮度相差 100 倍。",
            formula: "Δm ＝ 5 ⇒ ×100 倍　｜　Δm ＝ 10 ⇒ ×10000 倍",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch6 (jh9-2-u3) 3 Generators ==================== */
    {
      id: "jhbe9-u6-gen1",
      templateId: "jhbe9-u6-gen1",
      unitId: "jh9-2-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var coal = 820 + (v % 4) * 20;
        var gas = 440 + (v % 3) * 20;
        var solar = 40 + (v % 3) * 10;
        var wind = 15 + (v % 2) * 5;
        var saved = coal - gas;
        var w1 = coal - solar;
        var w2 = coal + gas;
        var w3 = gas - solar;
        if (w1 === saved) w1 = saved + 100;
        if (w3 === saved || w3 === w1) w3 = saved - 60;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "各種發電方式每度電生命週期 CO₂ 排放量（g/kWh）",
              yLabel: "CO₂ 排放 (g/kWh)",
              yMax: 1000,
              bars: [
                { label: "燃煤", value: coal, valueText: coal + "g" },
                { label: "燃氣", value: gas, valueText: gas + "g" },
                { label: "太陽能", value: solar, valueText: solar + "g" },
                { label: "風力", value: wind, valueText: wind + "g" }
              ]
            })
          : "";
        var built = buildOptions(
          { text: "燃煤排放最高，改為燃氣每度電可減少 " + saved + " g CO₂", reason: "正確：由圖讀出燃煤排放 " + coal + " g/kWh、燃氣 " + gas + " g/kWh，相減得減少 " + saved + " g/kWh。" },
          [
            { text: "燃煤排放最高，改為燃氣每度電可減少 " + w1 + " g CO₂", reason: "錯誤：這是燃煤改為太陽能的減碳量，非改為燃氣。" },
            { text: "燃煤排放最高，改為燃氣每度電可減少 " + w2 + " g CO₂", reason: "錯誤：誤將燃煤與燃氣排放量相加而非相減。" },
            { text: "風力排放最高，改為燃氣每度電可減少 " + saved + " g CO₂", reason: "錯誤：風力排放量為四者最低（" + wind + " g/kWh）。" }
          ],
          v
        );
        return {
          id: "jhbe9-u6-gen1-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化讀圖・能源碳排與減碳量長條圖",
          stem: "如圖為四種發電方式每產生 1 度電（kWh）的二氧化碳（CO₂）排放量統計長條圖。請直接由圖讀取數據，判斷何種發電方式碳排最高，以及若將「燃煤」改為「燃氣」發電，每度電可減少排放多少公克 CO₂？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由長條圖讀取：燃煤 " + coal + " g/kWh（最高）、燃氣 " + gas + " g/kWh、太陽能 " + solar + " g/kWh、風力 " + wind + " g/kWh。",
              "燃煤改燃氣每度電減碳量 ＝ " + coal + " − " + gas + " ＝ " + saved + " g CO₂。"
            ],
            conceptBasis: "減少化石燃料（特別是燃煤）占比並提升再生能源，是減緩人為全球暖化的核心策略。",
            formula: "減碳量 ＝ " + coal + " − " + gas + " ＝ " + saved + " g/kWh",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u6-gen2",
      templateId: "jhbe9-u6-gen2",
      unitId: "jh9-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var peakVal = 2.0 + (v % 4) * 0.4;
        var peakMonth = (v % 2 === 0) ? 10 : 12;
        var pts = peakMonth === 10
          ? [[2, 0.2], [4, 0.6], [6, 1.2], [8, 1.6], [10, peakVal], [12, Math.round((peakVal - 0.4) * 10) / 10]]
          : [[2, 0.2], [4, 0.4], [6, 1.0], [8, 1.4], [10, Math.round((peakVal - 0.4) * 10) / 10], [12, peakVal]];
        var otherMonth = peakMonth === 10 ? 12 : 10;
        var w1 = Math.round((peakVal - 0.4) * 10) / 10;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "某年赤道東太平洋（秘魯沿岸）海表溫度異常（°C）逐月折線圖",
              xLabel: "月份",
              yLabel: "海溫異常 (°C)",
              xMin: 2,
              xMax: 12,
              yMin: 0,
              yMax: 4,
              xTicks: [2, 4, 6, 8, 10, 12],
              yTicks: [0, 1, 2, 3, 4],
              series: [
                { name: "東太海溫異常 (+°C)", color: "#dc2626", points: pts }
              ]
            })
          : "";
        var built = buildOptions(
          { text: "發生聖嬰現象，" + peakMonth + " 月異常最高（＋" + fmtNum(peakVal) + "°C），秘魯易暴雨、印尼易乾旱", reason: "正確：東太平洋海溫顯著偏高（最高達 ＋" + fmtNum(peakVal) + "°C 於 " + peakMonth + " 月），為典型聖嬰現象，東太秘魯豪雨、西太印尼乾旱。" },
          [
            { text: "發生反聖嬰現象，" + peakMonth + " 月異常最高（＋" + fmtNum(peakVal) + "°C），秘魯更乾旱", reason: "錯誤：反聖嬰年東太平洋海溫應為「負異常（偏冷）」而非正異常偏暖。" },
            { text: "發生聖嬰現象，" + otherMonth + " 月異常最高（＋" + fmtNum(w1) + "°C），秘魯易暴雨、印尼易乾旱", reason: "錯誤：最高峰月份與最高海溫異常數值判讀有誤。" },
            { text: "發生聖嬰現象，" + peakMonth + " 月異常最高（＋" + fmtNum(peakVal) + "°C），印尼暴雨、秘魯漁獲暴增", reason: "錯誤：聖嬰年是秘魯（東太）暴雨且漁獲銳減，印尼（西太）異常乾旱。" }
          ],
          v
        );
        return {
          id: "jhbe9-u6-gen2-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・聖嬰現象東太海溫異常折線圖",
          stem: "如圖為某年赤道東太平洋（秘魯沿岸）海表溫度相對於氣候平均值的異常折線圖（正值表示海溫偏暖）。請直接由圖判讀該年發生的氣候現象、海溫正異常最高峰月份與數值，以及太平洋東西兩岸的降雨影響？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀取：全年東太平洋海溫顯著正異常，於 " + peakMonth + " 月達最高峰 ＋" + fmtNum(peakVal) + "°C。",
              "東太平洋異常增暖為「聖嬰現象」，暖水堆積使東太秘魯豪雨且湧升流減弱、西太印尼澳洲異常乾旱。"
            ],
            conceptBasis: "聖嬰年東太平洋海溫正異常（偏暖），導致東雨西乾之海氣異常。",
            formula: "東太海溫異常 ＝ ＋" + fmtNum(peakVal) + "°C（" + peakMonth + " 月高峰）⇒ 聖嬰現象",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhbe9-u6-gen3",
      templateId: "jhbe9-u6-gen3",
      unitId: "jh9-2-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var c0List = [320, 330, 340, 350];
        var rateList = [1.5, 2.0, 2.5];
        var c0 = c0List[v % c0List.length];
        var rate = rateList[Math.floor(v / 4) % rateList.length];
        var pts = [
          [1980, c0],
          [1990, c0 + rate * 10],
          [2000, c0 + rate * 20],
          [2010, c0 + rate * 30],
          [2020, c0 + rate * 40]
        ];
        var cEnd = c0 + rate * 40;
        var totalInc = rate * 40;
        var w1 = rate * 10;
        var w2 = Math.round((rate * 2) * 10) / 10;
        var w3 = Math.round((rate / 2) * 10) / 10;
        if (w1 === rate) w1 = rate + 3;
        if (w2 === w1) w2 = rate + 4;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "1980〜2020 年某背景測站大氣 CO₂ 平均濃度（ppm）變化圖",
              xLabel: "西元年分",
              yLabel: "CO₂ 濃度 (ppm)",
              xMin: 1980,
              xMax: 2020,
              yMin: 300,
              yMax: 460,
              xTicks: [1980, 1990, 2000, 2010, 2020],
              yTicks: [300, 340, 380, 420, 460],
              series: [
                { name: "大氣 CO₂ (ppm)", color: "#b91c1c", points: pts }
              ]
            })
          : "";
        var built = buildOptions(
          { text: fmtNum(rate) + " ppm/年", reason: "正確：由圖讀出 1980 年為 " + c0 + " ppm、2020 年為 " + cEnd + " ppm，40 年共增加 " + fmtNum(totalInc) + " ppm，平均年增率 ＝ " + fmtNum(totalInc) + " ÷ 40 ＝ " + fmtNum(rate) + " ppm/年。" },
          [
            { text: fmtNum(w1) + " ppm/年", reason: "錯誤：算成每「10 年」的增加量，忘記再除以 10 年換算成年增率。" },
            { text: fmtNum(w2) + " ppm/年", reason: "錯誤：分母誤用 20 年而非 40 年相除。" },
            { text: fmtNum(w3) + " ppm/年", reason: "錯誤：總增幅讀取或除法計算少了一半。" }
          ],
          v
        );
        return {
          id: "jhbe9-u6-gen3-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "高中先修參數化讀圖・大氣 CO₂ 濃度年增率 [超綱延伸]",
          stem: "[超綱延伸] 如圖為大氣背景觀測站 1980〜2020 年間測得的大氣二氧化碳（CO₂）平均濃度折線圖。請直接由圖讀取頭尾年分數據，計算這 40 年間大氣 CO₂ 濃度的「平均年增加率（ppm/年）」為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀取：1980 年濃度 ＝ " + c0 + " ppm，2020 年濃度 ＝ " + cEnd + " ppm。",
              "總增加量 ΔC ＝ " + cEnd + " − " + c0 + " ＝ " + fmtNum(totalInc) + " ppm，歷時 Δt ＝ 2020 − 1980 ＝ 40 年。",
              "平均年增率 ＝ " + fmtNum(totalInc) + " ÷ 40 ＝ " + fmtNum(rate) + " ppm/年。"
            ],
            conceptBasis: "[超綱延伸] 大氣 CO₂ 濃度長期趨勢線斜率（ΔC / Δt）反映人為碳排放累積速率。",
            formula: "平均年增率 ＝ (" + cEnd + " − " + c0 + ") / 40 ＝ " + fmtNum(rate) + " ppm/年",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    }
  ];

  var staticByUnit = {
    /* ==================== Ch1 (jh9-1-u1) 6 Static Questions ==================== */
    "jh9-1-u1": [
      {
        id: "jhbe9-u1-sq1",
        unitId: "jh9-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・水循環與地表水資源",
        stem: "台灣年平均降雨量高達約 2500 毫米，是世界平均值的 2.6 倍，卻仍被聯合國列為缺水地區之一。從地球水循環與地形角度分析，造成台灣每人可分配水資源偏低的最主要原因為何？",
        options: [
          { label: "A", text: "山高坡陡河川短促、降雨集中於夏秋颱風季，加上人口密度高" },
          { label: "B", text: "台灣四周被海水包圍，導致雨水降落前就全部變鹹無法飲用" },
          { label: "C", text: "台灣地表全由不透水花岡岩構成，雨水完全無法匯集成河川" },
          { label: "D", text: "台灣完全沒有地下水層，所有降雨均直接蒸發回外太空" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "台灣中央山脈南北縱貫、東西距離短，河川坡陡流急，大部分雨水迅速奔流入海不易留存。",
            "加上降雨時間高度集中於 5〜10 月梅雨與颱風季（乾濕季分明）且地狹人稠，使每人分配到的可用淡水偏低。"
          ],
          conceptBasis: "地形坡度、降水時空分布與地表逕流速度共同決定水資源可利用度。",
          formula: "坡陡流急 ＋ 降雨集中 ＋ 人口密度高 ⇒ 台灣屬相對缺水區",
          optionAnalysis: {
            A: "正確：完整指出台灣地形短促、降水集中與人口密集三大缺水主因。",
            B: "錯誤：海水蒸發時鹽分不會隨之蒸發，降雨皆為淡水。",
            C: "錯誤：台灣西部平原與盆地富含砂礫沖積層與河川水系。",
            D: "錯誤：台灣屏東平原、濁水溪沖積扇等地均具豐沛地下水層。"
          }
        }
      },
      {
        id: "jhbe9-u1-sq2",
        unitId: "jh9-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・受壓地下水與自流井條件",
        stem: "某山麓平原剖面由上而下依序為「頁岩層 → 砂礫岩層 → 頁岩層」，且該砂礫岩層一路向上延伸至高海拔山區露出地表接受雨水補注。若農夫在低處平原鑿井，必須符合哪兩項條件才能讓井水「自動湧出地表」成為自流井？",
        options: [
          { label: "A", text: "井深穿透上層頁岩達砂礫含水層，且平原井口海拔低於山區補注地下水面" },
          { label: "B", text: "井深停在上層頁岩內即可，且井口海拔必須高於山區補注地下水面" },
          { label: "C", text: "井底必須深入地底岩漿庫加熱，利用水蒸氣壓力將水推上地面" },
          { label: "D", text: "只要該處年降雨量超過 2000 毫米，任何淺水井皆會自動成為自流井" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "砂礫岩層被上下兩層不透水頁岩夾住，形成具靜水壓力的受壓含水層。",
            "井管須穿透上層頁岩進入受壓含水層，且井口高程低於高處補注區的壓力面（連通管原理），水才會自動噴湧。"
          ],
          conceptBasis: "受壓地下水層配合連通管靜水壓力差，為自流井自動湧水之物理條件。",
          formula: "穿透上不透水層 ＋ h井口 ＜ h壓力面 ⇒ 自流井",
          optionAnalysis: {
            A: "正確：同時滿足穿透上不透水層與井口低於壓力面兩項充要條件。",
            B: "錯誤：停在頁岩內取不到水，且井口高於壓力面水無法自行溢出。",
            C: "錯誤：那是地熱噴泉或間歇泉機制，非一般受壓自流井。",
            D: "錯誤：未具上下不透水層受壓構造的普通井不會自動湧水。"
          }
        }
      },
      {
        id: "jhbe9-u1-sq3",
        unitId: "jh9-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・超抽地下水與海水入侵",
        stem: "台灣西南沿海某養殖漁業區長期大量超抽地下水，近年陸續出現屋舍一樓變成地下室、防潮堤高過路面，且原本甘甜的井水逐漸變鹹。關於此區域發生的環境災害，下列敘述何者正確？",
        options: [
          { label: "A", text: "超抽導致地下水面大幅下降引發不可逆地層下陷，且海水倒灌入侵含水層" },
          { label: "B", text: "只要全面停抽地下水並等待一場颱風豪雨，下陷的地層即可完全反彈回原高度" },
          { label: "C", text: "井水變鹹是因為地底下原本埋藏的食鹽岩層突然被雨水沖刷溶解" },
          { label: "D", text: "地層下陷僅發生在沙礫層，與黏土層孔隙受壓密實完全無關" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "過度抽水使孔隙水壓劇降，細粒黏土層受上方土石重壓而排水壓密，造成不可逆的地層下陷。",
            "當沿海地下水位低於海平面時，鹹水向內陸含水層滲入造成海水入侵、井水鹽化。"
          ],
          conceptBasis: "超抽地下水引發不可逆地層下陷與沿海海水入侵。",
          formula: "抽水量 ≫ 補注量 ⇒ 地層下陷（不可逆）＋ 海水入侵",
          optionAnalysis: {
            A: "正確：準確說明地層下陷不可逆性與海水入侵鹽化機制。",
            B: "錯誤：黏土層壓密變形不可逆，停抽僅能減緩下陷，無法彈回原高程。",
            C: "錯誤：沿海井水鹽化主因是地下水位低於海面導致海水倒灌。",
            D: "錯誤：黏土層受壓排水密實正是造成永久性地層下陷的主因。"
          }
        }
      },
      {
        id: "jhbe9-u1-sq4",
        unitId: "jh9-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・海蝕地形與最終侵蝕基準面",
        stem: "北海岸野柳與東北角沿岸可見許多平坦寬廣的「海蝕平台」、奇岩怪石與海蝕洞，且局部海蝕平台如今已高出海平面數公尺。關於這些海岸地貌的演變，下列推論何者正確？",
        options: [
          { label: "A", text: "波浪長期淘蝕海崖底部使海崖後退形成海蝕平台，再因板塊隆起抬升露出海面" },
          { label: "B", text: "海蝕平台是由河川上游直接搬運巨大方塊石整齊鋪設而成" },
          { label: "C", text: "海平面上升時，河川下切侵蝕能力會大幅增強並挖出更深的峽谷" },
          { label: "D", text: "差異侵蝕是指較堅硬的岩層先被海浪侵蝕殆盡，較軟的頁岩凸出形成奇岩" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "海浪拍打海崖底部掏出海蝕凹壁，上方岩體崩塌使海崖退縮，底部遺留平坦的海蝕平台。",
            "台灣位處板塊聚合造山帶，地殼間歇性抬升使古海蝕平台高出現今海平面。"
          ],
          conceptBasis: "海蝕作用形成海蝕平台，配合地殼隆起抬升形成高位海階；海平面下降才使河川下切增強。",
          formula: "波浪淘蝕海崖退縮 → 海蝕平台 ＋ 板塊抬升 → 高出海面",
          optionAnalysis: {
            A: "正確：結合波浪海蝕與台灣板塊造山隆起，完整解釋高位海蝕平台。",
            B: "錯誤：海蝕平台為波浪侵蝕基岩形成，非河流搬運鋪設。",
            C: "錯誤：海平面（侵蝕基準面）上升會使河口坡度變緩，反而促進「沉積」而非下切。",
            D: "錯誤：差異侵蝕是軟岩易被侵蝕凹陷、硬岩抗蝕力強而凸出。"
          }
        }
      },
      {
        id: "jhbe9-u1-sq5",
        unitId: "jh9-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・海平面變動與河階地形 [超綱延伸]",
        stem: "[超綱延伸] 某山谷兩側呈現多層階梯狀的「河階」地形（如桃園大溪河階），地質學家指出這與數萬年來地殼間歇性抬升或冰期海平面下降有關。請問當最終侵蝕基準面（海平面）大幅「下降」時，河川將出現何種反應？",
        options: [
          { label: "A", text: "河道坡度變陡、流速加快，重新啟動劇烈「下切侵蝕」，使舊河床高掛成為河階" },
          { label: "B", text: "河道流速歸零，全線立刻停止侵蝕並將峽谷完全填平" },
          { label: "C", text: "河水改由海洋倒流回高山源頭，在山頂形成三角洲" },
          { label: "D", text: "海平面變動只影響海岸沙灘，對河川中上游的侵蝕與沉積毫無影響" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "海平面是河流的最終侵蝕基準面。海平面下降（或陸地抬升）相當於加大了河流落差。",
            "河道坡度變陡、流速加快而重新向下劇烈侵蝕（回春作用），原本平坦的舊河床便留在兩側高處形成河階。"
          ],
          conceptBasis: "[超綱延伸] 侵蝕基準面下降（或地殼抬升）引發河流回春下切，造就河階與峽谷。",
          formula: "基準面下降（或地殼抬升）⇒ 下切侵蝕增強 ⇒ 形成河階",
          optionAnalysis: {
            A: "正確：落差增加啟動下切侵蝕，原河漫灘遺留於兩側成為河階。",
            B: "錯誤：海平面「上升」才會使流速減緩而偏向沉積。",
            C: "錯誤：水受重力永遠由高處流向低處，不會倒流上山。",
            D: "錯誤：基準面改變會由下游向上游產生向源侵蝕，影響整條河川剖面。"
          }
        }
      },
      {
        id: "jhbe9-u1-sq6",
        unitId: "jh9-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・海岸輸沙收支平衡 [超綱延伸]",
        stem: "[超綱延伸] 某沙岸地區原本海岸線維持穩定，每年河川入海補沙量為 120 萬立方公尺、沿岸流淨移出沙量為 120 萬立方公尺。若上游興建水庫使河川入海補沙量銳減為 40 萬立方公尺，而沿岸流移出量維持不變，則此海岸線長期最可能如何演變？",
        options: [
          { label: "A", text: "沙灘每年淨流失 80 萬立方公尺，海岸線持續向陸地方向侵蝕退縮" },
          { label: "B", text: "沙灘每年淨增加 80 萬立方公尺，海岸線向外海大幅淤長" },
          { label: "C", text: "因仍有 40 萬立方公尺補沙，海岸線將完全保持靜止不變" },
          { label: "D", text: "沿岸流會自動停止搬沙，使海岸線瞬間轉變為堅硬花岡岩岬角" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "計算海岸輸沙淨收支：輸入（40 萬） − 輸出（120 萬）＝ −80 萬 m³/年。",
            "泥沙呈現顯著負收支，海浪與沿岸流持續帶走既有沙灘泥沙，導致海岸線不斷退縮。"
          ],
          conceptBasis: "[超綱延伸] 海岸線進退取決於輸沙量收支：輸入 ＜ 輸出即為侵蝕退縮。",
          formula: "淨輸沙 ＝ 40 − 120 ＝ −80 萬 m³/年（海岸退縮）",
          optionAnalysis: {
            A: "正確：淨流失 80 萬立方公尺/年，沙灘面積縮小、海岸線向內陸退縮。",
            B: "錯誤：輸出大於輸入，應為流失而非淤長。",
            C: "錯誤：收支失衡（40 ＜ 120）必然引發海岸線退縮。",
            D: "錯誤：沿岸流由波浪斜向拍岸驅動，不會因上游建水庫而自動停止。"
          }
        }
      }
    ],

    /* ==================== Ch2 (jh9-1-u2) 6 Static Questions ==================== */
    "jh9-1-u2": [
      {
        id: "jhbe9-u2-sq1",
        unitId: "jh9-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・三大岩類台灣代表產地",
        stem: "台灣與離島地質多樣性極高：花蓮太魯閣峽谷以壯麗的大理岩峭壁聞名、台北大屯火山群以安山岩為主、西部麓山帶廣泛分布含貝類化石的砂頁岩。請問這三處代表岩石依序屬於哪一類岩石？",
        options: [
          { label: "A", text: "變質岩、火成岩、沉積岩" },
          { label: "B", text: "沉積岩、變質岩、火成岩" },
          { label: "C", text: "火成岩、沉積岩、變質岩" },
          { label: "D", text: "變質岩、沉積岩、火成岩" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "太魯閣大理岩由石灰岩受高溫高壓變質而成，屬「變質岩」。",
            "大屯火山群安山岩由岩漿噴發冷卻而成，屬「火成岩」。",
            "含貝類化石的砂頁岩經沉積壓密膠結而成，屬「沉積岩」。"
          ],
          conceptBasis: "辨識台灣代表性岩體所屬之三大岩類（火成、沉積、變質）。",
          formula: "大理岩（變質）｜安山岩（火成）｜砂頁岩（沉積）",
          optionAnalysis: {
            A: "正確：依序對應變質岩、火成岩、沉積岩。",
            B: "錯誤：分類順序完全錯置。",
            C: "錯誤：大理岩非火成岩，安山岩非沉積岩。",
            D: "錯誤：安山岩為火成岩，砂頁岩為沉積岩。"
          }
        }
      },
      {
        id: "jhbe9-u2-sq2",
        unitId: "jh9-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・大理岩與石灰岩化學鑑定",
        stem: "大理岩是由石灰岩經過區域變質作用重結晶而成。若小華將稀鹽酸分別滴在「石灰岩」與「大理岩」標本表面，預期會觀察到何種現象？",
        options: [
          { label: "A", text: "兩者主要成分皆為碳酸鈣（CaCO₃），滴稀鹽酸都會冒出二氧化碳氣泡" },
          { label: "B", text: "只有石灰岩會冒泡，大理岩變質後成分變成純二氧化矽（SiO₂）不冒泡" },
          { label: "C", text: "只有大理岩會冒泡，石灰岩因屬於沉積岩完全不與酸反應" },
          { label: "D", text: "兩者皆為高硬度石英礦物，滴稀鹽酸均毫無反應" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "石灰岩與大理岩的主要礦物皆為方解石（碳酸鈣 CaCO₃），變質作用僅改變其結晶顆粒大小與緻密結構。",
            "碳酸鈣遇稀鹽酸均會發生酸鹼／複分解反應產生 CO₂ 氣泡。"
          ],
          conceptBasis: "變質作用重結晶不改變石灰岩→大理岩之主要碳酸鈣成分。",
          formula: "CaCO₃ ＋ 2 HCl → CaCl₂ ＋ H₂O ＋ CO₂↑",
          optionAnalysis: {
            A: "正確：兩者主成分皆為方解石（CaCO₃），遇稀鹽酸皆冒 CO₂ 氣泡。",
            B: "錯誤：石英砂岩變質成石英岩才以 SiO₂ 為主，大理岩仍為 CaCO₃。",
            C: "錯誤：石灰岩同樣富含 CaCO₃，遇稀鹽酸會劇烈冒泡。",
            D: "錯誤：石英硬度 7 不與鹽酸反應，但石灰岩與大理岩主成分是方解石。"
          }
        }
      },
      {
        id: "jhbe9-u2-sq3",
        unitId: "jh9-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・火成岩脈接觸變質與年代判讀",
        stem: "某處水平沉積岩層由下而上為頁岩、砂岩、石灰岩，後來有一條高溫岩漿侵入切穿全部三層，冷卻凝固成玄武岩脈。地質學家在「岩脈與石灰岩的交界邊緣」發現一圈薄薄的大理岩。下列推論何者正確？",
        options: [
          { label: "A", text: "高溫岩漿入侵時烘烤鄰近石灰岩產生接觸變質，且岩脈形成時間晚於三層沉積岩" },
          { label: "B", text: "岩脈早在沉積岩形成之前就已存在，後來石灰岩才沉積在岩脈周圍" },
          { label: "C", text: "頁岩層位於最底部，因此頁岩是此剖面中最晚形成的岩層" },
          { label: "D", text: "石灰岩受岩漿高溫完全熔化後，冷卻凝固即稱為大理岩" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "岩脈貫穿所有三層沉積岩並在高溫交界處將石灰岩烘烤變質成大理岩（接觸變質），證明岩脈晚於三層沉積岩。",
            "依疊置定律，最底層頁岩為最早沉積的岩層。"
          ],
          conceptBasis: "截切定律與接觸變質烘烤帶皆可佐證侵入岩脈晚於圍岩。",
          formula: "高溫岩脈烘烤圍岩 → 接觸變質帶（石灰岩 → 大理岩）",
          optionAnalysis: {
            A: "正確：接觸變質烘烤與截切關係皆證明岩脈晚於三層沉積岩。",
            B: "錯誤：若岩脈較老，不會在後來沉積的石灰岩邊緣留下高溫烘烤變質帶。",
            C: "錯誤：未倒轉地層最底層頁岩最古老，而非最晚。",
            D: "錯誤：變質作用是在「固態未熔融」下發生，若完全熔化再凝固會變成火成岩。"
          }
        }
      },
      {
        id: "jhbe9-u2-sq4",
        unitId: "jh9-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・跨區地層對比與標準化石",
        stem: "研究人員在相距 50 公里的甲、乙兩地挖掘地層，發現甲地第 3 層砂岩與乙地第 2 層頁岩中皆含有同一種「生存年代極短、分布極廣」的菊石化石。根據地質學原理，下列推論何者最合理？",
        options: [
          { label: "A", text: "甲地第 3 層與乙地第 2 層大約形成於相同的中生代時期，且當時皆為海洋環境" },
          { label: "B", text: "因兩地岩性（砂岩與頁岩）不同，故這兩層岩層年代必然相差數億年" },
          { label: "C", text: "菊石為陸地大型恐龍的食物，證明兩地當年均為乾燥高山沙漠" },
          { label: "D", text: "甲地第 3 層位於較深處，故年代一定比乙地第 2 層古老許多" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "菊石為中生代海洋標準化石，兩地含相同標準化石代表兩岩層沉積於相同地質時代（中生代）。",
            "同時期不同海域因離岸遠近與水流強弱不同，可分別沉積粗顆粒砂岩與細顆粒頁岩。"
          ],
          conceptBasis: "利用標準化石可跨越地理距離與岩性差異，進行同時代地層對比。",
          formula: "相同標準化石（菊石）⇒ 相同地質時代（中生代海相）",
          optionAnalysis: {
            A: "正確：菊石為中生代海相標準化石，指示兩層同時期形成於海洋。",
            B: "錯誤：同一時期近岸沉積砂岩、較遠岸沉積頁岩極為常見，不影響同時期判定。",
            C: "錯誤：菊石為古代海洋頭足類生物，非陸地沙漠生物。",
            D: "錯誤：跨地區不可僅憑目前埋藏深度比較年代，須以標準化石對比。"
          }
        }
      },
      {
        id: "jhbe9-u2-sq5",
        unitId: "jh9-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・碳−14 定年適用範圍 [超綱延伸]",
        stem: "[超綱延伸] 放射性同位素碳−14（¹⁴C）的半衰期約為 5730 年，常被考古學家與地質學家用來測定古物絕對年齡。請問下列哪一件標本「最適合」使用碳−14 定年法測定年齡？",
        options: [
          { label: "A", text: "約 1 萬年前史前人類遺址中出土的木炭與動物骨骼" },
          { label: "B", text: "約 1 億年前中生代白堊紀的恐龍大腿骨化石" },
          { label: "C", text: "約 3 億年前古生代的純花岡岩標本" },
          { label: "D", text: "約 46 億年前太陽系剛誕生時的鐵質隕石" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "碳−14 半衰期僅 5730 年，經過約 10 個半衰期（約 5〜6 萬年）後剩餘量低於儀器偵測極限，故僅適用於「約 5 萬年以內的含碳有機物」。",
            "1 億年前恐龍或數億年古老岩體須使用半衰期達億年級的鈾−238 或鉀−40 定年。"
          ],
          conceptBasis: "[超綱延伸] 同位素定年須依標本年代與成分選擇合適半衰期核種（¹⁴C 限 5 萬年內有機物）。",
          formula: "¹⁴C（T ≈ 5730 年）⇒ 適用 5 萬年內有機遺骸",
          optionAnalysis: {
            A: "正確：1 萬年前的木炭與骨骼含碳且在 5 萬年有效測年範圍內。",
            B: "錯誤：1 億年前的恐龍化石早已完全測不到任何剩餘碳−14。",
            C: "錯誤：花岡岩為無機火成岩且年代達 3 億年，不適用碳−14。",
            D: "錯誤：46 億年隕石須採鈾−鉛或銣−鍶等超長半衰期同位素定年。"
          }
        }
      },
      {
        id: "jhbe9-u2-sq6",
        unitId: "jh9-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・變質岩葉理定向排列成因 [超綱延伸]",
        stem: "[超綱延伸] 地質學家在台灣中央山脈東部採集到一塊板岩與片岩標本，發現內部雲母等片狀礦物呈現極為整齊的平行層狀排列（葉理）。造成變質岩形成「葉理」構造的最關鍵地質作用為何？",
        options: [
          { label: "A", text: "板塊聚合碰撞產生的強大「定向擠壓應力」，迫使重結晶礦物垂直壓力方向排列" },
          { label: "B", text: "河流搬運泥沙時依重力逐層水平沉降所留下的原始層理" },
          { label: "C", text: "岩漿噴出地表遇冷收縮形成六角形柱狀節理" },
          { label: "D", text: "海浪反覆拍打岩壁在表面沖刷出的波浪狀凹槽" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "區域變質作用發生於板塊聚合造山帶深處，岩石承受高溫與強烈「定向壓力（擠壓應力）」。",
            "片狀礦物（如雲母）在固態重結晶時會沿垂直最大擠壓方向平行排列，形成變質岩特有的「葉理」。"
          ],
          conceptBasis: "[超綱延伸] 區域變質岩的「葉理」源自定向應力，有別於沉積岩的「層理」。",
          formula: "定向擠壓應力 ＋ 高溫重結晶 ⇒ 變質岩葉理（板岩→片岩→片麻岩）",
          optionAnalysis: {
            A: "正確：定向擠壓應力驅使片狀礦物平行排列形成葉理。",
            B: "錯誤：河流沉降形成的是沉積岩的「層理」，而非變質岩葉理。",
            C: "錯誤：柱狀節理是玄武岩岩漿冷卻收縮的特徵（如澎湖玄武岩）。",
            D: "錯誤：海浪拍打屬地表侵蝕作用，無法改變岩石內部礦物結晶排列。"
          }
        }
      }
    ],

    /* ==================== Ch3 (jh9-1-u3) 6 Static Questions ==================== */
    "jh9-1-u3": [
      {
        id: "jhbe9-u3-sq1",
        unitId: "jh9-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・三大板塊邊界與世界著名地形",
        stem: "下列世界著名地質景觀與其所處「板塊邊界類型」的配對，何者完全正確？",
        options: [
          { label: "A", text: "大西洋中洋脊與東非大裂谷：張裂性邊界；喜馬拉雅山與日本海溝：聚合性邊界" },
          { label: "B", text: "大西洋中洋脊與日本海溝：張裂性邊界；喜馬拉雅山與東非大裂谷：聚合性邊界" },
          { label: "C", text: "喜馬拉雅山與聖安德烈亞斯斷層：張裂性邊界；台灣中央山脈：錯動性邊界" },
          { label: "D", text: "所有高山與海溝皆位於張裂性邊界，所有中洋脊皆位於聚合性邊界" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "張裂性邊界：板塊拉開岩漿湧出，形成海底中洋脊（大西洋、冰島）與大陸裂谷（東非大裂谷）。",
            "聚合性邊界：板塊擠壓碰撞或隱沒，形成海溝（日本海溝、馬里亞納海溝）與高聳造山帶（喜馬拉雅山、台灣）。"
          ],
          conceptBasis: "熟記張裂（中洋脊／裂谷）、聚合（海溝／造山帶）、錯動（平移斷層）代表地理實例。",
          formula: "張裂：中洋脊、東非裂谷　｜　聚合：海溝、喜馬拉雅山、台灣",
          optionAnalysis: {
            A: "正確：所有世界代表地形與板塊邊界類型配對皆正確。",
            B: "錯誤：日本海溝為聚合隱沒帶，東非大裂谷為張裂邊界。",
            C: "錯誤：喜馬拉雅山與台灣皆為聚合性邊界，聖安德烈亞斯斷層為錯動性邊界。",
            D: "錯誤：聚合與張裂對應地形完全顛倒。"
          }
        }
      },
      {
        id: "jhbe9-u3-sq2",
        unitId: "jh9-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・地震防災保命三步驟",
        stem: "當你在教室上課突然發生強烈地震、天搖地動且天花板輕鋼架劇烈晃動時，最安全且符合現行防災規範的即時應變作為為何？",
        options: [
          { label: "A", text: "立刻就地「趴下、掩護、穩住」，躲在堅固課桌下保護頭頸部，待搖晃停止再疏散" },
          { label: "B", text: "立刻衝向電梯搶搭電梯下樓逃生，以免受困教室" },
          { label: "C", text: "立刻衝向走廊陽台邊緣往外跳下，並大聲呼救" },
          { label: "D", text: "馬上站到大型玻璃窗旁或書櫃正下方扶住書櫃" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "地震劇烈搖晃時強行奔跑極易跌倒或遭掉落物砸傷，最核心的即時保命原則為「趴下（Drop）、掩護（Cover）、穩住（Hold on）」。",
            "搖晃停止後再依避難路線步行疏散至空曠操場，切忌搭乘電梯或靠近玻璃窗與高大書櫃。"
          ],
          conceptBasis: "地震防災核心口訣：趴下、掩護、穩住（DCH），震後再有序疏散。",
          formula: "地震即時保命 ＝ 趴下 → 掩護頭頸 → 穩住桌腳",
          optionAnalysis: {
            A: "正確：符合消防署與國際地震防災標準程序，最能避免掉落物砸傷。",
            B: "錯誤：地震易導致停電或電梯變形卡死，嚴禁搭乘電梯。",
            C: "錯誤：跳樓極易造成重傷或致命，屬極度危險行為。",
            D: "錯誤：玻璃易碎裂噴濺、書櫃易傾倒壓傷人，應立即遠離。"
          }
        }
      },
      {
        id: "jhbe9-u3-sq3",
        unitId: "jh9-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・逆斷層與正斷層受力判讀",
        stem: "1999 年台灣九二一集集大地震是由車籠埔斷層錯動所引發，觀測發現斷層傾斜面上方的岩盤（上盤）相對於下盤明顯「向上抬升數公尺」。請問車籠埔斷層屬於哪一種斷層？其形成與何種板塊作用力有關？",
        options: [
          { label: "A", text: "逆斷層，受歐亞板塊與菲律賓海板塊聚合擠壓壓力形成" },
          { label: "B", text: "正斷層，受板塊向兩側張裂拉張力形成" },
          { label: "C", text: "平移斷層，受板塊純粹水平錯動形成，不會產生垂直高低落差" },
          { label: "D", text: "褶皺構造，代表岩層完全沒有發生斷裂錯動" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "斷層面傾斜時，若「上盤相對向上移動」稱為逆斷層（反之上盤相對下滑為正斷層）。",
            "逆斷層由水平擠壓壓力造成，正符合台灣位於歐亞與菲律賓海板塊聚合擠壓帶的地質背景。"
          ],
          conceptBasis: "聚合擠壓 → 上盤上移（逆斷層）；張裂拉張 → 上盤下滑（正斷層）。",
          formula: "擠壓應力 ⇒ 上盤相對上升 ⇒ 逆斷層",
          optionAnalysis: {
            A: "正確：車籠埔斷層為典型逆斷層，源於台灣板塊聚合擠壓。",
            B: "錯誤：正斷層為張裂拉力造成，且上盤是相對「向下」滑動。",
            C: "錯誤：平移斷層以水平位移為主，與題意上盤抬升數公尺不符。",
            D: "錯誤：斷層是岩層受力超過強度而斷裂錯動，非連續彎曲的褶皺。"
          }
        }
      },
      {
        id: "jhbe9-u3-sq4",
        unitId: "jh9-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・盆地效應與震度異常",
        stem: "花蓮外海發生規模 6.8 地震時，氣象署發布各地震度：距離震央約 110 公里的台北盆地測得震度 4 級，反而比距離震央僅 70 公里的桃園台地（震度 3 級）搖晃更劇烈且持久。造成台北盆地震度異常放大的最主要原因為何？",
        options: [
          { label: "A", text: "台北盆地底部覆蓋厚層鬆軟沖積沉積物，地震波進入後波速減慢、振幅放大（場址／盆地效應）" },
          { label: "B", text: "台北盆地測得的地震規模比桃園台地大 1.0" },
          { label: "C", text: "地震波在堅硬岩盤傳播時振幅最大，進入鬆軟土層會瞬間完全吸收消失" },
          { label: "D", text: "台北位處菲律賓海板塊上，桃園位處歐亞板塊上" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "地震震度除受震央距與震源深度影響外，更受當地「地質條件（場址效應）」支配。",
            "台北盆地屬鬆軟厚層沖積層，地震波由堅硬岩盤傳入鬆軟土層時會產生反射共振與振幅放大，使搖晃加劇且時間拉長。"
          ],
          conceptBasis: "鬆軟沖積盆地會放大地震波振幅並延長搖晃時間（盆地效應）。",
          formula: "堅硬岩盤 → 鬆軟盆地沖積層 ⇒ 波速↓・振幅↑（震度放大）",
          optionAnalysis: {
            A: "正確：準確說明場址／盆地效應對震度的放大機制。",
            B: "錯誤：同一次地震各地的「地震規模」完全相同。",
            C: "錯誤：剛好相反，地震波進入鬆軟土層時振幅會明顯放大而非消失。",
            D: "錯誤：台北與桃園均位於花東縱谷以西，同屬歐亞板塊。"
          }
        }
      },
      {
        id: "jhbe9-u3-sq5",
        unitId: "jh9-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・S 波陰影區與液態外核證據 [超綱延伸]",
        stem: "[超綱延伸] 地震學家透過全球地震網觀測發現：在距離大地震震央張角 103°〜180° 的地球另一側區域，完全接收不到直接穿透地核的「S 波（橫波）」，但仍可在部分區域測到折射後的「P 波（縱波）」。此項關鍵觀測直接證明了地球內部的哪一項構造特徵？",
        options: [
          { label: "A", text: "地球外核為液態，因 S 波無法在液體中傳播而形成廣大的 S 波陰影區" },
          { label: "B", text: "地球地函完全為真空狀態，所有地震波都無法穿透地函" },
          { label: "C", text: "地球內核與外核皆為完全固態花岡岩，能讓 S 波無限加速" },
          { label: "D", text: "P 波無法通過固體與液體，只能沿著大氣層傳播至地球另一端" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "P 波為縱波，可穿透固體、液體與氣體；S 波為橫波，僅能在具剪力彈性的固體中傳播，無法通過液體。",
            "深度約 2900 km 以下出現 S 波完全消失的陰影區，證明地球外核處於「液態」。"
          ],
          conceptBasis: "[超綱延伸] 利用 S 波無法穿透液體的特性，反推地球外核為液態金屬鐵鎳。",
          formula: "S 波無法通過液體 ＋ 103°〜180° S 波陰影區 ⇒ 外核為液態",
          optionAnalysis: {
            A: "正確：S 波陰影區是地球外核為液態的最直接地震學證據。",
            B: "錯誤：地函絕大部分為固態橄欖岩，P 波與 S 波皆可順利通過。",
            C: "錯誤：若外核為固態，S 波將可穿透而不會出現 103°〜180° 大陰影區。",
            D: "錯誤：P 波為體波，可穿透固體地函與液態外核直達地球另一端。"
          }
        }
      },
      {
        id: "jhbe9-u3-sq6",
        unitId: "jh9-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・地震速報 P 波預警原理 [超綱延伸]",
        stem: "[超綱延伸] 台灣氣象署「國家級地震警報（地震速報）」常能在台北民眾感受到劇烈左右搖晃前 5〜15 秒先響起手機警報。此項預警技術所運用的核心物理原理為何？",
        options: [
          { label: "A", text: "破壞力較小的 P 波波速快於破壞力大的 S 波，且無線電磁波傳訊速度遠快於地震波" },
          { label: "B", text: "氣象署已能透過衛星精準預測未來 24 小時內地震發生的確切秒數" },
          { label: "C", text: "S 波速度比 P 波快一倍，因此先測到 S 波再通知大家躲避 P 波" },
          { label: "D", text: "手機警報利用聲波沿鐵軌傳遞，速度比光速快" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "地震發生後，震央附近測站先偵測到速度較快（約 6〜8 km/s）、振幅較小的 P 波，電腦在數秒內估算規模與位置。",
            "接著以光速級的電磁波（約 3 × 10⁵ km/s）發送警報，搶在速度較慢（約 3〜4 km/s）但破壞力最強的 S 波抵達遠處都會區前爭取數秒避難時間。"
          ],
          conceptBasis: "[超綱延伸] 地震速報利用 v電磁波 ≫ vₚ ＞ vₛ 的速度差爭取震前數秒預警，而非震前預測。",
          formula: "v電磁波（光速）≫ vₚ（先到・小搖）＞ vₛ（後到・強破壞）",
          optionAnalysis: {
            A: "正確：精準說明地震速報運用 P/S 波速差與電磁波高速傳輸的機制。",
            B: "錯誤：目前科學界尚無法精準「預測」尚未發生的地震，速報是在地震發生「後」搶時間發警。",
            C: "錯誤：P 波速度大於 S 波，且破壞力最大的是後到的 S 波與表面波。",
            D: "錯誤：任何波動速度皆不可能超過真空光速，且警報是透過電磁波傳輸。"
          }
        }
      }
    ],

    /* ==================== Ch4 (jh9-2-u1) 6 Static Questions ==================== */
    "jh9-2-u1": [
      {
        id: "jhbe9-u4-sq1",
        unitId: "jh9-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・水氣凝結與相對濕度日常現象",
        stem: "寒流來襲的清晨，阿明發現停在戶外的汽車擋風玻璃表面凝結了一層露水，且剛開暖氣的車內前擋風玻璃卻變得乾燥透明。關於這兩種現象的科學解釋，下列何者正確？",
        options: [
          { label: "A", text: "清晨降溫使貼近玻璃的空氣達露點（相對濕度 100%）凝結成露；開暖氣升溫使飽和含水量增加、相對濕度下降" },
          { label: "B", text: "清晨降溫會使空氣的飽和含水量大幅增加，導致水氣被迫排出成露水" },
          { label: "C", text: "開暖氣會把車內水氣分子直接轉變成氧氣與氫氣，因此玻璃變乾" },
          { label: "D", text: "露水是汽車內部冷卻水透過玻璃孔隙滲透到車外所形成" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "溫度愈低，空氣能容納的飽和含水量愈小；清晨降溫至露點以下時，多餘水氣凝結於冰冷玻璃表面成露。",
            "開暖氣使氣溫升高，空氣飽和含水量（分母）變大，相對濕度降低，玻璃上水滴加速蒸發變乾。"
          ],
          conceptBasis: "飽和含水量隨溫度正相關變化，降溫達露點凝結、升溫降相對濕度促進蒸發。",
          formula: "降溫 → 飽和值↓ → 達露點凝結　｜　升溫 → 飽和值↑ → RH↓ 蒸發",
          optionAnalysis: {
            A: "正確：完整以飽和含水量與露點觀念解釋結露與暖氣除霧。",
            B: "錯誤：降溫會使飽和含水量「減少」，非增加。",
            C: "錯誤：暖氣僅為物理加熱蒸發，不會電解水氣分子。",
            D: "錯誤：露水來自車外大氣水氣遇冷凝結，非冷卻水滲漏。"
          }
        }
      },
      {
        id: "jhbe9-u4-sq2",
        unitId: "jh9-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・台灣梅雨滯留鋒與午後雷陣雨",
        stem: "台灣每年 5〜6 月常出現連續一至兩週陰雨綿綿、甚至局部豪雨的「梅雨季」，而 7〜8 月無颱風時則常見上午晴朗酷熱、下午突發短暫強雷雨。這兩種台灣常見降雨的成因分別為何？",
        options: [
          { label: "A", text: "梅雨為冷暖氣團勢力相當形成的「滯留鋒」；夏季午後雷雨為地表受熱劇烈上升的「對流雨」" },
          { label: "B", text: "梅雨為高氣壓中心下沉氣流造成；夏季午後雷雨為強烈寒流冷鋒南下造成" },
          { label: "C", text: "梅雨與夏季午後雷雨皆由冬季蒙古冷高壓吹出的東北季風造成" },
          { label: "D", text: "梅雨為平流層臭氧凝結落下；夏季午後雷雨為海水直接蒸發未成雲即降落" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "5〜6 月北方冷氣團與南方太平洋暖濕氣團在台灣上空勢均力敵，形成徘徊不前的「滯留鋒（梅雨鋒面）」。",
            "7〜8 月正午太陽強烈加熱地表，近地面暖濕空氣劇烈對流上升、膨脹冷卻形成積雨雲，帶來午後雷陣雨（對流雨）。"
          ],
          conceptBasis: "辨析台灣梅雨（滯留鋒面雨）與夏季午後雷陣雨（熱對流雨）之成因。",
          formula: "5〜6 月滯留鋒 → 梅雨　｜　7〜8 月地表受熱對流 → 午後雷陣雨",
          optionAnalysis: {
            A: "正確：準確區分滯留鋒梅雨與熱對流午後雷陣雨。",
            B: "錯誤：高氣壓下沉氣流為晴朗乾燥天氣，非梅雨。",
            C: "錯誤：蒙古冷高壓東北季風盛行於冬季（11〜3 月）。",
            D: "錯誤：臭氧不會凝結成雨，降水皆須先於對流層凝結成雲。"
          }
        }
      },
      {
        id: "jhbe9-u4-sq3",
        unitId: "jh9-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・颱風結構與登陸減弱機制",
        stem: "當一個強烈颱風中心從花蓮登陸台灣、翻越中央山脈進入台灣海峽後，氣象署觀測到颱風中心氣壓明顯「升高」、近中心最大風速大幅減弱。造成颱風登陸台灣後威力迅速減弱的兩大主因為何？",
        options: [
          { label: "A", text: "失去溫暖洋面水氣潛熱供應，且受中央山脈高聳地形摩擦阻擋破壞環流結構" },
          { label: "B", text: "陸地溫度比海面高出數十度，導致颱風吸收過多熱量而瓦解" },
          { label: "C", text: "颱風中心原本是高氣壓，登陸後轉為低氣壓所以風速變小" },
          { label: "D", text: "台灣本島重力比海洋小，無法拉住颱風雲系" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "颱風是熱帶溫暖洋面（海溫 ＞ 26.5°C）上生成的強烈低氣壓，能量仰賴海洋蒸發的水氣凝結釋放潛熱。",
            "登陸台灣後不僅切斷海洋水氣補給，更遭中央山脈地形劇烈摩擦與結構破壞，使中心氣壓回升、風力減弱。"
          ],
          conceptBasis: "颱風能量來源為暖海面水氣潛熱，登陸受地形摩擦與水氣中斷而減弱。",
          formula: "登陸 → 缺暖海水氣 ＋ 地形摩擦破壞 ⇒ 中心氣壓↑、風速↓（減弱）",
          optionAnalysis: {
            A: "正確：精準指出水氣供應中斷與中央山脈地形摩擦兩大減弱主因。",
            B: "錯誤：颱風需要的是溫暖海洋的水氣潛熱，非陸地乾熱。",
            C: "錯誤：颱風中心始終是強烈「低氣壓」，減弱時中心氣壓是「升高」而非轉低。",
            D: "錯誤：台灣陸地與鄰近海域重力加速度差異極微，與颱風減弱無關。"
          }
        }
      },
      {
        id: "jhbe9-u4-sq4",
        unitId: "jh9-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・北半球颱風象限風向判讀",
        stem: "一個颱風中心目前正位於台灣「正南方」的巴士海峽海面上（北半球強烈低氣壓，氣流呈逆時針向內旋入）。請問此時位於颱風中心正北方的台灣南部（高雄、屏東）最可能吹什麼風向？",
        options: [
          { label: "A", text: "偏東風或東北風" },
          { label: "B", text: "偏西風或西南風" },
          { label: "C", text: "純粹由南向北吹的南風" },
          { label: "D", text: "完全無風的晴朗天氣" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "北半球颱風為強烈低氣壓，水平氣流呈「逆時針方向向內旋入」中心。",
            "在低氣壓中心的「正北方」位置，逆時針旋轉切線方向由東指向西、略向西南旋入，故風由東方／東北方吹來，即偏東風或東北風。"
          ],
          conceptBasis: "由北半球低氣壓「逆時針向內旋入」幾何方向，可推知各方位對應風向。",
          formula: "颱風中心在南、測站在北 ⇒ 逆時針切線由東向西略偏南 ⇒ 偏東／東北風",
          optionAnalysis: {
            A: "正確：北半球低壓北側逆時針旋入氣流呈偏東風或東北風。",
            B: "錯誤：偏西／西南風出現在北半球低壓中心的「南側」。",
            C: "錯誤：南風出現在低壓中心的「東側」。",
            D: "錯誤：只有位於「颱風眼」正中心處才會短暫無風無雨。"
          }
        }
      },
      {
        id: "jhbe9-u4-sq5",
        unitId: "jh9-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・氣壓梯度力與近地面摩擦力偏角 [超綱延伸]",
        stem: "[超綱延伸] 在北半球高空（忽略摩擦力），風向平行等壓線吹拂（地轉風）；但在「近地面」受地表摩擦力影響時，風速減慢、科氏力跟著減小，請問近地面實際風向與等壓線的關係為何？",
        options: [
          { label: "A", text: "風向不再平行等壓線，而是斜向「低氣壓」一側偏轉切過等壓線吹入" },
          { label: "B", text: "風向不再平行等壓線，而是斜向「高氣壓」一側偏轉吹回高壓中心" },
          { label: "C", text: "地表摩擦力會使風速加倍，讓科氏力完全消失" },
          { label: "D", text: "近地面風向永遠嚴格垂直於等壓線，完全不受地球自轉影響" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "地表摩擦力與風向相反，使風速變慢；因科氏力正比於風速，科氏力隨之減弱。",
            "氣壓梯度力（指向低壓）相對占優勢，故近地面風向會斜穿等壓線偏向「低壓」一側（這也是地面低壓呈逆時針「向內旋入」、高壓「向外旋出」的物理根源）。"
          ],
          conceptBasis: "[超綱延伸] 地表摩擦力減小風速與科氏力，使近地面風斜向低氣壓吹拂。",
          formula: "摩擦力↑ → 風速↓ → 科氏力↓ → 氣壓梯度力占優 ⇒ 風斜穿等壓線吹向 L",
          optionAnalysis: {
            A: "正確：完整解釋近地面摩擦力造成風向斜向低壓（內旋／外旋）的動力機制。",
            B: "錯誤：氣壓梯度力永遠指向低壓，風不可能斜向高壓吹去。",
            C: "錯誤：摩擦力是阻力，會減慢風速而非加倍。",
            D: "錯誤：除非在赤道（科氏力為 0），中緯度近地面仍受科氏力偏轉而非嚴格垂直。"
          }
        }
      },
      {
        id: "jhbe9-u4-sq6",
        unitId: "jh9-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・海陸風日夜循環動力 [超綱延伸]",
        stem: "[超綱延伸] 晴朗無大尺度天氣系統干擾的夏日沿海地區，白天常吹「海風（由海吹向陸）」、夜晚常吹「陸風（由陸吹向海）」。關於白天海風形成的熱力與氣壓機制，下列敘述何者正確？",
        options: [
          { label: "A", text: "陸地比熱較小、白天升溫快，空氣膨脹上升形成近地面局部低壓，吸引海面較冷高壓空氣吹向陸地" },
          { label: "B", text: "海水比熱較小、白天升溫比陸地快，故海面形成低壓使風由海吹向陸" },
          { label: "C", text: "白天陸地氣溫高、氣壓也跟著大幅升高，推動海風吹向陸地" },
          { label: "D", text: "海陸風完全由月球引潮力推動海水漲退潮所帶動" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "砂土岩石比熱小於海水，故白天日照下陸地升溫遠快於海面。",
            "陸地上方空氣受熱膨脹上升，近地面形成相對低氣壓；海面較冷空氣下沉形成相對高氣壓，近地面風便由海面（H）吹向陸地（L），形成海風。"
          ],
          conceptBasis: "[超綱延伸] 海陸比熱差異造成日夜熱力環流：白天陸暖低壓吹海風、夜晚海暖低壓吹陸風。",
          formula: "白天：陸地升溫快（近地面 L）← 海風 ← 海面較冷（近地面 H）",
          optionAnalysis: {
            A: "正確：精準結合比熱差異、熱膨脹上升低壓與近地面海風流向。",
            B: "錯誤：水的比熱大於砂土，白天是「陸地」升溫較快。",
            C: "錯誤：地表受熱膨脹上升會使近地面氣壓「降低」而非升高。",
            D: "錯誤：海陸風是熱力對流環流，與月球引潮力無關。"
          }
        }
      }
    ],

    /* ==================== Ch5 (jh9-2-u2) 6 Static Questions ==================== */
    "jh9-2-u2": [
      {
        id: "jhbe9-u5-sq1",
        unitId: "jh9-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・地球自轉與周日視運動",
        stem: "在台灣晴朗的夜晚，小晴以腳架長時間曝光拍攝「北方星空」的星軌照片，發現所有恆星皆以北極星為圓心畫出同心圓弧。造成星體每天「東升西落」以及北極星幾乎不動的根本原因為何？",
        options: [
          { label: "A", text: "地球由西向東自轉，且地球自轉軸北端恰好指向北極星附近" },
          { label: "B", text: "整個銀河系所有恆星每天繞著地球由西向東公轉一圈" },
          { label: "C", text: "地球由東向西自轉，且北極星距離地球比太陽還近" },
          { label: "D", text: "這是地球繞太陽公轉所造成，與地球自轉毫無關係" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "地球「由西向東」自轉（北極俯視呈逆時針），導致地表觀測者看見日月星辰呈現「東升西落」的周日視運動。",
            "因地球自轉軸北端延長線恰巧指向北極星（勾陳一）附近，故面向北方星空時，眾星看似繞北極星逆時針旋轉。"
          ],
          conceptBasis: "地球由西向東自轉產生天體東升西落，自轉軸指向北極星使其在北天幾乎不動。",
          formula: "地球自轉（西 → 東）⇒ 星空周日視運動（東升西落・繞北極星逆時針）",
          optionAnalysis: {
            A: "正確：自轉方向（西向東）與自轉軸指向北極星完整解釋星軌現象。",
            B: "錯誤：是地球自轉造成的相對視運動，非眾星繞地球轉。",
            C: "錯誤：地球是由西向東自轉，且北極星距地球逾 400 光年遠大於太陽。",
            D: "錯誤：每日星軌循環是「地球自轉」（24 小時）造成，公轉造成的是四季星座更迭。"
          }
        }
      },
      {
        id: "jhbe9-u5-sq2",
        unitId: "jh9-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・月球同步自轉與表面隕石坑",
        stem: "從古至今，人類在地球上用肉眼永遠只能看到月球的同一面（月球正面），且月球表面佈滿密密麻麻的隕石坑、日夜溫差高達 300°C。關於月球的這兩項特徵，下列解釋何者正確？",
        options: [
          { label: "A", text: "月球自轉週期等於繞地公轉週期；且月球缺乏大氣層與液態水，無風化侵蝕與溫室保溫作用" },
          { label: "B", text: "月球本身完全不自轉也不公轉；且月球表面全被厚重二氧化碳雲層覆蓋" },
          { label: "C", text: "月球自轉週期為 24 小時；且月球表面頻繁發生板塊造山抹平了所有隕石坑" },
          { label: "D", text: "月球背面永遠照不到太陽光，所以人類才看不見月球背面" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "月球因潮汐鎖定，其「自轉週期與繞地公轉週期完全相同（皆約 27.3 天）」，故永遠以同一面朝向地球。",
            "月球質量小、引力弱留不住大氣層與液態水，缺乏大氣摩擦燃燒隕石、缺乏流水風化抹平坑洞，也缺乏大氣調節溫差。"
          ],
          conceptBasis: "月球同步自轉（永遠同面朝地）與無大氣無水（保留隕石坑、溫差極大）。",
          formula: "月球自轉週期 ＝ 公轉週期 ⇒ 永遠同面朝向地球",
          optionAnalysis: {
            A: "正確：完整解釋同步自轉與無大氣層造成的隕石坑及極端溫差。",
            B: "錯誤：月球有自轉也有公轉，且沒有大氣與雲層。",
            C: "錯誤：月球無板塊運動，隕石坑得以保存數十億年。",
            D: "錯誤：月球背面在新月（朔）時正對太陽，一樣會被太陽照亮。"
          }
        }
      },
      {
        id: "jhbe9-u5-sq3",
        unitId: "jh9-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・南北半球季節相反與太陽方位",
        stem: "每年 12 月下旬聖誕節前後（北半球冬至），台灣正值寒冷冬季、白晝最短，但位於南半球的澳洲雪梨（34°S）卻正值炎熱夏季。請問此時太陽直射點與台灣清晨日出方位分別為何？",
        options: [
          { label: "A", text: "太陽直射南回歸線（23.5°S），台灣日出方位為東偏南、白晝最短" },
          { label: "B", text: "太陽直射北回歸線（23.5°N），台灣日出方位為東偏北、白晝最長" },
          { label: "C", text: "太陽直射赤道（0°），台灣與雪梨晝夜皆剛好各 12 小時" },
          { label: "D", text: "太陽直射南極點（90°S），台灣整天進入永夜看不見太陽" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "12 月下旬冬至時，地球自轉軸南端朝向太陽，太陽直射「南回歸線（23.5°S）」，南半球（澳洲）為夏季、晝最長。",
            "北半球（台灣）為冬季、晝最短，正午太陽仰角最低，且日出方位偏向南方（東偏南升、西偏南落）。"
          ],
          conceptBasis: "冬至太陽直射南回歸線，南北半球季節相反，全球太陽皆由東偏南升起。",
          formula: "冬至（12/22）：直射 23.5°S ⇒ 北半球冬（晝最短・東偏南升）、南半球夏",
          optionAnalysis: {
            A: "正確：準確對應冬至太陽直射南回歸線及台灣日出東偏南與晝最短。",
            B: "錯誤：這是 6 月下旬夏至的狀況。",
            C: "錯誤：這是 3 月春分與 9 月秋分的狀況。",
            D: "錯誤：太陽直射緯度最南只到南回歸線（23.5°S），絕不會直射南極點。"
          }
        }
      },
      {
        id: "jhbe9-u5-sq4",
        unitId: "jh9-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・日全食與日環食成因差異",
        stem: "同樣是農曆初一（朔）且日月地精準排成一直線，有時地球上某些地區看到的是太陽完全被遮蔽的「日全食」，有時卻看到太陽外緣露出一圈金環的「日環食」。造成日全食與日環食差異的關鍵原因為何？",
        options: [
          { label: "A", text: "月球繞地軌道為橢圓形，遠地點時月球視直徑略小於太陽，無法完全遮住日面而形成日環食" },
          { label: "B", text: "太陽體積每隔數年會突然膨脹為原本的兩倍，導致月球遮不住" },
          { label: "C", text: "日環食發生在農曆十五（望），日全食才發生在農曆初一（朔）" },
          { label: "D", text: "日環食是因為地球影子太小無法完全罩住太陽" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "太陽實際直徑約為月球的 400 倍，巧合的是日地距離也約為月地距離的 400 倍，故兩者在地球上看起來視直徑幾乎相等（約 0.5°）。",
            "由於月球公轉軌道為橢圓形，當月球位於近地點時視直徑略大於太陽（本影落於地表 → 日全食）；位於遠地點時視直徑略小於太陽（本影尖端未觸及地表 → 日環食）。"
          ],
          conceptBasis: "月球橢圓軌道造成月地距離變化，決定月球視直徑大於或小於太陽（日全食 vs 日環食）。",
          formula: "近地點（視徑大）→ 日全食　｜　遠地點（視徑小）→ 日環食",
          optionAnalysis: {
            A: "正確：精準說明橢圓軌道造成月地距離與視直徑微幅變化的物理成因。",
            B: "錯誤：太陽體積短期內不會劇烈膨脹縮小。",
            C: "錯誤：不論日全食、日環食或日偏食，全數皆發生於農曆初一（朔）。",
            D: "錯誤：日食是「月球影子」落在地球上，非地球影子罩住太陽。"
          }
        }
      },
      {
        id: "jhbe9-u5-sq5",
        unitId: "jh9-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・視星等與絕對星等距離效應 [超綱延伸]",
        stem: "[超綱延伸] 已知織女星的視星等約為 0.0 等、絕對星等約為 ＋0.6 等；而太陽的視星等高達 −26.7 等、絕對星等僅約 ＋4.8 等。比較織女星與太陽本身的「真實發光本領（光度）」以及「在地球上看起來的亮度」，下列何者正確？",
        options: [
          { label: "A", text: "太陽在地球看起來亮得多（因距離極近），但織女星本身的真實光度遠大於太陽" },
          { label: "B", text: "太陽無論是看起來的亮度還是本身真實光度，都遠大於織女星" },
          { label: "C", text: "織女星因為絕對星等數值較小，代表它比太陽距離地球更近" },
          { label: "D", text: "視星等數值愈大代表星星看起來愈亮，故太陽看起來比織女星暗" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "星等數值愈小愈亮：視星等太陽（−26.7）遠小於織女星（0.0），故在地球上太陽看起來亮得多（因僅距 1 AU）。",
            "絕對星等將所有恆星放至相同距離（32.6 光年）比較真實光度：織女星（＋0.6）小於太陽（＋4.8），故織女星本身的真實發光本領遠勝太陽。"
          ],
          conceptBasis: "[超綱延伸] 視星等反映表觀亮度（受距離影響）；絕對星等才反映恆星真實光度（愈小愈亮）。",
          formula: "m太陽(−26.7) ＜ m織女(0.0)（太陽看來亮）｜M織女(+0.6) ＜ M太陽(+4.8)（織女真實亮）",
          optionAnalysis: {
            A: "正確：完整區分視星等（表觀亮度）與絕對星等（真實光度）。",
            B: "錯誤：太陽絕對星等 ＋4.8 遠大於織女星 ＋0.6，真實光度遠不如織女星。",
            C: "錯誤：絕對星等已統一距離至 32.6 光年，與實際距離無關。",
            D: "錯誤：星等數值愈「小」（含負值）代表愈亮。"
          }
        }
      },
      {
        id: "jhbe9-u5-sq6",
        unitId: "jh9-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修・太陽系內行星與外行星觀測 [超綱延伸]",
        stem: "[超綱延伸] 地球公轉軌道以內的「金星」常於日落後的西方天空或日出前的東方天空閃耀（稱為長庚星或啟明星），但人類從未在「午夜 12 點正頭頂天頂」看見金星；反觀軌道在地球以外的「木星」卻可在午夜高掛天頂。造成此現象最主要的原因為何？",
        options: [
          { label: "A", text: "金星軌道位於地球軌道內側，從地球看金星與太陽的張角有限，故僅能於晨昏出現於太陽附近天區" },
          { label: "B", text: "金星只在白天發光、午夜會自動熄滅停止反射陽光" },
          { label: "C", text: "木星距離太陽比金星更近，因此整夜都能出現在天頂" },
          { label: "D", text: "金星不繞太陽公轉，而是繞著地球的南極旋轉" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "金星屬內行星（公轉軌道半徑約 0.72 AU 小於地球 1 AU），由地球視線望去，金星與太陽之間的最大距角不超過約 48°。",
            "因此金星永遠緊跟在太陽附近，只可能在傍晚日落後西天或清晨日出前東天被看見，絕不會在午夜 12 點出現在天頂。"
          ],
          conceptBasis: "[超綱延伸] 內行星（水、金）受最大距角限制僅現身晨昏；外行星（火、木、土）可達衝位現身午夜。",
          formula: "內行星最大距角 ＜ 90° ⇒ 僅晨昏可見，午夜不可見",
          optionAnalysis: {
            A: "正確：內行星軌道幾何限制了金星與太陽的最大張角。",
            B: "錯誤：金星隨時都受陽光照射並反射陽光，不會在午夜熄滅。",
            C: "錯誤：木星是外行星，距太陽約 5.2 AU 遠大於金星。",
            D: "錯誤：太陽系八大行星皆繞太陽公轉。"
          }
        }
      }
    ],

    /* ==================== Ch6 (jh9-2-u3) 6 Static Questions ==================== */
    "jh9-2-u3": [
      {
        id: "jhbe9-u6-sq1",
        unitId: "jh9-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・臭氧層保護與蒙特婁議定書",
        stem: "科學家於 1980 年代發現南極上空平流層出現嚴重的「臭氧層破洞」，隨後全球簽署《蒙特婁議定書》全面管制特定人造化學物質，近年臭氧層已呈現緩慢修復趨勢。請問當年被管制的主要化學物質，以及臭氧層修復後能有效減少哪種輻射傷害？",
        options: [
          { label: "A", text: "氟氯碳化物（CFCs）；減少過量紫外線（UV）傷害皮膚與生態" },
          { label: "B", text: "二氧化碳（CO₂）；減少地表長波紅外線散失" },
          { label: "C", text: "氮氣（N₂）；減少酸雨腐蝕農作物與古蹟" },
          { label: "D", text: "氧氣（O₂）；減少可見光到達地表" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "《蒙特婁議定書》成功禁用破壞平流層臭氧（O₃）的氟氯碳化物（CFCs，昔日用於冷媒與噴霧劑）。",
            "平流層臭氧層專責吸收有害的太陽紫外線（UV），修復後可降低人類皮膚癌、白內障及海洋浮游生物受紫外線傷害的風險。"
          ],
          conceptBasis: "CFCs 破壞平流層 O₃ 形成臭氧破洞，《蒙特婁議定書》管制 CFCs 以阻隔過量紫外線。",
          formula: "禁用 CFCs → 平流層 O₃ 修復 → 吸收太陽紫外線（UV）",
          optionAnalysis: {
            A: "正確：準確配對《蒙特婁議定書》、氟氯碳化物與紫外線防護。",
            B: "錯誤：CO₂ 對應全球暖化（《巴黎協定》），非《蒙特婁議定書》臭氧破洞。",
            C: "錯誤：氮氣為大氣穩定主成分，酸雨由 SO₂ 與 NOₓ 造成。",
            D: "錯誤：氧氣不是臭氧層破壞物質，且臭氧層吸收的是紫外線非可見光。"
          }
        }
      },
      {
        id: "jhbe9-u6-sq2",
        unitId: "jh9-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・全球暖化對海平面與生態衝擊",
        stem: "聯合國氣候變遷委員會（IPCC）報告指出，過去一世紀全球平均海平面已明顯上升，威脅低窪島國與沿海城市。造成全球暖化引發「海平面上升」的兩大直接物理機制為何？",
        options: [
          { label: "A", text: "陸地冰川與極地冰蓋（格陵蘭、南極）融水入海，以及海水受熱膨脹體積增加" },
          { label: "B", text: "北極海上原本浮在水面的海冰融化，直接使全球海平面上升數十公尺" },
          { label: "C", text: "大氣中二氧化碳重量太重，把海洋表面向下壓扁往陸地擠出" },
          { label: "D", text: "全球板塊突然全部停止運動，導致海底盆地瞬間消失" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "全球暖化造成海平面上升的兩大主因為：① 陸地冰川與冰蓋（南極、格陵蘭、高山冰川）融化流入海洋增加水量；② 海水吸收熱量產生「熱膨脹」使體積增大。",
            "依浮力阿基米德原理，原本就漂浮於海面的海冰（如北極浮冰）融化後體積幾乎與排開海水體積相等，對海平面直接貢獻極微。"
          ],
          conceptBasis: "海平面上升兩大主因：陸地冰川融水入海 ＋ 海水受熱膨脹（浮冰融化本身幾乎不升海面）。",
          formula: "海平面上升 ＝ 陸地冰川融水 ＋ 海水熱膨脹",
          optionAnalysis: {
            A: "正確：精準點出陸地冰川融水與海水熱膨脹兩大物理機制。",
            B: "錯誤：依浮力原理，漂浮海冰融化幾乎不會造成海平面上升，真正關鍵是「陸地冰川」。",
            C: "錯誤：大氣 CO₂ 增加不會把海水壓出陸地。",
            D: "錯誤：板塊運動並未停止，海平面上升主因為氣候暖化。"
          }
        }
      },
      {
        id: "jhbe9-u6-sq3",
        unitId: "jh9-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・反聖嬰現象與東西太平洋氣候",
        stem: "當氣象機構宣布赤道太平洋進入「反聖嬰現象（La Niña）」階段時，與正常年份相比，赤道東風強弱以及印尼／澳洲（西太平洋）與秘魯（東太平洋）的天氣最可能出現何種變化？",
        options: [
          { label: "A", text: "赤道東風異常增強，西太平洋（印尼、澳洲）更暖濕多雨易洪澇，東太平洋（秘魯）更冷乾" },
          { label: "B", text: "赤道東風完全消失並轉為強西風，秘魯暴雨成災、印尼發生森林大火" },
          { label: "C", text: "東西太平洋海溫完全一致，全球所有地區皆進入乾旱無雨狀態" },
          { label: "D", text: "反聖嬰年僅影響大西洋洋流，對太平洋東西兩岸天氣毫無影響" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "反聖嬰現象可視為「正常年型態的極端強化版」：赤道東風（信風）比正常年更強。",
            "更強的東風將更多暖表層水推向西太平洋（印尼、澳洲更暖濕易暴雨洪災），同時加劇東太平洋（秘魯）底層冷水湧升（更冷、更乾燥、漁獲豐富）。"
          ],
          conceptBasis: "反聖嬰 ＝ 東風異常增強 → 西太更暖濕、東太更冷乾（與聖嬰相反）。",
          formula: "反聖嬰：東風強↑ → 西太更濕澇、東太更冷乾（湧升流強）",
          optionAnalysis: {
            A: "正確：完整符合反聖嬰年的風場與東西太平洋降雨海溫異常。",
            B: "錯誤：東風減弱、秘魯暴雨且印尼乾旱森林大火是「聖嬰現象」。",
            C: "錯誤：反聖嬰年東西太平洋溫差反而「擴大」而非一致。",
            D: "錯誤：反聖嬰現象正是發生於赤道太平洋的海氣交互作用。"
          }
        }
      },
      {
        id: "jhbe9-u6-sq4",
        unitId: "jh9-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考跨科素養・大氣 CO₂ 濃度季節性鋸齒波動",
        stem: "美國夏威夷毛納羅亞觀測站自 1958 年起長期監測大氣 CO₂ 濃度（基林曲線），發現除了逐年攀升的長期趨勢外，每年還呈現規律的「季節性上下鋸齒波動」：北半球春末夏初 CO₂ 濃度下降、秋冬則上升。結合七年級生物知識，造成每年季節性波動的最主要原因為何？",
        options: [
          { label: "A", text: "北半球陸地與森林面積較廣，春夏植物光合作用旺盛吸收大量 CO₂，秋冬落葉呼吸與分解占優使 CO₂ 回升" },
          { label: "B", text: "人類只在每年冬季開車與發電，夏季全球完全停止使用化石燃料" },
          { label: "C", text: "地球每年冬季公轉至遠日點時，外太空會注入大量 CO₂ 進入大氣" },
          { label: "D", text: "夏季氣溫高使大氣 CO₂ 全部凝結成乾冰降落在北極" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "北半球陸地面積與溫帶森林遠大於南半球，對全球大氣 CO₂ 季節循環具主導影響。",
            "北半球春夏植物茂盛，「光合作用吸收 CO₂ ＞ 呼吸與分解釋放 CO₂」，使大氣濃度出現季節性下降；秋冬落葉光合減弱，呼吸與分解使濃度回升，形成規律鋸齒波。"
          ],
          conceptBasis: "跨科整合：北半球森林春夏光合作用碳匯與秋冬呼吸分解碳源造就基林曲線季節鋸齒。",
          formula: "北半球春夏：光合 ＞ 呼吸（CO₂↓）｜秋冬：呼吸分解 ＞ 光合（CO₂↑）",
          optionAnalysis: {
            A: "正確：精準結合北半球陸地森林分布與植物光合／呼吸作用解釋基林曲線季節波動。",
            B: "錯誤：夏季冷氣空調用電同樣大量消耗化石燃料，並非停止排碳。",
            C: "錯誤：外太空不會注入 CO₂，且地球 1 月初其實是過「近日點」。",
            D: "錯誤：CO₂ 凝華成乾冰需 −78.5°C 以下低溫，夏季不會凝結成乾冰。"
          }
        }
      },
      {
        id: "jhbe9-u6-sq5",
        unitId: "jh9-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修跨科・海洋酸化對珊瑚與貝類衝擊 [超綱延伸]",
        stem: "[超綱延伸] 大氣中過量的 CO₂ 溶於海水後會產生碳酸（H₂CO₃）並解離出氫離子（H⁺），使海水 pH 值下降（海洋酸化），同時消耗海水中的碳酸根離子（CO₃²⁻）。請問海洋酸化對珊瑚、貝類與浮游有孔蟲最直接的生態衝擊為何？",
        options: [
          { label: "A", text: "海水中碳酸根離子減少且偏酸，阻礙珊瑚與貝類合成碳酸鈣（CaCO₃）骨骼與外殼，甚至使既有骨骼溶解" },
          { label: "B", text: "海水變酸會使珊瑚骨骼自動轉變為更堅硬的純石英（SiO₂）" },
          { label: "C", text: "海水 pH 值下降會大幅增加海水中的碳酸根離子，讓貝殼加速增厚十倍" },
          { label: "D", text: "海洋酸化只會影響淡水湖泊，海洋因含鹽量高完全不會吸收大氣 CO₂" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "CO₂ ＋ H₂O → H₂CO₃ → H⁺ ＋ HCO₃⁻；增加的 H⁺ 會進一步與海水原有 CO₃²⁻ 結合形成 HCO₃⁻，導致可用於造殼的 CO₃²⁻ 濃度大幅下降。",
            "珊瑚與貝類仰賴 Ca²⁺ ＋ CO₃²⁻ → CaCO₃ 建構骨骼外殼，故海洋酸化將嚴重抑制鈣化生長並侵蝕既有礁體。"
          ],
          conceptBasis: "[超綱延伸] 海洋酸化消耗 CO₃²⁻，衝擊鈣化海洋生物（珊瑚、貝類）之 CaCO₃ 骨骼合成。",
          formula: "H⁺ ＋ CO₃²⁻ → HCO₃⁻ ⇒ 碳酸根↓ ⇒ 珊瑚／貝類 CaCO₃ 造殼受阻",
          optionAnalysis: {
            A: "正確：完整串聯海水酸化、碳酸根減少與珊瑚貝類碳酸鈣骨骼受損機制。",
            B: "錯誤：珊瑚與貝類無法將碳酸鈣骨骼轉化為二氧化矽石英。",
            C: "錯誤：酸化會「減少」而非增加游離碳酸根離子濃度。",
            D: "錯誤：海洋吸收了人類排放約 25〜30% 的 CO₂，是海洋酸化的直接發生處。"
          }
        }
      },
      {
        id: "jhbe9-u6-sq6",
        unitId: "jh9-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "高中先修跨科・生物地科探究變因控制總複習 [超綱延伸]",
        stem: "[超綱延伸] 某團隊欲設計實驗探究「不同 CO₂ 濃度對密閉溫室升溫幅度的影響」，準備甲、乙、丙三個相同材質的透明玻璃箱，分別充入 400 ppm、800 ppm、1600 ppm 的 CO₂ 氣體，並以同一功率鹵素燈於相同距離照射 30 分鐘後記錄箱內溫度變化。此實驗設計中，操作變因、控制變因與應變變因依序為何？",
        options: [
          { label: "A", text: "操作變因：CO₂ 濃度；控制變因：玻璃箱材質、光源功率與照射距離時間；應變變因：箱內溫度變化" },
          { label: "B", text: "操作變因：箱內溫度變化；控制變因：CO₂ 濃度；應變變因：玻璃箱材質" },
          { label: "C", text: "操作變因：光源功率；控制變因：箱內溫度變化；應變變因：CO₂ 濃度" },
          { label: "D", text: "三項變因皆為 CO₂ 濃度，實驗中無須保持光源距離相同" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "操作變因（自變項）為實驗者刻意改變的唯一條件：三箱不同的「CO₂ 濃度（400 / 800 / 1600 ppm）」。",
            "控制變因為須維持完全一致的條件：箱體材質大小、光源功率、照射距離與時間（30 分鐘）。",
            "應變變因（依變項）為最終觀測記錄的結果：「箱內溫度變化」。"
          ],
          conceptBasis: "[超綱延伸] 自然科會考探究實作核心：單一操作變因、嚴格控制變因與量化應變變因。",
          formula: "操作（CO₂ 濃度）→ 應變（升溫幅度）｜其餘條件皆控制一致",
          optionAnalysis: {
            A: "正確：三類科學探究變因定義與配對完全精準。",
            B: "錯誤：將操作變因與應變變因完全顛倒。",
            C: "錯誤：光源功率在本實驗中須保持相同，屬於控制變因。",
            D: "錯誤：若光源距離不同將引入干擾變因，導致實驗結果無法歸因於 CO₂ 濃度。"
          }
        }
      }
    ]
  };

  window.JH_BIO_EARTH_EXTRA_G9 = {
    gradeId: "jh9",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
