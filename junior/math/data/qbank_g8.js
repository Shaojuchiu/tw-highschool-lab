/* 國中數學八年級 5 倍混合題庫（36 題素養靜態題＋18 組確定性參數產生器，含 6 組動態圖表題） */
(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function fmtNum(n) {
    var r = Math.round(n * 100) / 100;
    if (r === 0) r = 0;
    return r < 0 ? "−" + String(Math.abs(r)) : String(r);
  }

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function fmtFrac(num, den) {
    num = Math.round(num);
    den = Math.round(den);
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return "0";
    var g = gcd(num, den);
    num /= g;
    den /= g;
    if (den === 1) return num < 0 ? "−" + Math.abs(num) : String(num);
    return (num < 0 ? "−" : "") + Math.abs(num) + "/" + den;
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
      id: "jhm8-u1-gen1",
      templateId: "jhm8-u1-gen1",
      unitId: "jh8-1-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var bases = [50, 60, 80, 100, 120, 150, 200, 250, 300, 400];
        var base = bases[v % bases.length];
        var k = 2 + (v % 7);
        var a = base + k;
        var b = base - k;
        var ans = 4 * base * k;
        var built = buildOptions(
          { text: String(ans), reason: "正確：(" + a + " ＋ " + b + ")(" + a + " − " + b + ") ＝ " + 2 * base + " × " + 2 * k + " ＝ " + ans + "。" },
          [
            { text: String(2 * base * k), reason: "錯誤：將 (" + a + " − " + b + ") 誤算為 " + k + "，結果少了一半。" },
            { text: String(ans + 2 * k * k), reason: "錯誤：誤將平方差混用成和平方公式。" },
            { text: String(4 * base * (k + 1)), reason: "錯誤：兩數差計算誤差 2。" }
          ],
          v
        );
        return {
          id: "jhm8-u1-gen1-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・平方差速算",
          stem: "利用乘法公式計算 " + a + "² − " + b + "² 的值為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "套用平方差公式 a² − b² ＝ (a ＋ b)(a − b)。",
              a + "² − " + b + "² ＝ (" + a + " ＋ " + b + ")(" + a + " − " + b + ") ＝ " + 2 * base + " × " + 2 * k + " ＝ " + ans + "。"
            ],
            conceptBasis: "平方差公式可將兩對稱大數平方差轉為整百整十乘積。",
            formula: "a² − b² ＝ (a ＋ b)(a − b)",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u1-gen2",
      templateId: "jhm8-u1-gen2",
      unitId: "jh8-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var a = 2 + (v % 4);
        var b = 1 + ((v + 1) % 5);
        var c = 2 + ((v + 2) % 4);
        var d = 1 + ((v + 3) % 5);
        var coef = a * (-d) + (-b) * c;
        var built = buildOptions(
          { text: fmtNum(coef), reason: "正確：x 項來自 (" + a + "x)(−" + d + ") ＋ (−" + b + ")(" + c + "x) ＝ " + fmtNum(coef) + "x。" },
          [
            { text: fmtNum(-coef), reason: "錯誤：正負號相反。" },
            { text: fmtNum(a * d - b * c), reason: "錯誤：常數項 −" + d + " 忘記帶負號相乘。" },
            { text: fmtNum(coef - 2), reason: "錯誤：合併同類項時加減計算誤差 2。" }
          ],
          v
        );
        return {
          id: "jhm8-u1-gen2-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化・多項式展開係數",
          stem: "展開多項式 (" + a + "x − " + b + ")(" + c + "x − " + d + ") 後，x 項（一次項）的係數為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "展開一次項僅需配對「外項乘積 ＋ 內項乘積」。",
              "(" + a + ")(−" + d + ") ＋ (−" + b + ")(" + c + ") ＝ " + fmtNum(-a * d) + " ＋ (" + fmtNum(-b * c) + ") ＝ " + fmtNum(coef) + "。"
            ],
            conceptBasis: "(ax − b)(cx − d) ＝ acx² − (ad ＋ bc)x ＋ bd。",
            formula: "一次項係數 ＝ −(ad ＋ bc)",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u1-gen3",
      templateId: "jhm8-u1-gen3",
      unitId: "jh8-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var a = 6 + (v % 5);
        var b = 2 + (v % 3);
        var sqA = a * a;
        var sqB = b * b;
        var sqSum = (a + b) * (a + b);
        var sqDiff = (a - b) * (a - b);
        var cross2ab = 2 * a * b;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "四種幾何拼圖面積對照（單位：cm²）",
              yLabel: "面積 (cm²)",
              yMax: Math.ceil(sqSum * 1.18),
              bars: [
                { label: "甲：a²", value: sqA, valueText: String(sqA) },
                { label: "乙：b²", value: sqB, valueText: String(sqB) },
                { label: "丙：(a+b)²", value: sqSum, valueText: String(sqSum) },
                { label: "丁：(a−b)²", value: sqDiff, valueText: String(sqDiff) }
              ]
            })
          : "";
        var built = buildOptions(
          { text: cross2ab + " cm²", reason: "正確：由圖讀出丙＝" + sqSum + "、甲＝" + sqA + "、乙＝" + sqB + "，故 2ab ＝ " + sqSum + " − (" + sqA + " ＋ " + sqB + ") ＝ " + cross2ab + "。" },
          [
            { text: a * b + " cm²", reason: "錯誤：算出的是單塊長方形 ab ＝ " + a * b + "，題目問的是兩塊長方形總面積 2ab。" },
            { text: 4 * a * b + " cm²", reason: "錯誤：算出的是丙 − 丁 ＝ 4ab ＝ " + 4 * a * b + "。" },
            { text: sqA + sqB + " cm²", reason: "錯誤：算出的是甲 ＋ 乙 ＝ a² ＋ b²。" }
          ],
          v
        );
        return {
          id: "jhm8-u1-gen3-v" + (v + 1),
          unitId: "jh8-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化圖表・和平方拼圖讀圖",
          stem: "如圖為以兩正數 a、b 拼成的四種正方形面積柱狀對照圖。請依圖中數據，求 (a ＋ b)² 展開式中的中間項「2ab」所代表的面積為多少平方公分？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取：a² ＝ " + sqA + "，b² ＝ " + sqB + "，(a ＋ b)² ＝ " + sqSum + "。",
              "由和平方公式 (a ＋ b)² ＝ a² ＋ 2ab ＋ b²，移項得 2ab ＝ " + sqSum + " − " + sqA + " − " + sqB + " ＝ " + cross2ab + " cm²。"
            ],
            conceptBasis: "從柱狀圖讀取幾何面積並套用 2ab ＝ (a ＋ b)² − (a² ＋ b²)。",
            formula: "2ab ＝ (a ＋ b)² − a² − b²",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch2 (jh8-1-u2) 3 Generators ==================== */
    {
      id: "jhm8-u2-gen1",
      templateId: "jhm8-u2-gen1",
      unitId: "jh8-1-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var triples = [
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25]
        ];
        var t = triples[v % triples.length];
        var scale = 1 + Math.floor(v / 4);
        var a = t[0] * scale;
        var b = t[1] * scale;
        var c = t[2] * scale;
        var ans = fmtFrac(a * b, c);
        var built = buildOptions(
          { text: ans + " 公分", reason: "正確：斜邊 c ＝ " + c + "，斜邊上的高 h ＝ ab/c ＝ (" + a + " × " + b + ")/" + c + " ＝ " + ans + " 公分。" },
          [
            { text: fmtFrac(c, 2) + " 公分", reason: "錯誤：算出的是斜邊中線長 c/2。" },
            { text: fmtFrac(a * b, 2) + " 公分", reason: "錯誤：算出的是直角三角形面積 (1/2)ab。" },
            { text: String(c) + " 公分", reason: "錯誤：這是斜邊長，不是斜邊上的高。" }
          ],
          v
        );
        return {
          id: "jhm8-u2-gen1-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・畢氏定理與斜邊高",
          stem: "一直角三角形兩股長分別為 " + a + " 公分與 " + b + " 公分，則其斜邊上的高為多少公分？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由畢氏定理求斜邊 c ＝ √(" + a + "² ＋ " + b + "²) ＝ " + c + " 公分。",
              "利用面積等式 (1/2)ab ＝ (1/2)ch，得 h ＝ ab/c ＝ " + a * b + "/" + c + " ＝ " + ans + " 公分。"
            ],
            conceptBasis: "直角三角形斜邊上的高 h ＝ 兩股乘積 ÷ 斜邊。",
            formula: "h ＝ ab / c",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u2-gen2",
      templateId: "jhm8-u2-gen2",
      unitId: "jh8-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var pairs = [
          [5, 3],
          [7, 5],
          [11, 7],
          [6, 2],
          [10, 6]
        ];
        var p = pairs[v % pairs.length];
        var m = p[0];
        var n = p[1];
        var diff = m - n;
        var k = 1 + (v % 4);
        var numer = k * diff;
        var ans = (k === 1 ? "" : String(k)) + "(√" + m + " ＋ √" + n + ")";
        if (k === 1) ans = "√" + m + " ＋ √" + n;
        var w1 = k === 1 ? "√" + m + " − √" + n : String(k) + "(√" + m + " − √" + n + ")";
        var w2 = String(k * diff) + "(√" + m + " ＋ √" + n + ")";
        var w3 = "√" + (m + n);
        var built = buildOptions(
          { text: ans, reason: "正確：分子分母同乘 (√" + m + " ＋ √" + n + ")，分母化為 " + m + " − " + n + " ＝ " + diff + "，與分子 " + numer + " 約分得 " + ans + "。" },
          [
            { text: w1, reason: "錯誤：共軛有理化應乘以相加式 (√" + m + " ＋ √" + n + ")，非相減式。" },
            { text: w2, reason: "錯誤：忘記除以分母平方差 (" + m + " − " + n + ") ＝ " + diff + "。" },
            { text: w3, reason: "錯誤：根式不可直接將根號內數字相加。" }
          ],
          v
        );
        return {
          id: "jhm8-u2-gen2-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化・共軛分母有理化",
          stem: "將分式 " + numer + " / (√" + m + " − √" + n + ") 分母有理化並化至最簡，結果為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "分子分母同乘共軛根式 (√" + m + " ＋ √" + n + ")。",
              "分母利用平方差：(√" + m + ")² − (√" + n + ")² ＝ " + m + " − " + n + " ＝ " + diff + "。",
              "與分子 " + numer + " 約分，得 " + ans + "。"
            ],
            conceptBasis: "二項根式分母有理化利用 (√m − √n)(√m ＋ √n) ＝ m − n。",
            formula: numer + "/(√" + m + " − √" + n + ") ＝ " + ans,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u2-gen3",
      templateId: "jhm8-u2-gen3",
      unitId: "jh8-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var scale = 1 + (v % 3);
        var configs = [
          { name: "甲架", a: 3 * scale, b: 4 * scale, c: 5 * scale },
          { name: "乙架", a: 5 * scale, b: 12 * scale, c: 13 * scale },
          { name: "丙架", a: 8 * scale, b: 15 * scale, c: 17 * scale },
          { name: "丁架", a: 6 * scale, b: 8 * scale, c: 10 * scale }
        ];
        var targetIdx = v % 4;
        var tgt = configs[targetIdx];
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "四座直角三角支架斜邊長對照圖（單位：cm）",
              yLabel: "斜邊長 (cm)",
              yMax: Math.ceil(17 * scale * 1.2),
              bars: configs.map(function (it) {
                return { label: it.name, value: it.c, valueText: String(it.c) };
              })
            })
          : "";
        var built = buildOptions(
          { text: tgt.b + " 公分", reason: "正確：由圖讀出" + tgt.name + "斜邊為 " + tgt.c + " 公分，另股 ＝ √(" + tgt.c + "² − " + tgt.a + "²) ＝ " + tgt.b + " 公分。" },
          [
            { text: (tgt.c - tgt.a) + " 公分", reason: "錯誤：誤直接將斜邊減去已知股長，未套用平方差開根號。" },
            { text: (tgt.b + 2) + " 公分", reason: "錯誤：畢氏定理開方計算誤差。" },
            { text: (tgt.b - 1) + " 公分", reason: "錯誤：畢氏數對應記憶失誤。" }
          ],
          v
        );
        return {
          id: "jhm8-u2-gen3-v" + (v + 1),
          unitId: "jh8-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化圖表・支架斜邊讀圖與畢氏定理",
          stem: "工藝課製作四座直角三角形木支架，各座支架的斜邊長度如柱狀圖所示。若已知「" + tgt.name + "」的其中一股長為 " + tgt.a + " 公分，請依圖中數據求" + tgt.name + "另一股的長度為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "從柱狀圖讀出" + tgt.name + "的斜邊長 c ＝ " + tgt.c + " 公分。",
              "由畢氏定理求另一股 b ＝ √(" + tgt.c + "² − " + tgt.a + "²) ＝ √(" + (tgt.c * tgt.c - tgt.a * tgt.a) + ") ＝ " + tgt.b + " 公分。"
            ],
            conceptBasis: "已知直角三角形斜邊 c 與一股 a，另股 b ＝ √(c² − a²)。",
            formula: "b ＝ √(c² − a²)",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch3 (jh8-1-u3) 3 Generators ==================== */
    {
      id: "jhm8-u3-gen1",
      templateId: "jhm8-u3-gen1",
      unitId: "jh8-1-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var r1 = 4 + (v % 5);
        var r2 = -(1 + (v % 3));
        var b = -(r1 + r2);
        var c = r1 * r2;
        var sumR = r1 + r2;
        var bStr = b === 0 ? "" : b > 0 ? " ＋ " + b + "x" : " − " + Math.abs(b) + "x";
        var eqStr = "x²" + bStr + " − " + Math.abs(c) + " ＝ 0";
        var built = buildOptions(
          { text: fmtNum(sumR), reason: "正確：分解為 (x − " + r1 + ")(x ＋ " + Math.abs(r2) + ") ＝ 0，兩根為 " + r1 + " 與 " + fmtNum(r2) + "，和為 " + fmtNum(sumR) + "。" },
          [
            { text: fmtNum(-sumR), reason: "錯誤：解括號忘記移項變號，導致兩根之和符號相反。" },
            { text: fmtNum(r1 - r2), reason: "錯誤：誤算成兩根之差（或將負根當成正根相加）。" },
            { text: fmtNum(c), reason: "錯誤：算出的是兩根之積 c ＝ " + fmtNum(c) + "。" }
          ],
          v
        );
        return {
          id: "jhm8-u3-gen1-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・十字交乘求解",
          stem: "求一元二次方程式 " + eqStr + " 的兩根之和為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "利用十字交乘法分解為 (x − " + r1 + ")(x ＋ " + Math.abs(r2) + ") ＝ 0。",
              "解得兩根為 x ＝ " + r1 + " 或 x ＝ " + fmtNum(r2) + "。",
              "兩根之和 ＝ " + r1 + " ＋ (" + fmtNum(r2) + ") ＝ " + fmtNum(sumR) + "。"
            ],
            conceptBasis: "因式分解求根後相加（亦可用韋達定理 −b/a 快速驗算）。",
            formula: "x₁ ＋ x₂ ＝ −b/a",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u3-gen2",
      templateId: "jhm8-u3-gen2",
      unitId: "jh8-1-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var m = 3 + (v % 7);
        var b = 2 * m;
        var offset = 1 + (v % 5);
        var kAns = m * m - offset;
        var built = buildOptions(
          { text: String(kAns), reason: "正確：重根時 Δ ＝ " + b + "² − 4(k ＋ " + offset + ") ＝ 0 ⇒ k ＋ " + offset + " ＝ " + m * m + " ⇒ k ＝ " + kAns + "。" },
          [
            { text: String(m * m + offset), reason: "錯誤：移項時把 ＋" + offset + " 誤算成加在另一邊。" },
            { text: String(b - offset), reason: "錯誤：忘記將 b/2 平方，直接用 " + b + " 扣掉 " + offset + "。" },
            { text: String(m * m), reason: "錯誤：算出的是常數項整體 (k ＋ " + offset + ")，忘記再減 " + offset + "。" }
          ],
          v
        );
        return {
          id: "jhm8-u3-gen2-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化・判別式重根求參數",
          stem: "若一元二次方程式 x² − " + b + "x ＋ (k ＋ " + offset + ") ＝ 0 有兩相等實根（重根），則常數 k 的值為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "方程式有重根 ⇔ 判別式 Δ ＝ b² − 4ac ＝ 0。",
              "(−" + b + ")² − 4(1)(k ＋ " + offset + ") ＝ 0 ⇒ " + b * b + " ＝ 4(k ＋ " + offset + ")。",
              "兩邊同除以 4 得 k ＋ " + offset + " ＝ " + m * m + " ⇒ k ＝ " + kAns + "。"
            ],
            conceptBasis: "首項係數為 1 時，重根即常數項等於一次項係數一半的平方。",
            formula: "k ＋ " + offset + " ＝ (" + b + "/2)² ＝ " + m * m,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u3-gen3",
      templateId: "jhm8-u3-gen3",
      unitId: "jh8-1-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var L = 12 + (v % 5) * 2;
        var W = 8 + (v % 4) * 2;
        var targetX = 1 + (v % 3);
        var pts = [];
        for (var x = 0; x <= 4; x++) {
          pts.push([x, (L - x) * (W - x)]);
        }
        var targetArea = (L - targetX) * (W - targetX);
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "矩形花圃扣去十字步道寬 x 之剩餘面積變化",
              xLabel: "步道寬 x (公尺)",
              yLabel: "剩餘面積 (m²)",
              xMin: 0,
              xMax: 4,
              yMin: 0,
              yMax: Math.ceil(L * W * 1.15),
              xTicks: [0, 1, 2, 3, 4],
              yTicks: [0, Math.round((L * W) / 2), L * W],
              series: [{ name: "剩餘面積 A(x)", color: "#2563eb", points: pts }]
            })
          : "";
        var built = buildOptions(
          { text: targetX + " 公尺", reason: "正確：由圖可知原面積 (x＝0) 為 " + L * W + "，解 (" + L + " − x)(" + W + " − x) ＝ " + targetArea + " 得 x ＝ " + targetX + " 公尺（與曲線讀值吻合）。" },
          [
            { text: (targetX + 1) + " 公尺", reason: "錯誤：代入 x ＝ " + (targetX + 1) + " 時面積為 " + (L - targetX - 1) * (W - targetX - 1) + " ≠ " + targetArea + "。" },
            { text: (targetX === 1 ? 4 : targetX - 1) + " 公尺", reason: "錯誤：面積與目標值不符。" },
            { text: (L + W - targetX) + " 公尺", reason: "錯誤：這是二次方程式大於寬度的不合理解，未檢驗合理性。" }
          ],
          v
        );
        return {
          id: "jhm8-u3-gen3-v" + (v + 1),
          unitId: "jh8-1-u3",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "參數化圖表・十字步道面積折線與二次方程",
          stem: "一塊長 " + L + " 公尺、寬 " + W + " 公尺的矩形花圃，欲開闢等寬的十字形步道（寬 x 公尺），剩餘面積 A(x) 隨 x 變化的趨勢如圖所示。若希望剩餘花圃面積恰好為 " + targetArea + " 平方公尺，則步道寬 x 應設計為多少公尺？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "列二次方程式 (" + L + " − x)(" + W + " − x) ＝ " + targetArea + "。",
              "展開整理：x² − " + (L + W) + "x ＋ " + (L * W - targetArea) + " ＝ 0。",
              "因式分解 (x − " + targetX + ")(x − " + (L + W - targetX) + ") ＝ 0，對照圖形 x ∈ [0, 4] 範圍得唯一合理解 x ＝ " + targetX + " 公尺。"
            ],
            conceptBasis: "結合二次面積方程式與圖形定義域檢驗合理實根。",
            formula: "(" + L + " − x)(" + W + " − x) ＝ " + targetArea,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch4 (jh8-2-u1) 3 Generators ==================== */
    {
      id: "jhm8-u4-gen1",
      templateId: "jhm8-u4-gen1",
      unitId: "jh8-2-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var a1 = 3 + (v % 7);
        var d = 2 + (v % 5);
        var p = 3 + (v % 3);
        var q = p + 4 + (v % 3);
        var r = q + 3 + (v % 4);
        var ap = a1 + (p - 1) * d;
        var aq = a1 + (q - 1) * d;
        var ar = a1 + (r - 1) * d;
        var built = buildOptions(
          { text: String(ar), reason: "正確：d ＝ (" + aq + " − " + ap + ")/(" + q + " − " + p + ") ＝ " + d + "，a" + r + " ＝ " + aq + " ＋ " + (r - q) + " × " + d + " ＝ " + ar + "。" },
          [
            { text: String(ar - d), reason: "錯誤：少加了一個公差 d。" },
            { text: String(ar + d), reason: "錯誤：多加了一個公差 d。" },
            { text: String(aq + (r - q)), reason: "錯誤：忘記乘以公差 d ＝ " + d + "。" }
          ],
          v
        );
        return {
          id: "jhm8-u4-gen1-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・等差數列任兩項推算",
          stem: "已知一等差數列的第 " + p + " 項為 " + ap + "，第 " + q + " 項為 " + aq + "，則此數列的第 " + r + " 項為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "求公差 d ＝ (a" + q + " − a" + p + ") / (" + q + " − " + p + ") ＝ (" + aq + " − " + ap + ") / " + (q - p) + " ＝ " + d + "。",
              "第 " + r + " 項 a" + r + " ＝ a" + q + " ＋ (" + r + " − " + q + ")d ＝ " + aq + " ＋ " + (r - q) * d + " ＝ " + ar + "。"
            ],
            conceptBasis: "等差數列任兩項相差 (m − k) 個公差。",
            formula: "aₘ − aₖ ＝ (m − k)d",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u4-gen2",
      templateId: "jhm8-u4-gen2",
      unitId: "jh8-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var a1 = 4 + (v % 6) * 2;
        var d = 3 + (v % 4);
        var n = 8 + (v % 5) * 2;
        var an = a1 + (n - 1) * d;
        var sn = (n * (a1 + an)) / 2;
        var built = buildOptions(
          { text: String(sn), reason: "正確：末項 a" + n + " ＝ " + an + "，S" + n + " ＝ " + n + "(" + a1 + " ＋ " + an + ")/2 ＝ " + sn + "。" },
          [
            { text: String(sn * 2), reason: "錯誤：套用梯形求和公式後忘記除以 2。" },
            { text: String(sn - an), reason: "錯誤：少加了最後一項（算成前 " + (n - 1) + " 項和）。" },
            { text: String(an), reason: "錯誤：算出的是第 " + n + " 項的值，不是前 " + n + " 項總和。" }
          ],
          v
        );
        return {
          id: "jhm8-u4-gen2-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化・等差級數求和",
          stem: "有一等差數列首項為 " + a1 + "，公差為 " + d + "，求此數列前 " + n + " 項的總和 S" + n + " 為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "先求末項 a" + n + " ＝ " + a1 + " ＋ (" + n + " − 1) × " + d + " ＝ " + an + "。",
              "再套用求和公式 S" + n + " ＝ " + n + " × (" + a1 + " ＋ " + an + ") / 2 ＝ " + sn + "。"
            ],
            conceptBasis: "等差級數和 Sₙ ＝ n(a₁ ＋ aₙ)/2。",
            formula: "Sₙ ＝ n[2a₁ ＋ (n − 1)d]/2",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u4-gen3",
      templateId: "jhm8-u4-gen3",
      unitId: "jh8-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var b1 = 3 + (v % 3);
        var a1 = 4 + (v % 3) * 2;
        var d = 4 + (v % 3) * 2;
        var ptsA = [];
        var ptsB = [];
        for (var n = 1; n <= 5; n++) {
          ptsA.push([n, a1 + (n - 1) * d]);
          ptsB.push([n, b1 * Math.pow(2, n - 1)]);
        }
        var valA5 = ptsA[4][1];
        var valB5 = ptsB[4][1];
        var diff5 = Math.abs(valB5 - valA5);
        var maxY = Math.max(valA5, valB5);
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.lineChart({
              title: "甲（等差）與乙（等比）兩儲蓄方案前 5 期數值對照",
              xLabel: "期數 n",
              yLabel: "當期金額（百元）",
              xMin: 1,
              xMax: 5,
              yMin: 0,
              yMax: Math.ceil(maxY * 1.15),
              xTicks: [1, 2, 3, 4, 5],
              yTicks: [0, Math.round(maxY / 2), maxY],
              series: [
                { name: "甲：等差 (a₁=" + a1 + ", d=" + d + ")", color: "#2563eb", points: ptsA },
                { name: "乙：等比 (b₁=" + b1 + ", r=2)", color: "#dc2626", dashed: true, points: ptsB }
              ]
            })
          : "";
        var valB6 = b1 * 32;
        var valA6 = a1 + 5 * d;
        var ans6 = valB6 - valA6;
        var built = buildOptions(
          { text: ans6 + " 百元", reason: "正確：由圖讀出甲 d＝" + d + " ⇒ a₆＝" + valA6 + "；乙 r＝2 ⇒ b₆＝" + valB6 + "，兩者相差 " + valB6 + " − " + valA6 + " ＝ " + ans6 + " 百元。" },
          [
            { text: diff5 + " 百元", reason: "錯誤：這是第 5 期兩方案的差值，題目要求推算第 6 期。" },
            { text: (valB6 + valA6) + " 百元", reason: "錯誤：誤將兩方案第 6 期金額相加。" },
            { text: (ans6 + d) + " 百元", reason: "錯誤：甲方案第 6 期少加了一個公差 d。" }
          ],
          v
        );
        return {
          id: "jhm8-u4-gen3-v" + (v + 1),
          unitId: "jh8-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化圖表・等差與等比成長對照",
          stem: "如圖為甲（等差數列）與乙（等比數列）兩種儲蓄方案前 5 期的當期金額變化折線圖。請依圖中標示之首項與規律，推算到了「第 6 期」時，乙方案當期金額比甲方案多出多少百元？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由圖例得知甲為等差數列（a₁ ＝ " + a1 + "，d ＝ " + d + "），第 6 期 a₆ ＝ " + a1 + " ＋ 5 × " + d + " ＝ " + valA6 + "（百元）。",
              "乙為等比數列（b₁ ＝ " + b1 + "，r ＝ 2），第 6 期 b₆ ＝ " + b1 + " × 2⁵ ＝ " + valB6 + "（百元）。",
              "乙比甲多出 " + valB6 + " − " + valA6 + " ＝ " + ans6 + " 百元。"
            ],
            conceptBasis: "對照等差 aₙ ＝ a₁ ＋ (n − 1)d 與等比 bₙ ＝ b₁·rⁿ⁻¹ 的成長趨勢。",
            formula: "b₆ − a₆ ＝ " + valB6 + " − " + valA6 + " ＝ " + ans6,
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch5 (jh8-2-u2) 3 Generators ==================== */
    {
      id: "jhm8-u5-gen1",
      templateId: "jhm8-u5-gen1",
      unitId: "jh8-2-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var ab = 7 + (v % 5);
        var bc = ab + 3 + (v % 3);
        var ac = bc + 2 + (v % 2);
        var peri = ab + bc;
        var built = buildOptions(
          { text: String(peri), reason: "正確：因 D 在 AC 中垂線上，DA ＝ DC，故 △ABD 周長 ＝ AB ＋ BD ＋ DC ＝ AB ＋ BC ＝ " + ab + " ＋ " + bc + " ＝ " + peri + "。" },
          [
            { text: String(ab + ac), reason: "錯誤：誤算成 AB ＋ AC。" },
            { text: String(bc + ac), reason: "錯誤：誤算成 BC ＋ AC。" },
            { text: String(ab + bc + ac), reason: "錯誤：算出的是整個 △ABC 的周長。" }
          ],
          v
        );
        return {
          id: "jhm8-u5-gen1-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・中垂線周長轉換",
          stem: "在 △ABC 中，已知 AB ＝ " + ab + "、BC ＝ " + bc + "、AC ＝ " + ac + "。若直線 L 為 AC 的中垂線且交 BC 於 D 點，則 △ABD 的周長為何？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "由中垂線性質，D 在 AC 中垂線上 ⇒ DA ＝ DC。",
              "△ABD 周長 ＝ AB ＋ BD ＋ DA ＝ AB ＋ (BD ＋ DC) ＝ AB ＋ BC ＝ " + ab + " ＋ " + bc + " ＝ " + peri + "。"
            ],
            conceptBasis: "中垂線上任一點到線段兩端點等距離。",
            formula: "周長(△ABD) ＝ AB ＋ BC",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u5-gen2",
      templateId: "jhm8-u5-gen2",
      unitId: "jh8-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var angA = 30 + (v % 5) * 4;
        var extC = 122 + (v % 6) * 4;
        var angB = extC - angA;
        var built = buildOptions(
          { text: angB + "°", reason: "正確：由外角定理，∠C 的外角 ＝ ∠A ＋ ∠B ⇒ ∠B ＝ " + extC + "° − " + angA + "° ＝ " + angB + "°。" },
          [
            { text: (180 - extC) + "°", reason: "錯誤：算出的是內角 ∠C ＝ 180° − " + extC + "°，非 ∠B。" },
            { text: (180 - angA) + "°", reason: "錯誤：誤以為 ∠A 與 ∠B 互補。" },
            { text: (angB + 10) + "°", reason: "錯誤：角度減法計算誤差。" }
          ],
          v
        );
        return {
          id: "jhm8-u5-gen2-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化・三角形外角定理",
          stem: "在 △ABC 中，已知 ∠A ＝ " + angA + "°，且頂點 C 的外角為 " + extC + "°，則 ∠B 為多少度？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "依三角形外角定理：外角等於不相鄰兩內角之和。",
              "∠A ＋ ∠B ＝ " + extC + "° ⇒ ∠B ＝ " + extC + "° − " + angA + "° ＝ " + angB + "°。"
            ],
            conceptBasis: "三角形任一外角等於其不相鄰兩內角之和。",
            formula: "∠B ＝ 外角(C) − ∠A",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u5-gen3",
      templateId: "jhm8-u5-gen3",
      unitId: "jh8-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var polys = [
          { name: "圖形甲", n: 6, inner: 120 },
          { name: "圖形乙", n: 8, inner: 135 },
          { name: "圖形丙", n: 9, inner: 140 },
          { name: "圖形丁", n: 12, inner: 150 },
          { name: "圖形戊", n: 10, inner: 144 },
          { name: "圖形己", n: 15, inner: 156 }
        ];
        var offset = v % 3;
        var chosen = polys.slice(offset, offset + 4);
        var targetIdx = v % 4;
        var tgt = chosen[targetIdx];
        var ext = 180 - tgt.inner;
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "四種正多邊形磁磚的單一內角度數對照圖",
              yLabel: "單一內角 (°)",
              yMax: 180,
              bars: chosen.map(function (p) {
                return { label: p.name, value: p.inner, valueText: p.inner + "°" };
              })
            })
          : "";
        var built = buildOptions(
          { text: "正 " + tgt.n + " 邊形", reason: "正確：由圖讀出" + tgt.name + "內角為 " + tgt.inner + "°，外角 ＝ 180° − " + tgt.inner + "° ＝ " + ext + "°，邊數 n ＝ 360° ÷ " + ext + "° ＝ " + tgt.n + "。" },
          [
            { text: "正 " + (tgt.n - 2) + " 邊形", reason: "錯誤：內角和公式 (n − 2) 移項忘記加回 2。" },
            { text: "正 " + (tgt.n + 2) + " 邊形", reason: "錯誤：外角計算或除法失誤。" },
            { text: "正 " + (tgt.n + 4) + " 邊形", reason: "錯誤：誤判內外角對應關係。" }
          ],
          v
        );
        return {
          id: "jhm8-u5-gen3-v" + (v + 1),
          unitId: "jh8-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化圖表・正多邊形內角讀圖反推邊數",
          stem: "建築師展示四種正多邊形磁磚，其「單一內角度數」量測結果如柱狀圖所示。請依圖中數據判斷「" + tgt.name + "」是正幾邊形？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "從柱狀圖讀出" + tgt.name + "的單一內角為 " + tgt.inner + "°。",
              "計算單一外角 ＝ 180° − " + tgt.inner + "° ＝ " + ext + "°。",
              "由凸多邊形外角和 360° 得邊數 n ＝ 360° ÷ " + ext + "° ＝ " + tgt.n + "。"
            ],
            conceptBasis: "正 n 邊形每一外角 ＝ 360°/n ＝ 180° − 單一內角。",
            formula: "n ＝ 360° / (180° − 內角)",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },

    /* ==================== Ch6 (jh8-2-u3) 3 Generators ==================== */
    {
      id: "jhm8-u6-gen1",
      templateId: "jhm8-u6-gen1",
      unitId: "jh8-2-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var a1 = 22 + (v % 5) * 4;
        var a2 = 24 + ((v + 1) % 5) * 4;
        var ans = a1 + a2;
        var built = buildOptions(
          { text: ans + "°", reason: "正確：過轉折點作平行輔助線，由內錯角相等得 ∠P ＝ " + a1 + "° ＋ " + a2 + "° ＝ " + ans + "°。" },
          [
            { text: (180 - ans) + "°", reason: "錯誤：算出的是 ∠P 的補角。" },
            { text: Math.abs(a1 - a2) + "°", reason: "錯誤：誤將兩內錯角相減。" },
            { text: (ans + 15) + "°", reason: "錯誤：內錯角相加計算失誤。" }
          ],
          v
        );
        return {
          id: "jhm8-u6-gen1-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化・平行線轉折角",
          stem: "兩平行線 L₁ ∥ L₂ 間有一折線轉折點 P，折線與 L₁ 夾銳角 " + a1 + "°、與 L₂ 夾銳角 " + a2 + "°（兩銳角皆朝右開口），則中間向左開口的轉折角 ∠P 為多少度？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "過 P 點作直線 L₃ ∥ L₁ ∥ L₂。",
              "利用內錯角相等將 ∠P 拆為上下兩角之和：∠P ＝ " + a1 + "° ＋ " + a2 + "° ＝ " + ans + "°。"
            ],
            conceptBasis: "平行線間鋸齒折線滿足「左開口角和 ＝ 右開口角和」。",
            formula: "∠P ＝ ∠1 ＋ ∠2",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u6-gen2",
      templateId: "jhm8-u6-gen2",
      unitId: "jh8-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var triples = [
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25]
        ];
        var t = triples[v % triples.length];
        var scale = 1 + (v % 3);
        var d1 = 2 * t[0] * scale;
        var d2 = 2 * t[1] * scale;
        var side = t[2] * scale;
        var peri = 4 * side;
        var built = buildOptions(
          { text: peri + " 公分", reason: "正確：半對角線為 " + (d1 / 2) + " 與 " + (d2 / 2) + "，邊長 ＝ " + side + "，周長 ＝ 4 × " + side + " ＝ " + peri + " 公分。" },
          [
            { text: (2 * peri) + " 公分", reason: "錯誤：未將對角線先除以 2 就套畢氏定理，邊長變兩倍。" },
            { text: (d1 + d2) + " 公分", reason: "錯誤：誤將兩對角線相加當周長。" },
            { text: side + " 公分", reason: "錯誤：算出的是單邊長，忘記乘以 4 求周長。" }
          ],
          v
        );
        return {
          id: "jhm8-u6-gen2-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化・菱形對角線求周長",
          stem: "已知一菱形的兩條對角線長分別為 " + d1 + " 公分與 " + d2 + " 公分，則此菱形的周長為多少公分？",
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "菱形兩對角線互相垂直平分，半對角線為 " + (d1 / 2) + " 公分與 " + (d2 / 2) + " 公分。",
              "由畢氏定理得邊長 ＝ √(" + (d1 / 2) + "² ＋ " + (d2 / 2) + "²) ＝ " + side + " 公分。",
              "周長 ＝ 4 × " + side + " ＝ " + peri + " 公分。"
            ],
            conceptBasis: "菱形兩對角線互相垂直平分，四邊等長。",
            formula: "邊長 ＝ √((d₁/2)² ＋ (d₂/2)²)",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    },
    {
      id: "jhm8-u6-gen3",
      templateId: "jhm8-u6-gen3",
      unitId: "jh8-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var h = 6 + (v % 4) * 2;
        var mids = [9 + (v % 3), 12 + (v % 3), 15 + (v % 3), 18 + (v % 3)];
        var names = ["甲區", "乙區", "丙區", "丁區"];
        var targetIdx = v % 4;
        var mid = mids[targetIdx];
        var topBase = mid - 3 - (v % 3);
        var botBase = 2 * mid - topBase;
        var areas = mids.map(function (m) {
          return m * h;
        });
        var svgH = getSvgHelper();
        var svg = svgH
          ? svgH.barChart({
              title: "四座等高梯形花圃面積對照圖（單位：m²）",
              yLabel: "面積 (m²)",
              yMax: Math.ceil(areas[3] * 1.18),
              bars: names.map(function (nm, idx) {
                return { label: nm, value: areas[idx], valueText: String(areas[idx]) };
              })
            })
          : "";
        var built = buildOptions(
          { text: botBase + " 公尺", reason: "正確：由圖讀出" + names[targetIdx] + "面積為 " + areas[targetIdx] + "，中線 ＝ " + areas[targetIdx] + " ÷ " + h + " ＝ " + mid + "，下底 ＝ 2 × " + mid + " − " + topBase + " ＝ " + botBase + " 公尺。" },
          [
            { text: mid + " 公尺", reason: "錯誤：算出的是梯形中線長 " + mid + "，忘記再反求下底。" },
            { text: (botBase - 2) + " 公尺", reason: "錯誤：上下底平均計算失誤。" },
            { text: (2 * mid) + " 公尺", reason: "錯誤：算出的是「上底 ＋ 下底」，忘記扣除上底 " + topBase + "。" }
          ],
          v
        );
        return {
          id: "jhm8-u6-gen3-v" + (v + 1),
          unitId: "jh8-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化圖表・梯形面積讀圖反求下底",
          stem: "公園內有四座高度皆為 " + h + " 公尺的梯形花圃，各花圃面積如柱狀圖所示。若「" + names[targetIdx] + "」的上底為 " + topBase + " 公尺，請依圖中數據求" + names[targetIdx] + "的下底長度為何？",
          svgDiagram: svg,
          options: built.options,
          answer: built.answer,
          explanation: {
            steps: [
              "從柱狀圖讀出" + names[targetIdx] + "的面積為 " + areas[targetIdx] + " 平方公尺。",
              "由梯形面積 ＝ 中線 × 高，得中線長 ＝ " + areas[targetIdx] + " ÷ " + h + " ＝ " + mid + " 公尺。",
              "又中線 ＝ (上底 ＋ 下底)/2 ⇒ 下底 ＝ 2 × " + mid + " − " + topBase + " ＝ " + botBase + " 公尺。"
            ],
            conceptBasis: "梯形面積 ＝ 兩腰中點連線長 × 高 ＝ (上底 ＋ 下底) × 高 / 2。",
            formula: "下底 ＝ 2(面積 / 高) − 上底",
            optionAnalysis: built.optionAnalysis
          }
        };
      }
    }
  ];

  var staticByUnit = {
    /* ==================== Ch1 (jh8-1-u1) 6 Static Questions ==================== */
    "jh8-1-u1": [
      {
        id: "jhm8-u1-sq1",
        unitId: "jh8-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・地磚面積拼貼",
        stem: "阿哲用邊長為 100 公分的大正方形地磚，在右下角裁切掉一塊邊長為 15 公分的小正方形以閃避柱子，則剩餘 L 形地磚的面積最方便寫成下列哪一個乘積？",
        options: [
          { label: "A", text: "115 × 85 平方公分" },
          { label: "B", text: "100 × 85 平方公分" },
          { label: "C", text: "85 × 85 平方公分" },
          { label: "D", text: "115 × 15 平方公分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "剩餘面積 ＝ 100² − 15²。",
            "套用平方差公式：(100 ＋ 15)(100 − 15) ＝ 115 × 85 平方公分。"
          ],
          conceptBasis: "平方差公式幾何意義：大正方形挖去小正方形可重拼成 (a ＋ b)(a − b) 長方形。",
          formula: "100² − 15² ＝ 115 × 85",
          optionAnalysis: {
            A: "正確：(100 ＋ 15)(100 − 15) ＝ 115 × 85。",
            B: "錯誤：長邊漏加了 15 公分。",
            C: "錯誤：誤算成 (100 − 15)²。",
            D: "錯誤：寬邊誤用小正方形邊長 15。"
          }
        }
      },
      {
        id: "jhm8-u1-sq2",
        unitId: "jh8-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・多項式定義判別",
        stem: "下列四個關於 x 的代數式中，何者「屬於」x 的多項式？",
        options: [
          { label: "A", text: "3/x ＋ 2x − 1" },
          { label: "B", text: "|x − 4| ＋ 5" },
          { label: "C", text: "(1/3)x² − √5 x ＋ 7" },
          { label: "D", text: "x² ＋ √x − 2" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "多項式要求未知數 x 只能出現在分子且指數為非負整數，不可在分母、絕對值或根號內。",
            "選項 C 的係數雖有分數 1/3 與無理數 √5，但未知數 x 皆為非負整數次方，故為二次多項式。"
          ],
          conceptBasis: "多項式限制對象是「未知數 x」，係數可以為分數或根號。",
          formula: "(1/3)x² − √5 x ＋ 7 為 x 的二次多項式",
          optionAnalysis: {
            A: "錯誤：x 在分母，非多項式。",
            B: "錯誤：x 在絕對值內，非多項式。",
            C: "正確：係數含分數與根號不影響，x 僅有 2 次、1 次、0 次，為多項式。",
            D: "錯誤：x 在根號內，非多項式。"
          }
        }
      },
      {
        id: "jhm8-u1-sq3",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・分數型平方公式速算",
        stem: "利用乘法公式計算 (99.5)² 的值，其結果與下列何者相等？",
        options: [
          { label: "A", text: "9900.25" },
          { label: "B", text: "9900.5" },
          { label: "C", text: "9999.75" },
          { label: "D", text: "9899.75" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "將 99.5 寫成 (100 − 0.5)。",
            "(100 − 0.5)² ＝ 100² − 2 × 100 × 0.5 ＋ 0.5² ＝ 10000 − 100 ＋ 0.25 ＝ 9900.25。"
          ],
          conceptBasis: "差平方公式 (a − b)² ＝ a² − 2ab ＋ b²。",
          formula: "(100 − 0.5)² ＝ 10000 − 100 ＋ 0.25 ＝ 9900.25",
          optionAnalysis: {
            A: "正確：10000 − 100 ＋ 0.25 ＝ 9900.25。",
            B: "錯誤：誤將 0.5² 算成 0.5。",
            C: "錯誤：漏掉中間項 −2ab，誤算成 100² − 0.5²。",
            D: "錯誤：把 ＋0.25 誤寫成 −0.25。"
          }
        }
      },
      {
        id: "jhm8-u1-sq4",
        unitId: "jh8-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・除法原理反推除式",
        stem: "已知多項式 2x² ＋ 5x − 1 除以多項式 B，得商式為 (x ＋ 4)，餘式為 11，則多項式 B 為何？",
        options: [
          { label: "A", text: "2x − 3" },
          { label: "B", text: "2x ＋ 3" },
          { label: "C", text: "2x − 1" },
          { label: "D", text: "x − 3" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "依除法原理：2x² ＋ 5x − 1 ＝ B(x ＋ 4) ＋ 11。",
            "移項先扣掉餘式：B(x ＋ 4) ＝ 2x² ＋ 5x − 12。",
            "長除法（或十字交乘）得 2x² ＋ 5x − 12 ＝ (2x − 3)(x ＋ 4)，故 B ＝ 2x − 3。"
          ],
          conceptBasis: "反推除式公式：除式 ＝ (被除式 − 餘式) ÷ 商式。",
          formula: "B ＝ (2x² ＋ 5x − 12) ÷ (x ＋ 4) ＝ 2x − 3",
          optionAnalysis: {
            A: "正確：(2x − 3)(x ＋ 4) ＋ 11 ＝ 2x² ＋ 5x − 12 ＋ 11 ＝ 2x² ＋ 5x − 1。",
            B: "錯誤：展開為 2x² ＋ 11x ＋ 12，不符。",
            C: "錯誤：未扣掉餘式 11 即直接相除。",
            D: "錯誤：首項係數遺漏 2。"
          }
        }
      },
      {
        id: "jhm8-u1-sq5",
        unitId: "jh8-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・連續平方差 [超綱延伸]",
        stem: "[超綱延伸] 計算 (2 ＋ 1)(2² ＋ 1)(2⁴ ＋ 1)(2⁸ ＋ 1) ＋ 1 的結果為 2 的幾次方？",
        options: [
          { label: "A", text: "2¹⁶" },
          { label: "B", text: "2¹⁵" },
          { label: "C", text: "2¹⁴" },
          { label: "D", text: "2³²" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "在最前面補乘上 (2 − 1) ＝ 1，原式值不變。",
            "骨牌連鎖套用平方差：(2 − 1)(2 ＋ 1) ＝ 2² − 1 → (2² − 1)(2² ＋ 1) ＝ 2⁴ − 1 → … → 2¹⁶ − 1。",
            "最後加上 1：(2¹⁶ − 1) ＋ 1 ＝ 2¹⁶。"
          ],
          conceptBasis: "[超綱延伸] 補乘 (a − 1) 引發連續平方差連鎖消去。",
          formula: "(2 − 1)(2 ＋ 1)(2² ＋ 1)(2⁴ ＋ 1)(2⁸ ＋ 1) ＋ 1 ＝ 2¹⁶",
          optionAnalysis: {
            A: "正確：(2¹⁶ − 1) ＋ 1 ＝ 2¹⁶。",
            B: "錯誤：誤將各括號指數直接相加 1 ＋ 2 ＋ 4 ＋ 8 ＝ 15。",
            C: "錯誤：指數計算錯誤。",
            D: "錯誤：誤將 8 × 4 ＝ 32。"
          }
        }
      },
      {
        id: "jhm8-u1-sq6",
        unitId: "jh8-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・三項和平方 [超綱延伸]",
        stem: "[超綱延伸] 已知實數 a、b、c 滿足 a ＋ b ＋ c ＝ 10 且 a² ＋ b² ＋ c² ＝ 44，則 ab ＋ bc ＋ ca 的值為何？",
        options: [
          { label: "A", text: "28" },
          { label: "B", text: "56" },
          { label: "C", text: "14" },
          { label: "D", text: "32" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "套用三項和平方公式 (a ＋ b ＋ c)² ＝ a² ＋ b² ＋ c² ＋ 2(ab ＋ bc ＋ ca)。",
            "代入數值：10² ＝ 44 ＋ 2(ab ＋ bc ＋ ca) ⇒ 56 ＝ 2(ab ＋ bc ＋ ca)。",
            "兩邊除以 2 得 ab ＋ bc ＋ ca ＝ 28。"
          ],
          conceptBasis: "[超綱延伸] (a ＋ b ＋ c)² ＝ a² ＋ b² ＋ c² ＋ 2(ab ＋ bc ＋ ca)。",
          formula: "ab ＋ bc ＋ ca ＝ (100 − 44)/2 ＝ 28",
          optionAnalysis: {
            A: "正確：(100 − 44)/2 ＝ 28。",
            B: "錯誤：忘記除以 2，算出的是 2(ab ＋ bc ＋ ca) ＝ 56。",
            C: "錯誤：多除以 2。",
            D: "錯誤：減法計算失誤。"
          }
        }
      }
    ],

    /* ==================== Ch2 (jh8-1-u2) 6 Static Questions ==================== */
    "jh8-1-u2": [
      {
        id: "jhm8-u2-sq1",
        unitId: "jh8-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・十分逼近估算",
        stem: "已知 6.2² ＝ 38.44、6.3² ＝ 39.69、6.4² ＝ 40.96，則 √40 最接近下列哪一個一位小數？",
        options: [
          { label: "A", text: "6.2" },
          { label: "B", text: "6.3" },
          { label: "C", text: "6.4" },
          { label: "D", text: "6.5" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "由 39.69 ＜ 40 ＜ 40.96 可知 6.3 ＜ √40 ＜ 6.4。",
            "檢查中點 6.35² ＝ 40.3225 ＞ 40，故 √40 ＜ 6.35，四捨五入至小數第一位為 6.3。"
          ],
          conceptBasis: "十分逼近法搭配中點平方檢驗即可判斷四捨五入結果。",
          formula: "6.3² ＜ 40 ＜ 6.35² ⇒ √40 ≈ 6.3",
          optionAnalysis: {
            A: "錯誤：6.2² ＝ 38.44 遠小於 40。",
            B: "正確：40 介於 6.3² 與 6.35² 之間，最接近 6.3。",
            C: "錯誤：6.4² ＝ 40.96 距離 40 較遠。",
            D: "錯誤：6.5² ＝ 42.25 過大。"
          }
        }
      },
      {
        id: "jhm8-u2-sq2",
        unitId: "jh8-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考生活・梯子靠牆滑落",
        stem: "一把長 2.5 公尺的鋁梯斜靠在垂直牆面上，梯腳距離牆角 0.7 公尺。若梯頂沿牆面向下滑落 0.4 公尺，則梯腳會向外滑動多少公尺？",
        options: [
          { label: "A", text: "0.4 公尺" },
          { label: "B", text: "0.8 公尺" },
          { label: "C", text: "1.5 公尺" },
          { label: "D", text: "2.0 公尺" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "滑落前（7-24-25 縮小 10 倍）：原高度 ＝ √(2.5² − 0.7²) ＝ 2.4 公尺。",
            "滑落 0.4 公尺後，新高度 ＝ 2.4 − 0.4 ＝ 2.0 公尺，梯長仍為 2.5 公尺。",
            "由 3-4-5 比例得新梯腳距牆 ＝ √(2.5² − 2.0²) ＝ 1.5 公尺，故向外滑動 1.5 − 0.7 ＝ 0.8 公尺。"
          ],
          conceptBasis: "梯長固定為斜邊，前後兩次套用畢氏定理（7-24-25 與 3-4-5）。",
          formula: "1.5 − 0.7 ＝ 0.8 公尺",
          optionAnalysis: {
            A: "錯誤：誤以為梯頂下滑多少，梯腳就外滑多少（線性錯覺）。",
            B: "正確：梯腳由 0.7 公尺滑至 1.5 公尺，外滑 0.8 公尺。",
            C: "錯誤：1.5 公尺是滑落後梯腳距牆的總距離，忘記扣除原距離 0.7。",
            D: "錯誤：2.0 公尺是滑落後梯頂距地高度。"
          }
        }
      },
      {
        id: "jhm8-u2-sq3",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・直角三角形未定斜邊兩解",
        stem: "已知一直角三角形的其中兩邊長為 6 公分與 8 公分，則第三邊長可能為下列何者？",
        options: [
          { label: "A", text: "只有 10 公分" },
          { label: "B", text: "10 公分或 2√7 公分" },
          { label: "C", text: "10 公分或 2√14 公分" },
          { label: "D", text: "只有 2√7 公分" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "情況一：6 與 8 皆為股，則斜邊 ＝ √(6² ＋ 8²) ＝ 10 公分。",
            "情況二：8 為斜邊、6 為股，則另一股 ＝ √(8² − 6²) ＝ √28 ＝ 2√7 公分。"
          ],
          conceptBasis: "未指明哪一邊為斜邊時，須分「較長已知邊為股」與「較長已知邊為斜邊」討論。",
          formula: "c ＝ 10 或 b ＝ √(64 − 36) ＝ 2√7",
          optionAnalysis: {
            A: "錯誤：漏掉 8 當斜邊的情況。",
            B: "正確：共有 10 公分與 2√7 公分兩解。",
            C: "錯誤：化簡 √28 時錯寫成 2√14。",
            D: "錯誤：漏掉 6、8 皆為股的情況。"
          }
        }
      },
      {
        id: "jhm8-u2-sq4",
        unitId: "jh8-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・座標兩點距離與等腰判別",
        stem: "直角座標平面上有三點 A(1, 2)、B(4, 6)、C(5, −1)，則 △ABC 的形狀為何？",
        options: [
          { label: "A", text: "等腰直角三角形" },
          { label: "B", text: "正三角形" },
          { label: "C", text: "一般直角三角形（非等腰）" },
          { label: "D", text: "一般等腰三角形（非直角）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "計算三邊平方：AB² ＝ (4 − 1)² ＋ (6 − 2)² ＝ 9 ＋ 16 ＝ 25；AC² ＝ (5 − 1)² ＋ (−1 − 2)² ＝ 16 ＋ 9 ＝ 25；BC² ＝ (5 − 4)² ＋ (−1 − 6)² ＝ 1 ＋ 49 ＝ 50。",
            "因 AB ＝ AC ＝ 5 且 AB² ＋ AC² ＝ 25 ＋ 25 ＝ 50 ＝ BC²，故為等腰直角三角形（∠A ＝ 90°）。"
          ],
          conceptBasis: "由兩點距離公式算三邊平方，同時檢驗等邊與畢氏定理逆定理。",
          formula: "AB² ＝ AC² ＝ 25，AB² ＋ AC² ＝ BC² ＝ 50",
          optionAnalysis: {
            A: "正確：AB ＝ AC ＝ 5 且滿足畢氏定理，為等腰直角三角形。",
            B: "錯誤：BC ＝ 5√2 ≠ 5，非正三角形。",
            C: "錯誤：AB ＝ AC ＝ 5，確實為等腰。",
            D: "錯誤：滿足 25 ＋ 25 ＝ 50，必為直角三角形。"
          }
        }
      },
      {
        id: "jhm8-u2-sq5",
        unitId: "jh8-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・連鎖有理化裂項 [超綱延伸]",
        stem: "[超綱延伸] 計算 1/(√2 ＋ 1) ＋ 1/(√3 ＋ √2) ＋ 1/(√4 ＋ √3) ＋ … ＋ 1/(√100 ＋ √99) 的值為何？",
        options: [
          { label: "A", text: "9" },
          { label: "B", text: "10" },
          { label: "C", text: "11" },
          { label: "D", text: "99" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "每一項分母有理化：1/(√(k＋1) ＋ √k) ＝ √(k＋1) − √k。",
            "展開累加：(√2 − 1) ＋ (√3 − √2) ＋ (√4 − √3) ＋ … ＋ (√100 − √99)。",
            "中間項成對抵消，僅剩 √100 − 1 ＝ 10 − 1 ＝ 9。"
          ],
          conceptBasis: "[超綱延伸] 共軛有理化搭配裂項相消（望遠鏡級數）。",
          formula: "Σ(√(k＋1) − √k) ＝ √100 − √1 ＝ 9",
          optionAnalysis: {
            A: "正確：√100 − 1 ＝ 9。",
            B: "錯誤：忘記減去首項 −1。",
            C: "錯誤：將 −1 誤寫為 ＋1。",
            D: "錯誤：忘記開根號。"
          }
        }
      },
      {
        id: "jhm8-u2-sq6",
        unitId: "jh8-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・根號小數部分 [超綱延伸]",
        stem: "[超綱延伸] 設 √15 的整數部分為 a，小數部分為 b（0 ＜ b ＜ 1），則 b² ＋ 6b 的值為何？",
        options: [
          { label: "A", text: "6" },
          { label: "B", text: "15" },
          { label: "C", text: "9" },
          { label: "D", text: "3" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "因 3² ＝ 9 ＜ 15 ＜ 16 ＝ 4²，故整數部分 a ＝ 3，小數部分 b ＝ √15 − 3。",
            "移項得 b ＋ 3 ＝ √15，兩邊平方得 b² ＋ 6b ＋ 9 ＝ 15 ⇒ b² ＋ 6b ＝ 6。"
          ],
          conceptBasis: "[超綱延伸] 先分離根號整數與小數部分，再透過移項平方消去根號求代數式值。",
          formula: "(b ＋ 3)² ＝ 15 ⇒ b² ＋ 6b ＝ 6",
          optionAnalysis: {
            A: "正確：15 − 9 ＝ 6。",
            B: "錯誤：忘記移項扣掉 3² ＝ 9。",
            C: "錯誤：誤算成 3² ＝ 9。",
            D: "錯誤：計算失誤。"
          }
        }
      }
    ],

    /* ==================== Ch3 (jh8-1-u3) 6 Static Questions ==================== */
    "jh8-1-u3": [
      {
        id: "jhm8-u3-sq1",
        unitId: "jh8-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・四項分組因式分解",
        stem: "將四項多項式 ax ＋ ay − bx − by 因式分解，結果為何？",
        options: [
          { label: "A", text: "(a − b)(x ＋ y)" },
          { label: "B", text: "(a ＋ b)(x − y)" },
          { label: "C", text: "(a − b)(x − y)" },
          { label: "D", text: "(a ＋ b)(x ＋ y)" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "兩兩分組提公因式：a(x ＋ y) − b(x ＋ y)。",
            "再提出共同公因式 (x ＋ y)，得 (a − b)(x ＋ y)。"
          ],
          conceptBasis: "四項多項式採 2＋2 分組提公因式，注意提負號時括號內須變號。",
          formula: "a(x ＋ y) − b(x ＋ y) ＝ (a − b)(x ＋ y)",
          optionAnalysis: {
            A: "正確：展開即為 ax ＋ ay − bx − by。",
            B: "錯誤：正負號配對相反。",
            C: "錯誤：展開尾項為 ＋by，與原式 −by 不符。",
            D: "錯誤：全為正號，與原式不符。"
          }
        }
      },
      {
        id: "jhm8-u3-sq2",
        unitId: "jh8-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考生活・握手問題二次方程",
        stem: "一場國際青年論壇中，每位與會者皆與其他所有與會者各握手一次（不重複計算），總共握手 66 次，則共有幾位與會者？",
        options: [
          { label: "A", text: "11 位" },
          { label: "B", text: "12 位" },
          { label: "C", text: "13 位" },
          { label: "D", text: "14 位" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "設共有 x 位與會者，列式 x(x − 1)/2 ＝ 66 ⇒ x² − x − 132 ＝ 0。",
            "因式分解 (x − 12)(x ＋ 11) ＝ 0，取正整數解 x ＝ 12 位。"
          ],
          conceptBasis: "n 人互握一次總次數為 n(n − 1)/2。",
          formula: "x(x − 1)/2 ＝ 66 ⇒ x ＝ 12",
          optionAnalysis: {
            A: "錯誤：11 人僅握手 55 次。",
            B: "正確：12 × 11 / 2 ＝ 66 次。",
            C: "錯誤：13 人會握手 78 次。",
            D: "錯誤：14 人會握手 91 次。"
          }
        }
      },
      {
        id: "jhm8-u3-sq3",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・定價與銷售量應用",
        stem: "文創商店販售帆布袋，每件成本 100 元。原定價 180 元時每日可售出 40 件；若每降價 5 元，每日可多售出 5 件（即降價 x 元多售出 x 件）。若商店希望單日總利潤達 3500 元且想以較低定價衝高銷量，則每件應降價多少元？",
        options: [
          { label: "A", text: "10 元" },
          { label: "B", text: "30 元" },
          { label: "C", text: "20 元" },
          { label: "D", text: "40 元" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "原單件利潤 ＝ 180 − 100 ＝ 80 元。降價 x 元後，單件利潤 (80 − x) 元、銷量 (40 ＋ x) 件。",
            "列式 (80 − x)(40 ＋ x) ＝ 3500 ⇒ −x² ＋ 40x ＋ 3200 ＝ 3500 ⇒ x² − 40x ＋ 300 ＝ 0。",
            "分解 (x − 10)(x − 30) ＝ 0，得 x ＝ 10 或 30。因欲以較低定價衝高銷量，取降價較多者 x ＝ 30 元。"
          ],
          conceptBasis: "總利潤 ＝ 單件利潤 × 銷售量，並依題意篩選兩正根中之合適解。",
          formula: "(80 − x)(40 ＋ x) ＝ 3500 ⇒ x ＝ 10 或 30",
          optionAnalysis: {
            A: "錯誤：x ＝ 10 雖利潤也為 3500 元，但定價 170 元較高、銷量 50 件較少。",
            B: "正確：降價 30 元（定價 150 元）時銷量 70 件且利潤 50 × 70 ＝ 3500 元。",
            C: "錯誤：降價 20 元時利潤為 60 × 60 ＝ 3600 元（最大值）。",
            D: "錯誤：降價 40 元時利潤為 40 × 80 ＝ 3200 元。"
          }
        }
      },
      {
        id: "jhm8-u3-sq4",
        unitId: "jh8-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・判別式與首項非零",
        stem: "若關於 x 的一元二次方程式 kx² − 6x ＋ 3 ＝ 0 有兩個相異實數解，則 k 的範圍為何？",
        options: [
          { label: "A", text: "k ＜ 3" },
          { label: "B", text: "k ＜ 3 且 k ≠ 0" },
          { label: "C", text: "k ≤ 3 且 k ≠ 0" },
          { label: "D", text: "k ＞ 3" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "題目指明為「一元二次方程式」，故二次項係數必滿足 k ≠ 0。",
            "有兩相異實根 ⇒ Δ ＝ (−6)² − 4(k)(3) ＞ 0 ⇒ 36 − 12k ＞ 0 ⇒ k ＜ 3。",
            "合併條件得 k ＜ 3 且 k ≠ 0。"
          ],
          conceptBasis: "含參數一元二次方程式判別實根時，務必聯立檢查 a ≠ 0 與 Δ 符號。",
          formula: "k ≠ 0 且 36 − 12k ＞ 0",
          optionAnalysis: {
            A: "錯誤：漏掉 k ≠ 0（當 k ＝ 0 時退化為一元一次方程式，僅有一解）。",
            B: "正確：同時滿足 Δ ＞ 0 與 k ≠ 0。",
            C: "錯誤：k ＝ 3 時為重根（相等實根），非相異實根。",
            D: "錯誤：不等號方向反了。"
          }
        }
      },
      {
        id: "jhm8-u3-sq5",
        unitId: "jh8-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・降次代換求值 [超綱延伸]",
        stem: "[超綱延伸] 若 m 是一元二次方程式 x² − 3x − 1 ＝ 0 的一個解，則代數式 m³ − 4m² ＋ 2m ＋ 7 的值為何？",
        options: [
          { label: "A", text: "6" },
          { label: "B", text: "8" },
          { label: "C", text: "7" },
          { label: "D", text: "10" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由題意得 m² ＝ 3m ＋ 1（降次公式），且 m² − 3m ＝ 1。",
            "將高次式降次：m³ − 4m² ＋ 2m ＋ 7 ＝ m(m² − 3m − 1) − (m² − 3m − 1) ＋ 6。",
            "因 m² − 3m − 1 ＝ 0，整式直接簡化為 0 − 0 ＋ 6 ＝ 6。"
          ],
          conceptBasis: "[超綱延伸] 利用多項式除法或 m² ＝ 3m ＋ 1 降次，免去代入無理數根。",
          formula: "m³ − 4m² ＋ 2m ＋ 7 ＝ (m − 1)(m² − 3m − 1) ＋ 6 ＝ 6",
          optionAnalysis: {
            A: "正確：餘數為 6。",
            B: "錯誤：常數項變號失誤，算成 7 ＋ 1 ＝ 8。",
            C: "錯誤：誤以為前三項完全消去只剩 7。",
            D: "錯誤：降次展開係數錯誤。"
          }
        }
      },
      {
        id: "jhm8-u3-sq6",
        unitId: "jh8-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・看錯係數還原方程 [超綱延伸]",
        stem: "[超綱延伸] 解首項係數為 1 的一元二次方程式 x² ＋ bx ＋ c ＝ 0 時，甲生看錯常數項 c 解得兩根為 2 與 5；乙生看錯一次項係數 b 解得兩根為 −3 與 4，則原方程式的正確兩根為何？",
        options: [
          { label: "A", text: "x ＝ (7 ± √97) / 2" },
          { label: "B", text: "x ＝ 3 或 x ＝ 4" },
          { label: "C", text: "x ＝ −2 或 x ＝ 6" },
          { label: "D", text: "x ＝ 2 或 x ＝ −6" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "甲生沒看錯 b，由韋達定理得正確兩根之和 −b ＝ 2 ＋ 5 ＝ 7 ⇒ b ＝ −7。",
            "乙生沒看錯 c，由韋達定理得正確兩根之積 c ＝ (−3) × 4 ＝ −12。",
            "故原方程式為 x² − 7x − 12 ＝ 0，套公式解得 x ＝ (7 ± √(49 ＋ 48))/2 ＝ (7 ± √97)/2。"
          ],
          conceptBasis: "[超綱延伸] 韋達定理：看錯 c 不影響兩根和 (−b)；看錯 b 不影響兩根積 (c)。",
          formula: "x² − 7x − 12 ＝ 0 ⇒ x ＝ (7 ± √97)/2",
          optionAnalysis: {
            A: "正確：b ＝ −7, c ＝ −12，Δ ＝ 97，兩根為 (7 ± √97)/2。",
            B: "錯誤：將 c ＝ −12 誤寫成 ＋12 才分解成 (x − 3)(x − 4)。",
            C: "錯誤：兩根和為 4 ≠ 7。",
            D: "錯誤：兩根和為 −4 ≠ 7。"
          }
        }
      }
    ],

    /* ==================== Ch4 (jh8-2-u1) 6 Static Questions ==================== */
    "jh8-2-u1": [
      {
        id: "jhm8-u4-sq1",
        unitId: "jh8-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考生活・音樂廳座位排列",
        stem: "某音樂廳共有 15 排座位，第 1 排有 20 個座位，之後每一排都比前一排多 2 個座位，則這座音樂廳總共有多少個座位？",
        options: [
          { label: "A", text: "510 個" },
          { label: "B", text: "480 個" },
          { label: "C", text: "540 個" },
          { label: "D", text: "495 個" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "首項 a₁ ＝ 20，公差 d ＝ 2，項數 n ＝ 15。",
            "第 15 排座位數 a₁₅ ＝ 20 ＋ 14 × 2 ＝ 48 個。",
            "總座位數 S₁₅ ＝ 15 × (20 ＋ 48) / 2 ＝ 15 × 34 ＝ 510 個。"
          ],
          conceptBasis: "等差級數求和應用：Sₙ ＝ n(a₁ ＋ aₙ)/2。",
          formula: "S₁₅ ＝ 15(20 ＋ 48)/2 ＝ 510",
          optionAnalysis: {
            A: "正確：15 × 34 ＝ 510 個。",
            B: "錯誤：末項算錯成 44。",
            C: "錯誤：誤用 a₁₅ ＝ 20 ＋ 15 × 2 ＝ 50。",
            D: "錯誤：加法或乘法計算誤差。"
          }
        }
      },
      {
        id: "jhm8-u4-sq2",
        unitId: "jh8-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・奇數項等差級數秒殺",
        stem: "若一等差數列共有 11 項，且最中間的第 6 項 a₆ ＝ 25，則此等差數列全部 11 項的總和 S₁₁ 為何？",
        options: [
          { label: "A", text: "250" },
          { label: "B", text: "275" },
          { label: "C", text: "300" },
          { label: "D", text: "條件不足無法決定" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "利用對稱配對性質：a₁ ＋ a₁₁ ＝ 2a₆ ＝ 50。",
            "S₁₁ ＝ 11 × (a₁ ＋ a₁₁) / 2 ＝ 11 × a₆ ＝ 11 × 25 ＝ 275。"
          ],
          conceptBasis: "奇數項等差級數總和 ＝ 項數 × 正中央項。",
          formula: "S₁₁ ＝ 11 × a₆ ＝ 275",
          optionAnalysis: {
            A: "錯誤：誤乘 10 倍。",
            B: "正確：11 × 25 ＝ 275。",
            C: "錯誤：誤乘 12 倍。",
            D: "錯誤：不需知道首項與公差，只要知道正中央項即可唯一決定總和。"
          }
        }
      },
      {
        id: "jhm8-u4-sq3",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・細胞分裂等比數列",
        stem: "實驗室中某種細菌每經過 20 分鐘就會分裂一次，數量變為原來的 2 倍。若早上 8:00 時有 50 隻細菌，則到了早上 10:00 時共有多少隻細菌？",
        options: [
          { label: "A", text: "1600 隻" },
          { label: "B", text: "3200 隻" },
          { label: "C", text: "6400 隻" },
          { label: "D", text: "600 隻" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "從 8:00 到 10:00 共經過 120 分鐘，分裂次數 ＝ 120 ÷ 20 ＝ 6 次。",
            "細菌數量 ＝ 50 × 2⁶ ＝ 50 × 64 ＝ 3200 隻。"
          ],
          conceptBasis: "等比增長模型 N ＝ N₀ · rᵏ，先算清楚經過幾個週期 k。",
          formula: "50 × 2⁶ ＝ 3200",
          optionAnalysis: {
            A: "錯誤：少分裂 1 次，算成 50 × 2⁵ ＝ 1600。",
            B: "正確：經歷 6 個 20 分鐘，50 × 64 ＝ 3200 隻。",
            C: "錯誤：多分列 1 次，算成 50 × 2⁷ ＝ 6400。",
            D: "錯誤：誤用線性乘法 50 × 2 × 6 ＝ 600。"
          }
        }
      },
      {
        id: "jhm8-u4-sq4",
        unitId: "jh8-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・區段和成等差",
        stem: "已知一等差數列的前 10 項和 S₁₀ ＝ 80，前 20 項和 S₂₀ ＝ 220，則此數列的前 30 項和 S₃₀ 為何？",
        options: [
          { label: "A", text: "360" },
          { label: "B", text: "420" },
          { label: "C", text: "440" },
          { label: "D", text: "300" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "等差數列每固定 k 項的分段和亦成等差數列：S₁₀、(S₂₀ − S₁₀)、(S₃₀ − S₂₀) 成等差。",
            "前 10 項和 ＝ 80；第 11～20 項和 ＝ 220 − 80 ＝ 140（公差為 ＋60）。",
            "故第 21～30 項和 ＝ 140 ＋ 60 ＝ 200，因此 S₃₀ ＝ 220 ＋ 200 ＝ 420。"
          ],
          conceptBasis: "等差數列分段性質：Sₖ、S₂ₖ − Sₖ、S₃ₖ − S₂ₖ 成等差數列。",
          formula: "S₃₀ ＝ 80 ＋ 140 ＋ 200 ＝ 420",
          optionAnalysis: {
            A: "錯誤：誤以為 S₁₀, S₂₀, S₃₀ 本身成等差（220 ＋ 140 ＝ 360）。",
            B: "正確：三段和為 80, 140, 200，累加得 420。",
            C: "錯誤：誤將 220 乘以 2。",
            D: "錯誤：直接將 S₁₀ ＋ S₂₀ ＝ 300。"
          }
        }
      },
      {
        id: "jhm8-u4-sq5",
        unitId: "jh8-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・由 Sₙ 還原 aₙ [超綱延伸]",
        stem: "[超綱延伸] 已知某數列的前 n 項總和公式為 Sₙ ＝ 2n² ＋ 3n ＋ 1，則此數列的「首項 a₁」與「第 5 項 a₅」之和為何？",
        options: [
          { label: "A", text: "27" },
          { label: "B", text: "26" },
          { label: "C", text: "25" },
          { label: "D", text: "21" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "首項必用 a₁ ＝ S₁ ＝ 2(1²) ＋ 3(1) ＋ 1 ＝ 6（注意因常數項 ＋1 ≠ 0，故此數列從第 2 項起才等差）。",
            "第 5 項 a₅ ＝ S₅ − S₄ ＝ (50 ＋ 15 ＋ 1) − (32 ＋ 12 ＋ 1) ＝ 66 − 45 ＝ 21。",
            "故 a₁ ＋ a₅ ＝ 6 ＋ 21 ＝ 27。"
          ],
          conceptBasis: "[超綱延伸] 由 Sₙ 還原通項時，a₁ ＝ S₁ 須獨立計算，n ≥ 2 才用 Sₙ − Sₙ₋₁。",
          formula: "a₁ ＝ 6，a₅ ＝ S₅ − S₄ ＝ 21 ⇒ a₁ ＋ a₅ ＝ 27",
          optionAnalysis: {
            A: "正確：6 ＋ 21 ＝ 27。",
            B: "錯誤：誤把 n ＝ 1 代入 Sₙ − Sₙ₋₁ ＝ 4n ＋ 1 算成 a₁ ＝ 5，得 5 ＋ 21 ＝ 26。",
            C: "錯誤：計算誤差。",
            D: "錯誤：只算了 a₅ ＝ 21。"
          }
        }
      },
      {
        id: "jhm8-u4-sq6",
        unitId: "jh8-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・無窮等比級數先修 [超綱延伸]",
        stem: "[超綱延伸] 一顆彈性球從 16 公尺高處自由落下，每次觸地反彈高度為前一次高度的一半（即 8, 4, 2, …）。若只計算前 5 次「反彈上升」的總高度（8 ＋ 4 ＋ 2 ＋ 1 ＋ 0.5），其值為何？",
        options: [
          { label: "A", text: "15.5 公尺" },
          { label: "B", text: "15 公尺" },
          { label: "C", text: "16 公尺" },
          { label: "D", text: "31.5 公尺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "首項 a₁ ＝ 8，公比 r ＝ 1/2，項數 n ＝ 5。",
            "套用等比級數求和 S₅ ＝ 8(1 − (1/2)⁵) / (1 − 1/2) ＝ 16 × (31/32) ＝ 15.5 公尺。"
          ],
          conceptBasis: "[超綱延伸] 公比 0 ＜ r ＜ 1 的等比級數和 Sₙ ＝ a₁(1 − rⁿ)/(1 − r)。",
          formula: "8 ＋ 4 ＋ 2 ＋ 1 ＋ 0.5 ＝ 15.5",
          optionAnalysis: {
            A: "正確：前 5 次反彈上升總高度為 15.5 公尺。",
            B: "錯誤：漏加第 5 次的 0.5 公尺。",
            C: "錯誤：16 公尺是無窮多次反彈的極限總和。",
            D: "錯誤：誤把第一次自由落下的 16 公尺也加進去。"
          }
        }
      }
    ],

    /* ==================== Ch5 (jh8-2-u2) 6 Static Questions ==================== */
    "jh8-2-u2": [
      {
        id: "jhm8-u5-sq1",
        unitId: "jh8-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・飛鏢形凹四邊形角度",
        stem: "一個飛鏢形（凹四邊形）ABCD 中，三個銳尖角分別為 ∠A ＝ 38°、∠B ＝ 27°、∠C ＝ 35°，則向內凹進去的角 ∠ADC（小於 180° 者）為多少度？",
        options: [
          { label: "A", text: "100°" },
          { label: "B", text: "80°" },
          { label: "C", text: "260°" },
          { label: "D", text: "110°" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "延長 AD 交 BC 於 E，連續套用兩次三角形外角定理。",
            "∠ADC ＝ ∠A ＋ ∠B ＋ ∠C ＝ 38° ＋ 27° ＋ 35° ＝ 100°。"
          ],
          conceptBasis: "飛鏢形模型：凹角等於其餘三個內角之和。",
          formula: "∠ADC ＝ ∠A ＋ ∠B ＋ ∠C ＝ 100°",
          optionAnalysis: {
            A: "正確：38° ＋ 27° ＋ 35° ＝ 100°。",
            B: "錯誤：誤用 180° 減去三內角和。",
            C: "錯誤：260° 是凹四邊形內部的優角（360° − 100°）。",
            D: "錯誤：加法進位計算失誤。"
          }
        }
      },
      {
        id: "jhm8-u5-sq2",
        unitId: "jh8-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・尺規作圖等分線段",
        stem: "欲利用「中垂線尺規作圖」在線段 AB 上找到一點 P，使得 AP : PB ＝ 3 : 13，則「至少」需要進行幾次中垂線作圖？",
        options: [
          { label: "A", text: "3 次" },
          { label: "B", text: "4 次" },
          { label: "C", text: "5 次" },
          { label: "D", text: "16 次" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "總份數 ＝ 3 ＋ 13 ＝ 16 ＝ 2⁴。",
            "每次作中垂線可將目標區段二分，依序切出 1/2 → 1/4 → 1/8 → 3/16，至少需作 4 次中垂線。"
          ],
          conceptBasis: "若兩段比例為最簡整數比 m : n 且 m ＋ n ＝ 2ᵏ，則至少需作 k 次中垂線。",
          formula: "3 ＋ 13 ＝ 16 ＝ 2⁴ ⇒ 4 次",
          optionAnalysis: {
            A: "錯誤：3 次中垂線最小刻度僅達 1/8，無法定位 3/16。",
            B: "正確：16 ＝ 2⁴，至少需作 4 次中垂線。",
            C: "錯誤：4 次已足夠，不需 5 次。",
            D: "錯誤：誤把總份數 16 當成作圖次數。"
          }
        }
      },
      {
        id: "jhm8-u5-sq3",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・等腰三角形頂角底角分類",
        stem: "已知一個等腰三角形的其中一個內角為 70°，則此三角形的「頂角」可能為多少度？",
        options: [
          { label: "A", text: "只有 70°" },
          { label: "B", text: "只有 40°" },
          { label: "C", text: "70° 或 40°" },
          { label: "D", text: "70° 或 55°" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "情況一：70° 即為頂角，則兩底角皆為 (180° − 70°)/2 ＝ 55°（合理）。",
            "情況二：70° 為底角，則頂角為 180° − 2 × 70° ＝ 40°（合理）。",
            "故頂角可能為 70° 或 40°。"
          ],
          conceptBasis: "題目給定銳角未說明是頂角或底角時，須分兩種情況討論。",
          formula: "頂角 ＝ 70° 或 180° − 140° ＝ 40°",
          optionAnalysis: {
            A: "錯誤：漏掉 70° 當底角的情況。",
            B: "錯誤：漏掉 70° 當頂角的情況。",
            C: "正確：兩種情況皆合乎三角形內角和 180°。",
            D: "錯誤：55° 是底角度數，非頂角。"
          }
        }
      },
      {
        id: "jhm8-u5-sq4",
        unitId: "jh8-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・全等與角度推算",
        stem: "如題所述，△ABC 與 △ADE 皆為正三角形（點 B、C、D 共線且 D 在 BC 延長線上），連接 CE。試問 △ABD 與 △ACE 滿足哪一個全等性質？",
        options: [
          { label: "A", text: "SAS 全等" },
          { label: "B", text: "SSS 全等" },
          { label: "C", text: "ASA 全等" },
          { label: "D", text: "RHS 全等" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "手拉手正三角形模型：AB ＝ AC，AD ＝ AE。",
            "又 ∠BAC ＝ ∠DAE ＝ 60°，兩邊同加（或同減）公共角 ∠CAD 得 ∠BAD ＝ ∠CAE。",
            "由兩邊與其夾角對應相等，得 △ABD ≅ △ACE（SAS）。"
          ],
          conceptBasis: "共頂點雙正三角形「手拉手模型」必由 SAS 證全等。",
          formula: "AB ＝ AC，∠BAD ＝ ∠CAE，AD ＝ AE ⇒ SAS",
          optionAnalysis: {
            A: "正確：構成經典手拉手 SAS 全等。",
            B: "錯誤：第三邊 BD ＝ CE 是全等後的結論，非已知條件。",
            C: "錯誤：僅已知一組夾角相等，非兩角。",
            D: "錯誤：正三角形內角為 60°，非直角三角形。"
          }
        }
      },
      {
        id: "jhm8-u5-sq5",
        unitId: "jh8-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・樞紐定理與邊長比較 [超綱延伸]",
        stem: "[超綱延伸] 已知四邊形 ABCD 中，AB ＝ 7、BC ＝ 9、CD ＝ 5、DA ＝ 8，且對角線 AC 為整數，則 AC 共有幾個可能的整數值？",
        options: [
          { label: "A", text: "9 個" },
          { label: "B", text: "10 個" },
          { label: "C", text: "11 個" },
          { label: "D", text: "13 個" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "在 △ABC 中由三角不等式：9 − 7 ＜ AC ＜ 9 ＋ 7 ⇒ 2 ＜ AC ＜ 16。",
            "在 △ADC 中由三角不等式：8 − 5 ＜ AC ＜ 8 ＋ 5 ⇒ 3 ＜ AC ＜ 13。",
            "取交集得 3 ＜ AC ＜ 13，故整數 AC 可為 4, 5, 6, 7, 8, 9, 10, 11, 12，共 9 個。"
          ],
          conceptBasis: "[超綱延伸] 公共邊 AC 須同時滿足左右兩個三角形的三角不等式，取交集。",
          formula: "3 ＜ AC ＜ 13 ⇒ 9 個整數",
          optionAnalysis: {
            A: "正確：4 到 12 共 12 − 4 ＋ 1 ＝ 9 個整數。",
            B: "錯誤：計算整數個數時多算了端點 3 或 13。",
            C: "錯誤：多算了兩個端點。",
            D: "錯誤：只考慮了 △ABC 的範圍（3 到 15 共 13 個），忘記與 △ADC 取交集。"
          }
        }
      },
      {
        id: "jhm8-u5-sq6",
        unitId: "jh8-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・正弦定理先修 [超綱延伸]",
        stem: "[超綱延伸] 在 △ABC 中，已知 ∠A ＝ 30°、∠B ＝ 45°，且 BC ＝ 6（已知 sin 30° ＝ 1/2，sin 45° ＝ √2/2），利用正弦定理求 AC 的長度為何？",
        options: [
          { label: "A", text: "6√2" },
          { label: "B", text: "3√2" },
          { label: "C", text: "6√3" },
          { label: "D", text: "12" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由正弦定理 BC / sin A ＝ AC / sin B。",
            "代入 6 / (1/2) ＝ AC / (√2/2) ⇒ 12 ＝ 2·AC / √2 ⇒ AC ＝ 6√2（亦可過 C 作 AB 邊上的高 CH ＝ 6·sin 45° ＝ 3√2，再由 30°-60°-90° 直角三角形得 AC ＝ 2·CH ＝ 6√2）。"
          ],
          conceptBasis: "[超綱延伸] 正弦定理 a / sin A ＝ b / sin B（或作高拆成特殊直角三角形）。",
          formula: "AC ＝ 6 × (√2/2) / (1/2) ＝ 6√2",
          optionAnalysis: {
            A: "正確：AC ＝ 6√2。",
            B: "錯誤：算出的是 AB 邊上的高 CH ＝ 3√2。",
            C: "錯誤：誤將 sin 45° 記成 √3/2。",
            D: "錯誤：12 是外接圓直徑 2R ＝ 6 / (1/2)，非 AC。"
          }
        }
      }
    ],

    /* ==================== Ch6 (jh8-2-u3) 6 Static Questions ==================== */
    "jh8-2-u3": [
      {
        id: "jhm8-u6-sq1",
        unitId: "jh8-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・平行四邊形鄰角與對角",
        stem: "在平行四邊形 ABCD 中，已知 ∠A ＝ (3x ＋ 10)°、∠B ＝ (2x ＋ 20)°，則 ∠C 的度數為何？",
        options: [
          { label: "A", text: "80°" },
          { label: "B", text: "100°" },
          { label: "C", text: "110°" },
          { label: "D", text: "70°" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "平行四邊形鄰角互補：∠A ＋ ∠B ＝ 180°。",
            "(3x ＋ 10) ＋ (2x ＋ 20) ＝ 180 ⇒ 5x ＝ 150 ⇒ x ＝ 30。",
            "因對角相等，∠C ＝ ∠A ＝ 3(30) ＋ 10 ＝ 100°。"
          ],
          conceptBasis: "平行四邊形鄰角互補（相加 180°）、對角相等。",
          formula: "∠A ＋ ∠B ＝ 180° ⇒ ∠C ＝ ∠A ＝ 100°",
          optionAnalysis: {
            A: "錯誤：80° 是 ∠B 與 ∠D 的度數。",
            B: "正確：∠C ＝ ∠A ＝ 100°。",
            C: "錯誤：解方程常數項相加錯誤。",
            D: "錯誤：計算失誤。"
          }
        }
      },
      {
        id: "jhm8-u6-sq2",
        unitId: "jh8-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考生活・對角線垂直箏形風箏",
        stem: "小美製作一隻箏形風箏，其兩根互相垂直的竹骨架長度分別為 40 公分與 65 公分，則這隻風箏紙面的面積為多少平方公分？",
        options: [
          { label: "A", text: "1300 平方公分" },
          { label: "B", text: "2600 平方公分" },
          { label: "C", text: "1050 平方公分" },
          { label: "D", text: "650 平方公分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "箏形兩對角線互相垂直，面積 ＝ (1/2) × d₁ × d₂。",
            "代入得 (1/2) × 40 × 65 ＝ 1300 平方公分。"
          ],
          conceptBasis: "凡對角線互相垂直的四邊形，面積皆為兩對角線乘積的一半。",
          formula: "面積 ＝ (40 × 65)/2 ＝ 1300",
          optionAnalysis: {
            A: "正確：20 × 65 ＝ 1300 平方公分。",
            B: "錯誤：忘記除以 2。",
            C: "錯誤：誤算成 (40 ＋ 65) × 10。",
            D: "錯誤：多除以 2。"
          }
        }
      },
      {
        id: "jhm8-u6-sq3",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・平行四邊形內部任意點面積",
        stem: "在平行四邊形 ABCD 內部任取一點 P，連接 PA、PB、PC、PD。已知 △PAB 面積為 18、△PCD 面積為 24、△PBC 面積為 15，則 △PDA 的面積為何？",
        options: [
          { label: "A", text: "21" },
          { label: "B", text: "27" },
          { label: "C", text: "33" },
          { label: "D", text: "19" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "平行四邊形內部任一點 P 滿足：△PAB ＋ △PCD ＝ △PBC ＋ △PDA（皆等於總面積的一半）。",
            "代入數值：18 ＋ 24 ＝ 15 ＋ △PDA ⇒ 42 ＝ 15 ＋ △PDA ⇒ △PDA ＝ 27。"
          ],
          conceptBasis: "過 P 作對邊的高，上下兩三角形高之和即平行四邊形的高，故對面兩塊面積和相等。",
          formula: "△PAB ＋ △PCD ＝ △PBC ＋ △PDA",
          optionAnalysis: {
            A: "錯誤：誤算為 (18 ＋ 24)/2 ＝ 21。",
            B: "正確：42 − 15 ＝ 27。",
            C: "錯誤：加減配對錯誤（算成 18 ＋ 15）。",
            D: "錯誤：計算錯誤。"
          }
        }
      },
      {
        id: "jhm8-u6-sq4",
        unitId: "jh8-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・長方形紙條折疊角度",
        stem: "將一條上下兩邊平行的長方形紙帶沿直線 EF 折疊，若折疊後與原邊夾出 ∠EFB ＝ 62°，則折疊後形成的 ∠AED'（紙帶上方殘留角）為多少度？",
        options: [
          { label: "A", text: "56°" },
          { label: "B", text: "62°" },
          { label: "C", text: "118°" },
          { label: "D", text: "124°" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "因紙帶上下平行，由內錯角相等得 ∠DEF ＝ ∠EFB ＝ 62°。",
            "因折疊對稱，折過去的角 ∠D'EF ＝ ∠DEF ＝ 62°。",
            "故平角扣去兩倍折角：∠AED' ＝ 180° − 2 × 62° ＝ 180° − 124° ＝ 56°。"
          ],
          conceptBasis: "長方形紙帶折疊必同時運用「平行線內錯角相等」與「折疊角相等」。",
          formula: "180° − 2 × 62° ＝ 56°",
          optionAnalysis: {
            A: "正確：180° − 124° ＝ 56°。",
            B: "錯誤：62° 是單一折角 ∠DEF。",
            C: "錯誤：只扣了一次 62°（180° − 62° ＝ 118°）。",
            D: "錯誤：124° 是 2 × 62°，忘記用 180° 減去。"
          }
        }
      },
      {
        id: "jhm8-u6-sq5",
        unitId: "jh8-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・梯形中線被對角線截段 [超綱延伸]",
        stem: "[超綱延伸] 已知梯形 ABCD 的上底 AD ＝ 10、下底 BC ＝ 22，中線 MN 分別交對角線 BD、AC 於 P、Q 兩點，則線段 PQ 的長度為何？",
        options: [
          { label: "A", text: "6" },
          { label: "B", text: "12" },
          { label: "C", text: "16" },
          { label: "D", text: "5" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "在 △ABD 中，MP 為兩邊中點連線 ＝ (1/2)AD ＝ 5；同理在 △ACD 中，QN ＝ (1/2)AD ＝ 5。",
            "整條梯形中線 MN ＝ (10 ＋ 22)/2 ＝ 16。",
            "故中央截段 PQ ＝ MN − MP − QN ＝ 16 − 5 − 5 ＝ 6（即公式 (下底 − 上底)/2 ＝ (22 − 10)/2 ＝ 6）。"
          ],
          conceptBasis: "[超綱延伸] 梯形中線被兩對角線截出之中央線段長度 ＝ (下底 − 上底) / 2。",
          formula: "PQ ＝ (22 − 10) / 2 ＝ 6",
          optionAnalysis: {
            A: "正確：(22 − 10)/2 ＝ 6。",
            B: "錯誤：忘記除以 2，算成 22 − 10 ＝ 12。",
            C: "錯誤：16 是整條中線 MN 的長度。",
            D: "錯誤：5 是兩側線段 MP 或 QN 的長度。"
          }
        }
      },
      {
        id: "jhm8-u6-sq6",
        unitId: "jh8-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖素養・未知順序平行四邊形三解 [超綱延伸]",
        stem: "[超綱延伸] 座標平面上有三點 A(0, 0)、B(4, 1)、C(2, 5)。若欲找第四點 D 使這四點能構成一個平行四邊形（不限定頂點順序），則所有可能的 D 點之 x 座標總和為何？",
        options: [
          { label: "A", text: "6" },
          { label: "B", text: "4" },
          { label: "C", text: "2" },
          { label: "D", text: "12" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "三種可能頂點位置分別為：D₁ ＝ A ＋ B − C ＝ (2, −4)；D₂ ＝ A ＋ C − B ＝ (−2, 4)；D₃ ＝ B ＋ C − A ＝ (6, 6)。",
            "三個 x 座標總和 ＝ 2 ＋ (−2) ＋ 6 ＝ 6（通則：D₁ ＋ D₂ ＋ D₃ ＝ A ＋ B ＋ C，故 x 座標總和必等於 x(A) ＋ x(B) ＋ x(C) ＝ 0 ＋ 4 ＋ 2 ＝ 6）。"
          ],
          conceptBasis: "[超綱延伸] 未限定頂點順序時平行四邊形第四頂點有 3 解，且三解之和恰等於原三點之和。",
          formula: "x₁ ＋ x₂ ＋ x₃ ＝ 2 ＋ (−2) ＋ 6 ＝ 6",
          optionAnalysis: {
            A: "正確：2 ＋ (−2) ＋ 6 ＝ 6。",
            B: "錯誤：漏算其中一解。",
            C: "錯誤：只算了單一解 D₁ 的 x 座標。",
            D: "錯誤：誤乘以 2。"
          }
        }
      }
    ]
  };

  window.JH_MATH_EXTRA_G8 = {
    gradeId: "jh8",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
