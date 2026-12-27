/* 國中數學七年級 5 倍混合題庫：36 題會考生活素養靜態庫 ＋ 18 組確定性參數化產生器（含 6 組動態圖表讀圖題） */
(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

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

  function lcm(a, b) {
    return Math.abs(Math.round(a) * Math.round(b)) / gcd(a, b);
  }

  function fmtNum(n) {
    var r = Math.round(n * 100) / 100;
    if (r === 0) return "0";
    return r < 0 ? "−" + String(Math.abs(r)) : String(r);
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
    num = num / g;
    den = den / g;
    if (den === 1) return num < 0 ? "−" + Math.abs(num) : String(num);
    return (num < 0 ? "−" : "") + Math.abs(num) + "/" + den;
  }

  function buildOptions(correctObj, wrongObjs, variantIndex) {
    var v = Math.abs(Number(variantIndex) || 0);
    var ansPos = v % 4;
    var shift = Math.floor(v / 4) % 3;
    var rotatedWrongs = [
      wrongObjs[shift % 3],
      wrongObjs[(shift + 1) % 3],
      wrongObjs[(shift + 2) % 3]
    ];
    var items = [];
    var wIdx = 0;
    for (var i = 0; i < 4; i++) {
      if (i === ansPos) {
        items.push({ label: LABELS[i], text: String(correctObj.text), analysis: String(correctObj.analysis) });
      } else {
        var w = rotatedWrongs[wIdx++];
        items.push({ label: LABELS[i], text: String(w.text), analysis: String(w.analysis) });
      }
    }
    var options = items.map(function (it) {
      return { label: it.label, text: it.text };
    });
    var optionAnalysis = {};
    items.forEach(function (it) {
      optionAnalysis[it.label] = it.analysis;
    });
    return {
      options: options,
      answer: LABELS[ansPos],
      optionAnalysis: optionAnalysis
    };
  }

  function renderLineChart(cfg) {
    if (typeof window !== "undefined" && window.TW_STEM_SVG && typeof window.TW_STEM_SVG.lineChart === "function") {
      return window.TW_STEM_SVG.lineChart(cfg);
    }
    return "";
  }

  function renderBarChart(cfg) {
    if (typeof window !== "undefined" && window.TW_STEM_SVG && typeof window.TW_STEM_SVG.barChart === "function") {
      return window.TW_STEM_SVG.barChart(cfg);
    }
    return "";
  }

  /* ==================== 36 題會考生活素養靜態題庫（每單元 6 題） ==================== */
  var staticByUnit = {
    "jh7-1-u1": [
      {
        id: "jh7-1-u1-s1",
        unitId: "jh7-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・海拔溫差",
        stem: "玉山北峰氣象站清晨測得氣溫為 −4°C，中午氣溫上升了 11°C，傍晚時又比中午下降了 9°C，則傍晚的氣溫為多少度？",
        options: [
          { label: "A", text: "−2°C" },
          { label: "B", text: "2°C" },
          { label: "C", text: "−6°C" },
          { label: "D", text: "6°C" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "中午氣溫 ＝ −4 ＋ 11 ＝ 7°C。",
            "傍晚氣溫 ＝ 7 − 9 ＝ −2°C。"
          ],
          conceptBasis: "上升記為正、下降記為負，依序作正負整數加減運算。",
          formula: "(−4) ＋ 11 − 9 ＝ −2",
          optionAnalysis: {
            A: "正確！−4 ＋ 11 − 9 ＝ −2°C。",
            B: "最後一步誤算 9 − 7 ＝ ＋2°C。",
            C: "誤將清晨 −4 當作 −8 或加減符號錯。",
            D: "忽略清晨的負號，算成 4 ＋ 11 − 9 ＝ 6°C。"
          }
        }
      },
      {
        id: "jh7-1-u1-s2",
        unitId: "jh7-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "數線對稱",
        stem: "數線上點 A(−8) 與點 B(b) 以點 M(−2) 為對稱中心（即 M 為線段 AB 的中點），則點 B 的坐標 b 為何？",
        options: [
          { label: "A", text: "4" },
          { label: "B", text: "−5" },
          { label: "C", text: "6" },
          { label: "D", text: "−14" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由中點公式：(−8 ＋ b) ÷ 2 ＝ −2。",
            "−8 ＋ b ＝ −4 ⇒ b ＝ 4。",
            "幾何驗算：−8 往右 6 單位到 −2，再往右 6 單位即達 ＋4。"
          ],
          conceptBasis: "中點到兩端點距離相等，或套用 M ＝ (a ＋ b)/2。",
          formula: "(−8 ＋ b)/2 ＝ −2 ⇒ b ＝ 4",
          optionAnalysis: {
            A: "正確！−8 與 4 的中點為 (−8 ＋ 4)/2 ＝ −2。",
            B: "誤將 (−8 ＋ (−2))/2 ＝ −5 當成 b。",
            C: "只算了單側距離 6，忘記從 −2 往右推。",
            D: "方向往左推反了，算成 −8 − 6 ＝ −14。"
          }
        }
      },
      {
        id: "jh7-1-u1-s3",
        unitId: "jh7-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・基準點計分",
        stem: "某班以 75 分為基準，紀錄 5 位同學的數學小考成績相對基準的差值分別為：＋8、−5、＋12、−7、＋2。這 5 位同學的平均分數為何？",
        options: [
          { label: "A", text: "77 分" },
          { label: "B", text: "75 分" },
          { label: "C", text: "79 分" },
          { label: "D", text: "73 分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "計算相對差值總和：8 − 5 ＋ 12 − 7 ＋ 2 ＝ 10。",
            "差值的平均值 ＝ 10 ÷ 5 ＝ ＋2 分。",
            "實際平均分數 ＝ 基準 75 ＋ 2 ＝ 77 分。"
          ],
          conceptBasis: "基準點計算法：平均數 ＝ 基準值 ＋ (各差值總和 ÷ 個數)。",
          formula: "75 ＋ (8 − 5 ＋ 12 − 7 ＋ 2)/5 ＝ 77",
          optionAnalysis: {
            A: "正確！差值和為 ＋10，平均高於基準 2 分，得 77 分。",
            B: "誤以為正負差值剛好抵銷為 0。",
            C: "計算正負和時漏減負值。",
            D: "將平均差值 ＋2 誤減成 75 − 2 ＝ 73。"
          }
        }
      },
      {
        id: "jh7-1-u1-s4",
        unitId: "jh7-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "科學記號素養・光速",
        stem: "光在真空中每秒約行進 3 × 10⁸ 公尺，若太陽光從太陽傳到地球約需 500 秒，則太陽與地球的距離約為多少公里？（注意單位為公里！）",
        options: [
          { label: "A", text: "1.5 × 10⁸ 公里" },
          { label: "B", text: "1.5 × 10¹¹ 公里" },
          { label: "C", text: "1.5 × 10¹⁰ 公里" },
          { label: "D", text: "15 × 10⁷ 公里" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "距離（公尺）＝ (3 × 10⁸) × (5 × 10²) ＝ 15 × 10¹⁰ ＝ 1.5 × 10¹¹ 公尺。",
            "換算為公里（1 公里 ＝ 10³ 公尺）：(1.5 × 10¹¹) ÷ 10³ ＝ 1.5 × 10⁸ 公里。"
          ],
          conceptBasis: "科學記號乘除搭配公制單位換算（公尺轉公里須除以 10³）。",
          formula: "(3 × 10⁸ × 500) ÷ 10³ ＝ 1.5 × 10⁸",
          optionAnalysis: {
            A: "正確！1.5 × 10¹¹ 公尺 ＝ 1.5 × 10⁸ 公里。",
            B: "忘記將公尺換算成公里（少除以 10³）。",
            C: "進位與單位換算少除一次 10。",
            D: "係數 15 不符合 1 ≤ a ＜ 10 的科學記號規範。"
          }
        }
      },
      {
        id: "jh7-1-u1-s5",
        unitId: "jh7-1-u1",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "拔尖素養・微米奈米",
        stem: "已知 1 微米 ＝ 10⁻⁶ 公尺，1 奈米 ＝ 10⁻⁹ 公尺。某種 PM2.5 細懸浮微粒直徑為 2.5 微米，某病毒直徑為 50 奈米，則該微粒直徑是該病毒直徑的多少倍？",
        options: [
          { label: "A", text: "50 倍" },
          { label: "B", text: "500 倍" },
          { label: "C", text: "5 倍" },
          { label: "D", text: "20 倍" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "微粒直徑 ＝ 2.5 × 10⁻⁶ 公尺。",
            "病毒直徑 ＝ 50 × 10⁻⁹ ＝ 5 × 10⁻⁸ 公尺。",
            "倍數 ＝ (2.5 × 10⁻⁶) ÷ (5 × 10⁻⁸) ＝ 0.5 × 10⁻⁶⁻⁽⁻⁸⁾ ＝ 0.5 × 10² ＝ 50 倍。"
          ],
          conceptBasis: "將不同尺度統一換算為公尺後再作科學記號除法，注意負數相減變加法。",
          formula: "(2.5 × 10⁻⁶) ÷ (5 × 10⁻⁸) ＝ 50",
          optionAnalysis: {
            A: "正確！2500 奈米 ÷ 50 奈米 ＝ 50 倍。",
            B: "誤將 50 奈米寫成 5 × 10⁻⁹ 公尺。",
            C: "指數相減少算一個數量級。",
            D: "分子分母倒置或計算錯誤。"
          }
        }
      },
      {
        id: "jh7-1-u1-s6",
        unitId: "jh7-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "超綱延伸・絕對值區間",
        stem: "[超綱延伸] 某精密零件標準長度為 15.0 毫米，誤差容許範圍以絕對值不等式表示為 |x − 15.0| ≤ 0.25。下列哪一個實測長度「不合格」？",
        options: [
          { label: "A", text: "14.78 毫米" },
          { label: "B", text: "15.25 毫米" },
          { label: "C", text: "14.72 毫米" },
          { label: "D", text: "15.19 毫米" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "|x − 15.0| ≤ 0.25 ⇔ 15.0 − 0.25 ≤ x ≤ 15.0 ＋ 0.25。",
            "合格區間為 14.75 ≤ x ≤ 15.25（毫米）。",
            "檢驗選項：14.72 ＜ 14.75，超出容許誤差，故不合格。"
          ],
          conceptBasis: "品管公差以 |x − a| ≤ r 表示閉區間 [a − r, a ＋ r]。",
          formula: "14.75 ≤ x ≤ 15.25 ⇒ 14.72 不合格",
          optionAnalysis: {
            A: "14.78 ∈ [14.75, 15.25]，合格。",
            B: "15.25 落在右端點（含等號），合格。",
            C: "正確！|14.72 − 15.0| ＝ 0.28 ＞ 0.25，不合格。",
            D: "15.19 ∈ [14.75, 15.25]，合格。"
          }
        }
      }
    ],

    "jh7-1-u2": [
      {
        id: "jh7-1-u2-s1",
        unitId: "jh7-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎素養・週期",
        stem: "甲公車每 12 分鐘發一班車，乙公車每 18 分鐘發一班車。兩車在上午 7:00 同時從總站發車，請問下一次同時發車是在上午幾點幾分？",
        options: [
          { label: "A", text: "7:36" },
          { label: "B", text: "7:30" },
          { label: "C", text: "7:06" },
          { label: "D", text: "8:12" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "下一次同時發車的間隔時間為 12 與 18 的最小公倍數 [12, 18]。",
            "12 ＝ 2² × 3，18 ＝ 2 × 3² ⇒ [12, 18] ＝ 2² × 3² ＝ 36 分鐘。",
            "7:00 ＋ 36 分鐘 ＝ 7:36。"
          ],
          conceptBasis: "雙週期同時再相遇問題求最小公倍數（LCM）。",
          formula: "[12, 18] ＝ 36 分鐘 ⇒ 7:36",
          optionAnalysis: {
            A: "正確！36 分鐘後即 7:36。",
            B: "誤將 12 ＋ 18 ＝ 30 當作同時發車間隔。",
            C: "誤求最大公因數 (12, 18) ＝ 6 分鐘。",
            D: "算成 72 分鐘（非最小公倍數）。"
          }
        }
      },
      {
        id: "jh7-1-u2-s2",
        unitId: "jh7-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "負分數生活應用",
        stem: "一條長 12 公尺的彩帶，佈置教室先剪去全長的 1/3，再從剩下的部分剪去 3/4，最後還剩下多少公尺的彩帶？",
        options: [
          { label: "A", text: "2 公尺" },
          { label: "B", text: "1 公尺" },
          { label: "C", text: "3 公尺" },
          { label: "D", text: "6 公尺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "第一次剪去全長的 1/3 後，剩下 12 × (1 − 1/3) ＝ 12 × 2/3 ＝ 8 公尺。",
            "第二次從剩下的 8 公尺剪去 3/4，剩下 8 × (1 − 3/4) ＝ 8 × 1/4 ＝ 2 公尺。"
          ],
          conceptBasis: "連續比例扣減須留意第二次的基準量是「剩下的部分」而非原全長。",
          formula: "12 × (2/3) × (1/4) ＝ 2",
          optionAnalysis: {
            A: "正確！最後剩下 2 公尺。",
            B: "計算 8 × 1/4 誤算。",
            C: "誤以為剩下 12 × 1/4 ＝ 3 公尺。",
            D: "誤將第二次減去 3/4 當作剩下 3/4（8 × 3/4 ＝ 6）。"
          }
        }
      },
      {
        id: "jh7-1-u2-s3",
        unitId: "jh7-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・餘數轉GCD",
        stem: "老師買了 77 枝原子筆與 104 本筆記本平均分給班上若干位表現優異的同學，結果原子筆剩下 5 枝，筆記本不足 4 本。請問表現優異的同學「最多」有幾位？",
        options: [
          { label: "A", text: "18 位" },
          { label: "B", text: "36 位" },
          { label: "C", text: "12 位" },
          { label: "D", text: "9 位" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "原子筆剩下 5 枝 ⇒ 實際分掉 77 − 5 ＝ 72 枝。",
            "筆記本不足 4 本 ⇒ 若補上 4 本剛好分完，即 104 ＋ 4 ＝ 108 本。",
            "人數必為 72 與 108 的公因數，且須大於餘數 5 與不足數 4。",
            "(72, 108) ＝ 36，檢驗 36 ＞ 5，故最多有 36 位同學。"
          ],
          conceptBasis: "平分剩餘要先減、不足要先加，再求最大公因數並驗證大於餘數。",
          formula: "(77 − 5, 104 ＋ 4) ＝ (72, 108) ＝ 36",
          optionAnalysis: {
            A: "18 只是公因數之一，非最大公因數。",
            B: "正確！(72, 108) ＝ 36 位。",
            C: "12 並非最大公因數。",
            D: "9 並非最大公因數。"
          }
        }
      },
      {
        id: "jh7-1-u2-s4",
        unitId: "jh7-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・磁磚拼排",
        stem: "工人想用長 18 公分、寬 12 公分的相同長方形磁磚，以相同方向無縫拼出一個「最小的正方形」，請問至少需要幾塊這樣的磁磚？",
        options: [
          { label: "A", text: "6 塊" },
          { label: "B", text: "36 塊" },
          { label: "C", text: "12 塊" },
          { label: "D", text: "9 塊" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "拼出的最小正方形邊長為 [18, 12] ＝ 36 公分。",
            "長邊方向需排 36 ÷ 18 ＝ 2 塊；寬邊方向需排 36 ÷ 12 ＝ 3 塊。",
            "總塊數 ＝ 2 × 3 ＝ 6 塊。"
          ],
          conceptBasis: "由小拼大先以 LCM 求正方形邊長，再分別除以長與寬相乘得總塊數。",
          formula: "邊長 ＝ [18, 12] ＝ 36 ⇒ 總塊數 ＝ (36/18) × (36/12) ＝ 6",
          optionAnalysis: {
            A: "正確！2 × 3 ＝ 6 塊。",
            B: "36 是正方形的邊長（公分），不是磁磚塊數！",
            C: "誤將邊長除以最大公因數或算錯排數。",
            D: "誤算成 3 × 3 ＝ 9 塊。"
          }
        }
      },
      {
        id: "jh7-1-u2-s5",
        unitId: "jh7-1-u2",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "指數律位數估算",
        stem: "將乘積 16³ × 25⁵ 乘開後，它是一個幾位數？",
        options: [
          { label: "A", text: "11 位數" },
          { label: "B", text: "12 位數" },
          { label: "C", text: "10 位數" },
          { label: "D", text: "13 位數" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "全數化為質因數 2 與 5 的次方：16³ ＝ (2⁴)³ ＝ 2¹²；25⁵ ＝ (5²)⁵ ＝ 5¹⁰。",
            "配對成 10 的次方：2¹² × 5¹⁰ ＝ 2² × (2¹⁰ × 5¹⁰) ＝ 4 × 10¹⁰。",
            "4 × 10¹⁰ 是 4 後面跟著 10 個 0，共 1 ＋ 10 ＝ 11 位數。"
          ],
          conceptBasis: "將底數拆成 2 與 5 後湊成 10ⁿ，化為科學記號 a × 10ⁿ 即為 n ＋ 1 位數。",
          formula: "16³ × 25⁵ ＝ 4 × 10¹⁰ ⇒ 11 位數",
          optionAnalysis: {
            A: "正確！4 × 10¹⁰ 為 11 位數。",
            B: "誤以為 4 是兩位數或算錯指數。",
            C: "漏加首位的 1 位，把 10¹⁰ 當成 10 位數。",
            D: "誤將指數 12 直接當成 10 的次方。"
          }
        }
      },
      {
        id: "jh7-1-u2-s6",
        unitId: "jh7-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "超綱延伸・正因數奇偶",
        stem: "[超綱延伸] 走廊上有 1 到 50 號共 50 盞原本全部關閉的電燈。第 1 個人把 1 的倍數號燈拉一次開關，第 2 個人把 2 的倍數號燈拉一次，依此類推直到第 50 個人拉完。最後總共有幾盞燈是「亮著」的？",
        options: [
          { label: "A", text: "7 盞" },
          { label: "B", text: "8 盞" },
          { label: "C", text: "25 盞" },
          { label: "D", text: "5 盞" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "編號 n 的電燈會被拉動的次數，等於 n 的「正因數個數」。",
            "原本關閉的燈最後要「亮著」，必須被拉動「奇數次」，即 n 有奇數個正因數。",
            "正因數個數為奇數 ⇔ n 為完全平方數（指數皆偶數）。",
            "1 到 50 中的完全平方數為 1², 2², 3², 4², 5², 6², 7²（即 1, 4, 9, 16, 25, 36, 49），共 7 盞。"
          ],
          conceptBasis: "只有完全平方數的正因數個數為奇數，其餘正整數因數皆成對出現為偶數個。",
          formula: "1² ~ 7² ≤ 50 ＜ 8² ⇒ 共 7 盞",
          optionAnalysis: {
            A: "正確！7² ＝ 49 ≤ 50，共有 7 盞亮著。",
            B: "8² ＝ 64 ＞ 50，已超出 50 盞燈的範圍。",
            C: "誤以為是偶數或奇數編號的燈（50 ÷ 2 ＝ 25）。",
            D: "漏數 36 與 49 兩盞。"
          }
        }
      }
    ],

    "jh7-1-u3": [
      {
        id: "jh7-1-u3-s1",
        unitId: "jh7-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎素養・年齡",
        stem: "爸爸今年 42 歲，兒子今年 12 歲，請問幾年後爸爸的年齡會恰好是兒子年齡的 3 倍？",
        options: [
          { label: "A", text: "3 年後" },
          { label: "B", text: "6 年後" },
          { label: "C", text: "4 年後" },
          { label: "D", text: "5 年後" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設 x 年後爸爸年齡是兒子的 3 倍，此時爸爸 (42 ＋ x) 歲，兒子 (12 ＋ x) 歲。",
            "列式：42 ＋ x ＝ 3(12 ＋ x) ⇒ 42 ＋ x ＝ 36 ＋ 3x。",
            "移項得 2x ＝ 6 ⇒ x ＝ 3 年後（驗算：45 ＝ 3 × 15 ✓）。"
          ],
          conceptBasis: "年齡問題兩人的年齡同步增加 x 歲，且兩人年齡差永遠不變。",
          formula: "42 ＋ x ＝ 3(12 ＋ x) ⇒ x ＝ 3",
          optionAnalysis: {
            A: "正確！3 年後爸爸 45 歲、兒子 15 歲，恰好 3 倍。",
            B: "6 年後為 48 與 18 歲，非 3 倍。",
            C: "4 年後為 46 與 16 歲。",
            D: "5 年後為 47 與 17 歲。"
          }
        }
      },
      {
        id: "jh7-1-u3-s2",
        unitId: "jh7-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎素養・分宿舍",
        stem: "露營活動分配帳篷，若每頂帳篷住 6 人，則有 5 人沒有帳篷可住；若每頂帳篷住 7 人，則剛好空出 1 頂帳篷且其餘帳篷都住滿。請問共有幾頂帳篷？",
        options: [
          { label: "A", text: "12 頂" },
          { label: "B", text: "11 頂" },
          { label: "C", text: "10 頂" },
          { label: "D", text: "77 頂" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設共有 x 頂帳篷，以「總人數不變」列方程式。",
            "每頂住 6 人剩 5 人 ⇒ 總人數 ＝ 6x ＋ 5。",
            "每頂住 7 人空出 1 頂 ⇒ 總人數 ＝ 7(x − 1)。",
            "6x ＋ 5 ＝ 7x − 7 ⇒ x ＝ 12 頂（總人數 77 人）。"
          ],
          conceptBasis: "盈虧分組問題設組數為 x，以總人數相等建立一元一次方程式。",
          formula: "6x ＋ 5 ＝ 7(x − 1) ⇒ x ＝ 12",
          optionAnalysis: {
            A: "正確！12 頂帳篷，總人數 6×12＋5 ＝ 77 ＝ 7×11。",
            B: "11 是有住人的帳篷數，忘記加上空出的 1 頂。",
            C: "移項計算 −7 變號錯誤。",
            D: "77 是總人數而非帳篷頂數。"
          }
        }
      },
      {
        id: "jh7-1-u3-s3",
        unitId: "jh7-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・追趕行程",
        stem: "弟弟以每分鐘 60 公尺的速率先從家裡出發往學校走，6 分鐘後哥哥發現弟弟忘記帶便當，立刻以每分鐘 100 公尺的速率同方向追趕。請問哥哥出發後幾分鐘可以追上弟弟？",
        options: [
          { label: "A", text: "9 分鐘" },
          { label: "B", text: "6 分鐘" },
          { label: "C", text: "15 分鐘" },
          { label: "D", text: "4 分鐘" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "弟弟先走 6 分鐘的距離 ＝ 60 × 6 ＝ 360 公尺。",
            "設哥哥出發 x 分鐘後追上：100x ＝ 360 ＋ 60x。",
            "40x ＝ 360 ⇒ x ＝ 9 分鐘。"
          ],
          conceptBasis: "同向追趕問題：快者行走距離 ＝ 慢者先行距離 ＋ 慢者同步行走距離（即追趕時間 ＝ 初始距 ÷ 速率差）。",
          formula: "100x ＝ 60(x ＋ 6) ⇒ x ＝ 9",
          optionAnalysis: {
            A: "正確！360 ÷ (100 − 60) ＝ 9 分鐘。",
            B: "誤將先出發時間 6 分鐘當作答案。",
            C: "15 分鐘是弟弟總共走的時間（6 ＋ 9）。",
            D: "誤將速率差算錯。"
          }
        }
      },
      {
        id: "jh7-1-u3-s4",
        unitId: "jh7-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・連續折扣",
        stem: "某運動鞋專賣店週年慶推出「全館商品先打八折，若為 VIP 會員再享折後價減 200 元」優惠。小傑是 VIP 會員，結帳時共付了 1400 元，請問這雙鞋的原定價為多少元？",
        options: [
          { label: "A", text: "2000 元" },
          { label: "B", text: "1950 元" },
          { label: "C", text: "1800 元" },
          { label: "D", text: "2200 元" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設原定價為 x 元，先打八折變為 0.8x，再減 200 元為 0.8x − 200。",
            "列式：0.8x − 200 ＝ 1400 ⇒ 0.8x ＝ 1600 ⇒ x ＝ 2000 元。"
          ],
          conceptBasis: "依優惠套用順序逐步寫出結帳金額，再逆向移項求解。",
          formula: "0.8x − 200 ＝ 1400 ⇒ x ＝ 2000",
          optionAnalysis: {
            A: "正確！2000 × 0.8 − 200 ＝ 1600 − 200 ＝ 1400 元。",
            B: "順序顛倒成先減 200 再打八折：0.8(x − 200) ＝ 1400 ⇒ x ＝ 1950。",
            C: "計算 1600 ÷ 0.8 誤算。",
            D: "移項或除法計算錯誤。"
          }
        }
      },
      {
        id: "jh7-1-u3-s5",
        unitId: "jh7-1-u3",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "拔尖素養・溶液混合",
        stem: "將濃度 8% 的食鹽水 300 公克與濃度 20% 的食鹽水若干公克混合後，恰成為濃度 12% 的食鹽水，請問加入了多少公克濃度 20% 的食鹽水？",
        options: [
          { label: "A", text: "150 公克" },
          { label: "B", text: "200 公克" },
          { label: "C", text: "100 公克" },
          { label: "D", text: "250 公克" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設加入 20% 食鹽水 x 公克，利用「混合前總鹽重 ＝ 混合後總鹽重」列式。",
            "300 × 8% ＋ x × 20% ＝ (300 ＋ x) × 12%。",
            "兩邊同乘 100：2400 ＋ 20x ＝ 3600 ＋ 12x ⇒ 8x ＝ 1200 ⇒ x ＝ 150 公克。"
          ],
          conceptBasis: "雙溶液混合以溶質總和守恆列一元一次方程式（十字交乘法亦可驗證：(20−12):(12−8) ＝ 2:1 ⇒ 300:150）。",
          formula: "24 ＋ 0.2x ＝ 0.12(300 ＋ x) ⇒ x ＝ 150",
          optionAnalysis: {
            A: "正確！300×8% ＋ 150×20% ＝ 24 ＋ 30 ＝ 54 ＝ 450×12%。",
            B: "誤以為濃度 12% 是中間值而取相近量。",
            C: "解 8x ＝ 1200 計算錯誤。",
            D: "比例方向弄反。"
          }
        }
      },
      {
        id: "jh7-1-u3-s6",
        unitId: "jh7-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "超綱延伸・同解方程",
        stem: "[超綱延伸] 已知關於 x 的方程式 2x − a ＝ 5 與 (x ＋ 3)/2 ＝ a − 1 有相同的解，求常數 a 的值為何？",
        options: [
          { label: "A", text: "5" },
          { label: "B", text: "3" },
          { label: "C", text: "7" },
          { label: "D", text: "−5" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由第一式解出 x ＝ (a ＋ 5)/2。",
            "由第二式解出 x ＋ 3 ＝ 2a − 2 ⇒ x ＝ 2a − 5。",
            "因兩式同解，令 (a ＋ 5)/2 ＝ 2a − 5 ⇒ a ＋ 5 ＝ 4a − 10 ⇒ 3a ＝ 15 ⇒ a ＝ 5。"
          ],
          conceptBasis: "兩方程式同解代表各自以參數表示的根必相等。",
          formula: "(a ＋ 5)/2 ＝ 2a − 5 ⇒ a ＝ 5",
          optionAnalysis: {
            A: "正確！a ＝ 5 時兩方程式的共同解皆為 x ＝ 5。",
            B: "去分母時忘記將 −5 乘以 2。",
            C: "移項符號出錯。",
            D: "正負號相反。"
          }
        }
      }
    ],

    "jh7-2-u1": [
      {
        id: "jh7-2-u1-s1",
        unitId: "jh7-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎素養・飲料點餐",
        stem: "手搖飲店販售紅茶與珍奶兩種飲料，已知買 2 杯紅茶與 1 杯珍奶共需 115 元，買 1 杯紅茶與 2 杯珍奶共需 140 元，請問 1 杯珍奶比 1 杯紅茶貴多少元？",
        options: [
          { label: "A", text: "25 元" },
          { label: "B", text: "30 元" },
          { label: "C", text: "20 元" },
          { label: "D", text: "15 元" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設紅茶 x 元、珍奶 y 元：{ 2x ＋ y ＝ 115 ； x ＋ 2y ＝ 140 }。",
            "直接將「第二式 − 第一式」：(x ＋ 2y) − (2x ＋ y) ＝ 140 − 115 ⇒ y − x ＝ 25 元。"
          ],
          conceptBasis: "對稱係數直接相減，免個別求出 x, y 即可秒得價差 y − x。",
          formula: "(x ＋ 2y) − (2x ＋ y) ＝ 25 ⇒ y − x ＝ 25",
          optionAnalysis: {
            A: "正確！紅茶 30 元、珍奶 55 元，價差 25 元。",
            B: "30 元是紅茶的單價，非價差。",
            C: "計算 140 − 115 誤算。",
            D: "誤算單價差。"
          }
        }
      },
      {
        id: "jh7-2-u1-s2",
        unitId: "jh7-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎素養・數字位值",
        stem: "有一個二位數，其十位數字與個位數字之和為 11；若將十位數字與個位數字對調，所得的新二位數比原數大 27，則原二位數為何？",
        options: [
          { label: "A", text: "47" },
          { label: "B", text: "74" },
          { label: "C", text: "38" },
          { label: "D", text: "56" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設十位數字 x、個位數字 y：x ＋ y ＝ 11。",
            "對調後新數 (10y ＋ x) − 原數 (10x ＋ y) ＝ 27 ⇒ 9y − 9x ＝ 27 ⇒ y − x ＝ 3。",
            "解 { x ＋ y ＝ 11 ； y − x ＝ 3 } 得 y ＝ 7, x ＝ 4，故原數為 47。"
          ],
          conceptBasis: "二位數對調差恆等於 9 × |y − x|。",
          formula: "x ＋ y ＝ 11, y − x ＝ 3 ⇒ 原數 47",
          optionAnalysis: {
            A: "正確！47 對調為 74，74 − 47 ＝ 27。",
            B: "74 是對調後的新數，非原數。",
            C: "38 對調為 83，差為 45 ≠ 27。",
            D: "56 對調為 65，差為 9 ≠ 27。"
          }
        }
      },
      {
        id: "jh7-2-u1-s3",
        unitId: "jh7-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・測驗計分",
        stem: "數學競賽共有 25 題選擇題，答對一題得 4 分，答錯一題倒扣 1 分，不作答不計分。小晴全部 25 題都有作答，總共得到 75 分，請問小晴答對了幾題？",
        options: [
          { label: "A", text: "20 題" },
          { label: "B", text: "19 題" },
          { label: "C", text: "21 題" },
          { label: "D", text: "18 題" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設答對 x 題、答錯 y 題：{ x ＋ y ＝ 25 ； 4x − y ＝ 75 }。",
            "兩式相加消去 y：5x ＝ 100 ⇒ x ＝ 20 題（答錯 5 題）。"
          ],
          conceptBasis: "倒扣 1 分在方程式中表現為 −1·y，與題數和聯立相加即解。",
          formula: "(x ＋ y) ＋ (4x − y) ＝ 100 ⇒ x ＝ 20",
          optionAnalysis: {
            A: "正確！20×4 − 5×1 ＝ 75 分。",
            B: "19×4 − 6 ＝ 70 分 ≠ 75。",
            C: "21×4 − 4 ＝ 80 分 ≠ 75。",
            D: "誤將倒扣當作不扣分，算成 75 ÷ 4 取整。"
          }
        }
      },
      {
        id: "jh7-2-u1-s4",
        unitId: "jh7-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・流水行船",
        stem: "一艘觀光船在河流中順流行駛 60 公里需 3 小時，逆流行駛回原處 60 公里需 5 小時。請問這條河流的水流速率為每小時多少公里？",
        options: [
          { label: "A", text: "4 公里／小時" },
          { label: "B", text: "16 公里／小時" },
          { label: "C", text: "8 公里／小時" },
          { label: "D", text: "12 公里／小時" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "順流速率 ＝ 60 ÷ 3 ＝ 20 公里／時；逆流速率 ＝ 60 ÷ 5 ＝ 12 公里／時。",
            "設靜水船速 x、水流速率 y：{ x ＋ y ＝ 20 ； x − y ＝ 12 }。",
            "兩式相減得 2y ＝ 8 ⇒ y ＝ 4 公里／小時。"
          ],
          conceptBasis: "順流速 ＝ 船速 ＋ 水速，逆流速 ＝ 船速 − 水速；水速 ＝ (順流速 − 逆流速) ÷ 2。",
          formula: "y ＝ (20 − 12) ÷ 2 ＝ 4",
          optionAnalysis: {
            A: "正確！水流速率 4 公里／小時（靜水船速 16）。",
            B: "16 公里／小時是靜水船速，非水流速率。",
            C: "忘記將 2y ＝ 8 除以 2。",
            D: "12 公里／小時是逆流速率。"
          }
        }
      },
      {
        id: "jh7-2-u1-s5",
        unitId: "jh7-2-u1",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "拔尖・幾何周長聯立",
        stem: "用 8 個完全相同的小長方形拼成一個大長方形（上方 5 個直排並肩，下方 3 個橫排接在一起），已知大長方形的水平寬度同時等於 5 個小長方形的寬與 3 個小長方形的長，且大長方形總周長為 46 公分，則每個小長方形的面積為多少平方公分？",
        options: [
          { label: "A", text: "15 平方公分" },
          { label: "B", text: "24 平方公分" },
          { label: "C", text: "30 平方公分" },
          { label: "D", text: "12 平方公分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設每個小長方形長為 x 公分、寬為 y 公分。",
            "由大長方形水平寬度相等：3x ＝ 5y。",
            "大長方形水平邊長為 3x，鉛直邊長為 (x ＋ y)，總周長 2(3x ＋ x ＋ y) ＝ 46 ⇒ 4x ＋ y ＝ 23。",
            "設 x ＝ 5k、y ＝ 3k 代入 4(5k) ＋ 3k ＝ 23 ⇒ 23k ＝ 23 ⇒ k ＝ 1。",
            "得 x ＝ 5 公分、y ＝ 3 公分，每個小長方形面積 ＝ 5 × 3 ＝ 15 平方公分。"
          ],
          conceptBasis: "將幾何拼圖的邊長對應與周長轉化為二元一次聯立方程式。",
          formula: "3x ＝ 5y 且 2(3x ＋ x ＋ y) ＝ 46 ⇒ x ＝ 5, y ＝ 3 ⇒ 面積 15",
          optionAnalysis: {
            A: "正確！x ＝ 5, y ＝ 3，面積 15 平方公分。",
            B: "計算面積出錯。",
            C: "誤將面積多乘 2。",
            D: "邊長算錯。"
          }
        }
      },
      {
        id: "jh7-2-u1-s6",
        unitId: "jh7-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "超綱延伸・換元法聯立",
        stem: "[超綱延伸] 解非線性分式聯立方程式 { 2/x ＋ 3/y ＝ 11 ； 4/x − 1/y ＝ 1 }，求 x ＋ y 的值為何？",
        options: [
          { label: "A", text: "4/3" },
          { label: "B", text: "3/4" },
          { label: "C", text: "4" },
          { label: "D", text: "1/3" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "令 u ＝ 1/x、v ＝ 1/y，原方程組化為線性聯立：{ 2u ＋ 3v ＝ 11 ； 4u − v ＝ 1 }。",
            "第二式×3 得 12u − 3v ＝ 3，與第一式相加得 14u ＝ 14 ⇒ u ＝ 1。",
            "代回得 v ＝ 3。",
            "還原得 x ＝ 1/u ＝ 1，y ＝ 1/v ＝ 1/3，故 x ＋ y ＝ 1 ＋ 1/3 ＝ 4/3。"
          ],
          conceptBasis: "變數替換法（換元法）將分式聯立化為標準二元一次聯立求解。",
          formula: "u ＝ 1/x ＝ 1, v ＝ 1/y ＝ 3 ⇒ x ＋ y ＝ 4/3",
          optionAnalysis: {
            A: "正確！1 ＋ 1/3 ＝ 4/3。",
            B: "將 4/3 取了倒數。",
            C: "忘記將 u ＝ 1, v ＝ 3 取倒數還原，直接算 u ＋ v ＝ 4。",
            D: "只算了 y 的值。"
          }
        }
      }
    ],

    "jh7-2-u2": [
      {
        id: "jh7-2-u2-s1",
        unitId: "jh7-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎素養・校園地圖",
        stem: "以學校穿堂為原點 O(0, 0)，向東為 x 軸正向、向北為 y 軸正向，每格代表 10 公尺。若圖書館位於 (−3, 4)，操場位於 (5, 4)，則圖書館與操場之間的實際直線距離為多少公尺？",
        options: [
          { label: "A", text: "80 公尺" },
          { label: "B", text: "8 公尺" },
          { label: "C", text: "20 公尺" },
          { label: "D", text: "40 公尺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "兩點 y 坐標相同（皆為 4），位於同一水平線上。",
            "格數距離 ＝ |5 − (−3)| ＝ 8 格。",
            "每格代表 10 公尺，故實際距離 ＝ 8 × 10 ＝ 80 公尺。"
          ],
          conceptBasis: "同 y 坐標兩點距離為 |x₂ − x₁|，再乘比例尺單位。",
          formula: "|5 − (−3)| × 10 ＝ 80 公尺",
          optionAnalysis: {
            A: "正確！8 格 × 10 公尺 ＝ 80 公尺。",
            B: "忘記乘上每格 10 公尺的比例尺。",
            C: "誤算 |5 − 3| ＝ 2 格。",
            D: "誤算中點或距離除以 2。"
          }
        }
      },
      {
        id: "jh7-2-u2-s2",
        unitId: "jh7-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "對稱與象限",
        stem: "已知點 P(a, b) 在第三象限，若將點 P 對稱於 y 軸得到點 Q，再將點 Q 向上平移 1 單位，則點 Q 原本位於哪一象限？",
        options: [
          { label: "A", text: "第四象限" },
          { label: "B", text: "第二象限" },
          { label: "C", text: "第一象限" },
          { label: "D", text: "第三象限" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "P(a, b) 在第三象限 ⇒ a ＜ 0 且 b ＜ 0。",
            "對稱於 y 軸時「y 不變、x 變號」，故 Q(−a, b)。",
            "因 −a ＞ 0 且 b ＜ 0，符號為 (+, −)，位於第四象限。"
          ],
          conceptBasis: "對稱於 y 軸即左右翻折，第三象限翻折至第四象限。",
          formula: "(−, −) 對稱 y 軸 → (+, −) 第四象限",
          optionAnalysis: {
            A: "正確！Q 在第四象限。",
            B: "第二象限是對稱於 x 軸的結果。",
            C: "第一象限是對稱於原點的結果。",
            D: "未做對稱變號。"
          }
        }
      },
      {
        id: "jh7-2-u2-s3",
        unitId: "jh7-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・直線求式",
        stem: "已知坐標平面上一直線 L 通過 (2, 1) 與 (4, 5) 兩點，則下列哪一個點也在直線 L 上？",
        options: [
          { label: "A", text: "(1, −1)" },
          { label: "B", text: "(1, 0)" },
          { label: "C", text: "(0, −2)" },
          { label: "D", text: "(3, 4)" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設直線 L: y ＝ ax ＋ b，代入兩點：{ 2a ＋ b ＝ 1 ； 4a ＋ b ＝ 5 }。",
            "兩式相減得 2a ＝ 4 ⇒ a ＝ 2，代回得 b ＝ −3，故 L: y ＝ 2x − 3。",
            "檢驗選項 A：代入 x ＝ 1 得 y ＝ 2(1) − 3 ＝ −1，符合！"
          ],
          conceptBasis: "兩點決定唯一直線，求出 y ＝ ax ＋ b 後逐一代入驗算。",
          formula: "L: y ＝ 2x − 3 ⇒ (1, −1) ∈ L",
          optionAnalysis: {
            A: "正確！2(1) − 3 ＝ −1。",
            B: "2(1) − 3 ＝ −1 ≠ 0。",
            C: "2(0) − 3 ＝ −3 ≠ −2。",
            D: "2(3) − 3 ＝ 3 ≠ 4。"
          }
        }
      },
      {
        id: "jh7-2-u2-s4",
        unitId: "jh7-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考核心・兩軸圍面積",
        stem: "直線 L: 4x − 3y ＝ 24 與 x 軸、y 軸所圍成的直角三角形面積為何？",
        options: [
          { label: "A", text: "24" },
          { label: "B", text: "48" },
          { label: "C", text: "12" },
          { label: "D", text: "−24" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "令 y ＝ 0 得 4x ＝ 24 ⇒ x ＝ 6，x 軸交點 (6, 0)，底長 6。",
            "令 x ＝ 0 得 −3y ＝ 24 ⇒ y ＝ −8，y 軸交點 (0, −8)，高為 |−8| ＝ 8。",
            "直角三角形面積 ＝ 6 × 8 ÷ 2 ＝ 24。"
          ],
          conceptBasis: "直線與兩坐標軸圍成直角三角形面積 ＝ |x 截距| × |y 截距| ÷ 2。",
          formula: "面積 ＝ |6| × |−8| ÷ 2 ＝ 24",
          optionAnalysis: {
            A: "正確！6 × 8 ÷ 2 ＝ 24。",
            B: "底 × 高後忘記除以 2。",
            C: "截距計算錯誤。",
            D: "面積必為正值，忘記對 y 截距 −8 取絕對值。"
          }
        }
      },
      {
        id: "jh7-2-u2-s5",
        unitId: "jh7-2-u2",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "拔尖・面積反推參數",
        stem: "已知直線 L: 2x ＋ ky ＝ 12（k ＞ 0）與兩坐標軸所圍成的三角形面積為 18，則常數 k 的值為何？",
        options: [
          { label: "A", text: "2" },
          { label: "B", text: "3" },
          { label: "C", text: "4" },
          { label: "D", text: "6" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "求兩軸截距：令 y ＝ 0 得 x ＝ 6；令 x ＝ 0 得 y ＝ 12/k（因 k ＞ 0 故為正）。",
            "三角形面積 ＝ 6 × (12/k) ÷ 2 ＝ 36/k。",
            "令 36/k ＝ 18 ⇒ k ＝ 2。"
          ],
          conceptBasis: "以參數表示截距後代入直角三角形面積公式反求參數。",
          formula: "6 × (12/k) ÷ 2 ＝ 18 ⇒ k ＝ 2",
          optionAnalysis: {
            A: "正確！k ＝ 2 時 y 截距為 6，面積 6×6÷2 ＝ 18。",
            B: "k ＝ 3 時面積為 12 ≠ 18。",
            C: "計算面積時忘記除以 2 得 72/k ＝ 18 ⇒ k ＝ 4。",
            D: "k ＝ 6 時面積為 6 ≠ 18。"
          }
        }
      },
      {
        id: "jh7-2-u2-s6",
        unitId: "jh7-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "超綱延伸・平行線平移",
        stem: "[超綱延伸] 若直線 L₁: 3x − 2y ＝ 6 與直線 L₂ 互相平行，且 L₂ 通過點 (4, 1)，則直線 L₂ 的方程式為何？",
        options: [
          { label: "A", text: "3x − 2y ＝ 10" },
          { label: "B", text: "3x − 2y ＝ 14" },
          { label: "C", text: "2x ＋ 3y ＝ 11" },
          { label: "D", text: "3x ＋ 2y ＝ 14" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "兩直線平行代表 x、y 係數比例相同（斜率相同），故可設 L₂: 3x − 2y ＝ c。",
            "將通過點 (4, 1) 代入求 c：3(4) − 2(1) ＝ 12 − 2 ＝ 10。",
            "故 L₂ 方程式為 3x − 2y ＝ 10。"
          ],
          conceptBasis: "平行於 ax ＋ by ＝ c₁ 的直線必可設為 ax ＋ by ＝ c₂，再代入已知點求常數。",
          formula: "3(4) − 2(1) ＝ 10 ⇒ 3x − 2y ＝ 10",
          optionAnalysis: {
            A: "正確！斜率相同且過 (4, 1)。",
            B: "代入時誤將 −2(1) 算成 ＋2(1) 得 14。",
            C: "這是與 L₁ 垂直的直線，非平行線。",
            D: "將 y 係數變號導致斜率不同。"
          }
        }
      }
    ],

    "jh7-2-u3": [
      {
        id: "jh7-2-u3-s1",
        unitId: "jh7-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎素養・比例尺",
        stem: "在比例尺為 1 : 50000 的地圖上，量得兩座捷運站之間的距離為 6 公分，則這兩座捷運站的實際直線距離為多少公里？",
        options: [
          { label: "A", text: "3 公里" },
          { label: "B", text: "30 公里" },
          { label: "C", text: "0.3 公里" },
          { label: "D", text: "300 公里" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "實際距離 ＝ 6 × 50000 ＝ 300000 公分。",
            "1 公里 ＝ 1000 公尺 ＝ 100000 公分，故 300000 ÷ 100000 ＝ 3 公里。"
          ],
          conceptBasis: "比例尺為圖上長與實際長之比，注意公分轉公里需除以 10⁵。",
          formula: "(6 × 50000) ÷ 100000 ＝ 3 公里",
          optionAnalysis: {
            A: "正確！300000 公分 ＝ 3 公里。",
            B: "公分換公里少除了 10。",
            C: "多除了 10。",
            D: "僅換算成公尺未換成公里（或誤算 3000 公尺）。"
          }
        }
      },
      {
        id: "jh7-2-u3-s2",
        unitId: "jh7-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "正反比生活情境",
        stem: "一項工程若由 12 位相同效率的工人合作，需要 15 天完工。若希望提早到 10 天內完工，至少需要增加幾位相同效率的工人？",
        options: [
          { label: "A", text: "6 位" },
          { label: "B", text: "18 位" },
          { label: "C", text: "8 位" },
          { label: "D", text: "4 位" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "總工作量固定，工人數與完工天數成「反比」：人數 × 天數 ＝ 定值。",
            "12 × 15 ＝ x × 10 ⇒ x ＝ 180 ÷ 10 ＝ 18 位。",
            "題目問「增加幾位」，故須 18 − 12 ＝ 6 位。"
          ],
          conceptBasis: "總工程量固定時，人數與天數成反比；注意題目問「增加」而非總人數。",
          formula: "12 × 15 ＝ 10x ⇒ x ＝ 18 ⇒ 增加 18 − 12 ＝ 6 位",
          optionAnalysis: {
            A: "正確！共需 18 位，增加 6 位。",
            B: "18 位是總人數，忘記減去原有的 12 位！",
            C: "誤用正比或計算錯誤。",
            D: "算錯比例差。"
          }
        }
      },
      {
        id: "jh7-2-u3-s3",
        unitId: "jh7-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・攝氏華氏",
        stem: "華氏溫度 F 與攝氏溫度 C 的換算為線型函數 F ＝ (9/5)C ＋ 32。請問當攝氏溫度為幾度時，華氏溫度與攝氏溫度的讀數恰好相等？",
        options: [
          { label: "A", text: "−40°C" },
          { label: "B", text: "40°C" },
          { label: "C", text: "0°C" },
          { label: "D", text: "−32°C" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "令 F ＝ C ＝ x，代入線型函數：x ＝ (9/5)x ＋ 32。",
            "兩邊同乘 5：5x ＝ 9x ＋ 160 ⇒ −4x ＝ 160 ⇒ x ＝ −40。"
          ],
          conceptBasis: "將線型函數 y ＝ ax ＋ b 與 y ＝ x 聯立求不動點。",
          formula: "x ＝ (9/5)x ＋ 32 ⇒ x ＝ −40",
          optionAnalysis: {
            A: "正確！(9/5)(−40) ＋ 32 ＝ −72 ＋ 32 ＝ −40。",
            B: "移項漏掉負號。",
            C: "0°C 時華氏為 32°F，不相等。",
            D: "誤以為 −32 可消去常數項 32。"
          }
        }
      },
      {
        id: "jh7-2-u3-s4",
        unitId: "jh7-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・不等式預算",
        stem: "班級園遊會購買飲料，大杯每杯 45 元、小杯每杯 30 元。若共買 20 杯，且總花費不超過 780 元，請問大杯「最多」可以買幾杯？",
        options: [
          { label: "A", text: "12 杯" },
          { label: "B", text: "11 杯" },
          { label: "C", text: "13 杯" },
          { label: "D", text: "8 杯" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設買大杯 x 杯，則小杯為 (20 − x) 杯。",
            "列不等式：45x ＋ 30(20 − x) ≤ 780。",
            "化簡：15x ＋ 600 ≤ 780 ⇒ 15x ≤ 180 ⇒ x ≤ 12。",
            "故大杯最多可買 12 杯。"
          ],
          conceptBasis: "以總預算上限建立一元一次不等式，注意「不超過」含等號 ≤。",
          formula: "45x ＋ 30(20 − x) ≤ 780 ⇒ x ≤ 12",
          optionAnalysis: {
            A: "正確！12 大杯＋8 小杯 ＝ 540 ＋ 240 ＝ 780 元，剛好符合。",
            B: "誤將「不超過」當成「小於（＜）」，多減 1 杯。",
            C: "13 大杯需 795 元，超出預算。",
            D: "8 杯是小杯的數量。"
          }
        }
      },
      {
        id: "jh7-2-u3-s5",
        unitId: "jh7-2-u3",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "拔尖・團體票比較",
        stem: "美術館門票每人 150 元，若團體一次購買 30 張（含）以上可享全部八折優惠。已知某校社團人數不足 30 人，請問當社團人數「至少」幾人時，直接買 30 張團體票反而比依實際人數單買便宜？",
        options: [
          { label: "A", text: "25 人" },
          { label: "B", text: "24 人" },
          { label: "C", text: "26 人" },
          { label: "D", text: "20 人" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "買 30 張團體票總價 ＝ 30 × 150 × 0.8 ＝ 3600 元。",
            "設社團有 x 人，單買費用為 150x 元；欲使團體票「較便宜」，須 3600 ＜ 150x。",
            "同除以 150 得 24 ＜ x（即 x ＞ 24）。",
            "因人數為整數且嚴格大於 24，故至少 25 人。"
          ],
          conceptBasis: "「較便宜」為嚴格不等號（＜），24 人時兩方案同價 3600 元，須進位至 25 人。",
          formula: "30 × 150 × 0.8 ＜ 150x ⇒ x ＞ 24 ⇒ 至少 25 人",
          optionAnalysis: {
            A: "正確！25 人單買需 3750 元 ＞ 3600 元，買團體票更便宜。",
            B: "24 人單買剛好 3600 元，與團體票「一樣貴」，並未更便宜。",
            C: "多加 1 人，25 人時已較便宜。",
            D: "20 人單買只要 3000 元，遠比團體票便宜。"
          }
        }
      },
      {
        id: "jh7-2-u3-s6",
        unitId: "jh7-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "超綱延伸・含參不等式變號",
        stem: "[超綱延伸] 若關於 x 的一元一次不等式 (a − 2)x ＞ 3a − 6 的解為 x ＜ 3，則常數 a 的範圍為何？",
        options: [
          { label: "A", text: "a ＜ 2" },
          { label: "B", text: "a ＞ 2" },
          { label: "C", text: "a ≤ 2" },
          { label: "D", text: "a ＝ 2" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "將右式提出公因數 3：(a − 2)x ＞ 3(a − 2)。",
            "題目給定解為 x ＜ 3，可見兩邊同除以 (a − 2) 時不等號由「＞」反轉為「＜」。",
            "不等號反轉 ⇔ 所除係數必為負數：a − 2 ＜ 0 ⇒ a ＜ 2。"
          ],
          conceptBasis: "觀察不等式化簡前後方向是否反轉，反推未知係數的正負號。",
          formula: "(a − 2)x ＞ 3(a − 2) 化為 x ＜ 3 ⇔ a − 2 ＜ 0 ⇒ a ＜ 2",
          optionAnalysis: {
            A: "正確！a − 2 ＜ 0 使除過去時不等號反轉為 x ＜ 3。",
            B: "a ＞ 2 時不等號不變，解應為 x ＞ 3。",
            C: "a ＝ 2 時成為 0·x ＞ 0（無解），故不可含等號。",
            D: "a ＝ 2 時無解。"
          }
        }
      }
    ]
  };

  /* ==================== 18 組確定性參數化產生器（每單元 3 組，共含 6 組動態讀圖題） ==================== */
  var generators = [
    /* ---------- Unit 1: jh7-1-u1 (3 組) ---------- */
    {
      id: "jh7-g1-u1-dist",
      templateId: "jh7-g1-u1-dist",
      unitId: "jh7-1-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var a = -(3 + (v % 9));
        var half = 4 + ((v * 3) % 7);
        var b = a + 2 * half;
        var mid = a + half;
        var dist = 2 * half;
        var wrongDist = Math.abs(a + b) === dist ? dist + 2 : Math.abs(a + b);
        var pack = buildOptions(
          { text: "距離 " + dist + "，中點 " + fmtNum(mid), analysis: "正確！距離 ＝ |" + b + " − (" + a + ")| ＝ " + dist + "，中點 ＝ (" + a + " ＋ " + b + ") ÷ 2 ＝ " + fmtNum(mid) + "。" },
          [
            { text: "距離 " + wrongDist + "，中點 " + fmtNum(mid), analysis: "距離計算錯誤，未正確處理兩點坐標相減。" },
            { text: "距離 " + dist + "，中點 " + fmtNum(mid + 2), analysis: "中點坐標計算錯誤，忘記兩數相加後再除以 2。" },
            { text: "距離 " + half + "，中點 " + fmtNum(-mid === mid ? mid - 1 : -mid), analysis: "誤將半距當作全距，且中點正負號誤判。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u1-dist-v" + (v + 1),
          unitId: "jh7-1-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・數線距離",
          stem: "數線上 A、B 兩點的坐標分別為 " + fmtNum(a) + " 與 " + fmtNum(b) + "，則 A、B 兩點的距離與其中點坐標分別為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "兩點距離 AB ＝ |" + b + " − (" + a + ")| ＝ " + dist + "。",
              "中點坐標 M ＝ (" + a + " ＋ " + b + ") ÷ 2 ＝ " + fmtNum(mid) + "。"
            ],
            conceptBasis: "數線兩點距離為 |a − b|，中點坐標為 (a ＋ b)/2。",
            formula: "AB ＝ |a − b| ； M ＝ (a ＋ b)/2",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u1-sci",
      templateId: "jh7-g1-u1-sci",
      unitId: "jh7-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var pairs = [
          [2.5, 6, 1.5, 1],
          [4.0, 5, 2.0, 1],
          [3.5, 4, 1.4, 1],
          [6.0, 5, 3.0, 1],
          [7.5, 4, 3.0, 1],
          [4.5, 6, 2.7, 1],
          [8.0, 5, 4.0, 1],
          [3.0, 7, 2.1, 1]
        ];
        var p = pairs[v % pairs.length];
        var m = p[0];
        var n = p[1];
        var prodCoef = p[2];
        var exp1 = -(5 + (v % 4));
        var exp2 = 2 + ((v * 2) % 3);
        var rawExp = exp1 + exp2;
        var finalExp = rawExp + 1;
        var supMap = { "+": "⁺", "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
        var toSup = function (s) {
          return String(s).replace(/[+\-0-9]/g, function (ch) { return supMap[ch] || ch; });
        };
        var fmtSci = function (c, e) {
          return c + " × 10" + toSup(e);
        };
        var rawProd = Math.round(m * n * 10) / 10;
        var pack = buildOptions(
          { text: fmtSci(prodCoef, finalExp), analysis: "正確！(" + m + "×" + n + ") × 10" + toSup(exp1 + "+" + exp2) + " ＝ " + fmtSci(rawProd, rawExp) + " ＝ " + fmtSci(prodCoef, finalExp) + "。" },
          [
            { text: fmtSci(prodCoef, rawExp), analysis: "將係數 " + rawProd + " 縮小 10 倍成 " + prodCoef + " 時，忘記把指數加 1。" },
            { text: fmtSci(prodCoef, finalExp + 1), analysis: "進位指數多加了 1。" },
            { text: fmtSci(rawProd, rawExp), analysis: "係數大於等於 10，不符合 1 ≤ a ＜ 10 的科學記號標準格式。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u1-sci-v" + (v + 1),
          unitId: "jh7-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・科學記號乘法",
          stem: "計算 (" + fmtSci(m, exp1) + ") × (" + fmtSci(n, exp2) + ") 的乘積，並以標準科學記號表示為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "係數相乘：" + m + " × " + n + " ＝ " + Math.round(m * n * 10) / 10 + "。",
              "10 的指數相加：" + exp1 + " ＋ " + exp2 + " ＝ " + rawExp + "。",
              "標準化進位：係數縮小 10 倍為 " + prodCoef + "，指數加 1 為 " + finalExp + "，得 " + fmtSci(prodCoef, finalExp) + "。"
            ],
            conceptBasis: "科學記號相乘將係數與指數分開運算，再標準化至 1 ≤ a ＜ 10。",
            formula: "(a × 10ᵐ) × (b × 10ⁿ) ＝ (ab) × 10ᵐ⁺ⁿ",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u1-chart",
      templateId: "jh7-g1-u1-chart",
      unitId: "jh7-1-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var minNm = 20 + (v % 4) * 10;
        var mult = 4 + (v % 5);
        var maxNm = minNm * mult;
        var mid1 = minNm + 20 + (v % 3) * 10;
        var mid2 = Math.min(maxNm - 10, mid1 + 30);
        var diffNm = maxNm - minNm;
        var diffSciCoef = Math.round((diffNm / 100) * 100) / 100;
        var diffExp = -7;
        if (diffNm < 100) {
          diffSciCoef = Math.round((diffNm / 10) * 100) / 100;
          diffExp = -8;
        }
        var supMap = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
        var fmtSci = function (c, e) {
          return c + " × 10" + String(e).replace(/[-0-9]/g, function (ch) { return supMap[ch] || ch; });
        };
        var bars = [
          { label: "樣本甲", value: minNm, color: "#2563eb" },
          { label: "樣本乙", value: mid1, color: "#0d9488" },
          { label: "樣本丙", value: maxNm, color: "#d97706" },
          { label: "樣本丁", value: mid2, color: "#7c3aed" }
        ];
        var svg = renderBarChart({
          title: "四種微粒樣本直徑量測圖（單位：奈米）",
          yLabel: "直徑 (nm)",
          bars: bars
        });
        var pack = buildOptions(
          { text: mult + " 倍；差值 " + fmtSci(diffSciCoef, diffExp) + " 公尺", analysis: "正確！讀圖得最大樣本丙為 " + maxNm + " nm、最小樣本甲為 " + minNm + " nm，倍數 ＝ " + maxNm + "÷" + minNm + " ＝ " + mult + " 倍；差值 " + diffNm + " nm ＝ " + fmtSci(diffSciCoef, diffExp) + " 公尺。" },
          [
            { text: (mult - 1) + " 倍；差值 " + fmtSci(diffSciCoef, diffExp) + " 公尺", analysis: "倍數誤將差值除以最小樣本（少了 1 倍）。" },
            { text: mult + " 倍；差值 " + fmtSci(diffSciCoef, diffExp - 2) + " 公尺", analysis: "1 奈米 ＝ 10⁻⁹ 公尺換算進位錯誤。" },
            { text: (mult + 1) + " 倍；差值 " + fmtSci(diffSciCoef, diffExp + 1) + " 公尺", analysis: "讀圖倍率與科學記號數量級皆誤。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u1-chart-v" + (v + 1),
          unitId: "jh7-1-u1",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・科學記號比較",
          stem: "如圖為生技實驗室測得四種微粒樣本的直徑柱狀圖（已知 1 奈米 ＝ 10⁻⁹ 公尺）。請讀圖判斷：直徑最大的樣本是直徑最小樣本的幾倍？且兩者的直徑差值以科學記號表示為多少公尺？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀出：最大為樣本丙 " + maxNm + " 奈米，最小為樣本甲 " + minNm + " 奈米。",
              "倍數 ＝ " + maxNm + " ÷ " + minNm + " ＝ " + mult + " 倍。",
              "直徑差 ＝ " + maxNm + " − " + minNm + " ＝ " + diffNm + " 奈米 ＝ " + diffNm + " × 10⁻⁹ 公尺 ＝ " + fmtSci(diffSciCoef, diffExp) + " 公尺。"
            ],
            conceptBasis: "從柱狀圖讀取極大／極小數值，並結合 1 nm ＝ 10⁻⁹ m 轉換為標準科學記號。",
            formula: "差值 ＝ (max − min) × 10⁻⁹ 公尺",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2: jh7-1-u2 (3 組) ---------- */
    {
      id: "jh7-g1-u2-lcm",
      templateId: "jh7-g1-u2-lcm",
      unitId: "jh7-1-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var pairs = [
          [10, 15],
          [12, 16],
          [14, 21],
          [15, 20],
          [12, 18],
          [16, 24],
          [18, 24],
          [20, 30]
        ];
        var p = pairs[v % pairs.length];
        var a = p[0];
        var b = p[1];
        var L = lcm(a, b);
        var G = gcd(a, b);
        var pack = buildOptions(
          { text: L + " 分鐘後", analysis: "正確！最小公倍數 [" + a + ", " + b + "] ＝ " + L + " 分鐘。" },
          [
            { text: (a + b) + " 分鐘後", analysis: "誤將兩班距直接相加 " + a + " ＋ " + b + " ＝ " + (a + b) + "。" },
            { text: G + " 分鐘後", analysis: "誤求最大公因數 (" + a + ", " + b + ") ＝ " + G + "。" },
            { text: (L * 2) + " 分鐘後", analysis: "僅為公倍數，並非「下一次（最小）」公倍數。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u2-lcm-v" + (v + 1),
          unitId: "jh7-1-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・LCM 週期",
          stem: "藍線接駁車每 " + a + " 分鐘發一班車，綠線接駁車每 " + b + " 分鐘發一班車。若兩線於上午 8:00 同時發車，請問最快在幾分鐘後會再度同時發車？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "同時發車間隔為 " + a + " 與 " + b + " 的最小公倍數。",
              "[" + a + ", " + b + "] ＝ (" + a + " × " + b + ") ÷ " + G + " ＝ " + L + " 分鐘。"
            ],
            conceptBasis: "雙週期同時重合問題求最小公倍數 LCM。",
            formula: "[" + a + ", " + b + "] ＝ " + L,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u2-frac",
      templateId: "jh7-g1-u2-frac",
      unitId: "jh7-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var d1 = 2 + (v % 4);
        var d2 = 3 + ((v * 2) % 4);
        var n1 = -(1 + (v % 3));
        var n2 = 1 + ((v + 1) % 3);
        var num = n1 * d2 - n2 * d1;
        var den = d1 * d2;
        var ans = fmtFrac(num, den);
        var w1 = fmtFrac(n1 * d2 + n2 * d1, den);
        var w2 = fmtFrac(n1 - n2, d1 + d2);
        var w3 = fmtFrac(-num, den);
        if (w1 === ans) w1 = fmtFrac(num + 1, den);
        if (w2 === ans || w2 === w1) w2 = fmtFrac(num - 1, den);
        if (w3 === ans || w3 === w1 || w3 === w2) w3 = fmtFrac(num + 2, den);
        var pack = buildOptions(
          { text: ans, analysis: "正確！通分得 (" + (n1 * d2) + " − " + (n2 * d1) + ")/" + den + " ＝ " + ans + "。" },
          [
            { text: w1, analysis: "減法誤算成加法（未正確處理負號）。" },
            { text: w2, analysis: "未通分，錯誤將分子分母各自加減。" },
            { text: w3, analysis: "最終結果正負號顛倒。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u2-frac-v" + (v + 1),
          unitId: "jh7-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・負分數加減",
          stem: "計算負分數減法：(" + fmtFrac(n1, d1) + ") − " + fmtFrac(n2, d2) + " ＝？（以最簡分數表示）",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "通分至公分母 " + den + "：" + fmtFrac(n1, d1) + " ＝ " + (n1 * d2) + "/" + den + "，" + fmtFrac(n2, d2) + " ＝ " + (n2 * d1) + "/" + den + "。",
              "分子相減：(" + (n1 * d2) + " − " + (n2 * d1) + ")/" + den + " ＝ " + num + "/" + den + "，約分為 " + ans + "。"
            ],
            conceptBasis: "負分數加減須先通分，同號相加取共同負號並約分至最簡。",
            formula: fmtFrac(n1, d1) + " − " + fmtFrac(n2, d2) + " ＝ " + ans,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u2-chart",
      templateId: "jh7-g1-u2-chart",
      unitId: "jh7-1-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var g = 6 + (v % 5) * 3;
        var coprimes = [
          [2, 3],
          [3, 4],
          [3, 5],
          [4, 5],
          [2, 5],
          [5, 6]
        ];
        var cp = coprimes[v % coprimes.length];
        var qA = g * cp[0];
        var qB = g * cp[1];
        var qC = qA + 7;
        var qD = qB + 5;
        var perBox = cp[0] + cp[1];
        var svg = renderBarChart({
          title: "校慶義賣四項物資庫存數量圖（單位：件）",
          yLabel: "數量 (件)",
          bars: [
            { label: "甲(筆記本)", value: qA, color: "#2563eb" },
            { label: "乙(原子筆)", value: qB, color: "#0d9488" },
            { label: "丙(資料夾)", value: qC, color: "#d97706" },
            { label: "丁(貼紙包)", value: qD, color: "#7c3aed" }
          ]
        });
        var pack = buildOptions(
          { text: "最多 " + g + " 盒，每盒 " + perBox + " 件", analysis: "正確！讀圖得甲＝" + qA + "、乙＝" + qB + "，最大公因數 (" + qA + ", " + qB + ") ＝ " + g + " 盒；每盒有 " + cp[0] + " ＋ " + cp[1] + " ＝ " + perBox + " 件。" },
          [
            { text: "最多 " + (g / 3 === Math.floor(g / 3) ? g / 3 : Math.max(1, g - 3)) + " 盒，每盒 " + (perBox * 2) + " 件", analysis: "僅找到較小公因數，非最大公因數。" },
            { text: "最多 " + g + " 盒，每盒 " + (cp[0] * cp[1]) + " 件", analysis: "每盒總件數應為甲、乙件數相加（" + cp[0] + "＋" + cp[1] + "），而非相乘。" },
            { text: "最多 " + (g * cp[0] * cp[1]) + " 盒，每盒 " + perBox + " 件", analysis: "誤求最小公倍數而非最大公因數。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u2-chart-v" + (v + 1),
          unitId: "jh7-1-u2",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・GCD 分組",
          stem: "如圖為校慶義賣四項物資的庫存柱狀圖。主辦單位決定只將「甲（筆記本）」與「乙（原子筆）」兩種物資平分裝入數個完全相同的文具禮盒中，且剛好分完無剩餘。請讀圖求出：最多可裝成幾盒？此時每盒內共有幾件文具？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由圖讀取甲 ＝ " + qA + " 件、乙 ＝ " + qB + " 件。",
              "最多盒數 ＝ (" + qA + ", " + qB + ") ＝ " + g + " 盒。",
              "每盒含筆記本 " + qA + " ÷ " + g + " ＝ " + cp[0] + " 本、原子筆 " + qB + " ÷ " + g + " ＝ " + cp[1] + " 枝，共 " + perBox + " 件。"
            ],
            conceptBasis: "從柱狀圖篩選指定兩項數據，以最大公因數求解最多平分組數。",
            formula: "GCD(" + qA + ", " + qB + ") ＝ " + g + " ； 每盒 ＝ " + cp[0] + " ＋ " + cp[1] + " ＝ " + perBox,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3: jh7-1-u3 (3 組) ---------- */
    {
      id: "jh7-g1-u3-eq",
      templateId: "jh7-g1-u3-eq",
      unitId: "jh7-1-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var xAns = 2 + (v % 8);
        var a = 3 + (v % 4);
        var b = 1 + ((v * 2) % 5);
        var c = 1 + (v % 2);
        var d = (a - c) * xAns - a * b;
        var rhs = c * xAns + d;
        var rhsStr = d >= 0 ? (c === 1 ? "x" : c + "x") + " ＋ " + d : (c === 1 ? "x" : c + "x") + " − " + Math.abs(d);
        var pack = buildOptions(
          { text: "x ＝ " + xAns, analysis: "正確！展開得 " + a + "x − " + (a * b) + " ＝ " + rhsStr + " ⇒ " + (a - c) + "x ＝ " + ((a - c) * xAns) + " ⇒ x ＝ " + xAns + "。" },
          [
            { text: "x ＝ " + (xAns + 2), analysis: "去括號分配律或移項計算出錯。" },
            { text: "x ＝ " + (xAns - 1), analysis: "常數項移項變號失誤。" },
            { text: "x ＝ " + (-xAns), analysis: "最終除係數時正負號寫反。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u3-eq-v" + (v + 1),
          unitId: "jh7-1-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・一元一次方程",
          stem: "解一元一次方程式：" + a + "(x − " + b + ") ＝ " + rhsStr + "，則 x 的值為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "左式去括號：" + a + "x − " + (a * b) + " ＝ " + rhsStr + "。",
              "移項合併：(" + a + " − " + c + ")x ＝ " + d + " ＋ " + (a * b) + " ＝ " + ((a - c) * xAns) + "。",
              "兩邊同除以 " + (a - c) + "，得 x ＝ " + xAns + "（代入驗算左＝右＝" + rhs + " ✓）。"
            ],
            conceptBasis: "去括號 → 移項合併同類項 → 係數化為 1。",
            formula: (a - c) + "x ＝ " + ((a - c) * xAns) + " ⇒ x ＝ " + xAns,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u3-disc",
      templateId: "jh7-g1-u3-disc",
      unitId: "jh7-1-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var configs = [
          { addPct: 50, disc: 0.8, netPct: 20, labelAdd: "五成", labelDisc: "八折" },
          { addPct: 40, disc: 0.8, netPct: 12, labelAdd: "四成", labelDisc: "八折" },
          { addPct: 60, disc: 0.75, netPct: 20, labelAdd: "六成", labelDisc: "七五折" },
          { addPct: 25, disc: 0.9, netPct: 12.5, labelAdd: "兩成五", labelDisc: "九折" }
        ];
        var cfg = configs[v % configs.length];
        var cost = 200 + (v % 5) * 100;
        var profit = Math.round((cost * cfg.netPct) / 100);
        var listPrice = Math.round(cost * (1 + cfg.addPct / 100));
        var wrongList = listPrice === cost + 100 ? listPrice + 50 : listPrice;
        var pack = buildOptions(
          { text: cost + " 元", analysis: "正確！售價為成本的 " + ((100 + cfg.netPct) / 100) + " 倍，利潤 " + cfg.netPct + "% × " + cost + " ＝ " + profit + " 元。" },
          [
            { text: (cost + 100) + " 元", analysis: "列式或小數除法計算偏高。" },
            { text: (cost - 50) + " 元", analysis: "誤將定價漲幅直接減折扣估算。" },
            { text: wrongList + " 元", analysis: "此數值偏離實際進貨成本（誤以定價估算）。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u3-disc-v" + (v + 1),
          unitId: "jh7-1-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・折扣利潤建模",
          stem: "某商品依進貨成本加" + cfg.labelAdd + "作為定價，促銷活動再以定價打" + cfg.labelDisc + "售出，結果每件賺了 " + profit + " 元。請問此商品每件的進貨成本為多少元？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "設成本為 x 元，定價 ＝ " + (1 + cfg.addPct / 100) + "x。",
              "打折後售價 ＝ " + (1 + cfg.addPct / 100) + "x × " + cfg.disc + " ＝ " + ((100 + cfg.netPct) / 100) + "x。",
              "利潤方程式：" + ((100 + cfg.netPct) / 100) + "x − x ＝ " + profit + " ⇒ " + (cfg.netPct / 100) + "x ＝ " + profit + " ⇒ x ＝ " + cost + " 元。"
            ],
            conceptBasis: "售價 ＝ 成本 × (1 ＋ 加成) × 折數；利潤 ＝ 售價 − 成本。",
            formula: (cfg.netPct / 100) + "x ＝ " + profit + " ⇒ x ＝ " + cost,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u3-chart",
      templateId: "jh7-g1-u3-chart",
      unitId: "jh7-1-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var h0 = 20 + (v % 4) * 10;
        var rate = 5 + (v % 4) * 5;
        var ansT = 6 + (v % 5);
        var targetH = h0 + rate * ansT;
        var svg = renderLineChart({
          title: "蓄水池等速進水水位變化折線圖",
          xLabel: "進水時間 (小時)",
          yLabel: "水位高度 (公分)",
          xMin: 0,
          xMax: 5,
          yMin: 0,
          yMax: h0 + rate * 5 + 10,
          xTicks: [0, 1, 2, 3, 4, 5],
          yTicks: [0, h0, h0 + rate * 2, h0 + rate * 4, h0 + rate * 5],
          series: [
            {
              name: "水位高度",
              color: "#2563eb",
              points: [
                [0, h0],
                [2, h0 + rate * 2],
                [4, h0 + rate * 4]
              ]
            }
          ]
        });
        var w3Time = Math.round(targetH / rate);
        if (w3Time === ansT || w3Time === ansT + 2 || w3Time === ansT - 1) w3Time = ansT + 3;
        var pack = buildOptions(
          { text: ansT + " 小時", analysis: "正確！讀圖得初始水位 " + h0 + " 公分、每小時上升 " + rate + " 公分，列式 " + h0 + " ＋ " + rate + "t ＝ " + targetH + " ⇒ t ＝ " + ansT + " 小時。" },
          [
            { text: (ansT + 2) + " 小時", analysis: "誤將初始水位計錯或移項漏減 " + h0 + "。" },
            { text: (ansT - 1) + " 小時", analysis: "讀取每小時上升速率計算誤差。" },
            { text: w3Time + " 小時", analysis: "忘記扣除初始水位 " + h0 + "，直接計算 " + targetH + " ÷ " + rate + "。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u3-chart-v" + (v + 1),
          unitId: "jh7-1-u3",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・等速進水方程",
          stem: "如圖為某蓄水池以固定速率進水時，前 4 小時的水位高度變化折線圖。若維持相同進水速率不變，從第 0 小時起算，經過幾小時後水位會恰好達到 " + targetH + " 公分？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由折線圖讀取兩點：(0, " + h0 + ") 與 (2, " + (h0 + rate * 2) + ")。",
              "每小時上升速率 ＝ (" + (h0 + rate * 2) + " − " + h0 + ") ÷ 2 ＝ " + rate + " 公分／小時。",
              "列一元一次方程式：" + h0 + " ＋ " + rate + "t ＝ " + targetH + " ⇒ " + rate + "t ＝ " + (targetH - h0) + " ⇒ t ＝ " + ansT + " 小時。"
            ],
            conceptBasis: "由折線圖讀取初始值與單位變化率，建立一元一次方程式求解時間。",
            formula: h0 + " ＋ " + rate + "t ＝ " + targetH + " ⇒ t ＝ " + ansT,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4: jh7-2-u1 (3 組) ---------- */
    {
      id: "jh7-g1-u4-sys",
      templateId: "jh7-g1-u4-sys",
      unitId: "jh7-2-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var x = 2 + (v % 6);
        var y = 1 + ((v * 2) % 5);
        var a1 = 2 + (v % 3);
        var b1 = 1 + (v % 2);
        var c1 = a1 * x + b1 * y;
        var a2 = 1 + ((v + 1) % 3);
        var b2 = -(1 + (v % 2));
        var c2 = a2 * x + b2 * y;
        var sum = x + y;
        var eq1 = a1 + "x ＋ " + (b1 === 1 ? "y" : b1 + "y") + " ＝ " + c1;
        var eq2 = (a2 === 1 ? "x" : a2 + "x") + " − " + (Math.abs(b2) === 1 ? "y" : Math.abs(b2) + "y") + " ＝ " + c2;
        var pack = buildOptions(
          { text: String(sum), analysis: "正確！兩式相加消去 y 得 " + (a1 + a2) + "x ＝ " + (c1 + c2) + " ⇒ x ＝ " + x + "，代回得 y ＝ " + y + "，故 x ＋ y ＝ " + sum + "。" },
          [
            { text: String(sum + 2), analysis: "加減消去法常數項相加錯誤。" },
            { text: String(Math.abs(x - y) === sum ? sum + 1 : Math.abs(x - y)), analysis: "誤算成 |x − y|。" },
            { text: String(sum - 1), analysis: "代回求 y 時移項計算失誤。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u4-sys-v" + (v + 1),
          unitId: "jh7-2-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・加減消去法",
          stem: "解二元一次聯立方程式 { " + eq1 + " ； " + eq2 + " }，求 x ＋ y 的值為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "觀察兩式 y 係數互為相反數（＋" + b1 + " 與 " + b2 + "），直接將兩式相加消去 y。",
              "(" + a1 + " ＋ " + a2 + ")x ＝ " + c1 + " ＋ " + c2 + " ＝ " + (c1 + c2) + " ⇒ x ＝ " + x + "。",
              "代回第一式求得 y ＝ " + y + "，故 x ＋ y ＝ " + x + " ＋ " + y + " ＝ " + sum + "。"
            ],
            conceptBasis: "異號同係數直接相加消元，求出數對後再計算 x ＋ y。",
            formula: "x ＝ " + x + ", y ＝ " + y + " ⇒ x ＋ y ＝ " + sum,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u4-boat",
      templateId: "jh7-g1-u4-boat",
      unitId: "jh7-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var vBoat = 14 + (v % 5) * 2;
        var vWater = 2 + (v % 4);
        var vDown = vBoat + vWater;
        var vUp = vBoat - vWater;
        var tDown = 2 + (v % 2);
        var tUp = tDown + 1;
        var dDown = vDown * tDown;
        var dUp = vUp * tUp;
        var pack = buildOptions(
          { text: "靜水船速 " + vBoat + "、水流速率 " + vWater, analysis: "正確！順流速 " + vDown + "、逆流速 " + vUp + "，解聯立得船速 " + vBoat + "、水速 " + vWater + "（公里／時）。" },
          [
            { text: "靜水船速 " + vDown + "、水流速率 " + vWater, analysis: "誤將順流速率當作靜水船速。" },
            { text: "靜水船速 " + vBoat + "、水流速率 " + (vWater * 2), analysis: "求出 2y ＝ " + (vWater * 2) + " 後忘記除以 2。" },
            { text: "靜水船速 " + (vBoat - 2) + "、水流速率 " + (vWater + 1), analysis: "聯立加減計算出錯。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u4-boat-v" + (v + 1),
          unitId: "jh7-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・流水行船",
          stem: "一艘渡輪順流航行 " + dDown + " 公里需 " + tDown + " 小時，逆流航行 " + dUp + " 公里需 " + tUp + " 小時。請問此渡輪的靜水船速與水流速率各為每小時多少公里？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "順流速率 x ＋ y ＝ " + dDown + " ÷ " + tDown + " ＝ " + vDown + "。",
              "逆流速率 x − y ＝ " + dUp + " ÷ " + tUp + " ＝ " + vUp + "。",
              "兩式相加除以 2 得 x ＝ (" + vDown + " ＋ " + vUp + ")/2 ＝ " + vBoat + "；相減除以 2 得 y ＝ " + vWater + "。"
            ],
            conceptBasis: "靜水船速 ＝ (順流速 ＋ 逆流速) ÷ 2；水流速率 ＝ (順流速 − 逆流速) ÷ 2。",
            formula: "x ＋ y ＝ " + vDown + ", x − y ＝ " + vUp + " ⇒ (x, y) ＝ (" + vBoat + ", " + vWater + ")",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u4-chart",
      templateId: "jh7-g1-u4-chart",
      unitId: "jh7-2-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var tx = 3 + (v % 4);
        var rA = 20 + (v % 3) * 10;
        var rB = rA + 20;
        var bB = 40 + (v % 3) * 20;
        var ty = rB * tx + bB;
        var bA = ty - rA * tx;
        var tEnd = tx * 2;
        var diffEnd = (rB * tEnd + bB) - (rA * tEnd + bA);
        var svg = renderLineChart({
          title: "甲、乙兩家共享電動車租借費用對照圖",
          xLabel: "騎乘時間 (小時)",
          yLabel: "總費用 (元)",
          xMin: 0,
          xMax: tEnd,
          yMin: 0,
          yMax: rB * tEnd + bB + 40,
          xTicks: [0, tx, tEnd],
          yTicks: [0, bB, bA, ty, rB * tEnd + bB],
          series: [
            {
              name: "甲方案",
              color: "#2563eb",
              points: [
                [0, bA],
                [tx, ty],
                [tEnd, rA * tEnd + bA]
              ]
            },
            {
              name: "乙方案",
              color: "#dc2626",
              dashed: true,
              points: [
                [0, bB],
                [tx, ty],
                [tEnd, rB * tEnd + bB]
              ]
            }
          ]
        });
        var pack = buildOptions(
          { text: "交點 " + tx + " 小時；第 " + tEnd + " 小時相差 " + diffEnd + " 元", analysis: "正確！讀圖得兩線交於 (" + tx + ", " + ty + ")，且第 " + tEnd + " 小時乙為 " + (rB * tEnd + bB) + " 元、甲為 " + (rA * tEnd + bA) + " 元，相差 " + diffEnd + " 元。" },
          [
            { text: "交點 " + tx + " 小時；第 " + tEnd + " 小時相差 " + (diffEnd + 20) + " 元", analysis: "交點正確，但兩線斜率差或第 " + tEnd + " 小時差值算錯。" },
            { text: "交點 " + (tx + 1) + " 小時；第 " + tEnd + " 小時相差 " + diffEnd + " 元", analysis: "交點對應的 x 軸時刻誤判。" },
            { text: "交點 " + tx + " 小時；第 " + tEnd + " 小時相差 " + (bA - bB + 10) + " 元", analysis: "將基本費差誤當成第 " + tEnd + " 小時費用差。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u4-chart-v" + (v + 1),
          unitId: "jh7-2-u1",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・聯立交點比較",
          stem: "如圖為甲、乙兩家共享電動車方案的總費用隨騎乘時間變化之雙折線圖。請直接由圖判讀：騎乘幾小時時兩家費用完全相同？且當騎乘達 " + tEnd + " 小時時，兩家方案的總費用相差多少元？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "觀察兩直線交點坐標為 (" + tx + ", " + ty + ")，即騎乘 " + tx + " 小時時兩方案皆為 " + ty + " 元。",
              "第 0 小時甲為 " + bA + " 元、乙為 " + bB + " 元，相距 " + (bA - bB) + " 元；對稱於交點，經 " + tx + " 小時到第 " + tEnd + " 小時，兩方案價差同樣為 " + diffEnd + " 元。",
              "亦可直接算式驗證：甲(" + tEnd + ") ＝ " + (rA * tEnd + bA) + "，乙(" + tEnd + ") ＝ " + (rB * tEnd + bB) + "，相差 " + diffEnd + " 元。"
            ],
            conceptBasis: "雙直線交點即二元一次聯立方程式之解，且兩線垂直距離與距交點之水平距離成正比。",
            formula: "交點 (" + tx + ", " + ty + ") ； 第 " + tEnd + " 小時差值 ＝ " + diffEnd,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5: jh7-2-u2 (3 組) ---------- */
    {
      id: "jh7-g1-u5-area",
      templateId: "jh7-g1-u5-area",
      unitId: "jh7-2-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var a = 2 + (v % 4);
        var b = 3 + ((v + 1) % 4);
        if (a === b) b += 1;
        var k = 2 + (v % 3);
        var c = a * b * k;
        var xInt = b * k;
        var yInt = a * k;
        var area = (xInt * yInt) / 2;
        var pack = buildOptions(
          { text: fmtNum(area), analysis: "正確！x 截距 ＝ " + xInt + "，y 截距 ＝ " + yInt + "，面積 ＝ " + xInt + " × " + yInt + " ÷ 2 ＝ " + fmtNum(area) + "。" },
          [
            { text: fmtNum(area * 2), analysis: "忘記將底 × 高除以 2。" },
            { text: fmtNum(xInt + yInt), analysis: "誤將兩截距相加當作面積。" },
            { text: fmtNum(area + b), analysis: "截距計算錯誤。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u5-area-v" + (v + 1),
          unitId: "jh7-2-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・直線圍面積",
          stem: "坐標平面上，直線 " + a + "x ＋ " + b + "y ＝ " + c + " 與 x 軸、y 軸所圍成的直角三角形面積為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "令 y ＝ 0 得 " + a + "x ＝ " + c + " ⇒ x 軸交點 (" + xInt + ", 0)。",
              "令 x ＝ 0 得 " + b + "y ＝ " + c + " ⇒ y 軸交點 (0, " + yInt + ")。",
              "三角形面積 ＝ " + xInt + " × " + yInt + " ÷ 2 ＝ " + fmtNum(area) + "。"
            ],
            conceptBasis: "直線與兩坐標軸圍成直角三角形面積為 |x 截距| × |y 截距| ÷ 2。",
            formula: "面積 ＝ (" + xInt + " × " + yInt + ") ÷ 2 ＝ " + fmtNum(area),
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u5-shift",
      templateId: "jh7-g1-u5-shift",
      unitId: "jh7-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var x0 = -(2 + (v % 5));
        var y0 = 3 + ((v * 2) % 5);
        var dx = 4 + (v % 4);
        var dy = -(5 + (v % 4));
        if (x0 + dx === 0) dx += 1;
        if (y0 + dy === 0) dy -= 1;
        var x1 = x0 + dx;
        var y1 = y0 + dy;
        var quad = x1 > 0 && y1 > 0 ? "第一象限" : x1 < 0 && y1 > 0 ? "第二象限" : x1 < 0 && y1 < 0 ? "第三象限" : "第四象限";
        var allQ = ["第一象限", "第二象限", "第三象限", "第四象限"];
        var wrongs = allQ.filter(function (q) { return q !== quad; }).map(function (q) {
          return { text: q, analysis: "平移後坐標為 (" + fmtNum(x1) + ", " + fmtNum(y1) + ")，並非位於" + q + "。" };
        });
        var pack = buildOptions(
          { text: quad, analysis: "正確！平移後點坐標為 (" + x0 + "＋" + dx + ", " + y0 + "−" + Math.abs(dy) + ") ＝ (" + fmtNum(x1) + ", " + fmtNum(y1) + ")，位於" + quad + "。" },
          wrongs,
          v
        );
        return {
          id: "jh7-g1-u5-shift-v" + (v + 1),
          unitId: "jh7-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・平移與象限",
          stem: "坐標平面上，將點 P(" + fmtNum(x0) + ", " + fmtNum(y0) + ") 先向右平移 " + dx + " 單位，再向下平移 " + Math.abs(dy) + " 單位到達點 Q，則點 Q 位於哪一個象限？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "向右平移 " + dx + " 單位：x ＝ " + x0 + " ＋ " + dx + " ＝ " + x1 + "。",
              "向下平移 " + Math.abs(dy) + " 單位：y ＝ " + y0 + " − " + Math.abs(dy) + " ＝ " + y1 + "。",
              "Q(" + fmtNum(x1) + ", " + fmtNum(y1) + ") 落在" + quad + "。"
            ],
            conceptBasis: "右加左減 x、上加下減 y，再依四象限正負號判別。",
            formula: "Q ＝ (" + fmtNum(x1) + ", " + fmtNum(y1) + ") ∈ " + quad,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u5-chart",
      templateId: "jh7-g1-u5-chart",
      unitId: "jh7-2-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var vB = 3 + (v % 4);
        var diffV = 2 + ((v + 1) % 4);
        var vA = vB + diffV;
        var y0A = 0;
        var y0B = 10 + (v % 3) * 5;
        var tMax = 6;
        var svg = renderLineChart({
          title: "甲、乙兩實驗自走車「位置—時間」直線圖",
          xLabel: "時間 t (秒)",
          yLabel: "位置 x (公尺)",
          xMin: 0,
          xMax: tMax,
          yMin: 0,
          yMax: Math.max(vA * tMax, y0B + vB * tMax) + 10,
          xTicks: [0, 2, 4, 6],
          yTicks: [0, y0B, vA * 3, y0B + vB * tMax, vA * tMax],
          series: [
            {
              name: "甲車",
              color: "#2563eb",
              points: [
                [0, y0A],
                [3, y0A + vA * 3],
                [6, y0A + vA * 6]
              ]
            },
            {
              name: "乙車",
              color: "#059669",
              dashed: true,
              points: [
                [0, y0B],
                [3, y0B + vB * 3],
                [6, y0B + vB * 6]
              ]
            }
          ]
        });
        var pack = buildOptions(
          { text: "快 " + diffV + " 公尺／秒", analysis: "正確！讀圖算斜率：甲車速率 ＝ " + (vA * 6) + "÷6 ＝ " + vA + " m/s，乙車速率 ＝ (" + (y0B + vB * 6) + "−" + y0B + ")÷6 ＝ " + vB + " m/s，甲比乙快 " + diffV + " m/s。" },
          [
            { text: "快 " + vA + " 公尺／秒", analysis: "誤將甲車本身速率當作兩車速率差。" },
            { text: "快 " + (diffV + 2) + " 公尺／秒", analysis: "算乙車斜率時忘記扣除起點位置 " + y0B + "。" },
            { text: "快 " + (diffV === 1 ? 3 : diffV - 1) + " 公尺／秒", analysis: "斜率 Δy/Δx 計算失誤。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u5-chart-v" + (v + 1),
          unitId: "jh7-2-u2",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "動態讀圖題・直線斜率差",
          stem: "[超綱延伸] 如圖為甲、乙兩台實驗自走車在直線跑道上的「位置—時間」直線圖（直線斜率 Δx/Δt 即代表等速運動速率）。請讀圖計算：甲車的速率比乙車快每秒多少公尺？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "甲車過 (0, 0) 與 (6, " + (vA * 6) + ")，斜率（速率）＝ " + (vA * 6) + " ÷ 6 ＝ " + vA + " 公尺／秒。",
              "乙車過 (0, " + y0B + ") 與 (6, " + (y0B + vB * 6) + ")，斜率（速率）＝ (" + (y0B + vB * 6) + " − " + y0B + ") ÷ 6 ＝ " + vB + " 公尺／秒。",
              "甲車比乙車快 " + vA + " − " + vB + " ＝ " + diffV + " 公尺／秒。"
            ],
            conceptBasis: "利用直線斜率公式 m ＝ (y₂ − y₁)/(x₂ − x₁) 從位置—時間圖讀取運動速率。",
            formula: "m甲 − m乙 ＝ " + vA + " − " + vB + " ＝ " + diffV,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6: jh7-2-u3 (3 組) ---------- */
    {
      id: "jh7-g1-u6-ratio",
      templateId: "jh7-g1-u6-ratio",
      unitId: "jh7-2-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var configs = [
          [2, 3, 4, 5, 8, 12, 15],
          [3, 4, 6, 5, 9, 12, 10],
          [2, 5, 3, 4, 6, 15, 20],
          [3, 2, 5, 4, 15, 10, 8],
          [4, 3, 2, 5, 8, 6, 15]
        ];
        var cfg = configs[v % configs.length];
        var k = 2 + (v % 4);
        var total = (cfg[4] + cfg[5] + cfg[6]) * k;
        var zAns = cfg[6] * k;
        var xVal = cfg[4] * k;
        var yVal = cfg[5] * k;
        var w1 = xVal === zAns ? zAns + k : xVal;
        var w2 = yVal === zAns || yVal === w1 ? zAns + 2 * k : yVal;
        var w3 = zAns - k;
        if (w3 <= 0 || w3 === w1 || w3 === w2) w3 = zAns + 3 * k;
        var pack = buildOptions(
          { text: String(zAns), analysis: "正確！連比 x : y : z ＝ " + cfg[4] + " : " + cfg[5] + " : " + cfg[6] + "，k ＝ " + k + "，故 z ＝ " + cfg[6] + " × " + k + " ＝ " + zAns + "。" },
          [
            { text: String(w1), analysis: "誤求了 x 的值（或比例計算錯）。" },
            { text: String(w2), analysis: "誤求了 y 的值（或比例計算錯）。" },
            { text: String(w3), analysis: "公項最小公倍數對齊錯誤。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u6-ratio-v" + (v + 1),
          unitId: "jh7-2-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・連比分配",
          stem: "已知 x : y ＝ " + cfg[0] + " : " + cfg[1] + "，且 y : z ＝ " + cfg[2] + " : " + cfg[3] + "。若 x ＋ y ＋ z ＝ " + total + "，則 z 的值為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "統一公項 y，化為連比 x : y : z ＝ " + cfg[4] + " : " + cfg[5] + " : " + cfg[6] + "。",
              "設 x ＝ " + cfg[4] + "k, y ＝ " + cfg[5] + "k, z ＝ " + cfg[6] + "k，則 (" + cfg[4] + "＋" + cfg[5] + "＋" + cfg[6] + ")k ＝ " + total + " ⇒ k ＝ " + k + "。",
              "故 z ＝ " + cfg[6] + " × " + k + " ＝ " + zAns + "。"
            ],
            conceptBasis: "連比對齊共同項後設參數 k，代入總和求得比例常數。",
            formula: "x : y : z ＝ " + cfg[4] + " : " + cfg[5] + " : " + cfg[6] + " ⇒ z ＝ " + zAns,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u6-ineq",
      templateId: "jh7-g1-u6-ineq",
      unitId: "jh7-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var a = 2 + (v % 4);
        var bound = 3 + (v % 6);
        var b = 5 + ((v * 2) % 7);
        var rhs = b - a * bound;
        var maxInt = bound - 1;
        var pack = buildOptions(
          { text: "x ＜ " + bound + "，最大整數解 " + maxInt, analysis: "正確！−" + a + "x ＞ " + (rhs - b) + "，同除以 −" + a + " 變號得 x ＜ " + bound + "，最大整數解為 " + maxInt + "。" },
          [
            { text: "x ＜ " + bound + "，最大整數解 " + bound, analysis: "不等號為嚴格小於（＜），不包含端點 " + bound + "。" },
            { text: "x ＞ " + bound + "，最小整數解 " + (bound + 1), analysis: "同除以負數 −" + a + " 時忘記將不等號反轉！" },
            { text: "x ≤ " + bound + "，最大整數解 " + bound, analysis: "原不等式不含等號。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u6-ineq-v" + (v + 1),
          unitId: "jh7-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・不等式變號",
          stem: "解一元一次不等式 " + b + " − " + a + "x ＞ " + fmtNum(rhs) + "，其解的範圍與滿足此不等式的最大整數解分別為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "移項：−" + a + "x ＞ " + rhs + " − " + b + " ＝ " + (rhs - b) + "。",
              "兩邊同除以負數 −" + a + "，不等號反轉：x ＜ " + bound + "。",
              "嚴格小於 " + bound + " 的最大整數為 " + maxInt + "。"
            ],
            conceptBasis: "不等式同乘除負數必反轉方向；嚴格不等號不包含邊界整數。",
            formula: "−" + a + "x ＞ " + (rhs - b) + " ⇒ x ＜ " + bound + " ⇒ 最大整數 " + maxInt,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh7-g1-u6-chart",
      templateId: "jh7-g1-u6-chart",
      unitId: "jh7-2-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var unitPrice = 4 + (v % 3) * 2;
        var baseFee = 40 + (v % 4) * 20;
        var crossX = 20 + (v % 4) * 10;
        var flatFee = baseFee + unitPrice * crossX;
        var minCheaper = crossX + 1;
        var xMax = crossX * 2;
        var svg = renderLineChart({
          title: "影印店甲、乙兩方案總費用線型函數圖",
          xLabel: "列印張數 x (張)",
          yLabel: "總費用 y (元)",
          xMin: 0,
          xMax: xMax,
          yMin: 0,
          yMax: baseFee + unitPrice * xMax + 40,
          xTicks: [0, crossX, xMax],
          yTicks: [0, baseFee, flatFee, baseFee + unitPrice * xMax],
          series: [
            {
              name: "甲(基本費+單張)",
              color: "#2563eb",
              points: [
                [0, baseFee],
                [crossX, flatFee],
                [xMax, baseFee + unitPrice * xMax]
              ]
            },
            {
              name: "乙(吃到飽)",
              color: "#d97706",
              dashed: true,
              points: [
                [0, flatFee],
                [crossX, flatFee],
                [xMax, flatFee]
              ]
            }
          ]
        });
        var pack = buildOptions(
          { text: "至少 " + minCheaper + " 張", analysis: "正確！讀圖得兩方案於 " + crossX + " 張時同為 " + flatFee + " 元，欲使乙方案「嚴格較便宜」，須 x ＞ " + crossX + "，故至少 " + minCheaper + " 張。" },
          [
            { text: "至少 " + crossX + " 張", analysis: "列印 " + crossX + " 張時兩方案同為 " + flatFee + " 元（一樣貴），乙方案尚未較便宜。" },
            { text: "至少 " + (crossX - 1) + " 張", analysis: "在交點左側仍為甲方案較便宜。" },
            { text: "至少 " + (minCheaper + 5) + " 張", analysis: "交點讀值偏差。" }
          ],
          v
        );
        return {
          id: "jh7-g1-u6-chart-v" + (v + 1),
          unitId: "jh7-2-u3",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・線型函數與不等式",
          stem: "如圖為影印店甲方案（一次函數）與乙方案（常數函數吃到飽）的費用線型函數圖。若列印張數須為正整數，請讀圖判斷：至少列印幾張，選擇乙方案才會比甲方案「更便宜」？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由圖讀取兩線交點為 (" + crossX + ", " + flatFee + ")：列印 " + crossX + " 張時兩方案費用皆為 " + flatFee + " 元。",
              "當張數超過 " + crossX + " 張時，乙方案水平線落在甲方案斜直線下方，即乙方案較便宜（x ＞ " + crossX + "）。",
              "因張數為整數，取大於 " + crossX + " 的最小整數得 " + minCheaper + " 張。"
            ],
            conceptBasis: "結合線型函數交點讀圖與嚴格不等式 x ＞ x₀ 求最小整數解。",
            formula: "x ＞ " + crossX + " ⇒ 至少 " + minCheaper + " 張",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    }
  ];

  window.JH_MATH_EXTRA_G7 = {
    gradeId: "jh7",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
