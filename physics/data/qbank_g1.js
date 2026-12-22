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
    rotateIdx,
    svgDiagram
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
          rsn = rsn + "（且數值進一步偏移 " + bump + " 單位）";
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
      svgDiagram: svgDiagram || "",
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
       p1-1-u1 Ch1 物理量、因次分析與物質組成 (3 組)
       ======================================================================== */
    {
      templateId: "p1-1-u1-g1",
      unitId: "p1-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "速率單位換算（km/h 與 m/s）",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u1-g1";
        var msList = [10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 80];
        var vms = msList[(v + s * 3) % msList.length];
        var vkmh = Math.round(vms * 3.6);
        var stem =
          "某高速列車在直線軌道上的巡航速率為 " +
          vkmh +
          " km/h。若改以國際單位制（SI）基本單位表示，此列車的速率為多少 m/s？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・速率單位換算",
          tid,
          stem,
          vms + " m/s",
          "正確：" + vkmh + " km/h ÷ 3.6 ＝ " + vms + " m/s。",
          [
            {
              text: fmtNum(vkmh / 10) + " m/s",
              reason: "錯誤：誤將 km/h 除以 10，忽略 1 小時等於 3600 秒。"
            },
            {
              text: Math.round(vkmh * 3.6) + " m/s",
              reason: "錯誤：換算方向顛倒，誤乘以 3.6 而非除以 3.6。"
            },
            {
              text: fmtNum(vms * 2) + " m/s",
              reason: "錯誤：換算係數誤算為 1.8，導致結果為正確值的 2 倍。"
            }
          ],
          [
            "步驟 1：1 km = 1000 m，1 h = 3600 s，故 1 m/s = 3.6 km/h。",
            "步驟 2：將 " + vkmh + " km/h 除以 3.6，得 " + vms + " m/s。"
          ],
          "SI 速率單位換算：v(m/s) = v(km/h) ÷ 3.6。",
          v + s
        );
      }
    },
    {
      templateId: "p1-1-u1-g2",
      unitId: "p1-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "因次分析判定物理量",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u1-g2";
        var cases = [
          {
            unit: "kg·m²/s²",
            ans: "功與能量（J）",
            d1: "力（N）",
            d2: "功率（W）",
            d3: "動量（kg·m/s）",
            basis: "1 J = 1 N·m = (kg·m/s²)·m = kg·m²/s²。"
          },
          {
            unit: "kg·m²/s³",
            ans: "功率（W）",
            d1: "功與能量（J）",
            d2: "壓力（Pa）",
            d3: "力（N）",
            basis: "1 W = 1 J/s = (kg·m²/s²)/s = kg·m²/s³。"
          },
          {
            unit: "kg/(m·s²)",
            ans: "壓力（Pa）",
            d1: "力（N）",
            d2: "密度（kg/m³）",
            d3: "功與能量（J）",
            basis: "1 Pa = 1 N/m² = (kg·m/s²)/m² = kg/(m·s²)。"
          },
          {
            unit: "kg·m/s²",
            ans: "力（N）",
            d1: "動量（kg·m/s）",
            d2: "功與能量（J）",
            d3: "加速度（m/s²）",
            basis: "由 F = ma 得 1 N = 1 kg·m/s²。"
          }
        ];
        var item = cases[(v + s) % cases.length];
        var stem =
          "某未知物理量經實驗推導後，以 SI 基本單位表示為 " +
          item.unit +
          "。請問此物理量與下列何者具有相同的因次？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・SI 因次辨識",
          tid,
          stem,
          item.ans,
          "正確：" + item.basis,
          [
            { text: item.d1, reason: "錯誤：該物理量拆解成基本單位後與 " + item.unit + " 的次方不符。" },
            { text: item.d2, reason: "錯誤：該物理量的長度或時間因次與題幹不相同。" },
            { text: item.d3, reason: "錯誤：該物理量與 " + item.unit + " 屬於不同因次類型。" }
          ],
          [
            "步驟 1：寫出常見力學導出量之 SI 基本單位：力 N = kg·m/s²、功 J = kg·m²/s²、功率 W = kg·m²/s³、壓力 Pa = kg/(m·s²)。",
            "步驟 2：比對題目給定的 " + item.unit + "，得知對應物理量為「" + item.ans + "」。"
          ],
          "力學導出量的 SI 基本單位拆解與因次比對。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p1-1-u1-g3",
      unitId: "p1-1-u1",
      difficulty: "advanced",
      isExtended: false,
      title: "夸克組合電荷與核子計數",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u1-g3";
        var zList = [2, 3, 6, 7, 8, 11, 12, 13, 14, 17, 20, 26];
        var nList = [2, 4, 6, 7, 8, 12, 12, 14, 14, 18, 20, 30];
        var idx = (v + s * 2) % zList.length;
        var Z = zList[idx];
        var N = nList[idx];
        var A = Z + N;
        var uCount = 2 * Z + N;
        var dCount = Z + 2 * N;
        var stem =
          "某原子核的原子序（質子數）為 " +
          Z +
          "、質量數（核子總數）為 " +
          A +
          "。已知質子由 uud 組成、中子由 udd 組成，請問此原子核內共含有多少個「上夸克（u）」與「下夸克（d）」？";
        var d1Text =
          Z === N
            ? "上夸克 " + Z + " 個；下夸克 " + N + " 個"
            : "上夸克 " + (Z + 2 * N) + " 個；下夸克 " + (2 * Z + N) + " 個";
        var d1Reason =
          Z === N
            ? "錯誤：誤以為每個質子只含 1 個上夸克、每個中子只含 1 個下夸克。"
            : "錯誤：將質子（uud）與中子（udd）的夸克組成顛倒計算。";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          false,
          "參數題庫・原子核夸克組成",
          tid,
          stem,
          "上夸克 " + uCount + " 個；下夸克 " + dCount + " 個",
          "正確：中子數 N = " + A + " − " + Z + " = " + N + "，故 u = 2(" + Z + ") + " + N + " = " + uCount + "，d = " + Z + " + 2(" + N + ") = " + dCount + "。",
          [
            {
              text: d1Text,
              reason: d1Reason
            },
            {
              text: "上夸克 " + (2 * Z) + " 個；下夸克 " + (2 * N) + " 個",
              reason: "錯誤：漏算中子內的 1 個上夸克與質子內的 1 個下夸克。"
            },
            {
              text: "上夸克 " + (2 * A) + " 個；下夸克 " + A + " 個",
              reason: "錯誤：誤將所有核子皆當成質子（uud）計算。"
            }
          ],
          [
            "步驟 1：由質量數 A = Z + N 得中子數 N = " + A + " − " + Z + " = " + N + "。",
            "步驟 2：每個質子含 2u+1d、每個中子含 1u+2d。",
            "步驟 3：總上夸克 u = 2Z + N = " + uCount + "；總下夸克 d = Z + 2N = " + dCount + "。"
          ],
          "核子夸克結構：質子 p = uud，中子 n = udd。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p1-1-u2 Ch2 物體的運動與牛頓運動定律 (3 組)
       ======================================================================== */
    {
      templateId: "p1-1-u2-g1",
      unitId: "p1-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "v-t 圖加速加等速位移計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u2-g1";
        var aArr = [2, 3, 4, 5, 2, 4];
        var t1Arr = [4, 4, 3, 4, 6, 5];
        var t2Arr = [5, 6, 8, 5, 4, 6];
        var idx = (v + s * 2) % aArr.length;
        var a = aArr[idx];
        var t1 = t1Arr[(v + s) % t1Arr.length];
        var t2 = t2Arr[(v * 2 + s) % t2Arr.length];
        var vmax = a * t1;
        var d1 = (vmax * t1) / 2;
        var d2 = vmax * t2;
        var totalA = d1 + d2;
        var tEnd = t1 + t2;
        var vRef = vmax / 2;
        var totalB = vRef * tEnd;
        var diffDist = totalA - totalB;
        var expSvg = (typeof window !== "undefined" && window.TW_STEM_SVG)
          ? window.TW_STEM_SVG.lineChart({
              title: "實驗組甲車 vs 對照組乙車 v-t 實測對照圖",
              xLabel: "時間 t (s)",
              yLabel: "速度 v (m/s)",
              xMin: 0,
              xMax: tEnd,
              yMin: 0,
              yMax: Math.ceil((vmax * 1.15) / 5) * 5,
              xTicks: [0, t1, tEnd],
              yTicks: [0, vRef, vmax],
              series: [
                { name: "甲車（加速→等速）", color: "#2563eb", points: [[0, 0], [t1, vmax], [tEnd, vmax]] },
                { name: "乙車（等速對照組）", color: "#64748b", dashed: true, points: [[0, vRef], [tEnd, vRef]] }
              ]
            })
          : "";
        var stem =
          "附圖為光電感測器實測甲、乙兩車沿同一直線運動的 v-t 實驗折線圖（兩車皆於 t = 0 s 自同一出發點啟程）。請由圖中數據刻度判讀：在 0～" +
          tEnd +
          " 秒內，甲車的總位移比乙車多出多少公尺？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "實驗圖表題・v-t 雙車對照判讀",
          tid,
          stem,
          fmtNum(diffDist) + " m",
          "正確：由圖讀出甲車位移 Δx甲 = 1/2×" + t1 + "×" + vmax + " + " + vmax + "×" + t2 + " = " + fmtNum(totalA) + " m；乙車等速位移 Δx乙 = " + fmtNum(vRef) + "×" + tEnd + " = " + fmtNum(totalB) + " m；兩者相差 " + fmtNum(diffDist) + " m。",
          [
            {
              text: fmtNum(totalA) + " m",
              reason: "錯誤：這是甲車單獨的總位移，忘記減去對照組乙車的位移 " + fmtNum(totalB) + " m。"
            },
            {
              text: fmtNum(totalB) + " m",
              reason: "錯誤：這是對照組乙車的位移，並非甲、乙兩車的位移差。"
            },
            {
              text: fmtNum(totalA - d1) + " m",
              reason: "錯誤：僅計算甲車後段等速區位移，未與乙車進行雙組對照扣減。"
            }
          ],
          [
            "步驟 1：由圖讀出關鍵刻度：甲車在 t = " + t1 + " s 加速達 v = " + vmax + " m/s 並等速至 t = " + tEnd + " s；乙車全程維持 v = " + fmtNum(vRef) + " m/s。",
            "步驟 2：甲車位移（圖下面積）Δx甲 = (1/2)×" + t1 + "×" + vmax + " + " + vmax + "×" + t2 + " = " + fmtNum(totalA) + " m。",
            "步驟 3：乙車位移 Δx乙 = " + fmtNum(vRef) + " × " + tEnd + " = " + fmtNum(totalB) + " m，故甲車比乙車多走 " + fmtNum(totalA) + " − " + fmtNum(totalB) + " = " + fmtNum(diffDist) + " m。"
          ],
          "v-t 實驗圖與時間軸所圍面積代表位移，雙曲線對照可由面積差求相對位移。",
          v + s,
          expSvg
        );
      }
    },
    {
      templateId: "p1-1-u2-g2",
      unitId: "p1-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "等加速煞車滑行距離",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u2-g2";
        var v0List = [12, 16, 20, 24, 30, 36, 18, 28];
        var aList = [2, 4, 5, 6, 3, 4];
        var v0 = v0List[(v + s) % v0List.length];
        var a = aList[(v + s * 2) % aList.length];
        var distDry = (v0 * v0) / (2 * a);
        var tStop = v0 / a;
        var tWet = tStop * 1.5;
        var distWet = (v0 * tWet) / 2;
        var extraDist = distWet - distDry;
        var brakeSvg = (typeof window !== "undefined" && window.TW_STEM_SVG)
          ? window.TW_STEM_SVG.lineChart({
              title: "乾燥 vs 濕滑路面緊急煞車 v-t 多變因實測圖",
              xLabel: "煞車時間 t (s)",
              yLabel: "車速 v (m/s)",
              xMin: 0,
              xMax: Math.ceil(tWet),
              yMin: 0,
              yMax: Math.ceil((v0 * 1.15) / 5) * 5,
              xTicks: [0, Math.round(tStop * 10) / 10, Math.round(tWet * 10) / 10],
              yTicks: [0, Math.round(v0 / 2), v0],
              series: [
                { name: "乾燥路面", color: "#dc2626", points: [[0, v0], [tStop, 0]] },
                { name: "濕滑路面", color: "#0284c7", dashed: true, points: [[0, v0], [tWet, 0]] }
              ]
            })
          : "";
        var stem =
          "附圖為同款測試車以相同初速在「乾燥」與「濕滑」兩種路面進行緊急煞車至完全靜止的 v-t 實測對照圖。請直接由圖上座標刻度判讀：該車在濕滑路面煞停的滑行距離，比乾燥路面多出多少公尺？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "實驗圖表題・煞車多變因判讀",
          tid,
          stem,
          fmtNum(extraDist) + " m",
          "正確：由圖讀出初速 v₀ = " + v0 + " m/s，乾燥煞停時間 " + fmtNum(tStop) + " s（距離 " + fmtNum(distDry) + " m）、濕滑煞停時間 " + fmtNum(tWet) + " s（距離 " + fmtNum(distWet) + " m），濕滑比乾燥多滑行 " + fmtNum(extraDist) + " m。",
          [
            {
              text: fmtNum(distDry) + " m",
              reason: "錯誤：這是乾燥路面的煞停距離，題目詢問的是濕滑與乾燥兩組的「距離差」。"
            },
            {
              text: fmtNum(distWet) + " m",
              reason: "錯誤：這是濕滑路面的總煞停距離，忘記扣除乾燥路面距離 " + fmtNum(distDry) + " m。"
            },
            {
              text: fmtNum(extraDist * 2) + " m",
              reason: "錯誤：計算 v-t 三角形面積差時忘記乘以係數 1/2。"
            }
          ],
          [
            "步驟 1：由圖讀出初速 v₀ = " + v0 + " m/s，乾燥路面煞停時間 t乾 = " + fmtNum(tStop) + " s，濕滑路面煞停時間 t濕 = " + fmtNum(tWet) + " s。",
            "步驟 2：v-t 圖三角形面積即為煞停距離：Δx乾 = (1/2) × " + v0 + " × " + fmtNum(tStop) + " = " + fmtNum(distDry) + " m；Δx濕 = (1/2) × " + v0 + " × " + fmtNum(tWet) + " = " + fmtNum(distWet) + " m。",
            "步驟 3：兩組距離差 = " + fmtNum(distWet) + " − " + fmtNum(distDry) + " = " + fmtNum(extraDist) + " m（亦可直接由兩線所夾三角形面積 (1/2)·v₀·(t濕−t乾) 求得）。"
          ],
          "v-t 實驗圖面積判讀與兩組控制變因對照：Δx差 = (1/2)·v₀·(t濕 − t乾)。",
          v + s + 1,
          brakeSvg
        );
      }
    },
    {
      templateId: "p1-1-u2-g3",
      unitId: "p1-1-u2",
      difficulty: "advanced",
      isExtended: false,
      title: "光滑平面雙木塊連接體內力",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u2-g3";
        var m1List = [2, 3, 4, 5, 3, 6];
        var m2List = [3, 2, 1, 3, 5, 4];
        var aList = [2, 3, 4, 5, 6];
        var idx = (v + s) % m1List.length;
        var m1 = m1List[idx];
        var m2 = m2List[idx];
        var a = aList[(v + s * 2) % aList.length];
        var F = (m1 + m2) * a;
        var N = m2 * a;
        var stem =
          "光滑水平桌面上有緊靠在一起的甲、乙兩木塊，質量分別為 m甲 = " +
          m1 +
          " kg、m乙 = " +
          m2 +
          " kg。今以水平向右的定力 F = " +
          F +
          " N 推甲木塊左側使兩者一起向右加速，請問甲推乙的作用力大小為多少牛頓？";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          false,
          "參數題庫・連接體隔離法",
          tid,
          stem,
          N + " N",
          "正確：共同加速度 a = " + F + " / (" + m1 + "+" + m2 + ") = " + a + " m/s²，隔離乙得 N = " + m2 + " × " + a + " = " + N + " N。",
          [
            {
              text: m1 * a + " N",
              reason: "錯誤：算出的是甲木塊自身所受淨力 m甲·a，非甲推乙之內力。"
            },
            {
              text: F + " N",
              reason: "錯誤：誤以為外力 F 未經質量分配直接傳遞給乙木塊。"
            },
            {
              text: fmtNum(F / 2) + " N",
              reason: "錯誤：誤將外力直接平分，忽略兩木塊質量不同。"
            }
          ],
          [
            "步驟 1：整體法求共同加速度：a = F / (m甲 + m乙) = " + F + " / " + (m1 + m2) + " = " + a + " m/s²。",
            "步驟 2：隔離乙木塊，其水平合力即為甲推乙之力 N = m乙 · a = " + m2 + " × " + a + " = " + N + " N。"
          ],
          "連接體整體法求共同加速度、隔離法求系統內力。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p1-1-u3 Ch3 電與磁的統一 (3 組)
       ======================================================================== */
    {
      templateId: "p1-1-u3-g1",
      unitId: "p1-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "電磁波頻率與波長換算（c = fλ）",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u3-g1";
        var fMhzList = [50, 60, 75, 100, 120, 150, 200, 250];
        var fMhz = fMhzList[(v + s) % fMhzList.length];
        var lam = 300 / fMhz;
        var stem =
          "某無線電通訊台發射的電磁波頻率為 " +
          fMhz +
          " MHz（1 MHz = 10⁶ Hz，真空中光速 c = 3.0 × 10⁸ m/s）。請問此電磁波在真空中的波長為多少公尺？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・電磁波 c = fλ",
          tid,
          stem,
          fmtNum(lam) + " m",
          "正確：λ = (3.0 × 10⁸) / (" + fMhz + " × 10⁶) = 300 / " + fMhz + " = " + fmtNum(lam) + " m。",
          [
            {
              text: fmtNum(lam * 10) + " m",
              reason: "錯誤：次方換算少除一位（將 10⁸/10⁶ 誤算為 1000）。"
            },
            {
              text: fmtNum(lam / 10) + " m",
              reason: "錯誤：次方換算多除一位（將 10⁸/10⁶ 誤算為 10）。"
            },
            {
              text: fmtNum(fMhz / 300) + " m",
              reason: "錯誤：公式顛倒，誤算成 f / c。"
            }
          ],
          [
            "步驟 1：頻率 f = " + fMhz + " × 10⁶ Hz。",
            "步驟 2：套用 c = fλ ⇒ λ = (3.0 × 10⁸) / (" + fMhz + " × 10⁶) = " + fmtNum(lam) + " m。"
          ],
          "電磁波波速公式 c = fλ（真空中 c = 3.0 × 10⁸ m/s）。",
          v + s
        );
      }
    },
    {
      templateId: "p1-1-u3-g2",
      unitId: "p1-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "庫侖定律靜電力比例變化",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u3-g2";
        var qMultList = [2, 3, 4, 2, 3, 6];
        var rDivList = [2, 2, 2, 3, 3, 2];
        var idx = (v + s) % qMultList.length;
        var qm = qMultList[idx];
        var rd = rDivList[idx];
        var f0 = 2 + ((v + s) % 4);
        var fNew = f0 * qm * rd * rd;
        var stem =
          "真空中兩點電荷原本相距 r 時，彼此間的靜電力大小為 " +
          f0 +
          " N。若將其中一電荷電量增為原來的 " +
          qm +
          " 倍，並將兩電荷間距縮短為原來的 1/" +
          rd +
          "，則新的靜電力大小為多少牛頓？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・庫侖定律",
          tid,
          stem,
          fNew + " N",
          "正確：電量 ×" + qm + "、距離縮為 1/" + rd + " 使力 ×" + (rd * rd) + "，故新靜電力 = " + f0 + " × " + qm + " × " + (rd * rd) + " = " + fNew + " N。",
          [
            {
              text: f0 * qm * rd + " N",
              reason: "錯誤：距離縮短忘記取平方，只乘以 " + rd + " 而非 " + (rd * rd) + "。"
            },
            {
              text: f0 * qm + " N",
              reason: "錯誤：僅考慮電量變化，忽略距離縮短的影響。"
            },
            {
              text: fmtNum((f0 * qm) / (rd * rd)) + " N",
              reason: "錯誤：將平方反比誤當成平方正比（誤除以 " + (rd * rd) + "）。"
            }
          ],
          [
            "步驟 1：庫侖定律 F = k|q₁q₂|/r²，與電量乘積成正比、與距離平方成反比。",
            "步驟 2：電量增為 " + qm + " 倍（×" + qm + "），距離變為 1/" + rd + "（×" + (rd * rd) + "）。",
            "步驟 3：新靜電力 = " + f0 + " × " + qm + " × " + (rd * rd) + " = " + fNew + " N。"
          ],
          "庫侖定律比例推算 F ∝ q₁q₂ / r²。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p1-1-u3-g3",
      unitId: "p1-1-u3",
      difficulty: "advanced",
      isExtended: false,
      title: "理想變壓器電壓與電流計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-1-u3-g3";
        var n1List = [100, 200, 250, 400, 500];
        var ratioList = [2, 4, 5, 10];
        var v1List = [110, 120, 220];
        var n1 = n1List[(v + s) % n1List.length];
        var ratio = ratioList[(v + s * 2) % ratioList.length];
        var n2 = n1 * ratio;
        var v1 = v1List[(v + s) % v1List.length];
        var i2 = 1 + ((v + s) % 4);
        var v2 = v1 * ratio;
        var i1 = i2 * ratio;
        var stem =
          "一理想升壓變壓器的原線圈匝數為 " +
          n1 +
          " 匝、副線圈匝數為 " +
          n2 +
          " 匝。若原線圈接上 " +
          v1 +
          " V 交流電源，且副線圈輸出電流為 " +
          i2 +
          " A，請問副線圈輸出電壓 V₂ 與原線圈輸入電流 I₁ 分別為何？";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          false,
          "參數題庫・理想變壓器",
          tid,
          stem,
          v2 + " V；" + i1 + " A",
          "正確：匝數比 N₂/N₁ = " + ratio + "，故 V₂ = " + v1 + " × " + ratio + " = " + v2 + " V；由功率守恆 I₁ = I₂ × " + ratio + " = " + i1 + " A。",
          [
            {
              text: v2 + " V；" + fmtNum(i2 / ratio) + " A",
              reason: "錯誤：誤以為電流也與匝數成反比方向算反（升壓應使原線圈電流大於副線圈）。"
            },
            {
              text: fmtNum(v1 / ratio) + " V；" + i1 + " A",
              reason: "錯誤：將升壓變壓器誤算成降壓（將 V₁ 除以匝數比）。"
            },
            {
              text: v2 + " V；" + i2 + " A",
              reason: "錯誤：誤以為原副線圈電流相等，違反功率守恆 V₁I₁ = V₂I₂。"
            }
          ],
          [
            "步驟 1：由 V₂ / V₁ = N₂ / N₁ = " + ratio + "，得 V₂ = " + v1 + " × " + ratio + " = " + v2 + " V。",
            "步驟 2：理想變壓器功率守恆 V₁I₁ = V₂I₂，故 I₁ = I₂ × (N₂/N₁) = " + i2 + " × " + ratio + " = " + i1 + " A。"
          ],
          "理想變壓器定律：V₁/V₂ = N₁/N₂ = I₂/I₁。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p1-2-u1 Ch4 功、動能、位能與力學能守恆 (3 組)
       ======================================================================== */
    {
      templateId: "p1-2-u1-g1",
      unitId: "p1-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "等速吊升重物之作功與功率",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u1-g1";
        var mList = [20, 30, 40, 50, 60, 80];
        var hList = [4, 6, 8, 10, 12];
        var tList = [4, 5, 8, 10, 20];
        var m = mList[(v + s) % mList.length];
        var h = hList[(v + s * 2) % hList.length];
        var t = tList[(v + s * 3) % tList.length];
        var W = m * 10 * h;
        var P = W / t;
        var stem =
          "一台電動起重機在 " +
          t +
          " 秒內將質量 " +
          m +
          " kg 的建材沿鉛直方向等速吊升 " +
          h +
          " m（取 g = 10 m/s²）。請問此起重機對建材輸出的平均功率為多少瓦特？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・功與功率",
          tid,
          stem,
          fmtNum(P) + " W",
          "正確：作功 W = mgh = " + m + "×10×" + h + " = " + W + " J，功率 P = W/t = " + W + "/" + t + " = " + fmtNum(P) + " W。",
          [
            {
              text: W + " W",
              reason: "錯誤：算出的是總作功 " + W + " J，忘記除以時間 " + t + " s。"
            },
            {
              text: fmtNum(P / 10) + " W",
              reason: "錯誤：忘記乘上重力加速度 g = 10 m/s²。"
            },
            {
              text: fmtNum(P * 2) + " W",
              reason: "錯誤：公式誤多乘 2 倍。"
            }
          ],
          [
            "步驟 1：等速吊升拉力 F = mg = " + m + " × 10 = " + (m * 10) + " N。",
            "步驟 2：總作功 W = Fh = " + W + " J。",
            "步驟 3：平均功率 P = W / t = " + W + " / " + t + " = " + fmtNum(P) + " W。"
          ],
          "等速抬升平均功率 P = mgh / t。",
          v + s
        );
      }
    },
    {
      templateId: "p1-2-u1-g2",
      unitId: "p1-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "光滑曲面力學能守恆求速率",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u1-g2";
        var dhList = [5, 20, 45, 80, 125];
        var vAnsList = [10, 20, 30, 40, 50];
        var h2List = [3, 5, 10, 15, 20];
        var idx = (v + s) % dhList.length;
        var dh = dhList[idx];
        var vAns = vAnsList[idx];
        var h2 = h2List[(v + s * 2) % h2List.length];
        var h1 = h2 + dh;
        var m = 2 + ((v + s) % 5);
        var stem =
          "質量 " +
          m +
          " kg 的滑車自離地高度 " +
          h1 +
          " m 的光滑雲霄飛車軌道頂端由靜止滑下（取 g = 10 m/s²，忽略阻力）。當滑車經過離地高度 " +
          h2 +
          " m 處時，其速率為多少 m/s？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・力學能守恆",
          tid,
          stem,
          vAns + " m/s",
          "正確：高度差 Δh = " + h1 + " − " + h2 + " = " + dh + " m，由 v = √(2gΔh) = √(2×10×" + dh + ") = " + vAns + " m/s。",
          [
            {
              text: fmtNum(Math.sqrt(20 * h1)) + " m/s",
              reason: "錯誤：未扣除終點高度 " + h2 + " m，誤代入總高度 " + h1 + " m。"
            },
            {
              text: fmtNum(vAns / 2) + " m/s",
              reason: "錯誤：公式遺漏係數或開根號計算有誤。"
            },
            {
              text: fmtNum(20 * dh) + " m/s",
              reason: "錯誤：算出 v² = 2gΔh = " + (20 * dh) + " 後忘記開平方根。"
            }
          ],
          [
            "步驟 1：光滑軌道無摩擦，力學能守恆：mgh₁ = mgh₂ + (1/2)mv²。",
            "步驟 2：消去質量得 v = √(2g(h₁ − h₂)) = √(2 × 10 × " + dh + ") = " + vAns + " m/s。"
          ],
          "力學能守恆：減少之重力位能 mgΔh 等於增加之動能 (1/2)mv²。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p1-2-u1-g3",
      unitId: "p1-2-u1",
      difficulty: "advanced",
      isExtended: false,
      title: "功能定理求粗糙面動摩擦力",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u1-g3";
        var mList = [2, 4, 6, 8, 10];
        var v0List = [6, 8, 10, 12, 14];
        var dList = [4, 5, 8, 9, 10, 12];
        var m = mList[(v + s) % mList.length];
        var v0 = v0List[(v + s * 2) % v0List.length];
        var d = dList[(v + s * 3) % dList.length];
        var K = (m * v0 * v0) / 2;
        var fk = K / d;
        var stem =
          "質量 " +
          m +
          " kg 的木塊以 " +
          v0 +
          " m/s 的初速滑入一段粗糙水平面，滑行 " +
          d +
          " m 後因動摩擦力作用完全靜止。請問木塊所受動摩擦力大小為多少牛頓？";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          false,
          "參數題庫・功能定理",
          tid,
          stem,
          fmtNum(fk) + " N",
          "正確：初動能 K = ½×" + m + "×" + v0 + "² = " + K + " J，故 fk = K/d = " + K + "/" + d + " = " + fmtNum(fk) + " N。",
          [
            {
              text: fmtNum(fk * 2) + " N",
              reason: "錯誤：計算初動能時忘記乘以 1/2（誤用 mv²）。"
            },
            {
              text: fmtNum(fk / 2) + " N",
              reason: "錯誤：多除以 2，導致摩擦力低估一半。"
            },
            {
              text: fmtNum(K) + " N",
              reason: "錯誤：算出初動能 " + K + " J 後忘記除以滑行距離 " + d + " m。"
            }
          ],
          [
            "步驟 1：計算初動能 K = (1/2)mv₀² = (1/2) × " + m + " × " + v0 + "² = " + K + " J。",
            "步驟 2：依功能定理 −f_k · d = 0 − K ⇒ f_k = " + K + " / " + d + " = " + fmtNum(fk) + " N。"
          ],
          "功能定理：動摩擦力作負功 −f_k d 等於動能變化 ΔK。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p1-2-u2 Ch5 熱能、比熱與熱力學基礎 (3 組)
       ======================================================================== */
    {
      templateId: "p1-2-u2-g1",
      unitId: "p1-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "絕熱冷熱水混合熱平衡末溫",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u2-g1";
        var pairs = [
          { m1: 100, t1: 80, m2: 300, t2: 20 },
          { m1: 200, t1: 90, m2: 300, t2: 40 },
          { m1: 300, t1: 70, m2: 200, t2: 20 },
          { m1: 100, t1: 90, m2: 400, t2: 15 },
          { m1: 200, t1: 85, m2: 600, t2: 25 },
          { m1: 400, t1: 65, m2: 100, t2: 15 }
        ];
        var p = pairs[(v + s) % pairs.length];
        var tEq = (p.m1 * p.t1 + p.m2 * p.t2) / (p.m1 + p.m2);
        var tAvg = (p.t1 + p.t2) / 2;
        var tSwap = (p.m2 * p.t1 + p.m1 * p.t2) / (p.m1 + p.m2);
        var stem =
          "在絕熱容器中，將 " +
          p.m1 +
          " g、溫度 " +
          p.t1 +
          "°C 的熱水與 " +
          p.m2 +
          " g、溫度 " +
          p.t2 +
          "°C 的冷水混合（不計熱量散失）。請問達成熱平衡後的末溫為多少 °C？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・比熱熱平衡",
          tid,
          stem,
          fmtNum(tEq) + "°C",
          "正確：加權平均 (" + p.m1 + "×" + p.t1 + " + " + p.m2 + "×" + p.t2 + ") / " + (p.m1 + p.m2) + " = " + fmtNum(tEq) + "°C。",
          [
            {
              text: fmtNum(tAvg) + "°C",
              reason: "錯誤：忽略冷熱水質量不同，直接取算術平均 (" + p.t1 + "+" + p.t2 + ")/2。"
            },
            {
              text: fmtNum(tSwap) + "°C",
              reason: "錯誤：將冷熱水的質量權重對調計算。"
            },
            {
              text: fmtNum(tEq + 8) + "°C",
              reason: "錯誤：移項化簡方程式時常數項計算錯誤。"
            }
          ],
          [
            "步驟 1：設末溫為 T，由 Q_放 = Q_吸 得 " + p.m1 + "(" + p.t1 + " − T) = " + p.m2 + "(T − " + p.t2 + ")。",
            "步驟 2：解得 T = (" + p.m1 + "×" + p.t1 + " + " + p.m2 + "×" + p.t2 + ") / (" + p.m1 + "+" + p.m2 + ") = " + fmtNum(tEq) + "°C。"
          ],
          "同種物質絕熱混合熱平衡：T = (m₁T₁ + m₂T₂) / (m₁ + m₂)。",
          v + s
        );
      }
    },
    {
      templateId: "p1-2-u2-g2",
      unitId: "p1-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "冰塊熔化並升溫之總吸熱計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u2-g2";
        var mList = [20, 30, 40, 50, 60, 80, 100];
        var tList = [10, 20, 25, 30, 35, 50];
        var m = mList[(v + s) % mList.length];
        var tFinal = tList[(v + s * 2) % tList.length];
        var qMelt = m * 80;
        var qHeat = m * tFinal;
        var qTotal = qMelt + qHeat;
        var stem =
          "欲將 " +
          m +
          " g、溫度 0°C 的冰塊完全熔化並加熱成為 " +
          tFinal +
          "°C 的液態水（冰熔化熱 L_f = 80 cal/g，水比熱 s = 1 cal/(g·°C)）。請問此過程總共需要吸收多少卡路里（cal）的熱量？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・相變潛熱",
          tid,
          stem,
          qTotal + " cal",
          "正確：熔化潛熱 " + qMelt + " cal ＋ 水升溫顯熱 " + qHeat + " cal ＝ " + qTotal + " cal。",
          [
            {
              text: qHeat + " cal",
              reason: "錯誤：漏算 0°C 冰熔化成 0°C 水的熔化潛熱 " + qMelt + " cal。"
            },
            {
              text: qMelt + " cal",
              reason: "錯誤：僅算入熔化潛熱，忘記加上升溫至 " + tFinal + "°C 所需熱量。"
            },
            {
              text: (qMelt - qHeat) + " cal",
              reason: "錯誤：誤將升溫顯熱從潛熱中扣除而非相加。"
            }
          ],
          [
            "步驟 1：熔化潛熱 Q₁ = m L_f = " + m + " × 80 = " + qMelt + " cal。",
            "步驟 2：水升溫顯熱 Q₂ = m s ΔT = " + m + " × 1 × " + tFinal + " = " + qHeat + " cal。",
            "步驟 3：總吸熱 Q = Q₁ + Q₂ = " + qTotal + " cal。"
          ],
          "跨相變吸熱須分段加總：Q = mL_f + msΔT。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p1-2-u2-g3",
      unitId: "p1-2-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 卡諾熱機最高理論效率",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u2-g3";
        var cases = [
          { tcC: 27, thC: 127, tcK: 300, thK: 400, eff: 25 },
          { tcC: 27, thC: 227, tcK: 300, thK: 500, eff: 40 },
          { tcC: 27, thC: 327, tcK: 300, thK: 600, eff: 50 },
          { tcC: 27, thC: 477, tcK: 300, thK: 750, eff: 60 },
          { tcC: 127, thC: 527, tcK: 400, thK: 800, eff: 50 },
          { tcC: 127, thC: 727, tcK: 400, thK: 1000, eff: 60 }
        ];
        var c = cases[(v + s) % cases.length];
        var wrongCelsius = Math.round((1 - c.tcC / c.thC) * 100);
        var stem =
          "[超綱延伸] 某理想卡諾熱機操作於高溫熱庫 " +
          c.thC +
          "°C 與低溫熱庫 " +
          c.tcC +
          "°C 之間（絕對溫度 K = °C + 273）。請問此熱機的最高理論效率為多少？";
        var d2Eff = c.eff === 50 ? 25 : 100 - c.eff;
        var d2Reason =
          c.eff === 50
            ? "錯誤：溫差與高溫熱庫絕對溫度比值計算有誤（低估為一半）。"
            : "錯誤：算出的是 T_C / T_H（廢熱比率），忘記用 1 減去。";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          true,
          "參數題庫・卡諾效率 [超綱延伸]",
          tid,
          stem,
          c.eff + "%",
          "正確：T_H = " + c.thK + " K、T_C = " + c.tcK + " K，故 η = 1 − " + c.tcK + "/" + c.thK + " = " + c.eff + "%。",
          [
            {
              text: wrongCelsius + "%",
              reason: "錯誤：直接以攝氏溫度相除 1 − " + c.tcC + "/" + c.thC + "，未換算為絕對溫度 K。"
            },
            {
              text: d2Eff + "%",
              reason: d2Reason
            },
            {
              text: "100%",
              reason: "錯誤：違反熱力學第二定律，熱機效率恆小於 100%。"
            }
          ],
          [
            "步驟 1：換算為絕對溫度：T_H = " + c.thC + " + 273 = " + c.thK + " K；T_C = " + c.tcC + " + 273 = " + c.tcK + " K。",
            "步驟 2：代入卡諾效率公式 η = 1 − (T_C / T_H) = 1 − (" + c.tcK + " / " + c.thK + ") = " + c.eff + "%。"
          ],
          "[超綱延伸] 卡諾最高理論效率 η = 1 − T_C/T_H（必用絕對溫度 K）。",
          v + s + 2
        );
      }
    },

    /* ========================================================================
       p1-2-u3 Ch6 量子現象與光電效應 (3 組)
       ======================================================================== */
    {
      templateId: "p1-2-u3-g1",
      unitId: "p1-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "單一光子能量與波長換算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u3-g1";
        var lamList = [200, 248, 310, 400, 500, 620, 800, 1000];
        var lam = lamList[(v + s) % lamList.length];
        var E = 1240 / lam;
        var stem =
          "已知 hc ≈ 1240 eV·nm，某單色光束的波長為 " +
          lam +
          " nm。請問此光束中單一光子的能量約為多少電子伏特（eV）？";
        return packQ(
          makeId(tid, v, s),
          "basic",
          false,
          "參數題庫・光子能量",
          tid,
          stem,
          fmtNum(E) + " eV",
          "正確：E = hc / λ = 1240 / " + lam + " = " + fmtNum(E) + " eV。",
          [
            {
              text: fmtNum(lam / 1240) + " eV",
              reason: "錯誤：將分子分母顛倒，誤算成 λ / (hc)。"
            },
            {
              text: fmtNum(E * 2) + " eV",
              reason: "錯誤：計算誤多乘 2 倍。"
            },
            {
              text: fmtNum(E / 2) + " eV",
              reason: "錯誤：計算誤除以 2。"
            }
          ],
          [
            "步驟 1：光子能量與波長成反比：E = hc / λ。",
            "步驟 2：代入 hc = 1240 eV·nm、λ = " + lam + " nm，得 E = 1240 / " + lam + " = " + fmtNum(E) + " eV。"
          ],
          "光子能量公式 E = hf = hc/λ ≈ 1240 / λ(nm) eV。",
          v + s
        );
      }
    },
    {
      templateId: "p1-2-u3-g2",
      unitId: "p1-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "愛因斯坦光電方程式與截止電壓",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u3-g2";
        var eList = [3.2, 3.6, 4.0, 4.5, 5.0, 5.4, 6.2];
        var wList = [1.7, 1.9, 2.1, 2.3, 2.6];
        var ePh = eList[(v + s) % eList.length];
        var W = wList[(v + s * 2) % wList.length];
        var kMax = Math.round((ePh - W) * 100) / 100;
        var stem =
          "某金屬表面的功函數為 " +
          fmtNum(W) +
          " eV。今以單光子能量為 " +
          fmtNum(ePh) +
          " eV 的單色光照射該金屬表面，請問逸出光電子的最大動能與對應截止電壓分別為何？";
        return packQ(
          makeId(tid, v, s),
          "standard",
          false,
          "參數題庫・光電方程式",
          tid,
          stem,
          fmtNum(kMax) + " eV；" + fmtNum(kMax) + " V",
          "正確：K_max = hf − W = " + fmtNum(ePh) + " − " + fmtNum(W) + " = " + fmtNum(kMax) + " eV，對應截止電壓 " + fmtNum(kMax) + " V。",
          [
            {
              text: fmtNum(ePh + W) + " eV；" + fmtNum(ePh + W) + " V",
              reason: "錯誤：誤將光子能量與功函數相加而非相減。"
            },
            {
              text: fmtNum(ePh) + " eV；" + fmtNum(ePh) + " V",
              reason: "錯誤：忘記扣除電子逸出金屬表面所需克服的功函數 " + fmtNum(W) + " eV。"
            },
            {
              text: fmtNum(W) + " eV；" + fmtNum(W) + " V",
              reason: "錯誤：直接將金屬功函數誤當成光電子最大動能。"
            }
          ],
          [
            "步驟 1：依愛因斯坦光電方程式 K_max = hf − W = " + fmtNum(ePh) + " − " + fmtNum(W) + " = " + fmtNum(kMax) + " eV。",
            "步驟 2：由 K_max = e V_s，得截止電壓 V_s = " + fmtNum(kMax) + " V。"
          ],
          "愛因斯坦光電方程式 K_max = e V_s = hf − W。",
          v + s + 1
        );
      }
    },
    {
      templateId: "p1-2-u3-g3",
      unitId: "p1-2-u3",
      difficulty: "advanced",
      isExtended: false,
      title: "氫原子激發態躍遷光譜線總數",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "p1-2-u3-g3";
        var nList = [4, 5, 6, 7, 8, 9];
        var n = nList[(v + s) % nList.length];
        var lines = (n * (n - 1)) / 2;
        var stem =
          "大量氫原子同時處於 n = " +
          n +
          " 的激發態，隨後自發向較低能階躍遷直至全部回到基態（n = 1）。請問在此過程中，最多可觀測到多少種不同頻率的發射光譜線？";
        return packQ(
          makeId(tid, v, s),
          "advanced",
          false,
          "參數題庫・原子躍遷光譜線",
          tid,
          stem,
          lines + " 種",
          "正確：任選兩個不同能階皆可產生一條譜線，總數為 C(" + n + ", 2) = " + n + "×" + (n - 1) + "/2 = " + lines + " 種。",
          [
            {
              text: (n - 1) + " 種",
              reason: "錯誤：只算了「單一個」氫原子逐階往下跳最多可發出的譜線數，忽略題目是「大量」氫原子。"
            },
            {
              text: (n * (n - 1)) + " 種",
              reason: "錯誤：誤算成排列數 P(" + n + ", 2)（忘記除以 2，發射只能由高能階往低能階）。"
            },
            {
              text: n + " 種",
              reason: "錯誤：將能階總數 n 直接當成躍遷譜線數目。"
            }
          ],
          [
            "步驟 1：大量氫原子可走遍所有可能的兩能階組合，且發射必由高能階躍遷至低能階。",
            "步驟 2：總譜線數等於從 " + n + " 個能階中任取 2 個的組合數：C(" + n + ", 2) = " + n + "×(" + n + "−1)/2 = " + lines + " 種。"
          ],
          "大量激發態原子躍遷光譜線總數為 C(n, 2) = n(n − 1)/2。",
          v + s + 2
        );
      }
    }
  ];

  var staticByUnit = {
    /* ========================================================================
       p1-1-u1 精選素養題 (6 題：A, B, C, D, A, B)
       ======================================================================== */
    "p1-1-u1": [
      {
        id: "phys-p1-1-u1-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養・SI 詞頭與微觀尺度",
        stem: "奈米醫學中常使用直徑約 100 nm 的脂質奈米粒子包覆 mRNA 藥物。已知氫原子直徑約為 0.1 nm，則該脂質奈米粒子的直徑約為氫原子直徑的幾倍？",
        options: [
          { label: "A", text: "10³ 倍" },
          { label: "B", text: "10² 倍" },
          { label: "C", text: "10⁴ 倍" },
          { label: "D", text: "10⁶ 倍" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：兩者單位皆為奈米（nm），可直接相除求倍率。",
            "步驟 2：100 nm ÷ 0.1 nm = 1000 = 10³ 倍。"
          ],
          conceptBasis: "數量級尺度比較與科學記號運算。",
          optionAnalysis: {
            A: "正確：100 / 0.1 = 1000 = 10³ 倍。",
            B: "錯誤：誤算成 100 / 1 = 10² 倍。",
            C: "錯誤：小數點多移一位，算成 10⁴ 倍。",
            D: "錯誤：誤將奈米（10⁻⁹）與微米（10⁻⁶）的差異重複計入。"
          }
        }
      },
      {
        id: "phys-p1-1-u1-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・因次檢核",
        stem: "愛因斯坦在 1905 年研究布朗運動時提出擴散係數 D 與時間 t、平均平方位移 ⟨x²⟩ 的關係式 ⟨x²⟩ = 2Dt。請問擴散係數 D 的 SI 單位應為何？",
        options: [
          { label: "A", text: "m/s" },
          { label: "B", text: "m²/s" },
          { label: "C", text: "m/s²" },
          { label: "D", text: "m²/s²" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：移項得 D = ⟨x²⟩ / (2t)。",
            "步驟 2：平均平方位移 ⟨x²⟩ 單位為 m²，時間 t 單位為 s，無因次常數 2 不影響單位。",
            "步驟 3：故 D 的 SI 單位為 m²/s。"
          ],
          conceptBasis: "利用因次齊次性反推未知物理常數之 SI 單位。",
          optionAnalysis: {
            A: "錯誤：m/s 是速率單位，漏掉了位移平方。",
            B: "正確：m² 除以 s 得 m²/s。",
            C: "錯誤：m/s² 是加速度單位，將平方誤放到時間上。",
            D: "錯誤：時間僅為一次方，不應平方。"
          }
        }
      },
      {
        id: "phys-p1-1-u1-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・有效數字運算",
        stem: "某生使用最小刻度為 0.1 cm 的直尺測量一矩形金屬片，測得長為 12.45 cm、寬為 3.20 cm。若依有效數字運算規則計算此金屬片面積，其合理記錄值為何？",
        options: [
          { label: "A", text: "39.84 cm²" },
          { label: "B", text: "40 cm²" },
          { label: "C", text: "39.8 cm²" },
          { label: "D", text: "39.840 cm²" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：判讀有效位數：12.45 為 4 位有效數字，3.20（小數尾零計入）為 3 位有效數字。",
            "步驟 2：先乘出精確值：12.45 × 3.20 = 39.84。",
            "步驟 3：乘法保留與最少有效位數相同（3 位），四捨五入得 39.8 cm²。"
          ],
          conceptBasis: "乘除法有效數字保留原則：取參與運算各數中最少有效位數。",
          optionAnalysis: {
            A: "錯誤：保留了 4 位有效數字，超出 3.20（3 位）的精確度。",
            B: "錯誤：僅保留 2 位有效數字，過度捨去精確資訊。",
            C: "正確：取 3 位有效數字得 39.8 cm²。",
            D: "錯誤：憑空補零造成 5 位有效數字的虛假精確度。"
          }
        }
      },
      {
        id: "phys-p1-1-u1-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測核心・四大基本交互作用",
        stem: "太陽核心進行氫核融合的第一步，是兩個質子結合轉變為一個氘核（含 1 質子、1 中子）、一個正子與一個微中子。此步驟中「質子轉變為中子」的關鍵過程，係由哪一種基本交互作用主導？",
        options: [
          { label: "A", text: "重力" },
          { label: "B", text: "電磁力" },
          { label: "C", text: "強力" },
          { label: "D", text: "弱力" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：質子（uud）轉變為中子（udd），本質上是一個上夸克（u）轉變為下夸克（d）。",
            "步驟 2：在自然界四大基本交互作用中，唯有「弱力」能改變夸克種類並伴隨微中子產生。"
          ],
          conceptBasis: "弱交互作用主導 β 衰變與恆星內部質子轉中子的核融合起始反應。",
          optionAnalysis: {
            A: "錯誤：重力僅提供恆星高溫高壓環境，無法改變粒子種類。",
            B: "錯誤：電磁力只造成質子間的靜電排斥，不能將質子變為中子。",
            C: "錯誤：強力負責束縛結合後的氘核，但不能改變夸克味（u → d）。",
            D: "正確：弱力是唯一能改變夸克種類並產生微中子的基本交互作用。"
          }
        }
      },
      {
        id: "phys-p1-1-u1-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "素養分析・SI 2019 新定義",
        stem: "2019 年國際度量衡大會將公斤（kg）改以普朗克常數 h = 6.62607015 × 10⁻³⁴ J·s 精準定義，正式淘汰實體鉑銥合金原器。若以 SI 基本單位表示，普朗克常數 h 的單位應為何？",
        options: [
          { label: "A", text: "kg·m²/s" },
          { label: "B", text: "kg·m²/s²" },
          { label: "C", text: "kg·m²/s³" },
          { label: "D", text: "kg·m/s" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：已知 1 J = 1 kg·m²/s²。",
            "步驟 2：普朗克常數單位為 J·s = (kg·m²/s²) · s = kg·m²/s。"
          ],
          conceptBasis: "以基本單位拆解普朗克常數（與角動量同因次）。",
          optionAnalysis: {
            A: "正確：(kg·m²/s²) × s = kg·m²/s。",
            B: "錯誤：kg·m²/s² 是能量（J）的單位，漏乘了時間 s。",
            C: "錯誤：kg·m²/s³ 是功率（J/s），把乘以 s 誤算成除以 s。",
            D: "錯誤：kg·m/s 是動量單位，長度少了一次方。"
          }
        }
      },
      {
        id: "phys-p1-1-u1-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "粒子物理・強子分類 [超綱延伸]",
        stem: "[超綱延伸] 粒子物理將由三個夸克組成的粒子稱為重子（如質子、中子），由一個夸克與一個反夸克組成的粒子稱為介子（如 π⁺ 介子由上夸克 u 與反下夸克 d̄ 組成）。已知 u 電荷 +2/3 e、d 電荷 −1/3 e，反粒子電荷與原粒子相反，則 π⁺ 介子與反質子（ūūđ）的電荷分別為何？",
        options: [
          { label: "A", text: "+1/3 e；+e" },
          { label: "B", text: "+e；−e" },
          { label: "C", text: "0；−e" },
          { label: "D", text: "+e；0" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：反下夸克 d̄ 的電荷為 +1/3 e，故 π⁺（u d̄）總電荷 = (+2/3 + 1/3)e = +e。",
            "步驟 2：反質子（ūūđ）總電荷 = (−2/3 − 2/3 + 1/3)e = −e。"
          ],
          conceptBasis: "[超綱延伸] 夸克與反夸克電荷疊加計算。",
          optionAnalysis: {
            A: "錯誤：未將反夸克電荷反號計算。",
            B: "正確：π⁺ 帶 +e 電荷，反質子帶 −e 電荷。",
            C: "錯誤：誤將 π⁺ 算成電中性（u 與 d̄ 相加為 +1 而非 0）。",
            D: "錯誤：反質子與質子電荷相反，應為 −e 而非 0。"
          }
        }
      }
    ],

    /* ========================================================================
       p1-1-u2 精選素養題 (6 題：C, D, A, B, C, D)
       ======================================================================== */
    "p1-1-u2": [
      {
        id: "phys-p1-1-u2-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養・反應時間與煞車安全距離",
        stem: "駕駛人以 20 m/s 的等速率行駛於高速公路上，看見前方突發狀況後，經歷 0.5 秒的「反應時間」（此期間仍維持等速）才踩下煞車，煞車後再滑行 40 m 停下。請問從看見狀況到完全靜止的總停車距離為多少公尺？",
        options: [
          { label: "A", text: "40 m" },
          { label: "B", text: "45 m" },
          { label: "C", text: "50 m" },
          { label: "D", text: "60 m" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：反應距離 d_反 = v₀ · t_反 = 20 × 0.5 = 10 m。",
            "步驟 2：總停車距離 = 反應距離 ＋ 煞車距離 = 10 + 40 = 50 m。"
          ],
          conceptBasis: "總停車距離 = 等速反應距離 ＋ 等減速煞車距離。",
          optionAnalysis: {
            A: "錯誤：漏算反應時間 0.5 秒內滑行的 10 m。",
            B: "錯誤：反應距離誤算成 5 m。",
            C: "正確：10 m + 40 m = 50 m。",
            D: "錯誤：誤將反應時間算成 1 秒（多加了 10 m）。"
          }
        }
      },
      {
        id: "phys-p1-1-u2-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・打點計時器分析",
        stem: "以頻率 10 Hz（每 0.1 秒打一點）的打點計時器記錄滑車的直線運動，測得紙帶上相鄰兩點間距依序為 2.0 cm、4.0 cm、6.0 cm、8.0 cm。請問滑車的加速度大小為多少 m/s²？",
        options: [
          { label: "A", text: "0.2 m/s²" },
          { label: "B", text: "20 m/s²" },
          { label: "C", text: "0.4 m/s²" },
          { label: "D", text: "2.0 m/s²" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：相鄰相等時間間隔 T = 0.1 s 內的位移差為定值 Δx = 2.0 cm = 0.02 m。",
            "步驟 2：依等加速度公式 Δx = a T²，得 a = Δx / T² = 0.02 / (0.1)² = 0.02 / 0.01 = 2.0 m/s²。"
          ],
          conceptBasis: "打點計時器等加速度判別式 Δx = a T²（注意 cm 轉 m）。",
          optionAnalysis: {
            A: "錯誤：忘記將時間間隔 T = 0.1 s 平方，算成 0.02 / 0.1 = 0.2。",
            B: "錯誤：單位換算錯誤，少除以 10 或 cm 換 m 失誤。",
            C: "錯誤：誤把第一段平均速度當成加速度。",
            D: "正確：0.02 / 0.01 = 2.0 m/s²。"
          }
        }
      },
      {
        id: "phys-p1-1-u2-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・人造衛星微重力環境",
        stem: "國際太空站（ISS）在距地表約 400 km 的軌道上繞地球運行，太空人在艙內看起來完全飄浮（失重）。關於此現象的物理原因，下列敘述何者正確？",
        options: [
          { label: "A", text: "太空站與太空人仍受強大的地球萬有引力，因兩者以相同向心加速度同步自由下墜而呈失重" },
          { label: "B", text: "400 km 高空已完全脫離地球萬有引力範圍，地球對太空人的引力為零" },
          { label: "C", text: "太空站內為真空環境，缺乏空氣浮力與大氣壓力才使人飄浮" },
          { label: "D", text: "太空人所受地球重力與太陽重力恰好大小相等、方向相反互相抵銷" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：地球半徑約 6400 km，400 km 高空處重力加速度仍有地表的 (6400/6800)² ≈ 89%，絕非為零。",
            "步驟 2：萬有引力充當圓周運動向心力，太空站與太空人以相同加速度向地心「持續自由落體」，彼此間無正向力（N = 0），故呈現完全失重。"
          ],
          conceptBasis: "圓軌道衛星之失重本質為「同步自由落體」，並非無重力。",
          optionAnalysis: {
            A: "正確：400 km 高空重力約為地表的 89%，失重源於同步向心自由下墜。",
            B: "錯誤：地球萬有引力為長程力，400 km 處仍有將近九成的地表重力。",
            C: "錯誤：太空站內有維持與地表相當的 1 大氣壓空氣，且飄浮與空氣無關。",
            D: "錯誤：太陽對太空人的引力極微，並非抵銷地球重力的原因。"
          }
        }
      },
      {
        id: "phys-p1-1-u2-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・走路與車輪的摩擦力方向",
        stem: "當一位跑者在水平跑道上「向前加速起跑」且腳底未發生打滑時，關於地面施予跑者鞋底的摩擦力類型與方向，下列何者正確？",
        options: [
          { label: "A", text: "動摩擦力，方向向後" },
          { label: "B", text: "靜摩擦力，方向向前" },
          { label: "C", text: "靜摩擦力，方向向後" },
          { label: "D", text: "動摩擦力，方向向前" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：鞋底與地面「未發生打滑（無相對滑動）」，故屬於「靜摩擦力」。",
            "步驟 2：跑者腳掌向後蹬地，依牛頓第三定律，地面施予鞋底的靜摩擦力方向「向前」，正是推動跑者向前加速的淨外力。"
          ],
          conceptBasis: "摩擦力阻礙「相對滑動趨勢」，但不一定阻礙物體前進（靜摩擦可作為前進動力）。",
          optionAnalysis: {
            A: "錯誤：未打滑屬靜摩擦，且向後的力無法使人向前加速。",
            B: "正確：腳向後蹬、無相對滑動，地面給鞋底向前的靜摩擦力提供加速動力。",
            C: "錯誤：方向判斷相反；若摩擦力向後跑者將無法向前起跑。",
            D: "錯誤：未打滑時鞋底與地面接觸點瞬時相對靜止，屬靜摩擦力。"
          }
        }
      },
      {
        id: "phys-p1-1-u2-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "實驗探究・F-a 實驗圖線截距解讀",
        stem: "某生進行牛頓第二定律實驗，以水平拉力 F 拉動粗糙桌面上的木塊，並繪出加速度 a 對拉力 F 的關係圖，發現圖線未通過原點，而在橫軸（F 軸）上有正向截距 F₀ = 4 N，斜率為 0.5 kg⁻¹。請問此木塊的質量 m 與所受動摩擦力 f_k 分別為何？",
        options: [
          { label: "A", text: "m = 0.5 kg；f_k = 4 N" },
          { label: "B", text: "m = 2 kg；f_k = 2 N" },
          { label: "C", text: "m = 2 kg；f_k = 4 N" },
          { label: "D", text: "m = 4 kg；f_k = 2 N" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：列牛頓第二定律：F − f_k = ma ⇒ a = (1/m) F − (f_k / m)。",
            "步驟 2：斜率 1/m = 0.5 kg⁻¹ ⇒ 質量 m = 1 / 0.5 = 2 kg。",
            "步驟 3：當 a = 0 時，F 軸截距即等於動摩擦力 f_k = F₀ = 4 N。"
          ],
          conceptBasis: "由線性關係 a = (1/m)F − f_k/m 判讀斜率與截距物理意義。",
          optionAnalysis: {
            A: "錯誤：將斜率 1/m = 0.5 直接誤當成質量 m。",
            B: "錯誤：把縱軸截距大小 f_k/m = 2 誤當成動摩擦力。",
            C: "正確：m = 1/0.5 = 2 kg，橫軸截距 F₀ = f_k = 4 N。",
            D: "錯誤：將橫軸截距與斜率倒數完全混淆。"
          }
        }
      },
      {
        id: "phys-p1-1-u2-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "相對運動・雨滴斜落角度 [超綱延伸]",
        stem: "[超綱延伸] 無風時雨滴以 10 m/s 鉛直等速落下。若某人以 10 m/s 的水平速率向東奔跑，則在此跑者看來，雨滴相對於自己的速度方向與速率分別為何？",
        options: [
          { label: "A", text: "朝東偏下 45°；10√2 m/s" },
          { label: "B", text: "朝西偏下 45°；20 m/s" },
          { label: "C", text: "朝鉛直正下方；10 m/s" },
          { label: "D", text: "朝西偏下 45°；10√2 m/s" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：相對速度公式 v_雨對人 = v_雨 − v_人 = (10 向下) + (10 向西)。",
            "步驟 2：兩分量大小皆為 10 m/s 且互相垂直，故合速度方向為「朝西偏下 45°」。",
            "步驟 3：相對速率 = √(10² + 10²) = 10√2 m/s。"
          ],
          conceptBasis: "[超綱延伸] 伽利略二維相對速度向量減法 v_AB = v_A − v_B。",
          optionAnalysis: {
            A: "錯誤：相對速度方向加錯符號，跑者向東跑會覺得雨滴從前方迎面（向西）斜打過來。",
            B: "錯誤：兩垂直向量合成須用畢氏定理，不可直接算術相加 10 + 10 = 20。",
            C: "錯誤：忽略跑者自身的水平速度。",
            D: "正確：向西 10 m/s 與向下 10 m/s 合成，為朝西偏下 45°、速率 10√2 m/s。"
          }
        }
      }
    ],

    /* ========================================================================
       p1-1-u3 精選素養題 (6 題：A, B, C, D, A, B)
       ======================================================================== */
    "p1-1-u3": [
      {
        id: "phys-p1-1-u3-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・無線充電與電磁感應",
        stem: "智慧型手機的無線充電盤（Qi 標準）內含通有交流電的發射線圈，手機背蓋內則有接收線圈。請問無線充電盤能將電能隔空傳給手機，主要應用了哪一項物理原理？",
        options: [
          { label: "A", text: "法拉第電磁感應定律" },
          { label: "B", text: "靜電感應起電" },
          { label: "C", text: "萬有引力定律" },
          { label: "D", text: "庫侖靜電力吸引" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：充電盤發射線圈通入高頻交流電，產生隨時間快速變化的磁場。",
            "步驟 2：手機接收線圈內的磁通量隨之變化，依「法拉第電磁感應定律」感應出交流電動勢，再經整流為手機電池充電。"
          ],
          conceptBasis: "電磁感應（變動磁通量生感應電流）於無線充電、悠遊卡感應之應用。",
          optionAnalysis: {
            A: "正確：發射端交流電生交變磁場，接收線圈因磁通量變化感應生電。",
            B: "錯誤：靜電感應僅造成導體電荷重新分布，無法持續傳輸充電功率。",
            C: "錯誤：萬有引力與電磁能量傳輸無關。",
            D: "錯誤：庫侖靜電力無法透過磁場耦合持續發電。"
          }
        }
      },
      {
        id: "phys-p1-1-u3-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・微波爐與電磁波譜",
        stem: "家用微波爐利用頻率約 2.45 GHz（1 GHz = 10⁹ Hz）的微波使食物中的水分子高頻旋轉摩擦生熱。請問此微波的波長約落在下列哪一個範圍？（c = 3.0 × 10⁸ m/s）",
        options: [
          { label: "A", text: "約 1.2 mm" },
          { label: "B", text: "約 12 cm" },
          { label: "C", text: "約 1.2 m" },
          { label: "D", text: "約 120 m" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：套用 λ = c / f = (3.0 × 10⁸) / (2.45 × 10⁹)。",
            "步驟 2：計算得 λ ≈ 0.122 m = 12.2 cm，約為 12 cm。"
          ],
          conceptBasis: "電磁波 c = fλ 與 GHz（10⁹ Hz）單位換算。",
          optionAnalysis: {
            A: "錯誤：小數點差了兩位（1.2 mm 為 0.0012 m）。",
            B: "正確：3.0 / 24.5 ≈ 0.122 m ≈ 12 cm。",
            C: "錯誤：少除了 10 倍。",
            D: "錯誤：將 GHz（10⁹）誤當成 MHz（10⁶）。"
          }
        }
      },
      {
        id: "phys-p1-1-u3-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・渦電流與磁煞車",
        stem: "在實驗室中，將一顆強力釹鐵硼磁鐵分別從相同高度自由落下穿過長度、管徑皆相同的「塑膠管」與「厚壁無縫銅管」。實驗結果會觀察到下列何種現象？",
        options: [
          { label: "A", text: "銅管無磁性，故磁鐵在兩管中同時著地" },
          { label: "B", text: "磁鐵會被銅管強力吸引，在銅管中比在塑膠管中更快著地" },
          { label: "C", text: "磁鐵在銅管內感應出渦電流並受向上磁阻力，故在銅管中明顯較慢著地" },
          { label: "D", text: "塑膠管靜電較強，故磁鐵在塑膠管中較慢著地" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：銅雖非鐵磁性物質（不會直接被靜止磁鐵吸引），但銅是優良導體。",
            "步驟 2：磁鐵下落過程使銅管各截面的磁通量劇烈變化，在銅管壁感應出環形「渦電流」。",
            "步驟 3：依冷次定律，渦電流產生的磁場恆抵抗磁鐵下落（形成向上磁阻力），使磁鐵緩慢等速滑落。"
          ],
          conceptBasis: "法拉第電磁感應、冷次定律與渦電流磁煞車效應。",
          optionAnalysis: {
            A: "錯誤：雖銅不具鐵磁性，但磁鐵「運動中」會感應渦電流產生磁阻力。",
            B: "錯誤：冷次定律必為抵抗運動而非加速吸引。",
            C: "正確：銅管感應渦電流抵抗磁鐵下落，故明顯較慢著地。",
            D: "錯誤：塑膠為絕緣體無法產生渦電流，磁鐵在其中近乎自由落體。"
          }
        }
      },
      {
        id: "phys-p1-1-u3-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・接觸起電與電荷平分",
        stem: "有兩個材質與大小完全相同的金屬球甲、乙，分別固定於絕緣支架上。已知甲球原帶電量 +8 μC、乙球原帶電量 −2 μC。若將兩球互相接觸後再分開至原距離 r，則分開後兩球間的靜電力變為原本的幾倍？",
        options: [
          { label: "A", text: "1 倍（不變）" },
          { label: "B", text: "3 / 4 倍" },
          { label: "C", text: "3 / 8 倍" },
          { label: "D", text: "9 / 16 倍" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：接觸前電量乘積大小 |q₁ q₂| = |(+8)(−2)| = 16。",
            "步驟 2：兩相同金屬球接觸時總電荷守恆且平分：q′ = (+8 − 2) / 2 = +3 μC（各帶 +3 μC）。",
            "步驟 3：接觸後電量乘積大小 |q′ · q′| = 3 × 3 = 9；距離不變故靜電力變為原來的 9/16 倍（且由相吸變相斥）。"
          ],
          conceptBasis: "電荷守恆定律、相同導體接觸平分電荷與庫侖定律比例。",
          optionAnalysis: {
            A: "錯誤：接觸後電荷中和並重新分配，乘積已由 16 變為 9。",
            B: "錯誤：忘記兩球各帶 3 μC 須相乘（3² = 9）。",
            C: "錯誤：將總電荷誤算或分母誤代。",
            D: "正確：新乘積 3×3 = 9，原乘積 8×2 = 16，故倍率為 9/16。"
          }
        }
      },
      {
        id: "phys-p1-1-u3-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "素養分析・變壓器誤接直流電",
        stem: "某同學在實驗室將一匝數比 N₁ : N₂ = 1 : 5 的理想變壓器原線圈，誤接至一個「12 V 穩定直流電瓶」上。待開關接通數秒電流穩定後，以伏特計量測副線圈兩端的輸出電壓，讀數最接近何者？",
        options: [
          { label: "A", text: "0 V" },
          { label: "B", text: "60 V" },
          { label: "C", text: "2.4 V" },
          { label: "D", text: "12 V" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：變壓器運作仰賴原線圈電流變化導致鐵芯磁通量隨時間改變（ε = −N ΔΦ/Δt）。",
            "步驟 2：穩定直流電產生的是「固定不變」的恆定磁場（ΔΦ/Δt = 0），因此副線圈無法感應出任何電動勢，輸出電壓為 0 V。"
          ],
          conceptBasis: "變壓器僅適用於交流電，穩定直流電無磁通變化故無輸出。",
          optionAnalysis: {
            A: "正確：穩定直流電無磁通量變化，副線圈感應電壓為 0 V。",
            B: "錯誤：60 V 僅在輸入 12 V「交流電」時才會出現。",
            C: "錯誤：誤當成交流降壓計算。",
            D: "錯誤：原副線圈電性絕緣，直流電壓無法直接導通至副線圈。"
          }
        }
      },
      {
        id: "phys-p1-1-u3-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "帶電粒子在磁場中偏轉 [超綱延伸]",
        stem: "[超綱延伸] 質譜儀常利用均勻磁場分離不同質荷比的帶電離子。若一帶正電粒子以速率 v 垂直射入均勻磁場 B 中，僅受磁力作用作等速圓周運動。若將該粒子的入射速率加倍（變為 2v），則其迴轉圓軌道半徑將變為原來的幾倍？",
        options: [
          { label: "A", text: "4 倍" },
          { label: "B", text: "2 倍" },
          { label: "C", text: "1 / 2 倍" },
          { label: "D", text: "不變（1 倍）" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：磁力提供向心力：qvB = mv² / R。",
            "步驟 2：移項解得軌道半徑 R = mv / (qB)，與速率 v 成正比。",
            "步驟 3：故速率變為 2v 時，軌道半徑變為原來的 2 倍。"
          ],
          conceptBasis: "[超綱延伸] 帶電粒子在均勻磁場中作圓周運動半徑 R = mv/(qB)。",
          optionAnalysis: {
            A: "錯誤：忘記等式左側 qvB 中也有一次方 v 可與右側 v² 約分。",
            B: "正確：R = mv/(qB) ∝ v，速率加倍則半徑加倍。",
            C: "錯誤：把正比關係誤當成反比。",
            D: "錯誤：不變的是迴轉週期 T = 2πm/(qB)，而非軌道半徑 R。"
          }
        }
      }
    ],
    /* ========================================================================
       p1-2-u1 精選素養題 (6 題：C, D, A, B, C, D)
       ======================================================================== */
    "p1-2-u1": [
      {
        id: "phys-p1-2-u1-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・水力發電能量轉換",
        stem: "德基水庫水力發電廠的蓄水面與渦輪發電機之間落差為 150 m。若每秒有 2000 kg 的水流下衝擊渦輪，且發電系統的總能量轉換效率為 80%（取 g = 10 m/s²），請問此發電機的輸出電功率為多少瓦特？",
        options: [
          { label: "A", text: "3.0 × 10⁶ W" },
          { label: "B", text: "2.4 × 10⁵ W" },
          { label: "C", text: "2.4 × 10⁶ W" },
          { label: "D", text: "3.75 × 10⁶ W" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：每秒水流減少的重力位能（輸入功率）P_入 = (m/t)gh = 2000 × 10 × 150 = 3.0 × 10⁶ W。",
            "步驟 2：乘上發電效率 80% 得輸出電功率 P_出 = 3.0 × 10⁶ × 0.8 = 2.4 × 10⁶ W。"
          ],
          conceptBasis: "水力發電功率計算 P_出 = η · (m/t)gh。",
          optionAnalysis: {
            A: "錯誤：3.0 × 10⁶ W 是未乘 80% 效率的理想輸入功率。",
            B: "錯誤：次方少算一位（差 10 倍）。",
            C: "正確：2000 × 10 × 150 × 0.8 = 2.4 × 10⁶ W。",
            D: "錯誤：誤將輸入功率除以 0.8 而非乘以 0.8。"
          }
        }
      },
      {
        id: "phys-p1-2-u1-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・汽車超速與煞車動能",
        stem: "同一輛汽車在相同乾燥路面上緊急煞車時，輪胎與地面的動摩擦力大小為定值。若汽車行駛速率從 50 km/h 超速提高至 100 km/h（速率變為 2 倍），請問其緊急煞車滑行距離將變為原來的幾倍？",
        options: [
          { label: "A", text: "√2 倍" },
          { label: "B", text: "2 倍" },
          { label: "C", text: "8 倍" },
          { label: "D", text: "4 倍" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：依功能定理，動摩擦力作負功消耗全部動能：f_k · d = (1/2)mv²。",
            "步驟 2：在質量 m 與動摩擦力 f_k 固定下，煞車距離 d ∝ v²。",
            "步驟 3：速率變為 2 倍，煞車距離變為 2² = 4 倍。"
          ],
          conceptBasis: "功能定理推導煞車距離與速率平方成正比（d ∝ v²）。",
          optionAnalysis: {
            A: "錯誤：將平方關係誤開根號。",
            B: "錯誤：誤以為煞車距離僅與速率成一次方正比。",
            C: "錯誤：誤當成速率三次方關係。",
            D: "正確：動能與速率平方成正比，速率 2 倍則煞車距離 4 倍。"
          }
        }
      },
      {
        id: "phys-p1-2-u1-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測精選・單擺力學能守恆",
        stem: "一擺長 L = 1.8 m 的單擺，擺錘質量 0.5 kg，自擺線與鉛直線夾角 60° 處由靜止釋放（cos 60° = 0.5，取 g = 10 m/s²，忽略空氣阻力）。請問擺錘擺至最低點時的速率約為何？",
        options: [
          { label: "A", text: "3√2 m/s" },
          { label: "B", text: "6 m/s" },
          { label: "C", text: "3 m/s" },
          { label: "D", text: "9 m/s" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：擺錘釋放點相對於最低點的高度差 Δh = L(1 − cos 60°) = 1.8 × (1 − 0.5) = 0.9 m。",
            "步驟 2：繩張力恆垂直於速度作零功，故力學能守恆：(1/2)mv² = mgΔh ⇒ v = √(2gΔh)。",
            "步驟 3：代入得 v = √(2 × 10 × 0.9) = √18 = 3√2 m/s。"
          ],
          conceptBasis: "單擺幾何高度差 Δh = L(1 − cosθ) 與力學能守恆。",
          optionAnalysis: {
            A: "正確：Δh = 0.9 m，v = √(2 × 10 × 0.9) = 3√2 m/s。",
            B: "錯誤：誤把整段擺長 1.8 m 當作高度差，算出 √36 = 6 m/s。",
            C: "錯誤：公式漏乘 2，算出 √9 = 3 m/s。",
            D: "錯誤：忘記開平方根或算錯數值。"
          }
        }
      },
      {
        id: "phys-p1-2-u1-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "能源素養・太陽核融合質量虧損",
        stem: "太陽每秒向外輻射約 3.6 × 10²⁶ J 的巨大能量，全數來自核心氫核融合的質量虧損（c = 3.0 × 10⁸ m/s）。請問太陽「每秒鐘」因發光發熱而減少的質量約為多少公斤？",
        options: [
          { label: "A", text: "1.2 × 10¹⁸ kg" },
          { label: "B", text: "4.0 × 10⁹ kg" },
          { label: "C", text: "4.0 × 10¹⁰ kg" },
          { label: "D", text: "1.2 × 10¹⁰ kg" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：由 ΔE = Δm · c² 移項得 Δm = ΔE / c²。",
            "步驟 2：代入 ΔE = 3.6 × 10²⁶ J、c² = 9.0 × 10¹⁶ m²/s²。",
            "步驟 3：Δm = (3.6 × 10²⁶) / (9.0 × 10¹⁶) = 0.4 × 10¹⁰ = 4.0 × 10⁹ kg（每秒約 400 萬公噸）。"
          ],
          conceptBasis: "質能互換公式反推質量虧損 Δm = ΔE / c²。",
          optionAnalysis: {
            A: "錯誤：忘記將光速 c 平方，直接除以 3.0 × 10⁸。",
            B: "正確：3.6×10²⁶ ÷ 9.0×10¹⁶ = 4.0 × 10⁹ kg。",
            C: "錯誤：小數點多算一位（0.4 × 10¹⁰ 應為 4.0 × 10⁹）。",
            D: "錯誤：把 3.6 ÷ 9 誤算成 3.6 ÷ 3 = 1.2。"
          }
        }
      },
      {
        id: "phys-p1-2-u1-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "實驗探究・F-x 圖變力作功",
        stem: "一質點沿 x 軸直線運動，所受水平合力 F 隨位置 x 變化如下：在 x = 0 至 4 m 區間內，合力由 0 N 均勻線性增加至 10 N；在 x = 4 m 至 8 m 區間內，合力維持 10 N 定值。請問質點從 x = 0 移動至 x = 8 m 的過程中，此合力總共作功多少焦耳？",
        options: [
          { label: "A", text: "40 J" },
          { label: "B", text: "80 J" },
          { label: "C", text: "60 J" },
          { label: "D", text: "50 J" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：變力作功等於 F-x 圖與 x 軸所圍的面積。",
            "步驟 2：前段 0→4 m 為三角形面積：W₁ = (1/2) × 4 × 10 = 20 J。",
            "步驟 3：後段 4→8 m 為矩形面積：W₂ = 4 × 10 = 40 J；總功 W = 20 + 40 = 60 J。"
          ],
          conceptBasis: "F-x 圖線下方所圍幾何面積即為變力所作的功。",
          optionAnalysis: {
            A: "錯誤：漏算前段三角形作功 20 J，只算了後段矩形 40 J。",
            B: "錯誤：把前段線性增加的力也誤當成 10 N 定力，算成 8 × 10 = 80 J。",
            C: "正確：三角形 20 J ＋ 矩形 40 J ＝ 60 J。",
            D: "錯誤：梯形上下底或寬度計算錯誤。"
          }
        }
      },
      {
        id: "phys-p1-2-u1-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "彈簧鉛直懸掛與能量守恆 [超綱延伸]",
        stem: "[超綱延伸] 一條原長不計質量的輕彈簧（力常數 k = 100 N/m）上端固定於天花板，下端掛上質量 1 kg 的重物後，從「彈簧原長處由靜止釋放」自由下落（取 g = 10 m/s²）。請問重物下降至最低點時，彈簧的最大伸長量 x_max 為多少公尺？",
        options: [
          { label: "A", text: "0.1 m" },
          { label: "B", text: "0.4 m" },
          { label: "C", text: "0.15 m" },
          { label: "D", text: "0.2 m" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：在最低點瞬間速率為 0（初、末動能皆為 0），重力位能減少量全轉為彈力位能。",
            "步驟 2：列力學能守恆：mg x_max = (1/2) k x_max² ⇒ x_max = 2mg / k。",
            "步驟 3：代入 m = 1 kg、g = 10 m/s²、k = 100 N/m，得 x_max = 20 / 100 = 0.2 m（為靜力平衡伸長量 0.1 m 的 2 倍）。"
          ],
          conceptBasis: "[超綱延伸] 鉛直彈簧由原長靜止釋放之最大伸長量 x_max = 2mg/k（靜平衡位置為振幅中心）。",
          optionAnalysis: {
            A: "錯誤：0.1 m 是靜力平衡伸長量（mg = kx），該處速率最大，物體會因慣性繼續下衝至 0.2 m。",
            B: "錯誤：係數誤算多乘 2 倍。",
            C: "錯誤：未正確列能量守恆方程式。",
            D: "正確：mg x_max = (1/2)k x_max² ⇒ x_max = 2mg/k = 0.2 m。"
          }
        }
      }
    ],

    /* ========================================================================
       p1-2-u2 精選素養題 (6 題：A, B, C, D, C, D)
       ======================================================================== */
    "p1-2-u2": [
      {
        id: "phys-p1-2-u2-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・海陸風與比熱差異",
        stem: "台灣沿海地區白晝常吹海風（由海面吹向陸地），夜晚則轉吹陸風（由陸地吹向海面）。形成白天海風的關鍵物理原因為何？",
        options: [
          { label: "A", text: "陸地砂石比熱遠小於海水，白天日照後陸地升溫快、熱空氣上升形成低壓，海面冷空氣流向陸地" },
          { label: "B", text: "海水比熱遠小於陸地，白天海水升溫快使海面空氣上升形成海風" },
          { label: "C", text: "白天海水受熱蒸發膨脹，直接以熱傳導推動空氣吹向陸地" },
          { label: "D", text: "海陸風完全由月球萬有引力潮汐造成，與比熱無關" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：水的比熱約為砂石陸地的 4~5 倍，吸收相同太陽輻射時，陸地溫度上升遠快於海水。",
            "步驟 2：白天陸地上方空氣受熱密度變小上升形成局部低壓，海面較冷空氣補充流向陸地，形成「海風」（熱對流循環）。"
          ],
          conceptBasis: "比熱差異（ΔT = Q/(ms)）結合空氣熱對流機制。",
          optionAnalysis: {
            A: "正確：陸地比熱小升溫快、氣流上升，海面冷空氣水平流入形成白天海風。",
            B: "錯誤：水的比熱「大於」而非小於陸地砂石。",
            C: "錯誤：空氣流動屬於大規模熱對流，非熱傳導。",
            D: "錯誤：海陸風源於日夜溫差與熱對流，與月球潮汐無關。"
          }
        }
      },
      {
        id: "phys-p1-2-u2-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究・電熱器功率與比熱量測",
        stem: "使用一個標示 420 W 的電熱棒對 500 g、初溫 20°C 的純水加熱 100 秒（已知水比熱 4200 J/(kg·°C)，且無熱量散失）。請問 100 秒後這杯水的溫度將升高至多少 °C？",
        options: [
          { label: "A", text: "20°C" },
          { label: "B", text: "40°C" },
          { label: "C", text: "30°C" },
          { label: "D", text: "60°C" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：電熱棒提供總電能（轉為熱能）Q = P t = 420 × 100 = 42000 J。",
            "步驟 2：水的質量 m = 500 g = 0.5 kg，由 Q = msΔT 得 42000 = 0.5 × 4200 × ΔT。",
            "步驟 3：解得溫升 ΔT = 42000 / 2100 = 20°C，故末溫 = 20 + 20 = 40°C。"
          ],
          conceptBasis: "電熱功轉熱能 Pt = msΔT（注意單位統一為 J 與 kg）。",
          optionAnalysis: {
            A: "錯誤：20°C 是「溫度變化量 ΔT」，忘記加上初溫 20°C。",
            B: "正確：溫升 20°C，末溫為 20 + 20 = 40°C。",
            C: "錯誤：把水質量誤當成 1 kg 算出溫升 10°C。",
            D: "錯誤：將 0.5 kg 誤算成 0.25 kg 導致溫升多倍。"
          }
        }
      },
      {
        id: "phys-p1-2-u2-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養・100°C 水蒸氣燙傷機制",
        stem: "在廚房被 100°C 的水蒸氣噴到皮膚，往往比被同質量的 100°C 沸水潑到造成更嚴重的燙傷。最主要的物理原因為何？",
        options: [
          { label: "A", text: "100°C 水蒸氣的溫度比 100°C 沸水更高" },
          { label: "B", text: "水蒸氣的比熱大於液態水" },
          { label: "C", text: "水蒸氣在皮膚表面凝結為 100°C 液態水時，會先釋出高達 540 cal/g 的凝結潛熱" },
          { label: "D", text: "水蒸氣分子體積大於液態水分子" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：100°C 水蒸氣與 100°C 沸水溫度完全相同。",
            "步驟 2：但水蒸氣接觸較低溫皮膚時，會先發生「氣→液」相變，每公克額外放出 540 cal 的巨額潛熱（相當於讓同質量水降溫 540°C 的熱量），再繼續降溫放熱，故燙傷嚴重得多。"
          ],
          conceptBasis: "水的汽化／凝結潛熱（L_v = 540 cal/g）極大。",
          optionAnalysis: {
            A: "錯誤：兩者皆為 100°C，溫度相同。",
            B: "錯誤：水蒸氣比熱約 0.48 cal/(g·°C)，實際上比液態水（1.0）更小。",
            C: "正確：氣體凝結為液體過程額外釋放 540 cal/g 潛熱，大幅加重組織灼傷。",
            D: "錯誤：相變僅改變分子間距，單一水分子本身大小不變。"
          }
        }
      },
      {
        id: "phys-p1-2-u2-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・熱力學第一定律氣體膨脹",
        stem: "密閉氣缸內的理想氣體吸收了 600 J 的熱量，同時推動活塞向外膨脹對外作功 250 J。請問此過程中氣體內能的變化量 ΔU 與氣體溫度的變化情形為何？",
        options: [
          { label: "A", text: "內能增加 850 J，溫度升高" },
          { label: "B", text: "內能減少 350 J，溫度降低" },
          { label: "C", text: "內能減少 850 J，溫度降低" },
          { label: "D", text: "內能增加 350 J，溫度升高" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：套用熱力學第一定律 ΔU = Q − W。",
            "步驟 2：吸熱 Q = +600 J、對外作功 W = +250 J，故 ΔU = 600 − 250 = +350 J。",
            "步驟 3：理想氣體內能僅與絕對溫度正相關，內能增加代表溫度升高。"
          ],
          conceptBasis: "熱力學第一定律 ΔU = Q − W 與理想氣體內能和溫度的關係。",
          optionAnalysis: {
            A: "錯誤：對外作功消耗內能應相減而非相加（600 + 250 = 850 為誤算）。",
            B: "錯誤：正負號判斷顛倒，吸熱大於對外作功，內能應增加。",
            C: "錯誤：數值與正負號皆誤。",
            D: "正確：ΔU = 600 − 250 = +350 J，內能增加故溫度升高。"
          }
        }
      },
      {
        id: "phys-p1-2-u2-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "實驗圖表・兩物質加熱 T-t 圖斜率比較",
        stem: "使用完全相同的穩定熱源，分別對質量相等的甲、乙兩種液體加熱（皆未達沸點）。繪出溫度 T 對加熱時間 t 的關係圖，發現甲直線的斜率是乙直線斜率的 2 倍。請問甲液體的比熱 s甲 與乙液體的比熱 s乙 之比值 s甲 : s乙 為何？",
        options: [
          { label: "A", text: "2 : 1" },
          { label: "B", text: "4 : 1" },
          { label: "C", text: "1 : 2" },
          { label: "D", text: "1 : 1" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：熱源功率 P 相同，故吸熱 Q = Pt = msΔT ⇒ ΔT / t = P / (ms)。",
            "步驟 2：T-t 圖斜率即為 ΔT / t = P / (ms)，在 P 與 m 相同下，斜率與比熱 s 成「反比」。",
            "步驟 3：甲斜率為乙的 2 倍，代表甲升溫快、比熱較小，故 s甲 : s乙 = 1 : 2。"
          ],
          conceptBasis: "T-t 加熱圖斜率 = P/(ms)，斜率越大表示比熱越小。",
          optionAnalysis: {
            A: "錯誤：將斜率與比熱誤當成正比關係。",
            B: "錯誤：並無平方關係。",
            C: "正確：同熱源同質量下，斜率與比熱成反比，故 s甲 : s乙 = 1 : 2。",
            D: "錯誤：斜率不同即代表兩液體比熱必不相同。"
          }
        }
      },
      {
        id: "phys-p1-2-u2-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "微觀熱學・分子方均根速率比 [超綱延伸]",
        stem: "[超綱延伸] 在相同溫度下，密閉容器內同時存在氫氣（H₂，分子量 2）與氧氣（O₂，分子量 32）。已知理想氣體分子平均動能 (1/2)m v_rms² = (3/2)k_B T，請問氫分子與氧分子的方均根速率比值 v_rms(H₂) : v_rms(O₂) 為何？",
        options: [
          { label: "A", text: "16 : 1" },
          { label: "B", text: "1 : 4" },
          { label: "C", text: "1 : 1" },
          { label: "D", text: "4 : 1" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：同溫下兩種氣體分子平均動能相等：(1/2)m₁ v₁² = (1/2)m₂ v₂²。",
            "步驟 2：移項得 v₁ / v₂ = √(m₂ / m₁) = √(32 / 2) = √16 = 4。",
            "步驟 3：故氫分子方均根速率為氧分子的 4 倍（4 : 1）。"
          ],
          conceptBasis: "[超綱延伸] 同溫下氣體分子方均根速率與分子量平方根成反比（v_rms ∝ 1/√M）。",
          optionAnalysis: {
            A: "錯誤：忘記開平方根，直接拿 32 / 2 = 16。",
            B: "錯誤：將比例顛倒，較輕的氫分子速率應較快。",
            C: "錯誤：相等的是「平均動能」，不是「方均根速率」。",
            D: "正確：√(32 / 2) = 4，即 4 : 1。"
          }
        }
      }
    ],

    /* ========================================================================
       p1-2-u3 精選素養題 (6 題：A, B, C, D, A, B)
       ======================================================================== */
    "p1-2-u3": [
      {
        id: "phys-p1-2-u3-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養・太陽能電池與防曬紫外線",
        stem: "強烈陽光下的紫外線（UV）容易曬傷皮膚並破壞 DNA，但強度更高的紅外線或紅光卻不會打斷 DNA 化學鍵。若以光量子論解釋，最根本的原因為何？",
        options: [
          { label: "A", text: "紫外線頻率較高，單一光子的能量 hf 較大，足以打斷生物分子的化學鍵" },
          { label: "B", text: "紫外線在真空中的傳播速率遠快於紅外線" },
          { label: "C", text: "紫外線的波長比紅外線長，穿透力更強" },
          { label: "D", text: "紅外線不是電磁波，不具有粒子性" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：單一光子能量 E = hf = hc/λ，頻率越高、波長越短，單光子能量越大。",
            "步驟 2：紫外線頻率高於可見光與紅外線，其單光子能量（約 3.1~10 eV）足以破壞有機分子化學鍵，故具生物傷害性。"
          ],
          conceptBasis: "光子能量量子化 E = hf（能否破壞化學鍵取決於單光子能量而非總亮度）。",
          optionAnalysis: {
            A: "正確：紫外線頻率高、單光子能量大，可打斷化學鍵。",
            B: "錯誤：真空中所有電磁波波速皆為光速 c。",
            C: "錯誤：紫外線波長比紅外線「短」得多。",
            D: "錯誤：紅外線同樣屬於電磁波，亦具波粒二象性。"
          }
        }
      },
      {
        id: "phys-p1-2-u3-sq2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・電子顯微鏡解析度",
        stem: "穿透式電子顯微鏡（TEM）能觀察到病毒甚至單層原子排列，解析度遠超過傳統光學顯微鏡。其物理原理主要是應用下列哪一項特性？",
        options: [
          { label: "A", text: "電子帶負電，比光子跑得更快（超過光速）" },
          { label: "B", text: "高壓加速後的電子束其德布羅意物質波波長極短，大幅減小繞射極限" },
          { label: "C", text: "電子只具有粒子性而不具有波動性，因此完全不會發生繞射" },
          { label: "D", text: "電子顯微鏡利用的是萬有引力透鏡聚焦" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：顯微鏡解析度受限於所用探測波的波長（波長越短，繞射效應越小、解析度越高）。",
            "步驟 2：電子經高電壓加速獲得大動量 p，依德布羅意公式 λ = h/p，其物質波波長可短至 0.01 nm 以下（遠短於可見光 400~700 nm），因而具備原子級解析度。"
          ],
          conceptBasis: "德布羅意物質波 λ = h/p 與電子顯微鏡高解析度原理。",
          optionAnalysis: {
            A: "錯誤：任何有質量粒子的速率皆不可能超過真空光速 c。",
            B: "正確：高速電子的物質波波長極短，突破了可見光的繞射極限。",
            C: "錯誤：電子同樣具有波動性與繞射現象，正是透過縮短波長才提升解析度。",
            D: "錯誤：電子顯微鏡利用磁場／電場（磁透鏡）聚焦帶電電子束。"
          }
        }
      },
      {
        id: "phys-p1-2-u3-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗圖表・K_max-f 圖斜率與功函數比較",
        stem: "以同一組單色光分別對甲、乙兩種不同金屬作光電效應實驗，繪得光電子最大動能 K_max 對入射光頻率 f 的兩條直線。已知甲金屬的功函數大於乙金屬（W甲 ＞ W乙），則在 K_max − f 圖上，甲、乙兩直線的關係為何？",
        options: [
          { label: "A", text: "甲的斜率大於乙，且兩直線交於原點" },
          { label: "B", text: "兩直線互相平行，且甲的橫軸截距（底限頻率）小於乙" },
          { label: "C", text: "兩直線互相平行，且甲的橫軸截距（底限頻率）大於乙" },
          { label: "D", text: "兩直線互相垂直，且乙的縱軸截距較低" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：由 K_max = hf − W 可知，任何金屬的 K_max − f 圖線斜率皆恆等於普朗克常數 h，故兩直線必互相平行。",
            "步驟 2：底限頻率 f₀ = W / h，因 W甲 ＞ W乙，故 f₀(甲) ＞ f₀(乙)，甲的橫軸截距較大（位在乙的右側）。"
          ],
          conceptBasis: "K_max = hf − W 圖形特徵：斜率固定為 h，橫軸截距為 f₀ = W/h。",
          optionAnalysis: {
            A: "錯誤：斜率皆為普朗克常數 h，與金屬種類無關，且不過原點。",
            B: "錯誤：功函數較大的甲需要更高頻率才能逸出電子，橫軸截距應較大而非較小。",
            C: "正確：斜率皆為 h（平行），且 W甲 ＞ W乙 ⇒ f₀(甲) ＞ f₀(乙)。",
            D: "錯誤：兩斜率皆為正值 h，不可能垂直。"
          }
        }
      },
      {
        id: "phys-p1-2-u3-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "天文素養・恆星吸收光譜（夫朗和斐線）",
        stem: "天文學家觀測遙遠恆星的光譜時，發現在連續彩色光譜背景上出現許多特定波長的「暗線」（吸收光譜）。請問這些暗線的物理成因與科學價值為何？",
        options: [
          { label: "A", text: "暗線是由恆星內部的黑洞吞噬特定顏色光線所造成" },
          { label: "B", text: "暗線是因為地球大氣層完全阻擋了所有可見光" },
          { label: "C", text: "暗線代表恆星核心溫度不足以發出該頻率的光" },
          { label: "D", text: "恆星外層較冷氣體中的原子吸收了特定能階差的光子，藉此可鑑定恆星大氣的化學元素組成" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：恆星內部高溫稠密層發出連續光譜，穿過較低溫的外層大氣時，外層氣體原子會選擇性吸收能量恰好等於自身能階差 ΔE 的光子而躍遷至激發態。",
            "步驟 2：每種元素的能階結構獨一無二，因此比對暗線波長即可精準鑑定恆星大氣含有哪些元素（如氫、氦、鐵等）。"
          ],
          conceptBasis: "原子分立能階之吸收光譜與天文元素鑑定（原子指紋）。",
          optionAnalysis: {
            A: "錯誤：恆星內部無吞噬特定波長的黑洞。",
            B: "錯誤：可見光可順利穿透地球大氣層（光學窗口），暗線主要源自恆星自身外層大氣。",
            C: "錯誤：連續光譜涵蓋所有可見光頻率，暗線是外層原子選擇性吸收所致。",
            D: "正確：外層原子吸收對應能階差之特定波長光子，成為鑑定恆星元素的指紋。"
          }
        }
      },
      {
        id: "phys-p1-2-u3-sq5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "學測進階・光電效應金屬選擇與波長上限",
        stem: "已知某金屬的功函數為 2.48 eV（hc ≈ 1240 eV·nm）。若欲使此金屬表面發生光電效應，則入射單色光的「最大允許波長（底限波長 λ₀）」應為何？",
        options: [
          { label: "A", text: "500 nm" },
          { label: "B", text: "250 nm" },
          { label: "C", text: "620 nm" },
          { label: "D", text: "400 nm" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：發生光電效應需滿足單光子能量 E = hc / λ ≥ W，故波長上限 λ₀ = hc / W。",
            "步驟 2：代入 hc = 1240 eV·nm、W = 2.48 eV，得 λ₀ = 1240 / 2.48 = 500 nm（波長須 ≤ 500 nm 才能打出光電子）。"
          ],
          conceptBasis: "底限波長（最大波長）公式 λ₀ = hc / W。",
          optionAnalysis: {
            A: "正確：1240 / 2.48 = 500 nm。",
            B: "錯誤：多除以 2，算成 250 nm。",
            C: "錯誤：對應功函數 2.0 eV 而非 2.48 eV。",
            D: "錯誤：對應功函數 3.1 eV 而非 2.48 eV。"
          }
        }
      },
      {
        id: "phys-p1-2-u3-sq6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "光子動量與太陽帆推進 [超綱延伸]",
        stem: "[超綱延伸] 太陽帆太空船不需要攜帶化學燃料，而是展開巨大反光薄膜利用太陽光照射產生的「光壓」推動加速。依據愛因斯坦質能關係與光量子論，一顆波長為 λ、能量為 E 的光子，其所攜帶的動量大小 p 應為何？",
        options: [
          { label: "A", text: "p = 0（光子靜止質量為零，故無動量）" },
          { label: "B", text: "p = h / λ = E / c" },
          { label: "C", text: "p = h λ = E c" },
          { label: "D", text: "p = (1/2) E / c²" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：光子雖靜止質量為零，但具有能量 E = hf 與動量 p = E / c。",
            "步驟 2：結合 c = fλ 代入得 p = hf / (fλ) = h / λ，這正是德布羅意關係式與康普頓效應的核心，也是太陽帆能受光壓推力的原因。"
          ],
          conceptBasis: "[超綱延伸] 光子動量 p = E/c = h/λ（光壓與康普頓散射基礎）。",
          optionAnalysis: {
            A: "錯誤：光子靜止質量為零，但以光速運動時仍具有非零動量 p = E/c。",
            B: "正確：p = E/c = h/λ，光子撞擊反射帆面可傳遞動量產生推力。",
            C: "錯誤：公式乘除顛倒，因次不合。",
            D: "錯誤：E/c² 為等效質量因次，並非動量因次。"
          }
        }
      }
    ]
  };

  window.PHYSICS_EXTRA_G1 = {
    gradeId: "p1",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
