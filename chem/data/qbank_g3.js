(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function fmtNum(val, digits) {
    var d = typeof digits === "number" ? digits : 2;
    var n = Number(val);
    if (!isFinite(n)) return "0";
    if (Math.abs(n) < Math.pow(10, -(d + 2))) n = 0;
    return n.toFixed(d);
  }

  function fmtSci(val, sigDigits) {
    var d = typeof sigDigits === "number" ? sigDigits : 2;
    var n = Number(val);
    if (!isFinite(n) || n === 0) return "0";
    var sign = n < 0 ? "-" : "";
    var abs = Math.abs(n);
    var exp = Math.floor(Math.log(abs) / Math.LN10);
    var mant = abs / Math.pow(10, exp);
    var rounded = Number(mant.toFixed(d));
    if (rounded >= 10) {
      rounded = rounded / 10;
      exp += 1;
    }
    var supMap = {
      "-": "⁻",
      "0": "⁰",
      "1": "¹",
      "2": "²",
      "3": "³",
      "4": "⁴",
      "5": "⁵",
      "6": "⁶",
      "7": "⁷",
      "8": "⁸",
      "9": "⁹"
    };
    var expStr = String(exp)
      .split("")
      .map(function (ch) {
        return supMap[ch] || ch;
      })
      .join("");
    return sign + rounded.toFixed(d) + " × 10" + expStr;
  }

  function packOptions(entries, rotSeed) {
    var rot = ((rotSeed % 4) + 4) % 4;
    var order = [
      entries[(4 - rot) % 4],
      entries[(5 - rot) % 4],
      entries[(6 - rot) % 4],
      entries[(7 - rot) % 4]
    ];
    var options = [];
    var optionAnalysis = {};
    var answer = "A";
    for (var i = 0; i < 4; i++) {
      var label = LABELS[i];
      var item = order[i];
      options.push({ label: label, text: item.text });
      optionAnalysis[label] = item.reason;
      if (item.isCorrect) {
        answer = label;
      }
    }
    return {
      options: options,
      answer: answer,
      optionAnalysis: optionAnalysis
    };
  }

  function makeId(templateId, variantIndex, seedOffset) {
    return templateId + "-v" + (variantIndex + 1) + (seedOffset ? "-r" + seedOffset : "");
  }

  var staticByUnit = {
    "g3-1-u1": [
      {
        id: "g3-1-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "精選素養",
        questionType: "curated",
        stem: "25°C 時，氨水（NH₃(aq)）的鹼解離常數 Kb = 1.8 × 10⁻⁵。則 0.20 M 氨水溶液中的 [OH⁻] 與 pH 值分別最接近下列何者？（已知 √3.6 ≈ 1.90，log 1.90 ≈ 0.28）",
        options: [
          { label: "A", text: "[OH⁻] ≈ 1.90 × 10⁻³ M，pH ≈ 11.28" },
          { label: "B", text: "[OH⁻] ≈ 1.90 × 10⁻³ M，pH ≈ 2.72" },
          { label: "C", text: "[OH⁻] ≈ 3.60 × 10⁻⁶ M，pH ≈ 8.56" },
          { label: "D", text: "[OH⁻] ≈ 0.20 M，pH ≈ 13.30" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：檢驗近似條件 C₀ / Kb = 0.20 / (1.8 × 10⁻⁵) ≈ 11111 >> 400，適用弱鹼近似式。",
            "步驟 2：計算 [OH⁻] ≈ √(Kb × C₀) = √(1.8 × 10⁻⁵ × 0.20) = √(3.6 × 10⁻⁶) = 1.90 × 10⁻³ M。",
            "步驟 3：計算 pOH = -log(1.90 × 10⁻³) = 3 - 0.28 = 2.72，再由 pH = 14 - pOH 得 pH = 11.28。"
          ],
          conceptBasis: "單質子弱鹼解離近似式為 [OH⁻] ≈ √(Kb · C₀)，求得 pOH 後務必以 pH = 14 - pOH 換算（25°C）。",
          optionAnalysis: {
            A: "正確原因：[OH⁻] ≈ √(3.6 × 10⁻⁶) = 1.90 × 10⁻³ M，pOH = 2.72，故 pH = 14 - 2.72 = 11.28。",
            B: "錯誤原因：算出 pOH = 2.72 後忘記用 14 減去 pOH，誤把 pOH 當作 pH；氨水為鹼性，pH 必大於 7。",
            C: "錯誤原因：僅計算 Kb × C₀ = 3.6 × 10⁻⁶ 而忘記開平方根。",
            D: "錯誤原因：誤將弱鹼氨水當成強鹼完全解離，直接以 [OH⁻] = 0.20 M 計算。"
          }
        }
      },
      {
        id: "g3-1-u1-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考必考",
        questionType: "curated",
        stem: "25°C 下，將 10 mL、0.10 M 的甲酸水溶液（HCOOH，Ka = 1.8 × 10⁻⁴）以純水稀釋至 100 mL。比較稀釋前後的平衡狀態，下列敘述何者正確？",
        options: [
          { label: "A", text: "因平衡向右移動，故稀釋後溶液的 [H⁺] 升高且 pH 下降" },
          { label: "B", text: "稀釋後解離度 α 增大為原來的約 √10 倍，但 [H⁺] 下降且 pH 上升" },
          { label: "C", text: "稀釋後解離度 α 增大，因此甲酸的解離常數 Ka 亦隨之增大" },
          { label: "D", text: "稀釋至 10 倍體積使 pH 精確上升 1.00 單位，與強酸行為完全相同" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：對弱酸稀釋 10 倍，C₀ 變為原來的 1/10；因溫度維持 25°C 不變，Ka 保持定值。",
            "步驟 2：解離度 α ≈ √(Ka / C₀)，C₀ 變為 1/10 使 α 增大約 √10 ≈ 3.16 倍（平衡右移，H⁺ 總莫耳數增加）。",
            "步驟 3：由 [H⁺] ≈ √(Ka · C₀) 可知，[H⁺] 變為原來的 1/√10，故 [H⁺] 下降、pH 上升約 0.50（小於強酸的 1.00）。"
          ],
          conceptBasis: "弱酸加水稀釋時平衡向右（α 增大），但體積膨脹效應大於解離增量，[H⁺] 下降、pH 上升約 ½ log(稀釋倍數)。",
          optionAnalysis: {
            A: "錯誤原因：平衡右移只使 H⁺ 總莫耳數增加，但體積增為 10 倍造成 [H⁺] 淨下降、pH 上升。",
            B: "正確原因：依 α ≈ √(Ka/C₀) 與 [H⁺] ≈ √(Ka·C₀)，稀釋 10 倍使 α 增為約 √10 倍、[H⁺] 降為 1/√10。",
            C: "錯誤原因：解離常數 Ka 僅隨溫度改變，定溫稀釋不會改變 Ka。",
            D: "錯誤原因：強酸稀釋 10 倍 pH 上升 1.00，但弱酸因額外解離補償部分 H⁺，pH 僅上升約 0.50。"
          }
        }
      },
      {
        id: "g3-1-u1-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科基礎",
        questionType: "curated",
        stem: "25°C 時，將 20.0 mL、0.20 M 的 HCl(aq) 與 40.0 mL、0.20 M 的 NH₃(aq) 混合均勻（已知 NH₃ 之 Kb = 1.8 × 10⁻⁵，pKb = 4.74）。則混合後溶液之性質與 pH 值最接近下列何者？",
        options: [
          { label: "A", text: "強酸與弱鹼完全中和，形成酸性鹽 NH₄Cl，pH ≈ 5.1" },
          { label: "B", text: "過量 HCl 決定酸度，溶液呈強酸性，pH ≈ 1.2" },
          { label: "C", text: "形成等莫耳的 NH₃ / NH₄⁺ 緩衝溶液，pOH = 4.74、pH = 9.26" },
          { label: "D", text: "形成緩衝溶液，但因 NH₄⁺ 水解使溶液必呈酸性，pH = 4.74" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：計算反應前莫耳數：n(HCl) = 20.0 × 0.20 = 4.0 mmol；n(NH₃) = 40.0 × 0.20 = 8.0 mmol。",
            "步驟 2：中和反應 H⁺ + NH₃ → NH₄⁺ 完全進行，反應後剩餘 n(NH₃) = 8.0 - 4.0 = 4.0 mmol，生成 n(NH₄⁺) = 4.0 mmol。",
            "步驟 3：共軛弱鹼與共軛弱酸莫耳數相等（1 : 1），形成緩衝溶液：pOH = pKb + log(4.0/4.0) = 4.74，故 pH = 14 - 4.74 = 9.26。"
          ],
          conceptBasis: "強酸與過量一倍莫耳數之弱鹼混合，恰到達半當量點形成等莫耳共軛酸鹼緩衝液，pOH = pKb。",
          optionAnalysis: {
            A: "錯誤原因：NH₃ 莫耳數（8.0 mmol）為 HCl（4.0 mmol）的兩倍，並未完全中和，仍剩 4.0 mmol NH₃。",
            B: "錯誤原因：HCl 為限量試劑（4.0 mmol），反應後完全耗盡而非過量。",
            C: "正確原因：反應後 n(NH₃) = n(NH₄⁺) = 4.0 mmol，pOH = pKb = 4.74，故 pH = 9.26。",
            D: "錯誤原因：4.74 為此緩衝溶液的 pOH 值而非 pH 值，NH₃ / NH₄⁺ 緩衝區呈鹼性。"
          }
        }
      },
      {
        id: "g3-1-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗素養",
        questionType: "curated",
        stem: "實驗室以 0.10 M HCl(aq) 滴定 25.0 mL、0.10 M 氨水（Kb = 1.8 × 10⁻⁵），並繪製 pH 對 HCl 滴入體積之滴定曲線。已知指示劑變色範圍：甲基紅（4.2～6.2）、溴瑞香草酚藍（6.0～7.6）、酚酞（8.2～10.0）。關於此滴定實驗，下列敘述何者正確？",
        options: [
          { label: "A", text: "當量點時溶液呈鹼性，應優先選用酚酞作為指示劑" },
          { label: "B", text: "當量點時溶液 pH = 7.00，選用三種指示劑中任一種皆誤差極小" },
          { label: "C", text: "加入 12.5 mL HCl 時 pH 出現劇烈垂直驟降，此時為滴定終點" },
          { label: "D", text: "當量點生成 0.050 M NH₄Cl(aq) 水解呈酸性（pH ≈ 5.28），應選用甲基紅作為指示劑" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：達當量點需加入 25.0 mL 0.10 M HCl，總體積 50.0 mL，恰完全轉為 0.050 M NH₄Cl。",
            "步驟 2：NH₄⁺ 之 Ka = Kw / Kb = (1.0 × 10⁻¹⁴) / (1.8 × 10⁻⁵) ≈ 5.56 × 10⁻¹⁰。",
            "步驟 3：計算水解酸度：[H⁺] ≈ √(5.56 × 10⁻¹⁰ × 0.050) ≈ 5.27 × 10⁻⁶ M，pH ≈ 5.28 < 7。",
            "步驟 4：指示劑變色區須涵蓋當量點突躍範圍（約 pH 3.5～6.5），故甲基紅（4.2～6.2）最合適。"
          ],
          conceptBasis: "強酸滴定弱鹼之當量點因強酸弱鹼鹽水解呈酸性（pH < 7），須選用酸性區變色指示劑（如甲基紅或甲基橙）。",
          optionAnalysis: {
            A: "錯誤原因：酚酞變色區在鹼性（8.2～10.0），會在遠未達當量點的緩衝區就提前變色，造成嚴重負誤差。",
            B: "錯誤原因：強酸滴弱鹼當量點為 NH₄Cl 酸性溶液，pH ≈ 5.28 而非 7.00。",
            C: "錯誤原因：加入 12.5 mL 為半當量點（pH = 9.26），此時緩衝能力最強、曲線最平緩而非驟降。",
            D: "正確原因：當量點為 0.050 M NH₄Cl，水解得 pH ≈ 5.28，恰落於甲基紅變色範圍（4.2～6.2）內。"
          }
        }
      },
      {
        id: "g3-1-u1-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科高頻",
        questionType: "curated",
        stem: "25°C 時，已知相關弱酸與弱鹼解離常數：HF 之 Ka = 6.8 × 10⁻⁴、CH₃COOH 之 Ka = 1.8 × 10⁻⁵、HCN 之 Ka = 6.2 × 10⁻¹⁰、NH₃ 之 Kb = 1.8 × 10⁻⁵。今分別配製 0.10 M 的 NH₄F、CH₃COONH₄ 與 NH₄CN 三種水溶液，其 pH 值由大至小排序為何？",
        options: [
          { label: "A", text: "NH₄CN > CH₃COONH₄ > NH₄F" },
          { label: "B", text: "NH₄F > CH₃COONH₄ > NH₄CN" },
          { label: "C", text: "CH₃COONH₄ > NH₄CN > NH₄F" },
          { label: "D", text: "三者皆含 NH₄⁺，故水溶液均呈酸性且 pH 幾乎相等" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：三者皆為弱酸弱鹼鹽，共同陽離子 NH₄⁺ 的酸解離常數 Ka(NH₄⁺) = Kw / Kb(NH₃) = 5.56 × 10⁻¹⁰。",
            "步驟 2：分別計算三種陰離子水解鹼常數 Kb(A⁻) = Kw / Ka(HA)：Kb(CN⁻) = 1.6 × 10⁻⁵（>> Ka(NH₄⁺)，呈明顯鹼性）；Kb(CH₃COO⁻) = 5.56 × 10⁻¹⁰（= Ka(NH₄⁺)，呈中性 pH = 7.0）；Kb(F⁻) = 1.5 × 10⁻¹¹（< Ka(NH₄⁺)，呈弱酸性）。",
            "步驟 3：因此 pH 由大至小為 NH₄CN（鹼性）> CH₃COONH₄（中性）> NH₄F（酸性）。"
          ],
          conceptBasis: "弱酸弱鹼鹽酸鹼性取決於陽離子 Ka 與陰離子 Kb 之相對大小：酸越弱則其共軛陰離子水解鹼性越強。",
          optionAnalysis: {
            A: "正確原因：陰離子水解鹼性 CN⁻ > CH₃COO⁻ > F⁻，故溶液 pH 依序為 NH₄CN > CH₃COONH₄（≈7）> NH₄F。",
            B: "錯誤原因：誤將母體弱酸 Ka 排序直接當成鹽溶液 pH 排序，方向完全顛倒。",
            C: "錯誤原因：HCN 極弱使 CN⁻ 水解產生大量 OH⁻，NH₄CN 鹼性遠高於中性的 CH₃COONH₄。",
            D: "錯誤原因：忽略陰離子同時發生水解，弱酸弱鹼鹽未必呈酸性。"
          }
        }
      },
      {
        id: "g3-1-u1-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科跨科素養",
        questionType: "curated",
        stem: "人體動脈血液 pH 精確維持在 7.35～7.45，主要依賴碳酸緩衝系統：CO₂(g) + H₂O(l) ⇌ H₂CO₃(aq) ⇌ H⁺(aq) + HCO₃⁻(aq)（37°C 時有效 pKa₁ ≈ 6.10）。正常血液中 [HCO₃⁻] / [H₂CO₃] 約為 20 : 1。當劇烈運動導致肌肉產生大量乳酸（釋出 H⁺）進入血液時，下列關於血液緩衝與生理代償的敘述何者正確？",
        options: [
          { label: "A", text: "乳酸釋出的 H⁺ 主要由 H₂CO₃ 吸收，使 [HCO₃⁻] 濃度立即上升" },
          { label: "B", text: "HCO₃⁻ 與多餘 H⁺ 結合生成 H₂CO₃ 再分解為 CO₂，並藉由呼吸加速排出過多 CO₂ 以維持 [HCO₃⁻]/[H₂CO₃] 比值" },
          { label: "C", text: "因為血液中 [HCO₃⁻] / [H₂CO₃] 達 20 : 1，故此系統對外來強鹼的緩衝容量遠大於對外來強酸的緩衝容量" },
          { label: "D", text: "若某人過度換氣呼出過多 CO₂，會使平衡向右移動導致血液 pH 劇降（酸中毒）" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：劇烈運動產生的乳酸釋放 H⁺，血液中高濃度的共軛鹼 HCO₃⁻ 立即中和 H⁺：HCO₃⁻ + H⁺ → H₂CO₃ → H₂O + CO₂。",
            "步驟 2：若密閉系統累積過多 CO₂ 會使 [HCO₃⁻]/[H₂CO₃] 比值下降；但人體透過呼吸中樞加速換氣將多餘 CO₂ 排出體外，使比值迅速恢復近 20 : 1。",
            "步驟 3：檢核過度換氣：呼出過多 CO₂ 使平衡向左消耗 H⁺，導致血液 [H⁺] 下降、pH 上升（呼吸性鹼中毒）。"
          ],
          conceptBasis: "緩衝溶液以共軛鹼中和外來酸、共軛酸中和外來鹼；開放式生理緩衝另結合肺部排氣調節 [CO₂]。",
          optionAnalysis: {
            A: "錯誤原因：中和外來 H⁺ 的是共軛鹼 HCO₃⁻，反應會消耗 HCO₃⁻ 而非使其上升。",
            B: "正確原因：HCO₃⁻ 吸收 H⁺ 轉為 H₂CO₃ 並經肺部加速呼出 CO₂，穩定血液 pH 不致劇降。",
            C: "錯誤原因：共軛鹼 HCO₃⁻ 含量是 H₂CO₃ 的 20 倍，使血液對代謝產『酸』的緩衝儲備遠強於抗鹼。",
            D: "錯誤原因：過度換氣減少 CO₂，依勒沙特列原理平衡向左移動消耗 H⁺，造成 pH 上升（呼吸性鹼中毒）。"
          }
        }
      },
      {
        id: "g3-1-u1-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科計算",
        questionType: "curated",
        stem: "25°C 時，飽和硫化氫水溶液（[H₂S] = 0.10 M）為二質子弱酸，已知 Ka₁ = 1.0 × 10⁻⁷、Ka₂ = 1.0 × 10⁻¹³。則此純 H₂S 水溶液中 [H⁺] 與 [S²⁻] 分別最接近下列何者？",
        options: [
          { label: "A", text: "[H⁺] ≈ 1.0 × 10⁻⁴ M，[S²⁻] ≈ 5.0 × 10⁻⁵ M" },
          { label: "B", text: "[H⁺] ≈ 2.0 × 10⁻⁴ M，[S²⁻] ≈ 1.0 × 10⁻⁴ M" },
          { label: "C", text: "[H⁺] ≈ 1.0 × 10⁻⁴ M，[S²⁻] ≈ 1.0 × 10⁻¹³ M" },
          { label: "D", text: "[H⁺] ≈ 1.0 × 10⁻¹⁰ M，[S²⁻] ≈ 1.0 × 10⁻¹⁰ M" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：因 Ka₁ (1.0 × 10⁻⁷) >> Ka₂ (1.0 × 10⁻¹³)，[H⁺] 與 [HS⁻] 幾乎完全由第一級解離決定。",
            "步驟 2：第一級解離：[H⁺] ≈ [HS⁻] ≈ √(Ka₁ × C₀) = √(1.0 × 10⁻⁷ × 0.10) = 1.0 × 10⁻⁴ M。",
            "步驟 3：代入第二級解離式 Ka₂ = [H⁺][S²⁻] / [HS⁻]；因 [H⁺] ≈ [HS⁻] 可消去，故 [S²⁻] ≈ Ka₂ = 1.0 × 10⁻¹³ M。"
          ],
          conceptBasis: "對 Ka₁ >> Ka₂ 的純二質子弱酸 H₂A 水溶液，必有 [H⁺] ≈ [HA⁻] ≈ √(Ka₁ · C₀) 且二價陰離子濃度 [A²⁻] ≈ Ka₂。",
          optionAnalysis: {
            A: "錯誤原因：誤以為 H₂S 一次直接解離成 2 H⁺ + S²⁻ 並按 2:1 比例推算 [S²⁻]。",
            B: "錯誤原因：誤套用強二質子酸係數，忽略第二級解離極微弱且受第一級 H⁺ 同離子抑制。",
            C: "正確原因：[H⁺] ≈ [HS⁻] = 1.0 × 10⁻⁴ M，代入 Ka₂ 消去後直接得 [S²⁻] ≈ Ka₂ = 1.0 × 10⁻¹³ M。",
            D: "錯誤原因：誤將 Ka₁ × Ka₂ 開根號求 [H⁺]，混淆總平衡式與分步解離主導關係。"
          }
        }
      },
      {
        id: "g3-1-u1-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科高階",
        questionType: "curated",
        stem: "針對 25°C 下 0.10 M 碳酸鈉（Na₂CO₃）水溶液的嚴格離子平衡分析，下列哪一個方程式「正確」表達了此溶液的質子條件（Proton Balance）？",
        options: [
          { label: "A", text: "[H⁺] + [HCO₃⁻] + [H₂CO₃] = [OH⁻]" },
          { label: "B", text: "[Na⁺] + [H⁺] = [HCO₃⁻] + [CO₃²⁻] + [OH⁻]" },
          { label: "C", text: "[H⁺] + [CO₃²⁻] = [OH⁻] + [H₂CO₃]" },
          { label: "D", text: "[OH⁻] = [H⁺] + [HCO₃⁻] + 2[H₂CO₃]" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：寫出電荷守恆：[Na⁺] + [H⁺] = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻]。",
            "步驟 2：寫出質量守恆（Na : C = 2 : 1）：[Na⁺] = 2([CO₃²⁻] + [HCO₃⁻] + [H₂CO₃])。",
            "步驟 3：將質量守恆代入電荷守恆並消去 2[CO₃²⁻]：2[HCO₃⁻] + 2[H₂CO₃] + [H⁺] = [HCO₃⁻] + [OH⁻]。",
            "步驟 4：移項化簡得質子條件：[OH⁻] = [H⁺] + [HCO₃⁻] + 2[H₂CO₃]（亦可直觀由得失質子理解：每生成 1 個 HCO₃⁻ 需取水 1 個 H⁺ 留下 1 個 OH⁻；每生成 1 個 H₂CO₃ 需取 2 個 H⁺ 留下 2 個 OH⁻）。"
          ],
          conceptBasis: "質子條件可由電荷守恆消去質量守恆推導，或以參考物種（H₂O、CO₃²⁻）計算得失質子總量相等。",
          optionAnalysis: {
            A: "錯誤原因：CO₃²⁻ 轉化為 H₂CO₃ 共結合了 2 個質子（留下 2 個 OH⁻），故 [H₂CO₃] 前係數漏乘 2。",
            B: "錯誤原因：這是寫錯的電荷守恆式（漏將二價離子 CO₃²⁻ 乘以 2），且仍含 [Na⁺] 非質子條件。",
            C: "錯誤原因：CO₃²⁻ 是參考物種不出現於質子條件中，且得失質子方向錯誤。",
            D: "正確原因：由電荷守恆與 [Na⁺] = 2C(碳總量) 聯立消去得 [OH⁻] = [H⁺] + [HCO₃⁻] + 2[H₂CO₃]。"
          }
        }
      },
      {
        id: "g3-1-u1-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科高階",
        questionType: "curated",
        stem: "25°C 時，將等體積的 0.20 M HCl(aq) 與 0.20 M CH₃COOH(aq)（Ka = 1.8 × 10⁻⁵）混合均勻。關於此混合酸液達平衡後的微粒濃度，下列敘述何者正確？",
        options: [
          { label: "A", text: "[H⁺] ≈ 0.10 M，且醋酸根離子濃度 [CH₃COO⁻] ≈ 1.8 × 10⁻⁵ M（解離度僅約 0.018%）" },
          { label: "B", text: "[H⁺] ≈ 0.10 M，但醋酸的解離度仍維持在純 0.10 M 醋酸的 1.34%" },
          { label: "C", text: "[H⁺] ≈ 0.20 M，因兩種酸混合後總濃度相加不稀釋" },
          { label: "D", text: "強酸存在使醋酸完全無法解離，故溶液中 [CH₃COO⁻] = 0 M" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：等體積混合後體積倍增，形式濃度各稀釋減半：[HCl] = 0.10 M、[CH₃COOH] = 0.10 M。",
            "步驟 2：強酸 HCl 完全解離提供 [H⁺] = 0.10 M，同離子效應強烈抑制醋酸解離，故總 [H⁺] ≈ 0.10 M、[CH₃COOH] ≈ 0.10 M。",
            "步驟 3：代入醋酸 Ka 表示式：1.8 × 10⁻⁵ = (0.10 × [CH₃COO⁻]) / 0.10 ⇒ [CH₃COO⁻] ≈ 1.8 × 10⁻⁵ M。",
            "步驟 4：此時醋酸解離度 α = (1.8 × 10⁻⁵) / 0.10 = 1.8 × 10⁻⁴ = 0.018%，遠低於純醋酸的 1.34%。"
          ],
          conceptBasis: "強酸與弱酸混合時，強酸主導 [H⁺] 並以同離子效應大幅壓抑弱酸解離，可直接代入 Ka 求出極微量的共軛鹼濃度。",
          optionAnalysis: {
            A: "正確原因：混合稀釋後 [H⁺] ≈ [CH₃COOH] ≈ 0.10 M，代入 Ka 得 [CH₃COO⁻] ≈ 1.8 × 10⁻⁵ M（α = 0.018%）。",
            B: "錯誤原因：忽略強酸 H⁺ 的同離子效應，醋酸解離度會從 1.34% 暴跌至 0.018%。",
            C: "錯誤原因：忽略等體積混合體積加倍的稀釋效應，誤將 HCl 濃度維持 0.20 M。",
            D: "錯誤原因：化學平衡為動態可逆平衡，不論 [H⁺] 多高，只要有 CH₃COOH 必存在微量的 CH₃COO⁻。"
          }
        }
      },
      {
        id: "g3-1-u1-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科進階",
        questionType: "curated",
        stem: "[超綱延伸] 多質子酸的「分布分率（α-fraction）」定義為某物種濃度占該酸總分析濃度的比例。已知 25°C 時磷酸（H₃PO₄）之 pKa₁ = 2.12、pKa₂ = 7.21、pKa₃ = 12.32。下列關於磷酸水溶液分布分率圖譜的判讀，何者正確？",
        options: [
          { label: "A", text: "當溶液 pH = 7.21 時，H₃PO₄ 與 H₂PO₄⁻ 的分布分率曲線相交且各占 50%" },
          { label: "B", text: "當溶液 pH = 7.21 時，H₂PO₄⁻ 與 HPO₄²⁻ 濃度相等（α₁ = α₂ ≈ 0.50）；在 pH = 9.0 時優勢物種為 HPO₄²⁻" },
          { label: "C", text: "不論溶液 pH 為何，四種含磷物種的分布分率皆維持固定常數不變" },
          { label: "D", text: "在生理條件 pH = 7.40 下，磷酸溶液中的主要優勢物種為完全解離的 PO₄³⁻" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：由 Henderson-Hasselbalch 關係可知，每當 pH = pKaₙ 時，該級解離的共軛酸與共軛鹼濃度相等（各占約 50%）。",
            "步驟 2：pKa₂ = 7.21 對應 H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻，故 pH = 7.21 時 α(H₂PO₄⁻) = α(HPO₄²⁻) ≈ 0.50。",
            "步驟 3：各物種優勢區間依序為：pH < 2.12（H₃PO₄）、2.12 < pH < 7.21（H₂PO₄⁻）、7.21 < pH < 12.32（HPO₄²⁻）、pH > 12.32（PO₄³⁻）。",
            "步驟 4：因此 pH = 9.0 遠落於 7.21～12.32 區間中央，優勢物種為 HPO₄²⁻；pH = 7.40 時亦由 HPO₄²⁻ 略大於 H₂PO₄⁻ 主導，PO₄³⁻ 極微。"
          ],
          conceptBasis: "[超綱延伸] 多質子酸分布分率曲線在每個 pH = pKaₙ 處發生相鄰共軛對交會（α = 0.50），可快速判定任意 pH 之優勢微粒。",
          optionAnalysis: {
            A: "錯誤原因：H₃PO₄ 與 H₂PO₄⁻ 相交於 pH = pKa₁ = 2.12，而非 7.21。",
            B: "正確原因：pH = pKa₂ = 7.21 時 H₂PO₄⁻ 與 HPO₄²⁻ 各占約 50%，pH = 9.0 介於 pKa₂ 與 pKa₃ 之間故以 HPO₄²⁻ 為優勢物種。",
            C: "錯誤原因：分布分率完全是 [H⁺]（即 pH）的函數，會隨 pH 改變而劇烈轉換，但總和恆為 1。",
            D: "錯誤原因：PO₄³⁻ 須在 pH > pKa₃（12.32）的強鹼環境下才會成為優勢物種，pH = 7.40 時濃度極微。"
          }
        }
      }
    ],
    "g3-1-u2": [
      {
        id: "g3-1-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考必考",
        questionType: "curated",
        stem: "25°C 時，已知四種難溶鹽的溶解度積常數分別為：AgCl（Ksp = 1.8 × 10⁻¹⁰）、AgBr（Ksp = 5.0 × 10⁻¹³）、AgI（Ksp = 8.5 × 10⁻¹⁷）、Ag₂CrO₄（Ksp = 1.2 × 10⁻¹²）。若比較四者在 25°C 純水中的莫耳溶解度 s，由大至小排列何者正確？",
        options: [
          { label: "A", text: "AgCl > Ag₂CrO₄ > AgBr > AgI" },
          { label: "B", text: "AgCl > AgBr > Ag₂CrO₄ > AgI" },
          { label: "C", text: "Ag₂CrO₄ > AgCl > AgBr > AgI" },
          { label: "D", text: "AgI > AgBr > Ag₂CrO₄ > AgCl" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：AgCl、AgBr、AgI 同屬 AB 型（Ksp = s²），可直接依 Ksp 大小比較：s(AgCl) = √(1.8×10⁻¹⁰) ≈ 1.34×10⁻⁵ M；s(AgBr) ≈ 7.1×10⁻⁷ M；s(AgI) ≈ 9.2×10⁻⁹ M。",
            "步驟 2：Ag₂CrO₄ 屬 A₂B 型（Ksp = 4s³），不可直接拿 Ksp 與 AB 型相比，須換算莫耳溶解度：s = ∛(1.2×10⁻¹² / 4) = ∛(3.0×10⁻¹³) ≈ 6.69×10⁻⁵ M。",
            "步驟 3：比較數值：6.69×10⁻⁵（Ag₂CrO₄）> 1.34×10⁻⁵（AgCl）> 7.1×10⁻⁷（AgBr）> 9.2×10⁻⁹（AgI）。"
          ],
          conceptBasis: "僅同鹽型難溶鹽可直接以 Ksp 比溶解度；跨鹽型（如 AB vs A₂B）必須先換算為莫耳溶解度 s 再比較。",
          optionAnalysis: {
            A: "錯誤原因：直接看 Ksp 數值誤認 AgCl（1.8×10⁻¹⁰）溶解度大於 Ag₂CrO₄（1.2×10⁻¹²），未考慮 4s³ 與 s² 的型態差異。",
            B: "錯誤原因：同樣直接按 Ksp 大小排列，忽略 Ag₂CrO₄ 為 A₂B 型。",
            C: "正確原因：換算後 s(Ag₂CrO₄) ≈ 6.7×10⁻⁵ M 為四者最大，其次依序為 AgCl、AgBr、AgI。",
            D: "錯誤原因：將大小順序完全顛倒，Ksp 越小的同型鹽溶解度應越小。"
          }
        }
      },
      {
        id: "g3-1-u2-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科基礎",
        questionType: "curated",
        stem: "25°C 時，測得某微溶金屬氫氧化物 M(OH)₂ 飽和純水溶液的 pH 值為 11.00。假設水的自身解離可忽略，則此 M(OH)₂ 在 25°C 的溶解度積 Ksp 為何？",
        options: [
          { label: "A", text: "1.0 × 10⁻⁹" },
          { label: "B", text: "2.0 × 10⁻⁹" },
          { label: "C", text: "4.0 × 10⁻⁹" },
          { label: "D", text: "5.0 × 10⁻¹⁰" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：由 pH = 11.00 得 pOH = 14.00 - 11.00 = 3.00，故飽和溶液中 [OH⁻] = 1.0 × 10⁻³ M。",
            "步驟 2：依解離式 M(OH)₂(s) ⇌ M²⁺(aq) + 2 OH⁻(aq)，可知 [M²⁺] = ½ [OH⁻] = 5.0 × 10⁻⁴ M。",
            "步驟 3：代入 Ksp 定義：Ksp = [M²⁺][OH⁻]² = (5.0 × 10⁻⁴) × (1.0 × 10⁻³)² = 5.0 × 10⁻¹⁰。"
          ],
          conceptBasis: "由飽和鹼液 pH 求 Ksp 時，[OH⁻] = 2s，故 [M²⁺] = [OH⁻]/2，切勿將 [OH⁻] 再乘以 2。",
          optionAnalysis: {
            A: "錯誤原因：誤將 [M²⁺] 也設成 1.0 × 10⁻³ M（忘記除以 2），算出 (10⁻³)³ = 1.0 × 10⁻⁹。",
            B: "錯誤原因：誤把 [M²⁺] 設成 2[OH⁻] = 2.0 × 10⁻³ M，比例顛倒。",
            C: "錯誤原因：直接將 [OH⁻] = 10⁻³ 當成 s 代入 4s³，重複乘以 2（實際 s = 5.0 × 10⁻⁴ M）。",
            D: "正確原因：[OH⁻] = 1.0 × 10⁻³ M、[M²⁺] = 5.0 × 10⁻⁴ M，Ksp = (5.0 × 10⁻⁴)(1.0 × 10⁻³)² = 5.0 × 10⁻¹⁰。"
          }
        }
      },
      {
        id: "g3-1-u2-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "實驗基礎",
        questionType: "curated",
        stem: "在四支試管中分別裝有等莫耳的白色固體沉澱：CaCO₃、Mg(OH)₂、BaSO₄ 與 AgCl。若於室溫下各加入足量 1.0 M 稀硝酸（HNO₃(aq)）並充分搖勻，哪幾支試管中的沉澱會明顯溶解？",
        options: [
          { label: "A", text: "CaCO₃ 與 Mg(OH)₂ 會溶解，BaSO₄ 與 AgCl 幾乎不溶" },
          { label: "B", text: "僅 CaCO₃ 會溶解，其餘三種皆完全不溶於稀硝酸" },
          { label: "C", text: "CaCO₃、Mg(OH)₂ 與 AgCl 皆會溶解，僅 BaSO₄ 不溶" },
          { label: "D", text: "四種沉澱皆會因強酸硝酸的氧化與酸解作用而完全溶解" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：判斷各難溶鹽陰離子是否為弱酸共軛鹼：CO₃²⁻ 與 OH⁻ 皆易與 H⁺ 結合（分別生成 CO₂↑ + H₂O 與 H₂O），使溶解平衡大幅右移而完全溶解。",
            "步驟 2：AgCl 的 Cl⁻ 為強酸 HCl 的共軛鹼，加稀硝酸幾乎不結合 H⁺，故 AgCl 不溶於稀硝酸。",
            "步驟 3：BaSO₄ 對應之 HSO₄⁻ 酸性亦相當強（Ka₂ ≈ 1.2 × 10⁻²），在稀硝酸中 BaSO₄ 依然幾乎不溶。"
          ],
          conceptBasis: "含弱酸陰離子（OH⁻、CO₃²⁻、S²⁻、PO₄³⁻、F⁻）的難溶鹽遇酸溶解度劇增；強酸陰離子鹽（AgCl、BaSO₄）不溶於稀硝酸。",
          optionAnalysis: {
            A: "正確原因：CaCO₃ 冒泡溶解、Mg(OH)₂ 中和溶解；BaSO₄ 與 AgCl 不溶於稀硝酸。",
            B: "錯誤原因：Mg(OH)₂ 為金屬氫氧化物，極易與稀硝酸發生酸鹼中和而溶解。",
            C: "錯誤原因：AgCl 不溶於稀硝酸（AgCl 需藉氨水形成錯離子 [Ag(NH₃)₂]⁺ 才可溶解）。",
            D: "錯誤原因：稀硝酸無法溶解 BaSO₄ 與 AgCl，這正是檢驗 SO₄²⁻ 與 Cl⁻ 前先加稀硝酸除干擾的原理。"
          }
        }
      },
      {
        id: "g3-1-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "curated",
        stem: "分析化學中的「莫爾法（Mohr method）」以標準 AgNO₃(aq) 滴定未知濃度的 Cl⁻ 水溶液，並加入少量 K₂CrO₄(aq) 作為指示劑。已知 25°C 時 AgCl 之 Ksp = 1.8 × 10⁻¹⁰（白）、Ag₂CrO₄ 之 Ksp = 1.2 × 10⁻¹²（磚紅）。下列關於莫爾法操作與原理的敘述，何者正確？",
        options: [
          { label: "A", text: "因 Ag₂CrO₄ 的 Ksp 較小，故滴定一開始會先產生磚紅色沉澱，之後才析出白色 AgCl" },
          { label: "B", text: "滴定過程先析出白色 AgCl，待 Cl⁻ 幾乎沉澱完全後才析出磚紅色 Ag₂CrO₄ 指示終點；且須在中性或微鹼性（pH 6.5～10）下進行" },
          { label: "C", text: "為了防止 AgOH 沉澱，莫爾法必須在強酸性（pH < 2）條件下進行以獲得最準確的終點" },
          { label: "D", text: "指示劑 K₂CrO₄ 加入濃度越高越好，即使高達 1.0 M 也不影響滴定終點準確度" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：比較開始沉澱所需 [Ag⁺]：當 [Cl⁻] = 0.01 M 時，AgCl 僅需 [Ag⁺] = 1.8 × 10⁻⁸ M 即開始沉澱；而當 [CrO₄²⁻] = 0.01 M 時，Ag₂CrO₄ 需 [Ag⁺] = √(1.2×10⁻¹² / 0.01) ≈ 1.1 × 10⁻⁵ M，故白色 AgCl 優先沉澱。",
            "步驟 2：當 Cl⁻ 幾乎耗盡（當量點附近 [Ag⁺] ≈ 1.3 × 10⁻⁵ M），[Ag⁺] 迅速上升達 Ag₂CrO₄ 飽和條件而現磚紅色沉澱指示終點。",
            "步驟 3：檢核 pH 限制：強酸性下 2 CrO₄²⁻ + 2 H⁺ ⇌ Cr₂O₇²⁻ + H₂O 使 [CrO₄²⁻] 驟降無法顯色；過鹼（pH > 10）則會析出棕色 Ag₂O 干擾，故需控制 pH 6.5～10。"
          ],
          conceptBasis: "莫爾法應用分步沉澱原理，藉比較開始沉澱所需 [Ag⁺] 控制 AgCl 先析出、Ag₂CrO₄ 指示終點，並控制適當 pH 與指示劑濃度。",
          optionAnalysis: {
            A: "錯誤原因：優先沉澱順序看『所需沉澱劑 [Ag⁺]』而非單看 Ksp 數值，AgCl 所需 [Ag⁺] 遠低於 Ag₂CrO₄ 故先沉澱。",
            B: "正確原因：AgCl 先沉澱，近當量點時 Ag₂CrO₄ 磚紅沉澱現身，且中性至微鹼性可避免 CrO₄²⁻ 轉為 Cr₂O₇²⁻ 或析出 Ag₂O。",
            C: "錯誤原因：強酸性會將 CrO₄²⁻ 轉化為 HCrO₄⁻ / Cr₂O₇²⁻，大幅延後甚至看不到磚紅色終點。",
            D: "錯誤原因：K₂CrO₄ 濃度過高會使 Ag₂CrO₄ 過早沉澱（正／負誤差）且本身深黃色會遮蔽終點變色判讀。"
          }
        }
      },
      {
        id: "g3-1-u2-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養",
        questionType: "curated",
        stem: "牙齒琺瑯質的主要礦物成分為羥基磷灰石 Ca₅(PO₄)₃OH(s)，其在口腔唾液中存在溶解平衡：Ca₅(PO₄)₃OH(s) ⇌ 5 Ca²⁺(aq) + 3 PO₄³⁻(aq) + OH⁻(aq)。含氟牙膏常添加微量 NaF 以預防蛀牙。依溶解平衡原理，下列敘述何者正確？",
        options: [
          { label: "A", text: "進食甜食後細菌產酸使口腔 pH 下降，H⁺ 抑制 PO₄³⁻ 與 OH⁻ 流失而保護琺瑯質" },
          { label: "B", text: "氟離子 F⁻ 會直接中和口腔中的所有乳酸，使口腔 pH 升至 10 以上" },
          { label: "C", text: "F⁻ 可取代 OH⁻ 生成溶解度更小、且 F⁻ 鹼性遠弱於 OH⁻ 而較耐酸侵蝕的氟磷灰石 Ca₅(PO₄)₃F(s)" },
          { label: "D", text: "口腔內唾液中 Ca²⁺ 濃度越高，越容易促進 Ca₅(PO₄)₃OH(s) 向右溶解形成蛀牙" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：細菌分解糖類產生有機酸（H⁺），H⁺ 會消耗平衡右側的 OH⁻（成 H₂O）與 PO₄³⁻（成 HPO₄²⁻/H₂PO₄⁻），依勒沙特列原理使琺瑯質向右去礦化（蛀牙）。",
            "步驟 2：含氟牙膏提供的 F⁻ 與琺瑯質進行離子交換生成氟磷灰石 Ca₅(PO₄)₃F(s)，其 Ksp 更小，且 F⁻ 的鹼性遠弱於 OH⁻（HF 酸性遠強於 H₂O），較不易受酸侵蝕。",
            "步驟 3：唾液中的 Ca²⁺ 屬於共同離子，濃度較高時依同離子效應使平衡向左（促進再礦化修護）。"
          ],
          conceptBasis: "酸對含鹼性陰離子難溶鹽有促溶作用；透過離子交換成較難溶且陰離子鹼性較弱的鹽類可提升抗酸能力。",
          optionAnalysis: {
            A: "錯誤原因：H⁺ 會消耗 OH⁻ 與 PO₄³⁻，反而促使溶解平衡向右移動加速脫鈣蛀牙。",
            B: "錯誤原因：F⁻ 為極弱鹼，牙膏中微量 F⁻ 不可能將口腔 pH 推升至 10（強鹼反而傷害黏膜）。",
            C: "正確原因：Ca₅(PO₄)₃F 比 Ca₅(PO₄)₃OH 更難溶且 F⁻ 較不易被質子化，大幅強化抗酸蝕能力。",
            D: "錯誤原因：Ca²⁺ 濃度升高藉同離子效應推動平衡向左（再礦化），有助於保護而非溶解牙齒。"
          }
        }
      },
      {
        id: "g3-1-u2-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科計算",
        questionType: "curated",
        stem: "工業上常將不溶於酸的硫酸鋇（BaSO₄，Ksp = 1.1 × 10⁻¹⁰）與濃碳酸鈉溶液共熱，使其轉化為可溶於酸的碳酸鋇（BaCO₃，Ksp = 5.5 × 10⁻⁹），反應式為：BaSO₄(s) + CO₃²⁻(aq) ⇌ BaCO₃(s) + SO₄²⁻(aq)。下列關於此沉澱轉化反應之平衡常數 K 與可行性敘述，何者正確？",
        options: [
          { label: "A", text: "K = Ksp(BaCO₃) / Ksp(BaSO₄) = 50，故即使極低濃度 CO₃²⁻ 也能自然完成轉化" },
          { label: "B", text: "K = Ksp(BaSO₄) × Ksp(BaCO₃) = 6.05 × 10⁻¹⁹，故此反應在任何條件下皆絕對不可能發生" },
          { label: "C", text: "因為 BaSO₄ 的 Ksp 較小，所以不論加入多高濃度的 Na₂CO₃ 都無法轉化為 BaCO₃" },
          { label: "D", text: "K = Ksp(BaSO₄) / Ksp(BaCO₃) = 0.020；雖 K < 1，但只要維持 [CO₃²⁻] / [SO₄²⁻] > 50（濃 Na₂CO₃ 且多次換液），仍可驅動正向轉化" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：寫出轉化反應平衡常數：K = [SO₄²⁻] / [CO₃²⁻] = ([Ba²⁺][SO₄²⁻]) / ([Ba²⁺][CO₃²⁻]) = Ksp(BaSO₄) / Ksp(BaCO₃)。",
            "步驟 2：代入數值：K = (1.1 × 10⁻¹⁰) / (5.5 × 10⁻⁹) = 0.020 = 1/50。",
            "步驟 3：欲使反應向右進行須滿足反應商 Q < K，即 [SO₄²⁻] / [CO₃²⁻] < 0.020，亦即 [CO₃²⁻] / [SO₄²⁻] > 50。使用高濃度 Na₂CO₃ 並反覆移去含 SO₄²⁻ 上清液即可逐步將 BaSO₄ 轉為 BaCO₃。"
          ],
          conceptBasis: "同型沉澱轉化之平衡常數 K = Ksp(反應物固體) / Ksp(產物固體)；即便 K < 1，透過極高試劑濃度（Q < K）仍可逆向轉化。",
          optionAnalysis: {
            A: "錯誤原因：分子與分母倒置，算出的 50 是逆反應平衡常數而非正反應 K。",
            B: "錯誤原因：兩平衡相減應為 Ksp 相除而非相乘。",
            C: "錯誤原因：Ksp 較小的沉澱並非絕對不可轉化為 Ksp 稍大的沉澱，關鍵在於控制反應商 Q < K。",
            D: "正確原因：K = (1.1×10⁻¹⁰)/(5.5×10⁻⁹) = 0.020，當 [CO₃²⁻]/[SO₄²⁻] > 50 時 Q < K，正向轉化可行。"
          }
        }
      },
      {
        id: "g3-1-u2-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗推論",
        questionType: "curated",
        stem: "某未知透明水溶液可能含有 Ag⁺、Ba²⁺、Cu²⁺、K⁺ 等陽離子。依序進行以下定性實驗：①加入過量稀 HCl(aq)，產生白色沉澱甲，過濾之；②於濾液一中加入過量稀 H₂SO₄(aq)，產生白色沉澱乙，過濾之；③於濾液二中加入過量 NaOH(aq)，產生藍色沉澱丙。關於沉澱甲、乙、丙與原溶液離子組成，下列何者正確？",
        options: [
          { label: "A", text: "甲為 AgCl、乙為 BaSO₄、丙為 Cu(OH)₂；原溶液必含 Ag⁺、Ba²⁺、Cu²⁺，但無法確定是否含 K⁺" },
          { label: "B", text: "甲為 BaCl₂、乙為 Ag₂SO₄、丙為 Cu(OH)₂；原溶液必含四種離子" },
          { label: "C", text: "若將步驟①與步驟②順序對調（先加稀 H₂SO₄），仍可單獨析出純 BaSO₄ 而不受任何其他離子干擾" },
          { label: "D", text: "於濾液二加入過量氨水取代 NaOH(aq)，會析出不溶解的深藍色 Cu(OH)₂ 沉澱" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：步驟①加稀 HCl 產生白色沉澱，表示原液必含 Ag⁺（甲為 AgCl，BaCl₂、CuCl₂、KCl 均易溶）。",
            "步驟 2：步驟②加稀 H₂SO₄ 產生白色沉澱，表示原液必含 Ba²⁺（乙為 BaSO₄）。",
            "步驟 3：步驟③加過量 NaOH 產生藍色沉澱，表示原液必含 Cu²⁺（丙為 Cu(OH)₂）。K⁺ 鹽類皆可溶，三步驟均未檢驗 K⁺（需以焰色試驗呈紫色確認）。"
          ],
          conceptBasis: "系統陽離子分離須按選擇性試劑順序沉澱（先 Cl⁻ 除 Ag⁺，再 SO₄²⁻ 除 Ba²⁺，最後 OH⁻ 檢驗過渡金屬離子）。",
          optionAnalysis: {
            A: "正確原因：甲＝AgCl、乙＝BaSO₄、丙＝Cu(OH)₂，且 K⁺ 無法由上述沉澱步驟確認有無。",
            B: "錯誤原因：BaCl₂ 易溶於水不會沉澱，且三步驟皆無法證實原液含有 K⁺。",
            C: "錯誤原因：若原液 [Ag⁺] 較高，先加 H₂SO₄ 可能同時析出微溶的 Ag₂SO₄ 干擾 Ba²⁺ 檢驗。",
            D: "錯誤原因：Cu(OH)₂ 遇過量氨水會再溶解形成深藍色的四氨合銅錯離子 [Cu(NH₃)₄]²⁺ 澄清溶液。"
          }
        }
      },
      {
        id: "g3-1-u2-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科高階",
        questionType: "curated",
        stem: "已知氫氧化鈣溶解反應 Ca(OH)₂(s) ⇌ Ca²⁺(aq) + 2 OH⁻(aq) 為放熱反應（ΔH < 0）。今有一杯 25°C 的澄清飽和石灰水，對其進行下列四種操作，關於系統變化之敘述何者正確？",
        options: [
          { label: "A", text: "將飽和石灰水加熱至 60°C，因溫度升高使 Ksp 增大，溶液變得更澄清且 pH 上升" },
          { label: "B", text: "將飽和石灰水加熱至 60°C，平衡向左移動而析出白色混濁，且 60°C 下之 Ksp 小於 25°C" },
          { label: "C", text: "於 25°C 下加入少量固體 NaOH，使 Ca(OH)₂ 析出沉澱，同時造成 Ca(OH)₂ 的 Ksp 數值變小" },
          { label: "D", text: "於 25°C 下加入少量 CaO 固體充分攪拌再靜置回 25°C，濾液中的 [Ca²⁺] 與 [OH⁻] 皆顯著高於原飽和液" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：Ca(OH)₂ 溶解為放熱反應（ΔH < 0），依勒沙特列原理，升高溫度使溶解平衡向左移動，溶解度與 Ksp 皆隨升溫而減小。",
            "步驟 2：因此將 25°C 澄清飽和石灰水加熱至 60°C，會因過飽和而析出白色 Ca(OH)₂ 固體變混濁。",
            "步驟 3：核對定溫操作：定溫加 NaOH 雖因同離子效應析出沉澱，但 Ksp 維持不變；加 CaO 與水反應生 Ca(OH)₂ 並消耗部分溶劑，回至 25°C 後仍為飽和石灰水，[Ca²⁺] 與 [OH⁻] 不變。"
          ],
          conceptBasis: "放熱溶解平衡（如 Ca(OH)₂）升溫時 Ksp 減小而析出沉澱；定溫下同離子效應只改溶解度不改 Ksp。",
          optionAnalysis: {
            A: "錯誤原因：Ca(OH)₂ 溶解放熱，升溫會使 Ksp 減小而非增大，溶液會變混濁。",
            B: "正確原因：放熱溶解遇升溫向左移動析出沉澱，且高溫時 Ksp 較低溫時小。",
            C: "錯誤原因：溫度固定在 25°C 時，加入 NaOH 不會改變平衡常數 Ksp。",
            D: "錯誤原因：回到 25°C 仍是純水中的飽和 Ca(OH)₂ 溶液，平衡濃度由 Ksp 決定而維持不變。"
          }
        }
      },
      {
        id: "g3-1-u2-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科計算",
        questionType: "curated",
        stem: "25°C 時，某混合溶液含 [Cu²⁺] = 0.010 M 與 [Fe²⁺] = 0.010 M。今持續通入 H₂S 氣體使其維持飽和（已知飽和 H₂S 水溶液中 [H⁺]²[S²⁻] = 1.0 × 10⁻²¹），並透過調整 pH 以分離兩金屬離子。已知 CuS 之 Ksp = 1.0 × 10⁻³⁶、FeS 之 Ksp = 1.0 × 10⁻¹⁸。欲使 Cu²⁺ 盡可能沉澱而 Fe²⁺「完全不沉澱」，溶液之最高允許 pH 值為何？",
        options: [
          { label: "A", text: "pH = 1.5" },
          { label: "B", text: "pH = 5.0" },
          { label: "C", text: "pH = 2.5" },
          { label: "D", text: "pH = 7.0" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：欲使 0.010 M 的 Fe²⁺ 不沉澱，須滿足 [Fe²⁺][S²⁻] ≤ Ksp(FeS) = 1.0 × 10⁻¹⁸。",
            "步驟 2：求出最大允許 [S²⁻] = (1.0 × 10⁻¹⁸) / 0.010 = 1.0 × 10⁻¹⁶ M。",
            "步驟 3：代入飽和 H₂S 關係式 [H⁺]²[S²⁻] = 1.0 × 10⁻²¹，得 [H⁺]² ≥ (1.0 × 10⁻²¹) / (1.0 × 10⁻¹⁶) = 1.0 × 10⁻⁵。",
            "步驟 4：開根號得最低允許 [H⁺] = 10⁻².⁵ M，故最高允許 pH = 2.5（此時 Cu²⁺ 殘留僅 10⁻²⁰ M，早已完全沉澱）。"
          ],
          conceptBasis: "利用飽和 H₂S 之 [H⁺]²[S²⁻] = Ka₁Ka₂[H₂S]，以較易溶硫化物不沉澱之最大 [S²⁻] 反推最低 [H⁺]（最高 pH）。",
          optionAnalysis: {
            A: "錯誤原因：將 [H⁺]² = 10⁻⁵ 誤算成 10⁻³（忘記除以 0.010 的方向錯誤）。",
            B: "錯誤原因：求得 [H⁺]² = 10⁻⁵ 後忘記開平方根，直接取負對數得 pH = 5.0。",
            C: "正確原因：FeS 臨界 [S²⁻] = 10⁻¹⁶ M ⇒ [H⁺]² = 10⁻⁵ ⇒ 最高允許 pH = 2.5。",
            D: "錯誤原因：中性 pH = 7.0 時 [S²⁻] = 10⁻⁷ M，Fe²⁺ 早已幾乎完全沉澱為 FeS。"
          }
        }
      },
      {
        id: "g3-1-u2-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科進階",
        questionType: "curated",
        stem: "[超綱延伸] 25°C 時，在含有過量固體 BaSO₄ 的飽和純水溶液中，加入少量不含共同離子的強電解質 KNO₃(s)（維持定溫 25°C）。考慮真實溶液之離子強度與「鹽效應（異離子效應）」後，下列敘述何者正確？",
        options: [
          { label: "A", text: "因 K⁺ 與 NO₃⁻ 不參與反應，故 BaSO₄ 的真實溶解度與濃度積 [Ba²⁺][SO₄²⁻] 皆絕對不變" },
          { label: "B", text: "加入 KNO₃ 會因同離子效應抑制溶解，使 BaSO₄ 溶解度顯著下降" },
          { label: "C", text: "加入 KNO₃ 會改變熱力學平衡常數 Ksp° 的數值，使其隨離子強度增大而變大" },
          { label: "D", text: "溶液中離子強度增加使離子氛屏蔽增強、活性係數 γ < 1，在熱力學 Ksp° 不變下，BaSO₄ 的真實莫耳溶解度會微幅上升" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：熱力學溶解度積 Ksp° = a(Ba²⁺) · a(SO₄²⁻) = (γ₊[Ba²⁺])(γ₋[SO₄²⁻]) = γ₊γ₋ · [Ba²⁺][SO₄²⁻]，僅隨溫度改變。",
            "步驟 2：加入 KNO₃(s) 增加溶液離子強度，Ba²⁺ 與 SO₄²⁻ 周圍形成異電性離子氛，降低彼此碰撞結合析出之有效濃度（活性係數 γ₊, γ₋ < 1）。",
            "步驟 3：為了維持定溫下 Ksp° = γ₊γ₋ · s² 不變，真實莫耳溶解度 s = √(Ksp° / (γ₊γ₋)) 會微幅增大，此即鹽效應（異離子效應）。"
          ],
          conceptBasis: "[超綱延伸] 真實電解質溶液須以活性 a = γC 取代濃度；加入惰性鹽降低 γ，反而使難溶鹽溶解度微幅上升。",
          optionAnalysis: {
            A: "錯誤原因：這是理想極稀溶液的簡化假設，忽略了高價離子（Ba²⁺、SO₄²⁻）在真實溶液中明顯的鹽效應。",
            B: "錯誤原因：KNO₃ 不含 Ba²⁺ 或 SO₄²⁻，不會產生同離子效應，實際效果是促溶而非抑溶。",
            C: "錯誤原因：定溫下熱力學 Ksp° 永遠為定值，改變的是活性係數 γ 與條件濃度積。",
            D: "正確原因：離子氛屏蔽使活性係數 γ 下降，在熱力學 Ksp° 固定下導致真實溶解度 s 微幅上升。"
          }
        }
      }
    ],
    "g3-1-u3": [
      {
        id: "g3-1-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考必考",
        questionType: "curated",
        stem: "在「鹼性」水溶液中，次氯酸根離子氧化氫氧化鉻(III)的離子方程式為：a Cr(OH)₃(s) + b ClO⁻(aq) + c OH⁻(aq) → d CrO₄²⁻(aq) + e Cl⁻(aq) + f H₂O(l)。將其平衡為最簡整數係數後，b、c 與 f 之值依序為何？",
        options: [
          { label: "A", text: "b = 2、c = 4、f = 5" },
          { label: "B", text: "b = 3、c = 4、f = 5" },
          { label: "C", text: "b = 3、c = 2、f = 4" },
          { label: "D", text: "b = 6、c = 8、f = 10" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：氧化數變化：Cr 由 +3（Cr(OH)₃）升至 +6（CrO₄²⁻），每個 Cr 失 3 e⁻；Cl 由 +1（ClO⁻）降至 -1（Cl⁻），每個 Cl 得 2 e⁻。",
            "步驟 2：取最小公倍數 6，設 Cr 係數為 2、Cl 係數為 3：2 Cr(OH)₃ + 3 ClO⁻ + c OH⁻ → 2 CrO₄²⁻ + 3 Cl⁻ + f H₂O。",
            "步驟 3：由電荷守恆平衡鹼性介質中的 OH⁻：左電荷 = 3(-1) + c(-1) = -3 - c；右電荷 = 2(-2) + 3(-1) = -7 ⇒ c = 4。",
            "步驟 4：由氫原子守恆求 H₂O：左 H = 2×3 + 4 = 10 ⇒ f = 5；驗算氧原子：左 O = 6 + 3 + 4 = 13，右 O = 8 + 5 = 13，完全平衡！"
          ],
          conceptBasis: "鹼性溶液氧化還原平衡先配平得失電子，再用 OH⁻ 配平總電荷，最後用 H₂O 配平氫與氧原子。",
          optionAnalysis: {
            A: "錯誤原因：將得失電子比 3:2 誤算成 1:1，導致 Cr 與 Cl 係數皆為 2 而電子不守恆。",
            B: "正確原因：最簡整數平衡式為 2 Cr(OH)₃ + 3 ClO⁻ + 4 OH⁻ → 2 CrO₄²⁻ + 3 Cl⁻ + 5 H₂O，故 b=3, c=4, f=5。",
            C: "錯誤原因：左側總電荷為 -5 而右側為 -7，電荷與氫氧原子皆未平衡。",
            D: "錯誤原因：係數為正確結果的 2 倍，未化簡為題目要求的最簡整數係數。"
          }
        }
      },
      {
        id: "g3-1-u3-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養",
        questionType: "curated",
        stem: "海輪鋼鐵船殼（主要成分為 Fe，E°(Fe²⁺/Fe) = -0.44 V）長期浸泡於含鹽海水中極易生鏽腐蝕，工程上常在船殼水下焊上多塊鋅塊（E°(Zn²⁺/Zn) = -0.76 V）或鎂塊（E°(Mg²⁺/Mg) = -2.37 V）加以保護。關於此「犧牲陽極法」防鏽原理，下列敘述何者正確？",
        options: [
          { label: "A", text: "鋅塊的標準還原電位較鐵高，因此在原電池中作為陰極保護鐵殼" },
          { label: "B", text: "若改將銅塊（E°(Cu²⁺/Cu) = +0.34 V）焊在鋼鐵船殼上，可更持久地保護鋼鐵不生鏽" },
          { label: "C", text: "活性較大的鋅塊充當陽極優先氧化溶解，迫使鋼鐵船殼成為陰極而受到保護" },
          { label: "D", text: "此防鏽法必須外接高壓直流電源才能啟動，屬於電解保護裝置" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：比較標準還原電位：Mg (-2.37 V) < Zn (-0.76 V) < Fe (-0.44 V) < Cu (+0.34 V)，還原電位越低者金屬活性（還原力）越強。",
            "步驟 2：將鋅塊與鐵殼連接浸於海水（電解質）中形成原電池：Zn 優先失去電子氧化（陽極，自我犧牲消耗），電子流向鐵殼使鐵成為陰極（表面僅發生 O₂ 還原），避免 Fe 氧化生鏽。",
            "步驟 3：若誤焊活性較低的銅塊，鐵反而變成陽極，將大幅加速鋼鐵船殼腐蝕。"
          ],
          conceptBasis: "犧牲陽極陰極保護法利用原電池原理，連接還原電位更低的活潑金屬作為陽極，使被保護金屬成為陰極。",
          optionAnalysis: {
            A: "錯誤原因：Zn 的標準還原電位（-0.76 V）低於 Fe（-0.44 V），故 Zn 充當陽極而非陰極。",
            B: "錯誤原因：Cu 的還原電位（+0.34 V）高於 Fe，焊銅塊會讓 Fe 成為陽極而加速鐵殼腐蝕。",
            C: "正確原因：較活潑的 Zn 作為犧牲陽極優先氧化，讓鋼鐵船殼處於陰極免遭氧化。",
            D: "錯誤原因：犧牲陽極法利用自發原電池原理，無須外接電源（外接電源者稱為外加電流陰極保護法）。"
          }
        }
      },
      {
        id: "g3-1-u3-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考必考",
        questionType: "curated",
        stem: "傳統汽機車鉛蓄電池總反應為：Pb(s) + PbO₂(s) + 2 H₂SO₄(aq) ⇌(放電→ / ←充電) 2 PbSO₄(s) + 2 H₂O(l)。關於鉛蓄電池放電與充電過程的變化，下列敘述何者正確？",
        options: [
          { label: "A", text: "放電時，負極 Pb 質量減輕、正極 PbO₂ 質量增加" },
          { label: "B", text: "放電時，硫酸濃度逐漸上升，溶液密度變大且 pH 下降" },
          { label: "C", text: "充電時，應將外電源的正極連接電池原本的 Pb 負極，使 PbSO₄ 還原回 Pb" },
          { label: "D", text: "放電時，兩極皆生成難溶 PbSO₄ 附著於極板使兩極質量皆增加，且電解液硫酸濃度下降、pH 上升" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：放電陽極（負極）：Pb(s) + SO₄²⁻ → PbSO₄(s) + 2 e⁻，極板由 Pb（207）轉為 PbSO₄（303），每轉移 2 mol 電子增重 96 g。",
            "步驟 2：放電陰極（正極）：PbO₂(s) + 4 H⁺ + SO₄²⁻ + 2 e⁻ → PbSO₄(s) + 2 H₂O，極板由 PbO₂（239）轉為 PbSO₄（303），每轉移 2 mol 電子增重 64 g。",
            "步驟 3：放電總反應消耗 H₂SO₄ 並生成 H₂O，故硫酸濃度與密度下降、pH 上升。",
            "步驟 4：充電為電解過程，須採『正接正、負接負』：外電源正極接 PbO₂ 極、負極接 Pb 極。"
          ],
          conceptBasis: "鉛蓄電池放電時正負兩極均轉為難溶 PbSO₄ 而增重，且消耗 H₂SO₄；充電須採外電源正接正、負接負。",
          optionAnalysis: {
            A: "錯誤原因：放電時負極 Pb 轉為附著於極板的難溶 PbSO₄，兩極質量皆『增加』而非一減一增。",
            B: "錯誤原因：放電消耗 H₂SO₄ 並產水，故硫酸濃度與密度皆『下降』、pH 上升。",
            C: "錯誤原因：充電時 Pb 負極需發生還原（PbSO₄ → Pb），應接外電源『負極』而非正極。",
            D: "正確原因：放電時兩極均生成難溶 PbSO₄ 附著而增重，且消耗 H₂SO₄ 使濃度下降、pH 上升。"
          }
        }
      },
      {
        id: "g3-1-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "工業化學素養",
        questionType: "curated",
        stem: "現代氯鹼工業採用「陽離子交換膜電解槽」電解精製飽和食鹽水（NaCl(aq)）以同時製備 Cl₂、H₂ 與高純度 NaOH。關於此電解槽之電極反應與離子遷移，下列敘述何者正確？",
        options: [
          { label: "A", text: "陽極產生 Cl₂，陰極產生 H₂ 與 OH⁻；Na⁺ 穿過陽離子交換膜自陽極室移向陰極室，在陰極室產出高純度 NaOH(aq)" },
          { label: "B", text: "陰極產生 Cl₂ 與 NaOH，陽極產生 H₂；Cl⁻ 穿過陽離子交換膜移向陰極室" },
          { label: "C", text: "陽離子交換膜允許 OH⁻ 自由移向陽極室與 Cl₂ 反應，藉以提升 NaOH 產率" },
          { label: "D", text: "電解過程總反應生成 H₂ 與 Cl₂ 之莫耳數比為 2 : 1，故陰極室氣體體積為陽極室的兩倍" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：陽極（氧化）：2 Cl⁻ → Cl₂(g)↑ + 2 e⁻；陰極（還原）：2 H₂O + 2 e⁻ → H₂(g)↑ + 2 OH⁻(aq)。",
            "步驟 2：總反應為 2 NaCl + 2 H₂O —(通電)→ 2 NaOH + H₂↑ + Cl₂↑，H₂ 與 Cl₂ 生成莫耳比為 1 : 1。",
            "步驟 3：陽離子交換膜只允許陽離子 Na⁺ 自陽極室移入陰極室，同時阻擋陰極室生成的 OH⁻ 逆流至陽極室與 Cl₂ 反應生成 NaClO 雜質，且避免 Cl⁻ 混入陰極室，故可直接在陰極室製得高純度 NaOH。"
          ],
          conceptBasis: "氯鹼工業電解飽和食鹽水：陽極產 Cl₂、陰極產 H₂ 與 OH⁻，陽離子膜傳導 Na⁺ 並阻隔 Cl⁻ 與 OH⁻ 互混。",
          optionAnalysis: {
            A: "正確原因：陽極產 Cl₂、陰極產 H₂ 與 OH⁻，Na⁺ 經陽離子膜移入陰極室配對成高純度 NaOH。",
            B: "錯誤原因：陰陽極產物顛倒，且陽離子交換膜不容許陰離子 Cl⁻ 通過。",
            C: "錯誤原因：陽離子膜的核心功能正是阻擋 OH⁻ 移向陽極室（否則 Cl₂ + 2 OH⁻ → Cl⁻ + ClO⁻ + H₂O 會消耗產物並汙染鹼液）。",
            D: "錯誤原因：每轉移 2 mol 電子同時生成 1 mol H₂ 與 1 mol Cl₂，莫耳比為 1 : 1 而非 2 : 1。"
          }
        }
      },
      {
        id: "g3-1-u3-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科實驗計算",
        questionType: "curated",
        stem: "為測定市售漂白水中次氯酸鈉（NaClO）濃度，取 10.0 mL 漂白水稀釋並酸化後加入過量 KI(aq)，反應為：ClO⁻ + 2 I⁻ + 2 H⁺ → Cl⁻ + I₂ + H₂O。再以 0.200 M 的硫代硫酸鈉標準液（Na₂S₂O₃）滴定釋出的 I₂（反應為：I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻），以澱粉為指示劑，恰消耗 25.0 mL 達終點。則原漂白水中 [NaClO] 為何？",
        options: [
          { label: "A", text: "0.500 M" },
          { label: "B", text: "0.250 M" },
          { label: "C", text: "0.125 M" },
          { label: "D", text: "1.00 M" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：建立兩步串聯反應之化學計量關係：1 mol ClO⁻ → 1 mol I₂ → 2 mol S₂O₃²⁻（電子守恆驗算：Cl(+1→-1) 得 2 e⁻，每個 S₂O₃²⁻ 失 1 e⁻，故比值 1 : 2）。",
            "步驟 2：計算消耗的 S₂O₃²⁻ 莫耳數：n(S₂O₃²⁻) = 0.200 M × 0.0250 L = 0.00500 mol（5.00 mmol）。",
            "步驟 3：求得 n(ClO⁻) = ½ n(S₂O₃²⁻) = 0.00250 mol（2.50 mmol）。",
            "步驟 4：原漂白水濃度 [NaClO] = 0.00250 mol / 0.0100 L = 0.250 M。"
          ],
          conceptBasis: "間接碘量法藉電子守恆建立總計量比：ClO⁻ ~ I₂ ~ 2 S₂O₃²⁻，澱粉於近終點加入由深藍褪為無色。",
          optionAnalysis: {
            A: "錯誤原因：誤以 ClO⁻ 與 S₂O₃²⁻ 為 1 : 1 反應，漏除以係數 2 而算大一倍。",
            B: "正確原因：n(S₂O₃²⁻) = 5.00 mmol ⇒ n(ClO⁻) = 2.50 mmol ⇒ [NaClO] = 2.50 / 10.0 = 0.250 M。",
            C: "錯誤原因：在兩步反應中重複除以 2（算成 1/4），忽略 1 mol ClO⁻ 對應 1 mol I₂。",
            D: "錯誤原因：將計量比 1 : 2 倒置成 2 : 1 計算。"
          }
        }
      },
      {
        id: "g3-1-u3-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科高頻",
        questionType: "curated",
        stem: "25°C 下組裝一銅濃差電池：Cu(s) | Cu²⁺(0.010 M) || Cu²⁺(1.0 M) | Cu(s)，兩側均使用純銅棒並以 KNO₃ 鹽橋連接。關於此電池放電時的敘述，下列何者正確？",
        options: [
          { label: "A", text: "因兩側電極材料相同，故此電池 Ecell 恆為 0 V，無法產生電流" },
          { label: "B", text: "高濃度（1.0 M）半電池為陽極，銅棒溶解並將電子送往低濃度半電池" },
          { label: "C", text: "低濃度（0.010 M）半電池為陽極，銅棒氧化溶解使 [Cu²⁺] 升高，初始 Ecell ≈ +0.0592 V" },
          { label: "D", text: "鹽橋中的 K⁺ 陽離子會移向低濃度（0.010 M）半電池以平衡電荷" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：濃差電池的驅動力來自兩側濃度差趨於均衡：低濃度側需產生更多 Cu²⁺（氧化，為陽極），高濃度側需消耗 Cu²⁺（還原析出，為陰極）。",
            "步驟 2：套用 25°C 濃差電池能斯特式（n = 2）：Ecell = 0 - (0.0592 / 2) log(0.010 / 1.0) = (0.0592 / 2) × 2 = +0.0592 V。",
            "步驟 3：鹽橋內陽離子 K⁺ 移向陰極（1.0 M 側），陰離子 NO₃⁻ 移向陽極（0.010 M 側）。"
          ],
          conceptBasis: "濃差電池 E°cell = 0，由低濃度陽極氧化、高濃度陰極還原驅動，Ecell = (0.0592/n) log(C高/C低)。",
          optionAnalysis: {
            A: "錯誤原因：標準電動勢 E°cell = 0，但非標準濃度差會驅動自發反應使 Ecell > 0。",
            B: "錯誤原因：極性顛倒；高濃度側若再溶解會使濃度差更懸殊，違反熵增與自發平衡趨勢。",
            C: "正確原因：0.010 M 側銅棒氧化溶解為陽極，且 Ecell = (0.0592/2) log(1.0/0.010) = +0.0592 V。",
            D: "錯誤原因：陽離子（K⁺）永遠移向陰極（1.0 M 高濃度半電池）。"
          }
        }
      },
      {
        id: "g3-1-u3-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "工業素養",
        questionType: "curated",
        stem: "工業上利用電解精煉法將含少量 Zn、Fe、Ag、Au 雜質的粗銅提純為 99.99% 電解銅，使用酸化 CuSO₄(aq) 為電解液。下列關於電解精煉過程的敘述，何者正確？",
        options: [
          { label: "A", text: "應將粗銅接外電源負極作為陰極，純銅薄片接外電源正極作為陽極" },
          { label: "B", text: "雜質 Zn 與 Fe 活性高於 Cu，會在陰極優先於 Cu²⁺ 還原析出而汙染純銅" },
          { label: "C", text: "精煉過程中，陽極粗銅減少的質量必然嚴格等於陰極純銅增加的質量" },
          { label: "D", text: "Ag 與 Au 活性低於 Cu 而不被氧化，脫落沉積於槽底形成富含貴金屬的『陽極泥』；Zn²⁺ 與 Fe²⁺ 則留在溶液中" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：電解精煉配置：粗銅接外電源正極作『陽極』（氧化溶解）、純銅片接負極作『陰極』（析出純銅）。",
            "步驟 2：陽極氧化順序（依活性 Zn > Fe > Cu > Ag > Au）：Zn、Fe 與 Cu 皆氧化成 Zn²⁺、Fe²⁺、Cu²⁺ 進入溶液；活性低於 Cu 的 Ag、Au 不氧化，隨銅溶解剝落沉於槽底成為高經濟價值的陽極泥。",
            "步驟 3：陰極還原順序（依 E°red：Cu²⁺ > H⁺ > Fe²⁺ > Zn²⁺）：僅 Cu²⁺ 還原析出，Zn²⁺ 與 Fe²⁺ 留於電解液中，故電解液 [Cu²⁺] 會略微下降，且陽極減重不等於陰極增重。"
          ],
          conceptBasis: "粗銅電解精煉採粗銅陽極、純銅陰極：高活性雜質溶於液中不析出，低活性貴金屬落為陽極泥。",
          optionAnalysis: {
            A: "錯誤原因：電極接反，粗銅必須當陽極（接正極）溶解，純銅當陰極（接負極）析出。",
            B: "錯誤原因：Zn²⁺ 與 Fe²⁺ 還原電位遠低於 Cu²⁺，在陰極不會還原析出，而是留在溶液中。",
            C: "錯誤原因：陽極同時溶解了 Zn、Fe 並剝落陽極泥，而陰極只析出純 Cu，兩極質量變化量並不相等。",
            D: "正確原因：Ag、Au 不氧化沉為陽極泥，Zn、Fe 氧化後以離子態留於溶液不於陰極析出。"
          }
        }
      },
      {
        id: "g3-1-u3-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科高階",
        questionType: "curated",
        stem: "25°C 下已知兩組氧化半反應的標準還原電位：O₂(g) + 4 H⁺(aq) + 4 e⁻ → 2 H₂O(l)，E° = +1.23 V（中性水 pH = 7 時實際氧化電位對應 E = +0.82 V）；Cl₂(g) + 2 e⁻ → 2 Cl⁻(aq)，E° = +1.36 V。以石墨電極電解濃 NaCl(aq) 時，實測陽極主要產物卻是 Cl₂ 而非 O₂。下列對此現象的解釋何者最正確？",
        options: [
          { label: "A", text: "水氧化產生 O₂ 在石墨電極表面具有極高的動力學『過電位（超電位）』，使實際分解電壓高於 Cl⁻ 氧化產生 Cl₂，故動力學上優先析出 Cl₂" },
          { label: "B", text: "因為 Cl₂/Cl⁻ 的標準還原電位比 O₂/H₂O 更低，所以熱力學上原本就是 Cl⁻ 較容易氧化" },
          { label: "C", text: "因為 Na⁺ 與水形成極穩定水合物，使水分子完全無法接觸石墨陽極" },
          { label: "D", text: "若將濃食鹽水大幅稀釋為極稀 NaCl(aq)，陽極產物依然 100% 只有 Cl₂ 不會出現 O₂" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：單從熱力學標準電位判斷：E°(O₂/H₂O, pH=7) = +0.82 V < E°(Cl₂/Cl⁻) = +1.36 V，熱力學上原本應是水較易氧化產 O₂。",
            "步驟 2：然而水氧化為 O₂ 牽涉 4 電子轉移與 O=O 鍵形成，在石墨／金屬電極表面具很高的活化能障壁（即過電位／超電位，常達 +0.5～0.8 V），使其實際析氧電位高於 Cl⁻ 氧化電位。",
            "步驟 3：加之濃食鹽水中 [Cl⁻] 極高降低 Cl₂/Cl⁻ 電位，故動力學與濃度共同使濃食鹽水陽極主產 Cl₂；若為極稀 NaCl(aq)，[Cl⁻] 過低則陽極仍以水氧化產 O₂ 為主。"
          ],
          conceptBasis: "真實電解產物同時受熱力學電位、溶質濃度（能斯特效應）與電極表面動力學過電位（超電位）控制。",
          optionAnalysis: {
            A: "正確原因：O₂ 析出在電極表面過電位高，加上濃食鹽水高 [Cl⁻]，使陽極實際優先產生 Cl₂。",
            B: "錯誤原因：熱力學上 Cl₂/Cl⁻（+1.36 V）比 O₂/H₂O（+1.23 V，中性 +0.82 V）更高，單看熱力學其實是水較易氧化。",
            C: "錯誤原因：水是溶劑，數量遠多於 Na⁺，絕不可能完全無法接觸陽極。",
            D: "錯誤原因：極稀 NaCl(aq) 因 [Cl⁻] 極低使 Cl⁻ 氧化電位升高，陽極主要改為水氧化產生 O₂。"
          }
        }
      },
      {
        id: "g3-1-u3-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科高階",
        questionType: "curated",
        stem: "25°C 時，某氧化還原電池反應（轉移電子數 n = 2）的標準電動勢 E°cell = +0.296 V。已知 ΔG° = -nFE°cell 且 25°C 時 E°cell = (0.0592 / n) log K（法拉第常數 F = 96500 C/mol）。則此反應的標準自由能變化 ΔG° 與平衡常數 K 分別約為何？",
        options: [
          { label: "A", text: "ΔG° ≈ -28.6 kJ/mol，K = 10⁵" },
          { label: "B", text: "ΔG° ≈ -57.1 kJ/mol，K = 10¹⁰" },
          { label: "C", text: "ΔG° ≈ +57.1 kJ/mol，K = 10⁻¹⁰" },
          { label: "D", text: "ΔG° ≈ -57.1 kJ/mol，K = 10⁵" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：計算 ΔG° = -nFE°cell = -2 × 96500 C/mol × 0.296 V = -57128 J/mol ≈ -57.1 kJ/mol。",
            "步驟 2：由 E°cell = (0.0592 / n) log K 移項得 log K = (n × E°cell) / 0.0592 = (2 × 0.296) / 0.0592 = 0.592 / 0.0592 = 10。",
            "步驟 3：因此平衡常數 K = 10¹⁰（E°cell > 0 對應 ΔG° < 0 且 K >> 1，反應正向趨勢極大）。"
          ],
          conceptBasis: "電化學與熱力學橋梁：ΔG° = -nFE°cell = -RT ln K，25°C 時 log K = nE°cell / 0.0592。",
          optionAnalysis: {
            A: "錯誤原因：計算 ΔG° 與 log K 時皆漏乘轉移電子數 n = 2。",
            B: "正確原因：ΔG° = -2 × 96500 × 0.296 ≈ -57.1 kJ/mol，log K = 2 × 0.296 / 0.0592 = 10 ⇒ K = 10¹⁰。",
            C: "錯誤原因：漏掉公式中的負號，E°cell > 0 的自發反應必滿足 ΔG° < 0 且 K > 1。",
            D: "錯誤原因：ΔG° 計算正確，但計算 log K 時漏乘 n = 2 誤得 10⁵。"
          }
        }
      },
      {
        id: "g3-1-u3-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科進階",
        questionType: "curated",
        stem: "[超綱延伸] 已知 25°C 酸性水溶液中銅的拉蒂默圖（Latimer Diagram）標準還原電位如下：Cu²⁺ —(+0.15 V)→ Cu⁺ —(+0.52 V)→ Cu(s)。試判斷 Cu⁺(aq) 在水溶液中是否穩定，以及反應 2 Cu⁺(aq) → Cu²⁺(aq) + Cu(s) 的標準電動勢 E°rxn 為何？",
        options: [
          { label: "A", text: "不穩定，會自發歧化，且 E°rxn = +0.67 V" },
          { label: "B", text: "穩定，因 E°rxn = -0.37 V < 0 而不會歧化" },
          { label: "C", text: "不穩定，因右側 E°(Cu⁺/Cu) 大於左側 E°(Cu²⁺/Cu⁺)，會自發歧化且 E°rxn = +0.37 V" },
          { label: "D", text: "由拉蒂默圖可直接算出 Cu²⁺ → Cu(s) 之標準還原電位為 (+0.15 + 0.52) = +0.67 V" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：將歧化反應 2 Cu⁺ → Cu²⁺ + Cu 拆為兩半反應：還原（陰極）Cu⁺ + e⁻ → Cu，E°red = +0.52 V；氧化（陽極）Cu⁺ → Cu²⁺ + e⁻，其對應還原電位 E°(Cu²⁺/Cu⁺) = +0.15 V。",
            "步驟 2：計算歧化標準電動勢 E°rxn = E°右 - E°左 = (+0.52) - (+0.15) = +0.37 V > 0，故 Cu⁺(aq) 在熱力學上不穩定，會自發歧化為 Cu²⁺ 與金屬 Cu。",
            "步驟 3：驗算跨步電位 E°(Cu²⁺/Cu)：因 ΔG° 具加和性（nE° 相加），故 E°(Cu²⁺/Cu) = (1×0.15 + 1×0.52) / 2 = +0.335 V ≈ +0.34 V（而非直接相加為 +0.67 V）。"
          ],
          conceptBasis: "[超綱延伸] 拉蒂默圖歧化判據：當 E°右 > E°左 時，中間氧化態物種自發歧化，E°rxn = E°右 - E°左；跨步電位須按電子數加權平均。",
          optionAnalysis: {
            A: "錯誤原因：將兩電位相加（0.52 + 0.15）而非相減，混淆了歧化電位公式。",
            B: "錯誤原因：將 E°左 與 E°右 順序寫反（0.15 - 0.52 = -0.37 V），誤判為穩定不歧化。",
            C: "正確原因：E°rxn = E°(Cu⁺/Cu) - E°(Cu²⁺/Cu⁺) = 0.52 - 0.15 = +0.37 V > 0，故 Cu⁺ 自發歧化。",
            D: "錯誤原因：跨步電位不可直接相加，須以轉移電子數加權：(0.15 + 0.52) / 2 = +0.34 V。"
          }
        }
      }
    ],
    "g3-2-u1": [
      {
        id: "g3-2-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "實驗基礎",
        questionType: "curated",
        stem: "實驗室以乙醇與濃硫酸共熱進行脫水反應，透過精確控制反應溫度可得不同主要有機產物。關於溫度 140°C 與 170°C 時的主要反應類型與產物，下列敘述何者正確？",
        options: [
          { label: "A", text: "140°C 時進行分子內脫水主產乙烯；170°C 時進行分子間脫水主產乙醚" },
          { label: "B", text: "無論溫度為 140°C 或 170°C，皆只會生成乙酸與乙醛" },
          { label: "C", text: "濃硫酸在此反應中為計量氧化劑，將乙醇氧化為二氧化碳" },
          { label: "D", text: "140°C 時進行分子間脫水（取代）主產乙醚（C₂H₅OC₂H₅）；170°C 時進行分子內脫水（消去）主產乙烯（CH₂=CH₂）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：乙醇與濃硫酸共熱至約 140°C 時，兩分子乙醇脫去 1 分子水進行分子間脫水：2 C₂H₅OH → C₂H₅OC₂H₅ + H₂O（主產乙醚）。",
            "步驟 2：快速升溫至約 170°C 時，熵增有利於單一分子內消去反應：C₂H₅OH → CH₂=CH₂↑ + H₂O（主產乙烯）。",
            "步驟 3：濃硫酸同時扮演酸催化劑（使 -OH 質子化為易離去基 -OH₂⁺）與脫水劑角色。"
          ],
          conceptBasis: "醇類在濃硫酸催化下之脫水受溫度調控：較低溫（140°C）行分子間脫水成醚；較高溫（170°C）行分子內消去成烯。",
          optionAnalysis: {
            A: "錯誤原因：將 140°C 與 170°C 對應的產物完全顛倒。",
            B: "錯誤原因：濃硫酸催化脫水不會生成醛或羧酸，生成醛酸需使用重鉻酸鉀等氧化劑。",
            C: "錯誤原因：濃硫酸在此主司酸催化與脫水角色（僅過度高溫碳化時才發生副反應氧化）。",
            D: "正確原因：140°C 分子間脫水得乙醚，170°C 分子內消去得乙烯。"
          }
        }
      },
      {
        id: "g3-2-u1-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考必考",
        questionType: "curated",
        stem: "比較含氮有機化合物甲胺（CH₃NH₂，分子量 31）、三甲胺（(CH₃)₃N，分子量 59）與乙醯胺（CH₃CONH₂，分子量 59）的化學酸鹼性與常壓沸點，下列敘述何者正確？",
        options: [
          { label: "A", text: "甲胺水溶液呈弱鹼性；乙醯胺與三甲胺分子量相同，但乙醯胺分子間可形成強氫鍵故沸點遠高於三甲胺" },
          { label: "B", text: "三甲胺分子間具備最強的 N-H…N 氫鍵，故沸點高於乙醯胺" },
          { label: "C", text: "乙醯胺因氮原子上具孤對電子，其水溶液鹼性遠強於甲胺" },
          { label: "D", text: "甲胺、三甲胺與乙醯胺皆因氮原子具電負度而使水溶液呈強酸性" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：胺類（RNH₂、R₃N）氮上孤對電子可接受質子，故水溶液呈弱鹼性（類比 NH₃）。",
            "步驟 2：醯胺（RCONH₂）氮上孤對電子與羰基 C=O 發生強烈共振離域，極難接受質子，故水溶液呈中性。",
            "步驟 3：沸點比較：三甲胺（三級胺，無 N-H 鍵）分子間無法形成氫鍵（沸點 3°C）；乙醯胺具 -CONH₂ 結構可形成強分子間氫鍵網（沸點 221°C），兩者分子量同為 59 但沸點相差逾 200°C。"
          ],
          conceptBasis: "胺呈弱鹼性而醯胺因共振呈中性；具 N-H 鍵的一、二級胺與醯胺可形成分子間氫鍵，三級胺則無。",
          optionAnalysis: {
            A: "正確原因：甲胺呈弱鹼性；乙醯胺有強分子間氫鍵（沸點 221°C），遠高於無氫鍵的三甲胺（3°C）。",
            B: "錯誤原因：三甲胺的氮連接三個甲基、完全沒有 N-H 鍵，純物質分子間無法形成氫鍵。",
            C: "錯誤原因：乙醯胺因羰基共振拉電子效應失去鹼性，水溶液近中性，鹼性遠弱於甲胺。",
            D: "錯誤原因：脂肪胺水溶液為弱鹼性，醯胺為中性，三者皆非強酸性。"
          }
        }
      },
      {
        id: "g3-2-u1-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科基礎",
        questionType: "curated",
        stem: "為了探討費雪酯化反應（羧酸＋醇 ⇌ 酯＋水）的斷鍵位置，化學家使用含氧-18 同位素標記的乙醇（CH₃CH₂¹⁸OH）與普通乙酸（CH₃COOH）在酸催化下反應。達平衡後，同位素 ¹⁸O 會出現在哪一個產物中？",
        options: [
          { label: "A", text: "只出現在生成的水分子（H₂¹⁸O）中，證明醇斷裂 C-O 鍵" },
          { label: "B", text: "只出現在生成的乙酸乙酯（CH₃CO¹⁸OCH₂CH₃）中，證明反應為『酸斷 C-O 鍵、醇斷 O-H 鍵』" },
          { label: "C", text: "平均各占 50% 分布於乙酸乙酯與水分子中" },
          { label: "D", text: "只出現在乙酸乙酯的羰基氧（C=¹⁸O）位置" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：酯化反應的親核醯基取代機構為：醇的氧原子作為親核試劑攻擊羧酸的羰基碳。",
            "步驟 2：最終離去成水分子（H₂O）的是『羧酸的 -OH』與『醇的 -H』，即「酸去羥基（斷 C-O 鍵）、醇去氫（斷 O-H 鍵）」。",
            "步驟 3：因此乙醇的 ¹⁸O 完整保留於酯基的烷氧基氧（-¹⁸OC₂H₅）中，生成 CH₃CO¹⁸OCH₂CH₃ 與普通 H₂O。"
          ],
          conceptBasis: "同位素標記法證實酯化反應遵循『酸斷 C-O、醇斷 O-H』規則，醇的氧原子會進入酯分子中。",
          optionAnalysis: {
            A: "錯誤原因：水分子中的氧來自羧酸的 -OH，而非來自乙醇的 -¹⁸OH。",
            B: "正確原因：酸去 -OH、醇去 -H，故 ¹⁸O 全部進入乙酸乙酯的酯氧位置。",
            C: "錯誤原因：反應機構具專一斷鍵路徑，不會將 ¹⁸O 隨機均分至水中。",
            D: "錯誤原因：羰基雙鍵氧（C=O）原本即屬於乙酸分子，未帶 ¹⁸O 標記。"
          }
        }
      },
      {
        id: "g3-2-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "生活素養",
        questionType: "curated",
        stem: "傳統肥皂係由動植物油脂（三酸甘油酯）與濃 NaOH(aq) 共熱進行皂化反應製得；合成清潔劑則多為長鏈烷基苯磺酸鈉（R-C₆H₄-SO₃⁻Na⁺）。關於兩者之化學結構與去污性質，下列敘述何者正確？",
        options: [
          { label: "A", text: "皂化反應屬於酸催化可逆平衡，故必須不斷蒸餾移除甘油才能得到肥皂" },
          { label: "B", text: "肥皂去污時，親水性的長碳鏈深入油污內部，疏水性的羧酸根朝向水相形成微胞" },
          { label: "C", text: "肥皂在含 Ca²⁺、Mg²⁺ 的硬水中易生成難溶的脂肪酸鈣／鎂皂垢而降低洗淨力；合成清潔劑的磺酸鈣／鎂鹽仍可溶於水，故不受硬水影響" },
          { label: "D", text: "油脂皂化完成後加入大量純水即可使肥皂結晶析出，稱為鹽析" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：皂化反應在強鹼條件下將生成的羧酸即時中和為羧酸鈉，屬『不可逆』反應，產物為脂肪酸鈉（肥皂）與丙三醇（甘油）。",
            "步驟 2：皂化完畢加入『飽和食鹽水』利用同離子效應降低肥皂溶解度使其浮出分離，稱為鹽析。",
            "步驟 3：肥皂（RCOO⁻）疏水長碳鏈包覆油污、親水 -COO⁻ 朝向水相形成微胞；但遇硬水 Ca²⁺/Mg²⁺ 會沉澱成 (RCOO)₂Ca/Mg 皂垢，而磺酸鹽清潔劑之鈣鎂鹽可溶，無此缺點。"
          ],
          conceptBasis: "皂化為鹼催化不可逆水解並以飽和食鹽水鹽析；肥皂遇硬水結皂垢，烷基苯磺酸鈉則耐硬水。",
          optionAnalysis: {
            A: "錯誤原因：鹼性皂化反應生成穩定的羧酸鹽，屬於不可逆反應而非酸催化可逆平衡。",
            B: "錯誤原因：親水與疏水端完全寫反，長碳鏈為疏水端（親油）、羧酸根離子為親水端。",
            C: "正確原因：肥皂與硬水中 Ca²⁺/Mg²⁺ 沉澱成皂垢，而合成磺酸鹽清潔劑的鈣鎂鹽易溶故仍具去污力。",
            D: "錯誤原因：鹽析需加入『飽和食鹽水（NaCl）』而非純水；加純水反而會讓肥皂溶解。"
          }
        }
      },
      {
        id: "g3-2-u1-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科推論",
        questionType: "curated",
        stem: "有一無色易揮發有機液體 X，元素分析得分子式為 C₄H₈O。進行化學鑑別實驗結果如下：①滴入 Br₂ / CCl₄ 溶液不立即褪色；②加入多侖試劑微熱無銀鏡生成；③加入 I₂ 與 NaOH 水溶液微熱後，產生淡黃色具特殊氣味之沉澱。由此推論化合物 X 最可能為何者？",
        options: [
          { label: "A", text: "丁醛（CH₃CH₂CH₂CHO）" },
          { label: "B", text: "2-甲基丙醛（(CH₃)₂CHCHO）" },
          { label: "C", text: "3-丁烯-1-醇（CH₂=CHCH₂CH₂OH）" },
          { label: "D", text: "丁酮（CH₃COCH₂CH₃）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：計算 C₄H₈O 不飽和度 IHD = (2×4 + 2 - 8) / 2 = 1；實驗①不使 Br₂/CCl₄ 褪色，排除含 C=C 雙鍵之烯醇或烯醚。",
            "步驟 2：實驗②多侖試劑陰性，排除所有醛類（丁醛、2-甲基丙醛）。",
            "步驟 3：實驗③碘仿反應陽性（產生黃色 CHI₃ 沉澱），確認分子含 CH₃CO- 結構，在 C₄H₈O 的酮類中唯獨丁酮（2-丁酮，CH₃COCH₂CH₃）完全符合。"
          ],
          conceptBasis: "綜合分子式 IHD、溴水加成、多侖試劑（鑑醛）與碘仿反應（鑑 CH₃CO-）可唯一鎖定有機物結構。",
          optionAnalysis: {
            A: "錯誤原因：丁醛為醛類會與多侖試劑產生銀鏡，且不具 CH₃CO- 結構無碘仿反應。",
            B: "錯誤原因：2-甲基丙醛亦為醛類（多侖陽性）且無碘仿反應。",
            C: "錯誤原因：3-丁烯-1-醇含碳碳雙鍵會使 Br₂/CCl₄ 迅速褪色，且無 CH₃CH(OH)- 結構不生碘仿。",
            D: "正確原因：丁酮無 C=C（溴水不褪色）、屬酮類（多侖陰性）且含 CH₃CO-（碘仿陽性）。"
          }
        }
      },
      {
        id: "g3-2-u1-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗素養",
        questionType: "curated",
        stem: "實驗室將苯甲酸（C₆H₅COOH，pKa ≈ 4.2）、苯酚（C₆H₅OH，pKa ≈ 10.0）與苯胺（C₆H₅NH₂，弱鹼）三種不溶於水的有機物溶於乙醚中。若欲利用分液漏斗依序將三者單獨萃取分離至不同水層中，所選用之水溶液試劑順序下列何者最合理？",
        options: [
          { label: "A", text: "①稀 HCl(aq) 萃出苯胺 → ②飽和 NaHCO₃(aq) 萃出苯甲酸 → ③稀 NaOH(aq) 萃出苯酚" },
          { label: "B", text: "①稀 NaOH(aq) 萃出苯酚 → ②飽和 NaHCO₃(aq) 萃出苯甲酸 → ③稀 HCl(aq) 萃出苯胺" },
          { label: "C", text: "①飽和 NaHCO₃(aq) 萃出苯酚 → ②稀 NaOH(aq) 萃出苯胺 → ③稀 HCl(aq) 萃出苯甲酸" },
          { label: "D", text: "僅使用純水反覆搖晃分液，即可將三種芳香族化合物完全分離" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：利用酸鹼成鹽後水溶性大增的原理分步萃取：先加稀 HCl(aq)，只有鹼性的苯胺質子化成水溶性苯胺鹽酸鹽（C₆H₅NH₃⁺Cl⁻）進入水層。",
            "步驟 2：剩餘乙醚層含苯甲酸與苯酚。加入弱鹼 NaHCO₃(aq)（H₂CO₃ pKa₁ ≈ 6.35），僅酸性強於碳酸的苯甲酸反應成苯甲酸鈉進入水層，苯酚留在乙醚層。",
            "步驟 3：最後加入強鹼 NaOH(aq)，苯酚反應生成水溶性苯酚鈉（C₆H₅O⁻Na⁺）進入水層，達成三者完全分離。"
          ],
          conceptBasis: "酸鹼萃取分離須遵循『強酸萃鹼、弱鹼（NaHCO₃）先萃強酸（羧酸）、強鹼（NaOH）再萃弱酸（酚）』順序。",
          optionAnalysis: {
            A: "正確原因：HCl 單獨萃出苯胺、NaHCO₃ 單獨萃出苯甲酸、NaOH 單獨萃出苯酚，每步選擇性明確。",
            B: "錯誤原因：第一步直接加強鹼 NaOH 會把苯甲酸與苯酚『同時』萃入水層，無法分離兩者。",
            C: "錯誤原因：NaHCO₃ 無法與酸性較弱的苯酚反應，且 NaOH 不會與鹼性苯胺反應。",
            D: "錯誤原因：三者在常溫純水中溶解度皆很低且多留於乙醚層，純水無法有效分離。"
          }
        }
      },
      {
        id: "g3-2-u1-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科高頻",
        questionType: "curated",
        stem: "將甲苯（C₆H₅CH₃）、乙苯（C₆H₅CH₂CH₃）與第三丁基苯（C₆H₅C(CH₃)₃）分別與熱的酸性過錳酸鉀水溶液（KMnO₄ / H⁺, Δ）充分反應。關於三者氧化反應結果，下列敘述何者正確？",
        options: [
          { label: "A", text: "甲苯氧化得苯甲酸，乙苯氧化得苯乙酸（C₆H₅CH₂COOH），第三丁基苯氧化得苯丙酸" },
          { label: "B", text: "凡苯環側鏈苄位碳（α-C）上至少接有一個氫原子者皆會氧化斷鏈為苯甲酸（C₆H₅COOH），故甲苯與乙苯皆得苯甲酸，第三丁基苯不反應" },
          { label: "C", text: "因苯環具芳香穩定性，三種烷基苯皆完全無法使熱的酸性 KMnO₄ 褪色" },
          { label: "D", text: "熱的酸性 KMnO₄ 會優先將三者的苯環氧化裂解為二氧化碳，保留烷基側鏈" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：苯環本身對氧化劑極安定，但接於苯環上的烷基側鏈只要『苄位碳（直接連接苯環的碳）具有至少一個 C-H 鍵』，遇熱酸性 KMnO₄ 皆會被徹底氧化為羧基 -COOH（其餘碳則氧化為 CO₂）。",
            "步驟 2：甲苯（-CH₃ 有 3 個苄位 H）與乙苯（-CH₂CH₃ 有 2 個苄位 H）氧化主產物皆為苯甲酸（C₆H₅COOH）。",
            "步驟 3：第三丁基苯（-C(CH₃)₃）的苄位碳連三個甲基、完全沒有苄位氫原子，故在一般條件下不被熱 KMnO₄ 氧化。"
          ],
          conceptBasis: "烷基苯側鏈以強氧化劑（熱 KMnO₄）氧化時，凡具苄位氫（α-H）者皆斷鏈生成苯甲酸；無苄位氫者不反應。",
          optionAnalysis: {
            A: "錯誤原因：乙苯氧化時會斷去末端碳（成 CO₂），產物仍為苯甲酸而非苯乙酸；第三丁基苯無 α-H 不反應。",
            B: "正確原因：甲苯與乙苯皆具苄位氫故均氧化成苯甲酸；第三丁基苯無苄位氫故不氧化。",
            C: "錯誤原因：純苯不使 KMnO₄ 褪色，但具苄位氫的烷基苯側鏈會被氧化使紫色褪去。",
            D: "錯誤原因：苯環受芳香共振保護極耐氧化，被氧化的是側鏈而非苯環本身。"
          }
        }
      },
      {
        id: "g3-2-u1-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科高階",
        questionType: "curated",
        stem: "酒石酸的結構簡式為 HOOC-CH(OH)-CH(OH)-COOH，分子內含有 2 個掌性碳原子（C2 與 C3）。關於酒石酸的立體異構物數量與光學活性，下列敘述何者正確？",
        options: [
          { label: "A", text: "具有 2 個掌性碳，因此必然共有 2² = 4 種互不相同的光學活性立體異構物" },
          { label: "B", text: "酒石酸分子結構完全對稱，故不具任何掌性異構物與光學活性" },
          { label: "C", text: "共有 3 種立體異構物：一對具光學活性的對映異構物（(2R,3R) 與 (2S,3S)），以及 1 種因具內部對稱面而無光學活性的『內消旋體』" },
          { label: "D", text: "內消旋酒石酸係由等莫耳左旋與右旋酒石酸物理混合而成，可藉結晶法拆分為兩種對映體" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：酒石酸的 C2 與 C3 各自連接的四個基團完全相同（-H, -OH, -COOH, -CH(OH)COOH），使分子可能出現內部鏡面對稱。",
            "步驟 2：當 (2R,3S) 與 (2S,3R) 兩種構型透過旋轉比對時，發現兩者完全重疊為同一種分子，且分子中央具內部對稱面，旋光效應在分子內部互相抵銷，稱為『內消旋體（meso compound）』（無光學活性、非掌性分子）。",
            "步驟 3：因此酒石酸總共只有 3 種立體異構物：一對對映體（右旋、左旋）與 1 種內消旋體。"
          ],
          conceptBasis: "含 n 個掌性中心之最大立體異構物數為 2ⁿ；若兩掌性中心取代基相同而形成內部對稱面，會產生內消旋體使異構物數少於 2ⁿ。",
          optionAnalysis: {
            A: "錯誤原因：直接套用 2ⁿ = 4 而未扣除互為同一分子的內消旋結構，實際僅 3 種。",
            B: "錯誤原因：(2R,3R) 與 (2S,3S) 酒石酸不具對稱面，互為無法重疊之鏡像且具光學活性。",
            C: "正確原因：含一對光學活性對映體及 1 種具對稱面的內消旋酒石酸，共 3 種立體異構物。",
            D: "錯誤原因：等莫耳左旋與右旋的物理混合物稱為『外消旋混合物（racemic mixture）』；內消旋體是單一純物質，無法拆分。"
          }
        }
      },
      {
        id: "g3-2-u1-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科進階",
        questionType: "curated",
        stem: "關於炔類（以乙炔 HC≡CH 與 2-丁炔 CH₃-C≡C-CH₃ 為例）的加成與水合反應，下列敘述何者正確？",
        options: [
          { label: "A", text: "乙炔在 HgSO₄ / 稀 H₂SO₄ 催化下與水加成，最終穩定主產物為乙烯醇（CH₂=CH-OH）" },
          { label: "B", text: "2-丁炔與過量 H₂ 在一般鉑（Pt）催化劑下完全氫化，會精準停留在順-2-丁烯" },
          { label: "C", text: "乙炔與 2-丁炔皆可與銀氨溶液 [Ag(NH₃)₂]⁺ 反應生成白色炔銀沉澱" },
          { label: "D", text: "乙炔催化水合先生成不穩定的乙烯醇，旋即重排（互變異構）為乙醛；2-丁炔以毒化鈀催化劑（Lindlar 催化劑）部分氫化可得順-2-丁烯" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：乙炔水合（Hg²⁺/H⁺ 催化）先加成生成烯醇中間體（CH₂=CH-OH），因酮式（羰基）遠比烯醇式穩定，迅速發生酮-烯醇互變異構轉化為乙醛（CH₃CHO）。",
            "步驟 2：一般 Pt/Pd/Ni 催化氫化活性太強，會將 2-丁炔直接完全還原為正丁烷；若使用減活（毒化）的 Lindlar 催化劑（Pd/CaCO₃ + 醋酸鉛），則可精準停在同側（順式）加成，主產順-2-丁烯。",
            "步驟 3：僅『末端炔（含 ≡C-H 弱酸性氫）』如乙炔可與銀氨溶液生成白色乙炔銀沉澱；2-丁炔為內部炔，無 ≡C-H 故不反應。"
          ],
          conceptBasis: "乙炔水合經烯醇互變異構得乙醛；Lindlar 催化劑使內部炔順式部分氫化為順式烯；僅末端炔具弱酸性。",
          optionAnalysis: {
            A: "錯誤原因：乙烯醇極不穩定，會立刻互變異構重排為乙醛（CH₃CHO）。",
            B: "錯誤原因：活性 Pt 催化劑與過量 H₂ 會將 2-丁炔一路還原到底成為飽和的正丁烷。",
            C: "錯誤原因：2-丁炔三鍵碳上沒有氫原子（非末端炔），無法與銀氨溶液產生沉澱。",
            D: "正確原因：乙炔水合得乙醛，2-丁炔經 Lindlar 催化部分氫化得順-2-丁烯，兩者敘述皆精準無誤。"
          }
        }
      },
      {
        id: "g3-2-u1-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科進階",
        questionType: "curated",
        stem: "[超綱延伸] 比較鹵烷與親核試劑（如 OH⁻）進行單分子親核取代（SN1）與雙分子親核取代（SN2）反應機構，下列敘述何者正確？",
        options: [
          { label: "A", text: "SN2 機構係親核試劑由離去基背面一步協同進攻，反應速率為 r = k[RX][Nu⁻]，立體障礙越小越快（1° > 2° >> 3°）且引發掌性中心構型反轉" },
          { label: "B", text: "SN1 機構為一步協同反應，其速率同時取決於鹵烷與親核試劑濃度（r = k[RX][Nu⁻]）" },
          { label: "C", text: "三級鹵烷（如 (CH₃)₃CBr）因碳陽離子極不穩定，故主要走 SN2 機構且反應極慢" },
          { label: "D", text: "具單一掌性中心之光學純鹵烷進行 SN1 反應時，會 100% 保持原本單一立體構型而完全不發生外消旋化" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：SN2（雙分子親核取代）：一步完成，親核試劑自離去基 180° 背面進攻，過渡態同時牽涉受質與親核試劑，故速率式 r = k[RX][Nu⁻]；因對立體障礙敏感，速率 甲基 > 1° > 2° >> 3°，且掌性中心發生瓦爾登構型反轉（如雨傘翻轉）。",
            "步驟 2：SN1（單分子親核取代）：兩步反應，速率決定步驟為 C-X 鍵先異裂形成平面 sp² 碳陽離子，故速率僅與受質有關（r = k[RX]）；碳陽離子穩定度 3° > 2° >> 1°，親核試劑自平面兩側進攻使產物趨向外消旋化。"
          ],
          conceptBasis: "[超綱延伸] SN1（3° 優先、平面碳陽離子、一級動力學、外消旋化）vs SN2（1° 優先、背面進攻、二級動力學、構型反轉）。",
          optionAnalysis: {
            A: "正確原因：SN2 為一步背面進攻、二級動力學（r = k[RX][Nu⁻]）、受質速率 1° > 2° >> 3° 並造成構型反轉。",
            B: "錯誤原因：SN1 為兩步反應，速率決定步驟僅涉及鹵烷解離（r = k[RX]），與親核試劑濃度無關。",
            C: "錯誤原因：三級碳陽離子受三個烷基推電子穩定化最強，因此三級鹵烷走 SN1 機構且速率非常快。",
            D: "錯誤原因：SN1 經由平面 sp² 碳陽離子中間體，親核試劑可由上下兩面進攻而產生近等量的對映體（外消旋化）。"
          }
        }
      }
    ],
    "g3-2-u2": [
      {
        id: "g3-2-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科基礎",
        questionType: "curated",
        stem: "澱粉、肝醣與纖維素皆為由葡萄糖（C₆H₁₂O₆）脫水縮合而成的多醣，分子式均可簡寫為 (C₆H₁₀O₅)ₙ，但三者在生物功能與物理性質上差異極大。下列敘述何者正確？",
        options: [
          { label: "A", text: "澱粉由 α-葡萄糖以 α-1,4 鍵結捲曲成螺旋結構，能與碘液（I₃⁻）包合顯藍紫色；纖維素由 β-葡萄糖以 β-1,4 鍵結成直鏈並藉密集分子間氫鍵形成強韌纖維" },
          { label: "B", text: "澱粉與纖維素聚合度 n 相同，故互為同分異構物" },
          { label: "C", text: "纖維素遇碘液同樣會呈現深藍紫色，因此可用碘液檢驗紙張中的纖維素" },
          { label: "D", text: "肝醣為植物細胞壁的主要結構多醣，支鏈極少且完全不溶於水" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：直鏈澱粉由 α-葡萄糖以 α-1,4 糖苷鍵串聯，自然捲曲為螺旋管狀，三碘離子（I₃⁻）嵌入螺旋空腔產生特徵藍紫色；支鏈澱粉與動物肝醣另含 α-1,6 分支（肝醣分支最密集）。",
            "步驟 2：纖維素由 β-葡萄糖以 β-1,4 鍵連結，相鄰葡萄糖單元翻轉 180° 成平直長鏈，鏈與鏈間排列緊密形成大量氫鍵，賦予植物細胞壁高強度且不與碘液呈色。",
            "步驟 3：澱粉與纖維素聚合度 n 皆為混合物範圍值且不相等，故不互為同分異構物。"
          ],
          conceptBasis: "多醣結構差異源於 α vs β 糖苷鍵幾何構形：澱粉/肝醣（α 鍵，螺旋／分支儲能）vs 纖維素（β 鍵，平直氫鍵支撐）。",
          optionAnalysis: {
            A: "正確原因：精準對比澱粉的 α-1,4 螺旋碘呈色特性與纖維素的 β-1,4 直鏈強氫鍵結構。",
            B: "錯誤原因：高聚物的聚合度 n 不固定，澱粉與纖維素分子式並非嚴格相同，不屬於同分異構物。",
            C: "錯誤原因：纖維素為平直鏈結構無螺旋空腔，遇碘液不會呈藍紫色（紙張遇碘變藍是因添加了澱粉上漿劑）。",
            D: "錯誤原因：肝醣是動物儲存能量的高分支多醣（俗稱動物澱粉），植物細胞壁主要成分為纖維素。"
          }
        }
      },
      {
        id: "g3-2-u2-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "實驗基礎",
        questionType: "curated",
        stem: "實驗室常使用「雙縮脲試劑（NaOH + 稀 CuSO₄）」與「寧海準試劑（Ninhydrin）」鑑別蛋白質與胺基酸。關於此二檢驗試劑之反應現象與專一對象，下列敘述何者正確？",
        options: [
          { label: "A", text: "雙縮脲試劑與單一游離甘胺酸反應可立即產生深紫色沉澱" },
          { label: "B", text: "雙縮脲試劑在鹼性下與含兩個以上胜肽鍵之多肽／蛋白質錯合呈紫紅色；寧海準試劑可與 α-胺基酸反應呈現藍紫色（常應用於刑案指紋顯影）" },
          { label: "C", text: "雙縮脲試劑專用於檢驗葡萄糖與果糖等還原糖，反應後產生磚紅色 Cu₂O 沉澱" },
          { label: "D", text: "蛋白質經強酸徹底水解為游離胺基酸後，與雙縮脲試劑反應的紫色會變得更深" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：雙縮脲反應（Biuret test）：鹼性條件下，Cu²⁺ 與至少含有『兩個胜肽鍵（三肽以上或蛋白質）』的醯胺氮配位錯合，由藍色轉為紫紅色；單一胺基酸與二肽呈陰性。",
            "步驟 2：寧海準反應（Ninhydrin test）：與游離 α-胺基酸（含 α-NH₂）共熱生成藍紫色產物（脯胺酸呈黃色），因汗液含微量胺基酸，常用於紙張潛伏指紋顯影。",
            "步驟 3：檢驗還原糖產磚紅色 Cu₂O 沉澱者為斐林（本氏）試劑，非雙縮脲試劑。"
          ],
          conceptBasis: "雙縮脲試劑偵測胜肽鍵（三肽／蛋白質呈紫紅）；寧海準試劑偵測游離胺基酸（呈藍紫）。",
          optionAnalysis: {
            A: "錯誤原因：游離甘胺酸不含胜肽鍵，與雙縮脲試劑呈陰性（維持淺藍）。",
            B: "正確原因：雙縮脲測多肽／蛋白質之胜肽鍵呈紫紅，寧海準測游離 α-胺基酸呈藍紫。",
            C: "錯誤原因：檢驗還原糖產生磚紅色 Cu₂O 沉澱的是本氏液／斐林試劑，而非雙縮脲試劑。",
            D: "錯誤原因：蛋白質徹底水解後胜肽鍵全數斷裂，反會使雙縮脲反應轉為陰性不再呈紫色。"
          }
        }
      },
      {
        id: "g3-2-u2-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養",
        questionType: "curated",
        stem: "天然橡膠的主要成分為聚順-1,4-異戊二烯，未處理的生膠天熱易黏軟、天冷易脆裂；1839 年固特異（Goodyear）發明「硫化（Vulcanization）」技術，將生膠與少量硫粉共熱後成功製成具優異彈性與耐磨性的輪胎橡膠。關於橡膠硫化的化學原理，下列敘述何者正確？",
        options: [
          { label: "A", text: "硫原子將天然橡膠主鏈上的所有碳碳單鍵打斷，降低分子量使其更柔軟" },
          { label: "B", text: "天然橡膠是由異戊二烯單體透過縮合聚合並脫去水分子而形成" },
          { label: "C", text: "硫原子與橡膠長鏈中殘留的碳碳雙鍵反應形成二硫交聯橋（-S-S-），將線狀長鏈適度交聯成網狀結構以防止分子鏈滑移" },
          { label: "D", text: "硫化過程加入的硫含量越多越好，加入過量硫可讓橡膠變得更有伸展彈性" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：異戊二烯（2-甲基-1,3-丁二烯）經 1,4-加成聚合形成聚順-1,4-異戊二烯，每個重複單元中仍保留一個 C=C 雙鍵。",
            "步驟 2：硫化時，少量硫粉（約 1%～3%）在高分子鏈間的雙鍵／烯丙位形成共價硫橋（-S- 或 -S-S-），適度交聯使外力拉長時鏈段可展開、外力移除時憑交聯點拉回原位（高彈性、不黏軟）。",
            "步驟 3：若交聯硫含量過高（如 > 30%），分子鏈徹底鎖死，反而變成堅硬無彈性的硬橡膠（ebonite）。"
          ],
          conceptBasis: "橡膠硫化藉硫橋適度交聯線狀彈性體長鏈，防止塑性滑移而大幅提升彈性、耐熱性與機械強度。",
          optionAnalysis: {
            A: "錯誤原因：硫化是在長鏈之間建立共價交聯橋提升分子量與穩定性，而非打斷主鏈。",
            B: "錯誤原因：異戊二烯為共軛二烯單體，透過加成聚合（無小分子脫去）形成天然橡膠。",
            C: "正確原因：硫橋將原本易滑移的線狀橡膠鏈適度交聯成三維彈性網狀結構。",
            D: "錯誤原因：過度硫化交聯密度太高會完全喪失彈性，轉變為脆硬的硬質橡膠。"
          }
        }
      },
      {
        id: "g3-2-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科跨科",
        questionType: "curated",
        stem: "已知某中性 α-胺基酸——丙胺酸（CH₃-CH(NH₂)-COOH）的等電點 pI = 6.0（此時以淨電荷為零之兩性離子為主）。若將丙胺酸分別置於 pH = 2.0 的強酸緩衝液與 pH = 10.0 的強鹼緩衝液中進行直流電泳實驗，關於其主要存在型態與電泳移動方向，下列何者正確？",
        options: [
          { label: "A", text: "在 pH = 2.0 時帶負電，向陽極（正極）移動；在 pH = 10.0 時帶正電，向陰極（負極）移動" },
          { label: "B", text: "因丙胺酸為中性胺基酸，不論溶液 pH 為 2.0 或 10.0，皆保持電中性而停留在原點不動" },
          { label: "C", text: "在 pH = 2.0 與 pH = 10.0 下皆帶正電，均向陰極（負極）移動" },
          { label: "D", text: "在 pH = 2.0（< pI）時主要為陽離子 ⁺H₃N-CH(CH₃)-COOH，向陰極（負極）移動；在 pH = 10.0（> pI）時主要為陰離子 H₂N-CH(CH₃)-COO⁻，向陽極（正極）移動" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：胺基酸在不同 pH 下會依質子得失改變帶電性：pH = pI 時以淨電荷 0 的兩性離子 ⁺H₃N-CHR-COO⁻ 為主，在電場中幾乎不移動。",
            "步驟 2：當 pH < pI（如 pH = 2.0，高 [H⁺]）時，-COO⁻ 結合質子成 -COOH，分子轉為淨帶 +1 電荷之陽離子（⁺H₃N-CH(CH₃)-COOH），受電場吸引移向負極（陰極）。",
            "步驟 3：當 pH > pI（如 pH = 10.0，高 [OH⁻]）時，-NH₃⁺ 失去質子成 -NH₂，分子轉為淨帶 -1 電荷之陰離子（H₂N-CH(CH₃)-COO⁻），移向正極（陽極）。"
          ],
          conceptBasis: "胺基酸等電點規律：pH < pI 帶正電移向陰極（負極）；pH = pI 電中性不動；pH > pI 帶負電移向陽極（正極）。",
          optionAnalysis: {
            A: "錯誤原因：酸鹼帶電性完全顛倒，酸性中吸收質子帶正電，鹼性中失去質子帶負電。",
            B: "錯誤原因：僅在 pH = pI（6.0）附近才呈電中性停於原點，遠離 pI 時會明顯帶電遷移。",
            C: "錯誤原因：強鹼（pH = 10.0）下 -NH₃⁺ 會被 OH⁻ 去質子化，整體轉為帶負電陰離子。",
            D: "正確原因：pH = 2.0 < pI 帶正電向陰極移動；pH = 10.0 > pI 帶負電向陽極移動。"
          }
        }
      },
      {
        id: "g3-2-u2-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "curated",
        stem: "配位化學中，乙二胺（H₂N-CH₂-CH₂-NH₂，簡稱 en）與乙二胺四乙酸根（EDTA⁴⁻）屬於多牙配位基，能與金屬離子形成具環狀結構的穩定「螯合物」。下列關於 [Co(en)₃]³⁺ 與 [Ca(EDTA)]²⁻ 錯離子的敘述，何者正確？",
        options: [
          { label: "A", text: "en 為雙牙配位基，[Co(en)₃]³⁺ 中心 Co³⁺ 的配位數為 6；EDTA⁴⁻ 為六牙配位基，能與 Ca²⁺ 形成 1 : 1 極穩定螯合物用於測定水質硬度" },
          { label: "B", text: "[Co(en)₃]³⁺ 中只有 3 個 en 分子，故中心 Co³⁺ 的配位數為 3，呈平面三角形" },
          { label: "C", text: "EDTA⁴⁻ 與金屬離子配位時，僅透過四個氧原子鍵結，屬於四牙配位基" },
          { label: "D", text: "相同配位數下，單牙配位基 [Co(NH₃)₆]³⁺ 的熱力學穩定度（Kf）通常遠高於螯合物 [Co(en)₃]³⁺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：乙二胺（en）兩端各有 1 個具孤對電子的氮原子，每個 en 同時提供 2 個配位點（雙牙），故 [Co(en)₃]³⁺ 之配位數 = 3 × 2 = 6（八面體，且具光學對映異構）。",
            "步驟 2：EDTA⁴⁻ 擁有 2 個氮原子與 4 個羧酸根氧原子共 6 個配位原子（六牙配位基），可將單一 Ca²⁺ 或 Mg²⁺ 緊密包覆成 1 : 1 穩定螯合物，廣泛用於錯合滴定測水硬度及重金屬中毒解毒。",
            "步驟 3：螯合效應（Chelate effect）：以 3 個 en 置換 6 個 NH₃ 使溶液中總微粒數淨增（熵增 ΔS > 0），故螯合物 [Co(en)₃]³⁺ 熱力學穩定度遠高於單牙錯離子 [Co(NH₃)₆]³⁺。"
          ],
          conceptBasis: "配位數等於中心金屬與配位原子形成的總配位鍵數（非配位基個數）；多牙配位基具顯著熵增螯合效應。",
          optionAnalysis: {
            A: "正確原因：en 為雙牙（3×2 = 配位數 6），EDTA⁴⁻ 為六牙（2N + 4O）與 Ca²⁺ 形成 1 : 1 穩定螯合物。",
            B: "錯誤原因：混淆『配位基個數（3）』與『配位數（6）』，每個雙牙 en 佔據兩個配位位置。",
            C: "錯誤原因：EDTA⁴⁻ 除 4 個羧酸氧外，骨架內還有 2 個具孤對電子的氮原子參與配位，合計為六牙。",
            D: "錯誤原因：螯合效應使多牙螯合物的穩定常數 Kf 往往比單牙類似物高出數個數量級。"
          }
        }
      },
      {
        id: "g3-2-u2-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "工業化學",
        questionType: "curated",
        stem: "現代無機基礎化學工業三大支柱分別為哈柏法製氨（NH₃）、奧士華法製硝酸（HNO₃）與接觸法製硫酸（H₂SO₄）。下列關於此三大工業製程核心反應與催化條件的敘述，何者正確？",
        options: [
          { label: "A", text: "哈柏法以濃硫酸吸收生成的氨氣以提高產率，並以五氧化二釩（V₂O₅）作為催化劑" },
          { label: "B", text: "接觸法以 V₂O₅ 催化 SO₂ 氧化成 SO₃，隨後以 98% 濃硫酸吸收 SO₃ 生成發煙硫酸再稀釋，避免直接用水吸收產生難凝結的酸霧" },
          { label: "C", text: "奧士華法係直接將空氣中 N₂ 與 O₂ 混合並於室溫通水製得濃硝酸" },
          { label: "D", text: "三項製程的核心氣相反應皆為吸熱反應，故操作溫度越高，平衡轉化率越高" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：接觸法製硫酸：2 SO₂ + O₂ ⇌ 2 SO₃（ΔH < 0，催化劑 V₂O₅，約 450°C）；SO₃ 若直接溶於水會劇烈放熱形成細微硫酸酸霧難以收集，工業改用 98% 濃硫酸吸收成發煙硫酸（H₂S₂O₇）再加水稀釋。",
            "步驟 2：哈柏法製氨（N₂ + 3 H₂ ⇌ 2 NH₃，ΔH < 0）使用『鐵粉（含 K₂O/Al₂O₃ 助催化劑）』，高壓中溫並以冷卻液化分離 NH₃。",
            "步驟 3：奧士華法製硝酸係以『氨氣 NH₃』在鉑銠合金（Pt-Rh）催化下氧化為 NO，再氧化為 NO₂ 後溶於水製得硝酸。"
          ],
          conceptBasis: "三大無機工業：哈柏法（Fe 催化、N₂+H₂）、奧士華法（Pt-Rh 催化、NH₃ 氧化）、接觸法（V₂O₅ 催化、濃硫酸吸 SO₃）。",
          optionAnalysis: {
            A: "錯誤原因：哈柏法使用鐵粉催化劑，且是以冷卻液化分離氨氣（濃硫酸會與氨反應成硫酸銨消耗產物）。",
            B: "正確原因：接觸法以 V₂O₅ 催化 SO₂ → SO₃，並以 98% 濃硫酸吸收避免產生酸霧。",
            C: "錯誤原因：奧士華法原料為氨氣而非 N₂（N≡N 鍵能極高室溫不反應），且需高溫 Pt-Rh 催化。",
            D: "錯誤原因：哈柏法合成氨與接觸法 SO₂ 氧化皆為『放熱反應』，溫度過高反而使平衡轉化率下降，故需取折衷溫度搭配催化劑。"
          }
        }
      },
      {
        id: "g3-2-u2-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科高頻",
        questionType: "curated",
        stem: "比較氯的四種含氧酸：次氯酸（HClO）、亞氯酸（HClO₂）、氯酸（HClO₃）與過氯酸（HClO₄）的分子結構、水溶液酸性強度與氧化力趨勢，下列敘述何者正確？",
        options: [
          { label: "A", text: "中心氯原子氧化數由 +1 遞增至 +7，因非羥基氧原子數增加拉電子效應增強，故酸性由 HClO 遞增至 HClO₄，且氧化力亦隨之遞增（HClO₄ 氧化力最強）" },
          { label: "B", text: "酸性強弱順序為 HClO > HClO₂ > HClO₃ > HClO₄，因為氧原子越少越易釋出質子" },
          { label: "C", text: "水溶液酸性強弱順序為 HClO₄ > HClO₃ > HClO₂ > HClO；但因分子結構對稱穩定性上升，稀水溶液中氧化力趨勢反為 HClO > HClO₂ > HClO₃ > HClO₄" },
          { label: "D", text: "四種含氧酸中氯的混成軌域均不相同，且 HClO₄ 屬於弱酸" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：四種酸寫作 ClOₙ(OH)（n = 0, 1, 2, 3 為非羥基端氧數），中心 Cl 氧化數依序為 +1、+3、+5、+7。",
            "步驟 2：酸性趨勢：端氧原子電負度大，拉電子使 O-H 鍵極性大增且共軛鹼負電荷共振更分散，故酸性 HClO₄（極強酸）> HClO₃（強酸）> HClO₂（中弱酸）> HClO（極弱酸）。",
            "步驟 3：穩定性與稀溶液氧化力：端氧越多、Cl-O 鍵共振與對稱性越強（ClO₄⁻ 呈高度對稱四面體），越不易斷鍵釋出氧，故熱穩定性 HClO₄ 最高，稀水溶液中動力學氧化漂白力反以 HClO 最強（次氯酸為主要殺菌漂白成分）。"
          ],
          conceptBasis: "同元素含氧酸（XOₙ(OH)）：非羥基氧 n 越多則酸性與熱穩定性越強，但稀溶液實際氧化力常呈反向（HClO > HClO₄）。",
          optionAnalysis: {
            A: "錯誤原因：酸性趨勢正確，但稀水溶液中高對稱的 ClO₄⁻ 極穩定、動力學反應遲鈍，實際氧化漂白力遠弱於 HClO。",
            B: "錯誤原因：酸性順序完全顛倒，氧原子越多（拉電子越強）酸性應越強。",
            C: "正確原因：酸性隨非羥基氧增加遞增（HClO₄ 最強），而稀溶液氧化力因穩定度差異反而以 HClO 最強。",
            D: "錯誤原因：四者中心 Cl 周圍皆為 4 對電子域（均為 sp³ 混成），且 HClO₄ 為已知最強無機含氧酸之一。"
          }
        }
      },
      {
        id: "g3-2-u2-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "實驗推論",
        questionType: "curated",
        stem: "對四支分別裝有 0.1 M FeCl₂(aq)、FeCl₃(aq)、CuSO₄(aq) 與 ZnCl₂(aq) 的試管進行加鹼實驗，關於沉澱顏色與過量試劑反應現象之敘述，下列何者「完全正確」？",
        options: [
          { label: "A", text: "FeCl₂(aq) 滴加 NaOH(aq) 立即產生穩定紅棕色沉澱，且再加過量 NaOH 會溶解成無色溶液" },
          { label: "B", text: "CuSO₄(aq) 滴加過量 NaOH(aq) 會先產生藍色沉澱，隨即再溶解成深藍色澄清溶液" },
          { label: "C", text: "ZnCl₂(aq) 滴加適量 NaOH(aq) 產生白色 Zn(OH)₂ 沉澱，但加入過量 NaOH 或過量氨水皆無法溶解" },
          { label: "D", text: "FeCl₂(aq) 加 NaOH 先得白色 Fe(OH)₂ 沉澱，於空氣中迅速經灰綠氧化為紅棕 Fe(OH)₃；Zn(OH)₂ 屬兩性氫氧化物可溶於過量 NaOH 成 [Zn(OH)₄]²⁻；Cu(OH)₂ 可溶於過量氨水成深藍 [Cu(NH₃)₄]²⁺" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：Fe²⁺ + 2 OH⁻ → Fe(OH)₂↓（白），在空氣中極易被 O₂ 氧化：4 Fe(OH)₂ + O₂ + 2 H₂O → 4 Fe(OH)₃↓（經灰綠色迅速轉紅棕色），且 Fe(OH)₃ 不具兩性、不溶於過量 NaOH。",
            "步驟 2：Zn²⁺ 與少量 NaOH 生成白色 Zn(OH)₂↓，再加過量 NaOH 形成無色可溶錯離子 [Zn(OH)₄]²⁻（亦可溶於過量氨水形成 [Zn(NH₃)₄]²⁺）。",
            "步驟 3：Cu²⁺ 與 NaOH 生成藍色 Cu(OH)₂↓（不溶於一般過量稀 NaOH），但遇過量氨水會錯合溶解為深藍色澄清 [Cu(NH₃)₄]²⁺ 溶液。"
          ],
          conceptBasis: "熟辨 Fe²⁺/Fe³⁺ 氧化變色、兩性氫氧化物（Zn(OH)₂、Al(OH)₃、Cr(OH)₃）溶於強鹼，及 Cu²⁺/Zn²⁺/Ag⁺ 與氨水之錯合再溶。",
          optionAnalysis: {
            A: "錯誤原因：FeCl₂ 先產白色 Fe(OH)₂ 後才氧化轉紅棕，且 Fe(OH)₃ 不溶於過量 NaOH。",
            B: "錯誤原因：使 Cu(OH)₂ 溶解成深藍色澄清液的試劑是『過量氨水』，而非過量稀 NaOH。",
            C: "錯誤原因：Zn(OH)₂ 為經典兩性氫氧化物，既可溶於過量 NaOH（[Zn(OH)₄]²⁻），亦可溶於過量氨水（[Zn(NH₃)₄]²⁺）。",
            D: "正確原因：Fe(OH)₂ 空氣氧化變色、Zn(OH)₂ 兩性溶鹼與 Cu(OH)₂ 氨水錯合深藍三項現象皆 100% 精準。"
          }
        }
      },
      {
        id: "g3-2-u2-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "curated",
        stem: "鉑錯合物 [Pt(NH₃)₂Cl₂] 為配位數 4 之「平面四方形」幾何構造，存在順式（順鉑，cisplatin）與反式（反鉑，transplatin）兩種異構物。臨床發現順鉑為極有效之抗癌化療藥物，反鉑卻無顯著抗癌活性。下列關於此錯合物之化學敘述何者正確？",
        options: [
          { label: "A", text: "中心 Pt 氧化數為 +2；順鉑兩個 Cl⁻ 位於鄰位（90°），水解脫去後可與 DNA 同一股相鄰兩個鳥嘌呤（G）螯合交聯以抑制癌細胞複製，且順鉑具分子極性而反鉑為非極性" },
          { label: "B", text: "中心 Pt 氧化數為 +4，且 [Pt(NH₃)₂Cl₂] 呈正四面體結構故才具有順反異構" },
          { label: "C", text: "反鉑因兩個 Cl⁻ 相距 180°，偶極矩大於順鉑，故更容易穿過細胞膜" },
          { label: "D", text: "所有配位數為 4 的過渡金屬錯合物（如 [Zn(NH₃)₂Cl₂]）皆呈平面四方形並具有順反異構物" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：求 Pt 氧化數：NH₃（0）×2 + Cl⁻（-1）×2 + x = 0 ⇒ x = +2（Pt²⁺ 為 5d⁸，典型平面四方形 dsp² 混成）。",
            "步驟 2：平面四方形 MA₂B₂ 具順反異構：順鉑兩 Cl⁻ 夾角 90°（鍵偶極無法抵銷，為極性分子），兩 Cl⁻ 離去後幾何距離恰好能與 DNA 單股相鄰兩 G 鹼基（N7 位置）形成股內螯合交聯使 DNA 彎折、觸發癌細胞凋亡；反鉑兩 Cl⁻ 夾角 180°（對稱抵銷，為非極性分子），距離過遠無法形成該關鍵交聯。",
            "步驟 3：正四面體 MA₂B₂（如 d¹⁰ 的 [Zn(NH₃)₂Cl₂]）四個頂點兩兩等距（109.5°），完全『沒有』順反異構物。"
          ],
          conceptBasis: "d⁸ 金屬（如 Pt²⁺）配位數 4 呈平面四方形（MA₂B₂ 具順反異構）；正四面體（如 Zn²⁺）無順反異構。",
          optionAnalysis: {
            A: "正確原因：Pt²⁺ 氧化數 +2，順鉑 90° 鄰位結構具極性並能與 DNA 相鄰鳥嘌呤形成致命交聯。",
            B: "錯誤原因：Pt 氧化數應為 +2（非 +4），且正四面體 MA₂B₂ 不存在順反異構物。",
            C: "錯誤原因：反鉑對稱分布使鍵偶極完全互相抵銷（淨偶極矩 = 0），非極性反鉑反而不具該抗癌機制。",
            D: "錯誤原因：Zn²⁺（3d¹⁰）配位數 4 採正四面體構型，無順反幾何異構。"
          }
        }
      },
      {
        id: "g3-2-u2-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科進階",
        questionType: "curated",
        stem: "[超綱延伸] 依晶體場理論，Fe²⁺（Fe 原子序 26，3d⁶）在八面體錯離子中，若遇弱場配位基（H₂O，分裂能 Δ₀ 小於成對能 P）形成高自旋組態；若遇強場配位基（CN⁻，Δ₀ > P）則形成低自旋組態。試比較 [Fe(H₂O)₆]²⁺ 與 [Fe(CN)₆]⁴⁻ 的 d 電子排布與磁性，下列何者正確？",
        options: [
          { label: "A", text: "兩者中心皆為 Fe²⁺（3d⁶），因此皆含 4 個未成對電子，均呈強順磁性" },
          { label: "B", text: "[Fe(H₂O)₆]²⁺ 為高自旋 t₂g⁴ eg²，具 4 個未成對電子呈順磁性；[Fe(CN)₆]⁴⁻ 為低自旋 t₂g⁶ eg⁰，具 0 個未成對電子呈反磁性" },
          { label: "C", text: "[Fe(H₂O)₆]²⁺ 為低自旋 t₂g⁶ eg⁰ 呈反磁性；[Fe(CN)₆]⁴⁻ 為高自旋 t₂g⁴ eg² 呈順磁性" },
          { label: "D", text: "[Fe(CN)₆]⁴⁻ 中 Fe 的氧化數為 +4，價電子組態為 3d⁴" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：確認兩錯離子中心氧化數：[Fe(H₂O)₆]²⁺ 中 H₂O 為中性，故為 Fe²⁺；[Fe(CN)₆]⁴⁻ 中 6 個 CN⁻ 帶 -6，整體 -4，故 x - 6 = -4 ⇒ x = +2，亦為 Fe²⁺。",
            "步驟 2：Fe（Z = 26）為 [Ar]3d⁶4s²，失兩個 4s 電子得 Fe²⁺ = 3d⁶。",
            "步驟 3：弱場 H₂O（Δ₀ < P）：依洪德定則優先分占五軌域，排布為 t₂g⁴ eg²，留下 4 個未成對電子（順磁性）。",
            "步驟 4：強場 CN⁻（Δ₀ > P）：6 個 d 電子全數優先填滿能量較低的 3 個 t₂g 軌域，排布為 t₂g⁶ eg⁰，0 個未成對電子（反磁性）。"
          ],
          conceptBasis: "[超綱延伸] 八面體 d⁴～d⁷ 錯離子存在高／低自旋之分：弱場（Δ₀ < P）取高自旋，強場（Δ₀ > P）取低自旋。",
          optionAnalysis: {
            A: "錯誤原因：忽略強場配位基 CN⁻ 造成的大分裂能 Δ₀，迫使電子於 t₂g 全部成對。",
            B: "正確原因：[Fe(H₂O)₆]²⁺ 高自旋 t₂g⁴ eg²（4 未成對，順磁）；[Fe(CN)₆]⁴⁻ 低自旋 t₂g⁶ eg⁰（0 未成對，反磁）。",
            C: "錯誤原因：將強場 CN⁻ 與弱場 H₂O 的高低自旋特性完全顛倒。",
            D: "錯誤原因：[Fe(CN)₆]⁴⁻ 中 x + 6(-1) = -4 ⇒ x = +2，為 Fe²⁺ 而非 Fe⁴⁺。"
          }
        }
      }
    ],
    "g3-2-u3": [
      {
        id: "g3-2-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "綠色化學素養",
        questionType: "curated",
        stem: "綠色化學強調以安全無毒溶劑取代揮發性有機溶劑（如二氯甲烷）。現代食品工業廣泛採用「超臨界二氧化碳（scCO₂，臨界溫度 31.1°C、臨界壓力 72.9 atm）」進行咖啡豆脫咖啡因與精密乾洗。關於超臨界 CO₂ 的物性與綠色優勢，下列敘述何者正確？",
        options: [
          { label: "A", text: "超臨界 CO₂ 需在 500°C 以上才能形成，容易破壞咖啡豆中的熱敏香氣成分" },
          { label: "B", text: "超臨界 CO₂ 具強極性，因此能選擇性溶解離子化合物而完全不溶解非極性油脂" },
          { label: "C", text: "超臨界 CO₂ 兼具接近液體的高溶解密度與接近氣體的低黏度高擴散性；萃取完成後僅需降壓即可氣化逸散回收，產物無有毒溶劑殘留" },
          { label: "D", text: "使用超臨界 CO₂ 進行工業萃取會大幅新增大氣中的溫室氣體總量" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：CO₂ 臨界溫度僅 31.1°C（接近室溫），操作條件溫和，特別適合萃取熱敏性天然物（如咖啡因、精油）。",
            "步驟 2：超臨界流體無氣液相界線，兼具液體般溶解力與氣體般高擴散滲透力；且 CO₂ 為非極性分子，對非極性／弱極性有機物溶解性佳。",
            "步驟 3：萃取後只需釋放壓力，CO₂ 立即變回氣體揮發並可密閉壓縮循環再利用，不留溶劑殘留亦不新增淨碳排。"
          ],
          conceptBasis: "超臨界 CO₂ 臨界點溫和（31.1°C, 72.9 atm），兼具高擴散與高溶解力，且無毒、不燃、降壓即分離可密閉循環。",
          optionAnalysis: {
            A: "錯誤原因：CO₂ 臨界溫度僅 31.1°C（遠低於 500°C），可在接近室溫條件溫和萃取。",
            B: "錯誤原因：CO₂ 為直線對稱非極性分子，主要溶解非極性與低極性有機溶質。",
            C: "正確原因：精準描述超臨界流體兼具氣液雙重優勢及降壓零殘留、密閉循環之綠色特點。",
            D: "錯誤原因：工業超臨界 CO₂ 係回收既有製程副產氣體並密閉循環使用，不會額外製造新碳排。"
          }
        }
      },
      {
        id: "g3-2-u3-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "永續材料",
        questionType: "curated",
        stem: "聚乳酸（PLA）是目前最常見的生物可分解環保塑膠之一，可由玉米澱粉發酵產生乳酸（CH₃-CH(OH)-COOH）再聚合製得。關於聚乳酸（PLA）的化學結構與永續特性，下列敘述何者正確？",
        options: [
          { label: "A", text: "乳酸分子僅含碳碳雙鍵，因此係透過自由基加成聚合形成聚乳酸" },
          { label: "B", text: "聚乳酸屬於三維網狀熱固性塑膠，因此無法加熱塑形製成飲料杯或 3D 列印線材" },
          { label: "C", text: "聚乳酸丟棄於任何海水中皆能在 24 小時內瞬間完全消失" },
          { label: "D", text: "乳酸同時含有羥基（-OH）與羧基（-COOH），可進行縮合聚合形成主鏈含酯鍵的生物可分解聚酯，在特定工業堆肥條件下可經微生物分解為 CO₂ 與 H₂O" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：乳酸（2-羥基丙酸）單體內同時帶有 -OH 與 -COOH 兩種官能基，彼此脫水酯化（或經丙交酯開環聚合）形成主鏈含酯鍵（-COO-）的線狀熱塑性聚酯。",
            "步驟 2：因源於植物澱粉（生質原料）且主鏈酯鍵易受水解與特定微生物酵素分解，在工業堆肥（溫濕度約 55～60°C）下可回歸 CO₂ 與 H₂O 達成碳循環。",
            "步驟 3：注意常見迷思：PLA 在一般常溫土壤或冷海水中分解仍相當緩慢，仍須妥善分類回收或送工業堆肥處理，不可隨意丟棄。"
          ],
          conceptBasis: "PLA 為生質來源之線狀熱塑性縮合聚酯，主鏈酯鍵可於堆肥環境受水解與微生物降解。",
          optionAnalysis: {
            A: "錯誤原因：乳酸分子不含 C=C 雙鍵，其聚合是靠 -OH 與 -COOH 形成酯鍵（縮合聚酯），非烯類加成聚合。",
            B: "錯誤原因：PLA 為線狀熱塑性聚合物，廣泛用於 3D 列印（FDM）熱熔擠出與冷飲杯熱塑成型。",
            C: "錯誤原因：PLA 在低溫海水中降解速度極慢（需數年），須於溫熱堆肥環境才具快速分解效能。",
            D: "正確原因：乳酸具雙官能基（-OH、-COOH）形成線狀聚酯，可在適當堆肥環境生物分解回歸自然循環。"
          }
        }
      },
      {
        id: "g3-2-u3-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "能源化學",
        questionType: "curated",
        stem: "關於矽晶太陽能電池（p-n 接面光電元件）與染料敏化太陽能電池（DSSC）將太陽能轉為電能的原理比較，下列敘述何者正確？",
        options: [
          { label: "A", text: "矽晶太陽能電池吸收能量大於矽能隙（Eg ≈ 1.1 eV）的光子激發電子-電洞對，並藉 p-n 接面內建電場將電子與電洞分離產生光電流" },
          { label: "B", text: "矽晶太陽能電池必須先將太陽光轉化為高溫蒸汽推動渦輪機，再產生電力" },
          { label: "C", text: "所有波長的紅外線（光子能量遠小於矽能隙）都能高效率激發矽晶太陽能電池產生電流" },
          { label: "D", text: "染料敏化太陽能電池（DSSC）運作時會劇烈消耗 TiO₂ 半導體，屬於一次性不可逆電池" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：矽晶太陽能電池由 n 型矽與 p 型矽接合構成 p-n 接面，接面空乏區存在內建電場。當入射光子能量 hν ≥ Eg（矽約 1.1 eV，對應波長 ≤ 1100 nm）時，激發產生自由電子與電洞。",
            "步驟 2：內建電場將電子驅向 n 型側、電洞驅向 p 型側，接通外電路即可直接輸出直流電（光生伏打效應，不需熱機）。",
            "步驟 3：DSSC 以光敏染料吸收可見光注入電子至奈米 TiO₂ 導帶，並藉 I⁻/I₃⁻ 電解質氧化還原循環再生染料，屬於可持續運作之光電裝置。"
          ],
          conceptBasis: "太陽能電池須入射光子能量 hν ≥ Eg 才能激發載子，並藉 p-n 接面內建電場分離載子直接發電。",
          optionAnalysis: {
            A: "正確原因：光子能量 ≥ 矽能隙（1.1 eV）激發電子-電洞對，由 p-n 接面內建電場分離驅動電流。",
            B: "錯誤原因：光生伏打（PV）直接將光能轉為電能，不需蒸汽渦輪機（那是聚光太陽熱能發電 CSP）。",
            C: "錯誤原因：長波長紅外線光子能量小於矽能隙 1.1 eV，無法激發電子躍遷至導帶，僅會穿透或轉為廢熱。",
            D: "錯誤原因：DSSC 中 TiO₂ 僅為電子傳輸載體不被消耗，染料亦由氧化還原對循環再生。"
          }
        }
      },
      {
        id: "g3-2-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "光電材料",
        questionType: "curated",
        stem: "常見扭轉向列型液晶顯示器（TN-LCD）係將棒狀液晶分子封裝於兩片透光軸互相垂直（90° 正交）的偏光板與透明導電玻璃（ITO）之間。關於此液晶螢幕在不通電（亮態）與外加電場（暗態）下的運作機制，下列何者正確？",
        options: [
          { label: "A", text: "液晶分子本身受電場激發會主動發出紅、綠、藍三原色自發光" },
          { label: "B", text: "未通電時，液晶分子呈 90° 螺旋排列將入射偏振光偏振方向旋轉 90° 而順利通過第二片偏光板（亮）；通電時液晶沿電場垂直站立，無法旋轉偏振光而被第二片偏光板阻擋（暗）" },
          { label: "C", text: "液晶在任何高溫（例如 200°C）下皆能維持穩定的液晶相，因此不會受環境溫度影響" },
          { label: "D", text: "液晶分子之所以能導引光線，是因為其為完全無序且具高度等向性的普通液體" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：液晶（Liquid Crystal）為介於晶體與液體之間的中間相，兼具液體流動性與晶體的光學各向異性（雙折射），但僅存在於特定的溫度區間（過低成固體、過高成等向性清亮液體）。",
            "步驟 2：LCD 本身不發光，需仰賴背光模組。未加電場時，配向膜導引棒狀液晶逐漸扭轉 90°，使穿過第一片偏光板的偏振光同步旋轉 90°，恰好穿過正交的第二片偏光板呈現亮態。",
            "步驟 3：施加外加電場後，液晶分子順電場方向直立排列失去旋光導引作用，光線被正交的第二片偏光板完全吸收阻擋，呈現暗態（搭配彩色濾光片即顯全彩）。"
          ],
          conceptBasis: "LCD 屬被動光閥開關，藉電場切換液晶排列控制偏振光是否旋轉 90° 以決定透光與遮光。",
          optionAnalysis: {
            A: "錯誤原因：液晶本身不發光，須配合背光源與彩色濾光片（主動自發光者為 OLED / MicroLED）。",
            B: "正確原因：未通電 90° 螺旋導引旋光透出（亮），通電分子直立不旋光被正交偏光板擋下（暗）。",
            C: "錯誤原因：液晶相僅存在於特定溫度範圍（熔點至清亮點之間），高溫會破壞分子配向失去液晶性。",
            D: "錯誤原因：液晶的關鍵在於局部長程取向有序所帶來的光學『各向異性』，而非完全無序等向。"
          }
        }
      },
      {
        id: "g3-2-u3-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "新能源素養",
        questionType: "curated",
        stem: "電動車動力電池主流正極材料包括「磷酸鐵鋰（LFP，LiFePO₄）」與「鎳鈷錳三元正極（NMC，LiNiₓMnᵧCo_zO₂）」。從化學鍵結構、熱安全性與資源永續角度比較兩者，下列敘述何者正確？",
        options: [
          { label: "A", text: "LFP 含有大量昂貴且具礦產倫理爭議的鈷元素，因此成本遠高於 NMC" },
          { label: "B", text: "LFP 電池使用濃硫酸水溶液作為電解質，因此比 NMC 更不易燃燒" },
          { label: "C", text: "LFP 晶體中強共價 P-O 鍵使高溫下不易釋出氧氣，故熱穩定性與循環壽命優於 NMC，且完全無鈷較具資源永續性；但單位質量能量密度通常略低於高鎳 NMC" },
          { label: "D", text: "NMC 電池放電時是依靠電子在電解液中直接游向正極完成內電路導通" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：結構與熱安全性：LiFePO₄ 屬橄欖石型結構，PO₄³⁻ 四面體中 P-O 共價鍵極強，即使過充或高溫也不易分解釋氧（避免劇烈熱失控燃燒），安全性與循環壽命高於層狀氧化物 NMC。",
            "步驟 2：永續與性能權衡：LFP 使用地殼豐富的鐵與磷，完全不含稀缺昂貴的鈷（Co），成本低且較永續；唯工作電壓（~3.2 V）與理論能量密度略低於 NMC（~3.7 V）。",
            "步驟 3：兩者均屬鋰離子電池，皆須使用無水有機電解液，且電解液僅傳導 Li⁺ 離子（不傳導自由電子）。"
          ],
          conceptBasis: "LFP（強 P-O 鍵高安全、無鈷永續、長壽命）vs NMC（高電壓、高能量密度）的結構與永續權衡。",
          optionAnalysis: {
            A: "錯誤原因：LiFePO₄ 僅含 Li、Fe、P、O，完全不含鈷元素，成本與資源永續優勢顯著。",
            B: "錯誤原因：所有商用鋰離子電池（含 LFP 與 NMC）均嚴禁使用水溶液電解質，皆採無水有機電解液。",
            C: "正確原因：準確比較 LFP 的強 P-O 鍵熱穩定性、無鈷永續優勢及略低於 NMC 的能量密度權衡。",
            D: "錯誤原因：電池內部電解液只負責離子（Li⁺）遷移，電子只經由外電路導線流動。"
          }
        }
      },
      {
        id: "g3-2-u3-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "淨零計算素養",
        questionType: "curated",
        stem: "碳捕捉與再利用（CCU）技術中，可將捕獲的 CO₂ 與再生能源電解水製得的「綠氫」在觸媒上催化加氫合成綠色甲醇：CO₂(g) + 3 H₂(g) → CH₃OH(l) + H₂O(l)（莫耳質量：CO₂ = 44、H₂ = 2、CH₃OH = 32、H₂O = 18 g/mol）。若將甲醇視為唯一目標產物，關於此反應的化學計量與理論原子經濟，下列何者正確？",
        options: [
          { label: "A", text: "此反應理論原子經濟為 100%，因無任何副產物生成" },
          { label: "B", text: "每生產 32 公噸綠色甲醇，僅需消耗 2 公噸綠氫與 44 公噸 CO₂" },
          { label: "C", text: "理論原子經濟約為 72.7%，因計算分母時不須計入輕質的 H₂ 質量" },
          { label: "D", text: "每消耗 44 kg CO₂ 需搭配 6 kg 綠氫並生成 32 kg 甲醇與 18 kg 水，理論原子經濟為 (32 / 50) × 100% = 64.0%" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：檢查平衡式：1 mol CO₂（44 g）+ 3 mol H₂（6 g）→ 1 mol CH₃OH（32 g）+ 1 mol H₂O（18 g）。",
            "步驟 2：核對質量守恆：反應物總莫耳質量 = 44 + 6 = 50 g/mol；產物總質量 = 32 + 18 = 50 g/mol。",
            "步驟 3：計算目標產物甲醇的理論原子經濟 = (32 / 50) × 100% = 64.0%（副產物為 18 g/mol 無毒的水，符合綠色化學安全副產物原則）。"
          ],
          conceptBasis: "CCU 二氧化碳加氫製甲醇須按完整反應物莫耳質量總和計算原子經濟：M(CH₃OH) / [M(CO₂) + 3 M(H₂)]。",
          optionAnalysis: {
            A: "錯誤原因：反應同時生成副產物 H₂O（佔 36% 質量），故理論原子經濟並非 100%。",
            B: "錯誤原因：反應式需 3 mol H₂，故生成 32 公噸甲醇須消耗 6 公噸（而非 2 公噸）綠氫。",
            C: "錯誤原因：32 / 44 = 72.7% 漏計了分母中 3 mol H₂（6 g）的反應物質量。",
            D: "正確原因：計量比 CO₂ : 3 H₂ : CH₃OH : H₂O = 44 : 6 : 32 : 18，原子經濟 = 32 / 50 = 64.0%。"
          }
        }
      },
      {
        id: "g3-2-u3-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "先進材料",
        questionType: "curated",
        stem: "石墨烯（Graphene）、單壁奈米碳管（SWCNT）與富勒烯（C₆₀，巴克球）皆為碳元素的奈米同素異形體。下列關於三者化學鍵結、維度分類與物理性質的比較，何者正確？",
        options: [
          { label: "A", text: "石墨烯為二維單原子層 sp² 蜂巢網狀共價結構，具極高載子遷移率與導熱性；C₆₀ 為零維足球狀共價分子，常溫下以分子晶體存在且可溶於甲苯等非極性有機溶劑" },
          { label: "B", text: "石墨烯中的碳原子採 sp³ 混成形成立體正四面體網狀，故與鑽石一樣完全絕緣不導電" },
          { label: "C", text: "富勒烯 C₆₀ 的熔點高於鑽石，因為它是由無限延伸的三維網狀共價鍵所構成" },
          { label: "D", text: "石墨烯、奈米碳管與 C₆₀ 三者具有完全相同的分子式，互為同分異構物" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：石墨烯（2D）由 sp² 混成碳構成單層六圓環平面，每個碳保留 1 個未混成 p 軌域形成大範圍離域 π 電子雲，具備超高導電度、導熱性與機械強度。",
            "步驟 2：奈米碳管（1D）可視為石墨烯捲曲成的無縫圓筒，依捲曲角度展現金屬導電性或半導體性。",
            "步驟 3：富勒烯 C₆₀（0D）為由 12 個五圓環與 20 個六圓環組成的封閉足球狀『獨立分子』，分子間僅靠凡得瓦力吸引（分子晶體），故熔點遠低於鑽石且可溶於甲苯、CS₂ 等非極性溶劑。"
          ],
          conceptBasis: "奈米碳材維度與晶體型態：石墨烯（2D sp² 共價網）、奈米碳管（1D sp²）、C₆₀（0D 分子晶體）；三者屬同素異形體非異構物。",
          optionAnalysis: {
            A: "正確原因：準確描述石墨烯的 2D sp² 高導電特性與 C₆₀ 的 0D 分子晶體溶解性質。",
            B: "錯誤原因：石墨烯為 sp² 平面結構且具離域 π 電子，導電性極佳（鑽石才是 sp³ 絕緣體）。",
            C: "錯誤原因：C₆₀ 為獨立分子構成的分子晶體，分子間僅有微弱凡得瓦力，熔點／昇華點遠低於共價網狀的鑽石。",
            D: "錯誤原因：三者為同一元素構成的不同單質，稱為『同素異形體』，而非同分異構物（分子式亦不同）。"
          }
        }
      },
      {
        id: "g3-2-u3-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "環境化學高階",
        questionType: "curated",
        stem: "現代汽油車排氣管配備「三元催化轉換器」，以蜂巢狀陶瓷載體負載微量貴金屬鉑（Pt）、鈀（Pd）、銠（Rh）奈米顆粒，能將廢氣中的 CO、未完全燃燒烴類（CₓHᵧ）與氮氧化物（NOₓ）同步轉化為無害氣體。下列關於其催化化學與維護機制之敘述，何者正確？",
        options: [
          { label: "A", text: "觸媒可改變反應熱 ΔH，使原本吸熱的廢氣反應轉為放熱並直接吸收 CO₂" },
          { label: "B", text: "貴金屬觸媒降低活化能，同時催化 NOₓ 還原為 N₂ 及 CO、CₓHᵧ 氧化為 CO₂ 與 H₂O；且必須使用『無鉛汽油』以防鉛化合物覆蓋活性中心導致觸媒毒化失效" },
          { label: "C", text: "冷車剛發動時排氣管溫度低，三元觸媒的廢氣淨化效率反而是最高峰" },
          { label: "D", text: "三元催化轉換器可將汽車排放的 CO₂ 徹底分解為碳粉與氧氣，達成零碳排放" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：三元觸媒核心反應包括：2 NO + 2 CO —(Pt/Pd/Rh)→ N₂ + 2 CO₂，以及剩餘 CO、CₓHᵧ 與 O₂ 氧化成 CO₂ 與 H₂O（同時降低 NOₓ、CO 與 HC 三類有毒汙染物，故稱三元）。",
            "步驟 2：觸媒僅提供低活化能路徑加快反應速率，不改變反應熱 ΔH，亦不消除溫室氣體 CO₂。",
            "步驟 3：四乙基鉛（含鉛汽油抗爆劑）燃燒生成的鉛氧化物會不可逆吸附沉積於 Pt/Pd/Rh 奈米表面，堵塞活性位點造成『觸媒毒化』；另觸媒需加熱達起燃溫度（約 250～300°C）才具高轉換率。"
          ],
          conceptBasis: "三元觸媒同時催化 NOₓ 還原與 CO/HC 氧化，採用高比表面積蜂巢奈米貴金屬，並須禁用含鉛汽油防毒化。",
          optionAnalysis: {
            A: "錯誤原因：催化劑絕不改變反應的熱力學 ΔH，且三元觸媒產出而非吸收 CO₂。",
            B: "正確原因：清楚說明三元觸媒同時進行氧化還原淨化及禁用含鉛汽油防觸媒毒化的關鍵原因。",
            C: "錯誤原因：冷車低溫未達觸媒起燃溫度（~300°C）時轉換效率極低，絕大多數廢氣超標發生於冷啟動初期。",
            D: "錯誤原因：CO₂ 為最終氧化產物，三元觸媒無法將 CO₂ 分解為碳粉與氧氣。"
          }
        }
      },
      {
        id: "g3-2-u3-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科高階計算",
        questionType: "curated",
        stem: "綠色化學進一步以「E-因子（環境因子）= 總廢棄物質量 / 目標產物實際質量」與「過程質量強度（PMI）= 投入總物料質量 / 目標產物實際質量 = E-因子 + 1」評估真實工廠製程。某藥廠生產 20 kg 目標原料藥，總計投入反應物、試劑與未回收溶劑共 420 kg，最後產生 400 kg 廢棄物（含廢溶劑與副產物）。則此製程之 E-因子與 PMI 分別為何？",
        options: [
          { label: "A", text: "E-因子 = 0.05、PMI = 1.05，屬於極低廢棄物的高綠色製程" },
          { label: "B", text: "E-因子 = 21.0、PMI = 20.0" },
          { label: "C", text: "E-因子 = 20.0、PMI = 21.0；若能透過蒸餾將 300 kg 溶劑閉環回收再利用，可使 E-因子大幅降至 5.0" },
          { label: "D", text: "因未知反應化學方程式，故無法計算 E-因子與 PMI" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：由定義計算原始 E-因子 = 總廢棄物質量 / 目標產物質量 = 400 kg / 20 kg = 20.0（每生產 1 kg 產品伴隨 20 kg 廢棄物）。",
            "步驟 2：計算 PMI = 總投入物料質量 / 目標產物質量 = 420 kg / 20 kg = 21.0（符合 PMI = E-因子 + 1）。",
            "步驟 3：若成功回收 300 kg 溶劑循環使用，淨廢棄物降至 400 - 300 = 100 kg，新 E-因子 = 100 / 20 = 5.0，顯示溶劑回收是製藥業減廢的最關鍵槓桿。"
          ],
          conceptBasis: "E-因子 = 廢棄物 / 產物，PMI = 總投入 / 產物 = E-因子 + 1，可直接以工廠實測質量核算真實環境負擔。",
          optionAnalysis: {
            A: "錯誤原因：將分子與分母倒置（算出 20 / 400 = 0.05），誤判重汙染製程為極綠色。",
            B: "錯誤原因：將 E-因子（20.0）與 PMI（21.0）兩者數值互換；依質量守恆 PMI 必恆等於 E-因子 + 1。",
            C: "正確原因：E-因子 = 400/20 = 20.0、PMI = 420/20 = 21.0，回收 300 kg 溶劑後新廢棄物 100 kg，E-因子降至 5.0。",
            D: "錯誤原因：原子經濟才需依賴平衡反應式；E-因子與 PMI 係依實際投入與廢棄質量直接計算。"
          }
        }
      },
      {
        id: "g3-2-u3-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科進階",
        questionType: "curated",
        stem: "[超綱延伸] 為突破傳統液態鋰離子電池的易燃風險與能量密度瓶頸，次世代「全固態鋰電池（All-Solid-State Lithium Battery）」改用高剛性硫化物或氧化物固態電解質取代易燃有機碳酸酯液體。關於固態電解質須具備之核心電化學特性與目前主要技術挑戰，下列何者最正確？",
        options: [
          { label: "A", text: "固態電解質必須同時具備極高的『電子電導率』與極高的『Li⁺ 離子電導率』，才能加速充放電" },
          { label: "B", text: "固態電解質完全消除了固-固電極介面接觸電阻，因此在室溫下天然擁有遠優於液態電池的介面貼合度" },
          { label: "C", text: "全固態電池必須改用純水潤濕硫化物固態電解質以提升離子傳導速率" },
          { label: "D", text: "理想固態電解質須具高 Li⁺ 離子電導率、極低電子電導率（防自放電短路），並藉高機械模數抑制鋰金屬枝晶穿透；目前主要瓶頸為充放電體積膨脹導致的『固-固介面接觸阻抗』與硫化物遇水易生 H₂S" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：電解質的核心職責是『只傳導離子（Li⁺）、嚴格絕緣電子』；若電子電導率過高，電池內部會直接發生電子短路自放電。",
            "步驟 2：全固態電池不可燃且高剛性電解質有助阻擋鋰金屬負極枝晶刺穿，可安全搭配高容量鋰金屬負極提升能量密度。",
            "步驟 3：當前兩大工程難題：①液態電解液可完美浸潤多孔電極，但固態電極與固態電解質在充放電循環體積脹縮時易產生空隙剝離，造成高『固-固介面阻抗』；②硫化物固態電解質（如 Li₁₀GeP₂S₁₂）對空氣濕氣極敏感，遇水會水解產生劇毒 H₂S 氣體。"
          ],
          conceptBasis: "[超綱延伸] 固態電解質需『高離子導通、低電子導通、抑枝晶』，但面臨固-固介面接觸阻抗與濕氣穩定性挑戰。",
          optionAnalysis: {
            A: "錯誤原因：任何電池電解質皆必須是電子絕緣體（極低電子電導率），高電子電導率會導致內部短路自放電。",
            B: "錯誤原因：恰恰相反，『固-固介面點接觸與體積脹縮脫層』造成的高介面阻抗正是全固態電池最大瓶頸。",
            C: "錯誤原因：硫化物固態電解質遇水會立刻水解破壞並釋放有毒 H₂S，必須在極乾燥環境組裝。",
            D: "正確原因：精準點出固態電解質之離子／電子電導要求、抑枝晶優勢及固-固介面阻抗與水解挑戰。"
          }
        }
      }
    ]
  };

  var generators = [
    // ==================== g3-1-u1 (3 generators) ====================
    {
      templateId: "g3-1-u1-gen1",
      unitId: "g3-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "單質子弱酸解離 pH 與解離度 α 計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var acids = [
          { name: "醋酸", formula: "CH₃COOH", ka: 1.8e-5 },
          { name: "丙酸", formula: "C₂H₅COOH", ka: 1.3e-5 },
          { name: "苯甲酸", formula: "C₆H₅COOH", ka: 6.3e-5 },
          { name: "甲酸", formula: "HCOOH", ka: 1.8e-4 },
          { name: "次氯酸", formula: "HClO", ka: 3.0e-8 },
          { name: "氫氰酸", formula: "HCN", ka: 6.2e-10 },
          { name: "次溴酸", formula: "HBrO", ka: 2.5e-9 },
          { name: "亞硝酸", formula: "HNO₂", ka: 4.5e-4 }
        ];
        var concPool = [0.10, 0.20, 0.25, 0.40, 0.50, 0.16, 0.32, 0.30];
        var acid = acids[v % acids.length];
        var c0 = concPool[(v + s * 3) % concPool.length];
        if (c0 / acid.ka < 400) {
          c0 = 0.40 + (s % 4) * 0.10;
        }
        var hConc = Math.sqrt(acid.ka * c0);
        var phCorrect = -Math.log(hConc) / Math.LN10;
        var alphaPct = (hConc / c0) * 100;

        var phNoSqrt = -Math.log(acid.ka * c0) / Math.LN10;
        var phStrong = -Math.log(c0) / Math.LN10;
        var phNoC0 = -Math.log(Math.sqrt(acid.ka)) / Math.LN10;

        var packed = packOptions(
          [
            {
              text: "pH ≈ " + fmtNum(phCorrect, 2) + "，解離度 α ≈ " + fmtSci(alphaPct, 2) + "%",
              reason:
                "正確原因：檢查 C₀/Ka ≥ 400 可用弱酸近似式，[H⁺] ≈ √(Ka·C₀) = " +
                fmtSci(hConc, 2) +
                " M，得 pH ≈ " +
                fmtNum(phCorrect, 2) +
                "，解離度 α = [H⁺]/C₀ ≈ " +
                fmtSci(alphaPct, 2) +
                "%。",
              isCorrect: true
            },
            {
              text: "pH ≈ " + fmtNum(phNoSqrt, 2) + "，解離度 α ≈ " + fmtSci((acid.ka * 100), 2) + "%",
              reason:
                "錯誤原因：誤直接計算 [H⁺] = Ka × C₀ = " +
                fmtSci(acid.ka * c0, 2) +
                " M 而忘記開平方根，導致 pH 高估為正確值的近兩倍。"
            },
            {
              text: "pH ≈ " + fmtNum(phStrong, 2) + "，解離度 α = 100%",
              reason:
                "錯誤原因：誤將弱酸" +
                acid.name +
                "視為強酸 100% 完全解離，直接以 pH = -log(" +
                fmtNum(c0, 2) +
                ") = " +
                fmtNum(phStrong, 2) +
                " 計算。"
            },
            {
              text: "pH ≈ " + fmtNum(phNoC0, 2) + "，解離度 α ≈ " + fmtSci((Math.sqrt(acid.ka) / c0) * 100, 2) + "%",
              reason:
                "錯誤原因：代入近似式時漏乘初始濃度 C₀ = " +
                fmtNum(c0, 2) +
                " M，直接以 √Ka 作為 [H⁺] 導致 pH 偏低。"
            }
          ],
          v + 0 + s
        );

        return {
          id: makeId("g3-1-u1-gen1", v, s),
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u1-gen1",
          stem:
            "25°C 時，已知單質子弱酸「" +
            acid.name +
            "（" +
            acid.formula +
            "）」的酸解離常數 Ka = " +
            fmtSci(acid.ka, 1) +
            "。今配製濃度為 " +
            fmtNum(c0, 2) +
            " M 的此弱酸水溶液，達解離平衡後其 pH 值與解離度 α（%）最接近下列何者？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：檢驗弱酸近似條件 C₀ / Ka = " +
                fmtNum(c0, 2) +
                " / (" +
                fmtSci(acid.ka, 1) +
                ") ≈ " +
                fmtNum(c0 / acid.ka, 0) +
                " ≥ 400，適用 [H⁺] ≈ √(Ka · C₀)。",
              "步驟 2：計算 [H⁺] ≈ √(" +
                fmtSci(acid.ka, 1) +
                " × " +
                fmtNum(c0, 2) +
                ") = " +
                fmtSci(hConc, 2) +
                " M。",
              "步驟 3：取負對數得 pH = -log(" +
                fmtSci(hConc, 2) +
                ") ≈ " +
                fmtNum(phCorrect, 2) +
                "；解離度 α = ([H⁺] / C₀) × 100% ≈ " +
                fmtSci(alphaPct, 2) +
                "%。"
            ],
            conceptBasis: "單質子弱酸當 C₀/Ka ≥ 400（α < 5%）時，[H⁺] ≈ √(Ka · C₀)、pH = -log[H⁺]、α = √(Ka / C₀)。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-1-u1-gen2",
      unitId: "g3-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "緩衝溶液 Henderson-Hasselbalch pH 計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var pairs = [
          { ha: "CH₃COOH", a: "CH₃COO⁻", name: "醋酸／醋酸鈉", pka: 4.74 },
          { ha: "HCOOH", a: "HCOO⁻", name: "甲酸／甲酸鈉", pka: 3.75 },
          { ha: "H₂PO₄⁻", a: "HPO₄²⁻", name: "磷酸二氫鈉／磷酸氫二鈉", pka: 7.21 },
          { ha: "NH₄⁺", a: "NH₃", name: "氯化銨／氨水", pka: 9.25 },
          { ha: "HClO", a: "ClO⁻", name: "次氯酸／次氯酸鈉", pka: 7.53 },
          { ha: "HF", a: "F⁻", name: "氫氟酸／氟化鈉", pka: 3.17 },
          { ha: "HNO₂", a: "NO₂⁻", name: "亞硝酸／亞硝酸鈉", pka: 3.35 },
          { ha: "C₆H₅COOH", a: "C₆H₅COO⁻", name: "苯甲酸／苯甲酸鈉", pka: 4.20 }
        ];
        var baseMolPool = [0.20, 0.25, 0.30, 0.40, 0.50, 0.24, 0.36, 0.45];
        var ratioPool = [0.20, 0.25, 0.30, 0.40, 0.50];
        var pair = pairs[v % pairs.length];
        var nInit = baseMolPool[(v + s * 2) % baseMolPool.length];
        var addFrac = ratioPool[(v + s) % ratioPool.length];
        var nAdd = Number((nInit * addFrac).toFixed(3));
        var addBase = (v + s) % 2 === 0;

        var nHA = addBase ? nInit - nAdd : nInit + nAdd;
        var nA = addBase ? nInit + nAdd : nInit - nAdd;
        var delta = Math.log(nA / nHA) / Math.LN10;
        var phCorrect = pair.pka + delta;
        var phFlip = pair.pka - delta;
        var phNoChange = pair.pka;
        var deltaOneSide = addBase
          ? Math.log((nInit + nAdd) / nInit) / Math.LN10
          : Math.log((nInit - nAdd) / nInit) / Math.LN10;
        var phOneSide = pair.pka + deltaOneSide;

        var reagentText = addBase ? "固體 NaOH（強鹼）" : "氣態 HCl（強酸）";
        var rxnDirText = addBase
          ? "加入強鹼與共軛酸中和，使 n(" + pair.ha + ") 減少 " + fmtNum(nAdd, 3) + " mol、n(" + pair.a + ") 增加 " + fmtNum(nAdd, 3) + " mol"
          : "加入強酸與共軛鹼中和，使 n(" + pair.a + ") 減少 " + fmtNum(nAdd, 3) + " mol、n(" + pair.ha + ") 增加 " + fmtNum(nAdd, 3) + " mol";

        var packed = packOptions(
          [
            {
              text: "pH ≈ " + fmtNum(phCorrect, 2),
              reason:
                "正確原因：反應後 n(" +
                pair.a +
                ") = " +
                fmtNum(nA, 3) +
                " mol、n(" +
                pair.ha +
                ") = " +
                fmtNum(nHA, 3) +
                " mol，代入 pH = " +
                fmtNum(pair.pka, 2) +
                " + log(" +
                fmtNum(nA, 3) +
                "/" +
                fmtNum(nHA, 3) +
                ") ≈ " +
                fmtNum(phCorrect, 2) +
                "。",
              isCorrect: true
            },
            {
              text: "pH ≈ " + fmtNum(phFlip, 2),
              reason:
                "錯誤原因：將 Henderson-Hasselbalch 方程式中 [共軛鹼]/[共軛酸] 比值上下倒置，導致 pH 變化方向與加入" +
                (addBase ? "強鹼（應微升）" : "強酸（應微降）") +
                "完全相反。"
            },
            {
              text: "pH ≈ " + fmtNum(phNoChange, 2),
              reason:
                "錯誤原因：直接套用加入前的等莫耳緩衝 pH = pKa = " +
                fmtNum(pair.pka, 2) +
                "，忽略中和反應造成共軛對比例已發生改變。"
            },
            {
              text: "pH ≈ " + fmtNum(phOneSide, 2),
              reason:
                "錯誤原因：計算中和後莫耳數時只加減了 " +
                pair.a +
                " 一側，忘記同步改變共軛酸 " +
                pair.ha +
                " 的莫耳數，使對數項低估。"
            }
          ],
          v + 1 + s
        );

        return {
          id: makeId("g3-1-u1-gen2", v, s),
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u1-gen2",
          stem:
            "25°C 下配製 1.0 L 的" +
            pair.name +
            "（" +
            pair.ha +
            " / " +
            pair.a +
            "，pKa = " +
            fmtNum(pair.pka, 2) +
            "）緩衝溶液，初始含 " +
            pair.ha +
            " 與 " +
            pair.a +
            " 各 " +
            fmtNum(nInit, 2) +
            " mol。今向其中加入 " +
            fmtNum(nAdd, 3) +
            " mol " +
            reagentText +
            "（忽略體積變化），完全反應後溶液的 pH 值最接近下列何者？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：" + rxnDirText + "。",
              "步驟 2：求中和後莫耳數：n(" +
                pair.ha +
                ") = " +
                fmtNum(nHA, 3) +
                " mol；n(" +
                pair.a +
                ") = " +
                fmtNum(nA, 3) +
                " mol。",
              "步驟 3：代入 Henderson-Hasselbalch 方程式：pH = pKa + log(n(" +
                pair.a +
                ") / n(" +
                pair.ha +
                ")) = " +
                fmtNum(pair.pka, 2) +
                " + (" +
                fmtNum(delta, 2) +
                ") ≈ " +
                fmtNum(phCorrect, 2) +
                "。"
            ],
            conceptBasis: "緩衝液加少量強酸或強鹼時，須先計算化學計量中和後兩共軛物種的莫耳數，再代入 pH = pKa + log(n(A⁻)/n(HA))。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-1-u1-gen3",
      unitId: "g3-1-u1",
      difficulty: "advanced",
      isExtended: false,
      title: "強鹼滴定弱酸當量點水解 pH 推算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var weakAcids = [
          { name: "醋酸", formula: "CH₃COOH", ka: 1.8e-5 },
          { name: "甲酸", formula: "HCOOH", ka: 1.8e-4 },
          { name: "苯甲酸", formula: "C₆H₅COOH", ka: 6.3e-5 },
          { name: "丙酸", formula: "C₂H₅COOH", ka: 1.3e-5 },
          { name: "氫氟酸", formula: "HF", ka: 6.8e-4 },
          { name: "亞硝酸", formula: "HNO₂", ka: 4.5e-4 },
          { name: "丁酸", formula: "C₃H₇COOH", ka: 1.5e-5 },
          { name: "氯乙酸", formula: "CH₂ClCOOH", ka: 1.4e-3 }
        ];
        var setups = [
          { va: 20.0, ca: 0.20, cb: 0.10 },
          { va: 25.0, ca: 0.10, cb: 0.10 },
          { va: 30.0, ca: 0.15, cb: 0.15 },
          { va: 20.0, ca: 0.30, cb: 0.15 },
          { va: 40.0, ca: 0.12, cb: 0.12 },
          { va: 25.0, ca: 0.20, cb: 0.10 },
          { va: 50.0, ca: 0.10, cb: 0.05 },
          { va: 30.0, ca: 0.20, cb: 0.10 }
        ];
        var acid = weakAcids[v % weakAcids.length];
        var st = setups[(v + s * 3) % setups.length];
        var vb = (st.ca * st.va) / st.cb;
        var vtot = st.va + vb;
        var cSalt = (st.ca * st.va) / vtot;
        var kb = 1e-14 / acid.ka;
        var ohCorrect = Math.sqrt(kb * cSalt);
        var pohCorrect = -Math.log(ohCorrect) / Math.LN10;
        var phCorrect = 14.0 - pohCorrect;

        var phNoDil = 14.0 - (-Math.log(Math.sqrt(kb * st.ca)) / Math.LN10);
        var phWrongAsPoh = pohCorrect;
        var phUseKa = -Math.log(Math.sqrt(acid.ka * cSalt)) / Math.LN10;

        var packed = packOptions(
          [
            {
              text: "pH ≈ " + fmtNum(phCorrect, 2),
              reason:
                "正確原因：當量點加入 NaOH " +
                fmtNum(vb, 1) +
                " mL，總體積 " +
                fmtNum(vtot, 1) +
                " mL，鹽濃度稀釋為 " +
                fmtNum(cSalt, 4) +
                " M；由 Kb = Kw/Ka = " +
                fmtSci(kb, 2) +
                " 算得 [OH⁻] ≈ " +
                fmtSci(ohCorrect, 2) +
                " M、pOH ≈ " +
                fmtNum(pohCorrect, 2) +
                "，故 pH ≈ " +
                fmtNum(phCorrect, 2) +
                "。",
              isCorrect: true
            },
            {
              text: "pH ≈ " + fmtNum(phNoDil, 2),
              reason:
                "錯誤原因：忘記滴定至當量點時總體積由 " +
                fmtNum(st.va, 1) +
                " mL 增為 " +
                fmtNum(vtot, 1) +
                " mL，誤以原弱酸濃度 " +
                fmtNum(st.ca, 2) +
                " M 直接代入鹽類水解公式。"
            },
            {
              text: "pH ≈ " + fmtNum(phWrongAsPoh, 2),
              reason:
                "錯誤原因：由 [OH⁻] 算出 pOH ≈ " +
                fmtNum(pohCorrect, 2) +
                " 後忘記換算為 pH = 14 - pOH；弱酸強鹼鹽水解必呈鹼性（pH > 7）。"
            },
            {
              text: "pH ≈ " + fmtNum(phUseKa, 2),
              reason:
                "錯誤原因：誤直接將弱酸的 Ka（而非共軛鹼水解常數 Kb = Kw/Ka）代入計算當量點 pH，導致算出酸性結果。"
            }
          ],
          v + 2 + s
        );

        return {
          id: makeId("g3-1-u1-gen3", v, s),
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u1-gen3",
          stem:
            "25°C 下，以 " +
            fmtNum(st.cb, 2) +
            " M NaOH(aq) 滴定 " +
            fmtNum(st.va, 1) +
            " mL、" +
            fmtNum(st.ca, 2) +
            " M 的" +
            acid.name +
            "（" +
            acid.formula +
            "，Ka = " +
            fmtSci(acid.ka, 1) +
            "）。當反應恰好到達當量點時，溶液的 pH 值最接近下列何者？（25°C 時 Kw = 1.0 × 10⁻¹⁴）",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：求當量點所需 NaOH 體積 Vb = (" +
                fmtNum(st.ca, 2) +
                " × " +
                fmtNum(st.va, 1) +
                ") / " +
                fmtNum(st.cb, 2) +
                " = " +
                fmtNum(vb, 1) +
                " mL，總體積 V總 = " +
                fmtNum(vtot, 1) +
                " mL。",
              "步驟 2：計算當量點生成的共軛弱鹼鹽濃度 C鹽 = (" +
                fmtNum(st.ca, 2) +
                " × " +
                fmtNum(st.va, 1) +
                ") / " +
                fmtNum(vtot, 1) +
                " = " +
                fmtNum(cSalt, 4) +
                " M。",
              "步驟 3：求共軛鹼水解常數 Kb = Kw / Ka = (1.0 × 10⁻¹⁴) / (" +
                fmtSci(acid.ka, 1) +
                ") = " +
                fmtSci(kb, 2) +
                "。",
              "步驟 4：[OH⁻] ≈ √(Kb · C鹽) = " +
                fmtSci(ohCorrect, 2) +
                " M ⇒ pOH ≈ " +
                fmtNum(pohCorrect, 2) +
                " ⇒ pH = 14.00 - " +
                fmtNum(pohCorrect, 2) +
                " ≈ " +
                fmtNum(phCorrect, 2) +
                "。"
            ],
            conceptBasis: "強鹼滴定弱酸當量點全轉為共軛弱鹼鹽：先依混合總體積算出稀釋後 C鹽，再以 [OH⁻] ≈ √((Kw/Ka)·C鹽) 求 pH。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ==================== g3-1-u2 (3 generators) ====================
    {
      templateId: "g3-1-u2-gen1",
      unitId: "g3-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "難溶鹽（AB₂ / A₂B / AB₃ / A₂B₃）Ksp 與莫耳溶解度 s 換算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var salts = [
          { formula: "CaF₂", m: 1, n: 2, ionM: "Ca²⁺", ionN: "F⁻", exp: -4 },
          { formula: "Ag₂CrO₄", m: 2, n: 1, ionM: "Ag⁺", ionN: "CrO₄²⁻", exp: -5 },
          { formula: "Mg(OH)₂", m: 1, n: 2, ionM: "Mg²⁺", ionN: "OH⁻", exp: -4 },
          { formula: "Ag₂CO₃", m: 2, n: 1, ionM: "Ag⁺", ionN: "CO₃²⁻", exp: -4 },
          { formula: "PbCl₂", m: 1, n: 2, ionM: "Pb²⁺", ionN: "Cl⁻", exp: -2 },
          { formula: "Fe(OH)₃", m: 1, n: 3, ionM: "Fe³⁺", ionN: "OH⁻", exp: -10 },
          { formula: "Al(OH)₃", m: 1, n: 3, ionM: "Al³⁺", ionN: "OH⁻", exp: -9 },
          { formula: "Ca₃(PO₄)₂", m: 3, n: 2, ionM: "Ca²⁺", ionN: "PO₄³⁻", exp: -7 }
        ];
        var mantPool = [1.5, 2.0, 2.5, 3.0, 4.0, 1.2, 1.8, 3.5];
        var salt = salts[v % salts.length];
        var mant = mantPool[(v + s * 3) % mantPool.length];
        var sol = mant * Math.pow(10, salt.exp);
        var p = salt.m + salt.n;
        var coeff = Math.pow(salt.m, salt.m) * Math.pow(salt.n, salt.n);
        var kspCorrect = coeff * Math.pow(sol, p);
        var kspLinearCoeff = salt.m * salt.n * Math.pow(sol, p);
        var kspNoCoeff = Math.pow(sol, p);
        var kspSquare = sol * sol;

        var exprStr = coeff + "s" + (p === 3 ? "³" : p === 4 ? "⁴" : "⁵");

        var packed = packOptions(
          [
            {
              text: fmtSci(kspCorrect, 2),
              reason:
                "正確原因：解離得 [" +
                salt.ionM +
                "] = " +
                salt.m +
                "s、[" +
                salt.ionN +
                "] = " +
                salt.n +
                "s，故 Ksp = " +
                exprStr +
                " = " +
                fmtSci(kspCorrect, 2) +
                "。",
              isCorrect: true
            },
            {
              text: fmtSci(kspLinearCoeff, 2),
              reason:
                "錯誤原因：寫出係數乘積 " +
                salt.m * salt.n +
                "s" +
                (p === 3 ? "³" : p === 4 ? "⁴" : "⁵") +
                "，忘記將括號內的計量係數一併取對應次方（應為 " +
                coeff +
                " 而非 " +
                salt.m * salt.n +
                "）。"
            },
            {
              text: fmtSci(kspNoCoeff, 2),
              reason:
                "錯誤原因：直接計算 s" +
                (p === 3 ? "³" : p === 4 ? "⁴" : "⁵") +
                "，完全漏掉各離子濃度前的倍數係數。"
            },
            {
              text: fmtSci(kspSquare, 2),
              reason:
                "錯誤原因：誤將此非 1 : 1 型難溶鹽套用 AB 型公式 Ksp = s² 計算。"
            }
          ],
          v + 3 + s
        );

        return {
          id: makeId("g3-1-u2-gen1", v, s),
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u2-gen1",
          stem:
            "某定溫下測得難溶鹽 " +
            salt.formula +
            " 在純水中的莫耳溶解度為 s = " +
            fmtSci(sol, 1) +
            " M（假設忽略水解）。則此溫度下 " +
            salt.formula +
            " 的溶解度積常數 Ksp 約為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：寫出溶解平衡式：" +
                salt.formula +
                "(s) ⇌ " +
                (salt.m > 1 ? salt.m + " " : "") +
                salt.ionM +
                "(aq) + " +
                (salt.n > 1 ? salt.n + " " : "") +
                salt.ionN +
                "(aq)。",
              "步驟 2：飽和溶液中 [" +
                salt.ionM +
                "] = " +
                salt.m +
                "s，[" +
                salt.ionN +
                "] = " +
                salt.n +
                "s，代入得 Ksp = (" +
                salt.m +
                "s)^" +
                salt.m +
                " · (" +
                salt.n +
                "s)^" +
                salt.n +
                " = " +
                exprStr +
                "。",
              "步驟 3：代入 s = " +
                fmtSci(sol, 1) +
                " M，算得 Ksp = " +
                coeff +
                " × (" +
                fmtSci(sol, 1) +
                ")^" +
                p +
                " ≈ " +
                fmtSci(kspCorrect, 2) +
                "。"
            ],
            conceptBasis: "一般型難溶鹽 AₘBₙ 之 Ksp = (ms)ᵐ(ns)ⁿ = mᵐ·nⁿ·sᵐ⁺ⁿ（AB₂/A₂B 為 4s³、AB₃ 為 27s⁴、A₃B₂ 為 108s⁵）。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-1-u2-gen2",
      unitId: "g3-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "兩溶液混合稀釋後離子積 Q vs Ksp 沉澱判斷",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var cases = [
          { salt: "AgCl", cat: "Ag⁺", an: "Cl⁻", ksp: 1.8e-10, c1: 2.0e-5, c2: 2.0e-5, v1: 50, v2: 50 },
          { salt: "BaSO₄", cat: "Ba²⁺", an: "SO₄²⁻", ksp: 1.1e-10, c1: 4.0e-5, c2: 2.0e-5, v1: 40, v2: 60 },
          { salt: "PbSO₄", cat: "Pb²⁺", an: "SO₄²⁻", ksp: 1.6e-8, c1: 4.0e-4, c2: 3.0e-4, v1: 50, v2: 50 },
          { salt: "CaSO₄", cat: "Ca²⁺", an: "SO₄²⁻", ksp: 2.4e-5, c1: 1.0e-2, c2: 8.0e-3, v1: 60, v2: 40 },
          { salt: "SrSO₄", cat: "Sr²⁺", an: "SO₄²⁻", ksp: 3.2e-7, c1: 2.0e-3, c2: 1.5e-3, v1: 25, v2: 75 },
          { salt: "AgBr", cat: "Ag⁺", an: "Br⁻", ksp: 5.0e-13, c1: 2.0e-6, c2: 2.0e-6, v1: 50, v2: 50 },
          { salt: "BaCO₃", cat: "Ba²⁺", an: "CO₃²⁻", ksp: 5.1e-9, c1: 2.0e-4, c2: 1.5e-4, v1: 30, v2: 70 },
          { salt: "AgSCN", cat: "Ag⁺", an: "SCN⁻", ksp: 1.0e-12, c1: 4.0e-6, c2: 2.0e-6, v1: 40, v2: 60 }
        ];
        var multPool = [1.0, 1.5, 2.5, 0.8, 2.0];
        var item = cases[v % cases.length];
        var mult = multPool[(v + s) % multPool.length];
        var c1 = item.c1 * mult;
        var c2 = item.c2 * (s % 2 === 0 ? 1.0 : 1.2);
        var v1 = item.v1;
        var v2 = item.v2;
        var vtot = v1 + v2;

        var c1Dil = (c1 * v1) / vtot;
        var c2Dil = (c2 * v2) / vtot;
        var qCorrect = c1Dil * c2Dil;
        var qNoDil = c1 * c2;
        var qHalfDil = c1Dil * c2;
        var willPpt = qCorrect > item.ksp;
        var noDilPpt = qNoDil > item.ksp;
        var halfDilPpt = qHalfDil > item.ksp;

        var cmpSign = willPpt ? " > Ksp，有 " + item.salt + " 沉澱生成" : " < Ksp，無 " + item.salt + " 沉澱生成";
        var wrongCmpSign = willPpt
          ? " < Ksp，無 " + item.salt + " 沉澱生成"
          : " > Ksp，有 " + item.salt + " 沉澱生成";

        var packed = packOptions(
          [
            {
              text: "Q = " + fmtSci(qCorrect, 2) + cmpSign,
              reason:
                "正確原因：混合總體積 " +
                vtot +
                " mL，稀釋後 [" +
                item.cat +
                "] = " +
                fmtSci(c1Dil, 2) +
                " M、[" +
                item.an +
                "] = " +
                fmtSci(c2Dil, 2) +
                " M，故 Q = " +
                fmtSci(qCorrect, 2) +
                (willPpt ? " > Ksp，會析出沉澱。" : " < Ksp，未達飽和不沉澱。"),
              isCorrect: true
            },
            {
              text:
                "Q = " +
                fmtSci(qNoDil, 2) +
                (noDilPpt ? " > Ksp，有 " + item.salt + " 沉澱生成" : " < Ksp，無 " + item.salt + " 沉澱生成"),
              reason:
                "錯誤原因：完全忽略混合後體積增至 " +
                vtot +
                " mL 的稀釋效應，直接將原濃度 " +
                fmtSci(c1, 2) +
                " 與 " +
                fmtSci(c2, 2) +
                " 相乘。"
            },
            {
              text:
                "Q = " +
                fmtSci(qHalfDil, 2) +
                (halfDilPpt ? " > Ksp，有 " + item.salt + " 沉澱生成" : " < Ksp，無 " + item.salt + " 沉澱生成"),
              reason:
                "錯誤原因：只將 " +
                item.cat +
                " 依總體積稀釋，卻漏掉將 " +
                item.an +
                " 濃度同步稀釋（少乘 " +
                v2 +
                "/" +
                vtot +
                "）。"
            },
            {
              text: "Q = " + fmtSci(qCorrect, 2) + wrongCmpSign,
              reason:
                "錯誤原因：離子積 Q = " +
                fmtSci(qCorrect, 2) +
                " 計算正確，但與 Ksp = " +
                fmtSci(item.ksp, 1) +
                " 比較大小或沉澱判別結論顛倒。"
            }
          ],
          v + 4 + s
        );

        return {
          id: makeId("g3-1-u2-gen2", v, s),
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u2-gen2",
          stem:
            "25°C 時，" +
            item.salt +
            " 的溶解度積 Ksp = " +
            fmtSci(item.ksp, 1) +
            "。今將 " +
            v1 +
            " mL、" +
            fmtSci(c1, 2) +
            " M 含 " +
            item.cat +
            " 溶液與 " +
            v2 +
            " mL、" +
            fmtSci(c2, 2) +
            " M 含 " +
            item.an +
            " 溶液混合均勻（假設體積具加成性），關於離子積 Q 與沉澱判斷何者正確？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：混合總體積 V總 = " + v1 + " + " + v2 + " = " + vtot + " mL。",
              "步驟 2：計算混合瞬間稀釋後濃度：[" +
                item.cat +
                "] = " +
                fmtSci(c1, 2) +
                " × (" +
                v1 +
                "/" +
                vtot +
                ") = " +
                fmtSci(c1Dil, 2) +
                " M；[" +
                item.an +
                "] = " +
                fmtSci(c2, 2) +
                " × (" +
                v2 +
                "/" +
                vtot +
                ") = " +
                fmtSci(c2Dil, 2) +
                " M。",
              "步驟 3：計算離子積 Q = [" +
                item.cat +
                "][" +
                item.an +
                "] = " +
                fmtSci(qCorrect, 2) +
                "，與 Ksp = " +
                fmtSci(item.ksp, 1) +
                " 比較得 Q" +
                cmpSign +
                "。"
            ],
            conceptBasis: "判斷混合溶液是否沉澱須先依 V總 計算稀釋後離子濃度，再比較離子積 Q 與 Ksp（Q > Ksp 沉澱，Q < Ksp 不沉澱）。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-1-u2-gen3",
      unitId: "g3-1-u2",
      difficulty: "advanced",
      isExtended: false,
      title: "同離子效應降低難溶鹽溶解度計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var items = [
          { salt: "AgCl", type: "AB", ksp: 1.8e-10, src: "NaCl", common: "Cl⁻", power: 1 },
          { salt: "BaSO₄", type: "AB", ksp: 1.1e-10, src: "Na₂SO₄", common: "SO₄²⁻", power: 1 },
          { salt: "AgBr", type: "AB", ksp: 5.0e-13, src: "KBr", common: "Br⁻", power: 1 },
          { salt: "PbSO₄", type: "AB", ksp: 1.6e-8, src: "Na₂SO₄", common: "SO₄²⁻", power: 1 },
          { salt: "CaF₂", type: "AB2", ksp: 3.2e-11, src: "NaF", common: "F⁻", power: 2 },
          { salt: "Mg(OH)₂", type: "AB2", ksp: 1.8e-11, src: "NaOH", common: "OH⁻", power: 2 },
          { salt: "Ag₂CrO₄", type: "A2B", ksp: 1.2e-12, src: "AgNO₃", common: "Ag⁺", power: 2 },
          { salt: "PbI₂", type: "AB2", ksp: 7.2e-9, src: "KI", common: "I⁻", power: 2 }
        ];
        var concPool = [0.10, 0.20, 0.050, 0.020, 0.15, 0.040, 0.50, 0.080];
        var item = items[v % items.length];
        var cCommon = concPool[(v + s * 3) % concPool.length];

        var sCorrect, d1, d2, d3, r1, r2, r3, stepFormula;
        if (item.power === 1) {
          sCorrect = item.ksp / cCommon;
          d1 = Math.sqrt(item.ksp);
          d2 = item.ksp * cCommon;
          d3 = item.ksp / (cCommon * cCommon);
          stepFormula = "Ksp = s' × [" + item.common + "] ≈ s' × " + fmtNum(cCommon, 3);
          r1 = "錯誤原因：直接計算純水中的莫耳溶解度 √Ksp = " + fmtSci(d1, 2) + " M，未納入同離子效應的抑制。";
          r2 = "錯誤原因：將 Ksp 乘以共同離子濃度 " + fmtNum(cCommon, 3) + " 而非除以它，移項方向錯誤。";
          r3 = "錯誤原因：" + item.salt + " 為 AB 型（1 : 1），共同離子濃度次方為 1 而非 2，不應除以 C²。";
        } else {
          sCorrect = item.ksp / (cCommon * cCommon);
          d1 = item.ksp / cCommon;
          d2 = item.ksp / (4 * cCommon * cCommon);
          d3 = Math.pow(item.ksp / 4, 1 / 3);
          stepFormula = "Ksp = s' × [" + item.common + "]² ≈ s' × (" + fmtNum(cCommon, 3) + ")²";
          r1 = "錯誤原因：代入 Ksp 時忘記將共同離子 [" + item.common + "] 取平方，直接除以 C 算得 " + fmtSci(d1, 2) + " M。";
          r2 = "錯誤原因：誤把純水公式 4s³ 中的係數 4 帶入同離子近似式（分母誤多乘 4）；在過量共同離子中 [" + item.common + "] ≈ C 而非 2C。";
          r3 = "錯誤原因：直接套用純水溶解度公式 ∛(Ksp/4) = " + fmtSci(d3, 2) + " M，完全忽略同離子效應。";
        }

        var packed = packOptions(
          [
            {
              text: fmtSci(sCorrect, 2) + " M",
              reason:
                "正確原因：因 " +
                item.src +
                " 提供遠大於溶解量的共同離子 [" +
                item.common +
                "] ≈ " +
                fmtNum(cCommon, 3) +
                " M，代入 " +
                stepFormula +
                " 解得 s' ≈ " +
                fmtSci(sCorrect, 2) +
                " M。",
              isCorrect: true
            },
            { text: fmtSci(d1, 2) + " M", reason: r1 },
            { text: fmtSci(d2, 2) + " M", reason: r2 },
            { text: fmtSci(d3, 2) + " M", reason: r3 }
          ],
          v + 5 + s
        );

        return {
          id: makeId("g3-1-u2-gen3", v, s),
          difficulty: "advanced",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u2-gen3",
          stem:
            "25°C 時，難溶鹽 " +
            item.salt +
            " 的溶解度積 Ksp = " +
            fmtSci(item.ksp, 1) +
            "。若將過量 " +
            item.salt +
            " 固體加入 " +
            fmtNum(cCommon, 3) +
            " M 的 " +
            item.src +
            "(aq) 水溶液中充分攪拌達飽和，則 " +
            item.salt +
            " 在此溶液中的莫耳溶解度 s' 約為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：強電解質 " +
                item.src +
                " 完全解離，提供共同離子 [" +
                item.common +
                "] = " +
                fmtNum(cCommon, 3) +
                " M，遠大於 " +
                item.salt +
                " 自身溶解貢獻（近似 [" +
                item.common +
                "] ≈ " +
                fmtNum(cCommon, 3) +
                " M）。",
              "步驟 2：代入 Ksp 平衡式：" + stepFormula + "。",
              "步驟 3：解得 s' = " +
                fmtSci(item.ksp, 1) +
                " / " +
                (item.power === 2 ? "(" + fmtNum(cCommon, 3) + ")²" : fmtNum(cCommon, 3)) +
                " ≈ " +
                fmtSci(sCorrect, 2) +
                " M。"
            ],
            conceptBasis: "同離子效應計算時，共同離子總濃度近似等於外加易溶鹽濃度 C（勿重複乘上計量係數 2），再依 Ksp 對應次方求解 s'。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ==================== g3-1-u3 (3 generators) ====================
    {
      templateId: "g3-1-u3-gen1",
      unitId: "g3-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "標準還原電位求 E°cell 與原電池電極判定",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var pairs = [
          { aName: "Zn", aHalf: "Zn²⁺ + 2 e⁻ → Zn", ea: -0.76, cName: "Cu", cHalf: "Cu²⁺ + 2 e⁻ → Cu", ec: 0.34 },
          { aName: "Fe", aHalf: "Fe²⁺ + 2 e⁻ → Fe", ea: -0.44, cName: "Ag", cHalf: "Ag⁺ + e⁻ → Ag", ec: 0.80 },
          { aName: "Mg", aHalf: "Mg²⁺ + 2 e⁻ → Mg", ea: -2.37, cName: "Ni", cHalf: "Ni²⁺ + 2 e⁻ → Ni", ec: -0.25 },
          { aName: "Zn", aHalf: "Zn²⁺ + 2 e⁻ → Zn", ea: -0.76, cName: "Ag", cHalf: "Ag⁺ + e⁻ → Ag", ec: 0.80 },
          { aName: "Al", aHalf: "Al³⁺ + 3 e⁻ → Al", ea: -1.66, cName: "Cu", cHalf: "Cu²⁺ + 2 e⁻ → Cu", ec: 0.34 },
          { aName: "Ni", aHalf: "Ni²⁺ + 2 e⁻ → Ni", ea: -0.25, cName: "Ag", cHalf: "Ag⁺ + e⁻ → Ag", ec: 0.80 },
          { aName: "Pb", aHalf: "Pb²⁺ + 2 e⁻ → Pb", ea: -0.13, cName: "Cu", cHalf: "Cu²⁺ + 2 e⁻ → Cu", ec: 0.34 },
          { aName: "Cr", aHalf: "Cr³⁺ + 3 e⁻ → Cr", ea: -0.74, cName: "Fe", cHalf: "Fe²⁺ + 2 e⁻ → Fe", ec: -0.44 },
          { aName: "Mg", aHalf: "Mg²⁺ + 2 e⁻ → Mg", ea: -2.37, cName: "Zn", cHalf: "Zn²⁺ + 2 e⁻ → Zn", ec: -0.76 },
          { aName: "Sn", aHalf: "Sn²⁺ + 2 e⁻ → Sn", ea: -0.14, cName: "Ag", cHalf: "Ag⁺ + e⁻ → Ag", ec: 0.80 },
          { aName: "Cd", aHalf: "Cd²⁺ + 2 e⁻ → Cd", ea: -0.40, cName: "Cu", cHalf: "Cu²⁺ + 2 e⁻ → Cu", ec: 0.34 },
          { aName: "Al", aHalf: "Al³⁺ + 3 e⁻ → Al", ea: -1.66, cName: "Pb", cHalf: "Pb²⁺ + 2 e⁻ → Pb", ec: -0.13 }
        ];
        var item = pairs[(v + s * 3) % pairs.length];
        var eCell = item.ec - item.ea;
        var eSum = Math.abs(item.ec + item.ea);
        if (Math.abs(eSum - eCell) < 0.05) {
          eSum = eCell + 0.40;
        }
        var eDouble = 2 * item.ec - item.ea;
        if (Math.abs(eDouble - eCell) < 0.05 || Math.abs(eDouble - eSum) < 0.05) {
          eDouble = eCell * 2;
        }

        function signV(x) {
          return (x >= 0 ? "+" : "") + fmtNum(x, 2) + " V";
        }

        var packed = packOptions(
          [
            {
              text: "E°cell = " + signV(eCell) + "，" + item.aName + " 極為陽極（氧化），電子由 " + item.aName + " 流向 " + item.cName,
              reason:
                "正確原因：因 E°(" +
                item.cName +
                ") = " +
                signV(item.ec) +
                " > E°(" +
                item.aName +
                ") = " +
                signV(item.ea) +
                "，故 " +
                item.cName +
                " 為陰極、" +
                item.aName +
                " 為陽極，E°cell = (" +
                signV(item.ec) +
                ") - (" +
                signV(item.ea) +
                ") = " +
                signV(eCell) +
                "。",
              isCorrect: true
            },
            {
              text: "E°cell = " + signV(eCell) + "，" + item.cName + " 極為陽極（氧化），電子由 " + item.cName + " 流向 " + item.aName,
              reason:
                "錯誤原因：電動勢數值正確，但陽／陰極完全顛倒；標準還原電位較低者（" +
                item.aName +
                "）才發生氧化當陽極並送出電子。"
            },
            {
              text: "E°cell = " + signV(eSum) + "，" + item.aName + " 極為陽極（氧化），電子由 " + item.aName + " 流向 " + item.cName,
              reason:
                "錯誤原因：誤將兩半電池標準還原電位直接相加（忽略陽極須翻轉為氧化電位並取差值 E°陰 - E°陽）。"
            },
            {
              text: "E°cell = " + signV(eDouble) + "，" + item.aName + " 極為陽極（氧化），電子由 " + item.aName + " 流向 " + item.cName,
              reason:
                "錯誤原因：誤將平衡係數乘到標準還原電位上；電極電位為『強度性質』，絕對不隨反應係數倍增。"
            }
          ],
          v + 6 + s
        );

        return {
          id: makeId("g3-1-u3-gen1", v, s),
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u3-gen1",
          stem:
            "25°C 下已知兩組標準還原電位：① " +
            item.aHalf +
            "，E° = " +
            signV(item.ea) +
            "；② " +
            item.cHalf +
            "，E° = " +
            signV(item.ec) +
            "。將兩半電池以鹽橋連接組成可自發放電的標準原電池，關於標準電動勢 E°cell 與電極角色之敘述何者正確？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：比較標準還原電位：" +
                item.cName +
                "（" +
                signV(item.ec) +
                "）> " +
                item.aName +
                "（" +
                signV(item.ea) +
                "），故 " +
                item.cName +
                " 半電池為陰極（還原），" +
                item.aName +
                " 半電池為陽極（氧化）。",
              "步驟 2：電位為強度性質不乘係數：E°cell = E°red(陰極) - E°red(陽極) = (" +
                signV(item.ec) +
                ") - (" +
                signV(item.ea) +
                ") = " +
                signV(eCell) +
                "。",
              "步驟 3：原電池外電路電子永遠由陽極（" + item.aName + "）流向陰極（" + item.cName + "）。"
            ],
            conceptBasis: "原電池 E°cell = E°red(陰極) - E°red(陽極) > 0；電位為強度性質不乘平衡係數，外電路電子由陽極流向陰極。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-1-u3-gen2",
      unitId: "g3-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "法拉第電解定律質量與氣體體積計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var targets = [
          { mode: "metal", label: "陰極析出金屬銅（Cu）", ion: "Cu²⁺", z: 2, M: 63.5, unit: "g", eq: "Cu²⁺ + 2 e⁻ → Cu" },
          { mode: "metal", label: "陰極析出金屬銀（Ag）", ion: "Ag⁺", z: 1, M: 108.0, unit: "g", eq: "Ag⁺ + e⁻ → Ag" },
          { mode: "metal", label: "陰極析出金屬鎳（Ni）", ion: "Ni²⁺", z: 2, M: 58.7, unit: "g", eq: "Ni²⁺ + 2 e⁻ → Ni" },
          { mode: "metal", label: "陰極析出金屬鋅（Zn）", ion: "Zn²⁺", z: 2, M: 65.4, unit: "g", eq: "Zn²⁺ + 2 e⁻ → Zn" },
          { mode: "metal", label: "熔融電解陰極析出金屬鋁（Al）", ion: "Al³⁺", z: 3, M: 27.0, unit: "g", eq: "Al³⁺ + 3 e⁻ → Al" },
          { mode: "gas", label: "陰極產生氫氣（H₂，STP）", ion: "H₂O/H⁺", z: 2, M: 22400, unit: "mL", eq: "2 H⁺ + 2 e⁻ → H₂↑" },
          { mode: "gas", label: "陽極產生氧氣（O₂，STP）", ion: "H₂O", z: 4, M: 22400, unit: "mL", eq: "2 H₂O → O₂↑ + 4 H⁺ + 4 e⁻" },
          { mode: "gas", label: "陽極產生氯氣（Cl₂，STP）", ion: "Cl⁻", z: 2, M: 22400, unit: "mL", eq: "2 Cl⁻ → Cl₂↑ + 2 e⁻" }
        ];
        var currPool = [1.93, 3.86, 4.825, 9.65, 2.895];
        var timePool = [500, 1000, 1500, 2000, 600];
        var tObj = targets[v % targets.length];
        var current = currPool[(v + s * 2) % currPool.length];
        var timeSec = timePool[(v + s) % timePool.length];
        var Q = current * timeSec;
        var ne = Q / 96500;
        var nProd = ne / tObj.z;
        var ansVal = nProd * tObj.M;
        var digits = tObj.mode === "metal" ? 2 : 1;

        var d1, d2, d3, r1, r2, r3;
        if (tObj.z > 1) {
          d1 = ne * tObj.M;
          d2 = ansVal * 0.5;
          d3 = ne * tObj.z * tObj.M;
          r1 = "錯誤原因：算出電子莫耳數 n(e⁻) = " + fmtNum(ne, 3) + " mol 後，漏除以轉移電子數 z = " + tObj.z + "。";
          r2 = "錯誤原因：計算產物莫耳數時多除以 2（誤算為正確值的一半）。";
          r3 = "錯誤原因：將電子莫耳數反乘以轉移電子數 z = " + tObj.z + "，而非除以 z。";
        } else {
          d1 = ansVal * 0.5;
          d2 = ansVal * 2.0;
          d3 = ansVal * 0.25;
          r1 = "錯誤原因：誤以為 Ag⁺ 還原需轉移 2 mol 電子而多除以 2（實際 Ag⁺ + e⁻ → Ag 僅需 1 e⁻）。";
          r2 = "錯誤原因：誤將電子莫耳數乘以 2 導致析出質量高估為兩倍。";
          r3 = "錯誤原因：電量或莫耳換算多除以 4，使結果僅為正確值的 1/4。";
        }

        var packed = packOptions(
          [
            {
              text: fmtNum(ansVal, digits) + " " + tObj.unit,
              reason:
                "正確原因：Q = " +
                fmtNum(current, 3) +
                " × " +
                timeSec +
                " = " +
                fmtNum(Q, 1) +
                " C ⇒ n(e⁻) = " +
                fmtNum(ne, 3) +
                " mol ⇒ 依 " +
                tObj.eq +
                "（z = " +
                tObj.z +
                "）得產物 " +
                fmtNum(nProd, 4) +
                " mol，換算為 " +
                fmtNum(ansVal, digits) +
                " " +
                tObj.unit +
                "。",
              isCorrect: true
            },
            { text: fmtNum(d1, digits) + " " + tObj.unit, reason: r1 },
            { text: fmtNum(d2, digits) + " " + tObj.unit, reason: r2 },
            { text: fmtNum(d3, digits) + " " + tObj.unit, reason: r3 }
          ],
          v + 7 + s
        );

        var extraInfo =
          tObj.mode === "metal"
            ? "原子量 = " + fmtNum(tObj.M, 1) + " g/mol，法拉第常數 F = 96500 C/mol"
            : "STP 下氣體莫耳體積 = 22.4 L/mol，法拉第常數 F = 96500 C/mol";

        return {
          id: makeId("g3-1-u3-gen2", v, s),
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u3-gen2",
          stem:
            "以穩定直流電流 " +
            fmtNum(current, 3) +
            " A 進行電解反應共 " +
            timeSec +
            " 秒，假設電流效率為 100% 且該電極僅發生半反應「" +
            tObj.eq +
            "」。試計算" +
            tObj.label +
            "的理論產量約為何？（已知 " +
            extraInfo +
            "）",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：計算通過總電量 Q = I × t = " + fmtNum(current, 3) + " A × " + timeSec + " s = " + fmtNum(Q, 1) + " C。",
              "步驟 2：換算電子莫耳數 n(e⁻) = Q / F = " + fmtNum(Q, 1) + " / 96500 = " + fmtNum(ne, 3) + " mol。",
              "步驟 3：由半反應轉移電子數 z = " +
                tObj.z +
                "，得產物莫耳數 n = " +
                fmtNum(ne, 3) +
                " / " +
                tObj.z +
                " = " +
                fmtNum(nProd, 4) +
                " mol。",
              "步驟 4：換算為 " +
                (tObj.mode === "metal" ? "質量" : "STP 體積") +
                " = " +
                fmtNum(nProd, 4) +
                " × " +
                (tObj.mode === "metal" ? fmtNum(tObj.M, 1) + " g/mol" : "22400 mL/mol") +
                " ≈ " +
                fmtNum(ansVal, digits) +
                " " +
                tObj.unit +
                "。"
            ],
            conceptBasis: "法拉第電解定律：n(產物) = (I · t) / (F · z)，金屬乘以原子量、STP 氣體乘以 22.4 L/mol（22400 mL/mol）。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-1-u3-gen3",
      unitId: "g3-1-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 能斯特方程式計算非標準電池電動勢",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var cells = [
          { rxn: "Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)", n: 2, e0: 1.10, num: "[Zn²⁺]", den: "[Cu²⁺]", pNum: 1, pDen: 1 },
          { rxn: "Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)", n: 2, e0: 0.46, num: "[Cu²⁺]", den: "[Ag⁺]²", pNum: 1, pDen: 2 },
          { rxn: "Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)", n: 2, e0: 0.78, num: "[Fe²⁺]", den: "[Cu²⁺]", pNum: 1, pDen: 1 },
          { rxn: "Ni(s) + 2 Ag⁺(aq) → Ni²⁺(aq) + 2 Ag(s)", n: 2, e0: 1.05, num: "[Ni²⁺]", den: "[Ag⁺]²", pNum: 1, pDen: 2 },
          { rxn: "Zn(s) + Pb²⁺(aq) → Zn²⁺(aq) + Pb(s)", n: 2, e0: 0.63, num: "[Zn²⁺]", den: "[Pb²⁺]", pNum: 1, pDen: 1 },
          { rxn: "Mg(s) + Fe²⁺(aq) → Mg²⁺(aq) + Fe(s)", n: 2, e0: 1.93, num: "[Mg²⁺]", den: "[Fe²⁺]", pNum: 1, pDen: 1 },
          { rxn: "Cd(s) + Cu²⁺(aq) → Cd²⁺(aq) + Cu(s)", n: 2, e0: 0.74, num: "[Cd²⁺]", den: "[Cu²⁺]", pNum: 1, pDen: 1 },
          { rxn: "Zn(s) + Ni²⁺(aq) → Zn²⁺(aq) + Ni(s)", n: 2, e0: 0.51, num: "[Zn²⁺]", den: "[Ni²⁺]", pNum: 1, pDen: 1 }
        ];
        var concPairs = [
          { cNum: 1.0, cDen: 0.01 },
          { cNum: 0.01, cDen: 1.0 },
          { cNum: 0.1, cDen: 0.001 },
          { cNum: 0.001, cDen: 0.1 },
          { cNum: 1.0, cDen: 0.1 },
          { cNum: 0.1, cDen: 1.0 }
        ];
        var cell = cells[v % cells.length];
        var cp = concPairs[(v + s * 2) % concPairs.length];
        var Q = Math.pow(cp.cNum, cell.pNum) / Math.pow(cp.cDen, cell.pDen);
        var logQ = Math.round(Math.log(Q) / Math.LN10);
        if (logQ === 0) {
          cp = { cNum: 1.0, cDen: 0.01 };
          Q = Math.pow(cp.cNum, cell.pNum) / Math.pow(cp.cDen, cell.pDen);
          logQ = Math.round(Math.log(Q) / Math.LN10);
        }

        var eCorrect = cell.e0 - (0.0592 / cell.n) * logQ;
        var eFlipSign = cell.e0 + (0.0592 / cell.n) * logQ;
        var eNoN = cell.e0 - 0.0592 * logQ;
        var eStandard = cell.e0;

        var numIonName = cell.num.replace("[", "").replace("]", "");
        var denIonName = cell.den.replace("[", "").replace("]²", "").replace("]", "");

        var packed = packOptions(
          [
            {
              text: fmtNum(eCorrect, 3) + " V",
              reason:
                "正確原因：n = " +
                cell.n +
                "，Q = " +
                cell.num +
                "/" +
                cell.den +
                " = 10^(" +
                logQ +
                ")，log Q = " +
                logQ +
                "，代入 Ecell = " +
                fmtNum(cell.e0, 2) +
                " - (0.0592/" +
                cell.n +
                ") × (" +
                logQ +
                ") = " +
                fmtNum(eCorrect, 3) +
                " V。",
              isCorrect: true
            },
            {
              text: fmtNum(eFlipSign, 3) + " V",
              reason:
                "錯誤原因：能斯特方程式正負號寫反（誤用加號，或將 Q 分子產物與分母反應物顛倒），導致電位增減趨勢相反。"
            },
            {
              text: fmtNum(eNoN, 3) + " V",
              reason:
                "錯誤原因：代入能斯特方程式時漏除以轉移電子數 n = " + cell.n + "，使濃差修正項放大為原來的 " + cell.n + " 倍。"
            },
            {
              text: fmtNum(eStandard, 3) + " V",
              reason:
                "錯誤原因：誤以為離子濃度改變不影響即時電池電動勢，直接取標準電動勢 E°cell = " + fmtNum(cell.e0, 2) + " V。"
            }
          ],
          v + 8 + s
        );

        return {
          id: makeId("g3-1-u3-gen3", v, s),
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "[超綱延伸] 參數化演練",
          questionType: "parametric",
          templateId: "g3-1-u3-gen3",
          stem:
            "[超綱延伸] 25°C 時，某原電池總反應為 " +
            cell.rxn +
            "，其標準電動勢 E°cell = +" +
            fmtNum(cell.e0, 2) +
            " V。今調整電池內離子濃度為 [" +
            numIonName +
            "] = " +
            cp.cNum +
            " M、[" +
            denIonName +
            "] = " +
            cp.cDen +
            " M，依能斯特方程式 Ecell = E°cell - (0.0592 / n) log Q，此時電池即時電動勢 Ecell 約為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：判斷總反應轉移電子數 n = " + cell.n + "。",
              "步驟 2：寫出反應商 Q = " +
                cell.num +
                " / " +
                cell.den +
                " = (" +
                cp.cNum +
                ")^" +
                cell.pNum +
                " / (" +
                cp.cDen +
                ")^" +
                cell.pDen +
                " = 10^(" +
                logQ +
                ")，故 log Q = " +
                logQ +
                "。",
              "步驟 3：代入 25°C 能斯特方程式：Ecell = " +
                fmtNum(cell.e0, 2) +
                " - (0.0592 / " +
                cell.n +
                ") × (" +
                logQ +
                ") = " +
                fmtNum(eCorrect, 3) +
                " V。"
            ],
            conceptBasis: "[超綱延伸] 25°C 能斯特方程式 Ecell = E°cell - (0.0592/n) log Q，務必同時注意平衡係數次方與電子轉移數 n。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    // ==================== g3-2-u1 (3 generators) ====================
    {
      templateId: "g3-2-u1-gen1",
      unitId: "g3-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "有機官能基與化學鑑別試劑配對",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var cases = [
          {
            a: "丙醛（CH₃CH₂CHO）",
            b: "丙酮（CH₃COCH₃）",
            ok: "多侖試劑（銀氨溶液）：丙醛產生光亮銀鏡，丙酮無反應",
            okWhy: "丙醛含醛基可還原 [Ag(NH₃)₂]⁺ 產生銀鏡；丙酮為酮類呈陰性。",
            w1: "金屬鈉（Na）：丙醛劇烈冒出氫氣，丙酮無反應",
            w1Why: "丙醛與丙酮皆不含活潑羥基氫（-OH），兩者均不易與金屬鈉劇烈產氫。",
            w2: "氯化鐵水溶液（FeCl₃）：丙醛顯深紫色，丙酮無色",
            w2Why: "FeCl₃ 顯紫色係專一鑑別『酚羥基』，丙醛與丙酮均非酚類。",
            w3: "飽和碳酸氫鈉溶液（NaHCO₃）：丙酮冒出 CO₂ 氣泡，丙醛無反應",
            w3Why: "僅羧酸可與 NaHCO₃ 產生 CO₂，醛與酮皆不反應。"
          },
          {
            a: "苯酚（C₆H₅OH）",
            b: "苯甲醇（C₆H₅CH₂OH）",
            ok: "氯化鐵水溶液（FeCl₃）：苯酚呈現深紫色，苯甲醇不變色",
            okWhy: "苯酚具酚羥基（-OH 直接接於苯環）遇 FeCl₃ 錯合顯紫色；苯甲醇屬芳香醇呈陰性。",
            w1: "金屬鈉（Na）：苯酚完全不反應，苯甲醇冒出氫氣",
            w1Why: "酚類與醇類皆含 -OH 均可與金屬鈉反應產生 H₂，無法藉此區分。",
            w2: "飽和 NaHCO₃(aq)：苯酚冒出大量 CO₂ 氣泡，苯甲醇無反應",
            w2Why: "苯酚（pKa ≈ 10）酸性弱於碳酸，與苯甲醇一樣皆不與 NaHCO₃ 產生 CO₂。",
            w3: "多侖試劑：苯甲醇產生銀鏡，苯酚無反應",
            w3Why: "兩者皆不含醛基，均不與多侖試劑發生銀鏡反應。"
          },
          {
            a: "2-甲基-2-丙醇（三級醇）",
            b: "1-丁醇（一級醇）",
            ok: "盧卡斯試劑（濃 HCl + 無水 ZnCl₂）：三級醇立即混濁分層，一級醇室溫幾乎無反應",
            okWhy: "盧卡斯試劑經 SN1 碳陽離子機構，反應速率 3°（立即）> 2°（約 5 分鐘）> 1°（室溫幾乎不反應）。",
            w1: "金屬鈉（Na）：僅一級醇冒氣泡，三級醇完全不產生氫氣",
            w1Why: "一級醇與三級醇皆含 -OH，均能與金屬鈉反應釋出氫氣。",
            w2: "酸化 K₂Cr₂O₇ 共熱：三級醇使溶液由橘紅變綠，一級醇不變色",
            w2Why: "氧化現象寫反：一級醇具 α-H 易被氧化使橘紅變綠，三級醇無 α-H 才不變色。",
            w3: "FeCl₃(aq)：一級醇呈紫色，三級醇呈無色",
            w3Why: "兩者皆屬脂肪醇，皆不與 FeCl₃ 產生紫色反應。"
          },
          {
            a: "環己烯（C₆H₁₀）",
            b: "環己烷（C₆H₁₂）",
            ok: "溴的四氯化碳溶液（Br₂/CCl₄）：環己烯使紅棕色迅速褪色，環己烷在暗處不褪色",
            okWhy: "環己烯含碳碳雙鍵（C=C）可立即與 Br₂ 進行親電加成褪色；環己烷為飽和環烷暗處不反應。",
            w1: "飽和 NaHCO₃(aq)：環己烯冒出 CO₂ 氣泡，環己烷無反應",
            w1Why: "烯與烷皆為中性烴類，均不與 NaHCO₃ 反應。",
            w2: "多侖試劑：環己烯產生銀鏡，環己烷無反應",
            w2Why: "多侖試劑僅鑑別醛基，環己烯無醛基不生銀鏡。",
            w3: "I₂ / NaOH 溶液：環己烯產生黃色碘仿沉澱，環己烷無反應",
            w3Why: "碘仿反應需具 CH₃CO- 或 CH₃CH(OH)- 結構，環己烯與環己烷皆陰性。"
          },
          {
            a: "阿斯匹靈（乙醯柳酸）",
            b: "冬青油（柳酸甲酯）",
            ok: "FeCl₃(aq) 或 NaHCO₃(aq)：冬青油使 FeCl₃ 變紫（不冒泡），阿斯匹靈使 NaHCO₃ 冒 CO₂（不變紫）",
            okWhy: "冬青油保留酚羥基（FeCl₃ 陽性）而羧基已酯化；阿斯匹靈保留羧基（NaHCO₃ 陽性）而酚羥基已酯化。",
            w1: "FeCl₃(aq)：阿斯匹靈呈深紫色，冬青油不變色",
            w1Why: "現象顛倒：阿斯匹靈的酚羥基已被乙醯化故不呈紫，冬青油保有酚羥基才呈紫色。",
            w2: "NaHCO₃(aq)：兩者皆會劇烈冒出 CO₂ 氣泡而無法區分",
            w2Why: "冬青油的羧基已酯化為甲酯，僅剩弱酸性酚羥基，不與 NaHCO₃ 冒氣泡。",
            w3: "多侖試劑：阿斯匹靈產生銀鏡，冬青油無反應",
            w3Why: "兩者分子中皆無醛基，均不與多侖試劑產生銀鏡。"
          },
          {
            a: "乙醛（CH₃CHO）",
            b: "丙醛（CH₃CH₂CHO）",
            ok: "碘液＋氫氧化鈉（I₂ / NaOH）：乙醛產生黃色碘仿（CHI₃）沉澱，丙醛無黃色沉澱",
            okWhy: "乙醛具 CH₃CO- 結構為唯一可發生碘仿反應的醛類；丙醛為 CH₃CH₂CO- 不符碘仿條件。",
            w1: "多侖試劑：僅乙醛會產生銀鏡，丙醛無法產生銀鏡",
            w1Why: "乙醛與丙醛皆含醛基 -CHO，兩者都會呈銀鏡陽性無法區分。",
            w2: "斐林試劑：僅丙醛會產生磚紅色 Cu₂O 沉澱，乙醛無反應",
            w2Why: "兩種脂肪醛皆可還原斐林試劑產生磚紅色沉澱，無法區分。",
            w3: "Br₂ / CCl₄ 溶液：乙醛立即發生加成使紅棕色褪色，丙醛無反應",
            w3Why: "羰基雙鍵不與 Br₂/CCl₄ 發生常溫親電加成褪色，兩者無此差異。"
          },
          {
            a: "丙酸（CH₃CH₂COOH）",
            b: "1-丙醇（CH₃CH₂CH₂OH）",
            ok: "飽和 NaHCO₃(aq)：丙酸立即冒出無色 CO₂ 氣泡，1-丙醇無氣泡產生",
            okWhy: "羧酸酸性強於碳酸可置換 CO₂；醇類為中性物質不與 NaHCO₃ 反應。",
            w1: "金屬鈉（Na）：只有丙酸會冒氫氣，1-丙醇完全不反應",
            w1Why: "羧酸與醇類皆含活潑氫（-COOH 與 -OH），兩者皆與金屬鈉產氫。",
            w2: "多侖試劑：丙酸產生光亮銀鏡，1-丙醇無反應",
            w2Why: "在羧酸中唯有甲酸（含類醛基）具銀鏡反應，丙酸與 1-丙醇皆陰性。",
            w3: "FeCl₃(aq)：丙酸呈現深紫色，1-丙醇呈現無色",
            w3Why: "FeCl₃ 顯紫色僅針對酚類（含苯環直接接 -OH），丙酸並非酚類。"
          },
          {
            a: "乙醇（CH₃CH₂OH）",
            b: "甲醇（CH₃OH）",
            ok: "碘液＋氫氧化鈉（I₂ / NaOH）微熱：乙醇產生黃色碘仿（CHI₃）沉澱，甲醇無反應",
            okWhy: "乙醇具 CH₃CH(OH)- 結構（可先氧化為乙醛再碘仿反應）；甲醇不含甲基故碘仿陰性。",
            w1: "金屬鈉（Na）：僅乙醇產生氫氣，甲醇不反應",
            w1Why: "甲醇與乙醇皆為低級醇，均會與金屬鈉迅速反應產生氫氣。",
            w2: "酸化 K₂Cr₂O₇ 共熱：乙醇使溶液變綠，甲醇不變色",
            w2Why: "甲醇與乙醇皆易被酸化 K₂Cr₂O₇ 氧化使溶液由橘紅變綠，無法藉此區分。",
            w3: "飽和 NaHCO₃(aq)：乙醇冒 CO₂ 氣泡，甲醇無反應",
            w3Why: "兩種醇皆為中性，皆不與 NaHCO₃ 反應。"
          },
          {
            a: "2-戊酮（CH₃COCH₂CH₂CH₃）",
            b: "3-戊酮（CH₃CH₂COCH₂CH₃）",
            ok: "碘液＋氫氧化鈉（I₂ / NaOH）：2-戊酮產生黃色碘仿沉澱，3-戊酮無反應",
            okWhy: "2-戊酮為甲基酮（含 CH₃CO-）呈碘仿陽性；3-戊酮兩側皆乙基呈碘仿陰性。",
            w1: "多侖試劑：2-戊酮產生銀鏡，3-戊酮無反應",
            w1Why: "兩者皆屬酮類，均不與多侖試劑產生銀鏡。",
            w2: "酸化 K₂Cr₂O₇：2-戊酮使其變綠，3-戊酮不變色",
            w2Why: "一般酮類皆難被酸化 K₂Cr₂O₇ 氧化，兩者均不變色。",
            w3: "Br₂ / CCl₄：2-戊酮立即褪色，3-戊酮不褪色",
            w3Why: "兩者皆不含碳碳雙鍵，皆不與 Br₂/CCl₄ 發生迅速加成褪色。"
          },
          {
            a: "甲酸（HCOOH）",
            b: "乙酸（CH₃COOH）",
            ok: "多侖試劑（銀氨溶液）微熱：甲酸產生銀鏡，乙酸無反應",
            okWhy: "甲酸結構 H-C(=O)-OH 同時兼具醛基特徵，可被多侖試劑氧化成 CO₂ 並析出銀鏡；乙酸無此結構。",
            w1: "飽和 NaHCO₃(aq)：僅甲酸冒出 CO₂ 氣泡，乙酸無反應",
            w1Why: "甲酸與乙酸皆為羧酸，均會與 NaHCO₃ 劇烈冒出 CO₂ 氣泡。",
            w2: "藍色石蕊試紙：僅甲酸變紅，乙酸維持藍色",
            w2Why: "兩者水溶液皆呈明顯酸性，均會使藍色石蕊試紙變紅。",
            w3: "FeCl₃(aq)：甲酸顯深紫色，乙酸無反應",
            w3Why: "兩者均非酚類，皆不使 FeCl₃ 顯紫色。"
          },
          {
            a: "苯甲酸（C₆H₅COOH）",
            b: "苯酚（C₆H₅OH）",
            ok: "飽和 NaHCO₃(aq)：苯甲酸冒出 CO₂ 氣泡溶解，苯酚不冒氣泡",
            okWhy: "苯甲酸酸性（pKa ≈ 4.2）強於碳酸（pKa₁ ≈ 6.35）可冒 CO₂；苯酚（pKa ≈ 10）較弱不與 NaHCO₃ 反應。",
            w1: "稀 NaOH(aq)：苯甲酸溶解，苯酚完全不反應不溶解",
            w1Why: "苯甲酸與苯酚皆可與強鹼 NaOH 反應成水溶性鈉鹽而溶解，無法單靠溶解區分。",
            w2: "金屬鈉（Na）：只有苯甲酸產生氫氣，苯酚不反應",
            w2Why: "羧基與酚羥基皆含活潑氫，兩者均能與金屬鈉釋出氫氣。",
            w3: "多侖試劑：苯甲酸產生銀鏡，苯酚無反應",
            w3Why: "苯甲酸與苯酚皆不含醛基，兩者均為多侖陰性。"
          },
          {
            a: "1-丁炔（HC≡CCH₂CH₃）",
            b: "2-丁炔（CH₃C≡CCH₃）",
            ok: "銀氨溶液 [Ag(NH₃)₂]⁺：1-丁炔產生白色炔銀沉澱，2-丁炔無沉澱",
            okWhy: "1-丁炔為末端炔（含 ≡C-H 弱酸性氫）可與 Ag⁺ 生成白色沉澱；2-丁炔為內部炔無 ≡C-H。",
            w1: "Br₂ / CCl₄ 溶液：僅 1-丁炔使其褪色，2-丁炔不褪色",
            w1Why: "兩者皆含碳碳三鍵（C≡C），均會與 Br₂/CCl₄ 發生加成褪色。",
            w2: "中性高錳酸鉀溶液：僅 1-丁炔使其褪色，2-丁炔不褪色",
            w2Why: "兩種炔類三鍵皆可被 KMnO₄ 氧化而使紫色褪去。",
            w3: "飽和 NaHCO₃(aq)：1-丁炔冒 CO₂ 氣泡，2-丁炔無反應",
            w3Why: "末端炔酸性極微弱（pKa ≈ 25），遠弱於碳酸，絕不會與 NaHCO₃ 產生 CO₂。"
          },
          {
            a: "葡萄糖（醛糖）",
            b: "蔗糖（非還原雙醣）",
            ok: "斐林（本氏）試劑共熱：葡萄糖生成磚紅色 Cu₂O 沉澱，蔗糖不變色",
            okWhy: "葡萄糖具游離半縮醛／醛基屬還原糖；蔗糖的兩個異頭碳鎖死成糖苷鍵，為非還原糖。",
            w1: "碘液（I₂/KI）：葡萄糖呈深藍紫色，蔗糖呈黃褐色",
            w1Why: "碘液顯藍紫色係專一鑑別『直鏈澱粉』螺旋構造，葡萄糖與蔗糖皆不呈藍紫色。",
            w2: "雙縮脲試劑：葡萄糖呈紫紅色，蔗糖呈淺藍色",
            w2Why: "雙縮脲試劑係偵測蛋白質之胜肽鍵，醣類皆為陰性。",
            w3: "FeCl₃(aq)：蔗糖呈紫色，葡萄糖無反應",
            w3Why: "兩者均為醇羥基而非酚羥基，皆不與 FeCl₃ 呈紫色。"
          },
          {
            a: "苯（C₆H₆）",
            b: "甲苯（C₆H₅CH₃）",
            ok: "熱的酸性 KMnO₄(aq)：甲苯側鏈被氧化為苯甲酸而使紫色褪去，苯不反應不褪色",
            okWhy: "甲苯具苄位氫易被熱酸性 KMnO₄ 氧化成苯甲酸；純苯具芳香穩定性且無側鏈故不褪色。",
            w1: "室溫暗處 Br₂ / CCl₄：甲苯迅速加成褪色，苯不褪色",
            w1Why: "甲苯的苯環與純苯一樣不與室溫暗處溴水進行加成反應（需催化劑才取代）。",
            w2: "多侖試劑：甲苯產生銀鏡，苯無反應",
            w2Why: "甲苯與苯皆為純芳香烴不含醛基，兩者均不產生銀鏡。",
            w3: "飽和 NaHCO₃(aq)：甲苯冒 CO₂ 氣泡，苯無反應",
            w3Why: "兩者皆為中性芳香烴，皆不與 NaHCO₃ 反應。"
          },
          {
            a: "2-丙醇（CH₃CH(OH)CH₃）",
            b: "1-丙醇（CH₃CH₂CH₂OH）",
            ok: "碘液＋氫氧化鈉（I₂ / NaOH）微熱：2-丙醇產生黃色碘仿沉澱，1-丙醇無反應",
            okWhy: "2-丙醇具 CH₃CH(OH)- 結構呈碘仿陽性；1-丙醇為 CH₃CH₂CH₂OH 不具該結構呈陰性。",
            w1: "酸化 K₂Cr₂O₇ 共熱：僅 1-丙醇使其變綠，2-丙醇完全不反應",
            w1Why: "1-丙醇（1°）與 2-丙醇（2°）皆含 α-H，均會被酸化 K₂Cr₂O₇ 氧化使橘紅變綠。",
            w2: "金屬鈉（Na）：僅 2-丙醇冒氫氣，1-丙醇無反應",
            w2Why: "兩者皆為丙醇異構物，均與金屬鈉反應釋出氫氣。",
            w3: "多侖試劑：2-丙醇直接產生銀鏡，1-丙醇無反應",
            w3Why: "醇類本身皆不直接與多侖試劑反應產生銀鏡。"
          },
          {
            a: "甲酸乙酯（HCOOCH₂CH₃）",
            b: "乙酸甲酯（CH₃COOCH₃）",
            ok: "多侖試劑微熱：甲酸乙酯因含類醛基（H-C(=O)-O-）可產生銀鏡，乙酸甲酯無反應",
            okWhy: "甲酸酯分子保有 H-C(=O)- 類醛基結構，能還原銀氨溶液成銀鏡；乙酸甲酯無此結構。",
            w1: "飽和 NaHCO₃(aq)：甲酸乙酯冒出 CO₂ 氣泡，乙酸甲酯無反應",
            w1Why: "兩者皆為中性酯類，均不與 NaHCO₃ 產生 CO₂。",
            w2: "FeCl₃(aq)：甲酸乙酯呈紫色，乙酸甲酯無反應",
            w2Why: "兩者均不含酚羥基，皆不與 FeCl₃ 顯紫色。",
            w3: "金屬鈉（Na）：乙酸甲酯冒出氫氣，甲酸乙酯無反應",
            w3Why: "兩者皆為酯類無活潑 -OH 氫，皆不與金屬鈉反應。"
          }
        ];

        var item = cases[(v + s * 5) % cases.length];
        var packed = packOptions(
          [
            { text: item.ok, reason: "正確原因：" + item.okWhy, isCorrect: true },
            { text: item.w1, reason: "錯誤原因：" + item.w1Why },
            { text: item.w2, reason: "錯誤原因：" + item.w2Why },
            { text: item.w3, reason: "錯誤原因：" + item.w3Why }
          ],
          v + 9 + s
        );

        return {
          id: makeId("g3-2-u1-gen1", v, s),
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u1-gen1",
          stem:
            "實驗室有兩瓶未貼標籤的有機物，已知分別為「" +
            item.a +
            "」與「" +
            item.b +
            "」。若欲以單一化學鑑別試劑透過明顯實驗現象加以區分，下列哪一組試劑與現象敘述最正確？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：先辨識兩種化合物的核心官能基與特徵結構差異：" + item.a + " vs " + item.b + "。",
              "步驟 2：套用專一有機鑑別試劑規律：" + item.okWhy
            ],
            conceptBasis: "熟辨多侖／斐林（醛與甲酸/酯）、碘仿（CH₃CO-/CH₃CH(OH)-）、盧卡斯（3°>2°>1°醇）、FeCl₃（酚）、NaHCO₃（羧酸）與 Br₂/CCl₄（烯炔）。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-2-u1-gen2",
      unitId: "g3-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "不飽和度（IHD）計算與分子結構推斷",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var mols = [
          { formula: "C₆H₆O", c: 6, h: 6, o: 1, n: 0, x: 0, hint: "可能含 1 個苯環與 1 個羥基（如苯酚）" },
          { formula: "C₇H₆O₂", c: 7, h: 6, o: 2, n: 0, x: 0, hint: "可能含 1 個苯環與 1 個羧基（如苯甲酸）" },
          { formula: "C₈H₈O₂", c: 8, h: 8, o: 2, n: 0, x: 0, hint: "可能含 1 個苯環與 1 個酯基或羧基（如苯甲酸甲酯）" },
          { formula: "C₆H₇N", c: 6, h: 7, o: 0, n: 1, x: 0, hint: "可能含 1 個苯環與 1 個胺基（如苯胺）" },
          { formula: "C₇H₇NO", c: 7, h: 7, o: 1, n: 1, x: 0, hint: "可能含 1 個苯環與 1 個醯胺基（如苯甲醯胺）" },
          { formula: "C₄H₆O₂", c: 4, h: 6, o: 2, n: 0, x: 0, hint: "可能含 1 個雙鍵與 1 個羧基或酯基（如甲基丙烯酸）" },
          { formula: "C₅H₈", c: 5, h: 8, o: 0, n: 0, x: 0, hint: "可能為炔類、共軛二烯或單環烯類" },
          { formula: "C₃H₃N", c: 3, h: 3, o: 0, n: 1, x: 0, hint: "可能含 1 個 C=C 與 1 個 C≡N 氰基（如丙烯腈）" },
          { formula: "C₉H₈O₄", c: 9, h: 8, o: 4, n: 0, x: 0, hint: "可能含 1 個苯環、1 個羧基與 1 個酯基（如阿斯匹靈）" },
          { formula: "C₆H₅Cl", c: 6, h: 5, o: 0, n: 0, x: 1, hint: "可能含 1 個苯環與 1 個氯取代基（如氯苯）" },
          { formula: "C₄H₅N", c: 4, h: 5, o: 0, n: 1, x: 0, hint: "可能為含氮芳香五圓環（如吡咯）或丁烯腈" },
          { formula: "C₆H₁₀O", c: 6, h: 10, o: 1, n: 0, x: 0, hint: "可能含 1 個環與 1 個羰基（如環己酮）" },
          { formula: "C₈H₆", c: 8, h: 6, o: 0, n: 0, x: 0, hint: "可能含 1 個苯環與 1 個碳碳三鍵（如苯乙炔）" },
          { formula: "C₇H₅N", c: 7, h: 5, o: 0, n: 1, x: 0, hint: "可能含 1 個苯環與 1 個氰基（如苯甲腈）" },
          { formula: "C₅H₅N", c: 5, h: 5, o: 0, n: 1, x: 0, hint: "可能為含氮六圓芳香環（如吡啶）" },
          { formula: "C₄H₇BrO", c: 4, h: 7, o: 1, n: 0, x: 1, hint: "可能含 1 個羰基或環且帶 1 個溴原子" }
        ];
        var m = mols[(v + s * 5) % mols.length];
        var ihd = (2 * m.c + 2 + m.n - m.h - m.x) / 2;

        var d1 = ihd + 1;
        var d2 = ihd >= 2 ? ihd - 1 : ihd + 2;
        var d3 = ihd >= 3 ? ihd - 2 : ihd + 3;

        var r1 =
          m.n > 0
            ? "錯誤原因：誤將氮原子數加倍計算或忘記減去足夠氫數，得出偏大的 " + d1 + "。"
            : "錯誤原因：計算公式多加了未計入的氧原子或錯算飽和氫數，得出偏大的 " + d1 + "。";
        var r2 =
          m.o > 0 && d2 < ihd
            ? "錯誤原因：誤將氧原子當成鹵素從分子扣除（實際上二價氧原子不影響 IHD），導致少算得出 " + d2 + "。"
            : "錯誤原因：在 (2C + 2 + N - H - X)/2 運算中常數項漏加 2 或符號寫反，得出 " + d2 + "。";
        var r3 =
          m.x > 0
            ? "錯誤原因：忽略鹵素原子與氫等價須一併扣除，造成不飽和度偏差為 " + d3 + "。"
            : "錯誤原因：未除以 2 或誤將碳數直接取代 2C + 2，得出錯誤的 " + d3 + "。";

        var packed = packOptions(
          [
            {
              text: "IHD = " + ihd + "（" + m.hint + "）",
              reason:
                "正確原因：代入 IHD = (2×" +
                m.c +
                " + 2 + " +
                m.n +
                " - " +
                m.h +
                " - " +
                m.x +
                ") / 2 = " +
                ihd +
                "，與該結構特徵完全吻合。",
              isCorrect: true
            },
            { text: "IHD = " + d1 + "（較正確值高出 1 個環或雙鍵）", reason: r1 },
            { text: "IHD = " + d2 + "（與實際分子不飽和度不符）", reason: r2 },
            { text: "IHD = " + d3 + "（未正確處理各元素價數規則）", reason: r3 }
          ],
          v + 10 + s
        );

        return {
          id: makeId("g3-2-u1-gen2", v, s),
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u1-gen2",
          stem:
            "某有機化合物的分子式為 " +
            m.formula +
            "。依不飽和度公式 IHD = (2C + 2 + N - H - X) / 2 計算，此分子的不飽和度（IHD）及合理結構特徵為下列何者？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：讀取各原子個數：C = " + m.c + "、H = " + m.h + "、O = " + m.o + "（不計入）、N = " + m.n + "、鹵素 X = " + m.x + "。",
              "步驟 2：代入公式：IHD = (2×" + m.c + " + 2 + " + m.n + " - " + m.h + " - " + m.x + ") / 2 = " + (2 * m.c + 2 + m.n - m.h - m.x) + " / 2 = " + ihd + "。",
              "步驟 3：每 1 個環或 1 個 π 鍵貢獻 1 個 IHD（苯環貢獻 4，三鍵貢獻 2），故 " + m.hint + "。"
            ],
            conceptBasis: "不飽和度 IHD = (2C + 2 + N - H - X) / 2：二價氧不影響 IHD，一價鹵素視同 H 扣除，三價氮加 1。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-2-u1-gen3",
      unitId: "g3-2-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 苯環定位效應與烯類馬氏規則主產物預測",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var rxns = [
          {
            prompt: "將苯甲酸（C₆H₅COOH）與濃硝酸及濃硫酸共熱進行單一硝化反應",
            ok: "間硝基苯甲酸（m-nitrobenzoic acid）",
            okWhy: "羧基（-COOH）為拉電子去活化之『間位導向基』，硝化主產物進入間位。",
            w1: "鄰硝基苯甲酸與對硝基苯甲酸為絕對主產物",
            w1Why: "鄰、對位導向適用於推電子基（如 -CH₃、-OH）或鹵素，不適用於拉電子基 -COOH。",
            w2: "硝基取代羧基生成硝基苯與二氧化碳",
            w2Why: "濃硫酸/濃硝酸硝化進行的是苯環親電取代（置換環上 H），不會脫羧取代 -COOH。",
            w3: "發生加成反應破壞苯環生成硝基環己烷",
            w3Why: "苯環具芳香穩定性，親電硝化保持苯環芳香性行取代而非加成。"
          },
          {
            prompt: "將甲苯（C₆H₅CH₃）與 Br₂ 在 FeBr₃ 催化（暗處）下進行單一溴化反應",
            ok: "鄰溴甲苯與對溴甲苯之混合物（主產物）",
            okWhy: "甲基（-CH₃）為推電子活化基，屬『鄰、對位導向基』，在 FeBr₃ 催化下於苯環鄰／對位取代。",
            w1: "間溴甲苯為單一主產物",
            w1Why: "-CH₃ 為鄰對位導向而非間位導向基。",
            w2: "溴化苄（C₆H₅CH₂Br，側鏈取代）為暗處 FeBr₃ 催化之主產物",
            w2Why: "側鏈自由基溴化需要『光照（hν）』條件；暗處配 FeBr₃ 路易斯酸則走苯環親電取代。",
            w3: "六溴環己烷加成產物",
            w3Why: "FeBr₃ 催化溴化進行苯環親電取代，不破壞芳香環。"
          },
          {
            prompt: "將硝基苯（C₆H₅NO₂）與 Cl₂ 在 FeCl₃ 催化下進行單一氯化反應",
            ok: "間氯硝基苯（m-chloronitrobenzene）",
            okWhy: "硝基（-NO₂）為極強拉電子去活化基，屬於『間位導向基』。",
            w1: "對氯硝基苯為主要產物",
            w1Why: "硝基為強間位導向基，不會以鄰對位為主產物。",
            w2: "反應速率比純苯氯化快上數千倍",
            w2Why: "硝基拉走苯環電子雲密度，大幅去活化苯環使反應比純苯更慢更難進行。",
            w3: "氯氣將硝基還原為苯胺",
            w3Why: "Cl₂ 為氧化劑，不可能將硝基還原成胺基。"
          },
          {
            prompt: "將氯苯（C₆H₅Cl）與濃硝酸／濃硫酸進行單一硝化反應",
            ok: "鄰氯硝基苯與對氯硝基苯（氯原子雖去活化但為鄰、對位導向基）",
            okWhy: "鹵素（-Cl）因電負度誘導去活化苯環，但孤對電子具共振給電子穩定鄰對位中間體，是唯一『去活化卻為鄰、對位導向』的取代基。",
            w1: "間氯硝基苯（因氯原子去活化故必為間位導向）",
            w1Why: "這是經典例外考點：鹵素雖透過誘導效應去活化苯環，但定位由共振效應主導，仍為鄰、對位導向。",
            w2: "苯酚與氯化氫（直接水解）",
            w2Why: "氯苯 C-Cl 鍵具部分雙鍵性質極難水解，硝化條件不會水解成苯酚。",
            w3: "對硝基苯（脫氯反應）",
            w3Why: "親電硝化取代的是環上氫原子，不會將原有的氯原子脫除。"
          },
          {
            prompt: "將丙烯（CH₃-CH=CH₂）與 HBr（無過氧化物）進行親電加成反應",
            ok: "2-溴丙烷（CH₃-CHBr-CH₃）",
            okWhy: "依馬氏規則，H⁺ 先加於含氫較多的 C1 生成較穩定的二級碳陽離子（CH₃-CH⁺-CH₃），Br⁻ 再結合於 C2。",
            w1: "1-溴丙烷（CH₃-CH₂-CH₂Br）",
            w1Why: "生成 1-溴丙烷需經過不穩定的一級碳陽離子，在無過氧化物條件下僅為極微量副產物。",
            w2: "1,2-二溴丙烷",
            w2Why: "加成試劑為 HBr（僅含 1 個 Br），須與 Br₂ 加成才會得 1,2-二溴丙烷。",
            w3: "丙烷（還原產物）",
            w3Why: "HBr 加成不會使丙烯單純氫化為丙烷。"
          },
          {
            prompt: "將 2-甲基丙烯（(CH₃)₂C=CH₂）在稀硫酸催化下與水（H₂O / H⁺）進行加成水合",
            ok: "2-甲基-2-丙醇（三級醇，(CH₃)₃COH）",
            okWhy: "依馬氏規則，H⁺ 加到末端 CH₂ 生成極穩定的三級碳陽離子 (CH₃)₃C⁺，水分子進攻生成三級醇。",
            w1: "2-甲基-1-丙醇（一級醇）",
            w1Why: "走一級碳陽離子能障極高，違背馬氏規則。",
            w2: "丁酮（CH₃COCH₂CH₃）",
            w2Why: "烯類水合產物為醇類，不會直接生成酮類。",
            w3: "2-丁醇",
            w3Why: "2-甲基丙烯骨架為支鏈異丁烯，水合不會重排成直鏈 2-丁醇。"
          },
          {
            prompt: "將苯酚（C₆H₅OH）加入常溫溴水（Br₂(aq)）中進行親電溴化",
            ok: "2,4,6-三溴苯酚（白色沉澱，-OH 為極強活化鄰對位導向基）",
            okWhy: "酚羥基 -OH 具極強共振推電子活化效應，即使不加催化劑也在室溫溴水中於鄰、鄰、對三位置全數取代生成白色 2,4,6-三溴苯酚沉澱。",
            w1: "間溴苯酚（單取代）",
            w1Why: "-OH 為極強鄰對位導向基而非間位導向。",
            w2: "室溫無催化劑下完全不反應",
            w2Why: "純苯不與溴水反應，但苯酚受 -OH 強烈活化，室溫即瞬間反應。",
            w3: "溴苯（-OH 被 Br 直接置換）",
            w3Why: "親電取代置換的是鄰對位環上氫，酚羥基保持完整。"
          },
          {
            prompt: "以甲苯為起始物合成「間硝基苯甲酸」，正確的兩步反應先後順序為何",
            ok: "先以熱酸性 KMnO₄ 將甲苯氧化為苯甲酸（轉為間位導向基），再進行混酸硝化",
            okWhy: "必須先將鄰對位導向的 -CH₃ 氧化為間位導向的 -COOH，第二步硝化才能主導進入間位。",
            w1: "先混酸硝化，再以熱酸性 KMnO₄ 氧化甲基",
            w1Why: "先硝化甲苯會生成『鄰／對』硝基甲苯，再氧化得到鄰／對硝基苯甲酸，無法得間位主產物。",
            w2: "先加 HBr 加成，再加濃硝酸取代",
            w2Why: "甲苯苯環不與 HBr 發生加成反應，無法通往目標物。",
            w3: "先以 LiAlH₄ 還原，再以溴水取代",
            w3Why: "甲苯無可被 LiAlH₄ 還原的羰基，且未使用硝化試劑。"
          },
          {
            prompt: "將 1-甲基環己烯與 HCl 氣體進行親電加成反應",
            ok: "1-氯-1-甲基環己烷（氯接於連有甲基的三級環碳上）",
            okWhy: "依馬氏規則，H⁺ 加到含 1 個 H 的雙鍵碳上形成穩定的三級碳陽離子，Cl⁻ 接著加到無 H 的 C1 碳。",
            w1: "1-氯-2-甲基環己烷（氯接於二級碳上）",
            w1Why: "生成二級碳陽離子不如三級碳陽離子穩定，違背馬氏規則。",
            w2: "氯甲基環己烷（氯取代甲基上的氫）",
            w2Why: "烯類與 HCl 發生的是雙鍵親電加成，而非烷類甲基取代。",
            w3: "1,2-二氯-1-甲基環己烷",
            w3Why: "試劑為 HCl 而非 Cl₂，分子只引入 1 個氯原子與 1 個氫原子。"
          },
          {
            prompt: "將苯甲醛（C₆H₅CHO）與濃硝酸／濃硫酸進行單一硝化反應",
            ok: "間硝基苯甲醛（-CHO 含拉電子羰基，為間位導向基）",
            okWhy: "醛基 -CHO 的羰基碳帶部分正電荷，強烈拉電子去活化苯環並導向間位。",
            w1: "對硝基苯甲醛為主要產物",
            w1Why: "-CHO 屬去活化間位導向基，非鄰對位導向。",
            w2: "鄰硝基苯甲醛為唯一產物",
            w2Why: "鄰位與對位皆因中間體碳陽離子緊鄰帶正電的羰基碳而不穩定，故主產間位。",
            w3: "硝基直接加成於醛基雙鍵形成硝酸酯",
            w3Why: "混酸硝化產生 NO₂⁺ 親電試劑進攻芳香環行親電取代。"
          },
          {
            prompt: "將苯乙烯（C₆H₅-CH=CH₂）與 HBr（無過氧化物）進行親電加成",
            ok: "1-溴-1-苯乙烷（C₆H₅-CHBr-CH₃）",
            okWhy: "H⁺ 加於末端 CH₂ 形成受苯環共振極度穩定的『苄基碳陽離子（C₆H₅-CH⁺-CH₃）』，Br⁻ 接在 α 碳。",
            w1: "2-溴-1-苯乙烷（C₆H₅-CH₂-CH₂Br）",
            w1Why: "一級碳陽離子無法與苯環共軛共振，穩定度遠低於苄基碳陽離子。",
            w2: "對溴苯乙烯（苯環取代）",
            w2Why: "無路易斯酸催化劑時，烯鍵親電加成遠快於苯環取代。",
            w3: "乙苯（雙鍵還原）",
            w3Why: "HBr 加成引入溴原子，非催化氫化。"
          },
          {
            prompt: "將苯甲醚（C₆H₅OCH₃）與濃硝酸／濃硫酸進行單一硝化反應",
            ok: "鄰硝基苯甲醚與對硝基苯甲醚（-OCH₃ 具共振推電子活化，為鄰、對位導向基）",
            okWhy: "甲氧基氧上孤對電子可與苯環強烈共振給電子，大幅活化苯環並導向鄰、對位。",
            w1: "間硝基苯甲醚為主產物",
            w1Why: "-OCH₃ 為強鄰對位導向基而非間位導向。",
            w2: "苯環完全去活化無法進行硝化",
            w2Why: "共振推電子效應壓過氧的誘導拉電子，苯甲醚硝化速率遠快於純苯。",
            w3: "硝基甲烷與苯酚",
            w3Why: "硝化條件不會將醚鍵裂解成硝基甲烷。"
          },
          {
            prompt: "將苯磺酸（C₆H₅SO₃H）與 Br₂ / FeBr₃ 進行單一溴化反應",
            ok: "間溴苯磺酸（-SO₃H 為拉電子去活化之間位導向基）",
            okWhy: "磺酸基 -SO₃H 中硫原子帶高正電性，為強烈去活化之間位導向基。",
            w1: "鄰溴苯磺酸與對溴苯磺酸",
            w1Why: "-SO₃H 屬於間位導向基，非鄰對位導向。",
            w2: "1,3,5-三溴苯",
            w2Why: "去活化基使單溴化已不易進行，不會在單一溴化條件下變成三溴苯。",
            w3: "溴苯與硫酸（高溫水解脫磺酸）",
            w3Why: "脫磺化需要高溫稀酸水蒸氣，非無水 Br₂/FeBr₃ 條件。"
          },
          {
            prompt: "以苯為起始物合成「對硝基苯甲酸」，正確的合成步驟順序為何",
            ok: "先傅-克烷基化得甲苯 → 再混酸硝化（取對硝基甲苯） → 最後熱 KMnO₄ 氧化成對硝基苯甲酸",
            okWhy: "利用 -CH₃ 的鄰對位導向先將硝基引入對位，再將甲基氧化為羧基；若先氧化成苯甲酸再硝化會得到間位異構物。",
            w1: "先製得苯甲酸 → 再進行混酸硝化直接得對硝基苯甲酸",
            w1Why: "苯甲酸的 -COOH 為間位導向基，直接硝化主產『間硝基苯甲酸』而非對位。",
            w2: "先硝化得硝基苯 → 再進行傅-克烷基化得對硝基甲苯",
            w2Why: "硝基苯被強烈去活化，完全無法進行傅-克（Friedel-Crafts）烷基化反應。",
            w3: "直接將苯與二氧化碳及硝酸混合一步合成",
            w3Why: "苯不會直接與 CO₂ 反應生成苯甲酸。"
          },
          {
            prompt: "將 1-丁烯（CH₂=CHCH₂CH₃）與稀 H₂SO₄ 水溶液進行水合加成",
            ok: "2-丁醇（CH₃CH(OH)CH₂CH₃）",
            okWhy: "依馬氏規則，質子先加到 C1 形成較穩定的二級碳陽離子，水進攻 C2 得 2-丁醇。",
            w1: "1-丁醇（CH₂(OH)CH₂CH₂CH₃）",
            w1Why: "1-丁醇屬反馬氏產物，酸催化水合經碳陽離子不會以 1-丁醇為主。",
            w2: "丁醛（CH₃CH₂CH₂CHO）",
            w2Why: "烯類水合生成醇類而非醛類。",
            w3: "正丁烷",
            w3Why: "稀硫酸水合為加 H₂O，不是加 H₂ 還原。"
          },
          {
            prompt: "比較苯（I）、甲苯（II）與硝基苯（III）三者進行親電硝化反應的相對速率快慢",
            ok: "甲苯（II）> 苯（I）> 硝基苯（III）",
            okWhy: "-CH₃ 推電子活化苯環使親電取代變快；-NO₂ 強拉電子去活化苯環使親電取代極慢。",
            w1: "硝基苯（III）> 苯（I）> 甲苯（II）",
            w1Why: "活化與去活化趨勢完全顛倒。",
            w2: "三者皆含相同苯環，故硝化反應速率完全相等",
            w2Why: "既有取代基的推／拉電子效應會使親電取代速率相差數十至數百萬倍。",
            w3: "苯（I）> 甲苯（II）> 硝基苯（III）",
            w3Why: "甲苯具推電子甲基，反應速率約為純苯的 25 倍，快於純苯。"
          }
        ];

        var item = rxns[(v + s * 5) % rxns.length];
        var packed = packOptions(
          [
            { text: item.ok, reason: "正確原因：" + item.okWhy, isCorrect: true },
            { text: item.w1, reason: "錯誤原因：" + item.w1Why },
            { text: item.w2, reason: "錯誤原因：" + item.w2Why },
            { text: item.w3, reason: "錯誤原因：" + item.w3Why }
          ],
          v + 11 + s
        );

        return {
          id: makeId("g3-2-u1-gen3", v, s),
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "[超綱延伸] 參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u1-gen3",
          stem: "[超綱延伸] " + item.prompt + "，關於反應主要產物、合成策略或相對速率之判斷，下列何者正確？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：判斷反應所屬機構類型（苯環親電取代定位效應或烯類親電加成碳陽離子穩定度）。",
              "步驟 2：套用電子效應與穩定度原則：" + item.okWhy
            ],
            conceptBasis: "[超綱延伸] 苯環推電子基與鹵素為鄰對位導向、拉電子基為間位導向；烯類親電加成遵循馬氏規則經最穩定碳陽離子（3° > 2° > 1°）。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ==================== g3-2-u2 (3 generators) ====================
    {
      templateId: "g3-2-u2-gen1",
      unitId: "g3-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "DNA 雙股螺旋 Chargaff 鹼基配對比例計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var pctPool = [16, 18, 20, 22, 27, 29, 31, 34, 15, 19, 21, 23, 28, 32, 36, 17];
        var basePairs = [
          { given: "腺嘌呤（A）", pair: "胸腺嘧啶（T）", ask: "胞嘧啶（C）", askPair: "鳥嘌呤（G）", hbAsk: 3 },
          { given: "胸腺嘧啶（T）", pair: "腺嘌呤（A）", ask: "鳥嘌呤（G）", askPair: "胞嘧啶（C）", hbAsk: 3 },
          { given: "鳥嘌呤（G）", pair: "胞嘧啶（C）", ask: "腺嘌呤（A）", askPair: "胸腺嘧啶（T）", hbAsk: 2 },
          { given: "胞嘧啶（C）", pair: "鳥嘌呤（G）", ask: "胸腺嘧啶（T）", askPair: "腺嘌呤（A）", hbAsk: 2 }
        ];
        var p = pctPool[(v + s * 5) % pctPool.length];
        var bp = basePairs[(v + s) % basePairs.length];
        var ans = 50 - p;
        var d1 = p;
        var d2 = 100 - 2 * p;
        var d3 = 100 - p;

        var packed = packOptions(
          [
            {
              text: ans + "%（與" + bp.askPair + "以 " + bp.hbAsk + " 個氫鍵互補配對）",
              reason:
                "正確原因：依 Chargaff 定律 A=T、G=C，故 " +
                bp.given +
                " + " +
                bp.pair +
                " = " +
                2 * p +
                "%，剩餘 " +
                (100 - 2 * p) +
                "% 均分給 " +
                bp.ask +
                " 與 " +
                bp.askPair +
                "，各占 " +
                ans +
                "%（互補氫鍵數為 " +
                bp.hbAsk +
                "）。",
              isCorrect: true
            },
            {
              text: d1 + "%（與題目給定之" + bp.given + "比例相同）",
              reason:
                "錯誤原因：與" + bp.given + "等量的是其互補鹼基" + bp.pair + "（" + p + "%），而非" + bp.ask + "。"
            },
            {
              text: d2 + "%（由 100% 減去兩倍給定比例所得）",
              reason:
                "錯誤原因：100% - 2×" + p + "% = " + d2 + "% 是 " + bp.ask + " 與 " + bp.askPair + " 兩者的總和，忘記除以 2。"
            },
            {
              text: d3 + "%（由 100% 直接減去給定比例所得）",
              reason:
                "錯誤原因：只扣除了" + bp.given + "本身，既忘記扣除等量的互補鹼基" + bp.pair + "，也忘記將剩餘比例均分。"
            }
          ],
          v + 12 + s
        );

        return {
          id: makeId("g3-2-u2-gen1", v, s),
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u2-gen1",
          stem:
            "某雙股螺旋 DNA 分子經鹼基組成分析，測得" +
            bp.given +
            "占全部含氮鹼基總數的 " +
            p +
            "%。依 Chargaff 互補配對規律推算，此 DNA 分子中「" +
            bp.ask +
            "」占總鹼基數的百分比及其互補氫鍵數為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：雙股 DNA 滿足 A = T（2 個氫鍵）、G = C（3 個氫鍵），且 A + T + G + C = 100%。",
              "步驟 2：已知 " + bp.given + " = " + p + "%，故其互補鹼基 " + bp.pair + " = " + p + "%，兩者合計 " + 2 * p + "%。",
              "步驟 3：剩餘另一對互補鹼基合計 100% - " + 2 * p + "% = " + d2 + "%，平分後 " + bp.ask + " = " + ans + "%。"
            ],
            conceptBasis: "雙股 DNA 中 A = T（2 氫鍵）、G = C（3 氫鍵），因此 A + G = T + C = 50%，非互補鹼基比例為 (50 - p)%。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-2-u2-gen2",
      unitId: "g3-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "過渡金屬錯合物中心氧化數與配位數推算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var complexes = [
          { formula: "[Co(NH₃)₅Cl]Cl₂", metal: "Co", ox: 3, cn: 6, wrongOx: 2, wrongCn: 7, note: "內界 5 個單牙 NH₃ + 1 個單牙 Cl⁻（CN=6），共 3 個 Cl⁻（氧化數 +3）" },
          { formula: "[Cr(en)₂Cl₂]Cl", metal: "Cr", ox: 3, cn: 6, wrongOx: 2, wrongCn: 4, note: "en 為雙牙中性配位基，CN = 2×2 + 2 = 6；3 個 Cl⁻ 使 Cr 為 +3" },
          { formula: "K₃[Fe(CN)₆]", metal: "Fe", ox: 3, cn: 6, wrongOx: 2, wrongCn: 9, note: "3 個 K⁺(+3) 與 6 個 CN⁻(-6) 平衡得 Fe 為 +3，CN = 6" },
          { formula: "K₄[Fe(CN)₆]", metal: "Fe", ox: 2, cn: 6, wrongOx: 4, wrongCn: 10, note: "4 個 K⁺(+4) 與 6 個 CN⁻(-6) 平衡得 Fe 為 +2，CN = 6" },
          { formula: "[Co(en)₃]Cl₃", metal: "Co", ox: 3, cn: 6, wrongOx: 0, wrongCn: 3, note: "3 個雙牙中性 en 使 CN = 3×2 = 6，外界 3 個 Cl⁻ 使 Co 為 +3" },
          { formula: "[Cu(NH₃)₄]SO₄", metal: "Cu", ox: 2, cn: 4, wrongOx: 4, wrongCn: 5, note: "4 個單牙中性 NH₃ 使 CN = 4，外界 SO₄²⁻(-2) 使 Cu 為 +2" },
          { formula: "[Pt(NH₃)₂Cl₄]", metal: "Pt", ox: 4, cn: 6, wrongOx: 2, wrongCn: 4, note: "2 個 NH₃ + 4 個 Cl⁻ 使 CN = 6，4 個 Cl⁻(-4) 使 Pt 為 +4" },
          { formula: "Na₂[Zn(OH)₄]", metal: "Zn", ox: 2, cn: 4, wrongOx: 4, wrongCn: 6, note: "2 個 Na⁺(+2) 與 4 個 OH⁻(-4) 使 Zn 為 +2，CN = 4" },
          { formula: "K₃[Fe(C₂O₄)₃]", metal: "Fe", ox: 3, cn: 6, wrongOx: 6, wrongCn: 3, note: "草酸根 C₂O₄²⁻ 為雙牙(-2)，CN = 3×2 = 6；3(+1) + x + 3(-2) = 0 ⇒ Fe 為 +3" },
          { formula: "[Cr(H₂O)₄Cl₂]Cl", metal: "Cr", ox: 3, cn: 6, wrongOx: 1, wrongCn: 7, note: "內界 4 個 H₂O + 2 個 Cl⁻ 得 CN = 6；內外界共 3 個 Cl⁻ 使 Cr 為 +3" },
          { formula: "[Ag(NH₃)₂]Cl", metal: "Ag", ox: 1, cn: 2, wrongOx: 3, wrongCn: 3, note: "內界 2 個單牙 NH₃ 使 CN = 2；外界 1 個 Cl⁻ 使 Ag 為 +1" },
          { formula: "Na₃[Ag(S₂O₃)₂]", metal: "Ag", ox: 1, cn: 2, wrongOx: 3, wrongCn: 5, note: "3 個 Na⁺(+3) 與 2 個單牙 S₂O₃²⁻(-4) 使 Ag 為 +1，CN = 2" },
          { formula: "[Ni(en)₂(H₂O)₂]Cl₂", metal: "Ni", ox: 2, cn: 6, wrongOx: 4, wrongCn: 4, note: "2 個雙牙 en + 2 個單牙 H₂O 使 CN = 2×2 + 2 = 6；外界 2 Cl⁻ 使 Ni 為 +2" },
          { formula: "[Pt(en)Cl₂]", metal: "Pt", ox: 2, cn: 4, wrongOx: 4, wrongCn: 3, note: "1 個雙牙中性 en + 2 個 Cl⁻ 使 CN = 2 + 2 = 4，Pt 為 +2" },
          { formula: "K₂[PtCl₆]", metal: "Pt", ox: 4, cn: 6, wrongOx: 2, wrongCn: 8, note: "2 個 K⁺(+2) 與 6 個 Cl⁻(-6) 使 Pt 為 +4，CN = 6" },
          { formula: "[Co(NH₃)₃(NO₂)₃]", metal: "Co", ox: 3, cn: 6, wrongOx: 0, wrongCn: 3, note: "3 個中性 NH₃ + 3 個單牙 NO₂⁻(-1) 使 CN = 6，Co 為 +3" }
        ];

        var item = complexes[(v + s * 5) % complexes.length];
        function fmtOx(n) {
          return n === 0 ? "0" : "+" + n;
        }

        var packed = packOptions(
          [
            {
              text: "氧化數 = " + fmtOx(item.ox) + "，配位數 = " + item.cn,
              reason: "正確原因：" + item.note + "。",
              isCorrect: true
            },
            {
              text: "氧化數 = " + fmtOx(item.ox) + "，配位數 = " + item.wrongCn,
              reason:
                "錯誤原因：中心金屬氧化數計算正確，但配位數計算失誤（誤把雙牙配位基當單牙計算，或誤將方括號外之游離離子計入配位數）。"
            },
            {
              text: "氧化數 = " + fmtOx(item.wrongOx) + "，配位數 = " + item.cn,
              reason:
                "錯誤原因：配位數正確為 " + item.cn + "，但計算氧化數時未正確平衡外界平衡離子或配位基的電荷總和。"
            },
            {
              text: "氧化數 = " + fmtOx(item.wrongOx) + "，配位數 = " + item.wrongCn,
              reason:
                "錯誤原因：中心金屬氧化數與配位數皆有誤；須區分方括號內配位鍵總數（含多牙牙數）與整體化合物電中性。"
            }
          ],
          v + 13 + s
        );

        return {
          id: makeId("g3-2-u2-gen2", v, s),
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u2-gen2",
          stem:
            "已知過渡金屬錯合物的化學式為 " +
            item.formula +
            "（方括號內為錯離子內界，en 代表雙牙中性配位基乙二胺，C₂O₄²⁻ 為雙牙草酸根）。則此錯合物中中心金屬「" +
            item.metal +
            "」的氧化數與配位數依序為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：由整分子電中性列出電荷平衡式，解出中心金屬 " + item.metal + " 之氧化數為 " + fmtOx(item.ox) + "。",
              "步驟 2：僅統計方括號內所有配位基提供的配位原子總數（單牙×1、雙牙 en 或 C₂O₄²⁻ ×2），得配位數 = " + item.cn + "。",
              "步驟 3：核對要點：" + item.note + "。"
            ],
            conceptBasis: "錯合物配位數僅計算內界總配位鍵數（雙牙配位基每個計 2）；氧化數則需連同內界配位基與外界離子一併電中性結算。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-2-u2-gen3",
      unitId: "g3-2-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 晶體場理論 d 電子數與 d-d 躍遷呈色判別",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var ions = [
          { formula: "[Ti(H₂O)₆]³⁺", metal: "Ti", z: 22, q: 3, colored: true },
          { formula: "[V(H₂O)₆]³⁺", metal: "V", z: 23, q: 3, colored: true },
          { formula: "[Cr(H₂O)₆]³⁺", metal: "Cr", z: 24, q: 3, colored: true },
          { formula: "[Mn(H₂O)₆]²⁺", metal: "Mn", z: 25, q: 2, colored: true },
          { formula: "[Fe(H₂O)₆]³⁺", metal: "Fe", z: 26, q: 3, colored: true },
          { formula: "[Fe(CN)₆]⁴⁻", metal: "Fe", z: 26, q: 2, colored: true },
          { formula: "[Co(NH₃)₆]³⁺", metal: "Co", z: 27, q: 3, colored: true },
          { formula: "[Ni(H₂O)₆]²⁺", metal: "Ni", z: 28, q: 2, colored: true },
          { formula: "[Cu(H₂O)₆]²⁺", metal: "Cu", z: 29, q: 2, colored: true },
          { formula: "[Zn(H₂O)₆]²⁺", metal: "Zn", z: 30, q: 2, colored: false },
          { formula: "[Sc(H₂O)₆]³⁺", metal: "Sc", z: 21, q: 3, colored: false },
          { formula: "[Ti(H₂O)₆]⁴⁺", metal: "Ti", z: 22, q: 4, colored: false },
          { formula: "[Cu(NH₃)₂]⁺", metal: "Cu", z: 29, q: 1, colored: false },
          { formula: "[Cr(NH₃)₆]²⁺", metal: "Cr", z: 24, q: 2, colored: true },
          { formula: "[Co(H₂O)₆]²⁺", metal: "Co", z: 27, q: 2, colored: true },
          { formula: "[Fe(CN)₆]³⁻", metal: "Fe", z: 26, q: 3, colored: true }
        ];

        var item = ions[(v + s * 5) % ions.length];
        var dCount = item.z - 18 - item.q;
        var colorText = item.colored ? "可發生 d-d 躍遷而具顏色" : "無法發生 d-d 躍遷（通常呈無色）";
        var wrongColorText = item.colored ? "無法發生 d-d 躍遷（通常呈無色）" : "可發生 d-d 躍遷而具顏色";

        var dWrong1 = dCount >= 2 ? dCount - 2 : dCount + 2;
        var dWrong2 = dCount <= 8 ? dCount + 1 : dCount - 1;

        var packed = packOptions(
          [
            {
              text: "中心離子為 3d" + dCount + "，" + colorText,
              reason:
                "正確原因：" +
                item.metal +
                "（Z = " +
                item.z +
                "）形成 +" +
                item.q +
                " 價離子先失去 4s 電子，剩餘 3d 電子數 = (" +
                item.z +
                " - 18) - " +
                item.q +
                " = " +
                dCount +
                "；" +
                (item.colored
                  ? "屬未填滿之 3d¹～3d⁹ 組態，可吸收可見光行 d-d 躍遷呈色。"
                  : "屬 3d" + dCount + "（全空或全滿），無可行 d-d 躍遷通道故呈無色。"),
              isCorrect: true
            },
            {
              text: "中心離子為 3d" + dCount + "，" + wrongColorText,
              reason:
                "錯誤原因：3d 電子數（3d" +
                dCount +
                "）計算正確，但 d-d 躍遷呈色條件判別錯誤（僅 3d¹～3d⁹ 可發生 d-d 躍遷，3d⁰ 與 3d¹⁰ 均無法 d-d 躍遷）。"
            },
            {
              text: "中心離子為 3d" + dWrong1 + "4s²，" + colorText,
              reason:
                "錯誤原因：誤以為過渡金屬離子化先失去 3d 電子而保留 4s²；實際上第一列過渡金屬陽離子必定優先失去最外層 4s 電子。"
            },
            {
              text: "中心離子為 3d" + dWrong2 + "，" + colorText,
              reason:
                "錯誤原因：中心金屬氧化態或總價電子數（Z - 18）計算偏差 1 個電子，得出錯誤的 3d" + dWrong2 + "。"
            }
          ],
          v + 14 + s
        );

        return {
          id: makeId("g3-2-u2-gen3", v, s),
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "[超綱延伸] 參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u2-gen3",
          stem:
            "[超綱延伸] 依晶體場理論，過渡金屬錯離子水溶液常因 3d 軌域分裂產生 d-d 電子躍遷而呈現互補色。已知中心金屬 " +
            item.metal +
            " 的原子序 Z = " +
            item.z +
            "，試推算錯離子 " +
            item.formula +
            " 中中心離子的 3d 電子數並判斷其是否可發生 d-d 躍遷呈色？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：由錯離子總電荷與配位基電荷（H₂O/NH₃ 為 0，CN⁻ 為 -1）求得中心 " + item.metal + " 氧化態為 +" + item.q + "。",
              "步驟 2：第一列過渡金屬（Ar 核心 18 電子）形成陽離子時優先失去 4s 電子，故價層 3d 電子數 = (Z - 18) - 氧化數 = (" +
                item.z +
                " - 18) - " +
                item.q +
                " = " +
                dCount +
                "（組態 [Ar]3d" +
                dCount +
                "）。",
              "步驟 3：判斷 d-d 躍遷：當 1 ≤ d 電子數 ≤ 9 時具未填滿 d 軌域可發生 d-d 躍遷呈色；若為 3d⁰ 或 3d¹⁰ 則無 d-d 躍遷，通常無色。"
            ],
            conceptBasis: "[超綱延伸] 第一列過渡金屬陽離子 3d 電子數 = (Z - 18) - 價數（先失 4s）；3d¹～3d⁹ 可行 d-d 躍遷呈色，3d⁰/3d¹⁰ 無色。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ==================== g3-2-u3 (3 generators) ====================
    {
      templateId: "g3-2-u3-gen1",
      unitId: "g3-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "綠色化學原子經濟百分率計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var rxns = [
          { eq: "C₂H₅OH(46) → C₂H₄(28) + H₂O(18)", target: "乙烯 C₂H₄", mT: 28, mR: 46, mSingle: 18, note: "乙醇脫水（副產物水）" },
          { eq: "C₆H₆(78) + HNO₃(63) → C₆H₅NO₂(123) + H₂O(18)", target: "硝基苯 C₆H₅NO₂", mT: 123, mR: 141, mSingle: 78, note: "苯硝化反應" },
          { eq: "C₇H₆O₃(138) + C₄H₆O₃(102) → C₉H₈O₄(180) + CH₃COOH(60)", target: "阿斯匹靈 C₉H₈O₄", mT: 180, mR: 240, mSingle: 138, note: "柳酸與乙酸酐合成阿斯匹靈" },
          { eq: "CaCO₃(100) → CaO(56) + CO₂(44)", target: "氧化鈣 CaO", mT: 56, mR: 100, mSingle: 44, note: "石灰石煅燒" },
          { eq: "CH₃COOH(60) + C₂H₅OH(46) → CH₃COOC₂H₅(88) + H₂O(18)", target: "乙酸乙酯", mT: 88, mR: 106, mSingle: 60, note: "乙酸與乙醇酯化" },
          { eq: "C₃H₇Br(123) + NaOH(40) → C₃H₆(42) + NaBr(103) + H₂O(18)", target: "丙烯 C₃H₆", mT: 42, mR: 163, mSingle: 123, note: "溴丙烷鹼性消去" },
          { eq: "C₃H₇OH(60) → C₃H₆(42) + H₂O(18)", target: "丙烯 C₃H₆", mT: 42, mR: 60, mSingle: 18, note: "丙醇酸催化脫水" },
          { eq: "Fe₂O₃(160) + 3 CO(84) → 2 Fe(112) + 3 CO₂(132)", target: "鐵 Fe（2 mol）", mT: 112, mR: 244, mSingle: 160, note: "高爐煉鐵還原" },
          { eq: "CO₂(44) + 3 H₂(6) → CH₃OH(32) + H₂O(18)", target: "綠色甲醇 CH₃OH", mT: 32, mR: 50, mSingle: 44, note: "碳捕捉加氫合成甲醇" },
          { eq: "C₆H₁₂O₆(180) → 2 C₂H₅OH(92) + 2 CO₂(88)", target: "生質乙醇（2 mol）", mT: 92, mR: 180, mSingle: 88, note: "葡萄糖發酵製乙醇" },
          { eq: "CH₄(16) + H₂O(18) → CO(28) + 3 H₂(6)", target: "氫氣 H₂（3 mol）", mT: 6, mR: 34, mSingle: 16, note: "天然氣蒸汽重組製氫" },
          { eq: "2 C₂H₄(56) + O₂(32) → 2 C₂H₄O(88)", target: "環氧乙烷（2 mol）", mT: 88, mR: 88, mSingle: 56, note: "乙烯銀催化直接環氧化" },
          { eq: "C₆H₆(78) + Br₂(160) → C₆H₅Br(157) + HBr(81)", target: "溴苯 C₆H₅Br", mT: 157, mR: 238, mSingle: 160, note: "苯催化溴化" },
          { eq: "TiCl₄(190) + 2 Mg(48.6) → Ti(48) + 2 MgCl₂(190.6)", target: "鈦金屬 Ti", mT: 48, mR: 238.6, mSingle: 190, note: "克羅爾法煉鈦" },
          { eq: "C₄H₉OH(74) + HBr(81) → C₄H₉Br(137) + H₂O(18)", target: "1-溴丁烷", mT: 137, mR: 155, mSingle: 74, note: "丁醇溴代反應" },
          { eq: "SiO₂(60) + 2 C(24) → Si(28) + 2 CO(56)", target: "粗矽 Si", mT: 28, mR: 84, mSingle: 60, note: "石英砂碳熱還原製粗矽" }
        ];

        var item = rxns[(v + s * 5) % rxns.length];
        var aeCorrect = (item.mT / item.mR) * 100;
        var aeByproduct, aeOmit, aeHalf, rBy, rOmit, rHalf;
        if (aeCorrect > 99.5) {
          aeByproduct = (item.mSingle / item.mR) * 100;
          aeOmit = 50.0;
          aeHalf = 100 - aeByproduct;
          rBy = "錯誤原因：誤將主要單一反應物的質量占比（" + item.mSingle + " / " + item.mR + " ≈ " + fmtNum(aeByproduct, 1) + "%）當作目標產物原子經濟；加成反應無副產物，原子經濟為 100.0%。";
          rOmit = "錯誤原因：誤以反應物與產物物種個數比（兩種反應物合成一種產物）計算為 50.0%，原子經濟應按莫耳質量計算。";
          rHalf = "錯誤原因：誤將另一反應物氧氣的質量占比當作原子經濟，忽略所有反應物原子全數進入產物。";
        } else {
          aeByproduct = 100 - aeCorrect;
          if (Math.abs(aeByproduct - aeCorrect) < 2.0) {
            aeByproduct = aeCorrect + 12.5;
          }
          aeOmit = (item.mT / item.mSingle) * 100;
          if (aeOmit > 99.5 || Math.abs(aeOmit - aeCorrect) < 2.0 || Math.abs(aeOmit - aeByproduct) < 2.0) {
            aeOmit = Math.min(96.5, aeCorrect * 0.5);
          }
          aeHalf = aeCorrect >= 50 ? aeCorrect - 15.0 : aeCorrect + 20.0;
          if (Math.abs(aeHalf - aeByproduct) < 2.0 || Math.abs(aeHalf - aeOmit) < 2.0) {
            aeHalf = aeCorrect >= 40 ? aeCorrect - 22.0 : aeCorrect + 28.0;
          }
          rBy = "錯誤原因：誤將『副產物』的莫耳質量占比（100% - 原子經濟）當作目標產物原子經濟。";
          rOmit = "錯誤原因：計算分母時漏計另一計量反應物質量（或錯算化學計量係數），違反原子經濟全反應物分母定義。";
          rHalf = "錯誤原因：目標產物莫耳質量或總反應物莫耳質量加總失誤（正確比值為 " + item.mT + " / " + item.mR + " = " + fmtNum(aeCorrect, 1) + "%）。";
        }

        var packed = packOptions(
          [
            {
              text: fmtNum(aeCorrect, 1) + "%",
              reason:
                "正確原因：原子經濟 = (目標產物總莫耳質量 " +
                item.mT +
                " / 所有反應物總莫耳質量 " +
                item.mR +
                ") × 100% = " +
                fmtNum(aeCorrect, 1) +
                "%。",
              isCorrect: true
            },
            { text: fmtNum(aeByproduct, 1) + "%", reason: rBy },
            { text: fmtNum(aeOmit, 1) + "%", reason: rOmit },
            { text: fmtNum(aeHalf, 1) + "%", reason: rHalf }
          ],
          v + 15 + s
        );

        return {
          id: makeId("g3-2-u3-gen1", v, s),
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u3-gen1",
          stem:
            "已知「" +
            item.note +
            "」的平衡化學方程式及各物種總莫耳質量（括號內單位為 g/mol）如下：" +
            item.eq +
            "。若以「" +
            item.target +
            "」為唯一目標產物（催化劑不計入），則此反應的理論原子經濟百分率約為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：計算所有反應物依計量係數加權的總莫耳質量 = " + item.mR + " g/mol。",
              "步驟 2：確認目標產物（" + item.target + "）依係數加權之總莫耳質量 = " + item.mT + " g/mol。",
              "步驟 3：代入原子經濟公式：(" + item.mT + " / " + item.mR + ") × 100% ≈ " + fmtNum(aeCorrect, 1) + "%。"
            ],
            conceptBasis: "綠色化學原子經濟(%) = (目標產物莫耳質量總和 / 所有反應物莫耳質量總和) × 100%，務必納入平衡係數。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-2-u3-gen2",
      unitId: "g3-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "燃料電池與化學電源理論電量（Ah）估算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var fuels = [
          { name: "氫氣（H₂，PEMFC 燃料電池）", M: 2.0, z: 2, eq: "H₂ → 2 H⁺ + 2 e⁻" },
          { name: "甲醇（CH₃OH，直接甲醇燃料電池）", M: 32.0, z: 6, eq: "CH₃OH + H₂O → CO₂ + 6 H⁺ + 6 e⁻" },
          { name: "甲酸（HCOOH，直接甲酸燃料電池）", M: 46.0, z: 2, eq: "HCOOH → CO₂ + 2 H⁺ + 2 e⁻" },
          { name: "金屬鋅（Zn，鋅空氣電池陽極）", M: 65.4, z: 2, eq: "Zn → Zn²⁺ + 2 e⁻" },
          { name: "金屬鋁（Al，鋁空氣電池陽極）", M: 27.0, z: 3, eq: "Al → Al³⁺ + 3 e⁻" },
          { name: "金屬鋰（Li，鋰電池陽極活性物）", M: 6.94, z: 1, eq: "Li → Li⁺ + e⁻" },
          { name: "乙醇（C₂H₅OH，直接乙醇燃料電池）", M: 46.0, z: 12, eq: "C₂H₅OH + 3 H₂O → 2 CO₂ + 12 H⁺ + 12 e⁻" },
          { name: "金屬鎂（Mg，鎂空氣電池陽極）", M: 24.3, z: 2, eq: "Mg → Mg²⁺ + 2 e⁻" }
        ];
        var massPool = [10, 20, 25, 40, 50, 15, 30, 60];
        var f = fuels[v % fuels.length];
        var mass = massPool[(v + s * 3) % massPool.length];

        var molFuel = mass / f.M;
        var molE = molFuel * f.z;
        var qCoulomb = molE * 96500;
        var qAh = qCoulomb / 3600;

        var d1, d2, d3, r1, r2, r3;
        if (f.z > 1) {
          d1 = qAh / f.z;
          d2 = qAh * 2;
          d3 = qCoulomb / 60;
          r1 = "錯誤原因：換算電子莫耳數時漏乘每莫耳燃料轉移電子數 z = " + f.z + "，使電量低估為正確值的 1/" + f.z + "。";
          r2 = "錯誤原因：將轉移電子數重複乘以 2，高估電量為正確值的兩倍。";
          r3 = "錯誤原因：將庫侖（C）換算為安培小時（Ah）時誤除以 60（分鐘）而非 3600（秒），導致結果高估 60 倍。";
        } else {
          d1 = qAh * 2;
          d2 = qAh * 0.5;
          d3 = qCoulomb / 60;
          r1 = "錯誤原因：誤將鋰氧化轉移電子數當成 2（實際 Li → Li⁺ + e⁻ 僅轉移 1 e⁻），使結果高估兩倍。";
          r2 = "錯誤原因：計算莫耳電量時多除以 2，結果僅為正確值的一半。";
          r3 = "錯誤原因：將庫侖（C）換算為安培小時（Ah）時誤除以 60 而非 3600，高估 60 倍。";
        }

        var packed = packOptions(
          [
            {
              text: fmtNum(qAh, 1) + " Ah",
              reason:
                "正確原因：n(燃料) = " +
                mass +
                "/" +
                f.M +
                " = " +
                fmtNum(molFuel, 3) +
                " mol ⇒ n(e⁻) = " +
                fmtNum(molE, 3) +
                " mol ⇒ Q = " +
                fmtNum(molE, 3) +
                " × 96500 / 3600 ≈ " +
                fmtNum(qAh, 1) +
                " Ah。",
              isCorrect: true
            },
            { text: fmtNum(d1, 1) + " Ah", reason: r1 },
            { text: fmtNum(d2, 1) + " Ah", reason: r2 },
            { text: fmtNum(d3, 1) + " Ah", reason: r3 }
          ],
          v + 16 + s
        );

        return {
          id: makeId("g3-2-u3-gen2", v, s),
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u3-gen2",
          stem:
            "某電化學電源以「" +
            f.name +
            "」（莫耳質量 M = " +
            f.M +
            " g/mol）為陽極活性物質，其完全氧化半反應為：" +
            f.eq +
            "。若完全消耗 " +
            mass +
            " g 此物質（設電化學轉換效率 100%，F = 96500 C/mol，1 Ah = 3600 C），理論上可釋放的總電量最接近下列何者？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：計算活性物質莫耳數 n = " + mass + " / " + f.M + " ≈ " + fmtNum(molFuel, 3) + " mol。",
              "步驟 2：依半反應每莫耳轉移電子數 z = " + f.z + "，得總電子莫耳數 n(e⁻) = " + fmtNum(molFuel, 3) + " × " + f.z + " ≈ " + fmtNum(molE, 3) + " mol。",
              "步驟 3：換算理論電量 Q = n(e⁻) × F = " + fmtSci(qCoulomb, 3) + " C，再除以 3600 C/Ah 得 " + fmtNum(qAh, 1) + " Ah。"
            ],
            conceptBasis: "電池理論電量 Q(Ah) = (m / M) × z × (96500 / 3600) ≈ (m / M) × z × 26.8 Ah。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "g3-2-u3-gen3",
      unitId: "g3-2-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 奈米粒子切割比表面積（S/V）倍數與顆粒數推算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var bulkPool = [
          { label: "1.0 cm", nm: 1e7 },
          { label: "1.0 mm", nm: 1e6 },
          { label: "0.10 mm（100 μm）", nm: 1e5 },
          { label: "10 μm", nm: 1e4 }
        ];
        var nanoPool = [10, 20, 25, 50, 4, 5, 8, 100];
        var bulk = bulkPool[(v + s) % bulkPool.length];
        var nanoNm = nanoPool[(v + s * 3) % nanoPool.length];

        var k = bulk.nm / nanoNm;
        var nCubes = Math.pow(k, 3);
        var dWrong2 = Math.pow(k, 2);
        var dWrong3 = nCubes;
        var dWrongUnit = k / 10;

        var packed = packOptions(
          [
            {
              text: "奈米顆粒數為 " + fmtSci(nCubes, 2) + " 顆；總表面積（與比表面積 S/V）增為原來的 " + fmtSci(k, 2) + " 倍",
              reason:
                "正確原因：邊長縮小倍數 k = " +
                fmtSci(bulk.nm, 1) +
                " nm / " +
                nanoNm +
                " nm = " +
                fmtSci(k, 2) +
                "；體積守恆下顆粒數 N = k³ = " +
                fmtSci(nCubes, 2) +
                "，而總表面積 = N × (原面積 / k²) = k 倍（與比表面積 S/V = 6/L 同步增為 k 倍）。",
              isCorrect: true
            },
            {
              text: "奈米顆粒數為 " + fmtSci(nCubes, 2) + " 顆；總表面積（與比表面積 S/V）增為原來的 " + fmtSci(dWrong2, 2) + " 倍",
              reason:
                "錯誤原因：誤以為總表面積與邊長縮小倍數呈平方關係（k² 倍），忽略體積固定時總表面積僅與 1/L 成一次正比（k 倍）。"
            },
            {
              text: "奈米顆粒數為 " + fmtSci(nCubes, 2) + " 顆；總表面積（與比表面積 S/V）增為原來的 " + fmtSci(dWrong3, 2) + " 倍",
              reason:
                "錯誤原因：誤將總表面積增加倍數直接等同於顆粒個數（k³ 倍），忘記每顆微小立方體的表面積也同步縮小為原來的 1/k²。"
            },
            {
              text: "奈米顆粒數為 " + fmtSci(nCubes / 1000, 2) + " 顆；總表面積（與比表面積 S/V）增為原來的 " + fmtSci(dWrongUnit, 2) + " 倍",
              reason:
                "錯誤原因：長度單位換算（1 cm = 10⁷ nm、1 mm = 10⁶ nm、1 μm = 10³ nm）少算一個數量級（差 10 倍），導致 k 縮小 10 倍、N 縮小 1000 倍。"
            }
          ],
          v + 17 + s
        );

        return {
          id: makeId("g3-2-u3-gen3", v, s),
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "[超綱延伸] 參數化演練",
          questionType: "parametric",
          templateId: "g3-2-u3-gen3",
          stem:
            "[超綱延伸] 奈米催化劑因表面原子比例暴增而大幅提升反應活性（同時在半導體奈米晶亦伴隨量子侷限效應）。現將一塊邊長為 " +
            bulk.label +
            " 的實心立方體塊狀觸媒，在總體積不變下均勻切割為邊長 " +
            nanoNm +
            " nm 的正立方體奈米粒子，則切割後可得多少顆奈米粒子？且總表面積（亦即比表面積 S/V）增為原來的幾倍？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "步驟 1：統一單位為奈米（nm）：原邊長 L₁ = " + bulk.label + " = " + fmtSci(bulk.nm, 1) + " nm，切割後邊長 L₂ = " + nanoNm + " nm。",
              "步驟 2：計算邊長縮小倍數 k = L₁ / L₂ = " + fmtSci(bulk.nm, 1) + " / " + nanoNm + " = " + fmtSci(k, 2) + "。",
              "步驟 3：由體積守恆，顆粒總數 N = (L₁ / L₂)³ = k³ = " + fmtSci(nCubes, 2) + " 顆。",
              "步驟 4：單顆表面積為 6L₂² = 6L₁² / k²，故總表面積 S總 = N × (6L₁² / k²) = k × (6L₁²)，即總表面積與比表面積（S/V = 6/L）皆精確增為原來的 k = " + fmtSci(k, 2) + " 倍。"
            ],
            conceptBasis: "[超綱延伸] 相同總體積下將邊長縮小為 1/k，顆粒數暴增為 k³ 倍，而總表面積與比表面積（S/V ∝ 1/L）均增為 k 倍。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    }
  ];

  window.CHEM_EXTRA_G3 = {
    gradeId: "g3",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
