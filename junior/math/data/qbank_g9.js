/* 國中數學九年級 5 倍混合題庫：36 題會考生活素養靜態庫 ＋ 18 組確定性參數化產生器（含 6 組動態圖表讀圖題） */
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
    "jh9-1-u1": [
      {
        id: "jh9-1-u1-s1",
        unitId: "jh9-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "幾何基礎・平行截比例",
        stem: "在 △ABC 中，點 D、E 分別在 AB、AC 上且 DE ∥ BC。若 AD ＝ 6 公分、DB ＝ 4 公分、DE ＝ 9 公分，則底邊 BC 的長度為多少公分？",
        options: [
          { label: "A", text: "15 公分" },
          { label: "B", text: "6 公分" },
          { label: "C", text: "12 公分" },
          { label: "D", text: "13.5 公分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "因 DE ∥ BC，故 △ADE ～ △ABC（AA 相似），底邊比須採「上比全」：AD：AB ＝ DE：BC。",
            "AB ＝ AD ＋ DB ＝ 6 ＋ 4 ＝ 10 公分。",
            "代入比例：6：10 ＝ 9：BC ⇒ BC ＝ 9 × 10 ÷ 6 ＝ 15 公分。"
          ],
          conceptBasis: "A 字型相似求平行底邊長時，必須使用「上比全（AD：AB）」，不可誤用「上比下（AD：DB）」。",
          formula: "AD / (AD ＋ DB) ＝ DE / BC ⇒ 6 / 10 ＝ 9 / BC ⇒ BC ＝ 15",
          optionAnalysis: {
            A: "正確！6：10 ＝ 9：BC ⇒ BC ＝ 15 公分。",
            B: "誤將比例寫成上比下且倒反（9 × 4 ÷ 6 ＝ 6）。",
            C: "誤將差值直接相加（9 ＋ 3 ＝ 12）。",
            D: "誤用「上比下」代替「上比全」，算成 6：4 ＝ 9：BC 或 4：6 ＝ 9：BC 得 13.5。"
          }
        }
      },
      {
        id: "jh9-1-u1-s2",
        unitId: "jh9-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・影長測量",
        stem: "下午陽光斜照時，身高 160 公分的小宇站在操場上，測得其影長為 120 公分。同一時間測得旁邊直立旗桿的影長為 6.6 公尺，則旗桿的高度為多少公尺？",
        options: [
          { label: "A", text: "7.2 公尺" },
          { label: "B", text: "8.8 公尺" },
          { label: "C", text: "4.95 公尺" },
          { label: "D", text: "9.6 公尺" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "同一時間太陽光線平行，人與旗桿皆垂直地面，故兩個直角三角形為 AA 相似。",
            "物高與影長之比為 160：120 ＝ 4：3。",
            "設旗桿高 h 公尺，則 h：6.6 ＝ 4：3 ⇒ h ＝ 6.6 × 4 ÷ 3 ＝ 8.8 公尺。"
          ],
          conceptBasis: "同一時刻物高與影長成正比（AA 相似），同類量比值不受公分／公尺單位不同影響。",
          formula: "h / 6.6 ＝ 160 / 120 ＝ 4 / 3 ⇒ h ＝ 8.8",
          optionAnalysis: {
            A: "比例化簡或乘法計算錯誤。",
            B: "正確！6.6 × (4/3) ＝ 8.8 公尺。",
            C: "將身高與影長比寫反，誤算成 6.6 × (3/4) ＝ 4.95 公尺。",
            D: "將 160：120 誤算為 3：2 或小數運算失誤。"
          }
        }
      },
      {
        id: "jh9-1-u1-s3",
        unitId: "jh9-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・比例尺面積比",
        stem: "建築師製作了一座比例尺為 1：500 的社區公園模型，模型與實際公園為相似多邊形。若模型上中央廣場的面積為 36 平方公分，則實際中央廣場的面積為多少平方公尺？",
        options: [
          { label: "A", text: "180 平方公尺" },
          { label: "B", text: "1800 平方公尺" },
          { label: "C", text: "900 平方公尺" },
          { label: "D", text: "9000 平方公尺" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "比例尺 1：500 代表圖上 1 公分對應實際 500 公分 ＝ 5 公尺。",
            "相似形的面積比等於對應邊長的平方比，故圖上 1 平方公分對應實際 5² ＝ 25 平方公尺。",
            "實際面積 ＝ 36 × 25 ＝ 900 平方公尺。"
          ],
          conceptBasis: "相似多邊形面積比 ＝ (長度比)²；先將比例尺換算為「1 cm ： 5 m」可大幅減少零的位數錯誤。",
          formula: "實際面積 ＝ 36 × (500 cm)² ＝ 36 × (5 m)² ＝ 900 m²",
          optionAnalysis: {
            A: "忘記將比例尺平方，誤算成 36 × 5 ＝ 180 平方公尺。",
            B: "單位換算多乘 2 或將 5² 誤算成 50。",
            C: "正確！36 × 25 ＝ 900 平方公尺。",
            D: "平方公分轉平方公尺少除以 10（1 m² ＝ 10000 cm²，非 1000 cm²）。"
          }
        }
      },
      {
        id: "jh9-1-u1-s4",
        unitId: "jh9-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "幾何推理・梯形 8 字型相似",
        stem: "在梯形 ABCD 中，AD ∥ BC，對角線 AC 與 BD 交於點 O。已知上底 AD ＝ 4 公分、下底 BC ＝ 10 公分，若 △AOD 的面積為 8 平方公分，則 △BOC 的面積為多少平方公分？",
        options: [
          { label: "A", text: "20 平方公分" },
          { label: "B", text: "32 平方公分" },
          { label: "C", text: "40 平方公分" },
          { label: "D", text: "50 平方公分" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "因 AD ∥ BC，內錯角相等且對頂角相等，故 △AOD ～ △COB（AA 相似，8 字型結構）。",
            "對應邊比 AD：CB ＝ 4：10 ＝ 2：5。",
            "面積比為對應邊長的平方比 ＝ 2²：5² ＝ 4：25，故 △BOC ＝ 8 × (25/4) ＝ 50 平方公分。"
          ],
          conceptBasis: "梯形對角線形成上下一組 8 字型相似三角形，其面積比為上下底長的平方比。",
          formula: "△AOD：△BOC ＝ AD²：BC² ＝ 4：25 ⇒ △BOC ＝ 8 × 25 ÷ 4 ＝ 50",
          optionAnalysis: {
            A: "誤用邊長比代替面積比（8 × 5 ÷ 2 ＝ 20），此為 △AOB 或 △COD 的面積。",
            B: "誤算為 8 × 4 ＝ 32。",
            C: "誤算成 8 × 5 ＝ 40。",
            D: "正確！面積比 4：25，故 △BOC ＝ 50 平方公分。"
          }
        }
      },
      {
        id: "jh9-1-u1-s5",
        unitId: "jh9-1-u1",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "會考精熟・母子相似定理",
        stem: "在直角三角形 ABC 中，∠BAC ＝ 90°，AD 垂直斜邊 BC 於點 D。已知 BD ＝ 9 公分、DC ＝ 16 公分，則斜邊上的高 AD 與股長 AB 的總和（AD ＋ AB）為多少公分？",
        options: [
          { label: "A", text: "27 公分" },
          { label: "B", text: "24 公分" },
          { label: "C", text: "32 公分" },
          { label: "D", text: "35 公分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "斜邊全長 BC ＝ BD ＋ DC ＝ 9 ＋ 16 ＝ 25 公分。",
            "由直角三角形母子相似（△ABD ～ △CAD ～ △CBA）：AD² ＝ BD × DC ＝ 9 × 16 ＝ 144 ⇒ AD ＝ 12 公分。",
            "AB² ＝ BD × BC ＝ 9 × 25 ＝ 225 ⇒ AB ＝ 15 公分。故 AD ＋ AB ＝ 12 ＋ 15 ＝ 27 公分。"
          ],
          conceptBasis: "直角三角形斜邊作高形成三組母子相似：h² ＝ p·q、a² ＝ p·c、b² ＝ q·c。",
          formula: "AD ＝ √(9×16) ＝ 12 ； AB ＝ √(9×25) ＝ 15 ； AD ＋ AB ＝ 27",
          optionAnalysis: {
            A: "正確！AD ＝ 12、AB ＝ 15，總和為 27 公分。",
            B: "誤將 AB 算成與 AD 同長（12 ＋ 12 ＝ 24）。",
            C: "求成 AD ＋ AC ＝ 12 ＋ 20 ＝ 32 公分，未注意題目問的是 AB。",
            D: "求成兩股和 AB ＋ AC ＝ 15 ＋ 20 ＝ 35 公分。"
          }
        }
      },
      {
        id: "jh9-1-u1-s6",
        unitId: "jh9-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 銳角三角比初探",
        stem: "[超綱延伸] 一座無障礙坡道的剖面為直角三角形，水平底邊長 24 公尺、鉛直高度 7 公尺。設坡面與水平面的夾角為 θ，則 sin θ ＋ cos θ 的值為何？",
        options: [
          { label: "A", text: "17/25" },
          { label: "B", text: "31/25" },
          { label: "C", text: "31/24" },
          { label: "D", text: "7/24" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "由畢氏定理求斜邊（坡面長）＝ √(24² ＋ 7²) ＝ √(576 ＋ 49) ＝ √625 ＝ 25 公尺。",
            "依銳角三角比定義：sin θ ＝ 對邊／斜邊 ＝ 7/25，cos θ ＝ 鄰邊／斜邊 ＝ 24/25。",
            "兩者相加：sin θ ＋ cos θ ＝ 7/25 ＋ 24/25 ＝ 31/25。"
          ],
          conceptBasis: "相似直角三角形的邊長比固定不變，高中將其定義為 sin θ ＝ 對/斜、cos θ ＝ 鄰/斜、tan θ ＝ 對/鄰。",
          formula: "sin θ ＋ cos θ ＝ 7/25 ＋ 24/25 ＝ 31/25",
          optionAnalysis: {
            A: "誤將相加算成相減（24/25 − 7/25 ＝ 17/25）。",
            B: "正確！7/25 ＋ 24/25 ＝ 31/25。",
            C: "分母誤代水平底邊 24 而非斜邊 25。",
            D: "此為 tan θ ＝ 對邊／鄰邊 ＝ 7/24 的值。"
          }
        }
      }
    ],

    "jh9-1-u2": [
      {
        id: "jh9-1-u2-s1",
        unitId: "jh9-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "幾何基礎・弦心距與弦長",
        stem: "已知圓 O 的半徑為 13 公分，圓內有一弦 AB 與圓心 O 的距離（弦心距）為 5 公分，則弦 AB 的長度為多少公分？",
        options: [
          { label: "A", text: "12 公分" },
          { label: "B", text: "24 公分" },
          { label: "C", text: "18 公分" },
          { label: "D", text: "26 公分" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "弦心距垂直平分弦 AB，與半徑、半弦長構成直角三角形。",
            "半弦長 ＝ √(13² − 5²) ＝ √(169 − 25) ＝ √144 ＝ 12 公分。",
            "故全弦 AB ＝ 12 × 2 ＝ 24 公分。"
          ],
          conceptBasis: "弦心距必垂直平分該弦，利用 (半弦)² ＋ (弦心距)² ＝ r² 求解後記得乘以 2。",
          formula: "AB ＝ 2√(r² − d²) ＝ 2√(13² − 5²) ＝ 24",
          optionAnalysis: {
            A: "只求出半弦長 12 公分，忘記乘以 2。",
            B: "正確！半弦長 12，全弦 AB ＝ 24 公分。",
            C: "誤將半徑與弦心距相加（13 ＋ 5 ＝ 18）。",
            D: "26 公分為圓的直徑，弦心距為 5 時弦長必小於直徑。"
          }
        }
      },
      {
        id: "jh9-1-u2-s2",
        unitId: "jh9-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "幾何基礎・圓周角定理",
        stem: "圓 O 上有 A、B、C 三點，已知劣弧 AB 的度數為 116°，且點 C 位於優弧 AB 上，則圓周角 ∠ACB 的度數為何？",
        options: [
          { label: "A", text: "116°" },
          { label: "B", text: "64°" },
          { label: "C", text: "58°" },
          { label: "D", text: "122°" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "點 C 在優弧 AB 上，故圓周角 ∠ACB 所對的弧為劣弧 AB（116°）。",
            "圓周角的度數等於所對弧度數的一半：∠ACB ＝ 116° ÷ 2 ＝ 58°。"
          ],
          conceptBasis: "同弧所對的圓周角 ＝ ½ × 弧度 ＝ ½ × 圓心角。",
          formula: "∠ACB ＝ ½ × 弧 AB ＝ ½ × 116° ＝ 58°",
          optionAnalysis: {
            A: "116° 為圓心角 ∠AOB 的度數，非圓周角。",
            B: "誤將 180° − 116° ＝ 64° 當作圓周角。",
            C: "正確！116° ÷ 2 ＝ 58°。",
            D: "122° 為點 C 落在「劣弧 AB」上時所對優弧（244°）的一半。"
          }
        }
      },
      {
        id: "jh9-1-u2-s3",
        unitId: "jh9-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "幾何推理・圓外切四邊形",
        stem: "若四邊形 ABCD 的四條邊皆與圓 O 相切（即圓外切四邊形），已知 AB ＝ 11 公分、BC ＝ 14 公分、CD ＝ 9 公分，則邊 AD 的長度為多少公分？",
        options: [
          { label: "A", text: "6 公分" },
          { label: "B", text: "12 公分" },
          { label: "C", text: "16 公分" },
          { label: "D", text: "8 公分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由圓外一點到圓的兩條切線段等長，可推得圓外切四邊形的「兩組對邊和相等」：AB ＋ CD ＝ BC ＋ AD。",
            "代入已知數據：11 ＋ 9 ＝ 14 ＋ AD ⇒ 20 ＝ 14 ＋ AD。",
            "解得 AD ＝ 20 − 14 ＝ 6 公分。"
          ],
          conceptBasis: "圓外切四邊形必滿足對邊和相等：AB ＋ CD ＝ BC ＋ AD。",
          formula: "AD ＝ (AB ＋ CD) − BC ＝ (11 ＋ 9) − 14 ＝ 6",
          optionAnalysis: {
            A: "正確！11 ＋ 9 − 14 ＝ 6 公分。",
            B: "誤配成 BC ＋ CD − AB ＝ 14 ＋ 9 − 11 ＝ 12。",
            C: "誤配成 AB ＋ BC − CD ＝ 11 ＋ 14 − 9 ＝ 16。",
            D: "加減計算失誤。"
          }
        }
      },
      {
        id: "jh9-1-u2-s4",
        unitId: "jh9-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "幾何推理・圓內接四邊形",
        stem: "四邊形 ABCD 內接於一圓，其中對角線 AC 為此圓的直徑。若 ∠BAC ＝ 32°、∠CAD ＝ 25°，則 ∠BCD 的度數為何？",
        options: [
          { label: "A", text: "57°" },
          { label: "B", text: "90°" },
          { label: "C", text: "115°" },
          { label: "D", text: "123°" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "先求頂角 ∠BAD ＝ ∠BAC ＋ ∠CAD ＝ 32° ＋ 25° ＝ 57°。",
            "圓內接四邊形的對角互補，故 ∠BCD ＝ 180° − ∠BAD ＝ 180° − 57° ＝ 123°。",
            "（另解：AC 為直徑故 ∠B ＝ ∠D ＝ 90°，∠BCA ＝ 58°、∠ACD ＝ 65°，相加亦得 123°。）"
          ],
          conceptBasis: "圓內接四邊形兩組對角皆互補（∠A ＋ ∠C ＝ 180°），與對角線是否為直徑皆一致。",
          formula: "∠BCD ＝ 180° − (32° ＋ 25°) ＝ 123°",
          optionAnalysis: {
            A: "57° 為 ∠BAD 的度數，忘記取補角。",
            B: "90° 為直徑所對的圓周角 ∠ABC 與 ∠ADC，非 ∠BCD。",
            C: "減法計算錯誤（180 − 57 誤算成 115）。",
            D: "正確！180° − 57° ＝ 123°。"
          }
        }
      },
      {
        id: "jh9-1-u2-s5",
        unitId: "jh9-1-u2",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "會考精熟・圓外角計算",
        stem: "自圓外一點 P 作兩條割線，一條依序交圓於 A、B 兩點，另一條依序交圓於 C、D 兩點。若較遠的弧 BD 度數為 134°，較近的弧 AC 度數為 46°，則圓外角 ∠P 的度數為何？",
        options: [
          { label: "A", text: "88°" },
          { label: "B", text: "44°" },
          { label: "C", text: "90°" },
          { label: "D", text: "67°" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "連接 BC，利用三角形外角定理：∠BCD ＝ ∠P ＋ ∠B ⇒ ∠P ＝ ∠BCD − ∠B。",
            "圓周角 ∠BCD ＝ ½ × 弧 BD，∠B ＝ ½ × 弧 AC，故圓外角等於所截兩弧差的一半。",
            "∠P ＝ (134° − 46°) ÷ 2 ＝ 88° ÷ 2 ＝ 44°。"
          ],
          conceptBasis: "圓外角 ＝ ½ × (大弧 − 小弧)；圓內角才是 ½ × (兩對弧相加)。",
          formula: "∠P ＝ (134° − 46°) / 2 ＝ 44°",
          optionAnalysis: {
            A: "僅計算兩弧差（134° − 46° ＝ 88°），忘記除以 2。",
            B: "正確！(134° − 46°) ÷ 2 ＝ 44°。",
            C: "誤將圓外角公式與圓內角混淆，算成 (134° ＋ 46°) ÷ 2 ＝ 90°。",
            D: "僅取弧 BD 的一半（134° ÷ 2 ＝ 67°），忽略內側弧 AC。"
          }
        }
      },
      {
        id: "jh9-1-u2-s6",
        unitId: "jh9-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 切割線與圓冪性質",
        stem: "[超綱延伸] 自圓外一點 P 作切線 PT 切圓於 T，另作一割線交圓於 A、B 兩點（A 介於 P、B 之間）。若 PA ＝ 4 公分、弦 AB ＝ 12 公分，則切線段 PT 的長度為多少公分？",
        options: [
          { label: "A", text: "4√3 公分" },
          { label: "B", text: "6 公分" },
          { label: "C", text: "8 公分" },
          { label: "D", text: "10 公分" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "連接 TA、TB，由弦切角 ∠PTA ＝ ∠B 且共用 ∠P，得 △PTA ～ △PBT（AA 相似）。",
            "故 PT：PB ＝ PA：PT ⇒ PT² ＝ PA × PB（切割線定理）。",
            "注意 PB ＝ PA ＋ AB ＝ 4 ＋ 12 ＝ 16 公分，因此 PT² ＝ 4 × 16 ＝ 64 ⇒ PT ＝ 8 公分。"
          ],
          conceptBasis: "圓冪性質（切割線定理）：PT² ＝ PA × PB，務必取「外段 × 全段」，不可誤取「外段 × 內弦」。",
          formula: "PT ＝ √(PA × PB) ＝ √(4 × (4 ＋ 12)) ＝ √64 ＝ 8",
          optionAnalysis: {
            A: "誤代「外段 × 內弦」算成 √(4 × 12) ＝ 4√3。",
            B: "誤將 PA 與 AB 算術平均或開方計算錯誤。",
            C: "正確！PT ＝ √(4 × 16) ＝ 8 公分。",
            D: "誤將 16 − 4 ＝ 12 混淆或代錯邊長。"
          }
        }
      }
    ],

    "jh9-1-u3": [
      {
        id: "jh9-1-u3-s1",
        unitId: "jh9-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "幾何基礎・直角三角形外心",
        stem: "已知直角三角形 ABC 的兩股長分別為 10 公分與 24 公分，則 △ABC 的外接圓半徑為多少公分？",
        options: [
          { label: "A", text: "13 公分" },
          { label: "B", text: "26 公分" },
          { label: "C", text: "17 公分" },
          { label: "D", text: "4 公分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由畢氏定理求斜邊長 ＝ √(10² ＋ 24²) ＝ √(100 ＋ 576) ＝ √676 ＝ 26 公分。",
            "直角三角形的外心必落在「斜邊中點」，故外接圓半徑 R ＝ 斜邊長 ÷ 2 ＝ 26 ÷ 2 ＝ 13 公分。"
          ],
          conceptBasis: "直角三角形外接圓直徑即斜邊，因此外接圓半徑 R ＝ c / 2。",
          formula: "c ＝ √(10² ＋ 24²) ＝ 26 ； R ＝ c / 2 ＝ 13",
          optionAnalysis: {
            A: "正確！斜邊為 26，外接圓半徑為 13 公分。",
            B: "26 公分為外接圓直徑（斜邊長），忘記除以 2。",
            C: "誤將兩股平均 (10 ＋ 24) ÷ 2 ＝ 17 當作半徑。",
            D: "4 公分為此直角三角形的「內切圓半徑」r ＝ (10 ＋ 24 − 26) ÷ 2 ＝ 4。"
          }
        }
      },
      {
        id: "jh9-1-u3-s2",
        unitId: "jh9-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "幾何基礎・內切圓半徑",
        stem: "一塊三角形木板的三邊長分別為 9 公分、12 公分、15 公分，欲在木板內裁出一個面積最大的圓形（即內切圓），則此圓的半徑為多少公分？",
        options: [
          { label: "A", text: "7.5 公分" },
          { label: "B", text: "4.5 公分" },
          { label: "C", text: "6 公分" },
          { label: "D", text: "3 公分" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "檢驗 9² ＋ 12² ＝ 81 ＋ 144 ＝ 225 ＝ 15²，確認此為直角三角形。",
            "直角三角形內切圓半徑公式：r ＝ (兩股和 − 斜邊) ÷ 2 ＝ (9 ＋ 12 − 15) ÷ 2 ＝ 3 公分。",
            "（亦可用面積法：½ × 9 × 12 ＝ ½ × (9 ＋ 12 ＋ 15) × r ⇒ 54 ＝ 18r ⇒ r ＝ 3。）"
          ],
          conceptBasis: "任何三角形面積 ＝ ½ × 周長 × r；直角三角形更可直接用 r ＝ (a ＋ b − c) / 2。",
          formula: "r ＝ (9 ＋ 12 − 15) / 2 ＝ 3",
          optionAnalysis: {
            A: "7.5 公分為「外接圓半徑」（斜邊 15 ÷ 2）。",
            B: "誤將最短邊 9 直接除以 2。",
            C: "忘記除以 2，誤算成 9 ＋ 12 − 15 ＝ 6。",
            D: "正確！內切圓半徑 r ＝ 3 公分。"
          }
        }
      },
      {
        id: "jh9-1-u3-s3",
        unitId: "jh9-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "幾何推理・重心面積分割",
        stem: "在 △ABC 中，三條中線 AD、BE、CF 相交於重心 G（D、E、F 分別為 BC、CA、AB 的中點）。若 △ABC 的面積為 42 平方公分，則四邊形 BDGF 的面積為多少平方公分？",
        options: [
          { label: "A", text: "7 平方公分" },
          { label: "B", text: "14 平方公分" },
          { label: "C", text: "21 平方公分" },
          { label: "D", text: "28 平方公分" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "三角形的三條中線會將原三角形分割成 6 個面積完全相等的小三角形。",
            "每個小三角形面積 ＝ 42 ÷ 6 ＝ 7 平方公分。",
            "四邊形 BDGF 由 △BGD 與 △BGF 兩個小三角形組成，故面積 ＝ 2 × 7 ＝ 14 平方公分（占全體 1/3）。"
          ],
          conceptBasis: "重心將三中線各分為 2：1，且三中線將三角形面積六等分，任一頂點旁的四邊形皆占總面積的 1/3。",
          formula: "四邊形 BDGF ＝ (2/6) × △ABC ＝ (1/3) × 42 ＝ 14",
          optionAnalysis: {
            A: "7 平方公分僅為其中 1 個小三角形（如 △BGD）的面積。",
            B: "正確！四邊形 BDGF 含 2 個小三角形，面積為 14 平方公分。",
            C: "21 平方公分為中線所分一半（△ABD）的面積。",
            D: "誤將 2/3 當作四邊形所占比例。"
          }
        }
      },
      {
        id: "jh9-1-u3-s4",
        unitId: "jh9-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "幾何推理・內心角度公式",
        stem: "在 △ABC 中，點 I 為其內心。已知頂角 ∠A ＝ 68°，則 ∠BIC 的度數為何？",
        options: [
          { label: "A", text: "136°" },
          { label: "B", text: "112°" },
          { label: "C", text: "124°" },
          { label: "D", text: "158°" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "內心 I 為三角平分線交點，故 ∠IBC ＝ ½∠B、∠ICB ＝ ½∠C。",
            "∠IBC ＋ ∠ICB ＝ ½(∠B ＋ ∠C) ＝ ½(180° − 68°) ＝ 56°。",
            "故 ∠BIC ＝ 180° − 56° ＝ 124°（直接套公式：90° ＋ ½∠A ＝ 90° ＋ 34° ＝ 124°）。"
          ],
          conceptBasis: "內心張角公式：∠BIC ＝ 90° ＋ ½∠A（必為鈍角）。",
          formula: "∠BIC ＝ 90° ＋ (68° / 2) ＝ 124°",
          optionAnalysis: {
            A: "136° 為「銳角三角形外心」公式 2∠A ＝ 2 × 68° 的結果，與內心混淆。",
            B: "誤將 ∠A 與 ∠BIC 視為互補（180° − 68° ＝ 112°）。",
            C: "正確！90° ＋ 34° ＝ 124°。",
            D: "誤代成 90° ＋ ∠A ＝ 158°，忘記將 ∠A 除以 2。"
          }
        }
      },
      {
        id: "jh9-1-u3-s5",
        unitId: "jh9-1-u3",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "會考精熟・鈍角三角形外心",
        stem: "已知 △ABC 為鈍角三角形，點 O 為其外心且落在三角形外部。若鈍角 ∠A ＝ 115°，則 ∠BOC 的度數為何？",
        options: [
          { label: "A", text: "130°" },
          { label: "B", text: "230°" },
          { label: "C", text: "147.5°" },
          { label: "D", text: "65°" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "在外接圓 O 中，圓周角 ∠A ＝ 115° 所對的是「優弧 BC」，故優弧 BC ＝ 2 × 115° ＝ 230°。",
            "圓周總度數為 360°，因此劣弧 BC ＝ 360° − 230° ＝ 130°。",
            "幾何夾角 ∠BOC 取小於 180° 之圓心角，即等於劣弧 BC ＝ 130°。"
          ],
          conceptBasis: "外心張角須分情況：∠A 為銳角時 ∠BOC ＝ 2∠A；∠A 為鈍角時 ∠BOC ＝ 360° − 2∠A。",
          formula: "∠BOC ＝ 360° − 2∠A ＝ 360° − 230° ＝ 130°",
          optionAnalysis: {
            A: "正確！360° − 2 × 115° ＝ 130°。",
            B: "直接套用銳角公式 2∠A ＝ 230°，未扣除優弧取小於 180° 之夾角。",
            C: "誤套內心公式 90° ＋ ½∠A ＝ 147.5°。",
            D: "誤算為 180° − 115° ＝ 65°。"
          }
        }
      },
      {
        id: "jh9-1-u3-s6",
        unitId: "jh9-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 座標平面重心公式",
        stem: "[超綱延伸] 在直角座標平面上，△ABC 的三個頂點座標分別為 A(2, 7)、B(−4, 1)、C(8, −2)，則 △ABC 的重心 G 座標為何？",
        options: [
          { label: "A", text: "(3, 3)" },
          { label: "B", text: "(6, 6)" },
          { label: "C", text: "(2, 3)" },
          { label: "D", text: "(2, 2)" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "先求 BC 中點 M ＝ ((−4＋8)/2, (1−2)/2) ＝ (2, −0.5)。",
            "重心 G 將中線 AM 分成 AG：GM ＝ 2：1，整理即得三頂點座標平均公式：G ＝ ((x₁＋x₂＋x₃)/3, (y₁＋y₂＋y₃)/3)。",
            "代入計算：x ＝ (2 − 4 ＋ 8) ÷ 3 ＝ 6 ÷ 3 ＝ 2；y ＝ (7 ＋ 1 − 2) ÷ 3 ＝ 6 ÷ 3 ＝ 2，故 G(2, 2)。"
          ],
          conceptBasis: "座標平面三角形重心即三頂點座標的算術平均，可直接銜接高中平面向量分點公式。",
          formula: "G ＝ ((2 − 4 ＋ 8)/3, (7 ＋ 1 − 2)/3) ＝ (2, 2)",
          optionAnalysis: {
            A: "將三頂點總和誤除以 2 而非除以 3。",
            B: "僅將三頂點座標相加，忘記除以 3。",
            C: "y 座標正負號計算失誤（誤將 −2 當成 ＋1）。",
            D: "正確！重心座標為 (2, 2)。"
          }
        }
      }
    ],

    "jh9-2-u1": [
      {
        id: "jh9-2-u1-s1",
        unitId: "jh9-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "函數基礎・頂點式判讀",
        stem: "關於二次函數 y ＝ −2(x − 3)² ＋ 5 的圖形特性，下列敘述何者正確？",
        options: [
          { label: "A", text: "頂點座標為 (−3, 5)，且函數有最大值 5" },
          { label: "B", text: "頂點座標為 (3, 5)，且函數有最小值 5" },
          { label: "C", text: "頂點座標為 (3, 5)，且函數有最大值 5" },
          { label: "D", text: "對稱軸為 x ＝ −3，且拋物線開口向上" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "對照頂點式 y ＝ a(x − h)² ＋ k，得 a ＝ −2、h ＝ 3、k ＝ 5。",
            "因領導係數 a ＝ −2 ＜ 0，拋物線開口向下，故在頂點 (3, 5) 處有「最大值」5，對稱軸為 x ＝ 3。"
          ],
          conceptBasis: "頂點式 y ＝ a(x − h)² ＋ k 之頂點為 (h, k)；a ＞ 0 開口向上有最小值，a ＜ 0 開口向下有最大值。",
          formula: "a ＝ −2 ＜ 0 ⇒ 開口向下 ； 頂點 (3, 5) ； 最大值 ＝ 5",
          optionAnalysis: {
            A: "括號內 (x − 3) 令為 0 得 x ＝ ＋3，非 −3。",
            B: "領導係數 a ＝ −2 ＜ 0 開口向下，頂點處為最大值而非最小值。",
            C: "正確！頂點 (3, 5) 且有最大值 5。",
            D: "對稱軸與開口方向皆判讀顛倒。"
          }
        }
      },
      {
        id: "jh9-2-u1-s2",
        unitId: "jh9-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "函數基礎・拋物線平移",
        stem: "在直角座標平面上，將拋物線 y ＝ 3x² 向左平移 2 單位，再向下平移 4 單位，所得新拋物線的二次函數為何？",
        options: [
          { label: "A", text: "y ＝ 3(x ＋ 2)² − 4" },
          { label: "B", text: "y ＝ 3(x − 2)² − 4" },
          { label: "C", text: "y ＝ 3(x ＋ 2)² ＋ 4" },
          { label: "D", text: "y ＝ 3(x − 4)² − 2" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "原頂點為 (0, 0)，向左平移 2 單位、向下平移 4 單位後，新頂點移至 (−2, −4)。",
            "平移不改變開口大小與方向（a ＝ 3 維持不變），代入頂點式得 y ＝ 3(x − (−2))² ＋ (−4) ＝ 3(x ＋ 2)² − 4。"
          ],
          conceptBasis: "拋物線平移看頂點最不易錯：左加右減改括號內、上加下減改常數項。",
          formula: "(0, 0) → (−2, −4) ⇒ y ＝ 3(x ＋ 2)² − 4",
          optionAnalysis: {
            A: "正確！頂點 (−2, −4) 對應 y ＝ 3(x ＋ 2)² − 4。",
            B: "誤以為向左平移是括號內減 2（實際為向右平移）。",
            C: "常數項符號顛倒，寫成向上平移 4 單位。",
            D: "左右與上下平移的數值互換了。"
          }
        }
      },
      {
        id: "jh9-2-u1-s3",
        unitId: "jh9-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "函數運算・配方法求極值",
        stem: "利用配方法分析二次函數 y ＝ x² − 8x ＋ 19，請問當 x 為何值時，y 有最小值？最小值是多少？",
        options: [
          { label: "A", text: "當 x ＝ −4 時，有最小值 3" },
          { label: "B", text: "當 x ＝ 4 時，有最小值 3" },
          { label: "C", text: "當 x ＝ 4 時，有最小值 35" },
          { label: "D", text: "當 x ＝ 8 時，有最小值 19" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "將一次項係數 −8 除以 2 再平方：(−8 ÷ 2)² ＝ 16。",
            "配方：y ＝ (x² − 8x ＋ 16) − 16 ＋ 19 ＝ (x − 4)² ＋ 3。",
            "因 (x − 4)² ≥ 0，故當 x ＝ 4 時，y 有最小值 3。"
          ],
          conceptBasis: "一般式配成頂點式時，括號內補上的常數必須在外側同步扣除，保持等式不變。",
          formula: "y ＝ (x − 4)² ＋ 3 ⇒ x ＝ 4 時 ymin ＝ 3",
          optionAnalysis: {
            A: "令 x − 4 ＝ 0 得 x ＝ 4，符號誤判為 −4。",
            B: "正確！配方為 (x − 4)² ＋ 3，故 x ＝ 4 時最小值 3。",
            C: "補上 16 後外側誤再加 16（19 ＋ 16 ＝ 35）而非減 16。",
            D: "直接抄寫原式係數 8 與 19，未進行配方。"
          }
        }
      },
      {
        id: "jh9-2-u1-s4",
        unitId: "jh9-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・靠牆圍籬極值",
        stem: "農夫想利用筆直的農舍牆壁當作一邊，再使用總長 40 公尺的圍籬圍出一個長方形菜園（僅需圍三邊）。請問能圍出的菜園最大面積為多少平方公尺？",
        options: [
          { label: "A", text: "100 平方公尺" },
          { label: "B", text: "150 平方公尺" },
          { label: "C", text: "400 平方公尺" },
          { label: "D", text: "200 平方公尺" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "設垂直於牆壁的兩側各長 x 公尺，則平行於牆壁的對邊長為 (40 − 2x) 公尺（0 ＜ x ＜ 20）。",
            "菜園面積 A ＝ x(40 − 2x) ＝ −2x² ＋ 40x ＝ −2(x² − 20x ＋ 100) ＋ 200 ＝ −2(x − 10)² ＋ 200。",
            "故當 x ＝ 10 公尺（對邊 20 公尺）時，有最大面積 200 平方公尺。"
          ],
          conceptBasis: "三邊圍籬問題列二次面積函數並配方；當兩垂直邊總長等於平行邊長（2x ＝ y ＝ L/2）時面積最大。",
          formula: "A ＝ −2(x − 10)² ＋ 200 ⇒ 最大面積 ＝ 200 m²",
          optionAnalysis: {
            A: "誤以為要圍成四邊正方形（4x ＝ 40 ⇒ 10 × 10 ＝ 100），忘記有一邊靠牆。",
            B: "配方常數項計算失誤。",
            C: "誤算成 20 × 20 ＝ 400，超出圍籬總長限制。",
            D: "正確！10 × 20 ＝ 200 平方公尺。"
          }
        }
      },
      {
        id: "jh9-2-u1-s5",
        unitId: "jh9-2-u1",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "會考精熟・交點與對稱軸反推",
        stem: "已知某拋物線與 x 軸交於 (−2, 0) 與 (6, 0) 兩點，且圖形通過點 (0, −12)，則此拋物線的頂點座標為何？",
        options: [
          { label: "A", text: "(2, −16)" },
          { label: "B", text: "(2, −12)" },
          { label: "C", text: "(4, −16)" },
          { label: "D", text: "(2, 16)" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "因拋物線與 x 軸交於 (−2, 0)、(6, 0)，可設方程式為 y ＝ a(x ＋ 2)(x − 6)，對稱軸為 x ＝ (−2 ＋ 6) ÷ 2 ＝ 2。",
            "代入 (0, −12)：−12 ＝ a(2)(−6) ＝ −12a ⇒ a ＝ 1，故 y ＝ (x ＋ 2)(x − 6)。",
            "將 x ＝ 2 代入求頂點 y 座標：y ＝ (2 ＋ 2)(2 − 6) ＝ 4 × (−4) ＝ −16，故頂點為 (2, −16)。"
          ],
          conceptBasis: "已知兩 x 軸截距 (p, 0)、(q, 0)，對稱軸必在中點 x ＝ (p＋q)/2，設 y ＝ a(x−p)(x−q) 最快求解。",
          formula: "y ＝ (x ＋ 2)(x − 6) ＝ (x − 2)² − 16 ⇒ 頂點 (2, −16)",
          optionAnalysis: {
            A: "正確！對稱軸 x ＝ 2，頂點為 (2, −16)。",
            B: "誤將 y 軸截距 −12 當作頂點 y 座標。",
            C: "將對稱軸中點誤算成 (6 − 2) ＝ 4（忘記除以 2 或誤算距離）。",
            D: "頂點 y 座標正負號顛倒。"
          }
        }
      },
      {
        id: "jh9-2-u1-s6",
        unitId: "jh9-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 閉區間二次函數極值",
        stem: "[超綱延伸] 考慮二次函數 f(x) ＝ x² − 6x ＋ 11，在限制範圍 0 ≤ x ≤ 4 內，此函數的最大值與最小值之和為何？",
        options: [
          { label: "A", text: "5" },
          { label: "B", text: "14" },
          { label: "C", text: "13" },
          { label: "D", text: "11" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "先配方：f(x) ＝ (x − 3)² ＋ 2，開口向上，對稱軸 x ＝ 3。",
            "因頂點 x ＝ 3 落在區間 [0, 4] 內，故最小值發生於頂點：f(3) ＝ 2。",
            "最大值發生於距離對稱軸較遠的端點：比較 f(0) ＝ 11 與 f(4) ＝ 3，得最大值為 11。故總和 ＝ 11 ＋ 2 ＝ 13。"
          ],
          conceptBasis: "限制範圍 [a, b] 求二次函數極值，須同時檢查「頂點是否在範圍內」與「兩端點函式值」。",
          formula: "min ＝ f(3) ＝ 2 ； max ＝ f(0) ＝ 11 ； 總和 ＝ 2 ＋ 11 ＝ 13",
          optionAnalysis: {
            A: "誤取較近的端點 f(4) ＝ 3 當作最大值（3 ＋ 2 ＝ 5）。",
            B: "忽略頂點在區間內，誤將兩端點 f(0) ＋ f(4) ＝ 11 ＋ 3 ＝ 14 當作答案。",
            C: "正確！最大值 11 ＋ 最小值 2 ＝ 13。",
            D: "僅回答最大值 11，忘記加上最小值 2。"
          }
        }
      }
    ],

    "jh9-2-u2": [
      {
        id: "jh9-2-u2-s1",
        unitId: "jh9-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "統計基礎・盒狀圖與四分位距",
        stem: "某班數學小考成績的盒狀圖顯示：最小值 45 分、第 1 四分位數 Q₁ ＝ 62 分、中位數 Q₂ ＝ 74 分、第 3 四分位數 Q₃ ＝ 86 分、最大值 98 分。則此班成績的「四分位距（IQR）」與「全距」分別為何？",
        options: [
          { label: "A", text: "24 分、45 分" },
          { label: "B", text: "24 分、53 分" },
          { label: "C", text: "12 分、53 分" },
          { label: "D", text: "53 分、24 分" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "四分位距 IQR ＝ Q₃ − Q₁ ＝ 86 − 62 ＝ 24 分（即中間 50% 資料的寬度）。",
            "全距 ＝ 最大值 − 最小值 ＝ 98 − 45 ＝ 53 分。"
          ],
          conceptBasis: "盒狀圖五數值中，IQR ＝ Q₃ − Q₁ 不易受極端值影響；全距 ＝ Max − Min 反映整體跨度。",
          formula: "IQR ＝ 86 − 62 ＝ 24 ； 全距 ＝ 98 − 45 ＝ 53",
          optionAnalysis: {
            A: "將全距誤填為最小值 45 分。",
            B: "正確！四分位距為 24 分、全距為 53 分。",
            C: "誤用 Q₃ − Q₂ ＝ 12 當作四分位距。",
            D: "四分位距與全距的先後順序寫反了。"
          }
        }
      },
      {
        id: "jh9-2-u2-s2",
        unitId: "jh9-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "機率基礎・餘事件機率",
        stem: "一個不透明袋子內裝有大小與觸感完全相同的 4 顆紅球、5 顆藍球與 3 顆黃球。從袋中隨機抽出一球，抽中「非紅球」的機率為何？",
        options: [
          { label: "A", text: "2/3" },
          { label: "B", text: "1/3" },
          { label: "C", text: "5/12" },
          { label: "D", text: "3/4" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "袋中總球數 ＝ 4 ＋ 5 ＋ 3 ＝ 12 顆。",
            "「非紅球」包含藍球與黃球，共 5 ＋ 3 ＝ 8 顆。",
            "所求機率 ＝ 8 / 12 ＝ 2/3（亦可用 1 − 4/12 ＝ 2/3 計算）。"
          ],
          conceptBasis: "古典機率 ＝ 符合事件數 ÷ 總樣本數；餘事件公式 P(非 A) ＝ 1 − P(A)。",
          formula: "P(非紅) ＝ (5 ＋ 3) / (4 ＋ 5 ＋ 3) ＝ 8/12 ＝ 2/3",
          optionAnalysis: {
            A: "正確！8/12 約分後為 2/3。",
            B: "1/3 為抽中「紅球」的機率，未注意題目問的是「非紅球」。",
            C: "5/12 僅計算抽中藍球的機率，漏計黃球。",
            D: "分子或分母加總錯誤。"
          }
        }
      },
      {
        id: "jh9-2-u2-s3",
        unitId: "jh9-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "機率推理・雙骰子點數和",
        stem: "同時擲出兩顆公正的六面骰子（點數 1～6），請問兩顆骰子點數和「大於 9」的機率為何？",
        options: [
          { label: "A", text: "1/9" },
          { label: "B", text: "5/18" },
          { label: "C", text: "1/6" },
          { label: "D", text: "1/12" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "兩顆骰子共有 6 × 6 ＝ 36 種等機率結果。",
            "點數和大於 9（即 10、11、12）的組合：和為 10 有 (4,6),(5,5),(6,4) 共 3 種；和為 11 有 (5,6),(6,5) 共 2 種；和為 12 有 (6,6) 共 1 種，合計 6 種。",
            "所求機率 ＝ 6 / 36 ＝ 1/6。"
          ],
          conceptBasis: "雙骰子樣本空間共 36 種有序數對，須區分「大於 9（嚴格）」與「大於等於 9」。",
          formula: "P(和 ＞ 9) ＝ (3 ＋ 2 ＋ 1) / 36 ＝ 6/36 ＝ 1/6",
          optionAnalysis: {
            A: "漏算對稱交換組（如將 (4,6) 與 (6,4) 誤算成 1 種），得 4/36 ＝ 1/9。",
            B: "誤將「點數和等於 9」的 4 種納入，算成 10/36 ＝ 5/18。",
            C: "正確！6/36 ＝ 1/6。",
            D: "僅列出 3 種組合（3/36 ＝ 1/12）。"
          }
        }
      },
      {
        id: "jh9-2-u2-s4",
        unitId: "jh9-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "統計素養・極端值與集中量數",
        stem: "某社團原本有 7 位社員，年齡分別為 14、15、15、16、17、18、19 歲。後來新加入一位 54 歲的指導老師成為 8 人團體，關於加入前後的統計量變化，下列敘述何者正確？",
        options: [
          { label: "A", text: "平均數與中位數皆大幅上升超過 4 歲" },
          { label: "B", text: "中位數維持 16 歲不變，平均數變為 21 歲" },
          { label: "C", text: "平均數不受極端值影響，中位數受極端值影響較大" },
          { label: "D", text: "平均數上升為 21 歲，中位數僅微幅上升為 16.5 歲" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "原本 7 人總和 ＝ 14＋15＋15＋16＋17＋18＋19 ＝ 114，原平均 ＝ 114 ÷ 7 ≈ 16.29 歲，原中位數（第 4 位）＝ 16 歲。",
            "加入 54 歲後 8 人總和 ＝ 114 ＋ 54 ＝ 168，新平均 ＝ 168 ÷ 8 ＝ 21 歲（大幅上升約 4.71 歲）。",
            "新中位數為第 4 位與第 5 位的平均 ＝ (16 ＋ 17) ÷ 2 ＝ 16.5 歲（僅微幅上升 0.5 歲）。"
          ],
          conceptBasis: "算術平均數容易受離群極端值拉動；中位數只取決於排序中間位置，對極端值具高度穩健性。",
          formula: "新平均 ＝ 168/8 ＝ 21 ； 新中位數 ＝ (16 ＋ 17)/2 ＝ 16.5",
          optionAnalysis: {
            A: "中位數僅從 16 變為 16.5，並未大幅上升。",
            B: "8 筆資料為偶數筆，中位數應為第 4、5 位平均 16.5 歲，非 16 歲。",
            C: "觀念完全顛倒：平均數易受極端值影響，中位數較不受影響。",
            D: "正確！平均數變 21 歲，中位數僅微幅變為 16.5 歲。"
          }
        }
      },
      {
        id: "jh9-2-u2-s5",
        unitId: "jh9-2-u2",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "會考精熟・取後不放回機率",
        stem: "不透明袋中裝有 3 顆白球與 2 顆黑球，小晴從袋中連續隨機抽出 2 顆球（每次抽出後不放回），則「恰抽中 1 白 1 黑」的機率為何？",
        options: [
          { label: "A", text: "3/10" },
          { label: "B", text: "3/5" },
          { label: "C", text: "12/25" },
          { label: "D", text: "2/5" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "依樹狀圖分兩種順序：(1) 先白後黑：機率 ＝ (3/5) × (2/4) ＝ 6/20；(2) 先黑後白：機率 ＝ (2/5) × (3/4) ＝ 6/20。",
            "兩種互斥情形相加：P(1 白 1 黑) ＝ 6/20 ＋ 6/20 ＝ 12/20 ＝ 3/5。"
          ],
          conceptBasis: "取後不放回會使第二次分母減 1，且「一白一黑」須同時計入「先白後黑」與「先黑後白」兩條路徑。",
          formula: "P ＝ (3/5)(2/4) ＋ (2/5)(3/4) ＝ 12/20 ＝ 3/5",
          optionAnalysis: {
            A: "只算了「先白後黑」單一路徑（6/20 ＝ 3/10），漏計「先黑後白」。",
            B: "正確！12/20 ＝ 3/5。",
            C: "誤算成「取後放回」的機率：2 × (3/5) × (2/5) ＝ 12/25。",
            D: "將兩球同色（白白 6/20 ＋ 黑黑 2/20 ＝ 8/20 ＝ 2/5）與異色混淆。"
          }
        }
      },
      {
        id: "jh9-2-u2-s6",
        unitId: "jh9-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 數學期望值決策",
        stem: "[超綱延伸] 園遊會摸彩箱共有 10 支籤，其中 1 支獎金 200 元、3 支獎金 50 元、其餘 6 支為銘謝惠顧（0 元）。若每次抽籤須付費 40 元，則抽一次的「獎金期望值」與是否划算的判斷為何？",
        options: [
          { label: "A", text: "獎金期望值為 35 元，低於抽籤費 40 元，長期而言對參加者不划算" },
          { label: "B", text: "獎金期望值為 45 元，高於抽籤費 40 元，長期而言對參加者划算" },
          { label: "C", text: "獎金期望值為 50 元，因最高獎金 200 元遠高於 40 元故一定划算" },
          { label: "D", text: "獎金期望值為 25 元，平均每次虧損 15 元" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "獎金期望值 E ＝ Σ(各獎金 × 對應機率) ＝ 200 × (1/10) ＋ 50 × (3/10) ＋ 0 × (6/10)。",
            "計算得 E ＝ 20 ＋ 15 ＋ 0 ＝ 35 元。",
            "因期望值 35 元小於成本 40 元（平均每抽淨虧 5 元），故長期而言對參加者不划算。"
          ],
          conceptBasis: "期望值代表長期重複試驗的理論平均收益，是高中機率與決策分析的核心工具。",
          formula: "E ＝ 200(0.1) ＋ 50(0.3) ＋ 0(0.6) ＝ 35 ＜ 40",
          optionAnalysis: {
            A: "正確！期望值 35 元 ＜ 費用 40 元，不划算。",
            B: "加權計算出錯（如將 50 × 0.3 誤算為 25）。",
            C: "誤以單一高獎金或中位獎金判斷是否划算。",
            D: "漏算其中兩支 50 元籤，僅算 20 ＋ 5 ＝ 25 元。"
          }
        }
      }
    ],

    "jh9-2-u3": [
      {
        id: "jh9-2-u3-s1",
        unitId: "jh9-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "立體基礎・圓柱表面積",
        stem: "一個直立圓柱形飲料罐的底面半徑為 4 公分、高度為 10 公分，則此飲料罐的總表面積為多少平方公分？（以 π 表示）",
        options: [
          { label: "A", text: "112π 平方公分" },
          { label: "B", text: "96π 平方公分" },
          { label: "C", text: "160π 平方公分" },
          { label: "D", text: "80π 平方公分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "上下兩個圓形底面面積 ＝ 2 × (π × 4²) ＝ 32π 平方公分。",
            "側面展開為長方形，長為底圓周長 2π × 4 ＝ 8π，寬為柱高 10，故側面積 ＝ 8π × 10 ＝ 80π 平方公分。",
            "總表面積 ＝ 32π ＋ 80π ＝ 112π 平方公分。"
          ],
          conceptBasis: "圓柱總表面積 ＝ 2 × 底面積 ＋ 側面積 ＝ 2πr² ＋ 2πrh。",
          formula: "S ＝ 2π(4²) ＋ 2π(4)(10) ＝ 32π ＋ 80π ＝ 112π",
          optionAnalysis: {
            A: "正確！32π ＋ 80π ＝ 112π 平方公分。",
            B: "只加了一個底面積（16π ＋ 80π ＝ 96π），漏算上蓋或底部。",
            C: "160π 是此圓柱的「體積」（π × 4² × 10），與表面積混淆。",
            D: "80π 僅為側面積，忘記加上上下兩底面。"
          }
        }
      },
      {
        id: "jh9-2-u3-s2",
        unitId: "jh9-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "立體基礎・圓錐展開扇形角",
        stem: "一個直圓錐形派對帽的底面半徑為 3 公分，側面母線長（斜高）為 12 公分。若將其側面剪開攤平為一個扇形，則此扇形的圓心角為幾度？",
        options: [
          { label: "A", text: "60°" },
          { label: "B", text: "120°" },
          { label: "C", text: "90°" },
          { label: "D", text: "180°" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "圓錐側面展開後的扇形半徑即為母線長 R ＝ 12 公分，其弧長等於底面圓周長 2πr ＝ 6π。",
            "由弧長比等於圓心角比：θ / 360° ＝ r / R ＝ 3 / 12 ＝ 1/4。",
            "解得圓心角 θ ＝ 360° × (1/4) ＝ 90°。"
          ],
          conceptBasis: "圓錐展開扇形圓心角速算公式：θ ＝ 360° × (底半徑 r / 母線長 R)。",
          formula: "θ ＝ 360° × (3 / 12) ＝ 90°",
          optionAnalysis: {
            A: "比例算錯成 1/6。",
            B: "比例算錯成 1/3。",
            C: "正確！360° × (3/12) ＝ 90°。",
            D: "誤將底面直徑 6 代入公式 360° × (6/12) ＝ 180°。"
          }
        }
      },
      {
        id: "jh9-2-u3-s3",
        unitId: "jh9-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "立體推理・圓錐全面積",
        stem: "已知一個實心直圓錐的底面半徑為 5 公分，垂直高度為 12 公分，則此圓錐的全面積（底面積 ＋ 側面積）為多少平方公分？（以 π 表示）",
        options: [
          { label: "A", text: "85π 平方公分" },
          { label: "B", text: "90π 平方公分" },
          { label: "C", text: "65π 平方公分" },
          { label: "D", text: "100π 平方公分" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "先以畢氏定理求側面母線長（斜高）l ＝ √(5² ＋ 12²) ＝ √169 ＝ 13 公分。",
            "底面積 ＝ πr² ＝ 25π；側面積 ＝ πrl ＝ π × 5 × 13 ＝ 65π。",
            "全面積 ＝ 25π ＋ 65π ＝ 90π 平方公分。"
          ],
          conceptBasis: "圓錐側面積公式為 πrl，必須使用「斜高（母線長 l）」，不可誤代垂直高度 h。",
          formula: "l ＝ √(5² ＋ 12²) ＝ 13 ； S ＝ π(5²) ＋ π(5)(13) ＝ 90π",
          optionAnalysis: {
            A: "誤將垂直高 12 直接代入 πrh，算成 25π ＋ 60π ＝ 85π。",
            B: "正確！25π ＋ 65π ＝ 90π 平方公分。",
            C: "僅求出側面積 65π，忘記加上底面積 25π。",
            D: "100π 為此圓錐的「體積」（⅓ × 25π × 12），與表面積混淆。"
          }
        }
      },
      {
        id: "jh9-2-u3-s4",
        unitId: "jh9-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考經典・長方體展開最短路徑",
        stem: "一個密閉長方體紙盒的長、寬、高分別為 6 公分、4 公分、8 公分。一隻螞蟻從底面頂點 A 出發，必須沿著紙盒「外表面」爬行至最遠的對角頂點 G，則螞蟻爬行的最短距離為多少公分？",
        options: [
          { label: "A", text: "18 公分" },
          { label: "B", text: "√180 公分" },
          { label: "C", text: "√212 公分" },
          { label: "D", text: "√164 公分" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "將相鄰兩面攤平為長方形，共有三種展開路徑：",
            "路徑一：√((6＋4)² ＋ 8²) ＝ √(100 ＋ 64) ＝ √164；路徑二：√((4＋8)² ＋ 6²) ＝ √180；路徑三：√((6＋8)² ＋ 4²) ＝ √212。",
            "比較三者得最短表面路徑為 √164 公分（口訣：較短兩邊相加平方 ＋ 最長邊平方）。"
          ],
          conceptBasis: "空間表面最短路徑必將經過的平面「展開成二維平面」後連直線，再以畢氏定理比較三種展開法。",
          formula: "dmin ＝ √((4 ＋ 6)² ＋ 8²) ＝ √164",
          optionAnalysis: {
            A: "18 公分為沿三條稜線爬行（6 ＋ 4 ＋ 8）的距離，非斜線最短路徑。",
            B: "√180 為次短展開路徑 √((4＋8)² ＋ 6²)。",
            C: "√212 為三種展開路徑中最長的一種。",
            D: "正確！將最短兩邊 4 與 6 相加，得 √(10² ＋ 8²) ＝ √164 公分。"
          }
        }
      },
      {
        id: "jh9-2-u3-s5",
        unitId: "jh9-2-u3",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "會考非選建模・相似圓錐體積比",
        stem: "一個倒立圓錐形高腳杯（頂點朝下），杯口半徑為 6 公分、杯身深度為 12 公分。若倒入果汁至杯深的一半（即液面高度為 6 公分），則杯內果汁的體積占滿杯容積的幾分之幾？",
        options: [
          { label: "A", text: "1/2" },
          { label: "B", text: "1/4" },
          { label: "C", text: "1/8" },
          { label: "D", text: "1/6" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "果汁形成的小圓錐與整杯大圓錐為相似立體圖形，高度比 ＝ 6：12 ＝ 1：2。",
            "由平行截比例知液面半徑亦為滿杯半徑的 1/2（即 3 公分）。",
            "相似立體的體積比等於對應長度的立方比 ＝ 1³：2³ ＝ 1：8（驗算：⅓π·3²·6 ÷ ⅓π·6²·12 ＝ 18π/144π ＝ 1/8）。"
          ],
          conceptBasis: "相似立體圖形：長度比 k ⇒ 表面積比 k² ⇒ 體積比 k³。",
          formula: "V小 / V大 ＝ (h小 / h大)³ ＝ (1/2)³ ＝ 1/8",
          optionAnalysis: {
            A: "誤以為倒到一半高度體積就是一半（僅適用於上下等寬的柱體，非錐體）。",
            B: "誤用相似面積比 (1/2)² ＝ 1/4 代替體積比。",
            C: "正確！相似圓錐體積比為 (1/2)³ ＝ 1/8。",
            D: "誤將圓錐體積係數 1/3 與高度比 1/2 直接相乘。"
          }
        }
      },
      {
        id: "jh9-2-u3-s6",
        unitId: "jh9-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 空間體對角線距離",
        stem: "[超綱延伸] 一個長方體展廳的長、寬、高分別為 6 公尺、2 公尺、3 公尺。若從天花板一角直線拉出一條雷射光束穿過空間直達地板最遠的對角頂點（體對角線），則此光束的長度為多少公尺？",
        options: [
          { label: "A", text: "7 公尺" },
          { label: "B", text: "11 公尺" },
          { label: "C", text: "√40 公尺" },
          { label: "D", text: "9 公尺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "先求底面對角線長的平方：6² ＋ 2² ＝ 36 ＋ 4 ＝ 40。",
            "底面對角線與垂直高 3 公尺互相垂直，再由畢氏定理求空間體對角線：√(40 ＋ 3²) ＝ √49 ＝ 7 公尺。"
          ],
          conceptBasis: "空間兩點距離公式（三次元畢氏定理）：d ＝ √(a² ＋ b² ＋ c²)，銜接高中空間向量長度。",
          formula: "d ＝ √(6² ＋ 2² ＋ 3²) ＝ √(36 ＋ 4 ＋ 9) ＝ √49 ＝ 7",
          optionAnalysis: {
            A: "正確！√(36 ＋ 4 ＋ 9) ＝ √49 ＝ 7 公尺。",
            B: "誤將長、寬、高直接相加（6 ＋ 2 ＋ 3 ＝ 11）。",
            C: "√40 僅為底面的面對角線長，忘記再與高度 3 作畢氏定理。",
            D: "開平方或平方和計算錯誤。"
          }
        }
      }
    ]
  };

  /* ==================== 18 組確定性參數化產生器（含 6 組動態讀圖題） ==================== */
  var generators = [
    /* ---------- Unit 1: jh9-1-u1 (3 組) ---------- */
    {
      id: "jh9-g1-u1-para",
      templateId: "jh9-g1-u1-para",
      unitId: "jh9-1-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var k = 2 + (v % 4);
        var ad = 2 + (v % 3);
        var db = 1 + ((v * 2) % 3);
        var ab = ad + db;
        var de = ad * k;
        var bc = ab * k;
        var w1 = db * k;
        var w2 = de + db;
        var w3 = bc + k;
        if (w2 === bc || w2 === w1) w2 = bc - 1;
        if (w3 === bc || w3 === w1 || w3 === w2) w3 = bc + 2 * k;
        var pack = buildOptions(
          { text: bc + " 公分", analysis: "正確！AB ＝ " + ad + " ＋ " + db + " ＝ " + ab + "，由 AD：AB ＝ DE：BC 得 " + ad + "：" + ab + " ＝ " + de + "：BC ⇒ BC ＝ " + bc + " 公分。" },
          [
            { text: w1 + " 公分", analysis: "誤用下段 DB 直接乘倍率，忘記底邊比須用全長 AB。" },
            { text: w2 + " 公分", analysis: "誤將線段差直接相加，未依比例關係計算。" },
            { text: w3 + " 公分", analysis: "比例放大倍率計算偏差。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u1-para-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・平行截比例",
          stem: "在 △ABC 中，點 D、E 分別在 AB、AC 上且 DE ∥ BC。若 AD ＝ " + ad + " 公分、DB ＝ " + db + " 公分、DE ＝ " + de + " 公分，則底邊 BC 的長度為多少公分？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "先求全長 AB ＝ AD ＋ DB ＝ " + ad + " ＋ " + db + " ＝ " + ab + " 公分。",
              "因 DE ∥ BC，故 △ADE ～ △ABC，對應底邊比採「上比全」：" + ad + "：" + ab + " ＝ " + de + "：BC。",
              "解得 BC ＝ " + de + " × " + ab + " ÷ " + ad + " ＝ " + bc + " 公分。"
            ],
            conceptBasis: "A 字型平行截比例求底邊長須用「上比全（AD：AB ＝ DE：BC）」。",
            formula: ad + " / " + ab + " ＝ " + de + " / BC ⇒ BC ＝ " + bc,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u1-area",
      templateId: "jh9-g1-u1-area",
      unitId: "jh9-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var pairs = [
          [2, 3],
          [2, 5],
          [3, 4],
          [3, 5],
          [4, 5],
          [3, 7]
        ];
        var p = pairs[v % pairs.length];
        var m = p[0];
        var n = p[1];
        var unitA = 2 + (v % 5);
        var area1 = unitA * m * m;
        var area2 = unitA * n * n;
        var w1 = unitA * m * n;
        var w2 = area2 + unitA * m;
        var w3 = Math.max(1, area2 - unitA * n);
        if (w3 === w1) w3 = area2 + unitA * n;
        var pack = buildOptions(
          { text: area2 + " 平方公分", analysis: "正確！面積比 ＝ 邊長平方比 ＝ " + (m * m) + "：" + (n * n) + "，故 △DEF ＝ " + area1 + " × (" + (n * n) + "/" + (m * m) + ") ＝ " + area2 + " 平方公分。" },
          [
            { text: w1 + " 平方公分", analysis: "誤用「對應邊長比 " + m + "：" + n + "」代替面積平方比。" },
            { text: w2 + " 平方公分", analysis: "平方比例放大計算失誤。" },
            { text: w3 + " 平方公分", analysis: "比例換算偏差。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u1-area-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・相似面積平方比",
          stem: "已知 △ABC ～ △DEF，且對應邊 AB：DE ＝ " + m + "：" + n + "。若 △ABC 的面積為 " + area1 + " 平方公分，則 △DEF 的面積為多少平方公分？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "相似三角形的面積比等於對應邊長的平方比：△ABC：△DEF ＝ " + m + "²：" + n + "² ＝ " + (m * m) + "：" + (n * n) + "。",
              "代入 △ABC ＝ " + area1 + "，得 △DEF ＝ " + area1 + " × " + (n * n) + " ÷ " + (m * m) + " ＝ " + area2 + " 平方公分。"
            ],
            conceptBasis: "若兩相似形對應邊長比為 m：n，則周長比為 m：n、面積比為 m²：n²。",
            formula: "△DEF ＝ " + area1 + " × (" + n + "/" + m + ")² ＝ " + area2,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u1-chart",
      templateId: "jh9-g1-u1-chart",
      unitId: "jh9-1-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var hA = 4 + (v % 3) * 2;
        var ratioNums = [3, 5, 7, 5, 3];
        var rNum = ratioNums[v % ratioNums.length];
        var hC = (hA * rNum) / 2;
        var hB = hA + 3;
        var hD = hC - 2;
        var scale = 5 + (v % 4);
        var realA = hA * scale;
        var realC = hC * scale;
        var w1 = realC + scale;
        var w2 = Math.max(1, realC - scale);
        var w3 = Math.round((realA * hA) / hC);
        if (w3 === realC || w3 === w1 || w3 === w2) w3 = realC + 2 * scale;
        var svg = renderBarChart({
          title: "四座相似設計塔樓之縮尺模型高度圖（單位：公分）",
          yLabel: "模型高度 (cm)",
          bars: [
            { label: "甲塔", value: hA, color: "#2563eb" },
            { label: "乙塔", value: hB, color: "#0d9488" },
            { label: "丙塔", value: hC, color: "#d97706" },
            { label: "丁塔", value: hD, color: "#7c3aed" }
          ]
        });
        var pack = buildOptions(
          { text: realC + " 公尺", analysis: "正確！讀圖得甲模型高 " + hA + " cm、丙模型高 " + hC + " cm；比例尺 1 cm 對應 " + scale + " m，故丙實際高度 ＝ " + hC + " × " + scale + " ＝ " + realC + " 公尺。" },
          [
            { text: w1 + " 公尺", analysis: "模型高度讀值多計 1 公分或比例換算錯誤。" },
            { text: w2 + " 公尺", analysis: "模型高度讀值少計 1 公分或乘法誤差。" },
            { text: w3 + " 公尺", analysis: "將甲與丙的高度比例寫反了。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u1-chart-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・比例尺與相似高度",
          stem: "如圖為建築展四座縮尺塔樓模型的高度柱狀圖，四座模型皆以「完全相同的比例尺」製作。若已知甲塔的實際高度為 " + realA + " 公尺，請由圖中讀取模型數據並求出「丙塔」的實際高度為多少公尺？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取：甲塔模型高 " + hA + " 公分、丙塔模型高 " + hC + " 公分。",
              "因同比例尺模型與實物相似，每 1 公分模型對應實際高度 ＝ " + realA + " ÷ " + hA + " ＝ " + scale + " 公尺。",
              "故丙塔實際高度 ＝ " + hC + " × " + scale + " ＝ " + realC + " 公尺。"
            ],
            conceptBasis: "同比例尺的縮放模型滿足「實物高度與模型高度成正比」。",
            formula: "丙塔實際高度 ＝ " + realA + " × (" + hC + " / " + hA + ") ＝ " + realC,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2: jh9-1-u2 (3 組) ---------- */
    {
      id: "jh9-g1-u2-chord",
      templateId: "jh9-g1-u2-chord",
      unitId: "jh9-1-u2",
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
        var mult = 1 + (Math.floor(v / 4) % 3);
        var d = t[0] * mult;
        var half = t[1] * mult;
        var r = t[2] * mult;
        var chord = 2 * half;
        var pack = buildOptions(
          { text: chord + " 公分", analysis: "正確！半弦長 ＝ √(" + r + "² − " + d + "²) ＝ " + half + " 公分，全弦 AB ＝ 2 × " + half + " ＝ " + chord + " 公分。" },
          [
            { text: half + " 公分", analysis: "僅算出半弦長 " + half + " 公分，忘記乘以 2。" },
            { text: 2 * r + " 公分", analysis: "此為圓的直徑長（2r），弦心距大於 0 時弦長必小於直徑。" },
            { text: 2 * d + " 公分", analysis: "誤將弦心距直接乘以 2 當作弦長。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u2-chord-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・弦心距與弦長",
          stem: "已知圓 O 的半徑為 " + r + " 公分，圓內一弦 AB 的弦心距（圓心到弦的垂直距離）為 " + d + " 公分，則弦 AB 的長度為多少公分？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "弦心距垂直平分弦 AB，由畢氏定理求半弦長 ＝ √(" + r + "² − " + d + "²) ＝ √(" + (r * r - d * d) + ") ＝ " + half + " 公分。",
              "全弦長 AB ＝ 2 × " + half + " ＝ " + chord + " 公分。"
            ],
            conceptBasis: "(半弦長)² ＋ (弦心距)² ＝ 半徑²，算出半弦長後務必乘以 2。",
            formula: "AB ＝ 2√(" + r + "² − " + d + "²) ＝ " + chord,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u2-angle",
      templateId: "jh9-g1-u2-angle",
      unitId: "jh9-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var arcSmall = 32 + (v % 6) * 6;
        var arcBig = 114 + ((v * 3) % 7) * 8;
        var ans = (arcBig - arcSmall) / 2;
        var w1 = arcBig - arcSmall;
        var w2 = (arcBig + arcSmall) / 2;
        if (w2 === w1 || w2 === ans) w2 = ans + 12;
        var w3 = arcBig / 2;
        if (w3 === w1 || w3 === w2 || w3 === ans) w3 = ans + 18;
        var pack = buildOptions(
          { text: ans + "°", analysis: "正確！圓外角 ＝ (大弧 − 小弧) ÷ 2 ＝ (" + arcBig + "° − " + arcSmall + "°) ÷ 2 ＝ " + ans + "°。" },
          [
            { text: w1 + "°", analysis: "僅將兩弧相減，忘記除以 2。" },
            { text: w2 + "°", analysis: "誤套用「圓內角」公式（兩弧相加除以 2）。" },
            { text: w3 + "°", analysis: "未扣除較近的小弧或角度計算失誤。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u2-angle-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・圓外角計算",
          stem: "自圓外一點 P 作兩條割線，所截得較遠的大弧度數為 " + arcBig + "°，較近的小弧度數為 " + arcSmall + "°，則圓外角 ∠P 的度數為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "圓外角等於所截兩弧度數差的一半：∠P ＝ ½ × (大弧 − 小弧)。",
              "代入計算：∠P ＝ (" + arcBig + "° − " + arcSmall + "°) ÷ 2 ＝ " + (arcBig - arcSmall) + "° ÷ 2 ＝ " + ans + "°。"
            ],
            conceptBasis: "圓外角公式為兩弧差的一半，圓內角公式才是兩弧和的一半。",
            formula: "∠P ＝ (" + arcBig + "° − " + arcSmall + "°) / 2 ＝ " + ans + "°",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u2-chart",
      templateId: "jh9-g1-u2-chart",
      unitId: "jh9-1-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var arcAB = 68 + (v % 5) * 6;
        var arcBC = 78 + ((v * 2) % 5) * 4;
        var arcCD = 96 + ((v * 3) % 5) * 6;
        var arcDA = 360 - arcAB - arcBC - arcCD;
        if (arcCD + arcDA === 180) {
          arcCD += 4;
          arcAB -= 4;
        }
        var ans = (arcCD + arcDA) / 2;
        var w1 = (arcAB + arcBC) / 2;
        var w2 = arcCD + arcDA;
        var w3 = (arcBC + arcCD) / 2;
        if (w3 === ans || w3 === w1) w3 = ans + 8;
        var svg = renderBarChart({
          title: "圓內接四邊形 ABCD 四段劣弧度數柱狀圖（單位：度）",
          yLabel: "弧度數 (°)",
          bars: [
            { label: "弧AB", value: arcAB, color: "#2563eb" },
            { label: "弧BC", value: arcBC, color: "#0d9488" },
            { label: "弧CD", value: arcCD, color: "#d97706" },
            { label: "弧DA", value: arcDA, color: "#7c3aed" }
          ]
        });
        var pack = buildOptions(
          { text: ans + "°", analysis: "正確！∠ABC 所對的弧為弧 CD ＋ 弧 DA ＝ " + arcCD + "° ＋ " + arcDA + "° ＝ " + (arcCD + arcDA) + "°，故 ∠ABC ＝ " + (arcCD + arcDA) + "° ÷ 2 ＝ " + ans + "°。" },
          [
            { text: w1 + "°", analysis: "此為對角 ∠ADC（所對弧為弧 AB ＋ 弧 BC）的度數。" },
            { text: w2 + "°", analysis: "算出對弧總度數後忘記除以 2。" },
            { text: w3 + "°", analysis: "看錯 ∠ABC 所對的兩段弧。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u2-chart-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・圓內接四邊形圓周角",
          stem: "圓上依序有 A、B、C、D 四點構成圓內接四邊形 ABCD，如圖為四段相鄰劣弧（弧 AB、弧 BC、弧 CD、弧 DA）的度數柱狀圖。請讀圖求出圓周角 ∠ABC 的度數為何？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "圓周角 ∠ABC 的頂點在 B，其兩邊 BA、BC 所夾對弧為弧 CDA（＝ 弧 CD ＋ 弧 DA）。",
              "由圖讀取：弧 CD ＝ " + arcCD + "°、弧 DA ＝ " + arcDA + "°，相加得 " + (arcCD + arcDA) + "°。",
              "故 ∠ABC ＝ " + (arcCD + arcDA) + "° ÷ 2 ＝ " + ans + "°。"
            ],
            conceptBasis: "辨識圓周角所夾對弧（不含頂點本身之兩弧和），再除以 2 即得圓周角。",
            formula: "∠ABC ＝ (弧 CD ＋ 弧 DA) / 2 ＝ (" + arcCD + "° ＋ " + arcDA + "°) / 2 ＝ " + ans + "°",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3: jh9-1-u3 (3 組) ---------- */
    {
      id: "jh9-g1-u3-incenter",
      templateId: "jh9-g1-u3-incenter",
      unitId: "jh9-1-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var angList = [44, 48, 52, 56, 64, 68, 72, 76, 80, 84];
        var angA = angList[v % angList.length];
        var ans = 90 + angA / 2;
        var w1 = 2 * angA;
        var w2 = 180 - angA;
        var w3 = 90 + angA;
        var pack = buildOptions(
          { text: ans + "°", analysis: "正確！內心張角公式 ∠BIC ＝ 90° ＋ ½∠A ＝ 90° ＋ " + (angA / 2) + "° ＝ " + ans + "°。" },
          [
            { text: w1 + "°", analysis: "誤套銳角三角形「外心」公式 2∠A。" },
            { text: w2 + "°", analysis: "誤以為 ∠A 與 ∠BIC 互補（180° − ∠A）。" },
            { text: w3 + "°", analysis: "套用內心公式時忘記將 ∠A 除以 2。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u3-incenter-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・內心張角公式",
          stem: "在 △ABC 中，點 I 為其內心。若已知 ∠A ＝ " + angA + "°，則 ∠BIC 的度數為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "內心為三角平分線交點，故 ∠BIC ＝ 90° ＋ ½∠A。",
              "代入 ∠A ＝ " + angA + "°：∠BIC ＝ 90° ＋ " + (angA / 2) + "° ＝ " + ans + "°。"
            ],
            conceptBasis: "內心張角恆為鈍角：∠BIC ＝ 90° ＋ ½∠A。",
            formula: "∠BIC ＝ 90° ＋ (" + angA + "° / 2) ＝ " + ans + "°",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u3-centroid",
      templateId: "jh9-g1-u3-centroid",
      unitId: "jh9-1-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var sets = [
          [18, 24, 30],
          [27, 36, 45],
          [36, 48, 60],
          [15, 36, 39],
          [30, 72, 78]
        ];
        var s = sets[v % sets.length];
        var a = s[0];
        var b = s[1];
        var c = s[2];
        var mid = c / 2;
        var bg = c / 3;
        var gm = c / 6;
        var rIn = (a + b - c) / 2;
        var pack = buildOptions(
          { text: fmtNum(bg) + " 公分", analysis: "正確！斜邊長 " + c + " ⇒ 斜邊中線 BM ＝ " + fmtNum(mid) + "，重心分中線為 2：1，故 BG ＝ " + fmtNum(mid) + " × (2/3) ＝ " + fmtNum(bg) + " 公分。" },
          [
            { text: fmtNum(mid) + " 公分", analysis: "此為斜邊中線全長 BM（亦即外接圓半徑），忘記乘以 2/3。" },
            { text: fmtNum(gm) + " 公分", analysis: "此為重心到斜邊中點（外心）的距離 GM（占中線 1/3），題目求的是 BG（占 2/3）。" },
            { text: fmtNum(rIn) + " 公分", analysis: "此為內切圓半徑 r，與重心距離混淆。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u3-centroid-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・直角三角形重心距離",
          stem: "在直角三角形 ABC 中，∠B ＝ 90°，兩股長分別為 AB ＝ " + a + " 公分、BC ＝ " + b + " 公分。若點 G 為 △ABC 的重心，則直角頂點 B 到重心 G 的距離 BG 為多少公分？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "先由畢氏定理求斜邊 AC ＝ √(" + a + "² ＋ " + b + "²) ＝ " + c + " 公分。",
              "直角三角形斜邊中點即外心，斜邊中線長 BM ＝ AC ÷ 2 ＝ " + fmtNum(mid) + " 公分。",
              "重心將中線分為 BG：GM ＝ 2：1，故 BG ＝ " + fmtNum(mid) + " × (2/3) ＝ " + fmtNum(bg) + " 公分。"
            ],
            conceptBasis: "直角三角形三心串聯：斜邊中線 ＝ c/2，直角頂點到重心 ＝ (2/3)(c/2) ＝ c/3。",
            formula: "AC ＝ " + c + " ⇒ BM ＝ " + fmtNum(mid) + " ⇒ BG ＝ (2/3)BM ＝ " + fmtNum(bg),
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u3-chart",
      templateId: "jh9-g1-u3-chart",
      unitId: "jh9-1-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var sets = [
          [6, 8, 10],
          [10, 24, 26],
          [12, 16, 20],
          [16, 30, 34],
          [18, 24, 30],
          [14, 48, 50]
        ];
        var s = sets[v % sets.length];
        var a = s[0];
        var b = s[1];
        var c = s[2];
        var R = c / 2;
        var r = (a + b - c) / 2;
        var diff = R - r;
        var svg = renderBarChart({
          title: "直角三角形木框 △ABC 三邊長度柱狀圖（單位：公分）",
          yLabel: "邊長 (cm)",
          bars: [
            { label: "短股AB", value: a, color: "#2563eb" },
            { label: "長股BC", value: b, color: "#0d9488" },
            { label: "斜邊AC", value: c, color: "#d97706" }
          ]
        });
        var pack = buildOptions(
          { text: diff + " 公分", analysis: "正確！讀圖得三邊為 " + a + "、" + b + "、" + c + "，外接圓半徑 R ＝ " + c + "/2 ＝ " + R + "，內切圓半徑 r ＝ (" + a + "＋" + b + "−" + c + ")/2 ＝ " + r + "，故 R − r ＝ " + diff + " 公分。" },
          [
            { text: (R + r) + " 公分", analysis: "求成外接圓與內切圓半徑之「和（R ＋ r）」，題目問的是差（R − r）。" },
            { text: R + " 公分", analysis: "僅求出外接圓半徑 R，忘記減去內切圓半徑 r。" },
            { text: r + " 公分", analysis: "僅求出內切圓半徑 r。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u3-chart-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・外接圓與內切圓半徑",
          stem: "如圖為一直角三角形木框 △ABC 三邊長度的柱狀圖。請由圖讀取三邊長後，求出此直角三角形的「外接圓半徑 R 與內切圓半徑 r 之差（R − r）」為多少公分？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取三邊長：短股 " + a + " 公分、長股 " + b + " 公分、斜邊 " + c + " 公分。",
              "外接圓半徑 R ＝ 斜邊 ÷ 2 ＝ " + c + " ÷ 2 ＝ " + R + " 公分。",
              "內切圓半徑 r ＝ (兩股和 − 斜邊) ÷ 2 ＝ (" + a + " ＋ " + b + " − " + c + ") ÷ 2 ＝ " + r + " 公分；R − r ＝ " + R + " − " + r + " ＝ " + diff + " 公分。"
            ],
            conceptBasis: "直角三角形雙半徑速算：R ＝ c/2、r ＝ (a＋b−c)/2。",
            formula: "R − r ＝ " + R + " − " + r + " ＝ " + diff,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4: jh9-2-u1 (3 組) ---------- */
    {
      id: "jh9-g1-u4-vertex",
      templateId: "jh9-g1-u4-vertex",
      unitId: "jh9-2-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var h = 2 + (v % 6);
        var k = -3 + ((v * 2) % 9);
        var bAbs = 2 * h;
        var c = h * h + k;
        var w1 = c;
        var w2 = k + bAbs;
        var w3 = -k;
        if (w3 === k || w3 === w1 || w3 === w2) w3 = k - 2;
        if (w2 === k || w2 === w1) w2 = k + 3;
        var cStr = c >= 0 ? "＋ " + c : "− " + Math.abs(c);
        var kStr = k >= 0 ? "＋ " + k : "− " + Math.abs(k);
        var pack = buildOptions(
          { text: fmtNum(k), analysis: "正確！配方得 y ＝ (x − " + h + ")² " + kStr + "，故最小值為 " + fmtNum(k) + "。" },
          [
            { text: fmtNum(w1), analysis: "直接誤將常數項 " + c + " 當作最小值，忘記扣除配出的 " + (h * h) + "。" },
            { text: fmtNum(w2), analysis: "配方加減常數項計算錯誤。" },
            { text: fmtNum(w3), analysis: "最小值正負號或偏移計算失誤。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u4-vertex-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・配方法求極值",
          stem: "利用配方法求二次函數 y ＝ x² − " + bAbs + "x " + cStr + " 的最小值為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "將一次項係數 −" + bAbs + " 除以 2 再平方得 " + (h * h) + "。",
              "配方：y ＝ (x² − " + bAbs + "x ＋ " + (h * h) + ") − " + (h * h) + " " + cStr + " ＝ (x − " + h + ")² " + kStr + "。",
              "因開口向上且 (x − " + h + ")² ≥ 0，故當 x ＝ " + h + " 時有最小值 " + fmtNum(k) + "。"
            ],
            conceptBasis: "y ＝ (x − h)² ＋ k 開口向上時，頂點 y 座標 k 即為最小值。",
            formula: "y ＝ (x − " + h + ")² " + kStr + " ⇒ ymin ＝ " + fmtNum(k),
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u4-fence",
      templateId: "jh9-g1-u4-fence",
      unitId: "jh9-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var halfL = 16 + (v % 6) * 4;
        var L = 2 * halfL;
        var optX = halfL / 2;
        var ans = optX * halfL;
        var w1 = optX * optX;
        var w2 = halfL * halfL;
        var w3 = ans - 2 * optX;
        var pack = buildOptions(
          { text: ans + " 平方公尺", analysis: "正確！面積 A ＝ x(" + L + " − 2x) ＝ −2(x − " + optX + ")² ＋ " + ans + "，最大面積為 " + ans + " 平方公尺。" },
          [
            { text: w1 + " 平方公尺", analysis: "誤以為要圍四邊正方形（" + optX + " × " + optX + "），忘記有一邊靠牆不需圍籬。" },
            { text: w2 + " 平方公尺", analysis: "誤算為 " + halfL + " × " + halfL + "，已超出圍籬總長。" },
            { text: w3 + " 平方公尺", analysis: "配方常數項運算偏差。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u4-fence-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・靠牆圍籬極值",
          stem: "農夫利用一面足夠長的筆直圍牆作為長方形花圃的一邊，另用總長 " + L + " 公尺的鐵絲網圍出其餘三邊。請問此長方形花圃的最大面積為多少平方公尺？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "設垂直牆壁的兩側各長 x 公尺，則平行牆壁的對邊為 (" + L + " − 2x) 公尺。",
              "面積 A ＝ x(" + L + " − 2x) ＝ −2x² ＋ " + L + "x ＝ −2(x − " + optX + ")² ＋ " + ans + "。",
              "當 x ＝ " + optX + " 公尺（對邊 " + halfL + " 公尺）時，得最大面積 " + ans + " 平方公尺。"
            ],
            conceptBasis: "靠牆三邊圍籬問題，以二次函數配方求頂點最大值。",
            formula: "A ＝ −2(x − " + optX + ")² ＋ " + ans + " ⇒ 最大面積 ＝ " + ans,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u4-chart",
      templateId: "jh9-g1-u4-chart",
      unitId: "jh9-2-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var h = 2 + (v % 3);
        var a = 2 + (v % 2) * 3;
        var yPeak = a * h * h;
        var pts = [];
        for (var t = 0; t <= 2 * h; t++) {
          pts.push([t, -a * (t - h) * (t - h) + yPeak]);
        }
        var svg = renderLineChart({
          title: "水火箭飛行高度 y 與經過時間 t 的拋物線軌跡圖",
          xLabel: "時間 t (秒)",
          yLabel: "高度 y (公尺)",
          xMin: 0,
          xMax: 2 * h,
          yMin: 0,
          yMax: yPeak + Math.ceil(yPeak * 0.2),
          xTicks: [0, h, 2 * h],
          yTicks: [0, Math.round(yPeak / 2), yPeak],
          series: [
            {
              name: "飛行軌跡",
              color: "#2563eb",
              points: pts
            }
          ]
        });
        var eqAns = "y ＝ −" + a + "(t − " + h + ")² ＋ " + yPeak;
        var eqW1 = "y ＝ " + a + "(t − " + h + ")² ＋ " + yPeak;
        var eqW2 = "y ＝ −" + a + "(t ＋ " + h + ")² ＋ " + yPeak;
        var eqW3 = "y ＝ −" + (a + 1) + "(t − " + h + ")² ＋ " + yPeak;
        var pack = buildOptions(
          { text: eqAns, analysis: "正確！讀圖得頂點 (" + h + ", " + yPeak + ") 且過原點 (0, 0)，代入 0 ＝ a(0 − " + h + ")² ＋ " + yPeak + " 得 a ＝ −" + a + "。" },
          [
            { text: eqW1, analysis: "圖形開口向下，領導係數必為負數而非正數。" },
            { text: eqW2, analysis: "頂點 t ＝ " + h + " 對應括號內應為 (t − " + h + ")，而非 (t ＋ " + h + ")。" },
            { text: eqW3, analysis: "未將原點 (0, 0) 代入驗算領導係數，導致係數錯誤。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u4-chart-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・拋物線頂點式反推",
          stem: "如圖為水火箭自地面 (0, 0) 發射後，高度 y（公尺）與經過時間 t（秒）的二次函數拋物線軌跡圖。請由圖中讀取最高點座標與起點，求出此拋物線的函數方程式為何？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由圖讀取拋物線最高點（頂點）為 (" + h + ", " + yPeak + ")，故可設頂點式 y ＝ a(t − " + h + ")² ＋ " + yPeak + "。",
              "圖形起點通過地面 (0, 0)，代入得 0 ＝ a(−" + h + ")² ＋ " + yPeak + " ＝ " + (h * h) + "a ＋ " + yPeak + "。",
              "解得 a ＝ −" + yPeak + " ÷ " + (h * h) + " ＝ −" + a + "，故方程式為 " + eqAns + "。"
            ],
            conceptBasis: "已知拋物線頂點 (h, k) 與另一點，設頂點式 y ＝ a(t − h)² ＋ k 代入即可唯一決定係數 a。",
            formula: "0 ＝ a(−" + h + ")² ＋ " + yPeak + " ⇒ a ＝ −" + a,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5: jh9-2-u2 (3 組) ---------- */
    {
      id: "jh9-g1-u5-prob",
      templateId: "jh9-g1-u5-prob",
      unitId: "jh9-2-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var red = 2 + (v % 4);
        var blue = 3 + ((v * 2) % 4);
        var yellow = 1 + ((v + 2) % 4);
        var total = red + blue + yellow;
        var notRed = blue + yellow;
        var ans = fmtFrac(notRed, total);
        var w1 = fmtFrac(red, total);
        var w2 = fmtFrac(blue, total);
        var w3 = fmtFrac(yellow, total);
        if (w1 === ans) w1 = fmtFrac(red + 1, total + 1);
        if (w2 === ans || w2 === w1) w2 = fmtFrac(blue + 1, total + 2);
        if (w3 === ans || w3 === w1 || w3 === w2) w3 = fmtFrac(yellow + 2, total + 1);
        var pack = buildOptions(
          { text: ans, analysis: "正確！總球數 ＝ " + total + "，非紅球（藍＋黃）＝ " + notRed + "，機率 ＝ " + notRed + "/" + total + " ＝ " + ans + "。" },
          [
            { text: w1, analysis: "誤求抽中「紅球」的機率，未注意題目問的是「非紅球」。" },
            { text: w2, analysis: "僅計算藍球機率，漏計黃球。" },
            { text: w3, analysis: "僅計算黃球機率或約分失誤。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u5-prob-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・古典餘事件機率",
          stem: "不透明袋中裝有大小相同的 " + red + " 顆紅球、" + blue + " 顆藍球與 " + yellow + " 顆黃球。隨機從袋中抽出一球，抽中「非紅球」的機率為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "總球數 ＝ " + red + " ＋ " + blue + " ＋ " + yellow + " ＝ " + total + " 顆。",
              "非紅球數 ＝ " + blue + " ＋ " + yellow + " ＝ " + notRed + " 顆。",
              "P(非紅球) ＝ " + notRed + "/" + total + " ＝ " + ans + "。"
            ],
            conceptBasis: "餘事件機率 P(非 A) ＝ 1 − P(A) ＝ 非 A 數量 ÷ 總數。",
            formula: "P(非紅) ＝ " + notRed + " / " + total + " ＝ " + ans,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u5-median",
      templateId: "jh9-g1-u5-median",
      unitId: "jh9-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var base = 60 + (v % 6) * 4;
        var sorted = [base, base + 4, base + 6, base + 10, base + 14, base + 20];
        var scrambled = [sorted[3], sorted[0], sorted[5], sorted[2], sorted[4], sorted[1]];
        var median = base + 8;
        var mean = base + 9;
        var pack = buildOptions(
          { text: "中位數 " + median + " 分、平均數 " + mean + " 分", analysis: "正確！排序後第 3、4 位為 " + sorted[2] + " 與 " + sorted[3] + "，中位數 ＝ " + median + "；總和 " + (mean * 6) + " ÷ 6 ＝ " + mean + "。" },
          [
            { text: "中位數 " + mean + " 分、平均數 " + median + " 分", analysis: "將中位數與平均數的數值寫顛倒了。" },
            { text: "中位數 " + sorted[2] + " 分、平均數 " + mean + " 分", analysis: "偶數筆資料的中位數應取中間兩數平均，不可只取第 3 筆。" },
            { text: "中位數 " + sorted[3] + " 分、平均數 " + (mean + 1) + " 分", analysis: "中位數誤取第 4 筆且平均數加總錯誤。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u5-median-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・中位數與平均數",
          stem: "某學習小組 6 位同學的數學測驗成績分別為：" + scrambled.join("、") + " 分。請問這組資料的「中位數」與「算術平均數」分別為何？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "先由小到大排序：" + sorted.join("、") + "。",
              "共 6 筆（偶數），中位數為第 3 筆與第 4 筆平均 ＝ (" + sorted[2] + " ＋ " + sorted[3] + ") ÷ 2 ＝ " + median + " 分。",
              "算術平均數 ＝ (" + sorted.join(" ＋ ") + ") ÷ 6 ＝ " + (mean * 6) + " ÷ 6 ＝ " + mean + " 分。"
            ],
            conceptBasis: "求中位數必先排序；偶數筆資料取正中央兩筆的平均。",
            formula: "中位數 ＝ (" + sorted[2] + " ＋ " + sorted[3] + ")/2 ＝ " + median + " ； 平均數 ＝ " + (mean * 6) + "/6 ＝ " + mean,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u5-chart",
      templateId: "jh9-g1-u5-chart",
      unitId: "jh9-2-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var c60 = 2 + (v % 3);
        var c70 = 3 + ((v + 1) % 3);
        var c80 = 4 + (v % 3);
        var c90 = 3 + ((v + 2) % 2);
        var c100 = 20 - (c60 + c70 + c80 + c90);
        if (c60 + c70 === 10) {
          c60 -= 1;
          c100 += 1;
        }
        var ge80 = c80 + c90 + c100;
        var ans = fmtFrac(ge80, 20);
        var w1 = fmtFrac(c90 + c100, 20);
        var w2 = fmtFrac(c60 + c70, 20);
        var w3 = fmtFrac(c80, 20);
        if (w1 === w2 || w1 === ans) w1 = fmtFrac(ge80 - 1, 20);
        if (w3 === w1 || w3 === w2 || w3 === ans) w3 = fmtFrac(c80 + 1, 20);
        var svg = renderBarChart({
          title: "某班 20 位同學數學測驗分數人數分布圖",
          yLabel: "人數 (人)",
          bars: [
            { label: "60分", value: c60, color: "#64748b" },
            { label: "70分", value: c70, color: "#d97706" },
            { label: "80分", value: c80, color: "#2563eb" },
            { label: "90分", value: c90, color: "#0d9488" },
            { label: "100分", value: c100, color: "#7c3aed" }
          ]
        });
        var pack = buildOptions(
          { text: ans, analysis: "正確！讀圖得 80、90、100 分人數為 " + c80 + " ＋ " + c90 + " ＋ " + c100 + " ＝ " + ge80 + " 人，機率 ＝ " + ge80 + "/20 ＝ " + ans + "。" },
          [
            { text: w1, analysis: "未計入「剛好 80 分」的同學，錯算成大於 80 分的機率。" },
            { text: w2, analysis: "誤算成「未滿 80 分」的餘事件機率。" },
            { text: w3, analysis: "僅計算剛好 80 分的人數，漏加 90 分與 100 分。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u5-chart-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・統計圖表與機率",
          stem: "如圖為某班全體 20 位同學數學小考各分數的人數分布柱狀圖。若從該班隨機抽選 1 位同學，其成績「達到 80 分（含）以上」的機率為何？（以最簡分數表示）",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取 80 分以上各組人數：80 分有 " + c80 + " 人、90 分有 " + c90 + " 人、100 分有 " + c100 + " 人。",
              "達到 80 分（含）以上總人數 ＝ " + c80 + " ＋ " + c90 + " ＋ " + c100 + " ＝ " + ge80 + " 人。",
              "所求機率 ＝ " + ge80 + " / 20 ＝ " + ans + "。"
            ],
            conceptBasis: "從統計長條圖累計符合條件的組別人數，再除以總人數並化為最簡分數。",
            formula: "P(≥ 80) ＝ (" + c80 + " ＋ " + c90 + " ＋ " + c100 + ") / 20 ＝ " + ans,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6: jh9-2-u3 (3 組) ---------- */
    {
      id: "jh9-g1-u6-cone",
      templateId: "jh9-g1-u6-cone",
      unitId: "jh9-2-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var combos = [
          [3, 12, 90],
          [4, 12, 120],
          [5, 15, 120],
          [3, 18, 60],
          [6, 15, 144],
          [5, 10, 180],
          [6, 16, 135],
          [4, 16, 90]
        ];
        var c = combos[v % combos.length];
        var scale = 1 + (Math.floor(v / combos.length) % 2);
        var r = c[0] * scale;
        var R = c[1] * scale;
        var deg = c[2];
        var w1 = deg + 30;
        var w2 = Math.max(30, deg - 30);
        var w3 = deg === 180 ? 90 : 360 - deg;
        if (w3 === w1 || w3 === w2) w3 = deg + 45;
        var pack = buildOptions(
          { text: deg + "°", analysis: "正確！圓心角 θ ＝ 360° × (底半徑 / 母線長) ＝ 360° × (" + r + "/" + R + ") ＝ " + deg + "°。" },
          [
            { text: w1 + "°", analysis: "弧長與圓周長比例計算偏差。" },
            { text: w2 + "°", analysis: "約分或乘以 360° 時出錯。" },
            { text: w3 + "°", analysis: "誤算為剩餘補角（360° − θ）或其他比例。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u6-cone-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態題・圓錐展開扇形角",
          stem: "已知一直圓錐的底面半徑為 " + r + " 公分，側面母線長（斜高）為 " + R + " 公分。若將其側面剪開攤平為一扇形，則此扇形的圓心角為幾度？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "圓錐側面展開後的扇形弧長等於底圓周長 2π × " + r + "，扇形半徑為母線長 " + R + "。",
              "利用速算公式：θ ＝ 360° × (r / R) ＝ 360° × (" + r + " / " + R + ") ＝ " + deg + "°。"
            ],
            conceptBasis: "圓錐展開扇形圓心角 θ ＝ 360° × (底半徑 r / 母線長 R)。",
            formula: "θ ＝ 360° × (" + r + " / " + R + ") ＝ " + deg + "°",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u6-cyl",
      templateId: "jh9-g1-u6-cyl",
      unitId: "jh9-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var r = 2 + (v % 5);
        var h = 5 + ((v * 2) % 7);
        var S = 2 * r * r + 2 * r * h;
        var w1 = r * r + 2 * r * h;
        var w2 = 2 * r * h;
        var w3 = r * r * h;
        if (w3 === S || w3 === w1 || w3 === w2) w3 = S + 2 * r;
        var pack = buildOptions(
          { text: S + "π 平方公分", analysis: "正確！兩底面 2π(" + r + "²) ＝ " + (2 * r * r) + "π，側面 2π(" + r + ")(" + h + ") ＝ " + (2 * r * h) + "π，合計 " + S + "π 平方公分。" },
          [
            { text: w1 + "π 平方公分", analysis: "僅加了一個底面，漏算上蓋或底部。" },
            { text: w2 + "π 平方公分", analysis: "僅求出側面積，忘記加兩底面積。" },
            { text: w3 + "π 平方公分", analysis: "誤用圓柱體積公式（πr²h）或係數計算錯誤。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u6-cyl-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・圓柱總表面積",
          stem: "一個密閉直立圓柱形金屬罐的底面半徑為 " + r + " 公分、高為 " + h + " 公分，則此圓柱的總表面積為多少平方公分？（以 π 表示）",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "上下兩底面面積 ＝ 2 × π × " + r + "² ＝ " + (2 * r * r) + "π 平方公分。",
              "側面展開長方形面積 ＝ (2π × " + r + ") × " + h + " ＝ " + (2 * r * h) + "π 平方公分。",
              "總表面積 ＝ " + (2 * r * r) + "π ＋ " + (2 * r * h) + "π ＝ " + S + "π 平方公分。"
            ],
            conceptBasis: "密閉圓柱總表面積 ＝ 2πr² ＋ 2πrh。",
            formula: "S ＝ 2π(" + r + "²) ＋ 2π(" + r + ")(" + h + ") ＝ " + S + "π",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-g1-u6-chart",
      templateId: "jh9-g1-u6-chart",
      unitId: "jh9-2-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var r = 4 + (v % 4) * 2;
        var h0 = 2 + (v % 3) * 2;
        var rate = 3 + (v % 3);
        var hMax = h0 + rate * 6;
        var volPerMin = r * r * rate;
        var w1 = r * r * hMax;
        var w2 = 2 * r * rate;
        var w3 = r * r * (hMax - h0);
        var svg = renderLineChart({
          title: "圓柱水桶等速注水：水位高度 h 與時間 t 關係圖",
          xLabel: "時間 t (分鐘)",
          yLabel: "水位高度 h (公分)",
          xMin: 0,
          xMax: 6,
          yMin: 0,
          yMax: hMax + 4,
          xTicks: [0, 2, 4, 6],
          yTicks: [0, h0, h0 + 3 * rate, hMax],
          series: [
            {
              name: "水位高度",
              color: "#0d9488",
              points: [
                [0, h0],
                [2, h0 + 2 * rate],
                [4, h0 + 4 * rate],
                [6, hMax]
              ]
            }
          ]
        });
        var pack = buildOptions(
          { text: volPerMin + "π 立方公分", analysis: "正確！讀圖得 6 分鐘水位由 " + h0 + " 升至 " + hMax + " cm（每分鐘升 " + rate + " cm），每分鐘注水量 ＝ π(" + r + "²) × " + rate + " ＝ " + volPerMin + "π 立方公分。" },
          [
            { text: w1 + "π 立方公分", analysis: "誤將 6 分鐘末水位直接乘底面積，未扣初始水位且未除以 6 分鐘。" },
            { text: w2 + "π 立方公分", analysis: "底面積誤用圓周長 2πr 而非 πr²。" },
            { text: w3 + "π 立方公分", analysis: "此為 6 分鐘內的總注水量，忘記除以 6 求「每分鐘」注水速率。" }
          ],
          v
        );
        return {
          id: "jh9-g1-u6-chart-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "動態讀圖題・圓柱注水速率建模",
          stem: "如圖為以固定速率向一個底面半徑為 " + r + " 公分的直立圓柱形水桶（原已有少許積水）注水時，水位高度 h（公分）與注水時間 t（分鐘）的線型關係圖。請由圖中讀取數據，求出每分鐘注入的水量為多少立方公分？（以 π 表示）",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由圖讀取：t ＝ 0 分鐘時初始水位為 " + h0 + " 公分；t ＝ 6 分鐘時水位升至 " + hMax + " 公分。",
              "每分鐘水位上升高度 ＝ (" + hMax + " − " + h0 + ") ÷ 6 ＝ " + rate + " 公分/分鐘。",
              "每分鐘注入水量 ＝ 底面積 × 每分鐘上升高度 ＝ π × " + r + "² × " + rate + " ＝ " + volPerMin + "π 立方公分。"
            ],
            conceptBasis: "結合一次函數斜率（水位上升速率）與圓柱體積公式 V ＝ πr²h 進行跨章節建模。",
            formula: "速率 ＝ π(" + r + "²) × ((" + hMax + " − " + h0 + ") / 6) ＝ " + volPerMin + "π",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    }
  ];

  window.JH_MATH_EXTRA_G9 = {
    gradeId: "jh9",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
