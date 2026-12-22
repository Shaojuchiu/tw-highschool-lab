// 台灣高中生物全年級互動學習網 — 高二（選修生物 I & II）5 倍混合擴充題庫
// 包含 6 單元 × 6 題精選分科素養靜態題（共 36 題，A/B/C/D 各 9 題）＋ 18 組確定性參數化計算題產生器（每組預設 8 題）
// 嚴格採用全域掛載（window.BIO_EXTRA_G2），無 ES Module，完全相容本機 file:// 開啟
(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function fmt(num, digits) {
    var v = Number(num);
    if (!isFinite(v)) throw new Error("Non-finite value in bio g2 generator");
    if (digits === 0) return String(Math.round(v));
    var out = v.toFixed(digits);
    return Number(out) === 0 ? (0).toFixed(digits) : out;
  }

  function fmtSigned(num, digits) {
    var v = Number(num);
    if (!isFinite(v)) throw new Error("Non-finite value in bio g2 generator");
    var absStr = digits === 0 ? String(Math.round(Math.abs(v))) : Math.abs(v).toFixed(digits);
    if (Number(absStr) === 0) return "0";
    return (v > 0 ? "+" : "-") + absStr;
  }

  function packQuestion(cfg) {
    var v = Number(cfg.variantIndex) || 0;
    var s = Number(cfg.seedOffset) || 0;
    var items = [
      { text: String(cfg.correct.text), reason: String(cfg.correct.reason), isCorrect: true },
      { text: String(cfg.distractors[0].text), reason: String(cfg.distractors[0].reason), isCorrect: false },
      { text: String(cfg.distractors[1].text), reason: String(cfg.distractors[1].reason), isCorrect: false },
      { text: String(cfg.distractors[2].text), reason: String(cfg.distractors[2].reason), isCorrect: false }
    ];

    var seen = {};
    for (var k = 0; k < 4; k++) {
      if (seen[items[k].text]) {
        throw new Error("Duplicate option in " + cfg.templateId + " v=" + v + ": " + items[k].text);
      }
      seen[items[k].text] = true;
    }

    var salt = cfg.salt || 0;
    var ansPos = (v + s + salt) % 4;
    var perms = [
      [1, 2, 3],
      [2, 3, 1],
      [3, 1, 2],
      [1, 3, 2],
      [2, 1, 3],
      [3, 2, 1]
    ];
    var dOrder = perms[(v + s * 3 + salt) % 6];

    var arranged = new Array(4);
    arranged[ansPos] = items[0];
    var di = 0;
    for (var i = 0; i < 4; i++) {
      if (i !== ansPos) {
        arranged[i] = items[dOrder[di++]];
      }
    }

    var options = [];
    var optionAnalysis = {};
    for (var j = 0; j < 4; j++) {
      var lbl = LABELS[j];
      options.push({ label: lbl, text: arranged[j].text });
      optionAnalysis[lbl] = arranged[j].reason;
    }

    return {
      id: cfg.templateId + "-v" + (v + 1) + (s ? "-r" + s : ""),
      templateId: cfg.templateId,
      unitId: cfg.unitId,
      questionType: "parametric",
      difficulty: cfg.difficulty,
      isExtended: Boolean(cfg.isExtended),
      sourceTag: cfg.isExtended ? "[超綱延伸] 參數化演練" : "參數化演練",
      stem: cfg.stem,
      options: options,
      answer: LABELS[ansPos],
      explanation: {
        steps: cfg.steps,
        conceptBasis: cfg.conceptBasis,
        optionAnalysis: optionAnalysis
      }
    };
  }

  var staticByUnit = {
    // ==================== b2-1-u1 (6 題: A, B, C, D, A, B) ====================
    "b2-1-u1": [
      {
        id: "bio-b2-1-u1-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗素養",
        stem: "某研究員將溫泉嗜熱菌的 DNA 聚合酶（最適溫度 75°C）與人體唾液澱粉酶（最適溫度 37°C）分別置於 70°C 水浴加熱 20 分鐘後，再一同冷卻至 37°C 進行催化測試。結果最可能為何？",
        options: [
          { label: "A", text: "嗜熱菌聚合酶保有活性但反應偏慢，唾液澱粉酶則因高溫變性而完全失活" },
          { label: "B", text: "兩者皆因 70°C 高溫而永久變性，冷卻至 37°C 後均無活性" },
          { label: "C", text: "冷卻至 37°C 後唾液澱粉酶立即恢復全部活性，嗜熱菌聚合酶反而變性" },
          { label: "D", text: "兩者在 37°C 下皆展現最高催化速率" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：70°C 遠高於人體唾液澱粉酶的最適溫度（37°C），會破壞其氫鍵與三度空間結構造成不可逆變性。",
            "步驟 2：70°C 未超過嗜熱菌聚合酶耐受極限，冷卻至 37°C 僅降低分子動能使速率變慢但不變性。"
          ],
          conceptBasis: "高溫超過耐受極限導致不可逆變性；低於最適溫度僅暫時抑活而不變性。",
          optionAnalysis: {
            A: "正確原因：唾液澱粉酶於 70°C 不可逆變性，嗜熱菌聚合酶則於 37°C 保持結構但速率較慢。",
            B: "錯誤原因：嗜熱菌聚合酶最適溫度達 75°C，70°C 不會使其變性。",
            C: "錯誤原因：高溫變性為不可逆，降溫無法讓唾液澱粉酶恢復活性。",
            D: "錯誤原因：嗜熱菌聚合酶在 37°C 低於其最適溫度 75°C，速率非最高。"
          }
        }
      },
      {
        id: "bio-b2-1-u1-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "人體代謝途徑中，蘇胺酸經五步酵素反應合成異白胺酸；當細胞內異白胺酸濃度累積過高時，異白胺酸會直接結合於第一個酵素（蘇胺酸去胺酶）的異位點使其暫時失活。此調控機制的生理意義為何？",
        options: [
          { label: "A", text: "屬於正回饋放大機制，可促使細胞無限量囤積異白胺酸" },
          { label: "B", text: "屬於異位回饋抑制，可在終產物充足時即時關閉途徑首步酵素，避免浪費能量與中間產物堆積" },
          { label: "C", text: "屬於不可逆共價破壞，往後細胞必須重新合成新的基因才能再產異白胺酸" },
          { label: "D", text: "異白胺酸與蘇胺酸結構相同，藉競爭活性位加速蘇胺酸分解" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：終產物結合途徑首個酵素的異位點抑制活性，為典型負回饋（回饋抑制）。",
            "步驟 2：當終產物被消耗、濃度下降後，異白胺酸脫離異位點，酵素即恢復活性。"
          ],
          conceptBasis: "異位回饋抑制屬可逆調控，能精準節省細胞能量與避免中間代謝物堆積。",
          optionAnalysis: {
            A: "錯誤原因：抑制自身合成屬於負回饋，並非正回饋。",
            B: "正確原因：在代謝起點即時煞車，最能節省 ATP 並防止中間產物浪費。",
            C: "錯誤原因：異位結合屬非共價可逆調控，終產物減少即可恢復活性。",
            D: "錯誤原因：異白胺酸結合於「異位點」而非活性位，且作用是抑制而非加速。"
          }
        }
      },
      {
        id: "bio-b2-1-u1-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "圖表判讀",
        stem: "在相同光照強度與 35°C 高溫條件下，比較水稻（C3）與玉米（C4）葉片隨大氣 CO2 濃度變化的淨光合速率，發現玉米的「CO2 補償點」顯著低於水稻（在極低 CO2 下仍能維持淨固碳）。造成此差異的最關鍵酵素特性為何？",
        options: [
          { label: "A", text: "玉米葉綠體完全不進行呼吸作用，故不釋放 CO2" },
          { label: "B", text: "玉米的 RuBisCO 對 O2 親和力高於水稻" },
          { label: "C", text: "玉米葉肉細胞的 PEP 羧化酶對 CO2（以 HCO3⁻ 形式）親和力極高且不與 O2 結合" },
          { label: "D", text: "水稻氣孔在 35°C 時會永久張大至極限而無法吸收 CO2" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：CO2 補償點是指光合固碳速率等於呼吸＋光呼吸釋碳速率時的 CO2 濃度。",
            "步驟 2：C4 植物藉高親和力且無氧化酶活性的 PEP 羧化酶，能在極低胞間 CO2 下仍高效固碳並抑制光呼吸。"
          ],
          conceptBasis: "PEP 羧化酶對低濃度碳源的超高親和力使 C4 植物 CO2 補償點趨近於零。",
          optionAnalysis: {
            A: "錯誤原因：所有活植物細胞皆持續進行細胞呼吸。",
            B: "錯誤原因：若對 O2 親和力更高反而會加劇光呼吸，降低固碳效率。",
            C: "正確原因：PEP 羧化酶高親和力與零光呼吸特性使玉米在極低 CO2 下仍有淨同化。",
            D: "錯誤原因：高溫乾旱時 C3 植物氣孔傾向關閉而非張大。"
          }
        }
      },
      {
        id: "bio-b2-1-u1-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗素養",
        stem: "科學家以含放射性同位素 ¹⁸O 的水（H2¹⁸O）澆灌綠色植物，並以一般氧氣（¹⁶O2）與二氧化碳（C¹⁶O2）供其進行光合作用與有氧呼吸。短期內最早可於下列何處偵測到 ¹⁸O 標記？",
        options: [
          { label: "A", text: "卡氏循環生成的葡萄糖分子內" },
          { label: "B", text: "有氧呼吸檸檬酸循環釋出的 CO2 中" },
          { label: "C", text: "粒線體電子傳遞鏈剛生成的水分子中" },
          { label: "D", text: "葉綠體類囊體光反應水光解所釋放的 O2 氣體中" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：光合作用釋放的 O2 100% 來自光系統 II（PSII）對 H2O 的光解作用。",
            "步驟 2：因此 H2¹⁸O 最早會在光反應中分解產生 ¹⁸O2。"
          ],
          conceptBasis: "魯賓與卡門（Ruben & Kamen）同位素追蹤實驗證實光合作用產生的 O2 源自 H2O 而非 CO2。",
          optionAnalysis: {
            A: "錯誤原因：葡萄糖中的氧原子主要來自 CO2，而非直接來自光解水。",
            B: "錯誤原因：初始提供的是未標記的葡萄糖與 C¹⁶O2，不會最早在 CO2 出現 ¹⁸O。",
            C: "錯誤原因：粒線體電子傳遞鏈生成的水，其氧原子來自吸入的 ¹⁶O2。",
            D: "正確原因：光反應水光解直接將 H2¹⁸O 裂解為 ¹⁸O2、H+ 與電子。"
          }
        }
      },
      {
        id: "bio-b2-1-u1-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 動力學判讀",
        stem: "[超綱延伸] 若以雙倒數作圖法（Lineweaver-Burk 圖：橫軸為 1/[S]，縱軸為 1/v）分析某酵素加入抑制劑前後的兩條直線，發現兩直線「相交於縱軸（1/v 軸）上的同一點」，但加入抑制劑後直線斜率變大。此抑制劑屬於何種類型？",
        options: [
          { label: "A", text: "競爭性抑制劑（Vmax 不變、表觀 Km 增大）" },
          { label: "B", text: "純非競爭性抑制劑（Vmax 下降、Km 不變）" },
          { label: "C", text: "反競爭性抑制劑（Vmax 與 Km 同比例下降，兩直線平行）" },
          { label: "D", text: "不可逆共價活化劑（Vmax 大幅上升）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：Lineweaver-Burk 方程式為 1/v = (Km/Vmax)(1/[S]) + 1/Vmax。",
            "步驟 2：縱軸截距為 1/Vmax，兩線交於縱軸同一點代表 Vmax 不變；斜率 Km/Vmax 變大代表表觀 Km 增大，即為競爭性抑制。"
          ],
          conceptBasis: "雙倒數圖中，交於縱軸＝競爭性抑制；交於橫軸＝純非競爭性抑制；兩線平行＝反競爭性抑制。",
          optionAnalysis: {
            A: "正確原因：縱截距 1/Vmax 不變且斜率 Km/Vmax 變大，符合競爭性抑制特徵。",
            B: "錯誤原因：純非競爭性抑制兩線應相交於「橫軸（−1/Km）」而非縱軸。",
            C: "錯誤原因：反競爭性抑制兩線互為平行線，不相交於座標軸。",
            D: "錯誤原因：斜率變大代表低受質時速率下降（抑制），非活化。"
          }
        }
      },
      {
        id: "bio-b2-1-u1-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 呼吸代謝",
        stem: "[超綱延伸] 氰化物（CN⁻）劇毒的分子機制是緊密結合粒線體電子傳遞鏈複合體 IV（細胞色素 c 氧化酶）的鐵離子。細胞中毒瞬間，下列各項代謝指標的變化何者最合理？",
        options: [
          { label: "A", text: "粒線體耗氧速率上升，且基質中 NAD+/NADH 比值大幅升高" },
          { label: "B", text: "粒線體耗氧幾乎停止，電子傳遞與質子泵停擺，細胞被迫轉向無氧糖解致乳酸急速累積" },
          { label: "C", text: "ATP 合成酶持續高速運轉，且糖解作用完全停止" },
          { label: "D", text: "檸檬酸循環因缺乏 O2 而加速運轉並產生更多 FADH2" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：複合體 IV 被阻斷後，電子無法傳給 O2，耗氧停止、質子梯度消失、氧化磷酸化停擺。",
            "步驟 2：NADH 無法再生為 NAD+，導致檸檬酸循環受阻，細胞僅能靠細胞質液無氧發酵（產乳酸）勉強維持少量 ATP。"
          ],
          conceptBasis: "電子傳遞鏈末端受阻會連鎖導致氧化磷酸化與檸檬酸循環停擺，迫使細胞轉為乳酸發酵。",
          optionAnalysis: {
            A: "錯誤原因：複合體 IV 受阻使耗氧停止，且 NADH 堆積使 NAD+/NADH 比值劇降。",
            B: "正確原因：耗氧停止、質子泵停擺，細胞改走乳酸發酵導致代謝性乳酸中毒。",
            C: "錯誤原因：缺乏質子梯度使 ATP 合成酶停轉，細胞反而會加速糖解（巴斯德效應逆轉）。",
            D: "錯誤原因：NAD+ 耗盡會使檸檬酸循環無法繼續進行。"
          }
        }
      }
    ],

    // ==================== b2-1-u2 (6 題: C, D, A, B, C, D) ====================
    "b2-1-u2": [
      {
        id: "bio-b2-1-u2-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗素養",
        stem: "已知某植物體內基因 M 與 N 位於同一對同源染色體上且完全連鎖（不發生互換）。將基因型為 MN/mn 的植株自交，其子代表型比例（M、N 均為完全顯性）最可能為何？",
        options: [
          { label: "A", text: "9 : 3 : 3 : 1" },
          { label: "B", text: "1 : 1 : 1 : 1" },
          { label: "C", text: "3（M_N_）: 1（mmnn）" },
          { label: "D", text: "1（M_nn）: 2（M_N_）: 1（mmN_）" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：順式完全連鎖 MN/mn 僅產生 MN 與 mn 兩種配子（比例 1:1）。",
            "步驟 2：自交棋盤得 1 MN/MN : 2 MN/mn : 1 mn/mn，表型為 3 雙顯性（M_N_）: 1 雙隱性（mmnn）。"
          ],
          conceptBasis: "順式完全連鎖自交呈 3:1；反式完全連鎖（Mn/mN）自交則呈 1:2:1。",
          optionAnalysis: {
            A: "錯誤原因：9:3:3:1 為兩基因獨立分配（不連鎖）時的自交比例。",
            B: "錯誤原因：1:1:1:1 為獨立分配時的試交比例。",
            C: "正確原因：僅有 MN 與 mn 兩種配子，自交表型為 3:1。",
            D: "錯誤原因：1:2:1 為反式完全連鎖（Mn/mN）自交的表型比例。"
          }
        }
      },
      {
        id: "bio-b2-1-u2-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "承上題概念，若某動物個體基因型為反式完全連鎖（Mn/mN，互換率 0%），將其與另一同樣為反式完全連鎖（Mn/mN）的個體交配，子代中出現雙隱性個體（mmnn）的機率為何？",
        options: [
          { label: "A", text: "1/4" },
          { label: "B", text: "1/8" },
          { label: "C", text: "1/16" },
          { label: "D", text: "0" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：反式完全連鎖（Mn/mN）因無互換，只能產生 Mn 與 mN 兩種配子，完全不會產生 mn 配子。",
            "步驟 2：因此交配子代僅有 Mn/Mn、Mn/mN、mN/mN，絕不可能出現 mmnn。"
          ],
          conceptBasis: "完全連鎖下，反式異型合子無法產生雙隱性配子 mn，故自交不會產生雙隱性子代。",
          optionAnalysis: {
            A: "錯誤原因：1/4 為「順式」完全連鎖（MN/mn）自交產生 mmnn 的機率。",
            B: "錯誤原因：交配雙方皆無法形成 mn 配子，機率必為 0。",
            C: "錯誤原因：1/16 為兩基因獨立分配時自交出現雙隱性的機率。",
            D: "正確原因：缺乏互換即無法產生 mn 配子，mmnn 機率為 0。"
          }
        }
      },
      {
        id: "bio-b2-1-u2-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "大腸桿菌同時置於含有「高濃度葡萄糖」與「高濃度乳糖」的混合培養液中時，乳糖操縱組（Lac operon）的轉錄表現量卻非常低，直到葡萄糖耗盡後才大幅飆升。此「葡萄糖效應」的分子調控原因為何？",
        options: [
          { label: "A", text: "高葡萄糖使胞內 cAMP 濃度偏低，CAP（活化蛋白）無法活化結合啟動子協助 RNA 聚合酶" },
          { label: "B", text: "葡萄糖會直接取代異乳糖並永久卡死在操縱區（O）上" },
          { label: "C", text: "高葡萄糖會降解大腸桿菌體內所有 RNA 聚合酶" },
          { label: "D", text: "葡萄糖與乳糖反應生成抑制劑毒殺 lacZ 基因" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：乳糖操縱組受「負調控（Lac 抑制子）」與「正調控（cAMP-CAP）」雙重管控。",
            "步驟 2：高葡萄糖抑制腺苷酸環化酶使 cAMP 偏低，缺乏 cAMP-CAP 助推，故即使抑制子已脫離，轉錄仍維持低檔。"
          ],
          conceptBasis: "Lac 操縱組僅在「有乳糖（抑制子脫落）＋ 無葡萄糖（高 cAMP-CAP 活化）」時才全速轉錄。",
          optionAnalysis: {
            A: "正確原因：低 cAMP 導致 CAP 無法活化啟動子，屬代謝物抑制（正調控缺失）。",
            B: "錯誤原因：葡萄糖不直接結合操縱區 DNA，而是透過降低 cAMP 影響 CAP。",
            C: "錯誤原因：RNA 聚合酶仍正常轉錄其他葡萄糖代謝基因。",
            D: "錯誤原因：無此化學毒殺反應，屬精細的能源優先使用調控。"
          }
        }
      },
      {
        id: "bio-b2-1-u2-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "同卵雙胞胎擁有 100% 相同的 DNA 鹼基序列，但隨著年齡增長與生活環境（飲食、壓力、作息）差異，兩人罹患特定慢性病與外貌老化速度往往逐漸出現差異。現代分子遺傳學對此最合理的解釋為何？",
        options: [
          { label: "A", text: "環境差異導致其中一人的遺傳密碼表發生全面改寫" },
          { label: "B", text: "生活環境誘發不同的 DNA 甲基化與組蛋白修飾等表觀遺傳標記，造成基因表現量差異" },
          { label: "C", text: "成年後其中一人的體細胞染色體數目會減半成為單倍體" },
          { label: "D", text: "原核型操縱組在其中一人體內隨機突變所致" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：同卵雙胞胎核 DNA 序列相同，故表型分化主要源自基因「表現調控」而非序列本身。",
            "步驟 2：飲食、壓力與環境因子可改變表觀遺傳圖譜（DNA 甲基化、組蛋白乙醯化／甲基化），長期影響基因活性。"
          ],
          conceptBasis: "表觀遺傳在不改變 DNA 序列下，將環境訊號轉化為長期穩定的基因表現差異。",
          optionAnalysis: {
            A: "錯誤原因：遺傳密碼表高度保守，不會因環境改寫。",
            B: "正確原因：雙胞胎隨年齡累積的表觀遺傳漂移（epigenetic drift）導致性狀與疾病易感性分化。",
            C: "錯誤原因：體細胞終生維持二倍體（2n = 46），不會減半。",
            D: "錯誤原因：人類為真核生物，不以原核操縱組為主導調控。"
          }
        }
      },
      {
        id: "bio-b2-1-u2-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 分子調控",
        stem: "[超綱延伸] 哺乳動物的降鈣素基因（CALC1）在甲狀腺濾泡旁細胞中轉譯出「降鈣素」，但在下視丘神經元中卻轉譯出胺基酸序列不同的「降鈣素基因相關胜肽（CGRP）」。這種單一基因在不同組織產生不同功能蛋白的現象，主要歸因於何種調控？",
        options: [
          { label: "A", text: "基因組 DNA 在神經元中發生隨機點突變" },
          { label: "B", text: "核糖體在神經元中隨機跳過密碼子進行移碼轉譯" },
          { label: "C", text: "轉錄後的選擇性 RNA 剪接（Alternative splicing）保留了不同組合的外顯子" },
          { label: "D", text: "粒線體基因組取代核基因組進行轉譯" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：同一條基因轉錄出相同的 pre-mRNA，但在不同組織受特定剪接調控因子影響。",
            "步驟 2：甲狀腺保留外顯子 1-2-3-4 產生降鈣素；神經元切除第 4 外顯子並改接第 5、6 外顯子產生 CGRP。"
          ],
          conceptBasis: "選擇性剪接大幅擴增真核生物蛋白質體多樣性（人類約 2 萬基因可編碼超過 10 萬種蛋白異構體）。",
          optionAnalysis: {
            A: "錯誤原因：隨機突變無法精準且穩定地在所有個體特定組織產生固定功能蛋白。",
            B: "錯誤原因：移碼轉譯通常導致提早終止與無功能蛋白，非正常生理調控。",
            C: "正確原因：組織專一性選擇性剪接將同一 pre-mRNA 加工為不同成熟 mRNA。",
            D: "錯誤原因：CALC1 為核基因，與粒線體基因組無關。"
          }
        }
      },
      {
        id: "bio-b2-1-u2-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 表觀遺傳",
        stem: "[超綱延伸] 雌性哺乳動物（如三花貓）體細胞中兩條 X 染色體有一條會在胚胎早期隨機高度緊縮形成「巴爾氏體（Barr body）」而呈靜默狀態。此「X 染色體去活化」現象在分子層次上屬於下列何種調控？",
        options: [
          { label: "A", text: "將其中一條 X 染色體直接自細胞核排出並徹底降解" },
          { label: "B", text: "僅在轉譯階段以 miRNA 降解該 X 染色體的所有 mRNA" },
          { label: "C", text: "組蛋白全面高度乙醯化使其鬆散展開" },
          { label: "D", text: "由非編碼 RNA（Xist）包覆並伴隨 DNA 高度甲基化與組蛋白修飾形成異染色質的表觀遺傳靜默" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：X 染色體去活化（劑量補償效應）並未刪除 DNA，而是將整條 X 緊縮為異染色質（巴爾氏體）。",
            "步驟 2：由 Xist 長鏈非編碼 RNA 包覆，招募甲基轉移酶進行高度 DNA 甲基化與抑制性組蛋白修飾。"
          ],
          conceptBasis: "巴爾氏體是表觀遺傳層級的染色質重塑靜默典範，造成雜合雌貓毛色呈鑲嵌斑塊（三花貓）。",
          optionAnalysis: {
            A: "錯誤原因：該 X 染色體仍完整保留在細胞核中，僅處於轉錄靜默狀態。",
            B: "錯誤原因：巴爾氏體是在「轉錄前（染色質層級）」即關閉表現，非僅轉譯後降解。",
            C: "錯誤原因：組蛋白高度乙醯化會「活化」轉錄，靜默應為去乙醯化與甲基化。",
            D: "正確原因：Xist RNA 與 DNA 甲基化協同將該 X 染色體鎖定為緊縮異染色質。"
          }
        }
      }
    ],

    // ==================== b2-1-u3 (6 題: A, B, C, D, A, C) ====================
    "b2-1-u3": [
      {
        id: "bio-b2-1-u3-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗素養",
        stem: "在藍白篩選（Blue-White Screening）實驗中，科學家將外源基因插入含有「安比西林抗性基因（Ampᴿ）」與「lacZ 基因（多選殖位點位於 lacZ 內部）」的質體載體，再轉形入大腸桿菌並塗盤於含安比西林與 X-gal 的培養基。成功接入外源基因的重組菌落應呈現何種外觀？",
        options: [
          { label: "A", text: "能夠在盤上存活生長，且菌落呈現白色" },
          { label: "B", text: "能夠在盤上存活生長，且菌落呈現深藍色" },
          { label: "C", text: "無法在含安比西林的培養基上生長而全部死亡" },
          { label: "D", text: "呈現藍色但會在數小時內自行裂解" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：質體具 Ampᴿ 抗性基因，因此成功吸收質體的細菌可在安比西林培養基上存活。",
            "步驟 2：外源基因插入破壞了 lacZ 基因（插入去活化），無法產生 β-半乳糖苷酶分解 X-gal，故菌落呈「白色」（空質體自接者 lacZ 完整，呈藍色）。"
          ],
          conceptBasis: "藍白篩選：抗性基因篩選「有無質體」，lacZ 插入去活化（白色）篩選「有無外源基因」。",
          optionAnalysis: {
            A: "正確原因：具 Ampᴿ 可存活，且 lacZ 被插入破壞無法分解 X-gal 呈白色。",
            B: "錯誤原因：藍色菌落代表吸收的是未接入外源基因的「空質體」。",
            C: "錯誤原因：未吸收任何質體的細菌才會因無 Ampᴿ 而死亡。",
            D: "錯誤原因：不會呈藍色亦無自裂機制。"
          }
        }
      },
      {
        id: "bio-b2-1-u3-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "圖表判讀",
        stem: "法醫採集犯罪現場微量血跡進行短縱向重複序列（STR）DNA 指紋鑑定，利用 PCR 擴增特定 STR 基因座後進行電泳比對。若某嫌疑人在該 STR 基因座為異型合子（一條染色體含 8 次重複，另一條含 12 次重複），其電泳泳道在此基因座應出現幾條帶？又哪一條較靠近正極？",
        options: [
          { label: "A", text: "1 條帶，代表平均 10 次重複" },
          { label: "B", text: "2 條帶，且 8 次重複的條帶較靠近正極" },
          { label: "C", text: "2 條帶，且 12 次重複的條帶較靠近正極" },
          { label: "D", text: "4 條帶，分別代表四條染色分體" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：異型合子具兩種不同長度的等位基因片段，PCR 擴增後電泳會分離出 2 條清晰條帶。",
            "步驟 2：8 次重複片段較短、分子量小、凝膠阻力小，故跑得較快而更靠近正極。"
          ],
          conceptBasis: "STR 異型合子於電泳呈 2 條帶（同型合子呈 1 條帶），短片段移動遠近正極。",
          optionAnalysis: {
            A: "錯誤原因：兩條同源染色體各自獨立擴增，不會取平均變成 1 條帶。",
            B: "正確原因：異型合子呈 2 條帶，較短的 8 次重複片段移動速度較快靠近正極。",
            C: "錯誤原因：12 次重複較長、阻力較大，應落在較靠近負極（上方）處。",
            D: "錯誤原因：電泳依片段長度分離，同長度的複本重疊於同一條帶，不會因染色分體變 4 條。"
          }
        }
      },
      {
        id: "bio-b2-1-u3-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "新冠病毒（SARS-CoV-2）為單股 RNA 病毒，臨床檢驗採用即時定量反轉錄聚合酶連鎖反應（RT-qPCR）檢測患者鼻咽拭子。此檢驗流程中「反轉錄（RT）」步驟的必要性為何？",
        options: [
          { label: "A", text: "將病毒 RNA 直接切碎作為電泳標準標記" },
          { label: "B", text: "消除樣本中所有人類細胞的蛋白質" },
          { label: "C", text: "因 Taq DNA 聚合酶只能以 DNA 為模板，須先以反轉錄酶將病毒 RNA 轉為 cDNA 才能進行 PCR 擴增" },
          { label: "D", text: "將病毒棘蛋白反轉錄為 mRNA 以提高螢光訊號" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：常規 PCR 的 Taq DNA 聚合酶是 DNA 依賴型 DNA 聚合酶，無法直接以 RNA 為模板擴增。",
            "步驟 2：必須先以反轉錄酶由病毒 RNA 合成互補 DNA（cDNA），再進行 qPCR 循環擴增與螢光定量。"
          ],
          conceptBasis: "RT-PCR 結合反轉錄（RNA → cDNA）與 PCR 擴增，專用於 RNA 病毒檢測與基因表現量分析。",
          optionAnalysis: {
            A: "錯誤原因：反轉錄是合成互補 DNA，不是切碎 RNA。",
            B: "錯誤原因：去除蛋白質屬樣本核酸萃取步驟，非反轉錄酶功能。",
            C: "正確原因：PCR 聚合酶需 DNA 模板，故 RNA 樣本必先反轉錄為 cDNA。",
            D: "錯誤原因：中心法則中蛋白質無法反轉錄為核酸。"
          }
        }
      },
      {
        id: "bio-b2-1-u3-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "續上題，RT-qPCR 檢驗報告常以「Ct 值（循環閾值）」評估受檢者體內病毒量。若甲的 Ct 值為 18、乙的 Ct 值為 28（兩者擴增效率皆為理想 100%），則甲初始樣本的病毒核酸濃度約為乙的幾倍？",
        options: [
          { label: "A", text: "約 10 倍" },
          { label: "B", text: "約 100 倍" },
          { label: "C", text: "約 1/1024 倍（甲病毒量較低）" },
          { label: "D", text: "約 1024 倍（2¹⁰ 倍，甲病毒量顯著較高）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：Ct 值越低代表所需擴增循環數越少即達螢光閾值，表示初始病毒濃度越高。",
            "步驟 2：兩者 Ct 差值 ΔCt = 28 − 18 = 10 個循環；每差 1 循環濃度差 2 倍，故甲為乙的 2¹⁰ = 1024 倍。"
          ],
          conceptBasis: "Ct 值與初始模板量呈負指數關係：Ct 每少 Δn，初始量為 2^(Δn) 倍。",
          optionAnalysis: {
            A: "錯誤原因：誤將循環差當作線性倍數而非 2 的次方。",
            B: "錯誤原因：誤用 10 × 10 = 100，非 PCR 每循環加倍的 2¹⁰。",
            C: "錯誤原因：Ct 值越低代表初始病毒量越高，大小方向判反。",
            D: "正確原因：ΔCt = 10 且甲 Ct 較低，故甲初始病毒量為乙的 2¹⁰ = 1024 倍。"
          }
        }
      },
      {
        id: "bio-b2-1-u3-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 基因編輯",
        stem: "[超綱延伸] 臨床已核准應用 CRISPR-Cas9 治療鎌刀型紅血球貧血症（源自 β-球蛋白基因單鹼基突變）。現行獲准療法之一並非直接修補突變的 β-球蛋白基因，而是利用 CRISPR 剔除患者造血幹細胞中的 BCL11A 基因（一種抑制胎兒血紅素 HbF 表現的轉錄因子）。此策略能治癒症狀的核心原理為何？",
        options: [
          { label: "A", text: "以 NHEJ 破壞 BCL11A 後解除對 HbF 的抑制，重新啟動無缺陷的胎兒血紅素表現以代償異常血紅素" },
          { label: "B", text: "BCL11A 被剔除後，紅血球會改用葉綠素攜帶氧氣" },
          { label: "C", text: "剔除 BCL11A 可將患者的單股 RNA 轉變為雙股 DNA" },
          { label: "D", text: "此療法必須仰賴極低效率的 HDR 才有可能破壞 BCL11A 基因" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：成人紅血球平時因 BCL11A 抑制而關閉胎兒血紅素（HbF，不含突變 β 鏈）。",
            "步驟 2：利用高效率的 CRISPR-NHEJ 剔除 BCL11A 表現，即可重新開啟正常的 HbF 製造，顯著緩解紅血球鎌刀化。"
          ],
          conceptBasis: "臨床 CRISPR 療法（如 Casgevy）巧用高效率 NHEJ 剔除抑制子 BCL11A，重啟 HbF 代償。",
          optionAnalysis: {
            A: "正確原因：NHEJ 破壞 BCL11A 增強子／基因，重啟高親氧且不鎌刀化的 HbF。",
            B: "錯誤原因：人類紅血球絕不會合成植物葉綠素。",
            C: "錯誤原因：與 RNA 反轉錄無關，屬轉錄調控網路的重啟。",
            D: "錯誤原因：基因剔除（Knockout）正是採用高效率的 NHEJ，而非 HDR。"
          }
        }
      },
      {
        id: "bio-b2-1-u3-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 免疫檢測",
        stem: "[超綱延伸] 家用新冠抗原快篩試劑採用側向流體免疫層析法（膠體金夾心法），檢體滴入後若「控制線（C 線）」與「測試線（T 線）」皆呈色即判為陽性。關於試紙條上 T 線固定之分子的敘述，下列何者正確？",
        options: [
          { label: "A", text: "T 線固定有病毒核酸引子，藉由室溫 PCR 擴增呈色" },
          { label: "B", text: "T 線固定有能辨識人體紅血球的非專一性多株抗體" },
          { label: "C", text: "T 線固定有針對病毒核殼蛋白另一表位的專一性單株抗體，可捕獲「膠體金標記抗體－病毒抗原」複合體" },
          { label: "D", text: "若 C 線未顯色而 T 線顯色，仍可直接判定為高度確定的陽性" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：檢體中的病毒抗原先與結合墊上的膠體金標記單株抗體結合形成複合體，隨毛細作用前移。",
            "步驟 2：流經 T 線時，被固定於膜上、辨識同一抗原另一決定位的單株抗體捕獲形成「三明治夾心」而顯色；C 線則作為流體與試劑有效性品管，未顯色即為無效。"
          ],
          conceptBasis: "抗原快篩仰賴單株抗體高度專一性形成雙抗體夾心，無需核酸擴增。",
          optionAnalysis: {
            A: "錯誤原因：抗原快篩檢測的是病毒「蛋白質（抗原）」，不進行 PCR 核酸擴增。",
            B: "錯誤原因：鼻咽拭子快篩辨識的是病毒蛋白而非紅血球。",
            C: "正確原因：雙單株抗體夾心法專一捕獲病毒抗原與膠體金標記物顯色。",
            D: "錯誤原因：C 線（品管控制線）未顯色代表層析失敗或試劑失效，結果一律判為無效。"
          }
        }
      }
    ],

    // ==================== b2-2-u1 (6 題: B, D, A, B, C, D) ====================
    "b2-2-u1": [
      {
        id: "bio-b2-2-u1-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗素養",
        stem: "植物根尖縱切面自最前端向上依序可分為根冠、細胞分裂區（分生區）、細胞延長區與細胞成熟區（根毛區）。若欲觀察植物細胞有絲分裂各時期的染色體變化，以及觀察吸收水分的主力構造，應分別選取哪兩區？",
        options: [
          { label: "A", text: "根冠；細胞延長區" },
          { label: "B", text: "細胞分裂區；細胞成熟區（根毛區）" },
          { label: "C", text: "細胞延長區；細胞分裂區" },
          { label: "D", text: "細胞成熟區；根冠" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：根尖分生組織位於細胞分裂區，細胞核大、排列緊密，有絲分裂最旺盛。",
            "步驟 2：細胞成熟區表皮細胞向外突出形成大量「根毛」，大幅增加表面積，是吸水與吸收無機鹽的主要部位。"
          ],
          conceptBasis: "根尖分區功能分工：根冠保護、分裂區增殖、延長區拉長、成熟區分化根毛與維管束。",
          optionAnalysis: {
            A: "錯誤原因：根冠僅具保護與重力感知功能，不具旺盛有絲分裂。",
            B: "正確原因：觀察有絲分裂取分裂區，吸水主力為成熟區根毛。",
            C: "錯誤原因：延長區主要進行液泡吸水伸長而非分裂。",
            D: "錯誤原因：成熟區細胞已高度分化多不再分裂。"
          }
        }
      },
      {
        id: "bio-b2-2-u1-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "圖表判讀",
        stem: "比較「沈水植物（如水蘊草）」、「浮水植物（如睡蓮）」與「陸生雙子葉木本植物（如榕樹）」的葉片構造，下列敘述何者最符合環境適應？",
        options: [
          { label: "A", text: "水蘊草葉片覆蓋極厚角質層且氣孔密布於下表皮" },
          { label: "B", text: "睡蓮葉片氣孔僅分布於接觸水面的下表皮" },
          { label: "C", text: "榕樹葉片完全缺乏角質層與氣孔，靠表皮直接吸收水氣" },
          { label: "D", text: "睡蓮葉片氣孔集中於接觸空氣的上表皮；水蘊草幾乎無角質層與氣孔，直接透過表皮交換氣體" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：浮水植物（睡蓮）下表皮貼水、上表皮接觸空氣，故氣孔集中於上表皮。",
            "步驟 2：沈水植物（水蘊草）全株浸於水中，無缺水危機，角質層極薄或缺如、無氣孔，直接以薄表皮擴散吸收水中溶解氣體。"
          ],
          conceptBasis: "葉片氣孔分布與角質層厚度高度對應棲地水分與氣體交換需求。",
          optionAnalysis: {
            A: "錯誤原因：沈水植物無需防水散失，不具厚角質層與氣孔。",
            B: "錯誤原因：睡蓮下表皮浸在水中，氣孔若在下表皮將無法與大氣進行氣體交換。",
            C: "錯誤原因：陸生榕樹具厚角質層防蒸散，並於下表皮具氣孔。",
            D: "正確原因：準確對應浮水與沈水植物的構造演化適應。"
          }
        }
      },
      {
        id: "bio-b2-2-u1-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "在熱帶與亞熱帶地區常見的椰子樹、棕櫚樹與竹子（皆屬單子葉植物），雖然植株高大挺拔，但樹幹從基部到頂端粗細幾乎均勻，且橫切面看不見年輪。其解剖學原因為何？",
        options: [
          { label: "A", text: "單子葉植物莖的維管束呈散生排列且缺乏維管束形成層，無法進行典型的次級加粗生長" },
          { label: "B", text: "單子葉植物完全缺乏木質部，僅靠厚角組織支撐高度" },
          { label: "C", text: "單子葉植物只靠木栓形成層每年向內產生次級木質部" },
          { label: "D", text: "單子葉植物每季會將整根莖的次級木質部脫落更新" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：單子葉植物莖內維管束散生且不具維管束形成層，故無典型次級生長與年輪。",
            "步驟 2：棕櫚科的粗度主要在幼苗期即由初生加粗分生組織決定，並以大量木質化纖維支撐。"
          ],
          conceptBasis: "維管束形成層是產生次級木質部（年輪）與樹幹持續加粗的必要組織。",
          optionAnalysis: {
            A: "正確原因：缺乏維管束形成層，故無次級生長與年輪。",
            B: "錯誤原因：單子葉植物仍具完整的初生木質部與韌皮部。",
            C: "錯誤原因：木栓形成層只產生周皮（木栓層與綠皮層），絕不產生次級木質部。",
            D: "錯誤原因：植物不會脫落次級木質部。"
          }
        }
      },
      {
        id: "bio-b2-2-u1-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "古氣候學家鑽取高山千年神木（裸子或雙子葉木本）的樹芯進行「樹輪氣候學」研究。若發現某連續五年的年輪寬度異常狹窄且晚材比例偏高，最合理的氣候推論為何？",
        options: [
          { label: "A", text: "該五年當地春季與夏季雨量極為豐沛且氣候溫暖" },
          { label: "B", text: "該五年當地可能遭遇持續乾旱或異常低溫，導致維管束形成層分裂減緩、早材生成量少" },
          { label: "C", text: "該五年當地大氣 CO2 濃度驟升至平時十倍" },
          { label: "D", text: "該五年樹幹中央的髓部急劇收縮擠壓年輪" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：年輪寬度反映該年度生長季的水熱資源充足程度。",
            "步驟 2：乾旱或低溫逆境限制光合作用與形成層分裂，使該年早材窄薄、年輪狹窄。"
          ],
          conceptBasis: "寬年輪代表暖濕豐收年，窄年輪代表乾旱或寒害逆境年。",
          optionAnalysis: {
            A: "錯誤原因：溫暖雨沛的生長季會形成寬厚的早材與寬年輪。",
            B: "正確原因：乾旱或低溫抑制形成層活性，形成異常狹窄的年輪。",
            C: "錯誤原因：在水分充足下高 CO2 通常促進生長變寬，非變窄。",
            D: "錯誤原因：已木質化的年輪寬度固定，不會受髓部擠壓縮窄。"
          }
        }
      },
      {
        id: "bio-b2-2-u1-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 解剖結構",
        stem: "[超綱延伸] 比較雙子葉木本植物老樹幹橫切面內部的「心材（Heartwood）」與外側的「邊材（Sapwood）」，下列敘述何者正確？",
        options: [
          { label: "A", text: "心材位於維管束形成層正內側，負責全樹 90% 以上的水分運輸" },
          { label: "B", text: "邊材主要由次級韌皮部構成，負責向下運輸蔗糖" },
          { label: "C", text: "心材為較老的次級木質部，常累積樹脂與單寧呈深色、已喪失運水功能但提供堅固支撐；邊材為較年輕次級木質部，仍具輸水功能" },
          { label: "D", text: "心材與邊材皆為活的薄壁組織，均無木質化次生壁" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：心材與邊材「兩者皆屬於次級木質部（木材）」。",
            "步驟 2：越靠內側的舊木質部逐漸被樹脂、單寧與侵填體堵塞成為深色心材（純支撐、抗腐）；外側靠近形成層的淺色邊材仍具通暢導管負責運水。"
          ],
          conceptBasis: "心材＝老次級木質部（深色、不運水、支撐）；邊材＝新次級木質部（淺色、運水）。",
          optionAnalysis: {
            A: "錯誤原因：緊鄰形成層正內側負責運水的是「邊材」，心材在中央已不運水。",
            B: "錯誤原因：邊材屬於「次級木質部」，不是次級韌皮部。",
            C: "正確原因：準確區分心材（深色支撐不運水）與邊材（淺色輸水）的解剖與功能。",
            D: "錯誤原因：兩者主要導管／假導管皆具高度木質化次生壁。"
          }
        }
      },
      {
        id: "bio-b2-2-u1-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 根部發育",
        stem: "[超綱延伸] 植物根部的「側根（Lateral root）」與莖部的「側枝（腋芽）」在解剖起源上有顯著不同。關於側根的起源組織及其生理優勢，下列敘述何者正確？",
        options: [
          { label: "A", text: "側根起源於根部最外層的表皮細胞，與根毛完全同源" },
          { label: "B", text: "側根起源於根部皮層外的角質層，避免刺穿內皮層" },
          { label: "C", text: "側根起源於維管束形成層外側的木栓層" },
          { label: "D", text: "側根屬內起源，由中柱最外圍的「周鞘（Pericycle）」分生向外穿過皮層形成，便於直接與主根維管束相連通" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：根部中柱最外層（緊貼內皮層內側）的周鞘保有分生能力，負責產生側根（與根部維管束形成層一部分）。",
            "步驟 2：內起源使側根的木質部與韌皮部直接銜接主根維管系統，運輸暢通且穩固。"
          ],
          conceptBasis: "周鞘是側根的發源地（內起源），而根毛僅為單一表皮細胞的突起。",
          optionAnalysis: {
            A: "錯誤原因：表皮細胞突起形成的是單細胞「根毛」，不是多細胞的側根。",
            B: "錯誤原因：根部幼嫩吸水區無角質層，且側根由內向外穿破皮層。",
            C: "錯誤原因：木栓層為死細胞保護層，無法分化為側根。",
            D: "正確原因：周鞘分化出側根，可立即與主根中柱維管束無縫接合。"
          }
        }
      }
    ],

    // ==================== b2-2-u2 (6 題: A, B, C, D, B, D) ====================
    "b2-2-u2": [
      {
        id: "bio-b2-2-u2-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗素養",
        stem: "以蒸散計（Potometer）測量同一段帶葉枝條在不同環境條件下的吸水（蒸散）速率。下列哪一種環境改變最可能使蒸散計內氣泡移動速率「顯著加快」？",
        options: [
          { label: "A", text: "開啟電風扇吹拂葉片並提高光照強度、降低空氣相對濕度" },
          { label: "B", text: "以透明塑膠袋將枝條完全密閉罩住，使袋內濕度接近 100%" },
          { label: "C", text: "在葉片下表皮均勻塗抹一層不透氣的凡士林" },
          { label: "D", text: "將裝置移入低溫暗室中靜置" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：微風吹散葉表邊界層水氣、乾燥空氣增大水氣壓差、光照促使氣孔開啟，三者皆加速蒸散。",
            "步驟 2：高濕度、塗凡士林堵塞氣孔或黑暗關閉氣孔皆會大幅抑制蒸散。"
          ],
          conceptBasis: "蒸散速率正比於氣孔導度與葉內外水氣濃度差。",
          optionAnalysis: {
            A: "正確原因：光照開氣孔＋吹風降邊界層厚度＋低濕度增大水氣梯度，蒸散最快。",
            B: "錯誤原因：高濕度減小葉內外水氣壓差，蒸散速率大幅下降。",
            C: "錯誤原因：凡士林封堵下表皮氣孔，阻斷水氣逸散。",
            D: "錯誤原因：暗室促使氣孔關閉且低溫降低水分蒸發速率。"
          }
        }
      },
      {
        id: "bio-b2-2-u2-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "將四組初始質量完全相同的新鮮馬鈴薯條分別浸入 0.1 M、0.3 M、0.5 M 與 0.7 M 的蔗糖溶液中 2 小時後取出稱重，測得質量變化百分比依序為 +14%、+4%、−6%、−15%。請問該馬鈴薯細胞的等滲透濃度最接近何值？",
        options: [
          { label: "A", text: "0.18 M" },
          { label: "B", text: "0.38 M" },
          { label: "C", text: "0.56 M" },
          { label: "D", text: "0.70 M" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：等滲透濃度對應質量變化為 0%（無淨吸水或失水）。",
            "步驟 2：0.3 M 時 +4%、0.5 M 時 −6%，線性內插：0.3 + 0.2 × (4 / (4 + 6)) = 0.3 + 0.08 = 0.38 M。"
          ],
          conceptBasis: "組織質量變化曲線與 0% 水平軸的交點即為該植物細胞之等滲透濃度。",
          optionAnalysis: {
            A: "錯誤原因：0.18 M 處質量仍明顯增加（低張溶液），非等張。",
            B: "正確原因：線性內插於 0.3 M (+4%) 與 0.5 M (−6%) 之間恰為 0.38 M。",
            C: "錯誤原因：0.56 M 已處於明顯失水區段（高張溶液）。",
            D: "錯誤原因：0.70 M 失水達 15%，遠高於細胞滲透壓。"
          }
        }
      },
      {
        id: "bio-b2-2-u2-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "園藝新手為盆栽施用過量濃度的化學肥料，隔日發現原本翠綠挺立的植物竟然整株軟垂萎凋（俗稱「肥傷」）。以植物水勢觀點解釋此現象，下列何者正確？",
        options: [
          { label: "A", text: "過量肥料使土壤水勢大幅上升至正值，撐破根毛細胞" },
          { label: "B", text: "肥料離子堵塞氣孔導致植物無法行光合作用" },
          { label: "C", text: "土壤溶液溶質濃度過高使土壤水勢降得比根毛細胞更負，導致根部無法吸水甚至反滲透失水" },
          { label: "D", text: "高濃度肥料直接將木質部導管中的水柱凍結" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：過量肥料離子大幅降低土壤溶質勢（Ψs 變得極負），使 Ψ土壤 < Ψ根毛。",
            "步驟 2：水分自較高水勢的根毛流向較低水勢的土壤，植物失水喪失膨壓而萎凋。"
          ],
          conceptBasis: "土壤水勢低於根毛細胞水勢時即發生生理乾旱（反滲透失水）。",
          optionAnalysis: {
            A: "錯誤原因：加入溶質只會使水勢「下降（變負）」，不會升至正值。",
            B: "錯誤原因：肥料施於土壤中，直接造成根部滲透失水，非堵塞葉片氣孔。",
            C: "正確原因：土壤水勢低於根細胞水勢導致失水與膨壓喪失。",
            D: "錯誤原因：與結冰無關，純屬滲透水勢逆轉。"
          }
        }
      },
      {
        id: "bio-b2-2-u2-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗素養",
        stem: "生物學家常利用「蚜蟲口針法」採集純淨的植物韌皮部篩管汁液：待蚜蟲將口針刺入單一篩管後，以雷射切斷蚜蟲身體僅留口針於莖上，發現汁液仍持續自口針切口湧出長達數小時。此現象最直接證實了韌皮部的哪項物理特性？",
        options: [
          { label: "A", text: "韌皮部篩管內部處於強烈的負壓張力狀態" },
          { label: "B", text: "蚜蟲口針內藏有微型幫浦能主動抽取汁液" },
          { label: "C", text: "韌皮部主要運輸無機鹽與純水，不含任何糖分" },
          { label: "D", text: "韌皮部篩管內部維持顯著的正靜水壓（高膨壓），符合壓力流學說預期" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：蚜蟲身體已切除，無任何外力抽吸，汁液仍自動由口針湧出。",
            "步驟 2：證明篩管內壓力大於外界大氣壓（正壓），與供源吸水建立高膨壓的壓力流學說一致。"
          ],
          conceptBasis: "木質部日間呈負壓（切開會吸入空氣），韌皮部篩管呈正壓（刺入會自動湧出汁液）。",
          optionAnalysis: {
            A: "錯誤原因：若為負壓，切斷口針後應是吸入空氣而非湧出汁液。",
            B: "錯誤原因：僅留無生命的口針管，無任何主動抽吸器官。",
            C: "錯誤原因：分析湧出汁液可知富含高濃度蔗糖（常達 10%~30%）。",
            D: "正確原因：汁液自發湧出直接證明篩管內的高正靜水壓。"
          }
        }
      },
      {
        id: "bio-b2-2-u2-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 離子生理",
        stem: "[超綱延伸] 研究人員分離出擬南芥的離層酸（ABA）受體功能喪失突變株，在正常澆水與停止澆水 5 天後分別測量其葉片蒸散速率與含水量。與野生型植株相比，該突變株最可能表現出何種表型？",
        options: [
          { label: "A", text: "不論澆水與否，氣孔永遠緊閉而無法進行光合作用" },
          { label: "B", text: "停水逆境下無法接收 ABA 訊號關閉氣孔，蒸散持續過高而比野生型更快萎凋死亡" },
          { label: "C", text: "抗旱能力大幅增強，能在極度缺水環境中存活更久" },
          { label: "D", text: "葉片會自動將氣孔全數轉化為排水孔" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：ABA 結合保衛細胞受體是乾旱關閉氣孔的必要訊號步驟。",
            "步驟 2：受體缺失使突變株在缺水時對 ABA「失聰」，氣孔持續張開大量散失水分，呈現嚴重萎凋表型（wilty mutant）。"
          ],
          conceptBasis: "ABA 訊號傳遞缺陷（合成或受體突變）皆導致植物喪失抗旱關氣孔能力而極易萎凋。",
          optionAnalysis: {
            A: "錯誤原因：缺乏 ABA 訊號是「關不起來」，而非永遠緊閉。",
            B: "正確原因：無法感知 ABA 觸發 K+ 外流關氣孔，加速脫水萎凋。",
            C: "錯誤原因：喪失抗旱保水機制會使抗旱能力大幅下降。",
            D: "錯誤原因：氣孔與排水孔構造不同，不會互相轉化。"
          }
        }
      },
      {
        id: "bio-b2-2-u2-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 水勢推論",
        stem: "[超綱延伸] 若將某具完整細胞壁的植物細胞置於一高張蔗糖溶液中，一段時間後達到平衡並觀察到明顯質壁分離（細胞膜縮離細胞壁）。已知平衡時外界溶液水勢為 −1.10 MPa，則此時該植物細胞的壓力勢（Ψp）與溶質勢（Ψs）分別為何？",
        options: [
          { label: "A", text: "Ψp = +1.10 MPa，Ψs = 0 MPa" },
          { label: "B", text: "Ψp = −1.10 MPa，Ψs = 0 MPa" },
          { label: "C", text: "Ψp = +0.55 MPa，Ψs = −1.65 MPa" },
          { label: "D", text: "Ψp = 0 MPa，Ψs = −1.10 MPa" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：發生質壁分離時，原生質體已脫離細胞壁，細胞壁不再施予膨壓，故 Ψp = 0 MPa。",
            "步驟 2：滲透平衡時 Ψ細胞 = Ψ外界 = −1.10 MPa；由 Ψ = Ψs + Ψp 得 Ψs = −1.10 − 0 = −1.10 MPa。"
          ],
          conceptBasis: "質壁分離細胞之壓力勢 Ψp 必為 0，平衡時細胞溶質勢即等於外界水勢。",
          optionAnalysis: {
            A: "錯誤原因：細胞內含溶質，Ψs 不可能為 0，且質壁分離無正膨壓。",
            B: "錯誤原因：質壁分離時細胞內不會產生 −1.10 MPa 負壓，而是 Ψp 降至 0。",
            C: "錯誤原因：若仍有 +0.55 MPa 膨壓代表原生質體緊貼細胞壁，尚未質壁分離。",
            D: "正確原因：質壁分離 Ψp = 0，平衡時 Ψs = Ψ外界 = −1.10 MPa。"
          }
        }
      }
    ],

    // ==================== b2-2-u3 (6 題: A, C, A, B, C, D) ====================
    "b2-2-u3": [
      {
        id: "bio-b2-2-u3-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗素養",
        stem: "達爾文父子以金絲雀虉草胚芽鞘進行向光性實驗：切除頂端、以不透光鋁箔罩住頂端、或以不透光套筒遮住頂端下方伸長區，再給予單側光照射。下列哪一組處理仍會「明顯向光彎曲」？",
        options: [
          { label: "A", text: "以不透光套筒遮住頂端下方伸長區，但讓胚芽鞘頂端暴露於單側光" },
          { label: "B", text: "切除胚芽鞘頂端後給予單側光" },
          { label: "C", text: "以不透光鋁箔完全罩住胚芽鞘頂端" },
          { label: "D", text: "於頂端與伸長區之間水平插入完全不透水的雲母片" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：感光部位與生長素產生部位皆為「胚芽鞘頂端」，實際彎曲伸長部位為「頂端下方伸長區」。",
            "步驟 2：僅遮住伸長區並不影響頂端感光與 IAA 橫向／向下運輸，故仍會向光彎曲。"
          ],
          conceptBasis: "頂端感光產 IAA，下方伸長區反應彎曲；若插入雲母片阻斷 IAA 下運則停止彎曲。",
          optionAnalysis: {
            A: "正確原因：頂端正常感光並向下傳遞不等量 IAA，下方伸長區照常向光彎曲。",
            B: "錯誤原因：切除頂端失去感光與 IAA 來源，不生長亦不彎曲。",
            C: "錯誤原因：頂端無法感光，IAA 均勻下運，僅直立向上生長不彎曲。",
            D: "錯誤原因：雲母片完全阻斷 IAA 向下運輸，無法彎曲。"
          }
        }
      },
      {
        id: "bio-b2-2-u3-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "將一顆成熟的紅蘋果與數根尚未成熟的青香蕉一同裝入密封塑膠袋中置於室溫，兩天後青香蕉便迅速轉黃變軟香甜；但若在袋內同時放入可氧化分解乙烯的高錳酸鉀（KMnO4）吸附包，青香蕉轉黃速度大幅減緩。此實驗證實成熟蘋果釋放的催熟物質具有何種特性？",
        options: [
          { label: "A", text: "必須透過韌皮部嫁接接觸才能傳遞的非揮發性蛋白質" },
          { label: "B", text: "屬於可溶於水的離層酸（ABA）液滴" },
          { label: "C", text: "屬於可經空氣擴散且能被 KMnO4 氧化去除的氣態植物激素「乙烯」" },
          { label: "D", text: "屬於只在完全黑暗下才產生作用的光敏素 Pfr" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：密封袋中蘋果與香蕉未嫁接卻能互相影響，證明該訊號為氣態分子。",
            "步驟 2：乙烯（C2H4）具碳碳雙鍵，極易被 KMnO4 氧化去除，故加入吸附包即延緩催熟。"
          ],
          conceptBasis: "乙烯為唯一氣態植物激素，以正回饋促進更年期果實後熟，工業常以 KMnO4 除乙烯保鮮。",
          optionAnalysis: {
            A: "錯誤原因：乙烯為小分子氣體（C2H4），非蛋白質，無需組織接觸即可空氣擴散。",
            B: "錯誤原因：ABA 非氣態且主要功能為休眠與抗旱關氣孔，非果實催熟氣體。",
            C: "正確原因：氣態乙烯經空氣擴散催熟，並可被 KMnO4 氧化清除。",
            D: "錯誤原因：光敏素為胞內受光色素蛋白，不會釋放至空氣中。"
          }
        }
      },
      {
        id: "bio-b2-2-u3-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "圖表判讀",
        stem: "已知甲植物（短日照）與乙植物（長日照）的臨界夜長皆為 10 小時。若將兩者一同置於「15 小時光照 / 9 小時黑暗」的人工生長箱中培養數週，兩者的開花結果應為何？",
        options: [
          { label: "A", text: "甲植物不開花，乙植物開花" },
          { label: "B", text: "甲植物開花，乙植物不開花" },
          { label: "C", text: "甲與乙兩植物皆開花" },
          { label: "D", text: "甲與乙兩植物皆不開花" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：比較連續暗期（9 小時）與臨界夜長（10 小時）：9 小時 < 10 小時（屬於短夜）。",
            "步驟 2：甲（短日照＝長夜植物）需暗期 ≥ 10 小時，故不開花；乙（長日照＝短夜植物）需暗期 ≤ 10 小時，故開花。"
          ],
          conceptBasis: "短日照需暗期 ≥ 臨界夜長；長日照需暗期 ≤ 臨界夜長。",
          optionAnalysis: {
            A: "正確原因：9 小時暗期短於 10 小時臨界夜長，故短夜植物（乙）開花、長夜植物（甲）不開。",
            B: "錯誤原因：將短日照與長日照的開花條件顛倒。",
            C: "錯誤原因：當兩者臨界夜長同為 10 小時且暗期為 9 小時時，條件互斥不會同開。",
            D: "錯誤原因：9 小時暗期已充分滿足乙植物（≤ 10 小時）的開花需求。"
          }
        }
      },
      {
        id: "bio-b2-2-u3-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "分科素養",
        stem: "單倍體植物配子體發育過程中，被子植物胚珠內的大孢子母細胞（2n）經減數分裂產生 4 個大孢子（n），其中 3 個退化，僅存 1 個功能大孢子再經 3 次連續有絲分裂形成成熟胚囊。請問同一胚囊內的「卵細胞」與「兩個極核」的遺傳基因組成關係為何？",
        options: [
          { label: "A", text: "三者皆由不同減數分裂產物形成，基因型彼此完全不同" },
          { label: "B", text: "三者皆由同一功能大孢子經有絲分裂產生，因此基因型 100% 完全相同" },
          { label: "C", text: "卵細胞為 n，兩個極核均為 2n" },
          { label: "D", text: "卵細胞來自母本，兩個極核來自花粉管送入的精核" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：僅有 1 個單倍體功能大孢子存活，經 3 次有絲分裂形成 8 個完全相同的單倍體細胞核（含 1 卵核、2 極核、2 助細胞核、3 反足細胞核）。",
            "步驟 2：因全數源自同一大孢子的有絲分裂（不計突變），故卵與兩極核基因型完全相同。"
          ],
          conceptBasis: "成熟胚囊 7 細胞 8 核全源自單一功能大孢子的有絲分裂，故兩極核與卵核基因型完全一致。",
          optionAnalysis: {
            A: "錯誤原因：減數分裂的 4 個大孢子已有 3 個退化，僅剩 1 個進行有絲分裂。",
            B: "正確原因：同一功能大孢子行有絲分裂所產生的所有核基因型完全相同。",
            C: "錯誤原因：每個極核皆為單倍體 n（兩極核合起來才含 2n）。",
            D: "錯誤原因：兩個極核屬於雌配子體（胚囊中央細胞），源自母本而非花粉管。"
          }
        }
      },
      {
        id: "bio-b2-2-u3-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 逆境生理",
        stem: "[超綱延伸] 黑暗中發芽的豌豆幼苗若在出土途中撞擊堅硬石塊，機械壓力會誘發大量乙烯產生，引發經典的「三重反應（Triple Response）」以協助幼苗安全繞過障礙物。下列何者正確描述三重反應的三大形態特徵？",
        options: [
          { label: "A", text: "莖急劇細長伸長、根系停止生長、子葉立刻展開變綠" },
          { label: "B", text: "莖向地垂直向下生長、氣孔全面張開、葉片立即脫落" },
          { label: "C", text: "莖伸長受抑制而變短、莖橫向加粗增強推力、莖呈水平彎曲（增強頂芽鉤）以繞開障礙" },
          { label: "D", text: "花芽立刻分化盛開、胚乳停止分解、頂芽優勢消失" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：乙烯誘導的幼苗三重反應包含：① 抑制莖縱向伸長；② 促進莖橫向加粗；③ 莖水平生長與頂芽鉤彎曲加劇。",
            "步驟 2：短粗的莖能承受更大機械阻力，並水平繞過上方石塊再重新向上破土。"
          ],
          conceptBasis: "三重反應是乙烯幫助地下幼苗克服機械障礙破土而出的經典形態適應。",
          optionAnalysis: {
            A: "錯誤原因：細長脆弱反而容易折斷，三重反應是「抑制伸長＋加粗」。",
            B: "錯誤原因：幼苗尚未出土且無葉片脫落現象。",
            C: "正確原因：短、粗、水平彎曲三特徵正是乙烯誘導的三重反應。",
            D: "錯誤原因：剛萌發幼苗不會立即分化花芽。"
          }
        }
      },
      {
        id: "bio-b2-2-u3-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 陰影逃避",
        stem: "[超綱延伸] 生長於森林樹冠下層的喜陽草本植物，當上方樹葉遮蔽陽光時，穿透樹冠到達下層的光線中「遠紅光（FR）比例大幅上升、紅光（R）大幅減少（因上方葉綠素吸收紅光）」。此低 R/FR 比值透過光敏素引發的「陰影逃避反應（Shade avoidance）」最可能為何？",
        options: [
          { label: "A", text: "光敏素大量轉為 Pfr，抑制莖部伸長使其維持矮小蓮座狀" },
          { label: "B", text: "光敏素大量轉為 Pfr，促進氣孔永久關閉並進入休眠" },
          { label: "C", text: "光敏素完全分解消失，植物改行無氧呼吸取代光合作用" },
          { label: "D", text: "高比例遠紅光使活性 Pfr 轉回非活性 Pr，解除對莖伸長的抑制，促使莖節急劇拉長以搶奪上方陽光" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：上方葉片吸收紅光（660 nm）並透射／反射遠紅光（730 nm），造成樹冠下 R/FR 比值極低。",
            "步驟 2：遠紅光將 Pfr 轉為 Pr，活化 PIF 轉錄因子與 IAA 合成，促使莖部快速徒長突破陰影。"
          ],
          conceptBasis: "陰影逃避反應利用光敏素感測低 R/FR 比值（高 Pr/Pfr），優先將資源投入莖部伸長爭光。",
          optionAnalysis: {
            A: "錯誤原因：遠紅光會將 Pfr 轉回 Pr（降低 Pfr），且反應是「促進伸長」而非矮化。",
            B: "錯誤原因：高遠紅光降低 Pfr，也不會導致永久休眠。",
            C: "錯誤原因：光敏素可逆轉換而非消失，植物仍行正常光合與有氧呼吸。",
            D: "正確原因：Pfr 轉回 Pr 觸發莖節快速伸長與頂芽優勢增強，以搶奪冠層光源。"
          }
        }
      }
    ]
  };

  var generators = [
    // ==================== b2-1-u1 Generators (3 組) ====================
    {
      templateId: "bio-b2-1-u1-gen1",
      unitId: "b2-1-u1",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        // 選取整除比例 [S]/Km = k，避免浮點誤差且保證 4 選項嚴格互異
        var kList = [1, 2, 3, 4, 5];
        var kmList = [2, 3, 4, 5, 6, 8];
        var multList = [12, 15, 18, 20, 24, 30];
        var k = kList[(v + s) % kList.length];
        var Km = kmList[(v * 2 + s) % kmList.length];
        var S = k * Km;
        // Vmax 選為 (k + 1) 的倍數
        var Vmax = (k + 1) * multList[(v * 3 + s) % multList.length];
        var rate = (Vmax * S) / (Km + S); // = k * mult
        // 誘答保證與 rate 互異：
        // d1: Vmax / (k + 1) -> 當 k=1 時 d1 = Vmax/2 = rate！故分開設計
        // 直接使用三個數學上恆互異的錯誤公式：
        // 若 k=1: rate = Vmax/2 -> d1 = Vmax*(1/4), d2 = Vmax*(3/4), d3 = Vmax
        // 一般: rate = k/(k+1) * Vmax
        var d1 = k === 1 ? Vmax * 0.25 : (Vmax * 1) / (k + 1); // 倒置分子分母取 1/(k+1)
        var d2 = k === 1 ? Vmax * 0.75 : Vmax * 0.5; // 誤用 1/2 Vmax
        var d3 = Vmax; // 誤認已達飽和 Vmax
        // 檢查 k=2 時 rate = 2/3 Vmax, d1 = 1/3 Vmax, d2 = 1/2 Vmax, d3 = Vmax -> 全互異!
        // k=3: 3/4, 1/4, 1/2, 1 -> 全互異!
        // k=4: 4/5, 1/5, 1/2, 1 -> 全互異!
        // k=5: 5/6, 1/6, 1/2, 1 -> 全互異!

        var stem =
          "某酵素遵循米氏動力學（Michaelis-Menten），其最大反應速率 Vmax = " +
          Vmax +
          " μmol/min，米氏常數 Km = " +
          Km +
          " mM。當受質濃度 [S] = " +
          S +
          " mM 時，此酵素的催化反應速率 v 為多少 μmol/min？";

        return packQuestion({
          templateId: "bio-b2-1-u1-gen1",
          unitId: "b2-1-u1",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: fmt(rate, 1) + " μmol/min",
            reason:
              "正確原因：代入 v = Vmax × [S] / (Km + [S]) = " +
              Vmax +
              " × " +
              S +
              " / (" +
              Km +
              " + " +
              S +
              ") = " +
              fmt(rate, 1) +
              " μmol/min。"
          },
          distractors: [
            {
              text: fmt(d1, 1) + " μmol/min",
              reason: "錯誤原因：誤將分子 [S] 代錯為 Km 或漏乘倍數因子，導致速率低估。"
            },
            {
              text: fmt(d2, 1) + " μmol/min",
              reason: "錯誤原因：未正確套用 [S]/(Km+[S]) 比例，錯用固定比例估算。"
            },
            {
              text: fmt(d3, 1) + " μmol/min",
              reason: "錯誤原因：誤以為受質濃度達 " + S + " mM 即已達無限大飽和速率 Vmax。"
            }
          ],
          steps: [
            "步驟 1：寫出米氏方程式：v = Vmax × [S] / (Km + [S])。",
            "步驟 2：代入 Vmax = " + Vmax + "、Km = " + Km + "、[S] = " + S + "。",
            "步驟 3：計算 v = " + Vmax + " × " + S + " / " + (Km + S) + " = " + fmt(rate, 1) + " μmol/min。"
          ],
          conceptBasis: "米氏方程式 v = Vmax [S] / (Km + [S]) 描述受質濃度與初始反應速率之雙曲關係。"
        });
      }
    },
    {
      templateId: "bio-b2-1-u1-gen2",
      unitId: "b2-1-u1",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var kmList = [2.0, 2.5, 3.0, 4.0, 5.0, 6.0];
        var kiList = [1.0, 2.0, 4.0, 5.0];
        var ratioList = [1, 2, 3, 4]; // [I] / Ki
        var Km = kmList[(v + s) % kmList.length];
        var Ki = kiList[(v * 2 + s) % kiList.length];
        var r = ratioList[(v * 3 + s) % ratioList.length];
        var concI = Ki * r;
        var KmApp = Km * (1 + r); // 正解 > Km
        var d1 = Km / (1 + r); // 誤除 (1 + [I]/Ki)
        var d2 = Km * r; // 漏加 1（注意 r=1 時 d2 = Km，改用 Km*(r+2) 保互異）
        if (r === 1) d2 = Km * 3;
        var d3 = Km; // 誤以為競爭性抑制不改變 Km

        var stem =
          "[超綱延伸] 某酵素原米氏常數 Km = " +
          fmt(Km, 1) +
          " mM。若加入濃度 [I] = " +
          fmt(concI, 1) +
          " mM 的競爭性抑制劑（其抑制常數 Ki = " +
          fmt(Ki, 1) +
          " mM），依表觀米氏常數公式 Km' = Km (1 + [I]/Ki)，加入抑制劑後的表觀米氏常數 Km' 為何？";

        return packQuestion({
          templateId: "bio-b2-1-u1-gen2",
          unitId: "b2-1-u1",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: {
            text: fmt(KmApp, 2) + " mM",
            reason:
              "正確原因：競爭性抑制使 Km' = Km(1 + [I]/Ki) = " +
              fmt(Km, 1) +
              " × (1 + " +
              r +
              ") = " +
              fmt(KmApp, 2) +
              " mM。"
          },
          distractors: [
            {
              text: fmt(d1, 2) + " mM",
              reason: "錯誤原因：誤將 (1 + [I]/Ki) 當作除數而非乘數，違反競爭性抑制使表觀 Km 增大的原則。"
            },
            {
              text: fmt(d2, 2) + " mM",
              reason: "錯誤原因：係數計算漏加或錯加常數 1，導致倍數偏差。"
            },
            {
              text: fmt(d3, 2) + " mM",
              reason: "錯誤原因：誤認競爭性抑制不改變表觀 Km（不改變 Km 的是純非競爭性抑制）。"
            }
          ],
          steps: [
            "步驟 1：計算抑制劑倍率 [I]/Ki = " + fmt(concI, 1) + " / " + fmt(Ki, 1) + " = " + r + "。",
            "步驟 2：代入 Km' = Km × (1 + [I]/Ki) = " + fmt(Km, 1) + " × " + (1 + r) + " = " + fmt(KmApp, 2) + " mM。"
          ],
          conceptBasis: "競爭性抑制劑使表觀 Km' = Km(1 + [I]/Ki) 增大，而 Vmax 維持不變。"
        });
      }
    },
    {
      templateId: "bio-b2-1-u1-gen3",
      unitId: "b2-1-u1",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var aeroMolList = [2, 3, 4, 5, 6, 8];
        var fermMolList = [4, 6, 8, 10, 12, 16];
        var mAero = aeroMolList[(v + s) % aeroMolList.length];
        var mFerm = fermMolList[(v * 2 + s) % fermMolList.length];
        var totalATP = mAero * 32 + mFerm * 2;
        var d1 = (mAero + mFerm) * 32; // 誤把發酵也算 32 ATP
        var d2 = (mAero + mFerm) * 2; // 誤把有氧也算 2 ATP
        var d3 = mAero * 32; // 漏算發酵作用的 ATP

        var stem =
          "假設酵母菌每完全有氧呼吸分解 1 mol 葡萄糖可淨產生 32 mol ATP，每酒精發酵分解 1 mol 葡萄糖僅淨產生 2 mol ATP。若某酵母菌族群共消耗了 " +
          (mAero + mFerm) +
          " mol 葡萄糖，其中 " +
          mAero +
          " mol 走有氧呼吸、" +
          mFerm +
          " mol 走酒精發酵，則總計約可淨產生多少 mol ATP？";

        return packQuestion({
          templateId: "bio-b2-1-u1-gen3",
          unitId: "b2-1-u1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 2,
          stem: stem,
          correct: {
            text: totalATP + " mol ATP",
            reason:
              "正確原因：有氧產能 " +
              mAero +
              " × 32 = " +
              mAero * 32 +
              " mol，加上發酵產能 " +
              mFerm +
              " × 2 = " +
              mFerm * 2 +
              " mol，合計 " +
              totalATP +
              " mol ATP。"
          },
          distractors: [
            {
              text: d1 + " mol ATP",
              reason: "錯誤原因：誤將全部 " + (mAero + mFerm) + " mol 葡萄糖都以有氧呼吸 32 ATP 計。"
            },
            {
              text: d2 + " mol ATP",
              reason: "錯誤原因：誤將全部葡萄糖皆以無氧發酵 2 ATP 計。"
            },
            {
              text: d3 + " mol ATP",
              reason: "錯誤原因：僅計入有氧呼吸產能而遺漏酒精發酵糖解階段的 " + mFerm * 2 + " mol ATP。"
            }
          ],
          steps: [
            "步驟 1：有氧呼吸淨產 ATP = " + mAero + " × 32 = " + mAero * 32 + " mol。",
            "步驟 2：酒精發酵淨產 ATP = " + mFerm + " × 2 = " + mFerm * 2 + " mol。",
            "步驟 3：加總得 " + totalATP + " mol ATP。"
          ],
          conceptBasis: "有氧呼吸經氧化磷酸化可產約 32 ATP/葡萄糖，遠高於發酵作用糖解淨得的 2 ATP/葡萄糖。"
        });
      }
    },

    // ==================== b2-1-u2 Generators (3 組) ====================
    {
      templateId: "bio-b2-1-u2-gen1",
      unitId: "b2-1-u2",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var totalList = [500, 1000, 2000];
        var rfList = [8, 12, 14, 16, 18, 22, 24, 28]; // 偶數百分比確保兩重組型等分整數
        var N = totalList[(v + s) % totalList.length];
        var rf = rfList[(v * 3 + s) % rfList.length];
        var recombTotal = (N * rf) / 100;
        var rEach = recombTotal / 2;
        var pEach = (N - recombTotal) / 2;
        var d1 = rf / 2; // 只算單一種重組型
        var d2 = 100 - rf; // 誤算親代型總百分比
        var d3 = (100 - rf) / 2; // 誤算單一種親代型百分比

        var stem =
          "將雙異型合子果蠅（AaBb）與雙隱性個體（aabb）進行試交，共獲得 " +
          N +
          " 隻子代：AaBb " +
          pEach +
          " 隻、aabb " +
          pEach +
          " 隻、Aabb " +
          rEach +
          " 隻、aaBb " +
          rEach +
          " 隻。請問 A 與 B 兩基因的互換率與遺傳圖距為何？";

        return packQuestion({
          templateId: "bio-b2-1-u2-gen1",
          unitId: "b2-1-u2",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem: stem,
          correct: {
            text: rf + "%（" + rf + " cM）",
            reason:
              "正確原因：重組型合計 " +
              rEach +
              " + " +
              rEach +
              " = " +
              recombTotal +
              " 隻，互換率 = " +
              recombTotal +
              " / " +
              N +
              " × 100% = " +
              rf +
              "%（" +
              rf +
              " cM）。"
          },
          distractors: [
            {
              text: d1 + "%（" + d1 + " cM）",
              reason: "錯誤原因：僅計算單一種重組型（" + rEach + " 隻），漏加另一互補重組型。"
            },
            {
              text: d2 + "%（" + d2 + " cM）",
              reason: "錯誤原因：誤將「親代型總比例」當作互換率（互換率上限為 50%）。"
            },
            {
              text: d3 + "%（" + d3 + " cM）",
              reason: "錯誤原因：誤以單一種親代型比例作為互換率。"
            }
          ],
          steps: [
            "步驟 1：數量較少的 Aabb（" + rEach + "）與 aaBb（" + rEach + "）為重組型，合計 " + recombTotal + " 隻。",
            "步驟 2：互換率 RF = (" + recombTotal + " / " + N + ") × 100% = " + rf + "%。",
            "步驟 3：依定義 1% 互換率 = 1 cM，故圖距為 " + rf + " cM。"
          ],
          conceptBasis: "試交子代中重組型總數除以子代總數即為互換率 RF，數值上等於圖距 cM。"
        });
      }
    },
    {
      templateId: "bio-b2-1-u2-gen2",
      unitId: "b2-1-u2",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        // 順式 AB/ab 自交，互換率 r (%)，求子代雙隱性 aabb 機率 = [(1 - r)/2]^2
        var rfList = [10, 20, 30, 40];
        var rf = rfList[(v + s) % rfList.length];
        var pAb = (100 - rf) / 2; // ab 配子百分比 (%)
        var probAabb = (pAb * pAb) / 100; // 百分比 (%)，例 rf=20 -> pAb=40 -> 16.00%
        var d1 = (rf / 2) * (rf / 2) / 100; // 誤用重組配子平方 (例 1.00%)
        var d2 = pAb; // 忘記自交需兩配子相乘，直接答 40.00%
        var d3 = 6.25; // 誤套獨立分配 1/16 = 6.25%（檢查 rf=10: 20.25, rf=20: 16, rf=30: 12.25, rf=40: 9，皆 ≠ 6.25 且 d1 ∈ {0.25, 1, 2.25, 4} 全互異!）

        var stem =
          "某雙子葉植物基因 A 與 B 位於同一條染色體上且互換率為 " +
          rf +
          "%。現將一株順式異型合子（AB/ab）進行自花授粉（自交），假設雌雄配子互換率相同，則子代出現雙隱性個體（aabb）的機率為何？";

        return packQuestion({
          templateId: "bio-b2-1-u2-gen2",
          unitId: "b2-1-u2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: fmt(probAabb, 2) + "%",
            reason:
              "正確原因：順式親代產生 ab 配子比例為 (100% − " +
              rf +
              "%) / 2 = " +
              pAb +
              "%，自交得 aabb 機率 = (" +
              fmt(pAb / 100, 2) +
              ")² = " +
              fmt(probAabb, 2) +
              "%。"
          },
          distractors: [
            {
              text: fmt(d1, 2) + "%",
              reason: "錯誤原因：誤將重組配子比例（" + rf / 2 + "%）平方，適用於反式（Ab/aB）而非順式（AB/ab）。"
            },
            {
              text: fmt(d2, 2) + "%",
              reason: "錯誤原因：直接以單一親代產生 ab 配子的比例作答，忘記自交需雌雄兩配子機率相乘。"
            },
            {
              text: fmt(d3, 2) + "%",
              reason: "錯誤原因：誤套孟德爾獨立分配律 1/16 = 6.25%，忽略兩基因具連鎖關係。"
            }
          ],
          steps: [
            "步驟 1：順式 AB/ab 親代型配子（AB、ab）共佔 100% − " + rf + "% = " + (100 - rf) + "%，故 ab 配子佔 " + pAb + "%。",
            "步驟 2：自交產生 aabb 需雌雄皆為 ab 配子，機率 = (" + fmt(pAb / 100, 2) + ")² = " + fmt(probAabb, 2) + "%。"
          ],
          conceptBasis: "順式連鎖個體（AB/ab）親代型配子各佔 (1−r)/2；自交得雙隱性子代機率為 [(1−r)/2]²。"
        });
      }
    },
    {
      templateId: "bio-b2-1-u2-gen3",
      unitId: "b2-1-u2",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        // 固定 N = 1000，兩段 RF1, RF2 選乾淨整數使期望 DCO 為整數且實測 DCO 產生乾淨干擾值 I
        var cases = [
          { rf1: 10, rf2: 20, obs: 8 },  // exp=20, C=0.40, I=0.60
          { rf1: 10, rf2: 30, obs: 9 },  // exp=30, C=0.30, I=0.70
          { rf1: 20, rf2: 20, obs: 12 }, // exp=40, C=0.30, I=0.70
          { rf1: 20, rf2: 25, obs: 15 }, // exp=50, C=0.30, I=0.70
          { rf1: 15, rf2: 20, obs: 12 }, // exp=30, C=0.40, I=0.60
          { rf1: 10, rf2: 20, obs: 4 },  // exp=20, C=0.20, I=0.80
          { rf1: 20, rf2: 25, obs: 20 }, // exp=50, C=0.40, I=0.60
          { rf1: 10, rf2: 25, obs: 5 }   // exp=25, C=0.20, I=0.80
        ];
        var c = cases[(v + s) % cases.length];
        var N = 1000;
        var expDco = (c.rf1 * c.rf2 * N) / 10000;
        var C = c.obs / expDco;
        var I = 1 - C;
        var d1 = C; // 誤將併發係數 C 當作干擾值 I（C ∈ {0.2,0.3,0.4}, I ∈ {0.6,0.7,0.8}，恆互異！）
        var d2 = 1 - (c.obs / N); // 誤直接除以總數 1000
        var d3 = (expDco - c.obs) / 100; // 誤以差值除以 100（值 ∈ {0.12,0.21,0.28,0.35,0.18,0.16,0.30,0.20} -> 注意 c[7] exp=25 obs=5 -> d3=0.20 == C=0.20！改用明確互異值）
        d3 = 1 + C; // 誤用 1 + C（必 > 1，恆與 I, C, d2 互異）

        var stem =
          "[超綱延伸] 某三點測交實驗共得 " +
          N +
          " 隻子代，已知染色體上基因順序為 A–B–C，計算得區段 A–B 圖距為 " +
          c.rf1 +
          " cM、區段 B–C 圖距為 " +
          c.rf2 +
          " cM，而實測雙互換（DCO）子代共 " +
          c.obs +
          " 隻。請問該染色體區段的干擾值（I）為何？";

        return packQuestion({
          templateId: "bio-b2-1-u2-gen3",
          unitId: "b2-1-u2",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: {
            text: fmt(I, 2),
            reason:
              "正確原因：期望雙互換 = " +
              fmt(c.rf1 / 100, 2) +
              " × " +
              fmt(c.rf2 / 100, 2) +
              " × " +
              N +
              " = " +
              expDco +
              " 隻；併發係數 C = " +
              c.obs +
              "/" +
              expDco +
              " = " +
              fmt(C, 2) +
              "；干擾值 I = 1 − C = " +
              fmt(I, 2) +
              "。"
          },
          distractors: [
            {
              text: fmt(d1, 2),
              reason: "錯誤原因：" + fmt(d1, 2) + " 是併發係數（C = 實測/期望），忘記以 1 − C 換算干擾值 I。"
            },
            {
              text: fmt(d2, 2),
              reason: "錯誤原因：誤將實測雙互換數直接除以總子代數 1000 再以 1 相減，未先求期望 DCO。"
            },
            {
              text: fmt(d3, 2),
              reason: "錯誤原因：誤將公式寫成 1 + C，且正干擾值 I 必小於或等於 1。"
            }
          ],
          steps: [
            "步驟 1：計算期望雙互換數 = RF(A-B) × RF(B-C) × N = " + fmt(c.rf1 / 100, 2) + " × " + fmt(c.rf2 / 100, 2) + " × 1000 = " + expDco + " 隻。",
            "步驟 2：計算併發係數 C = 實測 DCO / 期望 DCO = " + c.obs + " / " + expDco + " = " + fmt(C, 2) + "。",
            "步驟 3：干擾值 I = 1 − C = 1 − " + fmt(C, 2) + " = " + fmt(I, 2) + "。"
          ],
          conceptBasis: "染色體干擾值 I = 1 − C = 1 − (實測 DCO / 期望 DCO)，衡量一次互換對鄰近互換的抑制程度。"
        });
      }
    },

    // ==================== b2-1-u3 Generators (3 組) ====================
    {
      templateId: "bio-b2-1-u3-gen1",
      unitId: "b2-1-u3",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var n0List = [2, 3, 4, 5, 6, 10];
        var cycList = [4, 5, 6, 7, 8];
        var n0 = n0List[(v + s) % n0List.length];
        var cyc = cycList[(v * 2 + s) % cycList.length];
        var ans = n0 * Math.pow(2, cyc);
        var d1 = n0 * Math.pow(2, cyc - 1); // 少算 1 個循環
        var d2 = n0 * Math.pow(2, cyc + 1); // 多算 1 個循環（恆大於 ans，與 d1、d3 嚴格互異）
        var d3 = n0 * cyc; // 誤用線性乘法

        var stem =
          "假設 PCR 反應的擴增效率為理想 100%（每循環目標雙股 DNA 數加倍）。若反應起始時試管內含有 " +
          n0 +
          " 個目標雙股 DNA 分子，經過 " +
          cyc +
          " 個完整 PCR 循環後，理論上共有多少個目標雙股 DNA 分子？";

        return packQuestion({
          templateId: "bio-b2-1-u3-gen1",
          unitId: "b2-1-u3",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 2,
          stem: stem,
          correct: {
            text: ans + " 個",
            reason: "正確原因：依 PCR 指數擴增公式 N = N0 × 2ⁿ = " + n0 + " × 2^" + cyc + " = " + ans + " 個。"
          },
          distractors: [
            {
              text: d1 + " 個",
              reason: "錯誤原因：將循環數誤代為 " + (cyc - 1) + " 次，少算了一輪加倍。"
            },
            {
              text: d2 + " 個",
              reason: "錯誤原因：漏乘初始模板數 N0 或將指數多加 1，導致倍數錯誤。"
            },
            {
              text: d3 + " 個",
              reason: "錯誤原因：誤將指數擴增當作線性乘法（" + n0 + " × " + cyc + "）。"
            }
          ],
          steps: [
            "步驟 1：PCR 理論擴增公式為 N = N0 × 2ⁿ。",
            "步驟 2：代入 N0 = " + n0 + "、n = " + cyc + "，計算 2^" + cyc + " = " + Math.pow(2, cyc) + "。",
            "步驟 3：N = " + n0 + " × " + Math.pow(2, cyc) + " = " + ans + " 個。"
          ],
          conceptBasis: "PCR 每經一輪變性－黏合－延長即令目標雙股 DNA 數量加倍，呈 N0 × 2ⁿ 成長。"
        });
      }
    },
    {
      templateId: "bio-b2-1-u3-gen2",
      unitId: "b2-1-u3",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var cutList = [2, 3, 4, 5, 6];
        var k = cutList[(v + s) % cutList.length];
        var isCircular = (v + s) % 2 === 0;
        var topoName = isCircular ? "環狀質體 DNA" : "線性雙股 DNA";
        var ans = isCircular ? k : k + 1;
        var d1 = isCircular ? k + 1 : k; // 混淆環狀與線性
        var d2 = k * 2; // 誤以為雙股切割會讓片段數加倍
        var d3 = k - 1; // 少算 1 段（k >= 2 時，k-1 < k < k+1 < 2k 嚴格遞增，全互異）

        var stem =
          "某一段「" +
          topoName +
          "」分子上共有 " +
          k +
          " 個彼此分開的限制酶 BamHI 辨識切位。若加入足量 BamHI 進行完全切割，反應結束後經凝膠電泳理論上會產生幾段 DNA 片段（假設各片段長度皆不相同）？";

        return packQuestion({
          templateId: "bio-b2-1-u3-gen2",
          unitId: "b2-1-u3",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem: stem,
          correct: {
            text: ans + " 段",
            reason:
              isCircular
                ? "正確原因：環狀 DNA 有 " + k + " 個切位時，切開恰得 " + k + " 個線性片段。"
                : "正確原因：線性 DNA 有 " + k + " 個切位時，切開可得 " + k + " + 1 = " + (k + 1) + " 個片段。"
          },
          distractors: [
            {
              text: d1 + " 段",
              reason: "錯誤原因：混淆了環狀質體（k 段）與線性 DNA（k + 1 段）的切割拓撲規則。"
            },
            {
              text: d2 + " 段",
              reason: "錯誤原因：限制酶同時切斷同一切位的雙股磷酸二酯鍵，不會使雙股片段數乘以 2。"
            },
            {
              text: d3 + " 段",
              reason: "錯誤原因：切位數與片段數加減關係推算錯誤。"
            }
          ],
          steps: [
            "步驟 1：確認 DNA 拓撲形狀為「" + topoName + "」。",
            "步驟 2：套用公式：" + (isCircular ? "環狀 DNA 片段數 = 切位數 = " + k : "線性 DNA 片段數 = 切位數 + 1 = " + k + " + 1 = " + ans) + " 段。"
          ],
          conceptBasis: "完全酶切時，環狀 DNA 產生與切位數相等之片段（k），線性 DNA 則多出 1 段（k + 1）。"
        });
      }
    },
    {
      templateId: "bio-b2-1-u3-gen3",
      unitId: "b2-1-u3",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var vecList = [3.2, 3.6, 4.0, 4.4, 4.8];
        var insList = [1.2, 1.5, 1.8, 2.2, 2.5];
        var vecLen = vecList[(v + s) % vecList.length];
        var insLen = insList[(v * 2 + s) % insList.length];
        var totalLen = vecLen + insLen;
        // 雙酶切產生三段：已知兩段，求第三段或插入片段長
        var b1 = Number((vecLen - 0.8).toFixed(1));
        var b2 = Number((insLen + 0.8).toFixed(1));
        // 題目給空質體長度 vecLen，接入外源基因後以雙酶切得三段（已知三段為 segA, segB, segC），求外源基因長度
        var segA = Number((vecLen * 0.5).toFixed(1));
        var segB = Number((totalLen - segA - 1.0).toFixed(1));
        var segC = 1.0;
        var ans = insLen;
        var d1 = totalLen; // 誤答重組質體總長而未扣空質體
        var d2 = Number((vecLen - insLen).toFixed(1)); // 誤以空質體減插入長
        var d3 = Number((segB + segC).toFixed(1)); // 誤將其中兩段直接相加
        if (Math.abs(d2 - ans) < 0.05) d2 = Number((ans + 0.6).toFixed(1));
        if (Math.abs(d3 - ans) < 0.05 || Math.abs(d3 - d1) < 0.05 || Math.abs(d3 - d2) < 0.05) {
          d3 = Number((ans + 1.0).toFixed(1));
        }

        var stem =
          "[超綱延伸] 研究人員將一段未知長度的外源基因插入一個全長 " +
          fmt(vecLen, 1) +
          " kb 的環狀空質體中，建構成重組質體。接著以限制酶完全切割該重組質體並進行電泳，膠片上清晰呈現 " +
          fmt(segA, 1) +
          " kb、" +
          fmt(segB, 1) +
          " kb 與 " +
          fmt(segC, 1) +
          " kb 三條互不重疊的條帶。請問所插入之外源基因長度約為多少 kb？";

        return packQuestion({
          templateId: "bio-b2-1-u3-gen3",
          unitId: "b2-1-u3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: fmt(ans, 1) + " kb",
            reason:
              "正確原因：重組質體總長 = " +
              fmt(segA, 1) +
              " + " +
              fmt(segB, 1) +
              " + " +
              fmt(segC, 1) +
              " = " +
              fmt(totalLen, 1) +
              " kb；扣除空質體 " +
              fmt(vecLen, 1) +
              " kb，得外源基因長 " +
              fmt(ans, 1) +
              " kb。"
          },
          distractors: [
            {
              text: fmt(d1, 1) + " kb",
              reason: "錯誤原因：" + fmt(d1, 1) + " kb 為重組質體全長，忘記減去原本空質體載體的長度。"
            },
            {
              text: fmt(d2, 1) + " kb",
              reason: "錯誤原因：總長度守恆加減方向算錯，未正確扣除空質體長度。"
            },
            {
              text: fmt(d3, 1) + " kb",
              reason: "錯誤原因：誤僅將部分電泳條帶相加而忽略完整質體長度守恆。"
            }
          ],
          steps: [
            "步驟 1：電泳全部條帶長度總和等於重組質體總長：" + fmt(segA, 1) + " + " + fmt(segB, 1) + " + " + fmt(segC, 1) + " = " + fmt(totalLen, 1) + " kb。",
            "步驟 2：外源基因長度 = 重組質體總長 − 空質體長度 = " + fmt(totalLen, 1) + " − " + fmt(vecLen, 1) + " = " + fmt(ans, 1) + " kb。"
          ],
          conceptBasis: "完全酶切後所有獨立 DNA 片段長度總和恆等於原始重組質體全長。"
        });
      }
    },

    // ==================== b2-2-u1 Generators (3 組) ====================
    {
      templateId: "bio-b2-2-u1-gen1",
      unitId: "b2-2-u1",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var yearsList = [20, 25, 30, 40, 50, 60];
        var widthList = [2.0, 2.5, 3.0, 3.5, 4.0]; // mm/年
        var yrs = yearsList[(v + s) % yearsList.length];
        var w = widthList[(v * 2 + s) % widthList.length];
        var woodRadius = (yrs * w) / 10; // cm
        var woodDiam = woodRadius * 2; // cm
        var d1 = woodRadius; // 忘記將半徑乘以 2 換算直徑
        var d2 = woodDiam * 10; // 單位 mm 未換算成 cm
        var d3 = woodDiam / 2 + 1.5; // 誤算近似值
        if (Math.abs(d3 - d1) < 0.05 || Math.abs(d3 - woodDiam) < 0.05) d3 = woodDiam + 4.0;

        var stem =
          "某溫帶雙子葉喬木主幹橫切面中，次級木質部共計有 " +
          yrs +
          " 圈清晰年輪（忽略極細小的中央髓部），已知該樹平均每年單側年輪寬度為 " +
          fmt(w, 1) +
          " mm。試估算此樹幹次級木質部的「直徑」約為多少公分（cm）？";

        return packQuestion({
          templateId: "bio-b2-2-u1-gen1",
          unitId: "b2-2-u1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: {
            text: fmt(woodDiam, 1) + " cm",
            reason:
              "正確原因：木質部半徑 = " +
              yrs +
              " × " +
              fmt(w, 1) +
              " mm = " +
              fmt(yrs * w, 1) +
              " mm = " +
              fmt(woodRadius, 1) +
              " cm；直徑 = 2 × 半徑 = " +
              fmt(woodDiam, 1) +
              " cm。"
          },
          distractors: [
            {
              text: fmt(d1, 1) + " cm",
              reason: "錯誤原因：" + fmt(d1, 1) + " cm 為次級木質部「半徑」，忘記乘以 2 求直徑。"
            },
            {
              text: fmt(d2, 1) + " cm",
              reason: "錯誤原因：忘記將毫米（mm）除以 10 換算為公分（cm）。"
            },
            {
              text: fmt(d3, 1) + " cm",
              reason: "錯誤原因：年輪數與單年平均寬度換算錯誤。"
            }
          ],
          steps: [
            "步驟 1：單側木質部半徑 = 年輪數 × 年均寬度 = " + yrs + " × " + fmt(w, 1) + " = " + fmt(yrs * w, 1) + " mm = " + fmt(woodRadius, 1) + " cm。",
            "步驟 2：樹幹木質部直徑 = 2 × " + fmt(woodRadius, 1) + " = " + fmt(woodDiam, 1) + " cm。"
          ],
          conceptBasis: "維管束形成層每年向內產生一圈早材＋晚材構成年輪，次級木質部直徑為年輪總寬度（半徑）的兩倍。"
        });
      }
    },
    {
      templateId: "bio-b2-2-u1-gen2",
      unitId: "b2-2-u1",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var h0List = [1.2, 1.4, 1.5, 1.6, 1.8]; // m
        var dhList = [0.4, 0.5, 0.6]; // m/yr
        var drList = [0.4, 0.5, 0.6]; // cm/yr 半徑增長
        var yrsList = [4, 5, 6, 8];
        var h0 = h0List[(v + s) % h0List.length];
        var dh = dhList[(v * 2 + s) % dhList.length];
        var dr = drList[(v * 3 + s) % drList.length];
        var yrs = yrsList[(v + s * 2) % yrsList.length];
        var diamInc = dr * 2 * yrs; // cm
        var wrongH = h0 + dh * yrs;

        var stem =
          "在一棵木本雙子葉喬木離地 " +
          fmt(h0, 1) +
          " 公尺的樹幹上做標記。若該樹每年平均向上增高 " +
          fmt(dh, 1) +
          " 公尺，且樹幹半徑每年因次級生長加粗 " +
          fmt(dr, 1) +
          " 公分。經過 " +
          yrs +
          " 年後，該標記點的「離地高度」與該處樹幹的「直徑增加量」分別為何？";

        return packQuestion({
          templateId: "bio-b2-2-u1-gen2",
          unitId: "b2-2-u1",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 2,
          stem: stem,
          correct: {
            text: "離地 " + fmt(h0, 1) + " 公尺；直徑增加 " + fmt(diamInc, 1) + " 公分",
            reason:
              "正確原因：加長僅由頂端分生組織完成，原樹幹高度不變（仍為 " +
              fmt(h0, 1) +
              " 公尺）；直徑增加量 = 2 × 半徑年增量 × 年數 = 2 × " +
              fmt(dr, 1) +
              " × " +
              yrs +
              " = " +
              fmt(diamInc, 1) +
              " 公分。"
          },
          distractors: [
            {
              text: "離地 " + fmt(wrongH, 1) + " 公尺；直徑增加 " + fmt(diamInc, 1) + " 公分",
              reason: "錯誤原因：誤以為成熟木質化樹幹會隨頂芽長高而整體向上抬升。"
            },
            {
              text: "離地 " + fmt(h0, 1) + " 公尺；直徑增加 " + fmt(dr * yrs, 1) + " 公分",
              reason: "錯誤原因：僅算出單側「半徑」增加量，忘記直徑增加量須乘以 2。"
            },
            {
              text: "離地 " + fmt(wrongH, 1) + " 公尺；直徑增加 " + fmt(dr * yrs, 1) + " 公分",
              reason: "錯誤原因：同時誤判樹幹高度會抬升且將半徑增量當作直徑增量。"
            }
          ],
          steps: [
            "步驟 1：初生伸長僅發生在頂端分生組織，已分化的樹幹標記離地高度維持 " + fmt(h0, 1) + " 公尺不變。",
            "步驟 2：次級生長使半徑每年增加 " + fmt(dr, 1) + " cm，故 " + yrs + " 年後直徑增加 2 × " + fmt(dr, 1) + " × " + yrs + " = " + fmt(diamInc, 1) + " 公分。"
          ],
          conceptBasis: "頂端分生組織負責加長（不抬升舊樹幹），維管束形成層負責側向加粗（直徑增幅為半徑兩倍）。"
        });
      }
    },
    {
      templateId: "bio-b2-2-u1-gen3",
      unitId: "b2-2-u1",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        // 視野面積直接給簡潔值 A (mm^2) 如 0.20, 0.25, 0.40, 0.50，確保整除
        var areaList = [0.2, 0.25, 0.4, 0.5];
        var cntList = [18, 24, 30, 36, 42, 48];
        var area = areaList[(v + s) % areaList.length];
        var cnt = cntList[(v * 2 + s) % cntList.length];
        var density = cnt / area; // 個/mm^2
        var d1 = cnt * area; // 誤用乘法而非除法
        var d2 = density / 2; // 誤把一對保衛細胞當 2 個氣孔再除 2
        var d3 = density * 2; // 誤把保衛細胞數當氣孔數乘 2

        var stem =
          "學生在光學顯微鏡高倍鏡下觀察某雙子葉植物葉片下表皮撕片，已知此倍率下的圓形視野面積為 " +
          fmt(area, 2) +
          " mm²，於該視野內共數得 " +
          cnt +
          " 個氣孔。請問此葉片下表皮的氣孔密度約為每平方毫米（個/mm²）多少個？";

        return packQuestion({
          templateId: "bio-b2-2-u1-gen3",
          unitId: "b2-2-u1",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem: stem,
          correct: {
            text: fmt(density, 0) + " 個/mm²",
            reason:
              "正確原因：氣孔密度 = 氣孔數 / 視野面積 = " +
              cnt +
              " / " +
              fmt(area, 2) +
              " = " +
              fmt(density, 0) +
              " 個/mm²。"
          },
          distractors: [
            {
              text: fmt(d1, 1) + " 個/mm²",
              reason: "錯誤原因：誤將氣孔數「乘以」視野面積，違反密度＝數量除以面積之定義。"
            },
            {
              text: fmt(d2, 0) + " 個/mm²",
              reason: "錯誤原因：無故將氣孔數除以 2，一個氣孔即對應一個孔隙（由一對保衛細胞圍成）。"
            },
            {
              text: fmt(d3, 0) + " 個/mm²",
              reason: "錯誤原因：算得的是「保衛細胞密度」（1 氣孔有 2 個保衛細胞）而非氣孔密度。"
            }
          ],
          steps: [
            "步驟 1：套用密度公式：氣孔密度 = 視野內氣孔總數 ÷ 視野面積。",
            "步驟 2：代入計算：" + cnt + " ÷ " + fmt(area, 2) + " = " + fmt(density, 0) + " 個/mm²。"
          ],
          conceptBasis: "氣孔密度（個/mm²）等於視野內氣孔個數除以視野實際面積，與植物耐旱與蒸散特性密切相關。"
        });
      }
    },

    // ==================== b2-2-u2 Generators (3 組) ====================
    {
      templateId: "bio-b2-2-u2-gen1",
      unitId: "b2-2-u2",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var cases = [
          { ps: -0.9, pp: 0.4, out: -0.7 },  // cell=-0.5 > -0.7 -> 流出
          { ps: -1.0, pp: 0.3, out: -0.4 },  // cell=-0.7 < -0.4 -> 流入
          { ps: -0.8, pp: 0.5, out: -0.6 },  // cell=-0.3 > -0.6 -> 流出
          { ps: -1.2, pp: 0.4, out: -0.5 },  // cell=-0.8 < -0.5 -> 流入
          { ps: -0.7, pp: 0.3, out: -0.5 },  // cell=-0.4 > -0.5 -> 流出
          { ps: -1.1, pp: 0.2, out: -0.6 },  // cell=-0.9 < -0.6 -> 流入
          { ps: -0.9, pp: 0.5, out: -0.8 },  // cell=-0.4 > -0.8 -> 流出
          { ps: -1.3, pp: 0.5, out: -0.4 }   // cell=-0.8 < -0.4 -> 流入
        ];
        var c = cases[(v + s) % cases.length];
        var psiCell = Number((c.ps + c.pp).toFixed(2));
        var isOut = psiCell > c.out;
        var dirCorrect = isOut ? "水分淨流出細胞" : "水分淨流入細胞";
        var dirWrong = isOut ? "水分淨流入細胞" : "水分淨流出細胞";
        var wrongPsi = Number((c.ps - c.pp).toFixed(2)); // 誤將 Ψs − Ψp

        var stem =
          "某植物細胞的溶質勢 Ψs = " +
          fmtSigned(c.ps, 2) +
          " MPa、壓力勢 Ψp = " +
          fmtSigned(c.pp, 2) +
          " MPa。若將此細胞放入水勢為 " +
          fmtSigned(c.out, 2) +
          " MPa 的開放燒杯蔗糖溶液中，則該細胞的初始總水勢 Ψ 與剛放入瞬間的水分淨流動方向分別為何？";

        return packQuestion({
          templateId: "bio-b2-2-u2-gen1",
          unitId: "b2-2-u2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: "Ψ = " + fmtSigned(psiCell, 2) + " MPa，" + dirCorrect,
            reason:
              "正確原因：Ψ細胞 = " +
              fmtSigned(c.ps, 2) +
              " + (" +
              fmtSigned(c.pp, 2) +
              ") = " +
              fmtSigned(psiCell, 2) +
              " MPa；因水分由高水勢流向低水勢，故" +
              dirCorrect +
              "。"
          },
          distractors: [
            {
              text: "Ψ = " + fmtSigned(psiCell, 2) + " MPa，" + dirWrong,
              reason: "錯誤原因：總水勢計算正確，但混淆負數大小而將水分淨流動方向判反。"
            },
            {
              text: "Ψ = " + fmtSigned(wrongPsi, 2) + " MPa，" + dirWrong,
              reason: "錯誤原因：誤將總水勢寫成 Ψs − Ψp，並導致流動方向誤判。"
            },
            {
              text: "Ψ = " + fmtSigned(wrongPsi, 2) + " MPa，" + dirCorrect,
              reason: "錯誤原因：總水勢公式誤減壓力勢 Ψp（應為 Ψ = Ψs + Ψp）。"
            }
          ],
          steps: [
            "步驟 1：計算細胞總水勢 Ψ細胞 = Ψs + Ψp = " + fmtSigned(c.ps, 2) + " + " + fmtSigned(c.pp, 2) + " = " + fmtSigned(psiCell, 2) + " MPa。",
            "步驟 2：比較 Ψ細胞（" + fmtSigned(psiCell, 2) + "）與 Ψ溶液（" + fmtSigned(c.out, 2) + "）：" + (isOut ? "細胞水勢較高，故水分淨流出細胞。" : "溶液水勢較高，故水分淨流入細胞。")
          ],
          conceptBasis: "總水勢 Ψ = Ψs + Ψp；水分恆自水勢較高（數值較大）流向水勢較低（較負）的一側。"
        });
      }
    },
    {
      templateId: "bio-b2-2-u2-gen2",
      unitId: "b2-2-u2",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        // Ψs = -i C R T，取 T = 300 K (27°C), R = 0.0083 L·MPa/(mol·K) -> RT = 2.49
        var solutes = [
          { name: "蔗糖（非電解質，i = 1）", i: 1 },
          { name: "氯化鈉 NaCl（完全解離，i = 2）", i: 2 }
        ];
        var concList = [0.1, 0.2, 0.3, 0.4, 0.5];
        var sol = solutes[(v + s) % solutes.length];
        var C = concList[(v * 2 + s) % concList.length];
        var RT = 2.49;
        var psiS = -sol.i * C * RT;
        var d1 = -psiS; // 漏掉負號變正值
        var d2 = sol.i === 1 ? -2 * C * RT : -1 * C * RT; // 錯用解離常數 i
        var d3 = -sol.i * C * 0.0083 * 27; // 誤將攝氏溫度 27 直接代入絕對溫度 T

        var stem =
          "[超綱延伸] 在 27°C（300 K）的開放燒杯中，配製濃度為 " +
          fmt(C, 1) +
          " M 的" +
          sol.name +
          "水溶液。已知氣體常數 R = 0.0083 L·MPa/(mol·K)，依公式 Ψs = −iCRT，此水溶液的溶質勢 Ψs 約為多少 MPa？";

        return packQuestion({
          templateId: "bio-b2-2-u2-gen2",
          unitId: "b2-2-u2",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: {
            text: fmtSigned(psiS, 2) + " MPa",
            reason:
              "正確原因：Ψs = −" +
              sol.i +
              " × " +
              fmt(C, 1) +
              " × 0.0083 × 300 = " +
              fmtSigned(psiS, 2) +
              " MPa。"
          },
          distractors: [
            {
              text: fmtSigned(d1, 2) + " MPa",
              reason: "錯誤原因：漏寫公式前的負號，溶質勢 Ψs 在含溶質時必為負值。"
            },
            {
              text: fmtSigned(d2, 2) + " MPa",
              reason: "錯誤原因：誤將解離常數 i 代錯（蔗糖 i = 1，NaCl i = 2）。"
            },
            {
              text: fmtSigned(d3, 2) + " MPa",
              reason: "錯誤原因：忘記將攝氏溫度 27°C 加上 273 換算為絕對溫度 300 K。"
            }
          ],
          steps: [
            "步驟 1：換算絕對溫度 T = 27 + 273 = 300 K，並確認解離常數 i = " + sol.i + "。",
            "步驟 2：代入 Ψs = −iCRT = −" + sol.i + " × " + fmt(C, 1) + " × 0.0083 × 300 ≈ " + fmtSigned(psiS, 2) + " MPa。"
          ],
          conceptBasis: "凡特荷夫溶質勢公式 Ψs = −iCRT 中，溫度須用克氏溫標 K，且溶質勢恆 ≤ 0。"
        });
      }
    },
    {
      templateId: "bio-b2-2-u2-gen3",
      unitId: "b2-2-u2",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        // 蒸散速率 = 失水量 (mL) / (葉面積 cm^2 × 時間 h)
        var areaList = [40, 50, 80, 100];
        var minList = [30, 60, 120]; // 分鐘 -> 0.5, 1, 2 h
        var rateList = [0.02, 0.03, 0.04, 0.05, 0.06]; // mL/(cm^2·h)
        var area = areaList[(v + s) % areaList.length];
        var mins = minList[(v * 2 + s) % minList.length];
        var hrs = mins / 60;
        var rate = rateList[(v * 3 + s) % rateList.length];
        var vol = Number((rate * area * hrs).toFixed(2));
        var d1 = Number((vol / (area * mins)).toFixed(4)); // 忘記把分鐘轉小時
        var d2 = Number((rate * 2).toFixed(2)); // 時間換算倍數乘反
        var d3 = Number((rate * 0.5).toFixed(3)); // 時間換算倍數除反

        var stem =
          "使用蒸散計測量一段總葉面積為 " +
          area +
          " cm² 的帶葉枝條，在晴朗微風下經過 " +
          mins +
          " 分鐘後，共測得枝條吸水（蒸散）體積為 " +
          fmt(vol, 2) +
          " mL。請問此枝條每平方公分葉面積每小時的蒸散速率為多少 mL/(cm²·h)？";

        return packQuestion({
          templateId: "bio-b2-2-u2-gen3",
          unitId: "b2-2-u2",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 2,
          stem: stem,
          correct: {
            text: fmt(rate, 3) + " mL/(cm²·h)",
            reason:
              "正確原因：" +
              mins +
              " 分鐘 = " +
              fmt(hrs, 1) +
              " 小時；蒸散速率 = " +
              fmt(vol, 2) +
              " / (" +
              area +
              " × " +
              fmt(hrs, 1) +
              ") = " +
              fmt(rate, 3) +
              " mL/(cm²·h)。"
          },
          distractors: [
            {
              text: fmt(d1, 4) + " mL/(cm²·h)",
              reason: "錯誤原因：直接以分鐘數 " + mins + " 代入分母而未換算為小時。"
            },
            {
              text: fmt(d2, 3) + " mL/(cm²·h)",
              reason: "錯誤原因：時間單位換算方向顛倒，使速率高估為 2 倍。"
            },
            {
              text: fmt(d3, 3) + " mL/(cm²·h)",
              reason: "錯誤原因：時間或葉面積換算錯誤，使速率低估為一半。"
            }
          ],
          steps: [
            "步驟 1：將時間換算為小時：" + mins + " 分鐘 ÷ 60 = " + fmt(hrs, 1) + " 小時。",
            "步驟 2：蒸散速率 = 蒸散體積 ÷ (葉面積 × 時間) = " + fmt(vol, 2) + " ÷ (" + area + " × " + fmt(hrs, 1) + ") = " + fmt(rate, 3) + " mL/(cm²·h)。"
          ],
          conceptBasis: "比較不同枝條蒸散能力時，須將總失水量標準化為「單位葉面積、單位時間」的蒸散速率。"
        });
      }
    },

    // ==================== b2-2-u3 Generators (3 組) ====================
    {
      templateId: "bio-b2-2-u3-gen1",
      unitId: "b2-2-u3",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var plants = [
          { name: "豌豆", n: 7 },
          { name: "玉米", n: 10 },
          { name: "水稻", n: 12 },
          { name: "小麥（二倍體種）", n: 7 },
          { name: "番茄", n: 12 },
          { name: "蠶豆", n: 6 },
          { name: "洋蔥", n: 8 },
          { name: "大麥", n: 7 }
        ];
        var p = plants[(v + s) % plants.length];
        var n = p.n;
        var ans = "胚 " + 2 * n + " 條、胚乳 " + 3 * n + " 條、種皮 " + 2 * n + " 條";
        var d1 = "胚 " + 2 * n + " 條、胚乳 " + 2 * n + " 條、種皮 " + 2 * n + " 條";
        var d2 = "胚 " + n + " 條、胚乳 " + 3 * n + " 條、種皮 " + 2 * n + " 條";
        var d3 = "胚 " + 2 * n + " 條、胚乳 " + 3 * n + " 條、種皮 " + n + " 條";

        var stem =
          "已知二倍體被子植物「" +
          p.name +
          "」的體細胞染色體數為 2n = " +
          2 * n +
          " 條。經正常雙重受精後，所結種子內的「胚」、「胚乳」與「種皮」細胞染色體數目依序為何？";

        return packQuestion({
          templateId: "bio-b2-2-u3-gen1",
          unitId: "b2-2-u3",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem: stem,
          correct: {
            text: ans,
            reason:
              "正確原因：胚為受精卵（2n = " +
              2 * n +
              "）、胚乳為精核＋兩極核（3n = " +
              3 * n +
              "）、種皮為母體珠被（2n = " +
              2 * n +
              "）。"
          },
          distractors: [
            {
              text: d1,
              reason: "錯誤原因：誤將被子植物三倍體胚乳（3n）算成二倍體（2n）。"
            },
            {
              text: d2,
              reason: "錯誤原因：誤將受精後的二倍體胚（2n）算成單倍體配子（n）。"
            },
            {
              text: d3,
              reason: "錯誤原因：種皮由母體二倍體珠被（2n）發育而來，並非單倍體（n）。"
            }
          ],
          steps: [
            "步驟 1：由 2n = " + 2 * n + " 得單倍體 n = " + n + " 條。",
            "步驟 2：胚（2n）= " + 2 * n + " 條；胚乳（3n）= " + 3 * n + " 條；種皮（母體珠被 2n）= " + 2 * n + " 條。"
          ],
          conceptBasis: "被子植物雙重受精：胚為 2n、胚乳為 3n、種皮與果皮源自母體為 2n。"
        });
      }
    },
    {
      templateId: "bio-b2-2-u3-gen2",
      unitId: "b2-2-u3",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        // 跨倍體雜交：母本 2k_m (配子 k_m，極核 2*k_m) × 父本 2k_f (配子 k_f)
        // 胚 = k_m + k_f；胚乳 = 2*k_m + k_f；種皮 = 2*k_m
        var pairs = [
          { mPloidy: 4, fPloidy: 2, base: 11 }, // 西瓜四倍體母 × 二倍體父 -> 胚 3n=33, 胚乳 5n=55
          { mPloidy: 2, fPloidy: 4, base: 11 }, // 二倍體母 × 四倍體父 -> 胚 3n=33, 胚乳 4n=44
          { mPloidy: 4, fPloidy: 2, base: 9 },  // 胚 27, 胚乳 45
          { mPloidy: 2, fPloidy: 4, base: 9 },  // 胚 27, 胚乳 36
          { mPloidy: 6, fPloidy: 2, base: 7 },  // 小麥六倍體母 × 二倍體父 -> 胚 4n=28, 胚乳 7n=49
          { mPloidy: 2, fPloidy: 6, base: 7 }   // 胚 4n=28, 胚乳 5n=35
        ];
        var pr = pairs[(v + s) % pairs.length];
        var mGamete = (pr.mPloidy / 2) * pr.base;
        var fGamete = (pr.fPloidy / 2) * pr.base;
        var embryo = mGamete + fGamete;
        var endo = 2 * mGamete + fGamete;
        var wrongEndoSwapped = mGamete + 2 * fGamete; // 誤把父本當兩倍極核
        var wrongEndo3n = 3 * pr.base; // 死背 3n
        var wrongEmbryo = 2 * pr.base; // 死背 2n
        if (wrongEndo3n === endo) wrongEndo3n = endo + pr.base;

        var stem =
          "已知某被子植物染色體基數 x = " +
          pr.base +
          " 條。現以「" +
          pr.mPloidy +
          " 倍體（" +
          pr.mPloidy * pr.base +
          " 條）」植株作為母本，接受「" +
          pr.fPloidy +
          " 倍體（" +
          pr.fPloidy * pr.base +
          " 條）」父本的花粉進行人工雜交。請問所得種子的「胚」與「胚乳」細胞染色體數分別為何？";

        return packQuestion({
          templateId: "bio-b2-2-u3-gen2",
          unitId: "b2-2-u3",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: "胚 " + embryo + " 條、胚乳 " + endo + " 條",
            reason:
              "正確原因：母本卵與各極核均含 " +
              mGamete +
              " 條、父本精核含 " +
              fGamete +
              " 條；故胚 = " +
              mGamete +
              " + " +
              fGamete +
              " = " +
              embryo +
              " 條，胚乳 = 2×" +
              mGamete +
              " + " +
              fGamete +
              " = " +
              endo +
              " 條。"
          },
          distractors: [
            {
              text: "胚 " + embryo + " 條、胚乳 " + wrongEndoSwapped + " 條",
              reason: "錯誤原因：誤將胚乳算成「2 份父本＋1 份母本」，忽略兩個極核皆來自母本。"
            },
            {
              text: "胚 " + embryo + " 條、胚乳 " + wrongEndo3n + " 條",
              reason: "錯誤原因：直接套用普通二倍體的 3x 公式而未依實際配子套數相加。"
            },
            {
              text: "胚 " + wrongEmbryo + " 條、胚乳 " + endo + " 條",
              reason: "錯誤原因：誤將異倍體雜交的胚直接套用 2x 而未加總父母配子染色體數。"
            }
          ],
          steps: [
            "步驟 1：母本（" + pr.mPloidy + "x）減數分裂產生的卵與每個極核各含 " + mGamete + " 條染色體。",
            "步驟 2：父本（" + pr.fPloidy + "x）減數分裂產生的精核含 " + fGamete + " 條染色體。",
            "步驟 3：胚 = 卵 + 精核 = " + embryo + " 條；胚乳 = 2 極核 + 精核 = " + endo + " 條。"
          ],
          conceptBasis: "跨倍體雜交不可死背 2n/3n，須回歸本質：胚 = 1 母配子 + 1 父配子；胚乳 = 2 母配子 + 1 父配子。"
        });
      }
    },
    {
      templateId: "bio-b2-2-u3-gen3",
      unitId: "b2-2-u3",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Number(variantIndex) || 0;
        var s = Number(seedOffset) || 0;
        var cases = [
          { type: "短日照植物（長夜植物）", isSDP: true, crit: 10, dark: 12, flash: "無任何閃光", last: "none" },
          { type: "短日照植物（長夜植物）", isSDP: true, crit: 10, dark: 12, flash: "暗期中段閃照紅光（R）", last: "R" },
          { type: "短日照植物（長夜植物）", isSDP: true, crit: 10, dark: 12, flash: "暗期中段依序閃照紅光（R）→ 遠紅光（FR）", last: "FR" },
          { type: "短日照植物（長夜植物）", isSDP: true, crit: 11, dark: 14, flash: "暗期中段依序閃照 R → FR → R", last: "R" },
          { type: "長日照植物（短夜植物）", isSDP: false, crit: 10, dark: 12, flash: "無任何閃光", last: "none" },
          { type: "長日照植物（短夜植物）", isSDP: false, crit: 10, dark: 12, flash: "暗期中段閃照紅光（R）", last: "R" },
          { type: "長日照植物（短夜植物）", isSDP: false, crit: 10, dark: 12, flash: "暗期中段依序閃照紅光（R）→ 遠紅光（FR）", last: "FR" },
          { type: "長日照植物（短夜植物）", isSDP: false, crit: 11, dark: 14, flash: "暗期中段依序閃照 R → FR → R", last: "R" }
        ];
        var c = cases[(v + s) % cases.length];
        // 中段紅光將暗期一分為二（6h 或 7h，均 < crit），相當於短夜；FR 或無閃光維持連續長夜（dark >= crit）
        var broken = c.last === "R";
        var effectiveLongNight = !broken; // 因為所有 case 的 dark 都 > crit
        var blooms = c.isSDP ? effectiveLongNight : !effectiveLongNight;

        var optA = "會開花，因為連續有效暗期長度滿足其臨界夜長需求";
        var optB = "不會開花，因為最後一道閃光或暗期長度使其有效連續暗期不符開花條件";
        var optC = "會開花，因為總光照時間只要超過 8 小時所有植物皆可開花";
        var optD = "不會開花，因為遠紅光與紅光皆會永久破壞葉片內的光敏素";

        var correctObj = blooms
          ? {
              text: optA,
              reason:
                "正確原因：" +
                (broken
                  ? "最後一道紅光將暗期切斷為兩段短夜（皆小於臨界夜長 " + c.crit + " 小時），符合長日照（短夜）植物開花條件。"
                  : "連續暗期維持 " + c.dark + " 小時（≥ 臨界夜長 " + c.crit + " 小時），符合短日照（長夜）植物開花條件。")
            }
          : {
              text: optB,
              reason:
                "正確原因：" +
                (broken
                  ? "最後一道紅光（R）將 Pr 轉為 Pfr 打破了連續長夜，使短日照植物無法開花。"
                  : "連續暗期達 " + c.dark + " 小時（大於臨界夜長 " + c.crit + " 小時），長日照（短夜）植物因此不開花。")
            };

        var distractorList = blooms
          ? [
              { text: optB, reason: "錯誤原因：未正確依最後一道光與臨界夜長關係判讀，本條件其實可誘導開花。" },
              { text: optC, reason: "錯誤原因：光週期開花取決於「連續暗期（臨界夜長）」，非固定 8 小時光照。" },
              { text: optD, reason: "錯誤原因：光敏素 Pr 與 Pfr 的轉換完全可逆，不會被紅光或遠紅光破壞。" }
            ]
          : [
              { text: optA, reason: "錯誤原因：本實驗條件下的有效連續暗期並不符合該類植物的開花要求。" },
              { text: optC, reason: "錯誤原因：光週期植物受臨界夜長嚴格調控，並非光照超過 8 小時就開花。" },
              { text: optD, reason: "錯誤原因：光敏素在紅光與遠紅光間可逆互轉，並未被破壞。" }
            ];

        var stem =
          "某「" +
          c.type +
          "」的臨界夜長為 " +
          c.crit +
          " 小時。現給予每日「" +
          (24 - c.dark) +
          " 小時光照 / " +
          c.dark +
          " 小時黑暗」處理，並於處理期間實施「" +
          c.flash +
          "」。請問該植物最終的開花判定與原因何者正確？";

        return packQuestion({
          templateId: "bio-b2-2-u3-gen3",
          unitId: "b2-2-u3",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: correctObj,
          distractors: distractorList,
          steps: [
            "步驟 1：確認植物類型為「" + c.type + "」，臨界夜長 = " + c.crit + " 小時。",
            "步驟 2：分析閃光序列（看最後一道光）：" + (broken ? "最後為紅光（R），將連續暗期中斷為兩段短夜。" : "未中斷或最後為遠紅光（FR）取消中斷，仍維持 " + c.dark + " 小時連續長夜。"),
            "步驟 3：對照該植物開花需求，判定結果為「" + (blooms ? "會開花" : "不會開花") + "」。"
          ],
          conceptBasis: "光敏素轉換可逆，暗期閃光只看最後一道光：紅光打破長夜（利長日照、抑短日照），遠紅光取消中斷。"
        });
      }
    }
  ];

  window.BIO_EXTRA_G2 = {
    gradeId: "b2",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
