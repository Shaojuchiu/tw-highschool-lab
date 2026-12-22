window.GEO_DATA_G1 = {
  gradeId: "g1",
  gradeLabel: "高一必修地理",
  semesters: [
    {
      semesterId: "g1-1",
      semesterLabel: "一上",
      bookTitle: "必修地理（第一冊・上）",
      units: [
        {
          id: "g1-1-u1",
          gradeId: "g1",
          gradeLabel: "高一",
          semesterId: "g1-1",
          semesterLabel: "一上",
          bookLabel: "必修地理一",
          track: "必修",
          code: "Ch1",
          title: "地圖本質、比例尺、投影與空間視角",
          subtitle: "地圖要素、大／小比例尺換算、地圖投影變形、座標系統（TM2／WGS84）與等高線地形判讀",
          examTags: ["學測必考", "108課綱必修", "比例尺與投影", "等高線判讀", "TM2座標"],
          summary:
            "建立地理學的空間思維與尺度觀念，掌握地圖基本要素與比例尺距離／面積換算、各類地圖投影的幾何變形特性、臺灣常用 WGS84 與 TWD97 二度分帶橫麥卡托（TM2）座標系統，以及等高線地形判讀與坡度計算。",
          lessons: {
            basic: {
              focus: "認識地圖四大基本要素、大／小比例尺的涵蓋範圍與詳盡度差異，以及等高線基本地形特徵",
              keyPoints: [
                {
                  heading: "比例尺表示法與大／小比例尺比較",
                  content:
                    "比例尺為圖上距離與實地水平距離的比值（1 : M）。分母 M 越小代表比例尺越大，涵蓋實地面積較小但地物描繪越詳盡（如 1:5,000 街道圖）；分母 M 越大代表比例尺越小，涵蓋面積廣闊但內容較簡略（如 1:500,000 區域圖）。實地面積比為比例尺比值的平方。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>比例尺</mtext><mo>=</mo><mfrac><mtext>圖上距離</mtext><mtext>實地距離</mtext></mfrac><mo>=</mo><mfrac><mn>1</mn><mi>M</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>實地面積</mtext><mo>=</mo><mtext>圖上面積</mtext><mo>×</mo><msup><mi>M</mi><mn>2</mn></msup></mrow></math>',
                  svgCaption: "同幅圖紙下大比例尺（1:5,000）與小比例尺（1:50,000）之涵蓋範圍與地物詳略比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大比例尺與小比例尺比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="42" width="192" height="148" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.8"/><rect x="52" y="66" width="52" height="34" rx="3" fill="#a7f3d0" stroke="#047857" stroke-width="1.2"/><rect x="120" y="66" width="64" height="34" rx="3" fill="#a7f3d0" stroke="#047857" stroke-width="1.2"/><rect x="52" y="114" width="132" height="28" rx="3" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/><line x1="24" y1="107" x2="216" y2="107" stroke="#047857" stroke-width="3"/><line x1="112" y1="42" x2="112" y2="190" stroke="#047857" stroke-width="2.5"/><rect x="264" y="42" width="192" height="148" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><path d="M276,164 Q316,120 356,134 T444,82" fill="none" stroke="#3b82f6" stroke-width="2.5"/><circle cx="320" cy="116" r="4" fill="#dc2626"/><circle cx="388" cy="108" r="4" fill="#dc2626"/><rect x="348" y="138" width="24" height="18" fill="none" stroke="#059669" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="222" y1="116" x2="256" y2="116" stroke="#0f766e" stroke-width="2" marker-end="url(#geo-g1-1-u1-b1-arr)"/><g class="svg-anno" font-size="11.5"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">相同圖幅：大比例尺 vs. 小比例尺</text><text x="120" y="58" text-anchor="middle" font-weight="700" fill="#065f46">大比例尺 1 : 5,000</text><text x="78" y="87" text-anchor="middle" font-size="10.5" fill="#065f46">教學樓</text><text x="152" y="87" text-anchor="middle" font-size="10.5" fill="#065f46">圖書館</text><text x="118" y="132" text-anchor="middle" font-size="10.5" fill="#92400e">運動操場</text><text x="120" y="176" text-anchor="middle" font-size="11" fill="#047857">範圍小・地物詳盡</text><text x="360" y="58" text-anchor="middle" font-weight="700" fill="#1d4ed8">小比例尺 1 : 50,000</text><text x="320" y="104" text-anchor="middle" font-size="10.5" fill="#b91c1c">甲鎮</text><text x="388" y="96" text-anchor="middle" font-size="10.5" fill="#b91c1c">乙市</text><text x="360" y="176" text-anchor="middle" font-size="11" fill="#1d4ed8">範圍大（面積×100）・簡略</text><text x="240" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">分母變為 10 倍 → 涵蓋邊長 ×10，涵蓋面積 ×100</text><text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">記憶口訣：分母小＝比例尺大＝看細節；分母大＝比例尺小＝看全局</text></g></svg>'
                },
                {
                  heading: "等高線基本地形判讀（山脊、山谷、陡緩坡）",
                  content:
                    "等高線為地表高度相等之點連成的閉合曲線。等高線密集代表坡度陡峭，稀疏代表坡度平緩。等高線向低處（數值較小處）凸出為「山脊（分水嶺）」；向高處（數值較大處）凸出呈 V 字形為「山谷（集水線）」，河流常沿谷線流向低處。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>平均坡度</mtext><mo>(</mo><mo>%</mo><mo>)</mo><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>H</mi><mspace width="0.2em"/><mo>(</mo><mtext>高度差</mtext><mo>)</mo></mrow><mrow><mi>Δ</mi><mi>D</mi><mspace width="0.2em"/><mo>(</mo><mtext>水平距離</mtext><mo>)</mo></mrow></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "等高線圖判讀山脊（凸向低處）、山谷（凸向高處）與陡緩坡特徵",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等高線山脊山谷與陡緩坡判讀圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-1-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="210" height="164" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><path d="M40,180 Q125,84 210,180" fill="none" stroke="#92400e" stroke-width="1.6"/><path d="M56,184 Q125,108 194,184" fill="none" stroke="#92400e" stroke-width="1.6"/><path d="M74,188 Q125,134 176,188" fill="none" stroke="#92400e" stroke-width="1.6"/><line x1="125" y1="84" x2="125" y2="188" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/><rect x="250" y="42" width="210" height="164" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><path d="M270,84 Q355,176 440,84" fill="none" stroke="#1e40af" stroke-width="1.6"/><path d="M286,78 Q355,152 424,78" fill="none" stroke="#1e40af" stroke-width="1.6"/><path d="M304,72 Q355,126 406,72" fill="none" stroke="#1e40af" stroke-width="1.6"/><line x1="355" y1="168" x2="355" y2="76" stroke="#2563eb" stroke-width="2.2" marker-end="url(#geo-g1-1-u1-b2-arr)"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">等高線地形特徵：山脊 vs. 山谷</text><text x="125" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">山脊（分水嶺）</text><text x="48" y="128" fill="#78350f">100m</text><text x="64" y="148" fill="#78350f">200m</text><text x="80" y="168" fill="#78350f">300m</text><text x="125" y="198" text-anchor="middle" font-weight="700" fill="#dc2626">凸向低處（高→低）</text><text x="355" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">山谷（集水線）</text><text x="274" y="114" fill="#1e3a8a">100m</text><text x="290" y="138" fill="#1e3a8a">200m</text><text x="306" y="162" fill="#1e3a8a">300m</text><text x="355" y="198" text-anchor="middle" font-weight="700" fill="#1d4ed8">凸向高處（流向低處）</text><text x="240" y="238" text-anchor="middle" font-size="11.5" fill="#475569">口訣：「凸低為脊、凸高為谷」；等高線越密越陡，越疏越緩</text></g></svg>'
                }
              ],
              quickCheck:
                "看到等高線 V 字形時先標出數值大小：尖端指向數值大的方向是山谷（可畫出河流），尖端指向數值小的方向是山脊。"
            },
            standard: {
              focus: "區辨三大類地圖投影的幾何變形與適用區域，並熟練 WGS84 經緯度與臺灣 TWD97 二度分帶（TM2）座標判讀",
              keyPoints: [
                {
                  heading: "地圖投影原理與三大投影變形特性",
                  content:
                    "將球面地球展開為平面必然產生形狀、面積、距離或方位的變形，無法四者兼得。圓柱投影（如麥卡托投影）具正形與等方位特性，利於航海航空但高緯度面積嚴重誇大；圓錐投影適合中緯度東西向延伸國土；方位投影適合極區與大圓航線判讀。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>麥卡托緯線放大倍率</mtext><mo>=</mo><mi>sec</mi><mo>(</mo><mi>φ</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mrow><mi>cos</mi><mo>(</mo><mi>φ</mi><mo>)</mo></mrow></mfrac><mspace width="0.6em"/><mo>(</mo><mi>φ</mi><mo>=</mo><mtext>緯度</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "圓柱、圓錐、方位三大地圖投影面與標準線（零變形線）比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三大地圖投影幾何原理比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="140" height="170" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><circle cx="88" cy="116" r="32" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="56" y="76" width="64" height="80" fill="none" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="4 2"/><line x1="56" y1="116" x2="120" y2="116" stroke="#dc2626" stroke-width="2.2"/><rect x="170" y="42" width="140" height="170" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/><circle cx="240" cy="126" r="32" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/><polygon points="240,66 196,144 284,144" fill="none" stroke="#047857" stroke-width="1.8" stroke-dasharray="4 2"/><ellipse cx="240" cy="108" rx="26" ry="5" fill="none" stroke="#dc2626" stroke-width="2"/><rect x="322" y="42" width="140" height="170" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><circle cx="392" cy="128" r="32" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/><line x1="346" y1="96" x2="438" y2="96" stroke="#b45309" stroke-width="2.2"/><circle cx="392" cy="96" r="3.5" fill="#dc2626"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">三大幾何投影類型與標準線（紅線＝零變形）</text><text x="88" y="62" font-size="12" font-weight="700" fill="#1d4ed8">圓柱投影</text><text x="88" y="176" fill="#1e3a8a">切赤道・低緯準確</text><text x="88" y="196" font-size="10.5" fill="#dc2626">高緯面積嚴重誇大</text><text x="240" y="62" font-size="12" font-weight="700" fill="#047857">圓錐投影</text><text x="240" y="176" fill="#065f46">切中緯・東西向國土</text><text x="240" y="196" font-size="10.5" fill="#047857">適用歐美中緯區域圖</text><text x="392" y="62" font-size="12" font-weight="700" fill="#b45309">方位（平面）投影</text><text x="392" y="176" fill="#92400e">切極點・中心準確</text><text x="392" y="196" font-size="10.5" fill="#b45309">適用極區與大圓航線</text><text x="240" y="240" font-size="11" fill="#475569">原則：離切點或切線越遠，投影變形越顯著；麥卡托圖不可比較面積</text></g></svg>'
                },
                {
                  heading: "臺灣座標系統：WGS84 與 TWD97 二度分帶（TM2）",
                  content:
                    "全球定位多採 WGS84 經緯度座標（度分秒或十進位度）。臺灣本土大比例尺地形圖則採 TWD97 二度分帶橫麥卡托投影（TM2）：以東經 121° 為中央經線（澎湖為 119°），為避免出現負值，將中央經線的橫座標（E）向西平移設定為 250,000 公尺，縱座標（N）自赤道起算（公尺）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>E</mi><mo>=</mo><mn>250,000</mn><mo>+</mo><mi>Δ</mi><mi>x</mi><mspace width="0.4em"/><mo>(</mo><mtext>m</mtext><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>d</mi><mo>=</mo><msqrt><mrow><msup><mrow><mo>(</mo><msub><mi>E</mi><mn>2</mn></msub><mo>−</mo><msub><mi>E</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><msub><mi>N</mi><mn>2</mn></msub><mo>−</mo><msub><mi>N</mi><mn>1</mn></msub><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow></math>',
                  svgCaption: "臺灣 TWD97 二度分帶（TM2）中央經線 121°E 與橫縱座標（E, N）網格示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣TWD97二度分帶TM2座標系統圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-1-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="200" x2="430" y2="200" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g1-1-u1-s2-arr)"/><line x1="90" y1="210" x2="90" y2="48" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g1-1-u1-s2-arr)"/><line x1="250" y1="48" x2="250" y2="200" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/><path d="M258,72 Q284,96 276,138 Q266,174 246,184 Q226,162 228,124 Q234,88 258,72 Z" fill="#bbf7d0" stroke="#059669" stroke-width="1.8"/><circle cx="290" cy="96" r="4.5" fill="#2563eb"/><line x1="250" y1="96" x2="290" y2="96" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3 2"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">臺灣 TWD97 二度分帶（TM2）平面直角座標</text><text x="250" y="42" text-anchor="middle" font-weight="700" fill="#dc2626">中央經線 121°E（E ＝ 250,000 m）</text><text x="90" y="220" text-anchor="middle" fill="#334155">E = 0</text><text x="250" y="220" text-anchor="middle" font-weight="700" fill="#dc2626">250,000 m</text><text x="415" y="220" text-anchor="middle" fill="#334155">東距 E (m)</text><text x="48" y="64" text-anchor="middle" fill="#334155">北距 N</text><text x="52" y="196" text-anchor="middle" fill="#334155">赤道 N=0</text><text x="360" y="94" text-anchor="middle" font-weight="700" fill="#1d4ed8">點 P (290000, 2770000)</text><text x="360" y="114" text-anchor="middle" font-size="10.5" fill="#1d4ed8">位在 121°E 以東 40 km</text><text x="168" y="136" text-anchor="middle" font-size="10.5" fill="#047857">E &lt; 250,000</text><text x="168" y="154" text-anchor="middle" font-size="10.5" fill="#047857">位於 121°E 以西</text><text x="240" y="244" text-anchor="middle" font-size="11" fill="#475569">因採公尺為單位，兩點直線距離可直接用畢氏定理計算，精確免換算經緯度</text></g></svg>'
                }
              ],
              quickCheck:
                "臺灣 TM2 座標看橫座標 E：大於 250,000 在 121°E 以東，小於 250,000 在 121°E 以西；兩點距離直接相減取畢氏定理。"
            },
            advanced: {
              focus: "深度掌握地圖視域透視、地形剖面繪製，以及球面大圓航線與橫麥卡托尺度因子原理",
              keyPoints: [
                {
                  heading: "地形剖面與通視分析（凸坡 vs. 凹坡）",
                  content:
                    "由等高線判讀兩點間是否可互相看見（通視），除檢視中間有無更高山峰阻擋外，須判斷坡面凹凸：等高線「上疏下密」為凸坡，視線易被中段坡面遮擋而無法通視；等高線「上密下疏」為凹坡，視線開闊多可通視。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>通視條件：中間任意點 </mtext><mi>C</mi><mtext> 須滿足 </mtext><mfrac><mrow><msub><mi>H</mi><mi>C</mi></msub><mo>−</mo><msub><mi>H</mi><mi>A</mi></msub></mrow><msub><mi>D</mi><mrow><mi>A</mi><mi>C</mi></mrow></msub></mfrac><mo>&lt;</mo><mfrac><mrow><msub><mi>H</mi><mi>B</mi></msub><mo>−</mo><msub><mi>H</mi><mi>A</mi></msub></mrow><msub><mi>D</mi><mrow><mi>A</mi><mi>B</mi></mrow></msub></mfrac></mrow></math>',
                  svgCaption: "凸坡（上疏下密，視線受阻）與凹坡（上密下疏，視線通透）之地形剖面與通視比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凸坡與凹坡通視剖面比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="210" height="168" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/><path d="M40,188 L40,86 Q135,96 208,188 Z" fill="#fecdd3" stroke="#be123c" stroke-width="2"/><line x1="40" y1="86" x2="208" y2="188" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="5 3"/><circle cx="40" cy="86" r="4" fill="#be123c"/><circle cx="208" cy="188" r="4" fill="#be123c"/><rect x="250" y="42" width="210" height="168" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><path d="M270,188 L270,86 Q320,176 438,188 Z" fill="#a7f3d0" stroke="#047857" stroke-width="2"/><line x1="270" y1="86" x2="438" y2="188" stroke="#059669" stroke-width="1.8" stroke-dasharray="5 3"/><circle cx="270" cy="86" r="4" fill="#047857"/><circle cx="438" cy="188" r="4" fill="#047857"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">地形剖面與通視分析：凸坡 vs. 凹坡</text><text x="125" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">凸坡（等高線上疏下密）</text><text x="48" y="80" font-weight="700" fill="#be123c">A</text><text x="202" y="178" font-weight="700" fill="#be123c">B</text><text x="125" y="156" text-anchor="middle" font-weight="700" fill="#9f1239">坡面阻擋視線</text><text x="125" y="200" text-anchor="middle" font-weight="700" fill="#be123c">✗ 不可通視</text><text x="355" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">凹坡（等高線上密下疏）</text><text x="278" y="80" font-weight="700" fill="#047857">A</text><text x="432" y="178" font-weight="700" fill="#047857">B</text><text x="366" y="122" text-anchor="middle" font-weight="700" fill="#065f46">視線無阻礙</text><text x="355" y="200" text-anchor="middle" font-weight="700" fill="#047857">✓ 可以通視</text><text x="240" y="240" text-anchor="middle" font-size="11" fill="#475569">口訣：「上疏下密凸坡擋，上密下疏凹坡通」</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 球面大圓航線與 TM2 中央經線尺度因子 0.9999",
                  isExtended: true,
                  content:
                    "[超綱延伸] 地球球面上兩點最短路徑為通過地心的大圓弧（Great Circle），在麥卡托地圖上會向高緯度彎曲，而非直線（等角航線／恆向線）。此外，臺灣 TWD97 TM2 採用「割圓柱」概念，將中央經線尺度因子設為 0.9999（略微縮小 0.01%），使整個分帶寬度內的最大長度變形降到最低。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>k</mi><mn>0</mn></msub><mo>=</mo><mn>0.9999</mn><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>cos</mi><mi>θ</mi><mo>=</mo><mi>sin</mi><msub><mi>φ</mi><mn>1</mn></msub><mi>sin</mi><msub><mi>φ</mi><mn>2</mn></msub><mo>+</mo><mi>cos</mi><msub><mi>φ</mi><mn>1</mn></msub><mi>cos</mi><msub><mi>φ</mi><mn>2</mn></msub><mi>cos</mi><mo>(</mo><mi>Δ</mi><mi>λ</mi><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 麥卡托圖上的大圓航線（最短距離）與等角航線（固定方位角）對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大圓航線與等角航線對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="44" width="412" height="162" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><line x1="34" y1="88" x2="446" y2="88" stroke="#cbd5e1" stroke-width="1"/><line x1="34" y1="146" x2="446" y2="146" stroke="#cbd5e1" stroke-width="1"/><line x1="140" y1="44" x2="140" y2="206" stroke="#cbd5e1" stroke-width="1"/><line x1="240" y1="44" x2="240" y2="206" stroke="#cbd5e1" stroke-width="1"/><line x1="340" y1="44" x2="340" y2="206" stroke="#cbd5e1" stroke-width="1"/><path d="M96,154 Q240,56 384,142" fill="none" stroke="#dc2626" stroke-width="2.6"/><line x1="96" y1="154" x2="384" y2="142" stroke="#1d4ed8" stroke-width="2.2" stroke-dasharray="6 3"/><circle cx="96" cy="154" r="5" fill="#0f172a"/><circle cx="384" cy="142" r="5" fill="#0f172a"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 麥卡托圖：大圓航線 vs. 等角航線</text><text x="58" y="84" font-size="10" fill="#64748b">60°N</text><text x="58" y="142" font-size="10" fill="#64748b">30°N</text><text x="96" y="176" text-anchor="middle" font-weight="700" fill="#0f172a">臺北 (25°N)</text><text x="384" y="164" text-anchor="middle" font-weight="700" fill="#0f172a">舊金山 (37°N)</text><text x="240" y="76" text-anchor="middle" font-weight="700" fill="#dc2626">大圓航線（實地最短，經高緯阿留申附近）</text><text x="240" y="166" text-anchor="middle" font-weight="700" fill="#1d4ed8">等角航線（方位角恆定，但實地距離較長）</text><text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">北半球跨洋航機多向北彎曲貼近高緯度，實為沿球面大圓弧飛行以節省油料</text></g></svg>'
                }
              ],
              quickCheck:
                "麥卡托圖上的直線是「等角航線（方位固定）」而非最短距離；跨太平洋班機飛越阿拉斯加或堪察加附近，正是沿大圓航線飛行。"
            }
          },
          confusions: [
            {
              title: "大比例尺 vs. 小比例尺與涵蓋範圍、詳略度混淆",
              compareTable: {
                headers: ["比較項目", "大比例尺（如 1 : 5,000）", "小比例尺（如 1 : 500,000）"],
                rows: [
                  ["比值與分母", "分母小 → 分數比值較大", "分母大 → 分數比值較小"],
                  ["相同圖幅涵蓋面積", "面積較小", "面積較大（本例為 10,000 倍）"],
                  ["地物內容詳略度", "詳盡（可見建築物、巷道）", "簡略（僅見主要城鎮與幹線）"],
                  ["常見地圖用途", "都市計畫圖、校園平面圖、防災避難圖", "全國行政區圖、世界地圖、洲際航圖"]
                ]
              },
              trapAlert:
                "常錯點：看到 1 : 500,000 數字很大就誤認為「大比例尺」！切記比例尺是分數 1/M，分母越大反而比例尺越小。"
            },
            {
              title: "等高線山脊與山谷判讀陷阱",
              compareTable: {
                headers: ["地形類型", "等高線彎曲方向", "水流與地形功能"],
                rows: [
                  ["山脊（Ridge）", "由高處向低處凸出（凸低為脊）", "分水嶺，雨水向兩側分流，常見步道棱線"],
                  ["山谷（Valley）", "由低處向高處凸出（凸高為谷）", "集水線，水流匯聚成溪流，易發生土石流"],
                  ["鞍部（Saddle）", "兩山峰間相對低凹、兩山谷頂端交會處", "翻越山嶺的天然埡口，常為古道或公路通過處"]
                ]
              },
              trapAlert:
                "切勿只看等高線彎曲向上或向下就下結論！地圖未必「上高下低」，一定要先核對旁邊標註的高程數字大小再判斷凸向高處或低處。"
            }
          ],
          questions: [
            {
              id: "geo-g1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱基礎概念",
              stem: "某校防災演練需要繪製一張「校園建築物與逃生動線詳圖」，使師生能清楚辨識各棟大樓出口與集合廣場位置。下列四種比例尺中，何者最為適合？",
              options: [
                { label: "A", text: "1 : 2,500" },
                { label: "B", text: "1 : 50,000" },
                { label: "C", text: "1 : 250,000" },
                { label: "D", text: "1 : 1,000,000" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：校園逃生動線圖涵蓋實地範圍小，但要求建築物與動線細節高度清晰，應選用「大比例尺」。",
                  "步驟 2：比例尺為分數 1/M，分母越小代表比例尺越大。四選項中 1 : 2,500 分母最小，比例尺最大，最能呈現校園細節。"
                ],
                conceptBasis: "比例尺大小與涵蓋範圍、地物詳盡度的對應關係。",
                optionAnalysis: {
                  A: "正確原因：1 : 2,500 為大比例尺，圖上 1 公分代表實地 25 公尺，能清楚繪出建築輪廓與逃生路徑。",
                  B: "錯誤原因：1 : 50,000 圖上 1 公分代表 500 公尺，整個校園在圖上僅剩不到 1 公分，無法標示大樓出口。",
                  C: "錯誤原因：1 : 250,000 屬小比例尺，適合繪製縣市區域圖，校園僅能以單一圓點表示。",
                  D: "錯誤原因：1 : 1,000,000 屬極小比例尺，適合繪製全臺或大區域總圖。"
                }
              }
            },
            {
              id: "geo-g1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "等高線基礎判讀",
              stem: "在等高線地形圖上，若某一條線狀區域的等高線呈現 V 字形且尖端一致指向「海拔數值較高」的方向，則該處最可能為何種地形與水文特徵？",
              options: [
                { label: "A", text: "山脊，為兩集水區的分水嶺" },
                { label: "B", text: "山谷，為地表逕流匯聚的集水線" },
                { label: "C", text: "崖壁，為等高線重疊的垂直斷崖" },
                { label: "D", text: "盆地，為四周高而中央封閉低窪的地形" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：依「凸高為谷、凸低為脊」原則，等高線向海拔較高處凸出表示該線比兩側高度更低。",
                  "步驟 2：水流由高處向低處匯集，因此該處為山谷（集水線），常發育溪流。"
                ],
                conceptBasis: "等高線彎曲方向與山脊、山谷之地形判讀規則。",
                optionAnalysis: {
                  A: "錯誤原因：山脊（分水嶺）的等高線應凸向海拔數值「較低」的方向。",
                  B: "正確原因：等高線凸向高處代表地勢低於兩側，屬於山谷與集水線。",
                  C: "錯誤原因：崖壁（陡崖）在等高線圖上表現為多條等高線重疊或幾乎密合。",
                  D: "錯誤原因：盆地表現為閉合的同心等高線且由外向內數值遞減，並非 V 字形線狀特徵。"
                }
              }
            },
            {
              id: "geo-g1-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測比例尺面積換算",
              stem: "一張比例尺為 1 : 25,000 的經建版地形圖上，某座生態滯洪池量得圖上面積為 8 平方公分。請問該滯洪池的實際面積為多少公頃？（1 公頃 ＝ 10,000 平方公尺）",
              options: [
                { label: "A", text: "5 公頃" },
                { label: "B", text: "20 公頃" },
                { label: "C", text: "50 公頃" },
                { label: "D", text: "500 公頃" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：比例尺 1 : 25,000 表示圖上 1 cm ＝ 實地 25,000 cm ＝ 250 m。",
                  "步驟 2：圖上 1 cm² ＝ 實地 (250 m)² ＝ 62,500 m² ＝ 6.25 公頃。",
                  "步驟 3：圖上面積 8 cm² 對應實地面積 ＝ 8 × 6.25 ＝ 50 公頃。"
                ],
                conceptBasis: "比例尺面積換算（實地面積 ＝ 圖上面積 × M²）與公頃單位換算。",
                optionAnalysis: {
                  A: "錯誤原因：少算一個位數（小數點誤移一位）。",
                  B: "錯誤原因：誤以線性比例 8 × 250 ＝ 2,000 直接換算而未取平方。",
                  C: "正確原因：8 × (250 m)² ＝ 500,000 m² ＝ 50 公頃。",
                  D: "錯誤原因：公頃換算時誤除以 1,000 而非 10,000，導致結果放大 10 倍。"
                }
              }
            },
            {
              id: "geo-g1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "地圖投影素養題",
              stem: "在常見的世界麥卡托（Mercator）投影地圖上，位於北極圈附近的格陵蘭島看起來面積與整個非洲大陸相近，但實際上非洲面積約為格陵蘭的 14 倍。造成此種視覺錯覺的最主要原因為何？",
              options: [
                { label: "A", text: "麥卡托投影屬於等積投影，為維持面積而犧牲形狀" },
                { label: "B", text: "麥卡托投影屬於圓錐投影，切於北回歸線導致赤道縮小" },
                { label: "C", text: "麥卡托投影採用極點方位投影，僅在赤道地區變形最小" },
                { label: "D", text: "麥卡托投影為維持正形與等方位，緯度越高經緯線放大倍率越大" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：麥卡托投影為正形圓柱投影，將所有原本向兩極收斂的經線拉成互相平行的直線。",
                  "步驟 2：為維持局部形狀不變（正形），緯線間距須隨緯度升高以 sec(φ) 倍同步拉長，導致高緯度地區面積嚴重誇大。"
                ],
                conceptBasis: "麥卡托圓柱投影之正形特性與高緯度面積誇大變形。",
                optionAnalysis: {
                  A: "錯誤原因：麥卡托是正形（等角）投影，並非等積投影。",
                  B: "錯誤原因：麥卡托屬於圓柱投影且切於赤道，並非圓錐投影。",
                  C: "錯誤原因：麥卡托為圓柱投影而非極點方位投影。",
                  D: "正確原因：為維持正形，高緯度經線被橫向拉寬的同時緯線也被縱向拉長，造成面積以 sec²(φ) 倍數誇大。"
                }
              }
            },
            {
              id: "geo-g1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "臺灣 TM2 座標實務",
              stem: "某登山隊在臺灣本島測得甲營地的 TWD97 二度分帶（TM2）座標為（247,000, 2,670,000），乙營地為（250,000, 2,674,000）。關於甲、乙兩營地的相對位置與直線距離，下列敘述何者正確？",
              options: [
                { label: "A", text: "乙營地正好位於東經 121° 中央經線上，且甲在乙的西南方 5 公里處" },
                { label: "B", text: "甲營地距乙營地直線距離為 5 公里，甲在乙的東北方" },
                { label: "C", text: "甲營地距乙營地直線距離為 7 公里，甲在乙的西南方" },
                { label: "D", text: "甲營地距中央經線以東 3 公里，乙營地在甲的西南方 5 公里處" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：TWD97 TM2 以東經 121° 為中央經線（E ＝ 250,000 m）。乙營地 E ＝ 250,000，故正好位於 121°E 上。",
                  "步驟 2：ΔE ＝ 247,000 − 250,000 ＝ −3,000 m（甲在乙西方 3 km）；ΔN ＝ 2,670,000 − 2,674,000 ＝ −4,000 m（甲在乙南方 4 km），故甲在乙西南方。",
                  "步驟 3：直線距離 ＝ √(3² + 4²) ＝ 5 公里。"
                ],
                conceptBasis: "臺灣 TWD97 二度分帶（TM2）座標意義與平面畢氏距離計算。",
                optionAnalysis: {
                  A: "正確原因：乙 E ＝ 250,000 m 位處 121°E，甲在乙西 3 km、南 4 km，即西南方 5 km 處。",
                  B: "錯誤原因：方向相反，甲的 E、N 值皆小於乙，故甲在乙的西南方而非東北方。",
                  C: "錯誤原因：誤將東西差 3 km 與南北差 4 km 直接相加得 7 km，未使用畢氏定理。",
                  D: "錯誤原因：甲 E ＝ 247,000 < 250,000，應在中央經線以西 3 公里，且方位顛倒。"
                }
              }
            },
            {
              id: "geo-g1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "等高線坡度計算",
              stem: "在一張比例尺 1 : 25,000 的等高線地形圖上，登山步道起點海拔 300 公尺、終點海拔 450 公尺，圖上量得兩點間水平直線距離為 2 公分。則此段步道的平均坡度為多少？",
              options: [
                { label: "A", text: "15%" },
                { label: "B", text: "30%" },
                { label: "C", text: "60%" },
                { label: "D", text: "75%" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：高度差 ΔH ＝ 450 − 300 ＝ 150 公尺。",
                  "步驟 2：實地水平距離 ΔD ＝ 2 cm × 25,000 ＝ 50,000 cm ＝ 500 公尺。",
                  "步驟 3：平均坡度 ＝ (ΔH ÷ ΔD) × 100% ＝ (150 ÷ 500) × 100% ＝ 30%。"
                ],
                conceptBasis: "等高線高度差與比例尺水平距離之坡度百分比計算。",
                optionAnalysis: {
                  A: "錯誤原因：誤將圖上距離當成 4 公分（實地 1,000 公尺）計算而得 15%。",
                  B: "正確原因：150 m ÷ 500 m × 100% ＝ 30%。",
                  C: "錯誤原因：誤將圖上 2 公分當成 1 公分（250 公尺）計算而得 60%。",
                  D: "錯誤原因：直接以 150 ÷ 2 ＝ 75，完全忘記套用比例尺換算水平距離。"
                }
              }
            },
            {
              id: "geo-g1-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "通視分析與坡形判讀",
              stem: "某森林防火瞭望台設於山頂 A（海拔 800 公尺），山腳 B 處（海拔 200 公尺）為露營區。若從 A 到 B 的等高線圖呈現「靠近山頂 A 處等高線非常稀疏，靠近山腳 B 處等高線極度密集」，在不考慮林木遮蔽的前提下，A 瞭望台是否能直接看見 B 露營區？",
              options: [
                { label: "A", text: "可以，因為山頂海拔比山腳高出 600 公尺，高處必能俯瞰低處" },
                { label: "B", text: "可以，因為此坡面屬於凹坡，中段坡度較緩不會遮蔽視線" },
                { label: "C", text: "不可以，因為此坡面為凸坡，中段鼓起的坡面會阻擋 A 至 B 的直線視線" },
                { label: "D", text: "不可以，因為等高線越密集代表海拔越低，B 處位於斷層地下" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：靠近山頂（高處）等高線稀疏代表上段坡緩；靠近山腳（低處）等高線密集代表下段坡陡。",
                  "步驟 2：「上疏下密」構成向外鼓出的「凸坡」，從山頂 A 望向山腳 B 時，視線會被中下段凸出的坡肩遮擋而無法通視。"
                ],
                conceptBasis: "等高線疏密變化判別凸坡／凹坡與通視分析。",
                optionAnalysis: {
                  A: "錯誤原因：高處未必能看見低處，仍須檢視中間地形是否高於視線高度。",
                  B: "錯誤原因：上密下疏才是凹坡，本題上疏下密為凸坡。",
                  C: "正確原因：上疏下密為凸坡，中段地形高於 A、B 連線，阻擋視線致無法通視。",
                  D: "錯誤原因：等高線密集代表坡度陡峭，不代表海拔較低或位於地下。"
                }
              }
            },
            {
              id: "geo-g1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 球面大圓與投影應用",
              stem: "[超綱延伸] 從桃園國際機場（約 25°N, 121°E）直飛美國紐約甘迺迪機場（約 40°N, 74°W）的客機，在常見的麥卡托世界地圖上，其飛行軌跡往往呈現向北大幅彎曲、飛越日本東北方與北極圈附近海域的弧線。造成此航線設計的最主要地理原因為何？",
              options: [
                { label: "A", text: "避開太平洋赤道無風帶的強烈對流雷雨" },
                { label: "B", text: "因地球自轉科氏力在北半球向右偏，迫使客機必須大幅向北繞道" },
                { label: "C", text: "為了全程維持固定的羅盤方位角（等角航線）以簡化自動駕駛計算" },
                { label: "D", text: "該弧線在地球球面上實為最短路徑「大圓航線」，僅因麥卡托投影才顯得彎曲" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：地球為近似球體，球面上兩點間的最短距離為通過地心的大圓弧（大圓航線）。",
                  "步驟 2：北半球中高緯度兩點的大圓弧會向北極方向靠攏，投影到麥卡托地圖上即呈現向北凸出的弧線。"
                ],
                conceptBasis: "[超綱延伸] 球面幾何大圓航線與麥卡托投影之等角航線差異。",
                optionAnalysis: {
                  A: "錯誤原因：桃園至紐約本就在北緯 25° 以上，不會經過赤道無風帶。",
                  B: "錯誤原因：客機航線規劃主因是球面最短距離與高空噴射氣流，非科氏力迫使繞道。",
                  C: "錯誤原因：維持固定方位角的等角航線在麥卡托圖上呈直線，反而是較長的路徑。",
                  D: "正確原因：大圓航線是球面最短距離，可大幅節省航程與燃油，在麥卡托圖上呈向高緯彎曲的弧線。"
                }
              }
            }
          ]
        },
        {
          id: "g1-1-u2",
          gradeId: "g1",
          gradeLabel: "高一",
          semesterId: "g1-1",
          semesterLabel: "一上",
          bookLabel: "必修地理一",
          track: "必修",
          code: "Ch2",
          title: "地理資訊系統（GIS）與空間分析",
          subtitle: "空間與屬性資料、向量／網格模式、疊圖／環域／路徑／視域分析、遙測（RS）與全球導航衛星系統（GNSS）",
          examTags: ["學測必考", "GIS空間分析", "疊圖與環域", "向量與網格", "遙測與GNSS"],
          summary:
            "理解地理資訊系統（GIS）如何以空間資料與屬性資料建構數位地理環境，比較向量與網格資料結構的優缺點，熟練疊圖、環域、視域與路網路徑分析於選址與防災上的應用，並整合遙測（RS）與 GNSS 形成 3S 空間科技體系。",
          lessons: {
            basic: {
              focus: "區分空間資料與屬性資料、比較向量模式與網格模式的表現方式與特性",
              keyPoints: [
                {
                  heading: "GIS 資料類型：空間資料 vs. 屬性資料",
                  content:
                    "GIS 資料庫由兩大部分構成：「空間資料（Spatial Data）」記錄地物的位置與幾何形狀（點、線、面或像元座標）；「屬性資料（Attribute Data）」則以關聯式表格記錄地物的非空間特徵（如名稱、人口數、土質、海拔）。兩者透過唯一識別碼（ID）連結，實現「以圖查文」與「以文查圖」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>GIS 地理物件</mtext><mo>=</mo><mtext>空間位置 </mtext><mo>(</mo><mi>X</mi><mo>,</mo><mi>Y</mi><mo>)</mo><mo>+</mo><mtext>屬性表 </mtext><mo>{</mo><mtext>ID, 欄位…</mtext><mo>}</mo></mrow></math>',
                  svgCaption: "GIS 空間圖層（點線面）透過唯一 ID 連結屬性資料表的雙向查詢架構",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GIS空間資料與屬性資料連結架構圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-1-u2-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="22" y="46" width="186" height="156" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/><polygon points="48,140 112,126 156,158 100,184" fill="#a7f3d0" stroke="#047857" stroke-width="1.5"/><polyline points="38,94 94,112 184,84" fill="none" stroke="#2563eb" stroke-width="2.4"/><circle cx="76" cy="78" r="5" fill="#dc2626"/><circle cx="152" cy="116" r="5" fill="#dc2626"/><rect x="248" y="46" width="210" height="156" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="260" y="76" width="186" height="24" fill="#dbeafe" stroke="#93c5fd"/><rect x="260" y="100" width="186" height="26" fill="#ffffff" stroke="#cbd5e1"/><rect x="260" y="126" width="186" height="26" fill="#f8fafc" stroke="#cbd5e1"/><rect x="260" y="152" width="186" height="26" fill="#ffffff" stroke="#cbd5e1"/><line x1="212" y1="124" x2="244" y2="124" stroke="#0f766e" stroke-width="2" marker-end="url(#geo-g1-1-u2-b1-arr)"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">GIS 核心架構：空間資料 ⇄ 屬性資料</text><text x="115" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">空間資料（幾何位置）</text><text x="96" y="81" font-size="10.5" fill="#b91c1c">P01 站點</text><text x="138" y="96" font-size="10.5" fill="#1d4ed8">L01 道路</text><text x="104" y="160" text-anchor="middle" font-size="10.5" fill="#065f46">A01 公園</text><text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">屬性資料表（欄位紀錄）</text><text x="282" y="92" text-anchor="middle" font-weight="700" fill="#1e3a8a">ID</text><text x="340" y="92" text-anchor="middle" font-weight="700" fill="#1e3a8a">名稱</text><text x="408" y="92" text-anchor="middle" font-weight="700" fill="#1e3a8a">數值屬性</text><text x="282" y="117" text-anchor="middle" fill="#b91c1c">P01</text><text x="340" y="117" text-anchor="middle" fill="#334155">捷運站</text><text x="408" y="117" text-anchor="middle" fill="#334155">日運量 2萬</text><text x="282" y="143" text-anchor="middle" fill="#1d4ed8">L01</text><text x="340" y="143" text-anchor="middle" fill="#334155">忠孝路</text><text x="408" y="143" text-anchor="middle" fill="#334155">寬 30 m</text><text x="282" y="169" text-anchor="middle" fill="#047857">A01</text><text x="340" y="169" text-anchor="middle" fill="#334155">大安公園</text><text x="408" y="169" text-anchor="middle" fill="#334155">面積 26 ha</text><text x="240" y="236" text-anchor="middle" font-size="11" fill="#475569">透過唯一 ID 連結空間位置與屬性欄位，可同時進行條件篩選與空間運算</text></g></svg>'
                },
                {
                  heading: "向量模式（Vector）vs. 網格模式（Raster）",
                  content:
                    "向量模式以精確的 (x, y) 座標記錄點、線、面，邊界清晰、檔案較小且適合路網分析與地籍管理；網格模式將地表切割為規則正方形像元（Pixel），每格記錄單一數值，適合表現高程、降雨量、衛星影像等連續變化現象，但放大易有鋸齒且檔案隨解析度提高呈平方倍增長。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>單格網格面積</mtext><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>總像元數</mtext><mo>=</mo><mfrac><mtext>總實地面積</mtext><msup><mi>r</mi><mn>2</mn></msup></mfrac></mrow></math>',
                  svgCaption: "相同河流與林地於向量模式（精確邊界）與網格模式（規則像元）之表現差異",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="向量模式與網格模式比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="46" width="194" height="150" rx="8" fill="#ffffff" stroke="#059669" stroke-width="1.6"/><polygon points="56,120 120,96 154,140 94,168" fill="#bbf7d0" stroke="#047857" stroke-width="1.8"/><path d="M40,86 Q116,122 204,76" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="172" cy="156" r="5" fill="#dc2626"/><rect x="260" y="46" width="194" height="150" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><g stroke="#cbd5e1" stroke-width="0.8"><rect x="278" y="72" width="26" height="22" fill="#93c5fd"/><rect x="304" y="72" width="26" height="22" fill="#f8fafc"/><rect x="330" y="72" width="26" height="22" fill="#f8fafc"/><rect x="356" y="72" width="26" height="22" fill="#f8fafc"/><rect x="382" y="72" width="26" height="22" fill="#93c5fd"/><rect x="408" y="72" width="26" height="22" fill="#93c5fd"/><rect x="278" y="94" width="26" height="22" fill="#f8fafc"/><rect x="304" y="94" width="26" height="22" fill="#93c5fd"/><rect x="330" y="94" width="26" height="22" fill="#93c5fd"/><rect x="356" y="94" width="26" height="22" fill="#93c5fd"/><rect x="382" y="94" width="26" height="22" fill="#f8fafc"/><rect x="408" y="94" width="26" height="22" fill="#f8fafc"/><rect x="278" y="116" width="26" height="22" fill="#f8fafc"/><rect x="304" y="116" width="26" height="22" fill="#bbf7d0"/><rect x="330" y="116" width="26" height="22" fill="#bbf7d0"/><rect x="356" y="116" width="26" height="22" fill="#bbf7d0"/><rect x="382" y="116" width="26" height="22" fill="#f8fafc"/><rect x="408" y="116" width="26" height="22" fill="#f8fafc"/><rect x="278" y="138" width="26" height="22" fill="#f8fafc"/><rect x="304" y="138" width="26" height="22" fill="#bbf7d0"/><rect x="330" y="138" width="26" height="22" fill="#bbf7d0"/><rect x="356" y="138" width="26" height="22" fill="#f8fafc"/><rect x="382" y="138" width="26" height="22" fill="#fecaca"/><rect x="408" y="138" width="26" height="22" fill="#f8fafc"/></g><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">空間資料儲存模式：向量 vs. 網格</text><text x="123" y="64" font-size="12" font-weight="700" fill="#065f46">向量模式（Vector）</text><text x="123" y="188" font-size="10.5" fill="#047857">點線面座標精確・適合路網與地籍</text><text x="357" y="64" font-size="12" font-weight="700" fill="#1d4ed8">網格模式（Raster）</text><text x="357" y="188" font-size="10.5" fill="#1d4ed8">像元矩陣運算快・適合高程與遙測</text><text x="240" y="236" font-size="11" fill="#475569">解析度越高（像元邊長 r 越小），地物越精細，但網格數量以 1/r² 倍增加</text></g></svg>'
                }
              ],
              quickCheck:
                "土地所有權界線、捷運路網用「向量」；數值高程（DEM）、氣溫分布、衛星航照用「網格」。"
            },
            standard: {
              focus: "熟練四大核心空間分析（疊圖、環域、視域、路徑分析）的運作邏輯與選址防災實務應用",
              keyPoints: [
                {
                  heading: "環域分析（Buffer）與疊圖分析（Overlay）",
                  content:
                    "「環域分析」是在點、線或面周圍劃設固定半徑距離的影響範圍（如河川兩岸 50 公尺行水區、捷運站周圍 500 公尺商圈）。「疊圖分析」則是將多個同座標圖層疊合，透過布林邏輯（交集 AND、聯集 OR、差集 NOT）或加權給分，篩選出符合多項條件的最佳區位。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>S</mi><mo>=</mo><mo>∑</mo><msub><mi>w</mi><mi>i</mi></msub><mo>·</mo><msub><mi>x</mi><mi>i</mi></msub><mspace width="0.8em"/><mo>(</mo><mtext>多圖層加權疊圖總分</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "先以環域劃設影響圈，再疊合多圖層交集篩選最佳設廠／避難區位示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GIS環域分析與疊圖分析示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="22" y="44" width="204" height="164" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/><circle cx="82" cy="118" r="34" fill="#fde68a" fill-opacity="0.65" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4 2"/><circle cx="82" cy="118" r="4" fill="#b45309"/><line x1="142" y1="86" x2="196" y2="164" stroke="#93c5fd" stroke-width="26" stroke-linecap="round"/><line x1="142" y1="86" x2="196" y2="164" stroke="#2563eb" stroke-width="2.5"/><rect x="254" y="44" width="204" height="164" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><circle cx="328" cy="126" r="42" fill="#93c5fd" fill-opacity="0.55" stroke="#2563eb" stroke-width="1.6"/><circle cx="384" cy="126" r="42" fill="#86efac" fill-opacity="0.55" stroke="#059669" stroke-width="1.6"/><path d="M356,94 A42,42 0 0,1 356,158 A42,42 0 0,1 356,94 Z" fill="#0f766e" fill-opacity="0.55"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">空間分析雙核心：環域分析 vs. 疊圖分析</text><text x="124" y="64" font-size="12" font-weight="700" fill="#b45309">環域分析（Buffer）</text><text x="82" y="168" font-size="10.5" fill="#92400e">點環域（500m商圈）</text><text x="178" y="192" font-size="10.5" fill="#1d4ed8">線環域（噪音帶）</text><text x="356" y="64" font-size="12" font-weight="700" fill="#065f46">疊圖分析（Overlay）</text><text x="304" y="128" font-size="10.5" fill="#1e3a8a">圖層 A</text><text x="408" y="128" font-size="10.5" fill="#065f46">圖層 B</text><text x="356" y="192" font-weight="700" fill="#0f766e">交集 A ∩ B ＝ 最佳候選區</text><text x="240" y="238" font-size="11" fill="#475569">實務常先做環域（如離斷層&gt;200m、近幹道&lt;1km），再疊圖求交集</text></g></svg>'
                },
                {
                  heading: "路徑分析（Network）與視域分析（Viewshed）",
                  content:
                    "「路徑分析」建構於具拓撲連線與成本屬性（距離、速限、單行道、壅塞時間）的向量路網上，用以計算最短時間或最低成本路徑（如救護車派遣與物流配送）。「視域分析」則利用數值地形模型（DTM）推算觀測點的可視與死角範圍，應用於基地台、瞭望台或雷達站選址。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>最小路徑成本</mtext><mo>=</mo><mi>min</mi><mo>∑</mo><mfrac><msub><mi>L</mi><mi>k</mi></msub><msub><mi>v</mi><mi>k</mi></msub></mfrac><mspace width="0.6em"/><mo>(</mo><mtext>路段長 ÷ 速限</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "向量路網最短時間路徑分析與數值地形視域可見／死角分析對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="路徑分析與視域分析對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="22" y="44" width="204" height="164" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><line x1="56" y1="92" x2="188" y2="92" stroke="#94a3b8" stroke-width="2"/><line x1="56" y1="92" x2="110" y2="158" stroke="#dc2626" stroke-width="3"/><line x1="110" y1="158" x2="188" y2="158" stroke="#dc2626" stroke-width="3"/><line x1="188" y1="92" x2="188" y2="158" stroke="#94a3b8" stroke-width="2"/><circle cx="56" cy="92" r="5" fill="#1d4ed8"/><circle cx="110" cy="158" r="4" fill="#dc2626"/><circle cx="188" cy="158" r="5" fill="#059669"/><rect x="254" y="44" width="204" height="164" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><polygon points="274,184 302,112 346,154 388,124 438,184" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/><line x1="302" y1="106" x2="346" y2="154" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="3 2"/><line x1="302" y1="106" x2="432" y2="142" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="388,124 438,184 402,184" fill="#fecaca" fill-opacity="0.7"/><circle cx="302" cy="106" r="4.5" fill="#1d4ed8"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">進階空間分析：路徑分析 vs. 視域分析</text><text x="124" y="64" font-size="12" font-weight="700" fill="#1d4ed8">路徑分析（向量路網）</text><text x="122" y="84" font-size="10.5" fill="#64748b">壅塞 15 分</text><text x="72" y="138" font-size="10.5" fill="#dc2626">4 分</text><text x="150" y="176" font-size="10.5" fill="#dc2626">5 分（最快）</text><text x="56" y="112" font-size="10.5" font-weight="700" fill="#1d4ed8">起點</text><text x="196" y="146" font-size="10.5" font-weight="700" fill="#059669">終點</text><text x="356" y="64" font-size="12" font-weight="700" fill="#15803d">視域分析（DTM 地形）</text><text x="302" y="94" font-size="10.5" font-weight="700" fill="#1d4ed8">基地台</text><text x="344" y="176" font-size="10.5" fill="#15803d">可視區</text><text x="424" y="176" font-size="10.5" fill="#dc2626">死角</text><text x="240" y="238" font-size="11" fill="#475569">路徑分析須依賴具方向與成本的向量路網；視域分析須依賴數值高程（DTM）</text></g></svg>'
                }
              ],
              quickCheck:
                "考題問「哪裡訊號收不到／景觀台看得到哪裡」選視域分析；問「救護車如何最快到達」選路徑分析；問「距離學校 300 公尺內」選環域分析。"
            },
            advanced: {
              focus: "整合 3S（GIS、RS、GNSS）空間科技運作機制，掌握衛星定位三角測距與遙測光譜 NDVI 判讀",
              keyPoints: [
                {
                  heading: "3S 整合：GNSS 定位原理與衛星遙測（RS）",
                  content:
                    "全球導航衛星系統（GNSS，如美國 GPS、歐洲 Galileo）藉由接收器量測訊號傳播時間差計算與衛星距離；至少需同時接收 4 顆衛星訊號，方可聯立解出三維座標（經度、緯度、高程）與接收器時鐘誤差。遙測（RS）則利用衛星或無人機感測器捕捉地表電磁波反射，進行大範圍動態環境監測。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>d</mi><mi>i</mi></msub><mo>=</mo><mi>c</mi><mo>·</mo><mo>(</mo><mi>Δ</mi><msub><mi>t</mi><mi>i</mi></msub><mo>−</mo><msub><mi>δ</mi><mi>t</mi></msub><mo>)</mo><mspace width="0.8em"/><mo>(</mo><mtext>4 未知數：</mtext><mi>x</mi><mo>,</mo><mi>y</mi><mo>,</mo><mi>z</mi><mo>,</mo><msub><mi>δ</mi><mi>t</mi></msub><mo>)</mo></mrow></math>',
                  svgCaption: "GNSS 透過至少 4 顆衛星訊號交會定位與 3S 系統資料流整合圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GNSS四顆衛星定位原理與3S整合圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M40,206 Q240,162 440,206" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><circle cx="240" cy="184" r="5.5" fill="#dc2626"/><rect x="64" y="54" width="28" height="14" rx="3" fill="#2563eb"/><rect x="172" y="44" width="28" height="14" rx="3" fill="#2563eb"/><rect x="280" y="44" width="28" height="14" rx="3" fill="#2563eb"/><rect x="388" y="54" width="28" height="14" rx="3" fill="#2563eb"/><line x1="78" y1="68" x2="236" y2="180" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="186" y1="58" x2="238" y2="179" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="294" y1="58" x2="242" y2="179" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="402" y1="68" x2="244" y2="180" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="4 3"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">GNSS 衛星定位原理（至少需 4 顆衛星）</text><text x="78" y="86" font-size="10.5" fill="#1d4ed8">衛星 1</text><text x="186" y="76" font-size="10.5" fill="#1d4ed8">衛星 2</text><text x="294" y="76" font-size="10.5" fill="#1d4ed8">衛星 3</text><text x="402" y="86" font-size="10.5" fill="#1d4ed8">衛星 4</text><text x="240" y="154" font-weight="700" fill="#0f766e">3 顆定 (x, y, z) ＋ 第 4 顆校正時間誤差 δt</text><text x="240" y="206" font-weight="700" fill="#b91c1c">地面接收器 (經度、緯度、高程)</text><text x="240" y="238" font-size="11" fill="#475569">3S 分工：GNSS 負責精準定位、RS 負責大範圍影像擷取、GIS 負責整合分析</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 多光譜遙測與常態化差異植生指標（NDVI）",
                  isExtended: true,
                  content:
                    "[超綱延伸] 健康綠色植物的葉綠素強烈吸收「紅光（Red）」進行光合作用，同時葉肉海綿組織強烈反射「近紅外光（NIR）」。常態化差異植生指標 NDVI ＝ (NIR − Red) / (NIR + Red)，數值介於 −1 到 +1：健康密林趨近 +0.6~+0.9，裸土約 0~0.2，水體則為負值，廣泛應用於森林砍伐、旱災與農作物長勢監測。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>NDVI</mtext><mo>=</mo><mfrac><mrow><mtext>NIR</mtext><mo>−</mo><mtext>Red</mtext></mrow><mrow><mtext>NIR</mtext><mo>+</mo><mtext>Red</mtext></mrow></mfrac><mspace width="0.8em"/><mo>(</mo><mo>−</mo><mn>1</mn><mo>≤</mo><mtext>NDVI</mtext><mo>≤</mo><mo>+</mo><mn>1</mn><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 健康植被、枯萎／裸土與水體在紅光（Red）與近紅外光（NIR）之反射差異與 NDVI 區間",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多光譜遙測NDVI植生指標示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="28" y="48" width="128" height="148" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><rect x="52" y="138" width="28" height="34" fill="#ef4444"/><rect x="104" y="84" width="28" height="88" fill="#059669"/><rect x="176" y="48" width="128" height="148" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/><rect x="200" y="114" width="28" height="58" fill="#ef4444"/><rect x="252" y="106" width="28" height="66" fill="#059669"/><rect x="324" y="48" width="128" height="148" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="348" y="134" width="28" height="38" fill="#ef4444"/><rect x="400" y="156" width="28" height="16" fill="#059669"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 遙測光譜反射與 NDVI 植生指標</text><text x="92" y="68" font-weight="700" fill="#065f46">健康茂密森林</text><text x="66" y="188" font-size="10" fill="#b91c1c">Red低</text><text x="118" y="188" font-size="10" fill="#047857">NIR高</text><text x="92" y="214" font-weight="700" fill="#059669">NDVI ≈ +0.75</text><text x="240" y="68" font-weight="700" fill="#b45309">裸土／枯萎農地</text><text x="214" y="188" font-size="10" fill="#b91c1c">Red中</text><text x="266" y="188" font-size="10" fill="#047857">NIR中</text><text x="240" y="214" font-weight="700" fill="#b45309">NDVI ≈ +0.08</text><text x="388" y="68" font-weight="700" fill="#1d4ed8">深水體／水域</text><text x="362" y="188" font-size="10" fill="#b91c1c">Red略高</text><text x="414" y="188" font-size="10" fill="#047857">NIR極低</text><text x="388" y="214" font-weight="700" fill="#1d4ed8">NDVI &lt; 0</text><text x="240" y="242" font-size="11" fill="#475569">健康植物吸紅光、反射近紅外光 → NIR 遠大於 Red → NDVI 數值高</text></g></svg>'
                }
              ],
              quickCheck:
                "GNSS 至少要 4 顆衛星（3 顆定三維位置 + 1 顆修時鐘誤差）；遙測監測森林崩塌或農損看 NDVI 驟降區域。"
            }
          },
          confusions: [
            {
              title: "向量模式 vs. 網格模式適用情境混淆",
              compareTable: {
                headers: ["比較維度", "向量模式（Vector）", "網格模式（Raster）"],
                rows: [
                  ["資料結構", "點、線、面座標與拓撲關聯", "規則正方形網格（像元）矩陣"],
                  ["邊界精確度", "高（放大不失真、無鋸齒）", "受像元解析度限制（放大呈鋸齒）"],
                  ["適合分析類型", "路網路徑分析、地籍面積、行政界線", "高程坡度、視域分析、連續氣溫與遙測影像"],
                  ["空間運算效率", "多圖層複雜疊圖運算較耗時", "對應格位直接加減乘除，疊圖運算極快"]
                ]
              },
              trapAlert:
                "出題常問「救護車最短路徑」或「土地重劃地籍界線」→ 必選向量；問「全臺降雨量分布」或「衛星崩塌地判釋」→ 必選網格！"
            },
            {
              title: "環域分析 vs. 疊圖分析 vs. 視域分析混用",
              compareTable: {
                headers: ["空間分析方法", "核心運算邏輯", "典型考題關鍵字"],
                rows: [
                  ["環域分析（Buffer）", "以點／線／面往外擴張指定距離", "「方圓 500 公尺內」、「河川兩岸 100 公尺」"],
                  ["疊圖分析（Overlay）", "整合多張不同主題圖層做交集或加權", "「同時滿足坡度小、近幹道、非保護區」"],
                  ["視域分析（Viewshed）", "結合 DTM 高程判斷視線是否被地形阻擋", "「訊號死角」、「瞭望台可視範圍」、「景觀衝擊」"]
                ]
              },
              trapAlert:
                "多條件選址題通常先對各單一圖層做「環域」，最後合併篩選的那一步才是「疊圖分析」，審題要看清問的是哪一個步驟！"
            }
          ],
          questions: [
            {
              id: "geo-g1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "GIS 基礎架構",
              stem: "某市政府建置「公立托育中心查詢地圖」，使用者在網頁地圖上點擊某一個托育中心圓點後，畫面立刻彈出該中心的「核定收托人數、師生比與候補人數」。上述彈出的資訊屬於 GIS 中的哪一種資料？",
              options: [
                { label: "A", text: "空間資料中的向量點資料" },
                { label: "B", text: "空間資料中的網格像元資料" },
                { label: "C", text: "屬性資料" },
                { label: "D", text: "拓撲座標資料" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：地圖上的圓點座標屬於「空間資料（向量點）」。",
                  "步驟 2：核定收托人數、師生比、候補人數等描述地物特徵的文字與數值紀錄，屬於「屬性資料」。"
                ],
                conceptBasis: "GIS 空間資料與屬性資料的區分。",
                optionAnalysis: {
                  A: "錯誤原因：圓點本身的經緯度位置才屬於向量點空間資料。",
                  B: "錯誤原因：網格像元資料用於連續分布的空間格子，非文字表格欄位。",
                  C: "正確原因：描述地物特徵的數量、名稱與狀態欄位皆屬屬性資料。",
                  D: "錯誤原因：拓撲關係描述空間相鄰與連通性，並非收托人數等表格資訊。"
                }
              }
            },
            {
              id: "geo-g1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "向量與網格模式",
              stem: "氣象局欲製作「颱風侵襲期間臺灣全島連續累積雨量空間分布圖」，並即時與數值高程模型進行逐格運算以評估致災風險。下列哪一種 GIS 資料儲存模式最為適合？",
              options: [
                { label: "A", text: "向量點模式" },
                { label: "B", text: "向量線模式" },
                { label: "C", text: "向量面模式" },
                { label: "D", text: "網格模式" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：降雨量與高程皆屬於空間上連續漸變的現象，且需進行大面積逐格數值運算。",
                  "步驟 2：網格模式（Raster）將空間切分為規則像元，最適合儲存連續變量與快速網格運算。"
                ],
                conceptBasis: "網格模式適合表現連續分布現象與進行空間數值疊算。",
                optionAnalysis: {
                  A: "錯誤原因：向量點僅能紀錄離散測站位置，無法完整呈現連續面狀雨量場。",
                  B: "錯誤原因：向量線適合道路、河川等線狀地物。",
                  C: "錯誤原因：向量面適合明確界線的行政區或地籍，不適合連續漸變的氣象場逐格運算。",
                  D: "正確原因：網格模式最適合連續地理現象（雨量、高程）與快速矩陣運算。"
                }
              }
            },
            {
              id: "geo-g1-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "空間分析整合應用",
              stem: "某連鎖生鮮超市欲在市區展店，規劃選址條件為：① 距離捷運出口 300 公尺以內；② 位於商業區或住宅區；③ 不得位於土壤液化高潛勢區。若使用 GIS 找出符合全部條件的區域，最主要須依序運用哪兩項空間分析功能？",
              options: [
                { label: "A", text: "先進行環域分析，再進行疊圖分析" },
                { label: "B", text: "先進行視域分析，再進行路徑分析" },
                { label: "C", text: "先進行地形剖面分析，再進行環域分析" },
                { label: "D", text: "先進行路徑分析，再進行視域分析" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：條件①「距離捷運出口 300 公尺以內」需對捷運出口點圖層執行「環域分析（Buffer）」。",
                  "步驟 2：將環域結果與土地使用分區圖層（條件②）、土壤液化圖層（條件③）進行布林交集與差集，屬於「疊圖分析（Overlay）」。"
                ],
                conceptBasis: "環域分析與多圖層疊圖分析於商業選址的複合應用。",
                optionAnalysis: {
                  A: "正確原因：先以環域劃出 300 公尺圈，再疊合分區與液化圖層篩選。",
                  B: "錯誤原因：視域分析用於判斷視線遮蔽，與捷運距離或液化分區無關。",
                  C: "錯誤原因：選址條件未涉及山坡地高程剖面。",
                  D: "錯誤原因：未涉及路網最短時間規劃或地形通視。"
                }
              }
            },
            {
              id: "geo-g1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "網格解析度計算",
              stem: "某區域面積為 4 平方公里，原先使用空間解析度（像元邊長）為 20 公尺的數值高程網格資料。若為了精細評估山坡地土石流潛勢，將解析度提升為 10 公尺，則該區域的網格總數將變為原來的幾倍？",
              options: [
                { label: "A", text: "2 倍" },
                { label: "B", text: "4 倍" },
                { label: "C", text: "8 倍" },
                { label: "D", text: "16 倍" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：原單格面積 ＝ 20 m × 20 m ＝ 400 m²；新單格面積 ＝ 10 m × 10 m ＝ 100 m²。",
                  "步驟 2：像元邊長縮小為 1/2，單格面積變為 1/4，故相同區域內的總網格數變為原來的 4 倍。"
                ],
                conceptBasis: "網格資料空間解析度（像元邊長）與像元總數的平方反比關係。",
                optionAnalysis: {
                  A: "錯誤原因：僅考慮單一維度邊長減半，忽略網格為二維平面（長與寬同時減半）。",
                  B: "正確原因：(20/10)² ＝ 4 倍。",
                  C: "錯誤原因：誤將平方算成立方。",
                  D: "錯誤原因：對應邊長縮小為 1/4（解析度 5 公尺）時才是 16 倍。"
                }
              }
            },
            {
              id: "geo-g1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "視域與路徑分析",
              stem: "國家公園管理處計畫在山區步道沿線增設行動通訊基地台，希望用最少的基地台數量，讓最多段登山步道都能接收到無地形遮蔽的直線無線電訊號。管理處應優先使用哪一項 GIS 空間分析？",
              options: [
                { label: "A", text: "路徑分析" },
                { label: "B", text: "地勢起伏度分析" },
                { label: "C", text: "視域分析" },
                { label: "D", text: "環域分析" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：無線電直線訊號會受山嶺地形阻擋產生訊號死角，必須結合數值地形模型（DTM）計算觀測點的可視範圍。",
                  "步驟 2：此即「視域分析（Viewshed Analysis）」的核心應用。"
                ],
                conceptBasis: "視域分析於基地台、瞭望台選址與訊號死角評估之應用。",
                optionAnalysis: {
                  A: "錯誤原因：路徑分析用於道路最短距離／時間規劃，無法計算山嶺訊號遮蔽。",
                  B: "錯誤原因：地勢起伏度僅反映區域高低落差，無法判斷特定點對步道的通視與否。",
                  C: "正確原因：視域分析能精確標示基地台在立體地形下的覆蓋區與死角。",
                  D: "錯誤原因：單純環域僅畫固定半徑圓圈，忽略山脈阻擋訊號的地形效應。"
                }
              }
            },
            {
              id: "geo-g1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "3S 科技整合",
              stem: "強震過後，救災中心運用無人機空拍山區崩塌影像，結合地面搜救隊手持定位器回傳的受困者經緯度，並套疊既有的聚落與道路圖層評估救援路線。上述作業流程依序整合了哪些空間資訊技術？",
              options: [
                { label: "A", text: "遙測（RS）→ 全球導航衛星系統（GNSS）→ 地理資訊系統（GIS）" },
                { label: "B", text: "地理資訊系統（GIS）→ 遙測（RS）→ 全球導航衛星系統（GNSS）" },
                { label: "C", text: "全球導航衛星系統（GNSS）→ 地理資訊系統（GIS）→ 遙測（RS）" },
                { label: "D", text: "遙測（RS）→ 地理資訊系統（GIS）→ 全球導航衛星系統（GNSS）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：無人機空拍大範圍地表影像屬於「遙測（RS）」。",
                  "步驟 2：手持定位器回傳受困者經緯度屬於「全球導航衛星系統（GNSS）」。",
                  "步驟 3：套疊聚落與道路圖層分析救援路線屬於「地理資訊系統（GIS）」。"
                ],
                conceptBasis: "3S（RS、GNSS、GIS）空間資訊科技的功能分工與防救災整合。",
                optionAnalysis: {
                  A: "正確原因：依序完全對應空拍遙測（RS）、衛星定位（GNSS）與圖層套疊分析（GIS）。",
                  B: "錯誤原因：順序顛倒，空拍影像應為 RS 而非 GIS。",
                  C: "錯誤原因：順序錯誤，無人機空拍為 RS 非 GNSS。",
                  D: "錯誤原因：定位回傳為 GNSS，最後的圖層套疊評估路線才是 GIS。"
                }
              }
            },
            {
              id: "geo-g1-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "GNSS 衛星定位原理",
              stem: "使用智慧型手機在戶外進行 GNSS 定位時，為何至少必須同時接收到「4 顆」而非「3 顆」衛星的訊號，才能算出精確的三維空間位置（經度、緯度、高程）？",
              options: [
                { label: "A", text: "因為其中 1 顆衛星專門用來傳送當地最新的高解析度電子地圖" },
                { label: "B", text: "因為手機內建時鐘與衛星原子鐘存在微小時差，須第 4 顆衛星聯立消除時間誤差" },
                { label: "C", text: "因為地球是橢球體而非正球體，多出來的 1 顆衛星用來測量地球扁率" },
                { label: "D", text: "因為北半球與南半球各需要 2 顆衛星才能完成經緯度換算" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：三維空間定位有 x, y, z 三個位置未知數，但手持接收器無昂貴原子鐘，與衛星間存在未知時鐘偏移 δt。",
                  "步驟 2：共有 4 個未知數（x, y, z, δt），故至少須接收 4 顆衛星的距離方程式聯立求解。"
                ],
                conceptBasis: "GNSS 衛星訊號測距原理與四元聯立消除時鐘誤差機制。",
                optionAnalysis: {
                  A: "錯誤原因：GNSS 衛星僅廣播星曆與時間碼，不傳送電子地圖。",
                  B: "正確原因：光速極快，百萬分之一秒的時鐘誤差就會導致約 300 公尺定位偏差，須第 4 顆衛星解出 δt。",
                  C: "錯誤原因：地球參考橢球體參數（如 WGS84）已內建於接收器演算法中，無須由第 4 顆衛星即時量測。",
                  D: "錯誤原因：衛星分布依軌道幾何決定，並非按南北半球各兩顆配置。"
                }
              }
            },
            {
              id: "geo-g1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 多光譜遙測 NDVI 判讀",
              stem: "[超綱延伸] 研究團隊比對莫拉克風災前後臺灣南部山區的福衛二號多光譜衛星影像，計算常態化差異植生指標 NDVI ＝ (NIR − Red) / (NIR + Red)。若某處山坡在災前 NDVI ＝ +0.78，災後驟降至 +0.06，則該處地表最可能發生了何種變化？",
              options: [
                { label: "A", text: "森林植被茂密生長，葉綠素濃度大幅提升" },
                { label: "B", text: "坡地完全淹沒形成深度超過 20 公尺的堰塞湖水體" },
                { label: "C", text: "農地由稻田改種高大闊葉林" },
                { label: "D", text: "原有茂密林地發生大規模崩塌，轉為裸露土石地" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：NDVI ＋0.78 代表紅光被葉綠素強烈吸收、近紅外光強烈反射，為健康茂密森林。",
                  "步驟 2：災後驟降至 ＋0.06（接近 0 的微正值），代表植被消失、地表轉為紅光與近紅外光反射率相近的裸露土石（崩塌地）。"
                ],
                conceptBasis: "[超綱延伸] 多光譜遙測 NDVI 數值區間與地表覆蓋變遷判釋。",
                optionAnalysis: {
                  A: "錯誤原因：植被更茂密會使 NDVI 更趨近 +1，而非驟降。",
                  B: "錯誤原因：深水體強烈吸收近紅外光（NIR 趨近 0），NDVI 通常呈現負值。",
                  C: "錯誤原因：改種闊葉林仍具高植生覆蓋，NDVI 應維持高正值。",
                  D: "正確原因：森林崩塌裸露土石後，NIR 反射大降、Red 反射上升，NDVI 由高正值跌至接近 0。"
                }
              }
            }
          ]
        },
        {
          id: "g1-1-u3",
          gradeId: "g1",
          gradeLabel: "高一",
          semesterId: "g1-1",
          semesterLabel: "一上",
          bookLabel: "必修地理一",
          track: "必修",
          code: "Ch3",
          title: "內外營力與地形演育",
          subtitle: "板塊構造與臺灣造山、火山與斷層褶曲、河流／海岸／風成／溶蝕（喀斯特）／冰河地形系統",
          examTags: ["學測必考", "板塊構造", "河流與海岸地形", "喀斯特與冰河", "臺灣地形演育"],
          summary:
            "掌握地球內營力（板塊運動、造山、火山、斷層）塑形與外營力（風化、侵蝕、搬運、堆積）雕琢地表的動態平衡，系統辨識河流、海岸、乾燥風成、石灰岩溶蝕與冰河五大外營力地形特徵及臺灣典型地景案例。",
          lessons: {
            basic: {
              focus: "理解內外營力對地貌的塑造方向，以及板塊三大邊界類型與臺灣所處構造環境",
              keyPoints: [
                {
                  heading: "板塊邊界類型與臺灣蓬萊造山運動",
                  content:
                    "地球岩石圈分裂為數個板塊，依相對運動分為三類邊界：① 張裂型（中洋脊、東非裂谷）；② 聚合型（隱沒帶形成海溝與島弧、陸陸碰撞形成褶皺山脈）；③ 錯動型（轉形斷層如聖安德烈斯斷層）。臺灣位於歐亞板塊與菲律賓海板塊聚合碰撞帶，地殼急劇抬升造就高山與頻繁地震。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>地表高度淨變化</mtext><mo>=</mo><mtext>內營力抬升速率</mtext><mo>−</mo><mtext>外營力侵蝕速率</mtext></mrow></math>',
                  svgCaption: "歐亞板塊與菲律賓海板塊在臺灣周邊之聚合碰撞與雙向隱沒剖面示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣板塊聚合碰撞剖面示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-1-u3-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="138" width="440" height="72" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/><path d="M20,138 L184,138 L224,96 L272,116 L300,138 L460,138" fill="#bbf7d0" stroke="#047857" stroke-width="2"/><path d="M20,138 L210,138 L256,196 L20,196 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><path d="M292,138 L460,138 L460,178 L272,178 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/><line x1="74" y1="168" x2="152" y2="168" stroke="#dc2626" stroke-width="2.4" marker-end="url(#geo-g1-1-u3-b1-arr)"/><line x1="406" y1="158" x2="328" y2="158" stroke="#dc2626" stroke-width="2.4" marker-end="url(#geo-g1-1-u3-b1-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">臺灣板塊聚合碰撞與造山作用（西→東剖面）</text><text x="224" y="78" font-weight="700" fill="#065f46">中央山脈</text><text x="292" y="102" font-weight="700" fill="#047857">海岸山脈</text><text x="116" y="156" font-weight="700" fill="#334155">歐亞板塊</text><text x="378" y="130" font-weight="700" fill="#1d4ed8">菲律賓海板塊（8 cm/年）</text><text x="262" y="206" font-size="10.5" fill="#991b1b">花東縱谷＝板塊縫合線</text><text x="240" y="240" font-size="11" fill="#475569">內營力使地表崎嶇抬升，外營力（風化、侵蝕、堆積）則趨向削高填低</text></g></svg>'
                },
                {
                  heading: "河流上、中、下游營力與典型地形",
                  content:
                    "河流作用受流速與坡降控制：上游坡陡流急，以下切侵蝕為主，形成 V 形峽谷、瀑布與壺穴；中游出山谷處坡度驟減、搬運力下降，形成扇狀的「沖積扇」；下游坡緩流慢，以側蝕與堆積為主，形成曲流（凹岸侵蝕、凸岸堆積）、牛軛湖、沖積平原與河口三角洲。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>河流比降</mtext><mo>=</mo><mfrac><mrow><mi>Δ</mi><mi>H</mi></mrow><mi>L</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>曲流：凹岸侵蝕（水深坡陡）、凸岸堆積（沙洲）</mtext></mrow></math>',
                  svgCaption: "河流縱剖面由上游 V 形谷、中游沖積扇至下游曲流與三角洲之地形演育",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="河流上中下游地形演育示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M24,68 L110,136 Q220,174 416,184 L456,184 L456,208 L24,208 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><path d="M40,80 L114,138 Q224,175 420,185" fill="none" stroke="#2563eb" stroke-width="3"/><polygon points="116,138 176,158 158,172 110,148" fill="#fde68a" stroke="#d97706" stroke-width="1.3"/><path d="M412,184 L456,184 L456,208 L412,208 Z" fill="#93c5fd" fill-opacity="0.7"/><polygon points="390,184 426,184 414,196" fill="#fcd34d" stroke="#b45309" stroke-width="1.2"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">河流上、中、下游營力與代表地形</text><text x="72" y="58" font-weight="700" fill="#1e3a8a">上游：下蝕為主</text><text x="72" y="114" font-size="10.5" fill="#065f46">V 形谷・瀑布</text><text x="190" y="128" font-weight="700" fill="#b45309">中游：出谷堆積</text><text x="190" y="146" font-size="10.5" fill="#92400e">沖積扇（扇頂粗、扇端細）</text><text x="310" y="156" font-weight="700" fill="#1d4ed8">下游：側蝕與堆積</text><text x="310" y="174" font-size="10.5" fill="#1e40af">曲流・牛軛湖・氾濫平原</text><text x="424" y="166" font-weight="700" fill="#b45309">河口三角洲</text><text x="240" y="238" font-size="11" fill="#475569">堆積物粒徑由上游往下游逐漸變細；河階則是「下切回春」所形成</text></g></svg>'
                }
              ],
              quickCheck:
                "沖積扇在「出山口」（扇頂礫石粗、易滲漏；扇端細砂、湧泉多）；三角洲在「河口入海處」；曲流牢記「凹岸侵蝕建港口、凸岸堆積成沙洲」。"
            },
            standard: {
              focus: "區辨海岸、乾燥風成、石灰岩溶蝕（喀斯特）與冰河四大外營力地形特徵及成因",
              keyPoints: [
                {
                  heading: "海岸地形：岩岸侵蝕 vs. 沙岸堆積（臺灣東西岸對比）",
                  content:
                    "波浪向岬角輻合產生強烈侵蝕，形成海蝕崖、海蝕平台、海蝕洞、海蝕門與海蝕柱（如臺灣北海岸、東海岸）；波浪在海灣輻散能量減弱，配合沿岸流搬運泥沙堆積，形成沙灘、沙嘴、沙洲與潟湖（如臺灣西南部的七股潟湖與外傘頂洲）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>長期海岸演育趨勢：岬角受蝕後退、海灣泥沙淤積 → 海岸線趨於平直</mtext></mrow></math>',
                  svgCaption: "岩岸海蝕系列（海蝕洞→海蝕門→海蝕柱）與沙岸堆積（沙洲、潟湖）對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="岩岸海蝕與沙岸堆積地形對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="212" height="162" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="20" y="154" width="212" height="52" fill="#93c5fd" fill-opacity="0.65"/><polygon points="28,166 28,84 108,84 114,154 148,154 152,108 170,108 174,154 202,154 206,120 218,120 220,166" fill="#d6d3d1" stroke="#57534e" stroke-width="1.6"/><path d="M124,154 Q134,124 146,154" fill="#93c5fd" stroke="#57534e" stroke-width="1.4"/><rect x="248" y="44" width="212" height="162" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/><path d="M256,76 L256,198 L334,198 Q318,136 346,76 Z" fill="#bbf7d0" stroke="#047857" stroke-width="1.5"/><path d="M334,198 Q318,136 346,76 L452,76 L452,198 Z" fill="#bfdbfe" fill-opacity="0.7"/><path d="M388,88 Q404,136 382,188" fill="none" stroke="#f59e0b" stroke-width="10" stroke-linecap="round"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">海岸地形：海蝕系列（岩岸）vs. 海積系列（沙岸）</text><text x="126" y="64" font-size="12" font-weight="700" fill="#1d4ed8">岩岸海蝕地形</text><text x="68" y="106" font-weight="700" fill="#44403c">海蝕崖</text><text x="136" y="100" fill="#1e3a8a">海蝕門</text><text x="206" y="106" fill="#1e3a8a">海蝕柱</text><text x="126" y="188" font-weight="700" fill="#1e40af">海蝕平台（波蝕棚）</text><text x="354" y="64" font-size="12" font-weight="700" fill="#b45309">沙岸海積地形</text><text x="292" y="142" font-weight="700" fill="#065f46">陸地</text><text x="356" y="142" font-weight="700" fill="#1d4ed8">潟湖</text><text x="418" y="142" font-weight="700" fill="#b45309">離岸沙洲</text><text x="240" y="238" font-size="11" fill="#475569">臺灣北部／東部多岩岸海蝕；西南部多沙洲潟湖（如臺南七股）</text></g></svg>'
                },
                {
                  heading: "風成、喀斯特（溶蝕）與冰河三大特殊地形",
                  content:
                    "① 乾燥風成地形：風蝕形成風稜石、蕈狀岩與礫漠；風積形成新月丘（迎風坡緩、背風坡陡，兩翼指向下風處）與黃土高原。② 喀斯特（溶蝕）地形：含二氧化碳雨水溶蝕石灰岩，形成滲穴、錐丘、峰林與鐘乳石洞。③ 冰河地形：冰蝕形成冰斗、角峰、U 形谷與峽灣；冰積形成混雜無分選的冰磧丘與外洗平原。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mtext>CaCO</mtext><mn>3</mn></msub><mo>+</mo><msub><mtext>H</mtext><mn>2</mn></msub><mtext>O</mtext><mo>+</mo><msub><mtext>CO</mtext><mn>2</mn></msub><mo>⇌</mo><mtext>Ca</mtext><msub><mrow><mo>(</mo><msub><mtext>HCO</mtext><mn>3</mn></msub><mo>)</mo></mrow><mn>2</mn></msub></mrow></math>',
                  svgCaption: "新月丘風向判讀、石灰岩溶蝕（喀斯特）與冰河 U 形谷三大外營力地形比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="風成溶蝕與冰河三大地形示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-1-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#b45309"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="44" width="140" height="162" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/><path d="M36,158 Q96,104 120,126 L138,158 Z" fill="#fcd34d" stroke="#b45309" stroke-width="1.6"/><line x1="34" y1="98" x2="78" y2="98" stroke="#b45309" stroke-width="2" marker-end="url(#geo-g1-1-u3-s2-arr)"/><rect x="170" y="44" width="140" height="162" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><path d="M180,154 L196,112 L212,144 L232,102 L252,148 L272,118 L296,154 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="1.6"/><ellipse cx="240" cy="176" rx="28" ry="12" fill="#e2e8f0" stroke="#475569" stroke-width="1.4"/><rect x="322" y="44" width="140" height="162" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><path d="M334,94 L354,158 Q392,178 430,158 L450,94" fill="none" stroke="#1d4ed8" stroke-width="2.4"/><path d="M354,158 Q392,178 430,158 L430,168 L354,168 Z" fill="#93c5fd"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">風成、喀斯特（溶蝕）與冰河代表地形</text><text x="88" y="64" font-size="12" font-weight="700" fill="#b45309">風成：新月丘</text><text x="58" y="90" font-weight="700" fill="#b45309">風向</text><text x="88" y="182" fill="#92400e">迎風坡緩・背風坡陡</text><text x="240" y="64" font-size="12" font-weight="700" fill="#15803d">喀斯特：峰林洞穴</text><text x="240" y="179" font-size="10" fill="#334155">伏流・鐘乳石</text><text x="240" y="200" fill="#15803d">高溫多雨溶蝕旺盛</text><text x="392" y="64" font-size="12" font-weight="700" fill="#1d4ed8">冰河：U 形谷</text><text x="392" y="132" font-weight="700" fill="#1e3a8a">冰蝕寬底陡壁</text><text x="392" y="196" fill="#1d4ed8">冰磧物無分選性</text><text x="240" y="238" font-size="11" fill="#475569">分選性（淘選度）：風積＞水積＞冰積（冰磧物大小混雜、無層理）</text></g></svg>'
                }
              ],
              quickCheck:
                "考題看到「堆積層大小礫石混雜、無分選、帶擦痕」→ 必為冰河冰磧物；「海平面上升淹沒 U 形谷」→ 峽灣（挪威、紐西蘭南島）。"
            },
            advanced: {
              focus: "辨析正斷層／逆斷層應力環境、河流回春與河階成因，以及地殼均衡補償（Airy 模型）機制",
              keyPoints: [
                {
                  heading: "斷層應力機制與河流回春（河階地形）",
                  content:
                    "地殼受張力拉扯時，上盤相對下滑形成「正斷層」（見於裂谷）；受擠壓力作用時，上盤相對推升形成「逆斷層」（見於臺灣西部麓山帶與車籠埔斷層）。當陸地間歇性抬升或海平面下降（基準面下降），河流發生「回春作用」重新下切，原河床或氾濫平原高懸於新河谷兩側形成階梯狀「河階」（如桃園大溪河階）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>侵蝕基準面下降（或地殼抬升）</mtext><mo>⇒</mo><mtext>河流下切回春</mtext><mo>⇒</mo><mtext>成對／不成對河階</mtext></mrow></math>',
                  svgCaption: "地殼間歇性抬升導致河流下切回春，形成多級階梯狀河階剖面示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="河流回春與多級河階形成剖面圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-1-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M24,84 L106,84 L126,126 L184,126 L204,174 L276,174 L296,126 L354,126 L374,84 L456,84 L456,208 L24,208 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/><rect x="214" y="164" width="52" height="10" fill="#3b82f6"/><line x1="240" y1="108" x2="240" y2="152" stroke="#dc2626" stroke-width="2.2" marker-end="url(#geo-g1-1-u3-a1-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">河流回春作用與多級河階（如大漢溪大溪河階）</text><text x="66" y="74" font-weight="700" fill="#92400e">高位河階（最老）</text><text x="414" y="74" font-weight="700" fill="#92400e">高位河階（最老）</text><text x="155" y="116" font-weight="700" fill="#b45309">低位河階（較新）</text><text x="325" y="116" font-weight="700" fill="#b45309">低位河階（較新）</text><text x="240" y="96" font-weight="700" fill="#dc2626">地殼抬升 → 持續下切</text><text x="240" y="196" font-weight="700" fill="#1d4ed8">現生河床（最新）</text><text x="240" y="238" font-size="11" fill="#475569">河階高度越高代表形成年代越早；階面平坦且高於洪水線，常為聚落與農田分布區</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 地殼均衡補償（Airy 模型）與山根深度",
                  isExtended: true,
                  content:
                    "[超綱延伸] 依據艾里（Airy）地殼均衡理論，密度較低的大陸地殼（ρc ≈ 2.7 g/cm³）如冰山般漂浮在密度較高的上部地函（ρm ≈ 3.3 g/cm³）之上。高山地表每高出海平面高度 h，下方必須有更深厚的「山根」深度 r 深入地函以維持靜水壓力平衡；當外營力侵蝕削去山頭質量時，地殼會隨之發生均衡回彈抬升。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>r</mi><mo>=</mo><mfrac><msub><mi>ρ</mi><mi>c</mi></msub><mrow><msub><mi>ρ</mi><mi>m</mi></msub><mo>−</mo><msub><mi>ρ</mi><mi>c</mi></msub></mrow></mfrac><mo>·</mo><mi>h</mi><mspace width="0.8em"/><mo>(</mo><mtext>典型值約 </mtext><mn>4.5</mn><mspace width="0.2em"/><mi>h</mi><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 艾里（Airy）地殼均衡模型：高山地表高度 h 與深部山根 r 之浮力平衡",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地殼均衡補償艾里模型山根示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="138" width="432" height="74" fill="#fee2e2" stroke="#f87171" stroke-width="1"/><path d="M24,96 L154,96 L240,56 L326,96 L456,96 L456,138 L326,138 L240,196 L154,138 L24,138 Z" fill="#cbd5e1" stroke="#475569" stroke-width="1.8"/><line x1="24" y1="96" x2="456" y2="96" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="5 3"/><line x1="24" y1="138" x2="456" y2="138" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="240" y1="56" x2="240" y2="96" stroke="#059669" stroke-width="2"/><line x1="240" y1="138" x2="240" y2="196" stroke="#dc2626" stroke-width="2"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 艾里（Airy）地殼均衡與山根深度</text><text x="86" y="88" font-size="10.5" fill="#1d4ed8">基準地殼頂面</text><text x="268" y="82" font-weight="700" fill="#047857">山高 h</text><text x="90" y="122" font-weight="700" fill="#334155">大陸地殼 ρc ≈ 2.7</text><text x="386" y="176" font-weight="700" fill="#b91c1c">地函 ρm ≈ 3.3</text><text x="278" y="172" font-weight="700" fill="#dc2626">山根深度 r</text><text x="240" y="238" font-size="11" fill="#475569">r ＝ [ρc / (ρm − ρc)] × h；外營力侵蝕山峰時，山根浮力會驅動地殼持續均衡回彈</text></g></svg>'
                }
              ],
              quickCheck:
                "臺灣板塊受擠壓，所以 921 車籠埔斷層為「逆斷層」；河階是「越高的階面形成越早」，因河流不斷向下切。"
            }
          },
          confusions: [
            {
              title: "沖積扇 vs. 三角洲地形位置與沉積特徵比較",
              compareTable: {
                headers: ["比較項目", "沖積扇（Alluvial Fan）", "三角洲（Delta）"],
                rows: [
                  ["發育位置", "河流流出山谷進入平原的「出山口」", "河流注入海洋或湖泊的「河口」"],
                  ["沉積物粒徑", "由扇頂（粗礫石）向扇端（細砂泥）漸細", "整體顆粒細緻（多為細砂與黏土）"],
                  ["水文與土地利用", "扇頂下滲強多旱作；扇端有湧泉帶多水田聚落", "地勢低平肥沃、河道分歧，多水田與港口都市"]
                ]
              },
              trapAlert:
                "兩者形狀皆似扇形，但「沖積扇在山麓出谷處、扇端有湧泉」、「三角洲在入海口」，切勿混為一談！"
            },
            {
              title: "河流 V 形谷 vs. 冰河 U 形谷 vs. 峽灣辨析",
              compareTable: {
                headers: ["地形名稱", "主要營力", "剖面特徵與典型分布"],
                rows: [
                  ["V 形谷（峽谷）", "河流強烈下切侵蝕", "谷底狹窄呈 V 字形，如花蓮太魯閣立霧溪峽谷"],
                  ["U 形谷（冰蝕谷）", "山岳冰河刨蝕谷底與谷壁", "谷底寬平、兩壁陡直，如優勝美地、阿爾卑斯山區"],
                  ["峽灣（Fjord）", "冰河消融後海水入侵 U 形谷", "岸壁陡峭、水深優良港灣，如挪威、紐西蘭南島、智利南部"]
                ]
              },
              trapAlert:
                "峽灣是「冰河侵蝕（U 形谷）＋ 冰期後海平面上升淹沒」兩階段共同作用的結果，不是單純的海蝕地形！"
            }
          ],
          questions: [
            {
              id: "geo-g1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "板塊與臺灣構造",
              stem: "臺灣位於環太平洋地震帶上，高山林立且地震頻繁。造成臺灣本島劇烈隆起（蓬萊造山運動）的兩個主要板塊及其邊界類型分別為何？",
              options: [
                { label: "A", text: "歐亞板塊與太平洋板塊；張裂型邊界" },
                { label: "B", text: "歐亞板塊與菲律賓海板塊；聚合型邊界" },
                { label: "C", text: "菲律賓海板塊與印澳板塊；錯動型邊界" },
                { label: "D", text: "歐亞板塊與北美板塊；張裂型邊界" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：臺灣直接位於歐亞板塊與菲律賓海板塊的交界碰撞帶（花東縱谷為縫合線）。",
                  "步驟 2：菲律賓海板塊以每年約 8 公分速率向西北擠壓歐亞板塊，屬聚合型板塊邊界。"
                ],
                conceptBasis: "臺灣板塊構造環境與聚合碰撞造山運動。",
                optionAnalysis: {
                  A: "錯誤原因：直接撞擊臺灣的是菲律賓海板塊，且屬聚合而非張裂邊界。",
                  B: "正確原因：歐亞板塊與菲律賓海板塊聚合碰撞造就臺灣造山運動。",
                  C: "錯誤原因：印澳板塊位於南半球至喜馬拉雅一帶，非臺灣邊界。",
                  D: "錯誤原因：北美板塊未直接與臺灣接壤。"
                }
              }
            },
            {
              id: "geo-g1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "河流地形基礎",
              stem: "在河流下游平緩地區常見蜿蜒曲折的「曲流」，若要評估河岸聚落的防洪安全與興建深水碼頭的位置，關於曲流凹岸與凸岸的敘述，下列何者正確？",
              options: [
                { label: "A", text: "凹岸流速快、以侵蝕為主，水深較深" },
                { label: "B", text: "凹岸流速慢、以堆積為主，易形成河岸沙洲" },
                { label: "C", text: "凸岸流速快、以侵蝕為主，河岸易崩塌後退" },
                { label: "D", text: "凹岸與凸岸流速相同，兩側皆以向下侵蝕為主" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：水流經彎道受慣性離心力影響，主流偏向外側（凹岸），故凹岸流速快、侵蝕強、水深較深。",
                  "步驟 2：內側（凸岸）流速緩慢，泥沙堆積形成沙洲。"
                ],
                conceptBasis: "曲流凹岸侵蝕、凸岸堆積的流體力學與地形特徵。",
                optionAnalysis: {
                  A: "正確原因：凹岸受離心主流沖刷，侵蝕強且水深，適合設碼頭但須防河岸掏空。",
                  B: "錯誤原因：堆積形成沙洲的是凸岸而非凹岸。",
                  C: "錯誤原因：凸岸流速慢以堆積為主，較不易崩塌。",
                  D: "錯誤原因：下游坡緩以側蝕與堆積為主，且兩岸流速差異顯著。"
                }
              }
            },
            {
              id: "geo-g1-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "臺灣海岸地形對比",
              stem: "臺灣西南部（如雲林至臺南沿海）分布著外傘頂洲、七股潟湖與廣大鹽田魚塭；而東部（如花蓮清水斷崖）則呈現高聳陡壁直逼太平洋的景觀。造成兩地海岸景觀截然不同的最主要原因為何？",
              options: [
                { label: "A", text: "西南部為冰河侵蝕峽灣海岸，東部為珊瑚礁隆起海岸" },
                { label: "B", text: "西南部屬泥沙供給豐沛的堆積沙岸，東部鄰近板塊碰撞帶且山脈逼海屬斷層岩岸" },
                { label: "C", text: "西南部海流完全靜止無侵蝕，東部則完全無河流輸入泥沙" },
                { label: "D", text: "西南部地殼不斷劇烈沉降，東部則位於張裂型中洋脊上" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：臺灣西部河川較長且流經沖積平原，挾帶大量泥沙入海，受沿岸流與波浪堆積形成沙洲與潟湖。",
                  "步驟 2：東部緊鄰板塊聚合碰撞帶，地殼急劇隆起、山脈直逼海岸且陸棚極窄，形成險峻斷層岩岸。"
                ],
                conceptBasis: "臺灣東西海岸地質構造、泥沙供給與岩岸／沙岸地形差異。",
                optionAnalysis: {
                  A: "錯誤原因：臺灣低緯平地無冰河峽灣，珊瑚礁海岸主要見於恆春半島與離島。",
                  B: "正確原因：準確指出西南部堆積沙岸與東部構造斷層岩岸的成因。",
                  C: "錯誤原因：西南部仍有沿岸流搬運泥沙（甚至面臨漂沙失衡海岸退縮），東部亦有立霧溪等河川入海。",
                  D: "錯誤原因：臺灣東部屬聚合碰撞帶，並非張裂型中洋脊。"
                }
              }
            },
            {
              id: "geo-g1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "風成地形判讀",
              stem: "探險隊在乾燥沙漠中觀察到成群「新月丘（Barchan）」，測量發現所有沙丘的「西南側坡面較緩、東北側坡面較陡，且新月兩翼尖端一致指向東北方」。據此推斷，該沙漠的盛行風向為何？",
              options: [
                { label: "A", text: "東北風" },
                { label: "B", text: "西北風" },
                { label: "C", text: "西南風" },
                { label: "D", text: "東南風" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：新月丘迎風面受風推擠爬升，坡度較緩；背風面沙粒達休止角滑落，坡度較陡，且兩翼順風延伸指向下風處。",
                  "步驟 2：本題西南側坡緩（迎風）、東北側坡陡且兩翼指向東北（下風），代表風由西南吹向東北，即「西南風」。"
                ],
                conceptBasis: "新月丘迎風緩坡、背風陡坡與兩翼指向下風處的風向判讀規則。",
                optionAnalysis: {
                  A: "錯誤原因：東北風會使東北坡緩、兩翼指向西南，與題意相反。",
                  B: "錯誤原因：與題目西南—東北軸線不符。",
                  C: "正確原因：西南為迎風緩坡，東北為背風陡坡與兩翼指向，故盛行西南風。",
                  D: "錯誤原因：與題目軸線方向不符。"
                }
              }
            },
            {
              id: "geo-g1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "喀斯特地形素養",
              stem: "中國廣西桂林、雲貴高原與斯洛維尼亞喀斯特高原皆以奇峰林立、地下伏流、滲穴（天坑）與鐘乳石洞聞名。下列哪一組自然條件最有利於此類地形的旺盛發育？",
              options: [
                { label: "A", text: "花崗岩廣布 ＋ 乾燥少雨 ＋ 日溫差大" },
                { label: "B", text: "玄武岩柱狀節理 ＋ 終年冰封 ＋ 強風吹蝕" },
                { label: "C", text: "頁岩層理發達 ＋ 沿海強浪 ＋ 地殼沉降" },
                { label: "D", text: "厚層透水石灰岩 ＋ 高溫多雨 ＋ 地下水溶蝕活躍" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：喀斯特（溶蝕）地形的岩石基礎為碳酸鈣為主的石灰岩（或白雲岩）。",
                  "步驟 2：高溫多雨且植被提供充足有機酸與 CO₂ 時，碳酸溶蝕反應（CaCO₃ + H₂O + CO₂ → Ca(HCO₃)₂）最為劇烈。"
                ],
                conceptBasis: "喀斯特（石灰岩溶蝕）地形的岩性與氣候條件。",
                optionAnalysis: {
                  A: "錯誤原因：花崗岩抗溶蝕強，乾燥少雨環境以物理風化與風成作用為主。",
                  B: "錯誤原因：玄武岩為火山岩，終年冰封環境發育冰河與凍融地形。",
                  C: "錯誤原因：頁岩不透水且不易溶蝕，無法形成滲穴與鐘乳石洞。",
                  D: "正確原因：石灰岩配合高溫多雨環境，溶蝕作用最盛，發育典型喀斯特地形。"
                }
              }
            },
            {
              id: "geo-g1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "冰河沉積與分選性",
              stem: "地質學家在北歐平原某處挖開表土剖面，發現沉積層內「巨礫、鵝卵石與極細黏土毫無規律地混雜在一起，既無水平層理，部分礫石表面還帶有平行擦痕」。該沉積層最可能由下列何種營力堆積而成？",
              options: [
                { label: "A", text: "強風搬運堆積（風積）" },
                { label: "B", text: "沿岸波浪篩選堆積（海積）" },
                { label: "C", text: "河流下游平緩堆積（水積）" },
                { label: "D", text: "冰河搬運堆積（冰積）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：風力與水流依流速篩選顆粒大小，堆積物皆具良好分選性與層理。",
                  "步驟 2：冰河為固體冰塊搬運，冰融時所有大小岩屑原地傾倒堆積，呈現「無分選性、無層理、帶冰川擦痕」的冰磧物特徵。"
                ],
                conceptBasis: "風積、水積、冰積物之分選性（淘選度）差異與冰磧特徵。",
                optionAnalysis: {
                  A: "錯誤原因：風積物（如黃土、沙丘）分選性最好，顆粒極為均勻細小。",
                  B: "錯誤原因：海灘波浪反覆淘洗，顆粒分選極佳且磨圓度高。",
                  C: "錯誤原因：河流堆積具良好分選性與交錯層理，顆粒多呈圓滑狀。",
                  D: "正確原因：大小混雜、無層理且具擦痕為冰河冰磧物（Till）的典型證據。"
                }
              }
            },
            {
              id: "geo-g1-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "河階地形與地殼抬升",
              stem: "桃園大溪沿大漢溪兩岸呈現多級階梯狀的「河階」地景，當地聚落與茶園多分布於平坦階面上。關於此類多級河階形成過程的推論，下列何者最正確？",
              options: [
                { label: "A", text: "地殼發生多次間歇性抬升，引發河流反覆下切回春，且位置越高的河階形成年代越早" },
                { label: "B", text: "地殼持續沉降導致河流不斷淤積墊高，且位置越高的河階形成年代越晚" },
                { label: "C", text: "冰河多次進退刨蝕河谷兩壁所留下的冰蝕階梯" },
                { label: "D", text: "河川下游因海平面大幅上升，海水倒灌沖刷出的海蝕平台" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：河流原在平坦谷地堆積形成氾濫平原；地殼抬升（或侵蝕基準面下降）使河流落差加大，重新下切（回春作用）。",
                  "步驟 2：舊河床被遺留在高處成為河階，重複此循環即成多級河階，因此越高的河階年代越老、越靠近現生河床的越年輕。"
                ],
                conceptBasis: "地殼間歇抬升、侵蝕基準面變動與河流回春形成多級河階的演育順序。",
                optionAnalysis: {
                  A: "正確原因：準確說明間歇抬升→下切回春機制，以及高位階面年代較老的時序。",
                  B: "錯誤原因：地殼沉降會造成堆積埋藏而非下切河階，且新舊順序顛倒。",
                  C: "錯誤原因：大漢溪大溪段海拔低，臺灣低海拔地區未受冰河覆蓋。",
                  D: "錯誤原因：海平面上升會使基準面升高、河流改以堆積為主，不會下切形成河階。"
                }
              }
            },
            {
              id: "geo-g1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 地殼均衡補償計算",
              stem: "[超綱延伸] 依據艾里（Airy）地殼均衡模型，假設大陸地殼密度 ρc ＝ 2.7 g/cm³，上部地函密度 ρm ＝ 3.3 g/cm³。若某古老造山帶因長期外營力侵蝕，平均山脈高度被削平了 1 公里，在完全達成地殼均衡回彈後，其深部「山根」厚度會減少多少公里？",
              options: [
                { label: "A", text: "1.0 公里" },
                { label: "B", text: "2.7 公里" },
                { label: "C", text: "4.5 公里" },
                { label: "D", text: "5.5 公里" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：依艾里地殼均衡公式，山高 h 與山根深度 r 的比例為 r / h ＝ ρc / (ρm − ρc)。",
                  "步驟 2：代入 ρc ＝ 2.7、ρm ＝ 3.3，得 r / h ＝ 2.7 / (3.3 − 2.7) ＝ 2.7 / 0.6 ＝ 4.5。",
                  "步驟 3：地表平均高度淨降 1 公里時，對應減少的山根深度 ＝ 4.5 × 1 ＝ 4.5 公里。"
                ],
                conceptBasis: "[超綱延伸] 艾里（Airy）地殼均衡浮力平衡公式與山脈剝蝕回彈。",
                optionAnalysis: {
                  A: "錯誤原因：誤以為地表降 1 公里山根就減 1 公里，忽略地殼與地函密度差極小造成的高倍率浮力效應。",
                  B: "錯誤原因：僅取大陸地殼密度數值 2.7，未除以密度差 (ρm − ρc)。",
                  C: "正確原因：2.7 ÷ (3.3 − 2.7) × 1 ＝ 4.5 公里。",
                  D: "錯誤原因：5.5 公里是「總地殼縮減量（山高 1 km ＋ 山根 4.5 km）」，題目問的是山根減少量。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "g1-2",
      semesterLabel: "一下",
      bookTitle: "必修地理（第一冊・下）",
      units: [
        {
          id: "g1-2-u1",
          gradeId: "g1",
          gradeLabel: "高一",
          semesterId: "g1-2",
          semesterLabel: "一下",
          bookLabel: "必修地理一",
          track: "必修",
          code: "Ch4",
          title: "氣候系統與臺灣／全球氣候分類",
          subtitle: "氣溫與降水因子、行星風系、季風與鋒面、聖嬰與反聖嬰現象、柯本氣候分類與氣候圖判讀",
          examTags: ["學測必考", "柯本氣候分類", "季風與地形雨", "聖嬰現象", "氣候圖判讀"],
          summary:
            "理解影響氣溫與降水的地理因子（緯度、高度、海陸分布、洋流、地形），掌握全球行星風系與東亞季風環流、臺灣梅雨鋒面與颱風降水特徵、聖嬰／反聖嬰對太平洋兩岸的氣候衝擊，並熟練柯本（Köppen）氣候代號與雙軸氣候圖判讀。",
          lessons: {
            basic: {
              focus: "掌握氣溫垂直遞減與降水三大成因（對流雨、地形雨、鋒面雨），以及全球行星風系架構",
              keyPoints: [
                {
                  heading: "氣溫垂直遞減與地形雨（迎風坡 vs. 背風坡焚風）",
                  content:
                    "對流層氣溫隨海拔升高平均每 100 公尺下降 0.6°C（環境直減率）。潮濕氣流遇山脈被迫抬升，冷卻凝結在「迎風坡」降下豐沛地形雨（如東北季風下的宜蘭、基隆）；翻越山頂後水氣耗盡，氣流沿「背風坡」下沉乾絕熱增溫（約 1.0°C / 100m），形成高溫乾燥的焚風（如臺東、大武）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>T</mi><mo>(</mo><mi>h</mi><mo>)</mo><mo>=</mo><msub><mi>T</mi><mn>0</mn></msub><mo>−</mo><mn>0.6</mn><mo>×</mo><mfrac><mi>h</mi><mn>100</mn></mfrac><mspace width="0.8em"/><mo>(</mo><mtext>環境直減率 0.6°C/100m</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "潮濕氣流爬升迎風坡冷卻降雨，翻山後於背風坡下沉增溫形成乾燥焚風示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="地形雨與背風坡焚風形成示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-2-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="geo-g1-2-u1-b1-hot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="80,206 240,86 400,206" fill="#bbf7d0" stroke="#047857" stroke-width="2"/><path d="M24,206 L80,206" stroke="#2563eb" stroke-width="3"/><path d="M400,206 L456,206" stroke="#b45309" stroke-width="2"/><ellipse cx="148" cy="96" rx="38" ry="18" fill="#93c5fd" stroke="#2563eb" stroke-width="1.4"/><line x1="130" y1="116" x2="122" y2="144" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="148" y1="116" x2="140" y2="144" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="166" y1="116" x2="158" y2="144" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M44,184 Q102,156 176,108" fill="none" stroke="#2563eb" stroke-width="2.4" marker-end="url(#geo-g1-2-u1-b1-arr)"/><path d="M266,98 Q336,136 392,184" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#geo-g1-2-u1-b1-hot)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">迎風坡地形雨與背風坡焚風（雨影區）</text><text x="148" y="66" font-weight="700" fill="#1d4ed8">濕絕熱冷卻凝結降雨</text><text x="90" y="138" font-weight="700" fill="#1e3a8a">迎風坡濕潤</text><text x="240" y="76" font-weight="700" fill="#065f46">山頂冷乾</text><text x="372" y="114" font-weight="700" fill="#dc2626">乾絕熱下沉增溫</text><text x="382" y="134" font-size="10.5" fill="#b91c1c">約 1.0°C / 100m</text><text x="394" y="198" font-weight="700" fill="#b45309">背風坡（焚風）</text><text x="240" y="238" font-size="11" fill="#475569">氣流翻山後於同高度下，背風坡氣溫顯著高於迎風坡且相對濕度極低</text></g></svg>'
                },
                {
                  heading: "全球行星風系與氣壓帶季節移動",
                  content:
                    "受太陽輻射緯度差異與地球自轉科氏力影響，地表由赤道向兩極依序形成：赤道低壓帶（ITCZ，對流雨豐沛）、副熱帶高壓帶（約 30°N/S，下沉氣流乾燥多沙漠）、副極地低壓帶（約 60°N/S，溫帶氣旋鋒面雨）與極地高壓帶。其間盛行信風、西風與極地東風，且風帶隨太陽直射點在夏半年向北、冬半年向南移動。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>0° 低壓(多雨) → 30° 高壓(乾燥) → 60° 低壓(多雨) → 90° 高壓(乾冷)</mtext></mrow></math>',
                  svgCaption: "北半球三胞環流（哈德里、費雷爾、極地胞）、主要氣壓帶與盛行風帶分布",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球行星風系與氣壓帶分布示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="28" y="46" width="424" height="40" fill="#dbeafe" stroke="#93c5fd"/><rect x="28" y="86" width="424" height="44" fill="#dcfce7" stroke="#86efac"/><rect x="28" y="130" width="424" height="44" fill="#fef3c7" stroke="#fcd34d"/><rect x="28" y="174" width="424" height="40" fill="#fee2e2" stroke="#fca5a5"/><g class="svg-anno" font-size="10.5"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">北半球行星風系與氣壓帶（低壓多雨／高壓乾燥）</text><text x="38" y="70" font-weight="700" fill="#1e3a8a">60°N–90°N</text><text x="248" y="70" text-anchor="middle" font-weight="700" fill="#1d4ed8">極地東風帶（極地高壓→副極地低壓）</text><text x="442" y="70" text-anchor="end" fill="#1e3a8a">冷乾</text><text x="38" y="112" font-weight="700" fill="#065f46">30°N–60°N</text><text x="248" y="112" text-anchor="middle" font-weight="700" fill="#047857">盛行西風帶（副熱帶高壓→副極地低壓）</text><text x="442" y="112" text-anchor="end" fill="#047857">溫帶多雨</text><text x="38" y="156" font-weight="700" fill="#92400e">0°–30°N</text><text x="248" y="156" text-anchor="middle" font-weight="700" fill="#b45309">東北信風帶（副熱帶高壓→赤道低壓）</text><text x="442" y="156" text-anchor="end" fill="#b45309">30°多沙漠</text><text x="38" y="198" font-weight="700" fill="#991b1b">赤道 0°</text><text x="248" y="198" text-anchor="middle" font-weight="700" fill="#dc2626">間熱帶輻合區 ITCZ（上升對流旺盛）</text><text x="442" y="198" text-anchor="end" fill="#dc2626">終年多雨</text><text x="240" y="238" text-anchor="middle" font-size="10.5" fill="#475569">氣壓與風帶隨太陽直射點季節性南北移動 → 造就地中海型與熱帶莽原的乾濕交替</text></g></svg>'
                }
              ],
              quickCheck:
                "30°N/S 副熱帶高壓下沉氣流造就撒哈拉、澳洲中西部等回歸線沙漠；臺灣處於同緯度卻鬱鬱蔥蔥，全賴東亞季風帶來豐沛水氣。"
            },
            standard: {
              focus: "熟練柯本（Köppen）氣候分類五大帶判讀標準，並能從雙軸氣候圖辨識典型氣候與分布區",
              keyPoints: [
                {
                  heading: "柯本（Köppen）氣候分類核心判別法則",
                  content:
                    "柯本分類以氣溫、降水量與自然植被為依據，分五大氣候帶：A 熱帶（最冷月 ≥ 18°C）、B 乾燥（年降水量低於蒸發門檻：BW 沙漠、BS 草原）、C 溫帶（最冷月介於 −3°C～18°C）、D 寒帶／冷溫帶（最冷月 ＜ −3°C 且最暖月 ＞ 10°C）、E 極地（最暖月 ＜ 10°C）。第二字母表降水季節（f 終年有雨、w 冬乾夏雨、s 夏乾冬雨）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>A</mi><mo>:</mo><msub><mi>T</mi><mi>min</mi></msub><mo>≥</mo><mn>18</mn><mo>°</mo><mtext>C</mtext><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>C</mi><mo>:</mo><mo>−</mo><mn>3</mn><mo>°</mo><mtext>C</mtext><mo>≤</mo><msub><mi>T</mi><mi>min</mi></msub><mo>&lt;</mo><mn>18</mn><mo>°</mo><mtext>C</mtext><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mi>E</mi><mo>:</mo><msub><mi>T</mi><mi>max</mi></msub><mo>&lt;</mo><mn>10</mn><mo>°</mo><mtext>C</mtext></mrow></math>',
                  svgCaption: "柯本氣候分類五大帶（A/B/C/D/E）依最冷月與最暖月氣溫門檻之階層判讀流程",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="柯本氣候分類氣溫與降水判讀架構圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="46" width="82" height="154" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><rect x="110" y="46" width="82" height="154" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><rect x="200" y="46" width="82" height="154" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><rect x="290" y="46" width="82" height="154" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><rect x="380" y="46" width="80" height="154" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">柯本（Köppen）五大氣候帶快速判讀表</text><text x="61" y="68" font-size="14" font-weight="700" fill="#b91c1c">A 熱帶</text><text x="61" y="96" fill="#991b1b">最冷月</text><text x="61" y="116" font-weight="700" fill="#dc2626">≥ 18°C</text><text x="61" y="152" fill="#7f1d1d">Af 雨林</text><text x="61" y="174" fill="#7f1d1d">Aw 莽原</text><text x="151" y="68" font-size="14" font-weight="700" fill="#b45309">B 乾燥</text><text x="151" y="96" fill="#92400e">年雨量低於</text><text x="151" y="116" font-weight="700" fill="#d97706">蒸發門檻</text><text x="151" y="152" fill="#78350f">BW 沙漠</text><text x="151" y="174" fill="#78350f">BS 草原</text><text x="241" y="68" font-size="14" font-weight="700" fill="#15803d">C 溫帶</text><text x="241" y="96" fill="#166534">最冷月</text><text x="241" y="116" font-weight="700" fill="#16a34a">-3~18°C</text><text x="241" y="152" fill="#14532d">Cfa / Cfb</text><text x="241" y="174" fill="#14532d">Cs 地中海</text><text x="331" y="68" font-size="14" font-weight="700" fill="#1d4ed8">D 寒帶</text><text x="331" y="96" fill="#1e3a8a">最冷月&lt;-3°C</text><text x="331" y="116" font-weight="700" fill="#2563eb">最暖&gt;10°C</text><text x="331" y="152" fill="#1e3a8a">Df 針葉林</text><text x="331" y="174" fill="#1e3a8a">Dw 溫季</text><text x="420" y="68" font-size="14" font-weight="700" fill="#6d28d9">E 極地</text><text x="420" y="96" fill="#5b21b6">最暖月</text><text x="420" y="116" font-weight="700" fill="#7c3aed">&lt; 10°C</text><text x="420" y="152" fill="#4c1d95">ET 苔原</text><text x="420" y="174" fill="#4c1d95">EF 冰原</text><text x="240" y="236" font-size="11" fill="#475569">解題順序：先判 E（最暖&lt;10°C）→ 再判 B（乾燥）→ 再依最冷月判 A / C / D，最後看雨季 f/w/s</text></g></svg>'
                },
                {
                  heading: "臺灣氣候與季風、梅雨、颱風降水特徵",
                  content:
                    "北回歸線橫貫臺灣中南部，全島大致分為北部夏雨冬不乾（Cfa）與中南部夏雨冬乾（Cwa / Aw）。夏季盛行西南季風配合地形與颱風帶來中南部 80% 以上年雨量；冬季東北季風在迎風面的基隆、宜蘭形成冬雨，中南部背風坡則乾燥少雨。五、六月太平洋高壓與北方冷氣團交會形成「梅雨滯留鋒」，是臺灣重要水庫蓄水期。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>夏雨冬乾（中南部）：西南季風＋颱風</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>冬雨顯著（東北部）：東北季風迎風地形雨</mtext></mrow></math>',
                  svgCaption: "臺灣冬季東北季風（北濕南乾）與夏季西南季風（全臺多雨）之降水區域對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣冬夏兩季季風與降水分布對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-2-u1-s2-ne" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="geo-g1-2-u1-s2-sw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="22" y="44" width="206" height="164" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><path d="M132,80 Q152,102 146,140 Q138,176 122,186 Q104,164 108,128 Q112,94 132,80 Z" fill="#bbf7d0" stroke="#047857" stroke-width="1.6"/><line x1="196" y1="68" x2="152" y2="104" stroke="#2563eb" stroke-width="2.4" marker-end="url(#geo-g1-2-u1-s2-ne)"/><line x1="204" y1="96" x2="160" y2="132" stroke="#2563eb" stroke-width="2.4" marker-end="url(#geo-g1-2-u1-s2-ne)"/><rect x="252" y="44" width="206" height="164" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/><path d="M362,80 Q382,102 376,140 Q368,176 352,186 Q334,164 338,128 Q342,94 362,80 Z" fill="#bbf7d0" stroke="#047857" stroke-width="1.6"/><line x1="286" y1="186" x2="332" y2="148" stroke="#dc2626" stroke-width="2.4" marker-end="url(#geo-g1-2-u1-s2-sw)"/><line x1="296" y1="156" x2="342" y2="118" stroke="#dc2626" stroke-width="2.4" marker-end="url(#geo-g1-2-u1-s2-sw)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">臺灣季節性季風與中央山脈地形雨效應</text><text x="125" y="64" font-size="12" font-weight="700" fill="#1d4ed8">冬季：東北季風</text><text x="184" y="156" font-weight="700" fill="#1d4ed8">基隆・宜蘭多雨</text><text x="68" y="168" font-weight="700" fill="#b45309">中南部乾季</text><text x="355" y="64" font-size="12" font-weight="700" fill="#c2410c">夏季：西南季風＋颱風</text><text x="304" y="108" font-weight="700" fill="#dc2626">中南部豪雨</text><text x="418" y="164" font-weight="700" fill="#b91c1c">臺東偶有焚風</text><text x="240" y="238" font-size="11" fill="#475569">口訣：北基隆「竹風蘭雨」冬雨顯著；南高雄「夏雨冬乾」集中於 5–9 月</text></g></svg>'
                }
              ],
              quickCheck:
                "判讀氣候圖先看「7 月高溫（北半球）或 1 月高溫（南半球）」，再看「雨熱同期（季風）或夏乾冬雨（地中海 Cs）」！"
            },
            advanced: {
              focus: "深入解析聖嬰／反聖嬰海氣交互作用（沃克環流），以及露點抬升凝結高度（LCL）與絕熱過程計算",
              keyPoints: [
                {
                  heading: "聖嬰現象（El Niño）與反聖嬰現象（La Niña）",
                  content:
                    "正常年赤道太平洋東風（信風）強勁，將暖水推向西太平洋（印尼、澳洲多雨），東太平洋秘魯沿岸深層冷水上湧（湧升流漁場豐沛、沿岸乾燥）。聖嬰年東風減弱甚至反轉，暖水東移，導致西太平洋乾旱大火、東太平洋秘魯暴雨洪患且漁獲銳減；反聖嬰年則是東風異常增強，正常年特徵更趨極端。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>聖嬰年：信風弱 → 暖水東移 → 西太平洋旱、東太平洋澇（漁獲減）</mtext></mrow></math>',
                  svgCaption: "正常年與聖嬰年赤道太平洋沃克環流、暖水池偏移與東西岸乾濕異常比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正常年與聖嬰年太平洋海氣環流比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-2-u1-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1d4ed8"/></marker><marker id="geo-g1-2-u1-a1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="42" width="432" height="82" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/><rect x="24" y="132" width="432" height="82" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/><rect x="64" y="96" width="146" height="22" rx="4" fill="#fca5a5"/><rect x="210" y="96" width="206" height="22" rx="4" fill="#93c5fd"/><line x1="364" y1="84" x2="124" y2="84" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#geo-g1-2-u1-a1-arr)"/><rect x="64" y="186" width="110" height="22" rx="4" fill="#93c5fd"/><rect x="174" y="186" width="242" height="22" rx="4" fill="#fca5a5"/><line x1="124" y1="174" x2="364" y2="174" stroke="#dc2626" stroke-width="2.2" marker-end="url(#geo-g1-2-u1-a1-red)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">正常年 vs. 聖嬰年（赤道太平洋西→東剖面）</text><text x="240" y="60" font-size="11.5" font-weight="700" fill="#1d4ed8">正常年：東風信風強 → 暖水聚西岸</text><text x="118" y="76" font-weight="700" fill="#047857">印尼澳洲：低壓多雨</text><text x="366" y="76" font-weight="700" fill="#1e3a8a">秘魯：湧升流乾燥多魚</text><text x="137" y="111" fill="#7f1d1d">西岸暖水池</text><text x="313" y="111" fill="#1e3a8a">東岸冷水上湧</text><text x="240" y="150" font-size="11.5" font-weight="700" fill="#be123c">聖嬰年：信風減弱 → 暖水向東擴散</text><text x="118" y="166" font-weight="700" fill="#b45309">印尼澳洲：乾旱林火</text><text x="366" y="166" font-weight="700" fill="#be123c">秘魯：豪雨洪患・漁減</text><text x="119" y="201" fill="#1e3a8a">西岸水溫降</text><text x="295" y="201" fill="#7f1d1d">暖水東移壓制湧升流</text><text x="240" y="240" font-size="11" fill="#475569">聖嬰年冬季臺灣易出現暖冬、隔年春雨偏多；反聖嬰年則東風更強、西太平洋更濕冷</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 乾／濕絕熱直減率與抬升凝結高度（LCL）",
                  isExtended: true,
                  content:
                    "[超綱延伸] 未飽和空氣塊被迫抬升時，因氣壓下降膨脹作功，以「乾絕熱直減率（DALR ＝ 1.0°C / 100m）」冷卻；一旦冷卻達露點溫度（Td），水氣凝結成雲（該高度即為抬升凝結高度 LCL）。此後水氣凝結釋放潛熱，氣塊改以較緩的「濕絕熱直減率（SALR ≈ 0.5°C / 100m）」繼續降溫，此即焚風背風坡增溫幅大於迎風坡降溫幅的熱力學本質。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>LCL</mtext><mo>≈</mo><mn>125</mn><mo>×</mo><mo>(</mo><mi>T</mi><mo>−</mo><msub><mi>T</mi><mi>d</mi></msub><mo>)</mo><mspace width="0.4em"/><mo>(</mo><mtext>m</mtext><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>DALR</mtext><mo>=</mo><mn>1.0</mn><mo>°</mo><mtext>C/100m</mtext><mo>&gt;</mo><mtext>SALR</mtext><mo>≈</mo><mn>0.5</mn><mo>°</mo><mtext>C/100m</mtext></mrow></math>',
                  svgCaption: "[超綱延伸] 空氣塊翻越 2,000m 山脈之乾／濕絕熱溫度曲線與背風坡焚風淨增溫計算",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="乾濕絕熱直減率與焚風溫度計算圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="74,206 240,68 406,206" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/><line x1="74" y1="138" x2="406" y2="138" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="5 3"/><circle cx="74" cy="206" r="4.5" fill="#1d4ed8"/><circle cx="156" cy="138" r="4.5" fill="#2563eb"/><circle cx="240" cy="68" r="4.5" fill="#0f766e"/><circle cx="406" cy="206" r="4.5" fill="#dc2626"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 絕熱直減率差異造就背風坡淨增溫</text><text x="240" y="56" font-weight="700" fill="#0f766e">山頂 2000m：10°C</text><text x="108" y="130" font-weight="700" fill="#1d4ed8">LCL 1000m：15°C</text><text x="118" y="176" font-size="10.5" fill="#1e3a8a">乾絕熱 −1.0°C/100m</text><text x="172" y="102" font-size="10.5" fill="#047857">濕絕熱 −0.5°C/100m</text><text x="364" y="122" font-size="10.5" font-weight="700" fill="#dc2626">全程乾絕熱 ＋1.0°C/100m</text><text x="74" y="224" font-weight="700" fill="#1d4ed8">迎風平地 25°C</text><text x="406" y="224" font-weight="700" fill="#dc2626">背風平地 30°C (+5°C)</text><text x="240" y="246" font-size="11" fill="#475569">迎風坡凝結釋放潛熱減緩降溫，背風坡全程乾絕熱壓縮增溫 → 淨增溫 5°C</text></g></svg>'
                }
              ],
              quickCheck:
                "聖嬰年記住口訣「東濕西乾」：太平洋東岸（秘魯）暴雨、西岸（印尼澳洲）乾旱；反聖嬰年則「東乾西濕」。"
            }
          },
          confusions: [
            {
              title: "地中海型氣候（Cs）vs. 季風氣候（Cw / Am）乾濕季節對比",
              compareTable: {
                headers: ["比較項目", "地中海型氣候（Cs）", "季風氣候（如 Cw、Am）"],
                rows: [
                  ["緯度與大陸位置", "南北緯 30°–40° 大陸「西岸」", "中低緯大陸「東岸」或南亞／東南亞"],
                  ["降水季節特徵", "「夏乾冬雨」（雨熱不同期）", "「夏雨冬乾」（雨熱同期）"],
                  ["季節成因", "夏季受副熱帶高壓控制乾燥；冬季西風帶南移帶來鋒面雨", "夏季海風吹向陸地多雨；冬季陸風吹向海洋乾燥"],
                  ["典型作物", "耐旱深根作物：橄欖、葡萄、柑橘、無花果", "喜高溫多雨作物：水稻、甘蔗、茶葉"]
                ]
              },
              trapAlert:
                "看到「7 月最熱卻幾乎無雨，1 月最冷卻雨量最多」→ 必為北半球地中海型氣候（Cs）；若「1 月最熱卻無雨，7 月最冷卻多雨」→ 則是南半球地中海型（如開普敦、伯斯、聖地牙哥）！"
            },
            {
              title: "溫帶海洋性（Cfb）vs. 溫帶大陸性（Df / Dw）年溫差比較",
              compareTable: {
                headers: ["比較項目", "溫帶海洋性（Cfb）", "溫帶大陸性（Df / Dw）"],
                rows: [
                  ["分布位置", "南北緯 40°–60° 大陸西岸（西歐、紐西蘭）", "中高緯大陸內部或東岸（俄國、美國中北部）"],
                  ["年溫差", "小（冬暖夏涼，最冷月 ＞ 0°C）", "極大（冬嚴寒夏炎熱，最冷月 ＜ −3°C）"],
                  ["降水分布", "終年西風吹拂，全年有雨且分配均勻", "年雨量較少，多集中於夏季對流雨"]
                ]
              },
              trapAlert:
                "判別 Cfb 的兩大關鍵：① 最冷月均溫在 0°C 以上（受暖流與西風調節）；② 每月降水量均勻分布、無明顯乾季。"
            }
          ],
          questions: [
            {
              id: "geo-g1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "氣溫垂直遞減基礎",
              stem: "若臺灣平地（海拔 0 公尺）測站氣溫為 28°C，依據對流層平均環境直減率（每升高 100 公尺降溫 0.6°C）估算，此時玉山主峰周邊海拔 3,500 公尺處的氣溫約為多少？",
              options: [
                { label: "A", text: "7°C" },
                { label: "B", text: "10°C" },
                { label: "C", text: "14°C" },
                { label: "D", text: "21°C" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：高度增加 3,500 公尺 ＝ 35 個 100 公尺。",
                  "步驟 2：降溫幅度 ＝ 35 × 0.6°C ＝ 21°C。",
                  "步驟 3：3,500 公尺處氣溫 ＝ 28°C − 21°C ＝ 7°C。"
                ],
                conceptBasis: "對流層氣溫環境直減率（0.6°C / 100m）計算。",
                optionAnalysis: {
                  A: "正確原因：28 − (3500/100)×0.6 ＝ 28 − 21 ＝ 7°C。",
                  B: "錯誤原因：誤用 3,000 公尺（降 18°C）計算。",
                  C: "錯誤原因：誤將直減率當作 0.4°C / 100m。",
                  D: "錯誤原因：21°C 是降溫幅度，忘記用 28°C 去減。"
                }
              }
            },
            {
              id: "geo-g1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "行星風系與沙漠成因",
              stem: "撒哈拉沙漠、阿拉伯沙漠與澳洲中西部沙漠，在緯度分布上高度集中在南北緯 20°～30° 之間。造成此帶廣布熱帶沙漠的最主要大氣環流原因為何？",
              options: [
                { label: "A", text: "終年受赤道低壓帶上升氣流控制" },
                { label: "B", text: "終年受副熱帶高壓帶下沉氣流控制，水氣不易凝結" },
                { label: "C", text: "終年受副極地低壓帶鋒面氣旋影響" },
                { label: "D", text: "終年受極地高壓帶冰原冷風吹拂" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：南北緯 30° 附近為哈德里環流下沉區，形成「副熱帶高壓帶」。",
                  "步驟 2：空氣下沉增溫、相對濕度降低，雲雨難以形成，造就全球主要熱帶沙漠帶（回歸線沙漠）。"
                ],
                conceptBasis: "行星風系中副熱帶高壓帶下沉氣流與熱帶沙漠分布之關聯。",
                optionAnalysis: {
                  A: "錯誤原因：赤道低壓帶上升氣流旺盛，形成熱帶雨林而非沙漠。",
                  B: "正確原因：副熱帶高壓帶下沉增溫抑制作雨，是回歸線沙漠主因。",
                  C: "錯誤原因：副極地低壓帶位於 60° 附近且多鋒面雨。",
                  D: "錯誤原因：極地高壓帶位於 90° 極區，與南北緯 20°–30° 無關。"
                }
              }
            },
            {
              id: "geo-g1-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "柯本氣候圖判讀",
              stem: "某沿海城市的氣候統計資料顯示：1 月均溫 23°C（月降水量 12 mm）、7 月均溫 12°C（月降水量 135 mm），年降水量約 650 mm。依據柯本氣候分類，此城市最可能屬於何種氣候，且位於哪一個半球？",
              options: [
                { label: "A", text: "北半球溫帶季風氣候（Cwa）" },
                { label: "B", text: "北半球溫帶地中海型氣候（Cs）" },
                { label: "C", text: "南半球溫帶地中海型氣候（Cs）" },
                { label: "D", text: "南半球溫帶海洋性氣候（Cfb）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：1 月最暖（23°C）、7 月最冷（12°C），代表該地季節與北半球相反，位於「南半球」。",
                  "步驟 2：最冷月 12°C 介於 −3°C～18°C，屬於 C 溫帶氣候；且夏季（1 月）乾燥、冬季（7 月）多雨，為典型「夏乾冬雨」的地中海型氣候（Cs）。"
                ],
                conceptBasis: "南北半球氣溫曲線判讀與柯本地中海型氣候（Cs）特徵。",
                optionAnalysis: {
                  A: "錯誤原因：1 月高溫為南半球，且本題呈現夏乾冬雨而非季風夏雨冬乾。",
                  B: "錯誤原因：1 月高溫、7 月低溫屬於南半球，非北半球。",
                  C: "正確原因：南半球且夏乾冬雨、最冷月 12°C，完全符合南半球地中海型氣候（如南非開普敦、澳洲伯斯）。",
                  D: "錯誤原因：Cfb 全年降水均勻，不會出現 1 月僅 12 mm 的明顯乾季。"
                }
              }
            },
            {
              id: "geo-g1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "臺灣區域氣候差異",
              stem: "比較臺灣基隆與高雄兩座港口城市的年降水季節分布，基隆在 11 月至隔年 2 月仍維持高降水量，而高雄同期間幾乎滴雨未降、降水量高度集中於 5 至 9 月。造成兩地冬季降水懸殊的最主要因素為何？",
              options: [
                { label: "A", text: "基隆冬季位於東北季風迎風坡，高雄則位於中央山脈背風側雨影區" },
                { label: "B", text: "基隆冬季常有強烈颱風直接登陸，高雄則受親潮寒流影響乾燥" },
                { label: "C", text: "基隆位於北回歸線以南屬熱帶雨林，高雄位於副熱帶高壓中心" },
                { label: "D", text: "基隆冬季盛行西南氣流，高雄冬季盛行東南信風" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：臺灣冬季盛行來自大陸冷高壓經東海增濕的東北季風。",
                  "步驟 2：基隆位於東北季風迎風面，受地形抬升多冬雨；高雄位於雪山與中央山脈西南側背風雨影區，冬季乾燥少雨。"
                ],
                conceptBasis: "臺灣冬夏季節風向與山脈走向造成之迎風／背風區域降水差異。",
                optionAnalysis: {
                  A: "正確原因：東北季風迎風坡與背風雨影效應是造成臺灣冬季「北濕南乾」的核心原因。",
                  B: "錯誤原因：颱風主要侵臺季節在 7–9 月夏季，且臺灣不受親潮寒流影響。",
                  C: "錯誤原因：基隆位於北回歸線以北（約 25°N），且非熱帶雨林。",
                  D: "錯誤原因：臺灣冬季盛行東北季風，非西南氣流。"
                }
              }
            },
            {
              id: "geo-g1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "聖嬰現象衝擊",
              stem: "氣象監測顯示赤道東太平洋海溫異常偏暖超過 2°C，且赤道東風（信風）顯著減弱，確認進入強「聖嬰年（El Niño）」。在此期間，太平洋兩岸最可能出現下列何種氣候與經濟異常？",
              options: [
                { label: "A", text: "澳洲與印尼發生嚴重水災，秘魯沿岸發生極端乾旱" },
                { label: "B", text: "秘魯沿岸深層冷水上湧加劇，鯷魚漁獲量創歷史新高" },
                { label: "C", text: "印尼與澳洲東部發生乾旱與森林大火，秘魯沿岸則暴雨成災且漁獲銳減" },
                { label: "D", text: "西太平洋海溫異常飆高，造成東亞地區進入極端嚴寒乾冬" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：聖嬰年信風減弱，原聚於西太平洋的暖水池向東擴散至中、東太平洋。",
                  "步驟 2：西太平洋（印尼、澳洲）水溫降、氣流下沉致乾旱林火；東太平洋（秘魯）暖水壓制湧升流，造成對流暴雨洪患與漁場枯竭。"
                ],
                conceptBasis: "聖嬰現象（El Niño）對太平洋東西岸氣壓、降水與湧升流漁場之衝擊。",
                optionAnalysis: {
                  A: "錯誤原因：東西岸乾濕異常敘述完全相反（A 為反聖嬰或正常年特徵）。",
                  B: "錯誤原因：聖嬰年暖水覆蓋東太平洋會「抑制」湧升流，導致營養鹽減少、漁獲銳減。",
                  C: "正確原因：準確符合聖嬰年「西岸旱、東岸澇且漁獲減」的典型現象。",
                  D: "錯誤原因：聖嬰年西太平洋海溫偏低，且臺灣冬季多偏向「暖冬」。"
                }
              }
            },
            {
              id: "geo-g1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "柯本氣候分類實作",
              stem: "若某測站全年最暖月均溫為 7°C、最冷月均溫為 −18°C，年降水量 220 mm，地表僅見地衣、苔蘚與低矮灌木生長。依據柯本氣候分類，此測站應歸類為哪一種氣候代號？",
              options: [
                { label: "A", text: "BWh（熱帶沙漠氣候）" },
                { label: "B", text: "Cfb（溫帶海洋性氣候）" },
                { label: "C", text: "Df（寒帶濕潤氣候）" },
                { label: "D", text: "ET（極地苔原氣候）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：柯本分類最優先檢查最暖月均溫是否低於 10°C（樹木生長極限線）。",
                  "步驟 2：本測站最暖月 7°C 介於 0°C～10°C 之間，屬於極地氣候（E）中的「苔原氣候（ET）」。"
                ],
                conceptBasis: "柯本極地氣候（ET 苔原：0°C ≤ 最暖月 ＜ 10°C；EF 冰原：最暖月 ＜ 0°C）判別。",
                optionAnalysis: {
                  A: "錯誤原因：BWh 為低緯炎熱沙漠，最暖月遠高於 7°C。",
                  B: "錯誤原因：Cfb 最冷月高於 −3°C 且最暖月高於 10°C。",
                  C: "錯誤原因：D 類寒帶（冷溫帶）氣候要求最暖月必須高於 10°C（可供針葉林生長）。",
                  D: "正確原因：最暖月介於 0°C～10°C 且僅生苔蘚地衣，為標準 ET 苔原氣候。"
                }
              }
            },
            {
              id: "geo-g1-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "梅雨鋒面與氣團互動",
              stem: "每年五、六月臺灣常出現連日陰雨甚至致災豪雨的「梅雨季」，但偶爾也會出現「空梅」引發旱象。下列關於臺灣梅雨成因與空梅機制的敘述，何者正確？",
              options: [
                { label: "A", text: "梅雨是由熱帶氣旋持續在臺灣海峽原地打轉所引發的對流雨" },
                { label: "B", text: "梅雨是南方太平洋暖濕氣團與北方大陸冷氣團勢力相當所形成的滯留鋒面" },
                { label: "C", text: "若太平洋副熱帶高壓提早大幅西伸北移籠罩臺灣，將帶來比平常更豐沛的梅雨" },
                { label: "D", text: "梅雨期間臺灣全島皆吹拂強勁乾燥的西北季風" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：春夏之交，北方冷氣團逐漸減弱而南方海洋暖濕氣團（西南氣流）北推，兩者在長江至臺灣間勢均力敵形成「滯留鋒」。",
                  "步驟 2：若太平洋高壓過早強勢籠罩臺灣，鋒面被迫提早北跳至長江流域，臺灣即會出現高溫無雨的「空梅」。"
                ],
                conceptBasis: "東亞梅雨滯留鋒成因與副熱帶高壓進退導致之空梅現象。",
                optionAnalysis: {
                  A: "錯誤原因：熱帶氣旋為颱風，與梅雨滯留鋒屬不同天氣系統。",
                  B: "正確原因：冷暖氣團勢均力敵滯留交鋒是梅雨鋒面的本質。",
                  C: "錯誤原因：太平洋高壓提早籠罩會抑制作雨並把鋒面推往北方，反而造成「空梅」乾旱。",
                  D: "錯誤原因：梅雨季南方常伴隨潮濕的西南氣流輸入大量水氣。"
                }
              }
            },
            {
              id: "geo-g1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 絕熱直減率與焚風熱力計算",
              stem: "[超綱延伸] 一團氣溫 26°C 的潮濕空氣從海平面（0 m）沿迎風坡被迫抬升，於海拔 1,000 公尺處達露點飽和開始凝結成雲降雨，並持續翻越海拔 3,000 公尺的中央山脈主脊，最後沿背風坡全程乾絕熱下沉至海拔 0 公尺的臺東平地。已知乾絕熱直減率 1.0°C/100m、濕絕熱直減率 0.5°C/100m，則該氣團抵達背風平地時的氣溫為多少？",
              options: [
                { label: "A", text: "26°C" },
                { label: "B", text: "31°C" },
                { label: "C", text: "41°C" },
                { label: "D", text: "36°C" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：0 m → 1,000 m（未飽和，乾絕熱降溫）：26 − 10 × 1.0 ＝ 16°C。",
                  "步驟 2：1,000 m → 3,000 m（飽和成雲，濕絕熱降溫 2,000 m）：16 − 20 × 0.5 ＝ 6°C（山頂氣溫）。",
                  "步驟 3：3,000 m → 0 m（背風坡水氣已耗盡，全程乾絕熱增溫 3,000 m）：6 ＋ 30 × 1.0 ＝ 36°C。"
                ],
                conceptBasis: "[超綱延伸] 乾／濕絕熱直減率差異與翻山焚風溫度熱力學計算。",
                optionAnalysis: {
                  A: "錯誤原因：誤以為上下山升降溫完全抵銷，忽略迎風坡濕絕熱釋放潛熱。",
                  B: "錯誤原因：濕絕熱段誤只算 1,000 公尺（淨增溫 5°C）而非 2,000 公尺。",
                  C: "錯誤原因：迎風坡誤全程使用濕絕熱 0.5°C/100m 計算（26 − 15 + 30 ＝ 41°C）。",
                  D: "正確原因：26 − 10 − 10 + 30 ＝ 36°C（背風坡淨增溫 10°C）。"
                }
              }
            }
          ]
        },
        {
          id: "g1-2-u2",
          gradeId: "g1",
          gradeLabel: "高一",
          semesterId: "g1-2",
          semesterLabel: "一下",
          bookLabel: "必修地理一",
          track: "必修",
          code: "Ch5",
          title: "水文循環、水平衡與自然景觀帶",
          subtitle: "水文循環與水平衡、水系型態、集水區洪峰歷線、土壤化育作用與全球生物群系自然帶",
          examTags: ["學測必考", "水平衡與洪峰歷線", "都市化水文影響", "土壤剖面", "自然景觀帶"],
          summary:
            "建立流域尺度下的水文循環與水平衡概念，分析植被、地形與都市不透水鋪面對集水區洪水歷線的衝擊，認識水系型態與地質構造的對應關係，並串聯氣候、土壤化育（淋溶／聚鈣／灰化）與全球主要生物群系自然景觀帶的分布規律。",
          lessons: {
            basic: {
              focus: "掌握流域水平衡方程式、主要水系型態與地形構造的關聯，以及洪峰歷線的基本要素",
              keyPoints: [
                {
                  heading: "流域水文循環與水平衡方程式",
                  content:
                    "降落於集水區（流域）的降水（P），扣除植物截留與蒸發散（E）後，一部分下滲補給地下水並改變土壤蓄水量（ΔS），其餘匯聚成地表與地下逕流（R）流出流域。長期平均而言 ΔS ≈ 0，故 P ＝ R ＋ E。逕流係數（C ＝ R / P）越大，代表降水轉為地表逕流的比例越高、洪患風險越大。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>E</mi><mo>+</mo><mi>Δ</mi><mi>S</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>逕流係數 </mtext><mi>C</mi><mo>=</mo><mfrac><mi>R</mi><mi>P</mi></mfrac></mrow></math>',
                  svgCaption: "集水區水平衡要素：降水（P）分配為蒸發散（E）、逕流（R）與蓄水變化（ΔS）示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="集水區水平衡與水文循環示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-2-u2-b1-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="geo-g1-2-u2-b1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M24,116 Q130,118 220,162 L350,182 L456,182 L456,214 L24,214 Z" fill="#dcfce7" stroke="#15803d" stroke-width="1.6"/><rect x="350" y="172" width="106" height="42" fill="#93c5fd" stroke="#2563eb" stroke-width="1.4"/><ellipse cx="120" cy="64" rx="44" ry="18" fill="#cbd5e1" stroke="#64748b" stroke-width="1.4"/><line x1="104" y1="84" x2="104" y2="112" stroke="#2563eb" stroke-width="2" marker-end="url(#geo-g1-2-u2-b1-blue)"/><line x1="136" y1="84" x2="136" y2="112" stroke="#2563eb" stroke-width="2" marker-end="url(#geo-g1-2-u2-b1-blue)"/><line x1="286" y1="154" x2="286" y2="96" stroke="#ea580c" stroke-width="2" marker-end="url(#geo-g1-2-u2-b1-red)"/><line x1="404" y1="164" x2="404" y2="96" stroke="#ea580c" stroke-width="2" marker-end="url(#geo-g1-2-u2-b1-red)"/><path d="M160,136 L336,174" fill="none" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#geo-g1-2-u2-b1-blue)"/><line x1="120" y1="132" x2="120" y2="178" stroke="#0f766e" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#geo-g1-2-u2-b1-blue)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">集水區水文循環與水平衡（P ＝ R ＋ E ＋ ΔS）</text><text x="120" y="68" font-weight="700" fill="#334155">降水 P</text><text x="286" y="84" font-weight="700" fill="#c2410c">蒸散 E</text><text x="404" y="84" font-weight="700" fill="#c2410c">海面蒸發</text><text x="246" y="144" font-weight="700" fill="#1d4ed8">地表逕流 R</text><text x="120" y="198" font-weight="700" fill="#0f766e">下滲與地下蓄水 ΔS</text><text x="404" y="198" font-weight="700" fill="#1e3a8a">海洋</text><text x="240" y="238" font-size="11" fill="#475569">林地涵養水源使下滲增、逕流緩；柏油水泥化則下滲劇減、逕流係數飆升</text></g></svg>'
                },
                {
                  heading: "四大典型水系型態與地形構造判讀",
                  content:
                    "河川主流與支流的平面排列構成「水系型態」，能直接反映底層地質構造：① 樹枝狀水系：均質緩坡岩層（最常見）；② 放射狀水系：圓錐狀火山或孤立山峰向四周分流（如陽明山、大屯火山）；③ 向心狀水系：封閉盆地或火山口湖向中心匯流；④ 格狀水系：岩層軟硬相間的平行褶曲或斷層谷地。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>水系型態 ＝ 地表坡向與底層岩性／斷層構造的空間指紋</mtext></mrow></math>',
                  svgCaption: "樹枝狀、放射狀、向心狀與格狀四大水系型態與對應地質地形結構",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大水系型態與地形構造對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="44" width="104" height="160" rx="8" fill="#ffffff" stroke="#cbd5e1"/><path d="M70,174 L70,84 M70,144 L44,116 M70,126 L98,100 M70,104 L48,84" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="132" y="44" width="104" height="160" rx="8" fill="#ffffff" stroke="#cbd5e1"/><circle cx="184" cy="126" r="10" fill="#fca5a5" stroke="#dc2626"/><path d="M184,116 L184,84 M184,136 L184,168 M174,126 L146,126 M194,126 L222,126 M177,119 L154,96 M191,133 L214,156" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="246" y="44" width="104" height="160" rx="8" fill="#ffffff" stroke="#cbd5e1"/><circle cx="298" cy="126" r="14" fill="#93c5fd" stroke="#1d4ed8"/><path d="M298,84 L298,112 M298,168 L298,140 M260,126 L284,126 M336,126 L312,126 M268,96 L288,116 M328,156 L308,136" fill="none" stroke="#2563eb" stroke-width="2"/><rect x="360" y="44" width="104" height="160" rx="8" fill="#ffffff" stroke="#cbd5e1"/><path d="M390,82 L390,168 M434,82 L434,168 M374,104 L450,104 M374,144 L450,144" fill="none" stroke="#2563eb" stroke-width="2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">四大水系型態與對應地形構造</text><text x="70" y="64" font-weight="700" fill="#1d4ed8">樹枝狀</text><text x="70" y="192" fill="#475569">均質岩層緩坡</text><text x="184" y="64" font-weight="700" fill="#dc2626">放射狀</text><text x="184" y="192" fill="#475569">火山錐・孤峰</text><text x="298" y="64" font-weight="700" fill="#0f766e">向心狀</text><text x="298" y="192" fill="#475569">封閉盆地・窪地</text><text x="412" y="64" font-weight="700" fill="#7c3aed">格狀（格子狀）</text><text x="412" y="192" fill="#475569">平行褶曲・斷層</text><text x="240" y="238" font-size="11" fill="#475569">放射狀水流由高處向外輻散，向心狀則由四周匯向中央湖盆，兩者方向相反</text></g></svg>'
                }
              ],
              quickCheck:
                "陽明山七星山發育「放射狀」水系；臺北盆地或日月潭發育「向心狀」水系；軟硬岩相間的褶皺山脈發育「格狀」水系。"
            },
            standard: {
              focus: "分析都市化對集水區洪峰歷線的影響，並掌握氣候—土壤化育—自然景觀帶的空間對應",
              keyPoints: [
                {
                  heading: "洪峰歷線判讀與都市化對水文的衝擊",
                  content:
                    "洪峰歷線呈現暴雨後河川流量隨時間的變化，其中暴雨中心至最高流量（洪峰）的時間差稱為「稽延時間（Lag Time）」。都市化大量鋪設柏油與水泥不透水鋪面並截彎取直排水道，使下滲銳減、地表逕流暴增，導致歷線呈現「洪峰流量顯著升高、稽延時間大幅縮短（陡升陡降）」，大幅提高都市積淹水與乾季缺水風險。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>都市化 → 不透水率↑ → 下滲↓ → 洪峰流量↑且稽延時間↓</mtext></mrow></math>',
                  svgCaption: "相同暴雨條件下，自然森林流域（平緩延遲）與都市化流域（高聳提早）之洪峰歷線比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="都市化前後集水區洪峰歷線比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-2-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="56" y1="204" x2="444" y2="204" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g1-2-u2-s1-arr)"/><line x1="56" y1="204" x2="56" y2="42" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g1-2-u2-s1-arr)"/><rect x="86" y="160" width="38" height="44" fill="#93c5fd" fill-opacity="0.7" stroke="#2563eb"/><path d="M56,194 Q136,192 178,66 Q216,184 420,196" fill="none" stroke="#dc2626" stroke-width="2.6"/><path d="M56,194 Q188,188 268,128 Q340,174 420,188" fill="none" stroke="#059669" stroke-width="2.6"/><line x1="178" y1="66" x2="178" y2="204" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="268" y1="128" x2="268" y2="204" stroke="#059669" stroke-width="1.2" stroke-dasharray="4 3"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">都市化前後集水區「洪峰歷線」比較</text><text x="44" y="60" text-anchor="end" font-size="10.5" fill="#334155">流量 Q</text><text x="438" y="220" text-anchor="end" font-size="10.5" fill="#334155">時間 t</text><text x="105" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">暴雨</text><text x="242" y="64" font-weight="700" fill="#dc2626">都市化後：洪峰高、提早到達</text><text x="346" y="122" text-anchor="middle" font-weight="700" fill="#047857">自然林地：洪峰低、平緩</text><text x="178" y="220" text-anchor="middle" font-size="10" fill="#dc2626">短稽延</text><text x="268" y="220" text-anchor="middle" font-size="10" fill="#047857">長稽延</text><text x="240" y="244" text-anchor="middle" font-size="11" fill="#475569">海綿城市（透水鋪面、滯洪公園）目的在於把紅線拉回接近綠線</text></g></svg>'
                },
                {
                  heading: "土壤化育作用與全球生物群系自然帶",
                  content:
                    "氣候決定土壤化學風化與淋溶方向，進而塑造生物群系：① 熱帶雨林（高溫多雨）：強淋溶與「聚鐵鋁作用」，形成酸性貧瘠「磚紅壤」；② 溫帶草原（半乾燥）：蒸發略大於降水發生「聚鈣作用」，腐植質厚實形成極肥沃「黑鈣土」（如烏克蘭、北美大平原）；③ 副極地針葉林（冷濕）：強酸性有機酸淋溶發生「灰化作用」，形成貧瘠「灰壤」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>熱帶雨林 → 磚紅壤（貧）</mtext><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mtext>溫帶草原 → 黑鈣土（極肥）</mtext><mspace width="0.6em"/><mo>;</mo><mspace width="0.6em"/><mtext>針葉林 → 灰壤（貧酸）</mtext></mrow></math>',
                  svgCaption: "氣候水熱條件對應三大代表性成土作用（磚紅壤、黑鈣土、灰壤）與肥力比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球主要土壤化育作用與自然帶比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="138" height="162" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/><rect x="44" y="100" width="90" height="20" fill="#92400e"/><rect x="44" y="120" width="90" height="58" fill="#dc2626" fill-opacity="0.75"/><rect x="171" y="44" width="138" height="162" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><rect x="195" y="100" width="90" height="52" fill="#1e293b"/><rect x="195" y="152" width="90" height="26" fill="#d6d3d1"/><rect x="322" y="44" width="138" height="162" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="346" y="100" width="90" height="16" fill="#475569"/><rect x="346" y="116" width="90" height="28" fill="#cbd5e1"/><rect x="346" y="144" width="90" height="34" fill="#92400e" fill-opacity="0.7"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">氣候決定土壤化育：三大典型土壤剖面比較</text><text x="89" y="64" font-size="12" font-weight="700" fill="#b91c1c">磚紅壤（熱帶雨林）</text><text x="89" y="86" fill="#991b1b">高溫多雨・強淋溶</text><text x="89" y="152" font-weight="700" fill="#ffffff">氧化鐵鋁殘留</text><text x="89" y="196" font-weight="700" fill="#dc2626">肥力低・酸性</text><text x="240" y="64" font-size="12" font-weight="700" fill="#15803d">黑鈣土（溫帶草原）</text><text x="240" y="86" fill="#166534">半乾燥・聚鈣作用</text><text x="240" y="130" font-weight="700" fill="#ffffff">極厚腐植質層</text><text x="240" y="196" font-weight="700" fill="#15803d">全球最肥沃農業土</text><text x="391" y="64" font-size="12" font-weight="700" fill="#1d4ed8">灰壤（針葉林）</text><text x="391" y="86" fill="#1e3a8a">冷濕・灰化作用</text><text x="391" y="134" font-weight="700" fill="#334155">灰白淋溶層</text><text x="391" y="196" font-weight="700" fill="#1d4ed8">肥力低・強酸性</text><text x="240" y="238" font-size="11" fill="#475569">熱帶雨林雖然生物量最龐大，但養分集中在植物體內，土壤本身反因強烈淋溶而貧瘠</text></g></svg>'
                }
              ],
              quickCheck:
                "考題常考陷阱：熱帶雨林「樹木高大茂密 ≠ 土壤肥沃」！一旦砍伐雨林種農作，養分迅速隨暴雨流失，數年即成貧瘠紅土。"
            },
            advanced: {
              focus: "掌握垂直自然帶（高山林線與雪線）空間分異，以及水文工程合理化公式（Q = CIA）尖峰流量推估",
              keyPoints: [
                {
                  heading: "山地垂直自然帶譜（緯度與高度對應）",
                  content:
                    "山地隨海拔升高氣溫遞減、降水先增後減，呈現與「由低緯向高緯」相似的垂直自然景觀帶。山體所在緯度越低、相對高度越大，其垂直帶譜越豐富完整（如赤道附近的吉力馬札羅山或臺灣玉山，自山麓常綠闊葉林依序遞變至針闊混合林、針葉林與高山寒原）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>垂直帶譜複雜度 ∝ 所在緯度越低 × 山體相對高度越大</mtext></mrow></math>',
                  svgCaption: "臺灣高山（約 23.5°N）自平地常綠闊葉林至 3,500m 以上高山寒原之垂直自然帶譜",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣高山垂直自然景觀帶示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="28,206 148,56 268,206" fill="#e2e8f0" stroke="#475569" stroke-width="1.6"/><polygon points="122,88 148,56 174,88" fill="#cbd5e1"/><polygon points="94,124 122,88 174,88 202,124" fill="#15803d"/><polygon points="63,162 94,124 202,124 233,162" fill="#22c55e"/><polygon points="28,206 63,162 233,162 268,206" fill="#86efac"/><line x1="174" y1="88" x2="278" y2="88" stroke="#64748b" stroke-dasharray="3 2"/><line x1="202" y1="124" x2="278" y2="124" stroke="#64748b" stroke-dasharray="3 2"/><line x1="233" y1="162" x2="278" y2="162" stroke="#64748b" stroke-dasharray="3 2"/><g class="svg-anno" font-size="10.5"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">臺灣高山垂直自然帶（低緯高山帶譜豐富）</text><text x="284" y="76" font-weight="700" fill="#475569">3500m+ 高山寒原（圓柏）</text><text x="284" y="112" font-weight="700" fill="#14532d">2500–3500m 針葉林（冷杉）</text><text x="284" y="148" font-weight="700" fill="#15803d">1500–2500m 針闊混合（檜木）</text><text x="284" y="188" font-weight="700" fill="#047857">0–1500m 常綠闊葉林（榕楠）</text><text x="148" y="190" text-anchor="middle" font-weight="700" fill="#065f46">副熱帶基帶</text><text x="240" y="238" text-anchor="middle" font-size="10.5" fill="#475569">同一山脈向陽坡（暖）林線通常高於背陽坡；迎風坡（多雨雪）雪線通常低於背風坡</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 合理化公式（Rational Method）推估尖峰流量",
                  isExtended: true,
                  content:
                    "[超綱延伸] 都市排水與防洪工程常用「合理化公式」估算小集水區的暴雨尖峰流量：Q ＝ (1 / 3.6) × C × I × A，其中 Q 為尖峰流量（m³/s）、C 為無因次逕流係數（林地約 0.2、商業柏油區可達 0.85）、I 為降雨強度（mm/hr）、A 為集水區面積（km²），係數 1/3.6 來自單位換算（1 mm·km²/hr ＝ 1000 m³ / 3600 s）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Q</mi><mo>=</mo><mfrac><mn>1</mn><mn>3.6</mn></mfrac><mo>·</mo><mi>C</mi><mo>·</mo><mi>I</mi><mo>·</mo><mi>A</mi><mspace width="0.8em"/><mo>(</mo><mi>Q</mi><mo>:</mo><msup><mtext>m</mtext><mn>3</mn></msup><mtext>/s</mtext><mo>,</mo><mspace width="0.3em"/><mi>I</mi><mo>:</mo><mtext>mm/hr</mtext><mo>,</mo><mspace width="0.3em"/><mi>A</mi><mo>:</mo><msup><mtext>km</mtext><mn>2</mn></msup><mo>)</mo></mrow></math>',
                  svgCaption: "[超綱延伸] 合理化公式 Q = (1/3.6)CIA 中，土地利用逕流係數 C 對尖峰流量之倍數效應",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="合理化公式逕流係數與尖峰流量比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="64" y1="196" x2="438" y2="196" stroke="#334155" stroke-width="1.8"/><rect x="96" y="156" width="68" height="40" rx="4" fill="#22c55e"/><rect x="206" y="116" width="68" height="80" rx="4" fill="#f59e0b"/><rect x="316" y="68" width="68" height="128" rx="4" fill="#ef4444"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 合理化公式 Q = (1/3.6)CIA（假設 I=72, A=2）</text><text x="130" y="148" font-weight="700" fill="#15803d">Q = 8 m³/s</text><text x="130" y="180" fill="#ffffff">C = 0.2</text><text x="130" y="216" font-weight="700" fill="#15803d">自然森林地</text><text x="240" y="108" font-weight="700" fill="#b45309">Q = 16 m³/s</text><text x="240" y="160" fill="#ffffff">C = 0.4</text><text x="240" y="216" font-weight="700" fill="#b45309">透水住宅區</text><text x="350" y="60" font-weight="700" fill="#b91c1c">Q = 32 m³/s</text><text x="350" y="136" fill="#ffffff">C = 0.8</text><text x="350" y="216" font-weight="700" fill="#b91c1c">高密柏油商區</text><text x="240" y="244" font-size="11" fill="#475569">相同暴雨與面積下，高不透水商業區的尖峰排水壓力可達森林地的 4 倍以上</text></g></svg>'
                }
              ],
              quickCheck:
                "雪線高低看「氣溫＋降雪量」：喜馬拉雅山南坡雖較溫暖，但因印度洋西南季風帶來巨量降雪，雪線反而比乾燥的北坡「更低」！"
            }
          },
          confusions: [
            {
              title: "熱帶雨林磚紅壤 vs. 溫帶草原黑鈣土肥力迷思",
              compareTable: {
                headers: ["比較項目", "熱帶雨林（磚紅壤）", "溫帶草原（黑鈣土）"],
                rows: [
                  ["地表植被量", "極高（多層次茂密雨林）", "中低（草本植物為主）"],
                  ["淋溶與分解速率", "高溫多雨，有機質迅速分解且養分被暴雨強烈淋溶", "半乾燥，淋溶微弱且冬季低溫減緩分解，有機質長期累積"],
                  ["土壤肥力", "貧瘠、酸性（養分鎖在樹木生物量中）", "極度肥沃（世界主要小麥與穀倉帶）"]
                ]
              },
              trapAlert:
                "切勿以「森林最茂密」推論「土壤最肥沃」！亞馬遜雨林一旦燒墾成農地，土壤養分 2~3 年即耗竭，這正是游耕（火耕）必須不斷遷徙的生態原因。"
            },
            {
              title: "都市化洪峰歷線「流量大小」與「稽延時間」變化方向",
              compareTable: {
                headers: ["水文指標", "都市化（柏油化）後", "海綿城市（增設公園／透水磚）後"],
                rows: [
                  ["地表下滲率", "大幅下降", "顯著提升"],
                  ["洪峰流量（峰值高度）", "顯著升高（更易淹水）", "顯著降低（削減洪峰）"],
                  ["稽延時間（到峰時間）", "大幅縮短（洪水來得又快又猛）", "有效延長（爭取防災預警時間）"],
                  ["枯水期基流", "減少（地下水補注不足）", "增加（地下水穩定緩慢釋出）"]
                ]
              },
              trapAlert:
                "看歷線圖要同時檢查兩項：「尖峰變高」且「尖峰往左移（時間縮短）」才是都市化；往右移變平緩則是復育林地或滯洪池發揮功效。"
            }
          ],
          questions: [
            {
              id: "geo-g1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "水系型態判讀",
              stem: "陽明山國家公園的七星山是一座獨立隆起的錐狀火山體，其山坡上的溪流由山頂向四面八方輻散流入周邊山谷。此種水系型態稱為何？",
              options: [
                { label: "A", text: "樹枝狀水系" },
                { label: "B", text: "放射狀水系" },
                { label: "C", text: "向心狀水系" },
                { label: "D", text: "格狀水系" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：錐狀火山中央高、四周低，地表逕流順坡向四面八方分流。",
                  "步驟 2：水流由中心向外輻散稱為「放射狀水系」。"
                ],
                conceptBasis: "水系型態與火山錐、盆地、褶曲構造的對應關係。",
                optionAnalysis: {
                  A: "錯誤原因：樹枝狀水系發育於岩性均勻的緩斜平原或丘陵。",
                  B: "正確原因：火山錐或孤峰由中央向外分流為典型放射狀水系。",
                  C: "錯誤原因：向心狀水系是水流由四周向中央盆地匯聚，方向相反。",
                  D: "錯誤原因：格狀水系發育於軟硬岩相間的平行褶曲或斷層地帶。"
                }
              }
            },
            {
              id: "geo-g1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "水平衡基礎計算",
              stem: "某封閉型小型集水區長年平均年降水量為 2,400 mm，年蒸發散量為 900 mm，且長期平均地下蓄水變化量 ΔS ＝ 0。則該集水區的年逕流量與逕流係數分別為多少？",
              options: [
                { label: "A", text: "1,500 mm；0.625" },
                { label: "B", text: "1,500 mm；0.375" },
                { label: "C", text: "3,300 mm；1.375" },
                { label: "D", text: "900 mm；0.375" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：依水平衡方程式 P ＝ R ＋ E ＋ ΔS，得年逕流量 R ＝ 2,400 − 900 ＝ 1,500 mm。",
                  "步驟 2：逕流係數 C ＝ R ÷ P ＝ 1,500 ÷ 2,400 ＝ 0.625。"
                ],
                conceptBasis: "流域水平衡方程式與逕流係數（R/P）定義。",
                optionAnalysis: {
                  A: "正確原因：R ＝ 1,500 mm，C ＝ 1,500/2,400 ＝ 0.625。",
                  B: "錯誤原因：0.375 是蒸發散比例（900/2,400），並非逕流係數。",
                  C: "錯誤原因：誤將降水與蒸發散相加。",
                  D: "錯誤原因：900 mm 為蒸發散量而非逕流量。"
                }
              }
            },
            {
              id: "geo-g1-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "都市化與洪峰歷線",
              stem: "某郊區集水區在十年間由大片農田與次生林地開發為高密度住宅與工業園區（不透水鋪面比例由 15% 升至 75%）。若遭遇與十年前完全相同強度與歷時的暴雨，該流域河川的洪峰歷線將發生何種改變？",
              options: [
                { label: "A", text: "洪峰流量降低，且洪峰到達的稽延時間延長" },
                { label: "B", text: "洪峰流量升高，且洪峰到達的稽延時間延長" },
                { label: "C", text: "洪峰流量升高，且洪峰到達的稽延時間縮短" },
                { label: "D", text: "洪峰流量不變，但枯水期的河川基流量顯著增加" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：不透水鋪面大幅增加使雨水無法下滲，絕大部分迅速轉為地表逕流湧入排水溝與河道。",
                  "步驟 2：因此洪峰流量顯著「升高」，且水流匯聚極快使稽延時間「縮短」（歷線變陡峭且左移）。"
                ],
                conceptBasis: "都市不透水化對集水區下滲、洪峰流量與稽延時間之水文效應。",
                optionAnalysis: {
                  A: "錯誤原因：此為造林或興建滯洪池後的改善效果，與都市化相反。",
                  B: "錯誤原因：稽延時間會縮短而非延長。",
                  C: "正確原因：都市化造成「洪峰更高、來得更快（稽延縮短）」。",
                  D: "錯誤原因：下滲減少會導致地下水補注不足，枯水期基流反而「減少」。"
                }
              }
            },
            {
              id: "geo-g1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "土壤化育與農業肥力",
              stem: "烏克蘭與北美大平原被譽為「世界麵包籃」，擁有極度肥沃、富含深厚黑色腐植質與鈣質層的「黑鈣土（Chernozem）」。下列哪一種氣候與植被組合最有利於黑鈣土的發育？",
              options: [
                { label: "A", text: "高溫多雨的熱帶雨林氣候" },
                { label: "B", text: "終年冷濕的副極地針葉林氣候" },
                { label: "C", text: "夏暖冬冷、降水適中偏少的溫帶草原氣候" },
                { label: "D", text: "終年高溫極端無雨的熱帶沙漠氣候" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：溫帶草原氣候草本植物根系密集，每年枯萎提供大量有機質。",
                  "步驟 2：因氣候半乾燥（淋溶微弱、發生聚鈣作用）且冬季寒冷減緩微生物分解，腐植質得以深厚累積成黑鈣土。"
                ],
                conceptBasis: "溫帶草原半乾燥環境、聚鈣作用與黑鈣土形成機制。",
                optionAnalysis: {
                  A: "錯誤原因：熱帶雨林強淋溶形成貧瘠酸性磚紅壤。",
                  B: "錯誤原因：副極地針葉林發生灰化作用形成貧瘠酸性灰壤。",
                  C: "正確原因：溫帶半乾燥草原最利於腐植質累積與聚鈣作用形成黑鈣土。",
                  D: "錯誤原因：熱帶沙漠植被稀少、幾乎無有機質，發育貧瘠荒漠土（鹽鹼化）。"
                }
              }
            },
            {
              id: "geo-g1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "熱帶雨林生態與土壤",
              stem: "巴西亞馬遜雨林區農民常採「砍伐並焚燒雨林」開闢農田或牧場，但往往耕作短短 2 至 3 年後土地就失去地力而被迫棄耕另闢新地。造成此現象的最主要自然地理原因為何？",
              options: [
                { label: "A", text: "雨林區年降水量極低，農作物無法獲得灌溉水源" },
                { label: "B", text: "雨林養分多儲存在植物體內，砍伐後缺乏保護的磚紅壤經暴雨強烈淋溶迅速貧瘠" },
                { label: "C", text: "雨林區冬季結冰期長達半年，導致土壤永久凍土化" },
                { label: "D", text: "雨林區表土為深厚黑鈣土，因鈣質過多導致農作物枯死" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：熱帶雨林高溫多雨，有機質分解極快且淋溶劇烈，絕大部分養分循環儲存於茂密植被中，表土本身十分貧瘠。",
                  "步驟 2：焚林短暫提供的草木灰養分在 2~3 年內即被強降雨沖刷淋失，裸露磚紅壤硬化貧瘠而無法續耕。"
                ],
                conceptBasis: "熱帶雨林養分循環特性、磚紅壤強淋溶與燒墾地力迅速耗竭。",
                optionAnalysis: {
                  A: "錯誤原因：熱帶雨林年降水量高達 2,000 mm 以上，絕不缺水。",
                  B: "正確原因：準確說明雨林養分庫在植被而非土壤，以及暴雨淋溶致地力速衰。",
                  C: "錯誤原因：亞馬遜位於赤道低緯度，終年高溫無結冰與凍土。",
                  D: "錯誤原因：雨林土壤為酸性磚紅壤，非黑鈣土。"
                }
              }
            },
            {
              id: "geo-g1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "自然景觀帶分布",
              stem: "若沿著東經 20° 經線由赤道向北走到北極圈，在不考慮山地地形干擾下，依序經過的典型水平自然景觀帶最可能為下列何者？",
              options: [
                { label: "A", text: "熱帶雨林 → 熱帶莽原 → 熱帶沙漠 → 地中海硬葉林 → 溫帶闊葉林 → 副極地針葉林" },
                { label: "B", text: "熱帶沙漠 → 熱帶雨林 → 副極地針葉林 → 溫帶闊葉林 → 地中海硬葉林" },
                { label: "C", text: "熱帶雨林 → 溫帶闊葉林 → 熱帶沙漠 → 熱帶莽原 → 副極地針葉林" },
                { label: "D", text: "副極地針葉林 → 溫帶草原 → 熱帶沙漠 → 熱帶雨林" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：東經 20° 貫穿非洲中部至北歐，由赤道（0°）向北依序經過剛果盆地（熱帶雨林）、熱帶莽原、撒哈拉（熱帶沙漠）。",
                  "步驟 2：跨越地中海（30°–40°N 硬葉林）進入歐洲（溫帶闊葉林）與斯堪地那維亞高緯度（副極地針葉林）。"
                ],
                conceptBasis: "由赤道至極地因太陽輻射與行星風系驅動之緯度地帶性自然景觀帶序列。",
                optionAnalysis: {
                  A: "正確原因：完全符合非洲—歐洲沿 20°E 自赤道向北極圈的緯度自然帶序列。",
                  B: "錯誤原因：赤道起點應為熱帶雨林而非熱帶沙漠，且針葉林緯度高於闊葉林。",
                  C: "錯誤原因：溫帶闊葉林不可能出現在熱帶沙漠與莽原之南。",
                  D: "錯誤原因：順序完全顛倒（由北向南而非由赤道向北）。"
                }
              }
            },
            {
              id: "geo-g1-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "山地垂直帶與雪線",
              stem: "喜馬拉雅山脈橫亙於南亞與青藏高原之間，研究發現其「南坡（迎向印度洋）」的終年積雪下限（雪線）海拔約 4,500 公尺，反而明顯低於氣溫更冷的「北坡（背向印度洋，雪線約 5,800 公尺）」。造成南坡雪線較低的最主要原因為何？",
              options: [
                { label: "A", text: "南坡緯度較高、日照時數短，氣溫遠低於北坡" },
                { label: "B", text: "南坡基岩為深色玄武岩，吸熱能力弱於北坡" },
                { label: "C", text: "北坡受到強烈海風吹襲，導致積雪全被吹落山谷" },
                { label: "D", text: "南坡為西南季風迎風坡，豐沛的地形降雪量遠超過高溫融雪量" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：雪線高度取決於「氣溫（融雪）」與「降雪量（補給）」兩者平衡。",
                  "步驟 2：喜馬拉雅山南坡雖緯度略低且為向陽坡（較暖），但迎向印度洋暖濕西南季風，降雪補給極度豐沛，遠壓過北坡背風乾燥區，故雪線反而較低。"
                ],
                conceptBasis: "山地雪線高度受氣溫與迎風坡降水量雙重因子控制之地理機制。",
                optionAnalysis: {
                  A: "錯誤原因：南坡緯度低於北坡且為北半球向陽坡，氣溫實比北坡溫暖。",
                  B: "錯誤原因：玄武岩深色反而吸熱能力更強，且喜馬拉雅山非玄武岩地形。",
                  C: "錯誤原因：北坡位於青藏高原內陸背風側，並無強烈海風。",
                  D: "正確原因：豐沛的迎風坡地形降雪補給是喜馬拉雅山南坡雪線低於北坡的決定性因素。"
                }
              }
            },
            {
              id: "geo-g1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 合理化公式尖峰流量計算",
              stem: "[超綱延伸] 都市防洪工程採用合理化公式 Q ＝ (1 / 3.6) × C × I × A 估算集水區暴雨尖峰流量。某面積 A ＝ 3 平方公里的丘陵集水區，開發前為天然林地（逕流係數 C ＝ 0.25），開發為高密度園區後逕流係數增至 C ＝ 0.75。若發生降雨強度 I ＝ 72 mm/hr 的豪雨，則開發後的尖峰流量比開發前增加了多少 m³/s？",
              options: [
                { label: "A", text: "15 m³/s" },
                { label: "B", text: "60 m³/s" },
                { label: "C", text: "45 m³/s" },
                { label: "D", text: "30 m³/s" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算開發前尖峰流量 Q₁ ＝ (1 / 3.6) × 0.25 × 72 × 3 ＝ 0.25 × 20 × 3 ＝ 15 m³/s。",
                  "步驟 2：計算開發後尖峰流量 Q₂ ＝ (1 / 3.6) × 0.75 × 72 × 3 ＝ 0.75 × 20 × 3 ＝ 45 m³/s。",
                  "步驟 3：尖峰流量增加量 ΔQ ＝ 45 − 15 ＝ 30 m³/s。"
                ],
                conceptBasis: "[超綱延伸] 水文合理化公式（Q ＝ (1/3.6)CIA）與土地利用改變對防洪流量影響。",
                optionAnalysis: {
                  A: "錯誤原因：15 m³/s 是開發前的原始尖峰流量，非增加量。",
                  B: "錯誤原因：誤將開發前後流量相加（15 + 45 ＝ 60）。",
                  C: "錯誤原因：45 m³/s 是開發後的總尖峰流量，忘記扣除開發前流量。",
                  D: "正確原因：開發後 45 m³/s 減去開發前 15 m³/s，淨增加 30 m³/s。"
                }
              }
            }
          ]
        },
        {
          id: "g1-2-u3",
          gradeId: "g1",
          gradeLabel: "高一",
          semesterId: "g1-2",
          semesterLabel: "一下",
          bookLabel: "必修地理一",
          track: "必修",
          code: "Ch6",
          title: "人口成長、人口轉型與人口移動",
          subtitle: "人口自然／社會增加、人口轉型模式（DTM）、人口金字塔、扶養比與高齡化、推拉理論與空間擴散",
          examTags: ["學測必考", "人口轉型模式", "人口金字塔", "扶養比與少子高齡化", "推拉理論"],
          summary:
            "掌握人口成長的自然增加與社會增加公式，熟練人口轉型模式五階段（高穩定→早期擴張→晚期擴張→低穩定→負成長）的演變動力，判讀不同型態的人口金字塔並計算扶養比、老化指數與人口紅利，並以推拉理論與空間擴散分析國內外人口遷移現象。",
          lessons: {
            basic: {
              focus: "熟練人口自然／社會／總增加率計算，以及幼年、老年與總扶養比的定義與意義",
              keyPoints: [
                {
                  heading: "人口成長指標：自然增加率與社會增加率",
                  content:
                    "人口總變動由兩股力量決定：① 自然增加率 ＝ 粗出生率 − 粗死亡率（單位常用千分比 ‰）；② 社會增加率 ＝ 移入率 − 移出率。人口總增加率 ＝ 自然增加率 ＋ 社會增加率。臺灣已於 2020 年起進入「生不如死」的自然負成長時代，都會區人口增長高度依賴國內外社會移入。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>人口總增加率</mtext><mo>=</mo><mo>(</mo><mtext>出生率</mtext><mo>−</mo><mtext>死亡率</mtext><mo>)</mo><mo>+</mo><mo>(</mo><mtext>移入率</mtext><mo>−</mo><mtext>移出率</mtext><mo>)</mo></mrow></math>',
                  svgCaption: "人口總成長的四項核心因子（出生、死亡、移入、移出）交互影響架構",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人口自然增加與社會增加結構圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-2-u3-b1-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="geo-g1-2-u3-b1-out" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="172" y="96" width="136" height="68" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><rect x="28" y="54" width="108" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><rect x="28" y="162" width="108" height="44" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><rect x="344" y="54" width="108" height="44" rx="8" fill="#fff1f2" stroke="#dc2626" stroke-width="1.5"/><rect x="344" y="162" width="108" height="44" rx="8" fill="#fff1f2" stroke="#dc2626" stroke-width="1.5"/><line x1="136" y1="84" x2="170" y2="112" stroke="#059669" stroke-width="2" marker-end="url(#geo-g1-2-u3-b1-in)"/><line x1="136" y1="176" x2="170" y2="148" stroke="#059669" stroke-width="2" marker-end="url(#geo-g1-2-u3-b1-in)"/><line x1="308" y1="112" x2="342" y2="84" stroke="#dc2626" stroke-width="2" marker-end="url(#geo-g1-2-u3-b1-out)"/><line x1="308" y1="148" x2="342" y2="176" stroke="#dc2626" stroke-width="2" marker-end="url(#geo-g1-2-u3-b1-out)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">人口成長兩大動力：自然增加 ＋ 社會增加</text><text x="82" y="80" font-weight="700" fill="#065f46">＋ 出生人口</text><text x="82" y="188" font-weight="700" fill="#065f46">＋ 移入人口</text><text x="240" y="124" font-size="12.5" font-weight="700" fill="#1d4ed8">區域總人口</text><text x="240" y="146" font-size="10.5" fill="#1e3a8a">自然＋社會增減</text><text x="398" y="80" font-weight="700" fill="#b91c1c">− 死亡人口</text><text x="398" y="188" font-weight="700" fill="#b91c1c">− 移出人口</text><text x="240" y="236" font-size="11" fill="#475569">自然增加率＝出生率−死亡率；社會增加率＝移入率−移出率（皆常用千分比 ‰）</text></g></svg>'
                },
                {
                  heading: "人口年齡結構、扶養比與老化指數",
                  content:
                    "依年齡分為幼年人口（0–14 歲）、青壯年／工作年齡人口（15–64 歲）與老年人口（65 歲以上）。總扶養比 ＝ (幼年 ＋ 老年) ÷ 青壯年 × 100%，反映每 100 名青壯年須撫養的依賴人口數。當 65 歲以上人口占比達 7% 為高齡化社會、14% 為高齡社會、20% 為超高齡社會（臺灣 2025 年邁入超高齡社會）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>扶養比</mtext><mo>=</mo><mfrac><mrow><msub><mi>P</mi><mrow><mn>0</mn><mo>–</mo><mn>14</mn></mrow></msub><mo>+</mo><msub><mi>P</mi><mrow><mn>65</mn><mo>+</mo></mrow></msub></mrow><msub><mi>P</mi><mrow><mn>15</mn><mo>–</mo><mn>64</mn></mrow></msub></mfrac><mo>×</mo><mn>100</mn><mo>%</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>老化指數</mtext><mo>=</mo><mfrac><msub><mi>P</mi><mrow><mn>65</mn><mo>+</mo></mrow></msub><msub><mi>P</mi><mrow><mn>0</mn><mo>–</mo><mn>14</mn></mrow></msub></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "三段年齡人口結構與高齡化（7%）、高齡（14%）、超高齡（20%）社會門檻",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人口三段年齡結構與超高齡社會門檻圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="64" width="60" height="44" rx="4" fill="#fcd34d" stroke="#d97706"/><rect x="94" y="64" width="272" height="44" rx="4" fill="#86efac" stroke="#16a34a"/><rect x="366" y="64" width="80" height="44" rx="4" fill="#fca5a5" stroke="#dc2626"/><rect x="34" y="142" width="126" height="58" rx="8" fill="#fefce8" stroke="#ca8a04"/><rect x="177" y="142" width="126" height="58" rx="8" fill="#fff7ed" stroke="#ea580c"/><rect x="320" y="142" width="126" height="58" rx="8" fill="#fff1f2" stroke="#dc2626"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">三段年齡結構與聯合國高齡化標準（65 歲以上占比）</text><text x="64" y="54" font-size="10.5" fill="#92400e">0–14歲</text><text x="230" y="54" font-size="10.5" fill="#15803d">15–64 歲（青壯年勞動力）</text><text x="406" y="54" font-size="10.5" fill="#b91c1c">65歲+</text><text x="64" y="90" font-weight="700" fill="#78350f">幼年</text><text x="230" y="90" font-weight="700" fill="#14532d">扶養比的分母（人口紅利主體）</text><text x="406" y="90" font-weight="700" fill="#991b1b">老年</text><text x="97" y="166" font-weight="700" fill="#a16207">高齡化社會</text><text x="97" y="186" font-weight="700" fill="#ca8a04">≥ 7%（臺1993）</text><text x="240" y="166" font-weight="700" fill="#c2410c">高齡社會</text><text x="240" y="186" font-weight="700" fill="#ea580c">≥ 14%（臺2018）</text><text x="383" y="166" font-weight="700" fill="#b91c1c">超高齡社會</text><text x="383" y="186" font-weight="700" fill="#dc2626">≥ 20%（臺2025）</text><text x="240" y="236" font-size="11" fill="#475569">老化指數 ＞ 100% 代表老年人口已超越幼年人口（臺灣 2017 年已突破 100%）</text></g></svg>'
                }
              ],
              quickCheck:
                "扶養比分母永遠是「15–64 歲青壯年」而非總人口！老化指數分母是「0–14 歲幼年人口」。"
            },
            standard: {
              focus: "熟練人口轉型模式（DTM）各階段出生／死亡率演變，並能判讀擴張型、靜止型與縮減型人口金字塔",
              keyPoints: [
                {
                  heading: "人口轉型模式（Demographic Transition Model）",
                  content:
                    "隨經濟醫療進步，各國人口成長依序經歷五階段：① 高穩定（高生高死，成長緩）；② 早期擴張（醫療衛生改善使死亡率驟降、出生率仍高，人口爆炸）；③ 晚期擴張（都市化與教育提升使出生率下降，成長減緩）；④ 低穩定（低生低死，趨於零成長）；⑤ 負成長（出生率低於死亡率，如日、韓、臺、德）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>階段二：死亡率先降 → 人口激增</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>階段五：出生率 &lt; 死亡率 → 負成長</mtext></mrow></math>',
                  svgCaption: "人口轉型模式五階段中粗出生率（藍線）、粗死亡率（紅線）與自然增加幅度變化",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人口轉型模式五階段曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="48" y1="196" x2="444" y2="196" stroke="#334155" stroke-width="1.6"/><line x1="126" y1="46" x2="126" y2="196" stroke="#cbd5e1" stroke-dasharray="3 3"/><line x1="206" y1="46" x2="206" y2="196" stroke="#cbd5e1" stroke-dasharray="3 3"/><line x1="286" y1="46" x2="286" y2="196" stroke="#cbd5e1" stroke-dasharray="3 3"/><line x1="366" y1="46" x2="366" y2="196" stroke="#cbd5e1" stroke-dasharray="3 3"/><path d="M54,76 L196,80 Q244,108 286,154 L366,162 Q408,172 438,180" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M54,82 L126,84 Q166,136 206,154 L366,160 Q406,158 438,154" fill="none" stroke="#dc2626" stroke-width="2.6"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">人口轉型模式（DTM）五階段演變曲線</text><text x="88" y="64" font-weight="700" fill="#334155">①高穩定</text><text x="166" y="64" font-weight="700" fill="#059669">②早擴張</text><text x="246" y="64" font-weight="700" fill="#0f766e">③晚擴張</text><text x="326" y="64" font-weight="700" fill="#1d4ed8">④低穩定</text><text x="406" y="64" font-weight="700" fill="#be123c">⑤負成長</text><text x="166" y="114" font-weight="700" fill="#2563eb">出生率</text><text x="166" y="168" font-weight="700" fill="#dc2626">死亡率</text><text x="246" y="138" font-weight="700" fill="#059669">自然增加</text><text x="406" y="144" font-weight="700" fill="#be123c">生&lt;死</text><text x="88" y="214" fill="#64748b">原始農業</text><text x="166" y="214" fill="#64748b">撒哈拉以南</text><text x="246" y="214" fill="#64748b">印度・東南亞</text><text x="326" y="214" fill="#64748b">美・法</text><text x="406" y="214" fill="#be123c">臺・日・韓</text><text x="240" y="242" font-size="11" fill="#475569">早期擴張人口暴增的關鍵是「死亡率率先驟降」（疫苗、衛生與糧食改善）</text></g></svg>'
                },
                {
                  heading: "三類人口金字塔與空間遷移推拉理論",
                  content:
                    "人口金字塔以橫軸呈男女比例、縱軸呈五歲年齡組：① 擴張型（底寬頂尖）：高出生率、幼年多（如奈及利亞）；② 靜止型（鍾形／矩形）：出生率平穩（如美國）；③ 縮減型（底窄中寬、倒金字塔）：少子高齡化（如臺灣、日本）。人口移動受「原居地推力（低薪、戰亂、災害）」與「移入地拉力（就業、教育、治安）」及「中間障礙（距離、簽證、費用）」共同驅動。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>人口遷移決策</mtext><mo>=</mo><mtext>移入地拉力</mtext><mo>+</mo><mtext>原居地推力</mtext><mo>−</mo><mtext>中間障礙</mtext></mrow></math>',
                  svgCaption: "擴張型（底寬）、靜止型（直筒）與縮減型（底窄彈頭）三種典型人口金字塔比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三類人口金字塔型態比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="136" height="162" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><polygon points="88,78 44,182 132,182" fill="#6ee7b7" stroke="#047857" stroke-width="1.6"/><line x1="88" y1="76" x2="88" y2="184" stroke="#065f46" stroke-width="1.2"/><rect x="172" y="44" width="136" height="162" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><path d="M240,78 Q272,88 274,182 L206,182 Q208,88 240,78 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.6"/><line x1="240" y1="76" x2="240" y2="184" stroke="#1e3a8a" stroke-width="1.2"/><rect x="324" y="44" width="136" height="162" rx="8" fill="#fff1f2" stroke="#dc2626" stroke-width="1.5"/><path d="M392,78 Q428,96 426,132 L408,182 L376,182 L358,132 Q356,96 392,78 Z" fill="#fda4af" stroke="#be123c" stroke-width="1.6"/><line x1="392" y1="76" x2="392" y2="184" stroke="#9f1239" stroke-width="1.2"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">三種典型人口金字塔（左男／右女，下幼／上老）</text><text x="88" y="64" font-size="12" font-weight="700" fill="#065f46">擴張型（金字塔）</text><text x="88" y="198" fill="#047857">高出生・幼年比高</text><text x="240" y="64" font-size="12" font-weight="700" fill="#1d4ed8">靜止型（鐘形）</text><text x="240" y="198" fill="#1e3a8a">結構穩定・成長平緩</text><text x="392" y="64" font-size="12" font-weight="700" fill="#be123c">縮減型（倒金字塔）</text><text x="392" y="198" fill="#9f1239">少子高齡（臺灣現況）</text><text x="240" y="238" font-size="11" fill="#475569">若金字塔中段（20–40 歲）明顯外凸或單側偏多，多反映「大量青壯年移工／就業移入」</text></g></svg>'
                }
              ],
              quickCheck:
                "看到金字塔「20–40 歲男性大幅突出」→ 波斯灣產油國（卡達、阿聯）外籍男移工，或礦區／科學園區移入；「中段大幅內凹」→ 偏鄉青壯年外移。"
            },
            advanced: {
              focus: "深度掌握人口紅利與結構轉型、空間擴散類型，以及人口倍增時間（70 法則）與總生育率世代交替推估",
              keyPoints: [
                {
                  heading: "空間擴散（傳染擴散 vs. 階層擴散）與遷移模型",
                  content:
                    "文化、疾病或創新事物隨人群移動而在空間散播稱為「空間擴散」，主要分兩類：① 傳染擴散（擴張式）：由發源地由近而遠、如漣漪般接觸傳播（受距離衰減影響強）；② 階層擴散：跳躍地理距離，先在大型都會中心間傳播，再由大都市往下滲透至中小城鎮（如時尚品牌、跨國連鎖店或高鐵／航空樞紐疫情傳播）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>傳染擴散：距離近優先</mtext><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>階層擴散：大都市 → 中都市 → 鄉鎮</mtext></mrow></math>',
                  svgCaption: "傳染擴散（鄰近距離漸進）與階層擴散（大都市跳躍再下滲）空間路徑比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="傳染擴散與階層擴散空間模式對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g1-2-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="22" y="44" width="206" height="164" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><circle cx="125" cy="130" r="54" fill="none" stroke="#10b981" stroke-width="1.4" stroke-dasharray="4 3"/><circle cx="125" cy="130" r="32" fill="none" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 2"/><circle cx="125" cy="130" r="8" fill="#dc2626"/><rect x="252" y="44" width="206" height="164" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><circle cx="294" cy="108" r="11" fill="#dc2626"/><circle cx="412" cy="108" r="10" fill="#2563eb"/><circle cx="316" cy="172" r="5" fill="#64748b"/><circle cx="394" cy="172" r="5" fill="#64748b"/><path d="M306,104 Q353,78 400,104" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#geo-g1-2-u3-a1-arr)"/><line x1="298" y1="120" x2="313" y2="164" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#geo-g1-2-u3-a1-arr)"/><line x1="408" y1="120" x2="397" y2="164" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 2" marker-end="url(#geo-g1-2-u3-a1-arr)"/><g class="svg-anno" font-size="10.5" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">空間擴散類型：傳染擴散 vs. 階層擴散</text><text x="125" y="64" font-size="12" font-weight="700" fill="#065f46">傳染擴散（距離衰減）</text><text x="125" y="198" fill="#047857">由源頭向鄰近逐層外擴</text><text x="355" y="64" font-size="12" font-weight="700" fill="#1d4ed8">階層擴散（都市層級）</text><text x="294" y="132" font-weight="700" fill="#b91c1c">甲大城</text><text x="412" y="132" font-weight="700" fill="#1d4ed8">乙大城</text><text x="355" y="198" fill="#1e3a8a">大城互傳後再下滲小鎮</text><text x="240" y="238" font-size="11" fill="#475569">高鐵與航空縮短大城市間時間距離，使跨國流行與新興疫病常優先呈現「階層擴散」</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 人口倍增時間（70 法則）與總生育率替代水準",
                  isExtended: true,
                  content:
                    "[超綱延伸] 若某區人口年成長率維持 r%（複利成長），其人口總數翻倍所需的「倍增時間（Doubling Time）」可由 70 法則近似估算：T ≈ 70 ÷ r（年）（源自 ln(2) ≈ 0.693）。另就世代交替而言，已開發國家因嬰幼兒存活率高，總生育率（TFR）須達「2.1 人／婦女」才足以維持長期人口不縮減（稱人口替代水準）；臺灣近年 TFR 已低於 1.0，加速人口結構收縮。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>T</mi><mtext>倍增</mtext></msub><mo>≈</mo><mfrac><mn>70</mn><mrow><mi>r</mi><mspace width="0.2em"/><mo>(</mo><mo>%</mo><mo>)</mo></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>人口替代水準 TFR</mtext><mo>≈</mo><mn>2.1</mn></mrow></math>',
                  svgCaption: "[超綱延伸] 人口年成長率 r (%) 與倍增時間 T ≈ 70/r 的反比曲線示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="人口倍增時間70法則曲線示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="68" y1="196" x2="432" y2="196" stroke="#334155" stroke-width="1.6"/><line x1="68" y1="196" x2="68" y2="48" stroke="#334155" stroke-width="1.6"/><path d="M104,64 Q166,136 240,160 Q320,174 416,180" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="104" cy="64" r="4.5" fill="#dc2626"/><circle cx="196" cy="144" r="4.5" fill="#2563eb"/><circle cx="316" cy="172" r="4.5" fill="#059669"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 人口倍增時間（70 法則：T ≈ 70 ÷ r%）</text><text x="58" y="60" text-anchor="end" font-size="10.5" fill="#334155">年數 T</text><text x="430" y="214" text-anchor="end" font-size="10.5" fill="#334155">年成長率 r (%)</text><text x="156" y="68" font-weight="700" fill="#dc2626">r = 1% → 70 年倍增</text><text x="248" y="138" font-weight="700" fill="#1d4ed8">r = 2% → 35 年倍增</text><text x="358" y="162" font-weight="700" fill="#047857">r = 3.5% → 20 年</text><text x="104" y="214" text-anchor="middle" fill="#475569">1%</text><text x="196" y="214" text-anchor="middle" fill="#475569">2%</text><text x="316" y="214" text-anchor="middle" fill="#475569">3.5%</text><text x="240" y="242" text-anchor="middle" font-size="11" fill="#475569">成長率看似僅 2%～3%，但在複利效應下短短二、三十年人口就會暴增一倍</text></g></svg>'
                }
              ],
              quickCheck:
                "70 法則記得先轉成百分比 r%：年成長率 20‰ ＝ 2% → 倍增時間 70 ÷ 2 ＝ 35 年，千萬別拿 70 ÷ 20！"
            }
          },
          confusions: [
            {
              title: "人口自然成長停止 vs. 總人口停止成長",
              compareTable: {
                headers: ["比較概念", "判斷公式", "臺灣實例與考題陷阱"],
                rows: [
                  ["自然負成長", "出生人數 ＜ 死亡人數（自然增加率 ＜ 0）", "臺灣自 2020 年起持續生不如死"],
                  ["社會正成長", "移入人數 ＞ 移出人數（社會增加率 ＞ 0）", "桃園市、新竹縣市因就業拉力呈顯著社會正成長"],
                  ["總人口成長", "自然增加 ＋ 社會增加 ＞ 0", "即使自然負成長，若大量移入超過自然減少，該縣市總人口仍可能成長"]
                ]
              },
              trapAlert:
                "某都市「出生率低於死亡率」，不代表「總人口一定減少」！必須同時核對其社會增加（移入減移出）才能判斷總人口增減。"
            },
            {
              title: "人口紅利（扶養比低）vs. 人口負債（扶養比高）",
              compareTable: {
                headers: ["階段特徵", "年齡結構與扶養比", "經濟社會影響"],
                rows: [
                  ["人口紅利期", "青壯年（15–64 歲）占比高（＞65%），總扶養比低於 50%", "勞動力充沛、儲蓄率高，經濟高速起飛（如 1980–2010 年代臺灣）"],
                  ["高齡少子期（紅利消失）", "幼年極少、老年激增，總扶養比回升且以「老年扶養比」為主", "勞動力短缺、長照與年金財務壓力劇增"]
                ]
              },
              trapAlert:
                "扶養比相同（例如都是 50%）的兩個國家，經濟問題可能完全不同：開發中國家是「幼年扶養比高（教育投資壓力）」，已開發國家是「老年扶養比高（長照與醫療壓力）」！"
            }
          ],
          questions: [
            {
              id: "geo-g1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "人口增減率計算",
              stem: "某城市 2025 年的人口統計資料為：粗出生率 7‰、粗死亡率 9‰、移入率 14‰、移出率 8‰。請問該城市當年度的「自然增加率」與「人口總增加率」分別為多少？",
              options: [
                { label: "A", text: "自然增加率 ＋2‰；總增加率 ＋8‰" },
                { label: "B", text: "自然增加率 −2‰；總增加率 ＋4‰" },
                { label: "C", text: "自然增加率 −2‰；總增加率 −8‰" },
                { label: "D", text: "自然增加率 ＋6‰；總增加率 ＋4‰" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：自然增加率 ＝ 粗出生率 − 粗死亡率 ＝ 7‰ − 9‰ ＝ −2‰。",
                  "步驟 2：社會增加率 ＝ 移入率 − 移出率 ＝ 14‰ − 8‰ ＝ ＋6‰。",
                  "步驟 3：人口總增加率 ＝ (−2‰) ＋ (＋6‰) ＝ ＋4‰。"
                ],
                conceptBasis: "人口自然增加率、社會增加率與總增加率之定義與正負號運算。",
                optionAnalysis: {
                  A: "錯誤原因：自然增加率正負顛倒（誤算為 9 − 7 ＝ ＋2‰）。",
                  B: "正確原因：自然增加 −2‰，加上社會增加 ＋6‰，總增加率 ＋4‰。",
                  C: "錯誤原因：社會增加率正負顛倒（誤算為 −6‰）。",
                  D: "錯誤原因：將社會增加率 ＋6‰ 誤當成自然增加率。"
                }
              }
            },
            {
              id: "geo-g1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "扶養比與高齡門檻",
              stem: "某縣市人口結構中，0–14 歲占 12%，15–64 歲占 68%，65 歲以上占 20%。依據聯合國標準，該縣市已屬於哪一階段社會，且其「總扶養比」約為多少？",
              options: [
                { label: "A", text: "高齡社會；32%" },
                { label: "B", text: "超高齡社會；32%" },
                { label: "C", text: "高齡社會；47.1%" },
                { label: "D", text: "超高齡社會；47.1%" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：65 歲以上人口占比達 20%（≥ 20%），已邁入「超高齡社會」。",
                  "步驟 2：總扶養比 ＝ (幼年 12% ＋ 老年 20%) ÷ 青壯年 68% × 100% ＝ 32 ÷ 68 × 100% ≈ 47.1%。"
                ],
                conceptBasis: "超高齡社會（≥20%）標準與總扶養比公式。",
                optionAnalysis: {
                  A: "錯誤原因：20% 已達超高齡社會，且 32% 僅將幼年與老年相加而未除以青壯年 68%。",
                  B: "錯誤原因：32% 未除以青壯年比例 68%。",
                  C: "錯誤原因：高齡社會為 14%～20%，達 20% 即為超高齡社會。",
                  D: "正確原因：65 歲以上達 20% 屬超高齡社會，總扶養比 ＝ 32/68 ≈ 47.1%。"
                }
              }
            },
            {
              id: "geo-g1-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "人口轉型模式判讀",
              stem: "在人口轉型模式（DTM）的第二階段「早期擴張期」，國家總人口呈現爆炸性快速成長。促成此階段人口急劇成長的最關鍵轉變為何？",
              options: [
                { label: "A", text: "公共衛生改善、疫苗普及與糧食供給穩定，使粗死亡率率先大幅下降，而粗出生率仍維持高檔" },
                { label: "B", text: "政府發放高額生育補助，導致粗出生率由 20‰ 飆升至 50‰" },
                { label: "C", text: "工業化完成吸引大量外國青壯年移工湧入" },
                { label: "D", text: "粗出生率與粗死亡率同時大幅下降至 10‰ 以下" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：第一階段高穩定為高出生、高死亡；進入第二階段時，醫療防疫與營養改善使嬰幼兒與整體「死亡率率先驟降」。",
                  "步驟 2：但傳統多子多孫觀念尚未改變，出生率維持高檔，兩者拉開巨大剪刀差造成人口快速膨脹。"
                ],
                conceptBasis: "人口轉型模式第二階段（早期擴張期）死亡率率先下降的動力機制。",
                optionAnalysis: {
                  A: "正確原因：死亡率驟降而出生率居高不下，是早期擴張期人口暴增的核心原因。",
                  B: "錯誤原因：第二階段出生率是維持原本高檔，並非補助後飆升。",
                  C: "錯誤原因：人口轉型模式僅討論自然增加（出生與死亡），不計國際移工。",
                  D: "錯誤原因：此為第四階段「低穩定」的特徵，人口趨近零成長。"
                }
              }
            },
            {
              id: "geo-g1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "人口金字塔異常判讀",
              stem: "觀察中東產油國「卡達（Qatar）」的人口金字塔，發現其「25 至 44 歲的男性人口條狀圖異常向外大幅突出，長度約為同年齡層女性的 3 至 4 倍」。造成此種特殊金字塔形狀的最主要原因為何？",
              options: [
                { label: "A", text: "當地重男輕女文化極為嚴重，導致新生兒男嬰數量是女嬰的 4 倍" },
                { label: "B", text: "卡達爆發長期戰爭，導致大量女性難民外逃他國" },
                { label: "C", text: "卡達石油經濟與大型基礎建設吸引大批外籍青壯年男性勞工移入" },
                { label: "D", text: "該國男性平均壽命遠高於女性 20 歲以上" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：異常突出僅集中在「25–44 歲青壯年工作年齡層」且高度偏向男性，幼年組男女比例仍接近平衡。",
                  "步驟 2：此為典型「勞力移入型」性別與年齡失衡，反映波斯灣產油國大量引進南亞與東南亞男性建築／能源移工。"
                ],
                conceptBasis: "人口金字塔異常外凸判讀與國際勞力遷移之性別年齡選擇性。",
                optionAnalysis: {
                  A: "錯誤原因：若是出生性別比失衡，異常應出現在底部 0–14 歲幼年組。",
                  B: "錯誤原因：卡達政局穩定無大規模戰爭，且戰爭通常造成青壯年男性減少。",
                  C: "正確原因：大量外籍青壯年男性勞工移入直接造成 25–44 歲男性側大幅突出。",
                  D: "錯誤原因：平均壽命差異會反映在頂部 65 歲以上老年組，而非 25–44 歲。"
                }
              }
            },
            {
              id: "geo-g1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "推拉理論與國內遷移",
              stem: "近年臺灣縣市人口變動呈現「桃園市與新竹縣市持續顯著淨移入，而嘉義縣、雲林縣與屏東縣持續淨移出」的格局。若以人口遷移的「推拉理論」分析，下列何者屬於桃園市與新竹縣市吸引人口移入的『拉力』？",
              options: [
                { label: "A", text: "中南部農業部門就業機會較少且平均薪資較低" },
                { label: "B", text: "高鐵票價昂貴與搬家轉換戶籍的行政成本" },
                { label: "C", text: "科學園區與工業區提供高薪科技就業機會，且房價相對雙北較易負擔" },
                { label: "D", text: "偏鄉醫療資源與高等教育機構相對匱乏" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：推拉理論中，「推力」指原居地促使人們離開的不利條件；「拉力」指移入地吸引人們前往的有利條件；「中間障礙」指遷移過程的阻礙。",
                  "步驟 2：選項 A、D 為原居地推力；選項 B 為中間障礙；選項 C 才是移入地（桃竹）的拉力。"
                ],
                conceptBasis: "人口遷移推拉理論中「原居地推力」、「移入地拉力」與「中間障礙」的區分。",
                optionAnalysis: {
                  A: "錯誤原因：屬於原居地（中南部農業縣）的「推力」。",
                  B: "錯誤原因：屬於遷移過程中的「中間障礙」。",
                  C: "正確原因：高薪就業與相對可負擔居住條件屬於移入地（桃竹）的「拉力」。",
                  D: "錯誤原因：屬於原居地（偏鄉）的「推力」。"
                }
              }
            },
            {
              id: "geo-g1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "空間擴散類型判別",
              stem: "某跨國精品咖啡品牌進軍臺灣市場時，首店選擇設於臺北市信義區，隨後依序跳躍展店至臺中市七期與高雄市巨蛋商圈，最後才逐步在彰化、嘉義與屏東等中小城市設立門市。此種展店空間順序屬於哪一種空間擴散類型？",
              options: [
                { label: "A", text: "階層擴散" },
                { label: "B", text: "傳染擴散" },
                { label: "C", text: "遷移擴散" },
                { label: "D", text: "隨機擴散" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：品牌並非從臺北沿鄰近縣市（基隆、桃園、新竹）逐一往外擴張，而是直接跳躍地理距離優先進駐大都會（臺北→臺中→高雄）。",
                  "步驟 2：依照都市規模層級「由大都市傳向大都市，再向下滲透至中小城市」，為典型「階層擴散」。"
                ],
                conceptBasis: "空間擴散中階層擴散與傳染擴散的空間特徵辨析。",
                optionAnalysis: {
                  A: "正確原因：依都市層級跳躍展店（北→中→高→中小城市）為標準階層擴散。",
                  B: "錯誤原因：傳染擴散強調距離鄰近優先（如臺北→桃園→新竹漸進往南）。",
                  C: "錯誤原因：遷移擴散指發源地已放棄原有據點而整體搬遷至新地，但臺北門市仍持續營業。",
                  D: "錯誤原因：展店明顯依循都市規模與消費力排序，非隨機分布。"
                }
              }
            },
            {
              id: "geo-g1-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "人口紅利與結構轉折",
              stem: "經濟學與人口地理學稱「工作年齡人口（15–64 歲）占總人口比例高、總扶養比低於 50%」的時期為「人口紅利期」。關於臺灣人口結構轉折與人口紅利消失的敘述，下列何者最正確？",
              options: [
                { label: "A", text: "少子化會使幼年扶養比下降，因此臺灣的人口紅利期將無限期延長" },
                { label: "B", text: "臺灣雖曾受惠於低扶養比的人口紅利，但隨著戰後嬰兒潮步入 65 歲以上，老年扶養比急升導致紅利逐步消失" },
                { label: "C", text: "人口紅利期結束代表臺灣的幼年人口比例已突破 40%" },
                { label: "D", text: "提高法定退休年齡與引進技術移工會使總扶養比進一步惡化" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：臺灣 1950–1960 年代的戰後嬰兒潮世代在過去數十年撐起龐大青壯年勞動力，加上生育率下降，造就極低扶養比的人口紅利。",
                  "步驟 2：近年該批龐大世代陸續跨越 65 歲門檻，分母（青壯年）縮小、分子（老年）劇增，使扶養比快速攀升、人口紅利結束。"
                ],
                conceptBasis: "戰後嬰兒潮老化、扶養比反轉與人口紅利消失之人口結構動力。",
                optionAnalysis: {
                  A: "錯誤原因：少子化短期雖壓低幼年扶養比，但中長期使勞動力補充枯竭且老年占比飆升，反而加速人口紅利終結。",
                  B: "正確原因：準確指出戰後嬰兒潮步入老年是臺灣人口紅利結束與扶養比急升的結構核心。",
                  C: "錯誤原因：臺灣幼年人口占比已跌至 12% 左右且持續下降，非突破 40%。",
                  D: "錯誤原因：延後退休與引進青壯年移工可擴大實際勞動力分母，有助「緩解」扶養壓力。"
                }
              }
            },
            {
              id: "geo-g1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 70 法則人口倍增估算",
              stem: "[超綱延伸] 撒哈拉以南某開發中國家目前處於人口轉型第二階段，其粗出生率為 35‰、粗死亡率為 10‰（社會增加率為 0）。若該國維持此人口自然增加率不變，依據「70 法則」估算，該國總人口大約經過多少年後將會增加為目前的 2 倍？",
              options: [
                { label: "A", text: "2.8 年" },
                { label: "B", text: "70 年" },
                { label: "C", text: "35 年" },
                { label: "D", text: "28 年" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：先求自然增加率 ＝ 35‰ − 10‰ ＝ 25‰。",
                  "步驟 2：將千分比換算為百分比：25‰ ＝ 2.5%。",
                  "步驟 3：套用 70 法則：倍增時間 T ≈ 70 ÷ 2.5 ＝ 28 年。"
                ],
                conceptBasis: "[超綱延伸] 人口倍增時間 70 法則（T ≈ 70 / r%）與千分比轉百分比運算。",
                optionAnalysis: {
                  A: "錯誤原因：忘記將 25‰ 轉換為百分比 2.5%，誤直接以 70 ÷ 25 ＝ 2.8 年。",
                  B: "錯誤原因：誤用 1%（70 ÷ 1 ＝ 70 年）計算。",
                  C: "錯誤原因：誤用 2%（70 ÷ 2 ＝ 35 年）計算。",
                  D: "正確原因：25‰ ＝ 2.5%，70 ÷ 2.5 ＝ 28 年。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
