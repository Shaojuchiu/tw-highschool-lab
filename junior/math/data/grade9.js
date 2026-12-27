/* 國中數學九年級（九上＋九下・108 課綱與會考總複習）完整講義與題庫資料 */
window.JH_MATH_DATA_G9 = {
  gradeId: "jh9",
  gradeLabel: "九年級數學",
  semesters: [
    /* ==================== 九上 ==================== */
    {
      semesterId: "jh9-1",
      semesterLabel: "九上",
      bookTitle: "國中數學九上：相似形、圓形性質與幾何三心證明",
      units: [
        /* ==================== Unit 1: jh9-1-u1 (Ch1) ==================== */
        {
          id: "jh9-1-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch1",
          title: "相似形與比例線段",
          subtitle: "平行線截比例線段、AA/SAS/SSS 相似判別、面積比與直角三角形邊角比初探",
          examTags: ["平行截比例", "AA相似", "面積平方比", "母子相似", "影子測量", "三角比先修"],
          summary:
            "本單元以「縮放變換」為幾何核心，從平行線截比例線段出發，建立三角形 AA、SAS、SSS 三大相似判別性質，並深化「對應邊比 k → 周長比 k、面積比 k²」的尺規與測量應用；進一步結合直角三角形母子相似與特殊角邊長比，自然銜接高中銳角三角函數。",
          seniorBridge: {
            title: "銜接高中數學：三角比、正餘弦定理與廣義角",
            desc: "將國中相似直角三角形的「固定邊長比」正式定義為 sin θ、cos θ、tan θ，銜接高一三角比、三角形面積公式 ½ab sin C 與測量應用題。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練平行線截比例線段（含 A 字型與 8 字型）及 AA、SAS、SSS 相似三角形判別法。",
              quickCheck: "若 △ABC 中 DE ∥ BC 且 AD：DB ＝ 2：3，請問 DE：BC 是 2：3 還是 2：5？為什麼？",
              keyPoints: [
                {
                  heading: "平行線截比例線段與 A 字型／8 字型結構",
                  content:
                    "在 △ABC 中，若直線 DE 平行底邊 BC 且分別交 AB、AC 於 D、E 兩點，則兩側被截線段必成比例：上比下等於上比下（AD：DB ＝ AE：EC），且上比全等於平行底邊比（AD：AB ＝ AE：AC ＝ DE：BC）。注意「底邊平行比」必須使用「上比全」，不可誤用「上比下」。若兩平行線位於交點兩側形成 8 字型（沙漏型），對應邊比例同樣成立。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mrow><mi>D</mi><mi>E</mi></mrow><mo>‾</mo></mover><mo>∥</mo><mover><mrow><mi>B</mi><mi>C</mi></mrow><mo>‾</mo></mover><mo>⇒</mo><mfrac><mrow><mi>A</mi><mi>D</mi></mrow><mrow><mi>D</mi><mi>B</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>A</mi><mi>E</mi></mrow><mrow><mi>E</mi><mi>C</mi></mrow></mfrac><mspace width="0.8em"/><mtext>且</mtext><mspace width="0.8em"/><mfrac><mrow><mi>A</mi><mi>D</mi></mrow><mrow><mi>A</mi><mi>B</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>D</mi><mi>E</mi></mrow><mrow><mi>B</mi><mi>C</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "A 字型平行截比例線段：兩側「上：下」對應相等，底邊比須採「上：全」",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行線截比例線段A字型與8字型示意圖">
  <defs>
    <marker id="jhm9-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">平行線截比例線段：A 字型 vs. 8 字型</text>
  <polygon points="135,52 55,204 215,204" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/>
  <line x1="95" y1="128" x2="175" y2="128" stroke="#dc2626" stroke-width="2.4"/>
  <circle cx="135" cy="52" r="3.5" fill="#1e40af"/>
  <circle cx="95" cy="128" r="3.5" fill="#dc2626"/>
  <circle cx="175" cy="128" r="3.5" fill="#dc2626"/>
  <circle cx="55" cy="204" r="3.5" fill="#1e40af"/>
  <circle cx="215" cy="204" r="3.5" fill="#1e40af"/>
  <polygon points="300,66 420,66 360,136" fill="#f0fdf4" stroke="#0f766e" stroke-width="2"/>
  <polygon points="360,136 285,204 435,204" fill="#fefce8" stroke="#b45309" stroke-width="2"/>
  <line x1="300" y1="66" x2="420" y2="66" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="285" y1="204" x2="435" y2="204" stroke="#dc2626" stroke-width="2.4"/>
  <circle cx="360" cy="136" r="3.5" fill="#0f172a"/>
  <g class="svg-anno" font-size="11.5">
    <text x="135" y="45" text-anchor="middle" font-weight="700" fill="#1e3a8a">A</text>
    <text x="82" y="131" text-anchor="end" font-weight="700" fill="#dc2626">D</text>
    <text x="188" y="131" text-anchor="start" font-weight="700" fill="#dc2626">E</text>
    <text x="45" y="210" text-anchor="end" font-weight="700" fill="#1e3a8a">B</text>
    <text x="225" y="210" text-anchor="start" font-weight="700" fill="#1e3a8a">C</text>
    <text x="135" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">DE ∥ BC</text>
    <text x="135" y="226" text-anchor="middle" font-weight="700" fill="#1e40af">AD：AB ＝ DE：BC（上比全）</text>
    <text x="360" y="56" text-anchor="middle" font-weight="700" fill="#dc2626">PQ ∥ RS（8 字型）</text>
    <text x="292" y="70" text-anchor="end" font-weight="700" fill="#0f766e">P</text>
    <text x="428" y="70" text-anchor="start" font-weight="700" fill="#0f766e">Q</text>
    <text x="374" y="140" text-anchor="start" font-weight="700" fill="#0f172a">O</text>
    <text x="278" y="210" text-anchor="end" font-weight="700" fill="#b45309">R</text>
    <text x="442" y="210" text-anchor="start" font-weight="700" fill="#b45309">S</text>
    <text x="360" y="226" text-anchor="middle" font-weight="700" fill="#0f766e">OP：OS ＝ OQ：OR ＝ PQ：RS</text>
  </g>
</svg>`
                },
                {
                  heading: "三角形相似三大判別性質：AA、SAS 與 SSS",
                  content:
                    "兩三角形若「對應角相等」且「對應邊成比例」，即稱為相似三角形（記作 △ABC ～ △DEF，頂點順序須對應）。實戰判別無須驗證全部六項，僅需滿足其一：(1) AA 相似：兩組對應角相等（會考最常考，常搭配公共角、對頂角或同位角）；(2) SAS 相似：兩組對應邊成比例且其「夾角」相等；(3) SSS 相似：三組對應邊皆成同一比例。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>△</mo><mi>A</mi><mi>B</mi><mi>C</mi><mo>∼</mo><mo>△</mo><mi>D</mi><mi>E</mi><mi>F</mi><mo>⇔</mo><mfrac><mrow><mi>A</mi><mi>B</mi></mrow><mrow><mi>D</mi><mi>E</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>B</mi><mi>C</mi></mrow><mrow><mi>E</mi><mi>F</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>C</mi><mi>A</mi></mrow><mrow><mi>F</mi><mi>D</mi></mrow></mfrac><mo>=</mo><mi>k</mi></mrow></math>',
                  svgCaption: "相似三角形三大判別性質（AA、SAS、SSS）核心條件對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形AA與SAS與SSS相似判別圖">
  <defs>
    <linearGradient id="jhm9-u1-m2" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#eff6ff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">三角形相似三大判別性質</text>
  <rect x="18" y="42" width="140" height="196" rx="8" fill="url(#jhm9-u1-m2)" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="170" y="42" width="140" height="196" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="322" y="42" width="140" height="196" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <polygon points="48,142 78,94 114,142" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.8"/>
  <polygon points="88,188 106,158 130,188" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.8"/>
  <polygon points="196,142 224,96 266,142" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>
  <polygon points="236,188 254,158 282,188" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>
  <polygon points="348,142 376,94 416,142" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
  <polygon points="388,188 406,158 434,188" fill="#ffffff" stroke="#b45309" stroke-width="1.8"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="88" y="64" font-size="12.5" font-weight="700" fill="#1e3a8a">AA 相似</text>
    <text x="88" y="82" fill="#1e40af">兩組對應角相等</text>
    <text x="88" y="210" font-weight="700" fill="#1d4ed8">∠A＝∠D，∠B＝∠E</text>
    <text x="88" y="228" font-size="10.5" fill="#475569">會考出題率最高</text>
    <text x="240" y="64" font-size="12.5" font-weight="700" fill="#166534">SAS 相似</text>
    <text x="240" y="82" fill="#15803d">兩邊成比例且夾角等</text>
    <text x="240" y="210" font-weight="700" fill="#166534">b/e＝c/f 且 ∠A＝∠D</text>
    <text x="240" y="228" font-size="10.5" fill="#475569">非夾角 SSA 不保證</text>
    <text x="392" y="64" font-size="12.5" font-weight="700" fill="#92400e">SSS 相似</text>
    <text x="392" y="82" fill="#b45309">三組對應邊皆同比例</text>
    <text x="392" y="210" font-weight="700" fill="#92400e">a/d＝b/e＝c/f＝k</text>
    <text x="392" y="228" font-size="10.5" fill="#475569">由小到大依序比對</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握相似形「線性量比 k、面積比 k²」及直角三角形母子相似三公式與測量模型。",
              quickCheck: "若將一張平面地圖的邊長比例尺放大為原來的 3 倍，則地圖上面積會變為原來的幾倍？",
              keyPoints: [
                {
                  heading: "相似形的線性比例（k）與面積平方比例（k²）",
                  content:
                    "當兩相似三角形的對應邊長比為 m：n 時，所有「一維線性長度」（包含對應高、對應中線、對應角平分線、周長、內切圓／外接圓半徑）的比皆維持 m：n；但「二維面積比」因底與高同時縮放，會變成對應邊的平方比 m²：n²。若兩三角形「不相似但等高」，面積比則直接等於底邊長比（一次方）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><msub><mi>L</mi><mn>1</mn></msub><msub><mi>L</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>h</mi><mn>1</mn></msub><msub><mi>h</mi><mn>2</mn></msub></mfrac><mo>=</mo><mfrac><msub><mi>P</mi><mn>1</mn></msub><msub><mi>P</mi><mn>2</mn></msub></mfrac><mo>=</mo><mi>k</mi><mspace width="0.8em"/><mo>⇒</mo><mspace width="0.8em"/><mfrac><msub><mi>A</mi><mn>1</mn></msub><msub><mi>A</mi><mn>2</mn></msub></mfrac><mo>=</mo><msup><mi>k</mi><mn>2</mn></msup></mrow></math>',
                  svgCaption: "邊長比 1：2：3 的等距平行分割：面積依序為 1：4：9，各層梯形面積比為 1：3：5",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="相似三角形面積平方比與等距分割圖">
  <defs>
    <marker id="jhm9-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">相似形面積比 ＝ 對應邊平方比（k²）</text>
  <polygon points="150,48 54,216 246,216" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <polygon points="150,48 86,160 214,160" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <polygon points="150,48 118,104 182,104" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <rect x="274" y="54" width="184" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="150" y="88" text-anchor="middle" font-weight="700" fill="#1e3a8a">1 份</text>
    <text x="150" y="138" text-anchor="middle" font-weight="700" fill="#166534">3 份（4−1）</text>
    <text x="150" y="194" text-anchor="middle" font-weight="700" fill="#92400e">5 份（9−4）</text>
    <text x="366" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">等距三等分比例摘要</text>
    <text x="288" y="108" fill="#1e40af">• 邊長比：1 ： 2 ： 3</text>
    <text x="288" y="134" fill="#166534">• 總面積比：1 ： 4 ： 9</text>
    <text x="288" y="160" fill="#b45309">• 分層面積：1 ： 3 ： 5</text>
    <text x="288" y="190" font-size="11" font-weight="700" fill="#dc2626">注意：同高不同底比為底長一次方</text>
    <text x="150" y="238" text-anchor="middle" font-size="11" fill="#475569">平行線將高三等分時，小三角與各梯形面積呈奇數列</text>
  </g>
</svg>`
                },
                {
                  heading: "直角三角形母子相似與射影定理",
                  content:
                    "在 Rt△ABC 中，若 ∠C ＝ 90° 且 CD ⊥ AB 於 D，則高 CD 將原三角形分為兩個小直角三角形，滿足 △ABC ～ △ACD ～ △CBD（AA 相似）。由此可推得三大必背「母子相似（射影）公式」：斜邊上的高平方等於兩段射影積（CD² ＝ AD × BD）；各股平方等於該股在斜邊的射影乘以全斜邊（AC² ＝ AD × AB、BC² ＝ BD × AB）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mrow><mi>C</mi><mi>D</mi></mrow><mn>2</mn></msup><mo>=</mo><mi>A</mi><mi>D</mi><mo>×</mo><mi>B</mi><mi>D</mi><mspace width="0.7em"/><mo>;</mo><mspace width="0.7em"/><msup><mrow><mi>A</mi><mi>C</mi></mrow><mn>2</mn></msup><mo>=</mo><mi>A</mi><mi>D</mi><mo>×</mo><mi>A</mi><mi>B</mi><mspace width="0.7em"/><mo>;</mo><mspace width="0.7em"/><msup><mrow><mi>B</mi><mi>C</mi></mrow><mn>2</mn></msup><mo>=</mo><mi>B</mi><mi>D</mi><mo>×</mo><mi>A</mi><mi>B</mi></mrow></math>',
                  svgCaption: "直角三角形母子相似（射影定理）：大中小三直角三角形皆彼此相似",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直角三角形母子相似射影定理圖">
  <defs>
    <marker id="jhm9-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">直角三角形母子相似（△ABC ～ △ACD ～ △CBD）</text>
  <polygon points="70,192 410,192 186,66" fill="#eff6ff" stroke="#1e40af" stroke-width="2.2"/>
  <line x1="186" y1="66" x2="186" y2="192" stroke="#dc2626" stroke-width="2.4"/>
  <rect x="186" y="180" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <polyline points="175,72 182,84 194,77" fill="none" stroke="#1e40af" stroke-width="1.5"/>
  <circle cx="70" cy="192" r="3.5" fill="#1e40af"/>
  <circle cx="410" cy="192" r="3.5" fill="#1e40af"/>
  <circle cx="186" cy="66" r="3.5" fill="#1e40af"/>
  <circle cx="186" cy="192" r="3.5" fill="#dc2626"/>
  <g class="svg-anno" font-size="11.5">
    <text x="58" y="198" text-anchor="end" font-weight="700" fill="#1e3a8a">A</text>
    <text x="422" y="198" text-anchor="start" font-weight="700" fill="#1e3a8a">B</text>
    <text x="186" y="56" text-anchor="middle" font-weight="700" fill="#1e3a8a">C (90°)</text>
    <text x="186" y="212" text-anchor="middle" font-weight="700" fill="#dc2626">D</text>
    <text x="128" y="212" text-anchor="middle" font-weight="700" fill="#0f766e">射影 p</text>
    <text x="298" y="212" text-anchor="middle" font-weight="700" fill="#0f766e">射影 q</text>
    <text x="200" y="136" text-anchor="start" font-weight="700" fill="#dc2626">高 h</text>
    <text x="115" y="118" text-anchor="end" font-weight="700" fill="#1e40af">股 b</text>
    <text x="310" y="118" text-anchor="start" font-weight="700" fill="#1e40af">股 a</text>
    <text x="240" y="238" text-anchor="middle" font-weight="700" fill="#334155">h² ＝ p·q ｜ b² ＝ p(p＋q) ｜ a² ＝ q(p＋q)</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 由相似直角三角形邊長比進階至高中銳角三角函數 sin/cos/tan 與正弦面積公式。",
              quickCheck: "在直角三角形中，為何銳角 θ 固定時，不論三角形放大幾倍，對邊／斜邊（sin θ）的值皆不變？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 銳角三角函數 sin θ、cos θ、tan θ 與平方恆等式",
                  content:
                    "[超綱延伸] 依 AA 相似性質，只要直角三角形的銳角 θ 固定，三邊比值即唯一確定。高中數學將此比值正式命名：正弦 sin θ ＝ 對邊／斜邊、餘弦 cos θ ＝ 鄰邊／斜邊、正切 tan θ ＝ 對邊／鄰邊。搭配畢氏定理（對邊² ＋ 鄰邊² ＝ 斜邊²），立即可得兩大核心恆等式：平方關係 sin²θ ＋ cos²θ ＝ 1，以及商數關係 tan θ ＝ sin θ / cos θ。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>sin</mi><mi>θ</mi><mo>=</mo><mfrac><mtext>對</mtext><mtext>斜</mtext></mfrac><mo>,</mo><mspace width="0.5em"/><mi>cos</mi><mi>θ</mi><mo>=</mo><mfrac><mtext>鄰</mtext><mtext>斜</mtext></mfrac><mo>,</mo><mspace width="0.5em"/><mi>tan</mi><mi>θ</mi><mo>=</mo><mfrac><mtext>對</mtext><mtext>鄰</mtext></mfrac><mspace width="0.7em"/><mo>⇒</mo><mspace width="0.7em"/><msup><mi>sin</mi><mn>2</mn></msup><mi>θ</mi><mo>+</mo><msup><mi>cos</mi><mn>2</mn></msup><mi>θ</mi><mo>=</mo><mn>1</mn></mrow></math>',
                  svgCaption: "[超綱延伸] 直角三角形銳角三角比定義與特殊角 30°-45°-60° 速查",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="銳角三角函數定義與特殊角比值圖">
  <defs>
    <marker id="jhm9-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 銳角三角函數定義（相似不變比）</text>
  <polygon points="44,196 226,196 226,76" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.2"/>
  <rect x="214" y="184" width="12" height="12" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
  <path d="M80,196 A36,36 0 0,0 74,176" fill="none" stroke="#dc2626" stroke-width="2"/>
  <rect x="266" y="48" width="194" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <line x1="266" y1="84" x2="460" y2="84" stroke="#e2e8f0"/>
  <line x1="266" y1="126" x2="460" y2="126" stroke="#e2e8f0"/>
  <line x1="266" y1="168" x2="460" y2="168" stroke="#e2e8f0"/>
  <g class="svg-anno" font-size="11.5">
    <text x="92" y="188" font-weight="700" fill="#dc2626">θ</text>
    <text x="122" y="124" text-anchor="end" font-weight="700" fill="#5b21b6">斜邊 c</text>
    <text x="236" y="140" text-anchor="start" font-weight="700" fill="#dc2626">對邊 a</text>
    <text x="135" y="216" text-anchor="middle" font-weight="700" fill="#0f766e">鄰邊 b</text>
    <text x="363" y="70" text-anchor="middle" font-weight="700" fill="#0f172a">角 θ ｜ sin ｜ cos ｜ tan</text>
    <text x="363" y="110" text-anchor="middle" fill="#1e40af">30° ｜ 1/2 ｜ √3/2 ｜ √3/3</text>
    <text x="363" y="152" text-anchor="middle" fill="#0f766e">45° ｜ √2/2 ｜ √2/2 ｜ 1</text>
    <text x="363" y="194" text-anchor="middle" fill="#7c3aed">60° ｜ √3/2 ｜ 1/2 ｜ √3</text>
    <text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">只要 θ 相同，斜邊與對邊必等比例縮放，故 sin θ ＝ a/c 為定值</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 內角平分線分比性質與正弦面積公式 ½ab sin C",
                  content:
                    "[超綱延伸] 在任意 △ABC 中，由頂點 A 向對邊作高 h ＝ b sin C，立即可得高中核心面積公式 Area ＝ ½ab sin C（兩邊長與夾角正弦乘積的一半）。此外，會考拔尖題與高中幾何極常結合「內角平分線性質」：若 AD 平分 ∠BAC 交 BC 於 D，則兩側邊長比等於底邊分割比（AB：AC ＝ BD：DC），且 △ABD 與 △ACD 面積比亦為 AB：AC。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>A</mi><mrow><mo>△</mo><mi>A</mi><mi>B</mi><mi>C</mi></mrow></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>a</mi><mi>b</mi><mi>sin</mi><mi>C</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mfrac><mrow><mi>B</mi><mi>D</mi></mrow><mrow><mi>D</mi><mi>C</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>A</mi><mi>B</mi></mrow><mrow><mi>A</mi><mi>C</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "[超綱延伸] 內角平分線分割比例與正弦面積公式幾何推導",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="內角平分線分比與正弦面積公式示意圖">
  <defs>
    <marker id="jhm9-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 內角平分線定理與 ½ab sin C</text>
  <polygon points="156,54 54,198 282,198" fill="#ecfeff" stroke="#0e7490" stroke-width="2"/>
  <line x1="156" y1="54" x2="144" y2="198" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="156" y1="54" x2="156" y2="198" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
  <rect x="156" y="188" width="10" height="10" fill="none" stroke="#64748b" stroke-width="1.2"/>
  <rect x="304" y="56" width="156" height="148" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="156" y="46" text-anchor="middle" font-weight="700" fill="#0e7490">A</text>
    <text x="44" y="204" text-anchor="end" font-weight="700" fill="#0e7490">B</text>
    <text x="292" y="204" text-anchor="start" font-weight="700" fill="#0e7490">C</text>
    <text x="138" y="216" text-anchor="middle" font-weight="700" fill="#dc2626">D</text>
    <text x="92" y="122" text-anchor="end" font-weight="700" fill="#1e40af">c</text>
    <text x="232" y="122" text-anchor="start" font-weight="700" fill="#1e40af">b</text>
    <text x="174" y="138" font-size="10.5" fill="#475569">h＝c·sin B</text>
    <text x="382" y="84" text-anchor="middle" font-weight="700" fill="#0f172a">角平分線推導</text>
    <text x="382" y="112" text-anchor="middle" fill="#dc2626">∠BAD ＝ ∠CAD</text>
    <text x="382" y="140" text-anchor="middle" font-weight="700" fill="#0e7490">BD：DC ＝ c：b</text>
    <text x="382" y="170" text-anchor="middle" font-size="11" fill="#334155">同高 → 面積比亦為 c：b</text>
    <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">結合正弦面積公式：Area(△ABC) ＝ ½ b c sin A</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "平行截比例線段：「上比下」與「上比全」混用",
              subtitle: "會考選擇題第一大計算失分陷阱",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["平行底邊比 DE：BC", "誤用兩側「上比下」AD：DB 直接當作 DE：BC", "DE、BC 為兩相似三角形的底邊，必用「上比全」AD：AB"],
                ["逆定理判別平行", "僅看到 AD：AB ＝ DE：BC 就斷言 DE ∥ BC", "此條件無法排除 D、E 擺動（SSA）；須驗證兩腰比例 AD：DB ＝ AE：EC 才保證平行"],
                ["面積比與邊長比", "看到 DE：BC ＝ 2：3 就猜梯形面積佔 3/5", "小三角：大三角面積比為 2²：3² ＝ 4：9，故梯形面積佔 (9−4)/9 ＝ 5/9"]
              ],
              tip: "口訣：「兩腰可比上比下，平行底邊必上比全；算面積別忘先平方，求梯形再大減小！」"
            },
            {
              title: "相似判別條件 SSA 陷阱與「相似面積比 vs. 等高面積比」",
              subtitle: "分辨何時要平方、何時直接取一次方",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["兩邊比例＋一角相等", "未確認該角是否為兩比例邊的「夾角」即判 SAS 相似", "必須嚴格檢查該角夾在兩比例邊之間；非夾角（SSA）可能畫出兩種不同形狀"],
                ["相似三角形面積比", "忘記平方，直接拿對應邊長比當作面積比", "底與高同時放大 k 倍，面積比必為 k²"],
                ["同高三角形面積比", "看到兩個相鄰三角形共高卻把底邊比平方", "僅底邊不同、高完全相同時，面積比＝底邊長比（一次方，不可平方）"]
              ],
              tip: "動筆前先問自己：這兩個三角形是「形狀一樣（相似 → 平方比）」還是「共用同一個頂點與高（等高 → 一次方比）」？"
            }
          ],
          questions: [
            {
              id: "jh9-1-u1-q1",
              unitId: "jh9-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "如圖概念，在 △ABC 中，點 D、E 分別在 AB、AC 上，且 DE ∥ BC。已知 AD ＝ 6、DB ＝ 4、AE ＝ 9，則線段 EC 的長度為何？",
              options: [
                { label: "A", text: "5" },
                { label: "B", text: "6" },
                { label: "C", text: "7.5" },
                { label: "D", text: "13.5" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "因為 DE ∥ BC，由平行線截比例線段性質可得 AD：DB ＝ AE：EC。",
                  "代入已知數值：6：4 ＝ 9：EC。",
                  "化簡比例 3：2 ＝ 9：EC，解得 EC ＝ (2 × 9) / 3 ＝ 6。"
                ],
                conceptBasis: "平行線截比例線段性質（上比下等於上比下）。",
                formula: "AD / DB ＝ AE / EC",
                optionAnalysis: {
                  A: "誤以差值推算 9 − 4 ＝ 5，比例不可直接相減。",
                  B: "正確，6：4 ＝ 9：6。",
                  C: "誤將比例顛倒或乘錯係數。",
                  D: "將 9 × (6/4) ＝ 13.5，誤把前後項對調。"
                }
              }
            },
            {
              id: "jh9-1-u1-q2",
              unitId: "jh9-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "已知 △ABC ～ △DEF，且對應邊 AB ＝ 6、DE ＝ 9。若 △ABC 的面積為 20 平方公分，則 △DEF 的面積為多少平方公分？",
              options: [
                { label: "A", text: "30" },
                { label: "B", text: "40" },
                { label: "C", text: "45" },
                { label: "D", text: "60" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "對應邊長比 AB：DE ＝ 6：9 ＝ 2：3。",
                  "相似三角形的面積比等於對應邊長的平方比，即 2²：3² ＝ 4：9。",
                  "設 △DEF 面積為 x，則 20：x ＝ 4：9，解得 x ＝ 20 × 9 / 4 ＝ 45。"
                ],
                conceptBasis: "相似形面積比等於對應邊長平方比。",
                formula: "Area(△ABC) / Area(△DEF) ＝ (AB / DE)²",
                optionAnalysis: {
                  A: "忘記將邊長比平方，直接計算 20 × (9/6) ＝ 30。",
                  B: "誤以為放大倍數為 2 倍。",
                  C: "正確，20 × (3/2)² ＝ 45。",
                  D: "誤將面積直接乘以 3。"
                }
              }
            },
            {
              id: "jh9-1-u1-q3",
              unitId: "jh9-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考生活素養",
              stem: "晚上小晴站在垂直於地面的路燈正前方 4 公尺處，測得自己在地面上的影長為 2 公尺。若小晴的身高為 160 公分，則這盞路燈的高度為多少公尺？",
              options: [
                { label: "A", text: "3.2 公尺" },
                { label: "B", text: "4.0 公尺" },
                { label: "C", text: "4.8 公尺" },
                { label: "D", text: "6.4 公尺" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "先統一單位：小晴身高 160 公分 ＝ 1.6 公尺。",
                  "路燈、人與地面影子構成 A 字型相似直角三角形（AA 相似），大三角形底邊為「人距路燈＋影長」＝ 4 ＋ 2 ＝ 6 公尺。",
                  "由對應邊成比例：路燈高 H / 1.6 ＝ 6 / 2 ＝ 3，故 H ＝ 1.6 × 3 ＝ 4.8 公尺。"
                ],
                conceptBasis: "相似三角形測量應用與「上比全」底邊對應。",
                formula: "H / h ＝ (d ＋ s) / s",
                optionAnalysis: {
                  A: "誤用「人距路燈 4 公尺」當作大三角形全底，算成 1.6 × (4/2) ＝ 3.2。",
                  B: "未正確建立相似比例。",
                  C: "正確，1.6 × (4＋2)/2 ＝ 4.8 公尺。",
                  D: "誤把 1.6 直接乘以 4。"
                }
              }
            },
            {
              id: "jh9-1-u1-q4",
              unitId: "jh9-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "在 Rt△ABC 中，∠C ＝ 90°，自頂點 C 作斜邊 AB 的高 CD（D 在 AB 上）。若 AD ＝ 4、BD ＝ 9，則 △ABC 的面積為何？",
              options: [
                { label: "A", text: "36" },
                { label: "B", text: "39" },
                { label: "C", text: "52" },
                { label: "D", text: "78" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由直角三角形母子相似（射影定理）：斜邊上的高 CD² ＝ AD × BD ＝ 4 × 9 ＝ 36，得 CD ＝ 6。",
                  "斜邊全長 AB ＝ AD ＋ BD ＝ 4 ＋ 9 ＝ 13。",
                  "△ABC 面積 ＝ ½ × AB × CD ＝ ½ × 13 × 6 ＝ 39。"
                ],
                conceptBasis: "母子相似定理 CD² ＝ AD × BD 與三角形面積公式。",
                formula: "CD ＝ √(AD·BD)，Area ＝ ½·AB·CD",
                optionAnalysis: {
                  A: "算得 CD² ＝ 36 後直接當作面積。",
                  B: "正確，½ × (4＋9) × 6 ＝ 39。",
                  C: "此為 AC² ＝ 4 × 13 ＝ 52，非面積。",
                  D: "忘記乘以 ½，算成 13 × 6 ＝ 78。"
                }
              }
            },
            {
              id: "jh9-1-u1-q5",
              unitId: "jh9-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 高中先修",
              stem: "[超綱延伸] 在直角三角形中，已知銳角 θ 滿足 sin θ ＝ 3/5，則 cos θ ＋ tan θ 之值為何？",
              options: [
                { label: "A", text: "23/20" },
                { label: "B", text: "27/20" },
                { label: "C", text: "31/20" },
                { label: "D", text: "7/4" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "因 θ 為銳角且 sin θ ＝ 對邊/斜邊 ＝ 3/5，可構造「對邊＝3、斜邊＝5」的直角三角形。",
                  "由畢氏定理得鄰邊 ＝ √(5² − 3²) ＝ 4。",
                  "因此 cos θ ＝ 4/5，tan θ ＝ 3/4。",
                  "cos θ ＋ tan θ ＝ 4/5 ＋ 3/4 ＝ 16/20 ＋ 15/20 ＝ 31/20。"
                ],
                conceptBasis: "銳角三角函數定義與 3-4-5 畢氏數。",
                formula: "sin²θ ＋ cos²θ ＝ 1；tan θ ＝ sin θ / cos θ",
                optionAnalysis: {
                  A: "計算通分錯誤（如誤算 8/20＋15/20）。",
                  B: "分子加減失誤。",
                  C: "正確，16/20 ＋ 15/20 ＝ 31/20。",
                  D: "誤將 tan θ 當成 4/3 或直接把 4/5 當作 1。"
                }
              }
            },
            {
              id: "jh9-1-u1-q6",
              unitId: "jh9-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 拔尖整合",
              stem: "[超綱延伸] 在 △ABC 中，已知 AB ＝ 8、AC ＝ 10、∠BAC ＝ 30°。若 ∠BAC 的內角平分線交 BC 於點 D，則 △ABD 的面積為何？",
              options: [
                { label: "A", text: "80/9" },
                { label: "B", text: "10" },
                { label: "C", text: "100/9" },
                { label: "D", text: "160/9" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "先由正弦面積公式求 △ABC 總面積：Area ＝ ½ × AB × AC × sin 30° ＝ ½ × 8 × 10 × ½ ＝ 20。",
                  "由內角平分線性質，BD：DC ＝ AB：AC ＝ 8：10 ＝ 4：5。",
                  "因為 △ABD 與 △ACD 等高，面積比等於底邊比 4：5，故 △ABD 佔總面積的 4/(4＋5) ＝ 4/9。",
                  "Area(△ABD) ＝ 20 × (4/9) ＝ 80/9。"
                ],
                conceptBasis: "正弦面積公式 ½bc sin A 與內角平分線分比性質。",
                formula: "Area(△ABD) ＝ (½·AB·AC·sin A) × AB/(AB＋AC)",
                optionAnalysis: {
                  A: "正確，20 × 4/9 ＝ 80/9。",
                  B: "誤以為角平分線會將面積平分（只有等腰三角形才平分）。",
                  C: "此為 △ACD 的面積（20 × 5/9 ＝ 100/9）。",
                  D: "計算總面積時忘記乘以 ½ 或 sin 30°。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: jh9-1-u2 (Ch2) ==================== */
        {
          id: "jh9-1-u2",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch2",
          title: "圓形性質與角度運算",
          subtitle: "點線圓位置、弦心距與切線長定理、圓心角／圓周角／弦切角與圓內接四邊形",
          examTags: ["弦心距畢氏", "切線長定理", "圓周角定理", "直徑對直角", "圓內接四邊形", "圓冪先修"],
          summary:
            "圓是會考幾何推理與角度計算的超級核心。本單元從點、直線與圓的距離判別切入，串聯弦心距垂直平分弦、切線垂直過切點半徑、切線長定理，再系統化統整圓心角、圓周角、弦切角與圓內接四邊形的角度換算，並於拔尖層銜接高中圓方程式與圓冪定理。",
          seniorBridge: {
            title: "銜接高中數學：圓與直線方程式、切線斜率與圓冪",
            desc: "將國中純幾何的圓心半徑距離 d 與 r 比較，轉譯為解析幾何的圓標準式 (x−h)²＋(y−k)²＝r² 與點到直線距離公式。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握點／直線與圓的位置關係、弦心距畢氏三角形，以及圓外一點兩切線等長性質。",
              quickCheck: "圓心到一直線的距離 d 與半徑 r 滿足什麼關係時，該直線恰為圓的切線？",
              keyPoints: [
                {
                  heading: "弦心距性質與點、線、圓位置關係",
                  content:
                    "設圓 O 半徑為 r，圓心 O 到直線 L 的垂直距離為 d：d ＜ r 時相交於兩點（割線）；d ＝ r 時相交於一點（切線）；d ＞ r 時不相交。對於圓上任意一弦 AB，自圓心 O 作弦心距 OM ⊥ AB，必「垂直平分」該弦（AM ＝ BM ＝ L/2），且半徑 r、弦心距 d、半弦長 L/2 構成直角三角形，滿足畢氏定理 r² ＝ d² ＋ (L/2)²；弦愈長，弦心距愈短。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>r</mi><mn>2</mn></msup><mo>=</mo><msup><mi>d</mi><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mfrac><mi>L</mi><mn>2</mn></mfrac><mo>)</mo></mrow><mn>2</mn></msup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>d</mi><mo>=</mo><mi>r</mi><mo>⇔</mo><mtext>相切</mtext></mrow></math>',
                  svgCaption: "弦心距 OM 垂直平分弦 AB，與半徑構成關鍵直角三角形",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓的弦心距與半徑構成直角三角形示意圖">
  <defs>
    <marker id="jhm9-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">弦心距垂直平分弦：r² ＝ d² ＋ (L/2)²</text>
  <circle cx="150" cy="134" r="82" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="84" y1="182" x2="216" y2="182" stroke="#1e293b" stroke-width="2.4"/>
  <line x1="150" y1="134" x2="150" y2="182" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="150" y1="134" x2="216" y2="182" stroke="#0f766e" stroke-width="2.2"/>
  <rect x="150" y="172" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.4"/>
  <circle cx="150" cy="134" r="3.5" fill="#2563eb"/>
  <circle cx="150" cy="182" r="3.5" fill="#dc2626"/>
  <rect x="266" y="54" width="194" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="142" y="126" text-anchor="end" font-weight="700" fill="#1e3a8a">O</text>
    <text x="74" y="188" text-anchor="end" font-weight="700" fill="#1e293b">A</text>
    <text x="226" y="188" text-anchor="start" font-weight="700" fill="#1e293b">B</text>
    <text x="150" y="200" text-anchor="middle" font-weight="700" fill="#dc2626">M</text>
    <text x="138" y="162" text-anchor="end" font-weight="700" fill="#dc2626">d</text>
    <text x="190" y="152" text-anchor="start" font-weight="700" fill="#0f766e">r</text>
    <text x="184" y="198" text-anchor="middle" font-size="11" fill="#334155">L/2</text>
    <text x="363" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">直線與圓位置判別</text>
    <text x="280" y="108" fill="#2563eb">• d ＜ r ：相交 2 點（割線）</text>
    <text x="280" y="136" font-weight="700" fill="#dc2626">• d ＝ r ：相交 1 點（切線）</text>
    <text x="280" y="164" fill="#64748b">• d ＞ r ：不相交（圓外）</text>
    <text x="280" y="194" font-size="11" font-weight="700" fill="#0f766e">弦愈長，弦心距 d 愈短</text>
    <text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">遇求弦長或半徑，立刻連接「圓心－端點」與「弦心距」造直角三角形</text>
  </g>
</svg>`
                },
                {
                  heading: "切線性質、切線長定理與圓外切四邊形",
                  content:
                    "過切點的半徑必垂直於切線（OA ⊥ PA）。由圓外一點 P 向圓所作的兩條切線段等長（PA ＝ PB），且 OP 平分 ∠APB 與 ∠AOB，同時垂直平分切點弦 AB（由 RHS 全等證明）。推論至「圓外切四邊形 ABCD」：因四頂點出發之切線段兩兩相等，故必滿足「兩組對邊和相等」（AB ＋ CD ＝ BC ＋ DA）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mrow><mi>P</mi><mi>A</mi></mrow><mo>‾</mo></mover><mo>=</mo><mover><mrow><mi>P</mi><mi>B</mi></mrow><mo>‾</mo></mover><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mover><mrow><mi>A</mi><mi>B</mi></mrow><mo>‾</mo></mover><mo>+</mo><mover><mrow><mi>C</mi><mi>D</mi></mrow><mo>‾</mo></mover><mo>=</mo><mover><mrow><mi>B</mi><mi>C</mi></mrow><mo>‾</mo></mover><mo>+</mo><mover><mrow><mi>D</mi><mi>A</mi></mrow><mo>‾</mo></mover></mrow></math>',
                  svgCaption: "切線長定理（PA ＝ PB，OA ⊥ PA）與圓外切四邊形對邊和相等",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="切線長定理與圓外切四邊形示意圖">
  <defs>
    <marker id="jhm9-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">切線長定理與圓外切四邊形性質</text>
  <circle cx="122" cy="134" r="64" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <line x1="258" y1="134" x2="152" y2="77.4" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="258" y1="134" x2="152" y2="190.6" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="122" y1="134" x2="152" y2="77.4" stroke="#0f766e" stroke-width="1.8"/>
  <line x1="122" y1="134" x2="152" y2="190.6" stroke="#0f766e" stroke-width="1.8"/>
  <line x1="122" y1="134" x2="258" y2="134" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>
  <circle cx="122" cy="134" r="3.5" fill="#2563eb"/>
  <circle cx="258" cy="134" r="3.5" fill="#dc2626"/>
  <circle cx="152" cy="77.4" r="3.5" fill="#0f766e"/>
  <circle cx="152" cy="190.6" r="3.5" fill="#0f766e"/>
  <rect x="292" y="54" width="168" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="110" y="138" text-anchor="end" font-weight="700" fill="#1e3a8a">O</text>
    <text x="268" y="138" text-anchor="start" font-weight="700" fill="#dc2626">P</text>
    <text x="156" y="68" text-anchor="middle" font-weight="700" fill="#0f766e">A (90°)</text>
    <text x="156" y="210" text-anchor="middle" font-weight="700" fill="#0f766e">B (90°)</text>
    <text x="376" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">兩大必背結論</text>
    <text x="304" y="108" font-weight="700" fill="#dc2626">1. PA ＝ PB</text>
    <text x="304" y="132" fill="#334155">   ∠AOB ＋ ∠APB ＝ 180°</text>
    <text x="304" y="162" font-weight="700" fill="#0f766e">2. 圓外切四邊形</text>
    <text x="304" y="186" fill="#334155">   AB ＋ CD ＝ BC ＋ DA</text>
    <text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">看到切線立刻連「圓心到切點」標上 90° 直角記號</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練圓心角、圓周角、半圓對直角、圓內接四邊形對角互補與弦切角定理。",
              quickCheck: "若四邊形 ABCD 四頂點都在圓上，已知 ∠A ＝ 75°，則其對角 ∠C 與外角 ∠DCE 各為幾度？",
              keyPoints: [
                {
                  heading: "圓心角、圓周角與直徑所對圓周角（90°）",
                  content:
                    "弧的度數等於它所對的「圓心角」度數；頂點在圓周上的「圓周角」，度數恆等於所對弧度數的一半（即同弧所對圓心角的一半）。由此衍伸兩大關鍵工具：(1) 同弧（或等弧）所對的所有圓周角皆相等；(2) 直徑所對的半圓弧為 180°，故「直徑所對的圓周角必為 90°」，反之直角三角形的斜邊即為其外接圓直徑。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>∠</mo><mi>A</mi><mi>P</mi><mi>B</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>∠</mo><mi>A</mi><mi>O</mi><mi>B</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mover><mrow><mi>A</mi><mi>B</mi></mrow><mo>⌢</mo></mover></mrow></math>',
                  svgCaption: "同弧所對圓周角為圓心角之半，半圓直徑所對圓周角必為 90°",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓心角與圓周角及直徑所對直角示意圖">
  <defs>
    <marker id="jhm9-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">圓心角（2θ）vs. 圓周角（θ）與直徑對直角</text>
  <circle cx="132" cy="134" r="76" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <line x1="132" y1="134" x2="78" y2="188" stroke="#dc2626" stroke-width="2"/>
  <line x1="132" y1="134" x2="186" y2="188" stroke="#dc2626" stroke-width="2"/>
  <line x1="132" y1="58" x2="78" y2="188" stroke="#0f766e" stroke-width="2"/>
  <line x1="132" y1="58" x2="186" y2="188" stroke="#0f766e" stroke-width="2"/>
  <circle cx="132" cy="134" r="3.5" fill="#dc2626"/>
  <circle cx="132" cy="58" r="3.5" fill="#0f766e"/>
  <circle cx="352" cy="134" r="76" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <line x1="276" y1="134" x2="428" y2="134" stroke="#1e293b" stroke-width="2.2"/>
  <line x1="276" y1="134" x2="386" y2="66" stroke="#2563eb" stroke-width="2"/>
  <line x1="428" y1="134" x2="386" y2="66" stroke="#2563eb" stroke-width="2"/>
  <circle cx="352" cy="134" r="3.5" fill="#1e293b"/>
  <circle cx="386" cy="66" r="3.5" fill="#dc2626"/>
  <g class="svg-anno" font-size="11.5">
    <text x="132" y="50" text-anchor="middle" font-weight="700" fill="#0f766e">P (θ)</text>
    <text x="132" y="124" text-anchor="middle" font-weight="700" fill="#dc2626">O (2θ)</text>
    <text x="68" y="200" text-anchor="end" font-weight="700" fill="#1e3a8a">A</text>
    <text x="196" y="200" text-anchor="start" font-weight="700" fill="#1e3a8a">B</text>
    <text x="132" y="232" text-anchor="middle" font-weight="700" fill="#1e40af">∠APB ＝ ½ ∠AOB</text>
    <text x="266" y="138" text-anchor="end" font-weight="700" fill="#1e293b">C</text>
    <text x="438" y="138" text-anchor="start" font-weight="700" fill="#1e293b">D</text>
    <text x="392" y="56" text-anchor="start" font-weight="700" fill="#dc2626">Q (90°)</text>
    <text x="352" y="152" text-anchor="middle" font-size="11" fill="#475569">直徑 CD</text>
    <text x="352" y="232" text-anchor="middle" font-weight="700" fill="#166534">直徑所對圓周角必為 90°</text>
  </g>
</svg>`
                },
                {
                  heading: "圓內接四邊形對角互補與弦切角定理",
                  content:
                    "四個頂點皆在圓周上的四邊形稱為「圓內接四邊形」，因一組對角所對的兩弧恰好拼成整個圓周 360°，故兩對角必互補（∠A ＋ ∠C ＝ 180°），且「任一外角等於其內對角」。另外，圓的切線與過切點的弦所夾之角稱為「弦切角」，其度數等於所夾弧度數的一半，因此也等於該弧所對的圓周角。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>∠</mo><mi>A</mi><mo>+</mo><mo>∠</mo><mi>C</mi><mo>=</mo><mn>180</mn><mo>°</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>弦切角</mtext><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mtext>所夾弧</mtext><mo>=</mo><mtext>所對圓周角</mtext></mrow></math>',
                  svgCaption: "圓內接四邊形（對角互補、外角＝內對角）與弦切角等於所對圓周角",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓內接四邊形與弦切角定理圖">
  <defs>
    <marker id="jhm9-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">圓內接四邊形與弦切角定理</text>
  <circle cx="128" cy="134" r="72" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <polygon points="86,76 186,92 178,186 72,178" fill="#ffffff" fill-opacity="0.7" stroke="#1e40af" stroke-width="2"/>
  <line x1="178" y1="186" x2="232" y2="190" stroke="#dc2626" stroke-width="2"/>
  <circle cx="356" cy="128" r="68" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>
  <line x1="274" y1="196" x2="442" y2="196" stroke="#dc2626" stroke-width="2.2"/>
  <polygon points="356,196 418,100 302,88" fill="none" stroke="#0f766e" stroke-width="2"/>
  <circle cx="356" cy="196" r="3.5" fill="#dc2626"/>
  <g class="svg-anno" font-size="11.5">
    <text x="76" y="72" text-anchor="end" font-weight="700" fill="#1e3a8a">A (α)</text>
    <text x="196" y="90" text-anchor="start" font-weight="700" fill="#1e3a8a">B</text>
    <text x="172" y="204" text-anchor="middle" font-weight="700" fill="#1e3a8a">C</text>
    <text x="64" y="186" text-anchor="end" font-weight="700" fill="#1e3a8a">D</text>
    <text x="220" y="182" text-anchor="middle" font-weight="700" fill="#dc2626">外角 α</text>
    <text x="128" y="234" text-anchor="middle" font-weight="700" fill="#1e40af">∠A＋∠C＝180°；外角＝∠A</text>
    <text x="356" y="214" text-anchor="middle" font-weight="700" fill="#dc2626">切點 T</text>
    <text x="396" y="190" text-anchor="start" font-weight="700" fill="#dc2626">弦切角 β</text>
    <text x="294" y="84" text-anchor="end" font-weight="700" fill="#0f766e">圓周角 β</text>
    <text x="356" y="234" text-anchor="middle" font-weight="700" fill="#92400e">弦切角 ＝ 所對圓周角</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中座標圓標準式 (x−h)²＋(y−k)²＝r²，以及圓冪定理（相交弦、割線、切割線）。",
              quickCheck: "若圓外一點 P 作切線切圓於 T，作割線交圓於 A、B 兩點，為何 △PTA ～ △PBT？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 座標平面上的圓標準式與點圓判別",
                  content:
                    "[超綱延伸] 在座標平面上，到定點（圓心 (h, k)）距離恆等於定長（半徑 r ＞ 0）的所有點 (x, y) 所成圖形即為圓。由兩點距離公式平方可得圓標準式：(x − h)² ＋ (y − k)² ＝ r²。將任意點 P(x₀, y₀) 代入左側 S ＝ (x₀ − h)² ＋ (y₀ − k)²：若 S ＜ r² 則點在圓內；S ＝ r² 在圓上；S ＞ r² 在圓外。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mi>h</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mi>y</mi><mo>−</mo><mi>k</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup></mrow></math>',
                  svgCaption: "[超綱延伸] 圓標準式座標幾何圖示：點在圓內、圓上與圓外的代數判別",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="座標平面圓標準式與點圓位置判別圖">
  <defs>
    <marker id="jhm9-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 圓標準式 (x − h)² ＋ (y − k)² ＝ r²</text>
  <line x1="36" y1="204" x2="254" y2="204" stroke="#64748b" stroke-width="1.6" marker-end="url(#jhm9-u2-m5)"/>
  <line x1="68" y1="224" x2="68" y2="44" stroke="#64748b" stroke-width="1.6" marker-end="url(#jhm9-u2-m5)"/>
  <circle cx="152" cy="128" r="62" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="152" y1="128" x2="196" y2="84" stroke="#dc2626" stroke-width="2"/>
  <circle cx="152" cy="128" r="3.5" fill="#2563eb"/>
  <circle cx="196" cy="84" r="3.5" fill="#dc2626"/>
  <circle cx="130" cy="146" r="3.5" fill="#16a34a"/>
  <circle cx="228" cy="158" r="3.5" fill="#9333ea"/>
  <rect x="272" y="54" width="188" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="152" y="144" text-anchor="middle" font-weight="700" fill="#1e3a8a">O(h, k)</text>
    <text x="172" y="98" text-anchor="end" font-weight="700" fill="#dc2626">r</text>
    <text x="206" y="82" text-anchor="start" font-size="11" fill="#dc2626">P(x, y)</text>
    <text x="122" y="160" text-anchor="end" font-size="10.5" fill="#166534">圓內</text>
    <text x="234" y="174" text-anchor="middle" font-size="10.5" fill="#7e22ce">圓外</text>
    <text x="366" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">代入 (x₀−h)²＋(y₀−k)²</text>
    <text x="286" y="110" fill="#166534">• ＜ r² ：點在圓內</text>
    <text x="286" y="138" font-weight="700" fill="#dc2626">• ＝ r² ：點在圓上</text>
    <text x="286" y="166" fill="#7e22ce">• ＞ r² ：點在圓外</text>
    <text x="286" y="194" font-size="10.5" fill="#475569">本質即畢氏兩點距離公式</text>
    <text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">注意括號內為減號：圓 (x＋2)²＋(y−3)²＝9 的圓心為 (−2, 3)，r＝3</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 圓冪定理：相交弦、割線與切割線乘積不變",
                  content:
                    "[超綱延伸] 結合圓周角／弦切角與 AA 相似，可推得幾何威力極強的「圓冪定理」：(1) 相交弦定理（圓內兩弦交於 P）：PA × PB ＝ PC × PD；(2) 割線定理（圓外 P 作兩割線）：PA × PB ＝ PC × PD（注意皆為「從 P 出發的近段 × 全段」）；(3) 切割線定理（圓外 P 作切線 PT 與割線 PAB）：PT² ＝ PA × PB。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mi>A</mi><mo>×</mo><mi>P</mi><mi>B</mi><mo>=</mo><mi>P</mi><mi>C</mi><mo>×</mo><mi>P</mi><mi>D</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msup><mrow><mi>P</mi><mi>T</mi></mrow><mn>2</mn></msup><mo>=</mo><mi>P</mi><mi>A</mi><mo>×</mo><mi>P</mi><mi>B</mi></mrow></math>',
                  svgCaption: "[超綱延伸] 圓冪定理三型態：相交弦與切割線乘積恆定",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓冪定理相交弦與切割線示意圖">
  <defs>
    <marker id="jhm9-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 圓冪定理：相交弦與切割線</text>
  <circle cx="120" cy="130" r="68" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <line x1="64" y1="92" x2="178" y2="166" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="74" y1="178" x2="162" y2="76" stroke="#0f766e" stroke-width="2.2"/>
  <circle cx="116" cy="126" r="3.5" fill="#0f172a"/>
  <circle cx="358" cy="126" r="64" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
  <line x1="252" y1="190" x2="358" y2="190" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="252" y1="190" x2="412" y2="90" stroke="#0f766e" stroke-width="2.2"/>
  <circle cx="252" cy="190" r="3.5" fill="#0f172a"/>
  <circle cx="358" cy="190" r="3.5" fill="#dc2626"/>
  <circle cx="304" cy="158" r="3.5" fill="#0f766e"/>
  <circle cx="412" cy="90" r="3.5" fill="#0f766e"/>
  <g class="svg-anno" font-size="11.5">
    <text x="56" y="88" text-anchor="end" font-weight="700" fill="#dc2626">A</text>
    <text x="186" y="172" text-anchor="start" font-weight="700" fill="#dc2626">B</text>
    <text x="66" y="186" text-anchor="end" font-weight="700" fill="#0f766e">C</text>
    <text x="170" y="74" text-anchor="start" font-weight="700" fill="#0f766e">D</text>
    <text x="116" y="116" text-anchor="middle" font-weight="700" fill="#0f172a">P</text>
    <text x="120" y="226" text-anchor="middle" font-weight="700" fill="#1e40af">PA × PB ＝ PC × PD</text>
    <text x="242" y="196" text-anchor="end" font-weight="700" fill="#0f172a">P</text>
    <text x="360" y="208" text-anchor="middle" font-weight="700" fill="#dc2626">T</text>
    <text x="294" y="150" text-anchor="end" font-weight="700" fill="#0f766e">A</text>
    <text x="422" y="88" text-anchor="start" font-weight="700" fill="#0f766e">B</text>
    <text x="352" y="232" text-anchor="middle" font-weight="700" fill="#5b21b6">PT² ＝ PA × PB（近段×全段）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "圓內接四邊形 vs. 圓外切四邊形（極易背反！）",
              subtitle: "一個管「對角」，一個管「對邊」",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["圓內接四邊形（四點在圓上）", "誤以為對邊和相等", "正確：對角互補（∠A＋∠C＝180°），外角＝內對角"],
                ["圓外切四邊形（四邊切於圓）", "誤以為對角互補", "正確：對邊和相等（AB＋CD＝BC＋DA）"],
                ["平行四邊形與圓", "以為所有平行四邊形都能內接於圓", "只有「矩形／正方形」對角互補可內接於圓；只有「菱形／正方形」對邊和相等可外切於圓"]
              ],
              tip: "記憶口訣：「內接看四個角（對角互補 180°），外切看四條邊（切線等長 → 對邊和相等）！」"
            },
            {
              title: "圓周角、圓心角與割線定理「段長」誤用",
              subtitle: "看清頂點位置與是否為全段",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["優弧與劣弧的圓周角", "題目給劣弧 80°，卻求劣弧上的圓周角時直接除以 2 得 40°", "點在劣弧上所對的是「優弧 280°」，圓周角應為 280°/2 ＝ 140°（互補）"],
                ["割線／切割線公式", "把 PT² ＝ PA × PB 誤算成 PA × AB（乘到弦長 AB）", "必須從圓外點 P 起算：「近段 PA × 全段 PB」，PB ＝ PA ＋ AB"],
                ["弦心距算弦長", "畢氏定理算出半弦長 8 就直接當答案", "弦心距把弦平分，完整弦長必須再 × 2 才是 16"]
              ],
              tip: "算完弦長檢查「有沒有 ×2」；算圓周角先用手指沿兩邊畫出它張開面對的是哪一段弧！"
            }
          ],
          questions: [
            {
              id: "jh9-1-u2-q1",
              unitId: "jh9-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "已知圓 O 的半徑為 10 公分，若圓內有一弦 AB 的長度為 16 公分，則圓心 O 到弦 AB 的距離（弦心距）為多少公分？",
              options: [
                { label: "A", text: "4" },
                { label: "B", text: "6" },
                { label: "C", text: "8" },
                { label: "D", text: "2√11" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "弦心距垂直平分弦 AB，故半弦長 ＝ 16 ÷ 2 ＝ 8 公分。",
                  "半徑 r ＝ 10、半弦長 8 與弦心距 d 構成直角三角形。",
                  "由畢氏定理：d ＝ √(10² − 8²) ＝ √(100 − 64) ＝ √36 ＝ 6 公分。"
                ],
                conceptBasis: "弦心距垂直平分弦與畢氏定理。",
                formula: "d ＝ √(r² − (L/2)²)",
                optionAnalysis: {
                  A: "誤以為弦心距為 10 − 6 或 20 − 16。",
                  B: "正確，6-8-10 直角三角形得 d ＝ 6。",
                  C: "此為半弦長，非弦心距。",
                  D: "未先將弦長除以 2 造成計算錯誤。"
                }
              }
            },
            {
              id: "jh9-1-u2-q2",
              unitId: "jh9-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "在圓 O 上有 A、B 兩點，已知劣弧 AB 的度數為 84°。若點 P 位於優弧 AB 上，則圓周角 ∠APB 的度數為何？",
              options: [
                { label: "A", text: "42°" },
                { label: "B", text: "84°" },
                { label: "C", text: "138°" },
                { label: "D", text: "168°" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "點 P 位於優弧 AB 上，故圓周角 ∠APB 所張開面對的弧為劣弧 AB（84°）。",
                  "圓周角度數等於所對弧度數的一半：∠APB ＝ 84° ÷ 2 ＝ 42°。"
                ],
                conceptBasis: "圓周角等於所對弧度數之一半。",
                formula: "∠APB ＝ ½ × 弧 AB",
                optionAnalysis: {
                  A: "正確，84° ÷ 2 ＝ 42°。",
                  B: "此為圓心角 ∠AOB 的度數，非圓周角。",
                  C: "此為點 P 在劣弧 AB 上時的圓周角（180° − 42° ＝ 138°）。",
                  D: "誤將弧度乘以 2。"
                }
              }
            },
            {
              id: "jh9-1-u2-q3",
              unitId: "jh9-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "若四邊形 ABCD 外切於圓 O（四邊皆與圓 O 相切），已知 AB ＝ 9、BC ＝ 11、CD ＝ 13，則線段 DA 的長度為何？",
              options: [
                { label: "A", text: "7" },
                { label: "B", text: "11" },
                { label: "C", text: "15" },
                { label: "D", text: "17" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由切線長定理推得：圓外切四邊形的兩組對邊和相等，即 AB ＋ CD ＝ BC ＋ DA。",
                  "代入數值：9 ＋ 13 ＝ 11 ＋ DA。",
                  "22 ＝ 11 ＋ DA，解得 DA ＝ 11。"
                ],
                conceptBasis: "圓外切四邊形對邊和相等。",
                formula: "AB ＋ CD ＝ BC ＋ DA",
                optionAnalysis: {
                  A: "誤將鄰邊相加減：11＋9−13 ＝ 7。",
                  B: "正確，9 ＋ 13 − 11 ＝ 11。",
                  C: "誤算為 13 ＋ 11 − 9 ＝ 15。",
                  D: "代入錯誤算成 13 ＋ 9 − 5。"
                }
              }
            },
            {
              id: "jh9-1-u2-q4",
              unitId: "jh9-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "已知 AB 為圓 O 的直徑，C 為圓周上一點且 ∠CAB ＝ 32°。過點 C 作圓 O 的切線，交 AB 的延長線於點 P，則 ∠CPB 的度數為何？",
              options: [
                { label: "A", text: "26°" },
                { label: "B", text: "32°" },
                { label: "C", text: "58°" },
                { label: "D", text: "64°" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "連接半徑 OC。因為 OA ＝ OC，△OAC 為等腰三角形，故 ∠OCA ＝ ∠CAB ＝ 32°。",
                  "由三角形外角定理，圓心角 ∠COP ＝ ∠CAB ＋ ∠OCA ＝ 32° ＋ 32° ＝ 64°。",
                  "因 PC 為過切點 C 的切線，故 OC ⊥ PC（∠OCP ＝ 90°）。",
                  "在 Rt△OCP 中，∠CPB ＝ 90° − ∠COP ＝ 90° − 64° ＝ 26°。"
                ],
                conceptBasis: "切線垂直半徑、圓心角等於圓周角 2 倍。",
                formula: "∠COP ＝ 2∠CAB；∠CPB ＝ 90° − ∠COP",
                optionAnalysis: {
                  A: "正確，90° − 2 × 32° ＝ 26°。",
                  B: "此為弦切角 ∠BCP 與 ∠CAB 的度數，非 ∠CPB。",
                  C: "此為 ∠ABC ＝ 90° − 32° ＝ 58°。",
                  D: "此為圓心角 ∠COP 的度數。"
                }
              }
            },
            {
              id: "jh9-1-u2-q5",
              unitId: "jh9-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 高中先修",
              stem: "[超綱延伸] 座標平面上有一圓方程式為 (x − 3)² ＋ (y ＋ 2)² ＝ 25，請問下列哪一個點位於此圓的「外部」？",
              options: [
                { label: "A", text: "(0, 1)" },
                { label: "B", text: "(3, 3)" },
                { label: "C", text: "(6, 2)" },
                { label: "D", text: "(7, 2)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "將各選項座標 (x, y) 代入 (x − 3)² ＋ (y ＋ 2)²，若結果大於 25 即在圓外。",
                  "(A) (0−3)² ＋ (1＋2)² ＝ 9 ＋ 9 ＝ 18 ＜ 25（圓內）。",
                  "(B) (3−3)² ＋ (3＋2)² ＝ 0 ＋ 25 ＝ 25（圓上）。",
                  "(C) (6−3)² ＋ (2＋2)² ＝ 9 ＋ 16 ＝ 25（圓上）。",
                  "(D) (7−3)² ＋ (2＋2)² ＝ 16 ＋ 16 ＝ 32 ＞ 25（圓外）。"
                ],
                conceptBasis: "圓標準式與點在圓內、圓上、圓外之代數判別。",
                formula: "(x₀ − h)² ＋ (y₀ − k)² ＞ r² ⇔ 點在圓外",
                optionAnalysis: {
                  A: "代入得 18 ＜ 25，在圓內。",
                  B: "代入得 25 ＝ 25，在圓上。",
                  C: "代入得 25 ＝ 25，在圓上。",
                  D: "正確，代入得 32 ＞ 25，在圓外。"
                }
              }
            },
            {
              id: "jh9-1-u2-q6",
              unitId: "jh9-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 拔尖整合",
              stem: "[超綱延伸] 自圓外一點 P 作切線切圓於 T，並作一割線依序交圓於 A、B 兩點。若 PA ＝ 4、弦長 AB ＝ 5，則切線段 PT 的長度為何？",
              options: [
                { label: "A", text: "2√5" },
                { label: "B", text: "6" },
                { label: "C", text: "3√5" },
                { label: "D", text: "9" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "因 P、A、B 依序共線，全段 PB ＝ PA ＋ AB ＝ 4 ＋ 5 ＝ 9。",
                  "由切割線定理（圓冪定理）：PT² ＝ PA × PB ＝ 4 × 9 ＝ 36。",
                  "取正根得 PT ＝ √36 ＝ 6。"
                ],
                conceptBasis: "圓冪定理（切割線定理）：PT² ＝ PA × PB。",
                formula: "PT² ＝ PA × (PA ＋ AB)",
                optionAnalysis: {
                  A: "誤代為 PA × AB ＝ 4 × 5 ＝ 20，開根號得 2√5。",
                  B: "正確，√(4 × 9) ＝ 6。",
                  C: "誤算為 √(5 × 9) ＝ 3√5。",
                  D: "此為 PB 的長度，忘記與 PA 相乘再開根號。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 3: jh9-1-u3 (Ch3) ==================== */
        {
          id: "jh9-1-u3",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch3",
          title: "幾何證明與三角形的三心",
          subtitle: "幾何推理格式、外心外接圓、內心 r＝2A/s、重心 2:1 與六等分面積",
          examTags: ["幾何推理", "外心斜邊中點", "內心面積公式", "重心2:1", "三心比較", "向量歐拉線"],
          summary:
            "本單元建立嚴謹的「已知 → 求證 → 證明」演繹邏輯，並完整統整三角形三大核心幾何中心：外心（到三頂點等距）、內心（到三邊等距）與重心（中線 2：1 與六等分面積）。同時於進階篇引入高中向量分點公式、重心座標與歐拉線定理，為高中解析幾何鋪路。",
          seniorBridge: {
            title: "銜接高中數學：平面向量分點公式與三角形五心座標",
            desc: "將國中純尺規幾何的三心性質，升級為高中向量線性組合 OG ＝ ⅓(OA＋OB＋OC) 與分點公式計算，大幅縮短複雜幾何題的推導步數。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟悉幾何證明三段論證結構，並掌握「外心」的定義、位置（銳／直／鈍角）與外接圓半徑。",
              quickCheck: "直角三角形的外心必落在哪裡？若兩股長分別為 6 與 8，外接圓半徑是多少？",
              keyPoints: [
                {
                  heading: "幾何證明標準格式與中垂線／角平分線逆定理",
                  content:
                    "完整的幾何證明包含「已知（條件）、求證（結論）、證明（步步有據的推理）」。每一步須寫明依據（如 SSS/SAS/ASA/AAS/RHS 全等、等腰三角形底角相等、外角定理）。兩大最常用輔助工具：(1) 中垂線性質：線段中垂線上任一點到兩端點等距；(2) 角平分線性質：角平分線上任一點到角的兩邊垂直距離等距。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>∈</mo><mtext>中垂線</mtext><mo>⇔</mo><mi>P</mi><mi>A</mi><mo>=</mo><mi>P</mi><mi>B</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Q</mi><mo>∈</mo><mtext>角平分線</mtext><mo>⇔</mo><mi>d</mi><mo>(</mo><mi>Q</mi><mo>,</mo><msub><mi>L</mi><mn>1</mn></msub><mo>)</mo><mo>=</mo><mi>d</mi><mo>(</mo><mi>Q</mi><mo>,</mo><msub><mi>L</mi><mn>2</mn></msub><mo>)</mo></mrow></math>',
                  svgCaption: "中垂線（到兩端點等距）與角平分線（到兩邊等距）對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中垂線性質與角平分線性質對照圖">
  <defs>
    <marker id="jhm9-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">三心推導基石：中垂線 vs. 角平分線</text>
  <line x1="48" y1="184" x2="212" y2="184" stroke="#1e293b" stroke-width="2.2"/>
  <line x1="130" y1="54" x2="130" y2="206" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="130" y1="86" x2="48" y2="184" stroke="#dc2626" stroke-width="2"/>
  <line x1="130" y1="86" x2="212" y2="184" stroke="#dc2626" stroke-width="2"/>
  <rect x="130" y="174" width="10" height="10" fill="none" stroke="#2563eb" stroke-width="1.4"/>
  <circle cx="130" cy="86" r="3.5" fill="#dc2626"/>
  <line x1="274" y1="184" x2="432" y2="76" stroke="#1e293b" stroke-width="2.2"/>
  <line x1="274" y1="184" x2="442" y2="184" stroke="#1e293b" stroke-width="2.2"/>
  <line x1="274" y1="184" x2="438" y2="130" stroke="#0f766e" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="386" y1="147" x2="386" y2="184" stroke="#dc2626" stroke-width="2"/>
  <line x1="386" y1="147" x2="365" y2="122" stroke="#dc2626" stroke-width="2"/>
  <rect x="376" y="174" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.4"/>
  <circle cx="386" cy="147" r="3.5" fill="#dc2626"/>
  <g class="svg-anno" font-size="11.5">
    <text x="130" y="76" text-anchor="middle" font-weight="700" fill="#dc2626">P</text>
    <text x="42" y="198" text-anchor="middle" font-weight="700" fill="#1e293b">A</text>
    <text x="218" y="198" text-anchor="middle" font-weight="700" fill="#1e293b">B</text>
    <text x="130" y="232" text-anchor="middle" font-weight="700" fill="#1e40af">PA ＝ PB（孕育外心 O）</text>
    <text x="266" y="190" text-anchor="end" font-weight="700" fill="#1e293b">O</text>
    <text x="398" y="144" text-anchor="start" font-weight="700" fill="#dc2626">Q</text>
    <text x="360" y="232" text-anchor="middle" font-weight="700" fill="#0f766e">QD₁ ＝ QD₂（孕育內心 I）</text>
  </g>
</svg>`
                },
                {
                  heading: "外心 O：三邊中垂線交點與外接圓半徑 R",
                  content:
                    "三角形三邊中垂線必共交於一點，稱為「外心 O」，它是外接圓的圓心，故到三頂點等距（OA ＝ OB ＝ OC ＝ R）。外心位置隨三角形形狀改變：銳角三角形在內部、直角三角形恰好在「斜邊中點」（因此斜邊中線長 ＝ 斜邊之半 ＝ R）、鈍角三角形在外部。角度關係：銳角三角形 ∠BOC ＝ 2∠A；鈍角三角形（∠A ＞ 90°）則為 ∠BOC ＝ 360° − 2∠A。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>O</mi><mi>A</mi><mo>=</mo><mi>O</mi><mi>B</mi><mo>=</mo><mi>O</mi><mi>C</mi><mo>=</mo><mi>R</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>直角</mtext><mo>△</mo><mo>⇒</mo><mi>R</mi><mo>=</mo><mfrac><mtext>斜邊</mtext><mn>2</mn></mfrac></mrow></math>',
                  svgCaption: "外心位置三型態（銳內、直斜邊中點、鈍外）與外接圓半徑 R",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形外心三種位置示意圖">
  <defs>
    <marker id="jhm9-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">外心 O 位置：銳在內、直在斜邊中點、鈍在外</text>
  <circle cx="88" cy="128" r="56" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>
  <polygon points="88,72 42,160 134,160" fill="#ffffff" fill-opacity="0.7" stroke="#1e40af" stroke-width="2"/>
  <circle cx="88" cy="128" r="4" fill="#dc2626"/>
  <circle cx="240" cy="128" r="56" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="4 3"/>
  <polygon points="184,128 296,128 220,76" fill="#ffffff" fill-opacity="0.7" stroke="#15803d" stroke-width="2"/>
  <circle cx="240" cy="128" r="4" fill="#dc2626"/>
  <circle cx="392" cy="138" r="54" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4 3"/>
  <polygon points="348,106 392,84 436,106" fill="#ffffff" fill-opacity="0.8" stroke="#b45309" stroke-width="2"/>
  <circle cx="392" cy="138" r="4" fill="#dc2626"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="88" y="144" font-weight="700" fill="#dc2626">O (內部)</text>
    <text x="88" y="206" font-weight="700" fill="#1e3a8a">銳角三角形</text>
    <text x="88" y="226" fill="#475569">∠BOC ＝ 2∠A</text>
    <text x="240" y="146" font-weight="700" fill="#dc2626">O (斜邊中點)</text>
    <text x="240" y="206" font-weight="700" fill="#166534">直角三角形</text>
    <text x="240" y="226" fill="#475569">R ＝ 斜邊 / 2</text>
    <text x="392" y="156" font-weight="700" fill="#dc2626">O (外部)</text>
    <text x="392" y="206" font-weight="700" fill="#92400e">鈍角三角形</text>
    <text x="392" y="226" fill="#475569">∠BOC ＝ 360°−2∠A</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "精熟內心面積公式 A＝½rs、內心張角 90°＋½∠A，以及重心 2：1 分段與六等分面積。",
              quickCheck: "直角三角形的兩股為 a、b，斜邊為 c，其內切圓半徑 r 的速算公式是什麼？",
              keyPoints: [
                {
                  heading: "內心 I：三內角平分線交點、r ＝ 2A/周長 與張角公式",
                  content:
                    "三角形三內角平分線交於「內心 I」，恆落在三角形內部，為內切圓圓心，到三邊等距（皆為內切圓半徑 r）。將 I 連接三頂點，把 △ABC 分成三個高皆為 r 的小三角形，故總面積 A ＝ ½ r(a ＋ b ＋ c)（即 r ＝ 2A / 周長）；其中直角三角形更可速算為 r ＝ (兩股和 − 斜邊)/2。角度公式：∠BIC ＝ 90° ＋ ½∠A；三個小三角形面積比等於三邊長比 a：b：c。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>A</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>r</mi><mo>(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>+</mo><mi>c</mi><mo>)</mo><mspace width="0.7em"/><mo>;</mo><mspace width="0.7em"/><mo>∠</mo><mi>B</mi><mi>I</mi><mi>C</mi><mo>=</mo><mn>90</mn><mo>°</mo><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>∠</mo><mi>A</mi></mrow></math>',
                  svgCaption: "內心 I 到三邊等距 r，將三角形分為面積比 a：b：c 的三區塊",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形內心與內切圓半徑面積公式圖">
  <defs>
    <marker id="jhm9-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">內心 I：面積分割 A ＝ ½ r(a＋b＋c) 與張角公式</text>
  <polygon points="140,48 48,204 240,204" fill="#f0fdf4" stroke="#15803d" stroke-width="2.2"/>
  <circle cx="142" cy="158" r="46" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <line x1="142" y1="158" x2="140" y2="48" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="142" y1="158" x2="48" y2="204" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="142" y1="158" x2="240" y2="204" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="142" y1="158" x2="142" y2="204" stroke="#dc2626" stroke-width="2"/>
  <circle cx="142" cy="158" r="3.5" fill="#dc2626"/>
  <rect x="268" y="54" width="192" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="140" y="42" text-anchor="middle" font-weight="700" fill="#166534">A</text>
    <text x="38" y="212" text-anchor="end" font-weight="700" fill="#166534">B</text>
    <text x="250" y="212" text-anchor="start" font-weight="700" fill="#166534">C</text>
    <text x="154" y="154" text-anchor="start" font-weight="700" fill="#dc2626">I</text>
    <text x="150" y="186" text-anchor="start" font-weight="700" fill="#dc2626">r</text>
    <text x="364" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">內心四大必考</text>
    <text x="280" y="108" fill="#dc2626">1. r ＝ 2A / (a＋b＋c)</text>
    <text x="280" y="134" fill="#1e40af">2. 直角△：r ＝ (a＋b−c)/2</text>
    <text x="280" y="160" fill="#166534">3. ∠BIC ＝ 90° ＋ ½∠A</text>
    <text x="280" y="186" fill="#334155">4. △IAB：△IBC：△ICA＝c：a：b</text>
    <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">內心恆在三角形內部，且與三頂點連線之面積比即為對邊長比</text>
  </g>
</svg>`
                },
                {
                  heading: "重心 G：三中線交點、2：1 分段與六等分面積",
                  content:
                    "連接頂點與對邊中點的線段稱為「中線」，三條中線必交於一點，稱為「重心 G」（物理上的質心平衡點），恆在三角形內部。重心把每一條中線皆分成「頂點到重心：重心到對邊中點 ＝ 2：1」（AG：GD ＝ 2：1）。面積性質極為優美：三條中線將 △ABC 切割成 6 塊面積完全相等的小三角形（各佔 1/6）；若僅連重心到三頂點，則將面積均分為 3 等分（各佔 1/3）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>A</mi><mi>G</mi><mo>:</mo><mi>G</mi><mi>D</mi><mo>=</mo><mn>2</mn><mo>:</mo><mn>1</mn><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mo>△</mo><mi>A</mi><mi>B</mi><mi>G</mi><mo>=</mo><mo>△</mo><mi>B</mi><mi>C</mi><mi>G</mi><mo>=</mo><mo>△</mo><mi>C</mi><mi>A</mi><mi>G</mi><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mo>△</mo><mi>A</mi><mi>B</mi><mi>C</mi></mrow></math>',
                  svgCaption: "重心 G 將每條中線分為 2：1，且三中線將總面積精準六等分",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形重心2比1與六等分面積示意圖">
  <defs>
    <marker id="jhm9-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">重心 G：中線 2：1 分段與六等分面積</text>
  <polygon points="154,50 48,204 260,204" fill="#fefce8" stroke="#b45309" stroke-width="2.2"/>
  <line x1="154" y1="50" x2="154" y2="204" stroke="#2563eb" stroke-width="2"/>
  <line x1="48" y1="204" x2="207" y2="127" stroke="#0f766e" stroke-width="2"/>
  <line x1="260" y1="204" x2="101" y2="127" stroke="#dc2626" stroke-width="2"/>
  <circle cx="154" cy="152.7" r="4.5" fill="#dc2626"/>
  <rect x="282" y="54" width="178" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="154" y="42" text-anchor="middle" font-weight="700" fill="#92400e">A</text>
    <text x="38" y="210" text-anchor="end" font-weight="700" fill="#92400e">B</text>
    <text x="270" y="210" text-anchor="start" font-weight="700" fill="#92400e">C</text>
    <text x="154" y="220" text-anchor="middle" font-weight="700" fill="#2563eb">D</text>
    <text x="166" y="146" text-anchor="start" font-weight="700" fill="#dc2626">G</text>
    <text x="130" y="126" text-anchor="middle" font-size="10.5" fill="#475569">1/6</text>
    <text x="178" y="126" text-anchor="middle" font-size="10.5" fill="#475569">1/6</text>
    <text x="108" y="164" text-anchor="middle" font-size="10.5" fill="#475569">1/6</text>
    <text x="200" y="164" text-anchor="middle" font-size="10.5" fill="#475569">1/6</text>
    <text x="132" y="192" text-anchor="middle" font-size="10.5" fill="#475569">1/6</text>
    <text x="176" y="192" text-anchor="middle" font-size="10.5" fill="#475569">1/6</text>
    <text x="371" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">重心速算秘訣</text>
    <text x="294" y="108" font-weight="700" fill="#2563eb">• AG ＝ ⅔ AD</text>
    <text x="294" y="134" font-weight="700" fill="#dc2626">• GD ＝ ⅓ AD</text>
    <text x="294" y="162" fill="#0f766e">• 6 塊小△全等積</text>
    <text x="294" y="188" fill="#334155">• △ABG ＝ ⅓ 總面積</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">直角三角形斜邊中線長 ＝ 斜邊/2，故直角頂點到重心距離 ＝ 斜邊/3</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中平面座標重心與內心加權平均公式，以及垂心與歐拉線（O-G-H 共線）。",
              quickCheck: "若已知三角形三頂點座標，如何一步算出重心座標？那內心座標又為何需要三邊長作權重？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 重心座標公式與內心加權分點公式",
                  content:
                    "[超綱延伸] 進入高中座標幾何與向量後，設 A(x₁, y₁)、B(x₂, y₂)、C(x₃, y₃) 且對邊長分別為 a、b、c。由重心 2：1 分點性質可得重心 G 恰為三頂點座標的「算術平均」：G ＝ ((x₁＋x₂＋x₃)/3, (y₁＋y₂＋y₃)/3)。而內心 I 則是由內角平分線分比推得的「對邊長加權平均」：I ＝ ((ax₁＋bx₂＋cx₃)/(a＋b＋c), (ay₁＋by₂＋cy₃)/(a＋b＋c))。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>G</mi><mo>=</mo><mrow><mo>(</mo><mfrac><mrow><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><msub><mi>x</mi><mn>2</mn></msub><mo>+</mo><msub><mi>x</mi><mn>3</mn></msub></mrow><mn>3</mn></mfrac><mo>,</mo><mfrac><mrow><msub><mi>y</mi><mn>1</mn></msub><mo>+</mo><msub><mi>y</mi><mn>2</mn></msub><mo>+</mo><msub><mi>y</mi><mn>3</mn></msub></mrow><mn>3</mn></mfrac><mo>)</mo></mrow><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>I</mi><mo>=</mo><mfrac><mrow><mi>a</mi><mi>A</mi><mo>+</mo><mi>b</mi><mi>B</mi><mo>+</mo><mi>c</mi><mi>C</mi></mrow><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mo>+</mo><mi>c</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "[超綱延伸] 向量分點視角下的重心（等權平均）與內心（邊長加權）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重心與內心座標向量分點示意圖">
  <defs>
    <marker id="jhm9-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 座標化三心：重心等權 vs. 內心邊長加權</text>
  <line x1="34" y1="204" x2="246" y2="204" stroke="#64748b" stroke-width="1.6" marker-end="url(#jhm9-u3-m5)"/>
  <line x1="56" y1="220" x2="56" y2="46" stroke="#64748b" stroke-width="1.6" marker-end="url(#jhm9-u3-m5)"/>
  <polygon points="92,72 72,182 214,172" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
  <circle cx="126" cy="142" r="4.5" fill="#dc2626"/>
  <line x1="92" y1="72" x2="143" y2="177" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
  <rect x="266" y="54" width="194" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="92" y="64" text-anchor="middle" font-weight="700" fill="#5b21b6">A(x₁, y₁)</text>
    <text x="72" y="198" text-anchor="middle" font-weight="700" fill="#5b21b6">B(x₂, y₂)</text>
    <text x="220" y="186" text-anchor="middle" font-weight="700" fill="#5b21b6">C(x₃, y₃)</text>
    <text x="140" y="140" text-anchor="start" font-weight="700" fill="#dc2626">G</text>
    <text x="363" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">高中向量分點公式</text>
    <text x="280" y="110" font-weight="700" fill="#dc2626">• 重心 G ＝ ⅓(A＋B＋C)</text>
    <text x="280" y="138" font-weight="700" fill="#2563eb">• 內心 I ＝ (aA＋bB＋cC)/s</text>
    <text x="280" y="166" fill="#475569">  其中 s ＝ a＋b＋c</text>
    <text x="280" y="194" font-size="10.5" fill="#0f766e">三心重疊 ⇔ 正三角形</text>
    <text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">例：A(0,0)、B(6,0)、C(0,6) → 重心 G(2, 2)</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 垂心 H 與歐拉線（O、G、H 三點共線且 HG＝2GO）",
                  content:
                    "[超綱延伸] 除了外心 O、內心 I、重心 G 外，三角形三條高線的交點稱為「垂心 H」。大數學家歐拉證明：任意非正三角形的外心 O、重心 G 與垂心 H 必共於同一直線（稱為「歐拉線」），且重心 G 恆位於 O、H 之間，滿足距離比 HG：GO ＝ 2：1（可用相似三角形快速證明）。若為正三角形，則外心、內心、重心、垂心四心重合於同一點。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>O</mi><mo>,</mo><mi>G</mi><mo>,</mo><mi>H</mi><mtext> 三點共線，且 </mtext><mover><mrow><mi>H</mi><mi>G</mi></mrow><mo>‾</mo></mover><mo>=</mo><mn>2</mn><mover><mrow><mi>G</mi><mi>O</mi></mrow><mo>‾</mo></mover></mrow></math>',
                  svgCaption: "[超綱延伸] 歐拉線：外心 O、重心 G、垂心 H 三點共線且 HG：GO ＝ 2：1",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="歐拉線外心重心垂心共線示意圖">
  <defs>
    <marker id="jhm9-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 歐拉線（Euler Line）：O、G、H 共線</text>
  <polygon points="168,54 58,202 362,202" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/>
  <line x1="110" y1="156" x2="318" y2="122" stroke="#dc2626" stroke-width="2.6"/>
  <circle cx="152" cy="149" r="5" fill="#7c3aed"/>
  <circle cx="204" cy="140.5" r="5" fill="#0f766e"/>
  <circle cx="230" cy="136.3" r="5" fill="#2563eb"/>
  <line x1="152" y1="149" x2="152" y2="218" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="204" y1="140.5" x2="204" y2="218" stroke="#0f766e" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="230" y1="136.3" x2="230" y2="218" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 3"/>
  <g class="svg-anno" font-size="11.5">
    <text x="152" y="136" text-anchor="middle" font-weight="700" fill="#7c3aed">H(垂心)</text>
    <text x="204" y="126" text-anchor="middle" font-weight="700" fill="#0f766e">G(重心)</text>
    <text x="246" y="122" text-anchor="start" font-weight="700" fill="#2563eb">O(外心)</text>
    <text x="178" y="168" text-anchor="middle" font-weight="700" fill="#dc2626">2 份</text>
    <text x="218" y="168" text-anchor="middle" font-weight="700" fill="#dc2626">1 份</text>
    <text x="380" y="96" text-anchor="middle" font-weight="700" fill="#dc2626">歐拉線</text>
    <text x="240" y="238" text-anchor="middle" font-weight="700" fill="#334155">HG：GO ＝ 2：1，且總長 HO ＝ 3 GO（直角△垂心在直角頂點）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "三角形三心（外心／內心／重心）定義與性質大對決",
              subtitle: "會考選擇與非選最高頻的綜合比較表",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["外心 O（中垂線交點）", "誤以為外心一定在三角形內部，或到三邊等距", "外心到「三頂點」等距（R）；銳內、直斜邊中點、鈍外"],
                ["內心 I（角平分線交點）", "把內心角度公式 90°＋½∠A 與外心 2∠A 搞混", "內心到「三邊」等距（r），恆在內部；∠BIC ＝ 90°＋½∠A"],
                ["重心 G（中線交點）", "誤以為重心到三頂點或三邊等距，或誤記比例為 1：2 方向顛倒", "重心恆在內部，從「頂點」出發是 2：1（頂點端較長），六等分面積"]
              ],
              tip: "記法：「外」接圓看頂點（中垂線）、「內」切圓看三邊（角平分線）、「重」心靠中線撐起 2：1 平衡！"
            },
            {
              title: "等腰三角形「三線合一」與正三角形「三心合一」",
              subtitle: "特殊三角形的專屬捷徑與誤判陷阱",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["等腰三角形（非正）", "誤以為等腰三角形的外心、內心、重心會重合於同一點", "三心不重合，但必「三點共線」於底邊的高（頂角平分線＝中線＝中垂線）"],
                ["正三角形（邊長 a）", "忘記高 h ＝ (√3/2)a 如何分配給 R 與 r", "三心重合！因重心 2：1，故外接圓 R ＝ ⅔h ＝ (√3/3)a，內切圓 r ＝ ⅓h ＝ (√3/6)a"],
                ["直角三角形三心", "找不到外心或硬用海龍算內切圓半徑", "外心在斜邊中點 R ＝ c/2；內切圓半徑速算 r ＝ (a＋b−c)/2；OG ＝ c/6"]
              ],
              tip: "正三角形外接圓半徑 R 永遠是內切圓半徑 r 的 2 倍（R ＝ 2r），面積則是 4 倍！"
            }
          ],
          questions: [
            {
              id: "jh9-1-u3-q1",
              unitId: "jh9-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "已知 Rt△ABC 的兩股長分別為 6 公分與 8 公分，則 △ABC 的外接圓半徑為何？",
              options: [
                { label: "A", text: "2 公分" },
                { label: "B", text: "5 公分" },
                { label: "C", text: "7 公分" },
                { label: "D", text: "10 公分" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由畢氏定理求斜邊長：c ＝ √(6² ＋ 8²) ＝ √100 ＝ 10 公分。",
                  "直角三角形的外心恰好在斜邊中點，故外接圓半徑 R ＝ 斜邊 ÷ 2 ＝ 10 ÷ 2 ＝ 5 公分。"
                ],
                conceptBasis: "直角三角形外心在斜邊中點。",
                formula: "R ＝ c / 2",
                optionAnalysis: {
                  A: "此為內切圓半徑 r ＝ (6＋8−10)/2 ＝ 2，非外接圓半徑。",
                  B: "正確，斜邊 10 的一半為 5。",
                  C: "誤將兩股平均 (6＋8)/2 ＝ 7 當作半徑。",
                  D: "此為外接圓直徑，忘記除以 2。"
                }
              }
            },
            {
              id: "jh9-1-u3-q2",
              unitId: "jh9-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "若 G 為 △ABC 的重心，且 △ABC 的面積為 42 平方公分，則 △ABG 的面積為多少平方公分？",
              options: [
                { label: "A", text: "7" },
                { label: "B", text: "14" },
                { label: "C", text: "21" },
                { label: "D", text: "28" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "重心 G 連接三頂點 A、B、C，會將 △ABC 均分為三個等面積的三角形（△ABG、△BCG、△CAG）。",
                  "故 △ABG 面積 ＝ 42 ÷ 3 ＝ 14 平方公分。"
                ],
                conceptBasis: "重心將三角形面積三等分（三中線則六等分）。",
                formula: "Area(△ABG) ＝ ⅓ Area(△ABC)",
                optionAnalysis: {
                  A: "此為六等分後的一小塊（42 ÷ 6 ＝ 7）。",
                  B: "正確，42 ÷ 3 ＝ 14。",
                  C: "此為一條中線平分後的一半（42 ÷ 2 ＝ 21）。",
                  D: "誤算為 42 × 2/3 ＝ 28。"
                }
              }
            },
            {
              id: "jh9-1-u3-q3",
              unitId: "jh9-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "已知 Rt△ABC 的兩股長為 5 與 12，若外接圓半徑為 R、內切圓半徑為 r，則 R ＋ r 之值為何？",
              options: [
                { label: "A", text: "7.5" },
                { label: "B", text: "8.5" },
                { label: "C", text: "9" },
                { label: "D", text: "15" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由 5-12-13 畢氏數得斜邊 c ＝ 13。",
                  "外接圓半徑 R ＝ c / 2 ＝ 13 / 2 ＝ 6.5。",
                  "內切圓半徑 r ＝ (a ＋ b − c) / 2 ＝ (5 ＋ 12 − 13) / 2 ＝ 2。",
                  "因此 R ＋ r ＝ 6.5 ＋ 2 ＝ 8.5（也可直接記直角三角形恆等式 R ＋ r ＝ (a＋b)/2 ＝ 17/2）。"
                ],
                conceptBasis: "直角三角形外接圓與內切圓半徑公式。",
                formula: "R ＝ c/2，r ＝ (a＋b−c)/2 ⇒ R＋r ＝ (a＋b)/2",
                optionAnalysis: {
                  A: "計算內切圓或外接圓半徑少算 1。",
                  B: "正確，6.5 ＋ 2 ＝ 8.5。",
                  C: "誤算 r ＝ 2.5。",
                  D: "誤將直徑 13 加上 r ＝ 2。"
                }
              }
            },
            {
              id: "jh9-1-u3-q4",
              unitId: "jh9-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "在銳角 △ABC 中，點 O 為外心、點 I 為內心。已知 ∠A ＝ 64°，則 ∠BOC − ∠BIC 的度數為何？",
              options: [
                { label: "A", text: "4°" },
                { label: "B", text: "6°" },
                { label: "C", text: "12°" },
                { label: "D", text: "26°" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "銳角三角形中，外心張角（圓心角）∠BOC ＝ 2∠A ＝ 2 × 64° ＝ 128°。",
                  "內心張角 ∠BIC ＝ 90° ＋ ½∠A ＝ 90° ＋ 32° ＝ 122°。",
                  "兩者相減：∠BOC − ∠BIC ＝ 128° − 122° ＝ 6°。"
                ],
                conceptBasis: "銳角三角形外心角 2∠A 與內心角 90°＋½∠A。",
                formula: "∠BOC − ∠BIC ＝ 2∠A − (90° ＋ ½∠A)",
                optionAnalysis: {
                  A: "計算加減失誤。",
                  B: "正確，128° − 122° ＝ 6°。",
                  C: "誤將內心角算成 90° ＋ 26° ＝ 116°。",
                  D: "誤把 ∠BOC 當作 180° − 64°。"
                }
              }
            },
            {
              id: "jh9-1-u3-q5",
              unitId: "jh9-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 高中先修",
              stem: "[超綱延伸] 在座標平面上，已知 △ABC 的三頂點為 A(−2, 1)、B(7, 4)、C(4, −8)，則 △ABC 的重心 G 與原點 O(0, 0) 的距離為何？",
              options: [
                { label: "A", text: "√5" },
                { label: "B", text: "√10" },
                { label: "C", text: "√13" },
                { label: "D", text: "√17" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由重心座標公式，G 的 x 座標 ＝ (−2 ＋ 7 ＋ 4) / 3 ＝ 9 / 3 ＝ 3。",
                  "G 的 y 座標 ＝ (1 ＋ 4 ＋ (−8)) / 3 ＝ −3 / 3 ＝ −1，故 G(3, −1)。",
                  "G 到原點 O(0, 0) 的距離 OG ＝ √(3² ＋ (−1)²) ＝ √(9 ＋ 1) ＝ √10。"
                ],
                conceptBasis: "重心座標公式與兩點距離公式。",
                formula: "G ＝ ((x₁＋x₂＋x₃)/3, (y₁＋y₂＋y₃)/3)",
                optionAnalysis: {
                  A: "重心座標算錯（如誤算成 (2, −1)）。",
                  B: "正確，G(3, −1) 距原點 √10。",
                  C: "誤將 y 座標算成 −2 得 √(9＋4) ＝ √13。",
                  D: "符號相加出錯（誤算 x＝4, y＝−1）。"
                }
              }
            },
            {
              id: "jh9-1-u3-q6",
              unitId: "jh9-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 拔尖整合",
              stem: "[超綱延伸] 在非正三角形的 △ABC 中，外心 O、重心 G 與垂心 H 位於歐拉線上，且 G 介於 O、H 之間滿足 HG ＝ 2 GO。若測得外心與重心的距離 OG ＝ 3.5，則外心與垂心的距離 OH 為何？",
              options: [
                { label: "A", text: "5.25" },
                { label: "B", text: "7" },
                { label: "C", text: "10.5" },
                { label: "D", text: "14" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "由歐拉線性質，G 位於 O 與 H 之間，且 HG ＝ 2 GO ＝ 2 × 3.5 ＝ 7。",
                  "因此外心到垂心的總距離 OH ＝ OG ＋ GH ＝ 3.5 ＋ 7 ＝ 10.5。"
                ],
                conceptBasis: "歐拉線三點共線與 HG：GO ＝ 2：1。",
                formula: "OH ＝ 3 × OG",
                optionAnalysis: {
                  A: "誤以為 HG ＝ ½ GO，算成 3.5 × 1.5 ＝ 5.25。",
                  B: "此為 HG 的長度，忘記再加上 OG。",
                  C: "正確，3 × 3.5 ＝ 10.5。",
                  D: "誤以為 OH ＝ 4 × OG。"
                }
              }
            }
          ]
        }
      ]
    },
    /* ==================== 九下 ==================== */
    {
      semesterId: "jh9-2",
      semesterLabel: "九下",
      bookTitle: "國中數學九下：二次函數、統計機率與立體圖形會考總複習",
      units: [
        /* ==================== Unit 4: jh9-2-u1 (Ch4) ==================== */
        {
          id: "jh9-2-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch4",
          title: "二次函數與圖形極值",
          subtitle: "y＝a(x−h)²＋k 平移與對稱軸、與 x 軸交點判別、最大獲利與面積建模",
          examTags: ["頂點式平移", "對稱軸", "判別式交點", "最大獲利", "圍籬面積", "二次不等式先修"],
          summary:
            "二次函數是國中代數與幾何圖形結合的最高峰，也是高中多項式函數與圓錐曲線的起點。本單元從頂點式 y＝a(x−h)²＋k 掌握開口方向、寬窄、平移與極值，結合判別式分析與 x 軸交點，並訓練會考最愛的商業定價與圍籬面積建模；拔尖層更延伸至高中二次不等式恆正判別與拋物線焦點準線定義。",
          seniorBridge: {
            title: "銜接高中數學：二次不等式、恆正條件與拋物線焦點準線",
            desc: "將國中拋物線頂點與交點觀念，直接轉化為高中多項式不等式正負區間求解與圓錐曲線標準式 x²＝4cy。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "由頂點式 y＝a(x−h)²＋k 直接讀出開口方向、寬窄、對稱軸、頂點座標與最大／最小值。",
              quickCheck: "二次函數 y＝−3(x＋2)²＋7 的頂點在哪裡？開口朝哪？有最大值還是最小值？",
              keyPoints: [
                {
                  heading: "二次函數頂點式 y ＝ a(x − h)² ＋ k 的四項核心特徵",
                  content:
                    "對任意二次函數 y ＝ a(x − h)² ＋ k（a ≠ 0）：(1) 開口方向由 a 的正負決定：a ＞ 0 開口向上（有最小值 k），a ＜ 0 開口向下（有最大值 k）；(2) 開口寬窄由 |a| 決定：|a| 愈大，開口愈窄（圖形愈陡峭）；(3) 頂點座標為 (h, k)，對稱軸為鉛直線 x ＝ h；(4) 若已知兩對稱點 (x₁, y₀) 與 (x₂, y₀)，對稱軸必為中點 x ＝ (x₁＋x₂)/2。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>y</mi><mo>=</mo><mi>a</mi><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mi>h</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><mi>k</mi><mspace width="0.7em"/><mo>⇒</mo><mspace width="0.7em"/><mtext>頂點 </mtext><mo>(</mo><mi>h</mi><mo>,</mo><mi>k</mi><mo>)</mo><mo>,</mo><mspace width="0.4em"/><mtext>對稱軸 </mtext><mi>x</mi><mo>=</mo><mi>h</mi></mrow></math>',
                  svgCaption: "係數 a 正負決定開口方向，|a| 大小決定開口寬窄，(h, k) 為頂點極值",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二次函數頂點式開口方向與對稱軸示意圖">
  <defs>
    <marker id="jhm9-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">二次函數頂點式：y ＝ a(x − h)² ＋ k</text>
  <line x1="36" y1="146" x2="246" y2="146" stroke="#64748b" stroke-width="1.5" marker-end="url(#jhm9-u4-m1)"/>
  <line x1="140" y1="220" x2="140" y2="44" stroke="#64748b" stroke-width="1.5" marker-end="url(#jhm9-u4-m1)"/>
  <path d="M84,66 Q140,210 196,66" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <path d="M62,196 Q140,78 218,196" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
  <circle cx="140" cy="138" r="4" fill="#2563eb"/>
  <circle cx="140" cy="137" r="4" fill="#dc2626"/>
  <rect x="266" y="54" width="194" height="160" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="192" y="64" font-weight="700" fill="#2563eb">a ＞ 0（開口上）</text>
    <text x="184" y="212" font-weight="700" fill="#dc2626">a ＜ 0（開口下）</text>
    <text x="363" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">四項快速判讀</text>
    <text x="280" y="108" fill="#1e40af">• a ＞ 0：有最小值 k</text>
    <text x="280" y="134" fill="#dc2626">• a ＜ 0：有最大值 k</text>
    <text x="280" y="160" fill="#0f766e">• |a| 愈大 → 開口愈窄</text>
    <text x="280" y="186" fill="#334155">• 對稱軸：x ＝ h</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">只要 a 相同，兩拋物線即全等（可完全平移重疊）</text>
  </g>
</svg>`
                },
                {
                  heading: "拋物線平移口訣（左加右減、上加下減）與配方法",
                  content:
                    "將 y ＝ ax² 向右平移 p 單位（p ＞ 0）須把 x 換成 (x − p)，向左平移則換成 (x ＋ p)；向上平移 q 單位則在常數項 ＋q，向下則 −q，記作「x 內左加右減、常數上加下減」。遇一般式 y ＝ ax² ＋ bx ＋ c 時，先提二次項係數 a，再配成完全平方式即可找到頂點 x ＝ −b/(2a) 與極值。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>y</mi><mo>=</mo><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi><mo>=</mo><mi>a</mi><msup><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mfrac><mi>b</mi><mrow><mn>2</mn><mi>a</mi></mrow></mfrac><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><mfrac><mrow><mn>4</mn><mi>a</mi><mi>c</mi><mo>−</mo><msup><mi>b</mi><mn>2</mn></msup></mrow><mrow><mn>4</mn><mi>a</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "拋物線平移只改變頂點座標 (h, k)，完全不改變開口方向與大小 a",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拋物線平移左加右減上加下減示意圖">
  <defs>
    <marker id="jhm9-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">拋物線平移：y ＝ ax² → y ＝ a(x − h)² ＋ k</text>
  <line x1="36" y1="192" x2="438" y2="192" stroke="#64748b" stroke-width="1.5"/>
  <line x1="146" y1="218" x2="146" y2="48" stroke="#64748b" stroke-width="1.5"/>
  <path d="M86,74 Q146,310 206,74" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>
  <path d="M216,44 Q276,280 336,44" fill="none" stroke="#2563eb" stroke-width="2.5"/>
  <line x1="146" y1="192" x2="270" y2="192" stroke="#dc2626" stroke-width="2" marker-end="url(#jhm9-u4-m2)"/>
  <line x1="276" y1="192" x2="276" y2="168" stroke="#0f766e" stroke-width="2" marker-end="url(#jhm9-u4-m2)"/>
  <circle cx="146" cy="192" r="4" fill="#64748b"/>
  <circle cx="276" cy="162" r="4.5" fill="#2563eb"/>
  <g class="svg-anno" font-size="11.5">
    <text x="146" y="212" text-anchor="middle" fill="#475569">(0, 0)</text>
    <text x="210" y="210" text-anchor="middle" font-weight="700" fill="#dc2626">右移 h（x 換 x−h）</text>
    <text x="342" y="176" text-anchor="start" font-weight="700" fill="#0f766e">上移 k（＋k）</text>
    <text x="288" y="152" text-anchor="start" font-weight="700" fill="#1e40af">新頂點 (h, k)</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#334155">檢驗訣竅：把新頂點 x＝h 代入括號 (x−h) 必須恰好為 0！</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握拋物線與 x 軸交點判別（判別式 D＝b²−4ac），並熟練最大獲利與圍籬面積建模。",
              quickCheck: "若二次函數 y＝ax²＋bx＋c 的頂點在 x 軸上方且 a＞0，它與 x 軸有幾個交點？",
              keyPoints: [
                {
                  heading: "拋物線與 x 軸交點個數：幾何頂點法 vs. 判別式法",
                  content:
                    "求 y ＝ ax² ＋ bx ＋ c 與 x 軸交點，即令 y ＝ 0 解一元二次方程式 ax² ＋ bx ＋ c ＝ 0。判別式 D ＝ b² − 4ac 決定交點數：D ＞ 0 有 2 個相異交點（兩交點間距 |x₁ − x₂| ＝ √D / |a|）；D ＝ 0 恰有 1 個交點（頂點相切於 x 軸）；D ＜ 0 無交點（圖形整個在 x 軸上方或下方）。用頂點式看更快：看 a 與 k 是否異號（a·k ＜ 0 → 2 交點；k ＝ 0 → 1 交點；a·k ＞ 0 → 0 交點）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>D</mi><mo>=</mo><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi><mo>:</mo><mspace width="0.5em"/><mi>D</mi><mo>&gt;</mo><mn>0</mn><mo>(</mo><mn>2</mn><mtext>點</mtext><mo>)</mo><mo>,</mo><mspace width="0.4em"/><mi>D</mi><mo>=</mo><mn>0</mn><mo>(</mo><mn>1</mn><mtext>點</mtext><mo>)</mo><mo>,</mo><mspace width="0.4em"/><mi>D</mi><mo>&lt;</mo><mn>0</mn><mo>(</mo><mn>0</mn><mtext>點</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "判別式 D ＞ 0、D ＝ 0、D ＜ 0 對應拋物線與 x 軸的三種相交位置",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二次函數判別式與x軸交點個數對照圖">
  <defs>
    <marker id="jhm9-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">拋物線與 x 軸交點數（以 a ＞ 0 為例）</text>
  <line x1="24" y1="168" x2="456" y2="168" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm9-u4-m3)"/>
  <path d="M46,84 Q92,262 138,84" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="67" cy="168" r="4" fill="#dc2626"/>
  <circle cx="117" cy="168" r="4" fill="#dc2626"/>
  <path d="M194,68 Q240,268 286,68" fill="none" stroke="#0f766e" stroke-width="2.4"/>
  <circle cx="240" cy="168" r="4" fill="#dc2626"/>
  <path d="M342,52 Q388,224 434,52" fill="none" stroke="#9333ea" stroke-width="2.4"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="92" y="206" font-weight="700" fill="#1e40af">D ＞ 0（2 交點）</text>
    <text x="92" y="226" font-size="10.5" fill="#475569">頂點在 x 軸下方</text>
    <text x="240" y="206" font-weight="700" fill="#0f766e">D ＝ 0（相切 1 點）</text>
    <text x="240" y="226" font-size="10.5" fill="#475569">頂點恰在 x 軸上</text>
    <text x="388" y="206" font-weight="700" fill="#7e22ce">D ＜ 0（0 交點）</text>
    <text x="388" y="226" font-size="10.5" fill="#475569">恆正（全在上方）</text>
  </g>
</svg>`
                },
                {
                  heading: "最大獲利與圍籬面積建模（兼論限制範圍極值）",
                  content:
                    "會考最常考的應用題分為兩類：(1) 圍籬面積：設未知邊長 x，把另一邊表成 L − kx，面積 A(x) ＝ x(L − kx) 為開口向下二次函數，極值發生於兩根中點 x ＝ L/(2k)；(2) 商業定價：設調價 x 次，總利潤 ＝ (單件利潤) × (銷售數量)，展開配方或直接取兩零點平均即得最佳定價。務必檢查 x 是否受限於「整數」或「區間 [p, q]」：若頂點不在區間內，極值發生在端點！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>a</mi><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>r</mi><mn>1</mn></msub><mo>)</mo><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>r</mi><mn>2</mn></msub><mo>)</mo><mspace width="0.6em"/><mo>⇒</mo><mspace width="0.6em"/><msub><mi>x</mi><mtext>極值</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>r</mi><mn>1</mn></msub><mo>+</mo><msub><mi>r</mi><mn>2</mn></msub></mrow><mn>2</mn></mfrac></mrow></math>',
                  svgCaption: "由因式分解兩根中點秒找對稱軸，並確認頂點是否落在合法定義域區間內",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二次函數最大獲利與圍籬面積建模示意圖">
  <defs>
    <marker id="jhm9-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">應用極值速解：兩零點中點 ＝ 對稱軸</text>
  <line x1="42" y1="196" x2="256" y2="196" stroke="#334155" stroke-width="1.6"/>
  <path d="M68,196 Q150,24 232,196" fill="#dcfce7" fill-opacity="0.45" stroke="#16a34a" stroke-width="2.4"/>
  <line x1="150" y1="74" x2="150" y2="196" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
  <circle cx="68" cy="196" r="4" fill="#16a34a"/>
  <circle cx="232" cy="196" r="4" fill="#16a34a"/>
  <circle cx="150" cy="110" r="4.5" fill="#dc2626"/>
  <rect x="274" y="54" width="186" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="68" y="214" text-anchor="middle" font-weight="700" fill="#166534">r₁</text>
    <text x="150" y="214" text-anchor="middle" font-weight="700" fill="#dc2626">(r₁＋r₂)/2</text>
    <text x="232" y="214" text-anchor="middle" font-weight="700" fill="#166534">r₂</text>
    <text x="150" y="96" text-anchor="middle" font-weight="700" fill="#dc2626">最大值</text>
    <text x="367" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">三步驟建模法</text>
    <text x="286" y="108" fill="#1e40af">1. 設變量 x，列因式積</text>
    <text x="286" y="134" fill="#166534">2. 取兩根平均得頂點 x</text>
    <text x="286" y="160" fill="#dc2626">3. 檢查區間與整數限制</text>
    <text x="286" y="188" font-size="10.5" fill="#475569">例：A＝x(40−2x)→x＝10</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">不必硬展開配方！直接令兩括號為 0 求 r₁、r₂，取中點最快最準</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中二次不等式正負區間、恆正條件，以及拋物線焦點與準線標準式。",
              quickCheck: "要讓二次函數 y＝ax²＋bx＋c 對「所有實數 x」都恆大於 0，係數 a 與判別式 D 必須滿足哪兩個條件？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 二次不等式解集與恆正／恆負條件",
                  content:
                    "[超綱延伸] 解一元二次不等式 ax² ＋ bx ＋ c ＞ 0（先整理使首項係數 a ＞ 0），可由拋物線圖形直觀判讀：若與 x 軸交於兩點 α ＜ β，則圖形在 x 軸上方（＞0）為兩外側 x ＜ α 或 x ＞ β；在下方（＜0）為夾中間 α ＜ x ＜ β。若要求 ax² ＋ bx ＋ c ＞ 0 對所有實數 x「恆成立（恆正）」，拋物線必須開口向上且完全懸浮於 x 軸上方，即充要條件為「a ＞ 0 且 D ＝ b² − 4ac ＜ 0」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi><mo>&gt;</mo><mn>0</mn><mspace width="0.4em"/><mo>∀</mo><mi>x</mi><mo>∈</mo><mi>ℝ</mi><mo>⇔</mo><mi>a</mi><mo>&gt;</mo><mn>0</mn><mtext> 且 </mtext><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi><mo>&lt;</mo><mn>0</mn></mrow></math>',
                  svgCaption: "[超綱延伸] 二次不等式大於取兩側、小於夾中間，以及恆正懸浮條件",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二次不等式區間與恆正條件圖">
  <defs>
    <marker id="jhm9-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 二次不等式正負區間與恆正條件</text>
  <line x1="28" y1="158" x2="246" y2="158" stroke="#334155" stroke-width="1.8"/>
  <path d="M52,66 Q136,274 220,66" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="94" y1="158" x2="178" y2="158" stroke="#dc2626" stroke-width="5"/>
  <circle cx="94" cy="158" r="4.5" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <circle cx="178" cy="158" r="4.5" fill="#ffffff" stroke="#dc2626" stroke-width="2"/>
  <line x1="274" y1="158" x2="454" y2="158" stroke="#334155" stroke-width="1.8"/>
  <path d="M300,56 Q364,206 428,56" fill="none" stroke="#7c3aed" stroke-width="2.4"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="94" y="180" font-weight="700" fill="#dc2626">α</text>
    <text x="178" y="180" font-weight="700" fill="#dc2626">β</text>
    <text x="136" y="144" font-weight="700" fill="#dc2626">y ＜ 0</text>
    <text x="64" y="122" font-weight="700" fill="#1e40af">＋</text>
    <text x="208" y="122" font-weight="700" fill="#1e40af">＋</text>
    <text x="136" y="208" font-weight="700" fill="#1e40af">(x−α)(x−β)＜0 ⇔ α＜x＜β</text>
    <text x="364" y="184" font-weight="700" fill="#7c3aed">恆正：a ＞ 0 且 D ＜ 0</text>
    <text x="364" y="208" font-size="11" fill="#475569">完全懸浮於 x 軸上方</text>
    <text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">恆負條件則為「a ＜ 0 且 D ＜ 0」（開口向下且完全在 x 軸下方）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 拋物線的幾何光學定義：焦點 F 與準線 L",
                  content:
                    "[超綱延伸] 高中圓錐曲線賦予拋物線嚴格幾何定義：平面上到一定點（焦點 F）與一定直線（準線 L）距離相等的所有點 P 所成軌跡（PF ＝ d(P, L)）。若頂點在原點、開口向上，標準式為 x² ＝ 4cy（即 y ＝ x²/(4c)），其中 c ＞ 0 為焦距：焦點 F(0, c)、準線 y ＝ −c，且平行對稱軸入射的光線經拋物面反射後必匯聚於焦點（衛星天線與車燈原理）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>=</mo><mn>4</mn><mi>c</mi><mi>y</mi><mspace width="0.7em"/><mo>⇒</mo><mspace width="0.7em"/><mi>F</mi><mo>(</mo><mn>0</mn><mo>,</mo><mi>c</mi><mo>)</mo><mo>,</mo><mspace width="0.5em"/><mi>L</mi><mo>:</mo><mi>y</mi><mo>=</mo><mo>−</mo><mi>c</mi></mrow></math>',
                  svgCaption: "[超綱延伸] 拋物線焦點 F、準線 L 與等距性質 PF ＝ PH",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拋物線焦點與準線幾何定義圖">
  <defs>
    <marker id="jhm9-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 拋物線焦點 F 與準線 L（x² ＝ 4cy）</text>
  <line x1="48" y1="168" x2="256" y2="168" stroke="#64748b" stroke-width="1.4"/>
  <line x1="152" y1="218" x2="152" y2="44" stroke="#64748b" stroke-width="1.4" marker-end="url(#jhm9-u4-m6)"/>
  <line x1="48" y1="200" x2="256" y2="200" stroke="#0f766e" stroke-width="2" stroke-dasharray="6 3"/>
  <path d="M68,62 Q152,274 236,62" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="152" y1="136" x2="212" y2="112" stroke="#dc2626" stroke-width="2"/>
  <line x1="212" y1="112" x2="212" y2="200" stroke="#dc2626" stroke-width="2"/>
  <circle cx="152" cy="136" r="4" fill="#dc2626"/>
  <circle cx="212" cy="112" r="4" fill="#2563eb"/>
  <rect x="276" y="54" width="184" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="142" y="132" text-anchor="end" font-weight="700" fill="#dc2626">F(0, c)</text>
    <text x="224" y="110" text-anchor="start" font-weight="700" fill="#2563eb">P</text>
    <text x="224" y="194" text-anchor="start" font-weight="700" fill="#0f766e">H</text>
    <text x="64" y="216" font-weight="700" fill="#0f766e">準線 y＝−c</text>
    <text x="368" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">定義與換算</text>
    <text x="288" y="108" font-weight="700" fill="#dc2626">• PF ＝ PH（等距）</text>
    <text x="288" y="134" fill="#1e40af">• y ＝ ax² ⇔ x² ＝ (1/a)y</text>
    <text x="288" y="160" fill="#0f766e">• 焦距 c ＝ 1/(4a)</text>
    <text x="288" y="186" fill="#334155">• 正焦弦長 ＝ |4c|</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">例：x² ＝ 12y ⇒ 4c＝12 ⇒ c＝3，焦點 (0, 3)、準線 y＝−3</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "平移「左加右減」符號反置與配方提係數漏乘",
              subtitle: "二次函數基礎題最常見的粗心失分點",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["水平平移 y＝a(x−h)²", "以為「向右移 3 單位」是把 x 改成 x＋3", "錯！右移 3 單位頂點變 (3, 0)，須代 x＝3 使括號為 0，故寫 (x−3)²"],
                ["配方提出首項係數", "把 y＝2x²−8x＋5 寫成 2(x²−4x＋4)＋5−4", "括號內補上的 ＋4 其實乘了外面的 2（實為 ＋8），外面應減 8 得 2(x−2)²−3"],
                ["比較開口寬窄", "以為 y＝−3x² 的開口比 y＝2x² 寬（因為 −3 ＜ 2）", "開口寬窄只看絕對值 |a|：|−3| ＝ 3 ＞ 2，故 y＝−3x² 開口較窄"]
              ],
              tip: "每次寫完頂點式，立刻把頂點座標代回原式驗算 y 值是否吻合，3 秒杜絕配方錯誤！"
            },
            {
              title: "限制範圍極值與「a 未知時」的恆正陷阱",
              subtitle: "會考非選與拔尖題的隱形殺手",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["有區間限制 [p, q] 的極值", "算出頂點 k 就直接填答案，沒檢查頂點 x＝h 是否在區間內", "若 h 不在 [p, q] 內，最大值與最小值必發生在兩端點 p 與 q"],
                ["整數解限制（如人數、張數）", "算出最佳調價次數 x＝2.4 次直接代入算利潤", "若題目限定整數，須取最靠近對稱軸的整數 x＝2 代入（若 x＝2.5 則 2 與 3 同為最大）"],
                ["恆正條件漏檢 a＞0", "只寫判別式 D＜0 就以為恆正", "若 a＜0 且 D＜0 則是「恆負」；恆正必須同時滿足 a＞0 與 D＜0"]
              ],
              tip: "畫出簡略拋物線草圖並標出合法區間 [p, q]，極值位置一目了然！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u1-q1",
              unitId: "jh9-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "關於二次函數 y ＝ −2(x − 3)² ＋ 5 的圖形性質，下列敘述何者正確？",
              options: [
                { label: "A", text: "開口向上，頂點為 (3, 5)" },
                { label: "B", text: "開口向下，最大值為 5" },
                { label: "C", text: "開口向下，頂點為 (−3, 5)" },
                { label: "D", text: "對稱軸為直線 x ＝ −3，最小值為 5" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "二次項係數 a ＝ −2 ＜ 0，故圖形開口向下，有最大值。",
                  "由頂點式 y ＝ a(x − h)² ＋ k，得頂點 (h, k) ＝ (3, 5)，對稱軸為 x ＝ 3。",
                  "因此當 x ＝ 3 時，y 有最大值 5。"
                ],
                conceptBasis: "二次函數頂點式 y ＝ a(x − h)² ＋ k 的基本性質。",
                formula: "a ＜ 0 ⇒ 開口向下，最大值 k ＝ 5",
                optionAnalysis: {
                  A: "a ＝ −2 ＜ 0 應為開口向下。",
                  B: "正確，開口向下且頂點 y 座標 5 為最大值。",
                  C: "括號內 (x − 3) 對應頂點 x ＝ 3，非 −3。",
                  D: "對稱軸應為 x ＝ 3 且應為最大值。"
                }
              }
            },
            {
              id: "jh9-2-u1-q2",
              unitId: "jh9-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "將二次函數 y ＝ 3x² 的圖形向右平移 2 單位，再向下平移 4 單位後，所得新圖形的二次函數為何？",
              options: [
                { label: "A", text: "y ＝ 3(x − 2)² − 4" },
                { label: "B", text: "y ＝ 3(x ＋ 2)² − 4" },
                { label: "C", text: "y ＝ 3(x − 2)² ＋ 4" },
                { label: "D", text: "y ＝ 3(x ＋ 2)² ＋ 4" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "原頂點 (0, 0) 向右平移 2 單位、向下平移 4 單位，新頂點為 (2, −4)。",
                  "平移不改變二次項係數 a ＝ 3，代入頂點式得 y ＝ 3(x − 2)² − 4。"
                ],
                conceptBasis: "拋物線平移口訣：右減左加、上加下減。",
                formula: "y ＝ a(x − h)² ＋ k",
                optionAnalysis: {
                  A: "正確，頂點為 (2, −4)。",
                  B: "此為向左平移 2 單位、向下平移 4 單位。",
                  C: "此為向右平移 2 單位、向上平移 4 單位。",
                  D: "此為向左平移 2 單位、向上平移 4 單位。"
                }
              }
            },
            {
              id: "jh9-2-u1-q3",
              unitId: "jh9-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "已知二次函數 y ＝ x² − 6x ＋ 5 的圖形與 x 軸交於 A、B 兩點，則線段 AB 的長度為何？",
              options: [
                { label: "A", text: "3" },
                { label: "B", text: "4" },
                { label: "C", text: "5" },
                { label: "D", text: "6" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "令 y ＝ 0，解方程式 x² − 6x ＋ 5 ＝ 0。",
                  "因式分解得 (x − 1)(x − 5) ＝ 0，故兩交點為 A(1, 0) 與 B(5, 0)。",
                  "線段 AB 長度 ＝ |5 − 1| ＝ 4。"
                ],
                conceptBasis: "拋物線與 x 軸交點即 y ＝ 0 之實根。",
                formula: "AB ＝ |x₂ − x₁|",
                optionAnalysis: {
                  A: "此為對稱軸 x ＝ 3 的數值，非兩交點距離。",
                  B: "正確，5 − 1 ＝ 4。",
                  C: "誤將常數項 5 或較大根 5 當作距離。",
                  D: "此為兩根之和 1 ＋ 5 ＝ 6。"
                }
              }
            },
            {
              id: "jh9-2-u1-q4",
              unitId: "jh9-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考生活素養",
              stem: "農夫準備用總長 40 公尺的圍籬，靠著一面足夠長的筆直磚牆圍出一塊長方形菜園（靠牆那一邊不需圍籬）。請問這塊菜園所能圍出的最大面積為多少平方公尺？",
              options: [
                { label: "A", text: "100" },
                { label: "B", text: "150" },
                { label: "C", text: "200" },
                { label: "D", text: "400" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "設垂直於牆的兩寬邊各長 x 公尺，則平行於牆的長邊為 (40 − 2x) 公尺（0 ＜ x ＜ 20）。",
                  "面積 A(x) ＝ x(40 − 2x) ＝ −2x² ＋ 40x ＝ −2(x − 10)² ＋ 200。",
                  "當 x ＝ 10（長為 20）時，菜園有最大面積 200 平方公尺。"
                ],
                conceptBasis: "二次函數極值應用於靠牆圍籬面積建模。",
                formula: "A(x) ＝ −2(x − 10)² ＋ 200",
                optionAnalysis: {
                  A: "誤以為四邊都要圍籬（圍成邊長 10 的正方形得 100）。",
                  B: "代入非頂點的數值（如 x ＝ 5 得 5×30 ＝ 150）。",
                  C: "正確，寬 10 公尺、長 20 公尺，面積 200 平方公尺。",
                  D: "誤將 20 × 20 ＝ 400 當答案，超出圍籬總長 40 公尺。"
                }
              }
            },
            {
              id: "jh9-2-u1-q5",
              unitId: "jh9-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 高中先修",
              stem: "[超綱延伸] 若二次式 x² − 4x ＋ k ＞ 0 對所有實數 x 皆恆成立，則實數 k 的範圍為何？",
              options: [
                { label: "A", text: "k ＞ 4" },
                { label: "B", text: "k ≥ 4" },
                { label: "C", text: "k ＜ 4" },
                { label: "D", text: "k ＞ 16" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "首項係數 a ＝ 1 ＞ 0（開口向上）。欲使拋物線完全在 x 軸上方（恆大於 0），不可與 x 軸相交或相切。",
                  "故判別式 D ＝ (−4)² − 4(1)(k) ＜ 0 ⇒ 16 − 4k ＜ 0。",
                  "解得 4k ＞ 16 ⇒ k ＞ 4（若 k ＝ 4，在 x ＝ 2 時式子為 0，不合嚴格大於 0）。"
                ],
                conceptBasis: "二次式恆正的充要條件：a ＞ 0 且 D ＜ 0。",
                formula: "D ＝ b² − 4ac ＜ 0",
                optionAnalysis: {
                  A: "正確，k ＞ 4 保證最小值 k − 4 ＞ 0。",
                  B: "當 k ＝ 4 時，(x−2)² 在 x＝2 等於 0，不符合嚴格 ＞ 0。",
                  C: "不等號方向反置，k ＜ 4 會使部分區間為負。",
                  D: "漏除以係數 4。"
                }
              }
            },
            {
              id: "jh9-2-u1-q6",
              unitId: "jh9-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 拔尖整合",
              stem: "[超綱延伸] 已知拋物線方程式為 x² ＝ 12y，則此拋物線的焦點座標與準線方程式分別為何？",
              options: [
                { label: "A", text: "焦點 (0, 3)，準線 y ＝ −3" },
                { label: "B", text: "焦點 (3, 0)，準線 x ＝ −3" },
                { label: "C", text: "焦點 (0, 6)，準線 y ＝ −6" },
                { label: "D", text: "焦點 (0, 12)，準線 y ＝ −12" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "對照標準式 x² ＝ 4cy（頂點在原點、開口向上），得 4c ＝ 12 ⇒ 焦距 c ＝ 3。",
                  "開口向上時，焦點在 y 軸正向 (0, c) ＝ (0, 3)。",
                  "準線在頂點另一側等距處，方程式為 y ＝ −c ＝ −3。"
                ],
                conceptBasis: "拋物線標準式 x² ＝ 4cy 的焦點與準線定位。",
                formula: "4c ＝ 12 ⇒ c ＝ 3；F(0, c)、L：y ＝ −c",
                optionAnalysis: {
                  A: "正確，焦點 (0, 3)、準線 y ＝ −3。",
                  B: "此為開口向右拋物線 y² ＝ 12x 的焦點與準線。",
                  C: "誤以 2c ＝ 12 算出 c ＝ 6。",
                  D: "誤將 4c 直接當作焦距 c。"
                }
              }
            }
          ]
        },

        {
          id: "jh9-2-u2",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch5",
          title: "統計資料分析與機率",
          subtitle: "次數分配圖表、集中趨勢、四分位數盒狀圖與古典機率樹狀圖",
          examTags: ["平均數中位數眾數", "四分位數", "盒狀圖判讀", "四分位距IQR", "古典機率", "樹狀圖列舉"],
          summary:
            "建立資料解讀與不確定性推理能力：判別平均數、中位數與眾數對極端值的敏感度，精準由有序資料計算 Q₁、Q₂、Q₃ 並繪製盒狀圖比較分布離散程度，最後以樹狀圖與列表法計算古典機率。",
          seniorBridge: {
            title: "銜接高中：一維數據標準差、相關係數與條件機率",
            desc: "九下掌握盒狀圖與等機率樣本空間後，高中部將深化變異數、標準差、線性平移伸縮性質與貝氏條件機率。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "區分平均數、中位數、眾數的意義與適用情境，並掌握分組次數分配圖表的讀圖判讀。",
              quickCheck: "當資料中混入一個異常高分（極端值）時，平均數、中位數與眾數哪一個變動幅度最大？",
              keyPoints: [
                {
                  heading: "集中趨勢三指標：平均數、中位數與眾數",
                  content:
                    "「算術平均數」為總和除以個數，善用所有數值資訊但極易受極端值拉扯；「中位數」需先由小到大排序，奇數筆取正中央那筆、偶數筆取中間兩筆平均，具抗極端值特性；「眾數」為出現次數最多的數值，可用於非數值類別資料（如鞋號、飲料口味）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>x</mi><mo>‾</mo></mover><mo>=</mo><mfrac><mrow><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><mo>⋯</mo><mo>+</mo><msub><mi>x</mi><mi>n</mi></msub></mrow><mi>n</mi></mfrac></mrow></math>',
                  svgCaption: "極端值對平均數與中位數影響對照示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="極端值對平均數與中位數影響圖">
  <defs>
    <marker id="jhm9-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">集中趨勢比較：極端值如何拉偏平均數</text>
  <line x1="36" y1="118" x2="444" y2="118" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm9-u5-m1)"/>
  <circle cx="80" cy="118" r="6" fill="#2563eb"/>
  <circle cx="112" cy="118" r="6" fill="#2563eb"/>
  <circle cx="144" cy="118" r="6" fill="#16a34a"/>
  <circle cx="176" cy="118" r="6" fill="#2563eb"/>
  <circle cx="408" cy="118" r="7" fill="#dc2626"/>
  <line x1="144" y1="74" x2="144" y2="110" stroke="#16a34a" stroke-width="2"/>
  <line x1="204" y1="74" x2="204" y2="114" stroke="#d97706" stroke-width="2" stroke-dasharray="4 2"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="80" y="140" fill="#1e40af">32</text>
    <text x="112" y="140" fill="#1e40af">34</text>
    <text x="144" y="140" font-weight="700" fill="#15803d">36</text>
    <text x="176" y="140" fill="#1e40af">38</text>
    <text x="408" y="140" font-weight="700" fill="#dc2626">110（極端值）</text>
    <text x="144" y="64" font-weight="700" fill="#15803d">中位數 ＝ 36</text>
    <text x="230" y="64" font-weight="700" fill="#b45309">平均數 ＝ 50</text>
    <rect x="28" y="166" width="424" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="190" font-weight="700" fill="#0f172a">實務選用口訣</text>
    <text x="240" y="212" font-size="11" fill="#334155">薪資／房價易受少數高值拉偏 → 優先看「中位數」</text>
    <text x="240" y="230" font-size="11" fill="#475569">進貨尺寸偏好 → 看「眾數」；無離群值總量評估 → 看「平均數」</text>
  </g>
</svg>`
                },
                {
                  heading: "次數分配直方圖、折線圖與累積相對次數",
                  content:
                    "分組資料常以「組距」畫成直方圖（長條相連無間隙），取各組組中點連線可得次數分配折線圖。若從最小組一路加總至該組，即得「累積次數」與「累積相對次數（％）」，其折線必單調不減且終點恆達 100％，能迅速估讀中位數與各百分位數所在組別。",
                  formula: "相對次數 ＝ 該組次數 ÷ 總次數 × 100％；組中點 ＝ (下限 ＋ 上限) ÷ 2",
                  svgCaption: "分組直方圖與累積相對次數判讀結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直方圖與累積相對次數判讀圖">
  <defs>
    <marker id="jhm9-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">次數分配直方圖與累積相對次數定位</text>
  <line x1="56" y1="192" x2="250" y2="192" stroke="#334155" stroke-width="1.8"/>
  <line x1="56" y1="192" x2="56" y2="54" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm9-u5-m2)"/>
  <rect x="70" y="152" width="38" height="40" fill="#bfdbfe" stroke="#2563eb"/>
  <rect x="108" y="102" width="38" height="90" fill="#93c5fd" stroke="#2563eb"/>
  <rect x="146" y="76" width="38" height="116" fill="#60a5fa" stroke="#1d4ed8"/>
  <rect x="184" y="132" width="38" height="60" fill="#bfdbfe" stroke="#2563eb"/>
  <polyline fill="none" stroke="#dc2626" stroke-width="2" points="89,152 127,102 165,76 203,132"/>
  <rect x="272" y="58" width="184" height="140" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11">
    <text x="89" y="208" text-anchor="middle" fill="#475569">55</text>
    <text x="127" y="208" text-anchor="middle" fill="#475569">65</text>
    <text x="165" y="208" text-anchor="middle" fill="#1d4ed8" font-weight="700">75</text>
    <text x="203" y="208" text-anchor="middle" fill="#475569">85</text>
    <text x="364" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">分組估讀三原則</text>
    <text x="284" y="110" fill="#1e40af">1. 組界慣例「含下不含上」</text>
    <text x="284" y="136" fill="#15803d">2. 算術平均估計用組中點</text>
    <text x="284" y="162" fill="#dc2626">3. 累積過 50％ 即中位數組</text>
    <text x="284" y="186" fill="#475569">例：40 人中位數看第 20、21 位</text>
    <text x="240" y="238" text-anchor="middle" fill="#475569">紅線連接各長條頂端中點即為「次數分配折線圖」</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練四分位數 Q₁、Q₂、Q₃ 計算與盒狀圖五數判讀，並以樹狀圖列舉計算古典機率。",
              quickCheck: "盒狀圖中「盒子」寬度代表四分位距 IQR，盒內必包含全體資料至少百分之多少？",
              keyPoints: [
                {
                  heading: "四分位數與盒狀圖（Box Plot）五數摘要",
                  content:
                    "將 n 筆資料由小到大排列後，求第 p 百分位數（Q₁＝P₂₅、Q₂＝P₅₀、Q₃＝P₇₅）：計算指標 k ＝ n × (p/100)，若 k 為整數則取第 k 筆與第 k＋1 筆之平均；若 k 非整數則無條件進位取第 ⌈k⌉ 筆。盒狀圖以「最小值、Q₁、Q₂、Q₃、最大值」五數呈現，全距 R ＝ Max − Min，四分位距 IQR ＝ Q₃ − Q₁，用以衡量中間 50％ 資料的集中程度。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>R</mi><mo>=</mo><mtext>Max</mtext><mo>−</mo><mtext>Min</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>IQR</mtext><mo>=</mo><msub><mi>Q</mi><mn>3</mn></msub><mo>−</mo><msub><mi>Q</mi><mn>1</mn></msub></mrow></math>',
                  svgCaption: "盒狀圖五數結構、四分區比例與全距／IQR 標示圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="盒狀圖五數結構與四分區間圖">
  <defs>
    <marker id="jhm9-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">盒狀圖五數摘要與四分區間意義</text>
  <line x1="60" y1="112" x2="152" y2="112" stroke="#334155" stroke-width="2.2"/>
  <line x1="60" y1="92" x2="60" y2="132" stroke="#334155" stroke-width="2.4"/>
  <rect x="152" y="84" width="176" height="56" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="252" y1="84" x2="252" y2="140" stroke="#dc2626" stroke-width="2.8"/>
  <line x1="328" y1="112" x2="420" y2="112" stroke="#334155" stroke-width="2.2"/>
  <line x1="420" y1="92" x2="420" y2="132" stroke="#334155" stroke-width="2.4"/>
  <line x1="152" y1="168" x2="328" y2="168" stroke="#0d9488" stroke-width="2" marker-end="url(#jhm9-u5-m3)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="60" y="76" font-weight="700" fill="#334155">Min</text>
    <text x="152" y="74" font-weight="700" fill="#1d4ed8">Q₁</text>
    <text x="252" y="74" font-weight="700" fill="#dc2626">Q₂（中位數）</text>
    <text x="328" y="74" font-weight="700" fill="#1d4ed8">Q₃</text>
    <text x="420" y="76" font-weight="700" fill="#334155">Max</text>
    <text x="106" y="104" fill="#475569">約 25％</text>
    <text x="202" y="116" font-weight="700" fill="#1e40af">約 25％</text>
    <text x="290" y="116" font-weight="700" fill="#1e40af">約 25％</text>
    <text x="374" y="104" fill="#475569">約 25％</text>
    <text x="240" y="188" font-weight="700" fill="#0f766e">IQR ＝ Q₃ − Q₁（中間 50％ 跨距，不受極端值干擾）</text>
    <text x="240" y="218" fill="#334155">注意：每段「長度」代表數值跨距，不是人數多寡；線段愈短表示該區分數愈集中</text>
    <text x="240" y="238" fill="#475569">全距 R ＝ Max − Min（極易受單一最高或最低分影響）</text>
  </g>
</svg>`
                },
                {
                  heading: "古典機率定義與樹狀圖／二維列表法",
                  content:
                    "當試驗所有可能結果有限且「每種結果發生機會均等」時，事件 A 的機率 P(A) ＝ 符合事件 A 的結果數 ÷ 全部等可能結果數，恆滿足 0 ≤ P(A) ≤ 1；對立事件滿足 P(A′) ＝ 1 − P(A)。處理兩次抽取（區分取後放回與取後不放回）或擲兩顆骰子時，應列出有序配對確保樣本空間每個元素真正等機率。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>n</mi><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mrow><mi>n</mi><mo>(</mo><mi>S</mi><mo>)</mo></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>P</mi><mo>(</mo><msup><mi>A</mi><mo>′</mo></msup><mo>)</mo><mo>=</mo><mn>1</mn><mo>−</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo></mrow></math>',
                  svgCaption: "兩階段試驗樹狀圖：取後放回與取後不放回分枝對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="古典機率樹狀圖分枝示意">
  <defs>
    <marker id="jhm9-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">樹狀圖分析：袋中有 2 紅 1 藍球連抽兩球（不放回）</text>
  <circle cx="54" cy="134" r="6" fill="#334155"/>
  <line x1="60" y1="130" x2="156" y2="82" stroke="#dc2626" stroke-width="2" marker-end="url(#jhm9-u5-m4)"/>
  <line x1="60" y1="138" x2="156" y2="184" stroke="#2563eb" stroke-width="2" marker-end="url(#jhm9-u5-m4)"/>
  <line x1="178" y1="78" x2="286" y2="58" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhm9-u5-m4)"/>
  <line x1="178" y1="86" x2="286" y2="112" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jhm9-u5-m4)"/>
  <line x1="178" y1="184" x2="286" y2="184" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhm9-u5-m4)"/>
  <g class="svg-anno" font-size="11.5">
    <text x="102" y="92" fill="#dc2626" font-weight="700">2/3</text>
    <text x="102" y="176" fill="#2563eb" font-weight="700">1/3</text>
    <text x="168" y="84" text-anchor="middle" font-weight="700" fill="#dc2626">紅</text>
    <text x="168" y="188" text-anchor="middle" font-weight="700" fill="#2563eb">藍</text>
    <text x="234" y="60" fill="#dc2626">1/2</text>
    <text x="234" y="110" fill="#2563eb">1/2</text>
    <text x="234" y="176" fill="#dc2626">2/2 ＝ 1</text>
    <text x="300" y="62" font-weight="700" fill="#0f172a">紅紅：(2/3)(1/2) ＝ 1/3</text>
    <text x="300" y="116" font-weight="700" fill="#0f172a">紅藍：(2/3)(1/2) ＝ 1/3</text>
    <text x="300" y="188" font-weight="700" fill="#0f172a">藍紅：(1/3)(1) ＝ 1/3</text>
    <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">兩球異色（紅藍或藍紅）機率 ＝ 1/3 ＋ 1/3 ＝ 2/3；各路徑機率總和恆為 1</text>
  </g>
</svg>`
                }
              ]
            },

            advanced: {
              focus: "[超綱延伸] 銜接高中一維數據標準差計算，以及條件機率縮減樣本空間的核心思維。",
              quickCheck: "將全班每個人分數同時加 10 分，全班的平均數與標準差分別會如何變化？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 標準差 σ 與線性伸縮平移性質",
                  content:
                    "[超綱延伸] 盒狀圖用 IQR 觀察離散度，高中進一步使用「標準差 σ」精確量化每個數據與平均數 μ 的平均偏離幅度：先算各點離均差平方的平均值（變異數 σ²），再開根號。若將全組數據做線性變換 yᵢ ＝ axᵢ ＋ b（例如全班調分），新平均數為 aμ ＋ b，但平移 b 不影響資料分散度，故新標準差為 |a|σ。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>σ</mi><mo>=</mo><msqrt><mfrac><mrow><mo>∑</mo><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mi>μ</mi><mo>)</mo></mrow><mn>2</mn></msup></mrow><mi>n</mi></mfrac></msqrt><mspace width="0.7em"/><mo>;</mo><mspace width="0.7em"/><msub><mi>σ</mi><mrow><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi></mrow></msub><mo>=</mo><mo>|</mo><mi>a</mi><mo>|</mo><msub><mi>σ</mi><mi>x</mi></msub></mrow></math>',
                  svgCaption: "[超綱延伸] 相同平均數下，小標準差集中分布與大標準差分散分布對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="標準差集中與分散分布對照圖">
  <defs>
    <marker id="jhm9-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 標準差 σ：同平均數、不同離散幅度</text>
  <line x1="40" y1="184" x2="440" y2="184" stroke="#334155" stroke-width="1.8" marker-end="url(#jhm9-u5-m5)"/>
  <line x1="240" y1="50" x2="240" y2="184" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
  <path d="M120,184 Q180,180 205,112 Q240,36 275,112 Q300,180 360,184" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2.4"/>
  <path d="M56,184 Q120,174 172,138 Q240,104 308,138 Q360,174 424,184" fill="rgba(220,38,38,0.10)" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 3"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="240" y="204" font-weight="700" fill="#0f172a">共同平均數 μ ＝ 70</text>
    <text x="148" y="84" font-weight="700" fill="#1d4ed8">甲組：σ 較小（分數集中）</text>
    <text x="356" y="120" font-weight="700" fill="#dc2626">乙組：σ 較大（分數分散）</text>
    <text x="240" y="236" font-size="11" fill="#475569">平移性質：全組同加 b 分，曲線整座右移 b，形狀寬度不變故 σ 不變</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 條件機率 P(A|B) 與樣本空間縮減",
                  content:
                    "[超綱延伸] 條件機率 P(A|B) 表示「在已知事件 B 已經發生的前提下，事件 A 同時發生的機率」。本質上是把原本的全部樣本空間 S 縮小為集合 B，再計算交集 A∩B 在 B 中所占的比例：P(A|B) ＝ n(A∩B)/n(B) ＝ P(A∩B)/P(B)。若滿足 P(A|B) ＝ P(A)，則稱 A 與 B 為獨立事件。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>|</mo><mi>B</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo>)</mo></mrow><mrow><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo></mrow></mfrac><mspace width="0.6em"/><mo>(</mo><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo><mo>&gt;</mo><mn>0</mn><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 條件機率文氏圖：以已知條件 B 作為新分母",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="條件機率文氏圖樣本空間縮減示意">
  <defs>
    <marker id="jhm9-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 條件機率 P(A|B)：新分母縮減為已知事件 B</text>
  <rect x="30" y="48" width="232" height="156" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-dasharray="4 3"/>
  <circle cx="114" cy="126" r="54" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2"/>
  <circle cx="176" cy="126" r="54" fill="rgba(124,58,237,0.22)" stroke="#7c3aed" stroke-width="2.4"/>
  <rect x="282" y="54" width="174" height="144" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="44" y="68" font-weight="700" fill="#64748b">S</text>
    <text x="86" y="130" text-anchor="middle" font-weight="700" fill="#1d4ed8">A</text>
    <text x="145" y="130" text-anchor="middle" font-weight="700" fill="#0f172a">A∩B</text>
    <text x="206" y="130" text-anchor="middle" font-weight="700" fill="#6d28d9">B</text>
    <text x="369" y="82" text-anchor="middle" font-weight="700" fill="#0f172a">判讀要領</text>
    <text x="294" y="110" fill="#6d28d9">• 已知 B 發生 → 只看紫圓</text>
    <text x="294" y="136" fill="#1e40af">• 分子取重疊區 n(A∩B)</text>
    <text x="294" y="162" fill="#0f766e">• 分母改成條件 n(B)</text>
    <text x="294" y="186" font-size="10.5" fill="#475569">例：已知擲出偶數求為 6 → 1/3</text>
    <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">切記：P(A|B) 與 P(B|A) 分母不同，兩者一般不相等！</text>
  </g>
</svg>`
                }
              ]
            }
          },

          confusions: [
            {
              title: "盒狀圖「區間長度」與「資料人數」混淆",
              subtitle: "會考統計判讀最常出現的直覺誤區",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["長方形盒子的左半與右半", "以為盒子右半比較寬，代表這一段的人數比較多", "錯！Q₁～Q₂ 與 Q₂～Q₃ 各占全體約 25％，寬度長代表分數「較分散」而非人多"],
                ["盒狀圖能否看出平均數", "以為中位數線 Q₂ 就是全班算術平均數", "盒狀圖只顯示五數（Min、Q₁、Q₂、Q₃、Max），一般無法直接讀出平均數或總人數"],
                ["四分位數 k 為整數時", "算得 k ＝ 40 × 0.25 ＝ 10，直接取第 10 筆當 Q₁", "當 k 為整數時，須取第 k 筆與第 k＋1 筆的算術平均數（第 10、11 筆平均）"]
              ],
              tip: "看到盒狀圖默念：「每段約四分之一人數；線愈短愈擠、線愈長愈散」。"
            },
            {
              title: "古典機率樣本空間「不等機率」陷阱",
              subtitle: "擲兩枚硬幣或兩顆骰子時最易漏列順序",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["同時擲兩枚硬幣", "以為結果只有「兩正、一正一反、兩反」3 種，故一正一反機率為 1/3", "錯！須區分甲乙兩幣，等機率樣本有 (正,正)、(正,反)、(反,正)、(反,反) 共 4 種，故一正一反為 2/4＝1/2"],
                ["取後放回 vs. 取後不放回", "兩次抽球時分母都照抄原本總球數", "取後不放回第二次抽球時總數減 1，且若抽中同色該色球數也減 1"],
                ["條件機率倒果為因", "把 P(A|B) 算成 P(A∩B)/P(A)", "豎線「|」右邊才是已知條件，分母永遠是豎線右邊事件 B 的機率或個數"]
              ],
              tip: "只要涉及「兩個相同物體」的試驗，一律幫它們編號甲、乙再列出有序對！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u2-q1",
              unitId: "jh9-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "某社團 7 位成員本週閱讀頁數由小到大依序為：18、22、25、28、31、35、86 頁。這組資料的中位數與全距分別為何？",
              options: [
                { label: "A", text: "中位數 28 頁，全距 68 頁" },
                { label: "B", text: "中位數 35 頁，全距 68 頁" },
                { label: "C", text: "中位數 28 頁，全距 17 頁" },
                { label: "D", text: "中位數 31 頁，全距 86 頁" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "資料已由小到大排列共 7 筆（奇數筆），中位數為第 (7＋1)/2 ＝ 4 筆，即 28 頁。",
                  "全距 R ＝ 最大值 − 最小值 ＝ 86 − 18 ＝ 68 頁。"
                ],
                conceptBasis: "奇數筆有序資料之中位數定位與全距定義。",
                formula: "中位數 ＝ 第 4 筆；全距 ＝ Max − Min",
                optionAnalysis: {
                  A: "正確，中位數 28 頁、全距 68 頁。",
                  B: "誤把算術平均數 245/7 ＝ 35 當作中位數。",
                  C: "誤以為全距要排除極端值 86（35 − 18 ＝ 17）。",
                  D: "中位數取錯位置，且全距未減去最小值 18。"
                }
              }
            },
            {
              id: "jh9-2-u2-q2",
              unitId: "jh9-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "同時投擲兩枚公正十元硬幣，恰出現「一正面、一反面」的機率為何？",
              options: [
                { label: "A", text: "1/4" },
                { label: "B", text: "1/3" },
                { label: "C", text: "1/2" },
                { label: "D", text: "3/4" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "編號甲、乙兩硬幣，等機率樣本空間有 (正,正)、(正,反)、(反,正)、(反,反) 共 4 種。",
                  "恰為一正一反的有 (正,反) 與 (反,正) 共 2 種。",
                  "機率 ＝ 2/4 ＝ 1/2。"
                ],
                conceptBasis: "建立等機率有序樣本空間計算古典機率。",
                formula: "P ＝ 2/4 ＝ 1/2",
                optionAnalysis: {
                  A: "漏算 (反,正) 一種排列。",
                  B: "誤把「兩正、一正一反、兩反」當成等機率 3 種結果。",
                  C: "正確，2/4 ＝ 1/2。",
                  D: "這是「至少出現一正面」的機率 3/4。"
                }
              }
            },
            {
              id: "jh9-2-u2-q3",
              unitId: "jh9-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "某班 20 位學生實作測驗成績由低到高排列後，第 5 位 62 分、第 6 位 66 分、第 15 位 84 分、第 16 位 88 分。該班成績的四分位距（IQR）為幾分？",
              options: [
                { label: "A", text: "18 分" },
                { label: "B", text: "22 分" },
                { label: "C", text: "24 分" },
                { label: "D", text: "26 分" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "計算 Q₁ 位置：20 × 25％ ＝ 5（整數），故 Q₁ 為第 5 與第 6 筆平均 ＝ (62 ＋ 66)/2 ＝ 64 分。",
                  "計算 Q₃ 位置：20 × 75％ ＝ 15（整數），故 Q₃ 為第 15 與第 16 筆平均 ＝ (84 ＋ 88)/2 ＝ 86 分。",
                  "四分位距 IQR ＝ Q₃ − Q₁ ＝ 86 − 64 ＝ 22 分。"
                ],
                conceptBasis: "整數指標四分位數計算與四分位距定義。",
                formula: "IQR ＝ Q₃ − Q₁ ＝ 86 − 64 ＝ 22",
                optionAnalysis: {
                  A: "誤用第 15 位減第 6 位（84 − 66 ＝ 18）。",
                  B: "正確，86 − 64 ＝ 22 分。",
                  C: "計算四分位平均時發生算術誤差。",
                  D: "誤用第 16 位減第 5 位（88 − 62 ＝ 26）。"
                }
              }
            },
            {
              id: "jh9-2-u2-q4",
              unitId: "jh9-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考生活素養",
              stem: "不透明抽獎箱內有 3 張標示「紅」與 2 張標示「白」的相同彩券，小宇連續抽出 2 張且「抽後不放回」。請問這 2 張彩券顏色相同的機率為何？",
              options: [
                { label: "A", text: "2/5" },
                { label: "B", text: "13/25" },
                { label: "C", text: "3/10" },
                { label: "D", text: "3/5" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "兩張皆紅機率 ＝ (3/5) × (2/4) ＝ 6/20 ＝ 3/10。",
                  "兩張皆白機率 ＝ (2/5) × (1/4) ＝ 2/20 ＝ 1/10。",
                  "兩張同色機率 ＝ 3/10 ＋ 1/10 ＝ 4/10 ＝ 2/5。"
                ],
                conceptBasis: "不放回兩次抽取之互斥事件機率加法。",
                formula: "P(同色) ＝ P(紅紅) ＋ P(白白) ＝ 3/10 ＋ 1/10 ＝ 2/5",
                optionAnalysis: {
                  A: "正確，同色機率為 2/5。",
                  B: "此為「取後放回」的結果：(3/5)² ＋ (2/5)² ＝ 13/25。",
                  C: "漏加兩張皆白的 1/10。",
                  D: "這是兩張「異色」的機率 1 − 2/5 ＝ 3/5。"
                }
              }
            },
            {
              id: "jh9-2-u2-q5",
              unitId: "jh9-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 高中先修",
              stem: "[超綱延伸] 某校模擬考數學科原平均數為 56 分、標準差為 8 分。老師決定將每位學生的原始分數 x 調整為 y ＝ 1.25x ＋ 10，則調整後的新平均數與新標準差分別為何？",
              options: [
                { label: "A", text: "平均數 80 分，標準差 10 分" },
                { label: "B", text: "平均數 80 分，標準差 20 分" },
                { label: "C", text: "平均數 70 分，標準差 10 分" },
                { label: "D", text: "平均數 80 分，標準差 8 分" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "新平均數 μy ＝ 1.25 × 56 ＋ 10 ＝ 70 ＋ 10 ＝ 80 分。",
                  "平移 ＋10 不改變資料分散度，新標準差 σy ＝ |1.25| × 8 ＝ 10 分。"
                ],
                conceptBasis: "線性變換 y ＝ ax ＋ b 對平均數與標準差之影響。",
                formula: "μy ＝ aμx ＋ b；σy ＝ |a|σx",
                optionAnalysis: {
                  A: "正確，平均數 80 分、標準差 10 分。",
                  B: "誤將平移常數 ＋10 也加到標準差上。",
                  C: "新平均數漏加 10 分。",
                  D: "誤以為標準差不受伸縮倍率 1.25 影響。"
                }
              }
            },
            {
              id: "jh9-2-u2-q6",
              unitId: "jh9-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 拔尖整合",
              stem: "[超綱延伸] 擲一顆點數 1～6 的公正骰子一次，在「已知出現的點數大於 2」的條件下，點數剛好是偶數的條件機率為何？",
              options: [
                { label: "A", text: "1/3" },
                { label: "B", text: "1/2" },
                { label: "C", text: "2/3" },
                { label: "D", text: "3/4" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "事件 B（點數大於 2）縮減樣本空間為 {3, 4, 5, 6}，共 n(B) ＝ 4 個等可能結果。",
                  "其中同時為偶數（A∩B）的結果為 {4, 6}，共 n(A∩B) ＝ 2 個。",
                  "條件機率 P(A|B) ＝ n(A∩B)/n(B) ＝ 2/4 ＝ 1/2。"
                ],
                conceptBasis: "條件機率公式 P(A|B) ＝ n(A∩B)/n(B)。",
                formula: "P(偶數｜點數＞2) ＝ 2/4 ＝ 1/2",
                optionAnalysis: {
                  A: "誤用原本全部 6 個點數當分母（2/6 ＝ 1/3）。",
                  B: "正確，2/4 ＝ 1/2。",
                  C: "誤把 2 也算進大於 2 的集合，或錯算成 2/3。",
                  D: "誤算成 {4, 6} 以外的比例。"
                }
              }
            }
          ]
        },

        {
          id: "jh9-2-u3",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中數學",
          track: "會考總複習",
          code: "Ch6",
          title: "立體圖形與會考非選建模總複習",
          subtitle: "柱體錐體表面積體積、展開圖最短路徑與非選論證策略",
          examTags: ["角柱圓柱體積", "角錐圓錐展開圖", "立體表面最短路徑", "空間線面垂直", "會考非選擇題", "數學建模"],
          summary:
            "統整九下立體幾何（柱體、錐體體積與表面積、展開圖求最短爬行距離與空間線面關係），並串聯國中三年核心代數與幾何能力，建立會考非選擇題「假設變數→列式推導→檢驗合理性→清晰作答」的完整論證架構。",
          seniorBridge: {
            title: "銜接高中：空間坐標、三垂線定理與空間向量",
            desc: "九下建立柱錐展平思維與線面垂直直覺後，高中部將全面導入空間三維坐標 (x, y, z)、三垂線定理與外積體積計算。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟記直柱體與圓柱的體積、表面積公式，以及錐體側面展開圖的基本幾何關係。",
              quickCheck: "底面半徑為 r、母線長（斜高）為 l 的直圓錐，其側面展開後的扇形弧長等於什麼？",
              keyPoints: [
                {
                  heading: "直柱體與圓柱的體積與表面積",
                  content:
                    "所有直柱體（三角柱、長方體、圓柱等）的體積皆統一為「底面積 × 柱高」。表面積則等於「2 × 底面積 ＋ 側面積」，其中側面積展開後必是一個長方形，長為「底面周長」、寬為「柱高」，因此無需死背各式展開圖，抓住底面周長即可通解。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>V</mi><mo>=</mo><msub><mi>A</mi><mtext>底</mtext></msub><mo>×</mo><mi>h</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>S</mi><mo>=</mo><mn>2</mn><msub><mi>A</mi><mtext>底</mtext></msub><mo>+</mo><msub><mi>P</mi><mtext>底</mtext></msub><mo>×</mo><mi>h</mi></mrow></math>',
                  svgCaption: "圓柱立體圖與側面展開長方形之尺寸對應關係",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓柱與展開圖尺寸對應圖">
  <defs>
    <marker id="jhm9-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">直圓柱與展開圖對應：側面長 ＝ 底圓周長 2πr</text>
  <ellipse cx="100" cy="76" rx="44" ry="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <line x1="56" y1="76" x2="56" y2="178" stroke="#2563eb" stroke-width="2"/>
  <line x1="144" y1="76" x2="144" y2="178" stroke="#2563eb" stroke-width="2"/>
  <path d="M56,178 A44,14 0 0,0 144,178" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
  <path d="M56,178 A44,14 0 0,1 144,178" fill="none" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="4 3"/>
  <line x1="168" y1="126" x2="214" y2="126" stroke="#2563eb" stroke-width="2" marker-end="url(#jhm9-u6-m1)"/>
  <rect x="234" y="88" width="206" height="82" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
  <circle cx="337" cy="64" r="22" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <circle cx="337" cy="194" r="22" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="100" y="79" font-weight="700" fill="#1e40af">半徑 r</text>
    <text x="42" y="132" font-weight="700" fill="#dc2626">h</text>
    <text x="191" y="116" font-size="10.5" font-weight="700" fill="#1d4ed8">展平</text>
    <text x="337" y="132" font-weight="700" fill="#1e40af">側面積 ＝ 2πr × h</text>
    <text x="454" y="132" font-weight="700" fill="#dc2626">h</text>
    <text x="240" y="240" font-size="11" fill="#475569">圓柱體積 V ＝ πr²h；總表面積 S ＝ 2πr² ＋ 2πrh</text>
  </g>
</svg>`
                },
                {
                  heading: "圓錐與角錐的側面展開圖與扇形圓心角",
                  content:
                    "直圓錐的側面展開後是一個半徑為母線長 l（斜高）的扇形，且扇形弧長恰好包覆整個底圓周長 2πr。由此可得核心比例式：扇形圓心角 θ ÷ 360° ＝ r ÷ l，且圓錐側面積可直接簡化為 πrl，不需先求角度再代回，能大幅減少計算失誤。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mi>θ</mi><mrow><mn>360</mn><mo>°</mo></mrow></mfrac><mo>=</mo><mfrac><mi>r</mi><mi>l</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>S</mi><mtext>側</mtext></msub><mo>=</mo><mi>π</mi><mi>r</mi><mi>l</mi></mrow></math>',
                  svgCaption: "直圓錐立體結構與側面扇形展開圓心角比例圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直圓錐與展開扇形比例圖">
  <defs>
    <marker id="jhm9-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">直圓錐側面展開：弧長 ＝ 底圓周長 2πr</text>
  <polygon points="104,54 58,180 150,180" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
  <ellipse cx="104" cy="180" rx="46" ry="12" fill="#99f6e4" stroke="#0d9488" stroke-width="2"/>
  <line x1="104" y1="54" x2="104" y2="180" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
  <line x1="104" y1="180" x2="150" y2="180" stroke="#1e40af" stroke-width="1.8"/>
  <line x1="170" y1="126" x2="212" y2="126" stroke="#0d9488" stroke-width="2" marker-end="url(#jhm9-u6-m2)"/>
  <path d="M244,186 L244,72 A114,114 0 0,1 350,144 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
  <circle cx="404" cy="158" r="28" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
  <g class="svg-anno" font-size="11.5">
    <text x="96" y="124" text-anchor="end" font-weight="700" fill="#dc2626">h</text>
    <text x="140" y="114" font-weight="700" fill="#0f766e">母線 l</text>
    <text x="128" y="175" text-anchor="middle" font-weight="700" fill="#1e40af">r</text>
    <text x="234" y="130" text-anchor="end" font-weight="700" fill="#1d4ed8">l</text>
    <text x="274" y="158" font-weight="700" fill="#dc2626">θ</text>
    <text x="316" y="90" font-weight="700" fill="#1e40af">弧長 2πr</text>
    <text x="404" y="162" text-anchor="middle" font-weight="700" fill="#0f766e">底圓 r</text>
    <text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">直角關係 l² ＝ r² ＋ h²；側面積 S側 ＝ πrl；體積 V ＝ (1/3)πr²h</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "運用展開圖求立體表面最短路徑，並建立會考非選擇題「列式、比較、完整說明」作答架構。",
              quickCheck: "長方體表面兩點間的最短爬行路線，為何通常必須分「三種不同展開方式」比較？",
              keyPoints: [
                {
                  heading: "立體表面最短路徑：降維展平＋畢氏定理",
                  content:
                    "當螞蟻沿長方體或圓柱外表面從 A 點爬到 B 點時，空間折線無法直接套公式，必須將「經過的面展開到同一平面」，再連接直線段 AB 並以畢氏定理求解。對長寬高為 a、b、c 的長方體，從一頂點到對角頂點的三種展開距離平方分別為 (a＋b)²＋c²、(b＋c)²＋a²、(c＋a)²＋b²，將「較短的兩邊相拼」總能得到最小值！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>d</mi><mtext>min</mtext></msub><mo>=</mo><msqrt><mrow><msup><mrow><mo>(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mi>c</mi><mn>2</mn></msup></mrow></msqrt><mspace width="0.5em"/><mo>(</mo><mi>a</mi><mo>≤</mo><mi>b</mi><mo>≤</mo><mi>c</mi><mo>)</mo></mrow></math>',
                  svgCaption: "長方體表面展開最短路徑：短兩邊相加再與最長邊配畢氏定理",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="長方體表面展開最短路徑圖">
  <defs>
    <marker id="jhm9-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">立體表面最短距離：展平兩相鄰面取直線段</text>
  <rect x="44" y="96" width="88" height="90" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <polygon points="44,96 76,66 164,66 132,96" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <polygon points="132,96 164,66 164,156 132,186" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.8"/>
  <polyline fill="none" stroke="#dc2626" stroke-width="2.4" points="44,186 132,126 164,66"/>
  <rect x="228" y="68" width="112" height="118" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <rect x="340" y="68" width="88" height="118" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
  <line x1="228" y1="186" x2="428" y2="68" stroke="#dc2626" stroke-width="2.6" marker-end="url(#jhm9-u6-m3)"/>
  <circle cx="228" cy="186" r="4" fill="#0f172a"/>
  <circle cx="428" cy="68" r="4" fill="#dc2626"/>
  <g class="svg-anno" font-size="11.5">
    <text x="36" y="196" font-weight="700" fill="#0f172a">A</text>
    <text x="172" y="68" font-weight="700" fill="#dc2626">B</text>
    <text x="216" y="194" font-weight="700" fill="#0f172a">A</text>
    <text x="438" y="68" font-weight="700" fill="#dc2626">B</text>
    <text x="284" y="204" text-anchor="middle" font-weight="700" fill="#1d4ed8">a</text>
    <text x="384" y="204" text-anchor="middle" font-weight="700" fill="#0f766e">b</text>
    <text x="440" y="132" font-weight="700" fill="#334155">c</text>
    <text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">口訣：2ab 最小 ⇔ 把最短兩邊 (a, b) 拼在同一股，單留最長邊 c 獨立當另一股</text>
  </g>
</svg>`
                },
                {
                  heading: "會考非選擇題高分四步論證架構",
                  content:
                    "國中會考數學非選擇題著重「解題策略與合理說明」，並非只看最後數字。滿分（3 分）作答應具備四個完整層次：①明確假設未知數並標註單位與範圍；②寫出核心數學依據（如相似性質、畢氏定理、二次函數配方或不等式）；③呈現關鍵化簡與數值比較步驟；④回到生活情境檢驗合理性並給出明確結論（如「故選方案甲較划算」）。",
                  formula: "會考非選 3 分結構：設變數（含範圍）→ 寫依據列式 → 呈現關鍵算式 → 回扣題意寫結論",
                  svgCaption: "會考數學非選擇題四步驟滿分論證流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="會考非選擇題四步滿分架構圖">
  <defs>
    <marker id="jhm9-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">會考非選擇題滿分（3 分）四步驟作答骨架</text>
  <rect x="24" y="66" width="96" height="92" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="120" y1="112" x2="136" y2="112" stroke="#2563eb" stroke-width="2" marker-end="url(#jhm9-u6-m4)"/>
  <rect x="140" y="66" width="96" height="92" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
  <line x1="236" y1="112" x2="252" y2="112" stroke="#2563eb" stroke-width="2" marker-end="url(#jhm9-u6-m4)"/>
  <rect x="256" y="66" width="96" height="92" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <line x1="352" y1="112" x2="368" y2="112" stroke="#2563eb" stroke-width="2" marker-end="url(#jhm9-u6-m4)"/>
  <rect x="372" y="66" width="84" height="92" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="72" y="92" font-size="12" font-weight="700" fill="#1e40af">1. 定義變數</text>
    <text x="72" y="116" fill="#334155">設 x 與單位</text>
    <text x="72" y="138" fill="#475569">標明合理範圍</text>
    <text x="188" y="92" font-size="12" font-weight="700" fill="#0f766e">2. 數學依據</text>
    <text x="188" y="116" fill="#334155">說明定理性質</text>
    <text x="188" y="138" fill="#475569">列出等式不等式</text>
    <text x="304" y="92" font-size="12" font-weight="700" fill="#92400e">3. 計算比較</text>
    <text x="304" y="116" fill="#334155">寫出關鍵步驟</text>
    <text x="304" y="138" fill="#475569">比較大小差值</text>
    <text x="414" y="92" font-size="12" font-weight="700" fill="#166534">4. 回扣結論</text>
    <text x="414" y="116" fill="#334155">檢驗整數條件</text>
    <text x="414" y="138" fill="#475569">回答「是／否」</text>
    <rect x="28" y="182" width="424" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="204" font-weight="700" fill="#dc2626">常見扣分地雷：只寫「因為計算可知甲較便宜」卻無算式或漏寫比較依據</text>
    <text x="240" y="224" fill="#475569">評分重點看「推論鏈是否完整無斷層」，即使算錯一小步仍可拿部分分！</text>
  </g>
</svg>`
                }
              ]
            },

            advanced: {
              focus: "[超綱延伸] 銜接高中空間直線與平面垂直判定、三垂線定理，以及空間直角坐標系兩點距離公式。",
              quickCheck: "長方體內部「體對角線」與三邊長 a、b、c 的關係式，在空間坐標系中對應什麼公式？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 空間線面垂直與三垂線定理",
                  content:
                    "[超綱延伸] 空間中若直線 PA 垂直平面 E 於垂足 A，則 PA 與平面 E 上「任何一條」過 A 的直線皆垂直。進一步若平面 E 內直線 AB 垂直另一直線 L 於 B 點，則空間斜線 PB 也必垂直於直線 L（∠PBL ＝ 90°），此即高中空間幾何極核心的「三垂線定理」，常用來將立體垂距拆成兩次直角三角形畢氏運算。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mi>A</mi><mo>⊥</mo><mi>E</mi><mspace width="0.4em"/><mtext>且</mtext><mspace width="0.4em"/><mi>A</mi><mi>B</mi><mo>⊥</mo><mi>L</mi><mspace width="0.5em"/><mo>⇒</mo><mspace width="0.5em"/><mi>P</mi><mi>B</mi><mo>⊥</mo><mi>L</mi></mrow></math>',
                  svgCaption: "[超綱延伸] 三垂線定理：PA⊥平面 E 且 AB⊥L 推得 PB⊥L",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三垂線定理空間結構圖">
  <defs>
    <marker id="jhm9-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 三垂線定理（兩次垂直導出第三垂直）</text>
  <polygon points="48,196 122,126 426,126 352,196" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="286" y1="138" x2="366" y2="188" stroke="#0d9488" stroke-width="2.4"/>
  <line x1="168" y1="54" x2="168" y2="162" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="168" y1="162" x2="322" y2="162" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="168" y1="54" x2="322" y2="162" stroke="#7c3aed" stroke-width="2.4"/>
  <rect x="168" y="150" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="168" cy="54" r="4" fill="#dc2626"/>
  <circle cx="168" cy="162" r="4" fill="#0f172a"/>
  <circle cx="322" cy="162" r="4" fill="#0d9488"/>
  <g class="svg-anno" font-size="11.5">
    <text x="156" y="56" text-anchor="end" font-weight="700" fill="#dc2626">P（空間外點）</text>
    <text x="156" y="162" text-anchor="end" font-weight="700" fill="#0f172a">A（垂足）</text>
    <text x="336" y="156" font-weight="700" fill="#0f766e">B（垂足）</text>
    <text x="378" y="190" font-weight="700" fill="#0f766e">直線 L</text>
    <text x="64" y="191" font-weight="700" fill="#1d4ed8">平面 E</text>
    <text x="256" y="96" font-weight="700" fill="#6d28d9">斜線 PB ⊥ L</text>
    <text x="240" y="224" text-anchor="middle" fill="#334155">計算關係：PB² ＝ PA² ＋ AB²；且對 L 上任一點 C，PC² ＝ PB² ＋ BC²</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">只需記憶「高 PA ⊥ 平面」＋「平面內 AB ⊥ L」⇒「斜邊 PB ⊥ L」</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 空間兩點距離與長方體體對角線",
                  content:
                    "[超綱延伸] 在長、寬、高分別為 a、b、c 的長方體中，底面對角線長為 √(a²＋b²)，再與垂直柱高 c 構成直角三角形，可得貫穿內部之空間體對角線長 √(a²＋b²＋c²)。推廣至高中三維空間坐標系，兩點 P(x₁, y₁, z₁) 與 Q(x₂, y₂, z₂) 的距離即為三次座標差平方和開根號。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>d</mi><mo>(</mo><mi>P</mi><mo>,</mo><mi>Q</mi><mo>)</mo><mo>=</mo><msqrt><mrow><msup><mrow><mo>(</mo><msub><mi>x</mi><mn>2</mn></msub><mo>−</mo><msub><mi>x</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><msub><mi>y</mi><mn>2</mn></msub><mo>−</mo><msub><mi>y</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><msub><mi>z</mi><mn>2</mn></msub><mo>−</mo><msub><mi>z</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow></math>',
                  svgCaption: "[超綱延伸] 長方體兩次畢氏定理導出空間體對角線公式",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="長方體體對角線與空間距離圖">
  <defs>
    <marker id="jhm9-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 兩次畢氏定理 ⇒ 空間對角線 √(a²＋b²＋c²)</text>
  <rect x="52" y="102" width="136" height="92" fill="rgba(219,234,254,0.55)" stroke="#2563eb" stroke-width="1.8"/>
  <polygon points="52,102 104,62 240,62 188,102" fill="rgba(239,246,255,0.75)" stroke="#2563eb" stroke-width="1.8"/>
  <polygon points="188,102 240,62 240,154 188,194" fill="rgba(191,219,254,0.6)" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="52" y1="194" x2="240" y2="154" stroke="#0d9488" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="240" y1="154" x2="240" y2="62" stroke="#1d4ed8" stroke-width="2.2"/>
  <line x1="52" y1="194" x2="240" y2="62" stroke="#dc2626" stroke-width="2.6" marker-end="url(#jhm9-u6-m6)"/>
  <rect x="278" y="60" width="178" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <g class="svg-anno" font-size="11.5">
    <text x="120" y="212" text-anchor="middle" font-weight="700" fill="#1e40af">長 a</text>
    <text x="224" y="186" font-weight="700" fill="#0f766e">寬 b</text>
    <text x="252" y="112" font-weight="700" fill="#1d4ed8">高 c</text>
    <text x="148" y="186" font-size="10.5" font-weight="700" fill="#0f766e">√(a²＋b²)</text>
    <text x="367" y="86" text-anchor="middle" font-weight="700" fill="#0f172a">與表面路徑區別</text>
    <text x="290" y="114" fill="#dc2626" font-weight="700">• 穿透內部（飛蟲）：</text>
    <text x="298" y="134" fill="#334155">√(a² ＋ b² ＋ c²)</text>
    <text x="290" y="162" fill="#1d4ed8" font-weight="700">• 沿表面爬（螞蟻）：</text>
    <text x="298" y="182" fill="#334155">√((a＋b)² ＋ c²)</text>
    <text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">例：長 3、寬 4、高 12 之盒內最長細棒 ＝ √(3²＋4²＋12²) ＝ 13</text>
  </g>
</svg>`
                }
              ]
            }
          },

          confusions: [
            {
              title: "圓錐「高 h」與「母線長 l」混淆",
              subtitle: "算表面積用母線 l、算體積用垂直高 h，兩者不可互代",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["圓錐側面積 S側 ＝ πrl", "直接把圓錐的垂直高 h 代進 πrl 算側面積", "錯！側面展開扇形半徑是「母線長（斜高）l」，須先算 l ＝ √(r²＋h²)"],
                ["圓錐展開扇形圓心角", "以為扇形半徑是底圓半徑 r", "扇形半徑是母線長 l，弧長是底圓周長 2πr，故 θ ＝ 360° × (r/l)"],
                ["錐體與柱體體積比", "忘記乘上 1/3，把圓錐體積算成 πr²h", "同底同高時，角錐與圓錐體積恆為對應柱體體積的 1/3"]
              ],
              tip: "畫出圓錐軸剖面直角三角形（底 r、高 h、斜邊 l），求側面積抓斜邊 l，求體積抓鉛直高 h！"
            },
            {
              title: "「穿透內部距離」與「沿表面爬行最短路徑」混淆",
              subtitle: "會考空間題必讀清楚物體是「放進盒子」還是「貼著外殼爬」",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["盒內放置最長直線細棒", "把長方體展開算表面距離", "細棒可穿過內部空間，應直接算體對角線 √(a²＋b²＋c²)"],
                ["螞蟻沿圓柱側面繞一圈爬升", "以為水平距離是底圓直徑 2r", "沿側面展平後長方形的寬度是底圓周長 2πr，繞半圈則取半周長 πr"],
                ["長方體三種展開忘記挑最小", "隨便挑一種展開面算完就直接作答", "要讓 (x＋y)²＋z² ＝ x²＋y²＋z²＋2xy 最小，必須把「最小兩邊」合在一起當 x、y"]
              ],
              tip: "看到「細棒／雷射穿過」用三平方和；看到「螞蟻／彩帶繞表面」一律展平算平面畢氏定理！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u3-q1",
              unitId: "jh9-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "一個底面半徑為 4 公分、柱高為 10 公分的直圓柱木塊，其體積與總表面積分別為何？",
              options: [
                { label: "A", text: "體積 160π cm³，表面積 112π cm²" },
                { label: "B", text: "體積 160π cm³，表面積 96π cm²" },
                { label: "C", text: "體積 80π cm³，表面積 112π cm²" },
                { label: "D", text: "體積 160π cm³，表面積 80π cm²" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "底面積 ＝ π × 4² ＝ 16π cm²，故體積 V ＝ 16π × 10 ＝ 160π cm³。",
                  "側面積 ＝ 底面周長 × 柱高 ＝ (2π × 4) × 10 ＝ 80π cm²。",
                  "總表面積 S ＝ 2 × 16π ＋ 80π ＝ 32π ＋ 80π ＝ 112π cm²。"
                ],
                conceptBasis: "直圓柱體積 V ＝ πr²h 與表面積 S ＝ 2πr² ＋ 2πrh。",
                formula: "V ＝ 160π；S ＝ 32π ＋ 80π ＝ 112π",
                optionAnalysis: {
                  A: "正確，體積 160π cm³、表面積 112π cm²。",
                  B: "表面積少算了一個底圓面積（只加 16π 得 96π）。",
                  C: "誤用底面周長 8π 乘高當體積。",
                  D: "只算了側面積 80π，漏加上下兩個底圓。"
                }
              }
            },
            {
              id: "jh9-2-u3-q2",
              unitId: "jh9-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "已知一直圓錐的底面半徑 r ＝ 3 公分、母線長（斜高）l ＝ 12 公分。將此圓錐側面沿一條母線剪開攤平為扇形，該扇形的圓心角為幾度？",
              options: [
                { label: "A", text: "60°" },
                { label: "B", text: "90°" },
                { label: "C", text: "120°" },
                { label: "D", text: "150°" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "展開扇形半徑為母線長 l ＝ 12 公分，扇形弧長等於底圓周長 2π(3) ＝ 6π 公分。",
                  "由比例式 θ ÷ 360° ＝ r ÷ l ＝ 3 ÷ 12 ＝ 1/4。",
                  "得圓心角 θ ＝ 360° × (1/4) ＝ 90°。"
                ],
                conceptBasis: "圓錐側面展開扇形圓心角公式 θ ＝ 360° × (r/l)。",
                formula: "θ ＝ 360° × (3/12) ＝ 90°",
                optionAnalysis: {
                  A: "誤算成 360° ÷ 6 ＝ 60°。",
                  B: "正確，90°。",
                  C: "誤將比值看成 1/3。",
                  D: "比例換算錯誤。"
                }
              }
            },
            {
              id: "jh9-2-u3-q3",
              unitId: "jh9-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "一個無蓋直圓錐紙杯的底面半徑為 6 公分、垂直高為 8 公分，則此圓錐的「側面積」為多少平方公分？",
              options: [
                { label: "A", text: "48π" },
                { label: "B", text: "60π" },
                { label: "C", text: "84π" },
                { label: "D", text: "96π" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先由軸剖面直角三角形求母線長 l ＝ √(r² ＋ h²) ＝ √(6² ＋ 8²) ＝ √100 ＝ 10 公分。",
                  "代入圓錐側面積公式 S側 ＝ πrl ＝ π × 6 × 10 ＝ 60π 平方公分。"
                ],
                conceptBasis: "先以畢氏定理求母線長 l，再計算圓錐側面積 πrl。",
                formula: "l ＝ √(6²＋8²) ＝ 10；S側 ＝ π × 6 × 10 ＝ 60π",
                optionAnalysis: {
                  A: "誤將垂直高 8 直接代入 πrh ＝ 48π。",
                  B: "正確，母線長 10、側面積 60π。",
                  C: "計算 60π 後又誤加一個底面積（但題目只求側面積，且底面積為 36π）。",
                  D: "誤算成體積數值 (1/3)π(36)(8) ＝ 96π。"
                }
              }
            },
            {
              id: "jh9-2-u3-q4",
              unitId: "jh9-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考生活素養",
              stem: "有一個長 6 公分、寬 4 公分、高 2 公分的實心長方體積木，一隻螞蟻要沿著積木外表面，從其中一個頂點 A 爬到最遠的對角頂點 B，請問最短爬行距離為何？",
              options: [
                { label: "A", text: "√56 公分" },
                { label: "B", text: "6√2 公分" },
                { label: "C", text: "√104 公分" },
                { label: "D", text: "√116 公分" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "比較三種表面展開路徑平方：① (2＋4)²＋6² ＝ 36＋36 ＝ 72；② (2＋6)²＋4² ＝ 64＋16 ＝ 80；③ (4＋6)²＋2² ＝ 100＋4 ＝ 104。",
                  "最短路徑是把較短兩邊（2 與 4）拼在一起，距離為 √72 ＝ 6√2 公分。"
                ],
                conceptBasis: "長方體表面展開最短路徑：短兩邊合併後與最長邊套畢氏定理。",
                formula: "d ＝ √((2＋4)² ＋ 6²) ＝ √72 ＝ 6√2",
                optionAnalysis: {
                  A: "√(6²＋4²＋2²) ＝ √56 是「穿透積木內部」的直線距離，螞蟻無法穿透實心積木。",
                  B: "正確，√72 ＝ 6√2 公分。",
                  C: "這是把最長兩邊 4、6 合併的較長展開路徑 √104。",
                  D: "展開邊長組合計算錯誤。"
                }
              }
            },
            {
              id: "jh9-2-u3-q5",
              unitId: "jh9-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 高中先修",
              stem: "[超綱延伸] 一只內部長 6 公分、寬 8 公分、高 24 公分的長方體收納盒，若要將一根極細筆直的金屬探針完全放進盒內並蓋上盒蓋，這根探針最長可為幾公分？",
              options: [
                { label: "A", text: "24 公分" },
                { label: "B", text: "26 公分" },
                { label: "C", text: "28 公分" },
                { label: "D", text: "√692 公分" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "盒內可容納的最長直線段為長方體空間體對角線。",
                  "底面對角線 ＝ √(6² ＋ 8²) ＝ 10 公分。",
                  "體對角線長 ＝ √(10² ＋ 24²) ＝ √(100 ＋ 576) ＝ √676 ＝ 26 公分。"
                ],
                conceptBasis: "長方體內部體對角線公式 √(a² ＋ b² ＋ c²)。",
                formula: "d ＝ √(6² ＋ 8² ＋ 24²) ＝ √676 ＝ 26",
                optionAnalysis: {
                  A: "24 公分僅為鉛直高度，斜放可更長。",
                  B: "正確，(5, 12, 13) 兩倍即 (10, 24, 26)。",
                  C: "估算過大，28² ＝ 784 ＞ 676。",
                  D: "誤將表面展開或錯誤平方和相加。"
                }
              }
            },
            {
              id: "jh9-2-u3-q6",
              unitId: "jh9-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "A++ 拔尖整合",
              stem: "[超綱延伸] 空間中點 P 位於水平地面 E 上方，PA 垂直地面於 A 點且 PA ＝ 6 公尺。地面上有一條筆直跑道 L，已知 A 到跑道 L 的垂直距離 AB ＝ 8 公尺，且跑道 L 上另有一點 C 滿足 BC ＝ 24 公尺。依據三垂線定理，空間距離 PC 為幾公尺？",
              options: [
                { label: "A", text: "10 公尺" },
                { label: "B", text: "24 公尺" },
                { label: "C", text: "26 公尺" },
                { label: "D", text: "32 公尺" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "因 PA ⊥ 地面 E 且 AB ⊥ L，依三垂線定理可知斜線 PB ⊥ L（∠PBC ＝ 90°）。",
                  "先在直角 △PAB 中求 PB ＝ √(6² ＋ 8²) ＝ 10 公尺。",
                  "再在直角 △PBC 中求 PC ＝ √(PB² ＋ BC²) ＝ √(10² ＋ 24²) ＝ √676 ＝ 26 公尺。"
                ],
                conceptBasis: "三垂線定理將立體距離分解為兩次平面畢氏定理。",
                formula: "PB ＝ 10 ⇒ PC ＝ √(10² ＋ 24²) ＝ 26",
                optionAnalysis: {
                  A: "10 公尺只是 PB 長度，尚未算到點 C。",
                  B: "24 公尺只是地面段 BC 的長度。",
                  C: "正確，兩次畢氏定理得 26 公尺。",
                  D: "誤將 8 ＋ 24 直接相加。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
