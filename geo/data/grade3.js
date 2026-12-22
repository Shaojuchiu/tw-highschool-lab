window.GEO_DATA_G3 = {
  gradeId: "g3",
  gradeLabel: "高三選修地理",
  semesters: [
    {
      semesterId: "g3-1",
      semesterLabel: "三上",
      bookTitle: "選修地理 I：空間資訊科技與實察應用",
      units: [
        {
          id: "g3-1-u1",
          gradeId: "g3",
          gradeLabel: "高三",
          semesterId: "g3-1",
          semesterLabel: "三上",
          bookLabel: "選修地理I",
          track: "選修I",
          code: "Ch1",
          title: "數值地形模型（DTM）與多尺度地形判讀",
          subtitle: "DEM／DSM 差異、坡度坡向計算、視域與地形剖面、立體像對與地形暈渲",
          examTags: ["分科必考", "選修地理I", "DTM數值高程", "視域與坡度"],
          summary:
            "掌握數值地形模型（DTM）家族中 DEM 與 DSM 的資料本質差異，運用網格高程資料推算坡度、坡向、地形剖面與視域（Viewshed），並結合地形暈渲與航空立體像對進行多尺度地形判讀。",
          lessons: {
            basic: {
              focus: "區分 DTM、DEM、DSM 的定義與應用情境，理解網格解析度對地形表現的影響",
              keyPoints: [
                {
                  heading: "數值地形模型（DTM）與 DEM／DSM 核心差異",
                  content:
                    "數值地形模型（DTM）是泛指以數值形式記錄地表高程與地形特徵的空間資料。其中「數值高程模型（DEM）」濾除建物與植生，僅保留純裸露地表高程，常用於水文集水區劃定與坡度分析；「數值表面模型（DSM）」則包含建物、森林樹冠與橋梁頂部高程，適用於通視分析、基地台訊號遮蔽與都市日照模擬。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>nDSM</mi><mo>=</mo><mi>DSM</mi><mo>−</mo><mi>DEM</mi></mrow></math>',
                  svgCaption: "DSM（含建物與樹冠）與 DEM（純地表）高程剖面及差值 nDSM 示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DSM與DEM高程剖面差異圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><linearGradient id="geo-g3-1-u1-soil" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d6d3d1"/><stop offset="100%" stop-color="#a8a29e"/></linearGradient></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M40,210 L40,185 Q130,175 210,165 Q310,150 440,145 L440,210 Z" fill="url(#geo-g3-1-u1-soil)" stroke="#57534e" stroke-width="1.5"/><rect x="115" y="106" width="54" height="68" fill="#cbd5e1" stroke="#334155" stroke-width="1.6"/><polygon points="275,155 295,88 315,155" fill="#86efac" stroke="#15803d" stroke-width="1.5"/><polygon points="310,152 330,96 350,152" fill="#4ade80" stroke="#15803d" stroke-width="1.5"/><path d="M40,185 L115,176 L115,106 L169,106 L169,170 L275,155 L295,88 L315,152 L330,96 L350,150 L440,145" fill="none" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="6 3"/><path d="M40,185 Q130,175 210,165 Q310,150 440,145" fill="none" stroke="#2563eb" stroke-width="2.8"/><line x1="184" y1="106" x2="184" y2="169" stroke="#0f766e" stroke-width="2"/><line x1="179" y1="106" x2="189" y2="106" stroke="#0f766e" stroke-width="2"/><line x1="179" y1="169" x2="189" y2="169" stroke="#0f766e" stroke-width="2"/><g class="svg-anno" font-size="11.5"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">數值表面模型（DSM）與數值高程模型（DEM）對照</text><text x="142" y="96" text-anchor="middle" font-weight="700" fill="#be123c">DSM 紅虛線（含建物／樹冠）</text><text x="224" y="142" text-anchor="start" font-weight="700" fill="#0f766e">nDSM ＝ 建物高</text><text x="315" y="76" text-anchor="middle" font-weight="700" fill="#15803d">森林樹冠頂部</text><text x="370" y="182" text-anchor="middle" font-weight="700" fill="#1d4ed8">DEM 藍實線（純裸露地表）</text><text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">光達（LiDAR）多次回波：首次回波建置 DSM，末次回波濾除地物建置 DEM</text></g></svg>'
                },
                {
                  heading: "網格解析度與不規則三角網（TIN）",
                  content:
                    "網格（Grid）DTM 以固定像元邊長（如 1 m、5 m、20 m）儲存高程值，像元越小解析度越高，能呈現微地形但資料量呈平方倍成長；不規則三角網（TIN）則依地形起伏動態配置三角形，平緩區網格較疏、稜線與斷崖處加密，適合高精度工程模擬。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>網格像元數</mtext><mo>∝</mo><msup><mrow><mo>(</mo><mfrac><mn>1</mn><mtext>空間解析度</mtext></mfrac><mo>)</mo></mrow><mn>2</mn></msup></mrow></math>',
                  svgCaption: "固定間距規則網格（Grid DEM）與自適應不規則三角網（TIN）結構比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="規則網格與TIN結構比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g stroke="#2563eb" stroke-width="1.2" fill="#eff6ff"><rect x="44" y="64" width="38" height="38"/><rect x="82" y="64" width="38" height="38"/><rect x="120" y="64" width="38" height="38"/><rect x="158" y="64" width="38" height="38"/><rect x="44" y="102" width="38" height="38"/><rect x="82" y="102" width="38" height="38"/><rect x="120" y="102" width="38" height="38"/><rect x="158" y="102" width="38" height="38"/><rect x="44" y="140" width="38" height="38"/><rect x="82" y="140" width="38" height="38"/><rect x="120" y="140" width="38" height="38"/><rect x="158" y="140" width="38" height="38"/></g><g stroke="#0d9488" stroke-width="1.4" fill="#f0fdfa"><polygon points="270,64 360,64 318,112"/><polygon points="270,64 318,112 270,178"/><polygon points="360,64 432,64 388,118"/><polygon points="360,64 388,118 318,112"/><polygon points="318,112 388,118 348,148"/><polygon points="318,112 348,148 270,178"/><polygon points="388,118 432,64 432,178"/><polygon points="388,118 432,178 348,148"/><polygon points="270,178 348,148 432,178"/></g><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">規則網格（Grid）與不規則三角網（TIN）結構比較</text><text x="120" y="52" font-weight="700" fill="#1d4ed8">規則網格（Grid DEM）</text><text x="351" y="52" font-weight="700" fill="#0f766e">不規則三角網（TIN）</text><text x="63" y="87" font-size="10.5" fill="#1e3a8a">120</text><text x="101" y="87" font-size="10.5" fill="#1e3a8a">135</text><text x="139" y="87" font-size="10.5" fill="#1e3a8a">148</text><text x="177" y="87" font-size="10.5" fill="#1e3a8a">140</text><text x="63" y="125" font-size="10.5" fill="#1e3a8a">118</text><text x="101" y="125" font-size="10.5" fill="#1e3a8a">142</text><text x="139" y="125" font-size="10.5" fill="#1e3a8a">165</text><text x="177" y="125" font-size="10.5" fill="#1e3a8a">152</text><text x="63" y="163" font-size="10.5" fill="#1e3a8a">110</text><text x="101" y="163" font-size="10.5" fill="#1e3a8a">126</text><text x="139" y="163" font-size="10.5" fill="#1e3a8a">144</text><text x="177" y="163" font-size="10.5" fill="#1e3a8a">138</text><text x="120" y="206" font-size="11" fill="#334155">像元均勻、運算快，易受解析度限制</text><text x="351" y="206" font-size="11" fill="#334155">陡坡與稜線自動加密，精準保留地形折線</text><text x="240" y="238" font-size="11" fill="#475569">空間解析度自 20 m 提升至 5 m（邊長縮小 4 倍），相同面積的像元數增為 16 倍</text></g></svg>'
                }
              ],
              quickCheck:
                "水文流向與集水區分析必須用 DEM（否則建物與樹冠會阻擋水流）；基地台通視與建築日照陰影則必須用 DSM。"
            },
            standard: {
              focus: "運算坡度、坡向與視域分析（Viewshed），並解讀地形暈渲與剖面圖",
              keyPoints: [
                {
                  heading: "坡度（Slope）與坡向（Aspect）衍生分析",
                  content:
                    "由 DTM 可衍生兩大核心地形參數：坡度（高程差 Δh 與水平距離 Δd 之比，可用百分比或角度表示）決定地表逕流速度、土石流潛勢與建築開發限制；坡向（最大降坡方向的方位角，0°～360°）則影響日照接收量（北半球南向坡日照較足）與迎風／背風坡降水差異。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>坡度(%)</mtext><mo>=</mo><mfrac><mrow><mo>Δ</mo><mi>h</mi></mrow><mrow><mo>Δ</mo><mi>d</mi></mrow></mfrac><mo>×</mo><mn>100</mn><mo>%</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>θ</mi><mo>=</mo><mi>arctan</mi><mrow><mo>(</mo><mfrac><mrow><mo>Δ</mo><mi>h</mi></mrow><mrow><mo>Δ</mo><mi>d</mi></mrow></mfrac><mo>)</mo></mrow></mrow></math>',
                  svgCaption: "坡度三角形計算與坡向 360° 方位角羅盤分區示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="坡度與坡向方位角示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-1-u1-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="34,194 176,194 176,94" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><path d="M70,194 A36,36 0 0,0 64,176" fill="none" stroke="#dc2626" stroke-width="2"/><circle cx="364" cy="138" r="46" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/><line x1="364" y1="92" x2="364" y2="184" stroke="#cbd5e1" stroke-dasharray="3 3"/><line x1="318" y1="138" x2="410" y2="138" stroke="#cbd5e1" stroke-dasharray="3 3"/><line x1="364" y1="138" x2="396" y2="170" stroke="#dc2626" stroke-width="2.6" marker-end="url(#geo-g3-1-u1-arr1)"/><g class="svg-anno" font-size="11"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">DTM 衍生參數：坡度（Slope）與坡向（Aspect）</text><text x="105" y="214" text-anchor="middle" font-weight="700" fill="#1d4ed8">水平距離 Δd</text><text x="184" y="148" text-anchor="start" font-weight="700" fill="#1d4ed8">高程差 Δh</text><text x="84" y="182" font-weight="700" fill="#dc2626">θ</text><text x="92" y="124" text-anchor="middle" font-size="10.5" fill="#1e3a8a">坡度 100%＝45°</text><text x="364" y="80" text-anchor="middle" font-weight="700" fill="#334155">N (0°/360°)</text><text x="364" y="204" text-anchor="middle" font-weight="700" fill="#334155">S (180°)</text><text x="416" y="142" text-anchor="start" font-weight="700" fill="#334155">E (90°)</text><text x="312" y="142" text-anchor="end" font-weight="700" fill="#334155">W (270°)</text><text x="404" y="188" text-anchor="start" font-size="10.5" font-weight="700" fill="#dc2626">SE 135°</text><text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">臺灣水土保持法規：坡度超過 30%（約 16.7°）之山坡地多劃為不宜建築區</text></g></svg>'
                },
                {
                  heading: "視域分析（Viewshed）與地形暈渲（Hillshade）",
                  content:
                    "視域分析由觀察點向周圍發射視線（Line of Sight），檢核中間地形（或 DSM 建物）是否高於視線連線，藉此界定可見區與盲區，廣泛用於瞭望台、雷達站與景觀衝擊評估。地形暈渲則模擬太陽光自特定方位角（慣例採西北方 315°、仰角 45°）照射地表產生的明暗陰影，避免人類視覺產生地形凹凸反轉錯覺。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>Z</mi><mtext>視線</mtext></msub><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><msub><mi>Z</mi><mi>A</mi></msub><mo>+</mo><mfrac><mrow><msub><mi>Z</mi><mi>B</mi></msub><mo>−</mo><msub><mi>Z</mi><mi>A</mi></msub></mrow><msub><mi>d</mi><mrow><mi>A</mi><mi>B</mi></mrow></msub></mfrac><mo>⋅</mo><mi>x</mi></mrow></math>',
                  svgCaption: "觀察點 A 至目標點 B 視線遭中間山脊阻擋形成視域盲區示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="視域分析可見區與盲區剖面圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-1-u1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#16a34a"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M40,210 L40,126 L90,126 L150,174 L235,104 L310,182 L390,156 L440,148 L440,210 Z" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><polygon points="235,104 310,182 368,163" fill="#fecaca" opacity="0.75"/><line x1="76" y1="112" x2="235" y2="104" stroke="#16a34a" stroke-width="2.2" marker-end="url(#geo-g3-1-u1-arr2)"/><line x1="76" y1="112" x2="368" y2="97" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/><line x1="76" y1="112" x2="368" y2="163" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="76" cy="112" r="5" fill="#2563eb"/><circle cx="235" cy="104" r="4.5" fill="#dc2626"/><circle cx="310" cy="182" r="4.5" fill="#b91c1c"/><circle cx="408" cy="152" r="4.5" fill="#16a34a"/><g class="svg-anno" font-size="11.5"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">視域分析（Viewshed）：通視判別與地形盲區</text><text x="76" y="96" text-anchor="middle" font-weight="700" fill="#1d4ed8">觀察點 A</text><text x="235" y="88" text-anchor="middle" font-weight="700" fill="#dc2626">遮蔽山脊 M</text><text x="310" y="202" text-anchor="middle" font-weight="700" fill="#b91c1c">盲區點 B（不可見）</text><text x="408" y="138" text-anchor="middle" font-weight="700" fill="#15803d">高地 C</text><text x="155" y="156" text-anchor="middle" font-size="11" fill="#15803d">可見區</text><text x="310" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">視域盲區</text><text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">若中間地形高程 Z_M ＞ 視線插值高度 Z_視線，則兩點間無法通視</text></g></svg>'
                }
              ],
              quickCheck:
                "坡度 100% 代表垂直高程差等於水平距離，對應坡度角為 45° 而非 90°；地形暈渲慣用西北方（315°）光源。"
            },
            advanced: {
              focus: "運用 3×3 移動視窗有限差分法推算中心像元坡度，並理解立體像對高差位移原理",
              keyPoints: [
                {
                  heading: "[超綱延伸] 3×3 網格中心像元雙軸梯度（Horn／有限差分法）",
                  content:
                    "在 GIS 軟體中計算 DEM 某中心像元的坡度時，並非只取單一方向，而是以 3×3 移動視窗同時計算東西向坡率 Sx ＝ (zE − zW) / (2Δx) 與南北向坡率 Sy ＝ (zN − zS) / (2Δy)，再將兩垂直分量合成總坡度 tan θ ＝ √(Sx² ＋ Sy²)。此法能有效平滑局部雜訊並精準求出最大降坡方向。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>tan</mi><mi>θ</mi><mo>=</mo><msqrt><mrow><msup><msub><mi>S</mi><mi>x</mi></msub><mn>2</mn></msup><mo>+</mo><msup><msub><mi>S</mi><mi>y</mi></msub><mn>2</mn></msup></mrow></msqrt><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><msub><mi>S</mi><mi>x</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>z</mi><mi>E</mi></msub><mo>−</mo><msub><mi>z</mi><mi>W</mi></msub></mrow><mrow><mn>2</mn><mo>Δ</mo><mi>x</mi></mrow></mfrac><mo>,</mo><mspace width="0.4em"/><msub><mi>S</mi><mi>y</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>z</mi><mi>N</mi></msub><mo>−</mo><msub><mi>z</mi><mi>S</mi></msub></mrow><mrow><mn>2</mn><mo>Δ</mo><mi>y</mi></mrow></mfrac></mrow></math>',
                  isExtended: true,
                  svgCaption: "3×3 DEM 移動視窗利用東西與南北高程差合成最大坡度向量示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3x3網格有限差分坡度計算示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-1-u1-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g stroke="#64748b" stroke-width="1.4"><rect x="46" y="58" width="52" height="46" fill="#f1f5f9"/><rect x="98" y="58" width="52" height="46" fill="#dbeafe"/><rect x="150" y="58" width="52" height="46" fill="#f1f5f9"/><rect x="46" y="104" width="52" height="46" fill="#dbeafe"/><rect x="98" y="104" width="52" height="46" fill="#fef08a"/><rect x="150" y="104" width="52" height="46" fill="#dbeafe"/><rect x="46" y="150" width="52" height="46" fill="#f1f5f9"/><rect x="98" y="150" width="52" height="46" fill="#dbeafe"/><rect x="150" y="150" width="52" height="46" fill="#f1f5f9"/></g><line x1="280" y1="168" x2="410" y2="168" stroke="#2563eb" stroke-width="2.2"/><line x1="280" y1="168" x2="280" y2="82" stroke="#0d9488" stroke-width="2.2"/><line x1="280" y1="168" x2="395" y2="92" stroke="#e11d48" stroke-width="2.6" marker-end="url(#geo-g3-1-u1-arr3)"/><line x1="395" y1="92" x2="395" y2="168" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="280" y1="92" x2="395" y2="92" stroke="#94a3b8" stroke-dasharray="3 3"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 3×3 移動視窗雙軸梯度坡度合成</text><text x="124" y="85" font-weight="700" fill="#1e3a8a">zN</text><text x="72" y="131" font-weight="700" fill="#1e3a8a">zW</text><text x="124" y="131" font-weight="700" fill="#b45309">中心 z0</text><text x="176" y="131" font-weight="700" fill="#1e3a8a">zE</text><text x="124" y="177" font-weight="700" fill="#1e3a8a">zS</text><text x="345" y="188" font-weight="700" fill="#1d4ed8">東西坡率 Sx</text><text x="258" y="128" text-anchor="end" font-weight="700" fill="#0f766e">南北 Sy</text><text x="372" y="76" font-weight="700" fill="#be123c">合坡度 √(Sx²+Sy²)</text><text x="240" y="236" font-size="11" fill="#475569">例：Δx＝Δy＝10 m，若 Sx＝0.3、Sy＝0.4，則中心像元總坡度 ＝ √(0.09+0.16) ＝ 0.5（50%）</text></g></svg>'
                },
                {
                  heading: "航空立體像對與中心投影高差位移",
                  content:
                    "航照採中心投影，高大建物或山峰在相片中會呈現「由像片中心向外輻射傾倒」的高差位移現象。相鄰兩張航照須保留約 60% 航向重疊（旁向約 30%），利用同一地物在左右相片上的視差（Parallax）重建三維立體模型與數值高程。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>Δ</mo><mi>r</mi><mo>=</mo><mfrac><mrow><mi>r</mi><mo>⋅</mo><mi>h</mi></mrow><mi>H</mi></mfrac></mrow></math>',
                  isExtended: true,
                  svgCaption: "航測立體像對 60% 航向重疊區與立體視差量測高程原理",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="航空立體像對60%重疊與視差原理圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="62" x2="420" y2="62" stroke="#94a3b8" stroke-dasharray="5 3"/><circle cx="150" cy="62" r="6" fill="#2563eb"/><circle cx="330" cy="62" r="6" fill="#0d9488"/><polygon points="150,62 66,192 276,192" fill="#bfdbfe" opacity="0.35" stroke="#2563eb" stroke-width="1.4"/><polygon points="330,62 204,192 414,192" fill="#99f6e4" opacity="0.35" stroke="#0d9488" stroke-width="1.4"/><line x1="40" y1="192" x2="440" y2="192" stroke="#334155" stroke-width="2"/><polygon points="222,192 240,148 258,192" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/><line x1="150" y1="62" x2="240" y2="148" stroke="#1d4ed8" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="330" y1="62" x2="240" y2="148" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="3 2"/><rect x="204" y="196" width="72" height="10" fill="#f43f5e" opacity="0.65"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">航測立體像對（60% 航向重疊）與視差高程重建</text><text x="150" y="50" font-weight="700" fill="#1d4ed8">攝站 L₁</text><text x="330" y="50" font-weight="700" fill="#0f766e">攝站 L₂</text><text x="240" y="140" font-weight="700" fill="#b45309">山峰 h</text><text x="240" y="222" font-weight="700" fill="#be123c">立體重疊區（約 60%）</text><text x="240" y="244" font-size="11" fill="#475569">正射影像（Orthophoto）需搭配 DEM 消除中心投影造成的高差位移，方能直接量測距離</text></g></svg>'
                }
              ],
              quickCheck:
                "未經正射校正的原始航照因中心投影具有高差位移，不可直接當作等比例地圖量測，必須結合 DEM 產製正射影像。"
            }
          },
          confusions: [
            {
              title: "DEM、DSM 與 nDSM 概念與應用場景辨析",
              compareTable: {
                headers: ["模型名稱", "包含內容", "典型應用場景"],
                rows: [
                  ["DEM（數值高程模型）", "僅含純裸露地表高程（濾除建物與樹冠）", "集水區劃定、河網萃取、土石流逕流模擬、道路開挖土方"],
                  ["DSM（數值表面模型）", "地表＋建物＋橋梁＋森林樹冠頂部高程", "通訊基地台視域遮蔽、都市建築日照分析、無人機避障"],
                  ["nDSM（正規化表面模型）", "DSM − DEM 的差值（地物淨高度）", "估算森林樹高與碳儲量、自動偵測都市違建增高"]
                ]
              },
              trapAlert:
                "考題常將「高樓密集區的 5G 基地台訊號覆蓋」與「山區水庫集水區面積劃定」混考：前者必選 DSM，後者必選 DEM！"
            },
            {
              title: "網格解析度數值大小與精細度之反比陷阱",
              compareTable: {
                headers: ["比較項目", "高空間解析度（如 1 m DEM）", "低空間解析度（如 20 m DEM）"],
                rows: [
                  ["單一像元面積", "1 m × 1 m ＝ 1 m²", "20 m × 20 m ＝ 400 m²"],
                  ["地形細節與坡度", "保留陡崖、河谷微地形，計算坡度較精準", "高低程平均化（平滑效應），易低估局部陡坡"],
                  ["資料量與適用尺度", "極大（為 20 m 的 400 倍）；適合小範圍工程", "較小；適合全國或大流域巨觀分析"]
                ]
              },
              trapAlert:
                "切勿誤認「20 m 解析度比 5 m 高」！解析度數值（像元邊長）越小，空間解析度越高、影像越精細。"
            }
          ],
          questions: [
            {
              id: "geo-g3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修I基礎",
              stem: "水利單位欲利用光達（LiDAR）掃描成果模擬某山區暴雨後的地表逕流流向與集水區範圍，應優先選用下列哪一種資料？",
              options: [
                { label: "A", text: "數值高程模型（DEM）" },
                { label: "B", text: "數值表面模型（DSM）" },
                { label: "C", text: "正規化表面模型（nDSM）" },
                { label: "D", text: "未校正原始航空像片" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：地表逕流是沿著「裸露地表」由高處往低處流動，不受森林樹冠或高架橋頂部阻擋。",
                  "步驟 2：DEM 已將建物與植生濾除，忠實反映真實地形起伏，是水文流向與集水區分析的標準輸入資料。"
                ],
                conceptBasis: "DEM 記錄純地表高程，適用於水文分析與地形坡度運算。",
                optionAnalysis: {
                  A: "正確原因：DEM 濾除了樹冠與建物，能正確模擬地表水沿坡面匯流的路徑。",
                  B: "錯誤原因：DSM 包含樹冠與屋頂高程，若用於水文模擬會把森林與建物誤判為阻水山丘。",
                  C: "錯誤原因：nDSM ＝ DSM − DEM 僅記錄建物與樹木的相對淨高，不含真實海拔起伏。",
                  D: "錯誤原因：原始航照為二維影像且含高差位移，無法直接運算水文流向。"
                }
              }
            },
            {
              id: "geo-g3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修I基礎",
              stem: "某研究區原使用空間解析度 20 公尺的網格 DEM，現改用內政部最新產製的 5 公尺 DEM。在相同研究區範圍內，新資料的網格總像元數約為舊資料的多少倍？",
              options: [
                { label: "A", text: "4 倍" },
                { label: "B", text: "8 倍" },
                { label: "C", text: "16 倍" },
                { label: "D", text: "25 倍" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：像元邊長由 20 m 縮小為 5 m，邊長比為 20 ÷ 5 ＝ 4 倍。",
                  "步驟 2：網格為二維平面，單一舊像元（20×20＝400 m²）可切分為 4 × 4 ＝ 16 個新像元（5×5＝25 m²）。"
                ],
                conceptBasis: "網格資料量與空間解析度邊長平方成反比。",
                optionAnalysis: {
                  A: "錯誤原因：僅計算一維邊長比（20 ÷ 5 ＝ 4），忽略二維面積需平方。",
                  B: "錯誤原因：誤將 4 乘以 2 得 8，而非取平方。",
                  C: "正確原因：(20 / 5)² ＝ 4² ＝ 16 倍。",
                  D: "錯誤原因：誤將新解析度 5 自乘得 25。"
                }
              }
            },
            {
              id: "geo-g3-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "林務局欲快速估算某國家公園林班地的「森林平均樹冠高度」以盤點森林碳匯，應將該區的航空光達資料進行下列何種運算？",
              options: [
                { label: "A", text: "DEM ＋ DSM" },
                { label: "B", text: "DSM − DEM" },
                { label: "C", text: "DEM − DSM" },
                { label: "D", text: "DSM ÷ DEM" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：光達首次回波打到樹冠頂部，產製 DSM（地表高程＋樹高）。",
                  "步驟 2：光達穿透枝葉的末次回波打到地面，產製 DEM（純地表高程）。",
                  "步驟 3：兩者相減（DSM − DEM）即得樹冠高度模型（CHM／nDSM）。"
                ],
                conceptBasis: "nDSM（正規化表面模型）＝ DSM − DEM，可精準萃取地物與樹冠淨高。",
                optionAnalysis: {
                  A: "錯誤原因：兩者相加無物理意義，反而將海拔加倍。",
                  B: "正確原因：DSM（地面＋樹高）減去 DEM（地面）即得純樹冠高度。",
                  C: "錯誤原因：DEM 高程通常小於或等於 DSM，相減會得到負值。",
                  D: "錯誤原因：相除得到無因次比值，無法直接得出公尺為單位的樹高。"
                }
              }
            },
            {
              id: "geo-g3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "某 10 公尺解析度 DEM 剖面上，相鄰甲、乙兩點水平距離為 200 公尺，甲點高程 320 公尺、乙點高程 380 公尺。兩點間的平均坡度最接近下列何者？",
              options: [
                { label: "A", text: "15%" },
                { label: "B", text: "20%" },
                { label: "C", text: "30%" },
                { label: "D", text: "60%" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算兩點垂直高程差 Δh ＝ 380 − 320 ＝ 60 公尺。",
                  "步驟 2：水平距離 Δd ＝ 200 公尺。",
                  "步驟 3：平均坡度（%）＝ (60 / 200) × 100% ＝ 30%。"
                ],
                conceptBasis: "百分比坡度定義為（垂直高程差 ÷ 水平距離）× 100%。",
                optionAnalysis: {
                  A: "錯誤原因：誤將水平距離當作 400 公尺計算。",
                  B: "錯誤原因：誤算高程差為 40 公尺。",
                  C: "正確原因：60 ÷ 200 × 100% ＝ 30%。",
                  D: "錯誤原因：誤將高程差 60 公尺直接當作 60% 坡度。"
                }
              }
            },
            {
              id: "geo-g3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科判讀",
              stem: "某山區觀察站 A（高程 400 m）與目標點 B（高程 600 m）水平相距 1000 m，兩點連線中點 M（距 A 500 m）處有一山脊高程為 530 m。若忽略地球曲率與觀察者身高，關於 A、B 兩點通視情形，下列何者正確？",
              options: [
                { label: "A", text: "可以通視，因目標點 B 高於山脊 M" },
                { label: "B", text: "可以通視，因視線在 M 處高度為 550 m" },
                { label: "C", text: "無法通視，因山脊高程必須低於觀察點 A 才能通視" },
                { label: "D", text: "無法通視，因視線在 M 處高度僅 500 m，低於山脊 530 m" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算視線 AB 在中點 M（x ＝ 500 m）處的插值高程：Z_視線 ＝ 400 ＋ (600 − 400) × (500 / 1000) ＝ 500 m。",
                  "步驟 2：比較實際地形高程 Z_M ＝ 530 m 與視線高度 500 m，因 530 m ＞ 500 m，視線遭山脊阻擋。"
                ],
                conceptBasis: "視域分析中，視線上任一點之實際地形若高於視線內插高度，即產生遮蔽盲區。",
                optionAnalysis: {
                  A: "錯誤原因：即使 B 點高於 M 點，只要 M 點突穿 A、B 兩點連線仍會遮蔽視線。",
                  B: "錯誤原因：400 m 與 600 m 的中點視線高度應為 500 m，非 550 m。",
                  C: "錯誤原因：當 B 高於 A 時，中間地形只要低於連線高度即可，不必低於 A。",
                  D: "正確原因：視線中點高度 500 m ＜ 山脊高程 530 m，故無法通視。"
                }
              }
            },
            {
              id: "geo-g3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "在 GIS 軟體中將 DEM 轉換為地形暈渲圖（Hillshade）以輔助判讀山脊與河谷時，預設模擬太陽光源方位角通常設為 315°（西北方），其主要原因為何？",
              options: [
                { label: "A", text: "臺灣全年太陽均位於西北方天空" },
                { label: "B", text: "符合人類慣用左上角受光的視覺心理，避免山脊與河谷凹凸反轉" },
                { label: "C", text: "西北方光源可完全消除地形陰影以利精準量測面積" },
                { label: "D", text: "衛星軌道固定於西北方向進行雷達側視掃描" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：北半球真實太陽多偏南方，但若地圖採用南方（下方）光源，陰影會落在山北側（圖上方）。",
                  "步驟 2：人類大腦習慣光線由左上方照射，若下方受光極易產生「偽立體效應」（將山脈看成凹谷），故暈渲慣用西北方 315°。"
                ],
                conceptBasis: "地形暈渲採西北方（315°）光源是基於人類視覺感知原則，而非真實太陽方位。",
                optionAnalysis: {
                  A: "錯誤原因：臺灣位於北回歸線附近，太陽大多偏南或正上空，並非全年在西北方。",
                  B: "正確原因：左上方（西北 315°）受光最符合人類立體視覺習慣，能避免凹凸反轉錯覺。",
                  C: "錯誤原因：暈渲正是刻意製造明暗陰影來呈現立體感，並非消除陰影。",
                  D: "錯誤原因：暈渲是由 DEM 數值計算模擬光源，與衛星雷達掃描方向無關。"
                }
              }
            },
            {
              id: "geo-g3-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科計算",
              stem: "[超綱延伸] 某 10 公尺解析度 DEM 的 3×3 視窗中，中心像元正東側高程為 246 m、正西側為 240 m、正北側為 250 m、正南側為 242 m。依有限差分雙軸梯度法估算中心像元的坡度最接近下列何者？",
              options: [
                { label: "A", text: "50%" },
                { label: "B", text: "40%" },
                { label: "C", text: "30%" },
                { label: "D", text: "70%" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：東西向跨距 2Δx ＝ 2 × 10 ＝ 20 m，Sx ＝ (246 − 240) / 20 ＝ 0.30。",
                  "步驟 2：南北向跨距 2Δy ＝ 2 × 10 ＝ 20 m，Sy ＝ (250 − 242) / 20 ＝ 0.40。",
                  "步驟 3：合成總坡度 ＝ √(0.30² ＋ 0.40²) ＝ √(0.09 ＋ 0.16) ＝ 0.50 ＝ 50%。"
                ],
                conceptBasis: "3×3 網格有限差分法：tan θ ＝ √(Sx² ＋ Sy²)，其中分母為相隔兩格距離 2Δx。",
                optionAnalysis: {
                  A: "正確原因：√(0.3² ＋ 0.4²) ＝ 0.50，即 50%。",
                  B: "錯誤原因：僅計算南北向單軸坡度 Sy ＝ 40%，未合成東西向分量。",
                  C: "錯誤原因：僅計算東西向單軸坡度 Sx ＝ 30%，未合成南北向分量。",
                  D: "錯誤原因：誤將 Sx 與 Sy 直接相加（30% ＋ 40% ＝ 70%）而非取向量和。"
                }
              }
            },
            {
              id: "geo-g3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 航測原理",
              stem: "[超綱延伸] 關於航空攝影測量中的「中心投影高差位移」與「正射影像（Orthophoto）」校正，下列敘述何者正確？",
              options: [
                { label: "A", text: "建物越靠近像片正中心，其向外傾倒的高差位移量越大" },
                { label: "B", text: "航高越高時，同一棟摩天大樓在航照上的高差位移量越大" },
                { label: "C", text: "正射影像僅需進行色彩平衡，無須搭配 DEM 即可消除地形起伏造成的幾何變形" },
                { label: "D", text: "航測立體像對通常需保持約 60% 航向重疊，才能重建地表立體高程" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：由高差位移公式 Δr ＝ (r · h) / H 可知，位移量與像點距中心距離 r 及物高 h 成正比，與航高 H 成反比。",
                  "步驟 2：欲從航照立體量測高程，相鄰兩張像片須具備約 60% 航向重疊以產生立體視差，並搭配 DEM 校正方能產製正射影像。"
                ],
                conceptBasis: "中心投影高差位移公式 Δr ＝ rh/H、立體像對 60% 重疊與正射糾正原理。",
                optionAnalysis: {
                  A: "錯誤原因：像片正中心（r ＝ 0）處無高差位移，越靠近邊緣（r 越大）傾倒越明顯。",
                  B: "錯誤原因：位移量與航高 H 成反比，飛得越高反而高差位移越小。",
                  C: "錯誤原因：正射糾正的核心正是導入 DEM 修正地形高差位移，僅調色彩無法修正幾何變形。",
                  D: "正確原因：約 60% 航向重疊可確保地表每點至少出現在兩張相片中，構成立體像對。"
                }
              }
            }
          ]
        },
        {
          id: "g3-1-u2",
          gradeId: "g3",
          gradeLabel: "高三",
          semesterId: "g3-1",
          semesterLabel: "三上",
          bookLabel: "選修地理I",
          track: "選修I",
          code: "Ch2",
          title: "進階空間分析、空間內插與網格決策",
          subtitle: "多準則加權疊圖（MCDA）、核密度估計（KDE）、IDW／Kriging 空間內插與空間自相關 Moran's I",
          examTags: ["分科必考", "MCDA選址", "IDW空間內插", "Moran's I"],
          summary:
            "從布林邏輯疊圖進階至多準則決策分析（MCDA）加權評分，掌握核密度估計（KDE）偵測空間熱區，並理解地理學第一定律所衍生的反距離權重（IDW）、克利金（Kriging）內插與 Moran's I 空間自相關檢定。",
          lessons: {
            basic: {
              focus: "區分布林邏輯疊圖與多準則加權疊圖（MCDA），理解空間熱區與核密度估計（KDE）",
              keyPoints: [
                {
                  heading: "多準則決策分析（MCDA）與加權網格疊圖",
                  content:
                    "傳統布林疊圖（AND/OR）僅輸出「符合（1）或不符合（0）」，難以區分候選地點的優劣程度。多準則決策分析（MCDA）先將各因子圖層（如坡度、距交通幹道、人口密度）標準化為統一量尺（如 1～5 分），再依專家或政策重要性賦予權重 wi（Σwi ＝ 1），加權總和後即得空間適宜度分級圖。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>S</mi><mo>=</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msub><mi>w</mi><mi>i</mi></msub><mo>⋅</mo><msub><mi>x</mi><mi>i</mi></msub><mspace width="0.8em"/><mo>(</mo><mo>∑</mo><msub><mi>w</mi><mi>i</mi></msub><mo>=</mo><mn>1</mn><mo>)</mo></mrow></math>',
                  svgCaption: "多準則加權網格疊圖（坡度 0.4 ＋ 交通 0.6）合成綜合適宜度矩陣示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多準則加權網格疊圖計算圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g stroke="#2563eb" stroke-width="1.4" fill="#eff6ff"><rect x="36" y="80" width="46" height="46"/><rect x="82" y="80" width="46" height="46"/><rect x="36" y="126" width="46" height="46"/><rect x="82" y="126" width="46" height="46"/></g><g stroke="#0d9488" stroke-width="1.4" fill="#f0fdfa"><rect x="184" y="80" width="46" height="46"/><rect x="230" y="80" width="46" height="46"/><rect x="184" y="126" width="46" height="46"/><rect x="230" y="126" width="46" height="46"/></g><g stroke="#d97706" stroke-width="1.6"><rect x="342" y="80" width="52" height="46" fill="#fef3c7"/><rect x="394" y="80" width="52" height="46" fill="#fde68a"/><rect x="342" y="126" width="52" height="46" fill="#fef3c7"/><rect x="394" y="126" width="52" height="46" fill="#f59e0b" opacity="0.45"/></g><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">多準則決策分析（MCDA）加權網格疊圖</text><text x="82" y="68" font-weight="700" fill="#1d4ed8">因子 A（權重 0.4）</text><text x="230" y="68" font-weight="700" fill="#0f766e">因子 B（權重 0.6）</text><text x="394" y="68" font-weight="700" fill="#b45309">綜合評分 S</text><text x="59" y="108" font-weight="700" fill="#1e3a8a">2</text><text x="105" y="108" font-weight="700" fill="#1e3a8a">4</text><text x="59" y="154" font-weight="700" fill="#1e3a8a">3</text><text x="105" y="154" font-weight="700" fill="#1e3a8a">5</text><text x="156" y="132" font-size="18" font-weight="700" fill="#475569">＋</text><text x="207" y="108" font-weight="700" fill="#0f766e">5</text><text x="253" y="108" font-weight="700" fill="#0f766e">3</text><text x="207" y="154" font-weight="700" fill="#0f766e">2</text><text x="253" y="154" font-weight="700" fill="#0f766e">4</text><text x="309" y="132" font-size="18" font-weight="700" fill="#475569">＝</text><text x="368" y="108" font-weight="700" fill="#92400e">3.8</text><text x="420" y="108" font-weight="700" fill="#92400e">3.4</text><text x="368" y="154" font-weight="700" fill="#92400e">2.4</text><text x="420" y="154" font-weight="700" fill="#9a3412">4.4 ★</text><text x="240" y="210" font-size="11" fill="#334155">例：右下像元 S ＝ 5 × 0.4 ＋ 4 × 0.6 ＝ 2.0 ＋ 2.4 ＝ 4.4（最佳選址）</text><text x="240" y="236" font-size="11" fill="#475569">限制性條件（如斷層帶、行水區）常以布林遮罩乘以 0 直接排除</text></g></svg>'
                },
                {
                  heading: "核密度估計（KDE）與空間熱區偵測",
                  content:
                    "核密度估計（Kernel Density Estimation）將離散的點事件（如登革熱病例、交通事故、犯罪地點）轉化為連續平滑的密度表面。每個事件點在指定的「搜尋半徑（Bandwidth）」內形成一個由中心向外遞減的鐘形核函數，各點曲面疊加後即可標定高密度熱區；半徑過大則過度平滑、過小則呈現碎片化。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>f</mi><mo>^</mo></mover><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mi>n</mi><msup><mi>h</mi><mn>2</mn></msup></mrow></mfrac><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mi>K</mi><mrow><mo>(</mo><mfrac><mrow><mi>x</mi><mo>−</mo><msub><mi>x</mi><mi>i</mi></msub></mrow><mi>h</mi></mfrac><mo>)</mo></mrow></mrow></math>',
                  svgCaption: "各事件點之鐘形核函數疊加形成連續空間密度熱區（Bandwidth 影響平滑度）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="核密度估計KDE疊加曲線示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="48" y1="192" x2="432" y2="192" stroke="#334155" stroke-width="2"/><path d="M80,192 Q125,130 170,192" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M120,192 Q165,130 210,192" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M150,192 Q195,130 240,192" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M300,192 Q345,130 390,192" fill="none" stroke="#93c5fd" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M60,192 C95,190 120,108 165,72 C205,104 230,185 275,190 C305,188 325,142 345,132 C365,142 385,188 420,192" fill="#fecaca" fill-opacity="0.45" stroke="#dc2626" stroke-width="2.6"/><circle cx="125" cy="192" r="4" fill="#1d4ed8"/><circle cx="165" cy="192" r="4" fill="#1d4ed8"/><circle cx="195" cy="192" r="4" fill="#1d4ed8"/><circle cx="345" cy="192" r="4" fill="#1d4ed8"/><line x1="345" y1="176" x2="390" y2="176" stroke="#0f766e" stroke-width="2"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">核密度估計（KDE）：點事件核函數疊加與熱區</text><text x="165" y="60" font-weight="700" fill="#b91c1c">高密度熱區（多點疊加）</text><text x="345" y="120" font-weight="700" fill="#b91c1c">單點低密度區</text><text x="368" y="168" font-size="10.5" font-weight="700" fill="#0f766e">半徑 h</text><text x="160" y="212" font-size="11" fill="#1d4ed8">群聚事件點 x₁, x₂, x₃</text><text x="345" y="212" font-size="11" fill="#1d4ed8">孤立點 x₄</text><text x="240" y="240" font-size="11" fill="#475569">搜尋半徑 h 越大，密度表面越平滑（巨觀趨勢）；h 越小越突顯局部細節</text></g></svg>'
                }
              ],
              quickCheck:
                "MCDA 加權疊圖前必須先把不同單位（公尺、度、人/km²）的因子標準化為同一量尺，且權重總和為 1。"
            },
            standard: {
              focus: "掌握空間內插（IDW 反距離權重法）的運算邏輯與地理學第一定律的應用",
              keyPoints: [
                {
                  heading: "地理學第一定律與反距離權重內插（IDW）",
                  content:
                    "陶布勒（Tobler）提出地理學第一定律：「任何事物皆相關，但相近的事物比遙遠的事物更相關。」反距離權重法（IDW）據此利用已知測站（如雨量站、空氣品質測站）的觀測值推估未知點數值，權重與距離的 p 次方成反比（常用 p ＝ 2）；距離越近影響越大，且內插結果必介於已知樣本極大值與極小值之間。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>Z</mi><mo>^</mo></mover><mo>=</mo><mfrac><mrow><mo>∑</mo><mo>(</mo><msub><mi>Z</mi><mi>i</mi></msub><mo>/</mo><msup><msub><mi>d</mi><mi>i</mi></msub><mi>p</mi></msup><mo>)</mo></mrow><mrow><mo>∑</mo><mo>(</mo><mn>1</mn><mo>/</mo><msup><msub><mi>d</mi><mi>i</mi></msub><mi>p</mi></msup><mo>)</mo></mrow></mfrac></mrow></math>',
                  svgCaption: "未知點 P 依據至兩測站 A、B 之距離平方反比（p=2）計算 IDW 加權推估值",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IDW反距離權重內插示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="130" cy="130" r="56" fill="#dbeafe" opacity="0.4" stroke="#93c5fd" stroke-dasharray="4 3"/><circle cx="370" cy="130" r="88" fill="#ccfbf1" opacity="0.35" stroke="#5eead4" stroke-dasharray="4 3"/><line x1="130" y1="130" x2="210" y2="130" stroke="#2563eb" stroke-width="2.4"/><line x1="210" y1="130" x2="370" y2="130" stroke="#0d9488" stroke-width="2.4"/><circle cx="130" cy="130" r="6" fill="#1d4ed8"/><circle cx="370" cy="130" r="6" fill="#0f766e"/><circle cx="210" cy="130" r="6.5" fill="#e11d48"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">反距離權重內插（IDW, p ＝ 2）權重分配示意</text><text x="130" y="108" font-weight="700" fill="#1d4ed8">測站 A (Z＝80)</text><text x="370" y="108" font-weight="700" fill="#0f766e">測站 B (Z＝30)</text><text x="210" y="108" font-weight="700" fill="#be123c">未知點 P</text><text x="170" y="150" font-size="11" font-weight="700" fill="#1d4ed8">d₁ ＝ 1 km</text><text x="290" y="150" font-size="11" font-weight="700" fill="#0f766e">d₂ ＝ 2 km</text><text x="170" y="170" font-size="10.5" fill="#1e3a8a">權重 w₁ ＝ 1/1² ＝ 1</text><text x="290" y="170" font-size="10.5" fill="#0f766e">權重 w₂ ＝ 1/2² ＝ 0.25</text><text x="240" y="212" font-weight="700" fill="#be123c">推估值 Ẑ ＝ (80×1 ＋ 30×0.25) ÷ (1 ＋ 0.25) ＝ 70</text><text x="240" y="238" font-size="11" fill="#475569">特徵：IDW 為精確內插，不會預測出高於最高測站或低於最低測站的數值</text></g></svg>'
                },
                {
                  heading: "空間內插法比較：泰森多邊形、IDW 與克利金法",
                  content:
                    "除了 IDW 外，最鄰近法（泰森多邊形／Voronoi）將未知點直接賦予最近測站之數值，邊界會產生劇烈跳躍，常用於流域平均雨量估算；而地統計學的克利金法（Kriging）則先建立半變異元圖（Semivariogram）量化空間自相關結構，除了推估值外還能提供推估誤差（變異數），適合環境污染與礦產儲量評估。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>γ</mi><mo>(</mo><mi>h</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mi>N</mi><mo>(</mo><mi>h</mi><mo>)</mo></mrow></mfrac><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>N</mi><mo>(</mo><mi>h</mi><mo>)</mo></mrow></munderover><msup><mrow><mo>[</mo><mi>Z</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>)</mo><mo>−</mo><mi>Z</mi><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>+</mo><mi>h</mi><mo>)</mo><mo>]</mo></mrow><mn>2</mn></msup></mrow></math>',
                  svgCaption: "三種空間內插法特性比較：泰森多邊形階梯狀、IDW 距離遞減、Kriging 空間結構建模",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="空間內插法剖面特性比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="46" y1="196" x2="438" y2="196" stroke="#334155" stroke-width="1.8"/><line x1="46" y1="196" x2="46" y2="54" stroke="#334155" stroke-width="1.8"/><polyline points="46,148 164,148 164,92 314,92 314,162 430,162" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/><path d="M46,148 Q120,145 164,120 Q208,92 238,92 Q285,92 314,128 Q350,162 430,162" fill="none" stroke="#2563eb" stroke-width="2.4"/><path d="M46,154 C115,152 175,78 238,74 C300,78 345,168 430,166" fill="none" stroke="#0d9488" stroke-width="2.4"/><circle cx="105" cy="148" r="4.5" fill="#0f172a"/><circle cx="238" cy="92" r="4.5" fill="#0f172a"/><circle cx="372" cy="162" r="4.5" fill="#0f172a"/><g class="svg-anno" font-size="11.5"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">泰森多邊形、IDW 與 Kriging 內插曲面剖面比較</text><text x="105" y="172" text-anchor="middle" font-size="10.5" fill="#0f172a">樣本1</text><text x="238" y="114" text-anchor="middle" font-size="10.5" fill="#0f172a">樣本2</text><text x="372" y="182" text-anchor="middle" font-size="10.5" fill="#0f172a">樣本3</text><text x="114" y="82" text-anchor="middle" font-weight="700" fill="#64748b">泰森（階梯斷層）</text><text x="240" y="58" text-anchor="middle" font-weight="700" fill="#0f766e">Kriging（可外推極值＋給誤差）</text><text x="366" y="116" text-anchor="middle" font-weight="700" fill="#1d4ed8">IDW（平滑但不超極值）</text><text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">IDW 屬確定性內插；Kriging 屬地統計內插，能同時輸出推估不確定性（標準誤）</text></g></svg>'
                }
              ],
              quickCheck:
                "IDW 當距離次方 p 越大時，越受最近單一測站主導，易在測站周圍產生「牛眼效應（Bull's-eye）」；若測站極稀疏則誤差大。"
            },
            advanced: {
              focus: "運用全域空間自相關 Moran's I 判讀空間聚集、隨機或均勻分散型態",
              keyPoints: [
                {
                  heading: "[超綱延伸] 空間自相關與全域 Moran's I 指數",
                  content:
                    "空間自相關衡量「鄰近區域的屬性值是否彼此相似」。全域 Moran's I 介於 −1 至 ＋1 之間：I ＞ 0 且達統計顯著（如 Z ＞ 1.96, p ＜ 0.05）代表正向空間自相關（高值鄰高值、低值鄰低值，呈空間群聚）；I ≈ 0 為隨機分布；I ＜ 0 則為負向空間自相關（高低值交錯如西洋棋盤，呈均勻分散）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>I</mi><mo>=</mo><mfrac><mi>n</mi><msub><mi>S</mi><mn>0</mn></msub></mfrac><mfrac><mrow><munder><mo>∑</mo><mi>i</mi></munder><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover><mi>x</mi><mo>‾</mo></mover><mo>)</mo><mo>(</mo><msub><mi>x</mi><mi>j</mi></msub><mo>−</mo><mover><mi>x</mi><mo>‾</mo></mover><mo>)</mo></mrow><mrow><munder><mo>∑</mo><mi>i</mi></munder><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover><mi>x</mi><mo>‾</mo></mover><mo>)</mo></mrow><mn>2</mn></msup></mrow></mfrac></mrow></math>',
                  isExtended: true,
                  svgCaption: "全域 Moran's I 正向群聚（I≈+1）、空間隨機（I≈0）與負向分散（I≈-1）三種格網型態",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Moran I 空間自相關三種分布型態圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g stroke="#334155" stroke-width="1"><rect x="42" y="72" width="28" height="28" fill="#1d4ed8"/><rect x="70" y="72" width="28" height="28" fill="#1d4ed8"/><rect x="98" y="72" width="28" height="28" fill="#eff6ff"/><rect x="126" y="72" width="28" height="28" fill="#eff6ff"/><rect x="42" y="100" width="28" height="28" fill="#1d4ed8"/><rect x="70" y="100" width="28" height="28" fill="#1d4ed8"/><rect x="98" y="100" width="28" height="28" fill="#eff6ff"/><rect x="126" y="100" width="28" height="28" fill="#eff6ff"/><rect x="42" y="128" width="28" height="28" fill="#1d4ed8"/><rect x="70" y="128" width="28" height="28" fill="#1d4ed8"/><rect x="98" y="128" width="28" height="28" fill="#eff6ff"/><rect x="126" y="128" width="28" height="28" fill="#eff6ff"/><rect x="184" y="72" width="28" height="28" fill="#1d4ed8"/><rect x="212" y="72" width="28" height="28" fill="#eff6ff"/><rect x="240" y="72" width="28" height="28" fill="#eff6ff"/><rect x="268" y="72" width="28" height="28" fill="#1d4ed8"/><rect x="184" y="100" width="28" height="28" fill="#eff6ff"/><rect x="212" y="100" width="28" height="28" fill="#1d4ed8"/><rect x="240" y="100" width="28" height="28" fill="#1d4ed8"/><rect x="268" y="100" width="28" height="28" fill="#eff6ff"/><rect x="184" y="128" width="28" height="28" fill="#1d4ed8"/><rect x="212" y="128" width="28" height="28" fill="#eff6ff"/><rect x="240" y="128" width="28" height="28" fill="#1d4ed8"/><rect x="268" y="128" width="28" height="28" fill="#eff6ff"/><rect x="326" y="72" width="28" height="28" fill="#1d4ed8"/><rect x="354" y="72" width="28" height="28" fill="#eff6ff"/><rect x="382" y="72" width="28" height="28" fill="#1d4ed8"/><rect x="410" y="72" width="28" height="28" fill="#eff6ff"/><rect x="326" y="100" width="28" height="28" fill="#eff6ff"/><rect x="354" y="100" width="28" height="28" fill="#1d4ed8"/><rect x="382" y="100" width="28" height="28" fill="#eff6ff"/><rect x="410" y="100" width="28" height="28" fill="#1d4ed8"/><rect x="326" y="128" width="28" height="28" fill="#1d4ed8"/><rect x="354" y="128" width="28" height="28" fill="#eff6ff"/><rect x="382" y="128" width="28" height="28" fill="#1d4ed8"/><rect x="410" y="128" width="28" height="28" fill="#eff6ff"/></g><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 全域空間自相關 Moran\'s I 三種型態</text><text x="98" y="60" font-weight="700" fill="#1d4ed8">I ＞ 0（正自相關）</text><text x="240" y="60" font-weight="700" fill="#475569">I ≈ 0（隨機分布）</text><text x="382" y="60" font-weight="700" fill="#be123c">I ＜ 0（負自相關）</text><text x="98" y="182" font-weight="700" fill="#1e3a8a">空間群聚（Clustered）</text><text x="240" y="182" font-weight="700" fill="#475569">無空間規律（Random）</text><text x="382" y="182" font-weight="700" fill="#9f1239">均勻交錯（Dispersed）</text><text x="98" y="204" font-size="10.5" fill="#334155">例：房價、登革熱熱區</text><text x="240" y="204" font-size="10.5" fill="#334155">Z 分數落於 ±1.96 內</text><text x="382" y="204" font-size="10.5" fill="#334155">例：互斥競爭設施</text><text x="240" y="238" font-size="11" fill="#475569">局部指標 LISA 可進一步指出高-高（HH 熱區）、低-低（LL 冷區）與空間異常值（HL/LH）</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 局部空間自相關（LISA）四象限判讀",
                  content:
                    "全域 Moran's I 僅能得知整個研究區是否群聚，無法標示熱區位置；局部空間自相關（LISA）將每個區域繪於「自身標準化值 vs. 鄰居加權平均值」的四象限散佈圖中：第一象限 HH 為顯著熱區、第三象限 LL 為顯著冷區、第二象限 LH（低值被高值包圍）與第四象限 HL（高值被低值包圍）則代表空間異常值。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>I</mi><mi>i</mi></msub><mo>=</mo><msub><mi>z</mi><mi>i</mi></msub><munder><mo>∑</mo><mi>j</mi></munder><msub><mi>w</mi><mrow><mi>i</mi><mi>j</mi></mrow></msub><msub><mi>z</mi><mi>j</mi></msub></mrow></math>',
                  isExtended: true,
                  svgCaption: "LISA 空間自相關四象限（HH 熱區、LL 冷區、HL 與 LH 異常值）示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="LISA局部空間自相關四象限圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-1-u2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="240" y="54" width="144" height="78" fill="#fee2e2" opacity="0.65"/><rect x="96" y="132" width="144" height="78" fill="#dbeafe" opacity="0.65"/><rect x="96" y="54" width="144" height="78" fill="#fef3c7" opacity="0.45"/><rect x="240" y="132" width="144" height="78" fill="#f3e8ff" opacity="0.45"/><line x1="80" y1="132" x2="404" y2="132" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g3-1-u2-arr1)"/><line x1="240" y1="220" x2="240" y2="44" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g3-1-u2-arr1)"/><line x1="112" y1="196" x2="368" y2="68" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] LISA 局部空間自相關四象限</text><text x="312" y="88" font-weight="700" fill="#b91c1c">HH 熱區（高-高）</text><text x="312" y="108" font-size="10.5" fill="#991b1b">高值與高值相鄰</text><text x="168" y="168" font-weight="700" fill="#1d4ed8">LL 冷區（低-低）</text><text x="168" y="188" font-size="10.5" fill="#1e3a8a">低值與低值相鄰</text><text x="168" y="88" font-weight="700" fill="#b45309">LH 異常（低-高）</text><text x="312" y="168" font-weight="700" fill="#7e22ce">HL 異常（高-低）</text><text x="414" y="136" text-anchor="start" font-size="10.5" fill="#334155">自身 z</text><text x="240" y="242" font-size="11" fill="#475569">迴歸線斜率即為全域 Moran\'s I；HL 區常見於鄉村地帶的孤立商業中心</text></g></svg>'
                }
              ],
              quickCheck:
                "Moran's I ＞ 0 僅表示數值為正，必須同時檢視 Z-score（如 |Z| ＞ 1.96）與 p 值（p ＜ 0.05），確認顯著異於隨機分布才能宣稱空間群聚。"
            }
          },
          confusions: [
            {
              title: "核密度估計（KDE）與反距離權重內插（IDW）用途混淆",
              compareTable: {
                headers: ["分析方法", "輸入資料型態", "輸出物理意義", "典型案例"],
                rows: [
                  ["KDE（核密度估計）", "離散事件點位置（僅需座標，可加權次數）", "單位面積內的「事件密度」（件/km²）", "犯罪熱區、車禍熱點、登革熱病例聚集"],
                  ["IDW（空間內插）", "帶有「連續屬性值」的採樣測站（如雨量、PM2.5）", "未知點的「連續屬性推估值」（mm、μg/m³）", "雨量分布面、氣溫等值面、土壤重金屬濃度"]
                ]
              },
              trapAlert:
                "「計算各處 PM2.5 濃度推估面」絕不可用 KDE（否則測站越密的地方濃度越高）；同理「偵測超商開店熱區」應採 KDE 而非 IDW！"
            },
            {
              title: "布林疊圖與 MCDA 加權疊圖之差異",
              compareTable: {
                headers: ["比較項目", "布林邏輯疊圖（Boolean）", "多準則加權疊圖（MCDA）"],
                rows: [
                  ["圖層編碼", "二元值（0 ＝ 不符合，1 ＝ 符合）", "連續或等級標準化分數（如 1～5 分）"],
                  ["因子重要性", "所有條件同等重要（一票否決）", "可依專業與政策設定差異權重（Σwi ＝ 1）"],
                  ["結果呈現", "僅標出可行區，無法排序優劣", "產生連續適宜度分數，可選出最優基地"]
                ]
              },
              trapAlert:
                "實務選址常採「混合法」：先用布林遮罩排除法定禁建區（如活動斷層、保護區），再對剩餘可行區進行 MCDA 加權排序。"
            }
          ],
          questions: [
            {
              id: "geo-g3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修I基礎",
              stem: "某市政府規劃設立大型物流中心，考量「地價成本（權重 0.3）」、「距國道交流道（權重 0.5）」與「地形平坦度（權重 0.2）」。若甲基地三項標準化評分依序為 4 分、5 分、3 分，其 MCDA 綜合評分為多少？",
              options: [
                { label: "A", text: "4.0 分" },
                { label: "B", text: "4.3 分" },
                { label: "C", text: "4.5 分" },
                { label: "D", text: "4.6 分" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：將各因子評分乘以對應權重：地價 4×0.3 ＝ 1.2，交通 5×0.5 ＝ 2.5，地形 3×0.2 ＝ 0.6。",
                  "步驟 2：加總得綜合評分 S ＝ 1.2 ＋ 2.5 ＋ 0.6 ＝ 4.3 分。"
                ],
                conceptBasis: "MCDA 加權線性組合公式 S ＝ Σ(wi · xi)。",
                optionAnalysis: {
                  A: "錯誤原因：誤算為三項簡單算術平均 (4+5+3)/3 ＝ 4.0 分，忽略權重差異。",
                  B: "正確原因：1.2 ＋ 2.5 ＋ 0.6 ＝ 4.3 分。",
                  C: "錯誤原因：計算加總錯誤。",
                  D: "錯誤原因：誤將地價與交通權重對調。"
                }
              }
            },
            {
              id: "geo-g3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修I基礎",
              stem: "警政單位欲將過去一年全市的「機車竊盜發生地點（點資料）」轉換為連續的「犯罪熱區風險圖」，最適合使用哪一項空間分析工具？",
              options: [
                { label: "A", text: "核密度估計（KDE）" },
                { label: "B", text: "反距離權重內插（IDW）" },
                { label: "C", text: "視域分析（Viewshed）" },
                { label: "D", text: "地形暈渲（Hillshade）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：竊盜地點為離散事件點，目標是計算單位面積內的事件聚集密度。",
                  "步驟 2：核密度估計（KDE）專用於將點事件轉換為平滑連續的熱區密度表面。"
                ],
                conceptBasis: "KDE 用於點事件空間熱區偵測；IDW 用於連續屬性（如雨量、溫度）內插。",
                optionAnalysis: {
                  A: "正確原因：KDE 能依搜尋半徑平滑計算事件密度，準確標定犯罪熱區。",
                  B: "錯誤原因：IDW 需有連續數值屬性（如氣溫、濃度），不適用於純事件點密度統計。",
                  C: "錯誤原因：視域分析用於判斷地形或建物通視遮蔽。",
                  D: "錯誤原因：地形暈渲用於模擬地表立體光影。"
                }
              }
            },
            {
              id: "geo-g3-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "某次梅雨鋒面過境，未知地點 P 周圍有甲、乙兩座雨量站：甲站距 P 點 2 公里、雨量 100 mm；乙站距 P 點 4 公里、雨量 50 mm。以反距離權重法（IDW，距離次方 p ＝ 2）推估 P 點雨量最接近何者？",
              options: [
                { label: "A", text: "75 mm" },
                { label: "B", text: "83 mm" },
                { label: "C", text: "90 mm" },
                { label: "D", text: "95 mm" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算各站權重（w ＝ 1/d²）：w甲 ＝ 1/2² ＝ 0.25，w乙 ＝ 1/4² ＝ 0.0625（比例為 4：1）。",
                  "步驟 2：加權平均 Ẑ ＝ (100×4 ＋ 50×1) ÷ (4 ＋ 1) ＝ 450 ÷ 5 ＝ 90 mm。"
                ],
                conceptBasis: "IDW（p=2）權重與距離平方成反比，距離相差 2 倍時權重相差 4 倍。",
                optionAnalysis: {
                  A: "錯誤原因：僅取簡單平均 (100+50)/2 ＝ 75 mm，未考量距離差異。",
                  B: "錯誤原因：誤用 p ＝ 1（距離一次反比，權重比 2：1），算出 (200+50)/3 ≈ 83.3 mm。",
                  C: "正確原因：距離比 1：2，平方反比權重為 4：1，加權平均恰為 90 mm。",
                  D: "錯誤原因：過度高估近站權重。"
                }
              }
            },
            {
              id: "geo-g3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "在進行核密度估計（KDE）分析都市登革熱病例熱區時，若研究者將「搜尋半徑（Bandwidth）」由 200 公尺大幅擴大至 2000 公尺，輸出結果會產生何種變化？",
              options: [
                { label: "A", text: "局部熱區細節更銳利，呈現許多孤立小斑塊" },
                { label: "B", text: "分析結果會自動轉變為泰森多邊形" },
                { label: "C", text: "病例總數會隨半徑擴大而等比例增加" },
                { label: "D", text: "密度表面變得過度平滑，可能掩蓋鄰里尺度的微熱點" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：搜尋半徑（Bandwidth）決定每個事件點核函數的影響範圍。",
                  "步驟 2：半徑過大時，相距較遠的點會彼此平滑融合，僅呈現巨觀趨勢而遺失社區尺度的局部熱點。"
                ],
                conceptBasis: "KDE 搜尋半徑越大越平滑（偏差增、變異降），越小越細碎。",
                optionAnalysis: {
                  A: "錯誤原因：此為搜尋半徑「縮小」時才會出現的現象。",
                  B: "錯誤原因：KDE 與泰森多邊形演算法完全不同。",
                  C: "錯誤原因：半徑僅改變密度分布的平滑度，不會改變原始病例總數。",
                  D: "正確原因：半徑擴大至 2 公里會使不同里之間的病例平滑混合，掩蓋微尺度熱點。"
                }
              }
            },
            {
              id: "geo-g3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "下列關於反距離權重法（IDW）與克利金法（Kriging）兩種空間內插法的比較，何者正確？",
              options: [
                { label: "A", text: "IDW 可推估出高於已知測站最大值的局部高點" },
                { label: "B", text: "Kriging 屬於地統計法，除推估值外還能輸出推估誤差（變異數）分布" },
                { label: "C", text: "IDW 必須先計算半變異元圖（Semivariogram）才能決定權重" },
                { label: "D", text: "Kriging 僅適用於離散點事件熱區，不能處理連續氣溫資料" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：IDW 為純數學確定性加權平均，推估值必落於樣本最小與最大值之間，無法給出推估誤差。",
                  "步驟 2：Kriging 透過半變異元分析空間自相關，屬最佳線性無偏估計（BLUE），可同時輸出推估不確定性。"
                ],
                conceptBasis: "IDW（確定性、不超極值）vs. Kriging（地統計、半變異元、可估誤差）。",
                optionAnalysis: {
                  A: "錯誤原因：IDW 為正權重加權平均，推估值不可能超過已知樣本極大值或低於極小值。",
                  B: "正確原因：提供推估變異數（誤差圖）是 Kriging 相較於 IDW 的核心優勢。",
                  C: "錯誤原因：計算半變異元圖是 Kriging 的步驟，IDW 僅依距離次方給權重。",
                  D: "錯誤原因：Kriging 正是處理連續空間變數（雨量、氣溫、污染濃度）的進階內插法。"
                }
              }
            },
            {
              id: "geo-g3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科應用",
              stem: "某環保局以 MCDA 評估掩埋場選址，除納入地價、交通、人口等加權因子外，還須強制排除「活動斷層帶 100 公尺內」與「水源水質水量保護區」。在 GIS 網格運算中，對這些禁建區最適當的處理方式為何？",
              options: [
                { label: "A", text: "改用核密度估計（KDE）計算斷層密度" },
                { label: "B", text: "將禁建區給予 1 分、可行區給予 5 分後一起加權平均" },
                { label: "C", text: "將禁建區設為布林遮罩值 0（可行區為 1），最後與加權評分相乘" },
                { label: "D", text: "對禁建區執行 IDW 空間內插填補缺值" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：法定禁建區具有「一票否決」性質，絕不能因地價便宜或交通便利而被補償抵銷。",
                  "步驟 2：建立布林遮罩（禁建＝0，可行＝1）並與加權分數相乘，即可強制將禁建區總分歸零排除。"
                ],
                conceptBasis: "限制性條件（Constraints）採布林遮罩相乘排除，評分性因子（Factors）採加權線性組合。",
                optionAnalysis: {
                  A: "錯誤原因：斷層禁建為明確環域規範，非點事件熱區分析。",
                  B: "錯誤原因：若僅給 1 分參與加權，其他因子滿分仍可能讓禁建區獲得中高總分，違反法規。",
                  C: "正確原因：乘以 0 可確保禁建區無論其他條件多優良都不會被選中。",
                  D: "錯誤原因：IDW 無法用於法定排除條件。"
                }
              }
            },
            {
              id: "geo-g3-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 空間統計",
              stem: "[超綱延伸] 某研究計算全臺各鄉鎮市區「高齡人口比例」的全域 Moran's I，結果為 I ＝ ＋0.64、Z-score ＝ ＋9.8（p ＜ 0.001）。關於此結果的空間意義，下列判讀何者最正確？",
              options: [
                { label: "A", text: "全臺高齡化呈現顯著正向空間自相關，高齡鄉鎮彼此在空間上高度群聚" },
                { label: "B", text: "全臺高齡化呈現隨機分布，與地理位置無關" },
                { label: "C", text: "全臺高齡化呈現顯著負向空間自相關，高齡與年輕鄉鎮如棋盤交錯" },
                { label: "D", text: "全域 Moran's I 已直接標出哪幾個具體鄉鎮屬於高齡異常值" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：Moran's I ＝ ＋0.64 顯著大於 0，且 Z ＝ ＋9.8 遠超過 1.96（p ＜ 0.001），拒絕空間隨機虛無假設。",
                  "步驟 2：此代表強烈正向空間自相關（高值鄰高值、低值鄰低值），呈顯著空間群聚。"
                ],
                conceptBasis: "Moran's I ＞ 0 且 Z ＞ 1.96 代表顯著正向空間自相關（空間群聚）。",
                optionAnalysis: {
                  A: "正確原因：正值且達高度統計顯著，證實高齡化鄉鎮具明顯空間群聚特徵。",
                  B: "錯誤原因：隨機分布的 Moran's I 應接近 0 且 |Z| ＜ 1.96。",
                  C: "錯誤原因：棋盤交錯之分散型態對應 I ＜ 0 且 Z ＜ −1.96。",
                  D: "錯誤原因：全域指標僅給出單一整體數值，欲找出個別異常值須進一步執行局部 LISA。"
                }
              }
            },
            {
              id: "geo-g3-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] LISA判讀",
              stem: "[超綱延伸] 在臺灣各鄉鎮平均所得的局部空間自相關（LISA）分析圖中，某農業縣內唯一的縣治中心（商業與公教集中）被標示為「HL（高-低）」類型，其地理意義為何？",
              options: [
                { label: "A", text: "該市鎮與周圍鄉鎮所得皆高，構成富裕群聚熱區" },
                { label: "B", text: "該市鎮所得資料缺漏，無法計算空間權重" },
                { label: "C", text: "該市鎮所得偏低，卻被高所得都會區包圍" },
                { label: "D", text: "該市鎮所得顯著高於全國平均，但周圍鄰近鄉鎮所得皆偏低，屬空間高值異常區" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：LISA 編碼前字代表「自身屬性高低」，後字代表「周圍鄰居加權平均高低」。",
                  "步驟 2：HL 表示自身為高值（High），鄰域為低值（Low），屬於周圍低所得農村中的高所得核心孤島。"
                ],
                conceptBasis: "LISA 四象限：HH 熱區、LL 冷區、HL 高值異常、LH 低值異常。",
                optionAnalysis: {
                  A: "錯誤原因：此為 HH（高-高）熱區的定義。",
                  B: "錯誤原因：HL 是統計顯著的局部空間型態，並非資料缺漏。",
                  C: "錯誤原因：此為 LH（低-高）異常區的定義。",
                  D: "正確原因：HL 即自身所得高而鄰近鄉鎮所得低之空間異常區。"
                }
              }
            }
          ]
        },
        {
          id: "g3-1-u3",
          gradeId: "g3",
          gradeLabel: "高三",
          semesterId: "g3-1",
          semesterLabel: "三上",
          bookLabel: "選修地理I",
          track: "選修I",
          code: "Ch3",
          title: "地理實察方法、定位量測與開放資料視覺化",
          subtitle: "GNSS／RTK 差分定位、空間抽樣設計、OpenStreetMap 公民製圖與災害潛勢圖製作",
          examTags: ["分科必考", "地理實察", "RTK定位", "空間抽樣"],
          summary:
            "建立完整的地理實察流程，掌握 GNSS 與 RTK 即時動態差分定位原理、四種空間抽樣設計的適用情境，並運用開放資料（政府資料開放平臺、OpenStreetMap）整合製作災害潛勢與主題地圖。",
          lessons: {
            basic: {
              focus: "認識地理實察標準流程、GNSS 定位誤差來源與 RTK 高精度差分定位原理",
              keyPoints: [
                {
                  heading: "GNSS 衛星定位與 RTK 即時動態差分定位",
                  content:
                    "全球導航衛星系統（GNSS，含美國 GPS、俄羅斯 GLONASS、歐盟 Galileo、中國北斗）至少需同時接收 4 顆衛星訊號才能解算三維座標（X, Y, Z）與接收器時鐘誤差。一般手機定位誤差約 3～10 公尺（受電離層延遲、建築多路徑效應影響）；若加上已知精確座標的地面「基準站」即時傳送修正量，即為 RTK 差分定位，精度可達公分級（1～2 cm）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>d</mi><mo>=</mo><mi>c</mi><mo>⋅</mo><mo>Δ</mo><mi>t</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>至少需 4 顆衛星解 </mtext><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>,</mo><mi>z</mi><mo>,</mo><mo>Δ</mo><msub><mi>t</mi><mtext>鐘差</mtext></msub><mo>)</mo></mrow></math>',
                  svgCaption: "RTK 即時動態差分定位：衛星同時觀測基準站與移動站，即時傳輸誤差修正達公分級精度",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GNSS與RTK差分定位原理圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-1-u3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="110" y="48" width="24" height="14" rx="2" fill="#2563eb"/><rect x="228" y="44" width="24" height="14" rx="2" fill="#2563eb"/><rect x="346" y="48" width="24" height="14" rx="2" fill="#2563eb"/><line x1="122" y1="62" x2="128" y2="162" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="240" y1="58" x2="128" y2="162" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="240" y1="58" x2="352" y2="162" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="358" y1="62" x2="352" y2="162" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="128,162 114,196 142,196" fill="#0d9488" stroke="#0f766e" stroke-width="1.5"/><circle cx="352" cy="176" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><line x1="146" y1="178" x2="332" y2="178" stroke="#e11d48" stroke-width="2.4" marker-end="url(#geo-g3-1-u3-arr1)"/><line x1="40" y1="196" x2="440" y2="196" stroke="#334155" stroke-width="2"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">GNSS 衛星定位與 RTK 差分定位架構</text><text x="240" y="84" font-size="11" fill="#1d4ed8">電離層／對流層共同誤差</text><text x="128" y="216" font-weight="700" fill="#0f766e">已知基準站（Base）</text><text x="352" y="216" font-weight="700" fill="#b45309">田野移動站（Rover）</text><text x="240" y="168" font-weight="700" fill="#be123c">即時傳送差分修正量（4G／無線電）</text><text x="240" y="242" font-size="11" fill="#475569">單點定位誤差約 3～10 m；經 RTK 差分消除共同誤差後，精度可提升至 1～2 cm</text></g></svg>'
                },
                {
                  heading: "地理實察四階段與空間抽樣設計",
                  content:
                    "完整地理實察包含「界定問題與文獻判圖 → 設計抽樣與調查工具 → 實地量測訪談（一手資料） → GIS 視覺化分析與驗證」。在田野調查中常採四種空間抽樣：簡單隨機抽樣（無偏但易遺漏局部）、系統等距抽樣（依固定格網或步距取樣）、分層比例抽樣（依地形／土地利用分層後按面積比例抽樣，最常考）、群集抽樣（先抽數個村里再全數調查，節省交通成本）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>n</mi><mi>i</mi></msub><mo>=</mo><mi>N</mi><mo>×</mo><mfrac><msub><mi>A</mi><mi>i</mi></msub><msub><mi>A</mi><mtext>總</mtext></msub></mfrac></mrow></math>',
                  svgCaption: "簡單隨機、系統等距、分層比例與群集四種空間抽樣設計對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四種空間抽樣方法比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="70" width="96" height="96" fill="#fff" stroke="#64748b" stroke-width="1.4"/><circle cx="44" cy="92" r="3.5" fill="#2563eb"/><circle cx="96" cy="84" r="3.5" fill="#2563eb"/><circle cx="58" cy="136" r="3.5" fill="#2563eb"/><circle cx="104" cy="144" r="3.5" fill="#2563eb"/><circle cx="78" cy="112" r="3.5" fill="#2563eb"/><circle cx="46" cy="154" r="3.5" fill="#2563eb"/><rect x="136" y="70" width="96" height="96" fill="#fff" stroke="#64748b" stroke-width="1.4"/><circle cx="160" cy="94" r="3.5" fill="#0d9488"/><circle cx="208" cy="94" r="3.5" fill="#0d9488"/><circle cx="160" cy="142" r="3.5" fill="#0d9488"/><circle cx="208" cy="142" r="3.5" fill="#0d9488"/><circle cx="184" cy="118" r="3.5" fill="#0d9488"/><rect x="246" y="70" width="96" height="96" fill="#eff6ff" stroke="#64748b" stroke-width="1.4"/><rect x="246" y="128" width="96" height="38" fill="#fef3c7" stroke="#64748b" stroke-width="1"/><circle cx="268" cy="88" r="3.5" fill="#d97706"/><circle cx="316" cy="94" r="3.5" fill="#d97706"/><circle cx="288" cy="112" r="3.5" fill="#d97706"/><circle cx="272" cy="146" r="3.5" fill="#d97706"/><circle cx="318" cy="148" r="3.5" fill="#d97706"/><rect x="356" y="70" width="96" height="96" fill="#fff" stroke="#64748b" stroke-width="1.4"/><circle cx="384" cy="96" r="18" fill="#fee2e2" stroke="#dc2626" stroke-dasharray="3 2"/><circle cx="378" cy="92" r="3" fill="#dc2626"/><circle cx="390" cy="94" r="3" fill="#dc2626"/><circle cx="384" cy="104" r="3" fill="#dc2626"/><circle cx="424" cy="140" r="18" fill="#fee2e2" stroke="#dc2626" stroke-dasharray="3 2"/><circle cx="418" cy="136" r="3" fill="#dc2626"/><circle cx="430" cy="138" r="3" fill="#dc2626"/><circle cx="424" cy="148" r="3" fill="#dc2626"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">地理實察四種空間抽樣設計比較</text><text x="74" y="60" font-weight="700" fill="#1d4ed8">簡單隨機抽樣</text><text x="184" y="60" font-weight="700" fill="#0f766e">系統等距抽樣</text><text x="294" y="60" font-weight="700" fill="#b45309">分層比例抽樣</text><text x="404" y="60" font-weight="700" fill="#b91c1c">群集抽樣</text><text x="74" y="186" fill="#334155">機率均等但易疏密不均</text><text x="184" y="186" fill="#334155">格網均布、適合剖面</text><text x="294" y="186" fill="#334155">確保各分區皆有代表</text><text x="404" y="186" fill="#334155">省交通費但誤差略高</text><text x="240" y="236" fill="#475569">若研究區含明顯異質地帶（如山地、丘陵、平原），應優先採「分層比例抽樣」</text></g></svg>'
                }
              ],
              quickCheck:
                "高樓林立的都市峽谷易造成衛星訊號經玻璃帷幕反射的「多路徑效應（Multipath）」，大幅降低手機 GNSS 定位精度。"
            },
            standard: {
              focus: "運用自願性地理資訊（VGI／OpenStreetMap）與開放資料製作災害潛勢圖",
              keyPoints: [
                {
                  heading: "開放資料（Open Data）與公民製圖（OSM / VGI）",
                  content:
                    "開放資料強調免費取用、機器可讀（如 CSV、GeoJSON、Shapefile）與開放授權（如 CC BY）。自願性地理資訊（VGI）以 OpenStreetMap（OSM）最具代表性，由全球志工利用航照與田野 GPS 軌跡共同繪製道路、建物與避難設施，在重大震災（如海地地震、花蓮地震）後的緊急救災圖資更新上展現極高時效性。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>OSM 拓樸要素</mtext><mo>=</mo><mo>{</mo><mtext>節點 Node</mtext><mo>,</mo><mspace width="0.4em"/><mtext>路徑 Way</mtext><mo>,</mo><mspace width="0.4em"/><mtext>關聯 Relation</mtext><mo>}</mo></mrow></math>',
                  svgCaption: "開放政府圖資與 OSM 公民製圖整合為災害應變與實察主題地圖流程",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="開放資料與OSM整合製圖流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-1-u3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="64" width="126" height="52" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="30" y="138" width="126" height="52" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><rect x="196" y="96" width="110" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="342" y="96" width="110" height="62" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><line x1="156" y1="90" x2="192" y2="116" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-1-u3-arr2)"/><line x1="156" y1="164" x2="192" y2="138" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-1-u3-arr2)"/><line x1="306" y1="127" x2="338" y2="127" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-1-u3-arr2)"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">開放資料與 OSM（VGI）整合災害潛勢圖流程</text><text x="93" y="86" font-weight="700" fill="#1e3a8a">政府開放圖資</text><text x="93" y="104" font-size="10.5" fill="#1e40af">淹水／土石流潛勢、DEM</text><text x="93" y="160" font-weight="700" fill="#166534">OSM 公民製圖</text><text x="93" y="178" font-size="10.5" fill="#15803d">建物、巷道、避難所</text><text x="251" y="122" font-weight="700" fill="#92400e">GIS 座標統一</text><text x="251" y="142" font-size="10.5" fill="#b45309">TWD97 / WGS84 疊圖</text><text x="397" y="122" font-weight="700" fill="#991b1b">防災決策圖</text><text x="397" y="142" font-size="10.5" fill="#b91c1c">撤離路線與風險熱區</text><text x="240" y="228" font-size="11" fill="#475569">VGI 優點為更新快、成本低；缺點為資料品質不均（鄉村圖資密度常低於都市）</text></g></svg>'
                },
                {
                  heading: "地圖成圖精準度與比例尺對應關係",
                  content:
                    "製圖學規範一般人眼在紙本地圖上的最小可辨識位置誤差約為圖上 0.5 mm（0.0005 m）。因此若實測 GNSS 誤差為 E 公尺，該量測資料所能支撐的最大合理成圖比例尺分母為 M ＝ E / 0.0005 ＝ 2000E。例如手機誤差 5 公尺僅適合繪製 1：10,000 以下的小比例尺圖，欲繪製 1：1,000 都市地籍圖則須使用誤差小於 0.5 公尺的 RTK 儀器。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>最小允許比例尺分母 </mtext><mi>M</mi><mo>=</mo><mfrac><msub><mi>E</mi><mtext>實地(m)</mtext></msub><mrow><mn>0.0005</mn><mtext> m</mtext></mrow></mfrac><mo>=</mo><mn>2000</mn><mo>⋅</mo><msub><mi>E</mi><mtext>實地(m)</mtext></msub></mrow></math>',
                  svgCaption: "不同定位儀器（手機 GNSS、DGPS、RTK）精度與適用成圖比例尺對應",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="定位精度與成圖比例尺對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="44" y="66" width="118" height="122" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><rect x="181" y="66" width="118" height="122" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><rect x="318" y="66" width="118" height="122" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">定位誤差與合理成圖比例尺對照（圖上 0.5 mm 準則）</text><text x="103" y="90" font-weight="700" fill="#991b1b">一般手機 GNSS</text><text x="103" y="116" font-size="11" fill="#b91c1c">誤差：約 5 m</text><text x="103" y="142" font-size="11" fill="#334155">適用比例尺：</text><text x="103" y="164" font-weight="700" fill="#991b1b">1：10,000 以下</text><text x="240" y="90" font-weight="700" fill="#92400e">DGPS 差分</text><text x="240" y="116" font-size="11" fill="#b45309">誤差：約 0.5～1 m</text><text x="240" y="142" font-size="11" fill="#334155">適用比例尺：</text><text x="240" y="164" font-weight="700" fill="#92400e">1：2,000 以下</text><text x="377" y="90" font-weight="700" fill="#166534">RTK 動態差分</text><text x="377" y="116" font-size="11" fill="#15803d">誤差：1～2 cm</text><text x="377" y="142" font-size="11" fill="#334155">適用比例尺：</text><text x="377" y="164" font-weight="700" fill="#166534">1：500 地籍測量</text><text x="240" y="232" font-size="11" fill="#475569">口訣：實地誤差（公尺）× 2000 ＝ 最小合理比例尺分母</text></g></svg>'
                }
              ],
              quickCheck:
                "跨平臺套疊開放圖資時，最常見的錯位原因是座標系統不一致（如 TWD97 TM2 與 WGS84 經緯度未統一投影轉換）。"
            },
            advanced: {
              focus: "運用樣方分析（Quadrat Analysis）變異數均值比（VMR）量化檢定田野點資料之空間分布型態",
              keyPoints: [
                {
                  heading: "[超綱延伸] 樣方分析與變異數均值比（VMR）",
                  content:
                    "在生態與聚落實察中，常將研究區劃分為數個等面積樣方（Quadrat）並計數每格內的個體數，計算樣本平均值 x̄ 與變異數 s²，求出變異數均值比 VMR ＝ s² / x̄。依卜瓦松分布特性：VMR ≈ 1 代表空間隨機；VMR ＞ 1（變異大，部分樣方極多、部分為 0）代表群聚分布；VMR ＜ 1（各樣方數量相近，s² 趨近 0）代表均勻分布。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>VMR</mi><mo>=</mo><mfrac><msup><mi>s</mi><mn>2</mn></msup><mover><mi>x</mi><mo>‾</mo></mover></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msup><mi>s</mi><mn>2</mn></msup><mo>=</mo><mfrac><mrow><mo>∑</mo><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><mover><mi>x</mi><mo>‾</mo></mover><mo>)</mo></mrow><mn>2</mn></msup></mrow><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></mfrac></mrow></math>',
                  isExtended: true,
                  svgCaption: "樣方分析 VMR 值判別均勻（VMR<1）、隨機（VMR≈1）與群聚（VMR>1）三種分布",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="樣方分析VMR分布型態判別圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="56" y1="138" x2="424" y2="138" stroke="#334155" stroke-width="2.4"/><rect x="56" y="128" width="110" height="20" rx="4" fill="#dbeafe" stroke="#2563eb"/><rect x="184" y="128" width="110" height="20" rx="4" fill="#f1f5f9" stroke="#64748b"/><rect x="312" y="128" width="112" height="20" rx="4" fill="#fee2e2" stroke="#dc2626"/><circle cx="56" cy="138" r="5" fill="#1d4ed8"/><circle cx="240" cy="138" r="5" fill="#475569"/><circle cx="424" cy="138" r="5" fill="#dc2626"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 樣方分析變異數均值比（VMR ＝ s² / x̄）</text><text x="111" y="92" font-weight="700" fill="#1d4ed8">0 ≤ VMR ＜ 1</text><text x="111" y="114" font-size="11" fill="#1e3a8a">均勻分布（規則）</text><text x="239" y="92" font-weight="700" fill="#475569">VMR ≈ 1</text><text x="239" y="114" font-size="11" fill="#334155">隨機分布（卜瓦松）</text><text x="368" y="92" font-weight="700" fill="#b91c1c">VMR ＞ 1</text><text x="368" y="114" font-size="11" fill="#991b1b">群聚分布（集中）</text><text x="111" y="178" font-size="10.5" fill="#334155">每格數值相近（如 2,2,2,2）</text><text x="239" y="178" font-size="10.5" fill="#334155">變異數約等於平均值</text><text x="368" y="178" font-size="10.5" fill="#334155">極端集中（如 8,0,0,0）</text><text x="240" y="228" font-size="11" fill="#475569">注意：樣方大小（尺度）會影響 VMR 判定結果，屬地理學「可變面積單元問題（MAUP）」</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 可變面積單元問題（MAUP）與實察倫理",
                  content:
                    "在彙整開放資料或田野問卷至行政區邊界（村里、鄉鎮）時，若改變統計單元的空間尺度（尺度效應）或重劃邊界形狀（分區效應），同一批原始資料竟可能得出截然不同的相關係數，稱為「可變面積單元問題（MAUP）」。此外，地理實察蒐集訪談與定位資料須遵守知情同意與個資去識別化倫理。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>MAUP</mtext><mo>=</mo><mtext>尺度效應 (Scale)</mtext><mo>+</mo><mtext>分區效應 (Zoning)</mtext></mrow></math>',
                  isExtended: true,
                  svgCaption: "相同原始資料因不同分區邊界彙整產生迥異平均結果（MAUP 分區效應）示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MAUP可變面積單元問題示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g stroke="#94a3b8" stroke-width="1"><rect x="46" y="74" width="44" height="44" fill="#fee2e2"/><rect x="90" y="74" width="44" height="44" fill="#fee2e2"/><rect x="46" y="118" width="44" height="44" fill="#dbeafe"/><rect x="90" y="118" width="44" height="44" fill="#dbeafe"/></g><rect x="46" y="74" width="88" height="44" fill="none" stroke="#dc2626" stroke-width="2.4"/><rect x="46" y="118" width="88" height="44" fill="none" stroke="#2563eb" stroke-width="2.4"/><g stroke="#94a3b8" stroke-width="1"><rect x="296" y="74" width="44" height="44" fill="#f3e8ff"/><rect x="340" y="74" width="44" height="44" fill="#f3e8ff"/><rect x="296" y="118" width="44" height="44" fill="#f3e8ff"/><rect x="340" y="118" width="44" height="44" fill="#f3e8ff"/></g><rect x="296" y="74" width="44" height="88" fill="none" stroke="#7e22ce" stroke-width="2.4"/><rect x="340" y="74" width="44" height="88" fill="none" stroke="#7e22ce" stroke-width="2.4"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 可變面積單元問題（MAUP 分區效應）</text><text x="90" y="62" font-weight="700" fill="#334155">水平分區（南北切分）</text><text x="340" y="62" font-weight="700" fill="#334155">垂直分區（東西切分）</text><text x="68" y="100" font-weight="700" fill="#991b1b">80</text><text x="112" y="100" font-weight="700" fill="#991b1b">80</text><text x="68" y="144" font-weight="700" fill="#1e3a8a">20</text><text x="112" y="144" font-weight="700" fill="#1e3a8a">20</text><text x="318" y="100" font-weight="700" fill="#581c87">80</text><text x="362" y="100" font-weight="700" fill="#581c87">80</text><text x="318" y="144" font-weight="700" fill="#581c87">20</text><text x="362" y="144" font-weight="700" fill="#581c87">20</text><text x="90" y="186" font-weight="700" fill="#dc2626">區均 80 vs. 20（極端差異）</text><text x="340" y="186" font-weight="700" fill="#7e22ce">區均 50 vs. 50（完全均勻）</text><text x="240" y="232" font-size="11" fill="#475569">同樣四格數值，僅改變統計分區方式即徹底翻轉空間差異結論</text></g></svg>'
                }
              ],
              quickCheck:
                "以空間統計報告解讀社會現象時，須警惕「生態謬誤」（將群體平均特徵直接套用到個別居民）與 MAUP 邊界效應。"
            }
          },
          confusions: [
            {
              title: "四種空間抽樣設計之適用情境與限制",
              compareTable: {
                headers: ["抽樣方法", "操作方式", "最大優勢與潛在限制"],
                rows: [
                  ["簡單隨機抽樣", "完全亂數抽取座標點", "無主觀偏誤；但樣本少時可能全落在單一地帶"],
                  ["系統等距抽樣", "沿剖面或格網固定間距取樣", "空間覆蓋均勻；若地物具週期規律易產生偏差"],
                  ["分層比例抽樣", "先依異質環境分層再按比例隨機抽樣", "確保稀有地帶亦有樣本；須事前具備分區底圖"],
                  ["群集抽樣", "先抽數個村里再全數調查", "大幅節省田野交通與時間；統計抽樣誤差較大"]
                ]
              },
              trapAlert:
                "題目若強調「研究區涵蓋海岸、平原、丘陵三種不同環境，須確保各環境均有代表性樣本」，答案必選「分層比例抽樣」！"
            },
            {
              title: "一手資料與二手資料在地理實察中的區辨",
              compareTable: {
                headers: ["資料類型", "取得來源", "範例"],
                rows: [
                  ["一手資料（Primary）", "研究者親自實地量測、問卷訪談、拍攝記錄", "手持 RTK 測量河階高程、店家實地訪談、田野水質採樣"],
                  ["二手資料（Secondary）", "引用政府、學術機構或他人已彙整發布之資料", "內政部 DEM、氣象署歷史雨量、戶政人口統計、OSM 圖資"]
                ]
              },
              trapAlert:
                "下載政府開放資料平臺的原始 CSV 數據雖然未經二次加工，但非研究者親自實測，仍屬於「二手資料」！"
            }
          ],
          questions: [
            {
              id: "geo-g3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修I基礎",
              stem: "使用全球導航衛星系統（GNSS）進行田野三維定位（經度、緯度、高程）時，接收器至少須同時接收到幾顆衛星訊號，才能一併解算接收器的時鐘誤差？",
              options: [
                { label: "A", text: "2 顆" },
                { label: "B", text: "3 顆" },
                { label: "C", text: "4 顆" },
                { label: "D", text: "6 顆" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：三維空間定位包含 X、Y、Z 三個位置未知數。",
                  "步驟 2：因手持接收器內部石英鐘與衛星原子鐘存在微小時鐘誤差 Δt，共有 4 個未知數，故至少需 4 顆衛星聯立求解。"
                ],
                conceptBasis: "GNSS 三維定位需 4 顆衛星解 (x, y, z, Δt)。",
                optionAnalysis: {
                  A: "錯誤原因：2 顆衛星僅能定出空間一圓環，無法定點。",
                  B: "錯誤原因：3 顆衛星僅能做平面二維定位或未修正鐘差之粗略定位。",
                  C: "正確原因：4 個未知數（X, Y, Z, 鐘差）至少需 4 顆衛星方程式。",
                  D: "錯誤原因：6 顆可提高精度但非最低門檻。"
                }
              }
            },
            {
              id: "geo-g3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修I基礎",
              stem: "某高中地理實察小組欲調查一座面積 100 平方公里集水區的土壤酸鹼度，已知該區由林地（60%）、農地（30%）與建地（10%）構成。小組決定依各土地利用面積比例抽取共 50 個樣點，則農地應抽取幾個樣點？",
              options: [
                { label: "A", text: "10 個" },
                { label: "B", text: "15 個" },
                { label: "C", text: "20 個" },
                { label: "D", text: "30 個" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：分層比例抽樣公式 n_i ＝ 總樣本數 × 該層面積比例。",
                  "步驟 2：農地佔 30%，應抽樣點數 ＝ 50 × 0.30 ＝ 15 個（林地 30 個、建地 5 個）。"
                ],
                conceptBasis: "分層比例抽樣依各分層佔比分配樣本數。",
                optionAnalysis: {
                  A: "錯誤原因：誤以 20% 計算。",
                  B: "正確原因：50 × 30% ＝ 15 個。",
                  C: "錯誤原因：誤算為 40%。",
                  D: "錯誤原因：30 個為林地（60%）的樣點數。"
                }
              }
            },
            {
              id: "geo-g3-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "某實察團隊在臺北信義區高樓林立的街區使用一般手機 GPS 記錄路樹位置，發現定位點經常飄移到馬路對面 15 公尺外。造成此定位誤差的最主要原因為何？",
              options: [
                { label: "A", text: "高樓玻璃帷幕反射衛星訊號，產生嚴重多路徑效應（Multipath）" },
                { label: "B", text: "臺北盆地海拔過低導致衛星訊號無法到達地面" },
                { label: "C", text: "手機未安裝 OpenStreetMap 軟體導致衛星數歸零" },
                { label: "D", text: "地球自轉速度在都市地區特別快" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：衛星無線電波遇到高樓玻璃與金屬牆面會發生反射，使訊號走較長路徑才到達接收器。",
                  "步驟 2：接收器誤將反射延遲時間當作衛星距離變遠，稱為「多路徑效應」，是都市峽谷定位飄移主因。"
                ],
                conceptBasis: "都市高樓區 GNSS 定位誤差主因為遮蔽與多路徑效應。",
                optionAnalysis: {
                  A: "正確原因：多路徑效應會拉長訊號傳播時間，造成十數公尺以上定位飄移。",
                  B: "錯誤原因：衛星訊號覆蓋全球地表，與海拔高低無直接阻斷關係。",
                  C: "錯誤原因：定位晶片接收衛星訊號與是否安裝 OSM 軟體無關。",
                  D: "錯誤原因：地球自轉角速度在全球一致，不會在都市改變。"
                }
              }
            },
            {
              id: "geo-g3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "依製圖學「人眼最小可辨識圖上誤差 0.5 mm」準則，若某田野調查使用的手持 GNSS 定位平均誤差為 4 公尺，此批實測資料最適合套疊繪製的最大合理比例尺為下列何者？",
              options: [
                { label: "A", text: "1：1,000" },
                { label: "B", text: "1：2,000" },
                { label: "C", text: "1：5,000" },
                { label: "D", text: "1：8,000" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：圖上 0.5 mm ＝ 0.0005 m，實地誤差 E ＝ 4 m。",
                  "步驟 2：最小合理比例尺分母 M ＝ 4 ÷ 0.0005 ＝ 8,000，故最大合理比例尺為 1：8,000（不可畫成更大比例尺如 1：1,000）。"
                ],
                conceptBasis: "比例尺分母 M ＝ 實地誤差（m）÷ 0.0005 m ＝ 2000 × E。",
                optionAnalysis: {
                  A: "錯誤原因：1：1,000 圖上 0.5 mm 僅容許 0.5 m 實地誤差，4 m 誤差在圖上會歪斜達 4 mm。",
                  B: "錯誤原因：1：2,000 僅容許 1 m 實地誤差。",
                  C: "錯誤原因：1：5,000 僅容許 2.5 m 實地誤差。",
                  D: "正確原因：4 m × 2000 ＝ 8,000，對應 1：8,000。"
                }
              }
            },
            {
              id: "geo-g3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "關於「自願性地理資訊（VGI）」如 OpenStreetMap（OSM）在重大天然災害發生後的應用與限制，下列敘述何者最為正確？",
              options: [
                { label: "A", text: "OSM 僅能由政府測繪機關人員編輯，一般公民無權修改" },
                { label: "B", text: "OSM 具高度時效性，災後全球志工可迅速依據最新空拍圖標註坍塌建物與阻斷道路" },
                { label: "C", text: "OSM 圖資在偏遠山區與繁華都會區的精細度與更新頻率完全一致" },
                { label: "D", text: "OSM 圖資受商業專利保護，無法匯出為開放格式供 GIS 軟體分析" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：OSM 屬開放授權（ODbL）的群眾外包地理圖資，任何註冊志工皆可參與繪圖與更新。",
                  "步驟 2：災後透過人道開放街圖團隊（HOT）動員全球志工快速判圖，但平時存在城鄉數位落差導致品質不均。"
                ],
                conceptBasis: "VGI／OSM 具高時效、低成本、開放授權優勢，但面臨品質與空間覆蓋不均限制。",
                optionAnalysis: {
                  A: "錯誤原因：OSM 核心精神即為開放公民協作編輯。",
                  B: "正確原因：災後快速群眾製圖是 VGI 最具代表性的社會貢獻。",
                  C: "錯誤原因：VGI 常有明顯城鄉落差，人口稠密區圖資遠比偏鄉詳盡。",
                  D: "錯誤原因：OSM 採開放資料庫授權，可直接匯出 GeoJSON/Shapefile 供 QGIS 等分析。"
                }
              }
            },
            {
              id: "geo-g3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科應用",
              stem: "某生將政府開放平臺下載的「土石流潛勢溪流圖層（TWD97 TM2 座標）」與手機實察記錄的「避難所點位（WGS84 經緯度）」直接疊合，卻發現兩者無法重疊顯示。最可能的原因與修正方式為何？",
              options: [
                { label: "A", text: "座標參考系統（CRS）不一致，須在 GIS 中執行投影轉換統一為同一座標系" },
                { label: "B", text: "因為手機定位資料不能與政府資料放在同一個專案中" },
                { label: "C", text: "須將兩個圖層全部轉為 JPG 圖片後手動對齊" },
                { label: "D", text: "因為土石流溪流屬於網格資料，無法與點資料疊加" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：TWD97 TM2 為平面公尺座標（如 X≈250000, Y≈2700000），WGS84 為球面經緯度（如 121.5°, 25.0°）。",
                  "步驟 2：若未設定正確 CRS 並執行投影轉換，兩者數值差距數十萬倍必然無法套合。"
                ],
                conceptBasis: "跨來源空間資料疊圖前，必須先確認並統一座標參考系統（CRS）。",
                optionAnalysis: {
                  A: "正確原因：統一執行 CRS 投影轉換即可讓兩圖層精準套合。",
                  B: "錯誤原因：不同來源空間資料只要統一座標系即可無縫套疊。",
                  C: "錯誤原因：轉為無空間參考的 JPG 會喪失所有座標與屬性分析能力。",
                  D: "錯誤原因：向量點、線、面與網格皆可在 GIS 中同框套疊。"
                }
              }
            },
            {
              id: "geo-g3-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 樣方分析",
              stem: "[超綱延伸] 某生態實察組將草地劃分為 5 個等面積樣方，計數某外來種雜草株數依序為 0, 0, 1, 2, 12（平均值 x̄ ＝ 3，樣本變異數 s² ＝ 26）。依變異數均值比（VMR）判定，該外來種的空間分布型態為何？",
              options: [
                { label: "A", text: "VMR ≈ 0.12，呈均勻分布" },
                { label: "B", text: "VMR ≈ 1.00，呈隨機分布" },
                { label: "C", text: "VMR ≈ 8.67，呈顯著群聚分布" },
                { label: "D", text: "VMR ≈ 26.0，呈規則等距分布" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：代入公式 VMR ＝ s² / x̄ ＝ 26 ÷ 3 ≈ 8.67。",
                  "步驟 2：因 VMR ＝ 8.67 遠大於 1（多數樣方為 0，單一樣方高達 12），顯示個體強烈集中，屬群聚分布。"
                ],
                conceptBasis: "樣方分析 VMR ＝ s² / x̄：＞1 群聚、≈1 隨機、＜1 均勻。",
                optionAnalysis: {
                  A: "錯誤原因：將分子與分母顛倒計算（3 ÷ 26 ≈ 0.12）。",
                  B: "錯誤原因：變異數 26 遠大於平均值 3，非隨機分布。",
                  C: "正確原因：26 ÷ 3 ≈ 8.67 ＞ 1，明確為群聚分布。",
                  D: "錯誤原因：忘記除以平均值 3，且 VMR 遠大於 1 應為群聚而非規則等距。"
                }
              }
            },
            {
              id: "geo-g3-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 空間統計誤差",
              stem: "[超綱延伸] 某研究分析同一批全市家戶所得與學歷原始資料，發現以「村里」為單元彙整時兩者相關係數為 0.52，但改以「行政區」合併彙整後相關係數竟升至 0.86。此現象最貼切對應地理學中的哪一概念？",
              options: [
                { label: "A", text: "多路徑效應（Multipath Effect）" },
                { label: "B", text: "克利金半變異元塊金效應" },
                { label: "C", text: "地形高差位移效應" },
                { label: "D", text: "可變面積單元問題（MAUP）中的尺度效應" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：原始點資料未變，僅因彙整的空間單元從較小的「村里」放大為較大的「行政區」，即導致統計相關係數大幅改變。",
                  "步驟 2：此為空間分析經典的「可變面積單元問題（MAUP）」之尺度效應（Scale Effect）。"
                ],
                conceptBasis: "MAUP 包含尺度效應（合併不同大小單元）與分區效應（改變邊界形狀）。",
                optionAnalysis: {
                  A: "錯誤原因：多路徑效應是 GNSS 衛星訊號反射干擾。",
                  B: "錯誤原因：塊金效應屬於地統計半變異元的微尺度隨機誤差。",
                  C: "錯誤原因：高差位移為航空攝影中心投影的幾何變形。",
                  D: "正確原因：改變空間彙整尺度導致統計結果劇變，正是 MAUP 尺度效應。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "g3-2",
      semesterLabel: "三下",
      bookTitle: "選修地理 II：社會環境議題與永續發展",
      units: [
        {
          id: "g3-2-u1",
          gradeId: "g3",
          gradeLabel: "高三",
          semesterId: "g3-2",
          semesterLabel: "三下",
          bookLabel: "選修地理II",
          track: "選修II",
          code: "Ch4",
          title: "氣候變遷、天然災害與環境風險治理",
          subtitle: "IPCC AR6 情境、淨零碳排、歐盟 CBAM 碳邊境調整機制、調適與減緩、國土防災",
          examTags: ["分科必考", "選修地理II", "IPCC AR6", "歐盟CBAM"],
          summary:
            "解析 IPCC AR6 氣候變遷科學證據與 SSP 排放路徑，區分「減緩（Mitigation）」與「調適（Adaptation）」兩大策略，掌握碳定價、歐盟 CBAM 碳邊境調整機制與風險方程式（危害度×暴露度×脆弱度）在國土防災上的治理應用。",
          lessons: {
            basic: {
              focus: "區分氣候變遷「減緩」與「調適」策略，理解 IPCC AR6 核心發現與淨零碳排意義",
              keyPoints: [
                {
                  heading: "氣候變遷「減緩（Mitigation）」與「調適（Adaptation）」",
                  content:
                    "面對全球暖化，人類採取雙軌行動：「減緩」著眼於治本，透過再生能源替代化石燃料、提升能源效率與森林碳匯，減少溫室氣體排放或增加吸收以邁向 2050 淨零排放（Net Zero）；「調適」著眼於治標與韌性，假設氣候極端化已不可避免，透過滯洪池、耐旱作物、海堤加高與預警系統降低災害衝擊。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>淨零排放 (Net Zero)</mtext><mo>⇔</mo><mtext>人為碳排放量</mtext><mo>−</mo><mtext>碳移除／碳匯量</mtext><mo>=</mo><mn>0</mn></mrow></math>',
                  svgCaption: "氣候治理雙軌架構：減緩（治本降碳）與調適（治標增韌性）措施對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氣候變遷減緩與調適策略對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="60" width="190" height="146" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><rect x="256" y="60" width="190" height="146" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><line x1="54" y1="98" x2="204" y2="98" stroke="#86efac" stroke-width="1.4"/><line x1="276" y1="98" x2="426" y2="98" stroke="#93c5fd" stroke-width="1.4"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">氣候變遷治理雙軌：減緩 vs. 調適</text><text x="129" y="86" font-size="12.5" font-weight="700" fill="#166534">減緩（Mitigation／治本）</text><text x="129" y="122" fill="#14532d">• 綠能替代燃煤發電</text><text x="129" y="146" fill="#14532d">• 電動車與大眾運輸</text><text x="129" y="170" fill="#14532d">• 碳費、CCUS、森林碳匯</text><text x="129" y="194" font-size="10.5" font-weight="700" fill="#15803d">目標：降低大氣溫室氣體濃度</text><text x="351" y="86" font-size="12.5" font-weight="700" fill="#1e3a8a">調適（Adaptation／增韌性）</text><text x="351" y="122" fill="#1e3a8a">• 海綿城市與滯洪池</text><text x="351" y="146" fill="#1e3a8a">• 育成耐旱／耐高溫品種</text><text x="351" y="170" fill="#1e3a8a">• 氣象預警與海岸退縮線</text><text x="351" y="194" font-size="10.5" font-weight="700" fill="#1d4ed8">目標：降低氣候災害脆弱度</text><text x="240" y="238" font-size="11" fill="#475569">例：紅樹林復育同時具「固碳（減緩）」與「消波護岸（調適）」雙重效益</text></g></svg>'
                },
                {
                  heading: "IPCC AR6 暖化路徑與溫室氣體盤查範疇（Scope 1~3）",
                  content:
                    "聯合國 IPCC 第六次評估報告（AR6）明確指出人類活動「無庸置疑」造成全球暖化，並以五條共享社會經濟路徑（SSP1-1.9 至 SSP5-8.5）推估本世紀末升溫幅度。企業碳盤查分為三範疇：範疇一（Scope 1）為廠內直接燃燒與製程排放；範疇二（Scope 2）為外購電力／蒸氣的間接排放；範疇三（Scope 3）則涵蓋上下游供應鏈原料、運輸與產品使用排放。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>碳排放量 (tCO</mtext><msub><mi/><mn>2</mn></msub><mtext>e)</mtext><mo>=</mo><mtext>活動數據</mtext><mo>×</mo><mtext>排放係數</mtext><mo>×</mo><mi>GWP</mi></mrow></math>',
                  svgCaption: "企業溫室氣體盤查 Scope 1（直接）、Scope 2（外購電力）與 Scope 3（供應鏈）邊界",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="企業碳盤查Scope1至3邊界示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u1-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="72" width="114" height="114" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="172" y="58" width="136" height="62" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><rect x="172" y="136" width="136" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="340" y="72" width="114" height="114" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="140" y1="129" x2="168" y2="100" stroke="#475569" stroke-width="1.8" marker-end="url(#geo-g3-2-u1-arr1)"/><line x1="308" y1="100" x2="336" y2="129" stroke="#475569" stroke-width="1.8" marker-end="url(#geo-g3-2-u1-arr1)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">企業碳盤查邊界：範疇一、二、三（Scope 1~3）</text><text x="83" y="108" font-weight="700" fill="#334155">上游 Scope 3</text><text x="83" y="132" fill="#475569">原料開採運輸</text><text x="83" y="154" fill="#475569">員工通勤商旅</text><text x="240" y="82" font-weight="700" fill="#991b1b">範疇一（Scope 1）</text><text x="240" y="104" fill="#b91c1c">工廠鍋爐、公務車直排</text><text x="240" y="160" font-weight="700" fill="#92400e">範疇二（Scope 2）</text><text x="240" y="182" fill="#b45309">外購電力與蒸氣間接排</text><text x="397" y="108" font-weight="700" fill="#334155">下游 Scope 3</text><text x="397" y="132" fill="#475569">商品配送使用</text><text x="397" y="154" fill="#475569">廢棄回收處理</text><text x="240" y="236" fill="#475569">臺灣經濟部公告電力排碳係數約 0.494 kg CO₂e / 度（隨綠能佔比提高逐年下降）</text></g></svg>'
                }
              ],
              quickCheck:
                "「淨零排放」不等於零排放，而是將無法避免的殘餘排放透過自然碳匯（造林、藍碳）或碳捕捉封存（CCUS）抵銷至淨值為零。"
            },
            standard: {
              focus: "解析歐盟 CBAM 碳邊境調整機制對全球貿易的衝擊，以及災害風險評估方程式",
              keyPoints: [
                {
                  heading: "歐盟 CBAM 碳邊境調整機制與防範碳洩漏",
                  content:
                    "歐盟為防止境內高耗能產業因歐盟碳交易（EU ETS）高碳價而外移至碳管制寬鬆國家（稱為「碳洩漏」），推動「碳邊境調整機制（CBAM）」。初期針對鋼鐵、鋁、水泥、化肥、電力與氫氣六大高碳排進口產品課徵碳費：進口商須補足「歐盟碳價 − 出口國已繳碳價」的差額，促使臺灣加速開徵碳費與綠電轉型。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>應繳 CBAM 費用</mtext><mo>=</mo><mtext>產品碳含量 (tCO</mtext><msub><mi/><mn>2</mn></msub><mtext>)</mtext><mo>×</mo><mo>(</mo><msub><mi>P</mi><mtext>EU</mtext></msub><mo>−</mo><msub><mi>P</mi><mtext>本國已繳</mtext></msub><mo>)</mo></mrow></math>',
                  svgCaption: "歐盟 CBAM 運作機制：比較歐盟碳價與出口國已繳碳費並補足差額",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="歐盟CBAM碳邊境調整機制示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="76" y="70" width="90" height="122" fill="#2563eb" opacity="0.85"/><rect x="210" y="142" width="90" height="50" fill="#0d9488" opacity="0.85"/><rect x="210" y="70" width="90" height="72" fill="#f43f5e" opacity="0.8" stroke="#be123c" stroke-width="1.6" stroke-dasharray="4 2"/><line x1="48" y1="192" x2="340" y2="192" stroke="#334155" stroke-width="2"/><rect x="330" y="74" width="122" height="114" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.4"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">歐盟 CBAM 碳邊境調整機制（防範碳洩漏）</text><text x="121" y="136" font-weight="700" fill="#ffffff">EU ETS 碳價</text><text x="255" y="110" font-weight="700" fill="#ffffff">需補繳 CBAM</text><text x="255" y="172" font-weight="700" fill="#ffffff">出口國已繳碳費</text><text x="121" y="210" font-weight="700" fill="#1e3a8a">歐盟境內製造</text><text x="255" y="210" font-weight="700" fill="#0f766e">進口高碳排產品</text><text x="391" y="96" font-weight="700" fill="#92400e">首批納管六大類</text><text x="391" y="118" fill="#78350f">鋼鐵、鋁、水泥</text><text x="391" y="138" fill="#78350f">化肥、電力、氫氣</text><text x="391" y="164" font-size="10.5" fill="#b45309">2026 年起正式課徵</text><text x="240" y="242" fill="#475569">若出口國已徵收有效碳費，可於 CBAM 憑證費用中折抵，避免碳費全數流失海外</text></g></svg>'
                },
                {
                  heading: "災害風險方程式與國土韌性防災治理",
                  content:
                    "依 IPCC 與聯合國減災署（UNDRR）架構，災害風險（Risk）並非純由天然災害決定，而是「危害度（Hazard，如極端降雨強度）× 暴露度（Exposure，位於淹水區的人口與資產）× 脆弱度（Vulnerability，高齡比例、建物耐震度與應變力）」三者交乘之結果。現代國土防災強調從純工程硬體（築堤）轉向土地使用分區管制與非工程減災（逕流分擔、出流管制）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>災害風險 </mtext><mi>R</mi><mo>=</mo><mi>H</mi><mtext>（危害度）</mtext><mo>×</mo><mi>E</mi><mtext>（暴露度）</mtext><mo>×</mo><mi>V</mi><mtext>（脆弱度）</mtext></mrow></math>',
                  svgCaption: "IPCC 災害風險三角交集模型：危害度、暴露度與脆弱度共同決定災害風險",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="IPCC災害風險三要素交集圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="240" cy="100" r="56" fill="#fecaca" fill-opacity="0.55" stroke="#dc2626" stroke-width="1.8"/><circle cx="192" cy="166" r="56" fill="#bfdbfe" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.8"/><circle cx="288" cy="166" r="56" fill="#fde68a" fill-opacity="0.55" stroke="#d97706" stroke-width="1.8"/><circle cx="240" cy="142" r="22" fill="#991b1b" opacity="0.88"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">IPCC 災害風險交集模型：R ＝ H × E × V</text><text x="240" y="76" font-weight="700" fill="#991b1b">危害度 (H)</text><text x="240" y="94" font-size="10.5" fill="#b91c1c">颱風豪雨、強震</text><text x="166" y="176" font-weight="700" fill="#1e3a8a">暴露度 (E)</text><text x="166" y="194" font-size="10.5" fill="#1d4ed8">風險區人口資產</text><text x="314" y="176" font-weight="700" fill="#92400e">脆弱度 (V)</text><text x="314" y="194" font-size="10.5" fill="#b45309">老舊建物、獨老</text><text x="240" y="146" font-size="11" font-weight="700" fill="#ffffff">風險 R</text><text x="240" y="242" font-size="11" fill="#475569">國土計畫禁止於土石流高潛勢區新建住宅，即是從「降低暴露度 E」根本減災</text></g></svg>'
                }
              ],
              quickCheck:
                "極端颱風侵襲無人荒島時，雖危害度 H 極高，但因暴露度 E ＝ 0，故災害風險 R ＝ 0，不構成人類社會災害。"
            },
            advanced: {
              focus: "評估自然解方（NbS）、碳權與氣候臨界點（Tipping Points）之系統性風險",
              keyPoints: [
                {
                  heading: "[超綱延伸] 氣候系統正回饋與臨界點（Tipping Points）",
                  content:
                    "當全球平均升溫突破特定門檻（如 1.5°C～2.0°C），地球系統可能觸發不可逆的「正回饋連鎖反應（臨界點）」：例如北極永凍土融化釋放大量甲烷（GWP 約為 CO₂ 的 28 倍）進一步加速暖化；格陵蘭冰蓋融水淡化北大西洋海水，恐削弱大西洋經向翻轉環流（AMOC），導致歐洲急劇降溫與全球季風紊亂。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>暖化</mtext><mo>→</mo><mtext>反照率降低／永凍土融解</mtext><mo>→</mo><mtext>更多吸熱與甲烷釋放</mtext><mo>→</mo><mtext>加速暖化（正回饋）</mtext></mrow></math>',
                  isExtended: true,
                  svgCaption: "北極海冰反照率與永凍土甲烷釋放構成之氣候正回饋加速迴圈",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氣候系統正回饋臨界點循環圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="165" y="48" width="150" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><rect x="318" y="114" width="136" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="165" y="176" width="150" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="26" y="114" width="136" height="44" rx="8" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.8"/><path d="M315,68 Q386,68 386,110" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#geo-g3-2-u1-arr2)"/><path d="M386,158 Q386,196 319,196" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#geo-g3-2-u1-arr2)"/><path d="M165,196 Q94,196 94,162" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#geo-g3-2-u1-arr2)"/><path d="M94,114 Q94,68 161,68" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#geo-g3-2-u1-arr2)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 氣候臨界點：冰川反照率與永凍土正回饋</text><text x="240" y="72" font-weight="700" fill="#991b1b">全球氣溫持續上升</text><text x="386" y="132" font-weight="700" fill="#92400e">海冰縮減／永凍土融</text><text x="386" y="148" font-size="10" fill="#b45309">裸露深色海水與泥炭</text><text x="240" y="200" font-weight="700" fill="#1e3a8a">地表反照率 ↓ ＋ CH₄ 釋放</text><text x="94" y="132" font-weight="700" fill="#581c87">大氣吸熱效應倍增</text><text x="94" y="148" font-size="10" fill="#7e22ce">觸發不可逆臨界點</text><text x="240" y="138" font-size="12" font-weight="700" fill="#dc2626">正回饋循環 (＋)</text><text x="240" y="242" fill="#475569">巴黎協定力守升溫 1.5°C 以內，核心目的即為避免跨越多個不可逆氣候臨界點</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 碳稅／碳費與總量管制排放交易（ETS）比較",
                  content:
                    "全球碳定價（Carbon Pricing）主要採兩種制度：碳稅／碳費（如臺灣氣候變遷因應法）由政府訂定每公噸固定費率，價格可預期但減碳總量不確定；總量管制與排放交易（Cap-and-Trade / ETS，如歐盟 EU ETS）由政府設定排放上限並逐年縮減，讓碳權價格隨市場供需浮動，減碳總量明確但價格波動大。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>碳定價工具</mtext><mo>=</mo><mtext>價格控管（碳稅／碳費）</mtext><mo>∨</mo><mtext>總量控管（ETS 碳交易）</mtext></mrow></math>',
                  isExtended: true,
                  svgCaption: "碳稅／碳費（固定價格）與總量管制交易 ETS（固定上限）經濟機制對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="碳稅與ETS碳交易機制比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="50" y1="186" x2="210" y2="186" stroke="#334155" stroke-width="1.8"/><line x1="50" y1="186" x2="50" y2="70" stroke="#334155" stroke-width="1.8"/><line x1="50" y1="126" x2="196" y2="126" stroke="#2563eb" stroke-width="2.6"/><line x1="78" y1="84" x2="188" y2="174" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/><line x1="270" y1="186" x2="430" y2="186" stroke="#334155" stroke-width="1.8"/><line x1="270" y1="186" x2="270" y2="70" stroke="#334155" stroke-width="1.8"/><line x1="350" y1="74" x2="350" y2="186" stroke="#dc2626" stroke-width="2.6"/><line x1="298" y1="84" x2="408" y2="174" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4 3"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 碳費／碳稅 vs. 總量管制交易（ETS）</text><text x="130" y="56" font-weight="700" fill="#1d4ed8">碳費／碳稅（價格固定）</text><text x="350" y="56" font-weight="700" fill="#b91c1c">ETS 碳交易（總量固定）</text><text x="124" y="118" font-weight="700" fill="#1d4ed8">固定費率 P*</text><text x="386" y="106" font-weight="700" fill="#b91c1c">排放上限 Cap</text><text x="130" y="206" fill="#334155">排放量（不確定）</text><text x="350" y="206" fill="#334155">碳價隨供需浮動</text><text x="240" y="240" fill="#475569">臺灣採「先碳費、後研議總量交易」雙軌策略，並納入自主減量計畫優惠費率</text></g></svg>'
                }
              ],
              quickCheck:
                "碳權交易市場若核發過多免費配額，會導致碳價崩跌而喪失減碳誘因，故歐盟 EU ETS 透過市場穩定儲備（MSR）逐年縮減上限。"
            }
          },
          confusions: [
            {
              title: "氣候變遷「減緩（Mitigation）」與「調適（Adaptation）」案例誤判",
              compareTable: {
                headers: ["策略類別", "核心邏輯", "代表案例"],
                rows: [
                  ["減緩（Mitigation）", "減少溫室氣體排放或增加碳匯（治本）", "興建離岸風電、淘汰燃油車、實施碳費、造林固碳"],
                  ["調適（Adaptation）", "降低氣候極端事件造成的損害（治標／韌性）", "興建滯洪池、加高海堤、培育抗旱作物、發布高溫熱傷害預警"]
                ]
              },
              trapAlert:
                "「興建大型抽水站與滯洪池」並不會減少二氧化碳排放，屬於「調適」而非「減緩」；而「復育海岸紅樹林」則同時兼具固碳（減緩）與防洪消波（調適）！"
            },
            {
              title: "災害風險三要素：危害度（H）、暴露度（E）與脆弱度（V）區辨",
              compareTable: {
                headers: ["要素", "定義", "降災對應作為"],
                rows: [
                  ["危害度 (H)", "致災自然現象之強度與發生頻率（如時雨量、震度）", "氣候減緩（長期降低極端天氣頻率）"],
                  ["暴露度 (E)", "位於災害潛勢範圍內的人口、建築與經濟資產總量", "國土計畫禁建、危險聚落遷村、劃設海岸退縮線"],
                  ["脆弱度 (V)", "受災體承受衝擊與災後復原之易損程度", "老屋耐震補強、建置長者撤離名冊、農作物保險"]
                ]
              },
              trapAlert:
                "考題常問「老舊危老建築耐震補強」降低哪一項？因建物仍在斷層附近（暴露度不變），補強降低的是「脆弱度 V」！"
            }
          ],
          questions: [
            {
              id: "geo-g3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修II基礎",
              stem: "面對極端強降雨頻率增加，某直轄市於低窪重劃區增設地下滯洪池、透水鋪面與淹水即時感測預警系統。這些作為主要屬於氣候變遷治理中的哪一類策略？",
              options: [
                { label: "A", text: "氣候調適（Adaptation）" },
                { label: "B", text: "氣候減緩（Mitigation）" },
                { label: "C", text: "碳邊境調整（CBAM）" },
                { label: "D", text: "碳捕捉與封存（CCUS）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：滯洪池、透水鋪面與淹水預警系統的目的是降低極端暴雨帶來的淹水災害衝擊，提升都市韌性。",
                  "步驟 2：此類作為不直接減少溫室氣體排放，屬於氣候「調適（Adaptation）」。"
                ],
                conceptBasis: "減緩針對排放源頭（降碳）；調適針對災害衝擊（增韌性）。",
                optionAnalysis: {
                  A: "正確原因：滞洪與預警旨在適應極端降雨、降低損失，屬典型調適策略。",
                  B: "錯誤原因：減緩是減少溫室氣體排放（如綠能、節能）。",
                  C: "錯誤原因：CBAM 是歐盟對高碳排進口商品課徵的碳關稅機制。",
                  D: "錯誤原因：CCUS 是將工業排放之二氧化碳捕捉封存地底的減緩技術。"
                }
              }
            },
            {
              id: "geo-g3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修II基礎",
              stem: "臺灣某半導體封測廠進行企業溫室氣體盤查，其中「向台電公司購買電網電力所間接產生的碳排放」應歸類於哪一個盤查範疇？",
              options: [
                { label: "A", text: "範疇一（Scope 1）" },
                { label: "B", text: "範疇二（Scope 2）" },
                { label: "C", text: "範疇三（Scope 3）" },
                { label: "D", text: "自然碳匯抵換量" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：溫室氣體盤查協議（GHG Protocol）規定，範疇一為自有設施直接排放，範疇二為外購電力／熱／蒸氣的能源間接排放。",
                  "步驟 2：購買台電電力屬於能源間接排放，故歸入範疇二（Scope 2）。"
                ],
                conceptBasis: "Scope 1 直接排放、Scope 2 外購電力間接排放、Scope 3 上下游價值鏈排放。",
                optionAnalysis: {
                  A: "錯誤原因：範疇一指廠內自有鍋爐、製程含氟氣體與公務車之直接排放。",
                  B: "正確原因：外購電力是範疇二最核心的盤查項目。",
                  C: "錯誤原因：範疇三為上游原料採購、物流運輸與下游產品使用等其他間接排放。",
                  D: "錯誤原因：購買一般市電為碳排放而非碳匯抵換。"
                }
              }
            },
            {
              id: "geo-g3-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科時事",
              stem: "歐盟推動「碳邊境調整機制（CBAM）」要求進口商針對鋼鐵、鋁、水泥等高碳排產品申報碳含量並購買憑證，其最核心的政策目的為何？",
              options: [
                { label: "A", text: "禁止所有開發中國家商品輸入歐盟市場" },
                { label: "B", text: "全面取代歐盟境內的再生能源發展目標" },
                { label: "C", text: "防範「碳洩漏」，避免歐盟境內高排碳產業外移至碳管制寬鬆國家" },
                { label: "D", text: "補貼歐盟境內燃煤電廠持續擴建" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：歐盟境內實施嚴格 EU ETS，企業承擔高昂碳成本。",
                  "步驟 2：若進口廉價高碳排產品免繳碳費，將迫使歐盟工廠外移或遭淘汰，全球總排放卻未減少（即「碳洩漏」），CBAM 即為平衡境內外碳成本。"
                ],
                conceptBasis: "CBAM 核心目的是防範碳洩漏（Carbon Leakage）並維持公平競爭。",
                optionAnalysis: {
                  A: "錯誤原因：CBAM 並非全面禁運，只要申報碳含量並繳納差額即可進口。",
                  B: "錯誤原因：CBAM 與歐盟再生能源目標相輔相成，並非取代關係。",
                  C: "正確原因：透過拉平境內外產品的碳成本，防範碳洩漏並倒逼出口國減碳。",
                  D: "錯誤原因：歐盟正加速淘汰燃煤，絕非補貼擴建。"
                }
              }
            },
            {
              id: "geo-g3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "臺灣某鋼鐵廠出口 1,000 公噸鋼材至歐盟，每公噸鋼材碳含量為 2.0 公噸 CO₂e。假設當時歐盟 EU ETS 碳價為每公噸 80 歐元，該廠在臺灣已繳納相當於每公噸 10 歐元的碳費（可全額折抵），則這批鋼材須補繳多少歐元的 CBAM 憑證費用？",
              options: [
                { label: "A", text: "70,000 歐元" },
                { label: "B", text: "180,000 歐元" },
                { label: "C", text: "160,000 歐元" },
                { label: "D", text: "140,000 歐元" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算該批鋼材總碳含量 ＝ 1,000 公噸 × 2.0 tCO₂e/公噸 ＝ 2,000 tCO₂e。",
                  "步驟 2：計算每公噸碳價差額 ＝ 80 − 10 ＝ 70 歐元/tCO₂e。",
                  "步驟 3：應補繳總費用 ＝ 2,000 × 70 ＝ 140,000 歐元。"
                ],
                conceptBasis: "CBAM 應繳費用 ＝ 總碳含量 × (歐盟碳價 − 本國已繳有效碳價)。",
                optionAnalysis: {
                  A: "錯誤原因：忘記乘以每公噸鋼材碳含量 2.0。",
                  B: "錯誤原因：誤將 80 與 10 相加而非相減。",
                  C: "錯誤原因：未扣除臺灣已繳納的 10 歐元碳費（2,000 × 80 ＝ 160,000）。",
                  D: "正確原因：2,000 tCO₂e × (80 − 10) ＝ 140,000 歐元。"
                }
              }
            },
            {
              id: "geo-g3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "依 IPCC 災害風險方程式「風險 R ＝ 危害度 H × 暴露度 E × 脆弱度 V」，政府透過國土計畫法將河川行水區與土石流高潛勢區劃為禁止住宅開發區，並協助高風險聚落安全遷村，主要是透過降低哪一項要素來減災？",
              options: [
                { label: "A", text: "危害度（Hazard）" },
                { label: "B", text: "暴露度（Exposure）" },
                { label: "C", text: "降雨強度" },
                { label: "D", text: "板塊隱沒速率" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：土地使用管制禁建與遷村無法改變颱風暴雨或地震發生的自然強度（危害度 H）。",
                  "步驟 2：將人口與建物移出災害潛勢區，直接減少曝險的人命與財產總量，即降低「暴露度 E」。"
                ],
                conceptBasis: "暴露度指位於致災範圍內的人口與資產；空間退避與禁建直接降低暴露度。",
                optionAnalysis: {
                  A: "錯誤原因：禁建無法改變天然致災因子的強度與頻率。",
                  B: "正確原因：減少高潛勢區內的人口與建物即降低暴露度 E。",
                  C: "錯誤原因：降雨強度屬氣候自然危害，非土地管制所能直接改變。",
                  D: "錯誤原因：板塊運動屬地質營力，與聚落遷村無關。"
                }
              }
            },
            {
              id: "geo-g3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科判讀",
              stem: "海岸地區復育大片紅樹林濕地，近年在國際氣候治理中被視為「自然解方（NbS）」的典範，主要因為紅樹林同時具備哪兩項功能？",
              options: [
                { label: "A", text: "高效率固存藍碳（減緩）與消減暴潮波浪護岸（調適）" },
                { label: "B", text: "提供大量煤炭燃料（能源）與增加海埔新生地（填海）" },
                { label: "C", text: "完全阻隔全球暖化並消除太平洋颱風生成" },
                { label: "D", text: "降低海水鹽度以直接作為都市自來水源" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：紅樹林與海草床等海岸濕地單位面積固碳效率高於陸地森林，稱「藍碳（Blue Carbon）」，具減緩效益。",
                  "步驟 2：其錯綜複雜的氣生根與支持根可消耗颱風暴潮能量、減緩海岸侵蝕，具調適護岸效益。"
                ],
                conceptBasis: "紅樹林屬自然解方（NbS），兼具藍碳減緩與海岸消波調適雙重效益。",
                optionAnalysis: {
                  A: "正確原因：同時達成減緩（藍碳封存）與調適（生態防波堤）。",
                  B: "錯誤原因：復育紅樹林是保育濕地，而非砍伐作燃料或填海造陸。",
                  C: "錯誤原因：區域濕地無法消除全球颱風生成。",
                  D: "錯誤原因：紅樹林生長於鹹淡水交會區，不能直接降鹽供自來水。"
                }
              }
            },
            {
              id: "geo-g3-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 氣候系統",
              stem: "[超綱延伸] 科學家高度警戒北極圈「永凍土大面積融解」可能成為觸發氣候臨界點（Tipping Point）的關鍵機制，其背後的正回饋過程為何？",
              options: [
                { label: "A", text: "氣溫升高 → 永凍土結冰增厚 → 吸收大氣二氧化碳 → 暖化停止" },
                { label: "B", text: "氣溫升高 → 永凍土融解 → 地表反照率大幅上升 → 反射更多太陽輻射 → 氣溫迅速回降" },
                { label: "C", text: "氣溫升高 → 永凍土融解 → 釋放封存之甲烷與 CO₂ → 溫室效應加劇 → 氣溫更進一步升高" },
                { label: "D", text: "氣溫升高 → 永凍土融解 → 大西洋經向翻轉環流（AMOC）顯著加速" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：北極永凍土封存巨量古老有機碳，暖化融解後在厭氧環境下經微生物分解釋出大量甲烷（CH₄）與 CO₂。",
                  "步驟 2：溫室氣體濃度上升導致暖化自我強化，形成不可逆的正回饋循環。"
                ],
                conceptBasis: "氣候正回饋（Positive Feedback）會放大初始擾動，推動系統跨越臨界點。",
                optionAnalysis: {
                  A: "錯誤原因：暖化導致永凍土融解變薄而非結冰增厚。",
                  B: "錯誤原因：冰雪融化露出深色泥炭與海水，地表反照率是「下降」而非上升。",
                  C: "正確原因：完整描述暖化→融凍→釋甲烷→加劇暖化的正回饋機制。",
                  D: "錯誤原因：極地大量淡水注入北大西洋會降低海水密度，反而「減弱」AMOC 環流。"
                }
              }
            },
            {
              id: "geo-g3-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 碳定價制度",
              stem: "[超綱延伸] 比較「碳稅／碳費」與「總量管制及排放交易（ETS）」兩種碳定價政策工具，下列經濟與減碳特性對照何者正確？",
              options: [
                { label: "A", text: "碳費能精準鎖定全國年度減碳總量，但碳價每日劇烈波動" },
                { label: "B", text: "ETS 僅適用於農業部門，碳費僅適用於交通運輸部門" },
                { label: "C", text: "兩者皆無法作為歐盟 CBAM 碳費折抵的依據" },
                { label: "D", text: "ETS 由政府設定排放上限並允許企業交易碳權，減碳總量明確但碳價隨市場波動" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：碳費／碳稅固定每公噸價格（價格確定、總量不確定）。",
                  "步驟 2：ETS（Cap-and-Trade）固定排放上限（總量確定、價格由市場供需決定）。"
                ],
                conceptBasis: "碳稅控價不控量；ETS 控量不控價，兩者皆屬有效碳定價機制。",
                optionAnalysis: {
                  A: "錯誤原因：敘述完全相反，碳費是價格固定、減碳總量不確定。",
                  B: "錯誤原因：兩者主要皆優先針對電力、鋼鐵、石化等高排放工業部門實施。",
                  C: "錯誤原因：只要屬顯性碳定價並實際繳納，兩者皆可依規定於 CBAM 折抵。",
                  D: "正確原因：ETS 透過 Cap 鎖定減碳總量，透過 Trade 由市場決定碳權價格。"
                }
              }
            }
          ]
        },
        {
          id: "g3-2-u2",
          gradeId: "g3",
          gradeLabel: "高三",
          semesterId: "g3-2",
          semesterLabel: "三下",
          bookLabel: "選修地理II",
          track: "選修II",
          code: "Ch5",
          title: "能源轉型、水資源與關鍵地緣政治",
          subtitle: "離岸風電／光電區位、虛擬水與水足跡、麻六甲／紅海航道與半導體／關鍵礦產供應鏈戰略",
          examTags: ["分科必考", "能源轉型", "虛擬水貿易", "地緣政治"],
          summary:
            "從區位條件分析再生能源（離岸風電、太陽光電）的空間分布與間歇性挑戰，運用「虛擬水」與「水足跡」評估全球糧食貿易背後的隱形水資源流動，並剖析關鍵海運咽喉（麻六甲、荷姆茲、紅海曼德海峽）與半導體／關鍵礦產的地緣政治重組。",
          lessons: {
            basic: {
              focus: "掌握離岸風電與太陽光電的地理區位條件，以及再生能源容量因數與間歇性挑戰",
              keyPoints: [
                {
                  heading: "臺灣再生能源區位：離岸風電與太陽光電空間互補",
                  content:
                    "臺灣海峽因中央山脈與武夷山脈夾峙形成「狹管效應」，冬季東北季風風速極強且彰化外海大陸棚水深較淺（20～50 m），成為全球頂級離岸風場；中南部（雲嘉南、高屏）則因冬季背風少雨、日照時數長，為太陽光電重鎮。兩者呈現「夏光電強、冬風電強」的季節互補，但皆具間歇性，需搭配儲能與智慧電網。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>年發電量 (MWh)</mtext><mo>=</mo><mtext>裝置容量 (MW)</mtext><mo>×</mo><mn>8760</mn><mo>×</mo><mtext>容量因數 (CF)</mtext></mrow></math>',
                  svgCaption: "臺灣冬季東北季風狹管效應（彰化離岸風電）與南部背風日照（太陽光電）季節互補",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣離岸風電與太陽光電區位與季節互補圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="58" width="194" height="146" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/><rect x="252" y="58" width="194" height="146" rx="10" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.6"/><line x1="68" y1="108" x2="184" y2="108" stroke="#0284c7" stroke-width="2.2" marker-end="url(#geo-g3-2-u2-arr1)"/><line x1="68" y1="126" x2="184" y2="126" stroke="#0284c7" stroke-width="2.2" marker-end="url(#geo-g3-2-u2-arr1)"/><circle cx="349" cy="116" r="18" fill="#facc15" stroke="#ca8a04" stroke-width="2"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">臺灣再生能源區位與季節互補特性</text><text x="131" y="82" font-weight="700" fill="#0369a1">臺灣海峽離岸風電（彰化外海）</text><text x="131" y="152" font-size="11" fill="#0c4a6e">狹管效應＋淺海大陸棚</text><text x="131" y="174" font-size="11" fill="#0c4a6e">冬季最強｜CF 約 40%～45%</text><text x="131" y="194" font-size="10.5" font-weight="700" fill="#0284c7">挑戰：颱風陣風、漁業權協調</text><text x="349" y="82" font-weight="700" fill="#854d0e">中南部太陽光電（雲嘉南高屏）</text><text x="349" y="152" font-size="11" fill="#713f12">日照長、漁電共生／屋頂型</text><text x="349" y="174" font-size="11" fill="#713f12">夏季最強｜CF 約 14%～16%</text><text x="349" y="194" font-size="10.5" font-weight="700" fill="#a16207">挑戰：鴨子曲線、農地生態衝突</text><text x="240" y="238" font-size="11" fill="#475569">光電傍晚驟降而用電攀升形成「鴨子曲線」，需靠儲能與抽蓄水力（如明潭）快速調頻</text></g></svg>'
                },
                {
                  heading: "虛擬水（Virtual Water）與水足跡（Water Footprint）",
                  content:
                    "「虛擬水」指生產某項商品或農作物整個過程中消耗的隱形水量（例如生產 1 公斤牛肉約需 15,000 公升虛擬水，遠高於小麥的 1,300 公升）。水資源短缺國（如西亞、北非、臺灣）可透過進口高耗水糧食（穀物、飼料、肉類）來節省本國稀缺水源，稱為「虛擬水進口貿易」；水足跡則細分為綠水（雨水）、藍水（地表與地下水灌溉）與灰水（稀釋污染所需水量）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>虛擬水貿易淨值</mtext><mo>=</mo><mtext>進口虛擬水總量</mtext><mo>−</mo><mtext>出口虛擬水總量</mtext></mrow></math>',
                  svgCaption: "綠水、藍水、灰水組成水足跡，以及糧食貿易驅動之全球虛擬水流動",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="虛擬水與水足跡三類組成圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="64" width="122" height="72" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><rect x="179" y="64" width="122" height="72" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="324" y="64" width="122" height="72" rx="8" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/><rect x="44" y="164" width="150" height="44" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/><rect x="286" y="164" width="150" height="44" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/><line x1="194" y1="186" x2="280" y2="186" stroke="#0d9488" stroke-width="2.4" marker-end="url(#geo-g3-2-u2-arr2)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">水足跡三要素與全球虛擬水貿易</text><text x="95" y="90" font-weight="700" fill="#166534">綠水（Green）</text><text x="95" y="114" fill="#15803d">土壤儲存之天然雨水</text><text x="240" y="90" font-weight="700" fill="#1e3a8a">藍水（Blue）</text><text x="240" y="114" fill="#1d4ed8">河川水庫與地下水</text><text x="385" y="90" font-weight="700" fill="#334155">灰水（Grey）</text><text x="385" y="114" fill="#475569">稀釋污染達標水量</text><text x="119" y="182" font-weight="700" fill="#0e7490">水資源充沛糧倉國</text><text x="119" y="199" font-size="10.5" fill="#155e75">美、巴、澳（淨出口）</text><text x="361" y="182" font-weight="700" fill="#c2410c">缺水／高密度進口國</text><text x="361" y="199" font-size="10.5" fill="#9a3412">日、韓、沙國（淨進口）</text><text x="237" y="176" font-size="10.5" font-weight="700" fill="#0f766e">穀物／肉類貿易</text><text x="240" y="240" fill="#475569">1 kg 牛肉約耗 15,000 L 虛擬水；1 kg 稻米約 2,500 L；飲食減肉可大幅降低水足跡</text></g></svg>'
                }
              ],
              quickCheck:
                "乾旱區若過度抽取不可再生地下水（藍水）種植高耗水出口作物，等於將珍貴水源以虛擬水形式廉價外流，加劇地層下陷與枯竭。"
            },
            standard: {
              focus: "剖析全球關鍵海運咽喉（麻六甲、荷姆茲、紅海曼德海峽）與半導體地緣政治戰略",
              keyPoints: [
                {
                  heading: "全球海運咽喉（Chokepoints）與供應鏈風險",
                  content:
                    "全球逾 80% 國際貿易仰賴海運，且高度集中於少數戰略海峽咽喉：荷姆茲海峽掌握全球約兩成石油海運；麻六甲海峽是東亞（臺、日、韓、中）往返印度洋與中東能源的生命線；蘇伊士運河與紅海曼德海峽則串聯歐亞貨櫃動脈。一旦爆發區域衝突（如紅海危機），貨輪被迫繞道非洲好望角，航程暴增約 10～14 天，導致運價飆漲與碳排大增。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>繞道好望角增量</mtext><mo>≈</mo><mo>+</mo><mn>3,500</mn><mtext> 海里</mtext><mo>≈</mo><mo>+</mo><mn>10</mn><mo>∼</mo><mn>14</mn><mtext> 天航程</mtext></mrow></math>',
                  svgCaption: "歐亞海運四大戰略咽喉（蘇伊士、曼德、荷姆茲、麻六甲）與繞道好望角衝擊",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球海運戰略咽喉與紅海繞道圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u2-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M56,104 L152,104 L204,132 L266,112 L344,142 L428,112" fill="none" stroke="#2563eb" stroke-width="2.8"/><path d="M56,104 Q96,216 208,214 Q296,212 344,142" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4" marker-end="url(#geo-g3-2-u2-arr3)"/><circle cx="152" cy="104" r="6" fill="#0f766e"/><circle cx="204" cy="132" r="6" fill="#dc2626"/><circle cx="266" cy="112" r="6" fill="#d97706"/><circle cx="344" cy="142" r="6" fill="#1d4ed8"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">歐亞海運四大戰略咽喉與紅海危機繞道衝擊</text><text x="56" y="88" font-weight="700" fill="#334155">歐洲港</text><text x="152" y="84" font-weight="700" fill="#0f766e">蘇伊士運河</text><text x="204" y="158" font-weight="700" fill="#b91c1c">曼德海峽(紅海)</text><text x="266" y="92" font-weight="700" fill="#b45309">荷姆茲海峽</text><text x="344" y="168" font-weight="700" fill="#1d4ed8">麻六甲海峽</text><text x="428" y="96" font-weight="700" fill="#334155">東亞港</text><text x="190" y="202" font-weight="700" fill="#dc2626">被迫繞道好望角（航程 +3,500 海里）</text><text x="240" y="242" fill="#475569">臺灣 97% 以上能源仰賴進口，荷姆茲與麻六甲海峽安全直接牽動國家能源韌性</text></g></svg>'
                },
                {
                  heading: "半導體供應鏈分工、友岸外包與關鍵礦產地緣戰略",
                  content:
                    "先進半導體是高度全球化且極度不可替代的產業：美國主導 IC 設計與 EDA 軟體、荷蘭（ASML）壟斷 EUV 微影設備、日本掌握關鍵化學材料、臺灣（台積電等）掌握全球逾六成晶圓代工與逾九成先進製程。美中科技戰後，全球供應鏈由「極致效率（Just-in-Time）」轉向「韌性安全（Just-in-Case）」與「友岸外包（Friend-shoring）」，稀土、鋰、鈷、銅等綠能關鍵礦產亦成為大國競逐焦點。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>供應鏈重組趨勢</mtext><mo>:</mo><mtext>成本最低 (Offshoring)</mtext><mo>→</mo><mtext>韌性與友岸外包 (Friend-shoring)</mtext></mrow></math>',
                  svgCaption: "全球先進半導體價值鏈垂直分工（美設計、荷設備、日材料、臺製造）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球半導體供應鏈垂直分工地緣戰略圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u2-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="74" width="96" height="96" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="138" y="74" width="96" height="96" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="250" y="74" width="96" height="96" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><rect x="362" y="74" width="96" height="96" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><line x1="122" y1="122" x2="134" y2="122" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-2-u2-arr4)"/><line x1="234" y1="122" x2="246" y2="122" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-2-u2-arr4)"/><line x1="346" y1="122" x2="358" y2="122" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-2-u2-arr4)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">全球先進半導體供應鏈分工與戰略節點</text><text x="74" y="102" font-weight="700" fill="#1e3a8a">美國</text><text x="74" y="124" fill="#1d4ed8">IC 設計／EDA</text><text x="74" y="146" font-size="10" fill="#334155">矽智財與研發</text><text x="186" y="102" font-weight="700" fill="#92400e">荷蘭・日本</text><text x="186" y="124" fill="#b45309">EUV／光阻液</text><text x="186" y="146" font-size="10" fill="#334155">關鍵設備材料</text><text x="298" y="102" font-weight="700" fill="#991b1b">臺灣（核心）</text><text x="298" y="124" fill="#b91c1c">先進晶圓代工</text><text x="298" y="146" font-size="10" fill="#7f1d1d">封測群聚效應</text><text x="410" y="102" font-weight="700" fill="#166534">全球品牌組裝</text><text x="410" y="124" fill="#15803d">AI 伺服器／手機</text><text x="410" y="146" font-size="10" fill="#334155">東南亞・印度</text><text x="240" y="206" font-weight="700" fill="#334155">綠能關鍵礦產高度集中：鋰（澳／智利）、鈷（剛果民主共和國）、稀土精煉（中國）</text><text x="240" y="236" fill="#475569">地緣政治風險促使歐美日透過晶片法案補貼本土設廠，推動「中國＋1」與友岸外包</text></g></svg>'
                }
              ],
              quickCheck:
                "能源轉型並非擺脫地緣政治，而是從「化石燃料（石油、天然氣）依賴」轉向「關鍵礦產（鋰、鈷、稀土）與加工供應鏈依賴」。"
            },
            advanced: {
              focus: "分析再生能源「鴨子曲線」儲能調度與跨國流域水資源地緣衝突",
              keyPoints: [
                {
                  heading: "[超綱延伸] 太陽光電高滲透率下的「鴨子曲線（Duck Curve）」",
                  content:
                    "當電網中太陽光電佔比大幅提升，正午太陽最強時段光電大量併網，使傳統電廠需承擔的「淨負載（總用電 − 再生能源）」急劇下凹（鴨腹）；但傍晚日落後光電歸零、家戶照明與空調用電卻達高峰，淨負載在 2～3 小時內陡峭攀升（鴨頸）。電網必須配備快速升降載機組（燃氣複循環、抽蓄水力與電池儲能）以防頻率崩潰。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>淨負載 (Net Load)</mtext><mo>=</mo><mtext>系統總用電量</mtext><mo>−</mo><mo>(</mo><mtext>太陽光電</mtext><mo>+</mo><mtext>風力發電</mtext><mo>)</mo></mrow></math>',
                  isExtended: true,
                  svgCaption: "日間淨負載因正午光電大發而深凹、傍晚日落急速爬升之「鴨子曲線」",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電網淨負載鴨子曲線示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="56" y1="196" x2="436" y2="196" stroke="#334155" stroke-width="1.8"/><line x1="56" y1="196" x2="56" y2="54" stroke="#334155" stroke-width="1.8"/><path d="M56,142 C100,136 140,94 210,84 C270,80 315,78 360,72 C395,78 415,112 432,138" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/><path d="M56,142 C105,138 140,126 195,168 C235,182 275,172 315,126 C338,94 358,72 378,76 C402,84 418,116 432,138" fill="none" stroke="#dc2626" stroke-width="2.8"/><path d="M168,108 L295,108 L295,174 L168,174 Z" fill="#fef08a" opacity="0.25"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 高佔比太陽光電引發之「鴨子曲線」</text><text x="220" y="72" font-weight="700" fill="#64748b">總用電負載曲線（灰虛線）</text><text x="235" y="156" font-weight="700" fill="#ca8a04">正午光電大發（鴨腹深凹）</text><text x="372" y="114" font-weight="700" fill="#dc2626">傍晚爬坡（鴨頸）</text><text x="80" y="214" fill="#334155">00:00</text><text x="164" y="214" fill="#334155">06:00</text><text x="246" y="214" fill="#334155">12:00</text><text x="340" y="214" fill="#334155">18:00</text><text x="424" y="214" fill="#334155">24:00</text><text x="240" y="242" fill="#475569">解方：正午儲能充電／時間電價移轉用電，傍晚尖峰釋放抽蓄水力與電池儲能</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 跨國河川水政治（Hydropolitics）上下游不對稱",
                  content:
                    "當大河流域橫跨多國（如尼羅河衣索比亞復興大壩與埃及、底格里斯／幼發拉底河土耳其與伊拉克、瀾滄江—湄公河中國與中南半島諸國），上游國興建大型水壩進行水力發電與灌溉，常引發下游國農業缺水、三角洲泥沙斷絕與海水倒灌等嚴峻地緣衝突，考驗跨國流域治理協定的簽署與執行。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>上游水壩攔水攔沙</mtext><mo>⇒</mo><mtext>下游枯水期流量 ↓ ＋ 三角洲沉積物 ↓ ＋ 鹽水入侵 ↑</mtext></mrow></math>',
                  isExtended: true,
                  svgCaption: "跨國流域上游興建水壩引發下游流量減、泥沙缺與海水倒灌之地緣衝突",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="跨國河川水政治上下游衝突示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u2-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M36,92 L182,126 L182,196 L36,196 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.4"/><polygon points="182,110 202,110 212,196 182,196" fill="#475569"/><path d="M60,104 L182,114 L182,128 L60,118 Z" fill="#60a5fa"/><path d="M212,174 L436,184 L436,196 L212,196 Z" fill="#93c5fd"/><line x1="88" y1="110" x2="162" y2="118" stroke="#1d4ed8" stroke-width="2" marker-end="url(#geo-g3-2-u2-arr5)"/><line x1="230" y1="184" x2="360" y2="188" stroke="#2563eb" stroke-width="2" marker-end="url(#geo-g3-2-u2-arr5)"/><line x1="434" y1="188" x2="386" y2="188" stroke="#dc2626" stroke-width="2.4"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 跨國流域水政治（Hydropolitics）衝突機制</text><text x="112" y="76" font-weight="700" fill="#1e3a8a">上游國（水庫發電／灌溉）</text><text x="197" y="96" font-weight="700" fill="#0f172a">大型水壩</text><text x="308" y="138" font-weight="700" fill="#b45309">下游國（逕流減少、泥沙斷絕）</text><text x="308" y="158" font-size="10.5" fill="#92400e">農業灌溉不足、三角洲退縮</text><text x="412" y="172" font-size="10.5" font-weight="700" fill="#dc2626">海水倒灌</text><text x="240" y="236" font-size="10.5" fill="#475569">案例：尼羅河（衣索比亞／埃及）、湄公河（中／越）、兩河（土／伊）</text></g></svg>'
                }
              ],
              quickCheck:
                "水資源合作機構（如湄公河委員會 MRC）往往因上游大國未成為正式會員國，導致跨國水文資料共享與分水協調面臨政治瓶頸。"
            }
          },
          confusions: [
            {
              title: "再生能源「裝置容量（MW）」與「實際年發電量（MWh）」混淆",
              compareTable: {
                headers: ["比較項目", "太陽光電", "離岸風電", "燃氣／核能基載機組"],
                rows: [
                  ["裝置容量定義", "標準測試下最大瞬時輸出功率（MW）", "滿載風速下最大輸出功率（MW）", "滿載額定功率（MW）"],
                  ["臺灣平均容量因數（CF）", "約 14%～16%（僅白天發電）", "約 40%～45%（冬季風強）", "約 60%～90%（可控調度）"],
                  ["相同裝置容量年發電量", "最低（需大面積與儲能搭配）", "約為光電的 2.5～3 倍", "最高，負責穩定電網基載"]
                ]
              },
              trapAlert:
                "比較能源貢獻時切勿只看「裝置容量 MW」！100 MW 離岸風電（CF 42%）的年發電量約為 100 MW 光電（CF 14%）的 3 倍！"
            },
            {
              title: "世界四大關鍵海運咽喉位置與主要運輸物資對照",
              compareTable: {
                headers: ["海運咽喉", "連接海域", "核心戰略物資與風險"],
                rows: [
                  ["荷姆茲海峽", "波斯灣 ↔ 阿曼灣（印度洋）", "全球約 20% 石油與大量液化天然氣（LNG）出口命脈"],
                  ["曼德海峽／蘇伊士運河", "紅海 ↔ 亞丁灣／地中海", "歐亞貨櫃船捷徑；封鎖將迫使繞道好望角"],
                  ["麻六甲海峽", "印度洋 ↔ 南海（太平洋）", "東亞能源進口與製造業出口最繁忙航道"],
                  ["巴拿馬運河", "太平洋 ↔ 大西洋（加勒比海）", "美洲東西岸與亞洲至美東捷徑；近年受乾旱水位下降限航"]
                ]
              },
              trapAlert:
                "荷姆茲海峽主宰「中東油氣輸出」，曼德海峽／蘇伊士運河主宰「歐亞貨櫃捷徑」，巴拿馬運河近年危機則源自「氣候乾旱缺水」而非軍事封鎖！"
            }
          ],
          questions: [
            {
              id: "geo-g3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修II基礎",
              stem: "彰化外海成為臺灣發展固定式離岸風力發電的核心區位，其最關鍵的自然地理優勢組合為何？",
              options: [
                { label: "A", text: "臺灣海峽狹管效應風速強勁，且西岸大陸棚水深較淺利於打樁" },
                { label: "B", text: "終年無颱風侵襲，且海底屬於水深超過 3,000 公尺的海溝" },
                { label: "C", text: "夏季西南季風風速遠強於冬季東北季風，且全年日照時數全國最高" },
                { label: "D", text: "黑潮主流緊貼彰化海岸流經，提供強勁洋流推動風機" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：臺灣海峽受兩岸山地夾峙產生狹管效應，冬季東北季風風速極強、風能密度高。",
                  "步驟 2：西部海域為寬廣淺海大陸棚（水深多在 20～50 m），適合建置成本較低的固定式水下基礎風機。"
                ],
                conceptBasis: "離岸風電區位要素：強勁穩定風能（狹管效應）＋ 淺海大陸棚（水深 50 m 以內）。",
                optionAnalysis: {
                  A: "正確原因：狹管強風與淺海大陸棚是彰化離岸風場稱冠亞洲的兩大條件。",
                  B: "錯誤原因：臺灣夏秋常有颱風；且水深過深（如東岸深海）無法打樁，須用昂貴浮動式風機。",
                  C: "錯誤原因：臺灣海峽風電以冬季東北季風發電量最大。",
                  D: "錯誤原因：黑潮主流流經臺灣東部外海，且風機是靠風力非洋流發電。"
                }
              }
            },
            {
              id: "geo-g3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修II基礎",
              stem: "中東波斯灣產油國如沙烏地阿拉伯近年逐步放棄國內高耗水沙漠小麥種植，改由美洲與澳洲大量進口穀物與肉品。從水資源管理角度，此政策轉向屬於下列何種策略？",
              options: [
                { label: "A", text: "透過出口大量灰水來增加農業產值" },
                { label: "B", text: "透過進口高耗水農產品來輸入「虛擬水」，保育國內不可再生地下水" },
                { label: "C", text: "擴大國內藍水抽取以提升糧食自給率至 100%" },
                { label: "D", text: "利用跨國流域水壩攔截尼羅河水源" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：沙烏地阿拉伯屬熱帶沙漠氣候，過去開採深層化石地下水（藍水）灌溉小麥，造成地下水嚴重枯竭。",
                  "步驟 2：改向水資源充沛國進口糧食，實質上是以糧食貿易輸入隱形的「虛擬水」，有效節省本國稀缺水源。"
                ],
                conceptBasis: "缺水國進口高耗水農產品即為「虛擬水進口」，可緩解國內水資源壓力。",
                optionAnalysis: {
                  A: "錯誤原因：灰水是稀釋污染所需水量，非出口商品。",
                  B: "正確原因：以虛擬水貿易替代國內過度抽水灌溉，是缺水國常見的水資源策略。",
                  C: "錯誤原因：該國是「放棄」而非擴大抽取國內藍水。",
                  D: "錯誤原因：沙烏地阿拉伯位於阿拉伯半島，境內並無尼羅河流經。"
                }
              }
            },
            {
              id: "geo-g3-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "某座裝置容量為 100 MW 的離岸風電場，其年平均容量因數（CF）為 40%。若一年以 8,760 小時計，該風場一年的預估總發電量最接近多少 MWh？",
              options: [
                { label: "A", text: "35,040 MWh" },
                { label: "B", text: "140,160 MWh" },
                { label: "C", text: "350,400 MWh" },
                { label: "D", text: "876,000 MWh" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：年發電量 ＝ 裝置容量（MW）× 全年時數（8,760 h）× 容量因數（CF）。",
                  "步驟 2：代入計算：100 × 8,760 × 0.40 ＝ 876,000 × 0.40 ＝ 350,400 MWh（約 3.5 億度電）。"
                ],
                conceptBasis: "發電量估算公式 E ＝ P × 8760 × CF。",
                optionAnalysis: {
                  A: "錯誤原因：少乘一個 10（誤將裝置容量當作 10 MW）。",
                  B: "錯誤原因：誤用太陽光電容量因數 16% 計算。",
                  C: "正確原因：100 × 8,760 × 0.4 ＝ 350,400 MWh。",
                  D: "錯誤原因：未乘以容量因數 40%，誤假設全年 24 小時 100% 滿載發電。"
                }
              }
            },
            {
              id: "geo-g3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科時事",
              stem: "2023 年底爆發紅海航運危機，武裝組織襲擊行經曼德海峽的商船，迫使全球大型貨櫃航商紛紛改道繞行非洲南端好望角。此事件對亞歐海運供應鏈造成的直接衝擊不包括下列何者？",
              options: [
                { label: "A", text: "亞歐單程航行時間增加約 10～14 天，導致船期延誤與市場運力吃緊" },
                { label: "B", text: "因航程大幅拉長與加速航行，海運燃油消耗與二氧化碳排放顯著上升" },
                { label: "C", text: "非洲好望角周邊港口（如開普敦）的加油補給需求驟增" },
                { label: "D", text: "巴拿馬運河因分流紅海貨輪而瞬間解決乾旱缺水問題" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：繞道好望角會增加約 3,500 海里航程，拉長天數、推升運價與碳排，並增加南非港口補給壓力。",
                  "步驟 2：巴拿馬運河位於中美洲，其缺水源自聖嬰年乾旱，與紅海航線繞道毫無緩解關係。"
                ],
                conceptBasis: "紅海曼德海峽受阻迫使亞歐航線改道好望角，推升航時、運價與碳排。",
                optionAnalysis: {
                  A: "錯誤原因：此為真實直接衝擊（題目問「不包括」）。",
                  B: "錯誤原因：航程增加且船隻加速趕點，確會顯著增加燃油與碳排。",
                  C: "錯誤原因：大量貨輪改道非洲南端確實帶動當地補給需求。",
                  D: "正確原因：巴拿馬運河缺水為氣候因素，紅海危機反而加重全球航運瓶頸，絕不會解決其乾旱。"
                }
              }
            },
            {
              id: "geo-g3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "近年歐美日等國相繼推出《晶片法案》巨額補貼本土晶圓廠建設，並強調「友岸外包（Friend-shoring）」。這種全球半導體供應鏈的空間重組，反映企業選址思維出現何種根本轉變？",
              options: [
                { label: "A", text: "放棄自動化與高技術研發，轉往工資最低的漠南非洲建置 2 奈米晶圓廠" },
                { label: "B", text: "由過去追求單純「最低成本與極致效率」，轉向優先考量「地緣政治安全與供應鏈韌性」" },
                { label: "C", text: "完全取消政府產業補貼，回歸純粹自由放任市場機制" },
                { label: "D", text: "改採原料導向區位，全數遷往矽砂礦場旁以節省運費" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：過去全球化強調 Just-in-Time 最低成本分工，導致先進製程高度集中於東亞地緣熱點。",
                  "步驟 2：疫情斷鏈與大國博弈後，各國轉向 Just-in-Case 安全冗餘，寧願承擔較高建廠成本也要在盟友國分散產能（友岸外包）。"
                ],
                conceptBasis: "友岸外包是地緣政治安全考量凌駕純經濟成本效益的供應鏈重組現象。",
                optionAnalysis: {
                  A: "錯誤原因：先進半導體屬極端資本與技術密集產業，絕非廉價勞力導向。",
                  B: "正確原因：精準點出從效率優先轉向安全與韌性優先的典範轉移。",
                  C: "錯誤原因：各國晶片法案正是政府強力介入與鉅額補貼的產業政策。",
                  D: "錯誤原因：高純度矽晶圓運費佔比極低，非原料導向。"
                }
              }
            },
            {
              id: "geo-g3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科判讀",
              stem: "推動電動車與風電綠能轉型時，國際能源總署（IEA）示警各國恐面臨「新型資源依賴風險」，此風險主要指向下列何種現象？",
              options: [
                { label: "A", text: "風力發電會導致地球大氣層風速永久歸零" },
                { label: "B", text: "太陽光電板運作時每天需消耗大量原油進行潤滑" },
                { label: "C", text: "電動車電池與風機磁鐵高度依賴鋰、鈷、稀土等關鍵礦產，其開採與精煉集中在極少數國家" },
                { label: "D", text: "綠能轉型將使全球煤炭消耗量倍增" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：潔淨能源技術的礦產密集度遠高於化石燃料（如電動車用銅、鋰、鈷、鎳與永磁稀土）。",
                  "步驟 2：剛果民主共和國佔全球約七成鈷開採、中國掌握絕大部分稀土與電池材料精煉，形成新的地緣卡脖子風險。"
                ],
                conceptBasis: "能源轉型將地緣風險由「油氣產地」轉移至「關鍵礦產開採與精煉集中地」。",
                optionAnalysis: {
                  A: "錯誤原因：風機僅擷取局部地表風能，不會使全球風速歸零。",
                  B: "錯誤原因：太陽光電板為靜態光電轉換元件，不耗原油。",
                  C: "正確原因：關鍵礦產空間高度集中是綠能地緣政治的核心課題。",
                  D: "錯誤原因：綠能轉型旨在逐步淘汰而非倍增煤炭。"
                }
              }
            },
            {
              id: "geo-g3-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 電網調度",
              stem: "[超綱延伸] 當一個地區電網的太陽光電裝置容量佔比極高時，日間電力系統淨負載常呈現「鴨子曲線（Duck Curve）」。針對傍晚 17:00～20:00「鴨頸急劇爬坡」的供電壓力，下列哪一項調度組合最為有效？",
              options: [
                { label: "A", text: "於正午將所有工業用電全部移至傍晚 18:00 同時開啟" },
                { label: "B", text: "要求傳統燃煤與核能電廠每天傍晚 1 小時內從 0% 急遽啟動至 100% 滿載" },
                { label: "C", text: "於傍晚全面加裝更多太陽光電板即可直接補足夜間電力" },
                { label: "D", text: "於正午光電過剩時段將多餘電力存入抽蓄水力與電池儲能，傍晚尖峰快速放電，並搭配燃氣機組升降載" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：正午光電過剩時將便宜綠電透過抽蓄水力（把水抽回上池）與電池儲能儲存起來，可墊高鴨腹避免棄電。",
                  "步驟 2：傍晚日落光電驟降時，儲能與快速反應燃氣機組立即放電填補鴨頸缺口。"
                ],
                conceptBasis: "儲能移峰填谷＋快速升降載機組（燃氣／水力）是克服鴨子曲線的標準解方。",
                optionAnalysis: {
                  A: "錯誤原因：將用電移至傍晚反而會讓鴨頸更陡峭，應移往「正午」才對。",
                  B: "錯誤原因：燃煤與核能屬慢速基載機組，起停需數小時至數天，無法應付傍晚急劇爬坡。",
                  C: "錯誤原因：傍晚日落後無日照，再多光電板也無法發電。",
                  D: "正確原因：儲能時間轉移搭配快速燃氣機組最能因應傍晚急坡爬升。"
                }
              }
            },
            {
              id: "geo-g3-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 水政治衝突",
              stem: "[超綱延伸] 衣索比亞於青尼羅河上游興建非洲最大的「衣索比亞復興大壩（GERD）」，卻引發下游國埃及強烈抗議甚至揚言動武。埃及最核心的地理與經濟憂慮為何？",
              options: [
                { label: "A", text: "埃及逾九成淡水仰賴尼羅河，擔憂上游蓄水縮減枯水期流量、重創灌溉農業並加劇尼羅河三角洲海水倒灌" },
                { label: "B", text: "擔憂大壩蓄水後導致撒哈拉沙漠轉變為熱帶雨林而喪失觀光特色" },
                { label: "C", text: "衣索比亞屬於尼羅河下游國，興建水壩會使洪水倒流淹沒埃及" },
                { label: "D", text: "埃及境內缺乏陽光，完全仰賴衣索比亞輸送水力電力維持照明" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：埃及全境多屬乾燥沙漠，人口與農田高度集中在尼羅河谷與三角洲，90% 以上水資源來自境外的尼羅河（其中青尼羅河貢獻逾半水量）。",
                  "步驟 2：上游衣索比亞興建巨型水壩蓄水與調節，直接威脅下游埃及的糧食、飲水與亞斯文高壩發電安全。"
                ],
                conceptBasis: "跨國流域上下游水權不對稱是水政治（Hydropolitics）衝突根源。",
                optionAnalysis: {
                  A: "正確原因：尼羅河為埃及生命線，上游蓄水減流與三角洲鹽化是其核心生存威脅。",
                  B: "錯誤原因：水壩蓄水不會使撒哈拉沙漠變成雨林。",
                  C: "錯誤原因：衣索比亞位於青尼羅河「上游」，埃及位於最下游入海口。",
                  D: "錯誤原因：埃及日照極為充足，並非仰賴衣索比亞供電。"
                }
              }
            }
          ]
        },
        {
          id: "g3-2-u3",
          gradeId: "g3",
          gradeLabel: "高三",
          semesterId: "g3-2",
          semesterLabel: "三下",
          bookLabel: "選修地理II",
          track: "選修II",
          code: "Ch6",
          title: "全球化、空間不均、地方創生與原住民族傳統領域",
          subtitle: "核心邊陲理論、仕紳化、公正轉型、SDGs 指標與參與式 GIS（PPGIS）",
          examTags: ["分科必考", "核心邊陲", "地方創生", "參與式GIS"],
          summary:
            "從世界體系「核心—半邊陲—邊陲」與國內城鄉差距解析空間不均與都市仕紳化現象，探討日本與臺灣「地方創生」的人口老化對策、淨零時代的「公正轉型（Just Transition）」，並實踐聯合國 SDGs 指標與原住民族傳統領域之參與式 GIS（PPGIS）。",
          lessons: {
            basic: {
              focus: "理解核心—邊陲空間不均結構、都市仕紳化（Gentrification）與地方創生內涵",
              keyPoints: [
                {
                  heading: "核心—邊陲理論與空間發展不均",
                  content:
                    "華勒斯坦（Wallerstein）世界體系理論與傅利曼（Friedmann）核心邊陲模式指出：資金、高技術人才與高附加價值產業高度向「核心區」極化集中（極化效應），使「邊陲區」淪為廉價勞力與原料供應地，形成空間不均；唯有透過基礎建設、產業外溢與區域政策強化「擴散效應」，才能縮小城鄉與國際落差。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>五等分位所得倍數</mtext><mo>=</mo><mfrac><mtext>最高 20% 家庭平均所得</mtext><mtext>最低 20% 家庭平均所得</mtext></mfrac></mrow></math>',
                  svgCaption: "核心區與邊陲區之間的資源極化吸納（資金人才內流）與擴散外溢互動",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="核心邊陲理論極化與擴散效應圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="geo-g3-2-u3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#16a34a"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="150" cy="134" r="56" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><circle cx="356" cy="134" r="46" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3"/><path d="M310,114 Q256,88 206,112" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#geo-g3-2-u3-arr1)"/><path d="M206,156 Q256,182 310,156" fill="none" stroke="#16a34a" stroke-width="2.4" marker-end="url(#geo-g3-2-u3-arr2)"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">核心—邊陲理論：極化效應 vs. 擴散效應</text><text x="150" y="126" font-weight="700" fill="#1e3a8a">核心區（Core）</text><text x="150" y="148" font-size="10.5" fill="#1d4ed8">研發、金融、高附加價值</text><text x="356" y="126" font-weight="700" fill="#92400e">邊陲區（Periphery）</text><text x="356" y="148" font-size="10.5" fill="#b45309">農礦原料、廉價勞力</text><text x="256" y="84" font-size="11" font-weight="700" fill="#b91c1c">極化效應（人才／原料內吸）</text><text x="256" y="196" font-size="11" font-weight="700" fill="#15803d">擴散效應（資金／技術外溢）</text><text x="240" y="238" font-size="11" fill="#475569">臺灣亦呈現「北部核心 vs. 偏鄉邊陲」之國內空間不均，促成地方創生政策推動</text></g></svg>'
                },
                {
                  heading: "都市仕紳化（Gentrification）與地方創生（Regional Revitalization）",
                  content:
                    "「仕紳化」指老舊低收入街區經都市更新、文創進駐或捷運通車後，環境改善卻伴隨房租與物價暴漲，導致原住民戶與傳統小店被迫遷離（空間置換）。「地方創生」則借鏡日本經驗，面對鄉村少子高齡化與人口外移，結合地方DNA（風土、工藝、農產）、科技導入與青年返鄉創業，建立在地特色經濟以緩解鄉村消滅危機。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>老化指數</mtext><mo>=</mo><mfrac><mtext>65 歲以上人口</mtext><mtext>0～14 歲人口</mtext></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "都市仕紳化演變四階段：老舊衰敗 → 文創更新 → 地租飆漲 → 原居民迫遷",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="都市仕紳化四階段演變流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u3-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="76" width="94" height="92" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/><rect x="136" y="76" width="94" height="92" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><rect x="248" y="76" width="94" height="92" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><rect x="360" y="76" width="94" height="92" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><line x1="118" y1="122" x2="132" y2="122" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-2-u3-arr3)"/><line x1="230" y1="122" x2="244" y2="122" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-2-u3-arr3)"/><line x1="342" y1="122" x2="356" y2="122" stroke="#475569" stroke-width="2" marker-end="url(#geo-g3-2-u3-arr3)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">都市仕紳化（Gentrification）空間演變歷程</text><text x="71" y="102" font-weight="700" fill="#334155">1. 老舊街區</text><text x="71" y="124" fill="#475569">地租低廉</text><text x="71" y="144" fill="#475569">傳統基層居住</text><text x="183" y="102" font-weight="700" fill="#166534">2. 藝文進駐</text><text x="183" y="124" fill="#15803d">老屋翻修文創</text><text x="183" y="144" fill="#15803d">街區魅力提升</text><text x="295" y="102" font-weight="700" fill="#92400e">3. 資本湧入</text><text x="295" y="124" fill="#b45309">房價地租飆漲</text><text x="295" y="144" fill="#b45309">連鎖精品進駐</text><text x="407" y="102" font-weight="700" fill="#991b1b">4. 空間置換</text><text x="407" y="124" fill="#b91c1c">原居民與老店</text><text x="407" y="144" fill="#b91c1c">無力負擔迫遷</text><text x="240" y="208" fill="#334155">常見案例：臺北赤峰街／大稻埕、倫敦東區、紐約布魯克林老屋改造區</text><text x="240" y="236" fill="#475569">對策：透過社會住宅、租金管制與社區參與，兼顧街區活化與居住正義</text></g></svg>'
                }
              ],
              quickCheck:
                "仕紳化常以「都市美化、老屋新生」開端，其核心爭議並非環境變美本身，而是地租飆漲引發原住民戶與在地文化被排擠置換。"
            },
            standard: {
              focus: "掌握公正轉型（Just Transition）、聯合國 SDGs 永續指標與原住民族傳統領域參與式 GIS",
              keyPoints: [
                {
                  heading: "公正轉型（Just Transition）與聯合國 SDGs 永續發展目標",
                  content:
                    "「公正轉型」強調在邁向 2050 淨零排放與淘汰高碳產業（如燃煤電廠、傳統燃油車修配廠）的過程中，必須兼顧受衝擊勞工的職業再培訓、地方財政補償與弱勢家戶的能源補貼，做到「盡力不遺落任何人（Leave No One Behind）」。此精神亦貫穿聯合國 2030 年 17 項永續發展目標（SDGs），平衡經濟成長、社會包容與環境永續三大支柱。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>永續發展 (SDGs)</mtext><mo>=</mo><mtext>環境保護</mtext><mo>∩</mo><mtext>社會公平（公正轉型）</mtext><mo>∩</mo><mtext>經濟韌性</mtext></mrow></math>',
                  svgCaption: "淨零公正轉型三大對象（受衝擊產業勞工、能源貧戶、原鄉／礦區社區）支援架構",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="公正轉型與SDGs三大支柱架構圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="66" width="128" height="118" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="176" y="66" width="128" height="118" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><rect x="322" y="66" width="128" height="118" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">淨零時代的「公正轉型（Just Transition）」支援面向</text><text x="94" y="92" font-weight="700" fill="#1e3a8a">高碳產業勞工</text><text x="94" y="118" fill="#1d4ed8">燃煤／燃油車技師</text><text x="94" y="142" fill="#334155">→ 綠能技能再培訓</text><text x="94" y="164" fill="#334155">→ 轉職與薪資保障</text><text x="240" y="92" font-weight="700" fill="#166534">弱勢與能源貧戶</text><text x="240" y="118" fill="#15803d">電價上漲衝擊低收</text><text x="240" y="142" fill="#334155">→ 節能家電補助</text><text x="240" y="164" fill="#334155">→ 公民電廠共享</text><text x="386" y="92" font-weight="700" fill="#92400e">受衝擊地方社區</text><text x="386" y="118" fill="#b45309">礦區／石化依賴城</text><text x="386" y="142" fill="#334155">→ 產業多元化轉型</text><text x="386" y="164" fill="#334155">→ 國土生態修復</text><text x="240" y="216" font-weight="700" fill="#0f172a">呼應 SDGs 核心精神：SDG 7 潔淨能源 × SDG 10 減少不平等 × SDG 11 永續城鄉</text><text x="240" y="242" fill="#475569">臺灣 2050 淨零 12 項關鍵戰略已將「公正轉型」列為獨立核心戰略</text></g></svg>'
                },
                {
                  heading: "原住民族傳統領域與參與式 GIS（PPGIS）",
                  content:
                    "「原住民族傳統領域」指原住民族歷史上世代生活、狩獵、耕作與祭儀所及的自然空間（包含舊社、獵場、聖山與傳統地名），並不以當代私有地籍邊界為限。透過「參與式 GIS（Public Participation GIS, PPGIS）」，由部落耆老與族人親自參與踏查、口述歷史與數位製圖，將無形的族群空間知識轉化為可與政府圖資對話的「反製圖（Counter-mapping）」，落實《原住民族基本法》第 21 條之諮商同意權。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>PPGIS 賦權</mtext><mo>=</mo><mtext>部落口述傳統地名／獵場</mtext><mo>+</mo><mtext>GNSS 數位製圖</mtext><mo>→</mo><mtext>諮商同意權依據</mtext></mrow></math>',
                  svgCaption: "傳統由上而下官方製圖與原住民族由下而上參與式 GIS（PPGIS）流程對比",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="參與式GIS與傳統官方製圖對比圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g3-2-u3-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="36" y="64" width="186" height="132" rx="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/><rect x="258" y="64" width="186" height="132" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/><line x1="222" y1="130" x2="254" y2="130" stroke="#0d9488" stroke-width="2.2" marker-end="url(#geo-g3-2-u3-arr4)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">原住民族傳統領域：由上而下製圖 vs. 參與式 GIS（PPGIS）</text><text x="129" y="88" font-weight="700" fill="#334155">傳統官方製圖（由上而下）</text><text x="129" y="114" fill="#475569">• 僅依地政行政邊界劃設</text><text x="129" y="138" fill="#475569">• 易忽略舊社與傳統地名</text><text x="129" y="162" fill="#475569">• 開發規劃缺乏部落視角</text><text x="129" y="184" font-size="10.5" fill="#64748b">風險：造成文化與土地衝突</text><text x="351" y="88" font-weight="700" fill="#0f766e">參與式 GIS（由下而上）</text><text x="351" y="114" fill="#115e59">• 耆老口述＋青年實地測繪</text><text x="351" y="138" fill="#115e59">• 記錄獵場、水源、祭儀地</text><text x="351" y="162" fill="#115e59">• 空間賦權（反製圖）</text><text x="351" y="184" font-size="10.5" font-weight="700" fill="#0d9488">落實原基法 21 條諮商同意</text><text x="240" y="236" fill="#475569">PPGIS 讓地圖不再只是權力者的統治工具，而成為弱勢社群捍衛家園與生態知識的載體</text></g></svg>'
                }
              ],
              quickCheck:
                "參與式 GIS（PPGIS）的關鍵價值不只是產出地圖，更是讓在地居民從「被調查的客體」轉變為「知識建構與決策的主體」。"
            },
            advanced: {
              focus: "運用勞倫茲曲線與吉尼係數（Gini Coefficient）量化空間與所得不均程度",
              keyPoints: [
                {
                  heading: "[超綱延伸] 勞倫茲曲線與吉尼係數（Gini Coefficient）",
                  content:
                    "勞倫茲曲線（Lorenz Curve）橫軸為「累計人口百分比」、縱軸為「累計所得（或資源）百分比」，對角線代表絕對均等線。吉尼係數 G 定義為「對角線與勞倫茲曲線所夾面積 A」除以「對角線下方總三角形面積（A ＋ B ＝ 0.5）」，故 G ＝ 2A ＝ 1 − 2B。G 介於 0（完全平均）與 1（極端不均）之間；國際警戒線通常以 0.40 為基準。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>G</mi><mo>=</mo><mfrac><mi>A</mi><mrow><mi>A</mi><mo>+</mo><mi>B</mi></mrow></mfrac><mo>=</mo><mn>1</mn><mo>−</mo><mn>2</mn><mi>B</mi><mspace width="0.8em"/><mo>(</mo><mn>0</mn><mo>≤</mo><mi>G</mi><mo>≤</mo><mn>1</mn><mo>)</mo></mrow></math>',
                  isExtended: true,
                  svgCaption: "勞倫茲曲線與絕對均等線所夾面積 A 與下方梯形面積 B 推算吉尼係數",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="勞倫茲曲線與吉尼係數計算示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="74" y="54" width="150" height="142" fill="#ffffff" stroke="#64748b" stroke-width="1.4"/><polygon points="74,196 224,54 224,196" fill="#eff6ff"/><path d="M74,196 Q168,184 224,54 L224,196 Z" fill="#dbeafe"/><path d="M74,196 L224,54 Q168,184 74,196 Z" fill="#fecaca" opacity="0.72"/><line x1="74" y1="196" x2="224" y2="54" stroke="#334155" stroke-width="1.8" stroke-dasharray="5 3"/><path d="M74,196 Q168,184 224,54" fill="none" stroke="#dc2626" stroke-width="2.6"/><rect x="260" y="64" width="192" height="126" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 勞倫茲曲線與吉尼係數（Gini）</text><text x="150" y="142" font-weight="700" fill="#991b1b">面積 A</text><text x="196" y="178" font-weight="700" fill="#1e3a8a">面積 B</text><text x="149" y="214" fill="#334155">累計人口比例 (0 → 1)</text><text x="58" y="128" text-anchor="end" fill="#334155">累計所得</text><text x="356" y="88" font-weight="700" fill="#92400e">吉尼係數判讀標準</text><text x="356" y="114" fill="#15803d">G ＜ 0.30：分配相對均等</text><text x="356" y="138" fill="#b45309">0.30～0.40：合理區間（臺灣約 0.34）</text><text x="356" y="162" fill="#dc2626">G ＞ 0.40：貧富差距警戒線</text><text x="356" y="182" font-size="10.5" fill="#78350f">南非、拉美多國 G ＞ 0.50</text><text x="240" y="242" fill="#475569">曲線越向右下方凹陷，面積 A 越大，吉尼係數越接近 1，代表不均程度越嚴重</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 全球化與在地化（Glocalization）及永續城鄉治理",
                  content:
                    "全球化並未單向消滅所有地方特色，而是經常與在地文化融合產生「全球在地化（Glocalization）」，例如跨國品牌融入在地食材、地方工藝結合跨境電商與數位遊牧經濟。在地方創生實踐中，善用全球在地化可將偏鄉獨特的生態、原民文化與農產轉化為難以取代的差異化競爭力，避免落入廉價同質化觀光陷阱。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>全球在地化 (Glocalization)</mtext><mo>=</mo><mtext>全球網絡／數位行銷</mtext><mo>×</mo><mtext>地方文化 DNA</mtext></mrow></math>',
                  isExtended: true,
                  svgCaption: "全球在地化雙向融合：在地特色走向國際市場 vs. 全球企業融入在地文化",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球在地化雙向融合機制圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="176" cy="134" r="64" fill="#dbeafe" fill-opacity="0.6" stroke="#2563eb" stroke-width="1.8"/><circle cx="304" cy="134" r="64" fill="#dcfce7" fill-opacity="0.6" stroke="#16a34a" stroke-width="1.8"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 全球在地化（Glocalization）地方創生策略</text><text x="148" y="114" font-weight="700" fill="#1e3a8a">全球化 (Global)</text><text x="148" y="136" fill="#1d4ed8">數位平臺、標準化</text><text x="148" y="156" fill="#1d4ed8">國際資本與遊客</text><text x="332" y="114" font-weight="700" fill="#166534">在地化 (Local)</text><text x="332" y="136" fill="#15803d">風土物產、工藝</text><text x="332" y="156" fill="#15803d">原民生態智慧</text><text x="240" y="128" font-weight="700" fill="#0f172a">交集創新</text><text x="240" y="148" font-size="10.5" fill="#334155">差異化品牌</text><text x="240" y="228" fill="#475569">例：日本瀨戶內國際藝術祭、臺灣池上秋收稻穗藝術節，皆以地方風土吸引全球目光</text></g></svg>'
                }
              ],
              quickCheck:
                "吉尼係數僅衡量「相對所得分配不均」，不代表絕對富裕程度；一個全面貧窮的社會吉尼係數也可能很低。"
            }
          },
          confusions: [
            {
              title: "仕紳化（Gentrification）與一般老屋保存／社區營造之差異",
              compareTable: {
                headers: ["比較項目", "仕紳化（Gentrification）", "包容性社區營造"],
                rows: [
                  ["主導力量", "外部房地產資本、觀光商業投資為主", "在地居民與社區組織由下而上參與"],
                  ["房租與生活成本", "急劇飆升，遠超原住戶負擔能力", "透過社宅或合作社維持可負擔性"],
                  ["社會空間結果", "原居民與傳統老店被迫遷離（空間置換）", "環境改善同時保留在地生活脈絡與原住戶"]
                ]
              },
              trapAlert:
                "考題若出現「捷運通車與文創聚落爆紅後，在地修鞋老店與租屋長輩因租金翻倍被迫搬離」，標準關鍵詞必為「仕紳化（Gentrification）」！"
            },
            {
              title: "老化指數（Aging Index）與扶老比（Old-age Dependency Ratio）公式混淆",
              compareTable: {
                headers: ["指標名稱", "計算公式", "地理意義"],
                rows: [
                  ["老化指數", "(65 歲以上人口 ÷ 0～14 歲人口) × 100%", "比較老年與幼年人數比例；＞100% 代表老人多於小孩"],
                  ["扶老比", "(65 歲以上人口 ÷ 15～64 歲壯年人口) × 100%", "衡量每百名青壯年工作人口需扶養的老年人口數"]
                ]
              },
              trapAlert:
                "分母完全不同！老化指數的分母是「幼年人口（0～14 歲）」，扶老比的分母才是「青壯年人口（15～64 歲）」！"
            }
          ],
          questions: [
            {
              id: "geo-g3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修II基礎",
              stem: "某舊城區原本聚集許多傳統五金行與低收入租屋族，近年因捷運開通與網美文創咖啡館湧入，街道大幅翻新，但房租在三年內翻漲兩倍，導致多數老店與原住戶被迫遷離。此現象最符合哪一個都市地理概念？",
              options: [
                { label: "A", text: "郊區化（Suburbanization）" },
                { label: "B", text: "仕紳化（Gentrification）" },
                { label: "C", text: "逆都市化（Counter-urbanization）" },
                { label: "D", text: "邊陲化（Peripheralization）" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：老舊市區經更新美化後吸引中高收入族群與商業資本進駐。",
                  "步驟 2：隨之而來的地租飆漲將原基層居民與傳統小店排擠出去，正是「仕紳化」的典型特徵。"
                ],
                conceptBasis: "仕紳化 ＝ 舊城環境更新 ＋ 房租飆漲 ＋ 原居民被迫置換遷離。",
                optionAnalysis: {
                  A: "錯誤原因：郊區化指市中心人口與機能向市郊外移。",
                  B: "正確原因：完全吻合資本進駐、租金上漲與原住民戶置換之仕紳化歷程。",
                  C: "錯誤原因：逆都市化指大都市人口外流至偏遠鄉村與小鎮。",
                  D: "錯誤原因：該街區正被資本高度開發而非萎縮邊陲化。"
                }
              }
            },
            {
              id: "geo-g3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修II基礎",
              stem: "某偏鄉推動地方創生前，全鄉 65 歲以上老年人口為 2,400 人，0～14 歲幼年人口為 1,200 人。該鄉當時的「老化指數」為多少？",
              options: [
                { label: "A", text: "50%" },
                { label: "B", text: "100%" },
                { label: "C", text: "150%" },
                { label: "D", text: "200%" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：老化指數 ＝ (65 歲以上人口 ÷ 0～14 歲幼年人口) × 100%。",
                  "步驟 2：代入數據 ＝ (2,400 ÷ 1,200) × 100% ＝ 200%。"
                ],
                conceptBasis: "老化指數比較老年人口與幼年人口之比值。",
                optionAnalysis: {
                  A: "錯誤原因：誤將分子與分母顛倒（1,200 ÷ 2,400 ＝ 50%）。",
                  B: "錯誤原因：老化指數 100% 代表老人與小孩人數相等。",
                  C: "錯誤原因：計算錯誤。",
                  D: "正確原因：2,400 ÷ 1,200 × 100% ＝ 200%，代表每 1 位孩童對應 2 位長者。"
                }
              }
            },
            {
              id: "geo-g3-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "政府推動 2050 淨零轉型並宣布逐步淘汰燃油機車與燃煤電廠時，同步提出「傳統機車行免費電動車維修轉型培訓」與「中低收入戶購車與電價補貼」。這些配套措施體現下列哪一核心理念？",
              options: [
                { label: "A", text: "公正轉型（Just Transition）" },
                { label: "B", text: "碳邊境調整（CBAM）" },
                { label: "C", text: "比較利益分工" },
                { label: "D", text: "人口紅利擴張" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：能源與淨零轉型必然對傳統高碳產業從業者與弱勢家戶帶來生計衝擊。",
                  "步驟 2：透過技能再培訓與弱勢補貼協助受衝擊群體平順過渡，即為「公正轉型（Leave No One Behind）」。"
                ],
                conceptBasis: "公正轉型旨在確保邁向淨零過程中不擴大社會不平等。",
                optionAnalysis: {
                  A: "正確原因：關照受減碳政策衝擊的勞工與弱勢家戶，正是公正轉型的核心。",
                  B: "錯誤原因：CBAM 為跨境貿易碳關稅機制。",
                  C: "錯誤原因：比較利益為國際貿易分工理論。",
                  D: "錯誤原因：與人口年齡結構紅利無關。"
                }
              }
            },
            {
              id: "geo-g3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "花蓮某原住民族部落為爭取對傳統獵場與聖山空間的話語權，由部落青年陪同耆老重返舊社，利用手持 GPS 記錄傳統地名、祭儀地與水源路徑，繪製出專屬部落的數位地圖。此行動在地理學上稱為什麼？",
              options: [
                { label: "A", text: "衛星熱紅外線遙測" },
                { label: "B", text: "核密度犯罪熱區估計（KDE）" },
                { label: "C", text: "參與式 GIS（PPGIS）與反製圖（Counter-mapping）" },
                { label: "D", text: "中心地 K=7 行政原則劃分" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由在地部落族人主導實地測繪，將口述歷史與傳統空間知識數位化，屬於「參與式 GIS（PPGIS）」。",
                  "步驟 2：藉此打破單一官方地政地圖的詮釋壟斷、作為諮商同意權與土地正義依據，學理上亦稱「反製圖（Counter-mapping）」。"
                ],
                conceptBasis: "PPGIS 結合在地知識與 GIS 技術，達成原住民族傳統領域的空間賦權。",
                optionAnalysis: {
                  A: "錯誤原因：熱紅外線遙測用於量測地表溫度。",
                  B: "錯誤原因：KDE 用於計算離散事件點密度熱區。",
                  C: "正確原因：精準對應部落由下而上繪製傳統領域地圖的賦權實踐。",
                  D: "錯誤原因：中地理論 K=7 為商業聚落階層空間模型。"
                }
              }
            },
            {
              id: "geo-g3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "依華勒斯坦世界體系理論與核心—邊陲模式，為何部分擁有豐富礦產與熱帶農產的開發中國家，在融入全球化貿易後仍長期陷入「邊陲困境」？",
              options: [
                { label: "A", text: "因邊陲國工資水準長期高於核心國三倍以上" },
                { label: "B", text: "因這些國家完全拒絕使用網際網路與海運貨櫃" },
                { label: "C", text: "因核心國將所有高階晶片研發中心全數無償移轉給邊陲國" },
                { label: "D", text: "因出口產品多為低附加價值初級原料，價格波動大，利潤主要被掌握研發與品牌的核心國擷取" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：全球價值鏈中，利潤高度集中在微笑曲線兩端（核心國的研發專利與品牌行銷）。",
                  "步驟 2：邊陲國受限於殖民經濟遺緒與資本不足，長期出口廉價初級原料或代工，形成不等價交換與核心吸納。"
                ],
                conceptBasis: "核心—邊陲的不等價交換使邊陲國難以累積資本升級產業。",
                optionAnalysis: {
                  A: "錯誤原因：邊陲國工資遠低於核心國。",
                  B: "錯誤原因：邊陲國高度依賴海運輸出原料，並非拒絕運輸。",
                  C: "錯誤原因：核心國牢牢掌握高階研發與專利，不會無償移轉。",
                  D: "正確原因：初級原料出口與低附加價值分工是邊陲國難以翻身的結構主因。"
                }
              }
            },
            {
              id: "geo-g3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科應用",
              stem: "臺灣推動「地方創生」計畫協助偏鄉翻轉人口流失時，下列哪一項做法最符合「永續地方創生」與「全球在地化（Glocalization）」的精神？",
              options: [
                { label: "A", text: "完全依賴中央政府每年發放現金津貼，不發展任何在地產業" },
                { label: "B", text: "拆除所有傳統老屋並複製都市大型百貨商場與制式彩繪牆吸引一日打卡客" },
                { label: "C", text: "盤點在地特有農產與工藝文化，導入設計美學與數位行銷，吸引青年返鄉經營高附加價值地方品牌" },
                { label: "D", text: "開放環境敏感山坡地大規模興建高污染工廠以短期拉高稅收" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：地方創生核心為「人、地、產」結合，發掘不可取代的地方 DNA 並創造青年可維生的永續就業機會。",
                  "步驟 2：結合設計美學與跨境數位通路，即體現全球在地化（Glocalization）。"
                ],
                conceptBasis: "地方創生強調發掘地方特色 DNA 與建立永續自主經濟，避免同質化與純補助依賴。",
                optionAnalysis: {
                  A: "錯誤原因：純靠現金補助無法建立自主產業，補助停止即衰退。",
                  B: "錯誤原因：制式同質化彩繪與拆除老屋會毀滅地方獨特性，難以持久。",
                  C: "正確原因：結合在地文化 DNA、青年創意與現代行銷，最具長期韌性。",
                  D: "錯誤原因：高污染開發破壞生態環境，違背 SDGs 永續原則。"
                }
              }
            },
            {
              id: "geo-g3-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 空間不均量化",
              stem: "[超綱延伸] 某國將家戶依所得由低至高平分為兩等分（各佔 50% 人口），已知所得較低的 50% 人口僅佔全國總所得的 20%，其餘 80% 所得歸最高 50% 人口所有。以分段梯形面積法估算該國的吉尼係數（Gini）最接近下列何者？",
              options: [
                { label: "A", text: "0.20" },
                { label: "B", text: "0.30" },
                { label: "C", text: "0.40" },
                { label: "D", text: "0.60" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：勞倫茲曲線經過三點：(0, 0)、(0.5, 0.2)、(1.0, 1.0)。",
                  "步驟 2：計算曲線下方兩塊面積總和 B ＝ 第一塊三角形 (0.5×0.2)/2 ＋ 第二塊梯形 (0.2+1.0)×0.5/2 ＝ 0.05 ＋ 0.30 ＝ 0.35。",
                  "步驟 3：代入吉尼係數公式 G ＝ 1 − 2B ＝ 1 − 2×0.35 ＝ 0.30。"
                ],
                conceptBasis: "吉尼係數 G ＝ 1 − 2B，其中 B 為勞倫茲曲線下方之分段梯形總面積。",
                optionAnalysis: {
                  A: "錯誤原因：誤將低所得組佔比 20% 直接當成吉尼係數。",
                  B: "正確原因：B ＝ 0.05 ＋ 0.30 ＝ 0.35，故 G ＝ 1 − 0.70 ＝ 0.30。",
                  C: "錯誤原因：梯形面積計算錯誤。",
                  D: "錯誤原因：誤將 80% − 20% ＝ 0.60 直接當作吉尼係數（忘記除以 2）。"
                }
              }
            },
            {
              id: "geo-g3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 勞倫茲曲線判讀",
              stem: "[超綱延伸] 關於吉尼係數（Gini Coefficient）與五等分位所得倍數的判讀，下列敘述何者正確？",
              options: [
                { label: "A", text: "勞倫茲曲線越貼近 45° 絕對均等線，吉尼係數越接近 0，代表所得分配越平均" },
                { label: "B", text: "吉尼係數越低必然代表該國人均 GDP 越高、國民越富裕" },
                { label: "C", text: "吉尼係數的數值範圍可大於 1，且超過 1.5 代表進入已開發國家" },
                { label: "D", text: "政府實施累進所得稅與社會福利移轉支付，通常會使勞倫茲曲線向外更遠離對角線" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：勞倫茲曲線越貼近對角線，夾角面積 A 越趨近 0，吉尼係數 G ＝ 2A 越接近 0，表示分配越均等。",
                  "步驟 2：吉尼係數僅衡量「相對分配」不均，數值嚴格介於 0 與 1 之間；累進稅與社福移轉會縮小貧富差距，使曲線更「靠近」對角線。"
                ],
                conceptBasis: "吉尼係數介於 0～1，衡量相對分配均等度而非絕對所得水準。",
                optionAnalysis: {
                  A: "正確原因：曲線越靠近對角線，不均面積 A 越小，G 越接近 0。",
                  B: "錯誤原因：吉尼係數不反映絕對富裕度（均貧社會 G 也很低）。",
                  C: "錯誤原因：吉尼係數理論上限為 1（完全不均），不可能大於 1。",
                  D: "錯誤原因：累進稅與社福移轉具重分配效果，會使曲線向「內」更貼近對角線（G 下降）。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
