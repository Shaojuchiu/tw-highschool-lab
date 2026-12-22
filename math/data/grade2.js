// 台灣高中數學全年級互動學習網 — 高二（數 A 為主・含數 B 專屬核心）資料檔
// 108 課綱至最新學測／分科素養趨勢，採全域掛載以相容本機 file:// 開啟
window.MATH_DATA_G2 = {
  gradeId: "m2",
  gradeLabel: "高二數 A／數 B",
  semesters: [
    {
      semesterId: "m2-1",
      semesterLabel: "二上",
      bookTitle: "數學 3A（含 3B 核心）",
      units: [
        {
          id: "m2-1-u1",
          gradeId: "m2",
          gradeLabel: "高二",
          semesterId: "m2-1",
          semesterLabel: "二上",
          bookLabel: "數學 3A／3B",
          track: "數A・含數B",
          code: "Ch1",
          title: "三角函數",
          subtitle: "弧度制與扇形、正餘弦波形伸縮平移、和差角與倍角公式、正餘弦疊合",
          examTags: ["學測必考", "數A／數B共通", "波形建模"],
          summary:
            "由角度制升級至弧度制，掌握扇形弧長與面積公式，解析正餘弦函數 y = A sin(Bx + C) + D 的振幅、週期與相移，並運用和差角、倍角與正餘弦疊合解決極值與週期素養問題。",
          lessons: {
            basic: {
              focus: "建立弧度（rad）的幾何定義、扇形運算，以及標準正餘弦波形的振幅與週期判讀。",
              keyPoints: [
                {
                  heading: "弧度制、弧長與扇形面積",
                  content:
                    "當圓弧長 s 等於半徑 r 時，所對的圓心角定義為 1 弧度（1 rad ≈ 57.3°），故 π rad = 180°。在弧度制下，扇形弧長與面積公式大幅簡化，為微積分三角求導的必要前提。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>s</mi><mo>=</mo><mi>r</mi><mi>&#x03B8;</mi><mo>,</mo><mspace width="1em"/><mi>A</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msup><mi>r</mi><mn>2</mn></msup><mi>&#x03B8;</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>r</mi><mi>s</mi><mspace width="0.6em"/><mtext>（</mtext><mi>&#x03B8;</mi><mtext> 為弧度）</mtext></mrow></math>`,
                  svgCaption: "1 弧度（弧長等於半徑）與一般扇形弧長 s = rθ、面積 A = ½r²θ 對照",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="弧度制與扇形弧長面積示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#4f46e5"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="42" width="212" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="250" y="42" width="212" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="114" cy="144" r="56" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,3"/><path d="M 114 144 L 170 144 A 56 56 0 0 0 144.2 96.9 Z" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><path d="M 170 144 A 56 56 0 0 0 144.2 96.9" fill="none" stroke="#dc2626" stroke-width="3.2"/><path d="M 134 144 A 20 20 0 0 0 124.8 127.2" fill="none" stroke="#059669" stroke-width="2"/><circle cx="114" cy="144" r="3" fill="#1e293b"/><path d="M 326 164 L 414 164 A 88 88 0 0 0 364.2 84.7 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><path d="M 414 164 A 88 88 0 0 0 364.2 84.7" fill="none" stroke="#d97706" stroke-width="3.2"/><path d="M 352 164 A 26 26 0 0 0 337.3 140.6" fill="none" stroke="#2563eb" stroke-width="2"/><circle cx="326" cy="164" r="3" fill="#1e293b"/><g class="svg-anno"><text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">弧度制定義（π rad = 180°）與扇形公式</text><text x="124" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#4338ca">1 弧度（1 rad ≈ 57.3°）</text><text x="142" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">半徑 r</text><text x="176" y="114" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">弧長 s = r</text><text x="128" y="138" text-anchor="start" font-size="10" font-weight="700" fill="#059669">1 rad</text><text x="124" y="210" text-anchor="middle" font-size="11" fill="#475569">半圓 π rad = 180°</text><text x="356" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">一般扇形（圓心角 θ）</text><text x="370" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">半徑 r</text><text x="410" y="110" text-anchor="start" font-size="11" font-weight="700" fill="#b45309">s = rθ</text><text x="354" y="148" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">θ</text><text x="356" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">面積 A = ½r²θ = ½rs</text></g></svg>`
                },
                {
                  heading: "正餘弦波形參數：y = A sin(Bx + C) + D",
                  content:
                    "參數 |A| 控制振幅（垂直伸縮），決定上下擺盪幅度；參數 |B| 控制水平伸縮，使週期變為 2π / |B|；常數 D 決定中心線（垂直平移）；相移則為 −C / B。最大值為 |A| + D，最小值為 −|A| + D。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>y</mi><mo>=</mo><mi>A</mi><mi>sin</mi><mo>(</mo><mi>B</mi><mi>x</mi><mo>+</mo><mi>C</mi><mo>)</mo><mo>+</mo><mi>D</mi><mo>,</mo><mspace width="0.8em"/><mi>T</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>&#x03C0;</mi></mrow><mrow><mo>|</mo><mi>B</mi><mo>|</mo></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><mtext>振幅</mtext><mo>=</mo><mo>|</mo><mi>A</mi><mo>|</mo></mrow></math>`,
                  svgCaption: "基本波 y = sin x 與伸縮平移波 y = 2 sin(2x) + 0.5 之振幅、週期與中心線對照",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正弦波形振幅週期與中心線對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u1-s2-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="m2u1-s2-amp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="38" width="444" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="40" y1="135" x2="432" y2="135" stroke="#475569" stroke-width="1.5" marker-end="url(#m2u1-s2-axis)"/><line x1="50" y1="208" x2="50" y2="52" stroke="#475569" stroke-width="1.5" marker-end="url(#m2u1-s2-axis)"/><line x1="50" y1="121" x2="416" y2="121" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="5,3"/><line x1="230" y1="58" x2="230" y2="192" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="410" y1="58" x2="410" y2="192" stroke="#cbd5e1" stroke-width="1.1" stroke-dasharray="3,3"/><polyline points="50,135 57.5,131.3 65,127.8 72.5,124.3 80,121 87.5,118 95,115.2 102.5,112.8 110,110.8 117.5,109.1 125,108 132.5,107.2 140,107 147.5,107.2 155,108 162.5,109.1 170,110.8 177.5,112.8 185,115.2 192.5,118 200,121 207.5,124.3 215,127.8 222.5,131.3 230,135 237.5,138.7 245,142.2 252.5,145.7 260,149 267.5,152 275,154.8 282.5,157.2 290,159.2 297.5,160.9 305,162 312.5,162.8 320,163 327.5,162.8 335,162 342.5,160.9 350,159.2 357.5,157.2 365,154.8 372.5,152 380,149 387.5,145.7 395,142.2 402.5,138.7 410,135" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="5,3"/><polyline points="50,121 57.5,106.5 65,93 72.5,81.4 80,72.5 87.5,66.9 95,65 102.5,66.9 110,72.5 117.5,81.4 125,93 132.5,106.5 140,121 147.5,135.5 155,149 162.5,160.6 170,169.5 177.5,175.1 185,177 192.5,175.1 200,169.5 207.5,160.6 215,149 222.5,135.5 230,121 237.5,106.5 245,93 252.5,81.4 260,72.5 267.5,66.9 275,65 282.5,66.9 290,72.5 297.5,81.4 305,93 312.5,106.5 320,121 327.5,135.5 335,149 342.5,160.6 350,169.5 357.5,175.1 365,177 372.5,175.1 380,169.5 387.5,160.6 395,149 402.5,135.5 410,121" fill="none" stroke="#2563eb" stroke-width="2.6"/><line x1="95" y1="121" x2="95" y2="69" stroke="#dc2626" stroke-width="2" marker-end="url(#m2u1-s2-amp)"/><line x1="50" y1="196" x2="230" y2="196" stroke="#059669" stroke-width="2"/><line x1="50" y1="191" x2="50" y2="201" stroke="#059669" stroke-width="2"/><line x1="230" y1="191" x2="230" y2="201" stroke="#059669" stroke-width="2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">正弦波形伸縮與平移：y = A sin(Bx + C) + D</text><text x="440" y="139" text-anchor="start" font-size="11" font-weight="700" fill="#475569">x</text><text x="36" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">y</text><text x="140" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">y = 2 sin(2x) + 0.5</text><text x="320" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">虛線參考：y = sin x</text><text x="102" y="96" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">|A| = 2</text><text x="418" y="114" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">中心線 D=0.5</text><text x="140" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">新週期 T = 2π/2 = π</text><text x="230" y="152" text-anchor="middle" font-size="10" fill="#475569">π</text><text x="410" y="152" text-anchor="middle" font-size="10" fill="#475569">2π</text></g></svg>`
                }
              ],
              quickCheck:
                "週期是 2π 除以 |B|（B 越大波越密、週期越小）；求最大／最小值一律看 |A| + D 與 −|A| + D，負號 A 只代表上下翻轉！"
            },
            standard: {
              focus: "熟練和差角、二倍角公式的雙向轉換，並透過正餘弦疊合處理含區間限制之三角極值與素養模型。",
              keyPoints: [
                {
                  heading: "正餘弦疊合與輔助角三角形",
                  content:
                    "形如 a sin θ + b cos θ 的一次齊次式，必可提取斜邊長 R = √(a² + b²)，將 (a/R, b/R) 對應到輔助角 φ 的 (cos φ, sin φ)，化為單一正弦函數 R sin(θ + φ)，瞬間看穿振幅與極值。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mi>sin</mi><mi>&#x03B8;</mi><mo>+</mo><mi>b</mi><mi>cos</mi><mi>&#x03B8;</mi><mo>=</mo><msqrt><mrow><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></msqrt><mi>sin</mi><mo>(</mo><mi>&#x03B8;</mi><mo>+</mo><mi>&#x03C6;</mi><mo>)</mo><mo>,</mo><mspace width="0.6em"/><mi>cos</mi><mi>&#x03C6;</mi><mo>=</mo><mfrac><mi>a</mi><mi>R</mi></mfrac><mo>,</mo><mspace width="0.4em"/><mi>sin</mi><mi>&#x03C6;</mi><mo>=</mo><mfrac><mi>b</mi><mi>R</mi></mfrac></mrow></math>`,
                  svgCaption: "以直角邊 a, b 構造斜邊 R = √(a²+b²) 之輔助角 φ，將兩波疊合為單一波",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正餘弦疊合輔助角三角形示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u1-s3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#4f46e5"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="42" width="218" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="248" y="42" width="214" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><polygon points="48,186 188,186 188,96" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/><polyline points="174,186 174,172 188,172" fill="none" stroke="#4f46e5" stroke-width="1.6"/><path d="M 80 186 A 32 32 0 0 0 74.9 168.7" fill="none" stroke="#dc2626" stroke-width="2.2"/><rect x="266" y="64" width="178" height="52" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/><rect x="266" y="138" width="178" height="62" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/><line x1="355" y1="116" x2="355" y2="134" stroke="#4f46e5" stroke-width="2.2" marker-end="url(#m2u1-s3-arr)"/><g class="svg-anno"><text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">正餘弦疊合：a sin θ + b cos θ = R sin(θ + φ)</text><text x="126" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">輔助角直角三角形</text><text x="118" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">鄰邊 = a</text><text x="196" y="144" text-anchor="start" font-size="11" font-weight="700" fill="#1e293b">對邊 b</text><text x="104" y="128" text-anchor="end" font-size="11" font-weight="700" fill="#4f46e5">R = √(a²+b²)</text><text x="86" y="176" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">φ</text><text x="355" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">範例：√3 sin θ + 1 cos θ</text><text x="355" y="106" text-anchor="middle" font-size="11" fill="#1e40af">R = 2，φ = π/6 (30°)</text><text x="355" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">= 2 sin(θ + π/6)</text><text x="355" y="182" text-anchor="middle" font-size="11" fill="#065f46">全域值域 [−2, 2]</text></g></svg>`
                },
                {
                  heading: "和差角與二倍角／降次公式",
                  content:
                    "由 cos(α − β) = cos α cos β + sin α sin β 可導出全部和差角與二倍角公式。解題時特別重視「降次公式」sin²θ = (1 − cos 2θ)/2 與 cos²θ = (1 + cos 2θ)/2，能將二次三角式化為一次式再疊合。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>sin</mi><mn>2</mn><mi>&#x03B8;</mi><mo>=</mo><mn>2</mn><mi>sin</mi><mi>&#x03B8;</mi><mi>cos</mi><mi>&#x03B8;</mi><mo>,</mo><mspace width="0.8em"/><mi>cos</mi><mn>2</mn><mi>&#x03B8;</mi><mo>=</mo><mn>1</mn><mo>&#x2212;</mo><mn>2</mn><msup><mi>sin</mi><mn>2</mn></msup><mi>&#x03B8;</mi><mo>=</mo><mn>2</mn><msup><mi>cos</mi><mn>2</mn></msup><mi>&#x03B8;</mi><mo>&#x2212;</mo><mn>1</mn></mrow></math>`
                }
              ],
              examTrend:
                "學測數 A／數 B 高度偏愛「摩天輪、潮汐、四季日照時數」等週期建模素養題，以及在有限區間（如 0 ≤ x ≤ π/2）內透過疊合搭配單位圓找極值的題型。"
            },
            advanced: {
              focus: "透過單位圓弦長證明和差角公式，並整合二次降次與疊合，延伸至歐拉公式推導三角恆等式。",
              keyPoints: [
                {
                  heading: "單位圓弦長證明和差角與二次降次疊合",
                  content:
                    "在單位圓上，點 A(cos α, sin α) 與 B(cos β, sin β) 之弦長平方等於旋轉後點 P(cos(α−β), sin(α−β)) 與 Q(1, 0) 之弦長平方，直接證得 cos(α−β)。處理 a sin²x + b sin x cos x + c cos²x 時，先以二倍角降次再疊合求極值。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>sin</mi><mn>2</mn></msup><mi>x</mi><mo>=</mo><mfrac><mrow><mn>1</mn><mo>&#x2212;</mo><mi>cos</mi><mn>2</mn><mi>x</mi></mrow><mn>2</mn></mfrac><mo>,</mo><mspace width="0.8em"/><msup><mi>cos</mi><mn>2</mn></msup><mi>x</mi><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mi>cos</mi><mn>2</mn><mi>x</mi></mrow><mn>2</mn></mfrac></mrow></math>`,
                  isExtended: false,
                  svgCaption: "單位圓上兩點距離不隨旋轉改變，以幾何法直接推導 cos(α − β) 公式",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="單位圓弦長推導餘弦差角公式圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u1-s4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="224" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="254" y="40" width="208" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="42" y1="138" x2="220" y2="138" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#m2u1-s4-arr)"/><line x1="128" y1="212" x2="128" y2="54" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#m2u1-s4-arr)"/><circle cx="128" cy="138" r="64" fill="none" stroke="#64748b" stroke-width="1.6"/><line x1="128" y1="138" x2="183.4" y2="106" stroke="#2563eb" stroke-width="2"/><line x1="128" y1="138" x2="106.1" y2="77.9" stroke="#dc2626" stroke-width="2"/><line x1="183.4" y1="106" x2="106.1" y2="77.9" stroke="#059669" stroke-width="2.6"/><circle cx="183.4" cy="106" r="3.5" fill="#2563eb"/><circle cx="106.1" cy="77.9" r="3.5" fill="#dc2626"/><circle cx="192" cy="138" r="3" fill="#475569"/><rect x="272" y="58" width="172" height="54" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/><rect x="272" y="126" width="172" height="78" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">單位圓弦長不變性：推導 cos(α − β)</text><text x="106" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">A(cos α, sin α)</text><text x="190" y="102" text-anchor="start" font-size="10" font-weight="700" fill="#2563eb">B(β)</text><text x="154" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">弦長 d</text><text x="148" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">α−β</text><text x="198" y="154" text-anchor="middle" font-size="10" fill="#475569">(1,0)</text><text x="358" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">d² = (cos α − cos β)²</text><text x="358" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">+ (sin α − sin β)²</text><text x="358" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">展開化簡得核心公式</text><text x="358" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">cos(α − β) =</text><text x="358" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">cos α cos β + sin α sin β</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "歐拉公式與積化和差／連乘三角恆等式",
                  content:
                    "由歐拉公式 e^(iθ) = cos θ + i sin θ，將 e^(iα)·e^(iβ) = e^(i(α+β)) 展開比較實部與虛部，一秒即可重現所有和差角與倍角公式；配合倍角連消技巧（如乘以 2 sin θ）更可求 cos 20° cos 40° cos 80° 等經典連乘積。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>&#x03B8;</mi></mrow></msup><mo>=</mo><mi>cos</mi><mi>&#x03B8;</mi><mo>+</mo><mi>i</mi><mi>sin</mi><mi>&#x03B8;</mi><mo>,</mo><mspace width="0.8em"/><mi>cos</mi><mi>&#x03B8;</mi><mo>=</mo><mfrac><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>&#x03B8;</mi></mrow></msup><mo>+</mo><msup><mi>e</mi><mrow><mo>&#x2212;</mo><mi>i</mi><mi>&#x03B8;</mi></mrow></msup></mrow><mn>2</mn></mfrac></mrow></math>`,
                  svgCaption: "複數單位圓上歐拉公式將角度相加轉為乘法旋轉，統一三角和差角公式",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="歐拉公式複數單位圓旋轉示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u1-s5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="42" width="212" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="246" y="42" width="216" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="40" y1="142" x2="212" y2="142" stroke="#94a3b8" stroke-width="1.3"/><line x1="122" y1="210" x2="122" y2="56" stroke="#94a3b8" stroke-width="1.3"/><circle cx="122" cy="142" r="58" fill="none" stroke="#a78bfa" stroke-width="1.8"/><line x1="122" y1="142" x2="163" y2="101" stroke="#7c3aed" stroke-width="2.4"/><line x1="163" y1="101" x2="163" y2="142" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="122" y1="142" x2="163" y2="142" stroke="#059669" stroke-width="2.2"/><circle cx="163" cy="101" r="4" fill="#7c3aed"/><path d="M 148 142 A 26 26 0 0 0 140.4 123.6" fill="none" stroke="#7c3aed" stroke-width="1.8"/><rect x="264" y="62" width="180" height="58" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.4"/><rect x="264" y="138" width="180" height="68" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/><line x1="354" y1="120" x2="354" y2="134" stroke="#7c3aed" stroke-width="2" marker-end="url(#m2u1-s5-arr)"/><g class="svg-anno"><text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 歐拉公式：複數旋轉統一三角公式</text><text x="206" y="158" text-anchor="end" font-size="10" font-weight="700" fill="#475569">Re</text><text x="112" y="66" text-anchor="end" font-size="10" font-weight="700" fill="#475569">Im</text><text x="170" y="92" text-anchor="start" font-size="11" font-weight="700" fill="#6d28d9">e^(iθ)</text><text x="170" y="125" text-anchor="start" font-size="10" font-weight="700" fill="#2563eb">sin θ</text><text x="142" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">cos θ</text><text x="144" y="136" text-anchor="start" font-size="10" fill="#7c3aed">θ</text><text x="354" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">e^(iα) · e^(iβ) = e^(i(α+β))</text><text x="354" y="106" text-anchor="middle" font-size="11" fill="#6d28d9">旋轉 α 再旋轉 β = 旋轉 α+β</text><text x="354" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">實部對實部、虛部對虛部</text><text x="354" y="182" text-anchor="middle" font-size="11" fill="#92400e">直接推出和角、倍角與棣美弗</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "波形參數 y = A sin(Bx + C) + D 常見誤判辨析",
              compareTable: {
                headers: ["觀念項目", "正確觀念", "常見錯誤迷思"],
                rows: [
                  ["週期計算", "T = 2π / |B|，B 越大週期越短", "誤以為週期等於 2π · |B| 或忘記除以 |B|"],
                  ["振幅與最大值", "振幅為 |A|；最大值為 |A| + D（即使 A < 0）", "當 A = −3、D = 4 時誤把 −3 + 4 = 1 當成最大值"],
                  ["水平相移量", "先提出 B 得 B(x + C/B)，向左平移 C/B", "誤把常數 C 直接當成水平平移量，未先除以 B"]
                ]
              },
              trapAlert:
                "處理 y = A sin(Bx + C) + D 的左右平移時，務必先將 B 提出括號寫成 A sin(B(x + C/B)) + D，才不會漏除 B！"
            },
            {
              title: "正餘弦疊合之全域極值 vs 限制區間極值",
              compareTable: {
                headers: ["題目條件", "極值求法", "易錯點警示"],
                rows: [
                  ["x 為任意實數", "值域直接為 [−√(a²+b²), √(a²+b²)]", "誤將 a + b 當成最大值（忘記 sin 與 cos 不能同時為 1）"],
                  ["x 有範圍限制（如 0 ≤ x ≤ π/2）", "先求新角 u = x + φ 的區間，再畫單位圓判讀 sin u 極值", "僅代入兩端點而漏掉區間內部波峰 u = π/2"]
                ]
              },
              trapAlert:
                "疊合完成後看到限定區間，切記把區間同步平移加上輔助角 φ，並檢驗 π/2（波峰）或 3π/2（波谷）是否落入區間內！"
            }
          ],
          questions: [
            {
              id: "m2-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "已知一扇形的半徑 r = 6 公分，圓心角 θ = 2π/3 弧度，則該扇形的弧長 s 與面積 A 分別為何？",
              options: [
                { label: "A", text: "弧長 4π 公分，面積 12π 平方公分" },
                { label: "B", text: "弧長 4π 公分，面積 24π 平方公分" },
                { label: "C", text: "弧長 2π 公分，面積 6π 平方公分" },
                { label: "D", text: "弧長 8π 公分，面積 24π 平方公分" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：弧長公式 s = rθ = 6 × (2π/3) = 4π（公分）。",
                  "步驟 2：扇形面積公式 A = (1/2)r²θ = (1/2) × 6² × (2π/3) = 18 × (2π/3) = 12π（平方公分），亦可用 (1/2)rs = (1/2) × 6 × 4π = 12π 驗算。"
                ],
                conceptBasis: "弧度制扇形公式：s = rθ，A = (1/2)r²θ = (1/2)rs。",
                optionAnalysis: {
                  A: "正確原因：弧長 6×(2π/3)=4π、面積 (1/2)×36×(2π/3)=12π 皆精確無誤。",
                  B: "錯誤原因：計算扇形面積時忘記乘以係數 1/2，誤算成 r²θ = 24π。",
                  C: "錯誤原因：誤把弧長公式多乘了 1/2 得 2π，連帶導致面積減半。",
                  D: "錯誤原因：誤將圓心角 2π/3 當成 4π/3 計算，使弧長與面積雙雙加倍。"
                }
              }
            },
            {
              id: "m2-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "關於函數 f(x) = −3 sin(2x − π/3) + 4，其最小正週期 T 與最大值 M 分別為何？",
              options: [
                { label: "A", text: "T = 2π，M = 7" },
                { label: "B", text: "T = π，M = 7" },
                { label: "C", text: "T = π，M = 1" },
                { label: "D", text: "T = 4π，M = 7" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：由 x 的係數 B = 2，得最小正週期 T = 2π / |2| = π。",
                  "步驟 2：因 −1 ≤ sin(2x − π/3) ≤ 1，乘以 −3 後得 −3 ≤ −3 sin(2x − π/3) ≤ 3。",
                  "步驟 3：兩側加 4 得 1 ≤ f(x) ≤ 7，故最大值 M = |−3| + 4 = 7（當 sin 值為 −1 時取得）。"
                ],
                conceptBasis: "y = A sin(Bx + C) + D 之週期為 2π/|B|，最大值為 |A| + D。",
                optionAnalysis: {
                  A: "錯誤原因：忘記將基本週期 2π 除以 |B| = 2。",
                  B: "正確原因：週期為 2π/2 = π，且當 sin 項取 −1 時 f(x) 達最大值 3 + 4 = 7。",
                  C: "錯誤原因：誤把 A + D = −3 + 4 = 1 當成最大值，忽略振幅應取絕對值 |−3| = 3（1 實為最小值）。",
                  D: "錯誤原因：誤將週期公式算成 2π × |B| = 4π，伸縮方向相反。"
                }
              }
            },
            {
              id: "m2-1-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "利用三角函數的和角公式，求 sin 75° 的精確值為何？",
              options: [
                { label: "A", text: "(√6 − √2) / 4" },
                { label: "B", text: "(√3 + 1) / 2" },
                { label: "C", text: "(√6 + √2) / 4" },
                { label: "D", text: "(√6 + √2) / 2" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：將 75° 拆解為兩個特殊角之和：75° = 45° + 30°。",
                  "步驟 2：套用正弦和角公式 sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°。",
                  "步驟 3：代入數值：(√2/2)(√3/2) + (√2/2)(1/2) = √6/4 + √2/4 = (√6 + √2)/4。"
                ],
                conceptBasis: "正弦和角公式：sin(α + β) = sin α cos β + cos α sin β。",
                optionAnalysis: {
                  A: "錯誤原因：中間誤寫成減號，(√6 − √2)/4 實為 sin 15°（或 cos 75°）之值。",
                  B: "錯誤原因：誤將 sin(45°+30°) 直接分配展開成 sin 45° + sin 30° 或漏乘 √2/2。",
                  C: "正確原因：依正弦和角公式展開合併恰得 (√6 + √2)/4 ≈ 0.966。",
                  D: "錯誤原因：兩分數相乘 (√2/2)(√3/2) 時分母誤保持為 2 而非 2×2 = 4。"
                }
              }
            },
            {
              id: "m2-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測標準",
              stem: "已知 θ 為第二象限角且 sin θ = 3/5，則 cos 2θ 與 sin 2θ 之值分別為何？",
              options: [
                { label: "A", text: "cos 2θ = 7/25，sin 2θ = 24/25" },
                { label: "B", text: "cos 2θ = −7/25，sin 2θ = −24/25" },
                { label: "C", text: "cos 2θ = −7/25，sin 2θ = 24/25" },
                { label: "D", text: "cos 2θ = 7/25，sin 2θ = −24/25" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：因 θ 為第二象限角，故 cos θ < 0，得 cos θ = −√(1 − (3/5)²) = −4/5。",
                  "步驟 2：套用餘弦二倍角公式：cos 2θ = 1 − 2 sin²θ = 1 − 2(9/25) = 7/25。",
                  "步驟 3：套用正弦二倍角公式：sin 2θ = 2 sin θ cos θ = 2(3/5)(−4/5) = −24/25。"
                ],
                conceptBasis: "象限符號判定與二倍角公式：cos 2θ = 1 − 2 sin²θ，sin 2θ = 2 sin θ cos θ。",
                optionAnalysis: {
                  A: "錯誤原因：忽略 θ 在第二象限（cos θ < 0），誤取 cos θ = +4/5 導致 sin 2θ 符號錯誤。",
                  B: "錯誤原因：將餘弦二倍角公式背反成 sin²θ − cos²θ = −7/25。",
                  C: "錯誤原因：餘弦二倍角符號寫反且忽略第二象限 cos θ 為負。",
                  D: "正確原因：cos 2θ = 1 − 18/25 = 7/25，sin 2θ = 2(3/5)(−4/5) = −24/25。"
                }
              }
            },
            {
              id: "m2-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考",
              stem: "求函數 f(x) = √3 sin x + cos x 在區間 0 ≤ x ≤ π/2 內的最小值與最大值分別為何？",
              options: [
                { label: "A", text: "最小值 1，最大值 2" },
                { label: "B", text: "最小值 −2，最大值 2" },
                { label: "C", text: "最小值 √3，最大值 2" },
                { label: "D", text: "最小值 1，最大值 √3" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：提取係數 R = √((√3)² + 1²) = 2，疊合得 f(x) = 2((√3/2)sin x + (1/2)cos x) = 2 sin(x + π/6)。",
                  "步驟 2：因 0 ≤ x ≤ π/2，令 u = x + π/6，則 π/6 ≤ u ≤ 2π/3。",
                  "步驟 3：在 [π/6, 2π/3] 上，sin u 於 u = π/2 達最大值 1，於 u = π/6 達最小值 1/2（注意 sin(2π/3) = √3/2 > 1/2）。",
                  "步驟 4：乘回振幅 2 得最小值 2×(1/2) = 1，最大值 2×1 = 2。"
                ],
                conceptBasis: "正餘弦疊合配合區間平移與單位圓判讀極值。",
                optionAnalysis: {
                  A: "正確原因：u ∈ [π/6, 2π/3] 涵蓋波峰 π/2（最大值 2），左端點 π/6 得最小值 1。",
                  B: "錯誤原因：忽略題目限制 0 ≤ x ≤ π/2，直接填寫全域值域 [−2, 2]。",
                  C: "錯誤原因：誤以為右端點 u = 2π/3（值為 √3）比左端點 u = π/6（值為 1）更小。",
                  D: "錯誤原因：僅代入端點 x = 0（得 1）與 x = π/2（得 √3），漏檢內部波峰 x = π/3（得 2）。"
                }
              }
            },
            {
              id: "m2-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某遊樂園摩天輪直徑 40 公尺，最低點離地 4 公尺，逆時針等速轉一圈需 12 分鐘。若乘客於 t = 0 時從最低點上車，其離地高度可表為 h(t) = A cos(ωt) + D，則搭乘 4 分鐘後離地高度為多少公尺？",
              options: [
                { label: "A", text: "24 公尺" },
                { label: "B", text: "34 公尺" },
                { label: "C", text: "14 公尺" },
                { label: "D", text: "44 公尺" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：直徑 40 公尺 ⇒ 半徑 20 公尺；最低點離地 4 公尺 ⇒ 輪心高度 D = 4 + 20 = 24 公尺。",
                  "步驟 2：週期 T = 12 分鐘 ⇒ 角頻率 ω = 2π/12 = π/6。又 t = 0 在最低點（h(0) = 4），故 A = −20，得 h(t) = −20 cos((π/6)t) + 24。",
                  "步驟 3：代入 t = 4：h(4) = −20 cos(2π/3) + 24 = −20(−1/2) + 24 = 10 + 24 = 34（公尺）。"
                ],
                conceptBasis: "週期性自然／生活現象之餘弦函數建模 h(t) = −r cos((2π/T)t) + D。",
                optionAnalysis: {
                  A: "錯誤原因：誤將 4 分鐘當作四分之一圈（應為 3 分鐘才到輪心高度 24 公尺）。",
                  B: "正確原因：4 分鐘為 1/3 圈（120°），cos 120° = −1/2，高度為 24 + 10 = 34 公尺。",
                  C: "錯誤原因：將 cos(2π/3) 誤算為 +1/2，得到 −20(1/2) + 24 = 14（此為搭乘 2 分鐘時的高度）。",
                  D: "錯誤原因：44 公尺為最高點高度（需搭乘半圈 6 分鐘）。"
                }
              }
            },
            {
              id: "m2-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測進階",
              stem: "設 x 為任意實數，求函數 y = 2 sin²x + 2√3 sin x cos x + 1 的最大值為何？",
              options: [
                { label: "A", text: "3" },
                { label: "B", text: "2 + √3" },
                { label: "C", text: "4" },
                { label: "D", text: "5" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：運用二倍角降次公式：2 sin²x = 1 − cos 2x，且 2√3 sin x cos x = √3 sin 2x。",
                  "步驟 2：代入原式整理：y = (1 − cos 2x) + √3 sin 2x + 1 = √3 sin 2x − cos 2x + 2。",
                  "步驟 3：對 2x 進行疊合：√3 sin 2x − cos 2x = 2 sin(2x − π/6)，故 y = 2 sin(2x − π/6) + 2。",
                  "步驟 4：因 sin 值最大為 1，故 y 的最大值為 2 + 2 = 4。"
                ],
                conceptBasis: "二次齊次三角式先以二倍角降次為一次式，再以正餘弦疊合求極值。",
                optionAnalysis: {
                  A: "錯誤原因：降次展開後遺漏原本的常數項 +1（只算成 2 + 1 = 3）。",
                  B: "錯誤原因：未降次疊合，誤以為 sin x = 1 時（得 3）或 sin x = cos x = √2/2 時（得 2 + √3）即為最大值。",
                  C: "正確原因：化簡為 2 sin(2x − π/6) + 2，最大值確為 2 + 2 = 4。",
                  D: "錯誤原因：將 2 sin²x 誤寫成 2 − cos 2x，使常數項多出 1 而誤得 5。"
                }
              }
            },
            {
              id: "m2-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 競賽／分科延伸",
              stem: "[超綱延伸] 運用倍角公式連鎖化簡（或歐拉公式），求連乘積 cos 20° · cos 40° · cos 80° 之精確值為何？",
              options: [
                { label: "A", text: "1/4" },
                { label: "B", text: "√3 / 8" },
                { label: "C", text: "1/2" },
                { label: "D", text: "1/8" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：設 P = cos 20° cos 40° cos 80°，兩邊同乘 8 sin 20°（構造 2 sin θ cos θ = sin 2θ 連鎖反應）。",
                  "步驟 2：8 sin 20° P = 4(2 sin 20° cos 20°) cos 40° cos 80° = 4 sin 40° cos 40° cos 80° = 2 sin 80° cos 80° = sin 160°。",
                  "步驟 3：因補角性質 sin 160° = sin(180° − 20°) = sin 20°，故 8 sin 20° P = sin 20°，兩邊同除 8 sin 20° 得 P = 1/8。"
                ],
                conceptBasis: "二倍角連鎖對消技巧（Telescoping Product）與補角關係 sin(180° − θ) = sin θ。",
                optionAnalysis: {
                  A: "錯誤原因：連續套用三次正弦二倍角公式應提出 2³ = 8，誤寫成 2² = 4。",
                  B: "錯誤原因：將本題與 sin 20° sin 40° sin 80° = √3/8 的結果混淆。",
                  C: "錯誤原因：誤用算術平均角 cos((20°+40°+80°)/3) 近似或誤認等於 cos 60°。",
                  D: "正確原因：經三次二倍角倍乘化為 sin 160° / (8 sin 20°) = 1/8。"
                }
              }
            }
          ]
        },
        {
          id: "m2-1-u2",
          gradeId: "m2",
          gradeLabel: "高二",
          semesterId: "m2-1",
          semesterLabel: "二上",
          bookLabel: "數學 3A／3B",
          track: "數A・含數B",
          code: "Ch2",
          title: "指數與對數函數",
          subtitle: "指對數圖形與反函數對稱、對數律與換底、指對數方程與不等式、成長衰減素養",
          examTags: ["學測必考", "反函數對稱", "半衰期與對數尺度"],
          summary:
            "理解指數函數與對數函數的單調性、漸近線與對稱於 y = x 的反函數幾何關係，精熟換底公式、指對數方程增根檢驗與不等式變號規則，並應用於地震規模、分貝與半衰期素養題。",
          lessons: {
            basic: {
              focus: "認識指數函數與對數函數的圖形特徵、底數 a > 1 與 0 < a < 1 的單調性差異及反函數對稱。",
              keyPoints: [
                {
                  heading: "指數函數 y = aˣ 的圖形與單調性",
                  content:
                    "對底數 a > 0 且 a ≠ 1，指數函數 y = aˣ 恆大於 0，必通過定點 (0, 1)，且以 x 軸（y = 0）為水平漸近線。當 a > 1 時嚴格遞增；當 0 < a < 1 時嚴格遞減，且 y = aˣ 與 y = (1/a)ˣ 對稱於 y 軸。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>y</mi><mo>=</mo><msup><mi>a</mi><mi>x</mi></msup><mo>&gt;</mo><mn>0</mn><mo>,</mo><mspace width="0.8em"/><msup><mi>a</mi><mn>0</mn></msup><mo>=</mo><mn>1</mn><mo>;</mo><mspace width="0.8em"/><mn>0</mn><mo>&lt;</mo><mi>a</mi><mo>&lt;</mo><mn>1</mn><mo>&#x21D2;</mo><msup><mi>a</mi><msub><mi>x</mi><mn>1</mn></msub></msup><mo>&gt;</mo><msup><mi>a</mi><msub><mi>x</mi><mn>2</mn></msub></msup><mo>&#x21D4;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>&lt;</mo><msub><mi>x</mi><mn>2</mn></msub></mrow></math>`,
                  svgCaption: "y = 2ˣ（遞增）與 y = (1/2)ˣ（遞減）皆過 (0, 1)，且對稱於 y 軸",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="指數函數遞增與遞減圖形對照" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u2-s1-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="38" width="440" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="60" y1="195" x2="424" y2="195" stroke="#475569" stroke-width="1.6" marker-end="url(#m2u2-s1-axis)"/><line x1="240" y1="212" x2="240" y2="48" stroke="#475569" stroke-width="1.6" marker-end="url(#m2u2-s1-axis)"/><polyline points="96,190.1 108,189.3 120,188.5 132,187.5 144,186.4 156,185.1 168,183.7 180,182 192,180.1 204,177.8 216,175.3 228,172.4 240,169 252,165.1 264,160.7 276,155.6 288,149.7 300,143 312,135.3 324,126.4 336,116.2 348,104.5 360,91 372,75.5 384,57.8" fill="none" stroke="#2563eb" stroke-width="2.6"/><polyline points="96,57.8 108,75.5 120,91 132,104.5 144,116.2 156,126.4 168,135.3 180,143 192,149.7 204,155.6 216,160.7 228,165.1 240,169 252,172.4 264,175.3 276,177.8 288,180.1 300,182 312,183.7 324,185.1 336,186.4 348,187.5 360,188.5 372,189.3 384,190.1" fill="none" stroke="#dc2626" stroke-width="2.6"/><circle cx="240" cy="169" r="4" fill="#059669"/><circle cx="300" cy="143" r="3.2" fill="#2563eb"/><circle cx="180" cy="143" r="3.2" fill="#dc2626"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">指數函數 y = aˣ（a &gt; 1 遞增 vs 0 &lt; a &lt; 1 遞減）</text><text x="434" y="199" text-anchor="start" font-size="11" font-weight="700" fill="#475569">x</text><text x="252" y="58" text-anchor="start" font-size="11" font-weight="700" fill="#475569">y</text><text x="390" y="72" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">y = 2ˣ</text><text x="390" y="94" text-anchor="start" font-size="10" fill="#2563eb">(a &gt; 1 遞增)</text><text x="90" y="72" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">y = (½)ˣ</text><text x="90" y="94" text-anchor="end" font-size="10" fill="#dc2626">(0&lt;a&lt;1 遞減)</text><text x="240" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">定點 (0, 1)</text><text x="312" y="148" text-anchor="start" font-size="10" fill="#2563eb">(1, 2)</text><text x="168" y="148" text-anchor="end" font-size="10" fill="#dc2626">(−1, 2)</text><text x="330" y="214" text-anchor="middle" font-size="10" fill="#64748b">漸近線 y = 0（恆不碰觸 x 軸）</text></g></svg>`
                },
                {
                  heading: "指對數反函數與直線 y = x 對稱",
                  content:
                    "對數函數 y = logₐ x 是指數函數 y = aˣ 的反函數（x = aʸ ⇔ y = logₐ x，其中真數 x > 0）。兩者圖形對稱於直線 y = x：若點 (p, q) 在 y = aˣ 上，則點 (q, p) 必在 y = logₐ x 上；(0, 1) 對應 (1, 0)，水平漸近線 y = 0 對應鉛直漸近線 x = 0。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>y</mi><mo>=</mo><msub><mi>log</mi><mi>a</mi></msub><mi>x</mi><mo>&#x21D4;</mo><mi>x</mi><mo>=</mo><msup><mi>a</mi><mi>y</mi></msup><mspace width="0.8em"/><mtext>（</mtext><mi>a</mi><mo>&gt;</mo><mn>0</mn><mo>,</mo><mspace width="0.3em"/><mi>a</mi><mo>&#x2260;</mo><mn>1</mn><mo>,</mo><mspace width="0.3em"/><mi>x</mi><mo>&gt;</mo><mn>0</mn><mtext>）</mtext></mrow></math>`,
                  svgCaption: "y = 2ˣ 與 y = log₂ x 互為反函數，圖形與對應點均對稱於 y = x",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="指數函數與對數函數對稱於y=x圖解" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u2-s2-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="38" width="276" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="306" y="38" width="156" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="60" y1="175" x2="282" y2="175" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u2-s2-axis)"/><line x1="150" y1="216" x2="150" y2="48" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u2-s2-axis)"/><line x1="108" y1="217" x2="274" y2="51" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4"/><polyline points="88.4,168.9 94,168 99.6,167 105.2,165.8 110.8,164.4 116.4,162.8 122,161 127.6,158.9 133.2,156.5 138.8,153.8 144.4,150.6 150,147 155.6,142.8 161.2,138.1 166.8,132.6 172.4,126.2 178,119 183.6,110.7 189.2,101.1 194.8,90.1 200.4,77.5 206,63 211.6,46.3" fill="none" stroke="#2563eb" stroke-width="2.5"/><polyline points="161.2,212 166.8,195.6 172.4,184 178,175 183.6,167.6 189.2,161.4 194.8,156 200.4,151.3 206,147 211.6,143.1 217.2,139.6 222.8,136.4 228.4,133.4 234,130.6 239.6,128 245.2,125.6 250.8,123.3 256.4,121.1 262,119 267.6,117 273.2,115.1" fill="none" stroke="#059669" stroke-width="2.5"/><line x1="178" y1="119" x2="206" y2="147" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/><circle cx="150" cy="147" r="3.5" fill="#2563eb"/><circle cx="178" cy="175" r="3.5" fill="#059669"/><circle cx="178" cy="119" r="3.8" fill="#2563eb"/><circle cx="206" cy="147" r="3.8" fill="#059669"/><rect x="318" y="56" width="132" height="50" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/><rect x="318" y="118" width="132" height="50" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/><rect x="318" y="180" width="132" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">反函數對稱：y = 2ˣ 與 y = log₂ x 對稱於 y = x</text><text x="278" y="64" text-anchor="end" font-size="10" font-weight="700" fill="#64748b">y = x</text><text x="196" y="62" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">y = 2ˣ</text><text x="252" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">y = log₂ x</text><text x="142" y="143" text-anchor="end" font-size="10" fill="#2563eb">(0,1)</text><text x="172" y="114" text-anchor="end" font-size="10" font-weight="700" fill="#2563eb">(1,2)</text><text x="214" y="158" text-anchor="start" font-size="10" font-weight="700" fill="#059669">(2,1)</text><text x="192" y="191" text-anchor="middle" font-size="10" fill="#059669">(1,0)</text><text x="384" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">指數 y = 2ˣ</text><text x="384" y="96" text-anchor="middle" font-size="10" fill="#1e40af">定義域 ℝ，值域 y &gt; 0</text><text x="384" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">對數 y = log₂ x</text><text x="384" y="158" text-anchor="middle" font-size="10" fill="#065f46">定義域 x &gt; 0，值域 ℝ</text><text x="384" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">x、y 坐標互換對稱</text></g></svg>`
                }
              ],
              quickCheck:
                "看到指對數不等式，先檢查底數是否小於 1（小於 1 必反轉不等號）；解對數方程或不等式，第一步必寫「真數 > 0」防止增根！"
            },
            standard: {
              focus: "精通對數運算律、換底公式、換元法解指數方程，以及真數定義域檢核。",
              keyPoints: [
                {
                  heading: "對數運算律與換底公式",
                  content:
                    "對數將「乘除化加減、次方提係數」，核心運算包含 logₐ(MN) = logₐM + logₐN、logₐ(M/N) = logₐM − logₐN、logₐ(Mᵏ) = k logₐM。跨底數運算時，一律以換底公式轉為同底相消。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>log</mi><mi>a</mi></msub><mi>b</mi><mo>=</mo><mfrac><mrow><msub><mi>log</mi><mi>c</mi></msub><mi>b</mi></mrow><mrow><msub><mi>log</mi><mi>c</mi></msub><mi>a</mi></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mi>log</mi><msup><mi>a</mi><mi>m</mi></msup></msub><msup><mi>b</mi><mi>n</mi></msup><mo>=</mo><mfrac><mi>n</mi><mi>m</mi></mfrac><msub><mi>log</mi><mi>a</mi></msub><mi>b</mi><mo>,</mo><mspace width="0.8em"/><msub><mi>log</mi><mi>a</mi></msub><mi>b</mi><mo>&#x22C5;</mo><msub><mi>log</mi><mi>b</mi></msub><mi>c</mi><mo>=</mo><msub><mi>log</mi><mi>a</mi></msub><mi>c</mi></mrow></math>`,
                  svgCaption: "對數換底連鎖消去與方程式解的標準檢查流程（底數、真數與換元）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="對數換底與方程式求解檢核流程圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u2-s3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#4f46e5"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="44" width="440" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="34" y="60" width="118" height="40" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="182" y="60" width="136" height="40" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/><rect x="348" y="60" width="98" height="40" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><line x1="152" y1="80" x2="178" y2="80" stroke="#4f46e5" stroke-width="2" marker-end="url(#m2u2-s3-arr)"/><line x1="318" y1="80" x2="344" y2="80" stroke="#4f46e5" stroke-width="2" marker-end="url(#m2u2-s3-arr)"/><rect x="20" y="132" width="212" height="90" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.3"/><rect x="248" y="132" width="212" height="90" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">換底連鎖法則與指對數方程防呆檢核</text><text x="93" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">log₂ 9 · log₃ 8</text><text x="250" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">(2log3/log2)·(3log2/log3)</text><text x="397" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">= 2 × 3 = 6</text><text x="126" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">指數換元：令 t = aˣ</text><text x="126" y="178" text-anchor="middle" font-size="11" fill="#92400e">必附帶條件 t &gt; 0</text><text x="126" y="198" text-anchor="middle" font-size="11" fill="#92400e">解出 t 後再還原 x = logₐ t</text><text x="354" y="156" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">對數方程：必驗增根！</text><text x="354" y="178" text-anchor="middle" font-size="11" fill="#991b1b">每個原式真數皆須 &gt; 0</text><text x="354" y="198" text-anchor="middle" font-size="11" fill="#991b1b">合併對數前先鎖定定義域</text></g></svg>`
                },
                {
                  heading: "常用對數之首數、尾數與科學記號",
                  content:
                    "任一正數 N 可寫為科學記號 a × 10ⁿ（1 ≤ a < 10，n ∈ ℤ），取常用對數得 log₁₀ N = n + log₁₀ a。整數部分 n 稱為首數（n ≥ 0 時 N 為 n + 1 位數；n < 0 時小數點後第 |n| 位始出現非零數字），0 ≤ log₁₀ a < 1 稱為尾數，決定最高位數字。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>log</mi><mn>10</mn></msub><mi>N</mi><mo>=</mo><mi>n</mi><mo>+</mo><mi>&#x03B1;</mi><mspace width="0.8em"/><mtext>（</mtext><mi>n</mi><mo>&#x2208;</mo><mi>&#x2124;</mi><mo>,</mo><mspace width="0.4em"/><mn>0</mn><mo>&#x2264;</mo><mi>&#x03B1;</mi><mo>&lt;</mo><mn>1</mn><mtext>）</mtext></mrow></math>`
                }
              ],
              examTrend:
                "近年學測高度著重「對數表查值估算、碳-14 半衰期定年、地震規模能量倍數（Δlog E = 1.5 ΔM）、酸鹼值 pH 與聲音分貝 dB」等跨科素養題。"
            },
            advanced: {
              focus: "將指數成長衰減模型與對數尺度線性化應用於跨學科分析，並延伸自然常數 e 與自然對數 ln。",
              keyPoints: [
                {
                  heading: "指數衰減（半衰期）與複利成長建模",
                  content:
                    "放射性元素經過 t 年後的殘留量滿足 M(t) = M₀(1/2)^(t/T)，其中 T 為半衰期；複利投資本利和則滿足 A(t) = P(1 + r)ᵗ。兩者取對數後皆可將未知數 t 從指數位置拉下來求解。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>M</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>M</mi><mn>0</mn></msub><msup><mrow><mo>(</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>)</mo></mrow><mrow><mi>t</mi><mo>/</mo><mi>T</mi></mrow></msup><mo>,</mo><mspace width="0.8em"/><mi>A</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>P</mi><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mi>r</mi><mo>)</mo></mrow><mi>t</mi></msup></mrow></math>`,
                  isExtended: false,
                  svgCaption: "左：半衰期指數衰減（每經 T 減半）；右：複利指數成長（後期呈爆發斜率）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="放射性半衰期衰減與複利成長曲線對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u2-s4-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="214" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="248" y="40" width="214" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="48" y1="195" x2="220" y2="195" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u2-s4-axis)"/><line x1="56" y1="204" x2="56" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u2-s4-axis)"/><polyline points="56,75 61.5,85 67,94.1 72.5,102.5 78,110.1 83.5,117.2 89,123.6 94.5,129.6 100,135 105.5,140 111,144.5 116.5,148.7 122,152.6 127.5,156.1 133,159.3 138.5,162.3 144,165 149.5,167.5 155,169.8 160.5,171.9 166,173.8 171.5,175.5 177,177.2 182.5,178.6 188,180 193.5,181.2 199,182.4 204.5,183.4 210,184.4" fill="none" stroke="#dc2626" stroke-width="2.5"/><circle cx="56" cy="75" r="3.2" fill="#dc2626"/><circle cx="100" cy="135" r="3.2" fill="#dc2626"/><circle cx="144" cy="165" r="3.2" fill="#dc2626"/><circle cx="188" cy="180" r="3.2" fill="#dc2626"/><line x1="268" y1="195" x2="448" y2="195" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u2-s4-axis)"/><line x1="276" y1="204" x2="276" y2="62" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u2-s4-axis)"/><line x1="276" y1="171" x2="436" y2="128" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/><polyline points="276,171 282.7,169.4 289.3,167.6 296,165.8 302.7,163.8 309.3,161.7 316,159.5 322.7,157.1 329.3,154.5 336,151.8 342.7,148.9 349.3,145.8 356,142.4 362.7,138.9 369.3,135.1 376,131 382.7,126.7 389.3,122.1 396,117.2 402.7,111.9 409.3,106.3 416,100.3 422.7,94 429.3,87.1 436,79.9" fill="none" stroke="#059669" stroke-width="2.5"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">指對數科學建模：放射性半衰期與複利成長</text><text x="125" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">放射性衰減 M = M₀(½)^(t/T)</text><text x="64" y="80" text-anchor="start" font-size="10" fill="#dc2626">100%</text><text x="106" y="132" text-anchor="start" font-size="10" fill="#dc2626">50%</text><text x="150" y="160" text-anchor="start" font-size="10" fill="#dc2626">25%</text><text x="100" y="212" text-anchor="middle" font-size="10" fill="#475569">T</text><text x="144" y="212" text-anchor="middle" font-size="10" fill="#475569">2T</text><text x="188" y="212" text-anchor="middle" font-size="10" fill="#475569">3T</text><text x="355" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">複利成長 vs 單利線性</text><text x="394" y="86" text-anchor="end" font-size="10" font-weight="700" fill="#059669">複利 P(1+r)ᵗ</text><text x="418" y="144" text-anchor="end" font-size="10" fill="#64748b">單利 P(1+rt)</text><text x="358" y="212" text-anchor="middle" font-size="10" fill="#475569">時間 t（年）</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "自然常數 e、連續複利與半對數坐標線性化",
                  content:
                    "當複利計息次數 n 趨近無窮大時，(1 + 1/n)ⁿ 收斂於自然常數 e ≈ 2.71828，連續複利公式為 A(t) = Pe^(rt)，其翻倍時間 t = (ln 2)/r ≈ 0.693/r（金融 70 法則）。在實驗科學中，將指數數據取對數繪於「半對數坐標紙」即化為直線。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>e</mi><mo>=</mo><munder><mi>lim</mi><mrow><mi>n</mi><mo>&#x2192;</mo><mo>&#x221E;</mo></mrow></munder><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo>)</mo></mrow><mi>n</mi></msup><mo>&#x2248;</mo><mn>2.718</mn><mo>,</mo><mspace width="0.8em"/><mi>A</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>=</mo><mi>P</mi><msup><mi>e</mi><mrow><mi>r</mi><mi>t</mi></mrow></msup><mo>&#x21D2;</mo><msub><mi>t</mi><mrow><mn>2</mn><mo>&#x00D7;</mo></mrow></msub><mo>=</mo><mfrac><mrow><mi>ln</mi><mn>2</mn></mrow><mi>r</mi></mfrac></mrow></math>`,
                  svgCaption: "將指數曲線 y = P·e^(rt) 縱軸取自然對數後，轉化為斜率 r 的直線 ln y = ln P + rt",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="半對數坐標線性化與連續複利示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u2-s5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="42" width="192" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="270" y="42" width="192" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="42" y1="192" x2="196" y2="192" stroke="#475569" stroke-width="1.4"/><line x1="48" y1="200" x2="48" y2="70" stroke="#475569" stroke-width="1.4"/><path d="M 48 180 Q 128 172 184 82" fill="none" stroke="#2563eb" stroke-width="2.6"/><line x1="216" y1="132" x2="262" y2="132" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#m2u2-s5-arr)"/><line x1="294" y1="192" x2="448" y2="192" stroke="#475569" stroke-width="1.4"/><line x1="300" y1="200" x2="300" y2="70" stroke="#475569" stroke-width="1.4"/><line x1="300" y1="176" x2="436" y2="86" stroke="#7c3aed" stroke-width="2.6"/><circle cx="300" cy="176" r="3.5" fill="#7c3aed"/><circle cx="402" cy="108.5" r="3.5" fill="#7c3aed"/><g class="svg-anno"><text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 自然常數 e 與半對數坐標線性化</text><text x="114" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">原始指數：y = P·e^(rt)</text><text x="122" y="210" text-anchor="middle" font-size="10" fill="#475569">時間 t</text><text x="132" y="138" text-anchor="end" font-size="10" font-weight="700" fill="#2563eb">指數彎曲成長</text><text x="240" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">取 ln</text><text x="366" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">半對數：ln y = ln P + rt</text><text x="368" y="154" text-anchor="start" font-size="10" font-weight="700" fill="#7c3aed">斜率 = r</text><text x="314" y="186" text-anchor="start" font-size="10" fill="#475569">ln P</text><text x="372" y="210" text-anchor="middle" font-size="10" fill="#475569">翻倍時間 t = ln2 / r</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "對數運算律真假公式大對決",
              compareTable: {
                headers: ["正確對數律", "常見錯誤寫法（絕對禁止！）", "反例快速檢驗"],
                rows: [
                  ["log(M · N) = log M + log N", "log(M + N) = log M + log N", "試 M=1, N=1：log₂(1+1) = 1 ≠ log₂1 + log₂1 = 0"],
                  ["log(M / N) = log M − log N", "(log M) / (log N) = log M − log N", "(log₂8)/(log₂2) = 3/1 = 3 ≠ 3 − 1 = 2"],
                  ["log(Mᵏ) = k · log M", "(log M)ᵏ = k · log M", "(log₂4)³ = 2³ = 8 ≠ 3 · log₂4 = 6"]
                ]
              },
              trapAlert:
                "對數是把「真數內部的乘除」拆成「對數外部的加減」；一旦加減已經在真數裡面（log(x+y)）或乘除在對數外面（log x · log y），就無法直接拆分！"
            },
            {
              title: "底數大於 1 vs 底數介於 0 與 1 之不等式方向",
              compareTable: {
                headers: ["底數範圍", "單調性", "不等式轉換規則"],
                rows: [
                  ["a > 1（如 2, 10, e）", "嚴格遞增", "aᶠ⁽ˣ⁾ > aᵍ⁽ˣ⁾ ⇔ f(x) > g(x)（方向不變）"],
                  ["0 < a < 1（如 1/2, 0.1）", "嚴格遞減", "aᶠ⁽ˣ⁾ > aᵍ⁽ˣ⁾ ⇔ f(x) < g(x)（不等號必須反轉！）"]
                ]
              },
              trapAlert:
                "解對數不等式 log_{1/2}(x − 1) > −2 時，除了把不等號反轉成 x − 1 < 4，還必須補上「真數 x − 1 > 0」，故正解是 1 < x < 5 而非 x < 5！"
            }
          ],
          questions: [
            {
              id: "m2-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "已知函數 f(x) = 3ˣ 的圖形與 g(x) = log₃ x 的圖形對稱於直線 L，且點 P(2, 9) 在 y = f(x) 上，則直線 L 的方程式與 P 的對稱點 Q 坐標為何？",
              options: [
                { label: "A", text: "L：y = −x，Q(−9, −2)" },
                { label: "B", text: "L：y = x，Q(9, 2)" },
                { label: "C", text: "L：x = 0，Q(−2, 9)" },
                { label: "D", text: "L：y = x，Q(2, 1/9)" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：同底的指數函數 y = 3ˣ 與對數函數 y = log₃ x 互為反函數，其圖形必對稱於直線 y = x。",
                  "步驟 2：點 (2, 9) 對直線 y = x 的對稱點為坐標互換之 Q(9, 2)，驗算 g(9) = log₃ 9 = 2，確在圖形上。"
                ],
                conceptBasis: "反函數幾何性質：y = aˣ 與 y = logₐ x 對稱於 y = x，點 (p, q) ↔ (q, p)。",
                optionAnalysis: {
                  A: "錯誤原因：誤將反函數對稱軸記為 y = −x，且 g(x) 真數不可為負值 −9。",
                  B: "正確原因：對稱軸為 y = x，將 (2, 9) 的 x、y 互換即得 Q(9, 2)。",
                  C: "錯誤原因：對稱於 y 軸（x = 0）是 y = 3ˣ 與 y = (1/3)ˣ 之間的關係，非指數與對數之間。",
                  D: "錯誤原因：誤將反函數當成倒數函數 1/f(x)。"
                }
              }
            },
            {
              id: "m2-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "計算對數式 log₂ 9 · log₃ 8 + log₄ 2 之值為何？",
              options: [
                { label: "A", text: "13/2" },
                { label: "B", text: "8" },
                { label: "C", text: "11/2" },
                { label: "D", text: "7" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：對第一項運用換底公式：log₂ 9 · log₃ 8 = (log 3² / log 2) · (log 2³ / log 3) = (2 log 3 / log 2) · (3 log 2 / log 3) = 2 × 3 = 6。",
                  "步驟 2：對第二項改寫底數：log₄ 2 = log_{2²} 2¹ = 1/2。",
                  "步驟 3：兩項相加得 6 + 1/2 = 13/2。"
                ],
                conceptBasis: "換底公式 logₐb = (log b)/(log a) 與底數次方規則 log_{aᵐ} bⁿ = (n/m) logₐb。",
                optionAnalysis: {
                  A: "正確原因：第一項為 6，第二項為 1/2，總和為 13/2。",
                  B: "錯誤原因：將 log₄ 2 誤算成 2（與 log₂ 4 = 2 混淆），得 6 + 2 = 8。",
                  C: "錯誤原因：將第一項次方係數誤作相加 2 + 3 = 5，算出 5 + 1/2 = 11/2。",
                  D: "錯誤原因：誤將 log₄ 2 算成 1，得 6 + 1 = 7。"
                }
              }
            },
            {
              id: "m2-1-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "解指數不等式 (1/2)^(2x − 1) > 1/8，則實數 x 的解範圍為何？",
              options: [
                { label: "A", text: "x > 2" },
                { label: "B", text: "x < 1" },
                { label: "C", text: "x > −1" },
                { label: "D", text: "x < 2" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：將右側化為同底數：1/8 = (1/2)³，原式為 (1/2)^(2x − 1) > (1/2)³。",
                  "步驟 2：因底數 0 < 1/2 < 1，函數嚴格遞減，比較指數時必須反轉不等號：2x − 1 < 3。",
                  "步驟 3：移項得 2x < 4，故 x < 2。"
                ],
                conceptBasis: "底數介於 0 與 1 的指數函數嚴格遞減，去底數時不等號必須反轉。",
                optionAnalysis: {
                  A: "錯誤原因：忘記底數 1/2 < 1 需反轉不等號，誤寫成 2x − 1 > 3 ⇒ x > 2。",
                  B: "錯誤原因：將 −1 移項至右邊時誤作減法（3 − 1 = 2），算出 x < 1。",
                  C: "錯誤原因：未反轉不等號且將 1/8 錯寫成 (1/2)^(−3)。",
                  D: "正確原因：2x − 1 < 3 ⇒ 2x < 4 ⇒ x < 2（代 x = 0 驗算：(1/2)^(−1) = 2 > 1/8 成立）。"
                }
              }
            },
            {
              id: "m2-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測標準",
              stem: "解指數方程式 4ˣ − 5 · 2^(x+1) + 16 = 0，則所有實根之和為何？",
              options: [
                { label: "A", text: "10" },
                { label: "B", text: "3" },
                { label: "C", text: "4" },
                { label: "D", text: "5" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：令 t = 2ˣ > 0，則 4ˣ = (2ˣ)² = t²，且 5 · 2^(x+1) = 5 · 2 · 2ˣ = 10t。",
                  "步驟 2：原方程化為 t² − 10t + 16 = 0，因式分解得 (t − 2)(t − 8) = 0，故 t = 2 或 t = 8（均大於 0 合法）。",
                  "步驟 3：還原 x：2ˣ = 2 ⇒ x₁ = 1；2ˣ = 8 ⇒ x₂ = 3。兩實根之和 x₁ + x₂ = 1 + 3 = 4。"
                ],
                conceptBasis: "指數方程式換元法 t = aˣ > 0，或利用根與係數關係 t₁t₂ = 2^(x₁+x₂) = 16 ⇒ x₁ + x₂ = 4。",
                optionAnalysis: {
                  A: "錯誤原因：直接用韋達定理取 t₁ + t₂ = 10，忘記所求為 x₁ + x₂ 而非 t₁ + t₂。",
                  B: "錯誤原因：將 5 · 2^(x+1) 漏乘因子 2 而誤寫成 5t，或錯算根之和。",
                  C: "正確原因：由 2^(x₁+x₂) = t₁t₂ = 16 = 2⁴（或分別解出 1 與 3）皆得實根之和為 4。",
                  D: "錯誤原因：誤把 2³ = 8 算成 x₂ = 4，導致 1 + 4 = 5。"
                }
              }
            },
            {
              id: "m2-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考",
              stem: "求對數方程式 log₂(x − 1) + log₂(x − 3) = 3 的所有實數解。",
              options: [
                { label: "A", text: "x = 5 或 x = −1" },
                { label: "B", text: "x = 5" },
                { label: "C", text: "x = 4" },
                { label: "D", text: "x = 7" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：先寫真數限制條件：x − 1 > 0 且 x − 3 > 0 ⇒ 必須滿足 x > 3。",
                  "步驟 2：左側合併為單一對數：log₂[(x − 1)(x − 3)] = 3 ⇒ (x − 1)(x − 3) = 2³ = 8。",
                  "步驟 3：展開整理：x² − 4x + 3 = 8 ⇒ x² − 4x − 5 = 0 ⇒ (x − 5)(x + 1) = 0，得 x = 5 或 x = −1。",
                  "步驟 4：檢驗定義域 x > 3：x = −1 使真數為負屬增根須捨去，唯一實解為 x = 5。"
                ],
                conceptBasis: "解對數方程式必須以原方程式所有真數大於 0 檢驗並剔除增根。",
                optionAnalysis: {
                  A: "錯誤原因：忘記檢驗原方程真數大於 0，保留了會使 log₂(−2) 無意義的增根 x = −1。",
                  B: "正確原因：僅 x = 5 同時滿足 (5−1)(5−3)=8 與定義域 x > 3。",
                  C: "錯誤原因：誤把等號右邊的 3 直接當成 (x−1)(x−3) = 3 而未轉換為 2³ = 8。",
                  D: "錯誤原因：誤把 2³ 算成 9 或二次方程常數項合併錯。"
                }
              }
            },
            {
              id: "m2-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某放射性物質的半衰期為 20 年，若樣本質量衰減至原來的 12.5%，需經過多少年？又依據地震能量與規模關係 log₁₀ E = 11.8 + 1.5 M，若某地震釋放能量為規模 5.0 地震的 1000 倍，該地震規模 M 為何？",
              options: [
                { label: "A", text: "60 年；規模 7.0" },
                { label: "B", text: "80 年；規模 7.0" },
                { label: "C", text: "60 年；規模 8.0" },
                { label: "D", text: "160 年；規模 6.5" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：12.5% = 1/8 = (1/2)³，表示歷經 3 個半衰期，所需時間 = 3 × 20 = 60 年。",
                  "步驟 2：能量為 1000 倍 ⇒ log₁₀(E₂ / E₁) = log₁₀ 1000 = 3。",
                  "步驟 3：由 Δlog₁₀ E = 1.5 ΔM 得 3 = 1.5(M − 5.0) ⇒ M − 5.0 = 2.0 ⇒ M = 7.0。"
                ],
                conceptBasis: "半衰期模型 M = M₀(1/2)^(t/T) 與地震規模對數尺度 Δlog₁₀ E = 1.5 ΔM。",
                optionAnalysis: {
                  A: "正確原因：3 個半衰期為 60 年，且能量 1000 倍（10³）對應規模增加 3/1.5 = 2.0 級得 7.0。",
                  B: "錯誤原因：誤把 1/8 當成 (1/2)⁴ 算出 4 × 20 = 80 年。",
                  C: "錯誤原因：忽略係數 1.5，誤以為能量增 1000 倍（10³）規模直接加 3 級成 8.0。",
                  D: "錯誤原因：以線性 20 × 8 = 160 年算衰減，且把規模差誤算成 1.5。"
                }
              }
            },
            {
              id: "m2-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測進階",
              stem: "已知常用對數近似值 log₁₀ 2 ≈ 0.3010、log₁₀ 3 ≈ 0.4771，則正整數 6²⁰ 為幾位數，且其最高位（最左側）數字為何？",
              options: [
                { label: "A", text: "15 位數，最高位數字 3" },
                { label: "B", text: "16 位數，最高位數字 4" },
                { label: "C", text: "16 位數，最高位數字 5" },
                { label: "D", text: "16 位數，最高位數字 3" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：取常用對數：log₁₀(6²⁰) = 20 log₁₀(2 × 3) = 20(0.3010 + 0.4771) = 20 × 0.7781 = 15.562。",
                  "步驟 2：首數為 15 ⇒ 6²⁰ = 10^(0.562) × 10¹⁵，故為 15 + 1 = 16 位數。",
                  "步驟 3：檢驗尾數 0.562：因 log₁₀ 3 ≈ 0.4771 < 0.562 < log₁₀ 4 = 2 log₁₀ 2 ≈ 0.6020，故 3 < 10^(0.562) < 4，最高位數字為 3。"
                ],
                conceptBasis: "常用對數首數決定位數（首數 + 1），尾數比對 log₁₀ k 決定最高位數字。",
                optionAnalysis: {
                  A: "錯誤原因：直接把首數 15 當作位數，忘記正數 N 為 10ⁿ 數量級時有 n + 1 位（如 10¹ 為 2 位數）。",
                  B: "錯誤原因：誤以為 0.562 大於 log₁₀ 4（約 0.6020），選成 4。",
                  C: "錯誤原因：直接拿尾數小數第一位 5 當最高位數字，未反查 10^(0.562)。",
                  D: "正確原因：首數 15 得 16 位數，尾數 0.562 介於 log 3 與 log 4 之間故最高位為 3。"
                }
              }
            },
            {
              id: "m2-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 財金／微積分延伸",
              stem: "[超綱延伸] 某投資帳戶採年利率 r = 10% 的「連續複利」計息，本金 P 經 t 年後本利和為 A(t) = Pe^(rt)。已知 ln 2 ≈ 0.693，則本金翻倍（達 2P）所需時間最接近幾年？",
              options: [
                { label: "A", text: "10.0 年" },
                { label: "B", text: "3.0 年" },
                { label: "C", text: "6.9 年" },
                { label: "D", text: "13.9 年" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：令本利和等於 2P：Pe^(0.1t) = 2P ⇒ e^(0.1t) = 2。",
                  "步驟 2：兩邊同取自然對數 ln：0.1t = ln 2 ≈ 0.693。",
                  "步驟 3：解得 t ≈ 0.693 / 0.1 = 6.93 ≈ 6.9 年（此即財金「70 法則」t ≈ 70/10 的數學依據）。"
                ],
                conceptBasis: "自然指數函數與自然對數互為反函數：e^(rt) = 2 ⇔ t = (ln 2)/r。",
                optionAnalysis: {
                  A: "錯誤原因：誤用單利公式 P(1 + 0.1t) = 2P 算出 t = 10 年，未計利滾利效應。",
                  B: "錯誤原因：兩邊錯取常用對數 log₁₀ 2 ≈ 0.301 卻未對 e 取 log₁₀ e，誤得 0.301/0.1 ≈ 3.0 年。",
                  C: "正確原因：0.1t = ln 2 ≈ 0.693 ⇒ t ≈ 6.9 年。",
                  D: "錯誤原因：計算 ln 2 / 0.1 時多乘了因子 2，誤得約 13.9 年。"
                }
              }
            }
          ]
        },
        {
          id: "m2-1-u3",
          gradeId: "m2",
          gradeLabel: "高二",
          semesterId: "m2-1",
          semesterLabel: "二上",
          bookLabel: "數學 3A",
          track: "數A",
          code: "Ch3",
          title: "平面向量",
          subtitle: "線性組合與共線分點、內積與夾角、正射影、柯西不等式、二階行列式與面積",
          examTags: ["學測數A核心", "向量幾何", "柯西不等式"],
          summary:
            "掌握平面向量的坐標表示、分點與共線係數和為 1 性質，精通內積、夾角與正射影運算，並運用柯西不等式求極值及二階行列式計算三角形與平行四邊形面積。",
          lessons: {
            basic: {
              focus: "建立向量加法、線性組合、分點公式與共線定理，並熟練內積與正射影的幾何與代數計算。",
              keyPoints: [
                {
                  heading: "向量線性組合、分點公式與共線定理",
                  content:
                    "設 P 在線段 AB 上且 AP : PB = m : n，則分點向量為 OP = (n/(m+n))OA + (m/(m+n))OB（交叉相乘！）。推廣之，A, B, P 三點共線的充要條件為 OP = x OA + y OB 且係數和 x + y = 1。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mrow><mi>O</mi><mi>P</mi></mrow><mo>&#x2192;</mo></mover><mo>=</mo><mfrac><mi>n</mi><mrow><mi>m</mi><mo>+</mo><mi>n</mi></mrow></mfrac><mover><mrow><mi>O</mi><mi>A</mi></mrow><mo>&#x2192;</mo></mover><mo>+</mo><mfrac><mi>m</mi><mrow><mi>m</mi><mo>+</mo><mi>n</mi></mrow></mfrac><mover><mrow><mi>O</mi><mi>B</mi></mrow><mo>&#x2192;</mo></mover><mo>,</mo><mspace width="0.8em"/><mi>A</mi><mo>,</mo><mi>P</mi><mo>,</mo><mi>B</mi><mtext> 共線</mtext><mo>&#x21D4;</mo><mi>x</mi><mo>+</mo><mi>y</mi><mo>=</mo><mn>1</mn></mrow></math>`,
                  svgCaption: "分點公式採交叉權重：靠近 B 的分點 P 擁有較大的 OB 係數 m/(m+n)",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平面向量分點公式與共線定理圖解" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u3-s1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u3-s1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="254" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="284" y="40" width="178" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="68" y1="196" x2="96" y2="80" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2u3-s1-blue)"/><line x1="68" y1="196" x2="234" y2="146" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2u3-s1-blue)"/><line x1="96" y1="80" x2="234" y2="146" stroke="#475569" stroke-width="2"/><line x1="68" y1="196" x2="188" y2="124" stroke="#dc2626" stroke-width="2.6" marker-end="url(#m2u3-s1-red)"/><circle cx="68" cy="196" r="3.5" fill="#1e293b"/><circle cx="96" cy="80" r="3.5" fill="#2563eb"/><circle cx="234" cy="146" r="3.5" fill="#2563eb"/><circle cx="188" cy="124" r="4" fill="#dc2626"/><rect x="298" y="56" width="150" height="72" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/><rect x="298" y="138" width="150" height="74" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">平面向量分點公式與三點共線定理</text><text x="56" y="206" text-anchor="end" font-size="11" font-weight="700" fill="#1e293b">O</text><text x="92" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">A</text><text x="246" y="152" text-anchor="start" font-size="11" font-weight="700" fill="#1d4ed8">B</text><text x="196" y="116" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">P</text><text x="136" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">m</text><text x="218" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">n</text><text x="150" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">OP</text><text x="373" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">交叉配權口訣</text><text x="373" y="96" text-anchor="middle" font-size="10" fill="#991b1b">OP=(n·OA+m·OB)/(m+n)</text><text x="373" y="116" text-anchor="middle" font-size="10" fill="#991b1b">離誰越近，誰的權重越大</text><text x="373" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">三點共線充要條件</text><text x="373" y="178" text-anchor="middle" font-size="10" fill="#1e40af">OP = x OA + y OB</text><text x="373" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">且 x + y = 1</text></g></svg>`
                },
                {
                  heading: "向量內積、夾角與正射影",
                  content:
                    "兩向量內積 u · v = |u||v| cos θ = u₁v₁ + u₂v₂（純量），內積為 0 即垂直。向量 u 在非零向量 v 上的正射影為向量 proj_v(u) = ((u · v) / |v|²) v，注意分母是 |v| 的平方而非 |v|！",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>cos</mi><mi>&#x03B8;</mi><mo>=</mo><mfrac><mrow><mover><mi>u</mi><mo>&#x2192;</mo></mover><mo>&#x22C5;</mo><mover><mi>v</mi><mo>&#x2192;</mo></mover></mrow><mrow><mo>|</mo><mover><mi>u</mi><mo>&#x2192;</mo></mover><mo>|</mo><mo>|</mo><mover><mi>v</mi><mo>&#x2192;</mo></mover><mo>|</mo></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><msub><mtext>proj</mtext><mover><mi>v</mi><mo>&#x2192;</mo></mover></msub><mover><mi>u</mi><mo>&#x2192;</mo></mover><mo>=</mo><mfrac><mrow><mover><mi>u</mi><mo>&#x2192;</mo></mover><mo>&#x22C5;</mo><mover><mi>v</mi><mo>&#x2192;</mo></mover></mrow><msup><mrow><mo>|</mo><mover><mi>v</mi><mo>&#x2192;</mo></mover><mo>|</mo></mrow><mn>2</mn></msup></mfrac><mover><mi>v</mi><mo>&#x2192;</mo></mover></mrow></math>`,
                  svgCaption: "將向量 u 垂直投影於向量 v 所在直線，得正射影向量 proj_v(u) 與垂足分量",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平面向量內積與正射影幾何示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u3-s2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u3-s2-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="m2u3-s2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="286" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="316" y="40" width="146" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="54" y1="178" x2="276" y2="178" stroke="#059669" stroke-width="2.4" marker-end="url(#m2u3-s2-grn)"/><line x1="54" y1="178" x2="196" y2="74" stroke="#2563eb" stroke-width="2.6" marker-end="url(#m2u3-s2-blue)"/><line x1="196" y1="74" x2="196" y2="178" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/><polyline points="184,178 184,166 196,166" fill="none" stroke="#64748b" stroke-width="1.5"/><line x1="54" y1="178" x2="192" y2="178" stroke="#dc2626" stroke-width="4" marker-end="url(#m2u3-s2-red)"/><path d="M 92 178 A 38 38 0 0 0 84.7 155.5" fill="none" stroke="#4f46e5" stroke-width="2"/><circle cx="54" cy="178" r="3.5" fill="#1e293b"/><rect x="328" y="54" width="122" height="76" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/><rect x="328" y="138" width="122" height="76" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">向量內積與正射影 proj_v(u) 幾何圖解</text><text x="116" y="114" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">u</text><text x="256" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">v</text><text x="125" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">proj_v(u)</text><text x="98" y="168" text-anchor="start" font-size="11" font-weight="700" fill="#4f46e5">θ</text><text x="204" y="130" text-anchor="start" font-size="10" fill="#64748b">垂直投影線</text><text x="389" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">正射影向量</text><text x="389" y="95" text-anchor="middle" font-size="10" fill="#991b1b">((u·v) / |v|²) v</text><text x="389" y="116" text-anchor="middle" font-size="10" fill="#991b1b">分母是 |v| 平方！</text><text x="389" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">正射影長</text><text x="389" y="179" text-anchor="middle" font-size="10" fill="#065f46">|u · v| / |v|</text><text x="389" y="200" text-anchor="middle" font-size="10" fill="#065f46">= |u| |cos θ|</text></g></svg>`
                }
              ],
              quickCheck:
                "外心 O 滿足 AO·AB = ½|AB|²；正射影分母是 |v|²；共線求交點用兩次「係數和 = 1」聯立最穩！"
            },
            standard: {
              focus: "結合二階行列式算面積、運用柯西不等式求極值，以及以共線定理求線段交點線性組合。",
              keyPoints: [
                {
                  heading: "二階行列式與平行四邊形／三角形面積",
                  content:
                    "由兩向量 u = (a, b)、v = (c, d) 所張成的平行四邊形面積等於二階行列式的絕對值 |ad − bc|；三角形面積則為其一半 ½|ad − bc|。給定三頂點 A, B, C 時，須先寫出兩共起點邊向量 AB 與 AC 再代入。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>S</mi><mtext>平四</mtext></msub><mo>=</mo><mrow><mo>|</mo><mtable><mtr><mtd><mi>a</mi></mtd><mtd><mi>b</mi></mtd></mtr><mtr><mtd><mi>c</mi></mtd><mtd><mi>d</mi></mtd></mtr></mtable><mo>|</mo></mrow><mtext>之絕對值</mtext><mo>=</mo><mo>|</mo><mi>a</mi><mi>d</mi><mo>&#x2212;</mo><mi>b</mi><mi>c</mi><mo>|</mo><mo>,</mo><mspace width="0.8em"/><msub><mi>S</mi><mo>&#x25B3;</mo></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>|</mo><mi>a</mi><mi>d</mi><mo>&#x2212;</mo><mi>b</mi><mi>c</mi><mo>|</mo></mrow></math>`,
                  svgCaption: "兩向量 u=(3,2)、v=(1,5) 張成平行四邊形面積 |det| = 13，三角形面積為一半 13/2",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二階行列式與平行四邊形三角形面積圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u3-s3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u3-s3-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="238" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="268" y="40" width="194" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><polygon points="62,194 167,164 202,74 97,104" fill="#eef2ff" stroke="#6366f1" stroke-width="1.5" stroke-dasharray="4,3"/><polygon points="62,194 167,164 97,104" fill="#dbeafe" fill-opacity="0.75" stroke="#2563eb" stroke-width="1.2"/><line x1="62" y1="194" x2="164" y2="165" stroke="#2563eb" stroke-width="2.6" marker-end="url(#m2u3-s3-blue)"/><line x1="62" y1="194" x2="96" y2="107" stroke="#059669" stroke-width="2.6" marker-end="url(#m2u3-s3-grn)"/><circle cx="62" cy="194" r="3.5" fill="#1e293b"/><rect x="284" y="54" width="162" height="76" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.3"/><rect x="284" y="138" width="162" height="76" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">二階行列式與向量張成面積</text><text x="52" y="206" text-anchor="end" font-size="11" font-weight="700" fill="#1e293b">A</text><text x="176" y="176" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">u=(3,2)</text><text x="94" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">v=(1,5)</text><text x="114" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">△面積</text><text x="164" y="114" text-anchor="middle" font-size="10" fill="#4338ca">另一半</text><text x="365" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">平行四邊形面積</text><text x="365" y="95" text-anchor="middle" font-size="10" fill="#4338ca">|3×5 − 2×1| = 13</text><text x="365" y="116" text-anchor="middle" font-size="10" fill="#6366f1">必加絕對值防負數</text><text x="365" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">三角形 △ABC 面積</text><text x="365" y="179" text-anchor="middle" font-size="10" fill="#1e40af">½ |det(AB, AC)| = 13/2</text><text x="365" y="200" text-anchor="middle" font-size="10" fill="#2563eb">切記乘以 ½</text></g></svg>`
                },
                {
                  heading: "線段交點與兩次共線聯立技巧",
                  content:
                    "當點 P 同時落於線段 AN 與 BM 之交點時，將 OP 分別改寫成「OA, ON 的共線組合」與「OM, OB 的共線組合」，再把 ON、OM 換回基底 OA, OB，利用基底唯一性比較係數即可秒解。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mrow><mi>O</mi><mi>P</mi></mrow><mo>&#x2192;</mo></mover><mo>=</mo><mi>x</mi><mover><mrow><mi>O</mi><mi>A</mi></mrow><mo>&#x2192;</mo></mover><mo>+</mo><mi>y</mi><mover><mrow><mi>O</mi><mi>B</mi></mrow><mo>&#x2192;</mo></mover><mo>&#x21D2;</mo><mtext>轉換至目標共線基底使係數和為 </mtext><mn>1</mn></mrow></math>`
                }
              ],
              examTrend:
                "學測數 A 常結合圓與直線、三角形重心／外心／垂心與內積性質出題，且柯西不等式常搭配二次式極值與等號成立點坐標綜合命題。"
            },
            advanced: {
              focus: "從向量內積幾何意義透視柯西不等式與等號成立條件，並延伸處理分式配湊型極值與外心內積公式。",
              keyPoints: [
                {
                  heading: "柯西不等式幾何本質與等號條件",
                  content:
                    "因 |cos θ| ≤ 1，故 |u · v| = |u||v||cos θ| ≤ |u||v|，平方即得二維柯西不等式 (a²+b²)(c²+d²) ≥ (ac+bd)²。等號成立當且僅當兩向量平行（同向取最大值、反向取最小值），即 a/c = b/d。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>(</mo><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><mo>)</mo><mo>(</mo><msup><mi>c</mi><mn>2</mn></msup><mo>+</mo><msup><mi>d</mi><mn>2</mn></msup><mo>)</mo><mo>&#x2265;</mo><msup><mrow><mo>(</mo><mi>a</mi><mi>c</mi><mo>+</mo><mi>b</mi><mi>d</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>,</mo><mspace width="0.6em"/><mtext>等號成立</mtext><mo>&#x21D4;</mo><mfrac><mi>a</mi><mi>c</mi></mfrac><mo>=</mo><mfrac><mi>b</mi><mi>d</mi></mfrac></mrow></math>`,
                  isExtended: false,
                  svgCaption: "柯西不等式即 |u·v| ≤ |u||v|：同向（θ=0°）取最大值，反向（θ=180°）取最小值",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="柯西不等式向量夾角與等號條件示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u3-s4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u3-s4-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="m2u3-s4-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="42" width="142" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="169" y="42" width="142" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="320" y="42" width="142" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="40" y1="138" x2="128" y2="108" stroke="#2563eb" stroke-width="2.6" marker-end="url(#m2u3-s4-blue)"/><line x1="40" y1="138" x2="136" y2="152" stroke="#059669" stroke-width="2.4" marker-end="url(#m2u3-s4-grn)"/><line x1="194" y1="136" x2="288" y2="110" stroke="#2563eb" stroke-width="2.8" marker-end="url(#m2u3-s4-blue)"/><line x1="194" y1="146" x2="264" y2="126" stroke="#dc2626" stroke-width="2.4" marker-end="url(#m2u3-s4-red)"/><line x1="392" y1="132" x2="444" y2="112" stroke="#2563eb" stroke-width="2.6" marker-end="url(#m2u3-s4-blue)"/><line x1="392" y1="132" x2="340" y2="152" stroke="#dc2626" stroke-width="2.6" marker-end="url(#m2u3-s4-red)"/><g class="svg-anno"><text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">柯西不等式幾何本質：−|u||v| ≤ u · v ≤ |u||v|</text><text x="89" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">一般夾角 θ</text><text x="89" y="182" text-anchor="middle" font-size="10" fill="#475569">|cos θ| &lt; 1</text><text x="89" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">|u·v| &lt; |u||v|</text><text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">同向平行 θ = 0°</text><text x="240" y="182" text-anchor="middle" font-size="10" fill="#991b1b">u = k v (k &gt; 0)</text><text x="240" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">u·v 達最大值</text><text x="391" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">反向平行 θ = 180°</text><text x="391" y="182" text-anchor="middle" font-size="10" fill="#065f46">u = k v (k &lt; 0)</text><text x="391" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">u·v 達最小值</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "配湊型柯西不等式（權方和形式）與外心內積定理",
                  content:
                    "求正數分式 (p/a) + (q/b) 在線性約束 αa + βb = C 下的最小值，可構造向量 u = (√(αa), √(βb)) 與 v = (√(p/a), √(q/b)) 套用柯西不等式，一步銷去未知數 a, b。另在幾何上，外心 O 滿足 AO · AB = ½|AB|²，可迅速求解外心內積。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>(</mo><mi>&#x03B1;</mi><mi>a</mi><mo>+</mo><mi>&#x03B2;</mi><mi>b</mi><mo>)</mo><mo>(</mo><mfrac><mi>p</mi><mi>a</mi></mfrac><mo>+</mo><mfrac><mi>q</mi><mi>b</mi></mfrac><mo>)</mo><mo>&#x2265;</mo><msup><mrow><mo>(</mo><msqrt><mrow><mi>&#x03B1;</mi><mi>p</mi></mrow></msqrt><mo>+</mo><msqrt><mrow><mi>&#x03B2;</mi><mi>q</mi></mrow></msqrt><mo>)</mo></mrow><mn>2</mn></msup></mrow></math>`,
                  svgCaption: "左：三角形外心 O 在邊 AB 上之投影必為中點 M，故 AO·AB = ½|AB|²；右：分式柯西配湊",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="外心內積投影與分式柯西配湊示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u3-s5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="42" width="214" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="246" y="42" width="216" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="124" cy="142" r="56" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="78" y1="174" x2="170" y2="174" stroke="#2563eb" stroke-width="2.6"/><line x1="124" y1="142" x2="124" y2="174" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/><line x1="78" y1="174" x2="121" y2="144" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#m2u3-s5-arr)"/><polyline points="124,164 134,164 134,174" fill="none" stroke="#dc2626" stroke-width="1.4"/><circle cx="124" cy="142" r="3.5" fill="#7c3aed"/><circle cx="78" cy="174" r="3.5" fill="#2563eb"/><circle cx="170" cy="174" r="3.5" fill="#2563eb"/><circle cx="124" cy="174" r="3" fill="#dc2626"/><rect x="264" y="64" width="180" height="58" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/><rect x="264" y="140" width="180" height="64" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 外心投影內積與分式柯西配湊</text><text x="125" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">外心 O 投影必落中點 M</text><text x="124" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">O (外心)</text><text x="68" y="186" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">A</text><text x="180" y="186" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">B</text><text x="124" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">M (中點)</text><text x="125" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">AO · AB = ½|AB|²</text><text x="354" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">構造配湊向量</text><text x="354" y="108" text-anchor="middle" font-size="10" fill="#6d28d9">u=(√a, √(2b))，v=(1/√a, √(2/b))</text><text x="354" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">(a+2b)(1/a + 2/b) ≥ (1+2)²</text><text x="354" y="186" text-anchor="middle" font-size="11" fill="#065f46">直接銷去未知數得下界 9</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "正射影「向量」與正射影「長度」之區別",
              compareTable: {
                headers: ["名詞", "性質（純量／向量）", "公式與常見錯誤"],
                rows: [
                  ["正射影（向量）", "向量（帶方向，與 v 同向或反向）", "((u·v) / |v|²) v；常錯把分母寫成 |v| 導致多乘一次長度"],
                  ["正射影長", "非負純量（長度 ≥ 0）", "|u·v| / |v|；常忘記分子 u·v 在鈍角時為負須加絕對值"],
                  ["u 在 v 上 vs v 在 u 上", "投影目標決定分母與方向", "u 投在 v 上分母必是 v；兩人不可互換！"]
                ]
              },
              trapAlert:
                "口訣：「投在誰身上，分母就是誰！」求 u 在 v 上的正射影向量，v 出現三次：((u·v)/|v|²)v。"
            },
            {
              title: "平行四邊形面積 vs 三角形面積與行列式正負",
              compareTable: {
                headers: ["圖形", "面積公式", "必防陷阱"],
                rows: [
                  ["平行四邊形", "|det(u, v)| = |u₁v₂ − u₂v₁|", "行列式本身可為負值（代表順時針定向），算面積必加絕對值"],
                  ["三角形 △ABC", "½ |det(AB, AC)|", "給三頂點時不可直接拿兩點坐標填進二階行列式，必先相減化為共起點邊向量"]
                ]
              },
              trapAlert:
                "題目給三點 A, B, C 求三角形面積時，務必先算出 AB = B − A 與 AC = C − A 再放進二階行列式，且最後記得乘以 1/2！"
            }
          ],
          questions: [
            {
              id: "m2-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "平面上有兩點 A(1, 2)、B(7, 5)，若點 P 在線段 AB 上且滿足 AP : PB = 2 : 1，則點 P 的坐標為何？",
              options: [
                { label: "A", text: "(3, 3)" },
                { label: "B", text: "(4, 3.5)" },
                { label: "C", text: "(5, 4)" },
                { label: "D", text: "(13, 8)" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：依分點公式（交叉配權），AP : PB = 2 : 1 時，P = (1·A + 2·B) / (2 + 1)。",
                  "步驟 2：x 坐標 = (1×1 + 2×7)/3 = 15/3 = 5；y 坐標 = (1×2 + 2×5)/3 = 12/3 = 4，故 P(5, 4)。"
                ],
                conceptBasis: "內分點公式：P = (nA + mB)/(m + n)，靠近 B 者 B 的權重較大。",
                optionAnalysis: {
                  A: "錯誤原因：權重未交叉，誤算成 (2A + 1B)/3 = (3, 3)（此點反而靠近 A）。",
                  B: "錯誤原因：誤用中點公式 (A + B)/2 = (4, 3.5)，忽略比例為 2 : 1。",
                  C: "正確原因：由 (1·A + 2·B)/3 得 (5, 4)，驗算距離比 AP:PB = 2:1 吻合。",
                  D: "錯誤原因：誤套外分點公式 2B − A = (13, 8)。"
                }
              }
            },
            {
              id: "m2-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "已知兩平面向量 u = (1, √3) 與 v = (−2, 2√3)，則 u 與 v 的夾角 θ 為何？",
              options: [
                { label: "A", text: "30°" },
                { label: "B", text: "120°" },
                { label: "C", text: "90°" },
                { label: "D", text: "60°" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算內積 u · v = 1(−2) + √3(2√3) = −2 + 6 = 4。",
                  "步驟 2：計算長度 |u| = √(1² + (√3)²) = 2，|v| = √((−2)² + (2√3)²) = √16 = 4。",
                  "步驟 3：cos θ = (u · v) / (|u||v|) = 4 / (2 × 4) = 1/2，因 0° ≤ θ ≤ 180°，故 θ = 60°。"
                ],
                conceptBasis: "向量夾角公式 cos θ = (u · v) / (|u||v|)。",
                optionAnalysis: {
                  A: "錯誤原因：將 cos θ = 1/2 誤記為 30°（sin 30° = 1/2，cos 60° 才為 1/2）。",
                  B: "錯誤原因：計算內積時將符號算錯成 −4，得 cos θ = −1/2 而誤選 120°。",
                  C: "錯誤原因：誤將 √3 × 2√3 算成 2，致內積誤為 −2 + 2 = 0。",
                  D: "正確原因：cos θ = 4 / 8 = 1/2，故兩向量夾角為 60°。"
                }
              }
            },
            {
              id: "m2-1-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "設向量 u = (5, 5)、v = (3, 4)，求向量 u 在向量 v 上的正射影向量 proj_v(u) 為何？",
              options: [
                { label: "A", text: "(21/5, 28/5)" },
                { label: "B", text: "(21, 28)" },
                { label: "C", text: "(7/2, 7/2)" },
                { label: "D", text: "(3, 4)" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：內積 u · v = 5×3 + 5×4 = 15 + 20 = 35；|v|² = 3² + 4² = 25。",
                  "步驟 2：proj_v(u) = ((u · v) / |v|²) v = (35/25)(3, 4) = (7/5)(3, 4) = (21/5, 28/5)。"
                ],
                conceptBasis: "正射影向量公式 proj_v(u) = ((u · v) / |v|²) v。",
                optionAnalysis: {
                  A: "正確原因：係數 35/25 = 7/5 乘以 v = (3, 4) 得 (21/5, 28/5)。",
                  B: "錯誤原因：分母誤用長度 |v| = 5 而非 |v|² = 25，得到 7(3, 4) = (21, 28)。",
                  C: "錯誤原因：投影對象寫反，算出 v 在 u 上的正射影 (35/50)(5, 5) = (7/2, 7/2)。",
                  D: "錯誤原因：誤把內積算成 25，得到係數 1 而直接填寫 v。"
                }
              }
            },
            {
              id: "m2-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測標準",
              stem: "已知坐標平面上三點 A(1, 1)、B(4, 3)、C(2, 6)，則 △ABC 的面積為何？",
              options: [
                { label: "A", text: "13" },
                { label: "B", text: "13/2" },
                { label: "C", text: "17/2" },
                { label: "D", text: "11/2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：先求共起點邊向量：AB = (4−1, 3−1) = (3, 2)，AC = (2−1, 6−1) = (1, 5)。",
                  "步驟 2：計算二階行列式：det(AB, AC) = 3×5 − 2×1 = 15 − 2 = 13。",
                  "步驟 3：三角形面積為平行四邊形面積之一半：S = (1/2)|13| = 13/2。"
                ],
                conceptBasis: "△ABC 面積 = (1/2)|det(AB, AC)|。",
                optionAnalysis: {
                  A: "錯誤原因：忘記乘以 1/2，13 為向量 AB 與 AC 所張平行四邊形之面積。",
                  B: "正確原因：由 (1/2)|3×5 − 2×1| = 13/2 精確算得。",
                  C: "錯誤原因：展開二階行列式時誤將減號寫成加號，算成 (15 + 2)/2 = 17/2。",
                  D: "錯誤原因：求邊向量時坐標相減出錯，導致行列式值偏小。"
                }
              }
            },
            {
              id: "m2-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考",
              stem: "已知實數 x, y 滿足 x² + y² = 25，則 3x + 4y 的最大值與此時點 (x, y) 的坐標為何？",
              options: [
                { label: "A", text: "最大值 25，此時 (x, y) = (4, 3)" },
                { label: "B", text: "最大值 5√7，此時 (x, y) = (3, 4)" },
                { label: "C", text: "最大值 25，此時 (x, y) = (3, 4)" },
                { label: "D", text: "最大值 125，此時 (x, y) = (3, 4)" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：依柯西不等式：(x² + y²)(3² + 4²) ≥ (3x + 4y)²。",
                  "步驟 2：代入條件得 25 × 25 ≥ (3x + 4y)² ⇒ −25 ≤ 3x + 4y ≤ 25，最大值為 25。",
                  "步驟 3：取最大值時等號成立且同向：x/3 = y/4 = k > 0，代入 (3k)² + (4k)² = 25 ⇒ 25k² = 25 ⇒ k = 1，故 (x, y) = (3, 4)。"
                ],
                conceptBasis: "二維柯西不等式與等號成立（向量同向成比例）條件。",
                optionAnalysis: {
                  A: "錯誤原因：比例關係寫反成 x/4 = y/3，代回 3(4)+4(3) = 24 並非最大值 25。",
                  B: "錯誤原因：誤把 3² + 4² 算成 3 + 4 = 7，得出 √(25×7) = 5√7。",
                  C: "正確原因：最大值 25 且 (3, 4) 滿足 3²+4²=25 與 3(3)+4(4)=25。",
                  D: "錯誤原因：展開後忘記開根號，或誤將 25×25 錯化簡。"
                }
              }
            },
            {
              id: "m2-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "在 △OAB 中，M 為 OA 中點，點 N 在線段 OB 上滿足 ON : NB = 2 : 1。若線段 AN 與 BM 相交於點 P，且 OP = x OA + y OB，則數對 (x, y) 為何？",
              options: [
                { label: "A", text: "(1/3, 1/3)" },
                { label: "B", text: "(1/2, 1/4)" },
                { label: "C", text: "(1/3, 2/3)" },
                { label: "D", text: "(1/4, 1/2)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：由條件知 OA = 2 OM、OB = (3/2) ON。",
                  "步驟 2：因 M, P, B 共線，將 OP = x OA + y OB 改寫為 2x OM + y OB，故係數和 2x + y = 1。",
                  "步驟 3：因 A, P, N 共線，將 OP 改寫為 x OA + (3/2)y ON，故係數和 x + (3/2)y = 1。",
                  "步驟 4：聯立 2x + y = 1 與 2x + 3y = 2，兩式相減得 2y = 1 ⇒ y = 1/2，代回得 x = 1/4。"
                ],
                conceptBasis: "雙重三點共線條件：分別化為兩條直線之基底，使係數和均等於 1 聯立求解。",
                optionAnalysis: {
                  A: "錯誤原因：誤以為 P 是 △OAB 重心（僅當 N 也是中點時才是 (1/3, 1/3)）。",
                  B: "錯誤原因：將係數 x, y 對應關係顛倒，代入 2x + y = 5/4 ≠ 1 不共線。",
                  C: "錯誤原因：誤套 A, P, B 共線（x + y = 1），把交點 P 錯當成落在 AB 上。",
                  D: "正確原因：同時滿足 2(1/4)+(1/2)=1 與 (1/4)+(3/2)(1/2)=1，精確吻合。"
                }
              }
            },
            {
              id: "m2-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測進階",
              stem: "在 △ABC 中，已知邊長 AB = 4、AC = 6，且點 O 為 △ABC 的外心，則內積 AO · BC 之值為何？",
              options: [
                { label: "A", text: "10" },
                { label: "B", text: "−10" },
                { label: "C", text: "20" },
                { label: "D", text: "26" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：利用外心性質：外心 O 在邊 AB、AC 上的正射影分別為兩邊中點，故 AO · AB = (1/2)|AB|² = (1/2)(16) = 8，AO · AC = (1/2)|AC|² = (1/2)(36) = 18。",
                  "步驟 2：將向量 BC 拆成 AC − AB，利用內積分配律：AO · BC = AO · (AC − AB) = AO · AC − AO · AB = 18 − 8 = 10。"
                ],
                conceptBasis: "三角形外心投影內積公式 AO · AB = (1/2)|AB|² 與向量差分解 BC = AC − AB。",
                optionAnalysis: {
                  A: "正確原因：18 − 8 = 10，無須知道角 A 即可直接求得精確值。",
                  B: "錯誤原因：將向量 BC 誤寫成 AB − AC（方向相反），得出 8 − 18 = −10。",
                  C: "錯誤原因：計算外心內積時忘記乘以中點係數 1/2，算出 36 − 16 = 20。",
                  D: "錯誤原因：誤將內積相減算成相加 18 + 8 = 26。"
                }
              }
            },
            {
              id: "m2-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科／競賽延伸",
              stem: "[超綱延伸] 已知正實數 a, b 滿足 a + 2b = 6，利用配湊型柯西不等式，求 (1/a) + (2/b) 的最小值為何？",
              options: [
                { label: "A", text: "1/2" },
                { label: "B", text: "3/2" },
                { label: "C", text: "9/2" },
                { label: "D", text: "2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：構造兩向量 u = (√a, √(2b)) 與 v = (1/√a, √(2/b))。",
                  "步驟 2：由柯西不等式：(a + 2b)(1/a + 2/b) ≥ (√a · (1/√a) + √(2b) · √(2/b))² = (1 + 2)² = 9。",
                  "步驟 3：代入 a + 2b = 6，得 6(1/a + 2/b) ≥ 9 ⇒ 1/a + 2/b ≥ 9/6 = 3/2。",
                  "步驟 4：檢驗等號成立：a = b = 2 > 0 時 1/2 + 2/2 = 3/2，確可取得。"
                ],
                conceptBasis: "分式配湊型柯西不等式（權方和不等式特例）與等號成立檢驗。",
                optionAnalysis: {
                  A: "錯誤原因：右側平方內誤算成 1 + √2 或忘記平方，導致下界過低。",
                  B: "正確原因：9 / 6 = 3/2，且於 a = b = 2 時等號成立。",
                  C: "錯誤原因：最後忘記除以 6（僅除以 2），誤得 9/2。",
                  D: "錯誤原因：誤隨意猜測 a = 2, b = 2 以外之數值（如 a = 4, b = 1 得 9/4）或錯用算幾不等式。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "m2-2",
      semesterLabel: "二下",
      bookTitle: "數學 4A（含 4B 專屬核心）",
      units: [
        {
          id: "m2-2-u1",
          gradeId: "m2",
          gradeLabel: "高二",
          semesterId: "m2-2",
          semesterLabel: "二下",
          bookLabel: "數學 4A",
          track: "數A",
          code: "Ch1",
          title: "空間向量與空間中的平面直線",
          subtitle: "空間座標與外積、平面法向量與夾角、空間直線參數式與歪斜線、三階行列式",
          examTags: ["學測數A必考", "空間幾何", "外積與歪斜線"],
          summary:
            "從平面跨入三維直角坐標系，運用空間外積求平面法向量與面積，建立平面方程式與空間直線參數式，解決點到平面距離、歪斜線最短距離與三階行列式平行六面體體積問題。",
          lessons: {
            basic: {
              focus: "建立三維坐標系距離觀念、右手定則空間外積運算，以及由法向量寫出平面方程式。",
              keyPoints: [
                {
                  heading: "空間直角坐標系、距離與長方體對角線",
                  content:
                    "空間中兩點 A(x₁, y₁, z₁) 與 B(x₂, y₂, z₂) 的距離由長方體空間畢氏定理推得 √((x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²)。點 P(a, b, c) 到 xy 平面的距離為 |c|，到 x 軸的距離則為 √(b² + c²)。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mrow><mi>A</mi><mi>B</mi></mrow><mo>&#xAF;</mo></mover><mo>=</mo><msqrt><mrow><msup><mrow><mo>(</mo><msub><mi>x</mi><mn>2</mn></msub><mo>&#x2212;</mo><msub><mi>x</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><msub><mi>y</mi><mn>2</mn></msub><mo>&#x2212;</mo><msub><mi>y</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><msub><mi>z</mi><mn>2</mn></msub><mo>&#x2212;</mo><msub><mi>z</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow></math>`,
                  svgCaption: "空間坐標點 P(a,b,c) 對應長方體三邊長，空間對角線 OP = √(a²+b²+c²)",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="空間直角坐標系與長方體對角線距離示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u4-s1-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="m2u4-s1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="246" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="276" y="40" width="186" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="120" y1="158" x2="120" y2="54" stroke="#475569" stroke-width="1.6" marker-end="url(#m2u4-s1-axis)"/><line x1="120" y1="158" x2="244" y2="158" stroke="#475569" stroke-width="1.6" marker-end="url(#m2u4-s1-axis)"/><line x1="120" y1="158" x2="54" y2="206" stroke="#475569" stroke-width="1.6" marker-end="url(#m2u4-s1-axis)"/><polygon points="120,158 198,158 164,182 86,182" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/><polygon points="120,90 198,90 164,114 86,114" fill="#eef2ff" fill-opacity="0.6" stroke="#2563eb" stroke-width="1.4"/><line x1="86" y1="182" x2="86" y2="114" stroke="#2563eb" stroke-width="1.4"/><line x1="198" y1="158" x2="198" y2="90" stroke="#2563eb" stroke-width="1.4"/><line x1="164" y1="182" x2="164" y2="114" stroke="#2563eb" stroke-width="1.8"/><line x1="120" y1="158" x2="164" y2="182" stroke="#059669" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="120" y1="158" x2="162" y2="116" stroke="#dc2626" stroke-width="2.6" marker-end="url(#m2u4-s1-red)"/><circle cx="164" cy="114" r="4" fill="#dc2626"/><rect x="292" y="54" width="154" height="76" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/><rect x="292" y="138" width="154" height="76" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">空間坐標點 P(a, b, c) 與距離公式</text><text x="108" y="64" text-anchor="end" font-size="11" font-weight="700" fill="#475569">z</text><text x="250" y="162" text-anchor="start" font-size="11" font-weight="700" fill="#475569">y</text><text x="44" y="210" text-anchor="end" font-size="11" font-weight="700" fill="#475569">x</text><text x="172" y="108" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">P(a,b,c)</text><text x="174" y="196" text-anchor="start" font-size="10" fill="#059669">Q(a,b,0)</text><text x="92" y="148" text-anchor="end" font-size="10" fill="#2563eb">高 c</text><text x="369" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">到坐標平面距離</text><text x="369" y="95" text-anchor="middle" font-size="10" fill="#991b1b">到 xy 面 = |c|</text><text x="369" y="116" text-anchor="middle" font-size="10" fill="#991b1b">（取缺少的那一坐標）</text><text x="369" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">到坐標軸距離</text><text x="369" y="179" text-anchor="middle" font-size="10" fill="#1e40af">到 x 軸 = √(b²+c²)</text><text x="369" y="200" text-anchor="middle" font-size="10" fill="#1e40af">（另兩坐標平方和開根）</text></g></svg>`
                },
                {
                  heading: "空間向量外積（右手定則）與平面法向量",
                  content:
                    "空間兩向量 u = (u₁, u₂, u₃) 與 v = (v₁, v₂, v₃) 的外積 u × v 是一個向量，同時垂直於 u 與 v（可作為張成平面的法向量 n），方向依右手定則決定，大小 |u × v| = |u||v| sin θ 等於兩向量張成平行四邊形面積。注意外積具反交換律：v × u = −(u × v)。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>u</mi><mo>&#x2192;</mo></mover><mo>&#x00D7;</mo><mover><mi>v</mi><mo>&#x2192;</mo></mover><mo>=</mo><mrow><mo>(</mo><mrow><msub><mi>u</mi><mn>2</mn></msub><msub><mi>v</mi><mn>3</mn></msub><mo>&#x2212;</mo><msub><mi>u</mi><mn>3</mn></msub><msub><mi>v</mi><mn>2</mn></msub></mrow><mo>,</mo><mspace width="0.4em"/><mrow><msub><mi>u</mi><mn>3</mn></msub><msub><mi>v</mi><mn>1</mn></msub><mo>&#x2212;</mo><msub><mi>u</mi><mn>1</mn></msub><msub><mi>v</mi><mn>3</mn></msub></mrow><mo>,</mo><mspace width="0.4em"/><mrow><msub><mi>u</mi><mn>1</mn></msub><msub><mi>v</mi><mn>2</mn></msub><mo>&#x2212;</mo><msub><mi>u</mi><mn>2</mn></msub><msub><mi>v</mi><mn>1</mn></msub></mrow><mo>)</mo></mrow></mrow></math>`,
                  svgCaption: "右手四指從 u 彎向 v，大拇指即指向法向量 n = u × v，大小為底面平行四邊形面積",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="空間向量外積右手定則與法向量示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u4-s2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u4-s2-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="m2u4-s2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="256" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="286" y="40" width="176" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><polygon points="82,188 212,188 250,140 120,140" fill="#e0e7ff" stroke="#6366f1" stroke-width="1.5"/><line x1="82" y1="188" x2="208" y2="188" stroke="#2563eb" stroke-width="2.8" marker-end="url(#m2u4-s2-blue)"/><line x1="82" y1="188" x2="118" y2="143" stroke="#059669" stroke-width="2.8" marker-end="url(#m2u4-s2-grn)"/><line x1="82" y1="188" x2="82" y2="66" stroke="#dc2626" stroke-width="3" marker-end="url(#m2u4-s2-red)"/><polyline points="82,174 96,174 96,188" fill="none" stroke="#dc2626" stroke-width="1.5"/><path d="M 116 188 A 34 34 0 0 0 104 162" fill="none" stroke="#4f46e5" stroke-width="1.8"/><rect x="300" y="54" width="148" height="76" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/><rect x="300" y="138" width="148" height="76" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">空間外積 u × v：右手定則與法向量</text><text x="92" y="76" text-anchor="start" font-size="12" font-weight="700" fill="#dc2626">n = u × v</text><text x="92" y="99" text-anchor="start" font-size="10" fill="#b91c1c">同時垂直 u 與 v</text><text x="150" y="208" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">u</text><text x="112" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">v</text><text x="122" y="176" text-anchor="start" font-size="10" font-weight="700" fill="#4f46e5">θ</text><text x="184" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#4338ca">面積 = |u×v|</text><text x="374" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">反交換律注意！</text><text x="374" y="95" text-anchor="middle" font-size="10" fill="#991b1b">v × u = −(u × v)</text><text x="374" y="116" text-anchor="middle" font-size="10" fill="#991b1b">順序顛倒方向反轉</text><text x="374" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">速算驗算口訣</text><text x="374" y="179" text-anchor="middle" font-size="10" fill="#4338ca">算完立刻做內積</text><text x="374" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#4338ca">n·u = 0 且 n·v = 0</text></g></svg>`
                }
              ],
              quickCheck:
                "算完空間外積 n = u × v，花 3 秒驗算 n·u = 0 與 n·v = 0，幾乎可以 100% 杜絕中間項正負號算錯！"
            },
            standard: {
              focus: "熟練平面點法式、兩平面二面角、點到平面距離，以及空間直線參數式求交點與投影點。",
              keyPoints: [
                {
                  heading: "平面法向量、二面角與空間直線參數式",
                  content:
                    "過點 P(x₀, y₀, z₀) 且法向量 n = (a, b, c) 的平面為 a(x−x₀) + b(y−y₀) + c(z−z₀) = 0；兩平面銳夾角由法向量夾角 cos θ = |n₁·n₂| / (|n₁||n₂|) 求得。空間直線以「過點＋方向向量」表為參數式 (x₀+at, y₀+bt, z₀+ct)，代入平面即可解交點。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>d</mi><mo>(</mo><mi>P</mi><mo>,</mo><mi>E</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mo>|</mo><mi>a</mi><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>b</mi><msub><mi>y</mi><mn>0</mn></msub><mo>+</mo><mi>c</mi><msub><mi>z</mi><mn>0</mn></msub><mo>+</mo><mi>d</mi><mo>|</mo></mrow><msqrt><mrow><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><mo>+</mo><msup><mi>c</mi><mn>2</mn></msup></mrow></msqrt></mfrac><mo>,</mo><mspace width="0.8em"/><mi>cos</mi><mi>&#x03B8;</mi><mo>=</mo><mfrac><mrow><mo>|</mo><msub><mover><mi>n</mi><mo>&#x2192;</mo></mover><mn>1</mn></msub><mo>&#x22C5;</mo><msub><mover><mi>n</mi><mo>&#x2192;</mo></mover><mn>2</mn></msub><mo>|</mo></mrow><mrow><mo>|</mo><msub><mover><mi>n</mi><mo>&#x2192;</mo></mover><mn>1</mn></msub><mo>|</mo><mo>|</mo><msub><mover><mi>n</mi><mo>&#x2192;</mo></mover><mn>2</mn></msub><mo>|</mo></mrow></mfrac></mrow></math>`,
                  svgCaption: "左：兩平面夾角由法向量 n₁, n₂ 夾角求得；右：直線參數式代入平面解交點 Q",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="兩平面夾角與直線交平面示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u4-s3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u4-s3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="214" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="248" y="40" width="214" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="42" y1="184" x2="210" y2="184" stroke="#2563eb" stroke-width="2.6"/><line x1="68" y1="184" x2="196" y2="108" stroke="#dc2626" stroke-width="2.6"/><line x1="120" y1="184" x2="120" y2="102" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2u4-s3-blue)"/><line x1="138" y1="142" x2="104" y2="86" stroke="#dc2626" stroke-width="2.2" marker-end="url(#m2u4-s3-red)"/><polygon points="274,174 404,174 442,130 312,130" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/><line x1="398" y1="68" x2="358" y2="152" stroke="#dc2626" stroke-width="2.5"/><line x1="358" y1="152" x2="334" y2="202" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/><circle cx="358" cy="152" r="4.2" fill="#dc2626"/><circle cx="386" cy="94" r="3.5" fill="#2563eb"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">兩平面法向量夾角與直線參數式交平面</text><text x="125" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">二面角（側面剖視）</text><text x="130" y="100" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">n₁</text><text x="96" y="84" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">n₂</text><text x="196" y="176" text-anchor="end" font-size="10" fill="#2563eb">平面 E₁</text><text x="206" y="106" text-anchor="end" font-size="10" fill="#dc2626">平面 E₂</text><text x="125" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">銳夾角 cos θ = |n₁·n₂|/(|n₁||n₂|)</text><text x="355" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">直線 L 參數式求交點 Q</text><text x="410" y="92" text-anchor="start" font-size="10" font-weight="700" fill="#2563eb">P₀+t·v</text><text x="372" y="158" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">交點 Q</text><text x="296" y="166" text-anchor="start" font-size="10" fill="#4338ca">平面 E</text><text x="355" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">將參數式代入 E 解 t</text></g></svg>`
                },
                {
                  heading: "空間兩直線的四種位置關係",
                  content:
                    "空間中兩直線除了「重合、平行、交於一點」三種共面情形外，還存在「歪斜（既不平行也不相交，不共面）」。檢驗流程：先比方向向量是否平行；若不平行再令兩參數式（用不同參數 t, s）聯立，無解即為歪斜線。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>d</mi><mo>(</mo><msub><mi>L</mi><mn>1</mn></msub><mo>,</mo><msub><mi>L</mi><mn>2</mn></msub><mo>)</mo><mo>=</mo><mfrac><mrow><mo>|</mo><mover><mrow><msub><mi>P</mi><mn>1</mn></msub><msub><mi>P</mi><mn>2</mn></msub></mrow><mo>&#x2192;</mo></mover><mo>&#x22C5;</mo><mo>(</mo><msub><mover><mi>d</mi><mo>&#x2192;</mo></mover><mn>1</mn></msub><mo>&#x00D7;</mo><msub><mover><mi>d</mi><mo>&#x2192;</mo></mover><mn>2</mn></msub><mo>)</mo><mo>|</mo></mrow><mrow><mo>|</mo><msub><mover><mi>d</mi><mo>&#x2192;</mo></mover><mn>1</mn></msub><mo>&#x00D7;</mo><msub><mover><mi>d</mi><mo>&#x2192;</mo></mover><mn>2</mn></msub><mo>|</mo></mrow></mfrac></mrow></math>`
                }
              ],
              examTrend:
                "學測數 A 幾乎每年必考正立方體／金字塔建坐標系求兩面角、歪斜線距離或點對平面之對稱點。"
            },
            advanced: {
              focus: "掌握歪斜線公垂線與最短距離的投影公式，以及三階行列式純量三重積與三平面相交討論。",
              keyPoints: [
                {
                  heading: "歪斜線公垂向量與最短距離幾何法",
                  content:
                    "兩歪斜線 L₁（過 P₁、方向 d₁）與 L₂（過 P₂、方向 d₂）必有唯一共同垂直方向 n = d₁ × d₂。將任一連線向量 P₁P₂ 往公垂方向 n 做正射影長，即為兩歪斜線最短距離（等同包夾兩線的兩平行平面間距）。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>n</mi><mo>&#x2192;</mo></mover><mo>=</mo><msub><mover><mi>d</mi><mo>&#x2192;</mo></mover><mn>1</mn></msub><mo>&#x00D7;</mo><msub><mover><mi>d</mi><mo>&#x2192;</mo></mover><mn>2</mn></msub><mo>,</mo><mspace width="0.8em"/><mi>d</mi><mo>=</mo><mfrac><mrow><mo>|</mo><mover><mrow><msub><mi>P</mi><mn>1</mn></msub><msub><mi>P</mi><mn>2</mn></msub></mrow><mo>&#x2192;</mo></mover><mo>&#x22C5;</mo><mover><mi>n</mi><mo>&#x2192;</mo></mover><mo>|</mo></mrow><mrow><mo>|</mo><mover><mi>n</mi><mo>&#x2192;</mo></mover><mo>|</mo></mrow></mfrac></mrow></math>`,
                  isExtended: false,
                  svgCaption: "以公垂向量 n = d₁ × d₂ 構造兩平行平面包夾歪斜線 L₁ 與 L₂，距離即兩平行面高 d",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="空間兩歪斜線公垂線與最短距離幾何圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u4-s4-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="276" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="306" y="40" width="156" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><polygon points="44,194 218,194 268,150 94,150" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.4"/><polygon points="44,116 218,116 268,72 94,72" fill="#ecfdf5" fill-opacity="0.7" stroke="#6ee7b7" stroke-width="1.4"/><line x1="66" y1="184" x2="242" y2="160" stroke="#2563eb" stroke-width="2.8"/><line x1="88" y1="80" x2="228" y2="112" stroke="#059669" stroke-width="2.8"/><line x1="154" y1="172" x2="154" y2="95" stroke="#dc2626" stroke-width="2.6"/><circle cx="154" cy="172" r="3.8" fill="#dc2626"/><circle cx="154" cy="95" r="3.8" fill="#dc2626"/><polyline points="154,160 166,158 166,170" fill="none" stroke="#dc2626" stroke-width="1.4"/><rect x="318" y="54" width="132" height="76" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/><rect x="318" y="138" width="132" height="76" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">歪斜線最短距離：公垂方向正射影</text><text x="234" y="106" text-anchor="start" font-size="11" font-weight="700" fill="#059669">L₂ (d₂)</text><text x="244" y="170" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">L₁ (d₁)</text><text x="164" y="136" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">公垂段 d</text><text x="96" y="136" text-anchor="middle" font-size="10" fill="#64748b">平行面夾層</text><text x="384" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Step 1 求公垂</text><text x="384" y="95" text-anchor="middle" font-size="10" fill="#991b1b">n = d₁ × d₂</text><text x="384" y="116" text-anchor="middle" font-size="10" fill="#991b1b">同時垂直兩歪斜線</text><text x="384" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Step 2 取投影長</text><text x="384" y="179" text-anchor="middle" font-size="10" fill="#1e40af">|P₁P₂ · n| / |n|</text><text x="384" y="200" text-anchor="middle" font-size="10" fill="#1e40af">絕非 |P₁P₂| 兩點距！</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "三階行列式純量三重積、四面體體積與克拉瑪幾何判別",
                  content:
                    "空間三向量 u, v, w 所張平行六面體體積等於純量三重積 |(u × v) · w|，恰為三向量排成之三階行列式絕對值；同頂點四面體體積則為其 1/6。若三階行列式 Δ = 0，代表三向量共面（或三元方程組係數法向量共面，呈無解或無窮多解）。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>V</mi><mtext>六面體</mtext></msub><mo>=</mo><mo>|</mo><mo>(</mo><mover><mi>u</mi><mo>&#x2192;</mo></mover><mo>&#x00D7;</mo><mover><mi>v</mi><mo>&#x2192;</mo></mover><mo>)</mo><mo>&#x22C5;</mo><mover><mi>w</mi><mo>&#x2192;</mo></mover><mo>|</mo><mo>=</mo><mrow><mo>|</mo><mi>det</mi><mo>(</mo><mover><mi>u</mi><mo>&#x2192;</mo></mover><mo>,</mo><mover><mi>v</mi><mo>&#x2192;</mo></mover><mo>,</mo><mover><mi>w</mi><mo>&#x2192;</mo></mover><mo>)</mo><mo>|</mo></mrow><mo>,</mo><mspace width="0.8em"/><msub><mi>V</mi><mtext>四面體</mtext></msub><mo>=</mo><mfrac><mn>1</mn><mn>6</mn></mfrac><msub><mi>V</mi><mtext>六面體</mtext></msub></mrow></math>`,
                  svgCaption: "平行六面體底面積 |u × v| 乘以高 |w| cos φ 得純量三重積 |det(u, v, w)|",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三階行列式平行六面體與四面體體積示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u4-s5-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u4-s5-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="m2u4-s5-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="246" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="276" y="40" width="186" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><polygon points="64,196 174,196 212,158 102,158" fill="#dbeafe" stroke="#2563eb" stroke-width="1.4"/><polygon points="94,108 204,108 242,70 132,70" fill="#ede9fe" fill-opacity="0.7" stroke="#7c3aed" stroke-width="1.4"/><line x1="174" y1="196" x2="204" y2="108" stroke="#94a3b8" stroke-width="1.4"/><line x1="212" y1="158" x2="242" y2="70" stroke="#94a3b8" stroke-width="1.4"/><line x1="102" y1="158" x2="132" y2="70" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="64" y1="196" x2="170" y2="196" stroke="#2563eb" stroke-width="2.6" marker-end="url(#m2u4-s5-blue)"/><line x1="64" y1="196" x2="99" y2="161" stroke="#059669" stroke-width="2.6" marker-end="url(#m2u4-s5-grn)"/><line x1="64" y1="196" x2="93" y2="112" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#m2u4-s5-pur)"/><line x1="94" y1="108" x2="94" y2="196" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><rect x="290" y="54" width="158" height="76" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/><rect x="290" y="138" width="158" height="76" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 三階行列式：平行六面體與四面體體積</text><text x="122" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">u</text><text x="112" y="152" text-anchor="start" font-size="11" font-weight="700" fill="#059669">v</text><text x="72" y="138" text-anchor="end" font-size="11" font-weight="700" fill="#7c3aed">w</text><text x="104" y="182" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">高 h</text><text x="168" y="94" text-anchor="middle" font-size="10" fill="#5b21b6">底面積 |u×v|</text><text x="369" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">平行六面體體積</text><text x="369" y="95" text-anchor="middle" font-size="10" fill="#6d28d9">V = |det(u, v, w)|</text><text x="369" y="116" text-anchor="middle" font-size="10" fill="#6d28d9">= |(u × v) · w|</text><text x="369" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">四面體體積係數</text><text x="369" y="179" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">V(OABC) = (1/6) |det|</text><text x="369" y="200" text-anchor="middle" font-size="10" fill="#92400e">底半 × 錐 ⅓ = 1/6！</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "空間點 P(a, b, c) 到坐標平面 vs 到坐標軸距離",
              compareTable: {
                headers: ["目標對象", "距離公式", "記憶關鍵"],
                rows: [
                  ["到 xy 平面", "|c|", "只看「沒出現的 z 坐標」絕對值"],
                  ["到 yz 平面", "|a|", "只看「沒出現的 x 坐標」絕對值"],
                  ["到 x 軸", "√(b² + c²)", "「沒出現的另兩個坐標」平方和開根號"],
                  ["到原點 O", "√(a² + b² + c²)", "三個坐標平方和開根號"]
                ]
              },
              trapAlert:
                "學生最常把「點 P(3, 4, 5) 到 x 軸的距離」誤答為 3！到 x 軸的垂足是 (3, 0, 0)，距離是 √(4² + 5²) = √41！"
            },
            {
              title: "平面法向量 vs 直線方向向量（空間方程式判別）",
              compareTable: {
                headers: ["空間幾何對象", "關鍵向量", "方程式形式"],
                rows: [
                  ["平面 E", "法向量 n = (a, b, c)（垂直平面）", "ax + by + cz = d（單一線性方程式）"],
                  ["空間直線 L", "方向向量 v = (l, m, n)（平行直線）", "參數式 (x₀+lt, y₀+mt, z₀+nt) 或比例式 (x−x₀)/l = (y−y₀)/m = (z−z₀)/n"],
                  ["直線與平面夾角 α", "sin α = |v · n| / (|v||n|)", "注意是 sin α 而非 cos α（因 n 與平面垂直，與夾角互餘！）"]
                ]
              },
              trapAlert:
                "在三維空間中，ax + by + cz = d 是「平面」不是直線！兩平面交線才是一條空間直線。"
            }
          ],
          questions: [
            {
              id: "m2-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "已知空間向量 u = (1, 2, −1) 與 v = (2, −1, 3)，求外積向量 u × v 為何？",
              options: [
                { label: "A", text: "(5, 5, −5)" },
                { label: "B", text: "(−5, 5, 5)" },
                { label: "C", text: "(7, −5, −5)" },
                { label: "D", text: "(5, −5, −5)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：依外積分量公式：x 分量 = 2(3) − (−1)(−1) = 6 − 1 = 5。",
                  "步驟 2：y 分量 = (−1)(2) − 1(3) = −2 − 3 = −5；z 分量 = 1(−1) − 2(2) = −1 − 4 = −5。",
                  "步驟 3：快速正交驗算：(5,−5,−5)·(1,2,−1) = 5−10+5 = 0，且 (5,−5,−5)·(2,−1,3) = 10+5−15 = 0，確認無誤。"
                ],
                conceptBasis: "空間向量外積公式 u × v = (u₂v₃−u₃v₂, u₃v₁−u₁v₃, u₁v₂−u₂v₁)。",
                optionAnalysis: {
                  A: "錯誤原因：計算中間 y 分量時忘記變號（算成 u₁v₃ − u₃v₁ = +5），驗算內積不為 0。",
                  B: "錯誤原因：順序寫反算成 v × u = −(u × v) = (−5, 5, 5)。",
                  C: "錯誤原因：x 分量將 (−1)(−1) = +1 誤算為 −1，得到 6 − (−1) = 7。",
                  D: "正確原因：(5, −5, −5) 與 u、v 內積皆為 0 且符合右手定則。"
                }
              }
            },
            {
              id: "m2-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "求通過點 P(1, −2, 3) 且法向量為 n = (2, −1, 4) 的空間平面 E 之方程式為何？",
              options: [
                { label: "A", text: "2x − y + 4z = 12" },
                { label: "B", text: "x − 2y + 3z = 16" },
                { label: "C", text: "2x − y + 4z = 16" },
                { label: "D", text: "2x − y + 4z = −16" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由點法式寫出 2(x − 1) − 1(y − (−2)) + 4(z − 3) = 0。",
                  "步驟 2：展開整理：2x − 2 − y − 2 + 4z − 12 = 0 ⇒ 2x − y + 4z = 16。",
                  "步驟 3：代回點 P(1, −2, 3) 驗算：2(1) − (−2) + 4(3) = 2 + 2 + 12 = 16，成立。"
                ],
                conceptBasis: "平面點法式 a(x − x₀) + b(y − y₀) + c(z − z₀) = 0。",
                optionAnalysis: {
                  A: "錯誤原因：將 −(−2) 誤算成 −2，得出常數項 2 − 2 + 12 = 12。",
                  B: "錯誤原因：把點坐標 (1, −2, 3) 當成了法向量係數。",
                  C: "正確原因：係數為法向量 (2, −1, 4) 且代入 P 得 16。",
                  D: "錯誤原因：移項至等號右邊時漏掉變號，寫成 −16。"
                }
              }
            },
            {
              id: "m2-2-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "求兩空間平面 E₁：x + y + √2 z = 3 與 E₂：x − y + √2 z = 1 所夾的銳夾角（二面角）為何？",
              options: [
                { label: "A", text: "30°" },
                { label: "B", text: "60°" },
                { label: "C", text: "45°" },
                { label: "D", text: "90°" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：讀取兩平面法向量：n₁ = (1, 1, √2)，n₂ = (1, −1, √2)。",
                  "步驟 2：求長度與內積：|n₁| = √(1+1+2) = 2，|n₂| = √(1+1+2) = 2，n₁ · n₂ = 1(1) + 1(−1) + √2(√2) = 2。",
                  "步驟 3：cos θ = |n₁ · n₂| / (|n₁||n₂|) = 2 / (2 × 2) = 1/2，故銳夾角 θ = 60°。"
                ],
                conceptBasis: "兩平面銳夾角由法向量夾角餘弦值 cos θ = |n₁ · n₂| / (|n₁||n₂|) 求得。",
                optionAnalysis: {
                  A: "錯誤原因：將 cos θ = 1/2 誤認成 30°。",
                  B: "正確原因：cos θ = 2/4 = 1/2 ⇒ θ = 60°。",
                  C: "錯誤原因：計算 |n₁| 時漏開根或算錯內積致誤得 √2/2。",
                  D: "錯誤原因：算內積時漏掉第三項 √2 × √2 = 2，誤得 1 − 1 = 0 而以為垂直。"
                }
              }
            },
            {
              id: "m2-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測標準",
              stem: "求空間中點 A(1, 2, 3) 到平面 E：x + 2y − 2z = 8 的垂直距離為何？",
              options: [
                { label: "A", text: "3" },
                { label: "B", text: "7/3" },
                { label: "C", text: "9" },
                { label: "D", text: "1" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：將平面整理為一般式 x + 2y − 2z − 8 = 0，法向量長度 |n| = √(1² + 2² + (−2)²) = √9 = 3。",
                  "步驟 2：代入點 A(1, 2, 3)：d = |1(1) + 2(2) − 2(3) − 8| / 3 = |1 + 4 − 6 − 8| / 3 = |−9| / 3 = 3。"
                ],
                conceptBasis: "點到平面距離公式 d = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)。",
                optionAnalysis: {
                  A: "正確原因：分子 |−9| = 9 除以法向量長 3 得距離為 3。",
                  B: "錯誤原因：未先將右式常數 8 移項變為 −8，誤算成 |1 + 4 − 6 + 8|/3 = 7/3。",
                  C: "錯誤原因：忘記除以法向量長度 |n| = 3。",
                  D: "錯誤原因：代入係數 −2(3) 正負號算錯導致分子偏小。"
                }
              }
            },
            {
              id: "m2-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考",
              stem: "空間直線 L：(x − 1)/2 = (y + 1)/(−1) = (z − 2)/1 與平面 E：2x + y − z = 5 相交於點 Q，則交點 Q 的坐標為何？",
              options: [
                { label: "A", text: "(5, −3, 4)" },
                { label: "B", text: "(−3, 1, 0)" },
                { label: "C", text: "(7, 2, 5)" },
                { label: "D", text: "(7, −4, 5)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：將直線 L 寫成參數式：x = 1 + 2t，y = −1 − t，z = 2 + t（t ∈ ℝ）。",
                  "步驟 2：代入平面 E：2(1 + 2t) + (−1 − t) − (2 + t) = 5 ⇒ (2 − 1 − 2) + (4 − 1 − 1)t = 5 ⇒ 2t − 1 = 5 ⇒ t = 3。",
                  "步驟 3：代回參數式得 Q = (1 + 6, −1 − 3, 2 + 3) = (7, −4, 5)。驗算 2(7) + (−4) − 5 = 5，完全成立。"
                ],
                conceptBasis: "將直線比例式轉參數式代入平面方程式解唯一參數 t。",
                optionAnalysis: {
                  A: "錯誤原因：解 t 時將常數項合併錯成 2t + 1 = 5 得 t = 2，算出 (5, −3, 4) 不在平面上。",
                  B: "錯誤原因：移項變號錯誤解出 t = −2。",
                  C: "錯誤原因：誤把 y + 1 = −t 寫成 y = −1 + t，導致 y 坐標算成 2。",
                  D: "正確原因：t = 3 代回得 (7, −4, 5)，同時滿足直線與平面方程式。"
                }
              }
            },
            {
              id: "m2-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "求空間兩歪斜線 L₁：(x, y, z) = (t, 1, 0) 與 L₂：(x, y, z) = (0, s, 2)（t, s ∈ ℝ）之間的最短距離為何？",
              options: [
                { label: "A", text: "√5" },
                { label: "B", text: "1" },
                { label: "C", text: "2" },
                { label: "D", text: "√2" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：讀取起點與方向向量：L₁ 過 P₁(0, 1, 0)、d₁ = (1, 0, 0)；L₂ 過 P₂(0, 0, 2)、d₂ = (0, 1, 0)。",
                  "步驟 2：公垂方向向量 n = d₁ × d₂ = (0, 0, 1)，連線向量 P₁P₂ = (0, −1, 2)。",
                  "步驟 3：最短距離 d = |P₁P₂ · n| / |n| = |0 + 0 + 2| / 1 = 2（直觀驗證：L₁ 在平面 z = 0，L₂ 在平面 z = 2，兩平行平面間距即 2）。"
                ],
                conceptBasis: "歪斜線最短距離公式 d = |P₁P₂ · (d₁ × d₂)| / |d₁ × d₂|。",
                optionAnalysis: {
                  A: "錯誤原因：直接計算兩任意起點 P₁(0,1,0) 與 P₂(0,0,2) 的距離 √(0+1+4) = √5，該連線並非公垂線。",
                  B: "錯誤原因：僅取 y 坐標差 |1 − 0| = 1。",
                  C: "正確原因：公垂線連接 (0,1,0) 與 (0,1,2)，最短距離確為 2。",
                  D: "錯誤原因：公式分母誤多除 √2。"
                }
              }
            },
            {
              id: "m2-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測進階",
              stem: "在空間直角坐標系中，已知四點 O(0, 0, 0)、A(2, 1, 0)、B(0, 3, 1)、C(1, 0, 2)，則四面體 OABC 的體積為何？",
              options: [
                { label: "A", text: "13" },
                { label: "B", text: "13/6" },
                { label: "C", text: "11/6" },
                { label: "D", text: "13/3" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：以 OA = (2, 1, 0)、OB = (0, 3, 1)、OC = (1, 0, 2) 排成三階行列式。",
                  "步驟 2：沿第一列展開：Δ = 2(3×2 − 1×0) − 1(0×2 − 1×1) + 0 = 2(6) − 1(−1) = 12 + 1 = 13。",
                  "步驟 3：四面體體積為平行六面體體積的 1/6，故 V = (1/6)|13| = 13/6。"
                ],
                conceptBasis: "四面體 OABC 體積 V = (1/6)|det(OA, OB, OC)|。",
                optionAnalysis: {
                  A: "錯誤原因：忘記乘以 1/6，13 是三向量張成平行六面體的體積。",
                  B: "正確原因：三階行列式值為 13，乘以四面體係數 1/6 得 13/6。",
                  C: "錯誤原因：展開第二項 −1(0 − 1) 時負負得正算成 −1，誤得 12 − 1 = 11。",
                  D: "錯誤原因：誤把四面體體積係數記成 1/3（漏乘底面三角形係數 1/2）。"
                }
              }
            },
            {
              id: "m2-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科／線代延伸",
              stem: "[超綱延伸] 已知三元一次聯立方程組 { x + y + z = 2，2x + 3y + z = 5，x + 2y + kz = 3 } 有無限多組解（幾何上三平面交於同一直線），則實數 k 之值為何？",
              options: [
                { label: "A", text: "0" },
                { label: "B", text: "1" },
                { label: "C", text: "−1" },
                { label: "D", text: "2" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：有無限多組解的必要條件是係數行列式 Δ = 0。",
                  "步驟 2：展開三階係數行列式：Δ = 1(3k − 2) − 1(2k − 1) + 1(4 − 3) = 3k − 2 − 2k + 1 + 1 = k。",
                  "步驟 3：令 Δ = 0 得 k = 0。代回檢驗：式(2) − 式(1) 得 x + 2y = 3，恰與 k = 0 時的式(3) 完全重合，確交於一直線有無窮多解。"
                ],
                conceptBasis: "三元方程組克拉瑪判別法：無窮多解必滿足係數行列式 Δ = 0 且方程相容。",
                optionAnalysis: {
                  A: "正確原因：Δ = k = 0 且三平面確相容共線。",
                  B: "錯誤原因：展開行列式常數項加減出錯，誤算為 Δ = k − 1 = 0。",
                  C: "錯誤原因：第三項 1(4 − 3) 正負號算反成 −1，誤解 k = −1。",
                  D: "錯誤原因：當 k = 2 時 Δ = 2 ≠ 0，方程組有唯一解而非無限多組解。"
                }
              }
            }
          ]
        },
        {
          id: "m2-2-u2",
          gradeId: "m2",
          gradeLabel: "高二",
          semesterId: "m2-2",
          semesterLabel: "二下",
          bookLabel: "數學 4A／4B",
          track: "數A・含數B",
          code: "Ch2",
          title: "條件機率、貝氏定理與矩陣",
          subtitle: "條件機率與獨立性、貝氏定理、矩陣乘法與旋轉鏡射線性變換、轉移矩陣與反矩陣",
          examTags: ["學測必考", "貝氏素養", "旋轉與轉移矩陣"],
          summary:
            "理解條件機率的樣本空間縮減意義與獨立事件判別，精通貝氏定理逆推事後機率；並掌握矩陣運算、二階反矩陣、旋轉與鏡射線性變換及馬可夫轉移矩陣穩定狀態。",
          lessons: {
            basic: {
              focus: "區分條件機率、獨立與互斥事件，能繪製貝氏機率樹狀圖，並正確執行矩陣列乘行運算。",
              keyPoints: [
                {
                  heading: "條件機率與獨立事件判定",
                  content:
                    "已知事件 B 發生條件下，事件 A 發生的機率為 P(A | B) = P(A ∩ B) / P(B)（等同將樣本空間由全體 S 縮小為 B）。若 P(A ∩ B) = P(A)P(B)（或 P(A | B) = P(A)），則稱 A, B 為獨立事件。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>&#x2223;</mo><mi>B</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>&#x2229;</mo><mi>B</mi><mo>)</mo></mrow><mrow><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></mrow></mfrac><mo>,</mo><mspace width="0.8em"/><mi>A</mi><mo>,</mo><mi>B</mi><mtext> 獨立</mtext><mo>&#x21D4;</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>&#x2229;</mo><mi>B</mi><mo>)</mo><mo>=</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></mrow></math>`,
                  svgCaption: "條件機率 P(A|B) 將分母縮限至 B 圓內；獨立代表 B 的發生不改變 A 的比例",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="條件機率文氏圖與獨立事件比較" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><clipPath id="m2u5-s1-clip"><circle cx="164" cy="136" r="52"/></clipPath></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="232" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="262" y="40" width="200" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="106" cy="136" r="52" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2"/><circle cx="164" cy="136" r="52" fill="#dcfce7" fill-opacity="0.55" stroke="#059669" stroke-width="2"/><circle cx="106" cy="136" r="52" fill="#4f46e5" fill-opacity="0.35" clip-path="url(#m2u5-s1-clip)"/><rect x="278" y="54" width="168" height="76" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/><rect x="278" y="138" width="168" height="76" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">條件機率樣本空間縮減與獨立 vs 互斥</text><text x="86" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">A</text><text x="184" y="140" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">B</text><text x="135" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">A∩B</text><text x="134" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">P(A|B) = 紫色區 ÷ 綠色 B 圓</text><text x="362" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">獨立事件（互不影響）</text><text x="362" y="95" text-anchor="middle" font-size="10" fill="#1e40af">P(A∩B) = P(A)·P(B)</text><text x="362" y="116" text-anchor="middle" font-size="10" fill="#1e40af">必有交集（若機率皆 &gt; 0）</text><text x="362" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">互斥事件（水火不容）</text><text x="362" y="179" text-anchor="middle" font-size="10" fill="#991b1b">A ∩ B = ∅ ⇒ P(A∩B) = 0</text><text x="362" y="200" text-anchor="middle" font-size="10" fill="#991b1b">非零機率下：互斥必不獨立！</text></g></svg>`
                },
                {
                  heading: "貝氏定理與機率樹狀圖逆推",
                  content:
                    "當已知「結果發生（例如快篩呈陽性）」，要反推「源自某個原因（真正患病）」的事後機率時，必用貝氏定理。解題最快法門是畫兩層樹狀圖：分子放「目標路徑積」，分母放「所有通往同一結果的路徑積總和」。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>(</mo><mi>D</mi><mo>&#x2223;</mo><mo>+</mo><mo>)</mo><mo>=</mo><mfrac><mrow><mi>P</mi><mo>(</mo><mi>D</mi><mo>)</mo><mi>P</mi><mo>(</mo><mo>+</mo><mo>&#x2223;</mo><mi>D</mi><mo>)</mo></mrow><mrow><mi>P</mi><mo>(</mo><mi>D</mi><mo>)</mo><mi>P</mi><mo>(</mo><mo>+</mo><mo>&#x2223;</mo><mi>D</mi><mo>)</mo><mo>+</mo><mi>P</mi><mo>(</mo><msup><mi>D</mi><mo>&#x2032;</mo></msup><mo>)</mo><mi>P</mi><mo>(</mo><mo>+</mo><mo>&#x2223;</mo><msup><mi>D</mi><mo>&#x2032;</mo></msup><mo>)</mo></mrow></mfrac></mrow></math>`,
                  svgCaption: "醫療快篩貝氏樹狀圖：低盛行率（1%）下，即使靈敏度 90%，陽性真正患病率僅 2/13 ≈ 15.4%",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="貝氏定理醫療快篩機率樹狀圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u5-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="38" width="444" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="48" cy="132" r="5" fill="#1e293b"/><line x1="53" y1="130" x2="144" y2="86" stroke="#dc2626" stroke-width="2.2"/><line x1="53" y1="134" x2="144" y2="176" stroke="#059669" stroke-width="2.2"/><rect x="146" y="70" width="76" height="28" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/><rect x="146" y="162" width="76" height="28" rx="6" fill="#dcfce7" stroke="#059669" stroke-width="1.4"/><line x1="222" y1="80" x2="310" y2="62" stroke="#dc2626" stroke-width="2.2"/><line x1="222" y1="88" x2="310" y2="108" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,2"/><line x1="222" y1="172" x2="310" y2="154" stroke="#d97706" stroke-width="2.2"/><line x1="222" y1="180" x2="310" y2="198" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3,2"/><rect x="314" y="48" width="136" height="28" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/><rect x="314" y="84" width="136" height="46" rx="5" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.2"/><rect x="314" y="140" width="136" height="28" rx="5" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">貝氏定理樹狀圖：快篩陽性之真正患病率</text><text x="92" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">0.01</text><text x="92" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">0.99</text><text x="184" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">患病 D</text><text x="184" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">健康 D'</text><text x="266" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">陽性 0.90</text><text x="260" y="114" text-anchor="middle" font-size="10" fill="#64748b">陰性 0.10</text><text x="266" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">偽陽 0.05</text><text x="266" y="206" text-anchor="middle" font-size="10" fill="#64748b">陰性 0.95</text><text x="382" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">真陽 = 0.0090</text><text x="382" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">偽陽 = 0.0495</text><text x="382" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#3730a3">P(D|+) = 0.009/0.0585</text><text x="382" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#4338ca">= 2/13 ≈ 15.4%</text></g></svg>`
                }
              ],
              quickCheck:
                "矩陣乘法沒有交換律（AB ≠ BA）也沒有消去律；二階反矩陣口訣：「主對角互換、副對角變號、除以行列式 det(A)」！"
            },
            standard: {
              focus: "精通二階旋轉與鏡射矩陣之幾何合成、反矩陣求解，以及馬可夫鏈轉移矩陣的長期穩定態。",
              keyPoints: [
                {
                  heading: "二階線性變換：旋轉矩陣與鏡射矩陣",
                  content:
                    "以原點為中心逆時針旋轉 θ 的矩陣為 R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]；對過原點與 x 軸正向夾角 φ 之直線鏡射的矩陣為 M(φ) = [[cos 2φ, sin 2φ], [sin 2φ, −cos 2φ]]。連續變換「先 A 後 B」對應矩陣左乘 BA！",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>R</mi><mo>(</mo><mi>&#x03B8;</mi><mo>)</mo><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mi>cos</mi><mi>&#x03B8;</mi></mtd><mtd><mo>&#x2212;</mo><mi>sin</mi><mi>&#x03B8;</mi></mtd></mtr><mtr><mtd><mi>sin</mi><mi>&#x03B8;</mi></mtd><mtd><mi>cos</mi><mi>&#x03B8;</mi></mtd></mtr></mtable><mo>]</mo></mrow><mo>,</mo><mspace width="0.8em"/><mi>M</mi><mo>(</mo><mi>&#x03C6;</mi><mo>)</mo><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mi>cos</mi><mn>2</mn><mi>&#x03C6;</mi></mtd><mtd><mi>sin</mi><mn>2</mn><mi>&#x03C6;</mi></mtd></mtr><mtr><mtd><mi>sin</mi><mn>2</mn><mi>&#x03C6;</mi></mtd><mtd><mo>&#x2212;</mo><mi>cos</mi><mn>2</mn><mi>&#x03C6;</mi></mtd></mtr></mtable><mo>]</mo></mrow></mrow></math>`,
                  svgCaption: "左：逆時針旋轉 R(60°) 將 (2,0) 轉至 (1,√3)；右：再對 y=x 鏡射互換坐標得 (√3,1)",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="旋轉矩陣與鏡射矩陣線性變換幾何圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u5-s3-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="m2u5-s3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u5-s3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="214" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="248" y="40" width="214" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="42" y1="194" x2="216" y2="194" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u5-s3-axis)"/><line x1="72" y1="210" x2="72" y2="58" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u5-s3-axis)"/><path d="M 164 194 A 92 92 0 0 0 118 114.3" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="72" y1="194" x2="160" y2="194" stroke="#2563eb" stroke-width="2.4" marker-end="url(#m2u5-s3-blue)"/><line x1="72" y1="194" x2="116" y2="117" stroke="#dc2626" stroke-width="2.6" marker-end="url(#m2u5-s3-red)"/><line x1="272" y1="194" x2="446" y2="194" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u5-s3-axis)"/><line x1="302" y1="210" x2="302" y2="58" stroke="#475569" stroke-width="1.4" marker-end="url(#m2u5-s3-axis)"/><line x1="302" y1="194" x2="416" y2="80" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5,3"/><circle cx="348" cy="114.3" r="4" fill="#2563eb"/><circle cx="381.7" cy="148" r="4" fill="#dc2626"/><line x1="348" y1="114.3" x2="381.7" y2="148" stroke="#059669" stroke-width="1.8" stroke-dasharray="3,2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">線性變換幾何：旋轉矩陣 R(θ) 與鏡射矩陣 M(φ)</text><text x="148" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">逆時針旋轉 60°</text><text x="166" y="210" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">P(2, 0)</text><text x="122" y="108" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">P'(1, √3)</text><text x="116" y="176" text-anchor="start" font-size="10" font-weight="700" fill="#4f46e5">60°</text><text x="364" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">對直線 y = x 鏡射</text><text x="422" y="92" text-anchor="start" font-size="10" fill="#64748b">y=x</text><text x="342" y="106" text-anchor="end" font-size="10" font-weight="700" fill="#2563eb">P'(1,√3)</text><text x="390" y="156" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">P''(√3,1)</text><text x="374" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">矩陣左乘合成：M · R</text></g></svg>`
                },
                {
                  heading: "二階反矩陣與轉移矩陣條件",
                  content:
                    "二階方陣 A = [[a, b], [c, d]] 存在反矩陣的充要條件為 det(A) = ad − bc ≠ 0。轉移矩陣 M 須滿足「每個元素皆非負」且「每一行（直行）元素總和必為 1」；第 n 期狀態向量為 Xₙ = Mⁿ X₀。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>A</mi><mrow><mo>&#x2212;</mo><mn>1</mn></mrow></msup><mo>=</mo><mfrac><mn>1</mn><mrow><mi>a</mi><mi>d</mi><mo>&#x2212;</mo><mi>b</mi><mi>c</mi></mrow></mfrac><mrow><mo>[</mo><mtable><mtr><mtd><mi>d</mi></mtd><mtd><mo>&#x2212;</mo><mi>b</mi></mtd></mtr><mtr><mtd><mo>&#x2212;</mo><mi>c</mi></mtd><mtd><mi>a</mi></mtd></mtr></mtable><mo>]</mo></mrow></mrow></math>`
                }
              ],
              examTrend:
                "學測近年熱愛「醫療篩檢／網路垃圾郵件貝氏推理」以及「超商市占／生態遷移馬可夫鏈轉移矩陣」與「旋轉伸縮複合變換求面積倍率」。"
            },
            advanced: {
              focus: "解析馬可夫鏈穩定狀態收斂與線性變換面積倍率 |det(A)|，並延伸凱萊-漢密頓定理降次求矩陣高次方。",
              keyPoints: [
                {
                  heading: "轉移矩陣的長期穩定狀態",
                  content:
                    "對正則轉移矩陣 M（元素全為正，或某次方全為正），無論初始市占 X₀ 為何，經足夠多期後 Xₙ = Mⁿ X₀ 必收斂至唯一穩定狀態向量 X*，滿足 MX* = X* 且各分量總和為 1。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>M</mi><msup><mi>X</mi><mo>*</mo></msup><mo>=</mo><msup><mi>X</mi><mo>*</mo></msup><mo>,</mo><mspace width="0.8em"/><mrow><mo>[</mo><mtable><mtr><mtd><mn>0.8</mn></mtd><mtd><mn>0.3</mn></mtd></mtr><mtr><mtd><mn>0.2</mn></mtd><mtd><mn>0.7</mn></mtd></mtr></mtable><mo>]</mo></mrow><mrow><mo>[</mo><mtable><mtr><mtd><mi>x</mi></mtd></mtr><mtr><mtd><mi>y</mi></mtd></mtr></mtable><mo>]</mo></mrow><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mi>x</mi></mtd></mtr><mtr><mtd><mi>y</mi></mtd></mtr></mtable><mo>]</mo></mrow><mo>&#x21D2;</mo><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo><mo>=</mo><mo>(</mo><mn>0.6</mn><mo>,</mo><mn>0.4</mn><mo>)</mo></mrow></math>`,
                  isExtended: false,
                  svgCaption: "甲、乙兩超商轉移圖：流出量 0.2x 與流入量 0.3y 達動態平衡時，市占收斂於 (0.6, 0.4)",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="馬可夫鏈轉移矩陣狀態圖與穩定收斂示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u5-s4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="m2u5-s4-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="444" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="144" cy="126" r="34" fill="#dbeafe" stroke="#2563eb" stroke-width="2.4"/><circle cx="336" cy="126" r="34" fill="#dcfce7" stroke="#059669" stroke-width="2.4"/><path d="M 176 110 Q 240 78 302 110" fill="none" stroke="#2563eb" stroke-width="2.4" marker-end="url(#m2u5-s4-blue)"/><path d="M 304 142 Q 240 174 178 142" fill="none" stroke="#059669" stroke-width="2.4" marker-end="url(#m2u5-s4-grn)"/><path d="M 118 104 C 66 64, 66 188, 116 148" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#m2u5-s4-blue)"/><path d="M 362 104 C 414 64, 414 188, 364 148" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#m2u5-s4-grn)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">馬可夫鏈轉移矩陣與長期穩定狀態</text><text x="144" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">甲超商</text><text x="144" y="142" text-anchor="middle" font-size="11" fill="#1e40af">x = 60%</text><text x="336" y="119" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">乙超商</text><text x="336" y="142" text-anchor="middle" font-size="11" fill="#065f46">y = 40%</text><text x="240" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">跳槽 0.2</text><text x="240" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">跳槽 0.3</text><text x="64" y="126" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">留存 0.8</text><text x="416" y="126" text-anchor="start" font-size="11" font-weight="700" fill="#059669">留存 0.7</text><text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">動態平衡：0.2x = 0.3y ⇒ x : y = 3 : 2</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "線性變換面積倍率 |det(A)| 與凱萊-漢密頓（Cayley-Hamilton）降次定理",
                  content:
                    "二階矩陣 T 將平面任意圖形映至新圖形時，新面積 = |det(T)| × 原面積（det < 0 代表定向翻轉如鏡射）。此外，任何二階矩陣必滿足自身特徵方程式 A² − tr(A)A + det(A)I = O（tr 為對角線和），可極速降次求 Aⁿ！",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>S</mi><mtext>新</mtext></msub><mo>=</mo><mo>|</mo><mi>det</mi><mo>(</mo><mi>T</mi><mo>)</mo><mo>|</mo><mo>&#x22C5;</mo><msub><mi>S</mi><mtext>原</mtext></msub><mo>,</mo><mspace width="0.8em"/><msup><mi>A</mi><mn>2</mn></msup><mo>&#x2212;</mo><mtext>tr</mtext><mo>(</mo><mi>A</mi><mo>)</mo><mi>A</mi><mo>+</mo><mi>det</mi><mo>(</mo><mi>A</mi><mo>)</mo><mi>I</mi><mo>=</mo><mi>O</mi></mrow></math>`,
                  svgCaption: "單位正方形經矩陣 T 映射為兩行向量張成平行四邊形，面積放大倍率恆為 |det(T)|",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二階矩陣線性變換面積倍率示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="m2u5-s5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="184" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="258" y="40" width="204" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="48" y1="184" x2="184" y2="184" stroke="#64748b" stroke-width="1.3"/><line x1="64" y1="200" x2="64" y2="68" stroke="#64748b" stroke-width="1.3"/><rect x="64" y="128" width="56" height="56" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><line x1="208" y1="132" x2="250" y2="132" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#m2u5-s5-arr)"/><line x1="278" y1="184" x2="446" y2="184" stroke="#64748b" stroke-width="1.3"/><line x1="296" y1="204" x2="296" y2="62" stroke="#64748b" stroke-width="1.3"/><polygon points="296,184 378,200 416,102 334,86" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 線性變換面積倍率：S新 = |det(T)| · S原</text><text x="110" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">變換前：單位正方形</text><text x="92" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">面積 = 1</text><text x="230" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">乘 T</text><text x="360" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">變換後：平行四邊形</text><text x="356" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">面積 = |det(T)|</text><text x="360" y="216" text-anchor="middle" font-size="10" fill="#475569">det = 0 時面積壓扁為 0（不可逆）</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "獨立事件 vs 互斥事件（學測最高頻文字陷阱）",
              compareTable: {
                headers: ["比較維度", "獨立事件", "互斥事件"],
                rows: [
                  ["定義公式", "P(A ∩ B) = P(A) · P(B)", "A ∩ B = ∅，故 P(A ∩ B) = 0"],
                  ["直觀意義", "B 發生與否完全不影響 A 的機率", "A 與 B 絕對不可能同時發生"],
                  ["並存關係（P(A), P(B) > 0）", "必不互斥（因交集機率 P(A)P(B) > 0）", "必不獨立（B 一發生 A 機率立刻掉成 0）"]
                ]
              },
              trapAlert:
                "切記：「互斥」是「最不獨立」的極端情況！只要 P(A) > 0 且 P(B) > 0，互斥與獨立絕對不可能同時成立！"
            },
            {
              title: "矩陣乘法與實數代數律的四大差異",
              compareTable: {
                headers: ["運算性質", "實數", "矩陣（陷阱！）"],
                rows: [
                  ["交換律", "ab = ba 恆成立", "AB ≠ BA（先轉再鏡射 ≠ 先鏡射再轉）"],
                  ["無零因子律", "ab = 0 ⇒ a = 0 或 b = 0", "兩非零矩陣相乘仍可能為零矩陣 O！"],
                  ["轉移矩陣行和", "無限制", "每一直「行（Column）」和必為 1，不可看成橫列和為 1"]
                ]
              },
              trapAlert:
                "展開矩陣平方 (A + B)² 時，必須寫成 A² + AB + BA + B²，絕不可合併為 A² + 2AB + B²（除非已知 AB = BA）！"
            }
          ],
          questions: [
            {
              id: "m2-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "擲一顆公正六面骰子一次，設事件 A 為「出現偶數點」、事件 B 為「點數不超過 3」，則條件機率 P(A | B) 為何？又事件 A 與 B 是否獨立？",
              options: [
                { label: "A", text: "P(A | B) = 1/3，不獨立" },
                { label: "B", text: "P(A | B) = 1/6，不獨立" },
                { label: "C", text: "P(A | B) = 1/2，獨立" },
                { label: "D", text: "P(A | B) = 1/3，獨立" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：列出樣本點：A = {2, 4, 6} ⇒ P(A) = 1/2；B = {1, 2, 3} ⇒ P(B) = 1/2；A ∩ B = {2} ⇒ P(A ∩ B) = 1/6。",
                  "步驟 2：條件機率 P(A | B) = P(A ∩ B) / P(B) = (1/6) / (1/2) = 1/3。",
                  "步驟 3：檢驗獨立性：因 P(A | B) = 1/3 ≠ 1/2 = P(A)（或 P(A∩B)=1/6 ≠ 1/4 = P(A)P(B)），故 A 與 B 不獨立。"
                ],
                conceptBasis: "條件機率公式 P(A | B) = P(A ∩ B) / P(B) 與獨立性判定 P(A | B) = P(A)。",
                optionAnalysis: {
                  A: "正確原因：在 {1,2,3} 三點中僅 2 為偶數得 1/3，且不等於原機率 1/2 故不獨立。",
                  B: "錯誤原因：直接把交集機率 P(A ∩ B) = 1/6 當成條件機率，忘記除以 P(B)。",
                  C: "錯誤原因：誤以為不超過 3 的點數中有一半是偶數。",
                  D: "錯誤原因：算對 1/3 卻未檢驗 1/3 是否等於 P(A) = 1/2 而誤判為獨立。"
                }
              }
            },
            {
              id: "m2-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某疾病在人群中的盛行率為 1%。使用某款快篩試劑檢驗時，真正患者呈陽性的機率為 90%，而健康者誤判為偽陽性的機率為 5%。若隨機抽檢一人呈陽性，則此人確實患病的機率為何？",
              options: [
                { label: "A", text: "9/10" },
                { label: "B", text: "18/19" },
                { label: "C", text: "2/13" },
                { label: "D", text: "1/11" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算兩條陽性路徑機率：真陽性 P(D ∩ +) = 0.01 × 0.90 = 0.009；偽陽性 P(D' ∩ +) = 0.99 × 0.05 = 0.0495。",
                  "步驟 2：總陽性機率 P(+) = 0.009 + 0.0495 = 0.0585。",
                  "步驟 3：由貝氏定理：P(D | +) = 0.009 / 0.0585 = 90 / 585 = 2 / 13（約 15.4%）。"
                ],
                conceptBasis: "貝氏定理 P(D | +) = P(D ∩ +) / [P(D ∩ +) + P(D' ∩ +)]。",
                optionAnalysis: {
                  A: "錯誤原因：犯了「基礎機率謬誤」，直接將 P(+ | D) = 90% 當成 P(D | +)。",
                  B: "錯誤原因：漏乘人群盛行率 1% 與 99%，誤算為 0.90 / (0.90 + 0.05) = 18/19。",
                  C: "正確原因：0.009 / (0.009 + 0.0495) = 90/585 = 2/13。",
                  D: "錯誤原因：誤將分母簡算錯或分子漏記小數位。"
                }
              }
            },
            {
              id: "m2-2-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "已知二階矩陣 A = [[1, 2], [0, 3]] 與 B = [[2, −1], [1, 4]]，則乘積矩陣 AB 為何？",
              options: [
                { label: "A", text: "[[2, 1], [1, 14]]" },
                { label: "B", text: "[[4, 7], [3, 12]]" },
                { label: "C", text: "[[2, −2], [0, 12]]" },
                { label: "D", text: "[[4, 9], [3, 12]]" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：依「左列乘右行」規則計算第一列：(1,1) = 1(2) + 2(1) = 4；(1,2) = 1(−1) + 2(4) = 7。",
                  "步驟 2：計算第二列：(2,1) = 0(2) + 3(1) = 3；(2,2) = 0(−1) + 3(4) = 12。",
                  "步驟 3：合寫得 AB = [[4, 7], [3, 12]]。"
                ],
                conceptBasis: "矩陣乘法規則：(AB)ᵢⱼ = A 第 i 列與 B 第 j 行內積，且不具交換律。",
                optionAnalysis: {
                  A: "錯誤原因：乘反順序算成 BA = [[2, 1], [1, 14]]。",
                  B: "正確原因：四個分量 (4, 7, 3, 12) 逐一由列乘行算得無誤。",
                  C: "錯誤原因：誤將兩矩陣對應位置元素直接相乘（Hadamard 積），非矩陣乘法。",
                  D: "錯誤原因：(1,2) 元把 1(−1) 誤算成 +1，得出 1 + 8 = 9。"
                }
              }
            },
            {
              id: "m2-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測標準",
              stem: "設二階方陣 A = [[3, 5], [1, 2]]，求其反矩陣 A⁻¹ 為何？",
              options: [
                { label: "A", text: "[[2, 5], [1, 3]]" },
                { label: "B", text: "[[−3, 5], [1, −2]]" },
                { label: "C", text: "[[3, −1], [−5, 2]]" },
                { label: "D", text: "[[2, −5], [−1, 3]]" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：先算行列式值 det(A) = 3×2 − 5×1 = 6 − 5 = 1 ≠ 0，故反矩陣存在。",
                  "步驟 2：依二階反矩陣口訣「主對角互換、副對角變號、除以 det(A)」：A⁻¹ = (1/1)[[2, −5], [−1, 3]] = [[2, −5], [−1, 3]]。",
                  "步驟 3：驗算 A·A⁻¹ = [[6−5, −15+15], [2−2, −5+6]] = [[1, 0], [0, 1]] = I。"
                ],
                conceptBasis: "二階反矩陣公式：[[a,b],[c,d]]⁻¹ = (1/(ad−bc))[[d,−b],[−c,a]]。",
                optionAnalysis: {
                  A: "錯誤原因：主對角雖互換，卻忘記將副對角線元素 5 與 1 加負號。",
                  B: "錯誤原因：將主對角線變號而未互換，副對角線反而未變號。",
                  C: "錯誤原因：誤取矩陣轉置後加負號。",
                  D: "正確原因：與原矩陣相乘恰得單位矩陣 I。"
                }
              }
            },
            {
              id: "m2-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考",
              stem: "將坐標平面上的點 P(2, 0) 先以原點為中心逆時針旋轉 60° 得 P'，再對直線 y = x 作鏡射得 P''，則 P'' 的坐標為何？",
              options: [
                { label: "A", text: "(√3, 1)" },
                { label: "B", text: "(1, √3)" },
                { label: "C", text: "(−√3, 1)" },
                { label: "D", text: "(1, −√3)" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：逆時針旋轉 60° 矩陣 R(60°) = [[1/2, −√3/2], [√3/2, 1/2]]，作用於 [2, 0]ᵀ 得 P' = [1, √3]ᵀ。",
                  "步驟 2：對直線 y = x（夾角 45°）鏡射矩陣 M(45°) = [[0, 1], [1, 0]]，作用於 [1, √3]ᵀ 使 x、y 坐標互換，得 P'' = (√3, 1)。"
                ],
                conceptBasis: "二階旋轉矩陣 R(θ) 與對 y = x 鏡射矩陣 [[0,1],[1,0]] 之合成運算。",
                optionAnalysis: {
                  A: "正確原因：先轉得 (1, √3) 再對 y = x 鏡射得 (√3, 1)。",
                  B: "錯誤原因：僅執行第一步旋轉 60°，忘記執行第二步對 y = x 鏡射。",
                  C: "錯誤原因：第一步誤用順時針旋轉矩陣（sin 60° 符號錯）致算出 (1, −√3) 再鏡射得 (−√3, 1)。",
                  D: "錯誤原因：第二步誤對 x 軸鏡射而非對直線 y = x 鏡射。"
                }
              }
            },
            {
              id: "m2-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某城市僅有甲、乙兩家超商，每月顧客留存與跳槽的轉移矩陣為 M = [[0.8, 0.3], [0.2, 0.7]]（第一列代表甲、第二列代表乙）。長期達穩定狀態時，甲、乙兩家超商之市占率 (x, y) 為何？",
              options: [
                { label: "A", text: "(0.4, 0.6)" },
                { label: "B", text: "(0.5, 0.5)" },
                { label: "C", text: "(0.6, 0.4)" },
                { label: "D", text: "(0.75, 0.25)" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：穩定狀態滿足 M[x, y]ᵀ = [x, y]ᵀ 且 x + y = 1。",
                  "步驟 2：由第一列得 0.8x + 0.3y = x ⇒ 0.2x = 0.3y ⇒ x : y = 3 : 2。",
                  "步驟 3：配合 x + y = 1，解得 x = 3/5 = 0.6，y = 2/5 = 0.4。"
                ],
                conceptBasis: "馬可夫鏈轉移矩陣穩定狀態方程式 MX = X（淨流出等於淨流入）。",
                optionAnalysis: {
                  A: "錯誤原因：將 0.2x = 0.3y 的比例誤反成 x : y = 2 : 3。",
                  B: "錯誤原因：誤以為任何雙品牌競爭長期必收斂至 50% vs 50%。",
                  C: "正確原因：0.8(0.6)+0.3(0.4) = 0.6 且 0.2(0.6)+0.7(0.4) = 0.4，完全收斂不變。",
                  D: "錯誤原因：誤以留存率 0.8 與 0.7 直接湊比例。"
                }
              }
            },
            {
              id: "m2-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測進階",
              stem: "坐標平面上一個面積為 6 的三角形，經由線性變換矩陣 T = [[2, 1], [−1, 3]] 映射為新三角形，求新三角形之面積為何？",
              options: [
                { label: "A", text: "30" },
                { label: "B", text: "42" },
                { label: "C", text: "36" },
                { label: "D", text: "21" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：線性變換的面積放大倍率恆等於變換矩陣行列式的絕對值 |det(T)|。",
                  "步驟 2：計算 det(T) = 2×3 − 1×(−1) = 6 + 1 = 7。",
                  "步驟 3：新面積 = 原面積 × |det(T)| = 6 × 7 = 42。"
                ],
                conceptBasis: "平面線性變換面積縮放定理：S新 = |det(T)| · S原。",
                optionAnalysis: {
                  A: "錯誤原因：計算 det(T) 時將 −1×(−1) 誤算成 −1，得 6 − 1 = 5，算出 6×5 = 30。",
                  B: "正確原因：|det(T)| = 7，故新面積為 6 × 7 = 42。",
                  C: "錯誤原因：漏算副對角線項，只取主對角線積 2×3 = 6 而得 36。",
                  D: "錯誤原因：誤以為求三角形新面積還需要再乘一次 1/2，算出 42/2 = 21。"
                }
              }
            },
            {
              id: "m2-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 線代／分科延伸",
              stem: "[超綱延伸] 設二階方陣 A = [[2, 1], [−1, 0]]，利用凱萊-漢密頓定理（A² − tr(A)A + det(A)I = O），求矩陣四次方 A⁴ 為何？",
              options: [
                { label: "A", text: "[[16, 1], [1, 0]]" },
                { label: "B", text: "[[4, 3], [−3, −2]]" },
                { label: "C", text: "[[5, 4], [4, 3]]" },
                { label: "D", text: "[[5, 4], [−4, −3]]" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算跡數 tr(A) = 2 + 0 = 2，行列式 det(A) = 2(0) − 1(−1) = 1。",
                  "步驟 2：由凱萊-漢密頓定理：A² − 2A + I = O ⇒ (A − I)² = O。令 N = A − I = [[1, 1], [−1, −1]]，則 N² = O。",
                  "步驟 3：由二項式展開 A⁴ = (I + N)⁴ = I + 4N + 0 = [[1, 0], [0, 1]] + [[4, 4], [−4, −4]] = [[5, 4], [−4, −3]]（亦可直接平方兩次驗算確認）。"
                ],
                conceptBasis: "凱萊-漢密頓定理與冪零矩陣分解 A = I + N（N² = O ⇒ Aⁿ = I + nN）。",
                optionAnalysis: {
                  A: "錯誤原因：誤對矩陣每個元素各自四次方，嚴重違反矩陣乘法定義。",
                  B: "錯誤原因：算出的是 A³ = I + 3N = [[4, 3], [−3, −2]]，少乘了一次。",
                  C: "錯誤原因：第二列加上 4N 時正負號計算錯誤。",
                  D: "正確原因：A² = [[3,2],[−2,−1]]，再平方得 A⁴ = [[5,4],[−4,−3]]，與 I + 4N 完全吻合。"
                }
              }
            }
          ]
        },
        {
          id: "m2-2-u3",
          gradeId: "m2",
          gradeLabel: "高二",
          semesterId: "m2-2",
          semesterLabel: "二下",
          bookLabel: "數學 4B 專屬",
          track: "數B專屬",
          code: "Ch3",
          title: "數 B 專屬核心：圓錐截痕、球面經緯度與單點透視",
          subtitle: "平面截圓錐得四種曲線、地球經緯度與大圓航線弧長、單點透視消失點與黃金比例／螺線",
          examTags: ["學測數B專屬", "跨領域美學", "大圓航線與透視"],
          summary:
            "專攻 108 課綱數 B 獨有三大視覺與應用核心：以平面傾斜角分類直圓錐截痕、比較地球大圓最短航線與緯線小圓弧長，以及單點透視消失點比例與黃金比例對數螺線。",
          lessons: {
            basic: {
              focus: "辨識平面截直圓錐面所得四種圓錐曲線，並建立地球經線（大圓）與緯線（小圓）的弧長計算觀念。",
              keyPoints: [
                {
                  heading: "平面截直圓錐面得四種圓錐曲線",
                  content:
                    "設直圓錐母線與中心軸的半頂角為 α，一「不通過頂點」的平面 E 與中心軸之夾角為 β：(1) β = 90°（垂直中心軸）得圓；(2) α < β < 90° 得橢圓；(3) β = α（平行一條母線）得拋物線；(4) 0° ≤ β < α（同時截過上下兩錐）得雙曲線。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>&#x03B2;</mi><mo>=</mo><mn>90</mn><mo>&#x00B0;</mo><mtext> 圓</mtext><mspace width="0.5em"/><mo>|</mo><mspace width="0.5em"/><mi>&#x03B1;</mi><mo>&lt;</mo><mi>&#x03B2;</mi><mo>&lt;</mo><mn>90</mn><mo>&#x00B0;</mo><mtext> 橢圓</mtext><mspace width="0.5em"/><mo>|</mo><mspace width="0.5em"/><mi>&#x03B2;</mi><mo>=</mo><mi>&#x03B1;</mi><mtext> 拋物線</mtext><mspace width="0.5em"/><mo>|</mo><mspace width="0.5em"/><mi>&#x03B2;</mi><mo>&lt;</mo><mi>&#x03B1;</mi><mtext> 雙曲線</mtext></mrow></math>`,
                  svgCaption: "截平面與中心軸夾角 β 逐步減小時，截痕依序由圓、橢圓、拋物線演變為雙曲線",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平面截直圓錐得四種圓錐曲線示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="16" y="42" width="106" height="180" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="130" y="42" width="106" height="180" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="244" y="42" width="106" height="180" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="358" y="42" width="106" height="180" rx="7" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><polygon points="69,122 36,184 102,184" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/><polygon points="69,122 44,74 94,74" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/><ellipse cx="69" cy="158" rx="19" ry="5" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><polygon points="183,122 150,184 216,184" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/><polygon points="183,122 158,74 208,74" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/><ellipse cx="183" cy="158" rx="22" ry="7" transform="rotate(-18 183 158)" fill="#dcfce7" stroke="#059669" stroke-width="2.2"/><polygon points="297,122 264,184 330,184" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/><polygon points="297,122 272,74 322,74" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/><path d="M 282 184 Q 297 132 318 184" fill="none" stroke="#d97706" stroke-width="2.5"/><polygon points="411,122 378,184 444,184" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/><polygon points="411,122 386,74 436,74" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/><path d="M 398 74 Q 411 108 424 74" fill="none" stroke="#dc2626" stroke-width="2.5"/><path d="M 394 184 Q 411 140 428 184" fill="none" stroke="#dc2626" stroke-width="2.5"/><g class="svg-anno"><text x="240" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">平面截直圓錐（不通過頂點）：四種圓錐曲線</text><text x="69" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">圓</text><text x="69" y="208" text-anchor="middle" font-size="10" fill="#1e40af">β = 90°</text><text x="183" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">橢圓</text><text x="183" y="208" text-anchor="middle" font-size="10" fill="#065f46">α &lt; β &lt; 90°</text><text x="297" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">拋物線</text><text x="297" y="208" text-anchor="middle" font-size="10" fill="#92400e">β = α (平行母線)</text><text x="411" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">雙曲線</text><text x="411" y="208" text-anchor="middle" font-size="10" fill="#991b1b">β &lt; α (截上下錐)</text></g></svg>`
                },
                {
                  heading: "地球經緯度、緯線半徑與大圓最短航線",
                  content:
                    "地球半徑為 R 時，赤道與所有經線均為半徑 R 的「大圓」（球心即圓心）；球面上兩點最短距離恆沿通過兩點之大圓劣弧！而緯度 φ 的緯線是「小圓」，其半徑縮小為 r = R cos φ，故跨洋航線常北偏近極區沿大圓飛行更省油。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>r</mi><mtext>緯線</mtext></msub><mo>=</mo><mi>R</mi><mi>cos</mi><mi>&#x03C6;</mi><mo>,</mo><mspace width="0.8em"/><msub><mi>s</mi><mtext>大圓</mtext></msub><mo>=</mo><mi>R</mi><mi>&#x03B8;</mi><mo>,</mo><mspace width="0.8em"/><mi>P</mi><mo>=</mo><mi>R</mi><mo>(</mo><mi>cos</mi><mi>&#x03C6;</mi><mi>cos</mi><mi>&#x03BB;</mi><mo>,</mo><mi>cos</mi><mi>&#x03C6;</mi><mi>sin</mi><mi>&#x03BB;</mi><mo>,</mo><mi>sin</mi><mi>&#x03C6;</mi><mo>)</mo></mrow></math>`,
                  svgCaption: "北緯 φ 緯線小圓半徑為 R cos φ；從東經 120° 至西經 60° 飛越北極大圓遠短於沿緯線",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地球經緯度與大圓航線弧長對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="244" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="274" y="40" width="188" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="140" cy="134" r="72" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><ellipse cx="140" cy="134" rx="72" ry="18" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/><ellipse cx="140" cy="96" rx="61" ry="13" fill="none" stroke="#d97706" stroke-width="2.2"/><line x1="140" y1="62" x2="140" y2="206" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/><path d="M 79 96 A 72 72 0 0 1 201 96" fill="none" stroke="#dc2626" stroke-width="2.8"/><circle cx="140" cy="134" r="3" fill="#1e293b"/><circle cx="140" cy="62" r="3.5" fill="#dc2626"/><circle cx="79" cy="96" r="3.8" fill="#059669"/><circle cx="201" cy="96" r="3.8" fill="#059669"/><line x1="140" y1="134" x2="201" y2="96" stroke="#2563eb" stroke-width="1.5"/><line x1="140" y1="96" x2="201" y2="96" stroke="#d97706" stroke-width="1.6"/><rect x="288" y="54" width="160" height="76" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/><rect x="288" y="138" width="160" height="76" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">地球經緯度：大圓最短航線 vs 緯線小圓</text><text x="140" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">北極 N</text><text x="64" y="94" text-anchor="end" font-size="10" font-weight="700" fill="#047857">A</text><text x="216" y="94" text-anchor="start" font-size="10" font-weight="700" fill="#047857">B</text><text x="172" y="90" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">r = R cos φ</text><text x="178" y="124" text-anchor="middle" font-size="10" fill="#2563eb">R</text><text x="140" y="158" text-anchor="middle" font-size="10" fill="#475569">赤道（大圓）</text><text x="368" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">紅色：大圓最短航線</text><text x="368" y="95" text-anchor="middle" font-size="10" fill="#991b1b">經北極跨越圓心角 60°</text><text x="368" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">弧長 = πR / 3</text><text x="368" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">橘色：北緯 60° 緯線</text><text x="368" y="179" text-anchor="middle" font-size="10" fill="#92400e">小圓半徑 r = R/2 繞 180°</text><text x="368" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">弧長 = πR / 2（較長！）</text></g></svg>`
                }
              ],
              quickCheck:
                "緯線半徑乘 cos(緯度)！求同緯線兩點經度差 180° 的大圓距離，直接經過極點算「(90°−緯度)×2」最快最準！"
            },
            standard: {
              focus: "掌握單點透視消失點與相似三角形投影公式，以及黃金比例 φ 與對數螺線之幾何美學。",
              keyPoints: [
                {
                  heading: "單點透視法：視平線、消失點與投影高度比例",
                  content:
                    "文藝復興繪畫與 3D 電腦繪圖核心為中心投影：與畫面垂直的一組平行線（如鐵軌、走廊柱列）延伸後必收斂於視平線上的「消失點（滅點 VP）」。由相似三角形得，實體高 H、距畫面 L、視點距畫面 d 時，畫面投影高 h = H · d / (d + L)。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>h</mi><mo>=</mo><mi>H</mi><mo>&#x22C5;</mo><mfrac><mi>d</mi><mrow><mi>d</mi><mo>+</mo><mi>L</mi></mrow></mfrac><mspace width="0.8em"/><mtext>（近大遠小：與「距視點總距離」成反比）</mtext></mrow></math>`,
                  svgCaption: "單點透視圖：兩側平行線交會於視平線消失點 VP，等高柱列依 d/(d+L) 比例縮小",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="單點透視消失點與近大遠小比例示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="444" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="28" y1="112" x2="452" y2="112" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4"/><line x1="240" y1="112" x2="36" y2="216" stroke="#2563eb" stroke-width="2"/><line x1="240" y1="112" x2="444" y2="216" stroke="#2563eb" stroke-width="2"/><line x1="240" y1="112" x2="36" y2="52" stroke="#6366f1" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="240" y1="112" x2="444" y2="52" stroke="#6366f1" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="88" y1="67" x2="88" y2="189" stroke="#dc2626" stroke-width="3.2"/><line x1="156" y1="87" x2="156" y2="155" stroke="#059669" stroke-width="2.8"/><line x1="392" y1="67" x2="392" y2="189" stroke="#dc2626" stroke-width="3.2"/><line x1="324" y1="87" x2="324" y2="155" stroke="#059669" stroke-width="2.8"/><circle cx="240" cy="112" r="5" fill="#dc2626"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">單點透視法：視平線、消失點（VP）與近大遠小</text><text x="240" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">消失點 VP</text><text x="444" y="106" text-anchor="end" font-size="10" font-weight="700" fill="#64748b">視平線（地平線）</text><text x="88" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">近柱 h甲</text><text x="156" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">遠柱 h乙</text><text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">h甲 : h乙 = (d+L乙) : (d+L甲)</text><text x="392" y="206" text-anchor="middle" font-size="10" fill="#475569">平行路面線匯於 VP</text></g></svg>`
                },
                {
                  heading: "數 B 跨領域素養：圓錐退化情形整理",
                  content:
                    "若截平面 E「恰通過直圓錐頂點」，原本的四種圓錐曲線會退化：β > α 退化為「一點」；β = α（切於母線）退化為「一直線」；β < α 退化為「兩相交直線」。審題時務必先看平面是否通過頂點！",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>過頂點退化：</mtext><mi>&#x03B2;</mi><mo>&gt;</mo><mi>&#x03B1;</mi><mo>&#x2192;</mo><mtext>一點</mtext><mspace width="0.5em"/><mo>|</mo><mspace width="0.5em"/><mi>&#x03B2;</mi><mo>=</mo><mi>&#x03B1;</mi><mo>&#x2192;</mo><mtext>一直線</mtext><mspace width="0.5em"/><mo>|</mo><mspace width="0.5em"/><mi>&#x03B2;</mi><mo>&lt;</mo><mi>&#x03B1;</mi><mo>&#x2192;</mo><mtext>兩相交直線</mtext></mrow></math>`
                }
              ],
              examTrend:
                "學測數 B 幾乎每年必考「飛機大圓航線與經緯度坐標」、「單點透視路燈／相片建築高度推算」及「黃金比例矩形與 A4 紙（√2 白銀比例）比較」。"
            },
            advanced: {
              focus: "深入黃金比例與黃金螺線自相似性，並以立體幾何丹德林雙球（Dandelin Spheres）嚴格證明圓錐截痕定義。",
              keyPoints: [
                {
                  heading: "黃金比例 φ、黃金矩形與對數螺線",
                  content:
                    "寬 1、長 φ 的黃金矩形切去邊長 1 的正方形後，剩餘小矩形與原矩形相似，即 φ / 1 = 1 / (φ − 1) ⇒ φ² − φ − 1 = 0，解得 φ = (1 + √5)/2 ≈ 1.618。不斷切正方形並以四分之一圓弧連接對角，即形成逼近鸚鵡螺外殼的黃金螺線。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>&#x03C6;</mi><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><msqrt><mn>5</mn></msqrt></mrow><mn>2</mn></mfrac><mo>&#x2248;</mo><mn>1.618</mn><mo>,</mo><mspace width="0.8em"/><msup><mi>&#x03C6;</mi><mn>2</mn></msup><mo>=</mo><mi>&#x03C6;</mi><mo>+</mo><mn>1</mn><mo>,</mo><mspace width="0.8em"/><mfrac><mn>1</mn><mi>&#x03C6;</mi></mfrac><mo>=</mo><mi>&#x03C6;</mi><mo>&#x2212;</mo><mn>1</mn></mrow></math>`,
                  isExtended: false,
                  svgCaption: "黃金矩形遞迴切割出正方形並繪四分之一圓弧，構成自相似的黃金螺線",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="黃金矩形與黃金螺線自相似示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="268" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="298" y="40" width="164" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="42" y="64" width="136" height="136" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><rect x="178" y="64" width="84" height="84" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/><rect x="210" y="148" width="52" height="52" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="178" y="168" width="32" height="32" fill="#fce7f3" stroke="#db2777" stroke-width="1.6"/><rect x="178" y="148" width="20" height="20" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><path d="M 42 200 A 136 136 0 0 1 178 64 A 84 84 0 0 1 262 148 A 52 52 0 0 1 210 200 A 32 32 0 0 1 178 168 A 20 20 0 0 1 198 148" fill="none" stroke="#dc2626" stroke-width="2.8"/><rect x="312" y="54" width="136" height="76" rx="6" fill="#fffbeb" stroke="#d97706" stroke-width="1.3"/><rect x="312" y="138" width="136" height="76" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">黃金比例 φ = (1+√5)/2 與自相似黃金螺線</text><text x="110" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1 × 1</text><text x="220" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">φ−1</text><text x="152" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">總長 φ ≈ 1.618，寬 1</text><text x="380" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">黃金矩形相似式</text><text x="380" y="95" text-anchor="middle" font-size="10" fill="#92400e">φ / 1 = 1 / (φ − 1)</text><text x="380" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">φ² − φ − 1 = 0</text><text x="380" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">對比 A4 白銀比例</text><text x="380" y="179" text-anchor="middle" font-size="10" fill="#1e40af">對折相似：長寬比 √2</text><text x="380" y="200" text-anchor="middle" font-size="10" fill="#1e40af">切正方形相似：比值 φ</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "丹德林雙球（Dandelin Spheres）立體幾何證明橢圓定義",
                  content:
                    "在圓錐內放入上下兩顆內切球（丹德林球），分別與截平面 E 切於 F₁, F₂，且與圓錐側面切於平行圓 C₁, C₂。對截痕上任意點 P，過 P 作母線交 C₁, C₂ 於 M₁, M₂，因球外一點至球之兩切線段等長，故 PF₁ + PF₂ = PM₁ + PM₂ = M₁M₂（兩平行圓間固定母線長），完美證明截痕即為焦點 F₁, F₂ 之橢圓！",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mrow><mi>P</mi><msub><mi>F</mi><mn>1</mn></msub></mrow><mo>&#xAF;</mo></mover><mo>+</mo><mover><mrow><mi>P</mi><msub><mi>F</mi><mn>2</mn></msub></mrow><mo>&#xAF;</mo></mover><mo>=</mo><mover><mrow><mi>P</mi><msub><mi>M</mi><mn>1</mn></msub></mrow><mo>&#xAF;</mo></mover><mo>+</mo><mover><mrow><mi>P</mi><msub><mi>M</mi><mn>2</mn></msub></mrow><mo>&#xAF;</mo></mover><mo>=</mo><mover><mrow><msub><mi>M</mi><mn>1</mn></msub><msub><mi>M</mi><mn>2</mn></msub></mrow><mo>&#xAF;</mo></mover><mo>=</mo><mn>2</mn><mi>a</mi><mtext>（定值）</mtext></mrow></math>`,
                  svgCaption: "丹德林雙球藉「球外一點切線段等長」直接證出 PF₁ + PF₂ = 兩切圓間母線定長",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="丹德林雙球證明圓錐截痕為橢圓示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="236" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="266" y="40" width="196" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="136" y1="48" x2="62" y2="214" stroke="#475569" stroke-width="2"/><line x1="136" y1="48" x2="210" y2="214" stroke="#475569" stroke-width="2"/><circle cx="136" cy="96" r="19" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="136" cy="176" r="34" fill="#dcfce7" stroke="#059669" stroke-width="2"/><line x1="119" y1="88" x2="153" y2="88" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3,2"/><line x1="104" y1="166" x2="168" y2="166" stroke="#059669" stroke-width="1.6" stroke-dasharray="3,2"/><line x1="74" y1="148" x2="196" y2="112" stroke="#dc2626" stroke-width="2.6"/><circle cx="141" cy="128" r="3.5" fill="#dc2626"/><circle cx="122" cy="134" r="3.5" fill="#7c3aed"/><circle cx="156" cy="124" r="3.5" fill="#7c3aed"/><rect x="280" y="54" width="168" height="76" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/><rect x="280" y="138" width="168" height="76" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 丹德林雙球：立體證明橢圓焦點定義</text><text x="166" y="88" text-anchor="start" font-size="10" font-weight="700" fill="#1d4ed8">上球切圓 C₁</text><text x="176" y="172" text-anchor="start" font-size="10" font-weight="700" fill="#047857">下球切圓 C₂</text><text x="72" y="140" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">截面 E</text><text x="136" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#7c3aed">F₁, F₂</text><text x="364" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">切線段等長性質</text><text x="364" y="95" text-anchor="middle" font-size="10" fill="#6d28d9">PF₁ = PM₁（皆切上球）</text><text x="364" y="116" text-anchor="middle" font-size="10" fill="#6d28d9">PF₂ = PM₂（皆切下球）</text><text x="364" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">相加得橢圓定義</text><text x="364" y="179" text-anchor="middle" font-size="10" fill="#991b1b">PF₁ + PF₂ = M₁M₂</text><text x="364" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">= 兩切圓間固定母線長 2a</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "地球「大圓」vs「小圓」與經緯線弧長公式",
              compareTable: {
                headers: ["地球圓弧", "是否為大圓", "半徑與弧長算式"],
                rows: [
                  ["赤道與所有經線", "是（圓心即地心）", "半徑 R；弧長 = R · θ（θ 為圓心角弧度）"],
                  ["北／南緯 φ° 緯線（φ > 0）", "否（小圓！）", "半徑 r = R cos φ；弧長 = (R cos φ) · Δλ（Δλ 為經度差弧度）"],
                  ["兩點間最短球面航線", "必沿唯一大圓劣弧", "絕不沿非赤道緯線飛行（經度差 180° 時直接越過極點）"]
                ]
              },
              trapAlert:
                "計算北緯 60° 線上兩點沿緯線距離時，千萬記得先將地球半徑 R 乘以 cos 60° = 1/2！只有赤道與經線才直接用 R！"
            },
            {
              title: "單點透視比例：距「視點」距離 vs 距「畫面」距離",
              compareTable: {
                headers: ["比較項目", "正確比例基準", "常見錯誤陷阱"],
                rows: [
                  ["畫面投影高度 h", "h = H · d / (d + L)，與「距視點總距離 d + L」成反比", "誤只拿「距畫面距離 L」取反比，漏加視點到畫面的距離 d"],
                  ["黃金比例 vs A4 紙比例", "黃金矩形切正方形相似：φ = (1+√5)/2 ≈ 1.618", "與 A4 影印紙對折相似的白銀比例 √2 ≈ 1.414 混淆"]
                ]
              },
              trapAlert:
                "單點透視題務必先畫側面針孔成像直角三角形，確認分母是「視點 O 到物體的總距離 (d + L)」！"
            }
          ],
          questions: [
            {
              id: "m2-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測數B基礎",
              stem: "一直圓錐母線與中心軸的夾角為 α = 30°。若一不通過圓錐頂點的平面 E 與中心軸的夾角為 β = 30°（即平面 E 恰平行於某一條母線），則平面 E 與直圓錐面的截痕為何種曲線？",
              options: [
                { label: "A", text: "橢圓" },
                { label: "B", text: "拋物線" },
                { label: "C", text: "雙曲線" },
                { label: "D", text: "兩相交直線" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：檢核平面不通過頂點，故非退化圓錐曲線。",
                  "步驟 2：比較截平面與中心軸夾角 β = 30° 及半頂角 α = 30°，因 β = α（平面平行一條母線），截痕必為拋物線。"
                ],
                conceptBasis: "平面截直圓錐分類：β = 90° 圓、α < β < 90° 橢圓、β = α 拋物線、β < α 雙曲線。",
                optionAnalysis: {
                  A: "錯誤原因：截出橢圓需要平面更平緩，滿足 30° < β < 90°。",
                  B: "正確原因：不通過頂點且 β = α = 30°（平行於母線），截痕為拋物線。",
                  C: "錯誤原因：截出雙曲線需要平面更陡峭（0° ≤ β < 30°），才能同時截過上下兩錐。",
                  D: "錯誤原因：兩相交直線是平面「通過頂點」且 β < α 時的退化情形。"
                }
              }
            },
            {
              id: "m2-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測數B基礎",
              stem: "假設地球為半徑 R = 6400 公里的正球體，甲地位於 (120°E, 25°N)、乙地位於 (120°E, 35°S)，則甲、乙兩地沿同一經線（大圓）的最短球面距離為多少公里？",
              options: [
                { label: "A", text: "3200π / 9 公里" },
                { label: "B", text: "3200π / 3 公里" },
                { label: "C", text: "12800π / 3 公里" },
                { label: "D", text: "6400π / 3 公里" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：兩地同在東經 120° 經線（大圓，半徑 R = 6400 公里）。",
                  "步驟 2：一在北緯 25°、一在南緯 35°，跨赤道故圓心角 θ = 25° + 35° = 60° = π/3 弧度。",
                  "步驟 3：大圓弧長 s = Rθ = 6400 × (π/3) = 6400π / 3 公里。"
                ],
                conceptBasis: "同一經線為大圓，跨越南北緯時圓心角為兩緯度相加，弧長 s = Rθ。",
                optionAnalysis: {
                  A: "錯誤原因：誤將南北緯直接相減成 |25° − 35°| = 10° = π/18，算出 6400π/18 = 3200π/9。",
                  B: "錯誤原因：誤將經線當成緯線多乘了 cos 60° = 1/2。",
                  C: "錯誤原因：誤將直徑 2R = 12800 代入弧長公式 s = rθ，使結果加倍為 12800π/3。",
                  D: "正確原因：圓心角 60° = π/3 弧度，乘上大圓半徑 6400 得 6400π / 3 公里。"
                }
              }
            },
            {
              id: "m2-2-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考數B核心",
              stem: "在單點透視繪畫構圖中，現實世界裡「互相平行且垂直於畫面（沿視線深度延伸）」的一組鐵軌或走廊邊線，在透視畫面上會呈現何種幾何特徵？",
              options: [
                { label: "A", text: "延伸後交會於視平線上的同一個消失點（滅點）" },
                { label: "B", text: "在畫面上依然保持互相平行永不相交" },
                { label: "C", text: "分別交會於視平線左右兩個不同的消失點" },
                { label: "D", text: "交會於畫面正上方的天頂消失點" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：依中心投影原理，所有平行於視線（垂直於投影畫面）的直線，其無窮遠端投影皆收斂於視平線正中央的同一個點。",
                  "步驟 2：該匯聚點即稱為單點透視的「消失點（滅點, Vanishing Point）」。"
                ],
                conceptBasis: "單點透視核心法則：垂直於畫面之平行線必交會於視平線上的唯一消失點。",
                optionAnalysis: {
                  A: "正確原因：垂直於畫面的一組平行線在單點透視圖中必交會於同一個消失點。",
                  B: "錯誤原因：在畫面上保持平行的線是「平行於畫面」的水平線與鉛直線。",
                  C: "錯誤原因：左右兩消失點屬於「兩點透視法」（物體與畫面斜交）。",
                  D: "錯誤原因：天頂消失點屬於「三點透視法」仰視高樓時鉛直線之收斂現象。"
                }
              }
            },
            {
              id: "m2-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測數B必考",
              stem: "假設地球半徑為 R，在北緯 60° 線上，有 A(120°E, 60°N) 與 B(60°W, 60°N) 兩地。則從 A 至 B 沿「北緯 60° 緯線」的弧長，以及沿「經過北極之大圓航線」的最短弧長分別為何？",
              options: [
                { label: "A", text: "緯線 πR；大圓 πR / 3" },
                { label: "B", text: "緯線 πR / 2；大圓 2πR / 3" },
                { label: "C", text: "緯線 πR / 2；大圓 πR / 3" },
                { label: "D", text: "緯線 √3πR / 2；大圓 πR / 3" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：兩地經度差為 120° + 60° = 180° = π 弧度（恰好位於同一經線圈對側）。",
                  "步驟 2：北緯 60° 緯線小圓半徑 r = R cos 60° = R/2，故沿緯線距離 = (R/2) × π = πR / 2。",
                  "步驟 3：沿經過北極之大圓航線：從 60°N 到北極 90°N 跨 30°，再往對側至 60°N 跨 30°，總圓心角 = 60° = π/3 弧度，故大圓距離 = R × (π/3) = πR / 3。"
                ],
                conceptBasis: "緯線半徑 r = R cos φ；經度差 180° 之同緯度兩點大圓圓心角為 2(90° − φ)。",
                optionAnalysis: {
                  A: "錯誤原因：算緯線距離時忘記將半徑乘以 cos 60° = 1/2，誤把北緯 60° 當赤道。",
                  B: "錯誤原因：算經過北極大圓圓心角時，誤算成 60° + 60° = 120° 而未用餘角 90° − 60° = 30°。",
                  C: "正確原因：緯線弧長 (R/2)π = πR/2，大圓弧長 R(π/3) = πR/3，大圓航線短了 1/3！",
                  D: "錯誤原因：緯線小圓半徑公式誤記成 R sin 60° = (√3/2)R。"
                }
              }
            },
            {
              id: "m2-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測數B素養",
              stem: "在單點透視攝影模型中，視點 O 到投影畫面的垂直距離為 d = 2 公尺。前方有兩盞高度皆為 3 公尺的直立路燈，甲燈距離畫面 4 公尺，乙燈距離畫面 10 公尺。則甲、乙兩燈在畫面上的投影高度比 h甲 : h乙 為何？",
              options: [
                { label: "A", text: "5 : 2" },
                { label: "B", text: "2 : 1" },
                { label: "C", text: "4 : 1" },
                { label: "D", text: "1 : 2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：先算各燈到「視點 O」的總距離：甲燈距視點 = 2 + 4 = 6 公尺；乙燈距視點 = 2 + 10 = 12 公尺。",
                  "步驟 2：依相似三角形投影公式 h = H · d / (d + L)：h甲 = 3 × (2/6) = 1 公尺，h乙 = 3 × (2/12) = 0.5 公尺。",
                  "步驟 3：兩燈在畫面上的投影高度比 h甲 : h乙 = 1 : 0.5 = 2 : 1。"
                ],
                conceptBasis: "單點透視中心投影相似比：投影高度與物體「距視點總距離」成反比。",
                optionAnalysis: {
                  A: "錯誤原因：直接以「距畫面距離」反比 10 : 4 = 5 : 2 計算，漏加視點到畫面的距離 d = 2。",
                  B: "正確原因：距視點總距離比為 6 : 12 = 1 : 2，故投影高度反比為 2 : 1。",
                  C: "錯誤原因：誤把長度縮放比當成面積比平方計算成 (12/6)² = 4 : 1。",
                  D: "錯誤原因：將近大遠小的反比關係顛倒寫成正比 1 : 2。"
                }
              }
            },
            {
              id: "m2-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測數B標準",
              stem: "將一個寬為 1、長為 φ（φ > 1）的黃金矩形切去一個邊長為 1 的最大正方形後，剩下的小矩形與原黃金矩形相似。則黃金比例 φ 的精確值與 φ² − φ 之值分別為何？",
              options: [
                { label: "A", text: "φ = (√5 − 1) / 2，φ² − φ = 1" },
                { label: "B", text: "φ = (1 + √5) / 2，φ² − φ = 0" },
                { label: "C", text: "φ = √2，φ² − φ = 2 − √2" },
                { label: "D", text: "φ = (1 + √5) / 2，φ² − φ = 1" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：剩餘小矩形的長為 1、寬為 φ − 1，由相似比例長比寬相等得：φ / 1 = 1 / (φ − 1)。",
                  "步驟 2：交叉相乘整理得 φ(φ − 1) = 1 ⇒ φ² − φ = 1，即 φ² − φ − 1 = 0。",
                  "步驟 3：由一元二次公式解並取 φ > 1 之正根得 φ = (1 + √5) / 2 ≈ 1.618。"
                ],
                conceptBasis: "黃金矩形自相似方程 φ² − φ − 1 = 0 ⇒ φ = (1 + √5)/2。",
                optionAnalysis: {
                  A: "錯誤原因：(√5 − 1)/2 ≈ 0.618 < 1（實為 1/φ = φ − 1），不符長邊 φ > 1。",
                  B: "錯誤原因：將 φ(φ − 1) = 1 移項錯誤寫成 φ² − φ = 0。",
                  C: "錯誤原因：√2 是「對折後相似」的 A4 影印紙白銀比例，非切去正方形之黃金比例。",
                  D: "正確原因：φ = (1 + √5)/2 且恆滿足 φ² − φ = 1。"
                }
              }
            },
            {
              id: "m2-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測數B進階",
              stem: "設單位地球球心為原點 O(0, 0, 0)、半徑為 1，北極位於 +z 軸，本初經線交赤道於 (1, 0, 0)。已知 A 地坐標為 (0°, 0°)（赤道本初經線交點），B 地為 (60°E, 60°N)，則 A、B 兩地大圓圓心角 θ 之餘弦值 cos θ 為何？",
              options: [
                { label: "A", text: "1/4" },
                { label: "B", text: "1/2" },
                { label: "C", text: "√3 / 4" },
                { label: "D", text: "3/4" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：將球面經緯度 (λ, φ) 轉為單位空間坐標 (cos φ cos λ, cos φ sin λ, sin φ)。",
                  "步驟 2：A(0°, 0°) ⇒ a = (1, 0, 0)；B(60°E, 60°N) ⇒ b = (cos 60° cos 60°, cos 60° sin 60°, sin 60°) = (1/4, √3/4, √3/2)。",
                  "步驟 3：因 |a| = |b| = 1，直接取內積得 cos θ = a · b = 1(1/4) + 0 + 0 = 1/4。"
                ],
                conceptBasis: "球坐標轉三維直角坐標與向量內積求大圓球心夾角 cos θ = a · b。",
                optionAnalysis: {
                  A: "正確原因：x 分量為 cos 60° cos 60° = (1/2)(1/2) = 1/4，內積即得 cos θ = 1/4。",
                  B: "錯誤原因：漏乘緯線縮放因子 cos 60°，直接將經度差 60° 的餘弦值 1/2 當成大圓夾角餘弦。",
                  C: "錯誤原因：誤把 x 分量的 cos λ 寫成 sin λ，算出 (1/2)(√3/2) = √3/4。",
                  D: "錯誤原因：誤將 x 分量算成 sin²60° = 3/4。"
                }
              }
            },
            {
              id: "m2-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 數B／立體幾何延伸",
              stem: "[超綱延伸] 以丹德林雙球（Dandelin Spheres）證明平面截直圓錐得橢圓時，上下兩內切球分別與截平面切於焦點 F₁, F₂，且與圓錐側面分別切於兩個平行圓 C₁, C₂。若沿圓錐任一條母線量得 C₁ 與 C₂ 之間的母線線段長為 10 公分，則對截痕橢圓上任意一點 P，恆滿足何種關係？",
              options: [
                { label: "A", text: "|PF₁ − PF₂| = 10 公分" },
                { label: "B", text: "PF₁ + PF₂ = 20 公分" },
                { label: "C", text: "PF₁ + PF₂ = 10 公分" },
                { label: "D", text: "PF₁ · PF₂ = 10 平方公分" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：過橢圓上任一點 P 作圓錐母線，分別與兩切圓 C₁, C₂ 交於切點 M₁, M₂。",
                  "步驟 2：因球外一點 P 至同一顆球的所有切線段等長，故 PF₁ = PM₁（皆切上球）且 PF₂ = PM₂（皆切下球）。",
                  "步驟 3：因 P 介於兩平行圓之間，故 PF₁ + PF₂ = PM₁ + PM₂ = M₁M₂ = 10 公分（即橢圓長軸長 2a = 10）。"
                ],
                conceptBasis: "丹德林雙球定理：藉切線段等長證得橢圓上任一點到兩焦點距離和恆等於兩切圓間母線定長。",
                optionAnalysis: {
                  A: "錯誤原因：距離差為定值是「雙曲線」的定義（對應上下兩球分別置於雙圓錐上下兩支）。",
                  B: "錯誤原因：誤將兩切圓間母線長 10 公分當成半長軸 a，多乘了 2 算成 20 公分。",
                  C: "正確原因：PF₁ + PF₂ = PM₁ + PM₂ = M₁M₂ = 10 公分，精確對應橢圓長軸 2a。",
                  D: "錯誤原因：兩線段拼接為線段總和而非乘積。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
