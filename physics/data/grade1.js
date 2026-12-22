window.PHYSICS_DATA_G1 = {
  gradeId: "p1",
  gradeLabel: "高一必修物理",
  semesters: [
    {
      semesterId: "p1-1",
      semesterLabel: "一上",
      bookTitle: "必修物理上：物理量、運動學與電磁現象",
      units: [
        /* ==================================================================
           p1-1-u1  Ch1 物理量、因次分析與物質組成
           ================================================================== */
        {
          id: "p1-1-u1",
          gradeId: "p1",
          gradeLabel: "高一",
          semesterId: "p1-1",
          semesterLabel: "一上",
          bookLabel: "必修物理",
          track: "必修",
          code: "Ch1",
          title: "物理量、因次分析與物質組成",
          subtitle: "SI 七大基本單位、數量級與因次分析、原子核與夸克模型、四大基本交互作用",
          examTags: ["學測必考", "108課綱必修", "因次檢核", "基本交互作用"],
          summary:
            "建立國際單位制（SI）七大基本量與導出量的換算架構，運用因次分析檢驗物理公式合理性；從宏觀宇宙到微觀原子核與夸克尺度認識物質層級，並比較重力、電磁力、強力與弱力四大基本交互作用。",
          lessons: {
            basic: {
              focus: "認識 SI 七大基本物理量、常見科學記號詞頭，以及物質由原子至夸克的微觀層級",
              keyPoints: [
                {
                  heading: "國際單位制（SI）七大基本量與導出量",
                  content:
                    "物理量由「數值」與「單位」組成。2019 年起 SI 七大基本單位全部改由自然界基本常數定義：長度公尺（m）、質量公斤（kg）、時間秒（s）、電流安培（A）、熱力學溫度克耳文（K）、物質的量莫耳（mol）、發光強度燭光（cd）。其餘如力（N）、能量（J）、功率（W）皆為由基本量組合而成的導出量。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>1</mn><mspace width="0.2em"/><mtext>N</mtext><mo>=</mo><mn>1</mn><mspace width="0.2em"/><mtext>kg</mtext><mo>·</mo><mtext>m</mtext><mo>·</mo><msup><mtext>s</mtext><mrow><mo>−</mo><mn>2</mn></mrow></msup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mn>1</mn><mspace width="0.2em"/><mtext>J</mtext><mo>=</mo><mn>1</mn><mspace width="0.2em"/><mtext>kg</mtext><mo>·</mo><msup><mtext>m</mtext><mn>2</mn></msup><mo>·</mo><msup><mtext>s</mtext><mrow><mo>−</mo><mn>2</mn></mrow></msup></mrow></math>',
                  svgCaption: "SI 七大基本單位與常見力學導出單位（N、J、W）的組合關係",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SI七大基本單位與導出單位關係圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="196" height="196" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="268" y="42" width="192" height="196" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/><line x1="216" y1="108" x2="262" y2="108" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p1-1-u1-b1-arr)"/><line x1="216" y1="154" x2="262" y2="154" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p1-1-u1-b1-arr)"/><line x1="216" y1="200" x2="262" y2="200" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p1-1-u1-b1-arr)"/><rect x="34" y="72" width="168" height="22" rx="4" fill="#ffffff" stroke="#93c5fd"/><rect x="34" y="100" width="168" height="22" rx="4" fill="#ffffff" stroke="#93c5fd"/><rect x="34" y="128" width="168" height="22" rx="4" fill="#ffffff" stroke="#93c5fd"/><rect x="34" y="156" width="168" height="22" rx="4" fill="#ffffff" stroke="#93c5fd"/><rect x="34" y="184" width="168" height="44" rx="4" fill="#ffffff" stroke="#93c5fd"/><rect x="282" y="88" width="164" height="36" rx="6" fill="#ffffff" stroke="#5eead4"/><rect x="282" y="136" width="164" height="36" rx="6" fill="#ffffff" stroke="#5eead4"/><rect x="282" y="184" width="164" height="36" rx="6" fill="#ffffff" stroke="#5eead4"/><g class="svg-anno" font-size="11"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">SI 七大基本單位 → 導出單位組合</text><text x="118" y="62" text-anchor="middle" font-weight="700" fill="#1d4ed8">七大基本物理量</text><text x="118" y="87" text-anchor="middle" fill="#1e3a8a">長度 m（公尺）｜質量 kg</text><text x="118" y="115" text-anchor="middle" fill="#1e3a8a">時間 s（秒）｜電流 A</text><text x="118" y="143" text-anchor="middle" fill="#1e3a8a">溫度 K（克耳文）</text><text x="118" y="171" text-anchor="middle" fill="#1e3a8a">物質的量 mol｜光強 cd</text><text x="118" y="202" text-anchor="middle" font-size="10.5" fill="#475569">2019年起全由自然常數</text><text x="118" y="218" text-anchor="middle" font-size="10.5" fill="#475569">(c, h, e, kB, NA) 定義</text><text x="364" y="62" text-anchor="middle" font-weight="700" fill="#0f766e">常見力學導出量</text><text x="364" y="103" text-anchor="middle" font-weight="700" fill="#0f766e">力：1 N</text><text x="364" y="118" text-anchor="middle" font-size="10.5" fill="#334155">= kg·m/s²</text><text x="364" y="151" text-anchor="middle" font-weight="700" fill="#0f766e">功／能：1 J</text><text x="364" y="166" text-anchor="middle" font-size="10.5" fill="#334155">= N·m = kg·m²/s²</text><text x="364" y="199" text-anchor="middle" font-weight="700" fill="#0f766e">功率：1 W</text><text x="364" y="214" text-anchor="middle" font-size="10.5" fill="#334155">= J/s = kg·m²/s³</text></g></svg>'
                },
                {
                  heading: "物質的微觀組成與尺度層級",
                  content:
                    "物質由原子構成（約 10⁻¹⁰ m），原子由外圍電子（輕子，具基本電荷 −e）與中心的原子核（約 10⁻¹⁵ m）組成。原子核內含質子與中子（合稱核子，約 10⁻¹⁵ m），而每個核子由三個夸克透過膠子束縛而成：質子為 uud（電荷 +2/3 +2/3 −1/3 = +1），中子為 udd（電荷 +2/3 −1/3 −1/3 = 0）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>p</mi><mo>=</mo><mi>u</mi><mi>u</mi><mi>d</mi><mspace width="0.4em"/><mo>(</mo><mi>q</mi><mo>=</mo><mo>+</mo><mi>e</mi><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>n</mi><mo>=</mo><mi>u</mi><mi>d</mi><mi>d</mi><mspace width="0.4em"/><mo>(</mo><mi>q</mi><mo>=</mo><mn>0</mn><mo>)</mo></mrow></math>',
                  svgCaption: "由原子（10⁻¹⁰ m）→ 原子核（10⁻¹⁵ m）→ 質子與中子夸克組成的微觀層級",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="物質微觀結構與夸克組成圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><ellipse cx="90" cy="130" rx="52" ry="22" fill="none" stroke="#60a5fa" stroke-width="1.5" transform="rotate(-30 90 130)"/><ellipse cx="90" cy="130" rx="52" ry="22" fill="none" stroke="#60a5fa" stroke-width="1.5" transform="rotate(30 90 130)"/><circle cx="90" cy="130" r="10" fill="#ef4444"/><circle cx="134" cy="106" r="4" fill="#2563eb"/><circle cx="48" cy="154" r="4" fill="#2563eb"/><line x1="148" y1="130" x2="180" y2="130" stroke="#475569" stroke-width="1.8" marker-end="url(#phys-p1-1-u1-b2-arr)"/><circle cx="222" cy="130" r="34" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="212" cy="122" r="10" fill="#ef4444"/><circle cx="232" cy="122" r="10" fill="#64748b"/><circle cx="222" cy="140" r="10" fill="#ef4444"/><circle cx="210" cy="142" r="10" fill="#64748b"/><line x1="262" y1="114" x2="300" y2="94" stroke="#475569" stroke-width="1.8" marker-end="url(#phys-p1-1-u1-b2-arr)"/><line x1="262" y1="146" x2="300" y2="168" stroke="#475569" stroke-width="1.8" marker-end="url(#phys-p1-1-u1-b2-arr)"/><circle cx="352" cy="92" r="32" fill="#fff1f2" stroke="#e11d48" stroke-width="1.8"/><circle cx="342" cy="84" r="9" fill="#2563eb"/><circle cx="362" cy="84" r="9" fill="#2563eb"/><circle cx="352" cy="104" r="9" fill="#0d9488"/><circle cx="352" cy="176" r="32" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/><circle cx="352" cy="164" r="9" fill="#2563eb"/><circle cx="342" cy="186" r="9" fill="#0d9488"/><circle cx="362" cy="186" r="9" fill="#0d9488"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">物質微觀層級：原子 → 原子核 → 核子 → 夸克</text><text x="90" y="200" font-weight="700" fill="#1d4ed8">原子</text><text x="90" y="216" font-size="10.5" fill="#475569">約 10⁻¹⁰ m</text><text x="222" y="200" font-weight="700" fill="#b91c1c">原子核</text><text x="222" y="216" font-size="10.5" fill="#475569">約 10⁻¹⁵ m</text><text x="342" y="88" font-size="10" font-weight="700" fill="#ffffff">u</text><text x="362" y="88" font-size="10" font-weight="700" fill="#ffffff">u</text><text x="352" y="108" font-size="10" font-weight="700" fill="#ffffff">d</text><text x="352" y="168" font-size="10" font-weight="700" fill="#ffffff">u</text><text x="342" y="190" font-size="10" font-weight="700" fill="#ffffff">d</text><text x="362" y="190" font-size="10" font-weight="700" fill="#ffffff">d</text><text x="424" y="88" font-weight="700" fill="#be123c">質子 p</text><text x="424" y="104" font-size="10.5" fill="#475569">uud (+e)</text><text x="424" y="172" font-weight="700" fill="#334155">中子 n</text><text x="424" y="188" font-size="10.5" fill="#475569">udd (0)</text><text x="240" y="242" font-size="10.5" fill="#475569">上夸克 u 電荷 +2/3 e；下夸克 d 電荷 −1/3 e；電子為不可再分之輕子</text></g></svg>'
                }
              ],
              quickCheck:
                "SI 質量基本單位是「公斤（kg）」而非公克（g）；原子直徑約為原子核直徑的 10⁵ 倍（十萬倍）。"
            },
            standard: {
              focus: "運用因次分析檢驗公式正確性與推導常數單位，並比較四大基本交互作用之特性",
              keyPoints: [
                {
                  heading: "因次分析（Dimensional Analysis）與公式檢核",
                  content:
                    "任一正確的物理等式，等號兩側及所有加減項的因次（以長度 [L]、質量 [M]、時間 [T]、電流 [I] 表示）必須完全相同，稱為「因次齊次性」。因次分析可迅速排除錯誤公式並推算未知物理常數（如萬有引力常數 G、普朗克常數 h）的 SI 單位，但無法決定無因次比例常數（如 1/2、2π）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>[</mo><mi>F</mi><mo>]</mo><mo>=</mo><msup><mi>M</mi><mn>1</mn></msup><msup><mi>L</mi><mn>1</mn></msup><msup><mi>T</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup><mspace width="0.8em"/><mo>⇒</mo><mspace width="0.8em"/><mo>[</mo><mi>G</mi><mo>]</mo><mo>=</mo><mfrac><mrow><mo>[</mo><mi>F</mi><mo>]</mo><mo>[</mo><msup><mi>r</mi><mn>2</mn></msup><mo>]</mo></mrow><mrow><mo>[</mo><msup><mi>m</mi><mn>2</mn></msup><mo>]</mo></mrow></mfrac><mo>=</mo><msup><mi>M</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><msup><mi>L</mi><mn>3</mn></msup><msup><mi>T</mi><mrow><mo>−</mo><mn>2</mn></mrow></msup></mrow></math>',
                  svgCaption: "以單擺週期公式 T ∝ Lᵃ gᵇ 示範因次分析聯立解指數的步驟",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="因次分析推導單擺週期流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="48" width="128" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="176" y="48" width="136" height="72" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.6"/><rect x="336" y="48" width="120" height="72" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/><line x1="152" y1="84" x2="172" y2="84" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p1-1-u1-s1-arr)"/><line x1="312" y1="84" x2="332" y2="84" stroke="#2563eb" stroke-width="2" marker-end="url(#phys-p1-1-u1-s1-arr)"/><rect x="24" y="144" width="432" height="92" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">因次分析範例：推導單擺週期 T ＝ k · Lᵃ · gᵇ</text><text x="88" y="72" font-weight="700" fill="#1d4ed8">1. 列出基本因次</text><text x="88" y="92" font-size="10.5" fill="#334155">[T] = T¹</text><text x="88" y="108" font-size="10.5" fill="#334155">[L] = L, [g] = L·T⁻²</text><text x="244" y="72" font-weight="700" fill="#a16207">2. 比較指數聯立</text><text x="244" y="92" font-size="10.5" fill="#334155">T¹ = Lᵃ⁺ᵇ · T⁻²ᵇ</text><text x="244" y="108" font-size="10.5" fill="#334155">−2b = 1, a + b = 0</text><text x="396" y="72" font-weight="700" fill="#0f766e">3. 得出關係式</text><text x="396" y="92" font-size="10.5" fill="#334155">a = 1/2, b = −1/2</text><text x="396" y="108" font-weight="700" fill="#0f766e">T = k · √(L/g)</text><text x="240" y="168" font-weight="700" fill="#0f172a">因次分析三大守則</text><text x="240" y="190" fill="#334155">① 等號兩側與加減項因次必相同（不同因次不可相加減）</text><text x="240" y="208" fill="#334155">② 三角函數、對數與指數的引數（如 θ, ωt）必為無因次純數</text><text x="240" y="226" fill="#be123c">③ 因次正確僅為必要條件，無法決定無因次常數（如 k = 2π）</text></g></svg>'
                },
                {
                  heading: "自然界四大基本交互作用比較",
                  content:
                    "自然界所有受力皆可歸納為四種基本交互作用：強力（束縛夸克與核子，最強但僅 10⁻¹⁵ m 短程）、電磁力（長程 ∝ 1/r²，主導日常彈力、摩擦力與化學鍵）、弱力（主導 β 衰變與太陽核融合之質子變中子，極短程 10⁻¹⁸ m）、重力（長程 ∝ 1/r²，最弱但恆為吸引力且可疊加，主導星體與宇宙演化）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>相對強度（核子尺度）</mtext><mo>：</mo><mtext>強力</mtext><mspace width="0.2em"/><mo>(</mo><mn>1</mn><mo>)</mo><mo>&gt;</mo><mtext>電磁力</mtext><mspace width="0.2em"/><mo>(</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>2</mn></mrow></msup><mo>)</mo><mo>&gt;</mo><mtext>弱力</mtext><mspace width="0.2em"/><mo>(</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mo>)</mo><mo>&gt;</mo><mtext>重力</mtext><mspace width="0.2em"/><mo>(</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>38</mn></mrow></msup><mo>)</mo></mrow></math>',
                  svgCaption: "四大基本交互作用的相對強度、作用距離與物理現象對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大基本交互作用強度與作用範圍比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="104" height="186" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/><rect x="132" y="44" width="104" height="186" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="244" y="44" width="104" height="186" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.6"/><rect x="356" y="44" width="104" height="186" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/><rect x="34" y="88" width="76" height="14" rx="4" fill="#dc2626"/><rect x="146" y="88" width="58" height="14" rx="4" fill="#2563eb"/><rect x="258" y="88" width="38" height="14" rx="4" fill="#7c3aed"/><rect x="370" y="88" width="16" height="14" rx="4" fill="#0d9488"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">自然界四大基本交互作用全覽</text><text x="72" y="68" font-size="12" font-weight="700" fill="#b91c1c">強力</text><text x="72" y="122" fill="#334155">強度：1</text><text x="72" y="142" fill="#334155">距離：10⁻¹⁵ m</text><text x="72" y="162" font-weight="700" fill="#b91c1c">短程力</text><text x="72" y="186" fill="#475569">束縛夸克與</text><text x="72" y="202" fill="#475569">穩定原子核</text><text x="184" y="68" font-size="12" font-weight="700" fill="#1d4ed8">電磁力</text><text x="184" y="122" fill="#334155">強度：10⁻²</text><text x="184" y="142" fill="#334155">距離：無限大</text><text x="184" y="162" font-weight="700" fill="#1d4ed8">長程 ∝ 1/r²</text><text x="184" y="186" fill="#475569">摩擦、彈力、</text><text x="184" y="202" fill="#475569">化學鍵與光</text><text x="296" y="68" font-size="12" font-weight="700" fill="#6d28d9">弱力</text><text x="296" y="122" fill="#334155">強度：10⁻⁶</text><text x="296" y="142" fill="#334155">距離：10⁻¹⁸ m</text><text x="296" y="162" font-weight="700" fill="#6d28d9">極短程力</text><text x="296" y="186" fill="#475569">β 衰變、中子</text><text x="296" y="202" fill="#475569">轉變為質子</text><text x="408" y="68" font-size="12" font-weight="700" fill="#0f766e">重力</text><text x="408" y="122" fill="#334155">強度：10⁻³⁸</text><text x="408" y="142" fill="#334155">距離：無限大</text><text x="408" y="162" font-weight="700" fill="#0f766e">長程 ∝ 1/r²</text><text x="408" y="186" fill="#475569">恆為吸引力</text><text x="408" y="202" fill="#475569">主導星體運行</text><text x="240" y="246" fill="#475569">註：日常生活中的正向力、張力、摩擦力、空氣阻力本質皆屬於電磁力</text></g></svg>'
                }
              ],
              quickCheck:
                "日常接觸力（摩擦力、彈力、正向力）皆源自原子外圍電子雲的電磁斥力；β 衰變改變夸克種類是弱力的特徵。"
            },
            advanced: {
              focus: "掌握物理測量有效數字運算規則與 [超綱延伸] 普朗克自然單位尺度估算",
              keyPoints: [
                {
                  heading: "有效數字與實驗誤差傳遞概念",
                  content:
                    "實驗測量值須記錄至「準確值＋一位估計值」。運算原則：加減法以「小數點後位數最少者」為準；乘除法以「有效數字位數最少者」為準。以科學記號 a × 10ⁿ（1 ≤ a ＜ 10）表示時，a 的位數即為有效數字位數，可避免尾隨零的歧義。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2.34</mn><mo>×</mo><mn>1.2</mn><mo>=</mo><mn>2.808</mn><mo>→</mo><mn>2.8</mn><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mn>12.5</mn><mo>+</mo><mn>0.34</mn><mo>=</mo><mn>12.84</mn><mo>→</mo><mn>12.8</mn></mrow></math>',
                  svgCaption: "測量值有效數字判定（非零、夾零、尾零）與加減／乘除保留規則",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="有效數字判定與運算規則圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="44" width="432" height="84" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="24" y="142" width="208" height="96" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/><rect x="248" y="142" width="208" height="96" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">有效數字判定與四則運算保留原則</text><text x="240" y="66" font-size="12" font-weight="700" fill="#1d4ed8">範例：0.03050 m（共 4 位有效數字）</text><text x="112" y="92" font-weight="700" fill="#94a3b8">0.0 → 前導零不算</text><text x="256" y="92" font-weight="700" fill="#0f766e">305 → 夾在中間算</text><text x="392" y="92" font-weight="700" fill="#be123c">末位0 → 小數尾零算</text><text x="240" y="114" font-size="10.5" fill="#475569">改寫科學記號：3.050 × 10⁻² m（有效位數一目了然）</text><text x="128" y="166" font-weight="700" fill="#0f766e">加減法：看小數位數</text><text x="128" y="190" fill="#334155">12.5（1位）＋ 0.34（2位）</text><text x="128" y="210" font-weight="700" fill="#0f766e">＝ 12.84 → 取 12.8</text><text x="128" y="228" font-size="10" fill="#475569">保留至最小精確度那一位</text><text x="352" y="166" font-weight="700" fill="#b45309">乘除法：看有效位數</text><text x="352" y="190" fill="#334155">2.34（3位）× 1.2（2位）</text><text x="352" y="210" font-weight="700" fill="#b45309">＝ 2.808 → 取 2.8</text><text x="352" y="228" font-size="10" fill="#475569">保留與最少有效位數相同</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 普朗克長度與自然常數因次組合",
                  isExtended: true,
                  content:
                    "[超綱延伸] 將相對論光速 c（[L T⁻¹]）、量子力學約化普朗克常數 ℏ（[M L² T⁻¹]）與萬有引力常數 G（[M⁻¹ L³ T⁻²]）作唯一因次組合，可得「普朗克長度」ℓ_P ＝ √(ℏG/c³) ≈ 1.6 × 10⁻³⁵ m。此尺度下量子效應與重力效應同樣顯著，代表現有廣義相對論與量子力學的適用極限。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>ℓ</mi><mi>P</mi></msub><mo>=</mo><msqrt><mfrac><mrow><mi>ℏ</mi><mi>G</mi></mrow><msup><mi>c</mi><mn>3</mn></msup></mfrac></msqrt><mo>≈</mo><mn>1.6</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>35</mn></mrow></msup><mspace width="0.2em"/><mtext>m</mtext></mrow></math>',
                  svgCaption: "[超綱延伸] 由 ℏ、G、c 三大自然常數透過因次分析建構普朗克長度尺度",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="普朗克長度因次組合示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="48" width="124" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="178" y="48" width="124" height="52" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/><rect x="330" y="48" width="124" height="52" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><line x1="88" y1="100" x2="210" y2="140" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#phys-p1-1-u1-a2-arr)"/><line x1="240" y1="100" x2="240" y2="140" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#phys-p1-1-u1-a2-arr)"/><line x1="392" y1="100" x2="270" y2="140" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#phys-p1-1-u1-a2-arr)"/><rect x="76" y="146" width="328" height="90" rx="10" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.8"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 普朗克長度 ℓP：量子與重力的交會尺度</text><text x="88" y="70" font-weight="700" fill="#1d4ed8">量子常數 ℏ</text><text x="88" y="88" font-size="10.5" fill="#334155">[M L² T⁻¹]</text><text x="240" y="70" font-weight="700" fill="#0f766e">引力常數 G</text><text x="240" y="88" font-size="10.5" fill="#334155">[M⁻¹ L³ T⁻²]</text><text x="392" y="70" font-weight="700" fill="#a16207">真空光速 c</text><text x="392" y="88" font-size="10.5" fill="#334155">[L T⁻¹]</text><text x="240" y="172" font-size="12" font-weight="700" fill="#6d28d9">因次消去 M 與 T：ℏ·G / c³ ＝ [L²]</text><text x="240" y="196" font-weight="700" fill="#0f172a">ℓP ＝ √(ℏG / c³) ≈ 1.6 × 10⁻³⁵ m</text><text x="240" y="220" font-size="10.5" fill="#475569">比質子（10⁻¹⁵ m）小 20 個數量級，為量子重力理論尺度</text></g></svg>'
                }
              ],
              quickCheck:
                "驗算 ℏG/c³ 的因次：(M L² T⁻¹)(M⁻¹ L³ T⁻²)/(L³ T⁻³) = L²，開根號恰為長度 [L]。"
            }
          },
          confusions: [
            {
              title: "SI 基本量 vs. 導出量（特別注意質量與電流）",
              compareTable: {
                headers: ["易混淆項目", "正確 SI 基本單位", "常見錯誤認知"],
                rows: [
                  ["質量", "公斤（kg）", "誤以為是不帶詞頭的公克（g）"],
                  ["電流 vs. 電量", "電流安培（A）為基本量", "誤以為電量庫侖（C = A·s）是基本量"],
                  ["力（牛頓）", "導出量（1 N = 1 kg·m/s²）", "誤將牛頓當作 SI 基本單位"]
                ]
              },
              trapAlert:
                "SI 七大基本單位中唯一帶有字首「k（千）」的是公斤（kg）；電學基本量是電流安培（A），而非庫侖（C）或伏特（V）！"
            },
            {
              title: "強力、弱力與電磁力的作用對象與現象辨析",
              compareTable: {
                headers: ["物理現象", "主導基本交互作用", "關鍵判斷依據"],
                rows: [
                  ["質子與中子緊密結合於原子核內", "強力", "克服質子間靜電斥力，僅作用於 10⁻¹⁵ m 內"],
                  ["放射性 β 衰變（中子 → 質子＋電子＋反微中子）", "弱力", "唯一能改變夸克種類（d → u）的交互作用"],
                  ["摩擦力、彈力、正向力、化學鍵", "電磁力", "皆源於物質原子間電子雲與原子核的電磁作用"]
                ]
              },
              trapAlert:
                "考題常把「原子核衰變」一律誤當成強力所致：α 衰變涉及強力與靜電斥力競爭，但 β 衰變必然是「弱力」主導！"
            }
          ],
          questions: [
            {
              id: "phys-p1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・SI 基本單位",
              stem: "下列哪一組物理量全部屬於國際單位制（SI）中的「基本物理量」？",
              options: [
                { label: "A", text: "質量、時間、電流、熱力學溫度" },
                { label: "B", text: "長度、質量、力、時間" },
                { label: "C", text: "長度、電量、溫度、物質的量" },
                { label: "D", text: "時間、速率、電流、發光強度" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：列出 SI 七大基本物理量：長度（m）、質量（kg）、時間（s）、電流（A）、熱力學溫度（K）、物質的量（mol）、發光強度（cd）。",
                  "步驟 2：逐一檢核：力（N）、電量（C = A·s）、速率（m/s）皆為由基本量組合而成的導出量。",
                  "步驟 3：唯有「質量、時間、電流、熱力學溫度」四者全屬基本物理量。"
                ],
                conceptBasis: "SI 七大基本物理量定義與導出量區分。",
                optionAnalysis: {
                  A: "正確：質量（kg）、時間（s）、電流（A）、熱力學溫度（K）全數屬於 SI 基本物理量。",
                  B: "錯誤：力（N = kg·m/s²）屬於導出物理量。",
                  C: "錯誤：電量（C = A·s）是由電流與時間組合的導出量，電學基本量為電流（A）。",
                  D: "錯誤：速率（m/s）是由長度與時間組合的導出量。"
                }
              }
            },
            {
              id: "phys-p1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・微觀物質組成",
              stem: "依據現代粒子物理標準模型，下列關於原子與其內部組成的敘述何者正確？",
              options: [
                { label: "A", text: "原子直徑約與原子核直徑同數量級" },
                { label: "B", text: "質子由兩個上夸克（u）與一個下夸克（d）組成，電子屬於不可再分之輕子" },
                { label: "C", text: "中子不帶電，因此其內部完全不含帶電粒子" },
                { label: "D", text: "電子、質子與中子皆由三個夸克構成" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：原子尺度約 10⁻¹⁰ m，原子核尺度約 10⁻¹⁵ m，兩者相差約 5 個數量級（10⁵ 倍）。",
                  "步驟 2：質子為 uud，總電荷 (+2/3 + 2/3 − 1/3)e = +e；中子為 udd，總電荷 (+2/3 − 1/3 − 1/3)e = 0，內部仍含帶電夸克。",
                  "步驟 3：電子屬於基本粒子中的輕子，目前實驗證據顯示無內部夸克結構。"
                ],
                conceptBasis: "原子尺度層級與質子（uud）、中子（udd）、電子（輕子）結構。",
                optionAnalysis: {
                  A: "錯誤：原子直徑約為原子核直徑的 10⁵ 倍，並非同數量級。",
                  B: "正確：質子為 uud 組合，電子為基本粒子中的輕子。",
                  C: "錯誤：中子由帶電夸克 udd 組成，只是總電荷代數和為零。",
                  D: "錯誤：電子屬於輕子，並非由夸克構成。"
                }
              }
            },
            {
              id: "phys-p1-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測精選・導出單位換算",
              stem: "功率的 SI 單位為瓦特（W），定義為每秒所作的功（1 W = 1 J/s）。若改以 SI 基本單位表示，1 W 等於下列何者？",
              options: [
                { label: "A", text: "kg·m/s²" },
                { label: "B", text: "kg·m²/s²" },
                { label: "C", text: "kg·m²/s³" },
                { label: "D", text: "kg·m/s³" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由牛頓第二定律 F = ma 得 1 N = 1 kg·m/s²。",
                  "步驟 2：由功 W = Fs 得 1 J = 1 N·m = 1 kg·m²/s²。",
                  "步驟 3：功率 P = W/t，故 1 W = 1 J/s = 1 kg·m²/s³。"
                ],
                conceptBasis: "以基本量 [M]、[L]、[T] 拆解力學導出單位。",
                optionAnalysis: {
                  A: "錯誤：kg·m/s² 是力（N）的基本單位表示法。",
                  B: "錯誤：kg·m²/s² 是功與能量（J）的基本單位表示法。",
                  C: "正確：功率為單位時間的功，(kg·m²/s²)/s = kg·m²/s³。",
                  D: "錯誤：漏乘位移的長度因次 m，少了一次方。"
                }
              }
            },
            {
              id: "phys-p1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・因次分析",
              stem: "物體在流體中運動所受阻力可表示為 F = (1/2) C ρ A v²，其中 ρ 為流體密度（kg/m³）、A 為迎風截面積（m²）、v 為速率（m/s）。則阻力係數 C 的 SI 單位為何？",
              options: [
                { label: "A", text: "kg/m" },
                { label: "B", text: "m/s" },
                { label: "C", text: "kg·m/s" },
                { label: "D", text: "無因次（純數）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算等號右側 ρ A v² 的單位：(kg/m³) · m² · (m/s)² = kg·m/s²。",
                  "步驟 2：等號左側阻力 F 的單位為 N = kg·m/s²。",
                  "步驟 3：兩側單位已完全相等，故阻力係數 C 為無因次純數。"
                ],
                conceptBasis: "因次齊次性：等號兩側物理量因次必須一致。",
                optionAnalysis: {
                  A: "錯誤：未正確消去截面積 m² 與速率平方 m²/s²。",
                  B: "錯誤：速率單位 m/s 無法使等號兩側同為 kg·m/s²。",
                  C: "錯誤：kg·m/s 是動量單位，乘上後會使右側多出額外因次。",
                  D: "正確：ρ A v² 本身單位即為 kg·m/s² = N，故 C 無單位。"
                }
              }
            },
            {
              id: "phys-p1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測核心・四大基本交互作用",
              stem: "關於自然界四大基本交互作用，下列配對與敘述何者正確？",
              options: [
                { label: "A", text: "書本靜置於桌面所受之正向力與摩擦力，本質上屬於電磁力" },
                { label: "B", text: "原子核內放射性 β 衰變是由強力主導" },
                { label: "C", text: "強力與重力皆屬於作用距離無限遠的長程力" },
                { label: "D", text: "兩質子在原子核內距離約 10⁻¹⁵ m 時，重力大於電磁力" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：日常接觸力（正向力、摩擦力、彈力、張力）皆源自物質表面原子電子雲間的電磁交互作用。",
                  "步驟 2：β 衰變涉及中子轉變為質子（夸克種類改變），主導力為弱力。",
                  "步驟 3：強力與弱力皆為短程力；兩質子間的重力遠弱於電磁力（相差約 10³⁶ 倍）。"
                ],
                conceptBasis: "四大基本交互作用的相對強度、作用距離與對應物理現象。",
                optionAnalysis: {
                  A: "正確：微觀上接觸面原子電子雲的電磁斥力形成巨觀正向力與摩擦力。",
                  B: "錯誤：β 衰變是由弱力主導，非強力。",
                  C: "錯誤：強力僅在約 10⁻¹⁵ m 內有效，屬於短程力。",
                  D: "錯誤：重力是四大作用力中最弱者，在微觀核子尺度下遠小於電磁力。"
                }
              }
            },
            {
              id: "phys-p1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "素養估算・數量級換算",
              stem: "台灣高鐵列車巡航速率約為 288 km/h，某奈米製程電晶體閘極寬度為 2 nm。若以 SI 基本單位表示，此列車速率與閘極寬度分別為何？",
              options: [
                { label: "A", text: "28.8 m/s；2 × 10⁻⁶ m" },
                { label: "B", text: "80 m/s；2 × 10⁻⁹ m" },
                { label: "C", text: "80 m/s；2 × 10⁻¹² m" },
                { label: "D", text: "1036.8 m/s；2 × 10⁻⁹ m" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：速率換算：1 m/s = 3.6 km/h，故 288 km/h = 288 ÷ 3.6 = 80 m/s。",
                  "步驟 2：奈米詞頭 n（nano）代表 10⁻⁹，故 2 nm = 2 × 10⁻⁹ m。",
                  "步驟 3：合併結果為 80 m/s 與 2 × 10⁻⁹ m。"
                ],
                conceptBasis: "速率單位換算（km/h 除以 3.6 得 m/s）與 SI 詞頭（μ = 10⁻⁶、n = 10⁻⁹、p = 10⁻¹²）。",
                optionAnalysis: {
                  A: "錯誤：將 288 誤除以 10，且將奈米（10⁻⁹）誤當成微米（10⁻⁶）。",
                  B: "正確：288 ÷ 3.6 = 80 m/s，2 nm = 2 × 10⁻⁹ m。",
                  C: "錯誤：將奈米（10⁻⁹）誤當成皮米（10⁻¹²）。",
                  D: "錯誤：換算方向顛倒，誤將 288 乘以 3.6。"
                }
              }
            },
            {
              id: "phys-p1-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科／學測進階・因次推導",
              stem: "張緊的細繩上橫波波速 v 僅與繩上張力 F（單位 N）及繩的線密度 μ（單位長度質量，kg/m）有關。利用因次分析推導，波速 v 應正比於下列何者？",
              options: [
                { label: "A", text: "√(F · μ)" },
                { label: "B", text: "F / μ" },
                { label: "C", text: "√(F / μ)" },
                { label: "D", text: "√(μ / F)" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：設 v ∝ Fᵃ μᵇ，代入因次：[v] = L T⁻¹、[F] = M L T⁻²、[μ] = M L⁻¹。",
                  "步驟 2：展開右側得 Mᵃ⁺ᵇ · Lᵃ⁻ᵇ · T⁻²ᵃ ＝ M⁰ L¹ T⁻¹。",
                  "步驟 3：比較指數：−2a = −1 得 a = 1/2；a + b = 0 得 b = −1/2（驗算 a − b = 1 吻合），故 v ∝ √(F / μ)。"
                ],
                conceptBasis: "利用 [M]、[L]、[T] 指數聯立方程推導物理量函數關係。",
                optionAnalysis: {
                  A: "錯誤：√(F · μ) 因次為 M T⁻¹，無法消去質量因次 M。",
                  B: "錯誤：F / μ 因次為 L² T⁻²，為速率平方而非速率。",
                  C: "正確：√(F / μ) 因次為 L T⁻¹，與波速完全一致。",
                  D: "錯誤：√(μ / F) 因次為 L⁻¹ T，為波速的倒數。"
                }
              }
            },
            {
              id: "phys-p1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "自然常數與因次組合 [超綱延伸]",
              stem: "[超綱延伸] 已知萬有引力常數 G 的因次為 M⁻¹L³T⁻²、光速 c 的因次為 LT⁻¹、約化普朗克常數 ℏ 的因次為 ML²T⁻¹。若欲組合出具有「時間」因次 [T] 的普朗克時間 t_P，其表示式應為何者？",
              options: [
                { label: "A", text: "√(ℏG / c³)" },
                { label: "B", text: "√(ℏc / G)" },
                { label: "C", text: "√(ℏG / c⁴)" },
                { label: "D", text: "√(ℏG / c⁵)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：已知普朗克長度 ℓ_P = √(ℏG / c³) 具長度因次 [L]。",
                  "步驟 2：時間等於長度除以光速，故 t_P = ℓ_P / c = √(ℏG / c³) / c = √(ℏG / c⁵)。",
                  "步驟 3：直接驗算因次：(ML²T⁻¹)(M⁻¹L³T⁻²) / (L⁵T⁻⁵) = T²，開根號得 [T]。"
                ],
                conceptBasis: "[超綱延伸] 普朗克自然單位系統：t_P = ℓ_P / c = √(ℏG / c⁵) ≈ 5.4 × 10⁻⁴⁴ s。",
                optionAnalysis: {
                  A: "錯誤：√(ℏG / c³) 為普朗克長度 ℓ_P，因次為 [L]。",
                  B: "錯誤：√(ℏc / G) 為普朗克質量 m_P，因次為 [M]。",
                  C: "錯誤：ℏG / c⁴ 因次為 L T，開根號並非純時間因次。",
                  D: "正確：√(ℏG / c⁵) 因次精準為 [T]，即普朗克時間。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           p1-1-u2  Ch2 物體的運動與牛頓運動定律
           ================================================================== */
        {
          id: "p1-1-u2",
          gradeId: "p1",
          gradeLabel: "高一",
          semesterId: "p1-1",
          semesterLabel: "一上",
          bookLabel: "必修物理",
          track: "必修",
          code: "Ch2",
          title: "物體的運動與牛頓運動定律",
          subtitle: "x-t／v-t／a-t 運動圖形、等加速度直線運動、牛頓三大定律、摩擦力與萬有引力",
          examTags: ["學測必考", "v-t圖面積", "受力分析", "萬有引力"],
          summary:
            "透過位置、速度與加速度函數圖形理解直線運動的斜率與面積意義，熟練等加速度三大公式；以自由體圖分析合力、慣性、作用力與反作用力，並整合靜／動摩擦力與牛頓萬有引力定律。",
          lessons: {
            basic: {
              focus: "區分位移與路徑長、速度與速率，並讀懂 x-t 與 v-t 圖的斜率與面積物理意義",
              keyPoints: [
                {
                  heading: "x-t 圖與 v-t 圖的斜率與面積意義",
                  content:
                    "在位置-時間（x-t）圖中，割線斜率代表平均速度，切線斜率代表瞬時速度。在速度-時間（v-t）圖中，切線斜率代表瞬時加速度，而圖線與時間軸所圍的「帶正負號面積」代表位移（取絕對值加總則為路徑長）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>v</mi><mo>‾</mo></mover><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>x</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mover><mi>a</mi><mo>‾</mo></mover><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>v</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Δ</mi><mi>x</mi><mo>=</mo><mtext>v-t 圖帶號面積</mtext></mrow></math>',
                  svgCaption: "v-t 圖斜率（加速度 a）與時間軸上下方帶號面積（正向位移與折返位移）對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="v-t圖斜率與帶號面積示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="76,148 166,76 286,76 346,148" fill="#dbeafe" opacity="0.85"/><polygon points="346,148 416,204 416,148" fill="#ffe4e6" opacity="0.9"/><line x1="60" y1="148" x2="444" y2="148" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-1-u2-b1-arr)"/><line x1="76" y1="226" x2="76" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-1-u2-b1-arr)"/><polyline points="76,148 166,76 286,76 416,204" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/><line x1="166" y1="76" x2="166" y2="148" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="286" y1="76" x2="286" y2="148" stroke="#94a3b8" stroke-dasharray="3 3"/><circle cx="346" cy="148" r="4.5" fill="#e11d48"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">v-t 圖解析：斜率 ＝ 加速度 a，面積 ＝ 位移 Δx</text><text x="64" y="48" text-anchor="end" font-weight="700" fill="#334155">v</text><text x="450" y="152" text-anchor="start" font-weight="700" fill="#334155">t</text><text x="120" y="96" font-weight="700" fill="#1d4ed8">斜率 &gt; 0</text><text x="226" y="66" font-weight="700" fill="#0f766e">等速 (a = 0)</text><text x="226" y="122" font-weight="700" fill="#1d4ed8">面積 A₁ &gt; 0（向前）</text><text x="346" y="136" font-weight="700" fill="#be123c">折返點 v=0</text><text x="394" y="172" font-weight="700" fill="#be123c">A₂ &lt; 0</text><text x="240" y="244" font-size="10.5" fill="#475569">總位移 ＝ A₁ − |A₂|；總路徑長 ＝ A₁ ＋ |A₂|</text></g></svg>'
                },
                {
                  heading: "牛頓三大運動定律核心內涵",
                  content:
                    "第一定律（慣性定律）：合力為零時，靜者恆靜、動者恆作等速度直線運動。第二定律：物體加速度與所受淨外力成正比、與質量成反比（F_net = ma）。第三定律（作用力與反作用力）：甲施力於乙時，乙必同時施以大小相等、方向相反的力於甲，兩力作用於不同物體，絕不可互相抵銷。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>∑</mo><mover><mi>F</mi><mo>→</mo></mover><mo>=</mo><mi>m</mi><mover><mi>a</mi><mo>→</mo></mover><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mover><mi>F</mi><mo>→</mo></mover><mrow><mi>A</mi><mo>→</mo><mi>B</mi></mrow></msub><mo>=</mo><mo>−</mo><msub><mover><mi>F</mi><mo>→</mo></mover><mrow><mi>B</mi><mo>→</mo><mi>A</mi></mrow></msub></mrow></math>',
                  svgCaption: "自由體圖區分「平衡力（同物體）」與「作用力／反作用力（異物體）」",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平衡力與作用力反作用力對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u2-b2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p1-1-u2-b2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="210" height="198" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="250" y="42" width="210" height="198" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/><rect x="90" y="114" width="70" height="44" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><line x1="56" y1="158" x2="194" y2="158" stroke="#64748b" stroke-width="3"/><line x1="125" y1="114" x2="125" y2="74" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-p1-1-u2-b2-blue)"/><line x1="125" y1="158" x2="125" y2="198" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-p1-1-u2-b2-blue)"/><rect x="320" y="96" width="70" height="36" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><rect x="286" y="156" width="138" height="22" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/><line x1="355" y1="132" x2="355" y2="100" stroke="#e11d48" stroke-width="2.4" marker-end="url(#phys-p1-1-u2-b2-red)"/><line x1="355" y1="156" x2="355" y2="194" stroke="#e11d48" stroke-width="2.4" marker-end="url(#phys-p1-1-u2-b2-red)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">常考辨析：兩力平衡 vs. 作用力與反作用力</text><text x="125" y="62" font-size="11.5" font-weight="700" fill="#1d4ed8">兩力平衡（同物體）</text><text x="125" y="140" font-weight="700" fill="#0f172a">木塊</text><text x="166" y="88" fill="#1d4ed8">桌給木塊 N</text><text x="166" y="190" fill="#1d4ed8">地球重力 W</text><text x="125" y="224" fill="#334155">皆作用在木塊 → 合力為零</text><text x="355" y="62" font-size="11.5" font-weight="700" fill="#be123c">作用力與反作用力（異物體）</text><text x="355" y="118" font-weight="700" fill="#0f172a">木塊</text><text x="355" y="171" font-size="10" fill="#334155">桌面</text><text x="412" y="112" fill="#be123c">桌推木塊 N</text><text x="414" y="192" fill="#be123c">木塊壓桌 N′</text><text x="355" y="224" fill="#334155">分別作用於木塊與桌面 → 不抵銷</text></g></svg>'
                }
              ],
              quickCheck:
                "靜止木塊所受重力（地球拉木塊）的反作用力是「木塊拉地球」，而非桌面給木塊的正向力！"
            },
            standard: {
              focus: "熟練等加速度運動三大公式、靜／動摩擦力曲線，以及萬有引力定律計算",
              keyPoints: [
                {
                  heading: "摩擦力曲線與等加速度運動（靜摩擦 vs. 動摩擦）",
                  content:
                    "物體受固定淨力時作等加速度運動（a = 定值），由 v-t 圖面積與斜率可導出三大核心公式；在粗糙水平面上推動靜止木塊時，未滑動前靜摩擦力 fₛ 隨水平外力 F 線性增加（fₛ = F），達最大靜摩擦力 fₛ,max = μₛN 後開始滑動，轉為定值動摩擦力 fₖ = μₖN，此時合力 F − fₖ = ma 推動等加速運動。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>f</mi><mrow><mi>s</mi><mo>,</mo><mi>max</mi></mrow></msub><mo>=</mo><msub><mi>μ</mi><mi>s</mi></msub><mi>N</mi><mspace width="0.5em"/><mo>;</mo><mspace width="0.5em"/><msub><mi>f</mi><mi>k</mi></msub><mo>=</mo><msub><mi>μ</mi><mi>k</mi></msub><mi>N</mi><mspace width="0.5em"/><mo>;</mo><mspace width="0.5em"/><mi>v</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>a</mi><mi>t</mi><mspace width="0.5em"/><mo>;</mo><mspace width="0.5em"/><mi>Δ</mi><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>a</mi><msup><mi>t</mi><mn>2</mn></msup></mrow></math>',
                  svgCaption: "摩擦力隨外力變化曲線：靜摩擦 fₛ = F → 最大靜摩擦 fₛ,max = μₛN → 動摩擦 fₖ = μₖN",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="靜摩擦力與動摩擦力隨外力變化圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="68" y1="210" x2="438" y2="210" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-1-u2-s1-arr)"/><line x1="68" y1="216" x2="68" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-1-u2-s1-arr)"/><polyline points="68,210 210,68 210,116 420,116" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linejoin="round"/><line x1="210" y1="68" x2="210" y2="210" stroke="#e11d48" stroke-dasharray="4 3" stroke-width="1.4"/><line x1="68" y1="68" x2="210" y2="68" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="68" y1="116" x2="210" y2="116" stroke="#94a3b8" stroke-dasharray="3 3"/><circle cx="210" cy="68" r="4.5" fill="#e11d48"/><circle cx="210" cy="116" r="4" fill="#0d9488"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">摩擦力 f 與水平施力 F 之關係曲線</text><text x="58" y="48" text-anchor="end" font-weight="700" fill="#334155">f</text><text x="442" y="214" text-anchor="start" font-weight="700" fill="#334155">F</text><text x="58" y="72" text-anchor="end" font-weight="700" fill="#be123c">fs,max</text><text x="58" y="120" text-anchor="end" font-weight="700" fill="#0f766e">fk</text><text x="140" y="164" font-weight="700" fill="#1d4ed8">靜止區：fs ＝ F</text><text x="140" y="180" font-size="10.5" fill="#475569">（45° 斜直線）</text><text x="274" y="68" font-weight="700" fill="#be123c">臨界滑動 fs,max = μs N</text><text x="326" y="106" font-weight="700" fill="#0f766e">滑動區：fk ＝ μk N（定值）</text><text x="326" y="142" font-size="10.5" fill="#475569">合力 F − fk = ma（加速滑動）</text><text x="240" y="242" font-size="10.5" fill="#475569">通常 μs &gt; μk，故推動靜止物體所需最小力大於維持等速滑動之力</text></g></svg>'
                },
                {
                  heading: "萬有引力定律與地表重力加速度",
                  content:
                    "任兩質點（或均勻球體）間皆存在互相吸引的萬有引力，大小與兩質量乘積成正比、與球心距離平方成反比。地表附近質量 m 的物體所受重力即為地球對其之萬有引力，由此可得地表重力加速度 g = GM/R²，與物體自身質量無關。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi><mi>m</mi></mrow><msup><mi>r</mi><mn>2</mn></msup></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>g</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><msup><mi>R</mi><mn>2</mn></msup></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>g</mi><mo>(</mo><mi>h</mi><mo>)</mo><mo>=</mo><mi>g</mi><msup><mrow><mo>(</mo><mfrac><mi>R</mi><mrow><mi>R</mi><mo>+</mo><mi>h</mi></mrow></mfrac><mo>)</mo></mrow><mn>2</mn></msup></mrow></math>',
                  svgCaption: "萬有引力平方反比定律：距地心距離 r = R、2R、3R 時重力強度遞減為 g、g/4、g/9",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="萬有引力平方反比遞減示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="96" cy="134" r="46" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="96" cy="134" r="3.5" fill="#1e3a8a"/><line x1="96" y1="134" x2="432" y2="134" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/><circle cx="142" cy="134" r="6" fill="#0f766e"/><circle cx="242" cy="134" r="6" fill="#0f766e"/><circle cx="342" cy="134" r="6" fill="#0f766e"/><line x1="142" y1="116" x2="108" y2="116" stroke="#e11d48" stroke-width="3" marker-end="url(#phys-p1-1-u2-s2-arr)"/><line x1="242" y1="116" x2="220" y2="116" stroke="#e11d48" stroke-width="2.2" marker-end="url(#phys-p1-1-u2-s2-arr)"/><line x1="342" y1="116" x2="328" y2="116" stroke="#e11d48" stroke-width="1.6" marker-end="url(#phys-p1-1-u2-s2-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">萬有引力平方反比定律：F ＝ GMm / r²</text><text x="96" y="156" font-weight="700" fill="#1e3a8a">地球 M</text><text x="142" y="162" font-weight="700" fill="#0f766e">r = R</text><text x="142" y="178" font-size="10.5" fill="#475569">地表 (h=0)</text><text x="142" y="96" font-weight="700" fill="#be123c">g</text><text x="242" y="162" font-weight="700" fill="#0f766e">r = 2R</text><text x="242" y="178" font-size="10.5" fill="#475569">高空 h = R</text><text x="242" y="96" font-weight="700" fill="#be123c">g / 4</text><text x="342" y="162" font-weight="700" fill="#0f766e">r = 3R</text><text x="342" y="178" font-size="10.5" fill="#475569">高空 h = 2R</text><text x="342" y="96" font-weight="700" fill="#be123c">g / 9</text><text x="240" y="226" fill="#334155">重要提醒：公式中的 r 是「距地心距離（R＋h）」，不是距地表高度 h！</text></g></svg>'
                }
              ],
              quickCheck:
                "離地表高度 h = R 處，距地心距離為 r = 2R，因此重力加速度變為地表的 1/4（而非 1/2）。"
            },
            advanced: {
              focus: "連接體系統整體法與隔離法分析，以及 [超綱延伸] 伽利略相對運動與非慣性系假想力",
              keyPoints: [
                {
                  heading: "連接體系統的整體法與隔離法",
                  content:
                    "處理多物體連接（如水平推塊或阿特伍德機）時，先取「全系統」列牛頓第二定律，內力（繩張力 T、接觸正向力 N）成對抵銷，可直接求得共同加速度 a；再單獨「隔離」其中一物體列式，即可迅速解出內力大小。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mo>∑</mo><msub><mi>F</mi><mtext>外</mtext></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub></mrow><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mi>g</mi><mspace width="0.3em"/><mo>(</mo><mtext>阿特伍德機</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "雙木塊系統：整體法消去內力求共同加速度 a，隔離法單取 m₂ 求交互正向力 N",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="連接體整體法與隔離法受力圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u2-a1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p1-1-u2-a1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="46" width="204" height="190" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><rect x="252" y="46" width="204" height="190" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.4"/><rect x="86" y="106" width="54" height="44" rx="4" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.8"/><rect x="140" y="114" width="44" height="36" rx="4" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/><rect x="80" y="100" width="110" height="56" rx="6" fill="none" stroke="#2563eb" stroke-dasharray="4 3" stroke-width="1.5"/><line x1="40" y1="128" x2="80" y2="128" stroke="#2563eb" stroke-width="2.6" marker-end="url(#phys-p1-1-u2-a1-blue)"/><line x1="44" y1="152" x2="210" y2="152" stroke="#64748b" stroke-width="2"/><rect x="336" y="114" width="48" height="36" rx="4" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/><line x1="286" y1="132" x2="330" y2="132" stroke="#e11d48" stroke-width="2.6" marker-end="url(#phys-p1-1-u2-a1-red)"/><line x1="274" y1="152" x2="434" y2="152" stroke="#64748b" stroke-width="2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">光滑平面雙木塊：整體法求 a → 隔離法求內力 N</text><text x="126" y="68" font-size="11.5" font-weight="700" fill="#1d4ed8">步驟一：整體法</text><text x="58" y="116" font-weight="700" fill="#1d4ed8">F</text><text x="113" y="132" font-weight="700" fill="#0f172a">m₁</text><text x="162" y="136" font-weight="700" fill="#0f172a">m₂</text><text x="126" y="182" font-weight="700" fill="#1d4ed8">a ＝ F / (m₁ ＋ m₂)</text><text x="126" y="204" fill="#475569">系統內力成對抵銷</text><text x="354" y="68" font-size="11.5" font-weight="700" fill="#0f766e">步驟二：隔離 m₂</text><text x="308" y="120" font-weight="700" fill="#be123c">N</text><text x="360" y="136" font-weight="700" fill="#0f172a">m₂</text><text x="354" y="182" font-weight="700" fill="#be123c">N ＝ m₂ a ＝ m₂ F/(m₁+m₂)</text><text x="354" y="204" fill="#475569">單獨列出 m₂ 水平受力</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 非慣性坐標系與視重（電梯模型）",
                  isExtended: true,
                  content:
                    "[超綱延伸] 在以加速度 a 加速的車廂或電梯（非慣性系）中觀察物體時，除真實外力外可引入方向與系統加速度相反的假想力 F_假 = −ma。於向上加速的電梯中，磅秤讀數（正向力 N，即視重）為 N = m(g + a)（超重）；向下加速時 N = m(g − a)（失重）；自由落體（a = g 向下）時 N = 0（完全失重）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>=</mo><mi>m</mi><mo>(</mo><mi>g</mi><mo>+</mo><msub><mi>a</mi><mi>y</mi></msub><mo>)</mo><mspace width="0.8em"/><mo>(</mo><mtext>向上加速</mtext><mspace width="0.2em"/><msub><mi>a</mi><mi>y</mi></msub><mo>&gt;</mo><mn>0</mn><mo>⇒</mo><mtext>超重</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 電梯加速上升（超重）與加速下降（失重）之磅秤視重 N 比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電梯超重與失重視重分析圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="54" width="124" height="142" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="178" y="54" width="124" height="142" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/><rect x="326" y="54" width="124" height="142" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/><rect x="68" y="138" width="48" height="32" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><rect x="216" y="138" width="48" height="32" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><rect x="364" y="138" width="48" height="32" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/><line x1="92" y1="120" x2="92" y2="86" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#phys-p1-1-u2-a2-arr)"/><line x1="388" y1="86" x2="388" y2="120" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#phys-p1-1-u2-a2-arr)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 電梯加速度與磅秤視重 N（超重 vs. 失重）</text><text x="92" y="74" font-weight="700" fill="#1d4ed8">向上加速 a ↑</text><text x="92" y="158" font-weight="700" fill="#0f172a">m</text><text x="92" y="186" font-weight="700" fill="#1d4ed8">N = m(g + a)</text><text x="92" y="218" font-weight="700" fill="#1d4ed8">超重（N &gt; mg）</text><text x="240" y="74" font-weight="700" fill="#0f766e">等速或靜止 a = 0</text><text x="240" y="158" font-weight="700" fill="#0f172a">m</text><text x="240" y="186" font-weight="700" fill="#0f766e">N = mg</text><text x="240" y="218" font-weight="700" fill="#0f766e">正常視重</text><text x="388" y="74" font-weight="700" fill="#be123c">向下加速 a ↓</text><text x="388" y="158" font-weight="700" fill="#0f172a">m</text><text x="388" y="186" font-weight="700" fill="#be123c">N = m(g − a)</text><text x="388" y="218" font-weight="700" fill="#be123c">失重（a=g 時 N=0）</text><text x="240" y="244" fill="#475569">口訣：視重只看「加速度方向」，與電梯往上或往下運動無關！</text></g></svg>'
                }
              ],
              quickCheck:
                "電梯「向上減速」時加速度向下，因此人會感到失重（N < mg）；「向下減速」時加速度向上，反而超重。"
            }
          },
          confusions: [
            {
              title: "速度為零不等於加速度為零；減速不等於負加速度",
              compareTable: {
                headers: ["常見迷思", "正確物理觀念", "經典反例"],
                rows: [
                  ["速度 v = 0 時，加速度必為 0", "速度與加速度無必然同時為零的關係", "鉛直上拋最高點 v = 0，但 a = g 向下"],
                  ["加速度 a < 0 代表物體一定在減速", "速度與加速度「同號加速、異號減速」", "v = −5 m/s 且 a = −2 m/s² 時，速率反而變快"],
                  ["有速度就一定有淨外力推動", "慣性定律：維持等速運動不需淨外力", "光滑冰面上等速滑行的冰壺，水平合力為 0"]
                ]
              },
              trapAlert:
                "判斷加速或減速時，絕對不能只看 a 的正負號，必須比較 v 與 a 的方向是否相同！"
            },
            {
              title: "靜摩擦力與動摩擦力的公式適用範圍",
              compareTable: {
                headers: ["摩擦力類型", "大小計算方式", "常見致命陷阱"],
                rows: [
                  ["靜摩擦力 fₛ", "隨外力自動調整，由平衡條件求得（fₛ ≤ μₛN）", "直接套用 fₛ = μₛN 算尚未滑動的物體"],
                  ["最大靜摩擦力 fₛ,max", "臨界啟動瞬間：fₛ,max = μₛN", "忽略斜面或斜拉時正向力 N ≠ mg"],
                  ["動摩擦力 f_k", "滑動中為定值：f_k = μ_k N，與速率及接觸面積無關", "誤以為推力變大或速率變快時動摩擦力會增加"]
                ]
              },
              trapAlert:
                "靜止物體所受靜摩擦力「不一定」等於 μₛN！若最大靜摩擦力為 15 N 而水平推力僅 6 N，靜摩擦力就是 6 N。"
            }
          ],
          questions: [
            {
              id: "phys-p1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・v-t 圖判讀",
              stem: "一質點沿直線運動，從靜止出發以 2 m/s² 等加速前進 4 秒，接著等速前進 6 秒。請問此質點在前 10 秒內的總位移為多少公尺？",
              options: [
                { label: "A", text: "32 m" },
                { label: "B", text: "64 m" },
                { label: "C", text: "48 m" },
                { label: "D", text: "80 m" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：前 4 秒末速度 v = 0 + 2 × 4 = 8 m/s，此段 v-t 圖為三角形，位移 Δx₁ = (1/2) × 4 × 8 = 16 m。",
                  "步驟 2：後 6 秒維持 8 m/s 等速，v-t 圖為矩形，位移 Δx₂ = 8 × 6 = 48 m。",
                  "步驟 3：總位移 Δx = 16 + 48 = 64 m。"
                ],
                conceptBasis: "v-t 圖線與時間軸所圍面積代表位移。",
                optionAnalysis: {
                  A: "錯誤：僅算入前 4 秒的誤算矩形面積 4 × 8 = 32 m。",
                  B: "正確：三角形面積 16 m 加上矩形面積 48 m，共 64 m。",
                  C: "錯誤：漏算前 4 秒加速段的位移 16 m，僅算後 6 秒的 48 m。",
                  D: "錯誤：將前 4 秒誤當成等速 8 m/s，算出 (4 + 6) × 8 = 80 m。"
                }
              }
            },
            {
              id: "phys-p1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・牛頓第三定律",
              stem: "一輛質量 2000 kg 的貨車與一輛質量 1000 kg 的小轎車迎面相撞。在碰撞發生的瞬間，關於兩車彼此交互作用力大小的敘述何者正確？",
              options: [
                { label: "A", text: "貨車施予轎車的力與轎車施予貨車的力大小相等" },
                { label: "B", text: "貨車質量較大，故貨車施予轎車的力是轎車施予貨車的 2 倍" },
                { label: "C", text: "兩力大小相等、方向相反，因此彼此抵銷使兩車合力皆為零" },
                { label: "D", text: "碰撞時速度較快的一方施力較大" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：依牛頓第三定律，兩物體交互作用時，作用力與反作用力恆大小相等、方向相反，與質量或速度無關。",
                  "步驟 2：此對作用力分別作用在貨車與轎車上，故不會互相抵銷。",
                  "步驟 3：轎車受損較嚴重是因質量較小、加速度較大（a = F/m），並非受力較大。"
                ],
                conceptBasis: "牛頓第三運動定律：作用力與反作用力大小恆相等、異物體作用不抵銷。",
                optionAnalysis: {
                  A: "正確：兩車碰撞互施之力為作用力與反作用力，大小必相等。",
                  B: "錯誤：質量較大只會使自身加速度較小，不影響互施作用力大小。",
                  C: "錯誤：兩力作用於不同物體，不可互相抵銷。",
                  D: "錯誤：作用力與反作用力大小與碰撞前速率無關。"
                }
              }
            },
            {
              id: "phys-p1-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測精選・等加速煞車距離",
              stem: "汽車在水平直道上以 20 m/s 的初速行駛，發現前方障礙物後緊急煞車，輪胎提供固定減速度 5 m/s²。請問從開始煞車到完全靜止，汽車滑行了多少公尺？",
              options: [
                { label: "A", text: "20 m" },
                { label: "B", text: "80 m" },
                { label: "C", text: "40 m" },
                { label: "D", text: "100 m" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：套用等加速公式 v² = v₀² + 2aΔx，已知 v₀ = 20 m/s、v = 0、a = −5 m/s²。",
                  "步驟 2：代入得 0 = 20² + 2(−5)Δx ⇒ 10Δx = 400。",
                  "步驟 3：解得煞車距離 Δx = 40 m。"
                ],
                conceptBasis: "等加速公式 v² = v₀² + 2aΔx（不含時間項）。",
                optionAnalysis: {
                  A: "錯誤：誤算成 v₀² / (4|a|) 或漏乘公式中的係數。",
                  B: "錯誤：公式 v² = v₀² + 2aΔx 中忘記除以 2，算成 400/5 = 80 m。",
                  C: "正確：Δx = 20² / (2 × 5) = 40 m。",
                  D: "錯誤：將初速與減速度關係誤算成 20 × 5 = 100 m。"
                }
              }
            },
            {
              id: "phys-p1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測核心・靜摩擦與動摩擦",
              stem: "質量 5 kg 的木箱靜置於粗糙水平地面上，已知木箱與地面間靜摩擦係數 μₛ = 0.4、動摩擦係數 μₖ = 0.3（取 g = 10 m/s²）。若先後以 15 N 與 30 N 的水平力推此靜止木箱，木箱所受摩擦力大小分別為何？",
              options: [
                { label: "A", text: "20 N；15 N" },
                { label: "B", text: "15 N；20 N" },
                { label: "C", text: "15 N；30 N" },
                { label: "D", text: "15 N；15 N" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：正向力 N = mg = 5 × 10 = 50 N，最大靜摩擦力 fₛ,max = μₛN = 0.4 × 50 = 20 N。",
                  "步驟 2：施力 15 N ＜ 20 N，木箱維持靜止，靜摩擦力等於外力 fₛ = 15 N。",
                  "步驟 3：施力 30 N ＞ 20 N，木箱開始滑動，改受動摩擦力 f_k = μ_k N = 0.3 × 50 = 15 N。"
                ],
                conceptBasis: "靜摩擦力隨外力調整至 fₛ,max，超過後轉為定值動摩擦力 fₖ = μₖN。",
                optionAnalysis: {
                  A: "錯誤：施力 15 N 時尚未達最大靜摩擦力，摩擦力應為 15 N 而非 20 N。",
                  B: "錯誤：施力 30 N 已滑動，應受動摩擦力 15 N 而非最大靜摩擦力 20 N。",
                  C: "錯誤：誤以為滑動時摩擦力仍等於外力 30 N。",
                  D: "正確：15 N 時靜止受靜摩擦 15 N；30 N 時滑動受動摩擦 15 N。"
                }
              }
            },
            {
              id: "phys-p1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測精選・萬有引力與星球重力",
              stem: "某系外行星的質量為地球質量的 2 倍，半徑亦為地球半徑的 2 倍。若物體在地球表面的重量為 W，則同一物體在該系外行星表面的重量為何？",
              options: [
                { label: "A", text: "W / 2" },
                { label: "B", text: "W" },
                { label: "C", text: "2W" },
                { label: "D", text: "W / 4" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：地表重力加速度 g = GM / R²，重量 W = mg ∝ M / R²。",
                  "步驟 2：代入行星質量 M′ = 2M、半徑 R′ = 2R，得 g′ / g = (2M / (2R)²) / (M / R²) = 2 / 4 = 1/2。",
                  "步驟 3：故物體在該行星表面的重量為 W / 2。"
                ],
                conceptBasis: "萬有引力定律 g = GM / R² 之比例推算。",
                optionAnalysis: {
                  A: "正確：質量加倍乘 2，半徑加倍除以 4，淨倍率為 2/4 = 1/2。",
                  B: "錯誤：忘記半徑須平方，誤算成 2/2 = 1。",
                  C: "錯誤：僅考慮質量加倍而忽略半徑增大的影響。",
                  D: "錯誤：僅考慮半徑加倍使重力減為 1/4，漏乘質量 2 倍。"
                }
              }
            },
            {
              id: "phys-p1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "素養應用・鉛直上拋對稱性",
              stem: "將一小球自地面以 30 m/s 的初速鉛直上拋，忽略空氣阻力（取 g = 10 m/s²）。關於小球運動過程，下列敘述何者正確？",
              options: [
                { label: "A", text: "上升至最高點需時 6 秒" },
                { label: "B", text: "小球在最高點時速度為零，且加速度亦為零" },
                { label: "C", text: "小球可達到的最大高度為 45 m" },
                { label: "D", text: "小球落回地面瞬間速率為 15 m/s" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：上升至最高點時 v = 0，由 v = v₀ − gt 得 t = 30 / 10 = 3 s。",
                  "步驟 2：最大高度 H = v₀² / (2g) = 30² / (2 × 10) = 900 / 20 = 45 m。",
                  "步驟 3：全程加速度恆為 10 m/s² 向下，落回地面時速率對稱等於 30 m/s。"
                ],
                conceptBasis: "鉛直上拋等加速運動之對稱性與最大高度公式 H = v₀²/(2g)。",
                optionAnalysis: {
                  A: "錯誤：6 秒為「上升加落回」的總飛行時間，單程上升僅 3 秒。",
                  B: "錯誤：最高點瞬時速度為 0，但仍受地球重力，加速度恆為 g 向下。",
                  C: "正確：H = 30² / (2 × 10) = 45 m。",
                  D: "錯誤：忽略空氣阻力時落回原高度速率與初速相等，應為 30 m/s。"
                }
              }
            },
            {
              id: "phys-p1-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科／段考進階・連接體內力",
              stem: "光滑水平桌面上有緊靠在一起的甲、乙兩木塊，質量分別為 3 kg 與 2 kg。今以 20 N 的水平向右推力作用於甲木塊左側，使兩木塊一起向右加速。請問甲推乙的作用力大小為何？",
              options: [
                { label: "A", text: "12 N" },
                { label: "B", text: "8 N" },
                { label: "C", text: "20 N" },
                { label: "D", text: "10 N" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：整體法：將甲、乙視為總質量 3 + 2 = 5 kg 的系統，共同加速度 a = 20 / 5 = 4 m/s²。",
                  "步驟 2：隔離法：單獨分析乙木塊（2 kg），水平方向僅受甲推乙的作用力 N。",
                  "步驟 3：由 N = m_乙 a = 2 × 4 = 8 N。"
                ],
                conceptBasis: "連接體整體法求共同加速度、隔離法求系統內力。",
                optionAnalysis: {
                  A: "錯誤：算出的是甲木塊自身所需合力 3 × 4 = 12 N，而非甲推乙的內力。",
                  B: "正確：共同加速度 4 m/s²，乙木塊所受推力 N = 2 × 4 = 8 N。",
                  C: "錯誤：誤以為 20 N 外力原封不動直接傳遞給乙木塊。",
                  D: "錯誤：誤將外力平分為 20 / 2 = 10 N，未按質量比例分配。"
                }
              }
            },
            {
              id: "phys-p1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "非慣性系與電梯視重 [超綱延伸]",
              stem: "[超綱延伸] 一位質量 60 kg 的乘客站在電梯內的體重計上（取 g = 10 m/s²）。若電梯正以 2 m/s² 的加速度「向上減速」準備停靠高樓層，此時體重計顯示的視重大小為多少牛頓？",
              options: [
                { label: "A", text: "720 N" },
                { label: "B", text: "600 N" },
                { label: "C", text: "120 N" },
                { label: "D", text: "480 N" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：「向上減速」代表速度向上、加速度方向向下，即 a = 2 m/s² 向下。",
                  "步驟 2：對乘客列牛頓第二定律（向下為正）：mg − N = ma。",
                  "步驟 3：解得視重 N = m(g − a) = 60 × (10 − 2) = 480 N（失重現象）。"
                ],
                conceptBasis: "[超綱延伸] 視重由加速度方向決定：加速度向下時產生失重 N = m(g − a)。",
                optionAnalysis: {
                  A: "錯誤：看到「向上」便誤套超重公式 60 × (10 + 2) = 720 N，忽略了減速使加速度向下。",
                  B: "錯誤：600 N 為等速或靜止時的正常重量。",
                  C: "錯誤：120 N 僅為乘客所受淨力 ma，非體重計正向力。",
                  D: "正確：加速度向下 2 m/s²，視重 N = 60 × (10 − 2) = 480 N。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           p1-1-u3  Ch3 電與磁的統一
           ================================================================== */
        {
          id: "p1-1-u3",
          gradeId: "p1",
          gradeLabel: "高一",
          semesterId: "p1-1",
          semesterLabel: "一上",
          bookLabel: "必修物理",
          track: "必修",
          code: "Ch3",
          title: "電與磁的統一",
          subtitle: "庫侖定律與靜電感應、電流磁效應、電磁感應（法拉第與冷次定律）、電磁波譜",
          examTags: ["學測必考", "右手定則", "冷次定律", "電磁波譜"],
          summary:
            "從靜電庫侖定律與起電方式出發，進入厄斯特發現的電流磁效應與安培右手定則，再連結法拉第電磁感應與冷次定律，最終見證馬克士威統一電與磁並預言電磁波（光即電磁波）。",
          lessons: {
            basic: {
              focus: "理解電荷守恆、庫侖定律與三種起電方式，並熟練安培右手定則判斷磁場方向",
              keyPoints: [
                {
                  heading: "庫侖定律與靜電感應起電",
                  content:
                    "自然界電荷量子化（最小基本電荷 e = 1.6 × 10⁻¹⁹ C）且總電荷守恆。兩點電荷間靜電力滿足庫侖定律 F = k|q₁q₂|/r²（同性相斥、異性相吸）。導體受帶電體靠近會發生「靜電感應」（近端異性電、遠端同性電），若接地再斷開接地、移走帶電體即可使導體帶異性淨電荷。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>k</mi><mo>|</mo><msub><mi>q</mi><mn>1</mn></msub><msub><mi>q</mi><mn>2</mn></msub><mo>|</mo></mrow><msup><mi>r</mi><mn>2</mn></msup></mfrac><mspace width="0.8em"/><mo>(</mo><mi>k</mi><mo>≈</mo><mn>9</mn><mo>×</mo><msup><mn>10</mn><mn>9</mn></msup><mspace width="0.2em"/><mtext>N</mtext><mo>·</mo><msup><mtext>m</mtext><mn>2</mn></msup><mo>/</mo><msup><mtext>C</mtext><mn>2</mn></msup><mo>)</mo></mrow></math>',
                  svgCaption: "負帶電棒靠近金屬球之靜電感應與接地起電四步驟示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="靜電感應與接地起電步驟圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="104" height="190" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><rect x="132" y="44" width="104" height="190" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/><rect x="244" y="44" width="104" height="190" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.4"/><rect x="356" y="44" width="104" height="190" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/><rect x="28" y="108" width="24" height="44" rx="4" fill="#3b82f6"/><circle cx="88" cy="130" r="24" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><rect x="140" y="108" width="24" height="44" rx="4" fill="#3b82f6"/><circle cx="198" cy="130" r="24" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><line x1="222" y1="130" x2="230" y2="130" stroke="#334155" stroke-width="1.8"/><line x1="230" y1="130" x2="230" y2="162" stroke="#334155" stroke-width="1.8"/><line x1="222" y1="162" x2="238" y2="162" stroke="#334155" stroke-width="1.8"/><rect x="252" y="108" width="24" height="44" rx="4" fill="#3b82f6"/><circle cx="310" cy="130" r="24" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><circle cx="408" cy="130" r="24" fill="#ffffff" stroke="#e11d48" stroke-width="2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">感應起電關鍵順序：靠近 → 接地 → 先斷地 → 再移棒</text><text x="72" y="66" font-weight="700" fill="#1d4ed8">1. 靜電感應</text><text x="40" y="134" font-weight="700" fill="#ffffff">− −</text><text x="76" y="134" font-weight="700" fill="#e11d48">+</text><text x="100" y="134" font-weight="700" fill="#2563eb">−</text><text x="72" y="196" fill="#475569">近端+、遠端−</text><text x="184" y="66" font-weight="700" fill="#a16207">2. 遠端接地</text><text x="152" y="134" font-weight="700" fill="#ffffff">− −</text><text x="186" y="134" font-weight="700" fill="#e11d48">+</text><text x="184" y="196" fill="#475569">自由電子流向地</text><text x="296" y="66" font-weight="700" fill="#0f766e">3. 斷開接地</text><text x="264" y="134" font-weight="700" fill="#ffffff">− −</text><text x="298" y="134" font-weight="700" fill="#e11d48">+</text><text x="296" y="196" fill="#475569">鎖住正電荷</text><text x="408" y="66" font-weight="700" fill="#be123c">4. 移走帶電棒</text><text x="408" y="124" font-weight="700" fill="#e11d48">+ +</text><text x="408" y="142" font-weight="700" fill="#e11d48">+ +</text><text x="408" y="196" fill="#be123c">均勻帶正電</text><text x="240" y="246" fill="#475569">提醒：若順序顛倒「先移棒再斷地」，電子會回流導致球恢復電中性！</text></g></svg>'
                },
                {
                  heading: "電流磁效應與安培右手定則",
                  content:
                    "1820 年厄斯特發現載流導線能使磁針偏轉，證實「電能生磁」。載流長直導線周圍產生同心圓磁力線，依安培右手定則：右手大拇指指向電流方向 I，其餘四指環繞方向即為磁場 B 方向。載流螺線管則以四指順電流方向，大拇指指向管內磁場（N 極）方向。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>B</mi><mtext>長直</mtext></msub><mo>∝</mo><mfrac><mi>I</mi><mi>r</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>B</mi><mtext>螺線管內</mtext></msub><mo>∝</mo><mi>n</mi><mi>I</mi></mrow></math>',
                  svgCaption: "長直導線同心圓磁場與載流螺線管（電磁鐵）磁力線方向示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="載流長直導線與螺線管磁場圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u3-b2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p1-1-u3-b2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="210" height="196" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><rect x="250" y="42" width="210" height="196" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.4"/><line x1="125" y1="204" x2="125" y2="76" stroke="#e11d48" stroke-width="3.2" marker-end="url(#phys-p1-1-u3-b2-red)"/><ellipse cx="125" cy="144" rx="56" ry="22" fill="none" stroke="#2563eb" stroke-width="2"/><ellipse cx="125" cy="144" rx="34" ry="13" fill="none" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="115" y1="166" x2="136" y2="166" stroke="#2563eb" stroke-width="2.2" marker-end="url(#phys-p1-1-u3-b2-blue)"/><rect x="296" y="112" width="118" height="56" rx="6" fill="#ffffff" stroke="#475569" stroke-width="1.6"/><line x1="312" y1="112" x2="312" y2="168" stroke="#e11d48" stroke-width="2.2"/><line x1="334" y1="112" x2="334" y2="168" stroke="#e11d48" stroke-width="2.2"/><line x1="356" y1="112" x2="356" y2="168" stroke="#e11d48" stroke-width="2.2"/><line x1="378" y1="112" x2="378" y2="168" stroke="#e11d48" stroke-width="2.2"/><line x1="400" y1="112" x2="400" y2="168" stroke="#e11d48" stroke-width="2.2"/><line x1="274" y1="140" x2="438" y2="140" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-p1-1-u3-b2-blue)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">安培右手定則：長直導線與螺線管磁場</text><text x="125" y="64" font-size="11.5" font-weight="700" fill="#1d4ed8">長直導線（大拇指＝I）</text><text x="148" y="88" font-weight="700" fill="#be123c">I ↑</text><text x="125" y="186" font-weight="700" fill="#1d4ed8">四指環繞＝B 方向</text><text x="125" y="222" fill="#475569">距導線越近磁場越強 (B ∝ I/r)</text><text x="355" y="64" font-size="11.5" font-weight="700" fill="#0f766e">載流螺線管（四指＝I）</text><text x="278" y="130" font-weight="700" fill="#475569">S</text><text x="436" y="130" font-weight="700" fill="#1d4ed8">N</text><text x="355" y="190" font-weight="700" fill="#0f766e">大拇指指向管內 B（N 極）</text><text x="355" y="222" fill="#475569">管內近似均勻磁場 (B ∝ nI)</text></g></svg>'
                }
              ],
              quickCheck:
                "感應起電必須「先斷開接地、再移走帶電棒」；通電螺線管內部磁場方向是由 S 極指向 N 極。"
            },
            standard: {
              focus: "掌握法拉第電磁感應與冷次定律判斷感應電流，以及電磁波譜排序與波速公式 c = fλ",
              keyPoints: [
                {
                  heading: "法拉第電磁感應與冷次定律",
                  content:
                    "1831 年法拉第發現「磁能生電」：只要通過封閉線圈的磁通量 Φ_B 發生「變化」（磁鐵靠近／遠離、線圈轉動或開關通斷），就會產生感應電動勢與感應電流。冷次定律指出：感應電流所產生的磁場，恆「抵抗原本磁通量的變化」（來拒去留），這正是能量守恆的體現。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>ε</mi><mo>=</mo><mo>−</mo><mi>N</mi><mfrac><mrow><mi>Δ</mi><msub><mi>Φ</mi><mi>B</mi></msub></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mspace width="0.8em"/><mo>(</mo><msub><mi>Φ</mi><mi>B</mi></msub><mo>=</mo><msub><mi>B</mi><mo>⊥</mo></msub><mi>A</mi><mo>)</mo></mrow></math>',
                  svgCaption: "冷次定律「來拒去留」：N 極靠近線圈時線圈左端感應出 N 極相斥抵抗",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="法拉第電磁感應與冷次定律示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u3-s1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="phys-p1-1-u3-s1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="192" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/><rect x="248" y="44" width="212" height="192" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><rect x="34" y="108" width="38" height="32" fill="#94a3b8" stroke="#334155"/><rect x="72" y="108" width="38" height="32" fill="#ef4444" stroke="#334155"/><line x1="114" y1="124" x2="142" y2="124" stroke="#e11d48" stroke-width="2.4" marker-end="url(#phys-p1-1-u3-s1-red)"/><ellipse cx="176" cy="124" rx="18" ry="38" fill="none" stroke="#334155" stroke-width="2.6"/><line x1="204" y1="124" x2="152" y2="124" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#phys-p1-1-u3-s1-blue)"/><rect x="262" y="108" width="38" height="32" fill="#94a3b8" stroke="#334155"/><rect x="300" y="108" width="38" height="32" fill="#ef4444" stroke="#334155"/><line x1="296" y1="92" x2="264" y2="92" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-p1-1-u3-s1-blue)"/><ellipse cx="404" cy="124" rx="18" ry="38" fill="none" stroke="#334155" stroke-width="2.6"/><line x1="376" y1="124" x2="430" y2="124" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#phys-p1-1-u3-s1-red)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">冷次定律：感應磁場抵抗磁通量變化（來拒去留）</text><text x="126" y="66" font-size="11.5" font-weight="700" fill="#be123c">情況一：N 極靠近（來拒）</text><text x="53" y="128" font-weight="700" fill="#ffffff">S</text><text x="91" y="128" font-weight="700" fill="#ffffff">N</text><text x="126" y="104" font-weight="700" fill="#be123c">v →</text><text x="176" y="182" font-weight="700" fill="#1d4ed8">感應 B 向左（左端 N）</text><text x="126" y="216" fill="#475569">原向右磁通增加 → 產生斥力抵抗</text><text x="354" y="66" font-size="11.5" font-weight="700" fill="#1d4ed8">情況二：N 極遠離（去留）</text><text x="281" y="128" font-weight="700" fill="#ffffff">S</text><text x="319" y="128" font-weight="700" fill="#ffffff">N</text><text x="282" y="84" font-weight="700" fill="#1d4ed8">← v</text><text x="404" y="182" font-weight="700" fill="#be123c">感應 B 向右（左端 S）</text><text x="354" y="216" fill="#475569">原向右磁通減少 → 產生吸力挽留</text></g></svg>'
                },
                {
                  heading: "馬克士威統整與電磁波譜",
                  content:
                    "馬克士威整合電與磁定律，預言「變化的電場生磁場、變化的磁場生電場」可交替傳播形成橫波——電磁波，且真空中波速恆為光速 c = 3.0 × 10⁸ m/s，證明光本質就是電磁波。電磁波依頻率由低至高（波長由長至短）排列為：無線電波、微波、紅外線、可見光（紅→紫）、紫外線、X 射線、γ 射線。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>c</mi><mo>=</mo><mi>f</mi><mi>λ</mi><mo>=</mo><mn>3.0</mn><mo>×</mo><msup><mn>10</mn><mn>8</mn></msup><mspace width="0.2em"/><mtext>m/s</mtext></mrow></math>',
                  svgCaption: "電磁波譜全覽：波長由左而右遞減，頻率與光子能量由左而右遞增",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電磁波譜頻率與波長分布圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker><linearGradient id="phys-p1-1-u3-s2-vis" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ef4444"/><stop offset="25%" stop-color="#f59e0b"/><stop offset="50%" stop-color="#22c55e"/><stop offset="75%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="88" width="66" height="44" fill="#dbeafe" stroke="#93c5fd"/><rect x="90" y="88" width="58" height="44" fill="#e0f2fe" stroke="#7dd3fc"/><rect x="148" y="88" width="60" height="44" fill="#fee2e2" stroke="#fca5a5"/><rect x="208" y="88" width="64" height="44" fill="url(#phys-p1-1-u3-s2-vis)" stroke="#475569"/><rect x="272" y="88" width="60" height="44" fill="#f3e8ff" stroke="#d8b4fe"/><rect x="332" y="88" width="62" height="44" fill="#ede9fe" stroke="#c4b5fd"/><rect x="394" y="88" width="62" height="44" fill="#e2e8f0" stroke="#94a3b8"/><line x1="28" y1="64" x2="448" y2="64" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-1-u3-s2-arr)"/><line x1="452" y1="158" x2="32" y2="158" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-1-u3-s2-arr)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">電磁波譜（真空中波速皆為 c = 3×10⁸ m/s）</text><text x="240" y="54" font-weight="700" fill="#be123c">頻率 f 與能量 E 遞增 →</text><text x="57" y="114" font-weight="700" fill="#1e3a8a">無線電波</text><text x="119" y="114" font-weight="700" fill="#0369a1">微波</text><text x="178" y="114" font-weight="700" fill="#b91c1c">紅外線</text><text x="240" y="114" font-weight="700" fill="#ffffff">可見光</text><text x="302" y="114" font-weight="700" fill="#6b21a8">紫外線</text><text x="363" y="114" font-weight="700" fill="#5b21b6">X 射線</text><text x="425" y="114" font-weight="700" fill="#1e293b">γ 射線</text><text x="240" y="178" font-weight="700" fill="#0f766e">← 波長 λ 遞增</text><text x="240" y="206" fill="#334155">可見光波長約 400 nm（紫）~ 700 nm（紅）</text><text x="240" y="228" font-size="10.5" fill="#475569">電磁波為橫波（E ⊥ B ⊥ 波行進方向），無需介質即可於真空傳播</text></g></svg>'
                }
              ],
              quickCheck:
                "電磁感應產生的條件是「磁通量有變化」，強磁場若靜止不動穿過線圈，感應電流仍為零！"
            },
            advanced: {
              focus: "理想變壓器匝數比與功率守恆，以及 [超綱延伸] 載流導線在磁場中所受磁力（右手開掌定則）",
              keyPoints: [
                {
                  heading: "交流電與理想變壓器原理",
                  content:
                    "變壓器利用「交流電」在原線圈產生隨時間變化的磁通量，經軟鐵芯耦合至副線圈感應出交流電壓。理想變壓器無能量損耗（P₁ = P₂），電壓與匝數成正比、電流與匝數成反比。若通入穩定直流電，磁通量不變，副線圈無輸出電壓。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><msub><mi>V</mi><mn>1</mn></msub><msub><mi>V</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>N</mi><mn>1</mn></msub><msub><mi>N</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>I</mi><mn>2</mn></msub><msub><mi>I</mi><mn>1</mn></msub></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>P</mi><mtext>損</mtext></msub><mo>=</mo><msup><mi>I</mi><mn>2</mn></msup><mi>R</mi></mrow></math>',
                  svgCaption: "理想變壓器結構與高壓輸電降低線路熱損耗（P_損 = I²R）原理",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="理想變壓器原理示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="148" y="60" width="184" height="128" rx="10" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="184" y="92" width="112" height="64" rx="6" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/><line x1="138" y1="86" x2="188" y2="86" stroke="#2563eb" stroke-width="3"/><line x1="138" y1="106" x2="188" y2="106" stroke="#2563eb" stroke-width="3"/><line x1="138" y1="126" x2="188" y2="126" stroke="#2563eb" stroke-width="3"/><line x1="138" y1="146" x2="188" y2="146" stroke="#2563eb" stroke-width="3"/><line x1="292" y1="78" x2="342" y2="78" stroke="#e11d48" stroke-width="3"/><line x1="292" y1="94" x2="342" y2="94" stroke="#e11d48" stroke-width="3"/><line x1="292" y1="110" x2="342" y2="110" stroke="#e11d48" stroke-width="3"/><line x1="292" y1="126" x2="342" y2="126" stroke="#e11d48" stroke-width="3"/><line x1="292" y1="142" x2="342" y2="142" stroke="#e11d48" stroke-width="3"/><line x1="292" y1="158" x2="342" y2="158" stroke="#e11d48" stroke-width="3"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">理想變壓器：V₁/V₂ = N₁/N₂ = I₂/I₁（僅適用交流電）</text><text x="80" y="106" font-weight="700" fill="#1d4ed8">原線圈 N₁</text><text x="80" y="126" fill="#334155">輸入 AC: V₁, I₁</text><text x="404" y="106" font-weight="700" fill="#be123c">副線圈 N₂</text><text x="404" y="126" fill="#334155">輸出 AC: V₂, I₂</text><text x="240" y="128" font-weight="700" fill="#334155">軟鐵芯</text><text x="240" y="212" font-weight="700" fill="#0f766e">高壓輸電：電壓升為 k 倍 → 電流降為 1/k → 線路熱損 P損=I²R 降為 1/k²</text><text x="240" y="236" font-size="10.5" fill="#475569">變壓器只能改變電壓與電流，不能改變交流電頻率，也不能增加總功率</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 載流導線受磁力與右手開掌定則",
                  isExtended: true,
                  content:
                    "[超綱延伸] 長度 L、電流 I 的導線置於均勻磁場 B 中，所受磁力大小為 F = ILB sinθ（θ 為電流與磁場夾角）。方向以「右手開掌定則」判斷：大拇指指電流 I、四指指磁場 B，掌心垂直推出方向即為導線所受磁力 F（電動機運轉核心原理）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><mi>I</mi><mi>L</mi><mi>B</mi><mi>sin</mi><mi>θ</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>F</mi><mtext>點電荷</mtext></msub><mo>=</mo><mi>q</mi><mi>v</mi><mi>B</mi><mi>sin</mi><mi>θ</mi></mrow></math>',
                  svgCaption: "[超綱延伸] 載流導線於垂直磁場中之右手開掌定則（I、B、F 兩兩垂直）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="載流導線受磁力右手開掌定則圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-1-u3-a2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="phys-p1-1-u3-a2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p1-1-u3-a2-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="88" y="64" width="304" height="128" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-dasharray="4 3"/><line x1="120" y1="150" x2="360" y2="150" stroke="#e11d48" stroke-width="3.6" marker-end="url(#phys-p1-1-u3-a2-red)"/><line x1="240" y1="150" x2="240" y2="78" stroke="#059669" stroke-width="3" marker-end="url(#phys-p1-1-u3-a2-green)"/><circle cx="150" cy="100" r="9" fill="none" stroke="#2563eb" stroke-width="1.6"/><line x1="144" y1="94" x2="156" y2="106" stroke="#2563eb" stroke-width="1.6"/><line x1="156" y1="94" x2="144" y2="106" stroke="#2563eb" stroke-width="1.6"/><circle cx="330" cy="100" r="9" fill="none" stroke="#2563eb" stroke-width="1.6"/><line x1="324" y1="94" x2="336" y2="106" stroke="#2563eb" stroke-width="1.6"/><line x1="336" y1="94" x2="324" y2="106" stroke="#2563eb" stroke-width="1.6"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 右手開掌定則：載流導線受磁力 F ＝ ILB sinθ</text><text x="150" y="82" font-weight="700" fill="#1d4ed8">B 垂直入紙面 (⊗)</text><text x="330" y="82" font-weight="700" fill="#1d4ed8">B 垂直入紙面 (⊗)</text><text x="350" y="172" font-weight="700" fill="#be123c">電流 I（大拇指）→</text><text x="240" y="60" font-weight="700" fill="#047857">磁力 F（掌心向上）↑</text><text x="240" y="216" fill="#334155">當電流與磁場平行（θ = 0° 或 180°）時，sinθ = 0，導線不受磁力</text><text x="240" y="238" font-size="10.5" fill="#475569">口訣：發電機看「電磁感應（動生電）」；電動機看「載流受力（電生動）」</text></g></svg>'
                }
              ],
              quickCheck:
                "高壓輸電將電壓升為 10 倍，在輸送功率相同下電流降為 1/10，線路焦耳熱損耗 I²R 劇降為 1/100！"
            }
          },
          confusions: [
            {
              title: "磁場存在 vs. 磁通量變化（電磁感應必要條件）",
              compareTable: {
                headers: ["實驗情境", "是否有磁通量？", "是否產生感應電流？"],
                rows: [
                  ["強力磁鐵靜置於封閉線圈正中央", "有（且很大）", "無！因磁通量未隨時間變化（ΔΦ/Δt = 0）"],
                  ["磁鐵以等速靠近或遠離線圈", "有（且在變化）", "有！速度越快，ΔΦ/Δt 越大，感應電流越強"],
                  ["磁鐵與線圈以相同速度同向等速移動", "有（相對靜止）", "無！兩者無相對運動，穿過線圈之磁通量不變"]
                ]
              },
              trapAlert:
                "法拉第定律看的是磁通量的「變化率 ΔΦ/Δt」，不是磁通量 Φ 本身的大小！"
            },
            {
              title: "電磁波 vs. 聲波（力學波）性質對照",
              compareTable: {
                headers: ["比較項目", "電磁波（光、微波、X 光）", "聲波（空氣中）"],
                rows: [
                  ["是否需要介質", "不需要，真空中波速最快（c = 3×10⁸ m/s）", "需要介質，無法於真空傳播"],
                  ["波形分類", "橫波（電場、磁場與傳播方向兩兩垂直）", "縱波（空氣分子疏密振動方向平行波速）"],
                  ["頻率與波速", "真空中所有頻率電磁波波速皆相同（c = fλ）", "同溫空氣中各頻率聲波波速亦相同（約 340 m/s）"]
                ]
              },
              trapAlert:
                "別被名字騙了！「無線電波」與「微波」都是電磁波（光速傳播），不是聲波！"
            }
          ],
          questions: [
            {
              id: "phys-p1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・庫侖定律",
              stem: "真空中兩點電荷距離為 r 時，彼此間的靜電力大小為 F。若將其中一電荷電量增為 2 倍，且兩電荷間距離縮短為 r/2，則新的靜電力大小為何？",
              options: [
                { label: "A", text: "2F" },
                { label: "B", text: "4F" },
                { label: "C", text: "8F" },
                { label: "D", text: "F / 2" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：庫侖定律 F = k|q₁q₂|/r²，力與電量乘積成正比、與距離平方成反比。",
                  "步驟 2：電量增為 2 倍使力 ×2；距離變為 1/2 使 1/r² 變為 4 倍。",
                  "步驟 3：淨倍率為 2 × 4 = 8，故新靜電力為 8F。"
                ],
                conceptBasis: "庫侖定律平方反比關係 F ∝ q₁q₂ / r²。",
                optionAnalysis: {
                  A: "錯誤：忽略距離縮短為 r/2 帶來的 4 倍效應。",
                  B: "錯誤：將距離縮短為 1/2 誤算成僅乘以 2 倍（忘記平方）。",
                  C: "正確：2 ÷ (1/2)² = 8，故為 8F。",
                  D: "錯誤：將距離縮小誤以為靜電力隨之減小。"
                }
              }
            },
            {
              id: "phys-p1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・電磁波譜",
              stem: "下列電磁波依「波長由長到短」排列，何者完全正確？",
              options: [
                { label: "A", text: "γ 射線 ＞ X 射線 ＞ 紫外線 ＞ 紅外線" },
                { label: "B", text: "微波 ＞ 紅外線 ＞ 可見光 ＞ 紫外線" },
                { label: "C", text: "紫外線 ＞ 可見光 ＞ 紅外線 ＞ 微波" },
                { label: "D", text: "無線電波 ＞ 紅外線 ＞ 微波 ＞ 可見光" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：電磁波波長由長到短依序為：無線電波 ＞ 微波 ＞ 紅外線 ＞ 可見光 ＞ 紫外線 ＞ X 射線 ＞ γ 射線。",
                  "步驟 2：逐一核對排序，微波 ＞ 紅外線 ＞ 可見光 ＞ 紫外線完全吻合。"
                ],
                conceptBasis: "電磁波譜波長與頻率排序（c = fλ，波長越長頻率越低）。",
                optionAnalysis: {
                  A: "錯誤：此為「頻率由高到低（波長由短到長）」的相反順序。",
                  B: "正確：微波 ＞ 紅外線 ＞ 可見光 ＞ 紫外線符合波長由長到短。",
                  C: "錯誤：此為波長由短到長順序。",
                  D: "錯誤：微波波長大於紅外線，兩者順序對調了。"
                }
              }
            },
            {
              id: "phys-p1-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測精選・靜電感應起電",
              stem: "欲利用一根帶正電的玻璃棒，透過「感應起電」使原本電中性的絕緣支架金屬球最終帶淨電荷。下列操作步驟順序與結果何者正確？",
              options: [
                { label: "A", text: "玻璃棒靠近金屬球 → 手指觸碰金屬球接地 → 先移開手指 → 再移走玻璃棒，金屬球帶負電" },
                { label: "B", text: "玻璃棒靠近金屬球 → 手指觸碰金屬球接地 → 先移走玻璃棒 → 再移開手指，金屬球帶負電" },
                { label: "C", text: "玻璃棒靠近金屬球 → 手指觸碰金屬球接地 → 先移開手指 → 再移走玻璃棒，金屬球帶正電" },
                { label: "D", text: "玻璃棒直接接觸金屬球後移走，此過程即為感應起電，金屬球帶正電" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：帶正電玻璃棒靠近時，吸引金屬球內自由電子至近端，遠端顯正電。",
                  "步驟 2：手指接地時，大地自由電子湧入金屬球中和遠端正電。",
                  "步驟 3：必須「先移開手指（斷地）」鎖住多餘電子，再移走玻璃棒，最終金屬球帶與帶電棒異性的「負電」。"
                ],
                conceptBasis: "感應起電順序「近→地→斷→移」，最終帶與施感帶電體異性之電荷。",
                optionAnalysis: {
                  A: "正確：順序正確且感應起電結果必與正電玻璃棒異性（帶負電）。",
                  B: "錯誤：先移走玻璃棒再斷地，多餘電子會流回大地，金屬球恢復電中性。",
                  C: "錯誤：感應起電結果應帶異性電（負電），非正電。",
                  D: "錯誤：直接接觸屬於「接觸起電」，非感應起電。"
                }
              }
            },
            {
              id: "phys-p1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測核心・安培右手定則",
              stem: "一條水平放置的長直導線沿「由南向北」方向通有穩定直流電，一指南針置於該導線「正下方」。僅考慮導線產生的磁場，指南針 N 極將指向哪個方向？",
              options: [
                { label: "A", text: "向東" },
                { label: "B", text: "向北" },
                { label: "C", text: "向南" },
                { label: "D", text: "向西" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：伸出右手，大拇指指向電流方向「由南向北」。",
                  "步驟 2：其餘四指環繞導線：導線正上方磁場指向東，導線正下方磁場指向西。",
                  "步驟 3：指南針 N 極順磁場方向偏轉，故指向西。"
                ],
                conceptBasis: "安培右手定則（長直導線周圍同心圓磁場方向）。",
                optionAnalysis: {
                  A: "錯誤：向東是導線「正上方」的磁場方向。",
                  B: "錯誤：長直導線磁場與電流垂直，不會平行於向北的電流方向。",
                  C: "錯誤：向南平行於導線方向，不符合同心圓磁場幾何。",
                  D: "正確：大拇指朝北時，導線正下方四指指向西方。"
                }
              }
            },
            {
              id: "phys-p1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考・電磁感應與冷次定律",
              stem: "一條形磁鐵的 N 極朝下，從靜止自由落下穿過一個水平固定放置的封閉銅環。當磁鐵「正在接近銅環上方」尚未進入前，從銅環正上方往下俯視，銅環內感應電流方向為何？",
              options: [
                { label: "A", text: "順時針方向" },
                { label: "B", text: "逆時針方向" },
                { label: "C", text: "無感應電流" },
                { label: "D", text: "先順時針再逆時針" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：磁鐵 N 極朝下接近，穿過銅環「向下」的磁通量正在增加。",
                  "步驟 2：依冷次定律，銅環需產生「向上」的感應磁場抵抗（銅環上方顯 N 極，相斥）。",
                  "步驟 3：以右手定則大拇指朝上，四指環繞方向從上方俯視為「逆時針」。"
                ],
                conceptBasis: "冷次定律「來拒去留」結合安培右手定則。",
                optionAnalysis: {
                  A: "錯誤：順時針會產生向下磁場，反而助長磁通增加，違反能量守恆。",
                  B: "正確：逆時針電流產生向上感應磁場，抵抗向下的磁通量增加。",
                  C: "錯誤：磁鐵接近過程磁通量持續變化，必有感應電流。",
                  D: "錯誤：接近過程磁通變化方向單一（持續增加），電流不會反轉。"
                }
              }
            },
            {
              id: "phys-p1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "生活素養・電磁波頻率與波長",
              stem: "台灣某 FM 廣播電台的發射頻率為 100 MHz（1 MHz = 10⁶ Hz），已知真空中光速 c = 3.0 × 10⁸ m/s。請問此廣播電磁波在空氣中的波長約為多少公尺？",
              options: [
                { label: "A", text: "3 m" },
                { label: "B", text: "0.3 m" },
                { label: "C", text: "30 m" },
                { label: "D", text: "300 m" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：將頻率換算為 Hz：f = 100 × 10⁶ Hz = 1.0 × 10⁸ Hz。",
                  "步驟 2：套用波速公式 c = fλ，得 λ = c / f = (3.0 × 10⁸) / (1.0 × 10⁸) = 3 m。"
                ],
                conceptBasis: "電磁波波速公式 c = fλ 與詞頭 M（10⁶）換算。",
                optionAnalysis: {
                  A: "正確：(3 × 10⁸) / (10⁸) = 3 m。",
                  B: "錯誤：次方多算一位，誤將 100 MHz 當成 10⁹ Hz。",
                  C: "錯誤：次方少算一位，誤算成 30 m。",
                  D: "錯誤：漏將 100 併入 10⁶ 化成 10⁸。"
                }
              }
            },
            {
              id: "phys-p1-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科／段考進階・高壓輸電與變壓器",
              stem: "發電廠以總功率 P 透過電阻為 R 的長距離輸電線向外送電。若發電廠先經理想變壓器將輸出電壓升高為原來的 5 倍，在輸送總功率 P 維持不變的條件下，輸電線上的焦耳熱功率損耗將變為原來的幾倍？",
              options: [
                { label: "A", text: "1 / 5" },
                { label: "B", text: "5" },
                { label: "C", text: "1 / 25" },
                { label: "D", text: "25" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由輸送總功率 P = IV 可知，當電壓 V 升為 5 倍且 P 不變時，線路電流 I 降為原來的 1/5。",
                  "步驟 2：輸電線熱損耗公式為 P_損 = I²R。",
                  "步驟 3：I 變為 1/5，故 P_損 變為 (1/5)² = 1/25 倍。"
                ],
                conceptBasis: "高壓輸電原理：P = IV 與 P_損 = I²R 整合推導。",
                optionAnalysis: {
                  A: "錯誤：僅算電流降為 1/5，忘記熱損耗與電流「平方」成正比。",
                  B: "錯誤：誤以為升壓會使損耗增加。",
                  C: "正確：電流降為 1/5，熱損耗 I²R 降為 1/25。",
                  D: "錯誤：誤把總輸出電壓 V 直接套入 V²/R 當成線路壓降。"
                }
              }
            },
            {
              id: "phys-p1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "載流導線受磁力 [超綱延伸]",
              stem: "[超綱延伸] 一條長度 0.5 m 的直導線通有 4 A 電流，垂直置於強度為 0.2 T 的均勻磁場中。若將導線與磁場的夾角由 90° 旋轉至 30°，此時導線所受磁力大小為多少牛頓？",
              options: [
                { label: "A", text: "0.4 N" },
                { label: "B", text: "0.35 N" },
                { label: "C", text: "0.8 N" },
                { label: "D", text: "0.2 N" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：載流導線受磁力公式 F = ILB sinθ。",
                  "步驟 2：代入 I = 4 A、L = 0.5 m、B = 0.2 T、sin 30° = 0.5。",
                  "步驟 3：計算得 F = 4 × 0.5 × 0.2 × 0.5 = 0.2 N。"
                ],
                conceptBasis: "[超綱延伸] 載流導線在均勻磁場中所受磁力 F = ILB sinθ。",
                optionAnalysis: {
                  A: "錯誤：漏乘 sin 30° = 0.5，算出的是垂直（90°）時的 0.4 N。",
                  B: "錯誤：誤乘 cos 30° ≈ 0.866，算出約 0.35 N。",
                  C: "錯誤：誤將長度 0.5 m 當成除以 0.5。",
                  D: "正確：4 × 0.5 × 0.2 × 0.5 = 0.2 N。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "p1-2",
      semesterLabel: "一下",
      bookTitle: "必修物理下：能量、熱學與量子現象",
      units: [
        /* ==================================================================
           p1-2-u1  Ch4 功、動能、位能與力學能守恆
           ================================================================== */
        {
          id: "p1-2-u1",
          gradeId: "p1",
          gradeLabel: "高一",
          semesterId: "p1-2",
          semesterLabel: "一下",
          bookLabel: "必修物理",
          track: "必修",
          code: "Ch4",
          title: "功、動能、位能與力學能守恆",
          subtitle: "功與功率、功能定理、重力與彈力位能、力學能守恆、質能互換與核能",
          examTags: ["學測必考", "功能定理", "力學能守恆", "質能互換"],
          summary:
            "建立物理「功」的正負與零功判定，串聯淨功等於動能變化的功能定理，掌握重力位能、彈力位能與力學能守恆條件；進一步認識愛因斯坦質能互換 E = Δmc² 與核分裂、核融合之能源應用。",
          lessons: {
            basic: {
              focus: "理解功的定義（正功、負功、零功）、平均功率，以及動能與重力位能基本計算",
              keyPoints: [
                {
                  heading: "功的定義（正功、負功、零功）與功率",
                  content:
                    "定力 F 作用於物體產生位移 s 時，所作的功 W = F s cosθ（θ 為力與位移的夾角）。當 θ ＜ 90° 作正功（增加能量）、θ ＝ 90° 作零功（如手提重物水平等速行走、等速圓周運動的向心力）、θ ＞ 90° 作負功（如動摩擦力）。功率 P = W/t = Fv 代表單位時間作功的快慢。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>W</mi><mo>=</mo><mi>F</mi><mi>s</mi><mi>cos</mi><mi>θ</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>P</mi><mo>=</mo><mfrac><mi>W</mi><mi>t</mi></mfrac><mo>=</mo><mi>F</mi><mi>v</mi><mi>cos</mi><mi>θ</mi></mrow></math>',
                  svgCaption: "施力與位移夾角 θ 決定正功（θ<90°）、零功（θ=90°）與負功（θ>90°）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正功零功與負功夾角示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u1-b1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p1-2-u1-b1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="phys-p1-2-u1-b1-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="136" height="186" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/><rect x="172" y="44" width="136" height="186" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><rect x="324" y="44" width="136" height="186" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/><rect x="52" y="136" width="44" height="28" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.6"/><line x1="74" y1="150" x2="132" y2="150" stroke="#334155" stroke-width="2" marker-end="url(#phys-p1-2-u1-b1-blue)"/><line x1="74" y1="150" x2="116" y2="108" stroke="#059669" stroke-width="2.6" marker-end="url(#phys-p1-2-u1-b1-green)"/><rect x="204" y="136" width="44" height="28" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.6"/><line x1="226" y1="150" x2="284" y2="150" stroke="#334155" stroke-width="2" marker-end="url(#phys-p1-2-u1-b1-blue)"/><line x1="226" y1="136" x2="226" y2="92" stroke="#2563eb" stroke-width="2.6" marker-end="url(#phys-p1-2-u1-b1-blue)"/><rect x="380" y="136" width="44" height="28" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.6"/><line x1="402" y1="150" x2="446" y2="150" stroke="#334155" stroke-width="2" marker-end="url(#phys-p1-2-u1-b1-blue)"/><line x1="380" y1="150" x2="340" y2="150" stroke="#e11d48" stroke-width="2.6" marker-end="url(#phys-p1-2-u1-b1-red)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">功的正負與零功判定：W ＝ F s cosθ</text><text x="88" y="68" font-size="11.5" font-weight="700" fill="#047857">正功 (θ &lt; 90°)</text><text x="120" y="102" font-weight="700" fill="#047857">F</text><text x="134" y="168" font-weight="700" fill="#1d4ed8">s</text><text x="88" y="196" fill="#334155">cosθ &gt; 0</text><text x="88" y="214" fill="#047857">輸入能量（加速）</text><text x="240" y="68" font-size="11.5" font-weight="700" fill="#1d4ed8">零功 (θ = 90°)</text><text x="242" y="96" font-weight="700" fill="#1d4ed8">N</text><text x="286" y="168" font-weight="700" fill="#1d4ed8">s</text><text x="240" y="196" fill="#334155">cos 90° = 0</text><text x="240" y="214" fill="#1d4ed8">力⊥位移不作功</text><text x="392" y="68" font-size="11.5" font-weight="700" fill="#be123c">負功 (θ &gt; 90°)</text><text x="348" y="138" font-weight="700" fill="#be123c">fk</text><text x="444" y="168" font-weight="700" fill="#1d4ed8">s</text><text x="392" y="196" fill="#334155">cosθ &lt; 0</text><text x="392" y="214" fill="#be123c">消耗能量（減速）</text><text x="240" y="246" fill="#475569">功是純量（無方向性），正負號僅表示能量輸入或輸出系統</text></g></svg>'
                },
                {
                  heading: "動能與重力位能、彈力位能",
                  content:
                    "物體因運動具有的動能為 K = (1/2)mv²（與速率平方成正比）。地表附近高度 h 處的重力位能為 U_g = mgh（零位面可自由選取，僅位能差 ΔU 有絕對物理意義）。虎克定律彈簧形變量 x 所儲存的彈力位能為 U_s = (1/2)kx²。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>K</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msub><mi>U</mi><mi>g</mi></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi>h</mi><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msub><mi>U</mi><mi>s</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>k</mi><msup><mi>x</mi><mn>2</mn></msup></mrow></math>',
                  svgCaption: "雲霄飛車沿光滑軌道滑行：高度降低時重力位能 U 持續轉換為動能 K",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光滑軌道位能與動能轉換圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M56,74 C132,74 166,196 240,196 C314,196 348,118 424,118" fill="none" stroke="#334155" stroke-width="3"/><line x1="36" y1="196" x2="444" y2="196" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/><circle cx="76" cy="74" r="9" fill="#2563eb"/><circle cx="240" cy="187" r="9" fill="#e11d48"/><circle cx="404" cy="118" r="9" fill="#0d9488"/><line x1="76" y1="84" x2="76" y2="196" stroke="#2563eb" stroke-dasharray="3 3"/><line x1="404" y1="128" x2="404" y2="196" stroke="#0d9488" stroke-dasharray="3 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">力學能守恆：光滑軌道上 K ＋ U ＝ 定值</text><text x="76" y="56" font-weight="700" fill="#1d4ed8">最高點 A（靜止）</text><text x="116" y="128" fill="#1d4ed8">h₁</text><text x="116" y="144" font-size="10" fill="#475569">K=0, U=mgh₁</text><text x="240" y="166" font-weight="700" fill="#be123c">最低點 B（速率最大）</text><text x="240" y="216" font-weight="700" fill="#be123c">U=0, K = ½mv² = mgh₁</text><text x="404" y="96" font-weight="700" fill="#0f766e">C 點 (h₂)</text><text x="364" y="160" fill="#0f766e">K+U = mgh₁</text><text x="240" y="242" fill="#475569">光滑軌道正向力永遠垂直速度（作零功），僅重力作功 → 力學能守恆</text></g></svg>'
                }
              ],
              quickCheck:
                "速率增為 2 倍時，動能增為 4 倍；光滑曲面上的正向力永遠垂直於瞬時位移，因此必作零功。"
            },
            standard: {
              focus: "熟練功能定理與非保守力（摩擦力）作功導致的力學能損耗，以及質能互換核能計算",
              keyPoints: [
                {
                  heading: "功能定理與非保守力作功",
                  content:
                    "「合力所作的總功」永遠等於物體動能的變化量（W_net = ΔK），此即功能定理（不論有無摩擦力皆成立）。若系統只有保守力（重力、彈力）作功，則總力學能 E = K + U 守恆；若有摩擦力等非保守力作功，則非保守力作功等於總力學能的變化量（W_nc = ΔE = ΔK + ΔU）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>W</mi><mtext>合力</mtext></msub><mo>=</mo><mi>Δ</mi><mi>K</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>W</mi><mtext>非保守力</mtext></msub><mo>=</mo><mi>Δ</mi><mi>E</mi><mo>=</mo><mi>Δ</mi><mi>K</mi><mo>+</mo><mi>Δ</mi><mi>U</mi></mrow></math>',
                  svgCaption: "功能定理與力學能守恆決策樹：判斷系統有無摩擦力／外力作功",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="功能定理與力學能守恆判斷流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="130" y="46" width="220" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><line x1="196" y1="90" x2="128" y2="126" stroke="#475569" stroke-width="1.8" marker-end="url(#phys-p1-2-u1-s1-arr)"/><line x1="284" y1="90" x2="352" y2="126" stroke="#475569" stroke-width="1.8" marker-end="url(#phys-p1-2-u1-s1-arr)"/><rect x="24" y="130" width="204" height="96" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/><rect x="252" y="130" width="204" height="96" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">能量分析兩大主軸：保守系統 vs. 非保守系統</text><text x="240" y="72" font-size="11.5" font-weight="700" fill="#1d4ed8">檢視除重力、彈力外的力是否作功？</text><text x="126" y="152" font-size="11.5" font-weight="700" fill="#047857">W非保守 = 0（力學能守恆）</text><text x="126" y="176" font-weight="700" fill="#0f172a">K₁ ＋ U₁ ＝ K₂ ＋ U₂</text><text x="126" y="198" fill="#475569">例：單擺、光滑斜面、自由落體</text><text x="126" y="214" fill="#475569">（正向力與繩張力⊥位移作零功）</text><text x="354" y="152" font-size="11.5" font-weight="700" fill="#be123c">W非保守 ≠ 0（力學能不守恆）</text><text x="354" y="176" font-weight="700" fill="#0f172a">W外 ＋ W摩擦 ＝ ΔK ＋ ΔU</text><text x="354" y="198" fill="#475569">例：粗糙面滑行、空氣阻力</text><text x="354" y="214" fill="#be123c">減少之力學能轉為熱能 Q = fk·d</text><text x="240" y="246" fill="#475569">通則：不論有沒有摩擦力，總能量恆守恆，且 W合力 = ΔK 永遠成立</text></g></svg>'
                },
                {
                  heading: "質能互換與核能（核分裂與核融合）",
                  content:
                    "愛因斯坦狹義相對論指出質量與能量可互相轉換：ΔE = Δm · c²。核反應中，反應後產物總質量略小於反應前總質量，減少的「質量虧損 Δm」轉化為巨大核能。核電廠利用重核（如 ²³⁵U）中子撞擊「核分裂」發電；太陽與恆星能量來源則是輕核（氫同位素）高溫高壓下「核融合」成氦核。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mi>E</mi><mo>=</mo><mi>Δ</mi><mi>m</mi><mo>·</mo><msup><mi>c</mi><mn>2</mn></msup><mspace width="0.8em"/><mo>(</mo><mn>1</mn><mspace width="0.2em"/><mtext>kg</mtext><mo>↔</mo><mn>9</mn><mo>×</mo><msup><mn>10</mn><mn>16</mn></msup><mspace width="0.2em"/><mtext>J</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "核分裂（重核裂成中核）與核融合（輕核融成較重核）皆因質量虧損釋放核能",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="核分裂與核融合質能互換示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="190" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/><rect x="248" y="44" width="212" height="190" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><circle cx="44" cy="126" r="6" fill="#475569"/><line x1="52" y1="126" x2="72" y2="126" stroke="#475569" stroke-width="1.8" marker-end="url(#phys-p1-2-u1-s2-arr)"/><circle cx="96" cy="126" r="20" fill="#fb923c" stroke="#c2410c" stroke-width="1.6"/><line x1="120" y1="126" x2="146" y2="126" stroke="#475569" stroke-width="1.8" marker-end="url(#phys-p1-2-u1-s2-arr)"/><circle cx="176" cy="106" r="13" fill="#fdba74" stroke="#c2410c"/><circle cx="176" cy="146" r="13" fill="#fdba74" stroke="#c2410c"/><circle cx="206" cy="114" r="5" fill="#475569"/><circle cx="206" cy="138" r="5" fill="#475569"/><circle cx="284" cy="108" r="11" fill="#60a5fa" stroke="#1d4ed8"/><circle cx="284" cy="144" r="11" fill="#38bdf8" stroke="#0369a1"/><line x1="302" y1="126" x2="338" y2="126" stroke="#475569" stroke-width="1.8" marker-end="url(#phys-p1-2-u1-s2-arr)"/><circle cx="368" cy="126" r="16" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.6"/><circle cx="408" cy="126" r="6" fill="#475569"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">核能來源：質量虧損 Δm 轉換為能量 ΔE ＝ Δm · c²</text><text x="126" y="66" font-size="11.5" font-weight="700" fill="#c2410c">核分裂（核電廠）</text><text x="96" y="130" font-size="10" font-weight="700" fill="#ffffff">U-235</text><text x="126" y="186" fill="#334155">慢中子撞擊重核 → 連鎖反應</text><text x="126" y="206" font-weight="700" fill="#c2410c">反應後總質量減少 → 釋能</text><text x="354" y="66" font-size="11.5" font-weight="700" fill="#1d4ed8">核融合（太陽內部）</text><text x="284" y="112" font-size="9.5" font-weight="700" fill="#ffffff">²H</text><text x="284" y="148" font-size="9.5" font-weight="700" fill="#ffffff">³H</text><text x="368" y="130" font-size="10" font-weight="700" fill="#ffffff">⁴He</text><text x="408" y="112" font-size="9.5" fill="#475569">n</text><text x="354" y="186" fill="#334155">極高溫克服靜電斥力融合</text><text x="354" y="206" font-weight="700" fill="#1d4ed8">單位質量釋能遠大於核分裂</text><text x="240" y="246" fill="#475569">註：核反應遵守「質能守恆」與「核子數（質量數）守恆」，但反應前後總質量並不相等</text></g></svg>'
                }
              ],
              quickCheck:
                "核反應中「核子總數（質量數 A）」守恆，但「靜止總質量」因束縛能差異而減少，減少的 Δm 即轉為 Δmc² 能量。"
            },
            advanced: {
              focus: "變力作功的 F-x 圖面積計算，以及 [超綱延伸] 鉛直面圓周運動最低點與最高點臨界速率",
              keyPoints: [
                {
                  heading: "變力作功：F-x 圖面積與彈簧作功",
                  content:
                    "當施力隨位置 x 變化（如虎克定律彈簧 F = kx），不可直接用 F·x 計算功，而須求 F-x 圖線與位置軸所圍的「帶號面積」。將自然長度彈簧拉長 x 時，外力作功為三角形面積 W = (1/2)kx²；從 x₁ 拉至 x₂ 時，作功為梯形面積 W = (1/2)k(x₂² − x₁²)。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>W</mi><mrow><msub><mi>x</mi><mn>1</mn></msub><mo>→</mo><msub><mi>x</mi><mn>2</mn></msub></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>k</mi><mo>(</mo><msubsup><mi>x</mi><mn>2</mn><mn>2</mn></msubsup><mo>−</mo><msubsup><mi>x</mi><mn>1</mn><mn>2</mn></msubsup><mo>)</mo></mrow></math>',
                  svgCaption: "虎克彈簧 F-x 圖：拉長至 x₁ 與 x₂ 區間的外力作功對應梯形面積",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="F-x圖變力作功與彈力位能梯形面積圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="78,204 208,144 208,204" fill="#dbeafe" opacity="0.85"/><polygon points="208,144 338,84 338,204 208,204" fill="#ccfbf1" opacity="0.9"/><line x1="64" y1="204" x2="424" y2="204" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u1-a1-arr)"/><line x1="78" y1="214" x2="78" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u1-a1-arr)"/><line x1="78" y1="204" x2="378" y2="66" stroke="#2563eb" stroke-width="2.6"/><line x1="208" y1="144" x2="208" y2="204" stroke="#0d9488" stroke-dasharray="3 3"/><line x1="338" y1="84" x2="338" y2="204" stroke="#0d9488" stroke-dasharray="3 3"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">變力作功：F-x 圖與位移軸所圍面積</text><text x="66" y="50" text-anchor="end" font-weight="700" fill="#334155">F</text><text x="430" y="208" text-anchor="start" font-weight="700" fill="#334155">x</text><text x="378" y="58" font-weight="700" fill="#1d4ed8">F = kx</text><text x="208" y="222" font-weight="700" fill="#334155">x₁</text><text x="338" y="222" font-weight="700" fill="#334155">x₂</text><text x="158" y="190" font-weight="700" fill="#1d4ed8">W₁ = ½kx₁²</text><text x="274" y="164" font-weight="700" fill="#0f766e">ΔW = ½k(x₂² − x₁²)</text><text x="240" y="244" font-size="10.5" fill="#475569">提醒：由 x 拉長至 2x 所需作功為前段 (0→x) 作功的 3 倍，而非 1 倍！</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 鉛直面圓周軌道過最高點之臨界條件",
                  isExtended: true,
                  content:
                    "[超綱延伸] 小球以細繩繫住或在光滑圓形內軌道作半徑 R 的鉛直面圓周運動。欲恰好通過最高點而不脫軌，最高點正向力（或繩張力）N = 0，重力單獨提供向心力：mg = mv_頂²/R ⇒ v_頂 = √(gR)。結合力學能守恆 (1/2)mv_底² = (1/2)mv_頂² + mg(2R)，可得最低點所需最小速率為 v_底 = √(5gR)。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>v</mi><mtext>頂,min</mtext></msub><mo>=</mo><msqrt><mrow><mi>g</mi><mi>R</mi></mrow></msqrt><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>v</mi><mtext>底,min</mtext></msub><mo>=</mo><msqrt><mrow><mn>5</mn><mi>g</mi><mi>R</mi></mrow></msqrt><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>H</mi><mtext>min</mtext></msub><mo>=</mo><mfrac><mn>5</mn><mn>2</mn></mfrac><mi>R</mi></mrow></math>',
                  svgCaption: "[超綱延伸] 雲霄飛車鉛直圓軌道過頂臨界條件：最低點速率 √(5gR)、起始高度 2.5R",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鉛直面圓周軌道過最高點臨界速率圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u1-a2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M52,70 Q106,204 186,204 L350,204" fill="none" stroke="#334155" stroke-width="2.4"/><circle cx="290" cy="144" r="60" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="62" cy="86" r="7" fill="#0d9488"/><circle cx="290" cy="84" r="7" fill="#e11d48"/><circle cx="290" cy="204" r="7" fill="#2563eb"/><line x1="290" y1="84" x2="290" y2="116" stroke="#e11d48" stroke-width="2.2" marker-end="url(#phys-p1-2-u1-a2-red)"/><line x1="290" y1="144" x2="350" y2="144" stroke="#94a3b8" stroke-dasharray="3 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 鉛直圓軌道過最高點臨界速率與起始高度</text><text x="98" y="64" font-weight="700" fill="#0f766e">靜止釋放 Hmin = 2.5R</text><text x="290" y="66" font-weight="700" fill="#be123c">最高點：N = 0, v頂 = √(gR)</text><text x="308" y="108" fill="#be123c">mg</text><text x="320" y="138" font-weight="700" fill="#475569">R</text><text x="290" y="226" font-weight="700" fill="#1d4ed8">最低點：v底 = √(5gR)</text><text x="240" y="246" fill="#475569">若從 H = 2R 釋放，到達頂點前速率即不足 √(gR) 而提早脫離軌道</text></g></svg>'
                }
              ],
              quickCheck:
                "將同一彈簧由原長拉長 x 需作功 W，再由 x 繼續拉長至 2x 需再作功 3W（總功 4W）。"
            }
          },
          confusions: [
            {
              title: "力學能守恆 vs. 能量守恆（適用條件常混為一談）",
              compareTable: {
                headers: ["守恆定律", "涵蓋能量形式", "成立條件"],
                rows: [
                  ["力學能守恆（K + U = 定值）", "僅限動能＋位能", "嚴格要求非保守力（如摩擦力、推力）作功為零"],
                  ["總能量守恆", "力學能＋熱能＋光能＋電能＋核能等", "孤立系統永遠成立，無例外"]
                ]
              },
              trapAlert:
                "物體沿粗糙斜面滑下時「力學能不守恆（減少量轉為熱能）」，但「總能量依然守恆」！"
            },
            {
              title: "有施力 ≠ 有作功；功率大 ≠ 作功多",
              compareTable: {
                headers: ["常見誤解", "正確物理意義", "實例說明"],
                rows: [
                  ["手提書包水平走 100 m 很累，所以手對書包作正功", "施力向上、位移水平（θ = 90°），物理作功為 0", "肌肉疲勞屬生理化學能消耗，非機械功"],
                  ["功率大的機器作的總功一定比較多", "功率 P = W/t 是作功「快慢」，總功 W = Pt 還看時間", "高功率吹風機開 1 秒作功遠小於小夜燈開一整晚"]
                ]
              },
              trapAlert:
                "等速圓周運動中，向心力永遠指向圓心並垂直切線速度，因此向心力永遠作零功（只改變方向不改變動能）！"
            }
          ],
          questions: [
            {
              id: "phys-p1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・零功判定",
              stem: "下列哪一個物理情境中，括號內指定的力對物體「作功為零」？",
              options: [
                { label: "A", text: "自由落體下落過程中（重力）對物體作的功" },
                { label: "B", text: "人造衛星繞地球作等速圓周運動時（地球萬有引力）對衛星作的功" },
                { label: "C", text: "煞車中的汽車在水平路面滑行時（動摩擦力）對汽車作的功" },
                { label: "D", text: "起重機將貨櫃鉛直等速吊升時（鋼索拉力）對貨櫃作的功" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：作功公式 W = Fs cosθ，當力永遠垂直於位移方向（θ = 90°）時作零功。",
                  "步驟 2：等速圓周運動中，萬有引力充當向心力指向圓心，恆垂直於切線位移方向，故作零功。",
                  "步驟 3：自由落體重力與起重機拉力作正功；煞車動摩擦力作負功。"
                ],
                conceptBasis: "功的正負零判定（W = Fs cosθ）。",
                optionAnalysis: {
                  A: "錯誤：重力與下落位移同向（θ = 0°），作正功。",
                  B: "正確：萬有引力恆垂直於等速圓周運動的瞬時位移，作零功。",
                  C: "錯誤：動摩擦力與位移反向（θ = 180°），作負功。",
                  D: "錯誤：鋼索拉力向上與吊升位移同向，作正功。"
                }
              }
            },
            {
              id: "phys-p1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・功率計算",
              stem: "一部馬達在 10 秒內將質量 50 kg 的重物鉛直等速吊升 6 m（取 g = 10 m/s²）。請問此過程中馬達的平均輸出功率為多少瓦特？",
              options: [
                { label: "A", text: "300 W" },
                { label: "B", text: "3000 W" },
                { label: "C", text: "30 W" },
                { label: "D", text: "600 W" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：等速吊升時拉力等於重量 F = mg = 50 × 10 = 500 N。",
                  "步驟 2：馬達作功 W = Fh = 500 × 6 = 3000 J。",
                  "步驟 3：平均功率 P = W / t = 3000 / 10 = 300 W。"
                ],
                conceptBasis: "平均功率 P = W / t = mgh / t。",
                optionAnalysis: {
                  A: "正確：作功 3000 J 除以時間 10 s 得 300 W。",
                  B: "錯誤：3000 J 是總作功，忘記除以時間 10 s。",
                  C: "錯誤：忘記乘上重力加速度 g = 10 m/s²。",
                  D: "錯誤：誤將高度與時間計算錯誤，多乘了 2 倍。"
                }
              }
            },
            {
              id: "phys-p1-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考・力學能守恆",
              stem: "將一質量 2 kg 的小球自離地高度 20 m 的光滑曲面頂端由靜止釋放，忽略空氣阻力（取 g = 10 m/s²）。當小球滑至離地高度 5 m 處時，其速率為何？",
              options: [
                { label: "A", text: "10 m/s" },
                { label: "B", text: "20 m/s" },
                { label: "C", text: "10√3 m/s" },
                { label: "D", text: "15 m/s" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：光滑曲面無摩擦，力學能守恆：mg h₁ = mg h₂ + (1/2)mv²。",
                  "步驟 2：消去質量 m 得 v² = 2g(h₁ − h₂) = 2 × 10 × (20 − 5) = 300。",
                  "步驟 3：開平方根得 v = √300 = 10√3 m/s。"
                ],
                conceptBasis: "力學能守恆定律：減少的重力位能全數轉為動能。",
                optionAnalysis: {
                  A: "錯誤：僅代入高度 5 m 算出 √(2 × 10 × 5) = 10 m/s。",
                  B: "錯誤：代入總高 20 m（滑到地面時）才得 √(400) = 20 m/s。",
                  C: "正確：高度差 15 m，v = √(2 × 10 × 15) = 10√3 m/s。",
                  D: "錯誤：誤將高度差 15 直接當作速率值。"
                }
              }
            },
            {
              id: "phys-p1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測核心・功能定理與摩擦力",
              stem: "質量 4 kg 的木塊以 10 m/s 的初速滑入一段粗糙水平面，滑行 25 m 後因動摩擦力作用而完全靜止。請問此木塊所受動摩擦力大小為多少牛頓？",
              options: [
                { label: "A", text: "4 N" },
                { label: "B", text: "16 N" },
                { label: "C", text: "20 N" },
                { label: "D", text: "8 N" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：木塊初動能 K₁ = (1/2)mv² = (1/2) × 4 × 10² = 200 J，末動能 K₂ = 0。",
                  "步驟 2：依功能定理，動摩擦力作負功等於動能變化：−f_k · d = 0 − 200。",
                  "步驟 3：解得 f_k = 200 / 25 = 8 N。"
                ],
                conceptBasis: "功能定理 W_net = ΔK（動摩擦力作負功消耗動能）。",
                optionAnalysis: {
                  A: "錯誤：多除以 2，算成 100 / 25 = 4 N。",
                  B: "錯誤：動能公式漏乘 1/2，算出 400 / 25 = 16 N。",
                  C: "錯誤：誤將質量與初速直接除以其他數值。",
                  D: "正確：初動能 200 J 除以滑行距離 25 m 得動摩擦力 8 N。"
                }
              }
            },
            {
              id: "phys-p1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・質能互換",
              stem: "某次核融合反應過程中發生了 2.0 × 10⁻⁶ kg 的質量虧損（已知光速 c = 3.0 × 10⁸ m/s）。請問此次反應所釋放的能量為多少焦耳？",
              options: [
                { label: "A", text: "1.8 × 10¹¹ J" },
                { label: "B", text: "6.0 × 10² J" },
                { label: "C", text: "9.0 × 10¹⁰ J" },
                { label: "D", text: "1.8 × 10¹⁴ J" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：套用愛因斯坦質能互換公式 ΔE = Δm · c²。",
                  "步驟 2：代入 Δm = 2.0 × 10⁻⁶ kg、c² = (3.0 × 10⁸)² = 9.0 × 10¹⁶ m²/s²。",
                  "步驟 3：相乘得 ΔE = 2.0 × 9.0 × 10¹⁰ = 1.8 × 10¹¹ J。"
                ],
                conceptBasis: "質能互換公式 ΔE = Δmc²（注意 c 須平方且質量單位須用 kg）。",
                optionAnalysis: {
                  A: "正確：(2.0 × 10⁻⁶) × (9.0 × 10¹⁶) = 1.8 × 10¹¹ J。",
                  B: "錯誤：忘記將光速 c 平方，算成 2×10⁻⁶ × 3×10⁸ = 600 J。",
                  C: "錯誤：漏乘係數 2，只算了 1.0 × 10⁻⁶ kg 的能量。",
                  D: "錯誤：將 kg 誤多乘了 1000 倍，次方多出 3 位。"
                }
              }
            },
            {
              id: "phys-p1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測精選・彈力位能與 F-x 圖",
              stem: "一條遵守虎克定律的輕彈簧，其力常數 k = 200 N/m。若將彈簧從自然長度拉長 0.1 m，再繼續從伸長量 0.1 m 拉長至 0.2 m，請問「第二段（0.1 m → 0.2 m）」外力需對彈簧作功多少焦耳？",
              options: [
                { label: "A", text: "1 J" },
                { label: "B", text: "4 J" },
                { label: "C", text: "3 J" },
                { label: "D", text: "2 J" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：彈力位能 U_s = (1/2)kx²。",
                  "步驟 2：伸長 0.1 m 時 U₁ = (1/2)(200)(0.1)² = 1 J；伸長 0.2 m 時 U₂ = (1/2)(200)(0.2)² = 4 J。",
                  "步驟 3：第二段作功 ΔW = U₂ − U₁ = 4 − 1 = 3 J。"
                ],
                conceptBasis: "彈力位能與形變量平方成正比：ΔW = (1/2)k(x₂² − x₁²)。",
                optionAnalysis: {
                  A: "錯誤：誤算成 (1/2)k(0.2 − 0.1)² = 1 J（忽略了 x₂² − x₁² ≠ (x₂ − x₁)²）。",
                  B: "錯誤：4 J 是從自然長度 0 拉至 0.2 m 的總作功。",
                  C: "正確：4 J − 1 J = 3 J。",
                  D: "錯誤：誤將彈力當作定值或線性比例推算。"
                }
              }
            },
            {
              id: "phys-p1-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "段考／分科進階・彈簧與摩擦力綜合",
              stem: "質量 2 kg 的滑塊靜置於光滑水平面上，壓縮一力常數 k = 400 N/m 的輕彈簧 0.2 m 後釋放。滑塊脫離彈簧後進入粗糙水平段（動摩擦係數 μ_k = 0.2，取 g = 10 m/s²），請問滑塊在粗糙水平段共滑行多少公尺才停下？",
              options: [
                { label: "A", text: "1 m" },
                { label: "B", text: "2 m" },
                { label: "C", text: "4 m" },
                { label: "D", text: "0.5 m" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：初始儲存的彈力位能 U_s = (1/2)kx² = (1/2)(400)(0.2)² = 8 J。",
                  "步驟 2：滑塊在粗糙面受動摩擦力 f_k = μ_k mg = 0.2 × 2 × 10 = 4 N。",
                  "步驟 3：全數彈力位能皆被動摩擦力消耗：f_k · d = U_s ⇒ 4d = 8 ⇒ d = 2 m。"
                ],
                conceptBasis: "能量轉換全歷程：彈力位能 → 動能 → 摩擦力熱能損耗。",
                optionAnalysis: {
                  A: "錯誤：彈力位能誤多除以 2 或摩擦力誤算成 8 N。",
                  B: "正確：U_s = 8 J、f_k = 4 N，故滑行距離 d = 8 / 4 = 2 m。",
                  C: "錯誤：彈力位能公式漏乘 1/2，算出 16 / 4 = 4 m。",
                  D: "錯誤：誤將動摩擦力倒置計算。"
                }
              }
            },
            {
              id: "phys-p1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "鉛直面圓周軌道過頂條件 [超綱延伸]",
              stem: "[超綱延伸] 一小球沿光滑軌道自靜止滑下後，進入半徑為 R 的鉛直光滑圓形內軌道。若要使小球恰能通過圓軌道最高點而不脫離軌道，則小球最初釋放點距離圓軌道最低點的最小鉛直高度 H 應為何？",
              options: [
                { label: "A", text: "2R" },
                { label: "B", text: "3R" },
                { label: "C", text: "1.5R" },
                { label: "D", text: "2.5R" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：恰過最高點時軌道正向力 N = 0，重力提供向心力：mg = mv_頂² / R ⇒ v_頂² = gR。",
                  "步驟 2：取最低點為重力位能零位面，由力學能守恆：mgH = mg(2R) + (1/2)mv_頂²。",
                  "步驟 3：代入 v_頂² = gR 得 mgH = 2mgR + 0.5mgR = 2.5mgR，故 H = 2.5R。"
                ],
                conceptBasis: "[超綱延伸] 鉛直面圓周運動最高點臨界速率 v_頂 = √(gR) 結合力學能守恆。",
                optionAnalysis: {
                  A: "錯誤：2R 僅等於最高點高度，抵達時速率為 0，無法維持圓周運動早就脫軌。",
                  B: "錯誤：高於實際所需臨界最小高度 2.5R。",
                  C: "錯誤：高度低於軌道直徑 2R，根本到不了最高點。",
                  D: "正確：2R 位能加上 0.5R 等效動能，最小釋放高度為 2.5R。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           p1-2-u2  Ch5 熱能、比熱與熱力學基礎
           ================================================================== */
        {
          id: "p1-2-u2",
          gradeId: "p1",
          gradeLabel: "高一",
          semesterId: "p1-2",
          semesterLabel: "一下",
          bookLabel: "必修物理",
          track: "必修",
          code: "Ch5",
          title: "熱能、比熱與熱力學基礎",
          subtitle: "焦耳熱功當量實驗、比熱與潛熱相變、熱傳遞三方式、熱力學第一與第二定律入門",
          examTags: ["學測必考", "比熱熱平衡", "相變潛熱", "熱力學定律"],
          summary:
            "透過焦耳熱功當量實驗確立「熱即能量」，熟練物質升降溫比熱計算與熔化／汽化潛熱曲線；比較傳導、對流、輻射三種熱傳播機制，並認識熱力學第一定律（能量守恆）與第二定律（熱過程方向性與熱機效率上限）。",
          lessons: {
            basic: {
              focus: "理解熱功當量（1 cal ≈ 4.186 J）、比熱與熱平衡計算，以及三種熱傳遞機制",
              keyPoints: [
                {
                  heading: "焦耳熱功當量實驗與比熱熱平衡",
                  content:
                    "焦耳以重錘下落帶動葉片攪動水中，證明力學功可定量轉換為熱能，且 1 卡（cal）≈ 4.186 焦耳（J）（常取 4.2 J）。物體溫度變化所吸收或放出的熱量為 Q = msΔT（s 為比熱）；在絕熱系統中兩物體混合達熱平衡時，高溫物體放熱等於低溫物體吸熱（Q_放 = Q_吸）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>1</mn><mspace width="0.2em"/><mtext>cal</mtext><mo>≈</mo><mn>4.186</mn><mspace width="0.2em"/><mtext>J</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Q</mi><mo>=</mo><mi>m</mi><mi>s</mi><mi>Δ</mi><mi>T</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>Q</mi><mtext>放</mtext></msub><mo>=</mo><msub><mi>Q</mi><mtext>吸</mtext></msub></mrow></math>',
                  svgCaption: "焦耳熱功當量實驗裝置：重錘減少的重力位能 2mgh 轉為水溫上升的熱能",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="焦耳熱功當量實驗裝置示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u2-b1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="172" y="102" width="136" height="106" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><line x1="240" y1="62" x2="240" y2="194" stroke="#334155" stroke-width="3"/><rect x="206" y="142" width="68" height="10" rx="2" fill="#64748b"/><rect x="206" y="168" width="68" height="10" rx="2" fill="#64748b"/><circle cx="110" cy="72" r="12" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/><circle cx="370" cy="72" r="12" fill="#cbd5e1" stroke="#334155" stroke-width="1.8"/><line x1="110" y1="60" x2="240" y2="68" stroke="#475569" stroke-width="1.6"/><line x1="370" y1="60" x2="240" y2="68" stroke="#475569" stroke-width="1.6"/><line x1="98" y1="72" x2="98" y2="146" stroke="#475569" stroke-width="1.6"/><line x1="382" y1="72" x2="382" y2="146" stroke="#475569" stroke-width="1.6"/><rect x="80" y="146" width="36" height="34" rx="4" fill="#ef4444" stroke="#991b1b"/><rect x="364" y="146" width="36" height="34" rx="4" fill="#ef4444" stroke="#991b1b"/><line x1="98" y1="184" x2="98" y2="210" stroke="#e11d48" stroke-width="2" marker-end="url(#phys-p1-2-u2-b1-red)"/><line x1="382" y1="184" x2="382" y2="210" stroke="#e11d48" stroke-width="2" marker-end="url(#phys-p1-2-u2-b1-red)"/><rect x="284" y="68" width="8" height="72" rx="3" fill="#ffffff" stroke="#dc2626" stroke-width="1.4"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">焦耳熱功當量實驗：力學功 W → 熱能 Q（1 cal ≈ 4.186 J）</text><text x="98" y="167" font-weight="700" fill="#ffffff">m</text><text x="382" y="167" font-weight="700" fill="#ffffff">m</text><text x="64" y="198" font-weight="700" fill="#be123c">下降 h</text><text x="418" y="198" font-weight="700" fill="#be123c">下降 h</text><text x="322" y="88" font-weight="700" fill="#dc2626">溫度計 ΔT</text><text x="240" y="124" font-weight="700" fill="#1e3a8a">絕熱水槽＋攪拌葉片</text><text x="240" y="236" font-weight="700" fill="#0f766e">2mgh ＝ J · (M水 s水 ΔT) → 確立「熱是一種能量」</text></g></svg>'
                },
                {
                  heading: "熱傳遞的三種方式：傳導、對流、輻射",
                  content:
                    "熱能自發由高溫傳向低溫有三種機制：①傳導：透過物質分子振動與自由電子碰撞傳遞（金屬自由電子多，導熱最快）；②對流：流體（液體、氣體）因受熱密度變小上升、冷流體下降循環傳熱；③輻射：以電磁波（主要為紅外線）傳遞熱能，不需介質（太陽熱能傳至地球的唯一方式）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>保溫瓶防熱散失</mtext><mo>：</mo><mtext>真空夾層</mtext><mo>(</mo><mtext>阻傳導與對流</mtext><mo>)</mo><mo>+</mo><mtext>鍍銀內壁</mtext><mo>(</mo><mtext>反射熱輻射</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "傳導、對流、輻射三種熱傳播機制與介質需求比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="熱傳導對流與輻射比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u2-b2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="136" height="190" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/><rect x="172" y="44" width="136" height="190" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><rect x="324" y="44" width="136" height="190" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.4"/><rect x="38" y="114" width="100" height="20" rx="4" fill="#fb923c" stroke="#c2410c"/><line x1="48" y1="100" x2="128" y2="100" stroke="#e11d48" stroke-width="2.2" marker-end="url(#phys-p1-2-u2-b2-red)"/><path d="M214,154 C214,104 266,104 266,154" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#phys-p1-2-u2-b2-red)"/><path d="M266,160 C266,186 214,186 214,160" fill="none" stroke="#2563eb" stroke-width="2.2"/><circle cx="354" cy="126" r="16" fill="#f59e0b"/><path d="M376,116 Q390,108 404,116 T432,116" fill="none" stroke="#7c3aed" stroke-width="2"/><path d="M376,136 Q390,128 404,136 T432,136" fill="none" stroke="#7c3aed" stroke-width="2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">熱傳遞三大機制：傳導、對流、輻射</text><text x="88" y="68" font-size="12" font-weight="700" fill="#c2410c">熱傳導</text><text x="88" y="160" fill="#334155">主要發生於固體</text><text x="88" y="178" fill="#475569">自由電子碰撞傳熱</text><text x="88" y="206" font-weight="700" fill="#c2410c">需介質（金屬最快）</text><text x="240" y="68" font-size="12" font-weight="700" fill="#1d4ed8">熱對流</text><text x="240" y="144" font-size="10" fill="#be123c">熱升冷降</text><text x="240" y="206" font-weight="700" fill="#1d4ed8">需流體（液／氣體）</text><text x="392" y="68" font-size="12" font-weight="700" fill="#6d28d9">熱輻射</text><text x="392" y="166" fill="#334155">電磁波（紅外線）</text><text x="392" y="184" fill="#475569">深色粗糙易吸易放</text><text x="392" y="206" font-weight="700" fill="#6d28d9">不需介質（真空可）</text></g></svg>'
                }
              ],
              quickCheck:
                "水的比熱（1 cal/g·°C = 4200 J/kg·°C）在常見物質中極大，因此沿海地區日夜溫差較內陸小。"
            },
            standard: {
              focus: "掌握相變潛熱加熱曲線計算，以及熱力學第一定律與第二定律核心概念",
              keyPoints: [
                {
                  heading: "物質相變與潛熱（熔化熱、汽化熱）",
                  content:
                    "純物質在熔點或沸點進行相變時，雖然持續吸收熱量，但「溫度維持恆定」，所吸收的熱量稱為潛熱（Q = mL），全部用於克服分子間束縛力、增加分子「位能」（而非平均動能）。水的熔化熱約 80 cal/g，汽化熱高達 540 cal/g，故 100°C 水蒸氣燙傷比 100°C 沸水嚴重得多。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>Q</mi><mtext>相變</mtext></msub><mo>=</mo><mi>m</mi><mi>L</mi><mspace width="0.8em"/><mo>(</mo><mtext>水</mtext><mo>：</mo><msub><mi>L</mi><mi>f</mi></msub><mo>=</mo><mn>80</mn><mspace width="0.2em"/><mtext>cal/g</mtext><mo>,</mo><mspace width="0.4em"/><msub><mi>L</mi><mi>v</mi></msub><mo>=</mo><mn>540</mn><mspace width="0.2em"/><mtext>cal/g</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "1 大氣壓下冰 → 水 → 水蒸氣加熱曲線：水平段溫度不變（吸收潛熱）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冰水蒸氣相變加熱曲線與潛熱圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="64" y1="208" x2="440" y2="208" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u2-s1-arr)"/><line x1="64" y1="216" x2="64" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u2-s1-arr)"/><polyline points="64,196 106,166 176,166 254,96 392,96 428,62" fill="none" stroke="#2563eb" stroke-width="2.8" stroke-linejoin="round"/><line x1="64" y1="166" x2="106" y2="166" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="64" y1="96" x2="254" y2="96" stroke="#94a3b8" stroke-dasharray="3 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">水的加熱曲線（T-Q 圖）：斜線段看比熱，水平段看潛熱</text><text x="54" y="48" text-anchor="end" font-weight="700" fill="#334155">T(°C)</text><text x="444" y="212" text-anchor="start" font-weight="700" fill="#334155">Q</text><text x="56" y="170" text-anchor="end" fill="#334155">0</text><text x="56" y="100" text-anchor="end" fill="#334155">100</text><text x="90" y="194" fill="#1d4ed8">冰升溫</text><text x="142" y="154" font-weight="700" fill="#be123c">熔化 Lf=80</text><text x="142" y="182" font-size="9.5" fill="#475569">冰水共存</text><text x="224" y="142" font-weight="700" fill="#0f766e">水升溫 (s=1)</text><text x="322" y="84" font-weight="700" fill="#be123c">汽化 Lv = 540 cal/g</text><text x="322" y="112" font-size="9.5" fill="#475569">水與蒸氣共存（水平段最長）</text><text x="418" y="54" fill="#1d4ed8">蒸氣</text><text x="240" y="242" fill="#475569">斜率 = 1/(ms)：比熱越小斜率越陡；相變水平段溫度不變，分子位能增加</text></g></svg>'
                },
                {
                  heading: "熱力學第一定律與第二定律入門",
                  content:
                    "熱力學第一定律即熱過程的能量守恆：系統內能變化 ΔU = Q − W（吸收熱量 Q 減去系統對外作功 W）。熱力學第二定律揭示自然過程的方向性（不可逆性）：熱能無法自發地由低溫物體流向高溫物體；熱機也無法將吸收的熱能 100% 全部轉換為機械功（必然伴隨廢熱排出，效率 η < 100%）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mi>U</mi><mo>=</mo><mi>Q</mi><mo>−</mo><mi>W</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>η</mi><mo>=</mo><mfrac><mi>W</mi><msub><mi>Q</mi><mi>H</mi></msub></mfrac><mo>=</mo><mn>1</mn><mo>−</mo><mfrac><msub><mi>Q</mi><mi>C</mi></msub><msub><mi>Q</mi><mi>H</mi></msub></mfrac><mo>&lt;</mo><mn>1</mn></mrow></math>',
                  svgCaption: "熱機循環能量流向圖：從高溫熱庫吸熱 Q_H，對外作功 W，必排廢熱 Q_C 至低溫熱庫",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="熱機循環與熱力學第二定律示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u2-s2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="phys-p1-2-u2-s2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="phys-p1-2-u2-s2-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="116" y="44" width="168" height="36" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><circle cx="200" cy="134" r="30" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/><rect x="116" y="188" width="168" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><line x1="200" y1="80" x2="200" y2="100" stroke="#e11d48" stroke-width="3" marker-end="url(#phys-p1-2-u2-s2-red)"/><line x1="200" y1="164" x2="200" y2="184" stroke="#2563eb" stroke-width="3" marker-end="url(#phys-p1-2-u2-s2-blue)"/><line x1="230" y1="134" x2="316" y2="134" stroke="#059669" stroke-width="3" marker-end="url(#phys-p1-2-u2-s2-green)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">熱機模型：第一定律（守恆）與第二定律（必排廢熱）</text><text x="200" y="66" font-weight="700" fill="#b91c1c">高溫熱庫 TH</text><text x="200" y="138" font-weight="700" fill="#a16207">熱機</text><text x="200" y="210" font-weight="700" fill="#1d4ed8">低溫熱庫 TC</text><text x="166" y="94" font-weight="700" fill="#be123c">吸熱 QH</text><text x="166" y="178" font-weight="700" fill="#1d4ed8">廢熱 QC</text><text x="382" y="128" font-weight="700" fill="#047857">對外作功 W</text><text x="382" y="148" font-size="10.5" fill="#334155">W = QH − QC</text><text x="240" y="244" font-size="10.5" fill="#475569">第二定律禁止「100% 吸熱轉功（QC=0）」的第二類永動機</text></g></svg>'
                }
              ],
              quickCheck:
                "冷氣機與電冰箱是把熱從低溫移到高溫，這並不違反熱力學第二定律，因為必須消耗「外界電功」驅動！"
            },
            advanced: {
              focus: "氣體分子動能與絕對溫度關係，以及 [超綱延伸] 卡諾熱機最高理論效率上限",
              keyPoints: [
                {
                  heading: "絕對溫標與分子平均動能（微觀熱學）",
                  content:
                    "微觀上，溫度反映物質分子無規則熱運動的劇烈程度。理想氣體分子的平均移動動能與絕對溫度 T（克耳文 K = °C + 273.15）成正比：K_avg = (3/2)k_B T。當 T 趨近絕對零度 0 K（−273.15°C）時，古典分子熱運動趨於停止，故絕對溫度不可能為負值。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>(</mo><mtext>K</mtext><mo>)</mo><mo>=</mo><mi>t</mi><mo>(</mo><mo>°</mo><mtext>C</mtext><mo>)</mo><mo>+</mo><mn>273.15</mn><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mover><mi>E</mi><mo>‾</mo></mover><mi>k</mi></msub><mo>=</mo><mfrac><mn>3</mn><mn>2</mn></mfrac><msub><mi>k</mi><mi>B</mi></msub><mi>T</mi></mrow></math>',
                  svgCaption: "攝氏溫標與克耳文絕對溫標對照及理想氣體分子平均動能正比線",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="絕對溫標與分子平均動能關係圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="66" y1="196" x2="432" y2="196" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u2-a1-arr)"/><line x1="92" y1="208" x2="92" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u2-a1-arr)"/><line x1="92" y1="196" x2="404" y2="68" stroke="#2563eb" stroke-width="2.6"/><circle cx="92" cy="196" r="4.5" fill="#e11d48"/><circle cx="272" cy="122" r="4.5" fill="#0d9488"/><circle cx="338" cy="95" r="4.5" fill="#2563eb"/><line x1="272" y1="122" x2="272" y2="196" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="338" y1="95" x2="338" y2="196" stroke="#94a3b8" stroke-dasharray="3 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">微觀溫度意義：理想氣體分子平均動能 Ek ∝ T(K)</text><text x="82" y="52" text-anchor="end" font-weight="700" fill="#334155">Ek</text><text x="436" y="200" text-anchor="start" font-weight="700" fill="#334155">T(K)</text><text x="92" y="218" font-weight="700" fill="#be123c">0 K (−273°C)</text><text x="272" y="218" font-weight="700" fill="#0f766e">273 K (0°C)</text><text x="348" y="218" font-weight="700" fill="#1d4ed8">373 K (100°C)</text><text x="258" y="96" font-weight="700" fill="#1d4ed8">Ek = (3/2) kB T</text><text x="240" y="244" fill="#475569">同溫下不同氣體（如 H₂ 與 O₂）分子平均動能相同，但較輕分子平均速率較快</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 卡諾熱機與熱機最高理論效率",
                  isExtended: true,
                  content:
                    "[超綱延伸] 法國物理學家卡諾證明：在絕對溫度為 T_H 的高溫熱庫與 T_C 的低溫熱庫之間運作的所有熱機，以理想可逆「卡諾熱機」效率最高，其理論上限為 η_max = 1 − (T_C / T_H)。計算時溫度「必須」換算為絕對溫度 K！欲提高效率須提高 T_H 或降低 T_C。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>η</mi><mtext>Carnot</mtext></msub><mo>=</mo><mn>1</mn><mo>−</mo><mfrac><msub><mi>T</mi><mi>C</mi></msub><msub><mi>T</mi><mi>H</mi></msub></mfrac><mspace width="0.8em"/><mo>(</mo><msub><mi>T</mi><mi>H</mi></msub><mo>,</mo><mspace width="0.2em"/><msub><mi>T</mi><mi>C</mi></msub><mspace width="0.2em"/><mtext>必用克耳文 K</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 卡諾熱機理論效率上限 η = 1 − T_C/T_H 數值範例對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="卡諾熱機最高理論效率比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="54" width="194" height="156" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="252" y="54" width="194" height="156" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/><rect x="58" y="138" width="146" height="22" rx="4" fill="#cbd5e1"/><rect x="58" y="138" width="73" height="22" rx="4" fill="#2563eb"/><rect x="276" y="138" width="146" height="22" rx="4" fill="#cbd5e1"/><rect x="276" y="138" width="97" height="22" rx="4" fill="#0d9488"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 卡諾效率上限 ηmax ＝ 1 − (TC / TH)</text><text x="131" y="76" font-size="11.5" font-weight="700" fill="#1d4ed8">案例一：327°C → 27°C</text><text x="131" y="98" fill="#334155">TH = 600 K, TC = 300 K</text><text x="131" y="118" font-weight="700" fill="#1d4ed8">ηmax = 1 − 300/600 = 50%</text><text x="131" y="184" fill="#475569">最多一半熱能可轉為有用功</text><text x="349" y="76" font-size="11.5" font-weight="700" fill="#0f766e">案例二：627°C → 27°C</text><text x="349" y="98" fill="#334155">TH = 900 K, TC = 300 K</text><text x="349" y="118" font-weight="700" fill="#0f766e">ηmax = 1 − 300/900 = 66.7%</text><text x="349" y="184" fill="#475569">提高高溫熱庫可提升理論效率</text><text x="240" y="238" fill="#be123c">致命陷阱：絕不可直接用攝氏溫度相除（如 27/327），必先加 273 轉為 K！</text></g></svg>'
                }
              ],
              quickCheck:
                "27°C 是 300 K，327°C 是 600 K；分子平均動能變為 2 倍時，是絕對溫度 K 變 2 倍，不是攝氏溫度變 2 倍！"
            }
          },
          confusions: [
            {
              title: "溫度、內能與熱量的概念區分",
              compareTable: {
                headers: ["物理量", "物理意義", "常見錯誤說法"],
                rows: [
                  ["溫度（T）", "分子平均移動動能的量度（狀態量）", "誤以為溫度高就一定含熱量多"],
                  ["內能（U）", "系統所有分子的動能＋分子間位能總和（狀態量）", "忽略冰融化時溫度不變但內能增加"],
                  ["熱量（Q）", "因溫差而「轉移過程」中傳遞的能量（過程量）", "物理上不可說「物體含有多少熱量」，應說「內能」"]
                ]
              },
              trapAlert:
                "0°C 的 1 kg 水與 0°C 的 1 kg 冰溫度相同（平均分子動能相同），但水的內能比冰多出 80 kcal 的熔化潛熱！"
            },
            {
              title: "熱機效率上限與冷氣／冰箱是否違反第二定律",
              compareTable: {
                headers: ["常見迷思", "正確熱力學觀念", "核心理由"],
                rows: [
                  ["只要消除摩擦，熱機效率就能達 100%", "錯誤！即使無摩擦，效率仍受卡諾上限 1 − T_C/T_H 限制", "熱力學第二定律要求必排部分廢熱至低溫熱庫"],
                  ["冰箱把熱從低溫搬到高溫違反第二定律", "沒有違反！第二定律禁止的是「自發（不耗功）」逆流", "冰箱壓縮機消耗電功，總熵仍增加"]
                ]
              },
              trapAlert:
                "在密閉絕熱房間內將電冰箱門打開運轉，室溫不會下降反而會「上升」，因為壓縮機消耗的電能全數轉為熱能留在室內！"
            }
          ],
          questions: [
            {
              id: "phys-p1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・比熱與熱平衡",
              stem: "在絕熱容器中，將 200 g、溫度 80°C 的熱水與 300 g、溫度 30°C 的冷水充分混合（不計容器吸熱與熱散失）。請問達成熱平衡時的末溫為幾度？",
              options: [
                { label: "A", text: "50°C" },
                { label: "B", text: "55°C" },
                { label: "C", text: "45°C" },
                { label: "D", text: "60°C" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：設平衡末溫為 T，水比熱相同可消去，由 Q_放 = Q_吸 得 200 × (80 − T) = 300 × (T − 30)。",
                  "步驟 2：兩側同除以 100：2(80 − T) = 3(T − 30) ⇒ 160 − 2T = 3T − 90。",
                  "步驟 3：移項得 5T = 250 ⇒ T = 50°C。"
                ],
                conceptBasis: "絕熱系統熱平衡方程式 Q_放 = Q_吸。",
                optionAnalysis: {
                  A: "正確：加權平均 (200×80 + 300×30) / 500 = 25000 / 500 = 50°C。",
                  B: "錯誤：忽略質量不同，誤取算術平均 (80 + 30) / 2 = 55°C。",
                  C: "錯誤：計算移項或比例有誤。",
                  D: "錯誤：將冷熱水質量權重對調，算成 (300×80 + 200×30)/500 = 60°C。"
                }
              }
            },
            {
              id: "phys-p1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・熱傳遞三方式",
              stem: "關於真空保溫瓶的設計原理與熱傳遞方式，下列敘述何者正確？",
              options: [
                { label: "A", text: "雙層玻璃間抽成真空，主要目的是阻絕熱輻射" },
                { label: "B", text: "瓶壁內側鍍銀如鏡面，主要是為了反射電磁波以減少熱輻射散失" },
                { label: "C", text: "太陽的熱能主要是透過太空中的氣體對流傳遞到地球" },
                { label: "D", text: "金屬鍋柄容易燙手，主要是因為金屬內部發生強烈熱對流" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：真空夾層缺乏物質介質，故可有效阻斷「傳導」與「對流」，但無法阻擋電磁波形式的熱輻射。",
                  "步驟 2：鍍銀光滑亮面反射率高、發射率低，專門用來減少熱輻射散失。",
                  "步驟 3：太陽熱能經真空以熱輻射傳達地球；金屬導熱屬熱傳導。"
                ],
                conceptBasis: "傳導、對流、輻射的介質需求與生活隔熱應用。",
                optionAnalysis: {
                  A: "錯誤：真空無法阻擋熱輻射，其目的是阻斷傳導與對流。",
                  B: "正確：光滑鍍銀面可有效反射紅外線熱輻射。",
                  C: "錯誤：外太空近乎真空無流體對流，太陽熱能以熱輻射傳至地球。",
                  D: "錯誤：固體金屬內部導熱機制為自由電子與晶格振動的熱傳導。"
                }
              }
            },
            {
              id: "phys-p1-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測精選・熱功當量與能量轉換",
              stem: "一條高度 84 m 的瀑布，水自頂端落下撞擊底部水潭（取 g = 10 m/s²，水的比熱 s = 4200 J/(kg·°C)）。假設水落下的重力位能全部轉化為水自身的熱能，則瀑布底端水溫比頂端升高多少 °C？",
              options: [
                { label: "A", text: "0.02°C" },
                { label: "B", text: "2.0°C" },
                { label: "C", text: "0.2°C" },
                { label: "D", text: "0.4°C" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：重力位能全轉為熱能：mgh = msΔT，消去質量 m 得 ΔT = gh / s。",
                  "步驟 2：代入 g = 10 m/s²、h = 84 m、s = 4200 J/(kg·°C)。",
                  "步驟 3：ΔT = (10 × 84) / 4200 = 840 / 4200 = 0.2°C。"
                ],
                conceptBasis: "熱功當量能量轉換 mgh = msΔT（注意 SI 單位統一用 J 與 kg）。",
                optionAnalysis: {
                  A: "錯誤：小數點多移一位，算成 0.02°C。",
                  B: "錯誤：忘記除以 10 或單位換算差 10 倍。",
                  C: "正確：840 / 4200 = 0.2°C。",
                  D: "錯誤：計算錯誤多乘了 2 倍。"
                }
              }
            },
            {
              id: "phys-p1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測核心・相變潛熱計算",
              stem: "欲將 50 g、溫度 0°C 的冰塊完全熔化並加熱成為 20°C 的水，已知冰的熔化熱 L_f = 80 cal/g、水的比熱 s = 1 cal/(g·°C)。此過程總共需要吸收多少卡路里（cal）的熱量？",
              options: [
                { label: "A", text: "1000 cal" },
                { label: "B", text: "4000 cal" },
                { label: "C", text: "4100 cal" },
                { label: "D", text: "5000 cal" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：0°C 冰完全熔化為 0°C 水所需熔化潛熱：Q₁ = m L_f = 50 × 80 = 4000 cal。",
                  "步驟 2：0°C 水升溫至 20°C 水所需熱量：Q₂ = m s ΔT = 50 × 1 × (20 − 0) = 1000 cal。",
                  "步驟 3：總吸熱 Q = Q₁ + Q₂ = 4000 + 1000 = 5000 cal。"
                ],
                conceptBasis: "跨相變加熱須分段計算：潛熱（mL）＋ 升溫顯熱（msΔT）。",
                optionAnalysis: {
                  A: "錯誤：漏算冰熔化的潛熱 4000 cal，只算了水升溫的 1000 cal。",
                  B: "錯誤：只算了冰熔化為 0°C 水的潛熱，漏算升溫至 20°C。",
                  C: "錯誤：誤將熔化熱與溫差直接相加未乘質量。",
                  D: "正確：4000 cal + 1000 cal = 5000 cal。"
                }
              }
            },
            {
              id: "phys-p1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・熱力學第一與第二定律",
              stem: "關於熱力學第一定律與第二定律的物理意義，下列敘述何者正確？",
              options: [
                { label: "A", text: "某熱機每循環從高溫熱庫吸熱 500 J、排廢熱 300 J，其熱效率為 40%" },
                { label: "B", text: "只要氣缸潤滑完美無摩擦，熱機就能將吸收的熱能 100% 轉為機械功" },
                { label: "C", text: "在密閉絕熱房間內打開冰箱門運轉一段時間，室內平均溫度會逐漸降低" },
                { label: "D", text: "氣體吸收 200 J 熱量同時對外作功 80 J，其內能增加 280 J" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：熱機對外作功 W = Q_H − Q_C = 500 − 300 = 200 J，效率 η = W / Q_H = 200 / 500 = 40%。",
                  "步驟 2：依第二定律，熱機效率必小於 100%；冰箱在絕熱房間消耗電功會使室溫升高。",
                  "步驟 3：第一定律 ΔU = Q − W = 200 − 80 = +120 J（非 280 J）。"
                ],
                conceptBasis: "熱力學第一定律 ΔU = Q − W 與第二定律熱機效率 η = (Q_H − Q_C)/Q_H。",
                optionAnalysis: {
                  A: "正確：作功 200 J，效率 200 / 500 = 40%。",
                  B: "錯誤：違反熱力學第二定律，熱機即使無摩擦也必排廢熱。",
                  C: "錯誤：壓縮機消耗電能最終全轉為熱能，絕熱房間溫度反而上升。",
                  D: "錯誤：對外作功應扣除而非相加，內能增加應為 200 − 80 = 120 J。"
                }
              }
            },
            {
              id: "phys-p1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測精選・分子平均動能與絕對溫度",
              stem: "一密閉鋼瓶內裝有氦氣與氧氣的混合理想氣體，且兩氣體已達熱平衡（溫度皆為 27°C）。關於瓶內氦分子與氧分子的比較，下列何者正確？",
              options: [
                { label: "A", text: "氧分子質量較大，故氧分子的平均移動動能大於氦分子" },
                { label: "B", text: "兩者溫度相同，故氦分子與氧分子的平均移動動能相等" },
                { label: "C", text: "若溫度由 27°C 升高至 54°C，分子平均移動動能變為原來的 2 倍" },
                { label: "D", text: "兩者平均動能相等，故氦分子與氧分子的平均速率亦相等" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：理想氣體分子平均移動動能 E_k = (3/2)k_B T，僅與絕對溫度 T 有關，與氣體種類或質量無關。",
                  "步驟 2：27°C = 300 K，54°C = 327 K，絕對溫度僅變為 327/300 倍，並非 2 倍。",
                  "步驟 3：平均動能 (1/2)mv² 相同時，質量較輕的氦分子平均速率較快。"
                ],
                conceptBasis: "微觀氣體動力論 E_k = (3/2)k_B T 與絕對溫標 K = °C + 273。",
                optionAnalysis: {
                  A: "錯誤：平均移動動能只取決於溫度，與分子質量無關。",
                  B: "正確：熱平衡即溫度相同，故兩種氣體分子平均移動動能相等。",
                  C: "錯誤：需用絕對溫度 K 比較，327 K / 300 K = 1.09 倍，非 2 倍。",
                  D: "錯誤：動能相同時質量較小的氦分子速率較大。"
                }
              }
            },
            {
              id: "phys-p1-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "段考進階・冰水混合未完全熔化陷阱",
              stem: "在絕熱杯中將 100 g、溫度 0°C 的冰塊投入 100 g、溫度 60°C 的熱水中（冰熔化熱 80 cal/g，水比熱 1 cal/(g·°C)）。請問達成熱平衡時，杯中最終狀態為何？",
              options: [
                { label: "A", text: "全為液態水，溫度 10°C" },
                { label: "B", text: "全為液態水，溫度 0°C" },
                { label: "C", text: "冰水共存，溫度 0°C，剩餘未熔冰塊 25 g" },
                { label: "D", text: "冰水共存，溫度 0°C，剩餘未熔冰塊 75 g" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：先檢驗 100 g 熱水從 60°C 降至 0°C 最多能釋放的熱量：Q_放,max = 100 × 1 × 60 = 6000 cal。",
                  "步驟 2：100 g 冰完全熔化需吸熱 Q_熔 = 100 × 80 = 8000 cal ＞ 6000 cal，故冰無法全部熔化，末溫必為 0°C！",
                  "步驟 3：實際熔化冰質量 m_熔 = 6000 / 80 = 75 g，剩餘未熔冰塊為 100 − 75 = 25 g。"
                ],
                conceptBasis: "含相變熱平衡必先「檢驗最大放熱是否足以完全熔化」。",
                optionAnalysis: {
                  A: "錯誤：未先檢驗熱量是否足夠熔冰，直接誤套純水混合公式。",
                  B: "錯誤：熱水最多釋放 6000 cal，不足 8000 cal，無法使冰完全熔化。",
                  C: "正確：6000 cal 僅能熔化 75 g 冰，故剩餘 25 g 冰且維持 0°C 冰水共存。",
                  D: "錯誤：把「已熔化的 75 g」誤當成「剩餘未熔冰塊」。"
                }
              }
            },
            {
              id: "phys-p1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "卡諾熱機最高效率 [超綱延伸]",
              stem: "[超綱延伸] 某火力發電廠鍋爐蒸汽溫度為 327°C，冷卻水溫度為 27°C。依據熱力學第二定律與卡諾循環理論，此發電廠熱機所能達到的最高理論效率上限為何？",
              options: [
                { label: "A", text: "91.7%" },
                { label: "B", text: "40%" },
                { label: "C", text: "60%" },
                { label: "D", text: "50%" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：先將攝氏溫度轉換為絕對溫度（K）：T_H = 327 + 273 = 600 K，T_C = 27 + 273 = 300 K。",
                  "步驟 2：代入卡諾最高理論效率公式 η_max = 1 − (T_C / T_H)。",
                  "步驟 3：η_max = 1 − (300 / 600) = 1 − 0.5 = 0.5 = 50%。"
                ],
                conceptBasis: "[超綱延伸] 卡諾效率上限 η_max = 1 − T_C/T_H（必須使用克耳文絕對溫度）。",
                optionAnalysis: {
                  A: "錯誤：直接拿攝氏溫度相除 1 − 27/327 ≈ 91.7%，忘記轉換成絕對溫度 K。",
                  B: "錯誤：溫差與絕對溫度計算有誤。",
                  C: "錯誤：誤算比例導致高估理論效率上限。",
                  D: "正確：1 − 300/600 = 50%。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           p1-2-u3  Ch6 量子現象與光電效應
           ================================================================== */
        {
          id: "p1-2-u3",
          gradeId: "p1",
          gradeLabel: "高一",
          semesterId: "p1-2",
          semesterLabel: "一下",
          bookLabel: "必修物理",
          track: "必修",
          code: "Ch6",
          title: "量子現象與光電效應",
          subtitle: "普朗克量子論與光子能量、光電效應與愛因斯坦光電方程式、物質波、波耳氫原子能階與光譜",
          examTags: ["學測必考", "光電效應", "波粒二象性", "原子光譜"],
          summary:
            "走進二十世紀近代物理革命：從普朗克能量量子化與愛因斯坦光量子說解釋光電效應，延伸至德布羅意物質波確立波粒二象性，並以波耳氫原子能階模型揭開原子不連續明線光譜的奧秘。",
          lessons: {
            basic: {
              focus: "認識光子能量公式 E = hf = hc/λ，以及光電效應四大實驗特徵",
              keyPoints: [
                {
                  heading: "普朗克量子論與光子能量",
                  content:
                    "1900 年普朗克為解釋黑體輻射提出能量不連續的「量子化」假說；1905 年愛因斯坦進一步提出光由一份份「光子」組成，單一光子能量與頻率 f 成正比、與波長 λ 成反比：E = hf = hc/λ（普朗克常數 h ≈ 6.63 × 10⁻³⁴ J·s；實用換算 hc ≈ 1240 eV·nm）。光強度（亮度）代表單位時間的光子數目，而非單一光子能量。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>E</mi><mo>=</mo><mi>h</mi><mi>f</mi><mo>=</mo><mfrac><mrow><mi>h</mi><mi>c</mi></mrow><mi>λ</mi></mfrac><mo>≈</mo><mfrac><mrow><mn>1240</mn><mspace width="0.2em"/><mtext>eV·nm</mtext></mrow><mrow><mi>λ</mi><mo>(</mo><mtext>nm</mtext><mo>)</mo></mrow></mfrac></mrow></math>',
                  svgCaption: "單一光子能量由頻率（顏色）決定，光強度決定單位時間光子數目",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光子能量與光強度差異示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="190" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/><rect x="248" y="44" width="212" height="190" rx="8" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.5"/><circle cx="64" cy="116" r="10" fill="#ef4444"/><circle cx="96" cy="116" r="10" fill="#ef4444"/><circle cx="128" cy="116" r="10" fill="#ef4444"/><circle cx="160" cy="116" r="10" fill="#ef4444"/><circle cx="192" cy="116" r="10" fill="#ef4444"/><circle cx="80" cy="144" r="10" fill="#ef4444"/><circle cx="112" cy="144" r="10" fill="#ef4444"/><circle cx="144" cy="144" r="10" fill="#ef4444"/><circle cx="176" cy="144" r="10" fill="#ef4444"/><circle cx="318" cy="130" r="14" fill="#7c3aed"/><circle cx="390" cy="130" r="14" fill="#7c3aed"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">光量子觀點：強紅光 vs. 弱紫光</text><text x="126" y="68" font-size="11.5" font-weight="700" fill="#be123c">高強度紅光（λ ≈ 620 nm）</text><text x="126" y="88" fill="#334155">單光子能量小：E ≈ 2.0 eV</text><text x="126" y="180" fill="#475569">光子數目極多（亮度高）</text><text x="126" y="202" font-weight="700" fill="#be123c">若 f &lt; f₀，再亮也打不出電子！</text><text x="354" y="68" font-size="11.5" font-weight="700" fill="#6d28d9">低強度紫光（λ ≈ 400 nm）</text><text x="354" y="88" fill="#334155">單光子能量大：E ≈ 3.1 eV</text><text x="354" y="180" fill="#475569">光子數目較少（亮度低）</text><text x="354" y="202" font-weight="700" fill="#6d28d9">只要 f &gt; f₀，立刻打出光電子！</text><text x="240" y="246" fill="#475569">1 eV（電子伏特）＝ 1.6 × 10⁻¹⁹ J；單一電子一次只吸收一顆光子</text></g></svg>'
                },
                {
                  heading: "光電效應實驗與愛因斯坦光電方程式",
                  content:
                    "光照射金屬表面逸出電子的現象稱為光電效應。實驗關鍵：①必須滿足入射光頻率 f ＞ 底限頻率 f₀（與光強無關）才能立刻逸出電子；②逸出光電子的「最大動能 K_max」僅隨頻率 f 線性增加（K_max = hf − W，W = hf₀ 為金屬功函數），與光強無關；③當 f ＞ f₀ 時，增加光強僅增加每秒逸出的「光電子數目（光電流）」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>K</mi><mi>max</mi></msub><mo>=</mo><mi>h</mi><mi>f</mi><mo>−</mo><mi>W</mi><mo>=</mo><mi>h</mi><mo>(</mo><mi>f</mi><mo>−</mo><msub><mi>f</mi><mn>0</mn></msub><mo>)</mo></mrow></math>',
                  svgCaption: "不同金屬之光電子最大動能 K_max 對入射光頻率 f 關係圖（斜率皆為普朗克常數 h）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光電效應最大動能對頻率關係圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="68" y1="168" x2="432" y2="168" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u3-b2-arr)"/><line x1="96" y1="234" x2="96" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u3-b2-arr)"/><line x1="96" y1="210" x2="176" y2="168" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="176" y1="168" x2="366" y2="68" stroke="#2563eb" stroke-width="2.6"/><line x1="96" y1="230" x2="214" y2="168" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="214" y1="168" x2="404" y2="68" stroke="#0d9488" stroke-width="2.6"/><circle cx="176" cy="168" r="4" fill="#2563eb"/><circle cx="214" cy="168" r="4" fill="#0d9488"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">Kmax − f 圖：平行斜直線，斜率恆為普朗克常數 h</text><text x="86" y="48" text-anchor="end" font-weight="700" fill="#334155">Kmax</text><text x="436" y="172" text-anchor="start" font-weight="700" fill="#334155">f</text><text x="176" y="186" font-weight="700" fill="#1d4ed8">f₀(甲)</text><text x="228" y="186" font-weight="700" fill="#0f766e">f₀(乙)</text><text x="86" y="212" text-anchor="end" font-size="10" fill="#1d4ed8">−W甲</text><text x="86" y="232" text-anchor="end" font-size="10" fill="#0f766e">−W乙</text><text x="278" y="88" font-weight="700" fill="#1d4ed8">金屬甲（斜率=h）</text><text x="372" y="114" font-weight="700" fill="#0f766e">金屬乙（斜率=h）</text><text x="280" y="236" fill="#475569">縱軸截距 ＝ −W（功函數）；橫軸截距 ＝ f₀（底限頻率）</text></g></svg>'
                }
              ],
              quickCheck:
                "不同金屬的 K_max-f 圖線彼此「平行」（斜率都是普朗克常數 h），但功函數 W 與底限頻率 f₀ 各不相同。"
            },
            standard: {
              focus: "掌握德布羅意物質波與波粒二象性，以及波耳氫原子能階躍遷與原子光譜",
              keyPoints: [
                {
                  heading: "德布羅意物質波與波粒二象性",
                  content:
                    "1924 年德布羅意提出：不只光具有波粒二象性，所有運動中的實物粒子（如電子、中子、甚至宏觀物體）皆伴隨波動性，其物質波波長 λ = h/p = h/(mv)。1927 年戴維森-革末實驗觀測到電子束繞射條紋，證實物質波存在；這也是「電子顯微鏡」解析度遠高於光學顯微鏡的基礎。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>λ</mi><mo>=</mo><mfrac><mi>h</mi><mi>p</mi></mfrac><mo>=</mo><mfrac><mi>h</mi><mrow><mi>m</mi><mi>v</mi></mrow></mfrac><mo>=</mo><mfrac><mi>h</mi><msqrt><mrow><mn>2</mn><mi>m</mi><mi>K</mi></mrow></msqrt></mfrac></mrow></math>',
                  svgCaption: "光與電子（物質）皆具波粒二象性：電子束通過晶體產生繞射環證實物質波",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="波粒二象性與電子物質波繞射示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="190" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="248" y="44" width="212" height="190" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/><path d="M46,112 Q66,92 86,112 T126,112 T166,112 T206,112" fill="none" stroke="#2563eb" stroke-width="2.4"/><circle cx="76" cy="158" r="7" fill="#e11d48"/><circle cx="126" cy="158" r="7" fill="#e11d48"/><circle cx="176" cy="158" r="7" fill="#e11d48"/><circle cx="354" cy="130" r="46" fill="#0f172a"/><circle cx="354" cy="130" r="34" fill="none" stroke="#5eead4" stroke-width="3.2" opacity="0.7"/><circle cx="354" cy="130" r="20" fill="none" stroke="#2dd4bf" stroke-width="3.6" opacity="0.9"/><circle cx="354" cy="130" r="6" fill="#ffffff"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">微觀世界的波粒二象性：λ ＝ h / p ＝ h / (mv)</text><text x="126" y="68" font-size="11.5" font-weight="700" fill="#1d4ed8">光的波粒二象性</text><text x="126" y="90" fill="#1d4ed8">波動性：干涉、繞射</text><text x="126" y="186" fill="#be123c">粒子性：光電效應、康普頓效應</text><text x="126" y="216" font-size="10" fill="#475569">動量 p = h / λ</text><text x="354" y="68" font-size="11.5" font-weight="700" fill="#0f766e">電子物質波繞射環</text><text x="354" y="198" fill="#0f766e">電子束通過雙狹縫或金屬箔</text><text x="354" y="216" font-size="10" fill="#475569">動能越高 → 波長越短 → 解析度越高</text></g></svg>'
                },
                {
                  heading: "波耳氫原子模型與不連續原子光譜",
                  content:
                    "1913 年波耳提出氫原子定態能階模型：電子僅能存在於特定能量軌道 E_n = −13.6 / n² eV（n = 1 為基態 −13.6 eV，n = ∞ 游離態 0 eV）。電子在兩能階間躍遷時，會吸收或放出能量「恰好等於能階差」的單一光子：hf = |E_高 − E_低|。因能階分立，每種元素皆有獨一無二的線狀光譜（原子指紋）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>E</mi><mi>n</mi></msub><mo>=</mo><mo>−</mo><mfrac><mn>13.6</mn><msup><mi>n</mi><mn>2</mn></msup></mfrac><mspace width="0.2em"/><mtext>eV</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Δ</mi><mi>E</mi><mo>=</mo><msub><mi>E</mi><mi>i</mi></msub><mo>−</mo><msub><mi>E</mi><mi>f</mi></msub><mo>=</mo><mi>h</mi><mi>f</mi></mrow></math>',
                  svgCaption: "波耳氫原子能階躍遷示意：躍遷回 n=1 發紫外光（來曼系），躍遷回 n=2 發可見光（巴耳末系）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="波耳氫原子能階與躍遷光譜圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u3-s2-purp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker><marker id="phys-p1-2-u3-s2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="phys-p1-2-u3-s2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="90" y1="54" x2="366" y2="54" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="90" y1="74" x2="366" y2="74" stroke="#334155" stroke-width="1.8"/><line x1="90" y1="96" x2="366" y2="96" stroke="#334155" stroke-width="1.8"/><line x1="90" y1="138" x2="366" y2="138" stroke="#334155" stroke-width="2"/><line x1="90" y1="216" x2="366" y2="216" stroke="#0f172a" stroke-width="2.4"/><line x1="150" y1="138" x2="150" y2="212" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#phys-p1-2-u3-s2-purp)"/><line x1="196" y1="96" x2="196" y2="212" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#phys-p1-2-u3-s2-purp)"/><line x1="276" y1="96" x2="276" y2="134" stroke="#e11d48" stroke-width="2.4" marker-end="url(#phys-p1-2-u3-s2-red)"/><line x1="322" y1="74" x2="322" y2="134" stroke="#2563eb" stroke-width="2.4" marker-end="url(#phys-p1-2-u3-s2-blue)"/><g class="svg-anno" font-size="10.5"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">波耳氫原子能階：En ＝ −13.6 / n² eV</text><text x="82" y="58" text-anchor="end" fill="#64748b">n = ∞</text><text x="374" y="58" fill="#64748b">0 eV (游離)</text><text x="82" y="78" text-anchor="end" fill="#334155">n = 4</text><text x="374" y="78" fill="#334155">−0.85 eV</text><text x="82" y="100" text-anchor="end" fill="#334155">n = 3</text><text x="374" y="100" fill="#334155">−1.51 eV</text><text x="82" y="142" text-anchor="end" font-weight="700" fill="#0f766e">n = 2</text><text x="374" y="142" font-weight="700" fill="#0f766e">−3.40 eV</text><text x="82" y="220" text-anchor="end" font-weight="700" fill="#1e3a8a">n = 1</text><text x="374" y="220" font-weight="700" fill="#1e3a8a">−13.6 eV (基態)</text><text x="174" y="192" text-anchor="middle" font-weight="700" fill="#6d28d9">紫外光</text><text x="300" y="118" text-anchor="middle" font-weight="700" fill="#be123c">可見光</text><text x="240" y="244" text-anchor="middle" fill="#475569">氫原子由 n = 4 躍遷回基態最多可發出 C(4,2) = 6 種不同頻率光譜線</text></g></svg>'
                }
              ],
              quickCheck:
                "日常宏觀物體（如棒球）也有物質波，但因質量 m 太大導致波長 λ = h/(mv) ≈ 10⁻³⁴ m，遠小於原子核尺度而無法觀測波動性。"
            },
            advanced: {
              focus: "光電效應截止電壓量測最大動能，以及 [超綱延伸] 波耳軌道角動量量子化與駐波條件",
              keyPoints: [
                {
                  heading: "光電效應截止電壓（遏止電位）量測",
                  content:
                    "在光電管中施加反向電壓 V 使光電流恰好降為零時，該最小反向電壓稱為「截止電壓 V_s」。此時電場對最快速光電子作負功恰抵銷其最大動能：K_max = e V_s = hf − W。由公式可知，截止電壓 V_s 只與入射光頻率及金屬種類有關，與光強度無關。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>e</mi><msub><mi>V</mi><mi>s</mi></msub><mo>=</mo><msub><mi>K</mi><mi>max</mi></msub><mo>=</mo><mi>h</mi><mi>f</mi><mo>−</mo><mi>W</mi></mrow></math>',
                  svgCaption: "光電效應 I-V 特性曲線：同頻率不同強度具相同截止電壓 V_s，飽和電流正比光強",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光電效應光電流對電壓特性曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="phys-p1-2-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="48" y1="196" x2="438" y2="196" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u3-a1-arr)"/><line x1="216" y1="214" x2="216" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#phys-p1-2-u3-a1-arr)"/><path d="M126,196 C158,194 186,104 256,82 L416,82" fill="none" stroke="#e11d48" stroke-width="2.6"/><path d="M126,196 C158,195 190,148 256,138 L416,138" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="126" cy="196" r="4.5" fill="#0f172a"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">光電效應 I − V 圖（同頻率、不同光強度比較）</text><text x="204" y="50" text-anchor="end" font-weight="700" fill="#334155">光電流 I</text><text x="440" y="200" text-anchor="start" font-weight="700" fill="#334155">V</text><text x="126" y="216" font-weight="700" fill="#0f172a">−Vs（相同截止電壓）</text><text x="348" y="72" font-weight="700" fill="#be123c">高強度光（飽和電流大）</text><text x="348" y="128" font-weight="700" fill="#1d4ed8">低強度光（飽和電流小）</text><text x="240" y="242" fill="#475569">口訣：光強改「高度（飽和電流）」，頻率改「左端點（截止電壓 Vs）」</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 德布羅意駐波解釋波耳能階量子化",
                  isExtended: true,
                  content:
                    "[超綱延伸] 波耳當年直接假設軌道角動量 L = n(h/2π) 卻未能說明原因；德布羅意提出物質波後完美解釋了定態條件：電子在半徑 r_n 的圓軌道上必須形成封閉「駐波」才不會因破壞性干涉而消失，即圓周長恰為物質波波長的整數倍：2π r_n = nλ = n(h/mv)，移項立得 mvr_n = n(h/2π)！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2</mn><mi>π</mi><msub><mi>r</mi><mi>n</mi></msub><mo>=</mo><mi>n</mi><mi>λ</mi><mo>=</mo><mfrac><mrow><mi>n</mi><mi>h</mi></mrow><mrow><mi>m</mi><mi>v</mi></mrow></mfrac><mspace width="0.6em"/><mo>⇔</mo><mspace width="0.6em"/><msub><mi>L</mi><mi>n</mi></msub><mo>=</mo><mi>m</mi><mi>v</mi><msub><mi>r</mi><mi>n</mi></msub><mo>=</mo><mi>n</mi><mfrac><mi>h</mi><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "[超綱延伸] 電子物質波在氫原子軌道形成封閉駐波（n = 4 含 4 個完整波長）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="德布羅意駐波解釋波耳軌道量子化圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="152" cy="136" r="64" fill="none" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="152" cy="136" r="10" fill="#ef4444"/><path d="M152,62 C176,62 184,84 198,90 C212,96 226,112 226,136 C226,160 212,176 198,182 C184,188 176,210 152,210 C128,210 120,188 106,182 C92,176 78,160 78,136 C78,112 92,96 106,90 C120,84 128,62 152,62 Z" fill="none" stroke="#2563eb" stroke-width="2.4"/><rect x="260" y="64" width="196" height="148" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 德布羅意軌道駐波條件：2πr ＝ nλ</text><text x="152" y="140" font-size="9.5" font-weight="700" fill="#ffffff">+</text><text x="152" y="232" font-weight="700" fill="#1d4ed8">n = 4 穩定駐波軌道（4 個波長）</text><text x="358" y="92" font-size="11.5" font-weight="700" fill="#1d4ed8">為何能階不連續？</text><text x="358" y="120" fill="#334155">① 2πr = nλ → 封閉駐波穩定存在</text><text x="358" y="146" fill="#be123c">② 2πr ≠ nλ → 自身相消干涉消失</text><text x="358" y="176" font-weight="700" fill="#0f766e">代入 λ = h/(mv)</text><text x="358" y="196" font-weight="700" fill="#0f172a">得角動量 L = n(h/2π)</text></g></svg>'
                }
              ],
              quickCheck:
                "截止電壓 V_s（伏特）的數值直接等於光電子最大動能 K_max（電子伏特 eV）的數值！"
            }
          },
          confusions: [
            {
              title: "光電效應中「入射光頻率」vs.「入射光強度」的影響",
              compareTable: {
                headers: ["改變條件（在 f > f₀ 下）", "光電子最大動能 K_max", "飽和光電流 I_s"],
                rows: [
                  ["僅增加光強度（頻率不變）", "不變（單光子能量 hf 不變）", "成正比增加（每秒光子數增加）"],
                  ["僅提高光頻率（總功率不變）", "線性增加（K_max = hf − W）", "略減（同功率下單光子能量大、光子數少）"],
                  ["頻率低於底限頻率（f < f₀）", "無光電子逸出", "恆為 0（光再強也沒用）"]
                ]
              },
              trapAlert:
                "古典電磁波理論預測「只要光夠強就能打出電子」，但實驗完全推翻此預測——決定能不能打出電子的是「頻率」，不是「強度」！"
            },
            {
              title: "光電效應（吸收能量大於 W 即可）vs. 原子躍遷（必須精準等於 ΔE）",
              compareTable: {
                headers: ["物理過程", "光子能量條件", "多餘能量的去向"],
                rows: [
                  ["光電效應／原子游離", "hf ≥ W（或 ≥ 13.6 eV）皆可吸收", "多餘能量 (hf − W) 轉為逸出電子的動能"],
                  ["束縛態之間躍遷（如 n=1 → n=2）", "hf 必須「精準等於」能階差 ΔE（如 10.2 eV）", "能量不符（如 11.0 eV）的光子將直接穿透不被吸收"]
                ]
              },
              trapAlert:
                "拿 11.0 eV 光子照射基態氫原子（n=1→2 需 10.2 eV，n=1→3 需 12.09 eV），光子不會被吸收；但若是 11.0 eV 的「自由電子」撞擊，則可交出 10.2 eV 使氫原子躍遷！"
            }
          ],
          questions: [
            {
              id: "phys-p1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・光電效應基本觀念",
              stem: "以某單色紅光照射一金屬板時，並未觀察到光電子逸出。若想成功在此金屬板上產生光電效應，下列哪一項作法最可能有效？",
              options: [
                { label: "A", text: "將紅光光源強度增為原來的 10 倍" },
                { label: "B", text: "延長紅光照射金屬板的時間至 1 小時" },
                { label: "C", text: "改用頻率更高的藍光或紫外光照射" },
                { label: "D", text: "換用面積更大的同種金屬板" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：未產生光電子代表入射紅光頻率低於該金屬的底限頻率（f ＜ f₀）。",
                  "步驟 2：依愛因斯坦光量子說，必須提高單一光子能量（E = hf）使其超過功函數 W。",
                  "步驟 3：改用頻率更高的藍光或紫外光才可能達成 f ＞ f₀；增加強度、時間或面積皆無效。"
                ],
                conceptBasis: "光電效應底限頻率條件 f ＞ f₀（與光強及照射時間無關）。",
                optionAnalysis: {
                  A: "錯誤：增加光強只增加低能量光子數目，單光子能量仍不足以克服功函數。",
                  B: "錯誤：光電效應無能量累積延遲，頻率不足照再久都不會有光電子。",
                  C: "正確：藍光與紫外光頻率較高、單光子能量較大，可超過功函數。",
                  D: "錯誤：同種金屬功函數不變，增大面積不改變底限頻率。"
                }
              }
            },
            {
              id: "phys-p1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心・光子能量換算",
              stem: "已知 hc ≈ 1240 eV·nm，某雷射筆發出的綠光波長為 500 nm。請問該綠光中單一光子的能量約為多少電子伏特（eV）？",
              options: [
                { label: "A", text: "2.48 eV" },
                { label: "B", text: "0.40 eV" },
                { label: "C", text: "6.20 eV" },
                { label: "D", text: "1.24 eV" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：套用光子能量公式 E = hc / λ。",
                  "步驟 2：代入 hc = 1240 eV·nm、λ = 500 nm，得 E = 1240 / 500 = 2.48 eV。"
                ],
                conceptBasis: "光子能量與波長反比公式 E = hc / λ ≈ 1240 / λ(nm) eV。",
                optionAnalysis: {
                  A: "正確：1240 / 500 = 2.48 eV。",
                  B: "錯誤：將分子分母顛倒，算成 500 / 1240 ≈ 0.40。",
                  C: "錯誤：誤算成 1240 / 200 = 6.20 eV。",
                  D: "錯誤：誤算成 1240 / 1000 = 1.24 eV。"
                }
              }
            },
            {
              id: "phys-p1-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考・光電方程式計算",
              stem: "某金屬板的功函數為 2.2 eV。若以單光子能量為 3.7 eV 的紫外光照射該金屬板，則逸出光電子的最大動能與截止電壓分別為何？",
              options: [
                { label: "A", text: "5.9 eV；5.9 V" },
                { label: "B", text: "1.5 eV；1.5 V" },
                { label: "C", text: "3.7 eV；3.7 V" },
                { label: "D", text: "2.2 eV；2.2 V" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：依光電方程式 K_max = hf − W = 3.7 − 2.2 = 1.5 eV。",
                  "步驟 2：由 K_max = e V_s，得截止電壓 V_s = 1.5 V。"
                ],
                conceptBasis: "愛因斯坦光電方程式 K_max = e V_s = hf − W。",
                optionAnalysis: {
                  A: "錯誤：誤將光子能量與功函數相加（3.7 + 2.2 = 5.9）。",
                  B: "正確：K_max = 3.7 − 2.2 = 1.5 eV，對應截止電壓 1.5 V。",
                  C: "錯誤：忘記扣除金屬功函數 2.2 eV。",
                  D: "錯誤：2.2 eV 是金屬功函數，非光電子最大動能。"
                }
              }
            },
            {
              id: "phys-p1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測核心・波耳氫原子能階",
              stem: "已知氫原子第 n 能階能量為 E_n = −13.6 / n² eV。若處於 n = 3 激發態的氫原子躍遷回 n = 2 能階，將會放出能量為多少 eV 的光子？",
              options: [
                { label: "A", text: "10.20 eV" },
                { label: "B", text: "12.09 eV" },
                { label: "C", text: "3.40 eV" },
                { label: "D", text: "1.89 eV" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算兩能階能量：E₃ = −13.6 / 9 ≈ −1.51 eV；E₂ = −13.6 / 4 = −3.40 eV。",
                  "步驟 2：放出光子能量 ΔE = E₃ − E₂ = (−1.51) − (−3.40) = 1.89 eV（對應紅色 H_α 譜線）。"
                ],
                conceptBasis: "波耳氫原子能階躍遷公式 ΔE = E_高 − E_低。",
                optionAnalysis: {
                  A: "錯誤：10.20 eV 是 n = 2 躍遷至 n = 1 所放出的紫外光能量。",
                  B: "錯誤：12.09 eV 是 n = 3 躍遷至 n = 1 所放出的紫外光能量。",
                  C: "錯誤：3.40 eV 是 n = 2 能階游離至 n = ∞ 所需能量。",
                  D: "正確：−1.51 − (−3.40) = 1.89 eV。"
                }
              }
            },
            {
              id: "phys-p1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測精選・物質波波長比較",
              stem: "若一個電子與一個質子具有「相同的動能」K（已知質子質量約為電子質量的 1836 倍），則電子的德布羅意物質波波長 λ_e 與質子的物質波波長 λ_p 之大小關係為何？",
              options: [
                { label: "A", text: "λ_e ＞ λ_p（電子波長約為質子的 43 倍）" },
                { label: "B", text: "λ_e ＝ λ_p（動能相同則波長相同）" },
                { label: "C", text: "λ_e ＜ λ_p（質子質量較大故波長較長）" },
                { label: "D", text: "λ_e ＝ 1836 λ_p" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：動能 K = p² / (2m) ⇒ 動量 p = √(2mK)。",
                  "步驟 2：代入德布羅意波長 λ = h / p = h / √(2mK)，同動能下 λ ∝ 1 / √m。",
                  "步驟 3：因電子質量較小，故 λ_e / λ_p = √(m_p / m_e) = √1836 ≈ 42.8 ≈ 43，即 λ_e ＞ λ_p。"
                ],
                conceptBasis: "物質波波長與動能關係 λ = h / √(2mK)。",
                optionAnalysis: {
                  A: "正確：同動能下波長與質量平方根成反比，√1836 ≈ 43。",
                  B: "錯誤：波長取決於動量 p = √(2mK)，動能相同但質量不同時動量不等。",
                  C: "錯誤：質量越大分母 √(2mK) 越大，波長反而越短。",
                  D: "錯誤：忘記質量在根號內，誤當成一次方反比 1836 倍。"
                }
              }
            },
            {
              id: "phys-p1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "素養整合・光譜線數目與選擇性吸收",
              stem: "大量處於基態（n = 1，E₁ = −13.6 eV）的氫原子，受到下列哪一種能量的「單色光子」照射後，最可能被吸收並躍遷至激發態？（E₂ = −3.40 eV、E₃ = −1.51 eV、E₄ = −0.85 eV）",
              options: [
                { label: "A", text: "10.0 eV" },
                { label: "B", text: "11.5 eV" },
                { label: "C", text: "12.09 eV" },
                { label: "D", text: "13.0 eV" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：基態氫原子躍遷至各激發態所需精準能量：n=2 需 10.20 eV；n=3 需 12.09 eV；n=4 需 12.75 eV。",
                  "步驟 2：束縛態間躍遷必須滿足光子能量精準等於能階差（或 ≥ 13.6 eV 直接游離）。",
                  "步驟 3：僅 12.09 eV 恰好等於 E₃ − E₁，能被基態氫原子吸收躍遷至 n = 3。"
                ],
                conceptBasis: "原子能階躍遷之光子能量精準匹配條件 hf = E_n − E₁。",
                optionAnalysis: {
                  A: "錯誤：10.0 eV 低於第一激發態所需的 10.20 eV，無法吸收。",
                  B: "錯誤：11.5 eV 介於 10.20 與 12.09 eV 之間，無對應能階，不被吸收。",
                  C: "正確：12.09 eV 精準對應 n = 1 → n = 3 躍遷。",
                  D: "錯誤：13.0 eV 介於 n = 4（12.75 eV）與 n = 5（13.06 eV）之間，不被吸收。"
                }
              }
            },
            {
              id: "phys-p1-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科／學測進階・光電管強度與頻率變因",
              stem: "以頻率為 f（大於底限頻率 f₀）的單色雷射光照射光電管陰極，測得截止電壓為 V_s、飽和光電流為 I_s。若保持入射光「頻率 f 不變」，僅將入射光「總功率加倍」，則新的截止電壓與飽和光電流分別變為何？",
              options: [
                { label: "A", text: "2V_s；2I_s" },
                { label: "B", text: "V_s；2I_s" },
                { label: "C", text: "2V_s；I_s" },
                { label: "D", text: "V_s；I_s" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：截止電壓滿足 e V_s = hf − W，因頻率 f 與金屬功函數 W 皆不變，故截止電壓仍為 V_s。",
                  "步驟 2：頻率不變代表單光子能量不變；總功率加倍即每秒入射光子數加倍，故逸出光電子數加倍，飽和光電流變為 2I_s。"
                ],
                conceptBasis: "截止電壓僅看頻率，飽和光電流正比於單位時間入射光子數。",
                optionAnalysis: {
                  A: "錯誤：誤以為光功率加倍會讓單個光電子最大動能也加倍。",
                  B: "正確：截止電壓維持 V_s，飽和光電流增為 2I_s。",
                  C: "錯誤：將頻率與強度的物理效應完全顛倒。",
                  D: "錯誤：總功率加倍會使每秒光子數倍增，飽和電流必變為 2I_s。"
                }
              }
            },
            {
              id: "phys-p1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "德布羅意軌道駐波條件 [超綱延伸]",
              stem: "[超綱延伸] 依據德布羅意物質波與波耳氫原子模型的結合，電子在氫原子第 n 個穩定圓軌道（半徑 r_n）上繞核運動時形成封閉駐波。若已知基態（n = 1）的軌道半徑為 r₁、電子物質波波長為 λ₁，且第 n 軌道半徑滿足 r_n = n² r₁，則第 3 軌道（n = 3）上電子的物質波波長 λ₃ 應為 λ₁ 的幾倍？",
              options: [
                { label: "A", text: "1 / 3 倍" },
                { label: "B", text: "9 倍" },
                { label: "C", text: "1 / 9 倍" },
                { label: "D", text: "3 倍" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：由德布羅意駐波條件：2π r_n = n λ_n ⇒ λ_n = (2π r_n) / n。",
                  "步驟 2：代入波耳軌道半徑 r_n = n² r₁，得 λ_n = (2π n² r₁) / n = n (2π r₁) = n λ₁。",
                  "步驟 3：故 n = 3 時，λ₃ = 3 λ₁（也可由 v_n ∝ 1/n 得 λ = h/(mv) ∝ n 直接印證）。"
                ],
                conceptBasis: "[超綱延伸] 軌道駐波條件 2πr_n = nλ_n 與 r_n = n²r₁ 推導 λ_n = nλ₁。",
                optionAnalysis: {
                  A: "錯誤：漏乘半徑增長倍率 n²，誤以為 λ_n ∝ 1/n。",
                  B: "錯誤：僅算入圓周長變為 9 倍，忘記除以駐波波數 n = 3。",
                  C: "錯誤：將比例關係顛倒為 1/n²。",
                  D: "正確：圓周長為 9 倍且含 3 個完整波長，故單一波長 λ₃ = (9/3)λ₁ = 3λ₁。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
