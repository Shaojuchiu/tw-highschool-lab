/* eslint-disable max-len */
// 高三選修生物 III & IV（108 課綱）5 倍混合題庫：36 題分科素養靜態題 ＋ 18 組確定性參數化計算題產生器
// 非商業開源教材（程式碼 PolyForm Noncommercial 1.0.0；內容 CC BY-NC-SA 4.0）

(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function fmt(val, digits) {
    var d = typeof digits === "number" ? digits : 1;
    var n = Number(val);
    if (!isFinite(n)) return "0";
    if (Math.abs(n) < Math.pow(10, -(d + 2))) n = 0;
    return n.toFixed(d);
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

  var staticByUnit = {
    "b3-1-u1": [
      {
        id: "bio-b3-1-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "醫生以聽診器聽取受檢者心音時，發現第一心音（「撲」）伴隨雜音。依據心動週期瓣膜開閉原理，此雜音最可能與下列何種構造閉鎖不全有關？",
        options: [
          { label: "A", text: "房室瓣（二尖瓣或三尖瓣）" },
          { label: "B", text: "主動脈半月瓣" },
          { label: "C", text: "肺動脈半月瓣" },
          { label: "D", text: "下腔靜脈瓣膜" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "第一心音發生於心室收縮初期，由房室瓣（二尖瓣與三尖瓣）急速關閉撞擊產生。",
            "若房室瓣閉鎖不全，心室收縮時血液逆流回心房，將於第一心音處產生明顯雜音。"
          ],
          conceptBasis: "心動週期與第一、第二心音之瓣膜來源。",
          optionAnalysis: {
            A: "正確，第一心音由房室瓣關閉產生，閉鎖不全會導致收縮期逆流雜音。",
            B: "錯誤，主動脈半月瓣關閉產生的是第二心音（「通」）。",
            C: "錯誤，肺動脈半月瓣關閉同樣對應第二心音。",
            D: "錯誤，大靜脈回流處無心音主導瓣膜。"
          }
        }
      },
      {
        id: "bio-b3-1-u1-x2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "高海拔登山者在低氧環境停留數週後，體內紅血球生成素（EPO）與紅血球內的 2,3-BPG 濃度皆會上升。此生理適應對血液攜氧與組織供氧的綜合影響為何？",
        options: [
          { label: "A", text: "紅血球數量減少，且血紅素氧解離曲線向左移" },
          { label: "B", text: "紅血球數量增加以提升總攜氧量，且 2,3-BPG 使氧解離曲線右移以促進組織釋氧" },
          { label: "C", text: "血液黏滯度大幅下降，且血紅素失去協同結合能力" },
          { label: "D", text: "肺泡氧分壓因此高於海平面大氣氧分壓" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "缺氧刺激腎臟分泌 EPO，促進骨髓造血增加紅血球數與總攜氧能力。",
            "同時紅血球內 2,3-BPG 濃度上升會穩定去氧血紅素構型，使氧解離曲線右移，利於在周圍組織卸載氧氣。"
          ],
          conceptBasis: "高山低氧適應、EPO 造血與 2,3-BPG 調節氧解離曲線。",
          optionAnalysis: {
            A: "錯誤，EPO 會增加紅血球數，且 2,3-BPG 使曲線右移而非左移。",
            B: "正確，兼顧總攜氧容量上升與組織端釋氧效率提升。",
            C: "錯誤，紅血球增多會使血液黏滯度上升而非下降。",
            D: "錯誤，生理適應無法改變外界低氣壓造成的肺泡低氧分壓。"
          }
        }
      },
      {
        id: "bio-b3-1-u1-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "某患者因膽管結石阻塞導致膽汁無法排入十二指腸，臨床上出現灰白色油膩糞便（脂肪瀉）。此現象最直接的消化生理原因為何？",
        options: [
          { label: "A", text: "膽汁所含的強力胰脂酶無法進入小腸水解脂肪" },
          { label: "B", text: "小腸上皮細胞完全失去吸收葡萄糖與胺基酸的能力" },
          { label: "C", text: "缺乏膽鹽進行物理性乳化與形成微膠粒，導致脂肪消化與吸收效率劇降" },
          { label: "D", text: "胃部停止分泌胃酸與胃蛋白酶" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "膽汁不含消化酵素，但富含兩親性膽鹽，可將大脂滴乳化為微小脂滴以大幅增加胰脂酶接觸面積。",
            "膽管阻塞時，脂質缺乏乳化與微膠粒輔助吸收，大量未消化脂肪隨糞便排出形成脂肪瀉。"
          ],
          conceptBasis: "膽鹽乳化與微膠粒協助脂質吸收機制。",
          optionAnalysis: {
            A: "錯誤，膽汁不含任何消化酵素，胰脂酶由胰臟分泌。",
            B: "錯誤，單醣與胺基酸吸收不依賴膽汁。",
            C: "正確，缺乏膽鹽乳化使胰脂酶作用面積大減，脂質無法有效分解吸收。",
            D: "錯誤，膽管阻塞位於十二指腸端，不會讓胃停止分泌胃酸。"
          }
        }
      },
      {
        id: "bio-b3-1-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "哺乳類進行深吸氣時，胸腔與肺泡內壓力的動態變化順序，下列何者正確？",
        options: [
          { label: "A", text: "橫膈舒張上升 → 胸腔容積減小 → 肺泡內壓高於大氣壓 → 空氣湧入" },
          { label: "B", text: "肋間肌舒張 → 肋骨下沉 → 肺泡內壓低於大氣壓 → 空氣湧入" },
          { label: "C", text: "肺泡壁平滑肌主動收縮將外界空氣抽入肺部" },
          { label: "D", text: "橫膈收縮下降、外肋間肌收縮上提肋骨 → 胸腔擴大 → 肺泡內壓低於大氣壓 → 空氣流入" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "吸氣為負壓呼吸過程：橫膈肌收縮向下變平、外肋間肌收縮使肋骨上提外擴，胸腔容積增大。",
            "依波以耳定律，肺泡容積隨之擴大導致肺泡內壓低於大氣壓，氣體順壓力梯度流入肺中。"
          ],
          conceptBasis: "哺乳類負壓換氣力學。",
          optionAnalysis: {
            A: "錯誤，橫膈舒張上升與胸腔縮小是呼氣動作。",
            B: "錯誤，肋骨下沉會使胸腔變小、壓力升高，屬於呼氣。",
            C: "錯誤，肺泡壁由單層扁平上皮構成，不具平滑肌主動抽氣能力。",
            D: "正確，精準描述呼吸肌收縮造成負壓吸氣之因果順序。"
          }
        }
      },
      {
        id: "bio-b3-1-u1-x5",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 比較甲（深慢呼吸：每分鐘 10 次、潮氣容積 600 mL）與乙（淺快呼吸：每分鐘 30 次、潮氣容積 200 mL）兩位解剖死腔皆為 150 mL 的成人，下列關於兩者每分鐘總通氣量與肺泡通氣量的敘述何者正確？",
        options: [
          { label: "A", text: "兩者每分鐘總通氣量皆為 6000 mL，但甲的肺泡通氣量（4500 mL/min）遠高於乙（1500 mL/min）" },
          { label: "B", text: "兩者肺泡通氣量完全相同，皆為 4500 mL/min" },
          { label: "C", text: "乙因呼吸頻率高，肺泡通氣量是甲的 3 倍" },
          { label: "D", text: "甲每次呼吸皆被死腔抵銷，肺泡通氣量為 0" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "每分鐘總通氣量：甲 = 10 × 600 = 6000 mL/min；乙 = 30 × 200 = 6000 mL/min。",
            "有效肺泡通氣量 = f × (VT − VD)：甲 = 10 × (600 − 150) = 4500 mL/min；乙 = 30 × (200 − 150) = 1500 mL/min。"
          ],
          conceptBasis: "解剖死腔對肺泡有效通氣量之影響。",
          optionAnalysis: {
            A: "正確，深慢呼吸大幅減少死腔浪費，肺泡換氣效率為淺快呼吸的 3 倍。",
            B: "錯誤，乙每次呼吸有高達 150/200 = 75% 滯留死腔，有效通氣量遠低於甲。",
            C: "錯誤，恰巧相反，甲的肺泡通氣量才是乙的 3 倍。",
            D: "錯誤，甲潮氣容積 600 mL 遠大於死腔 150 mL，每次有 450 mL 新鮮空氣入肺泡。"
          }
        }
      },
      {
        id: "bio-b3-1-u1-x6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 一氧化碳（CO）中毒患者雖處於高氧環境仍可能迅速缺氧致命，其分子生理機制最貼切者為何？",
        options: [
          { label: "A", text: "CO 破壞肺泡微血管膜，阻止氧氣擴散進入血漿" },
          { label: "B", text: "CO 與血紅素 Fe²⁺ 親和力為氧的 200 倍以上，不僅佔據結合位點，還使剩餘氧分子解離曲線左移而不易釋放" },
          { label: "C", text: "CO 抑制碳酸酐酶使血液 pH 飆升至 10 以上" },
          { label: "D", text: "CO 永久關閉竇房結造成心室立即停止跳動" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "CO 與血紅素血基質 Fe²⁺ 結合力極強（約 O₂ 的 210–250 倍），形成碳氧血紅素（HbCO）。",
            "更致命的是，部分結合 CO 的血紅素會鎖定在高親和力構型，使氧解離曲線「左移」，連已結合的 O₂ 都無法釋放給組織。"
          ],
          conceptBasis: "CO 競爭血基質 Fe²⁺ 位點與異位左移效應。",
          optionAnalysis: {
            A: "錯誤，CO 並不直接物理破壞肺泡微血管膜。",
            B: "正確，CO 雙重打擊攜氧容量並造成曲線左移阻礙釋氧。",
            C: "錯誤，CO 毒理主因是結合血紅素而非使血液 pH 飆升至 10。",
            D: "錯誤，CO 不直接關閉竇房結，缺氧衰竭才是主因。"
          }
        }
      }
    ],
    "b3-1-u2": [
      {
        id: "bio-b3-1-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "臨床尿液常規檢查中，若健康受檢者的尿液竟驗出大量「血漿白蛋白（蛋白尿）」，則最可能受損的腎元構造為何？",
        options: [
          { label: "A", text: "集尿管水通道蛋白" },
          { label: "B", text: "亨耳氏套上行支" },
          { label: "C", text: "腎絲球濾過膜（微血管內皮與足細胞裂孔膜）" },
          { label: "D", text: "輸尿管平滑肌" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "正常狀況下，腎絲球濾過膜因孔徑與負電荷屏障，可阻擋紅血球與大分子血漿蛋白（如白蛋白）進入鮑氏囊。",
            "若腎絲球發炎或濾過膜受損，大分子蛋白漏入濾液且超過近曲小管回收能力，即形成蛋白尿。"
          ],
          conceptBasis: "腎絲球濾過膜之分子篩選與電荷屏障。",
          optionAnalysis: {
            A: "錯誤，集尿管水通道僅影響水分再吸收（尿崩症），與蛋白漏出無關。",
            B: "錯誤，亨耳氏套負責建立髓質滲透壓梯度，不決定大分子是否被過濾。",
            C: "正確，腎絲球濾過膜受損使原本不應過濾的白蛋白進入濾液。",
            D: "錯誤，輸尿管僅負責輸送已形成的尿液至膀胱。"
          }
        }
      },
      {
        id: "bio-b3-1-u2-x2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "未經治療的嚴重糖尿病患者常出現「多尿、多渴（劇渴）」症狀。以腎臟生理分析，高血糖引發多尿（滲透性利尿）的直接機制為何？",
        options: [
          { label: "A", text: "高血糖直接刺激腦垂腺後葉分泌過量 ADH" },
          { label: "B", text: "近曲小管主動分泌額外水分進入腎小管" },
          { label: "C", text: "葡萄糖完全無法通過腎絲球濾過膜，導致血壓歸零" },
          { label: "D", text: "濾液中葡萄糖濃度超過近曲小管載體最大轉運極限，滯留管腔提高濾液滲透壓並阻礙水分再吸收" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "當血糖過高（通常 > 180–200 mg/dL），腎絲球濾出的葡萄糖量超出近曲小管載體的飽和回收上限。",
            "未被回收的葡萄糖留在腎小管濾液中，顯著提高管腔滲透壓，拉住水分使其無法被再吸收，造成尿量暴增（滲透性利尿）與身體脫水口渴。"
          ],
          conceptBasis: "腎小管葡萄糖再吸收飽和極限與滲透性利尿。",
          optionAnalysis: {
            A: "錯誤，過量 ADH 會減少尿量而非造成多尿。",
            B: "錯誤，水分在腎元中一律以滲透作用被動移動，無主動分泌水分機制。",
            C: "錯誤，葡萄糖分子小，可自由通過腎絲球濾過膜。",
            D: "正確，葡萄糖超出回收上限引發滲透性利尿，導致多尿與脫水口渴。"
          }
        }
      },
      {
        id: "bio-b3-1-u2-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "酒精飲料常具有明顯利尿效果，使飲酒者排尿頻繁且容易脫水。酒精引發利尿的主要內分泌調控機制為下列何者？",
        options: [
          { label: "A", text: "抑制下視丘—腦垂腺後葉釋放抗利尿激素（ADH），使集尿管水分再吸收減少" },
          { label: "B", text: "大幅促進醛固酮分泌，導致鈉離子與水分大量排出" },
          { label: "C", text: "促進腎上腺髓質分泌胰島素，降低腎絲球濾過率" },
          { label: "D", text: "永久破壞亨耳氏套細胞膜使尿液滲透壓升至 2000 mOsm/L" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "乙醇可直接抑制下視丘神經元分泌與腦垂腺後葉釋放 ADH。",
            "血液 ADH 下降後，集尿管對水的通透性降低，大量水分隨尿排出，造成利尿與宿醉脫水。"
          ],
          conceptBasis: "ADH 調控與酒精抑制 ADH 釋放之生理效應。",
          optionAnalysis: {
            A: "正確，酒精抑制 ADH 釋放使集尿管減少回收水分，排出大量稀釋尿。",
            B: "錯誤，醛固酮的作用是「保留」鈉離子與水分，而非促其排出。",
            C: "錯誤，胰島素由胰島 β 細胞分泌而非腎上腺髓質。",
            D: "錯誤，酒精利尿排出的是低滲透壓稀尿，非 2000 mOsm/L 濃尿。"
          }
        }
      },
      {
        id: "bio-b3-1-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "海水中生活的硬骨魚類與淡水硬骨魚類面臨截然相反的滲透壓挑戰。關於兩者的滲透調節策略，下列配對何者正確？",
        options: [
          { label: "A", text: "海水硬骨魚：從不喝水、排出大量稀釋尿、鰓主動吸收鹽分" },
          { label: "B", text: "海水硬骨魚：大量喝海水、鰓主動排出多餘鹽分、排出少量濃縮尿；淡水魚則相反（幾乎不喝水、排大量稀尿）" },
          { label: "C", text: "淡水硬骨魚：體液滲透壓低於淡水，故須大量喝水並排濃尿" },
          { label: "D", text: "兩者體液滲透壓皆與環境水體完全等張，無需耗能調節" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "海水硬骨魚體液滲透壓低於海水（低張），水分不斷自鰓滲出，故須大量喝海水、靠鰓氯細胞主動排鹽、並排極少量尿液。",
            "淡水硬骨魚體液滲透壓高於淡水（高張），水分不斷滲入體內，故幾乎不喝水、靠鰓主動吸鹽、並排出大量稀釋尿。"
          ],
          conceptBasis: "海水與淡水硬骨魚類之滲透壓調節策略。",
          optionAnalysis: {
            A: "錯誤，該描述恰好為淡水硬骨魚的策略。",
            B: "正確，精準對應海水（補水排鹽少尿）與淡水（排水吸鹽多稀尿）策略。",
            C: "錯誤，淡水魚體液滲透壓「高於」周圍淡水而非低於。",
            D: "錯誤，硬骨魚皆屬滲透調節者，體液滲透壓維持在約 300 mOsm/L，與環境不等張。"
          }
        }
      },
      {
        id: "bio-b3-1-u2-x5",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 某患者因自體免疫抗體持續模仿 TSH 結合甲狀腺受器（葛瑞夫茲氏病，Graves' disease），引發嚴重甲狀腺機能亢進。抽血檢測其血液中 TRH、TSH 與 T₄ 濃度，最可能呈現何種組合？",
        options: [
          { label: "A", text: "TRH 偏高、TSH 偏高、T₄ 偏高" },
          { label: "B", text: "TRH 偏高、TSH 偏低、T₄ 偏低" },
          { label: "C", text: "TRH 偏低、TSH 偏低、T₄ 偏高" },
          { label: "D", text: "TRH 正常、TSH 偏高、T₄ 偏低" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "自體抗體直接刺激甲狀腺受器，使甲狀腺不受控制地大量分泌 T₃/T₄（故 T₄ 偏高）。",
            "高濃度 T₄ 經由強烈負回饋抑制下視丘與腦垂腺前葉，導致血液中內源性 TRH 與 TSH 皆被壓至極低。"
          ],
          conceptBasis: "HPT 軸線負回饋於原發性甲狀腺亢進之臨床激素判讀。",
          optionAnalysis: {
            A: "錯誤，高濃度 T₄ 會負回饋抑制下視丘與腦垂腺，TRH 與 TSH 不會偏高。",
            B: "錯誤，葛瑞夫茲氏病為甲狀腺亢進，T₄ 應顯著偏高。",
            C: "正確，抗體繞過腦垂腺直接刺激甲狀腺產高 T₄，強烈負回饋壓低 TRH 與 TSH。",
            D: "錯誤，T₄ 低、TSH 高屬於原發性甲狀腺低下（如缺碘或橋本氏甲狀腺炎）。"
          }
        }
      },
      {
        id: "bio-b3-1-u2-x6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 臨床利尿劑「環利尿劑（Loop diuretics，如 Furosemide）」主要作用於抑制亨耳氏套上行支粗段的 Na⁺-K⁺-2Cl⁻ 共同運輸蛋白。長期或急性投予此藥後，對腎臟濃縮尿液的影響為何？",
        options: [
          { label: "A", text: "髓質滲透壓梯度大幅增強，尿液變得極度濃縮" },
          { label: "B", text: "完全阻斷腎絲球過濾作用使患者無尿" },
          { label: "C", text: "促使近曲小管改為主動分泌葡萄糖入尿液" },
          { label: "D", text: "破壞腎髓質高滲透壓梯度之建立，使集尿管水分再吸收動力銳減而產生強效利尿" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "亨耳氏套上行支粗段主動將 Na⁺/Cl⁻ 泵入間質，是逆流倍增建立 1200 mOsm/L 髓質梯度的引擎。",
            "抑制該運輸蛋白後，髓質高滲透壓梯度瓦解，即使有 ADH，集尿管亦缺乏滲透壓差回收水分，遂排出大量尿液。"
          ],
          conceptBasis: "亨耳氏套上行支粗段逆流倍增與利尿劑作用機制。",
          optionAnalysis: {
            A: "錯誤，抑制泵鹽會削弱而非增強髓質滲透壓梯度。",
            B: "錯誤，此藥作用於亨耳氏套而非阻斷腎絲球過濾。",
            C: "錯誤，不影響近曲小管葡萄糖再吸收機制。",
            D: "正確，瓦解髓質滲透壓梯度使水分無法有效再吸收，達到強效利尿降壓效果。"
          }
        }
      }
    ],
    "b3-1-u3": [
      {
        id: "bio-b3-1-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "河豚毒素（TTX）能專一性阻斷神經元軸突上的「電壓閘控 Na⁺ 通道」。若神經纖維暴露於足量河豚毒素中，即使給予超過閾值的電刺激，膜電位會出現何種反應？",
        options: [
          { label: "A", text: "無法引發快速去極化，動作電位完全被阻斷" },
          { label: "B", text: "膜電位將永遠停留在 +30 mV 無法再極化" },
          { label: "C", text: "動作電位傳導速度將加快為原本的 10 倍" },
          { label: "D", text: "電壓閘控 K⁺ 通道將代償湧入大量鉀離子產生更高峰值" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "動作電位的去極化上升支完全依賴電壓閘控 Na⁺ 通道開啟讓 Na⁺ 湧入細胞。",
            "河豚毒素堵住此通道後，軸突無法去極化至動作電位，導致神經衝動傳導癱瘓與呼吸肌麻痺。"
          ],
          conceptBasis: "電壓閘控 Na⁺ 通道在去極化中的關鍵角色。",
          optionAnalysis: {
            A: "正確，Na⁺ 無法湧入即無法形成動作電位去極化。",
            B: "錯誤，停在正電位無法再極化需要阻斷的是 K⁺ 通道或阻止 Na⁺ 通道失活，非阻斷 Na⁺ 通道開啟。",
            C: "錯誤，阻斷 Na⁺ 通道會中斷傳導而非加速。",
            D: "錯誤，細胞內 K⁺ 濃度高於細胞外，K⁺ 通道開啟只會外流造成過極化，無法代償去極化。"
          }
        }
      },
      {
        id: "bio-b3-1-u3-x2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "有機磷農藥或沙林毒氣會不可逆地抑制突觸間隙中的「乙醯膽鹼酯酶（AChE）」。此毒素作用於神經肌肉接合處時，對骨骼肌的直接影響為何？",
        options: [
          { label: "A", text: "乙醯膽鹼無法自軸突末梢釋放，肌肉鬆弛癱瘓" },
          { label: "B", text: "突觸間隙乙醯膽鹼無法分解而持續刺激肌細胞膜，導致骨骼肌痙攣性持續收縮" },
          { label: "C", text: "肌肉立即轉為由副交感神經支配並停止耗能" },
          { label: "D", text: "運動神經元髓鞘瞬間溶解而使動作電位消失" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "乙醯膽鹼酯酶（AChE）負責在訊號傳遞後迅速水解突觸間隙的乙醯膽鹼（ACh），終止興奮訊號。",
            "當 AChE 被抑制，ACh 滯留突觸間隙反覆結合肌細胞受器，引發持續去極化與劇烈肌肉痙攣。"
          ],
          conceptBasis: "化學突觸神經傳遞物之清除終止機制。",
          optionAnalysis: {
            A: "錯誤，阻斷 ACh 釋放的是肉毒桿菌毒素，非 AChE 抑制劑。",
            B: "正確，ACh 無法分解導致突觸後膜持續興奮，造成痙攣性收縮。",
            C: "錯誤，骨骼肌受體神經系統（運動神經元）支配，不會轉為副交感支配。",
            D: "錯誤，有機磷不溶解髓鞘，而是作用於突觸間隙酵素。"
          }
        }
      },
      {
        id: "bio-b3-1-u3-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "人類免疫缺乏病毒（HIV）主要經由細胞表面 CD4 受器感染並逐步摧毀「輔助 T 細胞（Th）」。當患者發展為後天免疫缺乏症候群（AIDS）後期時，其免疫系統最可能出現何種現象？",
        options: [
          { label: "A", text: "僅細胞免疫受損，體液免疫產抗體能力完全不受影響" },
          { label: "B", text: "先天皮膜屏障完全溶解，但專一性免疫更加強大" },
          { label: "C", text: "因缺乏 Th 分泌細胞激素活化 B 細胞與胞毒 T 細胞，體液免疫與細胞免疫皆嚴重癱瘓" },
          { label: "D", text: "紅血球全面轉化為漿細胞代償分泌抗體" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "輔助 T 細胞（CD4⁺ Th）位於後天專一性免疫樞紐，負責分泌細胞激素同時活化 B 細胞（體液免疫）與胞毒 T 細胞（細胞免疫）。",
            "當 Th 細胞大量遭 HIV 破壞，體液與細胞雙軌免疫皆陷入癱瘓，患者極易死於伺機性感染與罕見腫瘤。"
          ],
          conceptBasis: "輔助 T 細胞（Th）於體液免疫與細胞免疫中之樞紐地位。",
          optionAnalysis: {
            A: "錯誤，B 細胞活化與大量產高親和力抗體高度依賴 Th 細胞協助，故體液免疫亦嚴重受損。",
            B: "錯誤，HIV 主要破壞專一性免疫而非直接溶解皮膚黏膜。",
            C: "正確，Th 細胞崩潰使體液與細胞免疫雙重失效。",
            D: "錯誤，成熟紅血球無細胞核，不可能轉化為漿細胞。"
          }
        }
      },
      {
        id: "bio-b3-1-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "登山客不慎被劇毒百步蛇咬傷，送醫急診後醫師立即靜脈注射「抗百步蛇毒血清」。此醫療處置屬於何種免疫類型，且具有何種特性？",
        options: [
          { label: "A", text: "人工主動免疫，能終生產生記憶 B 細胞免疫蛇毒" },
          { label: "B", text: "自然被動免疫，來自母體胎盤轉移之 IgG" },
          { label: "C", text: "非專一性發炎防禦，對所有細菌與蛇毒皆具同等中和力" },
          { label: "D", text: "人工被動免疫，直接輸入專一性抗體立即中和毒素，但保護時效短暫且不產生記憶細胞" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "抗蛇毒血清是由免疫馬匹血漿純化出的「現成專一性抗體」，直接輸入病患體內立即中和蛇毒，屬人工被動免疫。",
            "由於未經病患自身免疫系統進行抗原辨識與記憶細胞分化，外來抗體代謝後保護力即消失。"
          ],
          conceptBasis: "人工被動免疫與主動免疫（疫苗）之區辨。",
          optionAnalysis: {
            A: "錯誤，疫苗才屬人工主動免疫並產生記憶細胞；抗血清不含抗原。",
            B: "錯誤，母體經胎盤或母乳給予胎兒抗體為「自然」被動免疫，醫院注射抗血清為「人工」被動免疫。",
            C: "錯誤，抗百步蛇毒血清只專一中和百步蛇毒，對其他蛇種無效。",
            D: "正確，精準界定人工被動免疫之速效性、專一性與無記憶性。"
          }
        }
      },
      {
        id: "bio-b3-1-u3-x5",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] mRNA 疫苗將編碼病毒棘蛋白的 mRNA 包覆於脂質奈米顆粒中注入人體肌細胞。關於此疫苗誘發免疫反應的正確路徑為何？",
        options: [
          { label: "A", text: "宿主細胞核糖體轉譯出病毒棘蛋白 → 經 MHC I 與 APC 的 MHC II 雙軌呈現 → 同時誘發體液（抗體）與細胞（Tc）免疫記憶" },
          { label: "B", text: "疫苗 mRNA 直接進入細胞核永久嵌入人類染色體 DNA 中" },
          { label: "C", text: "疫苗 mRNA 本身直接作為抗體結合並摧毀空氣中的病毒" },
          { label: "D", text: "僅能刺激先天巨噬細胞吞噬，完全無法產生記憶 B 細胞" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "mRNA 進入細胞質後由宿主核糖體轉譯出無致病力的病毒棘蛋白（不進細胞核、不改變宿主 DNA）。",
            "內生合成的棘蛋白可經 MHC I 活化 CD8⁺ Tc 細胞，釋出胞外的棘蛋白被 APC 吞噬後經 MHC II 活化 CD4⁺ Th 與 B 細胞，同時建立體液與細胞雙重記憶。"
          ],
          conceptBasis: "mRNA 疫苗分子作用與 MHC I / II 雙軌免疫活化。",
          optionAnalysis: {
            A: "正確，mRNA 疫苗於細胞質轉譯抗原蛋白，同時啟動體液與細胞專一性記憶。",
            B: "錯誤，mRNA 僅停留於細胞質轉譯後迅速降解，不進入細胞核亦不嵌入基因體。",
            C: "錯誤，mRNA 是編碼抗原的核酸模板，本身並非抗體。",
            D: "錯誤，mRNA 疫苗核心目的正是誘發高親和力中和抗體與長效記憶 B／T 細胞。"
          }
        }
      },
      {
        id: "bio-b3-1-u3-x6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 器官移植手術後，受贈者免疫系統常對外來移植器官發動排斥攻擊。造成急性器官排斥最主要的分子辨識目標與效應細胞為何？",
        options: [
          { label: "A", text: "外來器官紅血球缺少血紅素，引發巨噬細胞排斥" },
          { label: "B", text: "受贈者神經元釋放過量正腎上腺素破壞移植器官" },
          { label: "C", text: "捐贈者體細胞表面「異體 MHC 分子」遭受贈者 T 細胞（尤以胞毒 T 細胞為主）辨識為非己而發動細胞免疫攻擊" },
          { label: "D", text: "捐贈者器官缺乏葡萄糖轉運蛋白，引發肥大細胞過敏" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "除同卵雙胞胎外，每個人的主要組織相容性複合體（MHC，人類稱 HLA）高度多型性而各不相同。",
            "移植器官細胞表面的異體 MHC 會被受贈者 T 細胞辨識為外來標記，啟動強烈細胞免疫排斥，故術前須做 HLA 配對並術後使用免疫抑制劑。"
          ],
          conceptBasis: "MHC（HLA）自我辨識與移植排斥之細胞免疫機制。",
          optionAnalysis: {
            A: "錯誤，移植排斥的核心分子是組織細胞表面的 MHC，非紅血球血紅素。",
            B: "錯誤，器官排斥由免疫系統主導，非自主神經釋放正腎上腺素所致。",
            C: "正確，異體 MHC 引發 T 細胞主導的細胞免疫排斥。",
            D: "錯誤，急性移植排斥非肥大細胞 IgE 過敏反應，亦與葡萄糖轉運蛋白無關。"
          }
        }
      }
    ],
    "b3-2-u1": [
      {
        id: "bio-b3-2-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "在檢驗某野生動物族群是否正在進行「微演化」時，族群遺傳學家最直接的定量判定標準為何？",
        options: [
          { label: "A", text: "族群個體平均壽命在單一季節內增加 2 歲" },
          { label: "B", text: "族群基因庫中的「等位基因頻率（p、q）」在世代間發生顯著改變" },
          { label: "C", text: "族群在單一年度內出生率高於死亡率" },
          { label: "D", text: "族群中有個體因後天鍛鍊而肌肉更發達" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "現代綜合演化論將「微演化」明確定義為：族群基因庫中「等位基因頻率隨世代發生改變」。",
            "只要等位基因頻率偏離哈溫平衡而改變，即代表該族群正經歷演化。"
          ],
          conceptBasis: "微演化的族群遺傳學定義。",
          optionAnalysis: {
            A: "錯誤，單一季節壽命變化可能源於環境營養改善，未必反映等位基因頻率改變。",
            B: "正確，族群等位基因頻率隨世代改變是微演化的核心定義。",
            C: "錯誤，出生率大於死亡率代表族群量成長，若各基因型等比例成長則等位基因頻率不變。",
            D: "錯誤，後天鍛鍊屬於不可遺傳的表現型可塑性，不改變等位基因頻率。"
          }
        }
      },
      {
        id: "bio-b3-2-u1-x2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "某農田長期反覆噴灑同一種殺蟲劑，數年後發現該害蟲族群對該殺蟲劑產生高度抗藥性。以達爾文天擇論與現代遺傳學解釋，最正確的機制為何？",
        options: [
          { label: "A", text: "殺蟲劑誘導所有害蟲定向突變出相同的抗藥基因" },
          { label: "B", text: "害蟲為了適應環境而主動改變自身 DNA 序列" },
          { label: "C", text: "此現象屬於遺傳漂變中的創始者效應" },
          { label: "D", text: "原族群中早已隨機存在少數帶抗藥性突變的個體，殺蟲劑作為方向性天擇壓力淘汰敏感個體，使抗藥基因頻率逐代上升" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "突變是「隨機且發生在選擇壓力之前」的；殺蟲劑不會定向誘導出抗藥突變。",
            "殺蟲劑大幅淘汰不具抗藥性的個體，讓原先少數具抗藥基因的個體大量繁衍，屬於典型的「方向性天擇」。"
          ],
          conceptBasis: "隨機突變與方向性天擇（抗藥性演化）。",
          optionAnalysis: {
            A: "錯誤，環境選擇壓力（殺蟲劑）是篩選既有的隨機變異，非定向誘導突變。",
            B: "錯誤，拉馬克式「主動用進廢退」觀點不符合現代遺傳學。",
            C: "錯誤，抗藥性逐代增強具有明確適應方向性，為天擇而非隨機漂變。",
            D: "正確，準確區分隨機先存突變與方向性天擇篩選。"
          }
        }
      },
      {
        id: "bio-b3-2-u1-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "同一地區的兩種樹蛙棲息於相同池塘邊，但在繁殖季節時，甲種樹蛙於早春（2–3 月）鳴叫交配，乙種樹蛙則於初夏（5–6 月）才開始求偶繁殖，兩者因此不會自然雜交。此現象屬於哪一種生殖隔離？",
        options: [
          { label: "A", text: "合子前隔離中的「時間隔離（Temporal isolation）」" },
          { label: "B", text: "合子前隔離中的「棲地隔離」" },
          { label: "C", text: "合子後隔離中的「雜交不孕」" },
          { label: "D", text: "合子後隔離中的「雜交衰敗」" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "兩種樹蛙根本未進行交配與受精，因此屬於「合子前隔離」。",
            "兩者棲地重疊但繁殖季節錯開（早春 vs 初夏），屬於時間隔離。"
          ],
          conceptBasis: "合子前生殖隔離類型（棲地、時間、行為、機械、配子）。",
          optionAnalysis: {
            A: "正確，繁殖時期錯開阻斷交配屬於時間隔離。",
            B: "錯誤，題幹明言兩者棲息於相同池塘邊，非棲地隔離。",
            C: "錯誤，兩者未曾形成受精卵與雜交後代，不屬合子後隔離。",
            D: "錯誤，雜交衰敗指 F2 代以後雜交體存活或生殖力下降，與題意不符。"
          }
        }
      },
      {
        id: "bio-b3-2-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "科學家調查某海島鳥類族群：原始族群共有 1000 隻，基因型分布為 AA = 360 隻、Aa = 480 隻、aa = 160 隻。若要直接計算該族群目前的等位基因頻率 p（A）與 q（a），不依賴哈溫平衡假設也能求得的精確值為何？",
        options: [
          { label: "A", text: "p = 0.36，q = 0.16" },
          { label: "B", text: "p = 0.60，q = 0.40" },
          { label: "C", text: "p = 0.48，q = 0.52" },
          { label: "D", text: "p = 0.84，q = 0.16" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "二倍體族群總等位基因數 = 1000 × 2 = 2000 個。",
            "A 基因總數 = 2 × 360 + 480 = 1200，故 p = 1200 / 2000 = 0.60；q = 1 − 0.60 = 0.40。（且 0.6² = 0.36、2×0.6×0.4 = 0.48、0.4² = 0.16，此族群亦恰好處於哈溫平衡）。"
          ],
          conceptBasis: "由基因型個體數直接計數等位基因頻率。",
          optionAnalysis: {
            A: "錯誤，0.36 與 0.16 是 AA 與 aa 的基因型頻率，漏算雜合子且相加不等於 1。",
            B: "正確，p = (720 + 480) / 2000 = 0.60，q = 0.40。",
            C: "錯誤，0.48 是雜合子 Aa 的基因型頻率。",
            D: "錯誤，0.84 是顯性表現型（AA + Aa）的總比例。"
          }
        }
      },
      {
        id: "bio-b3-2-u1-x5",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 某島嶼原有一穩定大族群，今因強烈颱風將 15 隻個體吹送至百公里外的無人荒島建立新族群；幾代後發現該新族群中原本罕見的隱性白化等位基因頻率竟高達 30%。下列推論何者最合理？",
        options: [
          { label: "A", text: "新荒島陽光強烈，迫使鳥類定向突變為白化以反射陽光" },
          { label: "B", text: "大量個體持續往返兩島造成強烈基因流所致" },
          { label: "C", text: "屬遺傳漂變中的「創始者效應」，因首批拓殖的 15 隻個體恰好隨機攜帶較高比例的白化等位基因" },
          { label: "D", text: "證明該新族群完全符合哈溫平衡的五大假設" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "極少數個體自原族群遷出至新棲地建立孤立族群，其基因庫因隨機抽樣誤差而顯著偏離原族群，稱為「創始者效應」。",
            "此為遺傳漂變的經典表現，屬於非適應性的隨機事件。"
          ],
          conceptBasis: "創始者效應與遺傳漂變之辨析。",
          optionAnalysis: {
            A: "錯誤，環境不會引發定向突變，且白化通常不利偽裝與抗紫外線。",
            B: "錯誤，持續基因流會使新島頻率趨近原大族群，而非暴增至 30%。",
            C: "正確，少數拓殖個體的隨機抽樣偏差導致罕見基因頻率飆升，為典型創始者效應。",
            D: "錯誤，小族群抽樣誤差正是違反哈溫平衡「族群極大」假設。"
          }
        }
      },
      {
        id: "bio-b3-2-u1-x6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 分子時鐘（Molecular clock）常被用於估算兩個親緣物種的分歧年代。下列哪一類基因序列的演化速率最穩定、最適合用來校準分子時鐘？",
        options: [
          { label: "A", text: "承受極端強烈方向性天擇的免疫抗體可變區基因" },
          { label: "B", text: "在兩物種間完全零突變、100% 絕對保守的基因" },
          { label: "C", text: "僅存在於單一物種內的獨有轉位子序列" },
          { label: "D", text: "主要受中性突變與遺傳漂變主導、幾乎不受天擇干擾的同義置換位點或偽基因序列" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "木村資生（Motoo Kimura）的中性演化理論指出，不改變胺基酸的同義突變或無功能偽基因不受天擇加減速影響，其固定速率近似等於突變率本身，隨時間呈穩定線性累積。",
            "因此中性序列最適合當作估算物種分歧時間的「分子時鐘」。"
          ],
          conceptBasis: "中性演化理論與分子時鐘校準條件。",
          optionAnalysis: {
            A: "錯誤，受強烈天擇影響的基因演化速率會隨環境劇烈波動，無法當均勻時鐘。",
            B: "錯誤，完全沒有突變差異的序列無法量測時間推移。",
            C: "錯誤，分子時鐘必須比對兩物種共有的同源序列。",
            D: "正確，中性突變以相對恆定速率累積，最符合分子時鐘假設。"
          }
        }
      }
    ],
    "b3-2-u2": [
      {
        id: "bio-b3-2-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "比較典型 r 策略（如蒲公英、果蠅）與 K 策略（如大象、紅檜）生物的生活史特徵，下列敘述何者正確？",
        options: [
          { label: "A", text: "r 策略物種通常體型小、成熟快、產子數極多、親代撫育少，擅長快速拓殖不穩定環境" },
          { label: "B", text: "r 策略物種通常壽命極長、初次生殖年齡晚，呈第 I 型存活曲線" },
          { label: "C", text: "K 策略物種幾乎不投資親代撫育，幼期死亡率達 99% 以上" },
          { label: "D", text: "K 策略物種僅出現於初級演替最前期的裸岩環境" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "r 策略追求高內稟成長率（r）：小體型、早熟、多產、短命、少撫育，偏向第 III 型存活曲線，適合變動大的環境。",
            "K 策略追求在接近環境負荷量（K）時的高度競爭力：大體型、晚熟、少產、高撫育、長壽，偏向第 I 型存活曲線。"
          ],
          conceptBasis: "r 選擇與 K 選擇生活史策略對照。",
          optionAnalysis: {
            A: "正確，完整概括 r 策略生物的生活史與生態適應特徵。",
            B: "錯誤，長壽、晚熟與第 I 型曲線為 K 策略特徵。",
            C: "錯誤，K 策略投入極高親代撫育，幼期存活率高。",
            D: "錯誤，K 策略物種主要優勢於演替後期的穩定顛峰群集。"
          }
        }
      },
      {
        id: "bio-b3-2-u2-x2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "加拿大山貓（捕食者）與雪靴兔（獵物）的族群數量長期呈現約 10 年為週期的波動，且山貓的高峰總是略微滯後於雪靴兔的高峰。下列關於此捕食—獵物動態循環的推論，何者正確？",
        options: [
          { label: "A", text: "雪靴兔數量變化完全不受食物植物或山貓影響，屬於純隨機雜訊" },
          { label: "B", text: "獵物增加提供捕食者豐富食物使山貓隨之增長；過多山貓加強捕食並疊加獵物食物短缺，促使雪靴兔下降後山貓也跟著減少" },
          { label: "C", text: "捕食者數量永遠大於獵物數量，形成倒立族群循環" },
          { label: "D", text: "若將所有山貓完全撲殺，雪靴兔將永遠維持在無限高數量而不崩潰" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "捕食者與獵物間存在具時間延遲的負回饋交互作用（Lotka-Volterra 動態）。",
            "雪靴兔先因資源充裕增加 → 山貓食物增加而滯後增長 → 捕食壓力＋冬季植物過度啃食使兔群暴跌 → 山貓因飢荒滯後減少，進入下一循環。"
          ],
          conceptBasis: "捕食者—獵物週期性族群波動與滯後效應。",
          optionAnalysis: {
            A: "錯誤，兩者呈現高度規律且具時間滯後的週期耦合。",
            B: "正確，清楚說明獵物與捕食者互相牽制的負回饋循環。",
            C: "錯誤，受能量金字塔限制，獵物數量遠多於捕食者。",
            D: "錯誤，移除天敵後雪靴兔會因過度繁殖耗盡植被並爆發疾病而劇烈崩潰。"
          }
        }
      },
      {
        id: "bio-b3-2-u2-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "北美洲某潮間帶岩石生態系中，海星（Pisaster）以優勢種貽貝為食。生態學家佩因（Paine）將海星全面移除後，貽貝迅速佔滿岩石並排擠掉原本共存的十多種藻類與無脊椎動物，導致物種多樣性暴跌。此實驗顯示海星扮演下列何種生態角色？",
        options: [
          { label: "A", text: "初級演替先驅種" },
          { label: "B", text: "基礎生產者" },
          { label: "C", text: "關鍵物種（Keystone species）" },
          { label: "D", text: "外來入侵種" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "關鍵物種雖然族群量或生物量不一定最大，但對維持整個群集結構與物種多樣性具有不成比例的決定性影響。",
            "海星透過捕食壓制競爭強勢的貽貝，防止競爭排斥發生，一旦移除即導致群集多樣性崩盤，為關鍵物種經典案例。"
          ],
          conceptBasis: "關鍵物種（Keystone species）與捕食維持多樣性機制。",
          optionAnalysis: {
            A: "錯誤，海星為高階消費者，非初級演替先驅種。",
            B: "錯誤，海星屬異營動物而非光合自營生產者。",
            C: "正確，海星藉由抑制優勢競爭者（貽貝）維繫群集高多樣性，是典型關鍵物種。",
            D: "錯誤，海星是該潮間帶的原生關鍵捕食者。"
          }
        }
      },
      {
        id: "bio-b3-2-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "某群集由 4 種植物（甲、乙、丙、丁）組成，樣區一的個體比例為 25% : 25% : 25% : 25%，樣區二的個體比例為 91% : 3% : 3% : 3%。關於兩樣區物種豐富度與物種均勻度的比較，下列何者正確？",
        options: [
          { label: "A", text: "樣區二物種豐富度高於樣區一" },
          { label: "B", text: "樣區二物種均勻度高於樣區一，故多樣性指數較高" },
          { label: "C", text: "兩樣區物種豐富度與均勻度皆完全相同" },
          { label: "D", text: "兩樣區物種豐富度相同（皆為 4 種），但樣區一物種均勻度顯著高於樣區二，故物種多樣性較高" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "物種多樣性包含兩大構面：物種豐富度（物種總數 S）與物種均勻度（各物種相對多度的平均程度）。",
            "兩樣區皆含 4 種植物（豐富度相同），但樣區一各占 25% 達最高均勻度，故其香農（Shannon）或辛普森（Simpson）多樣性指數均高於樣區二。"
          ],
          conceptBasis: "物種豐富度、均勻度與群集多樣性判定。",
          optionAnalysis: {
            A: "錯誤，兩樣區皆有 4 種植物，物種豐富度相等。",
            B: "錯誤，樣區二由甲種壟斷 91%，均勻度極低。",
            C: "錯誤，兩者均勻度差異懸殊。",
            D: "正確，豐富度相同時，分布愈均勻的群集其物種多樣性愈高。"
          }
        }
      },
      {
        id: "bio-b3-2-u2-x5",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 加拉巴哥群島的兩種地雀，在分別獨居於不同島嶼（異域）時，兩者的喙深分布高度重疊；但當兩者共存於同一島嶼（同域）時，一種演化出明顯較淺的喙、另一種演化出明顯較深的喙，不再重疊。此演化與生態現象稱為何？",
        options: [
          { label: "A", text: "警戒色擬態（貝氏擬態）" },
          { label: "B", text: "性狀置換（Character displacement）" },
          { label: "C", text: "初級生態演替" },
          { label: "D", text: "瓶頸效應" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "當兩個競爭物種同域共存時，為減少生態棲位重疊與種間競爭，天擇會偏好形態差異較大的個體，使兩物種在同域區的形態差異顯著大於異域區。",
            "此現象稱為「性狀置換（Character displacement）」，是過去種間競爭留下的演化印記。"
          ],
          conceptBasis: "競爭排斥、資源分配與性狀置換。",
          optionAnalysis: {
            A: "錯誤，貝氏擬態指無毒物種模仿有毒物種警戒色以躲避天敵。",
            B: "正確，同域共存物種因種間競爭促使喙深分化減輕重疊，為典型性狀置換。",
            C: "錯誤，生態演替指群集物種隨時間更迭，非單一物種形態分化。",
            D: "錯誤，瓶頸效應指族群驟減引起的隨機基因流失。"
          }
        }
      },
      {
        id: "bio-b3-2-u2-x6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 某國人口年齡結構金字塔呈現「底部窄小、中上部寬大」的倒鐘形（縮減型）。若無大規模外來移民，該國未來 30 年人口動態最可能出現何種趨勢？",
        options: [
          { label: "A", text: "人口總數將呈 J 型指數爆炸成長" },
          { label: "B", text: "幼年人口比例迅速超越老年人口" },
          { label: "C", text: "環境負荷量 K 將因此自動倍增" },
          { label: "D", text: "生育率低於替代水準，未來勞動人口縮減、人口老化加劇並步入負成長" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "年齡結構金字塔可預測未來族群趨勢：正金字塔（底寬）為成長型、鐘形為穩定型、倒鐘形（底窄）為衰退／縮減型。",
            "底部（0–14 歲）窄小意味著未來進入育齡期與勞動市場的人口逐年減少，老化比例上升且總人口轉為負成長。"
          ],
          conceptBasis: "族群年齡結構金字塔與未來動態預測。",
          optionAnalysis: {
            A: "錯誤，J 型爆炸成長對應底部極寬的正金字塔。",
            B: "錯誤，底窄代表幼年人口已低於中老年人口。",
            C: "錯誤，年齡結構不會使環境負荷量自動倍增。",
            D: "正確，縮減型金字塔預示少子化、高齡化與人口負成長。"
          }
        }
      }
    ],
    "b3-2-u3": [
      {
        id: "bio-b3-2-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "比較熱帶雨林、溫帶落葉林、沙漠與大洋開放海域四種生態系的「單位面積淨初級生產量（NPP，g/m²/yr）」，下列何者最高？",
        options: [
          { label: "A", text: "熱帶雨林（高溫、充沛降雨與強烈日照）" },
          { label: "B", text: "極端乾燥沙漠" },
          { label: "C", text: "缺乏營養鹽的遠洋開放海域" },
          { label: "D", text: "極地寒原（苔原）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "陸域單位面積淨初級生產量（NPP）主要受溫度、水分與光照限制；熱帶雨林終年高溫多雨、日照充足，單位面積 NPP 高居陸域生態系之冠（約 2200 g/m²/yr）。",
            "遠洋開放海域雖因總面積占地球約 65% 而貢獻極大「全球總量」，但因表層缺乏氮、磷、鐵等營養鹽，其「單位面積」NPP 其實相當低（類似沙漠）。"
          ],
          conceptBasis: "全球主要生態系單位面積 NPP 比較。",
          optionAnalysis: {
            A: "正確，熱帶雨林與沼澤／珊瑚礁同屬單位面積 NPP 最高的生態系。",
            B: "錯誤，沙漠嚴重缺水，單位面積 NPP 極低。",
            C: "錯誤，遠洋海域「總量」大但「單位面積」因缺營養鹽而很低。",
            D: "錯誤，寒原低溫且生長季極短，單位面積 NPP 很低。"
          }
        }
      },
      {
        id: "bio-b3-2-u3-x2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "豆科植物根瘤內共生的「根瘤菌」所含的固氮酶對氧氣極為敏感，一旦暴露在高濃度游離氧中便會失活。豆科植物演化出下列何種精巧機制來保護固氮酶同時又供給根瘤菌呼吸所需氧氣？",
        options: [
          { label: "A", text: "讓根瘤完全處於無水乾燥狀態以阻絕氧氣" },
          { label: "B", text: "在根瘤內大量進行光合作用以消耗所有氧氣" },
          { label: "C", text: "合成高親和力的「豆血紅素（Leghemoglobin）」，結合游離氧以維持低游離氧濃度並穩定輸送氧供細菌呼吸" },
          { label: "D", text: "由根瘤菌分泌強酸溶解周圍空氣中的氧分子" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "固氮作用（N₂ → 2NH₃）極耗 ATP，需要根瘤菌行有氧呼吸產能，但固氮酶又怕高濃度游離氧破壞。",
            "豆科植物根瘤合成粉紅色的「豆血紅素」，像肌肉肌紅蛋白般緩衝氧分壓：維持極低游離 O₂ 保護固氮酶，同時穩定運氧給細菌呼吸。"
          ],
          conceptBasis: "豆科植物與根瘤菌互利共生及豆血紅素隔氧機制。",
          optionAnalysis: {
            A: "錯誤，無水狀態會導致植物與細菌代謝停擺。",
            B: "錯誤，光合作用會「釋放」氧氣而非消耗氧氣，且地下根部無光照。",
            C: "正確，豆血紅素精準調控低游離氧濃度並穩定供氧進行有氧呼吸。",
            D: "錯誤，強酸無法消除氧氣且會殺死根細胞。"
          }
        }
      },
      {
        id: "bio-b3-2-u3-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "全球大氣 CO₂ 濃度（夏威夷毛納羅亞觀測站「基林曲線」）除了逐年上升外，在單一年度內亦呈現明顯的季節性鋸齒波動：北半球夏末降至谷底、春初升至高峰。造成此季節性波動的最主要原因為何？",
        options: [
          { label: "A", text: "北半球陸地與溫帶森林面積廣大，春夏植物旺盛光合作用大量吸收 CO₂，秋冬落葉呼吸大於光合使 CO₂ 回升" },
          { label: "B", text: "地球在夏季完全停止工業排放與汽車行駛" },
          { label: "C", text: "夏季海洋全面結冰將 CO₂ 封存於海底" },
          { label: "D", text: "冬季火山爆發次數必然是夏季的 100 倍" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "北半球陸地面積與溫帶／寒帶森林遠大於南半球，主導全球陸域季節性碳通量。",
            "北半球春夏季植物生長茂盛，光合固碳速率大於呼吸釋碳，使大氣 CO₂ 下降至秋初最低；秋冬季植物休眠落葉，分解與呼吸釋碳大於光合，使 CO₂ 回升。"
          ],
          conceptBasis: "碳循環季節性波動與北半球植被光合／呼吸平衡。",
          optionAnalysis: {
            A: "正確，北半球廣大森林的季節性光合與呼吸消長造就基林曲線的年度鋸齒。",
            B: "錯誤，人類工業與交通排放在夏季並未停止。",
            C: "錯誤，北半球夏季氣溫升高，海冰融化而非結冰。",
            D: "錯誤，火山活動不具固定季節週期。"
          }
        }
      },
      {
        id: "bio-b3-2-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "某海域近年因過度捕撈頂級掠食魚類（如鮪魚、鯊魚），導致次級消費者（中型魚）暴增、初級消費者（浮游動物）銳減，進而引發底層浮游藻類大量增生。此種由食物鏈頂端向下逐級影響各階層的現象稱為何？",
        options: [
          { label: "A", text: "生物放大作用" },
          { label: "B", text: "營養級聯效應（Trophic cascade）" },
          { label: "C", text: "初級生態演替" },
          { label: "D", text: "哈溫平衡" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "高階捕食者數量變動，透過捕食鏈由上而下（Top-down）引起交替的正負連鎖效應（頂級↓ → 次級↑ → 初級↓ → 生產者↑），稱為營養級聯效應。",
            "這顯示保育頂級掠食者對維持整個生態系平衡至關重要。"
          ],
          conceptBasis: "由上而下調控與營養級聯效應（Trophic cascade）。",
          optionAnalysis: {
            A: "錯誤，生物放大是指持久性毒素濃度隨食物鏈上升而倍增。",
            B: "正確，移除頂級掠食者引發由上而下交替變化的連鎖效應即為營養級聯。",
            C: "錯誤，此為食物網營養結構變動，非裸岩初級演替。",
            D: "錯誤，哈溫平衡屬於族群遺傳學等位基因頻率模型。"
          }
        }
      },
      {
        id: "bio-b3-2-u3-x5",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 某生態實驗室以「黑白瓶法」測定湖泊表層水體的浮游藻類初級生產量：初始溶氧量為 6.0 mg/L，置於光照下 24 小時後，透明白瓶溶氧升至 9.2 mg/L，不透光黑瓶溶氧降至 4.4 mg/L。該水體的淨初級生產量（NPP）與總初級生產量（GPP）各為多少 mg O₂/L/day？",
        options: [
          { label: "A", text: "NPP = 4.8，GPP = 3.2" },
          { label: "B", text: "NPP = 1.6，GPP = 3.2" },
          { label: "C", text: "NPP = 3.2，GPP = 4.8" },
          { label: "D", text: "NPP = 9.2，GPP = 13.6" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "白瓶同時進行光合作用與呼吸作用，其溶氧淨增量即為淨初級生產量：NPP = 9.2 − 6.0 = 3.2 mg/L/day。",
            "黑瓶無光照僅行呼吸作用，其溶氧減少量即為呼吸消耗量：R = 6.0 − 4.4 = 1.6 mg/L/day。",
            "故總初級生產量 GPP = NPP + R = 3.2 + 1.6 = 4.8 mg/L/day（亦等於白瓶減黑瓶：9.2 − 4.4 = 4.8）。"
          ],
          conceptBasis: "黑白瓶溶氧法計算 NPP、R 與 GPP。",
          optionAnalysis: {
            A: "錯誤，將 GPP（4.8）與 NPP（3.2）兩數值寫反。",
            B: "錯誤，1.6 是呼吸消耗量 R，非淨初級生產量 NPP。",
            C: "正確，NPP = 白 − 初 = 3.2，R = 初 − 黑 = 1.6，GPP = 白 − 黑 = 4.8。",
            D: "錯誤，未扣除初始溶氧基準值 6.0 mg/L。"
          }
        }
      },
      {
        id: "bio-b3-2-u3-x6",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "分科素養",
        stem: "[超綱延伸] 保育生物學中，針對極度瀕危且棲地已遭嚴重破壞的物種（如圈養繁殖並保存基因樣本於冷凍基因庫），與原地劃設國家公園保護棲地相比，下列關於「移地保育（Ex-situ）」與「就地保育（In-situ）」的敘述何者正確？",
        options: [
          { label: "A", text: "移地保育可完全取代就地保育，從此無需保護原始森林" },
          { label: "B", text: "就地保育是指將物種全面移出原生棲地並飼養於動物園內" },
          { label: "C", text: "移地保育族群因個體數龐大，完全不會發生近親交配或遺傳漂變" },
          { label: "D", text: "就地保育能在自然棲地中同時保存物種與其生態系交互關係；移地保育則作為緊急救援與種原保存的輔助防線" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "就地保育（In-situ，如國家公園、自然保留區）直接保護原生棲地與整體生態系，讓物種持續在自然天擇下演化，是最根本有效的策略。",
            "移地保育（Ex-situ，如動物園、植物園、種子庫）適用於野外族群瀕臨滅絕時的緊急救援與繁殖復育，但易面臨小族群近交與適應圈養環境等限制。"
          ],
          conceptBasis: "就地保育與移地保育之定位與互補關係。",
          optionAnalysis: {
            A: "錯誤，移地保育無法保存完整生態系交互網，絕不能取代就地保育。",
            B: "錯誤，將物種移至動物園飼養屬於移地保育，而非就地保育。",
            C: "錯誤，圈養族群通常規模很小，極易面臨近親交配與遺傳漂變問題。",
            D: "正確，精準界定就地保育為核心根本、移地保育為緊急輔助防線。"
          }
        }
      }
    ]
  };

  // 確保每題靜態題皆顯式具備 questionType: "literacy"
  Object.keys(staticByUnit).forEach(function (uid) {
    staticByUnit[uid].forEach(function (q) {
      q.questionType = "literacy";
    });
  });

  var generators = [
    // ================= b3-1-u1 (Ch1) 3 組 =================
    {
      templateId: "bio-b3-1-u1-g1",
      unitId: "b3-1-u1",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var hrs = [60, 65, 70, 72, 75, 80, 84, 90, 68, 76];
        var svs = [60, 65, 70, 75, 80, 85, 90];
        var hr = hrs[idx % hrs.length];
        var sv = svs[(idx * 3 + 1) % svs.length];
        var coL = (hr * sv) / 1000;
        var wrongHalf = coL * 0.5;
        var wrongDouble = coL * 2;
        var wrongSum = (hr + sv) / 10;

        var packed = packOptions(
          [
            {
              text: fmt(coL, 2) + " L/min",
              isCorrect: true,
              reason: "正確，心輸出量 CO = HR × SV = " + hr + " × " + sv + " mL/min = " + fmt(coL, 2) + " L/min。"
            },
            {
              text: fmt(wrongHalf, 2) + " L/min",
              isCorrect: false,
              reason: "錯誤，誤將心輸出量除以 2，未直接以心率乘以心搏量計算。"
            },
            {
              text: fmt(wrongDouble, 2) + " L/min",
              isCorrect: false,
              reason: "錯誤，誤將左、右心室輸出量相加而重複計算為 2 倍（心輸出量以單一心室計）。"
            },
            {
              text: fmt(wrongSum, 2) + " L/min",
              isCorrect: false,
              reason: "錯誤，公式應為心率與心搏量相乘而非相加。"
            }
          ],
          idx
        );

        return {
          id: "bio-b3-1-u1-g1-v" + (idx + 1),
          templateId: "bio-b3-1-u1-g1",
          unitId: "b3-1-u1",
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "某受試者靜息時心率（HR）為每分鐘 " +
            hr +
            " 次，左心室每次收縮的心搏量（SV）為 " +
            sv +
            " mL。則該受試者的心輸出量（CO）為多少 L/min？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "心輸出量定義為單一心室每分鐘泵出的血量：CO = HR × SV。",
              "代入計算：CO = " + hr + " 次/min × " + sv + " mL/次 = " + hr * sv + " mL/min = " + fmt(coL, 2) + " L/min。"
            ],
            conceptBasis: "心輸出量公式 CO = HR × SV 與單位換算（1 L = 1000 mL）。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-1-u1-g2",
      unitId: "b3-1-u1",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var freqs = [12, 14, 15, 16, 18, 20, 22, 24];
        var vts = [400, 450, 500, 550, 600, 650, 700];
        var vds = [120, 140, 150, 160];
        var f = freqs[idx % freqs.length];
        var vt = vts[(idx * 2 + 1) % vts.length];
        var vd = vds[(idx * 3) % vds.length];
        var va = f * (vt - vd);
        var totalVent = f * vt;
        var deadVent = f * vd;
        var wrongAdd = f * (vt + vd);

        var packed = packOptions(
          [
            {
              text: va + " mL/min",
              isCorrect: true,
              reason: "正確，有效肺泡通氣量 = " + f + " × (" + vt + " − " + vd + ") = " + va + " mL/min。"
            },
            {
              text: totalVent + " mL/min",
              isCorrect: false,
              reason: "錯誤，此為未扣除解剖死腔的每分鐘總通氣量（f × VT）。"
            },
            {
              text: deadVent + " mL/min",
              isCorrect: false,
              reason: "錯誤，此為每分鐘滯留於解剖死腔的無效通氣量（f × VD）。"
            },
            {
              text: wrongAdd + " mL/min",
              isCorrect: false,
              reason: "錯誤，應從潮氣容積「扣除」解剖死腔而非相加。"
            }
          ],
          idx + 1
        );

        return {
          id: "bio-b3-1-u1-g2-v" + (idx + 1),
          templateId: "bio-b3-1-u1-g2",
          unitId: "b3-1-u1",
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "某受檢者呼吸頻率為每分鐘 " +
            f +
            " 次，每次呼吸的潮氣容積（VT）為 " +
            vt +
            " mL，解剖死腔容積（VD）為 " +
            vd +
            " mL。則其每分鐘「有效肺泡通氣量」為多少 mL/min？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "每次吸氣須先扣除滯留於傳導氣道（解剖死腔 VD）的空氣，剩餘才進入肺泡交換氣體。",
              "有效肺泡通氣量 = f × (VT − VD) = " + f + " × (" + vt + " − " + vd + ") = " + va + " mL/min。"
            ],
            conceptBasis: "肺泡有效通氣量公式 VA = f × (VT − VD)。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-1-u1-g3",
      unitId: "b3-1-u1",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var pcs = [32, 34, 36, 38, 40, 42];
        var pics = [22, 24, 25, 26, 28];
        var pifs = [1, 2, 3];
        var piifs = [2, 3, 4, 5];
        var pc = pcs[idx % pcs.length];
        var pic = pics[(idx * 2 + 1) % pics.length];
        var pif = pifs[(idx * 3) % pifs.length];
        var piif = piifs[(idx * 5 + 2) % piifs.length];
        // Net filtration pressure = (Pc - Pif) - (pic - piif)
        var nfp = pc - pif - (pic - piif);
        var wrongNoIf = pc - pic;
        var wrongFlip = pc - pif + (pic - piif);
        var wrongSubAll = pc - pif - pic - piif;
        // 確保四個選項嚴格互異
        if (wrongNoIf === nfp) {
          wrongNoIf = nfp + 5;
        }
        if (wrongSubAll === nfp || wrongSubAll === wrongNoIf) {
          wrongSubAll = nfp - 7;
        }

        var packed = packOptions(
          [
            {
              text: "+" + nfp + " mmHg（淨濾出）",
              isCorrect: true,
              reason: "正確，Pnet = (Pc − Pif) − (πc − πif) = (" + pc + " − " + pif + ") − (" + pic + " − " + piif + ") = +" + nfp + " mmHg，呈淨濾出。"
            },
            {
              text: "+" + wrongNoIf + " mmHg（淨濾出）",
              isCorrect: false,
              reason: "錯誤，遺漏了組織液靜水壓與組織液膠體滲透壓的修正項。"
            },
            {
              text: "+" + wrongFlip + " mmHg（淨濾出）",
              isCorrect: false,
              reason: "錯誤，血漿膠體滲透壓將水分拉回微血管，應為減項而非加項。"
            },
            {
              text: (wrongSubAll >= 0 ? "+" : "") + wrongSubAll + " mmHg（" + (wrongSubAll >= 0 ? "淨濾出" : "淨回收") + "）",
              isCorrect: false,
              reason: "錯誤，組織液膠體滲透壓（πif）傾向將水拉出微血管，計算符號有誤。"
            }
          ],
          idx + 2
        );

        return {
          id: "bio-b3-1-u1-g3-v" + (idx + 1),
          templateId: "bio-b3-1-u1-g3",
          unitId: "b3-1-u1",
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化計算",
          stem:
            "[超綱延伸] 測得某組織微血管動脈端的史塔林力參數如下：微血管靜水壓 Pc = " +
            pc +
            " mmHg、組織液靜水壓 Pif = " +
            pif +
            " mmHg、血漿膠體滲透壓 πc = " +
            pic +
            " mmHg、組織液膠體滲透壓 πif = " +
            piif +
            " mmHg。則此處的淨濾過壓（Pnet）為多少？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "完整史塔林方程式：Pnet = (Pc − Pif) − (πc − πif)，正值代表淨濾出、負值代表淨回收。",
              "代入數值：Pnet = (" + pc + " − " + pif + ") − (" + pic + " − " + piif + ") = +" + nfp + " mmHg（淨濾出）。"
            ],
            conceptBasis: "完整史塔林力微血管濾過壓方程式。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ================= b3-1-u2 (Ch2) 3 組 =================
    {
      templateId: "bio-b3-1-u2-g1",
      unitId: "b3-1-u2",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var pgcs = [52, 55, 58, 60, 62, 65];
        var pbss = [12, 14, 15, 16, 18];
        var pigs = [26, 28, 30, 32];
        var pgc = pgcs[idx % pgcs.length];
        var pbs = pbss[(idx * 2 + 1) % pbss.length];
        var pig = pigs[(idx * 3) % pigs.length];
        var nfp = pgc - pbs - pig;
        var wrongNoPbs = pgc - pig;
        var wrongNoPig = pgc - pbs;
        var wrongAdd = pgc + pbs + pig;

        var packed = packOptions(
          [
            {
              text: nfp + " mmHg",
              isCorrect: true,
              reason: "正確，腎絲球淨過濾壓 NFP = PGC − PBS − πGC = " + pgc + " − " + pbs + " − " + pig + " = " + nfp + " mmHg。"
            },
            {
              text: wrongNoPbs + " mmHg",
              isCorrect: false,
              reason: "錯誤，漏扣鮑氏囊靜水壓（PBS）。"
            },
            {
              text: wrongNoPig + " mmHg",
              isCorrect: false,
              reason: "錯誤，漏扣腎絲球血漿膠體滲透壓（πGC）。"
            },
            {
              text: wrongAdd + " mmHg",
              isCorrect: false,
              reason: "錯誤，鮑氏囊靜水壓與血漿膠體滲透壓皆抵抗過濾，應扣除而非相加。"
            }
          ],
          idx
        );

        return {
          id: "bio-b3-1-u2-g1-v" + (idx + 1),
          templateId: "bio-b3-1-u2-g1",
          unitId: "b3-1-u2",
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "某受檢者腎絲球微血管血壓（PGC）為 " +
            pgc +
            " mmHg，鮑氏囊靜水壓（PBS）為 " +
            pbs +
            " mmHg，血漿膠體滲透壓（πGC）為 " +
            pig +
            " mmHg（鮑氏囊滲透壓忽略不計）。則其腎絲球淨過濾壓（NFP）為多少 mmHg？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "腎絲球淨過濾壓 NFP = PGC − (PBS + πGC)。",
              "代入計算：NFP = " + pgc + " − (" + pbs + " + " + pig + ") = " + nfp + " mmHg。"
            ],
            conceptBasis: "腎絲球過濾動力與阻力平衡公式。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-1-u2-g2",
      unitId: "b3-1-u2",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var gfrs = [100, 110, 120, 125, 130, 140]; // mL/min -> *1.44 L/day
        var urines = [1.2, 1.5, 1.8, 2.0, 2.4]; // L/day
        var gfr = gfrs[idx % gfrs.length];
        var urine = urines[(idx * 2 + 1) % urines.length];
        var dayFilt = (gfr * 1440) / 1000;
        var reabsPct = ((dayFilt - urine) / dayFilt) * 100;
        var wrongExcrPct = (urine / dayFilt) * 100;
        var wrongSub10 = reabsPct - 10;
        var wrongSub5 = reabsPct - 5;

        var packed = packOptions(
          [
            {
              text: "日濾液 " + fmt(dayFilt, 1) + " L，水分再吸收率約 " + fmt(reabsPct, 1) + "%",
              isCorrect: true,
              reason: "正確，每日濾液 = " + gfr + " × 1440 / 1000 = " + fmt(dayFilt, 1) + " L，再吸收率 = (" + fmt(dayFilt, 1) + " − " + fmt(urine, 1) + ") / " + fmt(dayFilt, 1) + " ≈ " + fmt(reabsPct, 1) + "%。"
            },
            {
              text: "日濾液 " + fmt(dayFilt, 1) + " L，水分再吸收率約 " + fmt(wrongExcrPct, 1) + "%",
              isCorrect: false,
              reason: "錯誤，該百分比是排泄率（尿量／濾液量），而非再吸收率。"
            },
            {
              text: "日濾液 " + fmt(dayFilt / 2, 1) + " L，水分再吸收率約 " + fmt(wrongSub5, 1) + "%",
              isCorrect: false,
              reason: "錯誤，每日為 24 小時（1440 分鐘），誤用 12 小時換算。"
            },
            {
              text: "日濾液 " + fmt(dayFilt, 1) + " L，水分再吸收率約 " + fmt(wrongSub10, 1) + "%",
              isCorrect: false,
              reason: "錯誤，健康腎臟對濾液水分的再吸收率極高（約 98–99%），此值明顯低估。"
            }
          ],
          idx + 1
        );

        return {
          id: "bio-b3-1-u2-g2-v" + (idx + 1),
          templateId: "bio-b3-1-u2-g2",
          unitId: "b3-1-u2",
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "某健康成人雙腎之腎絲球濾過率（GFR）為 " +
            gfr +
            " mL/min，當日實際總排尿量為 " +
            fmt(urine, 1) +
            " L。則該日腎絲球過濾總液量與腎小管水分再吸收百分比分別最接近下列何者？（1 天 = 1440 分鐘）",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "每日腎絲球總濾液量 = " + gfr + " mL/min × 1440 min/day = " + fmt(dayFilt, 1) + " L。",
              "水分再吸收量 = " + fmt(dayFilt, 1) + " − " + fmt(urine, 1) + " = " + fmt(dayFilt - urine, 1) + " L，再吸收率 = (" + fmt(dayFilt - urine, 1) + " / " + fmt(dayFilt, 1) + ") × 100% ≈ " + fmt(reabsPct, 1) + "%。"
            ],
            conceptBasis: "GFR 換算日濾液量與水分再吸收百分比。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-1-u2-g3",
      unitId: "b3-1-u2",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var filtList = [120, 150, 180, 200, 240, 300];
        var reabsList = [40, 50, 60, 75, 80];
        var secList = [25, 35, 45, 55, 65];
        var f = filtList[idx % filtList.length];
        var r = reabsList[(idx * 2 + 1) % reabsList.length];
        var s = secList[(idx * 3 + 2) % secList.length];
        var e = f - r + s;
        var wrongNoSec = f - r;
        var wrongSubSec = f - r - s;
        var wrongAddAll = f + r + s;

        var packed = packOptions(
          [
            {
              text: e + " mg/min",
              isCorrect: true,
              reason: "正確，排泄速率 E = 過濾 F − 再吸收 R + 分泌 S = " + f + " − " + r + " + " + s + " = " + e + " mg/min。"
            },
            {
              text: wrongNoSec + " mg/min",
              isCorrect: false,
              reason: "錯誤，遺漏了腎小管主動分泌入管腔的量（+S）。"
            },
            {
              text: wrongSubSec + " mg/min",
              isCorrect: false,
              reason: "錯誤，分泌作用是將物質送入尿液，應為加項而非減項。"
            },
            {
              text: wrongAddAll + " mg/min",
              isCorrect: false,
              reason: "錯誤，再吸收是將物質回收回血液，應扣除而非相加。"
            }
          ],
          idx + 2
        );

        return {
          id: "bio-b3-1-u2-g3-v" + (idx + 1),
          templateId: "bio-b3-1-u2-g3",
          unitId: "b3-1-u2",
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化計算",
          stem:
            "[超綱延伸] 某水溶性代謝物 X 在腎元的處理速率如下：腎絲球過濾速率為 " +
            f +
            " mg/min、腎小管再吸收速率為 " +
            r +
            " mg/min、腎小管分泌速率為 " +
            s +
            " mg/min。則物質 X 隨尿液排出體外的最終排泄速率為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "腎臟物質質量守恆方程式：尿液排泄量 E = 過濾量 F − 再吸收量 R + 分泌量 S。",
              "代入數值：E = " + f + " − " + r + " + " + s + " = " + e + " mg/min。"
            ],
            conceptBasis: "腎元過濾、再吸收與分泌定量質量平衡（E = F − R + S）。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ================= b3-1-u3 (Ch3) 3 組 =================
    {
      templateId: "bio-b3-1-u3-g1",
      unitId: "b3-1-u3",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var lengths = [0.6, 0.8, 1.0, 1.2, 1.5, 1.8]; // m
        var vMyelins = [60, 80, 100, 120]; // m/s
        var vUnmyelins = [1, 2, 4, 5]; // m/s
        var L = lengths[idx % lengths.length];
        var v1 = vMyelins[(idx * 2 + 1) % vMyelins.length];
        var v2 = vUnmyelins[(idx * 3) % vUnmyelins.length];
        var t1Ms = (L / v1) * 1000;
        var t2Ms = (L / v2) * 1000;
        var diffMs = t2Ms - t1Ms;
        var wrongSum = t2Ms + t1Ms;
        var wrongT1 = t1Ms;
        var wrongT2 = t2Ms;

        var packed = packOptions(
          [
            {
              text: fmt(diffMs, 1) + " ms",
              isCorrect: true,
              reason: "正確，無髓鞘耗時 " + fmt(t2Ms, 1) + " ms，有髓鞘耗時 " + fmt(t1Ms, 1) + " ms，相差 " + fmt(diffMs, 1) + " ms。"
            },
            {
              text: fmt(wrongSum, 1) + " ms",
              isCorrect: false,
              reason: "錯誤，求傳導時間差應相減而非相加。"
            },
            {
              text: fmt(wrongT1, 1) + " ms",
              isCorrect: false,
              reason: "錯誤，此僅為有髓鞘軸突單獨傳導所需時間，非兩者時間差。"
            },
            {
              text: fmt(wrongT2, 1) + " ms",
              isCorrect: false,
              reason: "錯誤，此僅為無髓鞘軸突單獨傳導所需時間，尚未扣除有髓鞘軸突耗時。"
            }
          ],
          idx
        );

        return {
          id: "bio-b3-1-u3-g1-v" + (idx + 1),
          templateId: "bio-b3-1-u3-g1",
          unitId: "b3-1-u3",
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "兩條長度皆為 " +
            fmt(L, 1) +
            " m 的神經軸突，有髓鞘者傳導速率為 " +
            v1 +
            " m/s，無髓鞘者傳導速率為 " +
            v2 +
            " m/s。若同時自起點產生動作電位，兩者抵達終點的時間相差多少毫秒（ms）？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "有髓鞘軸突耗時 t₁ = (" + fmt(L, 1) + " / " + v1 + ") × 1000 = " + fmt(t1Ms, 1) + " ms。",
              "無髓鞘軸突耗時 t₂ = (" + fmt(L, 1) + " / " + v2 + ") × 1000 = " + fmt(t2Ms, 1) + " ms。",
              "兩者時間差 Δt = " + fmt(t2Ms, 1) + " − " + fmt(t1Ms, 1) + " = " + fmt(diffMs, 1) + " ms。"
            ],
            conceptBasis: "有髓鞘跳躍傳導與無髓鞘連續傳導速率差計算。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-1-u3-g2",
      unitId: "b3-1-u3",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var baseExps = [3, 4, 5, 6]; // 2^3=8, 2^4=16, 2^5=32, 2^6=64
        var boostSteps = [5, 6, 7, 8]; // extra 2-fold dilutions (2^n > 2n & 2^(n-1) > 2n)
        var bExp = baseExps[idx % baseExps.length];
        var extra = boostSteps[(idx * 3 + 1) % boostSteps.length];
        var t1 = Math.pow(2, bExp);
        var t2 = Math.pow(2, bExp + extra);
        var fold = Math.pow(2, extra);
        var wrongLinear = extra * 2;
        var wrongDiff = t2 - t1;
        var wrongHalf = fold / 2;

        var packed = packOptions(
          [
            {
              text: fold + " 倍（2 的 " + extra + " 次方）",
              isCorrect: true,
              reason: "正確，二次免疫效價 " + t2 + " 與初次效價 " + t1 + " 之比為 " + t2 + " / " + t1 + " = " + fold + " 倍。"
            },
            {
              text: wrongLinear + " 倍",
              isCorrect: false,
              reason: "錯誤，二倍連續稀釋呈指數增長（2ⁿ），而非線性倍數（2n）。"
            },
            {
              text: wrongHalf + " 倍",
              isCorrect: false,
              reason: "錯誤，少計一次二倍稀釋步驟。"
            },
            {
              text: wrongDiff + " 倍",
              isCorrect: false,
              reason: "錯誤，誤將兩者效價相減而非相除。"
            }
          ],
          idx + 1
        );

        return {
          id: "bio-b3-1-u3-g2-v" + (idx + 1),
          templateId: "bio-b3-1-u3-g2",
          unitId: "b3-1-u3",
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "以二倍連續稀釋法檢測小鼠接種疫苗後的血清抗體效價：初次免疫後最高陽性稀釋倍數為 1:" +
            t1 +
            "，追加第二劑後（二次免疫）升至 1:" +
            t2 +
            "。則二次免疫後的抗體效價約為初次免疫的多少倍？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "抗體效價倍數比 = 二次免疫最高稀釋倍數 ÷ 初次免疫最高稀釋倍數。",
              "計算：" + t2 + " ÷ " + t1 + " = 2^" + extra + " = " + fold + " 倍。"
            ],
            conceptBasis: "二次免疫抗體效價呈指數級大幅提升。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-1-u3-g3",
      unitId: "b3-1-u3",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var rests = [-70, -72, -68];
        var thresh = -55;
        var epspCounts = [3, 4, 5, 6];
        var epspAmps = [6, 7, 8, 9];
        var ipspCounts = [1, 2, 3];
        var ipspAmps = [4, 5, 6];
        var rest = rests[idx % rests.length];
        var ne = epspCounts[(idx * 2) % epspCounts.length];
        var ae = epspAmps[(idx * 3 + 1) % epspAmps.length];
        var ni = ipspCounts[(idx * 5) % ipspCounts.length];
        var ai = ipspAmps[(idx + 2) % ipspAmps.length];
        var netDelta = ne * ae - ni * ai;
        var finalVm = rest + netDelta;
        var fires = finalVm >= thresh;
        var wrongAddIpsp = rest + ne * ae + ni * ai;
        var wrongNoIpsp = rest + ne * ae;

        var packed = packOptions(
          [
            {
              text: finalVm + " mV，" + (fires ? "可觸發動作電位" : "無法觸發動作電位"),
              isCorrect: true,
              reason: "正確，總和膜電位 = " + rest + " + " + ne * ae + " − " + ni * ai + " = " + finalVm + " mV，" + (fires ? "已達閾值 −55 mV 可放電。" : "未達閾值 −55 mV 無法放電。")
            },
            {
              text: finalVm + " mV，" + (fires ? "無法觸發動作電位" : "可觸發動作電位"),
              isCorrect: false,
              reason: "錯誤，膜電位數值正確，但與閾值 −55 mV 比較之放電判定相反。"
            },
            {
              text: wrongAddIpsp + " mV，可觸發動作電位",
              isCorrect: false,
              reason: "錯誤，IPSP 為抑制性（過極化），空間總和時應為減項而非加項。"
            },
            {
              text: wrongNoIpsp + " mV，可觸發動作電位",
              isCorrect: false,
              reason: "錯誤，遺漏了同時輸入的抑制性突觸後電位（IPSP）。"
            }
          ],
          idx + 2
        );

        return {
          id: "bio-b3-1-u3-g3-v" + (idx + 1),
          templateId: "bio-b3-1-u3-g3",
          unitId: "b3-1-u3",
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化計算",
          stem:
            "[超綱延伸] 某運動神經元靜止膜電位為 " +
            rest +
            " mV，動作電位閾值為 −55 mV。若軸突丘同時接收到 " +
            ne +
            " 個各使膜去極化 +" +
            ae +
            " mV 的 EPSP，以及 " +
            ni +
            " 個各使膜過極化 −" +
            ai +
            " mV 的 IPSP（採線性空間總和）。則軸突丘最終膜電位為何？能否觸發動作電位？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "空間總和淨電位變化 ΔV = (" + ne + " × " + ae + ") − (" + ni + " × " + ai + ") = " + (netDelta >= 0 ? "+" : "") + netDelta + " mV。",
              "最終膜電位 Vm = " + rest + " + (" + netDelta + ") = " + finalVm + " mV，與閾值 −55 mV 比較，" + (fires ? "大於等於閾值，可觸發動作電位。" : "低於閾值，無法觸發動作電位。")
            ],
            conceptBasis: "神經元突觸後電位（EPSP / IPSP）空間總和與閾值判定。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ================= b3-2-u1 (Ch4) 3 組 =================
    {
      templateId: "bio-b3-2-u1-g1",
      unitId: "b3-2-u1",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var ps = [0.2, 0.3, 0.4, 0.6, 0.7, 0.8];
        var ns = [500, 1000, 2000, 2500, 5000];
        var p = ps[idx % ps.length];
        var q = Number((1 - p).toFixed(1));
        var N = ns[(idx * 2 + 1) % ns.length];
        var het = Math.round(2 * p * q * N);
        var homDom = Math.round(p * p * N);
        var homRec = Math.round(q * q * N);
        var halfHet = Math.round(p * q * N);

        var packed = packOptions(
          [
            {
              text: het + " 隻",
              isCorrect: true,
              reason: "正確，雜合子 Aa 人數 = 2pq × N = 2 × " + fmt(p, 1) + " × " + fmt(q, 1) + " × " + N + " = " + het + " 隻。"
            },
            {
              text: halfHet + " 隻",
              isCorrect: false,
              reason: "錯誤，僅算了 pq × N，遺漏雜合子係數 2。"
            },
            {
              text: homDom + " 隻",
              isCorrect: false,
              reason: "錯誤，此為純合顯性 AA（p² × N）的個體數。"
            },
            {
              text: homRec + " 隻",
              isCorrect: false,
              reason: "錯誤，此為純合隱性 aa（q² × N）的個體數。"
            }
          ],
          idx
        );

        return {
          id: "bio-b3-2-u1-g1-v" + (idx + 1),
          templateId: "bio-b3-2-u1-g1",
          unitId: "b3-2-u1",
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "某處於哈溫平衡的動物族群總數為 " +
            N +
            " 隻，已知顯性等位基因 A 的頻率 p = " +
            fmt(p, 1) +
            "。則該族群中「雜合子（Aa）」的個體數約為多少隻？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "由 p + q = 1，得隱性等位基因頻率 q = 1 − " + fmt(p, 1) + " = " + fmt(q, 1) + "。",
              "雜合子頻率 = 2pq = 2 × " + fmt(p, 1) + " × " + fmt(q, 1) + " = " + fmt(2 * p * q, 2) + "，個體數 = " + fmt(2 * p * q, 2) + " × " + N + " = " + het + " 隻。"
            ],
            conceptBasis: "哈溫平衡公式 p² + 2pq + q² = 1 與雜合子人數換算。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-2-u1-g2",
      unitId: "b3-2-u1",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var qs = [0.02, 0.04, 0.05, 0.08, 0.1, 0.12, 0.15, 0.2];
        var q = qs[idx % qs.length];
        var p = Number((1 - q).toFixed(2));
        var q2Pct = q * q * 100;
        var carrierPct = 2 * p * q * 100;
        var wrongQ = q * 100;
        var wrongHalf = p * q * 100;
        var wrongDom = p * p * 100;

        var packed = packOptions(
          [
            {
              text: fmt(carrierPct, 2) + "%",
              isCorrect: true,
              reason: "正確，由 q² = " + fmt(q2Pct, 2) + "% 反推 q = " + fmt(q, 2) + "、p = " + fmt(p, 2) + "，故帶因率 2pq = " + fmt(carrierPct, 2) + "%。"
            },
            {
              text: fmt(wrongQ, 2) + "%",
              isCorrect: false,
              reason: "錯誤，此為隱性等位基因頻率 q，尚未計算雜合子 2pq。"
            },
            {
              text: fmt(wrongHalf, 2) + "%",
              isCorrect: false,
              reason: "錯誤，漏乘係數 2（僅計算了 pq）。"
            },
            {
              text: fmt(wrongDom, 2) + "%",
              isCorrect: false,
              reason: "錯誤，此為純合正常個體（p²）的比例。"
            }
          ],
          idx + 1
        );

        return {
          id: "bio-b3-2-u1-g2-v" + (idx + 1),
          templateId: "bio-b3-2-u1-g2",
          unitId: "b3-2-u1",
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "某符合哈溫平衡的族群中，一種體染色體隱性遺傳性狀（aa）的表現型發生率為 " +
            fmt(q2Pct, 2) +
            "%。則該族群中「表現正常但攜帶隱性基因（Aa）」的帶因者百分比為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "純合隱性頻率 q² = " + fmt(q * q, 4) + "，開根號得 q = " + fmt(q, 2) + "，故 p = 1 − " + fmt(q, 2) + " = " + fmt(p, 2) + "。",
              "雜合子帶因率 = 2pq = 2 × " + fmt(p, 2) + " × " + fmt(q, 2) + " = " + fmt(carrierPct, 2) + "%。"
            ],
            conceptBasis: "由純合隱性比例 q² 反推 q 與雜合子帶因率 2pq。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-2-u1-g3",
      unitId: "b3-2-u1",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var qs = [0.05, 0.06, 0.08, 0.1, 0.12, 0.15, 0.2];
        var q = qs[idx % qs.length];
        var p = Number((1 - q).toFixed(2));
        var femAff = q * q * 100;
        var femCar = 2 * p * q * 100;

        var packed = packOptions(
          [
            {
              text: "女性患病 " + fmt(femAff, 2) + "%、女性帶因 " + fmt(femCar, 2) + "%",
              isCorrect: true,
              reason: "正確，男性半合子患病率即 q = " + fmt(q, 2) + "，女性患病為 q² = " + fmt(femAff, 2) + "%，帶因為 2pq = " + fmt(femCar, 2) + "%。"
            },
            {
              text: "女性患病 " + fmt(q * 100, 2) + "%、女性帶因 " + fmt(p * 100, 2) + "%",
              isCorrect: false,
              reason: "錯誤，將男性患病率（q）與正常率（p）直接套用於女性。"
            },
            {
              text: "女性患病 " + fmt(femAff, 2) + "%、女性帶因 " + fmt(p * q * 100, 2) + "%",
              isCorrect: false,
              reason: "錯誤，女性帶因率 2pq 漏乘係數 2。"
            },
            {
              text: "女性患病 " + fmt((q * 100) / 2, 2) + "%、女性帶因 " + fmt(q * 100, 2) + "%",
              isCorrect: false,
              reason: "錯誤，女性具兩條 X 染色體，患病機率為獨立相乘 q² 而非除以 2。"
            }
          ],
          idx + 2
        );

        return {
          id: "bio-b3-2-u1-g3-v" + (idx + 1),
          templateId: "bio-b3-2-u1-g3",
          unitId: "b3-2-u1",
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化計算",
          stem:
            "[超綱延伸] 某處於哈溫平衡的人類族群中，X 染色體隱性遺傳之色盲在「男性」中的發生率為 " +
            fmt(q * 100, 0) +
            "%。則該族群「女性」中的患病率與帶因率分別為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "男性僅具一條 X 染色體（半合子），男性患病率直接等於隱性基因頻率 q = " + fmt(q, 2) + "，p = " + fmt(p, 2) + "。",
              "女性具兩條 X 染色體：患病率 = q² = " + fmt(femAff, 2) + "%；帶因率 = 2pq = " + fmt(femCar, 2) + "%。"
            ],
            conceptBasis: "X 染色體性連鎖隱性遺傳之男女哈溫平衡轉換。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ================= b3-2-u2 (Ch5) 3 組 =================
    {
      templateId: "bio-b3-2-u2-g1",
      unitId: "b3-2-u2",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var ms = [40, 50, 60, 80, 100, 120];
        var cs = [50, 60, 75, 90, 100, 120];
        var rs = [10, 12, 15, 20, 25];
        var M = ms[idx % ms.length];
        var C = cs[(idx * 2 + 1) % cs.length];
        var R = rs[(idx * 3) % rs.length];
        var N = Math.round((M * C) / R);
        var wrongAdd = M + C - R;
        var wrongInv = Math.round((M * R) / C);
        var wrongDouble = N * 2;

        var packed = packOptions(
          [
            {
              text: N + " 隻",
              isCorrect: true,
              reason: "正確，依林肯指數 N = (M × C) / R = (" + M + " × " + C + ") / " + R + " = " + N + " 隻。"
            },
            {
              text: wrongAdd + " 隻",
              isCorrect: false,
              reason: "錯誤，此僅為兩次捕捉到的不重複個體總和（M + C − R），非整體族群估算。"
            },
            {
              text: wrongInv + " 隻",
              isCorrect: false,
              reason: "錯誤，公式分子與分母代反（誤算 M × R / C）。"
            },
            {
              text: wrongDouble + " 隻",
              isCorrect: false,
              reason: "錯誤，誤將林肯指數結果多乘以 2。"
            }
          ],
          idx
        );

        return {
          id: "bio-b3-2-u2-g1-v" + (idx + 1),
          templateId: "bio-b3-2-u2-g1",
          unitId: "b3-2-u2",
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "生態調查團隊以捉放法估算池塘內魚群數量：第一次捕捉 " +
            M +
            " 隻標記後放回；數日後再捕捉 " +
            C +
            " 隻，其中發現有 " +
            R +
            " 隻帶有標記。則該池塘魚群總數估算約為多少隻？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "捉放法（林肯指數）假設標記比例均勻：M / N = R / C ⇒ N = (M × C) / R。",
              "代入計算：N = (" + M + " × " + C + ") / " + R + " = " + N + " 隻。"
            ],
            conceptBasis: "捉放法林肯指數 N = (M × C) / R。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-2-u2-g2",
      unitId: "b3-2-u2",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var rs = [0.2, 0.3, 0.4, 0.5, 0.6];
        var ks = [1000, 1500, 2000, 2500];
        var fracs = [0.2, 0.4, 0.6, 0.8];
        var r = rs[idx % rs.length];
        var K = ks[(idx * 2 + 1) % ks.length];
        var frac = fracs[(idx * 3 + 2) % fracs.length];
        var N = Math.round(K * frac);
        var rate = r * N * (1 - N / K);
        var expRate = r * N;
        var wrongHalf = rate * 0.5;
        var wrongMax = (r * K) / 4;
        if (Math.abs(wrongMax - rate) < 0.01) {
          wrongMax = rate * 1.5;
        }

        var packed = packOptions(
          [
            {
              text: fmt(rate, 1) + " 隻/年",
              isCorrect: true,
              reason: "正確，dN/dt = rN(1 − N/K) = " + fmt(r, 1) + " × " + N + " × (1 − " + fmt(frac, 1) + ") = " + fmt(rate, 1) + " 隻/年。"
            },
            {
              text: fmt(expRate, 1) + " 隻/年",
              isCorrect: false,
              reason: "錯誤，此為忽略環境阻力項 (1 − N/K) 的 J 型指數成長速率 rN。"
            },
            {
              text: fmt(wrongHalf, 1) + " 隻/年",
              isCorrect: false,
              reason: "錯誤，算術比例誤減半。"
            },
            {
              text: fmt(wrongMax, 1) + " 隻/年",
              isCorrect: false,
              reason: "錯誤，此為 N = K/2 時的理論最大成長速率，非題示當前族群量下的速率。"
            }
          ],
          idx + 1
        );

        return {
          id: "bio-b3-2-u2-g2-v" + (idx + 1),
          templateId: "bio-b3-2-u2-g2",
          unitId: "b3-2-u2",
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "某保護區草食動物族群符合 S 型羅吉斯成長模型，內稟成長率 r = " +
            fmt(r, 1) +
            " /年，環境負荷量 K = " +
            K +
            " 隻。當目前族群數量 N = " +
            N +
            " 隻時，該族群的瞬時淨成長速率（dN/dt）為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "羅吉斯成長方程式：dN/dt = rN(1 − N/K)。",
              "代入 r = " + fmt(r, 1) + "、N = " + N + "、K = " + K + "：dN/dt = " + fmt(r, 1) + " × " + N + " × (1 − " + fmt(frac, 1) + ") = " + fmt(rate, 1) + " 隻/年。"
            ],
            conceptBasis: "S 型羅吉斯族群成長微分方程式。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-2-u2-g3",
      unitId: "b3-2-u2",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var rs = [0.2, 0.4, 0.6, 0.8];
        var ks = [800, 1200, 1600, 2000, 2400, 3200];
        var r = rs[idx % rs.length];
        var K = ks[(idx * 3 + 1) % ks.length];
        var nOpt = K / 2;
        var maxRate = (r * K) / 4;
        var wrongRateHalf = (r * K) / 2;

        var packed = packOptions(
          [
            {
              text: "族群量維持 " + nOpt + " 隻，最大永續增量 " + fmt(maxRate, 0) + " 隻/年",
              isCorrect: true,
              reason: "正確，N = K/2 = " + nOpt + " 隻時達最大成長速率 (dN/dt)max = rK/4 = " + fmt(maxRate, 0) + " 隻/年。"
            },
            {
              text: "族群量維持 " + nOpt + " 隻，最大永續增量 " + fmt(wrongRateHalf, 0) + " 隻/年",
              isCorrect: false,
              reason: "錯誤，代入 N = K/2 後尚須乘以環境阻力項 (1 − 0.5) = 0.5，結果應為 rK/4 而非 rK/2。"
            },
            {
              text: "族群量維持 " + K + " 隻，最大永續增量 " + fmt(maxRate, 0) + " 隻/年",
              isCorrect: false,
              reason: "錯誤，當 N = K 時淨成長速率為 0，並非最大成長點。"
            },
            {
              text: "族群量維持 " + K / 4 + " 隻，最大永續增量 " + fmt(maxRate / 2, 0) + " 隻/年",
              isCorrect: false,
              reason: "錯誤，拋物線頂點位於 K/2 而非 K/4。"
            }
          ],
          idx + 2
        );

        return {
          id: "bio-b3-2-u2-g3-v" + (idx + 1),
          templateId: "bio-b3-2-u2-g3",
          unitId: "b3-2-u2",
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化計算",
          stem:
            "[超綱延伸] 某漁場經濟魚種呈羅吉斯成長，內稟成長率 r = " +
            fmt(r, 1) +
            " /年，環境負荷量 K = " +
            K +
            " 隻。為達成最大永續漁獲量（MSY），應將魚群維持於何種數量？此時每年最大淨增量為何？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "羅吉斯成長在 N = K/2 = " + nOpt + " 隻時達到最大瞬時成長速率。",
              "最大成長速率 (dN/dt)max = r × (K/2) × (1 − 1/2) = rK / 4 = " + fmt(r, 1) + " × " + K + " / 4 = " + fmt(maxRate, 0) + " 隻/年。"
            ],
            conceptBasis: "羅吉斯模型最大成長速率 (dN/dt)max = rK/4 與最大永續漁獲量。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },

    // ================= b3-2-u3 (Ch6) 3 組 =================
    {
      templateId: "bio-b3-2-u3-g1",
      unitId: "b3-2-u3",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var gpps = [12000, 15000, 18000, 20000, 24000, 30000];
        var rPcts = [35, 40, 45, 55, 60];
        var gpp = gpps[idx % gpps.length];
        var rPct = rPcts[(idx * 2 + 1) % rPcts.length];
        var R = Math.round((gpp * rPct) / 100);
        var npp = gpp - R;
        var wrongAdd = gpp + R;
        var wrongR = R;
        var wrong10 = Math.round(gpp * 0.1);

        var packed = packOptions(
          [
            {
              text: npp + " kcal/m²/yr",
              isCorrect: true,
              reason: "正確，淨初級生產量 NPP = GPP − R = " + gpp + " − " + R + " = " + npp + " kcal/m²/yr。"
            },
            {
              text: wrongR + " kcal/m²/yr",
              isCorrect: false,
              reason: "錯誤，此為生產者自身呼吸消耗量 R，非淨初級生產量。"
            },
            {
              text: wrongAdd + " kcal/m²/yr",
              isCorrect: false,
              reason: "錯誤，NPP 須從 GPP 扣除呼吸消耗 R，而非相加。"
            },
            {
              text: wrong10 + " kcal/m²/yr",
              isCorrect: false,
              reason: "錯誤，將呼吸扣除誤套為營養階層間 10% 能量傳遞定律。"
            }
          ],
          idx
        );

        return {
          id: "bio-b3-2-u3-g1-v" + (idx + 1),
          templateId: "bio-b3-2-u3-g1",
          unitId: "b3-2-u3",
          questionType: "parametric",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "某森林生態系植物每年總初級生產量（GPP）為 " +
            gpp +
            " kcal/m²/yr，其中有 " +
            rPct +
            "% 用於植物自身的細胞呼吸消耗（R）。則該森林可供消費者利用的淨初級生產量（NPP）為多少 kcal/m²/yr？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "植物呼吸消耗量 R = " + gpp + " × " + rPct + "% = " + R + " kcal/m²/yr。",
              "淨初級生產量 NPP = GPP − R = " + gpp + " − " + R + " = " + npp + " kcal/m²/yr。"
            ],
            conceptBasis: "生態系初級生產量關係式 NPP = GPP − R。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-2-u3-g2",
      unitId: "b3-2-u3",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var targets = [15, 20, 25, 30, 40, 50, 60]; // kcal at top predator
        var stepsList = [2, 3]; // 2 steps = 次級消費者, 3 steps = 三級消費者
        var target = targets[idx % targets.length];
        var steps = stepsList[(idx * 3 + 1) % stepsList.length];
        var roleName = steps === 2 ? "次級消費者（第 3 階層）" : "三級消費者（第 4 階層）";
        var prodNeed = target * Math.pow(10, steps);
        var wrongLess = target * Math.pow(10, steps - 1);
        var wrongMore = target * Math.pow(10, steps + 1);
        var wrongLinear = target * 10 * steps;

        var packed = packOptions(
          [
            {
              text: prodNeed.toLocaleString("en-US") + " kcal",
              isCorrect: true,
              reason: "正確，從生產者至" + roleName + "歷經 " + steps + " 次 10% 傳遞，所需生產者能量 = " + target + " × 10^" + steps + " = " + prodNeed.toLocaleString("en-US") + " kcal。"
            },
            {
              text: wrongLess.toLocaleString("en-US") + " kcal",
              isCorrect: false,
              reason: "錯誤，少算一個營養階層的能量傳遞損耗。"
            },
            {
              text: wrongMore.toLocaleString("en-US") + " kcal",
              isCorrect: false,
              reason: "錯誤，多算一個營養階層的能量傳遞損耗。"
            },
            {
              text: wrongLinear.toLocaleString("en-US") + " kcal",
              isCorrect: false,
              reason: "錯誤，跨階層能量衰減為指數（10ⁿ）而非線性相乘（10n）。"
            }
          ],
          idx + 1
        );

        return {
          id: "bio-b3-2-u3-g2-v" + (idx + 1),
          templateId: "bio-b3-2-u3-g2",
          unitId: "b3-2-u3",
          questionType: "parametric",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "參數化計算",
          stem:
            "假設某食物鏈每一營養階層間的能量傳遞效率皆嚴格符合林德曼 10% 定律。若欲使「" +
            roleName +
            "」獲得 " +
            target +
            " kcal 的能量，則最底層的生產者至少須固定多少 kcal 的淨初級生產量？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "生產者（第 1 階）至" + roleName + "共經過 " + steps + " 次 10% 能量傳遞。",
              "逆推所需生產者能量 = " + target + " ÷ (0.1)^" + steps + " = " + target + " × 10^" + steps + " = " + prodNeed.toLocaleString("en-US") + " kcal。"
            ],
            conceptBasis: "林德曼 10% 能量傳遞定律之逆向階層推算。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    },
    {
      templateId: "bio-b3-2-u3-g3",
      unitId: "b3-2-u3",
      defaultCount: 8,
      build: function (variantIndex) {
        var idx = variantIndex || 0;
        var baseConcs = [0.02, 0.03, 0.04, 0.05, 0.06]; // ppm in algae
        var factors = [5, 6, 8, 10]; // magnification per step
        var hops = 3; // 藻 -> 浮游動物 -> 小魚 -> 魚鷹
        var c0 = baseConcs[idx % baseConcs.length];
        var k = factors[(idx * 2 + 1) % factors.length];
        var topConc = c0 * Math.pow(k, hops);
        var wrong2Hops = c0 * Math.pow(k, 2);
        var wrongLinear = c0 * k * hops;
        var wrongSum = c0 + k * hops;

        var packed = packOptions(
          [
            {
              text: fmt(topConc, 2) + " ppm",
              isCorrect: true,
              reason: "正確，由藻類至魚鷹歷經 3 次捕食濃縮，濃度 = " + fmt(c0, 2) + " × " + k + "³ = " + fmt(topConc, 2) + " ppm。"
            },
            {
              text: fmt(wrong2Hops, 2) + " ppm",
              isCorrect: false,
              reason: "錯誤，僅計算到小魚（2 次濃縮），遺漏魚鷹捕食小魚的最後一階。"
            },
            {
              text: fmt(wrongLinear, 2) + " ppm",
              isCorrect: false,
              reason: "錯誤，生物放大為逐級累乘（k³）而非線性相加（3k）。"
            },
            {
              text: fmt(wrongSum, 2) + " ppm",
              isCorrect: false,
              reason: "錯誤，濃縮倍數為無因次乘法因子，不可直接與濃度數值相加。"
            }
          ],
          idx + 2
        );

        return {
          id: "bio-b3-2-u3-g3-v" + (idx + 1),
          templateId: "bio-b3-2-u3-g3",
          unitId: "b3-2-u3",
          questionType: "parametric",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "參數化計算",
          stem:
            "[超綱延伸] 某受甲基汞汙染水域的食物鏈為「浮游藻類 → 浮游動物 → 小魚 → 魚鷹」。已知浮游藻類體內甲基汞濃度為 " +
            fmt(c0, 2) +
            " ppm，且每上升一個營養階層，甲基汞濃度即放大為前一階層的 " +
            k +
            " 倍。則頂級掠食者魚鷹體內的甲基汞濃度為多少 ppm？",
          options: packed.options,
          answer: packed.answer,
          explanation: {
            steps: [
              "食物鏈共 4 個營養階層，由浮游藻類至魚鷹歷經 3 次跨階層生物放大。",
              "魚鷹體內濃度 = " + fmt(c0, 2) + " × " + k + "³ = " + fmt(c0, 2) + " × " + Math.pow(k, 3) + " = " + fmt(topConc, 2) + " ppm。"
            ],
            conceptBasis: "持久性汙染物之指數型生物放大定量模型。",
            optionAnalysis: packed.optionAnalysis
          }
        };
      }
    }
  ];

  window.BIO_EXTRA_G3 = {
    gradeId: "b3",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
