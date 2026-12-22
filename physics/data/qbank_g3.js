(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function fmtNum(n) {
    var rounded = Math.round(n * 100) / 100;
    if (rounded === 0) rounded = 0;
    if (rounded < 0) return "−" + String(Math.abs(rounded));
    return String(rounded);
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
      var d = distractors[i] || { text: String(i + 1), reason: "錯誤：公式套用或單位換算有誤。" };
      var txt = String(d.text);
      var rsn = String(d.reason);
      if (used[txt]) {
        var bump = 1;
        var m = txt.match(/^([−-]?\d+(?:\.\d+)?)(.*)$/);
        if (m) {
          var base = parseFloat(m[1].replace("−", "-"));
          var suffix = m[2] || "";
          while (used[fmtNum(base + bump) + suffix]) bump++;
          txt = fmtNum(base + bump) + suffix;
          rsn = rsn + "（且數值偏移 " + bump + " 單位）";
        } else {
          while (used[txt + "（誤算 " + bump + "）"]) bump++;
          txt = txt + "（誤算 " + bump + "）";
        }
      }
      used[txt] = true;
      cleanD.push({ text: txt, reason: rsn });
    }

    var rot = ((rotateIdx % 4) + 4) % 4;
    var slots = new Array(4);
    slots[rot] = { text: cText, reason: correctReason };
    var dPtr = 0;
    for (var s = 0; s < 4; s++) {
      if (s === rot) continue;
      slots[s] = cleanD[dPtr++];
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
       p3-1-u1 Ch1 波動傳播、駐波與都卜勒效應 (3 組)
       ======================================================================== */
    {
      templateId: "p3-1-u1-g1",
      unitId: "p3-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "弦波波速計算（張力與線密度）",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u1-g1";
        var cases = [
          { F: 36, muG: 10, ans: 60 },
          { F: 64, muG: 10, ans: 80 },
          { F: 100, muG: 10, ans: 100 },
          { F: 144, muG: 10, ans: 120 },
          { F: 32, muG: 20, ans: 40 },
          { F: 72, muG: 20, ans: 60 },
          { F: 128, muG: 20, ans: 80 },
          { F: 200, muG: 20, ans: 100 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var muKg = item.muG / 1000;
        var stem =
          "一條均勻細弦的線密度為 " +
          item.muG +
          " g/m（即 " +
          fmtNum(muKg) +
          " kg/m），當弦承受 " +
          item.F +
          " N 的拉張力時，弦上橫波的傳播波速為多少 m/s？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・弦波波速",
          tid,
          stem,
          item.ans + " m/s",
          "正確：v = √(F / μ) = √(" + item.F + " / " + fmtNum(muKg) + ") = " + item.ans + " m/s。",
          [
            {
              text: fmtNum(item.ans / 2) + " m/s",
              reason: "錯誤：計算結果誤除以 2，未正確開平方根。"
            },
            {
              text: fmtNum(item.ans * 2) + " m/s",
              reason: "錯誤：計算結果誤乘以 2。"
            },
            {
              text: fmtNum(item.F / item.muG) + " m/s",
              reason: "錯誤：未將線密度換算為 kg/m，且漏開根號。"
            }
          ],
          [
            "步驟 1：將線密度換算為 SI 單位：μ = " + item.muG + " g/m = " + fmtNum(muKg) + " kg/m。",
            "步驟 2：代入弦波波速公式 v = √(F / μ) = √(" + item.F + " / " + fmtNum(muKg) + ") = " + item.ans + " m/s。"
          ],
          "均勻細弦橫波波速公式 v = √(F / μ)。",
          v + s
        );
      }
    },
    {
      templateId: "p3-1-u1-g2",
      unitId: "p3-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "開管與閉管空氣柱駐波簡正頻率",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u1-g2";
        var isClosed = (v + s) % 2 === 1;
        var lengths = [0.25, 0.4, 0.5, 0.85, 1.0, 1.7];
        var L = lengths[(v + s * 2) % lengths.length];
        var vsound = 340;
        var f1 = isClosed ? vsound / (4 * L) : vsound / (2 * L);
        var mult = isClosed ? 3 : 2;
        var fOvertone = f1 * mult;
        var pipeName = isClosed ? "閉管（一端封閉、一端開口）" : "開管（兩端開口）";
        var stem =
          "在聲速為 340 m/s 的空氣中，有一長度為 " +
          L +
          " m 的" +
          pipeName +
          "。忽略管口修正，請問此空氣柱的「第一泛音」共振頻率為多少 Hz？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・空氣柱駐波",
          tid,
          stem,
          fmtNum(fOvertone) + " Hz",
          "正確：" +
            (isClosed ? "閉管基音 f₁ = v/(4L) = " : "開管基音 f₁ = v/(2L) = ") +
            fmtNum(f1) +
            " Hz，第一泛音為 " +
            mult +
            " 倍基音 = " +
            fmtNum(fOvertone) +
            " Hz。",
          [
            {
              text: fmtNum(f1) + " Hz",
              reason: "錯誤：此數值為基音頻率，題目所求為第一泛音。"
            },
            {
              text: fmtNum(isClosed ? f1 * 2 : f1 * 3) + " Hz",
              reason: "錯誤：混淆了開管（2 倍）與閉管（3 倍）的第一泛音倍數。"
            },
            {
              text: fmtNum(isClosed ? (vsound / (2 * L)) * 2 : (vsound / (4 * L)) * 3) + " Hz",
              reason: "錯誤：將開管與閉管的基音公式整個互換套用。"
            }
          ],
          [
            "步驟 1：計算基音頻率：" +
              (isClosed ? "閉管 f₁ = v / (4L)" : "開管 f₁ = v / (2L)") +
              " = " +
              fmtNum(f1) +
              " Hz。",
            "步驟 2：" +
              (isClosed ? "閉管僅存奇數諧音，第一泛音 f₃ = 3f₁" : "開管具所有整數諧音，第一泛音 f₂ = 2f₁") +
              " = " +
              fmtNum(fOvertone) +
              " Hz。"
          ],
          "開管 f_n = n(v/2L) (n=1,2,3...)；閉管 f_n = n(v/4L) (n=1,3,5...)。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p3-1-u1-g3",
      unitId: "p3-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "聲波都卜勒效應視頻率計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u1-g3";
        var cases = [
          { f: 640, vs: 20, approach: true, ans: 680 },
          { f: 720, vs: 20, approach: false, ans: 680 },
          { f: 600, vs: 40, approach: true, ans: 680 },
          { f: 760, vs: 40, approach: false, ans: 680 },
          { f: 310, vs: 30, approach: true, ans: 340 },
          { f: 370, vs: 30, approach: false, ans: 340 },
          { f: 660, vs: 10, approach: true, ans: 680 },
          { f: 700, vs: 10, approach: false, ans: 680 }
        ];
        var item = cases[(v + s * 5) % cases.length];
        var dirText = item.approach ? "直線接近" : "直線遠離";
        var denom = item.approach ? 340 - item.vs : 340 + item.vs;
        var wrongSign = Math.round((item.f * 340) / (item.approach ? 340 + item.vs : 340 - item.vs));
        var wrongObs = Math.round((item.f * (item.approach ? 340 + item.vs : 340 - item.vs)) / 340);
        var stem =
          "靜止空氣中聲速為 340 m/s。一輛警車發出頻率 " +
          item.f +
          " Hz 的鳴笛聲，以 " +
          item.vs +
          " m/s 的等速率" +
          dirText +
          "靜止的路人。請問路人聽到的視頻率為多少 Hz？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・都卜勒效應",
          tid,
          stem,
          item.ans + " Hz",
          "正確：f' = " + item.f + " × 340 / " + denom + " = " + item.ans + " Hz。",
          [
            {
              text: wrongSign + " Hz",
              reason: "錯誤：分母加減符號搞反，接近與遠離方向判錯。"
            },
            {
              text: wrongObs + " Hz",
              reason: "錯誤：誤將聲源運動速率代在分子（當作觀察者運動）。"
            },
            {
              text: item.f + " Hz",
              reason: "錯誤：忽略聲源與觀察者間的相對運動所引起的都卜勒頻移。"
            }
          ],
          [
            "步驟 1：觀察者靜止（v_o = 0），聲源" + dirText + "時分母取 " + (item.approach ? "v − v_s" : "v + v_s") + " = " + denom + " m/s。",
            "步驟 2：f' = f × (340 / " + denom + ") = " + item.f + " × (340 / " + denom + ") = " + item.ans + " Hz。"
          ],
          "聲波都卜勒效應公式 f' = f · (v ± v_o) / (v ∓ v_s)。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p3-1-u2 Ch2 幾何光學：反射、折射與透鏡成像 (3 組)
       ======================================================================== */
    {
      templateId: "p3-1-u2-g1",
      unitId: "p3-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "司乃耳定律與全反射臨界角",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u2-g1";
        var cases = [
          { n1: 2.0, n2: 1.0, sinVal: "0.50", deg: "30°" },
          { n1: 1.6, n2: 0.8, sinVal: "0.50", deg: "30°" },
          { n1: 1.5, n2: 1.2, sinVal: "0.80", deg: "53°" },
          { n1: 2.0, n2: 1.2, sinVal: "0.60", deg: "37°" },
          { n1: 1.8, n2: 1.44, sinVal: "0.80", deg: "53°" },
          { n1: 2.5, n2: 1.5, sinVal: "0.60", deg: "37°" }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var allDegs = ["30°", "37°", "45°", "53°", "60°"];
        var wrongs = [];
        for (var i = 0; i < allDegs.length && wrongs.length < 3; i++) {
          if (allDegs[i] !== item.deg) {
            wrongs.push({
              text: allDegs[i],
              reason: "錯誤：此角度之正弦值不等於 n₂ / n₁ = " + item.sinVal + "。"
            });
          }
        }
        var stem =
          "光線由折射率 n₁ = " +
          item.n1 +
          " 的光密介質射向折射率 n₂ = " +
          item.n2 +
          " 的光疏介質交界面。請問發生全反射的臨界角 θ_c 約為多少？（已知 sin 30° = 0.50，sin 37° ≈ 0.60，sin 45° ≈ 0.71，sin 53° ≈ 0.80）";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・全反射臨界角",
          tid,
          stem,
          item.deg,
          "正確：sin θ_c = n₂ / n₁ = " + item.n2 + " / " + item.n1 + " = " + item.sinVal + " ⇒ θ_c ≈ " + item.deg + "。",
          wrongs,
          [
            "步驟 1：全反射臨界角滿足 sin θ_c = n_疏 / n_密 = " + item.n2 + " / " + item.n1 + " = " + item.sinVal + "。",
            "步驟 2：對照三角函數值，得臨界角 θ_c ≈ " + item.deg + "。"
          ],
          "全反射臨界角公式 sin θ_c = n₂ / n₁（n₁ > n₂）。",
          v + s
        );
      }
    },
    {
      templateId: "p3-1-u2-g2",
      unitId: "p3-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "薄凸透鏡成像像距與放大率",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u2-g2";
        var cases = [
          { f: 10, p: 15, q: 30, m: 2 },
          { f: 10, p: 30, q: 15, m: 0.5 },
          { f: 12, p: 18, q: 36, m: 2 },
          { f: 12, p: 36, q: 18, m: 0.5 },
          { f: 15, p: 20, q: 60, m: 3 },
          { f: 15, p: 60, q: 20, m: 0.33 },
          { f: 20, p: 30, q: 60, m: 2 },
          { f: 20, p: 60, q: 30, m: 0.5 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "將一發光物體置於焦距 f = " +
          item.f +
          " cm 的薄凸透鏡前方 p = " +
          item.p +
          " cm 處。則在透鏡另一側屏幕所成清晰實像的像距 q 為多少 cm？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・薄透鏡成像",
          tid,
          stem,
          item.q + " cm",
          "正確：1/q = 1/" + item.f + " − 1/" + item.p + " ⇒ q = " + item.q + " cm（倒立實像）。",
          [
            {
              text: fmtNum((item.f * item.p) / (item.f + item.p)) + " cm",
              reason: "錯誤：誤將 1/f 與 1/p 相加而非相減（把凸透鏡算成凹透鏡或符號錯誤）。"
            },
            {
              text: item.p + " cm",
              reason: "錯誤：僅在 p = 2f 時像距才會等於物距。"
            },
            {
              text: item.f * 2 + " cm",
              reason: "錯誤：誤以為所有實像皆成於 2f 處。"
            }
          ],
          [
            "步驟 1：代入薄透鏡公式 1/p + 1/q = 1/f，得 1/q = 1/" + item.f + " − 1/" + item.p + "。",
            "步驟 2：通分計算 q = (p · f) / (p − f) = (" + item.p + " × " + item.f + ") / (" + (item.p - item.f) + ") = " + item.q + " cm。"
          ],
          "薄透鏡高斯公式 1/p + 1/q = 1/f。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p3-1-u2-g3",
      unitId: "p3-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "近軸視深與實深換算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u2-g3";
        var cases = [
          { mat: "水（n = 4/3）", nNum: 4, nDen: 3, d: 1.6, ans: 1.2 },
          { mat: "水（n = 4/3）", nNum: 4, nDen: 3, d: 2.0, ans: 1.5 },
          { mat: "水（n = 4/3）", nNum: 4, nDen: 3, d: 2.8, ans: 2.1 },
          { mat: "水（n = 4/3）", nNum: 4, nDen: 3, d: 3.2, ans: 2.4 },
          { mat: "玻璃（n = 1.5）", nNum: 3, nDen: 2, d: 1.8, ans: 1.2 },
          { mat: "玻璃（n = 1.5）", nNum: 3, nDen: 2, d: 2.4, ans: 1.6 },
          { mat: "玻璃（n = 1.5）", nNum: 3, nDen: 2, d: 3.0, ans: 2.0 },
          { mat: "玻璃（n = 1.5）", nNum: 3, nDen: 2, d: 3.6, ans: 2.4 }
        ];
        var item = cases[(v + s * 5) % cases.length];
        var wrongMul = fmtNum((item.d * item.nNum) / item.nDen);
        var stem =
          "一硬幣置於厚度（實深）為 " +
          item.d +
          " m 的" +
          item.mat +
          "底部。若人由空氣（n = 1）中沿法線附近垂直俯視此硬幣，測得的視深約為多少 m？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・近軸視深",
          tid,
          stem,
          fmtNum(item.ans) + " m",
          "正確：d' = d × (n_空 / n_物) = " + item.d + " × (" + item.nDen + "/" + item.nNum + ") = " + fmtNum(item.ans) + " m。",
          [
            {
              text: wrongMul + " m",
              reason: "錯誤：折射率比值分子分母顛倒，由空氣看水底應變淺而非變深。"
            },
            {
              text: fmtNum(item.d) + " m",
              reason: "錯誤：忽略光線出射水面偏離法線造成的視深變淺效應。"
            },
            {
              text: fmtNum(item.ans / 2) + " m",
              reason: "錯誤：比例計算結果多除以 2。"
            }
          ],
          [
            "步驟 1：近軸視深公式 d' = d × (n_觀 / n_物)。",
            "步驟 2：代入 n_觀 = 1、n_物 = " + item.nNum + "/" + item.nDen + "，得 d' = " + item.d + " × (" + item.nDen + "/" + item.nNum + ") = " + fmtNum(item.ans) + " m。"
          ],
          "近軸視深公式 d' / d = n_觀 / n_物。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p3-1-u3 Ch3 物理光學：干涉、繞射與偏振 (3 組)
       ======================================================================== */
    {
      templateId: "p3-1-u3-g1",
      unitId: "p3-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "楊氏雙狹縫干涉亮紋間距",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u3-g1";
        var cases = [
          { lam: 500, d: 0.25, L: 1.5, ans: 3.0 },
          { lam: 600, d: 0.2, L: 1.2, ans: 3.6 },
          { lam: 500, d: 0.2, L: 2.0, ans: 5.0 },
          { lam: 600, d: 0.3, L: 2.0, ans: 4.0 },
          { lam: 450, d: 0.15, L: 1.5, ans: 4.5 },
          { lam: 550, d: 0.25, L: 2.0, ans: 4.4 },
          { lam: 640, d: 0.4, L: 1.5, ans: 2.4 },
          { lam: 480, d: 0.3, L: 2.5, ans: 4.0 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "在楊氏雙狹縫干涉實驗中，單色光波長 λ = " +
          item.lam +
          " nm，雙狹縫間距 d = " +
          item.d +
          " mm，屏幕與雙狹縫距離 L = " +
          item.L +
          " m。則屏幕上相鄰兩亮紋的中心間距 Δy 為多少 mm？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・雙狹縫亮紋間距",
          tid,
          stem,
          fmtNum(item.ans) + " mm",
          "正確：Δy = λL / d = (" + item.lam + "×10⁻⁹ × " + item.L + ") / (" + item.d + "×10⁻³) = " + fmtNum(item.ans) + " mm。",
          [
            {
              text: fmtNum(item.ans * 2) + " mm",
              reason: "錯誤：誤套用單狹縫中央亮帶係數 2λL / d。"
            },
            {
              text: fmtNum(item.ans / 2) + " mm",
              reason: "錯誤：此為亮紋至相鄰暗紋之距離（半個條紋間距）。"
            },
            {
              text: fmtNum(item.ans / 10) + " mm",
              reason: "錯誤：nm（10⁻⁹）與 mm（10⁻³）單位換算差了一位數。"
            }
          ],
          [
            "步驟 1：統一單位為公尺：λ = " + item.lam + " × 10⁻⁹ m，d = " + item.d + " × 10⁻³ m。",
            "步驟 2：Δy = λL / d = " + fmtNum(item.ans) + " × 10⁻³ m = " + fmtNum(item.ans) + " mm。"
          ],
          "楊氏雙狹縫干涉條紋間距 Δy = λL / d。",
          v + s
        );
      }
    },
    {
      templateId: "p3-1-u3-g2",
      unitId: "p3-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "單狹縫繞射中央亮帶寬度",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u3-g2";
        var cases = [
          { lam: 500, b: 0.25, L: 1.5, ans: 6.0 },
          { lam: 600, b: 0.3, L: 2.0, ans: 8.0 },
          { lam: 450, b: 0.15, L: 1.0, ans: 6.0 },
          { lam: 600, b: 0.2, L: 1.5, ans: 9.0 },
          { lam: 500, b: 0.2, L: 2.0, ans: 10.0 },
          { lam: 400, b: 0.16, L: 1.2, ans: 6.0 },
          { lam: 540, b: 0.18, L: 1.5, ans: 9.0 },
          { lam: 650, b: 0.25, L: 1.5, ans: 7.8 }
        ];
        var item = cases[(v + s * 5) % cases.length];
        var stem =
          "以波長 λ = " +
          item.lam +
          " nm 的單色雷射垂直照射寬度 b = " +
          item.b +
          " mm 的單狹縫，在距狹縫 L = " +
          item.L +
          " m 處的屏幕上形成繞射條紋。則屏幕上「中央亮帶」的總寬度為多少 mm？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・單狹縫繞射",
          tid,
          stem,
          fmtNum(item.ans) + " mm",
          "正確：單狹縫中央亮帶寬度 Δy_中央 = 2λL / b = " + fmtNum(item.ans) + " mm。",
          [
            {
              text: fmtNum(item.ans / 2) + " mm",
              reason: "錯誤：漏乘係數 2，算成側亮帶寬度（或中央亮帶半寬）λL / b。"
            },
            {
              text: fmtNum(item.ans * 2) + " mm",
              reason: "錯誤：係數重複乘以 2。"
            },
            {
              text: fmtNum(item.ans / 4) + " mm",
              reason: "錯誤：比例計算錯誤，僅為正確值的 1/4。"
            }
          ],
          [
            "步驟 1：單狹縫第一暗紋位置 y₁ = ±λL / b，故中央亮帶總寬度為 2λL / b。",
            "步驟 2：代入 λ = " + item.lam + "×10⁻⁹ m、L = " + item.L + " m、b = " + item.b + "×10⁻³ m，得 " + fmtNum(item.ans) + " mm。"
          ],
          "單狹縫繞射中央亮帶寬度 Δy_中央 = 2λL / b。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p3-1-u3-g3",
      unitId: "p3-1-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 抗反射鍍膜最小厚度",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-1-u3-g3";
        var cases = [
          { lam: 500, n: 1.25, ans: 100 },
          { lam: 520, n: 1.3, ans: 100 },
          { lam: 560, n: 1.4, ans: 100 },
          { lam: 600, n: 1.25, ans: 120 },
          { lam: 624, n: 1.3, ans: 120 },
          { lam: 552, n: 1.38, ans: 100 },
          { lam: 672, n: 1.4, ans: 120 },
          { lam: 480, n: 1.2, ans: 100 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "[超綱延伸] 在折射率為 1.52 的光學玻璃鏡頭表面，鍍上一層折射率 n = " +
          item.n +
          " 的抗反射薄膜，欲使空氣中波長 λ₀ = " +
          item.lam +
          " nm 的單色光在垂直入射時反射光完全相消。此抗反射膜所需的最小厚度為多少 nm？";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          true,
          "參數題庫・薄膜干涉鍍膜",
          tid,
          stem,
          item.ans + " nm",
          "正確：兩界面皆有半波損失，最小相消厚度 t = λ₀ / (4n) = " + item.lam + " / (4 × " + item.n + ") = " + item.ans + " nm。",
          [
            {
              text: item.ans * 2 + " nm",
              reason: "錯誤：算成 λ₀ / (2n)，此為反射光建設性干涉（增反膜）條件。"
            },
            {
              text: fmtNum(item.lam / 4) + " nm",
              reason: "錯誤：忘記除以鍍膜折射率 n = " + item.n + "。"
            },
            {
              text: fmtNum(item.lam / 2) + " nm",
              reason: "錯誤：既忘記除以鍍膜折射率又漏乘來回程因子 2。"
            }
          ],
          [
            "步驟 1：因 n_空(1.0) < n_膜(" + item.n + ") < n_玻(1.52)，上下表面反射皆反相（抵消）。",
            "步驟 2：反射相消最小厚度條件為 2nt = λ₀/2 ⇒ t = λ₀ / (4n) = " + item.lam + " / (4 × " + item.n + ") = " + item.ans + " nm。"
          ],
          "折射率遞增薄膜之抗反射最小厚度 t_min = λ₀ / (4n)。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p3-2-u1 Ch4 靜電場、電位與電容電路 (3 組)
       ======================================================================== */
    {
      templateId: "p3-2-u1-g1",
      unitId: "p3-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "點電荷電場強度與電位計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u1-g1";
        var cases = [
          { qMu: 2, r: 3, E: 2000, V: 6000 },
          { qMu: 4, r: 3, E: 4000, V: 12000 },
          { qMu: 4, r: 2, E: 9000, V: 18000 },
          { qMu: 8, r: 2, E: 18000, V: 36000 },
          { qMu: 9, r: 3, E: 9000, V: 27000 },
          { qMu: 5, r: 3, E: 5000, V: 15000 },
          { qMu: 16, r: 4, E: 9000, V: 36000 },
          { qMu: 8, r: 4, E: 4500, V: 18000 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "真空中有一靜止點電荷 Q = +" +
          item.qMu +
          " μC（1 μC = 10⁻⁶ C），已知庫侖常數 k = 9 × 10⁹ N·m²/C²。請問在距離該點電荷 r = " +
          item.r +
          " m 處的電場強度量值 E 為多少 N/C？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・點電荷電場",
          tid,
          stem,
          item.E + " N/C",
          "正確：E = kQ / r² = (9×10⁹ × " + item.qMu + "×10⁻⁶) / " + item.r + "² = " + item.E + " N/C。",
          [
            {
              text: item.V + " N/C",
              reason: "錯誤：漏將距離 r 平方，算成電位數值 kQ / r。"
            },
            {
              text: fmtNum(item.E / 10) + " N/C",
              reason: "錯誤：10⁹ 與 10⁻⁶ 相乘指數誤算為 10²。"
            },
            {
              text: item.E * 2 + " N/C",
              reason: "錯誤：乘除運算多乘了 2 倍。"
            }
          ],
          [
            "步驟 1：代入點電荷電場公式 E = k|Q| / r²。",
            "步驟 2：E = (9 × 10⁹ × " + item.qMu + " × 10⁻⁶) / " + (item.r * item.r) + " = " + item.E + " N/C。"
          ],
          "點電荷電場強度量值 E = k|Q| / r²。",
          v + s
        );
      }
    },
    {
      templateId: "p3-2-u1-g2",
      unitId: "p3-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "平行板電容器靜電能計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u1-g2";
        var cases = [
          { C: 4, V: 10, U: 200 },
          { C: 6, V: 10, U: 300 },
          { C: 10, V: 12, U: 720 },
          { C: 8, V: 15, U: 900 },
          { C: 5, V: 20, U: 1000 },
          { C: 12, V: 10, U: 600 },
          { C: 4, V: 20, U: 800 },
          { C: 20, V: 10, U: 1000 }
        ];
        var item = cases[(v + s * 5) % cases.length];
        var stem =
          "一個電容值為 C = " +
          item.C +
          " μF 的平行板電容器，接上電壓 V = " +
          item.V +
          " V 的直流電源完全充飽電。請問此時電容器內部儲存的靜電能為多少 μJ？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・電容器儲能",
          tid,
          stem,
          item.U + " μJ",
          "正確：U = ½ C V² = ½ × " + item.C + " × " + item.V + "² = " + item.U + " μJ。",
          [
            {
              text: item.U * 2 + " μJ",
              reason: "錯誤：漏乘 1/2 係數，算成電池作功 QV = CV²（另一半轉為電路熱能）。"
            },
            {
              text: item.C * item.V + " μJ",
              reason: "錯誤：誤算成帶電量 Q = CV，忘記將電壓平方與乘以 1/2。"
            },
            {
              text: fmtNum(item.U / 2) + " μJ",
              reason: "錯誤：計算結果多除以 2。"
            }
          ],
          [
            "步驟 1：電容器儲存的靜電能公式為 U = ½ C V²。",
            "步驟 2：代入 C = " + item.C + " μF、V = " + item.V + " V，得 U = 0.5 × " + item.C + " × " + (item.V * item.V) + " = " + item.U + " μJ。"
          ],
          "電容器靜電能 U = ½ CV² = ½ QV = Q² / (2C)。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p3-2-u1-g3",
      unitId: "p3-2-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] RC 電路時間常數計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u1-g3";
        var cases = [
          { Rk: 20, Cmu: 50, tau: 1.0 },
          { Rk: 40, Cmu: 50, tau: 2.0 },
          { Rk: 50, Cmu: 60, tau: 3.0 },
          { Rk: 25, Cmu: 40, tau: 1.0 },
          { Rk: 80, Cmu: 50, tau: 4.0 },
          { Rk: 100, Cmu: 25, tau: 2.5 },
          { Rk: 30, Cmu: 50, tau: 1.5 },
          { Rk: 60, Cmu: 100, tau: 6.0 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "[超綱延伸] 將一個電阻 R = " +
          item.Rk +
          " kΩ 與一個電容器 C = " +
          item.Cmu +
          " μF 串聯組成 RC 充放電電路。請問此電路的時間常數 τ（充電達最大電量 63.2% 所需時間）為多少秒？";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          true,
          "參數題庫・RC 時間常數",
          tid,
          stem,
          fmtNum(item.tau) + " s",
          "正確：τ = RC = (" + item.Rk + "×10³) × (" + item.Cmu + "×10⁻⁶) = " + fmtNum(item.tau) + " s。",
          [
            {
              text: fmtNum(item.tau * 10) + " s",
              reason: "錯誤：kΩ（10³）與 μF（10⁻⁶）相乘指數應為 10⁻³，誤放大 10 倍。"
            },
            {
              text: fmtNum(item.tau / 10) + " s",
              reason: "錯誤：單位指數換算縮小了 10 倍。"
            },
            {
              text: fmtNum(item.Rk / item.Cmu) + " s",
              reason: "錯誤：誤將 R 與 C 相除而非相乘。"
            }
          ],
          [
            "步驟 1：RC 電路時間常數公式為 τ = R × C。",
            "步驟 2：τ = (" + item.Rk + " × 10³ Ω) × (" + item.Cmu + " × 10⁻⁶ F) = " + fmtNum(item.tau) + " s。"
          ],
          "RC 電路時間常數 τ = RC（1 Ω · 1 F = 1 s）。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p3-2-u2 Ch5 磁場、勞侖茲力與電磁感應 (3 組)
       ======================================================================== */
    {
      templateId: "p3-2-u2-g1",
      unitId: "p3-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "帶電粒子磁場迴旋半徑計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u2-g1";
        var cases = [
          { mExp: 2, vVal: 4, qVal: 2, B: 0.2, R: 0.2 },
          { mExp: 4, vVal: 3, qVal: 2, B: 0.3, R: 0.2 },
          { mExp: 3, vVal: 6, qVal: 3, B: 0.2, R: 0.3 },
          { mExp: 5, vVal: 4, qVal: 2, B: 0.25, R: 0.4 },
          { mExp: 6, vVal: 5, qVal: 3, B: 0.2, R: 0.5 },
          { mExp: 4, vVal: 6, qVal: 4, B: 0.15, R: 0.4 },
          { mExp: 2, vVal: 9, qVal: 3, B: 0.1, R: 0.6 },
          { mExp: 8, vVal: 3, qVal: 4, B: 0.2, R: 0.3 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "一質量 m = " +
          item.mExp +
          " × 10⁻²⁶ kg、帶電量 q = " +
          item.qVal +
          " × 10⁻¹⁹ C 的正離子，以 v = " +
          item.vVal +
          " × 10⁵ m/s 的速率垂直射入 B = " +
          item.B +
          " T 的均勻磁場中。請問此離子的圓周迴旋半徑 R 為多少 m？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・磁場迴旋半徑",
          tid,
          stem,
          fmtNum(item.R) + " m",
          "正確：R = mv / (qB) = (" + item.mExp + "×10⁻²⁶ × " + item.vVal + "×10⁵) / (" + item.qVal + "×10⁻¹⁹ × " + item.B + ") = " + fmtNum(item.R) + " m。",
          [
            {
              text: fmtNum(item.R * 2) + " m",
              reason: "錯誤：算成圓軌道直徑 2R 而非半徑 R。"
            },
            {
              text: fmtNum(item.R / 2) + " m",
              reason: "錯誤：計算結果誤除以 2。"
            },
            {
              text: fmtNum(item.R * 10) + " m",
              reason: "錯誤：科學記號指數（10⁻²¹ / 10⁻¹⁹ = 10⁻²）誤算為 10⁻¹。"
            }
          ],
          [
            "步驟 1：由向心力等於勞侖茲磁力 mv² / R = qvB，推得 R = mv / (qB)。",
            "步驟 2：分子 mv = " + (item.mExp * item.vVal) + " × 10⁻²¹；分母 qB = " + fmtNum(item.qVal * item.B) + " × 10⁻¹⁹，相除得 R = " + fmtNum(item.R) + " m。"
          ],
          "帶電粒子垂直射入均勻磁場迴旋半徑 R = mv / (qB)。",
          v + s
        );
      }
    },
    {
      templateId: "p3-2-u2-g2",
      unitId: "p3-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "滑軌金屬棒動生電動勢與感應電流",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u2-g2";
        var cases = [
          { B: 0.5, L: 0.4, spd: 10, R: 2, eps: 2.0, I: 1.0 },
          { B: 0.8, L: 0.5, spd: 5, R: 2, eps: 2.0, I: 1.0 },
          { B: 0.6, L: 0.5, spd: 10, R: 1.5, eps: 3.0, I: 2.0 },
          { B: 0.4, L: 0.5, spd: 15, R: 1.0, eps: 3.0, I: 3.0 },
          { B: 1.0, L: 0.4, spd: 10, R: 2.0, eps: 4.0, I: 2.0 },
          { B: 0.5, L: 0.6, spd: 10, R: 1.5, eps: 3.0, I: 2.0 },
          { B: 0.8, L: 0.5, spd: 15, R: 3.0, eps: 6.0, I: 2.0 },
          { B: 1.2, L: 0.5, spd: 5, R: 1.5, eps: 3.0, I: 2.0 }
        ];
        var item = cases[(v + s * 5) % cases.length];
        var stem =
          "寬度 ℓ = " +
          item.L +
          " m 的水平光滑 U 形導軌左側串接 R = " +
          item.R +
          " Ω 的電阻，整個區域有垂直平面的均勻磁場 B = " +
          item.B +
          " T。當一無電阻金屬棒以 v = " +
          item.spd +
          " m/s 沿導軌等速滑動時，迴路中的感應電流為多少 A？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・動生電動勢",
          tid,
          stem,
          fmtNum(item.I) + " A",
          "正確：ε = Bℓv = " + fmtNum(item.eps) + " V，感應電流 I = ε / R = " + fmtNum(item.I) + " A。",
          [
            {
              text: fmtNum(item.eps) + " A",
              reason: "錯誤：此為動生電動勢數值（V），忘記除以電阻 R。"
            },
            {
              text: fmtNum(item.eps * item.R) + " A",
              reason: "錯誤：歐姆定律套反，誤將電動勢乘以電阻。"
            },
            {
              text: fmtNum(item.I * 2) + " A",
              reason: "錯誤：計算結果多乘了 2 倍。"
            }
          ],
          [
            "步驟 1：計算動生電動勢 ε = Bℓv = " + item.B + " × " + item.L + " × " + item.spd + " = " + fmtNum(item.eps) + " V。",
            "步驟 2：由歐姆定律得感應電流 I = ε / R = " + fmtNum(item.eps) + " / " + item.R + " = " + fmtNum(item.I) + " A。"
          ],
          "動生電動勢 ε = Bℓv，感應電流 I = Bℓv / R。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p3-2-u2-g3",
      unitId: "p3-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "理想變壓器電壓、匝數與電流換算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u2-g3";
        var cases = [
          { N1: 1000, N2: 200, V1: 110, I2: 5.0, V2: 22, I1: 1.0 },
          { N1: 800, N2: 200, V1: 120, I2: 4.0, V2: 30, I1: 1.0 },
          { N1: 500, N2: 100, V1: 100, I2: 10.0, V2: 20, I1: 2.0 },
          { N1: 600, N2: 150, V1: 240, I2: 8.0, V2: 60, I1: 2.0 },
          { N1: 1200, N2: 300, V1: 200, I2: 6.0, V2: 50, I1: 1.5 },
          { N1: 2000, N2: 200, V1: 220, I2: 5.0, V2: 22, I1: 0.5 },
          { N1: 1000, N2: 250, V1: 120, I2: 6.0, V2: 30, I1: 1.5 },
          { N1: 900, N2: 300, V1: 150, I2: 9.0, V2: 50, I1: 3.0 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "一理想降壓變壓器的初級線圈為 " +
          item.N1 +
          " 匝、次級線圈為 " +
          item.N2 +
          " 匝。若初級線圈接上 " +
          item.V1 +
          " V 交流電源，且次級負載電流為 " +
          fmtNum(item.I2) +
          " A，則初級線圈的輸入電流 I₁ 為多少 A？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・理想變壓器",
          tid,
          stem,
          fmtNum(item.I1) + " A",
          "正確：I₁ / I₂ = N₂ / N₁ ⇒ I₁ = " + fmtNum(item.I2) + " × (" + item.N2 + "/" + item.N1 + ") = " + fmtNum(item.I1) + " A。",
          [
            {
              text: fmtNum((item.I2 * item.N1) / item.N2) + " A",
              reason: "錯誤：誤以為電流比與匝數比成正比（實際上電流與匝數成反比）。"
            },
            {
              text: fmtNum(item.I2) + " A",
              reason: "錯誤：忽略變壓器功率守恆 P₁ = P₂，初、次級電流不相等。"
            },
            {
              text: fmtNum(item.I1 * 2) + " A",
              reason: "錯誤：匝數比例計算結果多乘了 2 倍。"
            }
          ],
          [
            "步驟 1：理想變壓器無能量損耗，V₁ I₁ = V₂ I₂，且 V₁ / V₂ = N₁ / N₂。",
            "步驟 2：故 I₁ = I₂ × (N₂ / N₁) = " + fmtNum(item.I2) + " × (" + item.N2 + " / " + item.N1 + ") = " + fmtNum(item.I1) + " A。"
          ],
          "理想變壓器公式 V₁ / V₂ = N₁ / N₂ = I₂ / I₁。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p3-2-u3 Ch6 近代物理進階、原子核與狹義相對論 (3 組)
       ======================================================================== */
    {
      templateId: "p3-2-u3-g1",
      unitId: "p3-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "德布羅意物質波波長計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u3-g1";
        var cases = [
          { pVal: 3.3, lam: 2.0 },
          { pVal: 6.6, lam: 1.0 },
          { pVal: 2.2, lam: 3.0 },
          { pVal: 1.65, lam: 4.0 },
          { pVal: 1.32, lam: 5.0 },
          { pVal: 1.1, lam: 6.0 },
          { pVal: 4.4, lam: 1.5 },
          { pVal: 2.64, lam: 2.5 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "已知普朗克常數 h = 6.6 × 10⁻³⁴ J·s。若一微觀粒子的動量量值為 p = " +
          item.pVal +
          " × 10⁻²⁴ kg·m/s，請問此粒子的德布羅意物質波波長 λ 為多少 Å？（1 Å = 10⁻¹⁰ m）";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・德布羅意物質波",
          tid,
          stem,
          fmtNum(item.lam) + " Å",
          "正確：λ = h / p = (6.6×10⁻³⁴) / (" + item.pVal + "×10⁻²⁴) = " + fmtNum(item.lam) + " × 10⁻¹⁰ m = " + fmtNum(item.lam) + " Å。",
          [
            {
              text: fmtNum(item.lam * 10) + " Å",
              reason: "錯誤：10⁻³⁴ / 10⁻²⁴ = 10⁻¹⁰ m（即 1 Å），小數點誤放大 10 倍。"
            },
            {
              text: fmtNum(item.lam / 2) + " Å",
              reason: "錯誤：除法運算結果誤除以 2。"
            },
            {
              text: fmtNum(item.pVal / 6.6) + " Å",
              reason: "錯誤：公式顛倒，誤算成 p / h。"
            }
          ],
          [
            "步驟 1：套用德布羅意物質波公式 λ = h / p。",
            "步驟 2：λ = (6.6 × 10⁻³⁴) / (" + item.pVal + " × 10⁻²⁴) = " + fmtNum(item.lam) + " × 10⁻¹⁰ m = " + fmtNum(item.lam) + " Å。"
          ],
          "德布羅意物質波波長 λ = h / p。",
          v + s
        );
      }
    },
    {
      templateId: "p3-2-u3-g2",
      unitId: "p3-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "放射性半衰期剩餘質量計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u3-g2";
        var cases = [
          { m0: 80, T: 6, t: 18, n: 3, rem: 10 },
          { m0: 128, T: 5, t: 20, n: 4, rem: 8 },
          { m0: 96, T: 10, t: 30, n: 3, rem: 12 },
          { m0: 64, T: 4, t: 16, n: 4, rem: 4 },
          { m0: 160, T: 8, t: 24, n: 3, rem: 20 },
          { m0: 200, T: 12, t: 24, n: 2, rem: 50 },
          { m0: 144, T: 7, t: 21, n: 3, rem: 18 },
          { m0: 256, T: 3, t: 15, n: 5, rem: 8 }
        ];
        var item = cases[(v + s * 5) % cases.length];
        var stem =
          "某放射性同位素的半衰期為 " +
          item.T +
          " 小時。現有 " +
          item.m0 +
          " g 的此純同位素樣本，請問經過 " +
          item.t +
          " 小時後，樣本中「尚未衰變」的該同位素質量剩餘多少 g？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・放射性半衰期",
          tid,
          stem,
          item.rem + " g",
          "正確：經過 n = " + item.t + "/" + item.T + " = " + item.n + " 個半衰期，剩餘 " + item.m0 + " × (1/2)^" + item.n + " = " + item.rem + " g。",
          [
            {
              text: item.m0 - item.rem + " g",
              reason: "錯誤：此為「已經衰變」掉的質量，題目所求為尚未衰變的剩餘量。"
            },
            {
              text: item.rem * 2 + " g",
              reason: "錯誤：半衰期次數少算了 1 次。"
            },
            {
              text: fmtNum(item.m0 / (item.n * 2)) + " g",
              reason: "錯誤：誤以線性比例除以 2n，而非指數 (1/2)^n。"
            }
          ],
          [
            "步驟 1：計算經過的半衰期數目 n = t / T₁/₂ = " + item.t + " / " + item.T + " = " + item.n + "。",
            "步驟 2：剩餘質量 m = m₀ (1/2)^n = " + item.m0 + " × (1/2)^" + item.n + " = " + item.rem + " g。"
          ],
          "放射性衰變定律 m(t) = m₀ (1/2)^(t / T₁/₂)。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p3-2-u3-g3",
      unitId: "p3-2-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 狹義相對論時間膨脹計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p3-2-u3-g3";
        var cases = [
          { vc: "0.6c", gamma: 1.25, gStr: "5/4", t0: 4.0, t: 5.0 },
          { vc: "0.6c", gamma: 1.25, gStr: "5/4", t0: 8.0, t: 10.0 },
          { vc: "0.6c", gamma: 1.25, gStr: "5/4", t0: 12.0, t: 15.0 },
          { vc: "0.8c", gamma: 5 / 3, gStr: "5/3", t0: 3.0, t: 5.0 },
          { vc: "0.8c", gamma: 5 / 3, gStr: "5/3", t0: 6.0, t: 10.0 },
          { vc: "0.8c", gamma: 5 / 3, gStr: "5/3", t0: 9.0, t: 15.0 },
          { vc: "0.8c", gamma: 5 / 3, gStr: "5/3", t0: 12.0, t: 20.0 },
          { vc: "0.6c", gamma: 1.25, gStr: "5/4", t0: 16.0, t: 20.0 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "[超綱延伸] 一不穩定高能粒子在自身靜止座標系中的平均壽命（原時）為 " +
          fmtNum(item.t0) +
          " μs。當它以 " +
          item.vc +
          " 的等速率相對於實驗室高速飛行時（勞侖茲因子 γ = " +
          item.gStr +
          "），實驗室觀測員測得此粒子的平均壽命變為多少 μs？";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          true,
          "參數題庫・狹義相對論時間膨脹",
          tid,
          stem,
          fmtNum(item.t) + " μs",
          "正確：Δt = γ Δt₀ = (" + item.gStr + ") × " + fmtNum(item.t0) + " = " + fmtNum(item.t) + " μs。",
          [
            {
              text: fmtNum(item.t0 / item.gamma) + " μs",
              reason: "錯誤：誤將原時除以 γ，運動中的時鐘在實驗室看來走得較慢（壽命變長）。"
            },
            {
              text: fmtNum(item.t0) + " μs",
              reason: "錯誤：忽略高速運動的相對論時間膨脹效應。"
            },
            {
              text: fmtNum(item.t * 2) + " μs",
              reason: "錯誤：計算結果多乘了 2 倍。"
            }
          ],
          [
            "步驟 1：粒子自身靜止系測得之壽命為原時 Δt₀ = " + fmtNum(item.t0) + " μs。",
            "步驟 2：實驗室測得膨脹時間 Δt = γ Δt₀ = (" + item.gStr + ") × " + fmtNum(item.t0) + " = " + fmtNum(item.t) + " μs。"
          ],
          "狹義相對論時間膨脹公式 Δt = γ Δt₀。",
          v + s + 2
        );
      }
    }
  ];

  var staticByUnit = {
    /* ========================================================================
       p3-1-u1 素養與實驗分析 (6 題：A, B, C, D, A, B)
       ======================================================================== */
    "p3-1-u1": [
      {
        id: "phys-p3-1-u1-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養・氣鳴管共振實驗",
        stem: "實驗室進行「共鳴空氣柱測聲速」實驗：將頻率 680 Hz 的音叉置於盛水玻璃管口上方振動，緩慢降低水面高度。當水面距管口 12.0 cm 時聽到第一次最大共鳴聲，繼續降至 37.0 cm 時聽到第二次最大共鳴聲。由這兩次數據推算當時室溫下的聲速最接近多少 m/s？",
        options: [
          { label: "A", text: "340 m/s" },
          { label: "B", text: "326 m/s" },
          { label: "C", text: "170 m/s" },
          { label: "D", text: "503 m/s" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "利用兩次相鄰共振管長差 ΔL = L₂ − L₁ = 37.0 − 12.0 = 25.0 cm = 0.25 m，可自動消除管口修正誤差。",
            "相鄰兩共振點間距恰為半波長：λ/2 = 0.25 m ⇒ λ = 0.50 m。",
            "聲速 v = fλ = 680 × 0.50 = 340 m/s。"
          ],
          conceptBasis: "共鳴空氣柱相鄰共振長度差 ΔL = λ / 2（可消除管口修正）。",
          optionAnalysis: {
            A: "正確：λ = 2(37.0 − 12.0) cm = 0.50 m，v = 680 × 0.50 = 340 m/s。",
            B: "錯誤：直接以第一次共鳴 12.0 cm × 4 算波長（48 cm），未扣除管口修正量 0.5 cm。",
            C: "錯誤：誤將 25.0 cm 直接當成完整波長 λ。",
            D: "錯誤：誤將兩次管長相加計算。"
          }
        }
      },
      {
        id: "phys-p3-1-u1-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・弦線駐波實驗",
        stem: "在梅爾德（Melde）弦波實驗中，固定振動器頻率 f 與弦長 L，透過改變懸掛砝碼總質量 M 調整張力。當懸掛 4 個相同砝碼時，弦上形成 3 個波腹的清晰駐波。若欲在同一弦長上改形成「2 個波腹」的穩定駐波，懸掛砝碼總數應調整為幾個？",
        options: [
          { label: "A", text: "6 個" },
          { label: "B", text: "9 個" },
          { label: "C", text: "16 個" },
          { label: "D", text: "2 個" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "固定 f 與 L 時，n 個波腹滿足 f = (n / 2L) √(Mg / μ)，故 n √M = 定值（即 M ∝ 1 / n²）。",
            "當波腹數由 n₁ = 3 降為 n₂ = 2 時，M₂ / M₁ = (3 / 2)² = 9 / 4。",
            "原 M₁ = 4 個砝碼，故 M₂ = 4 × (9 / 4) = 9 個砝碼。"
          ],
          conceptBasis: "固定頻率與弦長時，駐波波腹數 n 與張力平方根成反比（n²F = 定值）。",
          optionAnalysis: {
            A: "錯誤：誤以為砝碼數與波腹數一次方成反比（4 × 3/2 = 6）。",
            B: "正確：M₂ = 4 × (3/2)² = 9 個砝碼。",
            C: "錯誤：比例計算平方後重複加倍。",
            D: "錯誤：減小張力會使波長變短、波腹數增加而非減少。"
          }
        }
      },
      {
        id: "phys-p3-1-u1-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・醫用超音波都卜勒",
        stem: "醫院的都卜勒彩色超音波利用高頻聲波量測動脈血流速度。當探頭靜止貼於皮膚表面，發射頻率 f₀ 的超音波射向「朝探頭方向流動」的紅血球並接收反射回波時，關於反射回波頻率 f_r 的判斷何者正確？",
        options: [
          { label: "A", text: "f_r = f₀，因探頭靜止未移動" },
          { label: "B", text: "f_r < f₀，因紅血球移動消耗了聲波能量" },
          { label: "C", text: "f_r > f₀，且流速越快，頻率偏移量 Δf = f_r − f₀ 越大" },
          { label: "D", text: "f_r > f₀，但頻率偏移量與紅血球流速無關" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "紅血球朝探頭接近：先以運動觀察者接收較高頻率，再以運動聲源反射出更高頻率。",
            "近似關係 Δf ≈ 2 f₀ (v_血 / v_聲) > 0，故回波頻率高於原頻率且與血流速度成正比。"
          ],
          conceptBasis: "運動反射面產生雙重都卜勒效應，接近時頻率升高且 Δf ∝ v_血。",
          optionAnalysis: {
            A: "錯誤：只要聲源與反射目標有相對運動就會產生都卜勒頻移。",
            B: "錯誤：能量衰減影響振幅（強度），不改變頻率；接近時頻率升高。",
            C: "正確：紅血球朝探頭靠近使回波頻率升高，且頻移量正比於血流速率。",
            D: "錯誤：醫用都卜勒正是依靠 Δf 與流速的正比關係反推血流速。"
          }
        }
      },
      {
        id: "phys-p3-1-u1-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・樂器音色與泛音",
        stem: "長笛（近似開管）與豎笛（近似閉管）吹奏出相同基音頻率（262 Hz，中央 C）時，人耳仍能輕易分辨兩者的音色差異。從駐波物理觀點分析，最主要的原因為何？",
        options: [
          { label: "A", text: "兩者聲波在空氣中的傳播速率不同" },
          { label: "B", text: "長笛僅有奇數諧音，豎笛則具備所有整數諧音" },
          { label: "C", text: "兩者所發出的基音波長完全不同" },
          { label: "D", text: "長笛包含所有整數倍諧音，豎笛則主要僅含奇數倍諧音，導致合成波形不同" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "相同環境空氣中聲速相同，且相同基音頻率對應相同基音波長。",
            "開管（長笛）可激發 1, 2, 3, 4... 所有整數倍諧音；閉管（豎笛）因一端封閉僅激發 1, 3, 5... 奇數倍諧音，使兩者泛音結構與波形截然不同，呈現不同音色。"
          ],
          conceptBasis: "樂器音色由泛音（諧音）組成與相對強度決定；開管全諧音、閉管僅奇諧音。",
          optionAnalysis: {
            A: "錯誤：同溫空氣中聲速相同。",
            B: "錯誤：開管與閉管的諧音特性描述顛倒。",
            C: "錯誤：基音頻率同為 262 Hz 且同聲速，故基音波長相同。",
            D: "正確：開管全諧音與閉管奇數諧音的泛音結構差異決定音色。"
          }
        }
      },
      {
        id: "phys-p3-1-u1-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 二維水波干涉",
        stem: "[超綱延伸] 水波槽中兩同相點波源 S₁、S₂ 相距 11 cm，同步振動產生波長 λ = 4.0 cm 的圓形水波。在 S₁ 與 S₂ 的連線上（不含兩波源本身），一共會出現幾條干涉「節線」與連線相交？",
        options: [
          { label: "A", text: "6 條" },
          { label: "B", text: "5 條" },
          { label: "C", text: "4 條" },
          { label: "D", text: "3 條" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "同相點波源節線滿足波程差 |r₁ − r₂| = (n − 1/2) λ < d（d = 11 cm，λ = 4.0 cm）。",
            "代入不等式：(n − 0.5) × 4.0 < 11 ⇒ n − 0.5 < 2.75 ⇒ n < 3.25，正整數解為 n = 1, 2, 3（單側 3 條）。",
            "因兩側對稱（r₁ > r₂ 與 r₂ > r₁），故連線上共有 3 × 2 = 6 條干涉節線。"
          ],
          conceptBasis: "同相雙波源節線條件 |r₁ − r₂| = (n − 1/2)λ < d。",
          optionAnalysis: {
            A: "正確：單側滿足 (n − 0.5) × 4.0 < 11 者為 n = 1, 2, 3（對應 Δr = 2, 6, 10 cm），左右對稱合計 6 條。",
            B: "錯誤：雙波源同相時節線必左右對稱成偶數條。",
            C: "錯誤：遺漏了 n = 3（Δr = 10 cm < 11 cm）這對節線。",
            D: "錯誤：僅算了單側 3 條，忘記左右對稱乘以 2。"
          }
        }
      },
      {
        id: "phys-p3-1-u1-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 天文光譜紅移",
        stem: "[超綱延伸] 天文學家觀測某遙遠星系的氫原子光譜，發現原本在實驗室中波長為 656 nm 的 Hα 譜線，在該星系光譜中偏移至 689 nm（波長變長約 5%）。依據相對論光波都卜勒效應，此現象顯示該星系相對於地球的運動狀態為何？",
        options: [
          { label: "A", text: "正以約 0.05c 的速率朝地球接近" },
          { label: "B", text: "正以約 0.05c 的速率遠離地球（紅移現象）" },
          { label: "C", text: "相對於地球靜止，但星系溫度極低" },
          { label: "D", text: "正以 0.95c 的超高速率橫向掠過地球" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "譜線由 656 nm 移向較長波長 689 nm，屬於「紅移（Redshift）」，代表波源正遠離觀察者。",
            "在低速近似（v ≪ c）下，紅移量 z = Δλ / λ₀ ≈ v / c = (689 − 656) / 656 ≈ 33 / 656 ≈ 0.05，故退行速率約 0.05c。"
          ],
          conceptBasis: "光波紅移 Δλ / λ₀ ≈ v / c（v ≪ c），代表星系遠離（宇宙膨脹證據）。",
          optionAnalysis: {
            A: "錯誤：朝地球接近會使波長縮短（藍移），非紅移。",
            B: "正確：波長拉長 5% 為紅移，代表星系約以 0.05c 遠離地球。",
            C: "錯誤：氫原子譜線波長由能階差決定，不受星系溫度改變。",
            D: "錯誤：比例解讀錯誤，5% 偏移對應約 0.05c 而非 0.95c。"
          }
        }
      }
    ],

    /* ========================================================================
       p3-1-u2 素養與實驗分析 (6 題：C, D, A, B, C, D)
       ======================================================================== */
    "p3-1-u2": [
      {
        id: "phys-p3-1-u2-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養・凸透鏡遮擋實驗",
        stem: "實驗課中將發光箭頭置於凸透鏡前 2f 處，後方屏幕呈現清晰倒立實像。若同學拿一張不透明黑紙，將凸透鏡的「上半部」完全遮住，其餘位置不變，則屏幕上的成像會出現何種變化？",
        options: [
          { label: "A", text: "箭頭的上半部消失，僅剩下半部" },
          { label: "B", text: "箭頭的下半部消失，僅剩上半部" },
          { label: "C", text: "依然呈現完整的倒立箭頭像，但整體亮度明顯變暗" },
          { label: "D", text: "像的尺寸縮小為原來的一半" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "物體上每一點皆向整個透鏡表面發出無數條光線，所有通過透鏡的光線都會匯聚到對應的像點。",
            "遮住透鏡上半部後，物體各點發出的光線仍可通過透鏡「下半部」完成完整成像，僅進光通量減半使像變暗。"
          ],
          conceptBasis: "透鏡成像由全孔徑光線共同匯聚，局部遮擋僅降低亮度不破壞像的完整性。",
          optionAnalysis: {
            A: "錯誤：誤以為透鏡上半部只負責成像的上半部。",
            B: "錯誤：倒立實像不會因遮住半邊透鏡而缺角。",
            C: "正確：成像依然完整且位置大小不變，但亮度減為原來一半。",
            D: "錯誤：透鏡焦距與物距均未改變，放大率不變。"
          }
        }
      },
      {
        id: "phys-p3-1-u2-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・雨後彩虹與色散",
        stem: "自然界中陽光照射水滴形成主虹（內紫、外紅）時，陽光在水滴內部經歷了「一次折射進入、一次內反射、一次折射出射」。造成紅光與紫光分離形成色散的根本物理原因為何？",
        options: [
          { label: "A", text: "紅光與紫光在真空中的傳播速率不同" },
          { label: "B", text: "水滴僅對紅光發生全反射，對紫光不反射" },
          { label: "C", text: "水對紅光的折射率大於對紫光的折射率" },
          { label: "D", text: "水對不同頻率色光的折射率不同（紫光折射率大於紅光、偏折角較大）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "所有色光在真空中光速皆為 c，但在透明介質（水、玻璃）中，頻率較高的紫光折射率大於頻率較低的紅光（n_紫 > n_紅）。",
            "因此通過水滴折射時紫光偏折角度較大，使不同色光分離成光譜。"
          ],
          conceptBasis: "正常色散現象：介質對高頻短波長色光（紫光）折射率較大。",
          optionAnalysis: {
            A: "錯誤：真空中所有電磁波速率皆為 c。",
            B: "錯誤：彩虹水滴內反射並非全反射（僅部分反射），且所有色光皆反射。",
            C: "錯誤：大小顛倒，水對紫光的折射率大於紅光。",
            D: "正確：n_紫 > n_紅 導致各色光折射偏折角不同而色散。"
          }
        }
      },
      {
        id: "phys-p3-1-u2-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・凸透鏡共軛測焦距",
        stem: "在「薄凸透鏡焦距測定」實驗中，固定蠟燭與屏幕的總距離為 D = 100 cm。在兩者之間移動凸透鏡，發現有兩個透鏡位置皆可在屏幕上成清晰實像，且兩次清晰成像的像高分別為 h₁ = 9 cm 與 h₂ = 4 cm。則蠟燭的實際高度 h_o 為多少 cm？",
        options: [
          { label: "A", text: "6 cm" },
          { label: "B", text: "6.5 cm" },
          { label: "C", text: "5 cm" },
          { label: "D", text: "13 cm" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由光路可逆性（共軛位置），兩次成像的物距與像距恰好互換（p₂ = q₁，q₂ = p₁）。",
            "兩次橫向放大率乘積 |m₁| · |m₂| = (q₁ / p₁) × (q₂ / p₂) = 1，故 (h₁ / h_o)(h₂ / h_o) = 1。",
            "解得幾何平均數 h_o = √(h₁ h₂) = √(9 × 4) = 6 cm。"
          ],
          conceptBasis: "光路可逆性共軛成像關係：h_o = √(h₁ h₂)。",
          optionAnalysis: {
            A: "正確：h_o = √(9 × 4) = 6 cm。",
            B: "錯誤：誤取算術平均 (9 + 4) / 2 = 6.5 cm。",
            C: "錯誤：誤算兩像高之差 9 − 4 = 5 cm。",
            D: "錯誤：誤將兩像高相加 9 + 4 = 13 cm。"
          }
        }
      },
      {
        id: "phys-p3-1-u2-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・汽車後視鏡與凸面鏡",
        stem: "汽車右側後視鏡與山路轉角反光鏡常採用「凸面鏡」而非平面鏡，並在鏡面印有「鏡中物體比看起來更近」的警語。其背後的幾何光學原理為何？",
        options: [
          { label: "A", text: "凸面鏡焦距為正，可將遠方車輛放大成實像" },
          { label: "B", text: "凸面鏡使反射光發散，恆成正立縮小虛像，能擴大視野範圍但也讓人誤判車距較遠" },
          { label: "C", text: "凸面鏡能消除夜間後方來車的偏振眩光" },
          { label: "D", text: "凸面鏡成像位置在鏡前，可縮短駕駛視線焦距" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "凸面鏡為發散面鏡（f < 0），對實物恆在鏡後焦點內形成「正立、縮小、虛像」。",
            "因像縮小故單位鏡面可容納更寬廣的視野（減少死角），但大腦常依物體縮小直覺誤判後方車輛距離較遠，故須加註警語。"
          ],
          conceptBasis: "凸面鏡發散特性：恆成正立縮小虛像以擴大視野。",
          optionAnalysis: {
            A: "錯誤：凸面鏡焦距為負（發散），無法成實像。",
            B: "正確：縮小虛像可擴大視野，但也容易造成距離較遠的錯覺。",
            C: "錯誤：凸面鏡無法消除偏振光，防眩光需靠楔形稜鏡或電致變色。",
            D: "錯誤：凸面鏡所成虛像位於鏡後而非鏡前。"
          }
        }
      },
      {
        id: "phys-p3-1-u2-lit5",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・魚眼看天空（史涅爾窗）",
        stem: "潛水員在平靜清澈的水面下抬頭仰望天空，發現整個地平線 180° 範圍的天空景色都被壓縮在水面上方一個圓形亮區（史涅爾窗）內，而圓圈以外的水面則如鏡子般反射水底景象。此圓形亮區的張角半角恰等於何者？",
        options: [
          { label: "A", text: "90°" },
          { label: "B", text: "60°" },
          { label: "C", text: "水對空氣的全反射臨界角（約 48.6°）" },
          { label: "D", text: "30°" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "空中 0° 至 90° 入射水面之光線，折射進入水中（n = 4/3）的最大折射角即為臨界角 sin θ_c = 1 / (4/3) = 0.75 ⇒ θ_c ≈ 48.6°。",
            "超過 48.6° 的視線方向由光路可逆性知必發生全反射，故只能看到水底倒影。"
          ],
          conceptBasis: "光路可逆性：水下史涅爾窗半頂角等於水對空氣的全反射臨界角。",
          optionAnalysis: {
            A: "錯誤：90° 為空氣側的最大入射角，進入水中會偏向法線縮至 48.6°。",
            B: "錯誤：60° 大於臨界角，在該仰角看水面會發生全反射。",
            C: "正確：sin θ_c = 3/4 ⇒ θ_c ≈ 48.6°。",
            D: "錯誤：30° 小於水的臨界角。"
          }
        }
      },
      {
        id: "phys-p3-1-u2-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 組合薄透鏡",
        stem: "[超綱延伸] 將焦距 f₁ = +20 cm 的薄凸透鏡與焦距 f₂ = −30 cm 的薄凹透鏡「緊密貼合」組成消色差複合透鏡組。依據密接薄透鏡等效焦距公式 1/f = 1/f₁ + 1/f₂，此複合透鏡組的等效焦距與性質為何？",
        options: [
          { label: "A", text: "−10 cm，發散透鏡組" },
          { label: "B", text: "+12 cm，會聚透鏡組" },
          { label: "C", text: "−60 cm，發散透鏡組" },
          { label: "D", text: "+60 cm，會聚透鏡組" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "代入密接薄透鏡等效屈光度公式：1/f = 1/f₁ + 1/f₂ = 1/20 + 1/(−30) = (3 − 2) / 60 = +1/60。",
            "解得 f = +60 cm > 0，故整體仍為會聚透鏡組。"
          ],
          conceptBasis: "密接薄透鏡組等效焦距 1/f_eq = 1/f₁ + 1/f₂。",
          optionAnalysis: {
            A: "錯誤：誤將兩焦距直接相加（20 − 30 = −10 cm）。",
            B: "錯誤：忘記凹透鏡焦距為負號，算成 1/20 + 1/30 = 1/12。",
            C: "錯誤：通分減法正負號算反。",
            D: "正確：1/20 − 1/30 = +1/60 ⇒ f = +60 cm（會聚）。"
          }
        }
      }
    ],

    /* ========================================================================
       p3-1-u3 素養與實驗分析 (6 題：A, B, C, D, A, C)
       ======================================================================== */
    "p3-1-u3": [
      {
        id: "phys-p3-1-u3-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養・偏光太陽眼鏡",
        stem: "陽光經由平靜湖面或柏油路面反射後，反射光主要成為「水平方向振動」的偏振光，造成刺眼眩光。為有效濾除路面眩光，釣魚與駕駛專用的偏光太陽眼鏡，其鏡片的偏振透光軸應設計為哪個方向？",
        options: [
          { label: "A", text: "鉛直方向（與水平反射偏振光垂直）" },
          { label: "B", text: "水平方向（與水平反射偏振光平行）" },
          { label: "C", text: "與水平夾 45° 方向" },
          { label: "D", text: "任一方向皆有相同濾除效果" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "水面或路面反射的眩光主要呈水平偏振。",
            "依馬呂斯定律 I = I₁ cos²θ，唯有將偏振鏡片透光軸設為「鉛直方向」（θ = 90°），才能讓水平眩光完全消光（cos 90° = 0）。"
          ],
          conceptBasis: "反射偏振光以水平偏振為主，須以鉛直透光軸偏振片正交濾除。",
          optionAnalysis: {
            A: "正確：鉛直透光軸與水平眩光垂直，可最大程度濾除反射眩光。",
            B: "錯誤：水平透光軸會讓水平眩光毫無阻礙地通過。",
            C: "錯誤：45° 仍會讓 50% 的水平眩光通過。",
            D: "錯誤：偏振濾光效果高度取決於透光軸角度。"
          }
        }
      },
      {
        id: "phys-p3-1-u3-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・肥皂膜干涉條紋",
        stem: "將一鐵絲環沾取肥皂水後「鉛直」立於空氣中，因重力作用使肥皂膜上薄下厚呈楔形。以單色光正面照射並觀察反射條紋，會發現最頂端即將破裂處呈現黑色（暗紋），其物理成因為何？",
        options: [
          { label: "A", text: "頂端肥皂膜吸收了所有入射單色光" },
          { label: "B", text: "頂端厚度趨近於 0，但空氣→肥皂膜有半波損失而肥皂膜→空氣無半波損失，兩反射光反相抵消" },
          { label: "C", text: "頂端厚度恰好等於半個波長" },
          { label: "D", text: "頂端發生了全反射使光無法射出" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "頂端厚度 t → 0，幾何光程差 2nt → 0。",
            "前表面（空氣→肥皂膜，疏入密）發生半波損失（相位差 π）；後表面（肥皂膜→空氣，密入疏）無半波損失。",
            "兩反射光總相位差為 π，產生完全破壞性干涉，故呈黑色暗紋。"
          ],
          conceptBasis: "空氣中肥皂膜僅上表面有半波損失，t → 0 時兩反射光反相抵消呈暗紋。",
          optionAnalysis: {
            A: "錯誤：極薄肥皂膜幾乎完全透明不吸光，變黑是干涉相消而非吸收。",
            B: "正確：單次半波損失使 t → 0 處兩反射光相位差 π 而相消。",
            C: "錯誤：即將破裂的頂端厚度遠小於光波長（約數奈米）。",
            D: "錯誤：正面垂直入射不會發生全反射。"
          }
        }
      },
      {
        id: "phys-p3-1-u3-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・雙狹縫覆蓋透明薄片",
        stem: "在楊氏雙狹縫實驗中，若將一塊極薄且均勻的透明雲母片（折射率 n > 1）緊貼覆蓋在「上方狹縫 S₁」的出口處，其餘實驗條件不變。則屏幕上的中央亮紋（光程差為零處）會如何移動？",
        options: [
          { label: "A", text: "保持在原中央位置不動" },
          { label: "B", text: "向下方（S₂ 側）平移" },
          { label: "C", text: "向上方（S₁ 側）平移，且相鄰亮紋間距 Δy 維持不變" },
          { label: "D", text: "向上方平移，且所有亮紋間距 Δy 變寬" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "光線通過厚度 t 的雲母片時光速變慢，等效光程增加了 (n − 1)t。",
            "為使兩光束到達屏幕之總光程再度相等（中央亮紋），來自 S₁ 的空氣幾何路徑必須變短，故整個干涉條紋向「上方（S₁ 側）」平移。",
            "因空氣中波長 λ、縫距 d 與屏距 L 均未改變，相鄰亮紋間距 Δy = λL / d 維持不變。"
          ],
          conceptBasis: "單側狹縫加入折射率介質會使光程增加，干涉圖樣向該側平移但 Δy 不變。",
          optionAnalysis: {
            A: "錯誤：雲母片引入額外光程差 (n − 1)t，必導致條紋平移。",
            B: "錯誤：平移方向判反，應移向光程被延遲的那一側（S₁ 上方）。",
            C: "正確：整體條紋向 S₁ 上方平移，且條紋間距 Δy 不變。",
            D: "錯誤：亮紋間距 Δy 僅取決於 λ、L、d，不受單縫薄片影響。"
          }
        }
      },
      {
        id: "phys-p3-1-u3-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・三片偏振片奇蹟",
        stem: "將兩片偏振軸相互「垂直」的理想偏振片 P₁ 與 P₃ 平行放置，此時自然光完全無法通過。若在 P₁ 與 P₃ 中間插入第三片偏振片 P₂，且 P₂ 的偏振軸與 P₁ 夾角為 45°。若入射自然光強度為 I₀，則最終通過 P₃ 的光強度為何？",
        options: [
          { label: "A", text: "0（仍完全消光）" },
          { label: "B", text: "I₀ / 2" },
          { label: "C", text: "I₀ / 4" },
          { label: "D", text: "I₀ / 8" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "自然光通過 P₁ 後強度變為 I₁ = I₀ / 2（線偏振光）。",
            "通過與 P₁ 夾角 45° 的 P₂ 後：I₂ = I₁ cos²45° = (I₀ / 2) × (1/2) = I₀ / 4，且偏振方向轉為沿 P₂。",
            "最後通過與 P₂ 夾角亦為 45° 的 P₃：I₃ = I₂ cos²45° = (I₀ / 4) × (1/2) = I₀ / 8。"
          ],
          conceptBasis: "偏振片會重新投影光波偏振方向，連續套用馬呂斯定律 I = I_前 cos²θ。",
          optionAnalysis: {
            A: "錯誤：誤以為多插一片濾光片只會更暗，忽略 P₂ 旋轉了透射光的偏振方向。",
            B: "錯誤：此為僅通過第一片 P₁ 後的強度。",
            C: "錯誤：僅算到通過 P₂ 的強度，漏乘通過 P₃ 的 cos²45°。",
            D: "正確：(I₀/2) × (1/2) × (1/2) = I₀ / 8。"
          }
        }
      },
      {
        id: "phys-p3-1-u3-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 光碟片彩虹與光柵",
        stem: "[超綱延伸] 陽光照射在 CD 或 DVD 光碟片表面會呈現絢麗的彩虹色澤，是因為光碟片表面具有微米級等距軌道，相當於「反射式繞射光柵」。已知藍光光碟（BD）的軌道間距比 DVD 更小，則以同一雷射光垂直照射時，BD 與 DVD 產生的第一級繞射角 θ 比較為何？",
        options: [
          { label: "A", text: "BD 的繞射角較大（因軌道間距 d 較小，sin θ = λ / d 較大）" },
          { label: "B", text: "DVD 的繞射角較大" },
          { label: "C", text: "兩者繞射角完全相同" },
          { label: "D", text: "光碟彩虹屬於薄膜干涉，與軌道間距無關" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "光柵第一級主極大滿足 d sin θ = λ ⇒ sin θ = λ / d。",
            "BD 儲存密度最高、軌道間距 d 最小，故同一波長下 sin θ 最大、第一級繞射角最大。"
          ],
          conceptBasis: "光柵公式 sin θ = mλ / d，間距 d 越小繞射發散角越大。",
          optionAnalysis: {
            A: "正確：d 越小則 sin θ = λ / d 越大，故 BD 繞射角大於 DVD。",
            B: "錯誤：大小關係顛倒。",
            C: "錯誤：不同規格光碟軌距不同（CD ≈ 1.6 μm、DVD ≈ 0.74 μm、BD ≈ 0.32 μm）。",
            D: "錯誤：光碟片彩虹主要源於週期性刻軌造成的繞射光柵分光。"
          }
        }
      },
      {
        id: "phys-p3-1-u3-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 半導體微影極紫外線",
        stem: "[超綱延伸] 台灣半導體先進製程（如 3 nm、2 nm 製程）必須仰賴極紫外光（EUV，波長 13.5 nm）微影機取代傳統深紫外光（DUV，波長 193 nm）。從物理光學瑞利解像極限觀點分析，縮短曝光光源波長 λ 的核心目的為何？",
        options: [
          { label: "A", text: "增加光的繞射發散角度以擴大晶片面積" },
          { label: "B", text: "消除光線在矽晶圓上的偏振現象" },
          { label: "C", text: "減小繞射極限最小可分辨距離（正比於 λ），以在晶圓上蝕刻出更細微的電晶體線寬" },
          { label: "D", text: "提高光在真空中的傳播速率以加快曝光產能" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "依據瑞利解像判據，光學系統最小可分辨線寬正比於光源波長 λ（R ∝ λ / NA）。",
            "將波長由 193 nm 大幅縮短至 13.5 nm，可有效抑制繞射模糊，蝕刻出奈米級超精細電路。"
          ],
          conceptBasis: "光學解析極限正比於波長 λ，短波長可突破繞射極限提升解析度。",
          optionAnalysis: {
            A: "錯誤：微影製程是要「抑制」繞射模糊而非增加繞射。",
            B: "錯誤：更換 EUV 的核心目的在於突破繞射解像極限。",
            C: "正確：縮短波長 λ 可等比例降低繞射極限線寬，實現先進製程微縮。",
            D: "錯誤：所有電磁波在真空中光速皆為 c。"
          }
        }
      }
    ],

    /* ========================================================================
       p3-2-u1 素養與實驗分析 (6 題：B, D, A, B, C, D)
       ======================================================================== */
    "p3-2-u1": [
      {
        id: "phys-p3-2-u1-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養・雷擊與法拉第籠",
        stem: "雷雨天行駛於高速公路時，若車輛不幸遭到閃電擊中，緊閉車窗待在金屬車廂內的乘客通常安然無恙。此一保護機制主要源於哪一項靜電學原理？",
        options: [
          { label: "A", text: "橡膠輪胎完全阻隔閃電，使閃電無法進入車身" },
          { label: "B", text: "金屬車殼形成法拉第籠（靜電屏蔽），電荷分佈於外表面，車廂內部電場近乎為零" },
          { label: "C", text: "車廂內空氣為絕緣體，使整台車電位恆為 0 V" },
          { label: "D", text: "閃電屬於交流電，無法在金屬表面流動" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "閃電電壓高達數千萬伏特，足以輕易擊穿輪胎旁潮濕空氣導入大地，輪胎絕非安全主因。",
            "真正保護乘客的是金屬車身構成的「法拉第籠（靜電屏蔽）」，電流與電荷沿金屬外殼表面流向地面，使車廂內部電場與電位差趨近於零。"
          ],
          conceptBasis: "靜電屏蔽（法拉第籠）：空腔導體內部電場為零。",
          optionAnalysis: {
            A: "錯誤：閃電已跨越數公里空氣，絕不可能被幾十公分的橡膠輪胎阻擋。",
            B: "正確：金屬車殼的法拉第籠效應使電流沿外殼導走，車內無危險電場。",
            C: "錯誤：車身遭雷擊時相對大地電位極高，只是車內各點等位而無電位差。",
            D: "錯誤：閃電為瞬間脈衝大電流，極易沿金屬外表面傳導。"
          }
        }
      },
      {
        id: "phys-p3-2-u1-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・觸控螢幕電容感測",
        stem: "智慧型手機的投射式電容觸控螢幕內部佈滿微型透明電極。當人體手指觸碰螢幕玻璃表面時，手指與電極間形成額外並聯電容，改變局部電容值而被晶片偵測定位。若戴上厚重乾燥的毛線手套則無法觸控，其原因為何？",
        options: [
          { label: "A", text: "毛線手套產生強烈靜電磁場干擾晶片" },
          { label: "B", text: "毛線手套使螢幕玻璃的折射率改變" },
          { label: "C", text: "毛線手套的介電常數過大導致電容過載" },
          { label: "D", text: "乾燥毛線為絕緣體且增加手指與電極間距 d，使耦合電容變化過小無法被偵測" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "由平行板電容公式 C = κ ε₀ A / d，手指作為導體靠近螢幕電極時，因極板距離 d 極小而產生明顯耦合電容。",
            "厚毛線手套不導電且大幅拉大導體（手指）與螢幕電極間的距離 d，導致耦合電容 C 急劇減小而低於偵測門檻。"
          ],
          conceptBasis: "電容 C = κ ε₀ A / d 與導體間距成反比。",
          optionAnalysis: {
            A: "錯誤：乾燥毛線不會產生干擾磁場。",
            B: "錯誤：電容式觸控依賴電容變化而非光學折射。",
            C: "錯誤：毛線間充滿空氣，等效介電常數不大，主要是距離過大且絕緣。",
            D: "正確：絕緣厚手套大幅增加 d，使手指與螢幕間的電容耦合微弱到無法觸發。"
          }
        }
      },
      {
        id: "phys-p3-2-u1-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・等位線描繪實驗",
        stem: "在「電場與等位線描繪」實驗中，同學於導電紙上測出數條相鄰電位差皆為 2.0 V 的等位線，並發現在 A 區域等位線間距為 1.0 cm，在 B 區域等位線間距為 4.0 cm。關於 A、B 兩區域電場強度量值之比 E_A : E_B，下列何者正確？",
        options: [
          { label: "A", text: "4 : 1（等位線越密集處電場越強）" },
          { label: "B", text: "1 : 4（等位線越稀疏處電場越強）" },
          { label: "C", text: "2 : 1" },
          { label: "D", text: "1 : 1（相鄰等位差相同故電場相同）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由電場與電位梯度關係 E ≈ |ΔV / Δs|，當相鄰等位線電位差 ΔV 固定為 2.0 V 時，電場強度與等位線間距 Δs 成反比。",
            "E_A = 2.0 V / 0.01 m = 200 V/m；E_B = 2.0 V / 0.04 m = 50 V/m，故 E_A : E_B = 4 : 1。"
          ],
          conceptBasis: "電場量值等於電位空間變化率 E = |ΔV / Δs|，等位線越密電場越強。",
          optionAnalysis: {
            A: "正確：ΔV 相同時 E ∝ 1 / Δs，故 E_A : E_B = 4.0 : 1.0 = 4 : 1。",
            B: "錯誤：正反比關係搞反。",
            C: "錯誤：誤將間距比開根號。",
            D: "錯誤：忽略電場取決於「單位距離」的電位變化，而非單純 ΔV。"
          }
        }
      },
      {
        id: "phys-p3-2-u1-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・避雷針尖端放電",
        stem: "高樓頂端常裝設尖銳的金屬避雷針並以粗銅線接地。當帶負電的雷雨雲飄過建築物上方時，避雷針尖端能提早發生尖端放電中和雲層電荷，其物理機制為何？",
        options: [
          { label: "A", text: "尖端處曲率半徑大，電位遠高於建築物其他部位" },
          { label: "B", text: "導體達靜電平衡時整個避雷針為等位體，但尖端曲率半徑小、表面電荷密度與周圍電場極強，易游離空氣" },
          { label: "C", text: "尖端處電場強度為零，能吸引閃電柔和落地" },
          { label: "D", text: "避雷針尖端可產生強大磁場偏轉閃電路徑" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "金屬避雷針接連大地，整體為等位體（各處電位相等）。",
            "導體表面曲率越尖銳（曲率半徑越小）處，感應電荷密度 σ 越集中，表面外電場 E = σ / ε₀ 極強，使周圍空氣分子游離產生溫和電暈放電。"
          ],
          conceptBasis: "靜電平衡導體等位，但曲率半徑最小處表面電荷密度與電場最大。",
          optionAnalysis: {
            A: "錯誤：尖端曲率半徑「小」，且整個導體各處電位相等。",
            B: "正確：尖端曲率半徑小導致電荷密度與局部電場極強而游離空氣。",
            C: "錯誤：尖端外部電場極強而非為零。",
            D: "錯誤：尖端放電屬於強靜電場游離現象，非磁場偏轉。"
          }
        }
      },
      {
        id: "phys-p3-2-u1-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 電容充電能量去向",
        stem: "[超綱延伸] 將一個未充電的電容器 C 串聯一個電阻 R，接上電動勢為 ε 的理想直流電池充電直至完全充飽（最終電量 Q = Cε）。在此整個充電過程中，電池輸出的總電能為 Qε = Cε²，但電容器僅儲存了 ½ Cε² 的靜電能。請問另外消失的一半能量 ½ Cε² 去了哪裡？",
        options: [
          { label: "A", text: "違反能量守恆定律，無故消失" },
          { label: "B", text: "全部留在電池內部未送出" },
          { label: "C", text: "在充電電流流經電阻 R 時轉化為焦耳熱散失（且總發熱量與電阻值 R 大小無關）" },
          { label: "D", text: "當電阻 R 越大時，轉化為焦耳熱的比例越接近 100%" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "由能量守恆：電池作功 W_電 = Qε = Cε²，其中電容儲能 U_C = ½ Cε²。",
            "積分電阻發熱總量 ∫₀^∞ i²(t) R dt = ∫₀^∞ (ε²/R) e^(−2t/RC) dt = ½ Cε²，恰好等於一半，且結果完全獨立於電阻值 R！"
          ],
          conceptBasis: "直流 RC 充電過程中，無論 R 多大，永遠恰有一半電池作功轉為電阻焦耳熱。",
          optionAnalysis: {
            A: "錯誤：物理過程嚴格遵守能量守恆。",
            B: "錯誤：電池確已將電量 Q 提升電位 ε，輸出總功 Cε²。",
            C: "正確：不論 R 大小，充電過程消耗於電阻的總熱能恆為 ½ Cε²。",
            D: "錯誤：R 越大只是充電變慢（τ = RC 變長），總焦耳熱仍固定為 ½ Cε²。"
          }
        }
      },
      {
        id: "phys-p3-2-u1-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 電擊器 AED 與 RC 放電",
        stem: "[超綱延伸] 自動體外心臟電擊去顫器（AED）利用高壓充電的大容量電容器，在數毫秒內透過人體胸腔電阻快速放電以重整心律。若將電容器電容值固定，當受救者胸腔等效電阻 R 較大時，依據 RC 放電特性，放電時間常數 τ 與初始放電電流會如何變化？",
        options: [
          { label: "A", text: "τ 變短，初始電流變大" },
          { label: "B", text: "τ 變短，初始電流變小" },
          { label: "C", text: "τ 變長，初始電流變大" },
          { label: "D", text: "τ 變長，初始電流變小" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "放電時間常數 τ = RC，當電容 C 固定、人體電阻 R 較大時，τ 變長（放電過程拖長）。",
            "放電瞬間初始電流 i₀ = V₀ / R，電阻 R 越大則初始峰值電流越小。"
          ],
          conceptBasis: "RC 放電：τ = RC 正比於 R；初始電流 i₀ = V₀ / R 反比於 R。",
          optionAnalysis: {
            A: "錯誤：兩者變化方向皆判斷相反。",
            B: "錯誤：電阻變大會阻礙電荷洩放，使時間常數 τ 變長而非變短。",
            C: "錯誤：電阻變大會使初始電流 V₀/R 變小而非變大。",
            D: "正確：R 增大 ⇒ τ = RC 變長且 i₀ = V₀/R 變小。"
          }
        }
      }
    ],

    /* ========================================================================
       p3-2-u2 素養與實驗分析 (6 題：A, C, D, A, B, D)
       ======================================================================== */
    "p3-2-u2": [
      {
        id: "phys-p3-2-u2-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養・渦電流電磁煞車",
        stem: "高鐵列車與遊樂園自由落體設施常配備「非接觸式渦電流煞車」：當金屬煞車片高速通過強磁鐵間隙時，會受到強大的減速阻力。關於渦電流煞車的物理特性，下列敘述何者正確？",
        options: [
          { label: "A", text: "車速越快時渦電流與制動力越大，但當列車完全靜止時制動力降為零（須搭配機械煞車鎖定）" },
          { label: "B", text: "即使列車完全靜止於斜坡上，渦電流煞車仍可提供強大靜摩擦力防止滑動" },
          { label: "C", text: "渦電流煞車是利用磁鐵直接吸引金屬片摩擦減速" },
          { label: "D", text: "將金屬片改為塑膠絕緣片可大幅提升渦電流煞車效能" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "金屬片切割磁場產生感應電動勢 ε ∝ v，渦電流與磁煞車力 F_B ∝ v，故高速時制動力強且無磨損。",
            "當速度 v → 0 時磁通量不再變化，渦電流與制動力歸零，故最後停穩鎖定仍需機械煞車。"
          ],
          conceptBasis: "渦電流源自法拉第感應與冷次定律，制動力正比於相對速率 v。",
          optionAnalysis: {
            A: "正確：高速制動強、低速減弱、靜止時無力，故須配合機械煞車停穩。",
            B: "錯誤：靜止時無磁通量變化，無感應渦電流。",
            C: "錯誤：渦電流煞車是非接觸式電磁感應，可使用非鐵磁性良導體（如鋁、銅）。",
            D: "錯誤：絕緣體無法產生感應電流。"
          }
        }
      },
      {
        id: "phys-p3-2-u2-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・電磁爐加熱原理",
        stem: "家用電磁爐通電後，爐面本身並不發熱，卻能迅速將置於其上的鐵鍋底部加熱煮沸清水。若改放一只導熱極佳的陶瓷鍋，電磁爐卻完全無法加熱。其核心物理原因為何？",
        options: [
          { label: "A", text: "電磁爐發出紅外線輻射，陶瓷鍋會將其完全反射" },
          { label: "B", text: "電磁爐線圈通以恆定直流電，僅吸引鐵鍋產生靜摩擦熱" },
          { label: "C", text: "電磁爐內部線圈通以高頻交流電產生時變磁場，在導電鍋底感應出渦電流發熱，陶瓷為絕緣體無法產生渦電流" },
          { label: "D", text: "陶瓷鍋的比熱無限大，溫度無法上升" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "電磁爐線圈通入高頻交流電，建立快速交變磁場，穿過金屬鍋底引發強烈渦電流（I²R 焦耳熱）。",
            "陶瓷不導電，無法形成感應電流迴路，故完全無法加熱。"
          ],
          conceptBasis: "高頻交變磁場在導體中感應渦電流產生焦耳熱。",
          optionAnalysis: {
            A: "錯誤：電磁爐非紅外線輻射加熱（黑晶爐才是紅外線加熱）。",
            B: "錯誤：恆定直流電無法產生時變磁通量，必須使用高頻交流電。",
            C: "正確：時變磁場在導電鍋底感應渦電流生熱，絕緣陶瓷無法感應電流。",
            D: "錯誤：陶瓷比熱有限，不熱是因為沒有能量輸入。"
          }
        }
      },
      {
        id: "phys-p3-2-u2-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・質譜儀分離同位素",
        stem: "質譜儀先以相同電位差 V 加速帶單一正電荷（+e）的碳-12（¹²C）與碳-14（¹⁴C）離子，再使其垂直射入同一均勻磁場 B 中偏轉半圈後打在偵測底片上。請問兩種離子打在底片上的位置，何者距離入射狹縫較遠？",
        options: [
          { label: "A", text: "兩者打在同一位置" },
          { label: "B", text: "碳-12 較遠，因其加速後速率較快" },
          { label: "C", text: "無法判斷，須視磁場方向而定" },
          { label: "D", text: "碳-14 較遠，因其質量較大且打點距離 2R ∝ √m" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "經相同電壓 V 加速後，兩離子獲得相同動能 K = eV。",
            "代入磁場迴旋半徑公式 R = √(2mK) / (qB) = √(2meV) / (eB) ∝ √m。",
            "碳-14 質量大於碳-12，故迴旋半徑與落點直徑 2R 較大，打在較遠處。"
          ],
          conceptBasis: "同電壓加速同電量離子進入均勻磁場，迴旋半徑 R ∝ √m。",
          optionAnalysis: {
            A: "錯誤：同位素質量不同，質譜儀正是利用落點差異分離同位素。",
            B: "錯誤：碳-12 速率雖較快，但質量小得更多，綜合動量 √(2mK) 仍小於碳-14。",
            C: "錯誤：磁場方向僅決定向左或向右偏轉，不影響半徑大小比較。",
            D: "正確：R ∝ √m，質量較大的 ¹⁴C 偏轉半徑較大、落點較遠。"
          }
        }
      },
      {
        id: "phys-p3-2-u2-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・磁鐵穿過銅管實驗",
        stem: "將一顆強力釹磁鐵由靜止釋放，使其鉛直落入一根「內壁光滑、無磁性的厚壁銅管」中，觀察到磁鐵在管內以極緩慢的終端速度等速下落。關於磁鐵在銅管內等速下落過程的能量轉換，下列何者正確？",
        options: [
          { label: "A", text: "磁鐵減少的重力位能全部轉化為銅管壁內渦電流的焦耳熱" },
          { label: "B", text: "磁鐵減少的重力位能全部轉化為磁鐵自身的動能" },
          { label: "C", text: "銅管對磁鐵施加向上的靜電力抵消重力" },
          { label: "D", text: "若在銅管側面由上至下切開一條鉛直細縫，磁鐵下落速度將變得更慢" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "磁鐵等速下落代表動能不變（ΔK = 0），磁鐵受向上磁阻力恰等於重力。",
            "依能量守恆，減少的重力位能全數經電磁感應轉為銅管壁的渦電流焦耳熱。",
            "若切開鉛直細縫，圓周方向渦電流迴路遭阻斷，磁阻力大幅減弱，磁鐵會掉得更「快」。"
          ],
          conceptBasis: "冷次定律與能量守恆：等速下落時減少之重力位能轉為渦電流焦耳熱。",
          optionAnalysis: {
            A: "正確：等速時 ΔK = 0，重力位能全轉為銅管渦電流焦耳熱。",
            B: "錯誤：等速運動動能不再增加。",
            C: "錯誤：阻力來自感應電流與磁鐵間的「磁力」，非靜電力。",
            D: "錯誤：切開鉛直縫會阻斷環狀渦電流，使下落變快而非變慢。"
          }
        }
      },
      {
        id: "phys-p3-2-u2-lit5",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・霍爾效應感測器",
        stem: "智慧型手機磁力計與無刷馬達廣泛採用「霍爾感測器」量測磁場：當電流通過薄金屬導體板且外加磁場垂直板面時，載子受勞侖茲力偏向導體兩側，建立橫向「霍爾電壓 V_H」。若已知導體板載子為帶負電的自由電子，此效應亦可用於判斷什麼？",
        options: [
          { label: "A", text: "導體的熔點溫度" },
          { label: "B", text: "導體中主要導電載子的電性正負（電洞或電子）與載子濃度" },
          { label: "C", text: "導體的比熱與熱傳導係數" },
          { label: "D", text: "外加磁場的真空光速" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "相同傳統電流方向下，正載子與負載子移動方向相反，受勞侖茲力會偏向導體的「同一側」，導致該側呈現正電位（p 型）或負電位（n 型），可精準辨識載子電性。",
            "由電力平衡磁力 e(V_H/w) = e v_d B 與 I = n e A v_d，得 V_H = I B / (n e t)，可反推載子濃度 n。"
          ],
          conceptBasis: "霍爾電壓正負號決定載子電性，量值反比於載子濃度 n。",
          optionAnalysis: {
            A: "錯誤：霍爾效應與熔點無關。",
            B: "正確：霍爾效應是半導體量測 p/n 型載子電性與載子濃度的標準方法。",
            C: "錯誤：與熱學性質無關。",
            D: "錯誤：光速為自然基本常數。"
          }
        }
      },
      {
        id: "phys-p3-2-u2-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 無線充電與互感",
        stem: "[超綱延伸] 手機無線充電盤（Qi 標準）內部發射線圈通以高頻交流電，在手機背蓋的接收線圈中感應出電流為電池充電。若在手機與充電盤之間不小心夾入一枚硬幣（良導體金屬），充電盤往往會偵測異常並停止供電，主要是為了避免何種物理現象？",
        options: [
          { label: "A", text: "硬幣吸收直流電造成手機短路" },
          { label: "B", text: "硬幣重量過重壓壞線圈" },
          { label: "C", text: "硬幣阻隔無線充電所需的紅外線光束" },
          { label: "D", text: "高頻交變磁場在硬幣內部感應出劇烈渦電流，導致硬幣快速升溫發燙甚至引發火災" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "無線充電依靠發射與接收線圈間的高頻交變磁通量互感傳輸能量。",
            "金屬異物（如硬幣、鑰匙）置於交變磁場中會產生強烈渦電流，迅速將電磁能轉為高溫焦耳熱，故無線充電盤皆具備異物偵測（FOD）保護。"
          ],
          conceptBasis: "高頻互感磁場在整塊金屬異物中會引發強烈渦電流發熱。",
          optionAnalysis: {
            A: "錯誤：無線充電採交變磁場互感，非直流接觸導通。",
            B: "錯誤：硬幣僅數公克，與機械壓力無關。",
            C: "錯誤：無線充電並非紅外線光傳輸。",
            D: "正確：金屬硬幣在交變磁場下因渦電流劇烈發燙，具安全風險。"
          }
        }
      }
    ],

    /* ========================================================================
       p3-2-u3 素養與實驗分析 (6 題：B, C, A, B, C, D)
       ======================================================================== */
    "p3-2-u3": [
      {
        id: "phys-p3-2-u3-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養・電子顯微鏡解析度",
        stem: "穿透式電子顯微鏡（TEM）能清楚拍攝病毒甚至單一原子排列影像，解析度遠高於傳統光學顯微鏡。從近代物理德布羅意物質波觀點來看，電子顯微鏡具備超高解析度的關鍵原因為何？",
        options: [
          { label: "A", text: "電子束在真空中的移動速率超過光速 c" },
          { label: "B", text: "經高壓加速的電子動量極大，對應的德布羅意物質波波長遠短於可見光波長，大幅降低繞射模糊" },
          { label: "C", text: "電子不具波動性，因此完全不會發生繞射現象" },
          { label: "D", text: "電子帶負電，可將原子放大數百萬倍" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "顯微鏡解析極限受限於探測波的波長（瑞利判據 ∝ λ）。",
            "可見光波長約 400~700 nm；經數萬伏特加速的電子物質波波長 λ = h / √(2meV) 僅約 0.01 nm（皮米級），繞射效應極微，故能解析原子尺度。"
          ],
          conceptBasis: "高速電子物質波波長極短（λ = h / p），大幅突破光學繞射極限。",
          optionAnalysis: {
            A: "錯誤：具靜止質量的電子速率永遠小於光速 c。",
            B: "正確：極短的電子物質波波長使繞射極限縮小數萬倍。",
            C: "錯誤：電子同樣具有波粒二象性與繞射現象。",
            D: "錯誤：電子並不會改變原子的實際大小。"
          }
        }
      },
      {
        id: "phys-p3-2-u3-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・碳-14 考古定年",
        stem: "考古學家利用碳-14（¹⁴C，半衰期約 5730 年）進行古物定年。某次出土一塊古代木炭樣本，測得其碳-14 與碳-12 的比例僅為現生樹木的 12.5%（即 1/8）。請問這塊木炭所屬樹木約在距今多少年前死亡？",
        options: [
          { label: "A", text: "約 5730 年前" },
          { label: "B", text: "約 11460 年前" },
          { label: "C", text: "約 17190 年前" },
          { label: "D", text: "約 22920 年前" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "樹木死亡後停止與大氣交換碳元素，體內 ¹⁴C 開始依半衰期衰變。",
            "剩餘比例 12.5% = 1/8 = (1/2)³，表示經過了 3 個半衰期。",
            "年代 t = 3 × 5730 = 17190 年前。"
          ],
          conceptBasis: "碳-14 放射性定年法：N / N₀ = (1/2)^(t / T₁/₂)。",
          optionAnalysis: {
            A: "錯誤：1 個半衰期應剩餘 50%。",
            B: "錯誤：2 個半衰期應剩餘 25%。",
            C: "正確：3 個半衰期剩 1/8（12.5%），3 × 5730 = 17190 年。",
            D: "錯誤：4 個半衰期應剩餘 6.25%（1/16）。"
          }
        }
      },
      {
        id: "phys-p3-2-u3-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・核電廠中子減速劑",
        stem: "輕水式核能發電廠以鈾-235 為燃料，反應爐內必須充滿水（輕水）作為「減速劑（慢化劑）」。為何必須將核分裂產生的高速快中子減速成為慢中子（熱中子）？",
        options: [
          { label: "A", text: "慢中子被 ²³⁵U 原子核捕獲並引發下一次核分裂的機率遠高於快中子，以維持穩定連鎖反應" },
          { label: "B", text: "快中子帶有正電，會被鈾原子核強烈靜電排斥" },
          { label: "C", text: "減速後中子質量會大幅增加，撞擊力變強" },
          { label: "D", text: "水能吸收所有中子使反應立即停止" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "中子不帶電，無庫侖斥力，但 ²³⁵U 原子核對低動能「熱中子（慢中子）」的捕獲截面積遠大於快中子。",
            "輕水中的氫核（質子）質量與中子幾乎相等，經彈性碰撞能最有效率地將快中子減速為慢中子。"
          ],
          conceptBasis: "慢中子大幅提高 ²³⁵U 核分裂捕獲機率；吸收中子停止反應是「控制棒（硼／鎘）」的功能。",
          optionAnalysis: {
            A: "正確：慢中子更容易被 ²³⁵U 捕獲，維持可控核分裂連鎖反應。",
            B: "錯誤：中子為電中性，不受靜電斥力。",
            C: "錯誤：減速會減少動能與相對論質量（低速質量幾乎不變）。",
            D: "錯誤：吸收中子控制反應速率的是「控制棒」，而非減速劑水。"
          }
        }
      },
      {
        id: "phys-p3-2-u3-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・正子斷層掃描 PET",
        stem: "醫院的正子斷層造影（PET）將微量放射正子（e⁺）的氟-18 葡萄糖注入體內。當正子與人體組織內的電子（e⁻）相遇時會發生「正負電子對湮滅」，轉化為一對向「相反方向」飛離的高能 γ 光子。若忽略湮滅前的微小動能，每個 γ 光子的能量約為多少 MeV？（已知電子靜止能量 m_e c² ≈ 0.511 MeV）",
        options: [
          { label: "A", text: "1.022 MeV" },
          { label: "B", text: "0.511 MeV" },
          { label: "C", text: "0.256 MeV" },
          { label: "D", text: "931.5 MeV" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "正子與電子靜止質量相同，湮滅前總能量 = 2 m_e c² ≈ 1.022 MeV，總動量 ≈ 0。",
            "為同時滿足能量守恆與動量守恆，必產生兩個能量相等、動量大小相等方向相反的 γ 光子，故每個光子分得 0.511 MeV。"
          ],
          conceptBasis: "質能互換與動量守恆：e⁺ + e⁻ → 2γ，每個光子能量等於 m_e c² = 0.511 MeV。",
          optionAnalysis: {
            A: "錯誤：1.022 MeV 是「兩個」γ 光子的總能量，忘記除以 2。",
            B: "正確：2 × 0.511 MeV 平分給兩個反向飛行的 γ 光子，各為 0.511 MeV。",
            C: "錯誤：誤多除以 2。",
            D: "錯誤：931.5 MeV 是 1 個原子質量單位（約一個質子）的靜止能量。"
          }
        }
      },
      {
        id: "phys-p3-2-u3-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 宇宙射線渺子實證",
        stem: "[超綱延伸] 高能宇宙射線撞擊距地表 15 km 的高層大氣，產生大量高速渺子（μ，靜止平均壽命僅 2.2 μs）。依古典物理計算，渺子即使以光速飛行也僅能前進約 660 m 便會衰變，但地面偵測器卻大量測到渺子抵達海平面。若切換至「渺子自身的靜止座標系」來看，渺子能順利抵達地面的原因為何？",
        options: [
          { label: "A", text: "渺子自身覺得自己的壽命變長了 20 倍" },
          { label: "B", text: "地面發出的重力將渺子加速超越光速" },
          { label: "C", text: "在渺子自身座標系中，高速迎面衝來的 15 km 大氣層發生「長度收縮」變薄至數百公尺，故在其正常壽命內即可抵達" },
          { label: "D", text: "渺子在高速下質量變小，不再發生衰變" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "在地面觀察者看來：渺子高速運動造成「時間膨脹」，壽命延長至數十微秒得以走完 15 km。",
            "在渺子自身靜止系看來：自身壽命仍為原時 2.2 μs，但地球與 15 km 厚的大氣層正高速迎面撞來，故大氣厚度發生「長度收縮（L = L₀ / γ）」縮短至數百公尺。"
          ],
          conceptBasis: "狹義相對論自洽性：地面系為時間膨脹，粒子自身系為長度收縮。",
          optionAnalysis: {
            A: "錯誤：在粒子自身靜止系中測得的是原時（2.2 μs），不會變長。",
            B: "錯誤：任何具靜止質量粒子皆無法超越光速 c。",
            C: "正確：對渺子而言大氣層高速逼近而長度收縮，使其在 2.2 μs 內便撞上地表。",
            D: "錯誤：衰變是微觀弱交互作用本質，不會停止。"
          }
        }
      },
      {
        id: "phys-p3-2-u3-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] GPS 衛星相對論校正",
        stem: "[超綱延伸] 全球定位系統（GPS）衛星以約 3.9 km/s 的速率在距地表約 2 萬公里的高空繞行地球。為了維持公尺級精準定位，GPS 衛星原子鐘必須同時進行「狹義相對論（高速運動）」與「廣義相對論（高空較弱重力）」的時間校正。請問僅就「狹義相對論」效應而言，衛星上的原子鐘相較於地面靜止時鐘會如何？",
        options: [
          { label: "A", text: "走得比較快（每天快約 7 微秒）" },
          { label: "B", text: "走得完全一樣快，因衛星速率遠小於光速無須校正" },
          { label: "C", text: "完全停止走動" },
          { label: "D", text: "走得比較慢（時間膨脹，每天慢約 7 微秒）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "狹義相對論指出「運動中的時鐘走得較慢」（時間膨脹），GPS 衛星相對地面高速繞行，僅此效應使衛星鐘每天慢約 7 μs。",
            "（註：廣義相對論指出高空重力較弱使時鐘走得較快，每天快約 45 μs，兩者淨效應使衛星鐘每天快約 38 μs；若不校正，每天定位誤差將超過 11 公里！）"
          ],
          conceptBasis: "狹義相對論時間膨脹使高速運動的衛星時鐘走得較慢。",
          optionAnalysis: {
            A: "錯誤：高空重力弱導致變快是「廣義」相對論效應，非狹義相對論。",
            B: "錯誤：光速每秒 30 萬公里，即使數微秒誤差也會造成數公里定位偏差。",
            C: "錯誤：僅在速度趨近光速 c 時時間流逝才會趨近停滯。",
            D: "正確：狹義相對論時間膨脹使高速繞行的衛星時鐘每天慢約 7 μs。"
          }
        }
      }
    ]
  };

  window.PHYSICS_EXTRA_G3 = {
    gradeId: "p3",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
