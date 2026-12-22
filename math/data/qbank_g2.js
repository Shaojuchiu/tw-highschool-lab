// 台灣高中數學全年級互動學習網 — 高二純參數化擴充題庫（18 組 × 12 = 216 題）
// 禁止 ES Module，掛載至全域 window.MATH_EXTRA_G2 以相容 file:// 直接開啟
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
    if (Object.is(n, -0) || n === 0) return "0";
    if (n < 0) return "−" + String(Math.abs(n));
    return String(n);
  }

  function fmtFrac(num, den) {
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return "0";
    var g = gcd(num, den);
    num = num / g;
    den = den / g;
    var sign = num < 0 ? "−" : "";
    var absN = Math.abs(num);
    return den === 1 ? sign + absN : sign + absN + "/" + den;
  }

  function fmtPiFrac(num, den) {
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return "0";
    var g = gcd(num, den);
    num = num / g;
    den = den / g;
    var sign = num < 0 ? "−" : "";
    var absN = Math.abs(num);
    var head = absN === 1 ? "π" : absN + "π";
    return den === 1 ? sign + head : sign + head + "/" + den;
  }

  function fmtRadFrac(num, rad, den) {
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return "0";
    var g = gcd(num, den);
    num = num / g;
    den = den / g;
    var sign = num < 0 ? "−" : "";
    var absN = Math.abs(num);
    var head = rad === 1 ? String(absN) : (absN === 1 ? "√" + rad : absN + "√" + rad);
    return den === 1 ? sign + head : sign + head + "/" + den;
  }

  function fmtSignedTerm(coeff, sym, isFirst) {
    var absC = Math.abs(coeff);
    var mag = absC === 1 && sym ? sym : absC + sym;
    if (isFirst) {
      return coeff < 0 ? "−" + mag : mag;
    }
    return coeff < 0 ? " − " + mag : " + " + mag;
  }

  function fmtSignedConst(c) {
    if (c === 0) return "";
    return c < 0 ? " − " + Math.abs(c) : " + " + c;
  }

  function fmtVec2(x, y) {
    return "(" + fmtNum(x) + ", " + fmtNum(y) + ")";
  }

  function fmtVec3(x, y, z) {
    return "(" + fmtNum(x) + ", " + fmtNum(y) + ", " + fmtNum(z) + ")";
  }

  function fmtMat2(a, b, c, d) {
    return "[[" + a + ", " + b + "], [" + c + ", " + d + "]]";
  }

  function packQ(cfg) {
    var v = cfg.variantIndex;
    var seed = cfg.seedOffset || 0;
    var rot = ((cfg.rotateIdx % 4) + 4) % 4;
    var slots = new Array(4);
    slots[rot] = { text: String(cfg.correct.text), why: String(cfg.correct.why) };
    for (var i = 0; i < 3; i++) {
      var pos = (rot + 1 + i) % 4;
      slots[pos] = {
        text: String(cfg.distractors[i].text),
        why: String(cfg.distractors[i].why)
      };
    }
    var options = [];
    var optionAnalysis = {};
    for (var j = 0; j < 4; j++) {
      var lbl = LABELS[j];
      options.push({ label: lbl, text: slots[j].text });
      optionAnalysis[lbl] = slots[j].why;
    }
    return {
      id: cfg.templateId + "-v" + (v + 1) + (seed ? "-r" + seed : ""),
      unitId: cfg.unitId,
      templateId: cfg.templateId,
      difficulty: cfg.difficulty,
      isExtended: Boolean(cfg.isExtended),
      sourceTag: cfg.isExtended
        ? (cfg.sourceTag || "高二參數題庫") + " [超綱延伸]"
        : cfg.sourceTag || "高二參數題庫",
      questionType: "parametric",
      stem: cfg.stem,
      options: options,
      answer: LABELS[rot],
      explanation: {
        steps: cfg.steps,
        conceptBasis: cfg.conceptBasis,
        optionAnalysis: optionAnalysis
      }
    };
  }

  function makeGen(meta, buildFn) {
    return {
      templateId: meta.templateId,
      unitId: meta.unitId,
      difficulty: meta.difficulty,
      isExtended: Boolean(meta.isExtended),
      title: meta.title,
      defaultCount: 12,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Math.floor(Number(variantIndex) || 0));
        var s = Math.max(0, Math.floor(Number(seedOffset) || 0));
        return buildFn(v, s, meta);
      }
    };
  }

  var PYTH2 = [
    [3, 4, 5],
    [5, 12, 13],
    [8, 15, 17],
    [7, 24, 25],
    [9, 40, 41],
    [20, 21, 29],
    [12, 35, 37],
    [6, 8, 10],
    [9, 12, 15],
    [12, 16, 20],
    [15, 20, 25],
    [10, 24, 26]
  ];

  var PYTH3 = [
    [2, 4, 4, 6],
    [2, 3, 6, 7],
    [1, 4, 8, 9],
    [4, 4, 7, 9],
    [2, 6, 9, 11],
    [6, 6, 7, 11]
  ];

  var generators = [
    /* ======================================================================
       1. m2-1-u1（三角函數）
       ====================================================================== */
    makeGen(
      {
        templateId: "m2-1-u1-gen1",
        unitId: "m2-1-u1",
        difficulty: "basic",
        isExtended: false,
        title: "弧度扇形弧長與面積／正餘弦週期與振幅"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          var angles = [
            [1, 3, "60°"],
            [2, 3, "120°"],
            [1, 4, "45°"],
            [3, 4, "135°"],
            [1, 6, "30°"],
            [5, 6, "150°"]
          ];
          var ang = angles[idx % 6];
          var p = ang[0];
          var q = ang[1];
          var r = 4 + 2 * ((idx + s) % 6) + 2 * Math.floor(s / 6);
          var sTxt = fmtPiFrac(r * p, q);
          var aTxt = fmtPiFrac(r * r * p, 2 * q);
          var a2Txt = fmtPiFrac(r * r * p, q);
          var aHalfTxt = fmtPiFrac(r * p, 2 * q);
          var s2Txt = fmtPiFrac(2 * r * p, q);
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "三角基礎參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "一扇形之半徑為 r = " +
              r +
              "，圓心角為 θ = " +
              fmtPiFrac(p, q) +
              " 弧度（即 " +
              ang[2] +
              "），求此扇形的弧長 s 與面積 A 分別為何？",
            correct: {
              text: "s = " + sTxt + "，A = " + aTxt,
              why:
                "正確原因：代入弧度公式 s = rθ = " +
                r +
                " × " +
                fmtPiFrac(p, q) +
                " = " +
                sTxt +
                "，A = (1/2)r²θ = " +
                aTxt +
                "。"
            },
            distractors: [
              {
                text: "s = " + sTxt + "，A = " + a2Txt,
                why: "錯誤原因：面積公式忘記乘上係數 1/2，誤算為 r²θ = " + a2Txt + "。"
              },
              {
                text: "s = " + sTxt + "，A = " + aHalfTxt,
                why: "錯誤原因：計算面積時忘記將半徑 r 平方，誤算為 (1/2)rθ = " + aHalfTxt + "。"
              },
              {
                text: "s = " + s2Txt + "，A = " + a2Txt,
                why: "錯誤原因：誤將半徑當成直徑 2r 或多乘係數 2，導致弧長與面積皆放大為 2 倍。"
              }
            ],
            steps: [
              "步驟 1：弧度制下扇形弧長公式為 s = rθ，代入 r = " + r + " 與 θ = " + fmtPiFrac(p, q) + " 得 s = " + sTxt + "。",
              "步驟 2：扇形面積公式為 A = (1/2)r²θ = (1/2)rs。",
              "步驟 3：代入得 A = (1/2) × " + r + "² × " + fmtPiFrac(p, q) + " = " + aTxt + "。"
            ],
            conceptBasis: "弧度制扇形公式：s = rθ，A = (1/2)r²θ = (1/2)rs（θ 須為弧度）。"
          });
        } else {
          var isCos = (idx + s) % 2 === 1;
          var fnName = isCos ? "cos" : "sin";
          var ampAbs = 2 + ((idx + s) % 5);
          var A = -ampAbs;
          var B = 2 + idx + (s % 4);
          var D = 1 + ((idx * 2 + s * 3) % 7);
          var phaseDen = [3, 4, 6, 3, 4, 6][idx % 6];
          var Ttxt = fmtPiFrac(2, B);
          var M = ampAbs + D;
          var mMin = A + D;
          var Tmul = fmtPiFrac(2 * B, 1);
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "三角基礎參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "已知三角函數 f(x) = " +
              fmtNum(A) +
              " " +
              fnName +
              "(" +
              B +
              "x − π/" +
              phaseDen +
              ") + " +
              D +
              "，則其最小正週期 T 與最大值 M 分別為何？",
            correct: {
              text: "T = " + Ttxt + "，M = " + M,
              why:
                "正確原因：最小正週期 T = 2π/|" +
                B +
                "| = " +
                Ttxt +
                "；當 " +
                fnName +
                " 值為 −1 時達最大值 |" +
                fmtNum(A) +
                "| + " +
                D +
                " = " +
                M +
                "。"
            },
            distractors: [
              {
                text: "T = " + Ttxt + "，M = " + fmtNum(mMin),
                why:
                  "錯誤原因：忽略振幅須取絕對值 |" +
                  fmtNum(A) +
                  "| = " +
                  ampAbs +
                  "，誤算 A + D = " +
                  fmtNum(mMin) +
                  "（此實為最小值）。"
              },
              {
                text: "T = " + Tmul + "，M = " + M,
                why: "錯誤原因：水平伸縮方向搞反，誤將週期算成 2π × " + B + " = " + Tmul + "。"
              },
              {
                text: "T = 2π，M = " + M,
                why: "錯誤原因：忘記將基本週期 2π 除以 x 係數 |" + B + "|。"
              }
            ],
            steps: [
              "步驟 1：由 y = A " + fnName + "(Bx + C) + D 中 B = " + B + "，得最小正週期 T = 2π/|B| = " + Ttxt + "。",
              "步驟 2：因 −1 ≤ " + fnName + "(" + B + "x − π/" + phaseDen + ") ≤ 1，乘以 " + fmtNum(A) + " 後範圍為 [" + fmtNum(-ampAbs) + ", " + ampAbs + "]。",
              "步驟 3：加上中心線位移 D = " + D + "，得最大值 M = |" + fmtNum(A) + "| + " + D + " = " + M + "。"
            ],
            conceptBasis: "波形函數 y = A sin(Bx + C) + D（或 cos）之週期 T = 2π/|B|，最大值為 |A| + D。"
          });
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-1-u1-gen2",
        unitId: "m2-1-u1",
        difficulty: "standard",
        isExtended: false,
        title: "正餘弦疊合 a sin x + b cos x + c 求極值"
      },
      function (v, s, meta) {
        var tri = PYTH2[(v + s) % PYTH2.length];
        var a = s % 2 === 0 ? tri[0] : tri[1];
        var bMag = s % 2 === 0 ? tri[1] : tri[0];
        var bSign = (v + Math.floor(s / 2)) % 2 === 0 ? 1 : -1;
        var b = bSign * bMag;
        var R = tri[2];
        var c = 1 + ((v * 2 + s * 3) % 8);
        var expr =
          fmtSignedTerm(a, " sin x", true) +
          fmtSignedTerm(b, " cos x", false) +
          fmtSignedConst(c);
        if (v % 2 === 0) {
          var ans = R + c;
          var d1 = a + bMag + c;
          var d2 = R;
          var d3 = a * a + b * b + c;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "三角疊合參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 1,
            stem: "已知 x 為任意實數，求函數 f(x) = " + expr + " 的最大值為何？",
            correct: {
              text: fmtNum(ans),
              why:
                "正確原因：疊合後振幅 R = √(" +
                a +
                "² + " +
                bMag +
                "²) = " +
                R +
                "，故最大值為 R + " +
                c +
                " = " +
                ans +
                "。"
            },
            distractors: [
              {
                text: fmtNum(d1),
                why:
                  "錯誤原因：誤以為 sin x 與 cos x 可同時取極值 ±1，直接把係數絕對值相加 " +
                  a +
                  " + " +
                  bMag +
                  " + " +
                  c +
                  " = " +
                  d1 +
                  "。"
              },
              {
                text: fmtNum(d2),
                why: "錯誤原因：算出疊合振幅 R = " + R + " 後，遺漏加上常數平移項 " + c + "。"
              },
              {
                text: fmtNum(d3),
                why: "錯誤原因：計算振幅 R = √(a² + b²) 時忘記開根號，誤用 a² + b² + " + c + " = " + d3 + "。"
              }
            ],
            steps: [
              "步驟 1：利用正餘弦疊合公式，計算合成振幅 R = √(" + a + "² + (" + fmtNum(b) + ")²) = √" + (R * R) + " = " + R + "。",
              "步驟 2：將原式改寫為 f(x) = " + R + " sin(x + φ) + " + c + "（其中 φ 為輔助角）。",
              "步驟 3：因 sin(x + φ) 最大值為 1，故 f(x) 最大值為 " + R + " + " + c + " = " + ans + "。"
            ],
            conceptBasis: "正餘弦疊合：a sin x + b cos x + c = √(a² + b²) sin(x + φ) + c，值域為 [−R + c, R + c]。"
          });
        } else {
          var minAns = -R + c;
          var md1 = -(a + bMag) + c;
          var md2 = R + c;
          var md3 = -(a * a + b * b) + c;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "三角疊合參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 1,
            stem: "已知 x 為任意實數，求函數 f(x) = " + expr + " 的最小值為何？",
            correct: {
              text: fmtNum(minAns),
              why:
                "正確原因：疊合後振幅 R = " +
                R +
                "，當 sin(x + φ) = −1 時取得最小值 −" +
                R +
                " + " +
                c +
                " = " +
                fmtNum(minAns) +
                "。"
            },
            distractors: [
              {
                text: fmtNum(md1),
                why:
                  "錯誤原因：誤以為 sin x 與 cos x 可同時取極小方向，直接算 −(" +
                  a +
                  " + " +
                  bMag +
                  ") + " +
                  c +
                  " = " +
                  fmtNum(md1) +
                  "。"
              },
              {
                text: fmtNum(md2),
                why: "錯誤原因：誤求成函數最大值 R + " + c + " = " + md2 + "，未取負號。"
              },
              {
                text: fmtNum(md3),
                why: "錯誤原因：疊合振幅忘記開根號，誤算成 −(a² + b²) + " + c + " = " + fmtNum(md3) + "。"
              }
            ],
            steps: [
              "步驟 1：計算疊合振幅 R = √(" + a + "² + (" + fmtNum(b) + ")²) = " + R + "。",
              "步驟 2：改寫為 f(x) = " + R + " sin(x + φ) + " + c + "。",
              "步驟 3：因 sin(x + φ) 最小值為 −1，故 f(x) 最小值為 −" + R + " + " + c + " = " + fmtNum(minAns) + "。"
            ],
            conceptBasis: "正餘弦疊合：a sin x + b cos x + c 之最小值為 −√(a² + b²) + c。"
          });
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-1-u1-gen3",
        unitId: "m2-1-u1",
        difficulty: "advanced",
        isExtended: true,
        title: "和差角與三倍角精確值推演"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          var pairs = [
            [0, 1],
            [0, 2],
            [1, 2],
            [0, 3],
            [1, 3],
            [2, 3]
          ];
          var pr = pairs[(idx + s) % pairs.length];
          var t1 = PYTH2[pr[0]];
          var t2 = PYTH2[pr[1]];
          var swap1 = s % 2 === 1;
          var s1 = swap1 ? t1[1] : t1[0];
          var c1 = swap1 ? t1[0] : t1[1];
          var r1 = t1[2];
          var s2 = t2[0];
          var c2Abs = t2[1];
          var r2 = t2[2];
          var den = r1 * r2;
          // α 為第一象限角，β 為第二象限角 (cos β = -c2Abs/r2)
          var askCos = Math.floor(s / 2) % 2 === 1;
          if (!askCos) {
            var numAns = s1 * -c2Abs + c1 * s2;
            var numD1 = s1 * c2Abs + c1 * s2;
            var numD2 = s1 * -c2Abs - c1 * s2;
            var numD3 = c1 * -c2Abs - s1 * s2;
            return packQ({
              templateId: meta.templateId,
              unitId: meta.unitId,
              difficulty: meta.difficulty,
              isExtended: meta.isExtended,
              sourceTag: "和差角進階參數",
              variantIndex: v,
              seedOffset: s,
              rotateIdx: v + s + 2,
              stem:
                "已知 α 為第一象限角且 sin α = " +
                s1 +
                "/" +
                r1 +
                "，β 為第二象限角且 sin β = " +
                s2 +
                "/" +
                r2 +
                "，則 sin(α + β) 的精確值為何？",
              correct: {
                text: fmtFrac(numAns, den),
                why:
                  "正確原因：cos α = " +
                  c1 +
                  "/" +
                  r1 +
                  "，cos β = −" +
                  c2Abs +
                  "/" +
                  r2 +
                  "，代入 sin(α+β) = sin α cos β + cos α sin β 得 " +
                  fmtFrac(numAns, den) +
                  "。"
              },
              distractors: [
                {
                  text: fmtFrac(numD1, den),
                  why: "錯誤原因：忽略 β 在第二象限（cos β < 0），誤取 cos β = +" + c2Abs + "/" + r2 + "。"
                },
                {
                  text: fmtFrac(numD2, den),
                  why: "錯誤原因：將正弦和角公式的中間加號誤記為減號（實為 sin(α − β)）。"
                },
                {
                  text: fmtFrac(numD3, den),
                  why: "錯誤原因：誤套餘弦和角公式 cos α cos β − sin α sin β。"
                }
              ],
              steps: [
                "步驟 1：由畢氏定理與象限符號，得 cos α = +" + c1 + "/" + r1 + "，cos β = −" + c2Abs + "/" + r2 + "。",
                "步驟 2：套用正弦和角公式 sin(α + β) = sin α cos β + cos α sin β。",
                "步驟 3：代入計算得 (" + s1 + "/" + r1 + ")(−" + c2Abs + "/" + r2 + ") + (" + c1 + "/" + r1 + ")(" + s2 + "/" + r2 + ") = " + fmtFrac(numAns, den) + "。"
              ],
              conceptBasis: "象限符號判定與正弦和角公式：sin(α + β) = sin α cos β + cos α sin β。"
            });
          } else {
            var cNumAns = c1 * -c2Abs - s1 * s2;
            var cNumD1 = c1 * c2Abs - s1 * s2;
            var cNumD2 = c1 * -c2Abs + s1 * s2;
            var cNumD3 = s1 * -c2Abs + c1 * s2;
            return packQ({
              templateId: meta.templateId,
              unitId: meta.unitId,
              difficulty: meta.difficulty,
              isExtended: meta.isExtended,
              sourceTag: "和差角進階參數",
              variantIndex: v,
              seedOffset: s,
              rotateIdx: v + s + 2,
              stem:
                "已知 α 為第一象限角且 sin α = " +
                s1 +
                "/" +
                r1 +
                "，β 為第二象限角且 sin β = " +
                s2 +
                "/" +
                r2 +
                "，則 cos(α + β) 的精確值為何？",
              correct: {
                text: fmtFrac(cNumAns, den),
                why:
                  "正確原因：代入 cos(α+β) = cos α cos β − sin α sin β（其中 cos β = −" +
                  c2Abs +
                  "/" +
                  r2 +
                  "）得 " +
                  fmtFrac(cNumAns, den) +
                  "。"
              },
              distractors: [
                {
                  text: fmtFrac(cNumD1, den),
                  why: "錯誤原因：忽略 β 在第二象限，誤取 cos β = +" + c2Abs + "/" + r2 + "。"
                },
                {
                  text: fmtFrac(cNumD2, den),
                  why: "錯誤原因：將餘弦和角公式的中間減號誤記為加號（實為 cos(α − β)）。"
                },
                {
                  text: fmtFrac(cNumD3, den),
                  why: "錯誤原因：誤套正弦和角公式 sin α cos β + cos α sin β。"
                }
              ],
              steps: [
                "步驟 1：由畢氏定理與象限符號，得 cos α = +" + c1 + "/" + r1 + "，cos β = −" + c2Abs + "/" + r2 + "。",
                "步驟 2：套用餘弦和角公式 cos(α + β) = cos α cos β − sin α sin β。",
                "步驟 3：代入計算得 (" + c1 + "/" + r1 + ")(−" + c2Abs + "/" + r2 + ") − (" + s1 + "/" + r1 + ")(" + s2 + "/" + r2 + ") = " + fmtFrac(cNumAns, den) + "。"
              ],
              conceptBasis: "象限符號判定與餘弦和角公式：cos(α + β) = cos α cos β − sin α sin β。"
            });
          }
        } else {
          var fracs = [
            [1, 3],
            [2, 3],
            [1, 4],
            [3, 4],
            [2, 5],
            [3, 5],
            [1, 5],
            [4, 5],
            [1, 6],
            [5, 6]
          ];
          var fr = fracs[(idx + s) % fracs.length];
          var p = fr[0];
          var q = fr[1];
          var q3 = q * q * q;
          var p3 = p * p * p;
          var useCos3 = s % 2 === 1;
          if (!useCos3) {
            var ansN = 3 * p * q * q - 4 * p3;
            var d1N = 4 * p3 - 3 * p * q * q;
            var d2N = 3 * p * q * q;
            var d3N = 3 * p * q * q - p3;
            return packQ({
              templateId: meta.templateId,
              unitId: meta.unitId,
              difficulty: meta.difficulty,
              isExtended: meta.isExtended,
              sourceTag: "三倍角超綱參數",
              variantIndex: v,
              seedOffset: s,
              rotateIdx: v + s + 2,
              stem:
                "已知 sin θ = " +
                p +
                "/" +
                q +
                "，運用三倍角公式 sin 3θ = 3 sin θ − 4 sin³θ，求 sin 3θ 之精確值為何？",
              correct: {
                text: fmtFrac(ansN, q3),
                why:
                  "正確原因：代入 sin 3θ = 3(" +
                  p +
                  "/" +
                  q +
                  ") − 4(" +
                  p +
                  "/" +
                  q +
                  ")³ = " +
                  fmtFrac(ansN, q3) +
                  "。"
              },
              distractors: [
                {
                  text: fmtFrac(d1N, q3),
                  why: "錯誤原因：將三倍角公式與餘弦三倍角順序搞反，誤算成 4 sin³θ − 3 sin θ。"
                },
                {
                  text: fmtFrac(d2N, q3),
                  why: "錯誤原因：誤將 sin 3θ 線性展開為 3 sin θ，完全漏掉 −4 sin³θ 項。"
                },
                {
                  text: fmtFrac(d3N, q3),
                  why: "錯誤原因：遺漏三次方項係數 4，誤算成 3 sin θ − sin³θ。"
                }
              ],
              steps: [
                "步驟 1：由 sin(2θ + θ) 展開並化簡可得正弦三倍角公式 sin 3θ = 3 sin θ − 4 sin³θ。",
                "步驟 2：計算 sin³θ = (" + p + "/" + q + ")³ = " + p3 + "/" + q3 + "。",
                "步驟 3：代入得 3(" + p + "/" + q + ") − 4(" + p3 + "/" + q3 + ") = " + fmtFrac(ansN, q3) + "。"
              ],
              conceptBasis: "[超綱延伸] 正弦三倍角公式：sin 3θ = 3 sin θ − 4 sin³θ。"
            });
          } else {
            var cAnsN = 4 * p3 - 3 * p * q * q;
            var cd1N = 3 * p * q * q - 4 * p3;
            var cd2N = 3 * p * q * q;
            var cd3N = p3 - 3 * p * q * q;
            return packQ({
              templateId: meta.templateId,
              unitId: meta.unitId,
              difficulty: meta.difficulty,
              isExtended: meta.isExtended,
              sourceTag: "三倍角超綱參數",
              variantIndex: v,
              seedOffset: s,
              rotateIdx: v + s + 2,
              stem:
                "已知 cos θ = " +
                p +
                "/" +
                q +
                "，運用三倍角公式 cos 3θ = 4 cos³θ − 3 cos θ，求 cos 3θ 之精確值為何？",
              correct: {
                text: fmtFrac(cAnsN, q3),
                why:
                  "正確原因：代入 cos 3θ = 4(" +
                  p +
                  "/" +
                  q +
                  ")³ − 3(" +
                  p +
                  "/" +
                  q +
                  ") = " +
                  fmtFrac(cAnsN, q3) +
                  "。"
              },
              distractors: [
                {
                  text: fmtFrac(cd1N, q3),
                  why: "錯誤原因：與正弦三倍角公式搞混，誤算成 3 cos θ − 4 cos³θ。"
                },
                {
                  text: fmtFrac(cd2N, q3),
                  why: "錯誤原因：誤把 cos 3θ 當成線性函數 3 cos θ。"
                },
                {
                  text: fmtFrac(cd3N, q3),
                  why: "錯誤原因：遺漏三次方項係數 4，誤算成 cos³θ − 3 cos θ。"
                }
              ],
              steps: [
                "步驟 1：由 cos(2θ + θ) 展開可得餘弦三倍角公式 cos 3θ = 4 cos³θ − 3 cos θ。",
                "步驟 2：計算 cos³θ = (" + p + "/" + q + ")³ = " + p3 + "/" + q3 + "。",
                "步驟 3：代入得 4(" + p3 + "/" + q3 + ") − 3(" + p + "/" + q + ") = " + fmtFrac(cAnsN, q3) + "。"
              ],
              conceptBasis: "[超綱延伸] 餘弦三倍角公式：cos 3θ = 4 cos³θ − 3 cos θ。"
            });
          }
        }
      }
    ),

    /* ======================================================================
       2. m2-1-u2（指數與對數）
       ====================================================================== */
    makeGen(
      {
        templateId: "m2-1-u2-gen1",
        unitId: "m2-1-u2",
        difficulty: "basic",
        isExtended: false,
        title: "對數換底連乘與同底加減化簡"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          var bases = [
            [2, 3],
            [2, 5],
            [3, 5],
            [2, 7],
            [3, 2],
            [5, 3]
          ];
          var bp = bases[(idx + s) % bases.length];
          var a = bp[0];
          var b = bp[1];
          // 選擇 (m, n, r, sExp) 使 ns/(mr) 與 mr/(ns), ns, (nr+ms)/(mr) 皆互異
          var tuples = [
            [2, 3, 2, 5],
            [3, 4, 2, 5],
            [2, 5, 3, 4],
            [3, 5, 2, 3],
            [2, 3, 3, 4],
            [3, 2, 2, 5]
          ];
          var tp = tuples[(idx + s * 2) % tuples.length];
          var m = tp[0];
          var n = tp[1];
          var r = tp[2];
          var sExp = tp[3];
          var A = Math.pow(a, m);
          var B = Math.pow(b, n);
          var C = Math.pow(b, r);
          var D = Math.pow(a, sExp);
          var ansTxt = fmtFrac(n * sExp, m * r);
          var d1Txt = fmtFrac(m * r, n * sExp);
          var d2Txt = fmtFrac(n * sExp, 1);
          var d3Txt = fmtFrac(n * r + m * sExp, m * r);
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "對數運算參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "利用對數換底公式與次方性質，化簡求值：log_" +
              A +
              "(" +
              B +
              ") × log_" +
              C +
              "(" +
              D +
              ") = ？",
            correct: {
              text: ansTxt,
              why:
                "正確原因：log_(" +
                a +
                "^" +
                m +
                ")(" +
                b +
                "^" +
                n +
                ") · log_(" +
                b +
                "^" +
                r +
                ")(" +
                a +
                "^" +
                sExp +
                ") = (" +
                n +
                "/" +
                m +
                ")(" +
                sExp +
                "/" +
                r +
                ") log_" +
                a +
                " " +
                b +
                " · log_" +
                b +
                " " +
                a +
                " = " +
                ansTxt +
                "。"
            },
            distractors: [
              {
                text: d1Txt,
                why: "錯誤原因：將底數次方與真數次方移出位置顛倒，誤算成 (" + m + "/" + n + ")(" + r + "/" + sExp + ") = " + d1Txt + "。"
              },
              {
                text: d2Txt,
                why: "錯誤原因：遺漏底數次方移至分母的步驟，只將真數次方相乘得 " + d2Txt + "。"
              },
              {
                text: d3Txt,
                why: "錯誤原因：誤把兩係數相乘當成相加，錯算為 " + n + "/" + m + " + " + sExp + "/" + r + " = " + d3Txt + "。"
              }
            ],
            steps: [
              "步驟 1：將各底數與真數化為質因數次方：" + A + " = " + a + "^" + m + "、" + B + " = " + b + "^" + n + "、" + C + " = " + b + "^" + r + "、" + D + " = " + a + "^" + sExp + "。",
              "步驟 2：套用 log_(a^m)(b^n) = (n/m) log_a b，原式化為 (" + n + "/" + m + ") log_" + a + " " + b + " × (" + sExp + "/" + r + ") log_" + b + " " + a + "。",
              "步驟 3：由換底倒數性質 log_" + a + " " + b + " × log_" + b + " " + a + " = 1，得結果為 " + ansTxt + "。"
            ],
            conceptBasis: "換底與次方移出性質：log_(a^m)(b^n) = (n/m) log_a b，且 log_a b · log_b a = 1。"
          });
        } else {
          var bList = [2, 3, 5, 2, 3, 5];
          var base = bList[idx % 6];
          var k1 = 1 + ((idx + s) % 2);
          var k2 = 1 + ((idx * 2 + s) % 3);
          var u = base === 2 ? 3 : 2;
          var t = base === 5 ? 3 : 5;
          var X = u * Math.pow(base, k1);
          var Y = t * Math.pow(base, k2);
          var Z = u * u * t;
          var ans = 2 * k1 + k2;
          var d1 = k1 + k2;
          var d2 = 2 * (k1 + k2);
          var d3 = Math.pow(base, ans);
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "對數運算參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "計算下列同底對數算式的值：2 log_" +
              base +
              "(" +
              X +
              ") + log_" +
              base +
              "(" +
              Y +
              ") − log_" +
              base +
              "(" +
              Z +
              ") = ？",
            correct: {
              text: String(ans),
              why:
                "正確原因：合併真數為 (" +
                X +
                "² × " +
                Y +
                ") / " +
                Z +
                " = " +
                base +
                "^" +
                ans +
                "，取 log_" +
                base +
                " 得 " +
                ans +
                "。"
            },
            distractors: [
              {
                text: String(d1),
                why: "錯誤原因：忘記將係數 2 移入真數次方，導致底數次方少算一次（算成 " + k1 + " + " + k2 + " = " + d1 + "）。"
              },
              {
                text: String(d2),
                why: "錯誤原因：誤將係數 2 同時乘到第二項 log_" + base + "(" + Y + ") 上，得出 2(" + k1 + " + " + k2 + ") = " + d2 + "。"
              },
              {
                text: String(d3),
                why: "錯誤原因：化簡出合併真數為 " + d3 + " 後，忘記再取以 " + base + " 為底的對數。"
              }
            ],
            steps: [
              "步驟 1：先將係數移為真數次方：2 log_" + base + "(" + X + ") = log_" + base + "(" + X + "²)。",
              "步驟 2：依同底對數「相加化乘、相減化除」合併真數：(" + X + "² × " + Y + ") / " + Z + " = " + base + "^" + ans + "。",
              "步驟 3：求值 log_" + base + "(" + base + "^" + ans + ") = " + ans + "。"
            ],
            conceptBasis: "同底對數運算律：c log_b x = log_b(x^c)，log_b x + log_b y − log_b z = log_b(xy/z)。"
          });
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-1-u2-gen2",
        unitId: "m2-1-u2",
        difficulty: "standard",
        isExtended: false,
        title: "常用對數求次方位數、首尾數與最高位數字"
      },
      function (v, s, meta) {
        var LOG10K = { 2: 3010, 3: 4771, 5: 6990, 6: 7781, 7: 8451, 12: 10791 };
        var LEAD_BOUNDS = [0, 3010, 4771, 6020, 6990, 7781, 8451, 9030, 9542, 10000];
        var idx = Math.floor(v / 2);
        var bases = [2, 3, 5, 6, 7, 12];
        var a = bases[idx % 6];
        if (v % 2 === 0) {
          // 選擇 n 使尾數遠離邊界
          var n = 23 + idx * 7 + s * 4;
          var total10k = n * LOG10K[a];
          var mant10k = total10k % 10000;
          // 微調避免落於邊界 ±80 內
          var nearBound = false;
          for (var bIdx = 0; bIdx < LEAD_BOUNDS.length; bIdx++) {
            if (Math.abs(mant10k - LEAD_BOUNDS[bIdx]) < 80) {
              nearBound = true;
              break;
            }
          }
          if (nearBound) {
            n += 1;
            total10k = n * LOG10K[a];
            mant10k = total10k % 10000;
          }
          var charVal = Math.floor(total10k / 10000);
          var digits = charVal + 1;
          var lead = 1;
          for (var d = 1; d <= 9; d++) {
            if (mant10k >= LEAD_BOUNDS[d - 1] && mant10k < LEAD_BOUNDS[d]) {
              lead = d;
              break;
            }
          }
          var mantFirst = Math.floor(mant10k / 1000);
          var wrongLead = mantFirst >= 1 && mantFirst <= 9 && mantFirst !== lead ? mantFirst : (lead % 9) + 1;
          var valStr = (total10k / 10000).toFixed(4);
          var mantStr = (mant10k / 10000).toFixed(4);
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "常用對數參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 1,
            stem:
              "已知 log 2 ≈ 0.3010、log 3 ≈ 0.4771、log 7 ≈ 0.8451，試求 " +
              a +
              "^" +
              n +
              " 展開後為幾位正整數，且其最高位數字為何？",
            correct: {
              text: digits + " 位數，最高位數字為 " + lead,
              why:
                "正確原因：log(" +
                a +
                "^" +
                n +
                ") ≈ " +
                valStr +
                "，首數為 " +
                charVal +
                " 故為 " +
                digits +
                " 位數；尾數 " +
                mantStr +
                " 介於 log " +
                lead +
                " 與 log " +
                (lead + 1) +
                " 之間，最高位為 " +
                lead +
                "。"
            },
            distractors: [
              {
                text: charVal + " 位數，最高位數字為 " + lead,
                why: "錯誤原因：將首數 " + charVal + " 直接當作位數，忘記正整數位數等於「首數 + 1」。"
              },
              {
                text: digits + " 位數，最高位數字為 " + wrongLead,
                why:
                  "錯誤原因：未將尾數 " +
                  mantStr +
                  " 與 log 1 ~ log 9 對照，誤把尾數估成數字 " +
                  wrongLead +
                  "。"
              },
              {
                text: charVal + " 位數，最高位數字為 " + wrongLead,
                why: "錯誤原因：同時遺漏位數須加 1，且最高位數字對照錯誤。"
              }
            ],
            steps: [
              "步驟 1：計算 log(" + a + "^" + n + ") = " + n + " × log " + a + " ≈ " + n + " × " + (LOG10K[a] / 10000).toFixed(4) + " = " + valStr + "。",
              "步驟 2：拆分為首數 " + charVal + " 與尾數 " + mantStr + "，因正整數位數 = 首數 + 1，故為 " + digits + " 位數。",
              "步驟 3：因 log " + lead + " ≤ " + mantStr + " < log " + (lead + 1) + "，故最高位數字為 " + lead + "。"
            ],
            conceptBasis: "若 log N = c + m（c ∈ ℤ，0 ≤ m < 1），當 c ≥ 0 時 N 為 c + 1 位數，最高位數字由 m 所落區間 [log d, log(d+1)) 決定。"
          });
        } else {
          var nNeg = 19 + idx * 6 + s * 5;
          var pos10k = nNeg * LOG10K[a];
          if (pos10k % 10000 === 0) {
            nNeg += 1;
            pos10k = nNeg * LOG10K[a];
          }
          var mFloor = Math.floor(pos10k / 10000);
          var firstNz = mFloor + 1;
          var negValStr = "−" + (pos10k / 10000).toFixed(4);
          var posMantStr = ((10000 - (pos10k % 10000)) / 10000).toFixed(4);
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "常用對數參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 1,
            stem:
              "已知 log 2 ≈ 0.3010、log 3 ≈ 0.4771、log 7 ≈ 0.8451，將 (1/" +
              a +
              ")^" +
              nNeg +
              " 化為小數時，從小數點後第幾位開始出現不為 0 的數字？",
            correct: {
              text: "小數點後第 " + firstNz + " 位",
              why:
                "正確原因：log((1/" +
                a +
                ")^" +
                nNeg +
                ") ≈ " +
                negValStr +
                " = −" +
                firstNz +
                " + " +
                posMantStr +
                "，首數為 −" +
                firstNz +
                "，故從小數點後第 " +
                firstNz +
                " 位開始非 0。"
            },
            distractors: [
              {
                text: "小數點後第 " + mFloor + " 位",
                why: "錯誤原因：直接截取 " + negValStr + " 的整數部分 −" + mFloor + "，忘記尾數必須介於 [0, 1) 而少借位 1。"
              },
              {
                text: "小數點後第 " + (firstNz + 1) + " 位",
                why: "錯誤原因：將負首數絕對值多加 1，與正整數位數公式混淆。"
              },
              {
                text: "小數點後第 " + (mFloor - 1) + " 位",
                why: "錯誤原因：錯誤將整數部分減 1 處理，導致位次少算 2 位。"
              }
            ],
            steps: [
              "步驟 1：計算 log((1/" + a + ")^" + nNeg + ") = −" + nNeg + " log " + a + " ≈ " + negValStr + "。",
              "步驟 2：改寫為合法首數與正尾數：−" + firstNz + " + " + posMantStr + "，得首數為 −" + firstNz + "。",
              "步驟 3：首數為 −k 代表從小數點後第 k 位開始出現非 0 數字，故為第 " + firstNz + " 位。"
            ],
            conceptBasis: "若 log N = −k + m（k ∈ ℕ，0 ≤ m < 1），則 N 化為小數後從小數點後第 k 位始現非零數字。"
          });
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-1-u2-gen3",
        unitId: "m2-1-u2",
        difficulty: "advanced",
        isExtended: true,
        title: "放射性半衰期與連續複利自然對數模型"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          // 放射性衰減：明定 log 2 ≈ 0.30，T = 3u，解 t = T * (-log(p/100)) / 0.30 = num * u（精確整數）
          var cases = [
            { pct: 10, num: 10, logExpr: "−log 0.10 = 1.00" },
            { pct: 1, num: 20, logExpr: "−log 0.01 = 2.00" },
            { pct: 20, num: 7, logExpr: "−log 0.20 = 1 − log 2 ≈ 0.70" },
            { pct: 5, num: 13, logExpr: "−log 0.05 = 1 + log 2 ≈ 1.30" },
            { pct: 4, num: 14, logExpr: "−log 0.04 = 2 − 2 log 2 ≈ 1.40" },
            { pct: 2, num: 17, logExpr: "−log 0.02 = 2 − log 2 ≈ 1.70" }
          ];
          var cs = cases[idx % 6];
          var u = 2 + ((idx + s) % 5) + Math.floor(s / 5);
          var T = 3 * u;
          var ans = cs.num * u;
          var d1 = (cs.num + 3) * u;
          var d2 = (cs.num - 3) * u;
          var d3 = 2 * cs.num * u;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "衰減模型超綱參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "某放射性同位素的半衰期為 T = " +
              T +
              " 年，其殘留量滿足 N(t) = N₀(1/2)^(t/T)。若以 log 2 ≈ 0.30 估算，問經過約多少年後，該同位素的殘留量會降至原本的 " +
              cs.pct +
              "%？",
            correct: {
              text: ans + " 年",
              why:
                "正確原因：由 (1/2)^(t/" +
                T +
                ") = " +
                cs.pct +
                "/100 兩邊取常用對數得 t/" +
                T +
                " = (" +
                (cs.num / 10).toFixed(2) +
                ")/0.30 = " +
                cs.num +
                "/3，故 t = " +
                ans +
                " 年。"
            },
            distractors: [
              {
                text: d1 + " 年",
                why: "錯誤原因：多加了一個半衰期 " + T + " 年（誤將起點 t = 0 計為第一次半衰）。"
              },
              {
                text: d2 + " 年",
                why: "錯誤原因：少算了一個半衰期 " + T + " 年（次方次數減 1 失誤）。"
              },
              {
                text: d3 + " 年",
                why: "錯誤原因：計算對數比值時多乘係數 2，導致估算時間加倍為 " + d3 + " 年。"
              }
            ],
            steps: [
              "步驟 1：列式 (1/2)^(t/" + T + ") = " + cs.pct + "% = " + (cs.pct / 100) + "。",
              "步驟 2：兩邊取常用對數得 (t/" + T + ") log 2 = " + cs.logExpr + "。",
              "步驟 3：代入 log 2 ≈ 0.30，解得 t = " + T + " × (" + (cs.num / 10).toFixed(2) + " / 0.30) = " + ans + " 年。"
            ],
            conceptBasis: "[超綱延伸] 指數衰減半衰期模型：N(t) = N₀(1/2)^(t/T)，取對數得 t = T · [−log(N/N₀)] / log 2。"
          });
        } else {
          // 連續複利 A = P e^(rt)，明定 ln 2 ≈ 0.70, ln 3 ≈ 1.10, ln 5 ≈ 1.60
          var multCases = [
            { M: 2, L10: 7, lnExpr: "ln 2 ≈ 0.70" },
            { M: 3, L10: 11, lnExpr: "ln 3 ≈ 1.10" },
            { M: 4, L10: 14, lnExpr: "ln 4 = 2 ln 2 ≈ 1.40" },
            { M: 5, L10: 16, lnExpr: "ln 5 ≈ 1.60" },
            { M: 6, L10: 18, lnExpr: "ln 6 = ln 2 + ln 3 ≈ 1.80" },
            { M: 8, L10: 21, lnExpr: "ln 8 = 3 ln 2 ≈ 2.10" }
          ];
          var mc = multCases[idx % 6];
          var rates = [
            { rPct: "5%", rMult: 20, rDec: "0.05" },
            { rPct: "2%", rMult: 50, rDec: "0.02" },
            { rPct: "10%", rMult: 10, rDec: "0.10" },
            { rPct: "1%", rMult: 100, rDec: "0.01" },
            { rPct: "2.5%", rMult: 40, rDec: "0.025" }
          ];
          var rt = rates[(s + idx) % rates.length];
          var ansT = (mc.L10 * rt.rMult) / 10;
          var d1T = (mc.M - 1) * rt.rMult;
          var d2T = mc.M * rt.rMult;
          var d3T = ((mc.L10 + 10) * rt.rMult) / 10;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "連續複利超綱參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "一筆基金以年利率 r = " +
              rt.rPct +
              " 依連續複利公式 A(t) = P e^(rt) 成長。若以 ln 2 ≈ 0.70、ln 3 ≈ 1.10、ln 5 ≈ 1.60 估算，問本利和成長為原本的 " +
              mc.M +
              " 倍約需多少年？",
            correct: {
              text: ansT + " 年",
              why:
                "正確原因：由 e^(rt) = " +
                mc.M +
                " 取自然對數得 t = (" +
                mc.lnExpr +
                ") / " +
                rt.rDec +
                " = " +
                ansT +
                " 年。"
            },
            distractors: [
              {
                text: d1T + " 年",
                why: "錯誤原因：誤用單利公式 P(1 + rt) = " + mc.M + "P，算出 (" + (mc.M - 1) + ")/" + rt.rDec + " = " + d1T + " 年。"
              },
              {
                text: d2T + " 年",
                why: "錯誤原因：忘記取自然對數 ln，直接將倍數除以年利率算成 " + mc.M + "/" + rt.rDec + " = " + d2T + " 年。"
              },
              {
                text: d3T + " 年",
                why: "錯誤原因：取自然對數時誤將分子多加 1（錯算成 (1 + ln " + mc.M + ")/r = " + d3T + " 年）。"
              }
            ],
            steps: [
              "步驟 1：依題意設 P e^(" + rt.rDec + " t) = " + mc.M + "P，消去 P 得 e^(" + rt.rDec + " t) = " + mc.M + "。",
              "步驟 2：兩邊取自然對數得 " + rt.rDec + " t = " + mc.lnExpr + "。",
              "步驟 3：解得 t = " + (mc.L10 / 10).toFixed(2) + " / " + rt.rDec + " = " + ansT + " 年。"
            ],
            conceptBasis: "[超綱延伸] 連續複利模型 A(t) = P e^(rt)（自然常數 e），成長至 M 倍所需時間為 t = (ln M) / r。"
          });
        }
      }
    ),

    /* ======================================================================
       3. m2-1-u3（平面向量）
       ====================================================================== */
    makeGen(
      {
        templateId: "m2-1-u3-gen1",
        unitId: "m2-1-u3",
        difficulty: "basic",
        isExtended: false,
        title: "平面向量線性組合、內積與夾角餘弦"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          var x1 = 2 + ((idx + s) % 4);
          var y1 = 1 + ((idx * 2 + s) % 3);
          var x2 = 1 + ((idx + s * 2) % 3);
          var y2 = -(2 + ((idx + s) % 3));
          var p = 2 + (s % 2);
          var q = 1 + (idx % 2);
          var ux = p * x1 + q * x2;
          var uy = p * y1 + q * y2;
          var vx = x1 - x2;
          var vy = y1 - y2;
          // 避免 vx=0 或 vy=0 使某干擾項碰撞
          if (vx === 0) vx = 2;
          var ans = ux * vx + uy * vy;
          var d1 = ux * vy - uy * vx;
          var d2 = ux * vx - uy * vy;
          var u2x = p * x1 - q * x2;
          var u2y = p * y1 - q * y2;
          var d3 = u2x * vx + u2y * vy;
          // 嚴格防碰撞檢查（以明確錯算式替換）
          var used = {};
          used[ans] = true;
          var dList = [
            { val: d1, why: "錯誤原因：將內積公式與行列式混淆，誤算成 " + ux + "×(" + fmtNum(vy) + ") − (" + fmtNum(uy) + ")×(" + fmtNum(vx) + ") = " + fmtNum(d1) + "。" },
            { val: d2, why: "錯誤原因：計算內積時把兩分量乘積之和誤寫成相減，算成 " + ux + "×(" + fmtNum(vx) + ") − (" + fmtNum(uy) + ")×(" + fmtNum(vy) + ") = " + fmtNum(d2) + "。" },
            { val: d3, why: "錯誤原因：求 u 向量時把 +" + q + "b 誤算成 −" + q + "b，得出錯誤內積 " + fmtNum(d3) + "。" }
          ];
          var fallbacks = [
            { val: ans + ux, why: "錯誤原因：計算 x 分量乘積時多加一次 u 的 x 分量。" },
            { val: -ans, why: "錯誤原因：計算差向量 v 時方向顛倒成 b − a，導致內積變號。" },
            { val: ans + 2 * uy * vy, why: "錯誤原因：計算 y 分量相乘時符號出錯。" }
          ];
          var fbIdx = 0;
          for (var di = 0; di < 3; di++) {
            while (used[dList[di].val] && fbIdx < fallbacks.length) {
              dList[di] = fallbacks[fbIdx++];
            }
            used[dList[di].val] = true;
          }
          // 寫回正確 b 的 x2 若曾修正 vx
          var realX2 = x1 - vx;
          var realUx = p * x1 + q * realX2;
          var realAns = realUx * vx + uy * vy;
          if (realAns !== ans) {
            // 若上面觸發 vx 修正，重算確保 100% 精確
            x2 = realX2;
            ux = realUx;
            ans = realAns;
            d1 = ux * vy - uy * vx;
            d2 = ux * vx - uy * vy;
            u2x = p * x1 - q * x2;
            d3 = u2x * vx + u2y * vy;
            used = {};
            used[ans] = true;
            dList = [
              { val: d1, why: "錯誤原因：將內積公式與行列式混淆，誤算成 " + ux + "×(" + fmtNum(vy) + ") − (" + fmtNum(uy) + ")×(" + fmtNum(vx) + ") = " + fmtNum(d1) + "。" },
              { val: d2, why: "錯誤原因：計算內積時把兩分量乘積之和誤寫成相減，算成 " + fmtNum(d2) + "。" },
              { val: d3, why: "錯誤原因：求 u 向量時把 +" + q + "b 誤算成 −" + q + "b，得出錯誤內積 " + fmtNum(d3) + "。" }
            ];
            var fb2 = [
              { val: -ans, why: "錯誤原因：將向量差 a − b 算成 b − a，導致內積變號。" },
              { val: ans + 4, why: "錯誤原因：線性組合係數相加計算偏差。" },
              { val: ans - 4, why: "錯誤原因：內積項加減符號運算偏差。" }
            ];
            var f2 = 0;
            for (var dj = 0; dj < 3; dj++) {
              while (used[dList[dj].val] && f2 < fb2.length) {
                dList[dj] = fb2[f2++];
              }
              used[dList[dj].val] = true;
            }
          }
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "向量內積參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "已知平面向量 a = " +
              fmtVec2(x1, y1) +
              "，b = " +
              fmtVec2(x2, y2) +
              "。令 u = " +
              p +
              "a + " +
              q +
              "b，v = a − b，求內積 u · v 之值為何？",
            correct: {
              text: fmtNum(ans),
              why:
                "正確原因：u = " +
                fmtVec2(ux, uy) +
                "，v = " +
                fmtVec2(vx, vy) +
                "，內積 u · v = (" +
                fmtNum(ux) +
                ")(" +
                fmtNum(vx) +
                ") + (" +
                fmtNum(uy) +
                ")(" +
                fmtNum(vy) +
                ") = " +
                fmtNum(ans) +
                "。"
            },
            distractors: dList.map(function (item) {
              return { text: fmtNum(item.val), why: item.why };
            }),
            steps: [
              "步驟 1：計算線性組合 u = " + p + fmtVec2(x1, y1) + " + " + q + fmtVec2(x2, y2) + " = " + fmtVec2(ux, uy) + "。",
              "步驟 2：計算差向量 v = a − b = " + fmtVec2(vx, vy) + "。",
              "步驟 3：計算內積 u · v = (" + fmtNum(ux) + ")(" + fmtNum(vx) + ") + (" + fmtNum(uy) + ")(" + fmtNum(vy) + ") = " + fmtNum(ans) + "。"
            ],
            conceptBasis: "向量線性組合與坐標內積：(x₁, y₁) · (x₂, y₂) = x₁x₂ + y₁y₂。"
          });
        } else {
          var pairIdx = [
            [0, 1],
            [0, 2],
            [1, 2],
            [0, 3],
            [1, 3],
            [2, 3]
          ];
          var pr = pairIdx[(idx + s) % pairIdx.length];
          var tA = PYTH2[pr[0]];
          var tB = PYTH2[pr[1]];
          var ax = s % 2 === 0 ? tA[0] : tA[1];
          var ay = s % 2 === 0 ? tA[1] : tA[0];
          var rA = tA[2];
          var bx = tB[0];
          var by = -tB[1];
          var rB = tB[2];
          var dot = ax * bx + ay * by;
          var detAbs = Math.abs(ax * by - ay * bx);
          var den = rA * rB;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "向量夾角參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "已知平面向量 a = " +
              fmtVec2(ax, ay) +
              "，b = " +
              fmtVec2(bx, by) +
              "，設兩向量夾角為 θ，求 cos θ 之值為何？",
            correct: {
              text: fmtFrac(dot, den),
              why:
                "正確原因：|a| = " +
                rA +
                "，|b| = " +
                rB +
                "，a · b = " +
                fmtNum(dot) +
                "，故 cos θ = (a · b)/(|a||b|) = " +
                fmtFrac(dot, den) +
                "。"
            },
            distractors: [
              {
                text: fmtFrac(-dot, den),
                why: "錯誤原因：計算內積時遺漏負號，導致 cos θ 正負號顛倒。"
              },
              {
                text: fmtFrac(detAbs, den),
                why: "錯誤原因：分子誤用行列式絕對值 |x₁y₂ − y₁x₂| = " + detAbs + "，算出來的實為 sin θ。"
              },
              {
                text: fmtFrac(dot, rA + rB),
                why: "錯誤原因：分母誤將兩向量長度相加 |a| + |b| = " + (rA + rB) + " 而非相乘 |a||b| = " + den + "。"
              }
            ],
            steps: [
              "步驟 1：求兩向量長度：|a| = √(" + ax + "² + " + ay + "²) = " + rA + "，|b| = √(" + bx + "² + (" + fmtNum(by) + ")²) = " + rB + "。",
              "步驟 2：求內積 a · b = (" + ax + ")(" + bx + ") + (" + ay + ")(" + fmtNum(by) + ") = " + fmtNum(dot) + "。",
              "步驟 3：代入夾角餘弦公式 cos θ = (a · b)/(|a||b|) = " + fmtFrac(dot, den) + "。"
            ],
            conceptBasis: "平面向量夾角公式：cos θ = (a · b) / (|a||b|)。"
          });
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-1-u3-gen2",
        unitId: "m2-1-u3",
        difficulty: "standard",
        isExtended: false,
        title: "正射影向量與二階行列式面積"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          var bVecs = [
            [1, 2],
            [2, 1],
            [1, 3],
            [2, 3],
            [3, 1],
            [3, 2]
          ];
          var bv = bVecs[(idx + s) % bVecs.length];
          var bx = bv[0];
          var by = bv[1];
          var bNorm2 = bx * bx + by * by;
          var kList = [2, -2, 3, -3, 2, -2];
          var k = kList[(idx + s) % kList.length];
          var m = (idx + s) % 2 === 0 ? 1 : -1;
          // a = k*b + m*(-by, bx) => proj_b(a) = k*b
          var ax = k * bx - m * by;
          var ay = k * by + m * bx;
          var dot = ax * bx + ay * by; // = k * bNorm2
          var px = k * bx;
          var py = k * by;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "正射影參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 1,
            stem:
              "已知平面向量 a = " +
              fmtVec2(ax, ay) +
              "，b = " +
              fmtVec2(bx, by) +
              "，求向量 a 在向量 b 上的正射影向量為何？",
            correct: {
              text: fmtVec2(px, py),
              why:
                "正確原因：a · b = " +
                fmtNum(dot) +
                "，|b|² = " +
                bNorm2 +
                "，故正射影為 (" +
                fmtNum(dot) +
                "/" +
                bNorm2 +
                ")b = " +
                fmtNum(k) +
                fmtVec2(bx, by) +
                " = " +
                fmtVec2(px, py) +
                "。"
            },
            distractors: [
              {
                text: fmtVec2(dot * bx, dot * by),
                why: "錯誤原因：套用正射影公式時忘記除以 |b|² = " + bNorm2 + "，直接算成 (a · b)b。"
              },
              {
                text: fmtVec2(-m * by, m * bx),
                why: "錯誤原因：算出的是與 b 垂直的分量 a − proj_b(a)，而非平行於 b 的正射影。"
              },
              {
                text: fmtVec2(-px, -py),
                why: "錯誤原因：計算內積 a · b 正負號顛倒，導致正射影方向相反。"
              }
            ],
            steps: [
              "步驟 1：計算內積 a · b = (" + fmtNum(ax) + ")(" + bx + ") + (" + fmtNum(ay) + ")(" + by + ") = " + fmtNum(dot) + "。",
              "步驟 2：計算被投影向量長度平方 |b|² = " + bx + "² + " + by + "² = " + bNorm2 + "。",
              "步驟 3：代入正射影公式 ((a · b)/|b|²) b = (" + fmtNum(dot) + "/" + bNorm2 + ")" + fmtVec2(bx, by) + " = " + fmtVec2(px, py) + "。"
            ],
            conceptBasis: "向量 a 在 b 上的正射影向量為 ((a · b) / |b|²) b。"
          });
        } else {
          // 向量所張三角形 / 平行四邊形面積 |det|
          var x1 = 2 + ((idx + s) % 4);
          var y1 = 1 + (idx % 3);
          var x2 = 1 + ((idx + s) % 3);
          var y2 = 4 + ((idx * 2 + s) % 4);
          // 確保 det = x1*y2 - y1*x2 為偶數且 > 0
          var det = x1 * y2 - y1 * x2;
          if (det <= 0) {
            y2 += 4;
            det = x1 * y2 - y1 * x2;
          }
          if (det % 2 !== 0) {
            x1 += 1;
            det = x1 * y2 - y1 * x2;
            if (det % 2 !== 0) {
              y2 += 1;
              det = x1 * y2 - y1 * x2;
            }
          }
          if (x1 * y2 + y1 * x2 === 2 * det) {
            y2 += 2;
            det = x1 * y2 - y1 * x2;
          }
          var triArea = det / 2;
          var dotVal = x1 * x2 + y1 * y2;
          var sumDet = x1 * y2 + y1 * x2;
          var askTri = s % 2 === 0;
          if (askTri) {
            var d3Val = dotVal !== triArea && dotVal !== det && dotVal !== sumDet / 2 ? dotVal : det + 2;
            return packQ({
              templateId: meta.templateId,
              unitId: meta.unitId,
              difficulty: meta.difficulty,
              isExtended: meta.isExtended,
              sourceTag: "行列式面積參數",
              variantIndex: v,
              seedOffset: s,
              rotateIdx: v + s + 1,
              stem:
                "已知平面上兩向量 u = " +
                fmtVec2(x1, y1) +
                " 與 v = " +
                fmtVec2(x2, y2) +
                "，則由 u、v 所張成的三角形面積為何？",
              correct: {
                text: String(triArea),
                why:
                  "正確原因：三角形面積 = (1/2)|" +
                  x1 +
                  "×" +
                  y2 +
                  " − " +
                  y1 +
                  "×" +
                  x2 +
                  "| = (1/2)×" +
                  det +
                  " = " +
                  triArea +
                  "。"
              },
              distractors: [
                {
                  text: String(det),
                  why: "錯誤原因：忘記乘上 1/2，" + det + " 實為平行四邊形面積而非三角形面積。"
                },
                {
                  text: fmtFrac(sumDet, 2),
                  why: "錯誤原因：二階行列式中間減號誤寫成加號，算成 (1/2)|x₁y₂ + y₁x₂|。"
                },
                {
                  text: String(d3Val),
                  why:
                    d3Val === dotVal
                      ? "錯誤原因：誤將兩向量內積 u · v = " + dotVal + " 當作面積。"
                      : "錯誤原因：行列式對角乘積計算偏差。"
                }
              ],
              steps: [
                "步驟 1：計算二階行列式 det(u, v) = " + x1 + "×" + y2 + " − " + y1 + "×" + x2 + " = " + det + "。",
                "步驟 2：平行四邊形面積為 |det| = " + det + "。",
                "步驟 3：三角形面積為平行四邊形面積的一半，故為 " + det + "/2 = " + triArea + "。"
              ],
              conceptBasis: "平面兩向量所張平行四邊形面積為 |x₁y₂ − y₁x₂|，三角形面積為其一半。"
            });
          } else {
            var pD3 = dotVal !== det && dotVal !== triArea && dotVal !== sumDet ? dotVal : det + 4;
            return packQ({
              templateId: meta.templateId,
              unitId: meta.unitId,
              difficulty: meta.difficulty,
              isExtended: meta.isExtended,
              sourceTag: "行列式面積參數",
              variantIndex: v,
              seedOffset: s,
              rotateIdx: v + s + 1,
              stem:
                "已知平面上兩向量 u = " +
                fmtVec2(x1, y1) +
                " 與 v = " +
                fmtVec2(x2, y2) +
                "，則由 u、v 所張成的平行四邊形面積為何？",
              correct: {
                text: String(det),
                why:
                  "正確原因：平行四邊形面積 = |" +
                  x1 +
                  "×" +
                  y2 +
                  " − " +
                  y1 +
                  "×" +
                  x2 +
                  "| = " +
                  det +
                  "。"
              },
              distractors: [
                {
                  text: String(triArea),
                  why: "錯誤原因：多乘了係數 1/2，" + triArea + " 實為三角形面積。"
                },
                {
                  text: String(sumDet),
                  why: "錯誤原因：二階行列式中間減號誤寫成加號，算成 |x₁y₂ + y₁x₂| = " + sumDet + "。"
                },
                {
                  text: String(pD3),
                  why:
                    pD3 === dotVal
                      ? "錯誤原因：將行列式面積誤算成內積 u · v = " + dotVal + "。"
                      : "錯誤原因：行列式對角乘積計算失誤。"
                }
              ],
              steps: [
                "步驟 1：列二階行列式 det(u, v) = x₁y₂ − y₁x₂ = " + x1 + "×" + y2 + " − " + y1 + "×" + x2 + "。",
                "步驟 2：計算得 " + (x1 * y2) + " − " + (y1 * x2) + " = " + det + "。",
                "步驟 3：取絕對值得平行四邊形面積為 " + det + "。"
              ],
              conceptBasis: "平面兩向量所張平行四邊形面積等於其二階行列式之絕對值 |x₁y₂ − y₁x₂|。"
            });
          }
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-1-u3-gen3",
        unitId: "m2-1-u3",
        difficulty: "advanced",
        isExtended: true,
        title: "平移圓二元柯西與三元柯西不等式極值"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          var tri = PYTH2[(idx + s) % 6];
          var a = tri[0];
          var b = tri[1];
          var R = tri[2];
          var h = 1 + ((idx + s) % 3);
          var k = 1 + ((idx * 2 + s) % 3);
          var r = 2 + ((idx + s) % 4);
          var shift = a * h + b * k;
          var ans = R * r + shift;
          var d1 = R * r;
          var d2 = R * r * r + shift;
          var d3 = R * r - shift;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "柯西不等式參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "已知實數 x, y 滿足 (x − " +
              h +
              ")² + (y − " +
              k +
              ")² = " +
              r * r +
              "，求線性式 " +
              a +
              "x + " +
              b +
              "y 的最大值為何？",
            correct: {
              text: String(ans),
              why:
                "正確原因：配湊為 " +
                a +
                "(x − " +
                h +
                ") + " +
                b +
                "(y − " +
                k +
                ") + " +
                shift +
                "，由柯西不等式得最大值 " +
                R +
                "×" +
                r +
                " + " +
                shift +
                " = " +
                ans +
                "。"
            },
            distractors: [
              {
                text: String(d1),
                why: "錯誤原因：套用柯西不等式求出 Rr = " + d1 + " 後，遺漏加回圓心平移常數項 " + shift + "。"
              },
              {
                text: String(d2),
                why: "錯誤原因：忘記將半徑平方 " + r * r + " 開根號，誤算成 " + R + "×" + r * r + " + " + shift + " = " + d2 + "。"
              },
              {
                text: String(d3),
                why: "錯誤原因：配湊平移常數項時符號寫反，將 +" + shift + " 誤減為 −" + shift + "。"
              }
            ],
            steps: [
              "步驟 1：將目標式依圓心平移配湊：" + a + "x + " + b + "y = " + a + "(x − " + h + ") + " + b + "(y − " + k + ") + (" + a + "×" + h + " + " + b + "×" + k + ")。",
              "步驟 2：套用柯西不等式：[ " + a + "(x−" + h + ") + " + b + "(y−" + k + ") ]² ≤ (" + a + "² + " + b + "²)[(x−" + h + ")² + (y−" + k + ")²] = " + R * R + " × " + r * r + "。",
              "步驟 3：開根號得前段最大值為 " + R * r + "，加上平移項 " + shift + " 得最大值 " + ans + "。"
            ],
            conceptBasis: "[超綱延伸] 平移配湊與二元柯西不等式：(a²+b²)(u²+v²) ≥ (au+bv)²。"
          });
        } else {
          var q4 = PYTH3[(idx + s) % PYTH3.length];
          var a3 = q4[0];
          var b3 = q4[1];
          var c3 = q4[2];
          var d3Norm = q4[3];
          var rad = 2 + ((idx + s) % 4); // rad ∈ {2,3,4,5} < d3Norm ∈ {6,7,9,11}
          var ans3 = d3Norm * rad;
          var w1 = (a3 + b3 + c3) * rad;
          var w2 = d3Norm * rad * rad;
          var w3 = d3Norm * d3Norm * rad;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "三元柯西超綱參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "已知實數 x, y, z 滿足 x² + y² + z² = " +
              rad * rad +
              "，運用三元柯西不等式，求 " +
              a3 +
              "x + " +
              b3 +
              "y + " +
              c3 +
              "z 的最大值為何？",
            correct: {
              text: String(ans3),
              why:
                "正確原因：由 (" +
                a3 +
                "²+" +
                b3 +
                "²+" +
                c3 +
                "²)(x²+y²+z²) ≥ (" +
                a3 +
                "x+" +
                b3 +
                "y+" +
                c3 +
                "z)²，得最大值 √(" +
                d3Norm * d3Norm +
                "×" +
                rad * rad +
                ") = " +
                ans3 +
                "。"
            },
            distractors: [
              {
                text: String(w1),
                why: "錯誤原因：誤將係數直接相加乘以半徑 (" + a3 + "+" + b3 + "+" + c3 + ")×" + rad + " = " + w1 + "。"
              },
              {
                text: String(w2),
                why: "錯誤原因：右式半徑平方 " + rad * rad + " 忘記開根號，誤算成 " + d3Norm + "×" + rad * rad + " = " + w2 + "。"
              },
              {
                text: String(w3),
                why: "錯誤原因：係數平方和 " + d3Norm * d3Norm + " 忘記開根號，誤算成 " + d3Norm * d3Norm + "×" + rad + " = " + w3 + "。"
              }
            ],
            steps: [
              "步驟 1：計算係數向量長度平方：" + a3 + "² + " + b3 + "² + " + c3 + "² = " + d3Norm * d3Norm + " = " + d3Norm + "²。",
              "步驟 2：依三元柯西不等式 (" + a3 + "x + " + b3 + "y + " + c3 + "z)² ≤ " + d3Norm + "² × " + rad + "²。",
              "步驟 3：兩邊開根號得最大值為 " + d3Norm + " × " + rad + " = " + ans3 + "。"
            ],
            conceptBasis: "[超綱延伸] 三元柯西不等式：(a²+b²+c²)(x²+y²+z²) ≥ (ax+by+cz)²。"
          });
        }
      }
    ),

    /* ======================================================================
       4. m2-2-u1（空間向量與平直）
       ====================================================================== */
    makeGen(
      {
        templateId: "m2-2-u1-gen1",
        unitId: "m2-2-u1",
        difficulty: "basic",
        isExtended: false,
        title: "空間向量外積與三角形面積"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          var u1 = 1 + ((idx + s) % 3);
          var u2 = 2 + (idx % 3);
          var u3 = -(1 + (s % 2));
          var v1 = 2 + ((idx + s) % 2);
          var v2 = -(1 + ((idx + s) % 3));
          var v3 = 1 + ((idx * 2 + s) % 3);
          var cx = u2 * v3 - u3 * v2;
          var cy = u3 * v1 - u1 * v3;
          var cz = u1 * v2 - u2 * v1;
          // 確保 cy !== 0 使 D2 與正確項必異
          if (cy === 0) {
            v3 += 1;
            cx = u2 * v3 - u3 * v2;
            cy = u3 * v1 - u1 * v3;
          }
          var p1 = u1 * v1;
          var p2 = u2 * v2;
          var p3 = u3 * v3;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "空間外積參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "已知空間向量 u = " +
              fmtVec3(u1, u2, u3) +
              "，v = " +
              fmtVec3(v1, v2, v3) +
              "，求外積 u × v 之坐標表示為何？",
            correct: {
              text: fmtVec3(cx, cy, cz),
              why:
                "正確原因：依外積定義 (u₂v₃−u₃v₂, u₃v₁−u₁v₃, u₁v₂−u₂v₁) 算得 " +
                fmtVec3(cx, cy, cz) +
                "。"
            },
            distractors: [
              {
                text: fmtVec3(-cx, -cy, -cz),
                why: "錯誤原因：外積滿足反交換律，此結果為 v × u = −(u × v)，順序顛倒。"
              },
              {
                text: fmtVec3(cx, -cy, cz),
                why: "錯誤原因：計算中間 y 分量時忘記取負號（或行列式順序錯寫成 u₁v₃ − u₃v₁）。"
              },
              {
                text: fmtVec3(p1, p2, p3),
                why: "錯誤原因：將外積誤當成分量逐項相乘 (u₁v₁, u₂v₂, u₃v₃)。"
              }
            ],
            steps: [
              "步驟 1：計算 x 分量：(" + u2 + ")(" + v3 + ") − (" + fmtNum(u3) + ")(" + fmtNum(v2) + ") = " + fmtNum(cx) + "。",
              "步驟 2：計算 y 分量：(" + fmtNum(u3) + ")(" + v1 + ") − (" + u1 + ")(" + v3 + ") = " + fmtNum(cy) + "。",
              "步驟 3：計算 z 分量：(" + u1 + ")(" + fmtNum(v2) + ") − (" + u2 + ")(" + v1 + ") = " + fmtNum(cz) + "，故 u × v = " + fmtVec3(cx, cy, cz) + "。"
            ],
            conceptBasis: "空間向量外積：u × v = (u₂v₃ − u₃v₂, u₃v₁ − u₁v₃, u₁v₂ − u₂v₁)。"
          });
        } else {
          // u = (p, 0, q), v = (t*p, 2k, t*q) => u × v = (-2kq, 0, 2kp), |u × v| = 2k*h => 面積 = k*h
          var tri = PYTH2[(idx + s) % 6];
          var p = tri[0];
          var q = tri[1];
          var h = tri[2];
          var k = 1 + ((idx + s) % 4);
          var t = 1 + (s % 2);
          var ux = p;
          var uy = 0;
          var uz = q;
          var vx = t * p;
          var vy = 2 * k;
          var vz = t * q;
          var ansArea = k * h;
          var d1Area = 2 * k * h;
          var d2Area = k * (p + q);
          var d3Area = k * Math.abs(q - p);
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "空間面積參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "已知空間中兩向量 u = " +
              fmtVec3(ux, uy, uz) +
              " 與 v = " +
              fmtVec3(vx, vy, vz) +
              "，求以 u、v 為鄰邊所張成的三角形面積為何？",
            correct: {
              text: String(ansArea),
              why:
                "正確原因：u × v = " +
                fmtVec3(-2 * k * q, 0, 2 * k * p) +
                "，長度 |u × v| = " +
                2 * k * h +
                "，三角形面積為 (1/2)|u × v| = " +
                ansArea +
                "。"
            },
            distractors: [
              {
                text: String(d1Area),
                why: "錯誤原因：忘記乘以 1/2，" + d1Area + " 實為平行四邊形面積。"
              },
              {
                text: String(d2Area),
                why: "錯誤原因：求外積向量長度時誤將分量絕對值直接相加而非取平方和開根號。"
              },
              {
                text: String(d3Area),
                why: "錯誤原因：求外積向量長度時誤將兩分量相減。"
              }
            ],
            steps: [
              "步驟 1：計算外積 u × v = " + fmtVec3(-2 * k * q, 0, 2 * k * p) + "。",
              "步驟 2：計算外積長度 |u × v| = " + 2 * k + "√(" + q + "² + " + p + "²) = " + 2 * k + " × " + h + " = " + d1Area + "。",
              "步驟 3：三角形面積 = (1/2)|u × v| = " + ansArea + "。"
            ],
            conceptBasis: "空間兩向量 u, v 所張三角形面積為 (1/2)|u × v|。"
          });
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-2-u1-gen2",
        unitId: "m2-2-u1",
        difficulty: "standard",
        isExtended: false,
        title: "空間平面法向量與點到平面距離"
      },
      function (v, s, meta) {
        var q4 = PYTH3[(v + s) % PYTH3.length];
        var a = q4[0];
        var b = (v + s) % 2 === 0 ? q4[1] : -q4[1];
        var c = q4[2];
        var d = q4[3];
        var x0 = 1 + ((v + s) % 4);
        var y0 = 2 - ((v * 2 + s) % 4);
        var z0 = 1 + ((v + s * 2) % 3);
        var m = 1 + ((v + s) % 5);
        var sgn = v % 2 === 0 ? 1 : -1;
        var k = a * x0 + b * y0 + c * z0 - sgn * m * d;
        var eq =
          fmtSignedTerm(a, "x", true) +
          fmtSignedTerm(b, "y", false) +
          fmtSignedTerm(c, "z", false) +
          " = " +
          fmtNum(k);
        var sumAbs = Math.abs(a) + Math.abs(b) + Math.abs(c);
        return packQ({
          templateId: meta.templateId,
          unitId: meta.unitId,
          difficulty: meta.difficulty,
          isExtended: meta.isExtended,
          sourceTag: "點到平面距離參數",
          variantIndex: v,
          seedOffset: s,
          rotateIdx: v + s + 1,
          stem:
            "空間中一點 P" +
            fmtVec3(x0, y0, z0) +
            " 到平面 E：" +
            eq +
            " 的最短距離為何？",
          correct: {
            text: String(m),
            why:
              "正確原因：代入點到平面距離公式 |a x₀ + b y₀ + c z₀ − k| / √(a²+b²+c²) = " +
              m * d +
              "/" +
              d +
              " = " +
              m +
              "。"
          },
          distractors: [
            {
              text: String(m * d),
              why: "錯誤原因：分子代入後忘記除以法向量長度 √(a²+b²+c²) = " + d + "。"
            },
            {
              text: fmtFrac(m, d),
              why: "錯誤原因：分母法向量長度忘記開根號，誤除以 a² + b² + c² = " + d * d + "。"
            },
            {
              text: fmtFrac(m * d, sumAbs),
              why: "錯誤原因：分母誤將法向量係數絕對值直接相加 |" + a + "| + |" + fmtNum(b) + "| + |" + c + "| = " + sumAbs + "。"
            }
          ],
          steps: [
            "步驟 1：由平面方程式得法向量 n = " + fmtVec3(a, b, c) + "，其長度 |n| = √(" + a + "² + (" + fmtNum(b) + ")² + " + c + "²) = " + d + "。",
            "步驟 2：將 P" + fmtVec3(x0, y0, z0) + " 代入平面式左減右取絕對值：|" + (a * x0 + b * y0 + c * z0) + " − (" + fmtNum(k) + ")| = " + m * d + "。",
            "步驟 3：點到平面距離 d(P, E) = " + m * d + " / " + d + " = " + m + "。"
          ],
          conceptBasis: "點 P(x₀, y₀, z₀) 到平面 ax + by + cz = k 之距離為 |ax₀ + by₀ + cz₀ − k| / √(a²+b²+c²)。"
        });
      }
    ),

    makeGen(
      {
        templateId: "m2-2-u1-gen3",
        unitId: "m2-2-u1",
        difficulty: "advanced",
        isExtended: false,
        title: "兩平行平面距離與平行六面體體積 |det|"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          var q4 = PYTH3[(idx + s) % PYTH3.length];
          var a = q4[0];
          var b = q4[1];
          var c = q4[2];
          var d = q4[3];
          var m = 1 + ((idx + s) % 5);
          // 0 < k1 < d，確保 k1/d 絕非整數，故 |k2-k1|/d 絕不與整數碰撞
          var k1 = 1 + ((idx * 2 + s) % (d - 1));
          var k2 = 2 * (k1 + m * d);
          var e1 = a + "x + " + b + "y + " + c + "z = " + k1;
          var e2 = 2 * a + "x + " + 2 * b + "y + " + 2 * c + "z = " + k2;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "平行平面距離參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "空間中兩平行平面 E₁：" +
              e1 +
              " 與 E₂：" +
              e2 +
              " 之間的距離為何？",
            correct: {
              text: String(m),
              why:
                "正確原因：先將 E₂ 同除以 2 化為 " +
                a +
                "x + " +
                b +
                "y + " +
                c +
                "z = " +
                (k1 + m * d) +
                "，距離為 |" +
                (k1 + m * d) +
                " − " +
                k1 +
                "| / " +
                d +
                " = " +
                m +
                "。"
            },
            distractors: [
              {
                text: String(2 * m),
                why: "錯誤原因：將 E₁ 乘以 2 後，分母卻仍除以未放大前的法向量長度 " + d + "，導致距離變為 2 倍。"
              },
              {
                text: fmtFrac(k2 - k1, d),
                why: "錯誤原因：忘記先將兩平面係數化為相同，直接拿常數項相減 |" + k2 + " − " + k1 + "| 除以 " + d + "。"
              },
              {
                text: String(m * d),
                why: "錯誤原因：化同係數後算出常數差 " + m * d + "，忘記除以法向量長度 " + d + "。"
              }
            ],
            steps: [
              "步驟 1：將 E₂ 兩側同除以 2，使法向量與 E₁ 一致：" + a + "x + " + b + "y + " + c + "z = " + (k1 + m * d) + "。",
              "步驟 2：計算共用法向量長度 √(" + a + "² + " + b + "² + " + c + "²) = " + d + "。",
              "步驟 3：兩平行平面距離為 |" + (k1 + m * d) + " − " + k1 + "| / " + d + " = " + m + "。"
            ],
            conceptBasis: "兩平行平面 ax+by+cz = k₁ 與 ax+by+cz = k₂（係數須先化同）之距離為 |k₁ − k₂| / √(a²+b²+c²)。"
          });
        } else {
          // 3x3 行列式 [[a, b, 0], [0, c, e], [f, 0, g]] => det = a*c*g + b*e*f
          var a = 2 + ((idx + s) % 3);
          var c = 2 + ((idx * 2 + s) % 3);
          var g = 2 + ((idx + s * 2) % 3);
          var b = 1 + (idx % 2);
          var e = 1 + (s % 2);
          var f = 1 + ((idx + s) % 2);
          var mainProd = a * c * g;
          var secProd = b * e * f;
          if (mainProd <= 2 * secProd) {
            g += 2;
            mainProd = a * c * g;
          }
          var vol = mainProd + secProd;
          var d1Vol = mainProd - secProd;
          var d2Vol = mainProd;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "三階行列式體積參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "空間中三向量 u = " +
              fmtVec3(a, b, 0) +
              "、v = " +
              fmtVec3(0, c, e) +
              "、w = " +
              fmtVec3(f, 0, g) +
              "，求此三向量所張成的平行六面體體積為何？",
            correct: {
              text: String(vol),
              why:
                "正確原因：計算三階行列式 |det(u, v, w)| = |" +
                a +
                "×" +
                c +
                "×" +
                g +
                " + " +
                b +
                "×" +
                e +
                "×" +
                f +
                "| = " +
                vol +
                "。"
            },
            distractors: [
              {
                text: String(d1Vol),
                why: "錯誤原因：三階行列式展開時將同方向正項 " + secProd + " 誤寫成負號，算出 " + d1Vol + "。"
              },
              {
                text: String(d2Vol),
                why: "錯誤原因：僅計算主對角線乘積 " + a + "×" + c + "×" + g + " = " + d2Vol + "，遺漏另一非零斜項 " + secProd + "。"
              },
              {
                text: fmtFrac(vol, 6),
                why: "錯誤原因：誤套四面體體積公式多乘 1/6，平行六面體體積直接等於 |det|。"
              }
            ],
            steps: [
              "步驟 1：平行六面體體積為三向量組成之三階行列式絕對值 |det(u, v, w)|。",
              "步驟 2：依降階或薩呂法則展開：det = (" + a + ")(" + c + ")(" + g + ") + (" + b + ")(" + e + ")(" + f + ") + 0 − 0 − 0 − 0。",
              "步驟 3：算得體積 = " + mainProd + " + " + secProd + " = " + vol + "。"
            ],
            conceptBasis: "空間三向量 u, v, w 所張平行六面體體積為 |det(u, v, w)|（四面體體積則為其 1/6）。"
          });
        }
      }
    ),

    /* ======================================================================
       5. m2-2-u2（條件機率、貝氏與矩陣）
       ====================================================================== */
    makeGen(
      {
        templateId: "m2-2-u2-gen1",
        unitId: "m2-2-u2",
        difficulty: "basic",
        isExtended: false,
        title: "2×2 反矩陣與矩陣乘法元素運算"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          // 構造整數 2x2 矩陣且 det = Δ ∈ {2, 3, -2, -3, 4, 5}, a != d, b != 0, c != 0
          var mats = [
            [3, 1, 1, 1, 2],
            [4, 2, 1, 2, 6],
            [5, 2, 1, 1, 3],
            [1, 2, 3, 4, -2],
            [2, 3, 3, 3, -3],
            [4, 1, 3, 2, 5]
          ];
          var mt = mats[(idx + s) % mats.length];
          var shiftD = s % 2 === 1 ? 1 : 0;
          var a = mt[0] + shiftD;
          var b = mt[1];
          var c = mt[2];
          var d = mt[3] + shiftD;
          var det = a * d - b * c;
          if (Math.abs(det) <= 1 || a === d) {
            a = mt[0];
            d = mt[3];
            det = mt[4];
          }
          var ansMat = fmtMat2(fmtFrac(d, det), fmtFrac(-b, det), fmtFrac(-c, det), fmtFrac(a, det));
          var d1Mat = fmtMat2(fmtNum(d), fmtNum(-b), fmtNum(-c), fmtNum(a));
          var d2Mat = fmtMat2(fmtFrac(a, det), fmtFrac(-b, det), fmtFrac(-c, det), fmtFrac(d, det));
          var d3Mat = fmtMat2(fmtFrac(d, det), fmtFrac(b, det), fmtFrac(c, det), fmtFrac(a, det));
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "反矩陣參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "已知 2×2 矩陣 A = " +
              fmtMat2(a, b, c, d) +
              "，則其反矩陣 A⁻¹ 為何？",
            correct: {
              text: ansMat,
              why:
                "正確原因：det(A) = " +
                a +
                "×" +
                d +
                " − " +
                b +
                "×" +
                c +
                " = " +
                fmtNum(det) +
                "，主對角互換、副對角變號再同除以 " +
                fmtNum(det) +
                " 得 " +
                ansMat +
                "。"
            },
            distractors: [
              {
                text: d1Mat,
                why: "錯誤原因：僅寫出伴隨矩陣 adj(A)，忘記除以行列式 det(A) = " + fmtNum(det) + "。"
              },
              {
                text: d2Mat,
                why: "錯誤原因：求反矩陣時主對角線元素 " + a + " 與 " + d + " 忘記互換位置。"
              },
              {
                text: d3Mat,
                why: "錯誤原因：求反矩陣時副對角線元素 " + b + " 與 " + c + " 忘記加負號。"
              }
            ],
            steps: [
              "步驟 1：計算行列式 det(A) = (" + a + ")(" + d + ") − (" + b + ")(" + c + ") = " + fmtNum(det) + " ≠ 0，故反矩陣存在。",
              "步驟 2：套用二階反矩陣公式：主對角線對調、副對角線變號，得伴隨矩陣 " + d1Mat + "。",
              "步驟 3：各元素同除以 det(A) = " + fmtNum(det) + "，得 A⁻¹ = " + ansMat + "。"
            ],
            conceptBasis: "2×2 反矩陣公式：A⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]]。"
          });
        } else {
          var a = 2 + ((idx + s) % 3);
          var b = 1 + (idx % 3);
          var c = -(1 + (s % 2));
          var d = 3 + ((idx + s) % 2);
          var p = 1 + ((idx * 2 + s) % 3);
          var q = 2 + ((idx + s * 2) % 3);
          var r = 2 + (idx % 2);
          var sVal = -(1 + ((idx + s) % 3));
          // 求乘積 AB 的 (1,2) 元 = a*q + b*sVal
          var ans12 = a * q + b * sVal;
          var d1BA = p * b + q * d; // BA 的 (1,2) 元
          var d2Elem = b * q; // 對應位置直接相乘
          var d3Row1Col1 = a * p + b * r; // AB 的 (1,1) 元
          var usedM = {};
          usedM[ans12] = true;
          var mDists = [
            { val: d1BA, why: "錯誤原因：誤算成 BA 的 (1,2) 元（矩陣乘法不具交換律）。" },
            { val: d2Elem, why: "錯誤原因：誤將兩矩陣對應 (1,2) 位置直接相乘 " + b + "×" + q + " = " + d2Elem + "。" },
            { val: d3Row1Col1, why: "錯誤原因：選錯行向量，算出的是 AB 的 (1,1) 元 " + a + "×" + p + " + " + b + "×" + r + " = " + d3Row1Col1 + "。" }
          ];
          var mFb = [
            { val: a * q - b * sVal, why: "錯誤原因：計算列行內積時把加號誤寫成減號。" },
            { val: ans12 + 3, why: "錯誤原因：乘積項加減運算偏差。" },
            { val: ans12 - 3, why: "錯誤原因：乘積項符號運算偏差。" }
          ];
          var fi = 0;
          for (var mi = 0; mi < 3; mi++) {
            while (usedM[mDists[mi].val] && fi < mFb.length) {
              mDists[mi] = mFb[fi++];
            }
            usedM[mDists[mi].val] = true;
          }
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "矩陣乘法參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s,
            stem:
              "已知矩陣 A = " +
              fmtMat2(a, b, fmtNum(c), d) +
              "，B = " +
              fmtMat2(p, q, r, fmtNum(sVal)) +
              "，求乘積矩陣 AB 的第 1 列第 2 行元素為何？",
            correct: {
              text: fmtNum(ans12),
              why:
                "正確原因：取 A 的第 1 列 (" +
                a +
                ", " +
                b +
                ") 與 B 的第 2 行 (" +
                q +
                ", " +
                fmtNum(sVal) +
                ") 作內積：" +
                a +
                "×" +
                q +
                " + " +
                b +
                "×(" +
                fmtNum(sVal) +
                ") = " +
                fmtNum(ans12) +
                "。"
            },
            distractors: mDists.map(function (it) {
              return { text: fmtNum(it.val), why: it.why };
            }),
            steps: [
              "步驟 1：乘積矩陣 AB 的 (1,2) 元素由 A 的第 1 列與 B 的第 2 行作內積求得。",
              "步驟 2：A 第 1 列為 (" + a + ", " + b + ")，B 第 2 行為 (" + q + ", " + fmtNum(sVal) + ")。",
              "步驟 3：相乘相加得 " + a + "×" + q + " + " + b + "×(" + fmtNum(sVal) + ") = " + fmtNum(ans12) + "。"
            ],
            conceptBasis: "矩陣乘法定義：(AB)_ij 為 A 第 i 列與 B 第 j 行之內積，一般 AB ≠ BA。"
          });
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-2-u2-gen2",
        unitId: "m2-2-u2",
        difficulty: "standard",
        isExtended: false,
        title: "貝氏定理快篩陽性後驗機率"
      },
      function (v, s, meta) {
        var prevList = [1, 2, 4, 5, 8, 10, 2, 4, 5, 8, 10, 1];
        var sensList = [90, 95, 85, 90, 80, 90, 80, 95, 84, 90, 85, 96];
        var fpList = [5, 5, 6, 4, 5, 10, 4, 8, 5, 6, 5, 4];
        var pPct = prevList[(v + s) % prevList.length];
        var sPct = sensList[(v + s * 2) % sensList.length];
        var fPct = fpList[(v + s) % fpList.length];
        // 整數萬分比精確運算，零浮點誤差
        var tp = pPct * sPct;
        var fp = (100 - pPct) * fPct;
        var totalPos = tp + fp;
        return packQ({
          templateId: meta.templateId,
          unitId: meta.unitId,
          difficulty: meta.difficulty,
          isExtended: meta.isExtended,
          sourceTag: "貝氏定理參數",
          variantIndex: v,
          seedOffset: s,
          rotateIdx: v + s + 1,
          stem:
            "某地區一種疾病的盛行率為 " +
            pPct +
            "%。某快篩試劑對患病者檢出陽性的機率（靈敏度）為 " +
            sPct +
            "%，對未患病者誤判為陽性的機率（偽陽率）為 " +
            fPct +
            "%。若隨機抽取一人進行快篩結果呈陽性，則此人確實患病的條件機率為何？",
          correct: {
            text: fmtFrac(tp, totalPos),
            why:
              "正確原因：依貝氏定理 P(病|陽) = (" +
              pPct +
              "%×" +
              sPct +
              "%) / (" +
              pPct +
              "%×" +
              sPct +
              "% + " +
              (100 - pPct) +
              "%×" +
              fPct +
              "%) = " +
              tp +
              "/" +
              totalPos +
              " = " +
              fmtFrac(tp, totalPos) +
              "。"
          },
          distractors: [
            {
              text: fmtFrac(sPct, 100),
              why: "錯誤原因：混淆條件方向，誤把靈敏度 P(陽|病) = " + sPct + "% 直接當作後驗機率 P(病|陽)。"
            },
            {
              text: fmtFrac(tp, 10000),
              why: "錯誤原因：僅計算交集機率 P(病 ∩ 陽) = " + pPct + "%×" + sPct + "%，忘記除以陽性全機率 P(陽)。"
            },
            {
              text: fmtFrac(tp, tp + fPct * 100),
              why: "錯誤原因：分母計算偽陽性路徑時忘記乘上未患病比例 " + (100 - pPct) + "%。"
            }
          ],
          steps: [
            "步驟 1：計算真陽性機率 P(病 ∩ 陽) = " + pPct + "% × " + sPct + "% = " + tp + "/10000。",
            "步驟 2：計算偽陽性機率 P(未病 ∩ 陽) = " + (100 - pPct) + "% × " + fPct + "% = " + fp + "/10000，故總陽性機率 P(陽) = " + totalPos + "/10000。",
            "步驟 3：套用貝氏定理得 P(病|陽) = " + tp + " / " + totalPos + " = " + fmtFrac(tp, totalPos) + "。"
          ],
          conceptBasis: "貝氏定理：P(D|+) = P(D)P(+|D) / [P(D)P(+|D) + P(D')P(+|D')]。"
        });
      }
    ),

    makeGen(
      {
        templateId: "m2-2-u2-gen3",
        unitId: "m2-2-u2",
        difficulty: "advanced",
        isExtended: true,
        title: "2×2 轉移矩陣穩態分布與旋轉矩陣座標變換"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          // 轉移矩陣 M = [[1 - a/10, b/10], [a/10, 1 - b/10]]，穩態 x = b/(a+b)
          var abList = [
            [1, 3],
            [2, 3],
            [1, 4],
            [2, 5],
            [3, 5],
            [1, 6]
          ];
          var ab = abList[(idx + s) % abList.length];
          var a = s % 2 === 0 ? ab[0] : ab[1];
          var b = s % 2 === 0 ? ab[1] : ab[0];
          var keepA = (10 - a) / 10;
          var toA = b / 10;
          var toB = a / 10;
          var keepB = (10 - b) / 10;
          var ansTxt = fmtFrac(b, a + b);
          var d1Txt = fmtFrac(a, a + b);
          var d2Txt = fmtFrac(10 - a, 10);
          var d3Txt = fmtFrac(20 - a - b, 20);
          // 確保 d2Txt, d3Txt 與 ansTxt/d1Txt 不碰撞
          if (d2Txt === ansTxt || d2Txt === d1Txt) {
            d2Txt = fmtFrac(b, 10);
          }
          if (d3Txt === ansTxt || d3Txt === d1Txt || d3Txt === d2Txt) {
            d3Txt = fmtFrac(a + b, 20);
          }
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "馬可夫穩態超綱參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "市場上有甲、乙兩品牌，每月市占率依行和為 1 之轉移矩陣 M = [[" +
              keepA.toFixed(1) +
              ", " +
              toA.toFixed(1) +
              "], [" +
              toB.toFixed(1) +
              ", " +
              keepB.toFixed(1) +
              "]] 演變（X_(n+1) = M X_n）。長期達到穩定狀態時，甲品牌的市占率為何？",
            correct: {
              text: ansTxt,
              why:
                "正確原因：解 M(x, 1−x)ᵀ = (x, 1−x)ᵀ 得 " +
                toB.toFixed(1) +
                "x = " +
                toA.toFixed(1) +
                "(1 − x)，故 x = " +
                b +
                "/(" +
                a +
                " + " +
                b +
                ") = " +
                ansTxt +
                "。"
            },
            distractors: [
              {
                text: d1Txt,
                why: "錯誤原因：分子誤代甲流失率 " + toB.toFixed(1) + "，算出來的 " + d1Txt + " 實為乙品牌的穩態市占率。"
              },
              {
                text: d2Txt,
                why: "錯誤原因：誤以為長期市占率直接等於矩陣單一元素值，忽略兩品牌間動態平衡。"
              },
              {
                text: d3Txt,
                why: "錯誤原因：誤將轉移矩陣元素取算術平均，未解特徵值 1 對應之穩態方程。"
              }
            ],
            steps: [
              "步驟 1：設穩態分布向量為 (x, y)ᵀ 且 x + y = 1，滿足 M(x, y)ᵀ = (x, y)ᵀ。",
              "步驟 2：由第一列方程 " + keepA.toFixed(1) + "x + " + toA.toFixed(1) + "(1 − x) = x，整理得 " + toB.toFixed(1) + "x = " + toA.toFixed(1) + "(1 − x)。",
              "步驟 3：解得 (" + a + " + " + b + ")x = " + b + "，即甲品牌穩態市占率 x = " + ansTxt + "。"
            ],
            conceptBasis: "[超綱延伸] 2×2 馬可夫鏈轉移矩陣穩態滿足 MX = X 且分量和為 1（對應特徵值 λ = 1）。"
          });
        } else {
          // 旋轉矩陣 R(θ) = [[c/r, -s/r], [s/r, c/r]] 作用於 P(r*x0, r*y0)
          var rots = [
            [3, 4, 5],
            [4, 3, 5],
            [5, 12, 13],
            [12, 5, 13],
            [-3, 4, 5],
            [-4, 3, 5]
          ];
          var rt = rots[(idx + s) % rots.length];
          var c = rt[0];
          var sn = rt[1];
          var r = rt[2];
          var x0 = 1 + ((idx + s) % 3);
          var y0 = 2 + ((idx * 2 + s) % 3);
          if (x0 === y0) y0 += 1;
          var px = r * x0;
          var py = r * y0;
          var nx = x0 * c - y0 * sn;
          var ny = x0 * sn + y0 * c;
          var d1x = x0 * c + y0 * sn;
          var d1y = -x0 * sn + y0 * c;
          var d2x = x0 * c + y0 * sn;
          var d2y = x0 * sn + y0 * c;
          var d3x = x0 * sn - y0 * c;
          var d3y = x0 * c + y0 * sn;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "旋轉矩陣超綱參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "將坐標平面上的點 P" +
              fmtVec2(px, py) +
              " 以原點為中心逆時針旋轉角 θ，已知 cos θ = " +
              fmtFrac(c, r) +
              "、sin θ = " +
              fmtFrac(sn, r) +
              "，求旋轉後的新點 P' 坐標為何？",
            correct: {
              text: fmtVec2(nx, ny),
              why:
                "正確原因：代入逆時針旋轉矩陣 [[cos θ, −sin θ], [sin θ, cos θ]] 乘以 (" +
                px +
                ", " +
                py +
                ")ᵀ 得 " +
                fmtVec2(nx, ny) +
                "。"
            },
            distractors: [
              {
                text: fmtVec2(d1x, d1y),
                why: "錯誤原因：誤套順時針旋轉矩陣 R(−θ) = [[cos θ, sin θ], [−sin θ, cos θ]]。"
              },
              {
                text: fmtVec2(d2x, d2y),
                why: "錯誤原因：旋轉矩陣右上角 −sin θ 忘記加負號，導致 x' 坐標出錯。"
              },
              {
                text: fmtVec2(d3x, d3y),
                why: "錯誤原因：將旋轉矩陣中的 cos θ 與 sin θ 位置互換。"
              }
            ],
            steps: [
              "步驟 1：寫出逆時針旋轉矩陣 R(θ) = [[" + fmtFrac(c, r) + ", " + fmtFrac(-sn, r) + "], [" + fmtFrac(sn, r) + ", " + fmtFrac(c, r) + "]]。",
              "步驟 2：計算 x' = (" + px + ")(" + fmtFrac(c, r) + ") − (" + py + ")(" + fmtFrac(sn, r) + ") = " + fmtNum(nx) + "。",
              "步驟 3：計算 y' = (" + px + ")(" + fmtFrac(sn, r) + ") + (" + py + ")(" + fmtFrac(c, r) + ") = " + fmtNum(ny) + "，故 P' = " + fmtVec2(nx, ny) + "。"
            ],
            conceptBasis: "[超綱延伸] 逆時針旋轉矩陣 R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]。"
          });
        }
      }
    ),

    /* ======================================================================
       6. m2-2-u3（數 B 專屬：圓錐截痕、球面與透視）
       ====================================================================== */
    makeGen(
      {
        templateId: "m2-2-u3-gen1",
        unitId: "m2-2-u3",
        difficulty: "basic",
        isExtended: false,
        title: "直圓錐截平面傾角判別截痕曲線"
      },
      function (v, s, meta) {
        var kind = v % 4; // 0: 雙曲線, 1: 拋物線, 2: 橢圓, 3: 圓
        var grp = Math.floor(v / 4); // 0, 1, 2 三種語境描述使 12 題題幹全異
        var alpha = 28 + grp * 6 + ((s * 3) % 15); // 28°..54°
        var baseAng = 90 - alpha; // 母線與底面夾角
        var stem = "";
        var correctKey = "";
        var steps = [];
        if (kind === 0) {
          // 雙曲線：β < α（與中心軸夾角小於半頂角）
          var betaHyp = alpha - (8 + ((grp * 3 + s * 2) % 10));
          var phiHyp = 90 - betaHyp;
          correctKey = "雙曲線";
          if (grp === 0) {
            stem = "設一直圓錐面的母線與中心軸夾角（半頂角）為 " + alpha + "°，今有一不過頂點的截平面與中心軸夾角為 " + betaHyp + "°，則此截痕圖形為何？";
          } else if (grp === 1) {
            stem = "已知直圓錐母線與水平底面的夾角為 " + baseAng + "°，若一不過頂點的平面與水平底面夾角為 " + phiHyp + "°（較母線更陡），則截痕為何？";
          } else {
            stem = "將半頂角為 " + alpha + "° 的雙圓錐面，以一不過頂點且與中心軸夾角 " + betaHyp + "° 的平面截切（同時截到上下兩錐面），所得截痕曲線為何？";
          }
          steps = [
            "步驟 1：直圓錐半頂角（母線與中心軸夾角）α = " + alpha + "°。",
            "步驟 2：截平面不過頂點，與中心軸夾角 β = " + betaHyp + "° < α。",
            "步驟 3：因 0° ≤ β < α，截平面同時與上下兩圓錐面相交，截痕必為雙曲線。"
          ];
        } else if (kind === 1) {
          // 拋物線：β = α
          correctKey = "拋物線";
          if (grp === 0) {
            stem = "設一直圓錐面的半頂角為 " + alpha + "°，有一不過頂點的截平面與中心軸夾角恰好也為 " + alpha + "°，則此截痕圖形為何？";
          } else if (grp === 1) {
            stem = "已知直圓錐母線與底面夾角為 " + baseAng + "°，若一不過頂點的截平面恰好平行於其中一條母線（與底面夾角同為 " + baseAng + "°），則截痕為何？";
          } else {
            stem = "一圓錐台側面之母線與中心軸夾 " + alpha + "° 角，今以一不過圓錐頂點、與中心軸成 " + alpha + "° 角的平面截之，截痕曲線為何？";
          }
          steps = [
            "步驟 1：直圓錐半頂角 α = " + alpha + "°。",
            "步驟 2：截平面不過頂點且與中心軸夾角 β = " + alpha + "° = α（恰平行於單一母線）。",
            "步驟 3：當 β = α 時，截痕為單支開放曲線——拋物線。"
          ];
        } else if (kind === 2) {
          // 橢圓：α < β < 90°
          var betaEll = alpha + 12 + ((grp * 4 + s * 3) % (75 - alpha));
          var phiEll = 90 - betaEll;
          correctKey = "橢圓";
          if (grp === 0) {
            stem = "設一直圓錐面的半頂角為 " + alpha + "°，今有一不過頂點的截平面與中心軸夾角為 " + betaEll + "°，則此截痕圖形為何？";
          } else if (grp === 1) {
            stem = "已知直圓錐母線與水平底面夾角為 " + baseAng + "°，一不過頂點的斜平面與水平底面夾角為 " + phiEll + "°（比母線平緩且非水平），則截痕為何？";
          } else {
            stem = "將半頂角 " + alpha + "° 之直圓錐以一不過頂點的平面斜切，測得平面與中心軸夾角為 " + betaEll + "°（介於半頂角與 90° 之間），所得封閉曲線為何？";
          }
          steps = [
            "步驟 1：直圓錐半頂角 α = " + alpha + "°。",
            "步驟 2：截平面不過頂點，且與中心軸夾角 β = " + betaEll + "° 滿足 α < β < 90°。",
            "步驟 3：平面斜截單一錐面所有母線形成封閉非圓曲線，故截痕為橢圓。"
          ];
        } else {
          // 圓：β = 90°
          var distH = 6 + grp * 4 + ((s * 3) % 10);
          correctKey = "圓";
          if (grp === 0) {
            stem = "設一直圓錐面的半頂角為 " + alpha + "°，今有一不過頂點且垂直於中心軸（β = 90°）、距頂點 " + distH + " 公分的平面截切，所得截痕圖形為何？";
          } else if (grp === 1) {
            stem = "已知直圓錐母線與底面夾角為 " + baseAng + "°，一距頂點 " + distH + " 公分且完全平行於水平底面的平面截切此圓錐，截痕為何？";
          } else {
            stem = "在半頂角 " + alpha + "° 的直圓錐中，一不過頂點之截平面與所有母線的夾角皆等於 " + baseAng + "°（距頂點 " + distH + " 公分），其截痕曲線為何？";
          }
          steps = [
            "步驟 1：截平面不過頂點且垂直於中心軸（β = 90°），即與底面完全平行。",
            "步驟 2：因圓錐繞中心軸完全對稱，距頂點 " + distH + " 公分處各方向半徑皆相等。",
            "步驟 3：故所得截痕必為圓。"
          ];
        }

        var whyMap = {
          圓: kind === 3
            ? "正確原因：截平面垂直中心軸（β = 90°）且不過頂點，截痕為圓。"
            : "錯誤原因：僅當截平面垂直中心軸（β = 90°）時截痕才為圓。",
          橢圓: kind === 2
            ? "正確原因：截平面傾角滿足 α < β < 90° 且不過頂點，截痕為橢圓。"
            : "錯誤原因：橢圓須滿足 α < β < 90°（斜截單一錐面成封閉曲線）。",
          拋物線: kind === 1
            ? "正確原因：截平面與中心軸夾角恰好等於半頂角（β = α），截痕為拋物線。"
            : "錯誤原因：拋物線僅出現在截平面恰平行於單一母線（β = α）時。",
          雙曲線: kind === 0
            ? "正確原因：截平面與中心軸夾角滿足 0° ≤ β < α，同時截切上下兩錐面，截痕為雙曲線。"
            : "錯誤原因：雙曲線須滿足 0° ≤ β < α（截平面較母線更陡，同時截切上下兩錐面）。"
        };
        var allNames = ["圓", "橢圓", "拋物線", "雙曲線"];
        var dists = [];
        for (var i = 0; i < 4; i++) {
          if (allNames[i] !== correctKey) {
            dists.push({ text: allNames[i], why: whyMap[allNames[i]] });
          }
        }
        return packQ({
          templateId: meta.templateId,
          unitId: meta.unitId,
          difficulty: meta.difficulty,
          isExtended: meta.isExtended,
          sourceTag: "數B圓錐截痕參數",
          variantIndex: v,
          seedOffset: s,
          rotateIdx: v + s,
          stem: stem,
          correct: { text: correctKey, why: whyMap[correctKey] },
          distractors: dists,
          steps: steps,
          conceptBasis: "數 B 直圓錐截痕判別（不過頂點）：β = 90° 為圓，α < β < 90° 為橢圓，β = α 為拋物線，0° ≤ β < α 為雙曲線。"
        });
      }
    ),

    makeGen(
      {
        templateId: "m2-2-u3-gen2",
        unitId: "m2-2-u3",
        difficulty: "standard",
        isExtended: false,
        title: "地球同經度大圓弧長與同緯度緯線弧長比"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          // 同緯度北緯 60°（cos 60° = 1/2）上沿緯線之弧長（以 Rπ 表示）
          var dLams = [30, 45, 60, 90, 120, 150];
          var dLam = dLams[(idx + s) % dLams.length];
          var lon1 = 10 + ((idx * 15 + s * 10) % 40);
          var lon2 = lon1 + dLam;
          var ansTxt = fmtPiFrac(dLam, 360) + " R";
          var d1Txt = fmtPiFrac(dLam, 180) + " R";
          var d2Txt = fmtPiFrac(dLam, 720) + " R";
          var d3Txt = fmtRadFrac(dLam, 3, 360) + " πR";
          // 統一書寫樣式避免格式差異暗示答案
          var fAns = fmtFrac(dLam, 360) === "1" ? "πR" : "(" + fmtFrac(dLam, 360) + ")πR";
          var fD1 = fmtFrac(dLam, 180) === "1" ? "πR" : "(" + fmtFrac(dLam, 180) + ")πR";
          var fD2 = "(" + fmtFrac(dLam, 720) + ")πR";
          var fD3 = "(" + fmtRadFrac(dLam, 3, 360) + ")πR";
          void ansTxt;
          void d1Txt;
          void d2Txt;
          void d3Txt;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "數B球面幾何參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 1,
            stem:
              "將地球視為半徑為 R 的球體。已知甲、乙兩城皆位於北緯 60°，經度分別為東經 " +
              lon1 +
              "° 與東經 " +
              lon2 +
              "°，求沿北緯 60° 緯線從甲城至乙城的弧長為何？",
            correct: {
              text: fAns,
              why:
                "正確原因：北緯 60° 緯線圓半徑為 r = R cos 60° = R/2，經度差 " +
                dLam +
                "° = (" +
                fmtFrac(dLam, 180) +
                ")π 弧度，故弧長 s = r·Δλ = " +
                fAns +
                "。"
            },
            distractors: [
              {
                text: fD1,
                why: "錯誤原因：忘記將緯線半徑乘以 cos 60° = 1/2，誤把緯線當作半徑為 R 的大圓計算。"
              },
              {
                text: fD2,
                why: "錯誤原因：角度轉弧度時多除 2（或重複乘了兩次 1/2），導致弧長減半。"
              },
              {
                text: fD3,
                why: "錯誤原因：將緯線半徑誤記為 R sin 60° = (√3/2)R 而非 R cos 60°。"
              }
            ],
            steps: [
              "步驟 1：北緯 60° 處之緯線圓半徑為 r = R cos 60° = (1/2)R。",
              "步驟 2：兩地經度差 Δλ = " + lon2 + "° − " + lon1 + "° = " + dLam + "° = (" + fmtFrac(dLam, 180) + ")π 弧度。",
              "步驟 3：沿緯線弧長 s = r · Δλ = (1/2)R × (" + fmtFrac(dLam, 180) + ")π = " + fAns + "。"
            ],
            conceptBasis: "數 B 球面緯線幾何：緯度 θ 之緯線圓半徑為 R cos θ，同緯度弧長 s = (R cos θ)·Δλ。"
          });
        } else {
          // 比較同緯度緯線弧長 s_緯 與 同經度大圓弧長 s_經 之比值 s_緯 / s_經 = (Δλ cos θ) / Δφ
          var latChoices = [
            { deg: 60, cosNum: 1, cosRad: 1, cosDen: 2, sinNum: 1, sinRad: 3, sinDen: 2 },
            { deg: 30, cosNum: 1, cosRad: 3, cosDen: 2, sinNum: 1, sinRad: 1, sinDen: 2 },
            { deg: 45, cosNum: 1, cosRad: 2, cosDen: 2, sinNum: 1, sinRad: 2, sinDen: 2 }
          ];
          var lc = latChoices[(idx + s) % 3];
          var dPhi = [30, 40, 45, 60, 50, 36][idx % 6];
          var dLam = [90, 60, 90, 90, 100, 108][idx % 6];
          // 隨 seedOffset 微調 Δλ（確保 Δλ ≠ 2*Δφ 且 Δλ ≠ Δφ）
          if (s % 2 === 1) {
            dLam = dPhi * 3;
          } else if (dLam === 2 * dPhi || dLam === dPhi) {
            dLam = Math.round(dPhi * 1.5);
          }
          var ansStr = fmtRadFrac(dLam * lc.cosNum, lc.cosRad, dPhi * lc.cosDen);
          var d1Str = fmtFrac(dLam, dPhi); // 忘乘 cos θ
          var d2Str = "";
          var d2Why = "";
          var d3Str = "";
          var d3Why = "";
          if (lc.deg === 60) {
            d2Str = fmtRadFrac(dLam, 3, dPhi * 2);
            d2Why = "錯誤原因：誤把北緯 60° 的緯線半徑代成 R sin 60° = (√3/2)R。";
            d3Str = fmtFrac(2 * dPhi, dLam);
            d3Why = "錯誤原因：將分子分母顛倒，算出的是 s_經 / s_緯。";
          } else if (lc.deg === 30) {
            d2Str = fmtFrac(dLam, 2 * dPhi);
            d2Why = "錯誤原因：誤把北緯 30° 的緯線半徑代成 R sin 30° = (1/2)R。";
            d3Str = fmtRadFrac(2 * dLam, 3, 3 * dPhi);
            d3Why = "錯誤原因：將 cos 30° = √3/2 誤放到分母（除以 √3/2 而非乘以 √3/2）。";
          } else {
            d2Str = fmtFrac(dLam, 2 * dPhi);
            d2Why = "錯誤原因：將 cos 45° 誤記為 1/2 而非 √2/2。";
            d3Str = fmtRadFrac(dLam, 2, dPhi);
            d3Why = "錯誤原因：將 cos 45° = √2/2 誤放到分母，導致比值變為 √2 倍。";
          }
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "數B球面幾何參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 1,
            stem:
              "在地球球面模型中，弧線 L₁ 為北緯 " +
              lc.deg +
              "° 緯線上經度差 " +
              dLam +
              "° 的一段緯線弧，弧線 L₂ 為同經度經線上緯度差 " +
              dPhi +
              "° 的一段大圓弧。求弧長比值 L₁ / L₂ 為何？",
            correct: {
              text: ansStr,
              why:
                "正確原因：L₁ = (R cos " +
                lc.deg +
                "°)·(" +
                dLam +
                "°)，L₂ = R·(" +
                dPhi +
                "°)，相除得 L₁/L₂ = (" +
                dLam +
                "/" +
                dPhi +
                ") cos " +
                lc.deg +
                "° = " +
                ansStr +
                "。"
            },
            distractors: [
              {
                text: d1Str,
                why: "錯誤原因：忽略北緯 " + lc.deg + "° 緯線圓半徑縮為 R cos " + lc.deg + "°，直接拿角度比 " + dLam + "/" + dPhi + " 作答。"
              },
              { text: d2Str, why: d2Why },
              { text: d3Str, why: d3Why }
            ],
            steps: [
              "步驟 1：同緯度北緯 " + lc.deg + "° 弧長 L₁ = (R cos " + lc.deg + "°) × (" + dLam + "π/180)。",
              "步驟 2：同經度大圓弧長 L₂ = R × (" + dPhi + "π/180)。",
              "步驟 3：兩式相除消去 R 與 π/180，得 L₁/L₂ = (" + dLam + "/" + dPhi + ") cos " + lc.deg + "° = " + ansStr + "。"
            ],
            conceptBasis: "同緯度 θ 緯線弧長與同經度大圓弧長之比為 (Δλ · cos θ) / Δφ。"
          });
        }
      }
    ),

    makeGen(
      {
        templateId: "m2-2-u3-gen3",
        unitId: "m2-2-u3",
        difficulty: "advanced",
        isExtended: true,
        title: "單點透視投影比例、黃金比例降次與等比螺線"
      },
      function (v, s, meta) {
        var idx = Math.floor(v / 2);
        if (v % 2 === 0) {
          // 單點透視反比定律：h1 * L1 = h2 * L2 => h2 = h1 * L1 / L2
          // 設 L1 = p * k, L2 = q * k (p < q), h1 = q * m => h2 = p * m
          var pqList = [
            [2, 3],
            [2, 5],
            [3, 4],
            [3, 5],
            [4, 5],
            [3, 7]
          ];
          var pq = pqList[(idx + s) % pqList.length];
          var p = pq[0];
          var q = pq[1];
          var k = 4 + ((idx + s) % 4);
          var m = 3 + ((idx * 2 + s) % 4);
          var L1 = p * k;
          var L2 = q * k;
          var h1 = q * m;
          var ansH2 = p * m;
          var d1Txt = fmtFrac(q * q * m, p) + " 公分";
          var d2Txt = fmtFrac(p * p * m, q) + " 公分";
          var d3Txt = fmtFrac((p + q) * m, 2) + " 公分";
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "數B單點透視超綱參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "在單點透視畫法中，路旁兩根高度完全相同的路燈位於筆直道路上，第一根距觀察者視點 " +
              L1 +
              " 公尺，在畫布上的投影高度為 " +
              h1 +
              " 公分。若第二根距視點 " +
              L2 +
              " 公尺，依透視相似比例，第二根路燈在畫布上的投影高度應為多少？",
            correct: {
              text: ansH2 + " 公分",
              why:
                "正確原因：單點透視投影高度與物體距視點距離成反比，h₂ = h₁ × (L₁/L₂) = " +
                h1 +
                " × (" +
                L1 +
                "/" +
                L2 +
                ") = " +
                ansH2 +
                " 公分。"
            },
            distractors: [
              {
                text: d1Txt,
                why: "錯誤原因：誤以為投影高度與距離成正比，寫成 h₁ × (L₂/L₁) = " + d1Txt + "（違背近大遠小原則）。"
              },
              {
                text: d2Txt,
                why: "錯誤原因：誤套平方反比定律 h₁ × (L₁/L₂)² = " + d2Txt + "，實際透視高度為一次反比。"
              },
              {
                text: d3Txt,
                why: "錯誤原因：誤取兩投影高度的算術平均，而非依距離比值縮放。"
              }
            ],
            steps: [
              "步驟 1：由單點透視相似三角形原理，等高物體之畫布投影高 h 滿足 h · L = H · d（常數），即 h 與距離 L 成反比。",
              "步驟 2：列出比例式 h₂ / " + h1 + " = " + L1 + " / " + L2 + " = " + p + " / " + q + "。",
              "步驟 3：解得 h₂ = " + h1 + " × (" + p + "/" + q + ") = " + ansH2 + " 公分。"
            ],
            conceptBasis: "[超綱延伸] 單點透視投影定律：等高物體之視覺投影高度與距視點深度成反比（h₁L₁ = h₂L₂）。"
          });
        } else if (idx % 2 === 0) {
          // 黃金比例高次降次 φ^n = F_n φ + F_(n-1)
          var FIB = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];
          var n = 4 + (Math.floor(idx / 2) + s) % 6; // n ∈ {4, 5, 6, 7, 8, 9}
          var aF = FIB[n];
          var bF = FIB[n - 1];
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "數B黃金比例超綱參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "已知黃金比例 φ = (1 + √5)/2 滿足 φ² = φ + 1。將高次冪 φ^" +
              n +
              " 反覆降次化簡為 aφ + b（其中 a, b 為正整數），則數對 (a, b) 為何？",
            correct: {
              text: "(" + aF + ", " + bF + ")",
              why:
                "正確原因：由遞推 φ^k = F_k φ + F_(k−1)（費氏數列），當 n = " +
                n +
                " 時得 φ^" +
                n +
                " = " +
                aF +
                "φ + " +
                bF +
                "。"
            },
            distractors: [
              {
                text: "(" + bF + ", " + aF + ")",
                why: "錯誤原因：將 φ 項係數與常數項順序對調（應為 F_" + n + " 配 φ、F_" + (n - 1) + " 為常數項）。"
              },
              {
                text: "(" + FIB[n - 1] + ", " + FIB[n - 2] + ")",
                why: "錯誤原因：少遞推一次，算出來的實為 φ^" + (n - 1) + " 的係數。"
              },
              {
                text: "(" + FIB[n + 1] + ", " + FIB[n] + ")",
                why: "錯誤原因：多遞推一次，算出來的實為 φ^" + (n + 1) + " 的係數。"
              }
            ],
            steps: [
              "步驟 1：由 φ² = φ + 1 依序乘以 φ 並降次：φ³ = 2φ + 1、φ⁴ = 3φ + 2、φ⁵ = 5φ + 3。",
              "步驟 2：歸納通式 φ^k = F_k φ + F_(k−1)，其中 F_k 為費氏數列（1, 1, 2, 3, 5, 8, 13, 21, 34, ...）。",
              "步驟 3：代入 n = " + n + " 得 F_" + n + " = " + aF + "、F_" + (n - 1) + " = " + bF + "，故 (a, b) = (" + aF + ", " + bF + ")。"
            ],
            conceptBasis: "[超綱延伸] 黃金比例與費氏數列恆等式：φ² = φ + 1 ⇒ φ^n = F_n φ + F_(n−1)。"
          });
        } else {
          // 等比螺線（對數螺線）半徑放大 r(θ) = r0 * k^(θ/90°)
          var r0 = 2 + ((idx + s) % 4);
          var kFac = (Math.floor(idx / 2) + s) % 2 === 0 ? 2 : 3;
          var mTurns = 3 + ((idx + s) % 3); // m ∈ {3, 4, 5}
          var totalDeg = 90 * mTurns;
          var ansR = r0 * Math.pow(kFac, mTurns);
          var d1R = r0 * Math.pow(kFac, mTurns - 1);
          var d2R = r0 * Math.pow(kFac, mTurns + 1);
          var d3R = r0 * mTurns;
          return packQ({
            templateId: meta.templateId,
            unitId: meta.unitId,
            difficulty: meta.difficulty,
            isExtended: meta.isExtended,
            sourceTag: "數B等比螺線超綱參數",
            variantIndex: v,
            seedOffset: s,
            rotateIdx: v + s + 2,
            stem:
              "一平面等比螺線（對數螺線）每逆時針旋轉 90° 時，其極徑（距原點半徑）皆放大為原來的 " +
              kFac +
              " 倍。已知起始角度 0° 時的半徑為 r₀ = " +
              r0 +
              " 公分，求旋轉至 " +
              totalDeg +
              "° 時的螺線半徑為何？",
            correct: {
              text: ansR + " 公分",
              why:
                "正確原因：" +
                totalDeg +
                "° 共包含 " +
                mTurns +
                " 個 90°，故 r = " +
                r0 +
                " × " +
                kFac +
                "^" +
                mTurns +
                " = " +
                ansR +
                " 公分。"
            },
            distractors: [
              {
                text: d1R + " 公分",
                why: "錯誤原因：誤套等比數列第 n 項公式 r₀·k^(m−1)，將 0° 起點當成第 1 次旋轉而少乘一次倍率。"
              },
              {
                text: d2R + " 公分",
                why: "錯誤原因：多乘了一次放大倍率，算成 r₀ × " + kFac + "^" + (mTurns + 1) + " = " + d2R + " 公分。"
              },
              {
                text: d3R + " 公分",
                why: "錯誤原因：誤將指數放大當成線性倍數，直接算成 r₀ × " + mTurns + " = " + d3R + " 公分。"
              }
            ],
            steps: [
              "步驟 1：計算旋轉角包含幾個 90° 單位：m = " + totalDeg + "° / 90° = " + mTurns + " 次。",
              "步驟 2：等比螺線半徑依指數函數成長：r(θ) = r₀ · k^(θ/90°)。",
              "步驟 3：代入得 r(" + totalDeg + "°) = " + r0 + " × " + kFac + "^" + mTurns + " = " + ansR + " 公分。"
            ],
            conceptBasis: "[超綱延伸] 等比螺線（對數螺線）極坐標性質：角度等差增加時，半徑呈等比指數放大 r(θ) = r₀ · k^(θ/Δθ)。"
          });
        }
      }
    )
  ];

  var staticByUnit = {
    "m2-1-u1": [
      {
        id: "m2-1-u1-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活建模・弧度制與扇形弧長",
        stem: "遊樂園摩天輪半徑為 30 公尺，以等角速率每 12 分鐘旋轉完整一圈。請問經過 2 分鐘後，座艙沿圓周移動的弧長為多少公尺？",
        options: [
          { label: "A", text: "10π 公尺" },
          { label: "B", text: "5π 公尺" },
          { label: "C", text: "20π 公尺" },
          { label: "D", text: "60π 公尺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：旋轉一圈為 2π 弧度，2 分鐘旋轉的圓心角 θ ＝ (2 / 12) × 2π ＝ π/3 弧度。",
            "步驟 2：套用扇形弧長公式 s ＝ rθ。",
            "步驟 3：代入 r ＝ 30、θ ＝ π/3，得 s ＝ 30 × (π/3) ＝ 10π 公尺。"
          ],
          conceptBasis: "弧度制弧長公式 s ＝ rθ：先將旋轉圈數比例換算為弧度角，再乘以半徑。",
          optionAnalysis: {
            A: "正確：θ ＝ π/3，弧長 s ＝ 30 × (π/3) ＝ 10π 公尺。",
            B: "錯誤：誤將一圈當成 π 弧度，得出 θ ＝ π/6 而算成 5π 公尺。",
            C: "錯誤：誤算旋轉角為 2π/3（4 分鐘的弧長）。",
            D: "錯誤：算出整圈圓周長 2πr ＝ 60π 公尺，忘記乘上時間比例 2/12。"
          }
        }
      },
      {
        id: "m2-1-u1-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "海洋觀測・正弦波形週期與振幅",
        stem: "某漁港潮汐水位高度隨時間 t（小時）變化之模型為 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>H</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mn>3</mn><mi>sin</mi><mo>(</mo><mfrac><mrow><mi>π</mi><mi>t</mi></mrow><mn>6</mn></mfrac><mo>)</mo><mo>+</mo><mn>5</mn></math>（單位：公尺）。請問此潮汐的週期與最大水位高度分別為何？",
        options: [
          { label: "A", text: "週期 6 小時、最大高度 8 公尺" },
          { label: "B", text: "週期 12 小時、最大高度 8 公尺" },
          { label: "C", text: "週期 12 小時、最大高度 5 公尺" },
          { label: "D", text: "週期 24 小時、最大高度 8 公尺" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：對正弦函數 y ＝ A sin(ωt) ＋ k，週期為 T ＝ 2π / |ω|。",
            "步驟 2：此處 ω ＝ π/6，故週期 T ＝ 2π / (π/6) ＝ 12 小時。",
            "步驟 3：因 −1 ≤ sin(πt/6) ≤ 1，最大水位高度為 3(1) ＋ 5 ＝ 8 公尺。"
          ],
          conceptBasis: "三角函數波形伸縮平移：振幅 |A| 與垂直平移 k 決定極值 k ± |A|，角頻率 ω 決定週期 2π/|ω|。",
          optionAnalysis: {
            A: "錯誤：誤將週期公式寫成 π / ω ＝ 6 小時。",
            B: "正確：週期 2π/(π/6) ＝ 12 小時，最大值 3 ＋ 5 ＝ 8 公尺。",
            C: "錯誤：誤把平衡水位 k ＝ 5 公尺當作最大水位高度。",
            D: "錯誤：計算 2π/(π/6) 時誤乘 2 而得 24 小時。"
          }
        }
      },
      {
        id: "m2-1-u1-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "108課綱核心・正切和角公式",
        stem: "光學儀器測得兩銳角 α、β 滿足 tan α ＝ 1/2、tan β ＝ 1/3，則兩角之和 α ＋ β 為多少度？",
        options: [
          { label: "A", text: "30°" },
          { label: "B", text: "60°" },
          { label: "C", text: "45°" },
          { label: "D", text: "90°" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：套用正切和角公式 tan(α ＋ β) ＝ (tan α ＋ tan β) / (1 − tan α tan β)。",
            "步驟 2：代入數值：(1/2 ＋ 1/3) / (1 − 1/6) ＝ (5/6) / (5/6) ＝ 1。",
            "步驟 3：因 α、β 皆為銳角且 tan α, tan β ＜ 1，故 0° ＜ α ＋ β ＜ 90°，得 α ＋ β ＝ 45°。"
          ],
          conceptBasis: "正切和角公式與角度象限範圍判斷：確認 α ＋ β 落在第一象限後由 tan(α ＋ β) ＝ 1 唯一確定 45°。",
          optionAnalysis: {
            A: "錯誤：tan 30° ＝ √3/3 ≠ 1。",
            B: "錯誤：tan 60° ＝ √3 ≠ 1。",
            C: "正確：tan(α ＋ β) ＝ 1 且 0° ＜ α ＋ β ＜ 90°，故為 45°。",
            D: "錯誤：tan 90° 不存在（分母為 0），與此處結果 1 不符。"
          }
        }
      },
      {
        id: "m2-1-u1-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "電機素養・正餘弦疊合峰對峰值",
        stem: "兩道同頻率交流電訊號疊加後，合成電壓波形為 V(t) ＝ 3 sin(ωt) ＋ 4 cos(ωt) − 2（伏特）。請問此合成電壓 V(t) 的最大值與最小值之差（峰對峰值）為多少伏特？",
        options: [
          { label: "A", text: "5 伏特" },
          { label: "B", text: "7 伏特" },
          { label: "C", text: "8 伏特" },
          { label: "D", text: "10 伏特" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：由正餘弦疊合公式，3 sin(ωt) ＋ 4 cos(ωt) ＝ R sin(ωt ＋ φ)，其中合成振幅 R ＝ √(3² ＋ 4²) ＝ 5。",
            "步驟 2：因此 V(t) 的最大值為 5 − 2 ＝ 3 伏特，最小值為 −5 − 2 ＝ −7 伏特。",
            "步驟 3：峰對峰值 ＝ 最大值 − 最小值 ＝ 3 − (−7) ＝ 10 伏特（亦即 2R ＝ 10）。"
          ],
          conceptBasis: "正餘弦疊合 a sin θ ＋ b cos θ ＝ √(a²＋b²) sin(θ＋φ)：平移常數不改變峰對峰值（恆為 2√(a²＋b²)）。",
          optionAnalysis: {
            A: "錯誤：算出的是單邊振幅 R ＝ 5 伏特，而非最大值減去最小值的峰對峰值。",
            B: "錯誤：誤將正弦與餘弦的係數直接相加 3 ＋ 4 ＝ 7，忽略兩者有 90° 相位差。",
            C: "錯誤：求峰對峰值時誤扣除平移常數 2，算成 10 − 2 ＝ 8。",
            D: "正確：最大值 3、最小值 −7，峰對峰值為 3 − (−7) ＝ 10 伏特。"
          }
        }
      },
      {
        id: "m2-1-u1-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "易錯陷阱・限制區間疊合極值",
        stem: "設函數 f(x) ＝ √3 sin x ＋ cos x，在限制區間 0 ≤ x ≤ π/2 上，f(x) 的最小值為何？",
        options: [
          { label: "A", text: "1" },
          { label: "B", text: "−2" },
          { label: "C", text: "√3" },
          { label: "D", text: "0" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：疊合化簡：f(x) ＝ 2( (√3/2)sin x ＋ (1/2)cos x ) ＝ 2 sin(x ＋ π/6)。",
            "步驟 2：由 0 ≤ x ≤ π/2，平移得相角範圍為 π/6 ≤ x ＋ π/6 ≤ 2π/3。",
            "步驟 3：在 [π/6, 2π/3] 上，sin(x ＋ π/6) 於左端點 π/6 取得最小值 1/2（右端點為 √3/2），故 f(x) 最小值為 2 × (1/2) ＝ 1。"
          ],
          conceptBasis: "限制區間三角極值：疊合後必須轉換相角區間並畫單位圓判讀端點與頂點，切忌盲目套用 −R。",
          optionAnalysis: {
            A: "正確：當 x ＝ 0 時，f(0) ＝ 2 sin(π/6) ＝ 1 為此區間最小值。",
            B: "錯誤：忽略 0 ≤ x ≤ π/2 的定義域限制，直接填寫全實數最小值 −R ＝ −2。",
            C: "錯誤：算出的是右端點 x ＝ π/2 的函數值 f(π/2) ＝ √3 ≈ 1.732，大於左端點值 1。",
            D: "錯誤：誤以為在第一象限角內 f(x) 可降為 0，實際上 sin x 與 cos x 皆非負且不同時為 0。"
          }
        }
      },
      {
        id: "m2-1-u1-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "聲學拍頻・和差化積 [超綱延伸]",
        stem: "[超綱延伸] 兩道相近頻率的聲波疊加後形成拍頻訊號 y(t) ＝ sin(7t) ＋ sin(3t)。利用和差化積公式將其改寫為乘積形式 2 sin(At) cos(Bt)（其中 A、B ＞ 0），則 A ＋ B 的值為何？",
        options: [
          { label: "A", text: "10" },
          { label: "B", text: "7" },
          { label: "C", text: "5" },
          { label: "D", text: "3" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：套用和差化積公式 sin α ＋ sin β ＝ 2 sin((α ＋ β)/2) cos((α − β)/2)。",
            "步驟 2：代入 α ＝ 7t、β ＝ 3t，得 y(t) ＝ 2 sin((7t ＋ 3t)/2) cos((7t − 3t)/2) ＝ 2 sin(5t) cos(2t)。",
            "步驟 3：對照得 A ＝ 5、B ＝ 2，故 A ＋ B ＝ 5 ＋ 2 ＝ 7。"
          ],
          conceptBasis: "[超綱延伸] 和差化積公式：將雙頻正弦波相加拆解為「平均載波頻率 (α＋β)/2」與「拍頻包絡線頻率 (α−β)/2」之乘積。",
          optionAnalysis: {
            A: "錯誤：套用公式時忘記將兩角和與差除以 2，誤算 A ＝ 10 或直接算 7 ＋ 3 ＝ 10。",
            B: "正確：A ＝ (7 ＋ 3)/2 ＝ 5、B ＝ (7 − 3)/2 ＝ 2，故 A ＋ B ＝ 7。",
            C: "錯誤：僅取平均頻率 A ＝ 5，忘記加上 B ＝ 2。",
            D: "錯誤：將 A − B ＝ 5 − 2 ＝ 3 誤當成 A ＋ B。"
          }
        }
      }
    ],
    "m2-1-u2": [
      {
        id: "m2-1-u2-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "考古定年・指數衰減半衰期",
        stem: "放射性碳-14 同位素的半衰期約為 5700 年（每過 5700 年含量減半）。考古學家檢測一件木雕文物，發現其碳-14 含量僅剩原本的 12.5%，則此文物距今約為多少年？",
        options: [
          { label: "A", text: "11400 年" },
          { label: "B", text: "22800 年" },
          { label: "C", text: "17100 年" },
          { label: "D", text: "45600 年" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：將剩餘比例化為分數：12.5% ＝ 125/1000 ＝ 1/8 ＝ (1/2)³。",
            "步驟 2：這表示該樣本共經歷了 3 個半衰期。",
            "步驟 3：距今年數為 3 × 5700 ＝ 17100 年。"
          ],
          conceptBasis: "半衰期指數衰減模型 N(t) ＝ N₀ (1/2)^(t/T)：將殘留比例表為 1/2 的次方即可求得半衰期數。",
          optionAnalysis: {
            A: "錯誤：只算了 2 個半衰期（對應殘留量 25%）。",
            B: "錯誤：誤算為 4 個半衰期（對應殘留量 6.25%）。",
            C: "正確：12.5% ＝ (1/2)³，共經 3 個半衰期即 17100 年。",
            D: "錯誤：誤將 1/8 的分母 8 直接乘以 5700。"
          }
        }
      },
      {
        id: "m2-1-u2-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "108課綱核心・對數換底連鎖消去",
        stem: "計算對數乘積 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>log</mi><mn>2</mn></msub><mn>9</mn><mo>×</mo><msub><mi>log</mi><mn>3</mn></msub><mn>25</mn><mo>×</mo><msub><mi>log</mi><mn>5</mn></msub><mn>8</mn></math> 的精確值為何？",
        options: [
          { label: "A", text: "6" },
          { label: "B", text: "8" },
          { label: "C", text: "24" },
          { label: "D", text: "12" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：先將各真數改寫為質數次方：9 ＝ 3²、25 ＝ 5²、8 ＝ 2³。",
            "步驟 2：提出次方係數並套用換底公式：(2 log 3 / log 2) × (2 log 5 / log 3) × (3 log 2 / log 5)。",
            "步驟 3：對數項 log 2、log 3、log 5 兩兩約分消去，僅剩係數乘積 2 × 2 × 3 ＝ 12。"
          ],
          conceptBasis: "換底公式連鎖律：logₐ b · log_b c · log_c a ＝ 1，配合 logₐ(bᵏ) ＝ k logₐ b 化簡。",
          optionAnalysis: {
            A: "錯誤：遺漏其中一個平方次方 2，算出 2 × 3 ＝ 6。",
            B: "錯誤：誤將 8 ＝ 2³ 的指數當成 2，算出 2 × 2 × 2 ＝ 8。",
            C: "錯誤：誤把對數次方係數算錯多乘了 2。",
            D: "正確：係數乘積為 2 × 2 × 3 ＝ 12。"
          }
        }
      },
      {
        id: "m2-1-u2-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "易錯陷阱・對數不等式與真數限制",
        stem: "解對數不等式 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msub><mi>log</mi><mfrac><mn>1</mn><mn>2</mn></mfrac></msub><mo>(</mo><mn>2</mn><mi>x</mi><mo>−</mo><mn>3</mn><mo>)</mo><mo>≥</mo><mo>−</mo><mn>2</mn></math>，則實數 x 的解範圍為何？",
        options: [
          { label: "A", text: "3/2 ＜ x ≤ 7/2" },
          { label: "B", text: "x ≤ 7/2" },
          { label: "C", text: "x ≥ 7/2" },
          { label: "D", text: "3/2 ≤ x ≤ 7/2" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：先寫真數大於 0 的定義域限制：2x − 3 ＞ 0 ⇒ x ＞ 3/2。",
            "步驟 2：因底數 1/2 介於 0 與 1 之間（嚴格遞減），去對數時不等號必須反向：2x − 3 ≤ (1/2)⁻² ＝ 4。",
            "步驟 3：解得 2x ≤ 7 ⇒ x ≤ 7/2，與步驟 1 取交集得 3/2 ＜ x ≤ 7/2。"
          ],
          conceptBasis: "對數不等式兩大防呆：①真數嚴格大於 0；②底數 0 ＜ a ＜ 1 時去對數須將不等號反向。",
          optionAnalysis: {
            A: "正確：同時滿足真數 2x − 3 ＞ 0 與去對數反向條件 2x − 3 ≤ 4。",
            B: "錯誤：忘記檢查真數大於 0（x ＞ 3/2），導致納入了無意義的負真數區域。",
            C: "錯誤：底數 1/2 ＜ 1 卻忘記將 ≥ 反向為 ≤。",
            D: "錯誤：左端點 x ＝ 3/2 會使真數等於 0，對數無定義，不可含等號。"
          }
        }
      },
      {
        id: "m2-1-u2-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "流行病建模・指數成長與常用對數",
        stem: "某傳染病初期之每日確診人數依指數模型 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>N</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>N</mi><mn>0</mn></msub><mo>·</mo><msup><mn>2</mn><mfrac><mi>t</mi><mn>4</mn></mfrac></msup></math> 成長（t 為天數）。已知 log₁₀ 2 ≈ 0.3010，請問確診人數成長至初期的 10 倍時，大約需要經過多少天？（四捨五入至整數）",
        options: [
          { label: "A", text: "10 天" },
          { label: "B", text: "13 天" },
          { label: "C", text: "40 天" },
          { label: "D", text: "3 天" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：依題意列式 N₀ · 2^(t/4) ＝ 10 N₀，約去 N₀ 得 2^(t/4) ＝ 10。",
            "步驟 2：兩邊同取常用對數 log₁₀：(t/4) log₁₀ 2 ＝ log₁₀ 10 ＝ 1。",
            "步驟 3：解得 t ＝ 4 / log₁₀ 2 ≈ 4 / 0.3010 ≈ 13.29 天，四捨五入為 13 天。"
          ],
          conceptBasis: "指數方程式求解：當未知數在指數位置時，兩邊同取常用對數將指數降為係數。",
          optionAnalysis: {
            A: "錯誤：誤以為成長 10 倍即需 10 天，未依指數規律計算。",
            B: "正確：t ＝ 4 / 0.3010 ≈ 13.29，最接近 13 天。",
            C: "錯誤：誤將指數成長當成線性倍增，算成 4 × 10 ＝ 40 天。",
            D: "錯誤：算出 1 / 0.3010 ≈ 3.32 後忘記乘上翻倍週期 4 天。"
          }
        }
      },
      {
        id: "m2-1-u2-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "圖形對稱・指對數反函數交點",
        stem: "坐標平面上，指數函數 y ＝ 2ˣ 與對數函數 y ＝ log₂ x 的圖形互為反函數而對稱於直線 y ＝ x。若直線 x ＋ y ＝ 6 分別與 y ＝ 2ˣ 交於點 A(a, b)、與 y ＝ log₂ x 交於點 B(c, d)，則 a ＋ c 的值為何？",
        options: [
          { label: "A", text: "3" },
          { label: "B", text: "12" },
          { label: "C", text: "6" },
          { label: "D", text: "log₂ 6" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：直線 x ＋ y ＝ 6 的斜率為 −1，與對稱軸 y ＝ x 互相垂直，故此直線本身對稱於 y ＝ x。",
            "步驟 2：因兩曲線與截線皆對稱於 y ＝ x，交點 A(a, b) 與 B(c, d) 必互為對稱點，即 c ＝ b、d ＝ a。",
            "步驟 3：又 A(a, b) 在直線 x ＋ y ＝ 6 上，滿足 a ＋ b ＝ 6，故 a ＋ c ＝ a ＋ b ＝ 6。"
          ],
          conceptBasis: "反函數對稱巧解超越方程：無須硬解 2ˣ ＋ x ＝ 6 的超越根，直接利用對稱點互換坐標特性求和。",
          optionAnalysis: {
            A: "錯誤：算出的是中點坐標 (a ＋ c)/2 ＝ 3，忘記乘以 2。",
            B: "錯誤：誤將 a ＋ b ＋ c ＋ d ＝ 12 當成 a ＋ c。",
            C: "正確：由對稱性 c ＝ b，故 a ＋ c ＝ a ＋ b ＝ 6。",
            D: "錯誤：試圖用代數硬解 2ˣ ＋ x ＝ 6 而誤代對數形式。"
          }
        }
      },
      {
        id: "m2-1-u2-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "財務金融・自然常數 e 連續複利 [超綱延伸]",
        stem: "[超綱延伸] 某理財方案採名目年利率 r ＝ 5% 的「連續複利」計息，本金 P 元經 t 年後的本利和為 A(t) ＝ P · e^(rt)。若投入 10 萬元，已知自然對數 ln 2 ≈ 0.693，請問約需經過幾年本利和會翻倍至 20 萬元？（取最接近整數）",
        options: [
          { label: "A", text: "20 年" },
          { label: "B", text: "10 年" },
          { label: "C", text: "7 年" },
          { label: "D", text: "14 年" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：依翻倍條件列式 10 · e^(0.05t) ＝ 20 ⇒ e^(0.05t) ＝ 2。",
            "步驟 2：兩邊同取自然對數 ln，得 0.05t ＝ ln 2 ≈ 0.693。",
            "步驟 3：解得 t ≈ 0.693 / 0.05 ＝ 13.86 年，最接近 14 年（亦呼應理財 70 法則：70/5 ＝ 14）。"
          ],
          conceptBasis: "[超綱延伸] 連續複利公式 A ＝ Pe^(rt) 與翻倍時間 t ＝ (ln 2)/r，為金融「70 法則」的數學由來。",
          optionAnalysis: {
            A: "錯誤：以單利計算 1 / 0.05 ＝ 20 年，忽略複利滾存效果。",
            B: "錯誤：估算過低，10 年時僅成長為 e^0.5 ≈ 1.65 倍。",
            C: "錯誤：將 0.05 誤看成 0.10（年利率 10%），得出 0.693/0.10 ≈ 7 年。",
            D: "正確：t ＝ 0.693 / 0.05 ＝ 13.86 ≈ 14 年。"
          }
        }
      }
    ],
    "m2-1-u3": [
      {
        id: "m2-1-u3-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "航運物理・向量合成與量值",
        stem: "無人機在無風環境的巡航速度向量為 v⃗ ＝ (6, 8)（公尺/秒），飛行途中遭遇側風速度向量 w⃗ ＝ (−2, −5)（公尺/秒）。請問無人機對地面的實際合速度大小為多少公尺/秒？",
        options: [
          { label: "A", text: "5 公尺/秒" },
          { label: "B", text: "7 公尺/秒" },
          { label: "C", text: "10 公尺/秒" },
          { label: "D", text: "25 公尺/秒" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：計算合速度向量 v⃗ ＋ w⃗ ＝ (6 ＋ (−2), 8 ＋ (−5)) ＝ (4, 3)。",
            "步驟 2：計算合速度大小 |v⃗ ＋ w⃗| ＝ √(4² ＋ 3²) ＝ √(16 ＋ 9) ＝ √25 ＝ 5 公尺/秒。"
          ],
          conceptBasis: "平面向量坐標加法與長度：分量各自相加後再以畢氏定理求歐氏長度。",
          optionAnalysis: {
            A: "正確：合速度向量為 (4, 3)，量值為 5 公尺/秒。",
            B: "錯誤：誤將合向量兩分量直接相加 4 ＋ 3 ＝ 7。",
            C: "錯誤：只算了無風巡航速度 |v⃗| ＝ √(6² ＋ 8²) ＝ 10，未計側風。",
            D: "錯誤：算出 4² ＋ 3² ＝ 25 後忘記開平方根。"
          }
        }
      },
      {
        id: "m2-1-u3-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "物理作功・向量正射影",
        stem: "一力向量 F⃗ ＝ (7, 1) 作用於沿位移方向 d⃗ ＝ (3, 4) 移動的物體上，請問力向量 F⃗ 在位移方向 d⃗ 上的「正射影向量」為何？",
        options: [
          { label: "A", text: "(7, 1)" },
          { label: "B", text: "(3, 4)" },
          { label: "C", text: "(15, 20)" },
          { label: "D", text: "5" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：計算內積 F⃗ · d⃗ ＝ 7(3) ＋ 1(4) ＝ 21 ＋ 4 ＝ 25。",
            "步驟 2：計算被投影向量長度的平方 |d⃗|² ＝ 3² ＋ 4² ＝ 25。",
            "步驟 3：套用正射影向量公式 proj_d(F⃗) ＝ [(F⃗ · d⃗) / |d⃗|²] d⃗ ＝ (25 / 25)(3, 4) ＝ (3, 4)。"
          ],
          conceptBasis: "正射影向量公式 [(a⃗·b⃗)/|b⃗|²]b⃗：分母為「被投影向量」長度的平方，且結果是一個向量而非純量。",
          optionAnalysis: {
            A: "錯誤：誤把原力向量直接當作正射影向量。",
            B: "正確：(25 / 25)(3, 4) ＝ (3, 4)。",
            C: "錯誤：公式分母忘記平方，誤算成 (25 / 5)(3, 4) ＝ (15, 20)。",
            D: "錯誤：算出的是正射影的純量長度 (F⃗·d⃗)/|d⃗| ＝ 5，題目問的是「向量」。"
          }
        }
      },
      {
        id: "m2-1-u3-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "108課綱核心・共線分點線性組合",
        stem: "在 △ABC 中，點 P 在邊 BC 上且滿足 BP : PC ＝ 2 : 1，點 M 為線段 AP 的中點。若將向量 AM⃗ 表為 AM⃗ ＝ x AB⃗ ＋ y AC⃗，則數對 (x, y) 為何？",
        options: [
          { label: "A", text: "(1/3, 1/6)" },
          { label: "B", text: "(1/3, 2/3)" },
          { label: "C", text: "(1/6, 1/3)" },
          { label: "D", text: "(1/2, 1/2)" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：由分點公式（交叉相乘比例），因 BP : PC ＝ 2 : 1，故 AP⃗ ＝ (1/3) AB⃗ ＋ (2/3) AC⃗。",
            "步驟 2：因 M 為 AP 中點，故 AM⃗ ＝ (1/2) AP⃗。",
            "步驟 3：代入得 AM⃗ ＝ (1/2)[(1/3) AB⃗ ＋ (2/3) AC⃗] ＝ (1/6) AB⃗ ＋ (1/3) AC⃗，即 (x, y) ＝ (1/6, 1/3)。"
          ],
          conceptBasis: "向量內分點公式：若 BP : PC ＝ m : n，則 AP⃗ ＝ [n/(m＋n)]AB⃗ ＋ [m/(m＋n)]AC⃗（近端係數大）。",
          optionAnalysis: {
            A: "錯誤：分點公式係數未交叉，誤寫成 AP⃗ ＝ (2/3)AB⃗ ＋ (1/3)AC⃗ 再乘 1/2。",
            B: "錯誤：算出的是 AP⃗ 的係數，忘記再乘上中點係數 1/2。",
            C: "正確：P 靠近 C 點故 AC⃗ 權重較大，取半後得 (1/6, 1/3)。",
            D: "錯誤：誤把 P 當成 BC 中點且未乘 1/2。"
          }
        }
      },
      {
        id: "m2-1-u3-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "最佳化建模・柯西不等式",
        stem: "已知實數 x、y 滿足圓形資源限制 x² ＋ y² ＝ 25，求線性目標函數 3x ＋ 4y 的最大值，以及達到最大值時的 x 坐標分別為何？",
        options: [
          { label: "A", text: "最大值 25、x ＝ 4" },
          { label: "B", text: "最大值 35、x ＝ 3" },
          { label: "C", text: "最大值 125、x ＝ 3" },
          { label: "D", text: "最大值 25、x ＝ 3" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：由柯西不等式 (3² ＋ 4²)(x² ＋ y²) ≥ (3x ＋ 4y)²。",
            "步驟 2：代入得 25 × 25 ≥ (3x ＋ 4y)² ⇒ −25 ≤ 3x ＋ 4y ≤ 25，故最大值為 25。",
            "步驟 3：等號成立於向量 (x, y) 與 (3, 4) 同向平行，即 x/3 ＝ y/4 ＝ t ＞ 0；代入 (3t)² ＋ (4t)² ＝ 25 得 t ＝ 1，故 x ＝ 3、y ＝ 4。"
          ],
          conceptBasis: "二維柯西不等式 (a²＋b²)(x²＋y²) ≥ (ax＋by)²：等號成立於比例相等 x/a ＝ y/b 且同號取最大。",
          optionAnalysis: {
            A: "錯誤：等號成立比例寫反，把 x ＝ 3 與 y ＝ 4 對調。",
            B: "錯誤：誤以 (3 ＋ 4) × 5 ＝ 35 估算最大值，忽略 x、y 不能同時取 5。",
            C: "錯誤：計算 (3² ＋ 4²) × 25 ＝ 625 後開根號算錯成 125。",
            D: "正確：最大值為 25，發生於 (x, y) ＝ (3, 4)。"
          }
        }
      },
      {
        id: "m2-1-u3-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "土地測量・二階行列式與面積",
        stem: "測量員以 GPS 測得一塊平行四邊形農地的兩鄰邊向量為 u⃗ ＝ (5, 2) 與 v⃗ ＝ (1, 4)（單位：十公尺）。若沿對角線將此農地平分為兩塊全等三角形種植不同作物，則單塊三角形農地的面積為多少「百平方公尺」？",
        options: [
          { label: "A", text: "18 百平方公尺" },
          { label: "B", text: "9 百平方公尺" },
          { label: "C", text: "11 百平方公尺" },
          { label: "D", text: "13 百平方公尺" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：兩向量所張平行四邊形面積等於二階行列式絕對值：|5 × 4 − 2 × 1| ＝ |20 − 2| ＝ 18（單位：10m × 10m ＝ 百平方公尺）。",
            "步驟 2：對角線將平行四邊形平分為兩塊等面積三角形，故單塊三角形面積為 18 / 2 ＝ 9 百平方公尺。"
          ],
          conceptBasis: "二階行列式幾何意義：|x₁y₂ − x₂y₁| 為平行四邊形面積，三角形面積須再乘以 1/2。",
          optionAnalysis: {
            A: "錯誤：算出的是整個平行四邊形的面積 18，忘記依題意除以 2 求三角形面積。",
            B: "正確：三角形面積 ＝ (1/2)|5 × 4 − 2 × 1| ＝ 9 百平方公尺。",
            C: "錯誤：計算行列式時將減號誤寫成加號，算成 (1/2)(20 ＋ 2) ＝ 11。",
            D: "錯誤：誤算成兩向量的內積 5 × 1 ＋ 2 × 4 ＝ 13。"
          }
        }
      },
      {
        id: "m2-1-u3-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "幾何向量・外心內積性質 [超綱延伸]",
        stem: "[超綱延伸] 設 O 為銳角三角形 △ABC 的外心，已知邊長 AB ＝ 6、AC ＝ 8，求內積 AO⃗ · BC⃗ 的值為何？",
        options: [
          { label: "A", text: "−14" },
          { label: "B", text: "28" },
          { label: "C", text: "14" },
          { label: "D", text: "50" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：將 BC⃗ 拆解為以 A 為起點的向量差：BC⃗ ＝ AC⃗ − AB⃗，故 AO⃗ · BC⃗ ＝ AO⃗ · AC⃗ − AO⃗ · AB⃗。",
            "步驟 2：因外心 O 在各邊中垂線上，AO⃗ 在 AB⃗ 方向上的正射影恰為 AB⃗ 的一半，故 AO⃗ · AB⃗ ＝ (1/2)|AB⃗|² ＝ 18。",
            "步驟 3：同理 AO⃗ · AC⃗ ＝ (1/2)|AC⃗|² ＝ 32，相減得 32 − 18 ＝ 14。"
          ],
          conceptBasis: "[超綱延伸] 外心向量內積技巧：AO⃗ · AB⃗ ＝ (1/2)|AB⃗|²，將難算的夾角直接轉化為已知邊長平方。",
          optionAnalysis: {
            A: "錯誤：將 BC⃗ 誤拆成 AB⃗ − AC⃗，導致正負號相反得 −14。",
            B: "錯誤：套用外心投影公式時忘記乘上 1/2，算成 8² − 6² ＝ 28。",
            C: "正確：(1/2)(8² − 6²) ＝ (1/2)(64 − 36) ＝ 14。",
            D: "錯誤：誤將兩項相減算成相加 (1/2)(64 ＋ 36) ＝ 50。"
          }
        }
      }
    ],
    "m2-2-u1": [
      {
        id: "m2-2-u1-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "空間幾何・平面截距式",
        stem: "空間坐標中，一片三角形太陽能板的三個頂點分別位於三坐標軸上：A(1, 0, 0)、B(0, 2, 0)、C(0, 0, 2)。請問此太陽能板所在的平面方程式為何？",
        options: [
          { label: "A", text: "x ＋ 2y ＋ 2z ＝ 2" },
          { label: "B", text: "2x ＋ y ＋ z ＝ 1" },
          { label: "C", text: "x ＋ y ＋ z ＝ 2" },
          { label: "D", text: "2x ＋ y ＋ z ＝ 2" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：三點即為平面的 x、y、z 軸截距（a ＝ 1, b ＝ 2, c ＝ 2），可直接套用截距式 x/a ＋ y/b ＋ z/c ＝ 1。",
            "步驟 2：代入得 x/1 ＋ y/2 ＋ z/2 ＝ 1。",
            "步驟 3：兩邊同乘 2 化為整係數方程式：2x ＋ y ＋ z ＝ 2。"
          ],
          conceptBasis: "空間平面截距式 x/a ＋ y/b ＋ z/c ＝ 1（abc ≠ 0）：亦可透過 AB⃗ × AC⃗ 求法向量驗證。",
          optionAnalysis: {
            A: "錯誤：代入 A(1, 0, 0) 得 1 ≠ 2，將係數與截距倒數搞混。",
            B: "錯誤：兩邊同乘 2 時忘記將右側常數 1 也乘以 2。",
            C: "錯誤：代入 A(1, 0, 0) 得 1 ≠ 2，未乘上 x 軸截距的倒數倍。",
            D: "正確：三點 A(1,0,0)、B(0,2,0)、C(0,0,2) 代入皆滿足 2x ＋ y ＋ z ＝ 2。"
          }
        }
      },
      {
        id: "m2-2-u1-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "飛航淨空・空間點到平面距離",
        stem: "一架測繪無人機懸停於空間坐標 P(2, −1, 5)，其下方有一傾斜建築屋頂所在平面為 E：2x − 2y ＋ z − 5 ＝ 0。請問無人機到該屋頂平面的最短垂直距離為何？",
        options: [
          { label: "A", text: "2" },
          { label: "B", text: "6" },
          { label: "C", text: "2/3" },
          { label: "D", text: "4/3" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：平面法向量為 n⃗ ＝ (2, −2, 1)，其長度 |n⃗| ＝ √(2² ＋ (−2)² ＋ 1²) ＝ √9 ＝ 3。",
            "步驟 2：將 P(2, −1, 5) 代入平面方程式左側取絕對值：|2(2) − 2(−1) ＋ 5 − 5| ＝ |4 ＋ 2 ＋ 0| ＝ 6。",
            "步驟 3：最短距離 d ＝ 6 / 3 ＝ 2。"
          ],
          conceptBasis: "空間點 (x₀, y₀, z₀) 到平面 ax ＋ by ＋ cz ＋ d ＝ 0 的距離公式：|ax₀ ＋ by₀ ＋ cz₀ ＋ d| / √(a²＋b²＋c²)。",
          optionAnalysis: {
            A: "正確：d ＝ |4 ＋ 2 ＋ 5 − 5| / 3 ＝ 6 / 3 ＝ 2。",
            B: "錯誤：算出分子 6 後忘記除以法向量長度 √(2²＋(−2)²＋1²) ＝ 3。",
            C: "錯誤：將 −2(−1) 誤算成 −2，得 |4 − 2 ＋ 5 − 5|/3 ＝ 2/3。",
            D: "錯誤：代入坐標或常數項 −5 時發生加減錯誤。"
          }
        }
      },
      {
        id: "m2-2-u1-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "光學追蹤・空間直線與平面交點",
        stem: "一束雷射光自發射點 A(1, 2, −1) 沿方向向量 v⃗ ＝ (2, −1, 3) 直線射出，撞擊到感測屏幕平面 E：x ＋ y ＋ z ＝ 6。請問雷射光斑在屏幕上的落點坐標為何？",
        options: [
          { label: "A", text: "(1, 2, 3)" },
          { label: "B", text: "(3, 1, 2)" },
          { label: "C", text: "(5, 0, 5)" },
          { label: "D", text: "(−1, 3, −4)" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：寫出雷射光直線的參數式：x ＝ 1 ＋ 2t、y ＝ 2 − t、z ＝ −1 ＋ 3t（t ∈ ℝ）。",
            "步驟 2：將參數式代入平面 E： (1 ＋ 2t) ＋ (2 − t) ＋ (−1 ＋ 3t) ＝ 6 ⇒ 2 ＋ 4t ＝ 6 ⇒ t ＝ 1。",
            "步驟 3：將 t ＝ 1 代回參數式得交點坐標 (1 ＋ 2, 2 − 1, −1 ＋ 3) ＝ (3, 1, 2)。"
          ],
          conceptBasis: "空間直線與平面求交點標準流程：將直線寫成單參數 t 的參數式，代入平面一次方程解出 t。",
          optionAnalysis: {
            A: "錯誤：雖滿足平面方程式 1 ＋ 2 ＋ 3 ＝ 6，但不在該雷射光直線上。",
            B: "正確：對應 t ＝ 1，同時滿足直線參數式與平面方程式 3 ＋ 1 ＋ 2 ＝ 6。",
            C: "錯誤：代入 t ＝ 2，但 5 ＋ 0 ＋ 5 ＝ 10 ≠ 6。",
            D: "錯誤：解參數時正負號寫反得 t ＝ −1（光束反方向），且不滿足平面方程式。"
          }
        }
      },
      {
        id: "m2-2-u1-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "建築幾何・兩平面二面角",
        stem: "兩面相鄰的建築玻璃帷幕所在平面方程式分別為 E₁：x ＋ y ＝ 4 與 E₂：y ＋ z ＝ 5。請問這兩面玻璃帷幕所夾的銳角為多少度？",
        options: [
          { label: "A", text: "30°" },
          { label: "B", text: "45°" },
          { label: "C", text: "60°" },
          { label: "D", text: "90°" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：讀取兩平面的法向量：n₁⃗ ＝ (1, 1, 0)、n₂⃗ ＝ (0, 1, 1)。",
            "步驟 2：計算銳夾角餘弦值 cos θ ＝ |n₁⃗ · n₂⃗| / (|n₁⃗||n₂⃗|) ＝ |0 ＋ 1 ＋ 0| / (√2 × √2) ＝ 1/2。",
            "步驟 3：因 cos 60° ＝ 1/2，故兩平面所夾銳角為 60°。"
          ],
          conceptBasis: "兩平面夾角即兩法向量夾角（或其補角）：取內積絕對值即可直接求得銳角餘弦值。",
          optionAnalysis: {
            A: "錯誤：將 cos θ ＝ 1/2 誤記為 30°（應為 sin 30° ＝ 1/2）。",
            B: "錯誤：誤以為兩法向量夾角為 45°（cos 45° ＝ √2/2）。",
            C: "正確：cos θ ＝ 1/2，銳夾角為 60°。",
            D: "錯誤：法向量內積為 1 ≠ 0，故兩平面並不垂直。"
          }
        }
      },
      {
        id: "m2-2-u1-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "立體交通・兩歪斜線公垂線距離",
        stem: "高架捷運與景觀空橋在空間中互不相交（形成歪斜線），軌道直線參數式分別為 L₁：(1 ＋ t, 0, t) 與 L₂：(0, 2 ＋ s, −s)（t, s ∈ ℝ）。請問兩軌道之間的最短距離（公垂線段長）為何？",
        options: [
          { label: "A", text: "3" },
          { label: "B", text: "√5" },
          { label: "C", text: "1" },
          { label: "D", text: "√3" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：讀取兩直線上的點與方向向量：P₁(1, 0, 0)、v₁⃗ ＝ (1, 0, 1)；P₂(0, 2, 0)、v₂⃗ ＝ (0, 1, −1)。",
            "步驟 2：求公垂方向向量 n⃗ ＝ v₁⃗ × v₂⃗ ＝ (0(−1)−1(1), 1(0)−1(−1), 1(1)−0(0)) ＝ (−1, 1, 1)，長度 |n⃗| ＝ √3。",
            "步驟 3：將兩線連線 P₁P₂⃗ ＝ (−1, 2, 0) 投影至公垂方向：d ＝ |P₁P₂⃗ · n⃗| / |n⃗| ＝ |(−1)(−1) ＋ 2(1) ＋ 0| / √3 ＝ 3 / √3 ＝ √3。"
          ],
          conceptBasis: "兩歪斜線距離公式 d ＝ |P₁P₂⃗ · (v₁⃗ × v₂⃗)| / |v₁⃗ × v₂⃗|：即兩點連線在公垂法向量上的正射影長度。",
          optionAnalysis: {
            A: "錯誤：算出分子 |P₁P₂⃗ · n⃗| ＝ 3 後忘記除以法向量長度 |n⃗| ＝ √3。",
            B: "錯誤：直接計算兩定點間距離 |P₁P₂⃗| ＝ √((−1)² ＋ 2²) ＝ √5，而非兩直線最短距離。",
            C: "錯誤：計算內積 (−1)(−1) ＋ 2(1) 時誤把第一項算成 −1 而得 1。",
            D: "正確：3 / √3 ＝ √3。"
          }
        }
      },
      {
        id: "m2-2-u1-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "三階行列式・四面體體積 [超綱延伸]",
        stem: "[超綱延伸] 空間中四點 O(0, 0, 0)、A(2, 1, 0)、B(1, 3, 1)、C(0, 1, 4) 構成一個四面體 O-ABC，利用三階行列式求此四面體的體積為何？",
        options: [
          { label: "A", text: "3" },
          { label: "B", text: "18" },
          { label: "C", text: "9" },
          { label: "D", text: "6" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：由三向量 OA⃗ ＝ (2, 1, 0)、OB⃗ ＝ (1, 3, 1)、OC⃗ ＝ (0, 1, 4) 組成三階行列式。",
            "步驟 2：沿第一列展開計算行列式值：2(3 × 4 − 1 × 1) − 1(1 × 4 − 1 × 0) ＋ 0 ＝ 2(11) − 4 ＝ 18。",
            "步驟 3：三階行列式絕對值為平行六面體體積，四面體體積為其 1/6，故體積 V ＝ 18 / 6 ＝ 3。"
          ],
          conceptBasis: "[超綱延伸] 三向量混合積幾何意義：平行六面體體積為 |det(a⃗, b⃗, c⃗)|，同三稜構成之四面體體積為 (1/6)|det(a⃗, b⃗, c⃗)|。",
          optionAnalysis: {
            A: "正確：四面體體積為 (1/6) × 18 ＝ 3。",
            B: "錯誤：算出的是平行六面體體積 18，忘記除以 6。",
            C: "錯誤：誤除以 2（套用平面三角形係數 1/2）。",
            D: "錯誤：誤除以 3（忘記底面積為平行四邊形的一半，總係數應為 1/2 × 1/3 ＝ 1/6）。"
          }
        }
      }
    ],
    "m2-2-u2": [
      {
        id: "m2-2-u2-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "系統可靠度・獨立事件",
        stem: "某雲端資料中心配置主、備兩台獨立運作的伺服器，單日內主伺服器正常運作的機率為 0.9，備援伺服器正常運作的機率為 0.8，且兩台故障與否互相獨立。請問單日內「至少有一台正常運作」的機率為何？",
        options: [
          { label: "A", text: "0.72" },
          { label: "B", text: "0.98" },
          { label: "C", text: "0.85" },
          { label: "D", text: "0.92" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：兩台伺服器單日各自故障的機率分別為 1 − 0.9 ＝ 0.1 與 1 − 0.8 ＝ 0.2。",
            "步驟 2：因互相獨立，兩台「同時故障」的機率為 0.1 × 0.2 ＝ 0.02。",
            "步驟 3：「至少一台正常運作」為「同時故障」的互補事件，故機率為 1 − 0.02 ＝ 0.98。"
          ],
          conceptBasis: "獨立事件聯集機率：P(A ∪ B) ＝ 1 − P(A′)P(B′)，並聯備援可大幅降低同時失效風險。",
          optionAnalysis: {
            A: "錯誤：0.9 × 0.8 ＝ 0.72 是「兩台同時正常」的機率（串聯可靠度）。",
            B: "正確：1 − (0.1)(0.2) ＝ 0.98。",
            C: "錯誤：誤將兩台可靠度取算術平均 (0.9 ＋ 0.8)/2 ＝ 0.85。",
            D: "錯誤：計算 0.1 × 0.2 時誤算成 0.08 或直接減錯。"
          }
        }
      },
      {
        id: "m2-2-u2-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・醫療快篩貝氏定理",
        stem: "某季節性病毒在社區的盛行率為 10%。快篩試劑對染病者的靈敏度（染病且驗出陽性）為 90%，對未染病者的偽陽性率（沒病卻驗出陽性）為 10%。若一名居民隨機受檢結果呈現「陽性」，請問他確實染病的條件機率為何？",
        options: [
          { label: "A", text: "90%" },
          { label: "B", text: "10%" },
          { label: "C", text: "50%" },
          { label: "D", text: "9%" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：計算真陽性機率 P(染病 ∩ 陽性) ＝ 0.10 × 0.90 ＝ 0.09。",
            "步驟 2：計算偽陽性機率 P(未染病 ∩ 陽性) ＝ 0.90 × 0.10 ＝ 0.09。",
            "步驟 3：由貝氏定理，P(染病 | 陽性) ＝ 0.09 / (0.09 ＋ 0.09) ＝ 1/2 ＝ 50%。"
          ],
          conceptBasis: "貝氏定理與基底率效應：當疾病盛行率低時，未染病母體龐大導致偽陽性人數可與真陽性相當。",
          optionAnalysis: {
            A: "錯誤：混淆條件方向，將 P(陽性 | 染病) ＝ 90% 誤當作 P(染病 | 陽性)。",
            B: "錯誤：忽略快篩陽性的新資訊，只填了事前盛行率 10%。",
            C: "正確：真陽性 9% 與偽陽性 9% 各占陽性總數的一半，故為 50%。",
            D: "錯誤：只算了聯集分子 P(染病 ∩ 陽性) ＝ 9%，忘記除以總陽性率 18%。"
          }
        }
      },
      {
        id: "m2-2-u2-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "商管建模・馬可夫鏈轉移矩陣",
        stem: "某市兩大外送平台甲、乙的每月用戶留存模型如下：本月使用甲的用戶下月有 80% 留任甲、20% 轉至乙；本月使用乙的用戶下月有 60% 留任乙、40% 轉至甲。當市場達到長期穩定狀態時，甲平台的市占率為何？",
        options: [
          { label: "A", text: "1/3" },
          { label: "B", text: "1/2" },
          { label: "C", text: "4/5" },
          { label: "D", text: "2/3" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：設長期穩態時甲、乙市占率分別為 x、y（x ＋ y ＝ 1），轉移矩陣為 M ＝ [[0.8, 0.4], [0.2, 0.6]]。",
            "步驟 2：由穩態條件 M[x, y]ᵀ ＝ [x, y]ᵀ，第一列得 0.8x ＋ 0.4y ＝ x ⇒ 0.2x ＝ 0.4y ⇒ x ＝ 2y。",
            "步驟 3：代入 x ＋ y ＝ 1 得 3y ＝ 1 ⇒ y ＝ 1/3、x ＝ 2/3。"
          ],
          conceptBasis: "轉移矩陣穩態分布：長期均衡時，甲流出至乙的比率（0.2x）必等於乙流入至甲的比率（0.4y）。",
          optionAnalysis: {
            A: "錯誤：1/3 為乙平台的長期市占率，看反所求對象。",
            B: "錯誤：誤以為長期必趨於均分 1/2，忽略兩平台留存與轉出率不對稱。",
            C: "錯誤：誤將甲的單月留存率 80%（4/5）直接當成穩態市占率。",
            D: "正確：流出等於流入 0.2x ＝ 0.4(1 − x)，解得 x ＝ 2/3。"
          }
        }
      },
      {
        id: "m2-2-u2-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "電腦圖學・二維旋轉矩陣",
        stem: "在 2D 遊戲引擎中，將角色坐標點 P(2, 0) 以原點為中心「逆時針」旋轉 60°，請問旋轉後的新坐標為何？",
        options: [
          { label: "A", text: "(1, √3)" },
          { label: "B", text: "(√3, 1)" },
          { label: "C", text: "(1, −√3)" },
          { label: "D", text: "(−1, √3)" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：逆時針旋轉 θ 角的旋轉矩陣為 R(θ) ＝ [[cos θ, −sin θ], [sin θ, cos θ]]。",
            "步驟 2：代入 θ ＝ 60°（cos 60° ＝ 1/2、sin 60° ＝ √3/2）並右乘行向量 [2, 0]ᵀ。",
            "步驟 3：得新坐標 x′ ＝ 2(1/2) − 0 ＝ 1，y′ ＝ 2(√3/2) ＋ 0 ＝ √3，即 (1, √3)。"
          ],
          conceptBasis: "平面旋轉矩陣：將單位向量 (1, 0) 逆時針轉 θ 移至 (cos θ, sin θ)，伸縮 2 倍即為 (2 cos θ, 2 sin θ)。",
          optionAnalysis: {
            A: "正確：(2 cos 60°, 2 sin 60°) ＝ (1, √3)。",
            B: "錯誤：將 cos 60° ＝ 1/2 與 sin 60° ＝ √3/2 數值記反（算出逆時針轉 30° 的位置）。",
            C: "錯誤：套用了順時針旋轉矩陣，得到第四象限的 (1, −√3)。",
            D: "錯誤：旋轉至第二象限（120°）而非 60°。"
          }
        }
      },
      {
        id: "m2-2-u2-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "密碼學素養・反矩陣解密",
        stem: "某通訊系統以二階可逆矩陣 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>A</mi><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mn>3</mn></mtd><mtd><mn>5</mn></mtd></mtr><mtr><mtd><mn>1</mn></mtd><mtd><mn>2</mn></mtd></mtr></mtable><mo>]</mo></mrow></math> 對明文向量 v⃗ 進行線性加密。若接收端收到密文向量 A v⃗ ＝ [11, 4]ᵀ，請問原始明文向量 v⃗ 為何？",
        options: [
          { label: "A", text: "[1, 2]ᵀ" },
          { label: "B", text: "[42, 19]ᵀ" },
          { label: "C", text: "[2, 1]ᵀ" },
          { label: "D", text: "[−2, 1]ᵀ" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：計算行列式 det(A) ＝ 3 × 2 − 5 × 1 ＝ 1 ≠ 0，故反矩陣存在。",
            "步驟 2：套用二階反矩陣公式（主對角互換、副對角變號）：A⁻¹ ＝ [[2, −5], [−1, 3]]。",
            "步驟 3：左乘密文解密：v⃗ ＝ A⁻¹ [11, 4]ᵀ ＝ [2(11) − 5(4), −1(11) ＋ 3(4)]ᵀ ＝ [2, 1]ᵀ。"
          ],
          conceptBasis: "二階反矩陣解線性方程組 A v⃗ ＝ b⃗ ⇒ v⃗ ＝ A⁻¹ b⃗，驗證 A[2, 1]ᵀ ＝ [11, 4]ᵀ。",
          optionAnalysis: {
            A: "錯誤：代入驗證 A[1, 2]ᵀ ＝ [13, 5]ᵀ ≠ [11, 4]ᵀ，分量順序顛倒。",
            B: "錯誤：誤將密文再左乘一次加密矩陣 A（算出 A² v⃗）而非反矩陣 A⁻¹。",
            C: "正確：3(2) ＋ 5(1) ＝ 11 且 1(2) ＋ 2(1) ＝ 4。",
            D: "錯誤：求反矩陣時副對角線變號錯誤導致首分量出現負號。"
          }
        }
      },
      {
        id: "m2-2-u2-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "線性變換・行列式面積伸縮比 [超綱延伸]",
        stem: "[超綱延伸] 平面上一個面積為 5 平方單位的圖形，經過二階矩陣 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>M</mi><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mn>2</mn></mtd><mtd><mo>−</mo><mn>1</mn></mtd></mtr><mtr><mtd><mn>3</mn></mtd><mtd><mn>4</mn></mtd></mtr></mtable><mo>]</mo></mrow></math> 線性變換後，所得新圖形的面積為多少平方單位？",
        options: [
          { label: "A", text: "25" },
          { label: "B", text: "11" },
          { label: "C", text: "30" },
          { label: "D", text: "55" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：二維線性變換矩陣 M 的面積伸縮倍率等於其行列式的絕對值 |det(M)|。",
            "步驟 2：計算行列式 det(M) ＝ (2)(4) − (−1)(3) ＝ 8 − (−3) ＝ 11。",
            "步驟 3：變換後新面積 ＝ 原面積 × |det(M)| ＝ 5 × 11 ＝ 55 平方單位。"
          ],
          conceptBasis: "[超綱延伸] 線性變換面積公式：Area′ ＝ |det(M)| · Area，行列式正負號代表是否翻轉定向，絕對值即面積倍率。",
          optionAnalysis: {
            A: "錯誤：計算行列式時將 8 − (−3) 誤算成 8 − 3 ＝ 5，得出 5 × 5 ＝ 25。",
            B: "錯誤：算出伸縮倍率 |det(M)| ＝ 11 後，忘記乘上原圖形面積 5。",
            C: "錯誤：誤將矩陣跡數（主對角和 2 ＋ 4 ＝ 6）當成面積倍率，算成 5 × 6 ＝ 30。",
            D: "正確：5 × |8 − (−3)| ＝ 5 × 11 ＝ 55。"
          }
        }
      }
    ],
    "m2-2-u3": [
      {
        id: "m2-2-u3-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "數B專屬・圓錐截痕判別",
        stem: "設一個直圓錐面的半頂角（母線與中心軸的夾角）為 30°。若以一個「不過頂點」的平面截此雙圓錐面，且該平面與中心軸的夾角為 45°，則截面邊界所形成的圖形為何？",
        options: [
          { label: "A", text: "橢圓" },
          { label: "B", text: "拋物線" },
          { label: "C", text: "雙曲線" },
          { label: "D", text: "圓" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：比較平面與中心軸夾角 β ＝ 45° 與圓錐半頂角 α ＝ 30° 的大小關係。",
            "步驟 2：因 α ＜ β ＜ 90°（30° ＜ 45° ＜ 90°），平面僅斜切單側圓錐面且形成封閉曲線。",
            "步驟 3：因此截痕必為「橢圓」。"
          ],
          conceptBasis: "圓錐截痕判別準則（不過頂點）：β ＝ 90° 為圓、α ＜ β ＜ 90° 為橢圓、β ＝ α 為拋物線、0° ≤ β ＜ α 為雙曲線。",
          optionAnalysis: {
            A: "正確：30° ＜ 45° ＜ 90°，截面封閉且非水平，故為橢圓。",
            B: "錯誤：須滿足平面平行母線（β ＝ α ＝ 30°）才為拋物線。",
            C: "錯誤：須滿足 β ＜ α（0° ≤ β ＜ 30°）同時截過上下兩錐面才為雙曲線。",
            D: "錯誤：須滿足平面垂直於中心軸（β ＝ 90°）才為正圓。"
          }
        }
      },
      {
        id: "m2-2-u3-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "數B專屬・地球經線大圓弧長",
        stem: "將地球視為半徑 R ＝ 6400 公里的球體。一架極地研究專機沿著東經 120° 經線，從北緯 25° 的機場正北飛往北緯 70° 的觀測站，請問此大圓航線的飛行弧長為多少公里？（答案以 π 表示）",
        options: [
          { label: "A", text: "800π 公里" },
          { label: "B", text: "1600π 公里" },
          { label: "C", text: "3200π 公里" },
          { label: "D", text: "2400π 公里" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：同一條經線屬於地球大圓，圓半徑即為地球半徑 R ＝ 6400 公里。",
            "步驟 2：兩地同在北半球，球心夾角等於緯度差：70° − 25° ＝ 45° ＝ π/4 弧度。",
            "步驟 3：飛行弧長 s ＝ Rθ ＝ 6400 × (π/4) ＝ 1600π 公里。"
          ],
          conceptBasis: "球面經線弧長：經線皆為半徑 R 的大圓，沿同經線移動之球面距離為 R × (緯度差弧度)。",
          optionAnalysis: {
            A: "錯誤：將 45° 誤換算為 π/8 弧度，少算了一半。",
            B: "正確：6400 × (π/4) ＝ 1600π 公里。",
            C: "錯誤：算成 90°（π/2）對應的四分之一地球大圓周長。",
            D: "錯誤：將緯度差誤算成 67.5° 或比例計算錯誤。"
          }
        }
      },
      {
        id: "m2-2-u3-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "數B專屬・緯線小圓半徑與弧長",
        stem: "將地球視為半徑 R 的球體。位於北緯 60° 緯線上的 A 城（東經 30°）與 B 城（東經 150°），若飛機全程沿著「北緯 60° 緯線」由 A 城飛往 B 城，則飛行距離為多少？",
        options: [
          { label: "A", text: "2πR/3" },
          { label: "B", text: "√3 πR/3" },
          { label: "C", text: "πR/3" },
          { label: "D", text: "πR/6" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：北緯 60° 緯線為小圓，其半徑 r ＝ R cos 60° ＝ R/2。",
            "步驟 2：兩城經度差為 150° − 30° ＝ 120° ＝ 2π/3 弧度。",
            "步驟 3：沿緯線飛行的弧長為 r × Δλ ＝ (R/2) × (2π/3) ＝ πR/3。"
          ],
          conceptBasis: "緯線圓半徑公式 r ＝ R cos φ（φ 為緯度）：計算沿緯線飛行距離時，必須使用緯線小圓半徑而非地球半徑 R。",
          optionAnalysis: {
            A: "錯誤：忘記將地球半徑乘上 cos 60° ＝ 1/2，誤用大圓半徑 R 算成 R × (2π/3)。",
            B: "錯誤：將緯線半徑公式誤記為 R sin 60° ＝ (√3/2)R。",
            C: "正確：r ＝ R/2，弧長 ＝ (R/2)(2π/3) ＝ πR/3。",
            D: "錯誤：將經度差 120° 誤算為 60°（π/3），多除了一次 2。"
          }
        }
      },
      {
        id: "m2-2-u3-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "數B專屬・單點透視與消失點",
        stem: "在單點透視建築繪圖中，畫布上的水平地平線為 y ＝ 10，消失點位於 V(0, 10)。若地面上兩條平行鐵軌在畫布底邊 y ＝ 0 的起點分別為 A(−6, 0) 與 B(6, 0)，則在畫布高度 y ＝ 5 處，這兩條鐵軌在畫布上的水平間距為何？",
        options: [
          { label: "A", text: "12" },
          { label: "B", text: "3" },
          { label: "C", text: "4" },
          { label: "D", text: "6" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：在單點透視中，所有與視線平行的地面直線在畫布上皆收斂於消失點 V(0, 10)，形成以 V 為頂點的三角形 △VAB。",
            "步驟 2：底邊 AB 位於 y ＝ 0，長度為 6 − (−6) ＝ 12，高為 10 − 0 ＝ 10。",
            "步驟 3：在 y ＝ 5 處，距消失點 V 的垂直距離為 10 − 5 ＝ 5（為總高的一半），由相似三角形比例知水平間距為 12 × (5/10) ＝ 6。"
          ],
          conceptBasis: "單點透視相似三角形原理：平行線收斂於消失點，畫布上任意高度之寬度與其距地平線的高度差成正比。",
          optionAnalysis: {
            A: "錯誤：忽略透視「近大遠小」的收斂特性，誤以為寬度維持 12。",
            B: "錯誤：誤將相似比取平方 (1/2)² ＝ 1/4，算出 12/4 ＝ 3。",
            C: "錯誤：比例計算錯誤，誤以三分之一估算。",
            D: "正確：高為一半，由相似形得水平間距為 12 × (1/2) ＝ 6。"
          }
        }
      },
      {
        id: "m2-2-u3-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "數B專屬・黃金比例代數恆等式",
        stem: "黃金矩形的長寬比為黃金比例 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mi>φ</mi><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><msqrt><mn>5</mn></msqrt></mrow><mn>2</mn></mfrac></math>，其滿足基本方程 φ² ＝ φ ＋ 1。請問 <math xmlns=\"http://www.w3.org/1998/Math/MathML\"><msup><mi>φ</mi><mn>2</mn></msup><mo>−</mo><mfrac><mn>1</mn><mi>φ</mi></mfrac></math> 的精確值為何？",
        options: [
          { label: "A", text: "2" },
          { label: "B", text: "1" },
          { label: "C", text: "√5" },
          { label: "D", text: "0" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：由黃金比例定義式 φ² ＝ φ ＋ 1，兩邊同除以 φ（φ ＞ 0）得 φ ＝ 1 ＋ 1/φ，移項得 1/φ ＝ φ − 1。",
            "步驟 2：將 φ² ＝ φ ＋ 1 與 1/φ ＝ φ − 1 代入所求式。",
            "步驟 3：φ² − 1/φ ＝ (φ ＋ 1) − (φ − 1) ＝ 2。"
          ],
          conceptBasis: "黃金比例降次與倒數性質：φ² ＝ φ ＋ 1 且 1/φ ＝ φ − 1，無須硬展開根號即可秒算高次與倒數組合。",
          optionAnalysis: {
            A: "正確：(φ ＋ 1) − (φ − 1) ＝ 2。",
            B: "錯誤：誤將 1/φ 當作 φ，算成 φ² − φ ＝ 1。",
            C: "錯誤：將兩式誤相加或符號寫錯，算出 φ ＋ 1/φ ＝ √5。",
            D: "錯誤：誤以為 1/φ ＝ φ ＋ 1 而導致兩項相消為 0。"
          }
        }
      },
      {
        id: "m2-2-u3-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "球面幾何・極地大圓航線比較 [超綱延伸]",
        stem: "[超綱延伸] 將地球視為半徑 R 的球體，已知 P 城位於北緯 60°、東經 0°，Q 城位於北緯 60°、東經 180°（位於同緯線的正對面）。請問 P、Q 兩城沿地球表面「飛越北極點的大圓航線」最短距離為何？",
        options: [
          { label: "A", text: "πR/2" },
          { label: "B", text: "πR/3" },
          { label: "C", text: "πR" },
          { label: "D", text: "2πR/3" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：東經 0° 與東經 180° 恰好組成一個完整的地球大圓（過南北兩極點）。",
            "步驟 2：北緯 60° 距離北極點（北緯 90°）的緯度差為 90° − 60° ＝ 30°，故 P 經北極至 Q 的總球心角為 30° ＋ 30° ＝ 60° ＝ π/3 弧度。",
            "步驟 3：大圓弧長 ＝ R × (π/3) ＝ πR/3（明顯短於沿北緯 60° 緯線半圓飛行的 (R/2)π ＝ πR/2）。"
          ],
          conceptBasis: "[超綱延伸] 球面最短路徑為大圓劣弧（測地線）：高緯度跨半球航線飛越極區可大幅縮短航程。",
          optionAnalysis: {
            A: "錯誤：算出的是沿北緯 60° 緯線小圓飛行半圈的距離 (R cos 60°)π ＝ πR/2，並非最短大圓航線。",
            B: "正確：經北極點之球心角為 60°（π/3），最短距離為 πR/3。",
            C: "錯誤：誤以為 P、Q 為地球對蹠點（應為北緯 60° 與南緯 60° 才互為對蹠點），錯算半大圓周長 πR。",
            D: "錯誤：直接把緯度 60° 乘以 2 當成球心角 120°（2π/3），忘記須先以 90° 減去緯度。"
          }
        }
      }
    ]
  };

  window.MATH_EXTRA_G2 = {
    gradeId: "m2",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
