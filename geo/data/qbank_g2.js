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
    "g2-1-u1": [
      {
        id: "g2-1-u1-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "臺灣彰化田尾與雲林西螺分別以「公路花園切花」與「大宗葉菜蔬果」聞名，且每日清晨皆透過冷藏貨車直達臺北果菜批發市場。若以邱念圈理論檢視，促成中南部蔬菜能供應北部大都會的核心技術突破為何？",
        options: [
          { label: "A", text: "高速公路與低溫冷鏈物流大幅降低保鮮耗損與單位運費，使第一圈蔬果帶向外擴張" },
          { label: "B", text: "北部都市人口已全數外移至中南部農村" },
          { label: "C", text: "蔬菜改為完全不需水分的乾燥穀物作物" },
          { label: "D", text: "北部地價跌至全台最低，農民不願在北部種菜" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：冷鏈物流與高速公路壓低易腐農產的運費斜率與腐壞率。",
            "步驟 2：中南部氣候日照佳、地租較低，遂取代北部近郊成為大都會的主要蔬果供應圈。"
          ],
          conceptBasis: "交通與冷鏈保鮮技術對邱念圈空間尺度的修正。",
          optionAnalysis: {
            A: "正確原因：冷鏈與高速路網降低運費與保鮮成本，擴大蔬果圈半徑。",
            B: "錯誤原因：北部仍為臺灣最大人口與消費市場。",
            C: "錯誤原因：葉菜仍屬易腐農產品。",
            D: "錯誤原因：北部地價為全台最高，農地轉作建地才促使農業外移。"
          }
        }
      },
      {
        id: "g2-1-u1-sq2",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "澳洲墨累—達令盆地（Murray-Darling Basin）採取「小麥與綿羊混合農業」，農民在同一個農場同時種植小麥、牧草並放牧綿羊。此種混合農業系統相較單一作物栽培最主要的經營優勢為何？",
        options: [
          { label: "A", text: "全年完全不需要任何灌溉水源" },
          { label: "B", text: "能錯開農忙時節、輪作休耕維持地力，並依小麥與羊毛國際價格彈性調整比例分散風險" },
          { label: "C", text: "需要投入全球最高密度的手工農民人力" },
          { label: "D", text: "所有農產品僅供農民家庭自給自足不對外販售" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：混合農業將種植業與畜牧業結合：麥田休耕種牧草養羊、羊糞肥田，形成良性生態循環。",
            "步驟 2：播種剪毛農時錯開，且可隨國際市場價格靈活調整麥羊比例，穩定農場收益。"
          ],
          conceptBasis: "澳洲混合農業之生態循環、農時調節與市場風險分散。",
          optionAnalysis: {
            A: "錯誤原因：該區位於大分水嶺背風側，需靠雪山調水工程灌溉。",
            B: "正確原因：完整對應維持地力、農時互補與分散市場波動風險。",
            C: "錯誤原因：澳洲農場面積廣大，高度機械化而非勞力密集。",
            D: "錯誤原因：澳洲麥羊混合農業屬高度商業外銷型。"
          }
        }
      },
      {
        id: "g2-1-u1-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "圖表判讀",
        stem: "下表為某國三地區農業統計：甲區「耕地占土地 65%、每公頃投入工時 900 小時、商品率 35%」；乙區「耕地占 80%、每公頃投入工時 18 小時、商品率 96%」；丙區「溫室占耕地 70%、每公頃資本投入極高、商品率 99%」。甲、乙、丙三區依序最可能對應下列何組區域？",
        options: [
          { label: "A", text: "美國中部平原、荷蘭西部、孟加拉三角洲" },
          { label: "B", text: "荷蘭西部、孟加拉三角洲、美國中部平原" },
          { label: "C", text: "孟加拉三角洲、美國中部平原、荷蘭西部" },
          { label: "D", text: "澳洲內陸、印尼婆羅洲、加拿大草原" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：甲區工時極高且商品率低，屬勞力集約自給水稻農業（孟加拉三角洲）。",
            "步驟 2：乙區每公頃工時極低且商品率 96%，屬機械粗放商業穀物農業（美國中部平原）。",
            "步驟 3：丙區溫室資本極密集且商品率 99%，屬資本集約商業園藝（荷蘭西部）。"
          ],
          conceptBasis: "從工時、資本與商品率指標判讀世界主要農業系統。",
          optionAnalysis: {
            A: "錯誤原因：美國中部為機械粗放低工時，不可能對應 900 小時。",
            B: "錯誤原因：荷蘭為資本集約高商品率，不符甲區 35% 商品率。",
            C: "正確原因：三項統計特徵與孟加拉、美國中部、荷蘭完全吻合。",
            D: "錯誤原因：婆羅洲與加拿大草原特徵皆不符丙區溫室高資本。"
          }
        }
      },
      {
        id: "g2-1-u1-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "巴西中西部塞拉多（Cerrado）熱帶莽原區原本土壤呈強酸性且貧瘠，近年卻躍升為全球最大黃豆與玉米出口產區之一。促成此區域農業劇烈轉型的關鍵技術組合為何？",
        options: [
          { label: "A", text: "大量引進傳統人力水牛精耕細作" },
          { label: "B", text: "完全依賴天然降雨且禁止施用任何土壤改良劑" },
          { label: "C", text: "改採熱帶游耕刀耕火種輪作木薯" },
          { label: "D", text: "施用石灰中和酸性土壤、培育耐熱高產基改黃豆品種，並結合大型農企業機械化規模經營" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：巴西農研機構（EMBRAPA）利用石灰改良紅土強酸性，並研發適應低緯度日照的黃豆品種。",
            "步驟 2：配合跨國糧商資本與大型農機，將莽原轉化為全球大豆糧倉（但也引發原生莽原與亞馬遜邊緣生態危機）。"
          ],
          conceptBasis: "農業科技改良自然限制與跨國農企業擴張。",
          optionAnalysis: {
            A: "錯誤原因：巴西大豆帶高度機械化，非人力水牛。",
            B: "錯誤原因：酸性紅土必須施用石灰與磷肥改良才能高產。",
            C: "錯誤原因：塞拉多大豆為高度商業化單一作物，非游耕。",
            D: "正確原因：精準指出土壤改良、育種科技與農企業機械化三要件。"
          }
        }
      },
      {
        id: "g2-1-u1-sq5",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "近年「公平貿易（Fair Trade）」認證咖啡在歐美與臺灣市場逐漸普及，標榜保證收購底價並提撥社區發展金給拉美與非洲小農。此機制最主要是在修正傳統熱帶栽培業與全球農產貿易中的哪一項結構不公？",
        options: [
          { label: "A", text: "咖啡原豆產地農民長期受國際期貨價格波動與中間商剝削，僅分得終端零售價極微小比例" },
          { label: "B", text: "歐美消費者完全無法在市場上買到咖啡豆" },
          { label: "C", text: "拉美與非洲氣候過於寒冷不適合種植咖啡" },
          { label: "D", text: "跨國咖啡連鎖品牌全數由非洲小農直接控股" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：傳統熱帶經濟作物價值鏈中，烘焙、品牌與通路利潤集中在已開發國家跨國企業，產地小農議價能力極弱。",
            "步驟 2：公平貿易透過保證底價與減少剝削，協助小農改善生計與環境永續。"
          ],
          conceptBasis: "熱帶經濟作物貿易不平等與公平貿易運動。",
          optionAnalysis: {
            A: "正確原因：直指產地小農分潤極低與價格波動的結構問題。",
            B: "錯誤原因：歐美是全球最大咖啡消費市場。",
            C: "錯誤原因：拉美與東非高原氣候極適合阿拉比卡咖啡。",
            D: "錯誤原因：跨國品牌多由歐美資本掌控。"
          }
        }
      },
      {
        id: "g2-1-u1-sq6",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "2022 年俄烏戰爭爆發後，全球小麥與葵花油價格短期內劇烈飆升，埃及、黎巴嫩等北非西亞國家更面臨嚴重的麵包短缺危機。此事件最直接凸顯出當代全球糧食體系的哪一項風險？",
        options: [
          { label: "A", text: "全球所有國家的小麥皆完全自給自足" },
          { label: "B", text: "關鍵糧食出口高度集中於少數「全球糧倉」與海運咽喉，一旦地緣衝突即引發進口依賴國糧食安全危機" },
          { label: "C", text: "北非西亞氣候過於潮濕導致小麥發芽腐爛" },
          { label: "D", text: "黑海沿岸原本不生產任何糧食作物" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：烏克蘭與俄羅斯擁有肥沃黑土，合計曾占全球小麥出口逾 25%，且高度依賴黑海海運輸出。",
            "步驟 2：乾燥缺水的埃及等國極度依賴黑海廉價小麥進口，戰火封鎖航道即瞬間衝擊其糧食安全。"
          ],
          conceptBasis: "全球糧食供給集中風險與糧食安全穩定性（Stability）。",
          optionAnalysis: {
            A: "錯誤原因：許多乾燥國與島國糧食高度依賴進口。",
            B: "正確原因：點出糧倉集中、海運封鎖與進口依賴國的系統性風險。",
            C: "錯誤原因：北非西亞屬乾燥沙漠與地中海氣候，非過度潮濕。",
            D: "錯誤原因：烏克蘭素有「歐洲糧倉」之稱。"
          }
        }
      },
      {
        id: "g2-1-u1-sq7",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "臺灣花蓮玉里與臺東池上近年推動「有機友善稻作＋產地地理標章（池上米認證）＋稻浪慢遊觀光」，使當地稻米單價高出一般大宗白米一倍以上。此種轉型策略最符合農業經濟地理學中的何種發展模式？",
        options: [
          { label: "A", text: "粗放化與低價傾銷策略" },
          { label: "B", text: "單純擴大農藥投入的第一次綠色革命" },
          { label: "C", text: "農業六級產業化（一級生產×二級加工×三級觀光行銷）與地理標章品牌加值" },
          { label: "D", text: "全面棄農轉作重工業煉鋼園區" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：六級產業化指結合一級農業（有機稻作）、二級加工（米餅米釀）與三級服務觀光（伯朗大道、秋收藝術節），透過乘數效應拉高農村收益。",
            "步驟 2：地理標章（GI）建立產地排他性信任，避免與廉價進口米陷入價格戰。"
          ],
          conceptBasis: "農業六級產業化與地理標章（Geographical Indication）策略。",
          optionAnalysis: {
            A: "錯誤原因：池上米採高質高價差異化，非低價傾銷。",
            B: "錯誤原因：有機友善農法強調減藥護土，非擴大農藥。",
            C: "正確原因：完整對應一二三級融合的六級產業化與產地品牌認證。",
            D: "錯誤原因：花東縱谷以生態農業與觀光為主，非重工業。"
          }
        }
      },
      {
        id: "g2-1-u1-sq8",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科素養",
        stem: "[超綱延伸] 「虛擬水（Virtual Water）」指生產某項農產品全過程所消耗的水資源總量（生產 1 公斤牛肉約需 15,000 公升水，遠高於小麥的 1,800 公升）。對極度缺水的沙烏地阿拉伯而言，近年逐步放棄在沙漠抽地下水自種小麥、改為全面進口糧食，從虛擬水貿易角度看其策略意涵為何？",
        options: [
          { label: "A", text: "刻意浪費國內僅存的化石地下水" },
          { label: "B", text: "代表沙烏地阿拉伯降水量已大幅增加至熱帶雨林水準" },
          { label: "C", text: "此舉會使沙烏地阿拉伯成為全球最大虛擬水出口國" },
          { label: "D", text: "透過進口高耗水農產品（輸入虛擬水），間接節省國內不可再生的深層化石地下水資源" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：沙國曾於 1980~2000 年代以中心樞軸噴灌大量抽取深層不可再生化石地下水種小麥，導致含水層瀕臨枯竭。",
            "步驟 2：改為從水資源豐富國進口糧食即等同「輸入虛擬水」，是乾燥區保育本土水資源的務實策略。"
          ],
          conceptBasis: "虛擬水貿易（Virtual Water Trade）與乾燥區水資源永續管理。",
          optionAnalysis: {
            A: "錯誤原因：放棄沙漠種麥正是為了保育化石地下水。",
            B: "錯誤原因：沙國仍屬極乾燥熱帶沙漠氣候。",
            C: "錯誤原因：進口糧食是「虛擬水淨進口國」，非出口國。",
            D: "正確原因：精準闡明以糧食進口替代本土抽水的虛擬水保育邏輯。"
          }
        }
      }
    ],
    "g2-1-u2": [
      {
        id: "g2-1-u2-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "臺灣花蓮太魯閣周邊與宜蘭蘇澳早期設立多座大型水泥廠，近年雖受環保限制但區位仍緊鄰東部山麓。水泥廠選址於花東山麓最核心的工業區位考量為何？",
        options: [
          { label: "A", text: "石灰岩礦藏豐富且鍛燒水泥屬高度失重工業（MI ＞ 1），須緊鄰原料產地以大幅節省運費" },
          { label: "B", text: "花東地區人口密度為全台灣最高，消費市場最大" },
          { label: "C", text: "水泥製作過程完全仰賴大量手工縫製勞力" },
          { label: "D", text: "水泥成品比石灰岩原礦重十倍，須靠近都市市場" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：花蓮和平、新城與宜蘭蘇澳蘊藏豐富大理岩／石灰岩礦藏。",
            "步驟 2：石灰岩高溫鍛燒釋放二氧化碳後顯著失重（約 1.6 噸原料產 1 噸水泥，MI ＞ 1），屬典型原料導向。"
          ],
          conceptBasis: "失重工業（MI ＞ 1）與臺灣東部水泥業原料區位。",
          optionAnalysis: {
            A: "正確原因：石灰岩原礦豐富加上鍛燒失重，屬典型原料導向。",
            B: "錯誤原因：花東為臺灣人口密度最低區域，主要市場在西部。",
            C: "錯誤原因：水泥為資本與設備密集重工業，非手工勞力。",
            D: "錯誤原因：鍛燒為失重過程而非增重。"
          }
        }
      },
      {
        id: "g2-1-u2-sq2",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "某知名跨國快時尚服飾品牌（如 ZARA）將設計總部與布料裁剪中心設於西班牙總部，高流行性款式交由鄰近的葡萄牙、摩洛哥與土耳其工廠快速趕工，基本款則交由孟加拉與越南代工。這種雙軌區位配置同時兼顧了哪兩項關鍵要素？",
        options: [
          { label: "A", text: "原料失重與核能動力" },
          { label: "B", text: "鄰近歐洲市場的「快速反應時效」與南亞東南亞的「低廉勞力成本」" },
          { label: "C", text: "高山地形阻隔與寒帶氣候保鮮" },
          { label: "D", text: "全自動無人駕駛海運與零關稅煤礦" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：快時尚流行款生命週期短，設於地中海周邊（近岸外包）可 2 週內空運／陸運上架搶時效。",
            "步驟 2：基本款需求穩定但價格敏感，設於孟加拉、越南可壓低勞力成本。"
          ],
          conceptBasis: "彈性供應鏈之近岸時效導向與低薪勞力導向雙軌並用。",
          optionAnalysis: {
            A: "錯誤原因：成衣屬純原料（MI ≈ 1）且非高耗電業。",
            B: "正確原因：精準對應近岸快速反應與遠岸低薪成本的互補策略。",
            C: "錯誤原因：與高山與寒帶無關。",
            D: "錯誤原因：與成衣供應鏈無關。"
          }
        }
      },
      {
        id: "g2-1-u2-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "圖表判讀",
        stem: "某跨國電子產品成本結構拆解顯示：美國品牌商（設計與行銷）拿走售價的 58%，日本與南韓關鍵零組件廠拿走 22%，臺灣晶片代工拿走 12%，最終組裝廠（位於中國或越南）僅拿走 3%。此數據最直接印證了下列哪一項經濟地理模型？",
        options: [
          { label: "A", text: "邱念圈同心圓地租模型" },
          { label: "B", text: "克里斯徒勒 K ＝ 7 行政中地模型" },
          { label: "C", text: "施振榮「微笑曲線」與全球價值鏈（GVC）的空間利潤不均分配" },
          { label: "D", text: "伯吉斯都市內部同心圓模型" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：數據呈現「品牌研發（58%）與關鍵技術零組件（34%）利潤極高，中段最終組裝（3%）毛利最低」的 U 型谷底。",
            "步驟 2：此即微笑曲線揭示的全球價值鏈分工與利潤空間分布不均。"
          ],
          conceptBasis: "微笑曲線與全球價值鏈（Global Value Chain）實證判讀。",
          optionAnalysis: {
            A: "錯誤原因：邱念圈為農業地租理論。",
            B: "錯誤原因：中地理論探討聚落與零售服務階層。",
            C: "正確原因：兩端高利潤、中段組裝低毛利完全符合微笑曲線。",
            D: "錯誤原因：伯吉斯模型探討都市土地利用。"
          }
        }
      },
      {
        id: "g2-1-u2-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "蘋果（Apple）的 iPhone 設計於加州，處理器由臺灣晶圓代工，螢幕與記憶體來自南韓，鏡頭感測器來自日本，最後在中國鄭州與印度清奈組裝，透過航空貨運銷往全球。此種跨越數十國的協作生產網絡稱為何？",
        options: [
          { label: "A", text: "單一廠區垂直整合模式" },
          { label: "B", text: "自給自足手工藝作坊" },
          { label: "C", text: "區域封閉式進口替代模式" },
          { label: "D", text: "全球生產網絡（GPN）與國際垂直分工" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：單一產品的研發、零組件、製造與組裝拆解至全球最具比較利益的區域，由核心品牌企業協調整合，即為「全球生產網絡（GPN）」。"
          ],
          conceptBasis: "全球生產網絡（Global Production Network）與空間垂直分工。",
          optionAnalysis: {
            A: "錯誤原因：此為多國多家獨立企業分工，非單一廠區整合。",
            B: "錯誤原因：與高度全球化科技製造相反。",
            C: "錯誤原因：此為極度開放的全球貿易網絡，非封閉替代。",
            D: "正確原因：完整對應 GPN 與國際垂直分工定義。"
          }
        }
      },
      {
        id: "g2-1-u2-sq5",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "北歐的挪威、瑞典與冰島近年吸引大量國際科技巨頭（如 Google、Meta、微軟）前往設立超大型 AI 雲端資料中心（Data Center）。除了低廉的潔淨水電外，當地另一項得天獨厚的自然環境區位優勢為何？",
        options: [
          { label: "A", text: "高緯度終年涼爽寒冷的氣候，可大量引入自然冷空氣為高熱量伺服器散熱，大幅節省冷卻耗電" },
          { label: "B", text: "緊鄰赤道可吸收最強烈紫外線加速晶片運算" },
          { label: "C", text: "當地蘊藏全球最多的稀土與石油資源" },
          { label: "D", text: "北歐人口高達十億人，是最龐大的單一消費市場" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：AI 資料中心兩大能耗為「運算供電」與「機房冷卻降溫」。",
            "步驟 2：北歐兼具充沛低價綠電（水力／地熱）與冷涼氣候（自然免費冷卻 Free Cooling），碳足跡與電費雙低。"
          ],
          conceptBasis: "新興數位基礎設施（AI 資料中心）之動力與氣候冷卻區位。",
          optionAnalysis: {
            A: "正確原因：冷涼氣候大幅降低資料中心 PUE 散熱耗電。",
            B: "錯誤原因：北歐位於高緯度，且高溫與紫外線不利伺服器散熱。",
            C: "錯誤原因：資料中心選址看重電力、冷卻與光纖，非稀土礦藏。",
            D: "錯誤原因：北歐總人口不到 3,000 萬。"
          }
        }
      },
      {
        id: "g2-1-u2-sq6",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "臺灣新竹科學園區早期因緊鄰清華、陽明交大與工研院形成全球頂尖半導體聚落，但近年台積電與供應鏈卻陸續將新建先進晶圓廠擴散至中科（臺中）、南科（臺南）與高雄楠梓。促成此種「產業擴散」的最主要空間原因為何？",
        options: [
          { label: "A", text: "新竹已完全關閉所有大學與研發中心" },
          { label: "B", text: "竹科土地飽滿、水電吃緊與交通房價壅塞（聚集不經濟），加上高鐵一日生活圈讓中南部具土地與水電優勢" },
          { label: "C", text: "半導體晶圓代工改採純手工製造，須尋找低薪農村" },
          { label: "D", text: "新竹港口淤積導致無法運送百萬噸鐵礦砂" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：竹科高度集中引發建廠用地不足、交通癱瘓、房價高漲與水電負荷上限（聚集不經濟）。",
            "步驟 2：中南部科學園區提供大片完整土地、再生水資源與高鐵快速連結，促成半導體走廊向南延伸。"
          ],
          conceptBasis: "聚集不經濟與高科技產業空間擴散（臺灣西部半導體 S 廊帶）。",
          optionAnalysis: {
            A: "錯誤原因：新竹仍是臺灣半導體研發總部核心。",
            B: "正確原因：精準指出聚集不經濟推力與中南部土地水電＋高鐵拉力。",
            C: "錯誤原因：晶圓代工高度自動化且需高階工程師。",
            D: "錯誤原因：半導體屬輕薄高值空運產品，不需運鐵礦砂。"
          }
        }
      },
      {
        id: "g2-1-u2-sq7",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "日本豐田汽車首創「即時生產系統（Just-in-Time, JIT）」，要求衛星零組件廠緊鄰總裝廠並在數小時內精準供貨以達成「零庫存」。然而在 2011 年東日本大地震與 2020 年新冠疫情期間，JIT 模式卻暴露出哪一項致命弱點？",
        options: [
          { label: "A", text: "倉庫堆積過多數年份庫存導致倉儲費用破產" },
          { label: "B", text: "完全無法生產客製化多樣車款" },
          { label: "C", text: "因缺乏安全庫存緩衝，只要單一關鍵零組件廠受天災或封城停工，整條全球產線即瞬間連鎖停擺（斷鏈風險）" },
          { label: "D", text: "強迫所有汽車零組件皆改用海運帆船運送" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：JIT 極致壓低庫存成本，前提是交通順暢、供應商 100% 穩定交貨。",
            "步驟 2：面對地震、疫情或地緣封鎖等黑天鵝事件時，單點斷料即引發全線停產，迫使當代企業轉向「適度安全庫存（Just-in-Case）」與多地備援。"
          ],
          conceptBasis: "即時生產（JIT）效率與供應鏈韌性（Just-in-Case）權衡。",
          optionAnalysis: {
            A: "錯誤原因：JIT 主打「零庫存」，不會堆積數年份庫存。",
            B: "錯誤原因：JIT 正是為了搭配彈性多樣生產而生。",
            C: "正確原因：直指零庫存放大單點中斷的系統性斷鏈風險。",
            D: "錯誤原因：敘述完全錯誤。"
          }
        }
      },
      {
        id: "g2-1-u2-sq8",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科素養",
        stem: "[超綱延伸] 2020 年代美歐陸續推出《晶片法案》（CHIPS Act）與「友岸外包（Friend-shoring）」政策，以巨額財政補貼吸引先進半導體赴美國亞利桑那、德國德勒斯登與日本熊本設廠。從工業區位理論觀點來看，此現象代表哪一類區位因子的重要性正顯著上升？",
        options: [
          { label: "A", text: "傳統煤鐵礦產的失重原料指數（MI）" },
          { label: "B", text: "純粹追求最低工資的廉價勞力導向" },
          { label: "C", text: "完全放任自由市場競爭的零干預原則" },
          { label: "D", text: "國家安全、政策補貼與地緣政治風險控管（制度與政治區位因子）已超越單純最低生產成本考量" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：美國與德國設廠成本（薪資、建廠、法規）皆遠高於臺灣，若僅依韋伯最小成本論，廠商不會赴美歐建廠。",
            "步驟 2：各國以國安戰略與數百億美元補貼扭轉成本函數，凸顯「政策與地緣政治」已成為當代關鍵戰略工業的首要區位因子。"
          ],
          conceptBasis: "地緣經濟學、友岸外包與政策補貼對經典工業區位論的修正。",
          optionAnalysis: {
            A: "錯誤原因：半導體非失重重工業。",
            B: "錯誤原因：美德工資遠高於東亞。",
            C: "錯誤原因：高額政府補貼與出口管制屬高度國家干預，非零干預。",
            D: "正確原因：精準指出國安政策補貼與地緣韌性凌駕單純成本極小化。"
          }
        }
      }
    ],
    "g2-1-u3": [
      {
        id: "g2-1-u3-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "比較臺灣各地的「便利商店（如 7-ELEVEN）」與「大型國際精品百貨（如臺北 101）」之空間分布，前者遍布全台各鄉鎮街角逾六千家，後者僅集中於直轄市精華核心。若以中地理論解釋，其最主要差異為何？",
        options: [
          { label: "A", text: "便利商店屬低級商品，商閾小、商品圈小、購買頻率高；精品百貨屬高級商品，商閾大、商品圈大、購買頻率低" },
          { label: "B", text: "便利商店的商閾遠大於國際精品百貨" },
          { label: "C", text: "精品百貨的顧客只願步行 100 公尺以內購物" },
          { label: "D", text: "法律規定偏遠鄉鎮禁止開設任何便利商店" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：日常必需品購買頻率高、門檻人口低（商閾小），消費者不願長途移動（商品圈小），故據點密布。",
            "步驟 2：高價精品購買頻率低，需百萬級都會人口支撐（商閾大），消費者願跨縣市前往（商品圈大），故僅設於最高階中地。"
          ],
          conceptBasis: "中地理論商品等級與商閾、商品圈之實務對應。",
          optionAnalysis: {
            A: "正確原因：完整對照低級與高級商品的商閾、商品圈與頻率差異。",
            B: "錯誤原因：兩者大小關係完全相反。",
            C: "錯誤原因：精品百貨商品圈極大，顧客常跨縣市甚至跨國前往。",
            D: "錯誤原因：便利商店正是連偏鄉與離島都有設點的低階服務業。"
          }
        }
      },
      {
        id: "g2-1-u3-sq2",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "觀察美國許多大都市（如芝加哥、洛杉磯）1950 年代以後的空間演變：市中心商業區（CBD）夜間人潮稀少，中產階級家庭普遍在高速公路沿線外圍購買獨棟附車庫住宅，每日開車通勤進城。此空間過程最直接稱為何？",
        options: [
          { label: "A", text: "過度都市化" },
          { label: "B", text: "郊區化（Suburbanization）" },
          { label: "C", text: "地方創生" },
          { label: "D", text: "農業集約化" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：汽車普及、高速公路網建設與市中心房價治安推力，促使中產階級與零售商場外遷至都市周邊形成「郊區化」。"
          ],
          conceptBasis: "都市化成熟期之郊區化現象與汽車普及背景。",
          optionAnalysis: {
            A: "錯誤原因：過度都市化為開發中國家鄉村人口過度湧入市區貧民窟。",
            B: "正確原因：完全符合市中心人口與機能外遷郊區的定義。",
            C: "錯誤原因：地方創生是振興偏遠高齡鄉鎮的政策。",
            D: "錯誤原因：與農業無關。"
          }
        }
      },
      {
        id: "g2-1-u3-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "圖表判讀",
        stem: "比較甲、乙兩國前四大都市人口（萬人）：甲國為「1200、610、405、300」；乙國為「950、110、85、60」。關於甲、乙兩國都市體系分布類型與背後成因的推論，下列何者最合理？",
        options: [
          { label: "A", text: "甲國為首善型；乙國為等級大小型" },
          { label: "B", text: "甲、乙兩國皆屬於標準等級大小型" },
          { label: "C", text: "甲國趨近等級大小法則（首要度 ≈ 1.97），反映國土廣或經濟多元均衡；乙國為典型首善型（首要度 ≈ 8.64），反映政經資源高度集中單一核心" },
          { label: "D", text: "乙國第二大城人口超過第一大城一半，故發展最均衡" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：甲國 1200/610 ≈ 1.97，且 1200/3 = 400 ≈ 405、1200/4 = 300，高度吻合等級大小法則。",
            "步驟 2：乙國 950/110 ≈ 8.64 遠大於 2，屬極端首善型分布。"
          ],
          conceptBasis: "都市等級大小法則與首要度（P₁/P₂）數據判讀。",
          optionAnalysis: {
            A: "錯誤原因：甲、乙兩國類型判斷顛倒。",
            B: "錯誤原因：乙國首要度高達 8.64，絕非等級大小型。",
            C: "正確原因：數值計算與空間意義判讀皆正確。",
            D: "錯誤原因：110 遠小於 950 的一半（475）。"
          }
        }
      },
      {
        id: "g2-1-u3-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "臺灣彰化平原與嘉南平原的鄉鎮聚落呈現多層級網狀分布，但進入中央山脈與雪山山脈深處後，相同等級的鄉鎮服務據點間距明顯拉大，六邊形市場區也嚴重扭曲。這主要是因為山區打破了克里斯徒勒中地理論的哪一項基本假設？",
        options: [
          { label: "A", text: "假設所有居民皆搭乘高速鐵路移動" },
          { label: "B", text: "假設商業活動不追求利潤最大化" },
          { label: "C", text: "假設所有商品皆透過網路免費配送" },
          { label: "D", text: "假設地表為均質平坦平原、人口密度均勻且各方向交通移動成本相同" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：中地理論以「均質平原、人口均勻、全向等速交通」為前提，推導出規則正六邊形。",
            "步驟 2：山區地形起伏、人口稀疏且交通受限於河谷公路，故須擴大面積才能湊足商閾，市場區也隨河谷拉長變形。"
          ],
          conceptBasis: "中地理論之均質平原假設與真實地形人口密度修正。",
          optionAnalysis: {
            A: "錯誤原因：中地理論並未假設高鐵移動。",
            B: "錯誤原因：中地理論正是假設理性經濟人追求利潤與省時。",
            C: "錯誤原因：經典理論無網路配送假設。",
            D: "正確原因：山區地形阻隔與低人口密度直接打破均質平原假設。"
          }
        }
      },
      {
        id: "g2-1-u3-sq5",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "臺北盆地因捷運路網與高鐵通車，除傳統臺北車站西區外，東區信義計畫區成為金融總部核心、內湖與南港成為科技與軟體園區、板橋成為新北行政與商業副都心。此種大臺北都會空間格局最符合下列何種都市發展概念？",
        options: [
          { label: "A", text: "多核心都會結構與軌道軸帶串聯之副都心發展" },
          { label: "B", text: "單一同心圓農業孤立國結構" },
          { label: "C", text: "完全去都市化的鄉村游牧格局" },
          { label: "D", text: "殖民時期單一礦區直通港口樹枝狀格局" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：西區交通商旅、信義金融、內湖科技、板橋新北行政分別承擔專業機能，由軌道交通串聯，即典型多核心都會結構。"
          ],
          conceptBasis: "多核心都市結構與都會副都心機能分化。",
          optionAnalysis: {
            A: "正確原因：準確對應多個專業核心與軌道串聯特徵。",
            B: "錯誤原因：大臺北已非單一核心，亦非農業孤立國。",
            C: "錯誤原因：臺北為高密度高度都市化都會。",
            D: "錯誤原因：為非洲殖民鐵路特徵，非大臺北都會格局。"
          }
        }
      },
      {
        id: "g2-1-u3-sq6",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "在都市地租競價曲線中，商業區（CBD）、住宅區與工業區的地租線由市中心向外遞減，但斜率各不相同。為何商業用地總能贏得最市中心的土地使用權？",
        options: [
          { label: "A", text: "商業用地需要全都市面積最大的平面單層廠房" },
          { label: "B", text: "商業活動對交通可及性與人潮聚集最敏感，單位面積產值最高（可蓋摩天大樓垂直擴張），競租斜率最陡且中心付租能力最強" },
          { label: "C", text: "住宅與工業在市中心完全無法獲得任何電力供應" },
          { label: "D", text: "商業用地距離市中心越遠地租反而越高" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：商業對中心人潮與交通匯聚（可及性）極敏感，且能興建高樓大廈將地租分攤給數十層樓面，因此在市中心具備最高付租能力。"
          ],
          conceptBasis: "都市競租曲線（Bid-Rent Curve）斜率與 CBD 垂直化。",
          optionAnalysis: {
            A: "錯誤原因：需要大面積單層廠房的是現代工業與倉儲，位於外圍。",
            B: "正確原因：精準闡明高可及性需求、高單位面積產值與垂直分攤地租優勢。",
            C: "錯誤原因：市中心基礎設施最完善。",
            D: "錯誤原因：地租通常由中心向外遞減。"
          }
        }
      },
      {
        id: "g2-1-u3-sq7",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "倫敦、紐約與東京在「全球化與世界城市研究網（GaWC）」評比中長期名列最高級的 Alpha++ 與 Alpha+ 全球城市。決定這類「全球城市」核心地位的最關鍵指標為何？",
        options: [
          { label: "A", text: "城市行政區內的稻米與小麥總產量" },
          { label: "B", text: "城市內傳統重工業煉鋼廠的煙囪數量" },
          { label: "C", text: "跨國企業總部、國際金融證券市場與高階生產者服務業（法律、會計、顧問、廣告）的全球指揮調度連結強度" },
          { label: "D", text: "城市所處緯度必須位於赤道正上方" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：全球城市（Global City）的衡量標準並非單純人口數或製造量，而是其對全球資本、資訊、金融與跨國供應鏈的控制與協調能力。"
          ],
          conceptBasis: "全球城市（Global City）與高階生產者服務業（APS）。",
          optionAnalysis: {
            A: "錯誤原因：全球城市以三、四級高階服務業為主，非農業產量。",
            B: "錯誤原因：這類城市多已完成去工業化，非重工業基地。",
            C: "正確原因：精準對應跨國總部、國際金融與高階生產者服務業連結。",
            D: "錯誤原因：倫敦、紐約、東京皆位於中緯度溫帶。"
          }
        }
      },
      {
        id: "g2-1-u3-sq8",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科素養",
        stem: "[超綱延伸] 巴黎近年推動「15 分鐘城市（15-Minute City）」都市轉型計畫，主張讓市民從住家出發步行或騎腳踏車 15 分鐘內即可滿足工作、採買、就醫、就學與休憩六大需求。此計畫在空間理念上最主要是為了對抗 20 世紀哪一種都市規劃思維的弊病？",
        options: [
          { label: "A", text: "混合土地使用與高密度步行街區" },
          { label: "B", text: "中世紀古城狹窄巷弄限制汽車進入" },
          { label: "C", text: "大眾運輸導向發展（TOD）" },
          { label: "D", text: "僵化單一機能分區（住商工嚴格隔離）與汽車導向長距離通勤所造成的塞車、碳排與社區疏離" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：20 世紀現代主義都市規劃常將住宅區、商業區、辦公區嚴格分離，迫使市民每日長途開車通勤。",
            "步驟 2：「15 分鐘城市」回歸多核心混合使用與步行單車友善設計，大幅降低通勤時間與交通碳排。"
          ],
          conceptBasis: "15 分鐘城市、混合使用（Mixed-use）與永續都市治理。",
          optionAnalysis: {
            A: "錯誤原因：混合使用與步行街區正是 15 分鐘城市所倡導的目標。",
            B: "錯誤原因：該計畫鼓勵減少私人汽車而非擴大車道。",
            C: "錯誤原因：15 分鐘城市與 TOD 理念相輔相成。",
            D: "正確原因：精準指出對抗僵化機能分區與長途汽車通勤弊病。"
          }
        }
      }
    ],
    "g2-2-u1": [
      {
        id: "g2-2-u1-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "臺灣新竹市與新竹縣竹北市近年人口逆勢成長、出生率高居全台前段，而雲林、嘉義與屏東多數農村鄉鎮則面臨超高齡化與小學併校。此現象最直接反映臺灣哪一項區域發展失衡問題？",
        options: [
          { label: "A", text: "高科技就業機會與高薪產業過度集中於特定北部／科技走廊，引發青壯年人口選擇性遷移" },
          { label: "B", text: "中南部平原氣候已變得完全不適合人類居住" },
          { label: "C", text: "政府法律禁止青壯年居住於中南部縣市" },
          { label: "D", text: "新竹地區完全沒有任何科技工廠與就業機會" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：青壯年遷移高度跟隨高薪就業機會（竹科半導體聚落），並同時帶走生育力。",
            "步驟 2：中南部農業縣市缺乏足夠高薪二、三級就業，導致人口外流與老化加速。"
          ],
          conceptBasis: "臺灣區域產業分布不均與選擇性人口遷移。",
          optionAnalysis: {
            A: "正確原因：準確說明產業聚落磁吸青壯年與生育人口的機制。",
            B: "錯誤原因：中南部氣候溫暖日照充足。",
            C: "錯誤原因：臺灣人民享有完全遷徙自由。",
            D: "錯誤原因：新竹正因竹科高度聚集才吸引年輕工程師定居。"
          }
        }
      },
      {
        id: "g2-2-u1-sq2",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "中國大陸 1980 年代改革開放初期，率先於廣東深圳、珠海、汕頭與福建廈門設立四大「經濟特區」，而非選在內陸省分。選擇此四地作為首批對外開放窗口的最關鍵地理優勢為何？",
        options: [
          { label: "A", text: "四地蘊藏全中國最豐富的石油與煤礦" },
          { label: "B", text: "緊鄰香港、澳門與臺灣，具備僑鄉人脈、外資技術引入與臨海港埠出口之相對位置優勢" },
          { label: "C", text: "四地為中國古代歷代首都所在" },
          { label: "D", text: "四地海拔高達 4000 公尺以上氣候涼爽" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：深圳鄰香港、珠海鄰澳門、廈門隔海望臺灣、汕頭為著名僑鄉。",
            "步驟 2：藉此吸引港臺與華僑資本技術，發展「前店後廠」加工出口模式，帶動珠三角起飛。"
          ],
          conceptBasis: "中國改革開放經濟特區之鄰近港澳臺與僑鄉區位。",
          optionAnalysis: {
            A: "錯誤原因：廣東福建沿海缺乏大型煤鐵與油氣礦。",
            B: "正確原因：鄰近港澳臺、僑鄉資本與沿海出口港為核心優勢。",
            C: "錯誤原因：四地改革開放前僅為漁村或中小型城鎮。",
            D: "錯誤原因：四地均為東南沿海低海拔丘陵平原。"
          }
        }
      },
      {
        id: "g2-2-u1-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "圖表判讀",
        stem: "比較臺、日、韓三地 2024 年人口結構指標：甲地「65 歲以上占 29.3%，總生育率約 1.2」；乙地「65 歲以上占 19.2%，總生育率約 0.72 居全球最低」；丙地「65 歲以上約 19.2% 且將於 2025 年跨過 20% 門檻，總生育率約 0.87」。則甲、乙、丙依序對應何者？",
        options: [
          { label: "A", text: "臺灣、日本、南韓" },
          { label: "B", text: "南韓、臺灣、日本" },
          { label: "C", text: "日本、南韓、臺灣" },
          { label: "D", text: "日本、臺灣、南韓" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：日本老化最早，65 歲以上占比近 30% 居東亞最高（甲）。",
            "步驟 2：南韓總生育率跌至 0.72 左右居全球最低（乙）。",
            "步驟 3：臺灣 2025 年邁入 20% 超高齡社會且生育率約 0.87（丙）。"
          ],
          conceptBasis: "東亞日、韓、臺人口高齡化與超低生育率數據判讀。",
          optionAnalysis: {
            A: "錯誤原因：臺灣高齡占比尚未達 29.3%。",
            B: "錯誤原因：南韓高齡占比低於日本。",
            C: "正確原因：日本 29.3%、南韓生育率 0.72 全球最低、臺灣 2025 破 20% 均吻合。",
            D: "錯誤原因：乙丙兩地生育率特徵對調。"
          }
        }
      },
      {
        id: "g2-2-u1-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "2019 年日本一度對南韓實施高純度氟化氫、光阻劑等三項關鍵半導體化學材料出口管制，立即引發南韓三星與 SK 海力士晶片產線震盪。此事件最直接揭示了東亞高科技產業鏈的何種空間特性？",
        options: [
          { label: "A", text: "南韓已 100% 掌握全球所有半導體上游化學原料" },
          { label: "B", text: "日本已完全退出全球高科技製造領域" },
          { label: "C", text: "半導體製造完全不需要任何化學原料與設備" },
          { label: "D", text: "臺日韓之間高度專業分工與相互依存，日本仍掌握上游關鍵材料與精密設備的隱形壟斷優勢" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：儘管日本在終端消費性電子與記憶體市占衰退，但在上游半導體材料（光阻劑、氟化氫、矽晶圓）與精密設備仍占全球極高市占。",
            "步驟 2：此事件凸顯東亞半導體供應鏈高度跨境互賴，單一上游節點受阻即衝擊下游量產。"
          ],
          conceptBasis: "東亞半導體三角分工與日本上游材料設備護城河。",
          optionAnalysis: {
            A: "錯誤原因：南韓正因高度依賴日本上游材料才受衝擊。",
            B: "錯誤原因：日本上游精密材料與設備實力極強。",
            C: "錯誤原因：先進製程極度仰賴超高純度特用化學品。",
            D: "正確原因：精準指出東亞分工互賴與日本上游材料優勢。"
          }
        }
      },
      {
        id: "g2-2-u1-sq5",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "臺灣中部大甲溪、濁水溪沖積扇的農地早年常見「農地工廠（違章鐵皮工廠）」零星散布於良田之間，引發重金屬廢水污染稻田與農地破碎化。新制《國土計畫法》希望透過哪一項核心原則來根本改善此亂象？",
        options: [
          { label: "A", text: "以「總量管制、適地適性」劃設農業發展地區保護優良農地，並將工業發展集中引導至城鄉發展地區或合法產業園區" },
          { label: "B", text: "全面廢除所有農業發展區，將台灣平原全數改建為重工業廠房" },
          { label: "C", text: "禁止中台灣設立任何機械製造與加工業" },
          { label: "D", text: "將所有合法工廠遷移至中央山脈海拔 3000 公尺高山" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：舊制農地個案變更鬆散導致工廠與農田交錯（農地破碎與污染）。",
            "步驟 2：國土計畫法先框定優良農地（農一）與國土保育區，嚴禁零星侵入，並透過城鄉發展區集中納管輔導工廠。"
          ],
          conceptBasis: "臺灣《國土計畫法》適地適性與農工分離治理。",
          optionAnalysis: {
            A: "正確原因：準確對應農地保護與城鄉產業集中引導原則。",
            B: "錯誤原因：與維護糧食安全與農地總量目標完全相反。",
            C: "錯誤原因：並非禁止製造業，而是引導至合法集中園區。",
            D: "錯誤原因：高山屬國土保育地區，嚴禁工業開發。"
          }
        }
      },
      {
        id: "g2-2-u1-sq6",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "中國大陸「中歐班列」（跨歐亞貨運鐵路）近年由重慶、成都、西安等內陸城市開往德國杜伊斯堡與波蘭，使原本深處內陸的西部城市得以承接筆電與汽車組裝廠。此基礎建設對中國內陸區域發展最直接的地理意義為何？",
        options: [
          { label: "A", text: "讓鐵路運費比海運便宜十倍以上" },
          { label: "B", text: "縮短內陸至歐洲的運輸時間（比海運快、比空運省），將內陸「邊陲劣勢」轉化為陸路門戶，縮小東西發展落差" },
          { label: "C", text: "完全取代上海港與寧波港的所有貨櫃海運量" },
          { label: "D", text: "使重慶與西安變為瀕臨太平洋的深水海港" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：海運耗時約 35~45 天、空運昂貴；中歐班列耗時約 14~18 天、運費介於兩者之間，極適合高單價電子與汽車零組件。",
            "步驟 2：這讓成渝等內陸城市不必繞道東部海港即可直通歐洲，有效吸引產業西進。"
          ],
          conceptBasis: "跨洲鐵路（中歐班列）改善內陸可及性與區域均衡發展。",
          optionAnalysis: {
            A: "錯誤原因：鐵路單位運費仍高於海運，優勢在於時效。",
            B: "正確原因：精準指出時效成本折衷優勢與內陸開放門戶效應。",
            C: "錯誤原因：中歐班列運量遠小於海運，屬互補而非取代。",
            D: "錯誤原因：重慶西安仍為內陸城市。"
          }
        }
      },
      {
        id: "g2-2-u1-sq7",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "南韓「首爾首都圈（首爾、仁川、京畿道）」面積僅占全國約 11.8%，卻集中了全國逾 50% 的人口與七成以上的大型企業總部，形成極端單極結構。相較之下，臺灣西部走廊則呈現「北、中、南三大都會區」並存。造成兩國空間結構差異的重要地理與制度因素為何？",
        options: [
          { label: "A", text: "南韓南部全境為高山冰川無法建城" },
          { label: "B", text: "臺灣北部完全沒有任何商業與行政機關" },
          { label: "C", text: "南韓長期由超級財閥總部與中央集權高度集中首爾，且北韓軍事邊界壓縮北方腹地；臺灣則因西部縱貫平原均勻分布港口、科學園區與高鐵串聯多核心" },
          { label: "D", text: "南韓境內沒有任何高速鐵路與高速公路" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：南韓大型財閥總部、頂尖大學與政經資源極度集中首爾首都圈，使地方年輕人源源不斷湧入。",
            "步驟 2：臺灣雖北部居首，但中部精密機械＋中科、南部高雄港重化＋南科在西部平原形成多節點支撐，分散度高於南韓。"
          ],
          conceptBasis: "南韓首爾單極集中 vs. 臺灣西部多都會軸帶之空間比較。",
          optionAnalysis: {
            A: "錯誤原因：南韓南部釜山、大邱、光州皆為重要都會與平原盆地。",
            B: "錯誤原因：大臺北仍為臺灣政經金融中心。",
            C: "正確原因：從財閥集權、地緣邊界與臺灣西部多點產業走廊完整對比。",
            D: "錯誤原因：南韓 KTX 高鐵網相當發達。"
          }
        }
      },
      {
        id: "g2-2-u1-sq8",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科素養",
        stem: "[超綱延伸] 台積電赴日本九州熊本縣菊陽町設立晶圓廠後，當地地價漲幅高居全日本第一、周邊湧入大量半導體設備商並帶動機場航班增班，但也引發通勤塞車、高薪搶人導致當地傳統餐飲缺工與地下水抽用爭議。此案例最完整體現了經濟地理學中的何種空間效應？",
        options: [
          { label: "A", text: "地方消滅與全面去工業化" },
          { label: "B", text: "農村游耕與熱帶栽培業擴張" },
          { label: "C", text: "零外部性之完全均質發展" },
          { label: "D", text: "「成長極（Growth Pole）」大型核心投資帶動的區域乘數效應與伴隨的擁擠／資源排擠外部性" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：法籍學者佩魯（Perroux）提出「成長極理論」：在落後或地方區域引入具強大產業關聯的核心龍頭企業，能透過前後向關聯帶動地方經濟起飛。",
            "步驟 2：但短期內也會引發基礎設施超載（塞車）、勞動力與房價排擠以及水資源環境衝突。"
          ],
          conceptBasis: "成長極理論（Growth Pole Theory）與跨國直接投資（FDI）之地方正負外部性。",
          optionAnalysis: {
            A: "錯誤原因：熊本因晶圓廠進駐反而逆轉老化衰退，非去工業化。",
            B: "錯誤原因：與熱帶農業無關。",
            C: "錯誤原因：地價飆漲、塞車與地下水爭議皆為顯著外部性。",
            D: "正確原因：完整扣合成長極乘數帶動與短期擁擠排擠外部性。"
          }
        }
      }
    ],
    "g2-2-u2": [
      {
        id: "g2-2-u2-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "新加坡國土面積僅約 730 平方公里，既無礦產也無農地，卻躍居全球最富裕的國家與東南亞航運金融霸主。支撐新加坡繁榮的最核心地理區位優勢為何？",
        options: [
          { label: "A", text: "扼守太平洋與印度洋最短海運航道（麻六甲海峽南端）的十字路口轉運樞紐，搭配自由港、法治與高階金融服務" },
          { label: "B", text: "境內蘊藏東南亞儲量最龐大的油田與鐵礦" },
          { label: "C", text: "擁有全亞洲面積最廣大的溫帶草原畜牧區" },
          { label: "D", text: "以大量出口廉價手工稻米作為主要外匯來源" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：新加坡位處麻六甲海峽南口，為東亞通往南亞、中東與歐洲的必經航運中繼與煉油補給中心。",
            "步驟 2：政府以低稅負、高效率法治與雙語教育吸引跨國區域總部與財富管理資金。"
          ],
          conceptBasis: "新加坡麻六甲航運十字路口與轉口金融樞紐區位。",
          optionAnalysis: {
            A: "正確原因：精準點出麻六甲咽喉轉運位置與自由港金融制度優勢。",
            B: "錯誤原因：新加坡無原油礦產，而是進口原油精煉轉口。",
            C: "錯誤原因：新加坡位處赤道熱帶雨林區且土地狹小。",
            D: "錯誤原因：新加坡糧食逾 90% 仰賴進口。"
          }
        }
      },
      {
        id: "g2-2-u2-sq2",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "越南北部（河內—海防周邊）近年成為三星智慧手機、鴻海與筆電供應鏈的全球重要製造重鎮，出口額大幅飆升。相較於南洋群島其他國家，北越吸引中國華南電子鏈就近延伸的最獨特地理優勢為何？",
        options: [
          { label: "A", text: "北越與歐洲陸地直接接壤" },
          { label: "B", text: "北越緊鄰中國廣西與廣東電子零組件聚落，陸路跨境卡車當日可達，同時享有年輕低薪勞力與歐美關稅協定優勢" },
          { label: "C", text: "北越全年降雪且具備全球最多水力發電廠" },
          { label: "D", text: "越南人口比印度多出兩倍" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：電子組裝高度依賴深圳與珠三角的龐大零組件供應網，北越與中國陸路接壤，零組件跨境運輸極快且成本低。",
            "步驟 2：加上越南簽署歐越自貿協定（EVFTA）與 CPTPP，成為「中國加一」首選。"
          ],
          conceptBasis: "越南北越電子聚落之鄰近中國供應鏈與 FTA 區位優勢。",
          optionAnalysis: {
            A: "錯誤原因：越南位於中南半島東部，未與歐洲接壤。",
            B: "正確原因：陸路緊鄰珠三角零組件庫、年輕勞力與自貿協定為核心。",
            C: "錯誤原因：北越屬熱帶季風氣候，非全年降雪。",
            D: "錯誤原因：越南人口約 1 億，遠少於印度的 14 億。"
          }
        }
      },
      {
        id: "g2-2-u2-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "圖表判讀",
        stem: "印度孟買（西岸）與加爾各答（東岸恆河口）為兩大歷史工業中心，前者長期為棉紡織中心，後者為黃麻紡織中心。造成兩地傳統紡織業原料分化的最主要自然地理原因為何？",
        options: [
          { label: "A", text: "孟買位於高緯度寒帶，加爾各答位於熱帶沙漠" },
          { label: "B", text: "印度政府隨機抽籤分配兩地作物" },
          { label: "C", text: "孟買背靠德干高原西北部火山熔岩黑土（排水佳、降水適中適合棉花）；加爾各答位於恆河三角洲低濕多雨區（極適合喜濕熱的黃麻）" },
          { label: "D", text: "加爾各答全年降水量低於 100 毫米" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：德干高原西北部玄武岩風化黑土（Regur）肥沃保水又處西高止山背風側日照足，盛產棉花，就近供應孟買棉紡業。",
            "步驟 2：恆河—布拉馬普特拉河三角洲地勢低平、雨量極豐，盛產黃麻，造就加爾各答麻紡工業。"
          ],
          conceptBasis: "印度自然條件（地形、土壤、降水）對區域農工分化的影響。",
          optionAnalysis: {
            A: "錯誤原因：兩地皆屬熱帶季風氣候。",
            B: "錯誤原因：農作物分布受自然氣候與土壤強烈制約。",
            C: "正確原因：準確對應德干黑土棉花與恆河三角洲濕熱黃麻。",
            D: "錯誤原因：加爾各答年雨量逾 1,600 mm，極為濕潤。"
          }
        }
      },
      {
        id: "g2-2-u2-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "2023 年底至 2024 年間，葉門胡塞武裝組織在紅海南端「曼德海峽」頻繁襲擊商船，導致馬士基、長榮等全球主要貨櫃航商宣布暫停紅海—蘇伊士航線，全面改道非洲南端好望角。此事件對哪一條國際航線的衝擊最為劇烈？",
        options: [
          { label: "A", text: "橫跨太平洋的東亞—美國西岸航線" },
          { label: "B", text: "橫跨大西洋的歐洲—美國東岸航線" },
          { label: "C", text: "澳洲—紐西蘭塔斯曼海航線" },
          { label: "D", text: "經由蘇伊士運河連接東亞／東南亞與歐洲的亞歐主幹線" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：東亞與東南亞出口至歐洲的貨櫃船幾乎全數經麻六甲 → 印度洋 → 曼德海峽 → 紅海 → 蘇伊士運河 → 地中海。",
            "步驟 2：曼德海峽受阻迫使亞歐航線全面繞道好望角，船期拉長 10~14 天且運力吃緊。"
          ],
          conceptBasis: "全球海運主幹航線與曼德海峽—蘇伊士咽喉戰略地位。",
          optionAnalysis: {
            A: "錯誤原因：東亞至美西橫渡太平洋，不經紅海。",
            B: "錯誤原因：歐美橫渡大西洋，不經紅海。",
            C: "錯誤原因：澳紐位於南太平洋，與紅海無關。",
            D: "正確原因：亞歐貨櫃與油氣海運高度依賴曼德海峽—蘇伊士通道。"
          }
        }
      },
      {
        id: "g2-2-u2-sq5",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "以色列地處西亞半乾燥與沙漠氣候交界，淡水資源極為匱乏，卻成為世界知名的「沙漠農業奇蹟」，出口大量冬季鮮花與甜椒至歐洲。以色列克服缺水限制的兩大核心技術為何？",
        options: [
          { label: "A", text: "電腦精準「滴灌技術」（直達根部省水）與大規模「海水淡化／廢水高比例循環再利用」" },
          { label: "B", text: "大水漫灌淹沒沙漠並大量種植高耗水熱帶水稻" },
          { label: "C", text: "全年依賴人工搬運南極冰山至地中海" },
          { label: "D", text: "完全禁止國民飲用任何自來水" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：以色列發明現代滴灌技術（Drip Irrigation），將水分與養分直接精準滴入植物根部，大幅降低蒸發與滲漏。",
            "步驟 2：同時興建多座大型逆滲透海水淡化廠，且都市生活廢水回收再利用率居全球第一（逾 85% 用於農業灌溉）。"
          ],
          conceptBasis: "以色列乾燥區節水科技（滴灌、海淡、廢水回收）。",
          optionAnalysis: {
            A: "正確原因：滴灌與海淡／廢水再生為以色列水資源奇蹟核心。",
            B: "錯誤原因：大水漫灌會造成嚴重蒸發浪費與土壤鹽鹼化。",
            C: "錯誤原因：搬運南極冰山非現實常規技術。",
            D: "錯誤原因：以色列民生用水充裕穩定。"
          }
        }
      },
      {
        id: "g2-2-u2-sq6",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "沙烏地阿拉伯近年推出「2030 願景（Vision 2030）」，斥資數千億美元興建紅海新能源未來城（NEOM）、開放國際觀光簽證、舉辦國際電競與體育賽事並投資太陽能與綠氫。沙國在石油儲量仍極豐富時便急迫推動轉型，最深層的戰略考量為何？",
        options: [
          { label: "A", text: "沙烏地阿拉伯境內已完全開採不出任何石油" },
          { label: "B", text: "因應全球 2050 淨零碳排與電動車普及導致未來化石燃料需求見頂，並為龐大年輕國民創造非石油就業機會" },
          { label: "C", text: "沙烏地阿拉伯氣候已轉變為溫帶海洋性氣候" },
          { label: "D", text: "為了全面關閉所有國際機場與港口" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：全球能源轉型與淨零減碳意味石油的長期需求與財政紅利終將觸頂衰退。",
            "步驟 2：沙國人口結構極年輕，傳統石油業資本密集但創造就業有限，須靠觀光、科技、綠能與金融服務創造多元就業。"
          ],
          conceptBasis: "西亞產油國後石油時代轉型（沙國 2030 願景）。",
          optionAnalysis: {
            A: "錯誤原因：沙國仍擁有全球第二大已探明石油儲量。",
            B: "正確原因：準確點出全球減碳需求見頂與年輕人口多元就業雙重壓力。",
            C: "錯誤原因：沙國仍為典型熱帶沙漠氣候。",
            D: "錯誤原因：2030 願景反而大幅擴建航空與港口以對接全球。"
          }
        }
      },
      {
        id: "g2-2-u2-sq7",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "比較印度與中國的經濟發展路徑：中國透過大規模基礎建設成為「世界工廠（製造業強項）」，印度則跳過傳統重製造階段，優先在「資訊軟體與服務業」崛起，但近年推行「印度製造（Make in India）」卻仍面臨挑戰。下列何者最可能是印度製造業擴張較慢的結構性瓶頸？",
        options: [
          { label: "A", text: "印度人口過於稀少且老化程度比日本嚴重" },
          { label: "B", text: "印度完全沒有任何海岸線與港口" },
          { label: "C", text: "全國電力公路港口等基礎建設仍不均衡、各邦稅制法規繁雜、基礎教育與女性勞動參與率偏低" },
          { label: "D", text: "印度禁止任何跨國科技公司在境內設廠" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：印度雖擁有人口紅利與頂尖理工菁英（撐起 IT 業），但大規模製造業需要穩定電力、高效物流港鐵、統一市場法規以及大量受過基礎教育的基層熟練勞工（含女性勞動力）。",
            "步驟 2：印度正透過擴建高鐵港口、統一消費稅（GST）與生產連結激勵（PLI）逐步突破上述瓶頸。"
          ],
          conceptBasis: "印度經濟結構（強服務／弱製造）與基礎設施、人力資本瓶頸。",
          optionAnalysis: {
            A: "錯誤原因：印度為全球人口第一大國且中位年齡不到 30 歲。",
            B: "錯誤原因：印度半島三面環印度洋，海岸線極長。",
            C: "正確原因：精準點出基建落差、法規分散與基層人力／女性勞參率瓶頸。",
            D: "錯誤原因：印度積極以 PLI 補貼吸引蘋果、鴻海與半導體廠赴印投資。"
          }
        }
      },
      {
        id: "g2-2-u2-sq8",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科素養",
        stem: "[超綱延伸] 東南亞近年成為全球「數位游牧（Digital Nomads）」與跨國電商成長最快的區域之一（如峇里島、清邁、胡志明市），同時印尼與馬來西亞卻飽受「泥炭地開墾種植油棕」引發的跨國霾害困擾。此對比最能反映東南亞當代面臨何種發展張力？",
        options: [
          { label: "A", text: "東南亞已全面停止所有農林業與開墾活動" },
          { label: "B", text: "東南亞已完全退出全球網路與觀光市場" },
          { label: "C", text: "跨國霾害只會停留在單一村莊內部絕不跨越國界" },
          { label: "D", text: "數位服務與觀光轉型加速的同時，傳統熱帶栽培業擴張所造成的跨國生態外部性（焚林霾害、碳排）仍亟待區域環境治理協調" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：印尼蘇門答臘與加里曼丹常以放火焚燒泥炭林清地種植油棕，乾季西南風將濃煙吹向新加坡與馬來西亞造成嚴重跨國空氣污染與巨量碳排。",
            "步驟 2：凸顯經濟快速成長與跨國環境外部性治理之間的張力。"
          ],
          conceptBasis: "東南亞油棕擴張、泥炭地焚林跨國霾害與區域環境治理。",
          optionAnalysis: {
            A: "錯誤原因：印尼與馬來西亞仍為全球最大棕櫚油出口國。",
            B: "錯誤原因：東南亞為全球觀光與數位經濟熱區。",
            C: "錯誤原因：季風環流會將霾害吹越海峽影響鄰國新加坡與馬來西亞。",
            D: "正確原因：完整點出新興轉型與傳統農墾跨國生態外部性的治理課題。"
          }
        }
      }
    ],
    "g2-2-u3": [
      {
        id: "g2-2-u3-sq1",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "歐盟（EU）內部實現商品、資本、服務與人員自由流通，但自 2010 年代以來先後遭遇歐債危機、難民潮、英國脫歐（Brexit）與俄烏戰爭能源危機。英國於 2016 年公投決定脫歐，下列何者為當時支持脫歐派最主要的訴求之一？",
        options: [
          { label: "A", text: "取回邊境移民管制權、司法與立法主權，並減少對歐盟中央預算的財政分攤" },
          { label: "B", text: "希望立即改用歐元取代英鎊" },
          { label: "C", text: "希望加入非洲聯盟並遷移首都至開羅" },
          { label: "D", text: "英國原本就是歐元區與申根區創始國，不滿英鎊被廢除" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：英國脫歐派核心訴求為「奪回控制權（Take Back Control）」——包含邊境移民管制、獨立簽署貿易協定與不再受歐盟法規與預算分攤約束。"
          ],
          conceptBasis: "歐盟區域統合之「國家主權讓渡 vs. 經濟統合效益」張力與英國脫歐。",
          optionAnalysis: {
            A: "正確原因：準確對應移民管制、主權自主與預算分攤訴求。",
            B: "錯誤原因：英國長期堅持保留英鎊，反對改用歐元。",
            C: "錯誤原因：敘述完全不符事實。",
            D: "錯誤原因：英國從未加入歐元區與申根區。"
          }
        }
      },
      {
        id: "g2-2-u3-sq2",
        questionType: "literacy",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "美國加州矽谷（Silicon Valley）原為果園農業區，戰後卻發展為全球資訊科技與人工智慧創新心臟。下列何者最「不是」促成矽谷高科技聚落崛起的核心要素？",
        options: [
          { label: "A", text: "史丹佛大學與柏克萊等頂尖研究型大學的人才與產學創業生態" },
          { label: "B", text: "當地蘊藏全美最大儲量的露天煤礦與鐵礦" },
          { label: "C", text: "充沛的風險投資（VC）資本與鼓勵創新容忍失敗的創業文化" },
          { label: "D", text: "地中海型氣候溫暖晴朗、宜居環境吸引全球頂尖工程師移入" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：高科技軟體與半導體設計屬「技術與知識導向」，核心為頂尖大學、創投資本、專業人才網絡與宜居氣候，與煤鐵礦藏完全無關。"
          ],
          conceptBasis: "高科技產業聚落（矽谷）區位因子。",
          optionAnalysis: {
            A: "錯誤原因：史丹佛研究園區是矽谷誕生的核心搖籃。",
            B: "正確原因（本題選非）：矽谷非重工業區，不依賴煤鐵礦藏。",
            C: "錯誤原因：沙丘路（Sand Hill Road）創投資本是矽谷關鍵推手。",
            D: "錯誤原因：北加州地中海型氣候吸引全球人才聚居。"
          }
        }
      },
      {
        id: "g2-2-u3-sq3",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "圖表判讀",
        stem: "觀察美國 1980~2020 年人口普查國會眾議員席次（依各州人口比例重劃）變動：紐約州、密西根州、俄亥俄州與賓州席次持續減少；德州、佛羅里達州、亞利桑那州與加州席次則大幅增加。此政治席次消長直接印證了美國哪一項空間地理趨勢？",
        options: [
          { label: "A", text: "人口由南部大規模北遷回五大湖重工業區" },
          { label: "B", text: "美國總人口在過去四十年間減少了一半" },
          { label: "C", text: "人口與經濟重心持續由東北「鐵鏽帶」向南部與西南部「陽光帶」轉移" },
          { label: "D", text: "美國取消了所有中西部的州政府行政區劃" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：密西根（底特律）、俄亥俄、賓州（匹茲堡）與紐約州屬東北／五大湖傳統工業區（鐵鏽帶），人口比重下降。",
            "步驟 2：德州、佛州、亞利桑那與加州屬陽光帶，受惠新興科技、低稅與退休移入，人口與政治席次同步攀升。"
          ],
          conceptBasis: "美國人口遷移（鐵鏽帶 → 陽光帶）對政治地理席次的影響。",
          optionAnalysis: {
            A: "錯誤原因：遷移方向是由北向南、向西，而非向北。",
            B: "錯誤原因：美國總人口持續成長至逾 3.3 億。",
            C: "正確原因：州別席次消長完美印證鐵鏽帶衰退與陽光帶崛起。",
            D: "錯誤原因：美國 50 州行政區劃並未取消。"
          }
        }
      },
      {
        id: "g2-2-u3-sq4",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "墨西哥北部與美國接壤的邊境城市（如華雷斯城、蒂華納、蒙特雷）聚集了數千家「客戶加工廠（Maquiladora）」，近年在美墨加協定（USMCA）與「近岸外包（Nearshoring）」浪潮下，連中國與臺灣電動車及伺服器大廠也紛紛進駐。此邊境工業走廊的核心區位優勢為何？",
        options: [
          { label: "A", text: "完全禁止將任何產品出口至美國市場" },
          { label: "B", text: "墨西哥北部為全球降雨量最高的熱帶雨林區" },
          { label: "C", text: "當地薪資比美國矽谷高出三倍以上" },
          { label: "D", text: "緊鄰全球最大消費市場美國（免關稅陸路直達），同時享有墨西哥相對低廉的熟練製造工資" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：USMCA（原北美自貿協定 NAFTA）給予符合原產地規則的墨西哥製產品輸美免關稅待遇。",
            "步驟 2：墨西哥北部卡車數小時即可進入德州與加州，兼具近岸時效、避開對中關稅與較低工資優勢。"
          ],
          conceptBasis: "美墨邊境加工區（Maquiladora）、USMCA 與近岸外包（Nearshoring）。",
          optionAnalysis: {
            A: "錯誤原因：邊境加工廠正是以出口美國為核心目的。",
            B: "錯誤原因：墨西哥北部為乾燥沙漠與半乾燥高原。",
            C: "錯誤原因：墨西哥製造業工資遠低於美國。",
            D: "正確原因：準確指出 USMCA 免關稅、陸路緊鄰美國市場與較低工資。"
          }
        }
      },
      {
        id: "g2-2-u3-sq5",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "區域案例",
        stem: "非洲大陸 54 國於 2021 年正式啟動「非洲大陸自由貿易區（AfCFTA）」，計畫逐步取消區內 90% 商品關稅並推動跨國鐵公路網建設。此舉最主要是為了扭轉漠南非洲自殖民時代以來哪一項結構困境？",
        options: [
          { label: "A", text: "非洲各國彼此貿易占比過低（不到 15%）、過度依賴向區外出口初級原物料與進口工業品的殖民依附格局" },
          { label: "B", text: "非洲各國之間早已全面使用單一貨幣且內部貿易占 90%" },
          { label: "C", text: "非洲人口已全面停止成長且急劇萎縮" },
          { label: "D", text: "非洲決定全面斷絕與世界其他各洲的貿易往來" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "步驟 1：受殖民邊界分割與樹枝狀交通影響，非洲各國長期各自向歐美亞出口農礦，鄰國間貿易比重遠低於歐洲（~68%）與亞洲（~58%）。",
            "步驟 2：AfCFTA 旨在整合超過 14 億人口的單一大市場，促進非洲內部工業化與區域價值鏈形成。"
          ],
          conceptBasis: "非洲大陸自由貿易區（AfCFTA）與突破殖民單一經濟格局。",
          optionAnalysis: {
            A: "正確原因：精準指出區內貿易極低與區外初級依附的殖民結構問題。",
            B: "錯誤原因：非洲尚未統一貨幣，且區內貿易占比為各大洲最低。",
            C: "錯誤原因：非洲是目前全球人口成長最快、最年輕的大洲。",
            D: "錯誤原因：自貿區是強化區內整合以提升議價力，非斷絕外部貿易。"
          }
        }
      },
      {
        id: "g2-2-u3-sq6",
        questionType: "literacy",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "學測素養",
        stem: "比較南美洲安地斯山脈兩側同緯度地區的農業景觀：智利中部沿海（約南緯 33°~37°）以葡萄園、橄欖與優質葡萄酒外銷著稱；同緯度東側阿根廷拉布拉他河口「彭巴草原（Pampas）」則以大規模肉牛牧場與小麥出口聞名。造成兩地農業顯著差異的主因為何？",
        options: [
          { label: "A", text: "安地斯山脈阻擋了所有太陽光照至阿根廷" },
          { label: "B", text: "彭巴草原海拔超過 5000 公尺終年冰封" },
          { label: "C", text: "智利中部全年高溫多雨屬熱帶雨林氣候" },
          { label: "D", text: "智利中部為副熱帶夏乾冬雨的地中海型氣候，適合耐旱深根果樹；彭巴草原為廣闊溫帶濕潤草原，適合大面積牧草放牧與穀物栽培" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "步驟 1：智利中部屬南半球地中海型氣候（夏乾多日照、冬濕溫和），極適合釀酒葡萄、櫻桃與橄欖（且與北半球季節相反，冬季銷往歐美亞洲賣高價）。",
            "步驟 2：阿根廷彭巴草原地勢平坦肥沃、雨量適中，發展商業肉牛放牧與小麥／黃豆出口。"
          ],
          conceptBasis: "南美洲地中海型氣候園藝農業（智利）vs. 彭巴草原農牧業（阿根廷）。",
          optionAnalysis: {
            A: "錯誤原因：敘述不合自然地理事實。",
            B: "錯誤原因：彭巴草原為低平沖積平原。",
            C: "錯誤原因：智利中部為夏乾冬雨地中海型氣候，非熱帶雨林。",
            D: "正確原因：準確對應地中海型氣候果樹園藝與溫帶草原農牧。"
          }
        }
      },
      {
        id: "g2-2-u3-sq7",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: false,
        sourceTag: "分科素養",
        stem: "近年中南美洲的玻利維亞、阿根廷與智利交界高原形成「鋰三角（Lithium Triangle）」，蘊藏全球逾半鹽湖鋰礦資源（電動車電池核心原料）。當地政府紛紛收緊外資採礦條件並要求在當地設精煉廠，同時當地原住民族則抗議鹽湖抽滷水耗盡乾燥高原地下水。此議題最直接呈現哪兩項地理衝突？",
        options: [
          { label: "A", text: "寒帶冰原融化與北極航道開通衝突" },
          { label: "B", text: "全球綠能轉型對關鍵礦產的龐大需求，與開發中產地「資源主權利益分配」及「脆弱高原生態水資源正義」的衝突" },
          { label: "C", text: "歐洲中世紀封建領主與農奴的土地衝突" },
          { label: "D", text: "熱帶雨林游耕與溫室花卉種植的衝突" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "步驟 1：全球電動車減碳轉型極度仰賴鋰、鈷、銅等關鍵礦物，引發新一輪「綠色礦產爭奪戰」。",
            "步驟 2：鹽湖提鋰需抽取大量地下滷水自然蒸發，在極乾燥的安地斯高原嚴重威脅原住民牧民與紅鶴濕地生態，凸顯「能源轉型中的環境正義」課題。"
          ],
          conceptBasis: "拉美鋰三角、資源民族主義與綠色能源轉型下的環境正義。",
          optionAnalysis: {
            A: "錯誤原因：鋰三角位於南美安地斯乾燥高原，非北極。",
            B: "正確原因：精準點出全球綠能礦產需求、資源主權與原住民水資源生態正義衝突。",
            C: "錯誤原因：與現代拉美鋰礦無關。",
            D: "錯誤原因：安地斯高原鹽湖屬高寒乾燥區，非熱帶雨林。"
          }
        }
      },
      {
        id: "g2-2-u3-sq8",
        questionType: "literacy",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "[超綱延伸] 分科素養",
        stem: "[超綱延伸] 德國魯爾工業區（Ruhr）昔日以煤礦與鋼鐵污染聞名，1960 年代礦竭衰退後，並未全數拆除舊廠房，而是透過「IBA 國際建築展」將廢棄高爐、焦化廠與礦坑改造為世界文化遺產（關稅同盟煤礦工業區）、工業景觀公園、設計學院與綠能科技園區。此種轉型策略在區域地理上稱為何？",
        options: [
          { label: "A", text: "單純恢復大規模露天煤礦開採" },
          { label: "B", text: "全面棄城並將居民強制遷往南半球" },
          { label: "C", text: "「工業遺產活化（Industrial Heritage）」結合生態修復與文創知識經濟的老工業區再生模式" },
          { label: "D", text: "過度都市化與貧民窟擴張模式" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "步驟 1：魯爾區再生不採破壞性夷平，而是保留工業歷史地標轉化為文化觀光與設計創意空間（工業遺產活化），同時治理埃姆舍河水質並導入大學與環保科技。",
            "步驟 2：成為全球鐵鏽帶老工業區成功轉型的經典教材。"
          ],
          conceptBasis: "德國魯爾區去工業化再生與工業遺產活化（Industrial Heritage）。",
          optionAnalysis: {
            A: "錯誤原因：德國已於 2018 年關閉魯爾區最後一座硬煤礦場。",
            B: "錯誤原因：魯爾區仍為德國人口最稠密的都會帶之一。",
            C: "正確原因：完整對應工業遺產保存活化、生態修復與知識文創轉型。",
            D: "錯誤原因：魯爾區屬成熟已開發區之產業再生，非過度都市化。"
          }
        }
      }
    ]
  };

  var generators = [
    // ================= g2-1-u1 (3 generators) =================
    {
      templateId: "g2-1-u1-gen1",
      unitId: "g2-1-u1",
      difficulty: "basic",
      isExtended: false,
      title: "邱念圈單位面積淨地租計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var crops = ["高麗菜", "鮮乳酪農", "溫室番茄", "小麥穀物", "馬鈴薯"];
        var EList = [4, 5, 6, 8, 10];
        var marginList = [30, 36, 40, 45, 50, 60]; // p - a
        var fList = [2, 3, 4];
        var kList = [4, 5, 6, 7, 8];

        var crop = crops[(v + s) % crops.length];
        var E = EList[(v + s * 2) % EList.length];
        var margin = marginList[(v * 2 + s) % marginList.length];
        var a = 20 + ((v + s) % 5) * 5;
        var p = a + margin;
        var f = fList[(v + s) % fList.length];
        var k = kList[(v * 3 + s) % kList.length];

        var gross = E * margin;
        var transport = E * f * k;
        var rent = gross - transport;
        // Guarantee rent > 0 and distractors strictly distinct
        if (rent <= 20) {
          p = a + margin + 30;
          margin = p - a;
          gross = E * margin;
          rent = gross - transport;
        }
        var dNoTrans = gross; // forgot transport
        var dAddTrans = gross + transport; // added transport instead of subtract
        var dNoE = margin - f * k; // forgot to multiply by E

        return assembleQuestion({
          templateId: "g2-1-u1-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 0,
          stem:
            "依邱念圈地租公式 R ＝ E(p − a) − Efk，某農戶在距離中心市場 k ＝ " +
            k +
            " 公里處種植" +
            crop +
            "，每公頃產量 E ＝ " +
            E +
            " 公噸，市場單價 p ＝ " +
            p +
            " 元/噸，生產成本 a ＝ " +
            a +
            " 元/噸，運費率 f ＝ " +
            f +
            " 元/(噸·公里)。則該處每公頃淨地租 R 為多少元？",
          correct: {
            text: fmt(rent, 0) + " 元",
            reason:
              "R ＝ " + E + " × (" + p + " − " + a + ") − " + E + " × " + f + " × " + k + " ＝ " + gross + " − " + transport + " ＝ " + rent + " 元。"
          },
          distractors: [
            {
              text: fmt(dNoTrans, 0) + " 元",
              reason: "僅計算市場處淨收益 E(p − a) ＝ " + gross + " 元，忘記扣除運費總額 Efk ＝ " + transport + " 元。"
            },
            {
              text: fmt(dAddTrans, 0) + " 元",
              reason: "誤將運費總額加上收益而非減去，算出 " + gross + " ＋ " + transport + " ＝ " + dAddTrans + " 元。"
            },
            {
              text: fmt(dNoE, 0) + " 元",
              reason: "僅計算每公噸淨收益 (p − a − fk) ＝ " + dNoE + " 元，忘記乘以每公頃產量 E ＝ " + E + " 公噸。"
            }
          ],
          steps: [
            "步驟 1：計算每公噸毛利 p − a ＝ " + p + " − " + a + " ＝ " + margin + " 元/噸，乘上產量 E ＝ " + E + " 得市場處淨收益 " + gross + " 元。",
            "步驟 2：計算總運費 Efk ＝ " + E + " × " + f + " × " + k + " ＝ " + transport + " 元。",
            "步驟 3：淨地租 R ＝ " + gross + " − " + transport + " ＝ " + rent + " 元。"
          ],
          conceptBasis: "邱念圈地租公式 R ＝ E(p − a) − Efk（每公頃淨收益減總運費）。"
        });
      }
    },
    {
      templateId: "g2-1-u1-gen2",
      unitId: "g2-1-u1",
      difficulty: "standard",
      isExtended: false,
      title: "邱念圈雙作物競租交點距離推算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var dStars = [5, 6, 8, 10, 12, 15, 16, 20];
        var slopeDiffs = [4, 5, 6, 8, 10];
        var tBs = [2, 3, 4, 5];

        var dStar = dStars[(v + s * 3) % dStars.length];
        var diffSlope = slopeDiffs[(v * 2 + s) % slopeDiffs.length];
        var tB = tBs[(v + s) % tBs.length];
        var tA = tB + diffSlope;
        var R0B = (tB + 2) * dStar + 40;
        var R0A = R0B + diffSlope * dStar;

        var dWrongSum = (R0A - R0B) / (tA + tB);
        var dZeroA = R0A / tA;
        var dWrongAdd = dStar + 4;
        if (Math.abs(dZeroA - dStar) < 0.2 || Math.abs(dZeroA - dWrongAdd) < 0.2) {
          dWrongAdd = dStar + 7;
        }

        return assembleQuestion({
          templateId: "g2-1-u1-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 1,
          stem:
            "在邱念孤立國均質平原上，作物甲（蔬菜）的地租線為 R甲(k) ＝ " +
            R0A +
            " − " +
            tA +
            "k，作物乙（穀物）的地租線為 R乙(k) ＝ " +
            R0B +
            " − " +
            tB +
            "k（k 為距市場公里數）。則由種植作物甲轉換為作物乙的競租交點距離 k* 為多少公里？",
          correct: {
            text: fmt(dStar, 1) + " 公里",
            reason:
              "令 " + R0A + " − " + tA + "k ＝ " + R0B + " − " + tB + "k，解得 (" + tA + " − " + tB + ")k ＝ " + (R0A - R0B) + "，k* ＝ " + fmt(dStar, 1) + " 公里。"
          },
          distractors: [
            {
              text: fmt(dWrongSum, 1) + " 公里",
              reason: "移項計算斜率差時誤將兩斜率相加（" + tA + " ＋ " + tB + " ＝ " + (tA + tB) + "），而非相減。"
            },
            {
              text: fmt(dZeroA, 1) + " 公里",
              reason: "此為作物甲地租降為 0 的最遠種植界線（" + R0A + " ÷ " + tA + "），而非甲乙競租轉換點。"
            },
            {
              text: fmt(dWrongAdd, 1) + " 公里",
              reason: "代入 k ＝ " + fmt(dWrongAdd, 1) + " 時，作物乙地租已顯著高於作物甲，非兩線交點。"
            }
          ],
          steps: [
            "步驟 1：競租轉換邊界即兩作物淨地租相等處：R甲(k*) ＝ R乙(k*)。",
            "步驟 2：列式 " + R0A + " − " + tA + "k* ＝ " + R0B + " − " + tB + "k*，移項得 " + diffSlope + "k* ＝ " + (R0A - R0B) + "。",
            "步驟 3：解得 k* ＝ " + (R0A - R0B) + " ÷ " + diffSlope + " ＝ " + fmt(dStar, 1) + " 公里（小於此距離種甲，大於此距離種乙）。"
          ],
          conceptBasis: "邱念圈競租直線交點 k* ＝ (R₀甲 − R₀乙) ÷ (t甲 − t乙)。"
        });
      }
    },
    {
      templateId: "g2-1-u1-gen3",
      unitId: "g2-1-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 糧食自給率與進口依賴度計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var prodList = [300, 360, 420, 480, 540, 600, 660, 720];
        var impList = [600, 720, 840, 900, 1080];
        var expList = [60, 80, 100, 120];

        var prod = prodList[(v + s * 3) % prodList.length];
        var imp = impList[(v * 2 + s) % impList.length];
        var exp = expList[(v + s) % expList.length];
        var totalSupply = prod + imp - exp;
        var ssr = (prod / totalSupply) * 100;

        var dNoExp = (prod / (prod + imp)) * 100;
        var dAddExp = (prod / (prod + imp + exp)) * 100;
        var dImpDep = ((imp - exp) / totalSupply) * 100;
        if (Math.abs(dImpDep - ssr) < 1.5) {
          dImpDep = (imp / totalSupply) * 100;
        }

        return assembleQuestion({
          templateId: "g2-1-u1-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 2,
          stem:
            "[超綱延伸] 某島國年度綜合糧食統計（以等值千噸計）：國內生產量為 " +
            prod +
            " 千噸、進口量為 " +
            imp +
            " 千噸、出口量為 " +
            exp +
            " 千噸（假設庫存變動為 0）。依 FAO 定義，該國當年度糧食自給率（SSR ＝ 國內生產量 ÷ 國內總供給量 × 100%）最接近下列何者？",
          correct: {
            text: fmtFixed(ssr, 1) + "%",
            reason:
              "國內總供給量 ＝ " + prod + " ＋ " + imp + " − " + exp + " ＝ " + totalSupply + " 千噸；自給率 ＝ (" + prod + " ÷ " + totalSupply + ") × 100% ≈ " + fmtFixed(ssr, 1) + "%。"
          },
          distractors: [
            {
              text: fmtFixed(dNoExp, 1) + "%",
              reason: "計算總供給量時忘記扣除出口量（" + exp + " 千噸），導致分母偏大、自給率低估。"
            },
            {
              text: fmtFixed(dAddExp, 1) + "%",
              reason: "誤將出口量加上總供給量而非減去，算出分母為 " + (prod + imp + exp) + " 千噸。"
            },
            {
              text: fmtFixed(dImpDep, 1) + "%",
              reason: "誤將淨進口量或進口量當作分子，算出的其實是進口依賴度而非自給率。"
            }
          ],
          steps: [
            "步驟 1：計算國內總供給量 ＝ 國內生產量 ＋ 進口量 − 出口量 ＝ " + prod + " ＋ " + imp + " − " + exp + " ＝ " + totalSupply + " 千噸。",
            "步驟 2：計算糧食自給率 ＝ (" + prod + " ÷ " + totalSupply + ") × 100% ≈ " + fmtFixed(ssr, 1) + "%。"
          ],
          conceptBasis: "FAO 糧食自給率公式 SSR ＝ 國內生產量 ÷ (生產 ＋ 進口 − 出口) × 100%。"
        });
      }
    },

    // ================= g2-1-u2 (3 generators) =================
    {
      templateId: "g2-1-u2-gen1",
      unitId: "g2-1-u2",
      difficulty: "basic",
      isExtended: false,
      title: "韋伯原料指數（MI）與區位導向判定",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var scenarios = [
          { name: "蔗糖精煉廠", raw: 80, ub: 0, fin: 10, orient: "原料導向" },
          { name: "水泥鍛燒廠", raw: 160, ub: 0, fin: 100, orient: "原料導向" },
          { name: "銅礦冶煉廠", raw: 50, ub: 0, fin: 10, orient: "原料導向" },
          { name: "瓶裝汽水廠", raw: 20, ub: 80, fin: 100, orient: "市場導向" },
          { name: "啤酒釀造廠", raw: 25, ub: 75, fin: 100, orient: "市場導向" },
          { name: "罐裝茶飲廠", raw: 15, ub: 85, fin: 100, orient: "市場導向" }
        ];
        var sc = scenarios[(v + s * 2) % scenarios.length];
        var scale = 1 + ((v + s) % 4);
        var rawW = sc.raw * scale;
        var ubW = sc.ub * scale;
        var finW = sc.fin * scale;
        var mi = rawW / finW;
        var invMi = finW / rawW;
        var wrongOrient = sc.orient === "原料導向" ? "市場導向" : "原料導向";

        var stemExtra =
          ubW > 0
            ? "，並就地加入遍在原料（自來水）" + ubW + " 公噸，"
            : "（不需遍在原料），";

        return assembleQuestion({
          templateId: "g2-1-u2-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 3,
          stem:
            "某" +
            sc.name +
            "投入限地原料 " +
            rawW +
            " 公噸" +
            stemExtra +
            "最終產出成品 " +
            finW +
            " 公噸。依韋伯工業區位論，其原料指數（MI）與最適區位導向分別為何？",
          correct: {
            text: "MI ＝ " + fmt(mi, 2) + "，" + sc.orient,
            reason:
              "MI ＝ 限地原料重 ÷ 成品重 ＝ " + rawW + " ÷ " + finW + " ＝ " + fmt(mi, 2) + "，" + (mi > 1 ? "大於 1 屬失重原料導向。" : "小於 1 屬增重市場導向。")
          },
          distractors: [
            {
              text: "MI ＝ " + fmt(mi, 2) + "，" + wrongOrient,
              reason: "MI 數值計算正確，但區位導向判斷相反（MI ＞ 1 為原料導向、MI ＜ 1 為市場導向）。"
            },
            {
              text: "MI ＝ " + fmt(invMi, 2) + "，" + wrongOrient,
              reason: "公式分子與分母倒置，誤以成品重除以限地原料重。"
            },
            {
              text: "MI ＝ 1.00，自由區位",
              reason: "僅限地原料與成品等重（純原料無增失重）時 MI 才等於 1。"
            }
          ],
          steps: [
            "步驟 1：韋伯原料指數僅計「限地原料」（遍在原料如自來水不計入分子）。",
            "步驟 2：MI ＝ " + rawW + " ÷ " + finW + " ＝ " + fmt(mi, 2) + "。",
            "步驟 3：因 MI " + (mi > 1 ? "＞ 1（失重）" : "＜ 1（增重）") + "，故應選址於" + sc.orient + "。"
          ],
          conceptBasis: "韋伯原料指數 MI ＝ 限地原料重量 ÷ 成品重量（遍在原料不計入分子）。"
        });
      }
    },
    {
      templateId: "g2-1-u2-gen2",
      unitId: "g2-1-u2",
      difficulty: "standard",
      isExtended: false,
      title: "韋伯最省總運費設廠點比較（原料／市場／中點）",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var distList = [100, 120, 150, 200];
        var D = distList[(v + s) % distList.length];
        var mode = (v + s) % 2; // 0: raw-oriented wins, 1: market-oriented wins
        var wRaw = mode === 0 ? 4 + (v % 3) : 2;
        var wFin = mode === 0 ? 2 : 4 + (v % 3);
        var rRaw = 2 + ((v + s) % 2); // rate per ton-km for raw
        var rFin = mode === 0 ? rRaw : rRaw + 1;

        var costAtRaw = wFin * rFin * D;
        var costAtMkt = wRaw * rRaw * D;
        var costAtMid = (wRaw * rRaw + wFin * rFin) * (D / 2);
        var bestCost = Math.min(costAtRaw, costAtMkt);
        var bestLoc = costAtRaw < costAtMkt ? "設於原料地" : "設於市場地";
        var worstLoc = costAtRaw < costAtMkt ? "設於市場地" : "設於原料地";
        var worstCost = Math.max(costAtRaw, costAtMkt);

        return assembleQuestion({
          templateId: "g2-1-u2-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 4,
          stem:
            "某工廠唯一原料地 M 與市場地 C 相距 " +
            D +
            " 公里。每生產一批成品需限地原料 " +
            wRaw +
            " 噸（運費率 " +
            rRaw +
            " 元/噸·公里），產出成品 " +
            wFin +
            " 噸（運費率 " +
            rFin +
            " 元/噸·公里）。若僅考量運輸成本極小化，最適設廠位置與該批最低總運費為何？",
          correct: {
            text: bestLoc + "，總運費 " + fmt(bestCost, 0) + " 元",
            reason:
              "設於原料地總運費 ＝ " + costAtRaw + " 元；設於市場地總運費 ＝ " + costAtMkt + " 元；設於中點 ＝ " + costAtMid + " 元，以" + bestLoc + "最省。"
          },
          distractors: [
            {
              text: worstLoc + "，總運費 " + fmt(worstCost, 0) + " 元",
              reason: "此方案總運費為 " + worstCost + " 元，明顯高於最佳設廠點的 " + bestCost + " 元。"
            },
            {
              text: "設於兩地中點，總運費 " + fmt(costAtMid, 0) + " 元",
              reason: "單軸線性運費下，中點總運費恆為兩端點平均值（" + costAtMid + " 元），必高於較低端點。"
            },
            {
              text: bestLoc + "，總運費 " + fmt(bestCost + 200, 0) + " 元",
              reason: "設廠位置判斷正確，但總運費計算錯誤（正確應為 " + bestCost + " 元）。"
            }
          ],
          steps: [
            "步驟 1：設於原料地 M（僅運成品）：運費 ＝ " + wFin + " × " + rFin + " × " + D + " ＝ " + costAtRaw + " 元。",
            "步驟 2：設於市場地 C（僅運原料）：運費 ＝ " + wRaw + " × " + rRaw + " × " + D + " ＝ " + costAtMkt + " 元。",
            "步驟 3：設於中點：運費 ＝ (" + costAtRaw + " ＋ " + costAtMkt + ") ÷ 2 ＝ " + costAtMid + " 元。比較三者得" + bestLoc + "最省（" + bestCost + " 元）。"
          ],
          conceptBasis: "韋伯線性運費極小化：比較 w原料·r原料 與 w成品·r成品，運費權重較大者拉力較強。"
        });
      }
    },
    {
      templateId: "g2-1-u2-gen3",
      unitId: "g2-1-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 韋伯等運費線與廉價勞工區位偏移計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var transP = 80 + ((v + s) % 5) * 15;
        var laborP = 300 + ((v * 2 + s) % 4) * 30;
        var saveLabor = 50 + ((v + s * 2) % 4) * 15;
        var shouldMove = (v + s) % 2 === 0;
        var addTrans = shouldMove ? saveLabor - (10 + (v % 3) * 5) : saveLabor + (10 + (v % 3) * 5);

        var transL = transP + addTrans;
        var laborL = laborP - saveLabor;
        var netDiff = Math.abs(saveLabor - addTrans);

        var ansText = shouldMove
          ? "應移往 L 地，淨節省 " + netDiff + " 萬元（L 位於臨界等運費線內側）"
          : "應留在 P 地，若移往 L 反多花 " + netDiff + " 萬元（L 位於臨界等運費線外側）";

        var dFlip = shouldMove
          ? "應留在 P 地，因運費增加 " + addTrans + " 萬元必虧損"
          : "應移往 L 地，因勞力成本節省了 " + saveLabor + " 萬元";
        var dWrongPos = shouldMove
          ? "應移往 L 地，淨節省 " + netDiff + " 萬元（L 位於臨界等運費線外側）"
          : "應留在 P 地，若移往 L 反多花 " + netDiff + " 萬元（L 位於臨界等運費線內側）";
        var dWrongSum =
          "兩地總成本相差 " + (saveLabor + addTrans) + " 萬元，故無差別";

        return assembleQuestion({
          templateId: "g2-1-u2-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 5,
          stem:
            "[超綱延伸] 依韋伯等運費線理論，某鞋廠設於最小運費點 P 時，年運費 " +
            transP +
            " 萬元、年薪資 " +
            laborP +
            " 萬元；若遷至廉價勞工地 L，年運費增為 " +
            transL +
            " 萬元，年薪資降為 " +
            laborL +
            " 萬元。則該廠最適區位決策與 L 點相對臨界等運費線的位置為何？",
          correct: {
            text: ansText,
            reason:
              "運費增加 ΔC ＝ " + addTrans + " 萬元，薪資節省 ΔS ＝ " + saveLabor + " 萬元；" + (shouldMove ? "ΔC ＜ ΔS，淨省 " + netDiff + " 萬元，L 在臨界線內側應遷移。" : "ΔC ＞ ΔS，反增成本 " + netDiff + " 萬元，L 在臨界線外側不遷移。")
          },
          distractors: [
            {
              text: dFlip,
              reason: "僅片面比較運費或薪資單項變動，未計算總成本淨變動 ΔS − ΔC。"
            },
            {
              text: dWrongPos,
              reason: "遷移決策正確，但臨界等運費線內外側定義顛倒（內側表額外運費小於薪資節省）。"
            },
            {
              text: dWrongSum,
              reason: "誤將運費增幅與薪資節省相加而非相減比較。"
            }
          ],
          steps: [
            "步驟 1：計算移往 L 的額外運費 ΔC ＝ " + transL + " − " + transP + " ＝ " + addTrans + " 萬元。",
            "步驟 2：計算移往 L 的薪資節省 ΔS ＝ " + laborP + " − " + laborL + " ＝ " + saveLabor + " 萬元（臨界等運費線即 ΔC ＝ " + saveLabor + " 萬元）。",
            "步驟 3：比較 ΔC 與 ΔS：" + (shouldMove ? addTrans + " ＜ " + saveLabor + "，淨省 " + netDiff + " 萬元，L 在臨界線內側，應遷移。" : addTrans + " ＞ " + saveLabor + "，反增 " + netDiff + " 萬元，L 在臨界線外側，應留 P 地。")
          ],
          conceptBasis: "韋伯臨界等運費線：當額外運費 ΔC ＜ 勞力節省 ΔS 時（位於臨界線內側），工廠由 P 偏移至 L。"
        });
      }
    },

    // ================= g2-1-u3 (3 generators) =================
    {
      templateId: "g2-1-u3-gen1",
      unitId: "g2-1-u3",
      difficulty: "basic",
      isExtended: false,
      title: "都市等級大小法則推算第 r 大都市人口",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var p1List = [480, 600, 720, 840, 960, 1200];
        var rList = [3, 4, 5, 6, 8];

        var p1 = p1List[(v + s * 2) % p1List.length];
        var r = rList[(v * 3 + s) % rList.length];
        var pr = p1 / r;
        var dPrev = p1 / (r - 1);
        var dNext = p1 / (r + 1);
        var dHalf = p1 / 2;
        if (Math.abs(dPrev - dHalf) < 0.5) {
          dHalf = p1 / (r + 2);
        }

        return assembleQuestion({
          templateId: "g2-1-u3-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 6,
          stem:
            "假設某國都市體系完全符合等級大小法則（Rank-Size Rule：P_r ＝ P_1 ÷ r）。已知該國第一大都市人口為 " +
            p1 +
            " 萬人，則該國第 " +
            r +
            " 大都市的理論人口應為多少萬人？",
          correct: {
            text: fmt(pr, 1) + " 萬人",
            reason: "代入公式 P_" + r + " ＝ " + p1 + " ÷ " + r + " ＝ " + fmt(pr, 1) + " 萬人。"
          },
          distractors: [
            {
              text: fmt(dPrev, 1) + " 萬人",
              reason: "誤除以 (r − 1) ＝ " + (r - 1) + "，算出的是第 " + (r - 1) + " 大都市的理論人口。"
            },
            {
              text: fmt(dNext, 1) + " 萬人",
              reason: "誤除以 (r ＋ 1) ＝ " + (r + 1) + "，算出的是第 " + (r + 1) + " 大都市的理論人口。"
            },
            {
              text: fmt(dHalf, 1) + " 萬人",
              reason: "與等級 r ＝ " + r + " 之倒數比例不符。"
            }
          ],
          steps: [
            "步驟 1：等級大小法則公式為 P_r ＝ P_1 ÷ r。",
            "步驟 2：代入 P_1 ＝ " + p1 + " 萬人、r ＝ " + r + "，得 P_" + r + " ＝ " + p1 + " ÷ " + r + " ＝ " + fmt(pr, 1) + " 萬人。"
          ],
          conceptBasis: "都市等級大小法則（Rank-Size Rule）：P_r ＝ P_1 / r。"
        });
      }
    },
    {
      templateId: "g2-1-u3-gen2",
      unitId: "g2-1-u3",
      difficulty: "standard",
      isExtended: false,
      title: "都市首要度（Primacy Index）計算與分布類型判別",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var isPrimate = (v + s) % 2 === 0;
        var p2List = [100, 120, 150, 200, 250];
        var p2 = p2List[(v + s * 2) % p2List.length];
        var ratioList = isPrimate ? [4.5, 5.0, 6.0, 7.5, 8.0] : [1.4, 1.6, 1.8, 2.0];
        var ratio = ratioList[(v * 3 + s) % ratioList.length];
        var p1 = Math.round(p2 * ratio);
        var actualRatio = p1 / p2;
        var invRatio = p2 / p1;
        var typeLabel = isPrimate ? "首善型分布" : "趨近等級大小／雙核均衡分布";
        var wrongType = isPrimate ? "趨近等級大小分布" : "極端首善型分布";

        return assembleQuestion({
          templateId: "g2-1-u3-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 7,
          stem:
            "某國最大都市人口為 " +
            p1 +
            " 萬人，第二大都市人口為 " +
            p2 +
            " 萬人。則該國二都市首要度（P₁ ÷ P₂）與都市人口分布類型判讀最正確者為何？",
          correct: {
            text: "首要度 ＝ " + fmtFixed(actualRatio, 2) + "，" + typeLabel,
            reason:
              "首要度 ＝ " + p1 + " ÷ " + p2 + " ＝ " + fmtFixed(actualRatio, 2) + "，" + (isPrimate ? "遠大於 2，屬典型首善型分布。" : "小於或等於 2，未出現單一城市極端獨大。")
          },
          distractors: [
            {
              text: "首要度 ＝ " + fmtFixed(actualRatio, 2) + "，" + wrongType,
              reason: "首要度數值正確，但分布類型判讀顛倒（首要度遠大於 2 才屬首善型）。"
            },
            {
              text: "首要度 ＝ " + fmtFixed(invRatio, 2) + "，" + wrongType,
              reason: "公式分子分母倒置，誤算成 P₂ ÷ P₁。"
            },
            {
              text: "首要度 ＝ " + fmtFixed(actualRatio + 1.5, 2) + "，" + typeLabel,
              reason: "除法計算錯誤（正確應為 " + p1 + " ÷ " + p2 + " ＝ " + fmtFixed(actualRatio, 2) + "）。"
            }
          ],
          steps: [
            "步驟 1：二都市首要度定義為 P₁ ÷ P₂ ＝ " + p1 + " ÷ " + p2 + " ＝ " + fmtFixed(actualRatio, 2) + "。",
            "步驟 2：依傑佛遜（Jefferson）標準，首要度遠大於 2 為首善型，本題為 " + fmtFixed(actualRatio, 2) + "，屬" + typeLabel + "。"
          ],
          conceptBasis: "都市首要度（Primacy Index ＝ P₁ / P₂）與首善型都市判別。"
        });
      }
    },
    {
      templateId: "g2-1-u3-gen3",
      unitId: "g2-1-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 中地理論 K=3/4/7 階層市場區數與純次級中地數推算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var principles = [
          { k: 3, name: "市場原則（K＝3）" },
          { k: 4, name: "交通原則（K＝4）" },
          { k: 7, name: "行政原則（K＝7）" }
        ];
        var pr = principles[(v + s) % principles.length];
        var tier = 3 + ((v + s * 2) % 2); // 3rd or 4th tier (from 1st tier = 1)
        var k = pr.k;
        var mktCount = Math.pow(k, tier - 1);
        var pureNodeCount = mktCount - Math.pow(k, tier - 2); // K^(n-2) * (K - 1)
        var askPure = (v % 2) === 0;

        var correctVal = askPure ? pureNodeCount : mktCount;
        var otherVal = askPure ? mktCount : pureNodeCount;
        var prevVal = Math.pow(k, tier - 2);
        var wrongMult = k * tier;
        if (wrongMult === correctVal || wrongMult === otherVal || wrongMult === prevVal) {
          wrongMult = correctVal + k * 2;
        }

        return assembleQuestion({
          templateId: "g2-1-u3-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 8,
          stem:
            "[超綱延伸] 在克里斯徒勒中地理論的「" +
            pr.name +
            "」體系中，若第 1 階最高級中地有 1 個，則至第 " +
            tier +
            " 階時，其「" +
            (askPure ? "純粹屬於第 " + tier + " 階的中地個數（不含更高階中地）" : "第 " + tier + " 階市場區總數（含高階中地兼營）") +
            "」應為多少個？",
          correct: {
            text: correctVal + " 個",
            reason: askPure
              ? "第 " + tier + " 階市場區總數為 " + k + "^" + (tier - 1) + " ＝ " + mktCount + "，扣除前階既有中地 " + prevVal + " 個，純第 " + tier + " 階中地數 ＝ " + pureNodeCount + " 個。"
              : "市場區總數呈公比 K ＝ " + k + " 之等比數列，第 " + tier + " 階為 " + k + "^" + (tier - 1) + " ＝ " + mktCount + " 個。"
          },
          distractors: [
            {
              text: otherVal + " 個",
              reason: askPure
                ? "此為包含高階中地兼營的「市場區總數（K^" + (tier - 1) + "）」，未扣除前階既有中地。"
                : "此為扣除高階中地後的「純該階中地個數」，而非市場區總數。"
            },
            {
              text: prevVal + " 個",
              reason: "此為第 " + (tier - 1) + " 階的市場區總數（少乘了一次公比 K ＝ " + k + "）。"
            },
            {
              text: wrongMult + " 個",
              reason: "誤以等差或簡單相乘估算，未依等比階層公式 K^(n−1) 推演。"
            }
          ],
          steps: [
            "步驟 1：中地理論市場區數按公比 K ＝ " + k + " 遞增：第 1 階 1、第 2 階 " + k + "、第 " + tier + " 階為 " + k + "^" + (tier - 1) + " ＝ " + mktCount + "。",
            "步驟 2：" + (askPure ? "因高階中地同時兼營低階市場區，純第 " + tier + " 階中地數 ＝ " + mktCount + " − " + prevVal + " ＝ " + pureNodeCount + " 個。" : "故第 " + tier + " 階市場區總數即為 " + mktCount + " 個。")
          ],
          conceptBasis: "中地理論第 n 階市場區數 ＝ K^(n−1)；純第 n 階中地數 ＝ K^(n−1) − K^(n−2)（n ≥ 2）。"
        });
      }
    },

    // ================= g2-2-u1 (3 generators) =================
    {
      templateId: "g2-2-u1-gen1",
      unitId: "g2-2-u1",
      difficulty: "basic",
      isExtended: false,
      title: "區域產業區位商數（LQ）計算與專業化判別",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var cases = [
          { place: "新竹縣市", ind: "半導體電子業", loc: 24, nat: 6 },
          { place: "臺中市", ind: "精密機械業", loc: 18, nat: 6 },
          { place: "高雄市", ind: "金屬鋼鐵業", loc: 15, nat: 5 },
          { place: "臺北市", ind: "金融保險業", loc: 12, nat: 4 },
          { place: "花蓮縣", ind: "觀光旅宿業", loc: 14, nat: 7 },
          { place: "臺北市", ind: "農林漁牧業", loc: 1, nat: 5 }
        ];
        var c = cases[(v + s * 2) % cases.length];
        var mult = 1 + ((v + s) % 3) * 0.5;
        var locPct = c.loc * mult;
        var natPct = c.nat * mult;
        var lq = locPct / natPct;
        var invLq = natPct / locPct;
        var isExport = lq > 1;
        var role = isExport ? "具專業化優勢（基本／輸出部門）" : "低於全國平均（非基本／輸入部門）";
        var wrongRole = isExport ? "低於全國平均（輸入部門）" : "具高度專業化優勢（輸出部門）";
        var diffWrong = Math.abs(locPct - natPct);
        if (Math.abs(diffWrong - lq) < 0.2 || Math.abs(diffWrong - invLq) < 0.2) {
          diffWrong = lq + 1.5;
        }

        return assembleQuestion({
          templateId: "g2-2-u1-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 9,
          stem:
            "統計顯示，" +
            c.place +
            "的" +
            c.ind +
            "占當地總就業人口的 " +
            fmt(locPct, 1) +
            "%，而全國該產業占全國總就業人口的 " +
            fmt(natPct, 1) +
            "%。則" +
            c.place +
            "該產業的區位商數（LQ）與空間定位為何？",
          correct: {
            text: "LQ ＝ " + fmtFixed(lq, 2) + "，" + role,
            reason:
              "LQ ＝ " + fmt(locPct, 1) + "% ÷ " + fmt(natPct, 1) + "% ＝ " + fmtFixed(lq, 2) + "，" + (isExport ? "大於 1 屬專業輸出部門。" : "小於 1 屬供給不足輸入部門。")
          },
          distractors: [
            {
              text: "LQ ＝ " + fmtFixed(lq, 2) + "，" + wrongRole,
              reason: "LQ 數值正確，但判讀意義相反（LQ ＞ 1 為專業輸出，LQ ＜ 1 為非基本輸入）。"
            },
            {
              text: "LQ ＝ " + fmtFixed(invLq, 2) + "，" + wrongRole,
              reason: "分子分母倒置，誤以全國比例除以地方比例。"
            },
            {
              text: "LQ ＝ " + fmtFixed(diffWrong, 2) + "，" + role,
              reason: "誤將兩百分比相減而非相除計算區位商數。"
            }
          ],
          steps: [
            "步驟 1：區位商數 LQ ＝ (地方該產業就業占比) ÷ (全國該產業就業占比)。",
            "步驟 2：LQ ＝ " + fmt(locPct, 1) + "% ÷ " + fmt(natPct, 1) + "% ＝ " + fmtFixed(lq, 2) + "。",
            "步驟 3：因 LQ " + (isExport ? "＞ 1" : "＜ 1") + "，判定為" + role + "。"
          ],
          conceptBasis: "區位商數 LQ ＝ (e_i / e) ÷ (E_i / E)，大於 1 代表區域高度專業化與輸出潛力。"
        });
      }
    },
    {
      templateId: "g2-2-u1-gen2",
      unitId: "g2-2-u1",
      difficulty: "standard",
      isExtended: false,
      title: "東亞區域城鎮化率（都市化程度）變動計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var totalList = [800, 1000, 1200, 1500, 2000];
        var total = totalList[(v + s * 2) % totalList.length];
        var urbanPct1List = [42, 46, 52, 56, 62];
        var urbanPct1 = urbanPct1List[(v + s) % urbanPct1List.length];
        var urban1 = (total * urbanPct1) / 100;
        var migrate = total * (0.1 + ((v * 2 + s) % 3) * 0.05); // 10%, 15%, 20%
        var urban2 = urban1 + migrate;
        var urbanPct2 = (urban2 / total) * 100;
        var ruralPct2 = 100 - urbanPct2;
        var dWrongGrow = ((urban2 - urban1) / urban1) * 100;
        var dAddHalf = urbanPct2 - 5;
        if (Math.abs(dWrongGrow - urbanPct2) < 1 || Math.abs(dWrongGrow - ruralPct2) < 1 || Math.abs(dWrongGrow - dAddHalf) < 1) {
          dWrongGrow = urbanPct2 + 12;
        }
        if (Math.abs(dAddHalf - ruralPct2) < 1) {
          dAddHalf = urbanPct2 - 8;
        }

        return assembleQuestion({
          templateId: "g2-2-u1-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 10,
          stem:
            "某中國大陸內陸省分總人口維持 " +
            total +
            " 萬人不變。十年前都市人口為 " +
            fmt(urban1, 0) +
            " 萬人；近十年共有 " +
            fmt(migrate, 0) +
            " 萬名農村居民遷入城鎮定居。則目前該省的都市化程度（城鎮化率）為多少？",
          correct: {
            text: fmtFixed(urbanPct2, 1) + "%",
            reason:
              "目前都市人口 ＝ " + fmt(urban1, 0) + " ＋ " + fmt(migrate, 0) + " ＝ " + fmt(urban2, 0) + " 萬人，都市化程度 ＝ (" + fmt(urban2, 0) + " ÷ " + total + ") × 100% ＝ " + fmtFixed(urbanPct2, 1) + "%。"
          },
          distractors: [
            {
              text: fmtFixed(ruralPct2, 1) + "%",
              reason: "算出的是目前「鄉村人口占比」（100% − " + fmtFixed(urbanPct2, 1) + "%），而非都市化程度。"
            },
            {
              text: fmtFixed(dWrongGrow, 1) + "%",
              reason: "誤計算「都市人口成長率」而非占總人口的「都市化程度」。"
            },
            {
              text: fmtFixed(dAddHalf, 1) + "%",
              reason: "未正確加上全部遷入城鎮人口 " + fmt(migrate, 0) + " 萬人。"
            }
          ],
          steps: [
            "步驟 1：計算目前都市總人口 ＝ " + fmt(urban1, 0) + " ＋ " + fmt(migrate, 0) + " ＝ " + fmt(urban2, 0) + " 萬人。",
            "步驟 2：都市化程度 ＝ (都市人口 ÷ 總人口) × 100% ＝ (" + fmt(urban2, 0) + " ÷ " + total + ") × 100% ＝ " + fmtFixed(urbanPct2, 1) + "%。"
          ],
          conceptBasis: "都市化程度（城鎮化率）＝ (都市人口 ÷ 總人口) × 100%。"
        });
      }
    },
    {
      templateId: "g2-2-u1-gen3",
      unitId: "g2-2-u1",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 東亞老化指數與高齡社會階段判別",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var youngList = [10, 12, 14, 15, 16];
        var oldList = [18, 21, 24, 28, 30];
        var young = youngList[(v + s) % youngList.length];
        var old = oldList[(v * 2 + s) % oldList.length];
        var work = 100 - young - old;

        var agingIdx = (old / young) * 100;
        var oldDep = (old / work) * 100;
        var totDep = ((young + old) / work) * 100;
        var invAging = (young / old) * 100;
        var invReason = "分子與分母倒置，誤算成幼年人口除以老年人口。";
        if (Math.abs(invAging - totDep) < 1 || Math.abs(invAging - oldDep) < 1) {
          invAging = (young / work) * 100;
          invReason = "此為「幼年扶養比」（幼年 ÷ 壯年），而非老化指數。";
        }

        return assembleQuestion({
          templateId: "g2-2-u1-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 11,
          stem:
            "[超綱延伸] 某東亞縣市人口年齡結構為：0~14 歲幼年人口占 " +
            young +
            "%、15~64 歲壯年人口占 " +
            work +
            "%、65 歲以上老年人口占 " +
            old +
            "%。則該縣市的「老化指數」（65 歲以上人口 ÷ 0~14 歲人口 × 100%）最接近下列何者？",
          correct: {
            text: fmtFixed(agingIdx, 1) + "%",
            reason:
              "老化指數 ＝ (" + old + "% ÷ " + young + "%) × 100% ≈ " + fmtFixed(agingIdx, 1) + "%（超過 100% 表示老年人口已超越幼年人口）。"
          },
          distractors: [
            {
              text: fmtFixed(oldDep, 1) + "%",
              reason: "此為「老年扶養比」（老年 ÷ 壯年 ＝ " + old + " ÷ " + work + "），而非老化指數。"
            },
            {
              text: fmtFixed(totDep, 1) + "%",
              reason: "此為「總扶養比」（(幼年＋老年) ÷ 壯年），並非老化指數。"
            },
            {
              text: fmtFixed(invAging, 1) + "%",
              reason: invReason
            }
          ],
          steps: [
            "步驟 1：確認老化指數公式 ＝ (65 歲以上老年人口 ÷ 0~14 歲幼年人口) × 100%。",
            "步驟 2：代入數據：(" + old + " ÷ " + young + ") × 100% ≈ " + fmtFixed(agingIdx, 1) + "%。"
          ],
          conceptBasis: "老化指數（Aging Index ＝ 老年 ÷ 幼年 × 100%）與扶養比（分母為壯年）之區別。"
        });
      }
    },

    // ================= g2-2-u2 (3 generators) =================
    {
      templateId: "g2-2-u2-gen1",
      unitId: "g2-2-u2",
      difficulty: "basic",
      isExtended: false,
      title: "東亞—東南亞—西亞跨國時區與航程抵達時間換算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var routes = [
          { from: "臺北（UTC+8）", to: "杜拜（UTC+4）", tzDiff: -4, flight: 9 },
          { from: "臺北（UTC+8）", to: "曼谷（UTC+7）", tzDiff: -1, flight: 4 },
          { from: "東京（UTC+9）", to: "新加坡（UTC+8）", tzDiff: -1, flight: 7 },
          { from: "杜拜（UTC+4）", to: "臺北（UTC+8）", tzDiff: 4, flight: 8 },
          { from: "曼谷（UTC+7）", to: "東京（UTC+9）", tzDiff: 2, flight: 6 },
          { from: "新加坡（UTC+8）", to: "伊斯坦堡（UTC+3）", tzDiff: -5, flight: 11 }
        ];
        var rt = routes[(v + s * 2) % routes.length];
        var depHour = 8 + ((v * 2 + s) % 6); // 08:00 .. 13:00
        var arrRaw = depHour + rt.flight + rt.tzDiff;
        var dayLabel = arrRaw >= 24 ? "次日 " : "當日 ";
        var arrHour = ((arrRaw % 24) + 24) % 24;

        var wrongSignRaw = depHour + rt.flight - rt.tzDiff;
        var wrongSignDay = wrongSignRaw >= 24 ? "次日 " : "當日 ";
        var wrongSignHour = ((wrongSignRaw % 24) + 24) % 24;

        var noTzRaw = depHour + rt.flight;
        var noTzDay = noTzRaw >= 24 ? "次日 " : "當日 ";
        var noTzHour = noTzRaw % 24;

        var usedRaws = [arrRaw, wrongSignRaw, noTzRaw];
        var candOffsets = [-2, 2, -3, 3, 4];
        var chosenOff = 3;
        for (var ci = 0; ci < candOffsets.length; ci++) {
          var cand = arrRaw + candOffsets[ci];
          if (usedRaws.indexOf(cand) === -1 && cand >= 0) {
            chosenOff = candOffsets[ci];
            break;
          }
        }
        var subFlightRaw = arrRaw + chosenOff;
        var subDay = subFlightRaw >= 24 ? "次日 " : "當日 ";
        var subHour = ((subFlightRaw % 24) + 24) % 24;

        function pad2(h) {
          return (h < 10 ? "0" : "") + h + ":00";
        }

        return assembleQuestion({
          templateId: "g2-2-u2-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 12,
          stem:
            "某國際直飛班機於當地時間 " +
            pad2(depHour) +
            " 從" +
            rt.from +
            "起飛，預計飛行 " +
            rt.flight +
            " 小時後降落於" +
            rt.to +
            "。則班機抵達時，目的地當地時間為幾點？",
          correct: {
            text: dayLabel + pad2(arrHour),
            reason:
              "起飛時間加上航程 " + rt.flight + " 小時，再調整時差（" + (rt.tzDiff > 0 ? "+" : "") + rt.tzDiff + " 小時）得 " + dayLabel + pad2(arrHour) + "。"
          },
          distractors: [
            {
              text: wrongSignDay + pad2(wrongSignHour),
              reason: "時差加減方向弄反（往西飛應減時差、往東飛應加時差）。"
            },
            {
              text: noTzDay + pad2(noTzHour),
              reason: "僅加上飛行時間 " + rt.flight + " 小時，忘記換算兩地時差。"
            },
            {
              text: subDay + pad2(subHour),
              reason: "時區差計算誤差 " + Math.abs(chosenOff) + " 小時。"
            }
          ],
          steps: [
            "步驟 1：先算起飛地時間抵達時刻：" + pad2(depHour) + " ＋ " + rt.flight + " 小時 ＝ " + noTzDay + pad2(noTzHour) + "。",
            "步驟 2：換算目的地時差（" + (rt.tzDiff > 0 ? "+" : "") + rt.tzDiff + " 小時），得 " + dayLabel + pad2(arrHour) + "。"
          ],
          conceptBasis: "跨時區航空時間換算：抵達當地時間 ＝ 出發當地時間 ＋ 飛行時間 ＋ (目的地UTC − 出發地UTC)。"
        });
      }
    },
    {
      templateId: "g2-2-u2-gen2",
      unitId: "g2-2-u2",
      difficulty: "standard",
      isExtended: false,
      title: "東南亞／西亞出口集中度與貿易依賴度計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var gdpList = [200, 250, 300, 400, 500];
        var gdp = gdpList[(v + s) % gdpList.length];
        var expPctList = [32, 38, 44, 48, 54];
        var impPctList = [20, 24, 28, 30];
        var expPct = expPctList[(v * 2 + s) % expPctList.length];
        var impPct = impPctList[(v + s * 2) % impPctList.length];
        var expVal = (gdp * expPct) / 100;
        var impVal = (gdp * impPct) / 100;
        var depRatio = ((expVal + impVal) / gdp) * 100;
        var netRatio = (Math.abs(expVal - impVal) / gdp) * 100;
        if (Math.abs(netRatio - expPct) < 1 || Math.abs(netRatio - impPct) < 1 || netRatio < 1) {
          netRatio = depRatio + 15;
        }

        return assembleQuestion({
          templateId: "g2-2-u2-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 13,
          stem:
            "某東南亞外向型經濟體年度 GDP 為 " +
            gdp +
            " 億美元，商品與服務出口總額為 " +
            fmt(expVal, 0) +
            " 億美元，進口總額為 " +
            fmt(impVal, 0) +
            " 億美元。則該國的「對外貿易依賴度」（(出口＋進口) ÷ GDP × 100%）為多少？",
          correct: {
            text: fmtFixed(depRatio, 1) + "%",
            reason:
              "貿易總額 ＝ " + fmt(expVal, 0) + " ＋ " + fmt(impVal, 0) + " ＝ " + fmt(expVal + impVal, 0) + " 億美元，除以 GDP " + gdp + " 億美元得 " + fmtFixed(depRatio, 1) + "%。"
          },
          distractors: [
            {
              text: fmtFixed(expPct, 1) + "%",
              reason: "僅計算出口依賴度（出口 ÷ GDP），遺漏了進口總額。"
            },
            {
              text: fmtFixed(impPct, 1) + "%",
              reason: "僅計算進口依賴度（進口 ÷ GDP），遺漏了出口總額。"
            },
            {
              text: fmtFixed(netRatio, 1) + "%",
              reason: "誤將進出口相減（貿易差額）或重複計算，而非以進出口總額計算貿易依賴度。"
            }
          ],
          steps: [
            "步驟 1：計算對外貿易總額 ＝ 出口 ＋ 進口 ＝ " + fmt(expVal, 0) + " ＋ " + fmt(impVal, 0) + " ＝ " + fmt(expVal + impVal, 0) + " 億美元。",
            "步驟 2：貿易依賴度 ＝ (" + fmt(expVal + impVal, 0) + " ÷ " + gdp + ") × 100% ＝ " + fmtFixed(depRatio, 1) + "%。"
          ],
          conceptBasis: "對外貿易依賴度 ＝ (出口總額 ＋ 進口總額) ÷ GDP × 100%。"
        });
      }
    },
    {
      templateId: "g2-2-u2-gen3",
      unitId: "g2-2-u2",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 西亞產油國儲採比（R/P Ratio）推算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var rpList = [25, 32, 40, 48, 55, 64, 75, 80];
        var annualList = [1.5, 2.0, 2.5, 3.0, 4.0]; // billion barrels/year
        var rp = rpList[(v + s * 3) % rpList.length];
        var annual = annualList[(v * 2 + s) % annualList.length];
        var reserve = rp * annual; // billion barrels

        var dHalf = rp / 2;
        var dDouble = rp * 2;
        var dDiff = Math.max(5, Math.round(reserve - annual));
        if (dDiff === rp || dDiff === dHalf || dDiff === dDouble) {
          dDiff = rp + 12;
        }

        return assembleQuestion({
          templateId: "g2-2-u2-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 14,
          stem:
            "[超綱延伸] 某波斯灣產油國已探明剩餘石油儲量為 " +
            fmt(reserve, 1) +
            " 億桶，若該國維持每年穩定開採 " +
            fmt(annual, 1) +
            " 億桶（假設期間無新探明儲量），則其石油儲採比（R/P Ratio）為多少年？",
          correct: {
            text: fmt(rp, 0) + " 年",
            reason:
              "儲採比 R/P ＝ 已探明儲量 ÷ 年開採量 ＝ " + fmt(reserve, 1) + " ÷ " + fmt(annual, 1) + " ＝ " + fmt(rp, 0) + " 年。"
          },
          distractors: [
            {
              text: fmt(dHalf, 1) + " 年",
              reason: "誤將年開採量倍增計算，導致可開採年數減半。"
            },
            {
              text: fmt(dDouble, 0) + " 年",
              reason: "誤將儲量加倍或開採量減半計算，高估為兩倍年數。"
            },
            {
              text: fmt(dDiff, 0) + " 年",
              reason: "誤將儲量與年開採量相減而非相除。"
            }
          ],
          steps: [
            "步驟 1：儲採比定義為 R/P ＝ 已探明剩餘儲量 R ÷ 年開採量 P。",
            "步驟 2：代入計算：" + fmt(reserve, 1) + " 億桶 ÷ " + fmt(annual, 1) + " 億桶/年 ＝ " + fmt(rp, 0) + " 年。"
          ],
          conceptBasis: "能源地理儲採比（R/P Ratio ＝ 已探明儲量 ÷ 年產量）。"
        });
      }
    },

    // ================= g2-2-u3 (3 generators) =================
    {
      templateId: "g2-2-u3-gen1",
      unitId: "g2-2-u3",
      difficulty: "basic",
      isExtended: false,
      title: "歐美區域貿易順差／逆差與貿易總額計算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var isSurplus = (v + s) % 2 === 0;
        var base = 180 + ((v + s * 2) % 6) * 30;
        var gap = 25 + ((v * 3 + s) % 5) * 15;
        var expVal = isSurplus ? base + gap : base;
        var impVal = isSurplus ? base : base + gap;
        var label = isSurplus ? "貿易順差（出超）" : "貿易逆差（入超）";
        var wrongLabel = isSurplus ? "貿易逆差（入超）" : "貿易順差（出超）";
        var totalTrade = expVal + impVal;

        return assembleQuestion({
          templateId: "g2-2-u3-gen1",
          difficulty: "basic",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 15,
          stem:
            "某歐美主要經濟體年度商品出口總額為 " +
            expVal +
            " 億美元，商品進口總額為 " +
            impVal +
            " 億美元。則該國當年度商品貿易差額狀態與金額分別為何？",
          correct: {
            text: label + " " + gap + " 億美元",
            reason:
              "出口 − 進口 ＝ " + expVal + " − " + impVal + " ＝ " + (isSurplus ? "+" : "−") + gap + " 億美元，故為" + label + " " + gap + " 億美元。"
          },
          distractors: [
            {
              text: wrongLabel + " " + gap + " 億美元",
              reason: "差額數值正確，但出超（出口＞進口）與入超（進口＞出口）定義顛倒。"
            },
            {
              text: label + " " + totalTrade + " 億美元",
              reason: "誤將進出口相加（" + totalTrade + " 億美元為「貿易總額」而非貿易差額）。"
            },
            {
              text: wrongLabel + " " + (gap + 20) + " 億美元",
              reason: "差額計算與順逆差判定皆有誤。"
            }
          ],
          steps: [
            "步驟 1：貿易差額 ＝ 出口總額 − 進口總額 ＝ " + expVal + " − " + impVal + " ＝ " + (isSurplus ? "+" : "−") + gap + " 億美元。",
            "步驟 2：因出口" + (isSurplus ? "大於" : "小於") + "進口，屬" + label + " " + gap + " 億美元。"
          ],
          conceptBasis: "國際貿易順差（出超：出口＞進口）與逆差（入超：進口＞出口）。"
        });
      }
    },
    {
      templateId: "g2-2-u3-gen2",
      unitId: "g2-2-u3",
      difficulty: "standard",
      isExtended: false,
      title: "漠南非洲人口自然增加率與倍增時間（70 法則）推算",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var nirList = [1.4, 2.0, 2.5, 2.8, 3.5]; // %
        var deathList = [6, 7, 8, 9, 10]; // per 1000
        var nirPct = nirList[(v + s * 2) % nirList.length];
        var deathPermille = deathList[(v + s) % deathList.length];
        var birthPermille = deathPermille + nirPct * 10;
        var doubleYr = 70 / nirPct;

        var dWrongBirth = 70 / (birthPermille / 10);
        var dWrong100 = 100 / nirPct;
        var dWrongSum = 70 / ((birthPermille + deathPermille) / 10);

        return assembleQuestion({
          templateId: "g2-2-u3-gen2",
          difficulty: "standard",
          isExtended: false,
          variantIndex: v,
          seedOffset: s,
          genIndex: 16,
          stem:
            "某漠南非洲國家粗出生率為 " +
            fmt(birthPermille, 0) +
            "‰，粗死亡率為 " +
            fmt(deathPermille, 0) +
            "‰（暫不計社會遷移）。依人口學「70 法則」（倍增時間 ≈ 70 ÷ 自然增加率%），該國人口約需多少年即會倍增？",
          correct: {
            text: "約 " + fmt(doubleYr, 1) + " 年",
            reason:
              "自然增加率 ＝ " + fmt(birthPermille, 0) + "‰ − " + fmt(deathPermille, 0) + "‰ ＝ " + fmt(nirPct * 10, 0) + "‰ ＝ " + fmt(nirPct, 1) + "%；倍增時間 ＝ 70 ÷ " + fmt(nirPct, 1) + " ＝ " + fmt(doubleYr, 1) + " 年。"
          },
          distractors: [
            {
              text: "約 " + fmt(dWrongBirth, 1) + " 年",
              reason: "直接用粗出生率（" + fmt(birthPermille / 10, 1) + "%）代入 70 法則，忘記先減去粗死亡率。"
            },
            {
              text: "約 " + fmt(dWrong100, 1) + " 年",
              reason: "誤用 100 除以自然增加率，忽略複利倍增應採 70 法則（ln 2 ≈ 0.693）。"
            },
            {
              text: "約 " + fmt(dWrongSum, 1) + " 年",
              reason: "誤將出生率與死亡率相加而非相減。"
            }
          ],
          steps: [
            "步驟 1：計算自然增加率 ＝ 粗出生率 − 粗死亡率 ＝ " + fmt(birthPermille, 0) + "‰ − " + fmt(deathPermille, 0) + "‰ ＝ " + fmt(nirPct * 10, 0) + "‰ ＝ " + fmt(nirPct, 1) + "%。",
            "步驟 2：代入 70 法則：倍增時間 ≈ 70 ÷ " + fmt(nirPct, 1) + " ＝ " + fmt(doubleYr, 1) + " 年。"
          ],
          conceptBasis: "人口自然增加率（‰ 轉 %）與 70 法則（Doubling Time ≈ 70 ÷ r%）。"
        });
      }
    },
    {
      templateId: "g2-2-u3-gen3",
      unitId: "g2-2-u3",
      difficulty: "advanced",
      isExtended: true,
      title: "[超綱延伸] 初級出口國貿易條件指數（TOT）計算與判讀",
      defaultCount: 8,
      build: function (variantIndex, seedOffset) {
        var v = normInt(variantIndex);
        var s = normInt(seedOffset);
        var pairs = [
          { exp: 80, imp: 125 },
          { exp: 90, imp: 120 },
          { exp: 75, imp: 125 },
          { exp: 84, imp: 120 },
          { exp: 132, imp: 110 },
          { exp: 144, imp: 120 }
        ];
        var pr = pairs[(v + s * 2) % pairs.length];
        var tot = (pr.exp / pr.imp) * 100;
        var invTot = (pr.imp / pr.exp) * 100;
        var improved = tot > 100;
        var verdict = improved ? "貿易條件改善（出口購買力上升）" : "貿易條件惡化（出口購買力下降）";
        var wrongVerdict = improved ? "貿易條件惡化" : "貿易條件改善";
        var diffWrong = 100 + (pr.exp - pr.imp);
        if (Math.abs(diffWrong - tot) < 1) {
          diffWrong = tot + 10;
        }

        return assembleQuestion({
          templateId: "g2-2-u3-gen3",
          difficulty: "advanced",
          isExtended: true,
          variantIndex: v,
          seedOffset: s,
          genIndex: 17,
          stem:
            "[超綱延伸] 某拉美／非洲初級礦產出口國以基期年為 100，當年出口價格指數變動為 " +
            pr.exp +
            "，進口工業品價格指數變動為 " +
            pr.imp +
            "。則該國當年的貿易條件指數（TOT ＝ 出口價格指數 ÷ 進口價格指數 × 100）與經濟意涵為何？",
          correct: {
            text: "TOT ＝ " + fmtFixed(tot, 1) + "，" + verdict,
            reason:
              "TOT ＝ (" + pr.exp + " ÷ " + pr.imp + ") × 100 ＝ " + fmtFixed(tot, 1) + "，" + (improved ? "大於 100 表示貿易條件改善。" : "小於 100 表示貿易條件惡化。")
          },
          distractors: [
            {
              text: "TOT ＝ " + fmtFixed(tot, 1) + "，" + wrongVerdict,
              reason: "TOT 數值正確，但改善／惡化判讀相反（TOT ＞ 100 為改善，TOT ＜ 100 為惡化）。"
            },
            {
              text: "TOT ＝ " + fmtFixed(invTot, 1) + "，" + wrongVerdict,
              reason: "公式分子分母倒置，誤以進口價格指數除以出口價格指數。"
            },
            {
              text: "TOT ＝ " + fmtFixed(diffWrong, 1) + "，" + verdict,
              reason: "誤將兩指數直接相減加減 100，未依比例公式計算。"
            }
          ],
          steps: [
            "步驟 1：代入貿易條件公式 TOT ＝ (出口價格指數 ÷ 進口價格指數) × 100。",
            "步驟 2：TOT ＝ (" + pr.exp + " ÷ " + pr.imp + ") × 100 ＝ " + fmtFixed(tot, 1) + "。",
            "步驟 3：因 TOT " + (improved ? "＞ 100" : "＜ 100") + "，判定為" + verdict + "。"
          ],
          conceptBasis: "貿易條件指數 TOT ＝ (出口價格指數 ÷ 進口價格指數) × 100。"
        });
      }
    }
  ];

  window.GEO_EXTRA_G2 = {
    gradeId: "g2",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
