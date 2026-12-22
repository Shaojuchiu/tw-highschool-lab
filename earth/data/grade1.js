// 台灣高中互動學習網 — 高一必修地球科學（108課綱）
// 掛載全域變數 window.EARTH_DATA_G1
window.EARTH_DATA_G1 = {
  gradeId: "e1",
  gradeLabel: "高一必修地球科學",
  semesters: [
    {
      semesterId: "e1-1",
      semesterLabel: "一上",
      bookTitle: "必修地科上：天文宇宙與固體地球地質",
      units: [
        {
          id: "e1-1-u1",
          gradeId: "e1",
          gradeLabel: "高一",
          semesterId: "e1-1",
          semesterLabel: "一上",
          bookLabel: "必修地科",
          track: "必修",
          code: "Ch1",
          title: "宇宙起源、恆星演化與太陽系",
          subtitle: "大霹靂、宇宙微波背景、哈伯定律、赫羅圖與系外行星",
          examTags: ["學測必考", "宇宙膨脹", "赫羅圖", "恆星演化", "適居帶"],
          summary:
            "從約 138 億年前的大霹靂出發，透過星系紅移、宇宙微波背景輻射與輕元素豐度證實宇宙正在膨脹；進而以赫羅圖連結恆星光度、表面溫度與質量，掌握不同質量恆星的演化歸宿，並從太陽系結構延伸至系外行星與適居帶探索。",
          lessons: {
            basic: {
              focus: "建立宇宙誕生證據、空間尺度與太陽系兩大行星群的核心觀念。",
              keyPoints: [
                {
                  heading: "大霹靂理論與宇宙膨脹證據",
                  content:
                    "現代宇宙學指出宇宙誕生於約 138 億年前極高溫、極高密度的奇點，隨後空間持續膨脹並冷卻。支持大霹靂的三大觀測證據包括：(1) 遙遠星系光譜普遍呈現紅移，顯示空間膨脹；(2) 充滿全天空、約 2.7 K 的宇宙微波背景輻射（CMB）；(3) 早期核融合留下約 75% 氫與 25% 氦的輕元素質量比。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>T</mi><mtext>CMB</mtext></msub><mo>&#x2248;</mo><mn>2.7</mn><mspace width="0.2em"/><mtext>K</mtext><mo>,</mo><mspace width="0.8em"/><mi>t</mi><mo>&#x2248;</mo><mn>13.8</mn><mo>&#xD7;</mo><msup><mn>10</mn><mn>9</mn></msup><mspace width="0.2em"/><mtext>年</mtext></math>',
                  svgCaption: "大霹靂至今約 138 億年的宇宙演化與空間膨脹示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大霹靂宇宙膨脹時間軸">
  <defs>
    <linearGradient id="earth-e1-1-u1-b1-bg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#fde68a"/>
      <stop offset="35%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
    <marker id="earth-e1-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <path d="M52,130 C95,98 150,74 430,44 L430,216 C150,186 95,162 52,130 Z" fill="url(#earth-e1-1-u1-b1-bg)" opacity="0.9"/>
  <circle cx="52" cy="130" r="8" fill="#f59e0b" stroke="#ffffff" stroke-width="2"/>
  <line x1="120" y1="90" x2="120" y2="170" stroke="#fef08a" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="220" cy="115" r="4" fill="#e0e7ff"/>
  <circle cx="235" cy="145" r="3" fill="#c7d2fe"/>
  <circle cx="340" cy="95" r="5" fill="#fde047"/>
  <circle cx="365" cy="155" r="5" fill="#93c5fd"/>
  <circle cx="405" cy="126" r="6" fill="#38bdf8"/>
  <line x1="45" y1="234" x2="440" y2="234" stroke="#475569" stroke-width="1.5" marker-end="url(#earth-e1-1-u1-b1-arr)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="24" text-anchor="middle" font-weight="bold" font-size="14">大霹靂與宇宙空間膨脹演化</text>
    <text x="52" y="108" text-anchor="middle" fill="#b45309" font-weight="bold">大霹靂</text>
    <text x="128" y="72" text-anchor="middle" fill="#1e293b">38 萬年</text>
    <text x="128" y="192" text-anchor="middle" fill="#1e293b">CMB 釋放</text>
    <text x="235" y="182" text-anchor="middle" fill="#f8fafc">首批恆星</text>
    <text x="360" y="196" text-anchor="middle" fill="#f8fafc">星系形成</text>
    <text x="412" y="74" text-anchor="middle" fill="#f8fafc">現今 138 億年</text>
    <text x="425" y="248" text-anchor="end" fill="#475569">時間演化</text>
  </g>
</svg>`
                },
                {
                  heading: "太陽系八大行星：類地與類木行星",
                  content:
                    "約 46 億年前太陽星雲收縮形成太陽與行星。靠近太陽處溫度高，僅耐高溫的金屬與矽酸鹽能凝結，形成體積小、密度高、固態岩質的類地行星（水、金、地、火）；雪線以外溫度低，冰與氫氦氣體大量聚集，形成體積大、密度低、衛星多且具行星環的類木行星（木、土、天、海）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mn>1</mn><mspace width="0.2em"/><mtext>AU</mtext><mo>&#x2248;</mo><mn>1.5</mn><mo>&#xD7;</mo><msup><mn>10</mn><mn>8</mn></msup><mspace width="0.2em"/><mtext>km</mtext><mo>,</mo><mspace width="0.6em"/><msub><mi>&#x3C1;</mi><mtext>類地</mtext></msub><mo>&gt;</mo><msub><mi>&#x3C1;</mi><mtext>類木</mtext></msub></math>',
                  svgCaption: "太陽系雪線內外類地行星與類木行星特徵對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="太陽系類地與類木行星分區">
  <defs>
    <radialGradient id="earth-e1-1-u1-b2-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#f97316"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#0f172a" rx="8"/>
  <circle cx="34" cy="130" r="24" fill="url(#earth-e1-1-u1-b2-sun)"/>
  <circle cx="84" cy="130" r="5" fill="#94a3b8"/>
  <circle cx="110" cy="130" r="8" fill="#fbbf24"/>
  <circle cx="142" cy="130" r="9" fill="#3b82f6"/>
  <circle cx="174" cy="130" r="7" fill="#ef4444"/>
  <line x1="208" y1="48" x2="208" y2="215" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="256" cy="130" r="24" fill="#d97706"/>
  <ellipse cx="326" cy="130" rx="32" ry="8" fill="none" stroke="#fde68a" stroke-width="3"/>
  <circle cx="326" cy="130" r="18" fill="#eab308"/>
  <circle cx="388" cy="130" r="13" fill="#38bdf8"/>
  <circle cx="436" cy="130" r="13" fill="#2563eb"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#e2e8f0">
    <text x="240" y="26" text-anchor="middle" font-weight="bold" font-size="14" fill="#f8fafc">太陽系類地行星與類木行星分區</text>
    <text x="128" y="64" text-anchor="middle" fill="#fca5a5" font-weight="bold">類地行星（高密度岩質）</text>
    <text x="345" y="64" text-anchor="middle" fill="#93c5fd" font-weight="bold">類木行星（低密度氣冰巨）</text>
    <text x="208" y="232" text-anchor="middle" fill="#38bdf8">小行星帶／雪線</text>
    <text x="84" y="162" text-anchor="middle">水</text>
    <text x="110" y="162" text-anchor="middle">金</text>
    <text x="142" y="162" text-anchor="middle">地</text>
    <text x="174" y="162" text-anchor="middle">火</text>
    <text x="256" y="176" text-anchor="middle">木星</text>
    <text x="326" y="176" text-anchor="middle">土星</text>
    <text x="388" y="176" text-anchor="middle">天王</text>
    <text x="436" y="176" text-anchor="middle">海王</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "宇宙微波背景輻射目前約為 2.7 K，是因為早期高溫輻射隨著宇宙空間膨脹而波長拉長、溫度下降所致。"
            },
            standard: {
              focus: "熟練哈伯定律推算與赫羅圖判讀，連結恆星顏色、溫度、光度與半徑。",
              keyPoints: [
                {
                  heading: "哈伯定律與星系紅移",
                  content:
                    "哈伯發現遙遠星系遠離地球的退行速度 v 與其距離 d 成正比，即 v = H0·d。宇宙膨脹是空間本身的延展，沒有特定中心；斜率 H0 稱為哈伯常數，其倒數 1/H0 可估算宇宙年齡的上限。近距星系（如仙女座星系）因局部重力吸引強於空間膨脹，仍可能呈現藍移。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>v</mi><mo>=</mo><msub><mi>H</mi><mn>0</mn></msub><mi>d</mi><mo>,</mo><mspace width="0.8em"/><mi>z</mi><mo>=</mo><mfrac><mrow><mi>&#x3BB;</mi><mo>&#x2212;</mo><msub><mi>&#x3BB;</mi><mn>0</mn></msub></mrow><msub><mi>&#x3BB;</mi><mn>0</mn></msub></mfrac><mo>&#x2248;</mo><mfrac><mi>v</mi><mi>c</mi></mfrac></math>',
                  svgCaption: "星系退行速度與距離呈正比的哈伯定律關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="哈伯定律速度與距離關係圖">
  <defs>
    <marker id="earth-e1-1-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <line x1="72" y1="214" x2="430" y2="214" stroke="#334155" stroke-width="2" marker-end="url(#earth-e1-1-u1-s1-arr)"/>
  <line x1="72" y1="214" x2="72" y2="42" stroke="#334155" stroke-width="2" marker-end="url(#earth-e1-1-u1-s1-arr)"/>
  <line x1="72" y1="214" x2="395" y2="62" stroke="#2563eb" stroke-width="2.5"/>
  <circle cx="135" cy="186" r="5" fill="#dc2626"/>
  <circle cx="205" cy="148" r="5" fill="#dc2626"/>
  <circle cx="272" cy="124" r="5" fill="#dc2626"/>
  <circle cx="348" cy="82" r="5" fill="#dc2626"/>
  <line x1="205" y1="151" x2="295" y2="151" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="295" y1="151" x2="295" y2="109" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="26" text-anchor="middle" font-weight="bold" font-size="14">哈伯定律：星系退行速度與距離線性關係</text>
    <text x="64" y="46" text-anchor="end" font-weight="bold">退行速度 v</text>
    <text x="430" y="236" text-anchor="end" font-weight="bold">星系距離 d (Mpc)</text>
    <text x="250" y="168" text-anchor="middle" fill="#475569">Δd</text>
    <text x="316" y="134" text-anchor="start" fill="#475569">Δv</text>
    <text x="342" y="64" text-anchor="middle" fill="#1d4ed8" font-weight="bold">斜率 = H0 ≈ 70 km/s/Mpc</text>
    <text x="155" y="204" text-anchor="start" fill="#b91c1c">近距星系紅移小</text>
  </g>
</svg>`
                },
                {
                  heading: "赫羅圖（H-R Diagram）與恆星物理性質",
                  content:
                    "赫羅圖橫軸為表面溫度（左高右低，對應光譜型 OBAFGKM 與藍白黃紅顏色），縱軸為絕對星等或光度（上亮下暗）。約 90% 恆星位於左上至右下的主序帶，正穩定進行核心氫核融合。右上角的紅巨星／超巨星溫度低卻光度高，由 L = 4πR²σT⁴ 可知其半徑極大；左下角的白矮星溫度高卻光度低，表示半徑極小。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>L</mi><mo>=</mo><mn>4</mn><mi>&#x3C0;</mi><msup><mi>R</mi><mn>2</mn></msup><mi>&#x3C3;</mi><msup><mi>T</mi><mn>4</mn></msup><mo>,</mo><mspace width="0.8em"/><mi>b</mi><mo>=</mo><mfrac><mi>L</mi><mrow><mn>4</mn><mi>&#x3C0;</mi><msup><mi>d</mi><mn>2</mn></msup></mrow></mfrac></math>',
                  svgCaption: "赫羅圖主序帶、紅巨星與白矮星分區示意（溫度左高右低）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="赫羅圖恆星分類">
  <defs>
    <linearGradient id="earth-e1-1-u1-s2-ms" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#60a5fa"/>
      <stop offset="50%" stop-color="#fde047"/>
      <stop offset="100%" stop-color="#ef4444"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#0f172a" rx="8"/>
  <line x1="68" y1="214" x2="432" y2="214" stroke="#94a3b8" stroke-width="1.8"/>
  <line x1="68" y1="214" x2="68" y2="42" stroke="#94a3b8" stroke-width="1.8"/>
  <path d="M104,64 C170,104 280,152 396,196" fill="none" stroke="url(#earth-e1-1-u1-s2-ms)" stroke-width="14" stroke-linecap="round" opacity="0.85"/>
  <ellipse cx="366" cy="82" rx="46" ry="22" fill="#f97316" opacity="0.78"/>
  <ellipse cx="148" cy="184" rx="38" ry="14" fill="#e0f2fe" opacity="0.85"/>
  <circle cx="248" cy="134" r="6" fill="#fef08a" stroke="#ffffff" stroke-width="1.8"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#e2e8f0">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14" fill="#f8fafc">赫羅圖（H-R Diagram）恆星分布</text>
    <text x="60" y="54" text-anchor="end">亮</text>
    <text x="60" y="130" text-anchor="end">光度 L</text>
    <text x="60" y="206" text-anchor="end">暗</text>
    <text x="98" y="236" text-anchor="middle" fill="#60a5fa">高溫 O/B（藍）</text>
    <text x="248" y="236" text-anchor="middle" fill="#fde047">G（黃）</text>
    <text x="396" y="236" text-anchor="middle" fill="#f87171">低溫 M（紅）</text>
    <text x="366" y="86" text-anchor="middle" fill="#ffffff" font-weight="bold">紅巨星</text>
    <text x="148" y="188" text-anchor="middle" fill="#0f172a" font-weight="bold">白矮星</text>
    <text x="278" y="128" text-anchor="start" fill="#fef08a">太陽（主序星）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "紅巨星表面溫度比太陽低，但光度遠高於太陽，這代表紅巨星的半徑遠大於太陽。"
            },
            advanced: {
              focus: "比較不同質量恆星的演化與重元素起源，並延伸至系外行星偵測與適居帶分析。",
              keyPoints: [
                {
                  heading: "恆星質量決定壽命與終結命運",
                  content:
                    "恆星的主序壽命取決於質量：大質量恆星雖燃料較多，但核心壓力與溫度極高，核融合速率遠快於小質量恆星（光度約與 M^3.5 成正比），因此壽命反而最短。中小質量恆星（如太陽）演化成紅巨星後拋出外層形成行星狀星雲，核心留成白矮星；大質量恆星（>8 倍太陽質量）則會經超新星爆炸合成比鐵更重的元素，核心塌縮成中子星或黑洞。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x3C4;</mi><mtext>MS</mtext></msub><mo>&#x221D;</mo><mfrac><mi>M</mi><mi>L</mi></mfrac><mo>&#x221D;</mo><msup><mi>M</mi><mrow><mo>&#x2212;</mo><mn>2.5</mn></mrow></msup></math>',
                  svgCaption: "中小質量與大質量恆星之演化分岔路徑",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="不同質量恆星演化路徑">
  <defs>
    <marker id="earth-e1-1-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#94a3b8"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#0f172a" rx="8"/>
  <rect x="20" y="108" width="76" height="44" rx="8" fill="#334155" stroke="#94a3b8"/>
  <line x1="96" y1="120" x2="142" y2="82" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#earth-e1-1-u1-a1-arr)"/>
  <line x1="96" y1="140" x2="142" y2="180" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#earth-e1-1-u1-a1-arr)"/>
  <rect x="148" y="60" width="84" height="42" rx="8" fill="#eab308"/>
  <line x1="232" y1="81" x2="262" y2="81" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#earth-e1-1-u1-a1-arr)"/>
  <rect x="268" y="60" width="78" height="42" rx="8" fill="#f97316"/>
  <line x1="346" y1="81" x2="376" y2="81" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#earth-e1-1-u1-a1-arr)"/>
  <rect x="382" y="60" width="78" height="42" rx="8" fill="#e0f2fe"/>
  <rect x="148" y="160" width="84" height="42" rx="8" fill="#3b82f6"/>
  <line x1="232" y1="181" x2="262" y2="181" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#earth-e1-1-u1-a1-arr)"/>
  <rect x="268" y="160" width="78" height="42" rx="8" fill="#dc2626"/>
  <line x1="346" y1="181" x2="376" y2="181" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#earth-e1-1-u1-a1-arr)"/>
  <rect x="382" y="160" width="78" height="42" rx="8" fill="#6366f1"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#f8fafc">
    <text x="240" y="26" text-anchor="middle" font-weight="bold" font-size="14">恆星質量決定演化路徑與最終歸宿</text>
    <text x="58" y="134" text-anchor="middle">分子雲</text>
    <text x="190" y="85" text-anchor="middle" fill="#0f172a" font-weight="bold">中小質量星</text>
    <text x="307" y="85" text-anchor="middle">紅巨星</text>
    <text x="421" y="85" text-anchor="middle" fill="#0f172a" font-weight="bold">白矮星</text>
    <text x="190" y="185" text-anchor="middle" font-weight="bold">大質量星</text>
    <text x="307" y="185" text-anchor="middle">超新星</text>
    <text x="421" y="177" text-anchor="middle">中子星</text>
    <text x="421" y="194" text-anchor="middle">或黑洞</text>
    <text x="240" y="236" text-anchor="middle" fill="#cbd5e1">質量越大 → 消耗越快 → 主序壽命越短</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 系外行星凌日法與適居帶距離",
                  content:
                    "[超綱延伸] 尋找系外行星最常用的凌日法（Transit Method）是觀測行星通過恆星前方時造成的週期性星光微幅變暗。亮度下降比例 ΔF/F 等於行星與恆星截面積之比 (Rp/R*)²，而重複出現的間隔即為公轉週期 P。恆星的「適居帶」指行星表面能維持液態水的軌道範圍，其中心距離約與恆星光度開根號成正比（d_HZ ∝ √L）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mrow><mi>&#x394;</mi><mi>F</mi></mrow><mi>F</mi></mfrac><mo>=</mo><msup><mrow><mo>(</mo><mfrac><msub><mi>R</mi><mi>p</mi></msub><msub><mi>R</mi><mo>*</mo></msub></mfrac><mo>)</mo></mrow><mn>2</mn></msup><mo>,</mo><mspace width="0.8em"/><msub><mi>d</mi><mtext>HZ</mtext></msub><mo>&#x221D;</mo><msqrt><mi>L</mi></msqrt></math>',
                  svgCaption: "[超綱延伸] 凌日法光變曲線與行星半徑估算原理",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凌日法光變曲線">
  <defs>
    <radialGradient id="earth-e1-1-u1-a2-star" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <circle cx="240" cy="78" r="28" fill="url(#earth-e1-1-u1-a2-star)"/>
  <line x1="115" y1="78" x2="365" y2="78" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="240" cy="78" r="7" fill="#1e293b"/>
  <line x1="64" y1="214" x2="432" y2="214" stroke="#334155" stroke-width="1.8"/>
  <line x1="64" y1="214" x2="64" y2="124" stroke="#334155" stroke-width="1.8"/>
  <polyline points="72,146 184,146 202,192 278,192 296,146 420,146" fill="none" stroke="#2563eb" stroke-width="3"/>
  <line x1="312" y1="146" x2="312" y2="192" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3 2"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="24" text-anchor="middle" font-weight="bold" font-size="14">凌日法（Transit Method）光變曲線</text>
    <text x="240" y="118" text-anchor="middle" fill="#475569">行星遮蔽部分星光</text>
    <text x="56" y="148" text-anchor="end">亮度</text>
    <text x="424" y="236" text-anchor="end">時間 t</text>
    <text x="322" y="174" text-anchor="start" fill="#dc2626" font-weight="bold">ΔF/F = (Rp/R*)²</text>
    <text x="240" y="208" text-anchor="middle" fill="#1d4ed8">凌日期間亮度平底下降</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 若一顆恆星光度為太陽的 4 倍，其適居帶中心距離約為太陽適居帶（1 AU）的 2 倍（2 AU）。"
            }
          },
          confusions: [
            {
              title: "視星等（m）vs 絕對星等（M）與亮度關係",
              compareTable: {
                headers: ["比較項目", "視星等 (m)", "絕對星等 (M)"],
                rows: [
                  ["定義方式", "在地球上實際觀測到的明亮程度", "將恆星統一置於 10 秒差距（32.6 光年）處的視星等"],
                  ["是否受距離影響", "受距離與星際消光影響", "不受距離影響，直接反映本質光度 L"],
                  ["數值大小意義", "數值越小越亮（太陽約 -26.7）", "數值越小光度越高（太陽約 +4.8）"],
                  ["星等差與亮度比", "每差 5 等，視亮度差 100 倍（每差 1 等約 2.512 倍）", "每差 5 等，真實光度差 100 倍"]
                ]
              },
              trapAlert: "常考陷阱：星等數值「越小（甚至為負）」代表「越亮」，且絕對星等才能比較兩恆星真實發光能力（光度），不可用視星等直接推斷半徑或質量。"
            },
            {
              title: "大質量主序星 vs 小質量主序星的壽命迷思",
              compareTable: {
                headers: ["比較項目", "大質量主序星（O/B 型）", "小質量主序星（K/M 型）"],
                rows: [
                  ["核心氫燃料總量", "較多", "較少"],
                  ["核融合消耗速率", "極快（光度 ∝ M^3.5）", "極慢"],
                  ["主序帶壽命", "極短（數百萬～數千萬年）", "極長（數百億～上兆年）"],
                  ["最終歸宿", "超新星爆炸 → 中子星或黑洞", "紅巨星 → 白矮星（極小質量直接冷卻）"]
                ]
              },
              trapAlert: "常考陷阱：學生常誤以為「燃料多就活得久」，但大質量恆星消耗燃料的速率遠超過燃料增加的倍數，反而最早離開主序帶。"
            }
          ],
          questions: [
            {
              id: "earth-e1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "下列哪一項觀測證據最直接支持「宇宙早期曾處於極高溫高密度狀態，並隨空間膨脹逐漸冷卻」？",
              options: [
                { label: "A", text: "全天空均勻分布且溫度約 2.7 K 的宇宙微波背景輻射" },
                { label: "B", text: "太陽系內八大行星皆以相同方向繞太陽公轉" },
                { label: "C", text: "地球表面存在液態水與臭氧層保護生物" },
                { label: "D", text: "月球表面布滿大量隕石撞擊坑" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "大霹靂模型預測早期高溫宇宙在誕生約 38 萬年後釋出熱輻射。",
                  "隨著 138 億年的空間膨脹，該輻射波長被拉長至微波波段，對應黑體溫度約 2.7 K。"
                ],
                conceptBasis: "宇宙微波背景輻射（CMB）是大霹靂理論最關鍵的觀測證據之一。",
                optionAnalysis: {
                  A: "2.7 K 宇宙微波背景輻射即為早期高溫宇宙餘暉經空間膨脹紅移冷卻的直接證據。",
                  B: "八大行星同向公轉是太陽星雲收縮時角動量守恆的結果，與大霹靂無直接關聯。",
                  C: "地球液態水與臭氧層屬於行星適居條件與大氣演化，非宇宙誕生證據。",
                  D: "月球隕石坑反映太陽系早期重轟炸時期的撞擊歷史，與宇宙膨脹無關。"
                }
              }
            },
            {
              id: "earth-e1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "關於太陽系類地行星與類木行星的比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "類地行星的平均密度普遍低於類木行星" },
                { label: "B", text: "類木行星因位於雪線以外，主要富含氫、氦與冰物質，且多具有行星環" },
                { label: "C", text: "類地行星的質量與體積普遍大於類木行星" },
                { label: "D", text: "火星因表面呈現紅色氧化鐵，故歸類為類木行星" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "太陽星雲內側溫度高，僅金屬與矽酸鹽凝結成高密度、小體積的類地行星（水、金、地、火）。",
                  "雪線以外溫度低，能保留大量氫、氦氣體與水冰、甲烷冰，形成體積大、密度低、衛星多且有行星環的類木行星（木、土、天、海）。"
                ],
                conceptBasis: "太陽星雲溫度梯度決定類地與類木行星的成分與物理特徵。",
                optionAnalysis: {
                  A: "類地行星由岩石與金屬組成，平均密度（約 3.9–5.5 g/cm³）遠高於類木行星（約 0.7–1.6 g/cm³）。",
                  B: "雪線以外低溫環境利於冰與氫氦聚集，四顆類木行星皆具有行星環系統。",
                  C: "類木行星的質量與體積遠大於類地行星。",
                  D: "火星屬於岩質高密度的類地行星。"
                }
              }
            },
            {
              id: "earth-e1-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "天文學家觀測甲、乙兩遙遠星系，測得甲星系退行速度為 1400 km/s，乙星系退行速度為 4200 km/s。若遵循哈伯定律，則乙星系與地球的距離約為甲星系的幾倍？",
              options: [
                { label: "A", text: "1/3 倍" },
                { label: "B", text: "1/9 倍" },
                { label: "C", text: "3 倍" },
                { label: "D", text: "9 倍" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "依據哈伯定律 v = H0·d，在哈伯常數 H0 相同下，距離 d 與退行速度 v 成正比。",
                  "計算比值：d乙 / d甲 = v乙 / v甲 = 4200 / 1400 = 3。"
                ],
                conceptBasis: "哈伯定律中星系退行速度與距離呈線性正比關係。",
                optionAnalysis: {
                  A: "將退行速度與距離誤判為反比關係。",
                  B: "誤套用平方反比定律來計算距離。",
                  C: "退行速度為 3 倍，依 v = H0·d 可知距離亦為 3 倍。",
                  D: "誤將速度比平方（3² = 9）。"
                }
              }
            },
            {
              id: "earth-e1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "在赫羅圖上，甲星位於右上角（表面溫度約 3500 K，光度約太陽的 1000 倍），乙星位於左下角（表面溫度約 15000 K，光度約太陽的 0.01 倍）。關於甲、乙兩星的敘述何者正確？",
              options: [
                { label: "A", text: "甲星為白矮星，顏色偏藍白" },
                { label: "B", text: "乙星半徑遠大於甲星，屬於紅巨星" },
                { label: "C", text: "兩星皆位於主序帶上，正穩定進行核心氫融合" },
                { label: "D", text: "甲星為半徑極大的紅巨星，乙星為體積緻密的高溫白矮星" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "依 L = 4πR²σT⁴，甲星溫度低（偏紅）卻光度極高，表示半徑極大，屬於紅巨星。",
                  "乙星表面溫度極高（偏藍白）卻光度極低，表示發光表面積極小，屬於白矮星。"
                ],
                conceptBasis: "赫羅圖分區與史蒂芬－波茲曼光度公式判讀。",
                optionAnalysis: {
                  A: "甲星溫度低且光度高，為偏紅的紅巨星而非白矮星。",
                  B: "乙星雖高溫但光度極低，半徑遠小於甲星。",
                  C: "右上角紅巨星與左下角白矮星皆已離開主序帶。",
                  D: "甲星位於右上角為紅巨星，乙星位於左下角為高溫小半徑的白矮星。"
                }
              }
            },
            {
              id: "earth-e1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測計算",
              stem: "已知某恆星的絕對星等為 +2 等，而太陽的絕對星等約為 +5 等（簡化近似值）。若不計星際消光，當此恆星與太陽置於相同距離處時，該恆星的光度約為太陽的幾倍？",
              options: [
                { label: "A", text: "約 16 倍" },
                { label: "B", text: "約 3 倍" },
                { label: "C", text: "約 100 倍" },
                { label: "D", text: "約 0.06 倍" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "兩者絕對星等相差 ΔM = 5 - 2 = 3 等，且該恆星數值較小代表光度較高。",
                  "每差 1 星等亮度相差約 2.512 倍，差 3 星等為 2.512³ ≈ 15.85 倍（約 16 倍）。"
                ],
                conceptBasis: "星等與亮度呈對數關係：ΔM = 1 對應 2.512 倍，ΔM = 5 對應 100 倍。",
                optionAnalysis: {
                  A: "絕對星等小 3 等，光度為 2.512³ ≈ 16 倍。",
                  B: "誤把星等差當作線性倍數計算。",
                  C: "100 倍對應的是相差 5 星等而非 3 星等。",
                  D: "將星等大小與亮度方向弄反（誤算成 1/16）。"
                }
              }
            },
            {
              id: "earth-e1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "關於恆星內部核融合與宇宙中重元素的起源，下列敘述何者正確？",
              options: [
                { label: "A", text: "大霹靂發生後 3 分鐘內便已合成地球上所有的鐵與金元素" },
                { label: "B", text: "比鐵更重的元素（如金、鈾）主要在大質量恆星超新星爆炸或中子星合併等劇烈事件中合成" },
                { label: "C", text: "太陽核心目前正以碳核融合為主要能量來源" },
                { label: "D", text: "質量越大的恆星因氫燃料越多，主序帶壽命也越長" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "大霹靂僅產生氫、氦與微量鋰。",
                  "一般恆星核融合最高只能穩定進行至鐵核；比鐵更重的元素需透過超新星爆炸或中子星合併的快中子捕獲過程生成。"
                ],
                conceptBasis: "恆星核合成與超新星重元素起源。",
                optionAnalysis: {
                  A: "大霹靂核合成僅生成氫、氦與極微量鋰，不含鐵與金。",
                  B: "鐵之後的核融合不釋放能量，重元素須仰賴超新星爆炸或中子星合併等高能事件合成。",
                  C: "太陽目前處於主序星階段，核心進行的是氫融合成氦。",
                  D: "大質量恆星核融合消耗速率極快，主序壽命反而遠短於小質量恆星。"
                }
              }
            },
            {
              id: "earth-e1-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階探究",
              stem: "[超綱延伸] 天文學家利用凌日法觀測一顆半徑與太陽相同的恆星，發現某系外行星凌日時，恆星總亮度下降了 0.01%（即 10⁻⁴）。試推算該系外行星的半徑約為恆星半徑的幾倍？",
              options: [
                { label: "A", text: "0.0001 倍" },
                { label: "B", text: "0.001 倍" },
                { label: "C", text: "0.01 倍" },
                { label: "D", text: "0.1 倍" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "凌日法中亮度下降比例等於行星與恆星圓盤截面積比：ΔF / F = (Rp / R*)²。",
                  "代入 ΔF / F = 10⁻⁴，開根號得 Rp / R* = √(10⁻⁴) = 10⁻² = 0.01（約與地球／太陽半徑比相當）。"
                ],
                conceptBasis: "[超綱延伸] 凌日光變深度 ΔF/F = (Rp/R*)²。",
                optionAnalysis: {
                  A: "未開根號，直接將面積比當作半徑比。",
                  B: "開根號位數計算錯誤。",
                  C: "截面積比為 10⁻⁴，開根號得半徑比為 0.01 倍。",
                  D: "將 0.01% 誤讀為 1%（10⁻²）再取平方根。"
                }
              }
            },
            {
              id: "earth-e1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階素養",
              stem: "[超綱延伸] 若一顆紅矮星（M 型主序星）的光度僅為太陽的 0.01 倍，關於該紅矮星周圍「適居帶」的推論，下列何者最合理？",
              options: [
                { label: "A", text: "適居帶距離恆星約 10 AU，遠比地球軌道遙遠" },
                { label: "B", text: "適居帶距離恆星與太陽系相同，皆為 1 AU" },
                { label: "C", text: "紅矮星壽命極短，適居帶內行星不可能演化出穩定氣候" },
                { label: "D", text: "適居帶距離恆星約 0.1 AU，行星因極靠近母星而容易發生潮汐鎖定" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "適居帶中心距離與恆星光度開根號成正比：d_HZ = √(L / L☉) AU。",
                  "代入 L / L☉ = 0.01，得 d_HZ = √0.01 = 0.1 AU。",
                  "因距離母恆星極近，強烈潮汐力易使行星自轉與公轉同步（潮汐鎖定），一面永晝、一面永夜。"
                ],
                conceptBasis: "[超綱延伸] 恆星適居帶距離縮放與潮汐鎖定效應。",
                optionAnalysis: {
                  A: "誤將光度與適居帶距離視為反比關係。",
                  B: "適居帶位置隨母恆星光度調整，並非固定 1 AU。",
                  C: "紅矮星質量小、消耗極慢，主序壽命可達數百億至上兆年，遠長於太陽。",
                  D: "光度為 0.01 倍時適居帶約在 0.1 AU 處，近距軌道極易受潮汐力鎖定。"
                }
              }
            }
          ]
        },
        {
          id: "e1-1-u2",
          gradeId: "e1",
          gradeLabel: "高一",
          semesterId: "e1-1",
          semesterLabel: "一上",
          bookLabel: "必修地科",
          track: "必修",
          code: "Ch2",
          title: "地球的歷史、地層定年與化石演替",
          subtitle: "相對定年法則、不整合面、放射性半衰期與地質年代",
          examTags: ["學測必考", "地層排序", "半衰期計算", "標準化石", "大滅絕"],
          summary:
            "透過疊置、截切與包含等相對定年原則，結合不整合面判讀地質事件先後順序；再利用放射性同位素半衰期測得絕對年代，並藉由標準化石與顯生宙生物演替建構完整的地球 46 億年歷史。",
          lessons: {
            basic: {
              focus: "掌握相對定年四大法則與三種不整合面的幾何辨識。",
              keyPoints: [
                {
                  heading: "相對定年四大基本法則",
                  content:
                    "地質學家判讀未受倒轉之地層先後順序時，常運用四大法則：(1) 疊置定律：沉積岩層越下方越老、越上方越新；(2) 原始水平定律：沉積物最初多呈近水平堆積，若傾斜或褶皺代表曾受構造擠壓；(3) 截切定律：切穿既有岩層的斷層或火成岩脈，其形成年代必定較被切穿岩層年輕；(4) 包含定律：岩層中包裹的碎屑或捕獲岩必定比外圍宿主岩石更古老。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mtext>年代</mtext><mtext>底層</mtext></msub><mo>&gt;</mo><msub><mtext>年代</mtext><mtext>頂層</mtext></msub><mo>&gt;</mo><msub><mtext>年代</mtext><mtext>切穿岩脈</mtext></msub></math>',
                  svgCaption: "沉積疊置、火成岩脈截切與斷層錯動的相對年代示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="相對定年法則地質剖面">
  <defs>
    <pattern id="earth-e1-1-u2-b1-sand" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="4" cy="4" r="1.2" fill="#92400e" opacity="0.5"/>
      <circle cx="10" cy="9" r="1.2" fill="#92400e" opacity="0.5"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <rect x="46" y="168" width="286" height="44" fill="#cbd5e1" stroke="#475569"/>
  <rect x="46" y="124" width="286" height="44" fill="#fde68a" stroke="#475569"/>
  <rect x="46" y="124" width="286" height="44" fill="url(#earth-e1-1-u2-b1-sand)"/>
  <rect x="46" y="80" width="286" height="44" fill="#bae6fd" stroke="#475569"/>
  <polygon points="154,212 178,212 204,70 180,70" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/>
  <line x1="252" y1="62" x2="294" y2="222" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="6 3"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="26" text-anchor="middle" font-weight="bold" font-size="14">相對定年：疊置定律與截切定律</text>
    <text x="96" y="194" text-anchor="middle" font-weight="bold">甲層（最老）</text>
    <text x="96" y="150" text-anchor="middle" font-weight="bold">乙層（次老）</text>
    <text x="96" y="106" text-anchor="middle" font-weight="bold">丙層（較新）</text>
    <text x="192" y="58" text-anchor="middle" fill="#b91c1c" font-weight="bold">丁：火成岩脈</text>
    <text x="348" y="106" text-anchor="start" font-weight="bold">事件順序：</text>
    <text x="348" y="130" text-anchor="start">1. 甲 → 乙 → 丙</text>
    <text x="348" y="152" text-anchor="start">2. 丁岩脈侵入</text>
    <text x="348" y="174" text-anchor="start">3. 戊斷層切穿</text>
    <text x="240" y="242" text-anchor="middle" fill="#475569">截切者年代必晚於被截切者</text>
  </g>
</svg>`
                },
                {
                  heading: "不整合面的類型與地質意義",
                  content:
                    "不整合面是上下兩套岩層之間出現「沉積中斷與侵蝕缺失」的接觸面，代表該區曾經歷抬升露出水面、遭受侵蝕，再下沉重新沉積的過程。依上下岩層性質可分為：(1) 角度不整合（下方褶皺傾斜、上方水平）；(2) 平行不整合（上下沉積岩平行但中間有侵蝕面與年代缺失）；(3) 非整合（下方為火成岩或變質岩，上方覆蓋沉積岩）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>沉積</mtext><mo>&#x2192;</mo><mtext>抬升侵蝕（年代缺失）</mtext><mo>&#x2192;</mo><mtext>再下沉沉積</mtext></math>',
                  svgCaption: "角度不整合、平行不整合與非整合三種型態比較",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三種不整合面比較圖">
  <defs>
    <clipPath id="earth-e1-1-u2-b2-c1"><rect x="24" y="122" width="130" height="84"/></clipPath>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 角度不整合 -->
  <g clip-path="url(#earth-e1-1-u2-b2-c1)">
    <polygon points="10,206 70,110 105,110 45,206" fill="#cbd5e1" stroke="#475569"/>
    <polygon points="45,206 105,110 140,110 80,206" fill="#fde68a" stroke="#475569"/>
    <polygon points="80,206 140,110 175,110 115,206" fill="#bfdbfe" stroke="#475569"/>
  </g>
  <rect x="24" y="78" width="130" height="44" fill="#d9f99d" stroke="#475569"/>
  <path d="M24,122 Q40,116 56,122 T88,122 T120,122 T154,122" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- 平行不整合 -->
  <rect x="175" y="122" width="130" height="84" fill="#fde68a" stroke="#475569"/>
  <line x1="175" y1="164" x2="305" y2="164" stroke="#475569"/>
  <rect x="175" y="78" width="130" height="44" fill="#bfdbfe" stroke="#475569"/>
  <path d="M175,122 Q191,116 207,122 T239,122 T271,122 T305,122" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <!-- 非整合 -->
  <rect x="326" y="122" width="130" height="84" fill="#fca5a5" stroke="#475569"/>
  <path d="M342,144 L350,152 M350,144 L342,152 M386,162 L394,170 M394,162 L386,170 M424,142 L432,150 M432,142 L424,150" stroke="#7f1d1d" stroke-width="1.5"/>
  <rect x="326" y="78" width="130" height="44" fill="#bae6fd" stroke="#475569"/>
  <path d="M326,122 Q342,116 358,122 T390,122 T422,122 T456,122" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="26" text-anchor="middle" font-weight="bold" font-size="14">三種常見不整合面（紅線表侵蝕面）</text>
    <text x="89" y="64" text-anchor="middle" font-weight="bold">角度不整合</text>
    <text x="240" y="64" text-anchor="middle" font-weight="bold">平行不整合</text>
    <text x="391" y="64" text-anchor="middle" font-weight="bold">非整合</text>
    <text x="89" y="228" text-anchor="middle" fill="#475569">下傾斜／上水平</text>
    <text x="240" y="228" text-anchor="middle" fill="#475569">上下平行缺年代</text>
    <text x="391" y="228" text-anchor="middle" fill="#475569">下火成變質／上沉積</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "角度不整合必定經歷過「沉積 → 擠壓傾斜或褶皺 → 抬升侵蝕 → 下沉再沉積」四階段。"
            },
            standard: {
              focus: "熟練放射性同位素半衰期絕對定年計算與地質年代標準化石對應。",
              keyPoints: [
                {
                  heading: "放射性同位素定年與半衰期衰變",
                  content:
                    "放射性母同位素以固定速率衰變為穩定子同位素，不受溫度、壓力或化學反應影響。每經過 1 個半衰期（T½），母核數量減半，剩餘比例為 (1/2)^n，母核與子核之比為 1 : (2^n - 1)。火成岩冷卻結晶瞬間「定年時鐘」歸零，最能準確測得結晶絕對年代；碳-14（T½ ≈ 5730 年）適合測定數萬年內的有機物，而鈾-238 或鉀-40 則用於數百萬至數十億年古老岩石。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>N</mi><mo>=</mo><msub><mi>N</mi><mn>0</mn></msub><msup><mrow><mo>(</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo></mrow><mfrac><mi>t</mi><msub><mi>T</mi><mrow><mn>1</mn><mo>/</mo><mn>2</mn></mrow></msub></mfrac></msup><mo>,</mo><mspace width="0.8em"/><mfrac><mi>D</mi><mi>N</mi></mfrac><mo>=</mo><msup><mn>2</mn><mi>n</mi></msup><mo>&#x2212;</mo><mn>1</mn></math>',
                  svgCaption: "母核衰減與子核累積之放射性半衰期曲線",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="放射性半衰期母子核變化曲線">
  <defs>
    <marker id="earth-e1-1-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <line x1="70" y1="212" x2="432" y2="212" stroke="#334155" stroke-width="1.8" marker-end="url(#earth-e1-1-u2-s1-arr)"/>
  <line x1="70" y1="212" x2="70" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#earth-e1-1-u2-s1-arr)"/>
  <line x1="70" y1="132" x2="410" y2="132" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <line x1="150" y1="52" x2="150" y2="212" stroke="#cbd5e1" stroke-dasharray="4 3"/>
  <path d="M70,52 Q110,104 150,132 T230,172 T310,192 T390,202" fill="none" stroke="#2563eb" stroke-width="3"/>
  <path d="M70,212 Q110,160 150,132 T230,92 T310,72 T390,62" fill="none" stroke="#dc2626" stroke-width="3"/>
  <circle cx="150" cy="132" r="5" fill="#0f172a"/>
  <circle cx="230" cy="172" r="4" fill="#2563eb"/>
  <circle cx="230" cy="92" r="4" fill="#dc2626"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">放射性同位素半衰期衰變曲線</text>
    <text x="62" y="56" text-anchor="end">100%</text>
    <text x="62" y="136" text-anchor="end">50%</text>
    <text x="62" y="214" text-anchor="end">0%</text>
    <text x="150" y="232" text-anchor="middle">1 T½</text>
    <text x="230" y="232" text-anchor="middle">2 T½</text>
    <text x="310" y="232" text-anchor="middle">3 T½</text>
    <text x="390" y="232" text-anchor="middle">4 T½</text>
    <text x="355" y="54" text-anchor="middle" fill="#dc2626" font-weight="bold">子核累積 (D)</text>
    <text x="355" y="186" text-anchor="middle" fill="#2563eb" font-weight="bold">母核剩餘 (N)</text>
    <text x="160" y="124" text-anchor="start">母:子 = 1:1</text>
  </g>
</svg>`
                },
                {
                  heading: "地質年代劃分與標準化石（指準化石）",
                  content:
                    "地質年代依生物演替分為前寒武紀（佔地球歷史近 88%）與顯生宙（古生代、中生代、新生代）。優良的標準化石須具備四大條件：生存年代短、地理分布廣、數量多、特徵易辨識。代表性標準化石如古生代的三葉蟲與筆石、中生代的菊石與恐龍、新生代的貨幣蟲與哺乳類；而珊瑚、樹葉等對環境敏感的化石則屬「指相化石」，用於重建古環境。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>前寒武紀</mtext><mspace width="0.2em"/><mo>(</mo><mn>46</mn><mo>&#x2192;</mo><mn>5.4</mn><mtext>億年</mtext><mo>)</mo><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>古生代</mtext><mo>(</mo><mn>5.4</mn><mo>&#x2192;</mo><mn>2.5</mn><mo>)</mo><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>中生代</mtext><mo>(</mo><mn>2.5</mn><mo>&#x2192;</mo><mn>0.66</mn><mo>)</mo></math>',
                  svgCaption: "顯生宙三大地質年代與代表性標準化石時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地質年代與標準化石時間軸">
  <defs>
    <linearGradient id="earth-e1-1-u2-s2-bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#64748b"/>
      <stop offset="100%" stop-color="#94a3b8"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <rect x="24" y="88" width="116" height="58" rx="6" fill="url(#earth-e1-1-u2-s2-bar)"/>
  <rect x="146" y="88" width="114" height="58" rx="6" fill="#38bdf8"/>
  <rect x="266" y="88" width="104" height="58" rx="6" fill="#4ade80"/>
  <rect x="376" y="88" width="80" height="58" rx="6" fill="#fbbf24"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="26" text-anchor="middle" font-weight="bold" font-size="14">地球地質年代與標準化石演替（非等比例）</text>
    <text x="82" y="114" text-anchor="middle" fill="#ffffff" font-weight="bold">前寒武紀</text>
    <text x="82" y="134" text-anchor="middle" fill="#f1f5f9">46～5.4 億年</text>
    <text x="203" y="114" text-anchor="middle" fill="#0f172a" font-weight="bold">古生代</text>
    <text x="203" y="134" text-anchor="middle" fill="#0f172a">5.4～2.5 億年</text>
    <text x="318" y="114" text-anchor="middle" fill="#0f172a" font-weight="bold">中生代</text>
    <text x="318" y="134" text-anchor="middle" fill="#0f172a">2.5～0.66 億年</text>
    <text x="416" y="114" text-anchor="middle" fill="#0f172a" font-weight="bold">新生代</text>
    <text x="416" y="134" text-anchor="middle" fill="#0f172a">0.66 億～今</text>
    <text x="82" y="176" text-anchor="middle">藍綠菌疊層石</text>
    <text x="203" y="176" text-anchor="middle">三葉蟲、魚類</text>
    <text x="318" y="176" text-anchor="middle">菊石、恐龍</text>
    <text x="416" y="176" text-anchor="middle">哺乳類、人類</text>
    <text x="240" y="226" text-anchor="middle" fill="#475569">前寒武紀佔地球歷史約 88%，寒武紀大爆發後化石大增</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若某火成岩標本中母核與子核數量比為 1 : 7，代表母核剩餘 1/8，已經過 3 個半衰期。"
            },
            advanced: {
              focus: "結合相對定年與火成岩絕對定年框定沉積岩年代，並剖析大滅絕與大氣氧氣演化。",
              keyPoints: [
                {
                  heading: "複合地質剖面之絕對年代夾擠法",
                  content:
                    "沉積岩由搬運而來的古老礦物碎屑膠結而成，直接測其碎屑礦物只能得到「來源母岩」的年代，而非沉積年代。因此地質學家常測定夾在沉積岩中的火山灰層，或切穿該地層的火成岩脈之絕對年代，利用上下界夾擠出沉積岩的真實年代範圍。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>t</mi><mtext>下伏火山灰</mtext></msub><mo>&gt;</mo><msub><mi>t</mi><mtext>目標沉積層</mtext></msub><mo>&gt;</mo><msub><mi>t</mi><mtext>截切岩脈</mtext></msub></math>',
                  svgCaption: "以火山灰層與侵入岩脈夾擠沉積岩絕對年代",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="複合地質剖面年代夾擠">
  <defs>
    <linearGradient id="earth-e1-1-u2-a1-ash" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <rect x="44" y="176" width="250" height="36" fill="url(#earth-e1-1-u2-a1-ash)" stroke="#334155"/>
  <rect x="44" y="122" width="250" height="54" fill="#fde68a" stroke="#334155"/>
  <rect x="44" y="76" width="250" height="46" fill="#bae6fd" stroke="#334155"/>
  <polygon points="164,212 186,212 186,122 164,122" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.5"/>
  <path d="M44,122 Q68,116 92,122 T140,122 T188,122 T236,122 T294,122" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">火成岩定年夾擠沉積岩年代範圍</text>
    <text x="114" y="198" text-anchor="middle" fill="#ffffff">火山灰層 (1.8 億年)</text>
    <text x="104" y="152" text-anchor="middle" font-weight="bold">砂岩層 X</text>
    <text x="169" y="103" text-anchor="middle">頁岩層 Y（未受侵入）</text>
    <text x="242" y="152" text-anchor="middle" fill="#b91c1c" font-weight="bold">岩脈 1.2 億年</text>
    <text x="312" y="106" text-anchor="start" font-weight="bold">推論結果：</text>
    <text x="312" y="132" text-anchor="start">X 介於 1.8～1.2 億年</text>
    <text x="312" y="158" text-anchor="start">Y 晚於 1.2 億年</text>
    <text x="312" y="184" text-anchor="start" fill="#dc2626">紅線為侵蝕不整合面</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 顯生宙五大滅絕與大氣氧氣演化",
                  content:
                    "[超綱延伸] 地球約 24 億年前因藍綠菌光合作用引發「大氧化事件（GOE）」，使海洋鐵離子氧化沉澱形成條狀鐵礦層（BIF），隨後大氣氧氣上升並於高空形成臭氧層，為生物登陸鋪路。顯生宙曾發生五次大規模生物滅絕，其中規模最大的是二疊紀末期（約 2.52 億年前，西伯利亞暗色岩大規模火山噴發導致海洋缺氧與暖化，逾 90% 海洋物種滅絕），最著名則是白堊紀末期（約 6600 萬年前，隕石撞擊與德干暗色岩導致非鳥恐龍滅絕）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mn>2.52</mn><mtext>億年（二疊紀末最大滅絕）</mtext><mo>&#xA0;</mo><mo>|</mo><mo>&#xA0;</mo><mn>0.66</mn><mtext>億年（白堊紀末隕石撞擊）</mtext></math>',
                  svgCaption: "[超綱延伸] 大氣氧氣演化與顯生宙主要大滅絕節點",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大氣氧氣演化與大滅絕">
  <defs>
    <linearGradient id="earth-e1-1-u2-a2-o2" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <line x1="66" y1="208" x2="436" y2="208" stroke="#334155" stroke-width="1.8"/>
  <line x1="66" y1="208" x2="66" y2="48" stroke="#334155" stroke-width="1.8"/>
  <path d="M66,204 L165,202 L205,176 L295,168 L335,104 L375,78 L428,96 L428,208 Z" fill="url(#earth-e1-1-u2-a2-o2)" opacity="0.65"/>
  <polyline points="66,204 165,202 205,176 295,168 335,104 375,78 428,96" fill="none" stroke="#0284c7" stroke-width="2.8"/>
  <circle cx="195" cy="182" r="5" fill="#d97706"/>
  <circle cx="378" cy="80" r="5" fill="#dc2626"/>
  <circle cx="412" cy="92" r="5" fill="#dc2626"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">大氣氧氣濃度演化與顯生宙大滅絕事件</text>
    <text x="58" y="64" text-anchor="end">30%</text>
    <text x="58" y="102" text-anchor="end">21%</text>
    <text x="58" y="208" text-anchor="end">0%</text>
    <text x="195" y="164" text-anchor="middle" fill="#b45309" font-weight="bold">大氧化事件 24 億年</text>
    <text x="360" y="62" text-anchor="middle" fill="#dc2626" font-weight="bold">二疊紀末</text>
    <text x="424" y="76" text-anchor="middle" fill="#dc2626" font-weight="bold">白堊紀末</text>
    <text x="90" y="232" text-anchor="middle">40 億年</text>
    <text x="200" y="232" text-anchor="middle">24 億年</text>
    <text x="325" y="232" text-anchor="middle">5.4 億年</text>
    <text x="425" y="232" text-anchor="middle">現今</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 顯生宙物種滅絕比例最高的是古生代末期的二疊紀大滅絕，而非白堊紀末期的恐龍大滅絕。"
            }
          },
          confusions: [
            {
              title: "標準化石（指準化石）vs 指相化石",
              compareTable: {
                headers: ["比較項目", "標準化石（指準化石）", "指相化石"],
                rows: [
                  ["主要用途", "對比地層與判斷「地質年代」", "重建沉積當時的「古環境」"],
                  ["生存年代長短", "短（演化快速）", "通常較長（對環境條件敏感）"],
                  ["地理分布範圍", "廣（如全球海洋浮游或游泳生物）", "受特定環境限制（如淺海溫暖水域）"],
                  ["經典實例", "三葉蟲、菊石、貨幣蟲", "造礁珊瑚、紅樹林、煤層植物"]
                ]
              },
              trapAlert: "常考陷阱：造礁珊瑚雖從古生代至今都存在，年代跨度太長，不適合當精細標準化石，但極適合當作「溫暖清澈淺海」的指相化石。"
            },
            {
              title: "碳-14 定年法 vs 鈾-鉛／鉀-氬定年法適用對象",
              compareTable: {
                headers: ["比較項目", "碳-14 定年法", "鈾-238／鉀-40 定年法"],
                rows: [
                  ["半衰期", "約 5730 年", "數億至數十億年（U-238 約 45 億年）"],
                  ["適用年代上限", "約 5 萬～6 萬年內", "數百萬年至數十億年"],
                  ["適用樣本", "含碳有機物（木頭、骨骸、貝殼）", "火成岩或火山灰中的礦物（如鋯石）"],
                  ["能否測恐龍化石", "不能（年代太久 C-14 已衰變殆盡）", "可測上下火山灰層間接定年"]
                ]
              },
              trapAlert: "常考陷阱：測中生代恐龍骨骼（6600 萬年以上）絕對不能用碳-14 定年，因經過一萬多個半衰期後碳-14 已無法檢出。"
            }
          ],
          questions: [
            {
              id: "earth-e1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "野外露頭觀察到一條玄武岩脈垂直貫穿砂岩層與頁岩層，但未切穿最上方的礫岩層。根據相對定年法則，下列年代先後順序（由老到新）何者正確？",
              options: [
                { label: "A", text: "玄武岩脈 → 砂岩層 → 頁岩層 → 礫岩層" },
                { label: "B", text: "砂岩層與頁岩層 → 玄武岩脈 → 礫岩層" },
                { label: "C", text: "礫岩層 → 玄武岩脈 → 砂岩層與頁岩層" },
                { label: "D", text: "礫岩層 → 砂岩層與頁岩層 → 玄武岩脈" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依截切定律，被玄武岩脈切穿的砂岩層與頁岩層必定早於岩脈形成。",
                  "最上方的礫岩層覆蓋於其上且未被岩脈切穿，故礫岩層最年輕。"
                ],
                conceptBasis: "疊置定律與截切定律綜合判讀。",
                optionAnalysis: {
                  A: "岩脈不可能比被它切穿的沉積岩更老。",
                  B: "先沉積砂岩與頁岩，後玄武岩脈侵入，最後才堆積未被切穿的礫岩層。",
                  C: "將最年輕的頂部礫岩層誤判為最老。",
                  D: "礫岩層未被岩脈切穿，不可能早於岩脈形成。"
                }
              }
            },
            {
              id: "earth-e1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "若地質學家在某處岩層中發現大量「三葉蟲」化石，則該岩層最可能沉積於哪一個地質年代？",
              options: [
                { label: "A", text: "古生代" },
                { label: "B", text: "中生代" },
                { label: "C", text: "新生代" },
                { label: "D", text: "前寒武紀早期" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "三葉蟲繁盛於古生代（寒武紀至二疊紀），於二疊紀末大滅絕時完全消失。",
                  "因此三葉蟲是古生代最具代表性的標準化石。"
                ],
                conceptBasis: "顯生宙三大地質年代標準化石對應。",
                optionAnalysis: {
                  A: "三葉蟲生存於古生代，是古生代海相地層的標準化石。",
                  B: "中生代的代表標準化石為菊石與恐龍，三葉蟲已於二疊紀末滅絕。",
                  C: "新生代代表為哺乳類與貨幣蟲。",
                  D: "前寒武紀早期尚未出現具堅硬外殼的節肢動物三葉蟲。"
                }
              }
            },
            {
              id: "earth-e1-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測計算",
              stem: "某火山岩標本含有放射性母同位素 X（半衰期為 2 億年）與其穩定子同位素 Y。假設岩石結晶時不含子同位素 Y，現測得 X 與 Y 的原子數比為 1 : 7，則此火山岩的結晶年代約距今多少億年？",
              options: [
                { label: "A", text: "4 億年" },
                { label: "B", text: "6 億年" },
                { label: "C", text: "8 億年" },
                { label: "D", text: "14 億年" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "母核與子核比為 1 : 7，代表總數為 8 份，母核剩餘比例為 1 / (1 + 7) = 1/8 = (1/2)³。",
                  "因此已經過 n = 3 個半衰期，年代 t = 3 × 2 億年 = 6 億年。"
                ],
                conceptBasis: "放射性定年母核剩餘比例 N/N0 = N/(N+D) = (1/2)^n。",
                optionAnalysis: {
                  A: "4 億年為 2 個半衰期，母子核比應為 1 : 3。",
                  B: "母子比 1 : 7 對應母核剩餘 1/8，即 3 個半衰期 = 6 億年。",
                  C: "8 億年為 4 個半衰期，母子核比應為 1 : 15。",
                  D: "誤將子核份數 7 直接乘以半衰期 2 億年。"
                }
              }
            },
            {
              id: "earth-e1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某處山谷剖面顯示：下方為嚴重褶皺傾斜的砂頁岩互層，上方則覆蓋著水平的礫岩層，兩者之間有明顯凹凸不平的侵蝕面。此接觸面稱為何種構造？其至少反映何種地質歷程？",
              options: [
                { label: "A", text: "平行不整合；反映持續沉積未曾中斷" },
                { label: "B", text: "非整合；反映岩漿冷卻後立即被海嘯掩埋" },
                { label: "C", text: "角度不整合；反映下方岩層先受擠壓褶皺並抬升侵蝕，之後才下沉堆積水平岩層" },
                { label: "D", text: "逆斷層面；反映上方礫岩層比下方褶皺岩層更古老" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "上下皆為沉積岩，但下方傾斜褶皺、上方水平，中間夾侵蝕面，屬於「角度不整合」。",
                  "其歷程為：下層沉積 → 構造擠壓傾斜 → 抬升露出侵蝕 → 下沉再堆積水平上層。"
                ],
                conceptBasis: "角度不整合的幾何特徵與地質歷史重建。",
                optionAnalysis: {
                  A: "平行不整合上下岩層應彼此平行，且不整合面必定代表沉積中斷。",
                  B: "非整合之下方應為火成岩或變質岩，而非褶皺沉積岩。",
                  C: "上下沉積岩傾角不同且夾侵蝕面，為典型角度不整合。",
                  D: "凹凸侵蝕面覆蓋水平礫岩為沉積不整合，並非老岩層覆蓋新岩層的逆斷層。"
                }
              }
            },
            {
              id: "earth-e1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "若欲測定臺灣一處距今約 3000 年前史前遺址中出土的炭化木炭年代，應優先選用下列哪一種定年方法最為合適？",
              options: [
                { label: "A", text: "鈾-238／鉛-206 定年法" },
                { label: "B", text: "鉀-40／氬-40 定年法" },
                { label: "C", text: "銣-87／鍶-87 定年法" },
                { label: "D", text: "碳-14 放射性定年法" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "樣本為距今數千年的有機物（木炭），須選擇半衰期相近（數千年尺度）且存在於生物體內的同位素。",
                  "碳-14 半衰期約 5730 年，最適合測定 5 萬年內的有機遺骸或木炭。"
                ],
                conceptBasis: "不同放射性同位素半衰期與適用對象之匹配。",
                optionAnalysis: {
                  A: "鈾-238 半衰期約 45 億年，用於古老火成岩，3000 年內衰變量微乎其微且木炭不含鋯石。",
                  B: "鉀-40 半衰期約 12.5 億年，適用於含鉀火山岩定年。",
                  C: "銣-87 半衰期高達 488 億年，僅適合數億年以上古老岩體。",
                  D: "碳-14 半衰期 5730 年且源自生物吸收大氣二氧化碳，最適合史前有機木炭定年。"
                }
              }
            },
            {
              id: "earth-e1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "在某厚層砂岩中發現大量完整「造礁珊瑚」化石，且該地層上下均未見火山灰。關於此化石對地質研究的貢獻，下列敘述何者最精準？",
              options: [
                { label: "A", text: "屬於優良的指相化石，可推論該砂岩沉積時應為溫暖、清澈且陽光充足的淺海環境" },
                { label: "B", text: "屬於最精準的標準化石，可直接確認該岩層為白堊紀晚期沉積" },
                { label: "C", text: "可直接對珊瑚碳酸鈣外殼進行鉀-氬定年以獲得絕對年代" },
                { label: "D", text: "證明該區當時為深海高壓低溫的洋底平原" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "造礁珊瑚對水溫（約 20–30°C）、水深（透光層淺海）、鹽度與水質清澈度高度敏感，是典型的指相化石。",
                  "由於珊瑚從古生代延續至現代，生存年代跨度太長，不適合作為精確斷代的標準化石。"
                ],
                conceptBasis: "指相化石與標準化石的功能區辨。",
                optionAnalysis: {
                  A: "造礁珊瑚反映溫暖清澈淺海環境，為經典指相化石。",
                  B: "珊瑚跨越古生代至新生代，年代跨度過大，無法精準單獨鎖定白堊紀晚期。",
                  C: "碳酸鈣生物骨骼不含適合鉀-氬定年的火成礦物。",
                  D: "造礁珊瑚需共生藻行光合作用，不可能大量生長於無光的深海平原。"
                }
              }
            },
            {
              id: "earth-e1-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階探究",
              stem: "[超綱延伸] 某科學團隊在一層沉積頁岩中分離出碎屑鋯石進行鈾-鉛定年，測得最年輕一顆碎屑鋯石的年齡為 1.5 億年；同時發現一條切穿此頁岩層的輝綠岩脈，其定年結果為 1.1 億年。據此可推論此頁岩層的「沉積年代」最可能落在哪一區間？",
              options: [
                { label: "A", text: "早於 1.5 億年前" },
                { label: "B", text: "正好等於 1.5 億年前" },
                { label: "C", text: "介於 1.5 億年前至 1.1 億年前之間" },
                { label: "D", text: "晚於 1.1 億年前" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "沉積岩中的碎屑礦物必須先在來源母岩結晶，再經風化搬運才沉積下來，因此沉積年代必「晚於或等於」最年輕碎屑鋯石（≤ 1.5 億年）。",
                  "依截切定律，岩脈切穿頁岩層，故頁岩沉積年代必「早於」岩脈侵入年代（> 1.1 億年）。"
                ],
                conceptBasis: "[超綱延伸] 碎屑礦物最大沉積年齡原則結合截切定律。",
                optionAnalysis: {
                  A: "沉積岩不可能比其內部所含的碎屑顆粒更古老。",
                  B: "最年輕碎屑鋯石僅代表最大可能沉積年齡，搬運與堆積需耗費時間，故多晚於 1.5 億年。",
                  C: "頁岩必晚於 1.5 億年碎屑來源，且早於 1.1 億年截切岩脈。",
                  D: "若晚於 1.1 億年，便不可能被 1.1 億年的岩脈切穿。"
                }
              }
            },
            {
              id: "earth-e1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階素養",
              stem: "[超綱延伸] 關於前寒武紀「大氧化事件（GOE）」對地球系統造成的連鎖影響，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "藍綠菌行光合作用釋放的氧氣先氧化海水中亞鐵離子，促成大量條狀鐵礦層沉積" },
                { label: "B", text: "大氣中累積的氧氣在高空經紫外線作用形成臭氧層，降低地表強烈紫外線傷害" },
                { label: "C", text: "大氣氧氣氧化原本存在的溫室氣體甲烷，曾引發全球劇烈降溫與雪球地球事件" },
                { label: "D", text: "大氧化事件發生於古生代寒武紀之後，直接導致恐龍與被子植物快速興起" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "大氧化事件發生於約 24 億年前（前寒武紀元古宙初期），遠早於 5.4 億年前的寒武紀。",
                  "光合產氧先氧化海洋 Fe²⁺ 形成條狀鐵礦層，隨後累積於大氣，氧化甲烷引發冰期並建立臭氧層。"
                ],
                conceptBasis: "[超綱延伸] 大氧化事件（約 24 億年前）與地球環境演變。",
                optionAnalysis: {
                  A: "早期產生的氧氣先與海水溶解態二價鐵結合沉澱為氧化鐵，形成條狀鐵礦層（BIF）。",
                  B: "大氣游離氧上升後，平流層才得以建立臭氧層屏蔽紫外線。",
                  C: "甲烷為強效溫室氣體，被氧氣氧化成二氧化碳後溫室效應驟減，促成休倫冰期。",
                  D: "大氧化事件發生於約 24 億年前的前寒武紀，與中生代恐龍及被子植物興起相隔逾二十億年。"
                }
              }
            }
          ]
        },
        {
          id: "e1-1-u3",
          gradeId: "e1",
          gradeLabel: "高一",
          semesterId: "e1-1",
          semesterLabel: "一上",
          bookLabel: "必修地科",
          track: "必修",
          code: "Ch3",
          title: "固體地球結構、板塊構造與臺灣造山",
          subtitle: "地震波分層、三大板塊邊界、弧陸碰撞與臺灣斷層",
          examTags: ["學測必考", "地震波分層", "板塊邊界", "臺灣造山", "斷層類型"],
          summary:
            "利用地震 P 波與 S 波在地球內部的波速變化與陰影帶，揭示地殼、地函、液態外核與固態內核結構；進一步探討張裂、聚合與錯動三大板塊邊界特徵，並聚焦歐亞板塊與菲律賓海板塊在臺灣的雙向隱沒與弧陸碰撞造山運動。",
          lessons: {
            basic: {
              focus: "區分地球化學分層與物理分層，熟記三大板塊邊界的地形與岩漿特徵。",
              keyPoints: [
                {
                  heading: "地球的化學分層與物理分層對照",
                  content:
                    "依化學成分不同，地球由外而內分為地殼（大陸花岡岩質較厚、海洋玄武岩質較薄）、地函（橄欖岩質）與地核（鐵鎳合金）。依力學性質（剛性與塑性）則分為堅硬的「岩石圈」（包含地殼與最上部地函，即板塊本身）與下方局部熔融、具塑性流動能力的「軟流圈」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>岩石圈（板塊）</mtext><mo>=</mo><mtext>地殼</mtext><mo>+</mo><mtext>最上部剛性地函</mtext></math>',
                  svgCaption: "地球化學分層（地殼/地函/地核）與物理分層（岩石圈/軟流圈）對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地球內部分層對照圖">
  <defs>
    <linearGradient id="earth-e1-1-u3-b1-mantle" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#dc2626"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 左側：整體分層扇形 -->
  <path d="M128,232 L46,72 A180,180 0 0,1 210,72 Z" fill="url(#earth-e1-1-u3-b1-mantle)" stroke="#475569"/>
  <path d="M128,232 L80,138 A106,106 0 0,1 176,138 Z" fill="#facc15" stroke="#475569"/>
  <path d="M128,232 L106,188 A50,50 0 0,1 150,188 Z" fill="#fef08a" stroke="#475569"/>
  <path d="M46,72 A180,180 0 0,1 210,72 L205,82 A168,168 0 0,0 51,82 Z" fill="#64748b"/>
  <!-- 右側：岩石圈與軟流圈放大 -->
  <rect x="268" y="64" width="184" height="28" fill="#94a3b8" stroke="#334155"/>
  <rect x="268" y="92" width="184" height="36" fill="#cbd5e1" stroke="#334155"/>
  <rect x="268" y="128" width="184" height="58" fill="#fdba74" stroke="#334155"/>
  <path d="M258,64 L252,64 L252,128 L258,128" fill="none" stroke="#1d4ed8" stroke-width="2"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">地球化學分層與物理分層對照</text>
    <text x="128" y="56" text-anchor="middle" font-weight="bold">地殼</text>
    <text x="128" y="114" text-anchor="middle" fill="#ffffff" font-weight="bold">地函</text>
    <text x="128" y="168" text-anchor="middle" font-weight="bold">外核（液）</text>
    <text x="128" y="218" text-anchor="middle" font-weight="bold">內核（固）</text>
    <text x="360" y="82" text-anchor="middle" font-weight="bold">地殼（花岡／玄武）</text>
    <text x="360" y="114" text-anchor="middle">最上部剛性地函</text>
    <text x="360" y="160" text-anchor="middle" font-weight="bold">軟流圈（塑性可流動）</text>
    <text x="246" y="100" text-anchor="end" fill="#1d4ed8" font-weight="bold">岩石圈</text>
    <text x="360" y="216" text-anchor="middle" fill="#475569">板塊＝岩石圈，滑動於軟流圈上</text>
  </g>
</svg>`
                },
                {
                  heading: "三大板塊邊界與代表地形",
                  content:
                    "依板塊相對運動方向可分為三大邊界：(1) 張裂性邊界（如中洋脊、東非大裂谷）：地函熱對流上升、玄武岩質岩漿噴出生成新海洋地殼，多淺源地震；(2) 聚合性邊界（如海溝與島弧、喜馬拉雅山）：板塊擠壓隱沒或碰撞，伴隨淺、中、深源地震與安山岩火山或褶皺山脈；(3) 錯動性邊界（如聖安德烈斯斷層、中洋脊轉形斷層）：板塊水平錯動，多淺源地震且少火山。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>張裂（中洋脊）</mtext><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>聚合（海溝／造山）</mtext><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>錯動（轉形斷層）</mtext></math>',
                  svgCaption: "張裂性、聚合性與錯動性三大板塊邊界示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三大板塊邊界示意圖">
  <defs>
    <marker id="earth-e1-1-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 張裂 -->
  <rect x="22" y="102" width="56" height="40" fill="#64748b"/>
  <rect x="94" y="102" width="56" height="40" fill="#64748b"/>
  <polygon points="72,180 86,102 100,180" fill="#ef4444"/>
  <line x1="68" y1="88" x2="36" y2="88" stroke="#1e293b" stroke-width="2" marker-end="url(#earth-e1-1-u3-b2-arr)"/>
  <line x1="104" y1="88" x2="136" y2="88" stroke="#1e293b" stroke-width="2" marker-end="url(#earth-e1-1-u3-b2-arr)"/>
  <!-- 聚合 -->
  <polygon points="172,102 238,102 272,178 248,184 224,132 172,132" fill="#475569"/>
  <polygon points="242,96 312,96 312,134 252,134" fill="#94a3b8"/>
  <polygon points="274,96 286,70 298,96" fill="#dc2626"/>
  <line x1="184" y1="86" x2="218" y2="86" stroke="#1e293b" stroke-width="2" marker-end="url(#earth-e1-1-u3-b2-arr)"/>
  <line x1="306" y1="86" x2="274" y2="86" stroke="#1e293b" stroke-width="2" marker-end="url(#earth-e1-1-u3-b2-arr)"/>
  <!-- 錯動 -->
  <rect x="336" y="102" width="56" height="68" fill="#cbd5e1" stroke="#475569"/>
  <rect x="396" y="102" width="56" height="68" fill="#94a3b8" stroke="#475569"/>
  <line x1="364" y1="154" x2="364" y2="116" stroke="#1e293b" stroke-width="2" marker-end="url(#earth-e1-1-u3-b2-arr)"/>
  <line x1="424" y1="116" x2="424" y2="154" stroke="#1e293b" stroke-width="2" marker-end="url(#earth-e1-1-u3-b2-arr)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">三大板塊邊界與地質活動特徵</text>
    <text x="86" y="64" text-anchor="middle" font-weight="bold">張裂性邊界</text>
    <text x="242" y="64" text-anchor="middle" font-weight="bold">聚合性邊界</text>
    <text x="394" y="64" text-anchor="middle" font-weight="bold">錯動性邊界</text>
    <text x="86" y="206" text-anchor="middle" fill="#475569">中洋脊／玄武岩</text>
    <text x="86" y="226" text-anchor="middle" fill="#475569">淺源地震</text>
    <text x="242" y="206" text-anchor="middle" fill="#475569">海溝島弧／安山岩</text>
    <text x="242" y="226" text-anchor="middle" fill="#475569">淺中深源地震</text>
    <text x="394" y="206" text-anchor="middle" fill="#475569">轉形斷層／少火山</text>
    <text x="394" y="226" text-anchor="middle" fill="#475569">淺源地震</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "深源地震（震源深度 > 300 公里）幾乎只出現在聚合性板塊邊界的隱沒帶。"
            },
            standard: {
              focus: "透過地震波波速曲線推論液態外核與莫氏不連續面，並掌握臺灣雙向隱沒架構。",
              keyPoints: [
                {
                  heading: "地震波 P 波與 S 波揭露地球內部結構",
                  content:
                    "P 波為縱波（壓縮波），波速較快且可穿透固體與液體；S 波為橫波（剪力波），波速較慢且僅能通過固體。地震波在深度約 10–40 公里處波速突增，標示地殼與地函界線（莫氏不連續面）；在深度 2900 公里處（古騰堡不連續面），S 波完全消失且 P 波驟降，證實外核為液態；深度 5100 公里處 P 波再度加速，顯示內核在高壓下為固態。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>v</mi><mi>P</mi></msub><mo>&gt;</mo><msub><mi>v</mi><mi>S</mi></msub><mo>,</mo><mspace width="0.8em"/><mi>d</mi><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mi>P</mi></msub><msub><mi>v</mi><mi>S</mi></msub></mrow><mrow><msub><mi>v</mi><mi>P</mi></msub><mo>&#x2212;</mo><msub><mi>v</mi><mi>S</mi></msub></mrow></mfrac><mi>&#x394;</mi><mi>t</mi></math>',
                  svgCaption: "地震 P 波與 S 波波速隨地球深度變化圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地震波波速隨深度變化圖">
  <defs>
    <linearGradient id="earth-e1-1-u3-s1-oc" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#fde047"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <rect x="234" y="48" width="122" height="160" fill="url(#earth-e1-1-u3-s1-oc)" opacity="0.45"/>
  <rect x="356" y="48" width="76" height="160" fill="#fed7aa" opacity="0.45"/>
  <line x1="68" y1="208" x2="438" y2="208" stroke="#334155" stroke-width="1.8"/>
  <line x1="68" y1="208" x2="68" y2="44" stroke="#334155" stroke-width="1.8"/>
  <line x1="234" y1="48" x2="234" y2="208" stroke="#dc2626" stroke-dasharray="4 3"/>
  <line x1="356" y1="48" x2="356" y2="208" stroke="#b45309" stroke-dasharray="4 3"/>
  <!-- P波 -->
  <polyline points="68,142 82,126 105,122 234,64 234,124 356,102 356,88 432,84" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <!-- S波 -->
  <polyline points="68,168 82,158 105,156 234,132 234,208" fill="none" stroke="#dc2626" stroke-width="2.8"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">P 波與 S 波波速隨深度變化（2900 km 外核為液態）</text>
    <text x="60" y="64" text-anchor="end">14</text>
    <text x="60" y="132" text-anchor="end">7</text>
    <text x="60" y="208" text-anchor="end">0</text>
    <text x="60" y="46" text-anchor="end">km/s</text>
    <text x="150" y="66" text-anchor="middle" fill="#2563eb" font-weight="bold">P 波</text>
    <text x="150" y="164" text-anchor="middle" fill="#dc2626" font-weight="bold">S 波（外核消失）</text>
    <text x="295" y="168" text-anchor="middle" font-weight="bold">液態外核</text>
    <text x="394" y="168" text-anchor="middle" font-weight="bold">內核</text>
    <text x="234" y="228" text-anchor="middle">2900 km</text>
    <text x="356" y="228" text-anchor="middle">5100 km</text>
    <text x="432" y="228" text-anchor="middle">6371</text>
  </g>
</svg>`
                },
                {
                  heading: "臺灣周邊板塊配置與雙向隱沒",
                  content:
                    "臺灣位於歐亞板塊與菲律賓海板塊的聚合交界帶。菲律賓海板塊以每年約 8 公分向西北方向擠壓歐亞板塊。在臺灣東北方，菲律賓海板塊沿「琉球海溝」向北隱沒至歐亞板塊之下，形成沖繩海槽、琉球島弧與大屯火山群；在臺灣南方，歐亞板塊（南海海洋地殼）則沿「馬尼拉海溝」向東隱沒至菲律賓海板塊之下，形成呂宋島弧（包含蘭嶼、綠島與海岸山脈前身）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>v</mi><mtext>聚合</mtext></msub><mo>&#x2248;</mo><mn>8</mn><mspace width="0.2em"/><mtext>cm/年（西北向）</mtext></math>',
                  svgCaption: "臺灣周邊歐亞與菲律賓海板塊雙向隱沒架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣板塊雙向隱沒示意圖">
  <defs>
    <marker id="earth-e1-1-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#e0f2fe" rx="8"/>
  <!-- 臺灣本島簡化輪廓 -->
  <path d="M238,68 C252,82 256,120 246,162 C238,184 226,186 220,166 C210,132 216,88 238,68 Z" fill="#4ade80" stroke="#166534" stroke-width="2"/>
  <!-- 琉球海溝 -->
  <path d="M254,104 Q326,102 426,76" fill="none" stroke="#1d4ed8" stroke-width="3"/>
  <polygon points="310,98 318,86 326,97" fill="#1d4ed8"/>
  <polygon points="368,90 374,77 383,87" fill="#1d4ed8"/>
  <!-- 馬尼拉海溝 -->
  <path d="M214,174 Q212,210 218,242" fill="none" stroke="#1d4ed8" stroke-width="3"/>
  <polygon points="214,200 226,206 215,214" fill="#1d4ed8"/>
  <!-- 菲律賓海板塊向西北推進 -->
  <line x1="364" y1="184" x2="296" y2="148" stroke="#dc2626" stroke-width="3" marker-end="url(#earth-e1-1-u3-s2-arr)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#0f172a">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">臺灣周邊歐亞與菲律賓海板塊雙向隱沒</text>
    <text x="116" y="106" text-anchor="middle" font-weight="bold">歐亞板塊</text>
    <text x="368" y="206" text-anchor="middle" font-weight="bold" fill="#b91c1c">菲律賓海板塊</text>
    <text x="368" y="224" text-anchor="middle" fill="#b91c1c">約 8 cm/年 向西北</text>
    <text x="356" y="64" text-anchor="middle" fill="#1d4ed8" font-weight="bold">琉球海溝（向北隱沒）</text>
    <text x="132" y="216" text-anchor="middle" fill="#1d4ed8" font-weight="bold">馬尼拉海溝（向東隱沒）</text>
    <text x="234" y="128" text-anchor="middle" font-weight="bold">臺灣</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "琉球海溝是菲律賓海板塊向北隱沒，馬尼拉海溝則是歐亞板塊向東隱沒。"
            },
            advanced: {
              focus: "剖析臺灣弧陸碰撞剖面、主要地質分區及各類斷層受力機制。",
              keyPoints: [
                {
                  heading: "臺灣弧陸碰撞造山與東西向地質分區",
                  content:
                    "約 600 萬年前，隨菲律賓海板塊西北向移動，其上的呂宋火山島弧撞上歐亞大陸邊緣，發生「弧陸碰撞」（蓬萊造山運動），使大陸邊緣沉積物劇烈褶皺、變質並逆衝抬升。自西向東可分為五大主要地質分區：西部濱海平原、西部麓山帶（沉積岩為主）、雪山山脈與中央山脈（板岩、片岩等變質岩）、花東縱谷（兩大板塊縫合帶），以及海岸山脈（屬菲律賓海板塊之火山島弧岩體）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>西（歐亞沉積／變質）</mtext><mo>&#x2192;</mo><mtext>花東縱谷（板塊縫合）</mtext><mo>&#x2192;</mo><mtext>東（海岸山脈島弧）</mtext></math>',
                  svgCaption: "臺灣東西向地質剖面與弧陸碰撞縫合帶示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣東西向弧陸碰撞剖面">
  <defs>
    <linearGradient id="earth-e1-1-u3-a1-cm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#64748b"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 平原與麓山帶 -->
  <polygon points="24,186 112,186 168,146 168,214 24,214" fill="#fde68a" stroke="#475569"/>
  <!-- 中央山脈 -->
  <polygon points="168,146 254,76 322,184 322,214 168,214" fill="url(#earth-e1-1-u3-a1-cm)" stroke="#1e293b"/>
  <!-- 花東縱谷縫合線 -->
  <line x1="322" y1="184" x2="346" y2="214" stroke="#dc2626" stroke-width="3.5"/>
  <!-- 海岸山脈 -->
  <polygon points="322,184 378,128 446,186 446,214 346,214" fill="#fca5a5" stroke="#7f1d1d"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">臺灣東西向地質分區（弧陸碰撞剖面）</text>
    <text x="44" y="54" text-anchor="start" font-weight="bold">西（歐亞板塊）</text>
    <text x="438" y="54" text-anchor="end" font-weight="bold" fill="#b91c1c">東（菲律賓海板塊）</text>
    <text x="92" y="168" text-anchor="middle">平原／麓山帶</text>
    <text x="248" y="156" text-anchor="middle" fill="#ffffff" font-weight="bold">中央山脈</text>
    <text x="248" y="174" text-anchor="middle" fill="#e2e8f0">變質岩</text>
    <text x="386" y="176" text-anchor="middle" font-weight="bold">海岸山脈</text>
    <text x="328" y="236" text-anchor="middle" fill="#dc2626" font-weight="bold">花東縱谷（板塊縫合帶）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 斷層應力分類與 921 車籠埔逆衝斷層",
                  content:
                    "[超綱延伸] 斷層依上下盤相對位移與受力型態分為三類：(1) 正斷層受張力拉扯，上盤相對向下滑動（如張裂邊界）；(2) 逆斷層受水平擠壓應力，上盤相對向上推升（如臺灣西部多數活動斷層，包含 1999 年 921 集集大地震的車籠埔逆衝斷層，上盤抬升達數公尺）；(3) 平移斷層受水平剪力，兩側岩體沿走向水平錯動（分為左移或右移）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>張力</mtext><mo>&#x2192;</mo><mtext>正斷層（上盤降）</mtext><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>壓力</mtext><mo>&#x2192;</mo><mtext>逆斷層（上盤升）</mtext></math>',
                  svgCaption: "[超綱延伸] 正斷層、逆斷層與平移斷層之應力與上下盤位移",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正斷層逆斷層平移斷層比較">
  <defs>
    <marker id="earth-e1-1-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 正斷層 -->
  <polygon points="24,106 84,106 64,174 24,174" fill="#94a3b8" stroke="#334155"/>
  <polygon points="88,128 148,128 148,196 68,196" fill="#cbd5e1" stroke="#334155"/>
  <line x1="56" y1="88" x2="26" y2="88" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e1-1-u3-a2-arr)"/>
  <line x1="112" y1="88" x2="142" y2="88" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e1-1-u3-a2-arr)"/>
  <!-- 逆斷層 -->
  <polygon points="178,128 238,128 218,196 178,196" fill="#94a3b8" stroke="#334155"/>
  <polygon points="242,102 302,102 302,170 222,170" fill="#fde68a" stroke="#334155"/>
  <line x1="180" y1="88" x2="210" y2="88" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e1-1-u3-a2-arr)"/>
  <line x1="300" y1="88" x2="270" y2="88" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e1-1-u3-a2-arr)"/>
  <!-- 平移斷層 -->
  <polygon points="334,116 390,102 390,176 334,190" fill="#bae6fd" stroke="#334155"/>
  <polygon points="394,114 450,100 450,174 394,188" fill="#7dd3fc" stroke="#334155"/>
  <line x1="360" y1="160" x2="360" y2="124" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e1-1-u3-a2-arr)"/>
  <line x1="422" y1="124" x2="422" y2="160" stroke="#dc2626" stroke-width="2" marker-end="url(#earth-e1-1-u3-a2-arr)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">斷層應力型態與上下盤位移</text>
    <text x="86" y="68" text-anchor="middle" font-weight="bold">正斷層（張力）</text>
    <text x="240" y="68" text-anchor="middle" font-weight="bold">逆斷層（壓力）</text>
    <text x="392" y="68" text-anchor="middle" font-weight="bold">平移斷層（剪力）</text>
    <text x="86" y="224" text-anchor="middle" fill="#475569">上盤下滑</text>
    <text x="240" y="224" text-anchor="middle" fill="#475569">上盤上衝（如車籠埔）</text>
    <text x="392" y="224" text-anchor="middle" fill="#475569">水平錯動</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 臺灣西部因處於強烈板塊擠壓環境，主要活動斷層（如車籠埔斷層）多屬上盤相對抬升的逆斷層。"
            }
          },
          confusions: [
            {
              title: "地殼 vs 岩石圈（板塊）範圍混淆",
              compareTable: {
                headers: ["比較項目", "地殼（Crust）", "岩石圈（Lithosphere）"],
                rows: [
                  ["分類依據", "化學成分（矽酸鹽礦物差異）", "力學性質（剛性不易流動）"],
                  ["涵蓋範圍", "地表至莫氏不連續面", "地殼＋最上部剛性地函"],
                  ["平均厚度", "海洋約 7 km；大陸約 35–40 km", "平均約 100 km"],
                  ["與板塊關係", "僅為板塊的最上層", "岩石圈即為板塊本身"]
                ]
              },
              trapAlert: "常考陷阱：「板塊」不等於「地殼」！板塊是由地殼加上最上部剛性地函構成的岩石圈，厚度遠大於地殼。"
            },
            {
              title: "海岸山脈 vs 中央山脈之所屬板塊",
              compareTable: {
                headers: ["比較項目", "中央山脈與西部麓山帶", "海岸山脈（含蘭嶼、綠島）"],
                rows: [
                  ["所屬板塊", "歐亞板塊", "菲律賓海板塊"],
                  ["主要岩性", "大陸邊緣沉積岩與區域變質岩", "火山島弧安山岩、火山碎屑岩與混同層"],
                  ["與花東縱谷關係", "位於花東縱谷西側", "位於花東縱谷東側"]
                ]
              },
              trapAlert: "常考陷阱：花東縱谷才是歐亞板塊與菲律賓海板塊在陸地上的縫合帶，故海岸山脈屬於菲律賓海板塊，其餘臺灣本島主體屬歐亞板塊。"
            }
          ],
          questions: [
            {
              id: "earth-e1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "關於板塊構造學說中「板塊」的定義與組成，下列敘述何者正確？",
              options: [
                { label: "A", text: "板塊即為地殼，漂浮在液態的外核之上" },
                { label: "B", text: "板塊為岩石圈，包含地殼與最上部剛性地函，位於軟流圈之上" },
                { label: "C", text: "板塊僅包含大陸地殼，海洋地殼不屬於板塊" },
                { label: "D", text: "軟流圈呈現完全熔融的液態岩漿海，支撐著板塊移動" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "板塊對應地球物理分層中的「岩石圈」，由地殼與最上部剛性地函共同組成。",
                  "軟流圈僅為局部熔融（約數個百分比），整體仍以固態塑性變形緩慢流動。"
                ],
                conceptBasis: "岩石圈（板塊）與軟流圈的物理定義。",
                optionAnalysis: {
                  A: "板塊厚度包含地殼與最上部剛性地函，且位於軟流圈之上而非外核。",
                  B: "岩石圈由地殼與最上部剛性地函組成，即為板塊本體。",
                  C: "單一板塊常同時包含大陸地殼與海洋地殼（例如歐亞板塊）。",
                  D: "軟流圈並非完全液態岩漿，而是高溫高壓下具塑性的局部熔融固體地函。"
                }
              }
            },
            {
              id: "earth-e1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "科學家主要依據哪一項地震波觀測證據，推論地球在深度約 2900 公里以下的外核呈現「液態」？",
              options: [
                { label: "A", text: "P 波在此深度完全消失，僅剩 S 波繼續傳播" },
                { label: "B", text: "P 波與 S 波波速皆在此深度突然大幅增加" },
                { label: "C", text: "S 波無法通過該深度而完全消失，且 P 波波速明顯驟降" },
                { label: "D", text: "表面波在此深度發生全反射回到地表" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "S 波為橫波（剪力波），無法在缺乏剪力強度的液體中傳播。",
                  "在古騰堡不連續面（2900 km），S 波消失且 P 波波速驟降，證實外核為液態。"
                ],
                conceptBasis: "P 波與 S 波在固、液態介質中的傳播特性差異。",
                optionAnalysis: {
                  A: "在液態外核中消失的是 S 波，P 波仍可穿透並折射。",
                  B: "波速突增發生在莫氏不連續面（地殼／地函界線）與內外核界線，非地函／外核界線。",
                  C: "S 波無法通過液體而消失，且 P 波進入液態後波速顯著下降。",
                  D: "表面波僅沿地表附近傳播，無法深入 2900 公里地核邊界。"
                }
              }
            },
            {
              id: "earth-e1-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測計算",
              stem: "某測站測得一次地震的 P 波波速約 6 km/s、S 波波速約 3.5 km/s，且 S 波比 P 波晚了 10 秒到達。忽略地殼波速變化，此地震震源距離該測站約為多少公里？",
              options: [
                { label: "A", text: "84 公里" },
                { label: "B", text: "25 公里" },
                { label: "C", text: "60 公里" },
                { label: "D", text: "140 公里" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "設震源距為 d，則到達時間差 Δt = d/vS - d/vP = 10。",
                  "化簡得 d = [vP·vS / (vP - vS)] × Δt = (6 × 3.5 / 2.5) × 10 = (21 / 2.5) × 10 = 84 公里。"
                ],
                conceptBasis: "利用 P 波與 S 波到達時間差計算震源距。",
                optionAnalysis: {
                  A: "依 d = (6 × 3.5 / 2.5) × 10 = 84 公里。",
                  B: "誤以 (vP - vS) × Δt = 2.5 × 10 計算。",
                  C: "誤直接用 vP × Δt = 6 × 10 計算。",
                  D: "代入分母或分子運算錯誤。"
                }
              }
            },
            {
              id: "earth-e1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "關於臺灣東北方琉球海溝與南方馬尼拉海溝的板塊隱沒方向，下列配對何者正確？",
              options: [
                { label: "A", text: "琉球海溝：歐亞板塊向南隱沒；馬尼拉海溝：菲律賓海板塊向西隱沒" },
                { label: "B", text: "兩條海溝皆為菲律賓海板塊隱沒至歐亞板塊之下" },
                { label: "C", text: "兩條海溝皆為歐亞板塊隱沒至菲律賓海板塊之下" },
                { label: "D", text: "琉球海溝：菲律賓海板塊向北隱沒；馬尼拉海溝：歐亞板塊向東隱沒" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "臺灣東北方為菲律賓海板塊沿琉球海溝向北隱沒到歐亞板塊下方，伴隨北部深源地震與大屯火山群。",
                  "臺灣南方則是歐亞板塊（南海海洋地殼）沿馬尼拉海溝向東隱沒到菲律賓海板塊下方，形成呂宋島弧。"
                ],
                conceptBasis: "臺灣周邊獨特的雙向隱沒板塊系統。",
                optionAnalysis: {
                  A: "兩條海溝的隱沒板塊與方向皆完全相反。",
                  B: "南方馬尼拉海溝是由歐亞板塊隱沒，並非菲律賓海板塊。",
                  C: "東北方琉球海溝是由菲律賓海板塊隱沒，並非歐亞板塊。",
                  D: "北側菲律賓海板塊向北隱沒於琉球海溝，南側歐亞板塊向東隱沒於馬尼拉海溝。"
                }
              }
            },
            {
              id: "earth-e1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "在大西洋中洋脊兩側進行海底鑽探，若越遠離中洋脊軸線，海洋地殼玄武岩的年齡與上方沉積物厚度呈現何種變化趨勢？",
              options: [
                { label: "A", text: "岩石年齡越老，上方沉積物越厚" },
                { label: "B", text: "岩石年齡越年輕，上方沉積物越薄" },
                { label: "C", text: "岩石年齡越老，上方沉積物越薄" },
                { label: "D", text: "岩石年齡與沉積物厚度在整個大西洋皆保持均勻一致" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "中洋脊為張裂性板塊邊界，不斷湧出新岩漿形成最年輕的海洋地殼並向兩側推開。",
                  "越遠離中洋脊，海洋地殼形成時間越久（年齡越老），累積海底沉積物的時間也越長，故沉積物越厚。"
                ],
                conceptBasis: "海底擴張學說與海洋地殼年齡對稱分布。",
                optionAnalysis: {
                  A: "遠離中洋脊代表地殼越老，歷經更長時間堆積故沉積物越厚。",
                  B: "趨勢完全顛倒，中洋脊軸線處才是最年輕且沉積物最薄。",
                  C: "地殼越老累積沉積時間越長，沉積物應越厚而非越薄。",
                  D: "大西洋海床呈現對稱的條帶狀年齡漸增分布，並非均勻一致。"
                }
              }
            },
            {
              id: "earth-e1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "臺灣東部的「花東縱谷」在地質構造上具有極為特殊的地位，下列關於花東縱谷及其兩側山脈的敘述何者正確？",
              options: [
                { label: "A", text: "花東縱谷是兩大板塊張裂形成的中洋脊裂谷" },
                { label: "B", text: "花東縱谷西側為屬歐亞板塊的中央山脈，東側為屬菲律賓海板塊的海岸山脈" },
                { label: "C", text: "花東縱谷兩側皆屬於歐亞板塊，僅因河川侵蝕形成谷地" },
                { label: "D", text: "海岸山脈主要由古老大陸花岡岩與片麻岩構成" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "花東縱谷是歐亞板塊與菲律賓海板塊在臺灣陸地上的聚合碰撞縫合帶。",
                  "西側中央山脈屬歐亞大陸邊緣變質岩，東側海岸山脈屬菲律賓海板塊的呂宋火山島弧岩體。"
                ],
                conceptBasis: "臺灣五大主要地質分區與板塊縫合帶位置。",
                optionAnalysis: {
                  A: "花東縱谷位於聚合性碰撞邊界，而非張裂性中洋脊。",
                  B: "花東縱谷為板塊縫合帶，西側為歐亞板塊中央山脈，東側為菲律賓海板塊海岸山脈。",
                  C: "縱谷東側的海岸山脈屬於菲律賓海板塊，並非全屬歐亞板塊。",
                  D: "海岸山脈為火山島弧成因，以安山岩、火山碎屑岩與利吉混同層為主，非古老大陸花岡岩。"
                }
              }
            },
            {
              id: "earth-e1-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階探究",
              stem: "[超綱延伸] 1999 年 921 集集大地震造成車籠埔斷層地表破裂長達約 100 公里，斷層東側（上盤）相對於西側（下盤）劇烈抬升數公尺並向西北推移。此特徵反映車籠埔斷層屬於何種斷層與受力環境？",
              options: [
                { label: "A", text: "正斷層；受東西向張力拉扯" },
                { label: "B", text: "右移平移斷層；受純水平南北向剪力" },
                { label: "C", text: "逆斷層（低角度逆衝斷層）；受西北－東南向板塊擠壓應力" },
                { label: "D", text: "轉形斷層；位於張裂性中洋脊錯開處" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "斷層上盤（東側）相對於下盤（西側）向上抬升，符合逆斷層的幾何定義。",
                  "臺灣處於菲律賓海板塊向西北擠壓歐亞板塊的壓應力場，故西部麓山帶發育一系列向西逆衝的低角度逆斷層。"
                ],
                conceptBasis: "[超綱延伸] 斷層應力場判讀與車籠埔逆衝斷層機制。",
                optionAnalysis: {
                  A: "正斷層為上盤下滑且受張力，與車籠埔斷層上盤抬升相反。",
                  B: "921 地震伴隨顯著垂直抬升（北段達 8 公尺），並非純水平平移斷層。",
                  C: "受板塊擠壓造成上盤向上逆衝，為典型低角度逆衝斷層。",
                  D: "轉形斷層屬錯動性邊界，與臺灣弧陸碰撞壓應力環境不同。"
                }
              }
            },
            {
              id: "earth-e1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階素養",
              stem: "[超綱延伸] 若在地表觀測距離震央 105° 至 142° 的區域，會發現「P 波與 S 波皆無法直接到達」，稱為地震波陰影帶。造成此雙重陰影帶的最核心物理原因為何？",
              options: [
                { label: "A", text: "地球內部為完全中空，地震波無法傳遞" },
                { label: "B", text: "岩石圈完全吸收了所有長週期地震波能量" },
                { label: "C", text: "S 波無法通過地殼，而 P 波在莫氏不連續面全反射" },
                { label: "D", text: "S 波無法穿透液態外核，且 P 波進入低速液態外核時發生向法線偏折的大角度折射" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "S 波無法通過液態外核，因此在 105° 至 180° 形成廣大的 S 波陰影帶。",
                  "P 波雖可穿透液態外核，但因波速驟降，依司乃耳折射定律向法線大幅偏折，導致 105° 至 142° 之間沒有直接 P 波到達。"
                ],
                conceptBasis: "[超綱延伸] 地震波陰影帶（105°–142°）與折射物理機制。",
                optionAnalysis: {
                  A: "地球內部為高密度層狀結構，並非中空。",
                  B: "地震波可穿透整體地函與地核，並非被岩石圈完全吸收。",
                  C: "S 波可順利通過固態地殼與地函，係於 2900 km 液態外核邊界才消失。",
                  D: "液態外核阻斷 S 波並使 P 波大幅折射偏離，共同形成 105°–142° 的雙重陰影帶。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "e1-2",
      semesterLabel: "一下",
      bookTitle: "必修地科下：大氣、海洋與氣候變遷",
      units: [
        {
          id: "e1-2-u1",
          gradeId: "e1",
          gradeLabel: "高一",
          semesterId: "e1-2",
          semesterLabel: "一下",
          bookLabel: "必修地科",
          track: "必修",
          code: "Ch4",
          title: "大氣結構、輻射收支與天氣系統",
          subtitle: "大氣分層、溫室效應、受力與風場、高低氣壓與鋒面季風",
          examTags: ["學測必考", "大氣分層", "氣壓與風", "鋒面天氣", "梅雨季風"],
          summary:
            "從大氣垂直溫度分層與臭氧層功能切入，解析地表短波吸收與長波溫室輻射收支；進而運用氣壓梯度力、科氏力與摩擦力判讀高空地轉風與地面風向，掌握北半球高低氣壓、冷暖滯留鋒面與臺灣冬夏東亞季風天氣特徵。",
          lessons: {
            basic: {
              focus: "認識大氣垂直分層的溫度變化規律與地球輻射溫室效應機制。",
              keyPoints: [
                {
                  heading: "大氣垂直分層與臭氧層分布",
                  content:
                    "依氣溫隨高度的變化趨勢，大氣由下而上分為四層：(1) 對流層（0–12 km）：氣溫隨高度遞減（約每公里降 6.5°C），水氣與對流旺盛，幾乎所有天氣現象皆發生於此；(2) 平流層（12–50 km）：含臭氧層吸收太陽紫外線，使氣溫隨高度遞增，大氣穩定適合長程客機飛行；(3) 中氣層（50–85 km）：氣溫再隨高度遞減，層頂為大氣最冷處，流星多在此燃燒；(4) 增溫層（>85 km）：吸收高能短波輻射使溫度劇升，極光發生於此。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x393;</mi><mtext>環境</mtext></msub><mo>&#x2248;</mo><mn>6.5</mn><msup><mspace width="0.2em"/><mo>&#x2218;</mo></msup><mtext>C/km（對流層平均）</mtext></math>',
                  svgCaption: "大氣垂直四層溫度剖面與主要現象分布圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大氣垂直溫度分層圖">
  <defs>
    <linearGradient id="earth-e1-2-u1-b1-o3" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#bae6fd" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.5"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <rect x="74" y="132" width="356" height="36" fill="url(#earth-e1-2-u1-b1-o3)"/>
  <line x1="74" y1="216" x2="436" y2="216" stroke="#334155" stroke-width="1.8"/>
  <line x1="74" y1="216" x2="74" y2="42" stroke="#334155" stroke-width="1.8"/>
  <line x1="74" y1="176" x2="430" y2="176" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="74" y1="122" x2="430" y2="122" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="74" y1="80" x2="430" y2="80" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <polyline points="292,216 178,176 266,122 138,80 342,48" fill="none" stroke="#dc2626" stroke-width="3"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">大氣垂直溫度分層與主要現象</text>
    <text x="66" y="180" text-anchor="end">12 km</text>
    <text x="66" y="126" text-anchor="end">50 km</text>
    <text x="66" y="84" text-anchor="end">85 km</text>
    <text x="66" y="218" text-anchor="end">0 km</text>
    <text x="148" y="238" text-anchor="middle">-80°C</text>
    <text x="256" y="238" text-anchor="middle">0°C</text>
    <text x="356" y="238" text-anchor="middle">+20°C</text>
    <text x="352" y="202" text-anchor="middle" font-weight="bold">對流層（天氣現象）</text>
    <text x="352" y="154" text-anchor="middle" fill="#0369a1" font-weight="bold">平流層（臭氧吸 UV）</text>
    <text x="352" y="106" text-anchor="middle" font-weight="bold">中氣層（流星燃燒）</text>
    <text x="200" y="64" text-anchor="middle" font-weight="bold">增溫層（極光）</text>
  </g>
</svg>`
                },
                {
                  heading: "地表能量收支與溫室效應",
                  content:
                    "太陽表面溫度高（約 5800 K），主要發出可見光為主的「短波輻射」，大部分可穿透大氣加熱地表；地表溫度較低（約 288 K），向外發出紅外線為主的「長波輻射」。大氣中的水氣、二氧化碳、甲烷等溫室氣體強烈吸收地表長波紅外線，並向地表放出逆輻射保溫，使地球平均氣溫維持約 15°C（若無溫室效應則約 -18°C）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x3BB;</mi><mtext>太陽短波</mtext></msub><mo>&#x2248;</mo><mn>0.5</mn><mspace width="0.2em"/><mi>&#x3BC;</mi><mtext>m</mtext><mo>,</mo><mspace width="0.8em"/><msub><mi>&#x3BB;</mi><mtext>地球長波</mtext></msub><mo>&#x2248;</mo><mn>10</mn><mspace width="0.2em"/><mi>&#x3BC;</mi><mtext>m</mtext></math>',
                  svgCaption: "太陽短波穿透與大氣溫室氣體吸收地表長波輻射示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地球輻射收支與溫室效應">
  <defs>
    <marker id="earth-e1-2-u1-b2-arrY" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#eab308"/>
    </marker>
    <marker id="earth-e1-2-u1-b2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <rect x="24" y="198" width="432" height="36" fill="#65a30d" rx="4"/>
  <rect x="24" y="84" width="432" height="46" fill="#bae6fd" opacity="0.65" rx="6"/>
  <!-- 太陽短波入射與反射 -->
  <line x1="94" y1="42" x2="144" y2="194" stroke="#eab308" stroke-width="3.5" marker-end="url(#earth-e1-2-u1-b2-arrY)"/>
  <line x1="112" y1="84" x2="154" y2="44" stroke="#eab308" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#earth-e1-2-u1-b2-arrY)"/>
  <!-- 地表長波與溫室逆輻射 -->
  <line x1="256" y1="196" x2="256" y2="132" stroke="#dc2626" stroke-width="3" marker-end="url(#earth-e1-2-u1-b2-arrR)"/>
  <line x1="330" y1="132" x2="330" y2="194" stroke="#dc2626" stroke-width="3" marker-end="url(#earth-e1-2-u1-b2-arrR)"/>
  <line x1="398" y1="196" x2="398" y2="46" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#earth-e1-2-u1-b2-arrR)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">短波入射、長波放熱與大氣溫室效應</text>
    <text x="72" y="158" text-anchor="middle" fill="#a16207" font-weight="bold">太陽短波</text>
    <text x="176" y="58" text-anchor="start" fill="#a16207">約 30% 反射</text>
    <text x="240" y="112" text-anchor="middle" fill="#0369a1" font-weight="bold">溫室氣體層（H2O、CO2、CH4）</text>
    <text x="218" y="172" text-anchor="middle" fill="#b91c1c">地表長波</text>
    <text x="330" y="168" text-anchor="middle" fill="#b91c1c" font-weight="bold">大氣逆輻射</text>
    <text x="412" y="64" text-anchor="start" fill="#b91c1c">逸散</text>
    <text x="240" y="220" text-anchor="middle" fill="#ffffff" font-weight="bold">地球表面（平均溫約 15°C）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "平流層氣溫隨高度上升，是因為臭氧吸收太陽紫外線加熱所致，並非地表輻射加熱。"
            },
            standard: {
              focus: "熟練水平氣流三力平衡（氣壓梯度力、科氏力、摩擦力）與北半球高低壓、鋒面結構。",
              keyPoints: [
                {
                  heading: "大氣水平受力：地轉風與地面風",
                  content:
                    "空氣水平流動受三種力控制：(1) 氣壓梯度力（PGF）：垂直等壓線由高壓指向低壓，是風的起動力，等壓線越密風速越大；(2) 科氏力（CF）：因地球自轉產生，北半球使運動方向向右偏轉（南半球向左），赤道為零、高緯最大，且永遠垂直風向；(3) 摩擦力（f）：僅於近地面顯著，與風向相反。高空無摩擦力時 PGF 與 CF 平衡，形成平行等壓線的「地轉風」；近地面受摩擦力減速，科氏力變小，風向斜穿等壓線偏向低壓側。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>高空地轉風：</mtext><msub><mover><mi>F</mi><mo>&#x2192;</mo></mover><mtext>PGF</mtext></msub><mo>+</mo><msub><mover><mi>F</mi><mo>&#x2192;</mo></mover><mtext>CF</mtext></msub><mo>=</mo><mn>0</mn><mspace width="0.6em"/><mtext>（平行等壓線）</mtext></math>',
                  svgCaption: "北半球高空地轉風與近地面摩擦風之受力平衡比較",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北半球地轉風與地面風受力圖">
  <defs>
    <marker id="earth-e1-2-u1-s1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#2563eb"/>
    </marker>
    <marker id="earth-e1-2-u1-s1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
    <marker id="earth-e1-2-u1-s1-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 等壓線 -->
  <line x1="26" y1="88" x2="218" y2="88" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="26" y1="184" x2="218" y2="184" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="262" y1="88" x2="454" y2="88" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <line x1="262" y1="184" x2="454" y2="184" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <!-- 左：高空地轉風 -->
  <circle cx="102" cy="136" r="4" fill="#0f172a"/>
  <line x1="102" y1="136" x2="102" y2="94" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e1-2-u1-s1-arrR)"/>
  <line x1="102" y1="136" x2="102" y2="178" stroke="#16a34a" stroke-width="2.2" marker-end="url(#earth-e1-2-u1-s1-arrG)"/>
  <line x1="102" y1="136" x2="182" y2="136" stroke="#2563eb" stroke-width="3" marker-end="url(#earth-e1-2-u1-s1-arrB)"/>
  <!-- 右：近地面風 -->
  <circle cx="348" cy="136" r="4" fill="#0f172a"/>
  <line x1="348" y1="136" x2="348" y2="94" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e1-2-u1-s1-arrR)"/>
  <line x1="348" y1="136" x2="416" y2="112" stroke="#2563eb" stroke-width="3" marker-end="url(#earth-e1-2-u1-s1-arrB)"/>
  <line x1="348" y1="136" x2="364" y2="174" stroke="#16a34a" stroke-width="2" marker-end="url(#earth-e1-2-u1-s1-arrG)"/>
  <line x1="348" y1="136" x2="306" y2="152" stroke="#64748b" stroke-width="2"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">北半球高空地轉風 vs 近地面風受力平衡</text>
    <text x="122" y="54" text-anchor="middle" font-weight="bold">高空（無摩擦力）</text>
    <text x="358" y="54" text-anchor="middle" font-weight="bold">近地面（有摩擦力）</text>
    <text x="34" y="82" text-anchor="start" fill="#475569">低壓 L</text>
    <text x="34" y="202" text-anchor="start" fill="#475569">高壓 H</text>
    <text x="270" y="82" text-anchor="start" fill="#475569">低壓 L</text>
    <text x="270" y="202" text-anchor="start" fill="#475569">高壓 H</text>
    <text x="110" y="106" text-anchor="start" fill="#dc2626">PGF</text>
    <text x="110" y="170" text-anchor="start" fill="#16a34a">科氏力</text>
    <text x="168" y="128" text-anchor="middle" fill="#2563eb" font-weight="bold">地轉風</text>
    <text x="412" y="104" text-anchor="middle" fill="#2563eb" font-weight="bold">地面風</text>
    <text x="296" y="166" text-anchor="middle" fill="#475569">摩擦力</text>
    <text x="240" y="238" text-anchor="middle" fill="#475569">摩擦力使風速減慢、科氏力變小，風斜向低壓吹</text>
  </g>
</svg>`
                },
                {
                  heading: "北半球高低氣壓環流與冷暖鋒面剖面",
                  content:
                    "北半球地面低氣壓（氣旋）呈現「逆時針向中心輻合上升」，上升氣流絕熱膨脹冷卻易成雲致雨；高氣壓（反氣旋）則「順時針向外輻散下沉」，下沉增溫乾燥，天氣晴朗穩定。冷鋒是冷氣團主動推擠暖氣團急劇抬升，坡度較陡，常伴隨積雨雲、陣雨與鋒後降溫；暖鋒則是暖氣團沿緩坡爬升至冷氣團上，雲帶寬廣且多持續性層狀降雨。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>北半球地面：低壓逆時針輻合上升（陰雨）</mtext><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>高壓順時針輻散下沉（晴朗）</mtext></math>',
                  svgCaption: "冷鋒急升對流雲與暖鋒緩升層狀雲剖面比較",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冷鋒與暖鋒垂直剖面比較">
  <defs>
    <marker id="earth-e1-2-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 冷鋒（左） -->
  <line x1="20" y1="208" x2="226" y2="208" stroke="#334155" stroke-width="2"/>
  <path d="M20,208 L142,208 C134,162 104,132 20,126 Z" fill="#93c5fd" opacity="0.85"/>
  <path d="M132,148 C126,118 148,96 172,102 C188,82 214,96 208,124 C222,134 214,154 196,154 L144,154 Z" fill="#64748b" opacity="0.85"/>
  <line x1="168" y1="196" x2="152" y2="152" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e1-2-u1-s2-arr)"/>
  <!-- 暖鋒（右） -->
  <line x1="254" y1="208" x2="460" y2="208" stroke="#334155" stroke-width="2"/>
  <polygon points="312,208 460,208 460,136" fill="#93c5fd" opacity="0.85"/>
  <path d="M286,154 Q346,118 440,108 L440,132 Q364,142 304,174 Z" fill="#94a3b8" opacity="0.85"/>
  <line x1="276" y1="196" x2="342" y2="156" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e1-2-u1-s2-arr)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">冷鋒與暖鋒之鋒面坡度與雲雨特徵</text>
    <text x="122" y="54" text-anchor="middle" font-weight="bold" fill="#1d4ed8">冷鋒（坡度陡）</text>
    <text x="358" y="54" text-anchor="middle" font-weight="bold" fill="#dc2626">暖鋒（坡度緩）</text>
    <text x="72" y="182" text-anchor="middle" font-weight="bold">冷空氣</text>
    <text x="196" y="188" text-anchor="middle" fill="#b91c1c">暖空氣</text>
    <text x="176" y="82" text-anchor="middle">積雨雲／陣雨</text>
    <text x="412" y="192" text-anchor="middle" font-weight="bold">冷空氣</text>
    <text x="284" y="186" text-anchor="middle" fill="#b91c1c">暖空氣</text>
    <text x="366" y="96" text-anchor="middle">層狀雲／持續性雨</text>
    <text x="122" y="234" text-anchor="middle" fill="#475569">雨區較窄、強度大</text>
    <text x="358" y="234" text-anchor="middle" fill="#475569">雨區寬廣、在鋒前</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "等壓線間距越密集，氣壓梯度力越大，風速越強。"
            },
            advanced: {
              focus: "掌握臺灣梅雨滯留鋒與季風環流配置，並延伸至絕熱過程與焚風效應計算。",
              keyPoints: [
                {
                  heading: "臺灣冬夏東亞季風與 5–6 月梅雨滯留鋒",
                  content:
                    "因海陸比熱差異，冬季蒙古－西伯利亞形成大陸冷高壓，臺灣吹東北季風（迎風面基隆宜蘭濕冷、背風面中南部乾晴）；夏季太平洋副熱帶高壓西伸與大陸熱低壓配合，臺灣轉吹溫暖潮濕的西南季風。每年 5 至 6 月春夏交替，北方冷氣團與南方太平洋暖濕氣團勢力相當，在臺灣上空形成滯留鋒面（梅雨鋒），若配合西南氣流輸送豐沛水氣，極易引發致災性豪雨。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>冬：大陸冷高壓（東北季風）</mtext><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>5-6月：冷暖勢均（梅雨滯留鋒）</mtext></math>',
                  svgCaption: "5–6 月臺灣梅雨滯留鋒與西南氣流配置示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="梅雨滯留鋒氣壓與氣流配置">
  <defs>
    <marker id="earth-e1-2-u1-a1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#2563eb"/>
    </marker>
    <marker id="earth-e1-2-u1-a1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#e0f2fe" rx="8"/>
  <!-- 臺灣 -->
  <ellipse cx="240" cy="144" rx="18" ry="38" fill="#4ade80" stroke="#166534" stroke-width="2"/>
  <!-- 滯留鋒線 -->
  <path d="M72,164 Q240,126 408,108" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
  <!-- 冷鋒三角形朝南、暖鋒半圓朝北 -->
  <polygon points="136,151 146,164 156,147" fill="#2563eb"/>
  <path d="M188,139 A10,10 0 0,1 208,136" fill="#dc2626"/>
  <polygon points="274,124 284,137 294,121" fill="#2563eb"/>
  <path d="M326,117 A10,10 0 0,1 346,114" fill="#dc2626"/>
  <!-- 冷暖氣流 -->
  <line x1="168" y1="68" x2="186" y2="112" stroke="#2563eb" stroke-width="2.5" marker-end="url(#earth-e1-2-u1-a1-arrB)"/>
  <line x1="142" y1="224" x2="206" y2="168" stroke="#dc2626" stroke-width="3" marker-end="url(#earth-e1-2-u1-a1-arrR)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#0f172a">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">臺灣 5–6 月梅雨滯留鋒與西南氣流</text>
    <text x="172" y="56" text-anchor="middle" fill="#1d4ed8" font-weight="bold">北方冷氣團（偏北風）</text>
    <text x="366" y="198" text-anchor="middle" fill="#b91c1c" font-weight="bold">太平洋副熱帶高壓 H</text>
    <text x="122" y="238" text-anchor="middle" fill="#dc2626" font-weight="bold">暖濕西南氣流</text>
    <text x="240" y="148" text-anchor="middle" font-weight="bold">臺</text>
    <text x="368" y="88" text-anchor="middle" fill="#6d28d9" font-weight="bold">滯留鋒（梅雨帶）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 乾濕絕熱遞減率與焚風效應",
                  content:
                    "[超綱延伸] 氣塊在無熱量交換下垂直運動時，未飽和氣塊依「乾絕熱遞減率」每上升 1 公里降溫約 10°C；達凝結高度飽和後，因水氣凝結釋放潛熱，改依「濕絕熱遞減率」每上升 1 公里約降溫 5–6°C。當潮濕氣流翻越中央山脈（如颱風過山），迎風面飽和降雨後水氣大減，背風面下沉時全程以乾絕熱增溫（+10°C/km），導致背風面（如臺東）出現高溫極乾燥的「焚風」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>&#x393;</mi><mi>d</mi></msub><mo>&#x2248;</mo><mn>10</mn><msup><mspace width="0.2em"/><mo>&#x2218;</mo></msup><mtext>C/km</mtext><mo>&gt;</mo><msub><mi>&#x393;</mi><mi>m</mi></msub><mo>&#x2248;</mo><mn>5</mn><mo>&#x223C;</mo><mn>6</mn><msup><mspace width="0.2em"/><mo>&#x2218;</mo></msup><mtext>C/km</mtext></math>',
                  svgCaption: "[超綱延伸] 氣流過山迎風面濕絕熱降雨與背風面乾絕熱焚風",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="迎風面降雨與背風面焚風機制">
  <defs>
    <marker id="earth-e1-2-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <polygon points="84,214 240,86 396,214" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>
  <path d="M126,118 C122,94 146,80 168,88 C184,72 214,82 212,108 L138,118 Z" fill="#64748b"/>
  <line x1="154" y1="122" x2="146" y2="144" stroke="#2563eb" stroke-width="2" stroke-dasharray="3 2"/>
  <line x1="176" y1="122" x2="168" y2="144" stroke="#2563eb" stroke-width="2" stroke-dasharray="3 2"/>
  <!-- 氣流箭頭 -->
  <path d="M44,198 L168,112" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <path d="M254,96 L418,198" fill="none" stroke="#dc2626" stroke-width="2.8" marker-end="url(#earth-e1-2-u1-a2-arr)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">迎風面濕絕熱降雨與背風面乾絕熱焚風</text>
    <text x="64" y="232" text-anchor="middle" fill="#1d4ed8" font-weight="bold">迎風面 26°C</text>
    <text x="114" y="136" text-anchor="end" fill="#1d4ed8">-6°C/km</text>
    <text x="240" y="72" text-anchor="middle" font-weight="bold">山頂 2 km（10°C）</text>
    <text x="366" y="136" text-anchor="start" fill="#dc2626" font-weight="bold">+10°C/km</text>
    <text x="412" y="232" text-anchor="middle" fill="#dc2626" font-weight="bold">背風面焚風 30°C</text>
    <text x="240" y="182" text-anchor="middle" fill="#ffffff" font-weight="bold">中央山脈</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 焚風之所以比同高度迎風面更熱，關鍵在於迎風面上升過程水氣凝結釋放潛熱，使降溫幅度小於背風面下沉的乾絕熱增溫幅度。"
            }
          },
          confusions: [
            {
              title: "北半球高低氣壓之水平旋轉與垂直氣流",
              compareTable: {
                headers: ["比較項目", "北半球地面低氣壓（氣旋）", "北半球地面高氣壓（反氣旋）"],
                rows: [
                  ["水平旋轉方向", "逆時針向中心輻合", "順時針向外輻散"],
                  ["中心垂直氣流", "上升氣流（絕熱冷卻）", "下沉氣流（絕熱增溫）"],
                  ["常見天氣特徵", "易成雲致雨（鋒面、颱風）", "乾燥晴朗穩定（寒流乾冷、副高炎熱）"]
                ]
              },
              trapAlert: "常考陷阱：南半球因科氏力向左偏，水平旋轉方向與北半球完全相反（低壓順時針、高壓逆時針），但「低壓上升致雨、高壓下沉晴朗」的垂直運動規律南北半球皆相同！"
            },
            {
              title: "臭氧層破洞 vs 全球暖化（溫室效應）",
              compareTable: {
                headers: ["比較項目", "臭氧層破洞", "全球暖化（溫室效應加劇）"],
                rows: [
                  ["主要發生大氣層", "平流層（高空 20–30 km）", "對流層（近地面與低空）"],
                  ["主要元凶氣體", "氟氯碳化物（CFCs）等鹵素化合物", "二氧化碳（CO₂）、甲烷（CH₄）等溫室氣體"],
                  ["主要環境衝擊", "地表紫外線（UV-B）增強，傷害生物皮膚與基因", "地表長波熱量滯留，平均氣溫上升與極端氣候"]
                ]
              },
              trapAlert: "常考陷阱：全球暖化並非因為「臭氧層破洞讓更多太陽光進來」！兩者成因與作用波段完全不同（紫外線 vs 紅外線）。"
            }
          ],
          questions: [
            {
              id: "earth-e1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "關於地球大氣垂直分層的特性，下列敘述何者正確？",
              options: [
                { label: "A", text: "平流層因臭氧吸收太陽紫外線，氣溫隨高度增加而上升" },
                { label: "B", text: "對流層氣溫隨高度增加而上升，大氣極為穩定" },
                { label: "C", text: "中氣層富含水氣，是颱風與雷雨主要發生的區域" },
                { label: "D", text: "增溫層距離地表最近，承受最大的大氣壓力" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "平流層中臭氧層強烈吸收太陽紫外線（UV）加熱大氣，使溫度隨高度遞增，呈現上暖下冷的穩定結構。",
                  "天氣現象與多數水氣集中於最底層的對流層。"
                ],
                conceptBasis: "大氣四層之垂直溫度趨勢與代表現象。",
                optionAnalysis: {
                  A: "平流層因臭氧吸收紫外線而隨高度升溫，氣流平穩。",
                  B: "對流層主要受地表長波加熱，氣溫隨高度遞減，對流旺盛。",
                  C: "颱風與雷雨均發生在最底層的對流層，中氣層極為乾燥。",
                  D: "距離地表最近、氣壓最大的是對流層，增溫層位於 85 公里以上高空。"
                }
              }
            },
            {
              id: "earth-e1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "地球大氣的「自然溫室效應」使地表平均氣溫維持在約 15°C 而適合生命居住。此效應最主要的物理機制為何？",
              options: [
                { label: "A", text: "二氧化碳大量吸收太陽可見光短波輻射直接加熱高空" },
                { label: "B", text: "溫室氣體允許太陽短波穿透加熱地表，但強烈吸收地表放出的長波紅外線並向地表逆輻射" },
                { label: "C", text: "大氣中的氮氣與氧氣完全阻擋地表熱量散失至太空" },
                { label: "D", text: "平流層臭氧層反射了地表放出的所有短波輻射" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "太陽輻射主要為短波可見光，易穿透大氣到達地表；地表吸熱後放出長波紅外線。",
                  "水氣、CO₂、CH₄ 等溫室氣體選擇性吸收地表長波紅外線，並向地表放出大氣逆輻射達到保溫效果。"
                ],
                conceptBasis: "溫室效應的短波穿透與長波吸收保溫機制。",
                optionAnalysis: {
                  A: "溫室氣體對太陽可見光短波幾乎透明，吸收的是地表長波紅外線。",
                  B: "短波進得來、長波紅外線被溫室氣體吸收並逆輻射回地表，即為溫室效應核心。",
                  C: "氮氣（N₂）與氧氣（O₂）為雙原子分子，不具明顯吸收紅外線的溫室效應。",
                  D: "地表放出的是長波紅外線而非短波，且臭氧主要吸收太陽紫外線。"
                }
              }
            },
            {
              id: "earth-e1-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "在北半球高空（忽略摩擦力）的等壓線圖中，某處北方氣壓較低、南方氣壓較高，且等壓線呈東西向平行排列。當氣流達到地轉平衡時，此處高空應吹何種方向的風？",
              options: [
                { label: "A", text: "南風（由南向北吹）" },
                { label: "B", text: "北風（由北向南吹）" },
                { label: "C", text: "西風（由西向東吹）" },
                { label: "D", text: "東風（由東向西吹）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "氣壓梯度力由高壓（南）指向低壓（北），即指向北方。",
                  "高空地轉風平衡時，科氏力須與氣壓梯度力大小相等、方向相反，故科氏力指向南方。",
                  "北半球科氏力永遠指向風向的右側，當科氏力朝南時，風向必朝東吹（即由西向東吹的西風）。"
                ],
                conceptBasis: "北半球高空地轉風平衡判讀（背風而立，低壓在左、高壓在右）。",
                optionAnalysis: {
                  A: "忽略科氏力，誤以為風直接沿氣壓梯度力由南向北吹。",
                  B: "風向與氣壓梯度力相反，違反物理規律。",
                  C: "北半球背風而立時低壓在左（北）、高壓在右（南），故風由西向東吹（西風）。",
                  D: "套用了南半球科氏力左偏的結果，誤判為東風。"
                }
              }
            },
            {
              id: "earth-e1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "若某地面天氣圖上，一條冷鋒正自西北向東南快速通過臺北。在冷鋒「過境前」至「過境後」，臺北的風向、氣溫與氣壓最可能出現下列何種變化？",
              options: [
                { label: "A", text: "氣溫大幅上升、氣壓持續下降、轉吹偏南風" },
                { label: "B", text: "氣溫始終不變、風向維持不變、全天晴朗無雲" },
                { label: "C", text: "氣溫先驟降再回升、氣壓全程不變" },
                { label: "D", text: "風向由偏南／西南風轉為偏北／東北風，氣溫明顯下降，氣壓先降後升" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "冷鋒過境前位於暖氣團控制下，氣溫較高、吹偏南或西南風；鋒面通過時氣壓達最低並伴隨陣雨。",
                  "冷鋒過境後改受後方冷高壓冷氣團控制，風向轉為偏北或東北風，氣溫明顯下降、氣壓回升。"
                ],
                conceptBasis: "冷鋒過境前後的氣溫、氣壓與風向演變。",
                optionAnalysis: {
                  A: "此為暖鋒過境時的特徵，與冷鋒相反。",
                  B: "冷鋒過境必伴隨明顯氣團交替與天氣轉變。",
                  C: "冷鋒過境後冷空氣取代暖空氣，氣壓會回升而非不變。",
                  D: "冷鋒過境後轉偏北風、氣溫下降且氣壓回升。"
                }
              }
            },
            {
              id: "earth-e1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "相較於高空地轉風，近地面的風因受到地表摩擦力影響，其風速與風向會產生何種改變？",
              options: [
                { label: "A", text: "風速減慢、科氏力變小，使風向斜穿等壓線偏向低氣壓一側" },
                { label: "B", text: "風速加快、科氏力變大，使風向斜穿等壓線偏向高氣壓一側" },
                { label: "C", text: "風速減慢但風向依然完全平行等壓線" },
                { label: "D", text: "摩擦力使北半球科氏力反轉為向左偏轉" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "地表摩擦力與風向相反，使風速減慢。",
                  "科氏力大小與風速成正比，風速變慢導致科氏力減弱，無法完全抵銷氣壓梯度力，風向因而向低氣壓側偏折斜穿等壓線。"
                ],
                conceptBasis: "摩擦力對地面風速與風向的影響。",
                optionAnalysis: {
                  A: "摩擦力減速導致科氏力減弱，氣壓梯度力佔優勢使風斜向低壓吹。",
                  B: "摩擦力阻力只會使風速減慢，不會加快。",
                  C: "唯有高空無視摩擦力時風向才平行等壓線。",
                  D: "科氏力方向取決於地球自轉與南北半球位置，不會因摩擦力反轉。"
                }
              }
            },
            {
              id: "earth-e1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "關於臺灣冬季東北季風與 5–6 月梅雨季的天氣成因，下列敘述何者正確？",
              options: [
                { label: "A", text: "冬季蒙古高壓增強時，臺灣西南部因位於迎風面而常連日陰雨" },
                { label: "B", text: "5–6 月北方冷氣團與南方太平洋暖濕氣團勢力相當，在臺灣附近形成滯留鋒帶來梅雨" },
                { label: "C", text: "梅雨期間若伴隨強烈東北季風，便會引發臺灣西南部劇烈豪雨" },
                { label: "D", text: "臺灣夏季因大陸冷高壓籠罩，全臺盛行乾燥的西北季風" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "冬季東北季風迎風面為臺灣東北部（基隆、宜蘭），中南部為背風面故冬季乾燥少雨。",
                  "5–6 月冷暖氣團勢均力敵形成滯留鋒（梅雨鋒），配合西南氣流輸送大量水氣常致豪雨。"
                ],
                conceptBasis: "臺灣冬夏東亞季風地形效應與梅雨滯留鋒成因。",
                optionAnalysis: {
                  A: "冬季東北季風的迎風面是東北部，西南部為背風乾燥區。",
                  B: "冷暖氣團勢力相當形成滯留鋒，即為臺灣 5–6 月梅雨季的主因。",
                  C: "梅雨期帶來致災豪雨的水氣輸送主要來自暖濕的「西南氣流」，非東北季風。",
                  D: "夏季大陸為熱低壓、太平洋副高西伸，臺灣盛行溫暖潮濕的西南季風。"
                }
              }
            },
            {
              id: "earth-e1-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階計算",
              stem: "[超綱延伸] 一股潮濕氣流在海平面（0 km）氣溫為 28°C，沿山坡上升至 1 km 處達到凝結高度（未飽和時乾絕熱遞減率 10°C/km），隨後繼續飽和上升至 3 km 山頂（濕絕熱遞減率 5°C/km）並降下大雨，最後越過山頂沿背風面全程乾絕熱下沉回海平面（0 km）。試計算背風面海平面氣溫約為幾度？",
              options: [
                { label: "A", text: "28°C" },
                { label: "B", text: "33°C" },
                { label: "C", text: "38°C" },
                { label: "D", text: "43°C" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "迎風面 0→1 km（乾絕熱降溫 10°C）：28 - 10 = 18°C。",
                  "迎風面 1→3 km（飽和上升 2 km，濕絕熱降溫 2×5 = 10°C）：18 - 10 = 8°C（山頂溫度）。",
                  "背風面 3→0 km（全程乾絕熱下沉 3 km，增溫 3×10 = 30°C）：8 + 30 = 38°C（形成高溫焚風）。"
                ],
                conceptBasis: "[超綱延伸] 乾濕絕熱遞減率分段計算焚風溫度。",
                optionAnalysis: {
                  A: "忽略迎風面凝結釋放潛熱，誤以為過山後溫度與原來相同。",
                  B: "僅計算 1 km 的濕絕熱段，少算 1 km 潛熱差。",
                  C: "山頂 8°C 經 3 km 乾絕熱下沉增溫 30°C，達 38°C。",
                  D: "將迎風面全程誤用濕絕熱計算（28 - 15 + 30 = 43°C）。"
                }
              }
            },
            {
              id: "earth-e1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階素養",
              stem: "[超綱延伸] 假設某日臺灣對流層實測環境溫度垂直遞減率為 8°C/km，且一未飽和空氣塊受地形微幅抬升（已知乾絕熱遞減率 10°C/km，濕絕熱遞減率 5°C/km）。關於該空氣塊之大氣穩定度判斷，下列何者正確？",
              options: [
                { label: "A", text: "絕對不穩定，無論飽和與否都會加速向上衝升" },
                { label: "B", text: "絕對穩定，即使飽和凝結仍會沉回原高度" },
                { label: "C", text: "中性穩定，停留在被抬升後的任意高度" },
                { label: "D", text: "條件性不穩定；未飽和時上升會比周遭冷而回落，但一旦抬升達飽和後便比周遭暖而持續加速上升" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "環境遞減率 8°C/km 介於濕絕熱（5°C/km）與乾絕熱（10°C/km）之間，稱為「條件性不穩定」。",
                  "未飽和氣塊上升降溫 10°C/km 比環境（8°C/km）冷、密度大，傾向下沉；一旦飽和改降 5°C/km 則比環境暖、密度小，將加速上升發展對流雲。"
                ],
                conceptBasis: "[超綱延伸] 環境遞減率與乾濕絕熱遞減率判別條件性不穩定。",
                optionAnalysis: {
                  A: "絕對不穩定需環境遞減率大於乾絕熱遞減率（> 10°C/km）。",
                  B: "絕對穩定需環境遞減率小於濕絕熱遞減率（< 5°C/km）。",
                  C: "環境遞減率不等於乾或濕絕熱遞減率，非中性穩定。",
                  D: "5 < 8 < 10 屬於條件性不穩定，飽和與否決定氣塊繼續上升或回落。"
                }
              }
            }
          ]
        },
        {
          id: "e1-2-u2",
          gradeId: "e1",
          gradeLabel: "高一",
          semesterId: "e1-2",
          semesterLabel: "一下",
          bookLabel: "必修地科",
          track: "必修",
          code: "Ch5",
          title: "海洋環流、波浪潮汐與海氣交互作用",
          subtitle: "溫鹽密度分層、黑潮與溫鹽環流、湧升流、潮汐與聖嬰現象",
          examTags: ["學測必考", "黑潮與洋流", "湧升流", "大小潮", "聖嬰與反聖嬰"],
          summary:
            "解析海水溫度、鹽度與密度垂直分層，認識風吹驅動的表層洋流（如臺灣東部黑潮）與密度驅動的深海溫鹽環流；進一步掌握沿岸湧升流漁場、日月引潮力大小潮週期，以及熱帶太平洋聖嬰與反聖嬰（ENSO）海氣交互作用。",
          lessons: {
            basic: {
              focus: "建立海水垂直分層概念，並辨識臺灣周邊重要表層洋流與季節流向。",
              keyPoints: [
                {
                  heading: "海水的溫度、鹽度與密度垂直分層",
                  content:
                    "中低緯度海洋依水溫垂直變化可分為三層：(1) 混合層（0–100 m）：受太陽照射與風浪攪拌，水溫高且上下均勻；(2) 斜溫層（100–1000 m）：水溫隨深度急劇下降、密度快速增加（密度躍層），阻隔上下層海水混合；(3) 深水層（>1000 m）：終年低溫（約 2–4°C）高密度。高緯度因表層水溫本就極低，缺乏明顯斜溫層。海水密度隨溫度降低、鹽度升高而增加。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x3C1;</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>T</mi><mo>&#x2193;</mo><mo>,</mo><mspace width="0.2em"/><mi>S</mi><mo>&#x2191;</mo><mo>,</mo><mspace width="0.2em"/><mi>P</mi><mo>&#x2191;</mo><mo>)</mo><mspace width="0.6em"/><mtext>（低溫高鹽密度大）</mtext></math>',
                  svgCaption: "中低緯度海洋混合層、斜溫層與深水層溫度剖面",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海水垂直溫度分層剖面圖">
  <defs>
    <linearGradient id="earth-e1-2-u2-b1-sea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#bae6fd"/>
      <stop offset="45%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <rect x="78" y="54" width="356" height="164" fill="url(#earth-e1-2-u2-b1-sea)" opacity="0.28"/>
  <line x1="78" y1="54" x2="434" y2="54" stroke="#334155" stroke-width="1.8"/>
  <line x1="78" y1="54" x2="78" y2="218" stroke="#334155" stroke-width="1.8"/>
  <line x1="78" y1="86" x2="434" y2="86" stroke="#64748b" stroke-dasharray="4 3"/>
  <line x1="78" y1="156" x2="434" y2="156" stroke="#64748b" stroke-dasharray="4 3"/>
  <!-- 中低緯度溫度線 -->
  <path d="M376,54 L376,86 C350,118 220,142 150,156 L142,216" fill="none" stroke="#dc2626" stroke-width="3"/>
  <!-- 高緯度溫度線 -->
  <path d="M130,54 L132,216" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">海洋垂直溫度分層（中低緯 vs 高緯）</text>
    <text x="130" y="46" text-anchor="middle">2°C</text>
    <text x="256" y="46" text-anchor="middle">15°C</text>
    <text x="376" y="46" text-anchor="middle">26°C</text>
    <text x="70" y="60" text-anchor="end">0 m</text>
    <text x="70" y="90" text-anchor="end">100 m</text>
    <text x="70" y="160" text-anchor="end">1000 m</text>
    <text x="70" y="218" text-anchor="end">3000 m</text>
    <text x="284" y="75" text-anchor="middle" font-weight="bold">混合層（風浪均勻）</text>
    <text x="328" y="128" text-anchor="middle" fill="#b91c1c" font-weight="bold">斜溫層（溫度驟降）</text>
    <text x="284" y="192" text-anchor="middle" font-weight="bold">深水層（終年低溫）</text>
    <text x="148" y="238" text-anchor="start" fill="#2563eb">虛線：高緯海域無明顯斜溫層</text>
  </g>
</svg>`
                },
                {
                  heading: "表層洋流與臺灣周邊海流（黑潮、中國沿岸流）",
                  content:
                    "大洋表層環流主要由盛行風（信風與西風）吹拂、搭配科氏力與大陸阻擋形成，北半球副熱帶呈順時針環流（南半球逆時針）。臺灣東岸終年有溫暖、高鹽、水色深藍且流速快的「黑潮」主流自南向北流過；冬季東北季風盛行時，冷而低鹽的「中國沿岸流」南下進入臺灣海峽帶來烏魚群，夏季西南季風則推動暖濕的「南海表層海流」北上經臺灣海峽。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>臺灣東岸：終年黑潮北流</mtext><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>臺灣海峽：冬南流（冷）／夏北流（暖）</mtext></math>',
                  svgCaption: "臺灣周邊終年黑潮與冬夏季海峽海流變化示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣周邊黑潮與海峽洋流">
  <defs>
    <marker id="earth-e1-2-u2-b2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
    <marker id="earth-e1-2-u2-b2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#e0f2fe" rx="8"/>
  <!-- 中國東南沿海 -->
  <path d="M20,46 L146,46 C132,102 108,158 76,228 L20,228 Z" fill="#cbd5e1" stroke="#64748b"/>
  <!-- 臺灣 -->
  <ellipse cx="256" cy="144" rx="22" ry="48" fill="#4ade80" stroke="#166534" stroke-width="2"/>
  <!-- 黑潮主流（終年北流） -->
  <path d="M312,226 Q326,144 334,58" fill="none" stroke="#dc2626" stroke-width="5" marker-end="url(#earth-e1-2-u2-b2-arrR)"/>
  <!-- 冬季中國沿岸流（南下） -->
  <path d="M168,66 Q152,126 138,184" fill="none" stroke="#2563eb" stroke-width="3" marker-end="url(#earth-e1-2-u2-b2-arrB)"/>
  <!-- 夏季南海海流（北上） -->
  <path d="M188,214 Q202,156 212,92" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="6 3" marker-end="url(#earth-e1-2-u2-b2-arrR)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#0f172a">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">臺灣周邊主要海流：黑潮與季風海流</text>
    <text x="64" y="138" text-anchor="middle" font-weight="bold">歐亞大陸</text>
    <text x="256" y="148" text-anchor="middle" font-weight="bold">臺灣</text>
    <text x="394" y="132" text-anchor="middle" fill="#b91c1c" font-weight="bold">黑潮主流</text>
    <text x="394" y="152" text-anchor="middle" fill="#b91c1c">終年北流、暖高鹽</text>
    <text x="150" y="206" text-anchor="middle" fill="#1d4ed8" font-weight="bold">冬：中國沿岸流</text>
    <text x="218" y="74" text-anchor="middle" fill="#c2410c" font-weight="bold">夏：南海海流</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "黑潮屬於北太平洋副熱帶順時針環流的西邊界流，流速快、水溫高且營養鹽相對偏低，因此水色呈深藍色。"
            },
            standard: {
              focus: "掌握湧升流形成機制、全球溫鹽環流輸送帶，以及日月引潮力造成的大小潮週期。",
              keyPoints: [
                {
                  heading: "沿岸湧升流與全球溫鹽環流",
                  content:
                    "當盛行風吹過海面，受科氏力影響使表層海水淨傳輸方向在北半球偏風向右側 90°（南半球左側 90°），稱為艾克曼傳輸。當表層水被推離岸邊，底層低溫且富含營養鹽的海水向上補充，形成「湧升流」（如秘魯外海與臺灣東北部龜山島附近），孕育豐富漁場。而在極區（如北大西洋高緯），海水因結冰析鹽與強烈冷卻變得極冷極鹹、密度劇增而下沉，驅動連結全球大洋的「溫鹽環流」（全球輸送帶）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>離岸表層流</mtext><mo>&#x2192;</mo><mtext>底層冷營養鹽水上湧（湧升流漁場）</mtext></math>',
                  svgCaption: "表層海水離岸輸送引發沿岸湧升流機制圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="沿岸湧升流機制示意圖">
  <defs>
    <marker id="earth-e1-2-u2-s1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#0284c7"/>
    </marker>
    <marker id="earth-e1-2-u2-s1-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 海洋與陸地剖面 -->
  <rect x="28" y="96" width="320" height="126" fill="#bae6fd"/>
  <polygon points="348,68 452,68 452,222 252,222 348,96" fill="#d97706" opacity="0.75" stroke="#78350f"/>
  <!-- 離岸表層傳輸 -->
  <line x1="308" y1="112" x2="112" y2="112" stroke="#0284c7" stroke-width="3.5" marker-end="url(#earth-e1-2-u2-s1-arrB)"/>
  <!-- 底層湧升流 -->
  <path d="M188,204 C244,196 276,174 306,128" fill="none" stroke="#16a34a" stroke-width="3.5" marker-end="url(#earth-e1-2-u2-s1-arrG)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#0f172a">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">表層離岸流與底層冷營養鹽湧升流</text>
    <text x="404" y="138" text-anchor="middle" fill="#ffffff" font-weight="bold">大陸海岸</text>
    <text x="196" y="88" text-anchor="middle" fill="#0369a1" font-weight="bold">表層海水離岸移動（艾克曼傳輸）</text>
    <text x="164" y="176" text-anchor="middle" fill="#15803d" font-weight="bold">底層低溫、高營養鹽上湧</text>
    <text x="240" y="244" text-anchor="middle" fill="#475569">湧升流區浮游植物繁盛，形成優良漁場（如秘魯外海）</text>
  </g>
</svg>`
                },
                {
                  heading: "日月引潮力與大潮、小潮週期",
                  content:
                    "潮汐主要由月球與太陽對地球的萬有引力差（引潮力）造成；因月球距離近，月球引潮力約為太陽的 2.2 倍，主導每日兩次漲退潮（半日潮週期約 12 小時 25 分，每日滿潮時間約延遲 50 分鐘）。農曆初一（朔）與十五（望）時，日、地、月呈一直線，引潮力疊加產生潮差最大的「大潮」；農曆初七八（上弦）與廿二三（下弦）時，三者呈直角，引潮力部分抵銷產生潮差最小的「小潮」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>T</mi><mtext>太陰日</mtext></msub><mo>&#x2248;</mo><mn>24</mn><mtext>時</mtext><mn>50</mn><mtext>分</mtext><mo>,</mo><mspace width="0.8em"/><msub><mi>T</mi><mtext>半日潮</mtext></msub><mo>&#x2248;</mo><mn>12</mn><mtext>時</mtext><mn>25</mn><mtext>分</mtext></math>',
                  svgCaption: "朔望大潮與上下弦小潮之日地月相對位置示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大潮與小潮日地月位置圖">
  <defs>
    <radialGradient id="earth-e1-2-u2-s2-sun" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#0f172a" rx="8"/>
  <!-- 左側太陽 -->
  <circle cx="38" cy="136" r="24" fill="url(#earth-e1-2-u2-s2-sun)"/>
  <!-- 大潮（上方） -->
  <ellipse cx="188" cy="92" rx="36" ry="18" fill="#38bdf8" opacity="0.45"/>
  <circle cx="188" cy="92" r="13" fill="#2563eb"/>
  <circle cx="132" cy="92" r="7" fill="#cbd5e1"/>
  <circle cx="244" cy="92" r="7" fill="#f8fafc"/>
  <!-- 小潮（下方） -->
  <ellipse cx="364" cy="148" rx="22" ry="26" fill="#38bdf8" opacity="0.45"/>
  <circle cx="364" cy="148" r="13" fill="#2563eb"/>
  <circle cx="364" cy="94" r="7" fill="#e2e8f0"/>
  <circle cx="364" cy="202" r="7" fill="#e2e8f0"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#e2e8f0">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14" fill="#f8fafc">日月引潮力配置：朔望大潮 vs 上下弦小潮</text>
    <text x="38" y="178" text-anchor="middle" fill="#fde047" font-weight="bold">太陽</text>
    <text x="188" y="60" text-anchor="middle" fill="#7dd3fc" font-weight="bold">大潮（朔／望一直線）</text>
    <text x="132" y="122" text-anchor="middle">初一朔</text>
    <text x="244" y="122" text-anchor="middle">十五望</text>
    <text x="364" y="68" text-anchor="middle" fill="#fca5a5" font-weight="bold">小潮（上下弦呈直角）</text>
    <text x="412" y="98" text-anchor="start">上弦</text>
    <text x="412" y="206" text-anchor="start">下弦</text>
    <text x="240" y="242" text-anchor="middle" fill="#94a3b8">每日滿潮時間約比前一日延遲 50 分鐘</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "農曆初一或十五時發生大潮，是因太陽與月球引潮力疊加；每日漲潮時間延遲約 50 分鐘則是因月球同步繞地球公轉。"
            },
            advanced: {
              focus: "比較正常年、聖嬰年與反聖嬰年熱帶太平洋海氣異常，並延伸至海嘯淺水波速與淺化效應。",
              keyPoints: [
                {
                  heading: "聖嬰（El Niño）與反聖嬰（La Niña）海氣交互作用",
                  content:
                    "正常年熱帶太平洋吹東風（信風），將暖表層水推向西太平洋（印尼／澳洲），造成西太平洋海溫高、海平面高、多雨，東太平洋（秘魯）斜溫層淺、湧升流旺盛、氣候乾燥。聖嬰年時信風減弱，暖水東移至中東太平洋，導致秘魯湧升流減弱、漁獲驟減且暴雨成災，而西太平洋印尼／澳洲反出現乾旱森林大火，臺灣則常呈暖冬且隔年春雨偏多。反聖嬰年則是東風異常增強，上述東西差異更加劇。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>聖嬰年：東風弱</mtext><mo>&#x2192;</mo><mtext>東太暖水厚／湧升弱（暴雨）</mtext><mo>&#xA0;</mo><mo>|</mo><mo>&#xA0;</mo><mtext>西太乾旱</mtext></math>',
                  svgCaption: "正常年與聖嬰年熱帶太平洋斜溫層與降雨帶位移對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正常年與聖嬰年太平洋剖面比較">
  <defs>
    <marker id="earth-e1-2-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 上半：正常年 -->
  <rect x="44" y="68" width="392" height="58" fill="#1e3a8a"/>
  <polygon points="44,68 436,74 436,84 44,112" fill="#f97316"/>
  <line x1="364" y1="58" x2="146" y2="58" stroke="#0f172a" stroke-width="2.5" marker-end="url(#earth-e1-2-u2-a1-arr)"/>
  <!-- 下半：聖嬰年 -->
  <rect x="44" y="166" width="392" height="58" fill="#1e3a8a"/>
  <polygon points="44,166 436,166 436,198 44,194" fill="#ef4444"/>
  <line x1="204" y1="156" x2="294" y2="156" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#earth-e1-2-u2-a1-arr)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="24" text-anchor="middle" font-weight="bold" font-size="14">正常年 vs 聖嬰年：赤道太平洋暖水層與信風</text>
    <text x="48" y="54" text-anchor="start" font-weight="bold">西太（印尼）</text>
    <text x="432" y="54" text-anchor="end" font-weight="bold">東太（秘魯）</text>
    <text x="256" y="52" text-anchor="middle" fill="#0369a1" font-weight="bold">正常年：強東風</text>
    <text x="108" y="96" text-anchor="middle" fill="#ffffff" font-weight="bold">暖水厚／多雨</text>
    <text x="374" y="114" text-anchor="middle" fill="#bae6fd">冷水湧升漁場</text>
    <text x="240" y="148" text-anchor="middle" fill="#dc2626" font-weight="bold">聖嬰年：東風減弱、暖水東移</text>
    <text x="108" y="186" text-anchor="middle" fill="#ffffff">西太乾旱</text>
    <text x="366" y="186" text-anchor="middle" fill="#ffffff" font-weight="bold">湧升弱／暴雨</text>
    <text x="240" y="244" text-anchor="middle" fill="#475569">橘紅色代表表層暖水層，斜界線即為斜溫層</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 淺水波公式與海嘯近岸淺化增高",
                  content:
                    "[超綱延伸] 當波長 L 遠大於水深 h（L > 20h）時稱為「淺水波」，其波速僅由重力加速度與水深決定：v = √(gh)。海嘯波長可達數百公里，即使在 4000 公尺深的大洋仍屬淺水波，波速可達 √(9.8×4000) ≈ 200 m/s（約 720 km/h，相當於噴射客機），但波高僅數十公分不易察覺；接近淺岸時因水深 h 驟減、波速變慢、波長縮短，能量集中使波高急劇堆高（淺化效應）至十餘公尺造成毀滅性災害。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>v</mi><mtext>淺水波</mtext></msub><mo>=</mo><msqrt><mi>g</mi><mi>h</mi></msqrt><mo>,</mo><mspace width="0.8em"/><mi>h</mi><mo>&#x2193;</mo><mspace width="0.3em"/><mo>&#x21D2;</mo><mspace width="0.3em"/><mi>v</mi><mo>&#x2193;</mo><mo>,</mo><mspace width="0.2em"/><mi>&#x3BB;</mi><mo>&#x2193;</mo><mo>,</mo><mspace width="0.2em"/><mi>H</mi><mo>&#x2191;&#x2191;</mo></math>',
                  svgCaption: "[超綱延伸] 海嘯自深海傳向淺岸的減速、縮短與堆高過程",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海嘯淺化增高示意圖">
  <defs>
    <linearGradient id="earth-e1-2-u2-a2-w" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#1e40af"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 海床斜坡 -->
  <polygon points="24,218 220,218 396,138 456,118 456,232 24,232" fill="#92400e" opacity="0.78"/>
  <!-- 海嘯波形 -->
  <path d="M24,132 Q84,124 144,132 T248,128 Q284,114 316,128 Q346,84 374,124 L396,138 L220,218 L24,218 Z" fill="url(#earth-e1-2-u2-a2-w)" opacity="0.72"/>
  <path d="M24,132 Q84,124 144,132 T248,128 Q284,114 316,128 Q346,84 374,124" fill="none" stroke="#0369a1" stroke-width="2.5"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">海嘯淺水波速與近岸淺化增高（v = √gh）</text>
    <text x="112" y="72" text-anchor="middle" font-weight="bold">深海區（h = 4000 m）</text>
    <text x="112" y="92" text-anchor="middle" fill="#0369a1">波速快 ~720 km/h</text>
    <text x="112" y="110" text-anchor="middle" fill="#475569">波長長、波高極低</text>
    <text x="356" y="64" text-anchor="middle" fill="#dc2626" font-weight="bold">近岸淺水區</text>
    <text x="356" y="82" text-anchor="middle" fill="#dc2626">波速驟減、波高劇增</text>
    <text x="424" y="110" text-anchor="middle" font-weight="bold">海岸</text>
    <text x="240" y="248" text-anchor="middle" fill="#475569">海嘯波長數百公里，全航程皆屬淺水波</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 即使在 4000 公尺深的太平洋中，波長達 200 公里的海嘯因 L > 20h，仍屬於淺水波。"
            }
          },
          confusions: [
            {
              title: "表層風吹洋流 vs 深層溫鹽環流的驅動力",
              compareTable: {
                headers: ["比較項目", "表層洋流（如黑潮）", "深層溫鹽環流"],
                rows: [
                  ["主要驅動力", "盛行風吹拂＋科氏力＋地形阻擋", "海水溫度與鹽度造成的「密度差異」"],
                  ["主要深度", "表層數百公尺內", "橫跨表層至數千公尺深海"],
                  ["流速與週期", "較快（可達 1–2 m/s）", "極緩慢（全球循環一圈約需數百年至千年）"]
                ]
              },
              trapAlert: "常考陷阱：高緯度海水下沉驅動溫鹽環流，不僅因為「溫度低」，還因為海冰結冰時「鹽分被析出」使周圍海水鹽度升高、密度劇增。"
            },
            {
              title: "聖嬰年（El Niño）東西太平洋氣候異常方向",
              compareTable: {
                headers: ["比較區域", "正常年", "聖嬰年（東風減弱）"],
                rows: [
                  ["西太平洋（印尼、澳洲）", "暖水堆積、對流旺盛、多雨", "海溫偏低、高壓下沉、乾旱野火"],
                  ["東太平洋（秘魯沿岸）", "湧升流強、漁獲豐、乾燥", "暖水覆蓋、湧升流減弱、漁獲減且暴雨"],
                  ["臺灣典型影響", "正常季風節律", "暖冬機率高、隔年春雨偏多、颱風生成位置偏東"]
                ]
              },
              trapAlert: "常考陷阱：聖嬰年是「東太平洋秘魯變暖且暴雨」，而「西太平洋印尼澳洲反而變乾旱」，切勿把東西兩岸異常記反。"
            }
          ],
          questions: [
            {
              id: "earth-e1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "關於中低緯度大洋垂直分層中的「斜溫層」，下列敘述何者正確？",
              options: [
                { label: "A", text: "水溫隨深度增加而急劇下降，同時海水密度快速增加" },
                { label: "B", text: "因風浪充分攪拌，整層水溫上下完全一致" },
                { label: "C", text: "水溫隨深度增加而急劇升高，利於上下層海水對流" },
                { label: "D", text: "高緯度極地海域的斜溫層比赤道海域更加明顯劇烈" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "中低緯度表層受強烈日照水溫高，向下進入 100–1000 公尺的斜溫層後水溫驟降、密度驟增。",
                  "高緯度表層海水本就接近冰點，與深水層溫差小，故無明顯斜溫層。"
                ],
                conceptBasis: "海洋混合層、斜溫層與深水層垂直溫度與密度特徵。",
                optionAnalysis: {
                  A: "斜溫層特徵為水溫隨深度急降、密度隨深度急增（形成穩定層結）。",
                  B: "受風浪攪拌水溫均勻的是最上方的「混合層」。",
                  C: "海水越深陽光越少，水溫是下降而非升高。",
                  D: "高緯海域表層已極冷，幾乎缺乏明顯的斜溫層。"
                }
              }
            },
            {
              id: "earth-e1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "關於臺灣周邊海流的季節變化，下列敘述何者正確？",
              options: [
                { label: "A", text: "黑潮主流僅在夏季流經臺灣東岸，冬季則反轉向南流" },
                { label: "B", text: "臺灣東岸終年有溫暖高鹽的黑潮主流向北流，冬季臺灣海峽則有較冷的中國沿岸流南下" },
                { label: "C", text: "中國沿岸流屬於高溫高鹽的暖流，夏季沿臺灣東岸北上" },
                { label: "D", text: "臺灣海峽終年海水流向皆由北向南，不受季風影響" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "黑潮為北太平洋副熱帶環流的西邊界流，終年穩定沿臺灣東岸向北流。",
                  "臺灣海峽水深較淺、受季風影響大，冬季東北季風驅動冷低鹽的中國沿岸流南下，夏季西南季風推動南海暖水北上。"
                ],
                conceptBasis: "臺灣周邊黑潮與季風海流之空間與季節分布。",
                optionAnalysis: {
                  A: "黑潮主流終年向北流經臺灣東岸，不會在冬季反轉南流。",
                  B: "東岸終年黑潮北流，冬季海峽受東北季風帶動中國沿岸流南下。",
                  C: "中國沿岸流來自高緯度並混入大陸河川淡水，為低溫低鹽冷流，冬季於海峽南下。",
                  D: "臺灣海峽海流受冬夏東亞季風主導，夏季多轉為北流。"
                }
              }
            },
            {
              id: "earth-e1-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "南美洲秘魯外海是世界著名漁場，然而在「聖嬰年」時漁獲量常會大幅銳減。造成此現象最直接的海洋機制為何？",
              options: [
                { label: "A", text: "東風異常增強，使海底冷水湧升過快凍死魚群" },
                { label: "B", text: "南極冰山大量漂至赤道覆蓋秘魯海域" },
                { label: "C", text: "赤道東風減弱，表層暖水向東堆積壓低斜溫層，導致富含營養鹽的冷水湧升流大幅減弱" },
                { label: "D", text: "秘魯沿岸海水鹽度驟增至 100‰，魚類無法生存" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "正常年東南信風推動秘魯沿岸表層海水離岸，引發富含營養鹽的底層冷水湧升，支持浮游植物與魚群。",
                  "聖嬰年東風減弱，西太平洋暖水回流堆積於東太平洋，斜溫層加深、湧升流減弱，營養鹽斷絕導致漁獲大減。"
                ],
                conceptBasis: "聖嬰現象對東太平洋斜溫層深度與湧升流漁場的影響。",
                optionAnalysis: {
                  A: "東風異常增強、冷水湧升更旺盛屬於「反聖嬰年」特徵。",
                  B: "聖嬰年為熱帶海氣異常，與南極冰山漂至赤道無關。",
                  C: "東風減弱使暖水東移加厚表層暖水、抑制冷水營養鹽湧升，直接重創漁場。",
                  D: "開放大洋鹽度變化極微（約 33–36‰），不可能驟增至 100‰。"
                }
              }
            },
            {
              id: "earth-e1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測計算",
              stem: "某海港屬於規律的半日潮海域。若今日（農曆初一）上午 06:00 出現滿潮，則明日（農曆初二）上午的滿潮時間最接近下列何者？且今日潮差屬於大潮或小潮？",
              options: [
                { label: "A", text: "上午 05:10；小潮" },
                { label: "B", text: "上午 06:00；小潮" },
                { label: "C", text: "上午 12:25；大潮" },
                { label: "D", text: "上午 06:50；大潮" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "因月球繞地球同向公轉，地球自轉一圈後需多轉約 50 分鐘才能再次對準月球（太陰日約 24 小時 50 分），故隔日滿潮約延遲 50 分鐘至 06:50。",
                  "農曆初一（朔）日、地、月三者呈一直線，引潮力疊加為大潮。"
                ],
                conceptBasis: "太陰日 24 小時 50 分週期與朔望大潮判讀。",
                optionAnalysis: {
                  A: "滿潮時間應逐日「延遲」約 50 分鐘而非提早，且初一為大潮。",
                  B: "忽略月球公轉造成的每日 50 分鐘延遲，且初一為大潮。",
                  C: "12:25 應為「今日下午」的乾潮後下一次滿潮（約 18:25）的半週期數值，非明日上午滿潮。",
                  D: "隔日延遲 50 分鐘至 06:50，且農曆初一為朔，屬大潮。"
                }
              }
            },
            {
              id: "earth-e1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "全球大洋「溫鹽環流」（深海輸送帶）在北大西洋高緯度海域下沉的主要驅動原因為何？",
              options: [
                { label: "A", text: "表層海水因強烈冷卻與結冰析鹽，成為極低溫、高鹽度的高密度海水而下沉" },
                { label: "B", text: "高緯度盛行信風直接將表層海水垂直壓入海底" },
                { label: "C", text: "海底火山劇烈噴發將周圍海水吸往深海" },
                { label: "D", text: "極地冰川大量融化注入淡水使表層海水密度大幅增加" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "溫鹽環流由海水「密度差異」驅動；海水溫度越低、鹽度越高則密度越大。",
                  "北大西洋高緯度海水強烈散熱降溫，加上海水結冰時將鹽分排出（析鹽作用），使未結冰海水密度極高而下沉至深海。"
                ],
                conceptBasis: "溫鹽環流的低溫高鹽密度下沉機制。",
                optionAnalysis: {
                  A: "低溫加上結冰析鹽造成高密度，是北大西洋深層水下沉的核心動力。",
                  B: "信風位於熱帶低緯度，且風力僅能驅動表層環流。",
                  C: "海底火山加熱海水反而會使密度降低而上升。",
                  D: "大量淡水融冰會「降低」海水鹽度與密度，反而可能「減弱」溫鹽環流。"
                }
              }
            },
            {
              id: "earth-e1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "關於「反聖嬰年（La Niña）」發生時，赤道太平洋與周邊地區常見的氣候特徵，下列敘述何者正確？",
              options: [
                { label: "A", text: "赤道東風異常減弱甚至反轉為西風" },
                { label: "B", text: "東太平洋秘魯外海海溫比正常年更冷，西太平洋印尼與澳洲一帶降雨偏多易淹水" },
                { label: "C", text: "西太平洋海溫異常偏低，印尼發生嚴重乾旱" },
                { label: "D", text: "赤道東西太平洋的海平面高度差完全消失" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "反聖嬰年是正常年型態的「極端加強版」：赤道東風（信風）異常增強。",
                  "更多暖水被吹向西太平洋使印尼／澳洲更潮濕多雨，東太平洋冷水湧升更強、海溫異常偏低。"
                ],
                conceptBasis: "反聖嬰年（La Niña）海氣異常配置。",
                optionAnalysis: {
                  A: "東風減弱甚至反轉為西風是聖嬰年的特徵。",
                  B: "反聖嬰年東風更強，東太湧升更冷、西太暖水堆積致印尼澳洲暴雨頻傳。",
                  C: "西太平洋偏冷乾旱屬於聖嬰年現象。",
                  D: "反聖嬰年西太海面更高、東太更低，東西高度差反而「加大」。"
                }
              }
            },
            {
              id: "earth-e1-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階計算",
              stem: "[超綱延伸] 假設太平洋深海（平均水深 4000 公尺）發生大規模海底逆衝地震引發海嘯，已知海嘯屬於淺水波，波速公式為 v = √(gh)（取 g = 10 m/s²）。若海嘯波自震央傳播 3600 公里到達某海岸（簡化假設沿途水深皆為 4000 公尺），則約需多少小時抵達？",
              options: [
                { label: "A", text: "1 小時" },
                { label: "B", text: "2.5 小時" },
                { label: "C", text: "5 小時" },
                { label: "D", text: "18 小時" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "先求海嘯波速：v = √(gh) = √(10 × 4000) = √40000 = 200 m/s。",
                  "換算為時速：200 m/s × 3.6 = 720 km/h。",
                  "計算傳播時間：t = 3600 km / 720 km/h = 5 小時。"
                ],
                conceptBasis: "[超綱延伸] 淺水波速公式 v = √(gh) 與單位換算。",
                optionAnalysis: {
                  A: "未正確換算 m/s 與 km/h 導致時間低估。",
                  B: "波速誤算為 400 m/s（開根號錯誤）。",
                  C: "v = 200 m/s = 720 km/h，行進 3600 km 恰好需 5 小時。",
                  D: "誤將 3600 km 直接除以 200 m/s 而未將公尺換算公里與小時。"
                }
              }
            },
            {
              id: "earth-e1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階素養",
              stem: "[超綱延伸] 若全球暖化持續加速，導致格陵蘭冰蓋大量融化並將巨量低溫淡水注入北大西洋高緯海域，科學家最擔憂此舉對大西洋溫鹽環流（AMOC）與歐洲氣候造成何種連鎖衝擊？",
              options: [
                { label: "A", text: "表層海水因淡水注入而密度升高，使溫鹽環流大幅加速" },
                { label: "B", text: "北極海平面將因冰蓋融化而局部大幅下降至低於赤道 50 公尺" },
                { label: "C", text: "溫鹽環流不受鹽度影響，僅取決於北半球西風帶強度" },
                { label: "D", text: "淡水稀釋高緯海水鹽度、降低表層密度，抑制深層水下沉，可能使溫鹽環流減弱並影響北大西洋熱量輸送" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "溫鹽環流在北大西洋下沉高度仰賴「高鹽度」與「低溫」共同創造的高密度。",
                  "巨量格陵蘭融冰淡水會稀釋表層海水鹽度，使密度下降而難以沉入深海，進而削弱溫鹽環流與墨西哥灣流北送的熱量。"
                ],
                conceptBasis: "[超綱延伸] 格陵蘭融冰淡水對大西洋經向翻轉環流（AMOC）之負回饋影響。",
                optionAnalysis: {
                  A: "淡水鹽度近乎零，會降低而非升高表層海水密度。",
                  B: "陸冰融化使全球平均海平面上升，不會造成北極海面暴降 50 公尺。",
                  C: "溫鹽環流核心驅動力即為溫度與鹽度共同決定的密度差。",
                  D: "淡水稀釋鹽度降低密度、阻礙下沉，恐削弱 AMOC 並改變北大西洋區域氣候。"
                }
              }
            }
          ]
        },
        {
          id: "e1-2-u3",
          gradeId: "e1",
          gradeLabel: "高一",
          semesterId: "e1-2",
          semesterLabel: "一下",
          bookLabel: "必修地科",
          track: "必修",
          code: "Ch6",
          title: "天然災害、古氣候與全球氣候變遷",
          subtitle: "地震規模與震度、颱風路徑、坡地災害、米蘭科維奇循環與碳循環",
          examTags: ["學測必考", "規模與震度", "颱風與坡災", "米蘭科維奇", "碳循環淨零"],
          summary:
            "區辨地震規模與震度之物理意義與能量倍率，解析侵臺颱風導引氣流、順向坡與土石流等臺灣常見天然災害；進一步從米蘭科維奇天文循環與冰芯代理資料回顧地球冰期旋回，並檢視全球碳循環失衡與淨零調適策略。",
          lessons: {
            basic: {
              focus: "區分地震規模與震度、了解臺灣常見侵臺颱風路徑與太平洋高壓導引。",
              keyPoints: [
                {
                  heading: "地震規模（Magnitude）與震度（Intensity）",
                  content:
                    "地震「規模（M）」代表震源釋放的總能量大小，同一次地震全球只有一個規模值（無單位、取小數一位）；規模每增加 1，釋放能量約增加 32 倍（增加 2 約 1000 倍）。地震「震度」則代表地表各測站實際感受到的搖晃劇烈程度，依最大地動加速度（PGA）與速度（PGV）分級（臺灣現行分為 0 至 7 級，其中 5 級與 6 級細分為 5弱/5強、6弱/6強），同一次地震各地震度不同，受震央距、震源深度與場址效應影響。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><msub><mi>E</mi><mn>2</mn></msub><msub><mi>E</mi><mn>1</mn></msub></mfrac><mo>&#x2248;</mo><msup><mn>32</mn><mrow><msub><mi>M</mi><mn>2</mn></msub><mo>&#x2212;</mo><msub><mi>M</mi><mn>1</mn></msub></mrow></msup><mo>&#x2248;</mo><msup><mn>10</mn><mrow><mn>1.5</mn><mi>&#x394;</mi><mi>M</mi></mrow></msup></math>',
                  svgCaption: "單一地震之唯一規模值與各地不同震度衰減示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地震規模與震度差異示意圖">
  <defs>
    <radialGradient id="earth-e1-2-u3-b1-shk" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ef4444" stop-opacity="0.7"/>
      <stop offset="55%" stop-color="#f97316" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#fde047" stop-opacity="0.1"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <circle cx="152" cy="142" r="92" fill="url(#earth-e1-2-u3-b1-shk)"/>
  <circle cx="152" cy="142" r="56" fill="none" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 3"/>
  <circle cx="152" cy="142" r="24" fill="none" stroke="#dc2626" stroke-width="2"/>
  <polygon points="152,130 156,138 164,138 158,144 160,152 152,147 144,152 146,144 140,138 148,138" fill="#b91c1c"/>
  <rect x="278" y="64" width="176" height="150" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">地震規模（唯一）vs 地震震度（隨地點變化）</text>
    <text x="152" y="178" text-anchor="middle" fill="#991b1b" font-weight="bold">震央：6強</text>
    <text x="152" y="206" text-anchor="middle" fill="#c2410c">外圍：4級</text>
    <text x="152" y="242" text-anchor="middle" fill="#475569">軟弱盆地易產生場址放大</text>
    <text x="366" y="90" text-anchor="middle" font-weight="bold" fill="#1d4ed8">規模 M（總能量）</text>
    <text x="366" y="114" text-anchor="middle">全地震僅 1 個數值</text>
    <text x="366" y="136" text-anchor="middle">ΔM = 1 → 能量 32 倍</text>
    <text x="366" y="168" text-anchor="middle" font-weight="bold" fill="#dc2626">震度（搖晃程度）</text>
    <text x="366" y="192" text-anchor="middle">0～7 級（含 5/6 弱強）</text>
  </g>
</svg>`
                },
                {
                  heading: "颱風生成條件、結構與太平洋高壓導引路徑",
                  content:
                    "颱風生成於熱帶溫暖洋面（海溫 ≥ 26.5°C）、距赤道約 5° 以上（需足夠科氏力使其逆時針旋轉）且垂直風切小的環境。中心「颱風眼」為下沉氣流、無風無雨；緊鄰眼外的「眼牆」則是上升氣流最強、風雨最劇烈區域。侵臺颱風路徑主要受「太平洋副熱帶高壓」邊緣順時針氣流導引；當兩颱風相距約 1000–1500 公里內時，會互繞逆時針旋轉，稱為「藤原效應」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>T</mi><mtext>海溫</mtext></msub><mo>&#x2265;</mo><mn>26.5</mn><msup><mspace width="0.2em"/><mo>&#x2218;</mo></msup><mtext>C</mtext><mo>,</mo><mspace width="0.6em"/><mo>|</mo><mi>&#x3C6;</mi><mo>|</mo><mo>&#x2265;</mo><msup><mn>5</mn><mo>&#x2218;</mo></msup><mspace width="0.4em"/><mtext>（需科氏力）</mtext></math>',
                  svgCaption: "太平洋副熱帶高壓邊緣導引侵臺颱風路徑示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="太平洋副高導引颱風路徑">
  <defs>
    <marker id="earth-e1-2-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
    <marker id="earth-e1-2-u3-b2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#e0f2fe" rx="8"/>
  <!-- 臺灣 -->
  <ellipse cx="144" cy="148" rx="16" ry="34" fill="#4ade80" stroke="#166534" stroke-width="2"/>
  <!-- 太平洋副高 -->
  <ellipse cx="362" cy="108" rx="88" ry="48" fill="#fef08a" opacity="0.65" stroke="#ca8a04" stroke-width="2" stroke-dasharray="5 3"/>
  <!-- 颱風路徑 1：副高偏強西伸（直撲臺灣） -->
  <path d="M320,214 Q236,184 112,138" fill="none" stroke="#dc2626" stroke-width="3" marker-end="url(#earth-e1-2-u3-b2-arr)"/>
  <!-- 颱風路徑 2：副高偏弱東退（北轉日本） -->
  <path d="M320,214 Q256,162 248,68" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 3" marker-end="url(#earth-e1-2-u3-b2-arrB)"/>
  <circle cx="320" cy="214" r="9" fill="#ef4444" stroke="#ffffff" stroke-width="2"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#0f172a">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">太平洋副熱帶高壓強度導引颱風路徑</text>
    <text x="362" y="106" text-anchor="middle" fill="#854d0e" font-weight="bold">太平洋副高 H</text>
    <text x="362" y="124" text-anchor="middle" fill="#854d0e">順時針外流導引</text>
    <text x="144" y="152" text-anchor="middle" font-weight="bold">臺</text>
    <text x="92" y="114" text-anchor="middle" fill="#b91c1c" font-weight="bold">副高強：西進侵臺</text>
    <text x="206" y="70" text-anchor="middle" fill="#1d4ed8" font-weight="bold">副高弱：提早北轉</text>
    <text x="372" y="220" text-anchor="middle" fill="#dc2626" font-weight="bold">颱風生成處</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "赤道上因科氏力為零，熱帶擾動無法形成穩定旋轉氣流，因此不會生成颱風。"
            },
            standard: {
              focus: "辨識臺灣順向坡與土石流災害機制，並掌握全球碳循環收支與人為干擾。",
              keyPoints: [
                {
                  heading: "臺灣坡地災害：順向坡滑動與土石流",
                  content:
                    "當岩層傾斜方向與山坡坡面方向一致時稱為「順向坡」，若坡腳遭開挖削去支撐（失去坡腳）或豪雨滲水降低層面摩擦力，整片岩層極易沿層面滑動（如 2010 年國道三號走山）；岩層傾向與坡面相反的「逆向坡」則較穩定。「土石流」發生須同時具備三大條件：(1) 豐富鬆散土石來源（如地震震鬆或頁岩風化）；(2) 充足水分（強降雨）；(3) 適當坡度（多在 15°–30° 的溪谷）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>土石流三要件</mtext><mo>=</mo><mtext>鬆散土石</mtext><mo>+</mo><mtext>充足水分</mtext><mo>+</mo><mtext>適當坡度</mtext></math>',
                  svgCaption: "順向坡挖除坡腳易滑動 vs 逆向坡相對穩定對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="順向坡與逆向坡比較圖">
  <defs>
    <marker id="earth-e1-2-u3-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
    <clipPath id="earth-e1-2-u3-s1-c1"><polygon points="26,214 26,86 196,192 196,214"/></clipPath>
    <clipPath id="earth-e1-2-u3-s1-c2"><polygon points="274,214 274,192 444,86 444,214"/></clipPath>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 順向坡（左） -->
  <g clip-path="url(#earth-e1-2-u3-s1-c1)">
    <rect x="20" y="70" width="190" height="150" fill="#fde68a"/>
    <line x1="20" y1="90" x2="210" y2="206" stroke="#92400e" stroke-width="2.5"/>
    <line x1="20" y1="120" x2="180" y2="218" stroke="#92400e" stroke-width="2.5"/>
    <line x1="20" y1="150" x2="135" y2="220" stroke="#92400e" stroke-width="2.5"/>
  </g>
  <polygon points="26,214 26,86 196,192 196,214" fill="none" stroke="#475569" stroke-width="1.8"/>
  <rect x="182" y="196" width="38" height="18" fill="#64748b"/>
  <line x1="94" y1="112" x2="156" y2="150" stroke="#dc2626" stroke-width="3" marker-end="url(#earth-e1-2-u3-s1-arr)"/>
  <!-- 逆向坡（右） -->
  <g clip-path="url(#earth-e1-2-u3-s1-c2)">
    <rect x="270" y="70" width="180" height="150" fill="#cbd5e1"/>
    <line x1="270" y1="150" x2="450" y2="216" stroke="#334155" stroke-width="2.5"/>
    <line x1="300" y1="120" x2="460" y2="180" stroke="#334155" stroke-width="2.5"/>
    <line x1="350" y1="95" x2="460" y2="138" stroke="#334155" stroke-width="2.5"/>
  </g>
  <polygon points="274,214 274,192 444,86 444,214" fill="none" stroke="#475569" stroke-width="1.8"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">順向坡滑動風險 vs 逆向坡穩定結構</text>
    <text x="116" y="64" text-anchor="middle" fill="#dc2626" font-weight="bold">順向坡（岩層傾向＝坡向）</text>
    <text x="360" y="64" text-anchor="middle" fill="#15803d" font-weight="bold">逆向坡（岩層傾向相反）</text>
    <text x="148" y="122" text-anchor="start" fill="#dc2626" font-weight="bold">沿層面滑動</text>
    <text x="202" y="236" text-anchor="middle" fill="#475569">開挖坡腳道路</text>
    <text x="360" y="236" text-anchor="middle" fill="#15803d">層面支撐佳、較穩定</text>
  </g>
</svg>`
                },
                {
                  heading: "全球碳循環與人為溫室氣體收支失衡",
                  content:
                    "地球碳元素儲存於四大碳庫：岩石圈（碳酸鹽岩與化石燃料，儲量最大）、海洋（溶解無機碳，吸收約四分之一人為排放，但伴隨海洋酸化）、生物圈與土壤，以及大氣圈（CO₂ 濃度已由工業革命前約 280 ppm 攀升至逾 420 ppm）。人類燃燒煤、石油、天然氣等同於將地質尺度封存數億年的岩石圈碳快速釋回大氣，打破自然碳收支平衡，引發全球暖化。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mtext>CO</mtext><mn>2</mn></msub><mo>+</mo><msub><mtext>H</mtext><mn>2</mn></msub><mtext>O</mtext><mo>&#x21CC;</mo><msub><mtext>H</mtext><mn>2</mn></msub><msub><mtext>CO</mtext><mn>3</mn></msub><mo>&#x21CC;</mo><msup><mtext>H</mtext><mo>+</mo></msup><mo>+</mo><msubsup><mtext>HCO</mtext><mn>3</mn><mo>&#x2212;</mo></msubsup><mspace width="0.4em"/><mtext>（海洋酸化）</mtext></math>',
                  svgCaption: "全球四大碳庫交換與人為化石燃料排放打破平衡示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球碳循環四大碳庫示意圖">
  <defs>
    <marker id="earth-e1-2-u3-s2-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#16a34a"/>
    </marker>
    <marker id="earth-e1-2-u3-s2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <rect x="164" y="46" width="152" height="44" rx="8" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
  <rect x="34" y="142" width="124" height="44" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/>
  <rect x="322" y="142" width="124" height="44" rx="8" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>
  <rect x="164" y="202" width="152" height="40" rx="8" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
  <!-- 雙向交換 -->
  <line x1="176" y1="90" x2="118" y2="138" stroke="#16a34a" stroke-width="2" marker-end="url(#earth-e1-2-u3-s2-arrG)"/>
  <line x1="138" y1="138" x2="196" y2="90" stroke="#16a34a" stroke-width="2" marker-end="url(#earth-e1-2-u3-s2-arrG)"/>
  <line x1="304" y1="90" x2="362" y2="138" stroke="#0284c7" stroke-width="2" marker-end="url(#earth-e1-2-u3-s2-arrG)"/>
  <!-- 人為化石燃料排放 -->
  <line x1="240" y1="200" x2="240" y2="96" stroke="#dc2626" stroke-width="3.5" marker-end="url(#earth-e1-2-u3-s2-arrR)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">全球四大碳庫與人為化石燃料快速排放</text>
    <text x="240" y="72" text-anchor="middle" font-weight="bold">大氣圈（CO2 &gt; 420 ppm）</text>
    <text x="96" y="168" text-anchor="middle" font-weight="bold">生物圈／土壤</text>
    <text x="384" y="168" text-anchor="middle" font-weight="bold">海洋（酸化）</text>
    <text x="240" y="226" text-anchor="middle" font-weight="bold">岩石圈／化石燃料（最大）</text>
    <text x="252" y="148" text-anchor="start" fill="#dc2626" font-weight="bold">燃燒化石燃料</text>
    <text x="252" y="166" text-anchor="start" fill="#dc2626">打破收支平衡</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "海洋吸收過量人為二氧化碳會生成碳酸並釋出氫離子，導致海水 pH 值下降（海洋酸化），威脅珊瑚與貝類鈣化。"
            },
            advanced: {
              focus: "剖析米蘭科維奇天文循環對冰期旋回的驅動，並延伸至冰芯氧同位素代理指標與淨零調適。",
              keyPoints: [
                {
                  heading: "米蘭科維奇循環（Milankovitch Cycles）與冰期旋回",
                  content:
                    "過去數百萬年地球冰期與間冰期的週期性交替，主要由地球公轉與自轉軌道參數的週期變化（米蘭科維奇循環）觸發，包含三大週期：(1) 軌道離心率（約 10 萬年）：軌道由近圓變橢圓；(2) 地軸傾角（約 4.1 萬年，22.1°–24.5°）：傾角越大四季溫差越劇烈；(3) 歲差／進動（約 2.3–2.6 萬年）：地軸如陀螺擺動改變近日點季節。當北半球高緯度夏季日照偏低、積雪無法完全融化時，冰雪反照率正回饋便會啟動冰期。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>離心率 (10萬年)</mtext><mspace width="0.4em"/><mo>+</mo><mspace width="0.4em"/><mtext>地軸傾角 (4.1萬年)</mtext><mspace width="0.4em"/><mo>+</mo><mspace width="0.4em"/><mtext>歲差 (2.3萬年)</mtext></math>',
                  svgCaption: "米蘭科維奇三大天文軌道週期示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="米蘭科維奇三大軌道週期">
  <defs>
    <radialGradient id="earth-e1-2-u3-a1-s" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </radialGradient>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#0f172a" rx="8"/>
  <!-- 1. 離心率 -->
  <circle cx="88" cy="134" r="46" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
  <ellipse cx="96" cy="134" rx="56" ry="34" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
  <circle cx="76" cy="134" r="10" fill="url(#earth-e1-2-u3-a1-s)"/>
  <circle cx="152" cy="134" r="6" fill="#60a5fa"/>
  <!-- 2. 地軸傾角 -->
  <circle cx="246" cy="134" r="24" fill="#2563eb"/>
  <line x1="246" y1="88" x2="246" y2="180" stroke="#94a3b8" stroke-dasharray="3 3"/>
  <line x1="226" y1="92" x2="266" y2="176" stroke="#facc15" stroke-width="2.5"/>
  <!-- 3. 歲差 -->
  <circle cx="394" cy="144" r="22" fill="#2563eb"/>
  <ellipse cx="394" cy="96" rx="22" ry="8" fill="none" stroke="#f472b6" stroke-width="2"/>
  <line x1="378" y1="98" x2="410" y2="186" stroke="#f472b6" stroke-width="2.5"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#e2e8f0">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14" fill="#f8fafc">米蘭科維奇天文循環（驅動冰期旋回）</text>
    <text x="92" y="64" text-anchor="middle" fill="#7dd3fc" font-weight="bold">離心率（約 10 萬年）</text>
    <text x="246" y="64" text-anchor="middle" fill="#fde047" font-weight="bold">地軸傾角（4.1 萬年）</text>
    <text x="394" y="64" text-anchor="middle" fill="#f9a8d4" font-weight="bold">歲差（2.3 萬年）</text>
    <text x="92" y="206" text-anchor="middle">近圓 ↔ 橢圓軌道</text>
    <text x="246" y="206" text-anchor="middle">22.1° ～ 24.5° 擺動</text>
    <text x="394" y="206" text-anchor="middle">地軸陀螺圓錐進動</text>
    <text x="240" y="238" text-anchor="middle" fill="#94a3b8">改變北半球高緯夏季日照量，經冰雪反照率放大</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 冰芯氧同位素代理指標與 2050 淨零調適",
                  content:
                    "[超綱延伸] 古氣候學家鑽取南極與格陵蘭冰芯，分析氣泡中的古大氣 CO₂ 濃度與冰中氧同位素比值 δ¹⁸O（¹⁸O/¹⁶O）。因較輕的 H₂¹⁶O 較易蒸發、較重的 H₂¹⁸O 較易在中低緯度凝結降水，當氣候越寒冷（冰期），水氣一路降落至極地時重氧已大量消耗，導致「冰芯 δ¹⁸O 偏低（更負）」；反之海洋中殘留較多 ¹⁸O，使「海底有孔蟲化石 δ¹⁸O 偏高」。面對當代暖化，須同步推動「減緩」（能源轉型、碳捕捉以達 2050 淨零排放）與「調適」（海綿城市、韌性防洪與耐熱作物）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>冰期（冷）：冰芯 </mtext><msup><mi>&#x3B4;</mi><mn>18</mn></msup><mtext>O 偏低</mtext><mspace width="0.4em"/><mo>|</mo><mspace width="0.4em"/><mtext>深海有孔蟲 </mtext><msup><mi>&#x3B4;</mi><mn>18</mn></msup><mtext>O 偏高</mtext></math>',
                  svgCaption: "[超綱延伸] 冰期時冰芯與深海有孔蟲 δ18O 反向變化原理",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冰芯與有孔蟲氧同位素古氣候原理">
  <defs>
    <marker id="earth-e1-2-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="480" height="260" fill="#f8fafc" rx="8"/>
  <!-- 海洋 -->
  <rect x="26" y="168" width="246" height="58" fill="#3b82f6" rx="4"/>
  <!-- 極地冰蓋 -->
  <polygon points="272,226 306,126 454,126 454,226" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
  <!-- 蒸發與凝結路徑 -->
  <path d="M108,164 C118,92 224,78 362,118" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 3" marker-end="url(#earth-e1-2-u3-a2-arr)"/>
  <line x1="212" y1="98" x2="212" y2="156" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e1-2-u3-a2-arr)"/>
  <g class="svg-anno" font-family="sans-serif" font-size="12" fill="#1e293b">
    <text x="240" y="25" text-anchor="middle" font-weight="bold" font-size="14">冰期古氣候代理：冰芯與有孔蟲 δ¹⁸O 反向訊號</text>
    <text x="104" y="114" text-anchor="middle" fill="#0369a1" font-weight="bold">輕水 H2¹⁶O 易蒸發</text>
    <text x="212" y="84" text-anchor="middle" fill="#dc2626" font-weight="bold">重水 ¹⁸O 先降雨</text>
    <text x="148" y="202" text-anchor="middle" fill="#ffffff" font-weight="bold">海洋留存較多 ¹⁸O（有孔蟲 δ¹⁸O 高）</text>
    <text x="374" y="168" text-anchor="middle" fill="#0369a1" font-weight="bold">極地冰蓋</text>
    <text x="374" y="188" text-anchor="middle" fill="#0369a1">富含 ¹⁶O（冰芯 δ¹⁸O 低）</text>
    <text x="240" y="246" text-anchor="middle" fill="#475569">冰芯越冷 δ¹⁸O 越低；有孔蟲越冷 δ¹⁸O 越高</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "[超綱延伸] 氣候變遷的「減緩」著重減少溫室氣體淨排放，「調適」則是調整基礎設施與社會系統以降低已發生之氣候衝擊。"
            }
          },
          confusions: [
            {
              title: "地震規模（M）vs 地震震度（級）",
              compareTable: {
                headers: ["比較項目", "地震規模（Magnitude）", "地震震度（Intensity）"],
                rows: [
                  ["物理意義", "震源釋放的總能量大小", "地表測站感受到的搖晃劇烈程度"],
                  ["數值表示", "取小數一位（如 7.2），無「級」字", "整數分級（臺灣為 0–7 級，含 5/6 弱強）"],
                  ["同次地震數值", "全地震唯一（只有一個規模）", "各地不同（隨距離、深度與地質改變）"]
                ]
              },
              trapAlert: "常考陷阱：新聞常口誤說「規模 7.2 級」，標準科學用語為「規模 7.2、最大震度 6 強」，規模不加「級」字。"
            },
            {
              title: "氣候變遷「減緩（Mitigation）」vs「調適（Adaptation）」",
              compareTable: {
                headers: ["比較項目", "減緩（Mitigation）", "調適（Adaptation）"],
                rows: [
                  ["核心目標", "從源頭減少溫室氣體排放或增加碳匯", "降低已發生或無法避免之極端氣候災害風險"],
                  ["具體做法", "再生能源、電動車、植樹造林、碳捕捉封存（CCUS）", "都市滯洪池、海堤加高、育種耐熱抗旱作物、高溫預警"]
                ]
              },
              trapAlert: "常考陷阱：興建海綿城市滯洪池或培育耐熱水稻屬於「調適」，而非直接減少二氧化碳排放的「減緩」。"
            }
          ],
          questions: [
            {
              id: "earth-e1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "某次花蓮外海發生規模 6.5 的地震，臺北測得震度 4 級、花蓮市測得震度 6 弱、高雄測得震度 2 級。關於此次地震規模與震度的敘述，下列何者正確？",
              options: [
                { label: "A", text: "花蓮市的地震規模比高雄大，因為花蓮距離震央較近" },
                { label: "B", text: "此次地震在全臺各地的地震規模皆為 6.5，但震度因距離、深度與場址地質條件而異" },
                { label: "C", text: "臺北盆地因距離震央比高雄近，故震度只受震央距決定、與地質無關" },
                { label: "D", text: "規模 6.5 代表地表最大搖晃加速度達 6.5 m/s²" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "地震規模反映震源釋放的總能量，同一次地震只有一個規模值（6.5）。",
                  "震度反映各地實際搖晃程度，會隨震央距、震源深度及盆地鬆軟沉積層的「場址放大效應」而改變。"
                ],
                conceptBasis: "地震規模唯一性與震度場址效應。",
                optionAnalysis: {
                  A: "同一次地震各地的規模相同，不同的是「震度」。",
                  B: "規模全地震唯一，震度則隨距離、震源深度與場址地質而變。",
                  C: "鬆軟盆地沉積層易放大地震波振幅（場址效應），故震度與地質密切相關。",
                  D: "規模代表震源總能量，並非最大地動加速度值。"
                }
              }
            },
            {
              id: "earth-e1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "若甲地震的規模為 7.0，乙地震的規模為 5.0，則甲地震所釋放的能量約為乙地震的幾倍？",
              options: [
                { label: "A", text: "約 1000 倍" },
                { label: "B", text: "約 2 倍" },
                { label: "C", text: "約 32 倍" },
                { label: "D", text: "約 64 倍" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "地震規模每相差 1，釋放能量約差 32 倍（精確為 10^1.5 ≈ 31.62 倍）。",
                  "甲、乙規模相差 ΔM = 7.0 - 5.0 = 2.0，能量比為 31.62² = 10³ = 1000 倍（或 32² ≈ 1024 ≈ 1000 倍）。"
                ],
                conceptBasis: "地震規模與能量對數倍率 E2/E1 ≈ 32^(ΔM)。",
                optionAnalysis: {
                  A: "規模差 2 對應 31.62² = 1000 倍能量差。",
                  B: "誤將規模差值直接當成能量倍數。",
                  C: "32 倍對應的是規模相差 1，而非相差 2。",
                  D: "誤將 32 乘以 2（線性相加）而非取平方（指數關係）。"
                }
              }
            },
            {
              id: "earth-e1-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "關於颱風的結構與路徑特性，下列敘述何者正確？",
              options: [
                { label: "A", text: "赤道上因海水溫度最高，是全球颱風生成最密集的緯度帶" },
                { label: "B", text: "颱風眼內對流最旺盛、風雨最強烈" },
                { label: "C", text: "當太平洋副熱帶高壓勢力偏強且向西延伸時，西北太平洋颱風較易受其南緣東風導引直撲臺灣" },
                { label: "D", text: "颱風登陸陸地後因地形摩擦增加熱量，強度通常會持續增強" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "北半球太平洋副熱帶高壓為順時針環流，其南緣為偏東風，若副高強盛西伸會阻擋颱風北轉，導引其偏西直撲臺灣。",
                  "赤道無科氏力不生颱風；颱風眼為下沉無風雨區；登陸後失去暖洋水氣供應且受地形破壞而減弱。"
                ],
                conceptBasis: "颱風生成條件、內部結構與副高導引氣流。",
                optionAnalysis: {
                  A: "赤道科氏力為零，熱帶氣旋無法旋轉成形，多生成於南北緯 5° 以上。",
                  B: "風雨最劇烈的是緊鄰颱風眼的「眼牆」，颱風眼內反而晴朗微風。",
                  C: "副高強盛西伸時，其南緣偏東導引氣流常帶動颱風西進侵臺。",
                  D: "登陸後失去海洋潛熱供應且受山脈地形摩擦破壞，颱風結構迅速減弱。"
                }
              }
            },
            {
              id: "earth-e1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某山區公路緊鄰一處頁岩與砂岩互層的山坡，地質調查發現該處岩層傾向與山坡坡面方向一致，且當年開闢公路時曾大幅削切坡腳。在連日豪雨後，此處最容易發生哪一種坡地災害？",
              options: [
                { label: "A", text: "逆向坡落石" },
                { label: "B", text: "地層下陷" },
                { label: "C", text: "土壤液化" },
                { label: "D", text: "順向坡山崩（沿層面岩體滑動）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "岩層傾向與坡面方向一致即為「順向坡」。",
                  "開挖坡腳使岩層失去底部支撐，豪雨滲入砂頁岩層面大幅降低摩擦力並增加孔隙水壓，極易觸發大規模順向坡滑動。"
                ],
                conceptBasis: "順向坡地質構造與坡腳開挖誘發山崩機制。",
                optionAnalysis: {
                  A: "岩層傾向與坡面一致為順向坡，非逆向坡。",
                  B: "地層下陷多因沿海沖積平原超抽地下水所致。",
                  C: "土壤液化發生於地下水位高的鬆散飽和砂土層受強震搖晃時。",
                  D: "順向坡失去坡腳支撐加上豪雨潤滑層面，極易引發整片岩體沿層面滑動。"
                }
              }
            },
            {
              id: "earth-e1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "依據米蘭科維奇理論，地球過去數十萬年來約 10 萬年一次的冰期與間冰期交替，最主要是透過哪一項關鍵機制放大微弱的天文日照變化？",
              options: [
                { label: "A", text: "地球軌道週期改變北半球高緯度夏季日照量，再經由冰雪反照率與溫室氣體正回饋大幅放大降溫或暖化" },
                { label: "B", text: "太陽核心核融合每 10 萬年會短暫停止運轉一次" },
                { label: "C", text: "月球每 10 萬年會完全遮擋太陽光達數千年" },
                { label: "D", text: "地球板塊每 10 萬年會重新聚合成超大陸一次" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "米蘭科維奇三大軌道週期（離心率、傾角、歲差）本身造成的全球總日照變化不大，但會顯著改變北半球高緯度夏季日照量。",
                  "若夏季偏涼使冬季積雪殘留，高反照率冰雪反射更多陽光（冰雪反照率正回饋），配合海洋吸收 CO₂，最終將地球推入冰期。"
                ],
                conceptBasis: "米蘭科維奇天文循環與冰雪反照率正回饋機制。",
                optionAnalysis: {
                  A: "高緯夏季日照變化為起爆點，經冰雪反照率與碳循環正回饋放大形成冰期旋回。",
                  B: "太陽在數十億年主序階段發光極為穩定，不會每 10 萬年停止核融合。",
                  C: "月球日食僅持續數分鐘且範圍極小，無法造成千年冰期。",
                  D: "超大陸旋回的時間尺度約為數億年，遠大於 10 萬年的冰期週期。"
                }
              }
            },
            {
              id: "earth-e1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "面對全球暖化與極端氣候風險，政府提出多項氣候行動政策。下列哪一項措施屬於氣候變遷的「調適（Adaptation）」而非「減緩（Mitigation）」？",
              options: [
                { label: "A", text: "擴大離岸風力與太陽能發電以取代燃煤電廠" },
                { label: "B", text: "在易淹水都市低窪區興建地下滯洪池並培育耐熱抗旱水稻品種" },
                { label: "C", text: "推動市區公車全面電動化並補助汰換高耗能工業鍋爐" },
                { label: "D", text: "進行大規模造林並導入碳捕捉與封存技術（CCUS）" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "「減緩」旨在減少溫室氣體排放或增加碳匯（如綠能、電動車、造林、碳捕捉）。",
                  "「調適」旨在因應已發生或難以避免的極端降雨與高溫衝擊，提升環境與農業韌性（如滯洪池、耐熱作物）。"
                ],
                conceptBasis: "氣候變遷「減緩」與「調適」策略區辨。",
                optionAnalysis: {
                  A: "再生能源取代化石燃料以減少碳排，屬於減緩。",
                  B: "滯洪池防洪與培育耐熱作物是為了承受與適應極端氣候衝擊，屬於調適。",
                  C: "交通電動化與提升工業能效以減少溫室氣體排放，屬於減緩。",
                  D: "造林與碳捕捉皆為增加碳匯或減少大氣 CO₂，屬於減緩。"
                }
              }
            },
            {
              id: "earth-e1-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階探究",
              stem: "[超綱延伸] 古氣候學家同時分析了「南極冰芯」與「深海海底有孔蟲碳酸鈣外殼」的氧同位素比值（δ¹⁸O）。當地球處於寒冷的「盛冰期」時，兩者的 δ¹⁸O 紀錄相較於溫暖間冰期應呈現何種變化？",
              options: [
                { label: "A", text: "南極冰芯 δ¹⁸O 偏高，深海有孔蟲 δ¹⁸O 偏高" },
                { label: "B", text: "南極冰芯 δ¹⁸O 偏低，深海有孔蟲 δ¹⁸O 偏低" },
                { label: "C", text: "南極冰芯 δ¹⁸O 偏低（更負），深海有孔蟲 δ¹⁸O 偏高（更正）" },
                { label: "D", text: "兩者皆維持固定不變，無法反映古溫度變化" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "水分子中較輕的 H₂¹⁶O 較易蒸發並輸送至極地成雪；較重的 H₂¹⁸O 較早於中低緯降雨回到海洋。",
                  "盛冰期全球寒冷、水氣輸送凝結消耗更多重氧，使封存於極地冰蓋的「冰芯 δ¹⁸O 偏低」；同時大量 ¹⁶O 被鎖在陸地冰川中，使殘留海水與其中生長的「深海有孔蟲 δ¹⁸O 偏高」。"
                ],
                conceptBasis: "[超綱延伸] 氧同位素分餾在冰芯與海洋有孔蟲的反向古氣候訊號。",
                optionAnalysis: {
                  A: "冰芯在越冷的冰期 δ¹⁸O 應越低，並非偏高。",
                  B: "冰期時大量 ¹⁶O 被鎖在極地冰蓋，海水相對富含 ¹⁸O，故有孔蟲 δ¹⁸O 偏高。",
                  C: "盛冰期呈現冰芯 δ¹⁸O 偏低、深海有孔蟲 δ¹⁸O 偏高的典型反向訊號。",
                  D: "δ¹⁸O 是重建第四紀百萬年古溫度與冰川體積最核心的化學代理指標。"
                }
              }
            },
            {
              id: "earth-e1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "進階素養",
              stem: "[超綱延伸] 若大氣二氧化碳濃度持續攀升，海洋將持續吸收更多二氧化碳引發「海洋酸化」。下列關於海洋酸化化學機制與生態衝擊的敘述，何者正確？",
              options: [
                { label: "A", text: "CO₂ 溶於海水使海水中氫氧根離子（OH⁻）大增、pH 值上升至 9 以上" },
                { label: "B", text: "海洋酸化只會影響淡水湖泊，對鹽度高的開放大洋毫無影響" },
                { label: "C", text: "海水酸度增加可促進碳酸鈣沉澱，使珊瑚礁生長速率大幅加快" },
                { label: "D", text: "CO₂ 溶於水生成碳酸並解離出 H⁺ 使 pH 下降，同時消耗海中碳酸根離子（CO₃²⁻），阻礙珊瑚與貝類形成碳酸鈣骨骼" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻，釋出的 H⁺ 使海水 pH 值下降（目前已由工業革命前約 8.2 降至約 8.1，酸度增加近 30%）。",
                  "多餘的 H⁺ 會與海水中原有的 CO₃²⁻ 結合轉成 HCO₃⁻，降低碳酸鈣飽和度，嚴重威脅珊瑚、翼足類與貝類造殼。"
                ],
                conceptBasis: "[超綱延伸] 海洋碳酸鹽平衡系統與海洋酸化對鈣化生物衝擊。",
                optionAnalysis: {
                  A: "CO₂ 溶水呈酸性，釋放 H⁺ 使 pH 值「下降」而非上升。",
                  B: "開放大洋吸收約 25% 人為 CO₂，表層海水酸化已是全球海洋現象。",
                  C: "碳酸根離子減少與酸度增加反而會抑制碳酸鈣沉澱甚至溶解生物外殼。",
                  D: "H⁺ 增加使 pH 下降並消耗 CO₃²⁻，直接妨礙海洋鈣化生物建造碳酸鈣骨骼。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
