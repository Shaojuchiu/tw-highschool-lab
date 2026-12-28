/* 國中社會八年級 5 倍混合題庫（36 題原創會考素養靜態題＋18 組確定性參數產生器，含 8 組動態讀圖題） */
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
      id: "jhso8-u1-gen1",
      templateId: "jhso8-u1-gen1",
      unitId: "jh8-1-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var cases = [
          {
            clue: "以嫡長子繼承制維繫天子與諸侯的血緣統治網絡，並輔以禮樂規範貴族階級",
            ans: "西周封建與宗法制度",
            w: ["秦朝郡縣制度", "隋唐科舉制度", "漢武帝察舉制度"],
            basis: "西周透過封建制分封領地，並以血緣宗法制（嫡長子繼承）穩固統治秩序。"
          },
          {
            clue: "廢除諸侯世襲領地，改由皇帝直接任免地方郡守與縣令，同時統一小篆文字與貨幣",
            ans: "秦朝中央集權郡縣制",
            w: ["西周宗法分封制", "魏晉九品官人法", "北魏孝文帝漢化"],
            basis: "秦始皇滅六國後全面推行郡縣制，官員不得世襲，確立中央集權帝國。"
          },
          {
            clue: "採納董仲舒建議獨尊儒術設太學，並派遣張騫兩度出使西域打通陸上絲路",
            ans: "西漢漢武帝時期",
            w: ["東周戰國商鞅時期", "隋煬帝開鑿運河時期", "西晉八王之亂時期"],
            basis: "漢武帝內行儒學與察舉制，外擊匈奴並遣張騫通西域，開創絲路交流。"
          },
          {
            clue: "中正官評定人才品第後期淪為只看家世背景，造成「上品無寒門，下品無勢族」",
            ans: "魏晉南北朝九品官人法",
            w: ["隋唐公開科舉考試", "秦代軍功爵制度", "唐代後期兩稅法"],
            basis: "九品官人法原意為中央收攏選才權，卻演變為門第世族壟斷高官的工具。"
          },
          {
            clue: "開鑿以洛陽為中心貫通南北的大運河，並以公開考試取士打破門第世族壟斷",
            ans: "隋代制度建設",
            w: ["西周禮樂封建", "東漢蔡倫造紙", "北魏遷都洛陽"],
            basis: "隋文帝創科舉制、隋煬帝開大運河，為盛唐經濟繁榮與平民入仕奠定基礎。"
          },
          {
            clue: "首都長安為胡漢並容的國際大都會，日本派遣唐使前來學習律令、漢字與佛教並推動大化革新",
            ans: "盛唐東亞文化圈",
            w: ["戰國諸子百家時期", "秦代焚書坑儒時期", "西晉永嘉南遷時期"],
            basis: "盛唐以漢字、儒學、律令制度與中國化佛教輻射日、韓、越，形成東亞文化圈。"
          }
        ];
        var item = cases[v % cases.length];
        var built = buildOptions(
          { text: item.ans, reason: "正確：" + item.basis },
          [
            { text: item.w[0], reason: "錯誤：該時期或制度與題幹所述關鍵史實不符。" },
            { text: item.w[1], reason: "錯誤：時代背景或制度內容與題幹敘述有明顯落差。" },
            { text: item.w[2], reason: "錯誤：與題幹呈現的政治文化特徵不符。" }
          ],
          v
        );
        return {
          id: "jhso8-u1-gen1-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・先秦至隋唐制度辨析",
          stem: "歷史博物館正在策劃「東亞古代國家體制特展」，其中一塊展板寫著：「" + item.clue + "」。請問這塊展板最可能是在介紹下列哪一歷史時期或制度？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "擷取展板關鍵史實線索：「" + item.clue + "」。",
              "比對先秦至隋唐各代代表制度，確認對應為「" + item.ans + "」。"
            ],
            conceptBasis: item.basis,
            formula: "關鍵史實 → " + item.ans,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u1-gen2",
      templateId: "jhso8-u1-gen2",
      unitId: "jh8-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var sets = [
          { wei: 12, sui: 28, tang: 46, song: 72 },
          { wei: 10, sui: 25, tang: 42, song: 68 },
          { wei: 15, sui: 30, tang: 50, song: 75 },
          { wei: 14, sui: 26, tang: 48, song: 74 },
          { wei: 11, sui: 24, tang: 44, song: 70 }
        ];
        var s = sets[v % sets.length];
        var diff = s.song - s.wei;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "各時期高官中「寒門出身」比例模擬統計（%）",
              yLabel: "寒門比例 (%)",
              yMax: 80,
              bars: [
                { label: "魏晉", value: s.wei, valueText: s.wei + "%" },
                { label: "隋代", value: s.sui, valueText: s.sui + "%" },
                { label: "唐代", value: s.tang, valueText: s.tang + "%" },
                { label: "宋代", value: s.song, valueText: s.song + "%" }
              ]
            })
          : "";
        var w1 = s.tang - s.wei;
        var w2 = s.song - s.tang;
        var w3 = s.song + s.wei;
        var built = buildOptions(
          { text: "上升 " + diff + " 個百分點，反映科舉制逐步打破門第世族壟斷", reason: "正確：由圖讀出魏晉為 " + s.wei + "%、宋代為 " + s.song + "%，相差 " + s.song + " − " + s.wei + " ＝ " + diff + " 個百分點，顯示科舉促進社會流動。" },
          [
            { text: "上升 " + w1 + " 個百分點，反映九品官人法擴大平民入仕", reason: "錯誤：" + w1 + " 個百分點是魏晉到唐代的差值，且九品官人法是強化而非打破世族壟斷。" },
            { text: "上升 " + w2 + " 個百分點，反映西周宗法制延續至宋代", reason: "錯誤：" + w2 + " 個百分點僅為唐代到宋代的差值，且西周宗法制早已瓦解。" },
            { text: "下降 " + diff + " 個百分點，反映世族勢力在宋代達到頂峰", reason: "錯誤：趨勢判讀相反，寒門比例是由低往高大幅上升。" }
          ],
          v
        );
        return {
          id: "jhso8-u1-gen2-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・選官制度與寒門比例",
          stem: "下圖為歷史學者整理魏晉至宋代朝廷官員中「寒門（非世族）出身」所占比例的模擬統計柱狀圖。請直接由圖讀取數據，判斷從「魏晉」到「宋代」寒門比例的變化幅度與背後最合理的制度原因為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由柱狀圖讀出魏晉寒門比例為 " + s.wei + "%，宋代寒門比例為 " + s.song + "%。",
              "計算增幅：" + s.song + "% − " + s.wei + "% ＝ 上升 " + diff + " 個百分點。",
              "隋代創設科舉、唐宋逐步完備（糊名謄錄），打破魏晉九品官人法世族壟斷，大幅提升平民入仕比例。"
            ],
            conceptBasis: "選官制度由九品官人法演變為科舉制，促成門第世族沒落與社會階層流動。",
            formula: "宋代 − 魏晉 ＝ " + s.song + "% − " + s.wei + "% ＝ ＋" + diff + " 個百分點",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u1-gen3",
      templateId: "jhso8-u1-gen3",
      unitId: "jh8-1-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var pairs = [
          { e1: "秦始皇統一天下（西元前 221 年）", y1: -221, e2: "唐代安史之亂爆發（西元 755 年）", y2: 755 },
          { e1: "秦始皇統一天下（西元前 221 年）", y1: -221, e2: "唐代推行兩稅法（西元 780 年）", y2: 780 },
          { e1: "張騫首度出使西域（西元前 138 年）", y1: -138, e2: "日本推動大化革新（西元 645 年）", y2: 645 },
          { e1: "張騫首度出使西域（西元前 138 年）", y1: -138, e2: "唐朝建立（西元 618 年）", y2: 618 },
          { e1: "秦始皇統一天下（西元前 221 年）", y1: -221, e2: "隋朝建立（西元 581 年）", y2: 581 }
        ];
        var p = pairs[v % pairs.length];
        /* 跨西元前後無西元 0 年，間隔年數 = y2 - y1 - 1 */
        var ansYears = p.y2 - p.y1 - 1;
        var w1 = p.y2 - p.y1;
        var w2 = p.y2 + p.y1;
        var w3 = ansYears - 100;
        var built = buildOptions(
          { text: ansYears + " 年", reason: "正確：跨西元前與西元後因沒有「西元 0 年」，相距年數 ＝ " + p.y2 + " ＋ " + Math.abs(p.y1) + " − 1 ＝ " + ansYears + " 年。" },
          [
            { text: w1 + " 年", reason: "錯誤：忘記西元紀年沒有「西元 0 年」，直接相加會多算 1 年。" },
            { text: w2 + " 年", reason: "錯誤：誤將西元後減去西元前數值而非相加。" },
            { text: w3 + " 年", reason: "錯誤：年代跨距計算少算一個世紀（100 年）。" }
          ],
          v
        );
        return {
          id: "jhso8-u1-gen3-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化・跨西元紀年歷史時間軸換算 [超綱延伸]",
          stem: "[超綱延伸] 歷史年表上標示兩大重要事件：" + p.e1 + " 與 " + p.e2 + "。已知西元紀年自西元前 1 年直接進入西元 1 年（無西元 0 年），請問這兩起事件精確相距多少年？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "西元前與西元後兩年份相距年數公式：|西元前年份| ＋ 西元後年份 − 1（扣除不存在的西元 0 年）。",
              "代入計算：" + Math.abs(p.y1) + " ＋ " + p.y2 + " − 1 ＝ " + ansYears + " 年。"
            ],
            conceptBasis: "[超綱延伸] 歷史年表跨越西元元年時須減去 1，避免多計不存在的西元 0 年。",
            formula: "相距年數 ＝ " + Math.abs(p.y1) + " ＋ " + p.y2 + " − 1 ＝ " + ansYears + " 年",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch2 (jh8-1-u2) 3 Generators ==================== */
    {
      id: "jhso8-u2-gen1",
      templateId: "jhso8-u2-gen1",
      unitId: "jh8-1-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var baseTemps = [26, 28, 30, 24, 27];
        var alts = [3500, 4000, 4500, 3000];
        var baseT = baseTemps[v % baseTemps.length];
        var alt = alts[Math.floor(v / 5) % alts.length];
        var drop = (alt / 1000) * 6;
        var ansT = Math.round((baseT - drop) * 10) / 10;
        var w1 = fmtNum(baseT + drop);
        var w2 = fmtNum(baseT - (alt / 1000) * 3);
        var w3 = fmtNum(drop);
        if (w2 === fmtNum(ansT)) w2 = fmtNum(ansT - 4);
        if (w3 === fmtNum(ansT) || w3 === w2) w3 = fmtNum(ansT + 6);
        var built = buildOptions(
          { text: fmtNum(ansT) + "°C", reason: "正確：高度上升 " + alt + " m，氣溫下降 (" + alt + " ÷ 1000) × 6 ＝ " + fmtNum(drop) + "°C，故高原氣溫 ≈ " + baseT + " − " + fmtNum(drop) + " ＝ " + fmtNum(ansT) + "°C。" },
          [
            { text: w1 + "°C", reason: "錯誤：海拔越高氣溫應越低，誤將溫差加上而非減去。" },
            { text: w2 + "°C", reason: "錯誤：對流層垂直遞減率約每上升 1000 公尺降 6°C，非降 3°C。" },
            { text: w3 + "°C", reason: "錯誤：這只是兩地之間的「溫差」，忘記由海平面氣溫扣除。" }
          ],
          v
        );
        return {
          id: "jhso8-u2-gen1-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・青藏高原氣溫垂直遞減",
          stem: "中國夏季北緯 30 度沿線的長江中下游平原（海拔近似 0 公尺）某日均溫為 " + baseT + "°C。若僅考慮海拔高度對氣溫的影響（每上升 1000 公尺氣溫約下降 6°C），則同緯度海拔 " + alt + " 公尺的青藏高原某地當日均溫約為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "計算高度差帶來的降溫幅度：ΔT ＝ (" + alt + " ÷ 1000) × 6 ＝ " + fmtNum(drop) + "°C。",
              "青藏高原氣溫 ＝ " + baseT + " − " + fmtNum(drop) + " ＝ " + fmtNum(ansT) + "°C。"
            ],
            conceptBasis: "青藏高原屬第一級階梯高地氣候，受海拔垂直遞減律影響，夏季氣溫遠低於同緯度東部平原。",
            formula: "T高原 ＝ " + baseT + " − (" + alt + "/1000)×6 ＝ " + fmtNum(ansT) + "°C",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u2-gen2",
      templateId: "jhso8-u2-gen2",
      unitId: "jh8-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var profiles = [
          { coastJan: 6, coastJul: 28, inJan: -14, inJul: 26 },
          { coastJan: 8, coastJul: 29, inJan: -12, inJul: 25 },
          { coastJan: 5, coastJul: 27, inJan: -15, inJul: 27 },
          { coastJan: 10, coastJul: 28, inJan: -10, inJul: 24 },
          { coastJan: 4, coastJul: 26, inJan: -16, inJul: 26 }
        ];
        var p = profiles[v % profiles.length];
        var rangeCoast = p.coastJul - p.coastJan;
        var rangeIn = p.inJul - p.inJan;
        var diffRange = rangeIn - rangeCoast;
        var ptsCoast = [
          [1, p.coastJan],
          [4, Math.round((p.coastJan + p.coastJul) / 2)],
          [7, p.coastJul],
          [10, Math.round((p.coastJan + p.coastJul) / 2) + 1]
        ];
        var ptsIn = [
          [1, p.inJan],
          [4, Math.round((p.inJan + p.inJul) / 2)],
          [7, p.inJul],
          [10, Math.round((p.inJan + p.inJul) / 2) - 1]
        ];
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "中國東南沿海甲城與西北內陸乙城季溫折線圖",
              xLabel: "月份",
              yLabel: "氣溫 (°C)",
              xMin: 1,
              xMax: 10,
              yMin: -20,
              yMax: 35,
              xTicks: [1, 4, 7, 10],
              yTicks: [-20, -10, 0, 10, 20, 30],
              series: [
                { name: "甲城（沿海季風）", color: "#2563eb", points: ptsCoast },
                { name: "乙城（內陸乾燥）", color: "#dc2626", points: ptsIn }
              ]
            })
          : "";
        var w1 = rangeIn;
        var w2 = rangeCoast;
        var w3 = Math.abs(p.coastJan - p.inJan);
        if (w3 === diffRange) w3 = diffRange + 6;
        var built = buildOptions(
          { text: diffRange + "°C", reason: "正確：由圖讀出乙城年溫差 ＝ " + p.inJul + " − (" + p.inJan + ") ＝ " + rangeIn + "°C；甲城年溫差 ＝ " + p.coastJul + " − " + p.coastJan + " ＝ " + rangeCoast + "°C；兩地年溫差相差 " + rangeIn + " − " + rangeCoast + " ＝ " + diffRange + "°C。" },
          [
            { text: w1 + "°C", reason: "錯誤：這是乙城單獨的年溫差，忘記減去甲城的年溫差。" },
            { text: w2 + "°C", reason: "錯誤：這是甲城單獨的年溫差，並非兩城年溫差之差。" },
            { text: w3 + "°C", reason: "錯誤：僅計算兩城一月氣溫差，未納入七月氣溫求完整年溫差。" }
          ],
          v
        );
        return {
          id: "jhso8-u2-gen2-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・沿海與內陸年溫差折線圖",
          stem: "下圖為中國東南沿海甲城與西北內陸乙城於 1、4、7、10 月的氣溫折線圖（年溫差以 7 月均溫減 1 月均溫計算）。請直接由圖讀取數據，計算「乙城年溫差比甲城年溫差大多少度」？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由圖讀出甲城 1 月 " + p.coastJan + "°C、7 月 " + p.coastJul + "°C → 甲城年溫差 ＝ " + rangeCoast + "°C。",
              "由圖讀出乙城 1 月 " + p.inJan + "°C、7 月 " + p.inJul + "°C → 乙城年溫差 ＝ " + rangeIn + "°C。",
              "兩城年溫差之差 ＝ " + rangeIn + " − " + rangeCoast + " ＝ " + diffRange + "°C（顯示內陸大陸性氣候年溫差顯著大於沿海）。"
            ],
            conceptBasis: "海陸比熱差異使西北內陸乾燥氣候年溫差遠大於受海洋調節的東部沿海。",
            formula: "Δ年溫差 ＝ " + rangeIn + " − " + rangeCoast + " ＝ " + diffRange + "°C",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u2-gen3",
      templateId: "jhso8-u2-gen3",
      unitId: "jh8-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var rainSets = [
          { gz: 1650, sh: 1150, bj: 580, ur: 220 },
          { gz: 1700, sh: 1200, bj: 600, ur: 250 },
          { gz: 1600, sh: 1100, bj: 550, ur: 200 },
          { gz: 1750, sh: 1250, bj: 620, ur: 240 },
          { gz: 1550, sh: 1050, bj: 560, ur: 210 }
        ];
        var r = rainSets[v % rainSets.length];
        var diff = r.gz - r.ur;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "中國四城市年降水量比較（mm）",
              yLabel: "年降水量 (mm)",
              yMax: 1800,
              bars: [
                { label: "廣州", value: r.gz, valueText: r.gz + "" },
                { label: "上海", value: r.sh, valueText: r.sh + "" },
                { label: "北京", value: r.bj, valueText: r.bj + "" },
                { label: "烏魯木齊", value: r.ur, valueText: r.ur + "" }
              ]
            })
          : "";
        var w1 = r.sh - r.bj;
        var w2 = r.gz - r.bj;
        var w3 = r.gz + r.ur;
        var built = buildOptions(
          { text: diff + " mm，呈現由東南沿海向西北內陸遞減", reason: "正確：由圖讀出廣州 " + r.gz + " mm、烏魯木齊 " + r.ur + " mm，兩地相差 " + diff + " mm，展現海洋水氣由東南向西北遞減規律。" },
          [
            { text: w1 + " mm，呈現由西北內陸向東南沿海遞減", reason: "錯誤：" + w1 + " mm 是上海與北京的雨量差，且空間遞減方向顛倒。" },
            { text: w2 + " mm，反映北京屬於青藏高地氣候區", reason: "錯誤：" + w2 + " mm 是廣州與北京的雨量差，且北京屬溫帶季風氣候。" },
            { text: w3 + " mm，反映中國內陸雨量多於沿海", reason: "錯誤：誤將兩城年雨量相加而非相減，且空間分布敘述相反。" }
          ],
          v
        );
        return {
          id: "jhso8-u2-gen3-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・中國年降水量空間分布",
          stem: "下圖為中國四座代表城市的年降水量柱狀圖。請直接由圖讀取數據，計算年雨量最高與最低兩座城市的年降水量差距，並指出中國年降水量的空間分布趨勢為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由圖讀出最高為廣州（" + r.gz + " mm），最低為烏魯木齊（" + r.ur + " mm）。",
              "兩地年雨量差距 ＝ " + r.gz + " − " + r.ur + " ＝ " + diff + " mm。",
              "受夏季東南季風與距海遠近影響，中國年降水量呈現「由東南沿海向西北內陸遞減」。"
            ],
            conceptBasis: "中國降水主要來自夏季海洋季風，故越深入西北內陸年雨量越少。",
            formula: "最大差距 ＝ " + r.gz + " − " + r.ur + " ＝ " + diff + " mm",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch3 (jh8-1-u3) 3 Generators ==================== */
    {
      id: "jhso8-u3-gen1",
      templateId: "jhso8-u3-gen1",
      unitId: "jh8-1-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var ages = [17, 18, 19, 20, 21, 16, 18, 22];
        var age = ages[v % ages.length];
        var ans, w1, w2, w3, reason;
        if (age < 18) {
          ans = "兩項皆不可投票（公投須滿 18 歲，公職選舉須滿 20 歲）";
          w1 = "僅可參加全國性公民投票，不可投縣市長選票";
          w2 = "僅可投縣市長選票，不可參加全國性公民投票";
          w3 = "兩項皆可投票，因國中畢業即具公民投票資格";
          reason = "正確：" + age + " 歲未滿 18 歲，既未達公投門檻（18 歲）亦未達憲法選舉權門檻（20 歲）。";
        } else if (age < 20) {
          ans = "僅可參加全國性公民投票，尚不能投縣市長選票";
          w1 = "兩項皆可投票，因民法滿 18 歲即同時享有憲法選舉權";
          w2 = "兩項皆不可投票，皆須年滿 20 歲";
          w3 = "僅可投縣市長選票，公投須滿 20 歲";
          reason = "正確：" + age + " 歲已滿 18 歲具公投權，但未滿憲法第 130 條規定之 20 歲公職選舉權。";
        } else {
          ans = "全國性公民投票與縣市長選舉兩項皆可投票";
          w1 = "僅可投縣市長選票，公投須滿 23 歲";
          w2 = "僅可參加公投，縣市長選舉須滿 23 歲";
          w3 = "兩項皆不可投票，須滿 25 歲才具投票權";
          reason = "正確：" + age + " 歲已同時符合公投權（18 歲）與公職選舉權（20 歲）法定年齡。";
        }
        var built = buildOptions(
          { text: ans, reason: reason },
          [
            { text: w1, reason: "錯誤：混淆我國現行公投權（18 歲）與公職人員選舉權（20 歲）門檻。" },
            { text: w2, reason: "錯誤：與我國憲法第 130 條及公民投票法之年齡規範不符。" },
            { text: w3, reason: "錯誤：法定投票年齡判讀錯誤（23 歲為多數公職被選舉權或國民法官門檻）。" }
          ],
          v
        );
        return {
          id: "jhso8-u3-gen1-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・公投 18 歲與選舉 20 歲判讀",
          stem: "戶籍設於高雄市已滿 3 年的國民小宇，今年剛好滿 " + age + " 歲。若今年底同時舉行「全國性公民投票」與「縣市長選舉」，依我國現行法規，小宇的投票資格為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "核對我國現行法定門檻：公民投票權 ＝ 18 歲；公職人員選舉權 ＝ 20 歲（憲法第 130 條）。",
              "比對小宇年齡 " + age + " 歲，確認其投票資格為：「" + ans + "」。"
            ],
            conceptBasis: "民法已下修 18 歲成年，公投權亦為 18 歲，但憲法公職選舉權目前仍為 20 歲。",
            formula: "公投權 ≧ 18 歲　｜　公職選舉權 ≧ 20 歲",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u3-gen2",
      templateId: "jhso8-u3-gen2",
      unitId: "jh8-1-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var elections = [
          { pA: 38, pB: 32, pC: 18, pD: 4, pE: 3 },
          { pA: 42, pB: 30, pC: 16, pD: 4, pE: 2 },
          { pA: 36, pB: 34, pC: 15, pD: 8, pE: 3 },
          { pA: 40, pB: 28, pC: 14, pD: 10, pE: 4 },
          { pA: 45, pB: 35, pC: 4, pD: 3, pE: 2 }
        ];
        var e = elections[v % elections.length];
        var arr = [e.pA, e.pB, e.pC, e.pD, e.pE];
        var passed = 0;
        var sumPassed = 0;
        for (var i = 0; i < arr.length; i++) {
          if (arr[i] >= 5) {
            passed++;
            sumPassed += arr[i];
          }
        }
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "某屆立法委員「政黨票」各黨得票率（%）",
              yLabel: "得票率 (%)",
              yMax: 50,
              bars: [
                { label: "甲黨", value: e.pA, valueText: e.pA + "%" },
                { label: "乙黨", value: e.pB, valueText: e.pB + "%" },
                { label: "丙黨", value: e.pC, valueText: e.pC + "%" },
                { label: "丁黨", value: e.pD, valueText: e.pD + "%" },
                { label: "戊黨", value: e.pE, valueText: e.pE + "%" }
              ]
            })
          : "";
        var w1 = (passed === 5 ? 4 : passed + 1) + " 個政黨（合計 " + (sumPassed + e.pE) + "%）";
        var w2 = (passed - 1) + " 個政黨（僅前兩大黨可分配）";
        var w3 = "5 個政黨（所有參選政黨皆可按比例分配）";
        var built = buildOptions(
          { text: passed + " 個政黨（過門檻政黨得票合計 " + sumPassed + "%）", reason: "正確：我國不分區政黨門檻為 5%，由圖讀出達 5% 以上共 " + passed + " 個政黨，合計得票率 " + sumPassed + "%。" },
          [
            { text: w1, reason: "錯誤：誤將未達 5% 門檻的政黨納入不分區席次分配。" },
            { text: w2, reason: "錯誤：漏計已跨越 5% 政黨門檻之政黨。" },
            { text: w3, reason: "錯誤：我國設有 5% 政黨門檻，未達門檻者不能分配不分區席次。" }
          ],
          v
        );
        return {
          id: "jhso8-u3-gen2-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・不分區政黨票 5% 門檻",
          stem: "下圖為我國某屆立法委員選舉五個主要政黨的「政黨票得票率」柱狀圖（其餘小黨皆未滿 2%）。依我國現行不分區立委席次分配規定，請問共有幾個政黨跨過門檻可參與 34 席不分區分配，且這些過門檻政黨的得票率合計為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "我國立法委員不分區政黨票法定門檻為「5%」。",
              "由柱狀圖逐一檢視：達 5% 以上者共有 " + passed + " 個政黨，其得票率加總 ＝ " + sumPassed + "%。"
            ],
            conceptBasis: "單一選區兩票制之政黨票須達 5% 以上才能參與 34 席不分區席次分配。",
            formula: "門檻 ≧ 5% → 合格政黨 " + passed + " 個，合計 " + sumPassed + "%",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u3-gen3",
      templateId: "jhso8-u3-gen3",
      unitId: "jh8-1-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var incomes = [70, 80, 90, 100, 110, 85, 95, 105];
        var inc = incomes[v % incomes.length];
        var tier1 = 50;
        var tax1 = tier1 * 0.05;
        var tax2 = (inc - tier1) * 0.12;
        var ansTax = Math.round((tax1 + tax2) * 100) / 100;
        var wrongFlatHigh = Math.round(inc * 0.12 * 100) / 100;
        var wrongFlatLow = Math.round(inc * 0.05 * 100) / 100;
        var wrongOnlyExcess = Math.round(tax2 * 100) / 100;
        var built = buildOptions(
          { text: fmtNum(ansTax) + " 萬元", reason: "正確：前 50 萬課 5%（2.5 萬）＋超額 " + (inc - 50) + " 萬課 12%（" + fmtNum(tax2) + " 萬）＝ " + fmtNum(ansTax) + " 萬元。" },
          [
            { text: fmtNum(wrongFlatHigh) + " 萬元", reason: "錯誤：誤將全部 " + inc + " 萬元直接乘以 12%，忽略超額累進分段計稅規則。" },
            { text: fmtNum(wrongFlatLow) + " 萬元", reason: "錯誤：誤將全部所得皆以最低稅率 5% 計算。" },
            { text: fmtNum(wrongOnlyExcess) + " 萬元", reason: "錯誤：僅算了超過 50 萬元部分的稅額，漏加第一級距的 2.5 萬元。" }
          ],
          v
        );
        return {
          id: "jhso8-u3-gen3-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化・超額累進所得稅分段計稅 [超綱延伸]",
          stem: "[超綱延伸] 假設某國綜合所得稅採分段超額累進稅率：所得淨額 50 萬元以下（含）稅率 5%，超過 50 萬元至 120 萬元部分稅率 12%。若陳小姐今年綜合所得淨額為 " + inc + " 萬元，則她應納所得稅額為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "第一級距（0～50 萬元）：50 × 5% ＝ 2.5 萬元。",
              "第二級距（超額 " + (inc - 50) + " 萬元）：" + (inc - 50) + " × 12% ＝ " + fmtNum(tax2) + " 萬元。",
              "總應納稅額 ＝ 2.5 ＋ " + fmtNum(tax2) + " ＝ " + fmtNum(ansTax) + " 萬元。"
            ],
            conceptBasis: "[超綱延伸] 量能課稅採超額累進，僅對超過門檻之超額部分課徵較高邊際稅率。",
            formula: "稅額 ＝ 50×5% ＋ (" + inc + "−50)×12% ＝ " + fmtNum(ansTax) + " 萬元",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    /* ==================== Ch4 (jh8-2-u1) 3 Generators ==================== */
    {
      id: "jhso8-u4-gen1",
      templateId: "jhso8-u4-gen1",
      unitId: "jh8-2-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var events = [
          {
            clue: "北宋四川商人因鐵錢沉重不便長途攜帶，印製世界上最早的紙幣，後由官府發行",
            ans: "交子",
            w: ["一條鞭法", "市舶司", "大明寶鈔"],
            basis: "北宋四川商業發達，誕生世界最早紙幣「交子」。"
          },
          {
            clue: "1842 年清廷戰敗後與英國簽訂中國近代第一個不平等條約，割讓香港島並開放五口通商",
            ans: "《南京條約》",
            w: ["《馬關條約》", "《辛丑條約》", "《北京條約》"],
            basis: "鴉片戰爭後中英簽訂《南京條約》，割香港島、賠款、五口通商與協定關稅。"
          },
          {
            clue: "1895 年清廷在甲午戰爭敗給日本，被迫割讓臺灣、澎湖並允許外人在通商口岸設廠",
            ans: "《馬關條約》",
            w: ["《南京條約》", "《辛丑條約》", "《天津條約》"],
            basis: "甲午戰敗簽訂《馬關條約》，割讓臺澎並宣告自強運動破產。"
          },
          {
            clue: "1405 至 1433 年明成祖派遣龐大官方艦隊七度遠航，最遠抵達非洲東岸，展現朝貢貿易國威",
            ans: "鄭和下西洋",
            w: ["張騫通西域", "玄奘西行取經", "馬可波羅東遊"],
            basis: "鄭和下西洋為明初官方朝貢遠航，並促成許多華人移居南洋。"
          },
          {
            clue: "1911 年 10 月武昌起義爆發，各省紛紛獨立，翌年元旦在南京建立亞洲第一個民主共和國",
            ans: "辛亥革命",
            w: ["戊戌維新", "自強運動", "義和團事件"],
            basis: "辛亥革命推翻滿清帝制，1912 年正式建立中華民國。"
          },
          {
            clue: "1915 年起陳獨秀、胡適高舉「民主」與「科學」大旗並提倡白話文，掀起思想文化啟蒙",
            ans: "新文化運動",
            w: ["自強運動", "大化革新", "攤丁入畝"],
            basis: "新文化運動推動近代中國從器物與制度進一步深化至思想文化改造。"
          }
        ];
        var item = events[v % events.length];
        var built = buildOptions(
          { text: item.ans, reason: "正確：" + item.basis },
          [
            { text: item.w[0], reason: "錯誤：該事件或制度與題幹所述歷史背景不符。" },
            { text: item.w[1], reason: "錯誤：年代或歷史內容與題幹線索不符。" },
            { text: item.w[2], reason: "錯誤：並非題幹所指的歷史事件或名詞。" }
          ],
          v
        );
        return {
          id: "jhso8-u4-gen1-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・宋元明清至民國關鍵史實",
          stem: "同學整理「宋代至民初歷史卡片」時，其中一張卡片的說明如下：「" + item.clue + "」。這張卡片的標題應填入下列何者？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "分析卡片關鍵線索：「" + item.clue + "」。",
              "對應宋代至近代東亞史實，確認正確標題為「" + item.ans + "」。"
            ],
            conceptBasis: item.basis,
            formula: "史實線索 → " + item.ans,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u4-gen2",
      templateId: "jhso8-u4-gen2",
      unitId: "jh8-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var seriesData = [
          { y1: 60, y2: 110, y3: 180, y4: 240 },
          { y1: 50, y2: 100, y3: 170, y4: 250 },
          { y1: 70, y2: 120, y3: 190, y4: 270 },
          { y1: 80, y2: 130, y3: 200, y4: 280 },
          { y1: 40, y2: 90, y3: 160, y4: 220 }
        ];
        var d = seriesData[v % seriesData.length];
        var growth = d.y4 - d.y1;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "16 世紀後半葉外來白銀流入明代推估趨勢（噸／年）",
              xLabel: "西元年份",
              yLabel: "年流入量 (噸)",
              xMin: 1550,
              xMax: 1610,
              yMin: 0,
              yMax: 300,
              xTicks: [1550, 1570, 1590, 1610],
              yTicks: [0, 100, 200, 300],
              series: [
                {
                  name: "白銀年流入量",
                  color: "#b45309",
                  points: [
                    [1550, d.y1],
                    [1570, d.y2],
                    [1590, d.y3],
                    [1610, d.y4]
                  ]
                }
              ]
            })
          : "";
        var w1 = d.y3 - d.y1;
        var w2 = d.y4 - d.y2;
        var w3 = d.y4 + d.y1;
        var built = buildOptions(
          { text: "增加 " + growth + " 噸／年，促成明代推行「一條鞭法」折銀繳稅", reason: "正確：由圖讀出 1550 年為 " + d.y1 + " 噸、1610 年為 " + d.y4 + " 噸，增加 " + d.y4 + " − " + d.y1 + " ＝ " + growth + " 噸／年，白銀充沛支撐張居正一條鞭法。" },
          [
            { text: "增加 " + w1 + " 噸／年，促成北宋四川發行交子紙幣", reason: "錯誤：" + w1 + " 噸為 1550 至 1590 年增幅，且交子發行於 11 世紀北宋。" },
            { text: "增加 " + w2 + " 噸／年，因鄭和船隊從美洲運回白銀", reason: "錯誤：" + w2 + " 噸為 1570 至 1610 年增幅，且鄭和並未航行至美洲。" },
            { text: "減少 " + growth + " 噸／年，導致清代爆發鴉片戰爭", reason: "錯誤：折線明顯呈現大幅上升趨勢，且鴉片戰爭發生於 19 世紀清代。" }
          ],
          v
        );
        return {
          id: "jhso8-u4-gen2-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・16 世紀美洲白銀流入明代",
          stem: "下圖為 1550 年至 1610 年間美洲與日本白銀透過跨洋貿易流入明朝中國的推估趨勢折線圖。請直接由圖讀取數據，計算 1610 年相較於 1550 年的年流入量變化，並選出這股白銀浪潮對明代稅制最直接的影響為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由折線圖讀出 1550 年流入量為 " + d.y1 + " 噸／年，1610 年上升至 " + d.y4 + " 噸／年。",
              "計算增幅：" + d.y4 + " − " + d.y1 + " ＝ 增加 " + growth + " 噸／年。",
              "因絲綢、瓷器與茶葉大量出口換回美洲與日本白銀，白銀供給充沛使張居正得以推行「一條鞭法」（賦役折銀繳納）。"
            ],
            conceptBasis: "16 世紀大航海時代全球白銀匯流中國，促成明清商品經濟繁榮與賦稅白銀化。",
            formula: "1610 年 − 1550 年 ＝ " + d.y4 + " − " + d.y1 + " ＝ ＋" + growth + " 噸／年",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u4-gen3",
      templateId: "jhso8-u4-gen3",
      unitId: "jh8-2-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var pairs = [
          { e1: "鴉片戰爭《南京條約》（1842 年）", y1: 1842, e2: "甲午戰爭《馬關條約》（1895 年）", y2: 1895 },
          { e1: "鴉片戰爭《南京條約》（1842 年）", y1: 1842, e2: "戊戌維新（1898 年）", y2: 1898 },
          { e1: "鴉片戰爭《南京條約》（1842 年）", y1: 1842, e2: "辛亥革命武昌起義（1911 年）", y2: 1911 },
          { e1: "甲午戰爭《馬關條約》（1895 年）", y1: 1895, e2: "五四愛國運動（1919 年）", y2: 1919 },
          { e1: "中華民國成立（1912 年）", y1: 1912, e2: "八年抗戰勝利（1945 年）", y2: 1945 }
        ];
        var p = pairs[v % pairs.length];
        var diff = p.y2 - p.y1;
        var built = buildOptions(
          { text: diff + " 年", reason: "正確：" + p.y2 + " − " + p.y1 + " ＝ " + diff + " 年。" },
          [
            { text: (diff + 10) + " 年", reason: "錯誤：年份相減多算了 10 年。" },
            { text: (diff - 5) + " 年", reason: "錯誤：年份相減少算了 5 年。" },
            { text: (diff + 1) + " 年", reason: "錯誤：兩事件皆在西元後，直接相減即可，不必加 1。" }
          ],
          v
        );
        return {
          id: "jhso8-u4-gen3-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化・近代東亞變局年代跨距 [超綱延伸]",
          stem: "[超綱延伸] 近代中國在列強衝擊下接連面臨重大轉折。請問從「" + p.e1 + "」到「" + p.e2 + "」，兩起歷史事件相隔多少年？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "兩起事件均位於西元紀年以後，直接以較晚年份減去較早年份。",
              "計算：" + p.y2 + " − " + p.y1 + " ＝ " + diff + " 年。"
            ],
            conceptBasis: "[超綱延伸] 掌握近代史關鍵年分（1842、1895、1898、1911、1919、1945）有助釐清因果脈絡。",
            formula: "相隔年數 ＝ " + p.y2 + " − " + p.y1 + " ＝ " + diff + " 年",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch5 (jh8-2-u2) 3 Generators ==================== */
    {
      id: "jhso8-u5-gen1",
      templateId: "jhso8-u5-gen1",
      unitId: "jh8-2-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var cases = [
          {
            desc: "位於環太平洋火山地震帶，黑潮與親潮交會造就豐富漁場，工業高度集中於太平洋沿岸",
            ans: "日本（東北亞）",
            w: ["印度（南亞）", "泰國（東南亞）", "新加坡（東南亞）"],
            basis: "日本多火山地震、寒暖流交會形成漁場，並仰賴太平洋沿岸海運發展臨海工業。"
          },
          {
            desc: "國土狹小卻扼守連通印度洋與太平洋的麻六甲海峽，成為亞洲首屈一指的轉口貿易與金融中心",
            ans: "新加坡（東南亞）",
            w: ["南韓（東北亞）", "巴基斯坦（南亞）", "北韓（東北亞）"],
            basis: "新加坡位於馬來半島南端，扼守麻六甲海峽黃金航道。"
          },
          {
            desc: "北有喜馬拉雅山阻擋冬季寒流，夏季吹西南季風，南部班加羅爾憑英語與理工優勢成為軟體外包矽谷",
            ans: "印度（南亞）",
            w: ["日本（東北亞）", "印尼（東南亞）", "越南（東南亞）"],
            basis: "印度受喜馬拉雅山與西南季風主導，班加羅爾為全球知名軟體外包重鎮。"
          },
          {
            desc: "赤道橫貫屬熱帶雨林氣候，島嶼多火山，殖民遺緒下成為全球最大棕櫚油與天然橡膠產地之一",
            ans: "印尼（東南亞南洋群島）",
            w: ["南韓（東北亞）", "蒙古（東亞內陸）", "印度（南亞）"],
            basis: "印尼地處南洋群島赤道雨林區，熱帶栽培業（油棕、橡膠）發達。"
          },
          {
            desc: "由大型財閥企業主導半導體記憶體、造船與汽車出口，並以影劇音樂韓流輸出文化軟實力，但正面臨全球最低生育率",
            ans: "南韓（東北亞）",
            w: ["菲律賓（東南亞）", "孟加拉（南亞）", "馬來西亞（東南亞）"],
            basis: "南韓以財閥高科技出口與文化產業聞名，並與日本同面臨嚴重少子化。"
          }
        ];
        var item = cases[v % cases.length];
        var built = buildOptions(
          { text: item.ans, reason: "正確：" + item.basis },
          [
            { text: item.w[0], reason: "錯誤：該國自然環境或產業特色與題幹描述不符。" },
            { text: item.w[1], reason: "錯誤：區域位置與經濟特徵皆與題幹線索不同。" },
            { text: item.w[2], reason: "錯誤：並非題幹所描述的亞洲國家。" }
          ],
          v
        );
        return {
          id: "jhso8-u5-gen1-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・亞洲區域地理特徵配對",
          stem: "旅遊地理節目介紹某亞洲國家：「" + item.desc + "」。請問節目正在介紹下列哪一個國家？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "鎖定關鍵自然與人文地理特徵：「" + item.desc + "」。",
              "比對東北亞、東南亞與南亞各國特色，確定為「" + item.ans + "」。"
            ],
            conceptBasis: item.basis,
            formula: "地理關鍵特徵 → " + item.ans,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u5-gen2",
      templateId: "jhso8-u5-gen2",
      unitId: "jh8-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var sets = [
          { jp: 29, kr: 19, vn: 9, ind: 7 },
          { jp: 30, kr: 20, vn: 10, ind: 7 },
          { jp: 28, kr: 18, vn: 9, ind: 6 },
          { jp: 31, kr: 21, vn: 11, ind: 8 },
          { jp: 29, kr: 20, vn: 8, ind: 7 }
        ];
        var s = sets[v % sets.length];
        var diff = s.jp - s.ind;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "亞洲四國 65 歲以上老年人口比率比較（%）",
              yLabel: "老年人口比率 (%)",
              yMax: 35,
              bars: [
                { label: "日本", value: s.jp, valueText: s.jp + "%" },
                { label: "南韓", value: s.kr, valueText: s.kr + "%" },
                { label: "越南", value: s.vn, valueText: s.vn + "%" },
                { label: "印度", value: s.ind, valueText: s.ind + "%" }
              ]
            })
          : "";
        var w1 = s.jp - s.kr;
        var w2 = s.kr - s.ind;
        var w3 = s.jp + s.ind;
        var built = buildOptions(
          { text: "相差 " + diff + " 個百分點，顯示東北亞高齡化嚴重而南亞仍具人口紅利", reason: "正確：由圖讀出日本 " + s.jp + "%、印度 " + s.ind + "%，相差 " + diff + " 個百分點，展現日韓老化與印度年輕勞動力對比。" },
          [
            { text: "相差 " + w1 + " 個百分點，顯示印度已率先進入超高齡社會", reason: "錯誤：" + w1 + " 個百分點是日本與南韓的差距，且印度老年比率最低，未進入超高齡社會。" },
            { text: "相差 " + w2 + " 個百分點，顯示日本勞動力供給最為充沛", reason: "錯誤：" + w2 + " 個百分點是南韓與印度的差距，且日本老年比率最高、勞動力短缺嚴重。" },
            { text: "相差 " + w3 + " 個百分點，顯示越南與印度老年人口超過半數", reason: "錯誤：誤將日印兩國比率相加而非相減，且越印老年人口皆遠低於半數。" }
          ],
          v
        );
        return {
          id: "jhso8-u5-gen2-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・亞洲各國高齡化與人口紅利",
          stem: "下圖為亞洲四國 65 歲以上老年人口占總人口比率的柱狀圖（達 20% 以上即為超高齡社會）。請直接由圖讀取數據，計算老年人口比率最高與最低兩國相差多少個百分點，並判斷此數據反映的區域人口結構意義為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由柱狀圖讀出最高為日本（" + s.jp + "%），最低為印度（" + s.ind + "%）。",
              "計算差距：" + s.jp + "% − " + s.ind + "% ＝ 相差 " + diff + " 個百分點。",
              "此對比說明東北亞（日韓）正面臨嚴重少子高齡化與缺工，而東南亞（越南）與南亞（印度）擁有年輕人口紅利，成為全球製造與服務業新據點。"
            ],
            conceptBasis: "人口結構差異驅動亞洲跨國產業移轉與移工流動。",
            formula: "日本 − 印度 ＝ " + s.jp + "% − " + s.ind + "% ＝ " + diff + " 個百分點",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u5-gen3",
      templateId: "jhso8-u5-gen3",
      unitId: "jh8-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var revSets = [
          { us: 56, eu: 26, ap: 12, oth: 6 },
          { us: 58, eu: 24, ap: 11, oth: 7 },
          { us: 54, eu: 28, ap: 12, oth: 6 },
          { us: 60, eu: 22, ap: 13, oth: 5 },
          { us: 55, eu: 25, ap: 14, oth: 6 }
        ];
        var r = revSets[v % revSets.length];
        var sumTop2 = r.us + r.eu;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "印度班加羅爾軟體外包出口市場占比（%）",
              yLabel: "營收占比 (%)",
              yMax: 70,
              bars: [
                { label: "北美", value: r.us, valueText: r.us + "%" },
                { label: "歐洲", value: r.eu, valueText: r.eu + "%" },
                { label: "亞太", value: r.ap, valueText: r.ap + "%" },
                { label: "其他", value: r.oth, valueText: r.oth + "%" }
              ]
            })
          : "";
        var w1 = r.us - r.eu;
        var w2 = r.ap + r.oth;
        var w3 = r.us + r.ap;
        var built = buildOptions(
          { text: "合計占 " + sumTop2 + "%，受惠於英語優勢與和歐美的時差互補", reason: "正確：由圖讀出北美 " + r.us + "%＋歐洲 " + r.eu + "% ＝ " + sumTop2 + "%，英語普及與時差接力是印度稱霸歐美外包市場的主因。" },
          [
            { text: "合計占 " + w1 + "%，主要仰賴麻六甲海峽貨櫃海運出口", reason: "錯誤：" + w1 + "% 是北美減歐洲的差值，且軟體透過網路傳輸非海運。" },
            { text: "合計占 " + w2 + "%，反映印度外包市場完全集中於亞太地區", reason: "錯誤：" + w2 + "% 是亞太與其他地區合計，顯著低於歐美占比。" },
            { text: "合計占 " + w3 + "%，因印度與北美位於完全相同的時區", reason: "錯誤：" + w3 + "% 是北美與亞太合計，且印度與北美時差約 10–12 小時（互補而非相同）。" }
          ],
          v
        );
        return {
          id: "jhso8-u5-gen3-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・印度班加羅爾軟體外包市場",
          stem: "下圖為印度「班加羅爾」軟體外包服務業的全球主要出口市場營收占比柱狀圖。請直接由圖讀取數據，計算前兩大出口市場（北美與歐洲）合計占總營收的百分比，並選出印度能主導這些市場的核心優勢為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由圖讀出北美占 " + r.us + "%，歐洲占 " + r.eu + "%。",
              "兩大市場營收占比加總 ＝ " + r.us + "% ＋ " + r.eu + "% ＝ " + sumTop2 + "%。",
              "印度受英國殖民影響英語能力佳，加上龐大理工軟體人才與歐美日夜時差接力，使其成為歐美企業軟體外包首選。"
            ],
            conceptBasis: "班加羅爾「印度矽谷」憑藉英語、理工人才、薪資與時差互補，高度服務歐美科技市場。",
            formula: "北美 ＋ 歐洲 ＝ " + r.us + "% ＋ " + r.eu + "% ＝ " + sumTop2 + "%",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch6 (jh8-2-u3) 3 Generators ==================== */
    {
      id: "jhso8-u6-gen1",
      templateId: "jhso8-u6-gen1",
      unitId: "jh8-2-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var cases = [
          {
            age: 6,
            ans: "民法屬無行為能力人；刑法未滿 14 歲不罰",
            w: [
              "民法屬限制行為能力人；刑法得減輕其刑",
              "民法屬完全行為能力人；刑法負完全責任",
              "民法屬無行為能力人；刑法負完全責任"
            ],
            reason: "未滿 7 歲在民法為無行為能力人；未滿 14 歲在刑法不罰。"
          },
          {
            age: 13,
            ans: "民法屬限制行為能力人；刑法未滿 14 歲不罰（適用少事法保護處分）",
            w: [
              "民法屬無行為能力人；刑法得減輕其刑",
              "民法屬完全行為能力人；刑法未滿 14 歲不罰",
              "民法屬限制行為能力人；刑法負完全刑事責任"
            ],
            reason: "13 歲介於 7–17 歲為民法限制行為能力人；未滿 14 歲刑法不罰，12–17 歲適用少事法。"
          },
          {
            age: 16,
            ans: "民法屬限制行為能力人；刑法為限制責任能力（得減輕其刑，優先適用少事法）",
            w: [
              "民法屬完全行為能力人；刑法未滿 14 歲不罰",
              "民法屬無行為能力人；刑法負完全刑事責任",
              "民法屬完全行為能力人；刑法負完全刑事責任"
            ],
            reason: "16 歲為民法限制行為能力人（7–17 歲），刑法 14–17 歲得減輕其刑且適用少事法。"
          },
          {
            age: 18,
            ans: "民法已成年屬完全行為能力人；刑法負完全刑事責任",
            w: [
              "民法仍屬限制行為能力人（須滿 20 歲）；刑法得減輕其刑",
              "民法屬完全行為能力人；刑法未滿 20 歲得減輕其刑",
              "民法屬限制行為能力人；刑法不罰"
            ],
            reason: "2023 年起台灣民法滿 18 歲即成年（完全行為能力），刑法滿 18 歲亦負完全刑事責任！"
          },
          {
            age: 19,
            ans: "民法已成年屬完全行為能力人；刑法負完全刑事責任",
            w: [
              "民法未滿 20 歲屬限制行為能力人；刑法負完全刑事責任",
              "民法屬完全行為能力人；刑法仍適用少年事件處理法",
              "民法屬無行為能力人；刑法得減輕其刑"
            ],
            reason: "19 歲已滿 18 歲，依現行法規民法與刑法皆為完全能力／完全責任（僅憲法選舉權須滿 20 歲）。"
          }
        ];
        var c = cases[v % cases.length];
        var built = buildOptions(
          { text: c.ans, reason: "正確：" + c.reason },
          [
            { text: c.w[0], reason: "錯誤：誤用舊制 20 歲成年或混淆民刑法年齡門檻。" },
            { text: c.w[1], reason: "錯誤：民法（7／18 歲）或刑法（14／18 歲）分界判讀錯誤。" },
            { text: c.w[2], reason: "錯誤：與現行民法第 12–13 條及刑法第 18 條規定不符。" }
          ],
          v
        );
        return {
          id: "jhso8-u6-gen1-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・台灣最新民法 18 歲與刑法年齡責任",
          stem: "依我國 2023 年施行之現行《民法》與《刑法》規定，一名現年「" + c.age + " 歲」（未受監護或輔助宣告）的國民，在民法行為能力與刑法刑事責任上的法定身分分別為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "民法行為能力（2023 最新）：未滿 7 歲無行為能力、7–17 歲限制行為能力、滿 18 歲成年為完全行為能力。",
              "刑法責任能力：未滿 14 歲不罰、14–17 歲得減輕其刑、滿 18 歲負完全刑事責任。",
              "綜合判定 " + c.age + " 歲為：「" + c.ans + "」。"
            ],
            conceptBasis: "精準區辨民法（7／18 歲）與刑法（14／18 歲）的責任年齡分界。",
            formula: c.age + " 歲 → " + c.ans,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u6-gen2",
      templateId: "jhso8-u6-gen2",
      unitId: "jh8-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var counts = [
          { warn: 140, prob: 220, place: 30, reform: 10 },
          { warn: 160, prob: 200, place: 25, reform: 15 },
          { warn: 150, prob: 230, place: 40, reform: 20 },
          { warn: 120, prob: 240, place: 30, reform: 10 },
          { warn: 180, prob: 220, place: 35, reform: 15 }
        ];
        var c = counts[v % counts.length];
        var total = c.warn + c.prob + c.place + c.reform;
        var nonCustodial = c.warn + c.prob;
        var pct = Math.round((nonCustodial / total) * 1000) / 10;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "某地方法院少年保護處分年度裁定件數（件）",
              yLabel: "裁定件數 (件)",
              yMax: 260,
              bars: [
                { label: "訓誡", value: c.warn, valueText: c.warn + "" },
                { label: "保護管束", value: c.prob, valueText: c.prob + "" },
                { label: "安置輔導", value: c.place, valueText: c.place + "" },
                { label: "感化教育", value: c.reform, valueText: c.reform + "" }
              ]
            })
          : "";
        var w1 = c.place + c.reform;
        var w2 = c.prob;
        var w3 = total;
        var built = buildOptions(
          { text: nonCustodial + " 件（占全部 " + fmtNum(pct) + "%），展現以社區輔導代替機構監禁精神", reason: "正確：由圖讀出訓誡 " + c.warn + " 件＋保護管束 " + c.prob + " 件 ＝ " + nonCustodial + " 件，占總件數 " + total + " 件之 " + fmtNum(pct) + "%。" },
          [
            { text: w1 + " 件，顯示少年法院一律將觸法少年送入感化教育", reason: "錯誤：" + w1 + " 件是安置輔導與感化教育合計，占比遠低於社區處遇。" },
            { text: w2 + " 件，僅統計保護管束而漏計訓誡件數", reason: "錯誤：漏加「訓誡」之 " + c.warn + " 件。" },
            { text: w3 + " 件，將所有四類保護處分全部計入", reason: "錯誤：" + w3 + " 件為全部四類處分總和，未扣除安置輔導與感化教育。" }
          ],
          v
        );
        return {
          id: "jhso8-u6-gen2-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化讀圖・少年保護處分統計判讀",
          stem: "下圖為某地方法院某年度依《少年事件處理法》裁定各類「保護處分」的件數柱狀圖。請直接由圖讀取數據，計算讓少年留在家庭與社區接受輔導的「訓誡＋保護管束」合計件數，並說明其反映的立法精神為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由柱狀圖讀出：訓誡 " + c.warn + " 件、保護管束 " + c.prob + " 件、安置輔導 " + c.place + " 件、感化教育 " + c.reform + " 件，總計 " + total + " 件。",
              "「訓誡＋保護管束」合計 ＝ " + c.warn + " ＋ " + c.prob + " ＝ " + nonCustodial + " 件，占比 ＝ (" + nonCustodial + " ÷ " + total + ") × 100% ＝ " + fmtNum(pct) + "%。",
              "絕大多數採非機構式社區輔導，充分落實少事法「保護優先、教育矯治」精神。"
            ],
            conceptBasis: "少年事件處理法以輕度社區輔導為主，感化教育僅為最後手段。",
            formula: "訓誡 ＋ 保護管束 ＝ " + c.warn + " ＋ " + c.prob + " ＝ " + nonCustodial + " 件（" + fmtNum(pct) + "%）",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhso8-u6-gen3",
      templateId: "jhso8-u6-gen3",
      unitId: "jh8-2-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var scenarios = [
          {
            act: "阿哲騎機車闖紅燈且未戴安全帽，遭警察攔查開單",
            ans: "僅須負擔行政責任（處以罰鍰），不構成刑事犯罪",
            w: [
              "須負擔刑事責任（處以罰金並留前科）",
              "須負擔民事賠償責任給警察局",
              "須交由國民法官合議庭公開審理"
            ],
            basis: "單純違反交通規則未肇事傷人，屬違反行政法，由行政機關處以「罰鍰」。"
          },
          {
            act: "小美與房東簽訂一年租屋契約，住滿三個月後無故毀損家具並拒絕賠償",
            ans: "屬於民事責任（契約與侵權損害賠償），可透過和解、調解或民事訴訟處理",
            w: [
              "屬於行政責任，應由環保局開立罰鍰",
              "屬於重罪刑事責任，由檢察官自動提起公訴",
              "違反憲法最高位階，應直接聲請憲法法庭裁判"
            ],
            basis: "租屋違約與財物賠償為私人間權利義務糾紛，屬民事責任。"
          },
          {
            act: "年滿 25 歲且設籍臺北滿 2 年的林老師收到地方法院通知，被隨機抽選進入國民法官候選名單",
            ans: "符合《國民法官法》年滿 23 歲且居住滿 4 個月資格，有機會與 3 位職業法官合審重大刑案",
            w: [
              "不符資格，因為國民法官須年滿 30 歲且具律師執照",
              "符合資格，且將由 9 位國民法官獨立審理租屋民事訴訟",
              "不符資格，因為教師依憲法完全禁止參與國民法官選任"
            ],
            basis: "年滿 23 歲且居住滿 4 個月之一般國民具國民法官資格，6 名國民法官與 3 名職業法官共同審理重大刑案。"
          },
          {
            act: "工廠偷排含重金屬毒廢水致下游農田枯死，遭環保局裁罰、檢察官起訴且農民求償",
            ans: "同時成立行政責任（罰鍰）、刑事責任（徒刑／罰金）與民事責任（損害賠償）",
            w: [
              "環保局開罰後即不得再追究刑事與民事責任",
              "只要賠償農民民事損失即可撤銷環保局罰鍰與刑責",
              "三者皆屬於行政責任，全由鄉鎮市調解委員會裁定"
            ],
            basis: "同一違法行為可同時觸發行政、刑事、民事三種獨立責任。"
          }
        ];
        var s = scenarios[v % scenarios.length];
        var built = buildOptions(
          { text: s.ans, reason: "正確：" + s.basis },
          [
            { text: s.w[0], reason: "錯誤：混淆行政罰鍰、刑事罰金與民事賠償之適用範圍或國民法官門檻。" },
            { text: s.w[1], reason: "錯誤：法律責任類型或司法程序判讀錯誤。" },
            { text: s.w[2], reason: "錯誤：與我國現行法律體系與司法新制規定不符。" }
          ],
          v
        );
        return {
          id: "jhso8-u6-gen3-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化・民刑行政責任與司法新制 [超綱延伸]",
          stem: "[超綱延伸] 請運用我國現行法律位階、民刑行政三責任與司法新制觀念，判斷下列情境的正確法律評價：「" + s.act + "」？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "分析情境涉及的法規範屬性（私法民事、公法行政、刑法或國民法官法）。",
              "核對法規要件，確認正確法律評價為：「" + s.ans + "」。"
            ],
            conceptBasis: "[超綱延伸] " + s.basis,
            formula: "情境解析 → " + s.ans,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    }
  ];

  /* ==================== 36 Original Static Questions (6 per unit) ==================== */
  var staticByUnit = {
    "jh8-1-u1": [
      {
        id: "jhso8-u1-s1",
        unitId: "jh8-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・商代甲骨文與青銅器",
        stem: "考古學家在河南安陽殷墟遺址發掘出大量刻有文字的龜甲與獸骨，文字內容多記載王室祭祀祖先、占卜戰爭勝負、祈求農作豐收與天氣晴雨。這批出土文物最能證實下列哪一朝代的宗教與政治文化？",
        options: [
          { label: "A", text: "商代" },
          { label: "B", text: "秦代" },
          { label: "C", text: "唐代" },
          { label: "D", text: "宋代" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "河南安陽殷墟為商代後期都城遺址，出土的龜甲獸骨文字即為「甲骨文」。",
            "商代統治者凡事占卜問神，甲骨文為中國目前發現最早的成熟文字系統。"
          ],
          conceptBasis: "商代盛行占卜與青銅鑄造，留下珍貴的甲骨文史料。",
          formula: "安陽殷墟 ＋ 占卜龜甲獸骨 ＝ 商代甲骨文",
          optionAnalysis: {
            A: "正確：殷墟甲骨文是商代王室占卜紀錄與青銅文明代表。",
            B: "錯誤：秦代統一文字為小篆，書寫於竹簡木牘。",
            C: "錯誤：唐代紙張與雕版印刷已普及。",
            D: "錯誤：宋代已有活字印刷術，遠晚於甲骨文時代。"
          }
        }
      },
      {
        id: "jhso8-u1-s2",
        unitId: "jh8-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・秦始皇統一度量衡與文字",
        stem: "秦始皇滅六國後，發現各地原本流通的刀幣、布幣、蟻鼻錢形制不一，連尺的長短、升斗容量與文字寫法都各自不同，嚴重阻礙中央徵稅與跨區貿易。為解決此問題，秦朝採取何種措施？",
        options: [
          { label: "A", text: "尊重六國舊俗，允許各郡縣自行鑄造貨幣" },
          { label: "B", text: "統一以小篆為標準文字、半兩錢為法定貨幣並統一度量衡" },
          { label: "C", text: "立即發行紙幣交子取代所有金屬貨幣" },
          { label: "D", text: "改行封建制度，將收稅權全數下放諸侯" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "秦始皇建立大一統帝國後推行「書同文、車同軌」、統一貨幣（圓形方孔半兩錢）與度量衡。",
            "此舉大幅降低跨區交易與行政溝通成本，奠定中華文化統一基礎。"
          ],
          conceptBasis: "秦朝透過統一文字、貨幣與度量衡強化中央集權與經濟整合。",
          formula: "秦統一措施：小篆 ＋ 半兩錢 ＋ 統一度量衡",
          optionAnalysis: {
            A: "錯誤：秦朝廢除六國舊幣，收歸中央統一鑄幣。",
            B: "正確：完全符合秦始皇統一文字、貨幣與度量衡的史實。",
            C: "錯誤：交子紙幣遲至北宋四川才出現。",
            D: "錯誤：秦朝是「廢封建、行郡縣」，而非改行封建。"
          }
        }
      },
      {
        id: "jhso8-u1-s3",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・東漢造紙術與知識傳播",
        stem: "西漢以前，人們多將文字寫在笨重的竹簡或昂貴的絲帛上，導致書籍難以大量流傳。直到東漢時期，一位宦官利用樹皮、麻頭、破布與舊漁網改良造紙技術，製出輕便廉價的紙張，大幅促進學術普及。這位人物是誰？",
        options: [
          { label: "A", text: "司馬遷" },
          { label: "B", text: "蔡倫" },
          { label: "C", text: "畢昇" },
          { label: "D", text: "張衡" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "東漢蔡倫總結前人經驗改良造紙術，製成質輕價廉的「蔡侯紙」，後經絲路傳至阿拉伯與歐洲。",
            "紙張普及大幅降低知識保存與教育門檻。"
          ],
          conceptBasis: "東漢蔡倫改進造紙術，是中國古代影響全球文明傳播的重要發明。",
          formula: "東漢 ＋ 改良造紙術（樹皮麻頭破布）＝ 蔡倫",
          optionAnalysis: {
            A: "錯誤：司馬遷為西漢史學家，著《史記》。",
            B: "正確：東漢蔡倫改良造紙術，促成紙張廣泛應用。",
            C: "錯誤：畢昇為北宋人物，發明膠泥活字印刷術。",
            D: "錯誤：張衡為東漢科學家，發明候風地動儀。"
          }
        }
      },
      {
        id: "jhso8-u1-s4",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・魏晉江南開發原因",
        stem: "西晉末年永嘉之禍後，長江流域原本「地廣人稀、刀耕火種」的景象在東晉南朝逐漸轉變為農田廣布、商業興盛的富庶之地。促成這段時期江南經濟快速開發的最主要人力與技術因素為何？",
        options: [
          { label: "A", text: "大批躲避戰亂的北方漢人南遷，帶來充沛勞動力與先進農耕技術" },
          { label: "B", text: "隋煬帝在東晉時期提前開鑿大運河直通杭州" },
          { label: "C", text: "歐洲商人透過大航海帶來美洲番薯與玉米" },
          { label: "D", text: "北魏孝文帝將首都南遷至建康大力投資" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "永嘉之禍後北方戰亂頻仍，大量中原人口南遷（衣冠南渡），補充南方勞動力並引進牛耕與水利技術。",
            "配合江南原本優越的溫暖濕潤氣候，促成江南大規模開發。"
          ],
          conceptBasis: "北方人口南遷帶來技術與勞動力，是魏晉南北朝江南開發的核心推力。",
          formula: "永嘉南遷（勞力＋技術）＋ 南方氣候優越 → 江南開發",
          optionAnalysis: {
            A: "正確：北人南遷補充人力並傳入先進農技，直接推動江南繁榮。",
            B: "錯誤：大運河開鑿於隋代，晚於東晉南朝數百年。",
            C: "錯誤：美洲番薯與玉米是在 16 世紀明代後期才傳入中國。",
            D: "錯誤：北魏孝文帝是遷都洛陽（仍在北方），未遷至建康。"
          }
        }
      },
      {
        id: "jhso8-u1-s5",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・隋唐大運河經濟功能",
        stem: "唐代詩人皮日休曾評論隋煬帝開鑿的大運河：「盡道隋亡為此河，至今千里賴通波。若無水殿龍舟事，共禹論功不較多。」詩人高度肯定大運河的歷史功績，最主要是因為它發揮了何種關鍵功能？",
        options: [
          { label: "A", text: "有效阻擋北方匈奴與蒙古騎兵南下長安" },
          { label: "B", text: "打通南北水運動脈，將江南豐富糧食與物資運往北方政治中心" },
          { label: "C", text: "直接連通長安與羅馬帝國的海上絲路" },
          { label: "D", text: "徹底取代黃河與長江成為中國唯一灌溉水源" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "魏晉以後經濟重心逐漸南移，但隋唐政治與軍事重心仍在北方（長安、洛陽、邊防）。",
            "大運河以洛陽為中心連結海河、黃河、淮河、長江、錢塘江，大幅降低江南糧食北運的運費成本。"
          ],
          conceptBasis: "隋代大運河成為唐宋帝國維繫南北經濟與政治統一的交通命脈。",
          formula: "南方經濟糧倉 ＋ 大運河水運 → 支撐北方政治軍事中心",
          optionAnalysis: {
            A: "錯誤：防禦北方游牧民族主要是長城而非大運河。",
            B: "正確：大運河串聯南北水系，是江南糧食北運的經濟命脈。",
            C: "錯誤：大運河為中國境內南北向內河運河，非通往羅馬的海路。",
            D: "錯誤：大運河連結既有五大水系，並未取代長江與黃河灌溉功能。"
          }
        }
      },
      {
        id: "jhso8-u1-s6",
        unitId: "jh8-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "會考素養・唐代開放胡風與文化自信 [超綱延伸]",
        stem: "[超綱延伸] 盛唐首都長安城內，不僅可見波斯與大食（阿拉伯）商人開設的酒肆、胡姬起舞，皇室與仕女亦流行穿胡服、騎馬打馬球，景教（基督教一支）、祆教與伊斯蘭教清真寺皆能並存於坊市之間。這種氣象最能體現盛唐何種歷史特質？",
        options: [
          { label: "A", text: "實行嚴格海禁與閉關鎖國，禁止外國宗教傳入" },
          { label: "B", text: "承襲南北朝胡漢融合背景，展現高度開放包容的國際大都會氣度" },
          { label: "C", text: "因軍事積弱不振而被迫接受波斯帝國殖民統治" },
          { label: "D", text: "徹底廢棄儒家科舉與漢字，全面改用阿拉伯文施政" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "唐朝皇室本身具胡漢融合血統，國力強盛且交通四通八達（陸上絲路與海上貿易）。",
            "長安胡風盛行與多元宗教並存，充分反映盛唐自信開放的文化包容力。"
          ],
          conceptBasis: "[超綱延伸] 盛唐文化是在魏晉胡漢融合基礎上，廣泛吸收中亞、西亞與印度文明所成就的世界級帝國文化。",
          formula: "胡漢融合 ＋ 絲路暢通 → 開放多元的盛唐長安",
          optionAnalysis: {
            A: "錯誤：海禁與一口通商是明清時期的政策，盛唐高度開放。",
            B: "正確：多元族群與宗教並存展現盛唐強大的文化包容與國際地位。",
            C: "錯誤：盛唐國力鼎盛（天可汗），並未受波斯殖民。",
            D: "錯誤：唐代仍以漢字、儒家典籍與律令為核心，同時兼容外來文化。"
          }
        }
      }
    ],

    "jh8-1-u2": [
      {
        id: "jhso8-u2-s1",
        unitId: "jh8-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・中國三大平原與農業",
        stem: "中國第三級階梯分布著東北平原、華北平原與長江中下游平原三大農業核心區。其中哪一座平原位於秦嶺—淮河以南，河湖密布、氣候暖濕，素有「魚米之鄉」美譽？",
        options: [
          { label: "A", text: "東北平原" },
          { label: "B", text: "華北平原" },
          { label: "C", text: "長江中下游平原" },
          { label: "D", text: "塔里木盆地" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "「魚米之鄉」指盛產稻米與淡水漁獲的溫暖濕潤水鄉平原。",
            "長江中下游平原位於秦嶺—淮河以南，屬副熱帶季風氣候且湖泊河網密布。"
          ],
          conceptBasis: "長江中下游平原水熱充足、河湖縱橫，為中國著名魚米之鄉。",
          formula: "秦嶺—淮河以南 ＋ 水鄉稻作 ＝ 長江中下游平原",
          optionAnalysis: {
            A: "錯誤：東北平原緯度高冬季酷寒，盛產春小麥、大豆與玉米（黑土）。",
            B: "錯誤：華北平原屬溫帶季風，以冬小麥與棉花為主且水資源較缺。",
            C: "正確：長江中下游平原河網密集，稻米與淡水漁業發達。",
            D: "錯誤：塔里木盆地位於第二級階梯新疆，屬乾燥沙漠盆地。"
          }
        }
      },
      {
        id: "jhso8-u2-s2",
        unitId: "jh8-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・西北乾燥區坎兒井智慧",
        stem: "新疆吐魯番窪地夏季酷熱乾燥、年降水量不到 20 毫米，但當地葡萄與哈密瓜卻異常香甜。先民為了將天山融雪水引入綠洲農田並避免烈日強烈蒸發，特別興建了哪一種地下引水工程？",
        options: [
          { label: "A", text: "三峽大壩" },
          { label: "B", text: "坎兒井" },
          { label: "C", text: "京杭大運河" },
          { label: "D", text: "南水北調東線" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "新疆盆地夏季氣溫極高、蒸發強烈，若以露天水渠引雪水會大量蒸發散失。",
            "先民順著山麓沖積扇坡度挖掘地下暗渠「坎兒井」，大幅減少蒸發以維持綠洲農業。"
          ],
          conceptBasis: "坎兒井是乾燥區因地制宜、防止融雪水蒸發的經典水利工程。",
          formula: "天山融雪 ＋ 地下暗渠減少蒸發 ＝ 坎兒井",
          optionAnalysis: {
            A: "錯誤：三峽大壩位於長江上中游交界，用於防洪與水力發電。",
            B: "正確：坎兒井為新疆吐魯番著名的地下引水灌溉系統。",
            C: "錯誤：大運河位於中國東部季風區，為南北航運運河。",
            D: "錯誤：南水北調是將長江水北送華北平原的現代大型工程。"
          }
        }
      },
      {
        id: "jhso8-u2-s3",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・長江圍湖造田與防洪",
        stem: "過去數十年間，長江中游的洞庭湖與鄱陽湖因周邊農民大規模「圍湖造田」，湖泊面積大幅縮減近半。此人類活動在夏季豪雨來臨時，最直接導致哪一項災害風險急遽升高？",
        options: [
          { label: "A", text: "湖泊調節與蓄洪能力減弱，引發嚴重洪澇災害" },
          { label: "B", text: "導致長江冬季全面結冰，船隻無法通行" },
          { label: "C", text: "引發強烈沙塵暴侵襲珠江三角洲" },
          { label: "D", text: "使長江中下游轉變為乾燥沙漠氣候" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "洞庭湖、鄱陽湖猶如長江中游的天然蓄水池，汛期可容納洪水、枯水期補注河水。",
            "圍湖造田使湖盆容積銳減，洪水無處宣洩便直接衝擊沿岸城鎮，故現代推行「退田還湖」。"
          ],
          conceptBasis: "湖泊具調節洪峰功能，圍湖造田削弱蓄洪力而加劇長江洪患。",
          formula: "圍湖造田 → 湖面縮小 → 蓄洪力降 → 夏季洪患加劇",
          optionAnalysis: {
            A: "正確：湖泊蓄洪空間減少直接推高長江中下游洪災水位。",
            B: "錯誤：長江位於秦嶺—淮河以南，冬季不結冰。",
            C: "錯誤：沙塵暴主要源自西北乾燥區與內蒙古荒漠化。",
            D: "錯誤：長江中下游仍受夏季季風影響，不會因圍湖造田變沙漠。"
          }
        }
      },
      {
        id: "jhso8-u2-s4",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・深圳經濟特區區位優勢",
        stem: "1980 年中國在東南沿海設立首批經濟特區，其中原本僅是小漁村的「深圳」在短短數十年間蛻變為世界級科技創新與金融大城。深圳在改革開放初期能迅速吸引外資設廠，除了政策減稅與充沛廉價勞工外，最關鍵的地理鄰近優勢為何？",
        options: [
          { label: "A", text: "緊鄰香港，便於承接香港的資金、管理技術與國際海運貿易網絡" },
          { label: "B", text: "位於塔里木盆地中心，蘊藏全國最大油田" },
          { label: "C", text: "緊鄰青藏鐵路起點，專責出口牦牛毛製品" },
          { label: "D", text: "位於黃河出海口，便於向歐洲內陸輸送煤炭" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "深圳位於廣東省珠江口東岸，與國際金融貿易中心香港僅一河之隔。",
            "改革開放初期形成「前店後廠」模式：香港負責接單、融資與出口，深圳與珠三角負責製造加工。"
          ],
          conceptBasis: "深圳鄰近香港的絕佳區位，是珠江三角洲經濟騰飛的關鍵推手。",
          formula: "深圳經濟特區 ＝ 鄰近香港（資金技術）＋ 政策優惠 ＋ 廉價勞工",
          optionAnalysis: {
            A: "正確：緊鄰香港使深圳成為承接外資與國際貿易的首站。",
            B: "錯誤：深圳位於廣東東南沿海，非西北新疆塔里木盆地。",
            C: "錯誤：青藏鐵路位於西部高原，與深圳無關。",
            D: "錯誤：深圳位於珠江口而非黃河口。"
          }
        }
      },
      {
        id: "jhso8-u2-s5",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・內蒙古荒漠化與沙塵暴",
        stem: "每年冬春之交，中國華北地區甚至遠至臺灣北部，有時會觀測到空氣中懸浮微粒（PM10）濃度驟升、天空灰濛的「沙塵暴」現象。這種跨區域環境災害的沙源地與主要人為成因分別為何？",
        options: [
          { label: "A", text: "江南丘陵過度種植茶樹導致水土流失" },
          { label: "B", text: "西北半乾燥草原過度放牧與盲目開墾導致土地荒漠化" },
          { label: "C", text: "長江三峽大壩蓄水引發地震揚塵" },
          { label: "D", text: "東南沿海大量養殖魚塭抽取海水" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "沙塵暴沙源主要來自內蒙古、甘肅、新疆等乾燥與半乾燥區。",
            "人為過度放牧與開墾破壞原本脆弱的草地植被，造成土地「荒漠化」，冬春強勁西北風便將沙塵捲起向東南吹送。"
          ],
          conceptBasis: "半乾燥草原過度放牧與墾荒引發荒漠化，配合冬春西北季風形成沙塵暴。",
          formula: "過度放牧墾荒 → 荒漠化 ＋ 西北季風 → 沙塵暴南下",
          optionAnalysis: {
            A: "錯誤：江南丘陵氣候濕潤，不會成為北方沙塵暴沙源。",
            B: "正確：植被破壞引發荒漠化是沙塵暴加劇的核心人為因素。",
            C: "錯誤：三峽大壩不會引發大規模沙塵暴。",
            D: "錯誤：沿海魚塭超抽地下水會引發地層下陷，與沙塵暴無關。"
          }
        }
      },
      {
        id: "jhso8-u2-s6",
        unitId: "jh8-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "會考素養・南水北調與華北缺水 [超綱延伸]",
        stem: "[超綱延伸] 華北平原人口稠密、工業與小麥農業高度發達，卻長期面臨嚴重缺水與超抽地下水導致的地層下陷，因此中國耗資興建「南水北調」工程，將長江流域水資源北送京津冀。從自然氣候與水文角度分析，華北平原比長江流域更易缺水的主因為何？",
        options: [
          { label: "A", text: "華北平原位於第一級階梯，氣溫過低水分全部結成冰川" },
          { label: "B", text: "華北屬溫帶季風氣候，年降水量較少且集中夏季，春旱嚴重、河川徑流量小" },
          { label: "C", text: "華北平原屬於熱帶雨林氣候，蒸發量小於降水量" },
          { label: "D", text: "華北平原境內完全沒有任何河川流經" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "華北平原位於秦嶺—淮河以北，年降水量僅約 500–750 mm，且高度集中於 7–8 月暴雨，春季氣溫回升快、農作需水量大卻少雨（春旱嚴重）。",
            "加以人口與工農業用水量極龐大，造成水資源供需嚴重失衡，須賴南水北調與節水農業改善。"
          ],
          conceptBasis: "[超綱延伸] 華北缺水是自然降水少且季節集中（溫帶季風）疊加高密度人口工農業用水所致。",
          formula: "華北缺水 ＝ 降水少且集中夏季（春旱）＋ 工農人口用水極高",
          optionAnalysis: {
            A: "錯誤：華北平原位於第三級階梯低海拔平原，並非青藏高原。",
            B: "正確：精準說明溫帶季風降水少且不均導致華北缺水的自然根源。",
            C: "錯誤：熱帶雨林氣候位於赤道附近，華北為溫帶季風。",
            D: "錯誤：華北有黃河、海河、淮河等河川，只是徑流量遠小於長江。"
          }
        }
      }
    ],
    "jh8-1-u3": [
      {
        id: "jhso8-u3-s1",
        unitId: "jh8-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・政黨與利益團體區辨",
        stem: "為了促使立法院修法加重酒駕刑責並增設人行道，「行人安全促進聯盟」號召萬人走上街頭遊行、拜會各黨團立委並發起網路連署，但該聯盟並未提名任何成員參選立委或總統。依政治學分類，該聯盟屬於下列何者？",
        options: [
          { label: "A", text: "執政黨" },
          { label: "B", text: "在野黨" },
          { label: "C", text: "利益團體（壓力團體）" },
          { label: "D", text: "中央行政機關" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "該組織聚焦於特定公共議題（行人安全），透過遊說、連署與集會影響政策，且「不提名候選人參選執政」。",
            "符合「利益團體（壓力團體）」的核心定義。"
          ],
          conceptBasis: "利益團體以影響特定公共政策為目標，政黨則以提名候選人參選爭取執政為目標。",
          formula: "關注特定議題 ＋ 遊說連署 ＋ 不參選執政 ＝ 利益團體",
          optionAnalysis: {
            A: "錯誤：執政黨會提名候選人參選並掌握行政執政權。",
            B: "錯誤：在野黨同樣會提名候選人參與選舉競爭。",
            C: "正確：不以執政為目的、專注推動特定政策修法即為利益團體。",
            D: "錯誤：該聯盟屬於民間自發性社會團體，非政府行政機關。"
          }
        }
      },
      {
        id: "jhso8-u3-s2",
        unitId: "jh8-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・選舉直接原則與平等原則",
        stem: "大選當日，在臺北工作的小強因為臨時加班無法趕回戶籍地花蓮投票，便打電話請住在花蓮的哥哥帶著自己的身分證與印章去投票所代為圈選投票。選務人員依法必須拒絕哥哥代投，主要是維護哪一項選舉原則？",
        options: [
          { label: "A", text: "直接原則" },
          { label: "B", text: "普通原則" },
          { label: "C", text: "平等原則" },
          { label: "D", text: "無記名原則" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "選舉「直接原則」要求選民必須親自前往投票所領票與圈選，不得委託親友代投。",
            "即使持有本人身分證與印章，代投仍屬違法，選務人員應予拒絕。"
          ],
          conceptBasis: "直接原則確保選票真實反映選民本人意志，嚴禁委託代理投票。",
          formula: "本人親自投票・禁止親友代投 ＝ 直接原則",
          optionAnalysis: {
            A: "正確：禁止代投正是落實選舉直接原則。",
            B: "錯誤：普通原則指不因財產性別學歷剝奪選舉權。",
            C: "錯誤：平等原則指一人一票、每張選票價值相等。",
            D: "錯誤：無記名原則指秘密投票不署名、禁止亮票。"
          }
        }
      },
      {
        id: "jhso8-u3-s3",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・公共財與搭便車問題",
        stem: "國防安全、社區路燈與沿海燈塔等設施，一旦提供之後，無法排除未付費的人共同享用，且多一個人享用也不會減少他人的使用品質。因此民間企業通常不願投資興建，而須由政府透過稅收來提供。這類財貨在經濟學上稱為何？",
        options: [
          { label: "A", text: "私有財" },
          { label: "B", text: "公共財" },
          { label: "C", text: "外部成本" },
          { label: "D", text: "規費收入" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "題幹描述「無法排他（非排他性）」與「共享不減損（非敵對性）」，正是經濟學「公共財」的兩大特徵。",
            "因容易出現「搭便車者（不付費卻享用）」導致市場失靈，故由政府課稅統一提供。"
          ],
          conceptBasis: "公共財具共享性與難以排他性，是政府介入提供的重要經濟職能。",
          formula: "非排他性 ＋ 共享性 → 公共財（國防・路燈・燈塔）",
          optionAnalysis: {
            A: "錯誤：私有財（如飲料、手機）具排他性且一人消費他人即無法使用。",
            B: "正確：國防、路燈與燈塔皆為典型公共財。",
            C: "錯誤：外部成本指工廠排汙等損害第三者的負外部性。",
            D: "錯誤：規費是政府提供特定服務（如辦護照）向受益者收取的費用。"
          }
        }
      },
      {
        id: "jhso8-u3-s4",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・量能課稅與所得重分配",
        stem: "我國《所得稅法》針對個人綜合所得稅設計了 5%、12%、20%、30%、40% 五個累進稅率級距，讓高所得者繳納較高比例的稅金，同時政府將部分稅收用於發放弱勢家庭生活補助與獎學金。這套財政機制最主要發揮哪一項經濟功能？",
        options: [
          { label: "A", text: "落實使用者付費，取消所有社會福利" },
          { label: "B", text: "實踐量能課稅原則，促進所得重分配並縮小貧富差距" },
          { label: "C", text: "對高所得者課徵汙染罰鍰，消除外部成本" },
          { label: "D", text: "確保每位國民不論收入高低都繳納完全相同的固定金額" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "綜合所得稅採累進稅率，所得越高稅率越高，屬於「量能課稅原則」。",
            "搭配政府移轉性支出（弱勢補助），可有效達成「所得重分配」，縮減社會貧富差距。"
          ],
          conceptBasis: "累進所得稅（量能課稅）結合社會福利支出，是政府縮減貧富差距的核心工具。",
          formula: "累進所得稅（量能課稅）＋ 弱勢補助 → 所得重分配",
          optionAnalysis: {
            A: "錯誤：使用者付費為受益原則，且題幹明確指出用於弱勢福利補助。",
            B: "正確：精準說明量能課稅與所得重分配的雙重財政功能。",
            C: "錯誤：所得稅並非針對汙染行為的罰鍰。",
            D: "錯誤：固定金額人頭稅反而不符合量能課稅公平原則。"
          }
        }
      },
      {
        id: "jhso8-u3-s5",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・碳費與外部成本內部化",
        stem: "為因應全球氣候變遷，我國環境部依《氣候變遷因應法》開始對年排放溫室氣體達 2.5 萬公噸以上的排碳大戶徵收「碳費」，促使高碳排企業投資減碳設備或改用綠電。從經濟學角度來看，徵收碳費的主要目的為何？",
        options: [
          { label: "A", text: "補貼高碳排企業擴大燃煤發電" },
          { label: "B", text: "將企業排放溫室氣體的「外部成本內部化」，矯正市場失靈" },
          { label: "C", text: "鼓勵企業製造更多外部效益以增加稅收" },
          { label: "D", text: "落實公民投票直接民主程序" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "企業排放大量溫室氣體造成極端氣候災害，由全體社會承擔損害，屬於「外部成本（負外部性）」。",
            "政府徵收碳費讓排碳成本反映在企業自身的生產帳目上，即為「外部成本內部化」，可誘導企業主動減碳。"
          ],
          conceptBasis: "碳費與空汙費皆為矯正外部成本（汙染者付費、外部成本內部化）的經濟誘因工具。",
          formula: "排碳外部成本 ＋ 徵收碳費 → 外部成本內部化 → 誘導減碳",
          optionAnalysis: {
            A: "錯誤：碳費是增加高碳排成本以減少燃煤，非補貼擴大燃煤。",
            B: "正確：徵收碳費將環境外部成本轉由排放者自行承擔，符合內部化原理。",
            C: "錯誤：排碳屬於外部成本（損害），非外部效益。",
            D: "錯誤：碳費為環境財政政策，與公民投票程序無關。"
          }
        }
      },
      {
        id: "jhso8-u3-s6",
        unitId: "jh8-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "會考素養・分裂投票與兩票制策略 [超綱延伸]",
        stem: "[超綱延伸] 立法委員大選時，選民阿傑覺得家鄉選區的甲黨候選人深耕在地服務很好，於是第一張區域候選人票投給甲黨；但他在理念上更支持主張環境永續與小黨監督的丙黨，於是第二張政黨票投給丙黨。關於阿傑的投票行為，下列分析何者正確？",
        options: [
          { label: "A", text: "違反單一選區兩票制規定，兩張選票都將被認定為無效廢票" },
          { label: "B", text: "合法有效，稱為「分裂投票」，展現我國並立制兩票獨立計算的彈性" },
          { label: "C", text: "丙黨即使政黨票僅獲得 3%，仍可依比例分得 1 席不分區立委" },
          { label: "D", text: "此舉違反選舉無記名原則，選務人員應立即沒收選票" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "單一選區兩票制允許選民依不同考量將區域票與政黨票投給不同政黨，稱為「分裂投票」，完全合法有效。",
            "我國採並立制且設有 5% 政黨門檻，丙黨仍須跨越 5% 才能參與 34 席不分區分配。"
          ],
          conceptBasis: "[超綱延伸] 兩票制賦予選民「選人不選黨（區域）」與「選黨不選人（政黨票）」並行的分裂投票空間。",
          formula: "區域投甲黨 ＋ 政黨投丙黨 ＝ 分裂投票（完全合法）",
          optionAnalysis: {
            A: "錯誤：兩張票各自獨立計票，投給不同政黨完全合法有效。",
            B: "正確：精準說明分裂投票的概念與合法性。",
            C: "錯誤：未達 5% 政黨門檻無法分配任何不分區席次。",
            D: "錯誤：只要未亮票或簽名，不違反無記名原則。"
          }
        }
      }
    ],

    "jh8-2-u1": [
      {
        id: "jhso8-u4-s1",
        unitId: "jh8-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・宋代三大發明與世界史",
        stem: "英國哲學家培根曾讚嘆有三項起源於中國並在宋代成熟普及的科技發明「改變了全世界事物的面貌與狀態」，分別在學術傳播、遠洋航海與軍事作戰上徹底顛覆了歐洲中世紀社會。這三項發明是指下列何者？",
        options: [
          { label: "A", text: "甲骨文、青銅器、鐵農具" },
          { label: "B", text: "活字印刷術、指南針、火藥" },
          { label: "C", text: "蒸汽機、內燃機、電報" },
          { label: "D", text: "算盤、坎兒井、風車" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "北宋畢昇發明活字印刷術促進歐洲文藝復興與知識傳播；指南針用於航海促成大航海時代；火藥用於軍事瓦解歐洲封建騎士城堡。",
            "此即著名的宋代三大發明西傳影響。"
          ],
          conceptBasis: "印刷術、指南針與火藥於宋代成熟並經阿拉伯與蒙古西征傳入歐洲，深刻推動世界邁向近代。",
          formula: "宋代三大發明：活字印刷（文化）＋ 指南針（航海）＋ 火藥（軍事）",
          optionAnalysis: {
            A: "錯誤：甲骨文與青銅器屬商周時期，非宋代西傳三大發明。",
            B: "正確：活字印刷術、指南針與火藥即培根盛讚改變世界的三大發明。",
            C: "錯誤：蒸汽機與內燃機為 18–19 世紀歐洲工業革命產物。",
            D: "錯誤：坎兒井為乾燥區水利設施，非培根所指三大發明。"
          }
        }
      },
      {
        id: "jhso8-u4-s2",
        unitId: "jh8-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・清代廣州一口通商",
        stem: "十八世紀中葉清朝乾隆年間，歐美商船來到中國採購茶葉、絲綢與瓷器時，清廷規定外商僅能在單一港口進行貿易，且所有交易皆須透過官府特許的「公行（十三行）」辦理，不得直接與一般中國百姓往來。這個唯一開放的港口位於何處？",
        options: [
          { label: "A", text: "上海" },
          { label: "B", text: "廣州" },
          { label: "C", text: "天津" },
          { label: "D", text: "寧波" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "清乾隆時期為防範外人與民間勾結，下令撤銷其他海關，僅保留「廣州」一處作為對歐貿易港口，史稱「一口通商」。",
            "並由「廣州十三行」壟斷外貿與代收關稅，直到 1842 年《南京條約》五口通商才打破此制。"
          ],
          conceptBasis: "清前中期採廣州一口通商與十三行制度，成為日後中英貿易摩擦遠因。",
          formula: "清代一口通商 ＝ 廣州（十三行）",
          optionAnalysis: {
            A: "錯誤：上海是 1842 年《南京條約》五口通商後才對外開放崛起。",
            B: "正確：乾隆時期至鴉片戰爭前僅開放廣州一口通商。",
            C: "錯誤：天津是英法聯軍《北京條約》才增開的通商口岸。",
            D: "錯誤：寧波亦為《南京條約》開放的五口之一，非一口通商港口。"
          }
        }
      },
      {
        id: "jhso8-u4-s3",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・鴉片戰爭經濟背景",
        stem: "十九世紀初，英國東印度公司發現中國對英國工業紡織品需求低迷，但英國人對中國茶葉與絲綢需求龐大，導致英國白銀大量流入中國。為扭轉這種貿易逆差，英國商人採取何種手段，最終引爆 1840 年中英戰爭？",
        options: [
          { label: "A", text: "從印度向中國大量走私鴉片，導致中國白銀倒流與民生凋敝" },
          { label: "B", text: "無償贈送英國蒸汽火車頭給清廷換取茶葉" },
          { label: "C", text: "全面禁止英國民眾飲用茶葉與購買瓷器" },
          { label: "D", text: "向明朝鄭和艦隊購買香料轉售歐洲" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "英國透過「三角貿易」：將印度種植的鴉片走私輸入中國，賺取中國白銀再購買茶葉運回英國。",
            "鴉片造成中國銀荒與吸食毒害，道光帝派林則徐赴廣東「虎門銷煙」，英國遂以此為藉口發動鴉片戰爭。"
          ],
          conceptBasis: "中英貿易逆差促使英商走私鴉片，林則徐銷煙成為鴉片戰爭導火線。",
          formula: "英對華貿易逆差 → 走私印度鴉片 → 林則徐虎門銷煙 → 1840 鴉片戰爭",
          optionAnalysis: {
            A: "正確：精準說明鴉片走私與白銀外流的經濟背景。",
            B: "錯誤：英國並未贈送火車頭換茶葉。",
            C: "錯誤：英國社會飲茶風氣興盛，並未禁茶。",
            D: "錯誤：鄭和為 15 世紀明初人物，時代相距四百年。"
          }
        }
      },
      {
        id: "jhso8-u4-s4",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・自強運動的局限性",
        stem: "1860 年代起，清廷地方重臣曾國藩、李鴻章與左宗棠推動自強運動，陸續設立江南製造局、福州船政局、輪船招商局，並選派幼童赴美留學。但這場運動最終仍在甲午戰爭中宣告失敗，其最核心的結構缺陷為何？",
        options: [
          { label: "A", text: "完全沒有購買任何西方軍艦與新式火砲" },
          { label: "B", text: "只著重引進西方軍事與工業器物，未進行政治制度改革且缺乏中央統籌" },
          { label: "C", text: "過度推行民主選舉與廢除皇帝制度引發內戰" },
          { label: "D", text: "受到蒙古帝國西征中斷海上航路" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "自強運動秉持「中體西用」，僅停留在「器物層面」建設，對腐敗的官僚體制與專制制度毫無觸動。",
            "加上各地督撫各自為政（如北洋艦隊孤軍作戰）、朝廷守舊派掣肘與軍費遭挪用，最終敗給全面西化改革的明治日本。"
          ],
          conceptBasis: "缺乏政治制度配套與中央統籌，是自強運動不敵日本明治維新的主因。",
          formula: "自強運動缺陷 ＝ 只改器物（中體西用）＋ 未改制度 ＋ 各自為政",
          optionAnalysis: {
            A: "錯誤：北洋艦隊當時已購置定遠、鎮遠等近代鐵甲戰艦。",
            B: "正確：未觸及政治制度改革且缺乏全國統一規劃是失敗主因。",
            C: "錯誤：自強運動旨在維護清朝專制皇權，從未推動民主選舉。",
            D: "錯誤：蒙古帝國為 13–14 世紀，與 19 世紀清末無關。"
          }
        }
      },
      {
        id: "jhso8-u4-s5",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・五四運動背景與影響",
        stem: "1919 年 5 月 4 日，北京數千名大學生走上街頭抗議，高喊「外爭主權，內除國賊」、「拒絕在和約上簽字」，隨後獲得全國商人罷市、工人罷工響應。引發這場「五四愛國運動」的直接外交導火線為何？",
        options: [
          { label: "A", text: "巴黎和會竟將德國原本在山東的特權轉讓給日本" },
          { label: "B", text: "英國強迫清廷簽訂《南京條約》割讓香港島" },
          { label: "C", text: "日本發動七七盧溝橋事變全面侵華" },
          { label: "D", text: "清廷宣布廢除科舉制度引發士人抗議" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "第一次世界大戰中國屬戰勝國（協約國），原期望在 1919 年「巴黎和會」收回德國在山東的權益。",
            "列強卻私相授受將山東權益轉交日本，引爆北京學生五四愛國示威，最終迫使中國代表團拒簽《凡爾賽條約》。"
          ],
          conceptBasis: "巴黎和會山東問題外交挫敗引爆 1919 年五四運動，並加速新文化思想普及。",
          formula: "一戰巴黎和會（山東權益轉讓日本）→ 1919 五四愛國運動",
          optionAnalysis: {
            A: "正確：巴黎和會山東問題是五四運動爆發的直接導火線。",
            B: "錯誤：《南京條約》為 1842 年清代鴉片戰爭結果。",
            C: "錯誤：盧溝橋事變發生於 1937 年，揭開八年抗日戰爭序幕。",
            D: "錯誤：廢除科舉發生於 1905 年清末庚子後新政。"
          }
        }
      },
      {
        id: "jhso8-u4-s6",
        unitId: "jh8-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "會考素養・清代攤丁入畝與人口成長 [超綱延伸]",
        stem: "[超綱延伸] 清代前期康熙宣布「盛世滋生人丁，永不加賦」，雍正更進一步全面推行「攤丁入畝」，將原本按人頭徵收的丁銀併入田賦徵收。這項稅制改革對清代社會人口統計與底層農民帶來何種深遠影響？",
        options: [
          { label: "A", text: "徹底廢除人頭稅，減輕無地貧農負擔並減少隱匿戶口，清代人口突破四億" },
          { label: "B", text: "強迫所有無地農民按人頭加倍繳納白銀，導致人口銳減" },
          { label: "C", text: "恢復唐代均田制與租庸調，改收絹布與穀物" },
          { label: "D", text: "造成明代張居正一條鞭法無法實施" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "「攤丁入畝」意味著有田才納稅、無田免納丁銀，正式終結中國延續兩千餘年的人頭稅制度。",
            "農民不再因畏懼人頭稅而隱匿新生兒戶口，配合美洲高產作物（番薯、玉米、馬鈴薯）引進，使清代人口迅速膨脹突破四億大關。"
          ],
          conceptBasis: "[超綱延伸] 攤丁入畝徹底實現賦稅從「按人」到「按產」轉型，並顯著促進清代人口增長。",
          formula: "攤丁入畝（廢人頭稅）＋ 美洲高產作物 → 清代人口突破四億",
          optionAnalysis: {
            A: "正確：無地貧農免納丁銀且隱戶減少，加上新作物促成清代人口激增。",
            B: "錯誤：攤丁入畝是減輕而非加重無地農民的丁稅負擔。",
            C: "錯誤：攤丁入畝延續白銀繳稅趨勢，並非退回唐代實物稅。",
            D: "錯誤：明代張居正早於清雍正一百多年，因果時間倒置。"
          }
        }
      }
    ],

    "jh8-2-u2": [
      {
        id: "jhso8-u5-s1",
        unitId: "jh8-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・日本工業帶區位選擇",
        stem: "觀察日本工業分布地圖可以發現，京濱、中京、阪神與北九州等最主要的工業區幾乎全部集中在「太平洋沿岸與瀨戶內海沿岸」的狹長帶狀地帶。造成此高度臨海集聚的最主要區位考量為何？",
        options: [
          { label: "A", text: "當地蘊藏全球最豐富的石油與鐵礦，可就地開採" },
          { label: "B", text: "便於利用廉價海運進口海外原料與燃料，並直接將製成品出口全球" },
          { label: "C", text: "太平洋沿岸完全不會發生地震與颱風，最為安全" },
          { label: "D", text: "日本海沿岸終年結冰且毫無人煙居住" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "日本礦產能源極度匱乏且國內市場相對有限，工業高度仰賴「進口原料、出口產品」。",
            "太平洋與瀨戶內海沿岸多良港且面朝主要國際航線，設廠於臨海填海造陸區可大幅節省內陸運費。"
          ],
          conceptBasis: "日本太平洋工業帶是典型「交通（海運）區位」導向的臨海加工貿易型工業。",
          formula: "資源匱乏 ＋ 出口導向 → 太平洋沿岸良港設廠（臨海工業帶）",
          optionAnalysis: {
            A: "錯誤：日本缺乏石油與鐵礦，須高度仰賴海外海運進口。",
            B: "正確：大幅降低大宗原料進口與製成品出口的運輸成本是核心考量。",
            C: "錯誤：日本太平洋側位處板塊交界且常受颱風與海嘯威脅。",
            D: "錯誤：日本海沿岸（如新潟、金澤）並不終年結冰且有眾多城鎮。"
          }
        }
      },
      {
        id: "jhso8-u5-s2",
        unitId: "jh8-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・東南亞多元宗教景觀",
        stem: "東南亞因位於古印度與中國文化交會帶，加上歷史上阿拉伯商人傳教與歐美殖民，呈現極為多元的宗教風貌。若小敏造訪一個以「伊斯蘭教」為主要信仰、街頭常見清真寺且民眾不食豬肉的東南亞國家，她最可能身處何國？",
        options: [
          { label: "A", text: "泰國" },
          { label: "B", text: "印尼" },
          { label: "C", text: "菲律賓" },
          { label: "D", text: "日本" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "東南亞宗教分布：中南半島（泰國、緬甸、柬埔寨、寮國）以佛教為主；菲律賓受西班牙殖民影響以天主教為主。",
            "南洋群島的「印尼、馬來西亞、汶萊」以伊斯蘭教為主，其中印尼更是全球穆斯林人口最多的國家。"
          ],
          conceptBasis: "印尼為全球穆斯林人口第一大國，清真飲食文化盛行。",
          formula: "中南半島（佛教）｜ 印尼馬來（伊斯蘭教）｜ 菲律賓（天主教）",
          optionAnalysis: {
            A: "錯誤：泰國為典型佛教國家，境內佛寺林立。",
            B: "正確：印尼逾八成人口信奉伊斯蘭教，符合題幹清真景觀。",
            C: "錯誤：菲律賓是亞洲少數以天主教為主要信仰的國家。",
            D: "錯誤：日本位於東北亞，以神道教與佛教為主。"
          }
        }
      },
      {
        id: "jhso8-u5-s3",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・印度西南季風與農業收成",
        stem: "印度農民常說：「我們的飯碗端在老天爺的季風手裡。」每年 6 至 9 月，來自印度洋的強勁季風決定了當年恆河平原與德干高原的農作豐歉。這股帶來印度主要雨季的風向與可能隱憂分別為何？",
        options: [
          { label: "A", text: "東北季風；若風力太強會造成全境冰封雪災" },
          { label: "B", text: "西南季風；若來臨過晚或過弱易釀嚴重旱災，過強則釀洪患" },
          { label: "C", text: "西北季風；會將撒哈拉沙漠沙塵吹入恆河平原" },
          { label: "D", text: "東南信風；使印度終年完全無乾濕季變化" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "印度屬典型熱帶季風氣候，夏季（6–9 月）吹「西南季風」自暖濕的印度洋登陸，帶來全年絕大部分降水。",
            "因西南季風每年進退早晚與強弱變率極大，極易造成印度頻繁的旱災或水災。"
          ],
          conceptBasis: "夏季西南季風是南亞雨季水氣來源，其不穩定性深刻影響印度農業。",
          formula: "印度夏季：西南季風（印度洋水氣）→ 雨季（進退不穩易釀旱澇）",
          optionAnalysis: {
            A: "錯誤：東北季風為印度冬季乾涼風向，且印度地處熱帶不會全境冰封。",
            B: "正確：夏季西南季風主導印度雨季與農業豐歉。",
            C: "錯誤：撒哈拉位於北非，且西北季風並非印度夏季主導風向。",
            D: "錯誤：印度乾季、熱季與雨季分明，並非終年無乾濕季變化。"
          }
        }
      },
      {
        id: "jhso8-u5-s4",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・朝鮮半島南北韓經濟對比",
        stem: "朝鮮半島以北緯 38 度線附近為界分為南韓與北韓，兩國同文同種，但自然條件與經濟發展截然不同。下列關於南韓與北韓的地理經濟比較，何者敘述最正確？",
        options: [
          { label: "A", text: "北韓採自由市場經濟，半導體與流行文化出口領先全球" },
          { label: "B", text: "南韓平原較多且採市場經濟，發展高科技出口貿易；北韓多山礦產較豐但採計畫經濟較封閉" },
          { label: "C", text: "南韓屬於熱帶雨林氣候，盛產天然橡膠與油棕" },
          { label: "D", text: "兩國皆不臨海，對外貿易完全仰賴青藏鐵路" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "地形與資源：北韓山地多、煤鐵礦產與水力資源較豐，但實行高度封閉的計畫經濟，糧食與民生物資短缺。",
            "南韓西部與南部平原較廣，採開放市場經濟，憑藉大企業財閥發展半導體、汽車、造船與韓流文化成為已開發國家。"
          ],
          conceptBasis: "經濟制度差異造成同處朝鮮半島的南、北韓發展水平極度懸殊。",
          formula: "南韓（市場經濟・高科技韓流）vs 北韓（多山礦產・封閉計畫經濟）",
          optionAnalysis: {
            A: "錯誤：將南韓與北韓的經濟體制及產業特色完全顛倒。",
            B: "正確：精準概括南北韓自然條件與經濟制度對比。",
            C: "錯誤：南韓屬溫帶季風氣候，冬季會下雪，不產熱帶橡膠油棕。",
            D: "錯誤：朝鮮半島三面環海，海運發達，且與中國青藏鐵路無關。"
          }
        }
      },
      {
        id: "jhso8-u5-s5",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・東南亞移工與臺灣多元社會",
        stem: "近年臺灣在長照看護、營造業與科技製造業引進大量來自印尼、越南、菲律賓與泰國的跨國移工，許多臺灣車站周邊也形成充滿東南亞美食與母語招牌的特色商圈。促使大量東南亞勞工前來臺灣工作的主要推拉因素為何？",
        options: [
          { label: "A", text: "臺灣人口快速年輕化、工資低廉；東南亞嚴重超高齡化缺工" },
          { label: "B", text: "東南亞年輕勞動力充沛但薪資相對較低（推力）；臺灣少子高齡化缺工且薪資較高（拉力）" },
          { label: "C", text: "東協法律強制規定所有年輕人必須出國工作十年" },
          { label: "D", text: "臺灣位於南半球，與東南亞季節相反適合農忙互助" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "跨國移工流動符合人口遷移的「推拉理論」：東南亞年輕人口眾多（人口紅利）、國內就業薪資較低形成推力。",
            "臺灣面臨少子化與高齡化，基層製造與長照看護人力嚴重短缺且薪資較高，形成強大拉力。"
          ],
          conceptBasis: "人口結構互補（高齡缺工 vs 人口紅利）與薪資落差驅動亞洲跨國移工流動。",
          formula: "東南亞（人口紅利・低薪推力）→ 臺灣（高齡缺工・高薪拉力）",
          optionAnalysis: {
            A: "錯誤：推拉因素與人口結構方向完全顛倒。",
            B: "正確：精準呈現臺灣與東南亞之間的經濟與人口推拉互補關係。",
            C: "錯誤：移工屬自願跨國就業選擇，東協並無此強制法律。",
            D: "錯誤：臺灣位於北半球，非南半球。"
          }
        }
      },
      {
        id: "jhso8-u5-s6",
        unitId: "jh8-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "會考素養・印度人口紅利與性別失衡挑戰 [超綱延伸]",
        stem: "[超綱延伸] 印度總人口已正式超越中國躍居世界第一，且年齡中位數不到 30 歲，被視為未來二十年全球最具潛力的消費市場與勞動力庫。然而經濟學家指出，印度若要真正將龐大人口轉化為「人口紅利」，最迫切須克服哪一項內部結構挑戰？",
        options: [
          { label: "A", text: "全面關閉班加羅爾軟體園區，禁止英語教學" },
          { label: "B", text: "提升基礎教育識字率、改善基礎設施與提高女性勞動參與率" },
          { label: "C", text: "立即實施強制高齡退休政策以減少年輕人口" },
          { label: "D", text: "拆除喜馬拉雅山脈以引進西伯利亞寒流" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "年輕人口多本身只是「潛在勞動力」，必須搭配充足的基礎教育、職業技能訓練、穩定電力交通建設與創造足夠就業機會，才能轉化為實質經濟成長（人口紅利）。",
            "印度目前仍面臨城鄉教育落差、基礎設施不足與女性勞動參與率偏低等結構瓶頸。"
          ],
          conceptBasis: "[超綱延伸] 人口紅利須結合人力資本投資（教育、健保、女力就業）與基礎建設方能兌現。",
          formula: "年輕人口 ＋ 教育基建 ＋ 提升女性就業 ＝ 實質人口紅利",
          optionAnalysis: {
            A: "錯誤：英語與軟體業是印度核心競爭優勢，關閉反而重創經濟。",
            B: "正確：教育普及、基建升級與釋放女性勞動力是印度兌現人口紅利的關鍵。",
            C: "錯誤：減少就業與青年勞動力反而會扼殺人口紅利。",
            D: "錯誤：違反自然常識且引進寒流對農業有害無益。"
          }
        }
      }
    ],

    "jh8-2-u3": [
      {
        id: "jhso8-u6-s1",
        unitId: "jh8-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・無罪推定原則與媒體自律",
        stem: "警方逮捕一名涉嫌網路詐騙的嫌犯，在檢察官尚未起訴、法院更尚未判決確定前，部分媒體與網友便直接稱呼該嫌犯為「罪大惡極的詐欺犯」並肉搜公開其家人資料。這種未審先判的風氣最直接違背現代刑事法治的哪一項核心原則？",
        options: [
          { label: "A", text: "契約自由原則" },
          { label: "B", text: "無罪推定原則" },
          { label: "C", text: "受益課稅原則" },
          { label: "D", text: "誠實信用原則" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "「無罪推定原則」指任何人在經法院有罪判決確定以前，法律上皆應推定為無罪，以防止冤獄並保障人權。",
            "偵查階段僅屬犯罪嫌疑人，媒體未審先判嚴重侵害無罪推定與名譽隱私權。"
          ],
          conceptBasis: "無罪推定原則要求在法院判決有罪確定前，不得將嫌犯或被告視同罪犯。",
          formula: "未經法院有罪判決確定 → 推定無罪（無罪推定原則）",
          optionAnalysis: {
            A: "錯誤：契約自由屬於民法私法自治原則。",
            B: "正確：未審先判直接違背刑事訴訟核心「無罪推定原則」。",
            C: "錯誤：受益原則屬於政府租稅與財政收費原則。",
            D: "錯誤：誠實信用原則主要規範民法債權契約履行。"
          }
        }
      },
      {
        id: "jhso8-u6-s2",
        unitId: "jh8-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・鄉鎮市區調解委員會效力",
        stem: "王先生開車不慎擦撞陳小姐的機車，雙方對 2 萬元修車賠償金僵持不下，又不希望花費數月打官司。兩人於是前往「區公所調解委員會」協商，最終在調解委員見證下簽署調解書並送交地方法院核定。關於這份經法院核定的調解書，下列敘述何者正確？",
        options: [
          { label: "A", text: "僅具道德勸說力量，若王先生反悔不賠，陳小姐仍須從頭提起民事訴訟" },
          { label: "B", text: "與民事確定判決具有同等效力，若王先生不依約給付，陳小姐可直接聲請強制執行" },
          { label: "C", text: "調解成立後，王先生仍須因為這起單純擦撞被處以死刑或無期徒刑" },
          { label: "D", text: "只有滿 23 歲具國民法官資格者才能申請區公所調解" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "依《鄉鎮市調解條例》，調解成立作成調解書後，經法院核定者，與「民事確定判決」具有同一效力。",
            "若債務人不履行，債權人免經冗長訴訟，可直接持調解書向法院聲請強制執行。"
          ],
          conceptBasis: "經法院核定之調解書具備與民事確定判決相同之強制執行力，是高效省錢的紛爭解決管道。",
          formula: "調解書 ＋ 法院核定 ＝ 同民事確定判決效力（可強制執行）",
          optionAnalysis: {
            A: "錯誤：這是「私下和解」的限制；經法院核定的調解書可直接強制執行。",
            B: "正確：完全符合鄉鎮市調解條例對核定調解書效力的規定。",
            C: "錯誤：單純財損車禍屬民事侵權賠償，絕不會判處重刑。",
            D: "錯誤：一般民眾發生民事糾紛皆可免費申請鄉鎮市區調解，無 23 歲限制。"
          }
        }
      },
      {
        id: "jhso8-u6-s3",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・罪刑法定原則與禁止溯及既往",
        stem: "甲男於今年 1 月從事一項新型態網路行為，當時我國刑法並無任何條文規定該行為構成犯罪；直到今年 5 月立法院才三讀修法將該行為入罪。若檢察官主張應依 5 月通過的新法起訴甲男 1 月的行為，此主張違反了刑法哪一項基本原則？",
        options: [
          { label: "A", text: "罪刑法定原則（禁止溯及既往）" },
          { label: "B", text: "不告不理原則" },
          { label: "C", text: "量能課稅原則" },
          { label: "D", text: "權力分立原則中的行政優先" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "刑法第 1 條明定「行為之處罰，以行為時之法律有明文規定者為限」，即「罪刑法定原則」。",
            "其重要衍生內涵包含「禁止溯及既往」：事後才制定的新刑法，不得回頭處罰修法前原本合法的行為。"
          ],
          conceptBasis: "罪刑法定原則保障人民行為可預測性，禁止事後立法溯及處罰。",
          formula: "行為時法無明文不罰 ＋ 禁止溯及既往 ＝ 罪刑法定原則",
          optionAnalysis: {
            A: "正確：事後修法不得回頭處罰修法前之行為，即罪刑法定禁止溯及既往。",
            B: "錯誤：不告不理原則指法院須待原告或檢察官起訴才審理，非此處爭議。",
            C: "錯誤：量能課稅為租稅公平原則，與刑法無關。",
            D: "錯誤：現代法治國講求法律保留與依法行政，無所謂行政優先於刑法。"
          }
        }
      },
      {
        id: "jhso8-u6-s4",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・民法 18 歲成年與結婚年齡新制",
        stem: "2023 年元旦台灣《民法》新制正式上路後，男女法定結婚年齡與成年年齡同步調整。下列關於 18 歲大學新鮮人阿翔在民法上權利的敘述，哪一項是「錯誤」的？",
        options: [
          { label: "A", text: "可以不經父母同意，自行前往銀行開立帳戶與申辦信用卡" },
          { label: "B", text: "可以與同樣年滿 18 歲的伴侶獨立辦理結婚登記，免經父母同意" },
          { label: "C", text: "可以獨立簽署租屋契約與手機門號合約，且須自行承擔違約責任" },
          { label: "D", text: "因為已滿 18 歲成年，故自動取得投票選舉總統與立法委員的憲法選舉權" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "2023 年民法修法將成年與男女結婚年齡均統一為「滿 18 歲」，18 歲具完全行為能力，可獨立開戶、租屋、辦卡與結婚。",
            "然而公職人員選舉權規定於《中華民國憲法》第 130 條（年滿 20 歲），並未隨民法修法自動下修。"
          ],
          conceptBasis: "務必區分：民法成年（18 歲）、公投權（18 歲）、完全刑責（18 歲），唯獨「憲法公職選舉權」仍為 20 歲！",
          formula: "18 歲：民法成年＋結婚＋公投＋完全刑責　｜　20 歲：憲法公職選舉權",
          optionAnalysis: {
            A: "錯誤（此為正確權利）：滿 18 歲完全行為能力人可獨立開戶辦卡。",
            B: "錯誤（此為正確權利）：現行民法男女滿 18 歲即可獨立結婚。",
            C: "錯誤（此為正確權利）：滿 18 歲可獨立簽約並自負履約責任。",
            D: "正確（此為錯誤敘述）：選舉總統與立委依憲法仍須年滿 20 歲。"
          }
        }
      },
      {
        id: "jhso8-u6-s5",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・告訴乃論與非告訴乃論區辨",
        stem: "小陳與鄰居因停車位起口角，一氣之下徒手推倒對方造成輕微擦傷（普通傷害罪），還順手偷走對方機車置物箱內的名牌安全帽（竊盜罪）。事後小陳誠懇道歉賠錢，鄰居決定撤回告訴。請問下列哪一項罪名仍無法撤回，檢察官必須依法繼續偵辦？",
        options: [
          { label: "A", text: "普通傷害罪（非告訴乃論）" },
          { label: "B", text: "竊盜罪（非告訴乃論）" },
          { label: "C", text: "兩罪皆可因鄰居撤告而全部結案免罰" },
          { label: "D", text: "兩罪皆屬民事契約糾紛，檢察官完全無權介入" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "普通傷害罪屬於「告訴乃論」之罪，被害人於第一審辯論終結前可撤回告訴，法院將為不受理判決。",
            "竊盜罪（非親屬間）屬於「非告訴乃論」之罪，攸關社會財產安全秩序，即使被害人原諒和解，檢警仍須依法追訴（和解僅作為法官從輕量刑參考）。"
          ],
          conceptBasis: "告訴乃論（傷害、毀損、公然侮辱）可撤告；非告訴乃論（竊盜、詐欺、殺人、強盜）不可撤告。",
          formula: "普通傷害（告訴乃論・可撤）　vs　竊盜罪（非告訴乃論・不可撤）",
          optionAnalysis: {
            A: "錯誤：普通傷害罪屬於告訴乃論，被害人撤告即可不追訴。",
            B: "正確：竊盜罪屬非告訴乃論，和解亦不能撤銷刑事追訴。",
            C: "錯誤：竊盜罪不得因被害人撤告而免於偵辦。",
            D: "錯誤：傷害與竊盜皆觸犯刑法，檢察官依法有權偵辦。"
          }
        }
      },
      {
        id: "jhso8-u6-s6",
        unitId: "jh8-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "會考素養・憲法法庭與裁判憲法審查 [超綱延伸]",
        stem: "[超綱延伸] 某位公民因言論自由爭議歷經地方法院、高等法院與最高法院三審敗訴確定後，認為最高法院在該確定判決中對法律條文的解釋侵害了憲法保障的言論自由。依我國 2022 年施行之《憲法訴訟法》新制，他可以採取哪一項最終憲法救濟途徑？",
        options: [
          { label: "A", text: "向立法院聲請重新進行第四審刑事審判" },
          { label: "B", text: "向司法院「憲法法庭」聲請「裁判憲法審查」" },
          { label: "C", text: "向鄉鎮市區調解委員會申請撤銷最高法院判決" },
          { label: "D", text: "透過公民投票直接改判自己無罪" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "2022 年施行《憲法訴訟法》後，大法官改制為「憲法法庭」，並新增「裁判憲法審查」制度。",
            "人民窮盡審級救濟後，若認為確定終局裁判本身適用法律之見解牴觸憲法基本權，得向憲法法庭聲請審查。"
          ],
          conceptBasis: "[超綱延伸] 憲法法庭掌理法規範憲法審查與裁判憲法審查，為守護憲法最高位階與基本權的最終防線。",
          formula: "窮盡三審救濟 ＋ 認為確定裁判違憲 → 聲請憲法法庭「裁判憲法審查」",
          optionAnalysis: {
            A: "錯誤：立法院掌理立法權，無權介入司法個案審判。",
            B: "正確：裁判憲法審查正是 2022 年《憲法訴訟法》增設的重要人權救濟制度。",
            C: "錯誤：調解委員會無權撤銷法院確定判決。",
            D: "錯誤：司法審判獨立，個案有罪無罪不得以公民投票決定。"
          }
        }
      }
    ]
  };

  window.JH_SOCIAL_EXTRA_G8 = {
    gradeId: "jh8",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
