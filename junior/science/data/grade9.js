/* 國中理化九年級（九上＋九下・108 課綱與會考總複習）完整講義與題庫資料 */
window.JH_SCIENCE_DATA_G9 = {
  gradeId: "jh9",
  gradeLabel: "九年級理化",
  semesters: [
    /* ==================== 九上 ==================== */
    {
      semesterId: "jh9-1",
      semesterLabel: "九上",
      bookTitle: "國中理化九上：直線運動、牛頓定律與功與能",
      units: [
        /* ==================== Unit 1: jh9-1-u1 (Ch1) ==================== */
        {
          id: "jh9-1-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-1",
          semesterLabel: "九上",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch1",
          title: "直線運動與 x-t／v-t 圖形",
          subtitle: "路徑長與位移、速率與速度、等加速度運動、自由落體與圖形面積判讀",
          examTags: ["路徑長與位移", "x-t斜率", "v-t面積", "等加速度", "自由落體", "紙帶打點"],
          summary:
            "本單元建立物體直線運動的量化描述：嚴格區分「純量（路徑長、速率）」與「向量（位移、速度、加速度）」，並以 x-t 圖斜率判讀速度、v-t 圖斜率判讀加速度、v-t 圖面積求位移；進一步分析紙帶打點與自由落體運動，並銜接高中等加速三大運動學公式。",
          seniorBridge: {
            title: "銜接高中物理：等加速度公式、斜拋與微積分圖形面積",
            desc: "將國中 v-t 圖梯形面積與斜率推導正式化為等加速三大公式（v ＝ v₀ ＋ at、Δx ＝ v₀t ＋ ½at²、v² ＝ v₀² ＋ 2aΔx），並延伸至二維平面拋體運動。",
            href: "../../physics/index.html"
          },
          lessons: {
            basic: {
              focus: "區分路徑長與位移、平均速率與平均速度，並看懂 x-t 圖的靜止、等速與折返。",
              quickCheck: "某人沿操場 400 公尺跑道跑完一整圈回到原點，共花 80 秒，請問平均速率與平均速度各為多少？",
              keyPoints: [
                {
                  heading: "路徑長與位移、平均速率與平均速度",
                  content:
                    "「路徑長（s）」是物體實際移動軌跡的總長度，恆為正值且無方向性（純量）；「位移（Δx ＝ x₂ − x₁）」則是起點指向終點的直線有向線段，具方向性（向量）。因此平均速率 ＝ 路徑長 ÷ 時間，平均速度 ＝ 位移 ÷ 時間。只要物體中途有折返，路徑長必大於位移量值；若回到出發點，位移與平均速度皆為 0，但路徑長與平均速率不為 0。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mi>x</mi><mo>=</mo><msub><mi>x</mi><mn>2</mn></msub><mo>−</mo><msub><mi>x</mi><mn>1</mn></msub><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mover><mi>v</mi><mo>‾</mo></mover><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>x</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mtext>平均速率</mtext><mo>=</mo><mfrac><mtext>路徑長</mtext><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "折返運動中路徑長（總軌跡）與位移（起點→終點）之差異",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="路徑長與位移比較示意圖">
  <defs>
    <marker id="jhs9-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs9-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">直線折返運動：路徑長 vs. 位移</text>
  <line x1="40" y1="150" x2="440" y2="150" stroke="#334155" stroke-width="2"/>
  <line x1="80" y1="144" x2="80" y2="156" stroke="#334155" stroke-width="2"/>
  <line x1="200" y1="144" x2="200" y2="156" stroke="#334155" stroke-width="2"/>
  <line x1="320" y1="144" x2="320" y2="156" stroke="#334155" stroke-width="2"/>
  <line x1="400" y1="144" x2="400" y2="156" stroke="#334155" stroke-width="2"/>
  <path d="M80,120 L400,120 L400,98 L200,98" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u1-m1)"/>
  <line x1="80" y1="186" x2="196" y2="186" stroke="#dc2626" stroke-width="3" marker-end="url(#jhs9-u1-m2)"/>
  <circle cx="80" cy="150" r="4.5" fill="#16a34a"/>
  <circle cx="200" cy="150" r="4.5" fill="#dc2626"/>
  <circle cx="400" cy="150" r="4" fill="#2563eb"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="80" y="172" font-weight="700" fill="#15803d">起點 0 m</text>
    <text x="200" y="172" font-weight="700" fill="#dc2626">終點 +3 m</text>
    <text x="320" y="172" fill="#475569">+6 m</text>
    <text x="400" y="172" font-weight="700" fill="#2563eb">折返 +8 m</text>
    <text x="240" y="84" font-weight="700" fill="#1d4ed8">路徑長 s ＝ 8 ＋ 5 ＝ 13 m（無方向）</text>
    <text x="140" y="206" font-weight="700" fill="#dc2626">位移 Δx ＝ +3 m</text>
    <text x="330" y="230" font-size="11" fill="#475569">折返時：路徑長 ＞ 位移量值</text>
  </g>
</svg>`
                },
                {
                  heading: "位置－時間（x-t）圖形與斜率判讀",
                  content:
                    "在 x-t 圖中，橫軸為時間 t、縱軸為位置 x，圖形的「傾斜程度（斜率 Δx/Δt）」即代表速度。水平線表示位置不變（靜止，v ＝ 0）；向右上的斜直線代表向正方向等速度運動；向右下的斜直線代表向負方向等速度運動；斜線越陡，速率越快。若圖形呈現彎曲的曲線，則速度隨時間改變，屬於加速度運動；兩線交點代表兩物體在該時刻「相遇（位置相同）」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>x-t 圖斜率</mtext><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>x</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mi>v</mi><mspace width="0.8em"/><mo>(</mo><mtext>正斜率向正、負斜率折返、水平靜止</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "x-t 圖三種典型線段：等速前進、靜止不動與折返運動",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="位置時間x-t圖形判讀示意圖">
  <defs>
    <marker id="jhs9-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">x-t 圖形斜率與運動狀態判讀</text>
  <line x1="60" y1="215" x2="430" y2="215" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u1-m3)"/>
  <line x1="60" y1="215" x2="60" y2="48" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u1-m3)"/>
  <polyline points="60,215 170,85 280,85 380,175" fill="none" stroke="#2563eb" stroke-width="3"/>
  <line x1="170" y1="85" x2="170" y2="215" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <line x1="280" y1="85" x2="280" y2="215" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <line x1="380" y1="175" x2="380" y2="215" stroke="#94a3b8" stroke-dasharray="4 4"/>
  <circle cx="170" cy="85" r="4" fill="#1d4ed8"/>
  <circle cx="280" cy="85" r="4" fill="#0f766e"/>
  <circle cx="380" cy="175" r="4" fill="#dc2626"/>
  <g class="svg-anno" font-size="11.5">
    <text x="52" y="54" text-anchor="end" font-weight="700" fill="#0f172a">x (m)</text>
    <text x="436" y="219" text-anchor="start" font-weight="700" fill="#0f172a">t (s)</text>
    <text x="115" y="138" text-anchor="middle" font-weight="700" fill="#1d4ed8">正向等速</text>
    <text x="115" y="155" text-anchor="middle" font-size="10.5" fill="#475569">斜率 ＞ 0</text>
    <text x="225" y="72" text-anchor="middle" font-weight="700" fill="#0f766e">靜止 (v ＝ 0)</text>
    <text x="348" y="118" text-anchor="middle" font-weight="700" fill="#dc2626">負向折返</text>
    <text x="348" y="135" text-anchor="middle" font-size="10.5" fill="#475569">斜率 ＜ 0</text>
    <text x="170" y="234" text-anchor="middle" fill="#475569">t₁</text>
    <text x="280" y="234" text-anchor="middle" fill="#475569">t₂</text>
    <text x="380" y="234" text-anchor="middle" fill="#475569">t₃</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "運用 v-t 圖斜率求加速度、面積求位移，並分析紙帶打點與自由落體運動。",
              quickCheck: "物體以初速 10 m/s 煞車，4 秒後停止，在 v-t 圖上所圍三角形面積為多少公尺？加速度為多少？",
              keyPoints: [
                {
                  heading: "速度－時間（v-t）圖斜率與面積求位移",
                  content:
                    "在 v-t 圖中，縱軸為速度 v、橫軸為時間 t。圖形斜率 Δv/Δt 即代表加速度 a；曲線與時間軸之間所圍的「面積」則代表位移 Δx（位於時間軸上方為正向位移，下方為負向位移）。若求總位移，須將上方正面積與下方負面積代數相加；若求總路徑長，則須將上下兩塊面積的絕對值直接相加。圖線穿過 t 軸（v ＝ 0）的時刻即為物體折返點。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>v</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><msub><mi>v</mi><mn>2</mn></msub><mo>−</mo><msub><mi>v</mi><mn>1</mn></msub></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>Δ</mi><mi>x</mi><mo>=</mo><mtext>v-t 圖面積</mtext></mrow></math>',
                  svgCaption: "v-t 圖斜率即加速度，與時間軸所圍正負面積分別代表正向與負向位移",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="速度時間v-t圖斜率與正負面積圖">
  <defs>
    <marker id="jhs9-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">v-t 圖：斜率＝加速度，面積＝位移</text>
  <polygon points="70,150 70,76 280,150" fill="#dbeafe" opacity="0.85"/>
  <polygon points="280,150 385,150 385,187" fill="#fee2e2" opacity="0.85"/>
  <line x1="70" y1="150" x2="430" y2="150" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u1-m4)"/>
  <line x1="70" y1="226" x2="70" y2="48" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u1-m4)"/>
  <line x1="70" y1="76" x2="385" y2="187" stroke="#1d4ed8" stroke-width="3"/>
  <circle cx="280" cy="150" r="4.5" fill="#dc2626"/>
  <g class="svg-anno" font-size="11.5">
    <text x="62" y="54" text-anchor="end" font-weight="700" fill="#0f172a">v (m/s)</text>
    <text x="436" y="154" text-anchor="start" font-weight="700" fill="#0f172a">t (s)</text>
    <text x="148" y="128" text-anchor="middle" font-weight="700" fill="#1e40af">正向位移 ＋A₁</text>
    <text x="348" y="168" text-anchor="middle" font-weight="700" fill="#b91c1c">負向 −A₂</text>
    <text x="280" y="134" text-anchor="middle" font-weight="700" fill="#dc2626">折返點 (v ＝ 0)</text>
    <text x="240" y="238" text-anchor="middle" font-size="11" fill="#334155">位移 ＝ A₁ − A₂　｜　路徑長 ＝ A₁ ＋ A₂</text>
  </g>
</svg>`
                },
                {
                  heading: "打點計時器紙帶分析與自由落體運動",
                  content:
                    "打點計時器以固定時間間隔 Δt（例如每 0.1 秒或 1/60 秒）在紙帶上打點。若相鄰兩點間距逐漸變大且「相鄰間距的差值（Δs）」為定值，即為等加速度運動，且滿足 Δs ＝ a(Δt)²。自由落體是忽略空氣阻力、由靜止釋放的等加速直線運動，地表重力加速度 g ≈ 9.8 m/s²（常取 10 m/s²），任何質量的物體在同一高度同時由靜止落下必同時著地。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mi>s</mi><mo>=</mo><mi>a</mi><msup><mrow><mo>(</mo><mi>Δ</mi><mi>t</mi><mo>)</mo></mrow><mn>2</mn></msup><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>v</mi><mo>=</mo><mi>g</mi><mi>t</mi><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>h</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>g</mi><msup><mi>t</mi><mn>2</mn></msup></mrow></math>',
                  svgCaption: "等加速打點紙帶間距等差遞增，每段差值 Δs ＝ a(Δt)²",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="打點計時器紙帶間距與等加速度分析圖">
  <defs>
    <linearGradient id="jhs9-u1-m5" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#fefce8"/>
      <stop offset="100%" stop-color="#fef3c7"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">等加速度打點紙帶分析（固定間隔 Δt）</text>
  <rect x="34" y="88" width="412" height="44" rx="4" fill="url(#jhs9-u1-m5)" stroke="#d97706" stroke-width="1.8"/>
  <circle cx="58" cy="110" r="4" fill="#0f172a"/>
  <circle cx="94" cy="110" r="4" fill="#0f172a"/>
  <circle cx="154" cy="110" r="4" fill="#0f172a"/>
  <circle cx="238" cy="110" r="4" fill="#0f172a"/>
  <circle cx="346" cy="110" r="4" fill="#0f172a"/>
  <line x1="58" y1="142" x2="94" y2="142" stroke="#2563eb" stroke-width="2"/>
  <line x1="94" y1="158" x2="154" y2="158" stroke="#0d9488" stroke-width="2"/>
  <line x1="154" y1="174" x2="238" y2="174" stroke="#7c3aed" stroke-width="2"/>
  <line x1="238" y1="190" x2="346" y2="190" stroke="#dc2626" stroke-width="2"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="76" y="76" font-weight="700" fill="#1e40af">d₁ ＝ 2 cm</text>
    <text x="124" y="152" font-weight="700" fill="#0f766e">d₂ ＝ 4 cm</text>
    <text x="196" y="168" font-weight="700" fill="#6d28d9">d₃ ＝ 6 cm</text>
    <text x="292" y="184" font-weight="700" fill="#b91c1c">d₄ ＝ 8 cm</text>
    <text x="240" y="218" font-weight="700" fill="#0f172a">相鄰段差 Δd ＝ 2 cm 為定值 ⇒ 等加速度 a ＝ Δd / (Δt)²</text>
    <text x="240" y="238" font-size="11" fill="#475569">自由落體各秒內位移比：1：3：5：7（由靜止開始）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "精熟等加速三大運動學公式與追及相遇、鉛直上拋對稱性 [超綱延伸]。",
              quickCheck: "[超綱延伸] 若車輛煞車減速度固定，車速變為原來的 2 倍時，最短煞車距離會變為原來的幾倍？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 等加速度三大公式與無時間公式推導",
                  content:
                    "由 v-t 圖梯形面積與斜率可導出高中核心三大公式：(1) 末速公式 v ＝ v₀ ＋ at；(2) 位移公式 Δx ＝ v₀t ＋ ½at²；(3) 消去時間 t 得無時間公式 v² ＝ v₀² ＋ 2aΔx。在會考拔尖與煞車距離題中，第三式極具威力：當車輛減速至靜止（v ＝ 0）且減速度 a 固定時，煞車距離 Δx ＝ v₀²/(2|a|)，與初速的「平方」成正比，故車速加倍，煞車距離增為 4 倍。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>v</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mo>+</mo><mi>a</mi><mi>t</mi><mspace width="0.7em"/><mo>,</mo><mspace width="0.7em"/><mi>Δ</mi><mi>x</mi><mo>=</mo><msub><mi>v</mi><mn>0</mn></msub><mi>t</mi><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>a</mi><msup><mi>t</mi><mn>2</mn></msup><mspace width="0.7em"/><mo>,</mo><mspace width="0.7em"/><msup><mi>v</mi><mn>2</mn></msup><mo>=</mo><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mo>+</mo><mn>2</mn><mi>a</mi><mi>Δ</mi><mi>x</mi></mrow></math>',
                  svgCaption: "由 v-t 圖梯形分解為矩形 v₀t 與三角形 ½at² 導出位移公式",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等加速度三大公式v-t圖梯形推導圖">
  <defs>
    <marker id="jhs9-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 等加速位移公式的 v-t 圖幾何推導</text>
  <rect x="80" y="136" width="240" height="74" fill="#dbeafe"/>
  <polygon points="80,136 320,136 320,66" fill="#fef3c7"/>
  <line x1="80" y1="210" x2="410" y2="210" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u1-m6)"/>
  <line x1="80" y1="210" x2="80" y2="48" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u1-m6)"/>
  <line x1="80" y1="136" x2="320" y2="66" stroke="#1d4ed8" stroke-width="3"/>
  <line x1="80" y1="136" x2="320" y2="136" stroke="#64748b" stroke-dasharray="4 4"/>
  <line x1="320" y1="66" x2="320" y2="210" stroke="#64748b" stroke-dasharray="4 4"/>
  <g class="svg-anno" font-size="11.5">
    <text x="72" y="140" text-anchor="end" font-weight="700" fill="#1e40af">v₀</text>
    <text x="72" y="70" text-anchor="end" font-weight="700" fill="#b45309">v ＝ v₀＋at</text>
    <text x="320" y="228" text-anchor="middle" font-weight="700" fill="#0f172a">t</text>
    <text x="200" y="178" text-anchor="middle" font-weight="700" fill="#1e40af">矩形面積 ＝ v₀t</text>
    <text x="246" y="116" text-anchor="middle" font-weight="700" fill="#b45309">三角形 ＝ ½(at)t ＝ ½at²</text>
    <text x="396" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">v²＝v₀²＋2aΔx</text>
    <text x="396" y="124" text-anchor="middle" font-size="10.5" fill="#475569">煞車距離 ∝ v₀²</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 鉛直上拋的對稱性與兩車追及臨界",
                  content:
                    "鉛直上拋全程加速度皆為「向下 g」（包含最高點瞬間速度 v ＝ 0，但加速度仍為 g 向下，絕非 0！）。上升至最高點時間 t上 ＝ v₀/g，最大高度 H ＝ v₀²/(2g)，且上升與下降過程完全時間對稱（同高度速率相等、方向相反）。而在兩車追及問題中，當「後車速度降至與前車相等（v後 ＝ v前）」的瞬間，兩車距離達到極值（最近或最遠），是判斷會不會撞上的關鍵臨界點。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>t</mi><mtext>上</mtext></msub><mo>=</mo><mfrac><msub><mi>v</mi><mn>0</mn></msub><mi>g</mi></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>H</mi><mo>=</mo><mfrac><msubsup><mi>v</mi><mn>0</mn><mn>2</mn></msubsup><mrow><mn>2</mn><mi>g</mi></mrow></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mtext>追及最近距離發生於</mtext><mspace width="0.3em"/><msub><mi>v</mi><mtext>後</mtext></msub><mo>=</mo><msub><mi>v</mi><mtext>前</mtext></msub></mrow></math>',
                  svgCaption: "鉛直上拋速度對稱性：最高點 v ＝ 0，但加速度恆為 g 向下",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鉛直上拋對稱性與最高點加速度示意圖">
  <defs>
    <marker id="jhs9-u1-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs9-u1-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 鉛直上拋對稱性與加速度方向</text>
  <line x1="60" y1="220" x2="420" y2="220" stroke="#334155" stroke-width="2"/>
  <path d="M130,214 Q240,32 350,214" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="130" cy="210" r="6" fill="#2563eb"/>
  <circle cx="240" cy="76" r="6" fill="#dc2626"/>
  <circle cx="350" cy="210" r="6" fill="#0f766e"/>
  <line x1="130" y1="202" x2="130" y2="152" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u1-m8)"/>
  <line x1="240" y1="84" x2="240" y2="130" stroke="#dc2626" stroke-width="2.5" marker-end="url(#jhs9-u1-m7)"/>
  <line x1="350" y1="158" x2="350" y2="200" stroke="#0f766e" stroke-width="2.5" marker-end="url(#jhs9-u1-m8)"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="240" y="58" font-weight="700" fill="#dc2626">最高點：v ＝ 0，但 a ＝ g 向下！</text>
    <text x="240" y="146" font-weight="700" fill="#dc2626">g 恆向下</text>
    <text x="102" y="176" font-weight="700" fill="#1d4ed8">＋v₀</text>
    <text x="380" y="176" font-weight="700" fill="#0f766e">−v₀</text>
    <text x="240" y="242" font-size="11" fill="#334155">總滯空時間 T ＝ 2v₀ / g　｜　最大高度 H ＝ v₀² / (2g)</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "「加速度為負」不等於「一定在減速」！",
              subtitle: "會考運動學觀念題頭號陷阱",
              headers: ["速度 v 方向", "加速度 a 方向", "運動快慢變化"],
              rows: [
                ["v ＞ 0（向正）", "a ＞ 0（向正）", "同向 → 越跑越快（加速）"],
                ["v ＞ 0（向正）", "a ＜ 0（向負）", "反向 → 越跑越慢（減速）"],
                ["v ＜ 0（向負）", "a ＜ 0（向負）", "同向 → 向負方向越跑越快（加速！）"]
              ],
              tip: "口訣：「v 與 a 同號就加速、異號就減速」，負號只代表方向，不必然代表變慢！"
            },
            {
              title: "x-t 圖與 v-t 圖的圖形意義完全不同",
              subtitle: "看到水平線或斜直線前，先盯緊縱軸座標！",
              headers: ["圖形特徵", "在 x-t 圖中的意義", "在 v-t 圖中的意義"],
              rows: [
                ["水平線（斜率 ＝ 0）", "靜止不動（v ＝ 0）", "等速度運動（a ＝ 0，持續在移動！）"],
                ["斜直線", "等速度運動", "等加速度運動"],
                ["兩線交點", "兩物體相遇（位置相同）", "兩物體該瞬間速度相同（未必相遇！）"]
              ],
              tip: "看到運動圖表第一動作：立刻圈出縱軸是 x 還是 v，再決定看斜率還是面積。"
            }
          ],
          questions: [
            {
              id: "jh9-1-u1-q1",
              unitId: "jh9-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "小安沿直線道路先向東走 60 公尺，隨即折返向西走 20 公尺，全程共花 20 秒。請問小安此趟運動的平均速率與平均速度量值分別為何？",
              options: [
                { label: "A", text: "平均速率 4 m/s、平均速度量值 2 m/s" },
                { label: "B", text: "平均速率 2 m/s、平均速度量值 4 m/s" },
                { label: "C", text: "平均速率 4 m/s、平均速度量值 4 m/s" },
                { label: "D", text: "平均速率 3 m/s、平均速度量值 1 m/s" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "路徑長 ＝ 60 ＋ 20 ＝ 80 公尺，故平均速率 ＝ 80 ÷ 20 ＝ 4 m/s。",
                  "位移 ＝ ＋60 − 20 ＝ ＋40 公尺（向東），故平均速度量值 ＝ 40 ÷ 20 ＝ 2 m/s。"
                ],
                conceptBasis: "平均速率 ＝ 路徑長 ÷ 時間；平均速度 ＝ 位移 ÷ 時間。",
                formula: "80 / 20 ＝ 4 m/s；40 / 20 ＝ 2 m/s",
                optionAnalysis: {
                  A: "正確！路徑長 80 m、位移 40 m，分別除以 20 s 得 4 m/s 與 2 m/s。",
                  B: "將平均速率與平均速度的定義顛倒。",
                  C: "誤以為有折返時路徑長仍等於位移。",
                  D: "加減位移與路徑長計算錯誤。"
                }
              }
            },
            {
              id: "jh9-1-u1-q2",
              unitId: "jh9-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "若某物體的位置－時間（x-t）關係圖呈現一條平行於時間軸的水平直線（x ＝ 12 m），則該物體的運動狀態為何？",
              options: [
                { label: "A", text: "以 12 m/s 等速度前進" },
                { label: "B", text: "以 12 m/s² 等加速度前進" },
                { label: "C", text: "靜止在 x ＝ 12 m 處" },
                { label: "D", text: "由原點等速折返" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "x-t 圖的縱軸代表位置，水平線代表隨時間經過位置始終維持在 x ＝ 12 m。",
                  "位置不變即位移為 0，故物體處於靜止狀態（v ＝ 0）。"
                ],
                conceptBasis: "x-t 圖的水平線代表靜止，斜率為 0。",
                formula: "Δx ＝ 0 ⇒ v ＝ 0",
                optionAnalysis: {
                  A: "將 x-t 圖誤看成 v-t 圖。",
                  B: "誤將位置數值當作加速度。",
                  C: "正確！位置恆為 12 m 即靜止。",
                  D: "折返在 x-t 圖中應為斜率變號的折線。"
                }
              }
            },
            {
              id: "jh9-1-u1-q3",
              unitId: "jh9-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "一輛汽車以 20 m/s 向東行駛，見前方紅燈後開始等減速煞車，經過 5 秒後完全停止。請問汽車煞車過程中的加速度方向與煞車位移各為何？",
              options: [
                { label: "A", text: "向東 4 m/s²，位移 100 m" },
                { label: "B", text: "向西 4 m/s²，位移 50 m" },
                { label: "C", text: "向西 4 m/s²，位移 100 m" },
                { label: "D", text: "向東 5 m/s²，位移 50 m" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "加速度 a ＝ (v₂ − v₁) / Δt ＝ (0 − 20) / 5 ＝ −4 m/s²，負號代表向西。",
                  "v-t 圖為底 5 s、高 20 m/s 的直角三角形，煞車位移 ＝ ½ × 5 × 20 ＝ 50 m。"
                ],
                conceptBasis: "減速時加速度與速度反向；等加速位移等於 v-t 圖三角形面積。",
                formula: "a ＝ −4 m/s²；Δx ＝ ½ × 20 × 5 ＝ 50 m",
                optionAnalysis: {
                  A: "加速度方向判斷錯誤，且忘記三角形面積要乘以 ½。",
                  B: "正確！向西 4 m/s²，位移 50 m。",
                  C: "位移忘記乘以 ½（誤算成矩形面積 20 × 5 ＝ 100 m）。",
                  D: "加速度與方向皆計算錯誤。"
                }
              }
            },
            {
              id: "jh9-1-u1-q4",
              unitId: "jh9-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考實驗題",
              stem: "利用頻率為 10 Hz（每 0.1 秒打一點）的打點計時器記錄滑車沿斜面滑下的紙帶，測得連續相鄰兩點間距依序為 2 cm、5 cm、8 cm、11 cm。則該滑車的加速度量值為多少 m/s²？",
              options: [
                { label: "A", text: "0.3 m/s²" },
                { label: "B", text: "3.0 m/s²" },
                { label: "C", text: "30 m/s²" },
                { label: "D", text: "300 m/s²" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "相鄰間距差 Δd ＝ 5 − 2 ＝ 3 cm ＝ 0.03 m，時間間隔 Δt ＝ 0.1 s。",
                  "代入等加速紙帶公式 Δd ＝ a(Δt)² ⇒ a ＝ 0.03 / (0.1)² ＝ 0.03 / 0.01 ＝ 3.0 m/s²。"
                ],
                conceptBasis: "紙帶相鄰等時距位移差 Δd ＝ a(Δt)²，注意公分換算為公尺。",
                formula: "a ＝ 0.03 / 0.01 ＝ 3.0 m/s²",
                optionAnalysis: {
                  A: "少除以一個 Δt，算成 0.03 / 0.1 ＝ 0.3。",
                  B: "正確！0.03 ÷ 0.01 ＝ 3.0 m/s²。",
                  C: "單位換算少除 10。",
                  D: "未將公分換算成公尺，直接算成 300 cm/s² 當作 m/s²。"
                }
              }
            },
            {
              id: "jh9-1-u1-q5",
              unitId: "jh9-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・煞車公式",
              stem: "[超綱延伸] 某車在乾燥柏油路上最大減速度固定為 5 m/s²。當車速為 10 m/s 時，最短煞車距離為 10 公尺；若車速提高至 30 m/s（為原來的 3 倍），其最短煞車距離將變為多少公尺？",
              options: [
                { label: "A", text: "30 公尺" },
                { label: "B", text: "60 公尺" },
                { label: "C", text: "90 公尺" },
                { label: "D", text: "120 公尺" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "由等加速無時間公式 v² ＝ v₀² ＋ 2aΔx，停下時 v ＝ 0，故 Δx ＝ v₀² / (2|a|)。",
                  "代入 v₀ ＝ 30 m/s、|a| ＝ 5 m/s²：Δx ＝ 30² / (2 × 5) ＝ 900 / 10 ＝ 90 公尺（亦即原來的 3² ＝ 9 倍）。"
                ],
                conceptBasis: "固定減速度煞車距離與初速平方成正比（Δx ∝ v₀²）。",
                formula: "Δx ＝ 30² / (2 × 5) ＝ 90 m",
                optionAnalysis: {
                  A: "誤以為煞車距離與車速成一次正比（10 × 3 ＝ 30）。",
                  B: "係數漏除或誤算為 6 倍。",
                  C: "正確！速度 3 倍 → 煞車距離 9 倍 ＝ 90 公尺。",
                  D: "公式代入錯誤。"
                }
              }
            },
            {
              id: "jh9-1-u1-q6",
              unitId: "jh9-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・鉛直上拋",
              stem: "[超綱延伸] 將一小球由地面以初速 20 m/s 鉛直向上拋出（忽略空氣阻力，取 g ＝ 10 m/s²）。關於小球到達最高點瞬間的狀態與最大高度，下列敘述何者正確？",
              options: [
                { label: "A", text: "最高點速度為 0、加速度為 0，最大高度 20 公尺" },
                { label: "B", text: "最高點速度為 0、加速度為 10 m/s² 向下，最大高度 20 公尺" },
                { label: "C", text: "最高點速度為 0、加速度為 10 m/s² 向下，最大高度 40 公尺" },
                { label: "D", text: "最高點速度為 10 m/s、加速度為 10 m/s² 向下，最大高度 20 公尺" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "全程只受重力，故最高點瞬間速度雖為 0，但加速度仍恆為 g ＝ 10 m/s² 向下。",
                  "上升時間 t ＝ v₀/g ＝ 20/10 ＝ 2 秒；最大高度 H ＝ v₀²/(2g) ＝ 400/20 ＝ 20 公尺。"
                ],
                conceptBasis: "鉛直上拋最高點 v ＝ 0、a ＝ g 向下，H ＝ v₀²/(2g)。",
                formula: "H ＝ 20² / (2 × 10) ＝ 20 m",
                optionAnalysis: {
                  A: "經典迷思！誤以為最高點速度為 0 時加速度也是 0。",
                  B: "正確！v ＝ 0、a ＝ 10 m/s² 向下，H ＝ 20 公尺。",
                  C: "計算高度時忘記除以 2（誤算成 v₀t ＝ 40 公尺）。",
                  D: "最高點瞬間速度必為 0，否則仍會繼續上升。"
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
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch2",
          title: "牛頓三大運動定律與圓周萬有引力",
          subtitle: "慣性定律、F ＝ ma 實驗分析、作用力與反作用力、向心力與萬有引力",
          examTags: ["慣性定律", "F＝ma", "作用反作用", "力平衡辨析", "等速圓周", "萬有引力"],
          summary:
            "本單元以牛頓三大運動定律為力學骨幹：第一定律闡明慣性與合力為零之運動狀態，第二定律建立合力、質量與加速度的定量關係 F ＝ ma，第三定律區分「作用力與反作用力」和「兩力平衡」；並延伸至等速率圓周運動的向心力與萬有引力，銜接高中連接體系統分析。",
          seniorBridge: {
            title: "銜接高中物理：牛頓力學系統連接體、斜面分解與衛星軌道",
            desc: "將國中水平單一物體的 F ＝ ma 升級為多物體連接體（內外力分析）、斜面重力正交分解與萬有引力提供向心力的衛星軌道計算。",
            href: "../../physics/index.html"
          },
          lessons: {
            basic: {
              focus: "理解牛頓第一運動定律（慣性）與第三運動定律（作用力與反作用力）的生活實例。",
              quickCheck: "公車緊急煞車時乘客為何會向前傾？這與哪一條牛頓運動定律有關？",
              keyPoints: [
                {
                  heading: "牛頓第一運動定律：慣性與合力為零",
                  content:
                    "當物體不受外力或所受「合力為零（F合 ＝ 0）」時，靜者恆靜，動者恆沿直線作等速度運動。物體維持原有運動狀態的特性稱為「慣性」，慣性大小只與物體的「質量」有關（質量越大，慣性越大，越難改變運動狀態），與速度無關。生活實例：拍打棉被除灰、公車起動人後仰、急煞人前傾、抽桌布餐具留原位。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>∑</mo><mi>F</mi><mo>=</mo><mn>0</mn><mo>⇔</mo><mi>a</mi><mo>=</mo><mn>0</mn><mspace width="0.6em"/><mo>(</mo><mtext>靜止或等速度直線運動</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "伽利略理想斜面與公車煞車慣性示意：無阻力時維持等速運動",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="牛頓第一定律慣性與伽利略理想斜面圖">
  <defs>
    <marker id="jhs9-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">牛頓第一定律：伽利略理想斜面推論</text>
  <polyline points="55,70 145,175 425,175" fill="none" stroke="#334155" stroke-width="2.5"/>
  <line x1="145" y1="175" x2="275" y2="70" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="145" y1="175" x2="365" y2="100" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="55" y1="70" x2="390" y2="70" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 4"/>
  <circle cx="72" cy="86" r="8" fill="#2563eb"/>
  <circle cx="290" cy="167" r="8" fill="#0f766e"/>
  <line x1="304" y1="167" x2="375" y2="167" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u2-m1)"/>
  <g class="svg-anno" font-size="11.5">
    <text x="240" y="60" text-anchor="middle" font-weight="700" fill="#dc2626">無摩擦力時，球必欲爬回相同高度 h</text>
    <text x="340" y="155" text-anchor="middle" font-weight="700" fill="#1d4ed8">斜面放平 → 等速直線前進</text>
    <text x="240" y="210" text-anchor="middle" font-weight="700" fill="#0f172a">維持等速度運動「不需要」外力；改變速度才需要外力</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#475569">慣性大小只取決於質量（質量越大，慣性越大）</text>
  </g>
</svg>`
                },
                {
                  heading: "牛頓第三運動定律：作用力與反作用力",
                  content:
                    "當甲物體施力於乙物體時，乙物體必同時施一個「大小相等、方向相反、作用於同一直線上」的反作用力於甲物體（F甲→乙 ＝ −F乙→甲）。作用力與反作用力必同時產生、同時消失，且關鍵特徵是「分別作用在兩個不同物體上」，因此絕對無法互相抵銷！火箭升空、划船向後撥水船前進、溜冰互推皆是典型應用。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mtext>甲→乙</mtext></msub><mo>=</mo><mo>−</mo><msub><mi>F</mi><mtext>乙→甲</mtext></msub><mspace width="0.8em"/><mo>(</mo><mtext>作用於不同物體，絕不抵銷</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "作用力與反作用力（不同受力體）vs. 兩力平衡（同一受力體）對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="作用力與反作用力與兩力平衡比較圖">
  <defs>
    <marker id="jhs9-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs9-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">靜置桌上木塊：兩力平衡 vs. 作用與反作用力</text>
  <rect x="30" y="138" width="180" height="16" fill="#cbd5e1" stroke="#475569"/>
  <rect x="85" y="96" width="70" height="42" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <line x1="120" y1="96" x2="120" y2="58" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u2-m3)"/>
  <line x1="120" y1="138" x2="120" y2="176" stroke="#dc2626" stroke-width="2.5" marker-end="url(#jhs9-u2-m2)"/>
  <rect x="270" y="138" width="180" height="16" fill="#cbd5e1" stroke="#475569"/>
  <rect x="325" y="96" width="70" height="42" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <line x1="350" y1="138" x2="350" y2="90" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u2-m3)"/>
  <line x1="370" y1="138" x2="370" y2="184" stroke="#dc2626" stroke-width="2.5" marker-end="url(#jhs9-u2-m2)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="120" y="50" font-weight="700" fill="#1d4ed8">桌支撐木塊 N</text>
    <text x="120" y="194" font-weight="700" fill="#dc2626">地球吸木塊 W</text>
    <text x="120" y="218" font-weight="700" fill="#0f172a">兩力平衡（皆作用於木塊）</text>
    <text x="120" y="236" fill="#475569">可互相抵銷，使木塊靜止</text>
    <text x="360" y="54" font-weight="700" fill="#1d4ed8">桌撐木塊 vs. 木塊壓桌</text>
    <text x="360" y="218" font-weight="700" fill="#b45309">作用力與反作用力</text>
    <text x="360" y="236" fill="#475569">分別作用於木塊與桌面，不可抵銷</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練牛頓第二定律 F ＝ ma 計算，並掌握等速率圓周運動向心力與萬有引力。",
              quickCheck: "將質量 2 kg 的物體置於光滑水平面，同時受向東 14 N 與向西 6 N 的力作用，其加速度為何？",
              keyPoints: [
                {
                  heading: "牛頓第二運動定律：F ＝ ma 與滑車實驗",
                  content:
                    "物體所受合力 F合 不為零時，必沿合力方向產生加速度 a，其大小與合力成正比、與總質量成反比：F合 ＝ ma。國際單位制中 1 牛頓（1 N）＝ 1 kg·m/s²（使 1 kg 物體產生 1 m/s² 加速度的力）。在滑車砝碼實驗中，常將總質量（滑車＋車上砝碼＋懸掛砝碼）固定，把車上砝碼移至掛鉤增加拉力，測得 a 與 F 成正比（過原點斜直線）；若拉力固定，a 與總質量 m 成反比。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mtext>合</mtext></msub><mo>=</mo><mi>m</mi><mi>a</mi><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mn>1</mn><mspace width="0.2em"/><mtext>N</mtext><mo>=</mo><mn>1</mn><mspace width="0.2em"/><mtext>kg</mtext><mo>·</mo><mtext>m/s</mtext><msup><mrow/><mn>2</mn></msup><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>W</mi><mo>=</mo><mi>m</mi><mi>g</mi></mrow></math>',
                  svgCaption: "牛頓第二定律滑車實驗：合力方向即加速度方向，a 與 F 成正比",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="牛頓第二定律F等於ma滑車實驗示意圖">
  <defs>
    <marker id="jhs9-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs9-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">滑車實驗驗證 F ＝ ma（總質量 m₁ ＋ m₂ 同步加速）</text>
  <rect x="40" y="138" width="290" height="16" fill="#cbd5e1" stroke="#475569"/>
  <rect x="110" y="92" width="90" height="36" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <circle cx="130" cy="133" r="6" fill="#334155"/>
  <circle cx="180" cy="133" r="6" fill="#334155"/>
  <circle cx="336" cy="130" r="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
  <line x1="200" y1="110" x2="336" y2="120" stroke="#334155" stroke-width="2"/>
  <line x1="346" y1="130" x2="346" y2="178" stroke="#334155" stroke-width="2"/>
  <rect x="328" y="178" width="36" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <line x1="155" y1="74" x2="220" y2="74" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u2-m5)"/>
  <line x1="346" y1="212" x2="346" y2="244" stroke="#dc2626" stroke-width="2.5" marker-end="url(#jhs9-u2-m4)"/>
  <g class="svg-anno" font-size="11.5">
    <text x="155" y="114" text-anchor="middle" font-weight="700" fill="#1e3a8a">滑車 m₁</text>
    <text x="188" y="64" text-anchor="middle" font-weight="700" fill="#1d4ed8">加速度 a</text>
    <text x="346" y="198" text-anchor="middle" font-weight="700" fill="#92400e">m₂</text>
    <text x="414" y="232" text-anchor="middle" font-weight="700" fill="#dc2626">拉力 W ＝ m₂g</text>
    <text x="180" y="200" text-anchor="middle" font-weight="700" fill="#0f172a">系統加速度 a ＝ m₂g / (m₁ ＋ m₂)</text>
    <text x="180" y="222" text-anchor="middle" font-size="11" fill="#475569">控制總質量固定：從車上移砝碼至掛鉤！</text>
  </g>
</svg>`
                },
                {
                  heading: "等速率圓周運動的向心力與萬有引力",
                  content:
                    "物體作等速率圓周運動時，速度「大小」不變但「方向」時刻改變，故屬於「變速度運動（有加速度）」，其合力方向恆指向圓心，稱為「向心力」（與切線速度垂直）。若繩子突然斷裂，向心力消失，物體必因慣性沿該點「切線方向」飛出。任意兩質點間皆存在相互吸引的萬有引力，大小與兩質量乘積成正比、與距離平方成反比（F ∝ m₁m₂/r²），行星公轉與人造衛星即靠萬有引力提供向心力。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><mfrac><mrow><mi>G</mi><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub></mrow><msup><mi>r</mi><mn>2</mn></msup></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><msub><mi>F</mi><mtext>向心</mtext></msub><mo>⊥</mo><mi>v</mi><mspace width="0.5em"/><mo>(</mo><mtext>只改方向，不改速率</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "等速率圓周運動：向心力指向圓心、速度沿切線，斷繩即沿切線飛出",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等速率圓周運動向心力與切線速度示意圖">
  <defs>
    <marker id="jhs9-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs9-u2-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">等速率圓周運動：切線速度 v 與向心力 Fc</text>
  <circle cx="170" cy="142" r="72" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="170" cy="142" r="4.5" fill="#0f172a"/>
  <circle cx="170" cy="70" r="7" fill="#2563eb"/>
  <line x1="170" y1="70" x2="245" y2="70" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u2-m6)"/>
  <line x1="170" y1="77" x2="170" y2="128" stroke="#dc2626" stroke-width="2.5" marker-end="url(#jhs9-u2-m7)"/>
  <rect x="282" y="70" width="176" height="148" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11.5">
    <text x="218" y="60" text-anchor="middle" font-weight="700" fill="#1d4ed8">切線速度 v</text>
    <text x="158" y="108" text-anchor="end" font-weight="700" fill="#dc2626">向心力 Fc</text>
    <text x="170" y="160" text-anchor="middle" font-weight="700" fill="#0f172a">圓心 O</text>
    <text x="370" y="96" text-anchor="middle" font-weight="700" fill="#1e3a8a">會考必考三結論</text>
    <text x="370" y="122" text-anchor="middle" font-size="11" fill="#334155">1. Fc 恆指向圓心 (⊥ v)</text>
    <text x="370" y="146" text-anchor="middle" font-size="11" fill="#334155">2. 斷繩時沿切線飛出</text>
    <text x="370" y="170" text-anchor="middle" font-size="11" fill="#334155">3. 萬有引力 F ∝ m₁m₂/r²</text>
    <text x="370" y="196" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">距離變 2 倍 → 引力變 ¼</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "運用整體法與隔離法解連接體張力／推力，並理解向心力定量公式 [超綱延伸]。",
              quickCheck: "[超綱延伸] 光滑平面上 3 kg 與 2 kg 兩木塊緊靠，推力 20 N 推 3 kg 木塊使兩者一起加速，兩木塊間的接觸推力為多少？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 系統整體法與隔離法求內力（推力／張力）",
                  content:
                    "當多個物體以繩連接或彼此緊靠一起運動時，解題黃金兩步驟：(1)「整體法」將所有物體視為單一系統，內力（繩張力 T 或接觸力 N）成對抵銷，直接求共同加速度 a ＝ F外 / m總；(2)「隔離法」單獨圈出受力最單純的物體（通常是最末端那塊），利用 F ＝ ma 求出內力。此法能秒殺所有連接體、堆疊木塊與電梯視重問題。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>a</mi><mo>=</mo><mfrac><msub><mi>F</mi><mtext>外</mtext></msub><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><msub><mi>F</mi><mtext>內</mtext></msub><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mi>a</mi><mo>=</mo><mfrac><msub><mi>m</mi><mn>2</mn></msub><mrow><msub><mi>m</mi><mn>1</mn></msub><mo>+</mo><msub><mi>m</mi><mn>2</mn></msub></mrow></mfrac><msub><mi>F</mi><mtext>外</mtext></msub></mrow></math>',
                  svgCaption: "整體法求系統加速度 a，隔離法單獨分析 m₂ 求接觸內力 N",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="連接體整體法與隔離法受力分析圖">
  <defs>
    <marker id="jhs9-u2-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs9-u2-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 連接體兩步解：整體求 a → 隔離求內力</text>
  <line x1="28" y1="158" x2="232" y2="158" stroke="#334155" stroke-width="2"/>
  <rect x="82" y="102" width="66" height="56" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <rect x="148" y="114" width="52" height="44" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <rect x="74" y="92" width="134" height="72" rx="6" fill="none" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5 4"/>
  <line x1="34" y1="130" x2="78" y2="130" stroke="#dc2626" stroke-width="3" marker-end="url(#jhs9-u2-m8)"/>
  <line x1="274" y1="158" x2="444" y2="158" stroke="#334155" stroke-width="2"/>
  <rect x="344" y="114" width="56" height="44" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <line x1="292" y1="136" x2="340" y2="136" stroke="#0f766e" stroke-width="3" marker-end="url(#jhs9-u2-m9)"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="115" y="134" font-weight="700" fill="#1e3a8a">m₁</text>
    <text x="174" y="140" font-weight="700" fill="#92400e">m₂</text>
    <text x="54" y="118" font-weight="700" fill="#dc2626">F外</text>
    <text x="140" y="78" font-weight="700" fill="#1e40af">步驟1：整體法</text>
    <text x="140" y="192" font-weight="700" fill="#0f172a">a ＝ F外 / (m₁ ＋ m₂)</text>
    <text x="364" y="78" font-weight="700" fill="#0f766e">步驟2：隔離 m₂</text>
    <text x="372" y="140" font-weight="700" fill="#92400e">m₂</text>
    <text x="314" y="124" font-weight="700" fill="#0f766e">內力 N</text>
    <text x="364" y="192" font-weight="700" fill="#0f766e">N ＝ m₂ · a</text>
    <text x="240" y="232" font-size="11" fill="#475569">內力永遠依「後方被推動的質量比例」分配</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 向心力定量公式與地表重力加速度 g",
                  content:
                    "高中進一步量化等速率圓周運動的向心力：Fc ＝ mv²/R（速率越快或半徑越小，所需向心力越大，這也是高速公路彎道設速限與傾斜路面的原因）。結合萬有引力公式 F ＝ GMm/R² ＝ mg，消去物體質量 m 後可得星球表面重力加速度 g ＝ GM/R²，只與星球質量 M 及半徑 R 有關，而與物體自身質量無關！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mi>c</mi></msub><mo>=</mo><mfrac><mrow><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><mi>R</mi></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>g</mi><mo>=</mo><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><msup><mi>R</mi><mn>2</mn></msup></mfrac></mrow></math>',
                  svgCaption: "向心力公式 Fc ＝ mv²/R 與星球表面重力加速度 g ＝ GM/R² 關係",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="向心力定量公式與星球表面重力場示意圖">
  <defs>
    <radialGradient id="jhs9-u2-m10" cx="45%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#93c5fd"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </radialGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 萬有引力提供衛星向心力與地表 g 值</text>
  <circle cx="150" cy="142" r="36" fill="url(#jhs9-u2-m10)" stroke="#1e3a8a" stroke-width="1.8"/>
  <circle cx="150" cy="142" r="82" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"/>
  <circle cx="232" cy="142" r="7" fill="#dc2626"/>
  <line x1="150" y1="142" x2="225" y2="142" stroke="#dc2626" stroke-width="2"/>
  <rect x="272" y="64" width="186" height="162" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="150" y="146" font-weight="700" fill="#ffffff">地球 M</text>
    <text x="192" y="132" font-weight="700" fill="#dc2626">軌道半徑 r</text>
    <text x="232" y="164" font-weight="700" fill="#b91c1c">衛星 m</text>
    <text x="365" y="90" font-weight="700" fill="#166534">引力 ＝ 向心力</text>
    <text x="365" y="116" font-weight="700" fill="#0f172a">GMm / r² ＝ mv² / r</text>
    <text x="365" y="144" font-size="11" fill="#15803d">v ＝ √(GM / r)</text>
    <text x="365" y="170" font-size="11" fill="#334155">軌道越高 (r 大) → 速率越小</text>
    <text x="365" y="198" font-size="11" font-weight="700" fill="#1e40af">地表重力 g ＝ GM / R²</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "「作用力與反作用力」vs.「兩力平衡」辨析",
              subtitle: "會考選擇題每年必考的經典語意陷阱",
              headers: ["比較項目", "作用力與反作用力", "兩力平衡"],
              rows: [
                ["受力物體數目", "兩個不同物體（甲推乙、乙推甲）", "同一個物體（兩個力都作用在甲上）"],
                ["能否互相抵銷", "絕對不能抵銷！", "可以互相抵銷（合力為零）"],
                ["力的性質", "必為同性質的力（如皆為接觸力）", "可為不同性質（如重力與桌面支撐力）"]
              ],
              tip: "秒殺判別法：把力的主詞與受詞對調（A 施於 B ↔ B 施於 A）才是作用與反作用力；兩個力的受詞是同一個物體才是平衡力！"
            },
            {
              title: "「有速度就需要持續施力」與「離心力」迷思",
              subtitle: "破除日常直覺對牛頓力學的誤解",
              headers: ["常見迷思", "物理真相", "正確說法"],
              rows: [
                ["物體向前移動，必有向前的推力", "無摩擦時不需任何推力即可維持等速", "外力用來「改變」速度，而非「維持」速度"],
                ["轉彎甩出是因為受向外的離心力", "轉彎時真實外力只有指向圓心的向心力", "甩出是因為慣性欲沿切線前進，而向心力不足"],
                ["碰撞時大卡車撞小轎車，卡車施力較大", "由第三定律，兩車互撞的作用力完全相等", "小轎車質量小，受同大小力時加速度與變形較劇烈"]
              ],
              tip: "大撞小、以卵擊石、拔河比賽中，雙方互相施加的力永遠大小相等、方向相反！"
            }
          ],
          questions: [
            {
              id: "jh9-1-u2-q1",
              unitId: "jh9-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "一本精裝書靜置於水平書桌上，下列哪一組力互為「作用力與反作用力」？",
              options: [
                { label: "A", text: "書所受的重力，與桌面支撐書的正向力" },
                { label: "B", text: "書壓桌面的力，與桌面支撐書的正向力" },
                { label: "C", text: "書所受的重力，與書壓桌面的力" },
                { label: "D", text: "桌面所受的重力，與地板支撐桌腳的力" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "作用力與反作用力必須是「甲施於乙」與「乙施於甲」，主詞與受詞完全對調。",
                  "「書壓桌面」與「桌面撐書」正好主受詞對調，互為作用力與反作用力。"
                ],
                conceptBasis: "作用力與反作用力分別作用於兩物體，主受詞互換。",
                formula: "F(書→桌) ＝ −F(桌→書)",
                optionAnalysis: {
                  A: "兩力皆作用於「書」上，屬於兩力平衡。",
                  B: "正確！主詞與受詞對調，同為接觸力，互為作用力與反作用力。",
                  C: "兩力方向皆向下，不可能互為反作用力。",
                  D: "兩力皆作用於桌子上，屬於平衡力。"
                }
              }
            },
            {
              id: "jh9-1-u2-q2",
              unitId: "jh9-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "質量 4 公斤的木箱置於光滑水平面上，同時受到向東 22 牛頓與向西 10 牛頓的水平力作用，則木箱的加速度為何？",
              options: [
                { label: "A", text: "向東 3 m/s²" },
                { label: "B", text: "向西 3 m/s²" },
                { label: "C", text: "向東 8 m/s²" },
                { label: "D", text: "向東 12 m/s²" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "先求合力：F合 ＝ 22 − 10 ＝ 12 N（向東）。",
                  "代入 F合 ＝ ma：12 ＝ 4 × a ⇒ a ＝ 3 m/s²（向東）。"
                ],
                conceptBasis: "牛頓第二運動定律 F合 ＝ ma，加速度與合力同向。",
                formula: "a ＝ (22 − 10) / 4 ＝ 3 m/s²",
                optionAnalysis: {
                  A: "正確！合力向東 12 N，除以 4 kg 得向東 3 m/s²。",
                  B: "方向判斷錯誤，向東力大於向西力。",
                  C: "誤將兩反向力相加（(22＋10)/4 ＝ 8）。",
                  D: "忘記除以質量 4 kg，直接把合力當加速度。"
                }
              }
            },
            {
              id: "jh9-1-u2-q3",
              unitId: "jh9-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "兩顆完全相同的鐵球原本相距 d，彼此間的萬有引力為 F。若將其中一顆鐵球換成質量為原來 3 倍的鐵球，並將兩球距離拉遠為原來的 2 倍（2d），則兩球間的萬有引力變為原來的幾倍？",
              options: [
                { label: "A", text: "3/2 倍" },
                { label: "B", text: "3/4 倍" },
                { label: "C", text: "6 倍" },
                { label: "D", text: "12 倍" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "萬有引力定律 F ＝ Gm₁m₂ / r²，與兩質量乘積成正比，與距離平方成反比。",
                  "質量乘積變為 3 × 1 ＝ 3 倍，距離變為 2 倍故 r² 變為 2² ＝ 4 倍。",
                  "因此新引力 F' ＝ (3 / 4) F。"
                ],
                conceptBasis: "萬有引力與距離的「平方」成反比。",
                formula: "F' / F ＝ (3 × 1) / 2² ＝ 3/4",
                optionAnalysis: {
                  A: "忘記將距離倍數平方，誤算成 3/2。",
                  B: "正確！3 / 2² ＝ 3/4 倍。",
                  C: "誤將距離當作正比關係（3 × 2 ＝ 6）。",
                  D: "誤將距離平方當作正比關係（3 × 4 ＝ 12）。"
                }
              }
            },
            {
              id: "jh9-1-u2-q4",
              unitId: "jh9-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考生活素養",
              stem: "小羽用細繩綁著橡皮擦在頭頂上方作水平面等速率圓周運動（俯視為逆時針方向）。當橡皮擦轉到最北端（12 點鐘方向）的瞬間細繩突然斷裂，若忽略空氣阻力，橡皮擦在水平投影上將朝哪個方向飛出？",
              options: [
                { label: "A", text: "正北方（遠離圓心）" },
                { label: "B", text: "正南方（朝向圓心）" },
                { label: "C", text: "正西方（切線方向）" },
                { label: "D", text: "正東方（切線方向）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "俯視逆時針旋轉時，橡皮擦運動到最北端（12 點鐘位置）的瞬間速度方向為向西（切線方向）。",
                  "細繩斷裂後向心力瞬間消失，依牛頓第一慣性定律，橡皮擦將沿斷裂瞬間的切線方向（正西方）飛出。"
                ],
                conceptBasis: "等速率圓周運動斷繩後，物體因慣性沿切線方向飛出。",
                formula: "Fc ＝ 0 ⇒ 維持切線速度方向（正西）",
                optionAnalysis: {
                  A: "誤以為受離心力會沿半徑向外飛出。",
                  B: "斷繩後已無向心力，不會飛向圓心。",
                  C: "正確！逆時針在 12 點鐘位置的切線方向為正西方。",
                  D: "正東方為順時針旋轉在 12 點鐘位置的切線方向。"
                }
              }
            },
            {
              id: "jh9-1-u2-q5",
              unitId: "jh9-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・連接體分析",
              stem: "[超綱延伸] 光滑水平面上有甲（質量 3 kg）、乙（質量 2 kg）兩木塊左右緊靠。今施一向右 25 N 的水平推力於左側甲木塊，使兩木塊一起向右等加速運動，則甲木塊作用於乙木塊的推力大小為多少牛頓？",
              options: [
                { label: "A", text: "5 N" },
                { label: "B", text: "10 N" },
                { label: "C", text: "15 N" },
                { label: "D", text: "25 N" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "整體法：將甲、乙視為總質量 3 ＋ 2 ＝ 5 kg 的系統，加速度 a ＝ 25 ÷ 5 ＝ 5 m/s²。",
                  "隔離法：單獨分析右側乙木塊（2 kg），其水平方向只受甲對乙的推力 N，故 N ＝ m乙 × a ＝ 2 × 5 ＝ 10 N。"
                ],
                conceptBasis: "連接體先用整體法求共同加速度，再用隔離法求接觸內力。",
                formula: "a ＝ 25 / 5 ＝ 5 m/s²；N ＝ 2 × 5 ＝ 10 N",
                optionAnalysis: {
                  A: "將系統加速度數值 5 直接當成推力。",
                  B: "正確！2 kg × 5 m/s² ＝ 10 N。",
                  C: "誤算成作用於甲木塊的淨力（3 × 5 ＝ 15 N）。",
                  D: "誤以為推力未經分配而全部傳遞給乙木塊。"
                }
              }
            },
            {
              id: "jh9-1-u2-q6",
              unitId: "jh9-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・地表重力場",
              stem: "[超綱延伸] 已知某顆系外行星的質量是地球的 2 倍，半徑也是地球的 2 倍。若一個物體在地球表面的重量為 600 N，則將此物體移至該行星表面時，其重量將變為多少牛頓？",
              options: [
                { label: "A", text: "150 N" },
                { label: "B", text: "300 N" },
                { label: "C", text: "600 N" },
                { label: "D", text: "1200 N" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "星球表面重力加速度 g ＝ GM / R²，與星球質量 M 成正比、半徑平方 R² 成反比。",
                  "該行星表面重力加速度 g' / g ＝ 2 / 2² ＝ 2 / 4 ＝ ½。",
                  "物體重量 W' ＝ mg' ＝ ½ × 600 ＝ 300 N。"
                ],
                conceptBasis: "地表重力加速度 g ∝ M / R²，重量 W ＝ mg。",
                formula: "g' / g ＝ 2 / 2² ＝ 0.5 ⇒ W' ＝ 300 N",
                optionAnalysis: {
                  A: "忘記星球質量也變為 2 倍，只算成 ¼。",
                  B: "正確！質量 2 倍、半徑平方 4 倍，故重力變為 ½ ＝ 300 N。",
                  C: "忘記半徑要平方，誤以為 2/2 ＝ 1 倍。",
                  D: "將半徑影響方向弄反。"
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
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch3",
          title: "功、功率、力學能守恆與簡單機械",
          subtitle: "功 W ＝ Fs、功率 P ＝ W/t、動能與重力位能轉換、力矩平衡與滑輪斜面",
          examTags: ["做功判別", "功率計算", "力學能守恆", "力矩平衡", "動滑輪省力", "斜面機械"],
          summary:
            "本單元以「能量觀點」重新詮釋力學：定義力與位移平行的做功 W ＝ Fs 與做功快慢（功率 P ＝ W/t），連結動能 Ek ＝ ½mv² 與重力位能 Ug ＝ mgh 的守恆轉換；進而探討使物體轉動的力矩 τ ＝ r × F⊥ 與槓桿、輪軸、滑輪、斜面等簡單機械（省力必費時、不省功），並銜接高中功能定理。",
          seniorBridge: {
            title: "銜接高中物理：非保守力功能定理、彈性位能與轉動力學",
            desc: "將國中無摩擦的力學能守恆擴展至含摩擦力耗能的功能定理（W非保守 ＝ ΔE），並納入彈簧彈性位能 ½kx² 與剛體轉動平衡。",
            href: "../../physics/index.html"
          },
          lessons: {
            basic: {
              focus: "判斷外力是否做功（正功、負功、零功），並計算基本功與功率。",
              quickCheck: "提著 5 公斤書包沿水平走廊等速走了 10 公尺，請問手對書包向上的拉力做了多少焦耳的功？",
              keyPoints: [
                {
                  heading: "功的定義（W ＝ Fs）與三大「不做功」情境",
                  content:
                    "物理學上，施力使物體沿「施力方向」產生位移才叫作功：W ＝ F × s（單位：焦耳 J ＝ N·m）。當力與位移同向做「正功」（增加能量），反向做「負功」（如摩擦力消耗能量）。會考最常考三大「做功為零（W ＝ 0）」情境：(1) 推牆推不動（位移 s ＝ 0）；(2) 手提重物水平移動、向心力維持圓周運動（施力與位移垂直 F ⊥ s）；(3) 光滑水平面等速滑行（施力 F ＝ 0）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>W</mi><mo>=</mo><msub><mi>F</mi><mo>∥</mo></msub><mo>·</mo><mi>s</mi><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>P</mi><mo>=</mo><mfrac><mi>W</mi><mi>t</mi></mfrac><mspace width="0.8em"/><mo>(</mo><mn>1</mn><mspace width="0.2em"/><mtext>W</mtext><mo>=</mo><mn>1</mn><mspace width="0.2em"/><mtext>J/s</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "施力與位移夾角決定正功、零功與負功（功率 P ＝ W/t 表做功快慢）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正功零功負功判別示意圖">
  <defs>
    <marker id="jhs9-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs9-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">物理做功判別：力 F 與位移 s 的方向關係</text>
  <rect x="20" y="46" width="138" height="190" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="171" y="46" width="138" height="190" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <rect x="322" y="46" width="138" height="190" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
  <rect x="64" y="106" width="50" height="34" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
  <line x1="114" y1="123" x2="146" y2="123" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u3-m1)"/>
  <line x1="64" y1="158" x2="132" y2="158" stroke="#0f766e" stroke-width="2.2" marker-end="url(#jhs9-u3-m1)"/>
  <rect x="215" y="106" width="50" height="34" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
  <line x1="240" y1="106" x2="240" y2="72" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u3-m1)"/>
  <line x1="215" y1="158" x2="282" y2="158" stroke="#0f766e" stroke-width="2.2" marker-end="url(#jhs9-u3-m1)"/>
  <rect x="366" y="106" width="50" height="34" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="366" y1="123" x2="334" y2="123" stroke="#dc2626" stroke-width="2.5" marker-end="url(#jhs9-u3-m2)"/>
  <line x1="366" y1="158" x2="434" y2="158" stroke="#0f766e" stroke-width="2.2" marker-end="url(#jhs9-u3-m1)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="89" y="66" font-weight="700" fill="#1e40af">正功 (W ＞ 0)</text>
    <text x="89" y="182" font-weight="700" fill="#1d4ed8">F 與 s 同向</text>
    <text x="89" y="202" fill="#475569">物體能量增加</text>
    <text x="240" y="66" font-weight="700" fill="#334155">零功 (W ＝ 0)</text>
    <text x="240" y="182" font-weight="700" fill="#334155">F ⊥ s（垂直）</text>
    <text x="240" y="202" fill="#475569">如手提物平走</text>
    <text x="391" y="66" font-weight="700" fill="#b91c1c">負功 (W ＜ 0)</text>
    <text x="391" y="182" font-weight="700" fill="#dc2626">F 與 s 反向</text>
    <text x="391" y="202" fill="#475569">如摩擦力耗能</text>
  </g>
</svg>`
                },
                {
                  heading: "動能、重力位能與力學能守恆",
                  content:
                    "運動中的物體具有動能 Ek ＝ ½mv²（與質量成正比、與速率「平方」成正比）；距基準面高度 h 處的物體具有重力位能 Ug ＝ mgh。在忽略空氣阻力與摩擦力的理想系統中（如單擺擺動、光滑雲霄飛車、自由落體），動能與位能互相轉換，總和「力學能 E ＝ Ek ＋ Ug」保持定值，稱為力學能守恆定律：下降失位能即增動能（½mv² ＝ mgh ⇒ v ＝ √(2gh)，著地速率與質量無關！）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>E</mi><mi>k</mi></msub><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup><mspace width="0.7em"/><mo>,</mo><mspace width="0.7em"/><msub><mi>U</mi><mi>g</mi></msub><mo>=</mo><mi>m</mi><mi>g</mi><mi>h</mi><mspace width="0.7em"/><mo>,</mo><mspace width="0.7em"/><msub><mi>E</mi><mi>k</mi></msub><mo>+</mo><msub><mi>U</mi><mi>g</mi></msub><mo>=</mo><mtext>定值</mtext></mrow></math>',
                  svgCaption: "單擺運動中最高點位能最大、最低點動能最大，總力學能守恆",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="單擺力學能守恆動能與位能轉換圖">
  <defs>
    <linearGradient id="jhs9-u3-m3" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#dbeafe"/>
      <stop offset="100%" stop-color="#93c5fd"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">無阻力單擺：動能 Ek 與重力位能 Ug 互轉守恆</text>
  <line x1="170" y1="46" x2="310" y2="46" stroke="#334155" stroke-width="3"/>
  <path d="M126,136 A138,138 0 0,0 354,136" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 4"/>
  <line x1="240" y1="46" x2="126" y2="136" stroke="#64748b" stroke-width="2"/>
  <line x1="240" y1="46" x2="240" y2="184" stroke="#1e40af" stroke-width="2"/>
  <line x1="240" y1="46" x2="354" y2="136" stroke="#64748b" stroke-width="2"/>
  <circle cx="126" cy="136" r="10" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <circle cx="240" cy="184" r="10" fill="url(#jhs9-u3-m3)" stroke="#1d4ed8" stroke-width="2"/>
  <circle cx="354" cy="136" r="10" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <line x1="126" y1="184" x2="354" y2="184" stroke="#cbd5e1" stroke-dasharray="3 3"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="92" y="114" font-weight="700" fill="#b45309">左最高點 A</text>
    <text x="92" y="130" fill="#475569">Ug 最大、Ek＝0</text>
    <text x="388" y="114" font-weight="700" fill="#b45309">右最高點 C</text>
    <text x="388" y="130" fill="#475569">Ug 最大、Ek＝0</text>
    <text x="240" y="212" font-weight="700" fill="#1d4ed8">最低點 B：Ek 最大（v ＝ √(2gh)）、Ug ＝ 0</text>
    <text x="240" y="236" font-weight="700" fill="#0f766e">全過程無摩擦：Ek ＋ Ug ＝ 定值（擺至等高處停下）</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握力矩平衡（順時針力矩 ＝ 逆時針力矩）與槓桿、定／動滑輪、斜面省力原理。",
              quickCheck: "使用一個不計重量的動滑輪將 40 N 的重物垂直拉高 2 公尺，請問施力大小與拉繩長度各為多少？",
              keyPoints: [
                {
                  heading: "力矩（τ ＝ r × F⊥）與槓桿轉動平衡",
                  content:
                    "使物體產生轉動效應的物理量稱為「力矩（τ）」，等於「施力大小」乘以支點到施力作用線的「垂直距離（力臂 d）」：τ ＝ d × F。若施力作用線直接通過支點（d ＝ 0），則力矩為零，不會轉動。物體要維持「靜力平衡（既不移動也不轉動）」，必須同時滿足「合力為零」且「合力矩為零（順時針總力矩 ＝ 逆時針總力矩）」。施力臂大於抗力臂的槓桿可省力但費時（如開瓶器、剪鐵皮剪）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>τ</mi><mo>=</mo><msub><mi>d</mi><mo>⊥</mo></msub><mo>×</mo><mi>F</mi><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mo>∑</mo><msub><mi>τ</mi><mtext>順</mtext></msub><mo>=</mo><mo>∑</mo><msub><mi>τ</mi><mtext>逆</mtext></msub></mrow></math>',
                  svgCaption: "槓桿力矩平衡：順時針力矩 F₂d₂ ＝ 逆時針力矩 F₁d₁",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="槓桿力矩平衡示意圖">
  <defs>
    <marker id="jhs9-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs9-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">槓桿轉動平衡：逆時針力矩 ＝ 順時針力矩</text>
  <rect x="64" y="114" width="352" height="12" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
  <polygon points="200,126 184,158 216,158" fill="#64748b"/>
  <line x1="100" y1="126" x2="100" y2="188" stroke="#dc2626" stroke-width="3" marker-end="url(#jhs9-u3-m4)"/>
  <line x1="380" y1="126" x2="380" y2="172" stroke="#2563eb" stroke-width="3" marker-end="url(#jhs9-u3-m5)"/>
  <line x1="100" y1="94" x2="200" y2="94" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="200" y1="94" x2="380" y2="94" stroke="#2563eb" stroke-width="1.8"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="150" y="84" font-weight="700" fill="#dc2626">抗力臂 d₁</text>
    <text x="290" y="84" font-weight="700" fill="#1d4ed8">施力臂 d₂</text>
    <text x="200" y="176" font-weight="700" fill="#334155">支點 O</text>
    <text x="100" y="206" font-weight="700" fill="#dc2626">重物 W（逆時針）</text>
    <text x="380" y="192" font-weight="700" fill="#1d4ed8">施力 F（順時針）</text>
    <text x="240" y="236" font-weight="700" fill="#0f172a">平衡條件：W × d₁ ＝ F × d₂（支點撐力 N ＝ W ＋ F）</text>
  </g>
</svg>`
                },
                {
                  heading: "簡單機械：定滑輪、動滑輪、輪軸與斜面（省力必費時）",
                  content:
                    "所有理想簡單機械都遵守「功的原理」：輸入功 ＝ 輸出功（絕不省功！），因此「省力必費時（多拉距離），省時必費力」。(1) 定滑輪：不省力也不省時（F ＝ W），僅改變施力方向；(2) 動滑輪（不計輪重）：兩段繩共承擔物重，省力一半（F ＝ W/2），但拉繩距離加倍（s ＝ 2h）；(3) 光滑斜面：F × L ＝ W × h ⇒ F ＝ W × (h/L)，斜面越平緩（L 越長）越省力，但推的距離越長。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>W</mi><mtext>入</mtext></msub><mo>=</mo><msub><mi>W</mi><mtext>出</mtext></msub><mo>⇒</mo><mtext>動滑輪</mtext><mspace width="0.3em"/><mi>F</mi><mo>=</mo><mfrac><mi>W</mi><mn>2</mn></mfrac><mo>,</mo><mspace width="0.3em"/><mi>s</mi><mo>=</mo><mn>2</mn><mi>h</mi><mspace width="0.7em"/><mo>｜</mo><mspace width="0.7em"/><mtext>斜面</mtext><mspace width="0.3em"/><mi>F</mi><mo>=</mo><mi>W</mi><mo>·</mo><mfrac><mi>h</mi><mi>L</mi></mfrac></mrow></math>',
                  svgCaption: "定滑輪、動滑輪與光滑斜面力與位移轉換對照（皆遵守不省功原理）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="定滑輪動滑輪與斜面簡單機械比較圖">
  <defs>
    <marker id="jhs9-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">簡單機械總覽：省力必費時，永遠不省功</text>
  <rect x="18" y="44" width="140" height="196" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <rect x="170" y="44" width="140" height="196" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <rect x="322" y="44" width="140" height="196" rx="8" fill="#fefce8" stroke="#fcd34d"/>
  <circle cx="88" cy="96" r="16" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
  <line x1="88" y1="68" x2="88" y2="80" stroke="#334155" stroke-width="2.5"/>
  <line x1="72" y1="96" x2="72" y2="146" stroke="#334155" stroke-width="2"/>
  <line x1="104" y1="96" x2="104" y2="146" stroke="#2563eb" stroke-width="2" marker-end="url(#jhs9-u3-m6)"/>
  <rect x="58" y="146" width="28" height="24" rx="3" fill="#dbeafe" stroke="#1d4ed8"/>
  <line x1="224" y1="68" x2="224" y2="124" stroke="#334155" stroke-width="2"/>
  <circle cx="240" cy="124" r="16" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
  <line x1="256" y1="124" x2="256" y2="76" stroke="#2563eb" stroke-width="2" marker-end="url(#jhs9-u3-m6)"/>
  <rect x="226" y="148" width="28" height="24" rx="3" fill="#dcfce7" stroke="#15803d"/>
  <polygon points="340,166 444,166 444,104" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <rect x="376" y="114" width="26" height="18" rx="2" fill="#fde68a" stroke="#92400e" transform="rotate(-31 389 123)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="88" y="62" font-weight="700" fill="#1e3a8a">定滑輪</text>
    <text x="88" y="194" font-weight="700" fill="#1d4ed8">F ＝ W，s ＝ h</text>
    <text x="88" y="214" fill="#475569">僅改變施力方向</text>
    <text x="240" y="62" font-weight="700" fill="#166534">動滑輪</text>
    <text x="240" y="194" font-weight="700" fill="#15803d">F ＝ W/2，s ＝ 2h</text>
    <text x="240" y="214" fill="#475569">省力一半、拉兩倍長</text>
    <text x="392" y="62" font-weight="700" fill="#92400e">光滑斜面</text>
    <text x="392" y="194" font-weight="700" fill="#b45309">F ＝ W × (h / L)</text>
    <text x="392" y="214" fill="#475569">越平緩越省力</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "運用功能定理計算含摩擦耗能系統，並掌握機械效率與瞬間功率 P ＝ Fv [超綱延伸]。",
              quickCheck: "[超綱延伸] 質量 2 kg 物體由高 5 m 的粗糙斜面頂端靜止滑下，到達底端時速率為 8 m/s（g ＝ 10 m/s²），請問摩擦力消耗了多少焦耳的熱能？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 非保守力功能定理與機械效率 η",
                  content:
                    "真實世界中存在摩擦力或空氣阻力，力學能不再完全守恆，但總能量守恆：減少的力學能全部轉化為熱能（摩擦力做的負功量值），即「初力學能 − 摩擦耗熱 ＝ 末力學能（ΔE ＝ W非保守）」。同樣地，真實機械因摩擦與輪重導致「輸入功大於有效輸出功」，定義機械效率 η ＝ (有用輸出功 / 總輸入功) × 100%，永遠小於 100%。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>W</mi><mtext>摩擦</mtext></msub><mo>=</mo><msub><mi>E</mi><mtext>末</mtext></msub><mo>−</mo><msub><mi>E</mi><mtext>初</mtext></msub><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>η</mi><mo>=</mo><mfrac><msub><mi>W</mi><mtext>有用</mtext></msub><msub><mi>W</mi><mtext>總入</mtext></msub></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "粗糙斜面滑下：初始位能 ＝ 底端動能 ＋ 摩擦生熱",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="非保守力功能定理與摩擦耗熱示意圖">
  <defs>
    <linearGradient id="jhs9-u3-m7" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#dbeafe"/>
      <stop offset="100%" stop-color="#fecaca"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 含摩擦力系統：能量守恆與功能定理</text>
  <polygon points="50,180 230,180 50,76" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <rect x="54" y="54" width="24" height="18" rx="3" fill="#2563eb"/>
  <rect x="206" y="162" width="24" height="18" rx="3" fill="#0f766e"/>
  <rect x="276" y="64" width="180" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <rect x="276" y="128" width="112" height="36" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="392" y="128" width="64" height="36" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="366" y="86" font-weight="700" fill="#1e40af">初態位能 Ug ＝ mgh</text>
    <text x="332" y="150" font-weight="700" fill="#166534">末態動能 ½mv²</text>
    <text x="424" y="150" font-weight="700" fill="#b91c1c">熱能 Q</text>
    <text x="140" y="204" font-weight="700" fill="#92400e">粗糙斜面（摩擦做負功）</text>
    <text x="366" y="198" font-weight="700" fill="#0f172a">mgh ＝ ½mv² ＋ Q（摩擦耗熱）</text>
    <text x="240" y="234" fill="#475569">機械效率 η ＝ (½mv² / mgh) × 100% ＜ 100%</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 功率進階式 P ＝ Fv 與汽車爬坡換低速檔",
                  content:
                    "由功率定義 P ＝ W/t ＝ (F·s)/t 可推得瞬間功率公式 P ＝ F × v（推力 × 速率）。此式完美解釋交通工具的變速箱原理：當汽車引擎以固定最大輸出功率 P 爬陡坡時，需要極大的牽引力 F 克服重力分力，因此必須切換至「低速檔」降低車速 v，才能換取更大的牽引力 F ＝ P/v。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>=</mo><mfrac><mrow><mi>F</mi><mo>·</mo><mi>s</mi></mrow><mi>t</mi></mfrac><mo>=</mo><mi>F</mi><mo>·</mo><mi>v</mi><mspace width="0.8em"/><mo>(</mo><mtext>P 固定時，F 與 v 成反比</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "固定引擎功率下，推力 F 與速率 v 成反比（爬坡降速增力）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="功率公式P等於Fv與爬坡降速增力圖">
  <defs>
    <marker id="jhs9-u3-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 功率公式 P ＝ F·v 的工程應用</text>
  <rect x="34" y="54" width="192" height="142" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/>
  <rect x="254" y="54" width="192" height="142" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <line x1="64" y1="138" x2="196" y2="138" stroke="#334155" stroke-width="2"/>
  <line x1="284" y1="164" x2="416" y2="108" stroke="#334155" stroke-width="2"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="130" y="80" font-weight="700" fill="#1e40af">平路高速檔</text>
    <text x="130" y="106" fill="#334155">阻力小 → 需小推力 F</text>
    <text x="130" y="168" font-weight="700" fill="#1d4ed8">可維持高車速 v</text>
    <text x="350" y="80" font-weight="700" fill="#92400e">陡坡低速檔</text>
    <text x="350" y="106" fill="#334155">克服重力 → 需大推力 F</text>
    <text x="350" y="182" font-weight="700" fill="#b45309">降速 v 換取大牽引力</text>
    <text x="240" y="226" font-weight="700" fill="#0f172a">引擎定功率 P ＝ F × v：速率減半 ⇒ 牽引力加倍！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "「出力很累」不等於「物理有做功」",
              subtitle: "會考最愛考的三個零功情境辨識",
              headers: ["生活情境", "直覺誤判", "物理真相（W ＝ F∥·s）"],
              rows: [
                ["雙手抱著 10 kg 箱子站立 5 分鐘", "手很酸一定做很多功", "位移 s ＝ 0 ⇒ 做功為 0 J"],
                ["提水桶等速走水平走廊 20 公尺", "提著水桶走很遠有做功", "手向上提 ⊥ 水平位移 ⇒ 做功為 0 J"],
                ["人造衛星繞地球作等速圓周運動", "萬有引力一直拉著有做功", "萬有引力指向圓心 ⊥ 切線速度 ⇒ 做功為 0 J"]
              ],
              tip: "檢查三件事：有力 F、有位移 s、兩者不垂直！只要缺一項，該力做功就是 0。"
            },
            {
              title: "「省力機械」與「省功」的混淆",
              subtitle: "動滑輪、長斜面與槓桿永遠遵守能量守恆",
              headers: ["機械類型", "省力與費時關係", "做功比較（不計摩擦）"],
              rows: [
                ["動滑輪（1 個）", "施力減半（F＝W/2），拉繩加倍（s＝2h）", "W ＝ (W/2)(2h) ＝ Wh（完全不省功）"],
                ["定滑輪", "施力不變（F＝W），拉繩不變（s＝h）", "僅改變施力方向，不省力也不省功"],
                ["光滑斜面", "斜面越長越省力，但推的距離越長", "F·L ＝ Wh（不省功；有摩擦反而多做功）"]
              ],
              tip: "考卷只要出現「使用該機械可以省功」的選項，百分之百是錯的！"
            }
          ],
          questions: [
            {
              id: "jh9-1-u3-q1",
              unitId: "jh9-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "小華手提一個重 50 N 的行李箱，先等速沿水平地面走了 10 公尺，接著等速垂直提上高 3 公尺的樓梯。全程中，小華對行李箱向上的提力共做了多少焦耳的功？",
              options: [
                { label: "A", text: "150 J" },
                { label: "B", text: "500 J" },
                { label: "C", text: "650 J" },
                { label: "D", text: "0 J" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "水平走 10 m 時，提力向上與水平位移垂直，故此段做功為 0 J。",
                  "垂直上樓 3 m 時，提力 50 N 與向上位移 3 m 同向，做功 W ＝ 50 × 3 ＝ 150 J。",
                  "全程總功 ＝ 0 ＋ 150 ＝ 150 J。"
                ],
                conceptBasis: "施力與位移垂直不做功；同向做功 W ＝ Fs。",
                formula: "W ＝ 0 ＋ 50 × 3 ＝ 150 J",
                optionAnalysis: {
                  A: "正確！僅垂直上樓的 3 m 有做功，50 × 3 ＝ 150 J。",
                  B: "誤將水平移動距離拿來計算做功。",
                  C: "誤將水平與垂直距離相加（50 × 13 ＝ 650 J）。",
                  D: "漏算了上樓梯時垂直位移所做的功。"
                }
              }
            },
            {
              id: "jh9-1-u3-q2",
              unitId: "jh9-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "一台起重機在 10 秒內將質量 200 公斤的鋼梁等速吊高 6 公尺（取 g ＝ 10 m/s²），則此起重機吊起鋼梁的平均輸出功率為多少瓦特？",
              options: [
                { label: "A", text: "120 W" },
                { label: "B", text: "1200 W" },
                { label: "C", text: "12000 W" },
                { label: "D", text: "120000 W" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "鋼梁重量 F ＝ mg ＝ 200 × 10 ＝ 2000 N。",
                  "吊高 6 m 做功 W ＝ 2000 × 6 ＝ 12000 J。",
                  "平均功率 P ＝ W / t ＝ 12000 ÷ 10 ＝ 1200 W。"
                ],
                conceptBasis: "克服重力做功 W ＝ mgh，功率 P ＝ W/t。",
                formula: "P ＝ (200 × 10 × 6) / 10 ＝ 1200 W",
                optionAnalysis: {
                  A: "忘記乘以重力加速度 g ＝ 10。",
                  B: "正確！12000 J ÷ 10 s ＝ 1200 W。",
                  C: "此為所做的總功 12000 J，忘記除以時間 10 秒。",
                  D: "誤將總功乘以 10 秒而非除以 10 秒。"
                }
              }
            },
            {
              id: "jh9-1-u3-q3",
              unitId: "jh9-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "一根不計重量的均勻細棒長 100 公分，支點位於距離左端 25 公分處。今於左端懸掛重 60 N 的物體，欲使細棒保持水平平衡，應在右端施加向下的力為多少牛頓？",
              options: [
                { label: "A", text: "15 N" },
                { label: "B", text: "20 N" },
                { label: "C", text: "30 N" },
                { label: "D", text: "180 N" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "左端抗力臂 d₁ ＝ 25 cm；右端施力臂 d₂ ＝ 100 − 25 ＝ 75 cm。",
                  "由槓桿力矩平衡：60 × 25 ＝ F × 75 ⇒ F ＝ 1500 ÷ 75 ＝ 20 N。"
                ],
                conceptBasis: "槓桿平衡：逆時針力矩 ＝ 順時針力矩（F₁d₁ ＝ F₂d₂）。",
                formula: "60 × 25 ＝ F × 75 ⇒ F ＝ 20 N",
                optionAnalysis: {
                  A: "誤將右端施力臂算成總長 100 cm（60 × 25 / 100 ＝ 15 N）。",
                  B: "正確！60 × 25 ＝ 20 × 75。",
                  C: "比例估算錯誤。",
                  D: "將兩側力臂位置對調（60 × 3 ＝ 180 N）。"
                }
              }
            },
            {
              id: "jh9-1-u3-q4",
              unitId: "jh9-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "將一顆質量 2 公斤的鐵球由距地面高 20 公尺的陽台靜止釋放，忽略空氣阻力（取 g ＝ 10 m/s²）。當鐵球落至距地面高 5 公尺處時，其動能與速率分別為何？",
              options: [
                { label: "A", text: "動能 100 J，速率 10 m/s" },
                { label: "B", text: "動能 300 J，速率 10√3 m/s" },
                { label: "C", text: "動能 400 J，速率 20 m/s" },
                { label: "D", text: "動能 300 J，速率 15 m/s" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由高 20 m 落至高 5 m，下降高度 Δh ＝ 20 − 5 ＝ 15 m。",
                  "由力學能守恆，減少的重力位能全部轉成動能：Ek ＝ mgΔh ＝ 2 × 10 × 15 ＝ 300 J。",
                  "再由 ½mv² ＝ 300 ⇒ ½ × 2 × v² ＝ 300 ⇒ v² ＝ 300 ⇒ v ＝ 10√3 m/s。"
                ],
                conceptBasis: "無阻力時 ΔEk ＝ −ΔUg，動能增加量等於減少的位能。",
                formula: "Ek ＝ 2 × 10 × 15 ＝ 300 J；v ＝ √300 ＝ 10√3 m/s",
                optionAnalysis: {
                  A: "誤拿離地高度 5 m 當成下降高度，算得的是當下剩餘位能 100 J。",
                  B: "正確！下降 15 m 得動能 300 J、速率 10√3 m/s。",
                  C: "此為落到地面（h ＝ 0）時的動能與速率。",
                  D: "對 300 開根號計算錯誤（15² ＝ 225 ≠ 300）。"
                }
              }
            },
            {
              id: "jh9-1-u3-q5",
              unitId: "jh9-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・功能定理",
              stem: "[超綱延伸] 質量 2 公斤的木塊從高 5 公尺的粗糙斜面頂端由靜止滑下（取 g ＝ 10 m/s²），滑抵斜面底端時測得速率為 6 m/s。請問木塊下滑過程中，因摩擦所消耗並轉化為熱能的能量為多少焦耳？",
              options: [
                { label: "A", text: "36 J" },
                { label: "B", text: "64 J" },
                { label: "C", text: "100 J" },
                { label: "D", text: "136 J" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "頂端初始重力位能 Ug ＝ mgh ＝ 2 × 10 × 5 ＝ 100 J（初動能為 0）。",
                  "底端末動能 Ek ＝ ½mv² ＝ ½ × 2 × 6² ＝ 36 J（末位能為 0）。",
                  "依能量守恆，摩擦耗熱 Q ＝ 100 − 36 ＝ 64 J。"
                ],
                conceptBasis: "非保守力功能定理：初力學能 − 末力學能 ＝ 摩擦消耗熱能。",
                formula: "Q ＝ mgh − ½mv² ＝ 100 − 36 ＝ 64 J",
                optionAnalysis: {
                  A: "此為底端剩餘的動能 36 J，非摩擦耗熱。",
                  B: "正確！100 − 36 ＝ 64 J。",
                  C: "此為頂端初始總位能 100 J。",
                  D: "誤將初始位能與末動能相加。"
                }
              }
            },
            {
              id: "jh9-1-u3-q6",
              unitId: "jh9-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・機械效率",
              stem: "[超綱延伸] 工人沿長 5 公尺、高 2 公尺的粗糙斜面，以平行斜面向上的 300 N 推力將重 600 N 的貨箱等速推至頂端。請問此斜面的機械效率為多少？",
              options: [
                { label: "A", text: "40%" },
                { label: "B", text: "60%" },
                { label: "C", text: "80%" },
                { label: "D", text: "100%" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "有用輸出功（增加的重力位能）W出 ＝ W × h ＝ 600 × 2 ＝ 1200 J。",
                  "工人實際總輸入功 W入 ＝ F × L ＝ 300 × 5 ＝ 1500 J。",
                  "機械效率 η ＝ (1200 / 1500) × 100% ＝ 80%。"
                ],
                conceptBasis: "機械效率 η ＝ (有用輸出功 / 總輸入功) × 100%。",
                formula: "η ＝ (600 × 2) / (300 × 5) ＝ 1200 / 1500 ＝ 80%",
                optionAnalysis: {
                  A: "誤用高度與斜面長之比 2/5 ＝ 40%。",
                  B: "計算錯誤。",
                  C: "正確！1200 / 1500 ＝ 80%（其餘 20% ＝ 300 J 消耗於摩擦生熱）。",
                  D: "粗糙斜面有摩擦力耗能，機械效率必小於 100%。"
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
      bookTitle: "國中理化九下：電路歐姆定律、電功率電化學與電磁探究",
      units: [
        /* ==================== Unit 4: jh9-2-u1 (Ch4) ==================== */
        {
          id: "jh9-2-u1",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch4",
          title: "靜電、串並聯電路與歐姆定律",
          subtitle: "摩擦與感應起電、電流電壓電阻、串並聯分壓分流與 V ＝ IR 電路分析",
          examTags: ["靜電感應", "電流與電量", "串並聯電路", "歐姆定律", "電阻影響因素", "安培計伏特計"],
          summary:
            "本單元開啟電學核心：先從電子轉移認識摩擦起電、接觸起電與感應起電，接著定義電量 Q ＝ It、電壓 V 與電阻 R，建立串聯（電流同、電壓加、電阻加）與並聯（電壓同、電流加、總電阻變小）的電路規律及歐姆定律 V ＝ IR；並銜接高中克希荷夫定律與惠斯同電橋。",
          seniorBridge: {
            title: "銜接高中物理：克希荷夫迴路定律、電池內電阻與惠斯同電橋",
            desc: "將國中簡單串並聯擴充至含電池內電阻 r 的端電壓 V ＝ ε − Ir、多迴路克希荷夫節點與迴路分析，以及電橋平衡條件。",
            href: "../../physics/index.html"
          },
          lessons: {
            basic: {
              focus: "理解靜電起電的本質是「電子移動」，以及電流、電壓定義與電表接法。",
              quickCheck: "將帶負電的塑膠棒靠近不帶電的金屬球（未接觸），金屬球靠近棒的一側會感應出正電還是負電？",
              keyPoints: [
                {
                  heading: "摩擦起電、靜電感應與感應起電（電子移動本質）",
                  content:
                    "原子核內的質子（帶正電）被緊密束縛無法移動，所有固體靜電現象的本質皆是「帶負電的電子（e⁻）」轉移！失去電子帶正電，獲得電子帶負電。(1) 摩擦起電：兩絕緣體摩擦後帶等量異性電（如毛皮摩擦塑膠尺，電子移向塑膠尺使其帶負電）；(2) 靜電感應：帶電體靠近導體時，近端感應異性電、遠端感應同性電；(3) 感應起電：靜電感應後「接地導走遠端電荷 → 先斷開接地 → 再移開帶電體」，導體最後帶「異性電」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>1</mn><mspace width="0.2em"/><mtext>庫侖 (C)</mtext><mo>≈</mo><mn>6.25</mn><mo>×</mo><msup><mn>10</mn><mn>18</mn></msup><mspace width="0.2em"/><mtext>個電子</mtext><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>Q</mi><mo>=</mo><mi>I</mi><mo>·</mo><mi>t</mi></mrow></math>',
                  svgCaption: "感應起電四步驟：靠近感應 → 接地導電子 → 先斷接地 → 移開帶電體",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="感應起電四步驟示意圖">
  <defs>
    <marker id="jhs9-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">感應起電黃金順序（必考：先斷接地，再移棒！）</text>
  <rect x="16" y="48" width="102" height="156" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <rect x="132" y="48" width="102" height="156" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <rect x="248" y="48" width="102" height="156" rx="8" fill="#fefce8" stroke="#fcd34d"/>
  <rect x="364" y="48" width="102" height="156" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <rect x="26" y="102" width="16" height="44" rx="3" fill="#2563eb"/>
  <circle cx="80" cy="124" r="22" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
  <rect x="142" y="102" width="16" height="44" rx="3" fill="#2563eb"/>
  <circle cx="196" cy="124" r="22" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
  <line x1="218" y1="124" x2="228" y2="156" stroke="#16a34a" stroke-width="2"/>
  <rect x="258" y="102" width="16" height="44" rx="3" fill="#2563eb"/>
  <circle cx="312" cy="124" r="22" fill="#e2e8f0" stroke="#475569" stroke-width="1.8"/>
  <circle cx="415" cy="124" r="22" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <g class="svg-anno" font-size="10.5" text-anchor="middle">
    <text x="67" y="68" font-weight="700" fill="#1e40af">1.負棒靠近</text>
    <text x="34" y="128" font-weight="700" fill="#ffffff">−</text>
    <text x="70" y="128" font-weight="700" fill="#dc2626">+</text>
    <text x="90" y="128" font-weight="700" fill="#2563eb">−</text>
    <text x="67" y="180" fill="#475569">近異遠同</text>
    <text x="183" y="68" font-weight="700" fill="#166534">2.手指接地</text>
    <text x="150" y="128" font-weight="700" fill="#ffffff">−</text>
    <text x="186" y="128" font-weight="700" fill="#dc2626">+</text>
    <text x="183" y="180" fill="#15803d">電子流向地</text>
    <text x="299" y="68" font-weight="700" fill="#92400e">3.先斷接地</text>
    <text x="266" y="128" font-weight="700" fill="#ffffff">−</text>
    <text x="302" y="128" font-weight="700" fill="#dc2626">+</text>
    <text x="299" y="180" fill="#b45309">鎖住淨正電</text>
    <text x="415" y="68" font-weight="700" fill="#b91c1c">4.移開負棒</text>
    <text x="415" y="128" font-weight="700" fill="#dc2626">+ + +</text>
    <text x="415" y="180" fill="#dc2626">均勻帶正電</text>
    <text x="240" y="232" font-size="11.5" font-weight="700" fill="#0f172a">所有固體起電僅「電子」移動，質子永不移動！</text>
  </g>
</svg>`
                },
                {
                  heading: "電流、電壓與安培計／伏特計正確接法",
                  content:
                    "電流（I ＝ Q/t，單位安培 A ＝ C/s）是每秒通過導線截面的電量；習慣上「電流方向」由電池正極流向負極，但金屬導線中真實流動的是「電子流（由負極流向正極）」。電壓（V，單位伏特 V ＝ J/C）是每庫侖電量通過元件獲得或消耗的電能。量測時：安培計內電阻極小，須與待測元件「串聯」（嚴禁直接接電池兩極以免短路燒毀）；伏特計內電阻極大，須與待測元件「並聯」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>I</mi><mo>=</mo><mfrac><mi>Q</mi><mi>t</mi></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mtext>安培計 (A) 串聯</mtext><mspace width="0.6em"/><mo>｜</mo><mspace width="0.6em"/><mtext>伏特計 (V) 並聯</mtext></mrow></math>',
                  svgCaption: "基本電路圖：安培計串聯測電流，伏特計並聯測燈泡兩端電壓",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="安培計串聯與伏特計並聯接法電路圖">
  <defs>
    <marker id="jhs9-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">電表正確接法：安培計串聯（A）、伏特計並聯（V）</text>
  <polyline points="110,170 110,80 200,80" fill="none" stroke="#334155" stroke-width="2.2"/>
  <polyline points="280,80 370,80 370,170 260,170" fill="none" stroke="#334155" stroke-width="2.2"/>
  <line x1="110" y1="170" x2="220" y2="170" stroke="#334155" stroke-width="2.2"/>
  <line x1="220" y1="152" x2="220" y2="188" stroke="#dc2626" stroke-width="3.2"/>
  <line x1="234" y1="160" x2="234" y2="180" stroke="#1e293b" stroke-width="3.2"/>
  <line x1="246" y1="152" x2="246" y2="188" stroke="#dc2626" stroke-width="3.2"/>
  <line x1="260" y1="160" x2="260" y2="180" stroke="#1e293b" stroke-width="3.2"/>
  <rect x="200" y="66" width="80" height="28" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <circle cx="110" cy="125" r="16" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <polyline points="184,80 184,126 224,126" fill="none" stroke="#16a34a" stroke-width="2"/>
  <polyline points="256,126 296,126 296,80" fill="none" stroke="#16a34a" stroke-width="2"/>
  <circle cx="240" cy="126" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="240" y="84" font-weight="700" fill="#92400e">電阻 R</text>
    <text x="110" y="130" font-weight="700" fill="#1d4ed8">A</text>
    <text x="240" y="131" font-weight="700" fill="#15803d">V</text>
    <text x="64" y="130" font-weight="700" fill="#1e40af">串聯</text>
    <text x="240" y="210" font-weight="700" fill="#0f172a">兩電表均須「正進負出」，由大檔位開始試測</text>
    <text x="240" y="232" font-size="11" fill="#dc2626">警告：安培計絕不可直接並聯接電池兩極（會短路燒毀）！</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練歐姆定律 V ＝ IR、導線電阻影響因素與串並聯等效電阻／分壓分流計算。",
              quickCheck: "將 6 Ω 與 3 Ω 兩電阻並聯後接上 6 V 電池，請問等效電阻與電池輸出的總電流各為多少？",
              keyPoints: [
                {
                  heading: "歐姆定律（V ＝ IR）與導線電阻影響因素",
                  content:
                    "對金屬等歐姆導體在溫度固定時，兩端電壓 V 與流過電流 I 成正比，其比值即為電阻 R ＝ V/I（單位：歐姆 Ω ＝ V/A），在 I-V 圖或 V-I 圖中呈現過原點的斜直線。同一材料導線的電阻大小與長度 L 成正比、與截面積 A 成反比（R ∝ L/A），即「越長越細電阻越大，越短越粗電阻越小」；且電阻本身是導體的固有性質，不會因電壓或電流改變而改變（溫度不變下）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>V</mi><mo>=</mo><mi>I</mi><mo>·</mo><mi>R</mi><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>R</mi><mo>=</mo><mi>ρ</mi><mfrac><mi>L</mi><mi>A</mi></mfrac></mrow></math>',
                  svgCaption: "歐姆導體 V-I 關係圖斜率即電阻 R，越陡代表電阻越大",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="歐姆定律V-I圖斜率比較與電阻因素示意圖">
  <defs>
    <marker id="jhs9-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">歐姆定律 V-I 圖與導線電阻 R ∝ L / A</text>
  <line x1="60" y1="210" x2="250" y2="210" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u4-m3)"/>
  <line x1="60" y1="210" x2="60" y2="52" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u4-m3)"/>
  <line x1="60" y1="210" x2="170" y2="66" stroke="#dc2626" stroke-width="2.8"/>
  <line x1="60" y1="210" x2="228" y2="122" stroke="#2563eb" stroke-width="2.8"/>
  <rect x="278" y="60" width="180" height="156" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11.5">
    <text x="52" y="56" text-anchor="end" font-weight="700" fill="#0f172a">V</text>
    <text x="256" y="214" text-anchor="start" font-weight="700" fill="#0f172a">I</text>
    <text x="176" y="64" text-anchor="start" font-weight="700" fill="#dc2626">大電阻 R₁</text>
    <text x="206" y="114" text-anchor="middle" font-weight="700" fill="#1d4ed8">小電阻 R₂</text>
    <text x="368" y="88" text-anchor="middle" font-weight="700" fill="#1e3a8a">導線拉長變細效應</text>
    <text x="368" y="116" text-anchor="middle" font-size="11" fill="#334155">體積固定拉長 2 倍：</text>
    <text x="368" y="140" text-anchor="middle" font-size="11" fill="#334155">L 變 2 倍、A 變 ½ 倍</text>
    <text x="368" y="168" text-anchor="middle" font-weight="700" fill="#dc2626">電阻 R 變為 4 倍！</text>
    <text x="368" y="196" text-anchor="middle" font-size="10.5" fill="#475569">看清縱軸是 V 還是 I</text>
  </g>
</svg>`
                },
                {
                  heading: "串聯與並聯電路的電流、電壓與等效電阻規律",
                  content:
                    "串聯電路（單一路徑）：處處電流相等（I ＝ I₁ ＝ I₂），總電壓等於各分壓之和（V ＝ V₁ ＋ V₂，且分壓與電阻成正比 V₁：V₂ ＝ R₁：R₂），總電阻越串越大（R總 ＝ R₁ ＋ R₂）。並聯電路（多條支路，家庭插座接法）：各支路電壓相等（V ＝ V₁ ＝ V₂），總電流等於各支路電流之和（I ＝ I₁ ＋ I₂，且分流與電阻成反比 I₁：I₂ ＝ R₂：R₁），總電阻越並越小（1/R總 ＝ 1/R₁ ＋ 1/R₂，小於任一支路電阻）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>串聯：</mtext><msub><mi>R</mi><mtext>總</mtext></msub><mo>=</mo><msub><mi>R</mi><mn>1</mn></msub><mo>+</mo><msub><mi>R</mi><mn>2</mn></msub><mspace width="0.8em"/><mo>｜</mo><mspace width="0.8em"/><mtext>並聯：</mtext><mfrac><mn>1</mn><msub><mi>R</mi><mtext>總</mtext></msub></mfrac><mo>=</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>1</mn></msub></mfrac><mo>+</mo><mfrac><mn>1</mn><msub><mi>R</mi><mn>2</mn></msub></mfrac></mrow></math>',
                  svgCaption: "串聯分壓（正比於 R）vs. 並聯分流（反比於 R）結構對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="串聯與並聯電路電阻分壓分流比較圖">
  <defs>
    <linearGradient id="jhs9-u4-m4" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#eff6ff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">串聯電路（分壓）vs. 並聯電路（分流）</text>
  <rect x="18" y="44" width="214" height="196" rx="8" fill="url(#jhs9-u4-m4)" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="248" y="44" width="214" height="196" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <line x1="36" y1="106" x2="214" y2="106" stroke="#334155" stroke-width="2.2"/>
  <rect x="64" y="94" width="46" height="24" rx="3" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
  <rect x="140" y="94" width="46" height="24" rx="3" fill="#ffffff" stroke="#1d4ed8" stroke-width="2"/>
  <line x1="266" y1="106" x2="300" y2="106" stroke="#334155" stroke-width="2.2"/>
  <line x1="410" y1="106" x2="444" y2="106" stroke="#334155" stroke-width="2.2"/>
  <polyline points="300,106 300,82 410,82 410,106" fill="none" stroke="#334155" stroke-width="2"/>
  <polyline points="300,106 300,130 410,130 410,106" fill="none" stroke="#334155" stroke-width="2"/>
  <rect x="330" y="71" width="50" height="22" rx="3" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
  <rect x="330" y="119" width="50" height="22" rx="3" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="125" y="66" font-weight="700" fill="#1e3a8a">串聯電路</text>
    <text x="87" y="110" font-weight="700" fill="#1d4ed8">R₁</text>
    <text x="163" y="110" font-weight="700" fill="#1d4ed8">R₂</text>
    <text x="125" y="156" font-weight="700" fill="#0f172a">I 同、V 加、R 越串越大</text>
    <text x="125" y="182" fill="#1e40af">V₁：V₂ ＝ R₁：R₂（正比）</text>
    <text x="125" y="208" font-size="10.5" fill="#475569">一燈燒斷，全路斷電</text>
    <text x="355" y="62" font-weight="700" fill="#166534">並聯電路（家電接法）</text>
    <text x="355" y="86" font-weight="700" fill="#15803d">R₁</text>
    <text x="355" y="134" font-weight="700" fill="#15803d">R₂</text>
    <text x="355" y="162" font-weight="700" fill="#0f172a">V 同、I 加、R 越並越小</text>
    <text x="355" y="186" fill="#15803d">I₁：I₂ ＝ R₂：R₁（反比）</text>
    <text x="355" y="210" font-size="10.5" fill="#dc2626">並越多家電 → 總電流越大！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "運用克希荷夫節點與迴路觀念、惠斯同電橋平衡及真實電池內電阻分析 [超綱延伸]。",
              quickCheck: "[超綱延伸] 惠斯同電橋四個橋臂電阻依序為 R₁ ＝ 4 Ω、R₂ ＝ 6 Ω、R₃ ＝ 8 Ω、R₄ ＝ 12 Ω，請問中間檢流計是否有電流通過？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 惠斯同電橋平衡與克希荷夫迴路定律",
                  content:
                    "當五個電阻排成菱形電橋時，若兩組對角電阻乘積相等（R₁ × R₄ ＝ R₂ × R₃），則中間橋臂兩端「電位完全相等（ΔV ＝ 0）」，中間電阻無電流通過（視為斷路），整個電橋直接簡化為「(R₁＋R₂) 與 (R₃＋R₄) 並聯」！此即高中物理著名的「惠斯同電橋平衡」，其背後正是克希荷夫兩大定律：節點流入電流總和 ＝ 流出電流總和（電荷守恆）、封閉迴路電位升降總和 ＝ 0（能量守恆）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>R</mi><mn>1</mn></msub><msub><mi>R</mi><mn>4</mn></msub><mo>=</mo><msub><mi>R</mi><mn>2</mn></msub><msub><mi>R</mi><mn>3</mn></msub><mo>⇒</mo><msub><mi>I</mi><mtext>中</mtext></msub><mo>=</mo><mn>0</mn><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mo>∑</mo><msub><mi>I</mi><mtext>入</mtext></msub><mo>=</mo><mo>∑</mo><msub><mi>I</mi><mtext>出</mtext></msub></mrow></math>',
                  svgCaption: "惠斯同電橋平衡：對角乘積相等時中路無電流，簡化為上下兩串聯並聯",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="惠斯同電橋平衡電路示意圖">
  <defs>
    <linearGradient id="jhs9-u4-m5" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#eff6ff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 惠斯同電橋平衡（R₁R₄ ＝ R₂R₃ ⇒ 中路 I ＝ 0）</text>
  <polygon points="80,136 185,62 290,136 185,210" fill="none" stroke="#334155" stroke-width="2.2"/>
  <line x1="185" y1="62" x2="185" y2="210" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="185" cy="136" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <rect x="318" y="64" width="144" height="146" rx="8" fill="url(#jhs9-u4-m5)" stroke="#3b82f6" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="120" y="88" font-weight="700" fill="#1d4ed8">R₁</text>
    <text x="250" y="88" font-weight="700" fill="#1d4ed8">R₂</text>
    <text x="120" y="190" font-weight="700" fill="#0f766e">R₃</text>
    <text x="250" y="190" font-weight="700" fill="#0f766e">R₄</text>
    <text x="185" y="140" font-weight="700" fill="#dc2626">G</text>
    <text x="64" y="140" font-weight="700" fill="#0f172a">A</text>
    <text x="304" y="140" font-weight="700" fill="#0f172a">B</text>
    <text x="390" y="92" font-weight="700" fill="#1e3a8a">平衡判別</text>
    <text x="390" y="120" font-weight="700" fill="#dc2626">R₁ × R₄ ＝ R₂ × R₃</text>
    <text x="390" y="148" font-size="11" fill="#334155">上下兩節點等電位</text>
    <text x="390" y="174" font-size="11" fill="#334155">檢流計 G 無電流</text>
    <text x="390" y="198" font-size="10.5" fill="#1d4ed8">可視為移除中間支路</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 真實電池內電阻 r 與端電壓公式 V ＝ ε − Ir",
                  content:
                    "國中假設電池為理想電源（端電壓恆為固定值），但真實電池內部化學液體具有「內電阻 r」。當電池以電動勢 ε 輸出電流 I 時，內部會損耗 Ir 的電壓，因此外部量測到的實際端電壓為 V ＝ ε − Ir。當外接並聯越多電器使總電流 I 越大時，電池端電壓會略微下降（這也是冷氣壓縮機啟動瞬間家中電燈會微微暗一下的物理原因）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>V</mi><mo>=</mo><mi>ε</mi><mo>−</mo><mi>I</mi><mi>r</mi><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>I</mi><mo>=</mo><mfrac><mi>ε</mi><mrow><msub><mi>R</mi><mtext>外</mtext></msub><mo>+</mo><mi>r</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "真實電池等效為理想電動勢 ε 串聯內電阻 r，端電壓隨電流線性下降",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真實電池內電阻與端電壓示意圖">
  <defs>
    <marker id="jhs9-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 真實電池內電阻 r：端電壓 V ＝ ε − Ir</text>
  <rect x="40" y="74" width="184" height="96" rx="8" fill="#fefce8" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 4"/>
  <line x1="60" y1="122" x2="94" y2="122" stroke="#334155" stroke-width="2.2"/>
  <line x1="94" y1="102" x2="94" y2="142" stroke="#dc2626" stroke-width="3.2"/>
  <line x1="108" y1="110" x2="108" y2="134" stroke="#1e293b" stroke-width="3.2"/>
  <line x1="108" y1="122" x2="144" y2="122" stroke="#334155" stroke-width="2.2"/>
  <rect x="144" y="110" width="48" height="24" rx="3" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <line x1="192" y1="122" x2="224" y2="122" stroke="#334155" stroke-width="2.2"/>
  <line x1="276" y1="196" x2="436" y2="196" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u4-m6)"/>
  <line x1="276" y1="196" x2="276" y2="66" stroke="#334155" stroke-width="2" marker-end="url(#jhs9-u4-m6)"/>
  <line x1="276" y1="86" x2="416" y2="176" stroke="#2563eb" stroke-width="2.8"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="132" y="64" font-weight="700" fill="#92400e">真實電池內部</text>
    <text x="101" y="160" font-weight="700" fill="#dc2626">ε</text>
    <text x="168" y="126" font-weight="700" fill="#b45309">內阻 r</text>
    <text x="266" y="88" text-anchor="end" font-weight="700" fill="#1d4ed8">ε</text>
    <text x="442" y="200" text-anchor="start" font-weight="700" fill="#0f172a">I</text>
    <text x="356" y="118" font-weight="700" fill="#1e40af">斜率 ＝ −r</text>
    <text x="240" y="232" font-weight="700" fill="#0f172a">輸出電流 I 越大，內阻壓降 Ir 越大，端電壓 V 越低</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "「電流方向」vs.「電子流方向」與「正電荷移動」迷思",
              subtitle: "區分歷史慣例與真實微觀載子",
              headers: ["比較項目", "傳統電流方向 (I)", "金屬中真實電子流 (e⁻)"],
              rows: [
                ["外電路流向", "電池正極 → 負極", "電池負極 → 正極（與電流相反！）"],
                ["固體金屬中會移動的粒子", "質子固定在晶格，絕不移動", "自由電子是唯一移動的帶電粒子"],
                ["電解質水溶液中", "正離子順電流方向移動", "負離子逆電流方向移動（正負離子皆移動）"]
              ],
              tip: "金屬導線只有電子動，水溶液則是正、負離子雙向移動！"
            },
            {
              title: "「電阻並聯越多，總電阻越大？」大陷阱",
              subtitle: "把並聯類比成高速公路「多開一條車道」",
              headers: ["操作方式", "總電阻變化", "電池總電流變化（電壓固定）"],
              rows: [
                ["多串聯一個電阻", "總電阻變大（R總 ＝ R₁ ＋ R₂）", "總電流變小"],
                ["多並聯一個電阻", "總電阻變小（路變寬，越並越小！）", "總電流變大（超載跳電主因！）"],
                ["導線不變，電壓加倍", "電阻不變（固有性質）", "電流隨之加倍（I ＝ V/R）"]
              ],
              tip: "記住：並聯＝多開一條車道讓車流更容易通過，所以總阻力（總電阻）變小、總車流（總電流）變大！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u1-q1",
              unitId: "jh9-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "一條金屬導線的橫截面在 1 分鐘內有 120 庫侖的電量通過，請問通過此導線的平均電流為多少安培？",
              options: [
                { label: "A", text: "0.5 A" },
                { label: "B", text: "2 A" },
                { label: "C", text: "60 A" },
                { label: "D", text: "120 A" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "時間須先換算為秒：1 分鐘 ＝ 60 秒。",
                  "電流 I ＝ Q / t ＝ 120 ÷ 60 ＝ 2 A。"
                ],
                conceptBasis: "電流定義 I ＝ Q / t，時間單位必須為秒（s）。",
                formula: "I ＝ 120 / 60 ＝ 2 A",
                optionAnalysis: {
                  A: "將分子與分母顛倒（60 / 120 ＝ 0.5）。",
                  B: "正確！120 C ÷ 60 s ＝ 2 A。",
                  C: "誤以為秒數即電流。",
                  D: "未將 1 分鐘換算成 60 秒，直接除以 1。"
                }
              }
            },
            {
              id: "jh9-2-u1-q2",
              unitId: "jh9-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "將兩個電阻值分別為 4 Ω 與 6 Ω 的電阻「串聯」後，接上 20 V 的直流電源。請問流過 4 Ω 電阻的電流與其兩端電壓各為何？",
              options: [
                { label: "A", text: "電流 2 A，電壓 8 V" },
                { label: "B", text: "電流 2 A，電壓 12 V" },
                { label: "C", text: "電流 5 A，電壓 20 V" },
                { label: "D", text: "電流 4 A，電壓 16 V" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "串聯總電阻 R總 ＝ 4 ＋ 6 ＝ 10 Ω。",
                  "串聯電流處處相等：I ＝ V / R總 ＝ 20 ÷ 10 ＝ 2 A。",
                  "4 Ω 電阻兩端電壓 V₁ ＝ I × R₁ ＝ 2 × 4 ＝ 8 V。"
                ],
                conceptBasis: "串聯 R總 ＝ R₁ ＋ R₂，電流處處相等且 V₁ ＝ IR₁。",
                formula: "I ＝ 20 / 10 ＝ 2 A；V₁ ＝ 2 × 4 ＝ 8 V",
                optionAnalysis: {
                  A: "正確！I ＝ 2 A、V₁ ＝ 8 V（另 6 Ω 分得 12 V）。",
                  B: "12 V 是 6 Ω 電阻兩端的電壓。",
                  C: "誤當作並聯電路計算（20 / 4 ＝ 5 A）。",
                  D: "總電阻計算錯誤。"
                }
              }
            },
            {
              id: "jh9-2-u1-q3",
              unitId: "jh9-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "將 6 Ω 與 3 Ω 兩電阻「並聯」後接上 12 V 電源，則兩電阻的等效總電阻與電源輸出的總電流分別為多少？",
              options: [
                { label: "A", text: "總電阻 9 Ω，總電流 1.33 A" },
                { label: "B", text: "總電阻 2 Ω，總電流 6 A" },
                { label: "C", text: "總電阻 2 Ω，總電流 2 A" },
                { label: "D", text: "總電阻 4.5 Ω，總電流 2.67 A" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "並聯等效電阻：1/R總 ＝ 1/6 ＋ 1/3 ＝ 3/6 ＝ 1/2 ⇒ R總 ＝ 2 Ω。",
                  "各支路電流：I₁ ＝ 12/6 ＝ 2 A，I₂ ＝ 12/3 ＝ 4 A；總電流 I ＝ 2 ＋ 4 ＝ 6 A（或直接 12/2 ＝ 6 A）。"
                ],
                conceptBasis: "並聯 1/R總 ＝ 1/R₁ ＋ 1/R₂，總電流等於各支路電流之和。",
                formula: "R總 ＝ (6 × 3)/(6 ＋ 3) ＝ 2 Ω；I總 ＝ 12 / 2 ＝ 6 A",
                optionAnalysis: {
                  A: "誤用串聯公式把電阻直接相加。",
                  B: "正確！總電阻 2 Ω、總電流 6 A。",
                  C: "2 A 僅為 6 Ω 支路的電流，漏加 3 Ω 支路的 4 A。",
                  D: "誤將兩電阻取算術平均 (6＋3)/2 ＝ 4.5 Ω。"
                }
              }
            },
            {
              id: "jh9-2-u1-q4",
              unitId: "jh9-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "一段均勻銅線原本長度為 L、截面積為 A、電阻為 5 Ω。若在溫度不變下將此銅線均勻拉長使其長度變為原來的 2 倍（體積維持不變），則拉長後銅線的電阻將變為多少歐姆？",
              options: [
                { label: "A", text: "2.5 Ω" },
                { label: "B", text: "10 Ω" },
                { label: "C", text: "15 Ω" },
                { label: "D", text: "20 Ω" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "體積 V ＝ L × A 固定，長度變為 2L 時，截面積必縮小為 ½A。",
                  "因電阻 R ∝ L / A，故新電阻 R' / R ＝ 2 / (½) ＝ 4 倍。",
                  "R' ＝ 5 × 4 ＝ 20 Ω。"
                ],
                conceptBasis: "體積固定均勻拉長 n 倍時，截面積變為 1/n，電阻變為 n² 倍。",
                formula: "R' ＝ 5 × 2² ＝ 20 Ω",
                optionAnalysis: {
                  A: "將長度與截面積影響方向弄反。",
                  B: "只考慮長度變 2 倍，忘記截面積同時減半。",
                  C: "倍率計算錯誤。",
                  D: "正確！L 變 2 倍且 A 變 ½，電阻增為 4 倍 ＝ 20 Ω。"
                }
              }
            },
            {
              id: "jh9-2-u1-q5",
              unitId: "jh9-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・惠斯同電橋",
              stem: "[超綱延伸] 在一惠斯同電橋電路中，上方兩橋臂串聯 R₁ ＝ 4 Ω 與 R₂ ＝ 6 Ω，下方兩橋臂串聯 R₃ ＝ 6 Ω 與 R₄ ＝ 9 Ω，中間連接一個 10 Ω 的電阻 R₅。請問此五電阻在左右兩端點之間的等效總電阻為多少歐姆？",
              options: [
                { label: "A", text: "6 Ω" },
                { label: "B", text: "10 Ω" },
                { label: "C", text: "15 Ω" },
                { label: "D", text: "25 Ω" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢驗平衡條件：R₁ × R₄ ＝ 4 × 9 ＝ 36；R₂ × R₃ ＝ 6 × 6 ＝ 36，兩者相等！",
                  "電橋平衡，中間 10 Ω 電阻無電流通過可直接移除。",
                  "上支路 4 ＋ 6 ＝ 10 Ω，下支路 6 ＋ 9 ＝ 15 Ω，兩者並聯：R總 ＝ (10 × 15)/(10 ＋ 15) ＝ 150/25 ＝ 6 Ω。"
                ],
                conceptBasis: "惠斯同電橋 R₁R₄ ＝ R₂R₃ 時中路斷開，簡化為上下兩支路並聯。",
                formula: "R總 ＝ (10 × 15) / (10 ＋ 15) ＝ 6 Ω",
                optionAnalysis: {
                  A: "正確！10 Ω 與 15 Ω 並聯得 6 Ω。",
                  B: "此僅為上支路電阻 10 Ω。",
                  C: "此僅為下支路電阻 15 Ω。",
                  D: "誤將上下支路直接相加。"
                }
              }
            },
            {
              id: "jh9-2-u1-q6",
              unitId: "jh9-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・電池內電阻",
              stem: "[超綱延伸] 一顆真實電池的電動勢 ε ＝ 9 V、內電阻 r ＝ 1 Ω。若將其外接一個 8 Ω 的定值電阻形成封閉迴路，則流過電路的電流與電池兩端的實際端電壓分別為何？",
              options: [
                { label: "A", text: "電流 1 A，端電壓 9 V" },
                { label: "B", text: "電流 1 A，端電壓 8 V" },
                { label: "C", text: "電流 1.125 A，端電壓 9 V" },
                { label: "D", text: "電流 1 A，端電壓 1 V" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "迴路總電阻 ＝ R外 ＋ r ＝ 8 ＋ 1 ＝ 9 Ω，故電流 I ＝ 9 ÷ 9 ＝ 1 A。",
                  "電池實際端電壓 V ＝ ε − Ir ＝ 9 − 1 × 1 ＝ 8 V（亦即外電阻兩端壓降 1 × 8 ＝ 8 V）。"
                ],
                conceptBasis: "真實電池端電壓 V ＝ ε − Ir，總電阻須計入內電阻 r。",
                formula: "I ＝ 9/(8＋1) ＝ 1 A；V ＝ 9 − 1×1 ＝ 8 V",
                optionAnalysis: {
                  A: "忘記扣除內電阻壓降 1 V。",
                  B: "正確！I ＝ 1 A、端電壓 8 V。",
                  C: "忽略內電阻 r，直接算成 9/8 ＝ 1.125 A。",
                  D: "1 V 為內電阻消耗掉的壓降，非外部端電壓。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 5: jh9-2-u2 (Ch5) ==================== */
        {
          id: "jh9-2-u2",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch5",
          title: "電功率、電流熱效應與電解電池",
          subtitle: "電能 E ＝ IVt、電功率 P ＝ IV ＝ I²R ＝ V²/R、用電安全、鋅銅電池與電解電鍍",
          examTags: ["電功率公式", "度數與電費", "保險絲安全", "鋅銅電池", "電解水", "電鍍硫酸銅"],
          summary:
            "本單元結合電能與電化學：先建立電能 E ＝ IVt 與電功率三公式（P ＝ IV ＝ I²R ＝ V²/R），認識 1 度電（1 kW·h ＝ 3.6×10⁶ J）與家用並聯超載跳電安全；再深入電流的化學效應——自發放電的「鋅銅電池（化學能→電能）」與通電分解的「電解水、電鍍銅（電能→化學能）」，銜接高中標準還原電位與法拉第電解定律。",
          seniorBridge: {
            title: "銜接高中化學：電化學標準還原電位 E° 與法拉第電解定量",
            desc: "將國中活性序判斷鋅銅電池正負極升級為標準還原電位表定量計算電池電壓，並以法拉第常數計算電解產物莫耳數。",
            href: "../../chem/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練電功率三公式、串並聯燈泡亮度比較、度數計算與家用電力安全。",
              quickCheck: "一台額定功率 1000 W 的吹風機每天吹 30 分鐘，連續使用 30 天共耗電幾度？",
              keyPoints: [
                {
                  heading: "電能（E ＝ IVt）、電功率三公式與「度」的換算",
                  content:
                    "電能 E ＝ QV ＝ IVt（單位：焦耳 J）；每秒消耗的電能稱為電功率 P ＝ E/t ＝ IV（單位：瓦特 W）。結合歐姆定律可寫成三大黃金公式：P ＝ IV ＝ I²R ＝ V²/R。串聯時電流 I 相同，用 P ＝ I²R（電阻越大越亮）；並聯時電壓 V 相同，用 P ＝ V²/R（電阻越小越亮！）。家庭電費的 1「度」電 ＝ 1 千瓦·小時（1 kW·h）＝ 1000 W × 3600 s ＝ 3.6 × 10⁶ J。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>=</mo><mi>I</mi><mi>V</mi><mo>=</mo><msup><mi>I</mi><mn>2</mn></msup><mi>R</mi><mo>=</mo><mfrac><msup><mi>V</mi><mn>2</mn></msup><mi>R</mi></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mn>1</mn><mspace width="0.2em"/><mtext>度</mtext><mo>=</mo><mn>1</mn><mspace width="0.2em"/><mtext>kW·h</mtext><mo>=</mo><mn>3.6</mn><mo>×</mo><msup><mn>10</mn><mn>6</mn></msup><mspace width="0.2em"/><mtext>J</mtext></mrow></math>',
                  svgCaption: "串聯看 I²R（R 大較亮）vs. 並聯看 V²/R（R 小較亮）與度數公式",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電功率串並聯亮度比較與度數換算圖">
  <defs>
    <linearGradient id="jhs9-u5-m1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#fef3c7"/>
      <stop offset="100%" stop-color="#fde68a"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">電功率比較策略：看電路接法選公式！</text>
  <rect x="20" y="46" width="212" height="128" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="248" y="46" width="212" height="128" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="20" y="186" width="440" height="54" rx="8" fill="url(#jhs9-u5-m1)" stroke="#d97706" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="126" y="72" font-weight="700" fill="#1e3a8a">串聯電路（電流 I 相同）</text>
    <text x="126" y="102" font-weight="700" fill="#1d4ed8">選用 P ＝ I²R</text>
    <text x="126" y="130" fill="#334155">P ∝ R（正比於電阻）</text>
    <text x="126" y="156" font-weight="700" fill="#dc2626">電阻越大的燈泡越亮！</text>
    <text x="354" y="72" font-weight="700" fill="#166534">並聯電路（電壓 V 相同）</text>
    <text x="354" y="102" font-weight="700" fill="#15803d">選用 P ＝ V² / R</text>
    <text x="354" y="130" fill="#334155">P ∝ 1/R（反比於電阻）</text>
    <text x="354" y="156" font-weight="700" fill="#dc2626">電阻越小的燈泡越亮！</text>
    <text x="240" y="210" font-weight="700" fill="#92400e">消耗度數 ＝ 功率 (kW) × 時間 (小時 hr)</text>
    <text x="240" y="230" font-size="11" fill="#78350f">例：1500 W (1.5 kW) 電暖器開 2 小時 ＝ 3 度電</text>
  </g>
</svg>`
                },
                {
                  heading: "電流熱效應與家庭配電用電安全（保險絲／無熔絲開關）",
                  content:
                    "電流通過具電阻的導線時會產生熱能（H ＝ I²Rt），稱為電流的熱效應（應用於電鍋、吹風機、烤箱）。台灣家庭用電為 110 V／220 V 交流電，各插座間採「並聯」設計使電器互不影響；但同一延長線並聯過多高功率電器時，總電流 I ＝ I₁ ＋ I₂ ＋ … 暴增，導線發熱量 I²Rt 劇增易走火！因此保險絲（低熔點合金）與無熔絲開關必須「串聯」在火線總開關處，超載時自動斷電保護。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>E</mi><mo>=</mo><msup><mi>I</mi><mn>2</mn></msup><mi>R</mi><mi>t</mi><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><msub><mi>I</mi><mtext>總</mtext></msub><mo>=</mo><mfrac><msub><mi>P</mi><mtext>總</mtext></msub><mi>V</mi></mfrac><mo>≤</mo><msub><mi>I</mi><mtext>安全上限</mtext></msub></mrow></math>',
                  svgCaption: "家庭配電安全：保險絲串聯於總迴路，插座並聯防超載與短路",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="家庭配電並聯與保險絲串聯安全圖">
  <defs>
    <marker id="jhs9-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">家庭用電安全：總開關／保險絲串聯，插座並聯</text>
  <rect x="30" y="88" width="66" height="60" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <line x1="96" y1="100" x2="140" y2="100" stroke="#dc2626" stroke-width="2.4"/>
  <rect x="140" y="88" width="68" height="24" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <line x1="208" y1="100" x2="420" y2="100" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="96" y1="138" x2="420" y2="138" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="264" y1="100" x2="264" y2="138" stroke="#334155" stroke-width="2"/>
  <rect x="240" y="109" width="48" height="20" rx="3" fill="#dbeafe" stroke="#1d4ed8"/>
  <line x1="364" y1="100" x2="364" y2="138" stroke="#334155" stroke-width="2"/>
  <rect x="340" y="109" width="48" height="20" rx="3" fill="#dcfce7" stroke="#15803d"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="63" y="114" font-weight="700" fill="#b91c1c">110 V</text>
    <text x="63" y="132" font-size="10.5" fill="#7f1d1d">交流電</text>
    <text x="174" y="104" font-weight="700" fill="#92400e">保險絲</text>
    <text x="174" y="76" font-weight="700" fill="#dc2626">串聯於火線</text>
    <text x="264" y="123" font-weight="700" fill="#1e40af">電鍋</text>
    <text x="364" y="123" font-weight="700" fill="#166534">吹風機</text>
    <text x="314" y="168" font-weight="700" fill="#0f172a">各電器並聯（皆為 110 V），總電流 I ＝ I₁ ＋ I₂</text>
    <text x="240" y="202" font-weight="700" fill="#dc2626">例：15 A 延長線上限功率 ＝ 110 V × 15 A ＝ 1650 W</text>
    <text x="240" y="226" font-size="10.5" fill="#475569">嚴禁以銅線或鐵絲取代保險絲（熔點過高無法熔斷保護）</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "透徹掌握鋅銅電池（負極氧化、正極還原、鹽橋方向）與電解水、電鍍銅的兩極反應。",
              quickCheck: "在鋅銅電池放電過程中，鋅片與銅片的質量各會變重還是變輕？電子流由哪一極流向哪一極？",
              keyPoints: [
                {
                  heading: "伏打電池與鋅銅電池（化學能 → 電能）",
                  content:
                    "活性較大的金屬易失去電子成為「負極（陽極，氧化）」，活性較小的金屬成為「正極（陰極，還原）」。在鋅銅電池中，活性 Zn ＞ Cu：(1) 負極（鋅片）：Zn → Zn²⁺ ＋ 2e⁻（鋅片溶解變輕，電子由此流出）；(2) 正極（銅片）：Cu²⁺ ＋ 2e⁻ → Cu（銅析出附著使銅片變重，硫酸銅藍色漸淡）；(3) 鹽橋（內裝 KNO₃ 等易溶強電解質）：正離子（K⁺）移向正極銅杯、負離子（NO₃⁻）移向負極鋅杯，以維持電中性並形成通路。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>總反應：</mtext><mtext>Zn</mtext><mo>+</mo><msup><mtext>Cu</mtext><mrow><mn>2</mn><mo>+</mo></mrow></msup><mo>→</mo><msup><mtext>Zn</mtext><mrow><mn>2</mn><mo>+</mo></mrow></msup><mo>+</mo><mtext>Cu</mtext><mspace width="0.8em"/><mo>(</mo><mtext>電子：Zn → Cu</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "鋅銅電池放電架構：Zn 失電子變輕、Cu 得電子變重、鹽橋維持電中性",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鋅銅電池放電與鹽橋離子移動示意圖">
  <defs>
    <marker id="jhs9-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">鋅銅電池（自發放電）：負極 Zn 變輕，正極 Cu 變重</text>
  <rect x="50" y="114" width="128" height="96" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
  <rect x="302" y="114" width="128" height="96" rx="4" fill="#dbeafe" stroke="#475569" stroke-width="2"/>
  <rect x="86" y="88" width="18" height="96" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
  <rect x="376" y="88" width="18" height="96" rx="2" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
  <path d="M150,140 L150,86 L330,86 L330,140" fill="none" stroke="#16a34a" stroke-width="12" stroke-linejoin="round"/>
  <path d="M150,140 L150,86 L330,86 L330,140" fill="none" stroke="#dcfce7" stroke-width="8" stroke-linejoin="round"/>
  <polyline points="95,88 95,54 385,54 385,88" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="185" y1="54" x2="295" y2="54" stroke="#2563eb" stroke-width="2.8" marker-end="url(#jhs9-u5-m3)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="240" y="46" font-weight="700" fill="#1d4ed8">電子流 e⁻（負極 Zn → 正極 Cu）</text>
    <text x="240" y="76" font-weight="700" fill="#15803d">鹽橋：NO₃⁻ 往左 ｜ K⁺ 往右</text>
    <text x="114" y="228" font-weight="700" fill="#334155">負極 Zn → Zn²⁺＋2e⁻ (變輕)</text>
    <text x="366" y="228" font-weight="700" fill="#c2410c">正極 Cu²⁺＋2e⁻ → Cu (變重)</text>
    <text x="114" y="200" font-size="10.5" fill="#475569">ZnSO₄ 溶液</text>
    <text x="366" y="200" font-size="10.5" fill="#1e40af">CuSO₄ (藍色變淡)</text>
  </g>
</svg>`
                },
                {
                  heading: "電流化學效應：電解水與硫酸銅電鍍（電能 → 化學能）",
                  content:
                    "電解須通入「直流電」使非自發化學反應發生。(1) 電解水（加少量 NaOH 助導電）：負極產生氫氣 H₂、正極產生氧氣 O₂，體積比（莫耳數比）恆為 H₂：O₂ ＝ 2：1（口訣：負氫二、正氧一）；(2) 欲在鐵湯匙上「鍍銅」：被鍍物（鐵湯匙）必須接電源「負極」（吸引 Cu²⁺ 還原析出），擬鍍金屬（純銅片）接電源「正極」（補充溶解為 Cu²⁺），電解液用硫酸銅 CuSO₄，全程溶液藍色濃度幾乎不變！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mn>2</mn><msub><mtext>H</mtext><mn>2</mn></msub><mtext>O</mtext><mover><mo>→</mo><mtext>通電</mtext></mover><mn>2</mn><msub><mtext>H</mtext><mn>2</mn></msub><mo>(</mo><mtext>負極</mtext><mo>)</mo><mo>+</mo><msub><mtext>O</mtext><mn>2</mn></msub><mo>(</mo><mtext>正極</mtext><mo>)</mo><mspace width="0.8em"/><mo>(</mo><mtext>體積比 2：1</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "電解水氣體體積比 H₂：O₂ ＝ 2：1，以及銅片電鍍正負極接法",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電解水與硫酸銅電鍍兩極接法對照圖">
  <defs>
    <linearGradient id="jhs9-u5-m4" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">電解必須用「直流電」：電解水 vs. 硫酸銅電鍍</text>
  <rect x="20" y="46" width="212" height="194" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="248" y="46" width="212" height="194" rx="8" fill="#fefce8" stroke="#d97706" stroke-width="1.5"/>
  <rect x="52" y="102" width="148" height="72" rx="4" fill="url(#jhs9-u5-m4)" stroke="#0284c7" stroke-width="1.6"/>
  <rect x="76" y="84" width="26" height="68" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
  <rect x="76" y="126" width="26" height="26" fill="#bae6fd"/>
  <rect x="150" y="84" width="26" height="68" rx="4" fill="#ffffff" stroke="#334155" stroke-width="1.5"/>
  <rect x="150" y="106" width="26" height="46" fill="#bae6fd"/>
  <rect x="280" y="102" width="148" height="72" rx="4" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.6"/>
  <rect x="304" y="90" width="18" height="64" rx="2" fill="#ea580c" stroke="#9a3412" stroke-width="1.6"/>
  <rect x="386" y="90" width="18" height="64" rx="6" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="126" y="68" font-weight="700" fill="#1e3a8a">電解水（負氫二、正氧一）</text>
    <text x="89" y="106" font-weight="700" fill="#2563eb">H₂</text>
    <text x="163" y="100" font-weight="700" fill="#dc2626">O₂</text>
    <text x="89" y="196" font-weight="700" fill="#1d4ed8">負極：2 體積</text>
    <text x="163" y="196" font-weight="700" fill="#dc2626">正極：1 體積</text>
    <text x="126" y="222" font-size="10.5" fill="#475569">H₂ 具爆鳴聲、O₂ 助燃</text>
    <text x="354" y="68" font-weight="700" fill="#92400e">鐵湯匙鍍銅（CuSO₄ 液）</text>
    <text x="313" y="196" font-weight="700" fill="#dc2626">正極：純銅片</text>
    <text x="395" y="196" font-weight="700" fill="#1d4ed8">負極：鐵湯匙</text>
    <text x="354" y="222" font-size="10.5" fill="#475569">銅溶解補進，溶液濃度不變</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中標準還原電位計算電池電動勢與電解定量莫耳電子計算 [超綱延伸]。",
              quickCheck: "[超綱延伸] 若電解硫酸銅溶液時通入 0.2 莫耳的電子，請問負極可析出多少莫耳的金屬銅？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 高中電化學先修：標準還原電位與電池電壓 E°",
                  content:
                    "高中化學以標準氫電極（0.00 V）為基準，測出各半反應的「標準還原電位 E°」：例如 Cu²⁺ ＋ 2e⁻ → Cu 的 E° ＝ ＋0.34 V；Zn²⁺ ＋ 2e⁻ → Zn 的 E° ＝ −0.76 V。數值越大代表越容易得電子（當正極還原），因此鋅銅電池的標準電動勢 E°電池 ＝ E°正 − E°負 ＝ (＋0.34) − (−0.76) ＝ 1.10 V！兩金屬還原電位差越大，組成的電池電壓越高。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msubsup><mi>E</mi><mtext>電池</mtext><mo>°</mo></msubsup><mo>=</mo><msubsup><mi>E</mi><mtext>正極</mtext><mo>°</mo></msubsup><mo>−</mo><msubsup><mi>E</mi><mtext>負極</mtext><mo>°</mo></msubsup><mo>=</mo><mn>0.34</mn><mo>−</mo><mo>(</mo><mo>−</mo><mn>0.76</mn><mo>)</mo><mo>=</mo><mn>1.10</mn><mspace width="0.2em"/><mtext>V</mtext></mrow></math>',
                  svgCaption: "標準還原電位數線：兩半電池電位差即為電池標準電壓 E°",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="標準還原電位計算電池電動勢數線圖">
  <defs>
    <marker id="jhs9-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 標準還原電位 E° 與鋅銅電池 1.10 V</text>
  <line x1="50" y1="136" x2="430" y2="136" stroke="#334155" stroke-width="2.4" marker-end="url(#jhs9-u5-m5)"/>
  <circle cx="110" cy="136" r="6" fill="#2563eb"/>
  <circle cx="240" cy="136" r="5" fill="#64748b"/>
  <circle cx="310" cy="136" r="6" fill="#ea580c"/>
  <circle cx="390" cy="136" r="6" fill="#dc2626"/>
  <line x1="110" y1="88" x2="310" y2="88" stroke="#16a34a" stroke-width="3"/>
  <line x1="110" y1="82" x2="110" y2="128" stroke="#2563eb" stroke-dasharray="4 4"/>
  <line x1="310" y1="82" x2="310" y2="128" stroke="#ea580c" stroke-dasharray="4 4"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="210" y="76" font-weight="700" fill="#15803d">鋅銅電池電壓 ΔE° ＝ 1.10 V</text>
    <text x="110" y="164" font-weight="700" fill="#1d4ed8">Zn²⁺/Zn</text>
    <text x="110" y="182" fill="#475569">−0.76 V</text>
    <text x="240" y="164" font-weight="700" fill="#475569">H⁺/H₂</text>
    <text x="240" y="182" fill="#475569">0.00 V</text>
    <text x="310" y="164" font-weight="700" fill="#c2410c">Cu²⁺/Cu</text>
    <text x="310" y="182" fill="#475569">+0.34 V</text>
    <text x="390" y="164" font-weight="700" fill="#dc2626">Ag⁺/Ag</text>
    <text x="390" y="182" fill="#475569">+0.80 V</text>
    <text x="240" y="224" font-weight="700" fill="#0f172a">E° 越小越易氧化（當負極）；E° 越大越易還原（當正極）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 法拉第電解定量與電子莫耳數守恆",
                  content:
                    "在電解池或串聯電池中，所有電極通過的「電子莫耳數（ne⁻ ＝ It / 96500）」必完全相等！由半反應係數即可算出產物莫耳數：例如還原 1 莫耳 Cu²⁺ 需 2 莫耳電子（Cu²⁺ ＋ 2e⁻ → Cu），而還原 1 莫耳 Ag⁺ 僅需 1 莫耳電子（Ag⁺ ＋ e⁻ → Ag）；因此通入相同電量時，析出的銀與銅莫耳數比為 2：1，電解水產生的 H₂ 與 O₂ 莫耳數比也正是因為電子得失平衡（4e⁻ 產生 2 H₂ 與 1 O₂）而恆為 2：1。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>n</mi><msup><mi>e</mi><mo>−</mo></msup></msub><mo>=</mo><mfrac><mrow><mi>I</mi><mo>·</mo><mi>t</mi></mrow><mn>96500</mn></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mn>4</mn><msup><mi>e</mi><mo>−</mo></msup><mo>↔</mo><mn>2</mn><msub><mtext>H</mtext><mn>2</mn></msub><mo>↔</mo><mn>1</mn><msub><mtext>O</mtext><mn>2</mn></msub><mo>↔</mo><mn>2</mn><mtext>Cu</mtext></mrow></math>',
                  svgCaption: "相同電量（4 mol 電子）下各半反應產物莫耳數定量對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="法拉第電解定量電子莫耳數對照圖">
  <defs>
    <linearGradient id="jhs9-u5-m6" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#eff6ff"/>
      <stop offset="100%" stop-color="#dbeafe"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 電解定量：通入 4 mol 電子時的產物比較</text>
  <rect x="130" y="46" width="220" height="36" rx="8" fill="url(#jhs9-u5-m6)" stroke="#2563eb" stroke-width="1.8"/>
  <rect x="26" y="114" width="132" height="96" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <rect x="174" y="114" width="132" height="96" rx="8" fill="#fefce8" stroke="#d97706" stroke-width="1.5"/>
  <rect x="322" y="114" width="132" height="96" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="240" y="69" font-weight="700" fill="#1e3a8a">通入電量 ＝ 4 mol e⁻（4 法拉第）</text>
    <text x="92" y="138" font-weight="700" fill="#166534">Ag⁺ ＋ e⁻ → Ag</text>
    <text x="92" y="166" font-weight="700" fill="#15803d">析出 4 mol Ag</text>
    <text x="92" y="192" font-size="10.5" fill="#475569">價數 1+</text>
    <text x="240" y="138" font-weight="700" fill="#92400e">Cu²⁺ ＋ 2e⁻ → Cu</text>
    <text x="240" y="166" font-weight="700" fill="#b45309">析出 2 mol Cu</text>
    <text x="240" y="192" font-size="10.5" fill="#475569">價數 2+</text>
    <text x="388" y="138" font-weight="700" fill="#b91c1c">電解水總平衡</text>
    <text x="388" y="166" font-weight="700" fill="#dc2626">2 mol H₂ ＋ 1 mol O₂</text>
    <text x="388" y="192" font-size="10.5" fill="#475569">體積比 2：1</text>
    <text x="240" y="236" font-weight="700" fill="#0f172a">口訣：相同電量下，析出金屬莫耳數與離子價數成反比！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "「110V 100W 燈泡」vs.「110V 40W 燈泡」誰電阻大？誰串聯較亮？",
              subtitle: "會考電功率最經典的反轉陷阱題",
              headers: ["比較項目", "110 V、100 W 燈泡", "110 V、40 W 燈泡"],
              rows: [
                ["燈絲電阻 R ＝ V²/P", "R ＝ 110²/100 ＝ 121 Ω（電阻較小！）", "R ＝ 110²/40 ＝ 302.5 Ω（電阻較大！）"],
                ["並聯接 110 V 時", "消耗 100 W，較亮", "消耗 40 W，較暗"],
                ["串聯接 110 V 時", "I 相同看 I²R → R 小反而較暗！", "I 相同看 I²R → R 大反而較亮！"]
              ],
              tip: "額定功率越大，電阻其實越「小」！因此兩燈改為「串聯」時，原本瓦數小的燈泡因為電阻大反而更亮！"
            },
            {
              title: "「電池放電」vs.「電解電鍍」正負極與能量轉換混淆",
              subtitle: "記住反應自發性與電極質量增減規律",
              headers: ["比較項目", "鋅銅電池（自發）", "硫酸銅電鍍銅（通直流電）"],
              rows: [
                ["能量轉換", "化學能 → 電能", "電能 → 化學能"],
                ["變重析出銅的一極", "正極（銅片變重）", "負極（被鍍物接負極變重！）"],
                ["CuSO₄ 藍色濃度變化", "Cu²⁺ 持續減少 → 藍色變淡", "正極銅片補進 Cu²⁺ → 藍色不變"]
              ],
              tip: "電鍍口訣：「負被正擬」——被鍍物接電源「負」極，擬鍍金屬片接電源「正」極！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u2-q1",
              unitId: "jh9-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "一台標示「110 V、880 W」的電烤箱在 110 V 插座正常運作時，通過的電流為多少安培？若連續使用 2 小時，共消耗幾度電？",
              options: [
                { label: "A", text: "電流 8 A，耗電 1.76 度" },
                { label: "B", text: "電流 8 A，耗電 1760 度" },
                { label: "C", text: "電流 0.125 A，耗電 1.76 度" },
                { label: "D", text: "電流 8 A，耗電 0.88 度" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "由 P ＝ IV ⇒ I ＝ P / V ＝ 880 ÷ 110 ＝ 8 A。",
                  "880 W ＝ 0.88 kW，使用 2 小時耗電 ＝ 0.88 kW × 2 hr ＝ 1.76 度（kW·h）。"
                ],
                conceptBasis: "I ＝ P/V；度數 ＝ 功率(kW) × 時間(hr)。",
                formula: "I ＝ 880/110 ＝ 8 A；度數 ＝ 0.88 × 2 ＝ 1.76 度",
                optionAnalysis: {
                  A: "正確！電流 8 A，耗電 1.76 度。",
                  B: "忘記將瓦特（W）除以 1000 換算為千瓦（kW）。",
                  C: "算成 V/P 而非 P/V。",
                  D: "忘記乘以使用時間 2 小時。"
                }
              }
            },
            {
              id: "jh9-2-u2-q2",
              unitId: "jh9-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "關於「電解水實驗」（於純水中加入少量氫氧化鈉以助導電，並接直流電源），下列敘述何者正確？",
              options: [
                { label: "A", text: "正極產生氫氣，負極產生氧氣" },
                { label: "B", text: "負極產生的氣體體積約為正極的 2 倍，點火有爆鳴聲" },
                { label: "C", text: "改接家用交流電可加快電解速率且兩極氣體更純" },
                { label: "D", text: "正極與負極產生的氣體質量比為 2：1" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "電解水反應 2H₂O → 2H₂（負極）＋ O₂（正極）。",
                  "負極產生氫氣 H₂（2 體積，具可燃爆鳴聲），正極產生氧氣 O₂（1 體積，具助燃性）。"
                ],
                conceptBasis: "電解水須用直流電，負極氫氣 2 體積、正極氧氣 1 體積。",
                formula: "V(H₂, 負極) ： V(O₂, 正極) ＝ 2 ： 1",
                optionAnalysis: {
                  A: "正負極產物寫反了（口訣：負氫二、正氧一）。",
                  B: "正確！負極產氫氣，體積為正極氧氣的 2 倍，點火有爆鳴聲。",
                  C: "交流電正負極每秒交替數十次，會導致兩極混雜氫氧氣無法分離。",
                  D: "2：1 是「體積比／莫耳數比」，質量比應為 (2×2)：(1×32) ＝ 1：8。"
                }
              }
            },
            {
              id: "jh9-2-u2-q3",
              unitId: "jh9-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "甲燈泡標示「110 V、100 W」，乙燈泡標示「110 V、50 W」（假設燈絲電阻不隨溫度改變）。若將甲、乙兩燈泡「串聯」後接上 110 V 電源，下列敘述何者正確？",
              options: [
                { label: "A", text: "甲燈電阻較大，故串聯時甲燈較亮" },
                { label: "B", text: "乙燈電阻較大，故串聯時乙燈較亮" },
                { label: "C", text: "兩燈電流相同，故兩燈亮度相同" },
                { label: "D", text: "兩燈總消耗功率為 150 W" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由 R ＝ V²/P 可知：額定電壓相同時，功率越小者電阻越大，故 R乙 ＝ 2 R甲。",
                  "串聯時電流 I 相同，由 P ＝ I²R 知實際消耗功率與電阻成正比，故乙燈實際功率為甲燈的 2 倍，乙燈較亮。"
                ],
                conceptBasis: "額定電壓相同時 R ∝ 1/P額；串聯時 P實 ＝ I²R ∝ R。",
                formula: "R乙 ＝ 2R甲 ⇒ 串聯時 P乙 ＝ 2P甲",
                optionAnalysis: {
                  A: "甲燈額定功率大，電阻反而較小。",
                  B: "正確！乙燈電阻大，串聯電流相同故 I²R 較大而較亮。",
                  C: "亮度取決於實際電功率而非單看電流。",
                  D: "150 W 是兩燈並聯接 110 V 時的總功率；串聯總電阻變大，總功率遠小於 50 W。"
                }
              }
            },
            {
              id: "jh9-2-u2-q4",
              unitId: "jh9-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考實驗題",
              stem: "小琳欲以硫酸銅水溶液對一支鐵湯匙進行「電鍍銅」實驗。下列關於電鍍裝置接法與實驗後變化的敘述，何者正確？",
              options: [
                { label: "A", text: "鐵湯匙接電源正極，純銅片接電源負極" },
                { label: "B", text: "鐵湯匙接電源負極，純銅片接電源正極，電鍍後銅片質量減輕" },
                { label: "C", text: "電鍍過程中硫酸銅溶液的藍色會明顯變淡至無色" },
                { label: "D", text: "電鍍時電子由正極純銅片經溶液直接游向鐵湯匙" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "口訣「負被正擬」：被鍍物鐵湯匙接電源負極（吸引 Cu²⁺ 還原析出），擬鍍純銅片接電源正極（氧化溶解補充 Cu²⁺）。",
                  "因此正極銅片質量減輕、負極鐵湯匙質量增加，溶液 Cu²⁺ 濃度與藍色幾乎維持不變。"
                ],
                conceptBasis: "電鍍時被鍍物接負極、擬鍍金屬接正極，溶液離子濃度守恆。",
                formula: "正極：Cu → Cu²⁺＋2e⁻；負極：Cu²⁺＋2e⁻ → Cu",
                optionAnalysis: {
                  A: "正負極接反會導致鐵湯匙被氧化溶解，無法鍍上銅。",
                  B: "正確！鐵湯匙接負極變重、銅片接正極變輕。",
                  C: "正極溶解補充的 Cu²⁺ 恰等於負極析出的量，藍色濃度不變。",
                  D: "電子只在外電路導線流動，水溶液內是靠離子移動導電。"
                }
              }
            },
            {
              id: "jh9-2-u2-q5",
              unitId: "jh9-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・標準還原電位",
              stem: "[超綱延伸] 已知兩半反應的標準還原電位分別為：Ag⁺ ＋ e⁻ → Ag（E° ＝ ＋0.80 V）與 Cu²⁺ ＋ 2e⁻ → Cu（E° ＝ ＋0.34 V）。若將銅片與銀片組成標準銅銀電池，則電池的負極與標準電動勢 E°電池 分別為何？",
              options: [
                { label: "A", text: "負極為銅片，E° ＝ 0.46 V" },
                { label: "B", text: "負極為銀片，E° ＝ 0.46 V" },
                { label: "C", text: "負極為銅片，E° ＝ 1.14 V" },
                { label: "D", text: "負極為銀片，E° ＝ 1.26 V" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "標準還原電位較小者（Cu：＋0.34 V ＜ Ag：＋0.80 V）較易氧化失電子，故銅片為負極、銀片為正極。",
                  "E°電池 ＝ E°正 − E°負 ＝ 0.80 − 0.34 ＝ 0.46 V（半反應平衡係數加倍時 E° 不必乘倍數）。"
                ],
                conceptBasis: "E°電池 ＝ E°正 − E°負，還原電位小者當負極。",
                formula: "E° ＝ 0.80 − 0.34 ＝ 0.46 V",
                optionAnalysis: {
                  A: "正確！銅當負極，電池電壓 0.46 V。",
                  B: "銀還原電位較大，應為正極。",
                  C: "誤將兩電位直接相加（0.80 ＋ 0.34 ＝ 1.14）。",
                  D: "誤將 Ag 半反應的 E° 乘以 2 再相減（1.60 − 0.34 ＝ 1.26）。"
                }
              }
            },
            {
              id: "jh9-2-u2-q6",
              unitId: "jh9-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・電解定量",
              stem: "[超綱延伸] 將裝有硝酸銀（AgNO₃）溶液與硫酸銅（CuSO₄）溶液的兩個電解槽「串聯」通直流電。一段時間後，測得硝酸銀槽負極析出 0.4 莫耳的銀（Ag），請問硫酸銅槽負極同時析出多少莫耳的銅（Cu）？",
              options: [
                { label: "A", text: "0.1 莫耳" },
                { label: "B", text: "0.2 莫耳" },
                { label: "C", text: "0.4 莫耳" },
                { label: "D", text: "0.8 莫耳" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "兩電解槽串聯，通過的總電子莫耳數相等。",
                  "Ag⁺ ＋ e⁻ → Ag，析出 0.4 mol Ag 代表通過 0.4 mol 電子。",
                  "Cu²⁺ ＋ 2e⁻ → Cu，每析出 1 mol Cu 需 2 mol 電子，故 0.4 mol 電子可析出 0.4 ÷ 2 ＝ 0.2 mol Cu。"
                ],
                conceptBasis: "串聯電解槽通過相同莫耳數電子，產物莫耳數與離子電荷數成反比。",
                formula: "n(Cu) ＝ n(e⁻)/2 ＝ 0.4 / 2 ＝ 0.2 mol",
                optionAnalysis: {
                  A: "多除以 2。",
                  B: "正確！0.4 mol 電子還原二價 Cu²⁺ 得 0.2 mol Cu。",
                  C: "忽略 Cu²⁺ 為二價離子需要兩個電子。",
                  D: "將比例乘反（0.4 × 2 ＝ 0.8）。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: jh9-2-u3 (Ch6) ==================== */
        {
          id: "jh9-2-u3",
          gradeId: "jh9",
          gradeLabel: "九年級",
          semesterId: "jh9-2",
          semesterLabel: "九下",
          bookLabel: "國中理化",
          track: "會考總複習",
          code: "Ch6",
          title: "電流磁效應、電磁感應與會考實驗探究總複習",
          subtitle: "安培右手定則、右手開掌定則（電動機）、法拉第電磁感應（發電機）與控制變因科學探究",
          examTags: ["安培右手", "電磁鐵", "右手開掌", "電動機與發電機", "電磁感應", "變因控制探究"],
          summary:
            "本單元統整九年級電磁學壓軸與會考科學探究：由厄斯特電流磁效應出發，精熟安培右手定則（長直導線與螺線管電磁鐵）、右手開掌定則（載流導線受磁力與馬達）以及法拉第電磁感應（發電機）；最後系統化整理會考跨科必考的「操縱變因、控制變因、應變變因」與實驗誤差判讀，並銜接高中冷次定律與勞倫茲力。",
          seniorBridge: {
            title: "銜接高中物理：冷次定律、法拉第定律 ε ＝ −NΔΦ/Δt 與勞倫茲力",
            desc: "將國中磁場變化產生感應電流的定性現象定量化為磁通量變化率，並延伸至帶電粒子在磁場中作圓周運動的勞倫茲力 F ＝ qvB。",
            href: "../../physics/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練磁力線性質、安培右手定則（長直導線與螺線管）及電磁鐵增強磁力的方法。",
              quickCheck: "水平長直導線正下方放一磁針，當導線通以由南向北的電流時，磁針 N 極會向東還是向西偏轉？",
              keyPoints: [
                {
                  heading: "電流磁效應與安培右手定則（長直導線／螺線管）",
                  content:
                    "1820 年厄斯特發現通電導線周圍會產生磁場（磁針偏轉）。(1) 長直導線：右手大拇指指向「電流方向（I）」，四指彎曲方向即為環繞導線的「同心圓磁場方向（B）」（注意磁針在導線「上方」或「下方」方向相反！）；(2) 螺旋形線圈（電磁鐵）：右手四指順著線圈「電流方向」握住，大拇指所指即為線圈內部磁場方向（N 極）。增加線圈匝數、增大電流、插入軟鐵棒皆可大幅增強電磁鐵磁力。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>長直導線：拇指</mtext><mo>→</mo><mi>I</mi><mo>,</mo><mspace width="0.3em"/><mtext>四指</mtext><mo>→</mo><mi>B</mi><mspace width="0.8em"/><mo>｜</mo><mspace width="0.8em"/><mtext>螺線管：四指</mtext><mo>→</mo><mi>I</mi><mo>,</mo><mspace width="0.3em"/><mtext>拇指</mtext><mo>→</mo><mtext>N極</mtext></mrow></math>',
                  svgCaption: "安培右手定則：長直導線同心圓磁場與螺線管電磁鐵 N/S 極判別",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="安培右手定則長直導線與螺線管磁場示意圖">
  <defs>
    <marker id="jhs9-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs9-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">安培右手定則：長直導線 vs. 螺線管電磁鐵</text>
  <rect x="18" y="44" width="210" height="196" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <rect x="246" y="44" width="216" height="196" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <ellipse cx="123" cy="132" rx="64" ry="22" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="123" y1="186" x2="123" y2="76" stroke="#dc2626" stroke-width="3" marker-end="url(#jhs9-u6-m1)"/>
  <line x1="88" y1="152" x2="112" y2="154" stroke="#2563eb" stroke-width="2.2" marker-end="url(#jhs9-u6-m2)"/>
  <rect x="294" y="108" width="120" height="44" rx="6" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/>
  <path d="M306,104 Q314,130 306,156 M326,104 Q334,130 326,156 M346,104 Q354,130 346,156 M366,104 Q374,130 366,156 M386,104 Q394,130 386,156" fill="none" stroke="#d97706" stroke-width="2.4"/>
  <line x1="274" y1="130" x2="436" y2="130" stroke="#16a34a" stroke-width="2.2" marker-end="url(#jhs9-u6-m2)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="123" y="64" font-weight="700" fill="#1e3a8a">長直載流導線</text>
    <text x="150" y="90" font-weight="700" fill="#dc2626">電流 I 向上</text>
    <text x="123" y="206" font-weight="700" fill="#1d4ed8">俯視：逆時針同心圓</text>
    <text x="123" y="226" font-size="10.5" fill="#475569">距導線越遠磁場越弱</text>
    <text x="354" y="64" font-weight="700" fill="#166534">螺線管電磁鐵</text>
    <text x="278" y="120" font-weight="700" fill="#2563eb">S 極</text>
    <text x="434" y="120" font-weight="700" fill="#dc2626">N 極</text>
    <text x="354" y="192" font-weight="700" fill="#15803d">增磁三法：增 I、增匝數、插軟鐵棒</text>
    <text x="354" y="216" font-size="10.5" fill="#475569">軟鐵斷電即消磁（鋼棒會留殘磁）</text>
  </g>
</svg>`
                },
                {
                  heading: "右手開掌定則（電動機）與法拉第電磁感應（發電機）",
                  content:
                    "「右手開掌定則」判斷載流導線在磁場中所受的磁力：大拇指指「電流 I」、四指指「磁場 B（N→S）」、掌心所推方向即為「受力 F」（注意：電流與磁場平行時受力為 0！），此即直流電動機（馬達，電能→力學能，需集電半環換向）的原理。相反地，1831 年法拉第發現「電磁感應」：只要穿過封閉線圈的「磁場發生變化」（如磁鐵插入、抽出或線圈轉動），就會產生感應電流，此即發電機（力學能→電能）的原理。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>電動機：電能</mtext><mo>→</mo><mtext>動能（右手開掌）</mtext><mspace width="0.8em"/><mo>｜</mo><mspace width="0.8em"/><mtext>發電機：動能</mtext><mo>→</mo><mtext>電能（磁場變化）</mtext></mrow></math>',
                  svgCaption: "右手開掌定則三向量互垂（I、B、F）與電動機／發電機能量轉換對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="右手開掌定則與電動機發電機比較示意圖">
  <defs>
    <marker id="jhs9-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs9-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs9-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">右手開掌定則（電動機）vs. 電磁感應（發電機）</text>
  <rect x="20" y="46" width="212" height="194" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <rect x="248" y="46" width="212" height="194" rx="8" fill="#fefce8" stroke="#d97706" stroke-width="1.5"/>
  <line x1="112" y1="158" x2="112" y2="94" stroke="#dc2626" stroke-width="2.8" marker-end="url(#jhs9-u6-m3)"/>
  <line x1="112" y1="158" x2="188" y2="158" stroke="#2563eb" stroke-width="2.8" marker-end="url(#jhs9-u6-m4)"/>
  <line x1="112" y1="158" x2="64" y2="194" stroke="#16a34a" stroke-width="2.8" marker-end="url(#jhs9-u6-m5)"/>
  <rect x="272" y="106" width="54" height="32" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
  <rect x="356" y="96" width="76" height="52" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
  <line x1="328" y1="122" x2="352" y2="122" stroke="#16a34a" stroke-width="2.5" marker-end="url(#jhs9-u6-m5)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="126" y="68" font-weight="700" fill="#1e3a8a">右手開掌定則（I、B、F 互垂）</text>
    <text x="132" y="96" font-weight="700" fill="#dc2626">大拇指：I</text>
    <text x="184" y="148" font-weight="700" fill="#1d4ed8">四指：B</text>
    <text x="64" y="212" font-weight="700" fill="#15803d">掌心：磁力 F</text>
    <text x="150" y="226" font-size="10.5" fill="#475569">I ∥ B 時 F ＝ 0</text>
    <text x="354" y="68" font-weight="700" fill="#92400e">法拉第電磁感應</text>
    <text x="299" y="126" font-weight="700" fill="#ffffff">N 極</text>
    <text x="394" y="126" font-weight="700" fill="#92400e">線圈＋G</text>
    <text x="354" y="176" font-weight="700" fill="#b45309">磁場「有變化」才有感應電流</text>
    <text x="354" y="200" font-size="10.5" fill="#475569">磁鐵靜止於線圈內 → I ＝ 0</text>
    <text x="354" y="222" font-size="10.5" fill="#dc2626">移動越快／匝數越多 → I 越大</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "精熟會考實驗探究核心：操縱／控制／應變三變因辨識、實驗組對照組與圖表推論。",
              quickCheck: "探究「電磁鐵纏繞匝數是否影響吸起迴紋針數」時，電流大小與軟鐵棒材質應屬於哪一種變因？",
              keyPoints: [
                {
                  heading: "會考科學探究核心：操縱、控制與應變三大變因",
                  content:
                    "108 課綱會考理化超過三分之一題目考查實驗設計與數據判讀。設計公平對照實驗必須嚴守「單一變因原則」：(1) 操縱變因（自變因）：研究者主動改變的唯一條件（畫在折線圖橫軸 X）；(2) 應變變因（依變因）：隨操縱變因改變而量測到的結果（畫在縱軸 Y）；(3) 控制變因：為了避免干擾而必須全程保持完全相同的其他所有條件。若兩組有兩個以上條件同時改變，則無法歸因推論！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>公平對照實驗</mtext><mo>⇔</mo><mtext>僅 1 個操縱變因 (X)</mtext><mo>+</mo><mtext>其餘全為控制變因</mtext><mo>→</mo><mtext>量測應變變因 (Y)</mtext></mrow></math>',
                  svgCaption: "科學探究變因黃金架構：固定控制變因、單一操縱 X、量測應變 Y",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="會考科學探究操縱控制應變變因架構圖">
  <defs>
    <marker id="jhs9-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">會考科學探究：三大變因判別與單一變因原則</text>
  <rect x="24" y="54" width="132" height="104" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <rect x="174" y="54" width="132" height="104" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <rect x="324" y="54" width="132" height="104" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <line x1="156" y1="106" x2="170" y2="106" stroke="#2563eb" stroke-width="2.4" marker-end="url(#jhs9-u6-m6)"/>
  <line x1="306" y1="106" x2="320" y2="106" stroke="#2563eb" stroke-width="2.4" marker-end="url(#jhs9-u6-m6)"/>
  <rect x="24" y="176" width="432" height="62" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="90" y="78" font-weight="700" fill="#1e3a8a">操縱變因 (X 軸)</text>
    <text x="90" y="104" fill="#1e40af">刻意改變的唯一因素</text>
    <text x="90" y="132" font-size="10.5" fill="#475569">例：線圈匝數</text>
    <text x="240" y="78" font-weight="700" fill="#92400e">控制變因（固定）</text>
    <text x="240" y="104" fill="#b45309">全程保持完全一致</text>
    <text x="240" y="132" font-size="10.5" fill="#475569">例：電流、鐵芯材質</text>
    <text x="390" y="78" font-weight="700" fill="#166534">應變變因 (Y 軸)</text>
    <text x="390" y="104" fill="#15803d">觀察量測的結果</text>
    <text x="390" y="132" font-size="10.5" fill="#475569">例：吸起迴紋針數</text>
    <text x="240" y="200" font-weight="700" fill="#dc2626">會考陷阱：若兩組同時改了「匝數」與「電流」，結論完全無效！</text>
    <text x="240" y="224" font-size="10.5" fill="#334155">重複量測取平均值可減少隨機誤差，但無法消除儀器歸零不準的系統誤差</text>
  </g>
</svg>`
                },
                {
                  heading: "會考跨單元圖表判讀與假說驗證流程",
                  content:
                    "面對會考實驗長文題組，快速解題四步驟：(1) 先看坐標軸名稱與單位（辨識操縱 X、應變 Y，小心單位換算）；(2) 檢查表格中哪些組別「只有一個欄位不同」，配對比較才符合控制變因；(3) 判斷圖形趨勢是正比（過原點直線）、線性遞增（不過原點）、反比曲線或達飽和平台；(4) 區分「實驗觀察事實」與「過度推論」（實驗數據未測量的範圍不可隨意斷言）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>讀圖四步：看軸單位</mtext><mo>→</mo><mtext>配對單一變因</mtext><mo>→</mo><mtext>判斜率截距</mtext><mo>→</mo><mtext>檢驗假說</mtext></mrow></math>',
                  svgCaption: "會考實驗圖表三大常見函數型態：正比、飽和平台與非原點截距",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="會考實驗數據圖表三種趨勢型態示意圖">
  <defs>
    <marker id="jhs9-u6-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">會考實驗數據圖表三大常見趨勢判讀</text>
  <rect x="18" y="46" width="140" height="192" rx="8" fill="#eff6ff" stroke="#93c5fd"/>
  <rect x="170" y="46" width="140" height="192" rx="8" fill="#f0fdf4" stroke="#86efac"/>
  <rect x="322" y="46" width="140" height="192" rx="8" fill="#fefce8" stroke="#fcd34d"/>
  <line x1="40" y1="158" x2="140" y2="158" stroke="#334155" stroke-width="1.8"/>
  <line x1="40" y1="158" x2="40" y2="82" stroke="#334155" stroke-width="1.8"/>
  <line x1="40" y1="158" x2="128" y2="90" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="192" y1="158" x2="292" y2="158" stroke="#334155" stroke-width="1.8"/>
  <line x1="192" y1="158" x2="192" y2="82" stroke="#334155" stroke-width="1.8"/>
  <line x1="192" y1="132" x2="280" y2="88" stroke="#16a34a" stroke-width="2.6"/>
  <line x1="344" y1="158" x2="444" y2="158" stroke="#334155" stroke-width="1.8"/>
  <line x1="344" y1="158" x2="344" y2="82" stroke="#334155" stroke-width="1.8"/>
  <polyline points="344,158 398,98 440,98" fill="none" stroke="#d97706" stroke-width="2.6"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="88" y="68" font-weight="700" fill="#1e3a8a">過原點斜直線</text>
    <text x="88" y="186" font-weight="700" fill="#1d4ed8">Y 與 X 成正比</text>
    <text x="88" y="208" font-size="10.5" fill="#475569">例：V ＝ IR、F ＝ ma</text>
    <text x="240" y="68" font-weight="700" fill="#166534">有縱軸截距</text>
    <text x="240" y="186" font-weight="700" fill="#15803d">非正比（有初始值）</text>
    <text x="240" y="208" font-size="10.5" fill="#475569">例：含空杯重或原長</text>
    <text x="392" y="68" font-weight="700" fill="#92400e">先增後水平</text>
    <text x="392" y="186" font-weight="700" fill="#b45309">達飽和或限量耗盡</text>
    <text x="392" y="208" font-size="10.5" fill="#475569">例：反應物用完、飽和</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "掌握冷次定律判斷感應電流方向，以及高中勞倫茲力 F ＝ qvB 帶電粒子偏轉 [超綱延伸]。",
              quickCheck: "[超綱延伸] 當條形磁鐵的 N 極快速「插入」螺線管右端時，螺線管右端會感應出 N 極還是 S 極來抵抗磁鐵靠近？",
              keyPoints: [
                {
                  heading: "[超綱延伸] 冷次定律（能量守恆之感應電流方向）",
                  content:
                    "法拉第發現電磁感應後，冷次提出判斷感應電流方向的鐵律——「冷次定律」：感應電流所產生的磁場，永遠「反抗」原本磁通量的變化（口訣：來拒去留！）。當磁鐵 N 極靠近線圈時，線圈近端感應出「N 極」排斥阻擋其靠近；當 N 極抽離時，近端改感應出「S 極」吸引留住它。這背後正是能量守恆：推動磁鐵克服排斥力所做的力學功，才轉化為線圈的電能！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>ε</mi><mo>=</mo><mo>−</mo><mi>N</mi><mfrac><mrow><mi>Δ</mi><mi>Φ</mi></mrow><mrow><mi>Δ</mi><mi>t</mi></mrow></mfrac><mspace width="0.8em"/><mo>(</mo><mtext>負號表反抗磁通量變化：來拒去留</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "冷次定律「來拒去留」：N 極插入時線圈產生 N 極排斥，抽出時產生 S 極吸引",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冷次定律來拒去留感應電流方向示意圖">
  <defs>
    <marker id="jhs9-u6-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs9-u6-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 冷次定律口訣：「來拒去留」（反抗磁通量變化）</text>
  <rect x="20" y="48" width="212" height="190" rx="8" fill="#fef2f2" stroke="#f87171" stroke-width="1.5"/>
  <rect x="248" y="48" width="212" height="190" rx="8" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.5"/>
  <rect x="38" y="106" width="54" height="28" rx="3" fill="#dc2626"/>
  <rect x="140" y="96" width="70" height="48" rx="5" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>
  <line x1="94" y1="120" x2="132" y2="120" stroke="#dc2626" stroke-width="2.5" marker-end="url(#jhs9-u6-m8)"/>
  <rect x="266" y="106" width="54" height="28" rx="3" fill="#dc2626"/>
  <rect x="368" y="96" width="70" height="48" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <line x1="356" y1="120" x2="324" y2="120" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jhs9-u6-m9)"/>
  <g class="svg-anno" font-size="11" text-anchor="middle">
    <text x="126" y="70" font-weight="700" fill="#b91c1c">情況一：N 極靠近（來拒）</text>
    <text x="65" y="124" font-weight="700" fill="#ffffff">N 極</text>
    <text x="175" y="124" font-weight="700" fill="#b91c1c">感應 N 極</text>
    <text x="126" y="176" font-weight="700" fill="#dc2626">線圈產生 N 極排斥磁鐵</text>
    <text x="126" y="202" font-size="10.5" fill="#475569">抵抗磁場增強（需施力推入）</text>
    <text x="354" y="70" font-weight="700" fill="#1e40af">情況二：N 極抽離（去留）</text>
    <text x="293" y="124" font-weight="700" fill="#ffffff">N 極</text>
    <text x="403" y="124" font-weight="700" fill="#1d4ed8">感應 S 極</text>
    <text x="354" y="176" font-weight="700" fill="#1d4ed8">線圈產生 S 極吸引磁鐵</text>
    <text x="354" y="202" font-size="10.5" fill="#475569">抵抗磁場減弱（需施力拉出）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 帶電粒子在磁場中的勞倫茲力（F ＝ qvB）",
                  content:
                    "載流導線受磁力（F ＝ ILB）的微觀本質，就是導線內每個移動電荷受到的「勞倫茲力」：當電荷量 q 的粒子以速度 v 垂直射入均勻磁場 B 時，受磁力 F ＝ qvB（正電荷用右手開掌，大拇指指 v；負電荷如電子則受力方向相反！）。由於磁力恆垂直速度（F ⊥ v），磁力永不做功、不改變粒子速率，僅作為向心力使帶電粒子在均勻磁場中作等速率圓周運動（質譜儀與極光原理）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>F</mi><mo>=</mo><mi>q</mi><mi>v</mi><mi>B</mi><mo>=</mo><mfrac><mrow><mi>m</mi><msup><mi>v</mi><mn>2</mn></msup></mrow><mi>R</mi></mfrac><mo>⇒</mo><mi>R</mi><mo>=</mo><mfrac><mrow><mi>m</mi><mi>v</mi></mrow><mrow><mi>q</mi><mi>B</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "帶電粒子垂直射入均勻磁場受勞倫茲力偏轉作等速圓周運動",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勞倫茲力F等於qvB帶電粒子磁場偏轉圖">
  <defs>
    <marker id="jhs9-u6-m10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L8,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 勞倫茲力 F ＝ qvB（正負電荷偏轉方向相反）</text>
  <rect x="128" y="48" width="224" height="156" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/>
  <line x1="44" y1="126" x2="128" y2="126" stroke="#334155" stroke-width="2.4" marker-end="url(#jhs9-u6-m10)"/>
  <path d="M128,126 A56,56 0 0,0 184,70" fill="none" stroke="#dc2626" stroke-width="2.8"/>
  <path d="M128,126 A56,56 0 0,1 184,182" fill="none" stroke="#2563eb" stroke-width="2.8"/>
  <g class="svg-anno" font-size="11.5" text-anchor="middle">
    <text x="82" y="114" font-weight="700" fill="#0f172a">入射 v</text>
    <text x="292" y="84" font-weight="700" fill="#475569">× × × ×</text>
    <text x="292" y="128" font-weight="700" fill="#475569">× 磁場 B 入紙面 ×</text>
    <text x="292" y="172" font-weight="700" fill="#475569">× × × ×</text>
    <text x="210" y="72" font-weight="700" fill="#dc2626">＋q 向上偏</text>
    <text x="210" y="190" font-weight="700" fill="#1d4ed8">−e 向下偏</text>
    <text x="240" y="232" font-weight="700" fill="#0f172a">磁力 F ⊥ v 永不做功 ⇒ 只改變粒子運動方向，速率不變！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "「安培右手定則」vs.「右手開掌定則」何時用哪一個？",
              subtitle: "記住：找磁場用握拳，找受力用開掌！",
              headers: ["定則名稱", "手勢與對應物理量", "適用題型"],
              rows: [
                ["安培右手定則（握拳）", "長直：拇指 I、四指 B；螺線管：四指 I、拇指 N", "求通電導線／電磁鐵周圍磁場方向與磁針偏轉"],
                ["右手開掌定則（攤開）", "大拇指 I、四指 B、掌心推力 F", "求通電導線在磁場中受磁力方向、馬達轉向"],
                ["法拉第電磁感應", "需磁場「變化」（相對運動）才產生感應電流", "發電機、磁鐵插入／抽出線圈檢流計偏轉"]
              ],
              tip: "看到「磁針偏轉」→ 安培右手握拳；看到「導線移動／馬達」→ 右手開掌；看到「檢流計／發電機」→ 電磁感應！"
            },
            {
              title: "「電磁感應只要有強磁鐵就有電流？」與「電子流用左手還是右手？」",
              subtitle: "破除電磁學兩大考前致命錯誤",
              headers: ["常見誤區", "正確觀念", "考試防呆口訣"],
              rows: [
                ["把超強磁鐵靜止放進線圈內會持續發電", "磁場沒有變化（ΔB ＝ 0），感應電流必為 0！", "「不動就沒電，越快電越大」"],
                ["電子流直接拿右手大拇指比", "右手定則皆以「傳統電流 I」為準，電子流方向相反！", "遇到電子流：先反轉方向當作 I，再比右手！"],
                ["實驗兩組同時改變兩個條件並下結論", "違反控制變因原則，無法歸因", "比對表格時，只挑「唯一欄位不同」的兩列！"]
              ],
              tip: "考卷若題幹寫「電子束由左向右射入」，立刻在圖上改畫「電流 I 由右向左」，再用右手開掌絕不出錯！"
            }
          ],
          questions: [
            {
              id: "jh9-2-u3-q1",
              unitId: "jh9-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "一條南北走向的水平長直導線正下方放有一具磁針。若導線通以「由南向北」的直流電（忽略地磁微弱影響），由上往下俯視，導線正下方的磁針 N 極將指向哪個方向？",
              options: [
                { label: "A", text: "東方" },
                { label: "B", text: "西方" },
                { label: "C", text: "北方" },
                { label: "D", text: "南方" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "以安培右手定則：右手大拇指指向北方（電流方向）。",
                  "四指在導線「上方」指向東方，繞到導線「正下方」時指向西方。",
                  "因此磁針 N 極將指向西方。"
                ],
                conceptBasis: "長直載流導線正上方與正下方的磁場方向相反。",
                formula: "I 向北 ⇒ 上方磁場向東，下方磁場向西",
                optionAnalysis: {
                  A: "東方是磁針置於導線「正上方」時的偏轉方向。",
                  B: "正確！由安培右手定則，導線正下方磁場向西。",
                  C: "磁場與導線垂直，不會與電流同向。",
                  D: "磁場不會指向南方。"
                }
              }
            },
            {
              id: "jh9-2-u3-q2",
              unitId: "jh9-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "會考基礎題",
              stem: "下列哪一項裝置的主要運作原理是利用「法拉第電磁感應（力學能轉為電能）」？",
              options: [
                { label: "A", text: "電風扇馬達" },
                { label: "B", text: "電磁鐵起重機" },
                { label: "C", text: "水力發電機" },
                { label: "D", text: "電熱水壺" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "法拉第電磁感應是利用磁場變化產生感應電流，將力學能轉為電能。",
                  "水力發電機藉由水流推動渦輪旋轉線圈切割磁力線發電，屬於電磁感應應用。"
                ],
                conceptBasis: "發電機＝電磁感應（動能→電能）；馬達＝載流導線受磁力（電能→動能）。",
                formula: "動能 → 電能（發電機）",
                optionAnalysis: {
                  A: "電風扇馬達是電動機，為電能轉動能（電流磁效應受磁力）。",
                  B: "電磁鐵是電流磁效應（螺線管產生磁場）。",
                  C: "正確！水力發電機利用電磁感應發電。",
                  D: "電熱水壺利用電流的熱效應。"
                }
              }
            },
            {
              id: "jh9-2-u3-q3",
              unitId: "jh9-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考精熟題",
              stem: "一條水平導線置於由「北指向南」的均勻磁場中，當導線通以「由西向東」的直流電時，依右手開掌定則，此導線所受的磁力方向為何？",
              options: [
                { label: "A", text: "鉛直向上" },
                { label: "B", text: "鉛直向下" },
                { label: "C", text: "水平向北" },
                { label: "D", text: "受力為零" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "攤開右手掌：大拇指指向東方（電流 I 方向），四指指向南方（磁場 B 方向）。",
                  "此時掌心朝向「鉛直向上」，故導線受向上的磁力作用。"
                ],
                conceptBasis: "右手開掌定則：大拇指 I、四指 B、掌心推力 F。",
                formula: "I(東) × B(南) ⇒ F(鉛直向上)",
                optionAnalysis: {
                  A: "正確！大拇指向東、四指向南，掌心向上。",
                  B: "鉛直向下是電流向西或磁場向北時的受力方向（或誤用左手）。",
                  C: "磁力必同時垂直於電流與磁場，不會向北。",
                  D: "僅當電流與磁場平行時受力才為零。"
                }
              }
            },
            {
              id: "jh9-2-u3-q4",
              unitId: "jh9-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "會考實驗探究",
              stem: "小哲想探究「電磁鐵纏繞匝數對磁力大小的影響」，設計了四組實驗：甲（20匝、1.5V、軟鐵棒）、乙（40匝、3.0V、軟鐵棒）、丙（40匝、1.5V、軟鐵棒）、丁（40匝、1.5V、塑膠棒）。他應該比較哪兩組實驗結果，才符合科學探究的控制變因原則？",
              options: [
                { label: "A", text: "甲與乙" },
                { label: "B", text: "甲與丙" },
                { label: "C", text: "乙與丙" },
                { label: "D", text: "丙與丁" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "題目要探究「纏繞匝數」的影響，故操縱變因必為「匝數」，而電壓與棒芯材質皆須作為控制變因保持完全相同。",
                  "比對四組：甲（20匝、1.5V、軟鐵棒）與丙（40匝、1.5V、軟鐵棒）只有匝數不同，其餘條件完全相同。"
                ],
                conceptBasis: "單一操縱變因原則：僅欲探究之因素不同，其餘控制變因須完全一致。",
                formula: "操縱：匝數（20 vs 40）｜控制：1.5 V、軟鐵棒",
                optionAnalysis: {
                  A: "甲與乙同時改變了匝數與電壓，無法歸因。",
                  B: "正確！甲與丙僅匝數不同，完全符合控制變因原則。",
                  C: "乙與丙比較的是「電壓（電流）」對磁力的影響。",
                  D: "丙與丁比較的是「棒芯材質（有無軟鐵棒）」對磁力的影響。"
                }
              }
            },
            {
              id: "jh9-2-u3-q5",
              unitId: "jh9-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・冷次定律",
              stem: "[超綱延伸] 將一根條形磁鐵的 S 極由右側快速「抽出」一個靜止的封閉螺線管時，依據冷次定律，螺線管右端會感應出何種磁極？此磁極與條形磁鐵之間是相吸還是相斥？",
              options: [
                { label: "A", text: "感應出 S 極，彼此相斥" },
                { label: "B", text: "感應出 N 極，彼此相吸" },
                { label: "C", text: "感應出 N 極，彼此相斥" },
                { label: "D", text: "不產生磁極，無交互作用" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依冷次定律口訣「來拒去留」：當磁鐵 S 極被「抽出（離去）」時，線圈會反抗其離去而產生吸引力留住它。",
                  "欲吸引 S 極，螺線管右端必感應出異性極「N 極」，彼此互相吸引。"
                ],
                conceptBasis: "冷次定律：感應磁場反抗磁通量變化（靠近相斥、遠離相吸）。",
                formula: "S 極抽出（去留）⇒ 近端感應 N 極相吸",
                optionAnalysis: {
                  A: "那是 S 極「靠近（插入）」時的排斥反應。",
                  B: "正確！去留原則 → 感應出 N 極吸引 S 極。",
                  C: "異性極（N 與 S）必為相吸而非相斥。",
                  D: "抽出過程磁通量發生變化，必產生感應電流與磁極。"
                }
              }
            },
            {
              id: "jh9-2-u3-q6",
              unitId: "jh9-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖銜接・勞倫茲力",
              stem: "[超綱延伸] 一束帶負電的電子以水平向右的速度垂直射入一個「垂直進入紙面」的均勻磁場中。依據勞倫茲力與右手開掌定則，這束電子進入磁場瞬間將朝哪個方向偏轉？",
              options: [
                { label: "A", text: "向上偏轉" },
                { label: "B", text: "向下偏轉" },
                { label: "C", text: "加速直線前進" },
                { label: "D", text: "減速直線前進" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "電子帶負電，向右運動等效於「傳統電流 I 向左」。",
                  "右手開掌：大拇指向左（I）、四指垂直進入紙面（B），此時掌心朝下，故電子受「向下」的磁力而向下偏轉。"
                ],
                conceptBasis: "負電荷運動方向與等效電流方向相反；磁力恆垂直速度只改變方向。",
                formula: "電子向右 ⇒ I 向左，B 入紙面 ⇒ F 向下",
                optionAnalysis: {
                  A: "向上偏轉是「正電荷」向右射入時的偏轉方向（忘記電子帶負電）。",
                  B: "正確！等效電流向左、磁場入紙面，右手掌心向下。",
                  C: "磁力恆垂直於速度，永不做功，無法使粒子加速。",
                  D: "磁力不會使粒子直線減速。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
