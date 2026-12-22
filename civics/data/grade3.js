/* 台灣高中公民與社會科 v2 — 高三選修公民 I & II (window.CIVICS_DATA_G3)
 * 100% 原創講義、題庫、詳解與互動 SVG（符合最新現行法規與 108 課綱）
 */
window.CIVICS_DATA_G3 = {
  gradeId: "c3",
  gradeLabel: "高三選修公民（經濟與法律進階）",
  semesters: [
    {
      semesterId: "c3-1",
      semesterLabel: "三上",
      bookTitle: "選修公民 I：現代社會與經濟進階",
      units: [
        {
          id: "c3-1-u1",
          gradeId: "c3",
          gradeLabel: "高三",
          semesterId: "c3-1",
          semesterLabel: "三上",
          bookLabel: "選修公民I",
          track: "選修I",
          code: "Ch1",
          title: "需求價格彈性、稅負歸宿與不完全競爭市場",
          subtitle: "彈性與總收益、從量稅分攤、四種市場結構與囚徒困境",
          examTags: ["分科測驗", "需求彈性", "租稅歸宿", "獨占定價", "賽局理論"],
          summary:
            "從需求價格彈性（Ed）出發，解析廠商漲降價對總收益（TR）的影響，進而探討政府課徵從量稅時買賣雙方的稅負歸宿；並比較完全競爭、獨占、寡占與獨占性競爭之特徵，最後延伸至寡占市場的囚徒困境與納許均衡。",
          lessons: {
            basic: {
              focus: "掌握需求價格彈性定義、五大彈性類型，以及四種市場結構的核心分類標準。",
              keyPoints: [
                {
                  heading: "需求價格彈性（Ed）與分類",
                  content:
                    "需求價格彈性衡量「價格變動 1% 時，需求量變動的百分比」，因需求法則價量呈反向變動，通常取絕對值表示。影響彈性的關鍵因素包括：替代品多寡（越多越有彈性）、支出占所得比例（越高越有彈性）、必需品或奢侈品（必需品彈性較小）、以及調整時間長短（長期彈性大於短期）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>E</mi><mi>d</mi></msub><mo>=</mo><mfenced open="|" close="|"><mfrac><mrow><mi>&#916;</mi><mi>Q</mi><mo>/</mo><msub><mi>Q</mi><mn>0</mn></msub></mrow><mrow><mi>&#916;</mi><mi>P</mi><mo>/</mo><msub><mi>P</mi><mn>0</mn></msub></mrow></mfrac></mfenced><mo>=</mo><mfenced open="|" close="|"><mfrac><mrow><mi>&#916;</mi><mi>Q</mi></mrow><mrow><mi>&#916;</mi><mi>P</mi></mrow></mfrac></mfenced><mo>&#215;</mo><mfrac><msub><mi>P</mi><mn>0</mn></msub><msub><mi>Q</mi><mn>0</mn></msub></mfrac></math>',
                  svgCaption: "需求曲線斜率與彈性直觀比較（彈性大較平緩、彈性小較陡峭）",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="需求價格彈性曲線比較圖">
  <defs>
    <marker id="civics-c3-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">需求價格彈性（Ed）幾何斜率比較</text>
  <line x1="65" y1="215" x2="65" y2="48" stroke="#475569" stroke-width="1.8" marker-end="url(#civics-c3-1-u1-b1-arr)"/>
  <line x1="65" y1="215" x2="265" y2="215" stroke="#475569" stroke-width="1.8" marker-end="url(#civics-c3-1-u1-b1-arr)"/>
  <text x="52" y="54" text-anchor="end" font-size="12" font-weight="700" fill="#334155">P</text>
  <text x="272" y="219" font-size="12" font-weight="700" fill="#334155">Q</text>
  <line x1="85" y1="90" x2="245" y2="145" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="120" y1="62" x2="180" y2="200" stroke="#dc2626" stroke-width="2.6"/>
  <circle cx="144" cy="110" r="4" fill="#0f172a"/>
  <g class="svg-anno">
    <text x="248" y="142" font-size="11" font-weight="700" fill="#2563eb">D1 (Ed &gt; 1)</text>
    <text x="184" y="196" font-size="11" font-weight="700" fill="#dc2626">D2 (Ed &lt; 1)</text>
    <rect x="305" y="52" width="152" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="381" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">五大彈性分類</text>
    <text x="316" y="96" font-size="11" fill="#2563eb">Ed = ∞：完全有彈性</text>
    <text x="316" y="118" font-size="11" fill="#1d4ed8">Ed &gt; 1：富有彈性</text>
    <text x="316" y="140" font-size="11" fill="#334155">Ed = 1：單一彈性</text>
    <text x="316" y="162" font-size="11" fill="#b91c1c">Ed &lt; 1：缺乏彈性</text>
    <text x="316" y="184" font-size="11" fill="#dc2626">Ed = 0：完全無彈性</text>
    <text x="381" y="205" text-anchor="middle" font-size="10" fill="#64748b">交點處較平緩者彈性大</text>
  </g>
  <text x="165" y="238" text-anchor="middle" font-size="11" fill="#475569">同一起點比較：斜率越緩，彈性越大</text>
</svg>`
                },
                {
                  heading: "四種市場結構光譜",
                  content:
                    "依「廠商數量」、「產品同質性」與「進出市場門檻」可將市場分為四類：完全競爭（農產品，價格接受者）、獨占性競爭（餐飲服飾，產品異質）、寡占（電信航空，少數廠商相互依存）與獨占（自然獨占如自來水，單一廠商具定價權）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>競爭程度：</mtext><mtext>完全競爭</mtext><mo>&gt;</mo><mtext>獨占性競爭</mtext><mo>&gt;</mo><mtext>寡占</mtext><mo>&gt;</mo><mtext>獨占</mtext></math>',
                  svgCaption: "四種市場結構之競爭程度與廠商定價權對照光譜",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="四種市場結構光譜圖">
  <defs>
    <linearGradient id="civics-c3-1-u1-b2-grad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#10b981"/>
      <stop offset="100%" stop-color="#ef4444"/>
    </linearGradient>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">四種市場結構光譜與特徵比較</text>
  <rect x="34" y="46" width="412" height="12" rx="6" fill="url(#civics-c3-1-u1-b2-grad)"/>
  <text x="34" y="74" font-size="10.5" font-weight="700" fill="#047857">← 競爭最高（價格接受者）</text>
  <text x="446" y="74" text-anchor="end" font-size="10.5" font-weight="700" fill="#b91c1c">定價權最高（價格決定者）→</text>
  <g class="svg-anno">
    <rect x="24" y="92" width="102" height="136" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="75" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">完全競爭</text>
    <text x="75" y="138" text-anchor="middle" font-size="10.5" fill="#334155">家數：極多</text>
    <text x="75" y="158" text-anchor="middle" font-size="10.5" fill="#334155">產品：完全同質</text>
    <text x="75" y="178" text-anchor="middle" font-size="10.5" fill="#334155">進出：自由</text>
    <text x="75" y="206" text-anchor="middle" font-size="10" fill="#047857">例：稻米、蔬菜</text>

    <rect x="134" y="92" width="102" height="136" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="185" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">獨占性競爭</text>
    <text x="185" y="138" text-anchor="middle" font-size="10.5" fill="#334155">家數：眾多</text>
    <text x="185" y="158" text-anchor="middle" font-size="10.5" fill="#334155">產品：異質差異</text>
    <text x="185" y="178" text-anchor="middle" font-size="10.5" fill="#334155">進出：容易</text>
    <text x="185" y="206" text-anchor="middle" font-size="10" fill="#1d4ed8">例：手搖飲、餐廳</text>

    <rect x="244" y="92" width="102" height="136" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="295" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">寡占市場</text>
    <text x="295" y="138" text-anchor="middle" font-size="10.5" fill="#334155">家數：少數幾家</text>
    <text x="295" y="158" text-anchor="middle" font-size="10.5" fill="#334155">產品：同或異質</text>
    <text x="295" y="178" text-anchor="middle" font-size="10.5" fill="#334155">進出：門檻高</text>
    <text x="295" y="206" text-anchor="middle" font-size="10" fill="#b45309">例：電信、超商</text>

    <rect x="354" y="92" width="102" height="136" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="405" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">獨占市場</text>
    <text x="405" y="138" text-anchor="middle" font-size="10.5" fill="#334155">家數：唯一一家</text>
    <text x="405" y="158" text-anchor="middle" font-size="10.5" fill="#334155">產品：無替代品</text>
    <text x="405" y="178" text-anchor="middle" font-size="10.5" fill="#334155">進出：極度困難</text>
    <text x="405" y="206" text-anchor="middle" font-size="10" fill="#b91c1c">例：台水、台電</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若某商品替代品極少且為日常必需品，其需求價格彈性通常小於 1（缺乏彈性）。"
            },
            standard: {
              focus: "運用需求彈性判斷總收益（TR）變動方向，並分析從量稅的實際租稅歸宿與無謂損失。",
              keyPoints: [
                {
                  heading: "需求價格彈性與總收益（TR = P × Q）",
                  content:
                    "當 Ed > 1（富有彈性）時，降價帶來的銷量增幅大於價格跌幅，故降價使總收益增加（薄利多銷）；當 Ed < 1（缺乏彈性）時，漲價造成的銷量減幅小於價格漲幅，故漲價使總收益增加（穀賤傷農即因農產品 Ed < 1，豐收價跌反使總收益減少）；當 Ed = 1 時總收益達最大。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>T</mi><mi>R</mi><mo>=</mo><mi>P</mi><mo>&#215;</mo><mi>Q</mi><mspace width="0.8em"/><mo>&#8658;</mo><mspace width="0.8em"/><mfrac><mrow><mi>&#916;</mi><mi>T</mi><mi>R</mi></mrow><mrow><mi>T</mi><mi>R</mi></mrow></mfrac><mo>&#8776;</mo><mfrac><mrow><mi>&#916;</mi><mi>P</mi></mrow><mi>P</mi></mfrac><mfenced><mrow><mn>1</mn><mo>-</mo><msub><mi>E</mi><mi>d</mi></msub></mrow></mfenced></math>',
                  svgCaption: "直線需求曲線上彈性區間與總收益（TR）拋物線對應關係",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="需求彈性與總收益對應圖">
  <defs>
    <marker id="civics-c3-1-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">直線需求曲線彈性區段與總收益（TR）變化</text>
  <line x1="55" y1="130" x2="55" y2="44" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u1-s1-arr)"/>
  <line x1="55" y1="130" x2="265" y2="130" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u1-s1-arr)"/>
  <text x="46" y="52" text-anchor="end" font-size="11" font-weight="700" fill="#334155">P</text>
  <text x="272" y="134" font-size="11" font-weight="700" fill="#334155">Q</text>
  <line x1="55" y1="54" x2="245" y2="130" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="150" cy="92" r="4" fill="#dc2626"/>
  <line x1="150" y1="92" x2="150" y2="232" stroke="#94a3b8" stroke-dasharray="4 3"/>

  <line x1="55" y1="232" x2="55" y2="154" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u1-s1-arr)"/>
  <line x1="55" y1="232" x2="265" y2="232" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u1-s1-arr)"/>
  <text x="48" y="162" text-anchor="end" font-size="11" font-weight="700" fill="#334155">TR</text>
  <text x="272" y="236" font-size="11" font-weight="700" fill="#334155">Q</text>
  <path d="M55,232 Q150,118 245,232" fill="none" stroke="#059669" stroke-width="2.4"/>
  <circle cx="150" cy="175" r="4" fill="#dc2626"/>

  <g class="svg-anno">
    <text x="106" y="68" font-size="10.5" font-weight="700" fill="#1d4ed8">Ed &gt; 1</text>
    <text x="160" y="88" font-size="10.5" font-weight="700" fill="#dc2626">Ed = 1 (中點)</text>
    <text x="196" y="122" font-size="10.5" font-weight="700" fill="#b45309">Ed &lt; 1</text>
    <text x="150" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">TR 最大值</text>
    <rect x="295" y="54" width="166" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="378" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">漲降價策略口訣</text>
    <text x="306" y="102" font-size="11" font-weight="700" fill="#1d4ed8">Ed &gt; 1（富有彈性）</text>
    <text x="306" y="120" font-size="10.5" fill="#334155">P 與 TR 反向變動</text>
    <text x="306" y="136" font-size="10.5" fill="#047857">→ 適合「降價促銷」</text>
    <text x="306" y="164" font-size="11" font-weight="700" fill="#dc2626">Ed &lt; 1（缺乏彈性）</text>
    <text x="306" y="182" font-size="10.5" fill="#334155">P 與 TR 同向變動</text>
    <text x="306" y="198" font-size="10.5" fill="#b91c1c">→ 適合「漲價增收」</text>
    <text x="306" y="220" font-size="10" fill="#64748b">例：豐收農產品「穀賤傷農」</text>
  </g>
</svg>`
                },
                {
                  heading: "從量稅的租稅歸宿與彈性法則",
                  content:
                    "無論法律規定向賣方或買方課徵每單位 t 元的從量稅，經濟上的實際稅負歸宿皆取決於供需彈性相對大小：彈性愈小的一方愈難逃離市場，因此分攤的稅負比例愈大。課稅同時會縮小均衡交易量，產生三角形的「無謂損失（DWL）」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mfrac><mtext>買方稅負</mtext><mtext>賣方稅負</mtext></mfrac><mo>=</mo><mfrac><msub><mi>E</mi><mi>s</mi></msub><msub><mi>E</mi><mi>d</mi></msub></mfrac><mspace width="0.8em"/><mo>,</mo><mspace width="0.8em"/><mi>D</mi><mi>W</mi><mi>L</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>&#215;</mo><mi>t</mi><mo>&#215;</mo><mfenced><mrow><msub><mi>Q</mi><mn>0</mn></msub><mo>-</mo><msub><mi>Q</mi><mn>1</mn></msub></mrow></mfenced></math>',
                  svgCaption: "對賣方課徵從量稅時之買賣雙方稅負歸宿與無謂損失（DWL）",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="從量稅租稅歸宿與無謂損失圖">
  <defs>
    <marker id="civics-c3-1-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">從量稅（t）之租稅歸宿與無謂損失（DWL）</text>
  <line x1="66" y1="216" x2="66" y2="48" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u1-s2-arr)"/>
  <line x1="66" y1="216" x2="275" y2="216" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u1-s2-arr)"/>
  <text x="56" y="54" text-anchor="end" font-size="11" font-weight="700" fill="#334155">P</text>
  <text x="282" y="220" font-size="11" font-weight="700" fill="#334155">Q</text>

  <rect x="66" y="96" width="94" height="38" fill="#bfdbfe" opacity="0.7"/>
  <rect x="66" y="134" width="94" height="24" fill="#fed7aa" opacity="0.8"/>
  <polygon points="160,96 196,134 160,158" fill="#fca5a5" opacity="0.85"/>

  <line x1="88" y1="62" x2="256" y2="198" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="90" y1="202" x2="246" y2="96" stroke="#059669" stroke-width="2.2"/>
  <line x1="90" y1="140" x2="232" y2="46" stroke="#0d9488" stroke-width="2.2" stroke-dasharray="5 3"/>

  <line x1="160" y1="96" x2="160" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>
  <line x1="196" y1="134" x2="196" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>
  <circle cx="196" cy="134" r="3.5" fill="#0f172a"/>
  <circle cx="160" cy="96" r="3.5" fill="#1d4ed8"/>
  <circle cx="160" cy="158" r="3.5" fill="#c2410c"/>

  <g class="svg-anno">
    <text x="60" y="100" text-anchor="end" font-size="10.5" fill="#1d4ed8">Pb</text>
    <text x="60" y="138" text-anchor="end" font-size="10.5" fill="#0f172a">P0</text>
    <text x="60" y="162" text-anchor="end" font-size="10.5" fill="#c2410c">Ps</text>
    <text x="160" y="232" text-anchor="middle" font-size="10.5" fill="#334155">Q1</text>
    <text x="196" y="232" text-anchor="middle" font-size="10.5" fill="#334155">Q0</text>
    <text x="113" y="119" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">買方稅負</text>
    <text x="113" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#9a3412">賣方稅負</text>
    <text x="172" y="134" font-size="9.5" font-weight="700" fill="#991b1b">DWL</text>
    <text x="236" y="54" font-size="10.5" font-weight="700" fill="#0d9488">S+t</text>
    <text x="250" y="100" font-size="10.5" font-weight="700" fill="#059669">S</text>
    <text x="258" y="196" font-size="10.5" font-weight="700" fill="#2563eb">D</text>

    <rect x="300" y="54" width="160" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="380" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">歸宿核心結論</text>
    <text x="310" y="100" font-size="10.5" fill="#334155">1. t = Pb - Ps</text>
    <text x="310" y="122" font-size="10.5" fill="#1d4ed8">2. 買方負擔：Pb - P0</text>
    <text x="310" y="144" font-size="10.5" fill="#c2410c">3. 賣方負擔：P0 - Ps</text>
    <text x="310" y="168" font-size="10.5" font-weight="700" fill="#0f172a">彈性愈小，稅負愈重</text>
    <text x="310" y="190" font-size="10" fill="#64748b">與法定納稅人無關</text>
    <text x="310" y="206" font-size="10" fill="#b91c1c">課稅必減量產生 DWL</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "香菸的需求彈性遠小於供給彈性，故政府調高菸稅時，絕大部分稅負會由消費者承擔。"
            },
            advanced: {
              focus: "分析獨占廠商 MR = MC 利潤極大化定價與無謂損失，並引入 [超綱延伸] 寡占囚徒困境與納許均衡。",
              keyPoints: [
                {
                  heading: "獨占定價（MR = MC）與社會福利損失",
                  content:
                    "獨占廠商面對負斜率市場需求曲線，欲多賣一單位須降低所有單位價格，故邊際收益線（MR）位於需求線（AR=D）下方且斜率為兩倍。獨占者依 MR = MC 決定產量 Qm，再對照需求線訂價 Pm（Pm > MC），導致產量低於社會最適（Qc）並產生無謂損失。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>P</mi><mo>=</mo><mi>a</mi><mo>-</mo><mi>b</mi><mi>Q</mi><mspace width="0.6em"/><mo>&#8658;</mo><mspace width="0.6em"/><mi>M</mi><mi>R</mi><mo>=</mo><mi>a</mi><mo>-</mo><mn>2</mn><mi>b</mi><mi>Q</mi><mo>=</mo><mi>M</mi><mi>C</mi></math>',
                  svgCaption: "獨占廠商 MR = MC 最適產量、超額利潤與無謂損失圖解",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="獨占市場定價與無謂損失圖">
  <defs>
    <marker id="civics-c3-1-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">獨占定價決策（MR = MC）與無謂損失</text>
  <line x1="64" y1="216" x2="64" y2="48" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u1-a1-arr)"/>
  <line x1="64" y1="216" x2="280" y2="216" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u1-a1-arr)"/>
  <text x="54" y="54" text-anchor="end" font-size="11" font-weight="700" fill="#334155">P</text>
  <text x="288" y="220" font-size="11" font-weight="700" fill="#334155">Q</text>

  <rect x="64" y="106" width="82" height="54" fill="#bbf7d0" opacity="0.65"/>
  <polygon points="146,106 228,160 146,160" fill="#fca5a5" opacity="0.8"/>

  <line x1="64" y1="52" x2="270" y2="188" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="64" y1="52" x2="178" y2="204" stroke="#7c3aed" stroke-width="2.2"/>
  <line x1="64" y1="160" x2="266" y2="160" stroke="#059669" stroke-width="2.2"/>
  <line x1="146" y1="106" x2="146" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>
  <line x1="228" y1="160" x2="228" y2="216" stroke="#64748b" stroke-dasharray="3 3"/>
  <circle cx="146" cy="106" r="3.5" fill="#1d4ed8"/>
  <circle cx="146" cy="160" r="3.5" fill="#7c3aed"/>
  <circle cx="228" cy="160" r="3.5" fill="#059669"/>

  <g class="svg-anno">
    <text x="58" y="110" text-anchor="end" font-size="10.5" font-weight="700" fill="#1d4ed8">Pm</text>
    <text x="58" y="164" text-anchor="end" font-size="10.5" font-weight="700" fill="#059669">MC</text>
    <text x="146" y="232" text-anchor="middle" font-size="10.5" fill="#334155">Qm</text>
    <text x="228" y="232" text-anchor="middle" font-size="10.5" fill="#334155">Qc</text>
    <text x="268" y="182" font-size="10.5" font-weight="700" fill="#2563eb">D=AR</text>
    <text x="182" y="206" font-size="10.5" font-weight="700" fill="#7c3aed">MR</text>
    <text x="105" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">獨占利潤</text>
    <text x="172" y="148" font-size="10" font-weight="700" fill="#991b1b">DWL</text>

    <rect x="306" y="54" width="156" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="384" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">獨占解題三步驟</text>
    <text x="316" y="102" font-size="10.5" fill="#334155">1. 求 MR = MC 得 Qm</text>
    <text x="316" y="124" font-size="10.5" fill="#334155">2. 代入需求線 D 得 Pm</text>
    <text x="316" y="146" font-size="10.5" fill="#334155">3. 利潤=(Pm-AC)×Qm</text>
    <text x="316" y="174" font-size="10.5" font-weight="700" fill="#b91c1c">Pm &gt; MC 且 Qm &lt; Qc</text>
    <text x="316" y="196" font-size="10" fill="#64748b">故獨占會造成資源配置</text>
    <text x="316" y="210" font-size="10" fill="#64748b">無效率（存在 DWL）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 寡占賽局：囚徒困境與納許均衡",
                  content:
                    "[超綱延伸] 寡占市場因少數廠商高度相互依存，常以賽局報償矩陣分析。在囚徒困境中，雙方各自選擇「優勢策略」（例如降價或背叛勾結）所達成的「納許均衡（Nash Equilibrium）」，雖然無人有單方面改變的誘因，但總體利潤卻劣於雙方合作維持高價的「柏拉圖最適」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>納許均衡：</mtext><msub><mi>u</mi><mi>i</mi></msub><mo>(</mo><msubsup><mi>s</mi><mi>i</mi><mo>*</mo></msubsup><mo>,</mo><msubsup><mi>s</mi><mrow><mo>-</mo><mi>i</mi></mrow><mo>*</mo></msubsup><mo>)</mo><mo>&#8805;</mo><msub><mi>u</mi><mi>i</mi></msub><mo>(</mo><msub><mi>s</mi><mi>i</mi></msub><mo>,</mo><msubsup><mi>s</mi><mrow><mo>-</mo><mi>i</mi></mrow><mo>*</mo></msubsup><mo>)</mo></math>',
                  svgCaption: "[超綱延伸] 雙占廠商定價賽局報償矩陣與納許均衡位置",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="囚徒困境與納許均衡報償矩陣">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 寡占價格戰：囚徒困境報償矩陣（單位：億元）</text>

  <text x="255" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">乙廠商策略</text>
  <text x="192" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">維持高價</text>
  <text x="318" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">降價搶市</text>

  <text x="58" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">甲廠商</text>
  <text x="108" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">維持高價</text>
  <text x="108" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">降價搶市</text>

  <rect x="132" y="84" width="124" height="58" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <rect x="256" y="84" width="124" height="58" fill="#ffffff" stroke="#94a3b8"/>
  <rect x="132" y="142" width="124" height="58" fill="#ffffff" stroke="#94a3b8"/>
  <rect x="256" y="142" width="124" height="58" fill="#fef2f2" stroke="#ef4444" stroke-width="2.2"/>

  <g class="svg-anno">
    <text x="194" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">(10, 10)</text>
    <text x="194" y="128" text-anchor="middle" font-size="10" fill="#047857">合作總利潤最大</text>
    <text x="318" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">(2, 14)</text>
    <text x="194" y="174" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">(14, 2)</text>
    <text x="318" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">(5, 5)</text>
    <text x="318" y="186" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">納許均衡 (優勢策略)</text>
  </g>
  <text x="240" y="222" text-anchor="middle" font-size="11" fill="#334155">註：(甲利潤, 乙利潤)。無論對方選什麼，「降價搶市」皆是各自的優勢策略。</text>
  <text x="240" y="240" text-anchor="middle" font-size="10.5" fill="#64748b">個人理性選擇導致集體次佳結果，亦說明卡特爾勾結天生具不穩定性。</text>
</svg>`
                }
              ],
              quickCheck: "獨占廠商不會在需求彈性 Ed < 1 的區段生產，因為該區段邊際收益 MR 為負值。"
            }
          },
          confusions: [
            {
              title: "需求曲線「斜率」與「需求價格彈性」之差異",
              compareTable: {
                headers: ["比較項目", "需求曲線斜率（ΔP/ΔQ）", "需求價格彈性（Ed）"],
                rows: [
                  ["定義", "價格變動量與需求量變動量之比", "需求量變動百分比與價格變動百分比之比"],
                  ["單位影響", "受計量單位（元/公斤或元/公克）影響", "無單位（純數值），可跨商品比較"],
                  ["直線上的變化", "負斜率直線上每一點斜率皆相同", "由左上向右下遞減（∞ → 1 → 0）"]
                ]
              },
              trapAlert: "切勿以為「同一條直線需求曲線各點彈性都一樣」！直線上半段 Ed > 1、中點 Ed = 1、下半段 Ed < 1。"
            },
            {
              title: "「獨占性競爭」與「寡占」之辨析",
              compareTable: {
                headers: ["比較項目", "獨占性競爭", "寡占市場"],
                rows: [
                  ["廠商數量", "眾多（個別市占率小）", "少數幾家（前幾大市占率極高）"],
                  ["策略互動", "各廠商獨立定價，不擔心引發全面報復", "高度相互依存，常出現跟進降價或價格僵固"],
                  ["進出門檻", "低（長期經濟利潤趨近於零）", "高（規模經濟、專利或特許執照）"]
                ]
              },
              trapAlert: "台灣便利商店或行動電信由少數大型集團主導，屬「寡占」而非「獨占性競爭」；街頭獨立手搖飲或小吃店才是獨占性競爭。"
            }
          ],
          questions: [
            {
              id: "civics-c3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "觀念基礎",
              stem: "若某商品價格由 100 元調漲至 110 元，導致市場需求量由 200 單位減少至 190 單位，則該商品在此區間的需求價格彈性（採原點法）最接近下列何者？",
              options: [
                { label: "A", text: "0.5（缺乏彈性）" },
                { label: "B", text: "1.0（單一彈性）" },
                { label: "C", text: "2.0（富有彈性）" },
                { label: "D", text: "0.25（高度缺乏彈性）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "計算價格變動百分比：(110 - 100) / 100 = +10%。",
                  "計算需求量變動百分比：(190 - 200) / 200 = -5%。",
                  "取絕對值相除：Ed = |-5% / 10%| = 0.5 < 1，屬於缺乏彈性。"
                ],
                conceptBasis: "需求價格彈性 Ed = |(%ΔQ) / (%ΔP)|，小於 1 代表缺乏彈性。",
                optionAnalysis: {
                  A: "正確：需求量減少 5% 除以價格上漲 10%，Ed = 0.5，屬缺乏彈性。",
                  B: "錯誤：單一彈性需需求量也減少 10%（降至 180 單位）。",
                  C: "錯誤：此為將分子分母顛倒（10% / 5%）所致的誤算。",
                  D: "錯誤：誤將變動量直接除以 400 或誤算比例所致。"
                }
              }
            },
            {
              id: "civics-c3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "市場結構",
              stem: "下列台灣常見產業中，何者最符合「獨占性競爭」市場的特徵？",
              options: [
                { label: "A", text: "自來水供應事業" },
                { label: "B", text: "全台各地林立的特色咖啡館與手搖飲店" },
                { label: "C", text: "國內三大行動電信營運商" },
                { label: "D", text: "批發市場中完全同質的大宗稻米交易" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "獨占性競爭具備「廠商眾多」、「產品異質化」、「進出容易」三大特徵。",
                  "特色咖啡館與手搖飲店品牌眾多、口味與裝潢具差異化且開業門檻相對低，最符合定義。"
                ],
                conceptBasis: "四種市場結構之分類標準（家數、產品同質性、進出門檻）。",
                optionAnalysis: {
                  A: "錯誤：自來水具高度管線規模經濟，屬於自然獨占。",
                  B: "正確：家數多、產品具差異化（非價格競爭激烈）且進出容易，為典型獨占性競爭。",
                  C: "錯誤：少數大型業者主導且進出門檻高（頻譜特許），屬寡占市場。",
                  D: "錯誤：家數多且產品同質，接近完全競爭市場。"
                }
              }
            },
            {
              id: "civics-c3-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "素養情境",
              stem: "某年氣候風調雨順導致高麗菜盛產，市場供給大幅增加、價格暴跌 40%，但消費者購買總量僅增加 15%，菜農整體總收益反而大幅縮水。此「穀賤傷農」現象最主要源於高麗菜具有下列何種特性？",
              options: [
                { label: "A", text: "需求價格彈性大於 1（富有彈性）" },
                { label: "B", text: "供給價格彈性等於無限大" },
                { label: "C", text: "需求價格彈性小於 1（缺乏彈性）" },
                { label: "D", text: "屬於所得彈性為負的劣等財" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "價格下跌 40%，需求量僅增加 15%，故 Ed = 15% / 40% = 0.375 < 1。",
                  "當 Ed < 1 時，價格下跌幅度大於銷量增加幅度，導致總收益 TR = P × Q 減少。"
                ],
                conceptBasis: "需求缺乏彈性（Ed < 1）時，價格與總收益呈同向變動。",
                optionAnalysis: {
                  A: "錯誤：若 Ed > 1，降價反而會讓總收益增加，不會出現穀賤傷農。",
                  B: "錯誤：農產品短期受栽種週期限制，供給彈性偏小而非無限大。",
                  C: "正確：民生物資與農產品需求缺乏彈性，豐收降價無法換得足夠銷量成長，使總收益下降。",
                  D: "錯誤：本題反映的是「價格變動」而非「所得變動」，與劣等財無關。"
                }
              }
            },
            {
              id: "civics-c3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "租稅歸宿",
              stem: "政府為抑制含糖飲料消費，決定對每瓶飲料向「製造商」課徵 10 元從量稅。已知該飲料的需求價格彈性為 0.4、供給價格彈性為 1.6。在市場達成新均衡後，下列關於租稅歸宿的敘述何者正確？",
              options: [
                { label: "A", text: "因法律規定向製造商課徵，故 10 元稅負全由製造商吸收" },
                { label: "B", text: "消費者與製造商各承擔 5 元" },
                { label: "C", text: "製造商承擔 8 元、消費者承擔 2 元" },
                { label: "D", text: "消費者承擔 8 元、製造商承擔 2 元" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "租稅歸宿公式：買方稅負 / 賣方稅負 = Es / Ed = 1.6 / 0.4 = 4 / 1。",
                  "買方分攤比例 = 4 / (4 + 1) = 80%，即 10 × 80% = 8 元。",
                  "賣方分攤比例 = 1 / (4 + 1) = 20%，即 10 × 20% = 2 元。"
                ],
                conceptBasis: "從量稅實際歸宿由供需彈性相對大小決定，彈性愈小者負擔愈重，與法定納稅義務人無關。",
                optionAnalysis: {
                  A: "錯誤：經濟歸宿不取決於法定課稅對象，僅在需求完全有彈性或供給完全無彈性時才全由賣方負擔。",
                  B: "錯誤：僅在 Ed = Es 時買賣雙方才會平分稅負。",
                  C: "錯誤：此為將買賣雙方分攤比例顛倒之結果。",
                  D: "正確：需求彈性（0.4）小於供給彈性（1.6），買方負擔 4/5 即 8 元，賣方負擔 1/5 即 2 元。"
                }
              }
            },
            {
              id: "civics-c3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "反向辨析",
              stem: "關於政府對一般正常財（非極端彈性）課徵從量稅後的市場福利影響，下列敘述何者「錯誤」？",
              options: [
                { label: "A", text: "市場均衡交易量必然較課稅前減少" },
                { label: "B", text: "消費者剩餘與生產者剩餘均會減少" },
                { label: "C", text: "課稅所產生的無謂損失（DWL）必定全數轉化為政府稅收" },
                { label: "D", text: "買方實際支付價格高於賣方實收價格，兩者差額等於單位稅額" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "課徵從量稅會打入價格楔子（Pb - Ps = t），使交易量縮減。",
                  "消費者與生產者減少的剩餘中，一部分轉為政府稅收，另一部分則因交易消失而憑空蒸發，成為無謂損失（DWL）。"
                ],
                conceptBasis: "從量稅福利分析：ΔCS + ΔPS + 稅收 = -DWL。",
                optionAnalysis: {
                  A: "不選（敘述正確）：只要供需非完全無彈性，課稅皆會使交易量減少。",
                  B: "不選（敘述正確）：買價上升使 CS 減少，賣方實收價下降使 PS 減少。",
                  C: "正確（本敘述錯誤）：無謂損失是因交易萎縮而憑空消失的社會福利，並不會轉化為政府稅收。",
                  D: "不選（敘述正確）：Pb - Ps = t 為從量稅的基本恆等式。"
                }
              }
            },
            {
              id: "civics-c3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "市場失靈",
              stem: "政府為防止自然獨占事業濫用市場力量訂定過高價格，常介入實施價格管制。若政府強制要求自然獨占廠商採「邊際成本定價法（P = MC）」，通常會面臨下列何種實務難題？",
              options: [
                { label: "A", text: "廠商因 P < AC 而產生虧損，需政府給予財政補貼才能持續營運" },
                { label: "B", text: "市場產量會比無管制獨占時更少，擴大無謂損失" },
                { label: "C", text: "廠商將獲得超額暴利，引發更多競爭者湧入市場" },
                { label: "D", text: "消費者剩餘會比未管制前大幅縮水" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "自然獨占具顯著規模經濟，在相關產量區間內平均成本（AC）持續遞減，因此邊際成本恆低於平均成本（MC < AC）。",
                  "若強制令 P = MC，則價格低於平均成本（P < AC），廠商必然虧損，必須仰賴政府補貼。"
                ],
                conceptBasis: "自然獨占之平均成本遞減特性與邊際成本定價法之困境。",
                optionAnalysis: {
                  A: "正確：規模經濟下 MC < AC，採 P = MC 雖能消除無謂損失，但廠商必然虧損而需政府補貼。",
                  B: "錯誤：P = MC 會使價格下降、產量增加至社會最適水準，消除無謂損失。",
                  C: "錯誤：此定價法會造成虧損而非超額利潤。",
                  D: "錯誤：降價增產會大幅提升消費者剩餘。"
                }
              }
            },
            {
              id: "civics-c3-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "某獨占廠商面對的市場需求函數為 P = 100 - 2Q，其邊際成本固定為 MC = 20（無固定成本）。若該廠商以利潤最大化為目標進行單一定價，其最適產量與最大利潤分別為何？",
              options: [
                { label: "A", text: "產量 40 單位，利潤 1,600 元" },
                { label: "B", text: "產量 20 單位，利潤 800 元" },
                { label: "C", text: "產量 25 單位，利潤 1,000 元" },
                { label: "D", text: "產量 20 單位，利潤 1,200 元" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由需求函數 P = 100 - 2Q，得總收益 TR = 100Q - 2Q²，故邊際收益 MR = 100 - 4Q。",
                  "令 MR = MC：100 - 4Q = 20 ⇒ 4Q = 80 ⇒ Qm = 20。",
                  "代回需求函數得定價 Pm = 100 - 2(20) = 60。",
                  "計算利潤：π = (Pm - MC) × Qm = (60 - 20) × 20 = 800 元。"
                ],
                conceptBasis: "獨占利潤最大化條件 MR = MC，且直線需求下 MR 斜率為需求線兩倍。",
                optionAnalysis: {
                  A: "錯誤：產量 40 為完全競爭均衡（P = MC），此時利潤為 0。",
                  B: "正確：MR = MC 解得 Q = 20、P = 60，最大利潤為 (60 - 20) × 20 = 800 元。",
                  C: "錯誤：產量 25 時 MR = 0 < MC = 20，未達利潤最大。",
                  D: "錯誤：1,200 元為總收益 TR = 60 × 20，尚未扣除總成本 20 × 20 = 400 元。"
                }
              }
            },
            {
              id: "civics-c3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱賽局",
              stem: "[超綱延伸] 甲、乙兩家寡占超商面臨「維持原價」或「降價促銷」的單次同時決策。若兩家皆維持原價各賺 10 億；皆降價各賺 6 億；若一家降價而另一家維持原價，降價者賺 13 億、維持原價者僅賺 3 億。此賽局的納許均衡結果為何？",
              options: [
                { label: "A", text: "兩家皆維持原價，各賺 10 億" },
                { label: "B", text: "甲降價、乙維持原價，分別賺 13 億與 3 億" },
                { label: "C", text: "兩家皆無優勢策略，故不存在純策略納許均衡" },
                { label: "D", text: "兩家皆降價促銷，各賺 6 億" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視甲的最適反應：若乙維持原價，甲選降價（13 > 10）；若乙降價，甲仍選降價（6 > 3）。故「降價」是甲的嚴格優勢策略。",
                  "賽局對稱，故「降價」亦為乙的嚴格優勢策略。",
                  "雙方同時選擇優勢策略達成（降價，降價）之納許均衡，各賺 6 億，陷入囚徒困境。"
                ],
                conceptBasis: "[超綱延伸] 囚徒困境與優勢策略納許均衡（Nash Equilibrium）。",
                optionAnalysis: {
                  A: "錯誤：此為雙方合作之柏拉圖最適，但任一方單方面降價可從 10 億增至 13 億，不具穩定性。",
                  B: "錯誤：此時維持原價的乙改採降價可從 3 億升至 6 億，故非均衡。",
                  C: "錯誤：雙方皆有明確的嚴格優勢策略「降價促銷」。",
                  D: "正確：雙方理性追求自身最大利益，最終落入（降價，降價）各賺 6 億的納許均衡。"
                }
              }
            }
          ]
        },
        {
          id: "c3-1-u2",
          gradeId: "c3",
          gradeLabel: "高三",
          semesterId: "c3-1",
          semesterLabel: "三上",
          bookLabel: "選修公民I",
          track: "選修I",
          code: "Ch2",
          title: "金融投資風險、勞動市場與所得分配進階",
          subtitle: "費雪實質利率、複利風險分散、基本工資供需與薪資差距",
          examTags: ["分科測驗", "費雪方程式", "72法則", "基本工資", "人力資本"],
          summary:
            "解析金融市場中的名目與實質利率換算、複利威力與投資組合風險分散原則；進而運用勞動供需模型評估法定基本工資（最低工資）的就業效果，並從人力資本、技能偏向型技術變遷與制度面探討薪資差距成因。",
          lessons: {
            basic: {
              focus: "區分常見金融投資工具的風險報酬光譜，並認識勞動市場中勞方（供給）與資方（需求）的角色定位。",
              keyPoints: [
                {
                  heading: "投資工具的風險與報酬權衡",
                  content:
                    "金融市場遵循「高報酬伴隨高風險」原則。銀行定存與公債違約風險低但預期報酬有限；股票與股票型 ETF 長期報酬較高但價格波動劇烈；期貨與選擇權具高槓桿特性，可能產生超額虧損。透過「分散投資（不要把雞蛋放在同一個籃子）」可有效降低個別公司的非系統性風險。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>報酬率</mtext><mo>=</mo><mfrac><mrow><mtext>期末價值</mtext><mo>-</mo><mtext>期初成本</mtext><mo>+</mo><mtext>配息</mtext></mrow><mtext>期初成本</mtext></mfrac><mo>&#215;</mo><mn>100</mn><mo>%</mo></math>',
                  svgCaption: "各類金融資產之風險與預期報酬定位圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="金融投資風險與報酬光譜圖">
  <defs>
    <marker id="civics-c3-1-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">金融投資工具：風險與預期報酬光譜</text>
  <line x1="68" y1="214" x2="68" y2="48" stroke="#475569" stroke-width="1.8" marker-end="url(#civics-c3-1-u2-b1-arr)"/>
  <line x1="68" y1="214" x2="438" y2="214" stroke="#475569" stroke-width="1.8" marker-end="url(#civics-c3-1-u2-b1-arr)"/>
  <text x="58" y="56" text-anchor="end" font-size="11" font-weight="700" fill="#334155">預期報酬</text>
  <text x="438" y="236" text-anchor="end" font-size="11" font-weight="700" fill="#334155">波動風險 →</text>

  <line x1="95" y1="194" x2="405" y2="68" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"/>
  <circle cx="110" cy="188" r="7" fill="#10b981"/>
  <circle cx="178" cy="160" r="7" fill="#0ea5e9"/>
  <circle cx="255" cy="129" r="7" fill="#3b82f6"/>
  <circle cx="326" cy="100" r="7" fill="#f59e0b"/>
  <circle cx="395" cy="72" r="7" fill="#ef4444"/>

  <g class="svg-anno">
    <text x="110" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">銀行定存</text>
    <text x="178" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">政府公債</text>
    <text x="255" y="149" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">指數型 ETF</text>
    <text x="326" y="120" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">單一個股</text>
    <text x="395" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">期貨/選擇權</text>
    <rect x="92" y="54" width="165" height="58" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="174" y="73" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">分散投資的界線</text>
    <text x="102" y="90" font-size="10" fill="#047857">✓ 可分散：非系統性風險</text>
    <text x="102" y="104" font-size="10" fill="#b91c1c">✗ 難分散：市場系統風險</text>
  </g>
</svg>`
                },
                {
                  heading: "勞動市場的供給者與需求者",
                  content:
                    "與商品市場相反，在勞動市場中，「勞工（家戶）」是勞動的供給者，願依較高工資提供更多工時（正斜率供給線 SL）；「企業（廠商）」是勞動的需求者，工資愈高則願僱用人數愈少（負斜率需求線 DL）。兩者交會決定市場均衡工資與就業量。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>勞動均衡：</mtext><msub><mi>L</mi><mi>S</mi></msub><mo>(</mo><msup><mi>W</mi><mo>*</mo></msup><mo>)</mo><mo>=</mo><msub><mi>L</mi><mi>D</mi></msub><mo>(</mo><msup><mi>W</mi><mo>*</mo></msup><mo>)</mo></math>',
                  svgCaption: "勞動市場供需角色對照與均衡工資決定",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="勞動市場供需均衡圖">
  <defs>
    <marker id="civics-c3-1-u2-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">勞動市場均衡：勞工供給（SL）與企業需求（DL）</text>
  <line x1="66" y1="214" x2="66" y2="50" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u2-b2-arr)"/>
  <line x1="66" y1="214" x2="270" y2="214" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u2-b2-arr)"/>
  <text x="56" y="56" text-anchor="end" font-size="11" font-weight="700" fill="#334155">工資 W</text>
  <text x="278" y="218" font-size="11" font-weight="700" fill="#334155">L</text>

  <line x1="90" y1="196" x2="246" y2="68" stroke="#059669" stroke-width="2.4"/>
  <line x1="90" y1="68" x2="246" y2="196" stroke="#2563eb" stroke-width="2.4"/>
  <line x1="66" y1="132" x2="168" y2="132" stroke="#64748b" stroke-dasharray="3 3"/>
  <line x1="168" y1="132" x2="168" y2="214" stroke="#64748b" stroke-dasharray="3 3"/>
  <circle cx="168" cy="132" r="4.5" fill="#dc2626"/>

  <g class="svg-anno">
    <text x="58" y="136" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">W*</text>
    <text x="168" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">L*</text>
    <text x="248" y="66" font-size="11" font-weight="700" fill="#059669">SL (勞工)</text>
    <text x="248" y="200" font-size="11" font-weight="700" fill="#2563eb">DL (企業)</text>
    <rect x="302" y="58" width="158" height="154" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="381" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">角色翻轉口訣</text>
    <text x="312" y="106" font-size="10.5" font-weight="700" fill="#059669">勞工 ＝ 勞動供給者</text>
    <text x="312" y="124" font-size="10" fill="#475569">出售時間與專業技能</text>
    <text x="312" y="152" font-size="10.5" font-weight="700" fill="#2563eb">企業 ＝ 勞動需求者</text>
    <text x="312" y="170" font-size="10" fill="#475569">屬「引申需求」（受產</text>
    <text x="312" y="186" font-size="10" fill="#475569">品市場景氣影響）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "分散投資組合可以大幅消除單一企業經營不善的「非系統性風險」，但無法完全消除金融海嘯或升息等「系統性風險」。"
            },
            standard: {
              focus: "熟練費雪方程式換算實質利率、運用 72 法則估算複利，並分析最低工資（價格下限）對勞動市場的影響。",
              keyPoints: [
                {
                  heading: "費雪方程式與 72 法則複利威力",
                  content:
                    "名目利率未扣除通貨膨脹侵蝕，唯有「實質利率」才代表真實購買力的增長。費雪方程式指出：實質利率約等於名目利率減去通膨率（r ≈ i - π）。若通膨率高於定存利率，將出現「負實質利率」。此外，利用「72 法則」（72 ÷ 年化報酬率%）可快速估算複利使本金翻倍所需年數。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>r</mi><mo>&#8776;</mo><mi>i</mi><mo>-</mo><mi>&#960;</mi><mspace width="0.8em"/><mo>(</mo><mtext>精確式：</mtext><mn>1</mn><mo>+</mo><mi>r</mi><mo>=</mo><mfrac><mrow><mn>1</mn><mo>+</mo><mi>i</mi></mrow><mrow><mn>1</mn><mo>+</mo><mi>&#960;</mi></mrow></mfrac><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>n</mi><mo>&#8776;</mo><mfrac><mn>72</mn><mi>R</mi></mfrac></math>',
                  svgCaption: "單利與複利成長曲線比較及費雪實質利率關係",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="複利成長與費雪方程式圖解">
  <defs>
    <marker id="civics-c3-1-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">複利指數成長（72 法則）與實質購買力</text>
  <line x1="60" y1="214" x2="60" y2="50" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u2-s1-arr)"/>
  <line x1="60" y1="214" x2="265" y2="214" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u2-s1-arr)"/>
  <text x="52" y="56" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">資產</text>
  <text x="272" y="218" font-size="10.5" font-weight="700" fill="#334155">年數</text>

  <path d="M60,188 Q158,176 248,66" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="60" y1="188" x2="248" y2="128" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3"/>

  <g class="svg-anno">
    <text x="206" y="76" font-size="11" font-weight="700" fill="#2563eb">複利成長</text>
    <text x="210" y="144" font-size="10.5" font-weight="700" fill="#475569">單利成長</text>
    <text x="64" y="232" font-size="10" fill="#64748b">本金 100 萬（年報酬 6%）</text>
    <rect x="292" y="52" width="170" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="377" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">72 法則翻倍對照</text>
    <text x="304" y="98" font-size="10.5" fill="#334155">年報酬 2% → 約 36 年</text>
    <text x="304" y="118" font-size="10.5" fill="#1d4ed8">年報酬 6% → 約 12 年</text>
    <text x="304" y="138" font-size="10.5" fill="#059669">年報酬 8% → 約 9 年</text>
    <line x1="304" y1="152" x2="450" y2="152" stroke="#e2e8f0"/>
    <text x="377" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">費雪實質利率</text>
    <text x="304" y="192" font-size="10.5" fill="#334155">i = 1.7%，π = 2.5%</text>
    <text x="304" y="210" font-size="10.5" font-weight="700" fill="#dc2626">r ≈ -0.8%（實質縮水）</text>
  </g>
</svg>`
                },
                {
                  heading: "最低工資（價格下限）之勞動市場分析",
                  content:
                    "政府依《最低工資法》訂定高於市場均衡工資（W*）的法定最低工資（Wmin），屬於「有效價格下限」。在完全競爭勞動市場下，工資上升會吸引更多勞工投入（供給量增至 LS），但企業因人事成本上升而縮減僱用（需求量減至 LD），兩者差額（LS - LD）即為非自願失業（超額供給）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>超額供給（失業量）</mtext><mo>=</mo><msub><mi>L</mi><mi>S</mi></msub><mo>(</mo><msub><mi>W</mi><mo>min</mo></msub><mo>)</mo><mo>-</mo><msub><mi>L</mi><mi>D</mi></msub><mo>(</mo><msub><mi>W</mi><mo>min</mo></msub><mo>)</mo></math>',
                  svgCaption: "法定最低工資高於均衡工資時之超額供給（失業）效果",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="最低工資價格下限分析圖">
  <defs>
    <marker id="civics-c3-1-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">最低工資（有效價格下限）之就業影響</text>
  <line x1="68" y1="214" x2="68" y2="50" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u2-s2-arr)"/>
  <line x1="68" y1="214" x2="282" y2="214" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u2-s2-arr)"/>
  <text x="58" y="56" text-anchor="end" font-size="11" font-weight="700" fill="#334155">W</text>
  <text x="288" y="218" font-size="11" font-weight="700" fill="#334155">L</text>

  <line x1="92" y1="196" x2="254" y2="68" stroke="#059669" stroke-width="2.2"/>
  <line x1="92" y1="68" x2="254" y2="196" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="68" y1="98" x2="262" y2="98" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="130" y1="98" x2="130" y2="214" stroke="#64748b" stroke-dasharray="3 3"/>
  <line x1="173" y1="132" x2="173" y2="214" stroke="#64748b" stroke-dasharray="3 3"/>
  <line x1="216" y1="98" x2="216" y2="214" stroke="#64748b" stroke-dasharray="3 3"/>
  <circle cx="130" cy="98" r="3.5" fill="#2563eb"/>
  <circle cx="216" cy="98" r="3.5" fill="#059669"/>
  <circle cx="173" cy="132" r="3.5" fill="#0f172a"/>

  <g class="svg-anno">
    <text x="60" y="102" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">Wmin</text>
    <text x="60" y="136" text-anchor="end" font-size="10.5" fill="#334155">W*</text>
    <text x="130" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2563eb">LD</text>
    <text x="173" y="232" text-anchor="middle" font-size="10.5" fill="#334155">L*</text>
    <text x="216" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">LS</text>
    <line x1="132" y1="88" x2="214" y2="88" stroke="#dc2626" stroke-width="2"/>
    <text x="173" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">失業（超額供給）</text>
    <text x="256" y="68" font-size="10.5" font-weight="700" fill="#059669">SL</text>
    <text x="256" y="198" font-size="10.5" font-weight="700" fill="#2563eb">DL</text>

    <rect x="304" y="54" width="158" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="383" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">實務政策爭辯</text>
    <text x="314" y="100" font-size="10.5" font-weight="700" fill="#047857">支持調漲觀點：</text>
    <text x="314" y="118" font-size="10" fill="#334155">• 保障邊際勞工基本生活</text>
    <text x="314" y="134" font-size="10" fill="#334155">• 抵銷買方獨占壓低薪資</text>
    <text x="314" y="160" font-size="10.5" font-weight="700" fill="#b91c1c">反對／審慎觀點：</text>
    <text x="314" y="178" font-size="10" fill="#334155">• 恐縮減低技術職缺（LD↓）</text>
    <text x="314" y="194" font-size="10" fill="#334155">• 加速企業改採自動化</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "若最低工資訂得比市場均衡工資還低（Wmin < W*），則屬於「無效價格下限」，不會改變實際均衡工資與就業量。"
            },
            advanced: {
              focus: "剖析人力資本與補償性薪資差距，並理解 [超綱延伸] 勞動市場買方獨占（Monopsony）與資本報酬率 r > g 現象。",
              keyPoints: [
                {
                  heading: "薪資差距的四大經濟成因",
                  content:
                    "勞動市場之所以存在顯著薪資差距，主要源自：(1) 人力資本差異（教育、專業訓練提升邊際產值）；(2) 補償性工資差異（高危險、夜班或惡劣環境須給予額外津貼）；(3) 技能偏向型技術變遷（AI 與數位化擴大高技術與低技術薪資鴻溝）；(4) 統計歧視與制度障礙（性別天花板、工會力量差異）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>競爭工資</mtext><mo>=</mo><msub><mrow><mi>M</mi><mi>R</mi><mi>P</mi></mrow><mi>L</mi></msub><mo>=</mo><mi>M</mi><mi>R</mi><mo>&#215;</mo><msub><mrow><mi>M</mi><mi>P</mi></mrow><mi>L</mi></msub></math>',
                  svgCaption: "影響個人與族群薪資差距之四大核心機制",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="薪資差距四大成因結構圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">勞動市場薪資差距之四大經濟成因</text>

  <g class="svg-anno">
    <rect x="26" y="48" width="206" height="86" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="129" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">1. 人力資本投資</text>
    <text x="38" y="92" font-size="10.5" fill="#334155">教育程度、證照與經驗累積</text>
    <text x="38" y="110" font-size="10.5" fill="#334155">提升邊際生產力（MPL）</text>
    <text x="38" y="126" font-size="10" fill="#1d4ed8">→ 形成學歷與專業薪資溢酬</text>

    <rect x="248" y="48" width="206" height="86" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="351" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">2. 補償性工資差異</text>
    <text x="260" y="92" font-size="10.5" fill="#334155">高風險、輪班、偏遠或高壓</text>
    <text x="260" y="110" font-size="10.5" fill="#334155">工作環境須額外加給補償</text>
    <text x="260" y="126" font-size="10" fill="#047857">→ 例：高空作業、大夜班津貼</text>

    <rect x="26" y="148" width="206" height="86" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="129" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">3. 技能偏向型技術變遷</text>
    <text x="38" y="192" font-size="10.5" fill="#334155">AI 與自動化取代例行性工作</text>
    <text x="38" y="210" font-size="10.5" fill="#334155">同時放大高階人才生產力</text>
    <text x="38" y="226" font-size="10" fill="#b45309">→ 勞動市場呈現 M 型化趨勢</text>

    <rect x="248" y="148" width="206" height="86" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="351" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">4. 勞動歧視與制度因素</text>
    <text x="260" y="192" font-size="10.5" fill="#334155">性別升遷玻璃天花板、種族</text>
    <text x="260" y="210" font-size="10.5" fill="#334155">偏見或工會集體協商力落差</text>
    <text x="260" y="226" font-size="10" fill="#b91c1c">→ 須賴性別平等工作法矯正</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 資本報酬率 r > g 與貧富差距擴大",
                  content:
                    "[超綱延伸] 經濟學家皮凱提（Thomas Piketty）指出，當長期資本報酬率（r，如股票、房產與債券收益）持續高於整體經濟成長率（g，大致反映薪資所得成長）時，繼承財富與資本利得的累積速度將快於勞動薪資，導致財富分配日趨集中；這也是各國討論遺產稅、資本利得稅與社會安全網改革的重要背景。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>r</mi><mo>&gt;</mo><mi>g</mi><mspace width="0.8em"/><mo>&#8658;</mo><mspace width="0.8em"/><mtext>資本所得占比上升、財富集中度擴大</mtext></math>',
                  svgCaption: "[超綱延伸] 資本報酬率（r）與經濟成長率（g）長期分化示意",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="資本報酬率大於經濟成長率圖解">
  <defs>
    <marker id="civics-c3-1-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 皮凱提 r &gt; g 與財富分配不均機制</text>
  <line x1="60" y1="214" x2="60" y2="52" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u2-a2-arr)"/>
  <line x1="60" y1="214" x2="275" y2="214" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-1-u2-a2-arr)"/>
  <text x="52" y="58" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">財富</text>
  <text x="282" y="218" font-size="10.5" font-weight="700" fill="#334155">時間</text>

  <path d="M60,188 Q165,160 258,64" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <path d="M60,188 Q165,176 258,136" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="230" y1="88" x2="230" y2="146" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 2"/>

  <g class="svg-anno">
    <text x="195" y="72" font-size="10.5" font-weight="700" fill="#dc2626">資本累積 (r ≈ 5%)</text>
    <text x="180" y="168" font-size="10.5" font-weight="700" fill="#2563eb">薪資成長 (g ≈ 2%)</text>
    <text x="236" y="122" font-size="10" font-weight="700" fill="#b45309">鴻溝擴大</text>

    <rect x="304" y="54" width="158" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="383" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">租稅重分配工具</text>
    <text x="314" y="102" font-size="10.5" fill="#334155">1. 累進綜合所得稅</text>
    <text x="314" y="124" font-size="10.5" fill="#334155">2. 遺產與贈與稅</text>
    <text x="314" y="146" font-size="10.5" fill="#334155">3. 房地合一資本利得稅</text>
    <text x="314" y="168" font-size="10.5" fill="#334155">4. 教育投資促進流動</text>
    <text x="314" y="198" font-size="10" fill="#64748b">平衡「效率」與「公平」</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "當單一雇主在偏遠地區擁有勞動市場的「買方獨占」力量時，適度設定最低工資反而可能同時提高工資與就業量。"
            }
          },
          confusions: [
            {
              title: "「系統性風險」與「非系統性風險」之區分",
              compareTable: {
                headers: ["比較項目", "系統性風險（市場風險）", "非系統性風險（個別風險）"],
                rows: [
                  ["影響範圍", "衝擊整體市場與絕大多數資產", "僅影響單一公司或特定產業"],
                  ["常見例子", "央行大幅升息、戰爭、全球金融危機", "公司掏空、工廠失火、新藥研發失敗"],
                  ["分散效果", "無法靠分散買進多檔股票完全消除", "可透過分散投資組合大幅降低"]
                ]
              },
              trapAlert: "買進追蹤大盤的指數型 ETF 能高度分散「非系統性風險」，但股市整體崩盤時仍會承受「系統性風險」。"
            },
            {
              title: "「名目利率」與「實質利率」之辨析",
              compareTable: {
                headers: ["比較項目", "名目利率（i）", "實質利率（r）"],
                rows: [
                  ["定義", "金融契約帳面標示的利率", "扣除物價通膨率後的真實購買力報酬"],
                  ["高通膨下的影響", "帳面利息金額不變", "實質利率下降甚至轉負，債權人受損"],
                  ["換算關係", "i ≈ r + π", "r ≈ i - π"]
                ]
              },
              trapAlert: "當預期之外的通貨膨脹發生時，因固定利率貸款的實質利率下降，對「債務人（借錢者）」有利、對「債權人（放款者）」不利。"
            }
          ],
          questions: [
            {
              id: "civics-c3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "金融理財",
              stem: "小華擔心單一科技股可能因財報暴雷而大跌，決定將資金改為分散投資涵蓋 50 家跨產業龍頭企業的指數型 ETF。此舉最主要能有效降低下列何種風險？",
              options: [
                { label: "A", text: "非系統性風險（個別公司風險）" },
                { label: "B", text: "系統性風險（整體市場風險）" },
                { label: "C", text: "全球通貨膨脹風險" },
                { label: "D", text: "中央銀行升息風險" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "單一公司財報暴雷屬於個別企業的「非系統性風險」。",
                  "透過跨產業分散持股（如指數型 ETF），個別公司的突發利空會被其他成分股稀釋，有效降低非系統性風險。"
                ],
                conceptBasis: "投資組合理論：分散投資可消除非系統性風險，但無法消除系統性風險。",
                optionAnalysis: {
                  A: "正確：分散投資多檔跨產業股票主要針對單一企業的經營風險（非系統性風險）。",
                  B: "錯誤：系統性風險影響整體大盤，無法單靠分散持股消除。",
                  C: "錯誤：通膨風險屬總體經濟系統性風險。",
                  D: "錯誤：央行升息衝擊整體金融市場，屬系統性風險。"
                }
              }
            },
            {
              id: "civics-c3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "勞動市場",
              stem: "在勞動市場的供需模型中，下列何種情況會導致市場的「勞動需求曲線」向右移動？",
              options: [
                { label: "A", text: "政府全面調高勞工法定最低工資" },
                { label: "B", text: "該產業產品在國際市場熱銷，訂單大幅湧入" },
                { label: "C", text: "大量高齡人口退休退出勞動市場" },
                { label: "D", text: "勞工普遍重視休閒，減少願意加班的意願" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "企業對勞動的需求屬於「引申需求」，源自市場對最終產品的需求。",
                  "產品熱銷使企業在各工資水準下都想僱用更多勞工，故勞動需求曲線右移。"
                ],
                conceptBasis: "勞動需求為引申需求；工資變動造成線上移動，非工資因素造成整條線移動。",
                optionAnalysis: {
                  A: "錯誤：工資變動僅造成沿著勞動需求曲線的「點移動」，不會使整條曲線右移。",
                  B: "正確：產品需求激增帶動企業擴張產能，使勞動需求曲線右移。",
                  C: "錯誤：人口退休影響的是「勞動供給曲線」左移。",
                  D: "錯誤：勞工偏好休閒減少工作意願，使「勞動供給曲線」左移。"
                }
              }
            },
            {
              id: "civics-c3-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "費雪計算",
              stem: "某年銀行一年期定存名目利率為 1.8%，但該年度消費者物價指數（CPI）年增率達 3.2%。依費雪方程式近似值推算，該年定存族的「實質利率」約為何？",
              options: [
                { label: "A", text: "+5.0%" },
                { label: "B", text: "+1.4%" },
                { label: "C", text: "-1.4%" },
                { label: "D", text: "-1.8%" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "依費雪方程式近似公式：實質利率 r ≈ 名目利率 i - 通膨率 π。",
                  "代入數值：r ≈ 1.8% - 3.2% = -1.4%。",
                  "實質利率為負，代表定存利息跑輸物價漲幅，購買力縮水。"
                ],
                conceptBasis: "費雪方程式 r ≈ i - π。",
                optionAnalysis: {
                  A: "錯誤：誤將名目利率與通膨率相加。",
                  B: "錯誤：誤將通膨率減去名目利率，導致正負號相反。",
                  C: "正確：1.8% - 3.2% = -1.4%，呈現負實質利率。",
                  D: "錯誤：忽略通膨率與名目利率之差額計算。"
                }
              }
            },
            {
              id: "civics-c3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "72法則",
              stem: "投資人將 100 萬元投入某檔年化複利報酬率穩定為 6% 的理財工具，若不計稅費與中途提領，依「72 法則」估算，該筆資產翻倍至 200 萬元以及成長至 400 萬元，大約分別需要幾年？",
              options: [
                { label: "A", text: "12 年與 36 年" },
                { label: "B", text: "12 年與 24 年" },
                { label: "C", text: "16 年與 32 年" },
                { label: "D", text: "10 年與 20 年" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依 72 法則，本金翻倍一次所需年數 ≈ 72 ÷ 6 = 12 年（100 萬 → 200 萬）。",
                  "由 200 萬再翻倍至 400 萬，依複利性質同樣需再過 12 年，累計共 12 + 12 = 24 年。"
                ],
                conceptBasis: "72 法則：翻倍年數 n ≈ 72 / R(%)，每過 n 年資產呈 2 倍成長。",
                optionAnalysis: {
                  A: "錯誤：36 年會翻倍三次（2³ = 8 倍，達 800 萬元），誤以單利線性思維推算。",
                  B: "正確：72 ÷ 6 = 12 年達 200 萬，再 12 年（共 24 年）達 400 萬。",
                  C: "錯誤：72 ÷ 6 為 12 而非 16。",
                  D: "錯誤：10 年翻倍對應的年化報酬率約為 7.2%。"
                }
              }
            },
            {
              id: "civics-c3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "最低工資",
              stem: "假設某完全競爭勞動市場的需求函數為 Ld = 100 - 2W，供給函數為 Ls = 3W - 50（W 為時薪百元，L 為千人）。若政府訂定最低時薪為 W = 36（即 360 元），則市場將會出現下列何種現象？",
              options: [
                { label: "A", text: "維持原均衡就業量 40 千人，無失業產生" },
                { label: "B", text: "出現勞動力短缺 30 千人" },
                { label: "C", text: "出現失業（超額供給）18 千人" },
                { label: "D", text: "出現失業（超額供給）30 千人" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "先求原均衡：100 - 2W = 3W - 50 ⇒ 5W = 150 ⇒ W* = 30，L* = 40 千人。",
                  "最低時薪 W = 36 > W* = 30，為有效價格下限。",
                  "代入 W = 36：Ld = 100 - 72 = 28 千人；Ls = 108 - 50 = 58 千人。",
                  "超額供給（失業量）= Ls - Ld = 58 - 28 = 30 千人。"
                ],
                conceptBasis: "有效價格下限（Wmin > W*）造成勞動超額供給（Ls - Ld）。",
                optionAnalysis: {
                  A: "錯誤：僅在 Wmin ≤ 30 時才為無效下限，本題 Wmin = 36 > 30。",
                  B: "錯誤：價格高於均衡會造成「超額供給（失業）」而非短缺。",
                  C: "錯誤：58 - 40 = 18 僅計入新增投入勞動力，漏計企業裁減的 40 - 28 = 12 千人。",
                  D: "正確：失業量等於供給量 58 千人減去需求量 28 千人，共 30 千人。"
                }
              }
            },
            {
              id: "civics-c3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "薪資差距",
              stem: "同為電氣工程技術人員，須頻繁搭乘直升機至外海風力發電機組高空搶修的離岸風電維運人員，其年薪遠高於陸上一般配電維修人員。此薪資落差最主要反映下列何種經濟概念？",
              options: [
                { label: "A", text: "補償性工資差異" },
                { label: "B", text: "統計性勞動歧視" },
                { label: "C", text: "自然獨占超額利潤" },
                { label: "D", text: "基本工資外溢效應" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "離岸風電高空搶修具有高風險、惡劣海象等非金錢負面工作條件。",
                  "企業須支付較高薪資以彌補勞工承受的風險與不適，稱為「補償性工資差異」。"
                ],
                conceptBasis: "補償性工資差異（Compensating Wage Differentials）。",
                optionAnalysis: {
                  A: "正確：針對高危險、艱苦工作環境所支付的額外薪資補償。",
                  B: "錯誤：統計歧視指雇主以群體平均特徵預斷個人能力，與本題工作環境風險無關。",
                  C: "錯誤：此為勞動市場工作條件差異，非商品市場獨占利潤。",
                  D: "錯誤：高技術專業年薪遠高於最低工資，非基本工資所致。"
                }
              }
            },
            {
              id: "civics-c3-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "反向辨析",
              stem: "關於台灣現行《最低工資法》與勞動市場政策之分析，下列敘述何者「錯誤」？",
              options: [
                { label: "A", text: "最低工資審議時須強制參採消費者物價指數（CPI）年增率" },
                { label: "B", text: "若某地區勞動市場屬企業「買方獨占」，適度調高最低工資仍可能增加就業量" },
                { label: "C", text: "若法定最低工資低於市場均衡工資，在完全競爭下必定會引發大量非自願失業" },
                { label: "D", text: "技能偏向型技術變遷可能使高學歷高技能者與低技能者的薪資差距進一步拉大" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "低於市場均衡工資的價格下限屬於「無效價格下限」，市場仍會在原均衡點成交，不會引發失業。",
                  "台灣《最低工資法》第 9 條明定消費者物價指數年增率為應參採指標。"
                ],
                conceptBasis: "有效／無效價格下限判別、最低工資法與買方獨占特例。",
                optionAnalysis: {
                  A: "不選（敘述正確）：我國《最低工資法》將 CPI 年增率列為法定應參採指標。",
                  B: "不選（敘述正確）：買方獨占下雇主刻意壓低工資與僱用量，適度價格下限可同時拉升工資與就業。",
                  C: "正確（本敘述錯誤）：最低工資若低於市場均衡工資即屬無效下限，不會造成失業。",
                  D: "不選（敘述正確）：數位化與 AI 往往增強高技能者產值並取代低技能例行工作，擴大薪資差距。"
                }
              }
            },
            {
              id: "civics-c3-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱分配",
              stem: "[超綱延伸] 經濟學家皮凱提（Thomas Piketty）在《二十一世紀資本論》中以「r > g」解釋當代貧富差距擴大的結構性趨勢。下列關於「r > g」的解讀與政策意涵，何者最為正確？",
              options: [
                { label: "A", text: "r 代表勞工平均薪資成長率，g 代表政府稅收成長率" },
                { label: "B", text: "解決 r > g 最直接有效的方法是全面廢除遺產稅與資本利得稅" },
                { label: "C", text: "此公式證明市場完全自由放任即可在長期自動弭平財富差距" },
                { label: "D", text: "當長期資本報酬率高於經濟成長率，財富繼承與資本利得累積將快於勞動所得，擴大分配不均" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "r 為資本平均報酬率（股利、租金、利息、資本利得），g 為經濟成長率（大致對應總體勞動所得成長）。",
                  "當 r > g 長期存在，既有資本的滾雪球速度超越受薪階級的努力儲蓄，導致財富愈趨集中。"
                ],
                conceptBasis: "[超綱延伸] 皮凱提 r > g 資本累積與財富分配不均理論。",
                optionAnalysis: {
                  A: "錯誤：r 是資本報酬率，g 是整體經濟成長率。",
                  B: "錯誤：廢除遺產稅與資本利得稅反而會加速財富世襲與集中。",
                  C: "錯誤：皮凱提正是主張市場機制本身無法自動收斂差距，須透過累進稅制與全球資本稅干預。",
                  D: "正確：資本收益增速長期超越經濟與薪資增速，是當代財富集中化的核心動力。"
                }
              }
            }
          ]
        },
        {
          id: "c3-1-u3",
          gradeId: "c3",
          gradeLabel: "高三",
          semesterId: "c3-1",
          semesterLabel: "三上",
          bookLabel: "選修公民I",
          track: "選修I",
          code: "Ch3",
          title: "全球化、國際經貿組織與永續經濟",
          subtitle: "歐盟 CBAM 碳邊境機制、國際收支與外匯存底、ESG 與循環經濟",
          examTags: ["分科測驗", "CBAM碳邊境", "國際收支帳", "外匯存底", "ESG永續"],
          summary:
            "探討全球化跨境供應鏈重組與歐盟「碳邊境調整機制（CBAM）」對高碳排出口產業的衝擊；掌握國際收支平衡表（經常帳、金融帳）與外匯存底的連動關係；並從 ESG 與循環經濟剖析企業永續轉型的經濟邏輯。",
          lessons: {
            basic: {
              focus: "認識全球化供應鏈與主要國際經貿組織，並理解 ESG 與循環經濟的核心內涵。",
              keyPoints: [
                {
                  heading: "全球價值鏈與主要國際經貿組織",
                  content:
                    "全球化促使企業依各國比較利益將研發、製造、組裝分散全球，形成「跨境供應鏈」（如台灣半導體代工居關鍵樞紐）。重要國際經貿組織包括：制定多邊貿易規則的 WTO（世界貿易組織）、維持國際匯率與收支穩定的 IMF（國際貨幣基金）、提供開發中國家長期建設貸款的 World Bank（世界銀行），以及區域整合的 CPTPP 與 RCEP。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>貿易自由化：</mtext><mtext>WTO（多邊）</mtext><mo>+</mo><mtext>CPTPP / RCEP（區域）</mtext></math>',
                  svgCaption: "三大國際經貿組織功能分工與全球價值鏈微笑曲線",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="國際經貿組織分工與全球價值鏈圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">主要國際經貿組織分工與跨境供應鏈</text>

  <g class="svg-anno">
    <rect x="24" y="46" width="136" height="82" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="92" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">WTO 世貿組織</text>
    <text x="92" y="90" text-anchor="middle" font-size="10.5" fill="#334155">降低關稅與貿易壁壘</text>
    <text x="92" y="108" text-anchor="middle" font-size="10.5" fill="#334155">最惠國與國民待遇</text>

    <rect x="172" y="46" width="136" height="82" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">IMF 國際貨幣基金</text>
    <text x="240" y="90" text-anchor="middle" font-size="10.5" fill="#334155">穩定國際金融匯率</text>
    <text x="240" y="108" text-anchor="middle" font-size="10.5" fill="#334155">短期國際收支紓困</text>

    <rect x="320" y="46" width="136" height="82" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="388" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">World Bank 世銀</text>
    <text x="388" y="90" text-anchor="middle" font-size="10.5" fill="#334155">長期基礎建設貸款</text>
    <text x="388" y="108" text-anchor="middle" font-size="10.5" fill="#334155">協助發展中國家減貧</text>
  </g>

  <rect x="24" y="144" width="432" height="94" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="240" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">全球價值鏈（微笑曲線）：附加價值分布</text>
  <path d="M56,178 Q240,236 424,178" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <g class="svg-anno">
    <circle cx="72" cy="183" r="4" fill="#1d4ed8"/>
    <circle cx="240" cy="207" r="4" fill="#dc2626"/>
    <circle cx="408" cy="183" r="4" fill="#059669"/>
    <text x="86" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">上游：研發專利</text>
    <text x="240" y="226" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">中游：代工組裝（毛利較低）</text>
    <text x="394" y="204" text-anchor="middle" font-size="10.5" font-weight="700" fill="#059669">下游：品牌通路</text>
  </g>
</svg>`
                },
                {
                  heading: "企業社會責任 ESG 與循環經濟",
                  content:
                    "ESG 代表「環境保護（E）」、「社會責任（S）」與「公司治理（G）」，是現代資本市場衡量企業永續競爭力的核心指標。相對於傳統「開採—製造—丟棄」的線性經濟，「循環經濟」強調從源頭減量、延長產品壽命、再生材料循環利用（如以租代買、模組化維修），將外部環境成本內部化。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>ESG</mtext><mo>=</mo><mtext>Environment</mtext><mo>+</mo><mtext>Social</mtext><mo>+</mo><mtext>Governance</mtext></math>',
                  svgCaption: "線性經濟與循環經濟流程對比及 ESG 三大支柱",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="ESG與循環經濟對照圖">
  <defs>
    <marker id="civics-c3-1-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#059669"/>
    </marker>
    <marker id="civics-c3-1-u3-b2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#94a3b8"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">線性經濟 vs. 循環經濟 與 ESG 三支柱</text>

  <rect x="24" y="44" width="432" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="38" y="64" font-size="11" font-weight="700" fill="#64748b">傳統線性經濟：</text>
  <text x="132" y="64" font-size="11" fill="#334155">開採原料</text>
  <line x1="184" y1="60" x2="210" y2="60" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#civics-c3-1-u3-b2-arr2)"/>
  <text x="218" y="64" font-size="11" fill="#334155">製造消費</text>
  <line x1="270" y1="60" x2="296" y2="60" stroke="#94a3b8" stroke-width="1.8" marker-end="url(#civics-c3-1-u3-b2-arr2)"/>
  <text x="304" y="64" font-size="11" font-weight="700" fill="#dc2626">廢棄掩埋（資源耗竭）</text>
  <text x="38" y="86" font-size="10.5" font-weight="700" fill="#059669">循環經濟升級：源頭減量 → 維修再利用 → 再生材料回流（零廢棄閉環）</text>

  <g class="svg-anno">
    <rect x="24" y="114" width="136" height="122" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="92" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">E 環境保護</text>
    <text x="34" y="160" font-size="10.5" fill="#334155">• 碳盤查與淨零減排</text>
    <text x="34" y="180" font-size="10.5" fill="#334155">• 再生能源（RE100）</text>
    <text x="34" y="200" font-size="10.5" fill="#334155">• 廢棄物循環利用</text>
    <text x="34" y="220" font-size="10" fill="#047857">防範「漂綠」虛報</text>

    <rect x="172" y="114" width="136" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">S 社會責任</text>
    <text x="182" y="160" font-size="10.5" fill="#334155">• 勞工安全與人權</text>
    <text x="182" y="180" font-size="10.5" fill="#334155">• 多元共融職場</text>
    <text x="182" y="200" font-size="10.5" fill="#334155">• 供應鏈盡職調查</text>
    <text x="182" y="220" font-size="10" fill="#1d4ed8">禁止血汗與強迫勞動</text>

    <rect x="320" y="114" width="136" height="122" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="388" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">G 公司治理</text>
    <text x="330" y="160" font-size="10.5" fill="#334155">• 董事會獨立透明</text>
    <text x="330" y="180" font-size="10.5" fill="#334155">• 反貪腐與內控稽核</text>
    <text x="330" y="200" font-size="10.5" fill="#334155">• 保障小股東權益</text>
    <text x="330" y="220" font-size="10" fill="#b45309">強化永續揭露報告</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「漂綠（Greenwashing）」是指企業誇大或虛假宣傳自身環保作為以誤導消費者與投資人的不實行銷。"
            },
            standard: {
              focus: "掌握歐盟 CBAM 碳邊境調整機制的運作與計費邏輯，以及國際收支帳（經常帳、金融帳）與外匯存底的連動。",
              keyPoints: [
                {
                  heading: "歐盟 CBAM 碳邊境調整機制與碳洩漏",
                  content:
                    "為防止高碳排企業外移至碳管制寬鬆國家生產再回銷歐盟（即「碳洩漏」），歐盟推動 CBAM（俗稱碳關稅），初期鎖定鋼鐵、鋁、水泥、肥料、電力與氫氣等高碳排產品。進口商須依產品碳含量購買 CBAM 憑證；若出口國（如台灣依《氣候變遷因應法》徵收碳費）已在本國繳納碳定價，可折抵差額。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>CBAM 應繳碳費</mtext><mo>=</mo><mtext>產品碳排量</mtext><mo>&#215;</mo><mfenced><mrow><msub><mi>P</mi><mtext>歐盟ETS</mtext></msub><mo>-</mo><msub><mi>P</mi><mtext>本國已繳</mtext></msub></mrow></mfenced></math>',
                  svgCaption: "歐盟 CBAM 碳邊境調整機制防範「碳洩漏」與差額折抵流程",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="歐盟CBAM碳邊境調整機制圖解">
  <defs>
    <marker id="civics-c3-1-u3-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">歐盟 CBAM 碳邊境調整機制與差額折抵</text>

  <rect x="24" y="54" width="124" height="96" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="86" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">出口國（如台灣）</text>
  <text x="86" y="98" text-anchor="middle" font-size="10.5" fill="#334155">高碳排產品出口</text>
  <text x="86" y="116" text-anchor="middle" font-size="10" fill="#475569">鋼鐵、鋁、水泥等</text>
  <text x="86" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">本國已繳碳費 P1</text>

  <line x1="148" y1="102" x2="180" y2="102" stroke="#2563eb" stroke-width="2" marker-end="url(#civics-c3-1-u3-s1-arr)"/>

  <rect x="184" y="54" width="118" height="96" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
  <text x="243" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">歐盟海關邊境</text>
  <text x="243" y="98" text-anchor="middle" font-size="10.5" fill="#334155">核對產品碳含量</text>
  <text x="243" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">購買 CBAM 憑證</text>
  <text x="243" y="136" text-anchor="middle" font-size="10" fill="#b91c1c">補繳差額 (P2 - P1)</text>

  <line x1="302" y1="102" x2="334" y2="102" stroke="#2563eb" stroke-width="2" marker-end="url(#civics-c3-1-u3-s1-arr)"/>

  <rect x="338" y="54" width="118" height="96" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="397" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">歐盟單一市場</text>
  <text x="397" y="98" text-anchor="middle" font-size="10.5" fill="#334155">境內 ETS 碳價 P2</text>
  <text x="397" y="118" text-anchor="middle" font-size="10" fill="#334155">內外碳成本一致</text>
  <text x="397" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">杜絕「碳洩漏」</text>

  <g class="svg-anno">
    <rect x="24" y="168" width="432" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">對台灣產業與政府之策略意義</text>
    <text x="38" y="208" font-size="10.5" fill="#334155">1. 台灣依《氣候變遷因應法》在國內課徵碳費，可將碳稅收留在國內支應減碳轉型。</text>
    <text x="38" y="226" font-size="10.5" fill="#334155">2. 企業加速低碳製程與綠電採購，將碳排外部成本內部化，轉化為綠色競爭力。</text>
  </g>
</svg>`
                },
                {
                  heading: "國際收支平衡表（BOP）與外匯存底",
                  content:
                    "國際收支帳記錄一國與外國在特定期間的所有經濟交易，分為「經常帳」（商品與服務進出口、初次與二次所得）、「資本帳」與「金融帳」（直接投資、證券投資等資本流動）。若經常帳大幅順差且大於金融帳淨流出，央行買入多餘外匯以穩定匯率時，將使「央行準備資產（外匯存底）」增加。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>經常帳</mtext><mo>+</mo><mtext>資本帳</mtext><mo>-</mo><mtext>金融帳淨流出</mtext><mo>=</mo><mi>&#916;</mi><mtext>央行準備資產</mtext></math>',
                  svgCaption: "國際收支帳三大帳戶與央行外匯存底變動關係",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="國際收支平衡表結構圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">國際收支平衡表（BOP）結構與台灣特徵</text>

  <g class="svg-anno">
    <rect x="24" y="46" width="206" height="104" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">經常帳（Current Account）</text>
    <text x="36" y="90" font-size="10.5" fill="#334155">• 商品貿易（出口 - 進口）</text>
    <text x="36" y="108" font-size="10.5" fill="#334155">• 服務貿易（旅遊、海空運）</text>
    <text x="36" y="126" font-size="10.5" fill="#334155">• 初次所得（股利利息）與移轉</text>
    <text x="36" y="143" font-size="10" font-weight="700" fill="#047857">台灣長期呈現大幅「順差」</text>

    <rect x="250" y="46" width="206" height="104" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">金融帳（Financial Account）</text>
    <text x="262" y="90" font-size="10.5" fill="#334155">• 直接投資（FDI 設廠併購）</text>
    <text x="262" y="108" font-size="10.5" fill="#334155">• 證券投資（買賣外國股債）</text>
    <text x="262" y="126" font-size="10.5" fill="#334155">• 其他投資（跨國存款放款）</text>
    <text x="262" y="143" font-size="10" font-weight="700" fill="#1d4ed8">壽險與民眾買海外資產 → 淨流出</text>

    <rect x="24" y="166" width="432" height="70" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="186" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">央行準備資產（外匯存底）之調節角色</text>
    <text x="36" y="206" font-size="10" fill="#334155">• 國際收支順差（外匯供過於求）→ 本幣升值壓力 → 央行買匯阻升 → 外匯存底增。</text>
    <text x="38" y="224" font-size="10.5" fill="#334155">• 注意：金融帳淨流出並非資金逃難，常與經常帳順差國海外投資配置自然對應。</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "台灣因貿易出超長期累積龐大經常帳順差，對應民間與壽險業投資海外股債，故金融帳長期呈現「淨資產增加（淨流出）」屬正常總體現象。"
            },
            advanced: {
              focus: "分析匯率變動對進出口的 J 曲線效應，以及 [超綱延伸] 綠色貿易壁壘與 WTO 非歧視原則之法理張力。",
              keyPoints: [
                {
                  heading: "匯率波動、購買力平價與進出口影響",
                  content:
                    "當新台幣相對美元「貶值」（例如由 1:30 變為 1:32），外國人買台灣商品變便宜，有利我國出口商提升價格競爭力並增加新台幣營收；但進口原物料與能源成本上升，容易引發「輸入型通貨膨脹」。反之，新台幣升值有利進口與出國旅遊，卻壓縮出口毛利。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>出口本幣營收</mtext><mo>=</mo><msub><mi>P</mi><mtext>外幣</mtext></msub><mo>&#215;</mo><mi>Q</mi><mo>&#215;</mo><mi>e</mi><mspace width="0.6em"/><mo>(</mo><mi>e</mi><mtext> 為外幣對本幣匯率</mtext><mo>)</mo></math>',
                  svgCaption: "本幣升值與貶值對出口、進口與物價之雙向影響",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="匯率升貶值經濟影響對照圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">新台幣升值 vs. 貶值之經貿效應對照</text>

  <g class="svg-anno">
    <rect x="24" y="48" width="206" height="186" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="127" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">新台幣升值（32 → 30）</text>
    <text x="36" y="98" font-size="10.5" fill="#047857">✓ 有利進口商（成本降）</text>
    <text x="36" y="118" font-size="10.5" fill="#047857">✓ 有利出國旅遊與留學</text>
    <text x="36" y="138" font-size="10.5" fill="#047857">✓ 舒緩輸入型通膨壓力</text>
    <line x1="36" y1="154" x2="218" y2="154" stroke="#bfdbfe"/>
    <text x="36" y="174" font-size="10.5" fill="#b91c1c">✗ 不利出口價格競爭力</text>
    <text x="36" y="194" font-size="10.5" fill="#b91c1c">✗ 出口商美元換回台幣縮水</text>
    <text x="36" y="216" font-size="10" fill="#475569">（匯兌損失風險上升）</text>

    <rect x="250" y="48" width="206" height="186" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="353" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">新台幣貶值（30 → 32）</text>
    <text x="262" y="98" font-size="10.5" fill="#047857">✓ 有利出口商（外幣報價降）</text>
    <text x="262" y="118" font-size="10.5" fill="#047857">✓ 吸引外國觀光客來台</text>
    <text x="262" y="138" font-size="10.5" fill="#047857">✓ 出口美元營收換算台幣增</text>
    <line x1="262" y1="154" x2="444" y2="154" stroke="#fecaca"/>
    <text x="262" y="174" font-size="10.5" fill="#b91c1c">✗ 進口原油糧食價格上揚</text>
    <text x="262" y="194" font-size="10.5" fill="#b91c1c">✗ 易引發「輸入型通膨」</text>
    <text x="262" y="216" font-size="10" fill="#475569">（實質購買力受物價侵蝕）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 綠色貿易壁壘與 WTO 規範張力",
                  content:
                    "[超綱延伸] 歐盟 CBAM 雖以因應氣候變遷為名，但開發中國家質疑其違反 WTO「最惠國待遇」或「共同但有區別的責任（CBDR）」原則，形同「綠色保護主義」。歐盟則援引 GATT 第 20 條「一般例外條款」（為保護人類生命健康與有限自然資源之必要措施）作為合憲與合規抗辯基礎。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>貿易規範拉鋸：</mtext><mtext>GATT 非歧視原則</mtext><mo>&#8596;</mo><mtext>第 20 條環境例外</mtext></math>',
                  svgCaption: "[超綱延伸] 碳邊境機制在 WTO 法理下的爭議與平衡點",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="CBAM與WTO法理張力圖解">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 碳邊境措施與 WTO 貿易規範之法理拉鋸</text>

  <g class="svg-anno">
    <rect x="24" y="52" width="194" height="122" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="121" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">歐盟合規主張（正方）</text>
    <text x="34" y="98" font-size="10.5" fill="#334155">• 援引 GATT 第 20 條環境例外</text>
    <text x="34" y="118" font-size="10.5" fill="#334155">• 境內外同採碳價，符合國民待遇</text>
    <text x="34" y="138" font-size="10.5" fill="#334155">• 容許折抵出口國已繳碳費</text>
    <text x="34" y="158" font-size="10" font-weight="700" fill="#047857">目標：全球淨零、防堵碳洩漏</text>

    <rect x="262" y="52" width="194" height="122" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="359" y="74" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">開發中國家質疑（反方）</text>
    <text x="272" y="98" font-size="10.5" fill="#334155">• 單邊課徵碳費形同綠色壁壘</text>
    <text x="272" y="118" font-size="10.5" fill="#334155">• 恐違氣候公約 CBDR 原則</text>
    <text x="272" y="138" font-size="10.5" fill="#334155">• 碳盤查認證成本不利中小廠</text>
    <text x="272" y="158" font-size="10" font-weight="700" fill="#b91c1c">憂慮：轉嫁減碳成本予新興國</text>

    <text x="240" y="118" text-anchor="middle" font-size="14" font-weight="700" fill="#64748b">VS</text>

    <rect x="24" y="188" width="432" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">國際折衝方向：建立「氣候俱樂部」碳定價互認機制與綠色技術移轉</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#475569">避免多邊貿易體系碎片化，同時兼顧全球減碳成效與發展正義。</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "短期內本幣貶值因進出口契約已定、量來不及調整，可能反而先使貿易逆差惡化，長期才改善，經濟學上稱為「J 曲線效應」。"
            }
          },
          confusions: [
            {
              title: "國際收支「經常帳」與「金融帳」之項目辨析",
              compareTable: {
                headers: ["比較項目", "經常帳（Current Account）", "金融帳（Financial Account）"],
                rows: [
                  ["核心內容", "商品與服務貿易、投資所得（股利利息）、移轉", "跨境股債買賣、直接投資設廠（FDI）、存借款"],
                  ["實例辨析", "外資領取台積電現金股利匯出（初次所得）", "外資買進或賣出台積電股票（證券投資）"],
                  ["資產負債性質", "當期流量所得與消費交易", "跨國金融資產與負債所有權移轉"]
                ]
              },
              trapAlert: "「買賣外國股票」記在金融帳，但持有該股票所領到的「現金股利與債券利息」是記在經常帳的初次所得！"
            },
            {
              title: "「碳費／碳稅」與「碳交易（總量管制 ETS）」之差異",
              compareTable: {
                headers: ["比較項目", "碳費／碳稅（價格工具）", "碳排放交易 ETS（數量工具）"],
                rows: [
                  ["管制標的", "政府直接訂定每公噸碳排價格", "政府設定總排放上限，由市場交易決定碳價"],
                  ["確定性", "企業成本可預期，但總減碳量不確定", "總減碳量確定，但碳權價格隨景氣波動"],
                  ["代表制度", "台灣《氣候變遷因應法》碳費制度", "歐盟碳排放交易系統（EU ETS）"]
                ]
              },
              trapAlert: "台灣現行法制優先採行的是「碳費」（價格工具），而歐盟境內主要運作的是「EU ETS 總量管制交易」（數量工具），兩者皆屬碳定價機制。"
            }
          ],
          questions: [
            {
              id: "civics-c3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "國際組織",
              stem: "某新興國家因外債高築且外匯存底幾近耗竭，面臨貨幣崩盤與國際收支危機。該國政府最應向下列哪一個國際經貿組織申請緊急短期紓困貸款？",
              options: [
                { label: "A", text: "世界貿易組織（WTO）" },
                { label: "B", text: "國際貨幣基金（IMF）" },
                { label: "C", text: "跨太平洋夥伴全面進步協定（CPTPP）" },
                { label: "D", text: "世界衛生組織（WHO）" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "IMF 的核心職掌為維持國際金融與匯率穩定，並對陷入國際收支危機的會員國提供短期融資紓困。",
                  "WTO 負責貿易規則與爭端解決，不提供金融紓困。"
                ],
                conceptBasis: "主要國際經貿組織（WTO、IMF、World Bank）之職能分工。",
                optionAnalysis: {
                  A: "錯誤：WTO 負責多邊貿易自由化與貿易爭端解決。",
                  B: "正確：IMF 專責處理國際收支失衡與短期金融穩定紓困。",
                  C: "錯誤：CPTPP 為區域自由貿易協定，非金融紓困機構。",
                  D: "錯誤：WHO 負責全球公共衛生與醫療合作。"
                }
              }
            },
            {
              id: "civics-c3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "永續經濟",
              stem: "某跨國運動鞋品牌推出「舊鞋回收粉碎再製成新鞋底」方案，並提供鞋款租賃訂閱制以延長材料生命週期。此商業模式最主要體現下列何種經濟理念？",
              options: [
                { label: "A", text: "循環經濟（Circular Economy）" },
                { label: "B", text: "線性經濟（Linear Economy）" },
                { label: "C", text: "計畫經濟（Planned Economy）" },
                { label: "D", text: "重商主義（Mercantilism）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "回收再製材料與以租代買皆屬於打破「開採—丟棄」模式、讓資源閉環再利用的循環經濟核心做法。"
                ],
                conceptBasis: "循環經濟與線性經濟之對比。",
                optionAnalysis: {
                  A: "正確：透過再生原料與共享租賃延長資源壽命、減少廢棄物，為典型循環經濟。",
                  B: "錯誤：線性經濟指開採、製造、使用後直接丟棄的單向消耗模式。",
                  C: "錯誤：計畫經濟指由政府中央統籌資源配置，與本題無關。",
                  D: "錯誤：重商主義強調追求貿易順差與累積金銀。"
                }
              }
            },
            {
              id: "civics-c3-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "CBAM計算",
              stem: "台灣某鋼鐵廠出口 1,000 公噸鋼材至歐盟，每公噸鋼材碳排放量為 2 公噸 CO2e。假設歐盟 ETS 碳價為每公噸 80 歐元，該廠在台灣已依規定繳納相當於每公噸 15 歐元的碳費。依 CBAM 差額折抵規則，歐盟進口商須購買相當於多少歐元的 CBAM 憑證？",
              options: [
                { label: "A", text: "65,000 歐元" },
                { label: "B", text: "160,000 歐元" },
                { label: "C", text: "130,000 歐元" },
                { label: "D", text: "30,000 歐元" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "總碳排放量 = 1,000 公噸鋼材 × 2 公噸 CO2e/公噸 = 2,000 公噸 CO2e。",
                  "每公噸須補繳的碳價差額 = 80 - 15 = 65 歐元。",
                  "總應繳 CBAM 憑證金額 = 2,000 × 65 = 130,000 歐元。"
                ],
                conceptBasis: "歐盟 CBAM 碳邊境差額碳費計算公式：總碳排量 × (歐盟碳價 - 本國已繳碳價)。",
                optionAnalysis: {
                  A: "錯誤：漏乘每公噸鋼材的碳排係數 2（誤用 1,000 × 65）。",
                  B: "錯誤：未扣除在台灣已繳納之 15 歐元碳費（誤用 2,000 × 80）。",
                  C: "正確：2,000 公噸碳排 × (80 - 15) 歐元 = 130,000 歐元。",
                  D: "錯誤：此為在台灣已繳納的碳費總額（2,000 × 15）。"
                }
              }
            },
            {
              id: "civics-c3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "國際收支",
              stem: "下列台灣居民或企業的跨國經濟交易中，哪一項應計入我國國際收支平衡表的「經常帳」？",
              options: [
                { label: "A", text: "台灣半導體大廠赴美國亞利桑那州投資設廠" },
                { label: "B", text: "國內壽險公司於海外市場買進 10 億美元的美國公債" },
                { label: "C", text: "外資機構於台北股市大舉買超台灣權值股" },
                { label: "D", text: "國人赴日本觀光旅遊並於當地刷卡消費住宿與餐飲" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "出國觀光旅遊消費屬於「服務貿易進口」，計入經常帳的借方（支出）。",
                  "赴海外設廠（直接投資）與跨境買賣股債（證券投資）皆屬於金融帳。"
                ],
                conceptBasis: "國際收支經常帳（商品、服務、所得、移轉）與金融帳（直接投資、證券投資）之區分。",
                optionAnalysis: {
                  A: "錯誤：跨國設廠屬直接投資（FDI），計入金融帳。",
                  B: "錯誤：買進外國債券屬證券投資，計入金融帳。",
                  C: "錯誤：外資買賣我國股票屬證券投資，計入金融帳。",
                  D: "正確：海外旅遊消費屬服務貿易，計入經常帳。"
                }
              }
            },
            {
              id: "civics-c3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "匯率影響",
              stem: "若新台幣兌美元匯率由 1 美元兌 30 元新台幣，變動為 1 美元兌 32.5 元新台幣，在其他條件不變下，此匯率變動對台灣經濟最可能產生下列何種影響？",
              options: [
                { label: "A", text: "新台幣升值，不利我國高科技產品出口" },
                { label: "B", text: "新台幣貶值，有助出口商毛利但推升進口能源物價" },
                { label: "C", text: "新台幣貶值，讓國人赴美留學與觀光費用大幅減少" },
                { label: "D", text: "新台幣升值，使央行外匯存底立即歸零" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "換 1 美元所需新台幣由 30 元增至 32.5 元，代表新台幣「貶值」、美元升值。",
                  "新台幣貶值有利以美元計價的出口商換回更多新台幣，但進口石油、小麥等成本上升，易推升國內物價。"
                ],
                conceptBasis: "直接報價法匯率判別與貶值之進出口及通膨效應。",
                optionAnalysis: {
                  A: "錯誤：匯率數字上升代表本幣貶值而非升值。",
                  B: "正確：新台幣貶值有利出口競爭力，但增加進口成本造成輸入型通膨壓力。",
                  C: "錯誤：新台幣貶值會讓赴美留學與觀光費用「增加」而非減少。",
                  D: "錯誤：此為貶值且匯率變動不會使外匯存底歸零。"
                }
              }
            },
            {
              id: "civics-c3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "ESG治理",
              stem: "某上市科技公司為提升 ESG 評等，決定增加獨立董事席次比例、設立吹哨者保護機制並全面揭露董監事酬金。這些作為主要對應 ESG 中的哪一個構面？",
              options: [
                { label: "A", text: "E（環境保護）" },
                { label: "B", text: "S（社會責任）" },
                { label: "C", text: "G（公司治理）" },
                { label: "D", text: "碳邊境調整（CBAM）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "獨立董事、內部稽核、吹哨者保護與資訊透明揭露皆屬企業內部決策與監督制度，對應 G（Governance 公司治理）。"
                ],
                conceptBasis: "ESG 三大構面（環境、社會、公司治理）之具體指標歸類。",
                optionAnalysis: {
                  A: "錯誤：環境保護側重減碳、綠電、水資源與廢棄物管理。",
                  B: "錯誤：社會責任側重勞工權益、職場安全、社區參與與產品安全。",
                  C: "正確：董事會獨立性、反貪腐與資訊透明屬典型公司治理（G）指標。",
                  D: "錯誤：CBAM 為歐盟碳邊境調整機制，非公司內部治理構面。"
                }
              }
            },
            {
              id: "civics-c3-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "反向辨析",
              stem: "關於歐盟推動 CBAM（碳邊境調整機制）與台灣因應策略之敘述，下列何者「錯誤」？",
              options: [
                { label: "A", text: "CBAM 旨在防止高碳排企業外移至無碳定價國家生產再回銷歐盟之「碳洩漏」現象" },
                { label: "B", text: "台灣依《氣候變遷因應法》於國內開徵碳費，有助於企業出口歐盟時主張折抵差額" },
                { label: "C", text: "企業透過採購再生能源與製程低碳化，可有效降低 CBAM 憑證購買成本" },
                { label: "D", text: "CBAM 全面實施後，所有出口國無論其產品實際碳排多寡，皆一律課徵相同比例的固定從價關稅" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "CBAM 並非齊頭式的固定比例從價關稅，而是依據每批進口產品經查證後的「實際碳排放含量」與內外碳價差額計費。",
                  "碳排越低的企業需購買的憑證越少，藉此創造減碳誘因。"
                ],
                conceptBasis: "歐盟 CBAM 依實際碳含量與碳價差額課徵之核心運作機制。",
                optionAnalysis: {
                  A: "不選（敘述正確）：防堵碳洩漏是歐盟設立 CBAM 的核心政策目標。",
                  B: "不選（敘述正確）：國內碳費機制可讓碳定價收入留於國內，並於邊境折抵歐盟碳價。",
                  C: "不選（敘述正確）：降低產品碳足跡可直接減少須購買的 CBAM 憑證數量。",
                  D: "正確（本敘述錯誤）：CBAM 係依產品實際碳排量與碳價差額精算，而非不分碳排高低的固定從價關稅。"
                }
              }
            },
            {
              id: "civics-c3-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱貿易法",
              stem: "[超綱延伸] 針對開發中國家質疑歐盟 CBAM 違反 WTO 非歧視原則並構成綠色貿易壁壘，歐盟在國際貿易法上最常援引下列何項條款作為其環境措施合法性的核心依據？",
              options: [
                { label: "A", text: "GATT 第 20 條「一般例外條款」（保護人類生命健康與有限自然資源）" },
                { label: "B", text: "聯合國憲章第 51 條「集體自衛權條款」" },
                { label: "C", text: "WTO 反傾銷協定中的「掠奪性定價條款」" },
                { label: "D", text: "國際貨幣基金協定中的「資本帳管制條款」" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "GATT 第 20 條（b）款與（g）款允許會員國在「不構成恣意或不合理歧視」前提下，採取為保護人類動植物生命健康或養護可用盡自然資源所必要之貿易限制措施。",
                  "歐盟即以此作為 CBAM 與 WTO 規範相容之法理防線。"
                ],
                conceptBasis: "[超綱延伸] GATT 第 20 條一般例外條款與環境貿易措施之調和。",
                optionAnalysis: {
                  A: "正確：GATT 第 20 條是 WTO 體系內調和貿易自由化與環境保護的核心例外條款。",
                  B: "錯誤：聯合國憲章第 51 條規範武裝攻擊自衛權，與貿易碳費無關。",
                  C: "錯誤：反傾銷規範針對低於正常價格之不公平低價銷售，非碳排外部性。",
                  D: "錯誤：IMF 條款規範匯率與資本流動，非商品貿易碳邊境措施。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "c3-2",
      semesterLabel: "三下",
      bookTitle: "選修公民 II：民主政治與法律進階實踐",
      units: [
        {
          id: "c3-2-u1",
          gradeId: "c3",
          gradeLabel: "高三",
          semesterId: "c3-2",
          semesterLabel: "三下",
          bookLabel: "選修公民II",
          track: "選修II",
          code: "Ch4",
          title: "憲政人權進階、轉型正義與言論自由界線",
          subtitle: "雙軌理論與事前審查、法律明確性、個資保護與 AI 演算法治理",
          examTags: ["分科測驗", "憲法訴訟法", "雙軌理論", "轉型正義", "個資法與AI"],
          summary:
            "深入探討言論自由的雙軌理論與事前審查禁止原則、法律明確性與授權明確性之憲法審查標準；認識台灣轉型正義四大支柱與《個人資料保護法》特種個資保障；並延伸探討 AI 時代的演算法偏見與數位人權治理。",
          lessons: {
            basic: {
              focus: "認識言論自由的核心價值、轉型正義四大面向，以及《個人資料保護法》對一般個資與特種個資的區分。",
              keyPoints: [
                {
                  heading: "轉型正義的四大支柱與台灣實踐",
                  content:
                    "轉型正義指民主化國家面對過去威權統治時期國家暴力與大規模人權侵害所進行的系統性反思與修復，包含四大面向：(1) 還原歷史真相（開放政治檔案）；(2) 追究加害者責任與司法平反（撤銷威權時期不法有罪判決）；(3) 回復被害者名譽與賠償；(4) 制度改革與清除威權象徵（不當黨產處理、人權教育），以確保歷史不再重演。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>轉型正義</mtext><mo>=</mo><mtext>真相</mtext><mo>+</mo><mtext>究責平反</mtext><mo>+</mo><mtext>賠償修復</mtext><mo>+</mo><mtext>制度再保證</mtext></math>',
                  svgCaption: "轉型正義四大支柱與民主深化循環圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="轉型正義四大支柱圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">轉型正義四大核心支柱與台灣法制實踐</text>

  <g class="svg-anno">
    <rect x="24" y="48" width="206" height="84" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">1. 還原歷史真相</text>
    <text x="36" y="92" font-size="10.5" fill="#334155">• 依《政治檔案條例》解密檔案</text>
    <text x="36" y="112" font-size="10.5" fill="#334155">• 調查二二八與白色恐怖史實</text>

    <rect x="250" y="48" width="206" height="84" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">2. 司法平反與究責</text>
    <text x="262" y="92" font-size="10.5" fill="#334155">• 撤銷威權時期不法軍事判決</text>
    <text x="262" y="112" font-size="10.5" fill="#334155">• 釐清壓迫體制與加害責任</text>

    <rect x="24" y="148" width="206" height="84" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="127" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">3. 名譽回復與賠償</text>
    <text x="36" y="192" font-size="10.5" fill="#334155">• 權利回復基金會發放賠償金</text>
    <text x="36" y="212" font-size="10.5" fill="#334155">• 返還不當沒收財產與醫療照顧</text>

    <rect x="250" y="148" width="206" height="84" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="353" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">4. 制度改革與教育</text>
    <text x="262" y="192" font-size="10.5" fill="#334155">• 處置不當黨產、回歸政黨公平</text>
    <text x="262" y="212" font-size="10.5" fill="#334155">• 保存不義遺址深化人權教育</text>
  </g>
</svg>`
                },
                {
                  heading: "隱私權與《個人資料保護法》保護架構",
                  content:
                    "大法官釋字第 603 號肯認「資訊隱私權」受憲法第 22 條保障，人民對個人資料享有「自主決定是否揭露、於何時以何種方式向何人揭露」之權利。我國《個人資料保護法》第 6 條更將「病歷、醫療、基因、性生活、健康檢查及犯罪前科」列為「特種（敏感性）個資」，原則禁止蒐集、處理或利用，僅於法律明文規定等極少數例外始得為之。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>個資法保障：</mtext><mtext>告知義務</mtext><mo>+</mo><mtext>特定目的必要範圍</mtext><mo>+</mo><mtext>第 6 條特種個資原則禁止</mtext></math>',
                  svgCaption: "個人資料保護法之一般個資與第 6 條特種個資分級保障",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="個人資料保護法分級架構圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">《個人資料保護法》雙層分級保障與當事人權利</text>

  <g class="svg-anno">
    <rect x="24" y="46" width="206" height="122" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
    <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">第 6 條 特種（敏感）個資</text>
    <text x="36" y="90" font-size="10.5" fill="#334155">六大類：病歷、醫療、基因、</text>
    <text x="36" y="108" font-size="10.5" fill="#334155">性生活、健康檢查、犯罪前科</text>
    <text x="36" y="132" font-size="10.5" font-weight="700" fill="#b91c1c">原則：嚴格禁止蒐集處理利用</text>
    <text x="36" y="152" font-size="10" fill="#475569">例外：法律明文、經書面同意等</text>

    <rect x="250" y="46" width="206" height="122" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">一般個人資料</text>
    <text x="262" y="90" font-size="10.5" fill="#334155">姓名、出生年月日、身分證號、</text>
    <text x="262" y="108" font-size="10.5" fill="#334155">聯絡方式、財務與消費紀錄等</text>
    <text x="262" y="132" font-size="10.5" font-weight="700" fill="#1d4ed8">原則：須具特定目的與法定要件</text>
    <text x="262" y="152" font-size="10" fill="#475569">例：契約關係或當事人同意</text>

    <rect x="24" y="182" width="432" height="54" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="202" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">個資法第 3 條「當事人五大權利」（不得預先拋棄或以特約限制）</text>
    <text x="240" y="222" text-anchor="middle" font-size="10.5" fill="#334155">① 查詢或請求閱覽　② 請求製給複製本　③ 請求補充或更正　④ 請求停止蒐集處理利用　⑤ 請求刪除</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "依個資法第 3 條，當事人查詢、更正及請求刪除個資之權利，企業不得以定型化契約要求消費者預先拋棄。"
            },
            standard: {
              focus: "掌握言論自由「雙軌理論」與「雙階理論」之審查基準，以及法律明確性原則三大檢驗要件。",
              keyPoints: [
                {
                  heading: "言論自由：事前審查禁止、雙軌與雙階理論",
                  content:
                    "大法官釋字第 744 號指出，政府對言論採取「事前審查（如未經核准不得刊登廣告）」對言論自由侵害最劇，原則上推定違憲，須採嚴格審查。此外，「雙軌理論」區分「針對言論內容之限制」（須採嚴格審查）與「非針對內容之時間、地點、方式管制」（採中度審查）；「雙階理論」則區分政治／學術等「高價值言論」與商業廣告／猥褻等「低價值言論」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>審查密度：</mtext><mtext>事前審查 / 內容限制（嚴格）</mtext><mo>&gt;</mo><mtext>時地方式管制（中度）</mtext><mo>&gt;</mo><mtext>低價值言論（寬鬆～中度）</mtext></math>',
                  svgCaption: "言論自由雙軌理論與事前審查禁止之違憲審查密度矩陣",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="言論自由雙軌理論審查密度圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">言論自由憲法審查架構：事前審查、雙軌與雙階理論</text>

  <g class="svg-anno">
    <rect x="24" y="46" width="432" height="50" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
    <text x="240" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">事前審查禁止原則（釋字第 744 號）</text>
    <text x="240" y="86" text-anchor="middle" font-size="10.5" fill="#334155">發表前強制送審推定違憲 → 僅為防免「直接、立即且難以回復之重大危害」始得例外許可</text>

    <rect x="24" y="108" width="206" height="128" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="127" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">雙軌理論（規制手段）</text>
    <text x="34" y="154" font-size="10.5" font-weight="700" fill="#b91c1c">1. 針對言論內容規制：</text>
    <text x="34" y="172" font-size="10" fill="#334155">禁止特定立場或觀點 → 嚴格審查</text>
    <text x="34" y="198" font-size="10.5" font-weight="700" fill="#047857">2. 非針對內容規制：</text>
    <text x="34" y="216" font-size="10" fill="#334155">規範時間、地點、音量 → 中度審查</text>

    <rect x="250" y="108" width="206" height="128" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="353" y="130" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">雙階理論（言論價值）</text>
    <text x="260" y="154" font-size="10.5" font-weight="700" fill="#1d4ed8">1. 高價值言論：</text>
    <text x="260" y="172" font-size="10" fill="#334155">政治、宗教、學術評論 → 高度保障</text>
    <text x="260" y="198" font-size="10.5" font-weight="700" fill="#b45309">2. 低價值言論：</text>
    <text x="260" y="216" font-size="10" fill="#334155">商業廣告、誹謗、猥褻 → 較寬管制</text>
  </g>
</svg>`
                },
                {
                  heading: "法律明確性原則與《憲法訴訟法》裁判機制",
                  content:
                    "法治國要求限制人民基本權的法律條文須符合「法律明確性原則」（釋字第 432 號），具備三大要件：意義非難以理解、受規範者所得預見、可經由司法審查加以確認。我國自 2022 年施行《憲法訴訟法》後，大法官改組為「憲法法庭」，並新增「裁判憲法審查」，讓人民不僅能挑戰違憲法律，也能針對確定終局裁判之見解違憲聲請救濟。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>法律明確性三要件</mtext><mo>=</mo><mtext>可理解性</mtext><mo>+</mo><mtext>可預見性</mtext><mo>+</mo><mtext>司法可審查性</mtext></math>',
                  svgCaption: "法律明確性三要件與憲法訴訟法裁判憲法審查流程",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="法律明確性原則與憲法訴訟流程圖">
  <defs>
    <marker id="civics-c3-2-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">法律明確性三要件 ＆ 憲法訴訟法救濟路徑</text>

  <g class="svg-anno">
    <rect x="24" y="46" width="136" height="72" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="92" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">① 可理解性</text>
    <text x="92" y="92" text-anchor="middle" font-size="10" fill="#334155">條文意義非難以理解</text>

    <rect x="172" y="46" width="136" height="72" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">② 可預見性</text>
    <text x="240" y="92" text-anchor="middle" font-size="10" fill="#334155">受規範者能預見後果</text>

    <rect x="320" y="46" width="136" height="72" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="388" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">③ 司法可審查性</text>
    <text x="388" y="92" text-anchor="middle" font-size="10" fill="#334155">法院能客觀審查確認</text>

    <rect x="24" y="136" width="432" height="100" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">《憲法訴訟法》人民聲請憲法法庭審查程序</text>
    <rect x="38" y="170" width="106" height="48" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="91" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">用盡審級救濟</text>
    <text x="91" y="206" text-anchor="middle" font-size="9.5" fill="#64748b">獲不利確定裁判</text>

    <line x1="144" y1="194" x2="174" y2="194" stroke="#2563eb" stroke-width="1.8" marker-end="url(#civics-c3-2-u1-s2-arr)"/>

    <rect x="178" y="170" width="124" height="48" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">法規範 ＆ 裁判審查</text>
    <text x="240" y="206" text-anchor="middle" font-size="9.5" fill="#475569">6 個月不變期間內聲請</text>

    <line x1="302" y1="194" x2="332" y2="194" stroke="#2563eb" stroke-width="1.8" marker-end="url(#civics-c3-2-u1-s2-arr)"/>

    <rect x="336" y="170" width="106" height="48" rx="6" fill="#ecfdf5" stroke="#10b981"/>
    <text x="389" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">憲法法庭判決</text>
    <text x="389" y="206" text-anchor="middle" font-size="9.5" fill="#475569">宣告違憲／廢棄發回</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「法律明確性原則」並不禁止立法者使用「不確定法律概念」（如誠實信用、情節重大），只要符合可理解、可預見及司法可審查三要件即合憲。"
            },
            advanced: {
              focus: "探討誹謗罪「真實惡意原則」與憲法法庭判決趨勢，以及 [超綱延伸] AI 時代數位人權、演算法偏見與歐盟 AI 法案風險分級。",
              keyPoints: [
                {
                  heading: "公共事務評論與「真實惡意原則」",
                  content:
                    "憲法法庭 112 年憲判字第 8 號（誹謗罪案）重申：涉及公共利益之言論，表意人只要在發表前已盡「合理查證義務」，並依所取得證據資料有相當理由確信其為真實，縱使事後證明與客觀事實不符，仍受言論自由保障而不構成誹謗罪，藉此避免寒蟬效應（Chilling Effect）扼殺公共監督。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>涉公眾利益言論免責</mtext><mo>&#8660;</mo><mtext>已盡合理查證</mtext><mo>&#8743;</mo><mtext>無明知不實或重大輕率</mtext></math>',
                  svgCaption: "言論自由與名譽權衡平：合理查證與真實惡意原則判定流程",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="真實惡意與合理查證判定流程圖">
  <defs>
    <marker id="civics-c3-2-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">名譽權 vs. 言論自由（112 憲判字第 8 號合理查證架構）</text>

  <g class="svg-anno">
    <rect x="135" y="44" width="210" height="40" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">陳述事實是否涉及「公共利益」？</text>

    <line x1="180" y1="84" x2="112" y2="116" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-2-u1-a1-arr)"/>
    <line x1="300" y1="84" x2="368" y2="116" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-2-u1-a1-arr)"/>
    <text x="128" y="102" font-size="10.5" font-weight="700" fill="#b91c1c">否（純私德）</text>
    <text x="348" y="102" font-size="10.5" font-weight="700" fill="#047857">是（公眾事務）</text>

    <rect x="26" y="120" width="172" height="52" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="112" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">不得主張真實免責</text>
    <text x="112" y="160" text-anchor="middle" font-size="10" fill="#334155">縱使屬實仍可能構成誹謗</text>

    <rect x="256" y="120" width="200" height="44" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="356" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">發表前是否已盡「合理查證」？</text>

    <line x1="312" y1="164" x2="270" y2="190" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-2-u1-a1-arr)"/>
    <line x1="400" y1="164" x2="412" y2="190" stroke="#475569" stroke-width="1.6" marker-end="url(#civics-c3-2-u1-a1-arr)"/>

    <rect x="176" y="194" width="152" height="44" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="252" y="213" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">是：阻卻違法／不罰</text>
    <text x="252" y="229" text-anchor="middle" font-size="9.5" fill="#334155">避免公眾監督寒蟬效應</text>

    <rect x="340" y="194" width="122" height="44" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="401" y="213" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">否：明知或輕率</text>
    <text x="401" y="229" text-anchor="middle" font-size="9.5" fill="#334155">具真實惡意須負責</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] AI 時代數位人權、演算法偏見與風險分級",
                  content:
                    "[超綱延伸] 生成式 AI 與大數據決策已深入金融授信、履歷篩選與司法量刑評估，卻可能複製歷史資料中的性別與種族歧視，形成不透明的「演算法黑箱」。為保障數位人權（含「被遺忘權」、「演算法解釋權」與「人工介入審查權」），歐盟《人工智慧法案（EU AI Act）》首創「風險分級治理」，全面禁止社會信用評分等不可接受風險系統，並對高風險 AI 課予嚴格透明與人類監督義務。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>AI 風險治理：</mtext><mtext>不可接受（禁止）</mtext><mo>&gt;</mo><mtext>高風險（嚴格合規）</mtext><mo>&gt;</mo><mtext>有限風險（揭露）</mtext><mo>&gt;</mo><mtext>低風險</mtext></math>',
                  svgCaption: "[超綱延伸] 歐盟 AI 法案四級風險金字塔與數位人權保障",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="AI風險分級治理金字塔圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 歐盟 AI 法案四級風險金字塔與演算法治理</text>

  <polygon points="150,48 192,94 108,94" fill="#ef4444" opacity="0.88"/>
  <polygon points="108,96 192,96 218,142 82,142" fill="#f59e0b" opacity="0.88"/>
  <polygon points="82,144 218,144 244,190 56,190" fill="#3b82f6" opacity="0.85"/>
  <polygon points="56,192 244,192 270,236 30,236" fill="#10b981" opacity="0.82"/>

  <g class="svg-anno">
    <text x="150" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">禁止</text>
    <text x="150" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">高風險 AI</text>
    <text x="150" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">有限風險（須標示）</text>
    <text x="150" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">極低風險（自由使用）</text>

    <rect x="284" y="48" width="174" height="188" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="371" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">各級規範與人權核心</text>
    <text x="294" y="94" font-size="10" font-weight="700" fill="#b91c1c">• 不可接受：社會信用評分</text>
    <text x="294" y="116" font-size="10" font-weight="700" fill="#b45309">• 高風險：醫療/招募/司法</text>
    <text x="302" y="132" font-size="9.5" fill="#475569">須具人類監督與可解釋性</text>
    <text x="294" y="154" font-size="10" font-weight="700" fill="#1d4ed8">• 有限風險：深偽/聊天機器人</text>
    <text x="302" y="170" font-size="9.5" fill="#475569">須明確揭露為 AI 生成</text>
    <text x="294" y="194" font-size="10" font-weight="700" fill="#047857">• 數位人權：反演算法歧視</text>
    <text x="302" y="212" font-size="9.5" fill="#475569">保障拒絕純自動化決策權</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "歐盟 GDPR 與 AI 治理均強調當自動化演算法對個人產生重大法律效果（如核貸或求職遭拒）時，當事人有權要求「人類介入覆核」與「演算法解釋」。"
            }
          },
          confusions: [
            {
              title: "言論自由「雙軌理論」與「雙階理論」之辨析",
              compareTable: {
                headers: ["比較項目", "雙軌理論（Two-Track）", "雙階理論（Two-Level）"],
                rows: [
                  ["區分標準", "政府管制「手段」是否針對言論內容", "言論本身的「價值高低」"],
                  ["兩大分類", "針對內容規制 vs. 非針對內容（時地方式）", "高價值（政治/學術）vs. 低價值（商業/猥褻）"],
                  ["審查密度", "針對內容採嚴格；非針對內容採中度", "高價值採嚴格；低價值採較寬鬆標準"]
                ]
              },
              trapAlert: "看到「禁止在深夜住宅區用擴音器宣傳」屬於非針對內容的時地方式管制（雙軌）；看到「商業廣告 vs. 政治批判」則是價值高低區分（雙階）！"
            },
            {
              title: "「法律明確性原則」與「授權明確性原則」之差異",
              compareTable: {
                headers: ["比較項目", "法律明確性原則", "授權明確性原則"],
                rows: [
                  ["檢驗對象", "法律本身的條文用語是否過於空泛模糊", "立法院授權行政機關訂定法規命令的授權條款"],
                  ["三大要件", "可理解性、可預見性、司法可審查性", "授權之「目的、內容、範圍」必須具體明確"],
                  ["憲法功能", "讓人民知道行為界線，防止執法恣意", "防止立法院空白授權，落實權力分立與法律保留"]
                ]
              },
              trapAlert: "兩者都叫「明確性」，但前者檢驗「條文寫得清不清楚」，後者檢驗「立法院授權行政機關時有沒有說清楚目的、內容與範圍」。"
            }
          ],
          questions: [
            {
              id: "civics-c3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "個資法條",
              stem: "依我國現行《個人資料保護法》第 6 條規定，下列哪一項個人資料屬於原則禁止蒐集、處理或利用的「特種（敏感性）個人資料」？",
              options: [
                { label: "A", text: "個人的就醫病歷、健康檢查紀錄與犯罪前科" },
                { label: "B", text: "個人的中文姓名與常用電子郵件信箱" },
                { label: "C", text: "個人的通訊住址與行動電話號碼" },
                { label: "D", text: "個人的消費購物金額與會員積分" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "個資法第 6 條列舉六類特種個資：病歷、醫療、基因、性生活、健康檢查及犯罪前科。",
                  "姓名、住址、電話與一般消費紀錄屬於一般個資。"
                ],
                conceptBasis: "《個人資料保護法》第 6 條特種（敏感性）個人資料範圍。",
                optionAnalysis: {
                  A: "正確：病歷、健康檢查與犯罪前科皆明列於個資法第 6 條特種個資，受最高密度保護。",
                  B: "錯誤：姓名與電子信箱屬一般個資。",
                  C: "錯誤：住址與手機號碼屬一般個資。",
                  D: "錯誤：一般消費紀錄非第 6 條列舉之特種個資。"
                }
              }
            },
            {
              id: "civics-c3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "轉型正義",
              stem: "台灣政府透過《促進轉型正義條例》撤銷威權統治時期軍事審判之不法有罪判決、開放政治檔案並設立權利回復基金會賠償受難者。這一系列作為最核心的憲政目的為何？",
              options: [
                { label: "A", text: "以國家力量重新建立單一意識形態的言論審查" },
                { label: "B", text: "還原威權時期人權侵害真相、平反受難者並鞏固民主法治不再重演" },
                { label: "C", text: "全面廢除現役軍人的軍事法院審判制度" },
                { label: "D", text: "將民法繼承制度改由國家統一分配遺產" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "轉型正義的核心在於透過真相調查、司法平反、賠償修復與制度改革，修補威權統治造成的歷史創傷並鞏固民主憲政。"
                ],
                conceptBasis: "轉型正義四大支柱與民主深化意涵。",
                optionAnalysis: {
                  A: "錯誤：轉型正義旨在消除威權體制而非建立新言論審查。",
                  B: "正確：揭露真相、撤銷不法判決、賠償受難者皆為轉型正義的核心實踐。",
                  C: "錯誤：平反威權時期不法審判並非廢除戰時軍法。",
                  D: "錯誤：與民法繼承制度無關。"
                }
              }
            },
            {
              id: "civics-c3-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "雙軌理論",
              stem: "某市政府訂定自治條例規定：「不論任何政黨或公民團體，晚間 10 時至翌日上午 7 時禁止於住宅區街道使用擴音設備進行街頭演講。」依言論自由「雙軌理論」，此規定屬於何種規制，應採何種審查標準？",
              options: [
                { label: "A", text: "針對言論內容之事前審查，採嚴格審查標準" },
                { label: "B", text: "針對言論觀點之歧視管制，應直接推定違憲" },
                { label: "C", text: "非針對言論內容之時間、地點、方式管制，採中度審查標準" },
                { label: "D", text: "完全不受憲法言論自由保障之低價值商業言論，採最寬鬆審查" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "該規定「不論任何政黨或團體」一體適用，未針對演講立場或內容設限，僅管制深夜噪音之「時間、地點、方式」。",
                  "依雙軌理論，非針對內容之中立管制採中度審查標準（重要公益目的＋手段與目的具實質關聯）。"
                ],
                conceptBasis: "言論自由雙軌理論：非針對內容（時間、地點、方式）管制採中度審查。",
                optionAnalysis: {
                  A: "錯誤：該條例未要求演講稿事前送審，亦未限制演講內容。",
                  B: "錯誤：條例對各政黨與團體一體適用，屬內容中立而非觀點歧視。",
                  C: "正確：深夜住宅區禁鳴擴音器屬典型的時間、地點、方式中立管制，採中度審查。",
                  D: "錯誤：政治街頭演講屬高價值言論，非低價值商業言論。"
                }
              }
            },
            {
              id: "civics-c3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "憲法訴訟",
              stem: "自 2022 年我國《憲法訴訟法》正式施行後，關於人民聲請憲法審查制度之重大變革，下列敘述何者正確？",
              options: [
                { label: "A", text: "人民不須經由普通法院審判，可直接向憲法法庭提起第一審訴訟" },
                { label: "B", text: "大法官會議全面廢除言詞辯論程序，一律改採秘密書面審查" },
                { label: "C", text: "憲法法庭僅能審查法律條文是否違憲，不得審查最高法院確定判決見解" },
                { label: "D", text: "新增「裁判憲法審查」，人民得就確定終局裁判之法律見解違憲聲請救濟" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "《憲法訴訟法》最大變革之一為引進德國式「裁判憲法審查」，使人民在用盡審級救濟後，不僅能聲請審查裁判所適用的法律，亦可直接針對法院裁判本身之見解牴觸憲法聲請救濟。"
                ],
                conceptBasis: "《憲法訴訟法》裁判憲法審查與用盡審級救濟原則。",
                optionAnalysis: {
                  A: "錯誤：人民仍須先「用盡審級救濟」取得確定終局裁判後，始得於法定期間內聲請。",
                  B: "錯誤：憲法訴訟法強化法庭化與公開言詞辯論，而非廢除。",
                  C: "錯誤：此為舊法《司法院大法官審理案件法》之限制，新法已突破。",
                  D: "正確：新增裁判憲法審查制度，填補個案司法裁判侵害基本權之救濟漏洞。"
                }
              }
            },
            {
              id: "civics-c3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "事前審查",
              stem: "大法官釋字第 744 號宣告《化粧品衛生管理條例》要求化粧品廣告刊登前須先經衛生主管機關事前核准之規定違憲。大法官做出違憲宣告最關鍵的法理依據為何？",
              options: [
                { label: "A", text: "事前審查對言論自由侵害至鉅，縱屬商業言論仍推定違憲，須防免直接立即重大危害始得例外許可" },
                { label: "B", text: "憲法保障商業廣告完全不受任何事後不實廣告罰則規範" },
                { label: "C", text: "衛生主管機關不具備審查化粧品成分標示的行政權限" },
                { label: "D", text: "化粧品廣告屬於政治高價值言論，政府絕對不得介入管理" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "釋字第 744 號明確指出，雖然化粧品廣告屬商業言論，但「事前審查」對言論自由干預極深，原則上推定違憲，須採嚴格審查。",
                  "僅於防免人民生命、身體、健康遭受直接、立即及難以回復之危害時，始得採事前審查；一般不實廣告以「事後追懲」即可達成目的。"
                ],
                conceptBasis: "釋字第 744 號：商業言論之事前審查禁止原則與嚴格審查基準。",
                optionAnalysis: {
                  A: "正確：事前審查推定違憲，化粧品廣告不實可靠事後開罰與下架處理，無須一律事前核准。",
                  B: "錯誤：政府仍可對誇大不實廣告施以「事後處罰」，並非完全放任。",
                  C: "錯誤：本號解釋爭點在於「事前審查」違反比例原則，而非機關管轄權。",
                  D: "錯誤：化粧品廣告屬於商業言論，非政治言論。"
                }
              }
            },
            {
              id: "civics-c3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "法律明確性",
              stem: "某法律規定「違反善良風俗或顯有不當行為者，處十萬元以下罰鍰」，民眾質疑「顯有不當行為」過於模糊，使人民無從預見何種行為將受罰。依大法官解釋，此爭議主要涉及下列哪一項憲法原則之檢驗？",
              options: [
                { label: "A", text: "信賴保護原則" },
                { label: "B", text: "法律明確性原則" },
                { label: "C", text: "不告不理原則" },
                { label: "D", text: "罪疑惟輕原則" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "法律條文用語過於空泛抽象、致受規範者難以理解與預見法律效果，正是「法律明確性原則」（可理解性、可預見性、司法可審查性）的核心審查標的。"
                ],
                conceptBasis: "法律明確性原則三要件（釋字第 432 號）。",
                optionAnalysis: {
                  A: "錯誤：信賴保護原則處理法令變更或撤銷授益處分時對人民正當信賴的保障。",
                  B: "正確：檢驗法條構成要件是否具備可理解、可預見及司法可審查性，屬法律明確性原則。",
                  C: "錯誤：不告不理為刑事訴訟原則，法院不得就未經起訴之犯罪審判。",
                  D: "錯誤：罪疑惟輕為刑事證據法則，非立法用語明確性問題。"
                }
              }
            },
            {
              id: "civics-c3-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "反向辨析",
              stem: "關於我國誹謗罪與言論自由界線（含憲法法庭 112 年憲判字第 8 號意旨）之敘述，下列何者「錯誤」？",
              options: [
                { label: "A", text: "涉及公共利益之事實陳述，表意人若於發表前已盡合理查證義務，縱事後與客觀事實有出入仍得免責" },
                { label: "B", text: "僅涉及私德而與公共利益無關之隱私揭露，縱使內容完全屬實，仍可能構成誹謗罪" },
                { label: "C", text: "憲法法庭已宣告刑法誹謗罪條文全部違憲並立即失效，未來毀損他人名譽僅負民事責任" },
                { label: "D", text: "合理查證標準有助於平衡個人名譽權保障與媒體公眾監督免受寒蟬效應之影響" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "憲法法庭 112 年憲判字第 8 號係宣告刑法誹謗罪「在符合合理查證免責之限縮解釋範圍內合憲」，並未宣告刑法誹謗罪違憲失效！"
                ],
                conceptBasis: "憲法法庭 112 年憲判字第 8 號（誹謗罪合憲性限縮解釋與合理查證義務）。",
                optionAnalysis: {
                  A: "不選（敘述正確）：符合憲判字第 8 號對公共利益言論「合理查證」阻卻違法之意旨。",
                  B: "不選（敘述正確）：刑法第 310 條第 3 項但書明定「涉於私德而與公共利益無關者，不在此限」。",
                  C: "正確（本敘述錯誤）：憲法法庭宣告刑法誹謗罪「合憲」但限縮適用範圍，並未廢除刑事誹謗罪。",
                  D: "不選（敘述正確）：合理查證標準正是為了兼顧名譽權與防止公共討論寒蟬效應。"
                }
              }
            },
            {
              id: "civics-c3-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱AI人權",
              stem: "[超綱延伸] 某跨國企業導入 AI 自動化履歷篩選系統，卻因訓練資料沿用過去十年的男性主管錄取紀錄，導致系統自動將女性求職者評分大幅拉低。依當代「數位人權」與歐盟《AI 法案》風險分級治理架構，此系統應如何定性與規範？",
              options: [
                { label: "A", text: "屬極低風險 AI，僅屬企業內部商業機密，求職者無權過問" },
                { label: "B", text: "因演算法為客觀數學運算，故不構成任何實質就業歧視" },
                { label: "C", text: "須由國家全面禁止所有企業使用任何電腦輔助招募系統" },
                { label: "D", text: "屬影響就業權益之「高風險 AI」，須落實資料去偏見稽核、演算法透明度與人類覆核機制" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "招募、履歷篩選與績效評估直接影響人民工作權與平等權，在歐盟《AI 法案》中歸類為「高風險 AI」。",
                  "高風險 AI 雖未全面禁止，但須接受嚴格的資料品質檢核（防止演算法歧視）、透明度揭露與人類介入監督義務。"
                ],
                conceptBasis: "[超綱延伸] 演算法偏見、歐盟 AI 法案高風險分類與數位人權保障。",
                optionAnalysis: {
                  A: "錯誤：涉及重大就業錄取決策屬高風險 AI，非極低風險。",
                  B: "錯誤：歷史訓練資料若含性別偏見，演算法會複製並放大既有歧視。",
                  C: "錯誤：高風險 AI 採嚴格合規監管，而非全面一刀切禁止。",
                  D: "正確：求職篩選屬高風險 AI，須透過演算法稽核、透明解釋與人類覆核防範數位歧視。"
                }
              }
            }
          ]
        },
        {
          id: "c3-2-u2",
          gradeId: "c3",
          gradeLabel: "高三",
          semesterId: "c3-2",
          semesterLabel: "三下",
          bookLabel: "選修公民II",
          track: "選修II",
          code: "Ch5",
          title: "民法物權繼承、智慧財產權與刑事訴訟實務",
          subtitle: "善意受讓、法定繼承應繼分與特留分、智財合理使用與毒樹果實",
          examTags: ["分科測驗", "民法繼承", "特留分計算", "著作權法", "證據排除法則"],
          summary:
            "精準掌握民法物權變動與動產善意受讓要件、最新民法法定繼承順位（第 1138 條）、配偶應繼分（第 1144 條）與特留分（第 1223 條）計算；比較著作權、專利權與商標權之保護與合理使用；並深入刑事訴訟交互詰問與證據排除（毒樹果實）法則。",
          lessons: {
            basic: {
              focus: "掌握民法動產／不動產所有權移轉與善意受讓，以及著作權、專利權、商標權三大智財核心差異。",
              keyPoints: [
                {
                  heading: "物權變動公示原則與「動產善意受讓」",
                  content:
                    "民法物權具排他效力，移轉時須符合公示要件：「不動產」採「登記生效主義」（須書面並至地政機關辦理移轉登記）；「動產」採「交付生效主義」。為保障交易安全，民法第 801、948 條設有「動產善意受讓」制度：受讓人不知讓與人無處分權（善意且無重大過失）而受讓占有動產者，仍依法取得所有權；惟若是「盜贓或遺失物」，原權利人得於 2 年內向占有人請求回復。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>不動產移轉</mtext><mo>=</mo><mtext>書面</mtext><mo>+</mo><mtext>登記</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>動產移轉</mtext><mo>=</mo><mtext>合意</mtext><mo>+</mo><mtext>交付</mtext></math>',
                  svgCaption: "動產善意受讓要件與盜贓遺失物 2 年回復請求權流程",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="民法動產善意受讓流程圖">
  <defs>
    <marker id="civics-c3-2-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">民法「動產善意受讓」（第 801、948、949 條）關係圖</text>

  <rect x="24" y="54" width="114" height="66" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="81" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">原所有人（甲）</text>
  <text x="81" y="96" text-anchor="middle" font-size="10" fill="#334155">借出腳踏車給乙</text>
  <text x="81" y="112" text-anchor="middle" font-size="9.5" fill="#64748b">（非盜贓遺失物）</text>

  <line x1="138" y1="87" x2="178" y2="87" stroke="#475569" stroke-width="1.8" marker-end="url(#civics-c3-2-u2-b1-arr)"/>
  <text x="158" y="79" text-anchor="middle" font-size="9.5" fill="#475569">借用</text>

  <rect x="182" y="54" width="114" height="66" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="239" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">無權處分人（乙）</text>
  <text x="239" y="96" text-anchor="middle" font-size="10" fill="#334155">擅自賣給丙並交付</text>
  <text x="239" y="112" text-anchor="middle" font-size="9.5" fill="#b91c1c">負侵權與侵占責任</text>

  <line x1="296" y1="87" x2="336" y2="87" stroke="#475569" stroke-width="1.8" marker-end="url(#civics-c3-2-u2-b1-arr)"/>
  <text x="316" y="79" text-anchor="middle" font-size="9.5" fill="#475569">交付</text>

  <rect x="340" y="54" width="116" height="66" rx="8" fill="#ecfdf5" stroke="#10b981"/>
  <text x="398" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">善意受讓人（丙）</text>
  <text x="398" y="96" text-anchor="middle" font-size="10" fill="#334155">不知情且無重大過失</text>
  <text x="398" y="112" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">依法取得所有權！</text>

  <g class="svg-anno">
    <rect x="24" y="140" width="432" height="96" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">兩大實務考點提醒</text>
    <text x="36" y="182" font-size="10.5" fill="#334155">1. 一般受託物被擅賣（如借用物）：丙善意受讓即取得所有權，甲僅能向乙請求損害賠償。</text>
    <text x="36" y="202" font-size="10.5" fill="#b91c1c">2. 若為「盜贓物或遺失物」（第 949 條）：甲得於喪失占有時起「2 年內」向丙請求回復。</text>
    <text x="36" y="222" font-size="10" fill="#475569">（註：丙若於公開市場或同類販賣商處善意買得，甲須償還丙所支出之價金始得回復）</text>
  </g>
</svg>`
                },
                {
                  heading: "三大智慧財產權：著作權、專利權與商標權",
                  content:
                    "著作權採「創作保護主義」（創作完成即自動取得，不須註冊），保護「表達」不保護抽象構想，自然人著作財產權存續至終身加 50 年（法人為公開發表後 50 年）；專利權與商標權則採「申請註冊主義」，發明專利保護期自申請日起 20 年（新型 10 年、設計 15 年），商標權註冊後 10 年且得無限次延展。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>著作權（創作即取得）</mtext><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>專利權（申請核准 20/10/15 年）</mtext><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>商標權（10 年可延展）</mtext></math>',
                  svgCaption: "著作權、專利權與商標權之取得方式與保護期間對照",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="三大智慧財產權對照圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">三大智慧財產權：取得方式、保護標的與年限</text>

  <g class="svg-anno">
    <rect x="24" y="48" width="136" height="186" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="92" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">著作權</text>
    <text x="34" y="96" font-size="10.5" font-weight="700" fill="#047857">取得：創作完成自動取得</text>
    <text x="34" y="118" font-size="10.5" fill="#334155">標的：文學藝術表達</text>
    <text x="34" y="138" font-size="10.5" fill="#334155">自然人：終身＋50 年</text>
    <text x="34" y="158" font-size="10.5" fill="#334155">法人：公開發表 50 年</text>
    <text x="34" y="182" font-size="10" fill="#1d4ed8">第 65 條合理使用抗辯</text>
    <text x="34" y="202" font-size="10" fill="#475569">第 9 條：法律/公文/</text>
    <text x="34" y="218" font-size="10" fill="#475569">大考題目不得為標的</text>

    <rect x="172" y="48" width="136" height="186" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">專利權</text>
    <text x="182" y="96" font-size="10.5" font-weight="700" fill="#b45309">取得：申請審查註冊</text>
    <text x="182" y="118" font-size="10.5" fill="#334155">標的：技術創新創作</text>
    <text x="182" y="138" font-size="10.5" fill="#334155">發明專利：20 年</text>
    <text x="182" y="158" font-size="10.5" fill="#334155">設計專利：15 年</text>
    <text x="182" y="178" font-size="10.5" fill="#334155">新型專利：10 年</text>
    <text x="182" y="204" font-size="10" fill="#047857">須具新穎、進步與</text>
    <text x="182" y="220" font-size="10" fill="#047857">產業利用性（不延展）</text>

    <rect x="320" y="48" width="136" height="186" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="388" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">商標權</text>
    <text x="330" y="96" font-size="10.5" font-weight="700" fill="#b45309">取得：申請核准註冊</text>
    <text x="330" y="118" font-size="10.5" fill="#334155">標的：識別品牌標誌</text>
    <text x="330" y="138" font-size="10.5" fill="#334155">文字、圖形、聲音等</text>
    <text x="330" y="158" font-size="10.5" fill="#334155">保護期：註冊起 10 年</text>
    <text x="330" y="182" font-size="10.5" font-weight="700" fill="#b91c1c">得無限次申請延展</text>
    <text x="330" y="206" font-size="10" fill="#475569">保護消費者避免混淆</text>
    <text x="330" y="222" font-size="10" fill="#475569">誤認商品來源</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "依《著作權法》第 65 條，判斷是否構成「合理使用」須綜合審酌四要素：利用目的與性質、著作性質、利用質量占整體比例、對潛在市場與現在價值之影響。"
            },
            standard: {
              focus: "精熟民法法定繼承順位（第 1138 條）、配偶應繼分（第 1144 條）與特留分（第 1223 條）計算，以及刑事訴訟交互詰問原則。",
              keyPoints: [
                {
                  heading: "法定繼承順位、配偶應繼分與特留分精算",
                  content:
                    "依民法第 1138 條，除「配偶」為當然繼承人外，血親繼承順位為：① 直系血親卑親屬（子女，養子女同婚生；若先死亡由其直系卑親屬代位繼承）→ ② 父母 → ③ 兄弟姊妹 → ④ 祖父母（前順位有人，後順位即無繼承權）。依第 1144 條，配偶與①同繼承時均分、與②或③同繼承時占 1/2、與④同繼承時占 2/3。另依第 1223 條，遺囑不得侵害「特留分」：配偶、子女、父母為應繼分之 1/2；兄弟姊妹、祖父母為應繼分之 1/3。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>特留分：</mtext><mtext>配偶 / 子女 / 父母</mtext><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mtext>應繼分</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>兄弟姊妹 / 祖父母</mtext><mo>=</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mtext>應繼分</mtext></math>',
                  svgCaption: "民法第 1138、1144、1223 條繼承順位、應繼分與特留分速查表",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="民法法定繼承應繼分與特留分速查圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">民法繼承核心速查：應繼分（1144 條）＆ 特留分（1223 條）</text>

  <rect x="24" y="42" width="432" height="28" rx="4" fill="#1e293b"/>
  <text x="84" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">血親順位</text>
  <text x="196" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">配偶應繼分</text>
  <text x="304" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">血親應繼分</text>
  <text x="404" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">特留分比例</text>

  <g class="svg-anno">
    <rect x="24" y="72" width="432" height="36" fill="#eff6ff" stroke="#cbd5e1"/>
    <text x="84" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">① 直系卑親屬</text>
    <text x="196" y="94" text-anchor="middle" font-size="10.5" fill="#334155">與子女按人數均分</text>
    <text x="304" y="94" text-anchor="middle" font-size="10.5" fill="#334155">按人數均分</text>
    <text x="404" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">均為 1/2</text>

    <rect x="24" y="108" width="432" height="36" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="84" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">② 父母</text>
    <text x="196" y="130" text-anchor="middle" font-size="10.5" fill="#334155">遺產 1/2</text>
    <text x="304" y="130" text-anchor="middle" font-size="10.5" fill="#334155">合得 1/2（均分）</text>
    <text x="404" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">均為 1/2</text>

    <rect x="24" y="144" width="432" height="36" fill="#fffbeb" stroke="#cbd5e1"/>
    <text x="84" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">③ 兄弟姊妹</text>
    <text x="196" y="166" text-anchor="middle" font-size="10.5" fill="#334155">遺產 1/2</text>
    <text x="304" y="166" text-anchor="middle" font-size="10.5" fill="#334155">合得 1/2（均分）</text>
    <text x="404" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">配偶1/2；手足1/3</text>

    <rect x="24" y="180" width="432" height="36" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="84" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">④ 祖父母</text>
    <text x="196" y="202" text-anchor="middle" font-size="10.5" fill="#334155">遺產 2/3</text>
    <text x="304" y="202" text-anchor="middle" font-size="10.5" fill="#334155">合得 1/3（均分）</text>
    <text x="404" y="202" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">配偶1/2；祖父1/3</text>
  </g>
  <text x="240" y="238" text-anchor="middle" font-size="10.5" fill="#475569">註：無①～④血親時，配偶單獨繼承全部（100%）；現行民法一律採「限定繼承」。</text>
</svg>`
                },
                {
                  heading: "刑事訴訟改良式當事人進行與「交互詰問」",
                  content:
                    "我國刑事訴訟採「改良式當事人進行主義」，檢察官負實質舉證責任（無罪推定原則），法院居於中立聽審角色。審判核心程序為「交互詰問」（刑訴第 166 條）：先由聲請傳喚證人之一方進行「主詰問」，再由對造進行「反詰問」以檢驗證詞破綻，必要時續行覆主詰問與覆反詰問，藉此落實被告之憲法對質詰問權。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>交互詰問順序：</mtext><mtext>主詰問</mtext><mo>&#8594;</mo><mtext>反詰問</mtext><mo>&#8594;</mo><mtext>覆主詰問</mtext><mo>&#8594;</mo><mtext>覆反詰問</mtext></math>',
                  svgCaption: "刑事法庭改良式當事人進行主義與交互詰問程序",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="刑事訴訟交互詰問程序圖">
  <defs>
    <marker id="civics-c3-2-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">刑事審判核心：改良式當事人進行與交互詰問</text>

  <rect x="176" y="44" width="128" height="44" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
  <text x="240" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">法官（中立聽審）</text>
  <text x="240" y="80" text-anchor="middle" font-size="9.5" fill="#475569">指揮訴訟、裁定異議</text>

  <rect x="28" y="106" width="126" height="52" rx="8" fill="#fef2f2" stroke="#ef4444"/>
  <text x="91" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">檢察官（原告）</text>
  <text x="91" y="146" text-anchor="middle" font-size="10" fill="#334155">負實質舉證責任</text>

  <rect x="190" y="108" width="100" height="48" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
  <text x="240" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">證人／鑑定人</text>
  <text x="240" y="146" text-anchor="middle" font-size="9.5" fill="#475569">具結陳述事實</text>

  <rect x="326" y="106" width="126" height="52" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="389" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">被告與辯護人</text>
  <text x="389" y="146" text-anchor="middle" font-size="10" fill="#334155">享無罪推定與反詰問</text>

  <line x1="154" y1="132" x2="186" y2="132" stroke="#2563eb" stroke-width="1.8" marker-end="url(#civics-c3-2-u2-s2-arr)"/>
  <line x1="326" y1="132" x2="294" y2="132" stroke="#2563eb" stroke-width="1.8" marker-end="url(#civics-c3-2-u2-s2-arr)"/>

  <g class="svg-anno">
    <rect x="24" y="174" width="432" height="64" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">詰問規則重點</text>
    <text x="36" y="213" font-size="10.5" fill="#334155">• 主詰問（聲請傳喚方）：原則「禁止誘導詰問」，須由證人自行陳述。</text>
    <text x="36" y="230" font-size="10.5" fill="#334155">• 反詰問（對造方）：得採「誘導詰問」直指矛盾，檢驗證人憑信性。</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "夫妻離婚後即喪失配偶身分，不再享有法定繼承權；但前婚姻所生之子女仍具直系血親卑親屬身分，不受父母離婚影響。"
            },
            advanced: {
              focus: "剖析刑事訴訟「證據排除法則」與 [超綱延伸] 「毒樹果實理論」及其例外（獨立來源、必然發現、稀釋原則）。",
              keyPoints: [
                {
                  heading: "違法取證與「證據排除法則」（刑訴第 158-4 條）",
                  content:
                    "為嚇阻檢警不法偵查（如無搜索票違法搜索、刑求逼供），刑事訴訟建立「證據排除法則」：違法取得之證據不得作為認定犯罪事實的依據。我國針對「非任意性自白」（刑求、詐欺等，第 156 條）採「絕對排除」；對一般公務員違背法定程序取得之物證（第 158-4 條），則由法院權衡「人權保障」與「公共利益維護」決定是否排除（相對排除）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>刑求自白（156 條）</mtext><mo>&#8658;</mo><mtext>絕對排除</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>違法搜索物證（158-4 條）</mtext><mo>&#8658;</mo><mtext>權衡人權與公益</mtext></math>',
                  svgCaption: "我國刑事訴訟證據排除法則之絕對排除與相對權衡架構",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="刑事訴訟證據排除法則圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">刑事訴訟違法取證與「證據排除法則」分類</text>

  <g class="svg-anno">
    <rect x="24" y="48" width="206" height="126" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
    <text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">絕對排除（無證據能力）</text>
    <text x="36" y="94" font-size="10.5" fill="#334155">• 刑訴第 156 條第 1 項：</text>
    <text x="36" y="112" font-size="10.5" fill="#334155">  強暴、脅迫、利誘、詐欺、</text>
    <text x="36" y="130" font-size="10.5" fill="#334155">  疲勞訊問取得之非任意自白</text>
    <text x="36" y="156" font-size="10.5" font-weight="700" fill="#b91c1c">→ 縱使內容屬實亦絕對排除</text>

    <rect x="250" y="48" width="206" height="126" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">相對排除（權衡認定）</text>
    <text x="262" y="94" font-size="10.5" fill="#334155">• 刑訴第 158-4 條：</text>
    <text x="262" y="112" font-size="10.5" fill="#334155">  公務員違背法定程序取得</text>
    <text x="262" y="130" font-size="10.5" fill="#334155">  之證據（如無令狀違法搜索）</text>
    <text x="262" y="156" font-size="10.5" font-weight="700" fill="#1d4ed8">→ 審酌人權保障與公益維護</text>

    <rect x="24" y="188" width="432" height="48" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">核心憲法精神：寧縱毋枉、程序正義優先於純粹真實發現</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#334155">防止國家機關以違法手段追訴犯罪，避免司法公信力自我腐蝕。</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 毒樹果實理論（Fruit of the Poisonous Tree）與三大例外",
                  content:
                    "[超綱延伸] 源自美國憲法判例的「毒樹果實理論」指：若最初取得證據的手段違法（毒樹，如違法監聽或刑求供詞），則依據該線索進一步派生查獲的二次證據（毒果，如依違法監聽位置搜出的贓物）原則上亦應一併排除。但實務上承認三大例外，可「斬斷毒樹因果」而容許採用：(1) 獨立來源（另由合法管道取得）；(2) 必然發現（即便不違法也必然會查獲）；(3) 因果稀釋（中間介入當事人自由意志）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>違法取證（毒樹）</mtext><mo>&#8594;</mo><mtext>衍生證據（毒果）原則排除</mtext><mspace width="0.6em"/><mo>(</mo><mtext>例外：獨立來源 / 必然發現 / 稀釋</mtext><mo>)</mo></math>',
                  svgCaption: "[超綱延伸] 毒樹果實理論因果鏈與三大例外斬斷點",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="毒樹果實理論與例外圖解">
  <defs>
    <marker id="civics-c3-2-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 毒樹果實理論（衍生證據排除）與三大例外</text>

  <rect x="28" y="54" width="128" height="64" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
  <text x="92" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">毒樹（違法取證）</text>
  <text x="92" y="96" text-anchor="middle" font-size="10" fill="#334155">無票違法監聽／刑求</text>
  <text x="92" y="112" text-anchor="middle" font-size="9.5" fill="#b91c1c">一次證據排除</text>

  <line x1="156" y1="86" x2="202" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#civics-c3-2-u2-a2-arr)"/>
  <text x="179" y="78" text-anchor="middle" font-size="9.5" fill="#b91c1c">衍生線索</text>

  <rect x="206" y="54" width="126" height="64" rx="8" fill="#fff7ed" stroke="#f97316" stroke-width="1.8"/>
  <text x="269" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">毒果（衍生證據）</text>
  <text x="269" y="96" text-anchor="middle" font-size="10" fill="#334155">循線查獲之凶器贓物</text>
  <text x="269" y="112" text-anchor="middle" font-size="9.5" fill="#c2410c">原則上亦遭污染排除</text>

  <line x1="332" y1="86" x2="366" y2="86" stroke="#dc2626" stroke-width="2" marker-end="url(#civics-c3-2-u2-a2-arr)"/>

  <rect x="370" y="54" width="86" height="64" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="413" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">不得作為</text>
  <text x="413" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">有罪依據</text>

  <g class="svg-anno">
    <rect x="24" y="138" width="432" height="98" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">毒樹果實三大例外（例外容許具備證據能力）</text>
    <text x="36" y="180" font-size="10.5" fill="#334155">1. 獨立來源例外：另有完全合法之獨立線報查獲同一證據。</text>
    <text x="36" y="200" font-size="10.5" fill="#334155">2. 必然發現例外：地毯式合法搜山隊伍原本即必然會發現該證物。</text>
    <text x="36" y="220" font-size="10.5" fill="#334155">3. 因果稀釋例外：事隔多日後被告在律師陪同下出於自由意志主動坦承。</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「私人」非法錄音或竊取證據原則上不直接適用針對公權力的證據排除法則，但若涉及重大隱私侵害或受檢警教唆，法院仍可能排除。"
            }
          },
          confusions: [
            {
              title: "民法「應繼分」與「特留分」之區分",
              compareTable: {
                headers: ["比較項目", "法定應繼分（第 1144 條）", "特留分（第 1223 條）"],
                rows: [
                  ["適用時機", "被繼承人「未立遺囑」時之遺產分配比例", "被繼承人「立遺囑」處分遺產時之最低保障下限"],
                  ["計算基準", "遺產總額依順位與人數按比例計算", "配偶/子女/父母＝應繼分×1/2；手足/祖父母＝應繼分×1/3"],
                  ["受侵害救濟", "無遺囑侵害問題", "繼承人得行使「扣減權」補足特留分差額"]
                ]
              },
              trapAlert: "切勿把兄弟姊妹的特留分誤算為 1/2！直系血親卑親屬、父母、配偶是 1/2，兄弟姊妹與祖父母是 1/3。"
            },
            {
              title: "「代位繼承」與「拋棄繼承」之法律效果",
              compareTable: {
                headers: ["比較項目", "代位繼承（第 1140 條）", "拋棄繼承（第 1174 條）"],
                rows: [
                  ["發生原因", "第一順位子女於繼承開始前「先死亡或喪失繼承權」", "繼承人於知悉得繼承起「3 個月內」以書面向法院聲明拋棄"],
                  ["繼承權移轉", "由該子女之直系血親卑親屬（孫輩）代位承接其應繼分", "「不會」發生代位繼承；其應繼分歸屬於同順位其他繼承人"],
                  ["適用順位", "僅限第一順位直系血親卑親屬（兄弟姊妹不適用）", "各順位繼承人皆可拋棄"]
                ]
              },
              trapAlert: "兒子「拋棄繼承」時，孫子「不能」代位繼承！只有兒子先於祖父死亡或喪失繼承權，孫子才代位繼承。"
            }
          ],
          questions: [
            {
              id: "civics-c3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "物權善意",
              stem: "甲將自己的限量版吉他借給乙練習，乙竟擅自將吉他以市價賣給不知情且無重大過失的丙，並已交付吉他。依我國民法規定，該吉他的所有權歸屬與甲的救濟方式為何？",
              options: [
                { label: "A", text: "因乙無權處分，買賣與所有權移轉皆絕對無效，丙須無條件歸還" },
                { label: "B", text: "丙依動產善意受讓取得吉他所有權，甲僅得向乙請求損害賠償" },
                { label: "C", text: "該吉他屬盜贓物，甲得於 5 年內向丙無償請求回復" },
                { label: "D", text: "因未向地政機關辦理移轉登記，故丙尚未取得所有權" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "吉他為動產且係甲自願借予乙（非盜贓或遺失物）。",
                  "丙不知乙無處分權（善意無重大過失）且已受領交付，依民法第 801、948 條善意受讓取得所有權。",
                  "甲喪失所有權，僅得依侵權行為或不當得利向乙求償。"
                ],
                conceptBasis: "民法第 801、948 條動產善意受讓制度。",
                optionAnalysis: {
                  A: "錯誤：為保護交易安全，動產善意受讓使善意第三人丙原始取得所有權。",
                  B: "正確：非盜贓遺失物經善意受讓即生所有權移轉效力，原所有人甲僅能向無權處分人乙求償。",
                  C: "錯誤：借用物被擅賣非盜贓物，且盜贓物回復期間為 2 年而非 5 年。",
                  D: "錯誤：吉他為動產，採交付生效而非地政登記。"
                }
              }
            },
            {
              id: "civics-c3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "智財保護",
              stem: "某大學生將自己原創繪製的漫畫上傳至個人社群平台，未曾向經濟部智慧財產局申請任何登記，卻遭廠商未經授權印製成帆布袋販售。依我國《著作權法》，下列敘述何者正確？",
              options: [
                { label: "A", text: "因未事先申請註冊登記，該大學生尚未取得著作權，無法提告" },
                { label: "B", text: "該大學生須先申請設計專利核准後，始能主張侵害著作權" },
                { label: "C", text: "著作權採創作保護主義，作品完成即自動受保護，可依法請求民事賠償與追究刑責" },
                { label: "D", text: "因作品公開於網路免費瀏覽，廠商印製販售自動構成第 65 條合理使用" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "我國《著作權法》第 10 條採「創作保護主義」，著作人於著作完成時即享有著作權，無須申請註冊。",
                  "廠商未經授權將他人漫畫印製商品營利，嚴重影響市場價值，顯非合理使用。"
                ],
                conceptBasis: "著作權創作保護主義與合理使用要件。",
                optionAnalysis: {
                  A: "錯誤：專利權與商標權採註冊主義，著作權不須註冊即自動取得。",
                  B: "錯誤：著作權與專利權分屬不同法制，不以取得專利為前提。",
                  C: "正確：創作完成即享有人格權與財產權，可對商業盜印者提告求償。",
                  D: "錯誤：網路公開不代表放棄著作權，商業營利印製更不符合合理使用。"
                }
              }
            },
            {
              id: "civics-c3-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "應繼分計算",
              stem: "大明因病去世，遺有遺產 1,200 萬元（未立遺囑）。大明在世親屬有配偶小美、母親、哥哥與妹妹，但無子女。依我國民法第 1138 條與第 1144 條規定，誰有權繼承遺產？各分得多少？",
              options: [
                { label: "A", text: "小美 600 萬元；母親、哥哥、妹妹各分得 200 萬元" },
                { label: "B", text: "小美 800 萬元；母親 400 萬元；哥哥與妹妹無權繼承" },
                { label: "C", text: "小美、母親、哥哥、妹妹四人按人數均分，各 300 萬元" },
                { label: "D", text: "小美 600 萬元；母親 600 萬元；哥哥與妹妹無權繼承" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "依民法第 1138 條，無第一順位直系血親卑親屬，由第二順位「父母」（母親）繼承；第三順位兄弟姊妹（哥哥、妹妹）無繼承權。",
                  "依民法第 1144 條，配偶與第二順位父母同為繼承時，配偶應繼分為遺產 1/2（600 萬元），母親分得其餘 1/2（600 萬元）。"
                ],
                conceptBasis: "民法第 1138 條繼承順位排除原則與第 1144 條配偶應繼分。",
                optionAnalysis: {
                  A: "錯誤：第二順位母親仍在世，第三順位兄弟姊妹不得共同繼承。",
                  B: "錯誤：配偶應繼分占 2/3 僅適用於與第四順位祖父母同為繼承時。",
                  C: "錯誤：配偶僅與第一順位子女同繼承時才按人數均分，且兄弟姊妹無繼承權。",
                  D: "正確：配偶與第二順位母親各得 1/2，即各 600 萬元，第三順位手足無權繼承。"
                }
              }
            },
            {
              id: "civics-c3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "特留分計算",
              stem: "承續民法繼承規範，假設老王去世留有遺產 1,200 萬元，在世法定繼承人僅有配偶與 1 名哥哥（無子女、父母已歿）。老王生前立下有效遺囑，聲明「全部遺產 1,200 萬元均歸配偶單獨繼承，哥哥一毛都不得拿」。若哥哥依法行使特留分扣減權，哥哥最多可請求分得多少遺產？",
              options: [
                { label: "A", text: "200 萬元" },
                { label: "B", text: "300 萬元" },
                { label: "C", text: "600 萬元" },
                { label: "D", text: "0 元（因遺囑自由優先）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "先算哥哥的法定應繼分：配偶與第三順位兄弟姊妹（1 名哥哥）同繼承，配偶 1/2（600 萬）、哥哥 1/2（600 萬）。",
                  "依民法第 1223 條第 3 款，兄弟姊妹之特留分為其應繼分之「1/3」。",
                  "哥哥特留分 = 600 萬元 × (1/3) = 200 萬元。"
                ],
                conceptBasis: "民法第 1144 條配偶應繼分與第 1223 條兄弟姊妹特留分（1/3）。",
                optionAnalysis: {
                  A: "正確：哥哥應繼分為 600 萬元，特留分為應繼分的 1/3，即 200 萬元。",
                  B: "錯誤：300 萬元係誤以直系卑親屬／父母的 1/2 比例計算所致。",
                  C: "錯誤：600 萬元是無遺囑時的法定「應繼分」，非遺囑下的「特留分」。",
                  D: "錯誤：民法遺囑自由不得侵害法定繼承人之特留分，哥哥得行使扣減權。"
                }
              }
            },
            {
              id: "civics-c3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "交互詰問",
              stem: "刑事審判庭上，檢察官聲請傳喚目擊證人出庭作證。在交互詰問過程中，下列哪一項法庭程序符合我國《刑事訴訟法》之規定？",
              options: [
                { label: "A", text: "應先由辯護人進行主詰問，再由檢察官進行反詰問" },
                { label: "B", text: "由檢察官先行主詰問（原則禁止誘導），再由辯護人進行反詰問（得採誘導詰問）" },
                { label: "C", text: "全程僅由法官一人訊問證人，檢辯雙方不得直接向證人發問" },
                { label: "D", text: "證人拒絕回答辯護人反詰問時，其警詢筆錄仍可無條件作為定罪唯一證據" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依刑訴第 166 條，由「聲請傳喚之一方」（本題為檢察官）先進行主詰問，原則禁止誘導詰問；再由對造（辯護人）進行反詰問，得為誘導詰問以檢驗證詞真實性。"
                ],
                conceptBasis: "刑事訴訟法第 166 條交互詰問順序與誘導詰問規則。",
                optionAnalysis: {
                  A: "錯誤：由聲請傳喚證人的檢察官先主詰問，順序顛倒。",
                  B: "正確：檢察官先主詰問（原則禁誘導），辯護人後反詰問（允許誘導檢驗破綻）。",
                  C: "錯誤：此為舊職權進行主義，現行改良式當事人進行主義以檢辯交互詰問為主軸。",
                  D: "錯誤：剝奪被告對質詰問權之傳聞證據不得作為定罪唯一或主要依據。"
                }
              }
            },
            {
              id: "civics-c3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "合理使用",
              stem: "依我國《著作權法》第 9 條與第 65 條規定，下列哪一種利用行為「不會」構成著作權侵害？",
              options: [
                { label: "A", text: "補習班未經授權，整本影印暢銷英文雜誌並加印商標販售給學員" },
                { label: "B", text: "網紅將未授權電影完整剪輯成 15 分鐘「看完結局」爆雷影片牟利" },
                { label: "C", text: "高中老師於非營利課堂講義中，重製國家法律條文並於合理範圍內引用少量文句供學生評論分析" },
                { label: "D", text: "商業網站未經授權複製他家新聞媒體之完整深度專題報導並於頁面置入廣告" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "《著作權法》第 9 條規定憲法、法律、命令或公文不得為著作權之標的；且教學非營利、少量引用供評論分析符合第 52、65 條合理使用要件。"
                ],
                conceptBasis: "著作權法第 9 條不受保護標的與第 65 條合理使用四要件。",
                optionAnalysis: {
                  A: "錯誤：營利整本影印取代正版市場，明顯侵害重製權與散布權。",
                  B: "錯誤：高度替代原作觀影市場且具營利性質，實務多認定超出合理使用範圍。",
                  C: "正確：法律條文不受著作權保護，且非營利教學少量引用供評論屬合法合理使用。",
                  D: "錯誤：新聞深度專題報導屬語文著作，商業整篇複製顯構成侵權。"
                }
              }
            },
            {
              id: "civics-c3-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "反向辨析",
              stem: "關於我國刑事訴訟「證據排除法則」之規範與實務適用，下列敘述何者「錯誤」？",
              options: [
                { label: "A", text: "警察以刑求或疲勞訊問取得之被告自白，依刑訴第 156 條採絕對排除，不得作為證據" },
                { label: "B", text: "公務員違背法定程序（如無令狀違法搜索）取得之物證，法院應依第 158-4 條權衡人權保障與公益維護決定是否排除" },
                { label: "C", text: "證據排除法則的憲政目的之一，在於嚇阻偵查機關未來再度違法取證" },
                { label: "D", text: "只要違法取得之物證能百分之百證明被告確實犯罪，法院依法即「必須」全面採納作為有罪判決依據" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "刑事訴訟追求真實發現並非不計代價，若違法取證情節重大（如蓄意規避令狀原則侵害人權），縱使物證真實，法院依第 158-4 條權衡後仍應予以排除。"
                ],
                conceptBasis: "刑事訴訟法第 156 條與第 158-4 條證據排除法則與程序正義。",
                optionAnalysis: {
                  A: "不選（敘述正確）：非任意性自白依第 156 條第 1 項絕對無證據能力。",
                  B: "不選（敘述正確）：第 158-4 條明定公務員違背法定程序取證採人權與公益之相對權衡。",
                  C: "不選（敘述正確）：嚇阻國家公權力不法偵查與維護司法廉潔性是證據排除法則的核心功能。",
                  D: "正確（本敘述錯誤）：程序正義不可為追求實體真實而無限犧牲，重大違法取得之物證仍應排除。"
                }
              }
            },
            {
              id: "civics-c3-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱毒樹",
              stem: "[超綱延伸] 警方在無搜索票且無緊急情況下違法破門搜查嫌疑人甲之住處，取得一本密帳（一次證據），再依密帳地址循線於倉庫查獲大批偽鈔（衍生證據）。然而，法院審理時查明：檢察官早已另由線民合法舉報取得合法搜索票，並於同日派員前往該倉庫搜索。依「毒樹果實理論」及其例外，法院對該批偽鈔之證據能力最可能如何認定？",
              options: [
                { label: "A", text: "符合「獨立來源／必然發現例外」，斬斷違法因果污染，該批偽鈔仍具證據能力" },
                { label: "B", text: "因密帳屬毒樹，無論有無其他合法搜索管道，偽鈔均應絕對排除" },
                { label: "C", text: "因偽鈔屬實體物證而非口頭自白，故不適用任何毒樹果實理論檢驗" },
                { label: "D", text: "檢察官合法搜索票因警方先前違法搜索而自動失效" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "違法搜索取得之密帳為「毒樹」，循線查獲之偽鈔原則上為「毒果」。",
                  "但本案檢察官已另由合法線民舉報取得合法搜索票前往同倉庫，符合「獨立來源例外」與「必然發現例外」，可切斷違法因果關係，容許該批偽鈔具備證據能力。"
                ],
                conceptBasis: "[超綱延伸] 毒樹果實理論之獨立來源例外與必然發現例外。",
                optionAnalysis: {
                  A: "正確：另由合法線報與搜索票查獲符合獨立來源／必然發現例外，可排除毒樹污染。",
                  B: "錯誤：毒樹果實理論承認獨立來源、必然發現與稀釋三大例外，並非絕對排除。",
                  C: "錯誤：毒樹果實理論正是用於檢驗違法取證衍生的物證與次生證據。",
                  D: "錯誤：檢察官獨立合法聲請之搜索票效力不受他組違法搜索影響。"
                }
              }
            }
          ]
        },
        {
          id: "c3-2-u3",
          gradeId: "c3",
          gradeLabel: "高三",
          semesterId: "c3-2",
          semesterLabel: "三下",
          bookLabel: "選修公民II",
          track: "選修II",
          code: "Ch6",
          title: "國際法、人道干預與全球治理",
          subtitle: "安理會否決權、ICJ 與 ICC 分工、WTO 爭端解決與巴黎協定",
          examTags: ["分科測驗", "安理會否決權", "ICJ與ICC", "WTO爭端解決", "巴黎協定"],
          summary:
            "解析聯合國安理會運作與常任理事國否決權對集體安全與人道干預（R2P）的影響；精準區分國際法院（ICJ）、國際刑事法院（ICC）與 WTO 爭端解決機構之管轄權；並探討《巴黎協定》氣候治理與國際非政府組織（INGO）在全球治理中的角色。",
          lessons: {
            basic: {
              focus: "認識聯合國安理會表決規則、國家主權與人道干預之拉鋸，以及跨國非政府組織（INGO）之全球治理功能。",
              keyPoints: [
                {
                  heading: "聯合國安理會表決機制與常任理事國否決權",
                  content:
                    "聯合國安全理事會共有 15 個理事國，包含 5 個常任理事國（美、俄、中、英、法，合稱 P5）與 10 個非常任理事國（任期 2 年）。依《聯合國憲章》第 27 條，實質性決議（如經濟制裁、派遣維和部隊、授權武力干預）須獲至少「9 票贊成」，且「5 個常任理事國均未投下反對票（否決權）」。實務慣例上，常任理事國投「棄權票」並不構成否決。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>安理會實質決議通過</mtext><mo>&#8660;</mo><mfenced><mrow><mtext>贊成票</mtext><mo>&#8805;</mo><mn>9</mn><mo>/</mo><mn>15</mn></mrow></mfenced><mo>&#8743;</mo><mfenced><mrow><mtext>P5 零反對票</mtext></mrow></mfenced></math>',
                  svgCaption: "聯合國安理會 15 席結構與實質決議否決權判別流程",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="聯合國安理會否決權機制圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">聯合國安全理事會（UNSC）15 席結構與表決規則</text>

  <g class="svg-anno">
    <rect x="24" y="46" width="206" height="92" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
    <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">5 個常任理事國（P5）</text>
    <text x="127" y="92" text-anchor="middle" font-size="11" fill="#334155">美國、英國、法國、俄羅斯、中國</text>
    <text x="127" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">具「一票否決權」（實質議題）</text>
    <text x="127" y="130" text-anchor="middle" font-size="9.5" fill="#475569">註：投「棄權票」不構成否決！</text>

    <rect x="250" y="46" width="206" height="92" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">10 個非常任理事國</text>
    <text x="353" y="92" text-anchor="middle" font-size="11" fill="#334155">由聯合國大會依區域配額選出</text>
    <text x="353" y="114" text-anchor="middle" font-size="10.5" fill="#1d4ed8">任期 2 年，不得連任</text>
    <text x="353" y="130" text-anchor="middle" font-size="9.5" fill="#475569">無否決權，但票數影響是否達 9 票</text>

    <rect x="24" y="154" width="432" height="82" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">決議效力與國際政治困境</text>
    <text x="36" y="198" font-size="10.5" fill="#334155">• 安理會是聯合國唯一可對會員國做出「具法律拘束力強制制裁／派兵決議」的機構。</text>
    <text x="36" y="218" font-size="10.5" fill="#b91c1c">• 困境：若危機涉及 P5 自身或盟友利益，常因遭否決而陷入集體安全癱瘓。</text>
  </g>
</svg>`
                },
                {
                  heading: "跨國非政府組織（INGO）與全球治理",
                  content:
                    "全球化使氣候變遷、跨國疫情、人權迫害與難民危機無法單靠單一主權國家解決，形成多元行為者共同參與的「全球治理（Global Governance）」。國際非政府組織（INGO，如國際特赦組織、無國界醫生、綠色和平）不隸屬任何政府，雖無強制公權力，卻能透過實地救援、調查報告、輿論倡議與參與國際公約談判，監督各國政府落實人權與環保規範。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>全球治理</mtext><mo>=</mo><mtext>主權國家</mtext><mo>+</mo><mtext>IGO（政府間組織）</mtext><mo>+</mo><mtext>INGO（非政府組織）</mtext><mo>+</mo><mtext>跨國企業</mtext></math>',
                  svgCaption: "全球治理多元行為者分工與 IGO／INGO 比較",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="全球治理IGO與INGO比較圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">全球治理兩大組織支柱：IGO vs. INGO</text>

  <g class="svg-anno">
    <rect x="24" y="48" width="206" height="132" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">IGO（政府間國際組織）</text>
    <text x="36" y="94" font-size="10.5" fill="#334155">• 成員：主權國家政府代表</text>
    <text x="36" y="114" font-size="10.5" fill="#334155">• 依據：國家間條約或憲章</text>
    <text x="36" y="134" font-size="10.5" fill="#334155">• 例：UN、WTO、WHO、EU</text>
    <text x="36" y="160" font-size="10" font-weight="700" fill="#1d4ed8">具較高條約法理與制度權威</text>

    <rect x="250" y="48" width="206" height="132" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">INGO（國際非政府組織）</text>
    <text x="262" y="94" font-size="10.5" fill="#334155">• 成員：民間個人或公益團體</text>
    <text x="262" y="114" font-size="10.5" fill="#334155">• 特色：非營利、獨立於政府</text>
    <text x="262" y="134" font-size="10.5" fill="#334155">• 例：無國界醫生、綠色和平</text>
    <text x="262" y="160" font-size="10" font-weight="700" fill="#047857">具高度彈性、揭弊倡議與救援力</text>

    <rect x="24" y="194" width="432" height="44" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">台灣參與國際空間之重要管道</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#334155">因外交處境參與 IGO 受限，台灣民間常透過 INGO 與 WTO/APEC 經貿平台貢獻全球治理。</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "紅十字國際委員會（ICRC）與無國界醫生（MSF）屬重要國際人道組織；聯合國（UN）與世界貿易組織（WTO）則屬政府間國際組織（IGO）。"
            },
            standard: {
              focus: "精準辨析國際法院（ICJ）、國際刑事法院（ICC）與 WTO 爭端解決機制之管轄權，並理解《巴黎協定》氣候治理設計。",
              keyPoints: [
                {
                  heading: "三大國際司法與爭端解決機制比較（ICJ / ICC / WTO）",
                  content:
                    "「國際法院（ICJ）」為聯合國主要司法機關，設於荷蘭海牙，僅審理「國家與國家」之間的領土、條約與海洋法爭端（不審個人），且採同意管轄原則；「國際刑事法院（ICC）」依《羅馬規約》設立（非聯合國下屬機關），專門起訴審判犯下滅絕種族罪、危害人類罪、戰爭罪與侵略罪之「個人」（如獨裁元首或軍事將領）；「WTO 爭端解決機構（DSB）」則專責審理會員間貿易糾紛，勝訴方可獲授權對敗訴方實施「貿易報復關稅」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>ICJ（國對國）</mtext><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>ICC（追究個人國際重罪）</mtext><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>WTO DSB（貿易報復授權）</mtext></math>',
                  svgCaption: "ICJ、ICC 與 WTO 爭端解決機構之審理對象與執行力對照",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="ICJ與ICC與WTO爭端解決對照圖">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">三大國際司法與爭端解決機制精準比較</text>

  <g class="svg-anno">
    <rect x="24" y="48" width="136" height="188" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="92" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">國際法院（ICJ）</text>
    <text x="34" y="94" font-size="10.5" fill="#334155">隸屬：聯合國核心機關</text>
    <text x="34" y="114" font-size="10.5" font-weight="700" fill="#1d4ed8">當事人：僅限主權國家</text>
    <text x="34" y="136" font-size="10.5" fill="#334155">案件：領土、條約、海界</text>
    <text x="34" y="158" font-size="10.5" fill="#334155">管轄：須雙方國家同意</text>
    <text x="34" y="182" font-size="10" fill="#b91c1c">限制：無直屬國際警察</text>
    <text x="34" y="200" font-size="10" fill="#475569">執行須仰賴安理會或</text>
    <text x="34" y="216" font-size="10" fill="#475569">各國自主遵守</text>

    <rect x="172" y="48" width="136" height="188" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">國際刑事法院（ICC）</text>
    <text x="182" y="94" font-size="10.5" fill="#334155">依據：《羅馬規約》獨立</text>
    <text x="182" y="114" font-size="10.5" font-weight="700" fill="#b91c1c">被告：自然人「個人」</text>
    <text x="182" y="136" font-size="10.5" fill="#334155">罪名：種族滅絕、戰爭</text>
    <text x="182" y="156" font-size="10.5" fill="#334155">罪、危害人類、侵略罪</text>
    <text x="182" y="180" font-size="10" fill="#047857">原則：「補充管轄權」</text>
    <text x="182" y="198" font-size="10" fill="#475569">（本國不願或無力審判</text>
    <text x="182" y="216" font-size="10" fill="#475569">時才介入；無死刑）</text>

    <rect x="320" y="48" width="136" height="188" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="388" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">WTO 爭端解決</text>
    <text x="330" y="94" font-size="10.5" fill="#334155">機構：爭端解決機構 DSB</text>
    <text x="330" y="114" font-size="10.5" font-weight="700" fill="#047857">當事人：WTO 會員</text>
    <text x="330" y="136" font-size="10.5" fill="#334155">（含台灣單獨關稅區）</text>
    <text x="330" y="158" font-size="10.5" fill="#334155">案件：傾銷、補貼、關稅</text>
    <text x="330" y="182" font-size="10" font-weight="700" fill="#1d4ed8">執行力：授權貿易報復</text>
    <text x="330" y="200" font-size="10" fill="#475569">近年上訴機構因委員</text>
    <text x="330" y="216" font-size="10" fill="#475569">任命受阻而面臨停擺</text>
  </g>
</svg>`
                },
                {
                  heading: "全球氣候治理：《京都議定書》到《巴黎協定》",
                  content:
                    "1997 年《京都議定書》採「由上而下」強制分配減碳額度，且僅強制已開發國家減排，引發美中等國退出或未受約束。2015 年《巴黎協定》改採「由下而上」的「國家自定貢獻（NDC）」，目標將全球升溫控制在工業化前 2°C 以內（並努力限制在 1.5°C），要求所有締約國每 5 年定期更新並逐步強化減碳承諾（棘輪機制），兼顧普遍參與與透明盤點。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>巴黎協定目標：</mtext><mi>&#916;</mi><mi>T</mi><mo>&lt;</mo><mn>2</mn><mo>&#176;</mo><mtext>C（力爭 </mtext><mn>1.5</mn><mo>&#176;</mo><mtext>C）</mtext><mspace width="0.6em"/><mo>+</mo><mspace width="0.6em"/><mtext>每 5 年強化 NDC</mtext></math>',
                  svgCaption: "《京都議定書》與《巴黎協定》氣候治理模式演進圖",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="京都議定書與巴黎協定比較圖">
  <defs>
    <marker id="civics-c3-2-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">全球氣候公約演進：《京都議定書》→《巴黎協定》</text>

  <g class="svg-anno">
    <rect x="24" y="48" width="194" height="132" rx="8" fill="#fffbeb" stroke="#f59e0b"/>
    <text x="121" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">1997《京都議定書》</text>
    <text x="34" y="94" font-size="10.5" fill="#334155">• 模式：由上而下強制配額</text>
    <text x="34" y="114" font-size="10.5" fill="#334155">• 對象：僅強制已開發國家</text>
    <text x="34" y="134" font-size="10.5" fill="#334155">• 缺陷：美國未批准、開發中</text>
    <text x="44" y="152" font-size="10.5" fill="#334155">排碳大國無強制上限</text>
    <text x="34" y="172" font-size="10" fill="#b91c1c">覆蓋全球碳排比例不足</text>

    <line x1="218" y1="114" x2="256" y2="114" stroke="#2563eb" stroke-width="2.2" marker-end="url(#civics-c3-2-u3-s2-arr)"/>

    <rect x="262" y="48" width="194" height="132" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.8"/>
    <text x="359" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">2015《巴黎協定》</text>
    <text x="272" y="94" font-size="10.5" fill="#334155">• 模式：由下而上自主 NDC</text>
    <text x="272" y="114" font-size="10.5" fill="#334155">• 對象：全體締約國共同參與</text>
    <text x="272" y="134" font-size="10.5" fill="#334155">• 機制：每 5 年全球盤點強化</text>
    <text x="272" y="154" font-size="10.5" fill="#047857">• 目標：升溫 &lt; 2°C（力爭1.5°C）</text>
    <text x="272" y="172" font-size="10" fill="#b45309">挑戰：缺乏硬性違約罰則</text>

    <rect x="24" y="194" width="432" height="44" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">共同但有區別的責任（CBDR）與氣候正義</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#334155">已開發國家歷史碳排責任高，須提供綠色氣候基金與「損失與損害基金」協助脆弱島國調適。</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "台灣雖非聯合國會員國而無法參與 ICJ，但以「台澎金馬個別關稅領域」身分身為 WTO 正式會員，享有 WTO 爭端解決機構之完整提告與應訴權利。"
            },
            advanced: {
              focus: "深入探討「國家主權不干涉」與「人道干預／保護責任（R2P）」的法理衝突，以及 [超綱延伸] 國際法拘束力與「普遍管轄權」。",
              keyPoints: [
                {
                  heading: "主權不干涉 vs. 人道干預與「保護責任（R2P）」",
                  content:
                    "《聯合國憲章》第 2 條第 7 項確立「不干涉他國內政原則」，但面對種族滅絕與大規模人道屠殺時，國際社會於 2005 年聯合國世界高峰會提出「保護責任（Responsibility to Protect, R2P）」規範：主權不再只是統治特權，更是保護人民的責任；若一國政府明顯無力或不願保護國民免於種族滅絕、戰爭罪、種族清洗與危害人類罪，國際社會經安理會授權有責任採取外交、制裁乃至最後手段之軍事干預。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>R2P 三支柱：</mtext><mtext>① 國家首要保護責任</mtext><mo>&#8594;</mo><mtext>② 國際協助建構能力</mtext><mo>&#8594;</mo><mtext>③ 及時果斷集體行動</mtext></math>',
                  svgCaption: "保護責任（R2P）三支柱與主權人權平衡框架",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="保護責任R2P三支柱圖解">
  <defs>
    <marker id="civics-c3-2-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">人道干預與「保護責任（R2P）」三大支柱</text>

  <g class="svg-anno">
    <rect x="24" y="48" width="132" height="114" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="90" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">第一支柱</text>
    <text x="90" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">國家首要責任</text>
    <text x="34" y="114" font-size="10" fill="#334155">各主權國須保護境內</text>
    <text x="34" y="130" font-size="10" fill="#334155">人民免於四大暴行</text>
    <text x="34" y="148" font-size="9.5" fill="#64748b">（主權即責任）</text>

    <line x1="156" y1="105" x2="174" y2="105" stroke="#2563eb" stroke-width="1.8" marker-end="url(#civics-c3-2-u3-a1-arr)"/>

    <rect x="176" y="48" width="132" height="114" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="242" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">第二支柱</text>
    <text x="242" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">國際援助與預防</text>
    <text x="186" y="114" font-size="10" fill="#334155">國際社會透過外交、</text>
    <text x="186" y="130" font-size="10" fill="#334155">經濟與人道援助協助</text>
    <text x="186" y="148" font-size="9.5" fill="#64748b">該國強化保護能力</text>

    <line x1="308" y1="105" x2="326" y2="105" stroke="#2563eb" stroke-width="1.8" marker-end="url(#civics-c3-2-u3-a1-arr)"/>

    <rect x="328" y="48" width="128" height="114" rx="8" fill="#fef2f2" stroke="#ef4444"/>
    <text x="392" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">第三支柱</text>
    <text x="392" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">果斷集體行動</text>
    <text x="338" y="114" font-size="10" fill="#334155">該國明顯失職時，經</text>
    <text x="338" y="130" font-size="10" fill="#334155">安理會授權制裁或干預</text>
    <text x="338" y="148" font-size="9.5" fill="#b91c1c">（軍事為最後手段）</text>

    <rect x="24" y="174" width="432" height="66" rx="8" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="240" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">實務爭議與批評</text>
    <text x="36" y="212" font-size="10" fill="#334155">• 批評者憂慮強權以「人道干預」為藉口進行選擇性政權更迭（如利比亞案例）。</text>
    <text x="36" y="229" font-size="10" fill="#334155">• 實務上常受限於安理會常任理事國（P5）否決權阻撓，致集體行動陷入僵局。</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 國際法法源、強行法（Jus Cogens）與普遍管轄權",
                  content:
                    "[超綱延伸] 依《國際法院規約》第 38 條，國際法主要法源為「國際條約」、「國際習慣法」與「一般法律原則」。其中禁止種族滅絕、禁止奴隸制與禁止酷刑屬於最高位階之「強行法（Jus Cogens）」，任何條約與之牴觸均無效。面對海盜或反人類暴行，國際法進一步發展出「普遍管轄權」，允許任何國家之國內法院縱使犯罪地與被告國籍均不在境內，仍得予以逮捕審判。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>國際法位階：</mtext><mtext>強行法（Jus Cogens）</mtext><mo>&gt;</mo><mtext>國際條約 / 國際習慣法</mtext><mo>&gt;</mo><mtext>軟法（Soft Law）</mtext></math>',
                  svgCaption: "[超綱延伸] 國際法法源位階與強行法／普遍管轄權架構",
                  svgDiagram: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 260" width="100%" role="img" aria-label="國際法法源位階與強行法圖解">
  <rect x="8" y="8" width="464" height="244" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 國際法法源階層、強行法與軟法對照</text>

  <g class="svg-anno">
    <rect x="34" y="46" width="412" height="44" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
    <text x="240" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">最高位階：強行法（Jus Cogens）</text>
    <text x="240" y="82" text-anchor="middle" font-size="10" fill="#334155">禁止種族滅絕、禁止酷刑與奴隸制（任何條約牴觸皆無效，不得克減）</text>

    <rect x="34" y="102" width="412" height="60" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">硬法（Hard Law，具法律拘束力）</text>
    <text x="240" y="140" text-anchor="middle" font-size="10.5" fill="#334155">① 國際條約（明示書面合意）　② 國際習慣法（長期通例＋法之確信）</text>
    <text x="240" y="155" text-anchor="middle" font-size="9.5" fill="#475569">③ 文明各國承認之一般法律原則（如誠信原則、一事不再理）</text>

    <rect x="34" y="174" width="412" height="60" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="194" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">軟法（Soft Law，具政治道德號召力）</text>
    <text x="240" y="212" text-anchor="middle" font-size="10.5" fill="#334155">聯合國大會決議、宣言、行動綱領（如 1948 世界人權宣言原屬軟法）</text>
    <text x="240" y="227" text-anchor="middle" font-size="9.5" fill="#047857">註：軟法經各國長期實踐後，可能逐漸演變為具拘束力之國際習慣法</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "國際習慣法須同時具備「客觀要素（各國長期反覆實踐）」與「主觀要素（法之確信 opinio juris，相信此為法律義務）」始得成立。"
            }
          },
          confusions: [
            {
              title: "「國際法院（ICJ）」與「國際刑事法院（ICC）」之辨析",
              compareTable: {
                headers: ["比較項目", "國際法院（ICJ）", "國際刑事法院（ICC）"],
                rows: [
                  ["與聯合國關係", "聯合國六大主要機關之一", "依《羅馬規約》設立之獨立國際司法組織"],
                  ["審理對象", "僅限「主權國家」之間的法律爭端", "追究犯下四大國際重罪之「自然人個人」"],
                  ["管轄原則", "須爭端國家雙方同意接受管轄", "補充管轄權（本國司法不願或無能審判時介入）"]
                ]
              },
              trapAlert: "兩者總部都在「荷蘭海牙」，極易混淆！記住：國告國找 ICJ，起訴戰犯個人找 ICC！"
            },
            {
              title: "安理會常任理事國「否決權」與「棄權票」之效果",
              compareTable: {
                headers: ["投票行為（實質性議題）", "對決議通過之影響", "實務說明"],
                rows: [
                  ["任一 P5 投「反對票」", "決議立即遭否決（不通過）", "縱使其餘 14 國全數贊成亦無法通過"],
                  ["P5 投「棄權票」", "不構成否決", "只要全體贊成票仍達 ≥9 票且無其他 P5 反對，決議照常通過"],
                  ["程序性議題（如議程）", "P5 無否決權", "僅須任 9 個理事國贊成即可通過"]
                ]
              },
              trapAlert: "切勿以為常任理事國「棄權」就等於否決！依聯合國長期實務慣例，只有投下明確「反對票」才構成否決。"
            }
          ],
          questions: [
            {
              id: "civics-c3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "安理會規則",
              stem: "聯合國安全理事會針對某國人道危機之「實質性制裁決議」進行表決，結果共有 11 個理事國投贊成票、3 個理事國投棄權票（含 1 個常任理事國）、1 個常任理事國投反對票。依《聯合國憲章》與實務慣例，該決議結果為何？",
              options: [
                { label: "A", text: "通過，因贊成票已超過 9 票門檻" },
                { label: "B", text: "通過，因棄權與反對票合計未過半數" },
                { label: "C", text: "不通過，因有 1 個常任理事國投下反對票行使否決權" },
                { label: "D", text: "改送交聯合國大會以多數決強制推翻否決權" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "安理會實質性決議須同時滿足「贊成票 ≥ 9」且「5 個常任理事國無人反對」。",
                  "本題雖獲 11 票贊成，但因有 1 個常任理事國投下反對票，觸發否決權，決議不通過。"
                ],
                conceptBasis: "聯合國憲章第 27 條安理會實質議題表決與否決權規則。",
                optionAnalysis: {
                  A: "錯誤：忽略常任理事國反對票之一票否決效力。",
                  B: "錯誤：安理會實質決議並非單純多數決，須 P5 無反對票。",
                  C: "正確：只要任一常任理事國投下反對票，實質性決議即遭否決。",
                  D: "錯誤：聯合國大會決議不具安理會強制制裁效力，亦無法推翻 P5 否決權。"
                }
              }
            },
            {
              id: "civics-c3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "全球治理",
              stem: "下列國際組織中，哪一項屬於由民間專業人士組成、獨立於各國政府之外，並以跨國緊急醫療救援聞名的「國際非政府組織（INGO）」？",
              options: [
                { label: "A", text: "世界衛生組織（WHO）" },
                { label: "B", text: "世界貿易組織（WTO）" },
                { label: "C", text: "歐洲聯盟（EU）" },
                { label: "D", text: "無國界醫生（MSF）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "WHO、WTO、EU 皆由主權國家或關稅領域政府組成，屬於政府間國際組織（IGO）。",
                  "無國界醫生（Médecins Sans Frontières, MSF）為民間獨立跨國醫療人道團體，屬典型 INGO。"
                ],
                conceptBasis: "政府間國際組織（IGO）與國際非政府組織（INGO）之辨識。",
                optionAnalysis: {
                  A: "錯誤：WHO 為聯合國專門機構，屬 IGO。",
                  B: "錯誤：WTO 為政府間多邊貿易組織，屬 IGO。",
                  C: "錯誤：EU 為區域超國家政府間整合組織，屬 IGO。",
                  D: "正確：無國界醫生為民間非營利跨國人道救援組織，屬典型 INGO。"
                }
              }
            },
            {
              id: "civics-c3-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "ICJ與ICC",
              stem: "某戰亂國家的前軍事將領被指控於內戰期間下令屠殺平民並徵召童兵，該國國內法院因政局動盪無力追訴，國際社會欲追究該名將領「個人」的戰爭罪與危害人類罪刑事責任。此案應由下列哪一個國際機構管轄審理？",
              options: [
                { label: "A", text: "國際刑事法院（ICC）" },
                { label: "B", text: "國際法院（ICJ）" },
                { label: "C", text: "世界貿易組織爭端解決機構（WTO DSB）" },
                { label: "D", text: "國際貨幣基金理事會（IMF）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "追究「個人」犯下戰爭罪、危害人類罪、種族滅絕罪之刑事責任，且於國內法院無力或不願審判時補充介入者，為依《羅馬規約》設立之國際刑事法院（ICC）。",
                  "國際法院（ICJ）僅審理國家間爭端，不審理個人刑事責任。"
                ],
                conceptBasis: "國際刑事法院（ICC）之個人刑事管轄與補充性原則。",
                optionAnalysis: {
                  A: "正確：ICC 專責審判個人所犯四大國際核心重罪，並具補充管轄權。",
                  B: "錯誤：ICJ 僅審理主權國家間之爭端，不受理對個人之刑事起訴。",
                  C: "錯誤：WTO DSB 僅處理會員間國際貿易糾紛。",
                  D: "錯誤：IMF 為國際金融組織，無司法審判權。"
                }
              }
            },
            {
              id: "civics-c3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "巴黎協定",
              stem: "相較於 1997 年的《京都議定書》，2015 年通過的《巴黎協定》在減碳制度設計上採取了哪一項關鍵轉變，以大幅提高全球各國的參與廣度？",
              options: [
                { label: "A", text: "改採由聯合國安理會對未達標國家直接發動軍事制裁" },
                { label: "B", text: "改採「由下而上」的國家自定貢獻（NDC），並要求各國每 5 年定期盤點與強化減排目標" },
                { label: "C", text: "免除所有開發中國家的減排報告義務，僅要求歐盟單獨減碳" },
                { label: "D", text: "放棄溫室氣體減量目標，全面改採核能發電補貼" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "《巴黎協定》記取《京都議定書》由上而下強制配額導致美中等大國缺席的教訓，改採各國自主提出「國家自定貢獻（NDC）」並搭配每 5 年全球盤點與逐次加嚴（棘輪機制）。"
                ],
                conceptBasis: "《巴黎協定》由下而上 NDC 機制與每 5 年強化盤點。",
                optionAnalysis: {
                  A: "錯誤：《巴黎協定》並無安理會軍事制裁條款，而是依賴透明度與國際同儕壓力。",
                  B: "正確：自主提交 NDC 結合每 5 年強化機制，成功促成全球絕大多數國家共同加入。",
                  C: "錯誤：《巴黎協定》要求所有締約國（含開發中國家）皆須提交 NDC 與盤點報告。",
                  D: "錯誤：《巴黎協定》核心即為控制全球升溫於 2°C 以內（力爭 1.5°C）之減排目標。"
                }
              }
            },
            {
              id: "civics-c3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "WTO爭端",
              stem: "甲國無預警對乙國出口的太陽能面板課徵歧視性高額懲罰關稅，乙國遂向世界貿易組織（WTO）爭端解決機構（DSB）提起申訴並獲判勝訴。若甲國在合理期限內仍拒不撤銷該違法關稅，依 WTO 機制乙國可採取下列何種合法救濟？",
              options: [
                { label: "A", text: "請求 WTO 派遣聯合國維和部隊進駐甲國海關" },
                { label: "B", text: "向國際刑事法院（ICC）起訴甲國經濟部長犯下戰爭罪" },
                { label: "C", text: "經 WTO 爭端解決機構授權，對甲國出口商品實施對等金額之「貿易報復關稅」" },
                { label: "D", text: "由 WTO 直接凍結甲國在國際貨幣基金的外匯存底" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "WTO 爭端解決機制之所以被稱為「最有牙齒的國際爭端機制」，在於敗訴方若拒不履行裁決，勝訴方可獲 DSB 授權中止減讓，即實施對等規模之貿易報復關稅。"
                ],
                conceptBasis: "WTO 爭端解決機構（DSB）之貿易報復授權機制。",
                optionAnalysis: {
                  A: "錯誤：WTO 無軍事或警察武力。",
                  B: "錯誤：貿易關稅爭端不屬 ICC 管轄之四大國際重罪。",
                  C: "正確：授權勝訴會員實施對等規模之貿易報復（中止減讓），是 WTO 確保裁決執行的核心手段。",
                  D: "錯誤：WTO 無權凍結會員國於 IMF 之金融資產。"
                }
              }
            },
            {
              id: "civics-c3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "R2P規範",
              stem: "聯合國於 2005 年提出「保護責任（R2P）」原則，試圖在「國家主權不干涉」與「人道干預」之間取得法理平衡。下列關於 R2P 核心精神的敘述，何者正確？",
              options: [
                { label: "A", text: "任何強權皆可未經聯合國授權，單方面出兵推翻他國不民主政府" },
                { label: "B", text: "國家主權高於一切，縱使政府對國民實施種族滅絕，國際社會亦絕對不得介入" },
                { label: "C", text: "僅適用於處理跨國關稅壁壘與智慧財產權侵害案件" },
                { label: "D", text: "主權即責任，當一國明顯無力或不願保護人民免於四大暴行時，國際社會經安理會授權應採取集體行動" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "R2P 將主權重新詮釋為「保護境內人民的責任」，涵蓋種族滅絕、戰爭罪、種族清洗與危害人類罪四大暴行，強調先預防協助，最後經安理會授權採行集體干預。"
                ],
                conceptBasis: "保護責任（R2P）三支柱原則與四大暴行適用範圍。",
                optionAnalysis: {
                  A: "錯誤：R2P 強調須透過聯合國安理會集體授權，反對單邊濫用武力。",
                  B: "錯誤：R2P 正是突破絕對主權觀，指出主權不能成為大規模人權暴行的盾牌。",
                  C: "錯誤：R2P 僅針對四大嚴重人道暴行，不適用於經貿糾紛。",
                  D: "正確：準確呈現 R2P「主權即責任」與安理會集體行動的核心內涵。"
                }
              }
            },
            {
              id: "civics-c3-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "反向辨析",
              stem: "關於聯合國安理會運作與國際司法機構之敘述，下列何者「錯誤」？",
              options: [
                { label: "A", text: "安理會表決實質性議案時，只要有任何一個常任理事國投下「棄權票」，該議案即視同遭否決而無法通過" },
                { label: "B", text: "國際法院（ICJ）為聯合國主要司法機關，但非經爭端國同意接受管轄，原則上無強制管轄權" },
                { label: "C", text: "國際刑事法院（ICC）採「補充管轄權」，原則上優先尊重犯罪地或被告國籍國之國內司法審判" },
                { label: "D", text: "台灣以「台澎金馬個別關稅領域」名義為 WTO 正式會員，可參與 WTO 爭端解決程序" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "依聯合國安理會長期實務慣例，常任理事國投「棄權票」並不構成否決！只要全體贊成票達 9 票以上且無任何 P5 投下反對票，實質性決議仍可順利通過。"
                ],
                conceptBasis: "安理會常任理事國棄權票效力、ICJ 同意管轄與 ICC 補充管轄原則。",
                optionAnalysis: {
                  A: "正確（本敘述錯誤）：常任理事國投棄權票不構成否決，僅明確投下「反對票」才觸發否決權。",
                  B: "不選（敘述正確）：ICJ 採國家同意管轄原則。",
                  C: "不選（敘述正確）：ICC 僅於國內法院不願或無力真誠追訴時補充介入。",
                  D: "不選（敘述正確）：我國為 WTO 正式會員，完整適用 WTO 爭端解決機制。"
                }
              }
            },
            {
              id: "civics-c3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "超綱國際法",
              stem: "[超綱延伸] 若甲、乙兩國簽署一份雙邊密約，約定共同在邊境販運人口並實施強迫奴役勞動。依《維也納條約法公約》與現代國際法法源位階理論，該條約之法律效力應如何評價？",
              options: [
                { label: "A", text: "有效，因國際法採主權平等與契約自由，兩國合意簽署即具拘束力" },
                { label: "B", text: "自始無效，因禁止奴隸制屬國際法最高位階之「強行法（Jus Cogens）」，任何條約牴觸均無效" },
                { label: "C", text: "效力未定，須視兩國是否為世界貿易組織會員而定" },
                { label: "D", text: "僅構成不具拘束力之軟法，但兩國仍可自由執行" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依《維也納條約法公約》第 53 條，條約在締結時與一般國際法強制規律（強行法 Jus Cogens，如禁止種族滅絕、禁止奴隸制、禁止酷刑）牴觸者，自始無效。"
                ],
                conceptBasis: "[超綱延伸] 國際法強行法（Jus Cogens）之絕對優先效力。",
                optionAnalysis: {
                  A: "錯誤：國家締約自由不得牴觸強行法底線。",
                  B: "正確：禁止奴隸制屬國際法強行法，與之牴觸之任何條約自始無效。",
                  C: "錯誤：強行法效力適用於全體國際社會，與是否為 WTO 會員無關。",
                  D: "錯誤：違反強行法之密約屬自始違法無效，絕非軟法。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
