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

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function fracStr(num, den) {
    if (num === 0) return "0";
    var g = gcd(num, den);
    var n = num / g;
    var d = den / g;
    return d === 1 ? String(n) : n + "/" + d;
  }

  function assembleQuestion(cfg) {
    var v = normInt(cfg.variantIndex);
    var s = normInt(cfg.seedOffset);
    var genIdx = normInt(cfg.genIndex);
    var correctSlot = (v + genIdx + s) % 4;

    var perms = [
      [0, 1, 2],
      [1, 2, 0],
      [2, 0, 1],
      [0, 2, 1],
      [2, 1, 0],
      [1, 0, 2]
    ];
    var p = perms[(v + s * 2 + genIdx) % perms.length];
    var dList = cfg.distractors.slice(0, 3);
    var orderedDist = [dList[p[0]], dList[p[1]], dList[p[2]]];

    var slots = new Array(4);
    slots[correctSlot] = {
      text: String(cfg.correct.text),
      isCorrect: true,
      reason: String(cfg.correct.reason)
    };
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
      id: cfg.templateId + "-v" + (v + 1),
      templateId: cfg.templateId,
      unitId: cfg.unitId,
      questionType: "parametric",
      difficulty: cfg.difficulty,
      isExtended: Boolean(cfg.isExtended),
      sourceTag: cfg.isExtended ? "[超綱延伸] 參數化演練" : "參數化演練",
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
    "b1-1-u1": [
      {
        id: "bio-b1-1-u1-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "研究人員分離出一種未知單細胞生物，電子顯微鏡下觀察到其具有細胞壁、葉綠素與核糖體，但找不到細胞核與葉綠體。該生物最可能是下列何者？",
        options: [
          { label: "A", text: "藍綠菌（原核生物）" },
          { label: "B", text: "水蘊草葉肉細胞（真核植物）" },
          { label: "C", text: "酵母菌（真核真菌）" },
          { label: "D", text: "草履蟲（原生生物）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "缺乏細胞核與葉綠體（膜狀胞器），證實為原核生物。",
            "具有葉綠素能進行光合作用的原核生物即為藍綠菌（藍細菌），其光合色素位於特化的細胞膜褶皺上。"
          ],
          conceptBasis: "藍綠菌屬原核生物，具葉綠素但無葉綠體與細胞核。",
          optionAnalysis: {
            A: "正確。藍綠菌為可行光合作用的原核生物，無核膜與葉綠體。",
            B: "錯誤。水蘊草屬真核植物，必具細胞核與葉綠體。",
            C: "錯誤。酵母菌屬真核真菌，具細胞核且不含葉綠素。",
            D: "錯誤。草履蟲屬真核原生生物，具細胞核且不含細胞壁與葉綠素。"
          }
        }
      },
      {
        id: "bio-b1-1-u1-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "將四組相同重量的新鮮馬鈴薯條分別浸入濃度為 0.1 M、0.3 M、0.5 M 與 0.7 M 的蔗糖溶液中 1 小時後取出稱重，測得重量變化依序為 +18%、+4%、−9%、−22%。據此推估該馬鈴薯細胞液的等張蔗糖濃度最可能介於哪個區間？",
        options: [
          { label: "A", text: "0.1 M ~ 0.3 M 之間" },
          { label: "B", text: "0.3 M ~ 0.5 M 之間" },
          { label: "C", text: "0.5 M ~ 0.7 M 之間" },
          { label: "D", text: "高於 0.7 M" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "重量增加（+4%）代表 0.3 M 溶液低於細胞內濃度（細胞吸水）；重量減少（−9%）代表 0.5 M 溶液高於細胞內濃度（細胞失水）。",
            "重量變化為 0% 的等張點必落在 +4% 與 −9% 之間，即 0.3 M ~ 0.5 M 之間。"
          ],
          conceptBasis: "等張溶液中細胞進出水動態平衡，淨重量變化為 0%。",
          optionAnalysis: {
            A: "錯誤。0.1 M 與 0.3 M 皆使馬鈴薯條增重，皆屬低張溶液。",
            B: "正確。在 0.3 M 吸水增重、0.5 M 失水減重，等張濃度必介於兩者間（約 0.36 M）。",
            C: "錯誤。0.5 M 與 0.7 M 皆使馬鈴薯條失水減重，皆屬高張溶液。",
            D: "錯誤。高於 0.7 M 只會造成更劇烈的失水質離。"
          }
        }
      },
      {
        id: "bio-b1-1-u1-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "當植物細胞衰老或受損時，細胞內常由溶體（或植物液胞內的水解酶）分解老舊胞器以回收小分子原料。下列哪一種動物細胞的「溶體」數量通常最為豐富？",
        options: [
          { label: "A", text: "成熟紅血球（負責運輸氧氣）" },
          { label: "B", text: "皮膚表層角質化死細胞" },
          { label: "C", text: "巨噬細胞（負責吞噬並分解入侵病原體）" },
          { label: "D", text: "脂肪細胞（負責儲存三酸甘油酯）" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "溶體內含多種酸性水解酶，專司胞內消化、分解吞噬物與老舊胞器。",
            "免疫系統中的巨噬細胞需大量吞噬細菌與細胞碎片，因此富含溶體。"
          ],
          conceptBasis: "細胞構造與功能相適應：吞噬防衛型細胞富含溶體；分泌蛋白細胞富含 RER 與高基氏體。",
          optionAnalysis: {
            A: "錯誤。哺乳類成熟紅血球已退化失去細胞核與多數胞器。",
            B: "錯誤。表皮角質層已角質化死亡，無活躍溶體消化功能。",
            C: "正確。巨噬細胞需將吞噬體與溶體融合以水解消化病原菌。",
            D: "錯誤。脂肪細胞主要被大型油滴占據，非以吞噬水解為主。"
          }
        }
      },
      {
        id: "bio-b1-1-u1-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "在複式顯微鏡下觀察口腔皮膜細胞，發現目標細胞位於視野的「右上方」，且光線略暗、影像稍模糊。若欲將其移至視野中央並改用高倍物鏡清晰觀察，正確的操作順序為何？",
        options: [
          { label: "A", text: "載玻片往左下方移 → 轉高倍鏡 → 轉粗調節輪" },
          { label: "B", text: "載玻片往右上方移 → 轉高倍鏡 → 轉粗調節輪並縮小光圈" },
          { label: "C", text: "載玻片往左下方移 → 轉高倍鏡 → 調大光圈並轉細調節輪" },
          { label: "D", text: "載玻片往右上方移 → 轉高倍鏡 → 調大光圈並轉細調節輪" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "複式顯微鏡呈上下顛倒、左右相反的倒立虛像，目標在右上方時載玻片須往「同方向（右上方）」移動才能歸中。",
            "切換高倍鏡後視野會變暗，須調大光圈（或換凹面鏡），且高倍鏡僅能使用「細調節輪」微調以免壓碎玻片。"
          ],
          conceptBasis: "複式顯微鏡移片原則：「偏哪裡往哪裡移」；高倍鏡禁用粗調節輪。",
          optionAnalysis: {
            A: "錯誤。移片方向相反且高倍鏡不可動用粗調節輪。",
            B: "錯誤。高倍鏡下視野變暗應調大光圈，且不可轉粗調節輪。",
            C: "錯誤。移片方向往左下方會使目標移出視野外。",
            D: "正確。往右上方歸中後切高倍鏡，調大光圈補光並用細調節輪對焦。"
          }
        }
      },
      {
        id: "bio-b1-1-u1-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 跨膜動力學",
        stem: "[超綱延伸] 實驗比較物質甲與物質乙進入紅血球的初始速率與胞外濃度關係：物質甲速率隨胞外濃度呈直線等比例上升且無上限；物質乙速率隨濃度上升後迅速趨於平台飽和，且不受缺氧或氰化物（抑制 ATP 合成）影響。甲與乙的運輸方式分別為何？",
        options: [
          { label: "A", text: "甲為簡單擴散；乙為促進性擴散" },
          { label: "B", text: "甲為促進性擴散；乙為主動運輸" },
          { label: "C", text: "甲為簡單擴散；乙為主動運輸" },
          { label: "D", text: "甲為主動運輸；乙為胞吞作用" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "物質甲運輸速率與濃度呈線性正比無飽和點，代表不需膜蛋白協助，屬「簡單擴散」。",
            "物質乙呈現飽和平台，代表受限於膜上運輸蛋白數目；又不受 ATP 抑制劑影響，代表不耗能，屬「促進性擴散」。"
          ],
          conceptBasis: "飽和現象代表需運輸蛋白；不受呼吸抑制劑影響代表不耗 ATP（被動運輸）。",
          optionAnalysis: {
            A: "正確。線性無飽和為簡單擴散，有飽和但不耗能為促進性擴散。",
            B: "錯誤。促進性擴散會飽和，且主動運輸必受氰化物抑制。",
            C: "錯誤。主動運輸需要 ATP，加入氰化物會使速率大幅下降。",
            D: "錯誤。主動運輸與胞吞作用皆需耗能，與題意不符。"
          }
        }
      },
      {
        id: "bio-b1-1-u1-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 膜流動性",
        stem: "[超綱延伸] 極地魚類長期生活在接近 0°C 的低溫海域中，其細胞膜仍能維持適當的流動性而不致凝固。相較於熱帶魚類，極地魚類細胞膜磷脂雙層最可能具備哪一種分子適應特徵？",
        options: [
          { label: "A", text: "大幅增加長鏈飽和脂肪酸的比例" },
          { label: "B", text: "大幅增加不飽和脂肪酸（含雙鍵彎折）的比例" },
          { label: "C", text: "完全移除細胞膜上的所有膽固醇與膜蛋白" },
          { label: "D", text: "改以纖維素取代磷脂雙層構成細胞膜" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "不飽和脂肪酸含有順式碳碳雙鍵，使疏水尾鏈產生彎折，阻礙相鄰磷脂分子緊密堆疊。",
            "因此在低溫下可防止細胞膜結晶凝固，維持生理所需的膜流動性。"
          ],
          conceptBasis: "不飽和脂肪酸彎折增加膜流動性；飽和脂肪酸排列緊密降低流動性。",
          optionAnalysis: {
            A: "錯誤。長鏈飽和脂肪酸排列緊密，低溫下更容易凝固硬化。",
            B: "正確。提高不飽和脂肪酸比例是低溫生物維持膜流動性的經典適應。",
            C: "錯誤。膽固醇在低溫時可插在磷脂間防止凝固，扮演流動性緩衝角色，且膜蛋白為生命必需。",
            D: "錯誤。動物細胞不合成纖維素，且纖維素為細胞壁成分非細胞膜。"
          }
        }
      }
    ],
    "b1-1-u2": [
      {
        id: "bio-b1-1-u2-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "將等量的新鮮豬肝研磨液（含過氧化氫酶）分別加入 pH 2、pH 7、pH 12 的雙氧水試管中，發現僅 pH 7 試管瞬間冒出大量氣泡。此實驗結果最主要說明酵素具備哪項特性？",
        options: [
          { label: "A", text: "酵素反應不需要受質參與" },
          { label: "B", text: "酵素在強酸強鹼中會轉變為葡萄糖" },
          { label: "C", text: "酵素活性受環境酸鹼值（pH）影響，有其最適 pH 範圍" },
          { label: "D", text: "所有消化酵素的最適 pH 皆為 7" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "操作變因為環境 pH 值（2、7、12），應變變因為過氧化氫酶催化分解雙氧水產生 O₂ 氣泡速率。",
            "僅在 pH 7 表現最高活性，顯示過酸或過鹼會改變酵素帶電狀態與構形導致失活。"
          ],
          conceptBasis: "每種酵素皆有特定最適 pH（如過氧化氫酶約 7、胃蛋白酶約 2、胰蛋白酶約 8）。",
          optionAnalysis: {
            A: "錯誤。雙氧水即為本反應的受質。",
            B: "錯誤。酵素本質為蛋白質，不會變為醣類。",
            C: "正確。直接驗證過氧化氫酶對 pH 的敏感性與最適 pH 區間。",
            D: "錯誤。不同酵素最適 pH 不同，如胃蛋白酶最適 pH 約 1.5~2。"
          }
        }
      },
      {
        id: "bio-b1-1-u2-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "科學家以含放射性碳 ¹⁴C 的二氧化碳（¹⁴CO₂）供給照射穩定光源的綠藻進行光合作用，並在不同秒數快速中止反應分析放射性化合物出現的先後順序。最先測得大量 ¹⁴C 標記的穩定化合物最可能是下列何者？",
        options: [
          { label: "A", text: "氧氣（O₂）" },
          { label: "B", text: "ATP 與 NADPH" },
          { label: "C", text: "葉綠素 a" },
          { label: "D", text: "卡爾文循環的三碳化合物（PGA / G3P）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "卡爾文循環中，RuBisCO 酵素將 ¹⁴CO₂ 固定到五碳糖 RuBP 上，瞬間裂解成兩分子含 ¹⁴C 的三碳化合物（3-磷酸甘油酸 PGA），隨後還原為三碳糖 G3P。",
            "卡爾文正是利用 ¹⁴C 追蹤法解開固碳循環路徑並獲頒諾貝爾獎。"
          ],
          conceptBasis: "CO₂ 經卡爾文循環首先固定形成三碳中間產物，再進一步合成六碳糖與澱粉。",
          optionAnalysis: {
            A: "錯誤。O₂ 不含碳原子且來自水光解。",
            B: "錯誤。ATP 與 NADPH 參與能量與電子傳遞，不併入 CO₂ 的碳骨架。",
            C: "錯誤。葉綠素為光反應捕光色素，非固碳直接產物。",
            D: "正確。¹⁴CO₂ 固定後最快出現在卡爾文循環的三碳化合物中。"
          }
        }
      },
      {
        id: "bio-b1-1-u2-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "將密閉溫室中的健康綠葉植物置於「完全黑暗」環境下 1 小時，測得溫室內的 CO₂ 濃度上升了 60 ppm；接著改以強光照射 1 小時，測得溫室內 CO₂ 濃度下降了 180 ppm（假設呼吸速率恆定）。則在強光照射這 1 小時內，該植物的「總光合作用」共固定了相當於多少 ppm 的 CO₂？",
        options: [
          { label: "A", text: "240 ppm" },
          { label: "B", text: "180 ppm" },
          { label: "C", text: "120 ppm" },
          { label: "D", text: "60 ppm" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "黑暗中僅行細胞呼吸，故每小時呼吸作用釋放 CO₂ 量 = 60 ppm。",
            "光照下同時進行光合作用與呼吸作用，外界測得 CO₂ 淨減少 180 ppm 為「淨光合作用」。",
            "總光合作用 = 淨光合作用 + 細胞呼吸作用 = 180 + 60 = 240 ppm。"
          ],
          conceptBasis: "總光合速率 ＝ 淨光合速率 ＋ 呼吸速率。",
          optionAnalysis: {
            A: "正確。180（淨吸收）＋ 60（呼吸自產自用）＝ 240 ppm。",
            B: "錯誤。180 ppm 僅為淨光合作用吸收量，未計入植物自身呼吸產出的 60 ppm。",
            C: "錯誤。誤將 180 減去 60。",
            D: "錯誤。60 ppm 僅為細胞呼吸速率。"
          }
        }
      },
      {
        id: "bio-b1-1-u2-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "釀酒過程中將酵母菌接種於含葡萄糖的果汁中，初期不完全密封讓酵母菌快速增殖，隨後完全密封進行酒精發酵。關於前後兩階段酵母菌代謝的比較，下列何者正確？",
        options: [
          { label: "A", text: "密封缺氧後，每消耗 1 莫耳葡萄糖產生的 ATP 數量大幅增加" },
          { label: "B", text: "密封缺氧後，消耗等量葡萄糖產生的 CO₂ 莫耳數降為原本的 1/3" },
          { label: "C", text: "密封缺氧後，酵母菌改進行乳酸發酵使果汁變酸" },
          { label: "D", text: "初期通氣時，酵母菌僅在細胞質液產生 CO₂" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "通氣有氧呼吸：1 mol 葡萄糖 → 6 mol CO₂ + 約 30~32 ATP。",
            "密封酒精發酵：1 mol 葡萄糖 → 2 mol 乙醇 + 2 mol CO₂ + 2 ATP。",
            "因此密封後每莫耳葡萄糖產出的 CO₂ 由 6 莫耳降為 2 莫耳，即原本的 1/3。"
          ],
          conceptBasis: "有氧呼吸產 6 CO₂、酒精發酵產 2 CO₂，兩者比值為 3 : 1。",
          optionAnalysis: {
            A: "錯誤。缺氧發酵每莫耳葡萄糖僅得 2 ATP，遠少於有氧呼吸的 30~32 ATP。",
            B: "正確。2 mol / 6 mol = 1/3。",
            C: "錯誤。酵母菌缺氧行酒精發酵，非乳酸發酵。",
            D: "錯誤。有氧呼吸的 CO₂ 是在粒線體基質（丙酮酸氧化與克氏循環）中產生。"
          }
        }
      },
      {
        id: "bio-b1-1-u2-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 呼吸抑制劑",
        stem: "[超綱延伸] 劇毒物質氰化物（CN⁻）會專一性結合並阻斷粒線體內膜電子傳遞鏈的最後一個酵素複合體，使電子無法傳遞給氧氣。細胞中毒後最先出現的生理效應為何？",
        options: [
          { label: "A", text: "糖解作用立即完全停止，無法產生任何丙酮酸" },
          { label: "B", text: "粒線體膜間腔的 H⁺ 濃度急劇升高，ATP 產量暴增" },
          { label: "C", text: "跨內膜 H⁺ 梯度崩潰，氧化磷酸化合成 ATP 停擺並迫使細胞依賴發酵" },
          { label: "D", text: "葉綠體光反應水光解速率大幅加快" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "電子傳遞鏈受阻後，無法將 H⁺ 由基質泵至膜間腔，導致跨膜質子梯度消失。",
            "ATP 合成酶失去動力來源使氧化磷酸化停擺，細胞 ATP 銳減，僅能靠細胞質糖解與乳酸發酵短暫維持。"
          ],
          conceptBasis: "電子傳遞鏈受阻 → H⁺ 梯度消失 → 化學滲透 ATP 合成停止。",
          optionAnalysis: {
            A: "錯誤。糖解作用於細胞質液進行，不直接依賴電子傳遞鏈，反而會加速代償。",
            B: "錯誤。電子流中斷無法泵出 H⁺，膜間腔 H⁺ 濃度會下降而非升高。",
            C: "正確。精準串聯電子傳遞鏈受阻、質子梯度崩潰與氧化磷酸化停擺的因果。",
            D: "錯誤。動物細胞無葉綠體，且氰化物阻斷粒線體細胞色素氧化酶。"
          }
        }
      },
      {
        id: "bio-b1-1-u2-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 固碳生理",
        stem: "[超綱延伸] 比較水稻（C3 植物）、玉米（C4 植物）與鳳梨（CAM 植物）在炎熱乾燥、正午強光環境下的光合適應策略，下列敘述何者正確？",
        options: [
          { label: "A", text: "鳳梨在正午氣孔全開以大量吸收 CO₂ 進行卡爾文循環" },
          { label: "B", text: "水稻因缺乏 RuBisCO 酵素，故在乾熱環境光合效率較低" },
          { label: "C", text: "玉米與鳳梨完全不進行卡爾文循環，改用其他路徑直接合成澱粉" },
          { label: "D", text: "玉米以不同細胞進行空間隔離固碳，鳳梨以晝夜進行時間隔離固碳，皆可降低光呼吸" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "C3、C4 與 CAM 植物最終「全部都必須透過卡爾文循環（RuBisCO）」合成糖類。",
            "C4 植物在葉肉細胞初固定為四碳化合物再送入維管束鞘細胞釋放 CO₂（空間隔離）；CAM 植物夜間開氣孔固定為有機酸存於液胞、白天關氣孔釋放 CO₂ 行卡爾文循環（時間隔離）。"
          ],
          conceptBasis: "C4 空間隔離、CAM 時間隔離，皆為提高 RuBisCO 周圍 CO₂ 濃度以抑制光呼吸並節水。",
          optionAnalysis: {
            A: "錯誤。CAM 植物白天關閉氣孔防止水分散失，夜間才開啟氣孔吸收 CO₂。",
            B: "錯誤。所有光合植物皆具 RuBisCO，水稻效率低係因氣孔關閉時易發生光呼吸。",
            C: "錯誤。C4 與 CAM 只是在卡爾文循環前多了一道濃縮 CO₂ 的預固碳機制。",
            D: "正確。完整對照 C4 空間隔離與 CAM 時間隔離的生理意義。"
          }
        }
      }
    ],
    "b1-1-u3": [
      {
        id: "bio-b1-1-u3-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "以洋蔥根尖生長點製作細胞分裂玻片標本並於顯微鏡下隨機計數 500 個細胞，發現其中約 440 個處於間期，僅約 60 個呈現清晰的染色體分裂影像。造成此數量懸殊的最主要原因為何？",
        options: [
          { label: "A", text: "間期在整個細胞週期中所佔的時間比例最長" },
          { label: "B", text: "洋蔥根尖細胞只能進行減數分裂" },
          { label: "C", text: "染色體在分裂期會被染色劑破壞而無法看見" },
          { label: "D", text: "根尖細胞大多已停止分裂進入永久死亡狀態" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "隨機取樣觀察靜態切片時，各時期細胞數目比例正比於該時期在細胞週期中所佔的時間長短。",
            "間期（G1+S+G2）約佔細胞週期 90%，故視野中絕大多數細胞皆處於間期。"
          ],
          conceptBasis: "視野中各期細胞比例 ≈ 各期所佔時間比例。",
          optionAnalysis: {
            A: "正確。間期耗時最長，因此隨機定格時看到間期細胞的機率最高。",
            B: "錯誤。根尖生長點屬體細胞，僅進行有絲分裂。",
            C: "錯誤。分裂期染色體濃縮後反而最容易被染色觀察。",
            D: "錯誤。根尖分生組織是植物分裂最旺盛的區域。"
          }
        }
      },
      {
        id: "bio-b1-1-u3-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "秋水仙素可專一性抑制微管聚合，阻止紡錘絲形成。若將正在進行有絲分裂的二倍體植物細胞（2n = 14）以秋水仙素處理一個週期，則該細胞最可能出現下列哪一種變化？",
        options: [
          { label: "A", text: "DNA 無法在 S 期進行複製，細胞停滯於 G1 期" },
          { label: "B", text: "染色體複製且姊妹染色分體分開後無法拉向兩極，形成四倍體（4n = 28）細胞" },
          { label: "C", text: "細胞立即轉而進行減數分裂產生單倍體（n = 7）配子" },
          { label: "D", text: "細胞膜直接斷裂形成兩個無染色體的空細胞" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "秋水仙素不影響 S 期 DNA 複製，也不阻止中節解離，但因缺乏紡錘絲無法將分離的染色體拉向兩極及完成分裂。",
            "結果所有染色體滯留於同一個細胞核內，使染色體套數加倍為四倍體（4n = 28），此即人工誘導多倍體無籽作物（如三倍體西瓜親本）的常用技術。"
          ],
          conceptBasis: "秋水仙素抑制紡錘絲形成 → 染色體套數加倍（2n → 4n）。",
          optionAnalysis: {
            A: "錯誤。秋水仙素作用於微管（紡錘絲），不抑制 DNA 聚合酶。",
            B: "正確。複製後無法分離至兩子細胞，導致染色體套數倍增成 4n。",
            C: "錯誤。體細胞不會因缺乏紡錘絲而轉行減數分裂。",
            D: "錯誤。植物具細胞壁且未形成細胞板時不會平空切出空細胞。"
          }
        }
      },
      {
        id: "bio-b1-1-u3-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "圖表判讀",
        stem: "某研究團隊使用流式細胞儀測定一批正在旺盛分裂的人類體細胞之核 DNA 相對含量，發現數據呈現兩個明顯高峰：高峰甲位於 2C、高峰乙位於 4C，兩峰之間另有平緩分布區。下列判讀何者正確？",
        options: [
          { label: "A", text: "高峰甲（2C）全數為已經完成減數分裂的單倍體配子" },
          { label: "B", text: "高峰乙（4C）代表尚未開始複製 DNA 的 G1 期細胞" },
          { label: "C", text: "介於 2C 與 4C 之間的細胞正處於進行 DNA 複製的 S 期" },
          { label: "D", text: "高峰乙（4C）僅包含正在進行細胞質分裂的末期細胞" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "人類體細胞 G1 期核 DNA 為 2C（高峰甲）；S 期 DNA 正在逐步合成，故含量介於 2C~4C 之間。",
            "複製完成的 G2 期與尚未分裂完的 M 期（前、中、後期）核 DNA 皆為 4C（高峰乙）。"
          ],
          conceptBasis: "流式細胞儀 DNA 分布：2C = G1 期、2C~4C = S 期、4C = G2 + M 期。",
          optionAnalysis: {
            A: "錯誤。體細胞進行有絲分裂，2C 為正常二倍體 G1 期細胞。",
            B: "錯誤。G1 期為 2C，4C 為已完成複製的 G2 與 M 期。",
            C: "正確。DNA 含量從 2C 漸增至 4C 的過渡區即為 S 期。",
            D: "錯誤。G2 期以及 M 期前、中、後期皆落在 4C 高峰。"
          }
        }
      },
      {
        id: "bio-b1-1-u3-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "比較人類男性精子形成與女性卵子形成的減數分裂過程，下列敘述何者正確？",
        options: [
          { label: "A", text: "兩者每一個初級生殖母細胞最終皆會產生 4 個大小相等的功能配子" },
          { label: "B", text: "卵子形成過程不發生同源染色體聯會與互換" },
          { label: "C", text: "兩者皆需經過兩次 DNA 複製與兩次細胞分裂" },
          { label: "D", text: "女性初級卵母細胞行不均等細胞質分裂，最終僅產生 1 個大型卵子與退化極體" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "男性 1 個初級精母細胞經均等分裂形成 4 個功能精子。",
            "女性 1 個初級卵母細胞經兩次不均等細胞質分裂，將絕大部分細胞質與養分集中於 1 個成熟卵子，其餘為小型極體（隨後退化）。"
          ],
          conceptBasis: "卵子形成的不均等細胞質分裂可為早期胚胎發育保留充足養分與胞器。",
          optionAnalysis: {
            A: "錯誤。僅精子形成產生 4 個等大功能配子，卵子僅產 1 個功能卵。",
            B: "錯誤。精子與卵子的減數前期 I 皆會發生聯會與互換。",
            C: "錯誤。減數分裂皆僅進行 1 次 DNA 複製與 2 次細胞分裂。",
            D: "正確。符合女性卵子形成的不均等質分裂特徵。"
          }
        }
      },
      {
        id: "bio-b1-1-u3-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 非整倍體",
        stem: "[超綱延伸] 一名色覺正常的女性（XᴬXᵃ）與一名色覺正常的男性（XᴬY）結婚，卻生下一名「罹患紅綠色盲的克林菲特氏症（47, XXY）」男孩。該異常配子最可能源自何處？",
        options: [
          { label: "A", text: "父親減數分裂 I 發生 XY 無分離" },
          { label: "B", text: "母親減數分裂 II 發生 Xᵃ 姊妹染色分體無分離" },
          { label: "C", text: "母親減數分裂 I 發生 Xᴬ 與 Xᵃ 同源染色體無分離" },
          { label: "D", text: "父親減數分裂 II 發生 YY 無分離" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "男孩患紅綠色盲且為 XXY，故其基因型必為 XᵃXᵃY（因若有 Xᴬ 就會表現正常色覺）。",
            "父親僅有 Xᴬ 與 Y，故 Y 來自父親，兩條相同的 Xᵃ 必來自母親（XᴬXᵃ）。",
            "母親僅有一條 Xᵃ，唯有在減數分裂 II 時 Xᵃ 的兩條姊妹染色分體未分離，才能產生 XᵃXᵃ 卵子。"
          ],
          conceptBasis: "由基因型 XᵃXᵃ 反推「兩條相同對偶基因」必為 MII 姊妹染色分體無分離。",
          optionAnalysis: {
            A: "錯誤。父親 MI 無分離會給 XᴬY 精子，子代必為 XᴬX_Y，色覺正常。",
            B: "正確。母親 MII 發生 Xᵃ 姊妹染色分體無分離，產出 XᵃXᵃ 卵子與父 Y 結合為 XᵃXᵃY。",
            C: "錯誤。母親 MI 無分離會產出 XᴬXᵃ 卵子，子代為 XᴬXᵃY，色覺正常。",
            D: "錯誤。父親 MII 無分離產出 YY 精子，子代為 XYY 而非 XXY。"
          }
        }
      },
      {
        id: "bio-b1-1-u3-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 腫瘤生物學",
        stem: "[超綱延伸] 某些抗癌標靶藥物（如紫杉醇 Paclitaxel）會過度穩定微管結構、使紡錘絲無法解聚縮短。當癌細胞接觸此藥物後，最可能被阻滯在細胞週期的哪一個檢核點並走向凋亡？",
        options: [
          { label: "A", text: "G1 檢核點" },
          { label: "B", text: "S 期 DNA 複製起始點" },
          { label: "C", text: "M（紡錘體）檢核點" },
          { label: "D", text: "G0 靜止期" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "紫杉醇干擾微管動態解聚，使紡錘絲無法在有絲分裂中期至後期正常拉開姊妹染色分體。",
            "此異常會持續觸發「M（紡錘體）檢核點」，使癌細胞長期停滯於分裂中期最終啟動細胞凋亡。"
          ],
          conceptBasis: "M 檢核點監控紡錘絲動態與染色體著絲點張力，防止錯誤分離。",
          optionAnalysis: {
            A: "錯誤。G1 檢核點檢查細胞大小與環境生長因子，此時尚未形成紡錘絲。",
            B: "錯誤。S 期進行 DNA 複製，不依賴紡錘絲收縮。",
            C: "正確。微管無法解聚會鎖死 M 檢核點，阻止進入後期並誘發癌細胞凋亡。",
            D: "錯誤。癌細胞不會被動回到正常 G0 靜止期。"
          }
        }
      }
    ],
    "b1-2-u1": [
      {
        id: "bio-b1-2-u1-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "紫茉莉花色遺傳屬於不完全顯性（RR 紅花、Rr 粉紅花、rr 白花）。若園藝師將一株「粉紅花」與一株「白花」紫茉莉雜交，則子代花色表型比例為何？",
        options: [
          { label: "A", text: "粉紅花 : 白花 ＝ 1 : 1" },
          { label: "B", text: "紅花 : 粉紅花 : 白花 ＝ 1 : 2 : 1" },
          { label: "C", text: "全部為粉紅花" },
          { label: "D", text: "紅花 : 白花 ＝ 3 : 1" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "粉紅花（Rr）產生 1/2 R 與 1/2 r 配子；白花（rr）僅產生 r 配子。",
            "受精結果為 1/2 Rr（粉紅花）與 1/2 rr（白花），比例為 1 : 1。"
          ],
          conceptBasis: "不完全顯性仍嚴格遵守孟德爾分離律，基因型與表型一一對應。",
          optionAnalysis: {
            A: "正確。Rr × rr → 1 Rr（粉紅）: 1 rr（白）。",
            B: "錯誤。1 : 2 : 1 是 Rr × Rr（粉紅 × 粉紅）的結果。",
            C: "錯誤。全粉紅花是 RR × rr（紅 × 白）的結果。",
            D: "錯誤。3 : 1 為完全顯性異型合子自交比例。"
          }
        }
      },
      {
        id: "bio-b1-2-u1-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "人類的 ABO 血型（Iᴬ、Iᴮ、i）與 Rh 血型（R 對 r 為完全顯性）位於不同對體染色體上。若丈夫基因型為 IᴬiRr、妻子基因型為 IᴮiRr，兩人所生子女最多可能出現幾種不同的血型表型組合（同時計 ABO 與 Rh）？",
        options: [
          { label: "A", text: "4 種" },
          { label: "B", text: "6 種" },
          { label: "C", text: "12 種" },
          { label: "D", text: "8 種" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "ABO 血型：Iᴬi × Iᴮi 可產生 A、B、AB、O 共 4 種表型。",
            "Rh 血型：Rr × Rr 可產生 Rh⁺（R_）與 Rh⁻（rr）共 2 種表型。",
            "兩基因獨立分配，總表型種類 = 4 × 2 = 8 種。"
          ],
          conceptBasis: "獨立性狀之總表型數 ＝ 各性狀表型數相乘。",
          optionAnalysis: {
            A: "錯誤。4 種僅計算了 ABO 血型。",
            B: "錯誤。誤將 4 與 2 相加（4 + 2 = 6）。",
            C: "錯誤。12 種為基因型總數（4 種 ABO 基因型 × 3 種 Rh 基因型），非表型數。",
            D: "正確。4（ABO 表型）× 2（Rh 表型）＝ 8 種。"
          }
        }
      },
      {
        id: "bio-b1-2-u1-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "譜系分析",
        stem: "已知白化症為體染色體隱性遺傳（aa）。一對皆表現正常的夫妻，各自的兄弟姊妹中皆有一名白化症患者，且兩人的雙親均表現正常。請問這對正常夫妻生下第一胎即罹患白化症的機率為何？",
        options: [
          { label: "A", text: "1/4" },
          { label: "B", text: "1/9" },
          { label: "C", text: "1/16" },
          { label: "D", text: "2/9" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "雙方父母正常但生出白化症手足（aa），故雙方父母必皆為 Aa × Aa。",
            "夫妻兩人皆表現正常，因此各自為帶因者（Aa）的條件機率皆為 2/3。",
            "兩人皆為 Aa 且生出 aa 的總機率 = (2/3) × (2/3) × (1/4) = 4/36 = 1/9。"
          ],
          conceptBasis: "譜系條件機率：先求雙親各自帶因機率（2/3），再乘以 Aa × Aa 生 aa 之機率（1/4）。",
          optionAnalysis: {
            A: "錯誤。1/4 是假設夫妻「100% 確定」皆為 Aa 的機率，忽略了他們可能是 AA。",
            B: "正確。(2/3) × (2/3) × (1/4) = 1/9。",
            C: "錯誤。誤把夫妻帶因機率當成 1/2（1/2 × 1/2 × 1/4 = 1/16）。",
            D: "錯誤。分子誤乘 2。"
          }
        }
      },
      {
        id: "bio-b1-2-u1-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "關於人類粒線體遺傳疾病（如萊伯氏遺傳性視神經病變）的譜系特徵，下列敘述何者正確？",
        options: [
          { label: "A", text: "僅由父親透過精子傳給所有兒子" },
          { label: "B", text: "遵守孟德爾 3 : 1 顯隱性分離比例" },
          { label: "C", text: "呈現母系遺傳，患病母親所生之子女皆可能繼承突變粒線體，患病父親則不傳給子女" },
          { label: "D", text: "致病基因位於 X 染色體上，女性患者遠多於男性" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "受精時受精卵的細胞質與粒線體幾乎全數來自卵子，精子僅提供細胞核。",
            "因此粒線體 DNA 突變呈現「母系遺傳（細胞質遺傳）」，父親不會傳給下一代。"
          ],
          conceptBasis: "細胞質遺傳（粒線體與葉綠體 DNA）不遵守孟德爾核基因遺傳律，為母系遺傳。",
          optionAnalysis: {
            A: "錯誤。限父傳子為 Y 染色體連鎖遺傳特徵。",
            B: "錯誤。粒線體基因屬核外遺傳，不遵守孟德爾 3 : 1 分離律。",
            C: "正確。卵子提供受精卵絕大部分粒線體，故呈典型母系遺傳。",
            D: "錯誤。粒線體 DNA 位於粒線體基質內，非 X 染色體。"
          }
        }
      },
      {
        id: "bio-b1-2-u1-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 基因定位",
        stem: "[超綱延伸] 已知同一條染色體上三個連鎖基因 P、Q、R 兩兩之間的互換率（重組率）分別為：P–Q 為 12%、Q–R 為 7%、P–R 為 19%。則此三基因在染色體上的正確排列順序應為何？",
        options: [
          { label: "A", text: "P — Q — R" },
          { label: "B", text: "P — R — Q" },
          { label: "C", text: "Q — P — R" },
          { label: "D", text: "三基因位於不同染色體上，無法排序" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "基因圖距具加和性：12 cM (P–Q) + 7 cM (Q–R) = 19 cM (P–R)。",
            "距離最遠的 P 與 R 位於兩端，Q 位於 P 與 R 中間，順序為 P — Q — R（或 R — Q — P）。"
          ],
          conceptBasis: "三點定位原則：互換率最大之兩基因居兩端，其餘距離滿足線性加和。",
          optionAnalysis: {
            A: "正確。12 + 7 = 19，Q 居中。",
            B: "錯誤。若 R 居中，P–Q 距離應為 19 + 7 = 26% 或 19 − 7 = 12% 但與三組數據不符。",
            C: "錯誤。若 P 居中，Q–R 距離應為 12 + 19 = 31%。",
            D: "錯誤。三者互換率皆遠低於 50%，明確連鎖於同一條染色體上。"
          }
        }
      },
      {
        id: "bio-b1-2-u1-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 上位作用",
        stem: "[超綱延伸] 拉布拉多犬的毛色受兩對獨立基因控制：B 決定黑色、b 決定棕色；另一對基因 E 允許色素沉積於毛幹，但隱性純品系 ee 會完全阻斷色素沉積使毛色一律呈現「黃色」（隱性上位作用）。若兩隻雙異型合子黑狗（BbEe × BbEe）交配，子代黑、棕、黃三種毛色的理論比例為何？",
        options: [
          { label: "A", text: "9 黑 : 3 棕 : 3 黃 : 1 白" },
          { label: "B", text: "12 黑 : 3 棕 : 1 黃" },
          { label: "C", text: "9 黑 : 6 棕 : 1 黃" },
          { label: "D", text: "9 黑 : 3 棕 : 4 黃" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "BbEe × BbEe 標準雙性狀比例為：9 B_E_ : 3 bbE_ : 3 B_ee : 1 bbee。",
            "因 ee 遮蔽 B/b 表現，3 B_ee 與 1 bbee 皆表現為黃色（3 + 1 = 4）。",
            "故最終毛色比例為 9 黑色（B_E_）: 3 棕色（bbE_）: 4 黃色（__ee）。"
          ],
          conceptBasis: "隱性上位作用（Recessive epistasis）將經典 9:3:3:1 合併為 9:3:4。",
          optionAnalysis: {
            A: "錯誤。未將 B_ee 與 bbee 合併為黃色。",
            B: "錯誤。12:3:1 是「顯性上位作用」的變形比。",
            C: "錯誤。9:6:1 是互補或累加型雙基因變形比。",
            D: "正確。9 B_E_（黑）: 3 bbE_（棕）: 4 __ee（黃）。"
          }
        }
      }
    ],
    "b1-2-u2": [
      {
        id: "bio-b1-2-u2-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "深海熱泉古菌生活於近 100°C 的高溫環境，其雙股 DNA 仍不易受熱變性解開。相較於一般常溫細菌，該熱泉古菌 DNA 的鹼基組成最可能呈現哪項特徵？",
        options: [
          { label: "A", text: "A 與 T 的總比例遠高於 G 與 C" },
          { label: "B", text: "G 與 C 的總比例顯著較高，提供更多氫鍵穩定雙股" },
          { label: "C", text: "DNA 內部以尿嘧啶（U）完全取代胸腺嘧啶（T）" },
          { label: "D", text: "兩股之間改由肽鍵共價連接" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "雙股 DNA 中 A=T 間有 2 條氫鍵，而 G≡C 間有 3 條氫鍵。",
            "G+C 比例越高，單位長度的氫鍵數越多，解鏈溫度（Tm）越高，熱穩定性越佳。"
          ],
          conceptBasis: "G–C 配對具三條氫鍵，比 A–T 兩條氫鍵更具熱穩定性。",
          optionAnalysis: {
            A: "錯誤。A+T 比例高會降低雙股解鏈溫度，不利高溫穩定。",
            B: "正確。較高的 G+C 含量增加氫鍵密度與鹼基堆疊穩定度。",
            C: "錯誤。DNA 含 T 不含 U，U 為 RNA 特有鹼基。",
            D: "錯誤。雙股間以非共價氫鍵配對，肽鍵為蛋白質胺基酸間的鍵結。"
          }
        }
      },
      {
        id: "bio-b1-2-u2-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "已知鐮刀型紅血球貧血症係因血紅素 β 鏈基因中「單一鹼基對替換」，使 mRNA 第 6 個密碼子由 GAG（麩胺酸）變為 GUG（纈胺酸），導致紅血球在低氧下變形。這種突變屬於下列哪一種類型？",
        options: [
          { label: "A", text: "靜默突變（Silent mutation）" },
          { label: "B", text: "無義突變（Nonsense mutation）" },
          { label: "C", text: "錯義突變（Missense mutation）" },
          { label: "D", text: "移碼突變（Frameshift mutation）" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "單一鹼基替換使原編碼麩胺酸的密碼子變成另一種胺基酸（纈胺酸），稱為「錯義突變」。",
            "因未插入或缺失鹼基，不屬於移碼突變；亦未變成終止密碼子，非無義突變。"
          ],
          conceptBasis: "點突變三類：靜默（胺基酸不變）、錯義（胺基酸改變）、無義（提早變終止密碼子）。",
          optionAnalysis: {
            A: "錯誤。靜默突變受惠於密碼子簡併性，轉譯出的胺基酸不變。",
            B: "錯誤。無義突變會提前形成 UAA/UAG/UGA 終止密碼子截斷蛋白質。",
            C: "正確。單一鹼基替換導致對應胺基酸種類改變。",
            D: "錯誤。移碼突變由非 3 倍數的鹼基插入或缺失造成，會打亂後方所有閱讀框。"
          }
        }
      },
      {
        id: "bio-b1-2-u2-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "某一段雙股 DNA 分子中，僅分析其中「甲股」測得 (A + T) / (G + C) = 0.6。請問在互補的「乙股」以及「整條雙股 DNA」中，(A + T) / (G + C) 的比值分別為何？",
        options: [
          { label: "A", text: "乙股為 1/0.6，雙股為 1.0" },
          { label: "B", text: "乙股為 0.6，雙股為 1.2" },
          { label: "C", text: "乙股為 0.4，雙股為 0.5" },
          { label: "D", text: "乙股為 0.6，雙股亦為 0.6" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "因兩股互補（A₁=T₂、T₁=A₂、G₁=C₂、C₁=G₂），故甲股的 (A₁+T₁) 必等於乙股的 (T₂+A₂)，同理 (G₁+C₁) = (C₂+G₂)。",
            "因此乙股的 (A+T)/(G+C) 必與甲股完全相同（0.6），而兩股相加後的雙股總比值亦恆等於 0.6。"
          ],
          conceptBasis: "互補雙股中 (A+T)/(G+C) 在單股與雙股皆相等；但 (A+G)/(T+C) 兩股互為倒數、雙股恆為 1。",
          optionAnalysis: {
            A: "錯誤。互為倒數且雙股為 1.0 的是「嘌呤/嘧啶比 (A+G)/(T+C)」，非 (A+T)/(G+C)。",
            B: "錯誤。上下分子分母同增 2 倍，比值不變仍為 0.6。",
            C: "錯誤。誤用 1 − 0.6 計算。",
            D: "正確。互補配對使單股與雙股的 (A+T)/(G+C) 比值恆相等。"
          }
        }
      },
      {
        id: "bio-b1-2-u2-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "實驗判讀",
        stem: "法醫將犯罪現場採集到的微量 DNA 經 PCR 擴增與限制酶切割後進行瓊脂糖凝膠電泳分析。關於凝膠電泳分離 DNA 片段的原理，下列敘述何者正確？",
        options: [
          { label: "A", text: "DNA 磷酸骨架帶負電，通電後由負極向正極移動，且較短的片段移動較快" },
          { label: "B", text: "DNA 帶正電，通電後由正極向負極移動，且較長的片段移動較快" },
          { label: "C", text: "所有長度的 DNA 片段在電場中移動速率相同，僅靠螢光顏色區分" },
          { label: "D", text: "電泳過程中必須將凝膠加熱至 95°C 才能讓 DNA 移動" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "DNA 骨架上的磷酸基在中性緩衝液中解離帶負電，因此在直流電場中會向「正極」遷移。",
            "凝膠孔隙扮演分子篩角色，長度越短、分子量越小的 DNA 片段阻力越小，移動距離越遠。"
          ],
          conceptBasis: "凝膠電泳口訣：負電跑向正極，短跑得快（離點樣孔遠）、長跑得慢（離點樣孔近）。",
          optionAnalysis: {
            A: "正確。準確描述電荷方向與分子篩長度分離效應。",
            B: "錯誤。電荷方向與長短速率皆完全相反。",
            C: "錯誤。電泳的核心目的即為依片段長度分離出不同條帶。",
            D: "錯誤。95°C 會熔化瓊脂糖凝膠，室溫緩衝液中即可電泳。"
          }
        }
      },
      {
        id: "bio-b1-2-u2-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 基因工程",
        stem: "[超綱延伸] 若直接將人類染色體上的「胰島素原始基因 DNA」轉殖到大腸桿菌質體中，往往無法合成出具有正確胺基酸序列的胰島素蛋白，科學家因而改以「成熟 mRNA 反轉錄出的 cDNA」來轉殖。最主要原因為何？",
        options: [
          { label: "A", text: "大腸桿菌的遺傳密碼子表與人類完全不同" },
          { label: "B", text: "大腸桿菌缺乏核糖體無法轉譯人類 mRNA" },
          { label: "C", text: "人類原始基因不含起始密碼子 AUG" },
          { label: "D", text: "人類原始基因含有內含子（Intron），而原核大腸桿菌缺乏切除內含子的剪接機制" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "真核基因體 DNA 含有非編碼的內含子，轉錄後需經真核剪接體切除。",
            "原核大腸桿菌沒有剪接體，若直接轉殖真核基因組 DNA 會把內含子一併轉譯導致錯誤蛋白；使用成熟 mRNA 反轉錄的 cDNA 已不含內含子，才能在細菌中正確表現。"
          ],
          conceptBasis: "cDNA（互補 DNA）由成熟 mRNA 反轉錄製得，無內含子，適合原核宿主表現。",
          optionAnalysis: {
            A: "錯誤。遺傳密碼具有高度通用性，人類與細菌幾乎共用同一套密碼子表。",
            B: "錯誤。大腸桿菌具有 70S 核糖體可進行轉譯。",
            C: "錯誤。人類基因轉錄出的 mRNA 皆以 AUG 為起始密碼子。",
            D: "正確。原核生物無內含子剪接系統，故須改用無內含子的 cDNA。"
          }
        }
      },
      {
        id: "bio-b1-2-u2-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 複製機制",
        stem: "[超綱延伸] 關於 DNA 複製叉上「領先股（Leading strand）」與「延遲股（Lagging strand）」合成差異的敘述，下列何者正確？",
        options: [
          { label: "A", text: "兩股新鏈皆沿 5'→3' 方向延伸，但延遲股須背離複製叉分段合成岡崎片段再由連接酶接合" },
          { label: "B", text: "領先股沿 5'→3' 合成，延遲股則由 DNA 聚合酶直接沿 3'→5' 連續合成" },
          { label: "C", text: "領先股完全不需要 RNA 引子即可啟動合成" },
          { label: "D", text: "DNA 連接酶僅參與領先股的合成，不參與延遲股" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "DNA 聚合酶只能催化核苷酸加在 3'-OH 端（永遠沿 5'→3' 合成）。",
            "由於親代雙股反向平行，延遲股只能背離複製叉前進方向分段合成短小的岡崎片段，移除 RNA 引子補齊空隙後再由 DNA 連接酶接合。"
          ],
          conceptBasis: "雙股反向平行 ＋ DNA 聚合酶限 5'→3' 合成 ＝ 半不連續複製。",
          optionAnalysis: {
            A: "正確。完整闡述半不連續複製與岡崎片段接合機制。",
            B: "錯誤。自然界不存在能沿 3'→5' 方向聚合的 DNA 聚合酶。",
            C: "錯誤。領先股在起點處仍需要 1 段 RNA 引子啟動，只是之後連續延伸不需反覆加引子。",
            D: "錯誤。DNA 連接酶主要負責接合延遲股相鄰岡崎片段之間的缺口。"
          }
        }
      }
    ],
    "b1-2-u3": [
      {
        id: "bio-b1-2-u3-s1",
        difficulty: "basic",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "英國工業革命期間，煤煙使樹幹上的淺色地衣死亡、樹皮變黑，當地樺尺蛾族群中黑蛾比例由不到 5% 飆升至 95% 以上；近年環保法規改善空氣品質後，淺色蛾比例又逐漸回升。此案例最直接印證下列哪一概念？",
        options: [
          { label: "A", text: "煤煙直接將白蛾翅膀染黑並改變其體細胞基因" },
          { label: "B", text: "天擇方向隨環境改變而動態調整，篩選出具保護色優勢的個體" },
          { label: "C", text: "白蛾與黑蛾在數十年間已演化成兩個無法交配的新物種" },
          { label: "D", text: "遺傳漂變在工業區完全取代了天擇" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "工業黑化為定向天擇的經典實證：鳥類捕食者較易發現與樹皮對比明顯的蛾。",
            "樹皮變黑時黑蛾具保護色優勢；空氣改善樹皮恢復淺色時，天擇方向逆轉使淺色蛾重新佔優。"
          ],
          conceptBasis: "性狀是否「有利」取決於當下環境條件，環境改變會改變天擇方向。",
          optionAnalysis: {
            A: "錯誤。黑蛾由特定體色等位基因控制，非煤煙物理染色。",
            B: "正確。展現定向天擇隨環境背景改變而動態篩選族群等位基因頻率。",
            C: "錯誤。黑白樺尺蛾仍屬同一物種，彼此可自由交配產生可育後代。",
            D: "錯誤。此為強烈視覺捕食壓力主導的天擇，非隨機遺傳漂變。"
          }
        }
      },
      {
        id: "bio-b1-2-u3-s2",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "支序圖判讀",
        stem: "在脊椎動物的親緣關係樹（支序圖）中，已知鱷魚與鳥類共享一個較晚近的共同祖先，而龜類與蜥蜴則在更早的節點分出。根據現代支序分類學原則，下列推論何者正確？",
        options: [
          { label: "A", text: "鱷魚與蜥蜴皆具鱗片且為外溫動物，故鱷魚與蜥蜴親緣比與鳥類更近" },
          { label: "B", text: "傳統爬蟲類（不含鳥類）是一個包含共同祖先與其所有後代的單系群" },
          { label: "C", text: "鱷魚與鳥類的親緣關係，比鱷魚與蜥蜴或龜類更為接近" },
          { label: "D", text: "鳥類是由現代鱷魚直接演化而來" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "親緣遠近完全取決於「最近共同祖先的分歧早晚」。",
            "鱷魚與鳥類共享較晚近的共同祖先（主龍類），故鱷魚與鳥類親緣比與蜥蜴更近；傳統爬蟲類因排除了鳥類而屬於並系群，非單系群。"
          ],
          conceptBasis: "支序分類以最近共同祖先判定親緣；現生物種皆位於分枝末端，無「誰由誰直接演化」關係。",
          optionAnalysis: {
            A: "錯誤。鱗片與外溫為共有祖徵，不能推翻較晚近共祖的支序證據。",
            B: "錯誤。不包含鳥類的傳統爬蟲類遺漏部分後代，屬並系群而非單系群。",
            C: "正確。共祖節點越晚近，親緣關係越密切。",
            D: "錯誤。鳥類與現代鱷魚是共享古代共同祖先的「姊妹群」，鳥類並非由現代鱷魚演化而來。"
          }
        }
      },
      {
        id: "bio-b1-2-u3-s3",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "保育素養",
        stem: "臺灣在農業與生態保育上積極防範「福壽螺、小花蔓澤蘭、綠鬣蜥」等外來入侵種。外來入侵種在引入地常造成嚴重生態浩劫的最主要原因為何？",
        options: [
          { label: "A", text: "外來入侵種的基因突變速率必然高於本土種百倍" },
          { label: "B", text: "外來入侵種能與所有本土種雜交產生不育後代" },
          { label: "C", text: "外來入侵種會立即使當地氣候產生劇烈暖化" },
          { label: "D", text: "在新環境中缺乏原生地的天敵與病原體制衡，且繁殖力強、競爭排除本土物種" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "外來種進入新棲地後，往往脫離原生地共同演化的專一性天敵、寄生蟲與競爭者（天敵釋放假說）。",
            "憑藉高繁殖力與廣泛耐受度快速擴張，搶占資源或捕食本土種，導致物種多樣性銳減。"
          ],
          conceptBasis: "外來入侵種威脅主因：缺乏天敵制衡 ＋ 強大繁殖與資源競爭力。",
          optionAnalysis: {
            A: "錯誤。其危害主因為生態制衡失調，非突變率較高。",
            B: "錯誤。不同物種間存有生殖隔離，多數無法與本土種雜交。",
            C: "錯誤。入侵種直接衝擊食物網與棲地，非直接改變全球氣候。",
            D: "正確。缺乏天敵與高度競爭力是入侵種席捲生態系的核心機制。"
          }
        }
      },
      {
        id: "bio-b1-2-u3-s4",
        difficulty: "standard",
        isExtended: false,
        questionType: "literacy",
        sourceTag: "學測素養",
        stem: "達爾文在加拉巴哥群島觀察到 14 種喙形各異的達爾文雀（有的厚短適合咬碎硬種子，有的細長適合探捕昆蟲），分子證據顯示牠們皆源自南美洲大陸的單一祖先雀鳥。這種由單一祖先快速分化適應多種生態區位的演化模式稱為下列何者？",
        options: [
          { label: "A", text: "輻射適應（Adaptive radiation）" },
          { label: "B", text: "趨同演化（Convergent evolution）" },
          { label: "C", text: "穩定天擇（Stabilizing selection）" },
          { label: "D", text: "基因水平轉移（Horizontal gene transfer）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "單一祖先進入具多種空缺生態區位的新環境（如孤立群島），經異域隔離與不同食物來源的天擇，迅速分化為多個形態與生態位各異的物種。",
            "此種大規模趨異演化現象即稱為「輻射適應」。"
          ],
          conceptBasis: "輻射適應：單一祖先 → 多樣空缺生態位 → 快速分化出多個特化物種。",
          optionAnalysis: {
            A: "正確。加拉巴哥達爾文雀是輻射適應最經典的教科書範例。",
            B: "錯誤。趨同演化指不同祖先演化出相似特徵。",
            C: "錯誤。穩定天擇會維持單一中間形態，不會分化出多種喙形。",
            D: "錯誤。基因水平轉移常見於原核生物間質體交換，非雀鳥喙形分化主因。"
          }
        }
      },
      {
        id: "bio-b1-2-u3-s5",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 族群遺傳",
        stem: "[超綱延伸] 獵豹在距今約一萬年前曾因氣候劇變與過度獵捕導致族群數量一度銳減至僅存數十隻，雖然近代族群數量略有回升，但基因檢測發現全球獵豹的遺傳多樣性極度低落（甚至個體間皮膚移植幾乎不發生排斥）。此現象在族群遺傳學上最貼切稱為下列何者？",
        options: [
          { label: "A", text: "基因流（Gene flow）" },
          { label: "B", text: "瓶頸效應（Bottleneck effect）" },
          { label: "C", text: "分裂天擇（Disruptive selection）" },
          { label: "D", text: "同域種化（Sympatric speciation）" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "族群遭受災難性銳減後，僅存少數倖存者隨機攜帶原族群的一小部分等位基因，造成大量基因流失。",
            "即便日後族群數量恢復，遺傳多樣性仍長期極度低落，此即「瓶頸效應（遺傳漂變特例）」。"
          ],
          conceptBasis: "瓶頸效應：原大族群遭災難驟減 → 隨機基因流失 → 遺傳多樣性長期低下。",
          optionAnalysis: {
            A: "錯誤。基因流是族群間遷徙交流，會「增加」而非降低遺傳多樣性。",
            B: "正確。獵豹與北象鼻海豹皆為瓶頸效應的經典保育實例。",
            C: "錯誤。分裂天擇會保留兩端極端表型，維持較高多樣性。",
            D: "錯誤。獵豹仍為單一物種，未發生同域種化。"
          }
        }
      },
      {
        id: "bio-b1-2-u3-s6",
        difficulty: "advanced",
        isExtended: true,
        questionType: "literacy",
        sourceTag: "[超綱延伸] 同域種化",
        stem: "[超綱延伸] 現代麵包小麥（六倍體，6n = 42）係由不同野草親本在自然雜交後發生染色體未減半（多倍體化）而迅速形成的新物種，能自交結實卻無法與原二倍體親本產生可育後代。此種不須地理隔離即可立即建立生殖隔離的新物種形成方式屬於下列何者？",
        options: [
          { label: "A", text: "異域種化（Allopatric speciation）" },
          { label: "B", text: "創始者效應（Founder effect）" },
          { label: "C", text: "多倍體化引發的同域種化（Sympatric speciation）" },
          { label: "D", text: "行為隔離主導的性擇" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "植物在減數分裂異常時易產生未減數配子，受精形成多倍體（如四倍體、六倍體）。",
            "多倍體與原二倍體雜交會生出奇數倍（如三倍體）不育雜種，在同一棲地內「一步到位」形成生殖隔離，稱為同域種化。"
          ],
          conceptBasis: "多倍體化是植物界最常見的同域種化機制。",
          optionAnalysis: {
            A: "錯誤。異域種化需要山脈、海洋等地理障礙長期阻隔。",
            B: "錯誤。創始者效應是少數個體遷至新地建立新族群的遺傳漂變。",
            C: "正確。染色體倍增在同一棲地內瞬間造成與親本的生殖隔離，屬同域種化。",
            D: "錯誤。植物不具備動物的求偶行為隔離。"
          }
        }
      }
    ]
  };

  var generators = [
    // ==================== b1-1-u1 (3 generators) ====================
    {
      templateId: "bio-b1-1-u1-gen1",
      unitId: "b1-1-u1",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var modes = [
          { isRow: true, m1: 100, m2: 400, k: 4, n1: 16 },
          { isRow: false, m1: 100, m2: 200, k: 2, n1: 32 },
          { isRow: true, m1: 100, m2: 500, k: 5, n1: 25 },
          { isRow: false, m1: 100, m2: 400, k: 4, n1: 64 },
          { isRow: true, m1: 40, m2: 160, k: 4, n1: 24 },
          { isRow: false, m1: 100, m2: 300, k: 3, n1: 54 },
          { isRow: true, m1: 100, m2: 200, k: 2, n1: 18 },
          { isRow: false, m1: 50, m2: 200, k: 4, n1: 80 }
        ];
        var p = modes[(v + s) % modes.length];
        var ans = p.isRow ? p.n1 / p.k : p.n1 / (p.k * p.k);
        var wrong1 = p.isRow ? p.n1 / (p.k * p.k) : p.n1 / p.k;
        var wrong2 = p.n1 * p.k;
        var wrong3 = ans * 2;
        if (wrong1 === ans || wrong1 < 1) wrong1 = ans + p.k;
        if (wrong3 === wrong1) wrong3 = ans + 3;
        var stem = p.isRow
          ? "使用複式顯微鏡於 " + p.m1 + "× 下觀察洋蔥表皮細胞，發現沿著視野直徑「單排」恰好排列 " + p.n1 + " 個等大細胞。若直接切換至 " + p.m2 + "× 高倍物鏡，同一排約可見幾個完整細胞？"
          : "使用複式顯微鏡於 " + p.m1 + "× 下觀察均勻鋪滿整個圓形視野的單層細胞，共數得 " + p.n1 + " 個細胞。若直接切換至 " + p.m2 + "× 高倍物鏡，整個視野中約可見幾個細胞？";
        return assembleQuestion({
          templateId: "bio-b1-1-u1-gen1",
          unitId: "b1-1-u1",
          genIndex: 0,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem: stem,
          correct: {
            text: fmt(ans, 0) + " 個",
            reason: p.isRow
              ? "倍率增為 " + p.k + " 倍，單排細胞數與倍率成反比：" + p.n1 + " ÷ " + p.k + " = " + fmt(ans, 0) + " 個。"
              : "倍率增為 " + p.k + " 倍，視野面積與倍率平方成反比：" + p.n1 + " ÷ " + p.k + "² = " + fmt(ans, 0) + " 個。"
          },
          distractors: [
            {
              text: fmt(wrong1, 0) + " 個",
              reason: p.isRow
                ? "混淆了單排（一維除以 k）與全視野面積（二維除以 k²）的換算關係。"
                : "誤把全視野面積當成一維單排計算，僅除以倍率 " + p.k + " 而非 " + p.k + "²。"
            },
            {
              text: fmt(wrong2, 0) + " 個",
              reason: "放大倍率提高時視野會變小，看到的細胞數量應減少而非乘以 " + p.k + "。"
            },
            {
              text: fmt(wrong3, 0) + " 個",
              reason: "未正確計算前後放大倍率比值 " + p.k + " 倍。"
            }
          ],
          steps: [
            "計算放大倍率比：k = " + p.m2 + " ÷ " + p.m1 + " = " + p.k + " 倍。",
            p.isRow
              ? "單排排列屬一維長度，細胞數 = " + p.n1 + " ÷ " + p.k + " = " + fmt(ans, 0) + " 個。"
              : "鋪滿圓形視野屬二維面積，細胞數 = " + p.n1 + " ÷ " + p.k + "² = " + fmt(ans, 0) + " 個。"
          ],
          conceptBasis: "複式顯微鏡放大倍率變為 k 倍時，視野直徑縮為 1/k、視野面積縮為 1/k²。"
        });
      }
    },
    {
      templateId: "bio-b1-1-u1-gen2",
      unitId: "b1-1-u1",
      difficulty: "advanced",
      isExtended: true,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { m1: 100, obj: 12, eye: 10, m2: 400, cells: 20 },
          { m1: 100, obj: 16, eye: 10, m2: 400, cells: 15 },
          { m1: 100, obj: 18, eye: 15, m2: 400, cells: 24 },
          { m1: 100, obj: 20, eye: 25, m2: 200, cells: 15 },
          { m1: 100, obj: 24, eye: 20, m2: 400, cells: 18 },
          { m1: 100, obj: 30, eye: 20, m2: 400, cells: 12 },
          { m1: 100, obj: 15, eye: 10, m2: 200, cells: 16 },
          { m1: 100, obj: 28, eye: 20, m2: 400, cells: 20 }
        ];
        var p = sets[(v + s) % sets.length];
        var k = p.m2 / p.m1;
        var unit1 = (p.obj * 10) / p.eye;
        var unit2 = unit1 / k;
        var ans = unit2 * p.cells;
        var wNoScale = unit1 * p.cells;
        var wHalf = ans / 2;
        var wDouble = k === 2 ? ans * 4 : ans * 2;
        return assembleQuestion({
          templateId: "bio-b1-1-u1-gen2",
          unitId: "b1-1-u1",
          genIndex: 1,
          variantIndex: v,
          seedOffset: s,
          difficulty: "advanced",
          isExtended: true,
          stem:
            "[超綱延伸] 在 " + p.m1 + "× 顯微鏡下校準測微器，發現目鏡測微器 " + p.eye + " 小格恰好與物鏡測微器 " + p.obj + " 小格（每小格 10 μm）重疊對齊。改用 " + p.m2 + "× 觀察某原生生物時，測得其體長占目鏡測微器 " + p.cells + " 小格，該生物實際體長為多少 μm？",
          correct: {
            text: fmt(ans, 1) + " μm",
            reason: p.m1 + "× 每格 " + fmt(unit1, 1) + " μm，切換至 " + p.m2 + "× 後每格為 " + fmt(unit2, 2) + " μm，乘以 " + p.cells + " 格得 " + fmt(ans, 1) + " μm。"
          },
          distractors: [
            {
              text: fmt(wNoScale, 1) + " μm",
              reason: "直接以 " + p.m1 + "× 的每格長度 " + fmt(unit1, 1) + " μm 乘以 " + p.cells + "，忘記依高倍倍率換算。"
            },
            {
              text: fmt(wDouble, 1) + " μm",
              reason: "倍率換算時少除以 2，導致高估細胞實際長度一倍。"
            },
            {
              text: fmt(wHalf, 1) + " μm",
              reason: "多除以 2，導致低估細胞實際長度。"
            }
          ],
          steps: [
            p.m1 + "× 時目鏡每小格實際長度 = (" + p.obj + " × 10 μm) ÷ " + p.eye + " = " + fmt(unit1, 1) + " μm。",
            "倍率提高為 " + k + " 倍（" + p.m2 + "×），目鏡每小格長度縮為 " + fmt(unit1, 1) + " ÷ " + k + " = " + fmt(unit2, 2) + " μm。",
            "生物實際體長 = " + p.cells + " × " + fmt(unit2, 2) + " = " + fmt(ans, 1) + " μm。"
          ],
          conceptBasis: "物鏡測微器每小格恆為 10 μm；目鏡測微器每小格代表長度與總放大倍率成反比。"
        });
      }
    },
    {
      templateId: "bio-b1-1-u1-gen3",
      unitId: "b1-1-u1",
      difficulty: "advanced",
      isExtended: true,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { psiS: -0.9, psiP: 0.3, extS: -0.2 },
          { psiS: -1.0, psiP: 0.2, extS: -0.3 },
          { psiS: -0.8, psiP: 0.2, extS: -0.1 },
          { psiS: -1.2, psiP: 0.4, extS: -0.2 },
          { psiS: -0.7, psiP: 0.1, extS: -0.2 },
          { psiS: -1.1, psiP: 0.3, extS: -0.4 },
          { psiS: -0.9, psiP: 0.2, extS: -0.1 },
          { psiS: -1.3, psiP: 0.5, extS: -0.3 }
        ];
        var p = sets[(v + s) % sets.length];
        var initPsi = Number((p.psiS + p.psiP).toFixed(1));
        var eqP = Number((p.extS - p.psiS).toFixed(1));
        var w1 = Number(Math.abs(p.psiS).toFixed(1));
        var w2 = Number((eqP - p.psiP).toFixed(1));
        var w3 = Number(Math.abs(initPsi).toFixed(1));
        if (w2 === eqP || w2 <= 0) w2 = Number((eqP + 0.3).toFixed(1));
        if (w3 === w2 || w3 === eqP) w3 = Number((eqP + 0.5).toFixed(1));
        if (w1 === w3 || w1 === w2) w1 = Number((w1 + 0.2).toFixed(1));
        return assembleQuestion({
          templateId: "bio-b1-1-u1-gen3",
          unitId: "b1-1-u1",
          genIndex: 2,
          variantIndex: v,
          seedOffset: s,
          difficulty: "advanced",
          isExtended: true,
          stem:
            "[超綱延伸] 某植物細胞初始溶質勢 Ψs = " + fmt(p.psiS, 1) + " MPa、壓力勢 Ψp = +" + fmt(p.psiP, 1) + " MPa。將其浸入開放容器之蔗糖溶液（Ψs = " + fmt(p.extS, 1) + " MPa、Ψp = 0）中直到滲透動態平衡（假設細胞 Ψs 變化極小可忽略），平衡時細胞的壓力勢 Ψp 為多少 MPa？",
          correct: {
            text: "+" + fmt(eqP, 1) + " MPa",
            reason: "平衡時細胞總水勢 Ψ = 外液水勢 " + fmt(p.extS, 1) + " MPa，故 Ψp = " + fmt(p.extS, 1) + " − (" + fmt(p.psiS, 1) + ") = +" + fmt(eqP, 1) + " MPa。"
          },
          distractors: [
            {
              text: "+" + fmt(w1, 1) + " MPa",
              reason: "誤將外界溶液當作純水（Ψ = 0）計算，忽略了外液溶質勢 " + fmt(p.extS, 1) + " MPa。"
            },
            {
              text: "+" + fmt(w2, 1) + " MPa",
              reason: "僅計算壓力勢的變化量（ΔΨp），並非平衡後的最終壓力勢。"
            },
            {
              text: "+" + fmt(w3, 1) + " MPa",
              reason: "誤把初始細胞總水勢的絕對值當成最終壓力勢。"
            }
          ],
          steps: [
            "初始細胞水勢 Ψ細胞 = " + fmt(p.psiS, 1) + " + " + fmt(p.psiP, 1) + " = " + fmt(initPsi, 1) + " MPa，低於外液（" + fmt(p.extS, 1) + " MPa），水分子淨流入。",
            "達滲透平衡時 Ψ細胞 = Ψ外液 = " + fmt(p.extS, 1) + " MPa。",
            "代入 Ψs + Ψp = " + fmt(p.extS, 1) + " ⇒ " + fmt(p.psiS, 1) + " + Ψp = " + fmt(p.extS, 1) + " ⇒ Ψp = +" + fmt(eqP, 1) + " MPa。"
          ],
          conceptBasis: "水勢公式 Ψ = Ψs + Ψp，達滲透平衡時細胞水勢與外界溶液水勢相等。"
        });
      }
    },

    // ==================== b1-1-u2 (3 generators) ====================
    {
      templateId: "bio-b1-1-u2-gen1",
      unitId: "b1-1-u2",
      difficulty: "basic",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { aero: 2, ferm: 3 },
          { aero: 3, ferm: 4 },
          { aero: 1, ferm: 5 },
          { aero: 4, ferm: 3 },
          { aero: 2, ferm: 5 },
          { aero: 3, ferm: 2 },
          { aero: 5, ferm: 3 },
          { aero: 4, ferm: 5 }
        ];
        var p = sets[(v + s) % sets.length];
        var co2 = p.aero * 6 + p.ferm * 2;
        var w1 = p.aero * 6;
        var w2 = (p.aero + p.ferm) * 6;
        var w3 = (p.aero + p.ferm) * 2;
        return assembleQuestion({
          templateId: "bio-b1-1-u2-gen1",
          unitId: "b1-1-u2",
          genIndex: 3,
          variantIndex: v,
          seedOffset: s,
          difficulty: "basic",
          isExtended: false,
          stem:
            "某酵母菌培養液在特定條件下，有 " + p.aero + " 莫耳葡萄糖進行完全有氧呼吸，同時另有 " + p.ferm + " 莫耳葡萄糖進行酒精發酵。請問此過程總共會釋放出多少莫耳的 CO₂？",
          correct: {
            text: co2 + " 莫耳",
            reason: "有氧呼吸產 " + p.aero + "×6 = " + (p.aero * 6) + " mol，酒精發酵產 " + p.ferm + "×2 = " + (p.ferm * 2) + " mol，合計 " + co2 + " 莫耳。"
          },
          distractors: [
            {
              text: w1 + " 莫耳",
              reason: "誤以為酒精發酵與乳酸發酵一樣不產生 CO₂，漏計發酵釋放的 " + (p.ferm * 2) + " 莫耳。"
            },
            {
              text: w2 + " 莫耳",
              reason: "誤將所有 " + (p.aero + p.ferm) + " 莫耳葡萄糖全數以有氧呼吸 6 CO₂ 計算。"
            },
            {
              text: w3 + " 莫耳",
              reason: "誤將所有葡萄糖皆以每莫耳產 2 CO₂ 計算。"
            }
          ],
          steps: [
            "1 mol 葡萄糖完全有氧呼吸釋放 6 mol CO₂：" + p.aero + " × 6 = " + (p.aero * 6) + " mol。",
            "1 mol 葡萄糖酒精發酵釋放 2 mol CO₂：" + p.ferm + " × 2 = " + (p.ferm * 2) + " mol。",
            "總 CO₂ 釋放量 = " + (p.aero * 6) + " + " + (p.ferm * 2) + " = " + co2 + " mol。"
          ],
          conceptBasis: "有氧呼吸每分子葡萄糖產 6 CO₂；酵母菌酒精發酵每分子葡萄糖產 2 CO₂。"
        });
      }
    },
    {
      templateId: "bio-b1-1-u2-gen2",
      unitId: "b1-1-u2",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { resp: 12, net: 40, hrs: 2 },
          { resp: 15, net: 45, hrs: 3 },
          { resp: 10, net: 50, hrs: 2 },
          { resp: 18, net: 42, hrs: 4 },
          { resp: 14, net: 34, hrs: 3 },
          { resp: 20, net: 55, hrs: 2 },
          { resp: 16, net: 48, hrs: 3 },
          { resp: 22, net: 38, hrs: 2 }
        ];
        var p = sets[(v + s) % sets.length];
        var grossPerHr = p.net + p.resp;
        var ans = grossPerHr * p.hrs;
        var wNet = p.net * p.hrs;
        var wSub = (p.net - p.resp) * p.hrs;
        var wOneHr = grossPerHr;
        return assembleQuestion({
          templateId: "bio-b1-1-u2-gen2",
          unitId: "b1-1-u2",
          genIndex: 4,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "在恆溫密閉裝置中測定水蘊草的氣體交換：完全黑暗時每小時消耗 O₂ " + p.resp + " mg；改以適宜強光照射時，每小時測得外界淨增加 O₂ " + p.net + " mg（假設光照下呼吸速率不變）。連續強光照射 " + p.hrs + " 小時，該水蘊草「總光合作用」共產生多少 mg 的 O₂？",
          correct: {
            text: ans + " mg",
            reason: "每小時總光合產氧 = " + p.net + " + " + p.resp + " = " + grossPerHr + " mg，" + p.hrs + " 小時共產 " + ans + " mg。"
          },
          distractors: [
            {
              text: wNet + " mg",
              reason: "僅計算淨光合作用釋放到外界的氧氣量，忽略植物自身呼吸消耗掉的氧氣。"
            },
            {
              text: wSub + " mg",
              reason: "誤將淨光合減去呼吸速率計算。"
            },
            {
              text: wOneHr + " mg",
              reason: "僅計算 1 小時的總光合產氧量，忘記乘以照射時間 " + p.hrs + " 小時。"
            }
          ],
          steps: [
            "黑暗耗氧即為細胞呼吸速率 = " + p.resp + " mg/h。",
            "光照下每小時總光合產氧速率 = 淨光合產氧 + 呼吸耗氧 = " + p.net + " + " + p.resp + " = " + grossPerHr + " mg/h。",
            "照射 " + p.hrs + " 小時總產氧量 = " + grossPerHr + " × " + p.hrs + " = " + ans + " mg。"
          ],
          conceptBasis: "總光合速率 ＝ 淨光合速率 ＋ 細胞呼吸速率。"
        });
      }
    },
    {
      templateId: "bio-b1-1-u2-gen3",
      unitId: "b1-1-u2",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { aeroG: 1, fermG: 3 },
          { aeroG: 1, fermG: 2 },
          { aeroG: 2, fermG: 3 },
          { aeroG: 1, fermG: 4 },
          { aeroG: 3, fermG: 2 },
          { aeroG: 2, fermG: 5 },
          { aeroG: 3, fermG: 4 },
          { aeroG: 1, fermG: 5 }
        ];
        var p = sets[(v + s) % sets.length];
        var o2 = p.aeroG * 6;
        var co2 = p.aeroG * 6 + p.fermG * 2;
        var gAns = gcd(p.aeroG, p.fermG);
        var rA = p.aeroG / gAns;
        var rF = p.fermG / gAns;
        var ansTxt = rA + " : " + rF;
        var wRev = rF + " : " + rA;
        var gCo2 = gcd(o2, co2 - o2);
        var wCo2Ratio = (o2 / gCo2) + " : " + ((co2 - o2) / gCo2);
        var wGasRatio = (o2 / gcd(o2, co2)) + " : " + (co2 / gcd(o2, co2));
        if (wCo2Ratio === ansTxt || wCo2Ratio === wRev) wCo2Ratio = (rA + 1) + " : " + (rF + 2);
        if (wGasRatio === ansTxt || wGasRatio === wRev || wGasRatio === wCo2Ratio) wGasRatio = (rA + 2) + " : " + rF;
        return assembleQuestion({
          templateId: "bio-b1-1-u2-gen3",
          unitId: "b1-1-u2",
          genIndex: 5,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "某酵母菌族群在微氧環境中同時進行有氧呼吸與酒精發酵，一段時間內共消耗 " + o2 + " 莫耳 O₂，並釋放出 " + co2 + " 莫耳 CO₂。請問酵母菌「有氧呼吸消耗的葡萄糖」與「酒精發酵消耗的葡萄糖」莫耳數比為何？",
          correct: {
            text: ansTxt,
            reason: "有氧耗葡萄糖 " + o2 + "÷6 = " + p.aeroG + " mol；發酵產 CO₂ " + (co2 - o2) + " mol 對應發酵耗葡萄糖 " + (co2 - o2) + "÷2 = " + p.fermG + " mol，比值為 " + ansTxt + "。"
          },
          distractors: [
            {
              text: wRev,
              reason: "將有氧呼吸與酒精發酵的葡萄糖消耗順序顛倒。"
            },
            {
              text: wCo2Ratio,
              reason: "直接以兩途徑釋放的 CO₂ 莫耳數比作答，忘記分別除以 6 與 2 換算回葡萄糖莫耳數。"
            },
            {
              text: wGasRatio,
              reason: "誤將消耗 O₂ 與總釋放 CO₂ 的氣體比當成葡萄糖消耗比。"
            }
          ],
          steps: [
            "有氧呼吸耗 O₂ = 產 CO₂ = " + o2 + " mol，故有氧消耗葡萄糖 = " + o2 + " ÷ 6 = " + p.aeroG + " mol。",
            "酒精發酵釋放 CO₂ = " + co2 + " − " + o2 + " = " + (co2 - o2) + " mol，故發酵消耗葡萄糖 = " + (co2 - o2) + " ÷ 2 = " + p.fermG + " mol。",
            "兩者消耗葡萄糖莫耳數比 = " + p.aeroG + " : " + p.fermG + " = " + ansTxt + "。"
          ],
          conceptBasis: "有氧呼吸耗 6 O₂ 產 6 CO₂；酒精發酵不耗 O₂ 產 2 CO₂，差值即發酵產 CO₂。"
        });
      }
    },

    // ==================== b1-1-u3 (3 generators) ====================
    {
      templateId: "bio-b1-1-u3-gen1",
      unitId: "b1-1-u3",
      difficulty: "basic",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { twoN: 12, stage: "減數中期 I", chr: 12, ctd: 24, dna: "4C" },
          { twoN: 16, stage: "減數中期 II", chr: 8, ctd: 16, dna: "2C" },
          { twoN: 20, stage: "減數中期 I", chr: 20, ctd: 40, dna: "4C" },
          { twoN: 24, stage: "減數中期 II", chr: 12, ctd: 24, dna: "2C" },
          { twoN: 14, stage: "減數中期 I", chr: 14, ctd: 28, dna: "4C" },
          { twoN: 18, stage: "減數中期 II", chr: 9, ctd: 18, dna: "2C" },
          { twoN: 28, stage: "減數中期 I", chr: 28, ctd: 56, dna: "4C" },
          { twoN: 32, stage: "減數中期 II", chr: 16, ctd: 32, dna: "2C" }
        ];
        var p = sets[(v + s) % sets.length];
        var isM1 = p.stage === "減數中期 I";
        var ansTxt = p.chr + " 條染色體、" + p.ctd + " 條染色分體、" + p.dna;
        var w1 = (isM1 ? p.twoN / 2 : p.twoN) + " 條染色體、" + (isM1 ? p.twoN : p.twoN * 2) + " 條染色分體、" + (isM1 ? "2C" : "4C");
        var w2 = p.ctd + " 條染色體、" + p.ctd + " 條染色分體、" + p.dna;
        var w3 = p.chr + " 條染色體、" + p.chr + " 條染色分體、" + (isM1 ? "2C" : "1C");
        return assembleQuestion({
          templateId: "bio-b1-1-u3-gen1",
          unitId: "b1-1-u3",
          genIndex: 6,
          variantIndex: v,
          seedOffset: s,
          difficulty: "basic",
          isExtended: false,
          stem:
            "某二倍體動物的體細胞（G1 期）具有 2n = " + p.twoN + " 條染色體、核 DNA 含量為 2C。請問其精母細胞進行減數分裂至「" + p.stage + "」時，單一細胞內的染色體數、姊妹染色分體數與核 DNA 含量依序為何？",
          correct: {
            text: ansTxt,
            reason: isM1
              ? "減數中期 I 已完成 S 期複製（4C）且同源尚未分離，故維持 " + p.chr + " 條染色體與 " + p.ctd + " 條染色分體。"
              : "減數中期 II 已完成減數 I 同源分離（套數減半為 n = " + p.chr + "、DNA 降至 2C），但姊妹染色分體尚未分開，含 " + p.ctd + " 條分體。"
          },
          distractors: [
            {
              text: w1,
              reason: isM1 ? "混淆為減數中期 II 的數值。" : "混淆為減數中期 I 的數值。"
            },
            {
              text: w2,
              reason: "誤將姊妹染色分體總數當作染色體條數（染色體數應依中節數計算）。"
            },
            {
              text: w3,
              reason: "忽略此時每條染色體仍由兩條姊妹染色分體組成。"
            }
          ],
          steps: [
            "G1 期為 2n = " + p.twoN + "、2C；經 S 期複製後變為 2n = " + p.twoN + "、" + (p.twoN * 2) + " 條分體、4C。",
            isM1
              ? "減數中期 I 尚未發生細胞分裂，故仍為 " + p.chr + " 條染色體、" + p.ctd + " 條分體、4C。"
              : "減數 I 結束後減半，故減數中期 II 為 " + p.chr + " 條染色體、" + p.ctd + " 條分體、2C。"
          ],
          conceptBasis: "減數中期 I：(2n, 4n 分體, 4C)；減數中期 II：(n, 2n 分體, 2C)；配子：(n, 0 姊妹分體, 1C)。"
        });
      }
    },
    {
      templateId: "bio-b1-1-u3-gen2",
      unitId: "b1-1-u3",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var nVals = [3, 5, 6, 7, 8, 9, 10, 11];
        var n = nVals[(v + s) % nVals.length];
        var twoN = n * 2;
        var ans = Math.pow(2, n);
        var w1 = twoN;
        var w2 = Math.pow(2, n - 1);
        var w3 = Math.pow(2, n + 1);
        return assembleQuestion({
          templateId: "bio-b1-1-u3-gen2",
          unitId: "b1-1-u3",
          genIndex: 7,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "已知某二倍體生物的體細胞染色體數為 2n = " + twoN + "（且每對同源染色體皆具遺傳差異）。若不考慮減數前期 I 的染色體互換，該生物最多可產生幾種不同染色體組合的配子？",
          correct: {
            text: ans + " 種",
            reason: "同源染色體對數 n = " + n + "，每對有 2 種獨立排列方式，故共 2^" + n + " = " + ans + " 種。"
          },
          distractors: [
            {
              text: w1 + " 種",
              reason: "誤將 2n 直接當成配子組合種數，未依乘法原理取指數 2ⁿ。"
            },
            {
              text: w2 + " 種",
              reason: "次方少算 1（2^" + (n - 1) + "），低估一倍。"
            },
            {
              text: w3 + " 種",
              reason: "次方多算 1（2^" + (n + 1) + "），高估一倍。"
            }
          ],
          steps: [
            "由 2n = " + twoN + " 求得同源染色體對數 n = " + n + " 對。",
            "減數中期 I 每對同源染色體獨立分配有 2 種選擇，總配子組合數 = 2^" + n + " = " + ans + " 種。"
          ],
          conceptBasis: "無互換條件下，具 n 對異質同源染色體之二倍體可產生 2ⁿ 種染色體組合配子。"
        });
      }
    },
    {
      templateId: "bio-b1-1-u3-gen3",
      unitId: "b1-1-u3",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { start: 2, rounds: 4 },
          { start: 3, rounds: 3 },
          { start: 4, rounds: 3 },
          { start: 5, rounds: 2 },
          { start: 2, rounds: 5 },
          { start: 3, rounds: 4 },
          { start: 6, rounds: 3 },
          { start: 4, rounds: 4 }
        ];
        var p = sets[(v + s) % sets.length];
        var total = p.start * Math.pow(2, p.rounds);
        var w1 = p.start * 2 * p.rounds;
        var w2 = p.start * Math.pow(2, p.rounds - 1);
        var w3 = p.start * Math.pow(2, p.rounds + 1);
        if (w1 === total || w1 === w2) w1 = total - p.start;
        return assembleQuestion({
          templateId: "bio-b1-1-u3-gen3",
          unitId: "b1-1-u3",
          genIndex: 8,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "培養皿中原有 " + p.start + " 個動物體細胞，若所有細胞皆同步且連續完成 " + p.rounds + " 次正常有絲分裂，最終培養皿中共會有多少個子細胞？",
          correct: {
            text: total + " 個",
            reason: "每次有絲分裂細胞數加倍，經 " + p.rounds + " 次分裂後總數為 " + p.start + " × 2^" + p.rounds + " = " + total + " 個。"
          },
          distractors: [
            {
              text: w1 + " 個",
              reason: "誤以線性乘法而非指數成長（2^k）計算分裂後細胞數。"
            },
            {
              text: w2 + " 個",
              reason: "少算一次分裂（僅算 2^" + (p.rounds - 1) + " 倍）。"
            },
            {
              text: w3 + " 個",
              reason: "多算一次分裂（誤算成 2^" + (p.rounds + 1) + " 倍）。"
            }
          ],
          steps: [
            "1 個細胞每經 1 次有絲分裂變為 2 個，經 k 次變為 2^k 個。",
            "初始 " + p.start + " 個細胞連續分裂 " + p.rounds + " 次：總數 = " + p.start + " × 2^" + p.rounds + " = " + total + " 個。"
          ],
          conceptBasis: "N₀ 個細胞連續進行 k 次同步有絲分裂後，子細胞總數為 N₀ × 2ᵏ。"
        });
      }
    },

    // ==================== b1-2-u1 (3 generators) ====================
    {
      templateId: "bio-b1-2-u1-gen1",
      unitId: "b1-2-u1",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { cross: "AaBb × AaBb", target: "A_bb（A顯性、b隱性）", num: 3, den: 16, d1: [9, 16], d2: [1, 16], d3: [1, 4] },
          { cross: "AaBb × Aabb", target: "A_B_（雙顯性表型）", num: 3, den: 8, d1: [1, 8], d2: [1, 4], d3: [9, 16] },
          { cross: "AaBb × aabb", target: "AaBb（雙異型合子）", num: 1, den: 4, d1: [1, 16], d2: [1, 2], d3: [3, 16] },
          { cross: "AaBB × Aabb", target: "AaBb（雙異型合子）", num: 1, den: 2, d1: [1, 4], d2: [3, 4], d3: [1, 8] },
          { cross: "AaBb × aaBb", target: "aaB_（a隱性、B顯性）", num: 3, den: 8, d1: [1, 8], d2: [1, 4], d3: [3, 16] },
          { cross: "AaBb × AaBb", target: "AaBb（雙異型合子基因型）", num: 1, den: 4, d1: [9, 16], d2: [1, 16], d3: [1, 8] },
          { cross: "Aabb × aaBb", target: "aabb（雙隱性）", num: 1, den: 4, d1: [1, 16], d2: [1, 8], d3: [1, 2] },
          { cross: "AaBb × AABb", target: "AABb（基因型）", num: 1, den: 4, d1: [1, 8], d2: [3, 8], d3: [1, 2] }
        ];
        var p = sets[(v + s) % sets.length];
        return assembleQuestion({
          templateId: "bio-b1-2-u1-gen1",
          unitId: "b1-2-u1",
          genIndex: 9,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "兩對位於不同對同源染色體上的獨立完全顯性基因進行雜交：" + p.cross + "。請問子代為 " + p.target + " 的機率為何？",
          correct: {
            text: fracStr(p.num, p.den),
            reason: "將兩對基因拆開各自求機率後依獨立事件乘法法則相乘，得 " + fracStr(p.num, p.den) + "。"
          },
          distractors: [
            { text: fracStr(p.d1[0], p.d1[1]), reason: "拆對相乘或混淆表型與特定基因型機率導致誤差。" },
            { text: fracStr(p.d2[0], p.d2[1]), reason: "單對基因分離機率判斷錯誤。" },
            { text: fracStr(p.d3[0], p.d3[1]), reason: "未正確套用自由配合律乘法法則。" }
          ],
          steps: [
            "依據自由配合律，將 " + p.cross + " 拆解為 A/a 與 B/b 兩組獨立單性狀雜交。",
            "分別求出兩對基因符合 " + p.target + " 的機率並相乘，化簡得 " + fracStr(p.num, p.den) + "。"
          ],
          conceptBasis: "獨立分配的多對性狀雜交機率 ＝ 各對單性狀機率連乘。"
        });
      }
    },
    {
      templateId: "bio-b1-2-u1-gen2",
      unitId: "b1-2-u1",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { parents: "Iᴬi × Iᴮi", ask: "O 型血男孩", num: 1, den: 8, d1: [1, 4], d2: [1, 2], d3: [1, 16] },
          { parents: "Iᴬi × Iᴮi", ask: "A 型血女孩", num: 1, den: 8, d1: [1, 4], d2: [1, 2], d3: [3, 8] },
          { parents: "IᴬIᴮ × ii", ask: "A 型血男孩", num: 1, den: 4, d1: [1, 2], d2: [1, 8], d3: [3, 4] },
          { parents: "IᴬIᴮ × Iᴬi", ask: "A 型血女孩", num: 1, den: 4, d1: [1, 2], d2: [1, 8], d3: [3, 8] },
          { parents: "IᴬIᴮ × Iᴮi", ask: "AB 型血男孩", num: 1, den: 8, d1: [1, 4], d2: [1, 2], d3: [3, 8] },
          { parents: "Iᴬi × Iᴬi", ask: "A 型血男孩", num: 3, den: 8, d1: [3, 4], d2: [1, 8], d3: [1, 4] },
          { parents: "Iᴮi × Iᴮi", ask: "O 型血女孩", num: 1, den: 8, d1: [1, 4], d2: [3, 8], d3: [1, 2] },
          { parents: "IᴬIᴮ × IᴬIᴮ", ask: "AB 型血女孩", num: 1, den: 4, d1: [1, 2], d2: [1, 8], d3: [3, 8] }
        ];
        var p = sets[(v + s) % sets.length];
        var bloodNum = p.num * 2;
        var bloodDen = p.den;
        return assembleQuestion({
          templateId: "bio-b1-2-u1-gen2",
          unitId: "b1-2-u1",
          genIndex: 10,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "一對夫妻的 ABO 血型基因型分別為 " + p.parents + "，若兩人懷孕生下一胎，請問該胎兒為「" + p.ask + "」的機率為何？",
          correct: {
            text: fracStr(p.num, p.den),
            reason: "血型符合機率為 " + fracStr(bloodNum, bloodDen) + "，乘以指定性別機率 1/2，得 " + fracStr(p.num, p.den) + "。"
          },
          distractors: [
            { text: fracStr(p.d1[0], p.d1[1]), reason: "忘記乘以指定性別（男或女）的獨立機率 1/2，或重複計算。" },
            { text: fracStr(p.d2[0], p.d2[1]), reason: "血型分離比例計算有誤。" },
            { text: fracStr(p.d3[0], p.d3[1]), reason: "混淆了 ABO 血型的顯隱性與等顯性組合。" }
          ],
          steps: [
            "列出親代 " + p.parents + " 的配子結合棋盤格，求得目標血型機率為 " + fracStr(bloodNum, bloodDen) + "。",
            "ABO 血型位於體染色體上，與性別（1/2）為獨立事件。",
            "總機率 = " + fracStr(bloodNum, bloodDen) + " × 1/2 = " + fracStr(p.num, p.den) + "。"
          ],
          conceptBasis: "ABO 血型為體染色體複對偶遺傳，與胎兒性別獨立，兩者同時發生機率直接相乘。"
        });
      }
    },
    {
      templateId: "bio-b1-2-u1-gen3",
      unitId: "b1-2-u1",
      difficulty: "advanced",
      isExtended: true,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { p1: 440, p2: 440, r1: 60, r2: 60 },
          { p1: 420, p2: 420, r1: 80, r2: 80 },
          { p1: 405, p2: 405, r1: 95, r2: 95 },
          { p1: 390, p2: 390, r1: 110, r2: 110 },
          { p1: 455, p2: 455, r1: 45, r2: 45 },
          { p1: 375, p2: 375, r1: 125, r2: 125 },
          { p1: 430, p2: 430, r1: 70, r2: 70 },
          { p1: 360, p2: 360, r1: 140, r2: 140 }
        ];
        var p = sets[(v + s) % sets.length];
        var total = p.p1 + p.p2 + p.r1 + p.r2;
        var rf = ((p.r1 + p.r2) / total) * 100;
        var wHalf = rf / 2;
        var wParent = 100 - rf;
        var wOneP = (p.p1 / total) * 100;
        return assembleQuestion({
          templateId: "bio-b1-2-u1-gen3",
          unitId: "b1-2-u1",
          genIndex: 11,
          variantIndex: v,
          seedOffset: s,
          difficulty: "advanced",
          isExtended: true,
          stem:
            "[超綱延伸] 某昆蟲的兩對連鎖基因（AB/ab）與隱性純品系（ab/ab）進行試交，共獲得 " + total + " 隻子代：親代型 AB " + p.p1 + " 隻、ab " + p.p2 + " 隻；重組型 Ab " + p.r1 + " 隻、aB " + p.r2 + " 隻。這兩個基因間的染色體圖距為多少 cM？",
          correct: {
            text: fmt(rf, 1) + " cM",
            reason: "重組型合計 " + (p.r1 + p.r2) + " 隻，重組率 = (" + (p.r1 + p.r2) + " / " + total + ") × 100% = " + fmt(rf, 1) + "%，對應 " + fmt(rf, 1) + " cM。"
          },
          distractors: [
            { text: fmt(wHalf, 1) + " cM", reason: "僅計算單一種重組型（" + p.r1 + " 隻），漏計另一種重組型。" },
            { text: fmt(wParent, 1) + " cM", reason: "誤將親代型總百分比當作重組率。" },
            { text: fmt(wOneP, 1) + " cM", reason: "誤取單一種親代型的百分比。" }
          ],
          steps: [
            "辨識數目較少的 Ab（" + p.r1 + "）與 aB（" + p.r2 + "）為重組型，總計 " + (p.r1 + p.r2) + " 隻。",
            "重組率 RF = (" + (p.r1 + p.r2) + " ÷ " + total + ") × 100% = " + fmt(rf, 1) + "%。",
            "1% 重組率 = 1 cM，故兩基因圖距為 " + fmt(rf, 1) + " cM。"
          ],
          conceptBasis: "連鎖基因圖距（cM）在數值上等於試交子代的重組率（%）。"
        });
      }
    },

    // ==================== b1-2-u2 (3 generators) ====================
    {
      templateId: "bio-b1-2-u2-gen1",
      unitId: "b1-2-u2",
      difficulty: "basic",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var aVals = [16, 18, 21, 23, 27, 29, 31, 34];
        var aPct = aVals[(v + s) % aVals.length];
        var gPct = 50 - aPct;
        var w1 = aPct;
        var w2 = 100 - aPct * 2;
        var w3 = aPct * 2;
        return assembleQuestion({
          templateId: "bio-b1-2-u2-gen1",
          unitId: "b1-2-u2",
          genIndex: 12,
          variantIndex: v,
          seedOffset: s,
          difficulty: "basic",
          isExtended: false,
          stem:
            "分析某生物的一段雙股 DNA，測得腺嘌呤（A）佔全部含氮鹼基的 " + aPct + "%。依據查加夫法則，該段雙股 DNA 中鳥糞嘌呤（G）所佔的百分比應為何？",
          correct: {
            text: gPct + "%",
            reason: "雙股 DNA 中 A = T = " + aPct + "%，剩餘 G + C = " + w2 + "%，故 G = C = " + gPct + "%。"
          },
          distractors: [
            { text: w1 + "%", reason: w1 + "% 是與 A 互補的胸腺嘧啶（T）比例，並非 G。" },
            { text: w2 + "%", reason: w2 + "% 是 G + C 的總和，忘記除以 2。" },
            { text: w3 + "%", reason: w3 + "% 是 A + T 的總和。" }
          ],
          steps: [
            "依查加夫法則，A% = T% = " + aPct + "%。",
            "A% + G% = 50% ⇒ G% = 50% − " + aPct + "% = " + gPct + "%。"
          ],
          conceptBasis: "雙股 DNA 中 A = T、G = C，且 A + G = T + C = 50%。"
        });
      }
    },
    {
      templateId: "bio-b1-2-u2-gen2",
      unitId: "b1-2-u2",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { gen: 6, askLight: true },
          { gen: 3, askLight: true },
          { gen: 4, askLight: false },
          { gen: 4, askLight: true },
          { gen: 5, askLight: false },
          { gen: 5, askLight: true },
          { gen: 3, askLight: false },
          { gen: 6, askLight: false }
        ];
        var p = sets[(v + s) % sets.length];
        var total = Math.pow(2, p.gen);
        var num = p.askLight ? total - 2 : 2;
        var ansTxt = fracStr(num, total);
        var wComp = fracStr(total - num, total);
        var wFullCons = fracStr(1, total);
        var wPrev = fracStr(p.askLight ? total / 2 - 2 : 2, total / 2);
        if (wPrev === ansTxt || wPrev === wComp || wPrev === wFullCons) {
          wPrev = fracStr(1, total * 2);
        }
        return assembleQuestion({
          templateId: "bio-b1-2-u2-gen2",
          unitId: "b1-2-u2",
          genIndex: 13,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "將 1 個雙股皆以 ¹⁵N 標記的 DNA 分子置於僅含 ¹⁴N 的培養基中，讓其連續進行 " + p.gen + " 次半保留複製（共產生 " + total + " 個子代 DNA 分子）。請問在這 " + total + " 個分子中，" + (p.askLight ? "「完全不含 ¹⁵N（純輕帶 ¹⁴N/¹⁴N）」" : "「仍含有 ¹⁵N（中帶 ¹⁵N/¹⁴N）」") + "的分子佔幾分之幾？",
          correct: {
            text: ansTxt,
            reason: "原始 2 條 ¹⁵N 舊股永遠分配於 2 個子代分子中，故中帶佔 2/" + total + "、純輕帶佔 " + (total - 2) + "/" + total + "，化簡為 " + ansTxt + "。"
          },
          distractors: [
            { text: wComp, reason: "求成互補類別（中帶與純輕帶顛倒）。" },
            { text: wFullCons, reason: "誤用全保留複製模型，以為原始兩條舊股仍留在同 1 個分子中。" },
            { text: wPrev, reason: "複製代數少算 1 代或總分子數 2^n 計算錯誤。" }
          ],
          steps: [
            "經 " + p.gen + " 代複製後，子代 DNA 總數 = 2^" + p.gen + " = " + total + " 個。",
            "依半保留複製，含原始 ¹⁵N 舊股的中帶分子恆為 2 個，其餘 " + (total - 2) + " 個為純 ¹⁴N 輕帶。",
            "所求比例 = " + num + "/" + total + " = " + ansTxt + "。"
          ],
          conceptBasis: "半保留複製 n 代後（n ≥ 1），中帶佔 2/2ⁿ、輕帶佔 (2ⁿ − 2)/2ⁿ、重帶為 0。"
        });
      }
    },
    {
      templateId: "bio-b1-2-u2-gen3",
      unitId: "b1-2-u2",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var aaCounts = [49, 60, 75, 84, 99, 120, 149, 180];
        var aa = aaCounts[(v + s) % aaCounts.length];
        var mrnaLen = (aa + 1) * 3;
        var wNoStop = aa * 3;
        var wDnaAll = mrnaLen * 2;
        var wDiv = Math.round(aa / 3);
        return assembleQuestion({
          templateId: "bio-b1-2-u2-gen3",
          unitId: "b1-2-u2",
          genIndex: 14,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "若要由核糖體轉譯合成一條含有 " + aa + " 個胺基酸的多肽鏈，請問對應的成熟 mRNA 編碼區（從起始密碼子到包含最後 1 個終止密碼子）至少需要多少個核糖核苷酸？",
          correct: {
            text: mrnaLen + " 個",
            reason: aa + " 個胺基酸需 " + aa + " 個密碼子，加上 1 個終止密碼子共 " + (aa + 1) + " 個密碼子，乘以 3 得 " + mrnaLen + " 個核糖核苷酸。"
          },
          distractors: [
            { text: wNoStop + " 個", reason: "漏計編碼區末尾的 1 個終止密碼子（3 個核糖核苷酸）。" },
            { text: wDnaAll + " 個", reason: "算成雙股 DNA 的總去氧核糖核苷酸數，而題目問的是單股 mRNA。" },
            { text: wDiv + " 個", reason: "將胺基酸數誤除以 3 而非乘以 3。" }
          ],
          steps: [
            "每 1 個胺基酸對應 1 個密碼子（3 個核糖核苷酸），且終止轉譯另需 1 個終止密碼子。",
            "所需總密碼子數 = " + aa + " + 1 = " + (aa + 1) + " 個。",
            "所需 mRNA 核糖核苷酸數 = " + (aa + 1) + " × 3 = " + mrnaLen + " 個。"
          ],
          conceptBasis: "含終止密碼子之 mRNA 編碼區核苷酸數 ＝ (胺基酸數 ＋ 1) × 3。"
        });
      }
    },

    // ==================== b1-2-u3 (3 generators) ====================
    {
      templateId: "bio-b1-2-u3-gen1",
      unitId: "b1-2-u3",
      difficulty: "basic",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { rate: 20, diff: 6 },
          { rate: 15, diff: 8 },
          { rate: 10, diff: 12 },
          { rate: 25, diff: 4 },
          { rate: 12, diff: 10 },
          { rate: 18, diff: 6 },
          { rate: 20, diff: 10 },
          { rate: 16, diff: 8 }
        ];
        var p = sets[(v + s) % sets.length];
        // Both lineages accumulate mutations independently: total diff = 2 * (T / rate) => T = diff * rate / 2
        var ans = (p.diff * p.rate) / 2;
        var wNoHalf = p.diff * p.rate;
        var wHalfAgain = ans / 2;
        var wAdd = p.diff + p.rate;
        return assembleQuestion({
          templateId: "bio-b1-2-u3-gen1",
          unitId: "b1-2-u3",
          genIndex: 15,
          variantIndex: v,
          seedOffset: s,
          difficulty: "basic",
          isExtended: false,
          stem:
            "依據分子演化鐘模型，假設某同源蛋白質在單一演化支系中平均每 " + p.rate + " 百萬年會穩定累積 1 個胺基酸替換。今比對甲、乙兩現生物種的該蛋白質，發現共有 " + p.diff + " 個胺基酸差異（兩支系分歧後各自獨立突變）。推估甲、乙兩物種約在多少百萬年前自共同祖先分歧？",
          correct: {
            text: fmt(ans, 0) + " 百萬年前",
            reason: "兩支系各自獨立突變，合計累積 " + p.diff + " 個差異相當於各支系累積 " + (p.diff / 2) + " 個，故分歧時間 = (" + p.diff + " ÷ 2) × " + p.rate + " = " + fmt(ans, 0) + " 百萬年前。"
          },
          distractors: [
            { text: fmt(wNoHalf, 0) + " 百萬年前", reason: "忘記甲、乙兩支系是「同時各自獨立演化」，直接用總差異數乘以速率導致高估一倍。" },
            { text: fmt(wHalfAgain, 0) + " 百萬年前", reason: "重複除以 2，低估分歧時間。" },
            { text: fmt(wAdd, 0) + " 百萬年前", reason: "誤將差異數與突變速率相加。" }
          ],
          steps: [
            "甲、乙自共祖分歧後，兩條演化支系各自獨立累積突變，故兩者總差異數 = 2 × 單支系突變數。",
            "單支系累積突變數 = " + p.diff + " ÷ 2 = " + (p.diff / 2) + " 個。",
            "分歧時間 = " + (p.diff / 2) + " × " + p.rate + " = " + fmt(ans, 0) + " 百萬年前。"
          ],
          conceptBasis: "分子演化鐘：兩現生物種間的總序列差異 ＝ 2 × 單支系突變速率 × 分歧時間。"
        });
      }
    },
    {
      templateId: "bio-b1-2-u3-gen2",
      unitId: "b1-2-u3",
      difficulty: "standard",
      isExtended: false,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var sets = [
          { aaDom: 120, het: 60, rec: 20 },
          { aaDom: 90, het: 80, rec: 30 },
          { aaDom: 140, het: 40, rec: 20 },
          { aaDom: 60, het: 100, rec: 40 },
          { aaDom: 100, het: 60, rec: 40 },
          { aaDom: 150, het: 40, rec: 10 },
          { aaDom: 80, het: 60, rec: 60 },
          { aaDom: 110, het: 60, rec: 30 }
        ];
        var p = sets[(v + s) % sets.length];
        var N = p.aaDom + p.het + p.rec;
        var totalAlleles = 2 * N;
        var aCount = p.het + 2 * p.rec;
        var q = aCount / totalAlleles;
        var pFreq = 1 - q;
        var wRecOnly = p.rec / N;
        var wHetPlusRec = (p.het + p.rec) / N;
        return assembleQuestion({
          templateId: "bio-b1-2-u3-gen2",
          unitId: "b1-2-u3",
          genIndex: 16,
          variantIndex: v,
          seedOffset: s,
          difficulty: "standard",
          isExtended: false,
          stem:
            "調查某島嶼 " + N + " 隻二倍體鳥類族群的羽色基因型分布，結果為 AA 有 " + p.aaDom + " 隻、Aa 有 " + p.het + " 隻、aa 有 " + p.rec + " 隻。請問該族群中隱性等位基因 a 的頻率（q）為何？",
          correct: {
            text: fmt(q, 2),
            reason: "總等位基因數 = " + totalAlleles + "，隱性基因 a 總數 = " + p.het + " + 2×" + p.rec + " = " + aCount + "，故 q = " + aCount + " / " + totalAlleles + " = " + fmt(q, 2) + "。"
          },
          distractors: [
            { text: fmt(pFreq, 2), reason: fmt(pFreq, 2) + " 是顯性等位基因 A 的頻率（p），而非隱性 a 的頻率（q）。" },
            { text: fmt(wRecOnly, 2), reason: fmt(wRecOnly, 2) + " 僅為隱性純品系 aa 的個體比例，漏計異型合子 Aa 攜帶的 a。" },
            { text: fmt(wHetPlusRec, 2), reason: "直接將 Aa 與 aa 個體數相加除以總隻數，未按二倍體 2N 個等位基因加權。" }
          ],
          steps: [
            "二倍體 " + N + " 隻個體共有 2 × " + N + " = " + totalAlleles + " 個等位基因。",
            "隱性等位基因 a 總數 = Aa 隻數 + 2 × (aa 隻數) = " + p.het + " + " + (2 * p.rec) + " = " + aCount + "。",
            "隱性等位基因頻率 q = " + aCount + " ÷ " + totalAlleles + " = " + fmt(q, 2) + "。"
          ],
          conceptBasis: "等位基因頻率定義：q = (Aa + 2×aa) / (2N)，不須假設族群已達哈溫平衡即可直接計算。"
        });
      }
    },
    {
      templateId: "bio-b1-2-u3-gen3",
      unitId: "b1-2-u3",
      difficulty: "advanced",
      isExtended: true,
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var qVals = [0.1, 0.2, 0.3, 0.4, 0.05, 0.15, 0.25, 0.35];
        var q = qVals[(v + s) % qVals.length];
        var pVal = Number((1 - q).toFixed(2));
        var q2Pct = Number((q * q * 100).toFixed(2));
        var hetPct = Number((2 * pVal * q * 100).toFixed(2));
        var pqPct = Number((pVal * q * 100).toFixed(2));
        var p2Pct = Number((pVal * pVal * 100).toFixed(2));
        var qPct = Number((q * 100).toFixed(2));
        return assembleQuestion({
          templateId: "bio-b1-2-u3-gen3",
          unitId: "b1-2-u3",
          genIndex: 17,
          variantIndex: v,
          seedOffset: s,
          difficulty: "advanced",
          isExtended: true,
          stem:
            "[超綱延伸] 某處於哈溫平衡的大型隨機交配族群中，體染色體隱性遺傳性狀（aa）的個體佔整個族群的 " + fmt(q2Pct, 2) + "%。請問該族群中異型合子帶因者（Aa）所佔的百分比為何？",
          correct: {
            text: fmt(hetPct, 2) + "%",
            reason: "由 q² = " + fmt(q * q, 4) + " 得 q = " + fmt(q, 2) + "、p = " + fmt(pVal, 2) + "，帶因者 2pq = 2 × " + fmt(pVal, 2) + " × " + fmt(q, 2) + " = " + fmt(hetPct, 2) + "%。"
          },
          distractors: [
            { text: fmt(pqPct, 2) + "%", reason: "算成 pq 而漏乘係數 2。" },
            { text: fmt(p2Pct, 2) + "%", reason: fmt(p2Pct, 2) + "% 是顯性純品系 AA（p²）的比例，非帶因者 Aa。" },
            { text: fmt(qPct, 2) + "%", reason: fmt(qPct, 2) + "% 僅為隱性等位基因頻率 q，尚未代入 2pq。" }
          ],
          steps: [
            "隱性純品系比例 q² = " + fmt(q2Pct, 2) + "% = " + fmt(q * q, 4) + "，開根號得 q = " + fmt(q, 2) + "。",
            "由 p + q = 1，得顯性等位基因頻率 p = 1 − " + fmt(q, 2) + " = " + fmt(pVal, 2) + "。",
            "異型合子帶因者頻率 2pq = 2 × " + fmt(pVal, 2) + " × " + fmt(q, 2) + " = " + fmt(hetPct, 2) + "%。"
          ],
          conceptBasis: "哈溫平衡公式：p + q = 1，基因型頻率 p²(AA) + 2pq(Aa) + q²(aa) = 1。"
        });
      }
    }
  ];

  window.BIO_EXTRA_G1 = {
    gradeId: "b1",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
