(function () {
  "use strict";

  var LETTERS = ["A", "B", "C", "D"];

  function fmt(val, dec) {
    if (!isFinite(val)) return "0";
    var d = dec === undefined ? 1 : dec;
    var s = Number(val).toFixed(d);
    if (d > 0) s = s.replace(/\.?0+$/, "");
    return s === "-0" ? "0" : s;
  }

  /* 確定性選項配置與碰撞去重：確保 4 選項嚴格互異、答案均勻分布 A/B/C/D */
  function buildChoiceObj(correctText, correctExp, distractors, variantIndex, slotOffset, fallbackUnit) {
    var used = {};
    used[correctText] = true;
    var cleanDistractors = [];
    for (var i = 0; i < distractors.length && cleanDistractors.length < 3; i++) {
      var dText = String(distractors[i].text);
      var dExp = String(distractors[i].exp);
      var guard = 1;
      while (used[dText] && guard < 20) {
        var m = dText.match(/^(-?\d+(?:\.\d+)?)(.*)$/);
        if (m) {
          var bumped = Number(m[1]) + guard * (Number(m[1]) >= 10 ? 2 : 0.5);
          dText = fmt(bumped, 2) + m[2];
        } else {
          dText = dText + " (" + guard + ")";
        }
        guard += 1;
      }
      used[dText] = true;
      cleanDistractors.push({ text: dText, exp: dExp });
    }
    while (cleanDistractors.length < 3) {
      var extra = fmt((cleanDistractors.length + 7) * 1.5, 1) + (fallbackUnit ? " " + fallbackUnit : "");
      if (!used[extra]) {
        used[extra] = true;
        cleanDistractors.push({ text: extra, exp: "數值未依正確物理關係推導。" });
      }
    }

    var ansIdx = Math.abs(Math.floor(variantIndex) + (slotOffset || 0)) % 4;
    var options = [];
    var optionAnalysis = {};
    var dCursor = 0;
    for (var k = 0; k < 4; k++) {
      var lb = LETTERS[k];
      if (k === ansIdx) {
        options.push({ label: lb, text: correctText });
        optionAnalysis[lb] = correctExp;
      } else {
        options.push({ label: lb, text: cleanDistractors[dCursor].text });
        optionAnalysis[lb] = cleanDistractors[dCursor].exp;
        dCursor += 1;
      }
    }
    return {
      options: options,
      answer: LETTERS[ansIdx],
      optionAnalysis: optionAnalysis
    };
  }

  window.PHYSICS_EXTRA_G2 = {
    gradeId: "p2",
    staticByUnit: {
      /* ================================================================
         Unit 1: p2-1-u1 素養與實驗分析題 (6 題：A2 B2 C1 D1)
         ================================================================ */
      "p2-1-u1": [
        {
          id: "phys-p2-1-u1-lit1",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科實驗素養",
          stem: "某小組以數位光電計時器（最小顯示刻度 0.001 s）重複測量同一單擺週期 100 次，算得 A 類不確定度為 uA = 0.0040 s。若欲將組合標準不確定度 uC 顯著減半，下列哪一項改進措施最有效？",
          options: [
            { label: "A", text: "將重複測量次數增加至 400 次，並維持同一計時器" },
            { label: "B", text: "改用解析度為 0.0001 s 的高精度計時器，測量次數維持 100 次" },
            { label: "C", text: "直接將 B 類不確定度視為零以縮小組合誤差" },
            { label: "D", text: "改以單次量測搭配更長擺線即可消除 A 類不確定度" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "先估計 B 類不確定度：uB = 0.001 / (2√3) ≈ 0.00029 s，遠小於 uA = 0.0040 s。",
              "故總不確定度 uC = √(uA² + uB²) ≈ uA，誤差主導項為 A 類統計分散度。",
              "因 uA = s / √N，將量測次數 N 由 100 增為 400 次（4 倍），uA 即減半為 0.0020 s，最能有效降低 uC。"
            ],
            conceptBasis: "組合不確定度受較大項主導；增加量測次數 N 可依 1/√N 縮小 uA。",
            optionAnalysis: {
              A: "正確，uA 主導總不確定度，N 增為 4 倍可使 uA 與 uC 減半。",
              B: "uB 原本已比 uA 小一個數量級，提升儀器刻度對 uC 幾乎無幫助。",
              C: "B 類不確定度由儀器物理刻度決定，不可任意忽略，且其貢獻原本就極小。",
              D: "單次量測無法計算統計分散度，並非消除隨機誤差。"
            }
          }
        },
        {
          id: "phys-p2-1-u1-lit2",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科素養·運動攝影",
          stem: "在「頻閃攝影記錄平拋運動」實驗中，閃光燈頻率為 20 Hz（每 0.05 s 閃光一次），相片上量得某鋼珠連續三個相鄰閃光位置之水平間距皆為 10.0 cm，鉛直高度依序下降 2.45 cm 與 4.90 cm（相鄰兩段鉛直位移差 Δy = 2.45 cm）。由此數據推算鋼珠的水平初速 v0 與實驗測得之重力加速度 g 各為何？",
          options: [
            { label: "A", text: "v0 = 1.0 m/s，g = 9.8 m/s²" },
            { label: "B", text: "v0 = 2.0 m/s，g = 9.8 m/s²" },
            { label: "C", text: "v0 = 2.0 m/s，g = 4.9 m/s²" },
            { label: "D", text: "v0 = 0.5 m/s，g = 9.8 m/s²" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "時間間隔 Δt = 1 / 20 = 0.05 s。",
              "水平初速 v0 = Δx / Δt = 0.10 m / 0.05 s = 2.0 m/s。",
              "鉛直等加速度滿足 Δy = g (Δt)² → g = 0.0245 / (0.05)² = 0.0245 / 0.0025 = 9.8 m/s²。"
            ],
            conceptBasis: "頻閃平拋實驗：v0 = Δx/Δt，g = Δ(Δy)/(Δt)²。",
            optionAnalysis: {
              A: "水平初速少算 2 倍。",
              B: "正確，v0 = 2.0 m/s 且 g = 9.8 m/s²。",
              C: "鉛直位移差 Δy = g(Δt)² 誤多乘了 1/2 導致 g 減半。",
              D: "誤將 Δx 乘以 Δt 而非除以 Δt。"
            }
          }
        },
        {
          id: "phys-p2-1-u1-lit3",
          difficulty: "basic",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "生活素養·雨滴相對速度",
          stem: "無風的雨天裡，雨滴相對於地面以 8 m/s 鉛直落下。當一輛公車以 6 m/s 等速向東行駛時，車內乘客透過側窗觀察到雨滴的運動軌跡為何？",
          options: [
            { label: "A", text: "鉛直向下，速率 8 m/s" },
            { label: "B", text: "偏向東下方，速率 10 m/s" },
            { label: "C", text: "偏向西下方，與鉛直線夾 37°，速率 10 m/s" },
            { label: "D", text: "偏向西下方，速率 14 m/s" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "雨滴相對公車的速度 v雨/車 = v雨 − v車。",
              "v雨 = (0, −8) m/s，−v車 = (−6, 0) m/s（向西 6 m/s）。",
              "合速度大小 √(6² + 8²) = 10 m/s，偏向西下方，與鉛直線夾角 tanθ = 6/8 = 3/4 → θ = 37°。"
            ],
            conceptBasis: "相對速度向量減法 vA/B = vA − vB。",
            optionAnalysis: {
              A: "忽略觀察者自身向東運動的速度。",
              B: "將 −v車 的方向弄反，變成向東偏移。",
              C: "正確，偏向西下方 37° 且相對速率為 10 m/s。",
              D: "將正交向量直接純量相加 8 + 6 = 14。"
            }
          }
        },
        {
          id: "phys-p2-1-u1-lit4",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "生活素養·消防水柱",
          stem: "消防車水槍以固定初速 v0 噴水滅火（忽略空氣阻力），若欲撲滅同一水平距離處之起火點，水槍調整至仰角 30° 與仰角 60° 皆能精準命中目標。比較這兩種仰角的水柱，下列何者正確？",
          options: [
            { label: "A", text: "兩者水柱在空中的飛行時間相等" },
            { label: "B", text: "仰角 30° 的水柱最高點高度較高" },
            { label: "C", text: "仰角 60° 的水柱落地速率較大" },
            { label: "D", text: "仰角 60° 的水柱飛行時間是仰角 30° 的 √3 倍" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "互餘仰角 30° 與 60° 具相同水平射程 R。",
              "飛行時間 T = 2v0 sinθ / g，故 T60° / T30° = sin60° / sin30° = (√3/2) / (1/2) = √3。",
              "同高度落地時，由力學能守恆知兩者落地速率皆等於初速 v0。"
            ],
            conceptBasis: "同初速互餘仰角斜拋：R 相同，T ∝ sinθ，H ∝ sin²θ。",
            optionAnalysis: {
              A: "射程相同不代表飛行時間相同，高拋軌跡滯空更久。",
              B: "最大高度 H ∝ sin²θ，應為 60° 較高（為 30° 的 3 倍）。",
              C: "忽略阻力時，同高度落回地面之速率皆與初速 v0 相等。",
              D: "正確，sin60° / sin30° = √3。"
            }
          }
        },
        {
          id: "phys-p2-1-u1-lit5",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 科技素養·離心機",
          stem: "[超綱延伸] 生醫實驗室的高速離心機轉子半徑為 10 cm，運轉轉速為 6000 rpm（每分鐘 6000 轉）。樣品管內細胞所承受的向心加速度約為地表重力加速度 g（取 10 m/s²，π² ≈ 10）的多少倍？",
          options: [
            { label: "A", text: "約 4000 倍" },
            { label: "B", text: "約 400 倍" },
            { label: "C", text: "約 1000 倍" },
            { label: "D", text: "約 40000 倍" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "轉頻 f = 6000 / 60 = 100 Hz，角速度 ω = 2πf = 200π rad/s。",
              "半徑 R = 0.10 m，向心加速度 ac = ω² R = (200π)² × 0.10 = 40000 π² × 0.10 ≈ 40000 m/s²。",
              "換算為重力加速度倍數：ac / g = 40000 / 10 = 4000 倍（4000 g）。"
            ],
            conceptBasis: "高轉速圓周加速度 ac = 4π²f²R，單位務必換算為 SI 制（Hz 與 m）。",
            optionAnalysis: {
              A: "正確，ac ≈ 40000 m/s²，約為 4000 g。",
              B: "忘記乘上 π² ≈ 10 導致少 10 倍。",
              C: "漏掉 ω = 2πf 中的係數 2² = 4。",
              D: "忘記將半徑 10 cm 換算為 0.10 m，或未除以 g = 10。"
            }
          }
        },
        {
          id: "phys-p2-1-u1-lit6",
          difficulty: "advanced",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科素養·投籃軌跡",
          stem: "某籃球員在距離籃框水平距離 4.0 m 處出手投籃，籃球出手高度與籃框同高，若球以仰角 45° 空心入網（取 g = 10 m/s²），則籃球飛至軌跡最高點時的速率約為何？",
          options: [
            { label: "A", text: "√40 m/s" },
            { label: "B", text: "√20 m/s" },
            { label: "C", text: "√10 m/s" },
            { label: "D", text: "0 m/s" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "由斜拋射程公式 R = v0² sin(2θ) / g，代入 R = 4.0 m、θ = 45°（sin90° = 1）、g = 10 m/s²。",
              "得 v0² = 40 → v0 = √40 m/s。",
              "最高點速率即水平分速 vx = v0 cos45° = √40 × (1/√2) = √20 m/s。"
            ],
            conceptBasis: "斜拋射程求初速後，最高點速率為 v0 cosθ。",
            optionAnalysis: {
              A: "√40 m/s 為出手初速 v0，非最高點速率。",
              B: "正確，最高點速率為 v0 cos45° = √20 m/s。",
              C: "多除以一次 √2。",
              D: "誤將斜拋最高點當成鉛直上拋最高點（vy = 0 但 vx ≠ 0）。"
            }
          }
        }
      ],

      /* ================================================================
         Unit 2: p2-1-u2 素養與實驗分析題 (6 題：A1 B1 C2 D2)
         ================================================================ */
      "p2-1-u2": [
        {
          id: "phys-p2-1-u2-lit1",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科實驗素養·牛頓第二定律",
          stem: "在「驗證牛頓第二定律」滑車實驗中，將總質量 M 的滑車置於水平軌道上，以細繩跨過定滑輪懸掛質量 m 的砝碼盤。實驗常近似把砝碼重力 mg 直接當成滑車所受繩張力 T，若欲使此近似的相對誤差小於 5%，則質量比 M / m 至少應滿足何種條件？",
          options: [
            { label: "A", text: "M / m > 5" },
            { label: "B", text: "M / m > 10" },
            { label: "C", text: "M / m > 19" },
            { label: "D", text: "只要軌道完全光滑即無任何誤差" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "精確連接體繩張力為 T = [M / (M + m)] mg。",
              "以 mg 近似 T 的相對誤差為 (mg − T) / mg = m / (M + m)。",
              "要求 m / (M + m) < 0.05 = 1/20 → M + m > 20m → M / m > 19。"
            ],
            conceptBasis: "滑車實驗中 T = Mmg/(M+m)，僅當 M ≫ m 時繩張力才趨近 mg。",
            optionAnalysis: {
              A: "M / m = 5 時誤差高達 1/6 ≈ 16.7%。",
              B: "M / m = 10 時誤差為 1/11 ≈ 9.1%，仍大於 5%。",
              C: "正確，m / (M + m) < 1/20 對應 M / m > 19。",
              D: "即使軌道完全光滑，砝碼向下加速仍必然使 T < mg。"
            }
          }
        },
        {
          id: "phys-p2-1-u2-lit2",
          difficulty: "basic",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "生活素養·高鐵電梯感測",
          stem: "某生搭乘高樓電梯自 1 樓直達 50 樓，開啟手機內建加速規記錄鉛直方向視重比值（N / mg）隨時間變化。從啟動、等速上升到接近 50 樓減速停止的完整過程，讀數依序應呈現何種變化趨勢？",
          options: [
            { label: "A", text: "小於 1 → 等於 1 → 大於 1" },
            { label: "B", text: "全程大於 1" },
            { label: "C", text: "大於 1 → 小於 1 → 等於 1" },
            { label: "D", text: "大於 1 → 等於 1 → 小於 1" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "啟動向上加速（a > 0）：超重，N / mg > 1。",
              "中段等速上升（a = 0）：視重等於實重，N / mg = 1。",
              "接近 50 樓向上減速（a < 0）：失重，N / mg < 1。"
            ],
            conceptBasis: "電梯上樓三階段：啟動超重、等速正常、煞停失重。",
            optionAnalysis: {
              A: "此為高樓下樓至 1 樓的讀數趨勢。",
              B: "誤以為只要向上移動就會超重。",
              C: "等速階段應出現在中段，煞停失重在末段。",
              D: "正確，依序為大於 1（超重）→ 等於 1 → 小於 1（失重）。"
            }
          }
        },
        {
          id: "phys-p2-1-u2-lit3",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "工程素養·賽道傾角",
          stem: "高速公路彎道常設計成外側高、內側低的傾斜路面（傾角 θ），讓車輛以設計速率 v0 過彎時完全不需依賴輪胎側向摩擦力。若某彎道半徑為 160 m、設計速率 v0 = 20 m/s（取 g = 10 m/s²），則路面傾角應滿足 tanθ 等於多少？",
          options: [
            { label: "A", text: "0.25" },
            { label: "B", text: "0.50" },
            { label: "C", text: "0.125" },
            { label: "D", text: "0.40" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "無側向摩擦力時，正向力 N 的水平分量提供向心力：N sinθ = mv0² / R，鉛直 N cosθ = mg。",
              "兩式相除得 tanθ = v0² / (gR)。",
              "代入得 tanθ = 20² / (10 × 160) = 400 / 1600 = 0.25。"
            ],
            conceptBasis: "傾斜彎道無摩擦設計條件：tanθ = v0² / (gR)。",
            optionAnalysis: {
              A: "正確，400 / 1600 = 0.25。",
              B: "計算倍數多乘 2。",
              C: "計算倍數少除 2。",
              D: "數值代入錯誤。"
            }
          }
        },
        {
          id: "phys-p2-1-u2-lit4",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "實驗素養·簡諧運動週期",
          stem: "太空人在國際太空站（微重力環境，處於完全失重狀態）欲量測一未知物體的質量，無法使用傳統天平或彈簧秤。若改用彈力常數 k = 40 N/m 的輕彈簧連接該物體並使其作簡諧振動，測得振動 10 次全振動共耗時 2π 秒，則該物體質量為何？",
          options: [
            { label: "A", text: "4.0 kg" },
            { label: "B", text: "0.40 kg" },
            { label: "C", text: "0.04 kg" },
            { label: "D", text: "1.0 kg" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "單次週期 T = 2π / 10 = 0.2π s。",
              "由 T = 2π√(m / k) 得 0.2π = 2π√(m / 40) → 0.1 = √(m / 40)。",
              "兩邊平方：0.01 = m / 40 → m = 0.40 kg。"
            ],
            conceptBasis: "慣性天平原理：彈簧簡諧週期僅取決於慣性質量 m 與 k，與重力無關。",
            optionAnalysis: {
              A: "忘記將 0.1 平方，直接算出 0.1 × 40 = 4.0 kg。",
              B: "正確，m = 0.01 × 40 = 0.40 kg。",
              C: "小數點多移了一位。",
              D: "誤將 10 次總時間當成單次週期。"
            }
          }
        },
        {
          id: "phys-p2-1-u2-lit5",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 非慣性系氣球",
          stem: "[超綱延伸] 密閉的廂型車內用細繩在地板繫住一顆充滿氦氣的氣球（密度小於空氣）。當廂型車突然向右急加速啟動時，車內氦氣球會向哪個方向傾斜？",
          options: [
            { label: "A", text: "向左（車尾方向）傾斜" },
            { label: "B", text: "維持鉛直向上不動" },
            { label: "C", text: "向右（車頭加速方向）傾斜" },
            { label: "D", text: "先向左擺再立刻垂直下墜" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "在向右加速的車廂非慣性系中，等效重力場方向指向「左下方」（g 向下、假想加速度 −a0 向左）。",
              "密度較大的空氣受等效重力影響往車尾（左側）聚集，使車尾氣壓高於車頭。",
              "浮力方向恆與等效重力場反向（指向右上方），故密度小於空氣的氦氣球反而向車頭（右側）傾斜！"
            ],
            conceptBasis: "非慣性系浮力方向與等效重力場 geff 相反。",
            optionAnalysis: {
              A: "這是密度大於空氣的懸掛單擺擺向，忽略了周圍空氣慣性更大。",
              B: "車內空氣壓力梯度改變，氣球不可能維持鉛直。",
              C: "正確，等效浮力指向右上方，氦氣球傾向加速方向（向右）。",
              D: "氦氣球密度小於空氣，不會下墜。"
            }
          }
        },
        {
          id: "phys-p2-1-u2-lit6",
          difficulty: "advanced",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科素養·彈簧截斷",
          stem: "一根原長 L、彈力常數為 k 的均勻彈簧懸掛質量 m 的物體時，簡諧振動週期為 T。今將此彈簧剪成等長的兩段並改為「並聯」共同懸掛同一質量 m 的物體，則新的簡諧振動週期為何？",
          options: [
            { label: "A", text: "T" },
            { label: "B", text: "T / √2" },
            { label: "C", text: "2T" },
            { label: "D", text: "T / 2" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "均勻彈簧截半後，每段長度為 L/2，彈力常數加倍為 2k。",
              "將這兩段 2k 的彈簧並聯，等效彈力常數 keff = 2k + 2k = 4k。",
              "新週期 T′ = 2π√(m / 4k) = ½ · 2π√(m / k) = T / 2。"
            ],
            conceptBasis: "彈簧截短彈力常數成反比增加（k ∝ 1/L），並聯時彈力常數相加。",
            optionAnalysis: {
              A: "誤以為剪開再並聯總材料不變所以週期不變。",
              B: "忘記截半時單段 k 已加倍為 2k，只算了並聯得 2k。",
              C: "將週期與 √k 的反比關係弄反。",
              D: "正確，keff = 4k，故週期減半為 T / 2。"
            }
          }
        }
      ],

      /* ================================================================
         Unit 3: p2-1-u3 素養與實驗分析題 (6 題：A2 B1 C2 D1)
         ================================================================ */
      "p2-1-u3": [
        {
          id: "phys-p2-1-u3-lit1",
          difficulty: "basic",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "生活素養·人體力矩",
          stem: "人體前臂可視為以肘關節為支點的槓桿，肱二頭肌附著點距肘關節僅 4 cm，而手掌托舉重物處距肘關節 36 cm。當手掌水平托住一顆 20 N 的啞鈴並保持靜止（忽略前臂自重），肱二頭肌須向上施展多大的拉力？",
          options: [
            { label: "A", text: "180 N" },
            { label: "B", text: "20 N" },
            { label: "C", text: "90 N" },
            { label: "D", text: "2.2 N" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "以肘關節為支點列力矩平衡：F肌 × 4 cm = 20 N × 36 cm。",
              "解得 F肌 = 20 × (36 / 4) = 180 N。"
            ],
            conceptBasis: "人體多數關節為費力槓桿（施力臂短於抗力臂），藉此換取肢體末端的運動速率與幅距。",
            optionAnalysis: {
              A: "正確，力臂比 1 : 9，故肌肉需施力 180 N。",
              B: "忽略施力臂與抗力臂長度差異。",
              C: "比例漏乘 2。",
              D: "將施力臂與抗力臂位置倒置。"
            }
          }
        },
        {
          id: "phys-p2-1-u3-lit2",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "工程素養·堆疊積木",
          stem: "將四塊完全相同、長度皆為 L 的均勻長方體積木由下而上平放堆疊於桌緣，要求整體維持靜力平衡不翻落。最頂端第 1 塊積木相對於第 2 塊最多可向右伸出 L/2；則第 2 塊相對於第 3 塊最多可向右伸出多少長度？",
          options: [
            { label: "A", text: "L / 2" },
            { label: "B", text: "L / 4" },
            { label: "C", text: "L / 3" },
            { label: "D", text: "L / 6" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "將頂部 2 塊積木視為一整體，其總質心必須恰好落在第 3 塊積木的右邊緣上才不翻落。",
              "頂部第 1 塊質心在距第 2 塊右緣 0 處，第 2 塊質心在距自身右緣 L/2 處。",
              "兩塊等質量，共同質心位於距第 2 塊右緣 (0 + L/2) / 2 = L/4 處，故第 2 塊最多伸出 L/4。"
            ],
            conceptBasis: "積木懸挑調和級數：自上而下第 n 塊最多伸出 L / (2n)。",
            optionAnalysis: {
              A: "伸出 L/2 會使前兩塊共同質心超出第 3 塊右緣而立刻翻落。",
              B: "正確，第 2 塊最多伸出 L / 4。",
              C: "未正確計算前兩塊共同質心。",
              D: "此為第 3 塊相對於第 4 塊的最大伸出量 L / (2×3) = L/6。"
            }
          }
        },
        {
          id: "phys-p2-1-u3-lit3",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科素養·建築吊臂",
          stem: "一均勻鋼樑重 400 N、長 6 m，左右兩端分別由兩條鉛直鋼索 A、B 吊起保持水平靜止。今有一重 600 N 的冷氣機置於距離左端 A 處 2 m 的鋼樑上，則鋼索 A 與鋼索 B 的張力各為何？",
          options: [
            { label: "A", text: "TA = 500 N，TB = 500 N" },
            { label: "B", text: "TA = 400 N，TB = 600 N" },
            { label: "C", text: "TA = 600 N，TB = 400 N" },
            { label: "D", text: "TA = 700 N，TB = 300 N" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "取左端 A 為支點列力矩平衡：TB × 6 = 400 × 3 + 600 × 2 = 1200 + 1200 = 2400 N·m。",
              "解得 TB = 400 N。",
              "由鉛直力平衡 TA + TB = 400 + 600 = 1000 N，得 TA = 600 N。"
            ],
            conceptBasis: "雙支撐簡支樑：先對一端取力矩求出另一端張力，再由 ΣFy = 0 求剩餘張力。",
            optionAnalysis: {
              A: "冷氣機偏左放置，兩側張力不可能平分。",
              B: "將較靠近冷氣機的 A 端與較遠的 B 端張力寫反。",
              C: "正確，TA = 600 N，TB = 400 N。",
              D: "冷氣機力臂誤代成 1 m。"
            }
          }
        },
        {
          id: "phys-p2-1-u3-lit4",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "生活素養·開門力矩",
          stem: "一扇門寬 1.0 m，門把裝於距門軸 0.9 m 處。甲在門把處垂直門面推門，乙在距門軸 0.45 m 處以與門面成 30° 角斜推門。若兩人對門軸產生相同的力矩，則乙所需施力是甲的幾倍？",
          options: [
            { label: "A", text: "1 倍" },
            { label: "B", text: "2 倍" },
            { label: "C", text: "3 倍" },
            { label: "D", text: "4 倍" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "甲的力矩 τ甲 = 0.9 × F甲 × sin90° = 0.9 F甲。",
              "乙的力矩 τ乙 = 0.45 × F乙 × sin30° = 0.45 × 0.5 × F乙 = 0.225 F乙。",
              "令 τ甲 = τ乙 → F乙 / F甲 = 0.9 / 0.225 = 4 倍。"
            ],
            conceptBasis: "相同力矩下，施力大小與有效力臂 r sinθ 成反比。",
            optionAnalysis: {
              A: "忽略施力點距離與角度差異。",
              B: "僅考慮了距離減半，漏算 sin30° = 0.5。",
              C: "三角函數值誤估。",
              D: "正確，距離減半且有效分量減半，共需 4 倍施力。"
            }
          }
        },
        {
          id: "phys-p2-1-u3-lit5",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 實驗素養·滾動辨別",
          stem: "[超綱延伸] 實驗室有外觀、質量 M、半徑 R 完全相同的甲（均勻實心圓柱）與乙（中空薄壁圓筒）兩滾筒，表面皆塗漆無法透視。若將兩者同時自同一粗糙斜面頂端由靜止釋放作純滾動，下列何種現象可正確辨別兩者？",
          options: [
            { label: "A", text: "實心圓柱甲的轉動慣量較小，會先滾抵斜面底端" },
            { label: "B", text: "中空圓筒乙的轉動慣量較大，轉動動能較多，故會先滾抵底端" },
            { label: "C", text: "兩者質量與半徑相同，由重力加速度相同故同時到達底端" },
            { label: "D", text: "實心圓柱甲到達底端時的總動能大於中空圓筒乙" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "實心圓柱 I甲 = ½MR²，中空薄筒 I乙 = MR²。",
              "純滾動加速度 a = g sinθ / (1 + I/MR²)：a甲 = (2/3)g sinθ > a乙 = (1/2)g sinθ。",
              "故實心圓柱甲加速度較大，會先抵達底端；兩者底端總動能皆等於減少的重力位能 Mgh（相同）。"
            ],
            conceptBasis: "質量越集中於轉軸，轉動慣量越小，斜面純滾動越快。",
            optionAnalysis: {
              A: "正確，I 較小代表分配給轉動的能量較少、平移動能較多，故先到達。",
              B: "分配給轉動的能量越多，平移動能反而越少，滾得更慢。",
              C: "純滑動才與形狀無關，純滾動取決於無因次係數 I / MR²。",
              D: "靜摩擦力作功為零，兩者底端總動能皆等於 Mgh。"
            }
          }
        },
        {
          id: "phys-p2-1-u3-lit6",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 天文素養·脈衝星自轉",
          stem: "[超綱延伸] 大質量恆星演化末期核心重力塌縮形成中子星（脈衝星），假設塌縮過程無外力矩且質量不變，球體半徑由原本的 R 急劇縮小為 R / 1000（均視為均勻實心球 I = ⅖MR²）。則中子星的自轉角速度 ω′ 將變為原本的多少倍？",
          options: [
            { label: "A", text: "10³ 倍" },
            { label: "B", text: "10⁴ 倍" },
            { label: "C", text: "10⁶ 倍" },
            { label: "D", text: "10⁹ 倍" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "無外力矩，角動量守恆：I ω = I′ ω′。",
              "實心球 I = (2/5)MR² ∝ R²，當 R 縮小為 10⁻³ 倍，I′ 縮小為 10⁻⁶ I。",
              "故角速度 ω′ = (I / I′) ω = 10⁶ ω（每秒可高速旋轉數十至數百圈）。"
            ],
            conceptBasis: "角動量守恆 Iω = 定值，球體塌縮時 ω ∝ 1/R²。",
            optionAnalysis: {
              A: "誤以為轉動慣量與半徑一次方成正比。",
              B: "平方指數計算錯誤。",
              C: "正確，半徑縮 10³ 倍，角速度增為 (10³)² = 10⁶ 倍。",
              D: "誤以為轉動慣量與體積（R³）成正比。"
            }
          }
        }
      ],

      /* ================================================================
         Unit 4: p2-2-u1 素養與實驗分析題 (6 題：A1 B2 C1 D2)
         ================================================================ */
      "p2-2-u1": [
        {
          id: "phys-p2-2-u1-lit1",
          difficulty: "basic",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "生活素養·安全氣囊",
          stem: "汽車發生正面撞擊時，安全氣囊迅速充氣膨脹保護駕駛人頭部。從衝量動量定理的角度分析，安全氣囊能降低傷害的最主要物理機制為何？",
          options: [
            { label: "A", text: "大幅減小駕駛人頭部的動量變化量 Δp" },
            { label: "B", text: "在相同動量變化量 Δp 下，大幅延長撞擊減速時間 Δt 以降低平均衝擊力" },
            { label: "C", text: "將碰撞轉變為完全彈性碰撞，使衝量變為零" },
            { label: "D", text: "抵銷地球重力使駕駛人處於失重狀態" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "車輛自高速煞停至靜止，駕駛人頭部的總動量變化量 Δp = 0 − mv 已由初速決定。",
              "由衝量動量定理 F均 Δt = Δp，氣囊藉由緩衝延長減速時間 Δt，從而大幅降低平均衝擊力 F均。"
            ],
            conceptBasis: "緩衝裝置核心原理：固定 Δp，拉長 Δt，降低 F均。",
            optionAnalysis: {
              A: "從車速 v 減至 0 的總動量變化 Δp 固定不變。",
              B: "正確，延長作用時間 Δt 有效降低峰值與平均撞擊力。",
              C: "若變成彈性反彈，動量變化反而加倍至 2mv，更危險。",
              D: "與重力失重無關。"
            }
          }
        },
        {
          id: "phys-p2-2-u1-lit2",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科實驗素養·氣墊軌道",
          stem: "在水平氣墊軌道上，質量為 m 的滑車 A 以速率 v0 撞向靜止的滑車 B（質量未知）。實驗以光電門測得碰撞後兩滑車黏在一起，以速率 v0 / 4 繼續向前滑行。則滑車 B 的質量為多少？",
          options: [
            { label: "A", text: "m" },
            { label: "B", text: "2m" },
            { label: "C", text: "4m" },
            { label: "D", text: "3m" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "氣墊軌道忽略摩擦，水平動量守恆：m v0 = (m + mB) (v0 / 4)。",
              "消去 v0 得 4m = m + mB → mB = 3m。"
            ],
            conceptBasis: "完全非彈性碰撞動量守恆：m1 v0 = (m1 + m2) vf。",
            optionAnalysis: {
              A: "若 mB = m，共速應為 v0 / 2。",
              B: "若 mB = 2m，共速應為 v0 / 3。",
              C: "忘記扣除滑車 A 自身質量 m。",
              D: "正確，總質量為 4m，故 mB = 3m。"
            }
          }
        },
        {
          id: "phys-p2-2-u1-lit3",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "科普素養·牛頓擺",
          stem: "經典桌面教具「牛頓擺」由五顆完全相同的鋼球緊密並排懸掛而成。當拉起最左側 2 顆鋼球釋放撞擊其餘 3 顆靜止鋼球時，觀察到最右側恰好有 2 顆鋼球以相同速度彈起，而非僅 1 顆鋼球以兩倍速度彈起。其背後最核心的物理原因為何？",
          options: [
            { label: "A", text: "必須同時滿足「動量守恆」與「動能守恆」（彈性碰撞）" },
            { label: "B", text: "僅需滿足動量守恆即可唯一決定此結果" },
            { label: "C", text: "因為只有最右側 2 顆球受到重力作用" },
            { label: "D", text: "因為鋼球間屬於完全非彈性碰撞" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "若僅考慮動量守恆，1 顆球以 2v 彈起（m·2v = 2mv）確實滿足動量守恆。",
              "但比較動能：碰前 K初 = 2 × (½mv²) = mv²；若 1 顆以 2v 彈起則 K末 = ½m(2v)² = 2mv² > K初，違反能量守恆！",
              "唯有 2 顆以 v 彈起能同時滿足動量守恆與動能守恆。"
            ],
            conceptBasis: "牛頓擺現象需要動量守恆與彈性碰撞動能守恆聯立才能唯一確定。",
            optionAnalysis: {
              A: "正確，1 顆以 2v 彈起會使動能憑空加倍，違反能量守恆。",
              B: "單靠動量守恆無法排除「1 顆球以 2v 彈起」的假解。",
              C: "所有鋼球皆受相同重力。",
              D: "鋼球間為近似完全彈性碰撞。"
            }
          }
        },
        {
          id: "phys-p2-2-u1-lit4",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科素養·人船問題",
          stem: "靜止於平靜湖面（忽略水阻力）的一艘長 4.0 m、質量 150 kg 的小船，船尾站著一位質量 50 kg 的釣客。若釣客從船尾緩緩走到船頭並停下，則此過程中船身相對於岸邊向後移動了多少公尺？",
          options: [
            { label: "A", text: "2.0 m" },
            { label: "B", text: "3.0 m" },
            { label: "C", text: "1.0 m" },
            { label: "D", text: "0.5 m" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "人船系統水平合外力為零且初速為零，質心位置固定不動：m人 Δx人 + m船 Δx船 = 0。",
              "設船後退距離 s，則人對岸前進距離為 (4.0 − s)。",
              "代入 50(4.0 − s) = 150 s → 200 = 200 s → s = 1.0 m。"
            ],
            conceptBasis: "人船模型（質心不動）：Δx船 = [m人 / (m人 + m船)] L。",
            optionAnalysis: {
              A: "誤以為人與船各移動一半船長。",
              B: "3.0 m 為釣客相對於岸邊前進的距離，非船移動距離。",
              C: "正確，s = [50 / (50 + 150)] × 4.0 = 1.0 m。",
              D: "比例計算失誤。"
            }
          }
        },
        {
          id: "phys-p2-2-u1-lit5",
          difficulty: "advanced",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "科技素養·核反應爐減速劑",
          stem: "核電廠利用「減速劑」讓核分裂產生的快中子與靜止原子核發生多次正面彈性碰撞，以迅速降低中子動能。若要讓快中子在單次正面彈性碰撞中損失最多動能，減速劑原子核的質量應與中子質量有何關係？",
          options: [
            { label: "A", text: "原子核質量遠大於中子（如鉛核）" },
            { label: "B", text: "原子核質量與中子質量相等（如氫核／質子）" },
            { label: "C", text: "原子核質量為中子的 100 倍" },
            { label: "D", text: "任何原子核減速效率完全相同" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "一維彈性碰撞中，等質量相撞會「速度互換」：快中子撞上靜止質子（m1 = m2）後，中子速度瞬間降為 0，動能 100% 轉移給質子！",
              "若撞擊極重原子核（如鉛核），中子只會幾乎原速反彈，幾乎無法減速。"
            ],
            conceptBasis: "一維彈性碰撞能量轉移率在 m1 = m2 時達 100% 最大值（輕水／重水作減速劑之原理）。",
            optionAnalysis: {
              A: "輕撞極重物會幾乎原速反彈，能量轉移率趨近 0。",
              B: "正確，質量相等時單次正面碰撞可轉移 100% 動能。",
              C: "質量差距越大，減速效率越差。",
              D: "能量轉移比 4m1m2 / (m1 + m2)² 高度依賴質量比。"
            }
          }
        },
        {
          id: "phys-p2-2-u1-lit6",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 工程素養·高壓水槍沖擊力",
          stem: "[超綱延伸] 一支高壓清洗水槍以 20 m/s 的水平速率將清水（密度 1000 kg/m³）垂直噴向固定牆面，噴嘴截面積為 2.0 cm²（2.0 × 10⁻⁴ m²）。假設水流撞牆後向四周散開不反彈（水平末速為 0），則水柱對牆面的平均衝擊力為多少牛頓？",
          options: [
            { label: "A", text: "40 N" },
            { label: "B", text: "160 N" },
            { label: "C", text: "4.0 N" },
            { label: "D", text: "80 N" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "每秒撞牆的水柱質量流率 dm/dt = ρ A v = 1000 × (2.0 × 10⁻⁴) × 20 = 4.0 kg/s。",
              "水流不反彈，每公斤水動量變化量大小 Δv = 20 − 0 = 20 m/s。",
              "衝擊力 F = (dm/dt) Δv = ρ A v² = 4.0 × 20 = 80 N。"
            ],
            conceptBasis: "連續流體衝擊力（不反彈）：F = ρ A v²。",
            optionAnalysis: {
              A: "誤套用動能係數 ½ρAv² 導致少 2 倍。",
              B: "160 N 為水流完全原速反彈（Δv = 2v）時的衝擊力。",
              C: "4.0 為質量流率 kg/s，忘記再乘以速率 20 m/s。",
              D: "正確，F = ρ A v² = 80 N。"
            }
          }
        }
      ],

      /* ================================================================
         Unit 5: p2-2-u2 素養與實驗分析題 (6 題：A1 B2 C1 D2)
         ================================================================ */
      "p2-2-u2": [
        {
          id: "phys-p2-2-u2-lit1",
          difficulty: "basic",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "天文素養·同步衛星",
          stem: "地球同步通訊衛星（Geostationary Satellite）相對於台灣上空幾乎保持靜止不動，讓地面碟形天線無須轉動即可持續接收訊號。關於此類同步衛星的軌道特徵，下列敘述何者正確？",
          options: [
            { label: "A", text: "公轉週期必為 24 小時，且軌道平面必位於地球赤道正上方" },
            { label: "B", text: "可任意懸停於北緯 25° 台北正上空的平行緯線軌道" },
            { label: "C", text: "因軌道半徑極大，其線速率比近地低軌衛星更快" },
            { label: "D", text: "不同質量的同步衛星需配置在不同高度的軌道上" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "同步衛星須與地球自轉角速度相同（週期 24 小時），且萬有引力必指向地心，故圓軌道中心必為地心，唯一能與地球表面相對靜止的軌道必在赤道平面上。",
              "由 r³ = GM T² / (4π²) 可知所有同步衛星軌道高度完全固定（約距地表 35800 km），與衛星質量無關。"
            ],
            conceptBasis: "地球同步靜止衛星：週期 24 h、赤道上空、固定半徑約 6.6 R地。",
            optionAnalysis: {
              A: "正確，萬有引力指向地心決定了靜止同步軌道必在赤道平面。",
              B: "若在北緯 25° 緯線圈繞行，萬有引力將有指向赤道的分量，無法維持該平面。",
              C: "軌道越高線速率越慢（約 3.1 km/s < 近地 7.9 km/s）。",
              D: "軌道高度僅與週期及地球質量有關，與衛星質量無關。"
            }
          }
        },
        {
          id: "phys-p2-2-u2-lit2",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "天文素養·系外行星偵測",
          stem: "天文學家觀測到一顆質量為太陽 1 倍的恆星周圍，有甲、乙兩顆系外行星繞其作圓周公轉。測得甲行星公轉週期為 10 天，乙行星軌道半徑為甲行星的 4 倍。則乙行星的公轉週期應為多少天？",
          options: [
            { label: "A", text: "40 天" },
            { label: "B", text: "80 天" },
            { label: "C", text: "160 天" },
            { label: "D", text: "640 天" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "兩行星繞同一恆星，適用克卜勒第三定律：(T乙 / T甲)² = (r乙 / r甲)³。",
              "代入 r乙 / r甲 = 4 得 (T乙 / 10)² = 4³ = 64 → T乙 / 10 = 8。",
              "解得 T乙 = 80 天。"
            ],
            conceptBasis: "克卜勒第三定律：T ∝ r^(3/2)。",
            optionAnalysis: {
              A: "誤以為週期與軌道半徑一次方成正比。",
              B: "正確，4^(3/2) = 8 倍，故 10 × 8 = 80 天。",
              C: "誤以為週期與軌道半徑平方成正比。",
              D: "誤將 T² 的 64 倍直接乘上 10 天而未開根號。"
            }
          }
        },
        {
          id: "phys-p2-2-u2-lit3",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "太空素養·太空站無重力",
          stem: "國際太空站（ISS）在距地表約 400 km（約為地球半徑的 1/16）的近地圓軌道上繞行，站內太空人呈現漂浮狀態。關於此處地球重力與太空人漂浮的原因，下列敘述何者正確？",
          options: [
            { label: "A", text: "距地表 400 km 處已脫離地球引力範圍，重力加速度幾乎為零" },
            { label: "B", text: "太空站內有特殊反重力裝置抵銷了地球引力" },
            { label: "C", text: "該處重力加速度仍約為地表的 88%，太空人漂浮是因為與太空站同步作自由落體繞地運動" },
            { label: "D", text: "地球引力完全轉變為離心力使合力為零" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "在 h = 400 km 處，r ≈ 6770 km，g(r) = g0 (6370 / 6770)² ≈ 0.885 g0，地球引力依然非常強！",
              "太空站與太空人皆僅受地球萬有引力作用，具完全相同的向心加速度 g(r)，彼此間正向力 N = 0，故呈現完全失重漂浮狀態。"
            ],
            conceptBasis: "軌道失重本質：物體與載具同步在重力場中自由下落（向心加速），正向力為零。",
            optionAnalysis: {
              A: "400 km 處重力仍有地表近九成，絕非零重力。",
              B: "物理上不存在反重力裝置。",
              C: "正確，引力提供向心力使人與太空站同步自由下落，視重為零。",
              D: "在慣性系中太空人合力即萬有引力，並不為零。"
            }
          }
        },
        {
          id: "phys-p2-2-u2-lit4",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "天文素養·秤量地球與太陽",
          stem: "卡文迪許於 1798 年利用扭秤測出萬有引力常數 G 後，被譽為「第一個秤量地球重量的人」。若已知地球半徑 R、地表重力加速度 g 與引力常數 G，則地球的平均密度 ρ 可表示為何？",
          options: [
            { label: "A", text: "g / (G R)" },
            { label: "B", text: "3 g / (4π G R²)" },
            { label: "C", text: "4π g / (3 G R)" },
            { label: "D", text: "3 g / (4π G R)" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "地表重力加速度 g = GM / R² → M = gR² / G。",
              "地球體積 V = (4/3)πR³。",
              "平均密度 ρ = M / V = (gR² / G) ÷ [(4/3)πR³] = 3g / (4πGR)。"
            ],
            conceptBasis: "行星平均密度 ρ = 3g / (4πGR) = 3π / (G T近地²)。",
            optionAnalysis: {
              A: "漏掉球體體積係數 (4/3)π。",
              B: "化簡 R² / R³ 時分母多留了一次方。",
              C: "將球體體積的 4/3 係數倒置錯誤。",
              D: "正確，ρ = 3g / (4πGR)。"
            }
          }
        },
        {
          id: "phys-p2-2-u2-lit5",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 天文素養·史瓦西半徑",
          stem: "[超綱延伸] 若將一顆質量為 M 的天體壓縮至極小半徑 Rs（史瓦西半徑），使其表面脫離速率恰好達到光速 c，連光都無法逃脫即形成黑洞。依古典脫離速率公式推估，此黑洞半徑 Rs 與質量 M 的關係為何？",
          options: [
            { label: "A", text: "Rs = GM / c²" },
            { label: "B", text: "Rs = 2GM / c²" },
            { label: "C", text: "Rs = √(2GM / c)" },
            { label: "D", text: "Rs = 2GM / c" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "令表面脫離速率 ve = √(2GM / Rs) = c。",
              "兩邊平方得 2GM / Rs = c² → Rs = 2GM / c²（此結果恰好與廣義相對論精確解完全一致！）。"
            ],
            conceptBasis: "脫離速率等於光速 c 推得史瓦西半徑 Rs = 2GM / c²。",
            optionAnalysis: {
              A: "漏掉脫離速率公式中的係數 2（誤用圓軌道速率公式）。",
              B: "正確，Rs = 2GM / c²。",
              C: "解方程式時未正確平方移項。",
              D: "分母光速 c 漏平方，因次不合。"
            }
          }
        },
        {
          id: "phys-p2-2-u2-lit6",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 太空素養·探測器變軌",
          stem: "[超綱延伸] 某月球探測器先在低圓軌道 r1 繞地球運行，接著在近地點短暫點火進入橢圓轉移軌道（遠地點為 r2 = 3r1）。當探測器沿橢圓軌道滑行至遠地點 r2 時，其速率與近地點速率之比 v遠 : v近 為何？",
          options: [
            { label: "A", text: "1 : 9" },
            { label: "B", text: "1 : √3" },
            { label: "C", text: "3 : 1" },
            { label: "D", text: "1 : 3" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "橢圓軌道上探測器只受地球連心力，角動量守恆（克卜勒第二定律）：r近 v近 = r遠 v遠。",
              "故 v遠 / v近 = r近 / r遠 = r1 / (3r1) = 1 / 3。"
            ],
            conceptBasis: "橢圓軌道近地點與遠地點速率比即距離反比 r近 / r遠。",
            optionAnalysis: {
              A: "誤以為速率與距離平方成反比。",
              B: "√3 為圓軌道速率比，不適用於同一橢圓軌道的近遠兩點。",
              C: "將近遠地點快慢方向寫反。",
              D: "正確，v遠 : v近 = 1 : 3。"
            }
          }
        }
      ],

      /* ================================================================
         Unit 6: p2-2-u3 素養與實驗分析題 (6 題：A2 B1 C2 D1)
         ================================================================ */
      "p2-2-u3": [
        {
          id: "phys-p2-2-u3-lit1",
          difficulty: "basic",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "生活素養·雲霄飛車",
          stem: "遊樂園的無動力雲霄飛車從高 H 的起點由靜止滑下，隨後進入一個半徑為 R 的鉛直圓形迴圈軌道（忽略一切摩擦與空氣阻力）。為確保車廂通過圓形軌道最高點時不脫離軌道，起點高度 H 至少應為圓軌道半徑 R 的多少倍？",
          options: [
            { label: "A", text: "2.5 倍" },
            { label: "B", text: "2.0 倍" },
            { label: "C", text: "3.0 倍" },
            { label: "D", text: "1.5 倍" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "最高點（距地高度 2R）不脫軌的最小速率滿足 v頂² = gR。",
              "由力學能守恆：mgH = mg(2R) + ½ m v頂² = 2mgR + ½ mgR = 2.5 mgR。",
              "故起點高度至少需 H = 2.5 R。"
            ],
            conceptBasis: "鉛直內軌圓周最高點臨界速率 √(gR) 配合力學能守恆得 Hmin = 2.5 R。",
            optionAnalysis: {
              A: "正確，2R + 0.5R = 2.5 R。",
              B: "若 H = 2R，到達最高點前速率即減為零，會在中途脫軌掉落。",
              C: "3.0 R 已超過臨界高度，最高點會有額外正向力 mg。",
              D: "低於圓軌道頂端高度 2R，根本無法到達最高點。"
            }
          }
        },
        {
          id: "phys-p2-2-u3-lit2",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科素養·大氣逃逸",
          stem: "地球大氣層中幾乎保留不住氫氣（H2，分子量 2）與氦氣（He，分子量 4），卻能長期保留氮氣（N2，分子量 28）與氧氣（O2，分子量 32）。依氣體分子動力論，其最主要物理原因為何？",
          options: [
            { label: "A", text: "氫氣與氦氣在高空不受地球萬有引力作用" },
            { label: "B", text: "同溫下氫氣分子的平均平移動能遠大於氮氣與氧氣" },
            { label: "C", text: "同溫下分子平均動能相等，分子量極小的氫、氦方均根速率遠大於氮、氧，較易超過脫離速率逃逸" },
            { label: "D", text: "氫氣與氦氣密度較小，受到宇宙真空的抽吸力較大" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "高空大氣同溫下，各種氣體分子平均平移動能 K均 = (3/2)kBT 皆相等。",
              "因 vrms = √(3RT/M)，分子量極小的 H2、He 具有極高的熱運動速率，其馬克士威速率分布的高速尾端有顯著比例超過地球脫離速率 11.2 km/s，經漫長時間便逐漸逃逸至太空。"
            ],
            conceptBasis: "行星大氣保留機制：比較氣體分子熱運動速率 vrms 與行星脫離速率 ve。",
            optionAnalysis: {
              A: "任何具質量的氣體分子皆受地球萬有引力。",
              B: "同溫下各種氣體平均平移動能完全相等。",
              C: "正確，分子量小導致熱運動速率極高，易達脫離速率。",
              D: "真空沒有「抽吸力」，氣體逃逸源自自身熱運動速率。"
            }
          }
        },
        {
          id: "phys-p2-2-u3-lit3",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "分科實驗素養·打氣筒升溫",
          stem: "使用手動打氣筒快速為腳踏車輪胎打氣時，常會感覺打氣筒底部明顯發燙。若將快速壓縮過程近似為「絕熱壓縮（Q ≈ 0）」，依熱力學第一定律解釋筒內空氣溫度上升的原因，下列何者正確？",
          options: [
            { label: "A", text: "外界對氣體作正功（氣體對外作功 W < 0），因 Q ≈ 0，使氣體內能 ΔU = −W > 0 而升溫" },
            { label: "B", text: "筒內氣體迅速從外界吸收大量熱量 Q > 0 導致升溫" },
            { label: "C", text: "氣體體積縮小使分子個數增加，因此單一分子動能不變" },
            { label: "D", text: "絕熱過程中內能變化恆為零，發燙純粹是錯覺" }
          ],
          answer: "A",
          explanation: {
            steps: [
              "快速壓縮來不及與外界熱交換，可視為絕熱過程 Q ≈ 0。",
              "活塞壓縮氣體，外界對氣體作正功（即氣體對外作功 W < 0）。",
              "由熱力學第一定律 Q = ΔU + W 得 ΔU = −W > 0，理想氣體內能增加即絕對溫度上升。"
            ],
            conceptBasis: "絕熱壓縮：Q = 0、W < 0 → ΔU > 0（溫度上升）。",
            optionAnalysis: {
              A: "正確，活塞壓縮作功直接轉化為氣體分子的熱運動內能。",
              B: "絕熱過程幾乎無外界吸熱。",
              C: "內能增加反映在單分子平均動能（溫度）提高。",
              D: "「等溫過程」才是 ΔU = 0，絕熱壓縮 ΔU > 0。"
            }
          }
        },
        {
          id: "phys-p2-2-u3-lit4",
          difficulty: "standard",
          isExtended: false,
          questionType: "literacy",
          sourceTag: "工程素養·功率與極速",
          stem: "一輛電動車馬達最大輸出功率恆定為 P = 60 kW，在平直公路行駛時所受空氣阻力與車速平方成正比（f = k v²）。若測得該車最高極速為 30 m/s，則當車速為 15 m/s 且馬達全力輸出時，空氣阻力大小為最高極速時阻力的幾分之幾？",
          options: [
            { label: "A", text: "1 / 2" },
            { label: "B", text: "1 / 8" },
            { label: "C", text: "1 / 4" },
            { label: "D", text: "1 / 16" }
          ],
          answer: "C",
          explanation: {
            steps: [
              "題幹給定空氣阻力 f = k v²，與車速平方成正比。",
              "車速由 30 m/s 降為 15 m/s（變為 1/2），故空氣阻力變為 (1/2)² = 1/4。",
              "（延伸：此時馬達推力 F = P/v 卻變為極速時的 2 倍，故仍有充沛淨力繼續加速。）"
            ],
            conceptBasis: "高速行駛阻力 f ∝ v²；恆功率牽引力 F = P/v。",
            optionAnalysis: {
              A: "誤以為阻力與車速一次方成正比。",
              B: "1/8 為克服阻力所需功率 f·v ∝ v³ 的比值，非阻力比值。",
              C: "正確，(15/30)² = 1/4。",
              D: "次方誤算為四次方。"
            }
          }
        },
        {
          id: "phys-p2-2-u3-lit5",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 生活素養·強風掀屋頂",
          stem: "[超綱延伸] 颱風過境時，強風高速吹過平整屋頂上方（流速 v = 40 m/s），而室內空氣幾乎靜止（流速約為 0，空氣密度 ρ = 1.25 kg/m³）。依白努力定律估算，屋頂每平方公尺所受向上的淨升力（壓差）約為何？",
          options: [
            { label: "A", text: "500 Pa" },
            { label: "B", text: "1000 Pa" },
            { label: "C", text: "2000 Pa" },
            { label: "D", text: "50 Pa" }
          ],
          answer: "B",
          explanation: {
            steps: [
              "屋頂上下高度差可忽略，由白努力定律：P內 = P外 + ½ ρ v²。",
              "向上淨壓差 ΔP = P內 − P外 = ½ × 1.25 × 40² = 0.625 × 1600 = 1000 Pa（每平方公尺達 1000 N 向上升力！）。"
            ],
            conceptBasis: "白努力壓差公式 ΔP = ½ ρ (v外² − v內²)。",
            optionAnalysis: {
              A: "計算結果少 2 倍。",
              B: "正確，½ × 1.25 × 1600 = 1000 Pa。",
              C: "漏乘係數 1/2，直接算成 ρv²。",
              D: "忘記將流速 40 m/s 平方。"
            }
          }
        },
        {
          id: "phys-p2-2-u3-lit6",
          difficulty: "advanced",
          isExtended: true,
          questionType: "literacy",
          sourceTag: "[超綱延伸] 實驗素養·托里拆利噴流",
          stem: "[超綱延伸] 一大型敞口儲水桶內水深保持恆定為 H = 5.0 m，在距離水面下方 h = 1.8 m 處的側壁開一小孔讓水水平噴出（取 g = 10 m/s²，忽略空氣阻力與黏滯力）。此水平水柱落地時的水平射程 R 為多少公尺？",
          options: [
            { label: "A", text: "3.6 m" },
            { label: "B", text: "5.0 m" },
            { label: "C", text: "6.4 m" },
            { label: "D", text: "4.8 m" }
          ],
          answer: "D",
          explanation: {
            steps: [
              "由白努力定律（托里拆利公式）得小孔水平噴速 v = √(2gh) = √(2 × 10 × 1.8) = √36 = 6.0 m/s。",
              "小孔距地面高度 y = H − h = 5.0 − 1.8 = 3.2 m，平拋落地時間 t = √(2y/g) = √(6.4/10) = 0.8 s。",
              "水平射程 R = v · t = 6.0 × 0.8 = 4.8 m（速解公式 R = 2√[h(H − h)] = 2√(1.8×3.2) = 4.8 m）。"
            ],
            conceptBasis: "托里拆利噴流結合平拋：v = √(2gh)，R = 2√[h(H − h)]。",
            optionAnalysis: {
              A: "誤將射程算成 2h = 3.6 m。",
              B: "5.0 m 為小孔開在中點 h = 2.5 m 時的最大射程 H。",
              C: "誤將射程算成 2(H − h) = 6.4 m。",
              D: "正確，R = 2√(1.8 × 3.2) = 4.8 m。"
            }
          }
        }
      ]
    },
    generators: [
      /* ================================================================
         Unit 1 (p2-1-u1) Generators (3 組)
         ================================================================ */
      {
        templateId: "g2-u1-proj-range",
        unitId: "p2-1-u1",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var vList = [10, 15, 20, 25, 30, 35, 40, 45];
          var angles = [
            { deg: 37, sin: 0.6, cos: 0.8, label: "37°（sin37° = 0.6, cos37° = 0.8）" },
            { deg: 53, sin: 0.8, cos: 0.6, label: "53°（sin53° = 0.8, cos53° = 0.6）" },
            { deg: 45, sin: Math.SQRT1_2, cos: Math.SQRT1_2, label: "45°" }
          ];
          var v0 = vList[variantIndex % vList.length];
          var ang = angles[Math.floor(variantIndex / 2) % angles.length];
          var g = 10;
          var vx = v0 * ang.cos;
          var vy = v0 * ang.sin;
          var H = (vy * vy) / (2 * g);
          var R = (2 * vx * vy) / g;
          var choice = buildChoiceObj(
            "H = " + fmt(H, 2) + " m，R = " + fmt(R, 2) + " m",
            "正確，vy0 = " + fmt(vy, 2) + " m/s，故 H = vy0²/(2g) = " + fmt(H, 2) + " m，R = 2vx vy0/g = " + fmt(R, 2) + " m。",
            [
              {
                text: "H = " + fmt(H * 2, 2) + " m，R = " + fmt(R, 2) + " m",
                exp: "計算最大高度時漏除分母係數 2。"
              },
              {
                text: "H = " + fmt(H, 2) + " m，R = " + fmt(R / 2, 2) + " m",
                exp: "計算射程時漏乘 2，僅算了上升半程的水平位移。"
              },
              {
                text: "H = " + fmt((vx * vx) / (2 * g), 2) + " m，R = " + fmt(R * 1.5, 2) + " m",
                exp: "誤將水平初速分量代入鉛直高度公式且射程倍數誤算。"
              }
            ],
            variantIndex,
            0,
            "m"
          );
          return {
            sourceTag: "參數變體·斜拋射程",
            stem: "在水平地面上，將一小球以初速 v0 = " + v0 + " m/s、仰角 " + ang.label + " 斜向拋出（取 g = 10 m/s²，忽略空氣阻力）。試求小球飛行的最大高度 H 與水平射程 R 各為何？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "初速正交分解：vx = " + v0 + " × " + fmt(ang.cos, 3) + " = " + fmt(vx, 2) + " m/s，vy0 = " + v0 + " × " + fmt(ang.sin, 3) + " = " + fmt(vy, 2) + " m/s。",
                "最大高度 H = vy0² / (2g) = " + fmt(H, 2) + " m。",
                "總飛行時間 T = 2vy0 / g = " + fmt((2 * vy) / g, 2) + " s，水平射程 R = vx · T = " + fmt(R, 2) + " m。"
              ],
              conceptBasis: "斜拋正交分解：H = v0² sin²θ / (2g)，R = v0² sin(2θ) / g。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u1-circ-ac",
        unitId: "p2-1-u1",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var vList = [6, 8, 10, 12, 15, 18, 20, 24];
          var rList = [2, 4, 5, 3, 5, 6, 8, 9];
          var v = vList[variantIndex % vList.length];
          var r = rList[(variantIndex + 2) % rList.length];
          var ac = (v * v) / r;
          var choice = buildChoiceObj(
            fmt(ac, 2) + " m/s²",
            "正確，ac = v² / R = " + (v * v) + " / " + r + " = " + fmt(ac, 2) + " m/s²。",
            [
              { text: fmt(v / r, 2) + " m/s²", exp: "忘記將速率 v 平方，算出的是角速度 ω = v/R。" },
              { text: fmt((v * v) / (r * r), 2) + " m/s²", exp: "誤將半徑 R 也一起平方。" },
              { text: fmt(ac * 2, 2) + " m/s²", exp: "公式誤多乘了係數 2。" }
            ],
            variantIndex,
            1,
            "m/s²"
          );
          return {
            sourceTag: "參數變體·向心加速度",
            stem: "一質點沿半徑 R = " + r + " m 的圓周軌道以固定速率 v = " + v + " m/s 作等速圓周運動。此質點的瞬時向心加速度量值為多少 m/s²？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "等速圓周運動向心加速度公式為 ac = v² / R。",
                "代入 v = " + v + " m/s、R = " + r + " m，得 ac = " + (v * v) + " / " + r + " = " + fmt(ac, 2) + " m/s²。"
              ],
              conceptBasis: "等速圓周運動向心加速度 ac = v²/R，方向恆指向圓心。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u1-rel-river",
        unitId: "p2-1-u1",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var triples = [
            { vr: 3, vb: 5, vn: 4 },
            { vr: 6, vb: 10, vn: 8 },
            { vr: 5, vb: 13, vn: 12 },
            { vr: 8, vb: 17, vn: 15 },
            { vr: 9, vb: 15, vn: 12 }
          ];
          var widths = [120, 180, 240, 300, 360, 480];
          var tr = triples[variantIndex % triples.length];
          var w = widths[(variantIndex + 1) % widths.length];
          var t = w / tr.vn;
          var choice = buildChoiceObj(
            fmt(t, 1) + " s",
            "正確，垂直河岸合分速為 √(" + tr.vb + "² − " + tr.vr + "²) = " + tr.vn + " m/s，耗時 " + w + " / " + tr.vn + " = " + fmt(t, 1) + " s。",
            [
              { text: fmt(w / tr.vb, 1) + " s", exp: "此為船頭正對對岸時的最短渡河時間，但船會被水流沖往下游。" },
              { text: fmt(w / (tr.vb - tr.vr), 1) + " s", exp: "誤將船速與水速直接純量相減。" },
              { text: fmt(w / tr.vr, 1) + " s", exp: "誤以水流速率計算渡河時間。" }
            ],
            variantIndex,
            2,
            "s"
          );
          return {
            sourceTag: "參數變體·相對運動渡河",
            stem: "一條寬 " + w + " m 的筆直河流流速為 " + tr.vr + " m/s，小船在靜水中的航速為 " + tr.vb + " m/s。若小船欲沿垂直河岸的最短直線路徑直達正對岸，渡河所需時間為多少秒？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "船頭須偏向上游以抵銷水速 " + tr.vr + " m/s。",
                "垂直河岸的有效合速度 v⊥ = √(" + tr.vb + "² − " + tr.vr + "²) = " + tr.vn + " m/s。",
                "渡河時間 t = " + w + " / " + tr.vn + " = " + fmt(t, 1) + " s。"
              ],
              conceptBasis: "垂直渡河合分速 v⊥ = √(v船² − v水²)。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },

      /* ================================================================
         Unit 2 (p2-1-u2) Generators (3 組)
         ================================================================ */
      {
        templateId: "g2-u2-atwood",
        unitId: "p2-1-u2",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var pairs = [
            { m1: 1, m2: 3 },
            { m1: 2, m2: 6 },
            { m1: 3, m2: 5 },
            { m1: 2, m2: 8 },
            { m1: 4, m2: 6 },
            { m1: 3, m2: 7 },
            { m1: 1, m2: 4 },
            { m1: 2, m2: 3 }
          ];
          var p = pairs[variantIndex % pairs.length];
          var g = 10;
          var a = ((p.m2 - p.m1) * g) / (p.m1 + p.m2);
          var T = (2 * p.m1 * p.m2 * g) / (p.m1 + p.m2);
          var choice = buildChoiceObj(
            "a = " + fmt(a, 1) + " m/s²，T = " + fmt(T, 1) + " N",
            "正確，整體法 a = (" + p.m2 + "−" + p.m1 + ")×10/(" + (p.m1 + p.m2) + ") = " + fmt(a, 1) + " m/s²，隔離得 T = " + fmt(T, 1) + " N。",
            [
              {
                text: "a = " + fmt(a, 1) + " m/s²，T = " + fmt(((p.m1 + p.m2) * g) / 2, 1) + " N",
                exp: "誤將兩物體重量的算術平均當成細繩張力。"
              },
              {
                text: "a = " + fmt(a, 1) + " m/s²，T = " + fmt(p.m1 * g, 1) + " N",
                exp: "誤以為細繩張力等於較輕物體之靜重 m1g。"
              },
              {
                text: "a = " + fmt((p.m2 * g) / (p.m1 + p.m2), 1) + " m/s²，T = " + fmt(T, 1) + " N",
                exp: "計算系統合力時忘記扣除較輕物體的反向重力 m1g。"
              }
            ],
            variantIndex,
            3,
            "N"
          );
          return {
            sourceTag: "參數變體·滑輪連接體",
            stem: "光滑無質量的定滑輪兩側以輕繩懸掛 m1 = " + p.m1 + " kg 與 m2 = " + p.m2 + " kg 兩物體，由靜止釋放（取 g = 10 m/s²）。系統的加速度大小 a 與細繩張力 T 各為何？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "整體法：a = (m2 − m1)g / (m1 + m2) = (" + (p.m2 - p.m1) + " × 10) / " + (p.m1 + p.m2) + " = " + fmt(a, 1) + " m/s²。",
                "隔離 m1：T = m1(g + a) = " + p.m1 + " × (10 + " + fmt(a, 1) + ") = " + fmt(T, 1) + " N。"
              ],
              conceptBasis: "阿特伍德機公式：a = (m2−m1)g/(m1+m2)，T = 2m1m2g/(m1+m2)。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u2-elevator",
        unitId: "p2-1-u2",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var masses = [40, 50, 60, 70, 80, 55, 65, 75];
          var accs = [1, 2, 2.5, 3, 4];
          var modes = [
            { text: "向上加速", sign: 1 },
            { text: "向下減速", sign: 1 },
            { text: "向下加速", sign: -1 },
            { text: "向上減速", sign: -1 }
          ];
          var m = masses[variantIndex % masses.length];
          var a = accs[(variantIndex + 1) % accs.length];
          var mode = modes[variantIndex % modes.length];
          var g = 10;
          var N = m * (g + mode.sign * a);
          var wrongSignN = m * (g - mode.sign * a);
          var choice = buildChoiceObj(
            fmt(N, 1) + " N",
            "正確，「" + mode.text + "」加速度方向" + (mode.sign > 0 ? "向上（超重）" : "向下（失重）") + "，N = " + m + " × (10 " + (mode.sign > 0 ? "+" : "−") + " " + a + ") = " + fmt(N, 1) + " N。",
            [
              { text: fmt(wrongSignN, 1) + " N", exp: "將超重與失重的加速度方向正負號判斷相反。" },
              { text: fmt(m * g, 1) + " N", exp: "此為電梯靜止或等速運動時的實重 mg。" },
              { text: fmt(m * a, 1) + " N", exp: "僅算出合力 ma，忘記與重力 mg 合併。" }
            ],
            variantIndex,
            0,
            "N"
          );
          return {
            sourceTag: "參數變體·電梯視重",
            stem: "質量 " + m + " kg 的乘客站在電梯內的體重計上（取 g = 10 m/s²）。若電梯正以 " + a + " m/s² 的加速度量值「" + mode.text + "」，此時體重計顯示的正向力視重讀數為多少牛頓？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "「" + mode.text + "」代表加速度向量方向" + (mode.sign > 0 ? "向上（ay = +" + a + " m/s²）" : "向下（ay = −" + a + " m/s²）") + "。",
                "代入視重公式 N = m(g + ay) = " + m + " × (10 " + (mode.sign > 0 ? "+" : "−") + " " + a + ") = " + fmt(N, 1) + " N。"
              ],
              conceptBasis: "視重 N = m(g + ay)，超重或失重僅看加速度方向。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u2-shm-vmax",
        unitId: "p2-1-u2",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var cases = [
            { m: 0.5, k: 50, w: 10 },
            { m: 1.0, k: 16, w: 4 },
            { m: 2.0, k: 72, w: 6 },
            { m: 0.25, k: 36, w: 12 },
            { m: 1.0, k: 64, w: 8 },
            { m: 2.0, k: 50, w: 5 },
            { m: 0.5, k: 32, w: 8 },
            { m: 4.0, k: 36, w: 3 }
          ];
          var amps = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5];
          var c = cases[variantIndex % cases.length];
          var A = amps[(variantIndex + 2) % amps.length];
          var vmax = c.w * A;
          var amax = c.w * c.w * A;
          var choice = buildChoiceObj(
            "vmax = " + fmt(vmax, 2) + " m/s，amax = " + fmt(amax, 2) + " m/s²",
            "正確，ω = √(" + c.k + "/" + c.m + ") = " + c.w + " rad/s，故 vmax = ωA = " + fmt(vmax, 2) + " m/s，amax = ω²A = " + fmt(amax, 2) + " m/s²。",
            [
              {
                text: "vmax = " + fmt(vmax * 2, 2) + " m/s，amax = " + fmt(amax, 2) + " m/s²",
                exp: "計算最大速率時誤將全行程 2A 代入。"
              },
              {
                text: "vmax = " + fmt(vmax, 2) + " m/s，amax = " + fmt(amax / 2, 2) + " m/s²",
                exp: "計算最大加速度時誤乘以 1/2。"
              },
              {
                text: "vmax = " + fmt(amax, 2) + " m/s，amax = " + fmt(vmax, 2) + " m/s²",
                exp: "將 vmax = ωA 與 amax = ω²A 兩公式互換錯代。"
              }
            ],
            variantIndex,
            1,
            "m/s"
          );
          return {
            sourceTag: "參數變體·簡諧運動極值",
            stem: "光滑水平面上，質量 m = " + c.m + " kg 的木塊連接彈力常數 k = " + c.k + " N/m 的輕彈簧，作振幅 A = " + A + " m 的簡諧運動。試求平衡點最大速率 vmax 與端點最大加速度量值 amax 各為何？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "角頻率 ω = √(k / m) = √(" + c.k + " / " + c.m + ") = " + c.w + " rad/s。",
                "最大速率 vmax = ωA = " + c.w + " × " + A + " = " + fmt(vmax, 2) + " m/s。",
                "最大加速度 amax = ω²A = " + (c.w * c.w) + " × " + A + " = " + fmt(amax, 2) + " m/s²。"
              ],
              conceptBasis: "SHM 運動學極值：ω = √(k/m)，vmax = ωA，amax = ω²A。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },

      /* ================================================================
         Unit 3 (p2-1-u3) Generators (3 組)
         ================================================================ */
      {
        templateId: "g2-u3-ladder",
        unitId: "p2-1-u3",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var weights = [120, 160, 200, 240, 300, 360, 400, 480];
          var angles = [
            { deg: 45, tan: 1, label: "45°" },
            { deg: 37, tan: 0.75, label: "37°（tan37° = 3/4）" },
            { deg: 53, tan: 4 / 3, label: "53°（tan53° = 4/3）" }
          ];
          var W = weights[variantIndex % weights.length];
          var ang = angles[variantIndex % angles.length];
          var fs = W / (2 * ang.tan);
          var choice = buildChoiceObj(
            fmt(fs, 1) + " N",
            "正確，對梯底取力矩平衡得 fs = Nw = W / (2 tan" + ang.deg + "°) = " + fmt(fs, 1) + " N。",
            [
              { text: fmt(fs * 2, 1) + " N", exp: "忘記均勻長梯重心在中點（L/2），漏除以 2。" },
              { text: fmt((W * ang.tan) / 2, 1) + " N", exp: "將 tanθ 錯放在分子而非分母。" },
              { text: fmt(W, 1) + " N", exp: "誤以為地面靜摩擦力等於梯重 W。" }
            ],
            variantIndex,
            2,
            "N"
          );
          return {
            sourceTag: "參數變體·長梯靜力平衡",
            stem: "一均勻長梯重 W = " + W + " N，斜靠於光滑鉛直牆面與粗糙水平地面之間，與地面夾角為 " + ang.label + " 且保持靜止平衡。此時水平地面施於梯底的靜摩擦力 fs 量值為多少牛頓？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "以梯底為支點列力矩平衡：Nw · L sinθ = W · (L/2) cosθ。",
                "整理得牆面正向力 Nw = W / (2 tanθ)。",
                "水平力平衡 fs = Nw = " + W + " / (2 × " + fmt(ang.tan, 3) + ") = " + fmt(fs, 1) + " N。"
              ],
              conceptBasis: "斜靠光滑牆均勻長梯：fs = Nw = W / (2 tanθ)。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u3-cm-2pt",
        unitId: "p2-1-u3",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var m1List = [1, 2, 3, 2, 4, 1, 3, 5];
          var m2List = [3, 6, 7, 3, 6, 4, 5, 5];
          var x1List = [0, 2, 1, -2, 0, 1, -1, 2];
          var dList = [4, 8, 10, 5, 10, 5, 8, 6];
          var m1 = m1List[variantIndex % m1List.length];
          var m2 = m2List[variantIndex % m2List.length];
          var x1 = x1List[(variantIndex + 1) % x1List.length];
          var x2 = x1 + dList[variantIndex % dList.length];
          var xcm = (m1 * x1 + m2 * x2) / (m1 + m2);
          var swapXcm = (m2 * x1 + m1 * x2) / (m1 + m2);
          var midX = (x1 + x2) / 2;
          var choice = buildChoiceObj(
            fmt(xcm, 2) + " m",
            "正確，xcm = (" + m1 + "×" + x1 + " + " + m2 + "×" + x2 + ") / (" + (m1 + m2) + ") = " + fmt(xcm, 2) + " m。",
            [
              { text: fmt(swapXcm, 2) + " m", exp: "將兩質點質量與座標配對弄反。" },
              { text: fmt(midX, 2) + " m", exp: "誤取兩座標的幾何中點，忽略質量權重差異。" },
              { text: fmt(xcm + 1.5, 2) + " m", exp: "加權平均運算有誤。" }
            ],
            variantIndex,
            3,
            "m"
          );
          return {
            sourceTag: "參數變體·雙質點質心",
            stem: "在 x 軸上，質量 " + m1 + " kg 的質點位於 x = " + x1 + " m，質量 " + m2 + " kg 的質點位於 x = " + x2 + " m。此雙質點系統的質心座標 xcm 為多少公尺？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "套用一維質心座標公式 xcm = (m1 x1 + m2 x2) / (m1 + m2)。",
                "代入得 xcm = [" + m1 + "×(" + x1 + ") + " + m2 + "×(" + x2 + ")] / " + (m1 + m2) + " = " + fmt(xcm, 2) + " m。"
              ],
              conceptBasis: "質心座標為質量加權平均，偏向質量較大者。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u3-roll-acc",
        unitId: "p2-1-u3",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        build: function (variantIndex) {
          var shapes = [
            { name: "薄圓環（I = MR²）", k: 1 },
            { name: "均勻實心圓柱（I = ½MR²）", k: 0.5 },
            { name: "均勻實心球（I = ⅖MR²）", k: 0.4 },
            { name: "薄壁空心球（I = ⅔MR²）", k: 2 / 3 }
          ];
          var angles = [
            { deg: 30, sin: 0.5, label: "30°" },
            { deg: 37, sin: 0.6, label: "37°（sin37° = 0.6）" },
            { deg: 53, sin: 0.8, label: "53°（sin53° = 0.8）" }
          ];
          var sh = shapes[variantIndex % shapes.length];
          var ang = angles[(variantIndex + 1) % angles.length];
          var g = 10;
          var gSin = g * ang.sin;
          var a = gSin / (1 + sh.k);
          var choice = buildChoiceObj(
            fmt(a, 2) + " m/s²",
            "正確，a = g sinθ / (1 + I/MR²) = " + fmt(gSin, 1) + " / " + fmt(1 + sh.k, 2) + " = " + fmt(a, 2) + " m/s²。",
            [
              { text: fmt(gSin, 2) + " m/s²", exp: "此為無摩擦純滑動加速度 g sinθ，忽略了轉動慣量。" },
              { text: fmt(gSin * sh.k, 2) + " m/s²", exp: "誤將係數 I/MR² 直接乘在 g sinθ 上。" },
              { text: fmt(gSin / (1 + 2 * sh.k), 2) + " m/s²", exp: "分母轉動慣量項係數代入錯誤。" }
            ],
            variantIndex,
            0,
            "m/s²"
          );
          return {
            sourceTag: "[超綱延伸] 參數變體·斜面純滾動",
            stem: "[超綱延伸] 將一" + sh.name + "置於傾角 " + ang.label + " 的粗糙斜面上由靜止釋放，使其沿斜面作無滑動純滾動（取 g = 10 m/s²）。則其質心加速度大小為何？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "純滾動質心加速度公式：a = g sinθ / (1 + I / MR²)。",
                "代入 g sinθ = " + fmt(gSin, 1) + " m/s² 與 I / MR² = " + fmt(sh.k, 2) + "，得 a = " + fmt(a, 2) + " m/s²。"
              ],
              conceptBasis: "斜面純滾動動力學：a = g sinθ / (1 + I/MR²)。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },

      /* ================================================================
         Unit 4 (p2-2-u1) Generators (3 組)
         ================================================================ */
      {
        templateId: "g2-u4-impulse",
        unitId: "p2-2-u1",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var mList = [0.2, 0.4, 0.5, 0.25, 0.3, 0.6];
          var viList = [10, 15, 20, 12, 18, 25];
          var vfList = [15, 25, 30, 18, 22, 15];
          var dtList = [0.01, 0.02, 0.05, 0.04];
          var m = mList[variantIndex % mList.length];
          var vi = viList[(variantIndex + 1) % viList.length];
          var vf = vfList[(variantIndex + 2) % vfList.length];
          var dt = dtList[variantIndex % dtList.length];
          var dp = m * (vf + vi);
          var F = dp / dt;
          var wrongDiff = (m * Math.abs(vf - vi)) / dt;
          if (wrongDiff === 0) wrongDiff = (m * vi) / dt;
          var choice = buildChoiceObj(
            fmt(F, 1) + " N",
            "正確，反彈速度變號 Δp = " + m + "×(" + vf + "+" + vi + ") = " + fmt(dp, 2) + " N·s，平均力 F = " + fmt(F, 1) + " N。",
            [
              { text: fmt(wrongDiff, 1) + " N", exp: "忘記反彈方向相反須變號，誤將兩速率相減。" },
              { text: fmt(dp, 2) + " N", exp: "僅算出動量變化量（衝量）Δp，忘記除以作用時間 Δt。" },
              { text: fmt(F / 2, 1) + " N", exp: "平均衝擊力少算了 2 倍。" }
            ],
            variantIndex,
            1,
            "N"
          );
          return {
            sourceTag: "參數變體·衝量與平均力",
            stem: "一質量 " + m + " kg 的球以 " + vi + " m/s 水平飛向球拍，與球拍接觸 " + dt + " s 後，以 " + vf + " m/s 沿原直線反向彈回。球拍施於球的平均作用力量值為多少牛頓？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "取彈回方向為正：vi = −" + vi + " m/s，vf = +" + vf + " m/s。",
                "動量變化量 Δp = " + m + " × [" + vf + " − (−" + vi + ")] = " + fmt(dp, 2) + " N·s。",
                "平均作用力 F均 = Δp / Δt = " + fmt(dp, 2) + " / " + dt + " = " + fmt(F, 1) + " N。"
              ],
              conceptBasis: "衝量動量定理 F均 Δt = m(vf − vi)，反彈務必注意正負號。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u4-elastic-1d",
        unitId: "p2-2-u1",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var pairs = [
            { m1: 1, m2: 2, v1: 9 },
            { m1: 1, m2: 3, v1: 8 },
            { m1: 2, m2: 3, v1: 10 },
            { m1: 3, m2: 1, v1: 8 },
            { m1: 2, m2: 6, v1: 12 },
            { m1: 3, m2: 2, v1: 15 },
            { m1: 1, m2: 4, v1: 10 },
            { m1: 4, m2: 1, v1: 10 }
          ];
          var p = pairs[variantIndex % pairs.length];
          var vcm = (p.m1 * p.v1) / (p.m1 + p.m2);
          var v1p = 2 * vcm - p.v1;
          var v2p = 2 * vcm;
          var choice = buildChoiceObj(
            "v1′ = " + fmt(v1p, 1) + " m/s，v2′ = " + fmt(v2p, 1) + " m/s",
            "正確，質心速度 vcm = " + fmt(vcm, 1) + " m/s，由鏡像公式得 v1′ = " + fmt(v1p, 1) + " m/s，v2′ = " + fmt(v2p, 1) + " m/s。",
            [
              {
                text: "v1′ = " + fmt(vcm, 1) + " m/s，v2′ = " + fmt(vcm, 1) + " m/s",
                exp: "此為完全非彈性碰撞（碰後黏合共速 vcm）之速度。"
              },
              {
                text: "v1′ = 0 m/s，v2′ = " + fmt(p.v1, 1) + " m/s",
                exp: "速度互換僅發生於兩球質量相等（m1 = m2）之特例。"
              },
              {
                text: "v1′ = " + fmt(-v1p, 1) + " m/s，v2′ = " + fmt(v2p / 2, 1) + " m/s",
                exp: "末速方向與係數不符合彈性碰撞動量與動能守恆。"
              }
            ],
            variantIndex,
            2,
            "m/s"
          );
          return {
            sourceTag: "參數變體·一維彈性碰撞",
            stem: "光滑水平面上，質量 " + p.m1 + " kg 的甲球以 +" + p.v1 + " m/s 速度正面彈性碰撞靜止、質量 " + p.m2 + " kg 的乙球。碰撞後甲球速度 v1′ 與乙球速度 v2′ 各為何？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "質心速度 vcm = (" + p.m1 + " × " + p.v1 + ") / (" + (p.m1 + p.m2) + ") = " + fmt(vcm, 1) + " m/s。",
                "套用一維彈性碰撞速解：v1′ = 2vcm − v1 = " + fmt(2 * vcm, 1) + " − " + p.v1 + " = " + fmt(v1p, 1) + " m/s。",
                "v2′ = 2vcm − 0 = " + fmt(v2p, 1) + " m/s。"
              ],
              conceptBasis: "一維彈性碰撞質心法：v1′ = 2vcm − v1，v2′ = 2vcm − v2。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u4-inelastic-loss",
        unitId: "p2-2-u1",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var pairs = [
            { m1: 2, m2: 3, v1: 10 },
            { m1: 1, m2: 3, v1: 12 },
            { m1: 2, m2: 2, v1: 8 },
            { m1: 3, m2: 2, v1: 10 },
            { m1: 4, m2: 6, v1: 10 },
            { m1: 1, m2: 4, v1: 20 },
            { m1: 3, m2: 3, v1: 6 },
            { m1: 2, m2: 6, v1: 16 }
          ];
          var p = pairs[variantIndex % pairs.length];
          var ki = 0.5 * p.m1 * p.v1 * p.v1;
          var vf = (p.m1 * p.v1) / (p.m1 + p.m2);
          var kf = 0.5 * (p.m1 + p.m2) * vf * vf;
          var dK = ki - kf;
          var choice = buildChoiceObj(
            fmt(dK, 1) + " J",
            "正確，碰前動能 " + fmt(ki, 1) + " J、碰後共速動能 " + fmt(kf, 1) + " J，損失動能 ΔK = " + fmt(dK, 1) + " J。",
            [
              { text: fmt(kf, 1) + " J", exp: "此為碰撞後系統剩餘的總動能，非損失量。" },
              { text: fmt(ki, 1) + " J", exp: "此為碰前總動能，系統具質心動能故不可能 100% 損失。" },
              { text: fmt(dK / 2, 1) + " J", exp: "動能損失計算漏乘係數 2。" }
            ],
            variantIndex,
            3,
            "J"
          );
          return {
            sourceTag: "參數變體·完全非彈性動能損失",
            stem: "光滑水平面上，質量 " + p.m1 + " kg 的滑車以 " + p.v1 + " m/s 撞上另一靜止、質量 " + p.m2 + " kg 的滑車，兩車碰後黏合為一體共同滑行。此碰撞過程共損失多少焦耳的動能？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "碰前動能 Ki = ½ × " + p.m1 + " × " + p.v1 + "² = " + fmt(ki, 1) + " J。",
                "共速 vf = (" + p.m1 + " × " + p.v1 + ") / (" + (p.m1 + p.m2) + ") = " + fmt(vf, 2) + " m/s。",
                "碰後動能 Kf = ½ × " + (p.m1 + p.m2) + " × vf² = " + fmt(kf, 1) + " J，損失 ΔK = Ki − Kf = " + fmt(dK, 1) + " J。"
              ],
              conceptBasis: "完全非彈性碰撞最大動能損耗 ΔK = ½ [m1m2/(m1+m2)] (v1 − v2)²。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },

      /* ================================================================
         Unit 5 (p2-2-u2) Generators (3 組)
         ================================================================ */
      {
        templateId: "g2-u5-kepler3",
        unitId: "p2-2-u2",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var cases = [
            { r1: 1, r2: 7, a: 4, T: 8 },
            { r1: 2, r2: 16, a: 9, T: 27 },
            { r1: 1, r2: 17, a: 9, T: 27 },
            { r1: 3, r2: 5, a: 4, T: 8 },
            { r1: 2, r2: 30, a: 16, T: 64 },
            { r1: 4, r2: 28, a: 16, T: 64 },
            { r1: 5, r2: 45, a: 25, T: 125 },
            { r1: 1, r2: 49, a: 25, T: 125 }
          ];
          var c = cases[variantIndex % cases.length];
          var choice = buildChoiceObj(
            c.T + " 年",
            "正確，半長軸 a = (" + c.r1 + "+" + c.r2 + ")/2 = " + c.a + " AU，故 T = a^(3/2) = " + c.T + " 年。",
            [
              { text: c.a + " 年", exp: "誤以為週期與半長軸一次方成正比。" },
              { text: (c.a * c.a) + " 年", exp: "誤以為週期與半長軸平方成正比。" },
              { text: (c.T * 2) + " 年", exp: "誤將長軸長 2a 當成半長軸 a 代入克卜勒第三定律。" }
            ],
            variantIndex,
            0,
            "年"
          );
          return {
            sourceTag: "參數變體·克卜勒第三定律",
            stem: "已知地球繞太陽公轉半長軸為 1 AU、週期為 1 年。某彗星繞太陽運行的近日距為 " + c.r1 + " AU、遠日距為 " + c.r2 + " AU，則此彗星的公轉週期為多少年？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "先求橢圓軌道半長軸：a = (r近 + r遠) / 2 = (" + c.r1 + " + " + c.r2 + ") / 2 = " + c.a + " AU。",
                "依克卜勒第三定律 T² = a³ → T = " + c.a + "^(3/2) = " + c.T + " 年。"
              ],
              conceptBasis: "克卜勒第三定律 T² ∝ a³，其中半長軸 a = (r近 + r遠)/2。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u5-orbit-v",
        unitId: "p2-2-u2",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var kList = [4, 9, 16, 25];
          var v0List = [8, 12, 16, 20, 24, 30];
          var k = kList[variantIndex % kList.length];
          var sqrtK = Math.round(Math.sqrt(k));
          var v0 = v0List[(variantIndex + 1) % v0List.length];
          var v = v0 / sqrtK;
          var choice = buildChoiceObj(
            fmt(v, 2) + " km/s",
            "正確，軌道速率 v ∝ 1/√r，半徑變為 " + k + " 倍時，速率降為 " + v0 + " / " + sqrtK + " = " + fmt(v, 2) + " km/s。",
            [
              { text: fmt(v0 / k, 2) + " km/s", exp: "忘記開根號，誤以為軌道速率與半徑一次方成反比。" },
              { text: fmt(v0 * sqrtK, 2) + " km/s", exp: "將高低軌速率關係弄反，軌道越高應越慢。" },
              { text: fmt(v0 / (k * k), 2) + " km/s", exp: "誤將重力平方反比直接套用於軌道速率。" }
            ],
            variantIndex,
            1,
            "km/s"
          );
          return {
            sourceTag: "參數變體·衛星軌道速率",
            stem: "某行星近表面（軌道半徑 R）圓軌道衛星的運行速率為 " + v0 + " km/s。若另一顆衛星在距該行星中心 " + k + "R 的高圓軌道上運行，則其軌道速率為多少 km/s？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "圓軌道速率公式 v = √(GM / r)，與 √r 成反比。",
                "軌道半徑由 R 增為 " + k + "R，速率變為原來的 1/√" + k + " = 1/" + sqrtK + "。",
                "故 v = " + v0 + " / " + sqrtK + " = " + fmt(v, 2) + " km/s。"
              ],
              conceptBasis: "衛星圓軌道速率 v = √(GM/r) ∝ r^(-1/2)。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u5-binary-r",
        unitId: "p2-2-u2",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        build: function (variantIndex) {
          var pairs = [
            { m1: 1, m2: 3, d: 12 },
            { m1: 1, m2: 4, d: 15 },
            { m1: 2, m2: 3, d: 20 },
            { m1: 2, m2: 6, d: 16 },
            { m1: 3, m2: 7, d: 30 },
            { m1: 1, m2: 2, d: 18 },
            { m1: 3, m2: 5, d: 24 },
            { m1: 4, m2: 6, d: 25 }
          ];
          var p = pairs[variantIndex % pairs.length];
          var r1 = (p.m2 / (p.m1 + p.m2)) * p.d;
          var r2 = p.d - r1;
          var choice = buildChoiceObj(
            "r1 = " + fmt(r1, 1) + " AU，r2 = " + fmt(r2, 1) + " AU",
            "正確，軌道半徑與質量成反比：r1 = [" + p.m2 + "/(" + (p.m1 + p.m2) + ")]×" + p.d + " = " + fmt(r1, 1) + " AU，r2 = " + fmt(r2, 1) + " AU。",
            [
              {
                text: "r1 = " + fmt(r2, 1) + " AU，r2 = " + fmt(r1, 1) + " AU",
                exp: "將雙星軌道半徑與質量的反比關係寫反（質量小者半徑大）。"
              },
              {
                text: "r1 = " + fmt(p.d / 2, 1) + " AU，r2 = " + fmt(p.d / 2, 1) + " AU",
                exp: "誤將共同質心設於兩星幾何中點。"
              },
              {
                text: "r1 = " + fmt(p.d, 1) + " AU，r2 = " + fmt(r2, 1) + " AU",
                exp: "誤將兩星間距 d 直接當成輕星的軌道半徑。"
              }
            ],
            variantIndex,
            2,
            "AU"
          );
          return {
            sourceTag: "[超綱延伸] 參數變體·雙星軌道半徑",
            stem: "[超綱延伸] 孤立雙星系統中，甲星（質量 " + p.m1 + " M☉）與乙星（質量 " + p.m2 + " M☉）中心相距 " + p.d + " AU，繞共同質心作等速圓周互繞運動。則甲星軌道半徑 r1 與乙星軌道半徑 r2 各為何？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "雙星繞共同質心運動，滿足 m1 r1 = m2 r2 且 r1 + r2 = d。",
                "r1 = [m2 / (m1 + m2)] d = (" + p.m2 + " / " + (p.m1 + p.m2) + ") × " + p.d + " = " + fmt(r1, 1) + " AU。",
                "r2 = d − r1 = " + fmt(r2, 1) + " AU。"
              ],
              conceptBasis: "雙星軌道半徑比 r1 : r2 = m2 : m1。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },

      /* ================================================================
         Unit 6 (p2-2-u3) Generators (3 組)
         ================================================================ */
      {
        templateId: "g2-u6-var-work",
        unitId: "p2-2-u3",
        difficulty: "basic",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var kList = [4, 6, 8, 10, 12, 14, 16, 20];
          var x1List = [0, 1, 2, 1, 0, 2, 1, 2];
          var x2List = [4, 3, 4, 5, 5, 6, 4, 5];
          var k = kList[variantIndex % kList.length];
          var x1 = x1List[(variantIndex + 1) % x1List.length];
          var x2 = x2List[(variantIndex + 1) % x2List.length];
          var W = 0.5 * k * (x2 * x2 - x1 * x1);
          var wrongEnd = 0.5 * k * x2 * x2;
          if (x1 === 0) wrongEnd = k * x2 * x2;
          var wrongRect = k * x2 * (x2 - x1);
          var choice = buildChoiceObj(
            fmt(W, 1) + " J",
            "正確，F-x 圖面積 W = ½ × " + k + " × (" + x2 + "² − " + x1 + "²) = " + fmt(W, 1) + " J。",
            [
              { text: fmt(wrongRect, 1) + " J", exp: "誤將終點最大力當成定力直接乘以位移。" },
              { text: fmt(wrongEnd, 1) + " J", exp: "未正確計算起訖點之間的梯形面積。" },
              { text: fmt(0.5 * k * (x2 - x1) * (x2 - x1), 1) + " J", exp: "誤將 (x2² − x1²) 寫成 (x2 − x1)²。" }
            ],
            variantIndex,
            3,
            "J"
          );
          return {
            sourceTag: "參數變體·線性變力作功",
            stem: "一質點沿 x 軸移動，所受水平外力隨座標關係為 F(x) = " + k + "x（F 單位為 N，x 單位為 m）。當質點自 x = " + x1 + " m 移動至 x = " + x2 + " m 時，此外力共作功多少焦耳？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "F(x) = " + k + "x 在 x = " + x1 + " m 時為 " + (k * x1) + " N，在 x = " + x2 + " m 時為 " + (k * x2) + " N。",
                "F-x 圖所圍梯形（或三角形）面積 W = ½ × (" + (k * x1) + " + " + (k * x2) + ") × (" + (x2 - x1) + ") = " + fmt(W, 1) + " J。"
              ],
              conceptBasis: "線性變力作功 W = ½ k (x2² − x1²)。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u6-gas-vrms",
        unitId: "p2-2-u3",
        difficulty: "standard",
        isExtended: false,
        defaultCount: 8,
        build: function (variantIndex) {
          var pairs = [
            { name1: "氫氣（H₂, M=2）", m1: 2, name2: "氧氣（O₂, M=32）", m2: 32 },
            { name1: "氦氣（He, M=4）", m1: 4, name2: "甲烷（CH₄, M=16）", m2: 16 },
            { name1: "氦氣（He, M=4）", m1: 4, name2: "二氧化硫（SO₂, M=64）", m2: 64 },
            { name1: "氫氣（H₂, M=2）", m1: 2, name2: "氦氣（He, M=4）", m2: 4 }
          ];
          var tempRatios = [
            { t1: 300, t2: 300 },
            { t1: 600, t2: 300 },
            { t1: 300, t2: 1200 },
            { t1: 400, t2: 100 }
          ];
          var p = pairs[variantIndex % pairs.length];
          var tr = tempRatios[Math.floor(variantIndex / 2) % tempRatios.length];
          var ratio = Math.sqrt((tr.t1 / p.m1) / (tr.t2 / p.m2));
          var choice = buildChoiceObj(
            fmt(ratio, 2) + " 倍",
            "正確，v1/v2 = √[(T1/M1) / (T2/M2)] = √[(" + tr.t1 + "/" + p.m1 + ") / (" + tr.t2 + "/" + p.m2 + ")] = " + fmt(ratio, 2) + " 倍。",
            [
              { text: fmt(ratio * ratio, 2) + " 倍", exp: "忘記對 (T/M) 比值開根號。" },
              { text: fmt(1 / ratio, 2) + " 倍", exp: "將兩氣體速率比值的分子分母倒置。" },
              { text: fmt(Math.sqrt(p.m2 / p.m1), 2) + " 倍", exp: "漏算了兩者絕對溫度 T 的差異。" }
            ],
            variantIndex,
            0,
            "倍"
          );
          return {
            sourceTag: "參數變體·氣體方均根速率",
            stem: "比較處於絕對溫度 " + tr.t1 + " K 的" + p.name1 + "與絕對溫度 " + tr.t2 + " K 的" + p.name2 + "（皆視為理想氣體），前者分子的方均根速率是後者的多少倍？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "理想氣體方均根速率公式 vrms = √(3RT / M) ∝ √(T / M)。",
                "比值 v1 / v2 = √[(T1 / T2) × (M2 / M1)] = √[(" + tr.t1 + "/" + tr.t2 + ") × (" + p.m2 + "/" + p.m1 + ")] = " + fmt(ratio, 2) + " 倍。"
              ],
              conceptBasis: "方均根速率 vrms = √(3RT/M)。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      },
      {
        templateId: "g2-u6-bernoulli",
        unitId: "p2-2-u3",
        difficulty: "advanced",
        isExtended: true,
        defaultCount: 8,
        build: function (variantIndex) {
          var v1List = [1, 2, 3, 2, 1, 2, 3, 4];
          var ratioList = [3, 3, 2, 4, 5, 2, 3, 2];
          var v1 = v1List[variantIndex % v1List.length];
          var k = ratioList[variantIndex % ratioList.length];
          var v2 = v1 * k;
          var rho = 1000;
          var dP = 0.5 * rho * (v2 * v2 - v1 * v1);
          var wrongSqDiff = 0.5 * rho * (v2 - v1) * (v2 - v1);
          var choice = buildChoiceObj(
            fmt(dP, 0) + " Pa",
            "正確，連續方程得 v2 = " + v2 + " m/s，由白努力定律 ΔP = ½×1000×(" + v2 + "²−" + v1 + "²) = " + fmt(dP, 0) + " Pa。",
            [
              { text: fmt(wrongSqDiff, 0) + " Pa", exp: "誤將 (v2² − v1²) 算成 (v2 − v1)²。" },
              { text: fmt(dP * 2, 0) + " Pa", exp: "白努力動壓項 ½ρv² 漏乘係數 1/2。" },
              { text: fmt(0.5 * rho * v2 * v2, 0) + " Pa", exp: "忘記扣除粗管處原本的動壓項 ½ρv1²。" }
            ],
            variantIndex,
            1,
            "Pa"
          );
          return {
            sourceTag: "[超綱延伸] 參數變體·白努力靜壓差",
            stem: "[超綱延伸] 水平文氏管中穩定流動著清水（密度 ρ = 1000 kg/m³）。粗管段截面積為 A1、水流速率 v1 = " + v1 + " m/s；細管段截面積為 A2 = A1 / " + k + "。試求粗管與細管間的靜壓差 P1 − P2 為多少帕斯卡（Pa）？",
            options: choice.options,
            answer: choice.answer,
            explanation: {
              steps: [
                "連續方程式 A1 v1 = A2 v2 → v2 = " + k + " × " + v1 + " = " + v2 + " m/s。",
                "水平管白努力定律：P1 − P2 = ½ ρ (v2² − v1²) = 500 × (" + (v2 * v2) + " − " + (v1 * v1) + ") = " + fmt(dP, 0) + " Pa。"
              ],
              conceptBasis: "連續方程式與白努力定律聯立：ΔP = ½ρ(v2² − v1²)。",
              optionAnalysis: choice.optionAnalysis
            }
          };
        }
      }
    ]
  };

  window.PHYSICS_EXTRA_G2.generators.forEach(function (gen) {
    var origBuild = gen.build;
    gen.build = function (variantIndex) {
      var raw = origBuild.call(gen, variantIndex);
      return Object.assign(
        {
          id: gen.templateId + "-v" + (variantIndex + 1),
          templateId: gen.templateId,
          unitId: gen.unitId,
          questionType: "parametric",
          difficulty: gen.difficulty,
          isExtended: Boolean(gen.isExtended)
        },
        raw
      );
    };
  });
})();
