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

  function fmtNum(n) {
    var rounded = Math.round(n * 100) / 100;
    if (Object.is ? Object.is(rounded, -0) : rounded === 0) rounded = 0;
    if (rounded < 0) return "−" + String(Math.abs(rounded));
    return String(rounded);
  }

  function fmtSqrt(n) {
    n = Math.round(n);
    if (n <= 0) return "0";
    var out = 1;
    var rem = n;
    for (var i = 2; i * i <= rem; i++) {
      while (rem % (i * i) === 0) {
        out *= i;
        rem /= i * i;
      }
    }
    if (rem === 1) return String(out);
    if (out === 1) return "√" + rem;
    return out + "√" + rem;
  }

  function fmtMultSqrt(m, n) {
    m = Math.round(m);
    n = Math.round(n);
    if (m === 0 || n <= 0) return "0";
    var sign = m < 0 ? "−" : "";
    var absM = Math.abs(m);
    var out = absM;
    var rem = n;
    for (var i = 2; i * i <= rem; i++) {
      while (rem % (i * i) === 0) {
        out *= i;
        rem /= i * i;
      }
    }
    if (rem === 1) return sign + String(out);
    if (out === 1) return sign + "√" + rem;
    return sign + out + "√" + rem;
  }

  function fmtRad3Frac(num, den) {
    num = Math.round(num);
    den = Math.round(den);
    var g = gcd(num, den);
    num /= g;
    den /= g;
    if (den === 1) return (num === 1 ? "" : String(num)) + "√3";
    return (num === 1 ? "" : String(num)) + "√3/" + den;
  }

  function fmtPoly(terms) {
    var out = "";
    for (var i = 0; i < terms.length; i++) {
      var coef = terms[i][0];
      var sym = terms[i][1];
      if (!coef) continue;
      var absC = Math.abs(coef);
      var piece = "";
      if (sym === "") {
        piece = String(absC);
      } else {
        piece = (absC === 1 ? "" : String(absC)) + sym;
      }
      if (!out) {
        out = (coef < 0 ? "−" : "") + piece;
      } else {
        out += (coef < 0 ? " − " : " ＋ ") + piece;
      }
    }
    return out || "0";
  }

  function fmtLin(a, b, v) {
    return fmtPoly([
      [a, v || "x"],
      [b, ""]
    ]);
  }

  function fmtQuad(a, b, c, v) {
    var x = v || "x";
    return fmtPoly([
      [a, x + "²"],
      [b, x],
      [c, ""]
    ]);
  }

  function fmtCubic(a, b, c, d, v) {
    var x = v || "x";
    return fmtPoly([
      [a, x + "³"],
      [b, x + "²"],
      [c, x],
      [d, ""]
    ]);
  }

  function fact(n) {
    var res = 1;
    for (var i = 2; i <= n; i++) res *= i;
    return res;
  }

  function perm(n, k) {
    if (k < 0 || k > n) return 0;
    var res = 1;
    for (var i = 0; i < k; i++) res *= n - i;
    return res;
  }

  function comb(n, k) {
    if (k < 0 || k > n) return 0;
    if (k > n - k) k = n - k;
    var res = 1;
    for (var i = 1; i <= k; i++) {
      res = (res * (n - k + i)) / i;
    }
    return Math.round(res);
  }

  function makeId(templateId, variantIndex, seedOffset) {
    return templateId + "-v" + (variantIndex + 1) + (seedOffset ? "-r" + seedOffset : "");
  }

  function packQ(
    id,
    difficulty,
    isExtended,
    sourceTag,
    templateId,
    stem,
    correctText,
    correctReason,
    distractors,
    steps,
    conceptBasis,
    rotateIdx
  ) {
    var cText = String(correctText);
    var used = {};
    used[cText] = true;
    var cleanD = [];
    for (var i = 0; i < 3; i++) {
      var d = distractors[i] || { text: String(i + 1), reason: "錯誤原因：公式套用或係數計算有誤。" };
      var txt = String(d.text);
      var rsn = String(d.reason);
      if (used[txt]) {
        var numMatch = txt.match(/^(−|-)?(\d+)$/);
        var bump = 1;
        if (numMatch) {
          var baseVal = (numMatch[1] ? -1 : 1) * parseInt(numMatch[2], 10);
          while (used[fmtNum(baseVal + bump)]) bump++;
          txt = fmtNum(baseVal + bump);
          rsn = rsn + "（且進一步偏移了 " + bump + " 單位）";
        } else {
          while (used[txt + "（誤算值 " + bump + "）"]) bump++;
          txt = txt + "（誤算值 " + bump + "）";
        }
      }
      used[txt] = true;
      cleanD.push({ text: txt, reason: rsn });
    }

    var rot = ((rotateIdx % 4) + 4) % 4;
    var slots = new Array(4);
    slots[rot] = { text: cText, reason: correctReason, isCorrect: true };
    var dPtr = 0;
    for (var s = 0; s < 4; s++) {
      if (s === rot) continue;
      slots[s] = { text: cleanD[dPtr].text, reason: cleanD[dPtr].reason, isCorrect: false };
      dPtr++;
    }

    var options = [];
    var optionAnalysis = {};
    for (var k = 0; k < 4; k++) {
      var lbl = LABELS[k];
      options.push({ label: lbl, text: slots[k].text });
      optionAnalysis[lbl] = slots[k].reason;
    }

    return {
      id: id,
      questionType: "parametric",
      templateId: templateId,
      difficulty: difficulty,
      isExtended: !!isExtended,
      sourceTag: sourceTag,
      stem: stem,
      options: options,
      answer: LABELS[rot],
      explanation: {
        steps: steps,
        conceptBasis: conceptBasis,
        optionAnalysis: optionAnalysis
      }
    };
  }

  var generators = [
    /* ========================================================================
       m1-1-u1 數與式 (3 組)
       ======================================================================== */
    {
      templateId: "m1-1-u1-g1",
      unitId: "m1-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "絕對值不等式整數解個數",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u1-g1";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var bAbs = 1 + 2 * ((k + s) % 5);
          var b = (k + s) % 2 === 0 ? -bAbs : bAbs;
          var r = 5 + 2 * (k + (s % 4));
          var L = (-r - b) / 2;
          var R = (r - b) / 2;
          var ans = R - L + 1;
          var expr = fmtLin(2, b, "x");
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・絕對值不等式",
            tid,
            "滿足絕對值不等式 |" + expr + "| ≤ " + r + " 的整數 x 共有幾個？",
            ans + " 個",
            "正確原因：解得 " + fmtNum(L) + " ≤ x ≤ " + fmtNum(R) + "，整數共有 " + fmtNum(R) + " − (" + fmtNum(L) + ") ＋ 1 ＝ " + ans + " 個。",
            [
              {
                text: (ans - 1) + " 個",
                reason: "錯誤原因：算出範圍 " + fmtNum(L) + " ≤ x ≤ " + fmtNum(R) + " 後直接相減得 " + (ans - 1) + "，忘記閉區間端點均含需再加 1。"
              },
              {
                text: (ans - 2) + " 個",
                reason: "錯誤原因：誤將「≤」看成嚴格小於「＜」，把兩端整數 " + fmtNum(L) + " 與 " + fmtNum(R) + " 都剔除。"
              },
              {
                text: (2 * r + 1) + " 個",
                reason: "錯誤原因：展開 −" + r + " ≤ " + expr + " ≤ " + r + " 後忘記除以 x 的係數 2，直接以長度 2×" + r + " ＋ 1 計算。"
              }
            ],
            [
              "步驟 1：去絕對值得 −" + r + " ≤ " + expr + " ≤ " + r + "。",
              "步驟 2：三邊同" + (b < 0 ? "加 " + bAbs : "減 " + bAbs) + " 得 " + fmtNum(-r - b) + " ≤ 2x ≤ " + fmtNum(r - b) + "，再同除以 2 得 " + fmtNum(L) + " ≤ x ≤ " + fmtNum(R) + "。",
              "步驟 3：閉區間整數解個數為 " + fmtNum(R) + " − (" + fmtNum(L) + ") ＋ 1 ＝ " + ans + " 個。"
            ],
            "絕對值不等式 |A| ≤ r（r ≥ 0）等價於 −r ≤ A ≤ r；閉區間 [L, R] 內整數個數為 R − L ＋ 1。",
            v
          );
        } else {
          var k2 = (v - 1) / 2;
          var b2Abs = 1 + ((k2 * 2 + s) % 4);
          if (b2Abs % 3 === 0) b2Abs += 1;
          var b2 = (k2 + s) % 2 === 0 ? -b2Abs : b2Abs;
          var r2 = 7 + 3 * (k2 % 4) + (s % 3) * 3 + (k2 >= 4 ? 4 : 1);
          var low = (-r2 - b2) / 3;
          var high = (r2 - b2) / 3;
          var L2 = Math.floor(low) + 1;
          var R2 = Math.ceil(high) - 1;
          var ans2 = R2 - L2 + 1;
          var expr2 = fmtLin(3, b2, "x");
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・絕對值不等式",
            tid,
            "滿足嚴格絕對值不等式 |" + expr2 + "| ＜ " + r2 + " 的整數 x 共有幾個？",
            ans2 + " 個",
            "正確原因：解得 " + fmtFrac(-r2 - b2, 3) + " ＜ x ＜ " + fmtFrac(r2 - b2, 3) + "，區間內整數由 " + fmtNum(L2) + " 至 " + fmtNum(R2) + "，共 " + ans2 + " 個。",
            [
              {
                text: (ans2 - 1) + " 個",
                reason: "錯誤原因：找出最小整數 " + fmtNum(L2) + " 與最大整數 " + fmtNum(R2) + " 後僅算 " + fmtNum(R2) + " − (" + fmtNum(L2) + ") ＝ " + (ans2 - 1) + "，漏加 1。"
              },
              {
                text: (ans2 + 1) + " 個",
                reason: "錯誤原因：分數邊界取整方向判錯，多計入 1 個不在開區間內的邊界外整數。"
              },
              {
                text: (ans2 + 2) + " 個",
                reason: "錯誤原因：兩側分數端點皆向外多取 1 格整數，導致總數多算 2 個。"
              }
            ],
            [
              "步驟 1：去絕對值得 −" + r2 + " ＜ " + expr2 + " ＜ " + r2 + "。",
              "步驟 2：移項並同除以 3 得 " + fmtFrac(-r2 - b2, 3) + " ＜ x ＜ " + fmtFrac(r2 - b2, 3) + "。",
              "步驟 3：大於左界的最小整數為 " + fmtNum(L2) + "，小於右界的最大整數為 " + fmtNum(R2) + "，共 " + fmtNum(R2) + " − (" + fmtNum(L2) + ") ＋ 1 ＝ " + ans2 + " 個。"
            ],
            "嚴格不等式 |A| ＜ r 等價於 −r ＜ A ＜ r；遇到分數邊界須分別往內取整後再套用 R − L ＋ 1。",
            v
          );
        }
      }
    },
    {
      templateId: "m1-1-u1-g2",
      unitId: "m1-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "雙重根號化簡與分母有理化",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u1-g2";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var q = 2 + ((k + s) % 5);
          var diff = 1 + ((k * 2 + s * 3) % 4);
          var p = q + diff;
          var isPerf = function (x) {
            var rt = Math.round(Math.sqrt(x));
            return rt * rt === x;
          };
          if (isPerf(p) && isPerf(q)) p += 1;
          var isMinus = k % 2 === 0;
          var hideTwo = k >= 3;
          var sum = p + q;
          var prod = p * q;
          var radExpr = hideTwo
            ? "√(" + sum + (isMinus ? " − " : " ＋ ") + "√" + 4 * prod + ")"
            : "√(" + sum + (isMinus ? " − " : " ＋ ") + "2√" + prod + ")";
          var sp = fmtSqrt(p);
          var sq = fmtSqrt(q);
          var ansText = isMinus ? sp + " − " + sq : sp + " ＋ " + sq;
          var d1 = isMinus
            ? { text: sq + " − " + sp, reason: "錯誤原因：因 √" + p + " ＞ √" + q + "，故 " + sq + " − " + sp + " ＜ 0，違反算術平方根恆非負定義。" }
            : { text: sp + " − " + sq, reason: "錯誤原因：未注意根號內中間為加號，誤化簡成相減形式。" };
          var d2 = isMinus
            ? { text: sp + " ＋ " + sq, reason: "錯誤原因：忽略原雙重根號中間為減號，誤寫成相加形式。" }
            : { text: fmtSqrt(sum) + " ＋ " + fmtSqrt(prod), reason: "錯誤原因：錯誤地將外層根號直接拆開分配（誤用 √(A＋B)＝√A＋√B）。" };
          var d3 = {
            text: fmtSqrt(prod) + (isMinus ? " − 1" : " ＋ 1"),
            reason: "錯誤原因：只滿足乘積 " + prod + "×1＝" + prod + "，但兩數之和 " + (prod + 1) + " ≠ " + sum + "，配對錯誤。"
          };
          return packQ(
            id,
            "standard",
            false,
            "段考核心・雙重根號化簡",
            tid,
            "將雙重根號 " + radExpr + " 化簡為最簡根式，其結果為何？",
            ansText,
            "正確原因：" + p + " ＋ " + q + " ＝ " + sum + " 且 " + p + " × " + q + " ＝ " + prod + "，故原式＝√((√" + p + (isMinus ? " − " : " ＋ ") + "√" + q + ")²)＝" + ansText + "。",
            [d1, d2, d3],
            [
              "步驟 1：" + (hideTwo ? "先由內層提出係數 2：√" + 4 * prod + " ＝ 2√" + prod + "，原式改寫為 √(" + sum + (isMinus ? " − " : " ＋ ") + "2√" + prod + ")。" : "觀察內層已具 2√" + prod + " 形式，尋找兩正數 x ＞ y 使 x＋y＝" + sum + " 且 xy＝" + prod + "。"),
              "步驟 2：分解得 x ＝ " + p + "、y ＝ " + q + "，配成完全平方 (" + sp + (isMinus ? " − " : " ＋ ") + sq + ")²。",
              "步驟 3：因 " + sp + " ＞ " + sq + " ＞ 0，開方取非負值即得 " + ansText + "。"
            ],
            "雙重根號公式 √((x＋y) ± 2√(xy)) ＝ √x ± √y（x ＞ y ＞ 0），若內層缺係數 2 須先調整出 2。",
            v + 1
          );
        } else {
          var k2 = (v - 1) / 2;
          var q2 = 2 + ((k2 + s) % 6);
          var dVal = 2 + ((k2 + s * 2) % 3);
          var p2 = q2 + dVal;
          var m = 1 + ((k2 * 2 + s) % 3);
          var num = m * dVal;
          var denMinus = k2 % 2 === 0;
          var sp2 = fmtSqrt(p2);
          var sq2 = fmtSqrt(q2);
          var fmtCombo = function (coef, isAdd) {
            var aPart = fmtMultSqrt(coef, p2);
            var bPart = fmtMultSqrt(coef, q2);
            return isAdd ? aPart + " ＋ " + bPart : aPart + " − " + bPart;
          };
          var ans2 = fmtCombo(m, denMinus);
          var d1Text = fmtCombo(m, !denMinus);
          var d2Text = fmtCombo(num, denMinus);
          var d3Text = denMinus
            ? fmtMultSqrt(m, q2) + " − " + fmtMultSqrt(m, p2)
            : fmtMultSqrt(m, q2) + " − " + fmtMultSqrt(m, p2);
          if (!denMinus) {
            d3Text = fmtMultSqrt(m, q2) + " − " + fmtMultSqrt(m, p2);
          } else {
            d3Text = fmtFrac(num, p2 + q2) + "(" + sp2 + " ＋ " + sq2 + ")";
          }
          return packQ(
            id,
            "standard",
            false,
            "段考核心・分母有理化",
            tid,
            "將分式 " + num + " / (" + sp2 + (denMinus ? " − " : " ＋ ") + sq2 + ") 有理化分母並化至最簡，其值為何？",
            ans2,
            "正確原因：分子分母同乘共軛根式 (" + sp2 + (denMinus ? " ＋ " : " − ") + sq2 + ")，分母化為 " + p2 + " − " + q2 + " ＝ " + dVal + "，與分子 " + num + " 約分得 " + ans2 + "。",
            [
              {
                text: d1Text,
                reason: "錯誤原因：有理化時未改成共軛根式（中間符號未變號），導致分子正負號相反。"
              },
              {
                text: d2Text,
                reason: "錯誤原因：分子乘上共軛根式後，忘記除以分母平方差 (" + p2 + " − " + q2 + ") ＝ " + dVal + "。"
              },
              {
                text: d3Text,
                reason: denMinus
                  ? "錯誤原因：分母誤用兩數之和 (" + p2 + " ＋ " + q2 + ") ＝ " + (p2 + q2) + "，而非平方差公式。"
                  : "錯誤原因：展開時把兩項順序寫反成負值，違反原式分子分母皆正的性質。"
              }
            ],
            [
              "步驟 1：分子與分母同乘共軛根式 (" + sp2 + (denMinus ? " ＋ " : " − ") + sq2 + ")。",
              "步驟 2：分母套用平方差公式得 (√" + p2 + ")² − (√" + q2 + ")² ＝ " + p2 + " − " + q2 + " ＝ " + dVal + "。",
              "步驟 3：分子 " + num + " 與分母 " + dVal + " 約分為 " + m + "，展開即得 " + ans2 + "。"
            ],
            "分母為 √a ± √b 時，上下同乘共軛根式 √a ∓ √b，利用平方差公式化為有理數 a − b。",
            v + 1
          );
        }
      }
    },
    {
      templateId: "m1-1-u1-g3",
      unitId: "m1-1-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "配湊算幾不等式求極值",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u1-g3";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var a = 3 + ((k + s) % 3);
          var c = 1 + ((k * 2 + s) % 4);
          var t = c + 1 + ((k + s * 2) % 3);
          var b = a * t * t;
          var ans = 2 * a * t + a * c;
          var d1 = 2 * a * t;
          var d2 = a * t + a * c;
          var d3 = 2 * t + a * c;
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・配湊算幾不等式 [超綱延伸]",
            tid,
            "已知實數 x ＞ " + c + "，求函數 f(x) ＝ " + a + "x ＋ " + b + "/(x − " + c + ") 的最小值為何？",
            String(ans),
            "正確原因：配湊為 " + a + "(x − " + c + ") ＋ " + b + "/(x − " + c + ") ＋ " + a * c + " ≥ 2√(" + a * b + ") ＋ " + a * c + " ＝ " + ans + "，且等號成立於 x ＝ " + (c + t) + " ＞ " + c + "。",
            [
              {
                text: String(d1),
                reason: "錯誤原因：改寫成 " + a + "(x − " + c + ") 後，忘記在後方補回常數項 ＋" + a * c + "。"
              },
              {
                text: String(d2),
                reason: "錯誤原因：套用算幾不等式時漏乘係數 2，誤把 A ＋ B ≥ 2√(AB) 算成 √(AB) ＋ " + a * c + "。"
              },
              {
                text: String(d3),
                reason: "錯誤原因：根號內漏乘係數 " + a + "，將 2√(" + a + "·" + b + ") 誤算成 2√(" + b + "/" + a + ") ＝ " + 2 * t + "。"
              }
            ],
            [
              "步驟 1：因 x ＞ " + c + " 故 x − " + c + " ＞ 0，將原式配湊為 f(x) ＝ " + a + "(x − " + c + ") ＋ " + b + "/(x − " + c + ") ＋ " + a * c + "。",
              "步驟 2：對前兩正項套用算幾不等式：" + a + "(x − " + c + ") ＋ " + b + "/(x − " + c + ") ≥ 2√(" + a + " × " + b + ") ＝ 2 × " + a * t + " ＝ " + 2 * a * t + "。",
              "步驟 3：加回常數 " + a * c + " 得 f(x) ≥ " + ans + "；驗證等號成立於 " + a + "(x − " + c + ") ＝ " + a * t + " 即 x ＝ " + (c + t) + "（滿足 x ＞ " + c + "）。"
            ],
            "分式型求最值先透過加減常數配湊出與分母相同的因式，使兩正項乘積消去變數 x 成定值，再驗證等號成立點。",
            v + 2
          );
        } else {
          var k2 = (v - 1) / 2;
          var p = 1 + ((k2 + s) % 3);
          var q = p + 1 + ((k2 + s * 2) % 2);
          var k1 = 1 + ((k2 + s) % 2);
          var kMult = k1 + 1 + (k2 % 2);
          var a2 = k1 * p;
          var b2 = kMult * q;
          var c2 = kMult * p;
          var d2 = k1 * q;
          var K = k1 * kMult;
          var ans2 = K * (p + q) * (p + q);
          var w1 = K * (p * p + q * q);
          var w2 = K * (p * p + p * q + q * q);
          var w3 = 4 * K * p * q;
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・配湊算幾不等式 [超綱延伸]",
            tid,
            "設 x、y 皆為正實數，求乘積 (" + a2 + "x ＋ " + b2 + "y)(" + c2 + "/x ＋ " + d2 + "/y) 的最小值為何？",
            String(ans2),
            "正確原因：展開得 " + a2 * c2 + " ＋ " + b2 * d2 + " ＋ " + a2 * d2 + "(x/y) ＋ " + b2 * c2 + "(y/x) ≥ " + w1 + " ＋ 2√(" + a2 * d2 * b2 * c2 + ") ＝ " + ans2 + "。",
            [
              {
                text: String(w1),
                reason: "錯誤原因：展開後只保留常數項 " + a2 * c2 + " ＋ " + b2 * d2 + "，漏算交叉項的算幾最小值。"
              },
              {
                text: String(w2),
                reason: "錯誤原因：對交叉項套用算幾不等式時忘記乘以 2 倍，只加上 √(" + a2 * d2 * b2 * c2 + ") ＝ " + K * p * q + "。"
              },
              {
                text: String(w3),
                reason: "錯誤原因：對兩括號各自套用算幾不等式再相乘得 4√(" + a2 * b2 * c2 * d2 + ")，忽略兩次等號成立條件無法同時滿足。"
              }
            ],
            [
              "步驟 1：先展開乘積得 " + a2 * c2 + " ＋ " + b2 * d2 + " ＋ " + a2 * d2 + "(x/y) ＋ " + b2 * c2 + "(y/x) ＝ " + w1 + " ＋ " + a2 * d2 + "(x/y) ＋ " + b2 * c2 + "(y/x)。",
              "步驟 2：對後兩正項套用算幾不等式：" + a2 * d2 + "(x/y) ＋ " + b2 * c2 + "(y/x) ≥ 2√(" + a2 * d2 + " × " + b2 * c2 + ") ＝ " + 2 * K * p * q + "。",
              "步驟 3：兩部分相加得最小值 " + w1 + " ＋ " + 2 * K * p * q + " ＝ " + ans2 + "（等號成立於 x/y ＝ " + fmtFrac(kMult, k1) + "）。"
            ],
            "乘積型極值不可分別套用兩次算幾再相乘（等號條件常衝突），應先展開化為「定值＋互為倒數正項」後僅使用一次算幾不等式。",
            v + 2
          );
        }
      }
    },

    /* ========================================================================
       m1-1-u2 直線與圓 (3 組)
       ======================================================================== */
    {
      templateId: "m1-1-u2-g1",
      unitId: "m1-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "點到直線距離與垂直平分線",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u2-g1";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var triples = [
            [3, 4, 5],
            [4, 3, 5],
            [5, 12, 13],
            [12, 5, 13],
            [8, 15, 17],
            [15, 8, 17]
          ];
          var tr = triples[(k + s) % triples.length];
          var A = tr[0];
          var Babs = tr[1];
          var H = tr[2];
          var B = (k + s) % 2 === 0 ? -Babs : Babs;
          var x0 = 1 + ((k * 2 + s) % 5);
          var y0 = -2 + ((k + s * 3) % 6);
          var dInt = 2 + ((k + s * 2) % 4);
          var baseVal = A * x0 + B * y0;
          var C = dInt * H - baseVal;
          if (C === 0) C = -dInt * H - baseVal;
          var lineStr = fmtPoly([
            [A, "x"],
            [B, "y"],
            [C, ""]
          ]);
          var d1 = String(dInt * H);
          var d2 = fmtFrac(dInt * H, A + Babs);
          var wrongNum = Math.abs(A * x0 + B * y0 - C);
          var d3Val = wrongNum !== dInt * H && wrongNum !== 0 ? fmtFrac(wrongNum, H) : fmtFrac(Math.abs(A * x0 - B * y0 + C) || (dInt + 1) * H, H);
          if (d3Val === String(dInt) || d3Val === d1 || d3Val === d2) d3Val = String(dInt + 1);
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・點到直線距離",
            tid,
            "坐標平面上，點 P(" + fmtNum(x0) + ", " + fmtNum(y0) + ") 到直線 L：" + lineStr + " ＝ 0 的距離為何？",
            String(dInt),
            "正確原因：代入距離公式 d ＝ |" + A + "(" + fmtNum(x0) + ") " + (B < 0 ? "− " + Babs : "＋ " + Babs) + "(" + fmtNum(y0) + ") " + (C < 0 ? "− " + Math.abs(C) : "＋ " + C) + "| / √(" + A + "² ＋ " + Babs + "²) ＝ " + dInt * H + "/" + H + " ＝ " + dInt + "。",
            [
              {
                text: d1,
                reason: "錯誤原因：僅代入點坐標算出分子絕對值 " + dInt * H + "，忘記除以法向量長度 √(" + A + "²＋" + Babs + "²) ＝ " + H + "。"
              },
              {
                text: d2,
                reason: "錯誤原因：分母誤算成 |A| ＋ |B| ＝ " + (A + Babs) + "，忘記使用畢氏平方和開根號。"
              },
              {
                text: d3Val,
                reason: "錯誤原因：代入點坐標計算分子時正負號出錯，導致分子數值偏差。"
              }
            ],
            [
              "步驟 1：將點 P(" + fmtNum(x0) + ", " + fmtNum(y0) + ") 代入直線左式得 |" + (A * x0 + B * y0 + C) + "| ＝ " + dInt * H + "。",
              "步驟 2：計算直線法向量長度 √(" + A + "² ＋ (" + B + ")²) ＝ √" + H * H + " ＝ " + H + "。",
              "步驟 3：兩者相除得距離 d ＝ " + dInt * H + " / " + H + " ＝ " + dInt + "。"
            ],
            "點 P(x₀, y₀) 到直線 Ax ＋ By ＋ C ＝ 0 的垂直距離為 d ＝ |Ax₀ ＋ By₀ ＋ C| / √(A² ＋ B²)。",
            v + 3
          );
        } else {
          var k2 = (v - 1) / 2;
          var dx = 1 + ((k2 + s) % 4);
          var dy = 1 + ((k2 * 2 + s + 1) % 4);
          if (dx === dy) dy = (dy % 4) + 1;
          var g = gcd(dx, dy);
          dx /= g;
          dy /= g;
          if (dx === dy) dy += 1;
          var sy = (k2 + s) % 2 === 0 ? 1 : -1;
          var mx = -2 + ((k2 * 2 + s) % 6);
          var my = -1 + ((k2 + s * 3) % 5);
          var ax = mx - dx;
          var ay = my - sy * dy;
          var bx = mx + dx;
          var by = my + sy * dy;
          var ny = sy * dy;
          var cAns = dx * mx + ny * my;
          var ansEq = fmtPoly([[dx, "x"], [ny, "y"]]) + " ＝ " + fmtNum(cAns);
          var d1Eq = fmtPoly([[dx, "x"], [-ny, "y"]]) + " ＝ " + fmtNum(dx * mx - ny * my);
          var d2Eq = fmtPoly([[dy, "x"], [-sy * dx, "y"]]) + " ＝ " + fmtNum(dy * mx - sy * dx * my);
          var cEnd = dx * ax + ny * ay;
          var d3Eq = fmtPoly([[dx, "x"], [ny, "y"]]) + " ＝ " + fmtNum(cEnd);
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・垂直平分線",
            tid,
            "坐標平面上兩點 A(" + fmtNum(ax) + ", " + fmtNum(ay) + ")、B(" + fmtNum(bx) + ", " + fmtNum(by) + ")，求線段 AB 的垂直平分線方程式為何？",
            ansEq,
            "正確原因：AB 中點 M(" + fmtNum(mx) + ", " + fmtNum(my) + ")，方向向量 AB ∥ (" + dx + ", " + fmtNum(ny) + ") 即為垂直平分線法向量，代入 M 得 " + ansEq + "。",
            [
              {
                text: d1Eq,
                reason: "錯誤原因：由斜率求垂直線斜率時忘記取負倒數變號，導致 y 項係數符號相反。"
              },
              {
                text: d2Eq,
                reason: "錯誤原因：把直線 AB 自身的法向量直接拿來寫，得到的是直線 AB 本身而非垂直平分線。"
              },
              {
                text: d3Eq,
                reason: "錯誤原因：法向量正確，但回代常數項時誤代端點 A(" + fmtNum(ax) + ", " + fmtNum(ay) + ") 而非中點 M(" + fmtNum(mx) + ", " + fmtNum(my) + ")。"
              }
            ],
            [
              "步驟 1：求 AB 中點 M ＝ (((" + fmtNum(ax) + ") ＋ (" + fmtNum(bx) + "))/2, ((" + fmtNum(ay) + ") ＋ (" + fmtNum(by) + "))/2) ＝ (" + fmtNum(mx) + ", " + fmtNum(my) + ")。",
              "步驟 2：向量 AB ＝ (" + 2 * dx + ", " + fmtNum(2 * ny) + ") 平行於 (" + dx + ", " + fmtNum(ny) + ")，即為垂直平分線的法向量。",
              "步驟 3：設直線為 " + fmtPoly([[dx, "x"], [ny, "y"]]) + " ＝ c，代入 M(" + fmtNum(mx) + ", " + fmtNum(my) + ") 得 c ＝ " + fmtNum(cAns) + "，故為 " + ansEq + "。"
            ],
            "線段 AB 的垂直平分線必通過 AB 中點 M，且以向量 AB（或其簡化向量）作為法向量（斜率與 AB 互為負倒數）。",
            v + 3
          );
        }
      }
    },
    {
      templateId: "m1-1-u2-g2",
      unitId: "m1-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "圓一般式化標準式求圓心與半徑",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u2-g2";
        var id = makeId(tid, v, s);
        var hAbs = 1 + ((v + s) % 6);
        var h = (v + s) % 2 === 0 ? hAbs : -hAbs;
        var kAbs = 1 + ((v * 2 + s * 3 + 1) % 7);
        if (kAbs === hAbs) kAbs = (kAbs % 7) + 1;
        var k = (v + s * 2) % 2 === 0 ? -kAbs : kAbs;
        var r = 3 + ((v + s) % 5);
        var D = -2 * h;
        var E = -2 * k;
        var F = h * h + k * k - r * r;
        var eqStr = fmtPoly([
          [1, "x²"],
          [1, "y²"],
          [D, "x"],
          [E, "y"],
          [F, ""]
        ]);
        var ans = "圓心 (" + fmtNum(h) + ", " + fmtNum(k) + ")，半徑 " + r;
        return packQ(
          id,
          "standard",
          false,
          "段考核心・圓的一般式與標準式",
          tid,
          "已知圓 C 的一般式為 " + eqStr + " ＝ 0，則圓 C 的圓心坐標與半徑分別為何？",
          ans,
          "正確原因：配方得 (x " + (h > 0 ? "− " + h : "＋ " + Math.abs(h)) + ")² ＋ (y " + (k > 0 ? "− " + k : "＋ " + Math.abs(k)) + ")² ＝ " + r * r + "，故圓心 (" + fmtNum(h) + ", " + fmtNum(k) + ")、半徑 √" + r * r + " ＝ " + r + "。",
          [
            {
              text: "圓心 (" + fmtNum(-h) + ", " + fmtNum(-k) + ")，半徑 " + r,
              reason: "錯誤原因：配方後讀錯圓心正負號，誤將一次項係數除以 2（而非 −2）直接當作圓心。"
            },
            {
              text: "圓心 (" + fmtNum(h) + ", " + fmtNum(k) + ")，半徑 " + r * r,
              reason: "錯誤原因：配方後右式常數為 r² ＝ " + r * r + "，忘記開平方根就直接填作半徑。"
            },
            {
              text: "圓心 (" + fmtNum(h) + ", " + fmtNum(k) + ")，半徑 " + 2 * r,
              reason: "錯誤原因：套用半徑公式 r ＝ √(D²＋E²−4F)/2 時，算出 √(D²＋E²−4F) ＝ " + 2 * r + " 後忘記除以 2。"
            }
          ],
          [
            "步驟 1：將 x 與 y 項各自配成完全平方：(x² " + (D < 0 ? "− " + Math.abs(D) : "＋ " + D) + "x ＋ " + h * h + ") ＋ (y² " + (E < 0 ? "− " + Math.abs(E) : "＋ " + E) + "y ＋ " + k * k + ") ＝ " + h * h + " ＋ " + k * k + (F < 0 ? " ＋ " + Math.abs(F) : " − " + F) + "。",
            "步驟 2：化為標準式 (x " + (h > 0 ? "− " + h : "＋ " + Math.abs(h)) + ")² ＋ (y " + (k > 0 ? "− " + k : "＋ " + Math.abs(k)) + ")² ＝ " + r * r + "。",
            "步驟 3：讀出圓心 (" + fmtNum(h) + ", " + fmtNum(k) + ")，半徑 r ＝ √" + r * r + " ＝ " + r + "。"
          ],
          "圓一般式 x² ＋ y² ＋ Dx ＋ Ey ＋ F ＝ 0 化標準式可得圓心 (−D/2, −E/2)、半徑 r ＝ (1/2)√(D² ＋ E² − 4F)。",
          v
        );
      }
    },
    {
      templateId: "m1-1-u2-g3",
      unitId: "m1-1-u2",
      difficulty: "advanced",
      isExtended: false,
      title: "圓外點切線段長與圓上點極值距離",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u2-g3";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var sets = [
            { r: 3, t: 4, d: 5, dx: 3, dy: 4 },
            { r: 4, t: 3, d: 5, dx: 4, dy: -3 },
            { r: 5, t: 12, d: 13, dx: 5, dy: 12 },
            { r: 6, t: 8, d: 10, dx: -6, dy: 8 },
            { r: 8, t: 15, d: 17, dx: 15, dy: -8 },
            { r: 9, t: 12, d: 15, dx: -12, dy: -9 }
          ];
          var cfg = sets[(k + s) % sets.length];
          var h = -2 + ((k * 2 + s) % 5);
          var ky = -1 + ((k + s * 2) % 5);
          var signFlip = s % 2 === 0 ? 1 : -1;
          var px = h + signFlip * cfg.dx;
          var py = ky + signFlip * cfg.dy;
          var stdEq =
            "(x " +
            (h === 0 ? "" : h > 0 ? "− " + h : "＋ " + Math.abs(h)) +
            ")² ＋ (y " +
            (ky === 0 ? "" : ky > 0 ? "− " + ky : "＋ " + Math.abs(ky)) +
            ")² ＝ " +
            cfg.r * cfg.r;
          stdEq = stdEq.replace("(x )²", "x²").replace("(y )²", "y²");
          return packQ(
            id,
            "advanced",
            false,
            "學測常考・圓外點切線段長",
            tid,
            "自圓外一點 P(" + fmtNum(px) + ", " + fmtNum(py) + ") 作圓 C：" + stdEq + " 的切線，設切點為 T，求切線段 PT 的長度為何？",
            String(cfg.t),
            "正確原因：圓心 O(" + fmtNum(h) + ", " + fmtNum(ky) + ")、半徑 r ＝ " + cfg.r + "，PO ＝ " + cfg.d + "，由畢氏定理得 PT ＝ √(" + cfg.d + "² − " + cfg.r + "²) ＝ " + cfg.t + "。",
            [
              {
                text: String(cfg.d),
                reason: "錯誤原因：僅算出點 P 到圓心 O 的距離 PO ＝ " + cfg.d + "，忘記扣掉半徑平方再取開方。"
              },
              {
                text: String(cfg.d - cfg.r),
                reason: "錯誤原因：將切線段長混淆成點 P 到圓上點的最近距離 PO − r ＝ " + (cfg.d - cfg.r) + "。"
              },
              {
                text: String(cfg.t * cfg.t),
                reason: "錯誤原因：代入切線段長平方公式 PT² ＝ PO² − r² ＝ " + cfg.t * cfg.t + " 後忘記開平方根。"
              }
            ],
            [
              "步驟 1：由圓標準式讀出圓心 O(" + fmtNum(h) + ", " + fmtNum(ky) + ") 與半徑 r ＝ " + cfg.r + "。",
              "步驟 2：計算圓心距 PO ＝ √((" + fmtNum(px - h) + ")² ＋ (" + fmtNum(py - ky) + ")²) ＝ " + cfg.d + "。",
              "步驟 3：因切線垂直半徑 OT，由畢氏定理得 PT ＝ √(PO² − r²) ＝ √(" + cfg.d * cfg.d + " − " + cfg.r * cfg.r + ") ＝ " + cfg.t + "。"
            ],
            "圓外點 P 到圓 O 的切線段長滿足 PT ＝ √(PO² − r²)，數值上即為點 P 代入標準式左式減 r² 後開根號。",
            v + 1
          );
        } else {
          var k2 = (v - 1) / 2;
          var vecs = [
            { dx: 6, dy: 8, d: 10 },
            { dx: 5, dy: 12, d: 13 },
            { dx: 9, dy: 12, d: 15 },
            { dx: 8, dy: 15, d: 17 },
            { dx: 12, dy: 5, d: 13 },
            { dx: 8, dy: -6, d: 10 }
          ];
          var vc = vecs[(k2 + s) % vecs.length];
          var r2 = 2 + ((k2 + s) % 3);
          var h2 = -2 + ((k2 + s * 2) % 5);
          var ky2 = 1 + ((k2 * 2 + s) % 4);
          var flip = s % 2 === 0 ? 1 : -1;
          var px2 = h2 + flip * vc.dx;
          var py2 = ky2 + flip * vc.dy;
          var askMax = k2 % 2 === 0;
          var ans2 = askMax ? vc.d + r2 : vc.d - r2;
          var stdEq2 =
            "(x " +
            (h2 === 0 ? "" : h2 > 0 ? "− " + h2 : "＋ " + Math.abs(h2)) +
            ")² ＋ (y " +
            (ky2 === 0 ? "" : ky2 > 0 ? "− " + ky2 : "＋ " + Math.abs(ky2)) +
            ")² ＝ " +
            r2 * r2;
          stdEq2 = stdEq2.replace("(x )²", "x²").replace("(y )²", "y²");
          return packQ(
            id,
            "advanced",
            false,
            "學測常考・圓上點極值距離",
            tid,
            "設點 Q 為圓 C：" + stdEq2 + " 上的任意動點，已知圓外定點 P(" + fmtNum(px2) + ", " + fmtNum(py2) + ")，求線段 PQ 長度的" + (askMax ? "最大值" : "最小值") + "為何？",
            String(ans2),
            "正確原因：圓心 O(" + fmtNum(h2) + ", " + fmtNum(ky2) + ")、半徑 r ＝ " + r2 + "，PO ＝ " + vc.d + "，故 PQ " + (askMax ? "最大值為 PO ＋ r ＝ " + ans2 : "最小值為 PO − r ＝ " + ans2) + "。",
            [
              {
                text: String(askMax ? vc.d - r2 : vc.d + r2),
                reason: "錯誤原因：看反極值方向，誤算成" + (askMax ? "最近距離 PO − r" : "最遠距離 PO ＋ r") + "。"
              },
              {
                text: String(vc.d),
                reason: "錯誤原因：僅算出定點 P 到圓心 O 的距離 PO ＝ " + vc.d + "，忘記" + (askMax ? "加上" : "減去") + "半徑 " + r2 + "。"
              },
              {
                text: String(askMax ? vc.d + 2 * r2 : vc.d - 2 * r2),
                reason: "錯誤原因：誤將半徑 " + r2 + " 換成直徑 " + 2 * r2 + " 進行加減運算。"
              }
            ],
            [
              "步驟 1：由圓方程式知圓心 O(" + fmtNum(h2) + ", " + fmtNum(ky2) + ")，半徑 r ＝ " + r2 + "。",
              "步驟 2：計算 P 與圓心距離 PO ＝ √((" + fmtNum(px2 - h2) + ")² ＋ (" + fmtNum(py2 - ky2) + ")²) ＝ " + vc.d + "（大於半徑，確在圓外）。",
              "步驟 3：沿連線 PO 交圓於兩點即達極值，" + (askMax ? "最遠距離為 PO ＋ r ＝ " + vc.d + " ＋ " + r2 + " ＝ " + ans2 : "最近距離為 PO − r ＝ " + vc.d + " − " + r2 + " ＝ " + ans2) + "。"
            ],
            "圓外點 P 到圓上動點 Q 的距離滿足 PO − r ≤ PQ ≤ PO ＋ r，極值發生在直線 PO 與圓的兩個交點。",
            v + 1
          );
        }
      }
    },

    /* ========================================================================
       m1-1-u3 多項式函數 (3 組)
       ======================================================================== */
    {
      templateId: "m1-1-u3-g1",
      unitId: "m1-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "餘式定理求多項式餘數",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u3-g1";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var a = 1 + ((k + s) % 2);
          var b = ((k + s) % 2 === 0 ? -1 : 1) * (1 + ((k * 2 + s) % 4));
          var c = ((k * 3 + s) % 2 === 0 ? 1 : -1) * (2 + ((k + s * 2) % 4));
          var d = ((k + s * 3) % 2 === 0 ? -1 : 1) * (3 + ((k + s) % 5));
          var xVals = [2, -2, 3, -1, 2, -3];
          var xv = xVals[(k + s) % xVals.length];
          var evalP = function (x) {
            return a * x * x * x + b * x * x + c * x + d;
          };
          var ans = evalP(xv);
          var d1 = evalP(-xv);
          var d2 = ans - d;
          var d3 = ans - 2 * d;
          while (d1 === ans || d1 === d2 || d1 === d3) {
            c += 2;
            ans = evalP(xv);
            d1 = evalP(-xv);
            d2 = ans - d;
            d3 = ans - 2 * d;
          }
          var polyStr = fmtCubic(a, b, c, d, "x");
          var divStr = fmtLin(1, -xv, "x");
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・餘式定理",
            tid,
            "已知多項式 f(x) ＝ " + polyStr + "，求 f(x) 除以 (" + divStr + ") 的餘式為何？",
            fmtNum(ans),
            "正確原因：由餘式定理，除以 (" + divStr + ") 的餘式即為 f(" + fmtNum(xv) + ") ＝ " + fmtNum(ans) + "。",
            [
              {
                text: fmtNum(d1),
                reason: "錯誤原因：套用餘式定理時把除式根的正負號看反，誤代入 f(" + fmtNum(-xv) + ") ＝ " + fmtNum(d1) + "。"
              },
              {
                text: fmtNum(d2),
                reason: "錯誤原因：代入求值時遺漏常數項 " + fmtNum(d) + "，僅加總含 x 的前三項。"
              },
              {
                text: fmtNum(d3),
                reason: "錯誤原因：計算常數項加減時正負號寫反，把 " + (d > 0 ? "＋" + d : "−" + Math.abs(d)) + " 誤算成 " + (d > 0 ? "−" + d : "＋" + Math.abs(d)) + "。"
              }
            ],
            [
              "步驟 1：令除式 " + divStr + " ＝ 0，解得 x ＝ " + fmtNum(xv) + "。",
              "步驟 2：依餘式定理，餘式 r ＝ f(" + fmtNum(xv) + ") ＝ " + a + "(" + fmtNum(xv) + ")³ " + (b < 0 ? "− " + Math.abs(b) : "＋ " + b) + "(" + fmtNum(xv) + ")² " + (c < 0 ? "− " + Math.abs(c) : "＋ " + c) + "(" + fmtNum(xv) + ") " + (d < 0 ? "− " + Math.abs(d) : "＋ " + d) + "。",
              "步驟 3：逐項計算並加總得 r ＝ " + fmtNum(ans) + "。"
            ],
            "餘式定理：多項式 f(x) 除以一次式 (x − k) 的餘數等於函數值 f(k)。",
            v + 2
          );
        } else {
          var k2 = (v - 1) / 2;
          var p = -2 + ((k2 + s) % 3);
          if (p === 0) p = -1;
          var q = p + 2 + ((k2 + s * 2) % 2);
          if (q === 0) q = p + 3;
          var m = ((k2 + s) % 2 === 0 ? 1 : -1) * (2 + ((k2 + s) % 3));
          var n = ((k2 * 2 + s) % 2 === 0 ? 1 : -1) * (1 + ((k2 + s * 2) % 5));
          var r1 = m * p + n;
          var r2 = m * q + n;
          var ansStr = fmtLin(m, n, "x");
          var d1Str = fmtLin(-m, n, "x");
          var d2Str = fmtLin(m, -n, "x");
          var badN = r1 !== n && r1 !== -n ? r1 : r2;
          if (badN === n || badN === -n) badN = n + m;
          var d3Str = fmtLin(m, badN, "x");
          var f1 = fmtLin(1, -p, "x");
          var f2 = fmtLin(1, -q, "x");
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・二次除式餘式定理",
            tid,
            "已知多項式 f(x) 除以 (" + f1 + ") 餘 " + fmtNum(r1) + "，除以 (" + f2 + ") 餘 " + fmtNum(r2) + "，則 f(x) 除以 (" + f1 + ")(" + f2 + ") 的餘式為何？",
            ansStr,
            "正確原因：設餘式 r(x) ＝ ax ＋ b，由 r(" + fmtNum(p) + ") ＝ " + fmtNum(r1) + " 與 r(" + fmtNum(q) + ") ＝ " + fmtNum(r2) + " 解聯立得 a ＝ " + fmtNum(m) + "、b ＝ " + fmtNum(n) + "。",
            [
              {
                text: d1Str,
                reason: "錯誤原因：兩式相減求係數 a ＝ ((" + fmtNum(r2) + ") − (" + fmtNum(r1) + "))/((" + fmtNum(q) + ") − (" + fmtNum(p) + ")) 時分子分母相減順序顛倒，導致一次項變號。"
              },
              {
                text: d2Str,
                reason: "錯誤原因：求出 a ＝ " + fmtNum(m) + " 後回代求常數項 b 時移項變號錯誤，造成常數項正負號顛倒。"
              },
              {
                text: d3Str,
                reason: "錯誤原因：誤將餘數直接當作常數項 b，忘記扣除 a × (" + fmtNum(p) + ") 的貢獻。"
              }
            ],
            [
              "步驟 1：除式為二次式，故設餘式為一次式 r(x) ＝ ax ＋ b。",
              "步驟 2：由餘式定理知 f(" + fmtNum(p) + ") ＝ " + fmtNum(p) + "a ＋ b ＝ " + fmtNum(r1) + " 且 f(" + fmtNum(q) + ") ＝ " + fmtNum(q) + "a ＋ b ＝ " + fmtNum(r2) + "。",
              "步驟 3：兩式相減得 (" + (q - p) + ")a ＝ " + fmtNum(r2 - r1) + " ⇒ a ＝ " + fmtNum(m) + "，代回得 b ＝ " + fmtNum(n) + "，故餘式為 " + ansStr + "。"
            ],
            "除以兩相異一次因式之積 (x − p)(x − q) 時，可設餘式為 r(x) ＝ ax ＋ b，再代入 x ＝ p 與 x ＝ q 聯立求解。",
            v + 2
          );
        }
      }
    },
    {
      templateId: "m1-1-u3-g2",
      unitId: "m1-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "二次函數配方頂點與閉區間極值",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u3-g2";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var aSign = (k + s) % 2 === 0 ? 1 : -1;
          var a = aSign * (1 + ((k + s) % 2));
          var h = ((k * 2 + s) % 2 === 0 ? 1 : -1) * (1 + ((k + s) % 4));
          var kv = -4 + ((k * 3 + s * 2) % 11);
          var b = -2 * a * h;
          var c = a * h * h + kv;
          if (kv === h || kv === c || h === c) {
            kv += 2;
            c = a * h * h + kv;
          }
          var wrongSign = kv + 2 * a * h * h;
          if (wrongSign === h) {
            kv += 1;
            c = a * h * h + kv;
            wrongSign = kv + 2 * a * h * h;
          }
          var qStr = fmtQuad(a, b, c, "x");
          var askWord = a > 0 ? "最小值" : "最大值";
          return packQ(
            id,
            "standard",
            false,
            "段考核心・二次函數配方極值",
            tid,
            "已知二次函數 f(x) ＝ " + qStr + "（x 為任意實數），求 f(x) 的" + askWord + "為何？",
            fmtNum(kv),
            "正確原因：配方得 f(x) ＝ " + (a === 1 ? "" : a === -1 ? "−" : fmtNum(a)) + "(x " + (h > 0 ? "− " + h : "＋ " + Math.abs(h)) + ")² " + (kv >= 0 ? "＋ " + kv : "− " + Math.abs(kv)) + "，在 x ＝ " + fmtNum(h) + " 處取得" + askWord + " " + fmtNum(kv) + "。",
            [
              {
                text: fmtNum(h),
                reason: "錯誤原因：混淆頂點橫坐標與縱坐標，把發生極值的 x ＝ " + fmtNum(h) + " 誤當作函數極值。"
              },
              {
                text: fmtNum(c),
                reason: "錯誤原因：未進行配方法，直接把多項式常數項 c ＝ " + fmtNum(c) + " 當作極值。"
              },
              {
                text: fmtNum(wrongSign),
                reason: "錯誤原因：配方提出係數 " + fmtNum(a) + " 後，常數項加減方向寫反，將 (" + fmtNum(c) + ") − (" + fmtNum(a * h * h) + ") 誤算為相加。"
              }
            ],
            [
              "步驟 1：提出二次項係數 " + fmtNum(a) + " 並配方：f(x) ＝ " + fmtNum(a) + "(x² " + (-2 * h < 0 ? "− " + Math.abs(2 * h) : "＋ " + Math.abs(2 * h)) + "x ＋ " + h * h + ") " + (c >= 0 ? "＋ " + c : "− " + Math.abs(c)) + (a * h * h > 0 ? " − " + a * h * h : " ＋ " + Math.abs(a * h * h)) + "。",
              "步驟 2：整理得頂點式 f(x) ＝ " + fmtNum(a) + "(x " + (h > 0 ? "− " + h : "＋ " + Math.abs(h)) + ")² " + (kv >= 0 ? "＋ " + kv : "− " + Math.abs(kv)) + "。",
              "步驟 3：因平方項恆非負且開口向" + (a > 0 ? "上" : "下") + "，故在 x ＝ " + fmtNum(h) + " 處取得" + askWord + " " + fmtNum(kv) + "。"
            ],
            "二次函數 f(x) ＝ a(x − h)² ＋ k 當 a ＞ 0 有最小值 k，當 a ＜ 0 有最大值 k，均發生於頂點 x ＝ h。",
            v + 3
          );
        } else {
          var k2 = (v - 1) / 2;
          var a2 = 1 + ((k2 + s) % 2);
          var h2 = 1 + ((k2 + s * 2) % 3);
          var kv2 = -3 + ((k2 * 2 + s) % 6);
          var b2 = -2 * a2 * h2;
          var c2 = a2 * h2 * h2 + kv2;
          var qStr2 = fmtQuad(a2, b2, c2, "x");
          if (k2 % 2 === 0) {
            var L = h2 - 1;
            var R = h2 + 3;
            var ansMax = a2 * 9 + kv2;
            var fL = a2 * 1 + kv2;
            var fMid = a2 * 4 + kv2;
            return packQ(
              id,
              "standard",
              false,
              "學測常考・閉區間二次函數極值",
              tid,
              "已知二次函數 f(x) ＝ " + qStr2 + " 在閉區間 " + fmtNum(L) + " ≤ x ≤ " + fmtNum(R) + " 上的最大值為何？",
              fmtNum(ansMax),
              "正確原因：開口向上且頂點 x ＝ " + h2 + " 在區間內，最大值發生在距頂點較遠的端點 x ＝ " + R + "，f(" + R + ") ＝ " + fmtNum(ansMax) + "。",
              [
                {
                  text: fmtNum(fL),
                  reason: "錯誤原因：誤代距離頂點較近的左端點 x ＝ " + fmtNum(L) + "，算出 f(" + fmtNum(L) + ") ＝ " + fmtNum(fL) + "。"
                },
                {
                  text: fmtNum(kv2),
                  reason: "錯誤原因：未看清題目求最大值，直接填寫頂點處的最小值 f(" + h2 + ") ＝ " + fmtNum(kv2) + "。"
                },
                {
                  text: fmtNum(fMid),
                  reason: "錯誤原因：錯把對稱軸或端點距離算少 1 格，導致平方項誤算成 " + a2 + "×2²。"
                }
              ],
              [
                "步驟 1：配方得 f(x) ＝ " + (a2 === 1 ? "" : a2) + "(x − " + h2 + ")² " + (kv2 >= 0 ? "＋ " + kv2 : "− " + Math.abs(kv2)) + "，開口向上，頂點在 x ＝ " + h2 + "。",
                "步驟 2：檢查區間 [" + fmtNum(L) + ", " + R + "] 兩端與頂點距離：|" + fmtNum(L) + " − " + h2 + "| ＝ 1，|" + R + " − " + h2 + "| ＝ 3。",
                "步驟 3：距頂點愈遠函數值愈大，故最大值為 f(" + R + ") ＝ " + a2 + "×3² " + (kv2 >= 0 ? "＋ " + kv2 : "− " + Math.abs(kv2)) + " ＝ " + fmtNum(ansMax) + "。"
              ],
              "閉區間上二次函數極值須比較頂點（若落在區間內）與兩端點之函數值；開口向上時離對稱軸愈遠愈大。",
              v + 3
            );
          } else {
            var L2 = h2 + 1;
            var R2 = h2 + 4;
            var ansMin = a2 * 1 + kv2;
            var fR2 = a2 * 16 + kv2;
            var fWrong = a2 * 4 + kv2;
            return packQ(
              id,
              "standard",
              false,
              "學測常考・閉區間二次函數極值",
              tid,
              "已知二次函數 f(x) ＝ " + qStr2 + " 在閉區間 " + L2 + " ≤ x ≤ " + R2 + " 上的最小值為何？",
              fmtNum(ansMin),
              "正確原因：頂點 x ＝ " + h2 + " 位於區間 [" + L2 + ", " + R2 + "] 左側外，區間內函數嚴格遞增，故最小值發生在 x ＝ " + L2 + "，f(" + L2 + ") ＝ " + fmtNum(ansMin) + "。",
              [
                {
                  text: fmtNum(kv2),
                  reason: "錯誤原因：未檢查頂點 x ＝ " + h2 + " 是否落在指定區間內，盲目套用頂點縱坐標 " + fmtNum(kv2) + "。"
                },
                {
                  text: fmtNum(fR2),
                  reason: "錯誤原因：代入較遠右端點 x ＝ " + R2 + "，求成該區間上的最大值。"
                },
                {
                  text: fmtNum(fWrong),
                  reason: "錯誤原因：誤將區間端點與頂點的距離算成 2 單位，導致代入結果偏大。"
                }
              ],
              [
                "步驟 1：配方得 f(x) ＝ " + (a2 === 1 ? "" : a2) + "(x − " + h2 + ")² " + (kv2 >= 0 ? "＋ " + kv2 : "− " + Math.abs(kv2)) + "，對稱軸為 x ＝ " + h2 + "。",
                "步驟 2：因區間 [" + L2 + ", " + R2 + "] 完全位於 x ＝ " + h2 + " 右側，且開口向上，故在該區間嚴格遞增。",
                "步驟 3：最小值發生於左端點 x ＝ " + L2 + "，得 f(" + L2 + ") ＝ " + a2 + "×1² " + (kv2 >= 0 ? "＋ " + kv2 : "− " + Math.abs(kv2)) + " ＝ " + fmtNum(ansMin) + "。"
              ],
              "求限定區間內二次函數最值時，務必先判斷頂點是否位於區間內；若不在區間內，最值必出現在區間端點。",
              v + 3
            );
          }
        }
      }
    },
    {
      templateId: "m1-1-u3-g3",
      unitId: "m1-1-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "三次函數對稱中心與一次近似斜率",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-1-u3-g3";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var a = k % 2 === 0 ? 1 : 2;
          var h = ((k + s) % 2 === 0 ? 1 : -1) * (1 + ((k + s) % 3));
          var p = ((k * 2 + s) % 2 === 0 ? 1 : -1) * (2 + ((k + s * 2) % 4));
          var kv = ((k + s * 3) % 2 === 0 ? 1 : -1) * (2 + ((k * 2 + s) % 5));
          var c2 = -3 * a * h;
          var c1 = 3 * a * h * h + p;
          var c0 = -a * h * h * h - p * h + kv;
          var polyStr = fmtCubic(a, c2, c1, c0, "x");
          var d2Y = c0 !== kv ? c0 : -kv;
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・三次函數對稱中心 [超綱延伸]",
            tid,
            "已知三次多項式函數 f(x) ＝ " + polyStr + "，其圖形的對稱中心坐標為何？",
            "(" + fmtNum(h) + ", " + fmtNum(kv) + ")",
            "正確原因：對稱中心橫坐標 h ＝ −b/(3a) ＝ " + fmtNum(h) + "，代入得縱坐標 k ＝ f(" + fmtNum(h) + ") ＝ " + fmtNum(kv) + "。",
            [
              {
                text: "(" + fmtNum(-h) + ", " + fmtNum(kv) + ")",
                reason: "錯誤原因：計算對稱中心橫坐標 h ＝ −b/(3a) 時遺漏負號，導致橫坐標正負號相反。"
              },
              {
                text: "(" + fmtNum(h) + ", " + fmtNum(d2Y) + ")",
                reason: c0 !== kv
                  ? "錯誤原因：算出 h ＝ " + fmtNum(h) + " 後直接將多項式常數項 " + fmtNum(c0) + " 當作縱坐標，忘記計算 f(" + fmtNum(h) + ")。"
                  : "錯誤原因：代入求 f(" + fmtNum(h) + ") 時最後常數項正負號出錯。"
              },
              {
                text: "(" + fmtNum(3 * h) + ", " + fmtNum(kv) + ")",
                reason: "錯誤原因：套用公式 h ＝ −b/(3a) 時忘記除以係數 3，誤算成 −b/a ＝ " + fmtNum(3 * h) + "。"
              }
            ],
            [
              "步驟 1：對三次函數 f(x) ＝ ax³ ＋ bx² ＋ cx ＋ d，對稱中心橫坐標為 h ＝ −b/(3a) ＝ −(" + fmtNum(c2) + ")/(" + 3 * a + ") ＝ " + fmtNum(h) + "。",
              "步驟 2：將 x ＝ " + fmtNum(h) + " 代入原式（或連續綜合除法化為以 x " + (h > 0 ? "− " + h : "＋ " + Math.abs(h)) + " 為底的泰勒展開）得 f(" + fmtNum(h) + ") ＝ " + fmtNum(kv) + "。",
              "步驟 3：因此對稱中心坐標為 (" + fmtNum(h) + ", " + fmtNum(kv) + ")。"
            ],
            "任意三次函數 f(x) ＝ ax³ ＋ bx² ＋ cx ＋ d 皆為點對稱圖形，其唯一對稱中心（反曲點）位於 h ＝ −b/(3a)、k ＝ f(h)。",
            v
          );
        } else {
          var k2 = (v - 1) / 2;
          var a2 = 1 + ((k2 + s) % 2);
          var h2 = ((k2 + s) % 2 === 0 ? 1 : -1) * (1 + ((k2 + s * 2) % 2));
          var p2 = 2 + ((k2 * 2 + s) % 6);
          var kv2 = -2 + ((k2 + s * 3) % 7);
          var c2b = -3 * a2 * h2;
          var c1b = 3 * a2 * h2 * h2 + p2;
          var c0b = -a2 * h2 * h2 * h2 - p2 * h2 + kv2;
          var polyStr2 = fmtCubic(a2, c2b, c1b, c0b, "x");
          var d2Val = p2 + 6 * a2 * h2 * h2;
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・三次函數一次近似 [超綱延伸]",
            tid,
            "已知三次函數 f(x) ＝ " + polyStr2 + "，將 f(x) 改寫為標準中心形式 a(x − h)³ ＋ p(x − h) ＋ k 後，在對稱中心 x ＝ h 附近的一次近似直線斜率 p 為何？",
            fmtNum(p2),
            "正確原因：對稱中心橫坐標 h ＝ " + fmtNum(h2) + "，一次近似斜率 p ＝ c − 3ah² ＝ " + c1b + " − " + 3 * a2 * h2 * h2 + " ＝ " + fmtNum(p2) + "。",
            [
              {
                text: fmtNum(c1b),
                reason: "錯誤原因：直接抄寫原多項式的一次項係數 c ＝ " + c1b + "，忘記轉換成以 (x − h) 展開。"
              },
              {
                text: fmtNum(d2Val),
                reason: "錯誤原因：計算 p ＝ c − 3ah² 時把減號誤算成加號，得到 " + c1b + " ＋ " + 3 * a2 * h2 * h2 + " ＝ " + d2Val + "。"
              },
              {
                text: fmtNum(-p2),
                reason: "錯誤原因：透過綜合除法或微分展開時，一次項係數的正負號抄反。"
              }
            ],
            [
              "步驟 1：先求對稱中心橫坐標 h ＝ −b/(3a) ＝ −(" + fmtNum(c2b) + ")/(" + 3 * a2 + ") ＝ " + fmtNum(h2) + "。",
              "步驟 2：利用標準中心形式展開比較一次項（或求導 f'(h)）：p ＝ 3ah² ＋ 2bh ＋ c ＝ c − 3ah²。",
              "步驟 3：代入數值得 p ＝ " + c1b + " − 3(" + a2 + ")(" + fmtNum(h2) + ")² ＝ " + fmtNum(p2) + "，即為 x ＝ " + fmtNum(h2) + " 附近一次近似直線斜率。"
            ],
            "三次函數在對稱中心 x ＝ h 附近的一次近似直線為 y ＝ p(x − h) ＋ k，斜率 p ＝ f'(h) ＝ c − 3ah²。",
            v
          );
        }
      }
    },

    /* ========================================================================
       m1-2-u1 數列與級數 (3 組)
       ======================================================================== */
    {
      templateId: "m1-2-u1-g1",
      unitId: "m1-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "等差／等比數列第 n 項與前 n 項和",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u1-g1";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var a1 = 2 + ((k + s) % 6);
          var d = 2 * (1 + ((k + s * 2) % 3));
          var n = 8 + k + (s % 4) * 2;
          var an = a1 + (n - 1) * d;
          var ans = (n * (a1 + an)) / 2;
          var d1 = (n * (2 * a1 + n * d)) / 2;
          var d2 = n * (a1 + an);
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・等差級數求和",
            tid,
            "已知等差數列首項 a₁ ＝ " + a1 + "、公差 d ＝ " + d + "，求此數列前 " + n + " 項的和 S_" + n + " 為何？",
            String(ans),
            "正確原因：a_" + n + " ＝ " + a1 + " ＋ (" + (n - 1) + ")×" + d + " ＝ " + an + "，故 S_" + n + " ＝ " + n + "(" + a1 + " ＋ " + an + ")/2 ＝ " + ans + "。",
            [
              {
                text: String(d1),
                reason: "錯誤原因：把第 n 項公式誤寫成 a₁ ＋ nd（多加 1 個公差），使總和多了 " + (n * d) / 2 + "。"
              },
              {
                text: String(d2),
                reason: "錯誤原因：套用梯形求和公式 n(a₁ ＋ a_n)/2 時，忘記除以 2。"
              },
              {
                text: String(an),
                reason: "錯誤原因：看錯題目所問，只算出第 " + n + " 項 a_" + n + " ＝ " + an + " 而非前 " + n + " 項總和。"
              }
            ],
            [
              "步驟 1：先求第 " + n + " 項：a_" + n + " ＝ a₁ ＋ (n − 1)d ＝ " + a1 + " ＋ " + (n - 1) + "×" + d + " ＝ " + an + "。",
              "步驟 2：套用等差級數和公式：S_" + n + " ＝ n(a₁ ＋ a_" + n + ")/2 ＝ " + n + "×(" + a1 + " ＋ " + an + ")/2。",
              "步驟 3：化簡計算得 S_" + n + " ＝ " + ans + "。"
            ],
            "等差數列第 n 項為 a_n ＝ a₁ ＋ (n − 1)d，前 n 項和為 S_n ＝ n(a₁ ＋ a_n)/2 ＝ n[2a₁ ＋ (n − 1)d]/2。",
            v + 1
          );
        } else {
          var k2 = (v - 1) / 2;
          var r = k2 % 2 === 0 ? 2 : 3;
          var a1b = 1 + ((k2 + s) % 5);
          var grp = Math.floor(k2 / 2);
          var n2 = r === 2 ? 5 + ((grp + s) % 4) : 4 + ((grp + s) % 3);
          var rn = Math.pow(r, n2);
          var rn1 = Math.pow(r, n2 - 1);
          var ans2 = (a1b * (rn - 1)) / (r - 1);
          var w1 = (a1b * (rn1 - 1)) / (r - 1);
          var w2 = a1b * rn1;
          var w3 = r === 2 ? a1b * rn : a1b * (rn - 1);
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・等比級數求和",
            tid,
            "已知等比數列首項 a₁ ＝ " + a1b + "、公比 r ＝ " + r + "，求此數列前 " + n2 + " 項的和 S_" + n2 + " 為何？",
            String(ans2),
            "正確原因：套用等比求和公式 S_" + n2 + " ＝ " + a1b + "(" + r + "^" + n2 + " − 1)/(" + r + " − 1) ＝ " + ans2 + "。",
            [
              {
                text: String(w1),
                reason: "錯誤原因：套用公式時將次方 n 誤寫成 n − 1 ＝ " + (n2 - 1) + "，只算到前 " + (n2 - 1) + " 項之和。"
              },
              {
                text: String(w2),
                reason: "錯誤原因：僅算出第 " + n2 + " 項 a_" + n2 + " ＝ " + a1b + "×" + r + "^" + (n2 - 1) + " ＝ " + w2 + "，並非前 " + n2 + " 項總和。"
              },
              {
                text: String(w3),
                reason: r === 2
                  ? "錯誤原因：套用公式 a₁(r^n − 1)/(r − 1) 時忘記減去 1，直接算成 " + a1b + "×2^" + n2 + "。"
                  : "錯誤原因：套用公式 a₁(r^n − 1)/(r − 1) 時忘記除以分母 r − 1 ＝ " + (r - 1) + "。"
              }
            ],
            [
              "步驟 1：公比 r ＝ " + r + " ≠ 1，使用等比級數求和公式 S_n ＝ a₁(r^n − 1)/(r − 1)。",
              "步驟 2：代入 a₁ ＝ " + a1b + "、r ＝ " + r + "、n ＝ " + n2 + "，得 S_" + n2 + " ＝ " + a1b + "(" + rn + " − 1)/" + (r - 1) + "。",
              "步驟 3：計算得 S_" + n2 + " ＝ " + ans2 + "。"
            ],
            "公比 r ≠ 1 的等比數列前 n 項和為 S_n ＝ a₁(r^n − 1)/(r − 1)，注意次方是項數 n 而非 n − 1。",
            v + 1
          );
        }
      }
    },
    {
      templateId: "m1-2-u1-g2",
      unitId: "m1-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "一階線性遞迴與 Σ 平方和",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u1-g2";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var r = k % 2 === 0 ? 2 : 3;
          var tSign = (k + s) % 2 === 0 ? 1 : -1;
          var t = tSign * (1 + ((k + s) % 4));
          var d = t * (1 - r);
          var u = 1 + ((k + s * 2) % 3);
          var a1 = t + u;
          var m = r === 2 ? 5 + ((k + s) % 3) : 4 + ((k + s) % 2);
          var ans = t + u * Math.pow(r, m - 1);
          var d1 = t + u * Math.pow(r, m);
          var d2 = a1 * Math.pow(r, m - 1) + d;
          var d3 = -t + u * Math.pow(r, m - 1);
          return packQ(
            id,
            "standard",
            false,
            "段考核心・一階線性遞迴",
            tid,
            "已知數列 ⟨a_n⟩ 滿足首項 a₁ ＝ " + fmtNum(a1) + "，且遞迴關係為 a_(n+1) ＝ " + r + "a_n " + (d >= 0 ? "＋ " + d : "− " + Math.abs(d)) + "（n ≥ 1），求第 " + m + " 項 a_" + m + " 的值為何？",
            fmtNum(ans),
            "正確原因：改寫為 a_(n+1) " + (t > 0 ? "− " + t : "＋ " + Math.abs(t)) + " ＝ " + r + "(a_n " + (t > 0 ? "− " + t : "＋ " + Math.abs(t)) + ")，得通項 a_n ＝ " + fmtNum(t) + " ＋ " + u + "·" + r + "^(n−1)，故 a_" + m + " ＝ " + fmtNum(ans) + "。",
            [
              {
                text: fmtNum(d1),
                reason: "錯誤原因：通項指數誤寫成 " + r + "^n（而非 " + r + "^(n−1)），多乘了一次公比 " + r + "。"
              },
              {
                text: fmtNum(d2),
                reason: "錯誤原因：誤以為只須將首項乘以 " + r + "^" + (m - 1) + " 後在最後補加一次常數 " + fmtNum(d) + "。"
              },
              {
                text: fmtNum(d3),
                reason: "錯誤原因：移項求出不動點 t ＝ " + fmtNum(t) + " 後，回寫通項時常數項正負號搞反。"
              }
            ],
            [
              "步驟 1：設不動點 t 滿足 t ＝ " + r + "t " + (d >= 0 ? "＋ " + d : "− " + Math.abs(d)) + "，解得 t ＝ " + fmtNum(t) + "。",
              "步驟 2：將遞迴式改寫成等比結構 (a_(n+1) " + (t > 0 ? "− " + t : "＋ " + Math.abs(t)) + ") ＝ " + r + "(a_n " + (t > 0 ? "− " + t : "＋ " + Math.abs(t)) + ")，首項 a₁ − (" + fmtNum(t) + ") ＝ " + u + "。",
              "步驟 3：得一般項 a_n ＝ " + fmtNum(t) + " ＋ " + u + "×" + r + "^(n−1)，代入 n ＝ " + m + " 得 a_" + m + " ＝ " + fmtNum(ans) + "。"
            ],
            "一階線性遞迴 a_(n+1) ＝ r·a_n ＋ d（r ≠ 1）可藉不動點 t ＝ d/(1 − r) 化為等比數列 ⟨a_n − t⟩ 求解。",
            v + 2
          );
        } else {
          var k2 = (v - 1) / 2;
          var n = 6 + k2 + (s % 4);
          var a2 = 1 + ((k2 + s) % 3);
          var b2 = 1 + ((k2 * 2 + s) % 3);
          var c2 = 1 + ((k2 + s * 2) % 3);
          if (c2 * (n - 1) === b2 * n) c2 += 1;
          var S2 = (n * (n + 1) * (2 * n + 1)) / 6;
          var S1 = (n * (n + 1)) / 2;
          var ans2 = a2 * S2 + b2 * S1 + c2 * n;
          var w1 = a2 * S2 + b2 * S1 + c2;
          var w2 = a2 * ((n * (n + 1) * (2 * n + 3)) / 6) + b2 * S1 + c2 * n;
          var w3 = a2 * S2 + b2 * ((n * (n - 1)) / 2) + c2 * n;
          var termStr = fmtQuad(a2, b2, c2, "k");
          return packQ(
            id,
            "standard",
            false,
            "段考核心・Σ 平方和級數",
            tid,
            "求級數總和 Σ(k ＝ 1 到 " + n + ") (" + termStr + ") 的值為何？",
            String(ans2),
            "正確原因：拆項套用平方和、一次和與常數和公式，得 " + a2 + "×" + S2 + " ＋ " + b2 + "×" + S1 + " ＋ " + c2 + "×" + n + " ＝ " + ans2 + "。",
            [
              {
                text: String(w1),
                reason: "錯誤原因：計算常數項總和 Σ(" + c2 + ") 時忘記乘上項數 " + n + "，僅加了一次 " + c2 + "。"
              },
              {
                text: String(w2),
                reason: "錯誤原因：背錯平方和公式，將 n(n＋1)(2n＋1)/6 的 (2n＋1) 誤記成 (2n＋3)。"
              },
              {
                text: String(w3),
                reason: "錯誤原因：背錯自然數一次和公式，把 n(n＋1)/2 誤寫成 n(n−1)/2。"
              }
            ],
            [
              "步驟 1：依線性性質拆為 " + a2 + "Σk² ＋ " + b2 + "Σk ＋ Σ" + c2 + "（k ＝ 1 到 " + n + "）。",
              "步驟 2：代入公式：Σk² ＝ " + n + "×" + (n + 1) + "×" + (2 * n + 1) + "/6 ＝ " + S2 + "，Σk ＝ " + n + "×" + (n + 1) + "/2 ＝ " + S1 + "，Σ" + c2 + " ＝ " + c2 * n + "。",
              "步驟 3：加權加總得 " + a2 * S2 + " ＋ " + b2 * S1 + " ＋ " + c2 * n + " ＝ " + ans2 + "。"
            ],
            "基本級數求和公式：Σk ＝ n(n＋1)/2、Σk² ＝ n(n＋1)(2n＋1)/6、Σc ＝ cn（k 從 1 到 n）。",
            v + 2
          );
        }
      }
    },
    {
      templateId: "m1-2-u1-g3",
      unitId: "m1-2-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "分項對消裂項求和",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u1-g3";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var d = 2 + ((k + s) % 3);
          var start = 1 + (k % 2);
          var n = 8 + k * 2 + (s % 4);
          var A = function (idx) {
            return d * idx - (d - 1);
          };
          var B = function (idx) {
            return d * idx + 1;
          };
          var cnt = n - start + 1;
          var a0 = A(start);
          var bN = B(n);
          var aN = A(n);
          var ans = fmtFrac(cnt, a0 * bN);
          var d1 = fmtFrac(d * cnt, a0 * bN);
          var d2 = fmtFrac(cnt - 1, a0 * bN);
          var d3 = fmtFrac(cnt, a0 * aN);
          var firstTerm = "1/(" + a0 + "×" + B(start) + ")";
          var secondTerm = "1/(" + A(start + 1) + "×" + B(start + 1) + ")";
          var lastTerm = "1/(" + aN + "×" + bN + ")";
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・分項對消裂項求和 [超綱延伸]",
            tid,
            "利用分項對消法求分式級數 " + firstTerm + " ＋ " + secondTerm + " ＋ … ＋ " + lastTerm + " 的最簡分數值為何？",
            ans,
            "正確原因：每項分母差為 " + d + "，提出 1/" + d + " 裂項對消得 (1/" + d + ")(1/" + a0 + " − 1/" + bN + ") ＝ " + ans + "。",
            [
              {
                text: d1,
                reason: "錯誤原因：裂項時忘記提出分母差係數 1/" + d + "，誤將 1/(ab) 直接寫成 1/a − 1/b。"
              },
              {
                text: d2,
                reason: "錯誤原因：對消後分子頭尾相減誤少算 1 個公差步幅（項數少計 1 項）。"
              },
              {
                text: d3,
                reason: "錯誤原因：對消後尾項留錯成分母前因子 1/" + aN + "，而非最後一項的尾因子 1/" + bN + "。"
              }
            ],
            [
              "步驟 1：觀察每項兩因子皆相差 " + d + "，套用裂項公式 1/(a(a＋" + d + ")) ＝ (1/" + d + ")(1/a − 1/(a＋" + d + "))。",
              "步驟 2：展開相鄰項兩兩抵消，僅存頭項與尾項：S ＝ (1/" + d + ")(1/" + a0 + " − 1/" + bN + ")。",
              "步驟 3：通分化簡得 (1/" + d + ") × " + (bN - a0) + "/(" + a0 + "×" + bN + ") ＝ " + ans + "。"
            ],
            "分項對消公式：1/(a(a ＋ d)) ＝ (1/d)(1/a − 1/(a ＋ d))，首尾對消時務必保留外部係數 1/d。",
            v + 3
          );
        } else {
          var k2 = (v - 1) / 2;
          var p = 1 + ((k2 + s) % 3);
          var q = p + 3 + ((k2 * 2 + s) % 5);
          var aStart = p * p;
          var bEnd = q * q - 1;
          var ans2 = q - p;
          var t1 = "1/(√" + (aStart + 1) + " ＋ √" + aStart + ")";
          var t2 = "1/(√" + (aStart + 2) + " ＋ √" + (aStart + 1) + ")";
          var tLast = "1/(√" + (bEnd + 1) + " ＋ √" + bEnd + ")";
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・根式分項對消 [超綱延伸]",
            tid,
            "求根式級數 " + t1 + " ＋ " + t2 + " ＋ … ＋ " + tLast + " 的總和為何？",
            String(ans2),
            "正確原因：每項分母有理化為 √(k＋1) − √k，全部相加對消後僅留 √" + (bEnd + 1) + " − √" + aStart + " ＝ " + q + " − " + p + " ＝ " + ans2 + "。",
            [
              {
                text: String(ans2 - 1),
                reason: "錯誤原因：誤將尾項保留成 √" + bEnd + " 附近整數而少計 1 單位。"
              },
              {
                text: String(q + p),
                reason: "錯誤原因：對消後將頭尾兩項誤作相加 √" + (bEnd + 1) + " ＋ √" + aStart + " ＝ " + (q + p) + "。"
              },
              {
                text: String(q * q - p * p),
                reason: "錯誤原因：將頭尾分母數字直接相減 " + (bEnd + 1) + " − " + aStart + "，忘記開平方根。"
              }
            ],
            [
              "步驟 1：將通項有理化：1/(√(k＋1) ＋ √k) ＝ (√(k＋1) − √k) / ((k＋1) − k) ＝ √(k＋1) − √k。",
              "步驟 2：從 k ＝ " + aStart + " 累加至 k ＝ " + bEnd + "，中間相鄰根式全部一正一負消去。",
              "步驟 3：僅剩首尾兩項 √" + (bEnd + 1) + " − √" + aStart + " ＝ " + q + " − " + p + " ＝ " + ans2 + "。"
            ],
            "形如 1/(√(k＋d) ＋ √k) 的級數先有理化分母為 (√(k＋d) − √k)/d，再進行分項對消。",
            v + 3
          );
        }
      }
    },

    /* ========================================================================
       m1-2-u2 排列組合與機率 (3 組)
       ======================================================================== */
    {
      templateId: "m1-2-u2-g1",
      unitId: "m1-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "相鄰／不相鄰直線排列數",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u2-g1";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var pairs = [
            [3, 2],
            [4, 2],
            [3, 3],
            [4, 3],
            [5, 2],
            [3, 4]
          ];
          var scenes = [
            ["位男生", "位女生", "女生"],
            ["本不同數學書", "本不同英文書", "英文書"],
            ["位老師", "位學生", "學生"]
          ];
          var pr = pairs[(k + s) % pairs.length];
          var sc = scenes[(k + s) % scenes.length];
          var m = pr[0];
          var w = pr[1];
          var ans = fact(m + 1) * fact(w);
          var d1 = fact(m + 1);
          var d2 = fact(m + w);
          var d3 = fact(m) * fact(w);
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・捆綁法直線排列",
            tid,
            "將 " + m + " " + sc[0] + "與 " + w + " " + sc[1] + "排成一列，若要求這 " + w + " 個" + sc[2] + "必須完全相鄰，共有幾種排法？",
            ans + " 種",
            "正確原因：將 " + w + " 個" + sc[2] + "捆綁成 1 整體，與其餘 " + m + " 個共 " + (m + 1) + " 件排列得 " + (m + 1) + "!，再乘內部排列 " + w + "!，共 " + ans + " 種。",
            [
              {
                text: d1 + " 種",
                reason: "錯誤原因：將 " + w + " 個" + sc[2] + "綁成一體排列出 " + (m + 1) + "! 後，忘記乘以捆綁內部的 " + w + "! 排列數。"
              },
              {
                text: d2 + " 種",
                reason: "錯誤原因：未考慮相鄰限制，直接計算全部 " + (m + w) + " 件的全排列 (" + (m + w) + ")!。"
              },
              {
                text: d3 + " 種",
                reason: "錯誤原因：將其餘 " + m + " 件與該捆分開排得 " + m + "!×" + w + "!，忘記將該捆算入總排列物件數（應為 " + (m + 1) + "!）。"
              }
            ],
            [
              "步驟 1：套用「捆綁法」，將必須相鄰的 " + w + " 個" + sc[2] + "視為 1 個整體。",
              "步驟 2：此整體與另外 " + m + " 件共 " + (m + 1) + " 件作直線排列，有 " + (m + 1) + "! ＝ " + fact(m + 1) + " 種。",
              "步驟 3：捆綁內部的 " + w + " 件可互相交換順序，有 " + w + "! ＝ " + fact(w) + " 種；由乘法原理得 " + fact(m + 1) + " × " + fact(w) + " ＝ " + ans + " 種。"
            ],
            "相鄰排列採用「捆綁法」：先將相鄰物件視為單一元素計數排列，最後務必乘回捆綁內部的排列數。",
            v
          );
        } else {
          var k2 = (v - 1) / 2;
          var pairs2 = [
            [4, 2],
            [5, 2],
            [6, 2],
            [3, 3],
            [4, 3],
            [5, 3]
          ];
          var scenes2 = [
            ["位男生", "位女生", "女生"],
            ["盞黃燈", "盞不同編號紅燈", "紅燈"],
            ["名甲班同學", "名乙班同學", "乙班同學"]
          ];
          var pr2 = pairs2[(k2 + s) % pairs2.length];
          var sc2 = scenes2[(k2 + s) % scenes2.length];
          var m2 = pr2[0];
          var w2 = pr2[1];
          var ans2 = fact(m2) * perm(m2 + 1, w2);
          var wD1 = fact(m2) * comb(m2 + 1, w2);
          var wD2 = fact(m2) * perm(m2, w2);
          var wD3 = w2 >= 3 ? fact(m2 + w2) - fact(m2 + 1) * fact(w2) : fact(m2) * perm(m2 - 1, w2);
          var wD3Reason =
            w2 >= 3
              ? "錯誤原因：誤用「全排列 − 全部相鄰」(" + (m2 + w2) + "! − " + (m2 + 1) + "!·" + w2 + "!)，忽略了恰有 2 個相鄰的非法情形。"
              : "錯誤原因：只數中間內側 " + (m2 - 1) + " 個空隙而漏算左右兩端外側空隙，誤算成 " + m2 + "!×P(" + (m2 - 1) + "," + w2 + ")。";
          return packQ(
            id,
            "basic",
            false,
            "學測基礎・插空法直線排列",
            tid,
            "將 " + m2 + " " + sc2[0] + "與 " + w2 + " " + sc2[1] + "排成一列，若要求任意 2 個" + sc2[2] + "皆不得相鄰，共有幾種排法？",
            ans2 + " 種",
            "正確原因：先排 " + m2 + " 件得 " + m2 + "!，產生 " + (m2 + 1) + " 個空隙，再選入 " + w2 + " 個" + sc2[2] + "排列得 P(" + (m2 + 1) + "," + w2 + ")，共 " + ans2 + " 種。",
            [
              {
                text: wD1 + " 種",
                reason: "錯誤原因：插空選位置時誤用組合 C(" + (m2 + 1) + "," + w2 + ")，忘記這 " + w2 + " 個" + sc2[2] + "彼此相異須再排列。"
              },
              {
                text: wD2 + " 種",
                reason: "錯誤原因：空隙個數少算 1 個，誤用 P(" + m2 + "," + w2 + ") 而非 P(" + (m2 + 1) + "," + w2 + ")。"
              },
              {
                text: wD3 + " 種",
                reason: wD3Reason
              }
            ],
            [
              "步驟 1：套用「插空法」，先將無限制的 " + m2 + " 件排成一列，有 " + m2 + "! ＝ " + fact(m2) + " 種。",
              "步驟 2：此 " + m2 + " 件之間及左右兩端共形成 " + (m2 + 1) + " 個互不相鄰的空隙。",
              "步驟 3：從 " + (m2 + 1) + " 個空隙挑出 " + w2 + " 個依序排入" + sc2[2] + "，有 P(" + (m2 + 1) + "," + w2 + ") ＝ " + perm(m2 + 1, w2) + " 種，總計 " + ans2 + " 種。"
            ],
            "完全不相鄰問題採用「插空法」：先排其餘 m 件產生 m ＋ 1 個空隙，再將不相鄰的 w 件依序插入。",
            v
          );
        }
      }
    },
    {
      templateId: "m1-2-u2-g2",
      unitId: "m1-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "隔板法整數解與二項式係數",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u2-g2";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var vars = 3 + ((k + s) % 2);
          var N = 7 + k + (s % 4);
          if (N === 2 * vars) N += 1;
          var isNonNeg = k % 2 === 0;
          var varExpr = vars === 3 ? "x ＋ y ＋ z ＝ " + N : "x ＋ y ＋ z ＋ w ＝ " + N;
          if (isNonNeg) {
            var ans = comb(N + vars - 1, vars - 1);
            var d1 = comb(N - 1, vars - 1);
            var d2 = comb(N + vars, vars - 1);
            var d3 = comb(N + vars - 1, vars);
            return packQ(
              id,
              "standard",
              false,
              "段考核心・重複組合與隔板法",
              tid,
              "求方程式 " + varExpr + " 的「非負整數解」共有幾組？",
              ans + " 組",
              "正確原因：非負整數解個數等於重複組合 H(" + vars + ", " + N + ") ＝ C(" + (N + vars - 1) + ", " + (vars - 1) + ") ＝ " + ans + " 組。",
              [
                {
                  text: d1 + " 組",
                  reason: "錯誤原因：誤套用正整數解公式 C(" + (N - 1) + ", " + (vars - 1) + ")，未允許變數為 0。"
                },
                {
                  text: d2 + " 組",
                  reason: "錯誤原因：隔板數多算 1 個，誤計為 C(" + (N + vars) + ", " + (vars - 1) + ")。"
                },
                {
                  text: d3 + " 組",
                  reason: "錯誤原因：組合數下方誤填變數個數 " + vars + " 而非隔板個數 " + (vars - 1) + "。"
                }
              ],
              [
                "步驟 1：非負整數解允許各變數為 0，等價於將 " + N + " 個相同球與 " + (vars - 1) + " 支隔板排成一列。",
                "步驟 2：總位置數為 " + N + " ＋ (" + vars + " − 1) ＝ " + (N + vars - 1) + "，任選 " + (vars - 1) + " 個位置放隔板。",
                "步驟 3：組數為 C(" + (N + vars - 1) + ", " + (vars - 1) + ") ＝ " + ans + " 組。"
              ],
              "k 元一次方程式總和為 N 的非負整數解組數為 H(k, N) ＝ C(N ＋ k − 1, k − 1)；正整數解組數為 C(N − 1, k − 1)。",
              v + 1
            );
          } else {
            var ansP = comb(N - 1, vars - 1);
            var dp1 = comb(N + vars - 1, vars - 1);
            var dp2 = comb(N, vars - 1);
            var dp3 = comb(N - 1, vars);
            return packQ(
              id,
              "standard",
              false,
              "段考核心・重複組合與隔板法",
              tid,
              "求方程式 " + varExpr + " 的「正整數解」共有幾組？",
              ansP + " 組",
              "正確原因：正整數解須先各分 1 單位（或從 " + (N - 1) + " 個內部空隙選 " + (vars - 1) + " 處插板），得 C(" + (N - 1) + ", " + (vars - 1) + ") ＝ " + ansP + " 組。",
              [
                {
                  text: dp1 + " 組",
                  reason: "錯誤原因：誤套用非負整數解公式 H(" + vars + ", " + N + ") ＝ C(" + (N + vars - 1) + ", " + (vars - 1) + ")。"
                },
                {
                  text: dp2 + " 組",
                  reason: "錯誤原因：把 " + N + " 個 1 之間的內部空隙數誤算成 " + N + "（正確應為 " + (N - 1) + "）。"
                },
                {
                  text: dp3 + " 組",
                  reason: "錯誤原因：隔板數應為變數個數減 1 即 " + (vars - 1) + "，誤寫成 C(" + (N - 1) + ", " + vars + ")。"
                }
              ],
              [
                "步驟 1：正整數解要求每個變數至少為 1，相當於在 " + N + " 個 1 排成一列所產生的 " + (N - 1) + " 個內部空隙插入 " + (vars - 1) + " 支隔板。",
                "步驟 2：方法數為 C(" + (N - 1) + ", " + (vars - 1) + ")。",
                "步驟 3：計算得 C(" + (N - 1) + ", " + (vars - 1) + ") ＝ " + ansP + " 組。"
              ],
              "正整數解可先對每個變數各扣 1 轉為非負整數解，公式為 C(N − 1, k − 1)。",
              v + 1
            );
          }
        } else {
          var k2 = (v - 1) / 2;
          var n = 5 + ((k2 + s) % 3);
          var r = 2 + ((k2 + s * 2) % 3);
          if (2 * r === n) r += 1;
          if (r >= n) r = n - 1;
          var a = 2 + ((k2 + s) % 2);
          var bAbs = a === 2 ? 1 + ((k2 + s * 2) % 2) * 2 : 1 + ((k2 + s * 2) % 2);
          if (bAbs === a) bAbs = 1;
          var b = k2 % 2 === 0 ? -bAbs : bAbs;
          var cnr = comb(n, r);
          var ans2 = cnr * Math.pow(a, r) * Math.pow(b, n - r);
          var w1 = cnr * Math.pow(a, n - r) * Math.pow(b, r);
          var w2 = b < 0 ? -ans2 : cnr * a * b;
          var w3 = Math.pow(a, r) * Math.pow(b, n - r);
          var binStr = "(" + fmtLin(a, b, "x") + ")^" + n;
          return packQ(
            id,
            "standard",
            false,
            "學測常考・二項式定理",
            tid,
            "求二項式 " + binStr + " 展開式中，x^" + r + " 項的係數為何？",
            fmtNum(ans2),
            "正確原因：通項為 C(" + n + "," + r + ")(" + a + "x)^" + r + "(" + fmtNum(b) + ")^" + (n - r) + "，係數為 " + cnr + "×" + Math.pow(a, r) + "×(" + fmtNum(Math.pow(b, n - r)) + ") ＝ " + fmtNum(ans2) + "。",
            [
              {
                text: fmtNum(w1),
                reason: "錯誤原因：兩項次方配對顛倒，將 " + a + " 取 " + (n - r) + " 次方、將 " + fmtNum(b) + " 取 " + r + " 次方。"
              },
              {
                text: fmtNum(w2),
                reason: b < 0
                  ? "錯誤原因：計算 (" + fmtNum(b) + ")^" + (n - r) + " 時正負號判錯，導致整體係數變號。"
                  : "錯誤原因：乘上 C(" + n + "," + r + ") 後忘記對底數係數 " + a + " 與 " + b + " 各自取次方。"
              },
              {
                text: fmtNum(w3),
                reason: "錯誤原因：只算出係數次方積 " + a + "^" + r + "×(" + fmtNum(b) + ")^" + (n - r) + "，忘記乘上組合數 C(" + n + "," + r + ") ＝ " + cnr + "。"
              }
            ],
            [
              "步驟 1：套用二項式展開通項：T ＝ C(" + n + ", " + r + ")·(" + a + "x)^" + r + "·(" + fmtNum(b) + ")^(" + n + "−" + r + ")。",
              "步驟 2：計算各因子：C(" + n + ", " + r + ") ＝ " + cnr + "，" + a + "^" + r + " ＝ " + Math.pow(a, r) + "，(" + fmtNum(b) + ")^" + (n - r) + " ＝ " + fmtNum(Math.pow(b, n - r)) + "。",
              "步驟 3：相乘得 x^" + r + " 項係數為 " + fmtNum(ans2) + "。"
            ],
            "二項式 (ax ＋ b)^n 展開式中 x^r 項的係數為 C(n, r)·a^r·b^(n−r)，務必留意 b 的負號次方奇偶性。",
            v + 1
          );
        }
      }
    },
    {
      templateId: "m1-2-u2-g3",
      unitId: "m1-2-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "古典機率、條件機率與貝氏抽球",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u2-g3";
        var id = makeId(tid, v, s);
        if (v % 2 === 0) {
          var k = v / 2;
          var R = 3 + ((k + s) % 6);
          var B = 2 + ((k * 2 + s) % 5);
          var ans = fmtFrac(R - 1, R - 1 + 2 * B);
          var d1 = fmtFrac(R * (R - 1), (R + B) * (R + B - 1));
          var d2 = fmtFrac(R - 1, R + B - 1);
          var d3 = fmtFrac(R, R + 2 * B);
          var totalC = comb(R + B, 2);
          var rrC = comb(R, 2);
          var atLeast1 = totalC - comb(B, 2);
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・條件機率抽球 [超綱延伸]",
            tid,
            "一袋中有 " + R + " 顆紅球與 " + B + " 顆藍球（每球被抽中機率均等）。今自袋中一次隨機取出 2 球（不放回），在已知「至少有 1 顆紅球」的條件下，求 2 球皆為紅球的條件機率為何？",
            ans,
            "正確原因：至少一紅的方法數為 C(" + (R + B) + ",2) − C(" + B + ",2) ＝ " + atLeast1 + "，兩球皆紅為 C(" + R + ",2) ＝ " + rrC + "，條件機率為 " + rrC + "/" + atLeast1 + " ＝ " + ans + "。",
            [
              {
                text: d1,
                reason: "錯誤原因：未縮小樣本空間至條件事件，直接算無條件機率 C(" + R + ",2)/C(" + (R + B) + ",2) ＝ " + d1 + "。"
              },
              {
                text: d2,
                reason: "錯誤原因：誤把「至少 1 顆紅球」當成「指定第一球為紅球」，直接算第二球也是紅球的機率 (" + (R - 1) + ")/(" + (R + B - 1) + ")。"
              },
              {
                text: d3,
                reason: "錯誤原因：誤以放回抽樣計算，將條件機率寫成 " + R + "²/(" + R + "²＋2×" + R + "×" + B + ") ＝ " + d3 + "。"
              }
            ],
            [
              "步驟 1：設事件 A 為「兩球皆紅」，事件 B 為「至少 1 球為紅」；因 A ⊂ B，故 n(A ∩ B) ＝ n(A) ＝ C(" + R + ", 2) ＝ " + rrC + "。",
              "步驟 2：利用反面扣去兩球皆藍：n(B) ＝ C(" + (R + B) + ", 2) − C(" + B + ", 2) ＝ " + totalC + " − " + comb(B, 2) + " ＝ " + atLeast1 + "。",
              "步驟 3：條件機率 P(A | B) ＝ n(A ∩ B)/n(B) ＝ " + rrC + "/" + atLeast1 + " ＝ " + ans + "。"
            ],
            "條件機率 P(A | B) ＝ P(A ∩ B)/P(B)；注意「至少一紅」不等價於「指定第一球為紅」，樣本空間較大。",
            v + 2
          );
        } else {
          var k2 = (v - 1) / 2;
          var T1 = 4 + ((k2 + s) % 3) * 2;
          var T2 = T1 + 2 + (k2 % 2) * 2;
          var r1 = 1 + ((k2 + s) % 3);
          if (r1 >= T1) r1 = T1 - 1;
          var r2 = r1 + 1 + ((k2 + s * 2) % 2);
          if (r2 >= T2) r2 = T2 - 1;
          if (r1 * T2 === r2 * T1) r2 = r2 + 1 < T2 ? r2 + 1 : r2 - 1;
          var numA = r1 * T2;
          var numB = r2 * T1;
          var denAll = numA + numB;
          var ans2 = fmtFrac(numA, denAll);
          var w1 = fmtFrac(r1, r1 + r2);
          var w2 = fmtFrac(numB, denAll);
          var w3 = fmtFrac(r1, 2 * T1);
          if (w1 === w2) {
            r2 = r2 + 1 < T2 ? r2 + 1 : 1;
            numB = r2 * T1;
            denAll = numA + numB;
            ans2 = fmtFrac(numA, denAll);
            w1 = fmtFrac(r1, r1 + r2);
            w2 = fmtFrac(numB, denAll);
          }
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・貝氏抽球模型 [超綱延伸]",
            tid,
            "甲袋有 " + r1 + " 紅 " + (T1 - r1) + " 白（共 " + T1 + " 球），乙袋有 " + r2 + " 紅 " + (T2 - r2) + " 白（共 " + T2 + " 球）。今等機率任選一袋再隨機抽 1 球，已知抽出為紅球，求此紅球來自甲袋的機率為何？",
            ans2,
            "正確原因：由貝氏定理，P(甲|紅) ＝ [(1/2)(" + r1 + "/" + T1 + ")] / [(1/2)(" + r1 + "/" + T1 + ") ＋ (1/2)(" + r2 + "/" + T2 + ")] ＝ " + numA + "/" + denAll + " ＝ " + ans2 + "。",
            [
              {
                text: w1,
                reason: "錯誤原因：忽略甲、乙兩袋總球數不同（" + T1 + " 球 vs. " + T2 + " 球），直接將紅球數相除得 " + r1 + "/(" + r1 + "＋" + r2 + ")。"
              },
              {
                text: w2,
                reason: "錯誤原因：分子誤代乙袋抽中紅球的機率，算成此球來自乙袋的後驗機率 P(乙|紅)。"
              },
              {
                text: w3,
                reason: "錯誤原因：僅算出聯合機率 P(甲∩紅) ＝ (1/2)×(" + r1 + "/" + T1 + ") ＝ " + w3 + "，忘記除以全機率 P(紅)。"
              }
            ],
            [
              "步驟 1：計算各袋抽中紅球的條件機率：P(紅|甲) ＝ " + r1 + "/" + T1 + "，P(紅|乙) ＝ " + r2 + "/" + T2 + "。",
              "步驟 2：選袋機率均為 1/2，依全機率公式得 P(紅) ＝ (1/2)(" + r1 + "/" + T1 + " ＋ " + r2 + "/" + T2 + ") ＝ " + fmtFrac(denAll, 2 * T1 * T2) + "。",
              "步驟 3：套用貝氏定理得 P(甲|紅) ＝ P(甲∩紅)/P(紅) ＝ (" + r1 + "/" + T1 + ")/(" + r1 + "/" + T1 + " ＋ " + r2 + "/" + T2 + ") ＝ " + numA + "/" + denAll + " ＝ " + ans2 + "。"
            ],
            "貝氏定理（逆向條件機率）：當兩袋球數不同時，不可直接混合球數相除，須先計算各自條件機率再以先驗機率加權。",
            v + 2
          );
        }
      }
    },

    /* ========================================================================
       m1-2-u3 數據分析與三角比 (3 組)
       ======================================================================== */
    {
      templateId: "m1-2-u3-g1",
      unitId: "m1-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "線性變換後平均數與標準差",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u3-g1";
        var id = makeId(tid, v, s);
        var aSign = (v + s) % 2 === 0 ? -1 : 1;
        var aAbs = 2 + ((v + s) % 4);
        var a = aSign * aAbs;
        var muX = 12 + ((v * 3 + s * 2) % 15);
        var sigX = 3 + ((v + s * 2) % 5);
        var b = aSign < 0 ? 80 + ((v * 5 + s * 3) % 25) : 5 + ((v * 4 + s * 3) % 18);
        var muY = a * muX + b;
        var sigY = aAbs * sigX;
        var d2Sig = aSign < 0 ? a * sigX : aAbs * aAbs * sigX;
        if (sigY + b === d2Sig) {
          b += 3;
          muY = a * muX + b;
        }
        var transStr = "Y ＝ " + fmtLin(a, b, "X");
        var ans = "平均數 " + fmtNum(muY) + "，標準差 " + sigY;
        return packQ(
          id,
          "basic",
          false,
          "學測基礎・數據線性變換",
          tid,
          "已知某組數據 X 的算術平均數 μ_X ＝ " + muX + "、標準差 σ_X ＝ " + sigX + "。今將每筆數據依線性公式 " + transStr + " 轉換為新數據 Y，則 Y 的平均數與標準差分別為何？",
          ans,
          "正確原因：平均數隨平移與伸縮變換得 μ_Y ＝ " + fmtNum(a) + "×" + muX + " ＋ " + b + " ＝ " + fmtNum(muY) + "；標準差不受平移影響且須取絕對值得 σ_Y ＝ |" + fmtNum(a) + "|×" + sigX + " ＝ " + sigY + "。",
          [
            {
              text: "平均數 " + fmtNum(muY) + "，標準差 " + (sigY + b),
              reason: "錯誤原因：誤以為平移常數 ＋" + b + " 也會直接加在標準差上，忽略整體平移不改變資料離散程度。"
            },
            {
              text: "平均數 " + fmtNum(muY) + "，標準差 " + fmtNum(d2Sig),
              reason: aSign < 0
                ? "錯誤原因：標準差恆非負，乘上負倍率 " + fmtNum(a) + " 時忘記取絕對值 |" + fmtNum(a) + "|。"
                : "錯誤原因：混淆標準差與變異數的伸縮性質，誤把倍率平方 " + aAbs + "² ＝ " + aAbs * aAbs + " 乘到標準差上。"
            },
            {
              text: "平均數 " + fmtNum(a * muX) + "，標準差 " + sigY,
              reason: "錯誤原因：計算新平均數 μ_Y 時只乘了倍率 " + fmtNum(a) + "，忘記加上平移常數 " + b + "。"
            }
          ],
          [
            "步驟 1：套用平均數線性性質：μ_Y ＝ a·μ_X ＋ b ＝ (" + fmtNum(a) + ")×" + muX + " ＋ " + b + " ＝ " + fmtNum(muY) + "。",
            "步驟 2：套用標準差線性性質（平移不影響離散度且標準差非負）：σ_Y ＝ |a|·σ_X ＝ |" + fmtNum(a) + "|×" + sigX + " ＝ " + sigY + "。",
            "步驟 3：因此新數據 Y 的平均數為 " + fmtNum(muY) + "、標準差為 " + sigY + "。"
          ],
          "若 Y ＝ aX ＋ b，則 μ_Y ＝ a·μ_X ＋ b、σ_Y ＝ |a|·σ_X（變異數為 a²·σ_X²）。",
          v + 3
        );
      }
    },
    {
      templateId: "m1-2-u3-g2",
      unitId: "m1-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "相關係數與迴歸直線預測值",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u3-g2";
        var id = makeId(tid, v, s);
        var sigPairs = [
          [5, 10],
          [10, 5],
          [4, 8],
          [8, 4],
          [5, 15],
          [10, 20]
        ];
        var rPool = [0.8, -0.8, 0.6, -0.6, 0.5, -0.5];
        var sp = sigPairs[(v + s) % sigPairs.length];
        var sigX = sp[0];
        var sigY = sp[1];
        var rVal = rPool[(v * 2 + s) % rPool.length];
        var muX = 40 + ((v * 3 + s * 2) % 21);
        var muY = 60 + ((v * 4 + s * 3) % 21);
        var baseDx = sigY === 15 ? 30 : sigX === 4 || sigY === 4 ? 16 : 20;
        var dx = ((v + s) % 3 === 0 ? -1 : 1) * baseDx;
        var x0 = muX + dx;
        var m = rVal * (sigY / sigX);
        var ans = muY + m * dx;
        var d1 = muY + rVal * (sigX / sigY) * dx;
        var d2 = muY + rVal * dx;
        var d3 = muY - m * dx;
        return packQ(
          id,
          "standard",
          false,
          "學測常考・迴歸直線預測值",
          tid,
          "已知兩變數 X、Y 的平均數分別為 μ_X ＝ " + muX + "、μ_Y ＝ " + muY + "，標準差分別為 σ_X ＝ " + sigX + "、σ_Y ＝ " + sigY + "，相關係數 r ＝ " + fmtNum(rVal) + "。利用 Y 對 X 的最適（迴歸）直線，預測當 X ＝ " + x0 + " 時的 Y 值為何？",
          fmtNum(ans),
          "正確原因：迴歸斜率 m ＝ r(σ_Y/σ_X) ＝ " + fmtNum(rVal) + "×(" + sigY + "/" + sigX + ") ＝ " + fmtNum(m) + "，代入點斜式得 ŷ ＝ " + muY + " ＋ (" + fmtNum(m) + ")×(" + fmtNum(dx) + ") ＝ " + fmtNum(ans) + "。",
          [
            {
              text: fmtNum(d1),
              reason: "錯誤原因：迴歸直線斜率公式記反，誤把 r(σ_Y/σ_X) 寫成 r(σ_X/σ_Y) ＝ " + fmtNum(rVal * (sigX / sigY)) + "。"
            },
            {
              text: fmtNum(d2),
              reason: "錯誤原因：誤將相關係數 r ＝ " + fmtNum(rVal) + " 直接當作迴歸直線斜率，忘記乘上標準差比值 σ_Y/σ_X。"
            },
            {
              text: fmtNum(d3),
              reason: "錯誤原因：計算偏移量 x₀ − μ_X ＝ " + fmtNum(dx) + " 或相關係數正負號時符號寫反。"
            }
          ],
          [
            "步驟 1：求 Y 對 X 的迴歸直線斜率：m ＝ r·(σ_Y/σ_X) ＝ (" + fmtNum(rVal) + ")×(" + sigY + "/" + sigX + ") ＝ " + fmtNum(m) + "。",
            "步驟 2：迴歸直線必過重心 (μ_X, μ_Y) ＝ (" + muX + ", " + muY + ")，方程式為 y − " + muY + " ＝ " + fmtNum(m) + "(x − " + muX + ")。",
            "步驟 3：代入 x ＝ " + x0 + "（偏移量 x − μ_X ＝ " + fmtNum(dx) + "），得預測值 ŷ ＝ " + muY + " ＋ (" + fmtNum(m * dx) + ") ＝ " + fmtNum(ans) + "。"
          ],
          "Y 對 X 的最小平方迴歸直線必通過平均中心 (μ_X, μ_Y)，其方程式為 y − μ_Y ＝ r(σ_Y/σ_X)(x − μ_X)。",
          v
        );
      }
    },
    {
      templateId: "m1-2-u3-g3",
      unitId: "m1-2-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "正餘弦定理、海龍公式與內接四邊形",
      defaultCount: 12,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "m1-2-u3-g3";
        var id = makeId(tid, v, s);
        var mode = v % 3;
        var idx = Math.floor(v / 3);
        if (mode === 0) {
          var tris = [
            { b: 3, c: 8, a: 7, deg: 60 },
            { b: 5, c: 8, a: 7, deg: 60 },
            { b: 3, c: 5, a: 7, deg: 120 },
            { b: 7, c: 15, a: 13, deg: 60 },
            { b: 7, c: 8, a: 13, deg: 120 },
            { b: 8, c: 15, a: 13, deg: 60 }
          ];
          var tr = tris[(idx + s) % tris.length];
          var sc = 1 + ((idx + s) % 3);
          var b = tr.b * sc;
          var c = tr.c * sc;
          var a = tr.a * sc;
          var ans = fmtRad3Frac(a, 3);
          var d1 = fmtRad3Frac(2 * a, 3);
          var d2 = fmtRad3Frac(a, 2);
          var d3 = fmtFrac(a, 2);
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・正餘弦與外接圓 [超綱延伸]",
            tid,
            "在 △ABC 中，已知兩邊長 b ＝ " + b + "、c ＝ " + c + "，夾角 ∠A ＝ " + tr.deg + "°，求 △ABC 的外接圓半徑 R 為何？",
            ans,
            "正確原因：由餘弦定理得對邊 a ＝ " + a + "，再由正弦定理 2R ＝ a/sin" + tr.deg + "° ＝ " + a + "/(√3/2)，解得 R ＝ " + ans + "。",
            [
              {
                text: d1,
                reason: "錯誤原因：套用正弦定理 a/sinA ＝ 2R 後直接寫出外接圓直徑 2R ＝ " + d1 + "，忘記除以 2。"
              },
              {
                text: d2,
                reason: "錯誤原因：將公式 R ＝ a/(2 sinA) 誤算成 a·sinA ＝ " + a + "×(√3/2) ＝ " + d2 + "。"
              },
              {
                text: d3,
                reason: "錯誤原因：求得對邊 a ＝ " + a + " 後直接除以 2，遺漏正弦值 sin" + tr.deg + "° ＝ √3/2。"
              }
            ],
            [
              "步驟 1：由餘弦定理計算對邊 a² ＝ b² ＋ c² − 2bc·cos" + tr.deg + "° ＝ " + b * b + " ＋ " + c * c + (tr.deg === 60 ? " − " : " ＋ ") + b * c + " ＝ " + a * a + "，故 a ＝ " + a + "。",
              "步驟 2：套用正弦定理 2R ＝ a / sin" + tr.deg + "° ＝ " + a + " / (√3/2) ＝ " + d1 + "。",
              "步驟 3：兩邊同除以 2 得外接圓半徑 R ＝ " + ans + "。"
            ],
            "餘弦定理 a² ＝ b² ＋ c² − 2bc·cosA 與正弦定理 a/sinA ＝ 2R 常聯用求解邊長與外接圓半徑。",
            v + 1
          );
        } else if (mode === 1) {
          var herons = [
            { a: 13, b: 14, c: 15, area: 84 },
            { a: 5, b: 12, c: 13, area: 30 },
            { a: 7, b: 24, c: 25, area: 84 },
            { a: 10, b: 17, c: 21, area: 84 },
            { a: 13, b: 20, c: 21, area: 126 },
            { a: 15, b: 20, c: 25, area: 150 }
          ];
          var h = herons[(idx + s) % herons.length];
          var sc2 = 1 + ((idx + s * 2) % 3);
          var a2 = h.a * sc2;
          var b2 = h.b * sc2;
          var c2 = h.c * sc2;
          var semi = (a2 + b2 + c2) / 2;
          var area = h.area * sc2 * sc2;
          var prod = a2 * b2 * c2;
          var ans2 = fmtFrac(prod, 4 * area);
          var w1 = fmtFrac(prod, 2 * area);
          var w2 = fmtFrac(area, semi);
          var w3 = fmtFrac(prod, area);
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・海龍公式與外接圓 [超綱延伸]",
            tid,
            "已知 △ABC 的三邊長分別為 " + a2 + "、" + b2 + "、" + c2 + "，利用海龍公式與面積關係求其外接圓半徑 R 為何？",
            ans2,
            "正確原因：半周長 s ＝ " + semi + "，海龍面積 Δ ＝ " + area + "，故外接圓半徑 R ＝ abc/(4Δ) ＝ " + prod + "/" + 4 * area + " ＝ " + ans2 + "。",
            [
              {
                text: w1,
                reason: "錯誤原因：誤把外接圓半徑公式分母記成 2Δ（算得外接圓直徑 2R ＝ " + w1 + "），正確分母應為 4Δ。"
              },
              {
                text: w2,
                reason: "錯誤原因：套用公式 Δ/s ＝ " + w2 + "，誤將外接圓半徑與內切圓半徑公式混淆。"
              },
              {
                text: w3,
                reason: "錯誤原因：公式 abc/(4Δ) 漏寫分母係數 4，直接計算 abc/Δ ＝ " + w3 + "。"
              }
            ],
            [
              "步驟 1：計算半周長 s ＝ (" + a2 + " ＋ " + b2 + " ＋ " + c2 + ")/2 ＝ " + semi + "。",
              "步驟 2：套用海龍公式得面積 Δ ＝ √(" + semi + "×" + (semi - a2) + "×" + (semi - b2) + "×" + (semi - c2) + ") ＝ " + area + "。",
              "步驟 3：由 Δ ＝ abc/(4R) 反推外接圓半徑 R ＝ (" + a2 + "×" + b2 + "×" + c2 + ")/(4×" + area + ") ＝ " + ans2 + "。"
            ],
            "海龍公式 Δ ＝ √(s(s−a)(s−b)(s−c)) 結合外接圓面積公式 Δ ＝ abc/(4R)，可直接由三邊求得 R ＝ abc/(4Δ)。",
            v + 1
          );
        } else {
          var quads = [
            { a: 3, b: 8, c: 3, d: 5, ac: 7 },
            { a: 5, b: 8, c: 3, d: 5, ac: 7 },
            { a: 7, b: 15, c: 7, d: 8, ac: 13 },
            { a: 8, b: 15, c: 7, d: 8, ac: 13 },
            { a: 5, b: 21, c: 5, d: 16, ac: 19 },
            { a: 16, b: 21, c: 5, d: 16, ac: 19 }
          ];
          var qd = quads[(idx + s) % quads.length];
          var sc3 = 1 + ((idx + s) % 3);
          var a3 = qd.a * sc3;
          var b3 = qd.b * sc3;
          var c3 = qd.c * sc3;
          var d3 = qd.d * sc3;
          var ac = qd.ac * sc3;
          var dWrong1 = String(ac * ac);
          var dWrong2 = fmtSqrt(a3 * a3 + b3 * b3);
          var dWrong3 = fmtSqrt(a3 * a3 + b3 * b3 + a3 * b3);
          return packQ(
            id,
            "advanced",
            true,
            "學測素養・圓內接四邊形餘弦 [超綱延伸]",
            tid,
            "圓內接四邊形 ABCD 之四邊長依序為 AB ＝ " + a3 + "、BC ＝ " + b3 + "、CD ＝ " + c3 + "、DA ＝ " + d3 + "，利用對角互補與餘弦定理求對角線 AC 的長度為何？",
            String(ac),
            "正確原因：因 ∠B ＋ ∠D ＝ 180° 得 cosD ＝ −cosB，聯立兩側餘弦定理解得 cosB ＝ 1/2，代回得 AC ＝ √(" + a3 + "²＋" + b3 + "²−" + a3 * b3 + ") ＝ " + ac + "。",
            [
              {
                text: dWrong1,
                reason: "錯誤原因：算出 AC² ＝ " + ac * ac + " 後忘記開平方根，直接填作對角線長度。"
              },
              {
                text: dWrong2,
                reason: "錯誤原因：誤以為圓內接四邊形內角必為直角 90°，直接對 AB、BC 套用畢氏定理 √(" + a3 + "²＋" + b3 + "²)。"
              },
              {
                text: dWrong3,
                reason: "錯誤原因：求出 cosB ＝ 1/2 後，代入餘弦定理時把 −2ab·cosB 誤算成 ＋2ab·cosB。"
              }
            ],
            [
              "步驟 1：圓內接四邊形對角互補，故 ∠D ＝ 180° − ∠B，得 cosD ＝ −cosB。",
              "步驟 2：對 △ABC 與 △CDA 分別用餘弦定理表 AC²：" + a3 + "² ＋ " + b3 + "² − 2(" + a3 + ")(" + b3 + ")cosB ＝ " + c3 + "² ＋ " + d3 + "² ＋ 2(" + c3 + ")(" + d3 + ")cosB，解得 cosB ＝ 1/2。",
              "步驟 3：代回得 AC² ＝ " + a3 * a3 + " ＋ " + b3 * b3 + " − " + a3 * b3 + " ＝ " + ac * ac + "，開方得 AC ＝ " + ac + "。"
            ],
            "圓內接四邊形滿足對角互補（cosD ＝ −cosB），在共用對角線的兩三角形套用餘弦定理即可先消去對角線求出角度餘弦。",
            v + 1
          );
        }
      }
    }
  ];

  var staticByUnit = {
    "m1-1-u1": [
      {
        id: "m1-1-u1-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "108課綱素養・循環小數",
        stem: "超市生鮮部門將進口水果單價換算後，系統顯示為純循環小數 0.272727…（即 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mn>0.</mn><mover><mn>27</mn><mo>‾</mo></mover></math>）萬元。若將此循環小數化為最簡分數 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi>q</mi><mi>p</mi></mfrac></math>（其中 p、q 為互質正整數），則 p ＋ q 的值為何？",
        options: [
          { label: "A", text: "14" },
          { label: "B", text: "126" },
          { label: "C", text: "13" },
          { label: "D", text: "11" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：設 x ＝ 0.272727…，兩邊同乘 100 得 100x ＝ 27.272727…。",
            "步驟 2：兩式相減得 99x ＝ 27，故 x ＝ 27/99 ＝ 3/11（約去公因數 9）。",
            "步驟 3：因 3 與 11 互質，得 p ＝ 11、q ＝ 3，所求 p ＋ q ＝ 11 ＋ 3 ＝ 14。"
          ],
          conceptBasis: "純循環小數化分數：循環節有 k 位數時，分母為 k 個 9，再化為最簡分數。",
          optionAnalysis: {
            A: "正確：27/99 約分為最簡分數 3/11，分子與分母之和為 3 ＋ 11 ＝ 14。",
            B: "錯誤：直接計算 27 ＋ 99 ＝ 126，忽略題目要求「最簡分數（p、q 互質）」。",
            C: "錯誤：誤將純循環小數的分母當作 90，算成 27/90 ＝ 3/10 而誤得 13。",
            D: "錯誤：僅取化簡後的分母 p ＝ 11，忘記加上分子 q ＝ 3。"
          }
        }
      },
      {
        id: "m1-1-u1-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活建模・絕對值不等式",
        stem: "冷鏈物流貨車的車廂溫度 T（單位：°C）須同時滿足主感測器溫控條件 |T − 4| ≤ 3 與防凍警報解除條件 |T − 1| ≥ 2。請問車廂合法運作的溫度 T 範圍為何？",
        options: [
          { label: "A", text: "1 ≤ T ≤ 7" },
          { label: "B", text: "3 ≤ T ≤ 7" },
          { label: "C", text: "1 ≤ T ≤ 3" },
          { label: "D", text: "−1 ≤ T ≤ 7" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：解 |T − 4| ≤ 3 得 −3 ≤ T − 4 ≤ 3，即 1 ≤ T ≤ 7。",
            "步驟 2：解 |T − 1| ≥ 2 得 T − 1 ≤ −2 或 T − 1 ≥ 2，即 T ≤ −1 或 T ≥ 3。",
            "步驟 3：取兩不等式解集合的交集，得 3 ≤ T ≤ 7。"
          ],
          conceptBasis: "絕對值幾何意義：|x − a| ≤ r 代表閉區間 [a − r, a ＋ r]；|x − a| ≥ r 代表兩側射線，同時成立時取交集。",
          optionAnalysis: {
            A: "錯誤：僅滿足第一個溫控條件 |T − 4| ≤ 3，未與防凍條件取交集。",
            B: "正確：[1, 7] 與 (−∞, −1] ∪ [3, ∞) 之交集恰為 3 ≤ T ≤ 7。",
            C: "錯誤：誤將 |T − 1| ≥ 2 解成 |T − 1| ≤ 2（−1 ≤ T ≤ 3），導致交集變成 1 ≤ T ≤ 3。",
            D: "錯誤：誤將兩條件取聯集區間的邊界拼接，未驗證 T ＝ 0 時不滿足兩條件。"
          }
        }
      },
      {
        id: "m1-1-u1-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "工程素養・雙重根號化簡",
        stem: "光學實驗室量測一片矩形濾鏡的對角線長為 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mrow><mn>11</mn><mo>−</mo><mn>2</mn><msqrt><mn>24</mn></msqrt></mrow></msqrt></math> 公分。若將此長度化簡為 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msqrt><mi>a</mi></msqrt><mo>−</mo><msqrt><mi>b</mi></msqrt></math>（其中 a ＞ b ＞ 0 且 a、b 為正整數），則 a² ＋ b² 的值為何？",
        options: [
          { label: "A", text: "65" },
          { label: "B", text: "55" },
          { label: "C", text: "73" },
          { label: "D", text: "121" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：利用雙重根號公式 √((a ＋ b) − 2√(ab)) ＝ √a − √b（a ＞ b ＞ 0）。",
            "步驟 2：尋找兩正整數使 a ＋ b ＝ 11 且 ab ＝ 24，解得 a ＝ 8、b ＝ 3。",
            "步驟 3：檢驗 (√8 − √3)² ＝ 8 ＋ 3 − 2√24 ＝ 11 − 2√24 且 √8 ＞ √3，故 a² ＋ b² ＝ 8² ＋ 3² ＝ 64 ＋ 9 ＝ 73。"
          ],
          conceptBasis: "雙重根號化簡核心：將根號內湊成完全平方式 (√a ± √b)² ＝ (a ＋ b) ± 2√(ab)，減號時須確保 √a ＞ √b。",
          optionAnalysis: {
            A: "錯誤：誤找滿足 a ＋ b ＝ 11 的 7 與 4（7 × 4 ＝ 28 ≠ 24），算得 49 ＋ 16 ＝ 65。",
            B: "錯誤：算出 a ＝ 8、b ＝ 3 後，誤求 a² − b² ＝ 64 − 9 ＝ 55。",
            C: "正確：a ＝ 8、b ＝ 3 同時滿足和為 11、積為 24，故 a² ＋ b² ＝ 73。",
            D: "錯誤：誤把 (a ＋ b)² ＝ 11² ＝ 121 當作 a² ＋ b²，忘記減去 2ab。"
          }
        }
      },
      {
        id: "m1-1-u1-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "最佳化建模・算幾不等式",
        stem: "農夫欲沿著一面既有水泥牆圍出一個矩形育苗區，並在內部加設一道與寬平行的分隔網，共需使用 3 段寬（各長 x 公尺）與 1 段長（長 y 公尺），如總圍網長度固定為 60 公尺（即 3x ＋ y ＝ 60）。請問此矩形育苗區的最大總面積為多少平方公尺？",
        options: [
          { label: "A", text: "450" },
          { label: "B", text: "225" },
          { label: "C", text: "600" },
          { label: "D", text: "300" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：由題意知 3x ＋ y ＝ 60（x ＞ 0, y ＞ 0），欲求面積 A ＝ xy 的最大值。",
            "步驟 2：對正數 3x 與 y 套用算幾不等式：(3x ＋ y)/2 ≥ √(3xy)，代入得 30 ≥ √(3xy)。",
            "步驟 3：兩邊平方得 3xy ≤ 900，即 xy ≤ 300；當 3x ＝ y ＝ 30（x ＝ 10, y ＝ 30）時等號成立，最大面積為 300 平方公尺。"
          ],
          conceptBasis: "算幾不等式：當正數和定值時，乘積有最大值，且發生於參與平均的各項相等之時。",
          optionAnalysis: {
            A: "錯誤：遺漏中間分隔網，誤列成 2x ＋ y ＝ 60，得出 2xy ≤ 900、xy ≤ 450。",
            B: "錯誤：未利用既有的水泥牆，誤列成四邊全圍 2x ＋ 2y ＝ 60，得出 xy ≤ 225。",
            C: "錯誤：平方後誤把 30² ＝ 900 除以 3/2 而得 600。",
            D: "正確：3x ＋ y ＝ 60 配合算幾不等式得 3xy ≤ 900，最大面積為 300 平方公尺。"
          }
        }
      },
      {
        id: "m1-1-u1-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "學測跨科素養・常用對數",
        stem: "地震學中，芮氏規模 M 與釋放能量 E（單位：焦耳）的經驗公式為 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>log</mi><mn>10</mn></msub><mi>E</mi><mo>=</mo><mn>4.8</mn><mo>+</mo><mn>1.5</mn><mi>M</mi></math>。若甲地震規模為 6.2、乙地震規模為 4.8，已知 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msup><mn>10</mn><mn>0.1</mn></msup><mo>≈</mo><mn>1.26</mn></math>，則甲地震釋放的能量約為乙地震的幾倍？",
        options: [
          { label: "A", text: "126 倍" },
          { label: "B", text: "25 倍" },
          { label: "C", text: "12.6 倍" },
          { label: "D", text: "1260 倍" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：將甲、乙兩地震代入公式並相減：log₁₀(E甲) − log₁₀(E乙) ＝ 1.5(6.2 − 4.8) ＝ 1.5 × 1.4 ＝ 2.1。",
            "步驟 2：由對數減法性質得 log₁₀(E甲 / E乙) ＝ 2.1，因此 E甲 / E乙 ＝ 10^2.1。",
            "步驟 3：拆解指數得 10^2.1 ＝ 10² × 10^0.1 ≈ 100 × 1.26 ＝ 126 倍。"
          ],
          conceptBasis: "常用對數與指數轉換：log₁₀(E₁/E₂) ＝ log₁₀ E₁ − log₁₀ E₂，將倍數比轉化為規模差的線性運算。",
          optionAnalysis: {
            A: "正確：規模差 1.4 乘上係數 1.5 得指數差 2.1，10^2.1 ≈ 100 × 1.26 ＝ 126 倍。",
            B: "錯誤：漏乘規模係數 1.5，直接計算 10^1.4 ≈ 25 倍。",
            C: "錯誤：將 10² 誤當成 10¹，少乘一個 10 倍。",
            D: "錯誤：將 10² 誤當成 10³，多乘一個 10 倍。"
          }
        }
      },
      {
        id: "m1-1-u1-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "最佳化建模・三元算幾 [超綱延伸]",
        stem: "[超綱延伸] 某工廠欲打造一個容積為 27 立方公尺、底面為正方形（底邊長 x 公尺、高 h 公尺）的無蓋長方體儲水槽。已知底面每平方公尺造價 2000 元，四個側面每平方公尺造價 1000 元，請問此儲水槽的最低總造價為多少元？",
        options: [
          { label: "A", text: "48000 元" },
          { label: "B", text: "54000 元" },
          { label: "C", text: "36000 元" },
          { label: "D", text: "60000 元" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：由容積 x²h ＝ 27 得 h ＝ 27/x²。總造價 C ＝ 2000x² ＋ 1000(4xh) ＝ 2000x² ＋ 108000/x。",
            "步驟 2：為消去變數 x，將 108000/x 均分為兩項，套用三元算幾不等式：C ＝ 2000x² ＋ 54000/x ＋ 54000/x ≥ 3 × ∛(2000x² · 54000/x · 54000/x)。",
            "步驟 3：計算立方根內常數：2000 × 54000² ＝ 8 × 729 × 10⁹ ＝ (18000)³，故 C ≥ 3 × 18000 ＝ 54000 元（當 2000x² ＝ 54000/x 即 x ＝ 3, h ＝ 3 時成立）。"
          ],
          conceptBasis: "[超綱延伸] 三元算幾不等式 (a＋b＋c)/3 ≥ ∛(abc)：拆項使變數次數相消，且三項相等時取得最小值。",
          optionAnalysis: {
            A: "錯誤：誤將底面造價也當成 1000 元/平方公尺而算錯最低值。",
            B: "正確：拆成 2000x² ＋ 54000/x ＋ 54000/x，在 x ＝ 3, h ＝ 3 時達最低造價 54000 元。",
            C: "錯誤：只計算四個側面的造價 36000 元，遺漏底面造價 18000 元。",
            D: "錯誤：代入非最佳尺寸（如 x ＝ 2 或 x ＝ 4）估算而非真正極小值。"
          }
        }
      }
    ],
    "m1-1-u2": [
      {
        id: "m1-1-u2-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "工程幾何・垂直直線",
        stem: "市政公園在坐標平面上沿直線 L₁：2x − 5y ＋ 10 ＝ 0 鋪設無障礙坡道，工程師欲設置一條垂直於 L₁ 且通過入口 P(2, −1) 的排水溝直線 L₂，則 L₂ 的方程式為何？",
        options: [
          { label: "A", text: "2x − 5y − 9 ＝ 0" },
          { label: "B", text: "5x − 2y − 12 ＝ 0" },
          { label: "C", text: "5x ＋ 2y − 8 ＝ 0" },
          { label: "D", text: "2x ＋ 5y ＋ 1 ＝ 0" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：直線 L₁：2x − 5y ＋ 10 ＝ 0 的斜率為 m₁ ＝ 2/5。",
            "步驟 2：因 L₂ ⊥ L₁，故 L₂ 斜率 m₂ ＝ −5/2，可設方程式為 5x ＋ 2y ＝ k。",
            "步驟 3：代入點 P(2, −1) 得 k ＝ 5(2) ＋ 2(−1) ＝ 8，故 L₂：5x ＋ 2y − 8 ＝ 0。"
          ],
          conceptBasis: "垂直直線法向量正交：與 ax ＋ by ＋ c ＝ 0 垂直之直線可速設為 bx − ay ＋ k ＝ 0。",
          optionAnalysis: {
            A: "錯誤：寫成與 L₁ 平行的直線方程式，而非垂直直線。",
            B: "錯誤：交換係數 2 與 5 後忘記將其中一項變號，導致斜率為 5/2（非 −5/2）。",
            C: "正確：斜率乘積 (2/5)(−5/2) ＝ −1 且通過 (2, −1)。",
            D: "錯誤：僅將中間符號變號而未交換 x、y 係數，斜率為 −2/5。"
          }
        }
      },
      {
        id: "m1-1-u2-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活建模・圓到直線最短距離",
        stem: "廣場設計圖中，圓形噴水池的方程式為 (x − 3)² ＋ (y ＋ 1)² ＝ 4，旁有一條筆直人行道 L：3x ＋ 4y − 20 ＝ 0。請問噴水池邊緣到人行道 L 的最短距離為何？",
        options: [
          { label: "A", text: "3" },
          { label: "B", text: "5" },
          { label: "C", text: "2" },
          { label: "D", text: "1" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：由標準式讀取圓心 O(3, −1) 與半徑 r ＝ √4 ＝ 2。",
            "步驟 2：計算圓心 O 到直線 L 的距離 d ＝ |3(3) ＋ 4(−1) − 20| / √(3² ＋ 4²) ＝ |−15| / 5 ＝ 3。",
            "步驟 3：因 d ＞ r（圓與直線相離），圓周到直線的最短距離為 d − r ＝ 3 − 2 ＝ 1。"
          ],
          conceptBasis: "圓外一直線與圓上點的最短距離為 d(O, L) − r，最長距離為 d(O, L) ＋ r。",
          optionAnalysis: {
            A: "錯誤：求出的是圓心到直線的距離 d ＝ 3，忘記扣除噴水池半徑 r ＝ 2。",
            B: "錯誤：算成 d ＋ r ＝ 5，這是圓周上點到直線的最長距離而非最短距離。",
            C: "錯誤：誤將半徑 r ＝ 2 當作答案。",
            D: "正確：最短距離為 d − r ＝ 3 − 2 ＝ 1。"
          }
        }
      },
      {
        id: "m1-1-u2-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "工程應用・圓與直線弦長",
        stem: "一地下圓形排水涵洞之截面圓方程式為 x² ＋ y² − 4x ＋ 6y − 12 ＝ 0，某時刻水面所在直線為 3x − 4y ＋ 2 ＝ 0。請問水面在涵洞截面上所截出的弦長為何？",
        options: [
          { label: "A", text: "6" },
          { label: "B", text: "3" },
          { label: "C", text: "8" },
          { label: "D", text: "4" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：配方化為標準式 (x − 2)² ＋ (y ＋ 3)² ＝ 4 ＋ 9 ＋ 12 ＝ 25，得圓心 O(2, −3)、半徑 r ＝ 5。",
            "步驟 2：圓心 O 到水面直線之弦心距 d ＝ |3(2) − 4(−3) ＋ 2| / √(3² ＋ (−4)²) ＝ 20 / 5 ＝ 4。",
            "步驟 3：由畢氏定理得半弦長為 √(r² − d²) ＝ √(25 − 16) ＝ 3，故總弦長為 2 × 3 ＝ 6。"
          ],
          conceptBasis: "弦長公式：L ＝ 2√(r² − d²)，先配方找圓心與半徑，再求弦心距 d。",
          optionAnalysis: {
            A: "正確：r ＝ 5、d ＝ 4，半弦長為 3，全弦長為 2 × 3 ＝ 6。",
            B: "錯誤：算出半弦長 3 後忘記乘以 2。",
            C: "錯誤：將弦心距 d ＝ 4 乘以 2 當成弦長。",
            D: "錯誤：直接將弦心距 d ＝ 4 填作答案。"
          }
        }
      },
      {
        id: "m1-1-u2-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "航海定位・過圓外一點切線段長",
        stem: "海域雷達圖上，圓形警戒區的範圍為 (x − 1)² ＋ (y − 2)² ＝ 9。一艘船位於 P(5, 5)，從船隻位置向警戒區邊界作兩條切線，切點為 A、B，則切線段 PA 的長度為何？",
        options: [
          { label: "A", text: "5" },
          { label: "B", text: "4" },
          { label: "C", text: "√34" },
          { label: "D", text: "16" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：圓心 O(1, 2)、半徑 r ＝ 3。計算船隻到圓心距離的平方 OP² ＝ (5 − 1)² ＋ (5 − 2)² ＝ 16 ＋ 9 ＝ 25。",
            "步驟 2：因切線 PA 垂直於半徑 OA，△OAP 為直角三角形（∠OAP ＝ 90°）。",
            "步驟 3：切線段長 PA ＝ √(OP² − r²) ＝ √(25 − 9) ＝ √16 ＝ 4。"
          ],
          conceptBasis: "圓外一點 P 至圓之切線段長公式：√(OP² − r²) ＝ √(將 P 代入圓方程式左側之值)。",
          optionAnalysis: {
            A: "錯誤：算出的是船隻到圓心的距離 OP ＝ 5，未扣除半徑平方。",
            B: "正確：PA ＝ √(25 − 9) ＝ 4。",
            C: "錯誤：畢氏定理誤把減號寫成加號，算成 √(25 ＋ 9) ＝ √34。",
            D: "錯誤：算出 PA² ＝ 16 後忘記開平方根。"
          }
        }
      },
      {
        id: "m1-1-u2-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "學測整合・圓上斜率極值",
        stem: "若實數 x、y 滿足圓方程式 (x − 2)² ＋ y² ＝ 1，則比值 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mfrac><mi>y</mi><mi>x</mi></mfrac></math> 的最大值為何？",
        options: [
          { label: "A", text: "√3" },
          { label: "B", text: "1/2" },
          { label: "C", text: "√3/3" },
          { label: "D", text: "1" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：令 k ＝ y/x，幾何意義為原點 O(0, 0) 與圓上動點 P(x, y) 連線 kx − y ＝ 0 的斜率。",
            "步驟 2：直線與圓有交點之條件為圓心 (2, 0) 到直線距離 d ≤ r，即 |2k − 0| / √(k² ＋ 1) ≤ 1。",
            "步驟 3：兩邊平方得 4k² ≤ k² ＋ 1 ⇒ 3k² ≤ 1 ⇒ −√3/3 ≤ k ≤ √3/3，故最大值為 √3/3。"
          ],
          conceptBasis: "代數比值幾何化：y/x 視為過原點直線之斜率，利用圓與直線相切條件 d ＝ r 求斜率極值。",
          optionAnalysis: {
            A: "錯誤：切線與 x 軸夾角 θ 滿足 sin θ ＝ 1/2（θ ＝ 30°），誤把 cot 30° ＝ √3 當成 tan 30°。",
            B: "錯誤：將 sin 30° ＝ 1/2 誤當作直線斜率 tan 30°。",
            C: "正確：相切時 3k² ＝ 1，最大斜率為 k ＝ tan 30° ＝ √3/3。",
            D: "錯誤：誤取圓上最高點 (2, 1) 與 (1, 0) 之估算值而非切點斜率。"
          }
        }
      },
      {
        id: "m1-1-u2-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "軌跡幾何・阿波羅尼斯圓 [超綱延伸]",
        stem: "[超綱延伸] 平面上有兩座訊號基地台 A(0, 0) 與 B(6, 0)，若行動接收器 P(x, y) 滿足距離比 PA ＝ 2 PB，則所有符合條件的 P 點所形成的軌跡圓，其圓心坐標與半徑分別為何？",
        options: [
          { label: "A", text: "圓心 (4, 0)、半徑 4" },
          { label: "B", text: "圓心 (8, 0)、半徑 16" },
          { label: "C", text: "圓心 (6, 0)、半徑 2" },
          { label: "D", text: "圓心 (8, 0)、半徑 4" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：由 PA ＝ 2 PB 兩邊平方得 x² ＋ y² ＝ 4[(x − 6)² ＋ y²]。",
            "步驟 2：展開整理：x² ＋ y² ＝ 4x² − 48x ＋ 144 ＋ 4y² ⇒ 3x² ＋ 3y² − 48x ＋ 144 ＝ 0 ⇒ x² ＋ y² − 16x ＋ 48 ＝ 0。",
            "步驟 3：配方得 (x − 8)² ＋ y² ＝ 64 − 48 ＝ 16，故圓心為 (8, 0)、半徑為 √16 ＝ 4。"
          ],
          conceptBasis: "[超綱延伸] 阿波羅尼斯圓：平面上到兩定點距離比為定值 k（k ≠ 1）的動點軌跡為一圓，直徑兩端即內分點與外分點。",
          optionAnalysis: {
            A: "錯誤：誤將線段 AB 上滿足 2:1 的內分點 (4, 0) 當成圓心，實際上內分點 (4, 0) 與外分點 (12, 0) 是直徑兩端。",
            B: "錯誤：配方得 (x − 8)² ＋ y² ＝ 16 後忘記對 16 開平方根。",
            C: "錯誤：誤以為圓心就在基地台 B(6, 0) 上。",
            D: "正確：軌跡方程式為 (x − 8)² ＋ y² ＝ 4²，圓心 (8, 0)、半徑 4。"
          }
        }
      }
    ],
    "m1-1-u3": [
      {
        id: "m1-1-u3-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "108課綱基礎・餘式定理",
        stem: "已知多項式 f(x) ＝ 2x³ − 5x² ＋ ax − 7 除以 (x − 2) 的餘式為 3，則實數 a 的值為何？",
        options: [
          { label: "A", text: "7" },
          { label: "B", text: "−7" },
          { label: "C", text: "4" },
          { label: "D", text: "14" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：由餘式定理知，f(x) 除以 (x − 2) 的餘式即為 f(2)。",
            "步驟 2：代入 x ＝ 2：f(2) ＝ 2(8) − 5(4) ＋ 2a − 7 ＝ 16 − 20 ＋ 2a − 7 ＝ 2a − 11。",
            "步驟 3：令 2a − 11 ＝ 3，解得 2a ＝ 14，故 a ＝ 7。"
          ],
          conceptBasis: "餘式定理：多項式 f(x) 除以一次式 (x − c) 所得餘式恆等於函數值 f(c)。",
          optionAnalysis: {
            A: "正確：2a − 11 ＝ 3 解得 a ＝ 7。",
            B: "錯誤：移項計算 16 − 20 − 7 時符號顛倒，導致解出負值。",
            C: "錯誤：將 2a − 11 ＝ 3 誤算成 2a ＝ 11 − 3 ＝ 8 而得 a ＝ 4。",
            D: "錯誤：求出 2a ＝ 14 後忘記除以 2。"
          }
        }
      },
      {
        id: "m1-1-u3-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測高頻・除法原理與二次除式",
        stem: "已知多項式 f(x) 除以 (x − 1) 餘 5，除以 (x ＋ 2) 餘 −4，則 f(x) 除以 (x − 1)(x ＋ 2) 的餘式為何？",
        options: [
          { label: "A", text: "3x − 2" },
          { label: "B", text: "3x ＋ 2" },
          { label: "C", text: "−3x ＋ 8" },
          { label: "D", text: "x ＋ 4" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：除式 (x − 1)(x ＋ 2) 為二次式，故設餘式為一次式 r(x) ＝ ax ＋ b，f(x) ＝ (x − 1)(x ＋ 2)q(x) ＋ ax ＋ b。",
            "步驟 2：由題意 f(1) ＝ 5 且 f(−2) ＝ −4，代入得聯立方程：a ＋ b ＝ 5、−2a ＋ b ＝ −4。",
            "步驟 3：兩式相減得 3a ＝ 9 ⇒ a ＝ 3，代回得 b ＝ 2，故餘式為 3x ＋ 2。"
          ],
          conceptBasis: "除法原理：除以二次式所得餘式次數小於 2，可設為 ax ＋ b 並代入除式兩根聯立求解。",
          optionAnalysis: {
            A: "錯誤：代入 x ＝ 1 得 1 ≠ 5，常數項符號錯誤。",
            B: "正確：r(1) ＝ 5 且 r(−2) ＝ −4，完全符合兩餘式條件。",
            C: "錯誤：相減消去 b 時正負號計算錯誤，導致斜率為負。",
            D: "錯誤：僅滿足 f(1) ＝ 5，但 f(−2) ＝ 2 ≠ −4。"
          }
        }
      },
      {
        id: "m1-1-u3-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "108課綱核心・三次函數對稱中心",
        stem: "設三次函數 f(x) ＝ x³ − 6x² ＋ 14x − 5，若將其改寫為以對稱中心為原點的標準式 f(x) ＝ (x − h)³ ＋ p(x − h) ＋ k，則函數圖形在對稱中心附近的一次近似直線方程式為何？",
        options: [
          { label: "A", text: "y ＝ 2x − 5" },
          { label: "B", text: "y ＝ 14x − 5" },
          { label: "C", text: "y ＝ 2x ＋ 3" },
          { label: "D", text: "y ＝ −2x ＋ 11" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：三次函數 ax³ ＋ bx² ＋ cx ＋ d 的對稱中心橫坐標為 h ＝ −b/(3a) ＝ −(−6)/3 ＝ 2。",
            "步驟 2：展開 (x − 2)³ ＝ x³ − 6x² ＋ 12x − 8，比較 f(x) ＝ x³ − 6x² ＋ 14x − 5 可得 f(x) ＝ (x − 2)³ ＋ 2x ＋ 3 ＝ (x − 2)³ ＋ 2(x − 2) ＋ 7。",
            "步驟 3：當 x 十分接近 2 時，(x − 2)³ 趨近於 0，故一次近似直線為 y ＝ 2(x − 2) ＋ 7 ＝ 2x ＋ 3。"
          ],
          conceptBasis: "三次函數平移標準式 f(x) ＝ a(x − h)³ ＋ p(x − h) ＋ k：對稱中心為 (h, k)，在 x ＝ h 附近的一次近似直線即為 y ＝ p(x − h) ＋ k。",
          optionAnalysis: {
            A: "錯誤：算出斜率 p ＝ 2 後，誤將原函數常數項 −5 直接當作截距。",
            B: "錯誤：直接擷取原多項式的一次項與常數項 14x − 5，這是 x ＝ 0 附近而非對稱中心 x ＝ 2 附近的一次近似。",
            C: "正確：化為 (x − 2)³ ＋ 2(x − 2) ＋ 7 後，一次近似直線為 y ＝ 2x ＋ 3。",
            D: "錯誤：誤將斜率 p 變號為 −2。"
          }
        }
      },
      {
        id: "m1-1-u3-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "易錯陷阱・高次不等式偶次重根",
        stem: "解多項式不等式 (x − 5)²(x ＋ 2)(x − 3) ≤ 0，請問滿足此不等式的整數解總共有幾個？",
        options: [
          { label: "A", text: "6 個" },
          { label: "B", text: "4 個" },
          { label: "C", text: "5 個" },
          { label: "D", text: "7 個" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：因 (x − 5)² ≥ 0 恆成立，當 x ＝ 5 時左式等於 0，滿足「≤ 0」，故 x ＝ 5 為孤立解。",
            "步驟 2：當 x ≠ 5 時，(x − 5)² ＞ 0，不等式等價於 (x ＋ 2)(x − 3) ≤ 0，解得 −2 ≤ x ≤ 3。",
            "步驟 3：區間 [−2, 3] 內的整數有 −2, −1, 0, 1, 2, 3 共 6 個，再加上孤立解 x ＝ 5，總計 7 個整數解。"
          ],
          conceptBasis: "高次不等式「奇穿偶不穿」與等號檢驗：遇 ≤ 或 ≥ 時，偶次重根雖不改變符號，但本身必使等號成立，絕不可遺漏。",
          optionAnalysis: {
            A: "錯誤：約去 (x − 5)² 後僅解 −2 ≤ x ≤ 3 得 6 個整數，遺漏孤立重根 x ＝ 5。",
            B: "錯誤：忘記「≤」包含端點 −2 與 3，且也漏掉 x ＝ 5。",
            C: "錯誤：計算區間整數個數時少算了 0 或端點。",
            D: "正確：包含 −2, −1, 0, 1, 2, 3 以及孤立解 5，共 7 個整數解。"
          }
        }
      },
      {
        id: "m1-1-u3-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "跨觀念陷阱・二次多項式恆正",
        stem: "某文創市集評估商品調價參數 x 時，建立風險安全指標函數 g(x) ＝ (k − 1)x² ＋ 2(k − 1)x ＋ 3。若要求對「所有實數 x」皆滿足 g(x) ＞ 0，則實數 k 的範圍為何？",
        options: [
          { label: "A", text: "1 ＜ k ＜ 4" },
          { label: "B", text: "1 ≤ k ＜ 4" },
          { label: "C", text: "k ＞ 4" },
          { label: "D", text: "1 ≤ k ≤ 4" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：先檢驗領導係數為 0 的退化情形：當 k ＝ 1 時，g(x) ＝ 3 ＞ 0 對所有實數 x 恆成立，故 k ＝ 1 符合條件。",
            "步驟 2：當 k ≠ 1 時，g(x) 為二次函數，欲恆正須滿足開口向上 (k − 1 ＞ 0) 且判別式 Δ ＜ 0。",
            "步驟 3：Δ ＝ 4(k − 1)² − 12(k − 1) ＝ 4(k − 1)(k − 4) ＜ 0，解得 1 ＜ k ＜ 4。合併步驟 1 得 1 ≤ k ＜ 4。"
          ],
          conceptBasis: "含參數多項式恆正判別：必須分「退化為常數／一次式」與「真正二次式（a ＞ 0 且 Δ ＜ 0）」兩類討論。",
          optionAnalysis: {
            A: "錯誤：漏掉領導係數為 0（k ＝ 1）時退化為常數函數 g(x) ＝ 3 ＞ 0 的合法解。",
            B: "正確：涵蓋退化情形 k ＝ 1 與二次函數恆正區間 1 ＜ k ＜ 4，合為 1 ≤ k ＜ 4。",
            C: "錯誤：將判別式條件誤寫成 Δ ＞ 0，導致圖形與 x 軸有兩交點而非恆正。",
            D: "錯誤：當 k ＝ 4 時 g(x) ＝ 3(x ＋ 1)²，在 x ＝ −1 處等於 0，不滿足嚴格大於 0。"
          }
        }
      },
      {
        id: "m1-1-u3-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "代數對稱式・三次韋達定理 [超綱延伸]",
        stem: "[超綱延伸] 設三次方程式 x³ − 4x² ＋ 2x ＋ 5 ＝ 0 的三個複數根為 α、β、γ，則 α² ＋ β² ＋ γ² 的值為何？",
        options: [
          { label: "A", text: "16" },
          { label: "B", text: "20" },
          { label: "C", text: "12" },
          { label: "D", text: "14" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：由三次方程式根與係數關係（韋達定理）得：α ＋ β ＋ γ ＝ 4，αβ ＋ βγ ＋ γα ＝ 2。",
            "步驟 2：利用三項和平方公式：α² ＋ β² ＋ γ² ＝ (α ＋ β ＋ γ)² − 2(αβ ＋ βγ ＋ γα)。",
            "步驟 3：代入數值：4² − 2(2) ＝ 16 − 4 ＝ 12。"
          ],
          conceptBasis: "[超綱延伸] 三次多項式韋達定理：ax³ ＋ bx² ＋ cx ＋ d ＝ 0 之三根滿足 Σ α ＝ −b/a、Σ αβ ＝ c/a、αβγ ＝ −d/a。",
          optionAnalysis: {
            A: "錯誤：直接算成 (α ＋ β ＋ γ)² ＝ 16，忘記扣除兩倍兩兩乘積和。",
            B: "錯誤：將公式中的減號誤寫為加號，算成 16 ＋ 4 ＝ 20。",
            C: "正確：16 − 2 × 2 ＝ 12。",
            D: "錯誤：扣除交叉項時忘記乘以係數 2，算成 16 − 2 ＝ 14。"
          }
        }
      }
    ],
    "m1-2-u1": [
      {
        id: "m1-2-u1-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活應用・等差級數",
        stem: "音樂廳觀眾席採扇形階梯設計，第 1 排有 18 個座位，之後每往後一排都比前一排多 3 個座位。若此廳共有 12 排座位，則總座位數為多少個？",
        options: [
          { label: "A", text: "396" },
          { label: "B", text: "432" },
          { label: "C", text: "207" },
          { label: "D", text: "414" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：首項 a₁ ＝ 18、公差 d ＝ 3、項數 n ＝ 12。",
            "步驟 2：第 12 排座位數 a₁₂ ＝ 18 ＋ (12 − 1) × 3 ＝ 18 ＋ 33 ＝ 51。",
            "步驟 3：總座位數 S₁₂ ＝ 12 × (18 ＋ 51) / 2 ＝ 6 × 69 ＝ 414 個。"
          ],
          conceptBasis: "等差級數求和公式：Sₙ ＝ n(a₁ ＋ aₙ)/2 ＝ n[2a₁ ＋ (n − 1)d]/2。",
          optionAnalysis: {
            A: "錯誤：第 12 排誤算成 18 ＋ 10 × 3 ＝ 48，得出 6 × 66 ＝ 396。",
            B: "錯誤：第 12 排誤算成 18 ＋ 12 × 3 ＝ 54，得出 6 × 72 ＝ 432。",
            C: "錯誤：公式分母誤除以 4（或將結果再除以 2），得 207。",
            D: "正確：a₁₂ ＝ 51，S₁₂ ＝ 12 × (18 ＋ 51) / 2 ＝ 414。"
          }
        }
      },
      {
        id: "m1-2-u1-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "財務建模・定期定額複利",
        stem: "小敏每年「年初」固定存入銀行 10000 元，年利率為 2%，每年複利計息一次。已知 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msup><mn>1.02</mn><mn>10</mn></msup><mo>≈</mo><mn>1.219</mn></math>，請問第 10 年「年底」時，小敏帳戶內的本利和約為多少元？",
        options: [
          { label: "A", text: "111690 元" },
          { label: "B", text: "109500 元" },
          { label: "C", text: "121900 元" },
          { label: "D", text: "102000 元" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：因在每年年初存入，第 1 筆計息 10 年得 10000(1.02)¹⁰，…，第 10 筆計息 1 年得 10000(1.02)。",
            "步驟 2：此為首項 10000(1.02) ＝ 10200、公比 1.02、共 10 項之等比級數。",
            "步驟 3：本利和 S ＝ 10200 × (1.02¹⁰ − 1) / (1.02 − 1) ≈ 10200 × 0.219 / 0.02 ＝ 510000 × 0.219 ＝ 111690 元。"
          ],
          conceptBasis: "定期定額複利（期初年金）：每一期投入金額依留存年數各自複利，總和構成等比級數。",
          optionAnalysis: {
            A: "正確：期初存入之首項為 10000 × 1.02 ＝ 10200，總本利和約 111690 元。",
            B: "錯誤：誤以「年底存入」公式計算（首項 10000），少乘一次 1.02 而得 109500 元。",
            C: "錯誤：誤把全部 10 萬元都在第 1 年年初一次存入，算成 100000 × 1.219 ＝ 121900 元。",
            D: "錯誤：僅計算全部本金加計單年利息，未計複利。"
          }
        }
      },
      {
        id: "m1-2-u1-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "資訊建模・階差遞迴數列",
        stem: "某樹狀資料結構依層級擴增，第 1 層有 a₁ ＝ 2 個節點，且每新增一層皆滿足遞迴關係 aₙ ＝ aₙ₋₁ ＋ 2n（n ≥ 2）。請問第 10 層的節點數 a₁₀ 為何？",
        options: [
          { label: "A", text: "92" },
          { label: "B", text: "110" },
          { label: "C", text: "112" },
          { label: "D", text: "100" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：以累加法展開遞迴式：a₁₀ − a₁ ＝ (a₂ − a₁) ＋ (a₃ − a₂) ＋ … ＋ (a₁₀ − a₉)。",
            "步驟 2：代入差值 2k（k ＝ 2 到 10）：a₁₀ ＝ 2 ＋ 2(2 ＋ 3 ＋ … ＋ 10)。",
            "步驟 3：因 2 ＋ 3 ＋ … ＋ 10 ＝ 9 × (2 ＋ 10) / 2 ＝ 54，故 a₁₀ ＝ 2 ＋ 2 × 54 ＝ 110。"
          ],
          conceptBasis: "階差型遞迴 aₙ − aₙ₋₁ ＝ f(n)：透過逐項相加消去中間項（累加法）求一般項。",
          optionAnalysis: {
            A: "錯誤：累加時只加到 k ＝ 9（漏掉最後一項 2 × 10 ＝ 20？或算成 2＋2×45＝92）。",
            B: "正確：a₁₀ ＝ 2 ＋ 2(54) ＝ 110（亦對應公式 aₙ ＝ n(n ＋ 1)）。",
            C: "錯誤：將求和起點誤從 k ＝ 1 算起，多加了一次 2 × 1 ＝ 2。",
            D: "錯誤：誤以為一般項為 n² ＝ 100。"
          }
        }
      },
      {
        id: "m1-2-u1-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "108課綱核心・Σ 裂項相消",
        stem: "計算有限級數 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mn>19</mn></munderover><mfrac><mn>1</mn><mrow><mi>k</mi><mo>(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow></mfrac></math> 的精確值為何？",
        options: [
          { label: "A", text: "18/19" },
          { label: "B", text: "20/21" },
          { label: "C", text: "19/20" },
          { label: "D", text: "1/20" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：將一般項做部分分式拆解：1/[k(k ＋ 1)] ＝ 1/k − 1/(k ＋ 1)。",
            "步驟 2：展開求和：(1/1 − 1/2) ＋ (1/2 − 1/3) ＋ … ＋ (1/19 − 1/20)。",
            "步驟 3：相鄰正負項全數抵銷，僅剩頭尾兩項：1 − 1/20 ＝ 19/20。"
          ],
          conceptBasis: "分項對消（望遠鏡級數）：將通項改寫為 f(k) − f(k ＋ 1)，展開後中間項相消。",
          optionAnalysis: {
            A: "錯誤：誤將終止項當成 1/19 而算出 1 − 1/19 ＝ 18/19。",
            B: "錯誤：誤以為上限為 k ＝ 20 而算出 20/21。",
            C: "正確：消去中間項後餘 1 − 1/20 ＝ 19/20。",
            D: "錯誤：僅保留最末項 1/20，忘記以首項 1 減去。"
          }
        }
      },
      {
        id: "m1-2-u1-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "生醫建模・一階線性遞迴",
        stem: "病患每 6 小時固定服用 40 毫克藥劑，在兩次服藥間隔內體內殘留藥量會代謝掉 50%（僅剩 50%）。設第 n 次服藥後瞬間體內藥量為 aₙ 毫克，已知 a₁ ＝ 40 且 aₙ₊₁ ＝ 0.5 aₙ ＋ 40，則一般項 aₙ 的表達式為何？",
        options: [
          { label: "A", text: "40(1 − (1/2)ⁿ)" },
          { label: "B", text: "80(1 − (1/2)ⁿ⁻¹)" },
          { label: "C", text: "40 ＋ 40(1/2)ⁿ" },
          { label: "D", text: "80(1 − (1/2)ⁿ)" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：先求穩態平衡點 c，令 c ＝ 0.5c ＋ 40，解得 c ＝ 80。",
            "步驟 2：將遞迴式改寫為等比形式：aₙ₊₁ − 80 ＝ 0.5(aₙ − 80)，首項為 a₁ − 80 ＝ −40。",
            "步驟 3：故 aₙ − 80 ＝ −40(1/2)ⁿ⁻¹ ＝ −80(1/2)ⁿ，移項得 aₙ ＝ 80(1 − (1/2)ⁿ)。代入 n ＝ 1 得 40、n ＝ 2 得 60，完全吻合。"
          ],
          conceptBasis: "一階線性遞迴 aₙ₊₁ ＝ p aₙ ＋ q：透過平移常數 c ＝ q/(1 − p) 轉化為公比為 p 的等比數列。",
          optionAnalysis: {
            A: "錯誤：代入 n ＝ 1 得 20 ≠ 40，誤把穩態上限 80 寫成單次劑量 40。",
            B: "錯誤：代入 n ＝ 1 得 0 ≠ 40，指數忘記吸收係數 1/2。",
            C: "錯誤：隨著服藥次數增加藥量應遞增趨近 80，此式卻隨 n 遞減趨近 40。",
            D: "正確：aₙ ＝ 80(1 − (1/2)ⁿ) 滿足 a₁ ＝ 40 且遞增趨近穩態濃度 80 毫克。"
          }
        }
      },
      {
        id: "m1-2-u1-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "級數進階・差比級數錯位相減 [超綱延伸]",
        stem: "[超綱延伸] 計算差比級數 S ＝ 1×2 ＋ 2×2² ＋ 3×2³ ＋ … ＋ 8×2⁸ 的精確值為何？",
        options: [
          { label: "A", text: "3586" },
          { label: "B", text: "3584" },
          { label: "C", text: "4098" },
          { label: "D", text: "1794" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：將 S 兩邊同乘公比 2，得 2S ＝ 1×2² ＋ 2×2³ ＋ … ＋ 7×2⁸ ＋ 8×2⁹。",
            "步驟 2：將兩式錯位相減：S − 2S ＝ −S ＝ (2 ＋ 2² ＋ 2³ ＋ … ＋ 2⁸) − 8×2⁹。",
            "步驟 3：等比和 2 ＋ 2² ＋ … ＋ 2⁸ ＝ 2(2⁸ − 1)/(2 − 1) ＝ 2⁹ − 2，故 −S ＝ (2⁹ − 2) − 8×2⁹ ＝ −7×2⁹ − 2 ⇒ S ＝ 7×512 ＋ 2 ＝ 3586。"
          ],
          conceptBasis: "[超綱延伸] 等差乘等比級數（差比級數）：乘上公比 r 後錯位相減，即可轉化為純等比級數求和。",
          optionAnalysis: {
            A: "正確：7 × 512 ＋ 2 ＝ 3584 ＋ 2 ＝ 3586。",
            B: "錯誤：計算等比級數 2 ＋ 2² ＋ … ＋ 2⁸ 時漏掉常數項 −2，得出 3584。",
            C: "錯誤：將 (1 − 8)×2⁹ 誤算成 −8×2⁹，多算一個 2⁹ ＝ 512。",
            D: "錯誤：將 2⁹ ＝ 512 誤代為 2⁸ ＝ 256，算成 7 × 256 ＋ 2 ＝ 1794。"
          }
        }
      }
    ],
    "m1-2-u2": [
      {
        id: "m1-2-u2-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "資訊安全・乘法原理",
        stem: "某銀行 App 要求設定 4 位數動態驗證碼，規則為「首位數字不得為 0」且「四個位數的數字皆不得重複」，請問共有幾種不同的驗證碼？",
        options: [
          { label: "A", text: "5040" },
          { label: "B", text: "4536" },
          { label: "C", text: "9000" },
          { label: "D", text: "3024" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：首位（千位）不能為 0，故可選 1～9 共 9 種。",
            "步驟 2：百位可選 0，但不可與千位重複，故剩下 10 − 1 ＝ 9 種。",
            "步驟 3：十位剩 8 種、個位剩 7 種，由乘法原理共 9 × 9 × 8 × 7 ＝ 4536 種。"
          ],
          conceptBasis: "受限位置優先排列原則：先處理「首位不為 0」的限制，再依序填滿其餘不重複位置。",
          optionAnalysis: {
            A: "錯誤：計算 10 × 9 × 8 × 7 ＝ 5040，未排除首位為 0 的情況。",
            B: "正確：9 × 9 × 8 × 7 ＝ 4536 種。",
            C: "錯誤：計算 9 × 10³ ＝ 9000，這是允許數字重複的總數。",
            D: "錯誤：計算 9 × 8 × 7 × 6 ＝ 3024，誤以為百位也不能放 0。"
          }
        }
      },
      {
        id: "m1-2-u2-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "排列策略・不相鄰插空法",
        stem: "4 位大人與 3 位小孩排成一列拍團體照，若規定「任兩位小孩皆不得相鄰」，則共有幾種不同的排法？",
        options: [
          { label: "A", text: "576" },
          { label: "B", text: "720" },
          { label: "C", text: "1440" },
          { label: "D", text: "240" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：先將 4 位大人排成一列，共有 4! ＝ 24 種排法。",
            "步驟 2：4 位大人排好後，包含左右兩端共形成 5 個空隙（_ 大 _ 大 _ 大 _ 大 _）。",
            "步驟 3：將 3 位不同的小孩依序插入這 5 個空隙中，有 P(5, 3) ＝ 5 × 4 × 3 ＝ 60 種，合計 24 × 60 ＝ 1440 種。"
          ],
          conceptBasis: "不相鄰問題標準解法（插空法）：先排無限制物件，再將不相鄰物件排入所產生的空隙。",
          optionAnalysis: {
            A: "錯誤：只算了 4 個空隙（漏掉最左或最右端），算成 4! × P(4, 3) ＝ 576。",
            B: "錯誤：誤算成「3 位小孩必須相鄰」的綁定排法 5! × 3! ＝ 720。",
            C: "正確：4! × P(5, 3) ＝ 24 × 60 ＝ 1440 種。",
            D: "錯誤：將小孩插入空隙時誤用組合 C(5, 3) ＝ 10 而忘記小孩彼此有別。"
          }
        }
      },
      {
        id: "m1-2-u2-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "108課綱核心・二項式定理",
        stem: "求多項式展開式 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msup><mrow><mo>(</mo><mn>2</mn><mi>x</mi><mo>−</mo><mfrac><mn>1</mn><mi>x</mi></mfrac><mo>)</mo></mrow><mn>6</mn></msup></math> 中的常數項數值為何？",
        options: [
          { label: "A", text: "160" },
          { label: "B", text: "−20" },
          { label: "C", text: "−60" },
          { label: "D", text: "−160" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：寫出二項展開式一般項 Tₖ₊₁ ＝ C(6, k) · (2x)⁶⁻ᵏ · (−x⁻¹)ᵏ ＝ C(6, k) · 2⁶⁻ᵏ · (−1)ᵏ · x⁶⁻²ᵏ。",
            "步驟 2：常數項代表 x 次方為 0，令 6 − 2k ＝ 0，解得 k ＝ 3。",
            "步驟 3：代入 k ＝ 3 得 C(6, 3) × 2³ × (−1)³ ＝ 20 × 8 × (−1) ＝ −160。"
          ],
          conceptBasis: "二項式定理一般項：合併所有變數次方後令指數等於目標次方，特別注意負號與係數次方。",
          optionAnalysis: {
            A: "錯誤：忘記乘上 (−1)³ ＝ −1 的負號。",
            B: "錯誤：只算了組合數 C(6, 3) ＝ 20 並帶負號，遺漏係數 2³ ＝ 8。",
            C: "錯誤：將 2³ 誤算成 2 × 3 ＝ 6，得出 −20 × 6 ＝ −120 或其他係數誤差。",
            D: "正確：20 × 8 × (−1) ＝ −160。"
          }
        }
      },
      {
        id: "m1-2-u2-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "品質抽檢・古典機率互補事件",
        stem: "一批 10 件電子元件中混有 3 件瑕疵品。品管人員隨機一次抽出 3 件檢驗，請問「至少抽到 1 件瑕疵品」的機率為何？",
        options: [
          { label: "A", text: "17/24" },
          { label: "B", text: "7/24" },
          { label: "C", text: "3/10" },
          { label: "D", text: "21/40" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：樣本空間總組合數為 C(10, 3) ＝ (10 × 9 × 8) / 6 ＝ 120。",
            "步驟 2：反面事件「完全沒抽到瑕疵品（3 件皆良品）」的方法數為 C(7, 3) ＝ (7 × 6 × 5) / 6 ＝ 35。",
            "步驟 3：所求機率 ＝ 1 − 35/120 ＝ 85/120 ＝ 17/24。"
          ],
          conceptBasis: "「至少一個」類型機率題優先使用互補事件公式 P(A) ＝ 1 − P(A′)，大幅簡化分類討論。",
          optionAnalysis: {
            A: "正確：1 − C(7, 3)/C(10, 3) ＝ 1 − 35/120 ＝ 17/24。",
            B: "錯誤：算出的是反面事件「3 件皆為良品」的機率 35/120 ＝ 7/24。",
            C: "錯誤：誤以單次抽出瑕疵品的機率 3/10 當作一次抽 3 件的機率。",
            D: "錯誤：只算了「恰好 1 件瑕疵品」的機率 C(3,1)C(7,2)/120 ＝ 63/120 ＝ 21/40，漏算 2 件與 3 件瑕疵。"
          }
        }
      },
      {
        id: "m1-2-u2-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "社團調查・三集合排容原理",
        stem: "高一某班 40 位學生中，參加機器人社的有 22 人、AI 社 18 人、無人機社 15 人；同時參加機器人與 AI 社的有 8 人、AI 與無人機社的有 6 人、機器人與無人機社的有 5 人；三社皆參加的有 3 人。若隨機抽選 1 位學生，該生「三個社團都沒參加」的機率為何？",
        options: [
          { label: "A", text: "7/40" },
          { label: "B", text: "1/10" },
          { label: "C", text: "1/40" },
          { label: "D", text: "3/40" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：由三集合排容原理，至少參加一社的人數為 n(R ∪ A ∪ D) ＝ (22 ＋ 18 ＋ 15) − (8 ＋ 6 ＋ 5) ＋ 3。",
            "步驟 2：計算得 55 − 19 ＋ 3 ＝ 39 人。",
            "步驟 3：三社皆未參加者有 40 − 39 ＝ 1 人，故所求機率為 1/40。"
          ],
          conceptBasis: "三集合排容原理：n(A ∪ B ∪ C) ＝ Σ n(A) − Σ n(A ∩ B) ＋ n(A ∩ B ∩ C)，最後一項為「加回」三交集。",
          optionAnalysis: {
            A: "錯誤：排容公式最後誤「減去」3 而非「加上」3，算出聯集 33 人、未參加 7 人。",
            B: "錯誤：漏加三交集 3 人，算出聯集 36 人、未參加 4 人（4/40 ＝ 1/10）。",
            C: "正確：聯集為 39 人，未參加任一社團者為 1 人，機率 1/40。",
            D: "錯誤：誤將三社皆參加的 3 人當成分子。"
          }
        }
      },
      {
        id: "m1-2-u2-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "組合進階・重複組合 [超綱延伸]",
        stem: "[超綱延伸] 某咖啡廳供應美式、拿鐵、卡布奇諾、摩卡 4 種飲品，團購外送共訂購 10 杯，且規定每種飲品「至少各點 1 杯」，則共有幾種不同的點餐組合？",
        options: [
          { label: "A", text: "286" },
          { label: "B", text: "210" },
          { label: "C", text: "120" },
          { label: "D", text: "84" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：設四種飲品各點 x₁、x₂、x₃、x₄ 杯，滿足 x₁ ＋ x₂ ＋ x₃ ＋ x₄ ＝ 10 且各 xᵢ ≥ 1。",
            "步驟 2：先將每種飲品各分配 1 杯，令 yᵢ ＝ xᵢ − 1 ≥ 0，問題轉化為 y₁ ＋ y₂ ＋ y₃ ＋ y₄ ＝ 6 的非負整數解個數。",
            "步驟 3：由重複組合公式 H(4, 6) ＝ C(4 ＋ 6 − 1, 6) ＝ C(9, 6) ＝ C(9, 3) ＝ (9 × 8 × 7) / 6 ＝ 84 種。"
          ],
          conceptBasis: "[超綱延伸] 重複組合 H(n, r) ＝ C(n ＋ r − 1, r)：處理同類物件分給相異類別的計數，「至少 1 個」須先預扣再算。",
          optionAnalysis: {
            A: "錯誤：未先每種各扣 1 杯，直接算成 H(4, 10) ＝ C(13, 3) ＝ 286。",
            B: "錯誤：誤用一般組合 C(10, 4) ＝ 210。",
            C: "錯誤：套用公式時忘記減 1，誤算成 C(4 ＋ 6, 3) ＝ C(10, 3) ＝ 120。",
            D: "正確：H(4, 6) ＝ C(9, 3) ＝ 84 種。"
          }
        }
      }
    ],
    "m1-2-u3": [
      {
        id: "m1-2-u3-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "統計素養・線性伸縮平移",
        stem: "某班數學段考原始成績平均為 50 分、標準差為 12 分。老師決定將每位學生的原始分數 x 依公式 y ＝ 0.8x ＋ 20 調分，則調整後的平均數與標準差分別為何？",
        options: [
          { label: "A", text: "平均 60 分、標準差 9.6 分" },
          { label: "B", text: "平均 60 分、標準差 29.6 分" },
          { label: "C", text: "平均 40 分、標準差 9.6 分" },
          { label: "D", text: "平均 60 分、標準差 12 分" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：平均數同時受伸縮與平移影響：μᵧ ＝ 0.8 μₓ ＋ 20 ＝ 0.8(50) ＋ 20 ＝ 60 分。",
            "步驟 2：標準差衡量離散程度，僅受伸縮倍率 |a| 影響、不受平移常數 ＋20 影響。",
            "步驟 3：故 σᵧ ＝ |0.8| × 12 ＝ 9.6 分。"
          ],
          conceptBasis: "數據線性變換 y ＝ ax ＋ b：新平均數 μᵧ ＝ a μₓ ＋ b；新標準差 σᵧ ＝ |a| σₓ。",
          optionAnalysis: {
            A: "正確：平均數為 60 分，標準差為 0.8 × 12 ＝ 9.6 分。",
            B: "錯誤：誤將平移常數 ＋20 也加進標準差（9.6 ＋ 20 ＝ 29.6）。",
            C: "錯誤：平均數只乘了 0.8 而忘記加上 20。",
            D: "錯誤：誤以為調分不會改變標準差。"
          }
        }
      },
      {
        id: "m1-2-u3-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "數據分析・迴歸直線建模",
        stem: "健康研究團隊調查 50 位學生的每週運動時數 x 與睡眠品質分數 y，統計得平均數 μₓ ＝ 4、μᵧ ＝ 72，標準差 σₓ ＝ 2、σᵧ ＝ 10，相關係數 r ＝ 0.6。請問 y 對 x 的最適迴歸直線方程式為何？",
        options: [
          { label: "A", text: "y ＝ 0.6x ＋ 69.6" },
          { label: "B", text: "y ＝ 3x ＋ 60" },
          { label: "C", text: "y ＝ 0.12x ＋ 71.52" },
          { label: "D", text: "y ＝ 3x ＋ 72" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：計算迴歸直線斜率 m ＝ r · (σᵧ / σₓ) ＝ 0.6 × (10 / 2) ＝ 3。",
            "步驟 2：迴歸直線必通過平均點 (μₓ, μᵧ) ＝ (4, 72)。",
            "步驟 3：由點斜式 y − 72 ＝ 3(x − 4)，整理得 y ＝ 3x ＋ 60。"
          ],
          conceptBasis: "最小平方法迴歸直線：y − μᵧ ＝ r(σᵧ/σₓ)(x − μₓ)，斜率同時取決於相關係數與兩變數標準差比值。",
          optionAnalysis: {
            A: "錯誤：誤將相關係數 r ＝ 0.6 直接當作迴歸直線斜率（僅在標準化數據時才成立）。",
            B: "正確：斜率為 0.6 × (10/2) ＝ 3，且通過 (4, 72) 得 y ＝ 3x ＋ 60。",
            C: "錯誤：斜率公式中把 σᵧ/σₓ 寫反成 σₓ/σᵧ，算出 0.6 × (2/10) ＝ 0.12。",
            D: "錯誤：求出斜率 3 後，誤將 μᵧ ＝ 72 直接當成 y 截距。"
          }
        }
      },
      {
        id: "m1-2-u3-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "108課綱核心・廣義角三角比",
        stem: "已知廣義角 θ 滿足 sin θ ＜ 0 且 tan θ ＞ 0，若 cos θ ＝ −5/13，則 sin θ ＋ tan θ 的值為何？",
        options: [
          { label: "A", text: "−96/65" },
          { label: "B", text: "216/65" },
          { label: "C", text: "96/65" },
          { label: "D", text: "−216/65" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：由 sin θ ＜ 0 且 tan θ ＞ 0 判定 θ 位於第三象限，故 cos θ ＜ 0 與題設吻合。",
            "步驟 2：由畢氏恆等式得 sin θ ＝ −√(1 − (−5/13)²) ＝ −12/13；tan θ ＝ sin θ / cos θ ＝ (−12/13)/(−5/13) ＝ 12/5。",
            "步驟 3：相加得 sin θ ＋ tan θ ＝ −12/13 ＋ 12/5 ＝ (−60 ＋ 156)/65 ＝ 96/65。"
          ],
          conceptBasis: "廣義角象限正負口訣（ASTC）與商數關係 tan θ ＝ sin θ / cos θ。",
          optionAnalysis: {
            A: "錯誤：將 tan θ 誤取為負值，或分子相減時正負號顛倒。",
            B: "錯誤：漏看 sin θ ＜ 0，誤取 sin θ ＝ ＋12/13，得出 12/13 ＋ 12/5 ＝ 216/65。",
            C: "正確：−12/13 ＋ 12/5 ＝ 96/65。",
            D: "錯誤：誤將 tan θ 也取負值，算成 −12/13 − 12/5 ＝ −216/65。"
          }
        }
      },
      {
        id: "m1-2-u3-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "空間定位・餘弦定理應用",
        stem: "搜救中心 O 同時派出甲、乙兩架無人機：甲機朝正東方向直線飛行 5 公里至 A 點，乙機朝東偏北 60° 方向直線飛行 8 公里至 B 點。請問此時甲、乙兩架無人機之間的直線距離 AB 為多少公里？",
        options: [
          { label: "A", text: "√129" },
          { label: "B", text: "√89" },
          { label: "C", text: "3" },
          { label: "D", text: "7" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：在 △OAB 中，OA ＝ 5、OB ＝ 8，兩飛行方向夾角 ∠AOB ＝ 60°。",
            "步驟 2：套用餘弦定理：AB² ＝ OA² ＋ OB² − 2 · OA · OB · cos 60°。",
            "步驟 3：代入 cos 60° ＝ 1/2，得 AB² ＝ 25 ＋ 64 − 2(5)(8)(1/2) ＝ 89 − 40 ＝ 49，故 AB ＝ 7 公里。"
          ],
          conceptBasis: "餘弦定理 c² ＝ a² ＋ b² − 2ab cos C：已知兩邊與其夾角（SAS）求第三邊。",
          optionAnalysis: {
            A: "錯誤：餘弦定理公式中將 −2ab cos C 誤寫成 ＋2ab cos C，算得 √(89 ＋ 40) ＝ √129。",
            B: "錯誤：誤當作直角三角形直接套用畢氏定理 √(5² ＋ 8²) ＝ √89。",
            C: "錯誤：誤直接將兩飛行距離相減 8 − 5 ＝ 3。",
            D: "正確：AB ＝ √(25 ＋ 64 − 40) ＝ 7 公里。"
          }
        }
      },
      {
        id: "m1-2-u3-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "跨觀念整合・海龍公式與外接圓",
        stem: "一處三角形生態保留區的三邊長經測量分別為 13、14、15 公里。請問此三角形保留區的外接圓半徑 R 為多少公里？",
        options: [
          { label: "A", text: "65/8 公里" },
          { label: "B", text: "65/4 公里" },
          { label: "C", text: "4 公里" },
          { label: "D", text: "15/2 公里" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：計算半周長 s ＝ (13 ＋ 14 ＋ 15)/2 ＝ 21，以海龍公式求面積 Δ ＝ √(21 × 8 × 7 × 6) ＝ √7056 ＝ 84。",
            "步驟 2：結合正弦定理 c/(2R) ＝ sin C 與面積公式 Δ ＝ (1/2)ab sin C，得外接圓半徑公式 R ＝ abc/(4Δ)。",
            "步驟 3：代入得 R ＝ (13 × 14 × 15)/(4 × 84) ＝ 2730/336 ＝ 65/8 公里。"
          ],
          conceptBasis: "三角形面積與外接圓半徑整合：先由三邊以海龍公式求面積 Δ，再套用 R ＝ abc/(4Δ)。",
          optionAnalysis: {
            A: "正確：Δ ＝ 84，R ＝ (13 × 14 × 15)/(4 × 84) ＝ 65/8 公里。",
            B: "錯誤：將公式分母誤寫為 2Δ（算出外接圓直徑 2R ＝ 65/4）。",
            C: "錯誤：算出的是內切圓半徑 r ＝ Δ/s ＝ 84/21 ＝ 4 公里。",
            D: "錯誤：誤以為最大邊 15 即為外接圓直徑（僅直角三角形才成立）。"
          }
        }
      },
      {
        id: "m1-2-u3-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "數據合併・離均差平方和 [超綱延伸]",
        stem: "[超綱延伸] 甲、乙兩班各有 25 位同學參加同一場數學能力測驗，兩班平均分數恰皆為 70 分；已知甲班母體標準差為 6 分、乙班母體標準差為 8 分，則兩班合併後共 50 位同學的母體標準差為何？",
        options: [
          { label: "A", text: "7 分" },
          { label: "B", text: "5√2 分" },
          { label: "C", text: "10 分" },
          { label: "D", text: "50 分" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：因兩班平均分數皆為 70 分，合併後總平均數仍為 70 分。",
            "步驟 2：合併後的總離均差平方和為甲、乙兩班各自離均差平方和相加：25 × 6² ＋ 25 × 8² ＝ 900 ＋ 1600 ＝ 2500。",
            "步驟 3：合併後母體變異數 σ² ＝ 2500 / 50 ＝ 50，開平方根得母體標準差 σ ＝ √50 ＝ 5√2 分。"
          ],
          conceptBasis: "[超綱延伸] 分組數據合併變異數：不可直接平均標準差，須先還原離均差平方和（nσ²）加總後再除以總人數並開根號。",
          optionAnalysis: {
            A: "錯誤：誤將兩班標準差直接取算術平均 (6 ＋ 8)/2 ＝ 7。",
            B: "正確：合併變異數為 (6² ＋ 8²)/2 ＝ 50，標準差為 √50 ＝ 5√2 分。",
            C: "錯誤：忘記除以 2，誤算成 √(6² ＋ 8²) ＝ 10 分。",
            D: "錯誤：算出合併變異數 50 後忘記開平方根。"
          }
        }
      }
    ]
  };

  window.MATH_EXTRA_G1 = {
    gradeId: "m1",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
