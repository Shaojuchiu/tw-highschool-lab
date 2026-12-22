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
    unitId,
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
      var d = distractors[i];
      var txt = String(d.text);
      var rsn = String(d.reason);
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
      templateId: templateId,
      unitId: unitId,
      questionType: "parametric",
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
       e3-1-u1 Ch1 大氣熱力學、濕度與大氣穩定度 (3 組)
       ======================================================================== */
    {
      templateId: "e3-1-u1-g1",
      unitId: "e3-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "相對濕度與飽和水氣壓計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u1-g1";
        var cases = [
          { T: 20, es: 24, e: 12, rh: 50 },
          { T: 25, es: 32, e: 24, rh: 75 },
          { T: 30, es: 40, e: 24, rh: 60 },
          { T: 15, es: 16, e: 12, rh: 75 },
          { T: 28, es: 38, e: 19, rh: 50 },
          { T: 22, es: 25, e: 20, rh: 80 },
          { T: 18, es: 20, e: 13, rh: 65 },
          { T: 32, es: 48, e: 36, rh: 75 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "某氣象站於氣溫 " +
          item.T +
          "°C 時，測得空氣的實際水氣壓為 " +
          item.e +
          " hPa。已知該溫度下的飽和水氣壓為 " +
          item.es +
          " hPa，請問此時空氣的相對濕度（RH）為多少？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u1",
          "basic",
          false,
          "參數題庫・相對濕度計算",
          tid,
          stem,
          item.rh + "%",
          "正確：RH = (e / e_s) × 100% = (" + item.e + " / " + item.es + ") × 100% = " + item.rh + "%。",
          [
            {
              text: fmtNum(100 - item.rh + 5) + "%",
              reason: "錯誤：誤算未飽和缺口比例，非實際水氣壓佔飽和水氣壓之比。"
            },
            {
              text: fmtNum(item.rh / 2) + "%",
              reason: "錯誤：比值計算漏乘以 2 或分母誤判。"
            },
            {
              text: fmtNum(Math.min(98, item.rh + 15)) + "%",
              reason: "錯誤：將飽和水氣壓高估或分子分母誤代入。"
            }
          ],
          [
            "步驟 1：相對濕度定義為實際水氣壓與同溫飽和水氣壓之比值百分比：RH = (e / e_s) × 100%。",
            "步驟 2：代入數據得 RH = (" + item.e + " / " + item.es + ") × 100% = " + item.rh + "%。"
          ],
          "相對濕度 RH = (e / e_s(T)) × 100%。",
          v + s
        );
      }
    },
    {
      templateId: "e3-1-u1-g2",
      unitId: "e3-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "LCL 凝結高度與焚風背風面氣溫",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u1-g2";
        var cases = [
          { T0: 26, lclKm: 1.0, peakKm: 3.0, ans: 34 },
          { T0: 28, lclKm: 1.0, peakKm: 3.5, ans: 38 },
          { T0: 24, lclKm: 0.5, peakKm: 2.5, ans: 32 },
          { T0: 30, lclKm: 1.5, peakKm: 3.5, ans: 38 },
          { T0: 25, lclKm: 1.0, peakKm: 2.5, ans: 31 },
          { T0: 27, lclKm: 0.5, peakKm: 3.0, ans: 37 },
          { T0: 22, lclKm: 1.0, peakKm: 3.0, ans: 30 },
          { T0: 29, lclKm: 1.5, peakKm: 3.0, ans: 35 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var wetKm = item.peakKm - item.lclKm;
        var Tpeak = item.T0 - 10 * item.lclKm - 6 * wetKm;
        var stem =
          "暖濕氣流在海平面（0 km）迎風面氣溫為 " +
          item.T0 +
          "°C，被迫沿山坡上升並在海拔 " +
          fmtNum(item.lclKm) +
          " km 處達飽和凝結成雲降雨，隨後翻越海拔 " +
          fmtNum(item.peakKm) +
          " km 的山頂，再沿背風面以乾絕熱下沉回海平面。取乾絕熱直減率 10°C/km、濕絕熱直減率 6°C/km，請問背風面海平面氣溫約為多少？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u1",
          "standard",
          false,
          "參數題庫・焚風增溫計算",
          tid,
          stem,
          fmtNum(item.ans) + "°C",
          "正確：濕絕熱段長 " + fmtNum(wetKm) + " km，淨增溫 4 × " + fmtNum(wetKm) + " = " + fmtNum(4 * wetKm) + "°C，背風面氣溫為 " + fmtNum(item.ans) + "°C。",
          [
            {
              text: fmtNum(item.T0) + "°C",
              reason: "錯誤：忽略迎風面凝結潛熱釋放，誤當成全程乾絕熱升降。"
            },
            {
              text: fmtNum(item.T0 + 4 * item.peakKm) + "°C",
              reason: "錯誤：誤將整段山高皆以濕絕熱計算，未扣除雲底以下的乾絕熱段。"
            },
            {
              text: fmtNum(item.ans - 4) + "°C",
              reason: "錯誤：濕絕熱上升段高度或直減率差值少計 1 km。"
            }
          ],
          [
            "步驟 1：迎風面 0→" + fmtNum(item.lclKm) + " km 乾絕熱降溫至 " + fmtNum(item.T0 - 10 * item.lclKm) + "°C。",
            "步驟 2：迎風面 " + fmtNum(item.lclKm) + "→" + fmtNum(item.peakKm) + " km（共 " + fmtNum(wetKm) + " km）濕絕熱降溫至山頂 " + fmtNum(Tpeak) + "°C。",
            "步驟 3：背風面乾絕熱下沉 " + fmtNum(item.peakKm) + " km 增溫 " + fmtNum(10 * item.peakKm) + "°C，得 " + fmtNum(Tpeak) + " + " + fmtNum(10 * item.peakKm) + " = " + fmtNum(item.ans) + "°C。"
          ],
          "焚風淨增溫等於濕絕熱爬升高度乘以 (Γ_d − Γ_m) = 4°C/km。",
          v + s
        );
      }
    },
    {
      templateId: "e3-1-u1-g3",
      unitId: "e3-1-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] CAPE 與理論最大上升氣流估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u1-g3";
        var cases = [
          { cape: 800, w: 40 },
          { cape: 1250, w: 50 },
          { cape: 1800, w: 60 },
          { cape: 2450, w: 70 },
          { cape: 3200, w: 80 },
          { cape: 4050, w: 90 },
          { cape: 450, w: 30 },
          { cape: 5000, w: 100 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "[超綱延伸] 某夏日午後探空資料計算得對流可用位能 CAPE = " +
          item.cape +
          " J/kg。若假設正浮力能量全數轉化為氣塊上升動能（忽略夾捲與降水拖曳），由 w_max = √(2 × CAPE) 估算，該對流胞的理論最大上升氣流速率約為多少 m/s？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u1",
          "advanced",
          true,
          "參數題庫・[超綱延伸] CAPE 估算",
          tid,
          stem,
          item.w + " m/s",
          "正確：w_max = √(2 × " + item.cape + ") = √" + (2 * item.cape) + " = " + item.w + " m/s。",
          [
            {
              text: fmtNum(Math.round(Math.sqrt(item.cape) * 10) / 10) + " m/s",
              reason: "錯誤：公式漏乘以係數 2，直接開根號 √CAPE。"
            },
            {
              text: fmtNum(item.w / 2) + " m/s",
              reason: "錯誤：誤將動能公式中的 1/2 移項成除以 2。"
            },
            {
              text: fmtNum(item.w * 2) + " m/s",
              reason: "錯誤：開根號結果多乘以 2。"
            }
          ],
          [
            "步驟 1：依能量守恆 (1/2) w_max² = CAPE，推得 w_max = √(2 × CAPE)。",
            "步驟 2：代入 CAPE = " + item.cape + " J/kg，得 w_max = √(" + (2 * item.cape) + ") = " + item.w + " m/s。"
          ],
          "CAPE 代表單位質量氣塊由正浮力獲得的總功，理論上升速上限為 √(2 × CAPE)。",
          v + s
        );
      }
    },

    /* ========================================================================
       e3-1-u2 Ch2 大氣動力學、地轉風與行星尺度環流 (3 組)
       ======================================================================== */
    {
      templateId: "e3-1-u2-g1",
      unitId: "e3-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "科氏參數 f = 2Ωsinφ 計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u2-g1";
        var cases = [
          { lat: "30°N", sinVal: 0.5, f105: 7.3 },
          { lat: "45°N", sinVal: 0.71, f105: 10.37 },
          { lat: "60°N", sinVal: 0.87, f105: 12.7 },
          { lat: "90°N", sinVal: 1.0, f105: 14.6 },
          { lat: "15°N", sinVal: 0.26, f105: 3.8 },
          { lat: "23.5°N", sinVal: 0.4, f105: 5.84 },
          { lat: "53°N", sinVal: 0.8, f105: 11.68 },
          { lat: "37°N", sinVal: 0.6, f105: 8.76 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "已知地球自轉角速率兩倍值 2Ω ≈ 1.46 × 10⁻⁴ s⁻¹，且 sin(" +
          item.lat +
          ") ≈ " +
          item.sinVal +
          "。請問位於 " +
          item.lat +
          " 處的科氏參數 f = 2Ω sinφ 約為多少？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u2",
          "basic",
          false,
          "參數題庫・科氏參數計算",
          tid,
          stem,
          fmtNum(item.f105) + " × 10⁻⁵ s⁻¹",
          "正確：f = 1.46 × 10⁻⁴ × " + item.sinVal + " = " + fmtNum(item.f105) + " × 10⁻⁵ s⁻¹。",
          [
            {
              text: fmtNum(item.f105 / 2) + " × 10⁻⁵ s⁻¹",
              reason: "錯誤：漏乘公式中的因數 2（誤用 Ωsinφ 而非 2Ωsinφ）。"
            },
            {
              text: fmtNum(item.f105 * 2) + " × 10⁻⁵ s⁻¹",
              reason: "錯誤：重複乘以因數 2。"
            },
            {
              text: fmtNum(14.6 - item.f105 + 1.2) + " × 10⁻⁵ s⁻¹",
              reason: "錯誤：誤以餘弦或補角估算科氏參數。"
            }
          ],
          [
            "步驟 1：科氏參數公式 f = 2Ω sinφ，其中 2Ω ≈ 14.6 × 10⁻⁵ s⁻¹。",
            "步驟 2：代入 sinφ ≈ " + item.sinVal + "，得 f ≈ 14.6 × " + item.sinVal + " × 10⁻⁵ = " + fmtNum(item.f105) + " × 10⁻⁵ s⁻¹。"
          ],
          "科氏參數 f = 2Ωsinφ 隨緯度正弦增加，赤道為 0、兩極最大。",
          v + s
        );
      }
    },
    {
      templateId: "e3-1-u2-g2",
      unitId: "e3-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "高空地轉風速定量估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u2-g2";
        var cases = [
          { dP: 4, dxKm: 200, fExp: 1.0, rho: 1.0, vg: 20 },
          { dP: 6, dxKm: 200, fExp: 1.0, rho: 1.0, vg: 30 },
          { dP: 8, dxKm: 400, fExp: 1.0, rho: 1.0, vg: 20 },
          { dP: 10, dxKm: 250, fExp: 1.0, rho: 1.0, vg: 40 },
          { dP: 4, dxKm: 250, fExp: 0.8, rho: 1.0, vg: 20 },
          { dP: 9, dxKm: 300, fExp: 1.0, rho: 1.0, vg: 30 },
          { dP: 6, dxKm: 300, fExp: 0.8, rho: 1.0, vg: 25 },
          { dP: 12, dxKm: 400, fExp: 1.0, rho: 1.0, vg: 30 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "某高空天氣圖上，相距 " +
          item.dxKm +
          " km 的兩測站氣壓差為 " +
          item.dP +
          " hPa（1 hPa = 100 Pa）。若當地空氣密度 ρ = 1.0 kg/m³、科氏參數 f = " +
          fmtNum(item.fExp) +
          " × 10⁻⁴ s⁻¹，忽略摩擦力，則該處高空地轉風速 v_g 約為多少 m/s？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u2",
          "standard",
          false,
          "參數題庫・地轉風速計算",
          tid,
          stem,
          item.vg + " m/s",
          "正確：ΔP = " + (item.dP * 100) + " Pa，Δn = " + (item.dxKm * 1000) + " m，v_g = (ΔP/Δn)/(ρf) = " + item.vg + " m/s。",
          [
            {
              text: fmtNum(item.vg / 2) + " m/s",
              reason: "錯誤：計算氣壓梯度時誤除以 2。"
            },
            {
              text: fmtNum(item.vg * 2) + " m/s",
              reason: "錯誤：單位換算或分母科氏參數誤減半。"
            },
            {
              text: fmtNum(item.vg * 10) + " m/s",
              reason: "錯誤：hPa 換算 Pa 或 km 換算 m 時差了一個 10 倍位數。"
            }
          ],
          [
            "步驟 1：換算為 SI 單位：ΔP = " + item.dP + " × 100 = " + (item.dP * 100) + " Pa；Δn = " + item.dxKm + " × 1000 = " + (item.dxKm * 1000) + " m。",
            "步驟 2：代入地轉風公式 v_g = (1 / ρf)(ΔP / Δn) = (" + (item.dP * 100) + " / " + (item.dxKm * 1000) + ") / (1.0 × " + fmtNum(item.fExp) + " × 10⁻⁴) = " + item.vg + " m/s。"
          ],
          "高空地轉風平衡：f v_g = (1/ρ)(ΔP/Δn)。",
          v + s
        );
      }
    },
    {
      templateId: "e3-1-u2-g3",
      unitId: "e3-1-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 垂直風切強度與超級胞環境估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u2-g3";
        var cases = [
          { vLow: 6, vHigh: 30, dz: 6, ans: 4.0 },
          { vLow: 5, vHigh: 35, dz: 6, ans: 5.0 },
          { vLow: 8, vHigh: 26, dz: 6, ans: 3.0 },
          { vLow: 4, vHigh: 40, dz: 6, ans: 6.0 },
          { vLow: 10, vHigh: 34, dz: 6, ans: 4.0 },
          { vLow: 6, vHigh: 36, dz: 5, ans: 6.0 },
          { vLow: 5, vHigh: 30, dz: 5, ans: 5.0 },
          { vLow: 8, vHigh: 28, dz: 5, ans: 4.0 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var dv = item.vHigh - item.vLow;
        var stem =
          "[超綱延伸] 劇烈對流預報常以 0～" +
          item.dz +
          " km 深層垂直風切評估超級胞潛勢。若某測站近地面西風為 " +
          item.vLow +
          " m/s，高空 " +
          item.dz +
          " km 處同向西風增強至 " +
          item.vHigh +
          " m/s，請問該氣層的平均垂直風切（Δv / Δz）為多少 m/(s·km)？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u2",
          "advanced",
          true,
          "參數題庫・[超綱延伸] 垂直風切計算",
          tid,
          stem,
          fmtNum(item.ans) + " m/(s·km)",
          "正確：Δv / Δz = (" + item.vHigh + " − " + item.vLow + ") / " + item.dz + " = " + fmtNum(item.ans) + " m/(s·km)。",
          [
            {
              text: fmtNum(dv) + " m/(s·km)",
              reason: "錯誤：僅算風速差 Δv，未除以高度差 Δz。"
            },
            {
              text: fmtNum((item.vHigh + item.vLow) / item.dz) + " m/(s·km)",
              reason: "錯誤：誤將高層與低層風速相加而非相減。"
            },
            {
              text: fmtNum(item.ans / 2) + " m/(s·km)",
              reason: "錯誤：誤多除以 2。"
            }
          ],
          [
            "步驟 1：同向風的風速變化量 Δv = " + item.vHigh + " − " + item.vLow + " = " + dv + " m/s。",
            "步驟 2：平均垂直風切 = Δv / Δz = " + dv + " / " + item.dz + " = " + fmtNum(item.ans) + " m/(s·km)。"
          ],
          "強垂直風切（通常 0–6 km 風速差 ≥ 20 m/s）有利於水平渦管傾轉與超級胞生成。",
          v + s
        );
      }
    },

    /* ========================================================================
       e3-1-u3 Ch3 衛星遙測、氣象雷達與數值天氣預報 (3 組)
       ======================================================================== */
    {
      templateId: "e3-1-u3-g1",
      unitId: "e3-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "氣象雷達電磁波雙程測距",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u3-g1";
        var cases = [
          { ms: 0.6, km: 90 },
          { ms: 0.8, km: 120 },
          { ms: 1.0, km: 150 },
          { ms: 1.2, km: 180 },
          { ms: 1.4, km: 210 },
          { ms: 1.6, km: 240 },
          { ms: 1.8, km: 270 },
          { ms: 2.0, km: 300 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "氣象雷達發射微波電磁波（波速 c = 3.0 × 10⁸ m/s），經 " +
          fmtNum(item.ms) +
          " 毫秒（" +
          fmtNum(item.ms) +
          " × 10⁻³ 秒）後接收到海上強對流雨帶傳回的回波。請問該雨帶距離雷達站約多少公里？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u3",
          "basic",
          false,
          "參數題庫・氣象雷達測距",
          tid,
          stem,
          item.km + " km",
          "正確：R = cΔt / 2 = (3.0 × 10⁸ × " + fmtNum(item.ms) + " × 10⁻³) / 2 = " + item.km + " km。",
          [
            {
              text: (item.km * 2) + " km",
              reason: "錯誤：忘記除以 2，算成了微波往返總路徑 2R。"
            },
            {
              text: fmtNum(item.km / 2) + " km",
              reason: "錯誤：重複除以 2。"
            },
            {
              text: (item.km + 60) + " km",
              reason: "錯誤：波速與毫秒指數換算錯誤。"
            }
          ],
          [
            "步驟 1：雷達波往返總距離 2R = c × Δt = 3.0 × 10⁸ × " + fmtNum(item.ms) + " × 10⁻³ = " + (item.km * 2) + " km。",
            "步驟 2：單程距離 R = " + (item.km * 2) + " / 2 = " + item.km + " km。"
          ],
          "氣象雷達測距公式 R = cΔt / 2（微波每毫秒對應單程距離 150 km）。",
          v + s
        );
      }
    },
    {
      templateId: "e3-1-u3-g2",
      unitId: "e3-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "都卜勒雷達徑向風分量計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u3-g2";
        var cases = [
          { wind: 20, deg: 60, cosV: 0.5, vr: 10 },
          { wind: 30, deg: 60, cosV: 0.5, vr: 15 },
          { wind: 40, deg: 60, cosV: 0.5, vr: 20 },
          { wind: 25, deg: 53, cosV: 0.6, vr: 15 },
          { wind: 30, deg: 37, cosV: 0.8, vr: 24 },
          { wind: 20, deg: 37, cosV: 0.8, vr: 16 },
          { wind: 50, deg: 53, cosV: 0.6, vr: 30 },
          { wind: 40, deg: 37, cosV: 0.8, vr: 32 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var sinApprox = item.deg === 60 ? 0.87 : item.deg === 53 ? 0.8 : 0.6;
        var stem =
          "某均勻氣流實際風速為 " +
          item.wind +
          " m/s，方向與都卜勒雷達視線（遠離雷達方向）夾角 θ = " +
          item.deg +
          "°（cos" +
          item.deg +
          "° = " +
          item.cosV +
          "，sin" +
          item.deg +
          "° ≈ " +
          sinApprox +
          "）。請問都卜勒雷達所測得的徑向風速 v_r 為多少 m/s？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u3",
          "standard",
          false,
          "參數題庫・都卜勒徑向風",
          tid,
          stem,
          "+" + item.vr + " m/s",
          "正確：v_r = v cosθ = " + item.wind + " × " + item.cosV + " = +" + item.vr + " m/s（遠離雷達為正）。",
          [
            {
              text: "−" + item.vr + " m/s",
              reason: "錯誤：正負號相反；氣流分量為遠離雷達，應為正值。"
            },
            {
              text: "+" + fmtNum(Math.round(item.wind * sinApprox * 10) / 10) + " m/s",
              reason: "錯誤：誤取垂直雷達視線的切向分量 v sinθ。"
            },
            {
              text: "+" + item.wind + " m/s",
              reason: "錯誤：忽略夾角投影，誤以為雷達可直接測得全風速。"
            }
          ],
          [
            "步驟 1：都卜勒雷達僅偵測沿視線方向分量 v_r = v cosθ。",
            "步驟 2：代入得 v_r = " + item.wind + " × " + item.cosV + " = +" + item.vr + " m/s。"
          ],
          "都卜勒徑向風 v_r = v cosθ，遠離雷達為正、朝向雷達為負。",
          v + s
        );
      }
    },
    {
      templateId: "e3-1-u3-g3",
      unitId: "e3-1-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 雷達反射率 D⁶ 與混沌誤差倍增",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-1-u3-g3";
        var cases = [
          { d1: 1, d2: 2, ratio: 64 },
          { d1: 1, d2: 3, ratio: 729 },
          { d1: 2, d2: 4, ratio: 64 },
          { d1: 0.5, d2: 1, ratio: 64 },
          { d1: 1, d2: 4, ratio: 4096 },
          { d1: 2, d2: 6, ratio: 729 },
          { d1: 0.5, d2: 1.5, ratio: 729 },
          { d1: 1.5, d2: 3, ratio: 64 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var mult = Math.round(item.d2 / item.d1);
        var stem =
          "[超綱延伸] 在瑞利散射條件下，單顆雨滴對氣象雷達反射率因子 Z 的貢獻與直徑的六次方（D⁶）成正比。若某顆大雨滴直徑為 " +
          fmtNum(item.d2) +
          " mm，小雨滴直徑為 " +
          fmtNum(item.d1) +
          " mm（兩者數量相同），則大雨滴的反射率因子為小雨滴的多少倍？";
        return packQ(
          makeId(tid, v, s),
          "e3-1-u3",
          "advanced",
          true,
          "參數題庫・[超綱延伸] 雷達反射率 Z",
          tid,
          stem,
          item.ratio + " 倍",
          "正確：直徑比為 " + mult + " 倍，Z ∝ D⁶，故反射率倍數為 " + mult + "⁶ = " + item.ratio + " 倍。",
          [
            {
              text: (mult * mult * mult) + " 倍",
              reason: "錯誤：誤以體積三次方（D³）計算反射率。"
            },
            {
              text: (mult * mult) + " 倍",
              reason: "錯誤：誤以截面積平方（D²）計算反射率。"
            },
            {
              text: (mult * 6) + " 倍",
              reason: "錯誤：誤將直徑倍數直接乘以 6 而非取六次方。"
            }
          ],
          [
            "步驟 1：計算直徑比值 D₂ / D₁ = " + fmtNum(item.d2) + " / " + fmtNum(item.d1) + " = " + mult + "。",
            "步驟 2：依 Z ∝ D⁶，反射率倍數為 " + mult + "⁶ = " + item.ratio + " 倍。"
          ],
          "氣象雷達反射率因子 Z ∝ ΣD⁶，故少量大冰雹或大雨滴即顯現極強回波。",
          v + s
        );
      }
    },

    /* ========================================================================
       e3-2-u1 Ch4 物理海洋學進階、艾克曼傳輸與海洋化學 (3 組)
       ======================================================================== */
    {
      templateId: "e3-2-u1-g1",
      unitId: "e3-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "海嘯淺水波速與傳播時間估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u1-g1";
        var cases = [
          { d: 4000, vms: 200, kmh: 720 },
          { d: 2500, vms: 158.1, kmh: 569 },
          { d: 1600, vms: 126.5, kmh: 455 },
          { d: 900, vms: 94.9, kmh: 342 },
          { d: 3600, vms: 189.7, kmh: 683 },
          { d: 4900, vms: 221.4, kmh: 797 },
          { d: 1000, vms: 100, kmh: 360 },
          { d: 6400, vms: 253.0, kmh: 911 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var vExact = Math.round(Math.sqrt(10 * item.d) * 10) / 10;
        var stem =
          "大洋地震引發波長約 180 km 的海嘯，傳經平均水深 " +
          item.d +
          " m 的深海海盆（取重力加速度 g = 10 m/s²）。依淺水波速公式 v = √(gd) 估算，該海嘯波速最接近下列何者？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u1",
          "basic",
          false,
          "參數題庫・海嘯波速計算",
          tid,
          stem,
          fmtNum(vExact) + " m/s",
          "正確：v = √(10 × " + item.d + ") ≈ " + fmtNum(vExact) + " m/s。",
          [
            {
              text: fmtNum(Math.round(Math.sqrt(item.d) * 10) / 10) + " m/s",
              reason: "錯誤：漏乘重力加速度 g = 10，直接開根號 √d。"
            },
            {
              text: fmtNum(Math.round(vExact / 2 * 10) / 10) + " m/s",
              reason: "錯誤：結果誤除以 2。"
            },
            {
              text: fmtNum(Math.round(vExact * 2 * 10) / 10) + " m/s",
              reason: "錯誤：結果誤乘以 2。"
            }
          ],
          [
            "步驟 1：海嘯波長遠大於水深，屬淺水波，適用 v = √(gd)。",
            "步驟 2：代入 g = 10 m/s² 與 d = " + item.d + " m，得 v = √(" + (10 * item.d) + ") ≈ " + fmtNum(vExact) + " m/s。"
          ],
          "海嘯在大洋中為淺水波，波速僅由水深決定：v = √(gd)。",
          v + s
        );
      }
    },
    {
      templateId: "e3-2-u1-g2",
      unitId: "e3-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "深水湧浪波速與波長計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u1-g2";
        var cases = [
          { T: 10, v: 15.6, lam: 156 },
          { T: 12, v: 18.7, lam: 225 },
          { T: 14, v: 21.8, lam: 306 },
          { T: 8, v: 12.5, lam: 100 },
          { T: 16, v: 25.0, lam: 399 },
          { T: 6, v: 9.4, lam: 56 },
          { T: 15, v: 23.4, lam: 351 },
          { T: 20, v: 31.2, lam: 624 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "遠洋颱風生成的深水湧浪（長浪）傳抵深海浮標，測得波浪週期 T = " +
          item.T +
          " 秒。已知深水波相速近似公式為 v ≈ 1.56 T（m/s，源自 gT / 2π），請問該湧浪在深海中的波速約為多少 m/s？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u1",
          "standard",
          false,
          "參數題庫・深水湧浪波速",
          tid,
          stem,
          fmtNum(item.v) + " m/s",
          "正確：深水波相速 v ≈ 1.56 × " + item.T + " ≈ " + fmtNum(item.v) + " m/s（波長 λ = vT ≈ " + item.lam + " m）。",
          [
            {
              text: fmtNum(Math.round(item.v / 2 * 10) / 10) + " m/s",
              reason: "錯誤：算成了深水波群速（波包傳遞能量的速率為相速一半）。"
            },
            {
              text: fmtNum(item.lam) + " m/s",
              reason: "錯誤：將波長數值誤當成波速。"
            },
            {
              text: fmtNum(Math.round(item.T * 9.8 * 10) / 10) + " m/s",
              reason: "錯誤：公式漏除以 2π。"
            }
          ],
          [
            "步驟 1：由深水波關係 v = gT / (2π) ≈ 1.56 T。",
            "步驟 2：代入 T = " + item.T + " s，得 v ≈ 1.56 × " + item.T + " ≈ " + fmtNum(item.v) + " m/s。"
          ],
          "深水波波速與週期成正比（長週期湧浪跑得最快），產生頻散現象。",
          v + s
        );
      }
    },
    {
      templateId: "e3-2-u1-g3",
      unitId: "e3-2-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 蒸發降水鹽度變化與熱膨脹估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u1-g3";
        var cases = [
          { S0: 35, evapPct: 10, S1: 38.89 },
          { S0: 34, evapPct: 15, S1: 40.0 },
          { S0: 36, evapPct: 10, S1: 40.0 },
          { S0: 32, evapPct: 20, S1: 40.0 },
          { S0: 35, evapPct: 20, S1: 43.75 },
          { S0: 33, evapPct: 12, S1: 37.5 },
          { S0: 30, evapPct: 25, S1: 40.0 },
          { S0: 36, evapPct: 20, S1: 45.0 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "[超綱延伸] 某封閉副熱帶瀉湖初始海水鹽度為 " +
          item.S0 +
          " ‰（PSU）。在強烈乾熱季風吹拂下，湖水純水蒸發流失了總質量的 " +
          item.evapPct +
          "%（鹽分總質量守恆且無降水補充）。請問蒸發後瀉湖海水的鹽度將升高至約多少 ‰？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u1",
          "advanced",
          true,
          "參數題庫・[超綱延伸] 鹽度守恆計算",
          tid,
          stem,
          fmtNum(item.S1) + " ‰",
          "正確：鹽分守恆 S₁ = S₀ / (1 − " + (item.evapPct / 100) + ") = " + item.S0 + " / " + fmtNum(1 - item.evapPct / 100) + " ≈ " + fmtNum(item.S1) + " ‰。",
          [
            {
              text: fmtNum(item.S0 * (1 + item.evapPct / 100)) + " ‰",
              reason: "錯誤：誤以乘法近似 S₀(1 + 蒸發比例)，未依剩餘水體比例相除。"
            },
            {
              text: fmtNum(item.S0 * (1 - item.evapPct / 100)) + " ‰",
              reason: "錯誤：蒸發純水應使鹽度升高，而非降低。"
            },
            {
              text: fmtNum(item.S0 + item.evapPct) + " ‰",
              reason: "錯誤：誤將百分比直接與千分比鹽度相加。"
            }
          ],
          [
            "步驟 1：設初始總質量為 M，鹽分質量為 M × S₀；蒸發後剩餘總質量為 M × (1 − " + (item.evapPct / 100) + ")。",
            "步驟 2：由鹽分守恆 S₁ = " + item.S0 + " / " + fmtNum(1 - item.evapPct / 100) + " ≈ " + fmtNum(item.S1) + " ‰。"
          ],
          "副熱帶海域蒸發大於降水（E > P），使表層鹽度偏高。",
          v + s
        );
      }
    },

    /* ========================================================================
       e3-2-u2 Ch5 臺灣板塊演化、海岸變遷與水資源 (3 組)
       ======================================================================== */
    {
      templateId: "e3-2-u2-g1",
      unitId: "e3-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "臺灣海階抬升速率與年代估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u2-g1";
        var cases = [
          { H: 24, age: 4000, rate: 6.0 },
          { H: 35, age: 5000, rate: 7.0 },
          { H: 40, age: 8000, rate: 5.0 },
          { H: 48, age: 6000, rate: 8.0 },
          { H: 18, age: 3000, rate: 6.0 },
          { H: 45, age: 5000, rate: 9.0 },
          { H: 30, age: 6000, rate: 5.0 },
          { H: 28, age: 4000, rate: 7.0 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "研究團隊在臺灣東部某海階海拔 " +
          item.H +
          " 公尺處採獲原地珊瑚礁化石，定年結果為距今 " +
          item.age +
          " 年（假設當時海平面與現今相當）。請問該海岸過去的平均地殼抬升速率為多少 mm/yr？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u2",
          "basic",
          false,
          "參數題庫・海階抬升速率",
          tid,
          stem,
          fmtNum(item.rate) + " mm/yr",
          "正確：U = (" + item.H + " × 1000 mm) / " + item.age + " yr = " + fmtNum(item.rate) + " mm/yr。",
          [
            {
              text: fmtNum(item.rate / 10) + " mm/yr",
              reason: "錯誤：公尺換算公釐少乘以 10。"
            },
            {
              text: fmtNum(item.rate * 10) + " mm/yr",
              reason: "錯誤：單位換算多乘以 10。"
            },
            {
              text: fmtNum(item.rate / 2) + " mm/yr",
              reason: "錯誤：計算過程誤除以 2。"
            }
          ],
          [
            "步驟 1：將海拔高度換算為公釐：" + item.H + " m = " + (item.H * 1000) + " mm。",
            "步驟 2：平均抬升速率 U = " + (item.H * 1000) + " / " + item.age + " = " + fmtNum(item.rate) + " mm/yr。"
          ],
          "海階海拔高度除以珊瑚礁年代即得長期平均地殼抬升速率。",
          v + s
        );
      }
    },
    {
      templateId: "e3-2-u2-g2",
      unitId: "e3-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "海岸漂沙收支平衡計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u2-g2";
        var cases = [
          { river: 120, upIn: 80, downOut: 260, net: -60 },
          { river: 90, upIn: 60, downOut: 200, net: -50 },
          { river: 150, upIn: 100, downOut: 210, net: 40 },
          { river: 80, upIn: 40, downOut: 190, net: -70 },
          { river: 110, upIn: 90, downOut: 240, net: -40 },
          { river: 180, upIn: 70, downOut: 200, net: 50 },
          { river: 70, upIn: 50, downOut: 210, net: -90 },
          { river: 140, upIn: 60, downOut: 230, net: -30 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var statusTxt = item.net < 0 ? "淨侵蝕（流失 " + Math.abs(item.net) + " 萬 m³）" : "淨淤積（增加 " + item.net + " 萬 m³）";
        var oppTxt = item.net < 0 ? "淨淤積（增加 " + Math.abs(item.net) + " 萬 m³）" : "淨侵蝕（流失 " + item.net + " 萬 m³）";
        var stem =
          "某段沙岸的年度漂沙收支調查顯示：鄰近河川年輸沙量為 " +
          item.river +
          " 萬 m³、上游沿岸流帶入 " +
          item.upIn +
          " 萬 m³，但下游沿岸流與離岸帶走 " +
          item.downOut +
          " 萬 m³。請問該段海岸當年度的漂沙淨收支呈現何種狀態？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u2",
          "standard",
          false,
          "參數題庫・海岸漂沙收支",
          tid,
          stem,
          statusTxt,
          "正確：淨收支 = (" + item.river + " + " + item.upIn + ") − " + item.downOut + " = " + fmtNum(item.net) + " 萬 m³，呈現" + statusTxt + "。",
          [
            {
              text: oppTxt,
              reason: "錯誤：將輸入與輸出方向顛倒，正負意義相反。"
            },
            {
              text: "淨淤積（增加 " + (item.river + item.upIn) + " 萬 m³）",
              reason: "錯誤：僅加總輸入沙量，忘記扣除下游帶走的輸出沙量。"
            },
            {
              text: "淨侵蝕（流失 " + Math.abs(item.downOut - item.river) + " 萬 m³）",
              reason: "錯誤：漏計上游沿岸流帶入的 " + item.upIn + " 萬 m³ 沙源。"
            }
          ],
          [
            "步驟 1：總輸入沙量 = 河川輸沙 + 上游漂沙 = " + item.river + " + " + item.upIn + " = " + (item.river + item.upIn) + " 萬 m³。",
            "步驟 2：淨收支 = " + (item.river + item.upIn) + " − " + item.downOut + " = " + fmtNum(item.net) + " 萬 m³，即" + statusTxt + "。"
          ],
          "海岸進退取決於輸入沙源與輸出漂沙之差額；負值代表侵蝕退縮。",
          v + s
        );
      }
    },
    {
      templateId: "e3-2-u2-g3",
      unitId: "e3-2-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 天然氣水合物釋氣體積估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u2-g3";
        var cases = [
          { vol: 5, ans: 800 },
          { vol: 10, ans: 1600 },
          { vol: 15, ans: 2400 },
          { vol: 20, ans: 3200 },
          { vol: 25, ans: 4000 },
          { vol: 30, ans: 4800 },
          { vol: 40, ans: 6400 },
          { vol: 50, ans: 8000 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "[超綱延伸] 臺灣西南海域深海沉積物富含天然氣水合物（可燃冰），已知 1 m³ 固態甲烷水合物在標準常溫常壓下完全分解，約可釋出 160 m³ 的甲烷氣體。若開採並完全分解 " +
          item.vol +
          " m³ 的固態水合物，約可獲得多少 m³ 的標準狀態甲烷氣？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u2",
          "advanced",
          true,
          "參數題庫・[超綱延伸] 可燃冰釋氣量",
          tid,
          stem,
          item.ans + " m³",
          "正確：" + item.vol + " × 160 = " + item.ans + " m³。",
          [
            {
              text: (item.vol * 16) + " m³",
              reason: "錯誤：將壓縮倍率 160 倍誤算成 16 倍。"
            },
            {
              text: (item.ans / 2) + " m³",
              reason: "錯誤：釋氣倍率少算一半。"
            },
            {
              text: (item.vol * 1600) + " m³",
              reason: "錯誤：多乘以 10 倍位數。"
            }
          ],
          [
            "步驟 1：標準狀態下甲烷水合物體積膨脹倍率約為 160 倍。",
            "步驟 2：釋出甲烷體積 = " + item.vol + " m³ × 160 = " + item.ans + " m³。"
          ],
          "高壓籠狀結構使天然氣水合物具極高能量密度（1 m³ 約釋 160 m³ 甲烷）。",
          v + s
        );
      }
    },

    /* ========================================================================
       e3-2-u3 Ch6 地球系統回饋、古氣候冰芯與太空天氣 (3 組)
       ======================================================================== */
    {
      templateId: "e3-2-u3-g1",
      unitId: "e3-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "太陽風暴 CME 抵達地球時間計算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u3-g1";
        var cases = [
          { vcme: 500, hrs: 83.3 },
          { vcme: 750, hrs: 55.6 },
          { vcme: 1000, hrs: 41.7 },
          { vcme: 1200, hrs: 34.7 },
          { vcme: 1500, hrs: 27.8 },
          { vcme: 2000, hrs: 20.8 },
          { vcme: 600, hrs: 69.4 },
          { vcme: 1250, hrs: 33.3 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "太空天氣中心偵測到一次正向襲擊地球的日冕物質拋射（CME），平均傳播速率為 " +
          item.vcme +
          " km/s。已知日地距離 1 AU ≈ 1.5 × 10⁸ km，請問該 CME 大約在噴發後幾小時抵達地球？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u3",
          "basic",
          false,
          "參數題庫・CME 抵達時間",
          tid,
          stem,
          "約 " + fmtNum(item.hrs) + " 小時",
          "正確：t = (1.5 × 10⁸ / " + item.vcme + ") / 3600 ≈ " + fmtNum(item.hrs) + " 小時。",
          [
            {
              text: "約 " + fmtNum(Math.round(item.hrs / 2 * 10) / 10) + " 小時",
              reason: "錯誤：計算結果誤除以 2。"
            },
            {
              text: "約 " + fmtNum(Math.round(item.hrs * 2 * 10) / 10) + " 小時",
              reason: "錯誤：計算結果誤乘以 2。"
            },
            {
              text: "約 8.3 分鐘",
              reason: "錯誤：8.3 分鐘為光速傳播的太陽閃焰電磁波時間，非 CME 電漿。"
            }
          ],
          [
            "步驟 1：傳播秒數 t = 1.5 × 10⁸ km / " + item.vcme + " km/s = " + (1.5e8 / item.vcme) + " 秒。",
            "步驟 2：除以 3600 秒/小時，得 t ≈ " + fmtNum(item.hrs) + " 小時。"
          ],
          "CME 屬高速帶電電漿團，傳播時間 t = 1 AU / v_CME，通常為 1～4 天。",
          v + s
        );
      }
    },
    {
      templateId: "e3-2-u3-g2",
      unitId: "e3-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "反照率變化與地球淨吸收太陽輻射估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u3-g2";
        var cases = [
          { a: 0.30, E: 238 },
          { a: 0.25, E: 255 },
          { a: 0.20, E: 272 },
          { a: 0.35, E: 221 },
          { a: 0.40, E: 204 },
          { a: 0.45, E: 187 },
          { a: 0.15, E: 289 },
          { a: 0.60, E: 136 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "已知地球大氣頂端平均每單位球面積接收到的太陽短波輻射通量 S / 4 = 340 W/m²。若某古氣候時期地球全球平均反照率 α = " +
          fmtNum(item.a) +
          "，請問地球系統平均每平方公尺「淨吸收」的太陽短波輻射通量為多少 W/m²？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u3",
          "standard",
          false,
          "參數題庫・反照率能量收支",
          tid,
          stem,
          item.E + " W/m²",
          "正確：E_吸 = 340 × (1 − " + fmtNum(item.a) + ") = " + item.E + " W/m²。",
          [
            {
              text: (340 - item.E) + " W/m²",
              reason: "錯誤：算成了「被反射回太空」的輻射通量 340 × α，非淨吸收量。"
            },
            {
              text: (item.E * 4) + " W/m²",
              reason: "錯誤：忘記球面積為截面積 4 倍，未除以 4。"
            },
            {
              text: (item.E + 34) + " W/m²",
              reason: "錯誤：反照率 (1 − α) 減法計算有誤。"
            }
          ],
          [
            "步驟 1：反照率 α 為反射比例，故吸收比例為 (1 − α) = " + fmtNum(1 - item.a) + "。",
            "步驟 2：淨吸收通量 E_吸 = 340 × " + fmtNum(1 - item.a) + " = " + item.E + " W/m²。"
          ],
          "地球淨吸收太陽輻射 E_吸 = (S / 4)(1 − α)；冰雪融化使 α 降低、E_吸 升高。",
          v + s
        );
      }
    },
    {
      templateId: "e3-2-u3-g3",
      unitId: "e3-2-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 輻射強迫與平衡氣候溫升估算",
      defaultCount: 8,
      build: function (v, seedOffset) {
        var s = seedOffset || 0;
        var tid = "e3-2-u3-g3";
        var cases = [
          { dF: 3.6, lam: 1.2, dT: 3.0 },
          { dF: 3.2, lam: 0.8, dT: 4.0 },
          { dF: 2.5, lam: 1.25, dT: 2.0 },
          { dF: 3.0, lam: 1.5, dT: 2.0 },
          { dF: 4.5, lam: 1.5, dT: 3.0 },
          { dF: 3.5, lam: 1.4, dT: 2.5 },
          { dF: 2.4, lam: 1.2, dT: 2.0 },
          { dF: 5.0, lam: 1.25, dT: 4.0 }
        ];
        var item = cases[(v + s * 3) % cases.length];
        var stem =
          "[超綱延伸] 在簡化全球氣候能量平衡模式中，最終平衡升溫 ΔT_eq = ΔF / (−λ)。若溫室氣體增加產生輻射強迫 ΔF = +" +
          fmtNum(item.dF) +
          " W/m²，且氣候系統淨回饋參數 λ = −" +
          fmtNum(item.lam) +
          " W/(m²·°C)，請問地球達新能量平衡後的平均升溫 ΔT_eq 為多少°C？";
        return packQ(
          makeId(tid, v, s),
          "e3-2-u3",
          "advanced",
          true,
          "參數題庫・[超綱延伸] 平衡氣候溫升",
          tid,
          stem,
          "+" + fmtNum(item.dT) + "°C",
          "正確：ΔT_eq = " + fmtNum(item.dF) + " / " + fmtNum(item.lam) + " = +" + fmtNum(item.dT) + "°C。",
          [
            {
              text: "+" + fmtNum(Math.round(item.dF * item.lam * 100) / 100) + "°C",
              reason: "錯誤：誤將輻射強迫與回饋參數相乘而非相除。"
            },
            {
              text: "+" + fmtNum(Math.round(item.lam / item.dF * 100) / 100) + "°C",
              reason: "錯誤：分子與分母顛倒。"
            },
            {
              text: "−" + fmtNum(item.dT) + "°C",
              reason: "錯誤：正輻射強迫配合負的淨回饋參數（穩定系統）應造成升溫，非降溫。"
            }
          ],
          [
            "步驟 1：將 ΔF = " + fmtNum(item.dF) + " W/m² 與 −λ = " + fmtNum(item.lam) + " W/(m²·°C) 代入平衡溫升式。",
            "步驟 2：ΔT_eq = " + fmtNum(item.dF) + " / " + fmtNum(item.lam) + " = +" + fmtNum(item.dT) + "°C。"
          ],
          "平衡氣候溫升 ΔT_eq = ΔF / (−λ)，|λ| 越小代表正回饋越強、氣候敏感度越高。",
          v + s
        );
      }
    }
  ];

  var staticByUnit = {
    "e3-1-u1": [
      {
        id: "earth-e3-1-u1-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養・室內冷氣除濕原理",
        stem: "夏日室內氣溫 30°C、相對濕度 70%。開啟冷氣機運轉一段時間後，室內氣溫降至 24°C，且冷氣機排水管不斷滴出大量冷凝水。請問冷氣運轉前後，室內空氣的「露點溫度（Td）」變化最可能為何？",
        options: [
          { label: "A", text: "露點溫度下降，因為部分水氣在冷排凝結排出，室內實際水氣含量減少" },
          { label: "B", text: "露點溫度上升，因為氣溫降低使水氣分子變多" },
          { label: "C", text: "露點溫度完全不變，因為露點與水氣量無關" },
          { label: "D", text: "露點溫度必然高於 24°C 才能持續滴水" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "冷氣機蒸發器（冷排）表面溫度遠低於室內原本的露點溫度，迫使空氣中的水氣凝結成液態水排出室外。",
            "由於室內空氣的「實際水氣含量」減少，其露點溫度隨之降低（除濕效果）。"
          ],
          conceptBasis: "露點溫度直接反映實際水氣含量；凝結除濕會使露點下降。",
          optionAnalysis: {
            A: "正確：冷凝水排出代表實際水氣減少，故露點溫度下降。",
            B: "錯誤：降溫並不會憑空增加水氣分子。",
            C: "錯誤：露點正是由實際水氣含量決定。",
            D: "錯誤：正常未飽和空氣的露點溫度永遠小於或等於氣溫。"
          }
        }
      },
      {
        id: "earth-e3-1-u1-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・臺東焚風與釋迦農損",
        stem: "2023 年某中度颱風掠過臺灣北部外海，臺東太麻里地區竟在午後飆出 40.2°C 極端高溫且相對濕度驟降至 25%，造成釋迦嚴重曬傷。氣象署研判此為典型「焚風」現象。請問當時吹襲中央山脈的氣流方向與焚風成因最符合下列何者？",
        options: [
          { label: "A", text: "東北風自太平洋直吹臺東，在海面吸收大量潛熱直接加熱陸地" },
          { label: "B", text: "颱風逆時針環流帶來強勁西北／偏西風，在西部迎風面降雨釋放潛熱後，於臺東背風面乾絕熱下沉增溫" },
          { label: "C", text: "東南風自巴士海峽北上，在花東縱谷發生濕絕熱下沉" },
          { label: "D", text: "南極冷氣團翻越玉山後直接壓縮成高溫氣流" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "颱風位於臺灣北部時，北半球逆時針環流在臺灣中南部吹起強勁偏西／西北風。",
            "氣流在中央山脈西側迎風面被迫抬升凝結降雨（釋放潛熱），越過山脊後沿東側臺東背風面乾絕熱下沉（每降 1 km 增溫 10°C），形成乾熱焚風。"
          ],
          conceptBasis: "臺東焚風多發生於颱風過境北部或西南氣流強盛時，氣流由西向東翻越中央山脈下沉所致。",
          optionAnalysis: {
            A: "錯誤：東北風吹向臺東時臺東為迎風面，應多雲降雨而非焚風。",
            B: "正確：偏西風翻越中央山脈，迎風降雨放潛熱、背風乾絕熱下沉造成臺東焚風。",
            C: "錯誤：下沉空氣會遠離飽和，皆為乾絕熱下沉增溫而非濕絕熱。",
            D: "錯誤：南極冷氣團無法跨越赤道與副熱帶抵達臺灣。"
          }
        }
      },
      {
        id: "earth-e3-1-u1-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・探空穩定度圖表判讀",
        stem: "氣象人員分析某日早晨 8 時與午後 2 時的近地面 0～1 km 探空溫度變化：早晨 0 km 為 18°C、1 km 為 20°C；午後 0 km 升至 32°C、1 km 仍為 20°C。請問此 0～1 km 氣層從早晨到午後的大氣穩定度轉變為何？",
        options: [
          { label: "A", text: "由絕對不穩定轉變為絕對穩定" },
          { label: "B", text: "全天皆維持條件不穩定" },
          { label: "C", text: "由逆溫（極度絕對穩定）轉變為絕對不穩定（Γ_e = 12°C/km > Γ_d）" },
          { label: "D", text: "由中性穩定轉變為逆溫層" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "早晨：0 km 18°C < 1 km 20°C，氣溫隨高度升高（Γ_e = −2°C/km），屬逆溫層（極度絕對穩定）。",
            "午後：日照加熱地表至 32°C，Γ_e = (32 − 20) / 1 = 12°C/km > Γ_d (10°C/km)，轉為「絕對不穩定」，極易觸發午後熱對流。"
          ],
          conceptBasis: "地表日夜輻射冷卻與日照加熱會使近地面邊界層在穩定逆溫與絕對不穩定間劇烈切換。",
          optionAnalysis: {
            A: "錯誤：日夜穩定度轉變方向完全顛倒。",
            B: "錯誤：兩時段環境直減率皆不在 6～10°C/km 區間內。",
            C: "正確：早晨逆溫絕對穩定，午後 Γ_e = 12°C/km 超過乾絕熱率成為絕對不穩定。",
            D: "錯誤：逆溫層出現在早晨而非日照最強的午後。"
          }
        }
      },
      {
        id: "earth-e3-1-u1-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・平流霧與輻射霧比較",
        stem: "每年春季（3～5 月）金門與馬祖機場常因濃霧能見度驟降而取消航班。此類春季離島濃霧多是在偏南暖濕氣流吹過冬季尚未回暖的冰冷臺灣海峽北部海面時形成。請問此濃霧屬於哪一類成因？",
        options: [
          { label: "A", text: "地形舉升絕熱冷卻形成的上坡霧" },
          { label: "B", text: "晴朗無風夜間地表放熱形成的輻射霧" },
          { label: "C", text: "高空冷空氣吹過極熱溫泉海面形成的蒸氣霧" },
          { label: "D", text: "暖濕空氣水平移經冷海面降溫達露點形成的平流霧" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "春季偏南暖濕空氣水平移動（平流）至仍受沿岸冷流影響的低溫海面上。",
            "底層空氣受冷海面冷卻降至露點以下而凝結成大範圍、可持續數日的「平流霧」。"
          ],
          conceptBasis: "暖濕空氣移經冷表面冷卻達飽和形成平流霧，為金馬春季霧季主因。",
          optionAnalysis: {
            A: "錯誤：金馬地勢平緩，非高山地形抬升所致。",
            B: "錯誤：輻射霧多見於秋冬季內陸盆地晴朗無風清晨，日出即散，與春季連日海霧不同。",
            C: "錯誤：蒸氣霧是冷空氣移經暖水面（如冬季清晨湖面冒煙），與題幹冷暖配置相反。",
            D: "正確：暖濕南風移經冷海面冷卻凝結，屬典型平流霧。"
          }
        }
      },
      {
        id: "earth-e3-1-u1-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 飽和曲線與極端暴雨",
        stem: "[超綱延伸] 依據克勞修斯—克拉佩龍（Clausius-Clapeyron）方程式，大氣飽和水氣壓隨氣溫每升高 1°C 約增加 7%。在全球暖化情境下，若區域平均氣溫上升 2°C 且相對濕度大致維持不變，則大氣柱可容納的最大水氣含量將增加約 14%。此熱力學定律對未來極端降雨最直接的氣候意涵為何？",
        options: [
          { label: "A", text: "暖空氣容納更多水氣，強對流爆發時短延時極端強降雨強度將顯著加劇" },
          { label: "B", text: "大氣水氣增加會使全球從此不再發生乾旱" },
          { label: "C", text: "氣溫升高會使所有雲層瞬間蒸發，地球進入無雨狀態" },
          { label: "D", text: "飽和水氣壓上升會迫使乾絕熱直減率降為 0°C/km" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "暖化使大氣水氣上限按每度約 +7% 指數成長，當鋒面、颱風或午後雷陣雨提供輻合舉升時，更充沛的水氣與潛熱釋放會顯著放大極端強降雨強度。",
            "同時在副熱帶下沉區，更高的飽和水氣壓會加速地表蒸發，造成「濕者愈濕、乾者愈乾」的兩極化。"
          ],
          conceptBasis: "克勞修斯—克拉佩龍關係（~7%/°C）是全球暖化加劇極端強降雨的核心熱力學機制。",
          optionAnalysis: {
            A: "正確：水氣容量與凝結潛熱同步增加，推升極端強降雨強度。",
            B: "錯誤：高溫同時加速陸地蒸發，乾旱區反而更乾燥。",
            C: "錯誤：相對濕度大致維持不變，雲系與降水不會消失。",
            D: "錯誤：乾絕熱直減率 g/c_p 為熱力學常數（~9.8°C/km），不受水氣壓影響。"
          }
        }
      },
      {
        id: "earth-e3-1-u1-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 濕球溫度與人體熱壓力",
        stem: "[超綱延伸] 氣象與醫學界高度關注「濕球溫度（Tw）」作為極端熱浪致死門檻（人體散熱極限約 Tw ≈ 35°C，甚至在 31°C 即具高度危險）。假設甲地氣溫 42°C、極度乾燥（RH = 15%），乙地氣溫 35°C、極度悶濕（RH = 95%），請問何處對人體排汗散熱的威脅更嚴峻？",
        options: [
          { label: "A", text: "甲地更危險，因為只要氣溫較高，排汗蒸發就會完全停止" },
          { label: "B", text: "乙地更危險，因為乙地近飽和使汗液幾乎無法蒸發散熱，濕球溫度逼近人體核心溫度的散熱極限" },
          { label: "C", text: "兩地危險程度完全相同，因濕球溫度只取決於太陽日照強度" },
          { label: "D", text: "兩地皆無危險，因只要氣溫低於 50°C 人體皆能靠輻射散熱" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "當環境氣溫接近或超過皮膚溫度（~35°C）時，人體幾乎只能依靠「汗液蒸發吸熱」散熱。",
            "乙地氣溫 35°C 且 RH = 95%，濕球溫度高達約 34°C，空氣幾乎飽和導致汗水無法蒸發，極易迅速引發致命熱中暑；甲地雖 42°C 但極乾燥，汗液仍能快速蒸發帶走熱量（Tw 約 21°C）。"
          ],
          conceptBasis: "濕球溫度綜合溫度與濕度，反映蒸發冷卻能達到的最低溫度上限。",
          optionAnalysis: {
            A: "錯誤：極乾燥環境下汗水蒸發極快，仍能有效帶走體熱。",
            B: "正確：高溫高濕使濕球溫度逼近皮膚溫度，蒸發散熱機制失效最致命。",
            C: "錯誤：濕球溫度由氣溫與濕度決定，與日照非唯一關聯。",
            D: "錯誤：環境高於皮膚溫度時，傳導與輻射反而會使人體吸熱。"
          }
        }
      }
    ],

    "e3-1-u2": [
      {
        id: "earth-e3-1-u2-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養・赤道無颱風與科氏力",
        stem: "統計百年來西北太平洋熱帶氣旋生成位置，會發現南北緯 5° 以內的赤道海域幾乎從未生成颱風，絕大多數颱風生成於南北緯 5°～20° 之間。此現象最主要的動力學原因為何？",
        options: [
          { label: "A", text: "赤道海水溫度過低，無法提供足夠潛熱" },
          { label: "B", text: "赤道地區終年受副熱帶高壓下沉氣流籠罩" },
          { label: "C", text: "赤道附近科氏參數 f = 2Ωsinφ 趨近於零，空氣直接湧入填平低壓而無法旋轉組織成氣旋" },
          { label: "D", text: "赤道上空垂直風切過小，無法產生對流雲" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "熱帶氣旋需要足夠的科氏力使輻合氣流偏轉旋轉，才能維持低壓中心不致迅速被填塞。",
            "赤道 φ = 0° 時 f = 2Ω sin0° = 0，缺乏旋轉啟動機制，故南北緯 5° 內幾乎無颱風生成。"
          ],
          conceptBasis: "科氏力為熱帶氣旋旋轉組織的必要動力條件。",
          optionAnalysis: {
            A: "錯誤：赤道海溫通常高於 28°C，熱能極為充沛。",
            B: "錯誤：赤道為低壓輻合上升帶（ITCZ），非副熱帶高壓。",
            C: "正確：赤道附近科氏力過弱，無法使入流氣流偏轉形成氣旋渦旋。",
            D: "錯誤：垂直風切「小」反而是有利颱風發展的條件。"
          }
        }
      },
      {
        id: "earth-e3-1-u2-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・臺灣梅雨滯留鋒與西南氣流",
        stem: "每年 5、6 月臺灣進入梅雨季，地面天氣圖常出現呈東北—西南走向的滯留鋒面徘徊於臺灣上空。若此時鋒面南側伴隨強勁的「低層西南噴流（LLJ）」，最常為臺灣中南部山區帶來何種天氣災害？",
        options: [
          { label: "A", text: "晴朗乾熱的持續性焚風" },
          { label: "B", text: "極地寒流南下造成的平地降雪" },
          { label: "C", text: "大範圍下沉逆溫導致連日濃霧無雨" },
          { label: "D", text: "源源不絕的暖濕水氣遇中央山脈抬升與鋒面輻合，引發致災性豪大雨與土石流" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "低層西南噴流如同高效率水氣輸送帶，自南海與孟加拉灣將大量暖濕不穩定空氣直送臺灣中南部。",
            "氣流遇滯留鋒面抬升並受中央山脈地形強迫舉升，極易在山區與迎風面連續降下數百毫米致災豪雨。"
          ],
          conceptBasis: "梅雨滯留鋒配合低層西南噴流與地形舉升，是臺灣致災豪雨的重要型態。",
          optionAnalysis: {
            A: "錯誤：中南部此時為西南氣流迎風面，多豪雨而非焚風。",
            B: "錯誤：5、6 月為暖季，無平地降雪條件。",
            C: "錯誤：鋒面與強西南氣流屬強烈上升對流環境，非下沉逆溫。",
            D: "正確：充沛水氣輸送結合鋒面與地形抬升造成劇烈豪雨。"
          }
        }
      },
      {
        id: "earth-e3-1-u2-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・溫帶氣旋與高空槽配置",
        stem: "北半球中緯度 500 hPa 高空天氣圖上呈現明顯的羅士比波槽脊結構。氣象預報員欲尋找未來 24 小時「地面溫帶氣旋最容易快速加深發展」的區域，應重點鎖定高空槽線的哪一側？",
        options: [
          { label: "A", text: "高空槽線前側（東側），因該處盛行高空水平輻散，抽吸底層空氣上升使地面氣壓下降" },
          { label: "B", text: "高空槽線後側（西側），因該處高空輻合可使地面氣壓驟降" },
          { label: "C", text: "高空暖脊正下方，因下沉氣流會加深氣旋" },
          { label: "D", text: "副熱帶高壓中心正下方" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "高空西風流經羅士比槽前（東側）時，氣柱渦度變化誘發高空水平輻散（空氣向四周散開）。",
            "高空空氣抽離使整層氣柱質量減少、地面氣壓降低，並迫使底層氣流輻合上升，加速溫帶氣旋發展。"
          ],
          conceptBasis: "高空槽前輻散對應地面氣旋（低壓）發展；槽後（脊前）輻合對應地面反氣旋（高壓）。",
          optionAnalysis: {
            A: "正確：高空槽前輻散抽吸是地面溫帶氣旋加深的關鍵動力引擎。",
            B: "錯誤：槽後為高空輻合下沉區，對應地面高壓而非低壓加深。",
            C: "錯誤：暖脊伴隨下沉穩定氣流，不利氣旋加深。",
            D: "錯誤：副熱帶高壓中心為大範圍下沉晴朗區。"
          }
        }
      },
      {
        id: "earth-e3-1-u2-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・颱風危險半圓與可航半圓",
        stem: "一強烈颱風在西北太平洋以 20 km/h 穩定「向西」直撲臺灣。若僅考慮颱風自身逆時針環流風速與颱風整體移動速度的向量疊加，請問面對颱風前進方向（向西看），哪一側的實測風速較強（稱危險半圓）？",
        options: [
          { label: "A", text: "颱風中心南側（前進方向左側），因環流西風與移速相疊加" },
          { label: "B", text: "颱風中心北側（前進方向右側），因北側環流吹東風與颱風向西移速同向疊加" },
          { label: "C", text: "颱風南北兩側風速永遠完全對稱" },
          { label: "D", text: "颱風正中心眼區內風速最強" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "北半球颱風為逆時針旋轉：中心北側吹東風（向西吹），中心南側吹西風（向東吹）。",
            "颱風整體向西移動，與北側的東風（向西）方向一致，風速相加故北側（前進方向右側）為風浪最強的「危險半圓」。"
          ],
          conceptBasis: "北半球熱帶氣旋前進方向的「右側」因環流風與移速同向疊加，為危險半圓。",
          optionAnalysis: {
            A: "錯誤：南側吹西風（向東），與颱風向西移動方向相反，風速抵銷較弱（可航半圓）。",
            B: "正確：北側環流向西與颱風西移同向相加，風速最強。",
            C: "錯誤：移動中的颱風因速度向量疊加，兩側風速並不對稱。",
            D: "錯誤：颱風眼內為微弱下沉晴朗微風區，最強風在眼牆。"
          }
        }
      },
      {
        id: "earth-e3-1-u2-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 熱力風與高空西風增強",
        stem: "[超綱延伸] 大氣動力學中的「熱力風（Thermal Wind）」關係指出：當水平方向存在南暖北冷的溫度梯度時，高空西風速必隨高度遞增（垂直風切為西風）。據此推論，為何中緯度對流層頂（約 10～12 km）會出現風速最強的西風噴流，且進入平流層後西風反而開始減弱？",
        options: [
          { label: "A", text: "因為對流層頂處氣壓剛好降為零，空氣失去摩擦力" },
          { label: "B", text: "因為平流層底部沒有任何地球自轉科氏力" },
          { label: "C", text: "因整個對流層皆呈南暖北冷使西風持續隨高度累加，至對流層頂達極大值；進入平流層後極地較暖、赤道較冷（溫差反轉），使西風隨高度減弱" },
          { label: "D", text: "因太陽紫外線在對流層頂將所有空氣分子推向東方" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "對流層內由地面至對流層頂皆為低緯暖、高緯冷，依熱力風關係西風隨高度不斷累加，故在對流層頂附近達到極大值形成西風噴流。",
            "越過對流層頂進入下平流層後，因赤道對流層頂極高極冷（~−80°C）而極地對流層頂較低較暖（~−55°C），水平溫度梯度反轉，西風遂隨高度遞減。"
          ],
          conceptBasis: "熱力風原理連結水平溫度梯度與地轉風垂直風切，完美解釋噴流位於對流層頂之高度。",
          optionAnalysis: {
            A: "錯誤：對流層頂氣壓約 200～250 hPa，遠非零。",
            B: "錯誤：科氏力取決於緯度與風速，平流層同樣受科氏力支配。",
            C: "正確：對流層南暖北冷累加西風，下平流層溫差反轉削弱西風，故極大值落於對流層頂。",
            D: "錯誤：噴流動力源自南北溫差與地轉熱力風平衡，非紫外線光壓推動。"
          }
        }
      },
      {
        id: "earth-e3-1-u2-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 旋衡風平衡與龍捲風",
        stem: "[超綱延伸] 龍捲風漏斗直徑通常僅數十至數百公尺，切向風速卻可達 80 m/s 以上。比較龍捲風內部的離心加速度（v²/R）與科氏加速度（fv），會發現 v²/R 遠大於 fv 達數百倍以上（羅斯貝數 Ro ≫ 1）。此現象說明龍捲風內部主要滿足何種力平衡？",
        options: [
          { label: "A", text: "地轉風平衡（氣壓梯度力與科氏力平衡）" },
          { label: "B", text: "靜力平衡（僅有垂直重力與氣壓梯度平衡）" },
          { label: "C", text: "摩擦平衡（僅有摩擦力與科氏力平衡）" },
          { label: "D", text: "旋衡風平衡（極強氣壓梯度力直接提供高速圓周運動所需之向心力，科氏力可忽略）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "計算量級：取 v = 80 m/s、R = 100 m，v²/R = 64 m/s²；而 fv ≈ 10⁻⁴ × 80 = 0.008 m/s²，兩者相差近萬倍！",
            "因此龍捲風尺度下科氏力幾乎可忽略，由極陡峭的中心低壓氣壓梯度力直接提供向心力，稱「旋衡風平衡（Cyclostrophic Balance）」。"
          ],
          conceptBasis: "小尺度高速渦旋（如龍捲風、塵捲風）羅斯貝數 Ro ≫ 1，由氣壓梯度力與離心力構成旋衡平衡。",
          optionAnalysis: {
            A: "錯誤：地轉平衡僅適用 Ro ≪ 1 的大尺度平直高空氣流。",
            B: "錯誤：靜力平衡描述垂直方向受力，非水平高速旋轉。",
            C: "錯誤：摩擦力無法獨立維持高速圓周旋轉。",
            D: "正確：龍捲風內科氏力極微，氣壓梯度力直接平衡向心加速度（旋衡平衡）。"
          }
        }
      }
    ],

    "e3-1-u3": [
      {
        id: "earth-e3-1-u3-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養・夜間衛星雲圖選擇",
        stem: "強烈颱風預計於深夜 11 時登陸花蓮，氣象主播須在晚間 10 時播報即時颱風眼與眼牆對流雲系結構。請問此時主播「最適合」與「無法使用」的衛星雲圖分別為何？",
        options: [
          { label: "A", text: "最適合紅外線色調強化雲圖；無法使用可見光雲圖" },
          { label: "B", text: "最適合可見光雲圖；無法使用紅外線雲圖" },
          { label: "C", text: "兩者皆無法使用，夜間只能靠目視觀測" },
          { label: "D", text: "兩者畫質與資訊在深夜完全相同" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "可見光雲圖依賴雲層反射太陽光，深夜無太陽照射，畫面全黑無法使用。",
            "紅外線雲圖偵測雲頂自身發出的熱紅外長波輻射，24 小時皆可用，且色調強化能清晰凸顯眼牆極冷雲頂（深對流強降雨區）。"
          ],
          conceptBasis: "紅外線雲圖全天候可用；可見光雲圖僅限白天。",
          optionAnalysis: {
            A: "正確：深夜無陽光故可見光無效，須用紅外線色調強化雲圖追蹤眼牆對流。",
            B: "錯誤：可見光在深夜全黑無法觀測。",
            C: "錯誤：紅外線與水氣頻道皆可全天候觀測。",
            D: "錯誤：夜間可見光無影像，兩者截然不同。"
          }
        }
      },
      {
        id: "earth-e3-1-u3-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・雙極化雷達與冰雹辨識",
        stem: "現代升級的「雙極化都卜勒氣象雷達」可同時發射水平與垂直兩種偏振方向的微波。雨滴在下落時受空氣阻力壓扁呈「扁麵包狀」（水平寬度大於垂直高度），而翻滾的冰雹則近似球形。氣象人員藉此可大幅提升對何種資訊的準確度？",
        options: [
          { label: "A", text: "直接量測海底板塊的隱沒速度" },
          { label: "B", text: "精準辨識雨滴、冰雹、雪片與非氣象回波（如鳥群、昆蟲、地形雜波），並改善定量降雨估計" },
          { label: "C", text: "取代所有地面溫度計直接量測地表氣溫" },
          { label: "D", text: "穿透 10 公里厚中央山脈消除所有地形遮蔽" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "比較水平與垂直極化回波功率比（差異反射率 Z_DR），可區分扁平大雨滴（Z_DR 大）與近球形翻滾冰雹（Z_DR 近零），亦能濾除雜亂形狀的鳥群、昆蟲與地物雜波。",
            "精確區分降水粒子相態大幅提升豪雨估計與冰雹預警能力。"
          ],
          conceptBasis: "雙極化雷達利用粒子形狀與方向差異，精準辨識雨、雹、雪及非氣象雜波。",
          optionAnalysis: {
            A: "錯誤：氣象雷達微波無法穿透海水與岩石偵測板塊。",
            B: "正確：雙極化參數可分辨粒子形狀與相態，提升降雨估計與冰雹預警。",
            C: "錯誤：氣象雷達無法直接量測地面空氣溫度。",
            D: "錯誤：微波仍會被山脈岩體阻擋，雙極化無法穿山。"
          }
        }
      },
      {
        id: "earth-e3-1-u3-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・都卜勒雷達中氣旋預警",
        stem: "美國國家氣象局預報員在都卜勒雷達「徑向風場圖」上，發現一超級胞雷雨南側出現一對極度緊鄰的亮綠色（強烈朝雷達吹，−30 m/s）與亮紅色（強烈遠離雷達吹，+30 m/s）區塊，同時反射率圖呈現明顯「鉤狀回波（Hook Echo）」。此時最應立即發布何種警報？",
        options: [
          { label: "A", text: "低溫特報與寒流警報" },
          { label: "B", text: "高壓晴朗紫外線過量警報" },
          { label: "C", text: "龍捲風警報（該紅綠速度偶極代表強烈旋轉的中尺度氣旋與潛在龍捲風）" },
          { label: "D", text: "沙塵暴與乾旱警報" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "緊鄰的正負極值徑向風偶極代表極小水平距離內存在強烈氣旋式旋轉（強切變渦旋）。",
            "配合反射率圖上的鉤狀回波（雨帶被強中氣旋捲入），是超級胞孕育龍捲風最經典的雷達預警特徵。"
          ],
          conceptBasis: "都卜勒速度偶極＋鉤狀回波為龍捲風即時預警的黃金指標。",
          optionAnalysis: {
            A: "錯誤：超級胞與鉤狀回波屬劇烈暖季對流，非寒流。",
            B: "錯誤：強雷達回波與旋轉風場代表劇烈風暴，非高壓晴朗。",
            C: "正確：強正負徑向風偶極搭配鉤狀回波是龍捲風中氣旋的典型特徵。",
            D: "錯誤：高反射率降水鉤狀回波與乾旱沙塵無關。"
          }
        }
      },
      {
        id: "earth-e3-1-u3-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・颱風路徑潛勢圈解讀",
        stem: "中央氣象署發布的颱風路徑潛勢預報圖上，第 24 小時的白色虛線圓圈半徑較小，第 120 小時的圓圈則涵蓋整個臺灣與周遭大片海域。關於此「70% 機率圓（潛勢圈）」隨時間擴大的正確解讀為何？",
        options: [
          { label: "A", text: "代表颱風在 5 天後暴風半徑必定會膨脹成原來的 5 倍大" },
          { label: "B", text: "代表 5 天後颱風中心絕對不會落在圓圈之外" },
          { label: "C", text: "代表颱風移動速度在 5 天後必定降為零" },
          { label: "D", text: "代表預報時間越長，混沌誤差累積使颱風中心位置的不確定性越高，但中心仍有 30% 機率落於圈外" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "70% 機率潛勢圈是依據歷史預報誤差與系集離散度繪製的「中心位置不確定範圍」，並非暴風圈大小。",
            "隨預報時效拉長，誤差增長使潛勢圈擴大，且依定義仍有 30% 機率中心會偏出圈外。"
          ],
          conceptBasis: "潛勢圈反映路徑預報不確定性，非颱風暴風半徑。",
          optionAnalysis: {
            A: "錯誤：切勿將路徑誤差圈與實際七級風暴風半徑混為一談。",
            B: "錯誤：70% 機率圈意味著仍有 30% 機率落在圈外。",
            C: "錯誤：圈的大小與颱風移速是否歸零無關。",
            D: "正確：反映長期預報誤差累積，且保留 30% 落於圈外的可能性。"
          }
        }
      },
      {
        id: "earth-e3-1-u3-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 福衛七號掩星資料同化",
        stem: "[超綱延伸] 臺灣與美國合作的「福爾摩沙衛星七號（FORMOSAT-7 / COSMIC-2）」利用 GPS 無線電掩星技術，每天在全球中低緯度大洋上空反演數千筆高垂直解析度的溫度與水氣剖面，並即時送入全球數值天氣預報中心。這對改善西北太平洋颱風預報最關鍵的貢獻為何？",
        options: [
          { label: "A", text: "直接發射雷射打散海面上的颱風雲牆" },
          { label: "B", text: "填補廣大洋面缺乏探空氣球的觀測空白，透過「資料同化」大幅降低模式初始場誤差" },
          { label: "C", text: "徹底消除大氣混沌效應，使 100 天後的逐日預報 100% 準確" },
          { label: "D", text: "取代超級電腦運算，讓預報不需再求解流體方程" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "廣大熱帶洋面幾乎沒有地面測站與探空氣球，導致數值模式初始場在海上誤差偏大。",
            "福衛七號掩星觀測不受雲雨阻擋，能提供精準的海洋大氣垂直剖面，經資料同化顯著修正初始場，提升颱風路徑與強度預報準確率。"
          ],
          conceptBasis: "無線電掩星觀測填補洋面資料缺口，強化資料同化初始場品質。",
          optionAnalysis: {
            A: "錯誤：衛星僅做被動無線電遙測，無法改變颱風。",
            B: "正確：補足洋面垂直大氣觀測缺口，提升數值模式初始場精度。",
            C: "錯誤：資料同化可縮減初始誤差、延長有效預報期，但無法打破約兩週的混沌極限。",
            D: "錯誤：觀測資料仍須同化進超級電腦求解數值模式。"
          }
        }
      },
      {
        id: "earth-e3-1-u3-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 數值模式網格解析度與臺灣地形",
        stem: "[超綱延伸] 過去全球氣象模式水平網格間距約 25～50 km，在模式中臺灣高達 3952 m 的玉山與中央山脈被平滑成不到 1500 m 的小丘；近年區域高解析模式將網格加密至 1～3 km 後，臺灣梅雨與颱風雨量預報準確率顯著提升。其最主要的物理原因為何？",
        options: [
          { label: "A", text: "網格加密後地球重力加速度變大，使雨滴落得更快" },
          { label: "B", text: "網格加密後不再需要考慮地球自轉科氏力" },
          { label: "C", text: "高解析網格能真實呈現中央山脈陡峭地形舉升與過山繞流，並可直接顯式解析中尺度對流胞" },
          { label: "D", text: "網格加密使計算時間縮短為原本的千分之一" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "粗網格過度平滑臺灣地形，嚴重低估迎風面地形舉升降雨與背風面焚風效應。",
            "1～3 km 公里級網格能逼真解析陡峭山脊與河谷，且可顯式模擬積雨雲對流胞，無須完全依賴粗糙的對流參數化。"
          ],
          conceptBasis: "公里級高解析網格可精確描繪複雜地形強迫與顯式解析深對流系統。",
          optionAnalysis: {
            A: "錯誤：物理常數不會隨模式網格改變。",
            B: "錯誤：科氏力仍須納入原始方程組計算。",
            C: "正確：真實地形解析＋顯式對流模擬大幅提升臺灣複雜地形下的定量降雨預報。",
            D: "錯誤：水平網格縮為 1/10，為維持數值穩定時間步長亦須縮為 1/10，總計算量暴增約 1000 倍！"
          }
        }
      }
    ],

    "e3-2-u1": [
      {
        id: "earth-e3-2-u1-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養・臺灣東北部湧升流漁場",
        stem: "臺灣東北部彭佳嶼附近海域終年海溫較周遭黑潮水低約 2～4°C，且是臺灣極為重要的鎖管與鯖鰺漁場。海洋學家指出該處存在常年性的「冷水湧升（湧升流）」，其最主要的成因與生態效應為何？",
        options: [
          { label: "A", text: "北極冰山漂流至此融化降溫並帶來北極魚群" },
          { label: "B", text: "河川洪水把陸地冷水直接推入深海形成沉降流" },
          { label: "C", text: "海底火山噴發熱液使表層海水蒸發降溫" },
          { label: "D", text: "深厚湍急的黑潮主流撞擊東海陸棚陡坡受地形抬升，將深層低溫高營養鹽海水帶至表層透光層" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "黑潮沿臺灣東岸北上至東北部時，遭遇水深由數千公尺驟淺至百餘公尺的東海大陸棚邊緣。",
            "地形阻擋迫使黑潮次表層冷水沿陸坡爬升湧出，提供浮游植物充足硝酸鹽與磷酸鹽，形成豐富漁場。"
          ],
          conceptBasis: "地形誘發湧升流（黑潮撞擊東海陸坡）是臺灣東北部常年冷渦與豐沛漁場的主因。",
          optionAnalysis: {
            A: "錯誤：北極冰山在副熱帶前早已完全融化。",
            B: "錯誤：沉降流是表層貧營養水下沉，不會造就湧升漁場。",
            C: "錯誤：海底熱液範圍極局部且為高溫水，非大面積冷水團主因。",
            D: "正確：黑潮撞擊陸棚陡坡產生地形湧升，帶上豐富深層營養鹽。"
          }
        }
      },
      {
        id: "earth-e3-2-u1-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・聖嬰現象與赤道湧升",
        stem: "正常年份下，赤道太平洋盛行東風（信風），透過艾克曼傳輸將赤道表層海水分別向北半球（右偏）與南半球（左偏）推開，形成赤道湧升流與東冷西暖的海溫分布。當「聖嬰現象（El Niño）」爆發、赤道東風大幅減弱甚至反轉時，東太平洋赤道海域會出現何種變化？",
        options: [
          { label: "A", text: "表層離岸與赤道輻散減弱、斜溫層加深、湧升流衰退，表層海溫異常偏暖且漁獲驟減" },
          { label: "B", text: "湧升流加倍增強，祕魯外海海溫驟降 5°C" },
          { label: "C", text: "西太平洋暖水全數堆積在印尼，東太平洋全面乾旱" },
          { label: "D", text: "科氏力方向在赤道反轉，導致南北太平洋環流倒轉" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "信風減弱使向西推送暖水的力量消失，原本堆在西太平洋的暖水回流向東，壓深東太平洋斜溫層。",
            "東太平洋湧升流減弱且湧上來的也變成較暖的貧營養水，導致表層海溫顯著偏暖、祕魯降雨暴增且漁業重創。"
          ],
          conceptBasis: "聖嬰年信風減弱 → 東太平洋斜溫層加深、湧升衰退、海溫偏暖。",
          optionAnalysis: {
            A: "正確：聖嬰年東太平洋湧升衰退、斜溫層變深、表層異常增暖且漁獲銳減。",
            B: "錯誤：湧升增強與海溫偏冷是「反聖嬰（La Niña）」的特徵。",
            C: "錯誤：暖水堆積西側、東側乾旱是正常或反聖嬰年狀態。",
            D: "錯誤：地球自轉方向不變，科氏力方向絕不會反轉。"
          }
        }
      },
      {
        id: "earth-e3-2-u1-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・海嘯前兆海水退潮與應變",
        stem: "2004 年南亞大海嘯發生前，許多海灘先出現海水異常大幅退潮、裸露數百公尺海床的詭異現象，數分鐘後滔天巨浪隨即撲來。從波浪物理來看，這代表該處海岸首先迎來了海嘯波的哪一部位？且海面上遠洋漁船若接獲海嘯警報，應如何應變最安全？",
        options: [
          { label: "A", text: "首先迎來波峰；遠洋漁船應立刻全速衝回淺水港口避難" },
          { label: "B", text: "首先迎來波谷（海面下陷導致退潮）；在深海的船隻應駛向更深外海，避免留在淺水港內遭淺化巨浪掀翻" },
          { label: "C", text: "首先迎來潮汐大退潮；漁船在任何水深都會被數十公尺巨浪吞沒" },
          { label: "D", text: "首先迎來深水波頻散；漁船應在防波堤正前方下錨" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "若海嘯波谷先抵達海岸，會出現異常劇烈退潮，緊接著便是高聳波峰襲岸。",
            "海嘯在深海波高僅數十公分、坡度極緩，深海船隻幾乎無感；一旦進入淺水港口，淺化效應會使波高暴增至數公尺以上並產生狂暴海流，故深海船隻應駛往深水外海避難。"
          ],
          conceptBasis: "海嘯波谷先抵岸造成異常退潮；深海波高極小、近岸淺化最具毀滅性。",
          optionAnalysis: {
            A: "錯誤：退潮是波谷先抵，且衝回淺水港極度危險。",
            B: "正確：波谷先抵造成退潮，深海處海嘯波高極小，船隻駛向深海最安全。",
            C: "錯誤：此非天文潮汐，且海嘯在深海波高通常小於 1 m。",
            D: "錯誤：防波堤淺水區正是淺化巨浪與湧流最致命處。"
          }
        }
      },
      {
        id: "earth-e3-2-u1-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・太平洋垃圾帶與艾克曼輻合",
        stem: "北太平洋中緯度副熱帶海域存在著名的「太平洋垃圾帶（Great Pacific Garbage Patch）」，大量漂浮塑膠微粒長年匯聚在此海域中心難以散去。此現象最直接與下列哪種物理海洋機制有關？",
        options: [
          { label: "A", text: "該處為深海海溝，強大重力把塑膠吸向中心" },
          { label: "B", text: "該處終年吹襲強勁龍捲風把垃圾捲成一團" },
          { label: "C", text: "信風與盛行西風所驅動的艾克曼淨傳輸皆指向副熱帶環流中心，造成表層海水輻合與漂浮物聚集" },
          { label: "D", text: "該處海水結冰將塑膠全部凍結在海面上" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "北半球低緯度吹東北信風，艾克曼淨傳輸右偏 90° 指向西北；中緯度吹盛行西風，艾克曼淨傳輸右偏 90° 指向南方。",
            "南北兩股艾克曼淨傳輸在副熱帶環流中心匯聚（艾克曼輻合），海水緩慢下沉而浮力大的塑膠垃圾便被困在海面中心累積。"
          ],
          conceptBasis: "副熱帶大洋環流中心為艾克曼輻合下沉區，形成海面水丘與漂浮物聚集帶。",
          optionAnalysis: {
            A: "錯誤：重力不會將水平漂浮物吸向大洋中央。",
            B: "錯誤：副熱帶高壓中心風力微弱平靜，無終年龍捲風。",
            C: "正確：東北信風與西風的艾克曼傳輸皆指向環流中心，造成漂浮垃圾匯聚。",
            D: "錯誤：副熱帶北太平洋終年溫暖不結冰。"
          }
        }
      },
      {
        id: "earth-e3-2-u1-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 海洋熱膨脹與海平面上升",
        stem: "[超綱延伸] 根據 IPCC AR6 報告，過去百年全球平均海平面上升約 20 cm，其中約一半來自陸地冰川與冰蓋融化，另一半則來自「海水熱膨脹（比容海平面上升）」。為何海洋表層與中層僅增溫不到 1°C，就足以貢獻如此可觀的海平面升幅？",
        options: [
          { label: "A", text: "因為海水溫度升高會使水分子分裂成氫氣與氧氣而體積暴增" },
          { label: "B", text: "因為融冰只會發生在北極海冰，對海平面完全無貢獻" },
          { label: "C", text: "因為海水鹽度隨暖化暴增，鹽晶體把海面撐高" },
          { label: "D", text: "因為海洋吸收了地球系統逾 90% 的額外暖化熱量，且全球海洋平均水深達數千公尺，微小體膨脹率乘上龐大水柱厚度即累積出十餘公分抬升" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "地球暖化多餘熱能超過 90% 儲存在海洋中；海水受熱密度微降、體積膨脹（ΔH = α_T · H · ΔT）。",
            "雖然海水熱膨脹係數 α_T 僅約 2×10⁻⁴ /°C，但乘上數百至數千公尺深的水柱厚度，即可造成顯著且長達數世紀的持續海平面上升。"
          ],
          conceptBasis: "海洋吸收 >90% 暖化熱能，深厚水體的熱膨脹是海平面上升兩大主因之一。",
          optionAnalysis: {
            A: "錯誤：1°C 溫升不可能使水分子電解分解。",
            B: "錯誤：漂浮的北極海冰融化確實幾乎不抬升海平面（阿基米德原理），但陸地冰川與格陵蘭／南極冰蓋融水會直接增加海水總量。",
            C: "錯誤：融冰與降水不會使全球總鹽量憑空增加。",
            D: "正確：龐大水深乘上熱膨脹率，使海水吸熱膨脹成為海平面上升核心貢獻者。"
          }
        }
      },
      {
        id: "earth-e3-2-u1-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 海洋酸化與 CCD 上移",
        stem: "[超綱延伸] 全球海洋持續吸收人為排放的 CO₂，使深海碳酸鹽飽和度下降，導致「碳酸鈣補償深度（CCD）」逐漸變淺（向上移動）。若此趨勢持續數世紀，對全球海洋生態與海底沉積物的長期影響為何？",
        options: [
          { label: "A", text: "高緯度冷水與深海碳酸鈣外殼生物（如翼足類、冷水珊瑚）率先面臨溶解威脅，海底能保存鈣質軟泥的面積縮減" },
          { label: "B", text: "深海所有玄武岩洋殼會全數溶解消失" },
          { label: "C", text: "鈣質軟泥將能覆蓋至水深 10,000 公尺的馬里亞納海溝底部" },
          { label: "D", text: "海水 pH 值將快速升高至 9.5 以上" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "低溫海水能溶解更多 CO₂，因此高緯度冷水與深海的碳酸鹽飽和度原本就最低，酸化使這些海域率先呈現碳酸鈣未飽和，直接威脅翼足類與冷水珊瑚。",
            "同時 CCD 上移代表鈣質開始完全溶解的深度變淺，海底能保留鈣質軟泥的範圍隨之縮小。"
          ],
          conceptBasis: "海洋酸化壓低碳酸鹽飽和度並使 CCD 變淺，高緯冷水與深海鈣化生物首當其衝。",
          optionAnalysis: {
            A: "正確：冷水與深海率先未飽和，鈣化生物受脅且海底鈣質軟泥分布面積縮小。",
            B: "錯誤：玄武岩為矽酸鹽火成岩，不會因海水微幅酸化而溶解消失。",
            C: "錯誤：CCD 上移使鈣質軟泥保存深度變淺，絕不可能延伸至萬米海溝。",
            D: "錯誤：吸收 CO₂ 使 pH 下降，而非升高至 9.5。"
          }
        }
      }
    ],

    "e3-2-u2": [
      {
        id: "earth-e3-2-u2-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養・臺灣東部地震與板塊聚合",
        stem: "2024 年 4 月 3 日花蓮外海發生芮氏規模 7.2 強震（0403 花蓮地震），伴隨劇烈逆斷層錯動與沿岸些微抬升。從臺灣區域板塊構造來看，這類頻繁發生於花蓮外海與花東縱谷一帶的逆衝型大地震，最直接源自何種地質作用？",
        options: [
          { label: "A", text: "歐亞板塊與北美板塊在臺灣海峽發生張裂" },
          { label: "B", text: "菲律賓海板塊向西北快速擠壓歐亞板塊，在聚合碰撞帶累積巨大壓應力並沿逆斷層釋放" },
          { label: "C", text: "花東外海地函熱柱岩漿崩塌引發陷落地震" },
          { label: "D", text: "月球潮汐力直接將海岸山脈向上拉起" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "菲律賓海板塊以約 8 cm/yr 向西北聚合碰撞歐亞板塊，花東一帶承受全球最強烈的水平壓縮應力之一。",
            "應力長期累積於花東縱谷與外海逆斷層系統，破裂釋放時即造成強震與地殼同震抬升。"
          ],
          conceptBasis: "臺灣東部強震多為板塊聚合擠壓所致的逆衝斷層錯動。",
          optionAnalysis: {
            A: "錯誤：臺灣位於歐亞與菲律賓海板塊聚合帶，非北美板塊張裂帶。",
            B: "正確：菲海板塊西北向擠壓累積壓應力，引發逆衝型強震與抬升。",
            C: "錯誤：花東外海並非地函熱柱構造。",
            D: "錯誤：潮汐應力極微，非規模 7 強震主因。"
          }
        }
      },
      {
        id: "earth-e3-2-u2-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・石門水庫淤積與海岸線連動",
        stem: "臺灣多數水庫（如曾文、石門、霧社水庫）面臨嚴重的泥沙淤積問題，同時下游西岸沙灘卻面臨嚴重缺沙侵蝕。近年水利署積極推動「水庫水力排沙隧道」與「清淤土方回填海岸養灘」，此策略在地球系統觀點上具有何種雙重意義？",
        options: [
          { label: "A", text: "僅能增加發電量，對海岸侵蝕完全沒有幫助" },
          { label: "B", text: "會使水庫蓄水容量加速歸零並加劇海嘯" },
          { label: "C", text: "既可延長水庫蓄水壽命，又能恢復「山脈—河川—海岸」自然輸沙系統，緩解下游沙岸侵蝕退縮" },
          { label: "D", text: "能將泥沙轉化為地下水解決高鐵沿線地層下陷" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "山脈侵蝕產出的泥沙原本是西海岸沙洲與沙灘的天然建材，卻被水庫大壩攔截堆積在庫底成為負擔。",
            "透過水力排沙與清淤養灘，能同時恢復水庫庫容並補充海岸漂沙收支，是兼顧防洪、供水與國土保育的系統思維。"
          ],
          conceptBasis: "連通山—河—海的泥沙收支循環，可同步緩解水庫淤積與海岸侵蝕兩大難題。",
          optionAnalysis: {
            A: "錯誤：排沙補注沙源正是緩解沙岸侵蝕的治本做法。",
            B: "錯誤：排沙是為了「保留」庫容而非歸零，且與海嘯無關。",
            C: "正確：打通流域輸沙鏈，同步解決水庫淤積與海岸缺沙退縮。",
            D: "錯誤：泥沙回填海灘無法取代深層地下水補注。"
          }
        }
      },
      {
        id: "earth-e3-2-u2-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・彰化雲林地層下陷與高鐵安全",
        stem: "臺灣高鐵行經彰化溪州至雲林虎尾路段，曾因沿線農工業與民生長期超抽深層地下水，造成橋墩出現「差異沉陷」而威脅行車安全。除了封填違法深水井外，下列哪一項水資源調度措施最有助於從根本減緩該區地層下陷？",
        options: [
          { label: "A", text: "在橋墩旁加鑿更深的抽水井把地底水分抽乾" },
          { label: "B", text: "將海水直接灌入高鐵沿線農田灌溉" },
          { label: "C", text: "在橋墩上方堆放大量巨石壓實地層" },
          { label: "D", text: "興建湖山水庫與地面水聯通管網供應民生工業用水，並搭配枯水期合理輪灌以降低對深層地下水的依賴" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "地層下陷根源在於「抽水量大於自然補注量」，尤其深層抽水直接導致厚層黏土排水壓密。",
            "提供穩定充足的地面替代水源（如湖山水庫、集集攔河堰聯合調度）讓民眾不必超抽深井，才是減緩下陷的治本之道。"
          ],
          conceptBasis: "地面水與地下水聯合運用、以地面水替代深層抽水，是防治地層下陷的關鍵。",
          optionAnalysis: {
            A: "錯誤：抽乾深層水分只會讓孔隙水壓暴跌、下陷更加劇烈。",
            B: "錯誤：海水鹽分會徹底毀損農田土壤並鹽化淺層地下水。",
            C: "錯誤：增加地表荷載會加大有效應力，加速沉陷。",
            D: "正確：以湖山水庫等地面水替代抽水，能從源頭減少深層地下水超抽。"
          }
        }
      },
      {
        id: "earth-e3-2-u2-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・蘭陽平原張裂與沖繩海槽",
        stem: "臺灣大多數地區承受板塊擠壓而呈現逆斷層與地殼抬升，唯獨東北部的「宜蘭蘭陽平原」與龜山島周邊卻呈現明顯的「張裂下陷」與正斷層活動特徵。此特殊地質環境最主要受下列何種板塊構造延伸影響？",
        options: [
          { label: "A", text: "琉球隱沒帶後方的「沖繩海槽」弧後盆地張裂構造向西南延伸進入蘭陽平原" },
          { label: "B", text: "馬尼拉海溝向北穿過中央山脈直達宜蘭" },
          { label: "C", text: "太平洋中洋脊直接穿過臺灣東北部" },
          { label: "D", text: "宜蘭平原因過度開採石油造成張裂" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "菲律賓海板塊在臺灣東北方沿琉球海溝向北隱沒，在琉球島弧後方拉張出「沖繩海槽」弧後盆地。",
            "沖繩海槽的張裂軸線正好向西南延伸至龜山島與蘭陽平原，形成正斷層、地熱溫泉與平原下陷地貌。"
          ],
          conceptBasis: "沖繩海槽弧後張裂延伸至宜蘭，使東北臺灣呈現與中南部擠壓截然不同的張裂構造。",
          optionAnalysis: {
            A: "正確：沖繩海槽弧後張裂向西南延伸進入蘭陽平原，造成張裂下陷與正斷層。",
            B: "錯誤：馬尼拉海溝位於臺灣南方海域。",
            C: "錯誤：臺灣周邊並無中洋脊通過。",
            D: "錯誤：張裂屬大規模板塊弧後構造作用，非開採石油所致。"
          }
        }
      },
      {
        id: "earth-e3-2-u2-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 臺灣超高侵蝕率與碳封存",
        stem: "[超綱延伸] 地球化學研究發現：臺灣雖僅占全球陸地面積 0.024%，但颱風暴雨將大量山脈碎屑岩與陸地植物有機碳沖刷入海，迅速埋藏於深海海溝與大陸坡沉積物中，使臺灣成為全球單位面積「有機碳掩埋封存效率最高」的熱點之一。此地質過程在長期地質時間尺度上對全球大氣 CO₂ 扮演何種角色？",
        options: [
          { label: "A", text: "透過快速侵蝕與深海缺氧埋藏，將植物固定的有機碳長期移出大氣—表層系統，扮演重要的長期「碳匯（降溫因子）」" },
          { label: "B", text: "使所有岩石瞬間燃燒釋放大量 CO₂" },
          { label: "C", text: "完全切斷全球水循環使海洋乾涸" },
          { label: "D", text: "讓大氣氧氣濃度在 10 年內下降一半" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "植物行光合作用固定大氣 CO₂ 成為有機碳；若在陸地腐爛會氧化還回大氣，但在臺灣卻常被颱風洪流快速沖入深海並被巨厚泥沙覆蓋隔絕氧氣。",
            "快速埋藏阻止了有機質氧化分解，使碳長期封存於海洋沉積岩中，在百萬年尺度上構成高效的地質碳匯。"
          ],
          conceptBasis: "快速造山＋颱風高輸沙率將陸源有機碳快速深海埋藏，形成顯著地質碳匯。",
          optionAnalysis: {
            A: "正確：快速深海埋藏阻止有機碳氧化重返大氣，構成重要長期碳匯。",
            B: "錯誤：碎屑岩與潮濕有機質入海埋藏不會燃燒。",
            C: "錯誤：河川輸沙入海是正常水循環的一部分。",
            D: "錯誤：有機碳埋藏反而讓光合作用淨產出的 O₂ 留在系統中，不會消耗大氣氧氣。"
          }
        }
      },
      {
        id: "earth-e3-2-u2-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 天然氣水合物相圖判讀",
        stem: "[超綱延伸] 天然氣水合物（可燃冰）須在「高壓、低溫」下才能維持固態穩定。臺灣西南海域深海海床表面水溫約 3～4°C，隨鑽探深度深入海床沉積物下方，壓力雖持續上升，但受「地溫梯度（約每百公尺增溫 3°C）」影響溫度亦持續攀升。請問水合物穩定帶的「底界（BSR）」究竟是由高壓還是高溫所決定？",
        options: [
          { label: "A", text: "因海床下方壓力不足，過於低壓而無法形成水合物" },
          { label: "B", text: "因海床下方缺乏水分子，沉積物完全乾燥" },
          { label: "C", text: "因海床下方地溫隨深度驟降至 −50°C 而凍結成純冰" },
          { label: "D", text: "因地溫梯度使深處溫度超過該壓力下的水合物相變分解溫度，迫使固態水合物分解為游離甲烷氣與水" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "水合物穩定帶的「頂界」（約水深 500 m）受限於水深不足（壓力不夠高、海水太暖）；而「底界（BSR）」位於海床下數百公尺處，壓力已非常充足。",
            "但地熱造成地溫隨深度線性上升，一旦地溫曲線越過水合物相平衡曲線，固態水合物便無法穩定而分解為游離氣，界定出 BSR 底界。"
          ],
          conceptBasis: "水合物穩定帶頂界受限於壓力與表層高溫；底界（BSR）受限於地溫梯度升溫越過相變線。",
          optionAnalysis: {
            A: "錯誤：越深處靜水壓力與上覆岩壓越大，並非壓力不足。",
            B: "錯誤：深海沉積物孔隙飽含海水。",
            C: "錯誤：地球內部地溫隨深度遞增而非遞減。",
            D: "正確：地溫梯度使深處溫度越過水合物相穩定上限而分解為游離氣，形成 BSR 底界。"
          }
        }
      }
    ],

    "e3-2-u3": [
      {
        id: "earth-e3-2-u3-lit1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養・水氣正回饋機制",
        stem: "大氣中含量最多、溫室效應貢獻最大的氣體其實是「水氣（H₂O）」，但氣候政策卻重點管制「二氧化碳（CO₂）」而非直接管制水氣排放。從地球系統回饋角度分析，最核心的科學理由為何？",
        options: [
          { label: "A", text: "水氣停留大氣僅約 9 天且濃度受氣溫（飽和曲線）控制，扮演被動的「正回饋放大器」；長壽命的 CO₂ 才是主導氣溫基準的「溫控旋鈕」" },
          { label: "B", text: "水氣分子完全不吸收紅外線，沒有溫室效應" },
          { label: "C", text: "CO₂ 在大氣中只會停留 1 小時，比較容易管制" },
          { label: "D", text: "人類活動永遠無法改變大氣中的 CO₂ 濃度" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "水氣在大氣中會透過凝結降雨快速循環（平均滯留僅約一週），其上限由氣溫決定：沒有其他升溫驅動，額外排放的水氣會立刻下雨落回地面。",
            "CO₂ 在大氣中可留存數百年至上千年，先提供初始輻射強迫升溫，再透過「水氣正回饋」讓大氣容納更多水氣，使溫室效應翻倍放大。"
          ],
          conceptBasis: "長壽命 CO₂ 是氣候系統的驅動控制旋鈕；短壽命水氣則是受溫度支配的強大回饋放大器。",
          optionAnalysis: {
            A: "正確：水氣短命且受溫控，為回饋角色；長壽命 CO₂ 才是主導長期暖化的驅動因子。",
            B: "錯誤：水氣是極強的溫室氣體，對自然溫室效應貢獻最大。",
            C: "錯誤：CO₂ 滯留期長達數百年以上，遠長於水氣。",
            D: "錯誤：燃燒化石燃料已將大氣 CO₂ 從 280 ppm 推升至逾 420 ppm。"
          }
        }
      },
      {
        id: "earth-e3-2-u3-lit2",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・冰芯與海洋 δ¹⁸O 同步比對",
        stem: "古氣候學家同時比對過去 15 萬年「南極東方站冰芯 δ¹⁸O 曲線」與「太平洋深海有孔蟲 δ¹⁸O 曲線」，並將兩者對齊距今約 2 萬年前的末次盛冰期（LGM）。在末次盛冰期（最寒冷時刻），這兩條曲線的數值特徵應分別為何？",
        options: [
          { label: "A", text: "南極冰芯 δ¹⁸O 達最高值（最重）；深海有孔蟲 δ¹⁸O 亦達最高值（最重）" },
          { label: "B", text: "南極冰芯 δ¹⁸O 達最低值（最輕／最負）；深海有孔蟲 δ¹⁸O 達最高值（最重）" },
          { label: "C", text: "南極冰芯 δ¹⁸O 達最高值（最重）；深海有孔蟲 δ¹⁸O 達最低值（最輕）" },
          { label: "D", text: "兩條曲線在盛冰期皆維持 0‰ 毫無變化" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "盛冰期全球氣溫最低、大陸冰蓋體積最大，大量含輕氧 ¹⁶O 的水氣在移向高緯度極地途中因瑞利分餾使極地降雪極度富集 ¹⁶O（冰芯 δ¹⁸O 最輕／最負）。",
            "同時海洋因失去大量輕氧 ¹⁶O，殘留海水與有孔蟲殼體相對富集重氧 ¹⁸O（有孔蟲 δ¹⁸O 最重／最高）。"
          ],
          conceptBasis: "冰期氧同位素分餾口訣：「冰芯最輕、海洋最重」，兩條曲線呈反相位鏡像。",
          optionAnalysis: {
            A: "錯誤：冰芯在寒冷冰期應為最輕（更負），非最重。",
            B: "正確：盛冰期極地冰芯 δ¹⁸O 最低（最輕），深海有孔蟲 δ¹⁸O 最高（最重）。",
            C: "錯誤：將冰芯與有孔蟲的變化方向完全顛倒。",
            D: "錯誤：冰期—間冰期交替在兩者中皆留下顯著分餾訊號。"
          }
        }
      },
      {
        id: "earth-e3-2-u3-lit3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養・碳預算與淨零排放",
        stem: "IPCC 指出：全球平均升溫幅度與「人類歷史累積 CO₂ 排放總量」幾乎呈正比線性關係。若要將全球暖化穩定控制在某個溫度上限（例如 1.5°C 或 2°C）而不再繼續上升，全球人為 CO₂ 排放必須達成何種條件？",
        options: [
          { label: "A", text: "只要讓每年碳排放量維持與去年相同（停止成長），氣溫就會立刻停止上升" },
          { label: "B", text: "只需將每年碳排放量減半，大氣 CO₂ 濃度就會立即歸零" },
          { label: "C", text: "全球人為 CO₂ 必須達成「淨零排放（排放量等於人為移除量）」，累積排放量停止增加，氣溫升勢才能大致止穩" },
          { label: "D", text: "完全不需減碳，只要增加燃煤發電產生更多硫酸鹽氣膠即可永遠降溫" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "CO₂ 在大氣中極難快速自然清除，如同不斷往浴缸注水：只要每年淨排放量仍大於零（即使維持不變或減半），大氣累積濃度與全球氣溫仍會持續攀升。",
            "唯有達成「淨零排放（Net Zero）」，累積排放量才不再增加，全球均溫升勢才能逐步止穩。"
          ],
          conceptBasis: "暖化取決於累積 CO₂ 排放總量，唯有達成淨零排放才能阻止氣溫繼續上升。",
          optionAnalysis: {
            A: "錯誤：年排放量維持不變代表累積排放仍每年等速增加，氣溫會持續升高。",
            B: "錯誤：減半仍是大於零的淨增量，大氣 CO₂ 仍會持續累積上升。",
            C: "正確：唯有淨零排放使累積排放停止增長，方能穩定全球氣溫。",
            D: "錯誤：氣膠壽命僅數天至數週且嚴重危害健康，CO₂ 卻存留千年，無法靠氣膠長期抵銷。"
          }
        }
      },
      {
        id: "earth-e3-2-u3-lit4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養・2024 年低緯度極光事件",
        stem: "2024 年 5 月太陽爆發一連串強烈 X 級閃焰與多重日冕物質拋射（CME），引發近二十年來最強的 G5 等級超強地磁暴，使原本僅見於南北極圈（緯度 65°～75°）的極光竟然擴張至中低緯度（如美國南部與日本北海道皆清晰可見）。此現象反映地球磁層發生了何種變化？",
        options: [
          { label: "A", text: "地球南北磁極在當天瞬間倒轉 180 度" },
          { label: "B", text: "太陽直接靠近地球至月球軌道距離" },
          { label: "C", text: "平流層臭氧層破洞擴張至全球導致大氣發光" },
          { label: "D", text: "強大太陽風電漿劇烈壓縮磁層並引發磁尾磁重聯，使極光橢圓帶大幅向低緯度擴張" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "多重高速 CME 撞擊地球磁層，特別是當行星際磁場呈南向時，會與地球向陽面北向磁場發生強烈磁重聯。",
            "大量太陽風能量與帶電粒子注入磁尾並加速沉降入高層大氣，使極光橢圓帶顯著向赤道方向（低緯度）擴張。"
          ],
          conceptBasis: "強地磁暴壓縮磁層並注入大量能量，使極光橢圓帶向中低緯度大幅擴張。",
          optionAnalysis: {
            A: "錯誤：地磁倒轉需數千年地核流體演化，不會在單日地磁暴發生。",
            B: "錯誤：日地距離維持約 1 AU 不變。",
            C: "錯誤：極光發生在 100～300 km 熱層，與平流層臭氧洞無關。",
            D: "正確：強 CME 壓縮磁層與磁重聯加速粒子，使極光橢圓帶向低緯擴展。"
          }
        }
      },
      {
        id: "earth-e3-2-u3-lit5",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 永凍土解凍正回饋",
        stem: "[超綱延伸] 北極圈凍土帶（西伯利亞、阿拉斯加、加拿大北部）的永凍土中封存著約 1.5 兆公噸的古代有機碳，幾乎是目前全球大氣含碳量的兩倍。隨北極快速暖化，永凍土解凍後在「積水缺氧」的沼澤環境下，微生物分解有機質會大量釋放何種氣體，並對氣候系統構成何種回饋？",
        options: [
          { label: "A", text: "釋放氮氣（N₂），構成強力冷卻負回饋" },
          { label: "B", text: "釋放甲烷（CH₄）與二氧化碳（CO₂），構成難以人為關閉的碳循環正回饋，進一步放大全球暖化" },
          { label: "C", text: "釋放臭氧（O₃），迅速修補南極臭氧洞" },
          { label: "D", text: "完全轉化為固態鑽石，對大氣毫無影響" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "永凍土解凍後，原本凍結的古植物殘骸甦醒遭微生物分解：有氧處釋放 CO₂，積水厭氧沼澤處則由產甲烷菌釋放強效溫室氣體甲烷（CH₄）。",
            "暖化→永凍土解凍→釋放 CH₄/CO₂→更進一步暖化，形成極具風險的碳循環正回饋。"
          ],
          conceptBasis: "永凍土解凍釋放甲烷與二氧化碳，為重要的高緯度碳循環正回饋與潛在氣候臨界點。",
          optionAnalysis: {
            A: "錯誤：氮氣並非溫室氣體，且厭氧分解產物為甲烷而非大量氮氣。",
            B: "正確：釋放強效溫室氣體 CH₄ 與 CO₂，形成放大暖化的正回饋。",
            C: "錯誤：微生物分解不會產生平流層臭氧。",
            D: "錯誤：鑽石須在地函深處超高溫高壓下形成。"
          }
        }
      },
      {
        id: "earth-e3-2-u3-lit6",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養・[超綱延伸] 地球無大氣輻射平衡溫度",
        stem: "[超綱延伸] 利用史特凡—波茲曼定律計算地球「無大氣溫室效應」下的有效輻射平衡溫度 T_e = [S(1 − α) / (4σ)]^(1/4)，代入現今太陽常數 S = 1361 W/m² 與反照率 α = 0.30，可得 T_e ≈ 255 K（−18°C）。然而地球實際平均地表氣溫約為 288 K（+15°C）。此 33°C 溫差最主要歸因於何者？",
        options: [
          { label: "A", text: "地核放射性元素衰變傳至地表的地熱通量貢獻了 33°C" },
          { label: "B", text: "人類城市冷氣機排放的廢熱使全球均溫升高 33°C" },
          { label: "C", text: "大氣中的自然溫室氣體（水氣、CO₂、CH₄ 等）吸收地表長波紅外輻射並向下逆輻射回地表，提供約 33°C 的自然溫室保溫效應" },
          { label: "D", text: "史特凡—波茲曼定律不適用於地球，僅適用於太陽" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "無大氣時地球有效輻射溫度僅 −18°C，地表將全面冰封。",
            "大氣對太陽短波近乎透明，卻強烈吸收地表發出的紅外線長波並向地表發射逆輻射，使實際地表均溫達宜居的 +15°C（溫差 +33°C 即自然溫室效應）。"
          ],
          conceptBasis: "自然溫室效應提供約 +33°C 保溫（−18°C → +15°C）；人為暖化則是額外增強溫室效應。",
          optionAnalysis: {
            A: "錯誤：地球內部地熱平均通量僅約 0.09 W/m²，遠小於太陽輻射 238 W/m²，對地表均溫貢獻微乎其微。",
            B: "錯誤：人為廢熱僅造成局部都市熱島，對全球平均溫度貢獻遠小於 0.1°C。",
            C: "正確：自然溫室氣體吸收地表長波並向下逆輻射，造就宜居的 +33°C 保溫效果。",
            D: "錯誤：史特凡—波茲曼黑體輻射定律具普適性，同樣適用於行星能量平衡。"
          }
        }
      }
    ]
  };

  window.EARTH_EXTRA_G3 = {
    gradeId: "e3",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
