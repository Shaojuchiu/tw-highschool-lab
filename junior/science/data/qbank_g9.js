/* 國中理化九年級 5 倍混合題庫：36 題會考實驗探究靜態庫 ＋ 18 組確定性參數化產生器（含 12 組動態實驗讀圖題） */
(function () {
  "use strict";

  var LABELS = ["A", "B", "C", "D"];

  function fmtNum(n) {
    var r = Math.round(n * 100) / 100;
    if (r === 0) return "0";
    return r < 0 ? "−" + String(Math.abs(r)) : String(r);
  }

  function buildOptions(correctObj, wrongObjs, variantIndex) {
    var v = Math.abs(Number(variantIndex) || 0);
    var ansPos = v % 4;
    var shift = Math.floor(v / 4) % 3;
    var rotatedWrongs = [
      wrongObjs[shift % 3],
      wrongObjs[(shift + 1) % 3],
      wrongObjs[(shift + 2) % 3]
    ];
    var items = [];
    var wIdx = 0;
    for (var i = 0; i < 4; i++) {
      if (i === ansPos) {
        items.push({ label: LABELS[i], text: String(correctObj.text), analysis: String(correctObj.analysis) });
      } else {
        var w = rotatedWrongs[wIdx++];
        items.push({ label: LABELS[i], text: String(w.text), analysis: String(w.analysis) });
      }
    }
    var options = items.map(function (it) {
      return { label: it.label, text: it.text };
    });
    var optionAnalysis = {};
    items.forEach(function (it) {
      optionAnalysis[it.label] = it.analysis;
    });
    return {
      options: options,
      answer: LABELS[ansPos],
      optionAnalysis: optionAnalysis
    };
  }

  function renderLineChart(cfg) {
    if (typeof window !== "undefined" && window.TW_STEM_SVG && typeof window.TW_STEM_SVG.lineChart === "function") {
      return window.TW_STEM_SVG.lineChart(cfg);
    }
    return "";
  }

  function renderBarChart(cfg) {
    if (typeof window !== "undefined" && window.TW_STEM_SVG && typeof window.TW_STEM_SVG.barChart === "function") {
      return window.TW_STEM_SVG.barChart(cfg);
    }
    return "";
  }

  /* ==================== 36 題會考實驗探究／綜合計算靜態題庫（每單元 6 題） ==================== */
  var staticByUnit = {
    "jh9-1-u1": [
      {
        id: "jh9-1-u1-s1",
        unitId: "jh9-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・運動描述",
        stem: "小誠沿直線跑道先向北跑 120 公尺，花了 20 秒，接著立刻折返向南走 40 公尺，花了 20 秒。請問小誠全程 40 秒內的平均速率與平均速度分別為何？",
        options: [
          { label: "A", text: "平均速率 4 m/s，平均速度 2 m/s 向北" },
          { label: "B", text: "平均速率 2 m/s，平均速度 4 m/s 向北" },
          { label: "C", text: "平均速率 4 m/s，平均速度 4 m/s 向北" },
          { label: "D", text: "平均速率 3 m/s，平均速度 2 m/s 向南" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "總路徑長 ＝ 120 ＋ 40 ＝ 160 m，平均速率 ＝ 160 ÷ 40 ＝ 4 m/s。",
            "總位移 ＝ ＋120 − 40 ＝ ＋80 m（向北），平均速度 ＝ 80 ÷ 40 ＝ 2 m/s 向北。"
          ],
          conceptBasis: "平均速率看總路徑長，平均速度看起點到終點的位移。",
          formula: "160/40 ＝ 4 m/s；80/40 ＝ 2 m/s 向北",
          optionAnalysis: {
            A: "正確！路徑長 160 m 得 4 m/s，位移向北 80 m 得 2 m/s 向北。",
            B: "將速率與速度的數值對調。",
            C: "忽略折返使位移小於路徑長。",
            D: "位移方向與路徑長皆計算錯誤。"
          }
        }
      },
      {
        id: "jh9-1-u1-s2",
        unitId: "jh9-1-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・等加速定義",
        stem: "一列高鐵由靜止開始沿直線作等加速度運動，10 秒後車速達到 25 m/s。請問這 10 秒內高鐵的加速度與移動距離各為多少？",
        options: [
          { label: "A", text: "加速度 2.5 m/s²，距離 125 公尺" },
          { label: "B", text: "加速度 2.5 m/s²，距離 250 公尺" },
          { label: "C", text: "加速度 5.0 m/s²，距離 125 公尺" },
          { label: "D", text: "加速度 25 m/s²，距離 250 公尺" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "加速度 a ＝ (25 − 0) ÷ 10 ＝ 2.5 m/s²。",
            "由 v-t 圖三角形面積求距離：Δx ＝ ½ × 10 × 25 ＝ 125 公尺。"
          ],
          conceptBasis: "由靜止等加速前進，位移等於 v-t 圖直角三角形面積 ½vt。",
          formula: "a ＝ 25/10 ＝ 2.5 m/s²；Δx ＝ ½ × 10 × 25 ＝ 125 m",
          optionAnalysis: {
            A: "正確！a ＝ 2.5 m/s²、Δx ＝ 125 公尺。",
            B: "忘記乘以 ½，誤把三角形面積算成矩形面積 250 公尺。",
            C: "加速度計算多乘了 2 倍。",
            D: "直接把末速當加速度且漏乘 ½。"
          }
        }
      },
      {
        id: "jh9-1-u1-s3",
        unitId: "jh9-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・紙帶判讀",
        stem: "實驗室以固定頻率 20 Hz（每 0.05 秒打一點）的打點計時器拉動紙帶，觀察到紙帶上連續四段相鄰點距依序為 1.0 cm、2.0 cm、3.0 cm、4.0 cm。下列推論何者正確？",
        options: [
          { label: "A", text: "紙帶作等速度運動，速度為 20 cm/s" },
          { label: "B", text: "紙帶作等加速度運動，加速度為 4.0 m/s²" },
          { label: "C", text: "紙帶作等加速度運動，加速度為 0.4 m/s²" },
          { label: "D", text: "紙帶作變加速度運動，加速度越來越大" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "相鄰段距差值 Δd ＝ 2.0 − 1.0 ＝ 1.0 cm ＝ 0.01 m 為定值，故為等加速度運動。",
            "時間間隔 Δt ＝ 1/20 ＝ 0.05 s，代入 a ＝ Δd / (Δt)² ＝ 0.01 / 0.0025 ＝ 4.0 m/s²。"
          ],
          conceptBasis: "等加速打點紙帶相鄰間距等差遞增，a ＝ Δd/(Δt)²。",
          formula: "a ＝ 0.01 / (0.05)² ＝ 4.0 m/s²",
          optionAnalysis: {
            A: "點距逐漸拉大，顯然不是等速度運動。",
            B: "正確！0.01 ÷ 0.0025 ＝ 4.0 m/s²。",
            C: "小數點換算少進一位。",
            D: "段距差值固定即為「等」加速度，並非變加速度。"
          }
        }
      },
      {
        id: "jh9-1-u1-s4",
        unitId: "jh9-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・自由落體",
        stem: "在高空抽成真空的長玻璃管內，同時由靜止釋放一顆重 100 公克的鉛球與一根重 1 公克的羽毛（取 g ＝ 10 m/s²）。落下 3 秒末（尚未著地）時，兩者的速度與下落距離比較何者正確？",
        options: [
          { label: "A", text: "鉛球速度較快，且落下距離較遠" },
          { label: "B", text: "兩者速度皆為 30 m/s，下落距離皆為 45 公尺" },
          { label: "C", text: "兩者速度皆為 30 m/s，下落距離皆為 90 公尺" },
          { label: "D", text: "兩者同時落下，但鉛球加速度大於羽毛" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "真空中無空氣阻力，任何物體重力加速度皆為 g ＝ 10 m/s²，與質量無關。",
            "3 秒末速度 v ＝ gt ＝ 10 × 3 ＝ 30 m/s；下落距離 h ＝ ½gt² ＝ ½ × 10 × 9 ＝ 45 公尺。"
          ],
          conceptBasis: "自由落體加速度恆為 g，與物體質量無關。",
          formula: "v ＝ 10 × 3 ＝ 30 m/s；h ＝ ½ × 10 × 3² ＝ 45 m",
          optionAnalysis: {
            A: "真空中無空氣阻力，鉛球與羽毛運動狀態完全相同。",
            B: "正確！v ＝ 30 m/s，h ＝ 45 公尺。",
            C: "計算高度忘記乘以 ½。",
            D: "自由落體加速度均為 g，不隨質量改變。"
          }
        }
      },
      {
        id: "jh9-1-u1-s5",
        unitId: "jh9-1-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・折返v-t面積",
        stem: "一質點沿直線運動，t ＝ 0 時以 ＋12 m/s 向東出發，全程維持 −4 m/s²（向西）的等加速度運動。請問經過 5 秒後，該質點的總位移與總路徑長分別為多少公尺？",
        options: [
          { label: "A", text: "總位移 10 m（向東），總路徑長 26 m" },
          { label: "B", text: "總位移 10 m（向東），總路徑長 10 m" },
          { label: "C", text: "總位移 18 m（向東），總路徑長 26 m" },
          { label: "D", text: "總位移 26 m（向東），總路徑長 26 m" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "速度降為 0 的折返時刻：12 − 4t ＝ 0 ⇒ t ＝ 3 秒。前 3 秒向東位移 A₁ ＝ ½ × 3 × 12 ＝ ＋18 m。",
            "第 3～5 秒（共 2 秒）向西加速至 v ＝ −8 m/s，向西位移 A₂ ＝ −½ × 2 × 8 ＝ −8 m。",
            "總位移 ＝ 18 − 8 ＝ ＋10 m（向東）；總路徑長 ＝ 18 ＋ 8 ＝ 26 m。"
          ],
          conceptBasis: "v-t 圖跨過時間軸時，位移取正負面積代數和，路徑長取面積絕對值和。",
          formula: "位移 ＝ 18 − 8 ＝ 10 m；路徑長 ＝ 18 ＋ 8 ＝ 26 m",
          optionAnalysis: {
            A: "正確！前 3 秒向東 18 m，後 2 秒折返向西 8 m。",
            B: "忽略折返，誤以為位移等於路徑長。",
            C: "只算了前 3 秒向東的 18 m 當成總位移。",
            D: "把總路徑長誤當作總位移。"
          }
        }
      },
      {
        id: "jh9-1-u1-s6",
        unitId: "jh9-1-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖銜接・追及問題",
        stem: "[超綱延伸] 甲車以 10 m/s 等速通過路口時，停在路口靜止的乙警車立即以 2 m/s² 等加速度同向追趕。請問乙警車需經過幾秒才能追上甲車？追上瞬間乙車的速度為多少？",
        options: [
          { label: "A", text: "5 秒，速度 10 m/s" },
          { label: "B", text: "10 秒，速度 20 m/s" },
          { label: "C", text: "10 秒，速度 10 m/s" },
          { label: "D", text: "20 秒，速度 40 m/s" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "追上時兩車位移相等：甲車位移 10t ＝ 乙車位移 ½(2)t² ＝ t²。",
            "解方程式 t² ＝ 10t（t ＞ 0）⇒ t ＝ 10 秒。",
            "追上瞬間乙車速度 v ＝ at ＝ 2 × 10 ＝ 20 m/s（恰為甲車等速的 2 倍）。"
          ],
          conceptBasis: "由靜止等加速追趕等速前車，追上時位移相等（v-t 面積相等）且末速為前車 2 倍。",
          formula: "10t ＝ ½(2)t² ⇒ t ＝ 10 s，v ＝ 20 m/s",
          optionAnalysis: {
            A: "5 秒時兩車速度相等（10 m/s），此時距離最遠而非追上！",
            B: "正確！10 秒追上，瞬間速度 20 m/s。",
            C: "追上時速度計算錯誤。",
            D: "時間多算一倍。"
          }
        }
      }
    ],

    "jh9-1-u2": [
      {
        id: "jh9-1-u2-s1",
        unitId: "jh9-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・慣性應用",
        stem: "下列哪一個日常現象最能直接用「牛頓第一運動定律（慣性定律）」來解釋？",
        options: [
          { label: "A", text: "火箭點火向下噴出高溫燃氣而升空" },
          { label: "B", text: "拍打棉被時，棉被移動而灰塵留在原處脫落" },
          { label: "C", text: "滑車懸掛越多砝碼，加速度越大" },
          { label: "D", text: "蘋果成熟後受到地球吸引而墜落" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "拍打棉被使棉被受力迅速移動，附著其上的灰塵因「靜者恆靜的慣性」傾向留在原位而與棉被分離。"
          ],
          conceptBasis: "慣性定律解釋物體維持原有靜止或等速狀態的特性。",
          formula: "ΣF ＝ 0 ⇒ 維持原運動狀態",
          optionAnalysis: {
            A: "火箭升空是牛頓第三定律（作用力與反作用力）。",
            B: "正確！拍被除塵是典型的靜止慣性現象。",
            C: "拉力越大加速度越大是牛頓第二定律 F ＝ ma。",
            D: "蘋果墜落是萬有引力現象。"
          }
        }
      },
      {
        id: "jh9-1-u2-s2",
        unitId: "jh9-1-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・阻力與合力",
        stem: "質量 5 公斤的木箱置於粗糙水平地板上，小宇施 30 N 水平推力向右推它，測得木箱以 4 m/s² 向右加速。則地板施於木箱的動摩擦力大小與方向為何？",
        options: [
          { label: "A", text: "10 N 向左" },
          { label: "B", text: "20 N 向左" },
          { label: "C", text: "10 N 向右" },
          { label: "D", text: "50 N 向左" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由 F合 ＝ ma 得合力 ＝ 5 × 4 ＝ 20 N（向右）。",
            "因合力 ＝ 推力 − 摩擦力 ⇒ 20 ＝ 30 − f ⇒ f ＝ 10 N（方向向左阻礙滑動）。"
          ],
          conceptBasis: "動摩擦力方向與相對滑動方向相反，F推 − f ＝ ma。",
          formula: "30 − f ＝ 5 × 4 ⇒ f ＝ 10 N 向左",
          optionAnalysis: {
            A: "正確！摩擦力 10 N 向左。",
            B: "20 N 是木箱所受的淨合力，非摩擦力。",
            C: "摩擦力方向應阻礙滑動，為向左。",
            D: "誤將 30 與 20 相加。"
          }
        }
      },
      {
        id: "jh9-1-u2-s3",
        unitId: "jh9-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・滑車砝碼",
        stem: "在光滑水平桌面上進行牛頓第二定律實驗：滑車質量 800 公克，細繩跨過定滑輪連接一個質量 200 公克的懸掛砝碼（取 g ＝ 10 m/s²）。釋放後，滑車與砝碼一起運動的加速度大小為何？",
        options: [
          { label: "A", text: "2.0 m/s²" },
          { label: "B", text: "2.5 m/s²" },
          { label: "C", text: "8.0 m/s²" },
          { label: "D", text: "10 m/s²" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "先統一單位：滑車 m₁ ＝ 0.8 kg，懸掛砝碼 m₂ ＝ 0.2 kg，總質量 m總 ＝ 1.0 kg。",
            "驅動系統的淨外力為懸掛砝碼重量：F ＝ m₂g ＝ 0.2 × 10 ＝ 2 N。",
            "系統加速度 a ＝ F / m總 ＝ 2 ÷ 1.0 ＝ 2.0 m/s²。"
          ],
          conceptBasis: "滑車與砝碼一同加速，分母必須是「系統總質量 m₁ ＋ m₂」。",
          formula: "a ＝ (0.2 × 10) / (0.8 ＋ 0.2) ＝ 2.0 m/s²",
          optionAnalysis: {
            A: "正確！總拉力 2 N 除以總質量 1.0 kg 得 2.0 m/s²。",
            B: "漏加懸掛砝碼的質量，誤算成 2 / 0.8 ＝ 2.5 m/s²。",
            C: "公式代入錯誤。",
            D: "誤以為懸掛砝碼像自由落體以 10 m/s² 落下。"
          }
        }
      },
      {
        id: "jh9-1-u2-s4",
        unitId: "jh9-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・力與運動圖",
        stem: "一輛重型砂石車與一輛輕型腳踏車在平直道路上迎面相撞。關於碰撞瞬間兩車互施的作用力與加速度量值比較，下列何者正確？",
        options: [
          { label: "A", text: "砂石車施於腳踏車的力較大，腳踏車加速度較大" },
          { label: "B", text: "兩車互施的力大小相等，腳踏車加速度較大" },
          { label: "C", text: "兩車互施的力大小相等，兩車加速度也相等" },
          { label: "D", text: "腳踏車施於砂石車的力較大，砂石車加速度較小" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "依牛頓第三運動定律，兩車碰撞互施的力互為作用力與反作用力，必「大小相等、方向相反」。",
            "依牛頓第二定律 a ＝ F/m，受力大小相同時，質量極小的腳踏車所產生的加速度遠大於砂石車。"
          ],
          conceptBasis: "碰撞雙方受力必相等；加速度大小與質量成反比。",
          formula: "F砂→腳 ＝ F腳→砂；m腳 ＜ m砂 ⇒ a腳 ＞ a砂",
          optionAnalysis: {
            A: "誤以為車重或撞擊嚴重就代表施力較大。",
            B: "正確！作用力等大，質量小者加速度大。",
            C: "質量不同，受力相等時加速度必不相等。",
            D: "違反牛頓第三運動定律。"
          }
        }
      },
      {
        id: "jh9-1-u2-s5",
        unitId: "jh9-1-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・圓周運動",
        stem: "人造衛星以固定速率繞地球作等速率圓周運動。在運轉過程中，關於衛星的「速度、加速度與所受合力」之敘述，何者正確？",
        options: [
          { label: "A", text: "速度不變、加速度為零、合力為零" },
          { label: "B", text: "速率不變、速度方向不斷改變、合力恆指向地心" },
          { label: "C", text: "合力方向與速度方向相同，故維持等速率" },
          { label: "D", text: "受地球引力與向外的離心力達成兩力平衡" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "等速率圓周運動速率大小不變，但速度方向隨時沿切線改變，故屬於加速度運動。",
            "其合力即地球提供的萬有引力（向心力），方向恆指向地心且垂直切線速度。"
          ],
          conceptBasis: "等速率圓周運動必有指向圓心的向心加速度與向心力。",
          formula: "Fc ＝ GMm/r² 指向地心，且 Fc ⊥ v",
          optionAnalysis: {
            A: "速度是向量，方向改變即速度在改變，合力不為零。",
            B: "正確！速率定值、方向漸變、合力恆指向地心。",
            C: "合力若與速度同向會使衛星越跑越快，而非等速率圓周。",
            D: "衛星在慣性座標中只受指向地心的萬有引力，並無向外的平衡力。"
          }
        }
      },
      {
        id: "jh9-1-u2-s6",
        unitId: "jh9-1-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖銜接・電梯視重",
        stem: "[超綱延伸] 質量 50 公斤的小美站在電梯內的體重計上（取 g ＝ 10 m/s²）。當電梯以 2 m/s² 的加速度「鉛直向上加速」起動時，體重計顯示的讀數（相當於正向力）為多少牛頓？",
        options: [
          { label: "A", text: "400 N" },
          { label: "B", text: "500 N" },
          { label: "C", text: "600 N" },
          { label: "D", text: "700 N" }
        ],
        answer: "C",
        explanation: {
          steps: [
            "小美受向下重力 W ＝ mg ＝ 50 × 10 ＝ 500 N，以及體重計向上的支撐力（視重）N。",
            "向上加速時合力向上：N − W ＝ ma ⇒ N − 500 ＝ 50 × 2 ＝ 100 ⇒ N ＝ 600 N（超重現象）。"
          ],
          conceptBasis: "電梯向上加速時 N ＝ m(g ＋ a) ＞ mg；向下加速時 N ＝ m(g − a) ＜ mg。",
          formula: "N ＝ 50 × (10 ＋ 2) ＝ 600 N",
          optionAnalysis: {
            A: "400 N 是電梯以 2 m/s² 向下加速（失重）時的讀數。",
            B: "500 N 是電梯靜止或等速移動時的讀數。",
            C: "正確！向上加速需提供額外向上淨力 100 N，故視重 600 N。",
            D: "加法計算錯誤。"
          }
        }
      }
    ],

    "jh9-1-u3": [
      {
        id: "jh9-1-u3-s1",
        unitId: "jh9-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・做功判別",
        stem: "下列哪一個情境中，括號內指定的力對該物體所做的功「不為零」？",
        options: [
          { label: "A", text: "（手向上的力）提著 5 kg 購物袋在水平人行道等速行走 20 公尺" },
          { label: "B", text: "（地球重力）使人造衛星繞地球作等速率圓周運動一圈" },
          { label: "C", text: "（雙手推力）用力推一堵水泥牆 10 分鐘但牆壁紋風不動" },
          { label: "D", text: "（地球重力）使一顆蘋果從樹上自由落向地面" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "做功不為零須同時具備施力、位移，且力與位移不垂直。",
            "蘋果落下時，重力向下且位移向下（同向），故重力對蘋果做正功（位能轉動能）。"
          ],
          conceptBasis: "W ＝ F∥·s，力與位移平行同向做正功。",
          formula: "重力向下 ∥ 位移向下 ⇒ W ＞ 0",
          optionAnalysis: {
            A: "提力向上 ⊥ 水平位移 ⇒ W ＝ 0。",
            B: "重力指向地心 ⊥ 切線位移 ⇒ W ＝ 0。",
            C: "水泥牆位移 s ＝ 0 ⇒ W ＝ 0。",
            D: "正確！重力與下落位移同向，做正功。"
          }
        }
      },
      {
        id: "jh9-1-u3-s2",
        unitId: "jh9-1-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・動能比較",
        stem: "甲車質量 1000 公斤、車速 20 m/s；乙車質量 4000 公斤、車速 10 m/s。請問甲車與乙車的動能比 Ek甲：Ek乙 為多少？",
        options: [
          { label: "A", text: "1：1" },
          { label: "B", text: "1：2" },
          { label: "C", text: "2：1" },
          { label: "D", text: "1：4" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "Ek甲 ＝ ½ × 1000 × 20² ＝ 200000 J。",
            "Ek乙 ＝ ½ × 4000 × 10² ＝ 200000 J。",
            "兩車動能完全相等，比值為 1：1。"
          ],
          conceptBasis: "動能 Ek ＝ ½mv²，與質量成正比、與速率平方成正比。",
          formula: "(1000 × 400) ： (4000 × 100) ＝ 1 ： 1",
          optionAnalysis: {
            A: "正確！質量 1/4 倍但速度平方 4 倍，動能相等（1：1）。",
            B: "忘記將速度平方，誤算成 (1000×20)：(4000×10) ＝ 1：2。",
            C: "比例方向弄反。",
            D: "只比較了質量比 1：4。"
          }
        }
      },
      {
        id: "jh9-1-u3-s3",
        unitId: "jh9-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・動滑輪",
        stem: "利用一個「自身重量為 10 N」的動滑輪（不計繩重與軸摩擦），將重 70 N 的水泥袋等速垂直拉高 3 公尺。請問拉繩的手至少須施力多少牛頓？拉繩端移動的距離為多少公尺？",
        options: [
          { label: "A", text: "施力 35 N，拉繩 6 公尺" },
          { label: "B", text: "施力 40 N，拉繩 6 公尺" },
          { label: "C", text: "施力 40 N，拉繩 3 公尺" },
          { label: "D", text: "施力 80 N，拉繩 6 公尺" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "兩段向上的繩子共同承擔「水泥袋重＋動滑輪自重」＝ 70 ＋ 10 ＝ 80 N。",
            "故每段繩施力 F ＝ 80 ÷ 2 ＝ 40 N。",
            "動滑輪拉高 3 公尺時，兩側繩子各縮短 3 公尺，故手須拉繩 2 × 3 ＝ 6 公尺。"
          ],
          conceptBasis: "計入動滑輪重量時 F ＝ (W物 ＋ W輪)/2，且拉繩距離恆為 s ＝ 2h。",
          formula: "F ＝ (70 ＋ 10)/2 ＝ 40 N；s ＝ 2 × 3 ＝ 6 m",
          optionAnalysis: {
            A: "漏計動滑輪自身重量 10 N。",
            B: "正確！施力 40 N、拉繩距離 6 公尺。",
            C: "忘記動滑輪省力費時，拉繩距離須加倍。",
            D: "忘記除以承擔重量的兩段繩子。"
          }
        }
      },
      {
        id: "jh9-1-u3-s4",
        unitId: "jh9-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・輪軸機械",
        stem: "一個輪半徑 R ＝ 20 公分、軸半徑 r ＝ 5 公分的理想輪軸（如方向盤或絞盤）。若要在軸上等速吊起 120 N 的水桶，在輪上沿切線方向至少應施力多少牛頓？",
        options: [
          { label: "A", text: "20 N" },
          { label: "B", text: "30 N" },
          { label: "C", text: "60 N" },
          { label: "D", text: "480 N" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "輪軸本質為連續旋轉的槓桿，支點在圓心：F輪 × R ＝ W軸 × r。",
            "代入數值：F × 20 ＝ 120 × 5 ⇒ F ＝ 600 ÷ 20 ＝ 30 N。"
          ],
          conceptBasis: "輪軸施力於大輪可省力，遵守力矩平衡 F·R ＝ W·r。",
          formula: "F ＝ 120 × (5/20) ＝ 30 N",
          optionAnalysis: {
            A: "比例算錯。",
            B: "正確！半徑比 4：1，省力為 1/4 ＝ 30 N。",
            C: "誤算為省力一半。",
            D: "把輪與軸的位置弄反，變成費力 4 倍。"
          }
        }
      },
      {
        id: "jh9-1-u3-s5",
        unitId: "jh9-1-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・力矩多力",
        stem: "一根均勻木條長 80 公分、本身重 20 N（重心在正中央 40 公分處），支點設在距左端 30 公分處。欲使木條水平靜止，應在左端懸掛多重物體？",
        options: [
          { label: "A", text: "6.7 N" },
          { label: "B", text: "10 N" },
          { label: "C", text: "15 N" },
          { label: "D", text: "20 N" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "均勻木條重心在 40 cm 處，位於支點（30 cm）右側 40 − 30 ＝ 10 cm 處，產生順時針力矩 ＝ 20 × 10 ＝ 200 N·cm。",
            "左端距支點 30 cm，設左端掛重 W：逆時針力矩 W × 30 ＝ 200 ⇒ W ＝ 200/30 ≈ 6.7 N。"
          ],
          conceptBasis: "均勻物體自重可視為集中於幾何中心（重心），不可忽略自重力矩。",
          formula: "W × 30 ＝ 20 × (40 − 30) ⇒ W ＝ 20/3 ≈ 6.7 N",
          optionAnalysis: {
            A: "正確！200 ÷ 30 ＝ 6.67 ≈ 6.7 N。",
            B: "誤將重心力臂當成 15 cm。",
            C: "比例計算錯誤。",
            D: "誤以為左右兩側直接等重即可平衡。"
          }
        }
      },
      {
        id: "jh9-1-u3-s6",
        unitId: "jh9-1-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖銜接・功率與爬坡",
        stem: "[超綱延伸] 一輛電動貨車馬達以固定輸出功率 30000 W 沿筆直公路行駛。當車速維持 15 m/s 等速前進時，馬達輸出的牽引力為多少牛頓？若遇上陡坡改以 5 m/s 等速爬坡（功率不變），牽引力將變為多少？",
        options: [
          { label: "A", text: "2000 N；變為 6000 N" },
          { label: "B", text: "2000 N；變為 1000 N" },
          { label: "C", text: "4500 N；變為 1500 N" },
          { label: "D", text: "6000 N；變為 2000 N" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "由功率公式 P ＝ F × v ⇒ F ＝ P / v。",
            "v ＝ 15 m/s 時，F₁ ＝ 30000 ÷ 15 ＝ 2000 N。",
            "v ＝ 5 m/s 時，F₂ ＝ 30000 ÷ 5 ＝ 6000 N（速率降為 1/3，牽引力增為 3 倍）。"
          ],
          conceptBasis: "固定功率 P ＝ Fv 下，牽引力 F 與速率 v 成反比。",
          formula: "F₁ ＝ 30000/15 ＝ 2000 N；F₂ ＝ 30000/5 ＝ 6000 N",
          optionAnalysis: {
            A: "正確！降速換大牽引力，由 2000 N 增為 6000 N。",
            B: "誤以為速率降低牽引力也跟著變小。",
            C: "乘法與除法公式誤用。",
            D: "將前後兩數值順序對調。"
          }
        }
      }
    ],

    "jh9-2-u1": [
      {
        id: "jh9-2-u1-s1",
        unitId: "jh9-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・靜電起電",
        stem: "以絲絹摩擦玻璃棒後，玻璃棒帶正電、絲絹帶負電。關於此摩擦起電過程的微觀解釋，下列何者正確？",
        options: [
          { label: "A", text: "絲絹上的質子轉移到玻璃棒上" },
          { label: "B", text: "玻璃棒上的電子轉移到絲絹上" },
          { label: "C", text: "絲絹上的電子轉移到玻璃棒上" },
          { label: "D", text: "摩擦過程憑空產生了新的正電荷與負電荷" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "原子核內的質子不可移動，起電皆為電子轉移所致。",
            "玻璃棒失去帶負電的電子而帶正電，絲絹獲得電子而帶等量負電。"
          ],
          conceptBasis: "電荷守恆與電子轉移：失電子帶正電、得電子帶負電。",
          formula: "玻璃棒 (失去 e⁻ → ＋) ｜ 絲絹 (獲得 e⁻ → −)",
          optionAnalysis: {
            A: "固體中質子束縛於原子核，絕不會移動。",
            B: "正確！玻璃棒失去電子轉移到絲絹上。",
            C: "若電子移至玻璃棒，玻璃棒應帶負電。",
            D: "違反電荷守恆定律，電荷只能轉移不能憑空創造。"
          }
        }
      },
      {
        id: "jh9-2-u1-s2",
        unitId: "jh9-2-u1",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考實驗・電表接法",
        stem: "小晴想測量一個小燈泡在通路時的「電流大小」與「兩端電壓」，她手邊有安培計、伏特計與電池。下列接法何者完全正確？",
        options: [
          { label: "A", text: "安培計與燈泡串聯，伏特計與燈泡並聯" },
          { label: "B", text: "安培計與燈泡並聯，伏特計與燈泡串聯" },
          { label: "C", text: "安培計與伏特計皆與燈泡串聯" },
          { label: "D", text: "安培計與伏特計皆與燈泡並聯" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "安培計內電阻極小，必須與待測燈泡串聯以測出流經燈泡的電流。",
            "伏特計內電阻極大，必須與待測燈泡並聯以測出燈泡兩端的電位差。"
          ],
          conceptBasis: "安培計串聯（A 串）、伏特計並聯（V 並），且皆須正進負出。",
          formula: "A 串聯 ｜ V 並聯",
          optionAnalysis: {
            A: "正確！安培計串聯、伏特計並聯。",
            B: "安培計並聯會造成短路燒毀，伏特計串聯會使燈泡幾乎無電流不亮。",
            C: "伏特計串聯會阻斷電流。",
            D: "安培計並聯會短路危險。"
          }
        }
      },
      {
        id: "jh9-2-u1-s3",
        unitId: "jh9-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・串並聯混聯",
        stem: "將兩個 6 Ω 電阻先「並聯」，再與一個 5 Ω 電阻「串聯」，最後接上 16 V 的直流電源。請問通過 5 Ω 電阻的總電流為多少安培？",
        options: [
          { label: "A", text: "1 A" },
          { label: "B", text: "2 A" },
          { label: "C", text: "3.2 A" },
          { label: "D", text: "4 A" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "先算兩個 6 Ω 並聯的等效電阻：R並 ＝ 6 ÷ 2 ＝ 3 Ω。",
            "再與 5 Ω 串聯得總電阻：R總 ＝ 3 ＋ 5 ＝ 8 Ω。",
            "總電流 I ＝ V / R總 ＝ 16 ÷ 8 ＝ 2 A（全部流過串聯的 5 Ω 電阻）。"
          ],
          conceptBasis: "混聯電路先由內而外化簡並聯，再相加串聯總電阻。",
          formula: "R總 ＝ (6∥6) ＋ 5 ＝ 3 ＋ 5 ＝ 8 Ω ⇒ I ＝ 16/8 ＝ 2 A",
          optionAnalysis: {
            A: "誤以為兩個 6 Ω 並聯仍是 6 Ω 或相加為 12 Ω。",
            B: "正確！R總 ＝ 8 Ω，總電流 2 A。",
            C: "只算了 16 / 5 ＝ 3.2 A，漏算並聯電阻。",
            D: "等效電阻計算錯誤。"
          }
        }
      },
      {
        id: "jh9-2-u1-s4",
        unitId: "jh9-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・分流與電阻比",
        stem: "甲、乙兩根同材質、等長度的圓柱形銅線，甲的半徑是乙的 2 倍。若將甲、乙兩銅線「並聯」接於同一電池兩端，則流過甲與乙的電流比 I甲：I乙 為多少？",
        options: [
          { label: "A", text: "1：4" },
          { label: "B", text: "1：2" },
          { label: "C", text: "2：1" },
          { label: "D", text: "4：1" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "截面積 A ＝ πr²，甲半徑為乙的 2 倍，故甲截面積為乙的 2² ＝ 4 倍。",
            "因 R ∝ L/A，同長同材質下電阻比 R甲：R乙 ＝ 1：4。",
            "並聯時電壓相同，電流與電阻成反比，故 I甲：I乙 ＝ R乙：R甲 ＝ 4：1。"
          ],
          conceptBasis: "圓線截面積與半徑平方成正比；並聯分流與電阻成反比。",
          formula: "A甲/A乙 ＝ 4 ⇒ R甲/R乙 ＝ 1/4 ⇒ I甲/I乙 ＝ 4：1",
          optionAnalysis: {
            A: "求成了電阻比 R甲：R乙 ＝ 1：4，未取反比求電流比。",
            B: "忘記截面積與半徑平方成正比且未取反比。",
            C: "忘記截面積須對半徑平方。",
            D: "正確！甲較粗電阻為 1/4，並聯分得 4 倍電流（4：1）。"
          }
        }
      },
      {
        id: "jh9-2-u1-s5",
        unitId: "jh9-2-u1",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・非歐姆元件",
        stem: "某同學測量小鎢絲燈泡在不同電壓下的電流，發現當電壓提高時，燈絲溫度大幅上升，且 V/I 的比值（電阻）越來越大。下列敘述何者正確？",
        options: [
          { label: "A", text: "鎢絲燈泡在發光溫度劇變時仍完全遵守歐姆定律" },
          { label: "B", text: "金屬鎢絲的電阻隨溫度升高而變大" },
          { label: "C", text: "金屬鎢絲的電阻隨溫度升高而變小" },
          { label: "D", text: "這代表伏特計一定接錯了" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "歐姆定律僅在「溫度固定」的金屬導體上成立（V/I 為定值）。",
            "燈泡發光時溫度驟升，金屬原子熱振動加劇阻礙電子流動，故電阻 V/I 隨溫度升高而變大。"
          ],
          conceptBasis: "金屬導體電阻隨溫度上升而增大，屬非定溫情境。",
          formula: "溫度 T ↑ ⇒ 金屬電阻 R ＝ V/I ↑",
          optionAnalysis: {
            A: "因 V/I 不再為定值，發光時不呈現歐姆直線。",
            B: "正確！金屬電阻隨溫度升高而變大。",
            C: "電阻隨溫度升高變小是半導體或碳棒的特性，非金屬鎢絲。",
            D: "這是正常物理現象，非接線錯誤。"
          }
        }
      },
      {
        id: "jh9-2-u1-s6",
        unitId: "jh9-2-u1",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖銜接・克希荷夫節點",
        stem: "[超綱延伸] 在一複雜直流電路的某個節點 P 處，共有四條導線匯聚。測得導線甲有 5 A 流入節點、導線乙有 3 A 流入節點、導線丙有 6 A 流出節點。依據克希荷夫電流定律（電荷守恆），導線丁的電流大小與方向為何？",
        options: [
          { label: "A", text: "2 A 流入節點" },
          { label: "B", text: "2 A 流出節點" },
          { label: "C", text: "14 A 流出節點" },
          { label: "D", text: "0 A" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "依克希荷夫節點定律（電荷守恆）：流入總電流 ＝ 流出總電流。",
            "流入總電流 ＝ 5 ＋ 3 ＝ 8 A；目前流出 ＝ 6 A。",
            "故導線丁必須有 8 − 6 ＝ 2 A 流出節點。"
          ],
          conceptBasis: "節點處不累積電荷，ΣI入 ＝ ΣI出。",
          formula: "5 ＋ 3 ＝ 6 ＋ I丁 ⇒ I丁 ＝ 2 A 流出",
          optionAnalysis: {
            A: "若流入 2 A，流入總和變 10 A ≠ 流出 6 A。",
            B: "正確！流入 8 A ＝ 流出 6 A ＋ 2 A。",
            C: "誤將全部數值相加。",
            D: "違反電荷守恆。"
          }
        }
      }
    ],

    "jh9-2-u2": [
      {
        id: "jh9-2-u2-s1",
        unitId: "jh9-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・延長線安全",
        stem: "一條標示「110 V、15 A」的安全延長線，同時插上 800 W 的電鍋與 1000 W 的吹風機使用。關於此使用情境的安全性判斷，何者正確？",
        options: [
          { label: "A", text: "總功率 1800 W，超過安全上限 1650 W，會跳電或走火危險" },
          { label: "B", text: "總功率 1800 W，未超過 2200 W，非常安全" },
          { label: "C", text: "兩電器串聯，總電流小於 10 A，很安全" },
          { label: "D", text: "只要換成更粗的銅絲取代保險絲就能安心使用" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "延長線最大安全承載功率 P上限 ＝ 110 V × 15 A ＝ 1650 W。",
            "同時使用總功率 ＝ 800 ＋ 1000 ＝ 1800 W ＞ 1650 W（總電流 ≈ 16.4 A ＞ 15 A），已嚴重超載！"
          ],
          conceptBasis: "家用插座皆並聯，總功率等於各電器功率之和，不得超過 V × I上限。",
          formula: "P上限 ＝ 110 × 15 ＝ 1650 W ＜ 1800 W（超載）",
          optionAnalysis: {
            A: "正確！1800 W 超出 1650 W 上限，具過載危險。",
            B: "上限是 1650 W（110 × 15），非 2200 W。",
            C: "插座為並聯而非串聯。",
            D: "以銅絲取代保險絲會喪失過載熔斷保護，極易引發電線走火！"
          }
        }
      },
      {
        id: "jh9-2-u2-s2",
        unitId: "jh9-2-u2",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・電流熱效應",
        stem: "將 5 Ω 與 10 Ω 兩段電熱線「串聯」後接於直流電源通電 2 分鐘，並分別浸入兩杯質量與初溫皆相同的絕熱純水中。則 5 Ω 與 10 Ω 電熱線產生的熱能比 H₁：H₂ 為多少？",
        options: [
          { label: "A", text: "1：2" },
          { label: "B", text: "2：1" },
          { label: "C", text: "1：4" },
          { label: "D", text: "1：1" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "兩電熱線串聯，通過的電流 I 與通電時間 t 皆相同。",
            "由焦耳熱公式 H ＝ I²Rt 可知，I、t 相同時發熱量與電阻成正比：H₁：H₂ ＝ 5：10 ＝ 1：2。"
          ],
          conceptBasis: "串聯看 H ＝ I²Rt（H ∝ R）；並聯看 H ＝ (V²/R)t（H ∝ 1/R）。",
          formula: "H₁：H₂ ＝ R₁：R₂ ＝ 5：10 ＝ 1：2",
          optionAnalysis: {
            A: "正確！串聯電流同，發熱量與電阻成正比（1：2）。",
            B: "2：1 是兩電熱線「並聯」時的發熱量比。",
            C: "誤以為與電阻平方成正比。",
            D: "忽略兩者電阻不同。"
          }
        }
      },
      {
        id: "jh9-2-u2-s3",
        unitId: "jh9-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・鋅銅電池",
        stem: "關於鋅銅電池（負極鋅片浸於硫酸鋅溶液，正極銅片浸於硫酸銅溶液，中間以硝酸鉀鹽橋連接）放電時的敘述，下列何者錯誤？",
        options: [
          { label: "A", text: "外電路中電子由鋅片經導線流向銅片" },
          { label: "B", text: "放電一段時間後，鋅片質量減輕、銅片質量增加" },
          { label: "C", text: "若將鹽橋拔除，檢流計指針會立刻歸零" },
          { label: "D", text: "鹽橋內的硝酸根離子（NO₃⁻）會移向正極硫酸銅燒杯" }
        ],
        answer: "D",
        explanation: {
          steps: [
            "負極鋅片不斷氧化產生 Zn²⁺ 使鋅杯帶多餘正電，因此鹽橋內的負離子（NO₃⁻）必須移向「負極鋅杯」中和電性。",
            "正離子（K⁺）則移向「正極銅杯」補充被還原消耗的 Cu²⁺。"
          ],
          conceptBasis: "鹽橋離子移動口訣：正離子去正極，負離子去負極！",
          formula: "K⁺ → 正極銅杯；NO₃⁻ → 負極鋅杯",
          optionAnalysis: {
            A: "正確敘述（本題找錯誤）：電子由活性大的負極 Zn 流向正極 Cu。",
            B: "正確敘述：Zn 溶解變輕、Cu 析出變重。",
            C: "正確敘述：拔除鹽橋形成斷路，電流瞬間為 0。",
            D: "錯誤敘述（本題正解）！NO₃⁻ 帶負電，應移向「負極」硫酸鋅燒杯。"
          }
        }
      },
      {
        id: "jh9-2-u2-s4",
        unitId: "jh9-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・電解硫酸銅",
        stem: "以兩支惰性「碳棒」作為電極電解硫酸銅（CuSO₄）水溶液（非活性銅片電極），一段時間後可觀察到下列哪一現象？",
        options: [
          { label: "A", text: "負極碳棒表面析出紅褐色金屬銅，溶液藍色逐漸變淡" },
          { label: "B", text: "正極碳棒表面析出紅褐色金屬銅，溶液藍色不變" },
          { label: "C", text: "兩極皆產生大量氫氣，無金屬析出" },
          { label: "D", text: "正極碳棒質量大幅減少，溶液藍色變深" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "負極吸引 Cu²⁺ 還原析出紅褐色銅（Cu²⁺ ＋ 2e⁻ → Cu）。",
            "因正極是惰性「碳棒」而非銅片，無法氧化補充 Cu²⁺（改由水氧化產生氧氣 O₂），故溶液中 Cu²⁺ 越來越少，藍色逐漸變淡！"
          ],
          conceptBasis: "電解硫酸銅時，正極用銅片→藍色不變；正極用碳棒→正極冒氧氣且藍色變淡。",
          formula: "負極析 Cu；正極碳棒冒 O₂ ⇒ [Cu²⁺] ↓（藍色變淡）",
          optionAnalysis: {
            A: "正確！負極鍍上紅褐色銅，且因正極不補銅使藍色變淡。",
            B: "正極為氧化端，不會析出金屬銅。",
            C: "Cu²⁺ 比水更易還原，負極會先析出銅而非氫氣。",
            D: "惰性碳棒不會溶解成銅離子。"
          }
        }
      },
      {
        id: "jh9-2-u2-s5",
        unitId: "jh9-2-u2",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考素養・電能熱功轉換",
        stem: "一個電阻為 22 Ω 的電熱水壺接在 110 V 電源上加熱 500 公克的水（水的比熱為 1 cal/g·°C，1 卡 ＝ 4.2 焦耳）。若假設電能完全轉化為水吸收的熱量，通電 42 秒後水溫約上升幾 °C？",
        options: [
          { label: "A", text: "5 °C" },
          { label: "B", text: "11 °C" },
          { label: "C", text: "22 °C" },
          { label: "D", text: "46.2 °C" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "電熱水壺功率 P ＝ V²/R ＝ 110² / 22 ＝ 12100 / 22 ＝ 550 W。",
            "通電 42 秒產生的電能 E ＝ P × t ＝ 550 × 42 ＝ 23100 J。",
            "換算成卡：H ＝ 23100 ÷ 4.2 ＝ 5500 cal；由 H ＝ msΔT ⇒ 5500 ＝ 500 × 1 × ΔT ⇒ ΔT ＝ 11 °C。"
          ],
          conceptBasis: "結合電能 E ＝ (V²/R)t 與熱量公式 H ＝ msΔT（1 cal ＝ 4.2 J）。",
          formula: "ΔT ＝ (550 × 42 / 4.2) / 500 ＝ 5500 / 500 ＝ 11 °C",
          optionAnalysis: {
            A: "計算功率或熱量換算失誤。",
            B: "正確！5500 cal ÷ 500 g ＝ 11 °C。",
            C: "誤將水質量算少一半。",
            D: "忘記除以 4.2 焦耳／卡（直接拿 23100 ÷ 500 ＝ 46.2）。"
          }
        }
      },
      {
        id: "jh9-2-u2-s6",
        unitId: "jh9-2-u2",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖銜接・鉛蓄電池",
        stem: "[超綱延伸] 汽車常用的「鉛蓄電池（二次電池）」以鉛（Pb）為負極、二氧化鉛（PbO₂）為正極、稀硫酸（H₂SO₄）為電解液。關於鉛蓄電池「放電」與「充電」時的變化，下列何者正確？",
        options: [
          { label: "A", text: "放電時正負兩極皆生成硫酸鉛（PbSO₄）白色沉澱，兩極質量皆增加" },
          { label: "B", text: "放電時硫酸濃度越來越高，溶液 pH 值下降" },
          { label: "C", text: "充電時須將外接直流電源的正極接鉛蓄電池的負極" },
          { label: "D", text: "鉛蓄電池為一次電池，電量耗盡後無法充電重複使用" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "鉛蓄電池放電總反應：Pb ＋ PbO₂ ＋ 2H₂SO₄ → 2PbSO₄ ＋ 2H₂O。",
            "反應中兩極皆轉變為難溶的 PbSO₄ 附著於極板，故兩極質量皆增加；同時消耗 H₂SO₄ 產生水，使硫酸濃度降低、pH 上升。"
          ],
          conceptBasis: "鉛蓄電池放電兩極皆生成 PbSO₄（皆變重），充電時外電源正接正、負接負。",
          formula: "Pb ＋ PbO₂ ＋ 2H₂SO₄ ⇌ 2PbSO₄ ＋ 2H₂O",
          optionAnalysis: {
            A: "正確！放電時兩極皆生成 PbSO₄ 附著，兩極均變重。",
            B: "放電消耗硫酸並生水，濃度降低、pH 上升。",
            C: "充電時必須「正接正、負接負」，逼迫電子反向流回負極還原。",
            D: "鉛蓄電池是經典的「二次電池（可充電）」。"
          }
        }
      }
    ],

    "jh9-2-u3": [
      {
        id: "jh9-2-u3-s1",
        unitId: "jh9-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考素養・電磁鐵應用",
        stem: "將漆包線緊密纏繞在一根棒狀芯材上通以直流電製成電磁鐵，為了讓電磁鐵在「通電時磁力最強、斷電後又能立刻失去磁性放下廢鐵」，芯材最適合選用哪一種材料？",
        options: [
          { label: "A", text: "軟鐵棒" },
          { label: "B", text: "硬鋼棒" },
          { label: "C", text: "純銅棒" },
          { label: "D", text: "塑膠棒" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "軟鐵屬於暫時性鐵磁性材料，通電時極易磁化使磁場劇增，斷電後又能迅速消磁釋放鐵件。"
          ],
          conceptBasis: "軟鐵易磁化也易消磁（做電磁鐵）；鋼不易消磁（做永久磁鐵）。",
          formula: "軟鐵：通電強磁、斷電消磁",
          optionAnalysis: {
            A: "正確！軟鐵棒最符合通電強磁、斷電即放的電磁鐵需求。",
            B: "硬鋼棒斷電後會保留永久殘磁，無法順利放下廢鐵。",
            C: "銅非鐵磁性物質，無法增強磁場。",
            D: "塑膠非磁性物質，無增磁效果。"
          }
        }
      },
      {
        id: "jh9-2-u3-s2",
        unitId: "jh9-2-u3",
        difficulty: "basic",
        isExtended: false,
        sourceTag: "會考基礎・直流馬達",
        stem: "直流電動機（馬達）內部的「半圓形集電環（換向器）」最主要的功能是什麼？",
        options: [
          { label: "A", text: "將電池的直流電轉換成高壓交流電輸出" },
          { label: "B", text: "每當線圈轉過半圈時自動反轉線圈內電流方向，使線圈持續朝同一方向轉動" },
          { label: "C", text: "減少線圈的電阻以防止馬達發熱" },
          { label: "D", text: "在斷電時繼續提供電磁感應電流" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "若無半圓形換向器，線圈轉過鉛直面半圈後，左右兩邊受力方向會使線圈反向擺回而無法持續旋轉。",
            "集電半環每半圈切換一次電刷接觸面，自動反轉線圈電流方向，確保轉動力矩恆維持同方向。"
          ],
          conceptBasis: "集電半環（換向器）每轉半圈改變線圈電流方向，維持單向持續旋轉。",
          formula: "每轉 180° 反轉線圈電流 ⇒ 力矩方向不變",
          optionAnalysis: {
            A: "馬達是消耗電能轉成動能，並非升壓輸出裝置。",
            B: "正確！每半圈自動換向使線圈持續同向轉動。",
            C: "集電環並非用來降電阻。",
            D: "集電環不具發電或儲電功能。"
          }
        }
      },
      {
        id: "jh9-2-u3-s3",
        unitId: "jh9-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・電磁感應",
        stem: "將一個封閉螺線管與檢流計（G）串聯，手持條形磁鐵進行下列四種操作，哪一種操作「不會」讓檢流計指針發生偏轉？",
        options: [
          { label: "A", text: "將磁鐵 N 極快速插入螺線管內" },
          { label: "B", text: "將磁鐵靜置在螺線管正中央保持不動" },
          { label: "C", text: "將磁鐵不動，但把螺線管快速套向磁鐵" },
          { label: "D", text: "將磁鐵 S 極從螺線管內快速抽出" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "法拉第電磁感應的必要條件是「穿過線圈的磁場必須發生變化」。",
            "當磁鐵與線圈彼此相對靜止不動時，磁場毫無變化（ΔB ＝ 0），感應電流為 0，檢流計指針不偏轉。"
          ],
          conceptBasis: "僅在磁鐵與線圈發生「相對運動」改變磁通量時才產生感應電流。",
          formula: "ΔΦ ＝ 0 ⇒ I感應 ＝ 0",
          optionAnalysis: {
            A: "磁場增強，有感應電流。",
            B: "正確（本題找不偏轉）！相對靜止時磁場無變化，無感應電流。",
            C: "只要有「相對運動」磁場就會變化，一樣會產生感應電流！",
            D: "磁場減弱，有反向感應電流。"
          }
        }
      },
      {
        id: "jh9-2-u3-s4",
        unitId: "jh9-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考實驗・誤差與探究",
        stem: "某組同學用電子秤進行質量守恆與反應速率實驗，連續重複測量同一鐵塊三次得到 48.2 g、48.4 g、48.3 g，但事後才發現該電子秤在未放物體時即顯示「−1.5 g」（未歸零）。下列敘述何者正確？",
        options: [
          { label: "A", text: "取三次平均值 48.3 g 即可完全消除未歸零的誤差" },
          { label: "B", text: "此鐵塊較合理的真實質量約為 49.8 g，未歸零屬於系統誤差" },
          { label: "C", text: "此鐵塊較合理的真實質量約為 46.8 g" },
          { label: "D", text: "只要多量 50 次取平均，真實值就會自動收斂到 49.8 g" }
        ],
        answer: "B",
        explanation: {
          steps: [
            "空秤即顯示 −1.5 g，代表每個讀數都比真實值少了 1.5 g（系統誤差）。",
            "三次平均讀數為 48.3 g，加回偏移量 1.5 g 得真實質量約 48.3 ＋ 1.5 ＝ 49.8 g。"
          ],
          conceptBasis: "重複測量取平均只能減少隨機誤差，無法消除儀器未歸零造成的系統誤差。",
          formula: "真實值 ＝ 48.3 − (−1.5) ＝ 49.8 g",
          optionAnalysis: {
            A: "取平均無法消除固定偏移的系統誤差。",
            B: "正確！讀數偏低 1.5 g，修正後為 49.8 g。",
            C: "加減方向算反了（誤減 1.5 g）。",
            D: "不論重複測幾次，平均仍只會收斂在偏低的 48.3 g。"
          }
        }
      },
      {
        id: "jh9-2-u3-s5",
        unitId: "jh9-2-u3",
        difficulty: "standard",
        isExtended: false,
        sourceTag: "會考精熟・平行導線磁力",
        stem: "兩條互相平行的長直導線甲、乙相距數公分。若同時通以「方向相同（皆由南向北）」的強直流電，利用安培右手與右手開掌定則推論，兩導線之間會產生何種磁力作用？",
        options: [
          { label: "A", text: "互相吸引" },
          { label: "B", text: "互相排斥" },
          { label: "C", text: "沿南北方向錯開" },
          { label: "D", text: "沒有任何磁力作用" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "設甲在西、乙在東，兩者電流皆向北。由安培右手定則，甲導線在乙導線處產生的磁場方向為「鉛直向下」。",
            "對乙導線用右手開掌：大拇指向北（I）、四指鉛直向下（B），掌心指向西方（朝向甲）！同理甲受向東力，故兩導線「互相吸引」。"
          ],
          conceptBasis: "平行載流導線經典結論：同向電流互相吸引、反向電流互相排斥。",
          formula: "同向 I ⇒ 相吸 ｜ 反向 I ⇒ 相斥",
          optionAnalysis: {
            A: "正確！同向電流的兩平行導線互相吸引。",
            B: "互相排斥是「反向電流」的結果（別與靜電同性相斥混淆！）。",
            C: "磁力方向垂直導線，不會沿南北推擠。",
            D: "載流導線處於另一導線的磁場中，必受磁力作用。"
          }
        }
      },
      {
        id: "jh9-2-u3-s6",
        unitId: "jh9-2-u3",
        difficulty: "advanced",
        isExtended: true,
        sourceTag: "拔尖銜接・電磁煞車",
        stem: "[超綱延伸] 高鐵與遊樂園自由落體常採用無接觸磨損的「電磁渦電流煞車」：當鋁板快速通過強力磁鐵兩極間時會迅速減速。依據冷次定律與能量守恆，下列敘述何者正確？",
        options: [
          { label: "A", text: "鋁板內產生感應渦電流，所生磁力方向阻礙鋁板前進，並將動能轉為熱能" },
          { label: "B", text: "鋁是鐵磁性金屬，直接被磁鐵死死吸住而停下" },
          { label: "C", text: "此煞車即使在鋁板完全靜止時仍能提供最大制動力" },
          { label: "D", text: "若將鋁板換成絕緣塑膠板，煞車效果會更好" }
        ],
        answer: "A",
        explanation: {
          steps: [
            "導電鋁板切割磁場時內部產生封閉感應電流（渦電流），依冷次定律，渦電流受磁場作用力恆反抗相對運動（產生阻尼煞車力）。",
            "此過程將車體的動能透過鋁板電阻轉化為熱能散逸。"
          ],
          conceptBasis: "渦電流煞車是冷次定律與能量守恆的經典工程應用。",
          formula: "動能 → 感應渦電流電能 → 焦耳熱能",
          optionAnalysis: {
            A: "正確！冷次定律反抗運動，動能轉熱能。",
            B: "鋁並非鐵磁性物質，平常不被磁鐵吸引，純靠導電產生渦電流。",
            C: "靜止時磁通量無變化（ΔΦ ＝ 0），渦電流為 0，無制動力（故停穩仍需機械煞車）。",
            D: "絕緣塑膠板無法形成感應電流，完全沒有煞車效果。"
          }
        }
      }
    ]
  };

  /* ==================== 18 組確定性參數化產生器（每單元 3 組，含 12 組動態實驗讀圖題） ==================== */
  var generators = [
    /* ---------- Unit 1: jh9-1-u1 (3 組，含 2 組讀圖題) ---------- */
    {
      id: "jh9-sci-u1-vt-diff",
      templateId: "jh9-sci-u1-vt-diff",
      unitId: "jh9-1-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var vA = 12 + (v % 4) * 4;
        var vB = 4 + (v % 3) * 2;
        var dA = 2 * vA;
        var dB = 2 * vB;
        var diff = dA - dB;
        var w1 = vA - vB;
        var w2 = dA;
        var w3 = dA + dB;
        var yMax = vA + 4;
        var step = yMax / 4;
        var svg = renderLineChart({
          title: "甲、乙兩滑車由靜止等加速運動之 v-t 關係圖",
          xLabel: "時間 t (秒)",
          yLabel: "速度 v (m/s)",
          xMin: 0,
          xMax: 4,
          yMin: 0,
          yMax: yMax,
          xTicks: [0, 1, 2, 3, 4],
          yTicks: [0, step, step * 2, step * 3, yMax],
          series: [
            {
              name: "甲滑車",
              color: "#2563eb",
              points: [[0, 0], [2, vA / 2], [4, vA]]
            },
            {
              name: "乙滑車",
              color: "#dc2626",
              points: [[0, 0], [2, vB / 2], [4, vB]]
            }
          ]
        });
        var pack = buildOptions(
          { text: diff + " 公尺", analysis: "正確！讀圖得 4 秒末甲速 " + vA + " m/s（位移 ½×4×" + vA + " ＝ " + dA + " m），乙速 " + vB + " m/s（位移 ½×4×" + vB + " ＝ " + dB + " m），位移差為 " + dA + " − " + dB + " ＝ " + diff + " 公尺。" },
          [
            { text: w1 + " 公尺", analysis: "僅求出 4 秒末的速度差（" + vA + " − " + vB + " ＝ " + w1 + "），忘記計算 v-t 圖面積求位移。" },
            { text: w2 + " 公尺", analysis: "此為甲滑車的總位移 " + dA + " 公尺，忘記減去乙滑車的位移 " + dB + " 公尺。" },
            { text: w3 + " 公尺", analysis: "誤將兩滑車的位移相加（" + dA + " ＋ " + dB + " ＝ " + w3 + "），題目求的是位移差。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u1-vt-diff-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態讀圖題・雙車 v-t 面積差",
          stem: "如圖為甲、乙兩滑車同時從同一起點由靜止出發沿直線同向運動的速度－時間（v-t）關係圖。請由圖讀取數據並計算：經過 4 秒後，甲滑車比乙滑車多前進了多少公尺？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由 v-t 圖讀取 t ＝ 4 s 時，甲車末速為 " + vA + " m/s，乙車末速為 " + vB + " m/s。",
              "v-t 圖面積即位移：甲車位移 ＝ ½ × 4 × " + vA + " ＝ " + dA + " m；乙車位移 ＝ ½ × 4 × " + vB + " ＝ " + dB + " m。",
              "兩車位移差 ＝ " + dA + " − " + dB + " ＝ " + diff + " 公尺。"
            ],
            conceptBasis: "v-t 圖線與時間軸所圍三角形面積即為等加速度運動的位移。",
            formula: "Δx甲 − Δx乙 ＝ ½(4)(" + vA + " − " + vB + ") ＝ " + diff + " m",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u1-xt-speed",
      templateId: "jh9-sci-u1-xt-speed",
      unitId: "jh9-1-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var x1 = 20 + (v % 5) * 8;
        var x2 = 4 + (v % 4) * 4;
        var dist = 2 * x1 - x2;
        var ans = dist / 10;
        var w1 = x2 / 10;
        var w2 = x1 / 10;
        var w3 = (2 * x1) / 10;
        var yMax = x1 + 8;
        var yStep = yMax / 4;
        var svg = renderLineChart({
          title: "物體直線折返運動之位置－時間（x-t）圖",
          xLabel: "時間 t (秒)",
          yLabel: "位置 x (公尺)",
          xMin: 0,
          xMax: 10,
          yMin: 0,
          yMax: yMax,
          xTicks: [0, 2, 4, 6, 8, 10],
          yTicks: [0, yStep, yStep * 2, yStep * 3, yMax],
          series: [
            {
              name: "物體位置",
              color: "#0f766e",
              points: [[0, 0], [4, x1], [10, x2]]
            }
          ]
        });
        var pack = buildOptions(
          { text: fmtNum(ans) + " m/s", analysis: "正確！讀圖得前 4 秒前進 " + x1 + " m，後 6 秒折返 " + (x1 - x2) + " m，總路徑長 " + dist + " m，除以 10 秒得平均速率 " + fmtNum(ans) + " m/s。" },
          [
            { text: fmtNum(w1) + " m/s", analysis: "誤用總位移（" + x2 + " m）除以 10 秒，求出的是平均速度而非平均速率。" },
            { text: fmtNum(w2) + " m/s", analysis: "僅計入前 4 秒走過的 " + x1 + " m，漏算後 6 秒折返的路徑長。" },
            { text: fmtNum(w3) + " m/s", analysis: "誤以為物體折返回到原點 x ＝ 0 m。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u1-xt-speed-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態讀圖題・x-t 折返平均速率",
          stem: "如圖為某物體沿直線運動的位置－時間（x-t）關係圖。請由圖中讀取各時刻位置，求出此物體在 0 到 10 秒全程中的「平均速率」為多少 m/s？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由 x-t 圖讀取：t ＝ 0 s 在 0 m，t ＝ 4 s 到達最遠處 " + x1 + " m，t ＝ 10 s 折返停在 " + x2 + " m。",
              "總路徑長 ＝ " + x1 + " ＋ (" + x1 + " − " + x2 + ") ＝ " + dist + " 公尺。",
              "平均速率 ＝ 總路徑長 ÷ 總時間 ＝ " + dist + " ÷ 10 ＝ " + fmtNum(ans) + " m/s。"
            ],
            conceptBasis: "平均速率 ＝ 總路徑長 / 總時間，折返路段長度必須累加。",
            formula: "平均速率 ＝ (" + x1 + " ＋ " + (x1 - x2) + ") / 10 ＝ " + fmtNum(ans) + " m/s",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u1-brake",
      templateId: "jh9-sci-u1-brake",
      unitId: "jh9-1-u1",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var v0 = 12 + (v % 5) * 4;
        var a = (v % 2 === 0) ? 2 : 4;
        var t = v0 / a;
        var dx = (v0 * t) / 2;
        var w1 = dx / 2;
        var w2 = dx + t;
        var w3 = v0 * t;
        var pack = buildOptions(
          { text: dx + " 公尺", analysis: "正確！煞車時間 t ＝ " + v0 + " ÷ " + a + " ＝ " + t + " s，由 v² ＝ v₀² ＋ 2aΔx 或 v-t 面積得 Δx ＝ ½ × " + v0 + " × " + t + " ＝ " + dx + " 公尺。" },
          [
            { text: fmtNum(w1) + " 公尺", analysis: "位移公式多除以 2。" },
            { text: w2 + " 公尺", analysis: "誤將煞車距離與時間相加。" },
            { text: w3 + " 公尺", analysis: "計算 v-t 圖三角形面積時忘記乘以 ½。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u1-brake-v" + (v + 1),
          unitId: "jh9-1-u1",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "動態題・等減速煞車距離",
          stem: "[超綱延伸] 一輛轎車以 " + v0 + " m/s 等速行駛，發現前方路障後立即緊急煞車，以 " + a + " m/s² 的固定減速度等減速滑行直到完全停止。請問從開始煞車到停止的煞車距離為多少公尺？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由無時間公式 v² ＝ v₀² ＋ 2aΔx，停下時 v ＝ 0，加速度為 −" + a + " m/s²。",
              "Δx ＝ v₀² / (2|a|) ＝ " + v0 + "² / (2 × " + a + ") ＝ " + dx + " 公尺（煞車時間為 " + t + " 秒）。"
            ],
            conceptBasis: "等減速至靜止的煞車距離 Δx ＝ v₀²/(2|a|)。",
            formula: "Δx ＝ " + v0 + "² / (2 × " + a + ") ＝ " + dx + " m",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 2: jh9-1-u2 (3 組，含 2 組讀圖題) ---------- */
    {
      id: "jh9-sci-u2-af-chart",
      templateId: "jh9-sci-u2-af-chart",
      unitId: "jh9-1-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var mA = [2, 3, 4][v % 3];
        var mB = [6, 9, 12][v % 3];
        var aA36 = 36 / mA;
        var aB36 = 36 / mB;
        var sumM = mA + mB;
        var w1 = mA;
        var w2 = mB - mA;
        var w3 = mA * mB;
        var yMax = aA36 + 2;
        var yStep = yMax / 4;
        var svg = renderLineChart({
          title: "甲、乙兩物體在光滑水平面受水平力 F 之 a-F 關係圖",
          xLabel: "水平合力 F (N)",
          yLabel: "加速度 a (m/s²)",
          xMin: 0,
          xMax: 36,
          yMin: 0,
          yMax: yMax,
          xTicks: [0, 12, 24, 36],
          yTicks: [0, yStep, yStep * 2, yStep * 3, yMax],
          series: [
            {
              name: "物體甲",
              color: "#2563eb",
              points: [[0, 0], [12, 12 / mA], [24, 24 / mA], [36, aA36]]
            },
            {
              name: "物體乙",
              color: "#d97706",
              points: [[0, 0], [12, 12 / mB], [24, 24 / mB], [36, aB36]]
            }
          ]
        });
        var pack = buildOptions(
          { text: sumM + " 公斤", analysis: "正確！讀圖得 F ＝ 36 N 時甲加速度 " + aA36 + " m/s²（m甲 ＝ 36/" + aA36 + " ＝ " + mA + " kg），乙加速度 " + aB36 + " m/s²（m乙 ＝ 36/" + aB36 + " ＝ " + mB + " kg），總質量 ＝ " + mA + " ＋ " + mB + " ＝ " + sumM + " 公斤。" },
          [
            { text: w1 + " 公斤", analysis: "僅算出物體甲的質量，忘記加上物體乙的質量。" },
            { text: w2 + " 公斤", analysis: "求成了兩物體的質量差（m乙 − m甲），題目問的是質量總和。" },
            { text: w3 + " 公斤", analysis: "誤將兩物體質量相乘而非相加。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u2-af-chart-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態讀圖題・a-F 圖求質量",
          stem: "如圖為甲、乙兩物體置於光滑水平面上，受不同水平推力 F 作用時所測得的加速度 a 與推力 F 關係圖。請由圖中讀取數據，求出甲、乙兩物體的總質量（m甲 ＋ m乙）為多少公斤？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由圖讀取 F ＝ 36 N 時：物體甲 a ＝ " + aA36 + " m/s²；物體乙 a ＝ " + aB36 + " m/s²。",
              "由牛頓第二定律 m ＝ F / a：m甲 ＝ 36 ÷ " + aA36 + " ＝ " + mA + " kg；m乙 ＝ 36 ÷ " + aB36 + " ＝ " + mB + " kg。",
              "兩物體總質量 ＝ " + mA + " ＋ " + mB + " ＝ " + sumM + " 公斤。"
            ],
            conceptBasis: "a-F 圖中斜率為 1/m，故斜率越緩代表物體質量越大。",
            formula: "m甲 ＋ m乙 ＝ 36/" + aA36 + " ＋ 36/" + aB36 + " ＝ " + sumM + " kg",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u2-fric-bar",
      templateId: "jh9-sci-u2-fric-bar",
      unitId: "jh9-1-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var a3 = 4 + (v % 4);
        var a1 = a3 - 2;
        var a2 = a3 - 1;
        var a4 = a3 + 2;
        var ma = 2 * a3;
        var fric = 40 - ma;
        var w1 = a3;
        var w2 = ma;
        var w3 = 40 - a3;
        var svg = renderBarChart({
          title: "以 40 N 推力推 2 kg 木塊在四種粗糙面之加速度",
          yLabel: "加速度 a (m/s²)",
          bars: [
            { label: "甲平面", value: a1, color: "#64748b" },
            { label: "乙平面", value: a2, color: "#2563eb" },
            { label: "丙平面", value: a3, color: "#0f766e" },
            { label: "丁平面", value: a4, color: "#d97706" }
          ]
        });
        var pack = buildOptions(
          { text: fric + " N", analysis: "正確！讀圖得丙平面加速度為 " + a3 + " m/s²，淨合力 F合 ＝ 2 × " + a3 + " ＝ " + ma + " N，故動摩擦力 f ＝ 40 − " + ma + " ＝ " + fric + " N。" },
          [
            { text: w1 + " N", analysis: "直接將丙平面的加速度數值當作摩擦力。" },
            { text: w2 + " N", analysis: "求出的是木塊所受淨合力（ma ＝ " + ma + " N），忘記用推力 40 N 扣除。" },
            { text: w3 + " N", analysis: "計算合力時忘記乘以木塊質量 2 公斤。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u2-fric-bar-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態讀圖題・摩擦力與合力",
          stem: "小安將一個質量 2 公斤的木塊分別置於四種不同粗糙程度的水平面上，均施以相同的 40 N 水平推力，測得各平面的加速度如柱狀圖所示。請由圖讀取「丙平面」的數據，求出丙平面施於木塊的動摩擦力為多少牛頓？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取丙平面的加速度 a ＝ " + a3 + " m/s²。",
              "依 F合 ＝ ma 得丙平面木塊所受淨合力 ＝ 2 × " + a3 + " ＝ " + ma + " N。",
              "推力 − 動摩擦力 ＝ 淨合力 ⇒ 40 − f ＝ " + ma + " ⇒ f ＝ " + fric + " N。"
            ],
            conceptBasis: "粗糙平面上 F推 − f ＝ ma。",
            formula: "f ＝ 40 − (2 × " + a3 + ") ＝ " + fric + " N",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u2-coupled",
      templateId: "jh9-sci-u2-coupled",
      unitId: "jh9-1-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var m2 = 2 + (v % 3);
        var m1 = m2 + 2 + (v % 3);
        var a = 3 + (v % 3);
        var F = (m1 + m2) * a;
        var N = m2 * a;
        var w1 = a;
        var w2 = m1 * a;
        var w3 = F;
        var pack = buildOptions(
          { text: N + " N", analysis: "正確！整體法求得系統加速度 a ＝ " + F + " ÷ (" + m1 + "＋" + m2 + ") ＝ " + a + " m/s²；隔離右側乙木塊得接觸推力 N ＝ " + m2 + " × " + a + " ＝ " + N + " N。" },
          [
            { text: w1 + " N", analysis: "將系統共同加速度數值誤當作接觸推力。" },
            { text: w2 + " N", analysis: "此為左側甲木塊所受的淨合力（" + m1 + " × " + a + " ＝ " + w2 + " N），非甲推乙的力。" },
            { text: w3 + " N", analysis: "誤以為外推力未經分配而全部直接作用在乙木塊上。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u2-coupled-v" + (v + 1),
          unitId: "jh9-1-u2",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "動態題・連接體接觸內力",
          stem: "[超綱延伸] 光滑水平桌面上有甲（質量 " + m1 + " kg）、乙（質量 " + m2 + " kg）兩木塊左右緊靠。今以 " + F + " N 的水平向右推力推左側甲木塊，使兩者一起向右加速，則甲木塊施於乙木塊的接觸推力為多少牛頓？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "整體法：系統總質量 ＝ " + m1 + " ＋ " + m2 + " ＝ " + (m1 + m2) + " kg，共同加速度 a ＝ " + F + " ÷ " + (m1 + m2) + " ＝ " + a + " m/s²。",
              "隔離法：單獨看乙木塊（" + m2 + " kg），水平方向僅受甲對乙的推力 N，故 N ＝ " + m2 + " × " + a + " ＝ " + N + " N。"
            ],
            conceptBasis: "整體法求系統加速度，隔離法單獨分析受推動的末端木塊求內力。",
            formula: "a ＝ " + F + "/" + (m1 + m2) + " ＝ " + a + " m/s²；N ＝ " + m2 + " × " + a + " ＝ " + N + " N",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 3: jh9-1-u3 (3 組，含 2 組讀圖題) ---------- */
    {
      id: "jh9-sci-u3-energy-bar",
      templateId: "jh9-sci-u3-energy-bar",
      unitId: "jh9-1-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var Ug = 100 * (2 + (v % 4));
        var eff = [60, 70, 75, 80][v % 4];
        var Ek = (Ug * eff) / 100;
        var Q = Ug - Ek;
        var w1 = Ek;
        var w2 = Ug;
        var w3 = Ug + Ek;
        var svg = renderBarChart({
          title: "木塊自粗糙斜面頂端滑至底端之能量量測圖",
          yLabel: "能量 (焦耳 J)",
          bars: [
            { label: "頂端位能Ug", value: Ug, color: "#2563eb" },
            { label: "底端動能Ek", value: Ek, color: "#16a34a" }
          ]
        });
        var pack = buildOptions(
          { text: Q + " J", analysis: "正確！讀圖得頂端初始位能為 " + Ug + " J、底端末動能為 " + Ek + " J，減少的力學能即摩擦消耗轉化的熱能 Q ＝ " + Ug + " − " + Ek + " ＝ " + Q + " J。" },
          [
            { text: w1 + " J", analysis: "此為底端末動能 Ek，並非摩擦力消耗的熱能。" },
            { text: w2 + " J", analysis: "此為頂端初始重力位能 Ug。" },
            { text: w3 + " J", analysis: "誤將初始位能與末動能相加，違反能量守恆。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u3-energy-bar-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "動態讀圖題・功能定理與耗熱",
          stem: "[超綱延伸] 如圖為一木塊由粗糙斜面頂端靜止滑下至底端時，測得的頂端重力位能（Ug）與底端動能（Ek）柱狀圖。依能量守恆與功能定理，請由圖讀取數據並算出下滑過程中因摩擦轉化為熱能的能量為多少焦耳？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取：頂端重力位能 Ug ＝ " + Ug + " J，底端動能 Ek ＝ " + Ek + " J。",
              "減少的力學能全部轉為摩擦熱能：Q ＝ Ug − Ek ＝ " + Ug + " − " + Ek + " ＝ " + Q + " J（機械效率為 " + eff + "%）。"
            ],
            conceptBasis: "含摩擦力系統遵守能量守恆：初重力位能 ＝ 末動能 ＋ 摩擦生熱。",
            formula: "Q ＝ " + Ug + " − " + Ek + " ＝ " + Q + " J",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u3-power-chart",
      templateId: "jh9-sci-u3-power-chart",
      unitId: "jh9-1-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var P = 150 + (v % 6) * 50;
        var W8 = 8 * P;
        var w1 = P / 2;
        var w2 = 2 * P;
        var w3 = W8;
        var svg = renderLineChart({
          title: "起重機等速吊重物：所做功 W 與時間 t 關係圖",
          xLabel: "時間 t (秒)",
          yLabel: "做功 W (焦耳 J)",
          xMin: 0,
          xMax: 8,
          yMin: 0,
          yMax: W8,
          xTicks: [0, 2, 4, 6, 8],
          yTicks: [0, 2 * P, 4 * P, 6 * P, W8],
          series: [
            {
              name: "起重機做功",
              color: "#0f766e",
              points: [[0, 0], [2, 2 * P], [4, 4 * P], [6, 6 * P], [8, W8]]
            }
          ]
        });
        var pack = buildOptions(
          { text: P + " W", analysis: "正確！讀圖得 8 秒內共做功 " + W8 + " J，功率 P ＝ W / t ＝ " + W8 + " ÷ 8 ＝ " + P + " W。" },
          [
            { text: fmtNum(w1) + " W", analysis: "功率計算少了一半。" },
            { text: w2 + " W", analysis: "誤將 2 秒內的做功直接當作每秒功率（未除以 2）。" },
            { text: w3 + " W", analysis: "此為 8 秒內的總做功（焦耳），忘記除以時間 8 秒。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u3-power-chart-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態讀圖題・W-t 圖斜率求功率",
          stem: "如圖為一台小型電動起重機等速吊起貨物時，累積所做的功 W（焦耳）與時間 t（秒）的關係圖。請由圖讀取數據，求出此起重機的平均輸出功率為多少瓦特？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由 W-t 圖讀取：t ＝ 8 秒時累積做功 W ＝ " + W8 + " 焦耳。",
              "功率定義為單位時間內所做的功（即 W-t 圖斜率）：P ＝ " + W8 + " ÷ 8 ＝ " + P + " W。"
            ],
            conceptBasis: "功率 P ＝ W / t，在 W-t 圖中即為直線斜率。",
            formula: "P ＝ " + W8 + " / 8 ＝ " + P + " W",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u3-lever",
      templateId: "jh9-sci-u3-lever",
      unitId: "jh9-1-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var d1 = 20 + (v % 3) * 10;
        var k = 2 + (v % 3);
        var d2 = d1 * k;
        var F = 15 + (v % 5) * 5;
        var W = F * k;
        var w1 = F / 2;
        var w2 = W;
        var w3 = W * k;
        var pack = buildOptions(
          { text: F + " N", analysis: "正確！由力矩平衡 W × " + d1 + " ＝ F × " + d2 + "，解得 F ＝ " + W + " ÷ " + k + " ＝ " + F + " N。" },
          [
            { text: fmtNum(w1) + " N", analysis: "比例多除以 2。" },
            { text: w2 + " N", analysis: "忽略施力臂比抗力臂長 " + k + " 倍的省力效果。" },
            { text: w3 + " N", analysis: "將力臂比例乘反，誤算成費力 " + k + " 倍。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u3-lever-v" + (v + 1),
          unitId: "jh9-1-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・槓桿力矩平衡",
          stem: "一根不計重量的輕質槓桿，左端距離支點 " + d1 + " 公分處懸掛重 " + W + " N 的重物，右端距離支點 " + d2 + " 公分處向下施力 F 使其保持水平平衡。請問右端施力 F 應為多少牛頓？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "依轉動平衡條件（逆時針力矩 ＝ 順時針力矩）：W × d₁ ＝ F × d₂。",
              "代入數值：" + W + " × " + d1 + " ＝ F × " + d2 + " ⇒ F ＝ " + W + " ÷ " + k + " ＝ " + F + " N。"
            ],
            conceptBasis: "施力臂為抗力臂的 " + k + " 倍時，可省力為原重量的 1/" + k + "。",
            formula: "F ＝ " + W + " × (" + d1 + "/" + d2 + ") ＝ " + F + " N",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 4: jh9-2-u1 (3 組，含 2 組讀圖題) ---------- */
    {
      id: "jh9-sci-u4-iv-chart",
      templateId: "jh9-sci-u4-iv-chart",
      unitId: "jh9-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var iA = [3, 4, 6][v % 3];
        var iB = [1, 2, 3][v % 3];
        var totalI = iA + iB;
        var w1 = iB;
        var w2 = iA;
        var w3 = 2 * totalI;
        var yMax = iA + 2;
        var yStep = yMax / 4;
        var svg = renderLineChart({
          title: "甲、乙兩歐姆電阻之電流 I 與電壓 V 關係圖",
          xLabel: "電壓 V (伏特)",
          yLabel: "電流 I (安培)",
          xMin: 0,
          xMax: 12,
          yMin: 0,
          yMax: yMax,
          xTicks: [0, 4, 8, 12],
          yTicks: [0, yStep, yStep * 2, yStep * 3, yMax],
          series: [
            {
              name: "電阻甲",
              color: "#2563eb",
              points: [[0, 0], [6, iA / 2], [12, iA]]
            },
            {
              name: "電阻乙",
              color: "#dc2626",
              points: [[0, 0], [6, iB / 2], [12, iB]]
            }
          ]
        });
        var pack = buildOptions(
          { text: totalI + " A", analysis: "正確！並聯時兩電阻兩端皆為 12 V，讀圖得 I甲 ＝ " + iA + " A、I乙 ＝ " + iB + " A，故總電流 I總 ＝ " + iA + " ＋ " + iB + " ＝ " + totalI + " A。" },
          [
            { text: w1 + " A", analysis: "僅讀取了電阻乙的支路電流，漏加電阻甲的電流。" },
            { text: w2 + " A", analysis: "僅讀取了電阻甲的支路電流，漏加電阻乙的電流。" },
            { text: w3 + " A", analysis: "總電流誤多乘 2 倍。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u4-iv-chart-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態讀圖題・I-V 圖與並聯總電流",
          stem: "如圖為甲、乙兩歐姆電阻在定溫下測得的電流 I 與電壓 V 關係圖。若將甲、乙兩電阻「並聯」後接於 12 V 的直流電源兩端，請由圖讀取數據並算出電源輸出的總電流為多少安培？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "並聯電路各支路電壓皆等於電源電壓 12 V。",
              "由 I-V 圖讀取 V ＝ 12 V 時：流過甲的電流 I甲 ＝ " + iA + " A，流過乙的電流 I乙 ＝ " + iB + " A。",
              "並聯總電流 I總 ＝ I甲 ＋ I乙 ＝ " + iA + " ＋ " + iB + " ＝ " + totalI + " A。"
            ],
            conceptBasis: "並聯電路 V 相同、I總 ＝ I₁ ＋ I₂。",
            formula: "I總 ＝ " + iA + " ＋ " + iB + " ＝ " + totalI + " A",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u4-res-bar",
      templateId: "jh9-sci-u4-res-bar",
      unitId: "jh9-2-u1",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var sets = [
          [3, 6, 12, 12],
          [2, 4, 8, 16],
          [4, 8, 16, 16],
          [3, 6, 9, 18],
          [4, 6, 12, 24],
          [6, 12, 24, 24]
        ];
        var s = sets[v % sets.length];
        var r1 = s[0];
        var r2 = s[1];
        var r3 = s[2];
        var V = s[3];
        var i1 = V / r1;
        var i2 = V / r2;
        var i3 = V / r3;
        var totalI = i1 + i2 + i3;
        var w1 = i3;
        var w2 = i1;
        var w3 = 2 * totalI;
        var svg = renderBarChart({
          title: "三條並聯支路之電阻值量測柱狀圖（Ω）",
          yLabel: "電阻值 R (Ω)",
          bars: [
            { label: "支路 R₁", value: r1, color: "#2563eb" },
            { label: "支路 R₂", value: r2, color: "#0f766e" },
            { label: "支路 R₃", value: r3, color: "#d97706" }
          ]
        });
        var pack = buildOptions(
          { text: totalI + " A", analysis: "正確！讀圖得三電阻為 " + r1 + " Ω、" + r2 + " Ω、" + r3 + " Ω，並聯接 " + V + " V 得各支路電流 " + i1 + " A、" + i2 + " A、" + i3 + " A，總電流 ＝ " + totalI + " A。" },
          [
            { text: w1 + " A", analysis: "此僅為最大電阻支路 R₃ 的分流電流（" + V + "/" + r3 + " ＝ " + i3 + " A）。" },
            { text: w2 + " A", analysis: "此僅為最小電阻支路 R₁ 的分流電流（" + V + "/" + r1 + " ＝ " + i1 + " A）。" },
            { text: w3 + " A", analysis: "總電流誤多乘 2 倍。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u4-res-bar-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態讀圖題・三支路並聯分流",
          stem: "如圖為三個定值電阻 R₁、R₂、R₃ 的電阻值柱狀圖。若將這三個電阻「並聯」後接上一個 " + V + " V 的直流電源，請由圖讀取各電阻值並求出電源輸出的總電流為多少安培？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取：R₁ ＝ " + r1 + " Ω、R₂ ＝ " + r2 + " Ω、R₃ ＝ " + r3 + " Ω。",
              "各支路電壓皆為 " + V + " V，故 I₁ ＝ " + i1 + " A、I₂ ＝ " + i2 + " A、I₃ ＝ " + i3 + " A。",
              "總電流 I總 ＝ " + i1 + " ＋ " + i2 + " ＋ " + i3 + " ＝ " + totalI + " A。"
            ],
            conceptBasis: "並聯各支路獨立套用歐姆定律 I ＝ V/R 後相加得總電流。",
            formula: "I總 ＝ " + V + "/" + r1 + " ＋ " + V + "/" + r2 + " ＋ " + V + "/" + r3 + " ＝ " + totalI + " A",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u4-stretch",
      templateId: "jh9-sci-u4-stretch",
      unitId: "jh9-2-u1",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var r1 = 2 + (v % 4) * 2;
        var r2 = r1 + 2 + (v % 3) * 2;
        var I = 1 + (v % 3);
        var V = I * (r1 + r2);
        var v1 = I * r1;
        var v2 = I * r2;
        var w1 = v1 / 2;
        var w2 = v2;
        var w3 = V;
        var pack = buildOptions(
          { text: v1 + " V", analysis: "正確！串聯總電阻 ＝ " + r1 + " ＋ " + r2 + " ＝ " + (r1 + r2) + " Ω，電流 I ＝ " + V + "/" + (r1 + r2) + " ＝ " + I + " A，故 R₁ 分壓 V₁ ＝ " + I + " × " + r1 + " ＝ " + v1 + " V。" },
          [
            { text: fmtNum(w1) + " V", analysis: "分壓計算少算一半。" },
            { text: w2 + " V", analysis: "此為另一個電阻 R₂（" + r2 + " Ω）兩端的電壓。" },
            { text: w3 + " V", analysis: "誤以為串聯時每個電阻兩端皆等於電源總電壓 " + V + " V。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u4-stretch-v" + (v + 1),
          unitId: "jh9-2-u1",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態題・串聯分壓計算",
          stem: "將 R₁ ＝ " + r1 + " Ω 與 R₂ ＝ " + r2 + " Ω 兩個電阻「串聯」後接上 " + V + " V 的直流電源。請問電阻 R₁ 兩端的電壓降為多少伏特？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "串聯總電阻 R總 ＝ " + r1 + " ＋ " + r2 + " ＝ " + (r1 + r2) + " Ω。",
              "電路電流 I ＝ " + V + " ÷ " + (r1 + r2) + " ＝ " + I + " A。",
              "R₁ 兩端電壓 V₁ ＝ I × R₁ ＝ " + I + " × " + r1 + " ＝ " + v1 + " V。"
            ],
            conceptBasis: "串聯電路分壓與電阻成正比：V₁ ＝ V × R₁/(R₁ ＋ R₂)。",
            formula: "V₁ ＝ " + I + " × " + r1 + " ＝ " + v1 + " V",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 5: jh9-2-u2 (3 組，含 2 組讀圖題) ---------- */
    {
      id: "jh9-sci-u5-kwh-bar",
      templateId: "jh9-sci-u5-kwh-bar",
      unitId: "jh9-2-u2",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var e1 = 4 + (v % 4);
        var e2 = 2 + (v % 3);
        var e3 = 2;
        var e4 = 1;
        var dayKwh = e1 + e2 + e3 + e4;
        var rate = 3 + (v % 3);
        var cost = dayKwh * 30 * rate;
        var w1 = dayKwh * rate;
        var w2 = dayKwh * 30;
        var w3 = cost + 30 * rate;
        var svg = renderBarChart({
          title: "小華家四項電器每日平均耗電量柱狀圖（度／天）",
          yLabel: "每日耗電 (度)",
          bars: [
            { label: "冷氣機", value: e1, color: "#2563eb" },
            { label: "除濕機", value: e2, color: "#0f766e" },
            { label: "電冰箱", value: e3, color: "#d97706" },
            { label: "照明燈", value: e4, color: "#64748b" }
          ]
        });
        var pack = buildOptions(
          { text: cost + " 元", analysis: "正確！讀圖得每日總耗電 " + e1 + "＋" + e2 + "＋" + e3 + "＋" + e4 + " ＝ " + dayKwh + " 度，30 天共 " + (dayKwh * 30) + " 度，乘以每度 " + rate + " 元得 " + cost + " 元。" },
          [
            { text: w1 + " 元", analysis: "僅算出單日電費，忘記乘以 30 天。" },
            { text: w2 + " 元", analysis: "此為 30 天的總耗電度數（度），忘記乘以每度電費 " + rate + " 元。" },
            { text: w3 + " 元", analysis: "加總每日各電器耗電度數時多算了 1 度。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u5-kwh-bar-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態讀圖題・家電度數與電費",
          stem: "如圖為小華家四項主要電器每日平均耗電量（度）的柱狀圖。若以每度電費 " + rate + " 元計算，請由圖讀取數據並算出這四項電器連續使用 30 天的總電費為多少元？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取每日耗電：冷氣 " + e1 + " 度、除濕機 " + e2 + " 度、冰箱 " + e3 + " 度、照明 " + e4 + " 度。",
              "每日總耗電 ＝ " + e1 + " ＋ " + e2 + " ＋ " + e3 + " ＋ " + e4 + " ＝ " + dayKwh + " 度。",
              "30 天總電費 ＝ " + dayKwh + " × 30 × " + rate + " ＝ " + cost + " 元。"
            ],
            conceptBasis: "總電費 ＝ 每日耗電度數 × 天數 × 每度單價。",
            formula: "總電費 ＝ " + dayKwh + " × 30 × " + rate + " ＝ " + cost + " 元",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u5-heat-chart",
      templateId: "jh9-sci-u5-heat-chart",
      unitId: "jh9-2-u2",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var dT = 20 + (v % 5) * 10;
        var P = 5 * dT;
        var totalJ = 420 * dT;
        var w1 = dT;
        var w2 = 2 * P;
        var w3 = totalJ;
        var svg = renderLineChart({
          title: "定功率電熱器加熱 100 g 純水：水溫上升量 ΔT 與時間 t 圖",
          xLabel: "通電時間 t (秒)",
          yLabel: "水溫上升 ΔT (°C)",
          xMin: 0,
          xMax: 84,
          yMin: 0,
          yMax: dT,
          xTicks: [0, 21, 42, 63, 84],
          yTicks: [0, dT / 4, dT / 2, (3 * dT) / 4, dT],
          series: [
            {
              name: "水溫上升 ΔT",
              color: "#dc2626",
              points: [[0, 0], [21, dT / 4], [42, dT / 2], [63, (3 * dT) / 4], [84, dT]]
            }
          ]
        });
        var pack = buildOptions(
          { text: P + " W", analysis: "正確！讀圖得 84 秒水溫上升 " + dT + " °C，水吸熱 H ＝ 100 × 1 × " + dT + " × 4.2 ＝ " + totalJ + " J，功率 P ＝ " + totalJ + " ÷ 84 ＝ " + P + " W。" },
          [
            { text: w1 + " W", analysis: "直接把水溫上升度數當作電功率。" },
            { text: w2 + " W", analysis: "計算功率時係數多乘了 2 倍。" },
            { text: w3 + " W", analysis: "此為 84 秒內產生的總焦耳熱（J），忘記除以時間 84 秒。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u5-heat-chart-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態讀圖題・電流熱效應功率",
          stem: "如圖為以固定功率的電熱器加熱 100 公克純水（假設電能完全被水吸收，水比熱 1 cal/g·°C，1 卡 ＝ 4.2 焦耳）時，水溫上升量 ΔT 與通電時間 t 的關係圖。請由圖讀取數據，求出此電熱器的電功率為多少瓦特？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由折線圖讀取：通電 t ＝ 84 秒時，水溫上升 ΔT ＝ " + dT + " °C。",
              "水吸收的熱量 ＝ 100 × 1 × " + dT + " ＝ " + (100 * dT) + " cal ＝ " + totalJ + " J。",
              "電熱器功率 P ＝ E / t ＝ " + totalJ + " ÷ 84 ＝ " + P + " W。"
            ],
            conceptBasis: "電能轉熱能：P·t ＝ 4.2 × m·s·ΔT。",
            formula: "P ＝ (100 × 1 × " + dT + " × 4.2) / 84 ＝ " + P + " W",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u5-electro",
      templateId: "jh9-sci-u5-electro",
      unitId: "jh9-2-u2",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var nE = [0.2, 0.4, 0.6, 0.8, 1.0][v % 5];
        var ans = nE / 2;
        var w1 = nE / 4;
        var w2 = nE;
        var w3 = nE * 2;
        var pack = buildOptions(
          { text: fmtNum(ans) + " 莫耳", analysis: "正確！由 Cu²⁺ ＋ 2e⁻ → Cu 知每 2 mol 電子析出 1 mol 銅，故 " + fmtNum(nE) + " mol 電子可析出 " + fmtNum(ans) + " 莫耳金屬銅。" },
          [
            { text: fmtNum(w1) + " 莫耳", analysis: "誤將電子莫耳數除以 4。" },
            { text: fmtNum(w2) + " 莫耳", analysis: "忽略 Cu²⁺ 為二價離子需要 2 個電子，誤當成 1：1 比例。" },
            { text: fmtNum(w3) + " 莫耳", analysis: "將係數比例乘反了（應除以 2 而非乘以 2）。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u5-electro-v" + (v + 1),
          unitId: "jh9-2-u2",
          difficulty: "advanced",
          isExtended: true,
          sourceTag: "動態題・法拉第電解定量",
          stem: "[超綱延伸] 進行硫酸銅（CuSO₄）水溶液電鍍實驗時，外電路總共通過了 " + fmtNum(nE) + " 莫耳的電子。依據半反應 Cu²⁺ ＋ 2e⁻ → Cu，請問負極表面共可析出多少莫耳的金屬銅？",
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "負極還原半反應為 Cu²⁺ ＋ 2e⁻ → Cu，反應係數比 e⁻：Cu ＝ 2：1。",
              "析出銅莫耳數 ＝ 電子莫耳數 ÷ 2 ＝ " + fmtNum(nE) + " ÷ 2 ＝ " + fmtNum(ans) + " 莫耳。"
            ],
            conceptBasis: "電解產物莫耳數 ＝ 通過電子莫耳數 ÷ 離子價數。",
            formula: "n(Cu) ＝ " + fmtNum(nE) + " / 2 ＝ " + fmtNum(ans) + " mol",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },

    /* ---------- Unit 6: jh9-2-u3 (3 組，含 2 組讀圖題) ---------- */
    {
      id: "jh9-sci-u6-em-bar",
      templateId: "jh9-sci-u6-em-bar",
      unitId: "jh9-2-u3",
      difficulty: "basic",
      defaultCount: 3,
      build: function (v) {
        var k = 3 + (v % 4);
        var ans = 5 * k;
        var w1 = 3 * k;
        var w2 = 4 * k;
        var w3 = 6 * k;
        var svg = renderBarChart({
          title: "控制電流 1.5 A 與軟鐵棒：電磁鐵匝數與吸起迴紋針數",
          yLabel: "吸起迴紋針數 (根)",
          bars: [
            { label: "20 匝", value: k, color: "#64748b" },
            { label: "40 匝", value: 2 * k, color: "#2563eb" },
            { label: "60 匝", value: 3 * k, color: "#0f766e" },
            { label: "80 匝", value: 4 * k, color: "#d97706" }
          ]
        });
        var pack = buildOptions(
          { text: ans + " 根", analysis: "正確！讀圖得每增加 20 匝就多吸起 " + k + " 根迴紋針（正比規律），故 100 匝預估可吸起 5 × " + k + " ＝ " + ans + " 根。" },
          [
            { text: w1 + " 根", analysis: "此為 60 匝時的實驗讀數。" },
            { text: w2 + " 根", analysis: "此為 80 匝時的實驗讀數，忘記再往上推估 100 匝。" },
            { text: w3 + " 根", analysis: "推估時多加了一階（相當於 120 匝）。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u6-em-bar-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "basic",
          isExtended: false,
          sourceTag: "動態讀圖題・電磁鐵變因推論",
          stem: "如圖為某同學固定電流 1.5 A 與同一根軟鐵棒（控制變因），僅改變線圈纏繞匝數（操縱變因）所測得電磁鐵吸起迴紋針數量的柱狀圖。依圖中的線性規律，若將匝數增至 100 匝（尚未達磁飽和），預估約可吸起多少根迴紋針？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由柱狀圖讀取：20 匝吸 " + k + " 根、40 匝吸 " + (2 * k) + " 根、60 匝吸 " + (3 * k) + " 根、80 匝吸 " + (4 * k) + " 根。",
              "每增加 20 匝，吸起數量穩定增加 " + k + " 根。",
              "因此 100 匝預估可吸起 " + (4 * k) + " ＋ " + k + " ＝ " + ans + " 根。"
            ],
            conceptBasis: "控制變因下，線圈磁場強度與匝數成正比關係。",
            formula: "(100 / 20) × " + k + " ＝ " + ans + " 根",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u6-ind-chart",
      templateId: "jh9-sci-u6-ind-chart",
      unitId: "jh9-2-u3",
      difficulty: "standard",
      defaultCount: 3,
      build: function (v) {
        var s = 2 + (v % 4);
        var ans = 5 * s;
        var w1 = 2.5 * s;
        var w2 = 4 * s;
        var w3 = 10 * s;
        var yMax = 4 * s;
        var svg = renderLineChart({
          title: "法拉第電磁感應：磁鐵插入速率 v 與最大感應電流 I 圖",
          xLabel: "插入速率 v (cm/s)",
          yLabel: "感應電流 I (mA)",
          xMin: 0,
          xMax: 40,
          yMin: 0,
          yMax: yMax,
          xTicks: [0, 10, 20, 30, 40],
          yTicks: [0, s, 2 * s, 3 * s, 4 * s],
          series: [
            {
              name: "感應電流 I",
              color: "#dc2626",
              points: [[0, 0], [10, s], [20, 2 * s], [30, 3 * s], [40, 4 * s]]
            }
          ]
        });
        var pack = buildOptions(
          { text: ans + " mA", analysis: "正確！讀圖得速率每增 10 cm/s，感應電流增 " + s + " mA（正比），故 50 cm/s 時預估為 5 × " + s + " ＝ " + ans + " mA。" },
          [
            { text: fmtNum(w1) + " mA", analysis: "比例少算了一半。" },
            { text: w2 + " mA", analysis: "此為 40 cm/s 時的讀數，未推估至 50 cm/s。" },
            { text: w3 + " mA", analysis: "比例倍數多乘了 2 倍。" }
          ],
          v
        );
        return {
          id: "jh9-sci-u6-ind-chart-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "standard",
          isExtended: false,
          sourceTag: "動態讀圖題・電磁感應速率分析",
          stem: "如圖為探究電磁感應時，固定線圈匝數與磁鐵強度，改變條形磁鐵插入線圈的速率 v（cm/s）所測得最大感應電流 I（mA）的關係圖。請由圖判讀比例規律，預測當插入速率提高至 50 cm/s 時，最大感應電流約為多少 mA？",
          svgDiagram: svg,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "由折線圖讀取：過原點斜直線代表感應電流 I 與插入速率 v 成正比，且 40 cm/s 對應 " + (4 * s) + " mA（每 10 cm/s 對應 " + s + " mA）。",
              "速率為 50 cm/s 時，預估感應電流 ＝ 5 × " + s + " ＝ " + ans + " mA。"
            ],
            conceptBasis: "磁場變化越快（插入速率越大），感應電流越大（呈正比線性關係）。",
            formula: "I(50) ＝ (50 / 10) × " + s + " ＝ " + ans + " mA",
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    },
    {
      id: "jh9-sci-u6-var",
      templateId: "jh9-sci-u6-var",
      unitId: "jh9-2-u3",
      difficulty: "advanced",
      defaultCount: 3,
      build: function (v) {
        var cases = [
          {
            stem: "水平長直導線通以「由東向西」的直流電，依安培右手定則，導線「正上方」磁針的 N 極將指向哪個方向？",
            ans: "北方",
            w1: "南方",
            w2: "東方",
            w3: "西方",
            aAns: "正確！右手大拇指向西，四指在導線正上方指向北方。",
            a1: "南方是導線「正下方」的磁場方向。",
            a2: "磁場與導線垂直，不會指向東方。",
            a3: "磁場與電流垂直，不會與電流同向。"
          },
          {
            stem: "水平導線置於「由南指向北」的均勻磁場中，當通以「由東向西」的電流時，依右手開掌定則，導線所受磁力方向為何？",
            ans: "鉛直向上",
            w1: "鉛直向下",
            w2: "水平向北",
            w3: "水平向南",
            aAns: "正確！大拇指向西（I）、四指向北（B），掌心朝鉛直向上。",
            a1: "鉛直向下是電流向東或誤用左手時的結果。",
            a2: "磁力必垂直於磁場，不會向北。",
            a3: "磁力不會沿磁場反方向向南。"
          },
          {
            stem: "[超綱延伸] 將條形磁鐵的 N 極由左側快速「靠近」靜止螺線管時，依據冷次定律，螺線管左端會感應出何種磁極與作用力？",
            ans: "感應出 N 極，排斥磁鐵",
            w1: "感應出 S 極，吸引磁鐵",
            w2: "感應出 N 極，吸引磁鐵",
            w3: "感應出 S 極，排斥磁鐵",
            aAns: "正確！依冷次定律「來拒去留」，N 極靠近時線圈左端感應 N 極排斥阻擋。",
            a1: "這是 N 極「抽離」時的去留反應。",
            a2: "同性極（N 與 N）必為排斥而非吸引。",
            a3: "異性極（N 與 S）必為吸引而非排斥。"
          },
          {
            stem: "[超綱延伸] 一顆帶正電的質子水平向右垂直射入「垂直穿出紙面」的均勻磁場中，依據勞倫茲力與右手開掌定則，質子瞬間將朝哪個方向偏轉？",
            ans: "向下偏轉",
            w1: "向上偏轉",
            w2: "向左反彈",
            w3: "維持直線不偏轉",
            aAns: "正確！正電荷向右即 I 向右、四指穿出紙面（B），右手掌心朝下，故向下偏轉。",
            a1: "向上偏轉是磁場「垂直進入紙面」或負電荷時的結果。",
            a2: "磁力恆垂直速度，不會使粒子直接反向彈回。",
            a3: "速度與磁場垂直時必受最大勞倫茲力 F ＝ qvB。"
          }
        ];
        var c = cases[v % cases.length];
        var pack = buildOptions(
          { text: c.ans, analysis: c.aAns },
          [
            { text: c.w1, analysis: c.a1 },
            { text: c.w2, analysis: c.a2 },
            { text: c.w3, analysis: c.a3 }
          ],
          v
        );
        return {
          id: "jh9-sci-u6-var-v" + (v + 1),
          unitId: "jh9-2-u3",
          difficulty: "advanced",
          isExtended: (v % cases.length) >= 2,
          sourceTag: "動態題・電磁方向定則綜合",
          stem: c.stem,
          options: pack.options,
          answer: pack.answer,
          explanation: {
            steps: [
              "辨識題目屬於安培右手（找磁場）、右手開掌（找受力）或冷次定律（來拒去留）。",
              "套用對應右手定則驗證方向，得出正確答案為「" + c.ans + "」。"
            ],
            conceptBasis: "電磁學三大方向判別定則：安培右手、右手開掌與冷次定律。",
            formula: "答案：" + c.ans,
            optionAnalysis: pack.optionAnalysis
          }
        };
      }
    }
  ];

  window.JH_SCIENCE_EXTRA_G9 = {
    gradeId: "jh9",
    staticByUnit: staticByUnit,
    generators: generators
  };
})();
