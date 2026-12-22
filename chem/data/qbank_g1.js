(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function normInt(val) {
    var n = Number(val);
    if (!isFinite(n) || n < 0) return 0;
    return Math.floor(n);
  }

  function fmt(num, digits) {
    var d = typeof digits === "number" ? digits : 1;
    var val = Number(num);
    if (!isFinite(val)) return "0";
    var fixed = val.toFixed(d);
    if (d > 0) {
      fixed = fixed.replace(/\.?0+$/, "");
      if (fixed === "-0") fixed = "0";
    }
    return fixed;
  }

  function fmtFixed(num, digits) {
    var val = Number(num);
    if (!isFinite(val)) return "0";
    var fixed = val.toFixed(digits);
    return fixed === "-0" || fixed === "-0.0" || fixed === "-0.00"
      ? (0).toFixed(digits)
      : fixed;
  }

  function fmtSigned(n) {
    var v = Number(n);
    if (!isFinite(v) || v === 0) return "0";
    return v > 0 ? "+" + v : String(v);
  }

  function fmtSci23(val) {
    var num = Number(val);
    var exp = 23;
    while (num >= 10) {
      num = num / 10;
      exp += 1;
    }
    while (num > 0 && num < 1) {
      num = num * 10;
      exp -= 1;
    }
    var supDigits = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
    var expStr = String(exp).replace(/[0-9]/g, function (ch) { return supDigits[ch]; });
    return fmt(num, 2) + " × 10" + expStr;
  }

  function makeId(templateId, variantIndex, seedOffset) {
    var v = normInt(variantIndex);
    var s = normInt(seedOffset);
    return templateId + "-v" + (v + 1) + (s ? "-r" + s : "");
  }

  // Deterministic option assembly with even A/B/C/D rotation across variantIndex 0..7
  function assembleQuestion(cfg) {
    var v = normInt(cfg.variantIndex);
    var s = normInt(cfg.seedOffset);
    var genIdx = normInt(cfg.genIndex);
    var correctSlot = (v + genIdx + s) % 4;

    var distractors = cfg.distractors.slice(0, 3);
    // Deterministic permutation of the 3 distractors
    var perms = [
      [0, 1, 2],
      [1, 2, 0],
      [2, 0, 1],
      [0, 2, 1],
      [2, 1, 0],
      [1, 0, 2]
    ];
    var p = perms[(v + s * 2 + genIdx) % perms.length];
    var orderedDist = [distractors[p[0]], distractors[p[1]], distractors[p[2]]];

    var slots = new Array(4);
    slots[correctSlot] = { text: String(cfg.correct.text), isCorrect: true, reason: String(cfg.correct.reason) };
    var dPtr = 0;
    for (var i = 0; i < 4; i++) {
      if (i !== correctSlot) {
        slots[i] = {
          text: String(orderedDist[dPtr].text),
          isCorrect: false,
          reason: String(orderedDist[dPtr].reason)
        };
        dPtr++;
      }
    }

    var options = [];
    var optionAnalysis = {};
    for (var j = 0; j < 4; j++) {
      var lbl = LABELS[j];
      options.push({ label: lbl, text: slots[j].text });
      optionAnalysis[lbl] =
        (slots[j].isCorrect ? "正確原因：" : "錯誤原因：") + slots[j].reason;
    }

    return {
      id: makeId(cfg.templateId, v, s),
      difficulty: cfg.difficulty,
      isExtended: Boolean(cfg.isExtended),
      sourceTag: cfg.isExtended ? "[超綱延伸] 參數化演練" : "參數化演練",
      questionType: "parametric",
      templateId: cfg.templateId,
      stem: cfg.stem,
      options: options,
      answer: LABELS[correctSlot],
      explanation: {
        steps: cfg.steps,
        conceptBasis: cfg.conceptBasis,
        optionAnalysis: optionAnalysis
      }
    };
  }

  var staticByUnit = {
    "g1-1-u1": [
      {
        id: "g1-1-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "108課綱實驗基礎",
        questionType: "curated",
        stem: "實驗室利用簡單蒸餾裝置將含食鹽的水溶液淡化以收集純水，關於蒸餾操作規範，下列敘述何者正確？",
        options: [
          { label: "A", text: "溫度計的水銀球應浸入沸騰的食鹽水液面下，以準確量測液體溫度" },
          { label: "B", text: "冷凝管的冷卻水應由上方接口流入、下方接口流出，以利重力加速流動" },
          { label: "C", text: "蒸餾燒瓶內不可加入沸石，以免雜質污染收集到的純水" },
          { label: "D", text: "溫度計水銀球應置於蒸餾燒瓶側支管口處，且冷凝水應採「下進上出」" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：蒸餾量測的是「逸出進入冷凝管的蒸氣沸點」，故溫度計水銀球必須對準蒸餾燒瓶側支管口。",
            "步驟 2：冷凝管冷卻水採用「下進上出（逆流冷卻）」，可確保冷水充滿外管且與熱蒸氣維持最大溫差，冷凝效果最佳。",
            "步驟 3：蒸餾燒瓶內須加入沸石或碎瓷片提供氣化核心，避免液體劇烈突沸。"
          ],
          conceptBasis: "蒸餾裝置之溫度計定位、逆流冷卻原則與沸石防突沸作用。",
          optionAnalysis: {
            A: "錯誤原因：水銀球浸入液面下量到的是含鹽溶液的沸點（會隨濃度升高而上升），而非逸出純水蒸氣的沸點。",
            B: "錯誤原因：上進下出會使冷水無法充滿冷凝管夾層，冷卻效率大幅下降，甚至因溫差劇烈導致玻璃破裂。",
            C: "錯誤原因：沸石（多為多孔陶瓷或碳酸鈣顆粒）不會氣化進入餾出液，反而能安全防止液體突沸噴濺。",
            D: "正確原因：水銀球對準支管口可準確監測蒸氣沸點，冷凝水下進上出可達成最佳逆流冷卻效果。"
          }
        }
      },
      {
        id: "g1-1-u1-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "萃取操作基礎",
        questionType: "curated",
        stem: "某生欲以正己烷（密度 0.66 g/cm³，不溶於水）將溶於水中的碘（I₂）萃取出來。將碘水與正己烷倒入分液漏斗振盪靜置分層後，下列觀察與操作何者正確？",
        options: [
          { label: "A", text: "上層為含碘的紫紅色正己烷層，下層為顏色變淡的水層；放液時先由下口放出水層，再由上口倒出有機層" },
          { label: "B", text: "下層為含碘的紫紅色正己烷層，放液時應將分液漏斗上蓋緊閉以維持內部壓力" },
          { label: "C", text: "為加速萃取，可用乙醇替代正己烷作為萃取溶劑，使兩液體形成明顯分層" },
          { label: "D", text: "振盪分液漏斗過程中切勿打開活栓排氣，以免正己烷蒸氣逸失影響萃取率" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：正己烷密度（0.66 g/cm³）小於水（1.0 g/cm³）且互不相溶，故正己烷浮於上層，水在下層。",
            "步驟 2：碘為非極性分子，在非極性溶劑正己烷中溶解度遠大於水，且溶於正己烷呈紫紅色，故上層呈紫紅色、下層水相顏色大幅變淡。",
            "步驟 3：分液時須打開上口玻璃塞平衡氣壓，下層液自下口活栓放出、上層液改由上口倒出，避免上層液受下口殘液污染。"
          ],
          conceptBasis: "液-液萃取溶劑選擇條件（互不相溶、溶解度差異大）、密度分層與分液漏斗安全操作。",
          optionAnalysis: {
            A: "正確原因：正己烷密度小浮在上層並萃入碘呈紫紅色，下層由下口放、上層由上口倒完全符合標準規範。",
            B: "錯誤原因：正己烷密度小於水應在上層（四氯化碳 CCl₄ 密度 1.59 g/cm³ 才在下層），且放液時必須打開上塞讓大氣進入才能流下。",
            C: "錯誤原因：乙醇與水可任意比例互溶，加入碘水中完全不會分層，無法用於液-液萃取。",
            D: "錯誤原因：正己烷易揮發，振盪時會使漏斗內蒸氣壓升高，必須倒置分液漏斗適時打開活栓排氣以防爆開。"
          }
        }
      },
      {
        id: "g1-1-u1-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基本化學定律",
        questionType: "curated",
        stem: "將一小塊大理石（主要成分 CaCO₃）放入盛有稀鹽酸的開放燒杯中反應，發現電子天平讀數持續下降；但若改在密閉錐形瓶內進行相同反應，天平讀數則維持不變。下列推論何者正確？",
        options: [
          { label: "A", text: "在開放容器中進行化學反應時，質量守恆定律並不成立" },
          { label: "B", text: "大理石與稀鹽酸反應僅改變物質形狀，屬於物理變化" },
          { label: "C", text: "開放燒杯讀數下降是因產物 CO₂ 氣體逸散至空氣中，實際上兩實驗皆遵守質量守恆定律" },
          { label: "D", text: "密閉錐形瓶讀數不變是因壓力升高阻斷了鹽酸與碳酸鈣的反應" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：寫出反應式：CaCO₃(s) ＋ 2HCl(aq) → CaCl₂(aq) ＋ H₂O(l) ＋ CO₂(g)。",
            "步驟 2：開放燒杯中生成的 CO₂ 氣體不斷逸出系統，使秤盤上的剩餘物質質量減少。",
            "步驟 3：若將逸出的 CO₂ 一併計入（如改用密閉容器），反應前後總質量完全相等，證實化學反應均嚴格遵守質量守恆定律。"
          ],
          conceptBasis: "質量守恆定律的適用條件（封閉系統）與產氣反應的實驗觀察解釋。",
          optionAnalysis: {
            A: "錯誤原因：所有一般化學反應皆嚴格遵守質量守恆定律，開放燒杯讀數變輕是因為未將逸出的氣體產物納入秤重範圍。",
            B: "錯誤原因：反應生成新物質 CaCl₂、H₂O 與 CO₂，屬於明確的化學變化。",
            C: "正確原因：準確指出質量減少源於氣體產物 CO₂ 逸散，密閉系統驗證了總質量守恆。",
            D: "錯誤原因：在密閉錐形瓶中仍會觀察到氣泡產生並消耗大理石，反應並未被阻斷。"
          }
        }
      },
      {
        id: "g1-1-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "再結晶實驗素養",
        questionType: "curated",
        stem: "某粗製硝酸鉀（KNO₃）樣品中混有少量食鹽（NaCl）與不溶於水的細泥沙。已知 KNO₃ 的溶解度隨溫度升高劇增，而 NaCl 溶解度隨溫度變化極小。欲以再結晶法提純 KNO₃，下列操作步驟與目的配對何者「最合理」？",
        options: [
          { label: "A", text: "以大量室溫冷水溶解粗樣品，直接過濾即可同時除去泥沙與食鹽" },
          { label: "B", text: "加熱溶解後先將溶液冷卻至 0°C，再進行過濾即可得到高純度 KNO₃" },
          { label: "C", text: "降溫析出 KNO₃ 晶體後，應以沸騰熱水反覆沖洗濾紙上的晶體以去除表面食鹽" },
          { label: "D", text: "先以適量熱水溶解並「趁熱過濾」除去泥沙，濾液冷卻結晶後過濾，再以少量冰水沖洗晶體" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：使用適量熱水使高溫溶解度極大的 KNO₃ 與少量 NaCl 皆完全溶解，僅剩泥沙不溶。",
            "步驟 2：必須「趁熱過濾」將泥沙濾除，避免過濾過程中溫度驟降導致 KNO₃ 提早析出與泥沙混在一起。",
            "步驟 3：將澄清熱濾液冷卻降溫，KNO₃ 因溶解度大幅下降而大量析出晶體，少量 NaCl 仍留在母液中；最後過濾並以少量冰水洗去附著母液，減少晶體再溶解損耗。"
          ],
          conceptBasis: "再結晶法（熱溶、趁熱過濾、降溫析出、少量冰水洗滌）之原理與操作細節。",
          optionAnalysis: {
            A: "錯誤原因：室溫冷水無法將 KNO₃ 高濃度溶解，過濾後濾液中同時含大量 KNO₃ 與 NaCl，無法利用溫差析出純化。",
            B: "錯誤原因：未先趁熱過濾就冷卻至 0°C，析出的 KNO₃ 晶體會與不溶的泥沙全部混在同一張濾紙上，完全無法分離。",
            C: "錯誤原因：以沸騰熱水沖洗會使好不容易結晶的 KNO₃ 再次大量溶解流失。",
            D: "正確原因：完整涵蓋熱水溶解、趁熱過濾除泥沙、降溫結晶與少量冰水洗滌四項關鍵操作。"
          }
        }
      },
      {
        id: "g1-1-u1-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "亞佛加厥定律",
        questionType: "curated",
        stem: "在同溫、同壓下，取體積皆為 10.0 L 的四種氣體：CH₄、O₂、CO₂、SO₂（原子量：H＝1、C＝12、O＝16、S＝32）。下列關於此四瓶氣體的比較，何者正確？",
        options: [
          { label: "A", text: "四瓶氣體所含的分子數完全相等，且氣體密度大小順序為 SO₂ ＞ CO₂ ＞ O₂ ＞ CH₄" },
          { label: "B", text: "四瓶氣體所含的總原子數完全相等，皆為同莫耳數的 3 倍" },
          { label: "C", text: "SO₂ 氣體的分子數最多，CH₄ 氣體的分子數最少" },
          { label: "D", text: "CH₄ 與 O₂ 的氣體質量相等，因兩者分子量最接近" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：依亞佛加厥定律，同溫同壓下同體積氣體含有相同的分子數（莫耳數 n 相等）。",
            "步驟 2：氣體密度 d ＝ m / V ＝ (n · M) / V，同溫同壓下密度與分子量 M 成正比。",
            "步驟 3：計算各氣體分子量：M(CH₄) ＝ 16、M(O₂) ＝ 32、M(CO₂) ＝ 44、M(SO₂) ＝ 64，故密度與質量皆為 SO₂ ＞ CO₂ ＞ O₂ ＞ CH₄。",
            "步驟 4：單分子原子數：CH₄(5)、O₂(2)、CO₂(3)、SO₂(3)，因此總原子數以 CH₄ 最多、O₂ 最少。"
          ],
          conceptBasis: "亞佛加厥定律（同溫同壓下 V ∝ n、d ∝ M）與分子數、原子數區別。",
          optionAnalysis: {
            A: "正確原因：同溫同壓同體積下分子數相同，密度正比於分子量（64 ＞ 44 ＞ 32 ＞ 16）。",
            B: "錯誤原因：四種分子的單分子原子數分別為 5、2、3、3，故總原子數並不相等，其中 CH₄ 最多。",
            C: "錯誤原因：同溫同壓同體積氣體分子數與分子量無關，四者分子數完全相同。",
            D: "錯誤原因：M(O₂) ＝ 32 恰為 M(CH₄) ＝ 16 的兩倍，故同體積下 O₂ 的質量是 CH₄ 的兩倍。"
          }
        }
      },
      {
        id: "g1-1-u1-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "氣體反應體積計量",
        questionType: "curated",
        stem: "工業合成氨的反應式為 N₂(g) ＋ 3H₂(g) → 2NH₃(g)。在固定溫度與壓力下，將 15 L 氮氣與 30 L 氫氣混合並假設反應完全進行至限量試劑耗盡，則反應後容器內剩餘混合氣體的總體積為多少公升？",
        options: [
          { label: "A", text: "20 L" },
          { label: "B", text: "25 L" },
          { label: "C", text: "30 L" },
          { label: "D", text: "45 L" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：同溫同壓下氣體體積比等於反應式係數比（N₂ : H₂ : NH₃ ＝ 1 : 3 : 2）。",
            "步驟 2：判別限量試劑：15 L N₂ 需 45 L H₂，但 H₂ 僅有 30 L，故 H₂ 為限量試劑。",
            "步驟 3：30 L H₂ 完全反應會消耗 10 L N₂（剩餘 N₂ ＝ 15 － 10 ＝ 5 L），並生成 20 L NH₃。",
            "步驟 4：反應後總體積 ＝ 剩餘 N₂ (5 L) ＋ 生成 NH₃ (20 L) ＝ 25 L。"
          ],
          conceptBasis: "氣體反應體積定律與限量試劑反應後剩餘總體積計算。",
          optionAnalysis: {
            A: "錯誤原因：20 L 僅為生成的 NH₃ 體積，忘記加上過量未反應的 5 L 氮氣。",
            B: "正確原因：消耗 10 L N₂ 與 30 L H₂ 生成 20 L NH₃，加上剩餘 5 L N₂，總體積為 25 L。",
            C: "錯誤原因：誤將 N₂ 當作限量試劑算出生成 30 L NH₃，忽略氫氣僅 30 L 不足反應。",
            D: "錯誤原因：45 L 為反應前氣體總體積（15 ＋ 30），忽略反應後氣體莫耳數減少（4 mol 變 2 mol）會使總體積縮小。"
          }
        }
      },
      {
        id: "g1-1-u1-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "樣品純度分析",
        questionType: "curated",
        stem: "取一塊含不揮發雜質的石灰石樣品 25.0 g，經高溫充分煅燒使其中的碳酸鈣完全分解：CaCO₃(s) → CaO(s) ＋ CO₂(g)（雜質不分解）。反應結束冷卻後，測得剩餘固體總質量為 16.2 g。已知式量 CaCO₃ ＝ 100、CO₂ ＝ 44，則此石灰石樣品中 CaCO₃ 的重量百分純度為何？",
        options: [
          { label: "A", text: "44.0%" },
          { label: "B", text: "64.8%" },
          { label: "C", text: "72.0%" },
          { label: "D", text: "80.0%" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：依質量守恆，減少的固體質量即為逸出的 CO₂ 氣體質量：m(CO₂) ＝ 25.0 － 16.2 ＝ 8.8 g。",
            "步驟 2：計算生成 CO₂ 莫耳數：n(CO₂) ＝ 8.8 ÷ 44 ＝ 0.20 mol。",
            "步驟 3：由係數比 1 : 1 得知樣品內含 CaCO₃ 為 0.20 mol，其質量 ＝ 0.20 × 100 ＝ 20.0 g。",
            "步驟 4：純度 ＝ (20.0 ÷ 25.0) × 100% ＝ 80.0%。"
          ],
          conceptBasis: "差量法（失重＝產氣質量）結合化學計量反推不純樣品純度。",
          optionAnalysis: {
            A: "錯誤原因：誤把 0.20 mol CaO 的質量 11.2 g 除以 25.0 g（44.8% 近似）或直接將 CO₂ 分子量 44 當作百分比。",
            B: "錯誤原因：誤將剩餘固體 16.2 g 直接除以 25.0 g（64.8%），未區分剩餘固體包含生成的 CaO 與原本的雜質。",
            C: "錯誤原因：誤將反應失重 8.8 g 除以 44 後錯乘 CaO 式量 56 或計算比例失誤（18.0 ÷ 25.0 ＝ 72.0%）。",
            D: "正確原因：失重 8.8 g 為 0.20 mol CO₂，對應 20.0 g 純 CaCO₃，純度為 20.0 / 25.0 ＝ 80.0%。"
          }
        }
      },
      {
        id: "g1-1-u1-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "學測元素分析",
        questionType: "curated",
        stem: "取僅含 C、H、O 三種元素的某有機化合物 3.00 g 進行完全燃燒分析，將燃燒氣體依序通過「無水過氯酸鎂管」與「鹼石灰管」，測得兩吸收管分別增重 1.80 g 與 4.40 g。已知該化合物的分子量為 60（原子量：H＝1、C＝12、O＝16），則其分子式為何？",
        options: [
          { label: "A", text: "CH₂O" },
          { label: "B", text: "C₂H₆O" },
          { label: "C", text: "C₂H₄O₂" },
          { label: "D", text: "C₃H₈O" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：無水過氯酸鎂吸收 H₂O（1.80 g ＝ 0.10 mol），故含 H 原子 0.20 mol（0.20 g）。",
            "步驟 2：鹼石灰吸收 CO₂（4.40 g ＝ 0.10 mol），故含 C 原子 0.10 mol（1.20 g）。",
            "步驟 3：樣品中 O 質量 ＝ 3.00 － 1.20 － 0.20 ＝ 1.60 g，故 O 莫耳數 ＝ 1.60 ÷ 16 ＝ 0.10 mol。",
            "步驟 4：C : H : O ＝ 0.10 : 0.20 : 0.10 ＝ 1 : 2 : 1，實驗式為 CH₂O（式量 30）；因分子量為 60 ＝ 2 × 30，故分子式為 C₂H₄O₂。"
          ],
          conceptBasis: "燃燒元素分析法求 C、H、O 原子莫耳數比、實驗式與分子式。",
          optionAnalysis: {
            A: "錯誤原因：CH₂O（式量 30）為此化合物的「實驗式」，未配合題幹分子量 60 乘以倍數 2。",
            B: "錯誤原因：C₂H₆O 分子量為 46（非 60），且 C:H:O ＝ 2:6:1 與燃燒產物比例不符。",
            C: "正確原因：算得實驗式 CH₂O（式量 30），結合分子量 60 推得分子式 C₂H₄O₂（如乙酸或甲酸甲酯）。",
            D: "錯誤原因：C₃H₈O 分子量雖為 60，但 C:H:O ＝ 3:8:1，燃燒 3.00 g 會產生 6.60 g CO₂ 與 3.60 g H₂O，與數據不符。"
          }
        }
      },
      {
        id: "g1-1-u1-x9",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 結晶水熱重分析",
        questionType: "curated",
        stem: "[超綱延伸] 某含結晶水的碳酸鈉晶體（Na₂CO₃·xH₂O）28.6 g，經充分加熱至所有結晶水完全蒸發後，剩餘無水碳酸鈉固體質量為 10.6 g（式量：Na₂CO₃ ＝ 106、H₂O ＝ 18）。則此水合鹽化學式中的 x 值為何？",
        options: [
          { label: "A", text: "10" },
          { label: "B", text: "7" },
          { label: "C", text: "5" },
          { label: "D", text: "2" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：計算剩餘無水 Na₂CO₃ 的莫耳數：n(Na₂CO₃) ＝ 10.6 ÷ 106 ＝ 0.10 mol。",
            "步驟 2：計算蒸發掉的結晶水質量：m(H₂O) ＝ 28.6 － 10.6 ＝ 18.0 g。",
            "步驟 3：計算結晶水莫耳數：n(H₂O) ＝ 18.0 ÷ 18 ＝ 1.00 mol。",
            "步驟 4：由莫耳比 x ＝ n(H₂O) ÷ n(Na₂CO₃) ＝ 1.00 ÷ 0.10 ＝ 10，故為十水合碳酸鈉（Na₂CO₃·10H₂O，洗滌鹼）。"
          ],
          conceptBasis: "水合鹽熱失重計量與無水鹽／結晶水莫耳數比推導。",
          optionAnalysis: {
            A: "正確原因：0.10 mol Na₂CO₃ 搭配 1.00 mol H₂O，比值 x ＝ 10，完全吻合實驗數據。",
            B: "錯誤原因：若 x ＝ 7，則 0.10 mol 鹽僅含 12.6 g 水，總重應為 23.2 g（非 28.6 g）。",
            C: "錯誤原因：x ＝ 5 為膽礬（CuSO₄·5H₂O）的常見結晶水數，未依本題實際失重 18.0 g 計算。",
            D: "錯誤原因：若 x ＝ 2，僅失重 3.6 g，總重應為 14.2 g，與題意差甚遠。"
          }
        }
      },
      {
        id: "g1-1-u1-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 合金成分聯立計量",
        questionType: "curated",
        stem: "[超綱延伸] 取鎂（Mg）與鋁（Al）組成的合金樣品 5.10 g，投入足量稀鹽酸中完全反應：Mg ＋ 2H⁺ → Mg²⁺ ＋ H₂↑、2Al ＋ 6H⁺ → 2Al³⁺ ＋ 3H₂↑。在標準狀態（STP，1 mol 氣體 ＝ 22.4 L）下共收集到 5.60 L 乾燥氫氣（原子量：Mg ＝ 24、Al ＝ 27）。則該合金中鎂的質量百分率約為何？",
        options: [
          { label: "A", text: "23.5%" },
          { label: "B", text: "35.3%" },
          { label: "C", text: "52.9%" },
          { label: "D", text: "47.1%" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：計算生成 H₂ 總莫耳數：n(H₂) ＝ 5.60 ÷ 22.4 ＝ 0.250 mol。",
            "步驟 2：設合金中含 Mg 為 x mol、Al 為 y mol，列質量與產氫兩方程式：",
            "步驟 3：(1) 24x ＋ 27y ＝ 5.10；(2) x ＋ 1.5y ＝ 0.250。",
            "步驟 4：將 (2) 乘以 18 得 18x ＋ 27y ＝ 4.50，與 (1) 相減得 6x ＝ 0.60 ⇒ x ＝ 0.10 mol，y ＝ 0.10 mol。",
            "步驟 5：m(Mg) ＝ 0.10 × 24 ＝ 2.40 g，鎂的質量百分率 ＝ (2.40 ÷ 5.10) × 100% ≈ 47.1%。"
          ],
          conceptBasis: "雙組分混合物反應聯立方程式與 STP 氣體莫耳體積計量。",
          optionAnalysis: {
            A: "錯誤原因：誤將 Mg 莫耳數錯算減半為 0.05 mol（1.20 ÷ 5.10 ＝ 23.5%）。",
            B: "錯誤原因：誤以 1 mol Al 也只產生 1 mol H₂ 聯立，解出錯誤比例。",
            C: "錯誤原因：52.9%（2.70 ÷ 5.10）是「鋁」的質量百分率，而非題目所問的「鎂」。",
            D: "正確原因：解得 Mg 0.10 mol（2.40 g）與 Al 0.10 mol（2.70 g），故 Mg 佔 2.40 ÷ 5.10 ≈ 47.1%。"
          }
        }
      }
    ],
    "g1-1-u2": [
      {
        id: "g1-1-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "名詞概念辨析",
        questionType: "curated",
        stem: "下列三組物質：(甲) 紅磷與白磷、(乙) ¹²₆C 與 ¹⁴₆C、(丙) 正丁烷與異丁烷。依序分別屬於下列哪一種關係？",
        options: [
          { label: "A", text: "同位素、同素異形體、同分異構物" },
          { label: "B", text: "同分異構物、同位素、同素異形體" },
          { label: "C", text: "同素異形體、同位素、同分異構物" },
          { label: "D", text: "同素異形體、同分異構物、同位素" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：(甲) 紅磷與白磷（P₄）皆為磷元素構成的不同結構單質，互為「同素異形體」。",
            "步驟 2：(乙) ¹²₆C 與 ¹⁴₆C 質子數同為 6、中子數分別為 6 與 8，互為「同位素」。",
            "步驟 3：(丙) 正丁烷與異丁烷分子式同為 C₄H₁₀ 但碳鏈構造不同，互為「同分異構物」。"
          ],
          conceptBasis: "同素異形體（元素單質）、同位素（核種）與同分異構物（化合物）之嚴格界線。",
          optionAnalysis: {
            A: "錯誤原因：將紅磷／白磷（同素異形體）與 ¹²C／¹⁴C（同位素）的定義對調。",
            B: "錯誤原因：紅磷與白磷為元素單質而非化合物，不屬同分異構物；丁烷兩者為化合物而非元素單質。",
            C: "正確原因：依序精準對應同素異形體（元素不同形態）、同位素（同質子不同中子）、同分異構物（同分子式不同構造）。",
            D: "錯誤原因：將同位素與同分異構物的對象（原子核種 vs. 分子化合物）混淆。"
          }
        }
      },
      {
        id: "g1-1-u2-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "科學史實驗基礎",
        questionType: "curated",
        stem: "關於湯姆森的陰極射線實驗與密立坎的油滴實驗，下列敘述何者正確？",
        options: [
          { label: "A", text: "更換不同金屬作為陰極材料時，測得的陰極射線荷質比（e/m）會顯著改變" },
          { label: "B", text: "陰極射線在電場中偏向負極板，證明其帶有正電荷" },
          { label: "C", text: "湯姆森直接由陰極射線實驗同時獨立測出了單一電子的電量與精確質量" },
          { label: "D", text: "密立坎油滴實驗測得油滴所帶電荷皆為某一基本電量的整數倍，結合 e/m 後始推算出電子質量" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：陰極射線向正極偏折，證明帶負電；更換陰極金屬或管內稀薄氣體，荷質比 e/m 皆恆定，證明電子是所有原子的共同基本粒子。",
            "步驟 2：湯姆森僅測得荷質比 e/m，未能單獨求得 e 或 m。",
            "步驟 3：密立坎由油滴實驗測得基本電荷 e ≈ 1.602 × 10⁻¹⁹ C，帶入湯姆森的 e/m 比值才精準算出電子質量 m ≈ 9.11 × 10⁻³¹ kg。"
          ],
          conceptBasis: "陰極射線實驗推論與密立坎油滴實驗量化基本電荷之科學史脈絡。",
          optionAnalysis: {
            A: "錯誤原因：無論更換何種陰極材料，陰極射線的 e/m 皆完全相同，這正是證實「所有原子都含相同電子」的關鍵證據。",
            B: "錯誤原因：電子帶負電，在電場中應偏向「正極板」而非負極板。",
            C: "錯誤原因：湯姆森只測出電量與質量的比值 e/m，無法從陰極射線單獨分離出電量 e。",
            D: "正確原因：密立坎發現電荷量子化並測出 e，配合湯姆森的 e/m 才完成電子質量測定。"
          }
        }
      },
      {
        id: "g1-1-u2-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "週期表族群基礎",
        questionType: "curated",
        stem: "下列關於週期表中常見族群元素性質的敘述，何者正確？",
        options: [
          { label: "A", text: "第 1 族的鈉、鉀等鹼金屬質軟、易氧化，投入水中會劇烈反應產生氫氣並使溶液呈鹼性" },
          { label: "B", text: "氫元素位於週期表第 1 族最上方，因此氫屬於典型鹼金屬元素" },
          { label: "C", text: "第 18 族惰性氣體在常溫下皆以雙原子分子（如 He₂、Ne₂）形式存在" },
          { label: "D", text: "矽（Si）與鍺（Ge）屬於典型活潑金屬，廣泛用於高導電電線纜心" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：鹼金屬（Li、Na、K 等，不含 H）價電子數為 1，極易失電子，與水反應生成氫氧化物與 H₂（2Na ＋ 2H₂O → 2NaOH ＋ H₂↑），使水溶液呈鹼性。",
            "步驟 2：惰性氣體（He、Ne、Ar 等）最外層電子已達穩定組態，常溫下以「單原子」氣體存在。",
            "步驟 3：矽與鍺位於金屬與非金屬交界處，屬於「類金屬」，是半導體核心材料而非良導金屬線材。"
          ],
          conceptBasis: "鹼金屬、惰性氣體與類金屬（半導體）的代表性質辨識。",
          optionAnalysis: {
            A: "正確原因：鹼金屬活性大，與水反應釋放氫氣並生成強鹼，符合實驗事實。",
            B: "錯誤原因：氫雖在週期表第 1 族位置，但本質為非金屬氣體，絕不屬於鹼金屬。",
            C: "錯誤原因：惰性氣體皆為單原子分子（He、Ne、Ar），常溫下不形成雙原子分子。",
            D: "錯誤原因：Si、Ge 屬於類金屬（半導體），導電性介於導體與絕緣體之間；電線纜心使用銅或鋁。"
          }
        }
      },
      {
        id: "g1-1-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "電子組態反推化學式",
        questionType: "curated",
        stem: "已知主族元素 X 形成的陽離子 X³⁺ 與主族元素 Y 形成的陰離子 Y²⁻，兩者核外皆具有與氖原子（Ne，Z＝10）相同的 2, 8 電子組態。關於 X 與 Y 的敘述，下列何者正確？",
        options: [
          { label: "A", text: "X 與 Y 位於週期表同一週期" },
          { label: "B", text: "X 的原子序為 7，Y 的原子序為 12" },
          { label: "C", text: "離子半徑大小：X³⁺ ＞ Y²⁻" },
          { label: "D", text: "X 與 Y 化合生成的穩定離子化合物化學式為 X₂Y₃，其中 X 為鋁（Al）、Y 為氧（O）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：X³⁺ 具 10 個電子（失去 3 個電子後剩 10 個），故中性 X 原子序 Z ＝ 10 ＋ 3 ＝ 13，為第 3 週期第 13 族的鋁（Al）。",
            "步驟 2：Y²⁻ 具 10 個電子（獲得 2 個電子後為 10 個），故中性 Y 原子序 Z ＝ 10 － 2 ＝ 8，為第 2 週期第 16 族的氧（O）。",
            "步驟 3：Al³⁺ 與 O²⁻ 依電中性結合成 Al₂O₃（X₂Y₃）；且兩者為等電子體，質子數多者半徑小，故 O²⁻ ＞ Al³⁺。"
          ],
          conceptBasis: "由離子電子組態反推元素原子序、週期表位置、等電子體半徑與化合物化學式。",
          optionAnalysis: {
            A: "錯誤原因：X（Al，Z＝13）屬第 3 週期，Y（O，Z＝8）屬第 2 週期，兩者不同週期。",
            B: "錯誤原因：將陽離子與陰離子的電子加減方向弄反（誤將 X 算成 10 － 3 ＝ 7，Y 算成 10 ＋ 2 ＝ 12）。",
            C: "錯誤原因：等電子體中質子數越多吸引力越強、半徑越小，Al³⁺(13 p⁺) 半徑小於 O²⁻(8 p⁺)。",
            D: "正確原因：推得 X 為 Al(13)、Y 為 O(8)，兩者依電荷平衡形成 Al₂O₃（X₂Y₃）。"
          }
        }
      },
      {
        id: "g1-1-u2-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "週期表編排演進",
        questionType: "curated",
        stem: "門得列夫當年依「原子量」編排週期表時，發現氬（Ar，平均原子量 39.95）與鉀（K，平均原子量 39.10）的性質與原子量順序互相矛盾；直到現代週期表改以「原子序」排列才徹底解決。促成此關鍵修正的科學家與實驗依據為何？",
        options: [
          { label: "A", text: "道耳頓透過倍比定律精確測定各元素中子數" },
          { label: "B", text: "拉塞福利用 α 粒子散射直接量出每個元素的平均原子量" },
          { label: "C", text: "莫斯利分析各元素靶材產生的特性 X 射線頻率，確認元素本質應依原子序（質子數）排列" },
          { label: "D", text: "波耳藉由氫原子可見光譜證明鉀的原子序小於氬" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：1913 年莫斯利（Henry Moseley）研究不同元素作為 X 射線管陽極靶材時發出的特性 X 射線頻率，發現頻率平方根與原子序 Z 成線性關係。",
            "步驟 2：由此證實氬的原子序為 18、鉀為 19；氬平均原子量略大於鉀僅是因自然界 ⁴⁰Ar 含量極高（中子數較多），並不影響其化學性質歸屬第 18 族。"
          ],
          conceptBasis: "莫斯利 X 射線光譜實驗與現代週期律（依原子序排列）。",
          optionAnalysis: {
            A: "錯誤原因：道耳頓時代尚未發現中子與次原子粒子，無法測定中子數。",
            B: "錯誤原因：拉塞福金箔散射確立原子核存在，並非建立全週期表原子序排列的實驗。",
            C: "正確原因：莫斯利以 X 射線頻率確立原子序（核內質子數）為排列週期表的正確依據。",
            D: "錯誤原因：鉀的原子序（19）大於氬（18），且波耳研究的是氫原子能階光譜。"
          }
        }
      },
      {
        id: "g1-1-u2-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "同週期性質趨勢",
        questionType: "curated",
        stem: "針對第三週期元素 Na(11)、Mg(12)、Al(13)、Si(14)、P(15)、S(16)、Cl(17)，當原子序由左至右遞增時，下列性質變化趨勢何者正確？",
        options: [
          { label: "A", text: "原子半徑逐漸增大，因為質子與電子總數不斷增加" },
          { label: "B", text: "原子半徑逐漸減小，金屬性漸弱、非金屬性漸強" },
          { label: "C", text: "最外層價電子數固定維持在 8 個不變" },
          { label: "D", text: "最高價氧化物對應水化物的鹼性由左至右逐漸增強" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：第三週期元素皆有 3 個電子殼層（K、L、M），由左而右核內質子數增加，對同層外圍電子的靜電引力增強，故原子半徑遞減（Na ＞ Mg ＞ Al ＞ Si ＞ P ＞ S ＞ Cl）。",
            "步驟 2：原子半徑縮小且核引力增強，使原子愈難失電子、愈易得電子，故金屬性漸弱、非金屬性漸強。",
            "步驟 3：最高價氧化物水化物由強鹼 NaOH → 兩性 Al(OH)₃ → 弱酸 H₂SiO₃/H₃PO₄ → 強酸 H₂SO₄/HClO₄，酸性漸強、鹼性漸弱。"
          ],
          conceptBasis: "同週期元素原子半徑、金屬性／非金屬性及氧化物酸鹼性之週期性變化。",
          optionAnalysis: {
            A: "錯誤原因：新增電子皆填入同一外層（M 層），核電荷增加主導收縮效應，因此同週期由左至右原子半徑遞減。",
            B: "正確原因：精準描述同週期半徑縮小、金屬性遞減而非金屬性遞增的核心規律。",
            C: "錯誤原因：Na 至 Cl 的價電子數由 1 依序遞增至 7，僅第 18 族 Ar 才達 8 個。",
            D: "錯誤原因：由左至右非金屬性增強，最高價氧化物水化物是「酸性增強、鹼性減弱」。"
          }
        }
      },
      {
        id: "g1-1-u2-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "同位素與重水素養",
        questionType: "curated",
        stem: "自然界氫有三種同位素：氕（¹₁H）、氘（²₁H，記作 D）與氚（³₁H，記作 T）。其中由氘與氧組成的重水（D₂O，沸點 101.4°C、密度 1.11 g/cm³）常作為核反應爐的中子減速劑。下列關於 ¹H、²H 與 D₂O 的敘述，何者正確？",
        options: [
          { label: "A", text: "¹H、²H、³H 的質子數分別為 1、2、3，因此化性差異極大" },
          { label: "B", text: "重水（D₂O）的莫耳質量為 18 g/mol，與普通水（H₂O）完全相同" },
          { label: "C", text: "因同位素化學性質相近，故重水與普通水的密度、熔點與沸點也必定完全相同" },
          { label: "D", text: "¹H、²H、³H 核內中子數依序為 0、1、2，因核外電子組態相同故化學性質幾乎相同，但質量相關的物理性質略有差異" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：三種氫同位素質子數皆為 1，中子數 ＝ A － Z 分別為 0（¹H）、1（²H）、2（³H）。",
            "步驟 2：核外皆為 1 個電子，故化學性質幾乎相同；但質量相差達 2～3 倍，使 D₂O（分子量 2×2 ＋ 16 ＝ 20）的密度、熔沸點與擴散速率均略異於 H₂O（分子量 18）。"
          ],
          conceptBasis: "氫同位素核組成與同位素「化性幾乎相同、質量相關物性略有差異」的本質。",
          optionAnalysis: {
            A: "錯誤原因：三者同為氫元素，質子數「皆為 1」，不同的是中子數。",
            B: "錯誤原因：氘原子量約為 2，故 D₂O 分子量為 2×2 ＋ 16 ＝ 20 g/mol（高於 H₂O 的 18 g/mol）。",
            C: "錯誤原因：質量差異會直接影響密度、熔沸點與氣體擴散速率，故 D₂O 沸點（101.4°C）與密度（1.11 g/cm³）均高於普通水。",
            D: "正確原因：準確指出中子數 0、1、2 及「化性近同、物性微異」的同位素核心特質。"
          }
        }
      },
      {
        id: "g1-1-u2-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "學測週期表推理",
        questionType: "curated",
        stem: "已知四種短週期主族元素 W、X、Y、Z 在週期表中的相對位置為：W 與 X 位於第 2 週期（X 在 W 右側相鄰），Y 與 Z 位於第 3 週期且分別正對在 W 與 X 的正下方。已知四種原子的「價電子數總和」為 22，則下列關於這四種元素的敘述，何者正確？",
        options: [
          { label: "A", text: "W 為氮（N）、X 為氧（O）、Y 為磷（P）、Z 為硫（S），且原子半徑 Y ＞ Z ＞ W ＞ X" },
          { label: "B", text: "W 為碳（C）、X 為氮（N）、Y 為矽（Si）、Z 為磷（P），且 Y 為典型金屬" },
          { label: "C", text: "X 與 Z 皆屬於第 17 族鹵素，最常見陰離子電荷為 -1" },
          { label: "D", text: "常溫常壓下，W 的單質氣體活潑度遠高於 X 的單質氣體" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：設 W 與 Y（同族）的價電子數為 v，則相鄰右側的 X 與 Z（同族）價電子數為 v ＋ 1。",
            "步驟 2：四者價電子總和 ＝ 2v ＋ 2(v ＋ 1) ＝ 4v ＋ 2 ＝ 22，解得 4v ＝ 20 ⇒ v ＝ 5。",
            "步驟 3：價電子 5（第 15 族）的第 2、3 週期元素為 W ＝ N(7)、Y ＝ P(15)；價電子 6（第 16 族）為 X ＝ O(8)、Z ＝ S(16)。",
            "步驟 4：比較原子半徑：第 3 週期（3 層）＞ 第 2 週期（2 層），同週期左 ＞ 右，故 P(Y) ＞ S(Z) ＞ N(W) ＞ O(X)。"
          ],
          conceptBasis: "週期表短週期相鄰方格代數推理與原子半徑、單質活性比較。",
          optionAnalysis: {
            A: "正確原因：由 4v ＋ 2 ＝ 22 精準鎖定 N、O、P、S，且半徑順序 P ＞ S ＞ N ＞ O 完全正確。",
            B: "錯誤原因：C、N、Si、P 的價電子總和為 4 ＋ 5 ＋ 4 ＋ 5 ＝ 18（非 22），且 Si 為類金屬而非典型金屬。",
            C: "錯誤原因：X（O）與 Z（S）價電子數為 6，屬於第 16 族（氧族），常見陰離子為 O²⁻ 與 S²⁻。",
            D: "錯誤原因：W 的單質 N₂ 具超強 N≡N 參鍵，常溫下化學性質極不活潑，遠不如 O₂ 活潑。"
          }
        }
      },
      {
        id: "g1-1-u2-x9",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 逐級游離能判族",
        questionType: "curated",
        stem: "[超綱延伸] 實驗測得某第三週期主族元素 M 的前四級游離能（單位：kJ/mol）依序為：IE₁ ＝ 578、IE₂ ＝ 1817、IE₃ ＝ 2745、IE₄ ＝ 11577。根據此數據突躍特徵，關於元素 M 的推論何者正確？",
        options: [
          { label: "A", text: "元素 M 位於第 1 族（鹼金屬），為鈉（Na）" },
          { label: "B", text: "元素 M 位於第 2 族（鹼土金屬），為鎂（Mg）" },
          { label: "C", text: "元素 M 具有 3 個價電子，屬於第 13 族的鋁（Al），常見離子為 M³⁺" },
          { label: "D", text: "元素 M 具有 4 個價電子，屬於第 14 族的矽（Si）" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：計算相鄰兩級游離能的倍數比：IE₂/IE₁ ≈ 3.1、IE₃/IE₂ ≈ 1.5、IE₄/IE₃ ≈ 4.2（數值由 2745 劇增至 11577 kJ/mol，差距達近 9000 kJ/mol）。",
            "步驟 2：在 IE₃ 與 IE₄ 之間出現極大突躍，代表移除第 1～3 個電子皆來自最外層（M 殼層），而第 4 個電子必須從穩定的內層（L 層 2, 8 惰性氣體核心）中移出。",
            "步驟 3：因此 M 具有 3 個價電子，為第三週期第 13 族的鋁（Al），最穩定陽離子為 Al³⁺。"
          ],
          conceptBasis: "逐級游離能（Successive Ionization Energies）突躍點判別主族價電子數。",
          optionAnalysis: {
            A: "錯誤原因：Na（1 個價電子）的巨大突躍應發生在 IE₁ 與 IE₂ 之間（IE₁ ≈ 496 → IE₂ ≈ 4562）。",
            B: "錯誤原因：Mg（2 個價電子）的巨大突躍應發生在 IE₂ 與 IE₃ 之間（IE₂ ≈ 1451 → IE₃ ≈ 7733）。",
            C: "正確原因：IE₃ → IE₄ 劇烈跳升證實最外層恰有 3 個價電子，為第三週期鋁（Al）。",
            D: "錯誤原因：Si（4 個價電子）的巨大突躍應發生在 IE₄ 與 IE₅ 之間。"
          }
        }
      },
      {
        id: "g1-1-u2-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 波耳氫原子光譜",
        questionType: "curated",
        stem: "[超綱延伸] 依據波耳氫原子能階模型，電子在第 n 能階的能量為 Eₙ ＝ -13.6 / n² eV。當激發態氫原子電子分別由 n＝4 躍遷至 n＝2（甲光）與由 n＝3 躍遷至 n＝2（乙光）時，皆放出可見光（巴耳末系）。下列比較何者正確？",
        options: [
          { label: "A", text: "兩過程皆為電子吸收特定能量光子所產生的吸收光譜" },
          { label: "B", text: "乙光的光子能量大於甲光，且乙光的波長較短" },
          { label: "C", text: "電子由 n＝4 躍遷至 n＝3 時放出的光子能量，大於由 n＝3 躍遷至 n＝2 的能量" },
          { label: "D", text: "甲光（n＝4 → 2）放出的光子能量為 2.55 eV，大於乙光（1.89 eV），故甲光頻率較高、波長較短" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：高能階躍遷至低能階會「放出」光子，產生放射（發射）線狀光譜。",
            "步驟 2：計算能階能量：E₂ ＝ -13.6/4 ＝ -3.40 eV、E₃ ＝ -13.6/9 ≈ -1.51 eV、E₄ ＝ -13.6/16 ＝ -0.85 eV。",
            "步驟 3：甲光 ΔE(4→2) ＝ -0.85 － (-3.40) ＝ 2.55 eV；乙光 ΔE(3→2) ＝ -1.51 － (-3.40) ＝ 1.89 eV。",
            "步驟 4：由 E ＝ hν ＝ hc/λ 知能量越高，頻率越高、波長越短（甲光為藍綠色 486 nm，乙光為紅色 656 nm）。"
          ],
          conceptBasis: "波耳氫原子量子化能階差 ΔE ＝ E高 － E低 與光子頻率、波長關係。",
          optionAnalysis: {
            A: "錯誤原因：由高能階降至低能階是「釋放」能量，產生的是發射光譜而非吸收光譜。",
            B: "錯誤原因：甲光（4→2，2.55 eV）能量大於乙光（3→2，1.89 eV），故應為甲光波長較短。",
            C: "錯誤原因：氫原子能階隨 n 增大越來越密集，ΔE(4→3) ＝ 0.66 eV 遠小於 ΔE(3→2) ＝ 1.89 eV。",
            D: "正確原因：精準算出甲光 2.55 eV ＞ 乙光 1.89 eV，故甲光頻率較高、波長較短。"
          }
        }
      }
    ],
    "g1-1-u3": [
      {
        id: "g1-1-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "離子鍵基礎",
        questionType: "curated",
        stem: "鎂（Mg，第 2 族）在高溫下與氮氣（N₂，N 屬第 15 族）反應可生成離子化合物氮化鎂。依據八隅體規則與電中性原則，氮化鎂的正確化學式與鍵結成因為何？",
        options: [
          { label: "A", text: "Mg₃N₂；由 3 個 Mg 原子共移轉 6 個價電子給 2 個 N 原子，形成 Mg²⁺ 與 N³⁻ 間的靜電引力" },
          { label: "B", text: "Mg₂N₃；由 Mg³⁺ 與 N²⁻ 透過靜電引力結合" },
          { label: "C", text: "MgN；由 1 個 Mg 與 1 個 N 共用 2 對電子形成共價雙鍵" },
          { label: "D", text: "Mg₃N₂；由 Mg 與 N 共用 6 對價電子形成分子固體" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：Mg（2, 8, 2）傾向失去 2 個價電子成為 Mg²⁺（2, 8）；N（2, 5）傾向獲得 3 個電子成為 N³⁻（2, 8）。",
            "步驟 2：為滿足電中性，需 3 個 Mg²⁺（共 +6）配 2 個 N³⁻（共 -6），化學式為 Mg₃N₂。",
            "步驟 3：金屬陽離子與非金屬陰離子間藉電子轉移形成離子鍵。"
          ],
          conceptBasis: "主族金屬與非金屬間電子轉移、八隅體規則與離子化合物電中性化學式推導。",
          optionAnalysis: {
            A: "正確原因：3 個 Mg²⁺ 與 2 個 N³⁻ 電荷平衡形成 Mg₃N₂，鍵結本質為離子間靜電引力。",
            B: "錯誤原因：將鎂（+2）與氮（-3）的離子價數及下標數完全顛倒。",
            C: "錯誤原因：Mg 與 N 分屬活潑金屬與高電負度非金屬，形成離子鍵而非共價雙鍵，且 MgN 不合電中性。",
            D: "錯誤原因：化學式雖正確，但氮化鎂為離子晶體而非共用電子對的分子固體。"
          }
        }
      },
      {
        id: "g1-1-u3-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "金屬鍵模型基礎",
        questionType: "curated",
        stem: "金屬銅線可彎折塑形並用來傳輸電力與熱能，而食鹽晶體受鐵鎚敲擊卻會瞬間碎裂。利用「金屬鍵電子海模型」與離子晶體結構比較，下列解釋何者正確？",
        options: [
          { label: "A", text: "金屬銅受力變形時，銅原子間具高度方向性的共價鍵會立即斷裂重組" },
          { label: "B", text: "金屬銅導電是依靠帶正電的 Cu²⁺ 陽離子沿電線長距離快速移動" },
          { label: "C", text: "食鹽受力碎裂是因 NaCl 分子間的凡得瓦力過弱所致" },
          { label: "D", text: "金屬鍵無方向性，陽離子層滑移時仍被自由電子海包覆緩衝，故具延展性；離子晶體滑移則引發同性離子強烈排斥而脆裂" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：金屬晶體中金屬陽離子規則排列並浸潤在離域的「自由電子海」中，金屬鍵不具方向性。",
            "步驟 2：受外力時金屬原子層發生相對滑移，自由電子海隨之流動包覆，不致破壞金屬鍵，故具良好延展性；且自由電子受電場驅動可定向移動而導電。",
            "步驟 3：離子晶體受力錯位後，同號離子相鄰造成劇烈靜電斥力，立即沿晶面脆裂。"
          ],
          conceptBasis: "金屬鍵「電子海模型」解釋延展性與導電性，及與離子晶體脆性之微觀對比。",
          optionAnalysis: {
            A: "錯誤原因：金屬鍵屬於無方向性的靜電作用，並非具高度方向性的共價鍵。",
            B: "錯誤原因：金屬導電的載體是「自由電子」，金屬陽離子僅在晶格平衡位置附近振動，不作長距離遷移。",
            C: "錯誤原因：NaCl 為離子晶體，無獨立分子，碎裂原因是滑移後同性離子相斥而非凡得瓦力弱。",
            D: "正確原因：準確對照金屬電子海緩衝（延展）與離子晶體滑移同電相斥（脆裂）的微觀機制。"
          }
        }
      },
      {
        id: "g1-1-u3-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "路易斯孤對電子",
        questionType: "curated",
        stem: "畫出下列四個分子的完整路易斯結構（包含中心原子與所有外圍原子），哪一個分子「全分子的孤對電子（LP）總數」最多？",
        options: [
          { label: "A", text: "H₂O" },
          { label: "B", text: "NH₃" },
          { label: "C", text: "Cl₂" },
          { label: "D", text: "CH₄" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：逐一計算各分子總價電子與鍵結電子對，扣減即得全分子孤對電子總數。",
            "步驟 2：H₂O（總 8 e⁻，2 單鍵＝4 鍵結 e⁻）→ 剩 4 e⁻ ＝ 2 對 LP。",
            "步驟 3：NH₃（總 8 e⁻，3 單鍵＝6 鍵結 e⁻）→ 剩 2 e⁻ ＝ 1 對 LP。",
            "步驟 4：Cl₂（總 14 e⁻，1 單鍵＝2 鍵結 e⁻）→ 剩 12 e⁻ ＝ 6 對 LP（每個 Cl 各帶 3 對）。",
            "步驟 5：CH₄（總 8 e⁻，4 單鍵＝8 鍵結 e⁻）→ 0 對 LP。故 Cl₂ 最多。"
          ],
          conceptBasis: "路易斯電子點式繪製與全分子（含外圍原子）孤對電子總數計算。",
          optionAnalysis: {
            A: "錯誤原因：H₂O 全分子僅中心氧上有 2 對孤對電子（氫無孤對電子），少於 Cl₂ 的 6 對。",
            B: "錯誤原因：NH₃ 全分子僅中心氮上有 1 對孤對電子。",
            C: "正確原因：Cl–Cl 每個氯原子外圍各有 3 對孤對電子，全分子共 6 對孤對電子，為四者最多。",
            D: "錯誤原因：CH₄ 所有價電子皆用於形成 4 條 C–H 單鍵，孤對電子總數為 0 對。"
          }
        }
      },
      {
        id: "g1-1-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "作用力破壞辨識",
        questionType: "curated",
        stem: "下列五個變化過程：(1) 液態水加熱沸騰成水蒸氣、(2) 乾冰在室溫下昇華、(3) 固態氯化鈉高溫熔融、(4) 電流通入水中電解產生氫氣與氧氣、(5) 固態石英高溫熔化。其中「需要破壞共價鍵」的過程有哪些？",
        options: [
          { label: "A", text: "(1)、(2)、(4)" },
          { label: "B", text: "(1)、(3)、(5)" },
          { label: "C", text: "(2)、(4)、(5)" },
          { label: "D", text: "(4)、(5)" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：(1) 水沸騰與 (2) 乾冰昇華皆為分子物質的物理相變，僅克服分子間作用力（氫鍵、凡得瓦力），不打斷分子內共價鍵。",
            "步驟 2：(3) 氯化鈉熔融破壞的是 Na⁺ 與 Cl⁻ 之間的離子鍵。",
            "步驟 3：(4) 電解水屬化學變化，必須打斷 H₂O 分子內的 O–H 共價鍵；(5) 石英（SiO₂）為共價網狀固體，熔化時須破壞大量 Si–O 共價鍵。"
          ],
          conceptBasis: "區辨相變化與化學變化中「分子間作用力、離子鍵、共價鍵」何者實際斷裂。",
          optionAnalysis: {
            A: "錯誤原因：(1) 水沸騰與 (2) 乾冰昇華均未破壞分子內共價鍵，僅克服分子間力。",
            B: "錯誤原因：(1) 克服氫鍵與凡得瓦力，(3) 破壞離子鍵，兩者皆不破壞共價鍵。",
            C: "錯誤原因：(2) 乾冰昇華並未打斷 C＝O 共價鍵，逸出氣體仍是完整 CO₂ 分子。",
            D: "正確原因：僅 (4) 電解水（化學鍵斷裂）與 (5) 石英熔化（破壞共價網狀鍵）確實破壞共價鍵。"
          }
        }
      },
      {
        id: "g1-1-u3-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "鍵級鍵長與鍵能",
        questionType: "curated",
        stem: "已知乙烷（H₃C–CH₃）、乙烯（H₂C＝CH₂）與乙炔（HC≡CH）三種碳氫化合物分別具有碳碳單鍵、雙鍵與參鍵。關於這三種分子中「碳碳鍵的鍵長與鍵能」比較，下列何者正確？",
        options: [
          { label: "A", text: "鍵長：乙烷 ＞ 乙烯 ＞ 乙炔；鍵能：乙炔 ＞ 乙烯 ＞ 乙烷" },
          { label: "B", text: "鍵長：乙炔 ＞ 乙烯 ＞ 乙烷；鍵能：乙炔 ＞ 乙烯 ＞ 乙烷" },
          { label: "C", text: "鍵長：乙烷 ＞ 乙烯 ＞ 乙炔；鍵能：乙烷 ＞ 乙烯 ＞ 乙炔" },
          { label: "D", text: "三者的碳碳鍵長皆相等，但鍵能為乙炔 ＞ 乙烯 ＞ 乙烷" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：同種兩原子（C–C）之間共用電子對數越多（單鍵 1 對 → 雙鍵 2 對 → 參鍵 3 對），鍵級越高。",
            "步驟 2：核間負電子雲密度增加，對兩碳原子核的靜電吸引力越強，將兩核拉得更近，因此鍵長依序縮短：C–C(154 pm) ＞ C＝C(134 pm) ＞ C≡C(120 pm)。",
            "步驟 3：拉開鍵結所需能量（鍵能）則隨鍵級遞增：C–C(347 kJ/mol) ＜ C＝C(614 kJ/mol) ＜ C≡C(839 kJ/mol)。"
          ],
          conceptBasis: "同種原子間共價鍵之鍵級、鍵長（反比）與鍵能（正比）規律。",
          optionAnalysis: {
            A: "正確原因：單→雙→參鍵之鍵長遞減（乙烷 ＞ 乙烯 ＞ 乙炔）、鍵能遞增（乙炔 ＞ 乙烯 ＞ 乙烷）。",
            B: "錯誤原因：誤以為共用電子對越多鍵長越長，實際上電子對越多拉力越強，兩核距離越短。",
            C: "錯誤原因：將鍵能大小寫反，打斷三條鍵（參鍵）所需總能量必然遠大於單鍵。",
            D: "錯誤原因：多重鍵會顯著縮短核間距離，三者碳碳鍵長明顯不同。"
          }
        }
      },
      {
        id: "g1-1-u3-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "離子晶體判別陷阱",
        questionType: "curated",
        stem: "已知氯化氫（HCl）溶於水形成鹽酸後可使燈泡明亮發光，氯化鈉（NaCl）溶於水亦可導電。下列哪一項實驗現象最能直接區分「NaCl 是離子化合物，而 HCl 是共價分子化合物」？",
        options: [
          { label: "A", text: "測量兩者 0.1 M 水溶液的導電度皆非常良好" },
          { label: "B", text: "觀察兩者溶於水後皆能與硝酸銀（AgNO₃）產生白色 AgCl 沉澱" },
          { label: "C", text: "測量兩者在常壓下的水溶解度皆相當高" },
          { label: "D", text: "純液態 NaCl（熔融態）可良好導電，而純液態 HCl 幾乎不導電" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：HCl 為共價分子，純液態時只含電中性的 HCl 分子，無自由離子，故不導電；溶於水後才在水分子作用下發生游離（HCl ＋ H₂O → H₃O⁺ ＋ Cl⁻）而導電。",
            "步驟 2：NaCl 本身即由 Na⁺ 與 Cl⁻ 離子構成，加熱熔融破壞晶格後即有大量自由移動離子，故純熔融態即具優良導電性。",
            "步驟 3：因此「純熔融態（液態）是否導電」才是區別離子化合物與共價分子強電解質的決定性實驗依據。"
          ],
          conceptBasis: "以純熔融態導電性區分「離子化合物」與「共價分子型強電解質」。",
          optionAnalysis: {
            A: "錯誤原因：兩者皆為強電解質，水溶液都能高度解離導電，無法藉此區分其固／純態鍵結本質。",
            B: "錯誤原因：兩者在水溶液中皆提供 Cl⁻ 產生 AgCl 沉澱，無法區分原始物質是否為離子化合物。",
            C: "錯誤原因：溶解度高低與離子鍵或共價鍵並無一對一對應關係。",
            D: "正確原因：熔融態 NaCl 導電證實原本即存在離子，純液態 HCl 不導電證實原本為共價分子。"
          }
        }
      },
      {
        id: "g1-1-u3-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "奈米碳材素養",
        questionType: "curated",
        stem: "金剛石、石墨與巴克球（C₆₀，足球烯）皆為碳的同素異形體，但在晶體分類與溶解特性上有所不同。下列關於巴克球（C₆₀）的敘述，何者正確？",
        options: [
          { label: "A", text: "C₆₀ 由 60 個碳原子構成封閉籠狀的獨立分子，固態屬分子固體，可溶於甲苯等非極性有機溶劑且熔點遠低於金剛石" },
          { label: "B", text: "C₆₀ 與金剛石相同，皆屬無限延伸的三維共價網狀固體，故不溶於任何溶劑" },
          { label: "C", text: "C₆₀ 屬於碳與氫化合而成的芳香烴化合物，完全燃燒會生成 CO₂ 與 H₂O" },
          { label: "D", text: "固態 C₆₀ 在熔化或昇華時，必須將籠狀球體內所有碳碳共價鍵全數打斷" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：C₆₀ 是由 12 個五邊形與 20 個六邊形拼成的獨立籠狀分子（分子量 720），非無限延伸的共價網狀。",
            "步驟 2：固態 C₆₀ 分子間靠凡得瓦力聚集，屬於「分子固體」，因此具備分子固體特徵：可溶於甲苯／二硫化碳等非極性溶劑、熔點／昇華點遠低於金剛石與石墨。",
            "步驟 3：C₆₀ 僅由碳元素構成，完全燃燒只產生 CO₂。"
          ],
          conceptBasis: "巴克球（C₆₀）為獨立分子固體之晶體分類與同素異形體對照。",
          optionAnalysis: {
            A: "正確原因：精準指出 C₆₀ 為獨立分子固體，具可溶於非極性溶劑與遠低於網狀晶體的熔點特徵。",
            B: "錯誤原因：C₆₀ 有明確分子式（60 個碳組成一顆獨立分子），非無限網狀固體，可溶於苯與甲苯呈紫紅色溶液。",
            C: "錯誤原因：C₆₀ 只含碳元素不含氫，為元素單質，燃燒僅生 CO₂ 不會生水。",
            D: "錯誤原因：C₆₀ 昇華僅克服分子間凡得瓦力，籠狀 C₆₀ 分子內的共價鍵並不斷裂。"
          }
        }
      },
      {
        id: "g1-1-u3-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "複合鍵結深度辨析",
        questionType: "curated",
        stem: "下列五種常見純物質：(甲) 過氧化鈉（Na₂O₂）、(乙) 碳酸鈣（CaCO₃）、(丙) 氫氧化鈉（NaOH）、(丁) 雙氧水（H₂O₂）、(戊) 氯化鈣（CaCl₂）。哪一種物質同時含有「離子鍵」與「非極性共價鍵（同種原子間共價鍵）」？",
        options: [
          { label: "A", text: "(乙) 碳酸鈣（CaCO₃）" },
          { label: "B", text: "(丙) 氫氧化鈉（NaOH）" },
          { label: "C", text: "(甲) 過氧化鈉（Na₂O₂）" },
          { label: "D", text: "(丁) 雙氧水（H₂O₂）" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：分析各物質的離子鍵與內部共價鍵類型：",
            "步驟 2：(甲) Na₂O₂ 由 2 個 Na⁺ 與 1 個過氧根 [O–O]²⁻ 構成：Na⁺ 與 O₂²⁻ 間為離子鍵，而 O₂²⁻ 內部為同種氧原子形成的 O–O「非極性共價鍵」！",
            "步驟 3：(乙) CaCO₃ 與 (丙) NaOH 雖皆含離子鍵與共價鍵，但 CO₃²⁻（C–O）與 OH⁻（O–H）內皆為異種原子間的「極性共價鍵」。",
            "步驟 4：(丁) H₂O₂ 含 O–O 非極性共價鍵與 O–H 極性共價鍵，但不含離子鍵；(戊) CaCl₂ 僅含離子鍵。"
          ],
          conceptBasis: "過氧化物（Na₂O₂）的特殊離子／非極性共價複合鍵結辨識。",
          optionAnalysis: {
            A: "錯誤原因：CaCO₃ 含離子鍵與 C–O 極性共價鍵，不含同種原子間的非極性共價鍵。",
            B: "錯誤原因：NaOH 含離子鍵與 O–H 極性共價鍵，不含非極性共價鍵。",
            C: "正確原因：Na₂O₂ 同時具有 Na⁺ 與 O₂²⁻ 間的離子鍵，以及過氧根內部的 O–O 非極性共價鍵。",
            D: "錯誤原因：H₂O₂ 為共價分子化合物，完全不含離子鍵。"
          }
        }
      },
      {
        id: "g1-1-u3-x9",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 共振與平均鍵級",
        questionType: "curated",
        stem: "[超綱延伸] 透過路易斯結構與共振理論分析以下四種含碳氧鍵的微粒：(甲) 一氧化碳（CO）、(乙) 二氧化碳（CO₂）、(丙) 碳酸根離子（CO₃²⁻）、(丁) 甲醇（CH₃OH）。請將此四者中「碳氧鍵（C–O）的鍵長」由長到短正確排列：",
        options: [
          { label: "A", text: "丁 ＞ 丙 ＞ 乙 ＞ 甲" },
          { label: "B", text: "甲 ＞ 乙 ＞ 丙 ＞ 丁" },
          { label: "C", text: "丁 ＞ 乙 ＞ 丙 ＞ 甲" },
          { label: "D", text: "丙 ＞ 丁 ＞ 乙 ＞ 甲" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：分別計算四種微粒中碳氧鍵的平均鍵級（Bond Order）：",
            "步驟 2：(甲) CO 為 C≡O，鍵級 ＝ 3；(乙) CO₂ 為 O＝C＝O，鍵級 ＝ 2。",
            "步驟 3：(丙) CO₃²⁻ 具有 3 個等價共振結構（1 條雙鍵 ＋ 2 條單鍵平均分散於 3 條鍵），平均鍵級 ＝ (2 ＋ 1 ＋ 1) ÷ 3 ＝ 4/3 ≈ 1.33。",
            "步驟 4：(丁) CH₃OH 僅含 C–O 單鍵，鍵級 ＝ 1。因鍵級越小鍵長越長，故鍵長由長到短為：丁(1) ＞ 丙(1.33) ＞ 乙(2) ＞ 甲(3)。"
          ],
          conceptBasis: "共振混成體平均鍵級計算與鍵長反比關係。",
          optionAnalysis: {
            A: "正確原因：鍵級依序為丁(1) ＜ 丙(4/3) ＜ 乙(2) ＜ 甲(3)，因此鍵長由長到短為丁 ＞ 丙 ＞ 乙 ＞ 甲。",
            B: "錯誤原因：此為鍵能由大到小（或鍵級由大到小）的順序，與鍵長順序完全相反。",
            C: "錯誤原因：誤以為 CO₃²⁻ 鍵級大於 CO₂，實際上 CO₃²⁻ 平均鍵級為 4/3，介於單鍵與雙鍵之間，鍵長長於 CO₂。",
            D: "錯誤原因：CO₃²⁻ 的平均鍵級（1.33）高於甲醇的純單鍵（1.0），故 CO₃²⁻ 碳氧鍵短於甲醇。"
          }
        }
      },
      {
        id: "g1-1-u3-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 形式電荷與共振評估",
        questionType: "curated",
        stem: "[超綱延伸] 氧化亞氮（N₂O，笑氣）的三個原子依序相連為 N–N–O，且所有原子均滿足八隅體規則，可寫出三種共振結構：結構 I（:N≡N–O:，端位 O 帶 3 對 LP）、結構 II（:N＝N＝O:，端位 N 與 O 各帶 2 對 LP）、結構 III（:N–N≡O:，端位 N 帶 3 對 LP）。利用形式電荷 FC ＝ 價電子數 － 孤對電子數 － 鍵數 判斷，哪一種結構貢獻度「最差」（最不穩定）？",
        options: [
          { label: "A", text: "結構 I，因為中心 N 帶有 +1 的形式電荷" },
          { label: "B", text: "結構 II，因為三個原子的形式電荷總和不為 0" },
          { label: "C", text: "三種結構的所有原子形式電荷皆為 0，穩定度完全相同" },
          { label: "D", text: "結構 III，因其端位 N 形式電荷高達 -2 且高電負度的 O 竟帶正形式電荷 +1，違反形式電荷最小化與電負度原則" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：分別計算三種結構由左至右（端 N、中 N、端 O）的形式電荷（價電子 N＝5、O＝6）：",
            "步驟 2：結構 I（:N≡N–O:）：端 N ＝ 5－2－3 ＝ 0；中 N ＝ 5－0－4 ＝ +1；端 O ＝ 6－6－1 ＝ -1 → (0, +1, -1)（負電荷在高電負度 O 上，最穩定！）。",
            "步驟 3：結構 II（:N＝N＝O:）：端 N ＝ 5－4－2 ＝ -1；中 N ＝ 5－0－4 ＝ +1；端 O ＝ 6－4－2 ＝ 0 → (-1, +1, 0)（次穩定）。",
            "步驟 4：結構 III（:N–N≡O:）：端 N ＝ 5－6－1 ＝ -2；中 N ＝ 5－0－4 ＝ +1；端 O ＝ 6－2－3 ＝ +1 → (-2, +1, +1)（出現 -2 大電荷且兩正電荷相鄰、高電負度 O 帶正電，最不穩定）。"
          ],
          conceptBasis: "形式電荷計算公式 FC ＝ V － L － B/2 與最優共振結構判別準則。",
          optionAnalysis: {
            A: "錯誤原因：結構 I 的形式電荷為 (0, +1, -1)，負電荷恰好落在電負度較大的氧上，反而是三者中貢獻度「最高」的最穩定結構。",
            B: "錯誤原因：結構 II 的形式電荷為 (-1, +1, 0)，總和為 0（符合中性分子要求），且穩定度優於結構 III。",
            C: "錯誤原因：三種結構皆無法使所有原子形式電荷全為 0，穩定度存在顯著差異。",
            D: "正確原因：結構 III 的形式電荷為 (-2, +1, +1)，兼具電荷絕對值過大、相鄰同號正電荷與電負度較高的氧帶正電三大不利因素，貢獻度最差。"
          }
        }
      }
    ],
    "g1-2-u1": [
      {
        id: "g1-2-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "電解質分類陷阱",
        questionType: "curated",
        stem: "關於強電解質、弱電解質與非電解質的辨識，下列敘述何者正確？",
        options: [
          { label: "A", text: "硫酸鋇（BaSO₄）幾乎不溶於水，因此屬於非電解質" },
          { label: "B", text: "醋酸（CH₃COOH）與氨氣（NH₃）皆極易溶於水，因此兩者皆為強電解質" },
          { label: "C", text: "蔗糖（C₁₂H₂₂O₁₁）極易溶於水形成均勻溶液，屬於強電解質" },
          { label: "D", text: "強弱電解質取決於「已溶解部分」的解離程度，故難溶的 BaSO₄ 屬強電解質，而易溶的 CH₃COOH 屬弱電解質" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：電解質強弱的定義標準是「溶於水的部分中，解離成自由離子的百分比」，與溶解度大小無直接關係。",
            "步驟 2：BaSO₄ 雖極難溶，但溶解於水中的極微量 BaSO₄ 幾乎 100% 解離為 Ba²⁺ 與 SO₄²⁻，故屬強電解質。",
            "步驟 3：CH₃COOH 與 NH₃ 雖與水互溶，但在水中僅小比例解離，故屬弱電解質；蔗糖溶於水全以分子存在不解離，屬非電解質。"
          ],
          conceptBasis: "強電解質、弱電解質與非電解質的定義本質（解離度 vs. 溶解度）。",
          optionAnalysis: {
            A: "錯誤原因：BaSO₄ 屬離子鹽類，已溶解部分完全解離，屬於「強電解質」，不可因難溶誤判為非電解質。",
            B: "錯誤原因：易溶不等於完全解離，醋酸與氨水皆為典型弱電解質。",
            C: "錯誤原因：蔗糖水溶液不含自由離子、不能導電，屬於典型的「非電解質」。",
            D: "正確原因：精準切割「溶解度」與「解離度」，正確歸類 BaSO₄ 與 CH₃COOH。"
          }
        }
      },
      {
        id: "g1-2-u1-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "溶解度與W%換算",
        questionType: "curated",
        stem: "在 20°C 下，某固體鹽類 X 在水中的溶解度為 25 g / 100 g 水。則該溫度下鹽類 X 的「飽和溶液重量百分率濃度（W%）」為多少？",
        options: [
          { label: "A", text: "20%" },
          { label: "B", text: "25%" },
          { label: "C", text: "33.3%" },
          { label: "D", text: "80%" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：溶解度 25 g / 100 g 水代表 100 g 水中最多溶解 25 g 溶質 X，此時飽和溶液總質量 ＝ 100 ＋ 25 ＝ 125 g。",
            "步驟 2：重量百分率濃度 W% ＝ (溶質重 ÷ 溶液總重) × 100% ＝ (25 ÷ 125) × 100% ＝ 20%。"
          ],
          conceptBasis: "溶解度（分母為 100 g 水）與飽和溶液重量百分率（分母為 100 ＋ S）之換算。",
          optionAnalysis: {
            A: "正確原因：25 ÷ (100 ＋ 25) × 100% ＝ 20%，正確將溶質計入溶液總重分母。",
            B: "錯誤原因：直接把溶解度數值 25 當成 25%，忘記重量百分率的分母是「溶液總重（125 g）」而非「溶劑重（100 g）」。",
            C: "錯誤原因：誤將 25 ÷ (100 － 25) ＝ 33.3% 算錯加減號。",
            D: "錯誤原因：80%（100 ÷ 125）計算的是「溶劑（水）」在飽和溶液中的重量百分率，而非溶質。"
          }
        }
      },
      {
        id: "g1-2-u1-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "酸鹼指示劑判讀",
        questionType: "curated",
        stem: "已知酚酞的變色範圍約為 pH 8.2～10.0（低於 8.2 無色，高於 10.0 呈粉紅色）；溴瑞香草酚藍（BTB）的變色範圍約為 pH 6.0～7.6（低於 6.0 黃色，約 7.0 綠色，高於 7.6 藍色）。今取某未知無色水溶液，滴入酚酞維持「無色」，另取一份滴入 BTB 則呈「藍色」，此水溶液最可能為下列何者？",
        options: [
          { label: "A", text: "0.1 M 鹽酸（pH ＝ 1.0）" },
          { label: "B", text: "0.1 M 氫氧化鈉水溶液（pH ＝ 13.0）" },
          { label: "C", text: "弱鹼性的碳酸氫鈉水溶液（pH ≈ 8.0）" },
          { label: "D", text: "室溫純水（pH ＝ 7.0）" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：滴入酚酞維持無色 → 溶液 pH ＜ 8.2。",
            "步驟 2：滴入 BTB 呈藍色 → 溶液 pH ＞ 7.6。",
            "步驟 3：取兩條件交集：7.6 ＜ pH ＜ 8.2，屬於微弱鹼性溶液，與碳酸氫鈉（小蘇打，pH ≈ 8.0）最吻合。"
          ],
          conceptBasis: "聯立兩種酸鹼指示劑的變色 pH 區間精準鎖定待測液酸鹼範圍。",
          optionAnalysis: {
            A: "錯誤原因：0.1 M 鹽酸 pH ＝ 1.0，滴入 BTB 應呈黃色而非藍色。",
            B: "錯誤原因：0.1 M NaOH pH ＝ 13.0，滴入酚酞應呈鮮明粉紅色而非無色。",
            C: "正確原因：pH ≈ 8.0 恰好落在 7.6～8.2 區間內，使 BTB 顯藍色且酚酞仍維持無色。",
            D: "錯誤原因：室溫純水 pH ＝ 7.0，滴入 BTB 應呈中性綠色而非藍色。"
          }
        }
      },
      {
        id: "g1-2-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "沉澱分離實驗設計",
        questionType: "curated",
        stem: "某廢液樣本中同時含有 Ag⁺、Ba²⁺、Cu²⁺ 三種金屬陽離子（皆為硝酸鹽形式）。若欲依序加入過量試劑並過濾，使三種陽離子「一次僅沉澱出一種」而完全分離，最合理的試劑添加順序應為何？",
        options: [
          { label: "A", text: "先加 NaCl(aq) → 過濾後加 Na₂SO₄(aq) → 過濾後加 NaOH(aq)" },
          { label: "B", text: "先加 NaOH(aq) → 過濾後加 Na₂SO₄(aq) → 過濾後加 NaCl(aq)" },
          { label: "C", text: "先加 Na₂SO₄(aq) → 過濾後加 NaOH(aq) → 過濾後加 NaCl(aq)" },
          { label: "D", text: "先加 Na₂CO₃(aq) → 過濾後加 NaCl(aq) → 過濾後加 Na₂SO₄(aq)" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：檢視各試劑對 Ag⁺、Ba²⁺、Cu²⁺ 的選擇性：Cl⁻ 僅與 Ag⁺ 沉澱（AgCl 白沉澱）；SO₄²⁻ 與 Ba²⁺ 沉澱（BaSO₄ 白沉澱，而 Ag₂SO₄ 微溶故應先除 Ag⁺）；OH⁻ 則會使 Ag⁺（轉 Ag₂O 棕沉澱）與 Cu²⁺（Cu(OH)₂ 藍沉澱）同時沉澱。",
            "步驟 2：因此最嚴謹順序為：第 1 步加 NaCl 單獨沉澱 AgCl 濾除；第 2 步加 Na₂SO₄ 單獨沉澱 BaSO₄ 濾除；第 3 步加 NaOH 單獨沉澱 Cu(OH)₂。"
          ],
          conceptBasis: "沉澱選擇性規則與多陽離子逐步分離試劑順序設計。",
          optionAnalysis: {
            A: "正確原因：依序精準單獨沉澱 AgCl(白)、BaSO₄(白) 與 Cu(OH)₂(藍)，毫無共沉澱干擾。",
            B: "錯誤原因：先加 NaOH 會使 Ag⁺ 與 Cu²⁺ 同時沉澱混合在一起，無法達成逐一分離。",
            C: "錯誤原因：Ag₂SO₄ 在水中微溶，若未先除 Ag⁺ 而先加過量 Na₂SO₄ 可能產生 Ag₂SO₄ 共沉澱；且第 2 步加 NaOH 亦無法單獨分開剩餘的 Ag⁺ 與 Cu²⁺。",
            D: "錯誤原因：CO₃²⁻ 與 Ag⁺、Ba²⁺、Cu²⁺ 三者皆會生成碳酸鹽沉澱，一步就全數混在一起。"
          }
        }
      },
      {
        id: "g1-2-u1-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "滴定誤差探究實作",
        questionType: "curated",
        stem: "某生以已知濃度的 0.100 M NaOH 標準液（裝於鹼式滴定管）滴定 25.0 mL 未知濃度的 HCl 水溶液（裝於錐形瓶），以酚酞作指示劑。下列哪一項不當操作會導致最終計算出的「HCl 濃度偏低」？",
        options: [
          { label: "A", text: "裝填 NaOH 標準液前，滴定管僅以蒸餾水洗淨而未以 NaOH 標準液潤洗" },
          { label: "B", text: "開始滴定前滴定管下端尖嘴處殘留氣泡，滴定結束時該氣泡消失" },
          { label: "C", text: "達滴定終點時未及時停止，多滴入數滴 NaOH 使溶液呈深紅色" },
          { label: "D", text: "滴定前以蒸餾水洗淨量取 HCl 用的移液管，但未以待測 HCl 溶液潤洗就直接吸取 25.0 mL 注入錐形瓶" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：計算公式為 C(HCl) ＝ [C(NaOH) × V(NaOH)] ÷ 25.0 mL。",
            "步驟 2：逐一分析誤差方向：(A) 滴定管未潤洗使 NaOH 被稀釋 → 消耗 V(NaOH) 偏大 → 算出 C(HCl) 偏高；(B) 尖嘴氣泡排出計入體積 → 讀得 V(NaOH) 偏大 → C(HCl) 偏高；(C) 滴過頭 → V(NaOH) 偏大 → C(HCl) 偏高。",
            "步驟 3：(D) 移液管未以待測 HCl 潤洗，殘留水珠稀釋了量取的 HCl，使注入錐形瓶的 H⁺ 莫耳數偏少 → 耗用 V(NaOH) 偏小 → 算出 C(HCl) 偏低！（註：錐形瓶有水不影響，但「移液管」有水會直接稀釋待測酸！）"
          ],
          conceptBasis: "酸鹼中和滴定實驗操作誤差定量方向分析（潤洗、氣泡與終點過量）。",
          optionAnalysis: {
            A: "錯誤原因：滴定管內殘水稀釋 NaOH 標準液，中和等量酸需耗費更多體積讀數，導致測得 HCl 濃度「偏高」。",
            B: "錯誤原因：氣泡體積被誤算成消耗的 NaOH 體積，使 V(NaOH) 偏大，導致測得 HCl 濃度「偏高」。",
            C: "錯誤原因：滴定過量使 V(NaOH) 偏大，算出 HCl 濃度「偏高」。",
            D: "正確原因：移液管未以待測 HCl 潤洗導致實際取入的 HCl 莫耳數減少，耗鹼體積偏小，算出濃度「偏低」。"
          }
        }
      },
      {
        id: "g1-2-u1-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "強酸與弱酸綜合比較",
        questionType: "curated",
        stem: "在 25°C 下，各取 100 mL、濃度皆為 0.10 M 的鹽酸（HCl，強酸）與醋酸（CH₃COOH，弱酸）進行對照實驗。下列比較敘述何者正確？",
        options: [
          { label: "A", text: "兩溶液完全中和 0.10 M NaOH 水溶液時，所需消耗的 NaOH 體積完全相等（皆為 100 mL）" },
          { label: "B", text: "兩溶液的初始 pH 值完全相等（皆為 1.0），但導電度不同" },
          { label: "C", text: "分別投入等量過量鎂帶時，鹽酸最終產生的氫氣總莫耳數為醋酸的數十倍" },
          { label: "D", text: "醋酸為弱酸，故加入足量 NaOH 後只會中和其初始已解離的那一小部分 H⁺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：HCl 與 CH₃COOH 皆為單質子酸，100 mL × 0.10 M ＝ 10 mmol 的總可中和酸莫耳數完全相等。",
            "步驟 2：強酸完全解離，故初始 [H⁺]：HCl(0.10 M，pH＝1) ≫ CH₃COOH(約 1.3×10⁻³ M，pH ≈ 2.9)，因此初始導電度與與鎂帶反應「初速率」皆為 HCl ＞ CH₃COOH。",
            "步驟 3：但當加入鹼或過量鎂帶消耗 H⁺ 時，醋酸解離平衡不斷向右移動直至 10 mmol 全部反應完畢，故「中和總耗鹼量」與「最終產氫總量」兩者完全相等！"
          ],
          conceptBasis: "等濃度等體積強酸與弱酸之初始解離差異（pH、導電度、初速率）與總當量相同（中和耗鹼量、最終產氫量）。",
          optionAnalysis: {
            A: "正確原因：兩者同為單質子酸且總莫耳數均為 10 mmol，完全中和同濃度 NaOH 皆需 100 mL。",
            B: "錯誤原因：醋酸僅部分解離，初始 pH 約 2.9，遠高於鹽酸的 pH ＝ 1.0。",
            C: "錯誤原因：鹽酸僅是初始反應「速率」較快，反應到底時因兩者可提供總 H⁺ 同為 10 mmol，最終產氫總量完全相等。",
            D: "錯誤原因：依勒沙特列原理，OH⁻ 消耗 H⁺ 會拉動醋酸解離平衡持續右移，直到全部 10 mmol 醋酸被完全中和為止。"
          }
        }
      },
      {
        id: "g1-2-u1-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "溫度對Kw與中性定義",
        questionType: "curated",
        stem: "已知水的自身解離 H₂O(l) ⇌ H⁺(aq) ＋ OH⁻(aq) 為吸熱反應。當純水由 25°C 加熱至 100°C 時，測得水的離子積常數增至 Kw ＝ 1.0 × 10⁻¹²。關於 100°C 水溶液的敘述，下列何者正確？",
        options: [
          { label: "A", text: "100°C 純水的 pH ＝ 6.0，代表純水受熱後轉變為酸性溶液" },
          { label: "B", text: "100°C 時，任何 pH ＝ 7.0 的水溶液皆呈現中性" },
          { label: "C", text: "100°C 時，純水中 [H⁺] ＝ 1.0 × 10⁻⁶ M，而 [OH⁻] 維持在 1.0 × 10⁻⁷ M" },
          { label: "D", text: "100°C 純水因 [H⁺] ＝ [OH⁻] ＝ 1.0 × 10⁻⁶ M（pH ＝ 6.0）仍為中性；此時若某水溶液 pH ＝ 7.0，則該溶液實際上呈現鹼性" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：純水中每個水分子解離必產生等量 H⁺ 與 OH⁻，故無論溫度高低，純水恆滿足 [H⁺] ＝ [OH⁻] ＝ √Kw，永遠呈中性。",
            "步驟 2：100°C 時 Kw ＝ 1.0 × 10⁻¹²，故純水 [H⁺] ＝ [OH⁻] ＝ 1.0 × 10⁻⁶ M，中性點為 pH ＝ 6.0（pH ＋ pOH ＝ 12）。",
            "步驟 3：若 100°C 下某溶液 pH ＝ 7.0，則 [H⁺] ＝ 10⁻⁷ M，[OH⁻] ＝ 10⁻¹² ÷ 10⁻⁷ ＝ 10⁻⁵ M ＞ [H⁺]，故呈鹼性！"
          ],
          conceptBasis: "溶液酸鹼性本質判定（比較 [H⁺] 與 [OH⁻]）及高溫 Kw 增大對中性 pH 的平移。",
          optionAnalysis: {
            A: "錯誤原因：中性定義是 [H⁺] ＝ [OH⁻] 而非死背 pH ＝ 7，100°C 純水雖 pH ＝ 6.0 但依然完全中性。",
            B: "錯誤原因：100°C 下 pH ＝ 7.0 時 [OH⁻] ＝ 10⁻⁵ M 是 [H⁺] 的 100 倍，呈明顯鹼性而非中性。",
            C: "錯誤原因：純水每解離 1 個 H⁺ 必同時生成 1 個 OH⁻，兩者濃度恆相等（皆為 10⁻⁶ M）。",
            D: "正確原因：精準點出 100°C 中性點為 pH ＝ 6.0，且 pH ＝ 7.0 時 [OH⁻] ＞ [H⁺] 屬鹼性。"
          }
        }
      },
      {
        id: "g1-2-u1-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "恆溫蒸發結晶計算",
        questionType: "curated",
        stem: "在 25°C 下，某無水鹽類 Y 的溶解度為 40 g / 100 g 水。現有一杯 25°C 的未飽和 Y 水溶液共 200 g，測得其中含溶質 Y 為 40 g。若欲在維持 25°C 恆溫下使此溶液恰達飽和（不額外加入溶質），需蒸發掉多少克純水？",
        options: [
          { label: "A", text: "40 g" },
          { label: "B", text: "50 g" },
          { label: "C", text: "60 g" },
          { label: "D", text: "100 g" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：計算原溶液內水的質量：m(水) ＝ 200 － 40 ＝ 160 g。",
            "步驟 2：25°C 下溶解度為 40 g / 100 g 水，意即 40 g 溶質 Y 恰好需要 100 g 水即可達飽和。",
            "步驟 3：原溶液含有 160 g 水，故需蒸發掉的純水質量 ＝ 160 － 100 ＝ 60 g。"
          ],
          conceptBasis: "未飽和溶液拆解溶質／溶劑質量與恆溫蒸發濃縮達飽和之計算。",
          optionAnalysis: {
            A: "錯誤原因：若僅蒸發 40 g 水，剩餘 120 g 水最多可溶 48 g 溶質，溶液仍未達飽和。",
            B: "錯誤原因：誤以 200 g 總重與飽和比例錯算蒸發水量。",
            C: "正確原因：原含水 160 g，40 g 溶質僅需 100 g 水即可飽和，故需蒸發 160 － 100 ＝ 60 g 水。",
            D: "錯誤原因：100 g 是達飽和時「應保留」的水質量，並非要「蒸發掉」的水質量。"
          }
        }
      },
      {
        id: "g1-2-u1-x9",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 鹽類水解與指示劑選擇",
        questionType: "curated",
        stem: "[超綱延伸] 實驗室欲以 0.10 M 氫氧化鈉（NaOH，強鹼）標準液滴定 25.0 mL 0.10 M 醋酸（CH₃COOH，弱酸）。關於達當量點時溶液的酸鹼性與最適宜的酸鹼指示劑選擇，下列何者正確？",
        options: [
          { label: "A", text: "當量點生成弱酸強鹼鹽 CH₃COONa，醋酸根水解產生 OH⁻ 使溶液呈弱鹼性（pH ≈ 8.7），應選用酚酞（變色範圍 8.2～10.0）" },
          { label: "B", text: "當量點酸鹼恰好完全反應，故溶液必定呈中性（pH ＝ 7.0），任何指示劑皆同樣精準" },
          { label: "C", text: "當量點因醋酸殘留呈弱酸性（pH ≈ 4.5），應選用甲基橙（變色範圍 3.1～4.4）" },
          { label: "D", text: "當量點生成物 Na⁺ 會與水強烈水解放出 H⁺，使溶液呈現強酸性" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：強鹼（NaOH）與弱酸（CH₃COOH）達當量點時完全轉化為醋酸鈉（CH₃COONa）水溶液。",
            "步驟 2：弱酸陰離子 CH₃COO⁻ 會發生水解：CH₃COO⁻ ＋ H₂O ⇌ CH₃COOH ＋ OH⁻，使當量點溶液呈現弱鹼性（pH 約 8.7）。",
            "步驟 3：指示劑變色範圍應盡量涵蓋當量點 pH 突躍區，酚酞（8.2～10.0）正好落在此區間，誤差最小；甲基橙（3.1～4.4）則會遠遠提早變色造成嚴重低估。"
          ],
          conceptBasis: "弱酸強鹼鹽陰離子水解機制與強鹼滴定弱酸的指示劑選擇原則。",
          optionAnalysis: {
            A: "正確原因：準確寫出 CH₃COO⁻ 水解呈弱鹼性並選用變色區間吻合的酚酞。",
            B: "錯誤原因：「達當量點」不代表「溶液必呈中性（pH ＝ 7）」，僅強酸滴定強鹼當量點才在 pH ＝ 7。",
            C: "錯誤原因：達當量點時醋酸與 NaOH 莫耳數相等，生成 CH₃COONa 呈弱鹼性而非酸性；用甲基橙會過早變色。",
            D: "錯誤原因：Na⁺ 屬強鹼陽離子，在水中不發生明顯水解，水解來源是弱酸根 CH₃COO⁻。"
          }
        }
      },
      {
        id: "g1-2-u1-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 鹽類水溶液酸鹼排序",
        questionType: "curated",
        stem: "[超綱延伸] 在 25°C 下配製濃度皆為 0.10 M 的四種鹽類水溶液：(甲) 氯化銨（NH₄Cl）、(乙) 氯化鈉（NaCl）、(丙) 硫酸氫鈉（NaHSO₄）、(丁) 碳酸鈉（Na₂CO₃）。將此四瓶溶液的 pH 值由小到大正確排列為：",
        options: [
          { label: "A", text: "乙 ＜ 甲 ＜ 丙 ＜ 丁" },
          { label: "B", text: "丁 ＜ 乙 ＜ 甲 ＜ 丙" },
          { label: "C", text: "甲 ＜ 丙 ＜ 乙 ＜ 丁" },
          { label: "D", text: "丙 ＜ 甲 ＜ 乙 ＜ 丁" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：(丙) NaHSO₄ 釋出 HSO₄⁻（硫酸第二級解離相當強，Ka₂ ≈ 1.2 × 10⁻²），0.10 M 溶液呈強酸性（pH 約 1.5）。",
            "步驟 2：(甲) NH₄Cl 為強酸弱鹼鹽，NH₄⁺ 微弱水解產生 H⁺，呈弱酸性（pH 約 5.1）。",
            "步驟 3：(乙) NaCl 為強酸強鹼鹽，不水解，呈中性（pH ＝ 7.0）。",
            "步驟 4：(丁) Na₂CO₃ 為弱酸強鹼鹽，CO₃²⁻ 水解產生大量 OH⁻，呈明顯鹼性（pH 約 11.6）。故 pH 由小到大為 丙 ＜ 甲 ＜ 乙 ＜ 丁。"
          ],
          conceptBasis: "酸式鹽解離與強／弱酸鹼鹽類水解對水溶液 pH 大小之綜合排序。",
          optionAnalysis: {
            A: "錯誤原因：誤將中性鹽 NaCl（pH ＝ 7）排在最酸位置，忽略 NaHSO₄ 與 NH₄Cl 皆呈酸性。",
            B: "錯誤原因：將 pH 順序整個寫反，Na₂CO₃ 呈鹼性 pH 應最大而非最小。",
            C: "錯誤原因：顛倒了 NH₄Cl（弱酸，pH ≈ 5.1）與 NaHSO₄（強酸性酸式鹽，pH ≈ 1.5）的酸性強弱。",
            D: "正確原因：由強酸性酸式鹽（丙）→ 弱酸性水解鹽（甲）→ 中性鹽（乙）→ 強水解鹼性鹽（丁），排序完全正確。"
          }
        }
      }
    ],
    "g1-2-u2": [
      {
        id: "g1-2-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "氧化數特例基礎",
        questionType: "curated",
        stem: "氧化數判定有若干重要特例（過氧化物、金屬氫化物與氧氟化物）。下列四個化合物中「指定元素氧化數」的配對，何者「全部正確」？",
        options: [
          { label: "A", text: "NaH 中的 H ＝ +1；OF₂ 中的 O ＝ -2" },
          { label: "B", text: "H₂O₂ 中的 O ＝ -2；K₂Cr₂O₇ 中的 Cr ＝ +7" },
          { label: "C", text: "OF₂ 中的 O ＝ -1；Na₂O₂ 中的 O ＝ -2" },
          { label: "D", text: "NaH 中的 H ＝ -1；OF₂ 中的 O ＝ +2；H₂O₂ 中的 O ＝ -1" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：NaH（氫化鈉）中鹼金屬 Na 恆為 +1，故為滿足電中性，H ＝ -1。",
            "步驟 2：OF₂（二氟化氧）中 F 電負度最大且在化合物中恆為 -1，故 O ＋ 2(-1) ＝ 0 ⇒ O ＝ +2。",
            "步驟 3：H₂O₂（過氧化氫）為過氧化物，H ＝ +1，故 2(+1) ＋ 2O ＝ 0 ⇒ O ＝ -1。"
          ],
          conceptBasis: "金屬氫化物（H＝-1）、氧氟化物（O＝+2）與過氧化物（O＝-1）之氧化數特例規則。",
          optionAnalysis: {
            A: "錯誤原因：直接套用一般口訣 H＝+1、O＝-2，忽略 NaH 中 Na 為 +1 且 OF₂ 中 F 恆為 -1。",
            B: "錯誤原因：H₂O₂ 中氧為 -1（非 -2），且 K₂Cr₂O₇ 中 Cr ＝ (0 － 2 ＋ 14) ÷ 2 ＝ +6（非 +7）。",
            C: "錯誤原因：OF₂ 中氧應為 +2，Na₂O₂ 為過氧化物氧應為 -1，兩者皆錯。",
            D: "正確原因：三大特例 NaH(H＝-1)、OF₂(O＝+2)、H₂O₂(O＝-1) 全數精準無誤。"
          }
        }
      },
      {
        id: "g1-2-u2-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活氧化還原辨識",
        questionType: "curated",
        stem: "日常生活中處處可見化學變化。下列四個生活現象中，哪一個「不屬於」氧化還原反應？",
        options: [
          { label: "A", text: "鐘乳石洞中碳酸氫鈣分解沉積形成碳酸鈣鐘乳石（Ca(HCO₃)₂ → CaCO₃↓ ＋ H₂O ＋ CO₂↑）" },
          { label: "B", text: "切開的蘋果放置空氣中一段時間後，果肉表面逐漸發生褐變" },
          { label: "C", text: "潮濕空氣中的鐵門未上漆處逐漸生成紅褐色鐵鏽（主要為 Fe₂O₃·xH₂O）" },
          { label: "D", text: "使用雙氧水（H₂O₂）清理傷口時產生大量氧氣氣泡並具殺菌作用" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：檢驗 (A) 中各元素氧化數：Ca(+2)、H(+1)、C(+4)、O(-2) 在反應前後全無變化，屬非氧化還原反應。",
            "步驟 2：(B) 蘋果褐變為多酚類受空氣中 O₂ 氧化；(C) 鐵生鏽為 Fe(0 → +3) 被 O₂ 氧化；(D) 雙氧水分解為 O(-1 → 0 與 -2) 之自身氧化還原反應。"
          ],
          conceptBasis: "以元素氧化數是否變動辨識日常生活中的氧化還原與非氧化還原變化。",
          optionAnalysis: {
            A: "正確原因：碳酸氫鈣分解成碳酸鈣、水與二氧化碳，所有元素氧化數皆不變，非氧化還原反應。",
            B: "錯誤原因：果肉中酚類物質在多酚氧化酶催化下被氧氣氧化成褐色醌類聚合物，屬氧化還原。",
            C: "錯誤原因：金屬鐵（0 價）被氧氣氧化成三價鐵氧化物（+3 價），為典型氧化還原反應。",
            D: "錯誤原因：2H₂O₂ → 2H₂O ＋ O₂ 中氧元素發生歧化反應，屬於氧化還原反應。"
          }
        }
      },
      {
        id: "g1-2-u2-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活檢測變色基礎",
        questionType: "curated",
        stem: "傳統酒駕呼氣檢測管利用酸性重鉻酸鉀（K₂Cr₂O₇，橘紅色）與呼氣中的乙醇（CH₃CH₂OH）反應，將乙醇氧化為乙酸（CH₃COOH），同時試劑轉變為綠色的 Cr³⁺。關於此酒測反應，下列敘述何者正確？",
        options: [
          { label: "A", text: "重鉻酸鉀（Cr₂O₇²⁻）中鉻的氧化數由 +6 升至 +3，扮演還原劑" },
          { label: "B", text: "重鉻酸鉀（Cr₂O₇²⁻）為氧化劑，鉻由 +6 降至 +3（被還原）；乙醇為還原劑（被氧化）" },
          { label: "C", text: "此變色現象與重鉻酸鉀加鹼變黃色（CrO₄²⁻）相同，皆不涉及電子轉移" },
          { label: "D", text: "乙醇在此反應中獲得電子被還原為乙酸" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：Cr₂O₇²⁻（橘紅，Cr ＝ +6）→ Cr³⁺（綠，Cr ＝ +3）：鉻氧化數下降（得電子被還原），故 K₂Cr₂O₇ 扮演「氧化劑」。",
            "步驟 2：乙醇（CH₃CH₂OH）被氧化成乙酸（CH₃COOH），失去電子，扮演「還原劑」。",
            "步驟 3：橘紅變綠涉及 Cr(+6 → +3) 電子轉移，不同於 Cr₂O₇²⁻ ⇌ CrO₄²⁻（Cr 皆 +6）的非氧化還原酸鹼平衡。"
          ],
          conceptBasis: "重鉻酸鉀氧化乙醇的變價辨識與氧化劑／還原劑角色判定。",
          optionAnalysis: {
            A: "錯誤原因：氧化數由 +6 變成 +3 是「下降」而非上升，Cr₂O₇²⁻ 是獲得電子當「氧化劑」。",
            B: "正確原因：Cr₂O₇²⁻ 降價被還原（氧化劑），乙醇被氧化成乙酸（還原劑），角色完全準確。",
            C: "錯誤原因：Cr₂O₇²⁻ 變 CrO₄²⁻（橘→黃）無變價；但酒測是 Cr(+6) 還原為 Cr³⁺（橘→綠），確為氧化還原反應。",
            D: "錯誤原因：乙醇被氧化為乙酸是「失去」電子，而非獲得電子被還原。"
          }
        }
      },
      {
        id: "g1-2-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "居家安全化學素養",
        questionType: "curated",
        stem: "居家清潔時嚴禁將含次氯酸鈉（NaClO）的漂白水與含鹽酸（HCl）的浴廁清潔劑混用，否則會瞬間發生反應釋出黃綠色劇毒氯氣：NaClO ＋ 2HCl → NaCl ＋ Cl₂↑ ＋ H₂O。關於此反應的氧化還原分析，下列何者正確？",
        options: [
          { label: "A", text: "此反應屬於酸鹼中和反應，不涉及任何氧化數變化" },
          { label: "B", text: "HCl 中所有氯離子（Cl⁻）皆全數被氧化生成 Cl₂" },
          { label: "C", text: "NaClO 扮演還原劑，其中氯的氧化數由 +1 升至 0" },
          { label: "D", text: "NaClO 中的 Cl(+1 → 0) 作為氧化劑被還原，部分 HCl 中的 Cl(-1 → 0) 作為還原劑被氧化，屬歸中氧化還原反應" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：標記氯的氧化數：NaClO 中 Cl ＝ +1；HCl 中 Cl ＝ -1；產物 Cl₂ 中 Cl ＝ 0，NaCl 中 Cl ＝ -1。",
            "步驟 2：寫出淨離子式：ClO⁻ ＋ Cl⁻ ＋ 2H⁺ → Cl₂↑ ＋ H₂O。",
            "步驟 3：1 mol ClO⁻ 中 Cl(+1 → 0) 降 1 價作氧化劑；2 mol HCl 中僅有 1 mol Cl⁻(-1 → 0) 升 1 價作還原劑，另 1 mol Cl⁻ 維持 -1 形成 NaCl（提供酸性環境）。"
          ],
          conceptBasis: "漂白水與鹽酸混用產生毒氣 Cl₂ 之歸中反應氧化數分析與居家安全素養。",
          optionAnalysis: {
            A: "錯誤原因：氯元素由 +1 與 -1 變為 0，屬於劇烈的氧化還原反應，非單純酸鹼中和。",
            B: "錯誤原因：反應式消耗 2 mol HCl，但其中 1 mol Cl⁻ 維持 -1 價留在 NaCl 中，僅有一半被氧化成 Cl₂。",
            C: "錯誤原因：由 +1 變成 0 是氧化數「下降」，故 NaClO 是得電子被還原的「氧化劑」。",
            D: "正確原因：準確指出 Cl(+1) 與 Cl(-1) 雙向趨向中間價態 Cl₂(0) 的歸中反應與各試劑角色。"
          }
        }
      },
      {
        id: "g1-2-u2-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "金屬活性與氧化還原力",
        questionType: "curated",
        stem: "將四種金屬 X、Y、Z、W 分別浸入對應硝酸鹽水溶液中進行自發置換實驗，觀察結果如下：(1) X 片放入 Y(NO₃)₂ 溶液中表面析出金屬 Y；(2) Z 片放入 WNO₃ 溶液中表面析出金屬 W；(3) Y 片放入 Z(NO₃)₂ 溶液中表面析出金屬 Z。則四種金屬單質的「還原力」與其陽離子的「氧化力」排序分別為何？",
        options: [
          { label: "A", text: "單質還原力：X ＞ Y ＞ Z ＞ W；陽離子氧化力：W⁺ ＞ Z²⁺ ＞ Y²⁺ ＞ X²⁺" },
          { label: "B", text: "單質還原力：W ＞ Z ＞ Y ＞ X；陽離子氧化力：X²⁺ ＞ Y²⁺ ＞ Z²⁺ ＞ W⁺" },
          { label: "C", text: "單質還原力：X ＞ Y ＞ Z ＞ W；陽離子氧化力：X²⁺ ＞ Y²⁺ ＞ Z²⁺ ＞ W⁺" },
          { label: "D", text: "單質還原力：Y ＞ X ＞ W ＞ Z；陽離子氧化力：Z²⁺ ＞ W⁺ ＞ X²⁺ ＞ Y²⁺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：自發置換反應規則為「活性大（強還原劑）的金屬取代活性小的金屬陽離子」。",
            "步驟 2：由 (1) 得還原力 X ＞ Y；由 (3) 得還原力 Y ＞ Z；由 (2) 得還原力 Z ＞ W。",
            "步驟 3：串聯得金屬單質還原力：X ＞ Y ＞ Z ＞ W。",
            "步驟 4：金屬越易失電子（還原力越強），其對應陽離子越難再得電子（氧化力越弱），故陽離子氧化力完全相反：W⁺ ＞ Z²⁺ ＞ Y²⁺ ＞ X²⁺。"
          ],
          conceptBasis: "自發金屬置換實驗推導還原力順序與「金屬還原力 vs. 陽離子氧化力」互逆關係。",
          optionAnalysis: {
            A: "正確原因：金屬還原力 X ＞ Y ＞ Z ＞ W 與陽離子氧化力 W⁺ ＞ Z²⁺ ＞ Y²⁺ ＞ X²⁺ 均完全正確。",
            B: "錯誤原因：將金屬還原力與陽離子氧化力兩條排序全數寫反。",
            C: "錯誤原因：誤以為金屬越活潑其陽離子氧化力也越強；實際上活潑金屬陽離子（如 Na⁺、K⁺）極為穩定、氧化力最弱。",
            D: "錯誤原因：實驗 (1) X 置換出 Y 證實 X 活性大於 Y，而非 Y 大於 X。"
          }
        }
      },
      {
        id: "g1-2-u2-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "雙氧水雙重角色",
        questionType: "curated",
        stem: "雙氧水（H₂O₂）中氧的氧化數為中間價態 -1，因此在不同反應中可扮演不同角色。觀察以下三個反應：(甲) 2H₂O₂ ＋ 2I⁻ ＋ 2H⁺ → I₂ ＋ 2H₂O；(乙) 2MnO₄⁻ ＋ 5H₂O₂ ＋ 6H⁺ → 2Mn²⁺ ＋ 5O₂↑ ＋ 8H₂O；(丙) 2H₂O₂ → 2H₂O ＋ O₂↑（MnO₂ 催化）。則 H₂O₂ 在甲、乙、丙三反應中依序扮演的角色為何？",
        options: [
          { label: "A", text: "還原劑、氧化劑、催化劑" },
          { label: "B", text: "氧化劑、氧化劑、還原劑" },
          { label: "C", text: "還原劑、還原劑、兼具氧化劑與還原劑" },
          { label: "D", text: "氧化劑、還原劑、兼具氧化劑與還原劑" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：(甲) 中 I⁻(-1 → 0) 被氧化成 I₂，而 H₂O₂ 中的 O(-1 → -2) 降至 H₂O，故 H₂O₂ 當「氧化劑」。",
            "步驟 2：(乙) 中 MnO₄⁻(+7 → +2) 被還原，而 H₂O₂ 中的 O(-1 → 0) 升至 O₂，故 H₂O₂ 當「還原劑」。",
            "步驟 3：(丙) 中 H₂O₂ 的 O(-1) 同時降至 H₂O(-2) 與升至 O₂(0)，屬自身氧化還原，故「兼具氧化劑與還原劑」。"
          ],
          conceptBasis: "中間價態物質（H₂O₂，O＝-1）遇強氧化劑作還原劑、遇還原劑作氧化劑及自身歧化之判別。",
          optionAnalysis: {
            A: "錯誤原因：甲、乙兩項角色剛好對調，且丙中 MnO₂ 才是催化劑，H₂O₂ 是發生歧化的反應物。",
            B: "錯誤原因：乙反應中 H₂O₂ 釋出 O₂（O 由 -1 升至 0），扮演的是還原劑而非氧化劑。",
            C: "錯誤原因：甲反應中 H₂O₂ 將 I⁻ 氧化成 I₂，自身降至 -2，扮演的是氧化劑。",
            D: "正確原因：依序對應甲(氧化劑)、乙(還原劑)、丙(兼具氧化劑與還原劑)，完全吻合變價方向。"
          }
        }
      },
      {
        id: "g1-2-u2-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "鉛蓄電池充電原理",
        questionType: "curated",
        stem: "鉛蓄電池總反應為 Pb(s) ＋ PbO₂(s) ＋ 2H₂SO₄(aq) ⇌ 2PbSO₄(s) ＋ 2H₂O(l)（向右放電、向左充電）。當汽車發電機對鉛蓄電池進行「充電」時，下列敘述何者正確？",
        options: [
          { label: "A", text: "充電時應將外部直流電源的正極接鉛蓄電池的負極（Pb 極）" },
          { label: "B", text: "充電過程中不斷消耗硫酸並產生水，使電解液密度逐漸下降" },
          { label: "C", text: "充電時兩極板上的 PbSO₄ 分別轉回 Pb 與 PbO₂，電解液中 H₂SO₄ 濃度回升、密度增大且 pH 值下降" },
          { label: "D", text: "充電過程中，鉛蓄電池兩片極板的質量皆會持續增加" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：二次電池充電時必須「正接正、負接負」：外電源正極接 PbO₂ 正極（使 PbSO₄ 氧化回 PbO₂），外電源負極接 Pb 負極（使 PbSO₄ 還原回 Pb）。",
            "步驟 2：充電反應向左進行：2PbSO₄ ＋ 2H₂O → Pb ＋ PbO₂ ＋ 2H₂SO₄。",
            "步驟 3：因此充電時重新生成 H₂SO₄ 並消耗水，硫酸濃度上升、溶液密度（比重）增大、[H⁺] 增加使 pH 下降；同時兩極板上較重的 PbSO₄ 轉回較輕的 Pb 與 PbO₂，故兩極質量皆「減輕」。"
          ],
          conceptBasis: "鉛蓄電池充電接線原則、電解液濃度／密度／pH 變化與極板質量回減特徵。",
          optionAnalysis: {
            A: "錯誤原因：充電必須「正接正、負接負」，反接會破壞電池極板與造成短路危險。",
            B: "錯誤原因：消耗硫酸與密度下降是「放電」過程的特徵，充電正好相反。",
            C: "正確原因：充電反應向左再生 H₂SO₄，故濃度與密度升高、酸性增強（pH 下降）。",
            D: "錯誤原因：兩極質量皆增加是「放電」特徵；充電時 PbSO₄(303) 轉回 Pb(207) 與 PbO₂(239)，兩極質量皆減輕。"
          }
        }
      },
      {
        id: "g1-2-u2-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "鹵素氧化力置換實驗",
        questionType: "curated",
        stem: "已知第 17 族鹵素單質的氧化力順序為 Cl₂ ＞ Br₂ ＞ I₂，且鹵素單質溶於正己烷（上層有機層）分別呈現：Cl₂（幾乎無色至淡黃）、Br₂（紅棕色）、I₂（紫紅色）。今將少量氯水滴入盛有過量碘化鉀（KI）水溶液與正己烷的試管中，充分振盪靜置後，下列觀察與解釋何者正確？",
        options: [
          { label: "A", text: "上層正己烷層呈紅棕色，因為 Cl₂ 將 K⁺ 氧化成金屬鉀" },
          { label: "B", text: "上層正己烷層呈紫紅色，因為發生 Cl₂ ＋ 2I⁻ → 2Cl⁻ ＋ I₂，產生的 I₂ 被萃入上層正己烷" },
          { label: "C", text: "下層水層呈紫紅色，上層正己烷維持無色，因為 I₂ 為離子化合物不溶於有機溶劑" },
          { label: "D", text: "完全無化學反應發生，因為 I⁻ 的還原力比 Cl⁻ 弱" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：單質氧化力 Cl₂ ＞ I₂，對應陰離子還原力 I⁻ ＞ Cl⁻，故 Cl₂ 可自發氧化 I⁻ 生成 I₂：Cl₂ ＋ 2I⁻ → 2Cl⁻ ＋ I₂。",
            "步驟 2：正己烷密度（0.66 g/cm³）小於水，浮於上層；生成的非極性分子 I₂ 優先被萃入上層正己烷並呈現典型紫紅色。"
          ],
          conceptBasis: "鹵素氧化力遞變（Cl₂ ＞ Br₂ ＞ I₂）、置換反應與萃取顏色判讀。",
          optionAnalysis: {
            A: "錯誤原因：K⁺ 已達穩定八隅體無法被氧化，且溶液中不含 Br⁻，不會產生紅棕色 Br₂。",
            B: "正確原因：Cl₂ 置換出 I₂ 後被密度較小的上層正己烷萃取而呈紫紅色。",
            C: "錯誤原因：I₂ 為非極性共價分子，極易溶於非極性的上層正己烷而顯紫紅色。",
            D: "錯誤原因：陰離子還原力與單質氧化力相反，I⁻ 的還原力遠「強於」Cl⁻，故反應可迅速自發進行。"
          }
        }
      },
      {
        id: "g1-2-u2-x9",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 平均與結構氧化數",
        questionType: "curated",
        stem: "[超綱延伸] 過氧單硫酸（H₂SO₅，卡羅酸）的分子結構中含有一個過氧鍵（–O–O–，該鍵上 2 個氧的氧化數為 -1，其餘 3 個氧為 -2）。關於 H₂SO₅ 中硫元素的真實氧化數，以及四氧化三鐵（Fe₃O₄）中鐵元素的平均氧化數，下列配對何者正確？",
        options: [
          { label: "A", text: "H₂SO₅ 中 S ＝ +6；Fe₃O₄ 中 Fe 平均氧化數 ＝ +8/3" },
          { label: "B", text: "H₂SO₅ 中 S ＝ +8；Fe₃O₄ 中 Fe 平均氧化數 ＝ +8/3" },
          { label: "C", text: "H₂SO₅ 中 S ＝ +6；Fe₃O₄ 中 Fe 平均氧化數 ＝ +3" },
          { label: "D", text: "H₂SO₅ 中 S ＝ +4；Fe₃O₄ 中 Fe 平均氧化數 ＝ +2" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：硫屬第 16 族，最外層僅有 6 個價電子，因此硫的最高可能氧化數上限就是 +6，絕不可能達到 +8！",
            "步驟 2：依結構計算 H₂SO₅：2 個 H(+1) ＋ S ＋ 2 個過氧 O(-1) ＋ 3 個普通 O(-2) ＝ 0 ⇒ 2 ＋ S － 2 － 6 ＝ 0 ⇒ S ＝ +6。",
            "步驟 3：計算 Fe₃O₄：3Fe ＋ 4(-2) ＝ 0 ⇒ Fe 平均氧化數 ＝ +8/3（結構上視為 FeO·Fe₂O₃，即 1 個 Fe²⁺ 配 2 個 Fe³⁺）。"
          ],
          conceptBasis: "主族最高氧化數上限（＝價電子數）、過氧鍵結構氧化數與混合價態平均氧化數。",
          optionAnalysis: {
            A: "正確原因：考慮過氧鍵後精準算出 S ＝ +6，並算得 Fe₃O₄ 中鐵平均為 +8/3。",
            B: "錯誤原因：將 H₂SO₅ 所有 5 個氧全當 -2 算出 S ＝ +8，超過硫的 6 個價電子物理上限，忽略過氧鍵的存在。",
            C: "錯誤原因：Fe₃O₄ 含 1 個 Fe²⁺ 與 2 個 Fe³⁺，平均氧化數為 (2 ＋ 3 ＋ 3) ÷ 3 ＝ +8/3，而非純 +3（Fe₂O₃ 才為 +3）。",
            D: "錯誤原因：兩者氧化數計算皆不符合電中性與實際鍵結結構。"
          }
        }
      },
      {
        id: "g1-2-u2-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 鹼性離子反應平衡",
        questionType: "curated",
        stem: "[超綱延伸] 在鹼性水溶液中，次氯酸根（ClO⁻）可將氫氧化鉻（Cr(OH)₃）氧化為鉻酸根（CrO₄²⁻）：aCr(OH)₃ ＋ bClO⁻ ＋ cOH⁻ → dCrO₄²⁻ ＋ eCl⁻ ＋ fH₂O。當平衡為最簡正整數係數時，(a, b, c, f) 的數值依序為何？",
        options: [
          { label: "A", text: "(1, 3, 2, 4)" },
          { label: "B", text: "(2, 3, 2, 4)" },
          { label: "C", text: "(2, 3, 4, 4)" },
          { label: "D", text: "(2, 3, 4, 5)" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：求變價：Cr(OH)₃ → CrO₄²⁻（Cr：+3 → +6，升 3）；ClO⁻ → Cl⁻（Cl：+1 → -1，降 2）。",
            "步驟 2：取最小公倍數 6（電子守恆）：配得 a ＝ 2、d ＝ 2，與 b ＝ 3、e ＝ 3。",
            "步驟 3：由鹼性環境電荷守恆求 c：左側電荷 ＝ 3(-1) ＋ c(-1) ＝ -(3 ＋ c)；右側電荷 ＝ 2(-2) ＋ 3(-1) ＝ -7。令 -(3 ＋ c) ＝ -7，解得 c ＝ 4。",
            "步驟 4：由氫原子守恆求 f：左側 H 總數 ＝ 2×3 ＋ 4×1 ＝ 10，故 f ＝ 10 ÷ 2 ＝ 5。驗算氧原子：左 2×3 ＋ 3×1 ＋ 4×1 ＝ 13，右 2×4 ＋ 5×1 ＝ 13，完美吻合！"
          ],
          conceptBasis: "鹼性環境氧化還原離子反應式平衡（電子守恆 → OH⁻ 配平電荷 → H₂O 配平氫氧）。",
          optionAnalysis: {
            A: "錯誤原因：a＝1、b＝3 使總升 3 不等於總降 6，違反得失電子守恆。",
            B: "錯誤原因：c＝2 使左側總電荷為 -5，不等於右側總電荷 -7，違反電荷守恆。",
            C: "錯誤原因：f＝4 時右側僅有 8 個 H 與 12 個 O，少於左側的 10 個 H 與 13 個 O。",
            D: "正確原因：完整平衡式為 2Cr(OH)₃ ＋ 3ClO⁻ ＋ 4OH⁻ → 2CrO₄²⁻ ＋ 3Cl⁻ ＋ 5H₂O，電子、電荷與原子全守恆。"
          }
        }
      }
    ],
    "g1-2-u3": [
      {
        id: "g1-2-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "皂化實驗基礎",
        questionType: "curated",
        stem: "實驗室以植物油（三酸甘油酯）與濃氫氧化鈉（NaOH）水溶液進行皂化實驗時，通常會先加入適量乙醇共同加熱，反應完成後再倒入大量「飽和食鹽水」攪拌靜置。關於「加入乙醇」與「加入飽和食鹽水」的目的，下列配對何者正確？",
        options: [
          { label: "A", text: "乙醇作為反應物轉化成肥皂主體；飽和食鹽水作為催化劑加速反應" },
          { label: "B", text: "乙醇用來中和過量的氫氧化鈉；飽和食鹽水用來溶解肥皂使其沉入燒杯底部" },
          { label: "C", text: "乙醇作為共溶劑使油脂與 NaOH 水溶液均勻接觸加速反應；飽和食鹽水利用「鹽析」降低肥皂溶解度，使固體肥皂浮出上層分離" },
          { label: "D", text: "乙醇用來降低反應溫度防止油脂燃燒；飽和食鹽水用來把甘油轉化為硬脂酸" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：油脂難溶於水而 NaOH 溶於水，兩者不互溶反應極慢；加入兼具親油與親水基團的乙醇作為「助溶劑（共溶劑）」，可增加接觸面積、大幅加快皂化速率。",
            "步驟 2：反應生成的脂肪酸鈉（肥皂）與甘油皆可部分溶於水；加入大量飽和食鹽水（高濃度 Na⁺）會大幅降低肥皂的溶解度（鹽析作用），使白色固體肥皂析出並浮於液面上層，甘油則留在下層食鹽水中。"
          ],
          conceptBasis: "皂化反應中乙醇助溶原理與飽和食鹽水「鹽析（Salting out）」分離機制。",
          optionAnalysis: {
            A: "錯誤原因：乙醇不參與皂化生成肥皂主體（僅作溶劑，且加熱過程多半揮發），食鹽水用於產物分離而非催化。",
            B: "錯誤原因：乙醇呈中性不能中和強鹼 NaOH，且鹽析是讓肥皂「析出浮在上層」而非溶解沉底。",
            C: "正確原因：精準闡明乙醇助溶接觸與飽和食鹽水鹽析浮出分離兩大關鍵步驟。",
            D: "錯誤原因：乙醇易燃不會用來防火，食鹽水亦不會將甘油化學轉化為硬脂酸。"
          }
        }
      },
      {
        id: "g1-2-u3-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生物巨分子基礎",
        questionType: "curated",
        stem: "關於澱粉、纖維素與蛋白質三種天然生物巨分子的結構與性質，下列敘述何者正確？",
        options: [
          { label: "A", text: "澱粉與纖維素皆由葡萄糖加成聚合而成，且人體皆能分泌酵素將兩者完全消化吸收" },
          { label: "B", text: "澱粉遇碘液會呈現磚紅色沉澱，蛋白質遇酒精則溶解度大幅提升不發生變化" },
          { label: "C", text: "蛋白質由脂肪酸單體經酯鍵連接而成，加熱煮熟後立體結構仍完全維持不變" },
          { label: "D", text: "澱粉與纖維素皆由葡萄糖縮合聚合而成但鍵結立體構型不同；蛋白質由胺基酸以肽鍵縮合而成，遇高溫或重金屬易發生變性" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：澱粉與纖維素均為葡萄糖脫水「縮合」聚合物（(C₆H₁₀O₅)n），但澱粉為 α-鍵結、纖維素為 β-鍵結，人體僅具分解澱粉的酵素而無法消化纖維素。",
            "步驟 2：澱粉遇碘液呈深藍黑色；蛋白質由胺基酸脫水縮合形成肽鍵（–CONH–）構成，遇高溫、強酸鹼、酒精或重金屬鹽會破壞空間結構而發生不可逆「變性」（如煮蛋凝固、酒精殺菌）。"
          ],
          conceptBasis: "澱粉、纖維素（鍵結差異）與蛋白質（肽鍵與變性條件）之生物化學基礎。",
          optionAnalysis: {
            A: "錯誤原因：兩者皆屬「縮合聚合」（非加成），且人體缺乏纖維素酶無法消化纖維素。",
            B: "錯誤原因：澱粉遇碘液呈「藍黑色」（磚紅色沉澱為還原糖與本氏液反應），且 75% 酒精會使蛋白質變性凝固。",
            C: "錯誤原因：蛋白質的單體為「胺基酸」（以肽鍵連接），且加熱會使蛋白質立體結構破壞而變性。",
            D: "正確原因：準確區分澱粉／纖維素縮合與構型差異，並正確描述蛋白質肽鍵與變性特性。"
          }
        }
      },
      {
        id: "g1-2-u3-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "塑膠分類與生活素養",
        questionType: "curated",
        stem: "台灣塑膠容器底部皆印有 1～7 號回收標誌以利分類再生。關於常見塑膠編碼、化學組成與日常使用安全性的配對，下列何者正確？",
        options: [
          { label: "A", text: "3 號 PVC（聚氯乙烯）分子含氯原子，不當焚化易產生有毒戴奧辛；5 號 PP（聚丙烯）耐熱性較佳（約 100～140°C），常用於微波餐盒" },
          { label: "B", text: "1 號 PET（聚對苯二甲酸乙二酯）耐熱度超過 200°C，最適合反覆盛裝滾燙熱湯與微波加熱" },
          { label: "C", text: "2 號 HDPE 與 4 號 LDPE 皆由聚苯乙烯單體聚合而成，屬於熱固性塑膠" },
          { label: "D", text: "6 號 PS（保麗龍／聚苯乙烯）極耐有機溶劑與高溫油脂，可安心盛裝剛炸好的滾燙油炸物" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：1 號 PET（寶特瓶）耐熱僅約 60～85°C，遇熱易變形釋出塑化／劣化物質，不可裝滾水或微波。",
            "步驟 2：2 號 HDPE／4 號 LDPE 為聚乙烯（PE）熱塑性塑膠；3 號 PVC 含氯原子，不完全燃燒易生成戴奧辛與 HCl；5 號 PP 耐熱可達 100～140°C 且耐酸鹼，適合熱食與微波容器；6 號 PS 耐熱低且易被油脂／柑橘精油溶蝕。"
          ],
          conceptBasis: "常見塑膠回收標誌（1 PET、2/4 PE、3 PVC、5 PP、6 PS）結構組成與使用安全。",
          optionAnalysis: {
            A: "正確原因：PVC 含氯燃燒具戴奧辛風險，PP 耐熱性佳適合微波與熱食容器，完全符合生活化學安全。",
            B: "錯誤原因：1 號 PET 寶特瓶耐熱僅約 60～85°C，不適合高溫熱湯或微波加熱。",
            C: "錯誤原因：HDPE 與 LDPE 的單體為「乙烯（PE）」，且均屬可熔融重塑的「熱塑性塑膠」。",
            D: "錯誤原因：6 號 PS 耐熱僅約 70～90°C 且遇高溫油脂或檸檬酸等易軟化溶出苯乙烯單體，不宜裝滾燙油炸物。"
          }
        }
      },
      {
        id: "g1-2-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "異構物與沸點規律",
        questionType: "curated",
        stem: "戊烷（C₅H₁₂）共有三種結構異構物：正戊烷（直鏈，CH₃CH₂CH₂CH₂CH₃）、異戊烷（帶 1 個甲基支鏈）與新戊烷（帶 2 個甲基支鏈，C(CH₃)₄）。關於這三種同分異構物在 1 atm 下的沸點比較與成因，下列何者正確？",
        options: [
          { label: "A", text: "三者分子式與分子量完全相同，因此 1 atm 下的沸點也必定完全相同" },
          { label: "B", text: "新戊烷分子最對稱緊密，分子間氫鍵最強，因此沸點最高" },
          { label: "C", text: "異戊烷的分子量介於兩者之間，因此沸點為異戊烷最高" },
          { label: "D", text: "沸點：正戊烷(36°C) ＞ 異戊烷(28°C) ＞ 新戊烷(9.5°C)，因為支鏈越少、分子接觸面積越大，分子間凡得瓦力越強" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：三者均為非極性烷烴（僅含 C–C 與 C–H 鍵），分子間僅存在凡得瓦力（分散力），不含氫鍵。",
            "步驟 2：分子量完全相同（72）時，分子外型越細長（支鏈越少），相鄰分子間的接觸面積越大，凡得瓦力越強，沸點越高。",
            "步驟 3：正戊烷（直鏈，接觸面積最大）＞ 異戊烷（1 支鏈）＞ 新戊烷（近球形，接觸面積最小），沸點依序為 36°C ＞ 28°C ＞ 9.5°C。"
          ],
          conceptBasis: "烷烴同分異構物之「支鏈越多、接觸面積越小、凡得瓦力越弱、沸點越低」規律。",
          optionAnalysis: {
            A: "錯誤原因：同分異構物因空間構造不同，接觸面積與極性有別，物理性質（沸點、熔點）顯著不同。",
            B: "錯誤原因：烷烴不含 O–H、N–H 或 F–H 鍵，完全沒有分子間氫鍵；且新戊烷近球形接觸面積最小，沸點反而最低。",
            C: "錯誤原因：三者分子式皆為 C₅H₁₂，分子量完全相等（皆為 72）。",
            D: "正確原因：準確列出正戊烷 ＞ 異戊烷 ＞ 新戊烷之沸點順序，並正確歸因於分子接觸面積與凡得瓦力。"
          }
        }
      },
      {
        id: "g1-2-u3-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "有機物實驗鑑別",
        questionType: "curated",
        stem: "實驗桌上有三瓶標籤脫落的無色液體，已知分別為「乙醇」、「乙酸」與「乙酸乙酯」。某生只取一種日常試劑「飽和碳酸氫鈉（NaHCO₃）水溶液」分別加入三支裝有待測液的試管中振盪觀察，關於能否一次區分三者與現象預測，下列何者正確？",
        options: [
          { label: "A", text: "無法區分，因為三種有機物都與 NaHCO₃ 劇烈反應產生氣泡" },
          { label: "B", text: "無法區分，因為三種有機物皆難溶於水而形成明顯分層" },
          { label: "C", text: "可以一次區分：乙酸立即產生大量 CO₂ 氣泡；乙醇與水溶液完全互溶無氣泡；乙酸乙酯無氣泡且難溶於水浮於上層" },
          { label: "D", text: "僅能區分出乙醇，因為乙酸與乙酸乙酯都會浮於水溶液上層且不反應" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：乙酸（CH₃COOH）酸性大於碳酸，與 NaHCO₃ 立即反應釋出大量 CO₂ 氣泡（CH₃COOH ＋ HCO₃⁻ → CH₃COO⁻ ＋ H₂O ＋ CO₂↑），且互溶。",
            "步驟 2：乙醇（CH₃CH₂OH）呈中性不與 NaHCO₃ 反應，但因 –OH 與水形成氫鍵，與水溶液完全互溶成單一澄清相。",
            "步驟 3：乙酸乙酯（CH₃COOC₂H₅）不與 NaHCO₃ 反應，且難溶於水、密度（0.90 g/cm³）小於水，靜置後明顯浮於水溶液上層（伴隨果香）。"
          ],
          conceptBasis: "利用飽和碳酸氫鈉溶液結合「酸鹼產氣」與「水溶性／密度分層」一次鑑別羧酸、醇與酯。",
          optionAnalysis: {
            A: "錯誤原因：僅含羧基（–COOH）的乙酸具足夠酸性與 NaHCO₃ 產生 CO₂，乙醇與乙酸乙酯皆不產氣。",
            B: "錯誤原因：乙醇與乙酸皆能與水形成氫鍵而完全互溶，僅乙酸乙酯難溶分層。",
            C: "正確原因：三者現象分別為「產氣互溶（乙酸）」、「不產氣互溶（乙醇）」、「不產氣分層浮上（乙酸乙酯）」，一試劑即可完美鑑別。",
            D: "錯誤原因：乙酸易溶於水且與 NaHCO₃ 反應起泡，絕不會浮於水層上方。"
          }
        }
      },
      {
        id: "g1-2-u3-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "淨零能源與氫能素養",
        questionType: "curated",
        stem: "因應全球淨零碳排趨勢，國際上依製氫過程的碳排放量將氫氣區分為「灰氫」、「藍氫」與「綠氫」。下列關於這三種氫氣製備途徑與碳足跡的敘述，何者正確？",
        options: [
          { label: "A", text: "灰氫由天然氣（CH₄）蒸氣重組製得且直接排放 CO₂；藍氫在同製程中導入碳捕捉與封存（CCUS）大幅減碳；綠氫則以再生能源電力電解水製得，過程近乎零碳排" },
          { label: "B", text: "灰氫、藍氫與綠氫本身是三種分子結構與顏色截然不同的氫氣氣體" },
          { label: "C", text: "綠氫是直接從森林植物葉綠體中開採出的自然界一次能源" },
          { label: "D", text: "以燃煤火力發電廠產出的電力來電解水製造氫氣，因產物只有 H₂ 與 O₂，故國際定義上屬於「綠氫」" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：灰氫、藍氫、綠氫的化學本質全都是無色無味的 H₂ 分子，顏色標籤僅代表其「製程碳足跡」。",
            "步驟 2：灰氫（CH₄ ＋ 2H₂O → CO₂ ＋ 4H₂）直接排碳；藍氫結合 CCUS 捕捉封存 CO₂；綠氫以太陽能／風力等綠電電解水（2H₂O → 2H₂ ＋ O₂），全生命週期碳排最低。",
            "步驟 3：若以高碳排燃煤電力電解水，上游發電產生大量 CO₂，絕非綠氫（常稱黑／褐氫或灰電製氫）。"
          ],
          conceptBasis: "灰氫、藍氫與綠氫的製程化學式、二次能源屬性與全生命週期碳足跡評估。",
          optionAnalysis: {
            A: "正確原因：精準定義灰氫（重組直排）、藍氫（重組＋CCUS）與綠氫（再生電力電解水）。",
            B: "錯誤原因：三者化學式皆為無色氣體 H₂，名稱中的顏色只是能源產業對碳排等級的代號。",
            C: "錯誤原因：氫氣為二次能源，綠氫是利用再生能源發電再電解水製得，並非自植物直接開採。",
            D: "錯誤原因：評價氫氣綠度須計入上游電力來源的碳排放，燃煤電電解水碳足跡極高，絕不屬於綠氫。"
          }
        }
      },
      {
        id: "g1-2-u3-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "平流層臭氧化學",
        questionType: "curated",
        stem: "國際簽署《蒙特婁議定書》全面管制氟氯碳化物（CFCs，如 CF₂Cl₂），因其進入平流層後會造成臭氧層嚴重破洞。已知關鍵反應循環為：(1) Cl· ＋ O₃ → ClO· ＋ O₂；(2) ClO· ＋ O· → Cl· ＋ O₂。據此機制，為何極微量的 CFCs 就能破壞數萬倍的臭氧分子？",
        options: [
          { label: "A", text: "因為 CFCs 在對流層極易溶於雨水，隨水氣被帶上平流層與臭氧中和" },
          { label: "B", text: "因為每個 CFC 分子直接與數萬個臭氧分子結合形成巨大的固體聚合物" },
          { label: "C", text: "因為 CFCs 中的氟原子（F）遇光極易斷鍵，並轉化為溫室氣體 CO₂" },
          { label: "D", text: "因為 CFCs 在對流層極安定得以擴散至平流層，經紫外線照光打斷 C–Cl 鍵釋出氯自由基（Cl·），而 Cl· 在分解臭氧的循環中扮演「催化劑」角色不斷再生" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：CFCs 在低層大氣化學性質極安定且難溶於水，故能長年停留並緩慢擴散至平流層。",
            "步驟 2：平流層高能紫外線打斷鍵能較弱的 C–Cl 鍵釋出活潑氯自由基（Cl·）。",
            "步驟 3：將反應 (1) 與 (2) 相加得總反應：O₃ ＋ O· → 2O₂，可見 Cl· 消耗後隨即再生，扮演「均相催化劑」，故單一 Cl· 可循環摧毀數萬至十萬個 O₃ 分子。"
          ],
          conceptBasis: "CFCs 化學安定性、紫外線光解 C–Cl 鍵與氯自由基催化分解臭氧的鏈反應機制。",
          optionAnalysis: {
            A: "錯誤原因：CFCs 難溶於水且不與對流層物質反應，正因無法被雨水沖刷才得以長期留存並飄抵平流層。",
            B: "錯誤原因：臭氧破壞是自由基氣相催化分解為 O₂，不會形成固體聚合物。",
            C: "錯誤原因：C–F 鍵能極強不易斷裂，實際在平流層被紫外線打斷的是較弱的 C–Cl 鍵，且不會轉化為 CO₂。",
            D: "正確原因：準確說明 CFCs 安定抵達平流層、光解生成 Cl· 以及 Cl· 作為催化劑循環再生破壞臭氧的核心機制。"
          }
        }
      },
      {
        id: "g1-2-u3-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "綠色化學十二原則素養",
        questionType: "curated",
        stem: "某生技製藥廠進行綠色製程改良，採取了以下措施：(甲) 將原先使用有毒有機溶劑二氯甲烷（CH₂Cl₂）萃取咖啡因，改用「超臨界二氧化碳（scCO₂）」萃取；(乙) 以高選擇性固態催化劑替代過量的化學計量重金屬氧化劑，使副產物減少 90% 且反應溫度由 180°C 降至 70°C。關於上述改良對應的綠色化學原則，下列敘述何者「錯誤」？",
        options: [
          { label: "A", text: "改用超臨界 CO₂ 符合「使用更安全的溶劑與助劑」原則，且減壓後 CO₂ 可回收再利用、無溶劑殘留" },
          { label: "B", text: "導入高效催化劑能降低反應活化能與溫度，同時符合「優先使用催化劑」與「提高能源效率」原則" },
          { label: "C", text: "只要改用高活性催化劑，就能使任何化學反應的「原子經濟」自動提升至 100%" },
          { label: "D", text: "從製程設計端將副產物減少 90%，具體落實綠色化學首重「源頭減廢（防廢於未然）」的精神" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：檢視 (A)、(B)、(D)：超臨界 CO₂ 無毒易回收（安全溶劑）；催化劑降低活化能與能耗（催化優先＋節能）；減少副產物體現源頭防廢（Prevention），三者皆完全正確。",
            "步驟 2：檢視 (C)：催化劑雖可提高選擇性、抑制副反應並加快速率，但「原子經濟」是由目標反應式的化學計量本身決定；若主反應式原本就伴隨必然生成的副產物（如取代或脫水縮合），單純加入催化劑無法讓原子經濟變成 100%！"
          ],
          conceptBasis: "綠色化學十二原則實務應用與「催化劑功能 vs. 原子經濟本質」之區辨。",
          optionAnalysis: {
            A: "錯誤原因（此敘述正確，不符題意選錯誤）：超臨界 CO₂ 無毒且易循環回收，是綠色安全溶劑的典範。",
            B: "錯誤原因（此敘述正確，不符題意選錯誤）：催化劑降低活化能使反應在更低溫進行，兼顧催化與節能兩原則。",
            C: "正確原因（此敘述錯誤，為本題答案）：原子經濟由主反應化學計量決定，催化劑無法消除主反應式固有之副產物使原子經濟自動變為 100%。",
            D: "錯誤原因（此敘述正確，不符題意選錯誤）：從設計端大幅減少副產物正符合綠色化學第一原則「源頭減廢」。"
          }
        }
      },
      {
        id: "g1-2-u3-x9",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 界面活性劑結構與應用",
        questionType: "curated",
        stem: "[超綱延伸] 清潔劑與衣物柔軟精皆屬於「界面活性劑」，依其親水端在水中解離出的電荷可分為陰離子型（如肥皂 RCOO⁻Na⁺、洗衣粉烷基苯磺酸鈉）、陽離子型（如四級銨鹽柔軟精 R–N⁺(CH₃)₃Cl⁻）與非離子型。家事使用時為何建議「不要將含陰離子清潔劑的洗衣精與陽離子型衣物柔軟精同時倒入同一槽洗滌」？",
        options: [
          { label: "A", text: "因為陰離子親水端與陽離子親水端會因靜電引力結合形成難溶於水的電中性複合物（沉澱），導致去污與柔軟效果雙雙大幅失效" },
          { label: "B", text: "因為兩者混合會立即發生劇烈氧化還原反應並釋放有毒氯氣" },
          { label: "C", text: "因為兩者混合會大幅降低水的表面張力，使洗衣機馬達無法運轉" },
          { label: "D", text: "因為陽離子型柔軟精屬於強酸，會將洗衣精中的苯環完全分解" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：洗衣精主成分多為「陰離子界面活性劑」（親水端帶負電，如 –SO₃⁻ 或 –COO⁻）；柔軟精主成分多為「陽離子界面活性劑」（親水端帶正電，如四級銨陽離子 –N⁺(CH₃)₃，可吸附於帶微負電的衣物纖維表面減少靜電）。",
            "步驟 2：若同時混入同槽水中，帶負電的清潔劑長鏈離子與帶正電的柔軟精長鏈離子會直接靠正負電相吸結合，失去親水帶電端而析出油狀沉澱，既洗不乾淨衣物、又讓柔軟精失效並可能殘留污漬。"
          ],
          conceptBasis: "陰離子型與陽離子型界面活性劑的電荷構造及混用拮抗沉澱原理。",
          optionAnalysis: {
            A: "正確原因：異號界面活性劑離子靜電中和生成難溶複合物，導致雙重失效並易附著於衣物上。",
            B: "錯誤原因：兩者混用為正負離子靜電結合沉澱，非釋放氯氣的氧化還原反應（釋放氯氣是漂白水＋鹽酸）。",
            C: "錯誤原因：混合沉澱後游離界面活性劑濃度驟降，反而喪失降低表面張力與乳化去污的功能。",
            D: "錯誤原因：四級銨鹽非強酸，亦不會分解芳香苯環。"
          }
        }
      },
      {
        id: "g1-2-u3-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] E-因子與生質塑膠評估",
        questionType: "curated",
        stem: "[超綱延伸] 綠色化學除原子經濟外，亦常以「環境因子（E-factor ＝ 生產過程中產生的廢棄物總質量 ÷ 獲得目標產物的總質量）」評估實際製程環保程度；同時評估塑膠永續性時須區分「原料來源（生質 vs. 石化）」與「廢棄去向（可生物分解 vs. 不可分解）」。下列敘述何者正確？",
        options: [
          { label: "A", text: "理想綠色製程的 E-factor 越大越好，代表該製程的原子利用率最高" },
          { label: "B", text: "只要是由玉米或甘蔗製成的「生質塑膠（如生質 PE）」，丟棄於自然土壤中必定能迅速完全生物分解" },
          { label: "C", text: "石油提煉的塑膠全數皆不可生物分解，因此絕不存在任何石化來源的可生物分解塑膠" },
          { label: "D", text: "理想製程的 E-factor 越接近 0 越環保；生質 PE 雖源自甘蔗乙醇但化學結構同石化 PE 仍不可自然分解，而 PLA 則兼具生質來源與工業堆肥可分解性" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：E-factor ＝ 廢棄物總重 ÷ 目標產物重。廢棄物越少，E-factor 越趨近於 0（理想零廢棄製程 E-factor ＝ 0）。",
            "步驟 2：塑膠「是否可生物分解」取決於分子鏈「化學鍵結構」（例如是否含易水解酯鍵），而非原料來自植物或石油！",
            "步驟 3：生質 PE 由甘蔗發酵乙醇脫水得乙烯再聚合，分子構造仍是 –[CH₂–CH₂]n–，同樣不可生物分解；反之部分石化來源聚酯（如 PBAT、PCL）具酯鍵反而可生物分解；PLA（聚乳酸）則兼具生質原料與工業堆肥可降解性。"
          ],
          conceptBasis: "綠色化學 E-factor 定義與「生質來源 ≠ 可生物分解」之塑膠結構判別。",
          optionAnalysis: {
            A: "錯誤原因：E-factor 分子是「廢棄物總質量」，故數值越「小」（越接近 0）才代表廢棄物越少、越環保。",
            B: "錯誤原因：生質 PE 與石化 PE 分子結構完全相同，皆為碳碳單鍵主鏈，無法在自然土壤中被微生物快速分解。",
            C: "錯誤原因：是否可降解取決於分子結構而非原料來源，部分石化聚酯（如 PBAT）亦可經微生物分解。",
            D: "正確原因：準確指出 E-factor 趨近 0 最環保，並釐清生質 PE 與 PLA 在原料與可降解性上的關鍵差異。"
          }
        }
      }
    ]
  };

  var generators = [
    // ==================== g1-1-u1 (3 generators) ====================
    {
      templateId: "g1-1-u1-gen1",
      unitId: "g1-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "莫耳質量與粒子數換算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var pool = [
          { name: "水", formula: "H₂O", M: 18, k: 3, detail: "2 個 H ＋ 1 個 O" },
          { name: "二氧化碳", formula: "CO₂", M: 44, k: 3, detail: "1 個 C ＋ 2 個 O" },
          { name: "氨氣", formula: "NH₃", M: 17, k: 4, detail: "1 個 N ＋ 3 個 H" },
          { name: "甲烷", formula: "CH₄", M: 16, k: 5, detail: "1 個 C ＋ 4 個 H" },
          { name: "二氧化硫", formula: "SO₂", M: 64, k: 3, detail: "1 個 S ＋ 2 個 O" },
          { name: "乙烷", formula: "C₂H₆", M: 30, k: 8, detail: "2 個 C ＋ 6 個 H" },
          { name: "二氧化氮", formula: "NO₂", M: 46, k: 3, detail: "1 個 N ＋ 2 個 O" },
          { name: "丙烷", formula: "C₃H₈", M: 44, k: 11, detail: "3 個 C ＋ 8 個 H" },
          { name: "臭氧", formula: "O₃", M: 48, k: 3, detail: "3 個 O" },
          { name: "硫化氫", formula: "H₂S", M: 34, k: 3, detail: "2 個 H ＋ 1 個 S" },
          { name: "一氧化二氮", formula: "N₂O", M: 44, k: 3, detail: "2 個 N ＋ 1 個 O" },
          { name: "乙烯", formula: "C₂H₄", M: 28, k: 6, detail: "2 個 C ＋ 4 個 H" }
        ];
        var moles = [0.25, 0.5, 1.5, 2.0, 0.4, 1.2, 0.75, 2.5, 1.0, 0.8];
        var item = pool[(v + s * 5) % pool.length];
        var n = moles[(v + s * 3) % moles.length];
        var mass = n * item.M;
        var ansVal = n * item.k * 6.0;
        var d1Val = n * 6.0;
        var d2Val = n * (item.k - 1) * 6.0;
        var d3Val = 2 * n * item.k * 6.0;

        return assembleQuestion({
          templateId: "g1-1-u1-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 0,
          stem:
            "已知" + item.name + "（" + item.formula + "）的莫耳質量為 " + item.M +
            " g/mol，亞佛加厥常數 NA ＝ 6.0 × 10²³ mol⁻¹。今取 " + fmt(mass, 2) +
            " g 純" + item.name + "，其所含的「總原子數」為多少個？",
          correct: {
            text: fmtSci23(ansVal) + " 個",
            reason:
              "先求分子莫耳數 n ＝ " + fmt(mass, 2) + " ÷ " + item.M + " ＝ " + fmt(n, 2) +
              " mol，每分子含 " + item.k + " 個原子（" + item.detail + "），故總原子數 ＝ " +
              fmt(n, 2) + " × " + item.k + " × 6.0 × 10²³ ＝ " + fmtSci23(ansVal) + " 個。"
          },
          distractors: [
            {
              text: fmtSci23(d1Val) + " 個",
              reason:
                "此數值為「分子總數」（" + fmt(n, 2) + " × 6.0 × 10²³ ＝ " + fmtSci23(d1Val) + "），忘記乘上每分子所含的 " + item.k + " 個原子。"
            },
            {
              text: fmtSci23(d2Val) + " 個",
              reason:
                "誤將每分子原子數少計 1 個（誤以 " + (item.k - 1) + " 個原子計算而非 " + item.k + " 個），導致總原子數偏低。"
            },
            {
              text: fmtSci23(d3Val) + " 個",
              reason:
                "計算分子莫耳數或總原子數時誤乘 2 倍，算成實際總原子數的兩倍。"
            }
          ],
          steps: [
            "步驟 1：計算" + item.formula + "的分子莫耳數：n ＝ m / M ＝ " + fmt(mass, 2) + " ÷ " + item.M + " ＝ " + fmt(n, 2) + " mol。",
            "步驟 2：每個 " + item.formula + " 分子含有 " + item.k + " 個原子（" + item.detail + "），故總原子莫耳數 ＝ " + fmt(n, 2) + " × " + item.k + " ＝ " + fmt(n * item.k, 2) + " mol。",
            "步驟 3：乘以亞佛加厥常數 NA ＝ 6.0 × 10²³ mol⁻¹，得總原子數 ＝ " + fmt(n * item.k, 2) + " × 6.0 × 10²³ ＝ " + fmtSci23(ansVal) + " 個。"
          ],
          conceptBasis: "莫耳數換算（n ＝ m / M）與總原子數計算（N原子 ＝ n × 單分子原子數 × NA）。"
        });
      }
    },
    {
      templateId: "g1-1-u1-gen2",
      unitId: "g1-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "化合物元素質量組成計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var pool = [
          { name: "碳酸鈣", formula: "CaCO₃", M: 100, target: "氧（O）", A: 16, cnt: 3, altCnt: 1, totalAtoms: 5 },
          { name: "硫酸鎂", formula: "MgSO₄", M: 120, target: "氧（O）", A: 16, cnt: 4, altCnt: 1, totalAtoms: 6 },
          { name: "硝酸銨", formula: "NH₄NO₃", M: 80, target: "氮（N）", A: 14, cnt: 2, altCnt: 1, totalAtoms: 9 },
          { name: "尿素", formula: "CO(NH₂)₂", M: 60, target: "氮（N）", A: 14, cnt: 2, altCnt: 1, totalAtoms: 8 },
          { name: "氧化鐵", formula: "Fe₂O₃", M: 160, target: "鐵（Fe）", A: 56, cnt: 2, altCnt: 1, totalAtoms: 5 },
          { name: "硫酸銅", formula: "CuSO₄", M: 160, target: "銅（Cu）", A: 64, cnt: 1, altCnt: 2, totalAtoms: 6 },
          { name: "碳酸鈉", formula: "Na₂CO₃", M: 106, target: "鈉（Na）", A: 23, cnt: 2, altCnt: 1, totalAtoms: 6 },
          { name: "硫酸", formula: "H₂SO₄", M: 98, target: "氧（O）", A: 16, cnt: 4, altCnt: 1, totalAtoms: 7 },
          { name: "葡萄糖", formula: "C₆H₁₂O₆", M: 180, target: "碳（C）", A: 12, cnt: 6, altCnt: 1, totalAtoms: 24 },
          { name: "乙醇", formula: "C₂H₅OH", M: 46, target: "碳（C）", A: 12, cnt: 2, altCnt: 1, totalAtoms: 9 },
          { name: "乙酸", formula: "CH₃COOH", M: 60, target: "氧（O）", A: 16, cnt: 2, altCnt: 1, totalAtoms: 8 },
          { name: "氧化鋁", formula: "Al₂O₃", M: 102, target: "鋁（Al）", A: 27, cnt: 2, altCnt: 1, totalAtoms: 5 }
        ];
        var scales = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 0.25, 4.0];
        var item = pool[(v + s * 5) % pool.length];
        var scale = scales[(v + s * 3) % scales.length];
        var W = scale * item.M;
        var elemMass = scale * item.cnt * item.A;
        var d1 = scale * item.altCnt * item.A;
        var d2 = W - elemMass;
        var d3 = (W * item.cnt) / item.totalAtoms;
        // Safety guard against rare numeric coincidence
        if (Math.abs(d3 - elemMass) < 0.05 || Math.abs(d3 - d1) < 0.05 || Math.abs(d3 - d2) < 0.05) {
          d3 = elemMass * 0.5;
        }
        if (Math.abs(d2 - elemMass) < 0.05 || Math.abs(d2 - d1) < 0.05) {
          d2 = elemMass + item.A * scale * 0.5;
        }

        return assembleQuestion({
          templateId: "g1-1-u1-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 1,
          stem:
            "已知純" + item.name + "（" + item.formula + "）的式量／分子量為 " + item.M +
            "，其中" + item.target + "的原子量為 " + item.A + "。依據定比定律，在 " + fmt(W, 2) +
            " g 的純" + item.name + "中，所含" + item.target + "的質量為多少克？",
          correct: {
            text: fmt(elemMass, 2) + " g",
            reason:
              "每 1 mol " + item.formula + "（" + item.M + " g）含 " + item.cnt + " mol " + item.target +
              "（" + (item.cnt * item.A) + " g），故 " + fmt(W, 2) + " g（" + fmt(scale, 2) + " mol）中含" +
              item.target + " ＝ " + fmt(scale, 2) + " × " + (item.cnt * item.A) + " ＝ " + fmt(elemMass, 2) + " g。"
          },
          distractors: [
            {
              text: fmt(d1, 2) + " g",
              reason:
                item.cnt > 1
                  ? "漏計化學式中" + item.target + "的下標 " + item.cnt + "，誤以單一原子質量計算（" + fmt(scale, 2) + " × " + item.A + "）。"
                  : "誤將" + item.target + "的原子個數多乘 2 倍計算。"
            },
            {
              text: fmt(d2, 2) + " g",
              reason:
                "此數值為樣品中「其餘元素」的總質量（" + fmt(W, 2) + " － " + fmt(elemMass, 2) + "），而非目標元素" + item.target + "的質量。"
            },
            {
              text: fmt(d3, 2) + " g",
              reason:
                "混淆「原子個數比例（" + item.cnt + "/" + item.totalAtoms + "）」與「質量百分組成」，未以各元素原子量加權計算。"
            }
          ],
          steps: [
            "步驟 1：計算化合物莫耳數：n(" + item.formula + ") ＝ " + fmt(W, 2) + " ÷ " + item.M + " ＝ " + fmt(scale, 2) + " mol。",
            "步驟 2：每單位 " + item.formula + " 含 " + item.cnt + " 個" + item.target + "原子，故目標元素莫耳數 ＝ " + fmt(scale, 2) + " × " + item.cnt + " ＝ " + fmt(scale * item.cnt, 2) + " mol。",
            "步驟 3：乘以原子量 " + item.A + " 得質量 ＝ " + fmt(scale * item.cnt, 2) + " × " + item.A + " ＝ " + fmt(elemMass, 2) + " g。"
          ],
          conceptBasis: "定比定律與化合物元素質量百分組成計量（m元素 ＝ m樣品 × (原子數×原子量)/分子量）。"
        });
      }
    },
    {
      templateId: "g1-1-u1-gen3",
      unitId: "g1-1-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 限量試劑與百分產率計量",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var rxns = [
          { eq: "N₂ ＋ 3H₂ → 2NH₃", A: "N₂", cA: 1, MA: 28, B: "H₂", cB: 3, MB: 2, P: "NH₃", cP: 2, MP: 17 },
          { eq: "Fe₂O₃ ＋ 2Al → 2Fe ＋ Al₂O₃", A: "Fe₂O₃", cA: 1, MA: 160, B: "Al", cB: 2, MB: 27, P: "Fe", cP: 2, MP: 56 },
          { eq: "2Mg ＋ O₂ → 2MgO", A: "Mg", cA: 2, MA: 24, B: "O₂", cB: 1, MB: 32, P: "MgO", cP: 2, MP: 40 },
          { eq: "4NH₃ ＋ 5O₂ → 4NO ＋ 6H₂O", A: "NH₃", cA: 4, MA: 17, B: "O₂", cB: 5, MB: 32, P: "NO", cP: 4, MP: 30 },
          { eq: "2CO ＋ O₂ → 2CO₂", A: "CO", cA: 2, MA: 28, B: "O₂", cB: 1, MB: 32, P: "CO₂", cP: 2, MP: 44 },
          { eq: "CaC₂ ＋ 2H₂O → C₂H₂ ＋ Ca(OH)₂", A: "CaC₂", cA: 1, MA: 64, B: "H₂O", cB: 2, MB: 18, P: "C₂H₂", cP: 1, MP: 26 },
          { eq: "2SO₂ ＋ O₂ → 2SO₃", A: "SO₂", cA: 2, MA: 64, B: "O₂", cB: 1, MB: 32, P: "SO₃", cP: 2, MP: 80 },
          { eq: "CS₂ ＋ 3O₂ → CO₂ ＋ 2SO₂", A: "CS₂", cA: 1, MA: 76, B: "O₂", cB: 3, MB: 32, P: "SO₂", cP: 2, MP: 64 }
        ];
        var rxn = rxns[(v + s * 3) % rxns.length];
        var limScales = [0.1, 0.2, 0.25, 0.4, 0.5, 0.3, 0.15, 0.6];
        var kLim = limScales[(v + s * 2) % limScales.length];
        var kExc = kLim * 1.5;
        var aIsLim = (v + s) % 2 === 0;
        var nA = (aIsLim ? kLim : kExc) * rxn.cA;
        var nB = (aIsLim ? kExc : kLim) * rxn.cB;
        var mA = nA * rxn.MA;
        var mB = nB * rxn.MB;
        var yields = [60, 70, 75, 80, 85, 90];
        var eta = yields[(v + s * 5) % yields.length];
        // Note: 1.5 * eta != 100 for all eta in [60,70,75,80,85,90] (1.5*60=90, 1.5*70=105, 1.5*75=112.5, 1.5*80=120, 1.5*85=127.5, 1.5*90=135)
        var theo = kLim * rxn.cP * rxn.MP;
        var actual = theo * (eta / 100);
        var excActual = kExc * rxn.cP * rxn.MP * (eta / 100);
        var lost = theo * ((100 - eta) / 100);
        var limName = aIsLim ? rxn.A : rxn.B;
        var excName = aIsLim ? rxn.B : rxn.A;

        return assembleQuestion({
          templateId: "g1-1-u1-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 2,
          stem:
            "[超綱延伸] 已知化學反應式為：" + rxn.eq + "（莫耳質量：" + rxn.A + "＝" + rxn.MA + "、" +
            rxn.B + "＝" + rxn.MB + "、" + rxn.P + "＝" + rxn.MP + " g/mol）。今取 " + fmt(mA, 2) + " g " +
            rxn.A + " 與 " + fmt(mB, 2) + " g " + rxn.B + " 混合反應，若實際實驗的百分產率為 " + eta +
            "%，則實際可獲得多少克產物 " + rxn.P + "？",
          correct: {
            text: fmt(actual, 2) + " g",
            reason:
              "限量試劑為 " + limName + "（反應當量 " + fmt(kLim, 2) + " mol），理論生成 " + rxn.P + " 為 " +
              fmt(theo, 2) + " g，乘以百分產率 " + eta + "% 得實際產量 " + fmt(actual, 2) + " g。"
          },
          distractors: [
            {
              text: fmt(theo, 2) + " g",
              reason:
                "此為 100% 完全轉化的「理論產量」，忘記乘以題幹給定的百分產率 " + eta + "%。"
            },
            {
              text: fmt(excActual, 2) + " g",
              reason:
                "未判別限量試劑，誤以過量的 " + excName + "（反應當量 " + fmt(kExc, 2) + " mol）計算實際產量。"
            },
            {
              text: fmt(lost, 2) + " g",
              reason:
                "誤以損耗比例 (100% － " + eta + "%) ＝ " + (100 - eta) + "% 計算，算成損耗量而非實際獲得產量。"
            }
          ],
          steps: [
            "步驟 1：計算各反應物莫耳數：n(" + rxn.A + ") ＝ " + fmt(mA, 2) + " ÷ " + rxn.MA + " ＝ " + fmt(nA, 2) + " mol；n(" + rxn.B + ") ＝ " + fmt(mB, 2) + " ÷ " + rxn.MB + " ＝ " + fmt(nB, 2) + " mol。",
            "步驟 2：各自除以反應係數比限量：n(" + rxn.A + ")/" + rxn.cA + " ＝ " + fmt(nA / rxn.cA, 2) + "，n(" + rxn.B + ")/" + rxn.cB + " ＝ " + fmt(nB / rxn.cB, 2) + "，較小者 " + limName + "（" + fmt(kLim, 2) + "）為限量試劑。",
            "步驟 3：計算理論產量：m理論(" + rxn.P + ") ＝ " + fmt(kLim, 2) + " × " + rxn.cP + " × " + rxn.MP + " ＝ " + fmt(theo, 2) + " g。",
            "步驟 4：計入百分產率：m實際 ＝ " + fmt(theo, 2) + " × " + eta + "% ＝ " + fmt(actual, 2) + " g。"
          ],
          conceptBasis: "限量試劑判別（比較 n/係數）與實際產量 ＝ 理論產量 × 百分產率計量。"
        });
      }
    },

    // ==================== g1-1-u2 (3 generators) ====================
    {
      templateId: "g1-1-u2-gen1",
      unitId: "g1-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "原子與離子次原子粒子計數",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var ions = [
          { sym: "²⁷₁₃Al³⁺", name: "鋁離子", Z: 13, A: 27, q: 3 },
          { sym: "³⁵₁₇Cl⁻", name: "氯離子", Z: 17, A: 35, q: -1 },
          { sym: "⁴⁰₂₀Ca²⁺", name: "鈣離子", Z: 20, A: 40, q: 2 },
          { sym: "¹⁶₈O²⁻", name: "氧離子", Z: 8, A: 16, q: -2 },
          { sym: "²³₁₁Na⁺", name: "鈉離子", Z: 11, A: 23, q: 1 },
          { sym: "³¹₁₅P³⁻", name: "磷離子", Z: 15, A: 31, q: -3 },
          { sym: "⁵⁶₂₆Fe³⁺", name: "三價鐵離子", Z: 26, A: 56, q: 3 },
          { sym: "⁶⁵₃₀Zn²⁺", name: "鋅離子", Z: 30, A: 65, q: 2 },
          { sym: "³⁹₁₉K⁺", name: "鉀離子", Z: 19, A: 39, q: 1 },
          { sym: "³²₁₆S²⁻", name: "硫離子", Z: 16, A: 32, q: -2 },
          { sym: "¹⁹₉F⁻", name: "氟離子", Z: 9, A: 19, q: -1 },
          { sym: "²⁴₁₂Mg²⁺", name: "鎂離子", Z: 12, A: 24, q: 2 },
          { sym: "³⁷₁₇Cl⁻", name: "氯-37 離子", Z: 17, A: 37, q: -1 },
          { sym: "⁵²₂₄Cr³⁺", name: "三價鉻離子", Z: 24, A: 52, q: 3 },
          { sym: "¹⁴₇N³⁻", name: "氮離子", Z: 7, A: 14, q: -3 },
          { sym: "⁶³₂₉Cu²⁺", name: "銅離子", Z: 29, A: 63, q: 2 },
          { sym: "¹⁸₈O²⁻", name: "氧-18 離子", Z: 8, A: 18, q: -2 },
          { sym: "²⁶₁₂Mg²⁺", name: "鎂-26 離子", Z: 12, A: 26, q: 2 },
          { sym: "⁷⁹₃₅Br⁻", name: "溴-79 離子", Z: 35, A: 79, q: -1 },
          { sym: "⁵⁴₂₆Fe²⁺", name: "二價鐵離子", Z: 26, A: 54, q: 2 },
          { sym: "⁸⁸₃₈Sr²⁺", name: "鍶離子", Z: 38, A: 88, q: 2 },
          { sym: "¹²⁷₅₃I⁻", name: "碘離子", Z: 53, A: 127, q: -1 },
          { sym: "⁷₃Li⁺", name: "鋰離子", Z: 3, A: 7, q: 1 },
          { sym: "⁸¹₃₅Br⁻", name: "溴-81 離子", Z: 35, A: 81, q: -1 }
        ];
        var ion = ions[(v + s * 7) % ions.length];
        var p = ion.Z;
        var n0 = ion.A - ion.Z;
        var e = ion.Z - ion.q;
        var eWrongSign = ion.Z + ion.q;
        var qDesc = ion.q > 0 ? "陽離子失去 " + ion.q + " 個電子" : "陰離子獲得 " + Math.abs(ion.q) + " 個電子";

        return assembleQuestion({
          templateId: "g1-1-u2-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 3,
          stem:
            "關於" + ion.name + " " + ion.sym + " 的質子數、中子數與核外電子數，下列哪一組數值完全正確？",
          correct: {
            text: "質子 " + p + "、中子 " + n0 + "、電子 " + e,
            reason:
              "原子序 Z ＝ " + p + "（質子數），中子數 ＝ A － Z ＝ " + ion.A + " － " + p + " ＝ " + n0 +
              "，" + qDesc + "，故電子數 ＝ " + p + (ion.q > 0 ? " － " + ion.q : " ＋ " + Math.abs(ion.q)) + " ＝ " + e + "。"
          },
          distractors: [
            {
              text: "質子 " + p + "、中子 " + n0 + "、電子 " + eWrongSign,
              reason:
                "將離子電荷與電子數的加減方向搞反：陽離子應減電子、陰離子應加電子，不可將電荷直接與質子數相加。"
            },
            {
              text: "質子 " + p + "、中子 " + ion.A + "、電子 " + e,
              reason:
                "誤將左上角的質量數（" + ion.A + "）直接當成中子數，忘記減去質子數 " + p + "。"
            },
            {
              text: "質子 " + p + "、中子 " + n0 + "、電子 " + p,
              reason:
                "忽略右上角的離子電荷，直接以電中性原子的電子數（" + p + "）作答。"
            }
          ],
          steps: [
            "步驟 1：由核種符號左下角讀取原子序 Z ＝ " + p + "，即質子數 p⁺ ＝ " + p + "。",
            "步驟 2：由左上角質量數 A ＝ " + ion.A + " 計算中子數：n⁰ ＝ A － Z ＝ " + ion.A + " － " + p + " ＝ " + n0 + "。",
            "步驟 3：檢視電荷為 " + fmtSigned(ion.q) + "（" + qDesc + "），故核外電子數 e⁻ ＝ " + p + " － (" + fmtSigned(ion.q) + ") ＝ " + e + "。"
          ],
          conceptBasis: "核種符號 ᴬ_Z X^q 中質子數（Z）、中子數（A－Z）與離子電子數（Z－q）之換算。"
        });
      }
    },
    {
      templateId: "g1-1-u2-gen2",
      unitId: "g1-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "同位素自然存量與平均原子量",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var elements = [
          { name: "氯（Cl）", sym: "Cl", m1: 35, m2: 37 },
          { name: "銅（Cu）", sym: "Cu", m1: 63, m2: 65 },
          { name: "鎵（Ga）", sym: "Ga", m1: 69, m2: 71 },
          { name: "銀（Ag）", sym: "Ag", m1: 107, m2: 109 },
          { name: "銣（Rb）", sym: "Rb", m1: 85, m2: 87 },
          { name: "銻（Sb）", sym: "Sb", m1: 121, m2: 123 },
          { name: "銥（Ir）", sym: "Ir", m1: 191, m2: 193 },
          { name: "鉈（Tl）", sym: "Tl", m1: 203, m2: 205 },
          { name: "錸（Re）", sym: "Re", m1: 185, m2: 187 },
          { name: "鋰（Li）", sym: "Li", m1: 6, m2: 7 },
          { name: "硼（B）", sym: "B", m1: 10, m2: 11 },
          { name: "碳（C）", sym: "C", m1: 12, m2: 14 }
        ];
        // Exclude 50% so swapped abundance & arithmetic mean are always strictly distinct
        var pcts = [20, 25, 30, 40, 60, 70, 75, 80];
        var el = elements[(v + s * 5) % elements.length];
        var p1 = pcts[(v + s * 3) % pcts.length];
        var p2 = 100 - p1;
        var d = el.m2 - el.m1;
        var avg = (el.m1 * p1 + el.m2 * p2) / 100;
        var arith = (el.m1 + el.m2) / 2;
        var swapped = (el.m1 * p2 + el.m2 * p1) / 100;
        var decSlip = el.m1 + d * (p2 / 1000);

        return assembleQuestion({
          templateId: "g1-1-u2-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 4,
          stem:
            "假設某" + el.name + "樣本僅由兩種穩定同位素 ᵐ¹" + el.sym + "（原子量 " + el.m1 + ".0，莫耳存量 " + p1 +
            "%）與 ᵐ²" + el.sym + "（原子量 " + el.m2 + ".0，莫耳存量 " + p2 + "%）組成，其中 m₁＝" + el.m1 + "、m₂＝" + el.m2 +
            "。則此樣本的「加權平均原子量」應為何？",
          correct: {
            text: fmtFixed(avg, 2),
            reason:
              "依加權平均公式：" + el.m1 + " × " + (p1 / 100) + " ＋ " + el.m2 + " × " + (p2 / 100) + " ＝ " + fmtFixed(avg, 2) + "。"
          },
          distractors: [
            {
              text: fmtFixed(arith, 2),
              reason:
                "誤取兩同位素質量的單純算術平均（(" + el.m1 + "＋" + el.m2 + ") ÷ 2 ＝ " + fmtFixed(arith, 2) + "），完全忽略兩者存量比例不同。"
            },
            {
              text: fmtFixed(swapped, 2),
              reason:
                "將兩種同位素的存量百分率對調代入（誤用 " + el.m1 + "×" + p2 + "% ＋ " + el.m2 + "×" + p1 + "%），導致平均原子量偏向錯誤一側。"
            },
            {
              text: fmtFixed(decSlip, 2),
              reason:
                "將較重同位素存量百分率換算成小數時小數點誤移一位（誤乘 " + (p2 / 1000) + " 而非 " + (p2 / 100) + "）。"
            }
          ],
          steps: [
            "步驟 1：寫出加權平均原子量公式：M平均 ＝ m₁ × (p₁%) ＋ m₂ × (p₂%)。",
            "步驟 2：代入數據：M平均 ＝ " + el.m1 + ".0 × " + fmtFixed(p1 / 100, 2) + " ＋ " + el.m2 + ".0 × " + fmtFixed(p2 / 100, 2) + "。",
            "步驟 3：計算得 " + fmtFixed((el.m1 * p1) / 100, 2) + " ＋ " + fmtFixed((el.m2 * p2) / 100, 2) + " ＝ " + fmtFixed(avg, 2) + "。"
          ],
          conceptBasis: "同位素自然存量加權平均原子量計算：M平均 ＝ Σ(mᵢ × xᵢ)。"
        });
      }
    },
    {
      templateId: "g1-1-u2-gen3",
      unitId: "g1-1-u2",
      difficulty: "advanced",
      isExtended: false,
      title: "殼層電子組態與週期族別推斷",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var els = [
          { sym: "Li", name: "鋰", Z: 3, shells: "2, 1", period: 2, group: 1, val: 1, ion: "Li⁺", ionE: 2, q: 1 },
          { sym: "Be", name: "鈹", Z: 4, shells: "2, 2", period: 2, group: 2, val: 2, ion: "Be²⁺", ionE: 2, q: 2 },
          { sym: "B", name: "硼", Z: 5, shells: "2, 3", period: 2, group: 13, val: 3, ion: "B³⁺", ionE: 2, q: 3 },
          { sym: "N", name: "氮", Z: 7, shells: "2, 5", period: 2, group: 15, val: 5, ion: "N³⁻", ionE: 10, q: -3 },
          { sym: "O", name: "氧", Z: 8, shells: "2, 6", period: 2, group: 16, val: 6, ion: "O²⁻", ionE: 10, q: -2 },
          { sym: "F", name: "氟", Z: 9, shells: "2, 7", period: 2, group: 17, val: 7, ion: "F⁻", ionE: 10, q: -1 },
          { sym: "Na", name: "鈉", Z: 11, shells: "2, 8, 1", period: 3, group: 1, val: 1, ion: "Na⁺", ionE: 10, q: 1 },
          { sym: "Mg", name: "鎂", Z: 12, shells: "2, 8, 2", period: 3, group: 2, val: 2, ion: "Mg²⁺", ionE: 10, q: 2 },
          { sym: "Al", name: "鋁", Z: 13, shells: "2, 8, 3", period: 3, group: 13, val: 3, ion: "Al³⁺", ionE: 10, q: 3 },
          { sym: "P", name: "磷", Z: 15, shells: "2, 8, 5", period: 3, group: 15, val: 5, ion: "P³⁻", ionE: 18, q: -3 },
          { sym: "S", name: "硫", Z: 16, shells: "2, 8, 6", period: 3, group: 16, val: 6, ion: "S²⁻", ionE: 18, q: -2 },
          { sym: "Cl", name: "氯", Z: 17, shells: "2, 8, 7", period: 3, group: 17, val: 7, ion: "Cl⁻", ionE: 18, q: -1 },
          { sym: "K", name: "鉀", Z: 19, shells: "2, 8, 8, 1", period: 4, group: 1, val: 1, ion: "K⁺", ionE: 18, q: 1 },
          { sym: "Ca", name: "鈣", Z: 20, shells: "2, 8, 8, 2", period: 4, group: 2, val: 2, ion: "Ca²⁺", ionE: 18, q: 2 }
        ];
        var el = els[(v + s * 5) % els.length];
        var modeIon = s % 2 === 1;
        var stemText = modeIon
          ? "某主族元素 X 形成穩定離子 X" + (el.q > 0 ? (el.q === 1 ? "⁺" : el.q + "⁺") : (el.q === -1 ? "⁻" : Math.abs(el.q) + "⁻")) +
            " 時，其核外電子總數為 " + el.ionE + " 個。則中性元素 X 在現代週期表中的週期、族數（1～18 族）與價電子數依序為何？"
          : "某電中性主族元素 X 的原子序為 " + el.Z + "，其電子由內而外填入各殼層的排列為（" + el.shells +
            "）。則此元素在現代週期表中的週期、族數（1～18 族）與價電子數依序為何？";

        var wrongPeriod = el.period === 4 ? 3 : el.period + 1;
        var wrongGroup = el.group >= 13 ? el.val : el.group + 10;
        var wrongVal = el.val === 7 ? 1 : (el.val <= 2 ? 8 : 8 - el.val);

        return assembleQuestion({
          templateId: "g1-1-u2-gen3",
          difficulty: "advanced",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 5,
          stem: stemText,
          correct: {
            text: "第 " + el.period + " 週期、第 " + el.group + " 族、價電子 " + el.val + " 個",
            reason:
              "中性原子 X 為 " + el.name + "（" + el.sym + "，Z＝" + el.Z + "），殼層排列為（" + el.shells + "），共 " +
              el.period + " 個殼層屬第 " + el.period + " 週期，最外層 " + el.val + " 個價電子對應現代第 " + el.group + " 族。"
          },
          distractors: [
            {
              text: "第 " + wrongPeriod + " 週期、第 " + el.group + " 族、價電子 " + el.val + " 個",
              reason:
                "週期數判別錯誤：中性原子共有 " + el.period + " 個電子殼層（" + el.shells + "），應為第 " + el.period + " 週期而非第 " + wrongPeriod + " 週期。"
            },
            {
              text: "第 " + el.period + " 週期、第 " + wrongGroup + " 族、價電子 " + el.val + " 個",
              reason:
                el.group >= 13
                  ? "混淆舊式 A 族編號與現代 1～18 族編號：第 3～7 個價電子之主族須加 10，屬第 " + el.group + " 族而非第 " + wrongGroup + " 族。"
                  : "將第 1、2 族主族金屬誤加 10 變成過渡金屬族（第 " + wrongGroup + " 族），實際應為第 " + el.group + " 族。"
            },
            {
              text: "第 " + el.period + " 週期、第 " + el.group + " 族、價電子 " + wrongVal + " 個",
              reason:
                "價電子數判讀錯誤（混淆離子最外層 8 電子或陰離子尚缺電子數與中性原子價電子數），實際最外層有 " + el.val + " 個價電子。"
            }
          ],
          steps: [
            modeIon
              ? "步驟 1：由離子電荷 " + fmtSigned(el.q) + " 與電子數 " + el.ionE + " 反推中性原子序 Z ＝ " + el.ionE + (el.q > 0 ? " ＋ " + el.q : " － " + Math.abs(el.q)) + " ＝ " + el.Z + "（" + el.sym + "）。"
              : "步驟 1：檢視 Z ＝ " + el.Z + "（" + el.sym + "）的殼層電子排列為（" + el.shells + "）。",
            "步驟 2：共有 " + el.period + " 個電子殼層 → 第 " + el.period + " 週期。",
            "步驟 3：最外層價電子數 ＝ " + el.val + "，對應 1～18 族中的第 " + el.group + " 族。"
          ],
          conceptBasis: "前 20 號主族元素之電子殼層排列、離子反推原子序與 1～18 族週期表定位規則。"
        });
      }
    },

    // ==================== g1-1-u3 (3 generators) ====================
    {
      templateId: "g1-1-u3-gen1",
      unitId: "g1-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "路易斯總價電子與孤對電子計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var species = [
          { f: "H₂O", name: "水", V: 8, BP: 2, LP: 2, detail: "O(6)＋2H(1)＝8；2 單鍵占 4 e⁻，剩 2 對 LP" },
          { f: "NH₃", name: "氨", V: 8, BP: 3, LP: 1, detail: "N(5)＋3H(1)＝8；3 單鍵占 6 e⁻，剩 1 對 LP" },
          { f: "CO₂", name: "二氧化碳", V: 16, BP: 4, LP: 4, detail: "C(4)＋2O(6)＝16；2 雙鍵占 8 e⁻，兩端 O 各 2 對共 4 對 LP" },
          { f: "HCN", name: "氰化氫", V: 10, BP: 4, LP: 1, detail: "H(1)＋C(4)＋N(5)＝10；1 單鍵＋1 參鍵占 8 e⁻，N 帶 1 對 LP" },
          { f: "N₂", name: "氮氣", V: 10, BP: 3, LP: 2, detail: "2N(5)＝10；1 參鍵占 6 e⁻，兩 N 各 1 對共 2 對 LP" },
          { f: "F₂", name: "氟氣", V: 14, BP: 1, LP: 6, detail: "2F(7)＝14；1 單鍵占 2 e⁻，兩 F 各 3 對共 6 對 LP" },
          { f: "NH₄⁺", name: "銨離子", V: 8, BP: 4, LP: 0, detail: "N(5)＋4H(1)－1＝8；4 單鍵占 8 e⁻，共 0 對 LP" },
          { f: "OH⁻", name: "氫氧根離子", V: 8, BP: 1, LP: 3, detail: "O(6)＋H(1)＋1＝8；1 單鍵占 2 e⁻，O 帶 3 對 LP" },
          { f: "H₃O⁺", name: "水合氫離子", V: 8, BP: 3, LP: 1, detail: "O(6)＋3H(1)－1＝8；3 單鍵占 6 e⁻，O 帶 1 對 LP" },
          { f: "CO₃²⁻", name: "碳酸根離子", V: 24, BP: 4, LP: 8, detail: "C(4)＋3O(6)＋2＝24；1 雙鍵＋2 單鍵占 8 e⁻，剩 8 對 LP" },
          { f: "NO₃⁻", name: "硝酸根離子", V: 24, BP: 4, LP: 8, detail: "N(5)＋3O(6)＋1＝24；1 雙鍵＋2 單鍵占 8 e⁻，剩 8 對 LP" },
          { f: "PCl₃", name: "三氯化磷", V: 26, BP: 3, LP: 10, detail: "P(5)＋3Cl(7)＝26；3 單鍵占 6 e⁻，P 1 對＋3Cl 各 3 對共 10 對 LP" },
          { f: "H₂S", name: "硫化氫", V: 8, BP: 2, LP: 2, detail: "S(6)＋2H(1)＝8；2 單鍵占 4 e⁻，S 帶 2 對 LP" },
          { f: "CCl₄", name: "四氯化碳", V: 32, BP: 4, LP: 12, detail: "C(4)＋4Cl(7)＝32；4 單鍵占 8 e⁻，4Cl 各 3 對共 12 對 LP" },
          { f: "OF₂", name: "二氟化氧", V: 20, BP: 2, LP: 8, detail: "O(6)＋2F(7)＝20；2 單鍵占 4 e⁻，O 2 對＋2F 各 3 對共 8 對 LP" },
          { f: "CS₂", name: "二硫化碳", V: 16, BP: 4, LP: 4, detail: "C(4)＋2S(6)＝16；2 雙鍵占 8 e⁻，兩端 S 各 2 對共 4 對 LP" },
          { f: "ClO⁻", name: "次氯酸根離子", V: 14, BP: 1, LP: 6, detail: "Cl(7)＋O(6)＋1＝14；1 單鍵占 2 e⁻，Cl 與 O 各 3 對共 6 對 LP" },
          { f: "CN⁻", name: "氰根離子", V: 10, BP: 3, LP: 2, detail: "C(4)＋N(5)＋1＝10；1 參鍵占 6 e⁻，C 與 N 各 1 對共 2 對 LP" },
          { f: "CH₂O", name: "甲醛", V: 12, BP: 4, LP: 2, detail: "C(4)＋2H(1)＋O(6)＝12；2 單鍵＋1 雙鍵占 8 e⁻，O 帶 2 對 LP" },
          { f: "C₂H₄", name: "乙烯", V: 12, BP: 6, LP: 0, detail: "2C(4)＋4H(1)＝12；4 單鍵＋1 雙鍵占 12 e⁻，共 0 對 LP" }
        ];
        var sp = species[(v + s * 5) % species.length];
        var altLP1 = sp.LP + 2;
        var altLP2 = sp.LP === 0 ? 4 : sp.LP - 1;
        if (altLP2 === altLP1) altLP2 = sp.LP + 1;

        return assembleQuestion({
          templateId: "g1-1-u3-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 6,
          stem:
            "畫出" + sp.name + "（" + sp.f + "）滿足八隅體規則（氫滿足二隅體）的完整路易斯電子點式，其「總價電子數」與「全分子（含所有原子）孤對電子總數」依序為何？",
          correct: {
            text: "總價電子 " + sp.V + " 個、全分子孤對電子 " + sp.LP + " 對",
            reason: sp.detail + "，故總價電子 " + sp.V + " 個、孤對電子 " + sp.LP + " 對。"
          },
          distractors: [
            {
              text: "總價電子 " + sp.V + " 個、全分子孤對電子 " + altLP1 + " 對",
              reason:
                "總價電子數正確，但計算孤對電子時漏扣部分鍵結電子對或重複計算，導致多出 2 對孤對電子。"
            },
            {
              text: "總價電子 " + (sp.V - 2) + " 個、全分子孤對電子 " + sp.LP + " 對",
              reason:
                "統計各原子價電子總和或加減離子電荷時少算了 2 個價電子（正確應為 " + sp.V + " 個）。"
            },
            {
              text: "總價電子 " + sp.V + " 個、全分子孤對電子 " + altLP2 + " 對",
              reason:
                sp.LP === 0
                  ? sp.f + " 的所有價電子皆全數參與共價鍵結，孤對電子應為 0 對而非 " + altLP2 + " 對。"
                  : "計算全分子孤對電子時漏計 1 對孤對電子（全分子共有 " + sp.LP + " 對）。"
            }
          ],
          steps: [
            "步驟 1：依各主族原子價電子數加總，並扣除陽離子電荷或加上陰離子電荷：" + sp.detail + "。",
            "步驟 2：總價電子數 ＝ " + sp.V + " 個，其中鍵結電子對共 " + sp.BP + " 對（占 " + (sp.BP * 2) + " 個電子）。",
            "步驟 3：剩餘未參與鍵結的電子數 ＝ " + sp.V + " － " + (sp.BP * 2) + " ＝ " + (sp.LP * 2) + " 個，換算為 " + sp.LP + " 對孤對電子。"
          ],
          conceptBasis: "路易斯結構總價電子數計算與孤對電子對數公式：LP ＝ (總價電子 － 2 × 鍵結對數) ÷ 2。"
        });
      }
    },
    {
      templateId: "g1-1-u3-gen2",
      unitId: "g1-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "未知固體物理性質推斷晶體類型",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var solids = [
          { type: "離子晶體", ex: "氯化鈉（NaCl）", mp: "801°C", sc: "不導電", mc: "良好導電", mech: "硬而脆，易溶於水", force: "陰陽離子間的離子鍵" },
          { type: "共價網狀固體", ex: "石英（SiO₂）", mp: "1710°C", sc: "不導電", mc: "不導電", mech: "極堅硬而脆，不溶於水", force: "三維網狀共價鍵" },
          { type: "金屬晶體", ex: "銅（Cu）", mp: "1085°C", sc: "極佳導電", mc: "極佳導電", mech: "富延展性，不溶於水", force: "金屬陽離子與自由電子海間的金屬鍵" },
          { type: "分子固體", ex: "碘（I₂）", mp: "114°C（易昇華）", sc: "不導電", mc: "不導電", mech: "質軟易碎，溶於非極性溶劑", force: "分子間凡得瓦力" },
          { type: "離子晶體", ex: "氧化鎂（MgO）", mp: "2852°C", sc: "不導電", mc: "良好導電", mech: "高硬而脆，難溶於有機溶劑", force: "Mg²⁺ 與 O²⁻ 間強烈離子鍵" },
          { type: "共價網狀固體", ex: "金剛石（C）", mp: "＞3500°C", sc: "不導電", mc: "不導電", mech: "自然界最堅硬，不溶於任何常見溶劑", force: "正四面體三維 C–C 共價鍵" },
          { type: "金屬晶體", ex: "鐵（Fe）", mp: "1538°C", sc: "優良導電", mc: "優良導電", mech: "可鍛造延展，具金屬光澤", force: "無方向性金屬鍵" },
          { type: "分子固體", ex: "乾冰（CO₂）", mp: "-78.5°C（昇華點）", sc: "不導電", mc: "不導電", mech: "常壓下直接昇華為氣體", force: "CO₂ 分子間微弱凡得瓦力" },
          { type: "離子晶體", ex: "溴化鉀（KBr）", mp: "734°C", sc: "不導電", mc: "良好導電", mech: "敲擊易碎裂，水溶液導電", force: "K⁺ 與 Br⁻ 間的離子鍵" },
          { type: "共價網狀固體", ex: "碳化矽（SiC，金剛砂）", mp: "2730°C", sc: "幾乎不導電", mc: "不導電", mech: "極高硬度作研磨材，不溶於水", force: "Si–C 三維共價網狀鍵" },
          { type: "金屬晶體", ex: "鋁（Al）", mp: "660°C", sc: "優良導電", mc: "優良導電", mech: "質輕且可壓延成鋁箔", force: "Al³⁺ 與自由電子海間金屬鍵" },
          { type: "分子固體", ex: "蔗糖（C₁₂H₂₂O₁₁）", mp: "186°C", sc: "不導電", mc: "不導電（水溶液亦不導電）", mech: "質較軟、易溶於水", force: "蔗糖分子間氫鍵與凡得瓦力" },
          { type: "離子晶體", ex: "氟化鈣（CaF₂）", mp: "1418°C", sc: "不導電", mc: "良好導電", mech: "硬而脆，高溫熔融可電解", force: "Ca²⁺ 與 F⁻ 間離子鍵" },
          { type: "共價網狀固體", ex: "石墨（C）", mp: "＞3600°C", sc: "沿層平面良好導電", mc: "不適用（極高溫昇華）", mech: "層狀質軟具潤滑性，超高熔點", force: "層內共價網狀鍵與離域 π 電子" },
          { type: "金屬晶體", ex: "銀（Ag）", mp: "962°C", sc: "金屬中導電最佳", mc: "極佳導電", mech: "具高延展性與銀白光澤", force: "Ag⁺ 與自由電子海間金屬鍵" },
          { type: "分子固體", ex: "萘（C₁₀H₈，樟腦丸）", mp: "80°C", sc: "不導電", mc: "不導電", mech: "低熔點、室溫易昇華具氣味", force: "非極性分子間凡得瓦力" }
        ];
        // Stride 2 over 16 gives 8 distinct items for v=0..7; +s*3 shifts across all 16 cleanly
        var item = solids[(v * 2 + s * 3) % solids.length];
        var allTypes = [
          { type: "離子晶體", whyNot: "離子晶體的特徵為「固態不導電、熔融態導電且硬而脆」，與本題實驗數據不符。" },
          { type: "共價網狀固體", whyNot: "共價網狀固體熔點極高（多＞1500°C）且熔融態不導電（除石墨固態導電外多為極硬絕緣體），與本題不符。" },
          { type: "金屬晶體", whyNot: "金屬晶體兼具「固態與熔融態優良導電」及「延展性」，與本題物質表現不符。" },
          { type: "分子固體", whyNot: "分子固體熔沸點較低（多＜300°C）、固態與熔融態皆不導電，與本題特徵不符。" }
        ];
        var dists = [];
        for (var i = 0; i < allTypes.length; i++) {
          if (allTypes[i].type !== item.type) {
            dists.push({ text: allTypes[i].type, reason: allTypes[i].whyNot });
          }
        }

        return assembleQuestion({
          templateId: "g1-1-u3-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 7,
          stem:
            "實驗室測得某純固體樣品的物理性質如下：① 熔點／昇華點：" + item.mp + "；② 固態導電性：" + item.sc +
            "；③ 熔融態導電性：" + item.mc + "；④ 機械與其他性質：" + item.mech + "。據此推斷該固體最可能屬於哪一類晶體？",
          correct: {
            text: item.type,
            reason:
              "上述性質完全吻合「" + item.type + "」（代表實例：" + item.ex + "），其主要微觀作用力為" + item.force + "。"
          },
          distractors: dists,
          steps: [
            "步驟 1：先檢視「固態與熔融態導電性」：固態" + item.sc + "、熔融態" + item.mc + "。",
            "步驟 2：再核對熔點（" + item.mp + "）與機械性質（" + item.mech + "）。",
            "步驟 3：綜合判定其微觀鍵結為" + item.force + "，屬於「" + item.type + "」（對應實例：" + item.ex + "）。"
          ],
          conceptBasis: "由熔沸點、固態／熔融態導電性與機械延展性系統鑑別四大類晶體。"
        });
      }
    },
    {
      templateId: "g1-1-u3-gen3",
      unitId: "g1-1-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 路易斯結構形式電荷計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var targets = [
          { sp: "NH₄⁺", atom: "中心氮（N）", V: 5, lp: 0, bonds: 4, desc: "形成 4 條單鍵、帶 0 對孤對電子" },
          { sp: "O₃（臭氧）", atom: "中心氧（O）", V: 6, lp: 1, bonds: 3, desc: "形成 1 條雙鍵與 1 條單鍵（共 3 條鍵）、帶 1 對孤對電子" },
          { sp: "O₃（臭氧）", atom: "單鍵端位氧（O）", V: 6, lp: 3, bonds: 1, desc: "形成 1 條單鍵、帶 3 對孤對電子" },
          { sp: "NO₃⁻", atom: "中心氮（N）", V: 5, lp: 0, bonds: 4, desc: "形成 1 條雙鍵與 2 條單鍵（共 4 條鍵）、帶 0 對孤對電子" },
          { sp: "CO（一氧化碳）", atom: "碳（C）", V: 4, lp: 1, bonds: 3, desc: "形成 1 條參鍵（共 3 條鍵）、帶 1 對孤對電子" },
          { sp: "CO（一氧化碳）", atom: "氧（O）", V: 6, lp: 1, bonds: 3, desc: "形成 1 條參鍵（共 3 條鍵）、帶 1 對孤對電子" },
          { sp: "SO₄²⁻（八隅體全單鍵式）", atom: "中心硫（S）", V: 6, lp: 0, bonds: 4, desc: "形成 4 條單鍵、帶 0 對孤對電子" },
          { sp: "H₃O⁺", atom: "中心氧（O）", V: 6, lp: 1, bonds: 3, desc: "形成 3 條單鍵、帶 1 對孤對電子" },
          { sp: "CN⁻", atom: "碳（C）", V: 4, lp: 1, bonds: 3, desc: "形成 1 條參鍵（共 3 條鍵）、帶 1 對孤對電子" },
          { sp: "BF₄⁻", atom: "中心硼（B）", V: 3, lp: 0, bonds: 4, desc: "形成 4 條單鍵、帶 0 對孤對電子" },
          { sp: "ClO₄⁻（八隅體全單鍵式）", atom: "中心氯（Cl）", V: 7, lp: 0, bonds: 4, desc: "形成 4 條單鍵、帶 0 對孤對電子" },
          { sp: "N₂O（:N–N≡O: 共振式）", atom: "單鍵端位氮（N）", V: 5, lp: 3, bonds: 1, desc: "形成 1 條單鍵、帶 3 對孤對電子" },
          { sp: "SCN⁻（:S＝C＝N:⁻）", atom: "端位氮（N）", V: 5, lp: 2, bonds: 2, desc: "形成 1 條雙鍵（共 2 條鍵）、帶 2 對孤對電子" },
          { sp: "NO₂⁺（O＝N＝O⁺）", atom: "中心氮（N）", V: 5, lp: 0, bonds: 4, desc: "形成 2 條雙鍵（共 4 條鍵）、帶 0 對孤對電子" },
          { sp: "OH⁻", atom: "氧（O）", V: 6, lp: 3, bonds: 1, desc: "形成 1 條單鍵、帶 3 對孤對電子" },
          { sp: "PO₄³⁻（八隅體全單鍵式）", atom: "中心磷（P）", V: 5, lp: 0, bonds: 4, desc: "形成 4 條單鍵、帶 0 對孤對電子" }
        ];
        var t = targets[(v + s * 5) % targets.length];
        var fc = t.V - 2 * t.lp - t.bonds;
        var errNoHalf = t.V - 2 * t.lp - 2 * t.bonds;
        var errFlip = -fc;
        var errLP = t.V - t.lp - t.bonds;

        // Build 3 strictly distinct numeric distractors with accurate tailored reasons
        var used = {};
        used[String(fc)] = true;
        var dists = [];

        function tryAdd(val, reason) {
          var key = String(val);
          if (!used[key] && dists.length < 3) {
            used[key] = true;
            dists.push({ text: fmtSigned(val), reason: reason });
          }
        }

        tryAdd(
          errNoHalf,
          "計算形式電荷時忘記將「鍵結電子數（" + (2 * t.bonds) + "）」除以 2，誤減去全部鍵結電子得 " + fmtSigned(errNoHalf) + "。"
        );
        if (t.lp > 0) {
          tryAdd(
            errLP,
            "誤把孤對電子的「對數（" + t.lp + "）」直接代入公式相減，忘記每對孤對電子包含 2 個電子（共 " + (2 * t.lp) + " 個）。"
          );
        }
        if (fc !== 0) {
          tryAdd(
            errFlip,
            "將形式電荷公式的正負順序減反，誤算成 (L ＋ B/2) － V ＝ " + fmtSigned(errFlip) + "。"
          );
        }
        tryAdd(0, "誤以為符合八隅體的原子形式電荷必為 0，未實際代入 FC ＝ V － L － B/2 驗算。");
        tryAdd(fc + 1, "誤將" + t.atom + "的自由原子價電子數多計 1 個（或少減 1 條鍵），導致形式電荷高估 1。");
        tryAdd(fc - 1, "誤將" + t.atom + "的自由原子價電子數少計 1 個（或多減 1 條鍵），導致形式電荷低估 1。");

        return assembleQuestion({
          templateId: "g1-1-u3-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 8,
          stem:
            "[超綱延伸] 形式電荷公式為 FC ＝ V － L － (B/2)（V 為自由原子價電子數，L 為非鍵結電子數，B 為鍵結電子數）。在 " +
            t.sp + " 的路易斯結構中，" + t.atom + "（V ＝ " + t.V + "）" + t.desc + "，則該原子的形式電荷（FC）為何？",
          correct: {
            text: fmtSigned(fc),
            reason:
              "代入 FC ＝ V － L － B/2 ＝ " + t.V + " － " + (2 * t.lp) + " － (" + (2 * t.bonds) + "/2) ＝ " + fmtSigned(fc) + "。"
          },
          distractors: dists,
          steps: [
            "步驟 1：讀取自由原子價電子數 V ＝ " + t.V + "。",
            "步驟 2：計算非鍵結電子數 L ＝ 2 × " + t.lp + " ＝ " + (2 * t.lp) + "；鍵結電子數的一半 B/2 ＝ 鍵數 ＝ " + t.bonds + "。",
            "步驟 3：代入形式電荷公式：FC ＝ " + t.V + " － " + (2 * t.lp) + " － " + t.bonds + " ＝ " + fmtSigned(fc) + "。"
          ],
          conceptBasis: "路易斯結構形式電荷計算：FC ＝ V － (2 × 孤對數) － (鍵數)。"
        });
      }
    },

    // ==================== g1-2-u1 (3 generators) ====================
    {
      templateId: "g1-2-u1-gen1",
      unitId: "g1-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "溶液稀釋與同溶質混合濃度",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var isMix = (v + s) % 2 === 0;
        var solutes = ["氯化鈉（NaCl）", "硝酸鉀（KNO₃）", "氯化鉀（KCl）", "葡萄糖（C₆H₁₂O₆）", "硫酸鈉（Na₂SO₄）", "鹽酸（HCl）"];
        var solute = solutes[(v + s * 3) % solutes.length];

        if (isMix) {
          var mixCases = [
            { c1: 0.4, v1: 100, c2: 1.0, v2: 300 },
            { c1: 0.2, v1: 200, c2: 1.0, v2: 300 },
            { c1: 0.5, v1: 100, c2: 2.0, v2: 400 },
            { c1: 0.6, v1: 150, c2: 1.8, v2: 250 },
            { c1: 0.3, v1: 100, c2: 1.5, v2: 200 },
            { c1: 0.8, v1: 100, c2: 2.4, v2: 300 },
            { c1: 0.5, v1: 200, c2: 1.7, v2: 100 },
            { c1: 1.2, v1: 100, c2: 0.2, v2: 400 }
          ];
          var mc = mixCases[(v + s * 3) % mixCases.length];
          var cShift = (s % 3) * 0.2;
          var c1 = mc.c1 + cShift;
          var c2 = mc.c2 + cShift;
          var v1 = mc.v1;
          var v2 = mc.v2;
          var cMix = (c1 * v1 + c2 * v2) / (v1 + v2);
          var cArith = (c1 + c2) / 2;
          var cSwap = (c1 * v2 + c2 * v1) / (v1 + v2);
          var cSum = c1 + c2;

          return assembleQuestion({
            templateId: "g1-2-u1-gen1",
            difficulty: "basic",
            isExtended: false,
            variantIndex: v,
            seedOffset: s,
            genIndex: 9,
            stem:
              "將 " + fmt(c1, 2) + " M 的" + solute + "水溶液 " + v1 + " mL，與 " + fmt(c2, 2) + " M 的同溶質水溶液 " +
              v2 + " mL 充分混合（假設體積具加成性），則混合後溶液的體積莫耳濃度為多少 M？",
            correct: {
              text: fmtFixed(cMix, 2) + " M",
              reason:
                "總溶質 ＝ " + fmt(c1 * v1, 1) + " ＋ " + fmt(c2 * v2, 1) + " ＝ " + fmt(c1 * v1 + c2 * v2, 1) +
                " mmol，除以總體積 " + (v1 + v2) + " mL 得 " + fmtFixed(cMix, 2) + " M。"
            },
            distractors: [
              {
                text: fmtFixed(cArith, 2) + " M",
                reason:
                  "誤將兩濃度直接算術平均（(" + fmt(c1, 2) + "＋" + fmt(c2, 2) + ")÷2），忽略兩溶液體積並不相等（" + v1 + " mL vs. " + v2 + " mL）。"
              },
              {
                text: fmtFixed(cSwap, 2) + " M",
                reason:
                  "計算溶質莫耳數時將兩杯溶液的濃度與體積配對顛倒（誤算 C₁V₂ ＋ C₂V₁）。"
              },
              {
                text: fmtFixed(cSum, 2) + " M",
                reason:
                  "誤以為兩杯溶液混合後濃度會直接相加（" + fmt(c1, 2) + " ＋ " + fmt(c2, 2) + "），違反濃度為內含性質且必介於兩原濃度之間。"
              }
            ],
            steps: [
              "步驟 1：分別計算兩溶液所含溶質毫莫耳數：n₁ ＝ " + fmt(c1, 2) + " × " + v1 + " ＝ " + fmt(c1 * v1, 1) + " mmol；n₂ ＝ " + fmt(c2, 2) + " × " + v2 + " ＝ " + fmt(c2 * v2, 1) + " mmol。",
              "步驟 2：總溶質 ＝ " + fmt(c1 * v1 + c2 * v2, 1) + " mmol，混合總體積 ＝ " + v1 + " ＋ " + v2 + " ＝ " + (v1 + v2) + " mL。",
              "步驟 3：混合濃度 CM ＝ " + fmt(c1 * v1 + c2 * v2, 1) + " ÷ " + (v1 + v2) + " ＝ " + fmtFixed(cMix, 2) + " M。"
            ],
            conceptBasis: "同溶質溶液混合守恆公式：CM ＝ (C₁V₁ ＋ C₂V₂) ÷ (V₁ ＋ V₂)。"
          });
        } else {
          // Dilution asking water added: V_water = V2 - V1 (avoid C2 = 1.0 and ensure distinct distractors)
          var dilCases = [
            { c1: 2.4, v1: 50, c2: 0.4 },
            { c1: 3.0, v1: 40, c2: 0.5 },
            { c1: 4.0, v1: 60, c2: 0.8 },
            { c1: 6.0, v1: 50, c2: 1.5 },
            { c1: 5.0, v1: 40, c2: 0.5 },
            { c1: 4.5, v1: 60, c2: 1.5 },
            { c1: 3.6, v1: 50, c2: 0.6 },
            { c1: 8.0, v1: 25, c2: 0.5 }
          ];
          var dc = dilCases[(v + s * 3) % dilCases.length];
          var vScale = 1 + (s % 3) * 0.5;
          var v1d = dc.v1 * vScale;
          var v2d = (dc.c1 * v1d) / dc.c2;
          var vWater = v2d - v1d;
          var dInv = (dc.c2 * v1d) / dc.c1;
          var dNoDiv = v1d * (dc.c1 - dc.c2);
          if (Math.abs(dNoDiv - vWater) < 0.5 || Math.abs(dNoDiv - v2d) < 0.5) {
            dNoDiv = vWater * 0.5;
          }

          return assembleQuestion({
            templateId: "g1-2-u1-gen1",
            difficulty: "basic",
            isExtended: false,
            variantIndex: v,
            seedOffset: s,
            genIndex: 9,
            stem:
              "實驗室現有 " + fmt(dc.c1, 1) + " M 的" + solute + "水溶液 " + fmt(v1d, 1) + " mL，若欲加水稀釋成 " +
              fmt(dc.c2, 1) + " M 的水溶液（假設體積具加成性），則需要額外「加入多少毫升純水」？",
            correct: {
              text: fmt(vWater, 1) + " mL",
              reason:
                "由 C₁V₁ ＝ C₂V₂ 算得稀釋後總體積 V₂ ＝ " + fmt(v2d, 1) + " mL，扣除原體積 " + fmt(v1d, 1) +
                " mL，故需加純水 " + fmt(vWater, 1) + " mL。"
            },
            distractors: [
              {
                text: fmt(v2d, 1) + " mL",
                reason:
                  fmt(v2d, 1) + " mL 是稀釋後的「溶液總體積 V₂」，忘記扣除原有溶液體積 " + fmt(v1d, 1) + " mL。"
              },
              {
                text: fmt(dInv, 1) + " mL",
                reason:
                  "將稀釋比例倒置（誤算為 C₂V₁ ÷ C₁），算出比原體積還小的不合理數值。"
              },
              {
                text: fmt(dNoDiv, 1) + " mL",
                reason:
                  "直接以 V₁ × (C₁ － C₂) 估算而忘記除以稀釋後目標濃度 C₂（" + fmt(dc.c2, 1) + " M）。"
              }
            ],
            steps: [
              "步驟 1：稀釋前後溶質莫耳數不變，列式 C₁V₁ ＝ C₂V₂：" + fmt(dc.c1, 1) + " × " + fmt(v1d, 1) + " ＝ " + fmt(dc.c2, 1) + " × V₂。",
              "步驟 2：解得稀釋後總體積 V₂ ＝ " + fmt(dc.c1 * v1d, 1) + " ÷ " + fmt(dc.c2, 1) + " ＝ " + fmt(v2d, 1) + " mL。",
              "步驟 3：額外加入純水體積 ＝ V₂ － V₁ ＝ " + fmt(v2d, 1) + " － " + fmt(v1d, 1) + " ＝ " + fmt(vWater, 1) + " mL。"
            ],
            conceptBasis: "溶液稀釋定律 C₁V₁ ＝ C₂V₂ 與加水量 ＝ V₂ － V₁。"
          });
        }
      }
    },
    {
      templateId: "g1-2-u1-gen2",
      unitId: "g1-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "溶解度與降溫析出晶體計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var salts = [
          { name: "硝酸鉀（KNO₃）", t1: 60, s1: 110, t2: 20, s2: 30 },
          { name: "氯化銨（NH₄Cl）", t1: 70, s1: 60, t2: 10, s2: 34 },
          { name: "氯酸鉀（KClO₃）", t1: 80, s1: 40, t2: 20, s2: 8 },
          { name: "硫酸銅（CuSO₄）", t1: 80, s1: 56, t2: 20, s2: 20 },
          { name: "硝酸鈉（NaNO₃）", t1: 60, s1: 125, t2: 10, s2: 80 },
          { name: "重鉻酸鉀（K₂Cr₂O₇）", t1: 70, s1: 50, t2: 20, s2: 12 },
          { name: "硝酸鉛（Pb(NO₃)₂）", t1: 60, s1: 90, t2: 20, s2: 54 },
          { name: "溴化鉀（KBr）", t1: 80, s1: 95, t2: 20, s2: 65 }
        ];
        var mults = [1.5, 2.0, 2.5, 3.0, 4.0, 1.2, 3.5, 2.4];
        var salt = salts[(v + s * 3) % salts.length];
        var k = mults[(v + s * 5) % mults.length];
        var mSat = k * (100 + salt.s1);
        var water = 100 * k;
        var initSolute = salt.s1 * k;
        var lowSolute = salt.s2 * k;
        var precip = k * (salt.s1 - salt.s2);
        var dPer100 = salt.s1 - salt.s2;
        var dTrap = (mSat / 100) * (salt.s1 - salt.s2);
        var dAllSolute = initSolute;
        if (Math.abs(dAllSolute - dTrap) < 2.0) {
          dAllSolute = lowSolute;
        }

        return assembleQuestion({
          templateId: "g1-2-u1-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 10,
          stem:
            "已知無水" + salt.name + "在 " + salt.t1 + "°C 時的溶解度為 " + salt.s1 + " g / 100 g 水，在 " +
            salt.t2 + "°C 時的溶解度降為 " + salt.s2 + " g / 100 g 水。今取 " + salt.t1 + "°C 的" + salt.name +
            "飽和溶液 " + fmt(mSat, 1) + " g，緩慢冷卻至 " + salt.t2 + "°C（過程無水分蒸發），理論上最多可析出多少克晶體？",
          correct: {
            text: fmt(precip, 1) + " g",
            reason:
              fmt(mSat, 1) + " g 飽和溶液拆分為水 " + fmt(water, 1) + " g 與溶質 " + fmt(initSolute, 1) +
              " g；降溫至 " + salt.t2 + "°C 時僅能溶 " + fmt(lowSolute, 1) + " g，故析出 " + fmt(precip, 1) + " g。"
          },
          distractors: [
            {
              text: fmt(dPer100, 1) + " g",
              reason:
                fmt(dPer100, 1) + " g 僅是每「100 g 水」的析出量（" + salt.s1 + " － " + salt.s2 + "），忘記乘上本題含水倍數 " + fmt(k, 1) + " 倍。"
            },
            {
              text: fmt(dTrap, 1) + " g",
              reason:
                "誤將「飽和溶液總質量 " + fmt(mSat, 1) + " g」直接當成水的質量計算（" + fmt(mSat / 100, 2) + " × " + dPer100 + "），忽略分母為 100 g 水。"
            },
            {
              text: fmt(dAllSolute, 1) + " g",
              reason:
                dAllSolute === initSolute
                  ? fmt(initSolute, 1) + " g 為原高溫飽和溶液內所含的「總溶質質量」，忘記扣除低溫時仍溶解於水中的 " + fmt(lowSolute, 1) + " g。"
                  : fmt(lowSolute, 1) + " g 為降溫後「仍留在溶液中」的溶質質量，而非析出的晶體質量。"
            }
          ],
          steps: [
            "步驟 1：" + salt.t1 + "°C 時每 100 g 水溶 " + salt.s1 + " g 溶質，構成 " + (100 + salt.s1) + " g 飽和溶液。",
            "步驟 2：題目飽和溶液重 " + fmt(mSat, 1) + " g，恰為 " + fmt(k, 1) + " 倍，故含水 " + fmt(water, 1) + " g、含溶質 " + fmt(initSolute, 1) + " g。",
            "步驟 3：降溫至 " + salt.t2 + "°C 時，" + fmt(water, 1) + " g 水最多可溶 " + fmt(k, 1) + " × " + salt.s2 + " ＝ " + fmt(lowSolute, 1) + " g。",
            "步驟 4：析出晶體質量 ＝ " + fmt(initSolute, 1) + " － " + fmt(lowSolute, 1) + " ＝ " + fmt(precip, 1) + " g。"
          ],
          conceptBasis: "飽和溶液總重拆分（水 : 溶質 ＝ 100 : S₁）與降溫結晶質量計算。"
        });
      }
    },
    {
      templateId: "g1-2-u1-gen3",
      unitId: "g1-2-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 強酸強鹼混合過量與 pH 計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        // Clean excess concentration = coeff * 10^-exp where coeff in {2,4,5,8} so log(coeff) is exact using log 2 = 0.30
        var logMap = { 2: 0.30, 4: 0.60, 5: 0.70, 8: 0.90 };
        var cases = [
          // Acid excess
          { acid: "HCl", a: 1, Ca: 0.20, Va: 60, base: "NaOH", b: 1, Cb: 0.10, Vb: 40, excess: "H+", coeff: 8, exp: 2 }, // 12-4=8/100=8e-2 -> pH 1.10
          { acid: "H₂SO₄", a: 2, Ca: 0.05, Va: 60, base: "NaOH", b: 1, Cb: 0.10, Vb: 40, excess: "H+", coeff: 2, exp: 2 }, // 6-4=2/100=2e-2 -> pH 1.70
          { acid: "HNO₃", a: 1, Ca: 0.10, Va: 80, base: "Ca(OH)₂", b: 2, Cb: 0.05, Vb: 20, excess: "H+", coeff: 6, exp: 2 }, // wait 6 needs log3 -> let's use coeff in {2,4,5,8}!
          { acid: "HCl", a: 1, Ca: 0.10, Va: 70, base: "NaOH", b: 1, Cb: 0.10, Vb: 30, excess: "H+", coeff: 4, exp: 2 }, // 7-3=4/100=4e-2 -> pH 1.40
          // Base excess
          { acid: "HCl", a: 1, Ca: 0.10, Va: 40, base: "NaOH", b: 1, Cb: 0.15, Vb: 60, excess: "OH-", coeff: 5, exp: 2 }, // 9-4=5/100=5e-2 -> pOH 1.30 -> pH 12.70
          { acid: "H₂SO₄", a: 2, Ca: 0.05, Va: 20, base: "Ba(OH)₂", b: 2, Cb: 0.05, Vb: 80, excess: "OH-", coeff: 6, exp: 2 }, // adjust below
          { acid: "HNO₃", a: 1, Ca: 0.05, Va: 40, base: "KOH", b: 1, Cb: 0.10, Vb: 60, excess: "OH-", coeff: 4, exp: 2 }, // 6-2=4/100=4e-2 -> pOH 1.40 -> pH 12.60
          { acid: "HCl", a: 1, Ca: 0.10, Va: 20, base: "Ca(OH)₂", b: 2, Cb: 0.025, Vb: 80, excess: "OH-", coeff: 2, exp: 2 } // 4-2=2/100=2e-2 -> pOH 1.70 -> pH 12.30
        ];
        // Fix index 2 and 5 so every single case uses coeff in {2, 4, 5, 8}
        cases[2] = { acid: "HNO₃", a: 1, Ca: 0.15, Va: 60, base: "Ca(OH)₂", b: 2, Cb: 0.05, Vb: 40, excess: "H+", coeff: 5, exp: 2 }; // 9-4=5/100=5e-2 -> pH 1.30
        cases[5] = { acid: "H₂SO₄", a: 2, Ca: 0.05, Va: 40, base: "Ba(OH)₂", b: 2, Cb: 0.10, Vb: 60, excess: "OH-", coeff: 8, exp: 2 }; // 12-4=8/100=8e-2 -> pOH 1.10 -> pH 12.90

        var c = cases[(v + s * 3) % cases.length];
        // seedOffset shifts concentration power by 10^-(s%2) (i.e., 1x or 0.1x) AND volume scale by (1 + s%3)
        var decShift = s % 2; // 0 => exp=2, 1 => exp=3
        var cScale = decShift === 0 ? 1 : 0.1;
        var vMult = (s % 3) + 1; // 1, 2, 3
        var Ca = c.Ca * cScale;
        var Cb = c.Cb * cScale;
        var Va = c.Va * vMult;
        var Vb = c.Vb * vMult;
        var Vtot = Va + Vb;
        var nH = c.a * Ca * Va;
        var nOH = c.b * Cb * Vb;
        var expVal = c.exp + decShift;
        var expSup = expVal === 2 ? "²" : "³";
        var ionSym = c.excess === "H+" ? "H⁺" : "OH⁻";
        var logC = logMap[c.coeff];
        var pVal = expVal - logC;
        var pH = c.excess === "H+" ? pVal : 14 - pVal;
        var dFlip14 = 14 - pH;
        var dNoLog = c.excess === "H+" ? expVal : 14 - expVal;
        var dWrongSign = c.excess === "H+" ? expVal + logC : 14 - (expVal + logC);

        return assembleQuestion({
          templateId: "g1-2-u1-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 11,
          stem:
            "[超綱延伸] 在 25°C 下，將 " + fmt(Ca, 4) + " M 的強酸 " + c.acid + " " + Va + " mL，與 " +
            fmt(Cb, 4) + " M 的強鹼 " + c.base + " " + Vb + " mL 充分混合（視為完全解離且體積具加成性，已知 log 2 ≈ 0.30），則混合後溶液的 pH 值最接近何者？",
          correct: {
            text: fmtFixed(pH, 2),
            reason:
              "過量離子為 " + ionSym + "，剩餘濃度為 " + c.coeff + " × 10⁻" + expSup + " M，" +
              (c.excess === "H+"
                ? "故 pH ＝ " + expVal + " － log " + c.coeff + " ＝ " + fmtFixed(pH, 2) + "。"
                : "得 pOH ＝ " + expVal + " － log " + c.coeff + " ＝ " + fmtFixed(pVal, 2) + "，故 pH ＝ 14 － " + fmtFixed(pVal, 2) + " ＝ " + fmtFixed(pH, 2) + "。")
          },
          distractors: [
            {
              text: fmtFixed(dFlip14, 2),
              reason:
                c.excess === "OH-"
                  ? "此為 pOH 的數值，鹼性溶液須再以 14 － pOH 換算才能得到 pH。"
                  : "誤將酸性溶液的 pH 又以 14 減去，導致酸鹼性質完全相反。"
            },
            {
              text: fmtFixed(dNoLog, 2),
              reason:
                "僅取科學記號次方數（10⁻" + expSup + "）作答，完全忽略係數 " + c.coeff + " 的對數扣減項（log " + c.coeff + " ＝ " + fmtFixed(logC, 2) + "）。"
            },
            {
              text: fmtFixed(dWrongSign, 2),
              reason:
                "處理 -log(" + c.coeff + " × 10⁻" + expSup + ") 時將「減 log " + c.coeff + "」誤寫成「加 log " + c.coeff + "」。"
            }
          ],
          steps: [
            "步驟 1：計算酸鹼提供的離子毫莫耳數（留意多元酸／鹼價數）：n(H⁺) ＝ " + c.a + " × " + fmt(Ca, 4) + " × " + Va + " ＝ " + fmt(nH, 3) + " mmol；n(OH⁻) ＝ " + c.b + " × " + fmt(Cb, 4) + " × " + Vb + " ＝ " + fmt(nOH, 3) + " mmol。",
            "步驟 2：中和後 " + ionSym + " 過量，剩餘量 ＝ " + fmt(Math.abs(nH - nOH), 3) + " mmol，除以總體積 " + Vtot + " mL 得 [" + ionSym + "] ＝ " + c.coeff + " × 10⁻" + expSup + " M。",
            c.excess === "H+"
              ? "步驟 3：pH ＝ -log(" + c.coeff + " × 10⁻" + expSup + ") ＝ " + expVal + " － " + fmtFixed(logC, 2) + " ＝ " + fmtFixed(pH, 2) + "。"
              : "步驟 3：pOH ＝ -log(" + c.coeff + " × 10⁻" + expSup + ") ＝ " + expVal + " － " + fmtFixed(logC, 2) + " ＝ " + fmtFixed(pVal, 2) + "；25°C 下 pH ＝ 14 － " + fmtFixed(pVal, 2) + " ＝ " + fmtFixed(pH, 2) + "。"
          ],
          conceptBasis: "強酸與強鹼（含多元酸鹼）非等當量混合過量計算與對數 pH／pOH 換算。"
        });
      }
    },

    // ==================== g1-2-u2 (3 generators) ====================
    {
      templateId: "g1-2-u2-gen1",
      unitId: "g1-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "指定元素氧化數計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var items = [
          { f: "KMnO₄", el: "Mn", ox: 7, eq: "(+1) ＋ Mn ＋ 4(-2) ＝ 0", d: [8, 6, -7], r: ["忘記扣除 K 的 +1 電荷，誤得 +8。", "誤把高錳酸根當作錳酸根（MnO₄²⁻）算成 +6。", "移項時正負號寫反，誤得 -7。"] },
          { f: "K₂Cr₂O₇", el: "Cr", ox: 6, eq: "2(+1) ＋ 2Cr ＋ 7(-2) ＝ 0", d: [12, 7, 3], r: ["忘記將 2Cr 的總價數 +12 除以 2。", "將 7 個氧直接誤當成 Cr 為 +7。", "混淆產物 Cr³⁺ 的價態與原重鉻酸根中 Cr 的價態。"] },
          { f: "KClO₃", el: "Cl", ox: 5, eq: "(+1) ＋ Cl ＋ 3(-2) ＝ 0", d: [6, -1, 7], r: ["忘記扣除 K 的 +1 氧化數，誤算 3×2 ＝ +6。", "誤以為氯在所有化合物中都固定為 -1。", "與過氯酸鉀（KClO₄，Cl＝+7）混淆。"] },
          { f: "NaClO", el: "Cl", ox: 1, eq: "(+1) ＋ Cl ＋ (-2) ＝ 0", d: [-1, 2, 3], r: ["誤以為氯在化合物中一律為 -1。", "忘記扣除 Na 的 +1，誤得 +2。", "與亞氯酸鈉（NaClO₂，Cl＝+3）混淆。"] },
          { f: "KClO₄", el: "Cl", ox: 7, eq: "(+1) ＋ Cl ＋ 4(-2) ＝ 0", d: [8, 5, -1], r: ["忘記扣除 K 的 +1 氧化數，誤得 +8。", "與氯酸鉀（KClO₃，Cl＝+5）混淆。", "誤將氯一律套用鹵離子的 -1 價。"] },
          { f: "H₂SO₃", el: "S", ox: 4, eq: "2(+1) ＋ S ＋ 3(-2) ＝ 0", d: [6, 2, -2], r: ["與硫酸（H₂SO₄，S＝+6）混淆。", "誤漏計其中 1 個氧原子而少算 2 價。", "誤以為所有含硫化合物皆如 H₂S 為 -2。"] },
          { f: "Na₂S₂O₃", el: "S（平均）", ox: 2, eq: "2(+1) ＋ 2S ＋ 3(-2) ＝ 0", d: [4, 6, -2], r: ["忘記將 2S 總和 +4 除以 2 得出單個硫平均氧化數。", "與硫酸根（SO₄²⁻，S＝+6）混淆。", "移項符號顛倒，誤將平均氧化數寫成 -2。"] },
          { f: "HNO₃", el: "N", ox: 5, eq: "(+1) ＋ N ＋ 3(-2) ＝ 0", d: [6, 3, -3], r: ["忘記扣除 H 的 +1，誤算為 +6。", "與亞硝酸（HNO₂，N＝+3）混淆。", "誤套用氨（NH₃）中氮的 -3 價。"] },
          { f: "HNO₂", el: "N", ox: 3, eq: "(+1) ＋ N ＋ 2(-2) ＝ 0", d: [5, 4, -3], r: ["與硝酸（HNO₃，N＝+5）混淆。", "忘記扣除 H 的 +1，誤算為 +4。", "移項變號錯誤，誤得 -3。"] },
          { f: "NH₄⁺", el: "N", ox: -3, eq: "N ＋ 4(+1) ＝ +1", d: [-4, 3, -5], r: ["忽略整體帶有 +1 電荷，誤令總和為 0 算得 -4。", "將移項後的負號遺漏，誤寫成 +3。", "計算離子電荷時加錯方向（誤算 -4 － 1 ＝ -5）。"] },
          { f: "N₂H₄（聯胺）", el: "N", ox: -2, eq: "2N ＋ 4(+1) ＝ 0", d: [-4, 2, -3], r: ["忘記將 2 個氮的總和 -4 除以 2。", "移項正負號弄反，誤寫成 +2。", "直接背誦 NH₃ 的 -3 而未依化學式實算。"] },
          { f: "H₃PO₄", el: "P", ox: 5, eq: "3(+1) ＋ P ＋ 4(-2) ＝ 0", d: [8, 3, -3], r: ["忘記扣除 3 個 H 的 +3，誤算為 +8。", "與亞磷酸（H₃PO₃，P＝+3）混淆。", "誤套用磷化氫（PH₃）中磷的 -3 價。"] },
          { f: "H₃PO₃", el: "P", ox: 3, eq: "3(+1) ＋ P ＋ 3(-2) ＝ 0", d: [5, 6, -3], r: ["與磷酸（H₃PO₄，P＝+5）混淆。", "忘記扣除 3 個 H 的 +3，誤算 3×2 ＝ +6。", "移項變號錯誤，誤寫為 -3。"] },
          { f: "C₂O₄²⁻（草酸根）", el: "C", ox: 3, eq: "2C ＋ 4(-2) ＝ -2", d: [4, 6, 5], r: ["忽略離子帶有 2⁻ 電荷，誤令總和為 0 算得 +4。", "忘記將 2C 總和 +6 除以 2。", "將 2⁻ 電荷加反方向（誤算 2C ＝ 10 ⇒ +5）。"] },
          { f: "MnO₄²⁻（錳酸根）", el: "Mn", ox: 6, eq: "Mn ＋ 4(-2) ＝ -2", d: [7, 8, 4], r: ["與高錳酸根（MnO₄⁻，Mn＝+7）混淆。", "忽略離子帶 2⁻ 電荷，誤令總和為 0 算得 +8。", "與二氧化錳（MnO₂，Mn＝+4）混淆。"] },
          { f: "CrO₄²⁻（鉻酸根）", el: "Cr", ox: 6, eq: "Cr ＋ 4(-2) ＝ -2", d: [8, 3, 4], r: ["忽略離子 2⁻ 電荷，誤令總和為 0 算得 +8。", "誤把鉻酸根與綠色的 Cr³⁺ 混淆。", "誤算離子電荷方向，得錯誤數值 +4。"] },
          { f: "IO₃⁻（碘酸根）", el: "I", ox: 5, eq: "I ＋ 3(-2) ＝ -1", d: [6, 7, -1], r: ["忽略離子 -1 電荷，誤令總和為 0 算得 +6。", "將 -1 電荷移項方向寫反，誤算 6 ＋ 1 ＝ +7。", "誤以為碘在化合物中一律為 -1。"] },
          { f: "SO₃²⁻（亞硫酸根）", el: "S", ox: 4, eq: "S ＋ 3(-2) ＝ -2", d: [6, 2, -2], r: ["忽略 2⁻ 電荷或與硫酸根（SO₄²⁻，S＝+6）混淆。", "誤少計 1 個氧的負價而算成 +2。", "與硫離子（S²⁻）的 -2 價混淆。"] },
          { f: "CaH₂（氫化鈣）", el: "H", ox: -1, eq: "(+2) ＋ 2H ＝ 0", d: [1, -2, 0], r: ["忽略金屬氫化物特例，直接套用一般化合物 H ＝ +1。", "忘記將 2H 總和 -2 除以 2。", "誤將化合物中的氫當作單質氫氣（0 價）。"] },
          { f: "OF₂（二氟化氧）", el: "O", ox: 2, eq: "O ＋ 2(-1) ＝ 0", d: [-2, -1, 1], r: ["忽略 F 電負度大於 O（F 恆為 -1），死背氧一律為 -2。", "誤將 OF₂ 當成過氧化物算成 -1。", "漏乘 2 個氟原子而誤算為 +1。"] },
          { f: "Na₂O₂（過氧化鈉）", el: "O", ox: -1, eq: "2(+1) ＋ 2O ＝ 0", d: [-2, 1, 0], r: ["忽略過氧化物特例，直接套用一般氧化物 O ＝ -2。", "移項正負號顛倒，誤寫成 +1。", "誤以為過氧鍵中的氧為 0 價。"] },
          { f: "HCO₃⁻（碳酸氫根）", el: "C", ox: 4, eq: "(+1) ＋ C ＋ 3(-2) ＝ -1", d: [5, 6, 3], r: ["忽略離子 -1 電荷，誤令總和為 0 算得 +5。", "同時遺漏 H(+1) 與 -1 電荷，誤算 3×2 ＝ +6。", "將 -1 電荷方向算反，導致低估成 +3。"] },
          { f: "Fe₂O₃", el: "Fe", ox: 3, eq: "2Fe ＋ 3(-2) ＝ 0", d: [6, 2, -3], r: ["忘記將 2Fe 總和 +6 除以 2。", "與氧化亞鐵（FeO，Fe＝+2）混淆。", "移項未變號，誤寫成 -3。"] },
          { f: "NO₂⁻（亞硝酸根）", el: "N", ox: 3, eq: "N ＋ 2(-2) ＝ -1", d: [4, 5, -3], r: ["忽略離子 -1 電荷，誤令總和為 0 算得 +4。", "與硝酸根（NO₃⁻，N＝+5）混淆。", "移項符號寫反，誤得 -3。"] }
        ];
        var it = items[(v + s * 7) % items.length];

        return assembleQuestion({
          templateId: "g1-2-u2-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 12,
          stem: "在物質 " + it.f + " 中，指定元素 " + it.el + " 的氧化數為下列何者？",
          correct: {
            text: fmtSigned(it.ox),
            reason: "依氧化數總和規則列式：" + it.eq + "，解得 " + it.el + " ＝ " + fmtSigned(it.ox) + "。"
          },
          distractors: [
            { text: fmtSigned(it.d[0]), reason: it.r[0] },
            { text: fmtSigned(it.d[1]), reason: it.r[1] },
            { text: fmtSigned(it.d[2]), reason: it.r[2] }
          ],
          steps: [
            "步驟 1：套用氧化數基本規則（鹼金屬 +1、鹼土金屬 +2、F 恆 -1；一般 H 為 +1、O 為 -2，留意氫化物與過氧化物特例）。",
            "步驟 2：依「化合物氧化數總和 ＝ 0；離子氧化數總和 ＝ 離子電荷」列式：" + it.eq + "。",
            "步驟 3：解得 " + it.el + " ＝ " + fmtSigned(it.ox) + "。"
          ],
          conceptBasis: "化合物與多原子離子氧化數代數計算規則與特例判定。"
        });
      }
    },
    {
      templateId: "g1-2-u2-gen2",
      unitId: "g1-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "氧化還原電子轉移莫耳數計量",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var cases = [
          { sp: "MnO₄⁻", prod: "Mn²⁺", ctx: "在酸性溶液中完全還原為 Mn²⁺", ePer: 5, altE: 7, alt2: 2, detail: "Mn 由 +7 降至 +2，每 1 mol MnO₄⁻ 得 5 mol e⁻", r1: "誤把起始氧化數 +7 直接當作轉移電子數（未扣去終態 +2）。", r2: "誤把產物電荷 +2 直接當作轉移電子數。" },
          { sp: "Cr₂O₇²⁻", prod: "Cr³⁺", ctx: "在酸性溶液中完全還原為 2Cr³⁺", ePer: 6, altE: 3, alt2: 12, detail: "每個 Cr 由 +6 降至 +3（降 3），每 1 mol Cr₂O₇²⁻ 含 2 mol Cr，共得 6 mol e⁻", r1: "僅計算單一 Cr 原子降 3 價，漏乘化學式中的下標 2。", r2: "將總轉移電子數重複乘 2 變成 12 mol/mol。" },
          { sp: "H₂C₂O₄", prod: "CO₂", ctx: "被強氧化劑完全氧化為 2CO₂", ePer: 2, altE: 4, alt2: 6, detail: "每個 C 由 +3 升至 +4（升 1），每 1 mol H₂C₂O₄ 含 2 mol C，共失 2 mol e⁻", r1: "誤把 CO₂ 中碳的氧化數 +4 直接當作每莫耳草酸失電子數。", r2: "誤將每個 C 算成升 3 價（2×3＝6）。" },
          { sp: "Fe₂O₃", prod: "Fe", ctx: "在高爐中與 CO 完全還原為金屬鐵（2Fe）", ePer: 6, altE: 3, alt2: 2, detail: "每個 Fe 由 +3 降至 0（降 3），每 1 mol Fe₂O₃ 含 2 mol Fe，共得 6 mol e⁻", r1: "漏乘 Fe₂O₃ 中的 2 個鐵原子，僅以單原子降 3 價計算。", r2: "誤將係數 2 直接當作總轉移電子數。" },
          { sp: "Al", prod: "Al³⁺", ctx: "與足量稀鹽酸完全反應氧化為 Al³⁺", ePer: 3, altE: 6, alt2: 2, detail: "Al 由 0 升至 +3，每 1 mol Al 失 3 mol e⁻", r1: "套用 2Al ＋ 6H⁺ 反應式的總電子數 6，忘記除以係數 2。", r2: "誤將鋁當成二價金屬（如 Mg、Zn）以 2 mol e⁻ 計算。" },
          { sp: "I₂", prod: "I⁻", ctx: "與還原劑完全反應還原為 2I⁻", ePer: 2, altE: 4, alt2: 3, detail: "每個 I 由 0 降至 -1（降 1），每 1 mol I₂ 含 2 mol I，共得 2 mol e⁻", r1: "重複乘 2 計算成每莫耳 I₂ 得 4 mol e⁻。", r2: "錯估鹵素價態變化為 3 價。" },
          { sp: "HNO₃", prod: "NO", ctx: "作為氧化劑完全還原為一氧化氮（NO）", ePer: 3, altE: 5, alt2: 2, detail: "N 由 +5 降至 +2，每 1 mol 被還原的 HNO₃ 得 3 mol e⁻", r1: "誤將起始氧化數 +5 直接當作轉移電子數（未扣去 NO 中的 +2）。", r2: "誤將產物 NO 的 +2 價直接當作轉移電子數。" },
          { sp: "O₂", prod: "H₂O", ctx: "在燃料電池中完全還原為 2H₂O", ePer: 4, altE: 2, alt2: 8, detail: "每個 O 由 0 降至 -2（降 2），每 1 mol O₂ 含 2 mol O，共得 4 mol e⁻", r1: "漏乘 O₂ 雙原子分子的下標 2，僅以單一氧原子降 2 價計算。", r2: "計算過程中將 4 mol e⁻ 再多乘 2 倍成 8。" }
        ];
        var moles = [0.2, 0.4, 0.5, 0.6, 0.8, 1.2, 1.5, 2.5];
        var c = cases[(v + s * 3) % cases.length];
        var n = moles[(v + s * 5) % moles.length];
        var ans = n * c.ePer;
        var d1 = n * c.altE;
        var d2 = n; // 1:1 misconception (strictly < ans since ePer >= 2)
        var d3 = n * c.alt2;

        return assembleQuestion({
          templateId: "g1-2-u2-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 13,
          stem:
            "當 " + fmt(n, 2) + " mol 的 " + c.sp + " " + c.ctx + " 時，反應過程中總共轉移（獲得或失去）了多少莫耳的電子？",
          correct: {
            text: fmt(ans, 2) + " mol",
            reason: c.detail + "，故 " + fmt(n, 2) + " mol 共轉移 " + fmt(n, 2) + " × " + c.ePer + " ＝ " + fmt(ans, 2) + " mol 電子。"
          },
          distractors: [
            { text: fmt(d1, 2) + " mol", reason: c.r1 },
            {
              text: fmt(d2, 2) + " mol",
              reason: "誤以為物質莫耳數與轉移電子莫耳數恆為 1 : 1，忽略每莫耳 " + c.sp + " 實際轉移 " + c.ePer + " mol 電子。"
            },
            { text: fmt(d3, 2) + " mol", reason: c.r2 }
          ],
          steps: [
            "步驟 1：判定變價元素反應前後的氧化數差（Δox）並乘上每單位微粒所含該元素原子數。",
            "步驟 2：" + c.detail + "。",
            "步驟 3：總轉移電子數 ＝ " + fmt(n, 2) + " mol × " + c.ePer + " ＝ " + fmt(ans, 2) + " mol。"
          ],
          conceptBasis: "氧化還原電子轉移計量：n(e⁻) ＝ n(物質) × 變價原子數 × |Δ氧化數|。"
        });
      }
    },
    {
      templateId: "g1-2-u2-gen3",
      unitId: "g1-2-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 歧化反應轉移電子當量計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        // Each disproportionation reaction has exact stoichiometry: coeff units of reactant -> eUnits mol e- transferred
        var rxns = [
          {
            eq: "Cl₂ ＋ 2NaOH → NaCl ＋ NaClO ＋ H₂O",
            reactant: "Cl₂",
            coeff: 1,
            eUnits: 1,
            wrongAll: 3, // fallback distinct multiplier below
            detail: "每 1 mol Cl₂ 中 1 mol Cl(0→+1) 失 1 mol e⁻、另 1 mol Cl(0→-1) 得 1 mol e⁻，總轉移 1 mol e⁻"
          },
          {
            eq: "3Cl₂ ＋ 6NaOH(熱) → 5NaCl ＋ NaClO₃ ＋ 3H₂O",
            reactant: "Cl₂",
            coeff: 3,
            eUnits: 5,
            detail: "每 3 mol Cl₂（6 mol Cl）中 1 mol Cl(0→+5) 失 5 mol e⁻、5 mol Cl(0→-1) 得 5 mol e⁻，總轉移 5 mol e⁻"
          },
          {
            eq: "2H₂O₂ → 2H₂O ＋ O₂↑",
            reactant: "H₂O₂",
            coeff: 2,
            eUnits: 2,
            detail: "每 2 mol H₂O₂ 中 2 mol O(-1→0) 失 2 mol e⁻、2 mol O(-1→-2) 得 2 mol e⁻，總轉移 2 mol e⁻"
          },
          {
            eq: "3NO₂ ＋ H₂O → 2HNO₃ ＋ NO",
            reactant: "NO₂",
            coeff: 3,
            eUnits: 2,
            detail: "每 3 mol NO₂ 中 2 mol N(+4→+5) 失 2 mol e⁻、1 mol N(+4→+2) 得 2 mol e⁻，總轉移 2 mol e⁻"
          },
          {
            eq: "3S ＋ 6OH⁻ → 2S²⁻ ＋ SO₃²⁻ ＋ 3H₂O",
            reactant: "S",
            coeff: 3,
            eUnits: 4,
            detail: "每 3 mol S 中 1 mol S(0→+4) 失 4 mol e⁻、2 mol S(0→-2) 得 4 mol e⁻，總轉移 4 mol e⁻"
          },
          {
            eq: "3MnO₄²⁻ ＋ 4H⁺ → 2MnO₄⁻ ＋ MnO₂ ＋ 2H₂O",
            reactant: "MnO₄²⁻",
            coeff: 3,
            eUnits: 2,
            detail: "每 3 mol MnO₄²⁻ 中 2 mol Mn(+6→+7) 失 2 mol e⁻、1 mol Mn(+6→+4) 得 2 mol e⁻，總轉移 2 mol e⁻"
          },
          {
            eq: "S₂O₃²⁻ ＋ 2H⁺ → S↓ ＋ SO₂↑ ＋ H₂O",
            reactant: "S₂O₃²⁻",
            coeff: 1,
            eUnits: 2,
            detail: "每 1 mol S₂O₃²⁻（S 平均 +2）中 1 mol S(+2→+4) 失 2 mol e⁻、1 mol S(+2→0) 得 2 mol e⁻，總轉移 2 mol e⁻"
          },
          {
            eq: "P₄ ＋ 3OH⁻ ＋ 3H₂O → PH₃↑ ＋ 3H₂PO₂⁻",
            reactant: "P₄",
            coeff: 1,
            eUnits: 3,
            detail: "每 1 mol P₄ 中 3 mol P(0→+1) 失 3 mol e⁻、1 mol P(0→-3) 得 3 mol e⁻，總轉移 3 mol e⁻"
          }
        ];
        var rxn = rxns[(v + s * 3) % rxns.length];
        var kScales = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0];
        var k = kScales[(v + s * 2) % kScales.length];
        var nReact = k * rxn.coeff;
        var eAns = k * rxn.eUnits;
        var dDouble = eAns * 2; // classic error: summed oxidation e- AND reduction e-!
        var dHalf = eAns * 0.5;
        var dAlt = Math.abs(nReact - eAns) > 0.05 && Math.abs(nReact - dDouble) > 0.05 && Math.abs(nReact - dHalf) > 0.05
          ? nReact
          : eAns * 3;
        var altReason =
          dAlt === nReact
            ? "誤將反應物莫耳數（" + fmt(nReact, 2) + " mol）直接等於轉移電子數，未按實際歧化比例換算。"
            : "誤把全體反應物原子都當作發生最大變價，未區分歧化反應中僅部分原子被氧化、部分被還原。";

        return assembleQuestion({
          templateId: "g1-2-u2-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 14,
          stem:
            "[超綱延伸] 已知某自身氧化還原（歧化）反應的平衡式為：" + rxn.eq + "。若取 " + fmt(nReact, 2) +
            " mol 的 " + rxn.reactant + " 完全參與此歧化反應，則反應中「淨轉移的電子莫耳數」為何？",
          correct: {
            text: fmt(eAns, 2) + " mol",
            reason:
              rxn.detail + "；因此 " + fmt(nReact, 2) + " mol " + rxn.reactant + "（" + fmt(k, 1) +
              " 倍計量）淨轉移電子 ＝ " + fmt(k, 1) + " × " + rxn.eUnits + " ＝ " + fmt(eAns, 2) + " mol。"
          },
          distractors: [
            {
              text: fmt(dDouble, 2) + " mol",
              reason:
                "重複計算了氧化半反應失去與還原半反應得到的電子總和（誤乘 2 倍）；轉移電子數應只計單向流過之電子量。"
            },
            {
              text: fmt(dHalf, 2) + " mol",
              reason:
                "計算歧化半反應當量時多除了一次 2，導致轉移電子數減半。"
            },
            {
              text: fmt(dAlt, 2) + " mol",
              reason: altReason
            }
          ],
          steps: [
            "步驟 1：找出歧化元素在反應物與兩產物中的氧化數變化，單獨計算「被氧化部分總失電子數」（必等於被還原部分總得電子數）。",
            "步驟 2：" + rxn.detail + "。",
            "步驟 3：本題反應物為 " + fmt(nReact, 2) + " mol（為平衡式係數 " + rxn.coeff + " 的 " + fmt(k, 1) + " 倍），故淨轉移電子 ＝ " + fmt(k, 1) + " × " + rxn.eUnits + " ＝ " + fmt(eAns, 2) + " mol。"
          ],
          conceptBasis: "自身氧化還原（歧化反應）淨轉移電子數計算（只計單向失電子或得電子，切勿重複相加）。"
        });
      }
    },

    // ==================== g1-2-u3 (3 generators) ====================
    {
      templateId: "g1-2-u3-gen1",
      unitId: "g1-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "有機化合物官能基與分子式配對",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var orgs = [
          { name: "乙醇", struct: "CH₃CH₂OH", fg: "羥基（–OH，醇類）", mf: "C₂H₆O", wrongFG: "羧基（–COOH，羧酸）", wrongMF: "C₂H₅O", wrongFG2: "醚基（–O–，醚類）" },
          { name: "乙酸", struct: "CH₃COOH", fg: "羧基（–COOH，羧酸）", mf: "C₂H₄O₂", wrongFG: "酯基（–COO–，酯類）", wrongMF: "C₂H₆O₂", wrongFG2: "羥基（–OH，醇類）" },
          { name: "乙酸乙酯", struct: "CH₃COOCH₂CH₃", fg: "酯基（–COO–，酯類）", mf: "C₄H₈O₂", wrongFG: "醚基（–O–，醚類）", wrongMF: "C₄H₁₀O₂", wrongFG2: "酮基（–CO–，酮類）" },
          { name: "二甲醚", struct: "CH₃OCH₃", fg: "醚基（–O–，醚類）", mf: "C₂H₆O", wrongFG: "酮基（–CO–，酮類）", wrongMF: "C₂H₄O", wrongFG2: "酯基（–COO–，酯類）" },
          { name: "丙酮", struct: "CH₃COCH₃", fg: "酮基（–CO–，酮類）", mf: "C₃H₆O", wrongFG: "醛基（–CHO，醛類）", wrongMF: "C₃H₈O", wrongFG2: "醚基（–O–，醚類）" },
          { name: "乙醛", struct: "CH₃CHO", fg: "醛基（–CHO，醛類）", mf: "C₂H₄O", wrongFG: "酮基（–CO–，酮類）", wrongMF: "C₂H₆O", wrongFG2: "羥基（–OH，醇類）" },
          { name: "甲酸", struct: "HCOOH", fg: "羧基（–COOH，羧酸）", mf: "CH₂O₂", wrongFG: "酯基（–COO–，酯類）", wrongMF: "CH₄O₂", wrongFG2: "酮基（–CO–，酮類）" },
          { name: "甲醇", struct: "CH₃OH", fg: "羥基（–OH，醇類）", mf: "CH₄O", wrongFG: "醛基（–CHO，醛類）", wrongMF: "CH₃O", wrongFG2: "醚基（–O–，醚類）" },
          { name: "丙酸", struct: "CH₃CH₂COOH", fg: "羧基（–COOH，羧酸）", mf: "C₃H₆O₂", wrongFG: "酯基（–COO–，酯類）", wrongMF: "C₃H₈O₂", wrongFG2: "醛基（–CHO，醛類）" },
          { name: "乙酸甲酯", struct: "CH₃COOCH₃", fg: "酯基（–COO–，酯類）", mf: "C₃H₆O₂", wrongFG: "羧基（–COOH，羧酸）", wrongMF: "C₃H₈O₂", wrongFG2: "醚基（–O–，醚類）" },
          { name: "甲酸乙酯", struct: "HCOOCH₂CH₃", fg: "酯基（–COO–，酯類）", mf: "C₃H₆O₂", wrongFG: "醚基（–O–，醚類）", wrongMF: "C₃H₈O", wrongFG2: "羧基（–COOH，羧酸）" },
          { name: "乙醚", struct: "CH₃CH₂OCH₂CH₃", fg: "醚基（–O–，醚類）", mf: "C₄H₁₀O", wrongFG: "酯基（–COO–，酯類）", wrongMF: "C₄H₈O", wrongFG2: "羥基（–OH，醇類）" },
          { name: "甲醛", struct: "HCHO", fg: "醛基（–CHO，醛類）", mf: "CH₂O", wrongFG: "酮基（–CO–，酮類）", wrongMF: "CH₄O", wrongFG2: "羧基（–COOH，羧酸）" },
          { name: "丁酮", struct: "CH₃COCH₂CH₃", fg: "酮基（–CO–，酮類）", mf: "C₄H₈O", wrongFG: "醛基（–CHO，醛類）", wrongMF: "C₄H₁₀O", wrongFG2: "酯基（–COO–，酯類）" },
          { name: "正丙醇", struct: "CH₃CH₂CH₂OH", fg: "羥基（–OH，醇類）", mf: "C₃H₈O", wrongFG: "醚基（–O–，醚類）", wrongMF: "C₃H₆O", wrongFG2: "醛基（–CHO，醛類）" },
          { name: "甲胺", struct: "CH₃NH₂", fg: "胺基（–NH₂，胺類）", mf: "CH₅N", wrongFG: "醯胺基（–CONH₂）", wrongMF: "CH₃N", wrongFG2: "硝基（–NO₂）" }
        ];
        var o = orgs[(v + s * 5) % orgs.length];

        return assembleQuestion({
          templateId: "g1-2-u3-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 15,
          stem:
            "已知有機化合物「" + o.name + "」的示性式為 " + o.struct + "，則其主要「官能基類別」與「分子式」的正確配對為何？",
          correct: {
            text: o.fg + "；分子式 " + o.mf,
            reason:
              "由示性式 " + o.struct + " 可辨識其核心官能基為" + o.fg + "，且各元素原子加總為 " + o.mf + "。"
          },
          distractors: [
            {
              text: o.wrongFG + "；分子式 " + o.mf,
              reason:
                "分子式計數正確，但官能基辨識混淆：" + o.struct + " 含有的是" + o.fg + "，而非" + o.wrongFG + "。"
            },
            {
              text: o.fg + "；分子式 " + o.wrongMF,
              reason:
                "官能基判斷正確，但加總示性式中的氫或氧原子個數出錯（正確分子式應為 " + o.mf + "）。"
            },
            {
              text: o.wrongFG2 + "；分子式 " + o.wrongMF,
              reason:
                "官能基分類與分子式原子總數兩者皆有誤（正確應為" + o.fg + "與 " + o.mf + "）。"
            }
          ],
          steps: [
            "步驟 1：從示性式 " + o.struct + " 圈出特徵原子團，判別官能基屬於" + o.fg + "。",
            "步驟 2：逐一統計示性式中所有 C、H、O（或 N）原子總數，合併寫出分子式 " + o.mf + "。"
          ],
          conceptBasis: "常見有機官能基結構特徵（醇、羧酸、酯、醚、醛、酮、胺）與示性式轉分子式。"
        });
      }
    },
    {
      templateId: "g1-2-u3-gen2",
      unitId: "g1-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "綠色化學原子經濟百分率計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var rxns = [
          { eq: "CH₃COOH(60) ＋ C₂H₅OH(46) → CH₃COOC₂H₅(88) ＋ H₂O(18)", target: "乙酸乙酯（CH₃COOC₂H₅）", num: 88, den: 106, byp: 18, oneR: 60 },
          { eq: "CaCO₃(100) → CaO(56) ＋ CO₂(44)", target: "氧化鈣（CaO）", num: 56, den: 100, byp: 44, oneR: 56 },
          { eq: "Fe₂O₃(160) ＋ 3CO(3×28) → 2Fe(2×56) ＋ 3CO₂(3×44)", target: "金屬鐵（2Fe）", num: 112, den: 244, byp: 132, oneR: 160, singleM: 56 },
          { eq: "C₂H₅Br(109) ＋ NaOH(40) → C₂H₅OH(46) ＋ NaBr(103)", target: "乙醇（C₂H₅OH）", num: 46, den: 149, byp: 103, oneR: 109 },
          { eq: "2KClO₃(2×122.5) → 2KCl(2×74.5) ＋ 3O₂(3×32)", target: "氧氣（3O₂）", num: 96, den: 245, byp: 149, oneR: 122.5, singleM: 32 },
          { eq: "CH₄(16) ＋ H₂O(18) → CO(28) ＋ 3H₂(3×2)", target: "氫氣（3H₂）", num: 6, den: 34, byp: 28, oneR: 16, singleM: 2 },
          { eq: "C₆H₁₂O₆(180) → 2C₂H₅OH(2×46) ＋ 2CO₂(2×44)", target: "乙醇（2C₂H₅OH）", num: 92, den: 180, byp: 88, oneR: 90, singleM: 46 },
          { eq: "Zn(65) ＋ 2HCl(2×36.5) → ZnCl₂(136) ＋ H₂(2)", target: "氯化鋅（ZnCl₂）", num: 136, den: 138, byp: 2, oneR: 73 },
          { eq: "Ca(OH)₂(74) ＋ CO₂(44) → CaCO₃(100) ＋ H₂O(18)", target: "碳酸鈣（CaCO₃）", num: 100, den: 118, byp: 18, oneR: 74 },
          { eq: "C₂H₄(28) ＋ H₂O(18) → C₂H₅OH(46)", target: "乙醇（C₂H₅OH）", num: 46, den: 46, byp: 0, oneR: 28 },
          { eq: "N₂(28) ＋ 3H₂(3×2) → 2NH₃(2×17)", target: "氨氣（2NH₃）", num: 34, den: 34, byp: 0, oneR: 28, singleM: 17 },
          { eq: "CH₃OH(32) ＋ CO(28) → CH₃COOH(60)", target: "乙酸（CH₃COOH）", num: 60, den: 60, byp: 0, oneR: 32 }
        ];
        var r = rxns[(v + s * 3) % rxns.length];
        var ae = (r.num / r.den) * 100;

        var used = {};
        used[fmtFixed(ae, 1)] = true;
        var dists = [];
        function addD(val, reason) {
          var key = fmtFixed(val, 1);
          if (!used[key] && val > 0 && val <= 100 && dists.length < 3) {
            used[key] = true;
            dists.push({ text: key + "%", reason: reason });
          }
        }

        if (r.byp > 0) {
          addD((r.byp / r.den) * 100, "此為「副產物」占所有反應物總質量的比例（100% － 原子經濟），而非目標產物比例。");
        }
        if (r.singleM) {
          addD((r.singleM / r.den) * 100, "計算分子時忘記將目標產物分子量乘上反應式係數，導致原子經濟大幅低估。");
        }
        if (r.oneR < r.den && (r.oneR / r.den) * 100 !== ae) {
          addD((r.oneR / r.den) * 100, "誤以單一反應物分子量除以總反應物重，未將目標產物總分子量置於分子。");
        }
        addD(ae * 0.5, "計算過程將原子經濟誤除以 2（漏計係數或重複加總分母）。");
        addD(Math.min(99.5, ae > 50 ? ae - 15.0 : ae + 15.0), "代入反應物總分子量時遺漏部分反應物係數或計算錯誤。");
        addD(Math.max(10.0, ae > 30 ? ae - 25.0 : ae + 25.0), "未依正確化學計量式加總全部反應物總質量。");

        return assembleQuestion({
          templateId: "g1-2-u3-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 16,
          stem:
            "綠色化學定義「原子經濟(%) ＝ [目標產物係數×分子量 ÷ 所有反應物總分子量] × 100%」。已知某製程反應式與括號內式量為：" +
            r.eq + "，若目標產物為" + r.target + "，則此反應的原子經濟最接近下列何者？",
          correct: {
            text: fmtFixed(ae, 1) + "%",
            reason:
              "目標產物總重 ＝ " + r.num + "，所有反應物總重 ＝ " + r.den + "，故原子經濟 ＝ (" + r.num + " ÷ " +
              r.den + ") × 100% ＝ " + fmtFixed(ae, 1) + "%。"
          },
          distractors: dists,
          steps: [
            "步驟 1：計算所有反應物總質量（依係數加總）＝ " + r.den + "。",
            "步驟 2：計算目標產物" + r.target + "的總質量 ＝ " + r.num + "。",
            "步驟 3：原子經濟 ＝ (" + r.num + " ÷ " + r.den + ") × 100% ≈ " + fmtFixed(ae, 1) + "%。"
          ],
          conceptBasis: "綠色化學原子經濟（Atom Economy）計算與加成反應 100% 原子經濟特徵。"
        });
      }
    },
    {
      templateId: "g1-2-u3-gen3",
      unitId: "g1-2-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 綠色化學 E-因子與溶劑回收計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var eVals = [0.5, 1.2, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0];
        // Note: rVals deliberately exclude 1.0 so (e + r) never collides with (e + 1)!
        var rVals = [0.5, 1.5, 2.0, 2.5];
        var prodBases = [20, 40, 50, 80, 100, 60, 120, 200];

        var eVal = eVals[(v + s * 3) % eVals.length];
        var rVal = rVals[(v + s) % rVals.length];
        var prodScale = 1 + (s % 3) * 0.5;
        var mProd = prodBases[(v + s * 5) % prodBases.length] * prodScale;
        var mWaste = eVal * mProd;
        var mRec = rVal * mProd;
        var mIn = mProd + mWaste + mRec;

        var dNoRec = (mWaste + mRec) / mProd; // eVal + rVal
        var dFracIn = mWaste / mIn; // always < eVal
        var dNoProd = (mIn - mRec) / mProd; // eVal + 1

        return assembleQuestion({
          templateId: "g1-2-u3-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 17,
          stem:
            "[超綱延伸] 綠色化學「環境因子（E-factor）」定義為：E-factor ＝ 實際排放的淨廢棄物總質量 ÷ 獲得目標產物質量（回收再利用的溶劑不計入淨廢棄物）。某特用化學廠投入總計 " +
            fmt(mIn, 1) + " kg 的原料與反應溶劑，最終分離純化獲得目標產物 " + fmt(mProd, 1) +
            " kg，並成功蒸餾回收再利用溶劑 " + fmt(mRec, 1) + " kg（其餘皆為廢棄副產物與損耗溶劑）。則此製程的 E-factor 為多少？",
          correct: {
            text: fmtFixed(eVal, 2),
            reason:
              "淨廢棄物 ＝ " + fmt(mIn, 1) + " － " + fmt(mProd, 1) + " － " + fmt(mRec, 1) + " ＝ " + fmt(mWaste, 1) +
              " kg，除以目標產物 " + fmt(mProd, 1) + " kg 得 E-factor ＝ " + fmtFixed(eVal, 2) + "。"
          },
          distractors: [
            {
              text: fmtFixed(dNoRec, 2),
              reason:
                "未扣除已成功回收再利用的溶劑（" + fmt(mRec, 1) + " kg），誤將回收溶劑計入廢棄物導致 E-factor 偏高。"
            },
            {
              text: fmtFixed(dFracIn, 2),
              reason:
                "分母誤除以「總投入原料與溶劑質量（" + fmt(mIn, 1) + " kg）」，算出的是廢棄物占總投入比例而非 E-factor（分母須為產物質量）。"
            },
            {
              text: fmtFixed(dNoProd, 2),
              reason:
                "計算淨廢棄物時僅扣除了回收溶劑而忘記扣除目標產物本身（" + fmt(mProd, 1) + " kg），導致 E-factor 多出 1.00。"
            }
          ],
          steps: [
            "步驟 1：依質量守恆求淨廢棄物總質量：m廢棄物 ＝ m總投入 － m產物 － m回收溶劑 ＝ " + fmt(mIn, 1) + " － " + fmt(mProd, 1) + " － " + fmt(mRec, 1) + " ＝ " + fmt(mWaste, 1) + " kg。",
            "步驟 2：代入 E-factor 定義：E-factor ＝ m廢棄物 ÷ m產物 ＝ " + fmt(mWaste, 1) + " ÷ " + fmt(mProd, 1) + " ＝ " + fmtFixed(eVal, 2) + "。"
          ],
          conceptBasis: "綠色化學環境因子（E-factor ＝ 淨廢棄物質量 ÷ 目標產物質量）與溶劑回收減廢計量。"
        });
      }
    }
  ];

  window.CHEM_EXTRA_G1 = {
    gradeId: "g1",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
