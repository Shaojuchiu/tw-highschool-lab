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

  function fmtComma(num, digits) {
    var s = fmt(num, typeof digits === "number" ? digits : 0);
    var parts = s.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }

  function makeId(templateId, variantIndex, seedOffset) {
    var v = normInt(variantIndex);
    var s = normInt(seedOffset);
    return templateId + "-v" + (v + 1) + (s ? "-r" + s : "");
  }

  function assembleQuestion(cfg) {
    var v = normInt(cfg.variantIndex);
    var s = normInt(cfg.seedOffset);
    var genIdx = normInt(cfg.genIndex);
    var correctSlot = (v + genIdx + s) % 4;

    var distractors = cfg.distractors.slice(0, 3);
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
    "g3-1-u1": [
      {
        id: "geo-g3-1-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修I素養",
        questionType: "literacy",
        stem: "電信業者欲在臺北市都會區規劃新建一座 5G 毫米波基地台，需評估周圍高樓大廈是否會遮蔽訊號傳輸路徑。此項視域分析應優先採用下列哪一種空間高程模型？",
        options: [
          { label: "A", text: "數值表面模型（DSM）" },
          { label: "B", text: "數值高程模型（DEM）" },
          { label: "C", text: "地質鑽探岩層剖面圖" },
          { label: "D", text: "傳統 1：50,000 紙本等高線圖" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：5G 毫米波訊號極易被高樓建物與樹冠阻擋，分析時必須納入地表建物頂部高程。",
            "步驟 2：DSM 保留了建物與植生表面高程，是都會區通視與訊號遮蔽分析的必要模型。"
          ],
          conceptBasis: "DSM 含建物與樹冠高程，適用於通訊視域遮蔽與日照模擬。",
          optionAnalysis: {
            A: "正確原因：DSM 完整記錄高樓頂部高程，能準確模擬訊號受建物阻擋的盲區。",
            B: "錯誤原因：DEM 已濾除所有建物，無法反映都會區高樓遮蔽。",
            C: "錯誤原因：地質鑽探記錄地下岩層，與地面訊號傳播無關。",
            D: "錯誤原因：小比例尺紙本等高線不含建物高度資訊。"
          }
        }
      },
      {
        id: "geo-g3-1-u1-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修I素養",
        questionType: "literacy",
        stem: "某山區公路工程團隊須精準呈現斷崖邊坡與河谷稜線的銳利折線，但在平緩河階處希望減少冗餘資料量以加快三維渲染速度。下列哪一種數值地形資料結構最符合需求？",
        options: [
          { label: "A", text: "固定 100 公尺規則網格（Grid）" },
          { label: "B", text: "不規則三角網（TIN）" },
          { label: "C", text: "純文字高程清單（CSV）" },
          { label: "D", text: "單波段灰階航照影像" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：規則網格在平緩區與陡坡區採相同密度，無法局部加密。",
            "步驟 2：TIN 可在地形起伏劇烈的斷崖與稜線處自動加密三角形，平緩區則用大三角形節省空間。"
          ],
          conceptBasis: "TIN 具自適應密度特性，能精準保留地形折線並節省平緩區資料量。",
          optionAnalysis: {
            A: "錯誤原因：100 公尺粗網格會嚴重平滑化斷崖與稜線細節。",
            B: "正確原因：TIN 依地形複雜度動態調整三角網疏密，兼顧折線精度與效能。",
            C: "錯誤原因：純文字清單未建立空間拓樸表面，無法直接三維渲染。",
            D: "錯誤原因：單張航照缺乏三維高程拓樸結構。"
          }
        }
      },
      {
        id: "geo-g3-1-u1-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "農業試驗所利用 5 公尺 DEM 分析北半球某中緯度山坡地的「坡向（Aspect）」以挑選冬季日照最充足的高經濟果園基地。在無山脊遮蔽前提下，下列哪一個坡向方位角區間最理想？",
        options: [
          { label: "A", text: "337.5°～22.5°（北向坡）" },
          { label: "B", text: "67.5°～112.5°（東向坡）" },
          { label: "C", text: "157.5°～202.5°（南向坡）" },
          { label: "D", text: "247.5°～292.5°（西向坡）" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：北半球中緯度地區冬季太陽仰角偏低且位於南方天空。",
            "步驟 2：朝南（180° 附近，即 157.5°～202.5°）的向陽坡能以較大入射角接收全日最強太陽輻射。"
          ],
          conceptBasis: "坡向以正北 0° 順時針計算至 360°，正南為 180°，北半球南向坡日照最足。",
          optionAnalysis: {
            A: "錯誤原因：北向坡（0°/360°）為背陽坡，冬季日照最短且易結霜。",
            B: "錯誤原因：東向坡僅上午日照充足，下午背陰。",
            C: "正確原因：南向坡（157.5°～202.5°）為北半球標準向陽坡，日照接收量最高。",
            D: "錯誤原因：西向坡僅下午受光，且易有西曬劇烈溫差。"
          }
        }
      },
      {
        id: "geo-g3-1-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科判讀",
        questionType: "literacy",
        stem: "同一段陡峭溪谷分別以「2 公尺解析度 DEM」與「40 公尺解析度 DEM」計算全區平均坡度與最大坡度。關於兩組計算結果的差異，下列推論何者最正確？",
        options: [
          { label: "A", text: "2 公尺 DEM 因為像元太小，完全無法用來計算坡度" },
          { label: "B", text: "40 公尺 DEM 因邊長數值較大，故空間解析度較高、能呈現更陡的微崖壁" },
          { label: "C", text: "兩者計算出的最大坡度完全相同，僅檔案大小有差異" },
          { label: "D", text: "40 公尺 DEM 因像元涵蓋面積大、高程平均化，算出的最大坡度通常顯著低於 2 公尺 DEM" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：空間解析度越低（像元邊長越大，如 40 m），單一像元內的高峰與谷底會被平均抹平（平滑效應）。",
            "步驟 2：因此粗解析度 DEM 會系統性「低估」陡峭山區的真實坡度。"
          ],
          conceptBasis: "DEM 像元越粗，地形平滑化越明顯，會低估局部陡坡與河谷深度。",
          optionAnalysis: {
            A: "錯誤原因：2 m 高解析度 DEM 正適合精準坡度與崩塌潛勢分析。",
            B: "錯誤原因：40 m 解析度低於 2 m，反而遺失微崖壁細節。",
            C: "錯誤原因：不同尺度 DEM 計算出的坡度分布有顯著尺度差異。",
            D: "正確原因：粗網格平滑效應會削平尖峰與谷底，導致計算出的最大坡度偏低。"
          }
        }
      },
      {
        id: "geo-g3-1-u1-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科應用",
        questionType: "literacy",
        stem: "2024 年花蓮強震後，研究團隊比對震前與震後兩期航空光達（LiDAR）產製的高精度 DEM 相減（震後 DEM − 震前 DEM），此項分析最能直接量化哪一種地形變遷資訊？",
        options: [
          { label: "A", text: "地震震央的地下深處岩漿溫度" },
          { label: "B", text: "山坡崩塌土方流失量（負值）與河谷土石堆積厚度（正值）" },
          { label: "C", text: "區域未來十年的平均年降水量" },
          { label: "D", text: "受災居民的年齡中位數與所得分布" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：多期 DEM 相減稱為高程變遷模型（DoD, DEM of Difference）。",
            "步驟 2：震後高程低於震前（負值）代表山體崩塌侵蝕區；高於震前（正值）代表土石淤積或堰塞壩堆積區，乘以像元面積即可精算土方體積。"
          ],
          conceptBasis: "多時期 DEM 相減（DoD）可精準量化崩塌土方量與地表沉陷／隆起量。",
          optionAnalysis: {
            A: "錯誤原因：光達為地表雷射測距，無法探測地底岩漿溫度。",
            B: "正確原因：震後減震前高程差可直接識別侵蝕掏空（負）與堆積（正）並估算土方體積。",
            C: "錯誤原因：DEM 記錄地形高程，無法預測未來降雨。",
            D: "錯誤原因：人口社經資料須由戶政或普查取得。"
          }
        }
      },
      {
        id: "geo-g3-1-u1-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "國家公園管理處擬在某步道觀景台設立解說牌，想事先確認遊客站在觀景台（海拔 1,200 m）能否直接望見遠方主峰三角點。在 GIS 中應執行下列哪一項地形分析？",
        options: [
          { label: "A", text: "反距離權重法（IDW）" },
          { label: "B", text: "核密度估計（KDE）" },
          { label: "C", text: "視域分析（Viewshed）或通視剖面（Line of Sight）" },
          { label: "D", text: "泰森多邊形劃分" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：判斷兩點間是否被地形阻擋視線，屬標準的通視／視域問題。",
            "步驟 2：利用 DEM 搭配觀察點高度執行 Line of Sight 或 Viewshed 分析即可判定是否可見。"
          ],
          conceptBasis: "視域與通視分析用於判斷觀察點至目標點之間是否存在地形遮蔽。",
          optionAnalysis: {
            A: "錯誤原因：IDW 用於空間屬性內插（如雨量、氣溫）。",
            B: "錯誤原因：KDE 用於離散事件點密度熱區偵測。",
            C: "正確原因：視域與通視分析能精準檢核連線路徑上是否有山脊遮擋。",
            D: "錯誤原因：泰森多邊形用於劃分最近鄰影響服務區。"
          }
        }
      },
      {
        id: "geo-g3-1-u1-x7",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科素養",
        questionType: "literacy",
        stem: "[超綱延伸] 某航測飛機於相對航高 H ＝ 2,000 公尺處拍攝垂直航空像片，相片上有一座高 100 公尺的煙囪，其頂部影像距像片中心點 r ＝ 80 mm。依中心投影高差位移公式 Δr ＝ (r · h) / H，該煙囪在相片上向外傾倒的高差位移量約為多少？",
        options: [
          { label: "A", text: "0.4 mm" },
          { label: "B", text: "2.0 mm" },
          { label: "C", text: "8.0 mm" },
          { label: "D", text: "4.0 mm" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：代入中心投影高差位移公式 Δr ＝ (r · h) / H（注意 h 與 H 單位同為公尺可消去，結果與 r 同為 mm）。",
            "步驟 2：Δr ＝ (80 mm × 100 m) ÷ 2,000 m ＝ 8,000 ÷ 2,000 ＝ 4.0 mm。"
          ],
          conceptBasis: "中心投影高差位移 Δr ＝ (r · h) / H，物體越高或離像片中心越遠，傾倒位移越大。",
          optionAnalysis: {
            A: "錯誤原因：小數點錯位少乘 10 倍。",
            B: "錯誤原因：誤將航高當作 4,000 公尺計算。",
            C: "錯誤原因：誤將航高當作 1,000 公尺計算。",
            D: "正確原因：(80 × 100) / 2,000 ＝ 4.0 mm。"
          }
        }
      },
      {
        id: "geo-g3-1-u1-x8",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 地形水文",
        questionType: "literacy",
        stem: "[超綱延伸] 利用網格 DEM 進行自動化河網萃取（D8 單流向演算法）時，研究人員發現原始 DEM 存在數個微小的「窪地（Sink／Pit，像元高程低於周圍 8 格）」，若未預先執行「窪地填平（Fill Sinks）」處理，會導致何種分析錯誤？",
        options: [
          { label: "A", text: "系統會將窪地誤判為內流湖終點，導致模擬出的河網在中途斷裂無法匯流出海" },
          { label: "B", text: "DEM 的空間解析度會自動倍增為 1 公尺" },
          { label: "C", text: "所有河川會自動改向往高海拔山頂倒流" },
          { label: "D", text: "地形暈渲圖會失去西北方光源陰影" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：D8 流向演算法將每個像元的水流導向周圍 8 格中降坡最陡的那一格。",
            "步驟 2：若遇到因資料雜訊形成的偽窪地（周圍 8 格皆比自己高），水流便陷入死胡同無法向下游傳遞，造成河網斷鏈，故水文分析第一步必先執行 Fill Sinks。"
          ],
          conceptBasis: "DEM 水文萃取前須執行窪地填平（Fill），避免偽窪地中斷水流連續性。",
          optionAnalysis: {
            A: "正確原因：偽窪地會截留模擬水流，使集水區與河網產生不連續斷裂。",
            B: "錯誤原因：填平窪地不會改變網格解析度。",
            C: "錯誤原因：D8 演算法只會往低處流，不會倒流上山。",
            D: "錯誤原因：窪地與地形暈渲光源設定無關。"
          }
        }
      }
    ],
    "g3-1-u2": [
      {
        id: "geo-g3-1-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修I素養",
        questionType: "literacy",
        stem: "某縣市衛生局想將全縣 120 個固定空氣品質微感測器測得的「PM2.5 即時濃度數值」推估為全縣連續的空氣品質分布面，最適合採用哪一項空間分析方法？",
        options: [
          { label: "A", text: "核密度估計（KDE）" },
          { label: "B", text: "反距離權重內插（IDW）或克利金法（Kriging）" },
          { label: "C", text: "環域分析（Buffer）" },
          { label: "D", text: "地形坡向分析（Aspect）" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：PM2.5 濃度為空間連續場變數，測站為離散採樣點。",
            "步驟 2：欲由已知點屬性推估未知處屬性值，須採用空間內插法（IDW 或 Kriging）。"
          ],
          conceptBasis: "連續屬性（氣溫、雨量、空品濃度）由點推面應採空間內插法。",
          optionAnalysis: {
            A: "錯誤原因：KDE 計算的是「測站點分布密度」，而非空氣污染濃度。",
            B: "正確原因：IDW 與 Kriging 皆能依據空間鄰近性推估全區連續濃度分布。",
            C: "錯誤原因：環域分析僅劃出固定距離範圍，無法內插未知數值。",
            D: "錯誤原因：坡向分析針對高程地形，非空氣品質。"
          }
        }
      },
      {
        id: "geo-g3-1-u2-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修I素養",
        questionType: "literacy",
        stem: "某連鎖超商進行新門市選址時，將「人潮流量（人/日）」、「租金（元/坪）」與「距競爭對手距離（公尺）」三個單位完全不同的圖層放入 MCDA 加權疊圖前，必須先執行哪一個關鍵前置步驟？",
        options: [
          { label: "A", text: "將各因子數值重分類／標準化為統一無單位量尺（如 1～5 分）" },
          { label: "B", text: "直接將原始數值乘以權重相加即可" },
          { label: "C", text: "把三個圖層的權重總和設為 1000%" },
          { label: "D", text: "將所有資料改為二元布林值 0 與 1" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：人潮可能上萬、租金數千、距離數百，若未標準化直接相加，數值大的因子會完全主導結果，權重失去意義。",
            "步驟 2：必須先標準化為統一量尺（例如 1～5 分或 0～100 分，且越有利得分越高）再加權。"
          ],
          conceptBasis: "MCDA 加權疊圖前須將異質單位因子標準化為統一方向與量尺。",
          optionAnalysis: {
            A: "正確原因：標準化消除單位與量級差異，才能正確套用權重比較。",
            B: "錯誤原因：不同單位直接相加無數學意義且會被大數值因子綁架。",
            C: "錯誤原因：MCDA 權重總和慣例正規化為 1（100%）。",
            D: "錯誤原因：轉為 0/1 即退化回布林疊圖，喪失分級排序能力。"
          }
        }
      },
      {
        id: "geo-g3-1-u2-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "水文工程師在計算某集水區單場颱風的「流域平均降雨量」時，常以各雨量站位置建立「泰森多邊形（Thiessen Polygons）」。此方法的核心空間假設為何？",
        options: [
          { label: "A", text: "所有雨量站無論涵蓋面積大小，一律給予相同權重" },
          { label: "B", text: "雨量僅隨海拔高度呈線性遞減，與水平距離無關" },
          { label: "C", text: "集水區內任一點的雨量等於與其歐氏距離「最近」那座雨量站的觀測值" },
          { label: "D", text: "需先計算半變異元圖才能劃分多邊形邊界" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：泰森多邊形（Voronoi Diagram）以相鄰兩測站連線的中垂線切分空間。",
            "步驟 2：每個多邊形內的任一點皆離該區核心測站最近，故以該多邊形佔流域面積比例作為該站權重。"
          ],
          conceptBasis: "泰森多邊形屬最鄰近空間分割，每個多邊形代表單一測站之最近影響範圍。",
          optionAnalysis: {
            A: "錯誤原因：各站權重是依其多邊形「面積比例」決定，並非全數相等。",
            B: "錯誤原因：泰森多邊形僅考量二維水平距離，未納入地形海拔效應。",
            C: "正確原因：中垂線分割保證多邊形內所有點皆以該中心測站為最近鄰。",
            D: "錯誤原因：半變異元圖是克利金法（Kriging）的步驟。"
          }
        }
      },
      {
        id: "geo-g3-1-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科判讀",
        questionType: "literacy",
        stem: "某研究團隊使用反距離權重法（IDW）繪製全臺年均溫分布圖，卻發現在幾個高山測站周圍出現明顯的同心圓斑塊（俗稱「牛眼效應」）。下列哪一項調整最可能減緩此現象？",
        options: [
          { label: "A", text: "將距離次方參數 p 調高至 p ＝ 10" },
          { label: "B", text: "適度降低距離次方參數 p（如由 4 降至 2）或導入海拔高度協變數改用協克利金／迴歸內插" },
          { label: "C", text: "將所有測站座標改為經緯度度分秒文字" },
          { label: "D", text: "改用布林交集疊圖取代 IDW" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：IDW 的次方 p 越大，距離衰減越劇烈，鄰近測站極小範圍內權重幾乎獨佔，極易在樣本點周圍形成牛眼同心圓。",
            "步驟 2：適度降低 p 值可平滑權重分布；對受地形高度強烈影響的氣溫，更可納入 DEM 海拔進行迴歸或協克利金內插。"
          ],
          conceptBasis: "IDW 次方 p 過大易生牛眼效應，調降 p 或結合地形協變數可改善內插精度。",
          optionAnalysis: {
            A: "錯誤原因：p 調高至 10 會使牛眼效應更加劇烈，逼近階梯狀泰森多邊形。",
            B: "正確原因：適度降低 p 值與結合海拔協變數是消除牛眼與提升氣溫內插準度的有效方法。",
            C: "錯誤原因：座標格式轉換無法解決 IDW 演算法本身特性。",
            D: "錯誤原因：布林疊圖無法進行連續溫度內插。"
          }
        }
      },
      {
        id: "geo-g3-1-u2-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "地理學第一定律「任何事物皆相關，但相近的事物比遙遠的事物更相關」是現代空間分析的理論基石。下列哪一組 GIS 方法最直接體現此定律？",
        options: [
          { label: "A", text: "國土計畫分區法規條文編碼" },
          { label: "B", text: "麥卡托圓柱投影與羅賓森偽圓柱投影" },
          { label: "C", text: "衛星軌道週期計算與太陽黑子統計" },
          { label: "D", text: "IDW 反距離權重內插、Kriging 克利金內插與 Moran's I 空間自相關" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：陶布勒地理學第一定律指出空間存在「距離衰減（Distance Decay）」與「空間自相關」。",
            "步驟 2：IDW、Kriging 與 Moran's I 皆直接建立在鄰近點高度相關的數學假設之上。"
          ],
          conceptBasis: "空間內插（IDW/Kriging）與空間自相關（Moran's I）直接源自地理學第一定律。",
          optionAnalysis: {
            A: "錯誤原因：屬行政法規分類編碼。",
            B: "錯誤原因：地圖投影處理球面轉平面的幾何變形，非空間自相關分析。",
            C: "錯誤原因：屬天文與太空物理範疇。",
            D: "正確原因：三者均以「空間鄰近性決定相關強度」為核心數學原理。"
          }
        }
      },
      {
        id: "geo-g3-1-u2-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科計算",
        questionType: "literacy",
        stem: "某公衛團隊分析登革熱病例點資料，分別以「搜尋半徑 100 m」與「搜尋半徑 1,000 m」執行核密度估計（KDE）。若防疫人員目標是精準鎖定「單一社區巷弄內的孳生源熱點」進行噴藥，應選用哪一組設定？",
        options: [
          { label: "A", text: "搜尋半徑 1,000 m，因平滑面積越大越能精準定位單一巷弄" },
          { label: "B", text: "搜尋半徑設為 50 公里，直接覆蓋整個直轄市" },
          { label: "C", text: "搜尋半徑 100 m，因小半徑能保留鄰里微尺度局部群聚細節" },
          { label: "D", text: "兩組設定畫出的熱區範圍與邊界完全一致" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：埃及斑蚊活動半徑約 50～150 公尺，防疫噴藥須鎖定微尺度社區熱點。",
            "步驟 2：選用較小搜尋半徑（100 m）可清楚辨識單一巷弄與鄰里的局部高密度熱區，不被 1,000 m 過度平滑模糊。"
          ],
          conceptBasis: "KDE 搜尋半徑選擇須配合地理現象的實際空間作用尺度（如病媒蚊飛行距離）。",
          optionAnalysis: {
            A: "錯誤原因：1,000 m 過大，會把數個里糊成一片，無法精準鎖定巷弄。",
            B: "錯誤原因：50 公里會將整座城市平滑成單一色塊，完全喪失防疫定位意義。",
            C: "正確原因：100 m 吻合病媒蚊活動尺度，能精準呈現微熱點。",
            D: "錯誤原因：不同搜尋半徑會大幅改變熱區輪廓與峰值分布。"
          }
        }
      },
      {
        id: "geo-g3-1-u2-x7",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 空間統計",
        questionType: "literacy",
        stem: "[超綱延伸] 某研究分析全臺各鄉鎮市區「便利商店密度」的全域空間自相關，得到 Moran's I ＝ ＋0.04、Z-score ＝ ＋0.62（p ＝ 0.53）。對此統計結果的正確解讀為何？",
        options: [
          { label: "A", text: "因 Moran's I 為正值，故可斷定全臺便利商店呈現高度顯著空間群聚" },
          { label: "B", text: "此結果證明臺灣完全沒有便利商店" },
          { label: "C", text: "因 p ＝ 0.53 超過 0.5，代表呈現顯著負向空間自相關（均勻分散）" },
          { label: "D", text: "因 |Z| ＜ 1.96 且 p ＞ 0.05 未達統計顯著，無法拒絕空間隨機分布的虛無假設" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：判讀 Moran's I 不能只看正負號，必須檢定統計顯著性（常用 α ＝ 0.05，對應 |Z| ＞ 1.96）。",
            "步驟 2：本題 Z ＝ ＋0.62 遠小於 1.96 且 p ＝ 0.53 ＞ 0.05，顯示該微弱正值可能僅出於隨機抽樣波動，統計上應判為隨機分布。"
          ],
          conceptBasis: "Moran's I 須同時結合 Z-score（|Z|＞1.96）與 p 值（p＜0.05）方能宣稱顯著群聚或分散。",
          optionAnalysis: {
            A: "錯誤原因：忽略統計顯著性檢定，＋0.04 過於接近 0 且未達顯著。",
            B: "錯誤原因：空間自相關僅檢定分布型態，與總數是否為 0 無關。",
            C: "錯誤原因：顯著負向自相關須滿足 I ＜ 0 且 Z ＜ −1.96（p ＜ 0.05）。",
            D: "正確原因：|Z| ＜ 1.96 且 p ＝ 0.53，統計上與隨機分布無顯著差異。"
          }
        }
      },
      {
        id: "geo-g3-1-u2-x8",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 地統計學",
        questionType: "literacy",
        stem: "[超綱延伸] 在克利金法（Kriging）的半變異元圖（Semivariogram）中，隨著樣本點對距離 h 逐漸增大，半變異值 γ(h) 持續上升直到某個臨界距離（稱為「變程 Range」）後趨於平緩（稱為「基台 Sill」）。「變程（Range）」的地理意義為何？",
        options: [
          { label: "A", text: "超過變程距離的兩點已不再具有空間自相關性，可視為彼此統計獨立" },
          { label: "B", text: "變程代表研究區內所有樣本點的海拔平均值" },
          { label: "C", text: "變程越大代表該地理現象越沒有空間規律" },
          { label: "D", text: "變程是該地圖的最小比例尺分母" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：半變異值 γ(h) 衡量相距 h 的兩點數值差異平方平均；距離越近越相似（γ 越小），距離越遠越不相似（γ 越大）。",
            "步驟 2：當距離達到「變程（Range）」時，γ(h) 達到平頂（Sill），代表超過此距離後兩點不再具空間自相關性。"
          ],
          conceptBasis: "半變異元圖的變程（Range）即為空間自相關的最大有效影響距離。",
          optionAnalysis: {
            A: "正確原因：變程界定了地理學第一定律「相近相關」的有效距離邊界。",
            B: "錯誤原因：變程單位為水平距離，非海拔平均。",
            C: "錯誤原因：變程越大代表空間自相關的影響範圍越廣、空間連續性越強。",
            D: "錯誤原因：與地圖比例尺分母無關。"
          }
        }
      }
    ],
    "g3-1-u3": [
      {
        id: "geo-g3-1-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修I素養",
        questionType: "literacy",
        stem: "地政事務所測量員須重新鑑定市中心高價商業區的土地界址，要求平面定位誤差必須小於 2 公分。下列哪一種定位技術最能滿足此精度要求？",
        options: [
          { label: "A", text: "智慧型手機單點 GPS 定位" },
          { label: "B", text: "RTK（即時動態載波相位差分）GNSS 定位" },
          { label: "C", text: "行動電話基地台三角定位" },
          { label: "D", text: "IP 位址地理定位" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：手機單點 GPS 誤差約 3～10 公尺，基地台與 IP 定位誤差更達數百公尺至數公里。",
            "步驟 2：RTK 透過已知基準站即時傳送載波相位差分修正，能將誤差壓低至 1～2 公分，符合地籍界址測量標準。"
          ],
          conceptBasis: "RTK 差分定位可達公分級（1～2 cm）精度，專用於高精度工程與地籍測量。",
          optionAnalysis: {
            A: "錯誤原因：手機單點定位誤差達數公尺，遠超 2 公分門檻。",
            B: "正確原因：RTK 載波相位差分可達公分級定位精度。",
            C: "錯誤原因：基地台定位誤差通常達數百公尺。",
            D: "錯誤原因：IP 定位僅能粗略辨識縣市或電信機房位置。"
          }
        }
      },
      {
        id: "geo-g3-1-u3-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修I素養",
        questionType: "literacy",
        stem: "高中生進行「老街商圈店家類型變遷」地理實察，下列哪一項屬於該小組親自蒐集的「一手資料（Primary Data）」？",
        options: [
          { label: "A", text: "至內政部統計處下載該鄉鎮近十年戶籍人口表" },
          { label: "B", text: "從政府開放資料平臺下載 1995 年歷史航空正射影像" },
          { label: "C", text: "組員持問卷沿街訪談 40 位老街店家並用手機記錄各店座標與照片" },
          { label: "D", text: "引用中央氣象署網站公告的該地區年平均降雨量" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：一手資料指研究者針對特定研究目的，親自於田野現場觀測、量測或訪談取得之原始資料。",
            "步驟 2：下載官方統計表、歷史航照或氣象資料皆為他人已建立之二手資料。"
          ],
          conceptBasis: "親自訪談與田野實測屬一手資料；引用政府或既有平臺資料屬二手資料。",
          optionAnalysis: {
            A: "錯誤原因：下載官方人口統計屬二手資料。",
            B: "錯誤原因：歷史航照為測繪機關產製之二手資料。",
            C: "正確原因：親自沿街問卷訪談與現場定位拍照為標準一手資料。",
            D: "錯誤原因：引用氣象署公開數據屬二手資料。"
          }
        }
      },
      {
        id: "geo-g3-1-u3-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "某海岸地形實察團隊欲從沙灘高潮線垂直向內陸每隔 20 公尺測量一處沙丘高度與砂粒粒徑，以繪製完整海岸地形剖面。這種抽樣設計屬於下列何者？",
        options: [
          { label: "A", text: "系統等距抽樣（Systematic Sampling）" },
          { label: "B", text: "簡單隨機抽樣（Simple Random Sampling）" },
          { label: "C", text: "群集抽樣（Cluster Sampling）" },
          { label: "D", text: "滾雪球抽樣（Snowball Sampling）" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：沿著一條垂直海岸的樣線，依照固定空間間隔（每隔 20 公尺）依序取樣。",
            "步驟 2：此種依固定間距或規則格網抽樣的方式即為「系統等距抽樣」，最適合繪製連續地形或植群剖面。"
          ],
          conceptBasis: "系統等距抽樣依固定步距或格網取樣，空間覆蓋均勻，適合剖面調查。",
          optionAnalysis: {
            A: "正確原因：每隔 20 公尺等距量測為標準系統抽樣。",
            B: "錯誤原因：簡單隨機抽樣採完全亂數座標，不固定間距。",
            C: "錯誤原因：群集抽樣是先隨機抽數個區塊再對區塊內全查。",
            D: "錯誤原因：滾雪球抽樣為社會科學訪談特定隱蔽群體的方法。"
          }
        }
      },
      {
        id: "geo-g3-1-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "政府推動「開放資料（Open Data）」政策以利民間與防災單位加值應用。若某機關僅將全台土石流潛勢溪流表存成「掃描加密 PDF 圖片檔」放上網，這違反了開放資料的哪一項核心原則？",
        options: [
          { label: "A", text: "座標必須全部人工塗黑遮蔽原則" },
          { label: "B", text: "資料必須高價收費原則" },
          { label: "C", text: "必須限定公務員帳號登入才能瀏覽原則" },
          { label: "D", text: "機器可讀性與結構化開放格式（如 CSV、GeoJSON）原則" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：開放資料三大要件為「免費公開取得」、「開放授權允許再製」與「機器可讀結構化格式」。",
            "步驟 2：掃描圖片型 PDF 無法被程式或 GIS 軟體直接解析讀取，違反機器可讀原則。"
          ],
          conceptBasis: "開放資料須提供 CSV、JSON、GeoJSON、SHP 等機器可直接讀取處理之開放格式。",
          optionAnalysis: {
            A: "錯誤原因：災害潛勢溪流為公共安全資訊，座標公開才能防災。",
            B: "錯誤原因：開放資料原則強調免費或僅收最低複製成本。",
            C: "錯誤原因：開放資料應無差別公開，不設身分登入門檻。",
            D: "正確原因：掃描 PDF 屬非結構化影像，程式與 GIS 無法直接匯入運算。"
          }
        }
      },
      {
        id: "geo-g3-1-u3-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科應用",
        questionType: "literacy",
        stem: "某高中地理科學生欲製作「校園周邊淹水與無障礙避難路線圖」，在結合 OpenStreetMap（OSM）與政府淹水潛勢圖時，發現 OSM 上部分巷弄尚未標註人行道寬度與路障。學生最適合採取下列何種做法？",
        options: [
          { label: "A", text: "刪除 OSM 資料庫中所有道路圖層重頭自己發明座標系" },
          { label: "B", text: "直接虛構所有巷弄寬度皆為 10 公尺以節省田野時間" },
          { label: "C", text: "實地踏查量測巷弄寬度與路障，並依 OSM 標籤規範回饋編輯更新圖資，兼顧自身專題與公民共享" },
          { label: "D", text: "放棄使用地圖，改以純文字背誦全區所有門牌號碼" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：OSM 屬自願性地理資訊（VGI），其精細度仰賴在地公民實地驗證與補齊屬性。",
            "步驟 2：學生實察量測並回饋更新至 OSM，既提升自家防災圖準確度，也具體實踐公民科學共享精神。"
          ],
          conceptBasis: "VGI 公民製圖可透過田野實察補齊在地微尺度屬性，提升開放圖資品質。",
          optionAnalysis: {
            A: "錯誤原因：惡意刪除共享圖資屬破壞行為，且自創座標系無法互通。",
            B: "錯誤原因：虛構數據嚴重違反科學誠信且會誤導避難規劃。",
            C: "正確原因：結合田野實察補齊缺漏並回饋開放社群，最符現代地理實察精神。",
            D: "錯誤原因：背誦門牌無法呈現空間淹水與避難路徑關係。"
          }
        }
      },
      {
        id: "geo-g3-1-u3-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科倫理",
        questionType: "literacy",
        stem: "某實察小組調查社區內「獨居長者防災避難需求」，透過訪談記錄了 30 位長者的精確住家門牌、姓名、病史與每日作息。當小組要將調查成果繪製成公開網頁地圖展示時，應如何落實研究倫理？",
        options: [
          { label: "A", text: "將長者姓名、病史與精確門牌座標完整公開，讓網友自由下載" },
          { label: "B", text: "執行去識別化與空間模糊化處理（例如彙整至村里或網格層級呈現需求熱區），並事先取得受訪者知情同意" },
          { label: "C", text: "不需告知受訪者調查用途，秘密錄音並直接上傳影音平臺" },
          { label: "D", text: "將長者個資販售給商業保險公司換取實察經費" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：精確住址搭配獨居長者身分與作息屬高度敏感個資，直接公開點位恐引發治安與隱私侵害風險。",
            "步驟 2：地理實察倫理要求事先取得「知情同意」，公開展示時須「去識別化」並透過空間彙整（如網格／村里）保護弱勢個資。"
          ],
          conceptBasis: "地理實察倫理三大核心：知情同意、個資去識別化、敏感點位空間模糊化。",
          optionAnalysis: {
            A: "錯誤原因：公開獨居長者精確住址與作息嚴重危害當事人隱私與人身安全。",
            B: "正確原因：知情同意與空間彙整去識別化是保護受訪者的標準倫理規範。",
            C: "錯誤原因：秘密錄音公開違反研究倫理與個人資料保護法。",
            D: "錯誤原因：販售受訪者個資嚴重違法且違背學術倫理。"
          }
        }
      },
      {
        id: "geo-g3-1-u3-x7",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 空間謬誤",
        questionType: "literacy",
        stem: "[超綱延伸] 某社會地理研究發現「平均家戶所得越高的行政區，民眾支持大眾運輸的比例也越高」，於是記者據此撰文宣稱「越有錢的個人就越愛搭公車捷運」。這種直接把「區域群體統計關聯」推論至「個別個人行為」的邏輯錯誤，在地理學上稱為什麼？",
        options: [
          { label: "A", text: "牛眼內插效應" },
          { label: "B", text: "多路徑反射誤差（Multipath Error）" },
          { label: "C", text: "中心投影高差位移" },
          { label: "D", text: "生態謬誤（Ecological Fallacy）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：高所得行政區（如臺北市中心）通常捷運公車最密集，搭車者很可能是該區內的中低所得上班族或租屋族，而非最高所得者本人。",
            "步驟 2：誤將空間彙整單元（群體）的相關性直接套用到單元內的個體身上，稱為「生態謬誤（Ecological Fallacy）」。"
          ],
          conceptBasis: "生態謬誤指由群體／區域統計特徵錯誤推論個別個體屬性。",
          optionAnalysis: {
            A: "錯誤原因：牛眼效應屬 IDW 空間內插現象。",
            B: "錯誤原因：多路徑誤差為 GNSS 衛星訊號反射現象。",
            C: "錯誤原因：高差位移屬航測幾何變形。",
            D: "正確原因：由行政區平均推論至個人行為是經典的生態謬誤。"
          }
        }
      },
      {
        id: "geo-g3-1-u3-x8",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 樣方分析",
        questionType: "literacy",
        stem: "[超綱延伸] 在進行田野樣方分析（Quadrat Analysis）計算變異數均值比（VMR）時，若某研究區內所有樣方記錄到的植物株數完全相同（皆為 5 株，樣本變異數 s² ＝ 0），則其 VMR 值與空間分布型態分別為何？",
        options: [
          { label: "A", text: "VMR ＝ 0，呈現完全均勻（規則）分布" },
          { label: "B", text: "VMR ＝ 1，呈現完全隨機分布" },
          { label: "C", text: "VMR ＝ 5，呈現極端群聚分布" },
          { label: "D", text: "VMR 為無限大，無法判別" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：樣本平均值 x̄ ＝ 5，因每格皆為 5，與平均差皆為 0，故變異數 s² ＝ 0。",
            "步驟 2：代入公式 VMR ＝ s² / x̄ ＝ 0 ÷ 5 ＝ 0。VMR ＝ 0 代表毫無疏密變異，屬極致均勻（規則）分布（如人工等距造林）。"
          ],
          conceptBasis: "VMR ＝ s² / x̄ ＝ 0 代表完全均勻分布；≈1 隨機；＞1 群聚。",
          optionAnalysis: {
            A: "正確原因：s² ＝ 0 故 VMR ＝ 0，對應完全均勻規則分布。",
            B: "錯誤原因：VMR ＝ 1 須滿足 s² ＝ x̄ ＝ 5。",
            C: "錯誤原因：誤將平均值 5 當作 VMR。",
            D: "錯誤原因：分母 x̄ ＝ 5 非 0，商數為 0 而非無限大。"
          }
        }
      }
    ],
    "g3-2-u1": [
      {
        id: "geo-g3-2-u1-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修II素養",
        questionType: "literacy",
        stem: "臺灣政府於 2023 年將《溫室氣體減量及管理法》修法更名為《氣候變遷因應法》，正式將「2050 年淨零排放」入法，並授權環境部開徵碳費。此項碳費徵收制度主要屬於氣候治理中的哪一環節？",
        options: [
          { label: "A", text: "氣候減緩（Mitigation）之經濟誘因工具" },
          { label: "B", text: "氣候調適（Adaptation）之工程防洪工具" },
          { label: "C", text: "增加化石燃料發電比例的補貼政策" },
          { label: "D", text: "完全禁止國內工業生產的禁令" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：課徵碳費是透過「污染者付費」將碳排放外部成本內部化，迫使排碳大戶投資節能與綠電減碳。",
            "步驟 2：直接針對溫室氣體源頭減量的政策工具屬於「氣候減緩（Mitigation）」。"
          ],
          conceptBasis: "碳費／碳定價透過經濟誘因促使企業減排，屬氣候減緩政策。",
          optionAnalysis: {
            A: "正確原因：碳費促使企業提報自主減量計畫以降低碳排，屬核心減緩工具。",
            B: "錯誤原因：調適是因應已發生氣候災害的防禦措施，如滯洪池與預警。",
            C: "錯誤原因：碳費墊高化石燃料成本，反而加速淘汰高碳發電。",
            D: "錯誤原因：碳費並非禁止工業生產，而是引導產業低碳轉型。"
          }
        }
      },
      {
        id: "geo-g3-2-u1-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修II素養",
        questionType: "literacy",
        stem: "在 IPCC AR6 的五條共享社會經濟路徑（SSP）情境中，哪一條路徑代表「全球積極減碳、2050 年前後達成淨零，並最有機會將本世紀末升溫控制在 1.5°C 左右」？",
        options: [
          { label: "A", text: "SSP5-8.5（極高化石燃料排放情境）" },
          { label: "B", text: "SSP1-1.9（極低排放永續發展情境）" },
          { label: "C", text: "SSP3-7.0（區域對立高排放情境）" },
          { label: "D", text: "SSP2-4.5（中度排放照常發展情境）" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：SSP 後方數字（1.9、2.6、4.5、7.0、8.5）代表西元 2100 年的輻射強迫力（W/m²），數值越小代表減碳越積極、升溫越低。",
            "步驟 2：SSP1-1.9 為最積極的永續極低排放路徑，對應巴黎協定 1.5°C 目標。"
          ],
          conceptBasis: "IPCC AR6 中 SSP1-1.9 為最嚴格減碳路徑（守 1.5°C），SSP5-8.5 為最極端高排路徑。",
          optionAnalysis: {
            A: "錯誤原因：SSP5-8.5 為最嚴重高排放情境，世紀末恐升溫逾 4°C。",
            B: "正確原因：SSP1-1.9 代表永續發展與極低輻射強迫（1.9 W/m²），對應 1.5°C 目標。",
            C: "錯誤原因：SSP3-7.0 為高排放且國際分裂情境。",
            D: "錯誤原因：SSP2-4.5 屬中度排放路徑，世紀末升溫約 2.7°C，超過 1.5°C 目標。"
          }
        }
      },
      {
        id: "geo-g3-2-u1-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科時事",
        questionType: "literacy",
        stem: "歐盟 CBAM（碳邊境調整機制）於 2026 年起正式進入收費期，對臺灣以出口導向為主的扣件（螺絲螺帽）、鋼鐵與鋁製品業者造成直接衝擊。面對 CBAM，臺灣製造業者最能從根本降低憑證支出的策略為何？",
        options: [
          { label: "A", text: "停止記錄工廠用電與碳排數據，改用歐盟公告的最高懲罰性預設值申報" },
          { label: "B", text: "將製程改為高耗煤高爐煉鋼以降低原料單價" },
          { label: "C", text: "加速導入低碳電爐、採購再生能源並完成 ISO 14064/14067 碳盤查以降低產品碳含量" },
          { label: "D", text: "僅將貨櫃改道非洲好望角即可免除歐盟海關 CBAM 查核" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：CBAM 費用與「產品單位碳含量」成正比；若未提供經查驗的實測數據，歐盟將套用極高的懲罰性預設值。",
            "步驟 2：因此業者唯有實質減碳（電爐、綠電、廢鋼回收）並取得國際認證碳足跡，方能壓低 CBAM 成本並贏得綠色訂單。"
          ],
          conceptBasis: "因應 CBAM 之根本對策：實質製程減碳＋綠電採購＋可信碳盤查驗證。",
          optionAnalysis: {
            A: "錯誤原因：不申報而套用預設值會被課徵最高額度碳費，喪失競爭力。",
            B: "錯誤原因：傳統燃煤高爐碳含量極高，反而使 CBAM 費用暴增。",
            C: "正確原因：降低產品碳含量並具備第三方查證數據，是根本減輕 CBAM 負擔的解方。",
            D: "錯誤原因：CBAM 依進口商品原產地與製程碳含量課徵，與海運航線繞道無關。"
          }
        }
      },
      {
        id: "geo-g3-2-u1-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "水利署近年推動「逕流分擔與出流管制」政策，要求新建大型開發案須於基地內設置滯洪池或雨水貯留設施，不得將驟增的地表逕流全數排入既有都市雨水下水道。此舉在國土防災上的核心思維轉變為何？",
        options: [
          { label: "A", text: "禁止都市內任何公園綠地留存雨水" },
          { label: "B", text: "將所有河川行水區填平蓋滿高樓以增加都市稅收" },
          { label: "C", text: "徹底取消氣象預報系統，改由開發商自行決定颱風路徑" },
          { label: "D", text: "由過去一味加高堤防的「與水爭地、單一工程防洪」，轉向流域土地共同承洪的「韌性治水」" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：極端氣候下短延時強降雨頻頻突破傳統堤防與下水道設計標準，單靠加高堤防已不敷因應。",
            "步驟 2：逕流分擔（讓公園、校園、農田暫時蓄洪）與出流管制（開發案自行滯洪不增加下游負擔）展現「與水共存」的韌性調適思維。"
          ],
          conceptBasis: "逕流分擔與出流管制將防洪責任由河道堤防擴展至整個集水區土地共同承洪。",
          optionAnalysis: {
            A: "錯誤原因：逕流分擔正是善用公園綠地作為滯洪空間。",
            B: "錯誤原因：填平行水區會大幅縮減通洪斷面，加劇洪災。",
            C: "錯誤原因：預警系統與工程／非工程防災相輔相成，絕非取消。",
            D: "正確原因：精準點出從傳統單點工程防堵轉向全域承洪的韌性治水思維。"
          }
        }
      },
      {
        id: "geo-g3-2-u1-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科判讀",
        questionType: "literacy",
        stem: "同一規模強震襲擊兩座地質條件相近、與斷層距離相同且人口數相等的城鎮（危害度 H 與暴露度 E 相近），但甲鎮傷亡人數與倒塌屋數僅為乙鎮的十分之一。依災害風險架構，造成兩鎮災情懸殊的關鍵差異為何？",
        options: [
          { label: "A", text: "甲鎮的地震震度危害度 H 比乙鎮高出十倍" },
          { label: "B", text: "甲鎮的建物耐震法規落實度高、社區防災演練完善，使「脆弱度 V」顯著低於乙鎮" },
          { label: "C", text: "乙鎮完全沒有任何建築物與居民居住" },
          { label: "D", text: "甲鎮透過徵收碳費成功阻止了地殼板塊釋放能量" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：題幹已控制兩鎮的危害度 H（地震規模與地質相近）及暴露度 E（人口數相等）。",
            "步驟 2：依 R ＝ H × E × V，災情差距必然源於「脆弱度 V」——包含建築耐震品質、緊急醫療與社區應變能力。"
          ],
          conceptBasis: "相同危害度與暴露度下，社會經濟與建築耐震品質決定的「脆弱度 V」主導最終災損。",
          optionAnalysis: {
            A: "錯誤原因：若危害度高十倍，災情應更嚴重而非更輕。",
            B: "正確原因：耐震補強與防災演練直接壓低脆弱度 V，大幅減輕傷亡。",
            C: "錯誤原因：若無居民與建物則暴露度為 0，不會有嚴重傷亡。",
            D: "錯誤原因：碳費針對氣候變遷減碳，無法阻止板塊地震。"
          }
        }
      },
      {
        id: "geo-g3-2-u1-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "跨國科技品牌（如 Apple、Microsoft）近年紛紛宣布 2030 年達成「全價值鏈碳中和」，並要求臺灣的晶片、機殼與組裝供應商必須全面使用 100% 再生能源（RE100）。對這些國際品牌而言，臺灣供應商製造零組件所產生的碳排，計入該品牌的哪一個盤查範疇？",
        options: [
          { label: "A", text: "範疇一（Scope 1）" },
          { label: "B", text: "範疇二（Scope 2）" },
          { label: "C", text: "範疇三（Scope 3）" },
          { label: "D", text: "不屬於任何溫室氣體盤查範疇" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：範疇一與範疇二僅限品牌公司「自身」辦公室與自有廠房的直接燃燒與外購電力。",
            "步驟 2：上游代工供應商製造零組件、原料開採與海空運輸所產生的排放，對品牌商而言皆屬「範疇三（Scope 3）」。"
          ],
          conceptBasis: "上游供應鏈與下游產品生命週期排放均歸屬於企業之範疇三（Scope 3）。",
          optionAnalysis: {
            A: "錯誤原因：範疇一僅限品牌自身直接擁有的燃燒設備或車輛排放。",
            B: "錯誤原因：範疇二僅限品牌自身場域外購電力之間接排放。",
            C: "正確原因：外包供應鏈製造碳排屬品牌商的範疇三，這正是 RE100 綠色供應鏈壓力的來源。",
            D: "錯誤原因：多數科技品牌逾 70% 總碳排來自範疇三，是淨零盤查重中之重。"
          }
        }
      },
      {
        id: "geo-g3-2-u1-x7",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 氣候臨界點",
        questionType: "literacy",
        stem: "[超綱延伸] 氣候模式指出，若格陵蘭冰蓋因暖化加速融化並將大量冰冷「淡水」注入北大西洋高緯海域，可能削弱「大西洋經向翻轉環流（AMOC）」。其核心物理機制與對西歐氣候的潛在衝擊為何？",
        options: [
          { label: "A", text: "北大西洋暖流會轉向直接改道流入印度洋" },
          { label: "B", text: "表層海水鹽度暴增 → 加速高緯深層水下沉 → 暖流加倍強勁 → 西歐冬季完全無雪" },
          { label: "C", text: "淡水注入使海平面下降 50 公尺，西歐全面陸連北美洲" },
          { label: "D", text: "表層海水鹽度與密度下降 → 阻礙高緯海水下沉驅動力 → 北上暖流減弱 → 西歐恐出現劇烈降溫與極端氣候" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：AMOC（溫鹽環流）的驅動引擎是北大西洋高緯表層海水因「低溫＋高鹽」導致高密度而下沉。",
            "步驟 2：大量冰川融水（淡水）稀釋鹽度、降低表層密度，削弱海水下沉動力，使輸送熱量至歐洲的北大西洋暖流減弱，恐令西歐異常降溫。"
          ],
          conceptBasis: "溫鹽環流（AMOC）由溫度與鹽度差驅動，極地融水淡化會削弱下沉流並衝擊西歐氣候。",
          optionAnalysis: {
            A: "錯誤原因：受限於大陸板塊配置，北大西洋暖流不可能改道流入印度洋。",
            B: "錯誤原因：冰蓋融水是淡水，會使海水鹽度「下降」而非暴增。",
            C: "錯誤原因：陸地冰蓋融化會導致全球海平面「上升」而非下降。",
            D: "正確原因：精準闡述淡水淡化鹽度→密度降→下沉弱→暖流減弱→西歐降溫的連鎖機制。"
          }
        }
      },
      {
        id: "geo-g3-2-u1-x8",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 碳權與漂綠",
        questionType: "literacy",
        stem: "[超綱延伸] 某跨國航空公司在未實質減少航班燃油消耗的情況下，僅廉價購買「原本就不會被砍伐的既有保護區森林碳權」即對外宣稱已達成「碳中和飛行」，遭環保團體指控為「漂綠（Greenwashing）」。此案例違反高品質碳權的哪一項關鍵原則？",
        options: [
          { label: "A", text: "外加性（Additionality）原則：若無該碳權資金挹注，該減碳或保林效益本就不會發生" },
          { label: "B", text: "地理學第一定律距離衰減原則" },
          { label: "C", text: "航測立體像對 60% 重疊原則" },
          { label: "D", text: "韋伯原料指數大於 1 原則" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：高品質碳權須符合「外加性（Additionality）」、「永久性（Permanence）」與「不重複計算」。",
            "步驟 2：該保護區原本就不存在砍伐威脅，購買其碳權並未創造任何「額外」減碳量，卻被拿來抵銷真實航空排碳，即違反外加性原則並構成漂綠。"
          ],
          conceptBasis: "外加性（Additionality）是檢驗碳權真偽與防範漂綠的最核心標準。",
          optionAnalysis: {
            A: "正確原因：未創造額外減碳效益的幽靈碳權違反外加性原則。",
            B: "錯誤原因：距離衰減與碳權核發品質無關。",
            C: "錯誤原因：此為航空攝影測量原則。",
            D: "錯誤原因：此為工業區位論原料導向判準。"
          }
        }
      }
    ],
    "g3-2-u2": [
      {
        id: "geo-g3-2-u2-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修II素養",
        questionType: "literacy",
        stem: "臺灣中南部沿海養殖魚塭近年廣泛推動「漁電共生」，在維持七成以上原有水產養殖產能的前提下，於魚塭堤岸或水面架設太陽光電板。相較於直接填平良田種電，漁電共生最主要的空間土地利用優勢為何？",
        options: [
          { label: "A", text: "達成土地「一地多用」複合效益，緩解再生能源與農漁業爭地衝突，並可適度遮蔭減緩夏季高溫" },
          { label: "B", text: "使太陽光電在半夜無日照時也能維持 100% 滿載發電" },
          { label: "C", text: "完全取代彰化外海所有離岸風力發電場" },
          { label: "D", text: "徹底消除該地區地層下陷並將海水轉化為淡水" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：臺灣地狹人稠，大面積地面型光電易與農地、濕地及黑面琵鷺等候鳥棲地產生衝突。",
            "步驟 2：漁電共生強調「養殖為主、綠能為輔」的一地多用，並保留生態緩衝區以兼顧糧食安全與綠能轉型。"
          ],
          conceptBasis: "漁電共生透過土地複合利用緩解綠能與農漁空間競合，仍須注意生態棲地評估。",
          optionAnalysis: {
            A: "正確原因：一地多用兼顧漁業收益與發電，減緩純農地變更之衝突。",
            B: "錯誤原因：太陽光電夜間無法發電，與是否架設於魚塭無關。",
            C: "錯誤原因：光電與冬季強風的離岸風電具季節互補性，非互相取代。",
            D: "錯誤原因：光電板不具備海水淡化功能。"
          }
        }
      },
      {
        id: "geo-g3-2-u2-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修II素養",
        questionType: "literacy",
        stem: "臺灣農業與食品消耗的「水足跡」分析顯示，生產 1 公斤牛肉耗水約 15,000 公升，遠高於 1 公斤豬肉（約 6,000 公升）與 1 公斤穀物蔬菜（約 300～2,500 公升）。造成牛肉虛擬水含量極高的最主要原因為何？",
        options: [
          { label: "A", text: "牛隻每天必須浸泡在淡水湖泊中 20 小時以上" },
          { label: "B", text: "肉牛生長期長，需消耗巨量灌溉種植的牧草與穀物飼料（間接耗水遠大於牛隻直接飲水）" },
          { label: "C", text: "牛肉包裝廠清洗牛肉時每公斤耗用 14,000 公升自來水" },
          { label: "D", text: "全球肉牛全數飼養在撒哈拉沙漠正中央" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：依生態能量金字塔與飼料轉換率，生產 1 公斤牛肉約需消耗 7～10 公斤以上穀物飼料與大量牧草。",
            "步驟 2：絕大部分牛肉水足跡（逾 95%）來自種植這些飼料作物所消耗的綠水與藍水。"
          ],
          conceptBasis: "畜產品高虛擬水主因是上游飼料作物種植的龐大耗水量。",
          optionAnalysis: {
            A: "錯誤原因：牛隻為陸生動物，無須長期泡水。",
            B: "正確原因：飼料作物種植耗水佔牛肉水足跡絕大多數。",
            C: "錯誤原因：加工清洗耗水僅佔牛肉總水足跡極小比例。",
            D: "錯誤原因：全球主要肉牛產區位於美洲大平原、南美彭巴草原與澳洲等地。"
          }
        }
      },
      {
        id: "geo-g3-2-u2-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科時事",
        questionType: "literacy",
        stem: "2023～2024 年中美洲巴拿馬運河因聖嬰現象引發嚴重乾旱，供給運河水閘運作的「加通湖（Gatun Lake）」水位創歷史新低，迫使運河管理局大幅削減每日通行船次並限制吃水深度。此事件凸顯下列哪一地理現象？",
        options: [
          { label: "A", text: "巴拿馬運河封閉僅影響地中海內部短程渡輪，對亞洲至美東貿易無影響" },
          { label: "B", text: "巴拿馬運河是直接引用太平洋海水運作，與當地淡水降雨量無關" },
          { label: "C", text: "氣候變遷與極端乾旱已直接威脅全球海運咽喉運作，並推升跨洲貨櫃與能源運輸成本" },
          { label: "D", text: "乾旱使巴拿馬運河水閘升降速度加快兩倍" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：巴拿馬運河屬「水閘式運河」，每通行一艘大型船隻需消耗約 2 億公升來自人工淡水湖（加通湖）的淡水。",
            "步驟 2：極端乾旱導致淡水庫存告急、被迫限航，亞洲至美東貨輪須改道蘇伊士運河或繞行南美洲麥哲倫海峽，展現氣候風險對全球供應鏈的連鎖衝擊。"
          ],
          conceptBasis: "巴拿馬運河仰賴淡水湖操作水閘，對極端乾旱高度敏感，屬氣候型供應鏈咽喉風險。",
          optionAnalysis: {
            A: "錯誤原因：巴拿馬運河正是亞洲往返美國東岸最關鍵的海運捷徑。",
            B: "錯誤原因：巴拿馬運河操作水閘使用的是加通湖「淡水」，並非海水。",
            C: "正確原因：聖嬰乾旱限航直接衝擊全球航運效率與運價。",
            D: "錯誤原因：缺水導致限航與漫長排隊，並不會加快通行速度。"
          }
        }
      },
      {
        id: "geo-g3-2-u2-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科地緣",
        questionType: "literacy",
        stem: "中國大陸長期面臨所謂的「麻六甲困境（Malacca Dilemma）」，因此積極投入中巴經濟走廊（瓜達爾港油管）、中緬油氣管與中俄西伯利亞天然氣管線建設。所謂「麻六甲困境」的核心地緣政治憂慮為何？",
        options: [
          { label: "A", text: "中國境內石油產量過剩，無法經麻六甲海峽向中東出口石油" },
          { label: "B", text: "麻六甲海峽冬季會全面結冰導致油輪無法航行" },
          { label: "C", text: "麻六甲海峽位於北冰洋極圈內，距離中國過於遙遠" },
          { label: "D", text: "中國約八成海運進口石油必經狹窄的麻六甲海峽，若爆發戰事極易遭海上封鎖而切斷能源命脈" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：麻六甲海峽最窄處僅約 2.8 公里，是中東與非洲原油運往東亞的必經咽喉。",
            "步驟 2：為分散單一海運通道被封鎖的戰略風險，中國透過陸上油氣管線（俄、緬、哈薩克）與港口布局建立多元替代路徑。"
          ],
          conceptBasis: "麻六甲困境指東亞高度依賴單一狹窄海峽輸入能源所衍生的地緣戰略脆弱性。",
          optionAnalysis: {
            A: "錯誤原因：中國是全球最大原油淨進口國，而非對中東出口石油國。",
            B: "錯誤原因：麻六甲海峽鄰近赤道，屬終年高溫的熱帶雨林氣候，絕不結冰。",
            C: "錯誤原因：麻六甲海峽位於東南亞馬來半島與蘇門答臘島之間。",
            D: "正確原因：單一咽喉海運高度集中使能源安全易受封鎖威脅。"
          }
        }
      },
      {
        id: "geo-g3-2-u2-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "雖然美國與日本透過鉅額補貼邀請臺灣先進晶圓代工大廠前往亞利桑那州與熊本設廠，但產業地理學者普遍認為臺灣本土的半導體製造生態系短期內仍難以被完全取代。其最核心的產業地理優勢為何？",
        options: [
          { label: "A", text: "臺灣境內蘊藏全球 90% 的原生稀土與高純度石油礦藏" },
          { label: "B", text: "西部科技走廊高度密集的上下游供應鏈「產業群聚效應」、高素質工程師密度與極高製程良率" },
          { label: "C", text: "臺灣完全不受地震、颱風與水電供應限制" },
          { label: "D", text: "臺灣距離歐洲與美國本土的陸路距離比墨西哥更近" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：新竹、臺中、臺南三大科學園區藉由高鐵串聯成「一日半導體生活圈」，涵蓋 IC 設計、光罩、化學氣體、設備維修與封裝測試完整聚落。",
            "步驟 2：這種數十年累積的高度空間聚集外部經濟（聚集經濟）與人才文化，使成本與良率具備極強競爭護城河。"
          ],
          conceptBasis: "高度完整的垂直專業分工與空間產業群聚（聚集經濟）是臺灣半導體核心優勢。",
          optionAnalysis: {
            A: "錯誤原因：臺灣缺乏稀土與油氣礦藏，多仰賴進口。",
            B: "正確原因：完整聚落、高效率協作與工程人才密度是海外新廠短期難以複製的關鍵。",
            C: "錯誤原因：臺灣反而面臨地震、颱風與水電調度挑戰，全靠高度應變韌性克服。",
            D: "錯誤原因：臺灣為海島，與歐美相隔大洋無陸路相連。"
          }
        }
      },
      {
        id: "geo-g3-2-u2-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科判讀",
        questionType: "literacy",
        stem: "臺灣西部沿海某地水資源局評估水庫調度時指出：「雖然臺灣年平均降雨量達 2,500 mm（遠高於世界平均），但每人每年平均可分配降雨量卻僅約世界平均的五分之一，屬聯合國定義的缺水區域。」造成此反差的自然與人文地理原因為何？",
        options: [
          { label: "A", text: "臺灣全島皆為平坦大平原，河川水流太慢導致全數蒸發" },
          { label: "B", text: "臺灣位於副熱帶高壓中心，全年幾乎滴雨不降" },
          { label: "C", text: "山高坡陡河川短促（暴雨迅速入海）、降雨季節高度集中（豐枯懸殊），加上人口密度極高" },
          { label: "D", text: "臺灣人口稀少但工業完全不回收任何製程冷卻水" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：自然面上，中央山脈脊梁高聳、河川短促湍急，加上降雨集中於 5～10 月梅雨與颱風季，約七成逕流迅速奔流入海無法蓄留。",
            "步驟 2：人文面上，全臺人口密度高居世界前列，總雨量除以龐大人口後人均分配量極低。"
          ],
          conceptBasis: "臺灣缺水主因：地形陡峻蓄水難＋降雨時空極度不均＋人口高度密集。",
          optionAnalysis: {
            A: "錯誤原因：臺灣山地與丘陵佔比逾七成，非平坦大平原。",
            B: "錯誤原因：臺灣屬季風氣候，年雨量高達 2,500 mm，並非終年無雨沙漠。",
            C: "正確原因：完整歸納地形坡陡、豐枯懸殊與高人口密度三大關鍵成因。",
            D: "錯誤原因：臺灣人口極為稠密，且科學園區半導體廠製程水回收率高達 85% 以上。"
          }
        }
      },
      {
        id: "geo-g3-2-u2-x7",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 能源地緣",
        questionType: "literacy",
        stem: "[超綱延伸] 2022 年俄烏戰爭爆發後，歐洲大幅削減對俄羅斯陸上管線天然氣的依賴，轉向美國、卡達大舉採購「液化天然氣（LNG）」並加速建置浮動式 LNG 接收站（FSRU）。此能源轉向如何重塑全球天然氣貿易的空間格局？",
        options: [
          { label: "A", text: "迫使亞洲國家停止向卡達與澳洲進口任何天然氣" },
          { label: "B", text: "使歐洲各國全面放棄再生能源，改回以煤炭為唯一發電來源" },
          { label: "C", text: "讓天然氣運輸成本降至零，不再受海峽咽喉影響" },
          { label: "D", text: "由過去高度綁定固定管線的「區域雙邊壟斷市場」，加速轉型為透過海運貨輪彈性調度的「全球整合現貨市場」" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：陸上管線天然氣具有高度空間鎖定性（建好管線只能賣給固定下游國），易成為地緣武器。",
            "步驟 2：LNG 經超低溫液化後改由海運槽船全球調度，雖成本較高，但賦予進口國多元採購彈性，也使歐亞氣價更加緊密連動。"
          ],
          conceptBasis: "管線氣具地理鎖定性；LNG 海運化使天然氣邁向全球彈性市場，同時拉高歐亞競價連動。",
          optionAnalysis: {
            A: "錯誤原因：亞洲仍持續向澳洲與卡達進口 LNG，並與歐洲形成價格競爭。",
            B: "錯誤原因：俄烏戰爭反而促使歐盟提出 REPowerEU，大幅加速綠能建置以求能源自主。",
            C: "錯誤原因：LNG 液化、海運與再氣化成本高昂，且仍高度依賴荷姆茲與麻六甲等海運咽喉。",
            D: "正確原因：海運 LNG 打破管線地理綁定，促使全球天然氣市場加速整合。"
          }
        }
      },
      {
        id: "geo-g3-2-u2-x8",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 跨國水資源",
        questionType: "literacy",
        stem: "[超綱延伸] 位於湄公河最下游的越南「九龍江三角洲（湄公河三角洲）」是全球重要稻米出口區，近年卻頻頻面臨嚴重「旱季鹹水倒灌入農田」與「海岸線劇烈退縮」。除海平面上升外，與上游跨國流域開發最直接相關的成因為何？",
        options: [
          { label: "A", text: "上游梯級水電大壩蓄水攔沙，加上河道過度採砂，導致下游枯水期流量銳減且三角洲失去泥沙補給" },
          { label: "B", text: "上游國家將大量海水抽入湄公河河道排放" },
          { label: "C", text: "越南稻農全面改種耐鹽海藻取代稻米" },
          { label: "D", text: "上游森林全面復育導致下游洪水暴增十倍" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：瀾滄江—湄公河上游密集興建多座大型水電大壩，攔截了大量原本應輸送至下游的肥沃泥沙並改變季節流量。",
            "步驟 2：泥沙斷絕使三角洲停止淤積而轉為侵蝕退縮；枯水期淡水推力不足，南海高鹽海水便長驅直入內陸數十公里淹毀稻田。"
          ],
          conceptBasis: "上游水壩攔水攔沙＋下游採砂與抽地下水沉陷，共同加劇三角洲退縮與鹽水入侵。",
          optionAnalysis: {
            A: "正確原因：水壩攔沙減流與過度採砂是湄公河三角洲生態危機的關鍵人為推手。",
            B: "錯誤原因：上游位於內陸高原山區，並無海水可抽入河道。",
            C: "錯誤原因：稻農是被迫承受鹽害減產或轉作養蝦，非主動改種海藻。",
            D: "錯誤原因：森林涵養水源會平抑洪峰並增加枯水期基流，非造成鹽化主因。"
          }
        }
      }
    ],
    "g3-2-u3": [
      {
        id: "geo-g3-2-u3-x1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修II素養",
        questionType: "literacy",
        stem: "根據臺灣主計總處家庭收支調查，某年「最高 20% 家庭平均可支配所得」為 240 萬元，「最低 20% 家庭平均可支配所得」為 40 萬元。該年的五等分位所得倍數為多少？",
        options: [
          { label: "A", text: "4.0 倍" },
          { label: "B", text: "5.0 倍" },
          { label: "C", text: "6.0 倍" },
          { label: "D", text: "8.0 倍" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：五等分位所得倍數 ＝ 最高 20% 組平均所得 ÷ 最低 20% 組平均所得。",
            "步驟 2：代入計算 ＝ 240 ÷ 40 ＝ 6.0 倍。"
          ],
          conceptBasis: "五等分位所得倍數越高，代表社會貧富差距越大。",
          optionAnalysis: {
            A: "錯誤原因：計算商數錯誤。",
            B: "錯誤原因：誤將 (240−40)/40 ＝ 5 當作倍數。",
            C: "正確原因：240 ÷ 40 ＝ 6.0 倍。",
            D: "錯誤原因：計算商數錯誤。"
          }
        }
      },
      {
        id: "geo-g3-2-u3-x2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "選修II素養",
        questionType: "literacy",
        stem: "日本自 2014 年起大力推動「地方創生（まち・ひと・しごと創生）」，臺灣亦於 2019 年訂為「臺灣地方創生元年」。兩國推動此政策共同面對的最迫切人口與空間危機為何？",
        options: [
          { label: "A", text: "人口過度向首都圈極化集中，導致鄉村少子高齡化加劇、勞動力斷層並面臨「地方消滅」危機" },
          { label: "B", text: "鄉村地區出生率過高導致人口爆炸、農地嚴重擁擠" },
          { label: "C", text: "首都圈人口歸零、所有金融企業全數搬遷至高山偏鄉" },
          { label: "D", text: "兩國均缺乏網際網路與現代化鐵路建設" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：日本「東京一極集中」與臺灣「人口產業過度集中北臺／六都」造成嚴重的城鄉空間失衡。",
            "步驟 2：青壯年長期外流導致偏鄉極速老化與機能萎縮，故推動地方創生以均衡國土與吸引青年回流。"
          ],
          conceptBasis: "地方創生是因應首都圈過度極化與偏鄉少子高齡化、人口萎縮的國土均衡戰略。",
          optionAnalysis: {
            A: "正確原因：精準指出首都極化與鄉村高齡萎縮（地方消滅）之雙重危機。",
            B: "錯誤原因：兩國皆面臨全球最低層級的少子化，絕非鄉村人口爆炸。",
            C: "錯誤原因：現實趨勢恰恰相反，人口與總部高度集中於大都會首都圈。",
            D: "錯誤原因：臺日皆具備高度發達的數位與軌道基礎建設。"
          }
        }
      },
      {
        id: "geo-g3-2-u3-x3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "依據我國《原住民族基本法》第 21 條規定，政府或私人於「原住民族土地或部落及其周邊一定範圍內之公有土地」從事土地開發、資源利用、生態保育及學術研究時，應落實哪一項核心程序？",
        options: [
          { label: "A", text: "僅須由外地開發商自行向銀行貸款即可直接動工，無須通知部落" },
          { label: "B", text: "諮商並取得原住民族或部落之同意或參與，並讓原住民族分享相關利益" },
          { label: "C", text: "強制將所有部落族人遷離傳統領域並永久禁止返回" },
          { label: "D", text: "僅能由觀光客網路投票決定是否開發" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：原基法第 21 條體現聯合國《原住民族權利宣言》之「自由、事先與知情同意（FPIC）」原則。",
            "步驟 2：任何涉及原民土地或傳統領域公有地之開發、保育或研究，皆須事前諮商並取得部落會議同意或參與。"
          ],
          conceptBasis: "原基法第 21 條「諮商同意權（FPIC）」是落實原住民族土地正義與空間賦權的法律基石。",
          optionAnalysis: {
            A: "錯誤原因：未經部落諮商同意逕行開發違反原基法規定。",
            B: "正確原因：完整符合原基法第 21 條之諮商同意、參與及利益分享精神。",
            C: "錯誤原因：強制迫遷嚴重侵害原住民族文化與土地人權。",
            D: "錯誤原因：同意權主體為在地原住民族或部落會議，非外地觀光客。"
          }
        }
      },
      {
        id: "geo-g3-2-u3-x4",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科素養",
        questionType: "literacy",
        stem: "聯合國 2030 永續發展目標（SDGs）共有 17 項目標。若某縣市推動「偏鄉社區共享電動巴士＋屋頂型公民綠電合作社」，並將發電盈餘回饋給在地弱勢長者共餐，此計畫最直接呼應下列哪一組 SDGs 目標？",
        options: [
          { label: "A", text: "全面廢除大眾運輸改以私人燃油車代步" },
          { label: "B", text: "SDG 14（保育海洋生態）與單純擴大化石燃料開採" },
          { label: "C", text: "僅追求 GDP 極大化而不顧環境外部成本" },
          { label: "D", text: "SDG 7（可負擔潔淨能源）、SDG 10（減少不平等）與 SDG 11（永續城鄉）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：屋頂公民綠電對應 SDG 7（潔淨能源）；共享電動巴士改善偏鄉交通對應 SDG 11（永續城鄉）。",
            "步驟 2：將綠電盈餘回饋弱勢長者共餐，縮小城鄉與貧富落差，對應 SDG 10（減少不平等）與公正轉型。"
          ],
          conceptBasis: "SDGs 強調環境、社會與經濟目標的跨領域整合協同效益。",
          optionAnalysis: {
            A: "錯誤原因：計畫是推廣共享電動大眾運輸，非鼓勵私人燃油車。",
            B: "錯誤原因：計畫為陸域社區綠電與交通，與海洋保育及化石燃料開採不符。",
            C: "錯誤原因：SDGs 反對犧牲環境與公平的單一 GDP 成長迷思。",
            D: "正確原因：精準對應 SDG 7、10、11 三項核心目標。"
          }
        }
      },
      {
        id: "geo-g3-2-u3-x5",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科判讀",
        questionType: "literacy",
        stem: "跨國速食與連鎖咖啡品牌進入臺灣市場後，不僅維持全球標準化作業流程，同時推出「芋頭派」、「擂茶拿鐵」與結合在地老宅建築的特色門市。這種「全球化企業融入地方文化元素」的現象，最適合用下列哪一地理詞彙詮釋？",
        options: [
          { label: "A", text: "極端反全球化孤立主義" },
          { label: "B", text: "全球在地化（Glocalization）" },
          { label: "C", text: "文化完全同質化（Homogenization）" },
          { label: "D", text: "空間自相關負值分散" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：全球在地化（Global ＋ Local ＝ Glocalization）指全球資本／商品與地方風土文化雙向融合調適。",
            "步驟 2：跨國品牌結合在地食材與歷史空間創造獨特體驗，正是 Glocalization 的經典表現。"
          ],
          conceptBasis: "全球在地化展現全球標準化與地方獨特性的動態結合，而非單純的文化吞噬。",
          optionAnalysis: {
            A: "錯誤原因：跨國品牌深耕在地市場仍屬全球化脈絡，非孤立主義。",
            B: "正確原因：將全球營運模式結合在地風土食材與老宅空間，即為全球在地化。",
            C: "錯誤原因：同質化指世界各地產品與景觀變得完全一模一樣，未融入在地特色。",
            D: "錯誤原因：與空間統計自相關無關。"
          }
        }
      },
      {
        id: "geo-g3-2-u3-x6",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "分科應用",
        questionType: "literacy",
        stem: "當政府規劃在某原鄉山區興建大型地熱發電廠或太陽能案場時，雖符合國家減碳目標，卻引發在地部落擔憂破壞傳統獵場與聖山文化景觀。為同時兼顧能源轉型與原民權益，最理想的治理路徑為何？",
        options: [
          { label: "A", text: "為避免任何溝通成本，全面放棄全臺所有再生能源發展" },
          { label: "B", text: "以國家重大建設為由跳過環評與部落諮商直接強制徵收動工" },
          { label: "C", text: "導入參與式 GIS 共同指認文化敏感避讓區，落實原基法諮商同意，並發展部落入股共享收益模式" },
          { label: "D", text: "僅邀請外地財團開會表決，不讓部落族人進入會場" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：綠能開發若忽略地方與原民土地正義，反而會引發強烈抗爭阻礙轉型，違背「公正轉型」精神。",
            "步驟 2：透過 PPGIS 預先避開文化與生態敏感區，並建立透明諮商與部落共享綠電收益機制，才能達成雙贏。"
          ],
          conceptBasis: "公正轉型 × PPGIS × 利益共享是化解綠能開發與原民傳統領域衝突的永續治理模式。",
          optionAnalysis: {
            A: "錯誤原因：放棄能源轉型將使氣候風險與國際碳關稅衝擊加劇。",
            B: "錯誤原因：強制徵收違反原基法與公正轉型，只會激化社會對立。",
            C: "正確原因：兼顧空間避讓、程序正義（諮商同意）與分配正義（收益共享）。",
            D: "錯誤原因：排除利害關係人參與嚴重違反程序正義。"
          }
        }
      },
      {
        id: "geo-g3-2-u3-x7",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 空間不均",
        questionType: "literacy",
        stem: "[超綱延伸] 比較甲、乙兩國的所得分配統計：甲國吉尼係數 G ＝ 0.28、人均 GDP 45,000 美元；乙國吉尼係數 G ＝ 0.56、人均 GDP 12,000 美元；丙國吉尼係數 G ＝ 0.29、人均 GDP 1,800 美元。根據以上數據，下列推論何者最正確？",
        options: [
          { label: "A", text: "三國的貧富差距皆低於國際警戒線 0.40" },
          { label: "B", text: "因丙國吉尼係數僅 0.29，故丙國國民平均生活富裕程度遠高於乙國" },
          { label: "C", text: "乙國吉尼係數最高，代表乙國勞倫茲曲線最貼近 45° 絕對均等線" },
          { label: "D", text: "甲、丙兩國所得分配相對均等，但甲屬「均富」而丙屬「均貧」；乙國則面臨嚴重貧富懸殊（G ＞ 0.40 警戒線）" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：吉尼係數僅反映「相對分配均等度」：甲（0.28）與丙（0.29）皆小於 0.30 屬分配均等，乙（0.56）遠超 0.40 屬極度不均。",
            "步驟 2：搭配人均 GDP（絕對所得水準），可分辨甲為均富（如北歐模式）、丙為均貧、乙為高不均（如南非或部分拉美國家）。"
          ],
          conceptBasis: "判讀國家發展須同時結合「人均 GDP（絕對水準）」與「吉尼係數（相對分配）」。",
          optionAnalysis: {
            A: "錯誤原因：乙國 G ＝ 0.56 已大幅超過 0.40 警戒線。",
            B: "錯誤原因：丙國人均 GDP 僅 1,800 美元，遠低於乙國的 12,000 美元。",
            C: "錯誤原因：吉尼係數越高，勞倫茲曲線越向右下方凹陷「遠離」對角線。",
            D: "正確原因：準確結合相對分配（Gini）與絕對所得（人均 GDP）進行綜合判讀。"
          }
        }
      },
      {
        id: "geo-g3-2-u3-x8",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 都市正義",
        questionType: "literacy",
        stem: "[超綱延伸] 近年歐美與東亞大都市在推動老舊工業區轉型為大型親水公園與綠廊（如紐約高架公園 High Line）後，周邊房價急遽飆漲並將低收入戶擠出社區，學者稱此現象為「綠色仕紳化（Green Gentrification）」。都市規劃者應如何緩解此一負面效應？",
        options: [
          { label: "A", text: "採取「適度綠化（Just Green Enough）」策略，同步於周邊興建只租不售的社會住宅與實施租金保障，避免資本過度炒作" },
          { label: "B", text: "從此禁止所有低收入社區興建任何公園綠地以防房價上漲" },
          { label: "C", text: "將所有公園改建為高價私人豪宅社區專屬庭園" },
          { label: "D", text: "取消所有大眾運輸站點讓街區徹底荒廢" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：綠色仕紳化顯示即便是出於環保美意的公園綠化，若缺乏居住正義配套，仍可能成為推升房租迫遷基層居民的推手。",
            "步驟 2：學者提出「適度綠化（Just Green Enough）」搭配社會住宅、社區土地信託（CLT）與租金保護，讓原住民戶也能安心享有綠色公共空間。"
          ],
          conceptBasis: "綠色仕紳化揭示環境改善須與居住正義（社會住宅、租金管制）同步規劃。",
          optionAnalysis: {
            A: "正確原因：在改善環境品質同時以社會住宅與租金保障留住原居民，兼顧生態與社會正義。",
            B: "錯誤原因：剝奪弱勢社區享有公園綠地的權利反造成環境不正義。",
            C: "錯誤原因：私有化公園會加劇空間排斥與仕紳化。",
            D: "錯誤原因：讓街區荒廢無助於提升居民福祉。"
          }
        }
      }
    ]
  };

  var generators = [
    // ===== g3-1-u1 (Ch1: DTM & Terrain) =====
    {
      templateId: "geo-g3-1-u1-gen1",
      unitId: "g3-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "DTM 網格兩點高程差與百分比坡度計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var cellSizes = [5, 10, 20, 25, 40];
        var cellsArr = [4, 5, 8, 10, 6];
        var slopes = [15, 20, 25, 30, 35, 40, 45, 50];
        var cell = cellSizes[(v + s) % cellSizes.length];
        var nCells = cellsArr[(v * 2 + s) % cellsArr.length];
        var dist = cell * nCells;
        var slopePct = slopes[(v * 3 + s) % slopes.length];
        var dh = (dist * slopePct) / 100;
        var hA = 120 + ((v * 35 + s * 15) % 280);
        var hB = hA + dh;

        var d1 = Math.max(5, Math.round(slopePct / 2));
        if (d1 === slopePct) d1 = slopePct + 10;
        var d2 = slopePct + 15;
        if (d2 === d1 || d2 === slopePct) d2 = slopePct + 20;
        var d3 = Math.round(slopePct * 2);
        if (d3 === d2 || d3 === d1 || d3 === slopePct) d3 = Math.round(slopePct * 3);

        return assembleQuestion({
          templateId: "geo-g3-1-u1-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 0,
          stem:
            "某空間解析度為 " + cell + " 公尺的網格 DEM 剖面上，甲點高程為 " + fmt(hA, 1) +
            " 公尺，與甲點相距 " + nCells + " 個像元（水平距離 " + dist + " 公尺）的乙點高程為 " +
            fmt(hB, 1) + " 公尺。請問甲、乙兩點間的平均百分比坡度為何？",
          correct: {
            text: fmt(slopePct, 1) + "%",
            reason: "Δh ＝ " + fmt(hB, 1) + " − " + fmt(hA, 1) + " ＝ " + fmt(dh, 1) + " m，坡度 ＝ (" + fmt(dh, 1) + " ÷ " + dist + ") × 100% ＝ " + fmt(slopePct, 1) + "%。"
          },
          distractors: [
            { text: fmt(d1, 1) + "%", reason: "誤將水平距離放大兩倍計算，導致坡度減半。" },
            { text: fmt(d2, 1) + "%", reason: "高程差加減或百分比換算錯誤。" },
            { text: fmt(d3, 1) + "%", reason: "誤將水平距離除以 2 計算，使坡度被高估為兩倍。" }
          ],
          steps: [
            "步驟 1：計算兩點垂直高程差 Δh ＝ " + fmt(hB, 1) + " − " + fmt(hA, 1) + " ＝ " + fmt(dh, 1) + " 公尺。",
            "步驟 2：水平距離 Δd ＝ " + nCells + " × " + cell + " ＝ " + dist + " 公尺。",
            "步驟 3：百分比坡度 ＝ (Δh ÷ Δd) × 100% ＝ (" + fmt(dh, 1) + " ÷ " + dist + ") × 100% ＝ " + fmt(slopePct, 1) + "%。"
          ],
          conceptBasis: "百分比坡度 ＝ (垂直高程差 Δh ÷ 水平距離 Δd) × 100%。"
        });
      }
    },
    {
      templateId: "geo-g3-1-u1-gen2",
      unitId: "g3-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "視域分析中點視線高度與地形遮蔽判別",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var zA = 200 + ((v * 40 + s * 20) % 300);
        var zB = zA + 100 + ((v * 20) % 160);
        var zLine = (zA + zB) / 2;
        var isBlocked = (v + s) % 2 === 0;
        var diff = 15 + ((v * 7 + s * 5) % 35);
        var zM = isBlocked ? zLine + diff : zLine - diff;

        var correctText = isBlocked
          ? "無法通視（視線中點高度 " + fmt(zLine, 0) + " m ＜ 山脊高程 " + fmt(zM, 0) + " m）"
          : "可以通視（視線中點高度 " + fmt(zLine, 0) + " m ＞ 山脊高程 " + fmt(zM, 0) + " m）";
        var wrong1Text = isBlocked
          ? "可以通視（視線中點高度 " + fmt(zLine, 0) + " m ＞ 山脊高程 " + fmt(zM, 0) + " m）"
          : "無法通視（視線中點高度 " + fmt(zLine, 0) + " m ＜ 山脊高程 " + fmt(zM, 0) + " m）";
        var wrong2Text = isBlocked
          ? "可以通視（因目標點 B 高程 " + fmt(zB, 0) + " m 高於山脊 " + fmt(zM, 0) + " m）"
          : "無法通視（因山脊高程 " + fmt(zM, 0) + " m 高於觀察點 A 的 " + fmt(zA, 0) + " m）";
        var wrong3Text =
          "視線中點高度為 " + fmt(zLine + 25, 0) + " m，與山脊高程無關";

        return assembleQuestion({
          templateId: "geo-g3-1-u1-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 1,
          stem:
            "利用 DEM 進行視域（Viewshed）分析：觀察點 A 高程 " + zA + " m，目標點 B 高程 " + zB +
            " m，兩點水平相距 1,000 m。兩點連線正中點 M（距 A 500 m）處有一山脊高程為 " + zM +
            " m（忽略地球曲率與人高）。請問 A、B 兩點通視情形為何？",
          correct: {
            text: correctText,
            reason: "連線中點視線高度為 (" + zA + " ＋ " + zB + ") ÷ 2 ＝ " + fmt(zLine, 0) + " m，與山脊 " + zM + " m 比較即得正確通視結論。"
          },
          distractors: [
            { text: wrong1Text, reason: "大小比較方向判斷相反，混淆可見與遮蔽條件。" },
            { text: wrong2Text, reason: "通視與否取決於中間地形是否高於「連線內插視線高度」，而非單純比較端點高度。" },
            { text: wrong3Text, reason: "中點視線高度計算錯誤，且視域判別必須比較視線與實際地形高程。" }
          ],
          steps: [
            "步驟 1：計算視線 AB 在正中點 M 處的內插高度 Z_視線 ＝ (" + zA + " ＋ " + zB + ") ÷ 2 ＝ " + fmt(zLine, 0) + " m。",
            "步驟 2：比較實際山脊高程 Z_M ＝ " + zM + " m 與 Z_視線 ＝ " + fmt(zLine, 0) + " m。",
            "步驟 3：因 " + (isBlocked ? zM + " m ＞ " + fmt(zLine, 0) + " m，視線遭阻擋，無法通視。" : zM + " m ＜ " + fmt(zLine, 0) + " m，視線未受阻擋，可以通視。")
          ],
          conceptBasis: "視域分析中，若中間地形高程大於視線內插高度則產生盲區；小於則可通視。"
        });
      }
    },
    {
      templateId: "geo-g3-1-u1-gen3",
      unitId: "g3-1-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 3×3 DEM 有限差分雙軸梯度坡度合成",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        // Exact Pythagorean triples (sx, sy, total) in percent
        var triples = [
          [15, 20, 25],
          [30, 40, 50],
          [10, 24, 26],
          [16, 30, 34],
          [24, 32, 40],
          [20, 48, 52],
          [18, 24, 30],
          [12, 16, 20]
        ];
        var t = triples[(v + s) % triples.length];
        var cell = (v % 2 === 0) ? 10 : 20;
        var span = 2 * cell;
        var dzX = (t[0] * span) / 100;
        var dzY = (t[1] * span) / 100;
        var base = 200 + ((v * 25 + s * 10) % 200);
        var zW = base;
        var zE = base + dzX;
        var zS = base + 2;
        var zN = zS + dzY;

        var sumWrong = t[0] + t[1];

        return assembleQuestion({
          templateId: "geo-g3-1-u1-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 2,
          stem:
            "[超綱延伸] 某空間解析度為 " + cell + " 公尺的 DEM 在 3×3 移動視窗中，中心像元正西側高程 " +
            fmt(zW, 1) + " m、正東側 " + fmt(zE, 1) + " m；正南側高程 " + fmt(zS, 1) + " m、正北側 " +
            fmt(zN, 1) + " m。依有限差分雙軸梯度法 tan θ ＝ √(Sx² ＋ Sy²)，中心像元的百分比坡度為何？",
          correct: {
            text: t[2] + "%",
            reason: "Sx ＝ " + t[0] + "%、Sy ＝ " + t[1] + "%，合成坡度 ＝ √(" + t[0] + "² ＋ " + t[1] + "²) ＝ " + t[2] + "%。"
          },
          distractors: [
            { text: t[0] + "%", reason: "僅計算東西向單軸坡率 Sx，未合成南北向分量。" },
            { text: t[1] + "%", reason: "僅計算南北向單軸坡率 Sy，未合成東西向分量。" },
            { text: sumWrong + "%", reason: "誤將 Sx 與 Sy 直接相加（" + t[0] + "% ＋ " + t[1] + "%），而非取平方和開根號。" }
          ],
          steps: [
            "步驟 1：兩側像元跨距為 2Δx ＝ 2Δy ＝ " + span + " m。",
            "步驟 2：東西向坡率 Sx ＝ (" + fmt(zE, 1) + " − " + fmt(zW, 1) + ") ÷ " + span + " ＝ " + fmt(t[0] / 100, 2) + "（" + t[0] + "%）；南北向坡率 Sy ＝ (" + fmt(zN, 1) + " − " + fmt(zS, 1) + ") ÷ " + span + " ＝ " + fmt(t[1] / 100, 2) + "（" + t[1] + "%）。",
            "步驟 3：雙軸合成坡度 ＝ √(" + t[0] + "%² ＋ " + t[1] + "%²) ＝ " + t[2] + "%。"
          ],
          conceptBasis: "3×3 有限差分法以 2Δx 為分母分別求 Sx 與 Sy，再以向量合成總坡度 √(Sx²＋Sy²)。"
        });
      }
    },

    // ===== g3-1-u2 (Ch2: Spatial Analysis & Interpolation) =====
    {
      templateId: "geo-g3-1-u2-gen1",
      unitId: "g3-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "多準則加權疊圖（MCDA）選址綜合評分計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var weightSets = [
          [0.5, 0.3, 0.2],
          [0.4, 0.4, 0.2],
          [0.5, 0.2, 0.3],
          [0.6, 0.2, 0.2],
          [0.3, 0.5, 0.2]
        ];
        var scoreSets = [
          [5, 3, 2],
          [4, 5, 2],
          [5, 2, 4],
          [3, 5, 4],
          [5, 4, 1],
          [2, 5, 4]
        ];
        var w = weightSets[(v + s) % weightSets.length];
        var sc = scoreSets[(v * 2 + s) % scoreSets.length];
        var ans = w[0] * sc[0] + w[1] * sc[1] + w[2] * sc[2];
        var avg = (sc[0] + sc[1] + sc[2]) / 3;
        var d1 = Math.abs(avg - ans) > 0.08 ? avg : ans - 0.5;
        var d2 = ans + 0.4;
        var d3 = Math.max(1.0, ans - 0.3);
        if (Math.abs(d3 - d1) < 0.08) d3 = ans + 0.7;

        return assembleQuestion({
          templateId: "geo-g3-1-u2-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 3,
          stem:
            "某縣市進行再生能源儲能場 MCDA 選址，三項標準化評分因子權重依序為：電網距離（" +
            fmt(w[0], 1) + "）、地價成本（" + fmt(w[1], 1) + "）、地形坡度（" + fmt(w[2], 1) +
            "）。若候選基地三項得分依序為 " + sc[0] + " 分、" + sc[1] + " 分、" + sc[2] +
            " 分，其 MCDA 加權綜合評分為多少？",
          correct: {
            text: fmt(ans, 2) + " 分",
            reason: sc[0] + "×" + fmt(w[0], 1) + " ＋ " + sc[1] + "×" + fmt(w[1], 1) + " ＋ " + sc[2] + "×" + fmt(w[2], 1) + " ＝ " + fmt(ans, 2) + " 分。"
          },
          distractors: [
            { text: fmt(d1, 2) + " 分", reason: "未正確套用各項權重（或誤以簡單算術平均計算）。" },
            { text: fmt(d2, 2) + " 分", reason: "加權乘積或加總運算偏差，高估綜合適宜度。" },
            { text: fmt(d3, 2) + " 分", reason: "權重與因子得分對應錯置，低估綜合適宜度。" }
          ],
          steps: [
            "步驟 1：計算各因子加權分：" + sc[0] + "×" + fmt(w[0], 1) + " ＝ " + fmt(sc[0] * w[0], 2) + "，" + sc[1] + "×" + fmt(w[1], 1) + " ＝ " + fmt(sc[1] * w[1], 2) + "，" + sc[2] + "×" + fmt(w[2], 1) + " ＝ " + fmt(sc[2] * w[2], 2) + "。",
            "步驟 2：加總得 MCDA 綜合評分 S ＝ " + fmt(ans, 2) + " 分。"
          ],
          conceptBasis: "多準則決策分析（MCDA）公式 S ＝ Σ(wi · xi)，且權重總和 Σwi ＝ 1。"
        });
      }
    },
    {
      templateId: "geo-g3-1-u2-gen2",
      unitId: "g3-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "反距離權重法（IDW, p=2）雙測站數值內插計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        // Distance ratio 1:2 => weights 4:1 => divisor 5, guarantees exact integer/decimal!
        var dA = 1 + ((v + s) % 3);
        var dB = dA * 2;
        var base = 20 + ((v * 10 + s * 5) % 60);
        var step = 5 * (2 + ((v * 2 + s) % 5)); // multiple of 5 so (4*zA + zB)/5 is exact integer
        var zA = base + step;
        var zB = base;
        var ans = (4 * zA + 1 * zB) / 5;
        var simpleAvg = (zA + zB) / 2;
        var p1Ans = (2 * zA + zB) / 3;
        var swapped = (1 * zA + 4 * zB) / 5;

        return assembleQuestion({
          templateId: "geo-g3-1-u2-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 4,
          stem:
            "某次降雨事件中，未知地點 P 周圍有甲、乙兩雨量站：甲站距 P 點 " + dA + " 公里、觀測雨量 " +
            zA + " mm；乙站距 P 點 " + dB + " 公里、觀測雨量 " + zB +
            " mm。若以反距離權重法（IDW，距離次方 p ＝ 2）推估 P 點雨量，結果為何？",
          correct: {
            text: fmt(ans, 1) + " mm",
            reason: "距離比 1：2，平方反比權重比為 4：1，加權平均 ＝ (" + zA + "×4 ＋ " + zB + "×1) ÷ 5 ＝ " + fmt(ans, 1) + " mm。"
          },
          distractors: [
            { text: fmt(simpleAvg, 1) + " mm", reason: "誤採兩測站簡單算術平均，忽略距離反比權重。" },
            { text: fmt(p1Ans, 1) + " mm", reason: "誤以距離一次反比（p ＝ 1，權重 2：1）計算，而非平方反比（p ＝ 2）。" },
            { text: fmt(swapped, 1) + " mm", reason: "將距離與權重設為正比而非反比，導致較遠的乙站權重反而較大。" }
          ],
          steps: [
            "步驟 1：計算各站權重 w ＝ 1/d²：w甲 ＝ 1/" + dA + "²，w乙 ＝ 1/" + dB + "²，因距離比為 1：2，故權重比 w甲：w乙 ＝ 4：1。",
            "步驟 2：代入 IDW 公式 Ẑ ＝ (" + zA + "×4 ＋ " + zB + "×1) ÷ (4 ＋ 1) ＝ " + fmt(ans, 1) + " mm。"
          ],
          conceptBasis: "IDW（p=2）權重與距離平方成反比，距離近一倍則權重為四倍。"
        });
      }
    },
    {
      templateId: "geo-g3-1-u2-gen3",
      unitId: "g3-1-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 全域 Moran's I 與 Z-score 空間型態判讀",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var cases = [
          {
            topic: "都會區高房價路段",
            iVal: "+0.68",
            zVal: "+8.4",
            pVal: "p ＜ 0.001",
            ans: "顯著正向空間自相關（高值與高值相鄰，呈空間群聚）",
            w1: "顯著負向空間自相關（高低值如棋盤交錯，呈均勻分散）",
            w2: "未達統計顯著，呈現空間隨機分布",
            w3: "屬於局部 LISA 異常值，與全域分布無關"
          },
          {
            topic: "某地區隨機抽樣之噪音微感測器誤差",
            iVal: "+0.03",
            zVal: "+0.45",
            pVal: "p ＝ 0.65",
            ans: "未達統計顯著（|Z| ＜ 1.96），呈現空間隨機分布",
            w1: "顯著正向空間自相關（因 I ＞ 0 即代表高度群聚）",
            w2: "顯著負向空間自相關（呈規則棋盤分散）",
            w3: "證明樣本完全符合克利金半變異元模型"
          },
          {
            topic: "高度競爭互斥型大型量販店布局",
            iVal: "-0.52",
            zVal: "-4.6",
            pVal: "p ＜ 0.001",
            ans: "顯著負向空間自相關（高低值相間，呈均勻分散）",
            w1: "顯著正向空間自相關（呈高度空間群聚）",
            w2: "未達統計顯著，屬於完全隨機分布",
            w3: "因 Moran's I 為負值代表資料有負數錯誤"
          }
        ];
        var c = cases[(v + s) % cases.length];

        return assembleQuestion({
          templateId: "geo-g3-1-u2-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 5,
          stem:
            "[超綱延伸] 某空間統計研究分析「" + c.topic + "」，測得全域 Moran's I ＝ " + c.iVal +
            "，檢定統計量 Z-score ＝ " + c.zVal + "（" + c.pVal + "）。依 95% 信賴水準（|Z| ＞ 1.96），下列空間型態判讀何者正確？",
          correct: {
            text: c.ans,
            reason: "同時檢視 Moran's I 正負號與 Z-score 顯著性（" + c.zVal + "，" + c.pVal + "），符合該空間型態定義。"
          },
          distractors: [
            { text: c.w1, reason: "誤判 Moran's I 符號方向或忽略 Z-score 顯著性門檻。" },
            { text: c.w2, reason: "未能正確比對 |Z| 與臨界值 1.96 的顯著性條件。" },
            { text: c.w3, reason: "混淆全域空間自相關指數的統計定義與意義。" }
          ],
          steps: [
            "步驟 1：先檢定統計顯著性：|Z| ＞ 1.96（p ＜ 0.05）方達顯著，否則判為隨機分布。",
            "步驟 2：若達顯著，再看 Moran's I 符號：I ＞ 0 為正向自相關（空間群聚），I ＜ 0 為負向自相關（均勻分散）。",
            "步驟 3：本題 I ＝ " + c.iVal + "、Z ＝ " + c.zVal + "，故結論為「" + c.ans + "」。"
          ],
          conceptBasis: "全域 Moran's I 須結合 Z-score（|Z|＞1.96）判讀：正顯著＝群聚、負顯著＝分散、不顯著＝隨機。"
        });
      }
    },

    // ===== g3-1-u3 (Ch3: Fieldwork, GNSS & Open Data) =====
    {
      templateId: "geo-g3-1-u3-gen1",
      unitId: "g3-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "分層比例抽樣（Stratified Sampling）各分區樣本數分配",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var totals = [40, 50, 60, 80, 100, 120];
        var pcts = [
          [50, 30, 20],
          [60, 25, 15],
          [45, 35, 20],
          [55, 30, 15],
          [40, 35, 25]
        ];
        var N = totals[(v + s) % totals.length];
        var p = pcts[(v * 2 + s) % pcts.length];
        var targetIdx = (v + s) % 3;
        var zoneNames = ["林地", "農地", "建地"];
        var ans = Math.round((N * p[targetIdx]) / 100);
        // Ensure exact integer
        if ((N * p[targetIdx]) % 100 !== 0) {
          N = 100;
          ans = p[targetIdx];
        }
        var d1 = Math.round((N * p[(targetIdx + 1) % 3]) / 100);
        var d2 = Math.round((N * p[(targetIdx + 2) % 3]) / 100);
        var d3 = Math.round(N / 3);
        if (d3 === ans || d3 === d1 || d3 === d2) d3 = ans + 5;
        if (d1 === ans) d1 = ans + 8;
        if (d2 === ans || d2 === d1) d2 = Math.max(2, ans - 5);
        if (d2 === d1 || d2 === d3 || d2 === ans) d2 = ans + 12;

        return assembleQuestion({
          templateId: "geo-g3-1-u3-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 6,
          stem:
            "某地理實察團隊針對集水區進行土壤採樣，已知區內林地佔 " + p[0] + "%、農地佔 " + p[1] +
            "%、建地佔 " + p[2] + "%。若全區採「分層比例抽樣」共規劃抽取 " + N +
            " 個樣點，則「" + zoneNames[targetIdx] + "」應配置幾個樣點？",
          correct: {
            text: ans + " 個",
            reason: N + " × " + p[targetIdx] + "% ＝ " + ans + " 個樣點。"
          },
          distractors: [
            { text: d1 + " 個", reason: "誤將「" + zoneNames[(targetIdx + 1) % 3] + "」的面積比例代入計算。" },
            { text: d2 + " 個", reason: "誤套用其他分區比例或乘除計算錯誤。" },
            { text: d3 + " 個", reason: "誤將總樣本數平均分配給三區（未依面積比例分層）。" }
          ],
          steps: [
            "步驟 1：分層比例抽樣依各分層面積佔比配置樣本：n_i ＝ N × (A_i / A_總)。",
            "步驟 2：「" + zoneNames[targetIdx] + "」佔 " + p[targetIdx] + "%，故應抽樣點數 ＝ " + N + " × " + fmt(p[targetIdx] / 100, 2) + " ＝ " + ans + " 個。"
          ],
          conceptBasis: "分層比例抽樣確保各異質分區均依其空間比例獲得具代表性的樣本數。"
        });
      }
    },
    {
      templateId: "geo-g3-1-u3-gen2",
      unitId: "g3-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "GNSS 定位誤差與地圖最大合理成圖比例尺換算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var errors = [0.25, 0.5, 1, 2, 2.5, 4, 5, 10];
        var err = errors[(v + s) % errors.length];
        var M = Math.round(err * 2000);
        var d1 = Math.round(err * 1000);
        var d2 = Math.round(err * 500);
        var d3 = Math.round(err * 4000);

        return assembleQuestion({
          templateId: "geo-g3-1-u3-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 7,
          stem:
            "依製圖學人眼最小可辨識圖上位置誤差 0.5 mm（0.0005 m）準則，若某次地理實察所使用 GNSS 定位設備的實地平均誤差為 " +
            fmt(err, 2) + " 公尺，此批定位點位所能支撐的「最大合理成圖比例尺」為下列何者？",
          correct: {
            text: "1：" + fmtComma(M, 0),
            reason: "比例尺分母 M ＝ " + fmt(err, 2) + " ÷ 0.0005 ＝ " + fmtComma(M, 0) + "，對應 1：" + fmtComma(M, 0) + "。"
          },
          distractors: [
            { text: "1：" + fmtComma(d1, 0), reason: "誤將圖上容許誤差當作 1 mm（0.001 m）計算，所得比例尺過大超載精度。" },
            { text: "1：" + fmtComma(d2, 0), reason: "誤以 2 mm 換算分母，圖面誤差將達人眼極限的 4 倍。" },
            { text: "1：" + fmtComma(d3, 0), reason: "誤將圖上誤差當作 0.25 mm，過度保守縮小比例尺。" }
          ],
          steps: [
            "步驟 1：將圖上 0.5 mm 換算為公尺：0.5 mm ＝ 0.0005 m。",
            "步驟 2：計算最小允許比例尺分母 M ＝ 實地誤差 ÷ 0.0005 ＝ " + fmt(err, 2) + " × 2,000 ＝ " + fmtComma(M, 0) + "。",
            "步驟 3：故最大合理成圖比例尺為 1：" + fmtComma(M, 0) + "。"
          ],
          conceptBasis: "成圖精度準則：最小合理比例尺分母 M ＝ 實地誤差（m）÷ 0.0005 m ＝ 2000 × E。"
        });
      }
    },
    {
      templateId: "geo-g3-1-u3-gen3",
      unitId: "g3-1-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 樣方分析變異數均值比（VMR）與空間型態判別",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var presets = [
          { mean: 4, varVal: 16, vmr: 4.0, label: "群聚分布", wLabel: "均勻分布" },
          { mean: 5, varVal: 20, vmr: 4.0, label: "群聚分布", wLabel: "均勻分布" },
          { mean: 4, varVal: 1, vmr: 0.25, label: "均勻分布", wLabel: "群聚分布" },
          { mean: 5, varVal: 1, vmr: 0.2, label: "均勻分布", wLabel: "群聚分布" },
          { mean: 6, varVal: 18, vmr: 3.0, label: "群聚分布", wLabel: "隨機分布" },
          { mean: 8, varVal: 2, vmr: 0.25, label: "均勻分布", wLabel: "隨機分布" },
          { mean: 5, varVal: 5, vmr: 1.0, label: "隨機分布", wLabel: "群聚分布" },
          { mean: 4, varVal: 12, vmr: 3.0, label: "群聚分布", wLabel: "均勻分布" }
        ];
        var pr = presets[(v + s) % presets.length];
        var invVmr = pr.mean / pr.varVal;
        if (Math.abs(invVmr - pr.vmr) < 0.05) invVmr = pr.vmr + 1.5;
        var sumVal = pr.varVal + pr.mean;
        if (Math.abs(sumVal - invVmr) < 0.05 || Math.abs(sumVal - pr.vmr) < 0.05) sumVal = sumVal + 3;

        return assembleQuestion({
          templateId: "geo-g3-1-u3-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 8,
          stem:
            "[超綱延伸] 某生態田野實察以樣方分析法統計外來種植物分布，計算得各樣方株數之平均值 x̄ ＝ " +
            pr.mean + "、樣本變異數 s² ＝ " + pr.varVal + "。請問變異數均值比（VMR）與其對應的空間分布型態分別為何？",
          correct: {
            text: "VMR ＝ " + fmt(pr.vmr, 2) + "，" + pr.label,
            reason: "VMR ＝ s² ÷ x̄ ＝ " + pr.varVal + " ÷ " + pr.mean + " ＝ " + fmt(pr.vmr, 2) + "，對應" + pr.label + "。"
          },
          distractors: [
            { text: "VMR ＝ " + fmt(pr.vmr, 2) + "，" + pr.wLabel, reason: "VMR 數值正確，但空間型態對照（＞1 群聚、≈1 隨機、＜1 均勻）判讀錯誤。" },
            { text: "VMR ＝ " + fmt(invVmr, 2) + "，" + pr.wLabel, reason: "誤將公式分子分母顛倒（計算成 x̄ ÷ s²）。" },
            { text: "VMR ＝ " + fmt(sumVal, 1) + "，群聚分布", reason: "誤將變異數與平均值相加而非相除。" }
          ],
          steps: [
            "步驟 1：代入樣方分析公式 VMR ＝ s² ÷ x̄ ＝ " + pr.varVal + " ÷ " + pr.mean + " ＝ " + fmt(pr.vmr, 2) + "。",
            "步驟 2：判別準則：VMR ＞ 1 群聚、VMR ≈ 1 隨機、VMR ＜ 1 均勻，故為「" + pr.label + "」。"
          ],
          conceptBasis: "樣方分析變異數均值比 VMR ＝ s² / x̄，用以量化檢定空間點分布型態。"
        });
      }
    },

    // ===== g3-2-u1 (Ch4: Climate Change, Disasters & Risk) =====
    {
      templateId: "geo-g3-2-u1-gen1",
      unitId: "g3-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "企業外購電力（Scope 2）年碳排放量估算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var mwhArr = [200, 300, 400, 500, 600, 800, 1000, 1200]; // 萬度? let's use 萬度 (10,000 kWh)
        var wanKwh = mwhArr[(v + s) % mwhArr.length]; // 萬度
        var efArr = [0.45, 0.50, 0.48, 0.52]; // kg CO2e / kWh
        var ef = efArr[(v * 2 + s) % efArr.length];
        // total kWh = wanKwh * 10,000; kg = wanKwh * 10,000 * ef; tonnes = wanKwh * 10 * ef
        var tonnes = Math.round(wanKwh * 10 * ef);
        var d1 = Math.round(tonnes / 10);
        var d2 = Math.round(tonnes * 10);
        var d3 = Math.round(wanKwh * 10 * (ef + 0.1));

        return assembleQuestion({
          templateId: "geo-g3-2-u1-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 9,
          stem:
            "某科技工廠全年向電網外購電力共 " + fmtComma(wanKwh, 0) + " 萬度（1 萬度 ＝ 10,000 kWh），若當年公告電力排碳係數為每度 " +
            fmt(ef, 2) + " 公斤 CO₂e，請問該廠當年度範疇二（Scope 2）外購電力碳排放量為多少公噸 CO₂e？",
          correct: {
            text: fmtComma(tonnes, 0) + " 公噸 CO₂e",
            reason: fmtComma(wanKwh, 0) + " × 10,000 × " + fmt(ef, 2) + " ÷ 1,000 ＝ " + fmtComma(tonnes, 0) + " 公噸 CO₂e。"
          },
          distractors: [
            { text: fmtComma(d1, 0) + " 公噸 CO₂e", reason: "單位換算小數點錯位（少乘 10 倍）。" },
            { text: fmtComma(d2, 0) + " 公噸 CO₂e", reason: "公斤換算公噸時少除以 10 倍，高估碳排量。" },
            { text: fmtComma(d3, 0) + " 公噸 CO₂e", reason: "排碳係數代入計算錯誤。" }
          ],
          steps: [
            "步驟 1：計算全年總用電度數 ＝ " + fmtComma(wanKwh, 0) + " × 10,000 ＝ " + fmtComma(wanKwh * 10000, 0) + " 度。",
            "步驟 2：乘以排碳係數得公斤數 ＝ " + fmtComma(wanKwh * 10000 * ef, 0) + " 公斤 CO₂e。",
            "步驟 3：除以 1,000 換算為公噸 ＝ " + fmtComma(tonnes, 0) + " 公噸 CO₂e。"
          ],
          conceptBasis: "範疇二碳排放量（公噸 CO₂e）＝ 總用電度數（kWh）× 電力排碳係數（kg/kWh）÷ 1,000。"
        });
      }
    },
    {
      templateId: "geo-g3-2-u1-gen2",
      unitId: "g3-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "歐盟 CBAM 碳邊境調整機制憑證費用估算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var exportTonnes = [500, 800, 1000, 1500, 2000, 2500][(v + s) % 6];
        var intensity = [1.5, 2.0, 2.5, 3.0][(v * 2 + s) % 4];
        var euPrice = [75, 80, 85, 90, 95][(v * 3 + s) % 5];
        var localPrice = [10, 15, 20][(v + s * 2) % 3];
        var totalCO2 = exportTonnes * intensity;
        var diffPrice = euPrice - localPrice;
        var fee = Math.round(totalCO2 * diffPrice);
        var noDeduct = Math.round(totalCO2 * euPrice);
        var noIntensity = Math.round(exportTonnes * diffPrice);
        var addPrice = Math.round(totalCO2 * (euPrice + localPrice));

        return assembleQuestion({
          templateId: "geo-g3-2-u1-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 10,
          stem:
            "某鋼鐵廠出口 " + fmtComma(exportTonnes, 0) + " 公噸鋼材至歐盟，每公噸鋼材碳含量為 " +
            fmt(intensity, 1) + " 公噸 CO₂e。若歐盟 EU ETS 碳價為每公噸 " + euPrice +
            " 歐元，該廠在出口國已繳納相當於每公噸 " + localPrice +
            " 歐元的有效碳費（可折抵），則這批鋼材須補繳多少歐元的 CBAM 憑證費用？",
          correct: {
            text: fmtComma(fee, 0) + " 歐元",
            reason: "總碳含量 " + fmtComma(totalCO2, 0) + " tCO₂e × 碳價差額 (" + euPrice + " − " + localPrice + ") ＝ " + fmtComma(fee, 0) + " 歐元。"
          },
          distractors: [
            { text: fmtComma(noDeduct, 0) + " 歐元", reason: "忘記扣除出口國已繳納的有效碳費 " + localPrice + " 歐元。" },
            { text: fmtComma(noIntensity, 0) + " 歐元", reason: "忘記將出口鋼材公噸數乘以每公噸碳含量 " + fmt(intensity, 1) + "。" },
            { text: fmtComma(addPrice, 0) + " 歐元", reason: "誤將歐盟碳價與本國已繳碳費相加而非相減。" }
          ],
          steps: [
            "步驟 1：計算該批產品總碳含量 ＝ " + fmtComma(exportTonnes, 0) + " × " + fmt(intensity, 1) + " ＝ " + fmtComma(totalCO2, 0) + " 公噸 CO₂e。",
            "步驟 2：計算每公噸碳價差額 ＝ " + euPrice + " − " + localPrice + " ＝ " + diffPrice + " 歐元。",
            "步驟 3：應補繳 CBAM 費用 ＝ " + fmtComma(totalCO2, 0) + " × " + diffPrice + " ＝ " + fmtComma(fee, 0) + " 歐元。"
          ],
          conceptBasis: "CBAM 應補繳費用 ＝ 出口總量 × 單位碳含量 × (歐盟碳價 − 本國已繳有效碳價)。"
        });
      }
    },
    {
      templateId: "geo-g3-2-u1-gen3",
      unitId: "g3-2-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 災害風險方程式（R=H×E×V）減災效益評估",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var cutE = [10, 20, 30, 40, 50][(v + s) % 5]; // % reduction in E
        var cutV = [20, 30, 40, 50][(v * 2 + s) % 4]; // % reduction in V
        if (cutE === 50 && cutV === 50) cutV = 40;
        var remainPctExact = ((100 - cutE) * (100 - cutV)) / 100;
        var remainRatio = remainPctExact / 100;
        var totalCut = 100 - remainPctExact;
        var linearAdd = Math.min(95, cutE + cutV);
        if (linearAdd === totalCut) linearAdd = totalCut + 10;
        var remainPct = remainPctExact;
        if (remainPct === totalCut || remainPct === linearAdd) remainPct = Math.max(5, totalCut - 15);
        var avgCut = Math.round((cutE + cutV) / 2);
        if (avgCut === totalCut || avgCut === remainPct || avgCut === linearAdd) avgCut = Math.max(10, totalCut - 10);

        return assembleQuestion({
          templateId: "geo-g3-2-u1-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 11,
          stem:
            "[超綱延伸] 依災害風險方程式 R ＝ H × E × V，假設某流域在未來極端降雨危害度（H）維持不變下，政府同時透過國土禁建遷村將「暴露度（E）」降低 " +
            cutE + "%，並透過建物防水補強將「脆弱度（V）」降低 " + cutV +
            "%。請問這兩項綜合治理措施可使該區總災害風險（R）下降百分之多少？",
          correct: {
            text: "下降 " + totalCut + "%",
            reason: "殘餘風險比例 ＝ (1 − " + cutE + "%) × (1 − " + cutV + "%) ＝ " + fmt(remainRatio * 100, 0) + "%，故風險下降 100% − " + fmt(remainRatio * 100, 0) + "% ＝ " + totalCut + "%。"
          },
          distractors: [
            { text: "下降 " + linearAdd + "%", reason: "誤將兩個降幅直接相加（" + cutE + "% ＋ " + cutV + "%），忽略乘法交乘效應。" },
            { text: "下降 " + remainPct + "%", reason: "誤將「殘餘風險比例」直接當作「風險下降幅度」。" },
            { text: "下降 " + avgCut + "%", reason: "誤取兩項降幅的算術平均值，不符 R ＝ H × E × V 乘積結構。" }
          ],
          steps: [
            "步驟 1：暴露度變為原本的 (1 − " + fmt(cutE / 100, 2) + ") ＝ " + fmt(1 - cutE / 100, 2) + " 倍；脆弱度變為原本的 " + fmt(1 - cutV / 100, 2) + " 倍。",
            "步驟 2：新總風險 R' ＝ H × (" + fmt(1 - cutE / 100, 2) + "E) × (" + fmt(1 - cutV / 100, 2) + "V) ＝ " + fmt(remainRatio, 2) + " R（殘餘 " + Math.round(remainRatio * 100) + "%）。",
            "步驟 3：總災害風險下降幅度 ＝ 100% − " + Math.round(remainRatio * 100) + "% ＝ " + totalCut + "%。"
          ],
          conceptBasis: "災害風險為三要素乘積 R ＝ H × E × V，同時降低 E 與 V 須以連乘計算殘餘風險。"
        });
      }
    },

    // ===== g3-2-u2 (Ch5: Energy, Water & Geopolitics) =====
    {
      templateId: "geo-g3-2-u2-gen1",
      unitId: "g3-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "再生能源裝置容量、容量因數與年發電量估算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var isWind = (v + s) % 2 === 0;
        var cap = isWind ? [50, 100, 200, 250, 300][(v + s) % 5] : [50, 100, 150, 200, 250][(v + s) % 5];
        var cf = isWind ? [40, 42, 45][(v * 2 + s) % 3] : [14, 15, 16][(v * 2 + s) % 3];
        var mwh = Math.round(cap * 8760 * (cf / 100));
        var fullMwh = cap * 8760;
        var wrongHalf = Math.round(mwh / 2);
        var wrongOtherCf = Math.round(cap * 8760 * ((isWind ? 15 : 40) / 100));

        return assembleQuestion({
          templateId: "geo-g3-2-u2-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 12,
          stem:
            "臺灣某座裝置容量為 " + cap + " MW 的" + (isWind ? "離岸風力發電場" : "太陽光電案場") +
            "，其年平均容量因數（CF）為 " + cf + "%。若一年以 8,760 小時計，該案場一年的預估總發電量為多少 MWh？",
          correct: {
            text: fmtComma(mwh, 0) + " MWh",
            reason: cap + " MW × 8,760 h × " + cf + "% ＝ " + fmtComma(mwh, 0) + " MWh。"
          },
          distractors: [
            { text: fmtComma(fullMwh, 0) + " MWh", reason: "忘記乘以容量因數 " + cf + "%，誤假設全年 100% 滿載發電。" },
            { text: fmtComma(wrongHalf, 0) + " MWh", reason: "發電時數或容量因數計算減半錯誤。" },
            { text: fmtComma(wrongOtherCf, 0) + " MWh", reason: "誤將" + (isWind ? "光電（15%）" : "風電（40%）") + "的容量因數代入計算。" }
          ],
          steps: [
            "步驟 1：年發電量公式 E ＝ 裝置容量（MW）× 8,760（小時/年）× 容量因數（CF）。",
            "步驟 2：代入數據 E ＝ " + cap + " × 8,760 × " + fmt(cf / 100, 2) + " ＝ " + fmtComma(mwh, 0) + " MWh。"
          ],
          conceptBasis: "再生能源因間歇性無法全年滿載，估算年發電量必須乘以容量因數 CF。"
        });
      }
    },
    {
      templateId: "geo-g3-2-u2-gen2",
      unitId: "g3-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "農產品虛擬水（Virtual Water）貿易淨值計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        // Import beef (15 m3/kg = 15,000 m3/tonne) & wheat (1,300 m3/tonne); Export fruit (1,000 m3/tonne)
        var beefK = 2 + ((v + s) % 5); // 千公噸 (1000 tonnes) => 15 * beefK million m3
        var wheatK = 10 + ((v * 5 + s * 5) % 25); // 千公噸 => 1.3 * wheatK million m3
        var fruitK = 5 + ((v * 3 + s * 2) % 15); // 千公噸 => 1.0 * fruitK million m3
        var impWater = beefK * 15 + wheatK * 1.3;
        var expWater = fruitK * 1.0;
        var netImp = impWater - expWater;
        var sumBoth = impWater + expWater;
        var onlyBeef = beefK * 15 - expWater;
        var noExp = impWater;

        return assembleQuestion({
          templateId: "geo-g3-2-u2-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 13,
          stem:
            "假設每公噸牛肉虛擬水含量為 15,000 m³、小麥為 1,300 m³、水果為 1,000 m³。某缺水國一年進口牛肉 " +
            beefK + ",000 公噸與小麥 " + wheatK + ",000 公噸，並出口水果 " + fruitK +
            ",000 公噸。請問該國當年度的「虛擬水貿易淨進口量（進口 − 出口）」為多少百萬立方公尺？",
          correct: {
            text: fmt(netImp, 1) + " 百萬立方公尺",
            reason: "進口虛擬水 (" + fmt(beefK * 15, 1) + " ＋ " + fmt(wheatK * 1.3, 1) + ") − 出口虛擬水 " + fmt(expWater, 1) + " ＝ " + fmt(netImp, 1) + " 百萬 m³。"
          },
          distractors: [
            { text: fmt(sumBoth, 1) + " 百萬立方公尺", reason: "誤將出口水果的虛擬水相加而非相減。" },
            { text: fmt(noExp, 1) + " 百萬立方公尺", reason: "僅計算進口虛擬水總量，忘記扣除出口水果流出的虛擬水。" },
            { text: fmt(onlyBeef, 1) + " 百萬立方公尺", reason: "漏計進口小麥所含的虛擬水量。" }
          ],
          steps: [
            "步驟 1：進口牛肉虛擬水 ＝ " + beefK + ",000 × 15,000 ＝ " + fmt(beefK * 15, 1) + " 百萬 m³；進口小麥 ＝ " + wheatK + ",000 × 1,300 ＝ " + fmt(wheatK * 1.3, 1) + " 百萬 m³。",
            "步驟 2：出口水果虛擬水 ＝ " + fruitK + ",000 × 1,000 ＝ " + fmt(expWater, 1) + " 百萬 m³。",
            "步驟 3：淨進口量 ＝ " + fmt(impWater, 1) + " − " + fmt(expWater, 1) + " ＝ " + fmt(netImp, 1) + " 百萬 m³。"
          ],
          conceptBasis: "虛擬水貿易淨值 ＝ 進口商品總虛擬水 − 出口商品總虛擬水。"
        });
      }
    },
    {
      templateId: "geo-g3-2-u2-gen3",
      unitId: "g3-2-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 紅海危機繞道好望角航行天數與額外碳排估算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var extraNm = [3000, 3200, 3600, 4000][(v + s) % 4];
        var speedKts = [15, 16, 20][(v * 2 + s) % 3];
        // Ensure clean division for extraDays: nm / (speed * 24)
        var combos = [
          [3600, 15, 10],
          [3840, 16, 10],
          [4320, 15, 12],
          [4608, 16, 12],
          [5040, 15, 14],
          [4800, 20, 10]
        ];
        var cb = combos[(v + s) % combos.length];
        extraNm = cb[0];
        speedKts = cb[1];
        var extraDays = cb[2];
        var dailyCO2 = [220, 250, 280, 300][(v * 3 + s) % 4]; // tonnes CO2 / day
        var extraCO2 = extraDays * dailyCO2;

        return assembleQuestion({
          templateId: "geo-g3-2-u2-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 14,
          stem:
            "[超綱延伸] 受紅海航運危機影響，一艘亞歐超大型貨櫃輪放棄蘇伊士運河改道好望角，單程航程增加 " +
            fmtComma(extraNm, 0) + " 海里。若該船平均航速為 " + speedKts +
            " 節（1 節 ＝ 1 海里/小時），每日航行約排放 " + dailyCO2 +
            " 公噸 CO₂，請問單程繞道將額外增加幾天航程與多少公噸二氧化碳排放？",
          correct: {
            text: "增加 " + extraDays + " 天，多排 " + fmtComma(extraCO2, 0) + " 公噸 CO₂",
            reason: "額外時數 ＝ " + fmtComma(extraNm, 0) + " ÷ " + speedKts + " ＝ " + (extraDays * 24) + " 小時 ＝ " + extraDays + " 天；額外碳排 ＝ " + extraDays + " × " + dailyCO2 + " ＝ " + fmtComma(extraCO2, 0) + " 公噸。"
          },
          distractors: [
            { text: "增加 " + (extraDays + 4) + " 天，多排 " + fmtComma((extraDays + 4) * dailyCO2, 0) + " 公噸 CO₂", reason: "航行天數換算錯誤，高估繞道時間與碳排。" },
            { text: "增加 " + extraDays + " 天，多排 " + fmtComma(Math.round(extraCO2 / 2), 0) + " 公噸 CO₂", reason: "天數正確但總碳排少乘 2 倍。" },
            { text: "增加 " + Math.round(extraDays / 2) + " 天，多排 " + fmtComma(Math.round(extraCO2 / 2), 0) + " 公噸 CO₂", reason: "誤將每天以 48 小時計算，導致天數與碳排皆減半。" }
          ],
          steps: [
            "步驟 1：計算額外航行小時數 ＝ " + fmtComma(extraNm, 0) + " 海里 ÷ " + speedKts + " 海里/小時 ＝ " + (extraDays * 24) + " 小時。",
            "步驟 2：換算額外航行天數 ＝ " + (extraDays * 24) + " ÷ 24 ＝ " + extraDays + " 天。",
            "步驟 3：額外碳排量 ＝ " + extraDays + " 天 × " + dailyCO2 + " 公噸/天 ＝ " + fmtComma(extraCO2, 0) + " 公噸 CO₂。"
          ],
          conceptBasis: "海運地緣繞道不僅拉長船期、推升運價，更使單程碳排與能源消耗顯著增加。"
        });
      }
    },

    // ===== g3-2-u3 (Ch6: Globalization, Inequality & Indigenous) =====
    {
      templateId: "geo-g3-2-u3-gen1",
      unitId: "g3-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "五等分位所得倍數衡量空間與所得不均",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var lowArr = [30, 35, 40, 45, 50];
        var ratios = [4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0];
        var low = lowArr[(v + s) % lowArr.length];
        var ratio = ratios[(v * 3 + s) % ratios.length];
        var high = low * ratio;
        var d1 = ratio - 1;
        var d2 = ratio + 1.5;
        var d3 = Math.max(1.5, ratio - 2);

        return assembleQuestion({
          templateId: "geo-g3-2-u3-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 15,
          stem:
            "某地區家戶收支調查顯示，所得最高 20% 家庭之年平均可支配所得為 " + fmt(high, 1) +
            " 萬元，所得最低 20% 家庭之年平均可支配所得為 " + fmt(low, 1) +
            " 萬元。請問該地區的「五等分位所得倍數」為多少？",
          correct: {
            text: fmt(ratio, 1) + " 倍",
            reason: fmt(high, 1) + " ÷ " + fmt(low, 1) + " ＝ " + fmt(ratio, 1) + " 倍。"
          },
          distractors: [
            { text: fmt(d1, 1) + " 倍", reason: "誤將「(最高 − 最低) ÷ 最低」當作五等分位所得倍數，少算 1 倍。" },
            { text: fmt(d2, 1) + " 倍", reason: "除法計算偏差，高估所得差距倍數。" },
            { text: fmt(d3, 1) + " 倍", reason: "除法計算偏差，低估所得差距倍數。" }
          ],
          steps: [
            "步驟 1：五等分位所得倍數 ＝ 最高 20% 組平均所得 ÷ 最低 20% 組平均所得。",
            "步驟 2：代入數據 ＝ " + fmt(high, 1) + " ÷ " + fmt(low, 1) + " ＝ " + fmt(ratio, 1) + " 倍。"
          ],
          conceptBasis: "五等分位所得倍數是衡量區域貧富差距最直觀的指標之一。"
        });
      }
    },
    {
      templateId: "geo-g3-2-u3-gen2",
      unitId: "g3-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "地方創生偏鄉老化指數（Aging Index）計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var youngArr = [800, 1000, 1200, 1500, 2000];
        var idxArr = [120, 140, 150, 160, 180, 200, 220, 250];
        var young = youngArr[(v + s) % youngArr.length];
        var agingIdx = idxArr[(v * 3 + s) % idxArr.length];
        var oldPop = Math.round((young * agingIdx) / 100);
        var workPop = Math.round(young * 4.5);
        var depOld = Math.round((oldPop / workPop) * 100);
        var invIdx = Math.round((young / oldPop) * 100);
        var d3 = agingIdx + 40;

        return assembleQuestion({
          templateId: "geo-g3-2-u3-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 16,
          stem:
            "某推動地方創生的農業鄉鎮人口結構如下：0～14 歲幼年人口 " + fmtComma(young, 0) +
            " 人、15～64 歲青壯年人口 " + fmtComma(workPop, 0) + " 人、65 歲以上老年人口 " +
            fmtComma(oldPop, 0) + " 人。請問該鄉鎮的「老化指數（Aging Index）」為多少？",
          correct: {
            text: agingIdx + "%",
            reason: "老化指數 ＝ (65 歲以上 ÷ 0～14 歲) × 100% ＝ (" + fmtComma(oldPop, 0) + " ÷ " + fmtComma(young, 0) + ") × 100% ＝ " + agingIdx + "%。"
          },
          distractors: [
            { text: depOld + "%", reason: "誤將分母代成 15～64 歲壯年人口，算成「扶老比」而非老化指數。" },
            { text: invIdx + "%", reason: "誤將幼年與老年人口分子分母顛倒計算。" },
            { text: d3 + "%", reason: "比例換算錯誤，高估老化指數。" }
          ],
          steps: [
            "步驟 1：辨明公式：老化指數 ＝ (老年人口 ÷ 幼年人口) × 100%（注意分母非壯年人口）。",
            "步驟 2：代入計算 ＝ (" + fmtComma(oldPop, 0) + " ÷ " + fmtComma(young, 0) + ") × 100% ＝ " + agingIdx + "%。"
          ],
          conceptBasis: "老化指數比較老年與幼年人口比值；超過 100% 表示高齡者已多於孩童。"
        });
      }
    },
    {
      templateId: "geo-g3-2-u3-gen3",
      unitId: "g3-2-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 勞倫茲曲線分段梯形法估算吉尼係數",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        // Bottom 50% share y1 in {0.10, 0.15, 0.20, 0.25, 0.30, 0.35}
        // B = 0.5*y1/2 + (y1+1)*0.5/2 = 0.25*(2*y1 + 1) = 0.5*y1 + 0.25
        // G = 1 - 2B = 1 - (y1 + 0.5) = 0.5 - y1  (exact and clean!)
        var y1PctArr = [10, 14, 18, 20, 24, 28, 30, 34];
        var y1Pct = y1PctArr[(v + s) % y1PctArr.length];
        var y1 = y1Pct / 100;
        var B = 0.5 * y1 + 0.25;
        var G = 0.5 - y1;
        var d1 = y1;
        if (Math.abs(d1 - G) < 0.02) d1 = G + 0.12;
        var d2 = 1 - 2 * y1; // (1 - y1) - y1 forgetting /2
        if (Math.abs(d2 - G) < 0.02 || Math.abs(d2 - d1) < 0.02) d2 = G + 0.20;
        var d3 = B;
        if (Math.abs(d3 - G) < 0.02 || Math.abs(d3 - d1) < 0.02 || Math.abs(d3 - d2) < 0.02) d3 = G + 0.08;

        return assembleQuestion({
          templateId: "geo-g3-2-u3-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 17,
          stem:
            "[超綱延伸] 某國將全體家戶依所得低至高平分為兩等分（各佔 50% 人口），已知所得較低的 50% 家戶僅獲得全國總所得的 " +
            y1Pct + "%，其餘 " + (100 - y1Pct) + "% 歸高所得 50% 家戶所有。依勞倫茲曲線分段梯形面積法（G ＝ 1 − 2B），該國的吉尼係數約為多少？",
          correct: {
            text: fmt(G, 2),
            reason: "曲線下面積 B ＝ (0.5×" + fmt(y1, 2) + ")/2 ＋ (" + fmt(y1, 2) + "＋1)×0.5/2 ＝ " + fmt(B, 2) + "，故 G ＝ 1 − 2×" + fmt(B, 2) + " ＝ " + fmt(G, 2) + "。"
          },
          distractors: [
            { text: fmt(d1, 2), reason: "誤將低所得組佔比直接當作吉尼係數。" },
            { text: fmt(d2, 2), reason: "誤將高、低所得組佔比直接相減，忘記乘以 0.5 面積係數。" },
            { text: fmt(d3, 2), reason: "誤將勞倫茲曲線下方總面積 B 直接當作吉尼係數（忘記算 1 − 2B）。" }
          ],
          steps: [
            "步驟 1：勞倫茲曲線通過 (0, 0)、(0.5, " + fmt(y1, 2) + ")、(1.0, 1.0) 三點。",
            "步驟 2：計算曲線下方兩塊面積總和 B ＝ (0.5 × " + fmt(y1, 2) + ") ÷ 2 ＋ (" + fmt(y1, 2) + " ＋ 1.0) × 0.5 ÷ 2 ＝ " + fmt(B, 2) + "。",
            "步驟 3：代入吉尼係數公式 G ＝ 1 − 2B ＝ 1 − 2 × " + fmt(B, 2) + " ＝ " + fmt(G, 2) + "。"
          ],
          conceptBasis: "吉尼係數 G ＝ 1 − 2B，當分為兩等分且前 50% 佔比為 y₁ 時，G ＝ 0.5 − y₁。"
        });
      }
    }
  ];

  window.GEO_EXTRA_G3 = {
    gradeId: "g3",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
