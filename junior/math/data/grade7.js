/* 國中數學七年級（七上＋七下）完整講義與題庫資料 — 108 課綱會考導向 */
window.JH_MATH_DATA_G7 = {
  gradeId: "jh7",
  gradeLabel: "七年級數學",
  semesters: [
    {
      semesterId: "jh7-1",
      semesterLabel: "七上",
      bookTitle: "國中數學七上：整數、因倍數與一元一次方程式",
      units: [
        /* ==================== Unit 1: jh7-1-u1 (Ch1) ==================== */
        {
          id: "jh7-1-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch1",
          title: "整數運算與科學記號",
          subtitle: "負數與數線、絕對值距離、整數四則、指數與科學記號",
          examTags: ["數線與相反數", "絕對值距離", "整數四則運算", "指數記法", "科學記號", "會考必考"],
          summary:
            "建立負數概念與數線幾何直覺，掌握絕對值代表「到原點距離」的核心意義，熟練正負整數四則運算與分配律簡化，並學會以科學記號 a × 10ⁿ（1 ≤ a ＜ 10）精準表示極大與極小數值。",
          seniorBridge: {
            title: "銜接高中：實數系與絕對值不等式",
            desc: "七上熟練數線距離與科學記號後，高一「數與式」將進一步延伸至絕對值不等式區間求解與常用對數 log₁₀ 位數估算。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "認識負數、數線三要素（原點、正向、單位長），以及相反數與絕對值的幾何定義。",
              keyPoints: [
                {
                  heading: "正負數、數線三要素與相反數",
                  content:
                    "生活中具有相反意義的量（如海拔高於／低於海平面、賺錢／賠錢、向東／向西）可用正數（＋）與負數（−）表示。數線必須具備「原點 O、正向箭頭、固定單位長」三要素；數線上越往右邊的數越大。位於原點兩側且與原點距離相等的兩數互為相反數，其和恆為 0（0 的相反數為 0）。",
                  formula: "a 與 −a 互為相反數 ⇔ a ＋ (−a) ＝ 0 ； 數線上右大左小",
                  svgCaption: "數線三要素、相反數對稱與大小比較示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="數線三要素與相反數對稱圖">
  <defs>
    <marker id="jhm7-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">數線三要素與相反數對稱關係</text>
  <line x1="36" y1="126" x2="444" y2="126" stroke="#334155" stroke-width="2.2" marker-end="url(#jhm7-u1-m1)"/>
  <line x1="90" y1="118" x2="90" y2="134" stroke="#334155" stroke-width="1.6"/>
  <line x1="140" y1="118" x2="140" y2="134" stroke="#334155" stroke-width="1.6"/>
  <line x1="190" y1="118" x2="190" y2="134" stroke="#334155" stroke-width="1.6"/>
  <line x1="240" y1="114" x2="240" y2="138" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="290" y1="118" x2="290" y2="134" stroke="#334155" stroke-width="1.6"/>
  <line x1="340" y1="118" x2="340" y2="134" stroke="#334155" stroke-width="1.6"/>
  <line x1="390" y1="118" x2="390" y2="134" stroke="#334155" stroke-width="1.6"/>
  <circle cx="90" cy="126" r="5" fill="#e11d48"/>
  <circle cx="240" cy="126" r="5" fill="#0f172a"/>
  <circle cx="390" cy="126" r="5" fill="#2563eb"/>
  <path d="M 90 106 Q 165 56 240 106" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="5 3"/>
  <path d="M 240 106 Q 315 56 390 106" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="90" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">−3</text>
  <text x="140" y="154" text-anchor="middle" font-size="11" fill="#475569">−2</text>
  <text x="190" y="154" text-anchor="middle" font-size="11" fill="#475569">−1</text>
  <text x="240" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">0 (原點)</text>
  <text x="290" y="154" text-anchor="middle" font-size="11" fill="#475569">1</text>
  <text x="340" y="154" text-anchor="middle" font-size="11" fill="#475569">2</text>
  <text x="390" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">+3</text>
  <g class="svg-anno">
    <text x="165" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">距原點 3 單位</text>
    <text x="315" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">距原點 3 單位</text>
    <text x="424" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">正向</text>
    <rect x="36" y="178" width="408" height="60" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">相反數性質：(−3) ＋ (+3) ＝ 0，對原點左右對稱</text>
    <text x="240" y="222" text-anchor="middle" font-size="11" fill="#334155">比較大小口訣：正數 ＞ 0 ＞ 負數；兩負數比較，絕對值越大反而越小（−3 ＜ −1）</text>
  </g>
</svg>`
                },
                {
                  heading: "絕對值幾何意義與整數加減法則",
                  content:
                    "數線上點 A(a) 到原點 O(0) 的距離稱為 a 的絕對值，記作 |a|，因此 |a| ≥ 0 恆成立。進階推展：兩點 A(a) 與 B(b) 之間的距離為 |a − b|。整數加減時，同號相加取共同符號並將絕對值相加；異號相加取絕對值較大者的符號，並以大絕對值減小絕對值；減去一個數等於加上它的相反數。",
                  formula: "|a| ≥ 0 ； 兩點距離 AB ＝ |a − b| ； a − b ＝ a ＋ (−b)",
                  svgCaption: "數線上兩點距離 |a − b| 與正負數加減位移示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="絕對值距離與整數加減位移圖">
  <defs>
    <marker id="jhm7-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">絕對值距離與整數加減數線位移</text>
  <line x1="40" y1="118" x2="440" y2="118" stroke="#475569" stroke-width="2"/>
  <circle cx="110" cy="118" r="5" fill="#e11d48"/>
  <circle cx="215" cy="118" r="4.5" fill="#0f172a"/>
  <circle cx="355" cy="118" r="5" fill="#0d9488"/>
  <line x1="110" y1="90" x2="355" y2="90" stroke="#0d9488" stroke-width="2.4" marker-end="url(#jhm7-u1-m2)"/>
  <line x1="110" y1="90" x2="110" y2="114" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <line x1="355" y1="90" x2="355" y2="114" stroke="#94a3b8" stroke-dasharray="3 2"/>
  <text x="110" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">A(−3)</text>
  <text x="215" y="140" text-anchor="middle" font-size="11.5" fill="#0f172a">O(0)</text>
  <text x="355" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">B(+4)</text>
  <g class="svg-anno">
    <text x="232" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">距離 AB ＝ |4 − (−3)| ＝ |4 ＋ 3| ＝ 7</text>
    <rect x="34" y="166" width="198" height="72" rx="8" fill="#fef2f2" stroke="#f43f5e"/>
    <text x="133" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">去括號變號口訣</text>
    <text x="133" y="210" text-anchor="middle" font-size="11" fill="#881337">＋(−b) ＝ −b ； −(−b) ＝ ＋b</text>
    <text x="133" y="228" text-anchor="middle" font-size="10.5" fill="#9f1239">同號得正、異號得負</text>
    <rect x="248" y="166" width="198" height="72" rx="8" fill="#f0fdfa" stroke="#14b8a6"/>
    <text x="347" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">中點坐標公式</text>
    <text x="347" y="210" text-anchor="middle" font-size="11" fill="#115e59">M ＝ (a ＋ b) ÷ 2</text>
    <text x="347" y="228" text-anchor="middle" font-size="10.5" fill="#134e4a">例：A(−3)與B(4)中點為 0.5</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若數線上點 A(−5) 與點 B(x) 的距離為 8，則點 B 可能有幾個位置？其坐標各為何？"
            },
            standard: {
              focus: "熟練整數乘除正負法則、四則運算優先順序與分配律，並掌握科學記號標準表示法。",
              keyPoints: [
                {
                  heading: "整數乘除正負法則與四則混合運算",
                  content:
                    "多數連乘或連除時，先數「負因數的個數」：偶數個負號結果為正，奇數個負號結果為負（若含因數 0 則積直接為 0）。四則運算嚴守「先括號內→再乘方→再乘除→最後加減」，並善用乘法分配律 a×(b＋c) ＝ a×b ＋ a×c 逆向提出公因數以大幅降低計算量。",
                  formula: "a × b ＋ a × c ＝ a × (b ＋ c) ； 連乘負號偶數正、奇數負",
                  svgCaption: "整數四則運算優先階梯與分配律提公因數示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="整數四則運算順序與分配律圖">
  <defs>
    <marker id="jhm7-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">四則運算優先階梯與分配律簡化</text>
  <rect x="26" y="48" width="92" height="48" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="72" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">1. 括號內</text>
  <text x="72" y="86" text-anchor="middle" font-size="10.5" fill="#1e3a8a">( ) → [ ] → { }</text>
  <line x1="118" y1="72" x2="136" y2="72" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jhm7-u1-m3)"/>
  <rect x="140" y="48" width="92" height="48" rx="8" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="186" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">2. 乘方</text>
  <text x="186" y="86" text-anchor="middle" font-size="10.5" fill="#312e81">(−2)³ vs −2³</text>
  <line x1="232" y1="72" x2="250" y2="72" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jhm7-u1-m3)"/>
  <rect x="254" y="48" width="92" height="48" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="300" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">3. 乘除</text>
  <text x="300" y="86" text-anchor="middle" font-size="10.5" fill="#78350f">由左而右計算</text>
  <line x1="346" y1="72" x2="364" y2="72" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jhm7-u1-m3)"/>
  <rect x="368" y="48" width="86" height="48" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="411" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">4. 加減</text>
  <text x="411" y="86" text-anchor="middle" font-size="10.5" fill="#14532d">同號併、異號減</text>
  <rect x="28" y="118" width="424" height="58" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">逆用分配律範例：(−37) × 68 ＋ (−37) × 32</text>
  <text x="240" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#0d9488">＝ (−37) × (68 ＋ 32) ＝ (−37) × 100 ＝ −3700</text>
  <g class="svg-anno">
    <rect x="28" y="192" width="424" height="48" rx="8" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">高頻陷阱：除法「沒有」左分配律！</text>
    <text x="240" y="230" text-anchor="middle" font-size="11" fill="#881337">24 ÷ (4 ＋ 2) ＝ 4 ≠ (24 ÷ 4) ＋ (24 ÷ 2) ＝ 18</text>
  </g>
</svg>`
                },
                {
                  heading: "指數記法與科學記號 a × 10ⁿ",
                  content:
                    "n 個相同數 a 連乘記作 aⁿ（a 為底數，n 為指數）；規定當 a ≠ 0 時，a⁰ ＝ 1，且 a⁻ⁿ ＝ 1/aⁿ。科學記號將任何正數寫為 a × 10ⁿ，其中係數嚴格要求 1 ≤ a ＜ 10，n 為整數。大於等於 10 的數小數點左移幾位，n 即為正幾；介於 0 與 1 之間的小數，小數點右移幾位，n 即為負幾。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>=</mo><mi>a</mi><mo>×</mo><msup><mn>10</mn><mi>n</mi></msup><mspace width="0.5em"/><mo>(</mo><mn>1</mn><mo>≤</mo><mi>a</mi><mo>&lt;</mo><mn>10</mn><mo>,</mo><mspace width="0.3em"/><mi>n</mi><mo>∈</mo><mi>ℤ</mi><mo>)</mo></mrow></math>',
                  svgCaption: "科學記號小數點左移（正指數）與右移（負指數）對應圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="科學記號小數點移動與指數變化圖">
  <defs>
    <marker id="jhm7-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">科學記號 a × 10ⁿ（嚴格要求 1 ≤ a ＜ 10）</text>
  <rect x="26" y="46" width="428" height="68" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">極大數（正指數）：384000 公里（地月距離）</text>
  <text x="240" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">384000 ＝ 3.84 × 10⁵（小數點左移 5 位，為 5＋1＝6 位數）</text>
  <rect x="26" y="128" width="428" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">極小數（負指數）：0.000072 公尺（頭髮直徑）</text>
  <text x="240" y="178" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">0.000072 ＝ 7.2 × 10⁻⁵（小數點後第 5 位出現首個非零數字 7）</text>
  <g class="svg-anno">
    <rect x="26" y="208" width="428" height="36" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="230" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">比較大小秘訣：先比 10 的指數 n（大者勝）；若 n 相同，再比前方係數 a！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "計算 4.5 × 10⁻⁵ 與 8.2 × 10⁻⁶ 哪一個數較大？若將兩數相加，以科學記號表示為何？"
            },
            advanced: {
              focus: "精熟科學記號四則運算與進位調整，並銜接高中絕對值不等式與多節點距離最小值。",
              keyPoints: [
                {
                  heading: "科學記號乘除與加減對齊進位法",
                  content:
                    "科學記號相乘／除時，將「係數相乘除」與「10 的指數相加減」分開處理：(a×10ᵐ)×(b×10ⁿ) ＝ (ab)×10ᵐ⁺ⁿ；若 ab ≥ 10 須左移一位並將指數加 1。加減運算則須先統一成相同的 10 的次方（通常對齊較大指數），再對係數作加減，最後確認結果滿足 1 ≤ a ＜ 10。",
                  formula: "(a × 10ᵐ) × (b × 10ⁿ) ＝ (ab) × 10ᵐ⁺ⁿ ； (a × 10ᵐ) ÷ (b × 10ⁿ) ＝ (a/b) × 10ᵐ⁻ⁿ",
                  svgCaption: "科學記號乘除與加減對齊標準化流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="科學記號四則運算流程圖">
  <defs>
    <marker id="jhm7-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">科學記號進階運算：乘除分離 vs. 加減對齊</text>
  <rect x="24" y="48" width="208" height="122" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="128" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">乘除：係數、指數分開算</text>
  <text x="128" y="96" text-anchor="middle" font-size="11" fill="#1e293b">(4 × 10⁶) × (5 × 10⁻²)</text>
  <text x="128" y="118" text-anchor="middle" font-size="11" fill="#1e293b">＝ (4 × 5) × 10⁶⁺⁽⁻²⁾</text>
  <text x="128" y="140" text-anchor="middle" font-size="11" fill="#e11d48">＝ 20 × 10⁴（未標準化）</text>
  <text x="128" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">＝ 2 × 10⁵（進位＋1）</text>
  <rect x="248" y="48" width="208" height="122" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="352" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">加減：先對齊 10 的次方</text>
  <text x="352" y="96" text-anchor="middle" font-size="11" fill="#1e293b">3.2 × 10⁻⁴ − 7 × 10⁻⁵</text>
  <text x="352" y="118" text-anchor="middle" font-size="11" fill="#1e293b">＝ 3.2 × 10⁻⁴ − 0.7 × 10⁻⁴</text>
  <text x="352" y="140" text-anchor="middle" font-size="11" fill="#1e293b">＝ (3.2 − 0.7) × 10⁻⁴</text>
  <text x="352" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">＝ 2.5 × 10⁻⁴</text>
  <g class="svg-anno">
    <rect x="24" y="188" width="432" height="52" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">進位口訣：係數縮小 10 倍，指數要「＋1」；係數放大 10 倍，指數要「−1」</text>
    <text x="240" y="229" text-anchor="middle" font-size="10.5" fill="#713f12">（總值不變，永遠檢查 1 ≤ a ＜ 10）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 絕對值不等式與兩點距離和最小值",
                  isExtended: true,
                  content:
                    "銜接高一「數與式」核心觀念：|x − a| ≤ r 代表數線上到定點 a 距離不超過 r 的閉區間 [a − r, a + r]。更進一步，求 |x − a| ＋ |x − b|（設 a ＜ b）的最小值時，依三角不等式與數線幾何直觀，當 x 落在區間 a ≤ x ≤ b 內任意一點時，到兩端點距離和恆等於線段長 b − a，即為最小值。",
                  formula: "|x − a| ≤ r ⇔ a − r ≤ x ≤ a ＋ r ； min(|x − a| ＋ |x − b|) ＝ |a − b|",
                  svgCaption: "絕對值距離和 |x − (−2)| ＋ |x − 5| 的數線幾何最小值示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="絕對值距離和最小值幾何圖">
  <defs>
    <marker id="jhm7-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] |x ＋ 2| ＋ |x − 5| 的幾何最小值</text>
  <line x1="36" y1="126" x2="444" y2="126" stroke="#64748b" stroke-width="2" marker-end="url(#jhm7-u1-m6)"/>
  <line x1="140" y1="126" x2="340" y2="126" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
  <circle cx="140" cy="126" r="5.5" fill="#15803d"/>
  <circle cx="260" cy="126" r="5" fill="#e11d48"/>
  <circle cx="340" cy="126" r="5.5" fill="#15803d"/>
  <path d="M 140 108 Q 200 72 260 108" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <path d="M 260 108 Q 300 72 340 108" fill="none" stroke="#ea580c" stroke-width="1.8"/>
  <text x="140" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">A(−2)</text>
  <text x="260" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">x</text>
  <text x="340" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">B(5)</text>
  <g class="svg-anno">
    <text x="200" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">|x − (−2)|</text>
    <text x="300" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">|x − 5|</text>
    <rect x="32" y="176" width="416" height="64" rx="8" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="199" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">當 −2 ≤ x ≤ 5 時，兩段距離恰接成線段 AB ＝ 5 − (−2) ＝ 7（最小值）</text>
    <text x="240" y="222" text-anchor="middle" font-size="11" fill="#14532d">若 x 跑出區間外（如 x ＝ 6），總距離變為 8 ＋ 1 ＝ 9 ＞ 7</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若 |x − 3| ＋ |x ＋ 4| ＝ k 恰好有無限多個實數解，求常數 k 的值為何？"
            }
          },
          confusions: [
            {
              title: "負數乘方的括號陷阱：(−2)⁴ vs. −2⁴",
              subtitle: "會考基礎計算題最容易看錯底數的經典誤區",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["底數認定", "以為 −2⁴ 的底數是 −2，算成 ＋16", "(−2)⁴ 底數是 −2，結果 ＋16；−2⁴ 底數是 2，先算 2⁴ 再加負號，結果 −16"],
                ["奇次方對比", "以為只要沒有括號就一定與有括號不同", "(−2)³ ＝ −8 且 −2³ ＝ −8，奇次方雖數值恰巧相同，但底數意義仍不同"],
                ["負指數意義", "以為 10⁻³ 是負數 −1000", "負指數代表倒數：10⁻³ ＝ 1/10³ ＝ 0.001 ＞ 0，絕非負數"]
              ],
              tip: "口訣：指數只管「緊貼在它左下方的那一個對象」，沒有括號就管不到最前面的負號！"
            },
            {
              title: "科學記號標準化與大小比較",
              subtitle: "忽略 1 ≤ a ＜ 10 或把負指數方向搞反",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["係數範圍", "將 0.35 × 10⁵ 或 12 × 10⁻⁴ 直接當作最終答案", "必須調整至 1 ≤ a ＜ 10：分別改寫為 3.5 × 10⁴ 與 1.2 × 10⁻³"],
                ["負指數加減", "計算 3 × 10⁻⁵ ＋ 4 × 10⁻⁶ 直接寫成 7 × 10⁻⁵", "先統一成較大指數 10⁻⁵：3 × 10⁻⁵ ＋ 0.4 × 10⁻⁵ ＝ 3.4 × 10⁻⁵"],
                ["負指數比大小", "以為 8 × 10⁻⁶ ＞ 2 × 10⁻⁵（因為 8 ＞ 2 且 6 ＞ 5）", "−5 ＞ −6，因此 2 × 10⁻⁵ ＝ 20 × 10⁻⁶ ＞ 8 × 10⁻⁶"]
              ],
              tip: "遇到負指數大小比較，先在腦中看數線：−5 在 −6 右邊，所以 10⁻⁵ 整整比 10⁻⁶ 大 10 倍！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u1-q1",
              unitId: "jh7-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "數線上 A、B 兩點分別代表 −7 與 5，則 A、B 兩點之間的距離與其中點坐標分別為何？",
              options: [
                { label: "A", text: "距離 12，中點 −1" },
                { label: "B", text: "距離 2，中點 −1" },
                { label: "C", text: "距離 12，中點 1" },
                { label: "D", text: "距離 2，中點 6" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "兩點距離 AB ＝ |5 − (−7)| ＝ |5 ＋ 7| ＝ 12。",
                  "中點坐標 M ＝ (−7 ＋ 5) ÷ 2 ＝ (−2) ÷ 2 ＝ −1。"
                ],
                conceptBasis: "數線上兩點距離為 |a − b|，中點坐標為兩端點之算術平均數 (a ＋ b)/2。",
                formula: "AB ＝ |a − b| ； M ＝ (a ＋ b)/2",
                optionAnalysis: {
                  A: "正確！距離 12，中點坐標 −1。",
                  B: "誤將距離算成 |−7 ＋ 5| ＝ 2。",
                  C: "誤將中點算成 (7 − 5) ÷ 2 ＝ 1，忽略負號。",
                  D: "距離與中點公式皆套錯。"
                }
              }
            },
            {
              id: "jh7-1-u1-q2",
              unitId: "jh7-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎計算",
              stem: "計算 (−3)² − 3² ＋ (−2)³ 的值為何？",
              options: [
                { label: "A", text: "10" },
                { label: "B", text: "−8" },
                { label: "C", text: "−26" },
                { label: "D", text: "8" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "(−3)² ＝ (−3) × (−3) ＝ 9。",
                  "−3² ＝ −(3 × 3) ＝ −9。",
                  "(−2)³ ＝ (−2) × (−2) × (−2) ＝ −8。",
                  "原式 ＝ 9 − 9 ＋ (−8) ＝ −8。"
                ],
                conceptBasis: "區分 (−a)² 與 −a² 的底數差異，以及負數奇次方仍為負數。",
                formula: "(−3)² ＝ 9 ； −3² ＝ −9 ； (−2)³ ＝ −8",
                optionAnalysis: {
                  A: "誤將 −3² 算成 ＋9 且 (−2)³ 算成 −8，得 9 ＋ 9 − 8 ＝ 10。",
                  B: "正確！9 − 9 − 8 ＝ −8。",
                  C: "誤將 (−3)² 算成 −9，得 −9 − 9 − 8 ＝ −26。",
                  D: "誤將 (−2)³ 算成 ＋8。"
                }
              }
            },
            {
              id: "jh7-1-u1-q3",
              unitId: "jh7-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟",
              stem: "利用分配律簡化計算：(−48) × 173 ＋ 48 × 73 ＝？",
              options: [
                { label: "A", text: "−4800" },
                { label: "B", text: "4800" },
                { label: "C", text: "−11808" },
                { label: "D", text: "−480" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "將 ＋48 × 73 改寫為 (−48) × (−73)，使兩項具有共同因數 (−48)。",
                  "原式 ＝ (−48) × (173 − 73) ＝ (−48) × 100 ＝ −4800。"
                ],
                conceptBasis: "逆向運用乘法分配律並靈活調整正負號配對，可避免繁複直式乘法。",
                formula: "(−a) × b ＋ a × c ＝ (−a) × (b − c)",
                optionAnalysis: {
                  A: "正確！提出 (−48) 後括號內為 173 − 73 ＝ 100，積為 −4800。",
                  B: "提公因數時正負號方向顛倒，錯得 ＋4800。",
                  C: "誤將括號內算成 173 ＋ 73 ＝ 246，得 −48 × 246 ＝ −11808。",
                  D: "誤將 173 − 73 算成 10。"
                }
              }
            },
            {
              id: "jh7-1-u1-q4",
              unitId: "jh7-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "科學記號應用",
              stem: "某半導體晶圓上單一電晶體寬度約為 3.5 × 10⁻⁹ 公尺，若將 4000 個此種電晶體緊密排成一列，總寬度以科學記號表示為多少公尺？",
              options: [
                { label: "A", text: "1.4 × 10⁻⁶" },
                { label: "B", text: "1.4 × 10⁻⁵" },
                { label: "C", text: "14 × 10⁻⁶" },
                { label: "D", text: "1.4 × 10⁻¹²" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "4000 ＝ 4 × 10³。",
                  "總寬度 ＝ (3.5 × 10⁻⁹) × (4 × 10³) ＝ (3.5 × 4) × 10⁻⁹⁺³ ＝ 14 × 10⁻⁶。",
                  "標準化：14 ＝ 1.4 × 10¹，故 14 × 10⁻⁶ ＝ 1.4 × 10¹⁻⁶ ＝ 1.4 × 10⁻⁵ 公尺。"
                ],
                conceptBasis: "科學記號乘法將係數與 10 的次方分開計算，最後再依 1 ≤ a ＜ 10 進位調整。",
                formula: "(a × 10ᵐ) × (b × 10ⁿ) ＝ (ab) × 10ᵐ⁺ⁿ",
                optionAnalysis: {
                  A: "將 14 改為 1.4 時忘記將指數 −6 加 1。",
                  B: "正確！14 × 10⁻⁶ ＝ 1.4 × 10⁻⁵。",
                  C: "係數 14 未符合 1 ≤ a ＜ 10 的科學記號標準格式。",
                  D: "誤將指數算成 −9 − 3 ＝ −12。"
                }
              }
            },
            {
              id: "jh7-1-u1-q5",
              unitId: "jh7-1-u1",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "拔尖計算",
              stem: "計算 (6.2 × 10⁻⁴) − (4.5 × 10⁻⁵) 的結果，並以科學記號表示為何？",
              options: [
                { label: "A", text: "1.7 × 10⁻⁴" },
                { label: "B", text: "5.75 × 10⁻⁴" },
                { label: "C", text: "5.75 × 10⁻⁵" },
                { label: "D", text: "6.65 × 10⁻⁴" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先將兩數對齊成相同的 10⁻⁴ 次方：4.5 × 10⁻⁵ ＝ 0.45 × 10⁻⁴。",
                  "原式 ＝ (6.2 − 0.45) × 10⁻⁴ ＝ 5.75 × 10⁻⁴。",
                  "檢查 1 ≤ 5.75 ＜ 10，已為標準科學記號。"
                ],
                conceptBasis: "科學記號加減法必須先將 10 的次方對齊，不可直接將不同數量級的係數相減。",
                formula: "a × 10ⁿ − b × 10ⁿ⁻¹ ＝ (a − 0.1b) × 10ⁿ",
                optionAnalysis: {
                  A: "未對齊指數即直接計算 6.2 − 4.5 ＝ 1.7。",
                  B: "正確！6.2 − 0.45 ＝ 5.75，指數維持 10⁻⁴。",
                  C: "誤將對齊後的指數寫成較小的 10⁻⁵。",
                  D: "誤將減法算成加法 6.2 ＋ 0.45 ＝ 6.65。"
                }
              }
            },
            {
              id: "jh7-1-u1-q6",
              unitId: "jh7-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・高中先修",
              stem: "[超綱延伸] 對於任意實數 x，代數式 |x ＋ 3| ＋ |x − 6| 的最小值為何？且當此最小值發生時，共有幾個整數 x 滿足條件？",
              options: [
                { label: "A", text: "最小值 3，共 4 個整數" },
                { label: "B", text: "最小值 9，僅 1 個整數" },
                { label: "C", text: "最小值 9，共 10 個整數" },
                { label: "D", text: "最小值 9，共 9 個整數" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "|x ＋ 3| ＋ |x − 6| ＝ |x − (−3)| ＋ |x − 6|，幾何意義為數線上點 x 到 −3 與 6 兩點的距離和。",
                  "當 x 落在閉區間 −3 ≤ x ≤ 6 內任意位置時，距離和恆等於兩端點距離 6 − (−3) ＝ 9，即為最小值。",
                  "閉區間 [−3, 6] 內的整數包含 −3, −2, −1, 0, 1, 2, 3, 4, 5, 6，共 6 − (−3) ＋ 1 ＝ 10 個整數。"
                ],
                conceptBasis: "數線上兩點距離和 |x − a| ＋ |x − b| 在閉區間 [a, b] 上恆達最小值 b − a。",
                formula: "min(|x − a| ＋ |x − b|) ＝ b − a（當 a ≤ x ≤ b）",
                optionAnalysis: {
                  A: "誤將 6 − (−3) 算成 6 − 3 ＝ 3。",
                  B: "誤以為最小值只在區間中點發生。",
                  C: "正確！最小值 9，區間 [−3, 6] 含兩端點共有 10 個整數。",
                  D: "計算整數個數時漏加 1（植樹問題忘記兩端皆含）。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: jh7-1-u2 (Ch2) ==================== */
        {
          id: "jh7-1-u2",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch2",
          title: "因數倍數與分數運算",
          subtitle: "質因數分解、標準分解式、GCD/LCM 應用、分數四則與指數律",
          examTags: ["倍數判別法", "標準分解式", "最大公因數", "最小公倍數", "負分數四則", "指數律"],
          summary:
            "掌握 2、3、4、5、9、11 的倍數判別法與質因數標準分解式，能以標準分解式迅速求出最大公因數（GCD）與最小公倍數（LCM）並解決生活分組／週期問題；同步精熟負分數四則運算與整數指數律。",
          seniorBridge: {
            title: "銜接高中：歐幾里得輾轉相除法與數論基礎",
            desc: "七上熟練質因數分解與 GCD/LCM 後，高中將進一步運用輾轉相除法與同餘運算處理大數公因數與多項式因式分解。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "辨識質數與合數，熟背 2、3、4、5、9、11 的倍數判別法與短除法標準分解式。",
              keyPoints: [
                {
                  heading: "質數、合數與常用倍數判別法",
                  content:
                    "大於 1 的整數中，除了 1 與本身外沒有其他正因數者稱為「質數」（2 是唯一偶質數；1 既非質數也非合數）。快速判別倍數：2 看末位偶數、5 看末位 0 或 5、4 看末兩位、3 與 9 看各位數字和、11 看「奇數位數字和與偶數位數字和之差」是否為 0 或 11 的倍數。",
                  formula: "11 的倍數 ⇔ |(奇數位數字和) − (偶數位數字和)| ＝ 0 或 11k",
                  svgCaption: "常用倍數判別法（2, 3, 4, 5, 9, 11）速查對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="倍數判別法速查圖">
  <defs>
    <linearGradient id="jhm7-u2-m1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#eff6ff"/>
      <stop offset="100%" stop-color="#f0fdfa"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">常用倍數判別法三大分類</text>
  <rect x="22" y="46" width="138" height="128" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="91" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">看末位家族</text>
  <text x="91" y="96" text-anchor="middle" font-size="11" fill="#1e3a8a">2：末位 0,2,4,6,8</text>
  <text x="91" y="120" text-anchor="middle" font-size="11" fill="#1e3a8a">5：末位 0 或 5</text>
  <text x="91" y="144" text-anchor="middle" font-size="11" fill="#1e3a8a">4：末兩位為 4 倍數</text>
  <rect x="171" y="46" width="138" height="128" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">看數字和家族</text>
  <text x="240" y="102" text-anchor="middle" font-size="11" fill="#14532d">3：各位和為 3 倍數</text>
  <text x="240" y="130" text-anchor="middle" font-size="11" fill="#14532d">9：各位和為 9 倍數</text>
  <text x="240" y="156" text-anchor="middle" font-size="10.5" fill="#15803d">例：279 → 2+7+9=18</text>
  <rect x="320" y="46" width="138" height="128" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="389" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">交錯差家族</text>
  <text x="389" y="100" text-anchor="middle" font-size="11" fill="#78350f">11：奇偶位和之差</text>
  <text x="389" y="124" text-anchor="middle" font-size="11" fill="#78350f">為 0 或 11 倍數</text>
  <text x="389" y="150" text-anchor="middle" font-size="10.5" fill="#b45309">例：9185 → (9+8)-(1+5)=11</text>
  <g class="svg-anno">
    <rect x="22" y="190" width="436" height="50" rx="8" fill="url(#jhm7-u2-m1)" stroke="#0284c7"/>
    <text x="240" y="211" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">質數提醒：1 不是質數也不是合數；100 以內共有 25 個質數，2 是唯一偶質數</text>
    <text x="240" y="230" text-anchor="middle" font-size="10.5" fill="#0c4a6e">檢驗 n 是否為質數：只需試除小於等於 √n 的所有質數即可！</text>
  </g>
</svg>`
                },
                {
                  heading: "質因數分解與標準分解式",
                  content:
                    "將一個大於 1 的合數寫成若干質數的連乘積，並把相同質因數寫成次方形式，依質因數由小到大排列，即為「標準分解式」（算術基本定理保證唯一性）。例如 360 ＝ 2³ × 3² × 5。利用標準分解式可瞬間判斷因數、求完全平方數所需乘上的最小正整數（所有指數調成偶數）。",
                  formula: "360 ＝ 2³ × 3² × 5 ； 完全平方數 ⇔ 標準分解式所有質因數指數皆為偶數",
                  svgCaption: "短除法求 360 的標準分解式與完全平方數湊偶次示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="短除法與標準分解式圖">
  <defs>
    <marker id="jhm7-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">短除法求標準分解式（以 360 為例）</text>
  <text x="72" y="72" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">2</text>
  <path d="M 84 56 L 84 78 L 166 78" fill="none" stroke="#334155" stroke-width="1.6"/>
  <text x="125" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">360</text>
  <text x="72" y="102" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">2</text>
  <path d="M 84 86 L 84 108 L 166 108" fill="none" stroke="#334155" stroke-width="1.6"/>
  <text x="125" y="102" text-anchor="middle" font-size="12" fill="#0f172a">180</text>
  <text x="72" y="132" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">2</text>
  <path d="M 84 116 L 84 138 L 166 138" fill="none" stroke="#334155" stroke-width="1.6"/>
  <text x="125" y="132" text-anchor="middle" font-size="12" fill="#0f172a">90</text>
  <text x="72" y="162" text-anchor="end" font-size="12" font-weight="700" fill="#16a34a">3</text>
  <path d="M 84 146 L 84 168 L 166 168" fill="none" stroke="#334155" stroke-width="1.6"/>
  <text x="125" y="162" text-anchor="middle" font-size="12" fill="#0f172a">45</text>
  <text x="72" y="192" text-anchor="end" font-size="12" font-weight="700" fill="#16a34a">3</text>
  <path d="M 84 176 L 84 198 L 166 198" fill="none" stroke="#334155" stroke-width="1.6"/>
  <text x="125" y="192" text-anchor="middle" font-size="12" fill="#0f172a">15</text>
  <text x="125" y="220" text-anchor="middle" font-size="12.5" font-weight="700" fill="#d97706">5（質數停）</text>
  <line x1="184" y1="130" x2="226" y2="130" stroke="#0d9488" stroke-width="2" marker-end="url(#jhm7-u2-m2)"/>
  <rect x="234" y="64" width="218" height="132" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>
  <text x="343" y="92" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">標準分解式</text>
  <text x="343" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">360 ＝ 2³ × 3² × 5¹</text>
  <g class="svg-anno">
    <text x="343" y="150" text-anchor="middle" font-size="11" fill="#334155">相異質因數：2, 3, 5（共 3 個）</text>
    <text x="343" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">乘上 2×5＝10 即成 60²（完全平方數）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若 5 位數 43□26 是 3 的倍數也是 11 的倍數，試求 □ 中應填入哪一個數字？"
            },
            standard: {
              focus: "以標準分解式求最大公因數與最小公倍數並應用於生活情境；精熟負分數四則與指數律。",
              keyPoints: [
                {
                  heading: "標準分解式求 GCD 與 LCM 口訣",
                  content:
                    "已知兩數標準分解式，求最大公因數 (a, b) 取「共同質因數的最小次方」；求最小公倍數 [a, b] 取「所有出現質因數的最大次方」。若兩數最大公因數為 1，則稱兩數「互質」（互質兩數未必都是質數，例如 8 與 9 互質）。生活題中「平分／裁切最大正方塊」多考 GCD，「同時再相遇／拼出最小正方形」多考 LCM。",
                  formula: "(a, b)：共同質因數取小次方 ； [a, b]：所有質因數取大次方",
                  svgCaption: "標準分解式求最大公因數與最小公倍數對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="標準分解式求GCD與LCM對照圖">
  <defs>
    <linearGradient id="jhm7-u2-m3" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f0fdf4"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">標準分解式秒求 GCD 與 LCM</text>
  <rect x="30" y="46" width="420" height="58" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="240" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e293b">A ＝ 2³ × 3² × 5¹    ｜    B ＝ 2² × 3⁴ × 7¹</text>
  <text x="240" y="92" text-anchor="middle" font-size="11" fill="#475569">（共同質因數為 2, 3；所有質因數為 2, 3, 5, 7）</text>
  <rect x="30" y="120" width="200" height="84" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="130" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">最大公因數 (A, B)</text>
  <text x="130" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2² × 3² ＝ 36</text>
  <text x="130" y="190" text-anchor="middle" font-size="10.5" fill="#1e40af">只取共同底數，指數取小</text>
  <rect x="250" y="120" width="200" height="84" rx="8" fill="url(#jhm7-u2-m3)" stroke="#16a34a"/>
  <text x="350" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">最小公倍數 [A, B]</text>
  <text x="350" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2³ × 3⁴ × 5 × 7</text>
  <text x="350" y="190" text-anchor="middle" font-size="10.5" fill="#15803d">全取出現底數，指數取大</text>
  <g class="svg-anno">
    <text x="240" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">必考恆等式：(A, B) × [A, B] ＝ A × B（僅適用於「兩數」，三數不必然成立！）</text>
  </g>
</svg>`
                },
                {
                  heading: "負分數四則運算與五大指數律",
                  content:
                    "負分數加減須先通分，並留意分數線前的負號作用於整個分子；帶分數作乘除時務必先化為假分數，除以一分數等於乘上其倒數。指數律（a, b ≠ 0）：同底相乘指數相加 aᵐ×aⁿ＝aᵐ⁺ⁿ、同底相除指數相減 aᵐ÷aⁿ＝aᵐ⁻ⁿ、次方的次方指數相乘 (aᵐ)ⁿ＝aᵐⁿ、積與商的次方各自乘方。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>a</mi><mi>m</mi></msup><mo>×</mo><msup><mi>a</mi><mi>n</mi></msup><mo>=</mo><msup><mi>a</mi><mrow><mi>m</mi><mo>+</mo><mi>n</mi></mrow></msup><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msup><mrow><mo>(</mo><msup><mi>a</mi><mi>m</mi></msup><mo>)</mo></mrow><mi>n</mi></msup><mo>=</mo><msup><mi>a</mi><mrow><mi>m</mi><mi>n</mi></mrow></msup><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msup><mrow><mo>(</mo><mi>a</mi><mi>b</mi><mo>)</mo></mrow><mi>n</mi></msup><mo>=</mo><msup><mi>a</mi><mi>n</mi></msup><msup><mi>b</mi><mi>n</mi></msup></mrow></math>',
                  svgCaption: "五大指數律結構與常見錯誤對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五大指數律與易錯對照圖">
  <defs>
    <marker id="jhm7-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">核心指數律總整理（底數不為 0）</text>
  <rect x="24" y="46" width="208" height="44" rx="7" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="128" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">同底相乘：aᵐ × aⁿ ＝ aᵐ⁺ⁿ</text>
  <rect x="248" y="46" width="208" height="44" rx="7" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="352" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">同底相除：aᵐ ÷ aⁿ ＝ aᵐ⁻ⁿ</text>
  <rect x="24" y="102" width="208" height="44" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="128" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">次方再次方：(aᵐ)ⁿ ＝ aᵐⁿ</text>
  <rect x="248" y="102" width="208" height="44" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="352" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">積的次方：(ab)ⁿ ＝ aⁿbⁿ</text>
  <rect x="24" y="158" width="432" height="36" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="180" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">零與負指數：a⁰ ＝ 1（a ≠ 0） ｜ a⁻ⁿ ＝ 1 / aⁿ</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="38" rx="7" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="227" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">地雷區：2³ ＋ 2³ ＝ 2 × 2³ ＝ 2⁴（絕非 2⁶！）；(2³)² ＝ 2⁶ ≠ 2<tspan dy="-3" font-size="8.5">3²</tspan><tspan dy="3"> ＝ 2⁹</tspan></text>
  </g>
</svg>`
                }
              ],
              quickCheck: "將 8⁴ × 25⁶ 寫成科學記號，它是幾位數？（提示：將底數全化為 2 與 5，再湊成 10 的次方！）"
            },
            advanced: {
              focus: "掌握正因數個數公式與兩數乘積結構，並銜接高中歐幾里得輾轉相除法與同餘觀念。",
              keyPoints: [
                {
                  heading: "正因數個數公式與 (a, b) × [a, b] ＝ a × b",
                  content:
                    "將正整數 N 寫成標準分解式（相異質因數 p₁, p₂, …, pₖ 的次數依序為 a₁, a₂, …, aₖ），由於每個質因數 pᵢ 可取 0 到 aᵢ 次方（共 aᵢ ＋ 1 種選擇），依乘法原理，N 的正因數總數為各指數加 1 的連乘積。此外，設 (a, b) ＝ d，則可令 a ＝ d·h、b ＝ d·k（其中 h, k 互質），必有 [a, b] ＝ d·h·k 與 a×b ＝ d×[a, b]。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>=</mo><msubsup><mi>p</mi><mn>1</mn><msub><mi>a</mi><mn>1</mn></msub></msubsup><mo>×</mo><msubsup><mi>p</mi><mn>2</mn><msub><mi>a</mi><mn>2</mn></msub></msubsup><mo>×</mo><mo>⋯</mo><mo>×</mo><msubsup><mi>p</mi><mi>k</mi><msub><mi>a</mi><mi>k</mi></msub></msubsup><mspace width="0.6em"/><mo>⇒</mo><mspace width="0.6em"/><mtext>正因數個數</mtext><mo>=</mo><mo>(</mo><msub><mi>a</mi><mn>1</mn></msub><mo>+</mo><mn>1</mn><mo>)</mo><mo>(</mo><msub><mi>a</mi><mn>2</mn></msub><mo>+</mo><mn>1</mn><mo>)</mo><mo>⋯</mo><mo>(</mo><msub><mi>a</mi><mi>k</mi></msub><mo>+</mo><mn>1</mn><mo>)</mo></mrow></math>',
                  svgCaption: "由標準分解式推導正因數個數與互質拆解結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正因數個數公式與互質拆解圖">
  <defs>
    <marker id="jhm7-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">正因數個數公式與 GCD 互質拆解法</text>
  <rect x="24" y="46" width="206" height="122" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">正因數個數（例：72）</text>
  <text x="127" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">72 ＝ 2³ × 3²</text>
  <text x="127" y="120" text-anchor="middle" font-size="11" fill="#0c4a6e">2 可取 0,1,2,3（4種）</text>
  <text x="127" y="140" text-anchor="middle" font-size="11" fill="#0c4a6e">3 可取 0,1,2（3種）</text>
  <text x="127" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">共 (3+1)(2+1) ＝ 12 個</text>
  <rect x="250" y="46" width="206" height="122" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">互質參數設法</text>
  <text x="353" y="96" text-anchor="middle" font-size="11.5" fill="#1e293b">設 (a, b) ＝ d</text>
  <text x="353" y="118" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">a ＝ dh,  b ＝ dk</text>
  <text x="353" y="140" text-anchor="middle" font-size="11" fill="#5b21b6">其中 (h, k) ＝ 1（互質）</text>
  <text x="353" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">[a, b] ＝ d·h·k</text>
  <g class="svg-anno">
    <rect x="24" y="186" width="432" height="54" rx="8" fill="#fefce8" stroke="#ca8a04"/>
    <text x="240" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">奇偶性質：正因數個數為「奇數」 ⇔ 該數必為「完全平方數」！</text>
    <text x="240" y="228" text-anchor="middle" font-size="10.5" fill="#713f12">（例：36 ＝ 2²×3² 有 9 個正因數；1~100 開關燈問題即考完全平方數）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 歐幾里得輾轉相除法（大數求 GCD）",
                  isExtended: true,
                  content:
                    "遇到難以看出質因數的大整數（如 1071 與 462）時，直接做短除法非常耗時。歐幾里得輾轉相除法利用定理「若 a ＝ bq ＋ r，則 (a, b) ＝ (b, r)」，反覆以除數除以餘數，直到餘數為 0，最後一個非零餘數即為最大公因數。此演算法同時也是高中多項式求公因式與資工密碼學的核心工具。",
                  formula: "若 a ＝ bq ＋ r，則 (a, b) ＝ (b, r) ； 直至餘數為 0 停止",
                  svgCaption: "歐幾里得輾轉相除法求 (1071, 462) 步驟示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="輾轉相除法計算流程圖">
  <defs>
    <marker id="jhm7-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 輾轉相除法求 (1071, 462)</text>
  <rect x="34" y="48" width="412" height="36" rx="7" fill="#ffffff" stroke="#3b82f6"/>
  <text x="240" y="71" text-anchor="middle" font-size="12" fill="#1e293b">步驟 1：1071 ＝ 462 × 2 ＋ <tspan font-weight="700" fill="#e11d48">147</tspan>  ⇒  (1071, 462) ＝ (462, 147)</text>
  <line x1="240" y1="84" x2="240" y2="98" stroke="#0d9488" stroke-width="1.8" marker-end="url(#jhm7-u2-m6)"/>
  <rect x="34" y="102" width="412" height="36" rx="7" fill="#ffffff" stroke="#3b82f6"/>
  <text x="240" y="125" text-anchor="middle" font-size="12" fill="#1e293b">步驟 2：462 ＝ 147 × 3 ＋ <tspan font-weight="700" fill="#e11d48">21</tspan>   ⇒  (462, 147) ＝ (147, 21)</text>
  <line x1="240" y1="138" x2="240" y2="152" stroke="#0d9488" stroke-width="1.8" marker-end="url(#jhm7-u2-m6)"/>
  <rect x="34" y="156" width="412" height="36" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="240" y="179" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">步驟 3：147 ＝ 21 × 7 ＋ 0（整除！） ⇒  GCD ＝ 21</text>
  <g class="svg-anno">
    <rect x="34" y="206" width="412" height="36" rx="6" fill="#eff6ff" stroke="#2563eb"/>
    <text x="240" y="228" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">應用：化簡大分子分母分數（如 462/1071 ＝ 22/51）免猜質因數，一步到位！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 請用輾轉相除法求 (391, 299) 的最大公因數，並化簡分數 299/391。"
            }
          },
          confusions: [
            {
              title: "GCD「分組裁切」vs. LCM「週期拼接」判斷陷阱",
              subtitle: "會考文字應用題最容易搞混該求公因數還是公倍數",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["語意特徵", "看到「最多」就無腦算 LCM，看到「最少」就算 GCD", "把大物拆小（平分禮盒、裁切最大正方磚）求 GCD；把小物拼大（排成最小正方形、同時再發車）求 LCM"],
                ["餘數／不足轉換", "題目說「平分後剩下 3 顆」卻直接對原數求 GCD", "剩下代表多了 3，須先「減 3」再求 GCD；不足代表缺了 3，須先「加 3」再求 GCD"],
                ["三數關係", "誤以為三數也滿足 (a,b,c)×[a,b,c] ＝ a×b×c", "乘積公式僅適用於「兩數」，三數時須直接用標準分解式或短除法分別求解"]
              ],
              tip: "先判斷答案應該比原數「小」（拆開→GCD）還是比原數「大」（合起來→LCM），絕對不會用錯！"
            },
            {
              title: "負分數帶分數拆分與去括號變號",
              subtitle: "處理 −3 2/5 時誤以為是 −3 ＋ 2/5",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["負帶分數意義", "把 −3⅖ 寫成 −3 ＋ ⅖ ＝ −2⅗", "負帶分數的負號屬於整個數：−3⅖ ＝ −(3 ＋ ⅖) ＝ −3 − ⅖ ＝ −17/5"],
                ["分數分子負號", "化簡 −(2 − 5)/6 時只把 2 變負，忘記 −5 也要變號", "分數線自帶括號功能：−(2 − 5)/6 ＝ (−2 ＋ 5)/6 ＝ 3/6 ＝ 1/2"],
                ["倒數正負號", "求 −3/4 的倒數時把負號去掉寫成 4/3", "互為倒數兩數乘積為 ＋1，故負數的倒數仍為負數：−4/3"]
              ],
              tip: "遇到負帶分數加減，立刻拆成「−整數 − 真分數」；遇到乘除則一律先轉假分數！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u2-q1",
              unitId: "jh7-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "若四位數 5□34 是 11 的倍數，則 □ 內應填入的數字為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "4" },
                { label: "C", text: "6" },
                { label: "D", text: "8" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "11 的倍數判別法：|(奇數位數字和) − (偶數位數字和)| 為 0 或 11 的倍數。",
                  "奇數位（由右數起第 1、3 位）和 ＝ 4 ＋ □；偶數位（第 2、4 位）和 ＝ 3 ＋ 5 ＝ 8。",
                  "令 (4 ＋ □) − 8 ＝ 0，得 □ ＝ 4（檢驗 5434 ＝ 11 × 494）。"
                ],
                conceptBasis: "11 的倍數判別法為奇數位數字和與偶數位數字和之差為 11 的倍數。",
                formula: "|(4 ＋ □) − (3 ＋ 5)| ＝ 0 ⇒ □ ＝ 4",
                optionAnalysis: {
                  A: "代入 2 得 5234，|(4+2)−8| ＝ 2，非 11 倍數。",
                  B: "正確！代入 4 得 5434 ＝ 11 × 494。",
                  C: "代入 6 得 5634，|(4+6)−8| ＝ 2，非 11 倍數。",
                  D: "代入 8 得 5834，|(4+8)−8| ＝ 4，非 11 倍數。"
                }
              }
            },
            {
              id: "jh7-1-u2-q2",
              unitId: "jh7-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎計算",
              stem: "將 540 寫成標準分解式為何？且欲使 540 × k 成為完全平方數，最小正整數 k 為何？",
              options: [
                { label: "A", text: "2² × 3³ × 5；k ＝ 15" },
                { label: "B", text: "2² × 3³ × 5；k ＝ 5" },
                { label: "C", text: "2³ × 3² × 5；k ＝ 10" },
                { label: "D", text: "2² × 3² × 5²；k ＝ 1" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "540 ＝ 54 × 10 ＝ (2 × 3³) × (2 × 5) ＝ 2² × 3³ × 5¹。",
                  "要成為完全平方數，所有質因數的指數必須皆為偶數。",
                  "目前 3 的指數為 3（奇數）、5 的指數為 1（奇數），故至少須再乘上 3 × 5 ＝ 15。"
                ],
                conceptBasis: "完全平方數的標準分解式中，每一個質因數的次方皆為偶數。",
                formula: "540 × 15 ＝ 2² × 3⁴ × 5² ＝ 90²",
                optionAnalysis: {
                  A: "正確！540 ＝ 2² × 3³ × 5，補齊 3 與 5 各一次方得 k ＝ 15。",
                  B: "漏補質因數 3 的一次方。",
                  C: "標準分解式分解錯誤（2³×3²×5 ＝ 360）。",
                  D: "2²×3²×5² ＝ 900 ≠ 540。"
                }
              }
            },
            {
              id: "jh7-1-u2-q3",
              unitId: "jh7-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考素養",
              stem: "學校園遊會準備了 108 顆蘋果與 144 顆橘子，要平分裝進數個相同的禮盒內且剛好分完沒有剩餘，最多可分裝成幾盒？此時每盒共有幾顆水果？",
              options: [
                { label: "A", text: "最多 18 盒，每盒 14 顆" },
                { label: "B", text: "最多 36 盒，每盒 7 顆" },
                { label: "C", text: "最多 36 盒，每盒 12 顆" },
                { label: "D", text: "最多 432 盒，每盒 7 顆" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "將水果平分裝盒，盒數為 108 與 144 的公因數，最多盒數即最大公因數 (108, 144)。",
                  "108 ＝ 2² × 3³，144 ＝ 2⁴ × 3²，故 (108, 144) ＝ 2² × 3² ＝ 36 盒。",
                  "每盒有蘋果 108 ÷ 36 ＝ 3 顆、橘子 144 ÷ 36 ＝ 4 顆，共 3 ＋ 4 ＝ 7 顆。"
                ],
                conceptBasis: "平分分組求最多組數使用最大公因數（GCD）。",
                formula: "(108, 144) ＝ 36 ； 每盒數 ＝ 3 ＋ 4 ＝ 7",
                optionAnalysis: {
                  A: "僅找到公因數 18，並非最大公因數。",
                  B: "正確！最多 36 盒，每盒 3 蘋果＋4 橘子＝7 顆。",
                  C: "誤將每盒數量算成 3 × 4 ＝ 12。",
                  D: "誤求最小公倍數 [108, 144] ＝ 432。"
                }
              }
            },
            {
              id: "jh7-1-u2-q4",
              unitId: "jh7-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分數與指數律",
              stem: "計算 (−2/3)³ ÷ (−4/9) × (−3/2)² 的值為何？",
              options: [
                { label: "A", text: "3/2" },
                { label: "B", text: "−3/2" },
                { label: "C", text: "2/3" },
                { label: "D", text: "−2/3" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "(−2/3)³ ＝ −8/27；(−3/2)² ＝ 9/4。",
                  "原式 ＝ (−8/27) × (−9/4) × (9/4)。",
                  "前兩項相乘：(−8/27) × (−9/4) ＝ 2/3。",
                  "再乘以 9/4：(2/3) × (9/4) ＝ 18/12 ＝ 3/2。"
                ],
                conceptBasis: "先算乘方再由左至右化除為乘（乘倒數），同時檢核負號個數（兩負得正）。",
                formula: "(−8/27) × (−9/4) × (9/4) ＝ 3/2",
                optionAnalysis: {
                  A: "正確！負號共兩個（偶數個）得正，約分後為 3/2。",
                  B: "誤將 (−3/2)² 算成負數，導致正負號錯。",
                  C: "最後一步誤將 3/2 取倒數。",
                  D: "符號與約分皆誤。"
                }
              }
            },
            {
              id: "jh7-1-u2-q5",
              unitId: "jh7-1-u2",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "拔尖推導",
              stem: "已知兩正整數 a、b 的最大公因數為 12，最小公倍數為 180，且兩數皆大於 12（即兩數互不為倍數關係），則 a ＋ b 的值為何？",
              options: [
                { label: "A", text: "96" },
                { label: "B", text: "108" },
                { label: "C", text: "192" },
                { label: "D", text: "84" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "設 a ＝ 12h、b ＝ 12k，其中 h, k 為正整數且 (h, k) ＝ 1。",
                  "由 [a, b] ＝ 12 × h × k ＝ 180，得 h × k ＝ 15。",
                  "因兩數皆大於 12，故 h, k 皆大於 1；將 15 拆成互質兩數乘積，唯一解為 {h, k} ＝ {3, 5}。",
                  "因此兩數為 12×3 ＝ 36 與 12×5 ＝ 60，故 a ＋ b ＝ 36 ＋ 60 ＝ 96。"
                ],
                conceptBasis: "利用互質參數設法 a ＝ dh, b ＝ dk 與 [a, b] ＝ dhk 拆解唯一解。",
                formula: "hk ＝ 180 ÷ 12 ＝ 15 ＝ 3 × 5 ⇒ a ＋ b ＝ 12(3 ＋ 5) ＝ 96",
                optionAnalysis: {
                  A: "正確！36 ＋ 60 ＝ 96。",
                  B: "誤將 h＋k 算成 9。",
                  C: "取了 {h, k} ＝ {1, 15}（即 12 與 180），違反「兩數皆大於 12」。",
                  D: "計算 12 × 8 誤算成 84。"
                }
              }
            },
            {
              id: "jh7-1-u2-q6",
              unitId: "jh7-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・高中先修",
              stem: "[超綱延伸] 利用歐幾里得輾轉相除法求 (667, 437) 的最大公因數，並將分數 437/667 化為最簡分數為何？",
              options: [
                { label: "A", text: "GCD ＝ 19，最簡分數 23/35" },
                { label: "B", text: "GCD ＝ 23，最簡分數 19/29" },
                { label: "C", text: "GCD ＝ 29，最簡分數 15/23" },
                { label: "D", text: "GCD ＝ 1，已為最簡分數" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "667 ＝ 437 × 1 ＋ 230。",
                  "437 ＝ 230 × 1 ＋ 207。",
                  "230 ＝ 207 × 1 ＋ 23。",
                  "207 ＝ 23 × 9 ＋ 0，整除！故 (667, 437) ＝ 23。",
                  "同除以 23：437 ÷ 23 ＝ 19，667 ÷ 23 ＝ 29，得最簡分數 19/29。"
                ],
                conceptBasis: "輾轉相除法反覆以除數除以餘數，可在未知大質因數 23 的情況下迅速求得 GCD。",
                formula: "(667, 437) ＝ (437, 230) ＝ (230, 207) ＝ (207, 23) ＝ 23",
                optionAnalysis: {
                  A: "將 GCD 與分子 19 對調。",
                  B: "正確！GCD ＝ 23，最簡分數 19/29。",
                  C: "將分母 29 誤認為 GCD。",
                  D: "誤以為兩數互質，未察覺共同質因數 23。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 3: jh7-1-u3 (Ch3) ==================== */
        {
          id: "jh7-1-u3",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-1",
          semesterLabel: "七上",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch3",
          title: "一元一次方程式",
          subtitle: "代數式化簡、等量公理移項、折扣／行程／濃度生活素養建模",
          examTags: ["文字符號列式", "同類項化簡", "等量公理", "去分母解方程", "折扣行程建模", "會考核心"],
          summary:
            "從生活數量關係過渡到文字符號代數式化簡，掌握等量公理與移項法則求解一元一次方程式（含分數、小數與括號），並建立折扣利潤、追趕相遇行程與溶液濃度等核心素養建模能力。",
          seniorBridge: {
            title: "銜接高中：含參方程式與分段絕對值討論",
            desc: "七上熟練一元一次方程式與參數解討論後，高中部將擴展至高次多項式方程式、分式方程式與絕對值函數圖形。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練以文字符號列式、同類項合併與去括號化簡，並以等量公理與移項法則求解。",
              keyPoints: [
                {
                  heading: "一元一次式化簡：同類項合併與分配律",
                  content:
                    "代數式中，文字與次方完全相同的項稱為「同類項」（例如 3x 與 −5x；常數項彼此亦為同類項），加減時只需將同類項的係數相加減。去括號時，若括號前為負號或負數，分配乘進去時括號內「每一項」都必須變號。",
                  formula: "a(bx ＋ c) − d(ex − f) ＝ (ab − de)x ＋ (ac ＋ df)",
                  svgCaption: "一元一次式去括號分配律與同類項合併示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一元一次式去括號與同類項合併圖">
  <defs>
    <marker id="jhm7-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#e11d48"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">代數式去括號與同類項合併步驟</text>
  <rect x="34" y="48" width="412" height="44" rx="8" fill="#ffffff" stroke="#3b82f6"/>
  <text x="240" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">化簡：3(2x − 1) − 2(x − 4)</text>
  <path d="M 272 52 Q 296 34 316 52" fill="none" stroke="#e11d48" stroke-width="1.6" marker-end="url(#jhm7-u3-m1)"/>
  <path d="M 272 52 Q 318 26 352 52" fill="none" stroke="#e11d48" stroke-width="1.6" marker-end="url(#jhm7-u3-m1)"/>
  <rect x="34" y="108" width="412" height="44" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="240" y="135" text-anchor="middle" font-size="13" fill="#1e293b">去括號 ＝ <tspan font-weight="700" fill="#2563eb">6x</tspan> <tspan font-weight="700" fill="#0d9488">− 3</tspan> <tspan font-weight="700" fill="#2563eb">− 2x</tspan> <tspan font-weight="700" fill="#e11d48">＋ 8</tspan>（注意 −2 × −4 ＝ ＋8）</text>
  <rect x="34" y="168" width="412" height="44" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="195" text-anchor="middle" font-size="13.5" font-weight="700" fill="#166534">同類項合併 ＝ (6 − 2)x ＋ (−3 ＋ 8) ＝ 4x ＋ 5</text>
  <g class="svg-anno">
    <text x="240" y="236" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">切記：4x 與 5 不是同類項，不可合併成 9x！</text>
  </g>
</svg>`
                },
                {
                  heading: "等量公理與移項法則（天平平衡思維）",
                  content:
                    "方程式就像一座保持水平的天平：等號兩邊同時加上、減去、乘以同一個數，或同時除以同一個「非零」的數，等號依然成立。移項法則即等量公理的捷徑：將一項跨過等號移到另一邊時，加變減、減變加；乘變除、除變乘。最後將所有含 x 項集中一邊、常數項集中另一邊即可解出 x。",
                  formula: "a ＝ b ⇒ a ± c ＝ b ± c ； ac ＝ bc ； a/c ＝ b/c（c ≠ 0）",
                  svgCaption: "天平平衡模型與等量公理移項解方程式示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等量公理天平平衡與移項圖">
  <defs>
    <marker id="jhm7-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">天平平衡原理：解 3x ＋ 5 ＝ 17</text>
  <line x1="70" y1="112" x2="210" y2="112" stroke="#334155" stroke-width="2.4"/>
  <polygon points="140,112 128,136 152,136" fill="#64748b"/>
  <rect x="78" y="80" width="56" height="30" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="106" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">3x ＋ 5</text>
  <rect x="148" y="80" width="54" height="30" rx="5" fill="#fef3c7" stroke="#d97706"/>
  <text x="175" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">17</text>
  <line x1="224" y1="96" x2="256" y2="96" stroke="#0d9488" stroke-width="2" marker-end="url(#jhm7-u3-m2)"/>
  <text x="240" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">同減 5</text>
  <line x1="270" y1="112" x2="410" y2="112" stroke="#334155" stroke-width="2.4"/>
  <polygon points="340,112 328,136 352,136" fill="#64748b"/>
  <rect x="278" y="80" width="54" height="30" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="305" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">3x</text>
  <rect x="348" y="80" width="54" height="30" rx="5" fill="#dcfce7" stroke="#16a34a"/>
  <text x="375" y="100" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">12</text>
  <g class="svg-anno">
    <rect x="36" y="158" width="408" height="80" rx="8" fill="#ffffff" stroke="#0284c7"/>
    <text x="240" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">標準解題四步驟：1. 去分母 → 2. 去括號 → 3. 移項合併 → 4. 係數化為 1</text>
    <text x="240" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">兩邊同除以 3 ⇒ x ＝ 4（驗算：3×4 ＋ 5 ＝ 17 ✓）</text>
    <text x="240" y="226" text-anchor="middle" font-size="10.5" fill="#475569">養成「代入原式驗算」習慣，選擇題可 100% 鎖定滿分</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "解方程式 5x − 3(x − 2) ＝ 14，並將解代回原式驗算是否正確。"
            },
            standard: {
              focus: "熟練含分數與小數係數方程式的去分母技巧，並建立折扣、行程與濃度等會考生活應用模型。",
              keyPoints: [
                {
                  heading: "含分數／小數係數方程式的去分母技巧",
                  content:
                    "解含分數的一元一次方程式時，將等號「兩邊每一項」（包含沒有分母的整數常數項！）同乘以所有分母的最小公倍數，即可一次消去分母化為整係數方程式。務必注意：分數線具有隱形括號效果，去分母後若前方為減號，分子各項展開必須記得變號！",
                  formula: "兩邊同乘 LCM(各分母) → 整數項也要乘 → 分子自動加括號防變號錯",
                  svgCaption: "分數方程式去分母「三大易錯防呆點」示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分數方程式去分母步驟圖">
  <defs>
    <marker id="jhm7-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">分數方程式去分母標準示範</text>
  <rect x="34" y="46" width="412" height="42" rx="8" fill="#ffffff" stroke="#3b82f6"/>
  <text x="240" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">原式：(2x ＋ 1)/3 − (x − 2)/2 ＝ 1</text>
  <text x="240" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#2563eb">↓ 兩邊同乘分母 LCM [3, 2] ＝ 6（常數項 1 也要乘 6！）</text>
  <rect x="34" y="116" width="412" height="42" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="240" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">2(2x ＋ 1) − 3(x − 2) ＝ 6</text>
  <rect x="34" y="170" width="412" height="40" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="195" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">4x ＋ 2 − 3x ＋ 6 ＝ 6  ⇒  x ＋ 8 ＝ 6  ⇒  x ＝ −2</text>
  <g class="svg-anno">
    <text x="240" y="234" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">紅燈區：右邊常數 1 漏乘 6，或 −3(x−2) 忘記變號成 ＋6，皆會前功盡棄！</text>
  </g>
</svg>`
                },
                {
                  heading: "生活素養建模：折扣利潤、行程追趕與溶液濃度",
                  content:
                    "應用題解題黃金口訣「設、列、解、驗」：先設適當未知數 x，再抓題目中的「不變量」或「相等關係」列式。三大必考模型：(1) 折扣利潤：售價 ＝ 定價 × 折數，利潤 ＝ 售價 − 成本；(2) 行程問題：距離 ＝ 速率 × 時間（相向而行看速度和、同向追趕看速度差）；(3) 濃度問題：溶質重 ＝ 溶液重 × 濃度%，稀釋加水時「溶質重不變」。",
                  formula: "售價 ＝ 定價 × 折數 ； 距離 ＝ 速率 × 時間 ； 溶質 ＝ 溶液 × 濃度%",
                  svgCaption: "會考三大生活素養應用題核心等量關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生活素養建模三大模型圖">
  <defs>
    <linearGradient id="jhm7-u3-m4" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f8fafc"/>
      <stop offset="100%" stop-color="#e2e8f0"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">一元一次方程式三大會考素養模型</text>
  <rect x="20" y="48" width="140" height="140" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="90" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1. 折扣利潤</text>
  <text x="90" y="100" text-anchor="middle" font-size="11" fill="#78350f">定價＝成本×(1+加數)</text>
  <text x="90" y="124" text-anchor="middle" font-size="11" fill="#78350f">售價＝定價×折數</text>
  <text x="90" y="148" text-anchor="middle" font-size="11" fill="#78350f">利潤＝售價−成本</text>
  <text x="90" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">八折＝×0.8</text>
  <rect x="170" y="48" width="140" height="140" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">2. 行程追趕</text>
  <text x="240" y="100" text-anchor="middle" font-size="11" fill="#1e3a8a">距離 ＝ 速率 × 時間</text>
  <text x="240" y="124" text-anchor="middle" font-size="11" fill="#1e3a8a">相遇：甲距＋乙距＝總距</text>
  <text x="240" y="148" text-anchor="middle" font-size="11" fill="#1e3a8a">追上：快距−慢距＝初距</text>
  <text x="240" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">注意統一單位！</text>
  <rect x="320" y="48" width="140" height="140" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="390" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. 溶液濃度</text>
  <text x="390" y="100" text-anchor="middle" font-size="11" fill="#14532d">鹽重＝鹽水×濃度%</text>
  <text x="390" y="124" text-anchor="middle" font-size="11" fill="#14532d">加水稀釋：鹽重不變</text>
  <text x="390" y="148" text-anchor="middle" font-size="11" fill="#14532d">混合：總鹽＝甲鹽＋乙鹽</text>
  <text x="390" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">抓「不變量」列式</text>
  <g class="svg-anno">
    <rect x="20" y="202" width="440" height="40" rx="7" fill="url(#jhm7-u3-m4)" stroke="#64748b"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">驗算檢查：解出 x 後須確認是否符合生活合理性（如人數必為正整數、距離非負）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "某商品依成本加四成作為定價，再以定價打八折出售，結果賺了 180 元，求此商品的成本為何？"
            },
            advanced: {
              focus: "討論含參數方程式 ax ＝ b 的三種解結構，並銜接高中含絕對值方程式之分段討論法。",
              keyPoints: [
                {
                  heading: "含參數一元一次方程式 ax ＝ b 的解討論",
                  content:
                    "將含參數的方程式整理成標準形 ax ＝ b 後，不可草率直接同除以 a，必須先檢驗係數 a 是否可能為 0：(1) 當 a ≠ 0 時，有唯一解 x ＝ b/a；(2) 當 a ＝ 0 且 b ≠ 0 時，等式成為 0·x ＝ b（矛盾），故「無解」；(3) 當 a ＝ 0 且 b ＝ 0 時，等式成為 0·x ＝ 0（恆成立），故「無限多解（任意數皆為解）」。",
                  formula: "ax ＝ b ： a ≠ 0（唯一解）｜ a ＝ 0, b ≠ 0（無解）｜ a ＝ 0, b ＝ 0（無限多解）",
                  svgCaption: "含參數方程式 ax ＝ b 的三種解分類決策樹",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="含參數方程式解分類決策樹">
  <defs>
    <marker id="jhm7-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">參數方程式 ax ＝ b 解的分類樹</text>
  <rect x="165" y="44" width="150" height="36" rx="8" fill="#1e293b"/>
  <text x="240" y="67" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">標準形：a · x ＝ b</text>
  <line x1="200" y1="80" x2="108" y2="116" stroke="#475569" stroke-width="1.6" marker-end="url(#jhm7-u3-m5)"/>
  <line x1="280" y1="80" x2="352" y2="116" stroke="#475569" stroke-width="1.6" marker-end="url(#jhm7-u3-m5)"/>
  <rect x="26" y="120" width="156" height="66" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="104" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">a ≠ 0</text>
  <text x="104" y="168" text-anchor="middle" font-size="12" fill="#14532d">唯一解：x ＝ b / a</text>
  <rect x="292" y="114" width="120" height="30" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="352" y="133" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">a ＝ 0</text>
  <line x1="322" y1="144" x2="262" y2="174" stroke="#475569" stroke-width="1.6" marker-end="url(#jhm7-u3-m5)"/>
  <line x1="382" y1="144" x2="404" y2="174" stroke="#475569" stroke-width="1.6" marker-end="url(#jhm7-u3-m5)"/>
  <rect x="196" y="178" width="126" height="58" rx="8" fill="#fee2e2" stroke="#e11d48"/>
  <text x="259" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">b ≠ 0 (0x ＝ b)</text>
  <text x="259" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#9f1239">無解</text>
  <rect x="334" y="178" width="126" height="58" rx="8" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="397" y="200" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">b ＝ 0 (0x ＝ 0)</text>
  <text x="397" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">無限多解</text>
  <g class="svg-anno">
    <text x="104" y="216" text-anchor="middle" font-size="10.5" fill="#475569">例：(k−2)x ＝ k²−4</text>
    <text x="104" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">當 k ＝ 2 時無限多解</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 含絕對值一元一次方程式與分段檢驗",
                  isExtended: true,
                  content:
                    "解形如 |ax ＋ b| ＝ c 的方程式時：若 c ＜ 0 則直接無解；若 c ＝ 0 則僅一解 ax ＋ b ＝ 0；若 c ＞ 0 則拆成 ax ＋ b ＝ c 或 ax ＋ b ＝ −c 兩條一次方程求解。進階遇 |ax ＋ b| ＝ cx ＋ d（右式亦含未知數）時，解出候選根後必須「代回檢驗右式 cx ＋ d ≥ 0」，排除增根！",
                  formula: "|ax ＋ b| ＝ c（c ＞ 0）⇔ ax ＋ b ＝ ±c ； 遇右式含 x 必驗右式 ≥ 0",
                  svgCaption: "含絕對值方程式 |2x − 3| ＝ 5 幾何對稱雙解示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="含絕對值一元一次方程式雙解圖">
  <defs>
    <marker id="jhm7-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 解絕對值方程式 |2x − 3| ＝ 5</text>
  <line x1="40" y1="120" x2="440" y2="120" stroke="#475569" stroke-width="2" marker-end="url(#jhm7-u3-m6)"/>
  <circle cx="115" cy="120" r="5.5" fill="#e11d48"/>
  <circle cx="240" cy="120" r="4.5" fill="#0f172a"/>
  <circle cx="365" cy="120" r="5.5" fill="#2563eb"/>
  <path d="M 115 104 Q 177 66 240 104" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 2"/>
  <path d="M 240 104 Q 302 66 365 104" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 2"/>
  <text x="115" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">x ＝ −1</text>
  <text x="240" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">中心 1.5</text>
  <text x="365" y="144" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">x ＝ 4</text>
  <g class="svg-anno">
    <text x="177" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">2x − 3 ＝ −5</text>
    <text x="302" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">2x − 3 ＝ ＋5</text>
    <rect x="34" y="172" width="412" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">雙解對稱性：兩解之和 (−1 ＋ 4) ÷ 2 ＝ 1.5，恰為 2x − 3 ＝ 0 的零點！</text>
    <text x="240" y="220" text-anchor="middle" font-size="11" fill="#78350f">若遇 |2x − 3| ＝ x − 4，拆解後務必檢查 x − 4 ≥ 0，否則為無效增根</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若方程式 (a − 3)x ＋ 2b ＝ 8 有無限多組解，則 a ＋ b 的值為何？"
            }
          },
          confusions: [
            {
              title: "「化簡代數式」vs.「解方程式」去分母紅線",
              subtitle: "學生最常在化簡題把分母偷偷乘不見，造成結果放大數倍",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["有無等號", "化簡 (x+1)/2 ＋ (x−1)/3 時直接同乘 6 寫成 3(x+1)+2(x−1)", "化簡「沒有等號」，不可去分母！只能通分寫成 [3(x+1)+2(x−1)] / 6 ＝ (5x+1)/6"],
                ["方程式去分母", "解 (x+1)/2 ＝ 3 時只乘左邊忘記乘右邊常數 3", "解方程式「有等號」，等量公理須對等號兩邊「每一項」同乘 6"],
                ["小數係數整理", "解 0.2x ＋ 1 ＝ 0.5 時把整數 1 漏乘 10", "兩邊同乘 10 得 2x ＋ 10 ＝ 5，絕非 2x ＋ 1 ＝ 5"]
              ],
              tip: "先看有沒有「＝」號：有等號才能去分母；沒等號只能乖乖通分保留分母！"
            },
            {
              title: "商業折扣「加三成、打八折、減 20%」基準量辨析",
              subtitle: "誤把「加兩成再打八折」當成原價沒變",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["加兩成再打八折", "以為 ＋20% 再 −20% 剛好回到成本價", "1 × 1.2 × 0.8 ＝ 0.96，反而比成本虧了 4%！因為打折基準已變成定價"],
                ["打八五折 vs 折 15%", "把「打八五折」算成 × 0.15", "打八五折是付原價的 85%（× 0.85）；便宜 15% 才是減去 0.15 倍"],
                ["「多 20%」與「少 20%」", "以為甲比乙多 20% 就等於乙比甲少 20%", "甲 ＝ 1.2 乙 ⇒ 乙 ＝ 甲/1.2 ≈ 0.833 甲，乙僅比甲少 16.7%"]
              ],
              tip: "永遠圈出「比誰」或「依誰」，「比」字後面的對象就是基準量（分母／乘數主體）！"
            }
          ],
          questions: [
            {
              id: "jh7-1-u3-q1",
              unitId: "jh7-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎化簡",
              stem: "化簡代數式 (2x − 1)/3 − (x − 4)/2 的結果為何？",
              options: [
                { label: "A", text: "(x ＋ 10)/6" },
                { label: "B", text: "(x − 14)/6" },
                { label: "C", text: "x ＋ 10" },
                { label: "D", text: "(x − 10)/6" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "化簡代數式無等號，不可去分母，須通分至公分母 6。",
                  "原式 ＝ [2(2x − 1) − 3(x − 4)] / 6 ＝ (4x − 2 − 3x ＋ 12) / 6 ＝ (x ＋ 10)/6。"
                ],
                conceptBasis: "代數式化簡須保留公分母，且第二項分子前有負號，展開須全項變號。",
                formula: "[2(2x − 1) − 3(x − 4)] / 6 ＝ (x ＋ 10)/6",
                optionAnalysis: {
                  A: "正確！通分並正確變號得 (x ＋ 10)/6。",
                  B: "展開 −3(x − 4) 時未將 −4 變號，錯算成 −2 − 12 ＝ −14。",
                  C: "誤將代數式當作方程式直接把分母 6 消去。",
                  D: "常數項符號算錯。"
                }
              }
            },
            {
              id: "jh7-1-u3-q2",
              unitId: "jh7-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎解方程",
              stem: "解一元一次方程式 4(x − 2) − 3 ＝ 2(x ＋ 3) ＋ 1，則 x ＝？",
              options: [
                { label: "A", text: "6" },
                { label: "B", text: "9" },
                { label: "C", text: "3" },
                { label: "D", text: "−2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "去括號：4x − 8 − 3 ＝ 2x ＋ 6 ＋ 1。",
                  "兩邊各自合併：4x − 11 ＝ 2x ＋ 7。",
                  "移項：4x − 2x ＝ 7 ＋ 11 ⇒ 2x ＝ 18 ⇒ x ＝ 9。"
                ],
                conceptBasis: "依序去括號、合併同類項、移項變號、係數化 1。",
                formula: "4x − 11 ＝ 2x ＋ 7 ⇒ x ＝ 9",
                optionAnalysis: {
                  A: "右式展開漏算常數 ＋1 或移項計算錯。",
                  B: "正確！代入驗算：左 ＝ 4(7) − 3 ＝ 25，右 ＝ 2(12) ＋ 1 ＝ 25。",
                  C: "移項時未將 −11 變號，錯算成 2x ＝ 7 − 11 ＋ …。",
                  D: "移項與展開符號出錯。"
                }
              }
            },
            {
              id: "jh7-1-u3-q3",
              unitId: "jh7-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考素養・折扣",
              stem: "某文具店將一批進貨成本為 x 元的筆記本，依成本加五成作為定價，週年慶再以定價打八折出售，結果每本賺了 24 元。請問每本筆記本的成本為何？",
              options: [
                { label: "A", text: "80 元" },
                { label: "B", text: "100 元" },
                { label: "C", text: "120 元" },
                { label: "D", text: "150 元" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定價 ＝ x × (1 ＋ 0.5) ＝ 1.5x。",
                  "售價 ＝ 1.5x × 0.8 ＝ 1.2x。",
                  "利潤 ＝ 售價 − 成本 ⇒ 1.2x − x ＝ 24 ⇒ 0.2x ＝ 24 ⇒ x ＝ 120 元。"
                ],
                conceptBasis: "折扣利潤建模須依序由成本推出定價，再乘折數得售價，最後扣成本得利潤。",
                formula: "1.5x × 0.8 − x ＝ 24 ⇒ 0.2x ＝ 24 ⇒ x ＝ 120",
                optionAnalysis: {
                  A: "誤以為賺 30%，算成 24 ÷ 0.3 ＝ 80。",
                  B: "誤將售價當作 1.24x。",
                  C: "正確！成本 120 元，定價 180 元，八折售價 144 元，恰賺 24 元。",
                  D: "誤將 1.5 × 0.8 算成 1.16。"
                }
              }
            },
            {
              id: "jh7-1-u3-q4",
              unitId: "jh7-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考素養・濃度",
              stem: "實驗室有濃度 15% 的食鹽水 200 公克，若想將其稀釋成濃度 10% 的食鹽水，應再加入多少公克的純水？",
              options: [
                { label: "A", text: "50 公克" },
                { label: "B", text: "100 公克" },
                { label: "C", text: "150 公克" },
                { label: "D", text: "300 公克" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "設加入純水 x 公克，稀釋過程中「食鹽（溶質）重不變」。",
                  "原有食鹽重 ＝ 200 × 15% ＝ 30 公克。",
                  "稀釋後總鹽水重為 (200 ＋ x) 公克，故 (200 ＋ x) × 10% ＝ 30。",
                  "解得 200 ＋ x ＝ 300 ⇒ x ＝ 100 公克。"
                ],
                conceptBasis: "溶液加水稀釋問題的核心不變量為「溶質重不變」。",
                formula: "200 × 15% ＝ (200 ＋ x) × 10% ⇒ x ＝ 100",
                optionAnalysis: {
                  A: "誤以濃度差 5% 直接比例估算。",
                  B: "正確！加入 100 公克純水後總重 300 公克，30/300 ＝ 10%。",
                  C: "計算 300 − 200 誤算。",
                  D: "把稀釋後的總鹽水重 300 公克當成加水量。"
                }
              }
            },
            {
              id: "jh7-1-u3-q5",
              unitId: "jh7-1-u3",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "拔尖參數討論",
              stem: "已知關於 x 的方程式 (2k − 6)x ＋ 5 ＝ 3x ＋ m 無解，則常數 k 與 m 必須滿足下列何種條件？",
              options: [
                { label: "A", text: "k ＝ 9/2 且 m ≠ 5" },
                { label: "B", text: "k ＝ 9/2 且 m ＝ 5" },
                { label: "C", text: "k ＝ 3 且 m ≠ 5" },
                { label: "D", text: "k ≠ 9/2 且 m ＝ 5" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "移項整理為標準形 ax ＝ b：(2k − 6 − 3)x ＝ m − 5，即 (2k − 9)x ＝ m − 5。",
                  "方程式無解的充要條件為「x 項係數為 0，且常數項不為 0」。",
                  "故 2k − 9 ＝ 0 ⇒ k ＝ 9/2，且 m − 5 ≠ 0 ⇒ m ≠ 5。"
                ],
                conceptBasis: "一元一次標準形 ax ＝ b 無解 ⇔ a ＝ 0 且 b ≠ 0。",
                formula: "(2k − 9)x ＝ m − 5 無解 ⇔ k ＝ 9/2, m ≠ 5",
                optionAnalysis: {
                  A: "正確！0·x ＝ m − 5 (≠ 0) 產生矛盾而無解。",
                  B: "此條件會使 0·x ＝ 0，為無限多解而非無解。",
                  C: "移項時忘記把右邊的 3x 減掉。",
                  D: "a ≠ 0 時必有唯一解。"
                }
              }
            },
            {
              id: "jh7-1-u3-q6",
              unitId: "jh7-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・高中先修",
              stem: "[超綱延伸] 關於實數 x 的絕對值方程式 |3x − 5| ＝ x ＋ 1，其所有解之和為何？",
              options: [
                { label: "A", text: "3" },
                { label: "B", text: "4" },
                { label: "C", text: "2" },
                { label: "D", text: "1" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "絕對值非負，故右式必滿足 x ＋ 1 ≥ 0（即 x ≥ −1）。",
                  "拆成兩種情況：(1) 3x − 5 ＝ x ＋ 1 ⇒ 2x ＝ 6 ⇒ x ＝ 3（符合 x ≥ −1，合格）。",
                  "(2) 3x − 5 ＝ −(x ＋ 1) ⇒ 3x − 5 ＝ −x − 1 ⇒ 4x ＝ 4 ⇒ x ＝ 1（符合 x ≥ −1，合格）。",
                  "兩解皆合格，總和為 3 ＋ 1 ＝ 4。"
                ],
                conceptBasis: "解 |A| ＝ B 時拆成 A ＝ B 或 A ＝ −B，並檢驗 B ≥ 0 排除增根。",
                formula: "3x − 5 ＝ ±(x ＋ 1) 且 x ＋ 1 ≥ 0 ⇒ x ＝ 3 或 1",
                optionAnalysis: {
                  A: "漏掉第二種負號情況的解 x ＝ 1。",
                  B: "正確！兩解為 3 與 1，和為 4。",
                  C: "誤算第二解為 −1。",
                  D: "僅算得 x ＝ 1。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "jh7-2",
      semesterLabel: "七下",
      bookTitle: "國中數學七下：二元聯立、直角坐標、比例與不等式",
      units: [
        /* ==================== Unit 4: jh7-2-u1 (Ch4) ==================== */
        {
          id: "jh7-2-u1",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch4",
          title: "二元一次聯立方程式",
          subtitle: "代入／加減消去法、無解與無限多組解、聯立生活建模",
          examTags: ["二元一次式", "代入消去法", "加減消去法", "無解與無限多解", "聯立生活建模", "會考必考"],
          summary:
            "認識雙未知數的數對解概念，靈活運用「代入消去法」與「加減消去法」將二元降階為一元求解；並掌握由係數比例判斷唯一解、無解與無限多組解，以及票價、位值與流水船速等聯立素養建模。",
          seniorBridge: {
            title: "銜接高中：二階行列式、克拉瑪公式與矩陣",
            desc: "七下熟練二元聯立消元與解結構判別後，高中部將以二階行列式 Δ 與克拉瑪公式系統化處理線性方程組與幾何面積。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "理解二元一次方程式的數對解意義，並在係數為 ±1 時熟練「代入消去法」。",
              keyPoints: [
                {
                  heading: "二元一次方程式與聯立共同解（數對概念）",
                  content:
                    "含有兩個未知數（如 x, y）且未知數最高次數皆為 1 的等式，稱為二元一次方程式。單一一條二元一次方程式在實數範圍內有「無限多組解」；將兩條方程式聯立起來，同時滿足兩式的數對 (x, y) 即為聯立方程式的共同解。",
                  formula: "同時滿足 a₁x ＋ b₁y ＝ c₁ 與 a₂x ＋ b₂y ＝ c₂ 之數對 (x, y)",
                  svgCaption: "單一方程式多組解與聯立方程式共同解交集示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二元一次聯立方程式共同解集合圖">
  <defs>
    <linearGradient id="jhm7-u4-m1" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#dbeafe"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">聯立方程式＝兩條方程式解集合的「交集」</text>
  <ellipse cx="164" cy="126" rx="116" ry="64" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.8"/>
  <ellipse cx="316" cy="126" rx="116" ry="64" fill="#dcfce7" fill-opacity="0.7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="112" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">x ＋ y ＝ 5 的解</text>
  <text x="112" y="122" text-anchor="middle" font-size="11" fill="#1e3a8a">(0, 5), (1, 4)</text>
  <text x="112" y="144" text-anchor="middle" font-size="11" fill="#1e3a8a">(2, 3), (5, 0)...</text>
  <text x="368" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">x − y ＝ 1 的解</text>
  <text x="368" y="122" text-anchor="middle" font-size="11" fill="#14532d">(1, 0), (2, 1)</text>
  <text x="368" y="144" text-anchor="middle" font-size="11" fill="#14532d">(4, 3), (5, 4)...</text>
  <rect x="204" y="106" width="72" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="240" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">共同解</text>
  <text x="240" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">(3, 2)</text>
  <g class="svg-anno">
    <rect x="30" y="202" width="420" height="38" rx="7" fill="url(#jhm7-u4-m1)" stroke="#0284c7"/>
    <text x="240" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">核心消元思想：把「二元（兩未知數）」消去一個變數，降階成「一元一次」！</text>
  </g>
</svg>`
                },
                {
                  heading: "代入消去法（係數為 ±1 時首選）",
                  content:
                    "當聯立方程式中，有一式已經寫成 y ＝ ax ＋ b（或 x ＝ ay ＋ b），或某未知數係數為 1 或 −1 時，使用「代入消去法」最快：將該未知數以另一未知數的式子取代並「加上括號」代入另一式，即可消去一個未知數，求出第一解後再代回原式得另一解。",
                  formula: "由 (1) 得 y ＝ 2x − 1 → 加括號代入 (2) → 解出 x → 回代求 y",
                  svgCaption: "代入消去法標準三步驟流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="代入消去法流程圖">
  <defs>
    <marker id="jhm7-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">代入消去法範例：{ y ＝ 2x − 1 ； 3x ＋ 2y ＝ 12 }</text>
  <rect x="24" y="52" width="128" height="106" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="88" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">步驟 1：找孤立項</text>
  <text x="88" y="102" text-anchor="middle" font-size="11.5" fill="#0f172a">式 (1) 已有</text>
  <text x="88" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#be123c">y ＝ (2x − 1)</text>
  <text x="88" y="146" text-anchor="middle" font-size="10.5" fill="#1e3a8a">務必加上括號！</text>
  <line x1="152" y1="105" x2="174" y2="105" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jhm7-u4-m2)"/>
  <rect x="178" y="52" width="142" height="106" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="249" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">步驟 2：代入解 x</text>
  <text x="249" y="100" text-anchor="middle" font-size="11" fill="#0f172a">3x ＋ 2(2x − 1) ＝ 12</text>
  <text x="249" y="122" text-anchor="middle" font-size="11" fill="#0f172a">7x − 2 ＝ 12</text>
  <text x="249" y="144" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">x ＝ 2</text>
  <line x1="320" y1="105" x2="342" y2="105" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jhm7-u4-m2)"/>
  <rect x="346" y="52" width="110" height="106" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="401" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">步驟 3：回代求 y</text>
  <text x="401" y="102" text-anchor="middle" font-size="11" fill="#0f172a">代回式 (1)：</text>
  <text x="401" y="124" text-anchor="middle" font-size="11.5" fill="#0f172a">y ＝ 2(2) − 1</text>
  <text x="401" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">y ＝ 3</text>
  <g class="svg-anno">
    <rect x="24" y="180" width="432" height="58" rx="8" fill="#ffffff" stroke="#64748b"/>
    <text x="240" y="204" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">驗算：代入式 (2) → 3(2) ＋ 2(3) ＝ 6 ＋ 6 ＝ 12 ✓</text>
    <text x="240" y="226" text-anchor="middle" font-size="11" fill="#475569">防呆原則：由式 (1) 變形得到的式子，必須代入「式 (2)」，不可代回式 (1) 自己！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "用代入消去法解聯立方程式：{ x ＝ 3y − 2 ； 2x − 5y ＝ 1 }。"
            },
            standard: {
              focus: "熟練加減消去法（最小公倍數對齊係數），並掌握票價、數字位值與流水船速等聯立建模。",
              keyPoints: [
                {
                  heading: "加減消去法：同號相減、異號相加",
                  content:
                    "當兩條方程式的 x 或 y 係數都不為 ±1 時，選取係數最小公倍數較小的一組未知數，分別將兩式同乘適當倍數，使該未知數的係數絕對值相等。若調整後兩式該項「同號」，則兩式相減；若「異號」，則兩式相加，即可瞬間消去該未知數。",
                  formula: "調整係數絕對值相同 → 同號相減、異號相加 → 消去一元",
                  svgCaption: "加減消去法乘倍對齊係數與消元示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="加減消去法對齊係數示範圖">
  <defs>
    <marker id="jhm7-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">加減消去法示範：{ 2x ＋ 3y ＝ 13 ； 3x − 2y ＝ 0 }</text>
  <rect x="28" y="46" width="184" height="82" rx="8" fill="#ffffff" stroke="#3b82f6"/>
  <text x="120" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">對齊 y 係數（LCM＝6）</text>
  <text x="120" y="94" text-anchor="middle" font-size="12" fill="#0f172a">(1)×2：4x ＋ 6y ＝ 26</text>
  <text x="120" y="116" text-anchor="middle" font-size="12" fill="#0f172a">(2)×3：9x − 6y ＝ 0</text>
  <line x1="212" y1="87" x2="244" y2="87" stroke="#0d9488" stroke-width="2" marker-end="url(#jhm7-u4-m3)"/>
  <text x="228" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">相加</text>
  <rect x="248" y="46" width="204" height="82" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="350" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">異號相加消去 6y</text>
  <text x="350" y="94" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">13x ＝ 26  ⇒  x ＝ 2</text>
  <text x="350" y="116" text-anchor="middle" font-size="12" fill="#14532d">代回 (2)：6 − 2y ＝ 0 ⇒ y ＝ 3</text>
  <g class="svg-anno">
    <rect x="28" y="148" width="424" height="90" rx="8" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">進階秒殺技：對稱大係數聯立（例：19x ＋ 21y ＝ 59 ； 21x ＋ 19y ＝ 61）</text>
    <text x="240" y="196" text-anchor="middle" font-size="11.5" fill="#78350f">不要硬乘！直接「兩式相加」得 40(x＋y) ＝ 120 ⇒ x＋y ＝ 3</text>
    <text x="240" y="218" text-anchor="middle" font-size="11.5" fill="#78350f">再「兩式相減」得 2(x−y) ＝ 2 ⇒ x−y ＝ 1，瞬間解出 x ＝ 2, y ＝ 1！</text>
  </g>
</svg>`
                },
                {
                  heading: "二元聯立生活建模：位值、票價與流水船速",
                  content:
                    "當題目同時存在兩個未知量與兩組等量條件時，設雙未知數 x、y 列聯立方程遠比單未知數直觀。三大高頻模型：(1) 兩位數數值＝10x ＋ y，對調後為 10y ＋ x；(2) 全票／優待票張數和與總金額聯立；(3) 流水行船：順流船速＝靜水船速 ＋ 水流速率，逆流船速＝靜水船速 − 水流速率。",
                  formula: "兩位數 ＝ 10x ＋ y ； 順流速 ＝ v船 ＋ v水 ； 逆流速 ＝ v船 − v水",
                  svgCaption: "二元聯立三大會考素養模型對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二元聯立生活建模三大模型圖">
  <defs>
    <linearGradient id="jhm7-u4-m4" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f0fdfa"/>
      <stop offset="100%" stop-color="#eff6ff"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">二元一次聯立方程式三大生活建模</text>
  <rect x="20" y="48" width="140" height="136" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">1. 數字位值模型</text>
  <text x="90" y="100" text-anchor="middle" font-size="11" fill="#1e3a8a">十位 x、個位 y</text>
  <text x="90" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">原數 ＝ 10x ＋ y</text>
  <text x="90" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">對調 ＝ 10y ＋ x</text>
  <text x="90" y="170" text-anchor="middle" font-size="10.5" fill="#1d4ed8">兩數差必為 9 倍數</text>
  <rect x="170" y="48" width="140" height="136" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2. 雞兔／票價模型</text>
  <text x="240" y="100" text-anchor="middle" font-size="11" fill="#14532d">條件一：總個數</text>
  <text x="240" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">x ＋ y ＝ N</text>
  <text x="240" y="148" text-anchor="middle" font-size="11" fill="#14532d">條件二：總金額</text>
  <text x="240" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">ax ＋ by ＝ M</text>
  <rect x="320" y="48" width="140" height="136" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="390" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 流水行船模型</text>
  <text x="390" y="100" text-anchor="middle" font-size="11" fill="#78350f">靜水 x、水流 y</text>
  <text x="390" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">順流 ＝ x ＋ y</text>
  <text x="390" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">逆流 ＝ x − y</text>
  <text x="390" y="170" text-anchor="middle" font-size="10.5" fill="#b45309">x ＝ (順＋逆)/2</text>
  <g class="svg-anno">
    <rect x="20" y="198" width="440" height="44" rx="7" fill="url(#jhm7-u4-m4)" stroke="#0284c7"/>
    <text x="240" y="224" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">秘訣：列完式後先檢視兩組條件的「單位是否一致」，並確認最後題目問的是 x、y 還是 x＋y！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "一艘渡輪順流航行 48 公里需 2 小時，逆流返回原處需 3 小時，求此渡輪靜水船速與水流速率各為何？"
            },
            advanced: {
              focus: "由係數比例判斷聯立方程解的結構，並銜接高中二階行列式與克拉瑪公式（Cramer's Rule）。",
              keyPoints: [
                {
                  heading: "係數比例判別聯立方程式解的結構",
                  content:
                    "對標準形聯立方程式 a₁x ＋ b₁y ＝ c₁ 與 a₂x ＋ b₂y ＝ c₂（設係數均非零）：(1) 若 a₁/a₂ ≠ b₁/b₂，兩直線相交於一點，有「唯一解」；(2) 若 a₁/a₂ ＝ b₁/b₂ ≠ c₁/c₂，兩直線平行不相交，為「無解」；(3) 若 a₁/a₂ ＝ b₁/b₂ ＝ c₁/c₂，兩直線完全重合，有「無限多組解」。",
                  formula: "a₁/a₂ ≠ b₁/b₂（唯一解）｜ ＝ ≠（無解）｜ ＝ ＝（無限多組解）",
                  svgCaption: "聯立方程式係數比例與幾何兩直線關係三態對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="係數比例判別聯立解三態圖">
  <defs>
    <marker id="jhm7-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">二元一次聯立方程式解的三種結構</text>
  <rect x="20" y="48" width="140" height="148" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="90" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">恰有一組解</text>
  <line x1="46" y1="138" x2="134" y2="86" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="46" y1="86" x2="134" y2="138" stroke="#e11d48" stroke-width="2.2"/>
  <circle cx="90" cy="112" r="4.5" fill="#0f172a"/>
  <text x="90" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">a₁/a₂ ≠ b₁/b₂</text>
  <text x="90" y="184" text-anchor="middle" font-size="10.5" fill="#15803d">兩直線相交一點</text>
  <rect x="170" y="48" width="140" height="148" rx="8" fill="#fee2e2" stroke="#e11d48"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">無解</text>
  <line x1="196" y1="128" x2="284" y2="86" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="196" y1="148" x2="284" y2="106" stroke="#e11d48" stroke-width="2.2"/>
  <text x="240" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#9f1239">a₁/a₂ ＝ b₁/b₂ ≠ c₁/c₂</text>
  <text x="240" y="184" text-anchor="middle" font-size="10.5" fill="#be123c">兩直線平行不相交</text>
  <rect x="320" y="48" width="140" height="148" rx="8" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="390" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">無限多組解</text>
  <line x1="346" y1="136" x2="434" y2="88" stroke="#2563eb" stroke-width="4.5"/>
  <line x1="346" y1="136" x2="434" y2="88" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 4"/>
  <text x="390" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">a₁/a₂ ＝ b₁/b₂ ＝ c₁/c₂</text>
  <text x="390" y="184" text-anchor="middle" font-size="10.5" fill="#4338ca">兩直線完全重合</text>
  <g class="svg-anno">
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">寫出比例前務必先把兩式對齊成 ax ＋ by ＝ c 的相同順序，才不會把 x、y 係數比反！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 二階行列式與克拉瑪公式（Cramer's Rule）",
                  isExtended: true,
                  content:
                    "銜接高中線性代數：定義二階行列式 |a b; c d| ＝ ad − bc（主對角線積減副對角線積）。對聯立方程式 a₁x ＋ b₁y ＝ c₁、a₂x ＋ b₂y ＝ c₂，令係數行列式 Δ ＝ a₁b₂ − a₂b₁，Δₓ ＝ c₁b₂ − c₂b₁，Δᵧ ＝ a₁c₂ − a₂c₁。當 Δ ≠ 0 時，直接給出唯一解 x ＝ Δₓ/Δ、y ＝ Δᵧ/Δ；當 Δ ＝ 0 且 Δₓ＝Δᵧ＝0 時為無限多組解。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mo>=</mo><msub><mi>a</mi><mn>1</mn></msub><msub><mi>b</mi><mn>2</mn></msub><mo>−</mo><msub><mi>a</mi><mn>2</mn></msub><msub><mi>b</mi><mn>1</mn></msub><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>x</mi><mo>=</mo><mfrac><msub><mi>Δ</mi><mi>x</mi></msub><mi>Δ</mi></mfrac><mspace width="0.4em"/><mo>,</mo><mspace width="0.4em"/><mi>y</mi><mo>=</mo><mfrac><msub><mi>Δ</mi><mi>y</mi></msub><mi>Δ</mi></mfrac><mspace width="0.4em"/><mo>(</mo><mi>Δ</mi><mo>≠</mo><mn>0</mn><mo>)</mo></mrow></math>',
                  svgCaption: "二階行列式交叉相減法則與克拉瑪公式架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二階行列式與克拉瑪公式圖">
  <defs>
    <marker id="jhm7-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 二階行列式 Δ 與克拉瑪公式</text>
  <rect x="28" y="48" width="194" height="122" rx="8" fill="#ffffff" stroke="#3b82f6"/>
  <text x="125" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">二階行列式計算</text>
  <line x1="80" y1="86" x2="80" y2="138" stroke="#0f172a" stroke-width="2"/>
  <line x1="170" y1="86" x2="170" y2="138" stroke="#0f172a" stroke-width="2"/>
  <text x="104" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">a₁</text>
  <text x="146" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">b₁</text>
  <text x="104" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">a₂</text>
  <text x="146" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">b₂</text>
  <line x1="112" y1="108" x2="138" y2="126" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="138" y1="108" x2="112" y2="126" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2"/>
  <text x="125" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Δ ＝ a₁b₂ − a₂b₁</text>
  <rect x="242" y="48" width="210" height="122" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="347" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">克拉瑪公式直解</text>
  <text x="347" y="96" text-anchor="middle" font-size="11.5" fill="#1e293b">Δₓ ＝ c₁b₂ − c₂b₁（常數換 x 欄）</text>
  <text x="347" y="120" text-anchor="middle" font-size="11.5" fill="#1e293b">Δᵧ ＝ a₁c₂ − a₂c₁（常數換 y 欄）</text>
  <text x="347" y="150" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">x ＝ Δₓ / Δ ， y ＝ Δᵧ / Δ</text>
  <g class="svg-anno">
    <rect x="28" y="186" width="424" height="54" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">優勢：含字母參數的聯立方程（如 kx ＋ 2y ＝ 5）無須分母有理化消元，</text>
    <text x="240" y="228" text-anchor="middle" font-size="11" fill="#047857">只需算 Δ ＝ 0 即可一秒鎖定無解或無限多組解的參數臨界值！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若聯立方程式 { kx ＋ 4y ＝ 6 ； 9x ＋ ky ＝ 9 } 無解，利用係數比例或二階行列式 Δ ＝ 0 求 k 值。"
            }
          },
          confusions: [
            {
              title: "聯立方程「無解」vs.「無限多組解」係數比例陷阱",
              subtitle: "只檢查前兩項比例相等就下結論，漏看常數項比例",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["係數排列順序", "直接拿 2x ＋ 3y ＝ 5 與 6y ＋ 4x ＝ 10 寫成 2/6 ＝ 3/4", "必須先將兩式統一對齊成 ax ＋ by ＝ c：4x ＋ 6y ＝ 10，比值 2/4 ＝ 3/6 ＝ 5/10（無限多組解）"],
                ["常數項位置", "一式常數在右（2x＋y＝4），另一式常數在左（4x＋2y−8＝0）", "須將兩式常數項皆移至等號「同一側」再比對 c₁/c₂"],
                ["參數多解檢驗", "由 a₁b₂ ＝ a₂b₁ 解出 k ＝ ±6 後兩者都選為無解", "務必把每個 k 值代回驗證 c₁/c₂：可能一正為重合（無限多解）、一負為平行（無解）"]
              ],
              tip: "口訣：「先對齊、再交叉、最後一定要代回驗常數項！」"
            },
            {
              title: "「看錯係數」經典題型該代入哪一條方程式？",
              subtitle: "搞混甲生看錯的式子與沒有看錯的式子",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["看錯 a 得解 (x₁, y₁)", "把看錯所得的解代入含 a 的那一條方程式", "既然看錯 a，含 a 那一式已經被改壞，但「另一條沒看錯的式子」依然 100% 滿足 (x₁, y₁)！"],
                ["看錯 b 得解 (x₂, y₂)", "忘記把 (x₂, y₂) 代入沒有看錯的式子求未知係數", "把 (x₂, y₂) 代入未含 b 的正確方程式，即可先求出正確的 a，再反推正確解"],
                ["看錯常數項", "誤以為解出來的 x, y 完全沒用", "若只看錯其中一式常數項，該解仍完全滿足另一條方程式"]
              ],
              tip: "黃金原則：「誰沒看錯，就代入誰！」反過來就能穩穩把真正的係數救回來。"
            }
          ],
          questions: [
            {
              id: "jh7-2-u1-q1",
              unitId: "jh7-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎計算",
              stem: "解二元一次聯立方程式 { y ＝ 3x − 5 ； 2x ＋ y ＝ 10 }，則 x ＋ y ＝？",
              options: [
                { label: "A", text: "5" },
                { label: "B", text: "7" },
                { label: "C", text: "8" },
                { label: "D", text: "3" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "將第一式 y ＝ 3x − 5 代入第二式：2x ＋ (3x − 5) ＝ 10。",
                  "合併得 5x − 5 ＝ 10 ⇒ 5x ＝ 15 ⇒ x ＝ 3。",
                  "代回第一式得 y ＝ 3(3) − 5 ＝ 4。",
                  "所求 x ＋ y ＝ 3 ＋ 4 ＝ 7。"
                ],
                conceptBasis: "單一係數為 1 時優先使用代入消去法，最後注意題目問的是 x ＋ y。",
                formula: "2x ＋ (3x − 5) ＝ 10 ⇒ x ＝ 3, y ＝ 4 ⇒ x ＋ y ＝ 7",
                optionAnalysis: {
                  A: "計算移項時誤將 −5 算成 ＋5，得 5x ＝ 5。",
                  B: "正確！x ＝ 3、y ＝ 4，和為 7。",
                  C: "算對 x ＝ 3 後代回錯算 y ＝ 5。",
                  D: "僅回答 x 的值，忘記求 x ＋ y。"
                }
              }
            },
            {
              id: "jh7-2-u1-q2",
              unitId: "jh7-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎計算",
              stem: "解二元一次聯立方程式 { 3x ＋ 2y ＝ 16 ； 2x − y ＝ 6 }，其解 (x, y) 為何？",
              options: [
                { label: "A", text: "(4, 2)" },
                { label: "B", text: "(2, 5)" },
                { label: "C", text: "(4, −2)" },
                { label: "D", text: "(3, 0)" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "將第二式同乘 2：4x − 2y ＝ 12。",
                  "與第一式 3x ＋ 2y ＝ 16 相加消去 y：7x ＝ 28 ⇒ x ＝ 4。",
                  "代回第二式：2(4) − y ＝ 6 ⇒ y ＝ 2。"
                ],
                conceptBasis: "將 y 係數調整為互為相反數後相加消元。",
                formula: "(3x ＋ 2y) ＋ 2(2x − y) ＝ 16 ＋ 12 ⇒ x ＝ 4, y ＝ 2",
                optionAnalysis: {
                  A: "正確！代入兩式皆成立：3(4)+2(2)＝16 且 2(4)−2＝6。",
                  B: "不滿足第二式 2(2)−5 ＝ −1 ≠ 6。",
                  C: "解 y 時忘記負號，錯得 −2。",
                  D: "兩式皆不滿足。"
                }
              }
            },
            {
              id: "jh7-2-u1-q3",
              unitId: "jh7-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考素養・票價",
              stem: "科博館門票全票每張 120 元、學生票每張 80 元。某團體共買了 25 張門票，總金額為 2360 元，請問該團體買了幾張全票？",
              options: [
                { label: "A", text: "7 張" },
                { label: "B", text: "9 張" },
                { label: "C", text: "16 張" },
                { label: "D", text: "11 張" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "設全票 x 張、學生票 y 張，依題意列聯立：{ x ＋ y ＝ 25 ； 120x ＋ 80y ＝ 2360 }。",
                  "第二式同除以 40 化簡：3x ＋ 2y ＝ 59。",
                  "第一式同乘 2：2x ＋ 2y ＝ 50。",
                  "兩式相減得 x ＝ 9 張（學生票 y ＝ 16 張）。"
                ],
                conceptBasis: "利用張數和與總金額建立二元一次聯立方程式，先約分係數可大幅降低計算量。",
                formula: "(3x ＋ 2y) − (2x ＋ 2y) ＝ 59 − 50 ⇒ x ＝ 9",
                optionAnalysis: {
                  A: "計算 2360 ÷ 40 誤算。",
                  B: "正確！全票 9 張（1080 元）＋ 學生票 16 張（1280 元）＝ 2360 元。",
                  C: "16 張是學生票張數，非題目所問之全票。",
                  D: "列式或消元計算出錯。"
                }
              }
            },
            {
              id: "jh7-2-u1-q4",
              unitId: "jh7-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "對稱係數巧算",
              stem: "已知聯立方程式 { 23x ＋ 27y ＝ 123 ； 27x ＋ 23y ＝ 127 }，則 x − y 的值為何？",
              options: [
                { label: "A", text: "1" },
                { label: "B", text: "−1" },
                { label: "C", text: "4" },
                { label: "D", text: "5" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "觀察係數對稱，直接將「第二式 − 第一式」：(27 − 23)x ＋ (23 − 27)y ＝ 127 − 123。",
                  "整理得 4x − 4y ＝ 4。",
                  "兩邊同除以 4，直接得 x − y ＝ 1。"
                ],
                conceptBasis: "對稱係數聯立方程式直接相加或相減，即可迅速得出 x ＋ y 或 x − y。",
                formula: "4(x − y) ＝ 4 ⇒ x − y ＝ 1",
                optionAnalysis: {
                  A: "正確！直接兩式相減同除以 4 得 1。",
                  B: "將第一式減第二式時忘記把負號調整成 x − y。",
                  C: "忘記將 4(x − y) ＝ 4 同除以 4。",
                  D: "5 是兩式相加除以 50 所得的 x ＋ y 之值。"
                }
              }
            },
            {
              id: "jh7-2-u1-q5",
              unitId: "jh7-2-u1",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "拔尖・看錯係數",
              stem: "甲、乙兩人同解聯立方程式 { ax ＋ by ＝ 11 ； cx − y ＝ 5 }。已知正確解為 (3, 1)，甲僅看錯 c 而解得 (1, 4)，乙僅看錯 a 而解得 (4, 3)，試求正確的 a ＋ b ＋ c ＝？",
              options: [
                { label: "A", text: "11" },
                { label: "B", text: "9" },
                { label: "C", text: "7" },
                { label: "D", text: "5" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "甲僅看錯 c，故第一式未錯，將 (1, 4) 與正確解 (3, 1) 同代入第一式：{ a ＋ 4b ＝ 11 ； 3a ＋ b ＝ 11 }。",
                  "將第一式×3 得 3a ＋ 12b ＝ 33，減去第二式得 11b ＝ 22 ⇒ b ＝ 2，代回得 a ＝ 3。",
                  "乙僅看錯 a，故第二式未錯，將 (4, 3) 代入第二式得 4c − 3 ＝ 5 ⇒ c ＝ 2（以正確解 (3, 1) 驗算 2(3) − 1 ＝ 5 ✓）。",
                  "故 a ＋ b ＋ c ＝ 3 ＋ 2 ＋ 2 ＝ 7。"
                ],
                conceptBasis: "看錯係數題型遵守「誰沒看錯，就代入誰」，再與正確解聯立反推係數。",
                formula: "a ＝ 3, b ＝ 2, c ＝ 2 ⇒ a ＋ b ＋ c ＝ 7",
                optionAnalysis: {
                  A: "誤將常數項 11 當作係數和。",
                  B: "解聯立求 a, b 時計算出錯。",
                  C: "正確！a ＝ 3、b ＝ 2、c ＝ 2，總和為 7。",
                  D: "漏加常數 c ＝ 2，只算了 a ＋ b ＝ 5。"
                }
              }
            },
            {
              id: "jh7-2-u1-q6",
              unitId: "jh7-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・高中先修",
              stem: "[超綱延伸] 若二元一次聯立方程式 { kx ＋ 4y ＝ 10 ； 9x ＋ ky ＝ 15 } 無解，利用係數比例或二階行列式 Δ ＝ 0 求常數 k 的值為何？",
              options: [
                { label: "A", text: "6" },
                { label: "B", text: "−6" },
                { label: "C", text: "6 或 −6" },
                { label: "D", text: "0" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "無解必先滿足係數行列式 Δ ＝ k·k − 4×9 ＝ k² − 36 ＝ 0 ⇒ k ＝ 6 或 k ＝ −6。",
                  "檢驗 k ＝ 6：比例 6/9 ＝ 4/6 ＝ 10/15 ＝ 2/3，三比全等，為「無限多組解」（不合）。",
                  "檢驗 k ＝ −6：比例 −6/9 ＝ 4/(−6) ＝ −2/3 ≠ 10/15 ＝ 2/3，前兩比等但異於常數比，確為「無解」。",
                  "故唯一解為 k ＝ −6。"
                ],
                conceptBasis: "聯立方程無解 ⇔ Δ ＝ 0 且至少一個 Δₓ 或 Δᵧ 非零（即 a₁/a₂ ＝ b₁/b₂ ≠ c₁/c₂）。",
                formula: "k² − 36 ＝ 0 且 k/9 ≠ 10/15 ⇒ k ＝ −6",
                optionAnalysis: {
                  A: "k ＝ 6 時兩直線完全重合，為無限多組解。",
                  B: "正確！k ＝ −6 時兩直線平行不相交，無解。",
                  C: "未代回檢驗常數項比例，誤納重合解 k ＝ 6。",
                  D: "k ＝ 0 時 Δ ＝ −36 ≠ 0，恰有唯一解。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 5: jh7-2-u2 (Ch5) ==================== */
        {
          id: "jh7-2-u2",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch5",
          title: "直角坐標與二元一次方程式圖形",
          subtitle: "象限平移、直線截距斜率、交點與聯立解",
          examTags: ["直角坐標象限", "點平移對稱", "截距作圖", "水平鉛垂線", "兩線交點面積", "斜率概念"],
          summary:
            "建立平面直角坐標系與四象限正負號規則，掌握點的平移與對稱變化；能以 x、y 截距快速繪製二元一次方程式直線圖形，並將「聯立方程式的解」與「兩直線交點坐標」緊密結合，求解圖形圍成面積。",
          seniorBridge: {
            title: "銜接高中：直線斜率、點斜式與兩線垂直",
            desc: "七下掌握兩點畫直線與交點面積後，高一「直線與圓」將正式引入斜率 m ＝ Δy/Δx、平行 m₁ ＝ m₂ 與垂直 m₁m₂ ＝ −1 的解析幾何系統。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟記四象限坐標正負號、坐標軸上點的特徵，以及點平移與兩點畫直線作圖法。",
              keyPoints: [
                {
                  heading: "直角坐標平面、四象限與點的平移",
                  content:
                    "由水平的 x 軸與鉛直的 y 軸交於原點 O(0, 0) 所構成的平面，劃分為四個象限（逆時針命名）：第一象限 (+,+)、第二象限 (−,+)、第三象限 (−,−)、第四象限 (+,−)。坐標軸上的點「不屬於任何象限」。點 (a, b) 向右移 h 單位 x 加 h、向上移 k 單位 y 加 k；點 (a, b) 到 x 軸距離為 |b|，到 y 軸距離為 |a|。",
                  formula: "一(+,+) 二(−,+) 三(−,−) 四(+,−) ； 距 x 軸 |b|、距 y 軸 |a|",
                  svgCaption: "直角坐標平面四象限正負號與點到兩軸距離示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直角坐標平面四象限與點距兩軸圖">
  <defs>
    <marker id="jhm7-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="24" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">直角坐標平面：四象限正負號與點距兩軸</text>
  <line x1="48" y1="138" x2="432" y2="138" stroke="#334155" stroke-width="2" marker-end="url(#jhm7-u5-m1)"/>
  <line x1="240" y1="236" x2="240" y2="38" stroke="#334155" stroke-width="2" marker-end="url(#jhm7-u5-m1)"/>
  <text x="442" y="142" font-size="12" font-weight="700" fill="#334155">x</text>
  <text x="248" y="46" font-size="12" font-weight="700" fill="#334155">y</text>
  <text x="228" y="152" font-size="11" font-weight="700" fill="#0f172a">O</text>
  <text x="342" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">第一象限 (＋, ＋)</text>
  <text x="138" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">第二象限 (−, ＋)</text>
  <text x="138" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">第三象限 (−, −)</text>
  <text x="342" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">第四象限 (＋, −)</text>
  <line x1="330" y1="92" x2="330" y2="138" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>
  <line x1="240" y1="92" x2="330" y2="92" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="330" cy="92" r="5" fill="#2563eb"/>
  <g class="svg-anno">
    <text x="358" y="90" font-size="11.5" font-weight="700" fill="#1e40af">P(a, b)</text>
    <text x="285" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">距 y 軸＝|a|</text>
    <text x="366" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">距 x 軸＝|b|</text>
    <text x="240" y="248" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">提醒：x 軸上的點 (a, 0) 與 y 軸上的點 (0, b) 均不屬於任何象限！</text>
  </g>
</svg>`
                },
                {
                  heading: "二元一次方程式直線圖形與截距作圖法",
                  content:
                    "二元一次方程式 ax ＋ by ＝ c（a, b 不全為 0）在坐標平面上的所有解構成一條直線。依據「相異兩點決定唯一直線」，最快作圖法為「截距法」：分別令 x ＝ 0 求出 y 軸交點 (0, c/b)，再令 y ＝ 0 求出 x 軸交點 (c/a, 0)，連起兩點即可得直線圖形。",
                  formula: "令 x ＝ 0 得 y 軸交點 (0, c/b) ； 令 y ＝ 0 得 x 軸交點 (c/a, 0)",
                  svgCaption: "以截距法繪製 2x ＋ 3y ＝ 6 直線與兩軸圍成直角三角形示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="截距法繪製直線圖形示意圖">
  <defs>
    <marker id="jhm7-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">兩點截距作圖法：2x ＋ 3y ＝ 6</text>
  <line x1="60" y1="184" x2="420" y2="184" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u5-m2)"/>
  <line x1="160" y1="226" x2="160" y2="46" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u5-m2)"/>
  <polygon points="160,184 160,104 280,184" fill="#dbeafe" fill-opacity="0.7"/>
  <line x1="100" y1="64" x2="340" y2="224" stroke="#2563eb" stroke-width="2.6"/>
  <circle cx="160" cy="104" r="5" fill="#e11d48"/>
  <circle cx="280" cy="184" r="5" fill="#16a34a"/>
  <text x="150" y="198" text-anchor="end" font-size="11" fill="#334155">O(0, 0)</text>
  <g class="svg-anno">
    <text x="148" y="102" text-anchor="end" font-size="11.5" font-weight="700" fill="#be123c">(0, 2)</text>
    <text x="292" y="204" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">(3, 0)</text>
    <text x="258" y="114" font-size="12" font-weight="700" fill="#1d4ed8">2x ＋ 3y ＝ 6</text>
    <text x="206" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">面積＝3×2÷2＝3</text>
    <rect x="298" y="56" width="154" height="72" rx="7" fill="#ffffff" stroke="#94a3b8"/>
    <text x="375" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">快速兩點表</text>
    <text x="375" y="98" text-anchor="middle" font-size="11" fill="#be123c">x ＝ 0 ⇒ y ＝ 2</text>
    <text x="375" y="118" text-anchor="middle" font-size="11" fill="#166534">y ＝ 0 ⇒ x ＝ 3</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若點 P(a − 2, b ＋ 3) 在第二象限，則點 Q(−b, a) 會在哪一個象限或坐標軸上？（先推得 a ＜ 2, b ＞ −3）"
            },
            standard: {
              focus: "區分水平線 y ＝ k、鉛垂線 x ＝ h 與過原點直線，並以聯立解求兩直線交點與圍成面積。",
              keyPoints: [
                {
                  heading: "特殊直線：水平線 y ＝ k、鉛垂線 x ＝ h 與過原點直線",
                  content:
                    "方程式僅含 y（如 y ＝ k）代表所有 y 坐標皆為 k 的點，圖形為平行 x 軸的「水平線」；僅含 x（如 x ＝ h）代表所有 x 坐標皆為 h 的點，圖形為平行 y 軸的「鉛垂線」。當常數項 c ＝ 0（ax ＋ by ＝ 0）時，(0, 0) 必為其解，故直線必通過原點。",
                  formula: "y ＝ k（水平線，垂直 y 軸）｜ x ＝ h（鉛垂線，垂直 x 軸）｜ ax ＋ by ＝ 0（過原點）",
                  svgCaption: "水平線 y ＝ 2、鉛垂線 x ＝ 3 與過原點直線 y ＝ x 對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="水平線鉛垂線與過原點直線圖">
  <defs>
    <marker id="jhm7-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">三種必考特殊直線方程式圖形</text>
  <line x1="60" y1="168" x2="420" y2="168" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u5-m3)"/>
  <line x1="200" y1="234" x2="200" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u5-m3)"/>
  <line x1="76" y1="108" x2="400" y2="108" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="305" y1="54" x2="305" y2="226" stroke="#e11d48" stroke-width="2.6"/>
  <line x1="128" y1="224" x2="348" y2="54" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6 3"/>
  <circle cx="305" cy="108" r="5" fill="#0f172a"/>
  <circle cx="200" cy="168" r="4" fill="#16a34a"/>
  <g class="svg-anno">
    <text x="128" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">水平線 y ＝ 2</text>
    <text x="356" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">鉛垂線 x ＝ 3</text>
    <text x="366" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">過原點 y ＝ ax</text>
    <text x="342" y="100" font-size="11.5" font-weight="700" fill="#0f172a">交點 (3, 2)</text>
    <text x="200" y="248" text-anchor="middle" font-size="10.5" fill="#475569">特別記住：x 軸方程式為 y ＝ 0；y 軸方程式為 x ＝ 0！</text>
  </g>
</svg>`
                },
                {
                  heading: "兩直線交點與坐標軸圍成三角形面積",
                  content:
                    "兩條不平行的直線 L₁、L₂ 的交點坐標 P(x₀, y₀)，在代數上就是解兩條直線所組成之二元一次聯立方程式的唯一解！求兩直線與 x 軸（或 y 軸）所圍三角形面積時，以「落在坐標軸上的兩截距距離」作為底邊，以「交點到該坐標軸的垂直距離（|y₀| 或 |x₀|）」作為高，面積 ＝ 底 × 高 ÷ 2。",
                  formula: "兩線交點 P(x₀, y₀) ＝ 聯立解 ； 與 x 軸圍面積 ＝ |x₁ − x₂| × |y₀| ÷ 2",
                  svgCaption: "兩直線交點與 x 軸圍成三角形之底高讀法示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩直線交點與x軸圍成三角形面積圖">
  <defs>
    <marker id="jhm7-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">兩直線交點與 x 軸圍成三角形面積</text>
  <line x1="48" y1="192" x2="432" y2="192" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u5-m4)"/>
  <line x1="210" y1="228" x2="210" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u5-m4)"/>
  <polygon points="120,192 340,192 260,84" fill="#fef3c7" fill-opacity="0.75"/>
  <line x1="92" y1="214" x2="312" y2="44" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="230" y1="44" x2="366" y2="226" stroke="#e11d48" stroke-width="2.4"/>
  <line x1="260" y1="84" x2="260" y2="192" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 3"/>
  <circle cx="120" cy="192" r="4.5" fill="#2563eb"/>
  <circle cx="340" cy="192" r="4.5" fill="#e11d48"/>
  <circle cx="260" cy="84" r="5" fill="#0f172a"/>
  <g class="svg-anno">
    <text x="120" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">A(x₁, 0)</text>
    <text x="340" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">B(x₂, 0)</text>
    <text x="274" y="78" font-size="11.5" font-weight="700" fill="#0f172a">交點 P(x₀, y₀)</text>
    <text x="296" y="144" font-size="11" font-weight="700" fill="#0f766e">高 ＝ |y₀|</text>
    <text x="230" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">底 AB ＝ |x₂ − x₁|  ⇒  △PAB 面積 ＝ |x₂ − x₁| × |y₀| ÷ 2</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "求直線 L₁: x ＋ y ＝ 5 與 L₂: x − y ＝ 1 的交點坐標，以及此兩直線與 x 軸所圍成的三角形面積。"
            },
            advanced: {
              focus: "由直線方程式係數判斷通過象限與平行重合關係，並銜接高中斜率公式與兩直線垂直條件。",
              keyPoints: [
                {
                  heading: "直線 ax ＋ by ＝ c 通過象限快速判斷法",
                  content:
                    "判斷直線 ax ＋ by ＝ c 通過哪些象限（不經原點 c ≠ 0 時），最穩健的方法是直接算出「x 截距 (c/a, 0)」與「y 截距 (0, c/b)」的正負號，在腦中描出這兩個截距點並連線，即可 100% 精準看出它通過哪三個象限、不通過哪一個象限。",
                  formula: "x 截距 ＝ c/a ； y 截距 ＝ c/b ； 兩截距正負決定通過之三象限",
                  svgCaption: "由 x、y 截距正負號秒判直線不通過象限示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直線截距正負判象限圖">
  <defs>
    <marker id="jhm7-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">截距正負決定直線「不通過」的象限</text>
  <rect x="24" y="46" width="206" height="148" rx="8" fill="#ffffff" stroke="#3b82f6"/>
  <text x="127" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">例 1：x 截距(＋)、y 截距(＋)</text>
  <line x1="48" y1="138" x2="206" y2="138" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#jhm7-u5-m5)"/>
  <line x1="127" y1="184" x2="127" y2="82" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#jhm7-u5-m5)"/>
  <line x1="94" y1="84" x2="196" y2="168" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="127" cy="111" r="3.5" fill="#e11d48"/>
  <circle cx="160" cy="138" r="3.5" fill="#e11d48"/>
  <text x="84" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">不過第三象限</text>
  <rect x="250" y="46" width="206" height="148" rx="8" fill="#ffffff" stroke="#16a34a"/>
  <text x="353" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">例 2：x 截距(＋)、y 截距(−)</text>
  <line x1="274" y1="124" x2="432" y2="124" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#jhm7-u5-m5)"/>
  <line x1="353" y1="184" x2="353" y2="82" stroke="#94a3b8" stroke-width="1.4" marker-end="url(#jhm7-u5-m5)"/>
  <line x1="316" y1="182" x2="416" y2="92" stroke="#16a34a" stroke-width="2.4"/>
  <circle cx="353" cy="149" r="3.5" fill="#e11d48"/>
  <circle cx="381" cy="124" r="3.5" fill="#e11d48"/>
  <text x="310" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">不過第二象限</text>
  <g class="svg-anno">
    <rect x="24" y="204" width="432" height="36" rx="6" fill="#eff6ff" stroke="#2563eb"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">秒殺法：把 y ＝ mx ＋ b 寫出來，m ＞ 0 右上斜、m ＜ 0 右下斜；b 看與 y 軸交點高低！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 直線斜率公式 m ＝ Δy/Δx 與兩線垂直條件",
                  isExtended: true,
                  content:
                    "銜接高一平面直線：過相異兩點 A(x₁, y₁) 與 B(x₂, y₂)（x₁ ≠ x₂）的直線傾斜程度稱為「斜率 m」，定義為鉛直變化量除以水平變化量 m ＝ (y₂ − y₁)/(x₂ − x₁)。化為斜截式 y ＝ mx ＋ b 時，係數 m 即為斜率：兩直線平行 ⇔ m₁ ＝ m₂；兩直線互相垂直 ⇔ m₁ × m₂ ＝ −1。",
                  formula: '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><msub><mi>y</mi><mn>2</mn></msub><mo>−</mo><msub><mi>y</mi><mn>1</mn></msub></mrow><mrow><msub><mi>x</mi><mn>2</mn></msub><mo>−</mo><msub><mi>x</mi><mn>1</mn></msub></mrow></mfrac><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msub><mi>L</mi><mn>1</mn></msub><mo>∥</mo><msub><mi>L</mi><mn>2</mn></msub><mo>⇔</mo><msub><mi>m</mi><mn>1</mn></msub><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msub><mi>L</mi><mn>1</mn></msub><mo>⊥</mo><msub><mi>L</mi><mn>2</mn></msub><mo>⇔</mo><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub><mo>=</mo><mo>−</mo><mn>1</mn></mrow></math>',
                  svgCaption: "直線斜率 Δy/Δx 幾何階梯與兩線垂直 m₁m₂ ＝ −1 示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直線斜率與垂直斜率積圖">
  <defs>
    <marker id="jhm7-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 斜率 m ＝ Δy / Δx 與兩線垂直 m₁·m₂ ＝ −1</text>
  <line x1="48" y1="196" x2="260" y2="196" stroke="#334155" stroke-width="1.6" marker-end="url(#jhm7-u5-m6)"/>
  <line x1="80" y1="224" x2="80" y2="46" stroke="#334155" stroke-width="1.6" marker-end="url(#jhm7-u5-m6)"/>
  <line x1="92" y1="184" x2="236" y2="76" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="116" y1="166" x2="204" y2="166" stroke="#0d9488" stroke-width="2" stroke-dasharray="4 3"/>
  <line x1="204" y1="166" x2="204" y2="100" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="116" cy="166" r="4.5" fill="#2563eb"/>
  <circle cx="204" cy="100" r="4.5" fill="#2563eb"/>
  <rect x="282" y="54" width="174" height="148" rx="8" fill="#ffffff" stroke="#7c3aed"/>
  <text x="369" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">高中先修三大性質</text>
  <text x="369" y="108" text-anchor="middle" font-size="11" fill="#1e293b">1. 三點共線 ⇔ 斜率相等</text>
  <text x="369" y="134" text-anchor="middle" font-size="11" fill="#1e293b">2. 兩線平行 ⇔ m₁ ＝ m₂</text>
  <text x="369" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">3. 兩線垂直 ⇔ m₁m₂ ＝ −1</text>
  <text x="369" y="186" text-anchor="middle" font-size="10.5" fill="#475569">例：y＝2x 與 y＝−½x 垂直</text>
  <g class="svg-anno">
    <text x="160" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">Δx ＝ x₂ − x₁</text>
    <text x="234" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">Δy</text>
    <text x="158" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">A(x₁, y₁) → B(x₂, y₂)</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 已知三點 A(1, 2)、B(3, 6)、C(5, k) 共線，利用斜率相等求 k 值為何？"
            }
          },
          confusions: [
            {
              title: "「x ＝ 3」是鉛垂線非水平線，與點到兩軸距離混淆",
              subtitle: "看到 x 就以為平行 x 軸，或把到 x 軸距離寫成 |x|",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["x ＝ 3 的方向", "以為方程式含 x 就是平行 x 軸的水平線", "x ＝ 3 代表點 (3,0), (3,1), (3,2)... 連成平行 y 軸的「鉛垂線」"],
                ["點 P(−4, 3) 距 x 軸", "看到 x 軸就取 x 坐標絕對值 |−4| ＝ 4", "畫圖即知：距水平 x 軸的垂直高度是 |y| ＝ 3；距鉛直 y 軸距離才是 |x| ＝ 4"],
                ["坐標軸點歸屬", "以為點 (0, 5) 屬於第一或第二象限", "凡落在 x 軸或 y 軸上的點（含原點），皆「不屬於任何象限」"]
              ],
              tip: "忘記方向時，隨手寫出兩個滿足條件的點（例如 x＝3 寫 (3,0) 與 (3,2)），上下一連立刻不會錯！"
            },
            {
              title: "點的平移與對稱軸坐標變號規則",
              subtitle: "對稱 x 軸與對稱 y 軸時把哪一個坐標變號搞反",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["對稱於 x 軸", "以為對稱 x 軸就把 x 坐標變號", "上下翻折左右位置不變，故 x 不變、y 變號：(a, b) → (a, −b)"],
                ["對稱於 y 軸", "以為對稱 y 軸就把 y 坐標變號", "左右翻折高度不變，故 y 不變、x 變號：(a, b) → (−a, b)"],
                ["點平移方向", "往左移 3 單位卻把 x 加 3", "右加左減（影響 x），上加下減（影響 y）"]
              ],
              tip: "口訣：「對稱哪一軸，哪一軸的坐標就保持不變，另一坐標變號！」"
            }
          ],
          questions: [
            {
              id: "jh7-2-u2-q1",
              unitId: "jh7-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎概念",
              stem: "坐標平面上，將點 A(−2, 5) 先向右平移 6 單位，再向下平移 8 單位到達點 B，則點 B 位於哪一個象限？",
              options: [
                { label: "A", text: "第一象限" },
                { label: "B", text: "第二象限" },
                { label: "C", text: "第三象限" },
                { label: "D", text: "第四象限" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "向右平移 6 單位：x ＝ −2 ＋ 6 ＝ 4。",
                  "向下平移 8 單位：y ＝ 5 − 8 ＝ −3。",
                  "點 B 坐標為 (4, −3)，因為 x ＞ 0 且 y ＜ 0，故位於第四象限。"
                ],
                conceptBasis: "點平移遵循「右加左減 x、上加下減 y」，第四象限符號為 (+, −)。",
                formula: "(−2 ＋ 6, 5 − 8) ＝ (4, −3) ∈ 第四象限",
                optionAnalysis: {
                  A: "第一象限須為 (+, +)。",
                  B: "第二象限須為 (−, +)。",
                  C: "第三象限須為 (−, −)。",
                  D: "正確！B(4, −3) 位於第四象限。"
                }
              }
            },
            {
              id: "jh7-2-u2-q2",
              unitId: "jh7-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎作圖",
              stem: "二元一次方程式 3x − 4y ＝ 12 的直線圖形不通過哪一個象限？",
              options: [
                { label: "A", text: "第一象限" },
                { label: "B", text: "第二象限" },
                { label: "C", text: "第三象限" },
                { label: "D", text: "第四象限" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "求截距：令 y ＝ 0 得 x ＝ 4，即交 x 軸於 (4, 0)（正向）。",
                  "令 x ＝ 0 得 y ＝ −3，即交 y 軸於 (0, −3)（負向）。",
                  "連接 (4, 0) 與 (0, −3) 兩點，直線經過第一、三、四象限，不通過第二象限。"
                ],
                conceptBasis: "由 x、y 截距點連線即可直接判斷直線通過之象限。",
                formula: "截距 (4, 0) 與 (0, −3) ⇒ 經一、三、四象限，不過第二象限",
                optionAnalysis: {
                  A: "當 x ＝ 8 時 y ＝ 3，點 (8, 3) 在第一象限。",
                  B: "正確！直線不通過第二象限。",
                  C: "當 x ＝ −4 時 y ＝ −6，點 (−4, −6) 在第三象限。",
                  D: "兩截距點之間的線段即落在第四象限。"
                }
              }
            },
            {
              id: "jh7-2-u2-q3",
              unitId: "jh7-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考核心・面積",
              stem: "坐標平面上，兩直線 L₁: x ＋ y ＝ 6 與 L₂: x − y ＝ 2 的交點為 P，試求 L₁、L₂ 與 x 軸所圍成的三角形面積為何？",
              options: [
                { label: "A", text: "4" },
                { label: "B", text: "6" },
                { label: "C", text: "8" },
                { label: "D", text: "12" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "解聯立 { x ＋ y ＝ 6 ； x − y ＝ 2 }：兩式相加得 2x ＝ 8 ⇒ x ＝ 4，代回得 y ＝ 2，故交點 P(4, 2)。",
                  "求兩線與 x 軸交點（令 y ＝ 0）：L₁ 交於 A(6, 0)，L₂ 交於 B(2, 0)。",
                  "底邊 AB ＝ |6 − 2| ＝ 4，高為 P 到 x 軸距離 |2| ＝ 2。",
                  "三角形面積 ＝ 4 × 2 ÷ 2 ＝ 4。"
                ],
                conceptBasis: "兩直線與 x 軸圍成三角形，以兩 x 截距差為底、交點 |y₀| 為高。",
                formula: "面積 ＝ |6 − 2| × |2| ÷ 2 ＝ 4",
                optionAnalysis: {
                  A: "正確！底 4、高 2，面積 ＝ 4。",
                  B: "誤以交點 x 坐標 4 錯算。",
                  C: "計算底 × 高 ＝ 8 後忘記除以 2。",
                  D: "誤算底邊長為 6 ＋ 2 ＝ 8 或混淆 y 軸圍成面積。"
                }
              }
            },
            {
              id: "jh7-2-u2-q4",
              unitId: "jh7-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "直線與特殊線",
              stem: "若直線 L 通過點 (3, −5) 且垂直於 y 軸，則下列哪一個點也一定在直線 L 上？",
              options: [
                { label: "A", text: "(3, 0)" },
                { label: "B", text: "(−5, 3)" },
                { label: "C", text: "(−7, −5)" },
                { label: "D", text: "(3, 5)" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "垂直於 y 軸的直線即為「水平線」，其上所有點的 y 坐標都相等。",
                  "因 L 過點 (3, −5)，故直線方程式為 y ＝ −5。",
                  "檢視選項中 y 坐標為 −5 的點，僅 (−7, −5) 符合。"
                ],
                conceptBasis: "垂直於 y 軸 ⇔ 平行於 x 軸（水平線 y ＝ k）。",
                formula: "L: y ＝ −5 ⇒ 點 (−7, −5) ∈ L",
                optionAnalysis: {
                  A: "(3, 0) 在鉛垂線 x ＝ 3 上，非水平線 y ＝ −5。",
                  B: "將 x 與 y 坐標對調。",
                  C: "正確！y 坐標皆為 −5。",
                  D: "誤取 x ＝ 3 之對稱點。"
                }
              }
            },
            {
              id: "jh7-2-u2-q5",
              unitId: "jh7-2-u2",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "拔尖・三線共點",
              stem: "已知三條直線 L₁: 2x − y ＝ 5、L₂: x ＋ 2y ＝ 5、L₃: ax ＋ y ＝ 7 交於同一點，則常數 a 的值為何？",
              options: [
                { label: "A", text: "1" },
                { label: "B", text: "2" },
                { label: "C", text: "3" },
                { label: "D", text: "−2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先求 L₁ 與 L₂ 的交點：將 L₁ 同乘 2 得 4x − 2y ＝ 10，與 L₂ 相加得 5x ＝ 15 ⇒ x ＝ 3。",
                  "代回 L₁ 得 2(3) − y ＝ 5 ⇒ y ＝ 1，故交點為 (3, 1)。",
                  "三線共點代表 (3, 1) 也在 L₃ 上，代入得 3a ＋ 1 ＝ 7 ⇒ 3a ＝ 6 ⇒ a ＝ 2。"
                ],
                conceptBasis: "三線交於一點 ⇔ 任意兩線交點必滿足第三條直線方程式。",
                formula: "交點 (3, 1) 代入 ax ＋ y ＝ 7 ⇒ a ＝ 2",
                optionAnalysis: {
                  A: "代入計算 3a ＋ 1 ＝ 7 誤算。",
                  B: "正確！a ＝ 2。",
                  C: "誤將 x ＝ 3 當作 a。",
                  D: "移項符號出錯。"
                }
              }
            },
            {
              id: "jh7-2-u2-q6",
              unitId: "jh7-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・高中先修",
              stem: "[超綱延伸] 坐標平面上，直線 L₁: y ＝ 2x − 3 與直線 L₂: kx ＋ 2y ＝ 8 互相垂直。依據高中兩直線垂直斜率積 m₁ × m₂ ＝ −1，求常數 k 的值為何？",
              options: [
                { label: "A", text: "1" },
                { label: "B", text: "−1" },
                { label: "C", text: "4" },
                { label: "D", text: "−4" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "L₁: y ＝ 2x − 3 的斜率 m₁ ＝ 2。",
                  "將 L₂ 改寫為斜截式：2y ＝ −kx ＋ 8 ⇒ y ＝ (−k/2)x ＋ 4，故斜率 m₂ ＝ −k/2。",
                  "兩直線垂直 ⇔ m₁ × m₂ ＝ −1 ⇒ 2 × (−k/2) ＝ −1 ⇒ −k ＝ −1 ⇒ k ＝ 1。"
                ],
                conceptBasis: "將直線改寫為斜截式 y ＝ mx ＋ b 讀出斜率 m，再利用 m₁m₂ ＝ −1 求解。",
                formula: "2 × (−k/2) ＝ −1 ⇒ k ＝ 1",
                optionAnalysis: {
                  A: "正確！k ＝ 1 時 L₂ 斜率為 −1/2，與 m₁ ＝ 2 乘積為 −1。",
                  B: "移項化斜截式時忘記 kx 移到右邊要變負號。",
                  C: "誤以為垂直是 m₁ ＋ m₂ ＝ 0。",
                  D: "誤將兩線平行條件 m₁ ＝ m₂ 套入，得 −k/2 ＝ 2 ⇒ k ＝ −4。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: jh7-2-u3 (Ch6) ==================== */
        {
          id: "jh7-2-u3",
          gradeId: "jh7",
          gradeLabel: "七年級",
          semesterId: "jh7-2",
          semesterLabel: "七下",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch6",
          title: "比與比例式、線型函數與一元一次不等式",
          subtitle: "連比、正反比圖形、線型函數 y=ax+b、不等式與數線區間",
          examTags: ["比例式與連比", "正比與反比", "線型函數", "一元一次不等式", "數線空實心點", "會考高頻"],
          summary:
            "掌握比例式內項積等於外項積、連比統一公項與正反比關係判別；理解線型函數 y ＝ ax ＋ b 的圖形與資費建模；熟練一元一次不等式同乘除負數必變號規則與數線區間圖示。",
          seniorBridge: {
            title: "銜接高中：分段函數、定義域值域與不等式區間",
            desc: "七下熟練線型函數與一元一次不等式後，高中部將延伸至二次函數極值、分段函數建模與高次不等式穿針引線法。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練比例式與連比公項對齊，並從公式與圖形精準區分正比（y ＝ kx）與反比（xy ＝ k）。",
              keyPoints: [
                {
                  heading: "比例式、參數設法與連比 a : b : c",
                  content:
                    "比例式 a : b ＝ c : d（b, d ≠ 0）等價於「內項乘積＝外項乘積（bc ＝ ad）」。解連比題時，若已知 a : b 與 b : c，須將共同項 b 化為兩數的最小公倍數，再同步放大相鄰項即得 a : b : c。遇到比例分配應用題，直接設 a ＝ rk, b ＝ sk, c ＝ tk（k ≠ 0）代入條件最不易出錯。",
                  formula: "a : b ＝ c : d ⇔ ad ＝ bc ； 連比設參數 x ＝ ak, y ＝ bk, z ＝ ck",
                  svgCaption: "連比統一公項最小公倍數與參數設法示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="連比統一公項與參數設法圖">
  <defs>
    <marker id="jhm7-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">連比統一公項示範：已知 a : b ＝ 2 : 3，b : c ＝ 4 : 5</text>
  <rect x="34" y="48" width="176" height="106" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="122" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">a   :   b   :   c</text>
  <text x="122" y="100" text-anchor="middle" font-size="12.5" fill="#2563eb">2   :   <tspan font-weight="700" fill="#e11d48">3</tspan></text>
  <text x="122" y="128" text-anchor="middle" font-size="12.5" fill="#16a34a">         <tspan font-weight="700" fill="#e11d48">4</tspan>   :   5</text>
  <line x1="210" y1="101" x2="254" y2="101" stroke="#2563eb" stroke-width="2" marker-end="url(#jhm7-u6-m1)"/>
  <text x="232" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">LCM=12</text>
  <rect x="260" y="48" width="186" height="106" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">同乘擴分對齊公項 b</text>
  <text x="353" y="96" text-anchor="middle" font-size="11.5" fill="#0f172a">第一列 × 4 → 8 : 12</text>
  <text x="353" y="118" text-anchor="middle" font-size="11.5" fill="#0f172a">第二列 × 3 → 12 : 15</text>
  <text x="353" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#be123c">a : b : c ＝ 8 : 12 : 15</text>
  <g class="svg-anno">
    <rect x="34" y="176" width="412" height="62" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="240" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">秒殺轉換：2x ＝ 3y ＝ 4z（x,y,z≠0）⇒ x : y : z ＝ 1/2 : 1/3 : 1/4 ＝ 6 : 4 : 3</text>
    <text x="240" y="222" text-anchor="middle" font-size="11" fill="#334155">（切忌直接寫成 2 : 3 : 4！等積形式要取「係數倒數比」）</text>
  </g>
</svg>`
                },
                {
                  heading: "正比（y ＝ kx）與反比（xy ＝ k）圖形辨析",
                  content:
                    "當兩非零變量 x、y 滿足「商為非零定值」y ＝ kx（k ≠ 0），稱 y 與 x 成正比，圖形為「必通過原點的斜直線」；當滿足「積為非零定值」xy ＝ k（k ≠ 0），稱 y 與 x 成反比，圖形為不碰觸坐標軸的雙曲線。注意：若 y ＝ kx ＋ b 且 b ≠ 0，雖為直線但未過原點，故「不是正比」！",
                  formula: "正比：y ＝ kx（k ≠ 0，過原點直線）｜ 反比：xy ＝ k（k ≠ 0，雙曲線）",
                  svgCaption: "正比過原點直線與反比雙曲線第一象限對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正比與反比圖形對照圖">
  <defs>
    <marker id="jhm7-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">正比（y ＝ kx）vs. 反比（xy ＝ k）核心對照</text>
  <rect x="22" y="46" width="208" height="156" rx="8" fill="#ffffff" stroke="#2563eb"/>
  <text x="126" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">正比：y ＝ kx（k ＞ 0）</text>
  <line x1="50" y1="176" x2="208" y2="176" stroke="#64748b" stroke-width="1.5" marker-end="url(#jhm7-u6-m2)"/>
  <line x1="66" y1="190" x2="66" y2="82" stroke="#64748b" stroke-width="1.5" marker-end="url(#jhm7-u6-m2)"/>
  <line x1="66" y1="176" x2="188" y2="90" stroke="#2563eb" stroke-width="2.6"/>
  <circle cx="66" cy="176" r="4" fill="#e11d48"/>
  <text x="138" y="156" text-anchor="middle" font-size="10.5" fill="#1e40af">x 變 2 倍，y 也變 2 倍</text>
  <rect x="250" y="46" width="208" height="156" rx="8" fill="#ffffff" stroke="#0d9488"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">反比：xy ＝ k（k ＞ 0）</text>
  <line x1="278" y1="176" x2="436" y2="176" stroke="#64748b" stroke-width="1.5" marker-end="url(#jhm7-u6-m2)"/>
  <line x1="294" y1="190" x2="294" y2="82" stroke="#64748b" stroke-width="1.5" marker-end="url(#jhm7-u6-m2)"/>
  <path d="M 310 90 Q 320 156 420 168" fill="none" stroke="#0d9488" stroke-width="2.6"/>
  <text x="366" y="122" text-anchor="middle" font-size="10.5" fill="#0f766e">x 變 2 倍，y 變 ½ 倍</text>
  <g class="svg-anno">
    <rect x="22" y="212" width="436" height="32" rx="6" fill="#fff1f2" stroke="#e11d48"/>
    <text x="240" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">辨析陷阱：y ＝ 2x ＋ 3（不過原點）不是正比；x ＋ y ＝ 10（和為定值）也不是反比！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "已知 y 與 (x ＋ 2) 成正比，且當 x ＝ 3 時 y ＝ 15，求當 x ＝ 6 時 y 的值為何？"
            },
            standard: {
              focus: "掌握線型函數 y ＝ ax ＋ b 的圖形與資費應用，以及一元一次不等式變號法則與數線圖示。",
              keyPoints: [
                {
                  heading: "線型函數 y ＝ ax ＋ b（一次函數與常數函數）",
                  content:
                    "對每一個輸入 x 都「恰對應唯一一個」輸出 y 時，稱 y 為 x 的函數。圖形為直線的函數稱為「線型函數 y ＝ ax ＋ b」：當 a ≠ 0 時為一次函數（斜直線，a 為每單位變動率、b 為起始固定費）；當 a ＝ 0 時為常數函數 y ＝ b（水平線，例如吃到飽固定費率）。注意：鉛垂線 x ＝ h 一對多，不是函數！",
                  formula: "線型函數：y ＝ ax ＋ b（a ≠ 0 一次函數；a ＝ 0 常數函數）",
                  svgCaption: "線型函數 y ＝ ax ＋ b（固定費＋變動費）與常數函數對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="線型函數一次與常數函數圖">
  <defs>
    <marker id="jhm7-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">線型函數生活應用：計程車資費 vs. 吃到飽方案</text>
  <line x1="56" y1="192" x2="430" y2="192" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u6-m3)"/>
  <line x1="86" y1="218" x2="86" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u6-m3)"/>
  <line x1="86" y1="152" x2="396" y2="68" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="86" y1="106" x2="396" y2="106" stroke="#d97706" stroke-width="2.4" stroke-dasharray="6 3"/>
  <circle cx="86" cy="152" r="4.5" fill="#2563eb"/>
  <circle cx="256" cy="106" r="5" fill="#e11d48"/>
  <g class="svg-anno">
    <text x="348" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">一次函數 y ＝ ax ＋ b</text>
    <text x="348" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">常數函數 y ＝ c（吃到飽）</text>
    <text x="58" y="156" text-anchor="end" font-size="11" font-weight="700" fill="#1e40af">基本費 b</text>
    <text x="256" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">黃金交叉點（同價）</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#334155">交點左側選一次函數較省；交點右側選常數函數（吃到飽）較划算！</text>
  </g>
</svg>`
                },
                {
                  heading: "一元一次不等式變號法則與數線圖示",
                  content:
                    "解一元一次不等式的移項與加減規則與方程式完全相同，唯一核心鐵則：當不等式兩邊同時「乘以或除以一個負數」時，不等號的方向必須立刻反轉（＞ 變 ＜、≥ 變 ≤）。在數線上圖示解區間時，「不含等號（＞, ＜）」畫空心圓圈 ○，「含等號（≥, ≤）」畫實心圓點 ●；大於往右畫、小於往左畫。",
                  formula: "若 c ＜ 0 且 a ＞ b，則 ac ＜ bc 且 a/c ＜ b/c（同乘除負數必變號！）",
                  svgCaption: "一元一次不等式空心／實心點與數線解區間對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一元一次不等式數線圖示對照圖">
  <defs>
    <marker id="jhm7-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">一元一次不等式數線圖示與變號鐵則</text>
  <text x="36" y="76" font-size="12" font-weight="700" fill="#1d4ed8">x ＞ −2</text>
  <line x1="116" y1="72" x2="436" y2="72" stroke="#94a3b8" stroke-width="2" marker-end="url(#jhm7-u6-m4)"/>
  <line x1="210" y1="72" x2="424" y2="72" stroke="#2563eb" stroke-width="5"/>
  <circle cx="210" cy="72" r="5.5" fill="#ffffff" stroke="#2563eb" stroke-width="2.4"/>
  <text x="210" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">−2 (空心不含)</text>
  <text x="36" y="142" font-size="12" font-weight="700" fill="#be123c">x ≤ 3</text>
  <line x1="116" y1="138" x2="436" y2="138" stroke="#94a3b8" stroke-width="2" marker-end="url(#jhm7-u6-m4)"/>
  <line x1="126" y1="138" x2="340" y2="138" stroke="#e11d48" stroke-width="5"/>
  <circle cx="340" cy="138" r="5.5" fill="#e11d48"/>
  <text x="340" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">3 (實心包含)</text>
  <g class="svg-anno">
    <rect x="28" y="182" width="424" height="58" rx="8" fill="#fef2f2" stroke="#f43f5e"/>
    <text x="240" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">頭號地雷：解 −3x ≥ 12 時，兩邊同除以 −3，不等號立刻反轉！</text>
    <text x="240" y="227" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">正解：x ≤ −4（若怕忘記變號，先把 −3x 移到右邊變成 ＋3x！）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "解不等式 3 − 2(x − 1) ≤ 9，並寫出滿足此不等式的最小整數解為何？"
            },
            advanced: {
              focus: "處理連不等式與整數解個數邊界問題，並銜接高中分段線型函數與值域分析。",
              keyPoints: [
                {
                  heading: "連不等式與整數解個數邊界分析",
                  content:
                    "解連不等式 A ＜ ax ＋ b ≤ B 時，可對左、中、右三部分同步加減乘除（同乘除負數時兩側不等號同步反轉並互換左右順序）。若題目要求「恰有 n 個整數解」求參數範圍，務必畫出數線並「分別代回端點驗證空心／實心是否多算或少算一個整數」，切忌憑感覺亂加等號。",
                  formula: "A ＜ ax ＋ b ≤ B ⇒ 同步移項化簡 ； 端點是否取等號必須代回逐一檢驗",
                  svgCaption: "連不等式 −1 ≤ x ＜ 3 數線閉開區間與端點檢驗示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="連不等式數線區間與整數解圖">
  <defs>
    <marker id="jhm7-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">連不等式解區間與整數解邊界檢驗</text>
  <line x1="40" y1="114" x2="440" y2="114" stroke="#94a3b8" stroke-width="2" marker-end="url(#jhm7-u6-m5)"/>
  <line x1="140" y1="114" x2="340" y2="114" stroke="#7c3aed" stroke-width="6"/>
  <circle cx="140" cy="114" r="6" fill="#7c3aed"/>
  <circle cx="190" cy="114" r="4" fill="#16a34a"/>
  <circle cx="240" cy="114" r="4" fill="#16a34a"/>
  <circle cx="290" cy="114" r="4" fill="#16a34a"/>
  <circle cx="340" cy="114" r="6" fill="#ffffff" stroke="#7c3aed" stroke-width="2.5"/>
  <text x="140" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">−1 (含)</text>
  <text x="190" y="140" text-anchor="middle" font-size="11.5" fill="#166534">0</text>
  <text x="240" y="140" text-anchor="middle" font-size="11.5" fill="#166534">1</text>
  <text x="290" y="140" text-anchor="middle" font-size="11.5" fill="#166534">2</text>
  <text x="340" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">3 (不含)</text>
  <g class="svg-anno">
    <text x="240" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="#5b21b6">−1 ≤ x ＜ 3  ⇒  整數解：−1, 0, 1, 2（共 4 個）</text>
    <rect x="28" y="168" width="424" height="70" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
    <text x="240" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">參數反推法：若 −1 ≤ x ＜ k 恰有 4 個整數解，則 k 落在 (2, 3]！</text>
    <text x="240" y="216" text-anchor="middle" font-size="11" fill="#4c1d95">（檢驗：k ＝ 2 時不含 2 剩 3 個，不合；k ＝ 3 時不含 3 恰 4 個，故 2 ＜ k ≤ 3）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 分段線型函數（階梯費率與超量加價模型）",
                  isExtended: true,
                  content:
                    "銜接高一多項式與分段函數：生活水電費、行動上網超量費率與所得稅率，皆依輸入區間切換不同斜率的線型函數（例如基本額度內固定費率，超過額度後每單位加收超額費）。解題時必須先確認輸入量 x 落在哪一段「定義域」，再套用該區段對應的線型表達式，並注意折點（轉折處）的連續銜接。",
                  formula: "f(x) ＝ { 300 (0 ≤ x ≤ 10) ； 300 ＋ 25(x − 10) (x ＞ 10) }",
                  svgCaption: "分段線型函數（基本額度＋超量計費）折線圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分段線型函數折線圖">
  <defs>
    <marker id="jhm7-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 分段線型函數：月租費與超量加價</text>
  <line x1="60" y1="196" x2="430" y2="196" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u6-m6)"/>
  <line x1="86" y1="216" x2="86" y2="46" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm7-u6-m6)"/>
  <polyline points="86,154 226,154 396,68" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <line x1="226" y1="154" x2="226" y2="196" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <circle cx="86" cy="154" r="4.5" fill="#2563eb"/>
  <circle cx="226" cy="154" r="5" fill="#e11d48"/>
  <circle cx="396" cy="68" r="4.5" fill="#16a34a"/>
  <g class="svg-anno">
    <text x="156" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">區間一：常數 300</text>
    <text x="336" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">區間二：每超 1GB 加 25 元</text>
    <text x="226" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">折點 x ＝ 10 GB</text>
    <text x="78" y="158" text-anchor="end" font-size="11" fill="#334155">300</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#334155">先判斷 x 是否大於 10，切勿把全部 x 都乘 25，應只對「超量部分 (x − 10)」計費！</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 某電信月租費 300 元內含 10 GB，超過 10 GB 後每 1 GB 加收 25 元。若本月帳單不超過 550 元，最多可使用幾 GB？"
            }
          },
          confusions: [
            {
              title: "「線型函數 y ＝ ax ＋ b」與「正比 y ＝ kx」混淆",
              subtitle: "誤以為只要 x 增加 y 也跟著增加就是成正比",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["不過原點直線", "以為計程車資 y ＝ 85 ＋ 20x 是正比關係", "當 x＝0 時 y＝85 ≠ 0，y/x 非定值，屬於一次函數而非正比（須 y − 85 才與 x 成正比）"],
                ["圓面積與半徑", "以為 A ＝ πr² 中 r 越大 A 越大就是正比", "A 與 r² 成正比，但與 r 本身不是正比（r 變 2 倍，A 變 4 倍）"],
                ["和為定值", "以為 x ＋ y ＝ 20 中 x 增 y 減就是反比", "反比要求「乘積」xy ＝ k 為定值，和為定值是一次函數非反比"]
              ],
              tip: "驗證正反比只有兩把尺：商 y/x 為定值才是正比；積 xy 為定值才是反比！"
            },
            {
              title: "不等式同乘除負數忘記變號與「至少／至多／超過」翻譯",
              subtitle: "文字敘述轉不等號時漏掉等號，或除負數忘記翻轉",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["同除負數", "由 −2x ＜ 6 寫成 x ＜ −3", "兩邊同除以 −2，不等號立刻反轉：x ＞ −3"],
                ["至少／不低於", "將「至少 500 元」寫成 x ＞ 500", "「至少、不低於、以上」皆包含等號（≥ 500）；「超過、大於」才不含等號（＞ 500）"],
                ["至多／不超過", "將「不超過 1000 元」寫成 x ＜ 1000", "「至多、不超過、以下」皆包含等號（≤ 1000）；「未滿、低於」才不含等號（＜ 1000）"]
              ],
              tip: "解不等式前先把未知數移到「係數為正」的那一邊，從根本杜絕除負數忘記變號的失誤！"
            }
          ],
          questions: [
            {
              id: "jh7-2-u3-q1",
              unitId: "jh7-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎連比",
              stem: "已知 x : y ＝ 3 : 4，且 y : z ＝ 6 : 5，若 x ＋ y ＋ z ＝ 62，則 z 的值為何？",
              options: [
                { label: "A", text: "18" },
                { label: "B", text: "20" },
                { label: "C", text: "24" },
                { label: "D", text: "15" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "統一公項 y：4 與 6 的最小公倍數為 12。",
                  "x : y ＝ 3 : 4 ＝ 9 : 12；y : z ＝ 6 : 5 ＝ 12 : 10，故 x : y : z ＝ 9 : 12 : 10。",
                  "設 x ＝ 9k, y ＝ 12k, z ＝ 10k，代入 9k ＋ 12k ＋ 10k ＝ 62 ⇒ 31k ＝ 62 ⇒ k ＝ 2。",
                  "故 z ＝ 10 × 2 ＝ 20。"
                ],
                conceptBasis: "先以最小公倍數對齊連比公項，再設參數 k 代入總和求解。",
                formula: "x : y : z ＝ 9 : 12 : 10 ⇒ 31k ＝ 62 ⇒ z ＝ 20",
                optionAnalysis: {
                  A: "18 是 x 的值（9 × 2）。",
                  B: "正確！z ＝ 10 × 2 ＝ 20。",
                  C: "24 是 y 的值（12 × 2）。",
                  D: "誤將連比算成 3 : 4 : 5。"
                }
              }
            },
            {
              id: "jh7-2-u3-q2",
              unitId: "jh7-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "正反比判斷",
              stem: "已知 y 與 x 成反比，且當 x ＝ 6 時 y ＝ −4。試求當 x ＝ −8 時，y 的值為何？",
              options: [
                { label: "A", text: "3" },
                { label: "B", text: "−3" },
                { label: "C", text: "16/3" },
                { label: "D", text: "−16/3" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "y 與 x 成反比 ⇒ 設 xy ＝ k（定值）。",
                  "代入 x ＝ 6, y ＝ −4 得 k ＝ 6 × (−4) ＝ −24。",
                  "當 x ＝ −8 時，(−8) × y ＝ −24 ⇒ y ＝ 3。"
                ],
                conceptBasis: "反比關係滿足兩變量乘積 xy ＝ k 為非零定值。",
                formula: "xy ＝ −24 ⇒ (−8)y ＝ −24 ⇒ y ＝ 3",
                optionAnalysis: {
                  A: "正確！(−8) × 3 ＝ −24。",
                  B: "忽略負負得正，符號算錯。",
                  C: "誤用正比公式 y/x ＝ k 計算。",
                  D: "誤用正比公式且符號錯。"
                }
              }
            },
            {
              id: "jh7-2-u3-q3",
              unitId: "jh7-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考核心・線型函數",
              stem: "已知線型函數 f(x) ＝ ax ＋ b 的圖形通過 (2, 7) 與 (−1, −2) 兩點，試求 f(5) 的值為何？",
              options: [
                { label: "A", text: "14" },
                { label: "B", text: "16" },
                { label: "C", text: "13" },
                { label: "D", text: "19" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "代入兩點列聯立：{ 2a ＋ b ＝ 7 ； −a ＋ b ＝ −2 }。",
                  "兩式相減得 3a ＝ 9 ⇒ a ＝ 3，代回得 b ＝ 1，故 f(x) ＝ 3x ＋ 1。",
                  "計算 f(5) ＝ 3(5) ＋ 1 ＝ 16。"
                ],
                conceptBasis: "兩點代入線型函數 y ＝ ax ＋ b 聯立求係數，或直接用等差變化率 (7−(−2))/(2−(−1)) ＝ 3 推算。",
                formula: "f(x) ＝ 3x ＋ 1 ⇒ f(5) ＝ 16",
                optionAnalysis: {
                  A: "誤算常數 b ＝ −1。",
                  B: "正確！f(5) ＝ 3×5 ＋ 1 ＝ 16。",
                  C: "誤將斜率算成 2。",
                  D: "計算 3×5 ＋ 1 誤算成 19。"
                }
              }
            },
            {
              id: "jh7-2-u3-q4",
              unitId: "jh7-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "不等式解與應用",
              stem: "解一元一次不等式 (2x − 1)/3 − (x ＋ 2)/2 ≥ −1，則滿足此不等式的最小整數 x 為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "3" },
                { label: "C", text: "1" },
                { label: "D", text: "−2" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "兩邊同乘正數 6（不等號不變）：2(2x − 1) − 3(x ＋ 2) ≥ −6。",
                  "去括號：4x − 2 − 3x − 6 ≥ −6。",
                  "合併：x − 8 ≥ −6 ⇒ x ≥ 2。",
                  "滿足 x ≥ 2 的最小整數為 2。"
                ],
                conceptBasis: "同乘正數分母最小公倍數消去分母，留意分子負號分配與常數項同乘。",
                formula: "x − 8 ≥ −6 ⇒ x ≥ 2 ⇒ 最小整數 2",
                optionAnalysis: {
                  A: "正確！含等號故最小整數即端點 2。",
                  B: "誤以為不含等號而取下一個整數 3。",
                  C: "右邊 −1 忘記同乘 6。",
                  D: "去括號時 −3(x＋2) 忘記變號成 −6。"
                }
              }
            },
            {
              id: "jh7-2-u3-q5",
              unitId: "jh7-2-u3",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "拔尖・整數解邊界",
              stem: "若關於 x 的連不等式 −3 ＜ 2x − 1 ≤ k 恰好有 4 個整數解，則常數 k 的範圍為何？",
              options: [
                { label: "A", text: "5 ≤ k ＜ 7" },
                { label: "B", text: "5 ＜ k ≤ 7" },
                { label: "C", text: "3 ≤ k ＜ 5" },
                { label: "D", text: "4 ≤ k ＜ 6" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "三邊同加 1 再同除以 2：−1 ＜ x ≤ (k ＋ 1)/2。",
                  "大於 −1 的最小四個整數依序為 0, 1, 2, 3（共 4 個）。",
                  "欲使區間 (−1, (k＋1)/2] 恰含 0, 1, 2, 3（含 3 但不含 4），端點必滿足 3 ≤ (k ＋ 1)/2 ＜ 4。",
                  "三邊同乘 2 減 1：6 ≤ k ＋ 1 ＜ 8 ⇒ 5 ≤ k ＜ 7。"
                ],
                conceptBasis: "先解出 x 的區間表示，再逐一檢驗右端點含等號條件鎖定參數範圍。",
                formula: "3 ≤ (k ＋ 1)/2 ＜ 4 ⇒ 5 ≤ k ＜ 7",
                optionAnalysis: {
                  A: "正確！k ＝ 5 時上限為 3（含 3 恰 4 個）；k ＝ 7 時上限為 4（含 4 變 5 個，不合）。",
                  B: "左右端點等號位置顛倒。",
                  C: "誤將 −1 也算進整數解中。",
                  D: "移項化簡 (k＋1)/2 時漏乘 2 或漏減 1。"
                }
              }
            },
            {
              id: "jh7-2-u3-q6",
              unitId: "jh7-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱延伸・高中先修",
              stem: "[超綱延伸] 某雲端空間月費採分段線型函數計費：使用量不超過 50 GB 一律收費 200 元；超過 50 GB 的部分，每 1 GB 加收 8 元。若小宇本月預算不超過 420 元，且使用量為整數 GB，他本月最多可使用多少 GB？",
              options: [
                { label: "A", text: "77 GB" },
                { label: "B", text: "78 GB" },
                { label: "C", text: "52 GB" },
                { label: "D", text: "27 GB" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "預算 420 元 ＞ 200 元，故使用量 x ＞ 50 GB，套用第二段函數：f(x) ＝ 200 ＋ 8(x − 50)。",
                  "列不等式：200 ＋ 8(x − 50) ≤ 420。",
                  "8(x − 50) ≤ 220 ⇒ x − 50 ≤ 27.5 ⇒ x ≤ 77.5。",
                  "因使用量為整數 GB，取最大整數得 77 GB。"
                ],
                conceptBasis: "分段線型函數須區分基本額度與超量區間，再結合一元一次不等式求最大整數解。",
                formula: "200 ＋ 8(x − 50) ≤ 420 ⇒ x ≤ 77.5 ⇒ 最多 77 GB",
                optionAnalysis: {
                  A: "正確！77 GB 費用為 200 ＋ 8×27 ＝ 416 元 ≤ 420 元。",
                  B: "78 GB 費用為 200 ＋ 8×28 ＝ 424 元，超出預算。",
                  C: "誤把全部使用量都乘 8，列成 8x ≤ 420。",
                  D: "僅算出超量部分 27 GB，忘記加回基本額度 50 GB。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
