/* 國中理化八年級講義與題庫資料 — 108 課綱（會考精熟導向・八上＋八下） */
window.JH_SCIENCE_DATA_G8 = {
  gradeId: "jh8",
  gradeLabel: "八年級理化",
  semesters: [
    {
      semesterId: "jh8-1",
      semesterLabel: "八上",
      bookTitle: "國中理化八上：密度濃度、波動光學與熱學原子",
      units: [
        /* ==================== Unit 1: jh8-1-u1 (Ch1) ==================== */
        {
          id: "jh8-1-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch1",
          title: "基本測量、密度與水溶液濃度",
          subtitle: "估計值讀數、天平量筒與密度 M−V 圖、重量百分濃度與溶解度曲線",
          examTags: ["測量估計值", "排水法測體積", "密度 M−V 圖", "重量百分濃度", "溶解度曲線", "飽和溶液"],
          summary:
            "本單元建立理化實驗的測量基礎：正確讀取直尺與量筒的最小刻度加一位估計值，利用天平與排水法求物體密度 D ＝ M / V，並從 M−V 圖斜率辨別純物質特性與沉浮關係；進而掌握重量百分濃度、百萬分點濃度（ppm）與溶解度曲線的析晶計算，銜接高中莫耳濃度與溶液稀釋定量。",
          seniorBridge: {
            title: "高中銜接：體積莫耳濃度、溶液稀釋配製與溶解度積",
            desc: "八上密度換算與重量百分濃度，是高中化學高一「溶液濃度換算（P% ↔ M）」與定量配製標準液的直接基石。",
            href: "../../chem/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練長度、體積與質量測量的估計值規則，並掌握密度公式 D ＝ M / V 與純物質密度特性。",
              quickCheck: "測量值必為「準確值＋一位估計值」；同一純物質（定溫定壓下）切半後質量與體積減半，但密度不變。",
              keyPoints: [
                {
                  heading: "基本測量：估計值讀數與上皿天平操作",
                  content:
                    "使用直尺或量筒測量時，讀數須記錄至「最小刻度的下一位（估計值）」，例如最小刻度為 0.1 cm 的直尺，若物體恰好對齊 12.5 cm，應記為 12.50 cm（末位 0 為估計值，不可省略）。讀取量筒液面時視線須與凹液面中央最低處保持水平；若俯視會讀偏大，仰視會讀偏小。使用上皿天平前須先歸零（調整校準螺絲），左盤放待測物、右盤放砝碼，稱取化學藥品時兩盤須各放一張相同的稱量紙。",
                  formula: "測量值 ＝ 準確值 ＋ 一位估計值　｜　誤差 ↓ ＝ 多次測量取平均（先刪明顯偏差值）",
                  svgCaption: "量筒視線判讀與直尺估計值圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="量筒視線判讀與估計值圖解">
  <defs>
    <marker id="jhs8-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs8-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">量筒液面視線判讀與直尺估計值規範</text>
  <rect x="46" y="48" width="76" height="162" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.8"/>
  <path d="M 47 122 Q 84 138 121 122 L 121 209 L 47 209 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.4"/>
  <line x1="46" y1="90" x2="64" y2="90" stroke="#334155" stroke-width="1.4"/>
  <line x1="46" y1="110" x2="58" y2="110" stroke="#64748b" stroke-width="1.2"/>
  <line x1="46" y1="130" x2="66" y2="130" stroke="#0f172a" stroke-width="1.6"/>
  <line x1="46" y1="150" x2="58" y2="150" stroke="#64748b" stroke-width="1.2"/>
  <line x1="46" y1="170" x2="64" y2="170" stroke="#334155" stroke-width="1.4"/>
  <text x="34" y="94" text-anchor="end" font-size="11" fill="#334155">30</text>
  <text x="34" y="134" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">25</text>
  <text x="34" y="174" text-anchor="end" font-size="11" fill="#334155">20</text>
  <line x1="186" y1="78" x2="124" y2="126" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#jhs8-u1-m2)"/>
  <line x1="186" y1="130" x2="124" y2="130" stroke="#2563eb" stroke-width="2" marker-end="url(#jhs8-u1-m1)"/>
  <line x1="186" y1="182" x2="124" y2="134" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#jhs8-u1-m2)"/>
  <g class="svg-anno">
    <text x="194" y="82" font-size="11.5" font-weight="700" fill="#dc2626">俯視 → 讀數偏大</text>
    <text x="194" y="134" font-size="11.5" font-weight="700" fill="#1d4ed8">平視凹液面最低點（正確）</text>
    <text x="194" y="186" font-size="11.5" font-weight="700" fill="#dc2626">仰視 → 讀數偏小</text>
  </g>
  <rect x="292" y="198" width="168" height="44" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="376" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">估計值口訣</text>
  <text x="376" y="233" text-anchor="middle" font-size="11" fill="#1e3a8a">最小刻度下一位，整齊補 0</text>
</svg>`
                },
                {
                  heading: "密度的定義、單位換算與排水法",
                  content:
                    "密度（D）定義為單位體積內所含物質的質量，即 D ＝ M / V，常用單位為 g/cm³（或 g/mL）與 kg/m³，兩者換算為 1 g/cm³ ＝ 1000 kg/m³。密度屬於物質的「特性」，在定溫定壓下同一純物質不論大小形狀，密度皆相同（如純水在 4°C 時密度最大，為 1.0 g/cm³）。對於不規則且不溶於水的沉體，可用「排水法」測體積：V物 ＝ V後 − V前；若物體會浮於水面，則須搭配重錘（沉體）將其拉入水中再扣除重錘體積。",
                  formula: "D ＝ M / V　｜　1 g/cm³ ＝ 1000 kg/m³　｜　V物 ＝ V後 − V前",
                  svgCaption: "密度公式三角與排水法測不規則體積圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="密度與排水法測體積圖解">
  <defs>
    <marker id="jhs8-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">密度公式與排水法測量不規則沉體</text>
  <rect x="34" y="56" width="68" height="148" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
  <rect x="35" y="134" width="66" height="69" fill="#bae6fd"/>
  <text x="68" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">V₁ ＝ 40 mL</text>
  <text x="68" y="224" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">投入前</text>
  <line x1="114" y1="130" x2="152" y2="130" stroke="#0d9488" stroke-width="2" marker-end="url(#jhs8-u1-m3)"/>
  <text x="133" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">投入石塊</text>
  <rect x="164" y="56" width="68" height="148" rx="4" fill="#ffffff" stroke="#475569" stroke-width="1.6"/>
  <rect x="165" y="96" width="66" height="107" fill="#bae6fd"/>
  <polygon points="182,196 192,164 212,170 218,196" fill="#64748b" stroke="#334155" stroke-width="1.2"/>
  <text x="198" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">V₂ ＝ 65 mL</text>
  <text x="198" y="224" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">完全浸沒</text>
  <rect x="258" y="54" width="198" height="172" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="357" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">密度計算步驟</text>
  <g class="svg-anno">
    <text x="272" y="108" font-size="11.5" fill="#0f766e">1. 天平測質量 M ＝ 75.0 g</text>
    <text x="272" y="134" font-size="11.5" fill="#0369a1">2. 體積 V ＝ 65 − 40 ＝ 25 cm³</text>
    <text x="272" y="160" font-size="11.5" font-weight="700" fill="#1d4ed8">3. 密度 D ＝ 75 ÷ 25 ＝ 3.0 g/cm³</text>
    <rect x="270" y="176" width="174" height="36" rx="5" fill="#fef3c7" stroke="#d97706"/>
    <text x="357" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">D ＞ 1.0 g/cm³ → 沉入水中</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "精通 M−V 關係圖斜率判讀（含截距求空容器質量）、重量百分濃度與溶解度曲線析晶計算。",
              quickCheck: "M−V 圖中通過原點的直線斜率即密度，愈靠近 M 軸密度愈大；若縱軸有截距 M₀，該截距即空量筒質量。",
              keyPoints: [
                {
                  heading: "M−V 關係圖斜率判讀與空容器截距法",
                  content:
                    "以體積 V 為橫軸、質量 M 為縱軸作圖時，純物質的關係線為通過原點的斜直線，其斜率 ΔM / ΔV 即等於密度 D。線條愈陡峭（愈靠近 M 軸），代表相同體積下質量愈大、密度愈大；若線段位於純水線（D ＝ 1 g/cm³）上方則在水中下沉，位於下方則上浮。會考高頻實驗題「量筒裝液體測總質量」中，直線不通過原點而交縱軸於 (0, M₀)，其中 M₀ 為空量筒質量，液體密度須用兩點變化量 D ＝ (M₂ − M₁) / (V₂ − V₁) 計算，絕不可直接用總質量除以體積。",
                  formula: "M總 ＝ M空 ＋ D · V　⇒　D ＝ ΔM / ΔV",
                  svgCaption: "M−V 關係圖斜率比較與空量筒截距判讀",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="M-V關係圖斜率與空量筒截距">
  <defs>
    <marker id="jhs8-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">M−V 關係圖：斜率比密度與縱軸截距求空杯質量</text>
  <line x1="56" y1="216" x2="262" y2="216" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u1-m4)"/>
  <line x1="56" y1="216" x2="56" y2="46" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u1-m4)"/>
  <text x="266" y="220" font-size="11.5" font-weight="700" fill="#334155">V (cm³)</text>
  <text x="48" y="44" text-anchor="end" font-size="11.5" font-weight="700" fill="#334155">M (g)</text>
  <line x1="56" y1="216" x2="176" y2="66" stroke="#dc2626" stroke-width="2.2"/>
  <line x1="56" y1="216" x2="236" y2="96" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
  <line x1="56" y1="168" x2="236" y2="68" stroke="#059669" stroke-width="2.2"/>
  <circle cx="56" cy="168" r="4" fill="#059669"/>
  <g class="svg-anno">
    <text x="132" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">甲（D甲 ＞ 1，沉）</text>
    <text x="242" y="102" font-size="11" font-weight="700" fill="#2563eb">水（D ＝ 1）</text>
    <text x="242" y="68" font-size="11" font-weight="700" fill="#059669">杯＋液體</text>
    <text x="20" y="172" font-size="11" font-weight="700" fill="#059669">M₀</text>
  </g>
  <rect x="292" y="118" width="172" height="104" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="378" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">截距線判讀重點</text>
  <text x="304" y="164" font-size="11" fill="#059669">• 縱軸截距 M₀ ＝ 空量筒重</text>
  <text x="304" y="186" font-size="11" fill="#1e40af">• 液體密度 D ＝ ΔM / ΔV</text>
  <text x="304" y="208" font-size="11" fill="#dc2626">• 禁直接用 M總 ÷ V！</text>
</svg>`
                },
                {
                  heading: "重量百分濃度、ppm 與溶解度曲線析晶",
                  content:
                    "重量百分濃度 P% ＝ (溶質質量 / 溶液總質量) × 100%，其中溶液總質量 ＝ 溶質 ＋ 溶劑。若溶液極稀（如自來水殘氯、農藥殘留），常用百萬分點濃度 ppm ＝ 溶質毫克數 (mg) / 溶液公斤數 (kg)（對稀水溶液約等於 mg/L）。溶解度通常以「每 100 g 水最多可溶解的溶質克數」表示；多數固體溶質（如硝酸鉀）溶解度隨溫度升高而增大，降溫時會析出結晶；而氣體（如 CO₂）與少數固體（氫氧化鈣）則隨溫度升高溶解度反而下降。",
                  formula: "P% ＝ [溶質 / (溶質 ＋ 溶劑)] × 100%　｜　飽和濃度 ＝ S / (100 ＋ S) × 100%",
                  svgCaption: "溶解度曲線與降溫析晶比例圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溶解度曲線與飽和狀態圖">
  <defs>
    <marker id="jhs8-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="jhs8-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">固體溶解度曲線：飽和狀態與降溫析出結晶</text>
  <line x1="58" y1="214" x2="274" y2="214" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u1-m5)"/>
  <line x1="58" y1="214" x2="58" y2="46" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u1-m5)"/>
  <text x="278" y="218" font-size="11" font-weight="700" fill="#334155">T (°C)</text>
  <text x="52" y="44" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">g/100g水</text>
  <path d="M 68 192 Q 150 176 246 66" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="222" cy="96" r="4.5" fill="#dc2626"/>
  <circle cx="142" cy="166" r="4.5" fill="#059669"/>
  <line x1="222" y1="96" x2="142" y2="96" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/>
  <line x1="142" y1="96" x2="142" y2="160" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhs8-u1-m6)"/>
  <g class="svg-anno">
    <text x="228" y="92" font-size="11" font-weight="700" fill="#dc2626">A (60°C, 80g)</text>
    <text x="148" y="182" font-size="11" font-weight="700" fill="#059669">B (20°C, 30g)</text>
    <text x="98" y="132" font-size="11" font-weight="700" fill="#dc2626">析出 50g</text>
    <text x="206" y="196" font-size="11" fill="#475569">曲線下方：未飽和</text>
  </g>
  <rect x="302" y="58" width="160" height="156" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="382" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">降溫析晶黃金步驟</text>
  <text x="312" y="108" font-size="11" fill="#334155">1. 先算出「水的質量」</text>
  <text x="312" y="132" font-size="11" fill="#334155">2. 查新溫度溶解度 S₂</text>
  <text x="312" y="156" font-size="11" fill="#1d4ed8">3. 可溶量＝水×(S₂/100)</text>
  <text x="312" y="182" font-size="11" font-weight="700" fill="#dc2626">4. 析出＝原溶質−可溶量</text>
  <text x="312" y="204" font-size="10.5" fill="#059669">注意：有沉澱即為飽和！</text>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中體積莫耳濃度（M）與重量百分濃度換算、溶液稀釋混合守恆及複合密度空心體判別。",
              quickCheck: "稀釋與混合溶液時「溶質總量守恆」：M₁V₁ ＝ M₂V₂；空心金屬球若測得平均密度小於純金屬密度，可反推空心體積。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 體積莫耳濃度 M 與稀釋混合守恆",
                  content:
                    "高中化學將溶液濃度從重量百分濃度（P%）進一步升級為「體積莫耳濃度（Cₘ，單位 M ＝ mol/L）」，定義為每公升溶液中所含溶質的莫耳數：Cₘ ＝ n / V(L)。進行加水稀釋時，溶質莫耳數不變，故滿足 C₁V₁ ＝ C₂V₂；若將兩瓶不同濃度的同種水溶液混合，則總莫耳數守恆：C₁V₁ ＋ C₂V₂ ＝ C混(V₁ ＋ V₂)。更進一步，已知溶液密度 d (g/cm³)、重量百分濃度 P% 與溶質分子量 Mw 時，可直接推導出換算公式 Cₘ ＝ (10 · d · P) / Mw。",
                  formula: "Cₘ ＝ n / V(L)　｜　C₁V₁ ＝ C₂V₂　｜　Cₘ ＝ (10 · d · P) / Mw",
                  svgCaption: "[超綱延伸] 溶液稀釋守恆與 P% 換算莫耳濃度圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溶液稀釋與莫耳濃度換算">
  <defs>
    <marker id="jhs8-u1-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 體積莫耳濃度稀釋守恆與濃度換算</text>
  <rect x="34" y="64" width="110" height="92" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="89" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#312e81">濃溶液</text>
  <text x="89" y="112" text-anchor="middle" font-size="11.5" fill="#3730a3">C₁ ＝ 2.0 M</text>
  <text x="89" y="136" text-anchor="middle" font-size="11.5" fill="#3730a3">V₁ ＝ 100 mL</text>
  <line x1="150" y1="110" x2="210" y2="110" stroke="#4f46e5" stroke-width="2" marker-end="url(#jhs8-u1-m7)"/>
  <text x="180" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#4f46e5">加水稀釋</text>
  <text x="180" y="128" text-anchor="middle" font-size="10.5" fill="#64748b">n 守恆</text>
  <rect x="218" y="64" width="118" height="92" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="277" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">稀溶液</text>
  <text x="277" y="112" text-anchor="middle" font-size="11.5" fill="#1e40af">C₂ ＝ 0.5 M</text>
  <text x="277" y="136" text-anchor="middle" font-size="11.5" fill="#1e40af">V₂ ＝ 400 mL</text>
  <rect x="348" y="64" width="112" height="92" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="404" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">加水量</text>
  <text x="404" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">400 − 100</text>
  <text x="404" y="138" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">＝ 300 mL</text>
  <g class="svg-anno">
    <rect x="34" y="176" width="426" height="62" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
    <text x="247" y="199" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">高中必考萬用換算：Cₘ ＝ (10 × 溶液密度 d × 重量百分濃度 P) ÷ 溶質分子量 Mw</text>
    <text x="247" y="223" text-anchor="middle" font-size="11" fill="#78350f">例：密度 1.2 g/cm³、20% NaOH(Mw＝40) ⇒ Cₘ ＝ (10 × 1.2 × 20) ÷ 40 ＝ 6.0 M</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 合金平均密度與空心體積反推法",
                  content:
                    "兩純物質混合製成合金時，若混合前後體積具加成性，則平均密度 D平 ＝ (M₁ ＋ M₂) / (V₁ ＋ V₂)，注意「絕非直接取兩者密度算術平均 (D₁ ＋ D₂)/2」（唯有兩者體積相等時才等於算術平均；若質量相等則為調和平均 2D₁D₂/(D₁＋D₂)）。對於疑似中空的金屬球，先以天平測質量 M、排水法測外觀總體積 V總，再由純金屬密度 D純 算出實心體積 V實 ＝ M / D純，若 V總 ＞ V實，則內部空心體積 V空 ＝ V總 − V實。",
                  formula: "D平 ＝ (M₁ ＋ M₂) / (V₁ ＋ V₂)　｜　V空 ＝ V外觀 − (M / D純)",
                  svgCaption: "[超綱延伸] 空心金屬球體積拆解與合金密度關係",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="空心金屬球體積反推示意圖">
  <defs>
    <marker id="jhs8-u1-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#be123c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 空心金屬球判別與合金平均密度</text>
  <circle cx="116" cy="134" r="64" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>
  <circle cx="116" cy="134" r="34" fill="#ffffff" stroke="#be123c" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="116" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">空心 V空</text>
  <text x="116" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">實心殼 V實</text>
  <line x1="184" y1="134" x2="220" y2="134" stroke="#be123c" stroke-width="2" marker-end="url(#jhs8-u1-m8)"/>
  <g class="svg-anno">
    <rect x="228" y="54" width="230" height="168" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="343" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">實戰範例（純銅 D ＝ 8.9 g/cm³）</text>
    <text x="242" y="106" font-size="11.5" fill="#334155">• 測得銅球 M ＝ 178 g，V總 ＝ 30 cm³</text>
    <text x="242" y="132" font-size="11.5" fill="#1d4ed8">• 實心銅體積 V實 ＝ 178 ÷ 8.9 ＝ 20 cm³</text>
    <text x="242" y="158" font-size="11.5" font-weight="700" fill="#be123c">• 空心體積 V空 ＝ 30 − 20 ＝ 10 cm³</text>
    <text x="242" y="186" font-size="11" fill="#059669">• 若注入水填滿空腔，總質量增 10 g</text>
    <text x="242" y="208" font-size="11" fill="#475569">• 判斷基準：D外觀 ＜ D純 必為空心</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "密度觀念與 M−V 圖四大常見陷阱",
              subtitle: "區分純物質特性、液體加容器斜率與沉浮條件",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["切半與密度", "誤以為把鐵塊切成兩半，密度也變為一半", "密度是純物質特性，切半後 M 與 V 同減半，D ＝ M/V 不變"],
                ["量筒裝液體", "直接拿 (量筒＋液體) 總質量除以體積算密度", "必須扣除空量筒質量 M₀，或取兩組數據用 D ＝ ΔM / ΔV 計算"],
                ["冰融化成水", "誤以為水結冰體積變大，所以質量也變大", "三態變化質量守恆（M 不變）；冰密度 0.9 小於水 1.0，故融化時體積縮小"]
              ],
              tip: "畫 M−V 圖前務必先看清楚「橫軸是 V 還是 M」：若橫軸是 M、縱軸是 V，則斜率變成 1/D，愈靠近 V 軸密度反而愈小！"
            },
            {
              title: "重量百分濃度與溶解度換算陷阱",
              subtitle: "避免把溶解度 S 直接當成重量百分濃度 P%",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["溶解度 vs 濃度", "20°C 溶解度 25 g/100g 水，誤當成濃度 25%", "溶液總重 ＝ 100 ＋ 25 ＝ 125 g，飽和濃度 ＝ 25/125 ＝ 20%"],
                ["飽和再加溶質", "飽和溶液再丟入溶質，誤以為濃度會上升", "定溫下飽和溶液已達上限，多加的溶質只會沉澱，濃度維持不變"],
                ["稀釋濃度公式", "將 100 g 20% 食鹽水稀釋成 10%，誤以為加水 50 g", "溶質 20 g 不變，新溶液須為 20 ÷ 10% ＝ 200 g，故須加水 100 g"]
              ],
              tip: "濃度與溶解度所有計算都緊扣「溶質質量」與「水的質量」兩條線，列完表格再相除絕不出錯。"
            }
          ],
          questions: [
            {
              id: "jh8-1-u1-q1",
              unitId: "jh8-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "測量估計值與誤差處理",
              stem: "四位同學用同一把最小刻度為 0.1 cm 的直尺測量同一支鉛筆長度，記錄結果分別為：15.24 cm、15.26 cm、15.25 cm、18.25 cm。請問這支鉛筆最合理的平均長度應記為多少？",
              options: [
                { label: "A", text: "15.25 cm" },
                { label: "B", text: "16.00 cm" },
                { label: "C", text: "15.3 cm" },
                { label: "D", text: "15.250 cm" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "18.25 cm 與其餘三筆數據相差達 3 cm，屬明顯讀數失誤（偏差值），計算平均前應先剔除。",
                  "取前三筆平均：(15.24 ＋ 15.26 ＋ 15.25) ÷ 3 ＝ 15.25 cm。",
                  "直尺最小刻度為 0.1 cm，故估計值應保留至小數點後第二位，記為 15.25 cm。"
                ],
                conceptBasis: "多次測量求平均值時須先刪除明顯偏差值，並維持與原儀器相同的估計位數。",
                formula: "平均 ＝ (15.24 ＋ 15.26 ＋ 15.25) / 3 ＝ 15.25 cm",
                optionAnalysis: {
                  A: "正確：剔除偏差值 18.25 cm 後平均為 15.25 cm，位數符合最小刻度 0.1 cm 加一位估計值。",
                  B: "錯誤：未剔除明顯錯誤的 18.25 cm 直接平均。",
                  C: "錯誤：漏寫了估計值位數（只記到最小刻度 0.1 cm）。",
                  D: "錯誤：多寫了一位無意義的估計值。"
                }
              }
            },
            {
              id: "jh8-1-u1-q2",
              unitId: "jh8-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "排水法與密度計算",
              stem: "以天平測得一不溶於水的石塊質量為 84.0 g。將其完全投入裝有 50.0 mL 水的量筒後，水面上升至 80.0 mL 刻度處，則此石塊的密度為何？",
              options: [
                { label: "A", text: "1.05 g/cm³" },
                { label: "B", text: "1.68 g/cm³" },
                { label: "C", text: "2.80 g/cm³" },
                { label: "D", text: "3.20 g/cm³" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "由排水法求石塊體積：V ＝ 80.0 − 50.0 ＝ 30.0 mL ＝ 30.0 cm³。",
                  "套用密度公式：D ＝ M / V ＝ 84.0 / 30.0 ＝ 2.80 g/cm³。"
                ],
                conceptBasis: "不規則沉體體積等於量筒液面上升的體積差 ΔV。",
                formula: "D ＝ M / (V₂ − V₁) ＝ 84.0 / 30.0 ＝ 2.80 g/cm³",
                optionAnalysis: {
                  A: "錯誤：誤直接除以最終液面刻度 80.0 mL。",
                  B: "錯誤：誤直接除以原水量 50.0 mL。",
                  C: "正確：體積為 30.0 cm³，84.0 ÷ 30.0 ＝ 2.80 g/cm³。",
                  D: "錯誤：除法運算誤差。"
                }
              }
            },
            {
              id: "jh8-1-u1-q3",
              unitId: "jh8-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "空量筒截距與液體密度",
              stem: "小華用量筒裝不同體積的未知液體 X，測得「量筒＋液體」總質量如下：當液體體積為 20 cm³ 時總質量為 56 g；當液體體積為 50 cm³ 時總質量為 80 g。請問空量筒質量與液體 X 的密度分別為何？",
              options: [
                { label: "A", text: "空量筒 40 g，液體密度 0.8 g/cm³" },
                { label: "B", text: "空量筒 36 g，液體密度 1.0 g/cm³" },
                { label: "C", text: "空量筒 40 g，液體密度 1.25 g/cm³" },
                { label: "D", text: "空量筒 24 g，液體密度 1.6 g/cm³" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "利用兩組數據差值求液體密度：D ＝ ΔM / ΔV ＝ (80 − 56) / (50 − 20) ＝ 24 / 30 ＝ 0.8 g/cm³。",
                  "代回第一組數據求空量筒質量：M空 ＝ 56 − (20 × 0.8) ＝ 56 − 16 ＝ 40 g。"
                ],
                conceptBasis: "總質量 M總 ＝ M空 ＋ D · V 為線性關係，斜率即液體密度，縱軸截距即空量筒質量。",
                formula: "D ＝ (80 − 56) / (50 − 20) ＝ 0.8 g/cm³",
                optionAnalysis: {
                  A: "正確：液體密度為 0.8 g/cm³，空量筒重 56 − 16 ＝ 40 g。",
                  B: "錯誤：誤將液體密度當成純水 1.0 g/cm³。",
                  C: "錯誤：分子分母倒置，誤算成 ΔV / ΔM ＝ 30/24 ＝ 1.25。",
                  D: "錯誤：誤直接用 80 ÷ 50 ＝ 1.6 當作液體密度，未扣空量筒重。"
                }
              }
            },
            {
              id: "jh8-1-u1-q4",
              unitId: "jh8-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "溶解度曲線與降溫析晶",
              stem: "已知某鹽類在 60°C 時溶解度為 60 g/100g 水，在 20°C 時溶解度為 20 g/100g 水。今取 60°C 的該鹽類飽和溶液 80 g，將其冷卻至 20°C，請問會析出多少克晶體？",
              options: [
                { label: "A", text: "40 g" },
                { label: "B", text: "20 g" },
                { label: "C", text: "15 g" },
                { label: "D", text: "10 g" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "60°C 時每 100 g 水溶 60 g 鹽，形成 160 g 飽和溶液。",
                  "現有飽和溶液 80 g（恰好為 160 g 的一半），故含水 50 g、含溶質 30 g。",
                  "冷卻至 20°C 時，50 g 水最多可溶 50 × (20/100) ＝ 10 g 鹽。",
                  "析出晶體質量 ＝ 30 − 10 ＝ 20 g。"
                ],
                conceptBasis: "先由飽和比例拆解「溶質與水各自質量」，再以水的質量換算新溫度溶解上限。",
                formula: "析出量 ＝ 30 − 50 × (20/100) ＝ 20 g",
                optionAnalysis: {
                  A: "錯誤：直接拿 60 − 20 ＝ 40 g，誤把 80 g 溶液當成含 100 g 水。",
                  B: "正確：80 g 飽和液含水 50 g 與鹽 30 g，降溫後只能溶 10 g，故析出 20 g。",
                  C: "錯誤：誤將 80 g 當成水重或比例算錯。",
                  D: "錯誤：10 g 是 20°C 時仍溶解於水中的溶質質量，非析出量。"
                }
              }
            },
            {
              id: "jh8-1-u1-q5",
              unitId: "jh8-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・體積莫耳濃度換算 [超綱延伸]",
              stem: "[超綱延伸] 實驗室有一瓶標示重量百分濃度為 36.5%、密度為 1.2 g/cm³ 的濃鹽酸（HCl 分子量 ＝ 36.5）。試求此瓶濃鹽酸的體積莫耳濃度（M）為何？",
              options: [
                { label: "A", text: "1.2 M" },
                { label: "B", text: "6.0 M" },
                { label: "C", text: "12.0 M" },
                { label: "D", text: "18.0 M" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "取 1 公升（1000 cm³）濃鹽酸，其總質量 ＝ 1000 × 1.2 ＝ 1200 g。",
                  "其中純 HCl 質量 ＝ 1200 × 36.5% ＝ 438 g。",
                  "純 HCl 莫耳數 n ＝ 438 ÷ 36.5 ＝ 12.0 mol，故體積莫耳濃度為 12.0 M（亦可用公式 Cₘ ＝ 10 · d · P / Mw ＝ 10 × 1.2 × 36.5 / 36.5 ＝ 12.0 M）。"
                ],
                conceptBasis: "[超綱延伸] 體積莫耳濃度 Cₘ ＝ n / V(L) ＝ (10 · d · P) / Mw。",
                formula: "Cₘ ＝ (10 × 1.2 × 36.5) / 36.5 ＝ 12.0 M",
                optionAnalysis: {
                  A: "錯誤：少乘以 10（單位 cm³ 與 L 換算漏掉因數 10）。",
                  B: "錯誤：誤除以 2。",
                  C: "正確：1 L 溶液含 12 mol HCl，體積莫耳濃度為 12.0 M。",
                  D: "錯誤：濃硫酸 98% 約為 18 M，不可與濃鹽酸混淆。"
                }
              }
            },
            {
              id: "jh8-1-u1-q6",
              unitId: "jh8-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖應用・空心金屬球體積計算 [超綱延伸]",
              stem: "[超綱延伸] 一顆以純鋁（密度 2.7 g/cm³）鑄造的金屬球，測得質量為 270 g，以排水法測得外觀體積為 140 cm³。若將此鋁球鑽一小孔並將內部空腔完全注滿密度為 0.8 g/cm³ 的酒精，注滿後鋁球總質量將變為多少克？",
              options: [
                { label: "A", text: "302 g" },
                { label: "B", text: "310 g" },
                { label: "C", text: "382 g" },
                { label: "D", text: "294 g" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "計算純鋁實心部分體積：V實 ＝ M / D鋁 ＝ 270 ÷ 2.7 ＝ 100 cm³。",
                  "計算內部空腔體積：V空 ＝ V總 − V實 ＝ 140 − 100 ＝ 40 cm³。",
                  "注滿酒精之質量：M酒精 ＝ 40 × 0.8 ＝ 32 g。",
                  "注滿後總質量 ＝ 270 ＋ 32 ＝ 302 g。"
                ],
                conceptBasis: "[超綱延伸] 利用外觀體積扣去實心體積即可精確求得空心容積。",
                formula: "M總 ＝ 270 ＋ (140 − 270/2.7) × 0.8 ＝ 302 g",
                optionAnalysis: {
                  A: "正確：空腔體積 40 cm³ 裝入 32 g 酒精，總質量 270 ＋ 32 ＝ 302 g。",
                  B: "錯誤：誤將酒精密度當成水 1.0 g/cm³，算成 270 ＋ 40 ＝ 310 g。",
                  C: "錯誤：誤把外觀總體積 140 cm³ 全部乘以 0.8。",
                  D: "錯誤：空腔體積減法或乘法誤差。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: jh8-1-u2 (Ch2) ==================== */
        {
          id: "jh8-1-u2",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch2",
          title: "波動、聲音與光學透鏡",
          subtitle: "波速公式 v＝fλ、回聲與聲音三要素、反射折射與凸透鏡成像",
          examTags: ["波速公式 v＝fλ", "橫波與縱波", "聲音三要素", "回聲測距", "光的折射", "凸透鏡成像"],
          summary:
            "本單元由機械波的能量傳遞出發，建立頻率 f、週期 T、波長 λ 與波速 v ＝ fλ 的核心公式；深入探討聲波傳播速率、回聲測距與聲音三要素（響度、音調、音色）；並完整解析光的直線傳播、面鏡反射、不同介質折射與凸／凹透鏡成像及近視遠視矯正，進階銜接高中薄透鏡公式與司乃耳折射定律。",
          seniorBridge: {
            title: "高中銜接：幾何光學司乃耳定律、薄透鏡成像公式與波動干涉",
            desc: "八上波動頻率與透鏡成像規律，是高中物理選修「幾何光學定量成像、全反射臨界角與波動繞射干涉」的核心起點。",
            href: "../../physics/index.html"
          },
          lessons: {
            basic: {
              focus: "區分橫波與縱波、掌握週期與頻率互為倒數及波速公式 v ＝ fλ，並認識聲音三要素與聲速條件。",
              quickCheck: "波傳遞「能量」不傳遞「介質」（介質僅在原地來回振動）；波速取決於「介質種類與溫度」，與頻率振幅無關。",
              keyPoints: [
                {
                  heading: "波的分類、週期頻率與波速公式 v ＝ fλ",
                  content:
                    "依介質振動方向與波前進方向分類：兩者垂直為「橫波」（高低波，如繩波、水波、光波），相鄰兩波峰距離即波長 λ；兩者平行則為「縱波」（疏密波，如空氣中的聲波），相鄰兩密部中心距離為波長 λ。振動一次所需時間稱週期 T（秒），每秒振動次數稱頻率 f（赫茲 Hz），兩者互為倒數 f ＝ 1/T。波前進速率 v ＝ λ / T ＝ f · λ。需特別牢記：波速由「介質」決定，頻率由「波源」決定。",
                  formula: "f ＝ 1 / T　｜　v ＝ f · λ ＝ λ / T",
                  svgCaption: "橫波波長 λ、振幅 A 與質點振動方向示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="橫波波長與振幅圖解">
  <defs>
    <marker id="jhs8-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs8-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">橫波波形圖：波長 λ、振幅 A 與波速 v ＝ fλ</text>
  <line x1="32" y1="138" x2="444" y2="138" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
  <path d="M 40 138 Q 85 58 130 138 T 220 138 T 310 138 T 400 138" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="85" y1="74" x2="265" y2="74" stroke="#059669" stroke-width="1.8" marker-end="url(#jhs8-u2-m1)"/>
  <line x1="85" y1="98" x2="85" y2="70" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="265" y1="98" x2="265" y2="70" stroke="#059669" stroke-width="1.2" stroke-dasharray="3 2"/>
  <line x1="175" y1="138" x2="175" y2="174" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhs8-u2-m2)"/>
  <line x1="360" y1="54" x2="432" y2="54" stroke="#2563eb" stroke-width="2" marker-end="url(#jhs8-u2-m1)"/>
  <g class="svg-anno">
    <text x="175" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">一個波長 λ（波峰至波峰）</text>
    <text x="192" y="164" font-size="11.5" font-weight="700" fill="#dc2626">振幅 A</text>
    <text x="396" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">波前進方向</text>
    <rect x="34" y="202" width="412" height="38" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">口訣：一個全波含 4 個振幅路徑；波速看介質，頻率看波源！</text>
  </g>
</svg>`
                },
                {
                  heading: "聲音傳播速率、回聲測距與聲音三要素",
                  content:
                    "聲波是力學波（縱波），必須仰賴介質傳播，在真空中無法傳遞；一般速率大小為「固體 ＞ 液體 ＞ 氣體」。在空氣中聲速隨溫度升高而增加：v ＝ 331 ＋ 0.6t（m/s，t 為攝氏溫度）。人耳聽覺範圍約 20 Hz～20000 Hz，超過 20000 Hz 稱超聲波（如聲納、胎兒檢查）。聲音三要素分別對應不同物理量：響度（大小聲，單位分貝 dB）由「振幅」決定；音調（高低音）由「頻率」決定；音色（辨別不同樂器）由「波形」決定。",
                  formula: "空氣聲速 v ＝ 331 ＋ 0.6t (m/s)　｜　回聲測距 d ＝ (v · Δt) / 2",
                  svgCaption: "聲音三要素與物理量對應關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="聲音三要素對應關係圖">
  <defs>
    <marker id="jhs8-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">聲音三要素與波形物理量對照</text>
  <rect x="24" y="48" width="136" height="128" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="92" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991b1b">響度（音量）</text>
  <path d="M 38 112 Q 65 78 92 112 T 146 112" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="92" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">決定因子：振幅 A</text>
  <rect x="172" y="48" width="136" height="128" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="240" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">音調（高低）</text>
  <path d="M 184 112 Q 198 88 212 112 T 240 112 T 268 112 T 296 112" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="240" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">決定因子：頻率 f</text>
  <rect x="320" y="48" width="136" height="128" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="388" y="70" text-anchor="middle" font-size="12.5" font-weight="700" fill="#065f46">音色（品音）</text>
  <path d="M 332 112 L 348 92 L 360 106 L 376 86 L 392 128 L 408 102 L 424 126 L 444 112" fill="none" stroke="#059669" stroke-width="2"/>
  <text x="388" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">決定因子：波形</text>
  <g class="svg-anno">
    <rect x="24" y="192" width="432" height="48" rx="6" fill="#fffbeb" stroke="#d97706"/>
    <text x="240" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">弦樂器高音條件：輕、薄、短、細、緊（振動愈快，頻率愈高）</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#78350f">回聲分辨門檻：時間差 ≥ 0.1 s，室溫 15°C (v＝340 m/s) 障礙物距人須 ≥ 17 m</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練光的反射定律、不同介質折射偏向規律，以及凸透鏡成像位置、大小、正倒與視力矯正。",
              quickCheck: "光由快介質進入慢介質（如空氣→水）時偏向法線；凸透鏡在物距 p ＞ f 成倒立實像，p ＜ f 成正立放大虛像。",
              keyPoints: [
                {
                  heading: "光的反射與折射：快慢介質與法線偏向規律",
                  content:
                    "光在均勻介質中沿直線傳播（針孔成像為倒立實像）。遇平滑平面鏡遵守反射定律：入射角 ＝ 反射角（皆為光線與法線的夾角），平面鏡成像為「正立、等大、左右相反的虛像」，物距等於像距。光斜射進入不同介質因光速改變發生折射：光速大小為「真空 ＞ 空氣 ＞ 水 ＞ 玻璃」。由快介質進入慢介質時，折射角小於入射角（偏向法線）；由慢介質進入快介質時，折射角大於入射角（偏離法線），因此從岸上看水中魚會覺得魚比實際位置淺。",
                  formula: "θ入射 ＝ θ反射　｜　快 → 慢（偏向法線，θ₂ ＜ θ₁）　｜　慢 → 快（偏離法線，θ₂ ＞ θ₁）",
                  svgCaption: "光由空氣進入水中的反射與折射光路圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光的反射與折射光路圖">
  <defs>
    <marker id="jhs8-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs8-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">光的反射與折射定律（空氣 → 水）</text>
  <rect x="24" y="138" width="246" height="102" fill="#e0f2fe"/>
  <line x1="24" y1="138" x2="270" y2="138" stroke="#0284c7" stroke-width="2"/>
  <line x1="146" y1="48" x2="146" y2="236" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
  <line x1="64" y1="64" x2="144" y2="136" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhs8-u2-m4)"/>
  <line x1="146" y1="138" x2="226" y2="66" stroke="#f59e0b" stroke-width="2" marker-end="url(#jhs8-u2-m4)"/>
  <line x1="146" y1="138" x2="188" y2="224" stroke="#2563eb" stroke-width="2.2" marker-end="url(#jhs8-u2-m5)"/>
  <text x="42" y="128" font-size="11" font-weight="700" fill="#475569">空氣（快）</text>
  <text x="42" y="156" font-size="11" font-weight="700" fill="#0369a1">水（慢）</text>
  <g class="svg-anno">
    <text x="116" y="88" font-size="11" font-weight="700" fill="#dc2626">θ₁</text>
    <text x="166" y="88" font-size="11" font-weight="700" fill="#d97706">θ₁</text>
    <text x="156" y="196" font-size="11" font-weight="700" fill="#1d4ed8">θ₂</text>
    <text x="152" y="56" font-size="10.5" fill="#475569">法線</text>
  </g>
  <rect x="286" y="54" width="174" height="178" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="373" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">折射核心規律</text>
  <text x="298" y="106" font-size="11" fill="#334155">• 頻率 f：跨介質不變</text>
  <text x="298" y="130" font-size="11" fill="#1d4ed8">• 進入慢介質：v↓, λ↓</text>
  <text x="298" y="154" font-size="11" fill="#1d4ed8">• 光線偏向法線：θ₂ ＜ θ₁</text>
  <text x="298" y="180" font-size="11" fill="#dc2626">• 垂直入射：不偏折</text>
  <text x="298" y="206" font-size="11" fill="#059669">• 看水中魚：魚變淺</text>
</svg>`
                },
                {
                  heading: "凸透鏡成像五大區間與近視遠視矯正",
                  content:
                    "凸透鏡（會聚透鏡）依物距 p 與焦距 f 的關係形成不同性質的像：(1) p ＞ 2f：倒立縮小實像（照相機）；(2) p ＝ 2f：倒立等大實像；(3) f ＜ p ＜ 2f：倒立放大實像（投影機）；(4) p ＝ f：不成像；(5) p ＜ f：正立放大虛像（放大鏡）。實像必倒立且可投影在紙屏上，虛像必正立且須透過透鏡目視。凹透鏡（發散透鏡）無論物距為何，恆成「正立縮小虛像」。近視眼因水晶體過厚或眼球過長導致像成在視網膜前方，須配戴「凹透鏡」發散光線；遠視眼像成在視網膜後方，須配戴「凸透鏡」會聚光線。",
                  formula: "實像（p ＞ f）：物近像遠像變大　｜　近視戴凹透鏡，遠視戴凸透鏡",
                  svgCaption: "凸透鏡三條特殊光線作圖與成像區間表",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凸透鏡成像光路圖">
  <defs>
    <marker id="jhs8-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs8-u2-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">凸透鏡成像（p ＞ 2f 成倒立縮小實像）與三條特殊光線</text>
  <line x1="28" y1="138" x2="452" y2="138" stroke="#64748b" stroke-width="1.4"/>
  <path d="M 240 52 Q 258 138 240 224 Q 222 138 240 52 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <circle cx="160" cy="138" r="3" fill="#0f172a"/>
  <circle cx="80" cy="138" r="3" fill="#0f172a"/>
  <circle cx="320" cy="138" r="3" fill="#0f172a"/>
  <circle cx="400" cy="138" r="3" fill="#0f172a"/>
  <text x="160" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">F</text>
  <text x="80" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">2F</text>
  <text x="320" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">F'</text>
  <text x="400" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">2F'</text>
  <line x1="56" y1="138" x2="56" y2="82" stroke="#059669" stroke-width="2.6" marker-end="url(#jhs8-u2-m6)"/>
  <line x1="56" y1="82" x2="240" y2="82" stroke="#dc2626" stroke-width="1.6"/>
  <line x1="240" y1="82" x2="386" y2="184" stroke="#dc2626" stroke-width="1.6" marker-end="url(#jhs8-u2-m7)"/>
  <line x1="56" y1="82" x2="386" y2="184" stroke="#d97706" stroke-width="1.6"/>
  <line x1="364" y1="138" x2="364" y2="174" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#jhs8-u2-m7)"/>
  <g class="svg-anno">
    <text x="56" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">物體</text>
    <text x="364" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">倒立縮小實像</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">遮住透鏡上半部：像依然完整，僅亮度減半！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "引入高中薄透鏡成像公式 1/p ＋ 1/q ＝ 1/f 與放大率計算，以及司乃耳定律與全反射臨界角。",
              quickCheck: "套用薄透鏡公式時：凸透鏡 f ＞ 0、凹透鏡 f ＜ 0；實像 q ＞ 0、虛像 q ＜ 0；放大率 |m| ＝ |q / p|。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 高中薄透鏡公式 1/p ＋ 1/q ＝ 1/f 與放大率",
                  content:
                    "國中透過口訣背誦凸透鏡五大區間，高中物理則以一條簡潔的「高斯薄透鏡公式」1/p ＋ 1/q ＝ 1/f 統一所有透鏡成像（p 為物距、q 為像距、f 為焦距）。正負號約定為：實物 p ＞ 0；實像 q ＞ 0（在透鏡異側，倒立），虛像 q ＜ 0（在透鏡同側，正立）；凸透鏡 f ＞ 0，凹透鏡 f ＜ 0。像與物的大小比稱為橫向放大率 |m| ＝ |像高 / 物高| ＝ |q / p|。例：f ＝ ＋10 cm 凸透鏡，物置於 p ＝ 15 cm 處，得 1/q ＝ 1/10 − 1/15 ＝ 1/30 ⇒ q ＝ ＋30 cm，成倒立放大 2 倍實像。",
                  formula: "1/p ＋ 1/q ＝ 1/f　｜　放大率 |m| ＝ |q / p|",
                  svgCaption: "[超綱延伸] 薄透鏡公式正負號約定與定量驗算圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="薄透鏡公式正負號與計算圖解">
  <defs>
    <marker id="jhs8-u2-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 薄透鏡成像公式與正負號規則</text>
  <rect x="30" y="46" width="420" height="44" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="240" y="73" text-anchor="middle" font-size="14" font-weight="700" fill="#312e81">1/p ＋ 1/q ＝ 1/f　　|m| ＝ |q / p|</text>
  <rect x="30" y="104" width="202" height="132" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="131" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">正負號約定</text>
  <text x="44" y="152" font-size="11.5" fill="#1d4ed8">• 凸透鏡 f ＞ 0；凹透鏡 f ＜ 0</text>
  <text x="44" y="178" font-size="11.5" fill="#059669">• 實像 q ＞ 0（倒立可投影）</text>
  <text x="44" y="204" font-size="11.5" fill="#dc2626">• 虛像 q ＜ 0（正立同側）</text>
  <text x="44" y="226" font-size="11" fill="#475569">• 實物物距恆取 p ＞ 0</text>
  <g class="svg-anno">
    <rect x="248" y="104" width="202" height="132" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="349" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">放大鏡例題（f＝＋10, p＝5）</text>
    <text x="260" y="152" font-size="11.5" fill="#78350f">1/5 ＋ 1/q ＝ 1/10</text>
    <text x="260" y="178" font-size="11.5" fill="#78350f">1/q ＝ −1/10 ⇒ q ＝ −10 cm</text>
    <text x="260" y="204" font-size="11.5" font-weight="700" fill="#b45309">|m| ＝ |−10 / 5| ＝ 2 倍</text>
    <text x="260" y="226" font-size="11" fill="#92400e">q ＜ 0 → 正立放大 2 倍虛像</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 司乃耳定律、折射率與光纖全反射",
                  content:
                    "介質的絕對折射率定義為真空光速與介質內光速的比值 n ＝ c / v（恆 ≥ 1，如水 n ≈ 4/3，玻璃 n ≈ 1.5）。光跨介質折射滿足「司乃耳定律」n₁ sinθ₁ ＝ n₂ sinθ₂。當光由光密介質（高折射率 n₁、慢速）射向光疏介質（低折射率 n₂、快速）時，折射線偏離法線；當入射角大於「臨界角 θc」（滿足 sinθc ＝ n₂ / n₁）時，折射光消失，光線 100% 反射回原介質，稱為「全反射」，這正是現代高速光纖通訊與鑽石璀璨火彩的物理原理。",
                  formula: "n ＝ c / v　｜　n₁ sinθ₁ ＝ n₂ sinθ₂　｜　sinθc ＝ n₂ / n₁",
                  svgCaption: "[超綱延伸] 全反射臨界角與光纖傳導示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光纖全反射與臨界角示意圖">
  <defs>
    <marker id="jhs8-u2-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 司乃耳定律與光纖全反射（慢 → 快）</text>
  <rect x="26" y="130" width="218" height="106" fill="#dbeafe"/>
  <line x1="26" y1="130" x2="244" y2="130" stroke="#2563eb" stroke-width="2"/>
  <line x1="135" y1="54" x2="135" y2="232" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="56" y1="214" x2="133" y2="132" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhs8-u2-m9)"/>
  <line x1="135" y1="130" x2="214" y2="214" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhs8-u2-m9)"/>
  <text x="40" y="118" font-size="11" font-weight="700" fill="#475569">空氣 n₂＝1.0（快）</text>
  <text x="40" y="148" font-size="11" font-weight="700" fill="#1e40af">玻璃 n₁＝1.5（慢）</text>
  <rect x="264" y="60" width="194" height="58" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <polyline points="274,104 316,66 364,112 410,66 448,104" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="361" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">光纖纖芯連續全反射</text>
  <g class="svg-anno">
    <rect x="264" y="134" width="194" height="102" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="361" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">全反射兩大必要條件</text>
    <text x="276" y="182" font-size="11" fill="#1d4ed8">1. 光由慢介質射向快介質</text>
    <text x="276" y="204" font-size="11" fill="#dc2626">2. 入射角 θ₁ ＞ 臨界角 θc</text>
    <text x="276" y="226" font-size="10.5" fill="#059669">（sinθc ＝ n₂ / n₁）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "波動與聲音常見觀念混淆",
              subtitle: "區分決定波速、頻率與響度的物理變因",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["用力敲音叉", "誤以為用力敲會讓聲音變高（音調變高）", "用力敲只增大振幅（響度變大），頻率不變故音調與聲速皆不變"],
                ["聲波進入水中", "誤以為聲波由空氣進入水中頻率會變大", "跨介質時頻率 f 不變；因水中聲速 v 變大，故波長 λ ＝ v/f 變長"],
                ["震動與波速", "誤以為手持繩子甩動愈快，繩波前進愈快", "繩波波速取決於繩子張力與材質，甩愈快只增加 f 並縮短 λ，v 不變"]
              ],
              tip: "解波動題先抓兩個不變數：「同介質 → 波速 v 不變」；「跨介質 → 頻率 f 不變」。"
            },
            {
              title: "光學面鏡與透鏡成像誤區",
              subtitle: "破除遮鏡半邊、物近像遠與視力鏡片陷阱",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["遮住凸透鏡上半部", "誤以為紙屏上的倒立實像會少掉一半", "物體每點光線皆經過整個透鏡，遮一半只使進光量減半，像仍完整但變暗"],
                ["近視與遠視鏡片", "常把近視戴凸透鏡或凹透鏡搞混", "近視成像在視網膜前，需「發散」光線讓像後移 → 戴凹透鏡"],
                ["虛像能否拍照", "誤以為虛像不能被相機拍下來或人眼看到", "虛像只是不能投在「紙屏」上，但光線有進入人眼或相機鏡頭，故可看到並拍到"]
              ],
              tip: "凸透鏡成「實像」時（p ＞ f），物體愈靠近焦點 F，像跑得愈遠且變得愈大（物近像遠像變大）。"
            }
          ],
          questions: [
            {
              id: "jh8-1-u2-q1",
              unitId: "jh8-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "波速公式基本計算",
              stem: "一條長繩上產生連續週期橫波，若波源每秒振動 4 次，且相鄰兩波峰之間的距離為 15 cm，則此繩波的波速為多少 cm/s？",
              options: [
                { label: "A", text: "3.75 cm/s" },
                { label: "B", text: "30 cm/s" },
                { label: "C", text: "60 cm/s" },
                { label: "D", text: "120 cm/s" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "每秒振動 4 次即頻率 f ＝ 4 Hz；相鄰兩波峰距離即波長 λ ＝ 15 cm。",
                  "代入波速公式：v ＝ f · λ ＝ 4 × 15 ＝ 60 cm/s。"
                ],
                conceptBasis: "波速等於頻率與波長的乘積 v ＝ fλ。",
                formula: "v ＝ 4 × 15 ＝ 60 cm/s",
                optionAnalysis: {
                  A: "錯誤：誤算成 λ ÷ f ＝ 15 ÷ 4 ＝ 3.75。",
                  B: "錯誤：誤把半個波長當成一個波長計算。",
                  C: "正確：v ＝ 4 Hz × 15 cm ＝ 60 cm/s。",
                  D: "錯誤：多乘以 2。"
                }
              }
            },
            {
              id: "jh8-1-u2-q2",
              unitId: "jh8-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "回聲測距與氣溫聲速",
              stem: "在氣溫 15°C 的山谷中（聲速 v ＝ 340 m/s），登山者對著遠方山壁大喊一聲，經過 3.0 秒後聽到回聲，請問登山者距離山壁約多少公尺？",
              options: [
                { label: "A", text: "340 公尺" },
                { label: "B", text: "510 公尺" },
                { label: "C", text: "680 公尺" },
                { label: "D", text: "1020 公尺" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "聲音往返山壁總時間 Δt ＝ 3.0 s，單程時間為 1.5 s。",
                  "距離 d ＝ (v · Δt) / 2 ＝ (340 × 3.0) / 2 ＝ 510 公尺。"
                ],
                conceptBasis: "回聲是聲音往返一次的結果，計算單程距離務必除以 2。",
                formula: "d ＝ (340 × 3.0) / 2 ＝ 510 m",
                optionAnalysis: {
                  A: "錯誤：僅算 1 秒的聲音距離。",
                  B: "正確：340 × 3.0 ÷ 2 ＝ 510 公尺。",
                  C: "錯誤：時間代錯為 2 秒。",
                  D: "錯誤：忘記除以 2，1020 公尺是聲音來回的總路程。"
                }
              }
            },
            {
              id: "jh8-1-u2-q3",
              unitId: "jh8-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "凸透鏡成像與焦距判別",
              stem: "小美將蠟燭置於某凸透鏡左側 24 cm 處，發現在透鏡右側 24 cm 的紙屏上恰好得到一個清晰的倒立等大實像。若小美將蠟燭移至凸透鏡左側 8 cm 處，則透過透鏡觀察會看到什麼性質的像？",
              options: [
                { label: "A", text: "倒立放大實像" },
                { label: "B", text: "倒立縮小實像" },
                { label: "C", text: "正立放大虛像" },
                { label: "D", text: "正立縮小虛像" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "凸透鏡成倒立等大實像時，物距 p ＝ 2f，故 2f ＝ 24 cm ⇒ 焦距 f ＝ 12 cm。",
                  "將蠟燭移至左側 8 cm 處時，物距 p ＝ 8 cm ＜ f (12 cm)。",
                  "物體位於凸透鏡焦距內，應形成「正立放大虛像」（放大鏡效果）。"
                ],
                conceptBasis: "利用倒立等大實像求得 2f，再判斷新物距落於哪個成像區間。",
                formula: "2f ＝ 24 cm ⇒ f ＝ 12 cm；p ＝ 8 cm ＜ f",
                optionAnalysis: {
                  A: "錯誤：物距須介於 12 cm 與 24 cm 之間才成倒立放大實像。",
                  B: "錯誤：物距須大於 24 cm 才成倒立縮小實像。",
                  C: "正確：8 cm 落於焦距 12 cm 內，成正立放大虛像。",
                  D: "錯誤：凹透鏡才會成正立縮小虛像。"
                }
              }
            },
            {
              id: "jh8-1-u2-q4",
              unitId: "jh8-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "光的折射與介質光速",
              stem: "一束雷射光由介質甲斜射進入介質乙，測得入射角為 50°、折射角為 32°。關於甲、乙兩介質的光速與頻率比較，下列何者正確？",
              options: [
                { label: "A", text: "光速甲 ＞ 乙；頻率甲 ＝ 乙" },
                { label: "B", text: "光速甲 ＜ 乙；頻率甲 ＝ 乙" },
                { label: "C", text: "光速甲 ＞ 乙；頻率甲 ＞ 乙" },
                { label: "D", text: "光速甲 ＜ 乙；波長甲 ＜ 乙" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "折射角 32° ＜ 入射角 50°，表示光線進入介質乙後「偏向法線」。",
                  "偏向法線代表光由快介質進入慢介質，故光速甲 ＞ 乙。",
                  "光波跨介質傳播時，頻率由光源決定維持不變（頻率甲 ＝ 乙）。"
                ],
                conceptBasis: "折射時快→慢偏向法線，且跨介質波頻率恆不變。",
                formula: "θ₂ ＜ θ₁ ⇒ v甲 ＞ v乙，f甲 ＝ f乙",
                optionAnalysis: {
                  A: "正確：折射線偏向法線表示乙較慢，且頻率不變。",
                  B: "錯誤：光速大小判斷顛倒。",
                  C: "錯誤：光跨介質時頻率不會改變。",
                  D: "錯誤：因 v甲 ＞ v乙 且 f 不變，故波長 λ甲 ＞ λ乙。"
                }
              }
            },
            {
              id: "jh8-1-u2-q5",
              unitId: "jh8-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・薄透鏡公式定量計算 [超綱延伸]",
              stem: "[超綱延伸] 一焦距為 15 cm 的凸透鏡，將一高 4 cm 的發光箭頭置於鏡前 20 cm 處。利用高中薄透鏡公式 1/p ＋ 1/q ＝ 1/f，求所成像的位置（像距）與高度分別為何？",
              options: [
                { label: "A", text: "鏡後 60 cm 處，高 12 cm 的倒立實像" },
                { label: "B", text: "鏡後 30 cm 處，高 6 cm 的倒立實像" },
                { label: "C", text: "鏡前 60 cm 處，高 12 cm 的正立虛像" },
                { label: "D", text: "鏡後 60 cm 處，高 8 cm 的倒立實像" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "代入 1/p ＋ 1/q ＝ 1/f：1/20 ＋ 1/q ＝ 1/15。",
                  "移項通分：1/q ＝ 1/15 − 1/20 ＝ (4 − 3)/60 ＝ 1/60 ⇒ q ＝ ＋60 cm（正值表示鏡後實像）。",
                  "放大率 |m| ＝ |q / p| ＝ 60 / 20 ＝ 3 倍，故像高 ＝ 4 × 3 ＝ 12 cm，且實像為倒立。"
                ],
                conceptBasis: "[超綱延伸] 高斯薄透鏡公式與橫向放大率 |m| ＝ |q / p|。",
                formula: "1/20 ＋ 1/q ＝ 1/15 ⇒ q ＝ ＋60 cm，h像 ＝ 4 × 3 ＝ 12 cm",
                optionAnalysis: {
                  A: "正確：q ＝ ＋60 cm 為鏡後倒立實像，放大 3 倍故高 12 cm。",
                  B: "錯誤：通分計算失誤得出 q ＝ 30 cm。",
                  C: "錯誤：p ＝ 20 cm ＞ f (15 cm)，成實像非虛像。",
                  D: "錯誤：放大率誤算為 2 倍。"
                }
              }
            },
            {
              id: "jh8-1-u2-q6",
              unitId: "jh8-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・司乃耳定律與全反射 [超綱延伸]",
              stem: "[超綱延伸] 某光纖纖芯玻璃的折射率 n₁ ＝ 2.0，外層包覆空氣折射率 n₂ ＝ 1.0。由司乃耳定律推知全反射臨界角滿足 sinθc ＝ n₂ / n₁，則光線由纖芯射向空氣界面時，入射角至少須大於幾度才會發生全反射？",
              options: [
                { label: "A", text: "30°" },
                { label: "B", text: "45°" },
                { label: "C", text: "60°" },
                { label: "D", text: "90°" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "代入全反射臨界角公式：sinθc ＝ n₂ / n₁ ＝ 1.0 / 2.0 ＝ 1/2。",
                  "因 sin30° ＝ 1/2，故臨界角 θc ＝ 30°。",
                  "當光線由慢介質（纖芯）射向快介質（空氣）且入射角大於 30° 時即發生全反射。"
                ],
                conceptBasis: "[超綱延伸] 全反射臨界角條件 sinθc ＝ n₂ / n₁。",
                formula: "sinθc ＝ 1.0 / 2.0 ＝ 0.5 ⇒ θc ＝ 30°",
                optionAnalysis: {
                  A: "正確：sin30° ＝ 0.5，入射角大於 30° 即全反射。",
                  B: "錯誤：sin45° ＝ √2/2 ≈ 0.707，對應折射率約 1.414。",
                  C: "錯誤：sin60° ＝ √3/2 ≈ 0.866。",
                  D: "錯誤：90° 是臨界角時的折射角，非入射角。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 3: jh8-1-u3 (Ch3) ==================== */
        {
          id: "jh8-1-u3",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch3",
          title: "溫度、熱量與原子元素週期表",
          subtitle: "比熱公式 H＝m·s·ΔT、熱平衡三態變化、原子結構與週期表",
          examTags: ["溫標換算", "比熱與熱量", "熱平衡計算", "三態與傳熱", "質子中子電子", "元素週期表"],
          summary:
            "本單元前半部整合熱學定量分析：溫標線性換算、比熱公式 H ＝ m·s·ΔT、冷熱水混合熱平衡、相變吸放熱與傳導對流輻射；後半部進入微觀世界：道耳頓原子說、原子核質子中子與核外電子、原子序與質量數、元素週期表同族性質，並銜接高中相變潛熱與電子殼層組態。",
          seniorBridge: {
            title: "高中銜接：相變潛熱、同位素平均原子量與原子電子組態",
            desc: "八上比熱熱平衡與原子結構，是高中物理熱力學第一定律與高中化學原子軌域、價電子及週期性規律的核心先備。",
            href: "../../chem/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握攝氏與華氏溫標線性換算、比熱公式 H ＝ m·s·ΔT 的意義，以及原子三大基本粒子性質。",
              quickCheck: "比熱小的物質「易升溫也易降溫」；電中性原子中「質子數 ＝ 電子數 ＝ 原子序」，而「質量數 ＝ 質子數 ＋ 中子數」。",
              keyPoints: [
                {
                  heading: "溫標換算與比熱公式 H ＝ m·s·ΔT",
                  content:
                    "溫度代表物體冷熱程度（微觀分子平均動能），攝氏（°C）與華氏（°F）依水的冰點（0°C ＝ 32°F）與沸點（100°C ＝ 212°F）成線性比例：°F ＝ (9/5)°C ＋ 32。熱量（H，單位卡 cal 或焦耳 J，1 cal ≈ 4.2 J）是因溫差而轉移的能量：H ＝ m · s · ΔT，其中比熱 s 代表「使 1 g 物質升高 1°C 所需的熱量」（純水比熱最大，為 1 cal/g·°C）。比熱愈小的物質（如金屬、砂石）吸放相同熱量時溫度變化 ΔT 愈大，造成沿海地區白天吹海風、夜晚吹陸風。",
                  formula: "°F ＝ (9/5)°C ＋ 32　｜　H ＝ m · s · ΔT",
                  svgCaption: "相同熱源加熱不同比熱物質之 T−t 升溫曲線",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="比熱T-t升溫曲線比較">
  <defs>
    <marker id="jhs8-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">等質量、同熱源加熱之溫度−時間（T−t）曲線</text>
  <line x1="56" y1="214" x2="262" y2="214" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u3-m1)"/>
  <line x1="56" y1="214" x2="56" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u3-m1)"/>
  <text x="266" y="218" font-size="11" font-weight="700" fill="#334155">時間 t (min)</text>
  <text x="50" y="46" text-anchor="end" font-size="11" font-weight="700" fill="#334155">T (°C)</text>
  <line x1="56" y1="186" x2="180" y2="60" stroke="#dc2626" stroke-width="2.4"/>
  <line x1="56" y1="186" x2="236" y2="128" stroke="#2563eb" stroke-width="2.4"/>
  <g class="svg-anno">
    <text x="184" y="62" font-size="11.5" font-weight="700" fill="#dc2626">油（比熱小，斜率大）</text>
    <text x="166" y="164" font-size="11.5" font-weight="700" fill="#1d4ed8">水（比熱大，斜率小）</text>
    <text x="36" y="190" font-size="10.5" fill="#475569">20°C</text>
  </g>
  <rect x="296" y="68" width="166" height="148" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="379" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">比熱反比規律</text>
  <text x="308" y="118" font-size="11" fill="#334155">相同熱源、相同時間</text>
  <text x="308" y="140" font-size="11" fill="#1d4ed8">⇒ 吸收熱量 H 相等</text>
  <text x="308" y="166" font-size="11" fill="#dc2626">等質量時：s ∝ 1 / ΔT</text>
  <text x="308" y="192" font-size="11" font-weight="700" fill="#059669">升溫愈快 → 比熱愈小</text>
</svg>`
                },
                {
                  heading: "原子結構：質子、中子、電子與元素符號標示",
                  content:
                    "原子由極小但集中絕大部分質量的「原子核」（含帶正電的質子 p⁺ 與不帶電的中子 n⁰）以及核外高速運轉的「帶負電電子 e⁻」構成，原子體積絕大部分為空曠空間。質子與中子質量幾乎相等，約為電子的 1836 倍。在元素符號左上角標示「質量數 A ＝ 質子數 ＋ 中子數」，左下角標示「原子序 Z ＝ 質子數」。決定元素種類的是「質子數（原子序）」，而非中子數或電子數；電中性原子失電子成正離子，得電子成負離子。",
                  formula: "原子序 Z ＝ 質子數　｜　質量數 A ＝ 質子數 ＋ 中子數　｜　中性原子：質子數 ＝ 電子數",
                  svgCaption: "原子核結構與質量數原子序標示圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="原子結構與基本粒子示意圖">
  <defs>
    <marker id="jhs8-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">碳原子（¹²C）微觀結構與原子序、質量數</text>
  <ellipse cx="136" cy="138" rx="84" ry="38" fill="none" stroke="#94a3b8" stroke-width="1.4" transform="rotate(-25 136 138)"/>
  <ellipse cx="136" cy="138" rx="84" ry="38" fill="none" stroke="#94a3b8" stroke-width="1.4" transform="rotate(25 136 138)"/>
  <circle cx="136" cy="138" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="136" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">6p⁺</text>
  <text x="136" y="149" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">6n⁰</text>
  <circle cx="62" cy="112" r="5" fill="#2563eb"/>
  <circle cx="210" cy="164" r="5" fill="#2563eb"/>
  <circle cx="66" cy="170" r="5" fill="#2563eb"/>
  <circle cx="206" cy="106" r="5" fill="#2563eb"/>
  <circle cx="136" cy="94" r="5" fill="#2563eb"/>
  <circle cx="136" cy="182" r="5" fill="#2563eb"/>
  <g class="svg-anno">
    <text x="136" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">核外 6 個電子（e⁻，帶負電）</text>
    <rect x="256" y="54" width="204" height="172" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="358" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">¹²₆C（碳−12）</text>
    <text x="270" y="114" font-size="11.5" fill="#dc2626">• 左上 12 ＝ 質量數 (p⁺ ＋ n⁰)</text>
    <text x="270" y="140" font-size="11.5" fill="#1d4ed8">• 左下 6 ＝ 原子序 (p⁺ 數)</text>
    <text x="270" y="166" font-size="11.5" fill="#475569">• 中子數 ＝ 12 − 6 ＝ 6</text>
    <text x="270" y="194" font-size="11" font-weight="700" fill="#059669">質量集中於原子核，體積由電子雲決定</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練冷熱物體混合熱平衡（含散熱損失）、三態相變加熱曲線及週期表同族元素化學性質。",
              quickCheck: "冰塊熔化或純水沸騰期間「持續吸熱但溫度維持不變」，呈現固液或液氣共存水平平台；週期表同一縱行（族）化學性質相似。",
              keyPoints: [
                {
                  heading: "熱平衡計算與純物質三態加熱曲線",
                  content:
                    "高溫物體與低溫物體接觸時，熱量由高溫流向低溫直至兩者達相同末溫 T（熱平衡）。無熱量散失時：H放 ＝ H吸 ⇒ m₁s₁(T₁ − T) ＝ m₂s₂(T − T₂)；若有熱量散失，則 H放 ＝ H吸 ＋ H散失。對純物質持續穩定加熱繪製溫度−時間圖時，單一狀態（純固、純液、純氣）斜線升溫，斜率愈平緩代表該狀態比熱愈大；而在熔點與沸點出現「水平線段」，此時物質吸收的熱量用於破壞分子間作用力（相變），故溫度不變且兩態共存。",
                  formula: "無散熱：m₁s₁(T₁ − T) ＝ m₂s₂(T − T₂)　｜　有散熱：H放 ＝ H吸 ＋ H散失",
                  svgCaption: "純水由 −20°C 冰塊加熱至 120°C 水蒸氣之相變曲線",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="純水三態加熱曲線圖">
  <defs>
    <marker id="jhs8-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">純物質三態變化加熱曲線（冰 → 水 → 水蒸氣）</text>
  <line x1="56" y1="214" x2="446" y2="214" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u3-m3)"/>
  <line x1="56" y1="214" x2="56" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u3-m3)"/>
  <text x="442" y="232" text-anchor="end" font-size="11" font-weight="700" fill="#334155">加熱時間 t</text>
  <text x="50" y="42" text-anchor="end" font-size="11" font-weight="700" fill="#334155">T (°C)</text>
  <polyline points="68,202 104,174 176,174 268,94 374,94 426,56" fill="none" stroke="#2563eb" stroke-width="2.6"/>
  <line x1="56" y1="174" x2="104" y2="174" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="56" y1="94" x2="268" y2="94" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="48" y="178" text-anchor="end" font-size="10.5" font-weight="700" fill="#0284c7">0</text>
  <text x="48" y="98" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">100</text>
  <g class="svg-anno">
    <text x="84" y="198" font-size="10.5" fill="#475569">冰</text>
    <text x="140" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="#0284c7">熔化（固＋液）</text>
    <text x="234" y="144" font-size="11" font-weight="700" fill="#1d4ed8">液態水</text>
    <text x="321" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">沸騰（液＋氣）</text>
    <text x="412" y="84" font-size="10.5" fill="#7c3aed">蒸氣</text>
    <text x="248" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">水平段：持續吸熱但 ΔT ＝ 0，能量用於改變狀態</text>
  </g>
</svg>`
                },
                {
                  heading: "元素週期表分族規律與常見元素性質",
                  content:
                    "現代週期表依「原子序由小到大」排列，橫列稱為「週期」（共 7 週期），縱行稱為「族」（共 18 族），同一族元素具有相似化學性質。會考四大重點族群：(1) 第 1 族（鹼金屬：Li、Na、K）：質軟、密度小，與水劇烈反應產生 H₂ 並使水溶液呈鹼性，須儲存在礦物油中；(2) 第 2 族（鹼土金屬：Mg、Ca、Ba）：氧化物溶於水呈鹼性，其碳酸鹽多難溶於水；(3) 第 17 族（鹵素：F、Cl、Br、I）：皆為雙原子分子（F₂、Cl₂ 氣態，Br₂ 暗紅液態，I₂ 紫黑固態）；(4) 第 18 族（鈍氣：He、Ne、Ar）：單原子氣體，化學性質極安定。",
                  formula: "週期表排列依據：原子序（質子數）　｜　化學性質相似：同族（同縱行）",
                  svgCaption: "元素週期表四大核心族群對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="元素週期表四大族群對照圖">
  <defs>
    <marker id="jhs8-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">週期表四大必考族群與典型性質</text>
  <rect x="20" y="46" width="104" height="148" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="72" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">第 1 族鹼金屬</text>
  <text x="72" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">Li, Na, K</text>
  <text x="72" y="118" text-anchor="middle" font-size="10.5" fill="#7f1d1d">遇水劇烈產 H₂</text>
  <text x="72" y="140" text-anchor="middle" font-size="10.5" fill="#7f1d1d">水溶液呈鹼性</text>
  <text x="72" y="162" text-anchor="middle" font-size="10.5" fill="#7f1d1d">存於礦物油</text>
  <rect x="132" y="46" width="104" height="148" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="184" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">第 2 族鹼土金</text>
  <text x="184" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">Be, Mg, Ca</text>
  <text x="184" y="118" text-anchor="middle" font-size="10.5" fill="#78350f">活性次於第 1 族</text>
  <text x="184" y="140" text-anchor="middle" font-size="10.5" fill="#78350f">燃燒具強白光</text>
  <text x="184" y="162" text-anchor="middle" font-size="10.5" fill="#78350f">碳酸鹽多沉澱</text>
  <rect x="244" y="46" width="104" height="148" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="296" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">第 17 族鹵素</text>
  <text x="296" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">F, Cl, Br, I</text>
  <text x="296" y="118" text-anchor="middle" font-size="10.5" fill="#064e3b">雙原子分子</text>
  <text x="296" y="140" text-anchor="middle" font-size="10.5" fill="#064e3b">常溫 Br₂ 為液態</text>
  <text x="296" y="162" text-anchor="middle" font-size="10.5" fill="#064e3b">易與金屬成鹽</text>
  <rect x="356" y="46" width="104" height="148" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="408" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">第 18 族鈍氣</text>
  <text x="408" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">He, Ne, Ar</text>
  <text x="408" y="118" text-anchor="middle" font-size="10.5" fill="#1e40af">單原子氣體</text>
  <text x="408" y="140" text-anchor="middle" font-size="10.5" fill="#1e40af">極安定不易反應</text>
  <text x="408" y="162" text-anchor="middle" font-size="10.5" fill="#1e40af">填充燈泡氣球</text>
  <g class="svg-anno">
    <rect x="20" y="206" width="440" height="36" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="228" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">常溫唯一液態金屬：汞 (Hg)　｜　常溫唯一液態非金屬：溴 (Br₂)</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中相變潛熱（熔化熱 80 cal/g、汽化熱 540 cal/g）計算、同位素平均原子量與電子殼層組態。",
              quickCheck: "冰水混合求末溫須先判斷冰能否完全熔化（吸熱 80 cal/g）；同族元素因最外層「價電子數相同」故化學性質相似。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 相變潛熱定量計算（熔化熱與汽化熱）",
                  content:
                    "純物質在相變水平線段吸收的熱量稱為「潛熱」，定量公式為 H ＝ m · L，其中水的熔化熱 L熔 ＝ 80 cal/g（1 g 0°C 冰完全熔為 0°C 水需吸熱 80 cal），汽化熱 L汽 ＝ 540 cal/g（1 g 100°C 水完全汽化為 100°C 水蒸氣需吸熱 540 cal）。處理冰水混合題時，務必先比較「高溫水降至 0°C 可放出的最大熱量」與「0°C 冰全熔所需熱量」：若放熱不足，末溫停在 0°C 且有剩餘冰塊；若放熱充足，多餘熱量再使全部液態水共同升溫至末溫 T。",
                  formula: "H潛熱 ＝ m · L　｜　冰熔化熱 L熔 ＝ 80 cal/g　｜　水汽化熱 L汽 ＝ 540 cal/g",
                  svgCaption: "[超綱延伸] 冰水混合相變潛熱能量分配流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="相變潛熱計算流程圖">
  <defs>
    <marker id="jhs8-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 0°C 冰與熱水混合：潛熱判別兩步驟</text>
  <rect x="26" y="48" width="200" height="72" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="126" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">冰全熔需吸熱 H₁</text>
  <text x="126" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">H₁ ＝ m冰 × 80 cal/g</text>
  <rect x="254" y="48" width="200" height="72" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="354" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">熱水降至 0°C 放熱 H₂</text>
  <text x="354" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">H₂ ＝ m水 × 1 × T水</text>
  <g class="svg-anno">
    <rect x="26" y="138" width="200" height="98" rx="8" fill="#ffffff" stroke="#64748b"/>
    <text x="126" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#0284c7">情況 A：H₂ ≤ H₁</text>
    <text x="126" y="186" text-anchor="middle" font-size="11" fill="#334155">冰未完全熔化</text>
    <text x="126" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">末溫 ＝ 0°C（冰水共存）</text>
    <text x="126" y="228" text-anchor="middle" font-size="10.5" fill="#475569">熔化冰重 ＝ H₂ ÷ 80</text>
    <rect x="254" y="138" width="200" height="98" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="354" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">情況 B：H₂ ＞ H₁</text>
    <text x="354" y="186" text-anchor="middle" font-size="11" fill="#064e3b">冰全熔後再共同升溫</text>
    <text x="354" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">H₂ − H₁ ＝ (m冰＋m水)·1·T</text>
    <text x="354" y="228" text-anchor="middle" font-size="10.5" fill="#065f46">解出末溫 T ＞ 0°C</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 同位素平均原子量與電子殼層組態",
                  content:
                    "質子數相同但中子數不同的原子互稱「同位素」（如 ³⁵Cl 占 75%、³⁷Cl 占 25%），其化學性質幾乎相同，而週期表上的平均原子量為加權平均：35 × 75% ＋ 37 × 25% ＝ 35.5。此外，為何週期表同一族元素化學性質相似？高中化學以「電子殼層組態（K、L、M 層最多容納 2、8、8 個電子，對前 20 號元素適用）」揭示根源：例如 ₃Li (2, 1)、₁₁Na (2, 8, 1)、₁₉K (2, 8, 8, 1) 最外層都只有 1 個「價電子」，因此極易失去 1 個電子形成 ＋1 價陽離子，展現高度一致的化學行為。",
                  formula: "平均原子量 ＝ Σ(同位素質量 × 豐度%)　｜　前 18 號電子殼層：2, 8, 8",
                  svgCaption: "[超綱延伸] 鈉與氯電子殼層組態及八隅體鍵結先修",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電子殼層組態示意圖">
  <defs>
    <marker id="jhs8-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 電子殼層組態（2, 8, 8）與價電子數</text>
  <circle cx="116" cy="134" r="64" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4 3"/>
  <circle cx="116" cy="134" r="44" fill="none" stroke="#64748b" stroke-width="1.4"/>
  <circle cx="116" cy="134" r="24" fill="none" stroke="#475569" stroke-width="1.4"/>
  <circle cx="116" cy="134" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="116" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">₁₁Na</text>
  <circle cx="180" cy="134" r="5" fill="#dc2626"/>
  <text x="116" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Na (2, 8, 1) 易失 1 e⁻ → Na⁺</text>
  <line x1="188" y1="134" x2="278" y2="134" stroke="#dc2626" stroke-width="2" marker-end="url(#jhs8-u3-m6)"/>
  <text x="233" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">轉移 1 價電子</text>
  <circle cx="356" cy="134" r="64" fill="none" stroke="#059669" stroke-width="1.5"/>
  <circle cx="356" cy="134" r="44" fill="none" stroke="#64748b" stroke-width="1.4"/>
  <circle cx="356" cy="134" r="24" fill="none" stroke="#475569" stroke-width="1.4"/>
  <circle cx="356" cy="134" r="14" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
  <text x="356" y="138" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">₁₇Cl</text>
  <circle cx="292" cy="134" r="5" fill="#ffffff" stroke="#059669" stroke-width="1.8"/>
  <g class="svg-anno">
    <text x="356" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">Cl (2, 8, 7) 易得 1 e⁻ → Cl⁻</text>
    <text x="240" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">雙方皆達外層 8 電子安定態（八隅體規則）→ 結合為 NaCl</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "熱量、溫度與傳熱機制易混淆點",
              subtitle: "區分熱量流向、相變溫差與保溫瓶設計原理",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["熱量流動方向", "誤以為熱量由「含熱多的大水缸」流向「含熱少的小鐵球」", "熱量只看「溫度高低」，永遠由高溫物體流向低溫物體，與質量無關"],
                ["熱平衡有散熱", "誤把散熱寫成 H吸 ＝ H放 ＋ H散失", "高溫放出的熱被低溫與環境分走，故必為 H放 ＝ H吸 ＋ H散失"],
                ["真空夾層與鍍銀", "常搞混保溫瓶真空層與內壁鍍銀防哪種傳熱", "真空夾層無介質 → 防「傳導與對流」；內壁光滑鍍銀 → 防「熱輻射」"]
              ],
              tip: "相變水平段（如 0°C 冰水共存或 100°C 沸騰）中，只要持續在火上加熱就「一直在吸熱」，只是溫度計讀數不變！"
            },
            {
              title: "原子結構與週期表高頻陷阱",
              subtitle: "釐清質子數、離子電子數與道耳頓原子說修正",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["陽離子電子數", "誤以為 Mg²⁺（原子序 12）多了 2 個電子變成 14 個", "帶 ＋2 電是「失去 2 個負電電子」，故電子數 ＝ 12 − 2 ＝ 10 個"],
                ["決定元素種類", "誤以為質量數相同或電子數相同就是同一元素", "同一元素只看「質子數（原子序）」是否相同（同位素中子數可不同）"],
                ["道耳頓原子說", "誤以為現代科學完全認可「原子不可再分割」", "原子可再分割為質子、中子、電子；且同元素可有不同質量的同位素"]
              ],
              tip: "看到帶電離子 Xⁿ⁺ 或 Yᵐ⁻ 時，口訣是「質子永遠不動，正電減電子、負電加電子」。"
            }
          ],
          questions: [
            {
              id: "jh8-1-u3-q1",
              unitId: "jh8-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "比熱與熱量計算",
              stem: "將 200 g、溫度 25°C 的純水（比熱 1 cal/g·°C）放在穩定熱源上加熱 5 分鐘，水溫上升至 75°C。假設無熱量散失，請問此熱源每分鐘提供多少卡的熱量？",
              options: [
                { label: "A", text: "1000 cal/min" },
                { label: "B", text: "2000 cal/min" },
                { label: "C", text: "3000 cal/min" },
                { label: "D", text: "10000 cal/min" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "計算水吸收總熱量：H ＝ m · s · ΔT ＝ 200 × 1 × (75 − 25) ＝ 10000 cal。",
                  "加熱時間為 5 分鐘，故每分鐘提供熱量 ＝ 10000 ÷ 5 ＝ 2000 cal/min。"
                ],
                conceptBasis: "無熱量散失時，穩定熱源供熱功率 ＝ 總吸熱量 ÷ 加熱時間。",
                formula: "H / t ＝ [200 × 1 × (75 − 25)] / 5 ＝ 2000 cal/min",
                optionAnalysis: {
                  A: "錯誤：誤將溫差 50°C 算成 25°C。",
                  B: "正確：總熱量 10000 cal 除以 5 分鐘得 2000 cal/min。",
                  C: "錯誤：誤將末溫 75°C 直接代入 ΔT 並除以 5。",
                  D: "錯誤：10000 cal 是 5 分鐘總熱量，忘記除以 5。"
                }
              }
            },
            {
              id: "jh8-1-u3-q2",
              unitId: "jh8-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原子序、質量數與離子電子數",
              stem: "已知鋁元素符號可標示為 ²⁷₁₃Al。當一個鋁原子失去 3 個電子形成鋁離子（Al³⁺）時，此鋁離子內所含的「質子數、中子數、電子數」依序為何？",
              options: [
                { label: "A", text: "13、14、10" },
                { label: "B", text: "13、14、16" },
                { label: "C", text: "10、14、13" },
                { label: "D", text: "13、27、10" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "左下角原子序 ＝ 質子數 ＝ 13（形成離子時原子核內質子與中子皆不變）。",
                  "中子數 ＝ 質量數 − 質子數 ＝ 27 − 13 ＝ 14。",
                  "Al³⁺ 代表失去 3 個電子，故電子數 ＝ 13 − 3 ＝ 10。"
                ],
                conceptBasis: "陽離子帶正電表示失去電子，原子核內質子數與中子數保持不變。",
                formula: "p⁺ ＝ 13，n⁰ ＝ 27 − 13 ＝ 14，e⁻ ＝ 13 − 3 ＝ 10",
                optionAnalysis: {
                  A: "正確：質子 13、中子 14、電子 10。",
                  B: "錯誤：誤以為 ＋3 是得到 3 個電子而算成 16。",
                  C: "錯誤：質子數與電子數對調。",
                  D: "錯誤：誤將質量數 27 當作中子數。"
                }
              }
            },
            {
              id: "jh8-1-u3-q3",
              unitId: "jh8-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "冷熱混合熱平衡與散熱",
              stem: "將 100 g、80°C 的熱水與 200 g、20°C 的冷水混合於絕熱杯中，達熱平衡時測得混合水溫為 38°C。請問混合過程中散失到外界的熱量為多少卡？",
              options: [
                { label: "A", text: "0 cal" },
                { label: "B", text: "600 cal" },
                { label: "C", text: "1200 cal" },
                { label: "D", text: "3600 cal" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "熱水放出熱量：H放 ＝ 100 × 1 × (80 − 38) ＝ 4200 cal。",
                  "冷水吸收熱量：H吸 ＝ 200 × 1 × (38 − 20) ＝ 3600 cal。",
                  "散失熱量：H散失 ＝ H放 − H吸 ＝ 4200 − 3600 ＝ 600 cal。"
                ],
                conceptBasis: "由能量守恆：高溫放熱 ＝ 低溫吸熱 ＋ 散失熱量。",
                formula: "H散失 ＝ 4200 − 3600 ＝ 600 cal",
                optionAnalysis: {
                  A: "錯誤：若無散熱，理論末溫應為 (100×80＋200×20)/300 ＝ 40°C，實測 38°C 必有散熱。",
                  B: "正確：熱水放熱 4200 cal，冷水只吸熱 3600 cal，故散失 600 cal。",
                  C: "錯誤：減法或質量代入失誤。",
                  D: "錯誤：3600 cal 是冷水吸收的熱量，非散失熱量。"
                }
              }
            },
            {
              id: "jh8-1-u3-q4",
              unitId: "jh8-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "週期表同族元素性質推論",
              stem: "實驗室將一塊銀白色金屬 X 以小刀切下黃豆大小投入水中，發現 X 浮於水面劇烈反應並產生可燃性氣體，滴入酚酞指示劑後水溶液呈現粉紅色。依元素週期表性質判斷，金屬 X 最可能屬於哪一族？",
              options: [
                { label: "A", text: "第 1 族（鹼金屬）" },
                { label: "B", text: "第 2 族（鹼土金屬）" },
                { label: "C", text: "第 17 族（鹵素）" },
                { label: "D", text: "第 18 族（鈍氣）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "質軟可用小刀切割、密度小於水（浮於水面）、遇冷水即劇烈反應產生氫氣（可燃）與鹼性氫氧化物（使酚酞變紅），皆為第 1 族鹼金屬（如鈉、鉀）的典型特徵。"
                ],
                conceptBasis: "第 1 族鹼金屬活性極大、密度小且質軟，與水反應生成 H₂ 及強鹼。",
                formula: "2Na ＋ 2H₂O → 2NaOH ＋ H₂↑",
                optionAnalysis: {
                  A: "正確：完全符合第 1 族鹼金屬（如 Na、K）的物理與化學性質。",
                  B: "錯誤：第 2 族金屬（如 Mg、Ca）質地較硬、密度大於水（會下沉）且遇冷水反應較緩慢。",
                  C: "錯誤：第 17 族為非金屬元素。",
                  D: "錯誤：第 18 族為極安定的氣體元素。"
                }
              }
            },
            {
              id: "jh8-1-u3-q5",
              unitId: "jh8-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・相變潛熱冰水混合計算 [超綱延伸]",
              stem: "[超綱延伸] 已知冰的熔化熱為 80 cal/g，水的比熱為 1 cal/g·°C。今將 50 g、0°C 的冰塊投入 200 g、50°C 的熱水中，假設絕熱無熱量散失，達熱平衡時的最終水溫為何？",
              options: [
                { label: "A", text: "0°C" },
                { label: "B", text: "24°C" },
                { label: "C", text: "30°C" },
                { label: "D", text: "40°C" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先算 50 g、0°C 冰全熔為 0°C 水需吸熱：H₁ ＝ 50 × 80 ＝ 4000 cal。",
                  "再算 200 g、50°C 熱水降至 0°C 可放熱：H₂ ＝ 200 × 1 × 50 ＝ 10000 cal。",
                  "因 H₂ ＞ H₁，冰全熔後剩餘熱量 10000 − 4000 ＝ 6000 cal 使總質量 250 g 的 0°C 水升溫：6000 ＝ 250 × 1 × T ⇒ T ＝ 24°C。"
                ],
                conceptBasis: "[超綱延伸] 冰水混合須先扣除冰的相變潛熱 m冰·L熔，再由總質量共同升溫。",
                formula: "50 × 80 ＋ 50 × 1 × T ＝ 200 × 1 × (50 − T) ⇒ T ＝ 24°C",
                optionAnalysis: {
                  A: "錯誤：熱水可放熱 10000 cal 遠大於冰全熔所需的 4000 cal，故冰全熔且末溫大於 0°C。",
                  B: "正確：扣除熔化潛熱 4000 cal 後，剩餘 6000 cal 使 250 g 水升至 24°C。",
                  C: "錯誤：忘記把熔化後的 50 g 水併入總質量，誤用 6000 ÷ 200 ＝ 30°C。",
                  D: "錯誤：完全忽略冰熔化潛熱 4000 cal，誤把冰當成 0°C 水直接混合。"
                }
              }
            },
            {
              id: "jh8-1-u3-q6",
              unitId: "jh8-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・同位素平均原子量 [超綱延伸]",
              stem: "[超綱延伸] 自然界中硼元素（B）僅由兩種穩定同位素 ¹⁰B 與 ¹¹B 組成。若測得硼的平均原子量為 10.8，則自然界中 ¹¹B 所占的原子個數百分率（豐度）為何？",
              options: [
                { label: "A", text: "20%" },
                { label: "B", text: "50%" },
                { label: "C", text: "80%" },
                { label: "D", text: "90%" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "設 ¹¹B 的豐度為 x，則 ¹⁰B 的豐度為 (1 − x)。",
                  "列加權平均方程式：11x ＋ 10(1 − x) ＝ 10.8。",
                  "化簡得 x ＋ 10 ＝ 10.8 ⇒ x ＝ 0.8 ＝ 80%。"
                ],
                conceptBasis: "[超綱延伸] 元素平均原子量為各同位素質量乘以其自然豐度之總和。",
                formula: "11x ＋ 10(1 − x) ＝ 10.8 ⇒ x ＝ 80%",
                optionAnalysis: {
                  A: "錯誤：20% 是 ¹⁰B 的豐度，題目問的是 ¹¹B。",
                  B: "錯誤：各占 50% 時平均原子量應為 10.5。",
                  C: "正確：10.8 較靠近 11，¹¹B 豐度為 80%。",
                  D: "錯誤：90% 時平均原子量應為 10.9。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "jh8-2",
      semesterLabel: "八下",
      bookTitle: "國中理化八下：化學計量、酸鹼有機與力學浮力",
      units: [
        /* ==================== Unit 4: jh8-2-u1 (Ch4) ==================== */
        {
          id: "jh8-2-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch4",
          title: "化學反應、莫耳計量與氧化還原",
          subtitle: "質量守恆、反應式係數平衡、莫耳數換算與金屬活性冶煉",
          examTags: ["質量守恆定律", "化學式平衡", "分子量與莫耳", "化學計量", "金屬對氧活性", "氧化還原反應"],
          summary:
            "本單元開啟定量化學計算：從密閉與開放系統驗證質量守恆定律，運用原子不滅平衡化學反應式，建立「質量 ↔ 莫耳數 ↔ 分子個數」的莫耳換算核心橋梁；並深入探討金屬對氧活性序列、燃燒火焰特徵、氧化劑與還原劑判別及高爐煉鐵原理，進階銜接高中限量試劑與氧化數概念。",
          seniorBridge: {
            title: "高中銜接：化學計量限量試劑、產率與氧化還原電子轉移平衡",
            desc: "八下莫耳數換算與金屬活性氧化還原，直接銜接高中化學反應計量、限量試劑計算及氧化數電化學電池。",
            href: "../../chem/index.html"
          },
          lessons: {
            basic: {
              focus: "理解質量守恆定律（原子不滅）、化學反應式平衡步驟，以及 1 莫耳 ＝ 6×10²³ 個粒子的換算關係。",
              quickCheck: "所有化學反應皆遵守「質量守恆與原子種類個數不變」，但「分子總數」不一定守恆；1 莫耳物質的克數恰等於其原子量／分子量。",
              keyPoints: [
                {
                  heading: "質量守恆定律與化學反應式係數平衡",
                  content:
                    "拉瓦節提出「質量守恆定律」：化學反應前後，所有反應物的總質量恆等於所有生成物的總質量（微觀本質是原子重新排列，種類與總數不變）。若在開放容器中產生氣體（如大理石加鹽酸釋出 CO₂）或吸收空氣中氧氣（如鋼絲絨生鏽燃燒），秤重改變只是因氣體進出，並非違反質量守恆！平衡化學反應式時，只能調整分子前的「係數」，絕對不可修改化學式的下標數字，且係數比 ＝ 參與反應的分子數比 ＝ 莫耳數比。",
                  formula: "反應前總質量 ＝ 反應後總質量　｜　係數比 ＝ 分子數比 ＝ 莫耳數比（≠ 質量比）",
                  svgCaption: "氫氣燃燒生成水之微觀原子不滅與質量守恆圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氫氣燃燒質量守恆與原子不滅圖">
  <defs>
    <marker id="jhs8-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">反應式平衡微觀本質：2H₂ ＋ O₂ → 2H₂O</text>
  <rect x="24" y="50" width="184" height="118" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="116" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">反應前：2 個 H₂ ＋ 1 個 O₂</text>
  <circle cx="56" cy="108" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="76" cy="108" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="56" cy="142" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="76" cy="142" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="144" cy="124" r="15" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="174" cy="124" r="15" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="216" y1="110" x2="262" y2="110" stroke="#2563eb" stroke-width="2.2" marker-end="url(#jhs8-u4-m1)"/>
  <text x="239" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">重排</text>
  <rect x="272" y="50" width="184" height="118" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="364" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">反應後：2 個 H₂O</text>
  <circle cx="324" cy="122" r="15" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="306" cy="138" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="342" cy="138" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="406" cy="122" r="15" fill="#fecaca" stroke="#dc2626" stroke-width="1.5"/>
  <circle cx="388" cy="138" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <circle cx="424" cy="138" r="10" fill="#bae6fd" stroke="#0284c7" stroke-width="1.5"/>
  <g class="svg-anno">
    <rect x="24" y="184" width="432" height="56" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="206" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">守恆：H 原子 4 個、O 原子 2 個、總質量 4g ＋ 32g ＝ 36g</text>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">不守恆：分子總數由 3 個變為 2 個（係數和不必相等）</text>
  </g>
</svg>`
                },
                {
                  heading: "原子量、分子量與莫耳數（mol）換算橋梁",
                  content:
                    "國際以碳−12（¹²C）原子量定為 12 作標準，推得各元素相對原子量（如 H＝1, C＝12, N＝14, O＝16, Na＝23, S＝32, Ca＝40）。由於原子極微小，化學家以「1 莫耳（mol）＝ 6 × 10²³ 個粒子（亞佛加厥數）」作為計數單位，且恰好使「1 莫耳任何物質的質量（克）等於其原子量或分子量」。所有化學計量皆須透過「莫耳數 n」作核心橋梁：n ＝ 質量 m / 分子量 Mw ＝ 粒子數 N / (6×10²³)。",
                  formula: "n ＝ m / Mw ＝ N / (6×10²³)　｜　原子總數 ＝ 分子莫耳數 × 每分子原子數 × 6×10²³",
                  svgCaption: "質量、莫耳數與粒子個數三者雙向換算橋梁圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="莫耳數換算橋梁圖">
  <defs>
    <marker id="jhs8-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs8-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">化學計量核心樞紐：莫耳數（mol）雙向換算</text>
  <rect x="26" y="76" width="106" height="74" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="79" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">質量 m</text>
  <text x="79" y="130" text-anchor="middle" font-size="11" fill="#1e40af">單位：克 (g)</text>
  <rect x="186" y="66" width="108" height="94" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="240" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#92400e">莫耳數 n</text>
  <text x="240" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">計量核心橋梁</text>
  <text x="240" y="148" text-anchor="middle" font-size="10.5" fill="#78350f">(mol)</text>
  <rect x="348" y="76" width="106" height="74" rx="8" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/>
  <text x="401" y="106" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">粒子數 N</text>
  <text x="401" y="130" text-anchor="middle" font-size="11" fill="#047857">單位：個</text>
  <line x1="136" y1="96" x2="180" y2="96" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jhs8-u4-m2)"/>
  <line x1="182" y1="132" x2="138" y2="132" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jhs8-u4-m2)"/>
  <line x1="298" y1="96" x2="342" y2="96" stroke="#059669" stroke-width="1.8" marker-end="url(#jhs8-u4-m3)"/>
  <line x1="344" y1="132" x2="300" y2="132" stroke="#059669" stroke-width="1.8" marker-end="url(#jhs8-u4-m3)"/>
  <g class="svg-anno">
    <text x="159" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">÷ Mw</text>
    <text x="159" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">× Mw</text>
    <text x="321" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">× 6×10²³</text>
    <text x="321" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">÷ 6×10²³</text>
    <rect x="26" y="178" width="428" height="58" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="240" y="201" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">範例：36 g 水（H₂O，Mw ＝ 18）</text>
    <text x="240" y="223" text-anchor="middle" font-size="11" fill="#334155">n ＝ 36÷18 ＝ 2 mol 水分子（含 4 mol H 原子與 2 mol O 原子，共 6 mol 原子）</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練化學反應計量（莫耳比換質量）、金屬對氧活性順序、氧化劑還原劑辨識與高爐煉鐵反應。",
              quickCheck: "活性大的元素（還原劑）搶走活性小金屬氧化物的氧而自身氧化；高爐煉鐵以焦煤（C/CO）作還原劑、灰石（CaCO₃）去雜質成熔渣。",
              keyPoints: [
                {
                  heading: "金屬對氧活性序列與氧化還原反應",
                  content:
                    "常見元素對氧活性由大到小：K ＞ Na ＞ Ca ＞ Mg ＞ Al ＞ C ＞ Zn ＞ Fe ＞ Pb ＞ H ＞ Cu ＞ Hg ＞ Ag ＞ Pt ＞ Au。活性愈大的金屬愈易與氧結合（氧化），其氧化物則愈安定、愈難被還原。在氧化還原反應中（如 2Mg ＋ CO₂ → 2MgO ＋ C），得氧的物質（Mg）發生「氧化反應」，因幫助對方失去氧而稱為「還原劑」；失氧的物質（CO₂）發生「還原反應」，稱為「氧化劑」。特別記憶：碳的活性介於鋁與鋅之間，故碳粉可還原氧化鐵與氧化銅，但無法還原氧化鎂或氧化鋁。",
                  formula: "得氧 ＝ 氧化 ＝ 還原劑　｜　失氧 ＝ 還原 ＝ 氧化劑",
                  svgCaption: "金屬對氧活性與氧化還原配對關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氧化還原與金屬活性序列圖">
  <defs>
    <marker id="jhs8-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs8-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">氧化還原配對分析：2CuO ＋ C → 2Cu ＋ CO₂</text>
  <rect x="26" y="44" width="428" height="34" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="65" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">對氧活性：K ＞ Na ＞ Ca ＞ Mg ＞ Al ＞ [C] ＞ Zn ＞ Fe ＞ Pb ＞ Cu ＞ Ag</text>
  <text x="108" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">2CuO</text>
  <text x="160" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">＋</text>
  <text x="200" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">C</text>
  <text x="248" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">→</text>
  <text x="306" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">2Cu</text>
  <text x="356" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">＋</text>
  <text x="404" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">CO₂</text>
  <path d="M 108 118 Q 207 82 302 118" fill="none" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jhs8-u4-m5)"/>
  <path d="M 200 150 Q 302 186 400 150" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#jhs8-u4-m4)"/>
  <g class="svg-anno">
    <text x="207" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">失氧（還原反應）⇒ CuO 為氧化劑</text>
    <text x="302" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">得氧（氧化反應）⇒ C 為還原劑</text>
    <rect x="26" y="202" width="428" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="225" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">重要規律：氧化與還原必同時發生；活性大的單質還原力強！</text>
  </g>
</svg>`
                },
                {
                  heading: "高爐煉鐵與日常氧化還原應用",
                  content:
                    "工業上利用高爐將赤鐵礦（Fe₂O₃）冶煉成生鐵，投入原料有三：鐵礦（Fe₂O₃）、焦煤（主要成分 C，提供熱源並與氧生成 CO 作為還原劑）以及灰石（主要成分 CaCO₃，受熱分解成 CaO 後與泥沙 SiO₂ 結合為密度較小的「熔渣 CaSiO₃」浮在液態鐵水上層，防止剛煉出的鐵再度被空氣氧化）。日常生活中：漂白劑（次氯酸鈉、雙氧水）利用氧化作用漂白；維生素 C 與胡蘿蔔素則為抗氧化劑（優先被氧化以保護人體細胞）。",
                  formula: "2Fe₂O₃ ＋ 3C → 4Fe ＋ 3CO₂　｜　Fe₂O₃ ＋ 3CO → 2Fe ＋ 3CO₂",
                  svgCaption: "高爐煉鐵原料作用與熔渣防氧化分層圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高爐煉鐵結構與反應圖">
  <defs>
    <marker id="jhs8-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">高爐煉鐵：鐵礦、焦煤與灰石的三大分工</text>
  <polygon points="88,52 152,52 174,174 162,226 78,226 66,174" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
  <rect x="75" y="176" width="90" height="22" fill="#cbd5e1" stroke="#64748b"/>
  <rect x="79" y="198" width="82" height="27" fill="#fca5a5" stroke="#dc2626"/>
  <line x1="120" y1="34" x2="120" y2="50" stroke="#d97706" stroke-width="2" marker-end="url(#jhs8-u4-m6)"/>
  <text x="120" y="191" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">熔渣（上層）</text>
  <text x="120" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">液態鐵（下層）</text>
  <text x="120" y="94" text-anchor="middle" font-size="10.5" fill="#475569">投入原料：</text>
  <text x="120" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Fe₂O₃ ＋ C</text>
  <text x="120" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">＋ CaCO₃</text>
  <g class="svg-anno">
    <rect x="206" y="50" width="252" height="178" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="332" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">三大原料角色分工</text>
    <text x="218" y="102" font-size="11.5" fill="#991b1b">1. 赤鐵礦 (Fe₂O₃)：氧化劑，提供鐵元素</text>
    <text x="218" y="130" font-size="11.5" fill="#1d4ed8">2. 焦煤 (C / CO)：還原劑＋燃燒供熱</text>
    <text x="218" y="158" font-size="11.5" fill="#059669">3. 灰石 (CaCO₃)：除泥沙生成熔渣</text>
    <text x="218" y="186" font-size="11" fill="#475569">• 熔渣密度小浮於上層 → 隔絕空氣防氧化</text>
    <text x="218" y="210" font-size="11" font-weight="700" fill="#b45309">• 煉出為含碳量高之「生鐵」（硬而脆）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中化學計量「限量試劑（Limiting Reagent）」計算與氧化數電子得失判別。",
              quickCheck: "兩反應物都給定數量時，先除以各自係數比大小，商較小者即「限量試劑」，產物量全由限量試劑決定。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 限量試劑（Limiting Reagent）與產率計算",
                  content:
                    "會考多只給單一反應物求產物，而高中化學計量必考「同時給定兩種反應物」的限量試劑問題。步驟如下：(1) 寫出平衡反應式；(2) 將兩反應物換算為莫耳數 n₁、n₂；(3) 分別除以各自係數 c₁、c₂，比值較小者會先完全耗盡，稱為「限量試劑」，另一者為過量試劑；(4) 生成物的最大理論產量完全由限量試劑決定。例如 2H₂ ＋ O₂ → 2H₂O，投入 3 mol H₂ 與 2 mol O₂，因 3/2 ＝ 1.5 ＜ 2/1 ＝ 2，故 H₂ 為限量試劑，最多生成 3 mol H₂O，並剩餘 0.5 mol O₂。",
                  formula: "比較 (n₁ / c₁) 與 (n₂ / c₂) → 較小者為限量試劑　｜　產率 ＝ (實際產量 / 理論產量) × 100%",
                  svgCaption: "[超綱延伸] 限量試劑莫耳比例判別與剩餘量計算表",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="限量試劑計算流程圖">
  <defs>
    <marker id="jhs8-u4-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 限量試劑冰表法：N₂ ＋ 3H₂ → 2NH₃</text>
  <rect x="28" y="46" width="424" height="134" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <line x1="28" y1="80" x2="452" y2="80" stroke="#cbd5e1" stroke-width="1.2"/>
  <line x1="28" y1="114" x2="452" y2="114" stroke="#cbd5e1" stroke-width="1.2"/>
  <line x1="28" y1="148" x2="452" y2="148" stroke="#64748b" stroke-width="1.4"/>
  <text x="72" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">階段</text>
  <text x="176" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">N₂ (係數 1)</text>
  <text x="292" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">3H₂ (係數 3)</text>
  <text x="400" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">2NH₃ (係數 2)</text>
  <text x="72" y="102" text-anchor="middle" font-size="11.5" fill="#475569">初（mol）</text>
  <text x="176" y="102" text-anchor="middle" font-size="11.5" fill="#0f172a">3.0</text>
  <text x="292" y="102" text-anchor="middle" font-size="11.5" fill="#dc2626">6.0（限量！）</text>
  <text x="400" y="102" text-anchor="middle" font-size="11.5" fill="#0f172a">0</text>
  <text x="72" y="136" text-anchor="middle" font-size="11.5" fill="#475569">變（mol）</text>
  <text x="176" y="136" text-anchor="middle" font-size="11.5" fill="#1d4ed8">−2.0</text>
  <text x="292" y="136" text-anchor="middle" font-size="11.5" fill="#dc2626">−6.0</text>
  <text x="400" y="136" text-anchor="middle" font-size="11.5" fill="#059669">＋4.0</text>
  <text x="72" y="169" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">末（mol）</text>
  <text x="176" y="169" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">剩 1.0</text>
  <text x="292" y="169" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">0（耗盡）</text>
  <text x="400" y="169" text-anchor="middle" font-size="11.5" font-weight="700" fill="#059669">生成 4.0</text>
  <g class="svg-anno">
    <rect x="28" y="194" width="424" height="44" rx="6" fill="#fffbeb" stroke="#d97706"/>
    <text x="240" y="220" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">判別訣竅：比較 3.0/1 ＝ 3 與 6.0/3 ＝ 2 ⇒ H₂ 較小，故由 H₂ 決定產量！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 廣義氧化還原：電子轉移與氧化數",
                  content:
                    "國中以「得失氧」定義氧化還原，但許多不含氧的反應（如 Zn ＋ Cu²⁺ → Zn²⁺ ＋ Cu 或 2Na ＋ Cl₂ → 2NaCl）同樣屬於氧化還原！高中化學以「電子得失（氧化數升降）」作廣義統一定義：失去電子（氧化數上升）為「氧化反應」（如 Zn → Zn²⁺ ＋ 2e⁻，氧化數 0 → ＋2）；得到電子（氧化數下降）為「還原反應」（如 Cu²⁺ ＋ 2e⁻ → Cu，氧化數 ＋2 → 0）。元素單質的氧化數為 0，化合物中所有原子氧化數總和為 0，且總失電子數必等於總得電子數。",
                  formula: "氧化 ＝ 失電子 ＝ 氧化數上升　｜　還原 ＝ 得電子 ＝ 氧化數下降",
                  svgCaption: "[超綱延伸] 廣義氧化還原之電子轉移與氧化數變化圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氧化數與電子轉移示意圖">
  <defs>
    <marker id="jhs8-u4-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs8-u4-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 廣義氧化還原：Zn ＋ Cu²⁺ → Zn²⁺ ＋ Cu</text>
  <rect x="34" y="64" width="180" height="86" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="124" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">氧化半反應（還原劑）</text>
  <text x="124" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#dc2626">Zn → Zn²⁺ ＋ 2e⁻</text>
  <text x="124" y="138" text-anchor="middle" font-size="11" fill="#7f1d1d">氧化數：0 → ＋2（上升）</text>
  <rect x="266" y="64" width="180" height="86" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="356" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">還原半反應（氧化劑）</text>
  <text x="356" y="114" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">Cu²⁺ ＋ 2e⁻ → Cu</text>
  <text x="356" y="138" text-anchor="middle" font-size="11" fill="#1e40af">氧化數：＋2 → 0（下降）</text>
  <line x1="216" y1="107" x2="260" y2="107" stroke="#dc2626" stroke-width="2" marker-end="url(#jhs8-u4-m8)"/>
  <text x="238" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">2e⁻</text>
  <g class="svg-anno">
    <rect x="34" y="172" width="412" height="64" rx="8" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="196" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">口訣：「升失氧（還原劑）、降得還（氧化劑）」</text>
    <text x="240" y="220" text-anchor="middle" font-size="11" fill="#047857">酸鹼中和與複分解沉澱反應（如 Ag⁺ ＋ Cl⁻ → AgCl）氧化數皆無變化，非氧化還原！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "化學計量與質量守恆常見陷阱",
              subtitle: "區分係數比與質量比、分子數與原子數",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["係數比 vs 質量比", "看到 2H₂ ＋ O₂ → 2H₂O，誤以為 2 g H₂ 配 1 g O₂", "係數比 2:1:2 是「莫耳數比」，乘上分子量後質量比為 4:32:36 ＝ 1:8:9"],
                ["開放容器秤重變輕", "大理石加鹽酸在燒杯反應後變輕，誤以為違反質量守恆", "因生成的 CO₂ 氣體逸散到空氣中，若改在密閉錐形瓶中秤重必守恆"],
                ["莫耳數含原子總數", "誤以為 1 mol CO₂ 只含 6×10²³ 個原子", "1 個 CO₂ 分子含 3 個原子，故 1 mol CO₂ 含 3 × 6×10²³ ＝ 1.8×10²⁴ 個原子"]
              ],
              tip: "做化學計量計算一律先將已知克數「除以分子量」換成莫耳數，套用係數比後再「乘以目標分子量」換回克數。"
            },
            {
              title: "氧化還原與活性序列常犯錯誤",
              subtitle: "分辨金屬活性、氧化物安定性與氧化劑還原劑",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["活性大 vs 氧化物安定", "誤以為活性大的金屬其氧化物也容易反應", "相反！金屬活性愈大（如 Mg、Al），與氧抓得愈緊，其氧化物愈安定難還原"],
                ["碳還原氧化物", "誤以為碳可以還原所有金屬氧化物（包括 MgO）", "碳活性小於 Mg 與 Al，故無法還原 MgO、Al₂O₃，只能還原 ZnO、Fe₂O₃、CuO"],
                ["氧化劑 vs 發生氧化", "看到「氧化劑」就以為它自己發生氧化反應", "「劑」是對別人做的事：氧化劑使別人氧化，自己反而「失氧還原」"]
              ],
              tip: "記住「鎂帶在乾冰 CO₂ 中能繼續燃燒並留下黑色碳粒」，正是因為活性 Mg ＞ C，鎂把 CO₂ 的氧搶走了！"
            }
          ],
          questions: [
            {
              id: "jh8-2-u1-q1",
              unitId: "jh8-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "化學式平衡與係數和",
              stem: "將丙烷完全燃燒的化學反應式 a C₃H₈ ＋ b O₂ → c CO₂ ＋ d H₂O 平衡為最簡整數係數後，請問係數總和 a ＋ b ＋ c ＋ d 為何？",
              options: [
                { label: "A", text: "10" },
                { label: "B", text: "12" },
                { label: "C", text: "13" },
                { label: "D", text: "15" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "令最複雜分子 C₃H₈ 係數 a ＝ 1。",
                  "碳原子守恆 ⇒ c ＝ 3；氫原子守恆 ⇒ 2d ＝ 8 ⇒ d ＝ 4。",
                  "氧原子守恆 ⇒ 2b ＝ 3×2 ＋ 4×1 ＝ 10 ⇒ b ＝ 5。",
                  "最簡整數係數為 1, 5, 3, 4，總和 ＝ 1 ＋ 5 ＋ 3 ＋ 4 ＝ 13。"
                ],
                conceptBasis: "平衡碳氫化合物燃燒反應式依序平衡 C → H → O 最快速。",
                formula: "C₃H₈ ＋ 5O₂ → 3CO₂ ＋ 4H₂O",
                optionAnalysis: {
                  A: "錯誤：氧氣係數計算漏掉 H₂O 的氧原子。",
                  B: "錯誤：忘記把係數為 1 的 a ＝ 1 計入總和。",
                  C: "正確：1 ＋ 5 ＋ 3 ＋ 4 ＝ 13。",
                  D: "錯誤：係數配平失誤。"
                }
              }
            },
            {
              id: "jh8-2-u1-q2",
              unitId: "jh8-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "莫耳數與原子總數換算",
              stem: "已知原子量 C ＝ 12、O ＝ 16。請問 22 g 的二氧化碳（CO₂）氣體中，共含有多少莫耳的「原子」（碳原子與氧原子合計）？",
              options: [
                { label: "A", text: "0.5 mol" },
                { label: "B", text: "1.0 mol" },
                { label: "C", text: "1.5 mol" },
                { label: "D", text: "3.0 mol" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "計算 CO₂ 分子量 ＝ 12 ＋ 16×2 ＝ 44。",
                  "CO₂ 分子莫耳數 ＝ 22 ÷ 44 ＝ 0.5 mol。",
                  "每個 CO₂ 分子由 3 個原子組成，故總原子莫耳數 ＝ 0.5 × 3 ＝ 1.5 mol。"
                ],
                conceptBasis: "原子莫耳數 ＝ 分子莫耳數 × 單一分子內原子總數。",
                formula: "n原子 ＝ (22 / 44) × 3 ＝ 1.5 mol",
                optionAnalysis: {
                  A: "錯誤：0.5 mol 是 CO₂「分子」莫耳數，題目問的是「原子」總莫耳數。",
                  B: "錯誤：1.0 mol 僅為其中氧原子的莫耳數，漏算碳原子。",
                  C: "正確：0.5 mol 分子 × 3 原子/分子 ＝ 1.5 mol 原子。",
                  D: "錯誤：誤把 22 g 當成 1 mol CO₂。"
                }
              }
            },
            {
              id: "jh8-2-u1-q3",
              unitId: "jh8-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "化學反應定量計量",
              stem: "加熱分解碳酸鈣可製得氧化鈣與二氧化碳：CaCO₃ → CaO ＋ CO₂（原子量 Ca＝40, C＝12, O＝16）。若將 50 g 純碳酸鈣完全分解，最多可收集到多少克二氧化碳？",
              options: [
                { label: "A", text: "11 g" },
                { label: "B", text: "22 g" },
                { label: "C", text: "28 g" },
                { label: "D", text: "44 g" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "CaCO₃ 分子量 ＝ 40 ＋ 12 ＋ 48 ＝ 100；CO₂ 分子量 ＝ 44。",
                  "50 g CaCO₃ 之莫耳數 ＝ 50 ÷ 100 ＝ 0.5 mol。",
                  "由係數比 CaCO₃ : CO₂ ＝ 1 : 1，知生成 CO₂ ＝ 0.5 mol。",
                  "CO₂ 質量 ＝ 0.5 × 44 ＝ 22 g。"
                ],
                conceptBasis: "透過莫耳數與反應式係數比換算生成物克數。",
                formula: "m(CO₂) ＝ (50 / 100) × 44 ＝ 22 g",
                optionAnalysis: {
                  A: "錯誤：誤乘以 0.25。",
                  B: "正確：0.5 mol CaCO₃ 生成 0.5 mol CO₂，質量為 22 g。",
                  C: "錯誤：28 g 是同時生成的氧化鈣（CaO，Mw＝56）質量。",
                  D: "錯誤：44 g 是 1 mol CO₂ 的質量。"
                }
              }
            },
            {
              id: "jh8-2-u1-q4",
              unitId: "jh8-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "金屬活性推論與氧化還原",
              stem: "已知甲、乙、丙三種金屬與其氧化物加熱混合後的實驗結果如下：(1) 甲 ＋ 乙氧化物 → 有反應；(2) 丙 ＋ 乙氧化物 → 無反應。則甲、乙、丙三者對氧活性大小與其氧化物安定性高低順序分別為何？",
              options: [
                { label: "A", text: "活性：甲 ＞ 乙 ＞ 丙；氧化物安定性：甲 ＞ 乙 ＞ 丙" },
                { label: "B", text: "活性：甲 ＞ 乙 ＞ 丙；氧化物安定性：丙 ＞ 乙 ＞ 甲" },
                { label: "C", text: "活性：丙 ＞ 乙 ＞ 甲；氧化物安定性：甲 ＞ 乙 ＞ 丙" },
                { label: "D", text: "活性：乙 ＞ 甲 ＞ 丙；氧化物安定性：乙 ＞ 甲 ＞ 丙" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "甲能搶走乙氧化物的氧，表示對氧活性 甲 ＞ 乙。",
                  "丙無法搶走乙氧化物的氧，表示對氧活性 乙 ＞ 丙，故活性 甲 ＞ 乙 ＞ 丙。",
                  "金屬對氧活性愈大，與氧結合愈牢固，其氧化物愈安定，故氧化物安定性亦為 甲 ＞ 乙 ＞ 丙。"
                ],
                conceptBasis: "活性大的金屬能還原活性小金屬的氧化物，且活性大者其氧化物最安定。",
                formula: "活性 甲 ＞ 乙 ＞ 丙 ⇔ 氧化物安定性 甲 ＞ 乙 ＞ 丙",
                optionAnalysis: {
                  A: "正確：活性與氧化物安定性呈正相關，皆為甲 ＞ 乙 ＞ 丙。",
                  B: "錯誤：氧化物安定性順序顛倒（活性愈小氧化物愈不安定、愈易還原）。",
                  C: "錯誤：活性大小推論顛倒。",
                  D: "錯誤：未能由反應 (1) 推出甲 ＞ 乙。"
                }
              }
            },
            {
              id: "jh8-2-u1-q5",
              unitId: "jh8-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・限量試劑計算 [超綱延伸]",
              stem: "[超綱延伸] 鎂帶在氧氣中燃燒的反應式為 2Mg ＋ O₂ → 2MgO（原子量 Mg＝24, O＝16）。若將 12 g 鎂帶放入裝有 16 g 氧氣的密閉容器中完全反應，請問反應後最多可生成多少克氧化鎂（MgO）？",
              options: [
                { label: "A", text: "20 g" },
                { label: "B", text: "28 g" },
                { label: "C", text: "40 g" },
                { label: "D", text: "16 g" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "換算兩反應物莫耳數：n(Mg) ＝ 12 ÷ 24 ＝ 0.5 mol；n(O₂) ＝ 16 ÷ 32 ＝ 0.5 mol。",
                  "除以係數判別限量試劑：Mg 為 0.5/2 ＝ 0.25，O₂ 為 0.5/1 ＝ 0.5，故 Mg 為限量試劑（先耗盡）。",
                  "由 Mg 決定生成 MgO 莫耳數 ＝ 0.5 mol，MgO 分子量 ＝ 24 ＋ 16 ＝ 40。",
                  "生成 MgO 質量 ＝ 0.5 × 40 ＝ 20 g（此時消耗 0.25 mol ＝ 8 g O₂，剩餘 8 g O₂）。"
                ],
                conceptBasis: "[超綱延伸] 雙反應物給量必先找限量試劑，不可直接將 12 g ＋ 16 g 相加！",
                formula: "0.5 mol Mg → 0.5 mol MgO ＝ 20 g",
                optionAnalysis: {
                  A: "正確：Mg 限量，生成 0.5 mol MgO 共 20 g，剩餘 8 g O₂。",
                  B: "錯誤：未檢查限量試劑，直接把 12 g ＋ 16 g ＝ 28 g 當作產物重。",
                  C: "錯誤：誤以過量的 O₂ (0.5 mol) 推算生成 1.0 mol MgO ＝ 40 g。",
                  D: "錯誤：分子質量計算誤差。"
                }
              }
            },
            {
              id: "jh8-2-u1-q6",
              unitId: "jh8-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・廣義氧化還原與氧化數 [超綱延伸]",
              stem: "[超綱延伸] 依據高中廣義氧化還原（電子轉移與氧化數變化）的定義，下列四個化學反應中，哪一個「不屬於」氧化還原反應？",
              options: [
                { label: "A", text: "Zn ＋ 2HCl → ZnCl₂ ＋ H₂" },
                { label: "B", text: "2Na ＋ Cl₂ → 2NaCl" },
                { label: "C", text: "CaCO₃ ＋ 2HCl → CaCl₂ ＋ H₂O ＋ CO₂" },
                { label: "D", text: "Fe ＋ CuSO₄ → FeSO₄ ＋ Cu" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢驗各反應中是否出現「元素單質參與或生成」（有單質通常必有氧化數由 0 變非 0）：",
                  "A 中 Zn (0→＋2)、H (＋1→0)；B 中 Na (0→＋1)、Cl (0→−1)；D 中 Fe (0→＋2)、Cu (＋2→0)，三者皆有電子轉移，均為氧化還原反應。",
                  "C 中各元素氧化數前後皆無變化（Ca 恆 ＋2、C 恆 ＋4、H 恆 ＋1、O 恆 −2、Cl 恆 −1），屬於酸與碳酸鹽的複分解反應，非氧化還原。"
                ],
                conceptBasis: "[超綱延伸] 判斷氧化還原看反應前後是否有元素氧化數改變（快速檢驗：凡有單質參與或生成者必為氧化還原）。",
                formula: "CaCO₃ ＋ 2HCl → CaCl₂ ＋ H₂O ＋ CO₂（無電子轉移）",
                optionAnalysis: {
                  A: "錯誤：Zn 氧化、H⁺ 還原，屬氧化還原反應。",
                  B: "錯誤：Na 失電子氧化、Cl₂ 得電子還原，屬氧化還原反應。",
                  C: "正確：所有元素氧化數皆未改變，非氧化還原反應。",
                  D: "錯誤：Fe 氧化、Cu²⁺ 還原，屬金屬置換氧化還原反應。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 5: jh8-2-u2 (Ch5) ==================== */
        {
          id: "jh8-2-u2",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch5",
          title: "電解質、酸鹼鹽、反應速率與有機化合物",
          subtitle: "解離說、pH 滴定中和、碰撞學說可逆平衡與有機聚合物",
          examTags: ["電解質解離", "pH 與指示劑", "酸鹼中和滴定", "反應速率因子", "可逆平衡", "有機物與酯化"],
          summary:
            "本單元整合八下化學三大主題：(1) 阿瑞尼斯解離說、強弱酸鹼性質、pH 值與滴定中和放熱；(2) 碰撞學說（本性、濃度、表面積、溫度、催化劑）與可逆反應動態平衡；(3) 碳氫化合物（烷類）、醇類、有機酸、酯化反應及皂化與聚合物分類，進階銜接高中 pH ＝ −log[H⁺] 定量與勒沙特列平衡移動原理。",
          seniorBridge: {
            title: "高中銜接：酸鹼對數 pH 計算、緩衝滴定與勒沙特列化學平衡",
            desc: "八下酸鹼滴定、反應速率與有機官能基，是高中化學酸鹼鹽定量平衡、反應速率定律及有機化學反應機制的直接基礎。",
            href: "../../chem/index.html"
          },
          lessons: {
            basic: {
              focus: "區分電解質與非電解質、常見酸鹼性質與指示劑變色，以及影響反應速率的五大因素。",
              quickCheck: "電解質水溶液必「電中性」（正電荷總數 ＝ 負電荷總數，但正負離子個數不一定相等）；催化劑改變反應速率但不增加產物總量。",
              keyPoints: [
                {
                  heading: "電解質解離說、常見酸鹼與指示劑變色",
                  content:
                    "凡溶於水能解離出自由移動陰、陽離子而導電的化合物稱「電解質」（如酸、鹼、鹽類，例 HCl、NaOH、NaCl）；溶於水不解離不導電者稱「非電解質」（如蔗糖、酒精、純水幾乎不導電）。特別注意：金屬銅雖能導電但是元素非化合物，不稱電解質；食鹽固體離子無法移動亦不導電，溶水或熔融才導電。酸溶於水解離出 H⁺，鹼解離出 OH⁻；25°C 時中性 pH ＝ 7，酸性 pH ＜ 7，鹼性 pH ＞ 7。酚酞遇酸中性無色、遇鹼變粉紅；廣用指示劑由紅橙黃（酸）→ 綠（中）→ 藍紫（鹼）。",
                  formula: "電中性守恆：Σ(陽離子數 × 電荷) ＝ Σ(陰離子數 × 電荷)　｜　酸鹼中和：H⁺ ＋ OH⁻ → H₂O ＋ 熱",
                  svgCaption: "電解質解離電中性與酸鹼指示劑變色對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電解質解離與pH指示劑對照圖">
  <defs>
    <marker id="jhs8-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">電解質解離（CaCl₂ → Ca²⁺ ＋ 2Cl⁻）與 pH 變色</text>
  <rect x="26" y="48" width="184" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="118" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">CaCl₂ 水溶液電中性</text>
  <circle cx="72" cy="116" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="72" y="121" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Ca²⁺</text>
  <circle cx="144" cy="98" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="144" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Cl⁻</text>
  <circle cx="144" cy="136" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="144" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">Cl⁻</text>
  <rect x="228" y="48" width="226" height="122" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="341" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">25°C pH 標尺與常見指示劑</text>
  <rect x="244" y="84" width="64" height="24" fill="#fca5a5"/>
  <rect x="308" y="84" width="64" height="24" fill="#86efac"/>
  <rect x="372" y="84" width="66" height="24" fill="#93c5fd"/>
  <text x="276" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">pH ＜ 7 酸</text>
  <text x="340" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">pH ＝ 7 中</text>
  <text x="405" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">pH ＞ 7 鹼</text>
  <text x="246" y="132" font-size="11" fill="#334155">• 石蕊試紙：酸紅、鹼藍</text>
  <text x="246" y="154" font-size="11" fill="#334155">• 酚酞：酸中無色、鹼粉紅</text>
  <g class="svg-anno">
    <rect x="26" y="186" width="428" height="52" rx="6" fill="#fffbeb" stroke="#d97706"/>
    <text x="240" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">注意：CaCl₂ 離子個數比 Ca²⁺ : Cl⁻ ＝ 1 : 2（個數不等），但總電荷 (＋2) ＋ 2(−1) ＝ 0！</text>
    <text x="240" y="228" text-anchor="middle" font-size="11" fill="#78350f">非電解質範例：酒精 (C₂H₅OH)、葡萄糖 (C₆H₁₂O₆)、蔗糖 (C₁₂H₂₂O₁₁)</text>
  </g>
</svg>`
                },
                {
                  heading: "碰撞學說與影響化學反應速率五大因子",
                  content:
                    "依據「碰撞學說」，反應物粒子必須以足夠能量且正確方向發生「有效碰撞」才能生成產物。影響反應速率五大因素：(1) 物質本性（如活性 Na ＞ Mg ＞ Fe）；(2) 濃度（濃度愈高，單位體積粒子愈多，碰撞頻率大增，如硫代硫酸鈉＋鹽酸遮蓋十字實驗）；(3) 接觸表面積（固體磨成粉末或劈成細木柴，接觸面愈大反應愈快）；(4) 溫度（溫度愈高，粒子動能大且高能量分子比例激增，反應大幅加快）；(5) 催化劑（如雙氧水加二氧化錳 MnO₂ 或人體酵素，能降低反應門檻加速反應，但本身反應前後質量與性質不變，也不會增加最終產物總量）。",
                  formula: "速率 ↑ ＝ 濃度 ↑ ＋ 表面積 ↑ ＋ 溫度 ↑ ＋ 適當催化劑",
                  svgCaption: "硫代硫酸鈉與鹽酸反應速率實驗（濃度與溫度效應）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="反應速率五大因子與碰撞學說圖">
  <defs>
    <marker id="jhs8-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">碰撞學說：有效碰撞頻率決定反應速率</text>
  <rect x="24" y="48" width="136" height="114" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="92" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">提高濃度／表面積</text>
  <circle cx="58" cy="106" r="6" fill="#2563eb"/>
  <circle cx="82" cy="96" r="6" fill="#dc2626"/>
  <circle cx="106" cy="112" r="6" fill="#2563eb"/>
  <circle cx="126" cy="98" r="6" fill="#dc2626"/>
  <circle cx="72" cy="128" r="6" fill="#dc2626"/>
  <circle cx="116" cy="134" r="6" fill="#2563eb"/>
  <text x="92" y="154" text-anchor="middle" font-size="10.5" fill="#1e40af">單位時間碰撞次數 ↑</text>
  <rect x="172" y="48" width="136" height="114" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">升高溫度 T ↑</text>
  <text x="240" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">動能 ↑ ＋ 速率 ↑</text>
  <text x="240" y="130" text-anchor="middle" font-size="11" fill="#7f1d1d">超過門檻粒子激增</text>
  <text x="240" y="154" text-anchor="middle" font-size="10.5" fill="#991b1b">遮住十字時間 t 縮短</text>
  <rect x="320" y="48" width="136" height="114" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="388" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">加入催化劑</text>
  <text x="388" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">降低反應門檻</text>
  <text x="388" y="130" text-anchor="middle" font-size="11" fill="#064e3b">如 MnO₂ 加速 H₂O₂</text>
  <text x="388" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">不改變總產量！</text>
  <g class="svg-anno">
    <rect x="24" y="178" width="432" height="60" rx="6" fill="#ffffff" stroke="#94a3b8"/>
    <text x="240" y="201" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">經典實驗：Na₂S₂O₃ ＋ 2HCl → 2NaCl ＋ H₂O ＋ SO₂↑ ＋ S↓（黃色硫沉澱）</text>
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#334155">遮住瓶底十字所需時間 t 愈短 ⇒ 反應速率 R (∝ 1/t) 愈快</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練酸鹼滴定曲線、可逆反應動態平衡（鉻酸鉀／二鉻酸鉀變色），以及有機化合物烷醇酸酯與聚合物。",
              quickCheck: "可逆平衡達成時「正反應速率 ＝ 逆反應速率 ≠ 0」，且各物質濃度維持定值（非相等）；酯化反應為「有機酸 ＋ 醇 → 酯 ＋ 水」（須濃硫酸催化）。",
              keyPoints: [
                {
                  heading: "酸鹼滴定中和與可逆反應動態平衡",
                  content:
                    "酸鹼中和反應（H⁺ ＋ OH⁻ → H₂O）必為「放熱反應」，滴定時以已知濃度的酸（或鹼）逐滴加入待測液，當 H⁺ 莫耳數恰好等於 OH⁻ 莫耳數時達中和點（此時強酸強鹼溶液呈中性 pH ＝ 7）。另一方面，在密閉系統中同時具正、逆反應的可逆系統（如 2CrO₄²⁻ [黃色] ＋ 2H⁺ ⇌ Cr₂O₇²⁻ [橘紅色] ＋ H₂O），當正、逆速率相等時稱為「動態平衡」，此時外觀顏色與各離子濃度維持不變。若外加酸（增 H⁺），平衡向右移動變橘紅；若加鹼（中和消耗 H⁺），平衡向左移動變黃色。",
                  formula: "2CrO₄²⁻ (黃) ＋ 2H⁺ ⇌ Cr₂O₇²⁻ (橘紅) ＋ H₂O",
                  svgCaption: "酸鹼滴定 pH 變化與鉻酸根可逆平衡移動圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="滴定pH曲線與鉻酸根可逆平衡">
  <defs>
    <marker id="jhs8-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
    <marker id="jhs8-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">強鹼滴定強酸曲線與鉻酸根可逆平衡</text>
  <line x1="46" y1="210" x2="224" y2="210" stroke="#334155" stroke-width="1.6" marker-end="url(#jhs8-u5-m3)"/>
  <line x1="46" y1="210" x2="46" y2="52" stroke="#334155" stroke-width="1.6" marker-end="url(#jhs8-u5-m3)"/>
  <text x="136" y="230" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">滴入 NaOH 體積 V</text>
  <text x="42" y="50" text-anchor="end" font-size="10.5" font-weight="700" fill="#334155">pH</text>
  <path d="M 52 194 Q 112 190 124 134 T 212 72" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <circle cx="124" cy="134" r="4.5" fill="#dc2626"/>
  <line x1="46" y1="134" x2="124" y2="134" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="40" y="138" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">7</text>
  <g class="svg-anno">
    <text x="132" y="138" font-size="10.5" font-weight="700" fill="#dc2626">中和點（放熱最高溫）</text>
    <rect x="252" y="52" width="208" height="172" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="356" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">鉻酸根平衡移動判讀</text>
    <rect x="266" y="88" width="84" height="32" rx="5" fill="#fef08a" stroke="#ca8a04"/>
    <text x="308" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">CrO₄²⁻ (黃)</text>
    <rect x="364" y="88" width="84" height="32" rx="5" fill="#fed7aa" stroke="#ea580c"/>
    <text x="406" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Cr₂O₇²⁻ (橘)</text>
    <text x="264" y="146" font-size="11" fill="#dc2626">• 加酸 (H⁺ ↑) → 右移變橘紅</text>
    <text x="264" y="170" font-size="11" fill="#1d4ed8">• 加鹼 (H⁺ ↓) → 左移變黃色</text>
    <text x="264" y="196" font-size="10.5" font-weight="700" fill="#059669">平衡條件：R正 ＝ R逆 ≠ 0</text>
    <text x="264" y="214" font-size="10.5" fill="#475569">（注意：並非兩邊濃度相等）</text>
  </g>
</svg>`
                },
                {
                  heading: "有機化合物（烷醇酸酯）、皂化與聚合物",
                  content:
                    "含碳化合物多為有機物，但 CO、CO₂、碳酸鹽（如 CaCO₃）與氰化物例外屬無機物。四大必考有機物：(1) 烴類（僅含 C、H，如甲烷 CH₄ 天然氣、丙烷 C₃H₈ 桶裝液化石油氣）；(2) 醇類（含 −OH 原子團，中性非鹼性，如乙醇 C₂H₅OH 酒精）；(3) 有機酸（含 −COOH，弱酸，如乙酸 CH₃COOH 食醋）；(4) 酯類（含 −COO−，由「有機酸 ＋ 醇」在濃硫酸催化加熱下生成，具水果香味、密度小難溶於水浮於上層）。油脂與強鹼（NaOH）共熱產生「脂肪酸鈉（肥皂）＋ 甘油」稱皂化反應，加入飽和食鹽水使肥皂析出稱「鹽析」。聚合物依結構分鏈狀（熱塑性，可回收重塑，如 PE、PP、PVC）與網狀（熱固性，不可回收，如電木、輪胎橡膠）。",
                  formula: "酯化：有機酸 ＋ 醇 → 酯 ＋ 水　｜　皂化：油脂 ＋ NaOH → 肥皂 ＋ 甘油",
                  svgCaption: "有機化合物四大官能基與肥皂去污親水親油端圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="有機官能基與肥皂去污示意圖">
  <defs>
    <marker id="jhs8-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">有機化合物官能基分類與肥皂分子去污原理</text>
  <rect x="24" y="46" width="212" height="134" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="130" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">常見有機官能基辨識</text>
  <text x="36" y="94" font-size="11.5" fill="#334155">• 烷類：僅含 C, H（CH₄, C₃H₈）</text>
  <text x="36" y="118" font-size="11.5" fill="#1d4ed8">• 醇類：含 −OH（中性不解離）</text>
  <text x="36" y="142" font-size="11.5" fill="#dc2626">• 有機酸：含 −COOH（弱酸）</text>
  <text x="36" y="166" font-size="11.5" fill="#059669">• 酯類：含 −COO−（果香浮水上）</text>
  <rect x="252" y="46" width="204" height="134" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">肥皂分子結構與去污</text>
  <circle cx="354" cy="122" r="18" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>
  <text x="354" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">油污</text>
  <line x1="354" y1="88" x2="354" y2="104" stroke="#475569" stroke-width="2"/>
  <circle cx="354" cy="84" r="5" fill="#2563eb"/>
  <line x1="354" y1="140" x2="354" y2="156" stroke="#475569" stroke-width="2"/>
  <circle cx="354" cy="160" r="5" fill="#2563eb"/>
  <line x1="320" y1="122" x2="336" y2="122" stroke="#475569" stroke-width="2"/>
  <circle cx="316" cy="122" r="5" fill="#2563eb"/>
  <line x1="372" y1="122" x2="388" y2="122" stroke="#475569" stroke-width="2"/>
  <circle cx="392" cy="122" r="5" fill="#2563eb"/>
  <g class="svg-anno">
    <text x="404" y="96" font-size="10.5" font-weight="700" fill="#1d4ed8">藍頭：親水端</text>
    <text x="404" y="148" font-size="10.5" font-weight="700" fill="#475569">尾鏈：親油端</text>
    <rect x="24" y="194" width="432" height="44" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="213" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">聚合物：鏈狀（熱塑性，可回收）vs 網狀（熱固性，不可重塑）</text>
    <text x="240" y="231" text-anchor="middle" font-size="10.5" fill="#047857">鹽析原理：肥皂難溶於飽和食鹽水、密度小而浮於上層，方便分離</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中酸鹼對數定量 pH ＝ −log[H⁺] 與水離子積 Kw ＝ 10⁻¹⁴，以及勒沙特列壓力與溫度平衡移動。",
              quickCheck: "25°C 時 [H⁺][OH⁻] ＝ 10⁻¹⁴，pH 每差 1 代表 [H⁺] 差 10 倍；強酸稀釋無限倍時 pH 趨近 7，絕不會變鹼性！",
              keyPoints: [
                {
                  heading: "[超綱延伸] 酸鹼對數定義 pH ＝ −log[H⁺] 與水離子積 Kw",
                  content:
                    "25°C 下任何水溶液中氫離子與氫氧根離子莫耳濃度乘積恆為定值：[H⁺] · [OH⁻] ＝ 10⁻¹⁴（水的離子積 Kw）。高中化學正式定義 pH ＝ −log₁₀[H⁺] 與 pOH ＝ −log₁₀[OH⁻]，且在 25°C 時恆滿足 pH ＋ pOH ＝ 14。例如 [H⁺] ＝ 10⁻³ M 的強酸 pH ＝ 3；若加水稀釋 100 倍使 [H⁺] 降為 10⁻⁵ M，則 pH 上升 2 單位變成 5。切記：將酸液無限稀釋，因純水本身解離出 10⁻⁷ M 的 H⁺，pH 最多趨近於 7（如 6.99），絕不可能大於 7！",
                  formula: "pH ＝ −log[H⁺]　｜　[H⁺][OH⁻] ＝ 10⁻¹⁴ (25°C)　｜　pH ＋ pOH ＝ 14",
                  svgCaption: "[超綱延伸] pH 對數標尺與十倍稀釋變化規律",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="pH對數定義與稀釋規律">
  <defs>
    <marker id="jhs8-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] pH ＝ −log[H⁺] 與 25°C 水離子積 Kw</text>
  <rect x="30" y="46" width="420" height="44" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="240" y="73" text-anchor="middle" font-size="13.5" font-weight="700" fill="#312e81">[H⁺] ＝ 10⁻ⁿ M ⇔ pH ＝ n　｜　pH ＋ pOH ＝ 14</text>
  <rect x="30" y="106" width="200" height="128" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="130" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">強酸／強鹼稀釋規則</text>
  <text x="42" y="154" font-size="11.5" fill="#dc2626">• 強酸稀釋 10 倍：pH ＋ 1</text>
  <text x="42" y="178" font-size="11.5" fill="#1d4ed8">• 強鹼稀釋 10 倍：pH − 1</text>
  <text x="42" y="202" font-size="11.5" font-weight="700" fill="#059669">• 無限稀釋皆趨近 pH ＝ 7</text>
  <text x="42" y="224" font-size="10.5" fill="#475569">（絕不可跨越中性線 7）</text>
  <g class="svg-anno">
    <rect x="248" y="106" width="202" height="128" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="349" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">計算範例（0.01 M NaOH）</text>
    <text x="260" y="154" font-size="11.5" fill="#78350f">1. [OH⁻] ＝ 0.01 ＝ 10⁻² M</text>
    <text x="260" y="178" font-size="11.5" fill="#78350f">2. pOH ＝ −log(10⁻²) ＝ 2</text>
    <text x="260" y="202" font-size="11.5" font-weight="700" fill="#b45309">3. pH ＝ 14 − 2 ＝ 12</text>
    <text x="260" y="224" font-size="10.5" fill="#92400e">（[H⁺] ＝ 10⁻¹² M）</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 勒沙特列原理：溫度與壓力對氣體平衡影響",
                  content:
                    "勒沙特列原理指出：當處於平衡的可逆系統受到外界條件（濃度、溫度、壓力）干擾時，平衡會朝「抵銷該干擾」的方向移動，直到建立新平衡。例如二氧化氮二聚反應：2NO₂ (紅棕色) ⇌ N₂O₄ (無色) ＋ 熱（放熱反應）。(1) 溫度效應：加熱（升溫）促使平衡朝「吸熱方向（左移）」移動，紅棕色加深；降溫則朝「放熱方向（右移）」移動，顏色變淡。(2) 壓力效應：縮小容器體積（增壓）時，平衡朝「氣體係數總和較少（2 → 1，右移）」方向移動以減緩壓力上升。",
                  formula: "升溫 → 吸熱方向　｜　增壓 → 氣體係數和較少方向　｜　催化劑 → 不影響平衡移動",
                  svgCaption: "[超綱延伸] NO₂／N₂O₄ 溫度與壓力平衡移動對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勒沙特列原理平衡移動圖">
  <defs>
    <marker id="jhs8-u5-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs8-u5-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 勒沙特列原理：2NO₂ (紅棕) ⇌ N₂O₄ (無色) ＋ 熱</text>
  <rect x="30" y="54" width="144" height="62" rx="8" fill="#fecaca" stroke="#b91c1c" stroke-width="1.6"/>
  <text x="102" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#7f1d1d">2 NO₂（紅棕色）</text>
  <text x="102" y="102" text-anchor="middle" font-size="11" fill="#991b1b">氣體係數和 ＝ 2</text>
  <rect x="306" y="54" width="144" height="62" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/>
  <text x="378" y="80" text-anchor="middle" font-size="12.5" font-weight="700" fill="#334155">N₂O₄（無色）＋熱</text>
  <text x="378" y="102" text-anchor="middle" font-size="11" fill="#475569">氣體係數和 ＝ 1</text>
  <line x1="184" y1="74" x2="296" y2="74" stroke="#2563eb" stroke-width="2" marker-end="url(#jhs8-u5-m8)"/>
  <line x1="296" y1="98" x2="184" y2="98" stroke="#dc2626" stroke-width="2" marker-end="url(#jhs8-u5-m7)"/>
  <text x="240" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">降溫 / 增壓（右移變淡）</text>
  <text x="240" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">升溫 / 減壓（左移變深）</text>
  <g class="svg-anno">
    <rect x="30" y="138" width="420" height="98" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="240" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">三大干擾口訣速查</text>
    <text x="44" y="184" font-size="11.5" fill="#dc2626">1. 溫度：升溫往「吸熱」移動，降溫往「放熱」移動</text>
    <text x="44" y="206" font-size="11.5" fill="#1d4ed8">2. 壓力：壓縮增壓往「氣體總係數較少」移動</text>
    <text x="44" y="228" font-size="11.5" font-weight="700" fill="#059669">3. 催化劑：同時等倍加快正逆速率，絕不改變平衡位置！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "電解質、酸鹼與滴定常見陷阱",
              subtitle: "破除酒精誤當鹼、純酸稀釋與催化劑誤區",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["酒精 (C₂H₅OH) 酸鹼性", "看到化學式尾端有 OH 就誤以為是鹼性電解質", "酒精溶於水不會解離出 OH⁻，屬「中性非電解質」"],
                ["食鹽晶體導電性", "誤以為食鹽是電解質，所以食鹽固體也能導電", "固態離子被束縛無法移動不導電，必須「溶於水」或「熔融」才導電"],
                ["催化劑與產量", "誤以為雙氧水加愈多 MnO₂，產生的氧氣總量愈多", "催化劑只加快反應速率，氧氣總量完全取決於反應物 H₂O₂ 的量"]
              ],
              tip: "酸鹼中和溫度變化：滴定過程中溫度不斷上升，在「恰好完全中和點」溫度達最高點，之後繼續滴加常溫液體溫度反而下降。"
            },
            {
              title: "有機化合物與聚合物分類易錯",
              subtitle: "區分無機碳化物、酯化反應條件與熱塑熱固性",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["含碳就是有機物？", "把 CO₂、小蘇打 (NaHCO₃)、大理石 (CaCO₃) 當有機物", "CO、CO₂、碳酸鹽類與氰化物雖含碳，但性質與無機物相似，屬無機物"],
                ["酯化反應性質", "誤以為酯類易溶於水且密度比水大", "酯類難溶於水且密度小於水，浮在水面上層並具水果香氣"],
                ["飽和食鹽水鹽析", "誤以為鹽析是讓肥皂溶解在食鹽水中", "肥皂難溶於飽和食鹽水，加入食鹽水是為了讓肥皂「析出浮於上層」"]
              ],
              tip: "記憶四大聚合物生活實例：寶特瓶 (PET)、塑膠袋 (PE)、水管 (PVC) 屬鏈狀熱塑性可回收；輪胎、電木開關、美耐皿屬網狀熱固性。"
            }
          ],
          questions: [
            {
              id: "jh8-2-u2-q1",
              unitId: "jh8-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "電解質解離與電中性",
              stem: "將氯化鎂（MgCl₂）溶於水中完全解離為鎂離子（Mg²⁺）與氯離子（Cl⁻）。關於此水溶液的敘述，下列何者正確？",
              options: [
                { label: "A", text: "溶液中 Mg²⁺ 與 Cl⁻ 的個數比為 1：1" },
                { label: "B", text: "溶液中 Mg²⁺ 與 Cl⁻ 的個數比為 1：2，且整體呈電中性" },
                { label: "C", text: "溶液因氯離子較多，整體帶有負電" },
                { label: "D", text: "通電時 Mg²⁺ 會移向電源正極" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "MgCl₂ 解離方程式：MgCl₂ → Mg²⁺ ＋ 2Cl⁻，故 Mg²⁺ 與 Cl⁻ 個數比為 1：2。",
                  "正電荷總數 ＝ 1 × (＋2) ＝ ＋2，負電荷總數 ＝ 2 × (−1) ＝ −2，正負電量相等，整體必呈電中性。",
                  "通電時帶正電的 Mg²⁺ 會移向電源負極。"
                ],
                conceptBasis: "電解質水溶液必遵守電荷守恆（電中性），陽離子個數不一定等於陰離子個數。",
                formula: "MgCl₂ → Mg²⁺ ＋ 2Cl⁻",
                optionAnalysis: {
                  A: "錯誤：每個 MgCl₂ 解離出 1 個 Mg²⁺ 與 2 個 Cl⁻，個數比為 1：2。",
                  B: "正確：離子個數比 1：2，總正電荷等於總負電荷，呈電中性。",
                  C: "錯誤：電解質水溶液整體必為電中性。",
                  D: "錯誤：異性電相吸，帶正電的 Mg²⁺ 移向負極。"
                }
              }
            },
            {
              id: "jh8-2-u2-q2",
              unitId: "jh8-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "反應速率與催化劑特性",
              stem: "小智取兩杯濃度與體積完全相同的雙氧水（H₂O₂），甲杯不加催化劑、乙杯加入 1 g 二氧化錳（MnO₂）。若兩杯皆反應至完全不再冒泡為止，關於反應速率與最終產生氧氣總量的比較，何者正確？",
              options: [
                { label: "A", text: "反應速率：乙 ＞ 甲；氧氣總量：乙 ＞ 甲" },
                { label: "B", text: "反應速率：乙 ＞ 甲；氧氣總量：甲 ＝ 乙" },
                { label: "C", text: "反應速率：甲 ＝ 乙；氧氣總量：乙 ＞ 甲" },
                { label: "D", text: "反應速率：甲 ＞ 乙；氧氣總量：甲 ＝ 乙" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "二氧化錳（MnO₂）為催化劑，能大幅加快雙氧水分解速率，故反應速率乙 ＞ 甲。",
                  "催化劑不會改變反應物 H₂O₂ 的總量，故完全反應後兩杯產生的氧氣總量相等（甲 ＝ 乙）。"
                ],
                conceptBasis: "催化劑僅加速反應，不增加最終生成物總產量。",
                formula: "2H₂O₂ —(MnO₂)→ 2H₂O ＋ O₂↑",
                optionAnalysis: {
                  A: "錯誤：催化劑不能增加最終氧氣總量。",
                  B: "正確：乙杯反應較快，但兩杯 H₂O₂ 相同故最終氧氣總量相等。",
                  C: "錯誤：速率與總量敘述皆反了。",
                  D: "錯誤：加入催化劑會使速率變快而非變慢。"
                }
              }
            },
            {
              id: "jh8-2-u2-q3",
              unitId: "jh8-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "可逆反應平衡顏色判別",
              stem: "已知鉻酸鉀水溶液的可逆反應為 2CrO₄²⁻（黃色）＋ 2H⁺ ⇌ Cr₂O₇²⁻（橘紅色）＋ H₂O。若原本已達平衡的橘紅色溶液中，滴入數滴濃氫氧化鈉（NaOH）水溶液，溶液顏色將如何變化？",
              options: [
                { label: "A", text: "平衡向左移動，溶液逐漸變為黃色" },
                { label: "B", text: "平衡向右移動，溶液橘紅色更深" },
                { label: "C", text: "平衡不移動，顏色維持不變" },
                { label: "D", text: "產生大量紅棕色氣體逸出" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "加入 NaOH 會提供 OH⁻，與溶液中的 H⁺ 中和生成水，導致 [H⁺] 濃度下降。",
                  "為補充減少的 H⁺，反應平衡向左（逆反應方向）移動。",
                  "向左移動使黃色的 CrO₄²⁻ 增加、橘紅色的 Cr₂O₇²⁻ 減少，溶液逐漸變黃。"
                ],
                conceptBasis: "加鹼中和消耗 H⁺，促使鉻酸根可逆平衡左移轉黃。",
                formula: "OH⁻ 消耗 H⁺ ⇒ 平衡左移生成黃色 CrO₄²⁻",
                optionAnalysis: {
                  A: "正確：加鹼降低 H⁺，平衡左移變黃色。",
                  B: "錯誤：加入酸（增加 H⁺）才會向右移變橘紅。",
                  C: "錯誤：改變反應物濃度會破壞原平衡使其移動。",
                  D: "錯誤：此離子平衡反應不產生氣體。"
                }
              }
            },
            {
              id: "jh8-2-u2-q4",
              unitId: "jh8-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "酯化反應與有機物性質",
              stem: "實驗室將乙酸（CH₃COOH）與乙醇（C₂H₅OH）混合，並加入數滴濃硫酸隔水加熱，一段時間後聞到淡淡水果香氣。關於此反應的敘述，何者正確？",
              options: [
                { label: "A", text: "濃硫酸在此反應中作為反應物，與醇類直接結合" },
                { label: "B", text: "生成的乙酸乙酯難溶於水且密度小於水，浮於水面上層" },
                { label: "C", text: "此反應屬於皂化反應，加入飽和食鹽水可產生肥皂" },
                { label: "D", text: "反應物乙醇含有 −OH 原子團，故水溶液呈強鹼性" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "乙酸 ＋ 乙醇 → 乙酸乙酯 ＋ 水，稱為「酯化反應」。",
                  "濃硫酸作為催化劑與脫水劑（加速反應並吸收水分促進正反應）。",
                  "生成的乙酸乙酯具果香味，難溶於水且密度比水小，會浮在水面上層。"
                ],
                conceptBasis: "酯化反應為有機酸與醇在濃硫酸催化下生成酯與水。",
                formula: "CH₃COOH ＋ C₂H₅OH → CH₃COOC₂H₅ ＋ H₂O",
                optionAnalysis: {
                  A: "錯誤：濃硫酸是催化劑與脫水劑，非反應物。",
                  B: "正確：乙酸乙酯難溶於水且密度小於水，浮於上層。",
                  C: "錯誤：此為酯化反應，非皂化反應（皂化為油脂＋強鹼）。",
                  D: "錯誤：乙醇為非電解質，水溶液呈中性。"
                }
              }
            },
            {
              id: "jh8-2-u2-q5",
              unitId: "jh8-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・pH 對數定義與強酸稀釋 [超綱延伸]",
              stem: "[超綱延伸] 在 25°C 下，取 10 mL 濃度為 0.1 M 的強酸鹽酸（HCl）溶液，加水稀釋至總體積為 1000 mL。利用高中公式 pH ＝ −log[H⁺]，請問稀釋前後溶液的 pH 值變化為何？",
              options: [
                { label: "A", text: "由 pH ＝ 1 變為 pH ＝ 3" },
                { label: "B", text: "由 pH ＝ 1 變為 pH ＝ 2" },
                { label: "C", text: "由 pH ＝ 2 變為 pH ＝ 4" },
                { label: "D", text: "由 pH ＝ 1 變為 pH ＝ 10" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "稀釋前：0.1 M ＝ 10⁻¹ M ⇒ pH ＝ −log(10⁻¹) ＝ 1。",
                  "由 10 mL 稀釋至 1000 mL，體積變為 100 倍（10² 倍），故 [H⁺] 變為 10⁻¹ ÷ 100 ＝ 10⁻³ M。",
                  "稀釋後：pH ＝ −log(10⁻³) ＝ 3（強酸稀釋 100 倍，pH 上升 2 單位）。"
                ],
                conceptBasis: "[超綱延伸] 強酸稀釋 10ᵏ 倍時，[H⁺] 降為 10⁻ᵏ 倍，pH 上升 k 單位（不超過 7）。",
                formula: "pH₁ ＝ 1 → 稀釋 100 倍 → pH₂ ＝ 3",
                optionAnalysis: {
                  A: "正確：0.1 M → 0.001 M，pH 由 1 升為 3。",
                  B: "錯誤：只稀釋 10 倍才會由 1 變為 2。",
                  C: "錯誤：初始濃度 0.1 M 對應 pH ＝ 1，非 2。",
                  D: "錯誤：強酸加水稀釋絕不可能變成 pH ＝ 10 的鹼性。"
                }
              }
            },
            {
              id: "jh8-2-u2-q6",
              unitId: "jh8-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・勒沙特列壓力與溫度平衡 [超綱延伸]",
              stem: "[超綱延伸] 密閉針筒內裝有達平衡的紅棕色氣體系統：2NO₂（紅棕色）⇌ N₂O₄（無色）＋ 熱。若將針筒置入冰水浴中降溫，同時將活塞向內壓縮使體積減半，依據勒沙特列原理，兩種操作對平衡移動的共同結果為何？",
              options: [
                { label: "A", text: "皆促使平衡向右移動，紅棕色明顯變淡" },
                { label: "B", text: "皆促使平衡向左移動，紅棕色明顯加深" },
                { label: "C", text: "降溫右移但壓縮左移，兩者互相抵銷" },
                { label: "D", text: "兩者皆不影響平衡位置" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "正反應為放熱反應，置入冰水浴「降溫」會促使平衡朝放熱方向（向右）移動。",
                  "壓縮體積「增壓」會促使平衡朝氣體係數總和較少的方向移動（左邊 2 mol 氣體 → 右邊 1 mol 氣體，亦向右移動）。",
                  "兩操作同向促進平衡右移，消耗紅棕色 NO₂ 並生成無色 N₂O₄，故顏色明顯變淡。"
                ],
                conceptBasis: "[超綱延伸] 降溫利於放熱方向；增壓利於氣體莫耳數減少方向。",
                formula: "降溫 → 右移；增壓 (2→1) → 右移",
                optionAnalysis: {
                  A: "正確：降溫與增壓皆推動平衡向右，生成無色 N₂O₄ 使顏色變淡。",
                  B: "錯誤：升溫與減壓才會使平衡向左移動。",
                  C: "錯誤：壓縮增壓是往氣體係數少的一方（右移），非左移。",
                  D: "錯誤：溫度與壓力改變均會影響此氣體平衡。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: jh8-2-u3 (Ch6) ==================== */
        {
          id: "jh8-2-u3",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中理化",
          track: "部定必修",
          code: "Ch6",
          title: "力、壓力與浮力",
          subtitle: "虎克定律力平衡、摩擦力、液壓 P＝h·d 大氣壓與阿基米德浮力",
          examTags: ["虎克定律", "二力平衡", "靜摩擦與動摩擦", "液體壓力 P＝h·d", "托里切利大氣壓", "阿基米德浮力"],
          summary:
            "本單元建立古典靜力學與流體力學的完整框架：認識力的三要素、彈簧虎克定律 F ＝ k·Δx 與力平衡條件；剖析最大靜摩擦力與動摩擦力的變化曲線；掌握固體壓力 P ＝ F/A、液體壓力 P ＝ h·d、連通管與托里切利大氣壓；最終精熟阿基米德浮力原理（浮體 B ＝ W、沉體 B ＝ V物·d液），並銜接高中帕斯卡液壓機與摩擦係數定量分析。",
          seniorBridge: {
            title: "高中銜接：力向量合成、靜動摩擦係數與流體靜力學帕斯卡原理",
            desc: "八下力平衡、摩擦力與液壓浮力，是高中物理牛頓力學受力分析（自由體圖 FBD）與流體力學定量推導的核心基石。",
            href: "../../physics/index.html"
          },
          lessons: {
            basic: {
              focus: "掌握彈簧虎克定律 F ＝ k·Δx、二力平衡條件，以及最大靜摩擦力與動摩擦力的圖形判讀。",
              quickCheck: "靜止物體所受靜摩擦力恆「等於外推力」（與正向力無關）；唯有「最大靜摩擦力」與「動摩擦力」才與正向力成正比。",
              keyPoints: [
                {
                  heading: "虎克定律與力的平衡條件",
                  content:
                    "力具有大小、方向與作用點三要素，分為接觸力（摩擦力、彈力、浮力）與超距力（重力、磁力、靜電力）。在彈性限度內，彈簧的「伸長量 Δx ＝ L − L₀」與所受外力 F 成正比（虎克定律：F ＝ k · Δx），特別注意是「伸長量」而非「全長 L」成正比！當物體同時受兩力作用而維持靜止或等速直線運動時稱「二力平衡」，必滿足四大條件：大小相等、方向相反、作用於同一直線、且作用於「同一物體」。",
                  formula: "F ＝ k · (L − L₀)　｜　合力 ΣF ＝ 0 ⇔ 靜止或等速直線運動",
                  svgCaption: "彈簧全長 L 對應外力 F 之虎克定律線性圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虎克定律外力與彈簧長度關係圖">
  <defs>
    <marker id="jhs8-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">虎克定律：外力 F 與彈簧全長 L 關係圖（彈性限度內）</text>
  <line x1="56" y1="214" x2="262" y2="214" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u6-m1)"/>
  <line x1="56" y1="214" x2="56" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u6-m1)"/>
  <text x="160" y="234" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">外力 F (gw)</text>
  <text x="50" y="46" text-anchor="end" font-size="11" font-weight="700" fill="#334155">L (cm)</text>
  <line x1="56" y1="168" x2="210" y2="82" stroke="#2563eb" stroke-width="2.4"/>
  <path d="M 210 82 Q 232 68 242 52" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
  <circle cx="56" cy="168" r="4" fill="#059669"/>
  <circle cx="210" cy="82" r="4" fill="#dc2626"/>
  <g class="svg-anno">
    <text x="48" y="172" text-anchor="end" font-size="11" font-weight="700" fill="#059669">L₀</text>
    <text x="218" y="88" font-size="10.5" font-weight="700" fill="#dc2626">彈性限度</text>
    <text x="134" y="144" font-size="11" font-weight="700" fill="#1d4ed8">線性區 ΔL ∝ F</text>
  </g>
  <rect x="292" y="60" width="170" height="158" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="377" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">讀圖防錯關鍵</text>
  <text x="304" y="110" font-size="11" fill="#059669">• 縱軸截距 L₀ ＝ 彈簧原長</text>
  <text x="304" y="134" font-size="11" fill="#1d4ed8">• 伸長量 ΔL ＝ L − L₀</text>
  <text x="304" y="158" font-size="11" fill="#dc2626">• 超過彈性限度不可用</text>
  <text x="304" y="186" font-size="11" font-weight="700" fill="#334155">雙邊各拉 10 gw：</text>
  <text x="304" y="206" font-size="11" font-weight="700" fill="#b45309">彈簧讀數仍為 10 gw！</text>
</svg>`
                },
                {
                  heading: "摩擦力三大階段：靜摩擦、最大靜摩擦與動摩擦",
                  content:
                    "摩擦力永遠阻礙物體相對運動或運動趨勢。當以水平外力 F 推置於桌面的木塊時：(1) 木塊靜止階段：靜摩擦力 f靜 隨外力增加而線性增大，且恆「f靜 ＝ F外」（合力為 0）；(2) 剛要滑動瞬間：摩擦力達最大值稱「最大靜摩擦力 fₛ,max」，其大小與「正向力（垂直壓在接觸面的力）」成正比，且與接觸面粗糙度有關，但與「接觸面積大小無關」；(3) 開始滑動後：摩擦力驟降並維持定值稱「動摩擦力 fₖ」，略小於最大靜摩擦力（fₖ ＜ fₛ,max），且與滑動快慢無關。",
                  formula: "靜止：f靜 ＝ F外　｜　滑動：fₖ ＝ 定值 ＜ fₛ,max　｜　摩擦力與接觸面積無關",
                  svgCaption: "摩擦力隨水平外力變化之標準折線圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="摩擦力與水平外力關係曲線">
  <defs>
    <marker id="jhs8-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">摩擦力 f 與水平外推力 F 關係曲線</text>
  <line x1="56" y1="214" x2="278" y2="214" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u6-m2)"/>
  <line x1="56" y1="214" x2="56" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#jhs8-u6-m2)"/>
  <text x="282" y="218" font-size="11" font-weight="700" fill="#334155">外力 F</text>
  <text x="48" y="46" text-anchor="end" font-size="11" font-weight="700" fill="#334155">摩擦力 f</text>
  <polyline points="56,214 156,96 156,126 260,126" fill="none" stroke="#dc2626" stroke-width="2.6"/>
  <circle cx="156" cy="96" r="4.5" fill="#dc2626"/>
  <line x1="156" y1="96" x2="156" y2="214" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
  <g class="svg-anno">
    <text x="156" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">最大靜摩擦 fₛ,max</text>
    <text x="104" y="176" font-size="11" font-weight="700" fill="#1d4ed8">靜止區 (f＝F)</text>
    <text x="210" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">動摩擦 fₖ（定值）</text>
  </g>
  <rect x="300" y="58" width="162" height="162" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="381" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">摩擦力必考重點</text>
  <text x="312" y="108" font-size="11" fill="#334155">1. 靜止時：推多少抗多少</text>
  <text x="312" y="132" font-size="11" fill="#dc2626">2. fₛ,max 與正向力成正比</text>
  <text x="312" y="156" font-size="11" fill="#059669">3. 滑動後 fₖ 為定值</text>
  <text x="312" y="182" font-size="11" font-weight="700" fill="#1d4ed8">4. 與接觸面積大小無關</text>
  <text x="312" y="206" font-size="10.5" fill="#475569">（例：木塊平放側放相同）</text>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練液體壓力 P ＝ h·d、托里切利大氣壓，以及阿基米德浮體與沉體浮力核心公式切換。",
              quickCheck: "液壓只看「液面下垂直深度 h × 液體密度 d」（與容器形狀無關）；浮體先用「B ＝ 物重 W」，沉體先用「B ＝ V物 × d液」。",
              keyPoints: [
                {
                  heading: "固體壓力、液體壓力 P ＝ h·d 與大氣壓力",
                  content:
                    "壓力定義為單位面積所受正向作用力：P ＝ F / A（常用單位 gw/cm²）。靜止液體內部的壓力 P ＝ h · d（h 為該點至「自由液面的垂直深度」，d 為液體密度），同種連通液體在「同一水平面」上壓力必相等，且與容器形狀、底面積或液體總量無關。托里切利實驗測得海平面 1 標準大氣壓（1 atm）能支撐 76 cm 高的水銀柱：1 atm ＝ 76 cmHg ＝ 76 × 13.6 ＝ 1033.6 gw/cm² ＝ 1013 hPa（百帕），約等於 10.3 公尺高水柱所產生的壓力；管徑粗細與傾斜角度均不改變水銀柱「垂直高度」。",
                  formula: "P固 ＝ F / A　｜　P液 ＝ h · d　｜　1 atm ＝ 76 cmHg ＝ 1033.6 gw/cm²",
                  svgCaption: "托里切利水銀氣壓計與液壓深度決定性圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="托里切利大氣壓與液壓圖">
  <defs>
    <marker id="jhs8-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jhs8-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">托里切利大氣壓力實驗（垂直高度 h 恆為 76 cm）</text>
  <rect x="34" y="180" width="188" height="44" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
  <rect x="74" y="54" width="20" height="148" fill="#ffffff" stroke="#334155" stroke-width="1.6"/>
  <rect x="75" y="84" width="18" height="118" fill="#94a3b8"/>
  <line x1="128" y1="196" x2="190" y2="66" stroke="#334155" stroke-width="14" stroke-linecap="round"/>
  <line x1="128" y1="196" x2="190" y2="66" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>
  <line x1="128" y1="196" x2="181" y2="84" stroke="#94a3b8" stroke-width="10"/>
  <line x1="56" y1="84" x2="210" y2="84" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
  <line x1="54" y1="86" x2="54" y2="178" stroke="#dc2626" stroke-width="1.6" marker-end="url(#jhs8-u6-m4)"/>
  <line x1="48" y1="154" x2="48" y2="176" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jhs8-u6-m3)"/>
  <g class="svg-anno">
    <text x="46" y="134" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">76cm</text>
    <text x="84" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">真空</text>
    <text x="150" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">水銀槽（Hg）</text>
    <rect x="242" y="54" width="218" height="170" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="351" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">托里切利核心考點</text>
    <text x="254" y="106" font-size="11" fill="#1d4ed8">• 傾斜玻璃管：液柱變長，</text>
    <text x="266" y="124" font-size="11" font-weight="700" fill="#dc2626">但「垂直高度 h 仍 76 cm」</text>
    <text x="254" y="148" font-size="11" fill="#334155">• 換粗細玻璃管：h 不變</text>
    <text x="254" y="172" font-size="11" fill="#059669">• 帶上高山：氣壓↓ ⇒ h ＜ 76</text>
    <text x="254" y="196" font-size="11" fill="#b45309">• 管頂混入空氣：h 讀數偏小</text>
  </g>
</svg>`
                },
                {
                  heading: "阿基米德浮力原理：浮體與沉體雙軌解題法",
                  content:
                    "阿基米德原理指出：物體在流體中所受向上的「浮力 B」，等於其所排開的流體重量：B ＝ V液面下 · d液 ＝ W空氣 − W液中（彈簧秤減輕量）。會考解題必分兩大類型：(1) 浮體（D物 ＜ D液，浮於液面）：因靜止力平衡，浮力必直接等於物重「B ＝ W物」，且沒入液面下的體積比例為 V下 / V總 ＝ D物 / D液（例如冰塊 D＝0.9 浮於淡水，恰有 9/10 沒入水中）；(2) 沉體（D物 ＞ D液，完全沉底）：完全沒入故 V下 ＝ V物，浮力必用「B ＝ V物 · d液」計算，且 B ＜ W物（容器底部提供向上正向力 N ＝ W物 − B）。",
                  formula: "通式：B ＝ V下 · d液 ＝ W空 − W液　｜　浮體：B ＝ W物　｜　沉體：B ＝ V物 · d液",
                  svgCaption: "浮體與沉體受力平衡與浮力公式對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="浮體與沉體浮力受力分析圖">
  <defs>
    <marker id="jhs8-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
    <marker id="jhs8-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">阿基米德浮力雙軌判定：浮體 vs 沉體</text>
  <rect x="28" y="48" width="200" height="186" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="128" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">浮體（D物 ＜ D液）</text>
  <rect x="44" y="114" width="168" height="72" fill="#e0f2fe"/>
  <line x1="44" y1="114" x2="212" y2="114" stroke="#0284c7" stroke-width="1.6"/>
  <rect x="98" y="96" width="60" height="44" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <line x1="128" y1="96" x2="128" y2="76" stroke="#059669" stroke-width="2" marker-end="url(#jhs8-u6-m5)"/>
  <line x1="128" y1="140" x2="128" y2="164" stroke="#dc2626" stroke-width="2" marker-end="url(#jhs8-u6-m6)"/>
  <g class="svg-anno">
    <text x="148" y="88" font-size="11" font-weight="700" fill="#059669">B ＝ W</text>
    <text x="148" y="160" font-size="11" font-weight="700" fill="#dc2626">W物</text>
    <text x="128" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">B ＝ W物（看質量！）</text>
    <text x="128" y="224" text-anchor="middle" font-size="10.5" fill="#475569">沒入比例 ＝ D物 / D液</text>
  </g>
  <rect x="252" y="48" width="200" height="186" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="352" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">沉體（D物 ＞ D液）</text>
  <rect x="268" y="114" width="168" height="72" fill="#e0f2fe"/>
  <line x1="268" y1="114" x2="436" y2="114" stroke="#0284c7" stroke-width="1.6"/>
  <rect x="322" y="142" width="60" height="44" rx="4" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
  <line x1="352" y1="142" x2="352" y2="118" stroke="#059669" stroke-width="2" marker-end="url(#jhs8-u6-m5)"/>
  <line x1="352" y1="164" x2="352" y2="184" stroke="#dc2626" stroke-width="2" marker-end="url(#jhs8-u6-m6)"/>
  <g class="svg-anno">
    <text x="372" y="130" font-size="11" font-weight="700" fill="#059669">B ＜ W</text>
    <text x="352" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">B ＝ V物·d液（看體積！）</text>
    <text x="352" y="224" text-anchor="middle" font-size="10.5" fill="#475569">底面正向力 N ＝ W − B</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "銜接高中帕斯卡原理液壓機力放大（F₁/A₁ ＝ F₂/A₂）、U 形管雙液體壓強平衡與靜動摩擦係數。",
              quickCheck: "帕斯卡液壓機省力但不省功（F₁d₁ ＝ F₂d₂）；U 形連通管不相溶兩液體平衡時，最低分界水平面左右壓力相等：h₁d₁ ＝ h₂d₂。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 帕斯卡液壓機與 U 形管雙液體壓力平衡",
                  content:
                    "密閉靜止液體中任一點所受外加壓力，會毫無損耗地傳遞到液體各處，稱為「帕斯卡原理」。液壓千斤頂即利用小活塞面積 A₁ 與大活塞面積 A₂ 達成力的放大：P ＝ F₁ / A₁ ＝ F₂ / A₂ ⇒ F₂ ＝ F₁ · (A₂ / A₁)（由體積守恆 A₁d₁ ＝ A₂d₂，大活塞上升距離縮短，完全遵守能量守恆）。此外，在 U 形管內裝入兩種互不相溶的液體（如水與油），取「同一連續液體的最低水平分界面」列左右壓力相等：h₁ · d₁ ＝ h₂ · d₂，即可精確求得未知液體密度或液面高度差。",
                  formula: "F₁ / A₁ ＝ F₂ / A₂　｜　U 形管分界面平衡：h₁ · d₁ ＝ h₂ · d₂",
                  svgCaption: "[超綱延伸] 帕斯卡液壓機與 U 形管雙液體平衡圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="帕斯卡液壓機與U形管液壓平衡">
  <defs>
    <marker id="jhs8-u6-m7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jhs8-u6-m8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 帕斯卡原理液壓機與 U 形管雙液體平衡</text>
  <path d="M 46 96 L 46 210 L 216 210 L 216 114 L 146 114 L 146 176 L 80 176 L 80 96 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
  <rect x="46" y="88" width="34" height="10" fill="#475569"/>
  <rect x="146" y="106" width="70" height="10" fill="#475569"/>
  <line x1="63" y1="54" x2="63" y2="84" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jhs8-u6-m7)"/>
  <line x1="181" y1="104" x2="181" y2="68" stroke="#059669" stroke-width="2.6" marker-end="url(#jhs8-u6-m8)"/>
  <text x="63" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">F₁ (小力)</text>
  <text x="181" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">F₂ (大力)</text>
  <text x="63" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">A₁</text>
  <text x="181" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">A₂</text>
  <g class="svg-anno">
    <rect x="244" y="54" width="214" height="168" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="351" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">流體靜力學雙核心</text>
    <text x="256" y="106" font-size="11.5" font-weight="700" fill="#1d4ed8">1. 帕斯卡液壓機：</text>
    <text x="264" y="128" font-size="11" fill="#334155">F₁ / A₁ ＝ F₂ / A₂</text>
    <text x="264" y="148" font-size="10.5" fill="#059669">省力 (A₂/A₁) 倍，費時不省功</text>
    <text x="256" y="176" font-size="11.5" font-weight="700" fill="#b45309">2. U 形管雙液體平衡：</text>
    <text x="264" y="198" font-size="11" fill="#334155">同液體分界水平面 h₁d₁ ＝ h₂d₂</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 靜／動摩擦係數（fₛ,max ＝ μₛN）與冰塊熔化液面變化",
                  content:
                    "高中物理將摩擦力定量化為「最大靜摩擦力 fₛ,max ＝ μₛ · N」與「動摩擦力 fₖ ＝ μₖ · N」，其中 μₛ（靜摩擦係數）恆大於 μₖ（動摩擦係數），N 為接觸面正向力。另一道經典拔尖浮力題是「冰塊在液體中完全熔化後的液面升降」：(1) 純冰塊浮在純水中（d水 ＝ 1.0）：冰排開水的體積恰等於冰熔化成水的體積，故液面「不變」；(2) 冰塊浮在濃食鹽水中（d鹽水 ＞ 1.0）：熔化後純水體積大於原本排開的濃鹽水體積，故液面「上升」；(3) 冰塊內包著一顆小鐵釘浮在水中：熔化後鐵釘沉底排開水量變小，故液面「下降」。",
                  formula: "fₛ,max ＝ μₛ · N　｜　fₖ ＝ μₖ · N　｜　冰融於淡水：不變；鹽水：上升；包石頭：下降",
                  svgCaption: "[超綱延伸] 冰塊熔化於三種情境之液面升降口訣圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冰塊熔化液面升降三種情境對照">
  <defs>
    <marker id="jhs8-u6-m9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 浮冰完全熔化後液面高度變化三情境</text>
  <rect x="24" y="48" width="136" height="148" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="92" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">純冰浮於純水</text>
  <rect x="52" y="96" width="80" height="54" fill="#bae6fd" stroke="#0284c7"/>
  <rect x="74" y="88" width="36" height="26" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="92" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">液面：不變</text>
  <rect x="172" y="48" width="136" height="148" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">純冰浮於鹽水</text>
  <rect x="200" y="96" width="80" height="54" fill="#a7f3d0" stroke="#059669"/>
  <rect x="222" y="86" width="36" height="24" fill="#ffffff" stroke="#10b981" stroke-width="1.5"/>
  <text x="240" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">液面：上升 ↑</text>
  <rect x="320" y="48" width="136" height="148" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="388" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">含鐵釘冰浮於水</text>
  <rect x="348" y="96" width="80" height="54" fill="#bae6fd" stroke="#0284c7"/>
  <rect x="370" y="90" width="36" height="28" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5"/>
  <circle cx="388" cy="106" r="5" fill="#475569"/>
  <text x="388" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">液面：下降 ↓</text>
  <g class="svg-anno">
    <rect x="24" y="206" width="432" height="34" rx="6" fill="#fffbeb" stroke="#d97706"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">核心原理：比較「熔化前總浮力排開液體積 V前」與「熔化後水體積＋沉體體積 V後」</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "摩擦力與彈簧測量常見迷思",
              subtitle: "破除靜摩擦力公式誤用與兩端拉彈簧秤讀數陷阱",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["靜止木塊摩擦力", "重 500 gw 木塊最大靜摩擦 100 gw，用 30 gw 推誤以為摩擦力 100 gw", "30 gw ＜ 100 gw 推不動，靜止時靜摩擦力恆等於外力 ＝ 30 gw"],
                ["彈簧秤兩端對拉", "彈簧秤左右兩端各掛 100 gw 砝碼，誤以為讀數是 200 gw 或 0 gw", "左端 100 gw 相當於牆壁反作用力，彈簧張力與讀數仍為 100 gw"],
                ["增大接觸面積", "把磚塊從側放改為平放，誤以為摩擦力變大", "正向力（物重）與粗糙度不變時，摩擦力與接觸面積大小完全無關"]
              ],
              tip: "算摩擦力先問一句：「它動了沒？」沒動就「推多少＝摩擦多少」；動了就是「定值動摩擦力」。"
            },
            {
              title: "浮力與液體壓力四大高頻陷阱",
              subtitle: "區分浮體沉體公式與水底深度影響",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["沉體愈深浮力愈大？", "誤以為潛水艇完全沒入後愈潛愈深，浮力會一直變大", "完全沒入後排開水體積 V下 不再改變，故「水壓變大，但浮力不變」"],
                ["船由淡水駛入海水", "誤以為海水密度大，所以浮力變大", "船始終是「浮體」，浮力恆等於船重 W（不變），只是船身浮高、沒入體積變小"],
                ["鐵塊與木塊比浮力", "誤以為密度大的鐵塊浮力一定大（或小）", "浮體看「質量」，沉體看「體積」：同體積全沒入時浮力相等；同質量浮體浮力相等"]
              ],
              tip: "浮力計算絕招：「浮體先寫 B ＝ W物，沉體先寫 B ＝ V物·d液」，兩者混用是會考失分頭號殺手！"
            }
          ],
          questions: [
            {
              id: "jh8-2-u3-q1",
              unitId: "jh8-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "虎克定律彈簧原長與伸長量",
              stem: "某彈簧原長為 12 cm，在彈性限度內下端掛 40 gw 砝碼時，測得彈簧全長為 16 cm。若改掛 100 gw 砝碼（仍在彈性限度內），則彈簧全長變為多少公分？",
              options: [
                { label: "A", text: "20 cm" },
                { label: "B", text: "22 cm" },
                { label: "C", text: "28 cm" },
                { label: "D", text: "40 cm" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "掛 40 gw 時伸長量 ΔL₁ ＝ 16 − 12 ＝ 4 cm（每 10 gw 伸長 1 cm）。",
                  "改掛 100 gw 時伸長量 ΔL₂ ＝ 4 × (100 / 40) ＝ 10 cm。",
                  "彈簧全長 L₂ ＝ 原長 ＋ 伸長量 ＝ 12 ＋ 10 ＝ 22 cm。"
                ],
                conceptBasis: "虎克定律為「伸長量」與外力成正比，求全長須加回原長 L₀。",
                formula: "L₂ ＝ 12 ＋ 4 × (100/40) ＝ 22 cm",
                optionAnalysis: {
                  A: "錯誤：比例運算誤差。",
                  B: "正確：伸長 10 cm 加上原長 12 cm 得全長 22 cm。",
                  C: "錯誤：誤加上 16 cm 而非原長 12 cm。",
                  D: "錯誤：誤把「全長 16 cm」直接與外力成正比算成 16 × 2.5 ＝ 40 cm。"
                }
              }
            },
            {
              id: "jh8-2-u3-q2",
              unitId: "jh8-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "靜摩擦力與最大靜摩擦力判別",
              stem: "一重 400 gw 的木塊靜置於粗糙水平桌面上，已知推動此木塊至少需要 80 gw 的水平力。若現在改以 50 gw 的水平力向右推此木塊，則木塊所受摩擦力大小與方向為何？",
              options: [
                { label: "A", text: "向右 50 gw" },
                { label: "B", text: "向左 50 gw" },
                { label: "C", text: "向左 80 gw" },
                { label: "D", text: "0 gw" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "最大靜摩擦力 fₛ,max ＝ 80 gw。",
                  "現施水平推力 50 gw ＜ 80 gw，木塊保持靜止（合力為 0）。",
                  "靜止時靜摩擦力與外力大小相等、方向相反，故為向左 50 gw。"
                ],
                conceptBasis: "未超過最大靜摩擦力前，物體靜止，靜摩擦力恆等於外推力。",
                formula: "F外 ＝ 50 gw ＜ fₛ,max (80 gw) ⇒ f靜 ＝ 50 gw（向左）",
                optionAnalysis: {
                  A: "錯誤：摩擦力方向應與推力相反（向左）。",
                  B: "正確：推不動時合力為零，摩擦力向左 50 gw。",
                  C: "錯誤：80 gw 是最大靜摩擦力，外力未達 80 gw 時摩擦力不會等於 80 gw。",
                  D: "錯誤：有水平外力推拉靜止物體時必有靜摩擦力抵銷。"
                }
              }
            },
            {
              id: "jh8-2-u3-q3",
              unitId: "jh8-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "浮體與沉體浮力雙軌計算",
              stem: "有一質量 120 g、體積 100 cm³ 的均勻實心積木，分別投入純水（密度 1.0 g/cm³）與濃食鹽水（密度 1.5 g/cm³）中。請問此積木在「純水」與「濃食鹽水」中所受浮力分別為多少 gw？",
              options: [
                { label: "A", text: "純水 100 gw；濃食鹽水 120 gw" },
                { label: "B", text: "純水 100 gw；濃食鹽水 150 gw" },
                { label: "C", text: "純水 120 gw；濃食鹽水 120 gw" },
                { label: "D", text: "純水 120 gw；濃食鹽水 150 gw" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "先算積木密度：D物 ＝ 120 ÷ 100 ＝ 1.2 g/cm³。",
                  "投入純水（1.0 g/cm³）：因 1.2 ＞ 1.0 為「沉體」，B水 ＝ V物 · d水 ＝ 100 × 1.0 ＝ 100 gw。",
                  "投入濃食鹽水（1.5 g/cm³）：因 1.2 ＜ 1.5 為「浮體」，B鹽 ＝ W物 ＝ 120 gw。"
                ],
                conceptBasis: "先比較物體與液體密度判別浮沉，沉體用 V物·d液、浮體直接用 W物。",
                formula: "D物 ＝ 1.2 ⇒ 水中沉體 B ＝ 100 gw；鹽水中浮體 B ＝ 120 gw",
                optionAnalysis: {
                  A: "正確：水中沉底受浮力 100 gw，濃鹽水中浮起受浮力等於物重 120 gw。",
                  B: "錯誤：濃食鹽水中是浮體（部分露出液面），不可直接用總體積 100 × 1.5 ＝ 150 gw。",
                  C: "錯誤：在純水中積木會下沉，浮力小於物重 120 gw。",
                  D: "錯誤：水中與鹽水中浮力皆判別錯誤。"
                }
              }
            },
            {
              id: "jh8-2-u3-q4",
              unitId: "jh8-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "液體壓力與大氣壓綜合",
              stem: "一個底面積為 50 cm² 的圓柱形杯子內裝有水深 20 cm 的純水（d ＝ 1.0 g/cm³），若忽略杯子自身重量與大氣壓力，杯底所受的液體壓力與液體總下壓力分別為何？",
              options: [
                { label: "A", text: "壓力 20 gw/cm²；總下壓力 1000 gw" },
                { label: "B", text: "壓力 20 gw/cm²；總下壓力 20 gw" },
                { label: "C", text: "壓力 1000 gw/cm²；總下壓力 50000 gw" },
                { label: "D", text: "壓力 50 gw/cm²；總下壓力 1000 gw" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "杯底液體壓力：P ＝ h · d ＝ 20 × 1.0 ＝ 20 gw/cm²。",
                  "杯底所受液體總下壓力：F ＝ P · A ＝ 20 × 50 ＝ 1000 gw。"
                ],
                conceptBasis: "液壓 P ＝ h·d，而底面所受總力為壓力乘以底面積 F ＝ P·A。",
                formula: "P ＝ 20 × 1.0 ＝ 20 gw/cm²；F ＝ 20 × 50 ＝ 1000 gw",
                optionAnalysis: {
                  A: "正確：P ＝ 20 gw/cm²，F ＝ 20 × 50 ＝ 1000 gw。",
                  B: "錯誤：混淆了壓力（gw/cm²）與總力（gw）。",
                  C: "錯誤：誤把總重 1000 gw 當作壓力。",
                  D: "錯誤：誤將底面積 50 cm² 當作壓力。"
                }
              }
            },
            {
              id: "jh8-2-u3-q5",
              unitId: "jh8-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "高中先修・帕斯卡液壓機與力放大 [超綱延伸]",
              stem: "[超綱延伸] 修車廠使用的液壓千斤頂遵守帕斯卡原理（F₁ / A₁ ＝ F₂ / A₂）。若小活塞截面積為 4 cm²，大活塞截面積為 200 cm²，欲在大活塞上頂起一輛重 1200 kgw 的汽車，則小活塞至少需施加多少 kgw 的向下推力？",
              options: [
                { label: "A", text: "12 kgw" },
                { label: "B", text: "24 kgw" },
                { label: "C", text: "48 kgw" },
                { label: "D", text: "60 kgw" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "套用帕斯卡原理兩側壓力相等：F₁ / A₁ ＝ F₂ / A₂。",
                  "代入數據：F₁ / 4 ＝ 1200 / 200 ＝ 6。",
                  "解得 F₁ ＝ 6 × 4 ＝ 24 kgw（面積比為 50 倍，故省力 50 倍）。"
                ],
                conceptBasis: "[超綱延伸] 密閉液體內外加壓力處處相等，力與活塞面積成正比。",
                formula: "F₁ ＝ 1200 × (4 / 200) ＝ 24 kgw",
                optionAnalysis: {
                  A: "錯誤：少乘以 2。",
                  B: "正確：1200 ÷ 50 ＝ 24 kgw。",
                  C: "錯誤：多乘以 2。",
                  D: "錯誤：面積比誤算為 20 倍。"
                }
              }
            },
            {
              id: "jh8-2-u3-q6",
              unitId: "jh8-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "拔尖思考・含鐵釘冰塊熔化液面變化 [超綱延伸]",
              stem: "[超綱延伸] 一杯裝有純水的燒杯內浮著一塊冰塊，且冰塊內部冷凍包裹著一顆鐵釘（密度 7.8 g/cm³）。待室溫下冰塊完全熔化、鐵釘沉入杯底後，燒杯內的水面高度會如何變化？",
              options: [
                { label: "A", text: "上升" },
                { label: "B", text: "下降" },
                { label: "C", text: "維持不變" },
                { label: "D", text: "視冰塊原本大小而定，無法判斷" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "純冰塊部分熔化前後所佔體積完全相等（不影響液面）。",
                  "關鍵在鐵釘：熔化前鐵釘隨冰塊浮在水面，所受浮力 ＝ W釘，排開水體積 V前 ＝ W釘 / d水。",
                  "熔化後鐵釘沉入水底，所受浮力縮小為 V釘 · d水 ＜ W釘，排開水體積 V後 ＝ V釘 ＝ W釘 / d釘。",
                  "因 d釘 (7.8) ＞ d水 (1.0)，故 V後 ＜ V前，總排開水體積減少，液面「下降」。"
                ],
                conceptBasis: "[超綱延伸] 凡原本浮在水面（靠浮力承重）的重物落水沉底後，總浮力減小、排開水量減少，液面必下降。",
                formula: "V後 (W釘 / 7.8) ＜ V前 (W釘 / 1.0) ⇒ 液面下降",
                optionAnalysis: {
                  A: "錯誤：冰塊浮於濃鹽水熔化才會液面上升。",
                  B: "正確：鐵釘由浮轉沉，排開水體積大幅縮減，故液面下降。",
                  C: "錯誤：純冰（不含沉體）浮於純水熔化才會液面不變。",
                  D: "錯誤：無論冰塊大小，只要鐵釘由浮轉沉，液面必下降。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
