// 台灣高中化學全年級互動學習網 — 高二（選修化學 I～II）5 倍混合擴充題庫
// 包含 6 單元 × 10 題手寫精選素養／實驗新題（共 60 題）＋ 18 組參數化題目產生器（預設展開 144 題）
// 嚴格採用全域掛載（window.CHEM_EXTRA_G2），無 ES Module，完全相容本機 file:// 開啟
(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function fmt(num, digits) {
    var v = Number(num);
    if (!isFinite(v)) throw new Error("Non-finite value in chem g2 generator");
    if (digits === 0) return String(Math.round(v));
    var out = v.toFixed(digits);
    return Number(out) === 0 ? (0).toFixed(digits) : out;
  }

  function fmtSigned(num, digits) {
    var v = Number(num);
    if (!isFinite(v)) throw new Error("Non-finite value in chem g2 generator");
    var absStr = digits === 0 ? String(Math.round(Math.abs(v))) : Math.abs(v).toFixed(digits);
    if (Number(absStr) === 0) return "0";
    return (v > 0 ? "+" : "-") + absStr;
  }

  function fmtSci(num) {
    var v = Number(num);
    if (!isFinite(v)) throw new Error("Non-finite value in fmtSci");
    if (v === 0) return "0";
    var abs = Math.abs(v);
    if (abs >= 0.01 && abs < 10000) {
      if (abs >= 100) return v.toFixed(0);
      if (abs >= 10) return v.toFixed(1);
      if (abs >= 1) return v.toFixed(2);
      if (abs >= 0.1) return v.toFixed(3);
      return v.toFixed(4);
    }
    var exp = Math.floor(Math.log(abs) / Math.LN10);
    var mant = v / Math.pow(10, exp);
    return mant.toFixed(2) + " × 10^" + exp;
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
      difficulty: cfg.difficulty,
      isExtended: Boolean(cfg.isExtended),
      sourceTag: cfg.isExtended ? "[超綱延伸] 參數化演練" : "參數化演練",
      questionType: "parametric",
      templateId: cfg.templateId,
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
    "g2-1-u1": [
      {
        id: "g2-1-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考精選",
        stem: "依反應 2Al(s) + 3Cl2(g) → 2AlCl3(s)（原子量 Al = 27、Cl = 35.5），將 5.4 g 鋁粉與 28.4 g 氯氣置於密閉容器中完全反應。試問限量試劑與反應後剩餘反應物的質量分別為何？",
        options: [
          { label: "A", text: "Al 為限量試劑，反應後剩餘 7.1 g Cl2" },
          { label: "B", text: "Cl2 為限量試劑，反應後剩餘 1.8 g Al" },
          { label: "C", text: "Al 為限量試劑，反應後剩餘 14.2 g Cl2" },
          { label: "D", text: "兩者恰好完全反應，無任何反應物剩餘" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：換算各反應物莫耳數：n(Al) = 5.4 / 27 = 0.20 mol；n(Cl2) = 28.4 / 71 = 0.40 mol。",
            "步驟 2：比較「莫耳數 ÷ 係數」：Al 為 0.20 / 2 = 0.10；Cl2 為 0.40 / 3 ≈ 0.133，故 Al 為限量試劑。",
            "步驟 3：0.20 mol Al 消耗 Cl2 = 0.20 × (3/2) = 0.30 mol，剩餘 Cl2 = 0.40 - 0.30 = 0.10 mol。",
            "步驟 4：剩餘 Cl2 質量 = 0.10 × 71 = 7.1 g。"
          ],
          conceptBasis: "限量試劑由「莫耳數除以平衡係數」最小者決定，再按係數比反推過量試劑之消耗與剩餘量。",
          optionAnalysis: {
            A: "正確原因：Al 的計量比值 0.10 小於 Cl2 的 0.133，為限量試劑，消耗 0.30 mol Cl2 後剩餘 0.10 mol（7.1 g）。",
            B: "錯誤原因：誤將莫耳數比當作 1 : 1 或將係數 2 與 3 反置，導致錯判 Cl2 為限量試劑。",
            C: "錯誤原因：誤把 0.20 mol Al 消耗的 Cl2 算成 0.20 mol（係數比誤用 1 : 1），得出剩餘 0.20 mol（14.2 g）。",
            D: "錯誤原因：兩者莫耳數比為 0.20 : 0.40 = 1 : 2，並非平衡係數比 2 : 3，不可能恰好完全反應。"
          }
        }
      },
      {
        id: "g2-1-u1-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎觀念",
        stem: "已知 25°C 下甲烷完全燃燒生成液態水的熱化學方程式為 CH4(g) + 2O2(g) → CO2(g) + 2H2O(l)，ΔH = -890 kJ；且水的莫耳汽化熱 H2O(l) → H2O(g) 為 +44 kJ/mol。試求反應 CH4(g) + 2O2(g) → CO2(g) + 2H2O(g) 的反應熱 ΔH 為何？",
        options: [
          { label: "A", text: "-978 kJ" },
          { label: "B", text: "-846 kJ" },
          { label: "C", text: "-802 kJ" },
          { label: "D", text: "+802 kJ" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：目標反應可由「生成 2H2O(l)」加上「2 mol 液態水汽化為氣態水」組合而成。",
            "步驟 2：2 mol H2O(l) → 2 mol H2O(g) 需吸收熱量 2 × (+44) = +88 kJ。",
            "步驟 3：加總得 ΔH = -890 + 88 = -802 kJ。"
          ],
          conceptBasis: "生成氣態水較生成液態水少放出汽化熱，須將汽化熱乘上水的平衡係數後相加。",
          optionAnalysis: {
            A: "錯誤原因：將液態水汽化誤當作放熱（-890 - 88 = -978 kJ），相變吸放熱方向顛倒。",
            B: "錯誤原因：忘記反應生成 2 mol 水須將汽化熱乘以 2，誤算為 -890 + 44 = -846 kJ。",
            C: "正確原因：-890 + 2 × (+44) = -802 kJ，生成氣態水放出的淨熱量較少。",
            D: "錯誤原因：燃燒反應必為放熱反應（ΔH < 0），正負號標示相反。"
          }
        }
      },
      {
        id: "g2-1-u1-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考精選",
        stem: "已知液態乙醇 C2H5OH(l)（分子量 46）的標準莫耳燃燒熱 ΔHc° = -1366 kJ/mol。若在標準狀態下將 11.5 g 乙醇完全燃燒，共可放出多少 kJ 的熱量？",
        options: [
          { label: "A", text: "683.0 kJ" },
          { label: "B", text: "341.5 kJ" },
          { label: "C", text: "170.8 kJ" },
          { label: "D", text: "5464 kJ" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：計算乙醇莫耳數：n = 11.5 / 46 = 0.25 mol。",
            "步驟 2：燃燒 1 mol 乙醇放熱 1366 kJ，故 0.25 mol 放熱 = 0.25 × 1366 = 341.5 kJ。"
          ],
          conceptBasis: "反應總放熱量與參與反應的物質莫耳數成正比：Q = n × |ΔHc°|。",
          optionAnalysis: {
            A: "錯誤原因：誤將 11.5 g 換算為 0.50 mol（把乙醇分子量錯算為 23），算得 0.50 × 1366 = 683.0 kJ。",
            B: "正確原因：11.5 g 恰好為 0.25 mol 乙醇，完全燃燒放出 1366 / 4 = 341.5 kJ。",
            C: "錯誤原因：誤除以 8（將 0.25 mol 再減半為 0.125 mol），得 170.8 kJ。",
            D: "錯誤原因：將莫耳數換算倒反，誤用 1366 ÷ 0.25 = 5464 kJ。"
          }
        }
      },
      {
        id: "g2-1-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "已知 25°C、1 atm 下三種氣體的標準莫耳燃燒熱 ΔHc°（kJ/mol）為：C2H2(g) = -1300、H2(g) = -286、C2H6(g) = -1560。試計算乙炔完全加氫反應 C2H2(g) + 2H2(g) → C2H6(g) 的標準反應熱 ΔH° 為何？",
        options: [
          { label: "A", text: "+312 kJ" },
          { label: "B", text: "-26 kJ" },
          { label: "C", text: "-3432 kJ" },
          { label: "D", text: "-312 kJ" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：利用莫耳燃燒熱求反應熱公式：ΔH° = Σ ΔHc°(反應物) - Σ ΔHc°(生成物)。",
            "步驟 2：反應物燃燒熱總和 = 1 × (-1300) + 2 × (-286) = -1300 - 572 = -1872 kJ。",
            "步驟 3：生成物燃燒熱總和 = 1 × (-1560) = -1560 kJ。",
            "步驟 4：ΔH° = -1872 - (-1560) = -312 kJ。"
          ],
          conceptBasis: "由燃燒熱求反應熱為「反減生」：ΔH° = Σ ΔHc°(反應物) - Σ ΔHc°(生成物)，方向與生成熱公式相反。",
          optionAnalysis: {
            A: "錯誤原因：將燃燒熱公式與生成熱公式搞混，誤算成「生減反」(-1560) - (-1872) = +312 kJ。",
            B: "錯誤原因：忘記 H2 係數為 2，誤算為 -1300 + (-286) - (-1560) = -26 kJ。",
            C: "錯誤原因：減去負數時未變號，誤算成 -1872 - 1560 = -3432 kJ。",
            D: "正確原因：依平衡係數加權後套用「反減生」算得 -1872 + 1560 = -312 kJ。"
          }
        }
      },
      {
        id: "g2-1-u1-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "已知氣態平均鍵能（kJ/mol）為：C=C = 614、C-C = 348、C-H = 413、H-H = 436。試以此鍵能估算乙烯加氫反應 C2H4(g) + H2(g) → C2H6(g) 的反應熱 ΔH 約為何？",
        options: [
          { label: "A", text: "-124 kJ" },
          { label: "B", text: "+124 kJ" },
          { label: "C", text: "+289 kJ" },
          { label: "D", text: "-289 kJ" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：計算反應物斷鍵總能量：4 個 C-H + 1 個 C=C + 1 個 H-H = 4(413) + 614 + 436 = 2702 kJ（或僅計變動鍵：C=C + H-H = 1050 kJ）。",
            "步驟 2：計算生成物成鍵總能量：6 個 C-H + 1 個 C-C = 6(413) + 348 = 2826 kJ（或僅計新成鍵：C-C + 2 C-H = 1174 kJ）。",
            "步驟 3：ΔH ≈ Σ BE(斷鍵) - Σ BE(成鍵) = 2702 - 2826 = 1050 - 1174 = -124 kJ。"
          ],
          conceptBasis: "鍵能估算氣相反應熱：ΔH ≈ Σ BE(反應物斷鍵) - Σ BE(生成物成鍵)。",
          optionAnalysis: {
            A: "正確原因：斷鍵吸熱 1050 kJ 減去新成鍵放熱 1174 kJ，淨放熱 124 kJ（ΔH = -124 kJ）。",
            B: "錯誤原因：將鍵能公式誤用成「成鍵減斷鍵」，造成反應吸放熱符號相反。",
            C: "錯誤原因：誤以為加氫僅多形成 1 個 C-H 鍵而非 2 個 C-H 鍵，算成 1050 - (348 + 413) = +289 kJ。",
            D: "錯誤原因：少算 1 個新生成的 C-H 鍵且又將斷成鍵方向反減，得 -289 kJ。"
          }
        }
      },
      {
        id: "g2-1-u1-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究",
        stem: "某生於絕熱保麗龍杯卡計中，將 50.0 mL 的 1.00 M HCl(aq) 與 50.0 mL 的 1.00 M NaOH(aq)（初溫皆為 25.0°C）迅速混合，測得最高溫度為 31.8°C。假設混合液密度為 1.00 g/mL、比熱為 4.18 J/(g·°C) 且忽略卡計吸熱，則此實驗測得生成 1 mol 水的中和熱 ΔHneut 約為何？",
        options: [
          { label: "A", text: "+56.8 kJ/mol" },
          { label: "B", text: "-56.8 kJ/mol" },
          { label: "C", text: "-28.4 kJ/mol" },
          { label: "D", text: "-113.7 kJ/mol" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：混合溶液總體積 = 50.0 + 50.0 = 100.0 mL，總質量 m = 100.0 g；溫升 ΔT = 31.8 - 25.0 = 6.8°C。",
            "步驟 2：溶液吸收熱量 q液 = m·s·ΔT = 100.0 × 4.18 × 6.8 = 2842.4 J ≈ 2.842 kJ。",
            "步驟 3：生成 H2O 莫耳數 n = 0.0500 L × 1.00 M = 0.0500 mol。",
            "步驟 4：因溶液升溫代表酸鹼中和放熱，ΔHneut = -2.842 / 0.0500 = -56.8 kJ/mol。"
          ],
          conceptBasis: "簡易量熱法：q反應 = -q溶液 = -m·s·ΔT，莫耳中和熱 ΔHneut = q反應 / n(H2O)。",
          optionAnalysis: {
            A: "錯誤原因：混合後溫度升高代表系統釋出熱量給水溶液，ΔH 必為負值而非正值。",
            B: "正確原因：溶液總質量 100.0 g 吸熱 2.842 kJ，除以生成水 0.0500 mol 並加負號得 -56.8 kJ/mol。",
            C: "錯誤原因：將溶液總質量誤代單一溶液 50.0 g（或將水莫耳數誤加為 0.10 mol），導致數值減半。",
            D: "錯誤原因：將 0.0500 mol 錯算為 0.0250 mol，使算出的中和熱絕對值放大為 2 倍。"
          }
        }
      },
      {
        id: "g2-1-u1-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "某化工製程由原料 A 經兩段連續反應製備產物 C：步驟一 A → B 的百分產率為 80%，步驟二 B → C 的百分產率為 75%（各步驟反應係數均為 1 : 1）。若工廠欲實際取得 6.0 mol 產物 C，至少須投入多少 mol 原料 A？",
        options: [
          { label: "A", text: "3.6 mol" },
          { label: "B", text: "7.7 mol" },
          { label: "C", text: "10.0 mol" },
          { label: "D", text: "12.0 mol" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：多段連續反應的總產率為各階段產率相乘：總產率 = 80% × 75% = 0.80 × 0.75 = 0.60（60%）。",
            "步驟 2：由「實際產量 = 投入量 × 總產率」反推：n(A) = 6.0 / 0.60 = 10.0 mol。"
          ],
          conceptBasis: "串聯多步驟反應的總產率為各步產率之連乘積：Y總 = Y1 × Y2 × ...。",
          optionAnalysis: {
            A: "錯誤原因：將總產率 0.60 誤乘於目標產量 6.0 mol（6.0 × 0.60 = 3.6），未考慮產率小於 100% 時投入原料必多於目標產量。",
            B: "錯誤原因：誤取兩步產率的算術平均 77.5%（6.0 / 0.775 ≈ 7.7），連續反應產率應相乘而非取平均。",
            C: "正確原因：總產率 60%，故須投入 6.0 / 0.60 = 10.0 mol 原料 A。",
            D: "錯誤原因：誤將產率損失率錯算成 50%（6.0 / 0.50 = 12.0 mol），與 0.80 × 0.75 = 0.60 不符。"
          }
        }
      },
      {
        id: "g2-1-u1-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科挑戰",
        stem: "已知 25°C、1 atm 下兩種碳同素異形體的莫耳燃燒熱：\n(1) C(石墨, s) + O2(g) → CO2(g)，ΔH1 = -393.5 kJ\n(2) C(鑽石, s) + O2(g) → CO2(g)，ΔH2 = -395.4 kJ\n試求相變反應 C(石墨, s) → C(鑽石, s) 的 ΔH° 及常溫常壓下兩者的熱力學安定性比較為何？",
        options: [
          { label: "A", text: "ΔH° = -1.9 kJ/mol，鑽石比石墨安定" },
          { label: "B", text: "ΔH° = -1.9 kJ/mol，石墨比鑽石安定" },
          { label: "C", text: "ΔH° = +1.9 kJ/mol，鑽石比石墨安定" },
          { label: "D", text: "ΔH° = +1.9 kJ/mol，石墨比鑽石安定" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：由赫斯定律將式 (1) 減去式 (2) 得：C(石墨, s) → C(鑽石, s)。",
            "步驟 2：ΔH° = ΔH1 - ΔH2 = -393.5 - (-395.4) = +1.9 kJ/mol。",
            "步驟 3：因石墨轉變為鑽石須吸熱（ΔH° > 0），代表鑽石的焓高於石墨；能量越低越安定，故 25°C、1 atm 下石墨較鑽石安定。"
          ],
          conceptBasis: "同素異形體燃燒成相同產物時，放熱越多者本身能量越高、越不安定；能量較低者為標準狀態最安定形態。",
          optionAnalysis: {
            A: "錯誤原因：將式 (2) 減去式 (1) 求的是鑽石轉變為石墨之 ΔH，方向相反且安定性判反。",
            B: "錯誤原因：安定性判斷正確，但將 C(石墨) → C(鑽石) 的 ΔH 符號算錯成負值。",
            C: "錯誤原因：ΔH° = +1.9 kJ/mol 正確，但吸熱表示生成物鑽石能量較高，較不安定而非較安定。",
            D: "正確原因：由 (1) - (2) 得 +1.9 kJ/mol，石墨焓值較低故於常溫常壓下較安定。"
          }
        }
      },
      {
        id: "g2-1-u1-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科計算",
        stem: "實驗測得環己烯（含 1 個 C=C 雙鍵）完全加氫成環己烷之反應熱 ΔH = -120 kJ/mol，而苯（C6H6）完全加氫成環己烷之實測反應熱 ΔH = -208 kJ/mol。據此估算苯分子的「共振穩定能」與其對化學性質的影響為何？",
        options: [
          { label: "A", text: "88 kJ/mol，且苯比環己烯更容易發生加氫反應" },
          { label: "B", text: "152 kJ/mol，使苯實際能量低於假想 1,3,5-環己三烯，較傾向取代而非加成反應" },
          { label: "C", text: "152 kJ/mol，代表苯的實際焓值高於假想 1,3,5-環己三烯 152 kJ/mol" },
          { label: "D", text: "568 kJ/mol，因須將理論加氫放熱與實測加氫放熱直接加總" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：假想不具共振的 1,3,5-環己三烯含 3 個獨立雙鍵，其理論加氫熱 = 3 × (-120) = -360 kJ/mol。",
            "步驟 2：實測苯加氫僅放熱 208 kJ/mol，與理論值相差 | -360 | - | -208 | = 152 kJ/mol。",
            "步驟 3：因兩者最終生成相同的環己烷，放熱較少代表苯本身能量比假想環己三烯低了 152 kJ/mol（共振穩定能），故破壞芳香環的加成反應較難進行。"
          ],
          conceptBasis: "共振穩定能 = |ΔH理論(環己三烯)| - |ΔH實測(苯)| ≈ 152 kJ/mol，π 電子離域大幅降低分子能量。",
          optionAnalysis: {
            A: "錯誤原因：忘記將環己烯加氫熱乘以 3 個雙鍵，直接用 208 - 120 = 88 kJ/mol，且苯實為較難加成。",
            B: "正確原因：360 - 208 = 152 kJ/mol 為苯的共振穩定能，降低能量使其傾向維持芳香環的取代反應。",
            C: "錯誤原因：數值 152 kJ/mol 正確，但加氫放熱較少表示苯的能量「低於」而非高於假想環己三烯。",
            D: "錯誤原因：誤將理論放熱 360 kJ 與實測放熱 208 kJ 相加而非相減。"
          }
        }
      },
      {
        id: "g2-1-u1-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科深化",
        stem: "[超綱延伸] 依據克希荷夫定律（Kirchhoff's Law），不同溫度下的反應焓變滿足 ΔH°(T2) ≈ ΔH°(T1) + ΔCp(T2 - T1)。已知 298 K 時反應 2H2(g) + O2(g) → 2H2O(g) 的 ΔH°(298 K) = -483.6 kJ，且各氣體定壓莫耳熱容量 Cp（J/mol·K）為：H2(g) = 28.8、O2(g) = 29.4、H2O(g) = 33.6。試估算此反應在 398 K 下的 ΔH° 約為何？",
        options: [
          { label: "A", text: "-485.6 kJ" },
          { label: "B", text: "-481.6 kJ" },
          { label: "C", text: "-486.1 kJ" },
          { label: "D", text: "-2463.6 kJ" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：計算反應的定壓熱容量變化 ΔCp = Σ ν·Cp(生成物) - Σ ν·Cp(反應物) = 2(33.6) - [2(28.8) + 29.4] = 67.2 - 87.0 = -19.8 J/K。",
            "步驟 2：計算溫度變化 ΔT = 398 - 298 = +100 K。",
            "步驟 3：計算修正項 ΔCp·ΔT = -19.8 × 100 = -1980 J = -1.98 kJ ≈ -2.0 kJ。",
            "步驟 4：ΔH°(398 K) = -483.6 + (-1.98) = -485.6 kJ。"
          ],
          conceptBasis: "克希荷夫定律：ΔH°(T2) = ΔH°(T1) + ΔCp(T2 - T1)，注意 ΔCp 須乘平衡係數且將 J 換算為 kJ。",
          optionAnalysis: {
            A: "正確原因：ΔCp = -19.8 J/K，乘以 100 K 得 -1.98 kJ，故 ΔH°(398 K) ≈ -485.6 kJ。",
            B: "錯誤原因：將 ΔCp 誤算為反應物減生成物（+19.8 J/K），導致修正項符號相反得 -481.6 kJ。",
            C: "錯誤原因：計算 ΔCp 時漏乘 H2 與 H2O 的係數 2（33.6 - 28.8 - 29.4 = -24.6 J/K），算得 -486.1 kJ。",
            D: "錯誤原因：未將 -1980 J 除以 1000 換算為 kJ，直接與 -483.6 kJ 相加得 -2463.6 kJ。"
          }
        }
      }
    ],
    "g2-1-u2": [
      {
        id: "g2-1-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考精選",
        stem: "一定莫耳數的理想氣體在 27°C、2.0 atm 下佔有體積 6.0 L。若將其加熱至 127°C 且壓力調整為 1.0 atm，試問該氣體最終體積為多少 L？",
        options: [
          { label: "A", text: "9.0 L" },
          { label: "B", text: "16.0 L" },
          { label: "C", text: "56.4 L" },
          { label: "D", text: "8.0 L" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：將攝氏溫度換算為凱氏溫標：T1 = 27 + 273 = 300 K；T2 = 127 + 273 = 400 K。",
            "步驟 2：套用綜合氣體定律 P1V1 / T1 = P2V2 / T2。",
            "步驟 3：V2 = V1 × (P1 / P2) × (T2 / T1) = 6.0 × (2.0 / 1.0) × (400 / 300) = 16.0 L。"
          ],
          conceptBasis: "定量理想氣體遵守 (P1V1)/T1 = (P2V2)/T2，其中 T 必須為凱氏溫標 K。",
          optionAnalysis: {
            A: "錯誤原因：將溫度比倒反（乘以 300/400 而非 400/300），算得 6.0 × 2 × 0.75 = 9.0 L。",
            B: "正確原因：壓力減半體積增為 2 倍、絕對溫度增為 4/3 倍，故 6.0 × 2 × (4/3) = 16.0 L。",
            C: "錯誤原因：未將攝氏溫度加 273 轉為凱氏溫標，直接代入 127 / 27 算得 56.4 L。",
            D: "錯誤原因：忽略壓力由 2.0 atm 降為 1.0 atm 的膨脹效應，僅算 6.0 × (400/300) = 8.0 L。"
          }
        }
      },
      {
        id: "g2-1-u2-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎觀念",
        stem: "在同溫同壓下，測得某未知純理想氣體的密度為氧氣（O2，分子量 32）密度的 1.375 倍。試推斷此未知氣體最可能是下列何者？（原子量：H = 1、C = 12、N = 14、O = 16）",
        options: [
          { label: "A", text: "CH4" },
          { label: "B", text: "NH3" },
          { label: "C", text: "NO" },
          { label: "D", text: "CO2" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：由理想氣體密度式 PM = dRT 可知，同溫同壓下氣體密度 d 與分子量 M 成正比。",
            "步驟 2：M未知 = 1.375 × M(O2) = 1.375 × 32 = 44 g/mol。",
            "步驟 3：核對各選項分子量：CH4 = 16、NH3 = 17、NO = 30、CO2 = 44，故為 CO2。"
          ],
          conceptBasis: "同溫同壓下，理想氣體密度比等於分子量比：d1 / d2 = M1 / M2。",
          optionAnalysis: {
            A: "錯誤原因：CH4 分子量為 16，同溫同壓下密度僅為 O2 的 0.50 倍。",
            B: "錯誤原因：NH3 分子量為 17，密度僅約為 O2 的 0.53 倍。",
            C: "錯誤原因：NO 分子量為 30，密度為 O2 的 0.9375 倍，小於 1。",
            D: "正確原因：CO2 分子量為 44，恰為 32 × 1.375。"
          }
        }
      },
      {
        id: "g2-1-u2-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "實驗基礎",
        stem: "在 1.00 atm（760 mmHg）的大氣壓力下，利用 U 形開管水銀壓力計測量一密閉容器內的氣體壓力，觀察到「大氣側」水銀液面比「容器氣體側」高出 190 mm。試求容器內氣體壓力為多少 atm？",
        options: [
          { label: "A", text: "0.75 atm" },
          { label: "B", text: "0.25 atm" },
          { label: "C", text: "1.25 atm" },
          { label: "D", text: "1.50 atm" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：開管水銀壓力計中，大氣側水銀面較高代表容器內氣體把水銀推向大氣端，故 P氣 > P大氣。",
            "步驟 2：P氣 = P大氣 + h = 760 + 190 = 950 mmHg。",
            "步驟 3：換算為 atm：950 / 760 = 1.25 atm。"
          ],
          conceptBasis: "開管壓力計：P氣 = P大氣 + Δh（大氣側較高）或 P氣 = P大氣 - Δh（氣體側較高）。",
          optionAnalysis: {
            A: "錯誤原因：將液面差誤減於大氣壓（760 - 190 = 570 mmHg = 0.75 atm），高低側對應顛倒。",
            B: "錯誤原因：僅計算水銀柱高度差 190 / 760 = 0.25 atm，忘記加上外界大氣壓 1.00 atm。",
            C: "正確原因：容器內壓力大於大氣壓 190 mmHg，總壓為 950 mmHg = 1.25 atm。",
            D: "錯誤原因：將水銀柱高度差誤乘以 2（760 + 380 = 1140 mmHg = 1.50 atm）。"
          }
        }
      },
      {
        id: "g2-1-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "在同溫同壓下，同體積的氦氣（He，原子量 4）通過一多孔隔膜完全逸散需時 12 秒，則同體積的二氧化硫（SO2，分子量 64）通過同一多孔隔膜完全逸散需時多少秒？",
        options: [
          { label: "A", text: "48 秒" },
          { label: "B", text: "3 秒" },
          { label: "C", text: "192 秒" },
          { label: "D", text: "24 秒" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：同體積逸散時，所需時間 t 與逸散速率 r 成反比。",
            "步驟 2：由格銳目逸散定律 r1 / r2 = √(M2 / M1) 可得時間比 t(SO2) / t(He) = √(M(SO2) / M(He))。",
            "步驟 3：代入分子量：t(SO2) / 12 = √(64 / 4) = √16 = 4 ⇒ t(SO2) = 12 × 4 = 48 秒。"
          ],
          conceptBasis: "同溫同壓下同體積氣體逸散時間與分子量平方根成正比：t1 / t2 = √(M1 / M2)。",
          optionAnalysis: {
            A: "正確原因：SO2 較重、速率僅為 He 的 1/4，故同體積逸散需時 4 倍（48 秒）。",
            B: "錯誤原因：誤把時間比當成速率比（12 ÷ 4 = 3 秒），忽略較重氣體需要更長時間。",
            C: "錯誤原因：忘記開平方根，直接以分子量比 64 / 4 = 16 乘以 12 秒得 192 秒。",
            D: "錯誤原因：將 √16 錯算成 2，得出 12 × 2 = 24 秒。"
          }
        }
      },
      {
        id: "g2-1-u2-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "將 0.60 mol N2（分子量 28）與 0.40 mol O2（分子量 32）混合成理想氣體。試求此混合氣體的平均分子量，以及在 STP（0°C、1 atm，莫耳體積 22.4 L/mol）下的密度各為何？",
        options: [
          { label: "A", text: "30.0 g/mol；1.34 g/L" },
          { label: "B", text: "29.6 g/mol；0.76 g/L" },
          { label: "C", text: "29.6 g/mol；1.32 g/L" },
          { label: "D", text: "30.4 g/mol；1.36 g/L" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：總莫耳數 = 0.60 + 0.40 = 1.00 mol，故莫耳分率 X(N2) = 0.60、X(O2) = 0.40。",
            "步驟 2：計算平均分子量 M平均 = 0.60 × 28 + 0.40 × 32 = 16.8 + 12.8 = 29.6 g/mol。",
            "步驟 3：STP 下 1 mol 理想氣體體積為 22.4 L，故密度 d = M平均 / 22.4 = 29.6 / 22.4 ≈ 1.32 g/L。"
          ],
          conceptBasis: "混合氣體平均分子量為各成分以莫耳分率加權之平均：M平均 = Σ XiMi；STP 下 d = M / 22.4。",
          optionAnalysis: {
            A: "錯誤原因：直接取 (28 + 32) / 2 = 30.0 的算術平均，未依莫耳分率 0.60 與 0.40 加權。",
            B: "錯誤原因：平均分子量正確，但算密度時將 22.4 與 29.6 分子分母倒反（22.4 / 29.6 ≈ 0.76）。",
            C: "正確原因：加權得 M平均 = 29.6 g/mol，除以 STP 莫耳體積 22.4 L/mol 得 1.32 g/L。",
            D: "錯誤原因：將 N2 與 O2 的莫耳分率對調（0.40 × 28 + 0.60 × 32 = 30.4 g/mol）。"
          }
        }
      },
      {
        id: "g2-1-u2-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究",
        stem: "在 25°C、大氣壓力 760 mmHg 下以排水集氣法收集某難溶於水的氣體，觀察到集氣瓶內水面「高於」水槽水面 27.2 cm（水銀比重為 13.6，25°C 水的飽和蒸氣壓為 24 mmHg）。試求集氣瓶內「乾燥氣體」的分壓為多少 mmHg？",
        options: [
          { label: "A", text: "756 mmHg" },
          { label: "B", text: "740 mmHg" },
          { label: "C", text: "708.8 mmHg" },
          { label: "D", text: "716 mmHg" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：將水柱高度換算為等壓水銀柱高：h(Hg) = 27.2 cm / 13.6 = 2.0 cmHg = 20 mmHg。",
            "步驟 2：瓶內水面高於水槽，代表瓶內氣體總壓小於大氣壓：P瓶內 = 760 - 20 = 740 mmHg。",
            "步驟 3：扣除 25°C 水的飽和蒸氣壓得乾燥氣體分壓：P氣 = 740 - 24 = 716 mmHg。"
          ],
          conceptBasis: "排水集氣液面較高時 P瓶內 = P大氣 - h水/13.6，最後必再減去該溫度水的飽和蒸氣壓。",
          optionAnalysis: {
            A: "錯誤原因：誤把 20 mmHg 加到大氣壓上（760 + 20 - 24 = 756 mmHg），忽略瓶內水面高代表瓶內壓力較低。",
            B: "錯誤原因：算出瓶內總壓 740 mmHg 後忘記扣除 25°C 水蒸氣壓 24 mmHg。",
            C: "錯誤原因：未將水柱高 27.2 cm 除以水銀比重 13.6，直接拿 27.2 與 mmHg 相減（760 - 27.2 - 24 = 708.8）。",
            D: "正確原因：正確換算 27.2 cm 水柱為 20 mmHg 並扣除 24 mmHg 水蒸氣壓，得 716 mmHg。"
          }
        }
      },
      {
        id: "g2-1-u2-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "將密閉容器中一定莫耳數的 N2 理想氣體由 300 K 加熱至 600 K。比較 600 K 與 300 K 兩條馬克士威-波茲曼分子速率分布曲線，下列敘述何者正確？",
        options: [
          { label: "A", text: "600 K 時曲線下總面積增為 300 K 的 2 倍，且峰值高度維持不變" },
          { label: "B", text: "曲線下總面積維持不變，但峰值向右移、峰值高度降低且分布變寬" },
          { label: "C", text: "最可能速率 vp 增為原來的 2 倍，且高速率分子的比例減少" },
          { label: "D", text: "分子平均動能增為原來的 √2 倍，方均根速率增為原來的 2 倍" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：速率分布曲線下的總面積代表系統總分子數（或總機率 = 1），密閉系統分子數不變故面積恆不變。",
            "步驟 2：絕對溫度由 300 K 升至 600 K（變為 2 倍），平均動能增為 2 倍，所有特徵速率（vp、vavg、urms）皆增為 √2 倍，分布向高速率區右移並展寬。",
            "步驟 3：因曲線下總面積固定且底寬變大，峰值高度勢必下降。"
          ],
          conceptBasis: "馬克士威-波茲曼分布：面積 = 總分子數（不變）；升溫使曲線右移、變扁、變寬，高能分子比例大增。",
          optionAnalysis: {
            A: "錯誤原因：密閉系統分子數未改變，曲線下總面積恆不變，且曲線變寬後峰值必然降低。",
            B: "正確原因：總分子數不變（面積定值），升溫使分子整體加速且分布分散，故峰值右移且變矮變寬。",
            C: "錯誤原因：vp ∝ √T，溫度變 2 倍時 vp 僅增為 √2 倍，且高速分子比例是大幅增加而非減少。",
            D: "錯誤原因：將平均動能（∝ T，應為 2 倍）與方均根速率（∝ √T，應為 √2 倍）的倍數關係寫反。"
          }
        }
      },
      {
        id: "g2-1-u2-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科挑戰",
        stem: "定溫下，體積 2.0 L 的甲球裝有 3.0 atm 的 NO(g)，體積 1.0 L 的乙球裝有 4.0 atm 的 O2(g)，兩球以細管活栓相連。打開活栓使兩者完全反應：2NO(g) + O2(g) → 2NO2(g)（假設不生成 N2O4 且維持定溫），試求反應完成後容器內總壓約為多少 atm？",
        options: [
          { label: "A", text: "2.33 atm" },
          { label: "B", text: "3.33 atm" },
          { label: "C", text: "2.00 atm" },
          { label: "D", text: "2.67 atm" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：定溫下氣體莫耳數正比於 PV 值：初始 PV(NO) = 3.0 × 2.0 = 6.0 atm·L；PV(O2) = 4.0 × 1.0 = 4.0 atm·L。",
            "步驟 2：依 2NO + O2 → 2NO2 判定限量試劑：NO 比值 6.0/2 = 3.0 小於 O2 的 4.0/1 = 4.0，故 NO 完全耗盡。",
            "步驟 3：消耗 PV(O2) = 3.0 atm·L，剩餘 PV(O2) = 4.0 - 3.0 = 1.0 atm·L；生成 PV(NO2) = 6.0 atm·L。",
            "步驟 4：反應後總 PV = 1.0 + 6.0 = 7.0 atm·L，總體積 V總 = 2.0 + 1.0 = 3.0 L，故 P總 = 7.0 / 3.0 ≈ 2.33 atm。"
          ],
          conceptBasis: "定溫反應性氣體混合可用 PV 代替莫耳數進行限量試劑計量，最後除以總體積即得最終壓力。",
          optionAnalysis: {
            A: "正確原因：NO 為限量試劑，反應後剩餘 1.0 atm·L O2 與生成 6.0 atm·L NO2，除以 3.0 L 得 2.33 atm。",
            B: "錯誤原因：忽略 NO 與 O2 會發生化學反應，直接套用不反應混合式 (6.0 + 4.0) / 3.0 = 3.33 atm。",
            C: "錯誤原因：僅計算生成物 NO2 的分壓（6.0 / 3.0 = 2.00 atm），忘記加上剩餘未反應的 O2 分壓。",
            D: "錯誤原因：誤以化學計量 1 : 1 扣除 O2，錯算剩餘 PV(O2) = 2.0 atm·L 而得 8.0 / 3.0 = 2.67 atm。"
          }
        }
      },
      {
        id: "g2-1-u2-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科計算",
        stem: "已知在 300 K 下的氧氣（O2，分子量 32）與某絕對溫度 T 下的氫氣（H2，分子量 2）具有完全相同的方均根速率（urms）。試問氫氣所處的絕對溫度 T 為多少 K？",
        options: [
          { label: "A", text: "4800 K" },
          { label: "B", text: "75 K" },
          { label: "C", text: "18.75 K" },
          { label: "D", text: "37.5 K" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：由方均根速率公式 urms = √(3RT / M)，兩氣體速率相等代表 T1 / M1 = T2 / M2。",
            "步驟 2：代入數值：T(H2) / 2 = 300 / 32。",
            "步驟 3：解得 T(H2) = 300 × (2 / 32) = 300 / 16 = 18.75 K。"
          ],
          conceptBasis: "兩理想氣體方均根速率相等的條件為 T1/M1 = T2/M2，較輕分子需在極低溫下才與重分子等速。",
          optionAnalysis: {
            A: "錯誤原因：將分子量比例放反（300 × 32 / 2 = 4800 K），誤認較輕的 H2 需要更高溫度才能跟 O2 同速。",
            B: "錯誤原因：誤將 √(32/2) = 4 直接拿來除溫度（300 / 4 = 75 K），忘記速率相等時兩邊平方後為 T/M 相等。",
            C: "正確原因：T(H2) = 300 × (2/32) = 18.75 K，此時 √(T/M) 兩者完全相同。",
            D: "錯誤原因：誤將氫氣分子量代成 4（算成 300 × 4/32 = 37.5 K），混淆 H2 與 He。"
          }
        }
      },
      {
        id: "g2-1-u2-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科深化",
        stem: "[超綱延伸] 已知真實氣體遵守凡得瓦方程式 (P + an²/V²)(V - nb) = nRT，其波以耳溫度定義為 TB = a/(Rb)。比較兩種氣體的凡得瓦常數：氣體甲（a = 0.034 atm·L²/mol²，b = 0.0237 L/mol，近似 He）與氣體乙（a = 4.17 atm·L²/mol²，b = 0.0371 L/mol，近似 NH3）。下列推論何者正確？",
        options: [
          { label: "A", text: "乙的分子間引力遠小於甲，故乙在室溫中壓下壓縮因子 Z 恆大於 1" },
          { label: "B", text: "乙的分子間引力顯著強於甲，故乙較易液化且其波以耳溫度 TB 遠高於甲" },
          { label: "C", text: "常數 b 代表分子間引力修正項，數值越大代表氣體越容易壓縮" },
          { label: "D", text: "在 300 K 時因甲的 TB（約 17.5 K）遠低於 300 K，故甲在低壓時主要呈現 Z < 1 的負偏差" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：常數 a 反映分子間引力強度，b 反映分子自身排除體積。乙的 a 值（4.17）遠大於甲（0.034），顯示乙分子間引力（如氫鍵）極強，故較易受壓降溫而液化。",
            "步驟 2：計算波以耳溫度 TB = a/(Rb)：甲約 0.034 / (0.082 × 0.0237) ≈ 17.5 K；乙約 4.17 / (0.082 × 0.0371) ≈ 1371 K，乙遠高於甲。",
            "步驟 3：當 T > TB（如甲在 300 K）時，分子體積斥力主導，低中壓即呈 Z > 1 正偏差；當 T < TB（如乙在 300 K）時，低中壓引力主導呈 Z < 1 負偏差。"
          ],
          conceptBasis: "凡得瓦常數 a 對應分子間引力、b 對應分子體積；T < TB 時中低壓呈 Z < 1，T > TB 時恆呈 Z > 1。",
          optionAnalysis: {
            A: "錯誤原因：乙的 a 值大於甲百倍以上，引力遠強於甲，室溫（300 K < TB）中低壓下呈 Z < 1 負偏差。",
            B: "正確原因：a 值大代表分子間引力強、易液化，且 TB = a/(Rb) 亦隨之遠高於甲。",
            C: "錯誤原因：b 是分子自身體積修正項（使氣體難壓縮、Z 偏向大於 1），引力修正項為 a。",
            D: "錯誤原因：當操作溫度高於波以耳溫度（300 K > 17.5 K）時，引力效應微弱而體積效應主導，應呈 Z > 1 正偏差。"
          }
        }
      }
    ],
    "g2-1-u3": [
      {
        id: "g2-1-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考精選",
        stem: "將 0.50 mol 尿素（非揮發性非電解質）完全溶於 500 g 純水中。已知水的莫耳沸點上升常數 Kb = 0.52°C/m，試求此水溶液在 1 atm 下的正常沸點為何？",
        options: [
          { label: "A", text: "100.26°C" },
          { label: "B", text: "99.48°C" },
          { label: "C", text: "100.52°C" },
          { label: "D", text: "101.04°C" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：將純溶劑水質量換算為公斤：500 g = 0.500 kg。",
            "步驟 2：計算重量莫耳濃度 m = 0.50 mol / 0.500 kg = 1.0 m。",
            "步驟 3：非電解質 i = 1，ΔTb = i·Kb·m = 1 × 0.52 × 1.0 = 0.52°C。",
            "步驟 4：正常沸點 Tb = 100.00 + 0.52 = 100.52°C。"
          ],
          conceptBasis: "ΔTb = i·Kb·m，注意 m 的分母必為純溶劑公斤數，且沸點是「上升」故加上 ΔTb。",
          optionAnalysis: {
            A: "錯誤原因：忘記將 500 g 換算為 0.500 kg，直接拿 0.50 mol 乘以 0.52 得 0.26°C。",
            B: "錯誤原因：將沸點上升誤算為減去 ΔTb（100 - 0.52 = 99.48°C），與凝固點下降混淆。",
            C: "正確原因：m = 1.0 m，沸點上升 0.52°C，故沸點為 100.52°C。",
            D: "錯誤原因：將非電解質尿素誤當作 i = 2 的電解質計算，得出 ΔTb = 1.04°C。"
          }
        }
      },
      {
        id: "g2-1-u3-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "生活素養",
        stem: "在 37°C 時，人體紅血球細胞內液的滲透壓約與 0.30 M 葡萄糖（非電解質）水溶液等張。若醫院欲配製與人體血液等張的氯化鈉（NaCl）生理食鹽水（假設 NaCl 完全解離），其體積莫耳濃度約應為何？",
        options: [
          { label: "A", text: "0.15 M" },
          { label: "B", text: "0.30 M" },
          { label: "C", text: "0.60 M" },
          { label: "D", text: "0.10 M" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：同溫下兩溶液等張代表滲透壓相等（π = i·CM·RT），即有效粒子總濃度 i·CM 相等。",
            "步驟 2：葡萄糖 i = 1，有效濃度 = 1 × 0.30 = 0.30 M；NaCl 完全解離為 Na⁺ 與 Cl⁻（i = 2）。",
            "步驟 3：2 × CM(NaCl) = 0.30 ⇒ CM(NaCl) = 0.15 M（相當於 0.88%~0.9% 生理食鹽水）。"
          ],
          conceptBasis: "同溫下等張溶液具備相同的滲透壓與有效粒子體積莫耳濃度（i1·C1 = i2·C2）。",
          optionAnalysis: {
            A: "正確原因：NaCl 解離為 2 個離子（i = 2），僅需 0.15 M 即可提供 0.30 M 有效粒子濃度。",
            B: "錯誤原因：忽略 NaCl 為強電解質會解離，誤以為體積莫耳濃度相同即等張。",
            C: "錯誤原因：將 i = 2 方向乘反（0.30 × 2 = 0.60 M），此溶液有效濃度達 1.20 M 會使紅血球皺縮。",
            D: "錯誤原因：誤認 NaCl 解離產生 3 個離子（0.30 / 3 = 0.10 M）。"
          }
        }
      },
      {
        id: "g2-1-u3-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎觀念",
        stem: "比較純水與稀食鹽水溶液在壓力-溫度（P-T）相圖上的特徵差異，下列敘述何者正確？",
        options: [
          { label: "A", text: "純水的固液共存線斜率為正，加壓會使冰的熔點升高" },
          { label: "B", text: "加入食鹽會使水的三相點溫度與壓力皆顯著升高" },
          { label: "C", text: "在相同溫度下，食鹽水溶液的液氣共存曲線位於純水曲線的上方" },
          { label: "D", text: "加入食鹽使液氣與固液共存線整體下移，液相穩定區擴大，表現出沸點上升與凝固點下降" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：水的固態（冰）密度小於液態水，故純水固液共存線斜率為「負」，加壓使冰熔點略降。",
            "步驟 2：加入非揮發性溶質 NaCl 會降低液相蒸氣壓，使液氣共存線下移並連帶使固液共存線左移。",
            "步驟 3：在 1 atm 水平線截距上，凝固點左移（下降）、沸點右移（上升），液相存在溫度區間擴大。"
          ],
          conceptBasis: "加入非揮發溶質使溶液蒸氣壓曲線下移，進而導致液相區擴大（ΔTb > 0 且 ΔTf > 0）。",
          optionAnalysis: {
            A: "錯誤原因：因冰的密度小於水，水的固液共存線斜率為「負」，加壓會使冰更容易熔化（熔點降低）。",
            B: "錯誤原因：蒸氣壓曲線下移會使三相點移向「較低溫度與較低壓力」。",
            C: "錯誤原因：溶液蒸氣壓低於純溶劑，故溶液的液氣共存曲線必位於純水曲線的「下方」。",
            D: "正確原因：準確描述溶液相圖曲線下移造成沸點上升、凝固點下降與液相區擴大之物理意義。"
          }
        }
      },
      {
        id: "g2-1-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "在某定溫下，純苯（A）與純甲苯（B）的飽和蒸氣壓分別為 PA° = 100 mmHg、PB° = 40 mmHg。若將兩者混合形成理想溶液，測得平衡時溶液的總蒸氣壓為 76 mmHg，試求液相中苯的莫耳分率 XA 為何？",
        options: [
          { label: "A", text: "0.40" },
          { label: "B", text: "0.60" },
          { label: "C", text: "0.50" },
          { label: "D", text: "0.76" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：設液相中苯的莫耳分率為 XA，則甲苯為 (1 - XA)。",
            "步驟 2：依拉午耳定律列總壓式：P總 = XA·PA° + (1 - XA)·PB° = 100XA + 40(1 - XA) = 40 + 60XA。",
            "步驟 3：代入 P總 = 76：40 + 60XA = 76 ⇒ 60XA = 36 ⇒ XA = 0.60。"
          ],
          conceptBasis: "雙揮發性理想溶液總壓為成分飽和蒸氣壓的線性內插：P總 = PB° + (PA° - PB°)XA。",
          optionAnalysis: {
            A: "錯誤原因：0.40 是液相中甲苯的莫耳分率 XB，題目所求為苯的莫耳分率 XA。",
            B: "正確原因：0.60 × 100 + 0.40 × 40 = 60 + 16 = 76 mmHg，完全吻合。",
            C: "錯誤原因：若 XA = 0.50，總壓應為 (100 + 40) / 2 = 70 mmHg，低於 76 mmHg。",
            D: "錯誤原因：誤把總壓直接除以純苯蒸氣壓（76 / 100 = 0.76），忽略甲苯亦具有揮發性與蒸氣壓貢獻。"
          }
        }
      },
      {
        id: "g2-1-u3-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "已知 25°C 時純水的飽和蒸氣壓為 25.0 mmHg。今將 1.0 mol 氯化鈣（CaCl2，假設完全解離）溶於 47.0 mol 純水中，試求此水溶液在 25°C 下的平衡蒸氣壓為何？",
        options: [
          { label: "A", text: "24.5 mmHg" },
          { label: "B", text: "1.5 mmHg" },
          { label: "C", text: "24.0 mmHg" },
          { label: "D", text: "23.5 mmHg" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：CaCl2 → Ca²⁺ + 2Cl⁻，完全解離時 i = 3，故溶質有效粒子莫耳數 = 1.0 × 3 = 3.0 mol。",
            "步驟 2：計算溶劑水的有效莫耳分率：X水 = 47.0 / (47.0 + 3.0) = 47.0 / 50.0 = 0.94。",
            "步驟 3：由拉午耳定律求溶液蒸氣壓：P = 0.94 × 25.0 = 23.5 mmHg。"
          ],
          conceptBasis: "含電解質的拉午耳定律須將溶質莫耳數乘以凡特荷夫因子 i 再計算溶劑莫耳分率。",
          optionAnalysis: {
            A: "錯誤原因：忘記 CaCl2 會解離，誤以 i = 1 計算 (47 / 48) × 25.0 ≈ 24.5 mmHg。",
            B: "錯誤原因：1.5 mmHg 是蒸氣壓「下降量」ΔP（0.06 × 25.0），而非溶液的蒸氣壓。",
            C: "錯誤原因：將 CaCl2 誤當作解離 2 個離子（i = 2），算成 (47 / 49) × 25.0 ≈ 24.0 mmHg。",
            D: "正確原因：計入 i = 3 得 X水 = 47 / 50 = 0.94，溶液蒸氣壓為 23.5 mmHg。"
          }
        }
      },
      {
        id: "g2-1-u3-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "醋酸（CH3COOH，分子量 60）溶於非極性溶劑苯（Kf = 5.12°C/m）中時，因分子間氫鍵會完全締合形成雙聚體：2CH3COOH → (CH3COOH)2。若將 6.0 g 醋酸溶於 200 g 苯中，估算此苯溶液的凝固點下降量 ΔTf 為何？",
        options: [
          { label: "A", text: "1.28°C" },
          { label: "B", text: "2.56°C" },
          { label: "C", text: "5.12°C" },
          { label: "D", text: "0.64°C" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：計算未締合前的表觀莫耳數與重量莫耳濃度：n = 6.0 / 60 = 0.10 mol；m表觀 = 0.10 / 0.200 = 0.50 m。",
            "步驟 2：因每 2 個醋酸分子結合成 1 個雙聚體，粒子數減半，故凡特荷夫因子 i = 0.50。",
            "步驟 3：代入凝固點下降公式：ΔTf = i·Kf·m = 0.50 × 5.12 × 0.50 = 1.28°C。"
          ],
          conceptBasis: "溶質在溶劑中發生完全二聚締合時，有效粒子數為原莫耳數的一半（i = 0.5）。",
          optionAnalysis: {
            A: "正確原因：表觀 m = 0.50 m，完全二聚使有效濃度降為 0.25 m，ΔTf = 5.12 × 0.25 = 1.28°C。",
            B: "錯誤原因：忽略醋酸在苯中的二聚締合現象，直接以 i = 1 算成 5.12 × 0.50 = 2.56°C。",
            C: "錯誤原因：誤以為醋酸在苯中完全解離為 H⁺ 與 CH3COO⁻（i = 2），事實上苯為非極性溶劑不利離子解離。",
            D: "錯誤原因：將雙聚體效應重複除以 2（或將 200 g 苯誤算為 0.400 kg），得 0.64°C。"
          }
        }
      },
      {
        id: "g2-1-u3-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科陷阱",
        stem: "在 1 atm 下，分別以水配製「重量百分濃度皆為 10%」的四種非電解質水溶液：甲醇（分子量 32）、乙醇（分子量 46）、甘油（分子量 92）與葡萄糖（分子量 180）。試問此四種水溶液中何者的凝固點最低？",
        options: [
          { label: "A", text: "10% 葡萄糖水溶液，因其分子量最大、分子體積最能阻礙結冰" },
          { label: "B", text: "10% 甘油水溶液，因其分子具有三個 -OH 基團氫鍵最強" },
          { label: "C", text: "10% 甲醇水溶液，因相同溶質質量下分子量最小，溶質莫耳數與 m 最大" },
          { label: "D", text: "四者凝固點完全相同，因四種溶液的重量百分濃度皆為 10%" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：重量百分濃度皆為 10%，代表每 100 g 溶液皆含 10 g 溶質與 90 g（0.090 kg）純水。",
            "步驟 2：計算重量莫耳濃度 m = (10 / M) / 0.090，故 m 與溶質分子量 M 成反比。",
            "步驟 3：四者皆為非電解質（i = 1），甲醇分子量 32 最小 ⇒ m 最大 ⇒ ΔTf 最大 ⇒ 凝固點最低。"
          ],
          conceptBasis: "依數性質取決於粒子「莫耳數」而非質量；相同重量百分濃度時，分子量越小者 m 越大、凝固點越低。",
          optionAnalysis: {
            A: "錯誤原因：依數性質與分子體積無關，葡萄糖分子量最大反而使莫耳數最少、凝固點最高。",
            B: "錯誤原因：依數性質在稀溶液中僅看溶質粒子數目，不看溶質官能基多寡；甘油分子量 92 大於甲醇。",
            C: "正確原因：10 g 甲醇的莫耳數（10/32 ≈ 0.313 mol）遠高於其他三者，故 ΔTf 最大、凝固點最低。",
            D: "錯誤原因：重量百分濃度相同不代表重量莫耳濃度 m 相同，必須除以各自分子量換算。"
          }
        }
      },
      {
        id: "g2-1-u3-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科計算",
        stem: "定溫下，純液體 X（PX° = 200 mmHg）與純液體 Y（PY° = 50 mmHg）混合形成理想溶液。若氣液平衡時，測得「氣相中」X 與 Y 的莫耳數恰好相等（YX = YY = 0.50），則「液相中」X 的莫耳分率 XX 為何？",
        options: [
          { label: "A", text: "0.50" },
          { label: "B", text: "0.80" },
          { label: "C", text: "0.25" },
          { label: "D", text: "0.20" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：氣相中兩成分莫耳數相等，代表兩者在氣相的分壓相等：PX = PY。",
            "步驟 2：代入拉午耳定律：XX · PX° = (1 - XX) · PY° ⇒ 200XX = 50(1 - XX)。",
            "步驟 3：展開解聯立：200XX = 50 - 50XX ⇒ 250XX = 50 ⇒ XX = 50 / 250 = 0.20。"
          ],
          conceptBasis: "氣相莫耳分率比等於蒸氣分壓比：YX / YY = (XX·PX°) / (XY·PY°)。",
          optionAnalysis: {
            A: "錯誤原因：混淆氣相與液相組成；因 X 較易揮發，要使氣相各半，液相中 X 必少於 0.50。",
            B: "錯誤原因：0.80 為液相中較難揮發成分 Y 的莫耳分率 XY，非 XX。",
            C: "錯誤原因：直接以飽和蒸氣壓比 50 / 200 = 0.25 當成 XX，漏將 XY = 1 - XX 代入計算。",
            D: "正確原因：當 XX = 0.20、XY = 0.80 時，PX = 40 mmHg、PY = 40 mmHg，氣相恰好各佔 50%。"
          }
        }
      },
      {
        id: "g2-1-u3-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "實驗探究",
        stem: "一 U 形管中央以僅允許水分子通過的半透膜隔開，左室裝入 100 mL 的 0.20 M 蔗糖水溶液，右室裝入 100 mL 的 0.15 M NaCl 水溶液（完全解離，忽略液柱高差靜水壓的微幅影響）。定溫靜置達滲透平衡後，下列敘述何者正確？",
        options: [
          { label: "A", text: "水分子淨流向左室，達平衡時左室液面高於右室" },
          { label: "B", text: "水分子淨流向右室，達平衡時右室液面高於左室且兩側有效粒子濃度皆趨近 0.25 M" },
          { label: "C", text: "蔗糖分子將穿透半透膜向右室擴散，直到兩側溶質濃度皆為 0.175 M" },
          { label: "D", text: "因兩側總體積相同且濃度接近，水分子無淨移動，兩側液面維持等高" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：計算兩側初始有效粒子濃度：左室蔗糖（i = 1）為 0.20 M；右室 NaCl（i = 2）為 2 × 0.15 = 0.30 M。",
            "步驟 2：水分子由有效粒子濃度較低側（左室 0.20 M）淨流向較高側（右室 0.30 M），故右室液面上升、左室下降。",
            "步驟 3：兩側總有效粒子莫耳數 = 0.20×0.10 + 0.30×0.10 = 0.050 mol，總體積 0.20 L，達平衡時兩側有效濃度均趨近 0.050 / 0.20 = 0.25 M（右室 120 mL、左室 80 mL）。"
          ],
          conceptBasis: "滲透平衡中溶劑由低有效濃度（高水活性）流向高有效濃度（低水活性），直至兩側有效粒子濃度平衡。",
          optionAnalysis: {
            A: "錯誤原因：未考慮 NaCl 解離（i = 2），誤以為 0.20 M 蔗糖滲透壓高於 0.15 M NaCl。",
            B: "正確原因：右室初始有效濃度 0.30 M > 左室 0.20 M，水流向右室直到兩側均約 0.25 M。",
            C: "錯誤原因：半透膜僅允許溶劑水分子通過，蔗糖與離子均無法穿透半透膜。",
            D: "錯誤原因：兩側初始有效粒子濃度相差 0.10 M，存在明顯滲透壓差，必然發生淨水流移動。"
          }
        }
      },
      {
        id: "g2-1-u3-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科深化",
        stem: "[超綱延伸] 依據克勞修斯-克拉佩龍方程式：ln(P2 / P1) = -(ΔHvap / R)(1/T2 - 1/T1)。測得某純液體在 300 K 時飽和蒸氣壓為 100 mmHg，升溫至 350 K 時飽和蒸氣壓增為 400 mmHg（已知 ln 4 ≈ 1.386，R = 8.314 J/mol·K）。試估算此液體的莫耳汽化熱 ΔHvap 約為多少 kJ/mol？",
        options: [
          { label: "A", text: "10.5 kJ/mol" },
          { label: "B", text: "12.1 kJ/mol" },
          { label: "C", text: "24.2 kJ/mol" },
          { label: "D", text: "48.4 kJ/mol" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：整理方程式消去負號：ln(P2 / P1) = (ΔHvap / R)(1/T1 - 1/T2)。",
            "步驟 2：計算溫度倒數差：1/300 - 1/350 = 50 / (300 × 350) = 1 / 2100 K⁻¹。",
            "步驟 3：代入 P2 / P1 = 400 / 100 = 4（ln 4 = 1.386）：1.386 = (ΔHvap / 8.314) × (1 / 2100)。",
            "步驟 4：解得 ΔHvap = 1.386 × 8.314 × 2100 ≈ 24199 J/mol ≈ 24.2 kJ/mol。"
          ],
          conceptBasis: "克勞修斯-克拉佩龍兩點式：ln(P2/P1) = (ΔHvap/R)(1/T1 - 1/T2)，須使用自然對數 ln 與凱氏溫標。",
          optionAnalysis: {
            A: "錯誤原因：誤將常用對數 log 4 ≈ 0.602 直接代入公式而漏乘 2.303，得 0.602 × 8.314 × 2100 ≈ 10.5 kJ/mol。",
            B: "錯誤原因：誤將 P2 / P1 當成 2 代入 ln 2 = 0.693，導致算出數值為正解的一半（12.1 kJ/mol）。",
            C: "正確原因：1.386 × 8.314 × 2100 = 24199 J/mol ≈ 24.2 kJ/mol。",
            D: "錯誤原因：在算 1/T1 - 1/T2 時將分子溫差 50 誤寫為 25，使算出的汽化熱放大為 2 倍。"
          }
        }
      }
    ],
    "g2-2-u1": [
      {
        id: "g2-2-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎觀念",
        stem: "依據原子軌域的量子數規則，當主量子數 n = 4（N 殼層）時，此主殼層總共包含多少個原子軌域，且最多可容納多少個電子？",
        options: [
          { label: "A", text: "4 個軌域；8 個電子" },
          { label: "B", text: "9 個軌域；18 個電子" },
          { label: "C", text: "16 個軌域；16 個電子" },
          { label: "D", text: "16 個軌域；32 個電子" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：當 n = 4 時，角動量量子數 l 可取 0 (4s)、1 (4p)、2 (4d)、3 (4f) 四種副殼層。",
            "步驟 2：各副殼層軌域數 (2l + 1) 相加：1 + 3 + 5 + 7 = 16 個軌域（亦符合公式 n² = 4² = 16）。",
            "步驟 3：依包立不相容原理，每個軌域最多填入 2 個自旋相反電子，故最大電子數 = 2n² = 2 × 16 = 32。"
          ],
          conceptBasis: "第 n 殼層含 n² 個原子軌域，最多可容納 2n² 個電子。",
          optionAnalysis: {
            A: "錯誤原因：4 個軌域與 8 個電子對應的是 n = 2（L 殼層：2s + 2p），非 n = 4。",
            B: "錯誤原因：9 個軌域與 18 個電子對應的是 n = 3（M 殼層：3s + 3p + 3d），漏算了 4f 副殼層。",
            C: "錯誤原因：軌域數 16 正確，但忘記每個軌域可容納自旋相反的 2 個電子（ms = +1/2 與 -1/2）。",
            D: "正確原因：n = 4 含 4s(1) + 4p(3) + 4d(5) + 4f(7) = 16 個軌域，共可容納 32 個電子。"
          }
        }
      },
      {
        id: "g2-2-u1-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考精選",
        stem: "關於基態鐵原子（26Fe）與其常見陽離子 Fe²⁺、Fe³⁺ 的電子組態及未成對電子數，下列敘述何者正確？",
        options: [
          { label: "A", text: "Fe²⁺ 的基態電子組態為 [Ar] 3d⁴ 4s²，具有 4 個未成對電子" },
          { label: "B", text: "Fe³⁺ 的基態電子組態為 [Ar] 3d⁵，具有 5 個未成對電子，多於 Fe²⁺ 的 4 個" },
          { label: "C", text: "基態 Fe 原子為 [Ar] 3d⁶ 4s²，共有 6 個未成對電子" },
          { label: "D", text: "Fe³⁺ 的基態電子組態為 [Ar] 3d³ 4s²，僅有 3 個未成對電子" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：26Fe 基態電子組態為 [Ar] 3d⁶ 4s²；3d 有 5 個軌域，依洪德定則填入 6 個電子會形成 1 對成對電子與 4 個未成對電子。",
            "步驟 2：過渡金屬失電子時「先失去最外層 4s，再失去 3d」：Fe²⁺ 失去 4s² 得 [Ar] 3d⁶（4 個未成對電子）。",
            "步驟 3：Fe³⁺ 再失去 1 個 3d 電子得 [Ar] 3d⁵（5 個 3d 軌域各 1 電子，具半滿穩定性與 5 個未成對電子）。"
          ],
          conceptBasis: "過渡金屬陽離子組態須先移除 4s 電子；依洪德定則計算 d 軌域未成對電子數（d⁵ = 5、d⁶ = 4）。",
          optionAnalysis: {
            A: "錯誤原因：誤先移除 3d 電子而非 4s 電子；Fe²⁺ 應先失去 4s² 而成為 [Ar] 3d⁶。",
            B: "正確原因：Fe³⁺ 為 [Ar] 3d⁵（5 個未成對電子），Fe²⁺ 為 [Ar] 3d⁶（4 個未成對電子）。",
            C: "錯誤原因：3d 僅有 5 個簡併軌域，填入 6 個電子時必有 2 個電子配對，故未成對電子為 4 個而非 6 個。",
            D: "錯誤原因：未遵守「先失 4s 再失 3d」規則，錯留 4s² 而從 3d 拿走 3 個電子。"
          }
        }
      },
      {
        id: "g2-2-u1-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎觀念",
        stem: "比較 CO2、甲醛（HCHO）與 CH4 三個分子中心碳原子的混成軌域與理想鍵角，依序應為下列何者？",
        options: [
          { label: "A", text: "sp（180°）、sp²（120°）、sp³（109.5°）" },
          { label: "B", text: "sp²（120°）、sp³（109.5°）、sp³（109.5°）" },
          { label: "C", text: "sp（180°）、sp（180°）、sp³（109.5°）" },
          { label: "D", text: "sp³（109.5°）、sp²（120°）、sp（180°）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：CO2（O=C=O）中心碳有 2 個 σ 鍵、0 對孤對（SN = 2）⇒ sp 混成、直線形（180°）。",
            "步驟 2：HCHO 中心碳與 2 個 H 形成單鍵、與 O 形成雙鍵，共 3 個 σ 鍵、0 對孤對（SN = 3）⇒ sp² 混成、平面三角形（約 120°）。",
            "步驟 3：CH4 中心碳有 4 個 σ 鍵、0 對孤對（SN = 4）⇒ sp³ 混成、正四面體（109.5°）。"
          ],
          conceptBasis: "中心原子混成軌域由立體數 SN = σ 鍵數 + 孤對數決定（π 鍵由未混成 p 軌域形成，不計入 SN）。",
          optionAnalysis: {
            A: "正確原因：CO2 為 sp (180°)、HCHO 為 sp² (120°)、CH4 為 sp³ (109.5°)。",
            B: "錯誤原因：將 π 鍵誤計入混成軌域數目，導致 CO2 與 HCHO 混成皆多算一階。",
            C: "錯誤原因：HCHO 中心碳連接 3 個原子（SN = 3），應為 sp² 平面三角而非 sp 直線形。",
            D: "錯誤原因：將 CO2 與 CH4 的混成與鍵角順序完全顛倒。"
          }
        }
      },
      {
        id: "g2-2-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "比較分子量極為相近（均約 72～74）的三種有機液體：正戊烷（CH3CH2CH2CH2CH3）、新戊烷（C(CH3)4）與正丁醇（CH3CH2CH2CH2OH），在 1 atm 下的正常沸點高低順序為何？",
        options: [
          { label: "A", text: "新戊烷 > 正戊烷 > 正丁醇" },
          { label: "B", text: "正丁醇 > 新戊烷 > 正戊烷" },
          { label: "C", text: "正丁醇 > 正戊烷 > 新戊烷" },
          { label: "D", text: "正戊烷 > 正丁醇 > 新戊烷" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：正丁醇分子含 -OH 基團，可形成強烈的分子間氫鍵，故沸點最高（約 118°C）。",
            "步驟 2：正戊烷與新戊烷互為同分異構物（C5H12），兩者皆為非極性分子、僅具倫敦分散力。",
            "步驟 3：直鏈狀正戊烷分子表面接觸面積大於球狀支鏈的新戊烷，分散力較強，故正戊烷沸點（36°C）高於新戊烷（9.5°C）。"
          ],
          conceptBasis: "分子量相近時，分子間氫鍵 > 凡得瓦力；烷烴同分異構物中，支鏈越多、形狀越近球形，接觸面積越小而沸點越低。",
          optionAnalysis: {
            A: "錯誤原因：順序完全相反，忽略氫鍵優勢且錯判支鏈烷烴沸點較高。",
            B: "錯誤原因：支鏈越多使分子間接觸面積變小、分散力減弱，故新戊烷沸點低於正戊烷（僅熔點因對稱堆積較高）。",
            C: "正確原因：氫鍵（正丁醇）> 直鏈分散力（正戊烷）> 球狀支鏈分散力（新戊烷）。",
            D: "錯誤原因：忽略正丁醇的分子間氫鍵遠強於同分子量烷烴的分散力。"
          }
        }
      },
      {
        id: "g2-2-u1-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "比較順-1,2-二氯乙烯與反-1,2-二氯乙烯的分子極性與常壓沸點，下列敘述何者正確？",
        options: [
          { label: "A", text: "順式為極性分子、反式為非極性分子，故順式分子間多了偶極-偶極力，沸點高於反式" },
          { label: "B", text: "反式分子對稱性高、偶極矩大於順式，故反式沸點高於順式" },
          { label: "C", text: "兩者分子內皆含極性 C-Cl 鍵且分子量相同，故兩者皆為極性分子且沸點相等" },
          { label: "D", text: "順式分子雙鍵碳採 sp³ 混成，反式雙鍵碳採 sp² 混成" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：C=C 雙鍵因 π 鍵存在無法自由旋轉，產生順、反幾何異構物（兩者雙鍵碳皆為 sp² 混成）。",
            "步驟 2：順式中兩個高電負度 Cl 位於雙鍵同側，C-Cl 鍵偶極向量無法抵銷（μ > 0，極性分子）；反式中兩個 Cl 位於對角方向，向量完全抵銷（μ = 0，非極性分子）。",
            "步驟 3：分子量相同時，極性的順式因具額外偶極-偶極力，沸點（60°C）高於非極性的反式（48°C）。"
          ],
          conceptBasis: "順反異構物中，對稱反式常偶極抵銷呈非極性（沸點較低、熔點常較高）；順式具淨偶極矩呈極性（沸點較高）。",
          optionAnalysis: {
            A: "正確原因：順式具淨偶極矩而多出偶極-偶極作用力，沸點高於非極性的反式異構物。",
            B: "錯誤原因：對稱性高的反式鍵偶極彼此抵銷，偶極矩為 0（小於順式），沸點低於順式。",
            C: "錯誤原因：含極性鍵不代表分子整體有極性，反式因空間反演對稱而成為非極性分子。",
            D: "錯誤原因：順、反 1,2-二氯乙烯的兩個碳皆含雙鍵（SN = 3），均採 sp² 混成。"
          }
        }
      },
      {
        id: "g2-2-u1-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科必考",
        stem: "硫氰酸根離子（SCN⁻）可寫出三種符合八隅體的路易斯共振結構：(I) [S=C=N]⁻、(II) [S-C≡N]⁻、(III) [S≡C-N]⁻。依據形式電荷（FC = 價電子數 - 孤對電子數 - 鍵結電子數/2）與電負度大小（N > S ≈ C），下列何者對真實結構貢獻最大？",
        options: [
          { label: "A", text: "結構 (III) [S≡C-N]⁻，因 N 帶有 -2 形式電荷最能展現其高電負度" },
          { label: "B", text: "結構 (II) [S-C≡N]⁻，因三鍵鍵能最強且 S 帶 -1 形式電荷比 N 帶 -1 更安定" },
          { label: "C", text: "三種共振結構完全等價，對真實分子的貢獻權重皆為 1/3" },
          { label: "D", text: "結構 (I) [S=C=N]⁻，各原子形式電荷分別為 0、0、-1，且唯一負形式電荷落在電負度最高的 N 上" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：計算各結構形式電荷（價電子 S=6、C=4、N=5）：",
            "  • 結構 (I) [S=C=N]⁻：FC(S) = 6 - 4 - 2 = 0；FC(C) = 4 - 0 - 4 = 0；FC(N) = 5 - 4 - 2 = -1。",
            "  • 結構 (II) [S-C≡N]⁻：FC(S) = 6 - 6 - 1 = -1；FC(C) = 0；FC(N) = 5 - 2 - 3 = 0。",
            "  • 結構 (III) [S≡C-N]⁻：FC(S) = 6 - 2 - 3 = +1；FC(C) = 0；FC(N) = 5 - 6 - 1 = -2。",
            "步驟 2：優先選擇形式電荷絕對值最小者（排除 III）；在 (I) 與 (II) 間，負電荷落在電負度最高原子（N）上的結構 (I) 最穩定、貢獻最大。"
          ],
          conceptBasis: "最佳路易斯結構判準：形式電荷絕對值總和最小，且負形式電荷優先分配於電負度最大之原子。",
          optionAnalysis: {
            A: "錯誤原因：結構 (III) 出現 +1 與 -2 的嚴重電荷分離，能量最高、貢獻最小。",
            B: "錯誤原因：N 的電負度（3.0）大於 S（2.6），負形式電荷位於 N 上較位於 S 上更穩定。",
            C: "錯誤原因：三種結構原子鍵結方式與形式電荷分布皆不同，並非等價共振結構。",
            D: "正確原因：結構 (I) 形式電荷分布為 (0, 0, -1)，且負電荷落在電負度最高的 N 原子上。"
          }
        }
      },
      {
        id: "g2-2-u1-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "依據 VSEPR 理論判斷下列四種具擴充八隅體中心原子的分子或離子，何者的分子形狀為「平面四方形」且整體呈非極性？",
        options: [
          { label: "A", text: "ClF3" },
          { label: "B", text: "ICl4⁻" },
          { label: "C", text: "BrF5" },
          { label: "D", text: "SF4" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：計算各物種中心原子的鍵結對（BP）與孤對電子（LP）：",
            "  • ClF3：中心 Cl (7e) + 3F → 3BP + 2LP（SN = 5，三角雙錐電子組態）⇒ T 字形（極性）。",
            "  • ICl4⁻：中心 I (7e) + 4Cl + 1e⁻ → 4BP + 2LP（SN = 6，八面體電子組態，2LP 分佔上下對立軸向）⇒ 平面四方形（非極性）。",
            "  • BrF5：中心 Br (7e) + 5F → 5BP + 1LP（SN = 6）⇒ 四角錐形（極性）。",
            "  • SF4：中心 S (6e) + 4F → 4BP + 1LP（SN = 5）⇒ 蹺蹺板形（極性）。"
          ],
          conceptBasis: "SN = 6（八面體電子組態）中含 4BP + 2LP 時，兩對孤對必處於 180° 對立位置，形成高度對稱之平面四方形。",
          optionAnalysis: {
            A: "錯誤原因：ClF3 為 3BP + 2LP（SN = 5），形狀為 T 字形且為極性分子。",
            B: "正確原因：ICl4⁻ 為 4BP + 2LP（SN = 6），四個 Cl 位於赤道正方形頂點，偶極完全抵銷為平面四方形非極性。",
            C: "錯誤原因：BrF5 為 5BP + 1LP（SN = 6），形狀為四角錐形且具淨偶極矩。",
            D: "錯誤原因：SF4 為 4BP + 1LP（SN = 5），孤對佔赤道位呈蹺蹺板形，為極性分子。"
          }
        }
      },
      {
        id: "g2-2-u1-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科挑戰",
        stem: "將下列四種含碳氧鍵的分子或離子，依「碳-氧（C-O）鍵長由短到長」排列，何者正確？",
        options: [
          { label: "A", text: "CH3OH < CO3²⁻ < CO2 < CO" },
          { label: "B", text: "CO < CO3²⁻ < CO2 < CH3OH" },
          { label: "C", text: "CO < CO2 < CO3²⁻ < CH3OH" },
          { label: "D", text: "CO2 < CO < CO3²⁻ < CH3OH" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：相同兩原子間，共價鍵「鍵級越大，鍵能越強、鍵長越短」。",
            "步驟 2：逐一計算各物種的 C-O 平均鍵級：",
            "  • CO（:C≡O:）：三鍵，鍵級 = 3.0；",
            "  • CO2（O=C=O）：雙鍵，鍵級 = 2.0；",
            "  • CO3²⁻（三個等價共振結構，4 鍵分攤於 3 個鍵位）：平均鍵級 = 4/3 ≈ 1.33；",
            "  • CH3OH（H3C-OH）：單鍵，鍵級 = 1.0。",
            "步驟 3：鍵級 CO (3.0) > CO2 (2.0) > CO3²⁻ (1.33) > CH3OH (1.0)，故鍵長由短到長為 CO < CO2 < CO3²⁻ < CH3OH。"
          ],
          conceptBasis: "共振使 π 電子離域平均分配，平均鍵級越大者鍵長越短。",
          optionAnalysis: {
            A: "錯誤原因：排成了由長到短（鍵長遞減）的相反順序。",
            B: "錯誤原因：CO3²⁻ 的平均鍵級為 4/3 ≈ 1.33，小於 CO2 的 2.0，故 CO3²⁻ 鍵長應比 CO2 更長。",
            C: "正確原因：鍵級依序為 3.0 > 2.0 > 1.33 > 1.0，鍵長對應由短到長完全正確。",
            D: "錯誤原因：CO 為三鍵（鍵級 3）而非雙鍵，其鍵長短於 CO2。"
          }
        }
      },
      {
        id: "g2-2-u1-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科計算",
        stem: "丙二烯（H2C=C=CH2）是結構特殊的累積二烯烴。關於一個丙二烯分子的碳原子混成軌域與幾何共平面性，下列敘述何者正確？",
        options: [
          { label: "A", text: "三個碳原子皆採 sp² 混成，分子中所有 7 個原子完全共平面" },
          { label: "B", text: "中間碳採 sp 混成，兩個 π 鍵位於同一平面，故 4 個氫原子完全共平面" },
          { label: "C", text: "分子中共有 4 個 σ 鍵與 4 個 π 鍵" },
          { label: "D", text: "兩端碳採 sp²、中間碳採 sp 混成，因中間碳兩正交 p 軌域分別形成 π 鍵，兩端 CH2 平面互相垂直而不共平面" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：兩端碳各有 3 個 σ 鍵（2 個 C-H + 1 個 C-C），採 sp² 混成；中間碳有 2 個 σ 鍵與 2 個 π 鍵，採 sp 混成。",
            "步驟 2：中間 sp 碳的兩個未混成 p 軌域（如 py 與 pz）彼此正交（90°），分別與左側及右側端碳的 p 軌域重疊形成兩個互相垂直的 π 鍵。",
            "步驟 3：因此兩端 CH2 所在平面彼此垂直（夾角 90°），四個氫原子「不共平面」；且全分子共 7 個原子無環，含 6 個 σ 鍵與 2 個 π 鍵。"
          ],
          conceptBasis: "累積雙鍵（=C=）中心碳為 sp 混成，兩正交 π 鍵迫使兩端置換基平面旋轉 90° 而互為垂直。",
          optionAnalysis: {
            A: "錯誤原因：中間碳僅接 2 個原子（2σ + 2π），必為 sp 混成而非 sp²，且全分子不共平面。",
            B: "錯誤原因：同一碳原子上的兩個未混成 p 軌域必定互相垂直，無法位於同一平面。",
            C: "錯誤原因：非環 7 原子分子有 7 - 1 = 6 個 σ 鍵，兩個雙鍵各貢獻 1 個 π 鍵共 2 個 π 鍵。",
            D: "正確原因：準確說明兩端 sp²、中央 sp 及正交 π 鍵導致兩端 CH2 平面互相垂直的立體結構。"
          }
        }
      },
      {
        id: "g2-2-u1-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科深化",
        stem: "[超綱延伸] 依據分子軌域（MO）理論，第二週期雙原子分子在 Z ≤ 7（B2、C2、N2）時因 2s-2p 混成發生能階反轉：σ2s < σ*2s < π2p < σ2p < π*2p < σ*2p。據此填入價電子推論基態 B2（6 價電子）與 C2（8 價電子）的鍵級與磁性，下列何者正確？",
        options: [
          { label: "A", text: "B2 鍵級為 1 且具順磁性；C2 鍵級為 2 且具反磁性" },
          { label: "B", text: "B2 鍵級為 1 且具反磁性；C2 鍵級為 2 且具順磁性" },
          { label: "C", text: "B2 與 C2 的鍵級皆為 2，且兩者皆呈順磁性" },
          { label: "D", text: "B2 鍵級為 0 不存在，C2 鍵級為 3 與 N2 相同" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：依能階反轉順序（π2p 低於 σ2p）填入 B2 的 6 個價電子：(σ2s)² (σ*2s)² (π2px)¹ (π2py)¹。",
            "步驟 2：B2 鍵級 = (4 - 2) / 2 = 1，因兩個簡併 π2p 軌域依洪德定則各填 1 電子，具 2 個未成對電子（順磁性）。",
            "步驟 3：填入 C2 的 8 個價電子：(σ2s)² (σ*2s)² (π2p)⁴。鍵級 = (6 - 2) / 2 = 2，所有電子均成對（反磁性）。"
          ],
          conceptBasis: "Z ≤ 7 時 π2p 能量低於 σ2p，實驗證實 B2 呈順磁性且 C2 呈反磁性，是 s-p 能階反轉最強鐵證。",
          optionAnalysis: {
            A: "正確原因：符合 π2p < σ2p 的能階填充結果：B2 有 2 未成對電子（順磁、BO=1），C2 全成對（反磁、BO=2）。",
            B: "錯誤原因：這是忘記 s-p 能階反轉、錯套 Z ≥ 8 順序（σ2p < π2p）所算出的錯誤磁性結果。",
            C: "錯誤原因：B2 僅有 6 個價電子，鍵級為 1 而非 2，且 C2 的 4 個 p 電子剛好填滿兩個 π2p 軌域呈反磁性。",
            D: "錯誤原因：B2 鍵級為 1 可於氣相存在；C2 僅 8 價電子（少於 N2 的 10 價電子），鍵級為 2 而非 3。"
          }
        }
      }
    ],
    "g2-2-u2": [
      {
        id: "g2-2-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎觀念",
        stem: "依據化學反應的「碰撞學說」，反應物分子之間必須同時滿足下列哪兩項條件，才能發生有效碰撞並轉化為生成物？",
        options: [
          { label: "A", text: "碰撞分子具備不小於活化能（Ea）的動能，且碰撞時具有適當的空間位向" },
          { label: "B", text: "碰撞分子必須具有完全相同的分子量，且總反應必須為放熱反應（ΔH < 0）" },
          { label: "C", text: "系統必須加入正催化劑，且容器內氣體壓力必須大於 1 atm" },
          { label: "D", text: "碰撞分子的動能必須小於活化能，以免活化錯合物過於不穩定而分解" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：碰撞學說指出並非每次分子碰撞都會引發反應，唯有「有效碰撞」才能生成產物。",
            "步驟 2：有效碰撞須同時滿足兩大條件：(1) 能量條件——碰撞動能 ≥ 活化能 Ea（足以打斷舊鍵）；(2) 位向條件——分子以正確幾何方位碰撞（足以形成新鍵）。"
          ],
          conceptBasis: "有效碰撞兩大要件：足夠動能（E ≥ Ea）與正確碰撞位向。",
          optionAnalysis: {
            A: "正確原因：精準涵蓋有效碰撞的能量門檻與空間位向兩大條件。",
            B: "錯誤原因：不同分子量分子照樣可反應，且吸熱反應（ΔH > 0）只要越過活化能同樣能發生。",
            C: "錯誤原因：催化劑僅加速反應而非反應發生的必要前提，且低壓下仍可進行有效碰撞。",
            D: "錯誤原因：動能小於活化能無法跨越位能障壁，只會發生彈性反彈而非化學反應。"
          }
        }
      },
      {
        id: "g2-2-u2-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考精選",
        stem: "某可逆反應 A + B ⇌ C 的正反應活化能 Ea(正) = 85 kJ/mol，逆反應活化能 Ea(逆) = 120 kJ/mol。若加入適當正催化劑使正反應活化能降為 60 kJ/mol，則催化後的逆反應活化能 Ea'(逆) 與此反應的反應熱 ΔH 分別為何？",
        options: [
          { label: "A", text: "Ea'(逆) = 120 kJ/mol；ΔH = -60 kJ/mol" },
          { label: "B", text: "Ea'(逆) = 95 kJ/mol；ΔH = +35 kJ/mol" },
          { label: "C", text: "Ea'(逆) = 95 kJ/mol；ΔH = -35 kJ/mol" },
          { label: "D", text: "Ea'(逆) = 145 kJ/mol；ΔH = -35 kJ/mol" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：計算反應熱 ΔH = Ea(正) - Ea(逆) = 85 - 120 = -35 kJ/mol（放熱反應），加入催化劑不改變 ΔH。",
            "步驟 2：催化劑使 Ea(正) 降低 85 - 60 = 25 kJ/mol，亦必然等量降低 Ea(逆) 25 kJ/mol。",
            "步驟 3：Ea'(逆) = 120 - 25 = 95 kJ/mol（驗算：60 - 95 = -35 kJ/mol 完全一致）。"
          ],
          conceptBasis: "ΔH = Ea(正) - Ea(逆)；催化劑等量降低正、逆反應活化能，且不改變 ΔH。",
          optionAnalysis: {
            A: "錯誤原因：催化劑必同時降低正逆反應活化能，且 ΔH 維持 -35 kJ/mol 不變。",
            B: "錯誤原因：ΔH 公式寫反成 Ea(逆) - Ea(正)，錯將放熱反應標示成 +35 kJ/mol。",
            C: "正確原因：正逆活化能同降 25 kJ/mol 得 Ea'(逆) = 95 kJ/mol，且 ΔH 恆為 -35 kJ/mol。",
            D: "錯誤原因：誤將逆反應活化能加上 25 kJ/mol（120 + 25 = 145），違背催化劑降低能障本質。"
          }
        }
      },
      {
        id: "g2-2-u2-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考精選",
        stem: "高壓下氨氣於白金觸媒表面的熱分解反應 2NH3(g) → N2(g) + 3H2(g) 遵循零級反應動力學（r = k）。若初始濃度 [NH3]0 = 0.60 M，速率常數 k = 0.020 M/s，試問經過 10 秒後剩餘的 [NH3] 與第一個半生期 t1/2 分別為何？",
        options: [
          { label: "A", text: "0.30 M；10 s" },
          { label: "B", text: "0.40 M；30 s" },
          { label: "C", text: "0.20 M；15 s" },
          { label: "D", text: "0.40 M；15 s" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：零級反應以固定速率消耗，積分速率式為 [A] = [A]0 - kt。",
            "步驟 2：經過 10 秒後剩餘濃度：[NH3] = 0.60 - 0.020 × 10 = 0.60 - 0.20 = 0.40 M。",
            "步驟 3：零級反應半生期公式為 t1/2 = [A]0 / (2k) = 0.60 / (2 × 0.020) = 15 s。"
          ],
          conceptBasis: "零級反應：[A] = [A]0 - kt；t1/2 = [A]0 / (2k)，半生期與初濃度成正比。",
          optionAnalysis: {
            A: "錯誤原因：10 秒僅消耗 0.20 M 而非一半（0.30 M），故半生期非 10 s。",
            B: "錯誤原因：30 s 是氨氣「完全消耗完畢」所需時間（[A]0 / k），半生期須除以 2 為 15 s。",
            C: "錯誤原因：0.20 M 是 10 秒內「消耗掉」的濃度，剩餘濃度應為 0.60 - 0.20 = 0.40 M。",
            D: "正確原因：10 秒剩餘 0.40 M，消耗一半（0.30 M）需 0.30 / 0.020 = 15 s。"
          }
        }
      },
      {
        id: "g2-2-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "已知氣相反應 2NO(g) + O2(g) → 2NO2(g) 的實驗速率定律式為 r = k[NO]²[O2]。在定溫下將裝有此混合氣體的密閉容器體積壓縮為原來的 1/2，則反應速率變為原來的幾倍？",
        options: [
          { label: "A", text: "4 倍" },
          { label: "B", text: "8 倍" },
          { label: "C", text: "6 倍" },
          { label: "D", text: "1/8 倍" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：定溫下容器體積壓縮為原來的 1/2，各氣體莫耳濃度 [NO] 與 [O2] 均變為原來的 2 倍。",
            "步驟 2：代入速率定律式：r' = k(2[NO])²(2[O2]) = 2² × 2¹ × k[NO]²[O2] = 8r。",
            "步驟 3：總級數為 3 級，濃度加倍時速率增為 2³ = 8 倍。"
          ],
          conceptBasis: "體積變為原來的 1/n 倍時，各氣體濃度變為 n 倍，總級數 N 級反應速率變為 n^N 倍。",
          optionAnalysis: {
            A: "錯誤原因：僅考慮 [NO]² 變為 4 倍，忘記 [O2] 濃度也同步變為 2 倍。",
            B: "正確原因：2² × 2¹ = 8 倍，符合三級氣相反應體積減半的速率倍增規律。",
            C: "錯誤原因：誤將級數相乘或相加（2×2 + 2 = 6），而非依指數律相乘（2² × 2¹）。",
            D: "錯誤原因：將體積與濃度反比關係搞反，誤以為體積縮小會讓濃度減半。"
          }
        }
      },
      {
        id: "g2-2-u2-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究",
        stem: "進行硫代硫酸鈉與鹽酸的秒錶反應實驗（S2O3²⁻ + 2H⁺ → S↓ + SO2 + H2O），定溫定總體積下以硫沉澱完全遮蓋瓶底十字記號所需時間 t 的倒數（1/t）代表相對反應速率，測得數據如下：\n• 實驗 1：[S2O3²⁻] = 0.10 M，[H⁺] = 0.10 M，t = 40 s\n• 實驗 2：[S2O3²⁻] = 0.20 M，[H⁺] = 0.10 M，t = 20 s\n• 實驗 3：[S2O3²⁻] = 0.20 M，[H⁺] = 0.20 M，t = 20 s\n試由此實驗推斷該反應對 S2O3²⁻ 與 H⁺ 的反應級數各為何？",
        options: [
          { label: "A", text: "對 S2O3²⁻ 為二級、對 H⁺ 為一級" },
          { label: "B", text: "對 S2O3²⁻ 為零級、對 H⁺ 為一級" },
          { label: "C", text: "對 S2O3²⁻ 為一級、對 H⁺ 為零級" },
          { label: "D", text: "對 S2O3²⁻ 為一級、對 H⁺ 為二級" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：產生固定量硫沉澱所需時間 t 與反應速率 r 成反比（r ∝ 1/t）。",
            "步驟 2：比較實驗 1 與 2：[H⁺] 固定，[S2O3²⁻] 變為 2 倍，遮蓋時間從 40 s 縮短為 20 s（t 變 1/2 ⇒ r 變 2 倍 = 2¹），故對 S2O3²⁻ 為一級。",
            "步驟 3：比較實驗 2 與 3：[S2O3²⁻] 固定，[H⁺] 變為 2 倍，遮蓋時間仍為 20 s（r 變 1 倍 = 2⁰），故對 H⁺ 為零級。"
          ],
          conceptBasis: "遮蓋十字記號實驗中 r ∝ 1/t，時間縮短一半代表速率加倍；反應級數須由實驗數據決定。",
          optionAnalysis: {
            A: "錯誤原因：實驗 1→2 速率僅變 2 倍非 4 倍，且實驗 2→3 速率不變代表對 H⁺ 為零級。",
            B: "錯誤原因：將 S2O3²⁻ 與 H⁺ 兩組控制變因的結論完全對調。",
            C: "正確原因：[S2O3²⁻] 加倍使時間減半（一級），[H⁺] 加倍時間不變（零級）。",
            D: "錯誤原因：未分析實驗數據，直接錯抄平衡方程式係數（1 與 2）當作反應級數。"
          }
        }
      },
      {
        id: "g2-2-u2-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "某兩步驟反應 A → B → C 的反應途徑位能數據如下：反應物 A = 20 kJ、第一過渡態 TS1 = 110 kJ、中間產物 B = 50 kJ、第二過渡態 TS2 = 90 kJ、生成物 C = 10 kJ。下列關於此反應位能圖之分析，何者正確？",
        options: [
          { label: "A", text: "步驟一活化能為 90 kJ 大於步驟二的 40 kJ，故步驟一為速率決定步驟，且總反應為放熱反應（ΔH = -10 kJ）" },
          { label: "B", text: "步驟二過渡態能量為 90 kJ，故其活化能為 90 kJ，與步驟一並列速率決定步驟" },
          { label: "C", text: "中間體 B 位於位能曲線極大值處，極不穩定無法短暫存在" },
          { label: "D", text: "總反應活化能為 110 kJ，且總反應為吸熱反應（ΔH = +30 kJ）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：計算各步驟活化能（過渡態位能減去該步起點位能）：Ea1 = 110 - 20 = 90 kJ；Ea2 = 90 - 50 = 40 kJ。",
            "步驟 2：因 Ea1 (90 kJ) > Ea2 (40 kJ)，步驟一能障最高、速率最慢，為速率決定步驟（RDS）。",
            "步驟 3：總反應熱 ΔH = H(C) - H(A) = 10 - 20 = -10 kJ < 0，屬於放熱反應。"
          ],
          conceptBasis: "多步驟反應每步活化能皆從該步驟起點（反應物或中間體）算至過渡態峰頂；總 ΔH = H(終產物) - H(始反應物)。",
          optionAnalysis: {
            A: "正確原因：Ea1 = 90 kJ > Ea2 = 40 kJ（步驟一為 RDS），且總反應 ΔH = 10 - 20 = -10 kJ（放熱）。",
            B: "錯誤原因：步驟二是從中間體 B（50 kJ）出發，故 Ea2 = 90 - 50 = 40 kJ 而非 90 kJ。",
            C: "錯誤原因：過渡態（TS1、TS2）位於位能極大值，中間體 B 位於兩峰之間的「局部極小值（波谷）」，具真實鍵結可短暫存在。",
            D: "錯誤原因：Ea1 須扣除 A 的初始位能 20 kJ（應為 90 kJ），且 C 的位能低於 A 故為放熱反應。"
          }
        }
      },
      {
        id: "g2-2-u2-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "在定溫定容的密閉容器中僅充入 0.40 atm 的純氣體 A(g)，發生一級分解反應 A(g) → 2B(g)，其半生期為 15 分鐘。試求反應進行 30 分鐘後容器內的「氣體總壓」為何？",
        options: [
          { label: "A", text: "0.10 atm" },
          { label: "B", text: "0.40 atm" },
          { label: "C", text: "0.60 atm" },
          { label: "D", text: "0.70 atm" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：定溫定容下氣體分壓與濃度成正比，30 分鐘恰為 30 / 15 = 2 個半生期。",
            "步驟 2：剩餘 A 的分壓：P(A) = 0.40 × (1/2)² = 0.10 atm。",
            "步驟 3：消耗的 A 分壓 ΔP(A) = 0.40 - 0.10 = 0.30 atm；依係數 1 : 2，生成 B 的分壓 P(B) = 2 × 0.30 = 0.60 atm。",
            "步驟 4：容器內總壓 P總 = P(A) + P(B) = 0.10 + 0.60 = 0.70 atm。"
          ],
          conceptBasis: "以總壓追蹤氣體分解反應時，須同時計入剩餘反應物分壓與依係數生成的產物分壓。",
          optionAnalysis: {
            A: "錯誤原因：0.10 atm 僅為 30 分鐘後「剩餘 A」的分壓，忘記加上生成的氣體 B 分壓。",
            B: "錯誤原因：1 mol A 分解產生 2 mol B，氣體總莫耳數增加，總壓必高於初始壓力 0.40 atm。",
            C: "錯誤原因：0.60 atm 僅為生成的 B 分壓，忘記加上尚未分解的 0.10 atm A。",
            D: "正確原因：剩餘 0.10 atm A 加上生成 0.60 atm B，總壓為 0.70 atm。"
          }
        }
      },
      {
        id: "g2-2-u2-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "環境素養",
        stem: "平流層中氯自由基催化臭氧分解的簡化反應機構如下：\n• 步驟一（慢）：Cl(g) + O3(g) → ClO(g) + O2(g)\n• 步驟二（快）：ClO(g) + O(g) → Cl(g) + O2(g)\n關於此機構中的催化劑、中間產物與總速率定律式，下列敘述何者正確？",
        options: [
          { label: "A", text: "ClO 為催化劑，Cl 為中間產物，總速率定律式為 r = k[O3][O]" },
          { label: "B", text: "Cl 為催化劑，ClO 為中間產物，且總速率定律式為 r = k[Cl][O3]" },
          { label: "C", text: "催化劑絕不可出現在速率定律式中，故總速率定律式必為 r = k[O3]" },
          { label: "D", text: "步驟二速率最快為速率決定步驟，故總速率定律式為 r = k[ClO][O]" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：兩步驟相加得總反應式：O3(g) + O(g) → 2O2(g)。",
            "步驟 2：Cl 在步驟一先消耗、於步驟二再生，故 Cl 為「催化劑」；ClO 在步驟一先生成、於步驟二消耗，故 ClO 為「中間產物」。",
            "步驟 3：步驟一為慢步驟（速率決定步驟 RDS），且為基本反應，故總速率式為 r = k[Cl][O3]（催化劑參與 RDS 時其濃度會出現在速率定律式中）。"
          ],
          conceptBasis: "先耗後生為催化劑、先生後耗為中間體；催化劑若參與 RDS，其濃度可且應保留在最終速率式中。",
          optionAnalysis: {
            A: "錯誤原因：將催化劑（Cl）與中間產物（ClO）角色完全寫反，且直接抄寫總反應式物種當速率式。",
            B: "正確原因：Cl 先耗後生為催化劑、ClO 先生後耗為中間體，慢步驟直接給出 r = k[Cl][O3]。",
            C: "錯誤原因：只有「中間產物」須從最終速率式消去，參與慢步驟的「催化劑」會出現在速率定律式中（濃度越高催化越快）。",
            D: "錯誤原因：最「慢」的步驟一才是速率決定步驟，而非最快步驟二。"
          }
        }
      },
      {
        id: "g2-2-u2-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "實驗設計",
        stem: "雙分子反應 A + B → C 的真實速率定律式為 r = k[A][B]。實驗室以擬一級反應法（Pseudo-first-order）測定 k 值：配製 [B]0 = 2.0 M 遠大於 [A]0 = 0.0020 M 的混合液，追蹤 [A] 呈現一級衰減且測得表觀半生期為 34.65 s（已知 ln 2 ≈ 0.693）。試求該反應真實的二級速率常數 k 為何？",
        options: [
          { label: "A", text: "0.010 M⁻¹·s⁻¹" },
          { label: "B", text: "0.020 s⁻¹" },
          { label: "C", text: "0.040 M⁻¹·s⁻¹" },
          { label: "D", text: "10 M⁻¹·s⁻¹" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：因 [B]0 ≫ [A]0，反應全程 [B] 近似維持定值 2.0 M，速率式化簡為 r ≈ k'[A]，其中擬一級常數 k' = k[B]0。",
            "步驟 2：由一級半生期公式求 k'：k' = ln 2 / t1/2 = 0.693 / 34.65 = 0.020 s⁻¹。",
            "步驟 3：還原真實二級速率常數 k = k' / [B]0 = 0.020 / 2.0 = 0.010 M⁻¹·s⁻¹。"
          ],
          conceptBasis: "擬一級反應法：令過量反應物濃度近似定值，由 k' = 0.693 / t1/2 求得表觀常數後，再除以過量濃度 [B]0 得真實 k。",
          optionAnalysis: {
            A: "正確原因：先得擬一級常數 k' = 0.020 s⁻¹，再除以 [B]0 = 2.0 M 得真實二級常數 k = 0.010 M⁻¹·s⁻¹。",
            B: "錯誤原因：0.020 s⁻¹ 僅是包含 [B]0 在內的擬一級速率常數 k'，尚未除回 [B]0。",
            C: "錯誤原因：誤將 k' 乘以 [B]0（0.020 × 2.0 = 0.040）而非除以 [B]0。",
            D: "錯誤原因：誤將 k' 除以限量反應物初濃度 [A]0 = 0.0020 M（0.020 / 0.0020 = 10）。"
          }
        }
      },
      {
        id: "g2-2-u2-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科深化",
        stem: "[超綱延伸] 單分子氣體異構化反應遵守林德曼（Lindemann）碰撞活化機制：A + A ⇌ A* + A（正、逆速率常數 k1、k-1）與 A* → P（速率常數 k2）。對高活潑中間體 A* 套用穩態近似（d[A*]/dt = 0）可推得總速率式 r = (k1·k2[A]²) / (k-1[A] + k2)。據此推論該反應在「極高壓（[A] 很大）」與「極低壓（[A] 很小）」下分別呈現何種表觀反應級數？",
        options: [
          { label: "A", text: "極高壓呈二級反應；極低壓呈一級反應" },
          { label: "B", text: "無論極高壓或極低壓，總反應皆恆呈現二級反應" },
          { label: "C", text: "極高壓呈一級反應（受限於 A* 分解）；極低壓呈二級反應（受限於雙分子碰撞活化）" },
          { label: "D", text: "極高壓呈零級反應；極低壓呈一級反應" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：當系統處於極高壓（[A] 很大）時，k-1[A] ≫ k2，分母可近似為 k-1[A]，則 r ≈ (k1·k2[A]²) / (k-1[A]) = (k1k2/k-1)[A]，呈「一級反應」。",
            "步驟 2：當系統處於極低壓（[A] 很小）時，k-1[A] ≪ k2，分母可近似為 k2，則 r ≈ (k1·k2[A]²) / k2 = k1[A]²，呈「二級反應」。",
            "步驟 3：物理意義：高壓下碰撞充足、A* 單分子分解成瓶頸（一級）；低壓下分子稀少、雙分子碰撞活化成瓶頸（二級）。"
          ],
          conceptBasis: "穩態近似法推導林德曼機制：r = k1k2[A]²/(k-1[A]+k2)，高壓趨近一級、低壓趨近二級。",
          optionAnalysis: {
            A: "錯誤原因：將極高壓與極低壓的近似結果正好對調。",
            B: "錯誤原因：忽略分母中 k-1[A] 在高壓時不可忽略，高壓下分子分母各消去一個 [A] 會降為一級。",
            C: "正確原因：正確分析兩個壓力極限下的分母主導項與物理瓶頸，高壓一級、低壓二級。",
            D: "錯誤原因：分子為 [A]²、分母最高僅 [A]¹，相除後最低次數為 1 次方（一級），不可能出現零級。"
          }
        }
      }
    ],
    "g2-2-u3": [
      {
        id: "g2-2-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "段考精選",
        stem: "已知某定溫下可逆反應 2SO2(g) + O2(g) ⇌ 2SO3(g) 的平衡常數 Kc = 100。試求同溫下反應 SO3(g) ⇌ SO2(g) + 1/2 O2(g) 的平衡常數 Kc' 為何？",
        options: [
          { label: "A", text: "0.010" },
          { label: "B", text: "0.10" },
          { label: "C", text: "-50" },
          { label: "D", text: "10" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：目標反應式是將原反應式「逆寫」並將全部係數「乘以 1/2」。",
            "步驟 2：反應逆寫時平衡常數取倒數（1 / 100 = 0.010）；係數乘以 1/2 時平衡常數取 1/2 次方（開平方根）。",
            "步驟 3：Kc' = (1 / 100)^(1/2) = √0.010 = 0.10。"
          ],
          conceptBasis: "平衡常數運算：逆寫取倒數（1/K），係數乘 n 取 n 次方（K^n）。",
          optionAnalysis: {
            A: "錯誤原因：只將平衡常數取倒數（1/100 = 0.010），忘記係數減半須再開平方根。",
            B: "正確原因：逆寫取倒數再開根號得 √(1/100) = 0.10。",
            C: "錯誤原因：誤套熱化學 ΔH 的線性運算規則（逆寫變號、係數減半除以 2）；平衡常數 K 恆為正值。",
            D: "錯誤原因：只將原平衡常數開平方根（√100 = 10），忘記反應式已逆寫須取倒數。"
          }
        }
      },
      {
        id: "g2-2-u3-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "基礎觀念",
        stem: "高爐煉鐵的異相可逆反應為 Fe2O3(s) + 3CO(g) ⇌ 2Fe(s) + 3CO2(g)。試問此反應的濃度平衡常數 Kc 表示式應寫為下列何者？",
        options: [
          { label: "A", text: "Kc = ([Fe]²[CO2]³) / ([Fe2O3][CO]³)" },
          { label: "B", text: "Kc = [CO]³ / [CO2]³" },
          { label: "C", text: "Kc = [CO2] / [CO]" },
          { label: "D", text: "Kc = [CO2]³ / [CO]³" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：異相平衡中純固體（Fe2O3、Fe）密度與濃度為定值、活性定義為 1，不列入平衡常數式。",
            "步驟 2：僅列入氣態生成物 CO2 與反應物 CO，並各取其平衡係數 3 為次方，得 Kc = [CO2]³ / [CO]³。"
          ],
          conceptBasis: "平衡常數僅包含氣體與水溶液物種，純固體與純液體不寫入表示式。",
          optionAnalysis: {
            A: "錯誤原因：誤將純固體 Fe2O3(s) 與 Fe(s) 寫入平衡常數表示式中。",
            B: "錯誤原因：分子與分母顛倒，平衡常數應為「生成物除以反應物」。",
            C: "錯誤原因：忘記將氣體濃度依平衡係數取三次方。",
            D: "正確原因：略去純固體後依係數取次方，得 [CO2]³ / [CO]³。"
          }
        }
      },
      {
        id: "g2-2-u3-x3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "實驗觀察",
        stem: "密閉玻璃球內裝有達平衡的混合氣體：N2O4(g, 無色) ⇌ 2NO2(g, 紅棕色)，ΔH = +58 kJ。若將此玻璃球由室溫移入 80°C 熱水中靜置至重新達平衡，可觀察到何種變化？",
        options: [
          { label: "A", text: "氣體紅棕色變深，平衡向右移動且平衡常數 K 變大" },
          { label: "B", text: "氣體紅棕色變淺，平衡向左移動且平衡常數 K 變小" },
          { label: "C", text: "氣體紅棕色變深，但平衡常數 K 維持不變" },
          { label: "D", text: "正反應速率變快、逆反應速率變慢，導致平衡向右移動" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：正反應 ΔH = +58 kJ > 0 為吸熱反應；依勒沙特列原理，升高溫度使平衡向「吸熱方向（右側）」移動。",
            "步驟 2：右側紅棕色的 NO2 生成增多，故氣體顏色明顯變深，且平衡常數 K 隨升溫而增大。"
          ],
          conceptBasis: "升高溫度使平衡向吸熱側移動，且會改變平衡常數 K（吸熱反應升溫 K 變大）。",
          optionAnalysis: {
            A: "正確原因：吸熱反應升溫向右移動，NO2 增多使紅棕色變深且 K 變大。",
            B: "錯誤原因：移入冰水降溫才會向左變淺、K 變小，熱水升溫效果相反。",
            C: "錯誤原因：溫度是唯一能改變平衡常數 K 的變因，升溫必使 K 值改變。",
            D: "錯誤原因：升高溫度會使正、逆反應速率「同時加快」，只是吸熱的正反應加快幅度更大。"
          }
        }
      },
      {
        id: "g2-2-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "同溫下已知兩個平衡反應的常數：\n(1) A(g) + B(g) ⇌ C(g)，K1 = 4.0\n(2) 2C(g) ⇌ D(g)，K2 = 0.50\n試求同溫下總反應 2A(g) + 2B(g) ⇌ D(g) 的平衡常數 K3 為何？",
        options: [
          { label: "A", text: "8.5" },
          { label: "B", text: "2.0" },
          { label: "C", text: "8.0" },
          { label: "D", text: "32" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：目標反應可由 2 × (1) + (2) 消去中間物種 2C(g) 得到。",
            "步驟 2：式 (1) 係數乘以 2 ⇒ 平衡常數平方為 K1² = 4.0² = 16。",
            "步驟 3：兩反應式相加時平衡常數相乘：K3 = K1² × K2 = 16 × 0.50 = 8.0。"
          ],
          conceptBasis: "方程式倍乘 n 時 K 取 n 次方，兩式相加時總 K 為各式平衡常數相乘。",
          optionAnalysis: {
            A: "錯誤原因：誤用熱化學 ΔH 的線性加法規則（2 × 4.0 + 0.50 = 8.5）。",
            B: "錯誤原因：忘記將式 (1) 係數乘 2 時 K1 須平方，誤算 4.0 × 0.50 = 2.0。",
            C: "正確原因：K3 = 4.0² × 0.50 = 16 × 0.50 = 8.0。",
            D: "錯誤原因：誤將 K1² 除以 K2（16 / 0.50 = 32），而非相乘。"
          }
        }
      },
      {
        id: "g2-2-u3-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "段考必考",
        stem: "某定溫下可逆反應 H2(g) + I2(g) ⇌ 2HI(g) 的濃度平衡常數 Kc = 16。今於 1.0 L 密閉容器中充入 1.0 mol H2(g) 與 1.0 mol I2(g)，達化學平衡時容器內 HI(g) 的濃度約為多少 M？",
        options: [
          { label: "A", text: "0.67 M" },
          { label: "B", text: "1.33 M" },
          { label: "C", text: "1.60 M" },
          { label: "D", text: "0.33 M" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：容器 1.0 L，初濃度 [H2]0 = [I2]0 = 1.0 M，[HI]0 = 0。",
            "步驟 2：列 ICE 表設 H2 消耗 x M，則平衡時 [H2] = 1.0 - x、[I2] = 1.0 - x、[HI] = 2x。",
            "步驟 3：代入 Kc = (2x)² / (1.0 - x)² = 16，兩邊直接開正平方根得 2x / (1.0 - x) = 4。",
            "步驟 4：2x = 4.0 - 4x ⇒ 6x = 4.0 ⇒ x = 2/3 ≈ 0.667 M，故平衡 [HI] = 2x = 4/3 ≈ 1.33 M。"
          ],
          conceptBasis: "等式左右皆為完全平方時可直接開根號求解 ICE 表，最後務必依係數乘 2 求 [HI]。",
          optionAnalysis: {
            A: "錯誤原因：0.67 M 是反應消耗量 x，題目所求 [HI] 平衡濃度應為 2x = 1.33 M。",
            B: "正確原因：解得 x = 2/3 M，平衡時 [HI] = 2x = 4/3 ≈ 1.33 M（驗算 (4/3)² / (1/3)² = 16）。",
            C: "錯誤原因：開根號時忘記 HI 的係數 2（誤解 x/(1-x) = 4 得 x = 0.80 再乘 2 得 1.60）。",
            D: "錯誤原因：0.33 M 為平衡時剩餘反應物 [H2] 與 [I2] 的濃度（1.0 - 2/3）。"
          }
        }
      },
      {
        id: "g2-2-u3-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "實驗探究",
        stem: "將裝有 N2O4(g, 無色) ⇌ 2NO2(g, 紅棕色) 平衡混合氣體的透明密閉針筒，在定溫下迅速推動活塞把體積壓縮為原來的一半並固定。比較「原平衡」、「壓縮瞬間」與「壓縮後新平衡」三者的氣體紅棕色深淺（即 [NO2] 大小），下列何者正確？",
        options: [
          { label: "A", text: "新平衡比原平衡淺，因平衡向左移動消耗了紅棕色 NO2" },
          { label: "B", text: "新平衡與原平衡顏色完全相同，因平衡移動完全抵銷了體積壓縮的影響" },
          { label: "C", text: "壓縮瞬間顏色不變，隨後隨平衡左移逐漸變淺" },
          { label: "D", text: "顏色深淺：壓縮瞬間 > 新平衡 > 原平衡（先突然變深，再略微變淺但仍比原平衡深）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：定溫下體積突然減半，瞬間所有氣體濃度（含 [NO2]）暴增為原來的 2 倍，故壓縮瞬間顏色最深。",
            "步驟 2：因氣體係數左側（1）小於右側（2），平衡將向左移動使部分 NO2 轉為無色 N2O4，顏色由壓縮瞬間略微變淺。",
            "步驟 3：依勒沙特列原理，平衡移動僅能「部分抵銷」外在擾動，無法完全恢復原濃度，故最終 [NO2]新平衡 仍大於 [NO2]原平衡。"
          ],
          conceptBasis: "勒沙特列原理對濃度／體積擾動僅為「部分抵銷」，絕不會反向過度抵銷至低於原濃度（單氣體異相平衡除外）。",
          optionAnalysis: {
            A: "錯誤原因：誤以為平衡左移會把濃度拉到比原平衡更低，違反部分抵銷原則。",
            B: "錯誤原因：僅像 CaCO3(s) ⇌ CaO(s) + CO2(g) 等單一氣體異相平衡才會完全恢復原分壓，均相氣體反應不會完全抵銷。",
            C: "錯誤原因：壓縮瞬間體積減半會立即使單位體積分子數加倍，顏色必定瞬間變深。",
            D: "正確原因：準確區分壓縮瞬間濃度翻倍與隨後平衡左移部分抵銷的兩階段顏色變化。"
          }
        }
      },
      {
        id: "g2-2-u3-x7",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "工業素養",
        stem: "工業上哈伯法合成氨 N2(g) + 3H2(g) ⇌ 2NH3(g)（ΔH = -92 kJ）通常操作於約 450°C、200～300 atm、鐵粉催化劑，並持續將生成的 NH3 冷凝液化移出。關於上述製程條件設計的理由，下列敘述何者「錯誤」？",
        options: [
          { label: "A", text: "採用 450°C 高溫是為了增大此放熱反應的平衡常數 Kp 以提升理論平衡產率" },
          { label: "B", text: "採用高壓可同時加快反應速率，並使平衡向氣體分子數較少的右側移動" },
          { label: "C", text: "加入鐵催化劑可降低活化能並縮短達平衡時間，但不改變平衡常數 K" },
          { label: "D", text: "持續冷凝移出 NH3 可使反應商 Q 小於 K，促使反應持續向右進行以提高原料轉化率" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：合成氨為放熱反應（ΔH < 0），升高溫度反而會使平衡向左移動、平衡常數 Kp「變小」、理論平衡產率下降。",
            "步驟 2：工業之所以仍採 450°C 中高溫，是為了確保足夠快的反應速率與鐵粉催化劑的活性（動力學與熱力學之最佳折衷）。"
          ],
          conceptBasis: "哈伯法採中溫（450°C）是基於「反應速率與觸媒活性」考量，而非為了提高放熱反應的平衡常數。",
          optionAnalysis: {
            A: "正確原因（本題欲選錯誤敘述）：放熱反應升溫會使 Kp 減小而非增大，450°C 是為兼顧反應速率與觸媒活性。",
            B: "錯誤原因（敘述正確）：左側 4 mol 氣體變右側 2 mol，高壓對速率與平衡產率皆有利。",
            C: "錯誤原因（敘述正確）：催化劑僅降活化能加快達平衡，不影響平衡位置與 K 值。",
            D: "錯誤原因（敘述正確）：移出產物 NH3 使 Q < K，有效推動淨反應持續向右。"
          }
        }
      },
      {
        id: "g2-2-u3-x8",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科挑戰",
        stem: "在定溫真空密閉容器中置入足量固態硫氫化銨，發生分解平衡 NH4HS(s) ⇌ NH3(g) + H2S(g)，測得平衡總壓為 0.80 atm。試求此溫度下的 Kp，以及若改在同溫下預先充入 0.60 atm NH3(g) 後再放入足量 NH4HS(s)，達新平衡時 H2S(g) 的分壓為何？",
        options: [
          { label: "A", text: "Kp = 0.64；P(H2S) = 0.40 atm" },
          { label: "B", text: "Kp = 0.16；P(H2S) = 0.27 atm" },
          { label: "C", text: "Kp = 0.16；P(H2S) = 0.20 atm" },
          { label: "D", text: "Kp = 0.16；P(H2S) = 0.40 atm" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：真空純分解時 P(NH3) = P(H2S) = 0.80 / 2 = 0.40 atm，故 Kp = P(NH3)·P(H2S) = 0.40 × 0.40 = 0.16。",
            "步驟 2：預充 0.60 atm NH3 後設固體分解產生 x atm 的 NH3 與 x atm 的 H2S，則平衡時 P(NH3) = 0.60 + x、P(H2S) = x。",
            "步驟 3：代入定溫 Kp = 0.16：(0.60 + x)·x = 0.16 ⇒ x² + 0.60x - 0.16 = 0 ⇒ (x + 0.80)(x - 0.20) = 0。",
            "步驟 4：取正根得 x = 0.20 atm，即新平衡 P(H2S) = 0.20 atm（驗算 0.80 × 0.20 = 0.16）。"
          ],
          conceptBasis: "固體分解為雙氣體時 Kp = P1·P2；預先加入其中一種產物氣體會抑制分解，須連同新增分壓 x 列二次方程式求解。",
          optionAnalysis: {
            A: "錯誤原因：將總壓 0.80 直接平方求 Kp（誤算 0.80² = 0.64），未先除以 2 得各自 0.40 atm。",
            B: "錯誤原因：計算 P(H2S) 時忽略分解同時亦會新增 x atm 的 NH3，誤算成 0.16 / 0.60 ≈ 0.27 atm。",
            C: "正確原因：Kp = 0.16，解二次方程式 (0.60 + x)x = 0.16 精確得 P(H2S) = 0.20 atm。",
            D: "錯誤原因：忽略預先充入的 NH3 會使平衡左移抑制 NH4HS 分解，誤認 P(H2S) 仍為 0.40 atm。"
          }
        }
      },
      {
        id: "g2-2-u3-x9",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科計算",
        stem: "在定溫定容密閉容器中充入 2.00 atm 的純硫醯氯氣體 SO2Cl2(g)，發生分解平衡 SO2Cl2(g) ⇌ SO2(g) + Cl2(g)。達平衡時測得容器內氣體總壓為 2.40 atm，試求 SO2Cl2 的分解百分率 α 與分壓平衡常數 Kp 分別為何？",
        options: [
          { label: "A", text: "α = 40%；Kp = 0.10" },
          { label: "B", text: "α = 20%；Kp = 0.25" },
          { label: "C", text: "α = 20%；Kp = 0.080" },
          { label: "D", text: "α = 20%；Kp = 0.10" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：設 SO2Cl2 分解消耗 x atm，平衡時各分壓為 P(SO2Cl2) = 2.00 - x、P(SO2) = x、P(Cl2) = x。",
            "步驟 2：平衡總壓 = (2.00 - x) + x + x = 2.00 + x = 2.40 ⇒ x = 0.40 atm。",
            "步驟 3：分解百分率 α = (0.40 / 2.00) × 100% = 20%。",
            "步驟 4：P(SO2Cl2) = 1.60 atm，Kp = (0.40 × 0.40) / 1.60 = 0.16 / 1.60 = 0.10。"
          ],
          conceptBasis: "對於 A(g) ⇌ B(g) + C(g)，定溫定容下總壓增加量 ΔP 恰等於反應消耗的分壓 x。",
          optionAnalysis: {
            A: "錯誤原因：把消耗分壓 0.40 atm 直接當成 40%，忘記除以初始分壓 2.00 atm（0.40 / 2.00 = 20%）。",
            B: "錯誤原因：算 Kp 時分子漏乘一個 0.40，誤算為 0.40 / 1.60 = 0.25。",
            C: "錯誤原因：算 Kp 時分母誤代初始分壓 2.00 atm 而非平衡分壓 1.60 atm（0.16 / 2.00 = 0.080）。",
            D: "正確原因：α = 20% 且 Kp = (0.40)² / 1.60 = 0.10。"
          }
        }
      },
      {
        id: "g2-2-u3-x10",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科深化",
        stem: "[超綱延伸] 在 300 K 時，某可逆氣相反應之平衡常數 Kp = 100，若於某瞬間測得該系統的反應商 Qp = 10（已知 ln 10 ≈ 2.303，R = 8.314 J/mol·K）。依據熱力學關係式 ΔG = RT ln(Qp / Kp)，試求此時該反應的自由能變化 ΔG 與自發進行方向為何？",
        options: [
          { label: "A", text: "ΔG = +5.74 kJ/mol，逆反應自發（向左移動）" },
          { label: "B", text: "ΔG = -5.74 kJ/mol，正反應自發（向右移動）" },
          { label: "C", text: "ΔG = -11.49 kJ/mol，正反應自發（向右移動）" },
          { label: "D", text: "ΔG = -2.49 kJ/mol，正反應自發（向右移動）" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：計算 Qp / Kp = 10 / 100 = 0.10 = 10⁻¹，故 ln(Qp / Kp) = -ln 10 = -2.303。",
            "步驟 2：代入 ΔG = RT ln(Qp / Kp) = 8.314 × 300 × (-2.303) = -5744 J/mol ≈ -5.74 kJ/mol。",
            "步驟 3：因 ΔG < 0（對應 Qp < Kp），系統正反應自發向右移動直至達平衡。"
          ],
          conceptBasis: "任意狀態反應自由能 ΔG = RT ln(Q/K)；Q < K 時 ΔG < 0（正反應自發），Q > K 時 ΔG > 0（逆反應自發）。",
          optionAnalysis: {
            A: "錯誤原因：誤將公式寫成 RT ln(K/Q) 或遺漏負號，導致 ΔG 符號與自發方向完全顛倒。",
            B: "正確原因：ln(10/100) = -2.303，乘以 8.314 × 300 得 -5.74 kJ/mol < 0，正反應自發向右。",
            C: "錯誤原因：誤算了標準自由能變 ΔG° = -RT ln(100) ≈ -11.49 kJ/mol，而非現況的 ΔG = RT ln(Q/K)。",
            D: "錯誤原因：誤以常用對數 log(0.10) = -1 直接代入而忘乘 2.303（8.314 × 300 × (-1) = -2.49 kJ/mol）。"
          }
        }
      }
    ]
  };

  var generators = [
    {
      templateId: "g2-1-u1-gen1",
      unitId: "g2-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "由標準莫耳生成熱計算燃燒反應熱 ΔH°",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var fuels = [
          { name: "甲烷 CH4(g)", c: 1, hWater: 2, o2: "2", hf: -75 },
          { name: "乙烷 C2H6(g)", c: 2, hWater: 3, o2: "7/2", hf: -84 },
          { name: "乙烯 C2H4(g)", c: 2, hWater: 2, o2: "3", hf: 52 },
          { name: "乙炔 C2H2(g)", c: 2, hWater: 1, o2: "5/2", hf: 227 },
          { name: "丁烷 C4H10(g)", c: 4, hWater: 5, o2: "13/2", hf: -126 },
          { name: "甲醇 CH3OH(l)", c: 1, hWater: 2, o2: "3/2", hf: -239 },
          { name: "乙醇 C2H5OH(l)", c: 2, hWater: 3, o2: "3", hf: -278 },
          { name: "丙烯 C3H6(g)", c: 3, hWater: 3, o2: "9/2", hf: 20 }
        ];
        var f = fuels[v % fuels.length];
        var useGasWater = s % 2 === 1;
        var hfWater = useGasWater ? -242 : -286;
        var waterLabel = useGasWater ? "H2O(g)" : "H2O(l)";
        var nMol = 1 + Math.floor(s / 2);

        var prodSum = f.c * -394 + f.hWater * hfWater;
        var dh1 = prodSum - f.hf;
        var ans = nMol * dh1;
        var d1 = -ans;
        var d2 = nMol * (prodSum + f.hf);
        var d3 = nMol * (-394 + hfWater - f.hf);

        var stem =
          "已知 25°C、1 atm 下各物質的標準莫耳生成熱 ΔHf°（kJ/mol）為：" +
          f.name +
          " = " +
          fmtSigned(f.hf, 0) +
          "、CO2(g) = -394、" +
          waterLabel +
          " = " +
          hfWater +
          "。試計算 " +
          nMol +
          " mol " +
          f.name +
          " 完全燃燒生成 CO2(g) 與 " +
          waterLabel +
          " 時的標準反應熱 ΔH°（kJ）為何？";

        return packQuestion({
          templateId: "g2-1-u1-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: fmtSigned(ans, 0) + " kJ",
            reason:
              "正確原因：1 mol 燃燒 ΔH° = [" +
              f.c +
              "(-394) + " +
              f.hWater +
              "(" +
              hfWater +
              ")] - (" +
              fmtSigned(f.hf, 0) +
              ") = " +
              fmtSigned(dh1, 0) +
              " kJ，乘以 " +
              nMol +
              " mol 得 " +
              fmtSigned(ans, 0) +
              " kJ。"
          },
          distractors: [
            {
              text: fmtSigned(d1, 0) + " kJ",
              reason: "錯誤原因：將生成熱公式方向誤寫為「反應物減生成物」，導致放熱燃燒變成正號。"
            },
            {
              text: fmtSigned(d2, 0) + " kJ",
              reason:
                "錯誤原因：減去燃料生成熱（" +
                fmtSigned(f.hf, 0) +
                "）時未正確變號，誤算成加上 " +
                fmtSigned(f.hf, 0) +
                "。"
            },
            {
              text: fmtSigned(d3, 0) + " kJ",
              reason:
                "錯誤原因：計算生成物總生成熱時漏乘 CO2 係數（" +
                f.c +
                "）與 " +
                waterLabel +
                " 係數（" +
                f.hWater +
                "）。"
            }
          ],
          steps: [
            "步驟 1：寫出 1 mol 燃料完全燃燒反應式：" +
              f.name +
              " + " +
              f.o2 +
              " O2(g) → " +
              f.c +
              "CO2(g) + " +
              f.hWater +
              waterLabel +
              "，其中標準元素 O2(g) 之 ΔHf° = 0。",
            "步驟 2：套用「生減反」公式：ΔH°(1 mol) = [" +
              f.c +
              "×(-394) + " +
              f.hWater +
              "×(" +
              hfWater +
              ")] - (" +
              fmtSigned(f.hf, 0) +
              ") = " +
              prodSum +
              " - (" +
              fmtSigned(f.hf, 0) +
              ") = " +
              fmtSigned(dh1, 0) +
              " kJ。",
            "步驟 3：乘以燃燒莫耳數 " + nMol + " mol 得總反應熱 ΔH° = " + fmtSigned(ans, 0) + " kJ。"
          ],
          conceptBasis: "ΔH°rxn = Σ ΔHf°(生成物) - Σ ΔHf°(反應物)，最安定元素 O2(g) 生成熱為 0。"
        });
      }
    },
    {
      templateId: "g2-1-u1-gen2",
      unitId: "g2-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "赫斯定律雙熱化學方程式組合求 ΔH",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var cases = [
          {
            eq1: "C(石墨, s) + O2(g) → CO2(g)",
            dh1: -394,
            eq2: "CO(g) + 1/2 O2(g) → CO2(g)",
            dh2: -283,
            target: "C(石墨, s) + 1/2 O2(g) → CO(g)",
            a: 1,
            b: 1,
            combText: "(1) - (2)"
          },
          {
            eq1: "S(s) + 3/2 O2(g) → SO3(g)",
            dh1: -396,
            eq2: "S(s) + O2(g) → SO2(g)",
            dh2: -297,
            target: "SO2(g) + 1/2 O2(g) → SO3(g)",
            a: 1,
            b: 1,
            combText: "(1) - (2)"
          },
          {
            eq1: "N2(g) + 2O2(g) → 2NO2(g)",
            dh1: 66,
            eq2: "N2(g) + O2(g) → 2NO(g)",
            dh2: 180,
            target: "2NO(g) + O2(g) → 2NO2(g)",
            a: 1,
            b: 1,
            combText: "(1) - (2)"
          },
          {
            eq1: "CO(g) + 1/2 O2(g) → CO2(g)",
            dh1: -283,
            eq2: "H2(g) + 1/2 O2(g) → H2O(g)",
            dh2: -242,
            target: "CO(g) + H2O(g) → CO2(g) + H2(g)",
            a: 1,
            b: 1,
            combText: "(1) - (2)"
          },
          {
            eq1: "2Al(s) + 3/2 O2(g) → Al2O3(s)",
            dh1: -1676,
            eq2: "2Fe(s) + 3/2 O2(g) → Fe2O3(s)",
            dh2: -824,
            target: "2Al(s) + Fe2O3(s) → Al2O3(s) + 2Fe(s)",
            a: 1,
            b: 1,
            combText: "(1) - (2)"
          },
          {
            eq1: "P4(s) + 10Cl2(g) → 4PCl5(s)",
            dh1: -1774,
            eq2: "P4(s) + 6Cl2(g) → 4PCl3(l)",
            dh2: -1278,
            target: "4PCl3(l) + 4Cl2(g) → 4PCl5(s)",
            a: 1,
            b: 1,
            combText: "(1) - (2)"
          },
          {
            eq1: "2Cu(s) + O2(g) → 2CuO(s)",
            dh1: -314,
            eq2: "4Cu(s) + O2(g) → 2Cu2O(s)",
            dh2: -338,
            target: "2Cu2O(s) + O2(g) → 4CuO(s)",
            a: 2,
            b: 1,
            combText: "2×(1) - (2)"
          },
          {
            eq1: "CH4(g) + 2O2(g) → CO2(g) + 2H2O(l)",
            dh1: -890,
            eq2: "CH3OH(l) + 3/2 O2(g) → CO2(g) + 2H2O(l)",
            dh2: -726,
            target: "CH4(g) + 1/2 O2(g) → CH3OH(l)",
            a: 1,
            b: 1,
            combText: "(1) - (2)"
          }
        ];

        var c = cases[v % cases.length];
        var scale = 1 + (s % 3);
        var x = c.a * c.dh1;
        var y = c.b * c.dh2;
        var ans1 = x - y;
        var ans = scale * ans1;
        var d1 = scale * (x + y);
        var d2 = -ans;
        var d3 = -d1;

        var scaleNote =
          scale === 1
            ? "試求目標反應式 " + c.target + " 的反應熱 ΔH（kJ）為何？"
            : "若依目標反應式 " +
              c.target +
              " 將方程式所有係數放大為 " +
              scale +
              " 倍進行反應，試求其總反應熱 ΔH（kJ）為何？";

        var stem =
          "已知同溫同壓下兩個熱化學方程式：\n" +
          "(1) " +
          c.eq1 +
          "，ΔH1 = " +
          fmtSigned(c.dh1, 0) +
          " kJ\n" +
          "(2) " +
          c.eq2 +
          "，ΔH2 = " +
          fmtSigned(c.dh2, 0) +
          " kJ\n" +
          scaleNote;

        return packQuestion({
          templateId: "g2-1-u1-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: {
            text: fmtSigned(ans, 0) + " kJ",
            reason:
              "正確原因：由赫斯定律 " +
              c.combText +
              " 得單倍 ΔH = " +
              fmtSigned(x, 0) +
              " - (" +
              fmtSigned(y, 0) +
              ") = " +
              fmtSigned(ans1, 0) +
              " kJ，再乘倍數 " +
              scale +
              " 得 " +
              fmtSigned(ans, 0) +
              " kJ。"
          },
          distractors: [
            {
              text: fmtSigned(d1, 0) + " kJ",
              reason: "錯誤原因：將式 (2) 直接相加而未逆寫變號，誤算成 " + fmtSigned(x, 0) + " + (" + fmtSigned(y, 0) + ") 後乘倍數。"
            },
            {
              text: fmtSigned(d2, 0) + " kJ",
              reason: "錯誤原因：將組合方向顛倒成 (2) 減去 (1)，導致總反應熱正負號完全相反。"
            },
            {
              text: fmtSigned(d3, 0) + " kJ",
              reason: "錯誤原因：兩式皆逆寫又直接相加，忽略目標反應物與生成物的左右位置。"
            }
          ],
          steps: [
            "步驟 1：對照目標反應式 " + c.target + "，發現可由 " + c.combText + " 消去共同中間物種得到。",
            "步驟 2：計算單倍反應熱：ΔH = " +
              (c.a > 1 ? c.a + "×(" + fmtSigned(c.dh1, 0) + ")" : fmtSigned(c.dh1, 0)) +
              " - (" +
              fmtSigned(c.dh2, 0) +
              ") = " +
              fmtSigned(ans1, 0) +
              " kJ。",
            "步驟 3：乘以係數倍數 " + scale + "，得總反應熱 ΔH = " + fmtSigned(ans, 0) + " kJ。"
          ],
          conceptBasis: "赫斯定律：ΔH 為狀態函數，方程式逆寫變號、倍乘同倍乘，加總即可得目標反應熱。"
        });
      }
    },
    {
      templateId: "g2-1-u1-gen3",
      unitId: "g2-1-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 彈卡計定容 ΔU 與定壓 ΔH 換算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var rxns = [
          { eq: "CH4(g) + 2O2(g) → CO2(g) + 2H2O(l)", dng: -2, dU: -885.0, gasP: 1, gasR: 3 },
          { eq: "2C2H6(g) + 7O2(g) → 4CO2(g) + 6H2O(l)", dng: -5, dU: -3108.0, gasP: 4, gasR: 9 },
          { eq: "2C6H6(l) + 15O2(g) → 12CO2(g) + 6H2O(l)", dng: -3, dU: -6528.0, gasP: 12, gasR: 15 },
          { eq: "C2H5OH(l) + 3O2(g) → 2CO2(g) + 3H2O(l)", dng: -1, dU: -1364.0, gasP: 2, gasR: 3 },
          { eq: "N2(g) + 3H2(g) → 2NH3(g)", dng: -2, dU: -87.0, gasP: 2, gasR: 4 },
          { eq: "2SO2(g) + O2(g) → 2SO3(g)", dng: -1, dU: -195.0, gasP: 2, gasR: 3 },
          { eq: "CaCO3(s) → CaO(s) + CO2(g)", dng: 1, dU: 176.0, gasP: 1, gasR: 0 },
          { eq: "2KClO3(s) → 2KCl(s) + 3O2(g)", dng: 3, dU: -96.0, gasP: 3, gasR: 0 }
        ];
        var r = rxns[v % rxns.length];
        var T = 298 + (s % 4) * 50;
        var rtKJ = (8.314 * T) / 1000;
        var dngRT = r.dng * rtKJ;
        var ans = r.dU + dngRT;
        var d1 = r.dU - dngRT;
        var d2 = r.dU;
        var wrongDng = r.dng < 0 ? r.dng - 2 : r.dng + 2;
        var d3 = r.dU + wrongDng * rtKJ;

        var stem =
          "[超綱延伸] 在 " +
          T +
          " K 下，測得反應 " +
          r.eq +
          " 的定容反應熱 qV = ΔU = " +
          fmtSigned(r.dU, 1) +
          " kJ。已知 ΔH = ΔU + ΔngRT（R = 8.314 J/mol·K），試計算此反應在 " +
          T +
          " K 下的定壓焓變 ΔH 約為多少 kJ？";

        return packQuestion({
          templateId: "g2-1-u1-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          salt: 2,
          stem: stem,
          correct: {
            text: fmtSigned(ans, 1) + " kJ",
            reason:
              "正確原因：僅計氣體得 Δng = " +
              r.gasP +
              " - " +
              r.gasR +
              " = " +
              fmtSigned(r.dng, 0) +
              "，ΔngRT = " +
              fmtSigned(dngRT, 2) +
              " kJ，故 ΔH = " +
              fmtSigned(r.dU, 1) +
              " + (" +
              fmtSigned(dngRT, 2) +
              ") ≈ " +
              fmtSigned(ans, 1) +
              " kJ。"
          },
          distractors: [
            {
              text: fmtSigned(d1, 1) + " kJ",
              reason: "錯誤原因：誤將公式寫成 ΔH = ΔU - ΔngRT 或將 Δng 算成「反應物減生成物」，導致修正項符號相反。"
            },
            {
              text: fmtSigned(d2, 1) + " kJ",
              reason: "錯誤原因：忽略氣體莫耳數變化產生的體積功 Δ(PV) = ΔngRT，誤以為 ΔH 等於 ΔU。"
            },
            {
              text: fmtSigned(d3, 1) + " kJ",
              reason: "錯誤原因：誤算氣體係數差為 Δng = " + fmtSigned(wrongDng, 0) + "（多計入非氣態物種或係數加錯），導致 ΔngRT 偏差。"
            }
          ],
          steps: [
            "步驟 1：僅統計氣態物種係數變化：Δng = " + r.gasP + " - " + r.gasR + " = " + fmtSigned(r.dng, 0) + " mol。",
            "步驟 2：計算體積功修正項：ΔngRT = (" +
              fmtSigned(r.dng, 0) +
              ") × 8.314 × " +
              T +
              " / 1000 ≈ " +
              fmtSigned(dngRT, 2) +
              " kJ。",
            "步驟 3：代入 ΔH = ΔU + ΔngRT = " + fmtSigned(r.dU, 1) + " + (" + fmtSigned(dngRT, 2) + ") ≈ " + fmtSigned(ans, 1) + " kJ。"
          ],
          conceptBasis: "定容反應熱為 ΔU、定壓為 ΔH，理想氣體近似下 ΔH = ΔU + ΔngRT（僅計氣體）。"
        });
      }
    },
    {
      templateId: "g2-1-u2-gen1",
      unitId: "g2-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "理想氣體密度與分子量換算（PM = dRT）",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var gases = [
          { name: "甲烷 CH4", M: 16 },
          { name: "氨氣 NH3", M: 17 },
          { name: "氖氣 Ne", M: 20 },
          { name: "氮氣 N2", M: 28 },
          { name: "氧氣 O2", M: 32 },
          { name: "氬氣 Ar", M: 40 },
          { name: "二氧化碳 CO2", M: 44 },
          { name: "二氧化硫 SO2", M: 64 }
        ];
        var g = gases[v % gases.length];
        var tempsC = [27, 77, 127, 177];
        var tc = tempsC[s % tempsC.length];
        var T = tc + 273;
        var pressures = [0.5, 0.8, 1.2, 1.5, 1.8, 2.0, 2.5, 3.0];
        var P = pressures[(v + s) % pressures.length];

        var ans = (P * g.M) / (0.082 * T);
        var d1 = (P * g.M) / (0.082 * tc);
        var d2 = g.M / (0.082 * T);
        var d3 = g.M / (P * 0.082 * T);

        var stem =
          "將" +
          g.name +
          "（分子量 M = " +
          g.M +
          "）視為理想氣體，在 " +
          tc +
          "°C、" +
          fmt(P, 2) +
          " atm 條件下（已知 R = 0.082 atm·L/mol·K），其氣體密度 d 最接近下列何者？";

        return packQuestion({
          templateId: "g2-1-u2-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem: stem,
          correct: {
            text: fmt(ans, 2) + " g/L",
            reason:
              "正確原因：T = " +
              T +
              " K，代入 d = PM / (RT) = (" +
              fmt(P, 2) +
              " × " +
              g.M +
              ") / (0.082 × " +
              T +
              ") ≈ " +
              fmt(ans, 2) +
              " g/L。"
          },
          distractors: [
            {
              text: fmt(d1, 2) + " g/L",
              reason: "錯誤原因：忘記將攝氏溫度 " + tc + "°C 加 273 換算為凱氏溫標 " + T + " K，直接代入 " + tc + " 計算。"
            },
            {
              text: fmt(d2, 2) + " g/L",
              reason: "錯誤原因：套用公式時漏乘氣體壓力 P = " + fmt(P, 2) + " atm，誤當作 1.00 atm 計算。"
            },
            {
              text: fmt(d3, 2) + " g/L",
              reason: "錯誤原因：移項錯誤把壓力 P 放到分母（d = M / PRT），造成密度與壓力呈反比。"
            }
          ],
          steps: [
            "步驟 1：將溫度換算為凱氏溫標：T = " + tc + " + 273 = " + T + " K。",
            "步驟 2：由理想氣體密度變形公式 PM = dRT 移項得 d = (P × M) / (R × T)。",
            "步驟 3：代入數值：d = (" + fmt(P, 2) + " × " + g.M + ") / (0.082 × " + T + ") = " + fmt(P * g.M, 2) + " / " + fmt(0.082 * T, 2) + " ≈ " + fmt(ans, 2) + " g/L。"
          ],
          conceptBasis: "理想氣體密度式 PM = dRT ⇒ d = PM / (RT)，溫度必採凱氏溫標 K。"
        });
      }
    },
    {
      templateId: "g2-1-u2-gen2",
      unitId: "g2-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "連通球定溫混合總壓與道耳頓分壓",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var vols = [
          [1.0, 3.0],
          [1.0, 4.0],
          [2.0, 3.0],
          [2.0, 5.0],
          [3.0, 1.0],
          [3.0, 2.0],
          [4.0, 1.0],
          [4.0, 2.0]
        ];
        var pairs = [
          ["N2", "Ar"],
          ["He", "Ne"],
          ["O2", "N2"],
          ["CH4", "Ar"],
          ["CO2", "N2"],
          ["H2", "He"],
          ["Ne", "Kr"],
          ["N2", "He"]
        ];
        var V1 = vols[v % vols.length][0];
        var V2 = vols[v % vols.length][1];
        var gPair = pairs[v % pairs.length];
        var P1 = 1.2 + ((v * 2 + s) % 5) * 0.4;
        var P2 = P1 + 1.2 + ((v + s) % 3) * 0.6;

        var Vtot = V1 + V2;
        var ans = (P1 * V1 + P2 * V2) / Vtot;
        var d1 = (P1 + P2) / 2;
        var d2 = P1 + P2;
        var d3 = (P1 * V2 + P2 * V1) / Vtot;

        var stem =
          "定溫下，體積 " +
          fmt(V1, 1) +
          " L 的甲球裝有 " +
          fmt(P1, 2) +
          " atm 的 " +
          gPair[0] +
          "(g)，體積 " +
          fmt(V2, 1) +
          " L 的乙球裝有 " +
          fmt(P2, 2) +
          " atm 的 " +
          gPair[1] +
          "(g)（兩氣體不反應），中間以體積可忽略之細管活栓相連。打開活栓達平衡後，容器內的混合總壓為多少 atm？";

        return packQuestion({
          templateId: "g2-1-u2-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: fmt(ans, 2) + " atm",
            reason:
              "正確原因：P總 = (P1V1 + P2V2) / (V1 + V2) = (" +
              fmt(P1 * V1, 2) +
              " + " +
              fmt(P2 * V2, 2) +
              ") / " +
              fmt(Vtot, 1) +
              " = " +
              fmt(ans, 2) +
              " atm。"
          },
          distractors: [
            {
              text: fmt(d1, 2) + " atm",
              reason: "錯誤原因：直接取兩球壓力的算術平均 (P1 + P2)/2，未依兩球不同體積（" + fmt(V1, 1) + " L 與 " + fmt(V2, 1) + " L）加權。"
            },
            {
              text: fmt(d2, 2) + " atm",
              reason: "錯誤原因：將混合前兩球壓力直接相加（P1 + P2），忽略打開活栓後各氣體膨脹至總體積 " + fmt(Vtot, 1) + " L 的稀釋效應。"
            },
            {
              text: fmt(d3, 2) + " atm",
              reason: "錯誤原因：計算加權平均時誤將兩球體積對調（算成 (P1V2 + P2V1) / V總）。"
            }
          ],
          steps: [
            "步驟 1：打開活栓後總體積 V總 = " + fmt(V1, 1) + " + " + fmt(V2, 1) + " = " + fmt(Vtot, 1) + " L。",
            "步驟 2：各氣體分壓分別為 P(" +
              gPair[0] +
              ") = " +
              fmt(P1, 2) +
              "×" +
              fmt(V1, 1) +
              "/" +
              fmt(Vtot, 1) +
              " = " +
              fmt((P1 * V1) / Vtot, 2) +
              " atm；P(" +
              gPair[1] +
              ") = " +
              fmt(P2, 2) +
              "×" +
              fmt(V2, 1) +
              "/" +
              fmt(Vtot, 1) +
              " = " +
              fmt((P2 * V2) / Vtot, 2) +
              " atm。",
            "步驟 3：由道耳頓分壓定律相加得 P總 = " + fmt(ans, 2) + " atm。"
          ],
          conceptBasis: "定溫連通球混合（不反應）：P總 = (P1V1 + P2V2) / (V1 + V2)。"
        });
      }
    },
    {
      templateId: "g2-1-u2-gen3",
      unitId: "g2-1-u2",
      difficulty: "advanced",
      isExtended: false,
      title: "異溫異氣體方均根速率比與格銳目擴散",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var pairs = [
          { a: "H2", m1: 2, b: "CH4", m2: 16 },
          { a: "H2", m1: 2, b: "N2", m2: 28 },
          { a: "H2", m1: 2, b: "O2", m2: 32 },
          { a: "H2", m1: 2, b: "CO2", m2: 44 },
          { a: "He", m1: 4, b: "CH4", m2: 16 },
          { a: "He", m1: 4, b: "O2", m2: 32 },
          { a: "He", m1: 4, b: "SO2", m2: 64 },
          { a: "CH4", m1: 16, b: "SO2", m2: 64 }
        ];
        var p = pairs[v % pairs.length];
        var T1 = 300 + (s % 4) * 50;
        var T2 = T1 + (v % 2 === 0 ? 150 : -100);

        var ratioSq = (T1 * p.m2) / (T2 * p.m1);
        var ans = Math.sqrt(ratioSq);
        var d1 = ratioSq;
        var d2 = Math.sqrt((T1 * p.m1) / (T2 * p.m2));
        var d3 = Math.sqrt(p.m2 / p.m1);

        var stem =
          "已知理想氣體分子的方均根速率公式為 urms = √(3RT / M)。試求在 " +
          T1 +
          " K 下的 " +
          p.a +
          "（分子量 " +
          p.m1 +
          "）與在 " +
          T2 +
          " K 下的 " +
          p.b +
          "（分子量 " +
          p.m2 +
          "）兩者方均根速率比值 urms(" +
          p.a +
          ") / urms(" +
          p.b +
          ") 最接近下列何者？";

        return packQuestion({
          templateId: "g2-1-u2-gen3",
          difficulty: "advanced",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: {
            text: fmt(ans, 2),
            reason:
              "正確原因：urms(" +
              p.a +
              ") / urms(" +
              p.b +
              ") = √[(" +
              T1 +
              "/" +
              T2 +
              ") × (" +
              p.m2 +
              "/" +
              p.m1 +
              ")] = √(" +
              fmt(ratioSq, 2) +
              ") ≈ " +
              fmt(ans, 2) +
              "。"
          },
          distractors: [
            {
              text: fmt(d1, 2),
              reason: "錯誤原因：計算 (T1·M2)/(T2·M1) 後忘記開平方根，誤以為速率與 T/M 成線性正比。"
            },
            {
              text: fmt(d2, 2),
              reason: "錯誤原因：將分子量比倒反為 √(M1/M2)，誤認分子量越大分子運動越快。"
            },
            {
              text: fmt(d3, 2),
              reason: "錯誤原因：忽略兩氣體溫度不同（" + T1 + " K 與 " + T2 + " K），直接套用同溫格銳目定律 √(M2/M1)。"
            }
          ],
          steps: [
            "步驟 1：由 urms = √(3RT / M) 得速率比：urms(" + p.a + ") / urms(" + p.b + ") = √[(T1 / T2) × (M2 / M1)]。",
            "步驟 2：代入溫度與分子量：(T1 / T2) × (M2 / M1) = (" + T1 + " / " + T2 + ") × (" + p.m2 + " / " + p.m1 + ") ≈ " + fmt(ratioSq, 3) + "。",
            "步驟 3：開平方根得速率比 ≈ " + fmt(ans, 2) + "。"
          ],
          conceptBasis: "異溫下氣體方均根速率比滿足 urms1 / urms2 = √[(T1·M2) / (T2·M1)]。"
        });
      }
    },
    {
      templateId: "g2-1-u3-gen1",
      unitId: "g2-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "拉午耳定律計算水溶液蒸氣壓（含非電解質與電解質）",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var solutes = [
          { name: "葡萄糖（非電解質）", i: 1, nSol: 1.0, nW: 19.0 },
          { name: "尿素（非電解質）", i: 1, nSol: 2.0, nW: 18.0 },
          { name: "蔗糖（非電解質）", i: 1, nSol: 3.0, nW: 17.0 },
          { name: "NaCl（完全解離，i = 2）", i: 2, nSol: 1.0, nW: 18.0 },
          { name: "KCl（完全解離，i = 2）", i: 2, nSol: 1.5, nW: 17.0 },
          { name: "CaCl2（完全解離，i = 3）", i: 3, nSol: 1.0, nW: 27.0 },
          { name: "Na2SO4（完全解離，i = 3）", i: 3, nSol: 2.0, nW: 44.0 },
          { name: "KBr（完全解離，i = 2）", i: 2, nSol: 2.0, nW: 16.0 }
        ];
        var temps = [
          { tc: 25, p0: 24.0 },
          { tc: 30, p0: 32.0 },
          { tc: 40, p0: 55.0 },
          { tc: 50, p0: 92.5 }
        ];
        var sol = solutes[v % solutes.length];
        var tp = temps[s % temps.length];

        var nEff = sol.i * sol.nSol;
        var xW = sol.nW / (sol.nW + nEff);
        var ans = xW * tp.p0;
        var d1 = tp.p0 - ans;
        var d2 =
          sol.i > 1
            ? (sol.nW / (sol.nW + sol.nSol)) * tp.p0
            : tp.p0 * (1 - sol.nSol / sol.nW);
        var d3 = tp.p0 + d1;

        var d2Reason =
          sol.i > 1
            ? "錯誤原因：忘記將強電解質莫耳數乘以凡特荷夫因子 i = " + sol.i + "，誤以非電解質計算。"
            : "錯誤原因：誤以「溶質莫耳數 ÷ 溶劑莫耳數」（" + fmt(sol.nSol, 1) + "/" + fmt(sol.nW, 1) + "）當作溶質莫耳分率，漏加分母中的溶質莫耳數。";

        var stem =
          "已知 " +
          tp.tc +
          "°C 時純水的飽和蒸氣壓為 " +
          fmt(tp.p0, 1) +
          " mmHg。今將 " +
          fmt(sol.nSol, 1) +
          " mol 的 " +
          sol.name +
          " 溶於 " +
          fmt(sol.nW, 1) +
          " mol 純水中形成理想水溶液，試求此溶液在 " +
          tp.tc +
          "°C 下的平衡蒸氣壓（mmHg）約為何？";

        return packQuestion({
          templateId: "g2-1-u3-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 2,
          stem: stem,
          correct: {
            text: fmt(ans, 2) + " mmHg",
            reason:
              "正確原因：有效溶質粒子為 " +
              fmt(nEff, 1) +
              " mol，水的莫耳分率 X水 = " +
              fmt(sol.nW, 1) +
              " / " +
              fmt(sol.nW + nEff, 1) +
              " = " +
              fmt(xW, 3) +
              "，故 P = " +
              fmt(ans, 2) +
              " mmHg。"
          },
          distractors: [
            {
              text: fmt(d1, 2) + " mmHg",
              reason: "錯誤原因：" + fmt(d1, 2) + " mmHg 為蒸氣壓「下降量」ΔP，題目所求為溶液本身的平衡蒸氣壓 P。"
            },
            {
              text: fmt(d2, 2) + " mmHg",
              reason: d2Reason
            },
            {
              text: fmt(d3, 2) + " mmHg",
              reason: "錯誤原因：將蒸氣壓下降量誤加至純水蒸氣壓上；加入非揮發性溶質必使蒸氣壓低於 " + fmt(tp.p0, 1) + " mmHg。"
            }
          ],
          steps: [
            "步驟 1：計算有效溶質粒子莫耳數：n有效 = i × n溶質 = " + sol.i + " × " + fmt(sol.nSol, 1) + " = " + fmt(nEff, 1) + " mol。",
            "步驟 2：計算溶劑水的有效莫耳分率：X水 = " + fmt(sol.nW, 1) + " / (" + fmt(sol.nW, 1) + " + " + fmt(nEff, 1) + ") = " + fmt(xW, 4) + "。",
            "步驟 3：由拉午耳定律 P = X水 × P° = " + fmt(xW, 4) + " × " + fmt(tp.p0, 1) + " ≈ " + fmt(ans, 2) + " mmHg。"
          ],
          conceptBasis: "非揮發性溶質水溶液蒸氣壓：P = [n溶劑 / (n溶劑 + i·n溶質)] × P°溶劑。"
        });
      }
    },
    {
      templateId: "g2-1-u3-gen2",
      unitId: "g2-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "凝固點下降法反推未知溶質分子量",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var solvents = [
          { name: "純水", kf: 1.86 },
          { name: "苯", kf: 5.12 },
          { name: "冰醋酸", kf: 3.9 },
          { name: "環己烷", kf: 20.0 }
        ];
        var baseMs = [60, 90, 120, 150, 180, 240, 300, 342];
        var wKgs = [0.1, 0.2, 0.25, 0.4];
        var molalities = [0.2, 0.25, 0.4, 0.5];

        var solv = solvents[(v + s) % solvents.length];
        var M = baseMs[v % baseMs.length] + (s % 3) * 18;
        var Wkg = wKgs[(v + s) % wKgs.length];
        var Wg = Math.round(Wkg * 1000);
        var m = molalities[(v + s * 2) % molalities.length];
        var n = m * Wkg;
        var w = n * M;
        var dTf = solv.kf * m;

        var d1 = M * Wkg;
        var d2 = M * 2;
        var d3 = M * 0.5;

        var stem =
          "將 " +
          fmt(w, 2) +
          " g 某非揮發性非電解質溶質完全溶於 " +
          Wg +
          " g " +
          solv.name +
          "（Kf = " +
          fmt(solv.kf, 2) +
          "°C/m）中，測得此溶液的凝固點比純溶劑下降了 " +
          fmt(dTf, 3) +
          "°C。試求此未知溶質的分子量（g/mol）為何？";

        return packQuestion({
          templateId: "g2-1-u3-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem: stem,
          correct: {
            text: fmt(M, 1) + " g/mol",
            reason:
              "正確原因：由 m = ΔTf / Kf = " +
              fmt(m, 2) +
              " m，乘溶劑 " +
              fmt(Wkg, 2) +
              " kg 得 n = " +
              fmt(n, 4) +
              " mol，故 M = " +
              fmt(w, 2) +
              " / " +
              fmt(n, 4) +
              " = " +
              fmt(M, 1) +
              " g/mol。"
          },
          distractors: [
            {
              text: fmt(d1, 1) + " g/mol",
              reason: "錯誤原因：忘記乘除溶劑公斤數 " + fmt(Wkg, 2) + " kg，直接以溶質質量除以重量莫耳濃度 m（w / m）。"
            },
            {
              text: fmt(d2, 1) + " g/mol",
              reason: "錯誤原因：誤將非電解質當作完全解離的雙離子強電解質（i = 2），算出分子量為正解的 2 倍。"
            },
            {
              text: fmt(d3, 1) + " g/mol",
              reason: "錯誤原因：計算重量莫耳濃度 m 或莫耳數 n 時放大了 2 倍，導致求得分子量僅為正解一半。"
            }
          ],
          steps: [
            "步驟 1：由 ΔTf = Kf · m（非電解質 i = 1）求重量莫耳濃度：m = " + fmt(dTf, 3) + " / " + fmt(solv.kf, 2) + " = " + fmt(m, 2) + " m。",
            "步驟 2：將純溶劑質量 " + Wg + " g 換算為 " + fmt(Wkg, 2) + " kg，得溶質莫耳數 n = m × W(kg) = " + fmt(m, 2) + " × " + fmt(Wkg, 2) + " = " + fmt(n, 4) + " mol。",
            "步驟 3：求溶質分子量 M = w / n = " + fmt(w, 2) + " / " + fmt(n, 4) + " = " + fmt(M, 1) + " g/mol。"
          ],
          conceptBasis: "凝固點下降求分子量：M = (Kf · w) / (ΔTf · W溶劑(kg))。"
        });
      }
    },
    {
      templateId: "g2-1-u3-gen3",
      unitId: "g2-1-u3",
      difficulty: "advanced",
      isExtended: false,
      title: "滲透壓計算與凡特荷夫因子 i",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var solutes = [
          { name: "葡萄糖 C6H12O6（非電解質）", i: 1 },
          { name: "氯化鈉 NaCl（強電解質）", i: 2 },
          { name: "氯化鎂 MgCl2（強電解質）", i: 3 },
          { name: "硫酸鈉 Na2SO4（強電解質）", i: 3 },
          { name: "磷酸鉀 K3PO4（強電解質）", i: 4 },
          { name: "硝酸鈣 Ca(NO3)2（強電解質）", i: 3 },
          { name: "蔗糖 C12H22O11（非電解質）", i: 1 },
          { name: "氯化鉀 KCl（強電解質）", i: 2 }
        ];
        var tempsC = [27, 37, 17, 47];
        var concs = [0.05, 0.08, 0.1, 0.12, 0.15, 0.2, 0.04, 0.06];

        var sol = solutes[v % solutes.length];
        var tc = tempsC[s % tempsC.length];
        var T = tc + 273;
        var CM = concs[(v + s) % concs.length];

        var ans = sol.i * CM * 0.082 * T;
        var iWrong1 = sol.i > 1 ? 1 : 2;
        var d1 = iWrong1 * CM * 0.082 * T;
        var d2 = sol.i * CM * 0.082 * tc;
        var iWrong3 = sol.i > 2 ? sol.i - 1 : sol.i + 2;
        var d3 = iWrong3 * CM * 0.082 * T;

        var stem =
          "假設強電解質於稀水溶液中皆完全解離。在 " +
          tc +
          "°C 下，配製濃度為 " +
          fmt(CM, 2) +
          " M 的 " +
          sol.name +
          " 水溶液（已知 R = 0.082 atm·L/mol·K），試求其理論滲透壓 π 約為多少 atm？";

        return packQuestion({
          templateId: "g2-1-u3-gen3",
          difficulty: "advanced",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: fmt(ans, 2) + " atm",
            reason:
              "正確原因：i = " +
              sol.i +
              "、T = " +
              T +
              " K，代入 π = i·CM·RT = " +
              sol.i +
              " × " +
              fmt(CM, 2) +
              " × 0.082 × " +
              T +
              " ≈ " +
              fmt(ans, 2) +
              " atm。"
          },
          distractors: [
            {
              text: fmt(d1, 2) + " atm",
              reason:
                sol.i > 1
                  ? "錯誤原因：忘記乘以強電解質的凡特荷夫因子 i = " + sol.i + "，誤當成非電解質（i = 1）計算。"
                  : "錯誤原因：誤將非電解質當成會解離為 2 個粒子的電解質（i = 2）計算。"
            },
            {
              text: fmt(d2, 2) + " atm",
              reason: "錯誤原因：忘記將攝氏溫度 " + tc + "°C 加上 273 轉換為凱氏溫標 " + T + " K。"
            },
            {
              text: fmt(d3, 2) + " atm",
              reason: "錯誤原因：誤判該溶質解離總離子數為 i = " + iWrong3 + "，導致滲透壓計算錯誤。"
            }
          ],
          steps: [
            "步驟 1：判定凡特荷夫因子：此溶質完全解離（或不解離）之理論粒子數 i = " + sol.i + "。",
            "步驟 2：將溫度換算為凱氏溫標：T = " + tc + " + 273 = " + T + " K。",
            "步驟 3：代入滲透壓公式 π = i·CM·RT = " + sol.i + " × " + fmt(CM, 2) + " × 0.082 × " + T + " ≈ " + fmt(ans, 2) + " atm。"
          ],
          conceptBasis: "滲透壓 π = i·CM·RT，須計入電解質解離離子總數 i 並以凱氏溫標 K 計算。"
        });
      }
    },
    {
      templateId: "g2-2-u1-gen1",
      unitId: "g2-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "量子數合法性與副殼層軌域／電子數規則",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var letters = ["s", "p", "d", "f"];
        var mode = s % 3;
        var cycle = Math.floor(s / 3);

        if (mode === 0) {
          var list0 = [
            [2, 1],
            [3, 0],
            [3, 1],
            [3, 2],
            [4, 1],
            [4, 2],
            [4, 3],
            [5, 2]
          ];
          var pair0 = list0[v % list0.length];
          var n0 = pair0[0] + (cycle % 2);
          var l0 = pair0[1];
          var subName = n0 + letters[l0];
          var orb = 2 * l0 + 1;
          var maxE = 2 * orb;
          var lAlt = l0 === 0 ? 1 : l0 - 1;
          var altName = n0 + letters[lAlt];
          var altOrb = 2 * lAlt + 1;

          return packQuestion({
            templateId: "g2-2-u1-gen1",
            difficulty: "basic",
            isExtended: false,
            variantIndex: v,
            seedOffset: s,
            salt: 1,
            stem:
              "在多電子原子中，主量子數 n = " +
              n0 +
              "、角動量量子數 l = " +
              l0 +
              " 所對應的副殼層名稱、軌域總數與最多可容納電子數依序為何？",
            correct: {
              text: subName + "；" + orb + " 個軌域；最多 " + maxE + " 個電子",
              reason:
                "正確原因：l = " +
                l0 +
                " 對應 " +
                letters[l0] +
                " 副殼層（" +
                subName +
                "），軌域數 = 2l + 1 = " +
                orb +
                "，每軌域至多 2 電子故共 " +
                maxE +
                " 個電子。"
            },
            distractors: [
              {
                text: subName + "；" + orb + " 個軌域；最多 " + orb + " 個電子",
                reason: "錯誤原因：副殼層名稱與軌域數正確，但忘記每個軌域可容納自旋相反的 2 個電子。"
              },
              {
                text: subName + "；" + (orb + 2) + " 個軌域；最多 " + 2 * (orb + 2) + " 個電子",
                reason: "錯誤原因：誤將磁量子數 ml 個數多算 2 個，實際應為 2l + 1 = " + orb + " 個軌域。"
              },
              {
                text: altName + "；" + altOrb + " 個軌域；最多 " + 2 * altOrb + " 個電子",
                reason: "錯誤原因：將角動量量子數 l 與副殼層字母（0=s、1=p、2=d、3=f）對應錯位。"
              }
            ],
            steps: [
              "步驟 1：依 l = 0(s)、1(p)、2(d)、3(f)，n = " + n0 + " 且 l = " + l0 + " 對應 " + subName + " 副殼層。",
              "步驟 2：磁量子數 ml 由 -l 至 +l 共 2l + 1 = " + orb + " 種空間方位（即 " + orb + " 個簡併軌域）。",
              "步驟 3：每軌域最多填 2 個自旋相反電子，故最多容納 2 × " + orb + " = " + maxE + " 個電子。"
            ],
            conceptBasis: "副殼層軌域數為 2l + 1，最大電子數為 2(2l + 1)。"
          });
        }

        if (mode === 1) {
          var list1 = [
            [3, 1],
            [3, 2],
            [4, 0],
            [4, 1],
            [4, 2],
            [4, 3],
            [5, 1],
            [5, 3]
          ];
          var pair1 = list1[v % list1.length];
          var n1 = pair1[0] + (cycle % 2);
          var l1 = pair1[1];
          var ms1 = cycle % 2 === 0 ? "+1/2" : "-1/2";
          var sub1 = n1 + letters[l1];
          var orb1 = 2 * l1 + 1;
          var d3Val = orb1 === 1 ? 4 : orb1 + 1;

          return packQuestion({
            templateId: "g2-2-u1-gen1",
            difficulty: "basic",
            isExtended: false,
            variantIndex: v,
            seedOffset: s,
            salt: 2,
            stem:
              "在一個多電子原子中，同時滿足量子數 n = " +
              n1 +
              "、l = " +
              l1 +
              " 且自旋量子數 ms = " +
              ms1 +
              " 的電子，最多可以有幾個？",
            correct: {
              text: orb1 + " 個",
              reason:
                "正確原因：" +
                sub1 +
                " 副殼層有 2l + 1 = " +
                orb1 +
                " 個軌域，每個軌域最多僅有 1 個 ms = " +
                ms1 +
                " 的電子，故最多 " +
                orb1 +
                " 個。"
            },
            distractors: [
              {
                text: 2 * orb1 + " 個",
                reason: "錯誤原因：這是 " + sub1 + " 副殼層的「總電子數」，忘記題目已限定自旋量子數 ms = " + ms1 + "（須減半）。"
              },
              {
                text: n1 * n1 + " 個",
                reason: "錯誤原因：n² = " + n1 * n1 + " 是整個 n = " + n1 + " 主殼層的所有軌域總數，未限定在 l = " + l1 + " 副殼層。"
              },
              {
                text: d3Val + " 個",
                reason: "錯誤原因：未正確套用 ml = -l ~ +l 共 2l + 1 = " + orb1 + " 個軌域的計數公式。"
              }
            ],
            steps: [
              "步驟 1：n = " + n1 + "、l = " + l1 + " 對應 " + sub1 + " 副殼層，軌域數 = 2l + 1 = " + orb1 + " 個。",
              "步驟 2：依包立不相容原理，同一軌域最多只能有 1 個 ms = +1/2 電子與 1 個 ms = -1/2 電子。",
              "步驟 3：因此滿足條件的電子最多為 " + orb1 + " 個。"
            ],
            conceptBasis: "包立不相容原理：指定 (n, l, ms) 時，最多可容納的電子數等於該副殼層軌域數 (2l + 1)。"
          });
        }

        var list2 = [
          [2, 1, -1, "+1/2"],
          [3, 2, 2, "-1/2"],
          [4, 3, -3, "+1/2"],
          [3, 1, 0, "-1/2"],
          [4, 2, -1, "+1/2"],
          [5, 0, 0, "-1/2"],
          [5, 3, 2, "+1/2"],
          [4, 1, 1, "-1/2"]
        ];
        var q2 = list2[v % list2.length];
        var n2 = q2[0] + (cycle % 2);
        var l2 = q2[1];
        var ml2 = q2[2];
        var ms2 = cycle % 2 === 0 ? q2[3] : q2[3] === "+1/2" ? "-1/2" : "+1/2";
        var sub2 = n2 + letters[l2];

        return packQuestion({
          templateId: "g2-2-u1-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem:
            cycle % 2 === 0
              ? "在多電子原子中，欲描述位於 " +
                sub2 +
                " 副殼層（n = " +
                n2 +
                "）的電子狀態，下列四組量子數 (n, l, ml, ms) 中，何者在量子力學上「合法允許」？"
              : "在原子軌域模型中，若某電子處於 " +
                sub2 +
                " 副殼層（n = " +
                n2 +
                "），下列哪一組四個量子數 (n, l, ml, ms) 完全符合量子力學限制？",
          correct: {
            text: "(" + n2 + ", " + l2 + ", " + ml2 + ", " + ms2 + ")",
            reason:
              "正確原因：符合 0 ≤ l ≤ n - 1（" +
              l2 +
              " ≤ " +
              (n2 - 1) +
              "）、|ml| ≤ l（|" +
              ml2 +
              "| ≤ " +
              l2 +
              "）及 ms = ±1/2，對應 " +
              sub2 +
              " 軌域電子。"
          },
          distractors: [
            {
              text: "(" + n2 + ", " + n2 + ", 0, " + ms2 + ")",
              reason: "錯誤原因：角動量量子數 l 最大僅能為 n - 1 = " + (n2 - 1) + "，不可等於 n（" + n2 + "）。"
            },
            {
              text: "(" + n2 + ", " + l2 + ", " + (l2 + 1) + ", " + ms2 + ")",
              reason: "錯誤原因：當 l = " + l2 + " 時，磁量子數 ml 僅限 -" + l2 + " 至 +" + l2 + "，不可為 +" + (l2 + 1) + "。"
            },
            {
              text: "(" + n2 + ", " + l2 + ", " + ml2 + ", 0)",
              reason: "錯誤原因：自旋量子數 ms 僅能取 +1/2 或 -1/2，絕不能為 0。"
            }
          ],
          steps: [
            "步驟 1：檢驗量子數規則：n ≥ 1；0 ≤ l ≤ n - 1；-l ≤ ml ≤ +l；ms = ±1/2，且 " + sub2 + " 對應 l = " + l2 + "。",
            "步驟 2：(" + n2 + ", " + l2 + ", " + ml2 + ", " + ms2 + ") 全部符合限制，為唯一合法組。"
          ],
          conceptBasis: "四個量子數限制：l < n、|ml| ≤ l、ms = ±1/2。"
        });
      }
    },
    {
      templateId: "g2-2-u1-gen2",
      unitId: "g2-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "有機與共價分子 σ 鍵、π 鍵數目與混成軌域計數",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var mols = [
          { name: "乙烯", formula: "CH2=CH2", atoms: 6, rings: 0, sigma: 5, pi: 1, hyb: "兩個碳皆為 sp²" },
          { name: "乙炔", formula: "HC≡CH", atoms: 4, rings: 0, sigma: 3, pi: 2, hyb: "兩個碳皆為 sp" },
          { name: "丙烯", formula: "CH2=CH-CH3", atoms: 9, rings: 0, sigma: 8, pi: 1, hyb: "含 2 個 sp² 碳與 1 個 sp³ 碳" },
          { name: "丙炔", formula: "HC≡C-CH3", atoms: 7, rings: 0, sigma: 6, pi: 2, hyb: "含 2 個 sp 碳與 1 個 sp³ 碳" },
          { name: "1,3-丁二烯", formula: "CH2=CH-CH=CH2", atoms: 10, rings: 0, sigma: 9, pi: 2, hyb: "四個碳皆為 sp²" },
          { name: "乙酸", formula: "CH3COOH", atoms: 8, rings: 0, sigma: 7, pi: 1, hyb: "甲基碳為 sp³、羧基碳為 sp²" },
          { name: "丙酮", formula: "CH3COCH3", atoms: 10, rings: 0, sigma: 9, pi: 1, hyb: "兩側碳為 sp³、羰基碳為 sp²" },
          { name: "甲醛", formula: "HCHO", atoms: 4, rings: 0, sigma: 3, pi: 1, hyb: "中心碳為 sp²" },
          { name: "乙醛", formula: "CH3CHO", atoms: 7, rings: 0, sigma: 6, pi: 1, hyb: "甲基碳為 sp³、醛基碳為 sp²" },
          { name: "氰化氫", formula: "H-C≡N", atoms: 3, rings: 0, sigma: 2, pi: 2, hyb: "碳原子為 sp" },
          { name: "乙腈", formula: "CH3-C≡N", atoms: 6, rings: 0, sigma: 5, pi: 2, hyb: "甲基碳為 sp³、氰基碳為 sp" },
          { name: "苯", formula: "C6H6（單環共振三雙鍵）", atoms: 12, rings: 1, sigma: 12, pi: 3, hyb: "六個碳皆為 sp²" },
          { name: "甲苯", formula: "C6H5-CH3（苯環接甲基）", atoms: 15, rings: 1, sigma: 15, pi: 3, hyb: "苯環 6 碳為 sp²、甲基碳為 sp³" },
          { name: "苯乙烯", formula: "C6H5-CH=CH2", atoms: 16, rings: 1, sigma: 16, pi: 4, hyb: "全部 8 個碳皆為 sp²" },
          { name: "丁二炔", formula: "HC≡C-C≡CH", atoms: 6, rings: 0, sigma: 5, pi: 4, hyb: "四個碳皆為 sp" },
          { name: "丙烯酸", formula: "CH2=CH-COOH", atoms: 9, rings: 0, sigma: 8, pi: 2, hyb: "三個碳皆為 sp²" },
          { name: "尿素", formula: "H2N-CO-NH2", atoms: 8, rings: 0, sigma: 7, pi: 1, hyb: "羰基碳為 sp²" },
          { name: "乙酸甲酯", formula: "CH3COOCH3", atoms: 11, rings: 0, sigma: 10, pi: 1, hyb: "含 2 個 sp³ 碳與 1 個 sp² 碳" },
          { name: "環己烯", formula: "C6H10（六員單環含一雙鍵）", atoms: 16, rings: 1, sigma: 16, pi: 1, hyb: "雙鍵 2 碳為 sp²、其餘 4 碳為 sp³" },
          { name: "環戊二烯", formula: "C5H6（五員單環含兩雙鍵）", atoms: 11, rings: 1, sigma: 11, pi: 2, hyb: "4 個雙鍵碳為 sp²、1 個亞甲基碳為 sp³" },
          { name: "乙二醛", formula: "OHC-CHO", atoms: 6, rings: 0, sigma: 5, pi: 2, hyb: "兩個醛基碳皆為 sp²" },
          { name: "草酸", formula: "HOOC-COOH", atoms: 8, rings: 0, sigma: 7, pi: 2, hyb: "兩個羧基碳皆為 sp²" },
          { name: "苯甲醛", formula: "C6H5-CHO", atoms: 14, rings: 1, sigma: 14, pi: 4, hyb: "全部 7 個碳皆為 sp²" },
          { name: "乙醯胺", formula: "CH3-CO-NH2", atoms: 9, rings: 0, sigma: 8, pi: 1, hyb: "甲基碳為 sp³、羰基碳為 sp²" }
        ];

        var m = mols[(v + s * 8) % mols.length];
        var wrongPi = m.pi === 1 ? 2 : m.pi - 1;

        var stem =
          "分析單一「" +
          m.name +
          "（" +
          m.formula +
          "）」分子的共價鍵結構（" +
          m.hyb +
          "），此分子中總共含有多少個 σ 鍵與多少個 π 鍵？";

        return packQuestion({
          templateId: "g2-2-u1-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: m.sigma + " 個 σ 鍵；" + m.pi + " 個 π 鍵",
            reason:
              "正確原因：全分子共 " +
              m.atoms +
              " 個原子且含 " +
              m.rings +
              " 個環，故 σ 鍵數 = 原子數 - 1 + 環數 = " +
              m.sigma +
              "，多重鍵共貢獻 " +
              m.pi +
              " 個 π 鍵。"
          },
          distractors: [
            {
              text: m.sigma + m.pi + " 個 σ 鍵；" + m.pi + " 個 π 鍵",
              reason: "錯誤原因：" + (m.sigma + m.pi) + " 是 σ 鍵與 π 鍵的總共價鍵數，不可全部當作 σ 鍵重複計算。"
            },
            {
              text: m.sigma - 1 + " 個 σ 鍵；" + (m.pi + 1) + " 個 π 鍵",
              reason: "錯誤原因：漏數了 1 個單鍵（或忘記加回環狀結構的閉環 σ 鍵）且多計 1 個 π 鍵。"
            },
            {
              text: m.sigma + " 個 σ 鍵；" + wrongPi + " 個 π 鍵",
              reason: "錯誤原因：σ 鍵數正確，但多重鍵的 π 鍵數計算錯誤（每雙鍵含 1π、每三鍵含 2π，共應為 " + m.pi + " 個 π 鍵）。"
            }
          ],
          steps: [
            "步驟 1：數算分子總原子數 = " + m.atoms + "，環數 = " + m.rings + "。",
            "步驟 2：套用通用捷徑：σ 鍵數 = 總原子數 - 1 + 環數 = " + m.atoms + " - 1 + " + m.rings + " = " + m.sigma + " 個。",
            "步驟 3：每一個雙鍵貢獻 1 個 π 鍵、每一個三鍵貢獻 2 個 π 鍵，合計 π 鍵數 = " + m.pi + " 個（" + m.hyb + "）。"
          ],
          conceptBasis: "共價分子 σ 鍵數 = 總原子數 - 1 + 環數；雙鍵 = 1σ + 1π，三鍵 = 1σ + 2π。"
        });
      }
    },
    {
      templateId: "g2-2-u1-gen3",
      unitId: "g2-2-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 分子軌域理論（MO）鍵級與順／反磁性判斷",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var species = [
          { sym: "H2", ve: 2, nb: 2, na: 0, bo: 1, unpaired: 0, mag: "反磁性", cfg: "(σ1s)²" },
          { sym: "H2⁺", ve: 1, nb: 1, na: 0, bo: 0.5, unpaired: 1, mag: "順磁性", cfg: "(σ1s)¹" },
          { sym: "He2⁺", ve: 3, nb: 2, na: 1, bo: 0.5, unpaired: 1, mag: "順磁性", cfg: "(σ1s)²(σ*1s)¹" },
          { sym: "Li2", ve: 2, nb: 2, na: 0, bo: 1, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²" },
          { sym: "Be2", ve: 4, nb: 2, na: 2, bo: 0, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²" },
          { sym: "B2", ve: 6, nb: 4, na: 2, bo: 1, unpaired: 2, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(π2p)²" },
          { sym: "B2⁺", ve: 5, nb: 3, na: 2, bo: 0.5, unpaired: 1, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(π2p)¹" },
          { sym: "C2", ve: 8, nb: 6, na: 2, bo: 2, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴" },
          { sym: "C2²⁻", ve: 10, nb: 8, na: 2, bo: 3, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²" },
          { sym: "N2", ve: 10, nb: 8, na: 2, bo: 3, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²" },
          { sym: "N2⁺", ve: 9, nb: 7, na: 2, bo: 2.5, unpaired: 1, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)¹" },
          { sym: "N2⁻", ve: 11, nb: 8, na: 3, bo: 2.5, unpaired: 1, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²(π*2p)¹" },
          { sym: "O2", ve: 12, nb: 8, na: 4, bo: 2, unpaired: 2, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)²" },
          { sym: "O2⁺", ve: 11, nb: 8, na: 3, bo: 2.5, unpaired: 1, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)¹" },
          { sym: "O2⁻", ve: 13, nb: 8, na: 5, bo: 1.5, unpaired: 1, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)³" },
          { sym: "O2²⁻", ve: 14, nb: 8, na: 6, bo: 1, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)⁴" },
          { sym: "F2", ve: 14, nb: 8, na: 6, bo: 1, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)⁴" },
          { sym: "F2⁺", ve: 13, nb: 8, na: 5, bo: 1.5, unpaired: 1, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)³" },
          { sym: "Ne2", ve: 16, nb: 8, na: 8, bo: 0, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)⁴(σ*2p)²" },
          { sym: "NO", ve: 11, nb: 8, na: 3, bo: 2.5, unpaired: 1, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²(π*2p)¹" },
          { sym: "NO⁺", ve: 10, nb: 8, na: 2, bo: 3, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²" },
          { sym: "NO⁻", ve: 12, nb: 8, na: 4, bo: 2, unpaired: 2, mag: "順磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²(π*2p)²" },
          { sym: "CO", ve: 10, nb: 8, na: 2, bo: 3, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²" },
          { sym: "CN⁻", ve: 10, nb: 8, na: 2, bo: 3, unpaired: 0, mag: "反磁性", cfg: "(σ2s)²(σ*2s)²(π2p)⁴(σ2p)²" }
        ];

        var sp = species[(v + s * 8) % species.length];
        var oppMag = sp.mag === "順磁性" ? "反磁性" : "順磁性";
        var boAlt1 = sp.bo >= 1 ? sp.bo - 0.5 : sp.bo + 0.5;
        var boAlt2 = sp.bo <= 2 ? sp.bo + 1 : sp.bo - 1;
        var boStr = fmt(sp.bo, sp.bo % 1 === 0 ? 1 : 1);
        var bo1Str = fmt(boAlt1, 1);
        var bo2Str = fmt(boAlt2, 1);

        var stem =
          "[超綱延伸] 依據分子軌域（MO）理論（鍵級 BO = (鍵結電子數 - 反鍵結電子數) / 2），試推斷基態雙原子微粒 " +
          sp.sym +
          "（價電子總數 = " +
          sp.ve +
          "）的「鍵級」與「磁性」分別為何？";

        return packQuestion({
          templateId: "g2-2-u1-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: {
            text: "鍵級 = " + boStr + "；" + sp.mag,
            reason:
              "正確原因：" +
              sp.sym +
              " 的 MO 價電子組態為 " +
              sp.cfg +
              "，鍵級 = (" +
              sp.nb +
              " - " +
              sp.na +
              ") / 2 = " +
              boStr +
              "，未成對電子 " +
              sp.unpaired +
              " 個故呈" +
              sp.mag +
              "。"
          },
          distractors: [
            {
              text: "鍵級 = " + boStr + "；" + oppMag,
              reason:
                "錯誤原因：鍵級 " +
                boStr +
                " 正確，但未依簡併 π 軌域洪德定則正確計算未成對電子數（實際為 " +
                sp.unpaired +
                " 個，應呈" +
                sp.mag +
                "）。"
            },
            {
              text: "鍵級 = " + bo1Str + "；" + sp.mag,
              reason: "錯誤原因：錯算價電子或反鍵結電子數，導致鍵級偏差 0.5（正確為 (" + sp.nb + " - " + sp.na + ") / 2 = " + boStr + "）。"
            },
            {
              text: "鍵級 = " + bo2Str + "；" + oppMag,
              reason: "錯誤原因：鍵結與反鍵結軌域填入錯誤，使鍵級與磁性同時判斷失準。"
            }
          ],
          steps: [
            "步驟 1：計算 " + sp.sym + " 價電子總數 = " + sp.ve + "，填入分子軌域得組態：" + sp.cfg + "。",
            "步驟 2：統計鍵結電子數 Nb = " + sp.nb + "、反鍵結電子數 Na = " + sp.na + "，得鍵級 BO = (" + sp.nb + " - " + sp.na + ") / 2 = " + boStr + "。",
            "步驟 3：檢視簡併軌域未成對電子數為 " + sp.unpaired + " 個（>0 為順磁性、=0 為反磁性），故呈" + sp.mag + "。"
          ],
          conceptBasis: "MO 鍵級 BO = (Nb - Na) / 2；含未成對電子呈順磁性，電子全成對呈反磁性。"
        });
      }
    },
    {
      templateId: "g2-2-u2-gen1",
      unitId: "g2-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "初速率法實驗數據求反應級數與速率常數 k",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var orders = [
          [1, 1],
          [2, 1],
          [1, 2],
          [2, 0],
          [0, 2],
          [1, 0],
          [2, 2],
          [0, 1]
        ];
        var kPool = [0.2, 0.5, 0.8, 1.2, 2.0, 0.4, 1.5, 0.6];
        var factors = [
          [2, 3],
          [3, 2],
          [2, 2]
        ];

        var ord = orders[v % orders.length];
        var m = ord[0];
        var n = ord[1];
        var k = kPool[(v + s * 3) % kPool.length];
        var fA = factors[s % factors.length][0];
        var fB = factors[s % factors.length][1];

        var a0 = 0.1;
        var b0 = 0.1;
        var r1 = k * Math.pow(a0, m) * Math.pow(b0, n);
        var r2 = r1 * Math.pow(fA, m);
        var r3 = r2 * Math.pow(fB, n);

        function lawStr(pm, pn) {
          var sA = pm === 0 ? "" : pm === 1 ? "[A]" : "[A]²";
          var sB = pn === 0 ? "" : pn === 1 ? "[B]" : "[B]²";
          return "r = k" + sA + sB;
        }
        function unitStr(tot) {
          if (tot === 1) return "s⁻¹";
          if (tot === 2) return "M⁻¹·s⁻¹";
          if (tot === 3) return "M⁻²·s⁻¹";
          return "M⁻³·s⁻¹";
        }

        var ansLaw = lawStr(m, n);
        var ansUnit = unitStr(m + n);
        var ansText = ansLaw + "；k = " + fmt(k, 2) + " " + ansUnit;

        var d1m = m !== n ? n : 2;
        var d1n = m !== n ? m : 1;
        if (d1m === m && d1n === n) {
          d1m = 1;
          d1n = 2;
        }
        var d1Text = lawStr(d1m, d1n) + "；k = " + fmt(k, 2) + " " + unitStr(d1m + d1n);

        var d2k = k * 10;
        var d2Text = ansLaw + "；k = " + fmt(d2k, 1) + " " + ansUnit;

        var d3m = m === 2 ? 1 : 2;
        var d3n = n === 0 ? 1 : 0;
        if ((d3m === m && d3n === n) || (d3m === d1m && d3n === d1n)) {
          d3m = 1;
          d3n = 1;
          if ((d3m === m && d3n === n) || (d3m === d1m && d3n === d1n)) {
            d3m = 2;
            d3n = 2;
          }
        }
        var d3k = r1 / (Math.pow(a0, d3m) * Math.pow(b0, d3n));
        var d3Text = lawStr(d3m, d3n) + "；k = " + fmtSci(d3k) + " " + unitStr(d3m + d3n);

        var stem =
          "定溫下對反應 A + B → C 進行三組初速率實驗，數據如下：\n" +
          "• 實驗 1：[A]0 = " +
          fmt(a0, 2) +
          " M，[B]0 = " +
          fmt(b0, 2) +
          " M，初速率 r0 = " +
          fmtSci(r1) +
          " M/s\n" +
          "• 實驗 2：[A]0 = " +
          fmt(a0 * fA, 2) +
          " M，[B]0 = " +
          fmt(b0, 2) +
          " M，初速率 r0 = " +
          fmtSci(r2) +
          " M/s\n" +
          "• 實驗 3：[A]0 = " +
          fmt(a0 * fA, 2) +
          " M，[B]0 = " +
          fmt(b0 * fB, 2) +
          " M，初速率 r0 = " +
          fmtSci(r3) +
          " M/s\n" +
          "試推導此反應的速率定律式與速率常數 k 值為何？";

        return packQuestion({
          templateId: "g2-2-u2-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 2,
          stem: stem,
          correct: {
            text: ansText,
            reason:
              "正確原因：實驗 1→2 速率變 " +
              Math.pow(fA, m) +
              " 倍 = " +
              fA +
              "^" +
              m +
              "（A 為 " +
              m +
              " 級），實驗 2→3 速率變 " +
              Math.pow(fB, n) +
              " 倍 = " +
              fB +
              "^" +
              n +
              "（B 為 " +
              n +
              " 級），代回實驗 1 得 k = " +
              fmt(k, 2) +
              " " +
              ansUnit +
              "。"
          },
          distractors: [
            {
              text: d1Text,
              reason: "錯誤原因：將對 A 與對 B 的反應級數判錯或對調，不符合三組控制變因的倍數關係。"
            },
            {
              text: d2Text,
              reason: "錯誤原因：反應級數正確，但代入實驗 1 求解 k 時小數點位移錯誤，把 k 放大了 10 倍。"
            },
            {
              text: d3Text,
              reason: "錯誤原因：未正確由濃度倍數取對數求級數，誤判級數為對 A " + d3m + " 級、對 B " + d3n + " 級。"
            }
          ],
          steps: [
            "步驟 1：比較實驗 1 與 2：[B] 固定，[A] 增為 " + fA + " 倍，速率增為 " + Math.pow(fA, m) + " 倍 = " + fA + "^" + m + " ⇒ 對 A 為 " + m + " 級。",
            "步驟 2：比較實驗 2 與 3：[A] 固定，[B] 增為 " + fB + " 倍，速率增為 " + Math.pow(fB, n) + " 倍 = " + fB + "^" + n + " ⇒ 對 B 為 " + n + " 級。",
            "步驟 3：故速率定律式為 " + ansLaw + "，代入實驗 1 解得 k = " + fmtSci(r1) + " / (0.10^" + (m + n) + ") = " + fmt(k, 2) + " " + ansUnit + "。"
          ],
          conceptBasis: "初速率法：固定其餘濃度比較 r2/r1 = ([X]2/[X]1)^m，再代回任一實驗求 k 與單位 M^(1-N)·s⁻¹。"
        });
      }
    },
    {
      templateId: "g2-2-u2-gen2",
      unitId: "g2-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "一級反應半生期與多倍半生期剩餘濃度計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var tHalfs = [5, 8, 10, 12, 15, 20, 25, 30];
        var c0s = [0.8, 1.2, 1.6, 2.4, 3.2, 0.64, 0.96, 1.92];
        var rxnNames = ["N2O5(g)", "SO2Cl2(g)", "H2O2(aq)", "CH3N2CH3(g)", "C2H5Cl(g)", "CH3NC(g)", "N2O(g)", "C4H8(g)"];

        var tHalf = tHalfs[v % tHalfs.length] + (s % 3) * 2;
        var c0 = c0s[(v + s) % c0s.length];
        var nHalf = 2 + ((v + s) % 3);
        var totalT = nHalf * tHalf;
        var species = rxnNames[v % rxnNames.length];

        var ans = c0 / Math.pow(2, nHalf);
        var d1 = c0 - ans;
        var d2 = c0 / Math.pow(2, nHalf - 1);
        var d3 = c0 / Math.pow(2, nHalf + 1);

        var stem =
          "某定溫下，物質 " +
          species +
          " 的分解遵循一級反應動力學，其半生期 t1/2 為 " +
          tHalf +
          " 分鐘。若初始濃度為 " +
          fmt(c0, 2) +
          " M，試問經過 " +
          totalT +
          " 分鐘後，容器中「剩餘」的 " +
          species +
          " 濃度為何？";

        return packQuestion({
          templateId: "g2-2-u2-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem: stem,
          correct: {
            text: fmt(ans, 3) + " M",
            reason:
              "正確原因：" +
              totalT +
              " / " +
              tHalf +
              " = " +
              nHalf +
              " 個半生期，剩餘濃度 = " +
              fmt(c0, 2) +
              " × (1/2)^" +
              nHalf +
              " = " +
              fmt(ans, 3) +
              " M。"
          },
          distractors: [
            {
              text: fmt(d1, 3) + " M",
              reason: "錯誤原因：" + fmt(d1, 3) + " M 為經過 " + totalT + " 分鐘「已分解消耗」的濃度，題目所求為剩餘濃度。"
            },
            {
              text: fmt(d2, 3) + " M",
              reason: "錯誤原因：半生期個數少算了 1 個（誤算成 " + (nHalf - 1) + " 個半生期），剩餘量為正解的 2 倍。"
            },
            {
              text: fmt(d3, 3) + " M",
              reason: "錯誤原因：半生期個數多算了 1 個（誤算成 " + (nHalf + 1) + " 個半生期），剩餘量僅為正解一半。"
            }
          ],
          steps: [
            "步驟 1：一級反應半生期固定不隨濃度改變，計算歷經半生期個數：n = " + totalT + " / " + tHalf + " = " + nHalf + "。",
            "步驟 2：套用衰減公式：[A]t = [A]0 × (1/2)^n = " + fmt(c0, 2) + " × (1/2)^" + nHalf + " = " + fmt(c0, 2) + " / " + Math.pow(2, nHalf) + " = " + fmt(ans, 3) + " M。"
          ],
          conceptBasis: "一級反應半生期定值，經 n 個半生期後剩餘濃度 [A] = [A]0 × (1/2)^n。"
        });
      }
    },
    {
      templateId: "g2-2-u2-gen3",
      unitId: "g2-2-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 阿瑞尼士方程式計算反應活化能 Ea",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var tempPairs = [
          [280, 300],
          [290, 310],
          [300, 320],
          [310, 330],
          [300, 350],
          [320, 360],
          [350, 400],
          [400, 450]
        ];
        var ratios = [
          { mult: 2, ln: 0.693 },
          { mult: 3, ln: 1.099 },
          { mult: 4, ln: 1.386 },
          { mult: 5, ln: 1.609 }
        ];
        var shift = (s % 3) * 10;
        var T1 = tempPairs[v % tempPairs.length][0] + shift;
        var T2 = tempPairs[v % tempPairs.length][1] + shift;
        var rObj = ratios[(v + s) % ratios.length];
        var dT = T2 - T1;

        var eaKJ = (rObj.ln * 8.314 * T1 * T2) / (dT * 1000);
        var d1 = eaKJ / 2.303;
        var d2 = eaKJ * 2;
        var d3 = eaKJ / 10;

        var stem =
          "[超綱延伸] 依據阿瑞尼士方程式兩點式 ln(k2 / k1) = (Ea / R)(1/T1 - 1/T2)（R = 8.314 J/mol·K）。某化學反應由 " +
          T1 +
          " K 升溫至 " +
          T2 +
          " K 時，其速率常數 k 恰好增為原來的 " +
          rObj.mult +
          " 倍（已知 ln " +
          rObj.mult +
          " ≈ " +
          fmt(rObj.ln, 3) +
          "）。試估算此反應的活化能 Ea 最接近下列何者？";

        return packQuestion({
          templateId: "g2-2-u2-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          salt: 0,
          stem: stem,
          correct: {
            text: fmt(eaKJ, 1) + " kJ/mol",
            reason:
              "正確原因：1/T1 - 1/T2 = " +
              dT +
              " / (" +
              T1 +
              "×" +
              T2 +
              ")，解得 Ea = " +
              fmt(rObj.ln, 3) +
              " × 8.314 × (" +
              T1 +
              "×" +
              T2 +
              "/" +
              dT +
              ") / 1000 ≈ " +
              fmt(eaKJ, 1) +
              " kJ/mol。"
          },
          distractors: [
            {
              text: fmt(d1, 1) + " kJ/mol",
              reason: "錯誤原因：誤將常用對數 log(" + rObj.mult + ") 直接代入自然對數位置而漏乘 2.303，導致數值縮小為 1/2.303。"
            },
            {
              text: fmt(d2, 1) + " kJ/mol",
              reason: "錯誤原因：計算溫差或係數時多乘以 2，使求得的活化能為正確值的 2 倍。"
            },
            {
              text: fmt(d3, 1) + " kJ/mol",
              reason: "錯誤原因：將 J/mol 換算成 kJ/mol 時小數點多除了一位（誤除以 10000 而非 1000）。"
            }
          ],
          steps: [
            "步驟 1：計算倒數溫差：1/" + T1 + " - 1/" + T2 + " = " + dT + " / (" + T1 + " × " + T2 + ") K⁻¹。",
            "步驟 2：代入阿瑞尼士方程式：" + fmt(rObj.ln, 3) + " = (Ea / 8.314) × [" + dT + " / (" + T1 + " × " + T2 + ")]。",
            "步驟 3：移項求解並換算為 kJ/mol：Ea = " + fmt(rObj.ln, 3) + " × 8.314 × " + T1 + " × " + T2 + " / (" + dT + " × 1000) ≈ " + fmt(eaKJ, 1) + " kJ/mol。"
          ],
          conceptBasis: "阿瑞尼士兩點式：ln(k2/k1) = (Ea/R)(1/T1 - 1/T2)，須用 ln、凱氏溫標 K 並注意 J→kJ。"
        });
      }
    },
    {
      templateId: "g2-2-u3-gen1",
      unitId: "g2-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "氣相平衡常數 Kp = Kc(RT)^Δng 換算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var eqs = [
          { eq: "2SO2(g) + O2(g) ⇌ 2SO3(g)", dng: -1, p: 2, r: 3 },
          { eq: "PCl5(g) ⇌ PCl3(g) + Cl2(g)", dng: 1, p: 2, r: 1 },
          { eq: "2NO(g) + O2(g) ⇌ 2NO2(g)", dng: -1, p: 2, r: 3 },
          { eq: "N2O4(g) ⇌ 2NO2(g)", dng: 1, p: 2, r: 1 },
          { eq: "CO(g) + 2H2(g) ⇌ CH3OH(g)", dng: -2, p: 1, r: 3 },
          { eq: "2NH3(g) ⇌ N2(g) + 3H2(g)", dng: 2, p: 4, r: 2 },
          { eq: "2NOCl(g) ⇌ 2NO(g) + Cl2(g)", dng: 1, p: 3, r: 2 },
          { eq: "C2H4(g) + H2(g) ⇌ C2H6(g)", dng: -1, p: 1, r: 2 }
        ];
        var Ts = [300, 400, 500, 600];
        var item = eqs[v % eqs.length];
        var T = Ts[(v + s) % Ts.length];
        var RT = 0.082 * T;
        var Kc;
        if (item.dng === -2) Kc = 1000 * (1 + (v % 3) + s);
        else if (item.dng === -1) Kc = 10 * (2 + (v % 4) + s);
        else if (item.dng === 1) Kc = 0.1 * (1 + (v % 4) + s);
        else Kc = 0.005 * (1 + (v % 4) + s);

        var ans = Kc * Math.pow(RT, item.dng);
        var d1 = Kc * Math.pow(RT, -item.dng);
        var d2 = Kc;
        var wrongExp = Math.abs(item.dng) === 2 ? item.dng / 2 : item.dng * 2;
        var d3 = Kc * Math.pow(RT, wrongExp);

        var stem =
          "在 " +
          T +
          " K 時，氣相可逆反應 " +
          item.eq +
          " 的濃度平衡常數 Kc = " +
          fmtSci(Kc) +
          "（已知 R = 0.082 atm·L/mol·K，RT = " +
          fmt(RT, 1) +
          "）。試求同溫下此反應的分壓平衡常數 Kp 最接近下列何者？";

        return packQuestion({
          templateId: "g2-2-u3-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 1,
          stem: stem,
          correct: {
            text: fmtSci(ans),
            reason:
              "正確原因：Δng = " +
              item.p +
              " - " +
              item.r +
              " = " +
              fmtSigned(item.dng, 0) +
              "，Kp = Kc(RT)^(" +
              fmtSigned(item.dng, 0) +
              ") = " +
              fmtSci(Kc) +
              " × (" +
              fmt(RT, 1) +
              ")^(" +
              fmtSigned(item.dng, 0) +
              ") ≈ " +
              fmtSci(ans) +
              "。"
          },
          distractors: [
            {
              text: fmtSci(d1),
              reason: "錯誤原因：將 Δng 正負號算反（誤代成 " + fmtSigned(-item.dng, 0) + "，即反應物係數減生成物係數）。"
            },
            {
              text: fmtSci(d2),
              reason: "錯誤原因：忽略 Δng = " + fmtSigned(item.dng, 0) + " ≠ 0，誤以為 Kp 與 Kc 恆相等。"
            },
            {
              text: fmtSci(d3),
              reason: "錯誤原因：氣體係數差 Δng 計算錯誤，誤代次方為 " + fmtSigned(wrongExp, 0) + "。"
            }
          ],
          steps: [
            "步驟 1：計算氣體莫耳係數變化：Δng = Σn氣(生成物) - Σn氣(反應物) = " + item.p + " - " + item.r + " = " + fmtSigned(item.dng, 0) + "。",
            "步驟 2：計算 RT = 0.082 × " + T + " = " + fmt(RT, 1) + "。",
            "步驟 3：代入 Kp = Kc(RT)^(Δng) = " + fmtSci(Kc) + " × (" + fmt(RT, 1) + ")^(" + fmtSigned(item.dng, 0) + ") ≈ " + fmtSci(ans) + "。"
          ],
          conceptBasis: "Kp = Kc(RT)^(Δng)，Δng = 生成物氣體係數和 - 反應物氣體係數和。"
        });
      }
    },
    {
      templateId: "g2-2-u3-gen2",
      unitId: "g2-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "ICE 表平衡常數 Kc 與分解轉化率計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var rxns = [
          { type: 1, eq: "PCl5(g) ⇌ PCl3(g) + Cl2(g)", rName: "PCl5" },
          { type: 1, eq: "SO2Cl2(g) ⇌ SO2(g) + Cl2(g)", rName: "SO2Cl2" },
          { type: 1, eq: "COCl2(g) ⇌ CO(g) + Cl2(g)", rName: "COCl2" },
          { type: 1, eq: "C2H6(g) ⇌ C2H4(g) + H2(g)", rName: "C2H6" },
          { type: 2, eq: "N2O4(g) ⇌ 2NO2(g)", rName: "N2O4" },
          { type: 2, eq: "Br2(g) ⇌ 2Br(g)", rName: "Br2" },
          { type: 2, eq: "Cl2(g) ⇌ 2Cl(g)", rName: "Cl2" },
          { type: 2, eq: "I2(g) ⇌ 2I(g)", rName: "I2" }
        ];
        var Vs = [2.0, 3.0, 4.0];
        var c0s = [0.4, 0.6, 0.8];
        var alphas = [0.2, 0.25, 0.4, 0.5];

        var rxn = rxns[v % rxns.length];
        var V = Vs[(v + s) % Vs.length];
        var c0 = c0s[(v + s * 2) % c0s.length];
        var n0 = c0 * V;
        var alpha = alphas[(v + s) % alphas.length];
        var pct = Math.round(alpha * 100);
        var x = c0 * alpha;
        var rem = c0 - x;

        var ans, d1, d2, d3, d2Reason, d3Reason, eqFormulaStep;
        if (rxn.type === 1) {
          ans = (x * x) / rem;
          d1 = ans * V;
          d2 = (x * x) / c0;
          d3 = x / rem;
          d2Reason = "錯誤原因：分母誤代入初始濃度 " + fmt(c0, 2) + " M 而非平衡濃度 " + fmt(rem, 2) + " M。";
          d3Reason = "錯誤原因：分子漏乘其中一種生成物濃度，誤算為 x / (c0 - x)。";
          eqFormulaStep = "步驟 3：代入 Kc = (x × x) / (c0 - x) = (" + fmt(x, 3) + ")² / " + fmt(rem, 3) + " ≈ " + fmt(ans, 4) + "。";
        } else {
          ans = (4 * x * x) / rem;
          d1 = ans * V;
          d2 = (2 * x * x) / rem;
          d3 = (x * x) / rem;
          d2Reason = "錯誤原因：計算 [生成物]² = (2x)² 時僅將 x 平方而未把係數 2 平方（誤算成 2x²）。";
          d3Reason = "錯誤原因：忘記依係數 1 : 2 將生成物平衡濃度寫成 2x，誤代成 x² / (c0 - x)。";
          eqFormulaStep = "步驟 3：生成物平衡濃度為 2x = " + fmt(2 * x, 3) + " M，代入 Kc = (2x)² / (c0 - x) = (" + fmt(2 * x, 3) + ")² / " + fmt(rem, 3) + " ≈ " + fmt(ans, 4) + "。";
        }

        var stem =
          "某定溫下，將 " +
          fmt(n0, 2) +
          " mol 的 " +
          rxn.rName +
          "(g) 充入 " +
          fmt(V, 1) +
          " L 密閉容器中發生分解平衡：" +
          rxn.eq +
          "。達平衡時測得 " +
          rxn.rName +
          " 的分解百分率為 " +
          pct +
          "%，試求此溫度下的濃度平衡常數 Kc 最接近下列何者？";

        return packQuestion({
          templateId: "g2-2-u3-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          salt: 2,
          stem: stem,
          correct: {
            text: fmt(ans, 4),
            reason:
              "正確原因：先換算初濃度 c0 = " +
              fmt(n0, 2) +
              " / " +
              fmt(V, 1) +
              " = " +
              fmt(c0, 2) +
              " M，消耗 x = " +
              fmt(x, 3) +
              " M、剩餘 " +
              fmt(rem, 3) +
              " M，代入 Kc 得 " +
              fmt(ans, 4) +
              "。"
          },
          distractors: [
            {
              text: fmt(d1, 4),
              reason: "錯誤原因：忘記將莫耳數除以容器體積 " + fmt(V, 1) + " L 換算為體積莫耳濃度，因 Δng = +1 導致算出的 Kc 放大了 " + fmt(V, 1) + " 倍。"
            },
            {
              text: fmt(d2, 4),
              reason: d2Reason
            },
            {
              text: fmt(d3, 4),
              reason: d3Reason
            }
          ],
          steps: [
            "步驟 1：換算初始體積莫耳濃度：[" + rxn.rName + "]0 = " + fmt(n0, 2) + " / " + fmt(V, 1) + " = " + fmt(c0, 2) + " M。",
            "步驟 2：依分解率 " + pct + "% 列 ICE 表：消耗 x = " + fmt(c0, 2) + " × " + fmt(alpha, 2) + " = " + fmt(x, 3) + " M，平衡剩餘 " + fmt(rem, 3) + " M。",
            eqFormulaStep
          ],
          conceptBasis: "Δng ≠ 0 時計算 Kc 務必先除以容器體積 V 轉成濃度 M，並確實依平衡係數代入分子次方。"
        });
      }
    },
    {
      templateId: "g2-2-u3-gen3",
      unitId: "g2-2-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 熱力學標準自由能 ΔG° = -RT ln K 計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = Math.max(0, Number(variantIndex) || 0);
        var s = Math.max(0, Number(seedOffset) || 0);
        var exps = [-6, -4, -3, -2, 2, 3, 4, 6];
        var Ts = [298, 300, 350, 400, 450, 500];

        var p = exps[v % exps.length];
        var T = Ts[(v + s) % Ts.length];
        var kLabel = "1.0 × 10^" + p;
        var lnK = 2.303 * p;

        var dG = (-8.314 * T * lnK) / 1000;
        var d1 = -dG;
        var d2 = dG / 2.303;
        var pWrong = p > 0 ? p + 2 : p - 2;
        var d3 = (-8.314 * T * 2.303 * pWrong) / 1000;

        var spontNote = p > 0 ? "（K > 1 對應 ΔG° < 0，標準態下傾向生成物）" : "（K < 1 對應 ΔG° > 0，標準態下傾向反應物）";

        var stem =
          "[超綱延伸] 在 " +
          T +
          " K 時，某可逆化學反應的平衡常數 K = " +
          kLabel +
          "（已知 R = 8.314 J/mol·K，ln 10 ≈ 2.303）。依據熱力學公式 ΔG° = -RT ln K，試計算此反應在 " +
          T +
          " K 下的標準自由能變化 ΔG° 約為多少 kJ/mol？";

        return packQuestion({
          templateId: "g2-2-u3-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          salt: 3,
          stem: stem,
          correct: {
            text: fmtSigned(dG, 1) + " kJ/mol",
            reason:
              "正確原因：ln K = 2.303 × (" +
              p +
              ") = " +
              fmtSigned(lnK, 3) +
              "，代入 ΔG° = -8.314 × " +
              T +
              " × (" +
              fmtSigned(lnK, 3) +
              ") / 1000 ≈ " +
              fmtSigned(dG, 1) +
              " kJ/mol" +
              spontNote +
              "。"
          },
          distractors: [
            {
              text: fmtSigned(d1, 1) + " kJ/mol",
              reason: "錯誤原因：忘記公式前的負號（誤寫為 +RT ln K），導致 ΔG° 正負號與 K 大小對應關係完全相反。"
            },
            {
              text: fmtSigned(d2, 1) + " kJ/mol",
              reason: "錯誤原因：直接以常用對數 log K = " + p + " 代入自然對數 ln K 位置而漏乘 2.303。"
            },
            {
              text: fmtSigned(d3, 1) + " kJ/mol",
              reason: "錯誤原因：將平衡常數指數錯算為 10^" + pWrong + "，使自由能絕對值多算了 2 個數量級。"
            }
          ],
          steps: [
            "步驟 1：換算自然對數：ln K = ln(10^" + p + ") = " + p + " × 2.303 = " + fmtSigned(lnK, 3) + "。",
            "步驟 2：代入 ΔG° = -RT ln K = -8.314 × " + T + " × (" + fmtSigned(lnK, 3) + ") J/mol。",
            "步驟 3：除以 1000 換算為 kJ/mol 得 ΔG° ≈ " + fmtSigned(dG, 1) + " kJ/mol" + spontNote + "。"
          ],
          conceptBasis: "ΔG° = -RT ln K = -2.303 RT log K；K > 1 時 ΔG° < 0，K < 1 時 ΔG° > 0。"
        });
      }
    }
  ];

  window.CHEM_EXTRA_G2 = {
    gradeId: "g2",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
