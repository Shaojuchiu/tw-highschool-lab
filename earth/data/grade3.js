window.EARTH_DATA_G3 = {
  gradeId: "e3",
  gradeLabel: "高三地科探究：大氣、海洋與系統",
  semesters: [
    {
      semesterId: "e3-1",
      semesterLabel: "三上",
      bookTitle: "大氣科學與劇烈天氣探究",
      units: [
        /* ==================================================================
           e3-1-u1  Ch1 大氣熱力學、濕度與大氣穩定度
           ================================================================== */
        {
          id: "e3-1-u1",
          gradeId: "e3",
          gradeLabel: "高三",
          semesterId: "e3-1",
          semesterLabel: "三上",
          bookLabel: "進階大氣",
          track: "大氣",
          code: "Ch1",
          title: "大氣熱力學、濕度與大氣穩定度",
          subtitle: "飽和水氣壓、露點、乾／濕絕熱直減率、LCL 舉升凝結高度與條件不穩定",
          examTags: ["學測探究", "分科必考", "焚風效應", "大氣穩定度"],
          summary:
            "從水氣相變與克勞修斯—克拉佩龍飽和曲線出發，釐清相對濕度、露點溫度與混和比之物理意義；結合未飽和與飽和空氣塊的絕熱升降過程，推求舉升凝結高度（LCL）與焚風形成機制，並利用環境直減率判定大氣絕對穩定、絕對不穩定與條件不穩定狀態。",
          lessons: {
            basic: {
              focus: "掌握飽和水氣壓隨溫度呈指數上升之特性，區分相對濕度與露點溫度",
              keyPoints: [
                {
                  heading: "飽和水氣壓曲線與相對濕度",
                  content:
                    "空氣容納水氣的上限由「飽和水氣壓 e_s」決定，且 e_s 僅取決於溫度 T，溫度每升高約 10°C，e_s 約增為原本的 2 倍（指數成長）。相對濕度（RH）則是實際水氣壓 e 與同溫飽和水氣壓 e_s 之百分比；因此即使實際水氣量不變，氣溫升高也會使 RH 下降、氣溫降低則使 RH 上升。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>RH</mi><mo>=</mo><mfrac><mi>e</mi><mrow><msub><mi>e</mi><mi>s</mi></msub><mo>(</mo><mi>T</mi><mo>)</mo></mrow></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "飽和水氣壓隨溫度呈指數成長，透過降溫達露點或增濕可達飽和狀態",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="飽和水氣壓與溫度關係曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker><marker id="earth-e3-1-u1-b1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="66" y1="216" x2="430" y2="216" stroke="#334155" stroke-width="1.8"/><line x1="66" y1="216" x2="66" y2="44" stroke="#334155" stroke-width="1.8"/><path d="M 76 208 Q 200 198 288 156 T 412 52" fill="none" stroke="#2563eb" stroke-width="2.8"/><circle cx="330" cy="148" r="5" fill="#dc2626"/><circle cx="268" cy="148" r="5" fill="#0284c7"/><circle cx="330" cy="108" r="5" fill="#0d9488"/><line x1="330" y1="148" x2="275" y2="148" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#earth-e3-1-u1-b1-arr)"/><line x1="330" y1="148" x2="330" y2="115" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#earth-e3-1-u1-b1-arrR)"/><line x1="268" y1="148" x2="268" y2="216" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="330" y1="148" x2="330" y2="216" stroke="#94a3b8" stroke-dasharray="3 3"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">飽和水氣壓曲線（飽和點與露點溫度）</text><text x="42" y="128" font-size="10.5" fill="#334155">水氣壓</text><text x="42" y="144" font-size="10.5" fill="#334155">(hPa)</text><text x="426" y="236" font-size="10.5" fill="#334155">溫度 T (°C)</text><text x="268" y="234" font-weight="700" fill="#0284c7">露點 Td</text><text x="330" y="234" font-weight="700" fill="#dc2626">氣溫 T</text><text x="378" y="76" font-weight="700" fill="#1d4ed8">飽和曲線 es(T)</text><text x="220" y="136" font-size="10.5" fill="#0284c7">定壓降溫達飽和</text><text x="386" y="130" font-size="10.5" fill="#dc2626">定溫增濕達飽和</text><text x="166" y="180" font-size="10.5" fill="#475569">未飽和區 (RH &lt; 100%)</text></g></svg>'
                },
                {
                  heading: "露點溫度與水氣含量的對應",
                  content:
                    "露點溫度（Td）是指在氣壓與實際水氣含量不變的情況下，將空氣冷卻至剛好達到飽和（RH = 100%）時的溫度。Td 直接反映空氣中實際水氣含量多寡：Td 越高代表實際水氣越多；而氣溫與露點的差值（T − Td，稱露點差）越小，表示空氣越接近飽和、相對濕度越高。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>=</mo><msub><mi>T</mi><mi>d</mi></msub><mo>⇔</mo><mi>e</mi><mo>=</mo><msub><mi>e</mi><mi>s</mi></msub><mo>⇔</mo><mi>RH</mi><mo>=</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "氣溫與露點差越小，代表空氣越接近飽和、雲霧越容易生成",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="露點差與相對濕度對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="46" width="204" height="190" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><rect x="252" y="46" width="204" height="190" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><rect x="64" y="106" width="32" height="90" rx="4" fill="#fb923c"/><rect x="136" y="156" width="32" height="40" rx="4" fill="#38bdf8"/><rect x="292" y="114" width="32" height="82" rx="4" fill="#fb923c"/><rect x="364" y="122" width="32" height="74" rx="4" fill="#0284c7"/><line x1="48" y1="196" x2="204" y2="196" stroke="#64748b" stroke-width="1.5"/><line x1="276" y1="196" x2="432" y2="196" stroke="#64748b" stroke-width="1.5"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">露點差 (T − Td) 與空氣潮濕程度</text><text x="126" y="68" font-weight="700" fill="#b45309">乾燥空氣：露點差大</text><text x="80" y="98" font-size="10.5" fill="#9a3412">T = 30°C</text><text x="152" y="148" font-size="10.5" fill="#0369a1">Td = 12°C</text><text x="126" y="218" font-size="10.5" fill="#78350f">T − Td = 18°C（RH 約 33%）</text><text x="354" y="68" font-weight="700" fill="#0369a1">潮濕空氣：露點差小</text><text x="308" y="106" font-size="10.5" fill="#9a3412">T = 26°C</text><text x="380" y="114" font-size="10.5" fill="#0369a1">Td = 24°C</text><text x="354" y="218" font-size="10.5" fill="#075985">T − Td = 2°C（RH 約 89%）</text></g></svg>'
                }
              ],
              quickCheck:
                "在實際水氣量不變下，清晨氣溫最低時相對濕度最高，午後氣溫最高時相對濕度最低，但露點溫度幾乎不變。"
            },
            standard: {
              focus: "運用乾／濕絕熱直減率計算舉升凝結高度（LCL）與背風面焚風增溫",
              keyPoints: [
                {
                  heading: "乾絕熱與濕絕熱直減率及 LCL 估算",
                  content:
                    "空氣塊上升時因外圍氣壓降低而膨脹作功、內能減少降溫。未飽和時遵循「乾絕熱直減率 Γ_d ≈ 10°C/km」，露點約以 2°C/km 下降，故兩者每上升 1 km 縮近 8°C，可得舉升凝結高度 LCL ≈ 125 × (T − Td) 公尺。達飽和凝結成雲後，水氣釋放潛熱抵銷部分降溫，改依「濕絕熱直減率 Γ_m ≈ 5～6°C/km」降溫。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>LCL</mi><mspace width="0.3em"/><mtext>(m)</mtext><mo>≈</mo><mn>125</mn><mo>(</mo><mi>T</mi><mo>−</mo><msub><mi>T</mi><mi>d</mi></msub><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>Γ</mi><mi>d</mi></msub><mo>≈</mo><mn>10</mn><mfrac><mtext>°C</mtext><mtext>km</mtext></mfrac><mo>&gt;</mo><msub><mi>Γ</mi><mi>m</mi></msub><mo>≈</mo><mn>6</mn><mfrac><mtext>°C</mtext><mtext>km</mtext></mfrac></mrow></math>',
                  svgCaption: "暖濕氣流翻越中央山脈：迎風面達 LCL 凝結降雨，背風面乾絕熱下沉形成高溫乾燥焚風",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="焚風形成與舉升凝結高度示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u1-s1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker><marker id="earth-e3-1-u1-s1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="70,224 240,76 410,224" fill="#cbd5e1" stroke="#64748b" stroke-width="1.8"/><line x1="26" y1="224" x2="454" y2="224" stroke="#475569" stroke-width="2"/><line x1="90" y1="150" x2="220" y2="150" stroke="#0284c7" stroke-dasharray="4 3" stroke-width="1.5"/><path d="M 118 136 Q 112 114 134 114 Q 146 96 172 104 Q 194 98 202 120 Q 214 132 198 144 L 122 144 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/><path d="M 52 214 L 136 154" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#earth-e3-1-u1-s1-arrB)"/><path d="M 156 140 L 232 72" fill="none" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#earth-e3-1-u1-s1-arrB)"/><path d="M 252 74 L 414 210" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#earth-e3-1-u1-s1-arrR)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">地形舉升、LCL 凝結高度與焚風效應</text><text x="84" y="146" font-weight="700" fill="#0369a1">LCL 雲底</text><text x="90" y="186" fill="#0369a1">Γd = 10°C/km</text><text x="150" y="88" font-weight="700" fill="#1d4ed8">濕絕熱 Γm ≈ 6°C/km</text><text x="150" y="102" fill="#1d4ed8">凝結釋放潛熱並降雨</text><text x="240" y="64" font-weight="700" fill="#334155">山頂 3 km</text><text x="366" y="128" font-weight="700" fill="#dc2626">背風面乾絕熱下沉</text><text x="366" y="144" fill="#dc2626">Γd = 10°C/km 增溫</text><text x="86" y="242" font-weight="700" fill="#0369a1">迎風面：涼濕 (如 26°C)</text><text x="386" y="242" font-weight="700" fill="#dc2626">背風面：乾熱焚風 (34°C)</text></g></svg>'
                },
                {
                  heading: "大氣穩定度三種狀態與環境直減率判讀",
                  content:
                    "將實際大氣隨高度降溫的「環境直減率（Γ_e）」與乾、濕絕熱直減率比較，即可判斷氣塊受微擾上升後是否會繼續加速上升：若 Γ_e < Γ_m 為「絕對穩定」（氣塊比周圍冷而下沉）；若 Γ_e > Γ_d 為「絕對不穩定」（氣塊比周圍暖而加速上升）；若 Γ_m < Γ_e < Γ_d 則為「條件不穩定」（未飽和穩定、飽和後不穩定）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>絕對穩定：</mtext><msub><mi>Γ</mi><mi>e</mi></msub><mo>&lt;</mo><msub><mi>Γ</mi><mi>m</mi></msub><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>條件不穩定：</mtext><msub><mi>Γ</mi><mi>m</mi></msub><mo>&lt;</mo><msub><mi>Γ</mi><mi>e</mi></msub><mo>&lt;</mo><msub><mi>Γ</mi><mi>d</mi></msub><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>絕對不穩定：</mtext><msub><mi>Γ</mi><mi>e</mi></msub><mo>&gt;</mo><msub><mi>Γ</mi><mi>d</mi></msub></mrow></math>',
                  svgCaption: "以高度—溫度圖斜率區分絕對穩定、條件不穩定與絕對不穩定三個區域",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大氣穩定度環境直減率區間圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="290,214 290,56 420,56 420,214" fill="#dcfce7" opacity="0.7"/><polygon points="290,214 196,56 290,56" fill="#fef9c3" opacity="0.8"/><polygon points="290,214 82,56 196,56" fill="#fee2e2" opacity="0.7"/><line x1="66" y1="214" x2="430" y2="214" stroke="#334155" stroke-width="1.8"/><line x1="66" y1="214" x2="66" y2="46" stroke="#334155" stroke-width="1.8"/><line x1="290" y1="214" x2="196" y2="56" stroke="#0284c7" stroke-width="2.6"/><line x1="290" y1="214" x2="112" y2="56" stroke="#dc2626" stroke-width="2.6"/><line x1="290" y1="214" x2="354" y2="56" stroke="#15803d" stroke-width="2" stroke-dasharray="5 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">環境直減率 Γe 與大氣穩定度分區</text><text x="42" y="132" fill="#334155">高度 z</text><text x="424" y="234" fill="#334155">溫度 T</text><text x="118" y="48" font-weight="700" fill="#b91c1c">乾絕熱 Γd</text><text x="206" y="48" font-weight="700" fill="#0369a1">濕絕熱 Γm</text><text x="360" y="48" font-weight="700" fill="#15803d">逆溫層(極穩)</text><text x="108" y="150" font-weight="700" fill="#b91c1c">絕對不穩定</text><text x="108" y="166" fill="#991b1b">Γe &gt; Γd</text><text x="206" y="106" font-weight="700" fill="#a16207">條件不穩定</text><text x="206" y="122" fill="#854d0e">Γm &lt; Γe &lt; Γd</text><text x="366" y="150" font-weight="700" fill="#15803d">絕對穩定</text><text x="366" y="166" fill="#166534">Γe &lt; Γm</text></g></svg>'
                }
              ],
              quickCheck:
                "逆溫層（氣溫隨高度升高，Γ_e < 0）屬於極度絕對穩定層，會壓制垂直對流並使污染物滯留近地面。"
            },
            advanced: {
              focus: "[超綱延伸] 掌握自由對流高度（LFC）、CAPE 對流可用位能與位溫保守性質",
              keyPoints: [
                {
                  heading: "[超綱延伸] 自由對流高度（LFC）與對流可用位能（CAPE）",
                  content:
                    "在條件不穩定大氣中，氣塊需先受地形、鋒面或海風幅合強迫舉升通過 LCL 並越過「自由對流高度（LFC）」，此時氣塊溫度正式高於環境溫度而獲得正浮力，開始自主加速向上衝至平衡高度（EL）。探空圖上 LFC 至 EL 之間氣塊曲線與環境曲線所圍面積即為「對流可用位能（CAPE）」，CAPE 越大代表午後雷陣雨或超級胞的上升氣流越猛烈。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>CAPE</mi><mo>=</mo><msubsup><mo>∫</mo><mi>LFC</mi><mi>EL</mi></msubsup><mi>g</mi><mfrac><mrow><msub><mi>T</mi><mi>p</mi></msub><mo>−</mo><msub><mi>T</mi><mi>e</mi></msub></mrow><msub><mi>T</mi><mi>e</mi></msub></mfrac><mspace width="0.2em"/><mi>d</mi><mi>z</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>w</mi><mtext>max</mtext></msub><mo>≈</mo><msqrt><mrow><mn>2</mn><mo>·</mo><mi>CAPE</mi></mrow></msqrt></mrow></math>',
                  svgCaption: "探空圖上氣塊上升路徑穿越 LCL、LFC 至 EL，正浮力面積為 CAPE、負浮力阻力為 CIN",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CAPE 與 CIN 探空剖面示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="68" y1="220" x2="430" y2="220" stroke="#334155" stroke-width="1.8"/><line x1="68" y1="220" x2="68" y2="44" stroke="#334155" stroke-width="1.8"/><path d="M 272 162 Q 302 110 212 66 Q 238 118 272 162 Z" fill="#fecaca" opacity="0.75"/><path d="M 318 220 L 288 184 L 272 162 Q 294 188 318 220 Z" fill="#bfdbfe" opacity="0.8"/><path d="M 318 220 L 288 184 Q 304 114 212 66" fill="none" stroke="#dc2626" stroke-width="2.5"/><path d="M 318 220 Q 300 190 272 162 Q 232 120 212 66 L 178 48" fill="none" stroke="#0f172a" stroke-width="2.4"/><circle cx="288" cy="184" r="4" fill="#0284c7"/><circle cx="272" cy="162" r="4" fill="#d97706"/><circle cx="212" cy="66" r="4" fill="#16a34a"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 探空曲線與對流可用位能 (CAPE)</text><text x="42" y="132" fill="#334155">高度 z</text><text x="422" y="238" fill="#334155">溫度 T</text><text x="268" y="114" font-weight="700" fill="#b91c1c">CAPE (正浮力)</text><text x="358" y="198" font-weight="700" fill="#1d4ed8">CIN (對流抑制)</text><text x="248" y="188" fill="#0284c7">LCL</text><text x="236" y="164" font-weight="700" fill="#b45309">LFC</text><text x="176" y="68" font-weight="700" fill="#15803d">EL (雲頂)</text><text x="378" y="96" fill="#dc2626">紅線：氣塊曲線 Tp</text><text x="378" y="114" fill="#0f172a">黑線：環境探空 Te</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 位溫（θ）與相當位溫（θ_e）守恆",
                  content:
                    "「位溫 θ」定義為將空氣塊以乾絕熱過程移至 1000 hPa 標準氣壓時所具有的溫度；任何乾絕熱升降過程中 θ 嚴格守恆。若進一步考量水氣凝結釋放的全部潛熱，則定義「相當位溫 θ_e」，在飽和濕絕熱過程中近似守恆。氣象學家常利用 ∂θ/∂z > 0（乾穩定）與 ∂θ_e/∂z < 0（潛在不穩定）快速診斷大氣層結。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>θ</mi><mo>=</mo><mi>T</mi><msup><mrow><mo>(</mo><mfrac><mn>1000</mn><mi>P</mi></mfrac><mo>)</mo></mrow><mrow><mi>R</mi><mo>/</mo><msub><mi>c</mi><mi>p</mi></msub></mrow></msup><mspace width="0.6em"/><mo>(</mo><mfrac><mi>R</mi><msub><mi>c</mi><mi>p</mi></msub></mfrac><mo>≈</mo><mn>0.286</mn><mo>)</mo></mrow></math>',
                  svgCaption: "乾絕熱氣塊升降時位溫 θ 保持定值；位溫隨高度遞增代表乾大氣穩定",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="位溫隨高度變化與穩定度判別圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="74" y1="214" x2="430" y2="214" stroke="#334155" stroke-width="1.8"/><line x1="74" y1="214" x2="74" y2="48" stroke="#334155" stroke-width="1.8"/><line x1="252" y1="214" x2="252" y2="58" stroke="#64748b" stroke-width="2.2" stroke-dasharray="5 4"/><line x1="252" y1="214" x2="368" y2="58" stroke="#16a34a" stroke-width="2.6"/><line x1="252" y1="214" x2="140" y2="58" stroke="#dc2626" stroke-width="2.6"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 位溫 θ 垂直梯度與乾大氣穩定度</text><text x="44" y="132" fill="#334155">高度 z</text><text x="418" y="234" fill="#334155">位溫 θ (K)</text><text x="252" y="50" font-weight="700" fill="#475569">中性 (∂θ/∂z = 0)</text><text x="372" y="50" font-weight="700" fill="#15803d">穩定 (∂θ/∂z &gt; 0)</text><text x="142" y="50" font-weight="700" fill="#b91c1c">不穩定 (∂θ/∂z &lt; 0)</text><text x="356" y="146" fill="#166534">對流層平均與平流層</text><text x="356" y="162" fill="#166534">位溫均隨高度增加</text><text x="150" y="146" fill="#991b1b">夏日午後近地面</text><text x="150" y="162" fill="#991b1b">超絕熱層易觸發熱對流</text></g></svg>'
                }
              ],
              quickCheck:
                "CIN（對流抑制能）是氣塊到達 LFC 前必須克服的能量門檻；適當的 CIN 可先累積低層暖濕能量，一旦衝破反而爆發更強烈的劇烈對流。"
            }
          },
          confusions: [
            {
              title: "相對濕度（RH）vs. 露點溫度（Td）",
              compareTable: {
                headers: ["比較項目", "相對濕度 (RH)", "露點溫度 (Td)"],
                rows: [
                  ["物理意義", "實際水氣壓佔同溫飽和水氣壓之比例 (%)", "水氣量不變下冷卻至飽和的溫度 (°C)"],
                  ["能否直接比水氣多寡", "不能！高溫低 RH 可能比低溫高 RH 含更多水氣", "可以！Td 越高必然代表實際水氣含量越多"],
                  ["氣溫升高（水氣不變）", "RH 明顯下降（因分母 e_s 增大）", "Td 維持不變（因實際水氣壓 e 不變）"]
                ]
              },
              trapAlert:
                "常見陷阱：誤以為「冬天清晨 RH = 95% 比夏天午後 RH = 60% 含有更多水氣」。其實夏天高溫下 e_s 極大，60% 的絕對水氣量往往遠高於冬天低溫的 95%！"
            },
            {
              title: "環境直減率（Γ_e）vs. 絕熱直減率（Γ_d / Γ_m）",
              compareTable: {
                headers: ["比較項目", "環境直減率 (Γ_e)", "絕熱直減率 (Γ_d / Γ_m)"],
                rows: [
                  ["測量對象", "靜止的周圍環境大氣（由探空氣球實測）", "正在垂直升降的「單一氣塊」自身溫度變化"],
                  ["數值是否固定", "隨時間、地點與天氣系統劇烈變動（可為負值）", "乾絕熱近定值 10°C/km；濕絕熱約 5～6°C/km"],
                  ["穩定度判定用法", "與 Γ_d、Γ_m 比較大小以決定浮力方向", "作為判斷基準線"]
                ]
              },
              trapAlert:
                "常見陷阱：將環境直減率 6.5°C/km 當成空氣塊上升的降溫速率。計算未飽和氣塊上升溫度時一律用 Γ_d = 10°C/km，絕不能用平均環境直減率 6.5°C/km！"
            }
          ],
          questions: [
            {
              id: "earth-e3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・飽和水氣壓與露點",
              stem: "某日清晨 5 時測得氣溫 20°C、露點 18°C；到了中午 12 時，假設當地空氣的實際水氣含量與氣壓均無變化，但氣溫上升至 30°C。則中午 12 時的相對濕度與露點溫度變化應為何？",
              options: [
                { label: "A", text: "相對濕度下降，露點溫度維持 18°C 不變" },
                { label: "B", text: "相對濕度上升，露點溫度上升至 28°C" },
                { label: "C", text: "相對濕度不變，露點溫度下降至 8°C" },
                { label: "D", text: "相對濕度下降，露點溫度亦隨之下降" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "露點溫度取決於實際水氣壓 e，題目已說明實際水氣含量與氣壓皆無變化，故露點溫度維持 18°C。",
                  "氣溫由 20°C 升至 30°C，飽和水氣壓 e_s 大幅增加，故 RH = (e / e_s) × 100% 明顯下降。"
                ],
                conceptBasis: "露點反映實際水氣含量；相對濕度受溫度影響極大。",
                optionAnalysis: {
                  A: "正確：水氣不變故露點仍為 18°C，升溫使分母 e_s 增大導致 RH 下降。",
                  B: "錯誤：升溫會使 RH 下降，且水氣未增加時露點不會上升。",
                  C: "錯誤：升溫必改變飽和水氣壓，RH 不可能不變，露點也不會降低。",
                  D: "錯誤：實際水氣未流失，露點溫度不會下降。"
                }
              }
            },
            {
              id: "earth-e3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・絕熱升降機制",
              stem: "未飽和空氣塊受地形抬升而向上運動時，其溫度隨高度降低（乾絕熱降溫）的最主要物理原因為何？",
              options: [
                { label: "A", text: "空氣塊與周圍寒冷的高空大氣發生劇烈熱傳導" },
                { label: "B", text: "高空氣壓較低，空氣塊體積膨脹對外作功，消耗自身內能" },
                { label: "C", text: "水氣蒸發吸收大量潛熱導致空氣塊降溫" },
                { label: "D", text: "高空太陽輻射較弱使空氣塊散熱加速" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "「絕熱過程」假設空氣塊與外界沒有顯著熱量交換（dQ = 0）。",
                  "上升過程外界氣壓下降，氣塊體積膨脹對外作功（dW > 0），由熱力學第一定律內能減少（dU < 0），故溫度下降。"
                ],
                conceptBasis: "絕熱膨脹作功導致內能與溫度下降，是雲霧生成的核心機制。",
                optionAnalysis: {
                  A: "錯誤：空氣導熱性差，快速垂直運動視為絕熱過程，非熱傳導主導。",
                  B: "正確：高空低壓使氣塊絕熱膨脹對外作功，內能轉化為膨脹功而降溫。",
                  C: "錯誤：上升降溫是促成水氣凝結放熱而非蒸發吸熱。",
                  D: "錯誤：高空大氣稀薄，太陽輻射反而較強，且輻射冷卻遠慢於絕熱膨脹。"
                }
              }
            },
            {
              id: "earth-e3-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・舉升凝結高度計算",
              stem: "海平面處有一未飽和空氣塊，氣溫為 28°C、露點溫度為 20°C。若此氣塊被迫沿山坡抬升（乾絕熱直減率 10°C/km，露點直減率 2°C/km），請問氣塊大約在海拔多少公尺處開始凝結成雲（LCL），且該高度的氣溫約為多少？",
              options: [
                { label: "A", text: "高度 800 m，氣溫 20°C" },
                { label: "B", text: "高度 1000 m，氣溫 20°C" },
                { label: "C", text: "高度 1000 m，氣溫 18°C" },
                { label: "D", text: "高度 1250 m，氣溫 15.5°C" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "初始露點差 T − Td = 28 − 20 = 8°C；每上升 1 km 露點差縮減 10 − 2 = 8°C。",
                  "故舉升凝結高度 LCL = 8 / 8 = 1.0 km = 1000 m（亦可用 125 × 8 = 1000 m）。",
                  "上升 1 km 內屬乾絕熱降溫，雲底氣溫 = 28 − 10 × 1 = 18°C（此時露點也恰為 20 − 2 × 1 = 18°C）。"
                ],
                conceptBasis: "LCL(m) ≈ 125(T − Td)，且雲底處 T 與 Td 同步降至相等。",
                optionAnalysis: {
                  A: "錯誤：誤以氣溫直接降至初始露點 20°C 計算，忽略上升過程中露點也會隨氣壓降低而下降 2°C/km。",
                  B: "錯誤：高度正確，但誤以為雲底氣溫等於地面初始露點 20°C。",
                  C: "正確：LCL = 1000 m，雲底氣溫與露點同為 18°C。",
                  D: "錯誤：將露點差誤算為 10°C 才得 1250 m。"
                }
              }
            },
            {
              id: "earth-e3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・臺灣焚風定量推算",
              stem: "颱風外圍氣流自臺東外海迎風吹向高 3000 m 的中央山脈。海平面迎風面氣溫為 26°C，空氣在海拔 1000 m 處即達飽和成雲並於迎風面降雨，翻越山頂後沿背風面乾絕熱下沉至海平面。若取乾絕熱 10°C/km、濕絕熱 6°C/km，則背風面海平面的焚風氣溫約為多少？",
              options: [
                { label: "A", text: "26°C" },
                { label: "B", text: "30°C" },
                { label: "C", text: "38°C" },
                { label: "D", text: "34°C" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "迎風面 0→1 km（乾絕熱）：26 − 10 × 1 = 16°C。",
                  "迎風面 1→3 km（濕絕熱）：16 − 6 × 2 = 4°C（山頂氣溫）。",
                  "背風面 3→0 km（乾絕熱下沉）：4 + 10 × 3 = 34°C。"
                ],
                conceptBasis: "焚風淨增溫來自迎風面凝結潛熱的釋放，每 1 km 濕絕熱抬升段帶來 (10 − 6) = 4°C 淨增溫。",
                optionAnalysis: {
                  A: "錯誤：若全程無凝結降雨，上下皆乾絕熱才會回到 26°C。",
                  B: "錯誤：僅算了 1 km 濕絕熱淨增溫（+4°C），實際濕絕熱段有 2 km（1000 m 至 3000 m）。",
                  C: "錯誤：誤把 0→3 km 全程都當成濕絕熱（+12°C）計算。",
                  D: "正確：2 km 濕絕熱段帶來 2 × (10 − 6) = 8°C 淨增溫，26 + 8 = 34°C。"
                }
              }
            },
            {
              id: "earth-e3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬・環境直減率穩定度判定",
              stem: "某氣象站釋放探空氣球，測得地表（0 km）氣溫 28°C、海拔 1 km 處 20°C、海拔 2 km 處 12°C。已知乾絕熱直減率 10°C/km、濕絕熱直減率 6°C/km，請問該 0～2 km 氣層屬於何種穩定度狀態？",
              options: [
                { label: "A", text: "條件不穩定（未飽和氣塊穩定，飽和氣塊不穩定）" },
                { label: "B", text: "絕對穩定（無論飽和與否皆穩定）" },
                { label: "C", text: "絕對不穩定（無論飽和與否皆會加速上升）" },
                { label: "D", text: "逆溫穩定層（氣溫隨高度升高）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "計算環境直減率 Γ_e = (28 − 12) / 2 = 8°C/km。",
                  "比較大小：Γ_m (6°C/km) < Γ_e (8°C/km) < Γ_d (10°C/km)。",
                  "因此該氣層屬於「條件不穩定」：未飽和氣塊上升冷得比環境快而下沉，飽和氣塊上升冷得比環境慢而持續上升。"
                ],
                conceptBasis: "Γ_m < Γ_e < Γ_d 為條件不穩定，是中低緯度對流層最常見的層結。",
                optionAnalysis: {
                  A: "正確：環境直減率 8°C/km 介於濕絕熱 6°C/km 與乾絕熱 10°C/km 之間。",
                  B: "錯誤：絕對穩定須滿足 Γ_e < 6°C/km。",
                  C: "錯誤：絕對不穩定須滿足 Γ_e > 10°C/km。",
                  D: "錯誤：此氣層氣溫隨高度遞減，並非逆溫層。"
                }
              }
            },
            {
              id: "earth-e3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・輻射逆溫與空污",
              stem: "臺灣秋冬晴朗無風的清晨，中南部盆地與平原常出現細懸浮微粒（PM2.5）濃度飆升的現象。此現象與下列何種大氣熱力結構最直接相關？",
              options: [
                { label: "A", text: "近地面呈現絕對不穩定，強對流將高空沙塵帶回地面" },
                { label: "B", text: "地表夜間長波輻射冷卻形成近地面「逆溫層」，強烈抑制垂直混合擴散" },
                { label: "C", text: "近地面形成強低壓槽，促使海風將污染物推向高空" },
                { label: "D", text: "太陽短波輻射過強導致對流層頂下降至地面" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "晴朗無風的夜晚，地表透過紅外線長波輻射迅速失溫，使貼近地面的空氣比上方空氣更冷，形成「輻射逆溫」。",
                  "逆溫層的環境直減率 Γ_e < 0，屬於極度絕對穩定層，宛如鍋蓋阻擋污染物向上垂直擴散。"
                ],
                conceptBasis: "輻射逆溫使近地面大氣極度穩定，導致混合層高度過低與污染物累積。",
                optionAnalysis: {
                  A: "錯誤：清晨地表冷卻不會形成絕對不穩定，強對流反有利污染物稀釋。",
                  B: "正確：夜間輻射冷卻造成下冷上暖的逆溫層，抑制垂直對流與擴散。",
                  C: "錯誤：清晨陸冷海暖吹陸風而非海風，且高壓籠罩非強低壓槽。",
                  D: "錯誤：對流層頂位於 10～16 km 高空，不會降至地面。"
                }
              }
            },
            {
              id: "earth-e3-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] CAPE 與劇烈對流",
              stem: "[超綱延伸] 某夏日午後板橋測站探空分析顯示：大氣具顯著條件不穩定，對流可用位能 CAPE 高達 2500 J/kg，而對流抑制能 CIN 僅為 15 J/kg。依據大氣熱力學估算，若忽略夾捲與降水拖曳，此環境下雷雨胞理論最大上升氣流速率 w_max 最接近下列何者？",
              options: [
                { label: "A", text: "約 15 m/s" },
                { label: "B", text: "約 50 m/s" },
                { label: "C", text: "約 71 m/s" },
                { label: "D", text: "約 125 m/s" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "對流可用位能 CAPE 全數轉化為上升動能時，(1/2) w_max² = CAPE。",
                  "代入 CAPE = 2500 J/kg：w_max = √(2 × 2500) = √5000 ≈ 70.7 m/s ≈ 71 m/s。"
                ],
                conceptBasis: "w_max = √(2 × CAPE) 提供對流上升氣流速率的理論上限（實務因夾捲約為一半）。",
                optionAnalysis: {
                  A: "錯誤：誤將 CIN 數值當成上升氣流速率。",
                  B: "錯誤：漏乘以 2，僅計算 √2500 = 50 m/s。",
                  C: "正確：√(2 × 2500) = √5000 ≈ 70.7 m/s。",
                  D: "錯誤：公式代入錯誤，將 CAPE 直接除以 20。"
                }
              }
            },
            {
              id: "earth-e3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 位溫守恆與混合層",
              stem: "[超綱延伸] 午後強日照使近地面 1.5 km 厚的「對流混合層」內空氣充分上下垂直混合（無凝結發生）。在此理想充分混合層內，下列何種熱力物理量隨高度最接近「保持常數」？",
              options: [
                { label: "A", text: "實際氣溫 T" },
                { label: "B", text: "氣壓 P" },
                { label: "C", text: "空氣密度 ρ" },
                { label: "D", text: "位溫 θ" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "無凝結的劇烈垂直混合過程可視為乾絕熱過程，氣塊上下交換時「位溫 θ」守恆。",
                  "因此充分混合層的垂直溫度剖面會趨近乾絕熱直減率（10°C/km），亦即位溫 θ 隨高度維持定值（∂θ/∂z ≈ 0）。"
                ],
                conceptBasis: "乾絕熱過程中位溫 θ 守恆，充分混合層呈現中性層結（等位溫層）。",
                optionAnalysis: {
                  A: "錯誤：實際氣溫隨高度以約 10°C/km 遞減，並非定值。",
                  B: "錯誤：氣壓因靜力平衡必然隨高度指數遞減。",
                  C: "錯誤：空氣密度亦隨高度遞減。",
                  D: "正確：乾絕熱充分混合會使整層位溫 θ 均勻一致。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           e3-1-u2  Ch2 大氣動力學、地轉風與行星尺度環流
           ================================================================== */
        {
          id: "e3-1-u2",
          gradeId: "e3",
          gradeLabel: "高三",
          semesterId: "e3-1",
          semesterLabel: "三上",
          bookLabel: "進階大氣",
          track: "大氣",
          code: "Ch2",
          title: "大氣動力學、地轉風與行星尺度環流",
          subtitle: "地轉風／梯度風平衡、三胞環流、噴流與羅士比波、劇烈對流與龍捲風",
          examTags: ["學測必考", "分科計算", "科氏力", "噴流與羅士比波"],
          summary:
            "解析水平氣壓梯度力、科氏力與地表摩擦力的三力平衡，推導高空地轉風與地面風向偏角；進一步建立全球三胞環流模型，探討高空西風噴流與羅士比長波如何主導中緯度寒潮與滯留鋒，並延伸至風切環境下超級胞與龍捲風的動力機制。",
          lessons: {
            basic: {
              focus: "理解氣壓梯度力、科氏力與摩擦力的方向規則，區分高空地轉風與近地面風向",
              keyPoints: [
                {
                  heading: "氣壓梯度力、科氏力與高空地轉風平衡",
                  content:
                    "氣壓梯度力（PGF）永遠由高壓垂直等壓線指向低壓，是風的起點；地球自轉衍生的科氏力（CF）在北半球使運動氣流向右偏（南半球向左偏），且赤道為零、隨緯度升高而增大。高空忽略摩擦力時，PGF 與 CF 大小相等、方向相反，形成平行等壓線吹拂的「地轉風」（北半球背風而立，低壓在左、高壓在右）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>F</mi><mtext>PGF</mtext></msub><mo>=</mo><mfrac><mn>1</mn><mi>ρ</mi></mfrac><mfrac><mrow><mi>Δ</mi><mi>P</mi></mrow><mrow><mi>Δ</mi><mi>n</mi></mrow></mfrac><mo>=</mo><mi>f</mi><msub><mi>v</mi><mi>g</mi></msub><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>f</mi><mo>=</mo><mn>2</mn><mi>Ω</mi><mi>sin</mi><mi>ϕ</mi></mrow></math>',
                  svgCaption: "北半球高空無摩擦時，氣壓梯度力與科氏力平衡形成平行等壓線的地轉風",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北半球高空地轉風力平衡示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u2-b1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="earth-e3-1-u2-b1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="earth-e3-1-u2-b1-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="40" y1="68" x2="440" y2="68" stroke="#94a3b8" stroke-width="1.6"/><line x1="40" y1="134" x2="440" y2="134" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="40" y1="200" x2="440" y2="200" stroke="#94a3b8" stroke-width="1.6"/><circle cx="210" cy="134" r="6" fill="#0f172a"/><line x1="210" y1="134" x2="210" y2="78" stroke="#dc2626" stroke-width="2.6" marker-end="url(#earth-e3-1-u2-b1-arrR)"/><line x1="210" y1="134" x2="210" y2="190" stroke="#2563eb" stroke-width="2.6" marker-end="url(#earth-e3-1-u2-b1-arrB)"/><line x1="216" y1="134" x2="346" y2="134" stroke="#0d9488" stroke-width="3" marker-end="url(#earth-e3-1-u2-b1-arrG)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">北半球高空地轉風（PGF 與科氏力平衡）</text><text x="86" y="60" font-weight="700" fill="#0369a1">低壓 500 hPa</text><text x="86" y="192" font-weight="700" fill="#b91c1c">高壓 508 hPa</text><text x="150" y="106" font-weight="700" fill="#dc2626">氣壓梯度力 PGF</text><text x="150" y="166" font-weight="700" fill="#2563eb">科氏力 CF</text><text x="310" y="122" font-weight="700" fill="#0f766e">地轉風 vg（平行等壓線）</text><text x="240" y="234" font-size="10.5" fill="#475569">等壓線愈密集（ΔP/Δn 愈大）或緯度愈低（f 愈小，非赤道）→ 地轉風速愈快</text></g></svg>'
                },
                {
                  heading: "地表摩擦力與高低壓氣流輻合／輻散",
                  content:
                    "近地面（約 1 km 以下的邊界層）受地形與建築摩擦力影響，風速減慢導致科氏力減弱，氣壓梯度力勝出，使風向斜穿等壓線偏向低壓一側（海面偏角約 10°～20°，陸地約 25°～45°）。因此在北半球，地面低壓呈「逆時針向內輻合上升」易成雲致雨，地面高壓呈「順時針向外輻散下沉」多晴朗天氣。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><msub><mi>F</mi><mtext>PGF</mtext></msub><mo>→</mo></mover><mo>+</mo><mover><msub><mi>F</mi><mtext>CF</mtext></msub><mo>→</mo></mover><mo>+</mo><mover><msub><mi>F</mi><mtext>f</mtext></msub><mo>→</mo></mover><mo>=</mo><mn>0</mn></mrow></math>',
                  svgCaption: "北半球地面低壓逆時針向內輻合上升、地面高壓順時針向外輻散下沉",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北半球地面低壓與高壓環流比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u2-b2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="earth-e3-1-u2-b2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="22" y="44" width="210" height="196" rx="8" fill="#eff6ff" stroke="#93c5fd"/><rect x="248" y="44" width="210" height="196" rx="8" fill="#fef2f2" stroke="#fca5a5"/><circle cx="127" cy="136" r="54" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/><circle cx="127" cy="136" r="30" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/><path d="M 181 136 Q 170 92 138 112" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-b2-arrB)"/><path d="M 73 136 Q 84 180 116 160" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-b2-arrB)"/><circle cx="353" cy="136" r="54" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/><circle cx="353" cy="136" r="30" fill="none" stroke="#94a3b8" stroke-dasharray="4 3"/><path d="M 353 106 Q 394 106 404 148" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-b2-arrR)"/><path d="M 353 166 Q 312 166 302 124" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-b2-arrR)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">北半球近地面風場：摩擦力造成輻合與輻散</text><text x="127" y="142" font-size="18" font-weight="700" fill="#1d4ed8">L</text><text x="127" y="66" font-weight="700" fill="#1d4ed8">地面低壓（氣旋）</text><text x="127" y="220" font-size="10.5" fill="#1e3a8a">逆時針輻合 → 上升成雲致雨</text><text x="353" y="142" font-size="18" font-weight="700" fill="#dc2626">H</text><text x="353" y="66" font-weight="700" fill="#b91c1c">地面高壓（反氣旋）</text><text x="353" y="220" font-size="10.5" fill="#7f1d1d">順時針輻散 → 下沉增溫晴朗</text></g></svg>'
                }
              ],
              quickCheck:
                "陸地粗糙度高於海面，故陸地上近地面風向斜穿等壓線的角度大於海面，且風速較弱。"
            },
            standard: {
              focus: "掌握全球三胞環流、熱力風與高空西風噴流及羅士比長波的動力關聯",
              keyPoints: [
                {
                  heading: "全球三胞環流與行星風系",
                  content:
                    "因太陽輻射緯度不均與地球自轉科氏力作用，全球大氣分裂為「哈德雷胞（0°～30°）」、「費雷爾胞（30°～60°）」與「極地胞（60°～90°）」。赤道低壓帶（ITCZ）強對流降雨、副熱帶高壓帶（30°）下沉形成世界主要沙漠帶、副極地低壓帶（60°）為冷暖氣團交會的極鋒帶；地面相應形成東北／東南信風、盛行西風與極地東風。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>0°(L, ITCZ)</mtext><mo>→</mo><mtext>30°(H, 副高)</mtext><mo>→</mo><mtext>60°(L, 極鋒)</mtext><mo>→</mo><mtext>90°(H, 極高)</mtext></mrow></math>',
                  svgCaption: "北半球三胞環流垂直剖面與地面行星風帶、高壓／低壓帶分布",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球三胞環流與行星風帶示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="44" y1="204" x2="436" y2="204" stroke="#334155" stroke-width="2.2"/><rect x="64" y="84" width="108" height="96" rx="16" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><rect x="186" y="84" width="108" height="96" rx="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><rect x="308" y="84" width="108" height="96" rx="16" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><line x1="154" y1="180" x2="86" y2="180" stroke="#0284c7" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-s1-arr)"/><line x1="204" y1="180" x2="274" y2="180" stroke="#0284c7" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-s1-arr)"/><line x1="398" y1="180" x2="328" y2="180" stroke="#0284c7" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-s1-arr)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">北半球三胞環流與地面氣壓／風帶</text><text x="118" y="72" font-weight="700" fill="#b45309">哈德雷胞 (熱力直接)</text><text x="240" y="72" font-weight="700" fill="#0369a1">費雷爾胞 (動力間接)</text><text x="362" y="72" font-weight="700" fill="#6d28d9">極地胞 (熱力直接)</text><text x="118" y="136" fill="#92400e">東北信風帶</text><text x="240" y="136" fill="#075985">盛行西風帶</text><text x="362" y="136" fill="#5b21b6">極地東風帶</text><text x="58" y="224" font-weight="700" fill="#2563eb">0° L (雨)</text><text x="180" y="224" font-weight="700" fill="#dc2626">30° H (乾)</text><text x="302" y="224" font-weight="700" fill="#2563eb">60° L (鋒)</text><text x="422" y="224" font-weight="700" fill="#dc2626">90° H (冷)</text></g></svg>'
                },
                {
                  heading: "高空西風噴流與羅士比波（Rossby Waves）",
                  content:
                    "中緯度南北溫差在對流層頂附近造成強烈的水平氣壓梯度，催生自西向東的高速窄管氣流「極鋒噴流（Jet Stream）」。受地球曲率造成科氏參數 f 隨緯度改變（β 效應）影響，高空西風常出現波長達數千公里的南北蛇行「羅士比波」：槽線前側高空輻散易誘發地面溫帶氣旋與鋒面降雨，大振幅南伸槽線則將極地冷空氣推向低緯度造成霸王級寒流。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>β</mi><mo>=</mo><mfrac><mrow><mi>d</mi><mi>f</mi></mrow><mrow><mi>d</mi><mi>y</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>2</mn><mi>Ω</mi><mi>cos</mi><mi>ϕ</mi></mrow><msub><mi>R</mi><mi>E</mi></msub></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>高空槽前輻散</mtext><mo>→</mo><mtext>地面氣旋發展</mtext></mrow></math>',
                  svgCaption: "高空西風噴流蛇行形成羅士比槽脊：高空槽前輻散抽吸地面低壓發展，脊前輻合對應地面高壓",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="羅士比波高空槽脊與地面高低壓配置圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M 36 106 Q 106 54 176 130 T 316 130 T 444 92" fill="none" stroke="#2563eb" stroke-width="3.2" marker-end="url(#earth-e3-1-u2-s2-arr)"/><path d="M 36 130 Q 106 78 176 154 T 316 154 T 444 116" fill="none" stroke="#93c5fd" stroke-width="1.8" stroke-dasharray="5 3"/><circle cx="298" cy="186" r="16" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/><circle cx="154" cy="186" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">高空西風噴流、羅士比波與地面天氣系統</text><text x="106" y="64" font-weight="700" fill="#dc2626">高空暖脊 (Ridge)</text><text x="246" y="182" font-weight="700" fill="#1d4ed8">高空冷槽 (Trough)</text><text x="154" y="190" font-weight="700" fill="#dc2626">H</text><text x="298" y="190" font-weight="700" fill="#1d4ed8">L</text><text x="154" y="218" fill="#991b1b">槽後高空輻合→地面高壓</text><text x="312" y="218" fill="#1e3a8a">槽前高空輻散→地面氣旋</text><text x="386" y="76" font-weight="700" fill="#1d4ed8">極鋒噴流 (自西向東)</text><text x="240" y="242" fill="#475569">羅士比波振幅放大時，極地冷渦南衝引發中低緯度寒潮</text></g></svg>'
                }
              ],
              quickCheck:
                "冬季南北溫差大於夏季，因此冬季的高空西風噴流風速更強、位置也偏南（臺灣冬季常受噴流與南支槽影響）。"
            },
            advanced: {
              focus: "[超綱延伸] 比較梯度風向心力不對稱性，解析垂直風切與超級胞龍捲風生成",
              keyPoints: [
                {
                  heading: "[超綱延伸] 梯度風平衡與低壓／高壓風速上限差異",
                  content:
                    "當等壓線彎曲時，須加入向心加速度（v²/R）構成「梯度風平衡」。在低壓氣旋中，向心力與氣壓梯度力同向、與科氏力反向，同氣壓梯度下風速小於地轉風（次地轉）；在高壓反氣旋中，科氏力向內、氣壓梯度力與離心力向外，反氣旋中心附近不可能存在極大氣壓梯度（否則無實數解），故強颱風中心氣壓梯度極大而高壓中心風力通常微弱平靜。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>氣旋：</mtext><mfrac><msup><mi>v</mi><mn>2</mn></msup><mi>R</mi></mfrac><mo>+</mo><mi>f</mi><mi>v</mi><mo>=</mo><msub><mi>F</mi><mtext>PGF</mtext></msub><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>反氣旋：</mtext><mi>f</mi><mi>v</mi><mo>−</mo><mfrac><msup><mi>v</mi><mn>2</mn></msup><mi>R</mi></mfrac><mo>=</mo><msub><mi>F</mi><mtext>PGF</mtext></msub><mo>≤</mo><mfrac><mrow><msup><mi>f</mi><mn>2</mn></msup><mi>R</mi></mrow><mn>4</mn></mfrac></mrow></math>',
                  svgCaption: "彎曲等壓線下的氣旋（次地轉）與反氣旋（超地轉且有氣壓梯度上限）受力對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="梯度風氣旋與反氣旋力平衡對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u2-a1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="earth-e3-1-u2-a1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="196" rx="8" fill="#eff6ff" stroke="#93c5fd"/><rect x="248" y="44" width="212" height="196" rx="8" fill="#fef2f2" stroke="#fca5a5"/><circle cx="126" cy="140" r="46" fill="none" stroke="#64748b" stroke-dasharray="4 3"/><circle cx="126" cy="186" r="5" fill="#0f172a"/><line x1="126" y1="186" x2="126" y2="146" stroke="#dc2626" stroke-width="2.6" marker-end="url(#earth-e3-1-u2-a1-arrR)"/><line x1="126" y1="186" x2="126" y2="216" stroke="#2563eb" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-a1-arrB)"/><circle cx="354" cy="140" r="46" fill="none" stroke="#64748b" stroke-dasharray="4 3"/><circle cx="354" cy="186" r="5" fill="#0f172a"/><line x1="354" y1="186" x2="354" y2="146" stroke="#2563eb" stroke-width="2.6" marker-end="url(#earth-e3-1-u2-a1-arrB)"/><line x1="354" y1="186" x2="354" y2="216" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e3-1-u2-a1-arrR)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 梯度風平衡：低壓氣旋 vs. 高壓反氣旋</text><text x="126" y="66" font-weight="700" fill="#1d4ed8">低壓氣旋 (PGF &gt; CF)</text><text x="126" y="136" font-size="14" font-weight="700" fill="#1d4ed8">L</text><text x="166" y="166" fill="#dc2626">PGF</text><text x="162" y="208" fill="#2563eb">CF</text><text x="126" y="232" fill="#1e3a8a">合力向內提供向心力 (v &lt; vg)</text><text x="354" y="66" font-weight="700" fill="#b91c1c">高壓反氣旋 (CF &gt; PGF)</text><text x="354" y="136" font-size="14" font-weight="700" fill="#dc2626">H</text><text x="390" y="166" fill="#2563eb">CF</text><text x="394" y="208" fill="#dc2626">PGF</text><text x="354" y="232" fill="#7f1d1d">PGF 有上限，中心風弱晴朗</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 垂直風切、超級胞與龍捲風生成",
                  content:
                    "一般熱雷雨因降水下沉氣流切斷上升暖空氣，壽命僅約 30～60 分鐘；但在強烈「垂直風切」（風速與風向隨高度劇變）環境下，水平旋轉的渦管會被強上升氣流「傾轉（Tilting）」為垂直旋轉的中尺度氣旋（Mesocyclone），形成壽命達數小時的「超級胞（Supercell）」。若低層氣流再經強烈輻合拉伸（角動量守恆），即可能觸地形成破壞力驚人的龍捲風。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>垂直風切水平渦度</mtext><mover><mo>→</mo><mtext>上升氣流傾轉</mtext></mover><mtext>中氣旋</mtext><mover><mo>→</mo><mtext>輻合拉伸 (角動量守恆)</mtext></mover><mtext>龍捲風</mtext></mrow></math>',
                  svgCaption: "環境垂直風切產生水平渦管，被強上升氣流傾轉拉伸形成超級胞中氣旋與龍捲風",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="垂直風切傾轉形成超級胞與龍捲風示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="218" x2="444" y2="218" stroke="#475569" stroke-width="2"/><ellipse cx="104" cy="148" rx="44" ry="18" fill="none" stroke="#0284c7" stroke-width="2.4"/><line x1="60" y1="112" x2="152" y2="112" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#earth-e3-1-u2-a2-arr)"/><line x1="60" y1="184" x2="104" y2="184" stroke="#64748b" stroke-width="1.8" marker-end="url(#earth-e3-1-u2-a2-arr)"/><path d="M 248 214 Q 252 136 286 78" fill="none" stroke="#dc2626" stroke-width="3" marker-end="url(#earth-e3-1-u2-a2-arr)"/><ellipse cx="264" cy="138" rx="22" ry="10" fill="none" stroke="#7c3aed" stroke-width="2.2"/><ellipse cx="274" cy="108" rx="26" ry="11" fill="none" stroke="#7c3aed" stroke-width="2.2"/><path d="M 340 84 Q 378 62 424 84 Q 438 110 412 124 L 352 124 Q 326 110 340 84 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/><polygon points="366,124 398,124 384,218 378,218" fill="#64748b" opacity="0.85"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 垂直風切 → 渦管傾轉 → 超級胞龍捲風</text><text x="104" y="96" font-weight="700" fill="#1d4ed8">高空強風</text><text x="104" y="152" font-weight="700" fill="#0369a1">水平渦管</text><text x="104" y="204" fill="#475569">低層弱風</text><text x="250" y="64" font-weight="700" fill="#7c3aed">傾轉為中尺度氣旋</text><text x="226" y="182" fill="#dc2626">強上升氣流</text><text x="382" y="62" font-weight="700" fill="#334155">超級胞積雨雲</text><text x="382" y="238" font-weight="700" fill="#b91c1c">輻合拉伸→龍捲漏斗</text></g></svg>'
                }
              ],
              quickCheck:
                "龍捲風尺度僅數百公尺、時間數分鐘，科氏力可忽略不計（呈旋衡風平衡），其旋轉方向主要繼承自母體超級胞的中氣旋。"
            }
          },
          confusions: [
            {
              title: "科氏力大小與風速、緯度的關係",
              compareTable: {
                headers: ["條件變化", "科氏參數 f = 2Ωsinφ", "科氏力 F_CF = f v"],
                rows: [
                  ["赤道 (φ = 0°)", "f = 0", "永遠為 0（故赤道難以生成颱風）"],
                  ["高緯度 (φ 增大)", "f 增大（極點最大）", "相同風速下科氏力增大"],
                  ["靜止空氣 (v = 0)", "f ≠ 0（除非在赤道）", "為 0！科氏力只作用於運動物體且不作功"]
                ]
              },
              trapAlert:
                "常見陷阱：在「相同氣壓梯度」下，地轉風速 v_g = F_PGF / f 與 sinφ 成反比，因此較低緯度（非赤道）的地轉風速反而比較高緯度更快！"
            },
            {
              title: "高空槽／脊與地面低壓／高壓的對應位置",
              compareTable: {
                headers: ["高空位置", "高空水平輻散／輻合", "對應地面天氣系統"],
                rows: [
                  ["高空槽線前側（東側）", "高空輻散（空氣抽離）", "誘發地面低壓（溫帶氣旋）與鋒面發展"],
                  ["高空槽線後側（西側）", "高空輻合（空氣堆積下沉）", "維持地面冷高壓與晴冷天氣"],
                  ["高空槽線正下方", "無顯著淨輻散", "系統垂直軸線通常向西傾斜（冷心低壓）"]
                ]
              },
              trapAlert:
                "常見陷阱：誤以為地面低壓中心一定在「高空槽正下方」。實際上發展中的溫帶氣旋多位於高空槽「前側（東側）」，藉高空輻散抽吸才能持續加深！"
            }
          ],
          questions: [
            {
              id: "earth-e3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・地轉風方向判斷",
              stem: "北半球某 500 hPa 高空天氣圖上，等高線呈東西走向，且北方等高線高度較低（低壓在北）、南方高度較高（高壓在南）。若忽略摩擦力，該處高空地轉風應為何種風向？",
              options: [
                { label: "A", text: "南風（由南向北吹）" },
                { label: "B", text: "西風（由西向東吹）" },
                { label: "C", text: "東風（由東向西吹）" },
                { label: "D", text: "北風（由北向南吹）" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "高壓在南、低壓在北，故水平氣壓梯度力（PGF）由南指向北。",
                  "北半球地轉風需使科氏力向右偏轉並與 PGF 反向（由北指向南），故氣流由西向東流動，即「西風」。",
                  "亦可用口訣驗證：北半球背風而立，低壓在左（北）、高壓在右（南），面向東方即吹西風。"
                ],
                conceptBasis: "北半球地轉風沿等壓線吹拂，背風而立低壓在左、高壓在右。",
                optionAnalysis: {
                  A: "錯誤：由南向北是氣壓梯度力的方向，未納入科氏力右偏平衡。",
                  B: "正確：由西向東吹拂的西風，其向右的科氏力恰好向南抵銷向北的 PGF。",
                  C: "錯誤：東風在北半球科氏力向北，會與向北的 PGF 同向而無法平衡。",
                  D: "錯誤：由北向南吹與 PGF 方向完全相反。"
                }
              }
            },
            {
              id: "earth-e3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・三胞環流與乾燥帶",
              stem: "世界主要的副熱帶沙漠（如撒哈拉、澳洲內陸）多分布於南北緯 20°～30° 附近，這主要與全球三胞環流中的何種特徵有關？",
              options: [
                { label: "A", text: "哈德雷胞與費雷爾胞交界處形成高壓下沉氣流，空氣絕熱增溫乾燥" },
                { label: "B", text: "赤道熱帶輻合帶（ITCZ）長年滯留於此導致水氣蒸發殆盡" },
                { label: "C", text: "極地胞冷空氣直接吹抵此緯度，抑制水氣生成" },
                { label: "D", text: "盛行西風在此處完全靜止，無法輸送任何水氣" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "赤道上升的暖濕氣流在高空向兩極流動並輻射冷卻，受科氏力偏轉後於南北緯 30° 附近堆積下沉。",
                  "下沉氣流絕熱壓縮增溫，相對濕度大幅下降，形成穩定少雨的副熱帶高壓帶。"
                ],
                conceptBasis: "南北緯 30° 附近為哈德雷胞下沉支，形成副熱帶高壓與乾燥沙漠帶。",
                optionAnalysis: {
                  A: "正確：副熱帶高壓帶長年盛行下沉氣流，絕熱增溫不利成雲致雨。",
                  B: "錯誤：ITCZ 位於赤道附近，是上升多雨帶而非乾燥帶。",
                  C: "錯誤：極地胞位於 60°～90°，不直接控制副熱帶。",
                  D: "錯誤：乾燥主因是下沉增溫抑制對流，而非缺乏水平風速。"
                }
              }
            },
            {
              id: "earth-e3-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算・地轉風速與緯度關係",
              stem: "在高空同一水平氣壓梯度力（PGF 相等）與相同空氣密度條件下，分別比較北緯 30°（sin30° = 0.5）與北緯 60°（sin60° ≈ 0.866）兩處的地轉風速 v_30 與 v_60，下列關係何者正確？",
              options: [
                { label: "A", text: "v_30 較慢，約為 v_60 的 0.58 倍" },
                { label: "B", text: "兩處氣壓梯度力相同，故 v_30 = v_60" },
                { label: "C", text: "v_30 較快，約為 v_60 的 1.73 倍" },
                { label: "D", text: "北緯 60° 位於西風帶，故 v_60 必為 v_30 的 2 倍" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "由地轉風平衡 f v_g = F_PGF，得 v_g = F_PGF / (2Ω sinφ)。",
                  "在 F_PGF 相同時，v_g 與 sinφ 成反比：v_30 / v_60 = sin60° / sin30° = (√3 / 2) / (1 / 2) = √3 ≈ 1.73。"
                ],
                conceptBasis: "同氣壓梯度下，較低緯度因科氏參數 f 較小，需更大風速才能產生足夠科氏力平衡 PGF。",
                optionAnalysis: {
                  A: "錯誤：將反比誤算成正比（0.5 / 0.866 ≈ 0.58）。",
                  B: "錯誤：忽略科氏參數 f 隨緯度改變的影響。",
                  C: "正確：v_30 / v_60 = sin60° / sin30° = √3 ≈ 1.73。",
                  D: "錯誤：公式中為 sinφ 比值而非緯度倍數。"
                }
              }
            },
            {
              id: "earth-e3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・海陸摩擦力差異",
              stem: "強烈颱風自太平洋海面登陸臺灣東岸陸地後，除了水氣供應減少外，地表摩擦力的劇增對颱風近地面風場造成的直接動力效應為何？",
              options: [
                { label: "A", text: "近地面風速增強，風向更趨平行等壓線" },
                { label: "B", text: "近地面風速減弱，風向斜穿等壓線偏向低壓中心的角度增大，加速填塞" },
                { label: "C", text: "科氏力隨摩擦力同步增強，使颱風眼擴大並加深" },
                { label: "D", text: "摩擦力使氣流改由低壓中心向外輻散" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "陸地地形粗糙，地表摩擦力大增，使近地面風速迅速減慢。",
                  "風速減慢導致科氏力減弱，氣壓梯度力相對占優，風向更大幅度斜穿等壓線指向中心，大量空氣湧入使中心氣壓回升（填塞減弱）。"
                ],
                conceptBasis: "摩擦力增大會減弱風速與科氏力，加大跨等壓線入流角，促使低壓系統填塞。",
                optionAnalysis: {
                  A: "錯誤：摩擦力消耗動能使風速減弱且偏離平行等壓線。",
                  B: "正確：風速降、科氏力弱、入流角增大，空氣快速湧入填塞低壓中心。",
                  C: "錯誤：科氏力與風速成正比，風速減慢則科氏力減弱。",
                  D: "錯誤：摩擦力使氣流更偏向低壓（加強輻合），不會變成向外輻散。"
                }
              }
            },
            {
              id: "earth-e3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・高空噴流與民航航線",
              stem: "民航客機自臺北飛往美國洛杉磯（由西向東）的飛行時間，在冬季經常比回程（洛杉磯飛臺北）短上 2 至 3 小時。造成此時間差異最主要的氣象因素為何？",
              options: [
                { label: "A", text: "地球自轉由西向東，飛機逆地球自轉方向飛行較快" },
                { label: "B", text: "冬季東北季風延伸至 12 公里高空形成強勁東風" },
                { label: "C", text: "冬季高空氣壓過低導致飛機引擎推力僅在東向增強" },
                { label: "D", text: "高空副熱帶／極鋒西風噴流在冬季風速極強，去程順風、回程逆風" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "民航機巡航高度約 10～12 km（對流層頂附近），正處於中緯度高空西風噴流核心高度。",
                  "冬季南北溫差最大，西風噴流風速可逾 250～300 km/h，由西向東順風大幅縮短航時。"
                ],
                conceptBasis: "中緯度對流層頂高空盛行強勁西風噴流，且冬季強於夏季。",
                optionAnalysis: {
                  A: "錯誤：大氣隨地球一同自轉，飛行時間差並非地球自轉本身造成。",
                  B: "錯誤：東北季風屬淺薄低層系統（僅約 1～2 km），高空仍為西風。",
                  C: "錯誤：引擎推力與東西航向無關。",
                  D: "正確：對流層頂高空西風噴流冬季最強，使東行順風省時省油。"
                }
              }
            },
            {
              id: "earth-e3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科探究・羅士比波與極端寒潮",
              stem: "近年北半球冬季屢傳極端寒流（如 2016 年霸王級寒流影響臺灣），氣候科學家指出這與北極快速暖化（北極放大效應）改變高空西風噴流形態有關。下列何種噴流變化最容易將極地冷空氣輸送至中低緯度？",
              options: [
                { label: "A", text: "南北溫差增大，噴流變得平直且風速加快" },
                { label: "B", text: "噴流轉變為自東向西吹拂的極地東風" },
                { label: "C", text: "噴流完全消失，高空大氣停止流動" },
                { label: "D", text: "南北溫差減小，噴流風速減弱且羅士比波南北蛇行振幅加大" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "北極暖化速度遠快於中緯度，使高緯與中緯的水平溫度梯度減小，導致高空西風噴流平均風速減弱。",
                  "減弱的噴流更易出現大振幅、移動緩慢的羅士比長波槽脊，深槽大幅南伸將極地冷渦氣團帶往中低緯度。"
                ],
                conceptBasis: "熱力風原理使南北溫差減小時西風減弱，羅士比波大振幅蛇行促成極端寒潮。",
                optionAnalysis: {
                  A: "錯誤：平直強勁的西風噴流反而會把冷空氣鎖在極區內。",
                  B: "錯誤：中緯度高空仍為西風，不會反轉成全面東風。",
                  C: "錯誤：只要仍有緯度溫差，噴流便不會完全消失。",
                  D: "正確：溫差減小使噴流減弱、羅士比波振幅放大，深槽南伸引發寒潮。"
                }
              }
            },
            {
              id: "earth-e3-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 梯度風與高低壓不對稱",
              stem: "[超綱延伸] 觀測全球地面天氣圖可知：熱帶氣旋（低壓）中心附近可出現極度密集的等壓線與每秒逾 60 公尺的狂風，但高壓（反氣旋）中心附近卻幾乎永遠等壓線稀疏、風力微弱。由「梯度風平衡」推論，最核心的動力原因為何？",
              options: [
                { label: "A", text: "高壓反氣旋的氣壓梯度力存在理論上限（F_PGF ≤ f²R / 4），超過即無法維持穩定圓周流" },
                { label: "B", text: "高壓中心沒有科氏力作用，故無法產生風" },
                { label: "C", text: "高壓中心空氣密度為零，無法形成氣壓梯度" },
                { label: "D", text: "高壓中心溫度極低，空氣凍結成固態" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "高壓反氣旋梯度風方程式為 v²/R − f v + F_PGF = 0，視為 v 的一元二次方程式。",
                  "要有實數風速解，判別式 Δ = f² − 4(F_PGF / R) ≥ 0，即 F_PGF ≤ f²R / 4。",
                  "接近中心 R → 0 時，允許的最大氣壓梯度力趨近於 0，故高壓中心必然等壓線稀疏、風勢微弱。"
                ],
                conceptBasis: "反氣旋梯度風平衡判別式限制了高壓中心的氣壓梯度上限。",
                optionAnalysis: {
                  A: "正確：反氣旋向心力由 CF − PGF 提供，二次方程式判別式要求 F_PGF ≤ f²R / 4。",
                  B: "錯誤：只要非赤道且有風速就有科氏力，非科氏力為零所致。",
                  C: "錯誤：高壓中心空氣密度反而略高於低壓中心。",
                  D: "錯誤：大氣在地球溫度條件下不會凍結。"
                }
              }
            },
            {
              id: "earth-e3-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 龍捲風與風切機制",
              stem: "[超綱延伸] 美國中西部大平原是全球龍捲風最頻繁的地區，春季常伴隨壽命達數小時的超級胞雷雨。形成這類具旋轉中尺度氣旋之超級胞，除了高 CAPE 熱力不穩定外，最關鍵的動力條件為何？",
              options: [
                { label: "A", text: "整層大氣風速均勻且無風向變化，以維持雲柱垂直" },
                { label: "B", text: "強烈的近地面輻射逆溫層抑制所有上升氣流" },
                { label: "C", text: "顯著的垂直風切（風速與風向隨高度劇變），產生水平渦管並被上升氣流傾轉" },
                { label: "D", text: "位於赤道無風帶，避免科氏力破壞漏斗結構" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "無垂直風切的雷雨，降水直接落回上升區切斷暖濕供給，很快消散。",
                  "強烈垂直風切一方面使上升區與降水下沉區分離（延長壽命），另一方面產生水平渦度，經上升氣流傾轉與輻合拉伸成為旋轉的中氣旋與龍捲風。"
                ],
                conceptBasis: "垂直風切提供水平渦度來源並分離升降氣流，是超級胞與龍捲風的核心動力條件。",
                optionAnalysis: {
                  A: "錯誤：無風切只會形成短命的單胞熱雷雨，無法組織成超級胞。",
                  B: "錯誤：強逆溫會徹底阻斷對流生成。",
                  C: "正確：垂直風切製造水平渦管，經傾轉與拉伸形成中氣旋與龍捲風。",
                  D: "錯誤：龍捲風盛行於中緯度（如 30°～45°N），非赤道無風帶。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           e3-1-u3  Ch3 衛星遙測、氣象雷達與數值天氣預報
           ================================================================== */
        {
          id: "e3-1-u3",
          gradeId: "e3",
          gradeLabel: "高三",
          semesterId: "e3-1",
          semesterLabel: "三上",
          bookLabel: "進階大氣",
          track: "大氣",
          code: "Ch3",
          title: "衛星遙測、氣象雷達與數值天氣預報",
          subtitle: "可見光／紅外線／水氣雲圖判讀、都卜勒雷達回波與徑向風、系集預報與蝴蝶效應",
          examTags: ["學測素養", "圖表判讀", "雷達回波", "系集預報"],
          summary:
            "建立現代氣象觀測與預報的物理基礎：結合可見光（反照率）與紅外線（雲頂亮溫）衛星雲圖精準辨識高低厚薄雲系；掌握氣象雷達反射率（dBZ）與都卜勒徑向風場判讀劇烈降水與中氣旋；最後深入數值天氣預報的混沌極限（蝴蝶效應）與系集機率預報思維。",
          lessons: {
            basic: {
              focus: "區分同步衛星與繞極衛星軌道特性，並學會交叉判讀可見光與紅外線雲圖",
              keyPoints: [
                {
                  heading: "可見光雲圖 vs. 紅外線雲圖交叉判讀",
                  content:
                    "「可見光雲圖」量測雲層反射太陽光的強度（反照率）：雲越厚越白，但夜間無日照無法使用。「紅外線雲圖」量測雲頂或地表發出的長波輻射（亮溫）：雲頂越高溫度越低，圖上越白，可全天候 24 小時觀測。兩者合看即可區分四種雲：雙白＝深厚積雨雲（對流強）；紅外白、可見光灰暗＝高而薄的卷雲；可見光白、紅外灰暗＝低而厚的層積雲／海霧。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>可見光越白</mtext><mo>⇔</mo><mtext>雲越厚</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>紅外線越白</mtext><mo>⇔</mo><mtext>雲頂越高越冷</mtext></mrow></math>',
                  svgCaption: "可見光（雲厚）與紅外線（雲頂高）四象限交叉判讀積雨雲、卷雲與低層雲",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="可見光與紅外線衛星雲圖四象限判讀圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="82" y="48" width="176" height="84" fill="#e0f2fe" stroke="#94a3b8"/><rect x="258" y="48" width="176" height="84" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="82" y="132" width="176" height="84" fill="#f1f5f9" stroke="#94a3b8"/><rect x="258" y="132" width="176" height="84" fill="#fef3c7" stroke="#94a3b8"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">可見光 vs. 紅外線衛星雲圖交叉判讀</text><text x="44" y="90" font-weight="700" fill="#1d4ed8">紅外白</text><text x="44" y="106" font-size="10" fill="#475569">(高雲冷)</text><text x="44" y="172" font-weight="700" fill="#475569">紅外暗</text><text x="44" y="188" font-size="10" fill="#64748b">(低雲暖)</text><text x="170" y="236" font-weight="700" fill="#475569">可見光灰暗（雲薄）</text><text x="346" y="236" font-weight="700" fill="#1d4ed8">可見光極白（雲厚）</text><text x="170" y="84" font-weight="700" fill="#0369a1">高層薄卷雲</text><text x="170" y="102" font-size="10.5" fill="#334155">雲頂高但透光、少雨</text><text x="346" y="84" font-weight="700" fill="#1d4ed8">深對流積雨雲 (Cb)</text><text x="346" y="102" font-size="10.5" fill="#1e3a8a">又高又厚、強降雨雷暴</text><text x="170" y="168" font-weight="700" fill="#64748b">晴空／極薄低雲</text><text x="170" y="186" font-size="10.5" fill="#475569">高溫地表或海面</text><text x="346" y="168" font-weight="700" fill="#b45309">低層厚層雲／濃霧</text><text x="346" y="186" font-size="10.5" fill="#78350f">雲頂矮暖、易起毛毛雨</text></g></svg>'
                },
                {
                  heading: "同步氣象衛星 vs. 繞極軌道衛星",
                  content:
                    "「地球同步衛星」（如日本向日葵 9 號）位於赤道上空約 35,786 km，公轉週期與地球自轉相同（24 小時），能以每 10 分鐘一次的高時間解析度持續監測同一半球颱風動態，但空間解析度較粗。「繞極軌道衛星」高度僅約 700～900 km，貼近地表掃描南北極，空間解析度極高（數百公尺），適合精細環境監測，但同一地點每日僅通過約兩次。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>同步衛星：</mtext><mi>h</mi><mo>≈</mo><mn>35786</mn><mtext> km</mtext><mspace width="0.5em"/><mo>(</mo><mtext>時間解析度高</mtext><mo>)</mo><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>繞極衛星：</mtext><mi>h</mi><mo>≈</mo><mn>800</mn><mtext> km</mtext><mspace width="0.5em"/><mo>(</mo><mtext>空間解析度高</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "高軌同步衛星定點連續監看與低軌繞極衛星高解析度掃描的軌道對比",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同步衛星與繞極衛星軌道比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="190" cy="142" r="46" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/><ellipse cx="190" cy="142" rx="18" ry="66" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 3"/><ellipse cx="190" cy="142" rx="154" ry="34" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/><rect x="336" y="135" width="16" height="14" rx="2" fill="#d97706"/><rect x="184" y="69" width="12" height="10" rx="2" fill="#16a34a"/><line x1="336" y1="142" x2="236" y2="118" stroke="#f59e0b" stroke-dasharray="3 2"/><line x1="336" y1="142" x2="236" y2="166" stroke="#f59e0b" stroke-dasharray="3 2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">地球同步衛星 vs. 低軌繞極氣象衛星</text><text x="190" y="146" font-weight="700" fill="#1e3a8a">地球</text><text x="190" y="56" font-weight="700" fill="#15803d">繞極衛星 (~800 km)</text><text x="108" y="88" fill="#166534">空間解析度高</text><text x="108" y="104" fill="#166534">每天過境 2 次</text><text x="386" y="122" font-weight="700" fill="#b45309">同步衛星 (35,786 km)</text><text x="386" y="168" fill="#92400e">定點盯住赤道上空</text><text x="386" y="184" fill="#92400e">每 10 分鐘連續掃描</text><text x="240" y="238" fill="#475569">臺灣氣象署即時颱風雲圖主要取自日本同步衛星「向日葵 9 號」</text></g></svg>'
                }
              ],
              quickCheck:
                "水氣頻道雲圖（6.7 μm）可偵測中上對流層（約 300～500 hPa）的水氣分布，即使無雲也能看見高空槽脊與乾濕邊界。"
            },
            standard: {
              focus: "掌握氣象雷達測距原理、回波強度（dBZ）與都卜勒徑向風場判讀",
              keyPoints: [
                {
                  heading: "氣象雷達測距與回波強度（dBZ）",
                  content:
                    "氣象雷達發射微波電磁波脈衝，遇到雨滴、冰雹等降水粒子後散射回波。由電磁波往返時間 Δt 可精確計算雨區距離 R = c Δt / 2。回波強度以對數單位「dBZ」表示：回波功率與雨滴直徑六次方（D⁶）成正比，故大顆冰雹或豪大雨滴會產生極強回波（> 50～60 dBZ，圖上呈紅紫色）。需注意山脈地形阻擋會形成雷達波束遮蔽盲區。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>R</mi><mo>=</mo><mfrac><mrow><mi>c</mi><mspace width="0.2em"/><mi>Δ</mi><mi>t</mi></mrow><mn>2</mn></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>Z</mi><mo>∝</mo><mo>∑</mo><msup><mi>D</mi><mn>6</mn></msup><mspace width="0.6em"/><mo>(</mo><mi>dBZ</mi><mo>=</mo><mn>10</mn><msub><mi>log</mi><mn>10</mn></msub><mi>Z</mi><mo>)</mo></mrow></math>',
                  svgCaption: "雷達發射微波脈衝測距，回波強度 dBZ 與雨滴大小及降雨強度正相關",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氣象雷達測距與回波強度示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="28" y1="214" x2="452" y2="214" stroke="#475569" stroke-width="2"/><polygon points="54,214 68,166 82,214" fill="#64748b"/><circle cx="68" cy="158" r="10" fill="#e2e8f0" stroke="#334155" stroke-width="2"/><path d="M 78 154 L 310 102 L 310 176 L 78 162 Z" fill="#bfdbfe" opacity="0.45"/><path d="M 310 108 Q 332 82 368 92 Q 402 88 408 118 Q 418 144 390 156 L 314 156 Q 294 134 310 108 Z" fill="#94a3b8" stroke="#475569" stroke-width="1.6"/><ellipse cx="356" cy="134" rx="28" ry="16" fill="#dc2626" opacity="0.7"/><rect x="86" y="218" width="60" height="14" fill="#38bdf8"/><rect x="146" y="218" width="60" height="14" fill="#22c55e"/><rect x="206" y="218" width="60" height="14" fill="#eab308"/><rect x="266" y="218" width="60" height="14" fill="#ef4444"/><rect x="326" y="218" width="60" height="14" fill="#9333ea"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">氣象雷達測距 (R = cΔt/2) 與回波強度 (dBZ)</text><text x="68" y="140" font-weight="700" fill="#1e293b">雷達站</text><text x="196" y="120" font-weight="700" fill="#1d4ed8">微波往返距離 2R</text><text x="356" y="76" font-weight="700" fill="#b91c1c">強對流降雨／冰雹區</text><text x="356" y="138" font-weight="700" fill="#ffffff">&gt;55 dBZ</text><text x="116" y="246" font-size="9.5" fill="#0369a1">15 小雨</text><text x="176" y="246" font-size="9.5" fill="#15803d">30 中雨</text><text x="236" y="246" font-size="9.5" fill="#a16207">40 大雨</text><text x="296" y="246" font-size="9.5" fill="#b91c1c">50 豪雨</text><text x="356" y="246" font-size="9.5" fill="#7e22ce">60+ 冰雹</text></g></svg>'
                },
                {
                  heading: "都卜勒雷達徑向風場與雙極化雷達",
                  content:
                    "都卜勒氣象雷達透過回波頻率偏移，能偵測降水粒子「沿雷達視線方向」的移動速率（徑向風 v_r）：朝雷達而來為負值（通常標綠色／藍色）、遠離雷達為正值（標紅色／黃色）；若風向與雷達波束垂直則測得 0 m/s（零速線）。當圖上出現相鄰的正負徑向風偶極對，即代表強烈旋轉的中尺度氣旋或龍捲風特徵！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mi>f</mi><mo>=</mo><mo>−</mo><mfrac><mrow><mn>2</mn><msub><mi>v</mi><mi>r</mi></msub></mrow><mi>λ</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>v</mi><mi>r</mi></msub><mo>=</mo><mi>v</mi><mi>cos</mi><mi>θ</mi></mrow></math>',
                  svgCaption: "都卜勒徑向風圖：朝雷達為綠（負）、離雷達為紅（正），相鄰紅綠偶極代表強烈旋轉渦旋",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="都卜勒雷達徑向風與中氣旋偶極示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="150" cy="144" r="72" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8"/><path d="M 150 72 A 72 72 0 0 0 150 216 Z" fill="#bbf7d0" opacity="0.85"/><path d="M 150 72 A 72 72 0 0 1 150 216 Z" fill="#fecaca" opacity="0.85"/><line x1="150" y1="72" x2="150" y2="216" stroke="#475569" stroke-width="2" stroke-dasharray="4 3"/><circle cx="150" cy="144" r="5" fill="#0f172a"/><rect x="274" y="64" width="176" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/><circle cx="342" cy="140" r="22" fill="#22c55e" opacity="0.75"/><circle cx="386" cy="140" r="22" fill="#ef4444" opacity="0.75"/><path d="M 342 114 Q 364 98 386 114" fill="none" stroke="#1e293b" stroke-width="2"/><path d="M 386 166 Q 364 182 342 166" fill="none" stroke="#1e293b" stroke-width="2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">都卜勒雷達徑向風判讀（均勻西風 vs. 旋轉中氣旋）</text><text x="150" y="60" font-weight="700" fill="#334155">均勻西風（由左吹向右）</text><text x="112" y="148" font-weight="700" fill="#15803d">吹向雷達</text><text x="112" y="164" fill="#166534">vr &lt; 0</text><text x="188" y="148" font-weight="700" fill="#b91c1c">遠離雷達</text><text x="188" y="164" fill="#991b1b">vr &gt; 0</text><text x="150" y="236" fill="#475569">中線為零速線 (vr = 0)</text><text x="362" y="86" font-weight="700" fill="#7c3aed">中氣旋速度偶極</text><text x="342" y="144" font-weight="700" fill="#ffffff">入</text><text x="386" y="144" font-weight="700" fill="#ffffff">出</text><text x="362" y="204" fill="#475569">紅綠緊鄰＝逆時針強旋轉</text></g></svg>'
                }
              ],
              quickCheck:
                "都卜勒雷達無法直接測得垂直於波束方向的切向風速，僅能測出沿雷達視線方向的徑向分量。"
            },
            advanced: {
              focus: "[超綱延伸] 認識數值天氣預報原始方程、混沌蝴蝶效應與系集預報（Ensemble）",
              keyPoints: [
                {
                  heading: "[超綱延伸] 數值天氣預報（NWP）與資料同化",
                  content:
                    "現代天氣預報是將大氣視為流體，在三維網格上求解流體力學與熱力學原始方程組（動量方程、連續方程、熱力學方程、狀態方程與水氣方程）。由於氣象觀測點分布不均且有誤差，模式啟動前須先進行「資料同化（Data Assimilation）」，融合衛星、雷達、探空與地面測站資料，以求取最佳初始場。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mrow><mi>d</mi><mover><mi>V</mi><mo>→</mo></mover></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mo>−</mo><mfrac><mn>1</mn><mi>ρ</mi></mfrac><mo>∇</mo><mi>P</mi><mo>−</mo><mn>2</mn><mover><mi>Ω</mi><mo>→</mo></mover><mo>×</mo><mover><mi>V</mi><mo>→</mo></mover><mo>+</mo><mover><mi>g</mi><mo>→</mo></mover><mo>+</mo><mover><mi>F</mi><mo>→</mo></mover></mrow></math>',
                  svgCaption: "數值天氣預報流程：多源觀測資料同化產出初始場，經網格原始方程時間積分產出預報",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="數值天氣預報與資料同化流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-1-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="72" width="106" height="116" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/><rect x="156" y="72" width="106" height="116" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="288" y="72" width="166" height="116" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><line x1="130" y1="130" x2="152" y2="130" stroke="#2563eb" stroke-width="2.2" marker-end="url(#earth-e3-1-u3-a1-arr)"/><line x1="262" y1="130" x2="284" y2="130" stroke="#2563eb" stroke-width="2.2" marker-end="url(#earth-e3-1-u3-a1-arr)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 數值天氣預報（NWP）運作架構</text><text x="77" y="96" font-weight="700" fill="#0369a1">全球多源觀測</text><text x="77" y="122" fill="#334155">衛星・雷達</text><text x="77" y="140" fill="#334155">探空・浮標</text><text x="77" y="158" fill="#334155">地面測站</text><text x="209" y="96" font-weight="700" fill="#b45309">資料同化</text><text x="209" y="124" fill="#78350f">修正觀測誤差</text><text x="209" y="144" fill="#78350f">建立三維網格</text><text x="209" y="164" fill="#78350f">最佳初始場</text><text x="371" y="96" font-weight="700" fill="#15803d">超級電腦數值積分</text><text x="371" y="124" fill="#166534">流體力學與熱力學方程</text><text x="371" y="144" fill="#166534">＋次網格物理參數化</text><text x="371" y="164" fill="#166534">(雲微物理、輻射、對流)</text><text x="240" y="224" fill="#475569">網格越細（如 1–3 km）越能解析臺灣陡峭地形，但計算量呈三次方暴增</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 混沌理論（蝴蝶效應）與系集預報",
                  content:
                    "羅倫茲（Lorenz）於 1963 年發現大氣屬高度非線性混沌系統：初始條件極微小的觀測誤差，會隨時間呈指數放大，使單一確定性逐日天氣預報存在約 10～14 天的理論可預報極限。因此現代氣象中心改採「系集預報（Ensemble Forecast）」：對初始場施加數十組微小擾動同時運算，若各成員路徑集中則預報信心高，若呈扇形大幅發散（如颱風路徑潛勢圈擴大）則代表不確定性高。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>δ</mi><mo>(</mo><mi>t</mi><mo>)</mo><mo>≈</mo><msub><mi>δ</mi><mn>0</mn></msub><msup><mi>e</mi><mrow><mi>λ</mi><mi>t</mi></mrow></msup><mspace width="0.8em"/><mo>(</mo><mtext>正李亞普諾夫指數 </mtext><mi>λ</mi><mo>&gt;</mo><mn>0</mn><mtext> 導致混沌發散</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "系集預報各成員路徑：早期集中（高信心）、數日後分歧發散形成機率潛勢圈",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="系集預報颱風路徑發散示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M 76 168 Q 186 148 398 62" fill="none" stroke="#93c5fd" stroke-width="1.6"/><path d="M 76 168 Q 186 152 406 96" fill="none" stroke="#93c5fd" stroke-width="1.6"/><path d="M 76 168 Q 192 158 412 132" fill="none" stroke="#2563eb" stroke-width="2.8"/><path d="M 76 168 Q 192 166 406 172" fill="none" stroke="#93c5fd" stroke-width="1.6"/><path d="M 76 168 Q 186 176 394 206" fill="none" stroke="#93c5fd" stroke-width="1.6"/><circle cx="76" cy="168" r="6" fill="#dc2626"/><circle cx="206" cy="158" r="18" fill="#dbeafe" opacity="0.5" stroke="#2563eb" stroke-dasharray="3 2"/><circle cx="384" cy="134" r="56" fill="#dbeafe" opacity="0.35" stroke="#2563eb" stroke-dasharray="4 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 混沌誤差放大與颱風系集預報</text><text x="76" y="196" font-weight="700" fill="#b91c1c">初始位置</text><text x="76" y="212" fill="#64748b">(微小擾動)</text><text x="206" y="128" font-weight="700" fill="#1d4ed8">24h 潛勢圈小</text><text x="206" y="198" fill="#1e3a8a">路徑集中・高信心</text><text x="384" y="60" font-weight="700" fill="#1d4ed8">120h 潛勢圈擴大</text><text x="384" y="212" fill="#475569">藍粗線為系集平均路徑</text><text x="240" y="242" fill="#475569">氣象署颱風「70% 機率潛勢圈」代表中心有 70% 機率落於圈內，非暴風半徑！</text></g></svg>'
                }
              ],
              quickCheck:
                "氣候預報（數十年平均趨勢）不同於逐日天氣預報，前者由溫室氣體等邊界條件強制驅動，因此不受 14 天混沌極限限制。"
            }
          },
          confusions: [
            {
              title: "可見光雲圖 vs. 紅外線雲圖之「白色」意義",
              compareTable: {
                headers: ["雲圖種類", "偵測物理量", "呈現極白色代表意義", "夜間能否觀測"],
                rows: [
                  ["可見光雲圖", "太陽反射光（反照率）", "雲層厚實（低層濃霧也很白）", "不能（夜間全黑）"],
                  ["紅外線雲圖", "雲頂長波輻射（亮溫）", "雲頂高度高、溫度極低（薄卷雲也很白）", "可以（24 小時全天候）"]
                ]
              },
              trapAlert:
                "常見陷阱：看到紅外線雲圖一片雪白就斷定會下暴雨！若是「紅外白、可見光灰暗」，那只是高空冰晶組成的薄卷雲，地面幾乎不會下雨。"
            },
            {
              title: "颱風路徑潛勢圈 vs. 暴風圈（七級風暴風半徑）",
              compareTable: {
                headers: ["名詞", "定義與意義", "隨預報時間增長之變化"],
                rows: [
                  ["70% 路徑潛勢圈", "預報颱風「中心」有 70% 機率落入的誤差範圍", "時間越長誤差越大，圓圈顯著擴大"],
                  ["暴風圈", "颱風實際風速達七級風（≥ 14 m/s）的空間範圍", "取決於颱風自身環流結構，不會單純因預報拉長而膨脹"]
                ]
              },
              trapAlert:
                "常見陷阱：以為預報圖上 5 天後的超大圓圈代表「颱風變大到整個太平洋都是暴風圈」。那只是中心位置的不確定性誤差圈！"
            }
          ],
          questions: [
            {
              id: "earth-e3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・衛星雲圖交叉判讀",
              stem: "某日下午 2 時，氣象員同時檢視臺灣上空的可見光與紅外線衛星雲圖，發現東北部外海有一片雲系在「紅外線雲圖呈亮白色」，但在「可見光雲圖呈淡灰色半透明」。請問該雲系最可能為何種雲？",
              options: [
                { label: "A", text: "高而薄的卷雲" },
                { label: "B", text: "深厚劇烈對流的積雨雲" },
                { label: "C", text: "低而厚的海面層雲或濃霧" },
                { label: "D", text: "晴朗無雲的深藍色海面" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "紅外線雲圖亮白 → 雲頂溫度極低、高度很高。",
                  "可見光雲圖淡灰半透明 → 反射陽光弱、雲層很薄。",
                  "「高而薄」即為高空冰晶組成的卷雲。"
                ],
                conceptBasis: "紅外線看雲頂高度（溫度），可見光看雲層厚度（反照率）。",
                optionAnalysis: {
                  A: "正確：高空卷雲雲頂冷（紅外白）但厚度薄（可見光暗灰）。",
                  B: "錯誤：積雨雲又高又厚，兩張雲圖皆應呈極亮白色。",
                  C: "錯誤：低層厚雲在可見光極白，但雲頂暖故在紅外線偏灰暗。",
                  D: "錯誤：晴空海面在兩張雲圖中皆呈深暗色。"
                }
              }
            },
            {
              id: "earth-e3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・氣象衛星軌道比較",
              stem: "欲對接近臺灣的颱風進行每 10 分鐘一次的連續動態追蹤，同時又想在災後取得數百公尺級高空間解析度的山坡地坍方影像，分別應優先選用何種軌道衛星？",
              options: [
                { label: "A", text: "連續追蹤用繞極衛星；高解析坍方影像用同步衛星" },
                { label: "B", text: "兩者皆須使用高度 36,000 公里的同步衛星" },
                { label: "C", text: "連續追蹤用地球同步衛星；高解析坍方影像用低軌繞極衛星" },
                { label: "D", text: "兩者皆須使用高度 800 公里的繞極衛星" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "同步衛星相對地表靜止，能以極高時間頻率（每 10 分鐘）連續監控同一區域颱風移動。",
                  "低軌繞極衛星距離地表僅約數百公里，鏡頭更接近地面，空間解析度遠優於高軌同步衛星。"
                ],
                conceptBasis: "同步衛星勝在時間解析度與定點連續監測；繞極衛星勝在空間解析度。",
                optionAnalysis: {
                  A: "錯誤：兩者特性完全顛倒。",
                  B: "錯誤：同步衛星距地表過遠，無法分辨數十至數百公尺級坍方細節。",
                  C: "正確：同步衛星負責高頻動態追蹤，繞極衛星負責高空間解析遙測。",
                  D: "錯誤：單顆繞極衛星每日僅通過同一地點約兩次，無法每 10 分鐘連續監控。"
                }
              }
            },
            {
              id: "earth-e3-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算・氣象雷達測距",
              stem: "五分山氣象雷達發射一束微波電磁波（波速 c = 3.0 × 10⁸ m/s），經 0.0012 秒後接收到東方海面某颱風眼牆傳回的回波訊號。請問該眼牆雨帶距離雷達站約多少公里？",
              options: [
                { label: "A", text: "90 km" },
                { label: "B", text: "180 km" },
                { label: "C", text: "360 km" },
                { label: "D", text: "720 km" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "雷達回波歷經「去程＋回程」，總路徑為 2R = c Δt。",
                  "代入數據：R = (3.0 × 10⁸ × 0.0012) / 2 = 1.8 × 10⁵ m = 180 km。"
                ],
                conceptBasis: "電磁波雙程測距公式 R = c Δt / 2。",
                optionAnalysis: {
                  A: "錯誤：多除以一次 2。",
                  B: "正確：R = 3×10⁸ × 1.2×10⁻³ / 2 = 180 km。",
                  C: "錯誤：忘記除以 2，算成了往返總距離 360 km。",
                  D: "錯誤：誤將往返距離再乘以 2。"
                }
              }
            },
            {
              id: "earth-e3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・雷達回波與地形遮蔽",
              stem: "臺灣在五分山、花蓮、七股與墾丁設有四座主要氣象雷達站，而非僅在中央山脈西側設立單一雷達站。從電磁波傳播與臺灣地理特徵考量，多站佈建最主要的物理理由為何？",
              options: [
                { label: "A", text: "微波幾乎沿直線傳播，中央山脈會嚴重遮蔽低空雷達波束形成觀測盲區" },
                { label: "B", text: "雷達波只能在水氣飽和處傳播，無法穿過乾燥陸地" },
                { label: "C", text: "單一雷達的微波會被地磁場偏轉至外太空" },
                { label: "D", text: "單一雷達無法量測 dBZ 數值，必須四站平均才有效" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "氣象雷達使用的微波波長僅數公分至十公分，繞射能力弱，幾乎沿直線傳播。",
                  "高聳的中央山脈會阻擋低仰角波束，造成山脈另一側低空降雨無法被觀測，故須在東西南北多點佈建互補。"
                ],
                conceptBasis: "雷達微波近似直線傳播，受地形阻擋與地球曲率影響而須多站組網。",
                optionAnalysis: {
                  A: "正確：山脈阻擋低層雷達波束形成地形遮蔽，多站組網可消除盲區。",
                  B: "錯誤：微波在乾燥空氣中傳播損耗更小，並非只能在飽和區傳播。",
                  C: "錯誤：電磁波不帶電，不受地球磁場洛倫茲力偏轉。",
                  D: "錯誤：單一雷達即可獨立量測反射率 dBZ。"
                }
              }
            },
            {
              id: "earth-e3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科探究・都卜勒徑向風判讀",
              stem: "某都卜勒氣象雷達進行水平環狀掃描，定義「朝向雷達」之徑向風為負（綠色）、「遠離雷達」為正（紅色）。若當時雷達上空為均勻一致的「正南風」（由南向北吹），請問雷達螢幕上的零速線（v_r = 0）與南側顏色應分別為何？",
              options: [
                { label: "A", text: "零速線呈南北向；雷達南側呈紅色" },
                { label: "B", text: "零速線呈東西向；雷達南側呈紅色" },
                { label: "C", text: "零速線呈南北向；雷達南側呈綠色" },
                { label: "D", text: "零速線呈東西向；雷達南側呈綠色" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "均勻南風由南向北吹：在雷達正南方的雨滴正「朝向雷達」移動，故徑向風為負（綠色）；正北方則遠離雷達（紅色）。",
                  "在雷達正東方與正西方，風向（向北）與雷達視線（向東／向西）互相垂直，徑向分量為 0，故零速線呈「東西向」。"
                ],
                conceptBasis: "徑向風 v_r = v cosθ，與風向垂直的方位構成零速線。",
                optionAnalysis: {
                  A: "錯誤：零速線方向與南側正負號皆誤判。",
                  B: "錯誤：雷達南側吹南風是朝向雷達而來，應為綠色而非紅色。",
                  C: "錯誤：零速線應垂直於南北向風場，即呈東西向。",
                  D: "正確：東西向視線與南風垂直為零速線，南側風朝雷達吹為綠色。"
                }
              }
            },
            {
              id: "earth-e3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・雷達回波與雨滴尺寸",
              stem: "氣象雷達反射率因子 Z 與單位體積內水滴直徑的六次方總和（ΣD⁶）成正比。假設甲雲團單位體積內有 64 顆直徑 1 mm 的小雨滴，乙雲團單位體積內僅有 1 顆直徑 2 mm 的大雨滴（兩者總含水量不同）。請問甲、乙兩雲團的雷達反射率 Z 之比值 Z_甲 : Z_乙 為何？",
              options: [
                { label: "A", text: "64 : 1" },
                { label: "B", text: "1 : 1" },
                { label: "C", text: "8 : 1" },
                { label: "D", text: "1 : 64" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "甲雲團：Z_甲 ∝ 64 × 1⁶ = 64。",
                  "乙雲團：Z_乙 ∝ 1 × 2⁶ = 64。",
                  "兩者比值 Z_甲 : Z_乙 = 64 : 64 = 1 : 1。這說明少量大顆冰雹或大雨滴就能產生極強雷達回波！"
                ],
                conceptBasis: "瑞利散射下雷達反射率 Z ∝ ΣD⁶，對大粒徑降水極為敏感。",
                optionAnalysis: {
                  A: "錯誤：僅比較顆粒數目，忽略直徑六次方效應。",
                  B: "正確：64 × 1⁶ = 1 × 2⁶ = 64，兩者反射率相等。",
                  C: "錯誤：誤以直徑三次方（體積）計算（64 : 8 = 8 : 1）。",
                  D: "錯誤：倒置了比值關係。"
                }
              }
            },
            {
              id: "earth-e3-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 混沌與天氣預報極限",
              stem: "[超綱延伸] 即使未來超級電腦算力提升一百萬倍、全球測站密度增加一千倍，科學家仍認為「精準預報 30 天後某日上午臺北是否下雷陣雨」幾乎不可能達成。此預報極限最根本的科學原因為何？",
              options: [
                { label: "A", text: "大氣流體方程未知，科學界尚未寫出控制大氣運動的物理定律" },
                { label: "B", text: "衛星無法觀測海洋上空的氣溫與氣壓" },
                { label: "C", text: "大氣為非線性混沌系統，任何微小的初始觀測誤差皆會隨時間指數放大" },
                { label: "D", text: "太陽輻射每 14 天就會發生一次無法預測的劇烈隨機停擺" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "大氣遵循已知的流體力學與熱力學方程，但因非線性平流與多尺度交互作用而呈現混沌特性（蝴蝶效應）。",
                  "觀測永遠無法達到無限精確，微小初始誤差在約 10～14 天內便會指數成長至與天氣系統同量級，使單一確定性逐日預報失效。"
                ],
                conceptBasis: "羅倫茲混沌理論揭示確定性逐日天氣預報存在約兩週的內在可預報極限。",
                optionAnalysis: {
                  A: "錯誤：控制大氣的原始方程組早已完備。",
                  B: "錯誤：衛星與浮標已能提供全球海洋觀測資料。",
                  C: "正確：非線性混沌系統對初始條件高度敏感，微小誤差指數發散。",
                  D: "錯誤：太陽常數非常穩定，並無 14 天停擺現象。"
                }
              }
            },
            {
              id: "earth-e3-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 系集預報判讀",
              stem: "[超綱延伸] 某颱風目前位於菲律賓東方海面，氣象署檢視 50 個系集預報成員 4 天後的預測位置，發現約 25 個成員指向巴士海峽西行、另外 25 個成員卻大角度北轉直撲琉球群島（呈現雙峰分布）。面對此系集結果，下列解讀何者最為科學？",
              options: [
                { label: "A", text: "直接取 50 個成員的幾何平均位置（臺灣中央），認定颱風必定登陸臺灣中部" },
                { label: "B", text: "代表颱風將於 4 天後分裂為兩個獨立颱風分別前往巴士海峽與琉球" },
                { label: "C", text: "代表數值模式發生程式當機，應完全捨棄系集預報改用經驗猜測" },
                { label: "D", text: "代表目前預報存在高度分歧（雙峰不確定性），單看系集平均反而可能落在低機率區，須持續追蹤關鍵引導氣流" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "系集預報出現「雙峰分歧」通常反映太平洋高壓強弱或西風槽深淺正處於臨界點。",
                  "此時簡單取算術平均會落在兩群路徑之間（實際上極少成員經過的區域），正確做法是呈現高不確定性與兩種情境機率，並隨新觀測同化更新。"
                ],
                conceptBasis: "系集預報的價值在於量化不確定性與辨識多重可能情境，避免盲信單一平均線。",
                optionAnalysis: {
                  A: "錯誤：雙峰分布的平均值往往落在實際發生機率很低的中間地帶，極易誤導。",
                  B: "錯誤：不同成員代表同一颱風的「不同可能路徑」，並非颱風實體分裂。",
                  C: "錯誤：雙峰分歧正是系集預報成功捕捉不確定性的表現，非程式當機。",
                  D: "正確：雙峰分歧顯示系統對引導氣流極敏感，應關注情境機率與後續同化更新。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "e3-2",
      semesterLabel: "三下",
      bookTitle: "海洋科學、臺灣環境與地球系統永續",
      units: [
        /* ==================================================================
           e3-2-u1  Ch4 物理海洋學進階、艾克曼傳輸與海洋化學
           ================================================================== */
        {
          id: "e3-2-u1",
          gradeId: "e3",
          gradeLabel: "高三",
          semesterId: "e3-2",
          semesterLabel: "三下",
          bookLabel: "海洋系統",
          track: "海洋系統",
          code: "Ch4",
          title: "物理海洋學進階、艾克曼傳輸與海洋化學",
          subtitle: "艾克曼螺線與海岸湧升、地轉流與西邊界強化、淺水／深水波與海嘯波速、海洋酸化與 CCD",
          examTags: ["學測探究", "分科必考", "湧升流", "海嘯波速與海洋酸化"],
          summary:
            "從風應力與科氏力平衡切入，剖析艾克曼螺線、淨傳輸與海岸湧升流漁場機制，並解釋黑潮等西邊界流為何深、窄、快；進一步推導深水波與淺水波（海嘯）的波速與淺化效應，並探討海洋吸收人為 CO₂ 所引發的海洋酸化與碳酸鈣補償深度（CCD）上移危機。",
          lessons: {
            basic: {
              focus: "掌握艾克曼螺線與淨傳輸方向，理解海岸湧升流形成原因與漁場分布",
              keyPoints: [
                {
                  heading: "艾克曼螺線與艾克曼淨傳輸",
                  content:
                    "風吹拂海面時，表層海水受風應力拖曳並受地球自轉科氏力影響，在北半球向右偏離風向約 45°（南半球向左偏 45°）。表層水再透過黏滯摩擦力拖動下層水，使流速隨深度遞減且方向持續向右偏轉，形成「艾克曼螺線」。將整個受風影響層（約 100 m 厚）的水平水體流量積分，其「淨傳輸方向」在北半球恰垂直於風向向右 90°（南半球向左 90°）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>北半球表層流：風向右偏 </mtext><mn>45</mn><mo>°</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>艾克曼淨傳輸：風向右偏 </mtext><mn>90</mn><mo>°</mo></mrow></math>',
                  svgCaption: "北半球艾克曼螺線：流速隨深度減弱並持續右偏，整層淨水體輸送垂直風向右 90°",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北半球艾克曼螺線與淨傳輸示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u1-b1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker><marker id="earth-e3-2-u1-b1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="earth-e3-2-u1-b1-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#16a34a"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="150" y1="62" x2="150" y2="218" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="150" y1="126" x2="150" y2="54" stroke="#dc2626" stroke-width="2.8" marker-end="url(#earth-e3-2-u1-b1-arrR)"/><line x1="150" y1="126" x2="214" y2="82" stroke="#0284c7" stroke-width="2.5" marker-end="url(#earth-e3-2-u1-b1-arrB)"/><line x1="150" y1="148" x2="218" y2="148" stroke="#0284c7" stroke-width="2.2" marker-end="url(#earth-e3-2-u1-b1-arrB)"/><line x1="150" y1="172" x2="190" y2="196" stroke="#0284c7" stroke-width="1.8" marker-end="url(#earth-e3-2-u1-b1-arrB)"/><line x1="150" y1="196" x2="128" y2="206" stroke="#0284c7" stroke-width="1.5" marker-end="url(#earth-e3-2-u1-b1-arrB)"/><line x1="274" y1="134" x2="414" y2="134" stroke="#16a34a" stroke-width="3.2" marker-end="url(#earth-e3-2-u1-b1-arrG)"/><line x1="274" y1="134" x2="274" y2="66" stroke="#dc2626" stroke-width="2.4" marker-end="url(#earth-e3-2-u1-b1-arrR)"/><rect x="274" y="118" width="16" height="16" fill="none" stroke="#475569" stroke-width="1.4"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">北半球艾克曼螺線與 90° 淨水體傳輸</text><text x="114" y="76" font-weight="700" fill="#dc2626">風向</text><text x="206" y="70" font-weight="700" fill="#0369a1">表層流 (右偏 45°)</text><text x="96" y="168" fill="#475569">深度愈深</text><text x="96" y="184" fill="#475569">流速愈慢且右偏</text><text x="316" y="80" font-weight="700" fill="#dc2626">風向</text><text x="360" y="122" font-weight="700" fill="#15803d">艾克曼淨傳輸 (右偏 90°)</text><text x="360" y="164" fill="#475569">南半球則改為向左偏 90°</text><text x="240" y="238" fill="#475569">艾克曼層厚度約 50～150 m，是連接大氣風場與大洋環流的關鍵橋梁</text></g></svg>'
                },
                {
                  heading: "海岸湧升流（Upwelling）與世界級漁場",
                  content:
                    "當盛行風平行於海岸線吹拂，且艾克曼淨傳輸恰好將表層海水「推離海岸」時（如北半球大陸西岸吹北風、南半球祕魯沿岸吹東南信風），深層低溫且富含硝酸鹽、磷酸鹽等營養鹽的海水便會向上湧升補充，促使浮游植物大增，造就世界著名漁場與沿岸涼霧氣候。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>離岸艾克曼傳輸</mtext><mo>→</mo><mtext>深層冷水湧升</mtext><mo>→</mo><mtext>高營養鹽＋高初級生產力</mtext></mrow></math>',
                  svgCaption: "北半球大陸西岸吹北風使艾克曼淨傳輸離岸，觸發深層低溫高營養鹽海水湧升",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海岸湧升流與艾克曼離岸傳輸示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u1-b2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker><marker id="earth-e3-2-u1-b2-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="100" width="310" height="124" fill="#e0f2fe"/><polygon points="340,70 450,70 450,224 280,224 340,100" fill="#d6d3d1" stroke="#78716c" stroke-width="1.8"/><line x1="30" y1="100" x2="340" y2="100" stroke="#0284c7" stroke-width="2"/><line x1="286" y1="112" x2="110" y2="112" stroke="#0284c7" stroke-width="2.8" marker-end="url(#earth-e3-2-u1-b2-arrB)"/><path d="M 274 206 Q 294 166 302 122" fill="none" stroke="#0d9488" stroke-width="2.8" marker-end="url(#earth-e3-2-u1-b2-arrG)"/><path d="M 244 206 Q 264 166 272 128" fill="none" stroke="#0d9488" stroke-width="2.4" marker-end="url(#earth-e3-2-u1-b2-arrG)"/><circle cx="386" cy="94" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="386" cy="94" r="4" fill="#dc2626"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">海岸湧升流（以北半球大陸西岸吹北風為例）</text><text x="392" y="60" font-weight="700" fill="#57534e">大陸西岸 (如加州)</text><text x="386" y="126" font-weight="700" fill="#dc2626">北風 (射出紙面)</text><text x="192" y="90" font-weight="700" fill="#0369a1">艾克曼淨傳輸（向右離岸）</text><text x="176" y="176" font-weight="700" fill="#0f766e">深層冷水湧升補充</text><text x="176" y="194" fill="#115e59">帶上豐富硝酸鹽・磷酸鹽</text><text x="240" y="242" fill="#475569">若風向反轉使水體向岸堆積，則轉為「沉降流（Downwelling）」，漁獲驟減</text></g></svg>'
                }
              ],
              quickCheck:
                "聖嬰年東南信風減弱，祕魯沿岸離岸艾克曼傳輸與湧升流大幅衰退，表層水溫升高且營養鹽銳減，導致祕魯鯷魚漁場崩潰。"
            },
            standard: {
              focus: "區分深水波與淺水波（海嘯）波速公式與淺化現象，理解西邊界強化（黑潮）",
              keyPoints: [
                {
                  heading: "深水波 vs. 淺水波（海嘯波速與淺化效應）",
                  content:
                    "依水深 d 與波長 λ 的比值，海浪分為「深水波（d > λ/2）」與「淺水波（d < λ/20）」。深水波波速僅與波長有關（v = √(gλ / 2π)，長波跑得快，會發生頻散）；淺水波波速則僅與水深有關（v = √(gd)）。海嘯波長動輒 100～200 km，即使在 4000 m 深的大洋中仍滿足 d < λ/20，屬於典型淺水波！大洋中波速高達 ~200 m/s（~720 km/h）而波高不到 1 m；進入淺海後水深驟減、波速變慢、波長縮短，能量集中使波高暴增（淺化效應）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>深水波：</mtext><msub><mi>v</mi><mtext>深</mtext></msub><mo>=</mo><msqrt><mfrac><mrow><mi>g</mi><mi>λ</mi></mrow><mrow><mn>2</mn><mi>π</mi></mrow></mfrac></msqrt><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>淺水波 (海嘯)：</mtext><msub><mi>v</mi><mtext>淺</mtext></msub><mo>=</mo><msqrt><mrow><mi>g</mi><mi>d</mi></mrow></msqrt></mrow></math>',
                  svgCaption: "海嘯自深海傳向淺海：水深變淺導致波速減慢、波長壓縮、波高劇增（淺化效應）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海嘯淺化效應與波速變化示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="24,218 220,218 456,120 456,218" fill="#cbd5e1" stroke="#64748b" stroke-width="1.8"/><path d="M 24 128 Q 74 120 124 128 T 224 128 Q 258 112 292 128 Q 320 96 348 128 Q 368 74 390 124 L 420 124" fill="none" stroke="#0284c7" stroke-width="2.8"/><line x1="24" y1="128" x2="420" y2="128" stroke="#94a3b8" stroke-dasharray="4 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">海嘯屬於「淺水波」：大洋極速 vs. 近岸淺化巨浪</text><text x="116" y="76" font-weight="700" fill="#0369a1">大洋深海 (d ≈ 4000 m)</text><text x="116" y="94" fill="#334155">v = √(gd) ≈ 200 m/s</text><text x="116" y="110" fill="#334155">波長 λ ≈ 150 km，波高 &lt; 1 m</text><text x="346" y="64" font-weight="700" fill="#dc2626">近岸淺海 (d ≈ 10 m)</text><text x="346" y="80" fill="#b91c1c">v ≈ 10 m/s，波長驟縮</text><text x="386" y="158" font-weight="700" fill="#b91c1c">能量集中</text><text x="386" y="174" fill="#991b1b">波高暴增</text><text x="240" y="242" fill="#475569">海嘯波速隨水深變淺而減慢，但週期 T 保持不變，故波長 λ = vT 隨之縮短</text></g></svg>'
                },
                {
                  heading: "海洋地轉流與西邊界強化（黑潮、墨西哥灣流）",
                  content:
                    "副熱帶大洋環流（Gyre）在信風與西風夾擊下，艾克曼淨傳輸將海水向環流中心堆積成微凸的「水丘」（高出周圍約 1 m）。水體受重力（水平壓力梯度力）向外滑落並與科氏力平衡，形成順時針繞行水丘的「海洋地轉流」。因科氏參數 f 隨緯度增加（β 效應），大洋水丘中心向西偏移，使大洋西側（如黑潮、墨西哥灣流）水流被擠壓得既深、窄又快，稱「西邊界強化」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>g</mi><mfrac><mrow><mi>Δ</mi><mi>h</mi></mrow><mrow><mi>Δ</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mi>f</mi><msub><mi>v</mi><mi>g</mi></msub><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>西邊界流（黑潮）：窄、深、快、暖</mtext></mrow></math>',
                  svgCaption: "北太平洋副熱帶環流水丘偏西，造成西側黑潮窄而急、東側加州涼流寬而緩",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北太平洋西邊界強化與黑潮示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u1-s2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="earth-e3-2-u1-s2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="46" width="44" height="176" rx="4" fill="#d6d3d1" stroke="#78716c"/><rect x="402" y="46" width="44" height="176" rx="4" fill="#d6d3d1" stroke="#78716c"/><rect x="78" y="46" width="324" height="176" fill="#eff6ff" stroke="#93c5fd"/><ellipse cx="192" cy="134" rx="50" ry="42" fill="#dbeafe" stroke="#2563eb" stroke-dasharray="4 3"/><ellipse cx="208" cy="134" rx="108" ry="64" fill="none" stroke="#60a5fa" stroke-dasharray="4 3"/><path d="M 96 196 L 96 72" fill="none" stroke="#dc2626" stroke-width="3.6" marker-end="url(#earth-e3-2-u1-s2-arrR)"/><path d="M 116 64 L 348 64" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#earth-e3-2-u1-s2-arrB)"/><path d="M 374 82 L 374 188" fill="none" stroke="#0284c7" stroke-width="2" marker-end="url(#earth-e3-2-u1-s2-arrB)"/><path d="M 348 206 L 122 206" fill="none" stroke="#64748b" stroke-width="2" marker-end="url(#earth-e3-2-u1-s2-arrB)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">副熱帶環流地轉平衡與西邊界強化</text><text x="56" y="138" font-weight="700" fill="#44403c">亞洲</text><text x="424" y="138" font-weight="700" fill="#44403c">北美</text><text x="192" y="132" font-weight="700" fill="#1d4ed8">水丘中心</text><text x="192" y="148" fill="#1e3a8a">(向西偏移)</text><text x="124" y="88" font-weight="700" fill="#dc2626">黑潮</text><text x="124" y="104" fill="#b91c1c">窄・深・快</text><text x="342" y="130" font-weight="700" fill="#0369a1">加州涼流</text><text x="342" y="146" fill="#075985">寬・淺・慢</text><text x="240" y="242" fill="#475569">水丘西側海面坡度陡峭 → 壓力梯度力大 → 形成高速西邊界暖流</text></g></svg>'
                }
              ],
              quickCheck:
                "臺灣東岸終年有黑潮主流流經，流速達 1～1.5 m/s，將大量熱能與水氣輸往高緯度，也使臺灣東部冬季氣溫高於同緯度華南沿岸。"
            },
            advanced: {
              focus: "[超綱延伸] 剖析海洋酸化碳酸鹽平衡化學與碳酸鈣補償深度（CCD）上移效應",
              keyPoints: [
                {
                  heading: "[超綱延伸] 海洋酸化與碳酸鹽緩衝系統",
                  content:
                    "大氣中約四分之一的人為 CO₂ 被海洋吸收，溶於海水後生成碳酸並解離出氫離子（H⁺），使全球表層海水平均 pH 值自工業革命前的約 8.2 降至現今約 8.1（氫離子濃度增加約 26%！）。多餘的 H⁺ 會與海水中原有的碳酸根（CO₃²⁻）結合轉為碳酸氫根（HCO₃⁻），導致造礁珊瑚、翼足類與貝類合成碳酸鈣外殼所需的 CO₃²⁻ 濃度銳減。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>CO</mi><mn>2</mn></msub><mo>+</mo><msub><mi>H</mi><mn>2</mn></msub><mi>O</mi><mo>⇌</mo><msub><mi>H</mi><mn>2</mn></msub><msub><mi>CO</mi><mn>3</mn></msub><mo>⇌</mo><msup><mi>H</mi><mo>+</mo></msup><mo>+</mo><msubsup><mi>HCO</mi><mn>3</mn><mo>−</mo></msubsup><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msup><mi>H</mi><mo>+</mo></msup><mo>+</mo><msubsup><mi>CO</mi><mn>3</mn><mrow><mn>2</mn><mo>−</mo></mrow></msubsup><mo>→</mo><msubsup><mi>HCO</mi><mn>3</mn><mo>−</mo></msubsup></mrow></math>',
                  svgCaption: "海洋吸收 CO₂ 使 H⁺ 增加並消耗 CO₃²⁻，削弱珊瑚與貝類鈣化作用",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海洋酸化碳酸鹽化學平衡示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="90" width="432" height="148" rx="6" fill="#e0f2fe" stroke="#7dd3fc"/><rect x="52" y="114" width="110" height="44" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/><rect x="190" y="114" width="110" height="44" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><rect x="328" y="114" width="110" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><line x1="106" y1="54" x2="106" y2="110" stroke="#dc2626" stroke-width="2.4" marker-end="url(#earth-e3-2-u1-a1-arr)"/><line x1="162" y1="136" x2="186" y2="136" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e3-2-u1-a1-arr)"/><line x1="300" y1="136" x2="324" y2="136" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e3-2-u1-a1-arr)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 海洋酸化機制與碳酸鈣鈣化危機</text><text x="196" y="68" font-weight="700" fill="#b91c1c">大氣人為 CO₂ 溶入表層海水</text><text x="107" y="132" font-weight="700" fill="#0369a1">CO₂ + H₂O</text><text x="107" y="148" fill="#334155">→ H₂CO₃</text><text x="245" y="132" font-weight="700" fill="#b91c1c">釋放 H⁺ 增加</text><text x="245" y="148" fill="#991b1b">pH 8.2 → 8.1</text><text x="383" y="132" font-weight="700" fill="#b45309">消耗 CO₃²⁻</text><text x="383" y="148" fill="#78350f">轉為 HCO₃⁻</text><text x="240" y="192" font-weight="700" fill="#0f172a">海水仍為弱鹼性 (pH ≈ 8.1)，但「酸化」指 pH 下降與 [H⁺] 上升趨勢</text><text x="240" y="214" fill="#b91c1c">CO₃²⁻ 飽和度 (Ω) 降低 → 珊瑚、貝類難以形成 CaCO₃ 骨骼與外殼</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 碳酸鈣補償深度（CCD）與深海沉積物分布",
                  content:
                    "深海低溫、高壓且累積大量呼吸作用產生的 CO₂，使碳酸鈣（CaCO₃）溶解速率隨深度劇增。當鈣質生物遺骸沉降的「供給速率」恰好等於海水的「溶解速率」時，該深度稱為「碳酸鈣補償深度（CCD，約 4000～4500 m）」。CCD 以上海底（如中洋脊）可堆積鈣質軟泥；CCD 以下深海平原鈣質全數溶解，僅殘留矽質軟泥或深海紅黏土。海洋酸化會迫使 CCD 變淺上移。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>z</mi><mo>&lt;</mo><mi>CCD</mi><mo>⇒</mo><mtext>鈣質軟泥保存</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>z</mi><mo>&gt;</mo><mi>CCD</mi><mo>⇒</mo><msub><mi>CaCO</mi><mn>3</mn></msub><mtext> 全數溶解</mtext></mrow></math>',
                  svgCaption: "中洋脊高於 CCD 可覆蓋鈣質軟泥，深海平原低於 CCD 僅存矽質軟泥與紅黏土",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="碳酸鈣補償深度 CCD 與海底沉積物分布圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="54" width="412" height="170" fill="#e0f2fe"/><polygon points="34,224 140,210 240,104 340,210 446,224" fill="#94a3b8" stroke="#475569" stroke-width="1.8"/><polygon points="186,160 240,104 294,160" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.6"/><line x1="34" y1="160" x2="446" y2="160" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 碳酸鈣補償深度 (CCD) 與深海沉積物</text><text x="240" y="76" font-weight="700" fill="#0369a1">表層浮游生物 (有孔蟲・顆石藻) 死亡下沉</text><text x="240" y="144" font-weight="700" fill="#854d0e">中洋脊 (鈣質軟泥)</text><text x="394" y="152" font-weight="700" fill="#dc2626">CCD (~4500 m)</text><text x="106" y="192" font-weight="700" fill="#334155">深海平原 (&gt; CCD)</text><text x="106" y="208" fill="#475569">僅存矽質軟泥／紅黏土</text><text x="374" y="192" font-weight="700" fill="#334155">低溫高壓高 CO₂</text><text x="374" y="208" fill="#475569">CaCO₃ 完全溶解</text><text x="240" y="242" fill="#475569">隨海洋板塊冷卻下沉越過 CCD，老洋殼上會形成「下鈣質、上矽質／黏土」層序</text></g></svg>'
                }
              ],
              quickCheck:
                "太平洋深層水因溫鹽環流路徑最遠、年齡最老且累積最多呼吸作用 CO₂，故太平洋的 CCD（約 4000–4500 m）比大西洋（約 5000 m）更淺。"
            }
          },
          confusions: [
            {
              title: "深水波（風浪）vs. 淺水波（海嘯）",
              compareTable: {
                headers: ["比較項目", "深水波（多數風浪）", "淺水波（海嘯與近岸浪）"],
                rows: [
                  ["水深條件", "水深 d > λ / 2", "水深 d < λ / 20"],
                  ["波速公式", "v = √(gλ / 2π)，取決於波長", "v = √(gd)，僅取決於水深"],
                  ["是否頻散", "會頻散（長波先抵達海岸成湧浪）", "不頻散（同水深下波速一致）"]
                ]
              },
              trapAlert:
                "常見陷阱：以為水深 4000 公尺的大洋波浪一定是「深水波」。判斷深淺水波看的是「水深與波長的比值 d/λ」，海嘯波長達 150 km，4 km / 150 km < 1/20，故海嘯在最深的大洋仍是淺水波！"
            },
            {
              title: "海洋酸化（pH 下降）vs. 海水變酸（pH < 7）",
              compareTable: {
                headers: ["觀念辨析", "真實海洋現況", "常見錯誤認知"],
                rows: [
                  ["表層海水 pH 值", "約 8.2 降至 8.1（仍為弱鹼性）", "誤以為海水已變成 pH < 7 的酸性液體"],
                  ["[H⁺] 濃度變化", "pH 為對數尺度，降 0.1 代表 [H⁺] 大增約 26%", "誤以為 8.2 → 8.1 只有微不足道的 1% 變化"],
                  ["對生物主要衝擊", "CO₃²⁻ 減少抑制鈣化並溶解霰石外殼", "誤以為是強酸直接腐蝕魚類皮膚"]
                ]
              },
              trapAlert:
                "常見陷阱：海洋「酸化（Acidification）」是指 pH 往酸性方向移動（下降）的過程，並非指海水 pH 已經低於 7！"
            }
          ],
          questions: [
            {
              id: "earth-e3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・艾克曼淨傳輸與湧升",
              stem: "南美洲祕魯沿岸（南半球大陸西岸）終年盛行由南向北吹拂的東南信風（平行海岸偏南風），造就全球最豐沛的鯷魚漁場。依艾克曼傳輸理論，祕魯沿岸表層海水的淨傳輸方向為何？",
              options: [
                { label: "A", text: "向西離岸（風向左偏 90°），促使深層富含營養鹽的冷水湧升" },
                { label: "B", text: "向東向岸堆積（風向右偏 90°），形成深層沉降流" },
                { label: "C", text: "與風向完全相同（向北），不發生垂直湧升" },
                { label: "D", text: "與風向完全相反（向南），帶來赤道暖水" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "祕魯位於南半球，科氏力使運動物體向左偏轉，故艾克曼淨傳輸方向為風向「向左偏 90°」。",
                  "風大致由南向北吹，向左 90° 即為「向西（離岸）」，表層水被推向外海，深層冷水遂向上湧升補充。"
                ],
                conceptBasis: "南半球艾克曼淨傳輸向左偏 90°，平行大陸西岸的南風會誘發離岸傳輸與海岸湧升。",
                optionAnalysis: {
                  A: "正確：南半球向左偏 90° 使表層水向西離岸，帶動深層營養鹽湧升。",
                  B: "錯誤：向右偏 90° 是北半球規則，南半球為向左偏。",
                  C: "錯誤：受科氏力作用，淨傳輸不會與風向同向。",
                  D: "錯誤：淨傳輸垂直於風向而非反向。"
                }
              }
            },
            {
              id: "earth-e3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・西邊界流特性",
              stem: "比較北太平洋西側的「黑潮」與東側的「加州涼流」，下列關於兩支洋流特徵的敘述何者正確？",
              options: [
                { label: "A", text: "黑潮寬闊、水淺且流速緩慢；加州涼流狹窄而湍急" },
                { label: "B", text: "黑潮狹窄、深厚、流速快且為暖流；加州涼流寬廣、較淺、流速慢且為涼流" },
                { label: "C", text: "兩支洋流的寬度、深度與流速完全對稱相等" },
                { label: "D", text: "黑潮由高緯流向低緯，加州涼流由低緯流向高緯" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "受科氏參數隨緯度變化（β 效應）導致西邊界強化，北太平洋副熱帶環流的水丘中心偏向大洋西側。",
                  "西側黑潮承載等量北向水體卻被擠壓在狹窄通道內，故窄、深、快且從低緯帶來暖水；東側加州涼流則寬、淺、慢且從高緯帶來涼水。"
                ],
                conceptBasis: "西邊界強化使西邊界流窄深快暖，東邊界流寬淺慢涼。",
                optionAnalysis: {
                  A: "錯誤：將東西邊界流特徵完全顛倒。",
                  B: "正確：黑潮為典型西邊界強化暖流，加州涼流為東邊界涼流。",
                  C: "錯誤：大洋環流明顯東西不對稱。",
                  D: "錯誤：北半球副熱帶環流為順時針，西側黑潮向北（低緯→高緯）、東側加州涼流向南。"
                }
              }
            },
            {
              id: "earth-e3-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算・海嘯波速估算",
              stem: "若菲律賓馬尼拉海溝發生強烈逆衝地震引發海嘯，海嘯波（波長約 150 km）行經平均水深 4000 m 的南海深海盆地（取重力加速度 g = 10 m/s²）。請問海嘯在該海域的傳播波速最接近下列何者？",
              options: [
                { label: "A", text: "20 m/s（約 72 km/h）" },
                { label: "B", text: "63 m/s（約 227 km/h）" },
                { label: "C", text: "200 m/s（約 720 km/h）" },
                { label: "D", text: "400 m/s（約 1440 km/h）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢驗水深波長比：d / λ = 4 km / 150 km ≈ 0.027 < 1/20，屬於「淺水波」。",
                  "代入淺水波速公式：v = √(gd) = √(10 × 4000) = √40000 = 200 m/s（相當於 720 km/h，媲美噴射客機）。"
                ],
                conceptBasis: "海嘯在大洋中滿足淺水波條件，波速 v = √(gd)。",
                optionAnalysis: {
                  A: "錯誤：誤算為 √400 = 20 m/s（漏掉兩個零）。",
                  B: "錯誤：忘記乘以 g = 10，僅開根號 √4000 ≈ 63.2 m/s。",
                  C: "正確：√(10 × 4000) = 200 m/s = 720 km/h。",
                  D: "錯誤：開根號結果多乘以 2。"
                }
              }
            },
            {
              id: "earth-e3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・海嘯淺化效應",
              stem: "海嘯波由水深 4000 m 的外海傳入水深僅 10 m 的臺灣沿海淺水區時，關於海嘯波的波速 v、週期 T、波長 λ 與波高 H 之變化趨勢，下列何者正確？",
              options: [
                { label: "A", text: "v 變快、T 變短、λ 變長、H 變小" },
                { label: "B", text: "v 變慢、T 變長、λ 不變、H 變大" },
                { label: "C", text: "v 不變、T 不變、λ 不變、H 變大" },
                { label: "D", text: "v 變慢、T 不變、λ 縮短、H 劇增" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "波的週期 T 由震源決定，傳播過程保持不變。",
                  "水深由 4000 m 減至 10 m（縮為 1/400），由 v = √(gd) 知波速降為原本的 1/20。",
                  "由 λ = vT 知波長同步縮短為 1/20，前後波能擠壓集中使波高 H 劇烈增高。"
                ],
                conceptBasis: "波浪淺化過程：週期守恆，水深減小使波速與波長同步縮減、波高暴增。",
                optionAnalysis: {
                  A: "錯誤：淺海波速應大幅變慢而非變快。",
                  B: "錯誤：波浪傳播跨水深時週期 T 不變，波長隨波速縮短。",
                  C: "錯誤：淺水波速強烈依賴水深，不可能不變。",
                  D: "正確：v 減慢、T 守恆、λ 縮短、能量集中導致波高 H 劇增。"
                }
              }
            },
            {
              id: "earth-e3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・海洋地轉平衡",
              stem: "北半球副熱帶大洋環流中心的海面高度約比周圍高出 1 公尺（形成平緩海面水丘）。若僅考慮水平壓力梯度力（由水丘指向外圍）與科氏力平衡，則表層地轉海流會如何繞行此水丘？",
              options: [
                { label: "A", text: "順時針方向繞行水丘（與北半球高氣壓風場方向相同）" },
                { label: "B", text: "逆時針方向繞行水丘（與北半球低氣壓風場方向相同）" },
                { label: "C", text: "直接沿坡度由水丘中心筆直向外流散" },
                { label: "D", text: "直接由外圍向水丘中心垂直匯聚" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "水丘中心海面較高，相當於海洋中的「高壓中心」，水平壓力梯度力由中心指向外圍。",
                  "北半球科氏力向右偏轉，須與向外的壓力梯度力平衡（即科氏力指向水丘中心），故海流呈「順時針」繞行水丘。"
                ],
                conceptBasis: "海洋水丘相當於高壓，北半球地轉流順時針繞行水丘。",
                optionAnalysis: {
                  A: "正確：北半球繞行高壓水丘的地轉流為順時針（如北太平洋環流）。",
                  B: "錯誤：逆時針是繞行海面凹陷低壓區或南半球副熱帶環流的方向。",
                  C: "錯誤：忽略了地球自轉科氏力的偏轉平衡。",
                  D: "錯誤：方向與水平壓力梯度力完全相反。"
                }
              }
            },
            {
              id: "earth-e3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・遠洋湧浪頻散現象",
              stem: "強烈颱風尚在距離臺灣東岸 800 公里的深海處，花蓮海岸就已率先觀測到週期長達 12～15 秒、波長極長的「長浪（瘋狗浪）」拍岸，反而是較短的碎浪尚未抵達。此現象可用下列何種波浪物理性質解釋？",
              options: [
                { label: "A", text: "颱風外圍的淺水波波速與波長成正比" },
                { label: "B", text: "深水波具有頻散特性（v = √(gλ/2π)），波長越長、週期越長的湧浪在大洋中傳播越快" },
                { label: "C", text: "短波在深海中會被科氏力完全吸收消失" },
                { label: "D", text: "長浪在水深 4000 公尺處屬於淺水波，故傳播較快" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "週期 12～15 秒的長浪，其深水波長約 225～350 m，在 4000 m 大洋中滿足 d > λ/2，屬於「深水波」。",
                  "深水波波速 v = √(gλ/2π) = gT/(2π)，波長越長、週期越長者波速越快，故會率先脫離颱風風場抵達岸邊成為長浪（湧浪）。"
                ],
                conceptBasis: "深水波的頻散效應使長週期湧浪跑在颱風與短風浪之前抵達海岸。",
                optionAnalysis: {
                  A: "錯誤：大洋中的風浪與湧浪為深水波，且淺水波速與波長無關。",
                  B: "正確：深水波波速隨波長與週期增加而變快，產生頻散現象。",
                  C: "錯誤：科氏力不會吸收重力波，短波是因傳播較慢且較易黏滯衰減。",
                  D: "錯誤：波長數百公尺的長浪在 4000 m 深海仍為深水波（非淺水波）。"
                }
              }
            },
            {
              id: "earth-e3-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 海洋酸化與碳酸根離子",
              stem: "[超綱延伸] 過去兩百年間，海洋吸收大量人為 CO₂，使表層海水平均 pH 值從 8.2 下降至 8.1。關於此海洋酸化過程對海水化學成分的改變，下列敘述何者正確？",
              options: [
                { label: "A", text: "海水已轉為酸性（pH < 7），所有碳酸鹽皆立即沸騰分解" },
                { label: "B", text: "氫離子 [H⁺] 減少約 26%，碳酸根 [CO₃²⁻] 濃度上升有利珊瑚生長" },
                { label: "C", text: "氫離子 [H⁺] 增加約 26%，並與 [CO₃²⁻] 結合轉為 [HCO₃⁻]，導致鈣化生物可用的 [CO₃²⁻] 下降" },
                { label: "D", text: "CO₂ 溶入海水僅改變鹽度，不影響海水 pH 與任何碳酸鹽平衡" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "pH = −log₁₀[H⁺]，當 pH 下降 0.1 時，[H⁺] 倍數為 10⁰·¹ ≈ 1.26，即增加約 26%。",
                  "新增的 H⁺ 會與海水中的 CO₃²⁻ 反應生成 HCO₃⁻，使碳酸根飽和度下降，阻礙珊瑚與貝類形成 CaCO₃ 骨骼。"
                ],
                conceptBasis: "海洋酸化使 [H⁺] 上升、[HCO₃⁻] 上升、[CO₃²⁻] 下降。",
                optionAnalysis: {
                  A: "錯誤：pH 8.1 仍為弱鹼性，並非 pH < 7。",
                  B: "錯誤：[H⁺] 與 [CO₃²⁻] 的增減方向完全相反。",
                  C: "正確：pH 降 0.1 對應 [H⁺] 增約 26%，消耗 CO₃²⁻ 並危害鈣化生物。",
                  D: "錯誤：CO₂ 溶水生成碳酸直接改變海水酸鹼度與碳酸鹽平衡。"
                }
              }
            },
            {
              id: "earth-e3-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] CCD 與海底鑽探層序",
              stem: "[超綱延伸] 深海鑽探船在太平洋一處水深 5200 公尺的深海平原取得岩芯，發現底層緊鄰玄武岩洋殼的是「鈣質軟泥」，而覆蓋在上方的年輕沉積物卻轉變為「深海紅黏土」。造成此垂直沉積相轉變最合理的板塊與海洋化學解釋為何？",
              options: [
                { label: "A", text: "該洋殼當年從未有浮游生物生存，後來才出現紅黏土生物" },
                { label: "B", text: "該洋殼不斷向上隆起，使沉積環境升至海平面以上" },
                { label: "C", text: "該處海水鹽度大幅降低，使鈣質軟泥變質成紅黏土" },
                { label: "D", text: "該洋殼誕生於高於 CCD 的中洋脊而堆積鈣質軟泥，隨後向兩側擴張冷卻下沉越過 CCD，鈣質全數溶解僅留紅黏土" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "新生成的海洋地殼位於中洋脊（水深約 2500～3000 m），高於 CCD（約 4500 m），因此可保存大量鈣質軟泥。",
                  "隨海底擴張遠離中洋脊，岩石圈冷卻密度增加而持續下沉；一旦深度超過 CCD，落下的 CaCO₃ 全數溶解，上方僅能累積陸源風塵與火山灰構成的紅黏土。"
                ],
                conceptBasis: "海洋板塊擴張冷卻下沉穿越 CCD，造就「底層玄武岩 → 鈣質軟泥 → 紅黏土」的經典深海層序。",
                optionAnalysis: {
                  A: "錯誤：底層鈣質軟泥正是由浮游生物遺骸構成。",
                  B: "錯誤：洋殼隨年齡增加是冷卻下沉而非隆起。",
                  C: "錯誤：紅黏土並非由鈣質軟泥變質而成，而是鈣質溶解後的殘餘細粒沉積。",
                  D: "正確：洋殼自中洋脊高處擴張下沉越過 CCD，導致上方沉積相由鈣質轉為紅黏土。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           e3-2-u2  Ch5 臺灣板塊演化、海岸變遷與水資源
           ================================================================== */
        {
          id: "e3-2-u2",
          gradeId: "e3",
          gradeLabel: "高三",
          semesterId: "e3-2",
          semesterLabel: "三下",
          bookLabel: "海洋系統",
          track: "海洋系統",
          code: "Ch5",
          title: "臺灣板塊演化、海岸變遷與水資源",
          subtitle: "呂宋島弧與歐亞板塊碰撞史、海岸漂沙與侵蝕、地下水超抽地層下陷、天然氣水合物",
          examTags: ["學測必考", "臺灣地質", "海岸漂沙", "水資源與能源"],
          summary:
            "以臺灣島獨一無二的雙重隱沒與弧陸碰撞構造為核心，串聯造山抬升、快速侵蝕與海階地形；分析興建水庫與凸堤效應如何打破海岸漂沙收支平衡引發海岸退縮，探討西南沿海超抽地下水致地層下陷與海水入侵，並延伸介紹臺灣西南海域的天然氣水合物（可燃冰）能源潛力與風險。",
          lessons: {
            basic: {
              focus: "掌握臺灣周邊歐亞與菲律賓海板塊的雙向隱沒構造，認識花東縱谷板塊縫合帶",
              keyPoints: [
                {
                  heading: "臺灣的板塊架構：雙向隱沒與蓬萊造山運動",
                  content:
                    "臺灣位於歐亞板塊與菲律賓海板塊（以約 8 cm/yr 向西北移動）的聚合邊界上。在臺灣東北方（琉球海溝），菲律賓海板塊向北隱沒至歐亞板塊之下（造就大屯火山群、龜山島與沖繩海槽張裂）；在臺灣南方（馬尼拉海溝），歐亞板塊的南海海洋地殼則向東隱沒至菲律賓海板塊之下（形成呂宋島弧與海岸山脈）。約 500～600 萬年前，呂宋島弧北端撞上歐亞大陸邊緣引發「蓬萊造山運動」，花東縱谷即為兩大板塊的縫合線。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>東北：菲海板塊向北隱沒</mtext><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>中段：弧陸碰撞 (花東縱谷縫合)</mtext><mspace width="0.6em"/><mo>|</mo><mspace width="0.6em"/><mtext>南方：歐亞板塊向東隱沒</mtext></mrow></math>',
                  svgCaption: "臺灣周邊雙向隱沒與弧陸碰撞構造：菲律賓海板塊以約 8 cm/yr 向西北碰撞歐亞板塊",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣雙向隱沒與板塊碰撞構造圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u2-b1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M 218 68 Q 254 80 250 132 Q 246 184 224 204 Q 204 188 198 142 Q 194 94 218 68 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/><line x1="238" y1="108" x2="226" y2="184" stroke="#dc2626" stroke-width="2.4"/><path d="M 254 90 Q 320 76 410 72" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-dasharray="6 3"/><path d="M 218 206 Q 214 230 212 246" fill="none" stroke="#7c3aed" stroke-width="2.4" stroke-dasharray="6 3"/><line x1="364" y1="168" x2="274" y2="132" stroke="#dc2626" stroke-width="3" marker-end="url(#earth-e3-2-u2-b1-arrR)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">臺灣板塊構造：雙向隱沒與弧陸碰撞</text><text x="108" y="120" font-weight="700" fill="#334155">歐亞大陸板塊</text><text x="108" y="138" fill="#475569">(臺灣海峽・中央山脈)</text><text x="360" y="196" font-weight="700" fill="#b91c1c">菲律賓海板塊</text><text x="360" y="212" fill="#991b1b">約 8 cm/yr 向西北聚合</text><text x="346" y="60" font-weight="700" fill="#1d4ed8">琉球海溝 (向北隱沒)</text><text x="148" y="232" font-weight="700" fill="#6d28d9">馬尼拉海溝 (向東隱沒)</text><text x="312" y="114" font-weight="700" fill="#dc2626">花東縱谷縫合帶</text><text x="128" y="72" fill="#15803d">大屯火山・龜山島</text></g></svg>'
                },
                {
                  heading: "臺灣快速抬升與海階地形證據",
                  content:
                    "由於板塊持續劇烈擠壓，臺灣山脈與東部海岸（如花蓮豐濱、臺東三仙台、恆春半島）正以每年約 5～10 mm 的驚人速率抬升。原本位於海平面的珊瑚礁與海蝕平台被地震與地殼運動反覆抬升離開海面，形成層層階梯狀的「海階（Marine Terrace）」。測定各階珊瑚礁定年與海拔高度，即可推算該地平均地殼抬升速率。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>平均抬升速率 </mtext><mi>U</mi><mo>=</mo><mfrac><mrow><mtext>海階海拔高度 </mtext><mi>H</mi><mo>−</mo><mtext>當時海平面高度</mtext></mrow><mrow><mtext>定年年代 </mtext><mi>t</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "高處海階形成年代較老，低處海階較年輕，見證臺灣快速造山抬升",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣東部海階地形與抬升速率示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u2-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="330" y="196" width="126" height="36" fill="#bae6fd"/><polygon points="26,232 26,80 120,80 150,122 224,122 254,162 320,162 344,196 344,232" fill="#d6d3d1" stroke="#57534e" stroke-width="1.8"/><line x1="84" y1="210" x2="84" y2="146" stroke="#dc2626" stroke-width="2.6" marker-end="url(#earth-e3-2-u2-b2-arr)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">臺灣東部多階海階與地殼快速抬升</text><text x="74" y="68" font-weight="700" fill="#44403c">高位海階 (最老)</text><text x="186" y="110" font-weight="700" fill="#44403c">中位海階</text><text x="288" y="150" font-weight="700" fill="#44403c">低位海階 (最年輕)</text><text x="396" y="186" font-weight="700" fill="#0369a1">現今海平面與珊瑚礁</text><text x="136" y="182" font-weight="700" fill="#dc2626">地殼持續抬升</text><text x="136" y="198" fill="#b91c1c">5～10 mm/yr</text><text x="240" y="248" fill="#475569">臺灣是全球地殼抬升最快且河川輸沙率最高的造山帶之一</text></g></svg>'
                }
              ],
              quickCheck:
                "臺灣西南部的海岸山脈原屬菲律賓海板塊上的呂宋島弧火山與海溝沉積，而中央山脈與雪山山脈則屬歐亞板塊大陸邊緣變質岩。"
            },
            standard: {
              focus: "剖析海岸漂沙平衡與凸堤效應，以及地下水超抽引發之地層下陷與海水入侵",
              keyPoints: [
                {
                  heading: "海岸漂沙收支平衡與「凸堤效應」",
                  content:
                    "沙岸的進退取決於河川輸沙補給與沿岸流帶走泥沙的動態平衡。近年臺灣西部河川上游廣建水庫與攔沙壩，截留大量泥沙使入海沙源銳減；若又在海岸興建垂直海岸的漁港防波堤或凸堤，沿岸漂沙會在堤防「上游側」大量淤積，而「下游側」因沙源被攔截卻持續受波浪侵蝕，導致沙灘嚴重後退、國土流失，稱為「凸堤效應」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>漂沙淨收支</mtext><mo>=</mo><mtext>河川輸沙＋上游漂沙入流</mtext><mo>−</mo><mtext>下游漂沙出流</mtext></mrow></math>',
                  svgCaption: "垂直海岸防波堤攔截沿岸漂沙：上游側淤積、下游側侵蝕退縮（凸堤效應）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海岸漂沙與凸堤效應示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u2-s1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="48" width="432" height="106" fill="#e0f2fe"/><rect x="24" y="154" width="432" height="72" fill="#fde68a"/><path d="M 24 154 L 140 154 Q 204 146 232 114 L 232 154 Z" fill="#f59e0b" opacity="0.75"/><path d="M 246 154 Q 280 186 350 174 L 456 154 L 246 154 Z" fill="#38bdf8" opacity="0.7"/><rect x="232" y="102" width="14" height="62" fill="#475569"/><line x1="60" y1="88" x2="188" y2="88" stroke="#0284c7" stroke-width="2.6" marker-end="url(#earth-e3-2-u2-s1-arrB)"/><line x1="280" y1="88" x2="408" y2="88" stroke="#0284c7" stroke-width="2.6" marker-end="url(#earth-e3-2-u2-s1-arrB)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">海岸漂沙攔截與凸堤效應（上游淤積・下游侵蝕）</text><text x="124" y="76" font-weight="700" fill="#0369a1">沿岸流與漂沙方向 →</text><text x="344" y="76" font-weight="700" fill="#0369a1">無沙可補・波浪淘蝕 →</text><text x="239" y="94" font-weight="700" fill="#1e293b">凸堤／防波堤</text><text x="150" y="196" font-weight="700" fill="#b45309">上游側：泥沙堆積淤淺</text><text x="336" y="196" font-weight="700" fill="#b91c1c">下游側：嚴重侵蝕退縮</text><text x="240" y="244" fill="#475569">興建水庫減少河川輸沙＋海堤凸堤效應，是臺灣西海岸沙洲消失兩大主因</text></g></svg>'
                },
                {
                  heading: "地下水超抽、不可逆地層下陷與海水入侵",
                  content:
                    "臺灣西南部（雲林、彰化、屏東沿海）因地面水豐枯懸殊且養殖漁業與農工業需求龐大，長期超抽深層受壓地下水。當含水層孔隙水壓劇降，上覆地層重量全壓在黏土層骨架上，使黏土層排水壓密造成「不可逆的地層下陷」（即使日後補水也無法彈回原高程），同時沿海地下水位低於海平面會引發「海水入侵（鹽化）」，並威脅高鐵墩柱安全與加劇豪雨淹水。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>有效應力 </mtext><msup><mi>σ</mi><mo>′</mo></msup><mo>=</mo><msub><mi>σ</mi><mtext>總</mtext></msub><mo>−</mo><msub><mi>P</mi><mtext>水壓</mtext></msub><mspace width="0.6em"/><mo>(</mo><msub><mi>P</mi><mtext>水壓</mtext></msub><mo>↓</mo><mspace width="0.3em"/><mo>⇒</mo><mspace width="0.3em"/><msup><mi>σ</mi><mo>′</mo></msup><mo>↑</mo><mspace width="0.3em"/><mo>⇒</mo><mtext>黏土壓密下陷</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "超抽地下水形成抽水漏斗，孔隙水壓下降引發黏土壓密下陷與鹹淡水界面內移",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="超抽地下水造成地層下陷與海水入侵示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u2-s2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="106" width="110" height="118" fill="#0284c7" opacity="0.35"/><path d="M 134 102 L 240 102 Q 290 120 340 102 L 456 102 L 456 224 L 134 224 Z" fill="#fef3c7" stroke="#92400e" stroke-width="1.5"/><path d="M 134 106 Q 210 164 290 190 L 290 224 L 134 224 Z" fill="#38bdf8" opacity="0.5"/><line x1="290" y1="84" x2="290" y2="196" stroke="#1e293b" stroke-width="4"/><path d="M 180 124 Q 256 134 286 184" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/><path d="M 420 124 Q 330 134 294 184" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/><line x1="154" y1="184" x2="220" y2="184" stroke="#dc2626" stroke-width="2.4" marker-end="url(#earth-e3-2-u2-s2-arrR)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">超抽地下水：漏斗效應、地層下陷與海水入侵</text><text x="76" y="96" font-weight="700" fill="#0369a1">海洋 (高鹽度)</text><text x="290" y="74" font-weight="700" fill="#1e293b">深水抽水井</text><text x="394" y="92" font-weight="700" fill="#b45309">地表凹陷下沉</text><text x="372" y="144" fill="#1d4ed8">地下水位下降</text><text x="372" y="160" fill="#1d4ed8">(抽水漏斗)</text><text x="206" y="206" font-weight="700" fill="#b91c1c">海水入侵 (地下水鹽化)</text><text x="240" y="244" fill="#475569">泥質黏土層排水壓密屬不可逆形變，須從源頭減抽並加強地面水聯合運用</text></g></svg>'
                }
              ],
              quickCheck:
                "面對西南沿海地層下陷，單靠事後加高海堤只能治標，根本解方是改採純海水養殖／循環水、興建調度水源並嚴格管制深水井抽水。"
            },
            advanced: {
              focus: "[超綱延伸] 認識臺灣西南海域天然氣水合物（可燃冰）的相穩定條件與開採風險",
              keyPoints: [
                {
                  heading: "[超綱延伸] 天然氣水合物（可燃冰）與 BSR 震測證據",
                  content:
                    "「天然氣水合物（Gas Hydrate）」是水分子在「高壓、低溫」深海沉積物中形成籠狀晶體，將甲烷（CH₄）氣體鎖在其中的冰狀固體。1 立方公尺可燃冰在常溫常壓下可釋出約 160 立方公尺甲烷，蘊藏量極為龐大！臺灣西南海域（高雄、屏東外海增積岩體）水深 500～3000 m 處富含可燃冰，海洋地球物理學家可透過反射震測剖面上的「擬海底反射面（BSR）」精準定位其底界。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>CH</mi><mn>4</mn></msub><mo>·</mo><mn>5.75</mn><mspace width="0.2em"/><msub><mi>H</mi><mn>2</mn></msub><mi>O</mi><mtext>(s)</mtext><mover><mo>⇌</mo><mtext>減壓或升溫</mtext></mover><msub><mi>CH</mi><mn>4</mn></msub><mtext>(g)</mtext><mo>+</mo><mn>5.75</mn><mspace width="0.2em"/><msub><mi>H</mi><mn>2</mn></msub><mi>O</mi><mtext>(l)</mtext></mrow></math>',
                  svgCaption: "高壓低溫穩定帶內形成固態可燃冰，其下界地溫升高分解為游離氣形成 BSR 強反射面",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="天然氣水合物穩定帶與擬海底反射面 BSR 示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="50" width="420" height="54" fill="#bae6fd"/><path d="M 30 104 Q 150 96 260 116 T 450 110 L 450 226 L 30 226 Z" fill="#e2e8f0" stroke="#64748b"/><path d="M 30 104 Q 150 96 260 116 T 450 110 L 450 158 Q 350 166 260 164 Q 150 144 30 152 Z" fill="#dbeafe" opacity="0.85"/><path d="M 30 152 Q 150 144 260 164 Q 350 166 450 158" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 3"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 天然氣水合物 (可燃冰) 與 BSR 震測特徵</text><text x="240" y="80" font-weight="700" fill="#0369a1">深海海水層（水深 &gt; 500 m，低溫高壓）</text><text x="240" y="136" font-weight="700" fill="#1d4ed8">水合物穩定帶（固態甲烷冰填充孔隙，波速高）</text><text x="348" y="178" font-weight="700" fill="#dc2626">BSR 擬海底反射面 (平行海底、極性反轉)</text><text x="150" y="202" font-weight="700" fill="#475569">游離甲烷氣帶（地溫過高分解，波速驟降）</text><text x="240" y="244" fill="#475569">開採不當或深海暖化恐引發海底山崩、海嘯與甲烷強溫室氣體外洩</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 臺灣造山與侵蝕的動態平衡（臨界楔模型）",
                  content:
                    "臺灣平均海拔雖高，但山脈並非無限長高：根據「臨界楔（Critical Taper）」模型，當菲律賓海板塊持續推擠增厚地殼的同時，颱風暴雨與高陡坡度也以每年約 3～6 mm 的極高侵蝕速率將岩體剝蝕成大量泥沙入海。中央山脈目前大致處於「構造抬升速率 ≈ 表面侵蝕速率」的動態平衡（Steady State），使深部高壓變質岩（如太魯閣大理岩、片岩）能快速出露地表。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mrow><mi>d</mi><mi>H</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mtext>構造抬升速率 </mtext><mi>U</mi><mo>−</mo><mtext>侵蝕速率 </mtext><mi>E</mi><mo>≈</mo><mn>0</mn><mspace width="0.6em"/><mo>(</mo><mtext>動態平衡</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "板塊推擠抬升與颱風暴雨快速剝蝕達成動態平衡，促使深部變質岩出露地表",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣造山抬升與侵蝕動態平衡示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u2-a2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="earth-e3-2-u2-a2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="64,210 240,86 416,210" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><polygon points="150,210 240,120 330,210" fill="#94a3b8" opacity="0.6"/><line x1="240" y1="196" x2="240" y2="128" stroke="#dc2626" stroke-width="2.8" marker-end="url(#earth-e3-2-u2-a2-arrR)"/><line x1="394" y1="196" x2="334" y2="196" stroke="#dc2626" stroke-width="2.8" marker-end="url(#earth-e3-2-u2-a2-arrR)"/><line x1="210" y1="68" x2="150" y2="112" stroke="#0284c7" stroke-width="2.4" marker-end="url(#earth-e3-2-u2-a2-arrB)"/><line x1="270" y1="68" x2="330" y2="112" stroke="#0284c7" stroke-width="2.4" marker-end="url(#earth-e3-2-u2-a2-arrB)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 臺灣造山帶的動態平衡（抬升 ≈ 侵蝕）</text><text x="240" y="60" font-weight="700" fill="#0369a1">颱風豪雨劇烈侵蝕剝蝕 (E ≈ 5 mm/yr)</text><text x="240" y="164" font-weight="700" fill="#b91c1c">深部變質岩快速抬升</text><text x="240" y="180" fill="#991b1b">(U ≈ 5 mm/yr)</text><text x="380" y="184" font-weight="700" fill="#dc2626">板塊擠壓</text><text x="108" y="148" fill="#0369a1">大量泥沙</text><text x="108" y="164" fill="#0369a1">排入海峽</text><text x="240" y="236" fill="#475569">臺灣面積僅占全球陸地 0.024%，但河川年輸沙量竟占全球近 2%！</text></g></svg>'
                }
              ],
              quickCheck:
                "甲烷（CH₄）的百年尺度全球暖化潛勢約為 CO₂ 的 28 倍，因此開採海底可燃冰時必須嚴防甲烷大量洩漏及誘發海底滑坡。"
            }
          },
          confusions: [
            {
              title: "臺灣東北琉球海溝 vs. 南方馬尼拉海溝的隱沒方向",
              compareTable: {
                headers: ["海域位置", "隱沒板塊（在下）", "仰衝板塊（在上）", "代表地質構造"],
                rows: [
                  ["東北方（琉球海溝）", "菲律賓海板塊（向北隱沒）", "歐亞板塊", "大屯火山群、龜山島、沖繩海槽"],
                  ["南方（馬尼拉海溝）", "歐亞板塊（向東隱沒）", "菲律賓海板塊", "呂宋島弧、綠島、蘭嶼、海岸山脈"]
                ]
              },
              trapAlert:
                "常見陷阱：誤以為全臺灣都是「菲律賓海板塊隱沒到歐亞板塊底下」。其實臺灣中南部與南方反而是歐亞板塊向東隱沒到菲律賓海板塊之下！"
            },
            {
              title: "凸堤效應（上游淤積 vs. 下游侵蝕）",
              compareTable: {
                headers: ["相對沿岸流位置", "漂沙變化", "海岸線結果"],
                rows: [
                  ["防波堤「上游側」（迎流側）", "漂沙受堤防阻擋而堆積", "沙灘變寬、港嘴淤淺"],
                  ["防波堤「下游側」（背流側）", "上游沙源被斷絕，波浪仍持續帶走泥沙", "沙灘嚴重後退、海堤掏空"]
                ]
              },
              trapAlert:
                "常見陷阱：判斷上下游時須看「沿岸流方向」，而非河川流向！例如臺灣西岸冬季東北季風驅動沿岸流由北向南，則防波堤「北側」淤積、「南側」侵蝕。"
            }
          ],
          questions: [
            {
              id: "earth-e3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・臺灣板塊縫合帶",
              stem: "關於臺灣本島的板塊歸屬與地質構造，下列哪一條地理界線最明確代表「歐亞大陸板塊」與「菲律賓海板塊」在陸地上的縫合帶？",
              options: [
                { label: "A", text: "濁水溪河谷" },
                { label: "B", text: "花東縱谷" },
                { label: "C", text: "臺北盆地與林口臺地交界" },
                { label: "D", text: "嘉南平原與阿里山山脈交界" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "菲律賓海板塊上的呂宋島弧（形成海岸山脈）向西北撞上歐亞板塊（中央山脈），兩者碰撞縫合處即為「花東縱谷」。",
                  "縱谷西側的中央山脈屬歐亞板塊，東側的海岸山脈屬菲律賓海板塊。"
                ],
                conceptBasis: "花東縱谷是歐亞板塊與菲律賓海板塊在陸地上的直接縫合界線。",
                optionAnalysis: {
                  A: "錯誤：濁水溪位於歐亞板塊內部，非板塊邊界。",
                  B: "正確：花東縱谷分隔歐亞板塊（中央山脈）與菲律賓海板塊（海岸山脈）。",
                  C: "錯誤：皆位於歐亞板塊上。",
                  D: "錯誤：屬歐亞板塊前陸盆地與麓山帶構造。"
                }
              }
            },
            {
              id: "earth-e3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・海岸侵蝕主因",
              stem: "過去數十年間，臺灣西南部（如臺南外傘頂洲、黃金海岸）出現嚴重的沙灘後退與沙洲縮減問題。造成此現象最主要的兩項人為因素為何？",
              options: [
                { label: "A", text: "河川上游興建水庫攔截泥沙，以及沿海興建漁港防波堤產生凸堤效應" },
                { label: "B", text: "臺灣山脈停止抬升且颱風完全不再登陸" },
                { label: "C", text: "海水鹽度升高將石英砂全數化學溶解" },
                { label: "D", text: "黑潮改道流經臺灣海峽將泥沙沖刷至北極" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "水庫、攔沙壩與河川盜採砂石大幅減少輸入海岸的泥沙總量（源頭斷沙）。",
                  "沿海廣設垂直防波堤阻斷沿岸漂沙傳輸，使堤防下游側沙灘無沙可補而加速侵蝕退縮。"
                ],
                conceptBasis: "輸沙來源減少＋沿岸流漂沙被凸堤攔截，是臺灣西岸退縮的兩大主因。",
                optionAnalysis: {
                  A: "正確：水庫攔沙斷源與凸堤效應攔截沿岸流漂沙共同導致海岸侵蝕。",
                  B: "錯誤：臺灣山脈仍在快速抬升，颱風亦持續帶來劇烈侵蝕。",
                  C: "錯誤：石英（SiO₂）極難溶於海水。",
                  D: "錯誤：黑潮主流位於臺灣東岸，並非西岸沙洲消失主因。"
                }
              }
            },
            {
              id: "earth-e3-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算・海階抬升速率",
              stem: "地質學家在臺東成功鎮一處海拔 36 公尺的海階上採集原地生長的珊瑚礁化石，經放射性碳定年測得年代為距今 6000 年前。假設 6000 年前海平面高度與現今相當，請問該海岸過去 6000 年的平均地殼抬升速率為何？",
              options: [
                { label: "A", text: "0.6 mm/yr" },
                { label: "B", text: "3.0 mm/yr" },
                { label: "C", text: "6.0 mm/yr" },
                { label: "D", text: "60 mm/yr" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "將海拔高度換算為公釐：36 m = 36,000 mm。",
                  "平均抬升速率 U = 36,000 mm / 6,000 yr = 6.0 mm/yr。"
                ],
                conceptBasis: "海階抬升速率 U = ΔH / Δt（注意 m 與 mm 的單位換算）。",
                optionAnalysis: {
                  A: "錯誤：單位換算少乘以 10。",
                  B: "錯誤：誤將高度除以 2。",
                  C: "正確：36,000 mm / 6,000 yr = 6.0 mm/yr，符合臺灣東部高抬升速率實測範圍。",
                  D: "錯誤：單位換算多乘以 10。"
                }
              }
            },
            {
              id: "earth-e3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・凸堤效應方向判斷",
              stem: "臺灣西岸某沙灘的淨沿岸漂沙方向為「由北向南」。若政府在該沙灘中段興建一座垂直海岸向外延伸 300 公尺的漁港防波堤，數年後防波堤北側與南側沙灘最可能呈現何種變化？",
              options: [
                { label: "A", text: "北側侵蝕退縮，南側泥沙淤積" },
                { label: "B", text: "南北兩側皆大幅淤積外推" },
                { label: "C", text: "南北兩側皆嚴重侵蝕退縮" },
                { label: "D", text: "北側泥沙淤積變寬，南側因沙源被攔截而侵蝕退縮" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "沿岸漂沙由北向南流動，故防波堤「北側」為上游迎流側、「南側」為下游背流側。",
                  "泥沙被防波堤阻擋堆積在北側使沙灘淤積變寬；南側失去上游補沙卻仍遭波浪帶走泥沙，導致嚴重侵蝕退縮。"
                ],
                conceptBasis: "凸堤效應一律為「上游（迎沿岸流側）淤積、下游（背沿岸流側）侵蝕」。",
                optionAnalysis: {
                  A: "錯誤：將上下游淤積與侵蝕位置顛倒。",
                  B: "錯誤：堤防無法憑空增加總沙量，不會兩側同淤。",
                  C: "錯誤：上游側因水流受阻減速必然會堆積沉沙。",
                  D: "正確：由北向南漂沙使北側（上游）淤積、南側（下游）侵蝕。"
                }
              }
            },
            {
              id: "earth-e3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・地下水超抽與不可逆下陷",
              stem: "雲林沿海某地因長期超抽深層地下水，過去 30 年累積地層下陷逾 1.5 公尺。若即日起全面禁止抽水並進行人工補注地下水，使地下水位恢復至 30 年前高度，則當地地表高程最可能出現何種變化？",
              options: [
                { label: "A", text: "下陷速率可大幅減緩甚至停止，但已壓密變形的黏土層無法彈回原高程（不可逆）" },
                { label: "B", text: "地表會像充氣氣球般迅速回彈上升 1.5 公尺恢復原狀" },
                { label: "C", text: "補注地下水會增加地層重量，使下陷速度比抽水時更快" },
                { label: "D", text: "海平面會隨之下降 1.5 公尺以維持平衡" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "抽水使孔隙水壓下降、有效應力劇增，鬆散的泥質黏土層水分被擠出且顆粒重新緊密排列，屬於塑性（不可逆）壓密形變。",
                  "停止抽水與補注可回升孔隙水壓、阻止繼續下陷，但無法讓已壓扁的黏土層恢復原厚度。"
                ],
                conceptBasis: "黏土層排水壓密造成的地層下陷屬永久不可逆形變。",
                optionAnalysis: {
                  A: "正確：停抽可止跌（減緩／停止下陷），但不可逆壓密無法回彈復原。",
                  B: "錯誤：砂層僅有些微彈性回彈（數公釐級），黏土層壓密完全不可逆。",
                  C: "錯誤：補水提升孔隙水壓反而能分攤上覆荷載、減少有效應力。",
                  D: "錯誤：局部地下水管理不影響全球海平面高度。"
                }
              }
            },
            {
              id: "earth-e3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・臺灣東北與南方火山成因",
              stem: "北臺灣的大屯火山群、宜蘭外海的龜山島，以及東南外海的綠島、蘭嶼，皆屬於板塊聚合邊界的安山岩質火山。關於這些火山的隱沒板塊來源，下列敘述何者正確？",
              options: [
                { label: "A", text: "全部都是菲律賓海板塊向北隱沒所形成" },
                { label: "B", text: "大屯火山群與龜山島源自菲律賓海板塊向北隱沒；綠島與蘭嶼源自歐亞板塊向東隱沒" },
                { label: "C", text: "大屯火山群源自張裂性中洋脊；蘭嶼源自地函熱柱" },
                { label: "D", text: "全部都是歐亞板塊向東隱沒所形成" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "臺灣東北方為琉球海溝，菲律賓海板塊向北隱沒至歐亞板塊之下，引發熔融形成北臺灣火山帶（大屯、基隆、龜山島）。",
                  "臺灣南方為馬尼拉海溝，歐亞板塊（南海）向東隱沒至菲律賓海板塊之下，形成呂宋火山島弧（含綠島、蘭嶼）。"
                ],
                conceptBasis: "臺灣具雙向隱沒系統，南北兩端火山島弧分屬不同隱沒帶。",
                optionAnalysis: {
                  A: "錯誤：綠島、蘭嶼屬呂宋島弧，為歐亞板塊向東隱沒產物。",
                  B: "正確：東北方菲海板塊北隱造就大屯與龜山島；南方歐亞板塊東隱造就綠島與蘭嶼。",
                  C: "錯誤：大屯與蘭嶼皆屬隱沒帶聚合火山（安山岩為主），非中洋脊或熱柱。",
                  D: "錯誤：大屯火山群與龜山島為菲律賓海板塊向北隱沒所致。"
                }
              }
            },
            {
              id: "earth-e3-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 天然氣水合物與 BSR",
              stem: "[超綱延伸] 臺灣研究船在高雄西南海域水深 1200 公尺處進行多頻道反射震測，於海床下方約 350 公尺處偵測到一條平行於海底地形、且反射波極性與海底相反的強烈「擬海底反射面（BSR）」。此 BSR 介面在物理上最主要代表什麼邊界？",
              options: [
                { label: "A", text: "歐亞板塊地殼與上部地函之間的莫氏不連續面" },
                { label: "B", text: "表層溫水層與深海冷水層之間的斜溫層" },
                { label: "C", text: "上方固態天然氣水合物（高波速）與下方游離甲烷氣帶（低波速）之間的相變底界" },
                { label: "D", text: "海床玄武岩與大陸花岡岩的垂直斷層面" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "海底下方越深地溫越高，越過水合物相穩定溫度界線後，固態甲烷水合物會分解成游離甲烷氣與水。",
                  "上方含固態水合物岩層地震波速高、下方含游離氣體岩層波速驟降，形成強烈波阻抗反差與極性反轉反射（BSR），且因地溫等溫面平行海底而呈「擬海底」形態。"
                ],
                conceptBasis: "BSR 是固態天然氣水合物穩定帶底界與下方游離氣帶的地球物理震測指標。",
                optionAnalysis: {
                  A: "錯誤：莫氏不連續面位於十至數十公里深，非海床下 350 m。",
                  B: "錯誤：斜溫層位於海水中，而 BSR 位於海底沉積物內部。",
                  C: "正確：高波速水合物下覆低波速游離氣產生極性反轉的強反射面即為 BSR。",
                  D: "錯誤：BSR 近似平行海底地溫線，並非垂直斷層面。"
                }
              }
            },
            {
              id: "earth-e3-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 可燃冰開採環境風險",
              stem: "[超綱延伸] 雖然臺灣西南海域蘊藏豐富天然氣水合物（可燃冰），但至今尚未大規模商業開採。從地質力學與氣候風險角度評估，若以「減壓法」不當開採海底斜坡上的可燃冰，最可能同時誘發下列哪一組複合災害？",
              options: [
                { label: "A", text: "釋出的甲烷在海水中立即轉化為氧氣，造成海洋溶氧過剩" },
                { label: "B", text: "海水大量結冰形成冰河期，導致臺灣海峽全面冰封" },
                { label: "C", text: "海床玄武岩劇烈收縮引發規模 9 以上超大型海溝地震" },
                { label: "D", text: "海底沉積物膠結強度喪失引發大規模海底山崩與海嘯，且甲烷外洩加劇全球暖化" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "固態水合物原本扮演海底斜坡沉積物的「冰膠結物」；減壓分解成液態水與高壓甲烷氣後，沉積物孔隙壓暴增、抗剪強度驟降，極易觸發大規模海底山崩並引發局地海嘯。",
                  "同時甲烷的溫室效應遠強於 CO₂，若大量逃逸至大氣將顯著加劇全球暖化。"
                ],
                conceptBasis: "可燃冰分解造成海底斜坡失穩（山崩海嘯）與強溫室氣體甲烷外洩風險。",
                optionAnalysis: {
                  A: "錯誤：甲烷氧化反而消耗溶氧並產生 CO₂（加劇海洋缺氧與酸化），不會產生氧氣。",
                  B: "錯誤：水合物分解雖微幅吸熱，絕不可能使廣大海洋結冰。",
                  C: "錯誤：規模 9 地震源自板塊隱沒斷層錯動，非淺層沉積物氣體分解所致。",
                  D: "正確：膠結喪失引發海底滑坡海嘯，且甲烷屬強效溫室氣體。"
                }
              }
            }
          ]
        },

        /* ==================================================================
           e3-2-u3  Ch6 地球系統回饋、古氣候冰芯與太空天氣
           ================================================================== */
        {
          id: "e3-2-u3",
          gradeId: "e3",
          gradeLabel: "高三",
          semesterId: "e3-2",
          semesterLabel: "三下",
          bookLabel: "海洋系統",
          track: "海洋系統",
          code: "Ch6",
          title: "地球系統回饋、古氣候冰芯與太空天氣",
          subtitle: "冰反照率回饋、海洋同位素 δ¹⁸O 古溫指標、IPCC 輻射強迫與碳預算、太陽風暴與磁層極光",
          examTags: ["學測素養", "分科必考", "古氣候同位素", "氣候變遷與太空天氣"],
          summary:
            "整合地球五大圈層的交互作用與回饋機制（正回饋放大、負回饋穩定），解讀冰芯氣泡與海洋有孔蟲氧同位素 δ¹⁸O 如何重建數十萬年冰期旋迴；掌握 IPCC 輻射強迫、全球碳預算與淨零路徑，最後將視野拓展至日地空間，探討太陽閃焰、日冕物質拋射（CME）與地磁暴對現代科技的衝擊。",
          lessons: {
            basic: {
              focus: "區分地球系統正回饋與負回饋機制，理解冰反照率回饋與普朗克輻射負回饋",
              keyPoints: [
                {
                  heading: "地球系統正回饋（放大）與負回饋（穩定）",
                  content:
                    "地球系統受外力擾動時，內部圈層會產生連鎖反應：若回饋結果「進一步強化」原本變化，稱為「正回饋」（如「冰—反照率回饋」：暖化→海冰融化→地表反照率 α 降低→吸收更多陽光→更加暖化；以及「水氣正回饋」與永凍土甲烷釋放）。若回饋結果「抵銷抑制」原本變化，稱為「負回饋」（如「普朗克輻射負回饋」：地表升溫→依 σT⁴ 發出更強紅外線散熱→抑制升溫）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>E</mi><mtext>吸</mtext></msub><mo>=</mo><mfrac><mrow><mi>S</mi><mo>(</mo><mn>1</mn><mo>−</mo><mi>α</mi><mo>)</mo></mrow><mn>4</mn></mfrac><mo>=</mo><mi>σ</mi><msubsup><mi>T</mi><mi>e</mi><mn>4</mn></msubsup><mspace width="0.8em"/><mo>(</mo><mi>α</mi><mo>↓</mo><mspace width="0.3em"/><mo>⇒</mo><mspace width="0.3em"/><msub><mi>T</mi><mi>e</mi></msub><mo>↑</mo><mo>)</mo></mrow></math>',
                  svgCaption: "冰反照率正回饋放大北極暖化趨勢；普朗克黑體輻射負回饋抑制無止盡升溫",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地球系統正回饋與負回饋迴路示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u3-b1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="earth-e3-2-u3-b1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="214" height="196" rx="8" fill="#fef2f2" stroke="#fca5a5"/><rect x="246" y="44" width="214" height="196" rx="8" fill="#eff6ff" stroke="#93c5fd"/><rect x="64" y="84" width="126" height="32" rx="6" fill="#ffffff" stroke="#dc2626"/><rect x="64" y="168" width="126" height="32" rx="6" fill="#ffffff" stroke="#dc2626"/><path d="M 190 100 Q 214 142 192 180" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e3-2-u3-b1-arrR)"/><path d="M 64 184 Q 40 142 62 104" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e3-2-u3-b1-arrR)"/><rect x="290" y="84" width="126" height="32" rx="6" fill="#ffffff" stroke="#0284c7"/><rect x="290" y="168" width="126" height="32" rx="6" fill="#ffffff" stroke="#0284c7"/><path d="M 416 100 Q 440 142 418 180" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#earth-e3-2-u3-b1-arrB)"/><path d="M 290 184 Q 266 142 288 104" fill="none" stroke="#0284c7" stroke-width="2.2" marker-end="url(#earth-e3-2-u3-b1-arrB)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">地球氣候系統：正回饋（放大）vs. 負回饋（穩定）</text><text x="127" y="66" font-weight="700" fill="#b91c1c">正回饋：冰—反照率回饋 (+)</text><text x="127" y="104" fill="#7f1d1d">氣溫升高 → 海冰融化</text><text x="127" y="188" fill="#7f1d1d">反照率 α↓ → 吸熱大增</text><text x="127" y="226" font-weight="700" fill="#dc2626">放大暖化（北極放大主因）</text><text x="353" y="66" font-weight="700" fill="#1d4ed8">負回饋：普朗克輻射回饋 (−)</text><text x="353" y="104" fill="#1e3a8a">地表升溫 T↑</text><text x="353" y="188" fill="#1e3a8a">長波放熱 σT⁴ 劇增</text><text x="353" y="226" font-weight="700" fill="#0284c7">抑制升溫、邁向新平衡</text></g></svg>'
                },
                {
                  heading: "冰芯氣泡與氧同位素 δ¹⁸O 古氣候重建",
                  content:
                    "南極與格陵蘭冰芯中封存的微氣泡可直接量測數十萬年前的大氣 CO₂ 與 CH₄ 濃度；而水分子中的重氧（¹⁸O）與輕氧（¹⁶O）比值偏移量「δ¹⁸O」則是古氣候溫度計。蒸發時較輕的 H₂¹⁶O 優先蒸發，冰期時大量含 ¹⁶O 的水氣降雪鎖在大陸冰蓋上，使殘留「海水與海洋有孔蟲殼體的 δ¹⁸O 變重（數值升高）」，而「極地冰芯本身的 δ¹⁸O 則變輕（數值更負）」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>δ</mi><mn>18</mn></msup><mi>O</mi><mo>=</mo><mrow><mo>(</mo><mfrac><msub><mrow><mo>(</mo><mmultiscripts><mi>O</mi><mprescripts/><none/><mn>18</mn></mmultiscripts><mo>/</mo><mmultiscripts><mi>O</mi><mprescripts/><none/><mn>16</mn></mmultiscripts><mo>)</mo></mrow><mtext>樣本</mtext></msub><msub><mrow><mo>(</mo><mmultiscripts><mi>O</mi><mprescripts/><none/><mn>18</mn></mmultiscripts><mo>/</mo><mmultiscripts><mi>O</mi><mprescripts/><none/><mn>16</mn></mmultiscripts><mo>)</mo></mrow><mtext>標準</mtext></msub></mfrac><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mo>×</mo><mn>1000</mn><mo>‰</mo></mrow></math>',
                  svgCaption: "冰期時輕氧 ¹⁶O 鎖在大陸冰蓋中，故冰芯 δ¹⁸O 變輕（更負），海洋有孔蟲 δ¹⁸O 變重（升高）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="冰期氧同位素 δ18O 在海水與冰芯中的分餾示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u3-b2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="156" width="246" height="68" fill="#bae6fd" stroke="#0284c7" stroke-width="1.6"/><polygon points="270,224 270,136 330,104 456,104 456,224" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6"/><polygon points="300,120 344,78 446,78 456,104 330,104" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/><path d="M 110 150 Q 110 86 196 80 T 326 84" fill="none" stroke="#0284c7" stroke-width="2.4" stroke-dasharray="5 3" marker-end="url(#earth-e3-2-u3-b2-arrB)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">冰期氧同位素分餾：海洋有孔蟲 vs. 極地冰芯 δ¹⁸O</text><text x="210" y="66" font-weight="700" fill="#0369a1">較輕的 H₂¹⁶O 優先蒸發並向極地輸送</text><text x="380" y="96" font-weight="700" fill="#1d4ed8">大陸冰蓋 (冰芯)</text><text x="380" y="132" font-weight="700" fill="#1d4ed8">富含 ¹⁶O → δ¹⁸O 變輕 (↓)</text><text x="146" y="184" font-weight="700" fill="#b91c1c">海水與海洋有孔蟲殼體</text><text x="146" y="202" font-weight="700" fill="#b91c1c">殘留較多 ¹⁸O → δ¹⁸O 變重 (↑)</text><text x="240" y="244" fill="#475569">口訣：冰期「海重冰輕」；間冰期冰川融水回流海洋，海水 δ¹⁸O 變輕！</text></g></svg>'
                }
              ],
              quickCheck:
                "米蘭科維奇天文週期（偏心率 10 萬年、轉軸傾角 4.1 萬年、歲差 2.6 萬年）是觸發第四紀冰期—間冰期旋迴的外在起搏器，而冰反照率與 CO₂ 正回饋則大幅放大了氣候震盪。"
            },
            standard: {
              focus: "掌握 IPCC 輻射強迫（Radiative Forcing）正負項與太陽風暴太空天氣衝擊",
              keyPoints: [
                {
                  heading: "IPCC 輻射強迫（Radiative Forcing）與淨零碳預算",
                  content:
                    "「輻射強迫（RF，單位 W/m²）」衡量某因子改變地球大氣頂端能量收支的程度：正值代表使地球增暖（CO₂、CH₄、N₂O 等長壽命溫室氣體為最大正強迫），負值代表使地球冷卻（硫酸鹽氣膠反射陽光並使雲滴變細更亮，具冷卻效應；大型火山爆發的平流層氣膠亦造成 1～3 年短暫冷卻）。IPCC AR6 指出全球升溫與「累積 CO₂ 排放量」呈近線性關係，欲守住 1.5°C 目標，剩餘碳預算已極有限，須達成淨零排放。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>RF</mi><mo>&gt;</mo><mn>0</mn><mspace width="0.3em"/><mtext>(增暖：溫室氣體)</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>RF</mi><mo>&lt;</mo><mn>0</mn><mspace width="0.3em"/><mtext>(冷卻：硫酸鹽氣膠)</mtext></mrow></math>',
                  svgCaption: "工業革命以來各項人為因子之有效輻射強迫：溫室氣體正強迫遠大於氣膠負強迫",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IPCC 有效輻射強迫正負因子比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="216" y1="54" x2="216" y2="218" stroke="#334155" stroke-width="2"/><rect x="216" y="66" width="154" height="24" rx="3" fill="#dc2626"/><rect x="216" y="100" width="64" height="24" rx="3" fill="#f97316"/><rect x="216" y="134" width="34" height="24" rx="3" fill="#eab308"/><rect x="132" y="168" width="84" height="24" rx="3" fill="#0284c7"/><rect x="216" y="196" width="194" height="16" rx="3" fill="#991b1b" opacity="0.25" stroke="#991b1b" stroke-dasharray="3 2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">IPCC 輻射強迫 (W/m²)：增暖正項 vs. 冷卻負項</text><text x="150" y="50" font-weight="700" fill="#0369a1">← 冷卻 (RF &lt; 0)</text><text x="316" y="50" font-weight="700" fill="#b91c1c">增暖 (RF &gt; 0) →</text><text x="166" y="82" font-weight="700" fill="#334155">CO₂ (+2.16)</text><text x="166" y="116" font-weight="700" fill="#334155">CH₄ (+0.54)</text><text x="166" y="150" font-weight="700" fill="#334155">N₂O / 氟氯碳</text><text x="78" y="184" font-weight="700" fill="#0369a1">人為氣膠 (−1.1)</text><text x="312" y="208" font-weight="700" fill="#7f1d1d">淨人為輻射強迫 ≈ +2.7 W/m²</text><text x="240" y="242" fill="#475569">近兩百年太陽輻射變化強迫僅約 +0.01 W/m²，遠不足以解釋當代劇烈暖化</text></g></svg>'
                },
                {
                  heading: "太陽風暴、磁層防護與極光太空天氣",
                  content:
                    "太陽活動以約 11 年為週期起伏。劇烈的「太陽閃焰（Flare）」以光速釋放 X 射線與極紫外線，僅需 8.3 分鐘即抵地球，瞬間干擾向陽面電離層高頻無線電通訊；而「日冕物質拋射（CME）」拋出大量高速帶電電漿（約 500～2000 km/s），需 1～4 天抵達地球，擠壓地球磁層引發「地磁暴」，除了在兩極高空激發絢麗極光，更可能造成高緯電網變壓器燒毀、衛星軌道阻力驟增與 GPS 定位偏移。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>t</mi><mtext>閃焰</mtext></msub><mo>=</mo><mfrac><mrow><mn>1</mn><mspace width="0.2em"/><mtext>AU</mtext></mrow><mi>c</mi></mfrac><mo>≈</mo><mn>8.3</mn><mtext> 分鐘</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>t</mi><mtext>CME</mtext></msub><mo>=</mo><mfrac><mrow><mn>1</mn><mspace width="0.2em"/><mtext>AU</mtext></mrow><msub><mi>v</mi><mtext>CME</mtext></msub></mfrac><mo>≈</mo><mn>1</mn><mo>∼</mo><mn>4</mn><mtext> 天</mtext></mrow></math>',
                  svgCaption: "太陽風與 CME 擠壓地球磁層，帶電粒子沿磁力線導入兩極高層大氣激發極光",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="太陽風暴與地球磁層極光示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#f59e0b"/></marker></defs><rect width="480" height="260" rx="10" fill="#0f172a" stroke="#334155"/><circle cx="52" cy="134" r="32" fill="#f59e0b" stroke="#fde047" stroke-width="3"/><line x1="92" y1="104" x2="188" y2="104" stroke="#fbbf24" stroke-width="2" marker-end="url(#earth-e3-2-u3-s2-arr)"/><line x1="92" y1="134" x2="178" y2="134" stroke="#fbbf24" stroke-width="2.4" marker-end="url(#earth-e3-2-u3-s2-arr)"/><line x1="92" y1="164" x2="188" y2="164" stroke="#fbbf24" stroke-width="2" marker-end="url(#earth-e3-2-u3-s2-arr)"/><path d="M 254 54 Q 178 134 254 214 L 456 200 L 456 68 Z" fill="#1e3a8a" opacity="0.45" stroke="#60a5fa" stroke-width="1.8"/><circle cx="286" cy="134" r="24" fill="#2563eb" stroke="#93c5fd" stroke-width="1.6"/><ellipse cx="286" cy="112" rx="12" ry="4" fill="#4ade80" opacity="0.85"/><ellipse cx="286" cy="156" rx="12" ry="4" fill="#4ade80" opacity="0.85"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#f8fafc">太陽風暴、地球磁層防護與兩極極光</text><text x="52" y="186" font-weight="700" fill="#fde047">太陽 (閃焰/CME)</text><text x="142" y="88" font-weight="700" fill="#fbbf24">太陽風 / CME</text><text x="218" y="64" font-weight="700" fill="#93c5fd">弓形震波</text><text x="286" y="96" font-weight="700" fill="#4ade80">極光橢圓帶</text><text x="386" y="138" font-weight="700" fill="#93c5fd">磁尾拉長</text><text x="240" y="242" fill="#cbd5e1">地磁暴衝擊：高緯電網感應電流、低軌衛星阻力增、GPS 與短波通訊受擾</text></g></svg>'
                }
              ],
              quickCheck:
                "極光發光源自太陽高能帶電粒子（主要經磁尾重聯加速）撞擊 100～300 km 高空大氣中的氧原子（綠／紅光）與氮分子（藍／紫光）所釋放的輻射。"
            },
            advanced: {
              focus: "[超綱延伸] 掌握氣候臨界點（Tipping Points）與平衡氣候敏感度（ECS）估算",
              keyPoints: [
                {
                  heading: "[超綱延伸] 氣候臨界點（Tipping Points）與溫鹽環流停滯",
                  content:
                    "地球系統並非總是平緩漸變，當暖化跨過特定門檻即可能觸發自我維繫且難以逆轉的「氣候臨界點（Tipping Points）」。關鍵案例包括：格陵蘭與西南極冰蓋崩解、亞馬遜雨林退化為草原、北極永凍土解凍釋放大量甲烷，以及大西洋經向翻轉環流（AMOC）因格陵蘭融水稀釋表層鹽度而減弱停滯，導致歐洲氣候劇變與熱帶雨帶南移。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>融冰淡水注入北大西洋</mtext><mo>→</mo><mtext>表層鹽度與密度</mtext><mo>↓</mo><mo>→</mo><mtext>深水下沉受阻</mtext><mo>→</mo><mtext>AMOC 減弱</mtext></mrow></math>',
                  svgCaption: "氣候系統勢能井示意：跨過臨界門檻後，即使降回原強迫也難以退回舊穩態（遲滯效應）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氣候臨界點與不可逆狀態轉換示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="earth-e3-2-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M 48 118 Q 112 204 176 134 Q 214 96 254 128 Q 324 222 424 126" fill="none" stroke="#334155" stroke-width="2.8"/><circle cx="112" cy="154" r="10" fill="#0284c7"/><circle cx="214" cy="100" r="10" fill="#f59e0b" stroke="#b45309" stroke-width="1.8"/><circle cx="332" cy="166" r="10" fill="#dc2626"/><path d="M 126 144 Q 166 106 200 100" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#earth-e3-2-u3-a1-arr)"/><path d="M 228 106 Q 274 124 318 156" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#earth-e3-2-u3-a1-arr)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] 氣候臨界點（Tipping Points）與不可逆躍遷</text><text x="112" y="192" font-weight="700" fill="#0369a1">現今氣候穩態</text><text x="112" y="208" fill="#475569">(冰蓋完整・AMOC 強)</text><text x="214" y="76" font-weight="700" fill="#b45309">臨界門檻 (Tipping Point)</text><text x="336" y="204" font-weight="700" fill="#b91c1c">新暖室穩態 (極難逆轉)</text><text x="336" y="220" fill="#991b1b">(無冰北極・永凍土融解)</text><text x="240" y="244" fill="#475569">控制暖化於 1.5°C～2°C 內的核心目標，即避免觸發連鎖臨界點骨牌效應</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 平衡氣候敏感度（ECS）與簡化輻射平衡",
                  content:
                    "「平衡氣候敏感度（ECS）」定義為當大氣 CO₂ 濃度相較工業革命前「倍增」（約 280 ppm → 560 ppm，對應輻射強迫 ΔF ≈ +3.7 W/m²）並達新能量平衡後，全球平均地表氣溫的最終升幅。若無任何回饋（僅普朗克負回饋），CO₂ 倍增僅升溫約 1.2°C；但納入水氣、冰反照率與雲回饋的淨正回饋放大後，IPCC AR6 評估 ECS 最佳估值約為 3.0°C（可能範圍 2.5°C～4.0°C）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><msub><mi>T</mi><mtext>eq</mtext></msub><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>F</mi></mrow><mrow><mo>−</mo><mi>λ</mi></mrow></mfrac><mspace width="0.8em"/><mo>(</mo><mi>Δ</mi><msub><mi>F</mi><mrow><mn>2</mn><mo>×</mo><msub><mi>CO</mi><mn>2</mn></msub></mrow></msub><mo>≈</mo><mn>3.7</mn><mspace width="0.2em"/><msup><mtext>W/m</mtext><mn>2</mn></msup><mspace width="0.3em"/><mo>⇒</mo><mspace width="0.3em"/><mtext>ECS</mtext><mo>≈</mo><mn>3.0</mn><mtext>°C</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "CO₂ 倍增原始增溫約 1.2°C，經水氣與冰反照率等正回饋放大後總升溫達約 3.0°C",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平衡氣候敏感度 ECS 回饋放大示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="56" y1="210" x2="436" y2="210" stroke="#334155" stroke-width="1.8"/><rect x="82" y="150" width="66" height="60" rx="4" fill="#f59e0b"/><rect x="176" y="90" width="66" height="120" rx="4" fill="#f97316"/><rect x="270" y="130" width="66" height="80" rx="4" fill="#fb7185"/><rect x="360" y="60" width="66" height="150" rx="4" fill="#dc2626"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱] CO₂ 倍增平衡氣候敏感度 (ECS ≈ 3.0°C) 拆解</text><text x="115" y="142" font-weight="700" fill="#b45309">+1.2°C</text><text x="115" y="228" fill="#334155">純 CO₂ 無回饋</text><text x="209" y="82" font-weight="700" fill="#c2410c">+1.0°C</text><text x="209" y="228" fill="#334155">水氣＋直減率</text><text x="303" y="122" font-weight="700" fill="#be123c">+0.8°C</text><text x="303" y="228" fill="#334155">冰反照率＋雲</text><text x="393" y="52" font-weight="700" fill="#991b1b">合計 ~3.0°C</text><text x="393" y="228" font-weight="700" fill="#991b1b">最終 ECS 估值</text><text x="240" y="248" fill="#475569">正回饋使地球對溫室氣體的最終升溫反應放大約 2.5 倍</text></g></svg>'
                }
              ],
              quickCheck:
                "二氧化碳濃度對輻射強迫呈「對數關係」（ΔF ≈ 5.35 ln(C/C₀)），因此每次濃度「倍增」（如 280→560 或 560→1120 ppm）皆帶來約 +3.7 W/m² 的輻射強迫。"
            }
          },
          confusions: [
            {
              title: "冰期時「海洋有孔蟲 δ¹⁸O」vs.「極地冰芯 δ¹⁸O」的變化方向",
              compareTable: {
                headers: ["古氣候載體", "冰期（寒冷、冰蓋大）", "間冰期（溫暖、冰蓋小）"],
                rows: [
                  ["海洋有孔蟲殼體 δ¹⁸O", "變重（δ¹⁸O 數值升高／偏正）", "變輕（δ¹⁸O 數值降低）"],
                  ["南極／格陵蘭冰芯 δ¹⁸O", "變輕（δ¹⁸O 數值更負）", "變重（δ¹⁸O 數值較不負）"]
                ]
              },
              trapAlert:
                "常見陷阱：考題給出「深海岩芯有孔蟲 δ¹⁸O 曲線」時，切記曲線往「高值（偏重）」方向代表寒冷的冰期、海平面下降，與冰芯曲線方向恰好相反！"
            },
            {
              title: "太陽閃焰（電磁波）vs. 日冕物質拋射 CME（帶電粒子）",
              compareTable: {
                headers: ["太陽劇烈現象", "主要物理成分", "抵達地球時間", "主要影響"],
                rows: [
                  ["太陽閃焰 (Flare)", "X 射線、紫外線等電磁波", "約 8.3 分鐘（光速）", "向陽面電離層干擾、高頻無線電中斷"],
                  ["日冕物質拋射 (CME)", "高速磁化電漿（質子、電子）", "約 1～4 天（500～2000 km/s）", "地磁暴、低緯度極光、電網與衛星受損"]
                ]
              },
              trapAlert:
                "常見陷阱：看到新聞說「今日觀測到 X 級太陽閃焰，兩天後臺灣可能看到極光」——其實兩天後抵達並造成極光與地磁暴的是伴隨噴發的「CME 帶電粒子雲」，閃焰電磁波在觀測當下早已抵達地球！"
            }
          ],
          questions: [
            {
              id: "earth-e3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・地球系統正負回饋",
              stem: "全球暖化導致北極海冰大面積融化，原本雪白高反照率的海冰被深色低反照率的海水取代，使北極海域吸收更多太陽輻射並進一步加速升溫。上述連鎖過程屬於何種系統回饋？",
              options: [
                { label: "A", text: "正回饋（放大原本暖化趨勢）" },
                { label: "B", text: "負回饋（抵銷原本暖化趨勢）" },
                { label: "C", text: "零回饋（對全球能量收支無影響）" },
                { label: "D", text: "地質靜力平衡回饋" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "初始擾動為「升溫」；融冰降低反照率使吸熱增加，結果造成「更進一步升溫」。",
                  "輸出強化了原本的輸入變化方向，故屬典型「正回饋」（冰—反照率正回饋）。"
                ],
                conceptBasis: "系統回饋若放大初始擾動為正回饋，抑制初始擾動為負回饋。",
                optionAnalysis: {
                  A: "正確：冰反照率回饋放大了原本的暖化趨勢，是北極暖化速率遠超全球平均的主因。",
                  B: "錯誤：負回饋會抑制升溫，與題幹描述相反。",
                  C: "錯誤：反照率顯著改變淨吸收太陽能，絕非零影響。",
                  D: "錯誤：靜力平衡與反照率輻射回饋無關。"
                }
              }
            },
            {
              id: "earth-e3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念・冰期氧同位素判讀",
              stem: "古海洋學家分析深海沉積岩芯中的底棲有孔蟲碳酸鈣殼體，發現某一地質時期的氧同位素比值 δ¹⁸O 顯著「升高（偏重）」。這最可能代表當時全球處於何種氣候與海平面狀態？",
              options: [
                { label: "A", text: "溫暖的間冰期，全球海平面上升" },
                { label: "B", text: "寒冷的冰期，大陸冰蓋擴大、全球海平面下降" },
                { label: "C", text: "海洋完全乾涸，沒有任何冰川存在" },
                { label: "D", text: "大氣氧氣完全消失，只剩二氧化碳" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "蒸發時較輕的 H₂¹⁶O 優先進入大氣，冰期時大量含 ¹⁶O 的降水凍結在大陸冰蓋中無法回流海洋。",
                  "因此冰期時海水與海洋有孔蟲殼體殘留較高比例的重氧 ¹⁸O（δ¹⁸O 升高），同時全球海平面顯著下降（盛冰期約降 120 m）。"
                ],
                conceptBasis: "海洋有孔蟲 δ¹⁸O 偏重對應寒冷冰期與低海平面。",
                optionAnalysis: {
                  A: "錯誤：溫暖間冰期冰川融水（含大量 ¹⁶O）流回海洋，會使海水 δ¹⁸O 變輕降低。",
                  B: "正確：冰期「海重冰輕」，故深海有孔蟲 δ¹⁸O 升高對應冰期與海平面下降。",
                  C: "錯誤：海洋並未乾涸，有孔蟲即為海洋生物。",
                  D: "錯誤：氧同位素記錄的是水循環分餾與水溫，並非大氣缺氧。"
                }
              }
            },
            {
              id: "earth-e3-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・大型火山噴發與輻射強迫",
              stem: "1991 年菲律賓皮納圖博（Pinatubo）火山劇烈噴發，將大量二氧化硫（SO₂）射入平流層並轉化為硫酸鹽氣膠微粒。這對隨後 1 至 2 年全球平均氣溫造成的輻射強迫效應為何？",
              options: [
                { label: "A", text: "強烈正輻射強迫，使全球氣溫驟升 2°C" },
                { label: "B", text: "平流層氣膠與太陽輻射無關，全球氣溫完全無變化" },
                { label: "C", text: "顯著負輻射強迫（反射部分入射太陽短波輻射），使全球平均氣溫短暫下降約 0.5°C" },
                { label: "D", text: "火山灰永久停留對流層，使地球進入持續 10 萬年的大冰期" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "進入平流層的硫酸鹽氣膠微粒不易被雨水沖刷，可滯留 1～3 年並散播全球。",
                  "氣膠會散射與反射入射的太陽短波輻射，產生顯著「負輻射強迫」，使 1992 年全球均溫短暫降低約 0.4～0.5°C。"
                ],
                conceptBasis: "平流層硫酸鹽氣膠反射太陽短波輻射，造成短期負輻射強迫與全球降溫。",
                optionAnalysis: {
                  A: "錯誤：火山平流層氣膠為冷卻效應而非驟升。",
                  B: "錯誤：平流層氣膠對太陽短波輻射有極強散射作用。",
                  C: "正確：反射陽光形成負強迫，造成約 1～2 年短期降溫。",
                  D: "錯誤：平流層氣膠會在數年內沉降清除，不會造成 10 萬年冰期。"
                }
              }
            },
            {
              id: "earth-e3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算・太陽風暴抵達地球時間",
              stem: "天文臺於週一上午 8 時觀測到太陽表面爆發強烈閃焰並伴隨正向襲向地球的日冕物質拋射（CME），測得 CME 電漿團平均傳播速率為 1000 km/s。已知日地距離 1 AU ≈ 1.5 × 10⁸ km，請問該 CME 預計大約在爆發後多久抵達地球引發地磁暴？",
              options: [
                { label: "A", text: "約 8.3 分鐘" },
                { label: "B", text: "約 4.2 小時" },
                { label: "C", text: "約 15 天" },
                { label: "D", text: "約 41.7 小時（約 1.7 天）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "計算傳播時間 t = d / v = (1.5 × 10⁸ km) / (1000 km/s) = 1.5 × 10⁵ 秒。",
                  "換算成小時：1.5 × 10⁵ / 3600 ≈ 41.67 小時（約 1.74 天）。"
                ],
                conceptBasis: "t = 1 AU / v_CME；閃焰電磁波約 8.3 分鐘抵達，CME 帶電粒子則需 1～4 天。",
                optionAnalysis: {
                  A: "錯誤：8.3 分鐘是光速傳播的閃焰電磁波抵達時間，非 CME 電漿。",
                  B: "錯誤：計算過程少算一個 10 倍因子。",
                  C: "錯誤：計算過程多乘以約 10 倍。",
                  D: "正確：1.5×10⁸ / 1000 = 150,000 秒 ≈ 41.7 小時。"
                }
              }
            },
            {
              id: "earth-e3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養・冰芯記錄與當代暖化",
              stem: "南極冰芯完整保存過去 80 萬年的氣泡紀錄，顯示在冰期—間冰期自然旋迴中，大氣 CO₂ 濃度始終在 180～300 ppm 之間擺盪；而自工業革命以來，大氣 CO₂ 已飆升至逾 420 ppm。此對比最能支持下列何項結論？",
              options: [
                { label: "A", text: "當代大氣 CO₂ 的濃度與上升速率已遠超過去 80 萬年自然氣候旋迴的變動範圍" },
                { label: "B", text: "過去 80 萬年地球從未發生過冰期與間冰期交替" },
                { label: "C", text: "420 ppm 仍完全屬於過去 80 萬年自然擺盪的正常區間" },
                { label: "D", text: "冰芯氣泡無法保存二氧化碳，只能量測氧氣濃度" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "冰芯氣泡是古大氣的直接樣本，顯示 80 萬年來自然 CO₂ 上限僅約 300 ppm，且從 180 升至 280 ppm 需耗時數千年。",
                  "現今僅用約 200 年即衝破 420 ppm，無論濃度高度或上升速率皆遠超自然變率，為人為碳排放的鐵證。"
                ],
                conceptBasis: "南極冰芯提供 80 萬年基準線，凸顯人為碳排放的史無前例幅度與速率。",
                optionAnalysis: {
                  A: "正確：420 ppm 與百年急升速率均遠超 80 萬年自然變動範圍。",
                  B: "錯誤：180～300 ppm 擺盪正是多次冰期—間冰期交替的直接記錄。",
                  C: "錯誤：420 ppm 遠高於自然上限 300 ppm。",
                  D: "錯誤：冰芯微氣泡能極精準保存並測得古大氣 CO₂ 與 CH₄ 濃度。"
                }
              }
            },
            {
              id: "earth-e3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究・地磁暴對現代科技衝擊",
              stem: "當強烈地磁暴襲擊地球時，高緯度地區除了出現罕見的低緯度極光外，現代基礎設施也面臨嚴峻威脅。下列哪一項最「不是」強烈地磁暴造成的直接影響？",
              options: [
                { label: "A", text: "高緯長距離輸電網產生感應電流，燒毀大型變壓器引發大停電" },
                { label: "B", text: "高層大氣受熱膨脹，增加低軌道人造衛星的大氣阻力導致軌道衰減" },
                { label: "C", text: "直接引發全球板塊邊界同時發生規模 8 以上大地震" },
                { label: "D", text: "電離層電子密度劇烈擾動，導致 GPS 衛星定位誤差大幅增加" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "地磁暴改變磁場通量（法拉第電磁感應）會在長距離電網與油管產生感應電流，也會加熱熱層膨脹拖慢低軌衛星並擾亂電離層 GPS 訊號。",
                  "但地震源自地殼板塊構造應力累積，太陽風暴能量無法直接觸發全球板塊大地震。"
                ],
                conceptBasis: "太空天氣主要衝擊電磁通訊、電網、衛星與高空輻射，與板塊地震無直接因果關係。",
                optionAnalysis: {
                  A: "錯誤：此為地磁暴典型災害（如 1989 年加拿大魁北克大停電）。",
                  B: "錯誤：此為地磁暴真實影響（如 2022 年多顆星鏈衛星因地磁暴阻力墜毀）。",
                  C: "正確（非地磁暴影響）：太陽風暴不會直接引發板塊大地震。",
                  D: "錯誤：電離層擾動會顯著干擾 GPS 訊號傳播時間與定位精度。"
                }
              }
            },
            {
              id: "earth-e3-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] AMOC 臨界點與淡水稀釋",
              stem: "[超綱延伸] 氣候模式預警：若格陵蘭冰蓋加速融化，大量冰川淡水持續湧入北大西洋高緯海域，可能削弱甚至中斷「大西洋經向翻轉環流（AMOC）」。此機制得以發生的關鍵物理海洋學原理為何？",
              options: [
                { label: "A", text: "淡水比海水更鹹更重，會讓溫鹽環流加速十倍" },
                { label: "B", text: "淡水注入會大幅降低北大西洋表層海水鹽度與密度，阻礙深層水下沉啟動引擎" },
                { label: "C", text: "淡水凍結會直接堵住整個大西洋海底地形" },
                { label: "D", text: "淡水會使北大西洋科氏力完全歸零" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "溫鹽環流（AMOC）的驅動核心在於北大西洋高緯表層海水冷卻且高鹽、密度夠大而下沉形成北大西洋深層水（NADW）。",
                  "大量低密度的格陵蘭融冰淡水覆蓋海面，會大幅拉低表層鹽度與密度，使表層水浮在上方無法下沉，進而減弱整個經向翻轉環流。"
                ],
                conceptBasis: "北大西洋高鹽低溫下沉是 AMOC 引擎，淡水稀釋降密會削弱深水形成。",
                optionAnalysis: {
                  A: "錯誤：淡水鹽度近於零，密度顯著小於海水。",
                  B: "正確：表層鹽度與密度降低會壓制深對流下沉，削弱 AMOC。",
                  C: "錯誤：海冰僅浮於表層數公尺，不會堵住數公里深的大西洋。",
                  D: "錯誤：科氏力僅由地球自轉與緯度決定，與海水鹽度無關。"
                }
              }
            },
            {
              id: "earth-e3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科探究・[超綱延伸] 平衡氣候敏感度與輻射強迫",
              stem: "[超綱延伸] 在簡化全球能量平衡模型中，平衡溫升 ΔT_eq = ΔF / (−λ)，其中 ΔF 為輻射強迫、λ 為氣候回饋參數。已知 CO₂ 濃度倍增的輻射強迫 ΔF ≈ +3.7 W/m²，若某氣候模式綜合所有正負回饋後求得 λ = −1.25 W/(m²·°C)，則該模式估算的平衡氣候敏感度（ECS）最接近下列何者？",
              options: [
                { label: "A", text: "約 0.34°C" },
                { label: "B", text: "約 1.25°C" },
                { label: "C", text: "約 4.63°C" },
                { label: "D", text: "約 2.96°C（約 3.0°C）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "將 ΔF = 3.7 W/m² 與 −λ = 1.25 W/(m²·°C) 代入平衡溫升公式。",
                  "ΔT_eq = 3.7 / 1.25 = 2.96°C ≈ 3.0°C，恰與 IPCC AR6 最佳估值吻合。"
                ],
                conceptBasis: "平衡氣候敏感度 ECS = ΔF_(2×CO₂) / (−λ)。",
                optionAnalysis: {
                  A: "錯誤：分子分母顛倒，算成了 1.25 / 3.7 ≈ 0.34。",
                  B: "錯誤：誤將回饋參數大小當作最終升溫。",
                  C: "錯誤：誤將兩數相乘（3.7 × 1.25 ≈ 4.63）。",
                  D: "正確：3.7 / 1.25 = 2.96°C，接近 3.0°C。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
