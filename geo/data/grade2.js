window.GEO_DATA_G2 = {
  gradeId: "g2",
  gradeLabel: "高二必修地理",
  semesters: [
    {
      semesterId: "g2-1",
      semesterLabel: "二上",
      bookTitle: "必修地理二：產業、聚落都市與交通",
      units: [
        {
          id: "g2-1-u1",
          gradeId: "g2",
          gradeLabel: "高二",
          semesterId: "g2-1",
          semesterLabel: "二上",
          bookLabel: "必修地理二",
          track: "必修",
          code: "Ch1",
          title: "農業與第一級產業區位",
          subtitle: "邱念圈競租理論、世界農業類型、綠色革命、農企業與糧食安全",
          examTags: ["學測必考", "邱念圈", "農業區位", "糧食安全"],
          summary:
            "解析農業區位受自然條件與市場運費的雙重制約，掌握邱念圈競租模型、集約與粗放農業分類、綠色革命與農企業化轉型，並評估全球糧食安全與環境永續挑戰。",
          lessons: {
            basic: {
              focus: "認識農業區位自然與人文因子、集約／粗放分類，以及邱念圈同心圓結構",
              keyPoints: [
                {
                  heading: "邱念圈（von Thünen Model）同心圓農業區位",
                  content:
                    "德國學者邱念假設均質孤立國與單一中心市場，農民追求最大純收益（地租）。距離市場越近、運費率越高或越易腐壞的農產品（如鮮乳、蔬菜）位於內圈；運費率低、耐儲運且需廣大土地的粗放畜牧業則位於最外圈。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>R</mi><mo>=</mo><mi>E</mi><mo>(</mo><mi>p</mi><mo>−</mo><mi>a</mi><mo>)</mo><mo>−</mo><mi>E</mi><mi>f</mi><mi>k</mi></mrow></math>',
                  svgCaption: "邱念孤立國四圈帶同心圓配置：由市場向外呈現集約度遞減",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="邱念圈農業區位同心圓示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u1-b1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="155" cy="138" r="102" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><circle cx="155" cy="138" r="76" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><circle cx="155" cy="138" r="50" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/><circle cx="155" cy="138" r="24" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="155" cy="138" r="7" fill="#b91c1c"/><line x1="162" y1="138" x2="262" y2="138" stroke="#334155" stroke-width="1.4" stroke-dasharray="3 2" marker-end="url(#geo-g2-1-u1-b1-arr)"/><rect x="282" y="48" width="178" height="174" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">邱念圈：距離市場遠近與農業圈帶分布</text><text x="155" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">市場</text><text x="155" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">1.酪農蔬果</text><text x="155" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">2.林業薪柴</text><text x="155" y="51" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">3.穀物輪作</text><text x="155" y="228" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">4.粗放畜牧</text><text x="371" y="72" text-anchor="middle" font-weight="700" fill="#1e293b">各圈帶核心特徵</text><text x="294" y="98" fill="#dc2626">● 內圈：易腐、運費率高</text><text x="294" y="124" fill="#059669">● 次圈：林木體積重運費高</text><text x="294" y="150" fill="#15803d">● 中圈：穀物耐儲、集約降</text><text x="294" y="176" fill="#b45309">● 外圈：地租低、需大面積</text><text x="294" y="204" fill="#475569">距離增 → 運費升、地租降</text></g></svg>'
                },
                {
                  heading: "世界主要農業系統：集約與粗放、自給與商業",
                  content:
                    "農業依單位面積投入（勞力、資本、技術）分為集約與粗放，依產出目的分為自給與商業。例如東亞稻作屬「勞力集約自給／半商業」，荷蘭溫室花卉屬「資本集約商業」，美加小麥帶與澳洲牧羊屬「機械粗放商業」。",
                  formula: "集約度 ＝ (勞力 ＋ 資本 ＋ 技術投入) ÷ 耕地面積",
                  svgCaption: "農業四大象限矩陣：投入集約度與商品化程度對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="世界農業系統四象限分類圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u1-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="54" y="42" width="184" height="90" rx="6" fill="#eff6ff" stroke="#93c5fd"/><rect x="242" y="42" width="184" height="90" rx="6" fill="#f0fdf4" stroke="#86efac"/><rect x="54" y="136" width="184" height="90" rx="6" fill="#fefce8" stroke="#fde047"/><rect x="242" y="136" width="184" height="90" rx="6" fill="#fff7ed" stroke="#fdba74"/><line x1="240" y1="234" x2="240" y2="34" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-b2-arr)"/><line x1="42" y1="134" x2="442" y2="134" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-b2-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">世界農業系統四象限分類</text><text x="240" y="250" font-size="10.5" fill="#475569">← 粗放（低投入）　　　橫軸：商業化程度　　　集約（高投入） →</text><text x="146" y="70" font-weight="700" fill="#1d4ed8">集約自給農業</text><text x="146" y="94" fill="#334155">亞洲水稻種植</text><text x="146" y="116" font-size="10" fill="#64748b">精耕細作、勞力密集</text><text x="334" y="70" font-weight="700" fill="#15803d">集約商業農業</text><text x="334" y="94" fill="#334155">荷蘭酪農／溫室花卉</text><text x="334" y="116" font-size="10" fill="#64748b">資本與科技高度密集</text><text x="146" y="164" font-weight="700" fill="#a16207">粗放自給農業</text><text x="146" y="188" fill="#334155">熱帶游耕／乾燥游牧</text><text x="146" y="210" font-size="10" fill="#64748b">土地廣、單產偏低</text><text x="334" y="164" font-weight="700" fill="#c2410c">粗放商業農業</text><text x="334" y="188" fill="#334155">美加商業穀物／放牧</text><text x="334" y="210" font-size="10" fill="#64748b">機械化、規模經濟</text></g></svg>'
                }
              ],
              quickCheck:
                "邱念圈的核心動力是「運費」與「地租競價」；當冷藏運輸與公路普及後，鮮奶蔬果圈會大幅向外擴張。"
            },
            standard: {
              focus: "掌握邱念圈競租直線交點、交通改良變形，以及熱帶栽培業與綠色革命的雙面影響",
              keyPoints: [
                {
                  heading: "邱念圈競租曲線與交點決策",
                  content:
                    "每種作物的地租線 R(k) 為負斜率直線，截距為市場處最大淨收益 E(p − a)，斜率絕對值為單位距離總運費 Ef。農民在任一距離 k 皆選擇地租最高者，兩直線交點即為農業圈帶的轉換邊界。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>k</mi><mo>*</mo></msup><mo>=</mo><mfrac><mrow><msub><mi>R</mi><mrow><mn>0</mn><mo>,</mo><mi>A</mi></mrow></msub><mo>−</mo><msub><mi>R</mi><mrow><mn>0</mn><mo>,</mo><mi>B</mi></mrow></msub></mrow><mrow><msub><mi>t</mi><mi>A</mi></msub><mo>−</mo><msub><mi>t</mi><mi>B</mi></msub></mrow></mfrac></mrow></math>',
                  svgCaption: "三種作物地租隨距離遞減折線與最適土地利用分界",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="邱念圈競租曲線與交點圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="206" x2="444" y2="206" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-s1-arr)"/><line x1="60" y1="206" x2="60" y2="36" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-s1-arr)"/><line x1="60" y1="54" x2="188" y2="206" stroke="#dc2626" stroke-width="2.2"/><line x1="60" y1="98" x2="310" y2="206" stroke="#16a34a" stroke-width="2.2"/><line x1="60" y1="142" x2="416" y2="206" stroke="#d97706" stroke-width="2.2"/><line x1="118" y1="123" x2="118" y2="206" stroke="#64748b" stroke-dasharray="4 3"/><line x1="234" y1="173" x2="234" y2="206" stroke="#64748b" stroke-dasharray="4 3"/><circle cx="118" cy="123" r="4" fill="#dc2626"/><circle cx="234" cy="173" r="4" fill="#16a34a"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">邱念圈競租直線與交點分界</text><text x="44" y="48" text-anchor="end" font-weight="700" fill="#334155">地租 R</text><text x="436" y="226" text-anchor="end" font-weight="700" fill="#334155">距市場距離 k</text><text x="89" y="226" text-anchor="middle" font-weight="700" fill="#dc2626">蔬果圈</text><text x="176" y="226" text-anchor="middle" font-weight="700" fill="#16a34a">穀物圈</text><text x="325" y="226" text-anchor="middle" font-weight="700" fill="#d97706">畜牧圈</text><text x="128" y="80" fill="#dc2626" font-weight="700">A 蔬果（斜率陡）</text><text x="236" y="128" fill="#16a34a" font-weight="700">B 穀物（斜率中）</text><text x="344" y="168" fill="#b45309" font-weight="700">C 畜牧（斜率緩）</text><text x="118" y="246" text-anchor="middle" font-size="10" fill="#475569">交點 k₁*</text><text x="234" y="246" text-anchor="middle" font-size="10" fill="#475569">交點 k₂*</text></g></svg>'
                },
                {
                  heading: "綠色革命與現代農企業（Agribusiness）",
                  content:
                    "1960 年代綠色革命透過高產矮桿品種（HYV）、化肥、農藥與水利灌溉，大幅提升發展中國家糧食單產；但也引發地下水超抽、土壤鹽鹼化、單一作物基因脆弱與貧富農差距擴大。現代農企業更整合育種、契作、冷鏈物流與全球通路。",
                  formula: "農企業價值鏈 ＝ 育種投入 → 契作量產 → 加工冷鏈 → 跨國零售",
                  svgCaption: "綠色革命投入要素與正負面環境社會衝擊對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="綠色革命投入與衝擊流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u1-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="54" width="128" height="162" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="184" y="96" width="108" height="76" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/><rect x="324" y="48" width="134" height="78" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/><rect x="324" y="144" width="134" height="86" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/><line x1="152" y1="134" x2="180" y2="134" stroke="#475569" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-s2-arr)"/><line x1="292" y1="116" x2="320" y2="88" stroke="#059669" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-s2-arr)"/><line x1="292" y1="152" x2="320" y2="184" stroke="#dc2626" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-s2-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">綠色革命核心投入與雙面效應</text><text x="88" y="80" font-weight="700" fill="#1d4ed8">四大關鍵投入</text><text x="88" y="108" fill="#334155">1. 高產良種(HYV)</text><text x="88" y="134" fill="#334155">2. 化學肥料農藥</text><text x="88" y="160" fill="#334155">3. 大型水利灌溉</text><text x="88" y="186" fill="#334155">4. 農業機械化</text><text x="238" y="128" font-weight="700" fill="#15803d">綠色革命</text><text x="238" y="152" font-size="10" fill="#166534">單位產量倍增</text><text x="391" y="72" font-weight="700" fill="#047857">正面效益</text><text x="391" y="96" font-size="10.5" fill="#065f46">緩解亞洲飢荒</text><text x="391" y="116" font-size="10.5" fill="#065f46">提升糧食自給</text><text x="391" y="168" font-weight="700" fill="#b91c1c">負面代價</text><text x="391" y="192" font-size="10.5" fill="#991b1b">土壤鹽化與污染</text><text x="391" y="214" font-size="10.5" fill="#991b1b">小農負債貧富擴</text></g></svg>'
                }
              ],
              quickCheck:
                "沿著運河或鐵路，邱念圈會拉長成條帶狀；若出現第二個次級市場，則會形成雙中心重疊圈帶。"
            },
            advanced: {
              focus: "分析糧食自給率、糧食里程與碳足跡，並延伸探討全球糧食主權與精準農業",
              keyPoints: [
                {
                  heading: "糧食安全四面向與臺灣糧食自給率結構",
                  content:
                    "FAO 定義糧食安全包含供給量充足（Availability）、經濟與空間可近性（Access）、營養利用（Utilization）與長期穩定性（Stability）。臺灣以熱量計算之綜合糧食自給率約 30%~32%，稻米自給率逾 100%，但小麥、玉米、黃豆高度仰賴進口。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>糧食自給率</mtext><mo>=</mo><mfrac><mtext>國內生產量</mtext><mrow><mtext>國內生產量</mtext><mo>+</mo><mtext>進口量</mtext><mo>−</mo><mtext>出口量</mtext></mrow></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  isExtended: false,
                  svgCaption: "臺灣各類農產自給率結構對比：稻米蔬果高、雜糧飼料極低",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣主要糧食類別自給率長條圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="110" y1="48" x2="110" y2="220" stroke="#334155" stroke-width="1.6"/><line x1="110" y1="220" x2="436" y2="220" stroke="#334155" stroke-width="1.6"/><line x1="360" y1="48" x2="360" y2="220" stroke="#94a3b8" stroke-dasharray="4 3"/><rect x="110" y="60" width="265" height="24" rx="4" fill="#16a34a"/><rect x="110" y="96" width="215" height="24" rx="4" fill="#22c55e"/><rect x="110" y="132" width="165" height="24" rx="4" fill="#0d9488"/><rect x="110" y="168" width="78" height="24" rx="4" fill="#f59e0b"/><rect x="110" y="198" width="12" height="16" rx="3" fill="#dc2626"/><g class="svg-anno" font-size="11"><text x="240" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">臺灣主要糧食類別自給率結構（熱量基準）</text><text x="102" y="76" text-anchor="end" fill="#1e293b">稻米類</text><text x="102" y="112" text-anchor="end" fill="#1e293b">蔬菜水果</text><text x="102" y="148" text-anchor="end" fill="#1e293b">肉類水產</text><text x="102" y="184" text-anchor="end" fill="#1e293b">綜合平均</text><text x="102" y="210" text-anchor="end" fill="#1e293b">小麥黃豆</text><text x="383" y="76" font-weight="700" fill="#15803d">~106%</text><text x="333" y="112" font-weight="700" fill="#15803d">~86%</text><text x="283" y="148" font-weight="700" fill="#0f766e">~66%</text><text x="196" y="184" font-weight="700" fill="#b45309">~31%</text><text x="130" y="210" font-weight="700" fill="#dc2626">&lt;3%</text><text x="360" y="240" text-anchor="middle" font-size="10" fill="#64748b">100% 自給基準線</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 糧食里程、食物體系金融化與精準農業 4.0",
                  content:
                    "[超綱延伸] 糧食里程（Food Miles）雖衡量產地至餐桌的運輸距離，但全生命週期碳排仍須計入溫室加溫與畜牧甲烷（如海運紐西蘭牧草乳製品碳排有時低於寒帶加溫溫室）。精準農業結合遙測 NDVI、無人機變量施肥與物聯網感測，降低水肥浪費並強化氣候韌性。",
                  formula: "全生命週期碳足跡 ＝ 土地利用變化 ＋ 生產排放 ＋ 運輸冷鏈 ＋ 廢棄處理",
                  isExtended: true,
                  svgCaption: "[超綱延伸] 食物生命週期碳排結構與精準農業遙測減碳閉環",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="糧食生命週期碳排與精準農業架構圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="28" y="54" width="120" height="58" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/><rect x="180" y="54" width="120" height="58" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/><rect x="332" y="54" width="120" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><rect x="104" y="156" width="272" height="72" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><line x1="148" y1="83" x2="176" y2="83" stroke="#0f766e" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-a2-arr)"/><line x1="300" y1="83" x2="328" y2="83" stroke="#0f766e" stroke-width="1.8" marker-end="url(#geo-g2-1-u1-a2-arr)"/><line x1="392" y1="112" x2="340" y2="152" stroke="#0f766e" stroke-width="1.6" marker-end="url(#geo-g2-1-u1-a2-arr)"/><line x1="140" y1="156" x2="88" y2="116" stroke="#0f766e" stroke-width="1.6" marker-end="url(#geo-g2-1-u1-a2-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">[超綱延伸] 精準農業 4.0 數據閉環與碳足跡管理</text><text x="88" y="78" font-weight="700" fill="#0e7490">1. 遙測與感測</text><text x="88" y="98" font-size="10" fill="#334155">NDVI / 土壤濕度</text><text x="240" y="78" font-weight="700" fill="#0f766e">2. GIS 處方圖</text><text x="240" y="98" font-size="10" fill="#334155">空間變異分析</text><text x="392" y="78" font-weight="700" fill="#15803d">3. 變量精準施作</text><text x="392" y="98" font-size="10" fill="#334155">節水減肥降排</text><text x="240" y="182" font-weight="700" fill="#a16207">全生命週期碳盤查（LCA）關鍵洞察</text><text x="240" y="208" font-size="10.5" fill="#475569">生產端排放占比常逾 70%，遠高於單純運輸里程</text></g></svg>'
                }
              ],
              quickCheck:
                "評估低碳飲食不能只看「食物里程」，反芻動物甲烷與森林砍伐的土地利用碳排往往比海運里程更大。"
            }
          },
          confusions: [
            {
              title: "熱帶栽培業 vs. 熱帶游耕（遷移農業）",
              compareTable: {
                headers: ["比較項目", "熱帶栽培業（Plantation）", "熱帶游耕（Shifting Cultivation）"],
                rows: [
                  ["生產目的", "高度商業化、單一經濟作物外銷（油棕、橡膠、咖啡）", "自給為主、多元混作（木薯、芋頭、玉米）"],
                  ["投入特徵", "外資與大企業主導、資本與技術密集、加工廠就近設廠", "刀耕火種、勞力與資本投入低、地力耗竭即遷徙休耕"],
                  ["區位與風險", "沿海或交通幹道旁；受國際期貨價格波動與單一病蟲害威脅", "內陸雨林區；人口激增縮短休耕期易致雨林退化"]
                ]
              },
              trapAlert:
                "兩者皆分布於熱帶雨林／莽原氣候區，但熱帶栽培業屬「商業化大莊園」，切勿因位於低緯度就誤判為自給農業！"
            },
            {
              title: "集約農業（勞力集約 vs. 資本集約）與單產／人均產量",
              compareTable: {
                headers: ["農業類型", "單位面積產量", "平均每位農民產量", "代表區域"],
                rows: [
                  ["勞力集約農業", "高（精耕複種）", "低（農戶耕地狹小）", "東亞、東南亞水稻區"],
                  ["資本集約農業", "極高（溫室環控）", "高（自動化與高附加價值）", "荷蘭花卉、丹麥酪農"],
                  ["機械粗放商業農業", "中偏低", "極高（大型農機與廣大農場）", "美加小麥帶、澳洲牧場"]
                ]
              },
              trapAlert:
                "考題常混淆「單位面積產量」與「人均產量」：美國商業穀物農業單產未必高於亞洲水稻，但人均產量與商品率遠高於亞洲！"
            }
          ],
          questions: [
            {
              id: "g2-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "依邱念圈（von Thünen Model）理論，在均質平原與單一市場條件下，下列哪一種農業活動最可能分布於距離市場最近的內圈？",
              options: [
                { label: "A", text: "鮮乳酪農與葉菜類園藝農業" },
                { label: "B", text: "大面積機械化小麥種植" },
                { label: "C", text: "粗放肉牛放牧業" },
                { label: "D", text: "休耕輪作雜糧農業" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：邱念圈核心決定因子為「產品易腐性」與「單位距離運費率」。",
                  "步驟 2：鮮乳與葉菜極易腐壞且運費高、單位面積產值高，能負擔市場周邊高地租，故位於第一圈。"
                ],
                conceptBasis: "邱念圈由內而外依序為：酪農蔬果 → 林業 → 穀物輪作 → 粗放畜牧。",
                optionAnalysis: {
                  A: "正確原因：鮮乳與蔬菜易腐、運費斜率最陡，競租能力在市場近郊最強。",
                  B: "錯誤原因：穀物耐儲運且需較大面積，位於中圈。",
                  C: "錯誤原因：粗放放牧運費率低、需地廣大，位於最外圈。",
                  D: "錯誤原因：休耕輪作集約度低於園藝與林業，分布於外圍穀物帶。"
                }
              }
            },
            {
              id: "g2-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "下列哪一組農業類型與其主要投入特徵的配對最正確？",
              options: [
                { label: "A", text: "美加中央平原小麥帶——勞力集約、自給為主" },
                { label: "B", text: "荷蘭玻璃溫室鬱金香——資本與技術集約、高度商業化" },
                { label: "C", text: "馬來西亞油棕莊園——粗放自給、刀耕火種" },
                { label: "D", text: "江南平原雙期稻作——機械粗放、人均耕地廣大" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：荷蘭耕地面積有限，高度投入溫室環控、育種科技與航空冷鏈，屬典型資本集約商業農業。"
                ],
                conceptBasis: "農業分類須同時區分「勞力／資本集約 vs. 粗放」與「自給 vs. 商業」。",
                optionAnalysis: {
                  A: "錯誤原因：美加小麥帶為機械粗放商業農業。",
                  B: "正確原因：荷蘭溫室花卉以極高資本與科技投入換取極高單位面積產值並外銷全球。",
                  C: "錯誤原因：馬來西亞油棕屬熱帶栽培業，高度商業化與資本投入。",
                  D: "錯誤原因：江南水稻為勞力集約農業，人均耕地狹小。"
                }
              }
            },
            {
              id: "g2-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "若邱念孤立國中，由中心市場向東修築了一條運費僅為陸路一半的運河，則原有的農業同心圓空間形態最可能產生何種變化？",
              options: [
                { label: "A", text: "所有農業圈帶向西側大幅偏移" },
                { label: "B", text: "各圈帶維持完美正圓但半徑全面縮小" },
                { label: "C", text: "各農業圈帶沿東側運河向外拉伸呈條帶狀延伸" },
                { label: "D", text: "粗放畜牧業反而內縮至市場緊鄰處" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：運河降低沿線單位距離運費 f，使地租曲線斜率變緩。",
                  "步驟 2：在相同地租水準下，沿運河可達距離大幅增加，因此內圈與中圈作物沿運河向外拉長成條帶狀。"
                ],
                conceptBasis: "交通線（運河、鐵路、高速公路）打破邱念均質平原假設，使同心圓變形為沿線條帶狀。",
                optionAnalysis: {
                  A: "錯誤原因：運費降低在東側，應向東延伸而非向西。",
                  B: "錯誤原因：運費降低會擴大集約圈帶的腹地，而非縮小。",
                  C: "正確原因：東側運費減半使各圈帶沿運河軸線向外拉伸成帶狀分布。",
                  D: "錯誤原因：畜牧業在市場近郊仍無法擊敗蔬果酪農的競租能力。"
                }
              }
            },
            {
              id: "g2-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "1960 年代印度旁遮普邦大力推行「綠色革命」，小麥與稻米產量倍增，但數十年後卻出現地下水位驟降、土壤表層泛白與小農負債問題。造成上述負面現象的最主要原因為何？",
              options: [
                { label: "A", text: "高產品種不需肥料與灌溉，導致水利設施荒廢" },
                { label: "B", text: "改採傳統游耕休耕制度，造成森林大面積消失" },
                { label: "C", text: "完全禁止農業機械化，導致收割人力嚴重短缺" },
                { label: "D", text: "高產良種高度依賴抽水灌溉、化肥與農藥投入，墊高成本並引發土壤鹽鹼化" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：綠色革命的 HYV 高產良種必須搭配大量化肥、農藥與穩定灌溉才具高產表現。",
                  "步驟 2：半乾燥區過度抽用地下水灌溉與高蒸發導致鹽分累積於表土（泛白即鹽鹼化），且資材費用使缺乏資金的小農陷入負債。"
                ],
                conceptBasis: "綠色革命的生態代價（鹽鹼化、地下水超抽）與社會經濟代價（農村貧富分化）。",
                optionAnalysis: {
                  A: "錯誤原因：高產良種反而更依賴化肥與灌溉。",
                  B: "錯誤原因：旁遮普邦為沖積平原灌區，並非熱帶游耕區。",
                  C: "錯誤原因：綠色革命同時促進大型農機普及，非禁止機械化。",
                  D: "正確原因：精準對應高水肥依賴、鹽鹼化與小農成本壓力。"
                }
              }
            },
            {
              id: "g2-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "東南亞許多熱帶栽培業（如油棕園、鳳梨園）會在種植園內部直接興建初級加工廠（如榨油廠、罐頭廠），最主要的區位考量為何？",
              options: [
                { label: "A", text: "原料採收後易腐敗或失重比例極高，須就近即時加工以維持品質並節省運費" },
                { label: "B", text: "當地消費市場規模極大，產品幾乎全部就地內銷" },
                { label: "C", text: "當地具備全球最密集的高科技研發人才聚落" },
                { label: "D", text: "為了避開赤道地區的颱風與寒害威脅" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：油棕果實採摘後 24 小時內若未蒸煮榨油，游離脂肪酸會迅速上升導致變質，且果串笨重、出油率約僅 20%。",
                  "步驟 2：故榨油廠必屬典型原料導向，緊鄰種植園設置。"
                ],
                conceptBasis: "熱帶栽培業結合「農工一體化」與原料易腐／失重區位特性。",
                optionAnalysis: {
                  A: "正確原因：易腐與高失重率迫使初級加工緊鄰產地。",
                  B: "錯誤原因：熱帶栽培業以外銷溫帶已開發國家為主。",
                  C: "錯誤原因：初級榨油與製罐不需尖端科研人才。",
                  D: "錯誤原因：赤道無科氏力不生颱風，亦無寒害。"
                }
              }
            },
            {
              id: "g2-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "近年臺灣農產行銷強調「地產地消」與「產銷履歷（TAP）」，其對農業永續與消費者最直接的雙重效益為何？",
              options: [
                { label: "A", text: "完全取代所有進口小麥與黃豆，使綜合糧食自給率達 100%" },
                { label: "B", text: "縮短運輸距離與冷鏈能耗，並透過透明溯源建立食安信任與在地農產附加價值" },
                { label: "C", text: "擴大單一作物大面積連作，降低農民多樣化管理成本" },
                { label: "D", text: "取消所有檢疫規範以加快農產品跨國貿易速度" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：地產地消縮短食物里程與冷藏保鮮能耗，支持在地小農收益。",
                  "步驟 2：產銷履歷公開用藥與生產紀錄，提升食安保障並區隔低價進口農產。"
                ],
                conceptBasis: "短鏈農業、食安溯源與農業六級產業化（一級生產＋二級加工＋三級觀光行銷）。",
                optionAnalysis: {
                  A: "錯誤原因：臺灣氣候與土地面積限制，難以全面自給溫帶雜糧。",
                  B: "正確原因：同時對應減碳短鏈與品牌溯源加值。",
                  C: "錯誤原因：永續農業鼓勵輪作與多樣化，而非單一連作。",
                  D: "錯誤原因：產銷履歷強化檢驗規範，非取消檢疫。"
                }
              }
            },
            {
              id: "g2-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科測驗",
              stem: "臺灣以「熱量」計算的綜合糧食自給率長期徘徊在 31% 左右，但以「價格」計算卻可達 65% 以上。造成兩種計算結果懸殊的最關鍵結構原因為何？",
              options: [
                { label: "A", text: "臺灣出口大量高熱量小麥與玉米至歐美" },
                { label: "B", text: "臺灣完全不生產任何肉類與水產品" },
                { label: "C", text: "國產高單價蔬果與精緻漁畜產拉高價格占比，但高熱量穀物飼料（小麥、玉米、黃豆）高度仰賴進口" },
                { label: "D", text: "臺灣稻米產量嚴重不足，需仰賴東南亞大量進口白米" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：熱量基準權重高度集中在澱粉與油脂（小麥、玉米、黃豆），臺灣此類旱作雜糧自給率極低，拉低熱量自給率。",
                  "步驟 2：價格基準則受高單價國產水果、蔬菜、茶葉與養殖水產支撐，因此價格自給率遠高於熱量自給率。"
                ],
                conceptBasis: "糧食自給率之熱量基準與價格基準差異。",
                optionAnalysis: {
                  A: "錯誤原因：臺灣為小麥與玉米淨進口國。",
                  B: "錯誤原因：臺灣豬肉、雞肉與水產自給率相當高。",
                  C: "正確原因：精準解釋高單價低熱量蔬果 vs. 低單價高熱量進口雜糧的統計剪刀差。",
                  D: "錯誤原因：臺灣稻米自給率超過 100%，並未短缺。"
                }
              }
            },
            {
              id: "g2-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科素養",
              stem: "[超綱延伸] 歐洲某研究比較英國消費者購買「本地冬季加溫溫室番茄」與「西班牙露天栽培再陸海聯運至英國的番茄」之全生命週期碳足跡，結果後者反而較低。此案例最能說明下列何種地理觀點？",
              options: [
                { label: "A", text: "海運與陸運完全不產生任何溫室氣體排放" },
                { label: "B", text: "高緯度國家應全面禁止所有農業生產" },
                { label: "C", text: "糧食里程越長代表農產品品質越新鮮優良" },
                { label: "D", text: "僅以「糧食里程」衡量低碳並不完整，生產階段的能源投入（如溫室加溫）常遠大於運輸碳排" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：英國冬季日照短氣溫低，溫室需燃燒大量天然氣或電力加溫補光，單位產量碳排極高。",
                  "步驟 2：西班牙地中海型氣候冬季溫和晴朗，露天栽培幾乎無額外加溫能耗，其運輸碳排仍低於英國溫室加溫碳排。"
                ],
                conceptBasis: "全生命週期評估（LCA）與糧食里程迷思。",
                optionAnalysis: {
                  A: "錯誤原因：運輸仍有碳排，只是占比相對低於加溫能耗。",
                  B: "錯誤原因：並無全面禁農的推論，而是應順應季節與比較利益。",
                  C: "錯誤原因：長距離運輸通常增加保鮮難度，非更鮮。",
                  D: "正確原因：完整點出 LCA 生產端能耗 vs. 運輸端里程的權衡。"
                }
              }
            }
          ]
        },
        {
          id: "g2-1-u2",
          gradeId: "g2",
          gradeLabel: "高二",
          semesterId: "g2-1",
          semesterLabel: "二上",
          bookLabel: "必修地理二",
          track: "必修",
          code: "Ch2",
          title: "工業區位與製造業轉型",
          subtitle: "韋伯工業區位論、原料／市場／勞力導向、產業群聚、微笑曲線與全球生產網絡",
          examTags: ["學測必考", "韋伯區位論", "微笑曲線", "全球生產網絡"],
          summary:
            "掌握韋伯最小運費區位論與原料指數判別，比較聚集經濟與外部規模經濟，並從福特主義轉向彈性專業化、微笑曲線與全球供應鏈重組理解當代製造業空間布局。",
          lessons: {
            basic: {
              focus: "區分五大工業區位導向（原料、市場、勞力、動力、交通）與韋伯原料指數",
              keyPoints: [
                {
                  heading: "韋伯工業區位論與原料指數（Material Index, MI）",
                  content:
                    "韋伯假設工廠選址以「總運輸成本最低」為核心，定義原料指數 MI ＝ 限地原料重量 ÷ 成品重量。當 MI ＞ 1（失重工業，如製糖、煉銅）趨近原料地；MI ＜ 1（增重工業，如瓶裝飲料、組裝）趨近市場；MI ＝ 1（純原料）則具自由區位。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>MI</mtext><mo>=</mo><mfrac><mtext>限地原料總重</mtext><mtext>最終成品總重</mtext></mfrac></mrow></math>',
                  svgCaption: "韋伯區位三角形與原料指數 MI 決定工廠偏向原料地或市場",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韋伯工業區位三角形與原料指數示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="88,68 88,202 252,135" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><line x1="88" y1="68" x2="146" y2="135" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2"/><line x1="88" y1="202" x2="146" y2="135" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4 2"/><line x1="252" y1="135" x2="146" y2="135" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4 2"/><circle cx="88" cy="68" r="5" fill="#1d4ed8"/><circle cx="88" cy="202" r="5" fill="#1d4ed8"/><circle cx="252" cy="135" r="5" fill="#16a34a"/><circle cx="146" cy="135" r="6" fill="#dc2626"/><rect x="284" y="48" width="174" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">韋伯區位三角形與原料指數 MI 判別</text><text x="88" y="54" text-anchor="middle" font-weight="700" fill="#1d4ed8">原料地 M₁</text><text x="88" y="222" text-anchor="middle" font-weight="700" fill="#1d4ed8">原料地 M₂</text><text x="252" y="120" text-anchor="middle" font-weight="700" fill="#15803d">市場 C</text><text x="146" y="156" text-anchor="middle" font-weight="700" fill="#b91c1c">工廠 P</text><text x="371" y="74" text-anchor="middle" font-weight="700" fill="#0f172a">MI 區位判別規則</text><text x="296" y="102" fill="#dc2626" font-weight="700">MI &gt; 1：原料導向</text><text x="296" y="122" font-size="10" fill="#475569">失重明顯（製糖、水泥）</text><text x="296" y="150" fill="#15803d" font-weight="700">MI &lt; 1：市場導向</text><text x="296" y="170" font-size="10" fill="#475569">增重易碎（汽水、玻璃）</text><text x="296" y="198" fill="#1d4ed8" font-weight="700">MI = 1：自由區位</text><text x="296" y="216" font-size="10" fill="#475569">純原料（紡織成衣）</text></g></svg>'
                },
                {
                  heading: "勞力、動力與港口轉運區位",
                  content:
                    "除了運費外，高耗電產業（如電解鋁）緊鄰廉價水電站屬「動力導向」；成衣、鞋業、組裝代工往低薪區移動屬「勞力導向」；需大量進口礦砂與煤炭的重工業（如高雄臨海工業區中鋼）則選址於「港口轉運點」以減少二次裝卸費。",
                  formula: "總成本 ＝ 原料運費 ＋ 成品運費 ＋ 勞力成本 ＋ 能源成本",
                  svgCaption: "五大典型工業區位導向與代表產業對照卡片",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五大工業區位導向對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="46" width="136" height="86" rx="8" fill="#fef2f2" stroke="#fca5a5"/><rect x="172" y="46" width="136" height="86" rx="8" fill="#f0fdf4" stroke="#86efac"/><rect x="320" y="46" width="136" height="86" rx="8" fill="#eff6ff" stroke="#93c5fd"/><rect x="92" y="148" width="140" height="86" rx="8" fill="#fefce8" stroke="#fde047"/><rect x="248" y="148" width="140" height="86" rx="8" fill="#faf5ff" stroke="#d8b4fe"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">五大工業區位導向與代表產業</text><text x="92" y="72" font-weight="700" fill="#b91c1c">原料導向</text><text x="92" y="96" fill="#334155">製糖、水泥、罐頭</text><text x="92" y="118" font-size="10" fill="#64748b">失重高／原料易腐</text><text x="240" y="72" font-weight="700" fill="#15803d">市場導向</text><text x="240" y="96" fill="#334155">瓶裝飲料、烘焙</text><text x="240" y="118" font-size="10" fill="#64748b">增重／易碎／時效</text><text x="388" y="72" font-weight="700" fill="#1d4ed8">交通（港口）導向</text><text x="388" y="96" fill="#334155">一貫煉鋼、石化</text><text x="388" y="118" font-size="10" fill="#64748b">省轉運裝卸費</text><text x="162" y="174" font-weight="700" fill="#a16207">勞力導向</text><text x="162" y="198" fill="#334155">成衣、製鞋、組裝</text><text x="162" y="220" font-size="10" fill="#64748b">追求低工資或技術</text><text x="318" y="174" font-weight="700" fill="#7e22ce">動力導向</text><text x="318" y="198" fill="#334155">煉鋁、電石、資料中心</text><text x="318" y="220" font-size="10" fill="#64748b">高耗電緊鄰廉價電</text></g></svg>'
                }
              ],
              quickCheck:
                "煉鋼工業早期因每煉 1 噸鋼需大量煤炭而靠近煤田（原料導向），現代因海運大型化與煉鋼節能轉往深水港（交通導向）。"
            },
            standard: {
              focus: "理解產業群聚與規模經濟、微笑曲線價值分配與彈性生產模式",
              keyPoints: [
                {
                  heading: "微笑曲線（Smiling Curve）與全球價值鏈分工",
                  content:
                    "施振榮提出微笑曲線：在製造業價值鏈中，左端「研發設計／核心專利」與右端「品牌行銷／售後服務」附加價值最高；中段「代工製造組裝」毛利最低。高階經濟體多掌握兩端，開發中國家則承接中段組裝，而臺灣半導體代工透過極致技術門檻將中段向上拉升。",
                  formula: "附加價值分布：上游研發設計（高） ＞ 中游組裝製造（低） ＜ 下游品牌通路（高）",
                  svgCaption: "微笑曲線附加價值分布與全球空間分工位置",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微笑曲線與全球價值鏈分工圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="56" y1="210" x2="444" y2="210" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u2-s1-arr)"/><line x1="56" y1="210" x2="56" y2="38" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u2-s1-arr)"/><path d="M84,68 Q248,236 412,68" fill="none" stroke="#2563eb" stroke-width="3.2"/><circle cx="96" cy="80" r="5" fill="#1d4ed8"/><circle cx="248" cy="152" r="5" fill="#dc2626"/><circle cx="400" cy="80" r="5" fill="#059669"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">微笑曲線：價值鏈各環節附加價值差異</text><text x="46" y="54" text-anchor="end" font-weight="700" fill="#334155">附加</text><text x="46" y="70" text-anchor="end" font-weight="700" fill="#334155">價值</text><text x="116" y="64" font-weight="700" fill="#1d4ed8">研發／專利設計</text><text x="116" y="106" font-size="10" fill="#475569">矽谷、新竹上游</text><text x="248" y="136" font-weight="700" fill="#b91c1c">零組件代工組裝</text><text x="248" y="176" font-size="10" fill="#64748b">東南亞、中國沿海</text><text x="384" y="64" font-weight="700" fill="#047857">品牌／行銷通路</text><text x="384" y="106" font-size="10" fill="#475569">歐美日品牌總部</text><text x="248" y="232" font-weight="700" fill="#334155">上游（研發） ──→ 中游（製造） ──→ 下游（品牌）</text></g></svg>'
                },
                {
                  heading: "產業群聚（Cluster）與聚集經濟",
                  content:
                    "上下游相關廠商集中於特定區位（如新竹科學園區半導體聚落、中部精密機械聚落），可共享專業人才池、基礎設施、即時技術交流與降低交易運費，稱為「聚集經濟」；但過度集中亦會引發地價飆升、交通壅塞與缺水電等「聚集不經濟」，促使產業外移擴散。",
                  formula: "聚集淨效益 ＝ 外部規模經濟（共享／專業化／知識外溢） − 擁擠成本",
                  svgCaption: "產業群聚正向循環與過度集中的聚集不經濟轉折",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="產業群聚聚集經濟與不經濟對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="48" width="194" height="184" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/><rect x="262" y="48" width="194" height="184" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/><line x1="218" y1="140" x2="258" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#geo-g2-1-u2-s2-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">產業群聚：聚集經濟 vs. 聚集不經濟</text><text x="121" y="74" font-weight="700" fill="#15803d">聚集經濟（拉力）</text><text x="121" y="106" fill="#334155">1. 上下游分工降運費</text><text x="121" y="134" fill="#334155">2. 共享專業人才與設施</text><text x="121" y="162" fill="#334155">3. 知識外溢加速創新</text><text x="121" y="196" font-size="10" fill="#047857">例：竹科 IC 產業聚落</text><text x="359" y="74" font-weight="700" fill="#b91c1c">聚集不經濟（推力）</text><text x="359" y="106" fill="#334155">1. 地價與薪資大幅飆升</text><text x="359" y="134" fill="#334155">2. 交通壅塞與環境污染</text><text x="359" y="162" fill="#334155">3. 水電與土地供給吃緊</text><text x="359" y="196" font-size="10" fill="#991b1b">結果：分廠外移／產業擴散</text></g></svg>'
                }
              ],
              quickCheck:
                "「垂直整合」是單一企業包辦上下游（如福特汽車早期）；「垂直分工」是不同專業廠商各司其職（如 IC 設計、晶圓代工、封測）。"
            },
            advanced: {
              focus: "解析韋伯等運費線（Isodapane）勞力偏移決策與地緣政治下的供應鏈重組",
              keyPoints: [
                {
                  heading: "從福特主義到彈性專業化與全球生產網絡（GPN）",
                  content:
                    "20 世紀中葉福特主義以標準化大量生產、垂直整合與流水線降低單位成本；1970 年代後為因應客製化與市場波動，轉向後福特主義的「彈性專業化」與「即時生產（JIT）」，透過跨國企業將研發、製造、封測分散全球，形成全球生產網絡（GPN）。",
                  formula: "生產組織演進：大量標準化（福特） → 少量多樣即時協作（後福特 / JIT）",
                  isExtended: false,
                  svgCaption: "福特主義 vs. 後福特彈性專業化之空間與庫存策略對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="福特主義與後福特彈性生產比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="50" width="204" height="184" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><rect x="250" y="50" width="204" height="184" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.5"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">福特主義 vs. 後福特彈性專業化</text><text x="128" y="76" font-weight="700" fill="#1d4ed8">福特主義（大量生產）</text><text x="128" y="106" fill="#334155">● 產品標準化、單一規格</text><text x="128" y="134" fill="#334155">● 大型單一廠房垂直整合</text><text x="128" y="162" fill="#334155">● 高庫存備料（Just-in-Case）</text><text x="128" y="190" fill="#334155">● 追求內部規模經濟</text><text x="352" y="76" font-weight="700" fill="#0f766e">後福特主義（彈性專業化）</text><text x="352" y="106" fill="#334155">● 少量多樣、快速客製化</text><text x="352" y="134" fill="#334155">● 跨國垂直分工與外包網絡</text><text x="352" y="162" fill="#334155">● 零庫存即時供應（JIT）</text><text x="352" y="190" fill="#334155">● 追求外部規模經濟與韌性</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 等運費線（Isodapane）與供應鏈友岸外包",
                  content:
                    "[超綱延伸] 韋伯以「等運費線」衡量偏離最小運費點 P 所增加的額外運費：當某廉價勞工地 L 位於「臨界等運費線（額外運費 ＝ 節省之工資總額）」內部時，工廠便會由 P 移往 L。當代地緣政治更催生「中國加一（China+1）」、「近岸外包（Nearshoring）」與「友岸外包（Friend-shoring）」，使供應鏈從極致效率（Just-in-Time）轉向韌性備援（Just-in-Case）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><msub><mi>C</mi><mtext>運費</mtext></msub><mo>&lt;</mo><mi>Δ</mi><msub><mi>S</mi><mtext>勞力節省</mtext></msub><mo>⇒</mo><mtext>工廠移往廉價勞工地 L</mtext></mrow></math>',
                  isExtended: true,
                  svgCaption: "[超綱延伸] 韋伯臨界等運費線：勞力節省大於運費增幅即觸發區位轉移",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韋伯等運費線與廉價勞工區位偏移圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="176" cy="140" r="88" fill="#fef3c7" stroke="#d97706" stroke-width="1.6" stroke-dasharray="5 3"/><circle cx="176" cy="140" r="58" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><circle cx="176" cy="140" r="28" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><circle cx="176" cy="140" r="5" fill="#1d4ed8"/><circle cx="216" cy="118" r="5" fill="#15803d"/><circle cx="250" cy="176" r="5" fill="#dc2626"/><rect x="286" y="54" width="174" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">[超綱延伸] 臨界等運費線與勞力偏移決策</text><text x="176" y="156" text-anchor="middle" font-weight="700" fill="#1d4ed8">P (最省運費)</text><text x="228" y="114" font-weight="700" fill="#15803d">L₁</text><text x="262" y="180" font-weight="700" fill="#b91c1c">L₂</text><text x="176" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">臨界等運費線</text><text x="373" y="80" text-anchor="middle" font-weight="700" fill="#0f172a">遷移判定（省工資 50）</text><text x="298" y="110" fill="#15803d" font-weight="700">● L₁（在臨界線內）</text><text x="298" y="132" font-size="10" fill="#334155">多付運費 35 &lt; 省 50 → 遷移</text><text x="298" y="164" fill="#dc2626" font-weight="700">● L₂（在臨界線外）</text><text x="298" y="186" font-size="10" fill="#334155">多付運費 70 &gt; 省 50 → 不移</text><text x="298" y="210" font-size="10" fill="#64748b">綠圈＝額外運費等於節省額</text></g></svg>'
                }
              ],
              quickCheck:
                "當廉價勞工地省下的薪資成本大於額外增加的運費時，企業便會脫離最小運費點進行區位轉移。"
            }
          },
          confusions: [
            {
              title: "垂直整合 vs. 水平整合 vs. 垂直分工",
              compareTable: {
                headers: ["組織策略", "定義與運作方式", "代表案例"],
                rows: [
                  ["垂直整合", "單一企業併購或自建上下游生產環節（掌握供應與品質）", "台塑集團從輕油裂解到塑膠加工一條龍"],
                  ["水平整合", "同業廠商併購擴張規模，提升市占率與議價能力", "兩大晶圓封測廠或連鎖超商合併"],
                  ["垂直分工", "不同專業獨立廠商分擔設計、製造、封測，靠外包協作", "聯發科(設計) → 台積電(代工) → 日月光(封測)"]
                ]
              },
              trapAlert:
                "考題出現「臺灣半導體產業鏈各自專精於設計、代工、封測」時，屬於「垂直分工（彈性專業化）」，切勿誤選垂直整合！"
            },
            {
              title: "內部規模經濟 vs. 外部規模經濟（聚集經濟）",
              compareTable: {
                headers: ["比較項目", "內部規模經濟", "外部規模經濟（聚集經濟）"],
                rows: [
                  ["發生主體", "單一企業內部產量擴大", "整個產業群聚內眾多廠商共同集中"],
                  ["成本下降來源", "大量採購折扣、分攤固定研發與設備折舊", "共享專業勞力池、基礎設施、知識外溢與協作"]
                ]
              },
              trapAlert:
                "中小企業單廠規模不大，但透過集中於彰化水五金或台中機械聚落降低成本，這是「外部規模經濟」而非內部規模經濟。"
            }
          ],
          questions: [
            {
              id: "g2-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "某甘蔗糖廠生產 1 公噸砂糖需消耗 10 公噸甘蔗，依韋伯工業區位論計算其原料指數（MI）並判斷區位導向為何？",
              options: [
                { label: "A", text: "MI ＝ 0.1，市場導向" },
                { label: "B", text: "MI ＝ 10，原料導向" },
                { label: "C", text: "MI ＝ 1，自由區位" },
                { label: "D", text: "MI ＝ 10，動力導向" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：MI ＝ 限地原料重量 ÷ 成品重量 ＝ 10 ÷ 1 ＝ 10。",
                  "步驟 2：因 MI ＝ 10 ＞ 1，屬高度失重工業，糖廠應設於甘蔗產地（原料導向）以大幅減少運費。"
                ],
                conceptBasis: "韋伯原料指數 MI ＞ 1 為原料導向，MI ＜ 1 為市場導向。",
                optionAnalysis: {
                  A: "錯誤原因：分子分母倒置，誤算成成品重除以原料重。",
                  B: "正確原因：10 ÷ 1 ＝ 10 ＞ 1，失重顯著故為原料導向。",
                  C: "錯誤原因：僅純原料無失重時 MI 才為 1。",
                  D: "錯誤原因：MI ＝ 10 對應原料導向，非動力導向。"
                }
              }
            },
            {
              id: "g2-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "可口可樂等瓶裝碳酸飲料廠通常將濃縮糖漿運至各地大都市近郊，再加入當地自來水裝瓶販售。此種設廠策略最主要屬於何種工業區位？",
              options: [
                { label: "A", text: "市場導向（因加入遍在原料水後產品顯著增重）" },
                { label: "B", text: "原料導向（因濃縮糖漿失重率高）" },
                { label: "C", text: "動力導向（因裝瓶過程極度耗電）" },
                { label: "D", text: "勞力導向（因裝瓶全靠手工操作）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：水屬於到處可得的「遍在原料」，不需長途運送。",
                  "步驟 2：僅運送輕量的濃縮糖漿至市場地再加水裝瓶，可大幅節省運輸重量與瓶罐破損風險，屬典型市場導向（MI ＜ 1）。"
                ],
                conceptBasis: "遍在原料與增重工業之市場導向。",
                optionAnalysis: {
                  A: "正確原因：加水增重後成品重於限地原料，故靠近消費市場設廠最省運費。",
                  B: "錯誤原因：飲料裝瓶為增重工業而非失重工業。",
                  C: "錯誤原因：裝瓶耗電量遠低於煉鋁等高耗電業。",
                  D: "錯誤原因：現代飲料裝瓶高度自動化，非手工勞力導向。"
                }
              }
            },
            {
              id: "g2-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "冰島並無豐富的鋁土礦藏，卻成為歐洲重要的煉鋁生產基地，其最關鍵的區位優勢為何？",
              options: [
                { label: "A", text: "國內人口龐大，具備廣大鋁材消費市場" },
                { label: "B", text: "擁有廉價且密集的勞動力供給" },
                { label: "C", text: "具備充沛且低廉的地熱與水力發電，滿足電解煉鋁極高耗電需求" },
                { label: "D", text: "緊鄰非洲與南美洲鋁土礦產地，陸運成本最低" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：電解氧化鋁冶煉純鋁耗電量極大，電力成本常占總成本 30%~40% 以上，屬典型動力導向工業。",
                  "步驟 2：冰島水力與地熱資源極豐富、電價低廉且潔淨，吸引跨國鋁業進口氧化鋁赴冰島冶煉。"
                ],
                conceptBasis: "高耗電產業之動力導向區位。",
                optionAnalysis: {
                  A: "錯誤原因：冰島人口僅約 38 萬，內需市場極小。",
                  B: "錯誤原因：北歐薪資水準高，非廉價勞力區。",
                  C: "正確原因：充沛低廉再生電力是冰島煉鋁的核心區位優勢。",
                  D: "錯誤原因：冰島為北大西洋島國，須靠海運進口原料。"
                }
              }
            },
            {
              id: "g2-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "臺灣中部的精密機械與手工具產業多由上千家中小型專業工廠組成，彼此緊鄰並高度分工協作，得以快速回應國際客戶客製化急單。此種空間與組織現象最符合下列哪組概念？",
              options: [
                { label: "A", text: "福特主義與內部規模經濟" },
                { label: "B", text: "水平整合與資源詛咒" },
                { label: "C", text: "原料導向與去工業化" },
                { label: "D", text: "產業群聚（外部規模經濟）與彈性專業化" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：眾多中小企業集中同一區域共享供應鏈與人才，創造「外部規模經濟（產業群聚）」。",
                  "步驟 2：透過專業分工快速承接少量多樣客製訂單，符合後福特主義的「彈性專業化」。"
                ],
                conceptBasis: "產業群聚、外部規模經濟與彈性專業化。",
                optionAnalysis: {
                  A: "錯誤原因：福特主義為大廠大量標準化生產，與中小廠客製化不符。",
                  B: "錯誤原因：非同業合併，亦與資源詛咒無關。",
                  C: "錯誤原因：精密機械非原料失重工業，也非去工業化。",
                  D: "正確原因：完整對應聚落外部經濟與彈性客製協作。"
                }
              }
            },
            {
              id: "g2-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "依施振榮「微笑曲線」理論，若某傳統代工鞋廠希望脫離低毛利紅海、顯著提升產品附加價值，下列哪兩項轉型方向最符合曲線兩端？",
              options: [
                { label: "A", text: "投入環保機能材料研發設計，並自創國際運動品牌通路" },
                { label: "B", text: "擴大購買更多廉價縫紉機與增加代工產線工人" },
                { label: "C", text: "全面縮減研發預算以壓低單雙代工報價" },
                { label: "D", text: "放棄所有行銷通路，只接單一客戶最低價訂單" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：微笑曲線左端為研發設計與關鍵零組件，右端為品牌行銷與通路服務，兩端毛利最高。",
                  "步驟 2：投入材料研發（左端）＋建立自有品牌（右端）即可拉升附加價值。"
                ],
                conceptBasis: "微笑曲線之產業升級路徑。",
                optionAnalysis: {
                  A: "正確原因：同時向微笑曲線左端（研發）與右端（品牌）升級。",
                  B: "錯誤原因：僅擴大中段代工規模，仍停留在低毛利谷底。",
                  C: "錯誤原因：縮減研發會削弱技術門檻，陷入價格戰。",
                  D: "錯誤原因：放棄通路與議價權會更受制於品牌廠。"
                }
              }
            },
            {
              id: "g2-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "19 世紀歐洲鋼鐵廠多設於魯爾區等煤田附近，但 20 世紀後半葉日本與臺灣的新建一貫作業煉鋼廠（如中鋼）卻幾乎全數設於深水港邊。促成此區位變遷的最主要因素為何？",
              options: [
                { label: "A", text: "鋼鐵業轉為完全不需要鐵礦砂與煤炭的新製程" },
                { label: "B", text: "煉鋼節能技術進步降低用煤量，加上大型散裝貨輪降低海運成本，港口成為最佳轉運設廠點" },
                { label: "C", text: "沿海地區薪資水準遠低於內陸礦區" },
                { label: "D", text: "海風可免費提供煉鋼所需的全部熱能" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：早期每煉 1 噸鋼需消耗 4~5 噸煤，故緊鄰煤田（原料導向）。",
                  "步驟 2：現代煉鋼大幅降低煤耗，且日臺皆須海運進口鐵礦與焦煤，於深水港設廠可省去內陸二次轉運裝卸費（臨海／交通導向）。"
                ],
                conceptBasis: "技術革新與海運大型化驅動之工業區位變遷。",
                optionAnalysis: {
                  A: "錯誤原因：高爐一貫煉鋼仍需大量鐵礦砂與焦煤。",
                  B: "正確原因：準確指出技術節煤與臨海海運轉運優勢。",
                  C: "錯誤原因：日臺沿海都會薪資通常高於內陸。",
                  D: "錯誤原因：海風無法提供煉鋼高溫熱能。"
                }
              }
            },
            {
              id: "g2-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科測驗",
              stem: "跨國電子品牌將最終組裝廠從中國沿海陸續分散至越南、印度與墨西哥（China+1 與近岸外包），除了美中貿易關稅與地緣風險外，促使中國沿海原有產能外移的內部地理推力為何？",
              options: [
                { label: "A", text: "中國沿海深水港全數淤積停航" },
                { label: "B", text: "中國全面禁止所有外資設廠" },
                { label: "C", text: "中國沿海工資與地價持續上漲、環保法規趨嚴與適齡勞動力萎縮（聚集不經濟）" },
                { label: "D", text: "中國國內已完全沒有電子產品消費市場" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：中國東南沿海經數十年高度工業化後，薪資、地價與環保合規成本大幅墊高，加上少子化使青年勞力供給減少。",
                  "步驟 2：對勞力密集組裝環節而言，外部風險疊加內部「聚集不經濟」，驅動產能往成本更低或更近歐美市場的區域轉移。"
                ],
                conceptBasis: "產業生命週期、聚集不經濟與全球供應鏈重組。",
                optionAnalysis: {
                  A: "錯誤原因：上海、深圳、寧波等港仍居世界貨櫃吞吐量前列。",
                  B: "錯誤原因：中國並未全面禁止外資。",
                  C: "正確原因：精準點出要素成本上升與勞力結構變遷的內部推力。",
                  D: "錯誤原因：中國仍是全球最大電子消費市場之一。"
                }
              }
            },
            {
              id: "g2-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科素養",
              stem: "[超綱延伸] 依韋伯等運費線（Isodapane）理論，某成衣廠在最小運費點 P 的總運費為 100 萬元、勞力成本為 300 萬元。若移至廉價勞工地 L，總運費增為 135 萬元，勞力成本降為 250 萬元。則該廠的決策與 L 點相對於臨界等運費線的位置為何？",
              options: [
                { label: "A", text: "不應遷移；L 點位於臨界等運費線外側" },
                { label: "B", text: "應維持原地；因運費增加 35 萬元必虧損" },
                { label: "C", text: "應遷移至 L 點；L 點位於臨界等運費線外側" },
                { label: "D", text: "應遷移至 L 點；因運費增加 35 萬元小於工資節省 50 萬元，L 點位於臨界等運費線內側" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：額外增加之運費 ΔC ＝ 135 − 100 ＝ 35 萬元。",
                  "步驟 2：節省之勞力成本 ΔS ＝ 300 − 250 ＝ 50 萬元（即臨界等運費線數值為 +50 萬元）。",
                  "步驟 3：因 ΔC（35）＜ ΔS（50），淨省 15 萬元，代表 L 點落在臨界等運費線內側，應遷移至 L。"
                ],
                conceptBasis: "韋伯臨界等運費線（Critical Isodapane）偏移準則。",
                optionAnalysis: {
                  A: "錯誤原因：總成本由 400 萬降至 385 萬，應遷移且 L 在線內。",
                  B: "錯誤原因：只看運費上升而忽略勞力成本省更多。",
                  C: "錯誤原因：凡位於臨界等運費線「內側」才值得遷移。",
                  D: "正確原因：35 ＜ 50，淨節省 15 萬元，位於臨界等運費線內側。"
                }
              }
            }
          ]
        },
        {
          id: "g2-1-u3",
          gradeId: "g2",
          gradeLabel: "高二",
          semesterId: "g2-1",
          semesterLabel: "二上",
          bookLabel: "必修地理二",
          track: "必修",
          code: "Ch3",
          title: "第三級產業、中地理論與都市體系",
          subtitle: "克里斯徒勒中地理論（K=3/4/7）、都市內部結構模型、等級大小法則與首善型都市",
          examTags: ["學測必考", "中地理論", "都市結構", "等級大小法則"],
          summary:
            "解析商業服務業空間分布之商閾與商品圈機制，運用中地理論 K=3/4/7 原則推演聚落階層，比較同心圓、扇形與多核心都市土地利用模型，並診斷國家都市體系之等級大小與首善型結構。",
          lessons: {
            basic: {
              focus: "掌握商閾與商品圈定義、中地階層與六邊形市場區成因",
              keyPoints: [
                {
                  heading: "商閾（Threshold）與商品圈（Range）",
                  content:
                    "商閾是維持商家營運所需的「最低消費人口／門檻」；商品圈是消費者願意前往購買的「最大移動距離」。商家能存活的必要條件為「商品圈 ≥ 商閾」。低級商品（如超商）商閾小、商品圈小、家數多；高級商品（如醫學中心、精品百貨）商閾大、商品圈大、僅設於高等級中地。",
                  formula: "商家營運存活條件：商品圈半徑 R ≥ 商閾半徑 T",
                  svgCaption: "商閾（內圈）與商品圈（外圈）關係及無縫隙六邊形市場區",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="商閾商品圈與六邊形市場區示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="130" cy="142" r="74" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><circle cx="130" cy="142" r="38" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/><circle cx="130" cy="142" r="5" fill="#dc2626"/><polygon points="348,68 408,103 408,173 348,208 288,173 288,103" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/><circle cx="348" cy="138" r="5" fill="#15803d"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">商閾、商品圈與中地六邊形市場區</text><text x="130" y="130" font-size="10" font-weight="700" fill="#b91c1c">中地</text><text x="130" y="168" font-size="10" font-weight="700" fill="#b45309">商閾（門檻）</text><text x="130" y="94" font-size="10.5" font-weight="700" fill="#1d4ed8">商品圈（最大距離）</text><text x="130" y="236" font-size="10.5" fill="#475569">商品圈 ≥ 商閾 → 可獲利</text><text x="348" y="124" font-weight="700" fill="#15803d">正六邊形</text><text x="348" y="162" font-size="10" fill="#166534">密鋪無縫隙、不重疊</text><text x="348" y="236" font-size="10.5" fill="#475569">競爭切割圓形重疊處而成</text></g></svg>'
                },
                {
                  heading: "都市內部空間結構三大經典模型",
                  content:
                    "都市內部因競租能力差異形成機能分區：伯吉斯「同心圓模式」以 CBD 為核心向外遞減；霍伊特「扇形模式」強調高級住宅沿交通軸線與優美環境呈楔狀延伸；哈里斯與厄爾曼「多核心模式」指出現代大都會存在多個專業副都心（如金融、科技園區、機場城）。",
                  formula: "競租斜率排序：商業（最陡，占 CBD） ＞ 住宅 ＞ 工業／農業（較緩，在外圍）",
                  svgCaption: "同心圓、扇形與多核心三大都市土地利用模式對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="都市內部結構三大模式對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="88" cy="134" r="56" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><circle cx="88" cy="134" r="36" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><circle cx="88" cy="134" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><circle cx="240" cy="134" r="56" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><path d="M240,134 L288,106 A56,56 0 0,1 288,162 Z" fill="#fef08a" stroke="#ca8a04" stroke-width="1.4"/><path d="M240,134 L192,106 A56,56 0 0,1 240,78 Z" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.4"/><circle cx="240" cy="134" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><rect x="336" y="78" width="112" height="112" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/><rect x="352" y="92" width="32" height="26" rx="4" fill="#fee2e2" stroke="#dc2626"/><rect x="400" y="98" width="34" height="24" rx="4" fill="#dbeafe" stroke="#2563eb"/><rect x="364" y="142" width="44" height="30" rx="4" fill="#dcfce7" stroke="#16a34a"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">都市內部空間結構三大經典模式</text><text x="88" y="64" font-weight="700" fill="#1e293b">同心圓模式</text><text x="88" y="138" font-size="9" font-weight="700" fill="#b91c1c">CBD</text><text x="88" y="214" font-size="10" fill="#475569">地租由中心向外遞減</text><text x="240" y="64" font-weight="700" fill="#1e293b">扇形模式</text><text x="240" y="138" font-size="9" font-weight="700" fill="#b91c1c">CBD</text><text x="240" y="214" font-size="10" fill="#475569">沿交通軸線楔狀延伸</text><text x="392" y="64" font-weight="700" fill="#1e293b">多核心模式</text><text x="368" y="109" font-size="9" font-weight="700" fill="#b91c1c">商業</text><text x="417" y="114" font-size="9" font-weight="700" fill="#1d4ed8">科技</text><text x="386" y="161" font-size="9" font-weight="700" fill="#15803d">副都心</text><text x="392" y="214" font-size="10" fill="#475569">多專業核心並存</text></g></svg>'
                }
              ],
              quickCheck:
                "六邊形是唯一能兼顧「接近圓形（縮短最遠距離）」且「彼此密鋪無縫隙、無重疊」的正多邊形。"
            },
            standard: {
              focus: "熟練中地理論 K=3/4/7 原則與都市等級大小法則、首善型都市判讀",
              keyPoints: [
                {
                  heading: "克里斯徒勒中地理論：K=3、K=4、K=7 原則",
                  content:
                    "中地階層依服務範圍涵蓋次級市場區的等效個數分為三種原則：K=3（市場原則，次級中地位於頂點，1+6×1/3=3）；K=4（交通原則，次級中地位於邊中點，1+6×1/2=4）；K=7（行政原則，次級中地全包於界內，1+6×1=7）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>K</mi><mo>=</mo><mn>3</mn><mo>:</mo><mn>1</mn><mo>+</mo><mn>6</mn><mo>×</mo><mfrac><mn>1</mn><mn>3</mn></mfrac><mspace width="0.7em"/><mo>|</mo><mspace width="0.7em"/><mi>K</mi><mo>=</mo><mn>4</mn><mo>:</mo><mn>1</mn><mo>+</mo><mn>6</mn><mo>×</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mspace width="0.7em"/><mo>|</mo><mspace width="0.7em"/><mi>K</mi><mo>=</mo><mn>7</mn><mo>:</mo><mn>1</mn><mo>+</mo><mn>6</mn><mo>×</mo><mn>1</mn></mrow></math>',
                  svgCaption: "中地理論 K=3 市場、K=4 交通、K=7 行政之次級中地相對位置",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中地理論 K=3 K=4 K=7 原則比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="88,80 132,105 132,155 88,180 44,155 44,105" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><circle cx="88" cy="130" r="5" fill="#dc2626"/><circle cx="88" cy="80" r="3.5" fill="#2563eb"/><circle cx="132" cy="105" r="3.5" fill="#2563eb"/><circle cx="132" cy="155" r="3.5" fill="#2563eb"/><circle cx="88" cy="180" r="3.5" fill="#2563eb"/><circle cx="44" cy="155" r="3.5" fill="#2563eb"/><circle cx="44" cy="105" r="3.5" fill="#2563eb"/><polygon points="240,80 284,105 284,155 240,180 196,155 196,105" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/><circle cx="240" cy="130" r="5" fill="#dc2626"/><circle cx="262" cy="92.5" r="3.5" fill="#16a34a"/><circle cx="284" cy="130" r="3.5" fill="#16a34a"/><circle cx="262" cy="167.5" r="3.5" fill="#16a34a"/><circle cx="218" cy="167.5" r="3.5" fill="#16a34a"/><circle cx="196" cy="130" r="3.5" fill="#16a34a"/><circle cx="218" cy="92.5" r="3.5" fill="#16a34a"/><polygon points="392,80 436,105 436,155 392,180 348,155 348,105" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/><circle cx="392" cy="130" r="5" fill="#dc2626"/><circle cx="392" cy="102" r="3.5" fill="#ca8a04"/><circle cx="416" cy="116" r="3.5" fill="#ca8a04"/><circle cx="416" cy="144" r="3.5" fill="#ca8a04"/><circle cx="392" cy="158" r="3.5" fill="#ca8a04"/><circle cx="368" cy="144" r="3.5" fill="#ca8a04"/><circle cx="368" cy="116" r="3.5" fill="#ca8a04"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">克里斯徒勒中地理論三種空間原則</text><text x="88" y="64" font-weight="700" fill="#1d4ed8">K = 3（市場原則）</text><text x="88" y="206" font-size="10" fill="#334155">次級中地在六頂點</text><text x="88" y="226" font-size="10" fill="#64748b">中地數：1, 2, 6, 18</text><text x="240" y="64" font-weight="700" fill="#15803d">K = 4（交通原則）</text><text x="240" y="206" font-size="10" fill="#334155">次級中地在六邊中點</text><text x="240" y="226" font-size="10" fill="#64748b">中地數：1, 3, 12, 48</text><text x="392" y="64" font-weight="700" fill="#a16207">K = 7（行政原則）</text><text x="392" y="206" font-size="10" fill="#334155">次級中地全包於界內</text><text x="392" y="226" font-size="10" fill="#64748b">中地數：1, 6, 42, 294</text></g></svg>'
                },
                {
                  heading: "都市等級大小法則與首善型（Primate City）分布",
                  content:
                    "等級大小法則（Rank-Size Rule）指出第 r 大都市人口約為最大都市人口的 1/r，常見於領土廣、經濟多元且歷史發展均衡的國家（如美國、德國）。若第一大都市人口遠大於第二大都市的 2 倍以上（如泰國曼谷、法國巴黎），則屬「首善型分布」，常與中央集權或殖民港埠歷史有關。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>P</mi><mi>r</mi></msub><mo>=</mo><mfrac><msub><mi>P</mi><mn>1</mn></msub><mi>r</mi></mfrac><mspace width="0.9em"/><mo>;</mo><mspace width="0.9em"/><mtext>首要度</mtext><mo>=</mo><mfrac><msub><mi>P</mi><mn>1</mn></msub><msub><mi>P</mi><mn>2</mn></msub></mfrac></mrow></math>',
                  svgCaption: "都市人口等級曲線比較：等級大小型（平滑遞減）vs. 首善型（陡降）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等級大小法則與首善型都市曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="64" y1="208" x2="436" y2="208" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u3-s2-arr)"/><line x1="64" y1="208" x2="64" y2="38" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u3-s2-arr)"/><polyline points="96,58 176,133 256,158 336,171 404,178" fill="none" stroke="#2563eb" stroke-width="2.4"/><polyline points="96,58 176,184 256,192 336,196 404,199" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/><circle cx="96" cy="58" r="4" fill="#0f172a"/><circle cx="176" cy="133" r="4" fill="#2563eb"/><circle cx="256" cy="158" r="4" fill="#2563eb"/><circle cx="176" cy="184" r="4" fill="#dc2626"/><circle cx="256" cy="192" r="4" fill="#dc2626"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">都市體系人口分布：等級大小型 vs. 首善型</text><text x="52" y="54" text-anchor="end" font-weight="700" fill="#334155">人口</text><text x="96" y="226" text-anchor="middle" fill="#334155">第1</text><text x="176" y="226" text-anchor="middle" fill="#334155">第2</text><text x="256" y="226" text-anchor="middle" fill="#334155">第3</text><text x="336" y="226" text-anchor="middle" fill="#334155">第4</text><text x="404" y="226" text-anchor="middle" fill="#334155">第5</text><text x="280" y="130" font-weight="700" fill="#1d4ed8">等級大小型 (P₁/P₂ ≈ 2)</text><text x="280" y="176" font-weight="700" fill="#b91c1c">首善型 (P₁/P₂ ≫ 2)</text><text x="240" y="246" text-anchor="middle" font-size="10" fill="#64748b">橫軸：都市人口規模等級 r</text></g></svg>'
                }
              ],
              quickCheck:
                "注意區分「市場區數（含本身：1, K, K²）」與「該階層中地個數（不含高階本身：1, K−1, K(K−1)）」！"
            },
            advanced: {
              focus: "探討全球城市網絡、都更仕紳化（Gentrification）與大眾運輸導向發展（TOD）",
              keyPoints: [
                {
                  heading: "都市化階段、郊區化與逆都市化",
                  content:
                    "都市化呈 S 型曲線：初期速度慢、中期加速、後期逾 70% 趨緩。當市中心地價過高、交通擁擠，中產階級與產業移往外圍形成「郊區化」與通勤都會帶；若連近郊亦飽滿，人口進一步遷往遠郊小鎮，則稱為「逆都市化（反都市化）」。",
                  formula: "都市化程度 ＝ (都市人口 ÷ 總人口) × 100%",
                  isExtended: false,
                  svgCaption: "都市化 S 型曲線與郊區化、再都市化演進階段",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="都市化S型曲線與演進階段圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-1-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="208" x2="436" y2="208" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u3-a1-arr)"/><line x1="60" y1="208" x2="60" y2="38" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-1-u3-a1-arr)"/><line x1="176" y1="48" x2="176" y2="208" stroke="#cbd5e1" stroke-dasharray="4 3"/><line x1="312" y1="48" x2="312" y2="208" stroke="#cbd5e1" stroke-dasharray="4 3"/><path d="M72,196 C140,192 180,152 244,106 C296,68 348,62 420,60" fill="none" stroke="#0d9488" stroke-width="3"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">都市化 S 型曲線與空間擴張階段</text><text x="48" y="64" text-anchor="end" font-size="10" fill="#334155">80%</text><text x="48" y="156" text-anchor="end" font-size="10" fill="#334155">30%</text><text x="118" y="226" font-weight="700" fill="#475569">初期（&lt;30%）</text><text x="244" y="226" font-weight="700" fill="#0f766e">加速期（30-70%）</text><text x="374" y="226" font-weight="700" fill="#1d4ed8">成熟期（&gt;70%）</text><text x="118" y="170" font-size="10" fill="#64748b">鄉村為主</text><text x="244" y="138" font-size="10" fill="#0f766e">人口湧入核心</text><text x="374" y="92" font-size="10" fill="#1d4ed8">郊區化／逆都市化</text><text x="374" y="114" font-size="10" fill="#1d4ed8">再都市化（都更）</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 全球城市網絡（GaWC）與大眾運輸導向（TOD）",
                  content:
                    "[超綱延伸] 薩森（Sassen）指出「全球城市」（如倫敦、紐約、東京、香港、新加坡）是跨國企業總部與高階生產者服務業（金融、法律、會計）的指揮節點，其國際連結強度往往超越國內腹地。都市規劃則推行 TOD（Transit-Oriented Development），以捷運站為核心高密度混合開發，抑制汽車依賴與都市蔓延。",
                  formula: "TOD 核心原則：高密度混合使用 ＋ 步行友善圈（400~800 m） ＋ 軌道優先",
                  isExtended: true,
                  svgCaption: "[超綱延伸] TOD 軌道場站高密度混合開發剖面示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TOD大眾運輸導向開發剖面示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="32" y1="196" x2="448" y2="196" stroke="#334155" stroke-width="2"/><rect x="208" y="66" width="64" height="130" rx="4" fill="#2563eb"/><rect x="148" y="110" width="50" height="86" rx="4" fill="#60a5fa"/><rect x="282" y="110" width="50" height="86" rx="4" fill="#60a5fa"/><rect x="82" y="150" width="54" height="46" rx="4" fill="#86efac"/><rect x="344" y="150" width="54" height="46" rx="4" fill="#86efac"/><rect x="220" y="176" width="40" height="20" rx="3" fill="#fef08a" stroke="#ca8a04"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">[超綱延伸] TOD 大眾運輸導向開發密度梯度</text><text x="240" y="54" font-weight="700" fill="#1d4ed8">場站核心（商辦＋共構）</text><text x="240" y="190" font-size="9.5" font-weight="700" fill="#854d0e">捷運站</text><text x="173" y="100" font-size="10" fill="#1e40af">中高密度住宅</text><text x="307" y="100" font-size="10" fill="#1e40af">中高密度住宅</text><text x="109" y="140" font-size="10" fill="#15803d">公園低密社區</text><text x="371" y="140" font-size="10" fill="#15803d">公園低密社區</text><text x="240" y="224" font-weight="700" fill="#334155">← 步行 5~10 分鐘（400~800 m）生活圈 →</text></g></svg>'
                }
              ],
              quickCheck:
                "再都市化（都更與舊城復興）常伴隨「仕紳化（Gentrification）」：高所得族群進駐翻新老社區，卻導致租金飆漲迫使原住弱勢遷出。"
            }
          },
          confusions: [
            {
              title: "中地理論中「市場區數」vs.「該階層中地個數」",
              compareTable: {
                headers: ["比較項目", "市場區數（累積包含高階）", "單純該階層中地數（扣除高階本身）"],
                rows: [
                  ["K = 3（市場原則）", "1, 3, 9, 27, ...", "1, 2, 6, 18, ..."],
                  ["K = 4（交通原則）", "1, 4, 16, 64, ...", "1, 3, 12, 48, ..."],
                  ["K = 7（行政原則）", "1, 7, 49, 343, ...", "1, 6, 42, 294, ..."]
                ]
              },
              trapAlert:
                "高階中地「同時提供」低階商品服務！因此第 2 階市場區數是 K，但「純粹只屬於第 2 階」的中地個數是 K − 1，看清題目問的是市場區數還是中地數！"
            },
            {
              title: "過度都市化（假性都市化）vs. 成熟期高都市化",
              compareTable: {
                headers: ["比較項目", "過度都市化（拉美、部分非洲）", "成熟期高都市化（西歐、日本）"],
                rows: [
                  ["成因", "鄉村破產推力大於都市工業吸力", "工業化與服務業長期吸納農村剩餘勞力"],
                  ["社會景觀", "都市化率高但貧民窟廣布、非正式部門盛行", "基礎設施完善、中產階級比例高"]
                ]
              },
              trapAlert:
                "切勿以為都市化率逾 80% 就一定代表已開發國家！拉丁美洲都市化率常超過 80%，但屬於缺乏工業支撐的「過度都市化」。"
            }
          ],
          questions: [
            {
              id: "g2-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "關於中地理論中「商閾」與「商品圈」的敘述，下列何者正確？",
              options: [
                { label: "A", text: "便利商店的商閾與商品圈皆大於醫學中心" },
                { label: "B", text: "若某商品的商閾大於商品圈，該商家將大賺超額利潤" },
                { label: "C", text: "高級商品（如歌劇院、精品旗艦店）商閾大、商品圈大，僅設於少數高等級中地" },
                { label: "D", text: "商品圈是指維持商家生存所需的最低消費人口數" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：商閾為最低門檻人口，商品圈為消費者最大願付移動距離。",
                  "步驟 2：高級商品購買頻率低、單價高，需極大消費人口支撐（商閾大），消費者也願長途前往（商品圈大），故僅見於高級中地。"
                ],
                conceptBasis: "中地理論商閾、商品圈與商品等級關係。",
                optionAnalysis: {
                  A: "錯誤原因：便利商店屬低級商品，商閾與商品圈皆小。",
                  B: "錯誤原因：商閾大於商品圈代表客源不足以養活商家，會倒閉。",
                  C: "正確原因：準確描述高級商品之高商閾、大商品圈與少據點特性。",
                  D: "錯誤原因：最低消費人口數是「商閾」而非商品圈。"
                }
              }
            },
            {
              id: "g2-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "若某國都市人口分布完全符合等級大小法則（Rank-Size Rule），已知最大都市人口為 600 萬人，則該國第 4 大都市的理論人口應為多少？",
              options: [
                { label: "A", text: "300 萬人" },
                { label: "B", text: "200 萬人" },
                { label: "C", text: "100 萬人" },
                { label: "D", text: "150 萬人" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：代入等級大小法則公式 P_r ＝ P_1 ÷ r。",
                  "步驟 2：P_4 ＝ 600 萬 ÷ 4 ＝ 150 萬人。"
                ],
                conceptBasis: "等級大小法則 P_r ＝ P_1 / r。",
                optionAnalysis: {
                  A: "錯誤原因：300 萬為第 2 大都市人口（600 ÷ 2）。",
                  B: "錯誤原因：200 萬為第 3 大都市人口（600 ÷ 3）。",
                  C: "錯誤原因：100 萬為第 6 大都市人口（600 ÷ 6）。",
                  D: "正確原因：600 萬 ÷ 4 ＝ 150 萬人。"
                }
              }
            },
            {
              id: "g2-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "中地理論中，哪一種空間原則最強調「行政管轄界線完整，避免單一次級聚落分屬兩個以上上級行政區管轄」？",
              options: [
                { label: "A", text: "K ＝ 7 行政原則（次級中地全數包覆於高階六邊形內部）" },
                { label: "B", text: "K ＝ 3 市場原則（次級中地位於頂點）" },
                { label: "C", text: "K ＝ 4 交通原則（次級中地位於邊中點）" },
                { label: "D", text: "K ＝ 2 線性原則（次級中地呈單一直線排列）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：K＝3 時次級中地由 3 個高階共享，K＝4 時由 2 個高階共享，皆會造成行政管轄權分割。",
                  "步驟 2：K＝7 時 6 個次級中地完整納入單一高階市場區內（1＋6＝7），最利於行政管理與稅收。"
                ],
                conceptBasis: "克里斯徒勒 K=3、K=4、K=7 原則之空間意義。",
                optionAnalysis: {
                  A: "正確原因：K＝7 確保次級聚落歸屬單一高階行政中心管轄。",
                  B: "錯誤原因：K＝3 追求市場覆蓋最有效率，但頂點聚落分屬三個高階中心。",
                  C: "錯誤原因：K＝4 追求連結高階中地的交通線最短成本。",
                  D: "錯誤原因：克里斯徒勒經典中地理論並無 K＝2 原則。"
                }
              }
            },
            {
              id: "g2-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某大都會除了舊市區商業中心外，近年在高速鐵路站區發展出新興商辦區、在港口周邊形成物流倉儲區、在郊區大學城旁形成生技研發園區。此都市空間結構最接近哪一種模式？",
              options: [
                { label: "A", text: "伯吉斯同心圓模式" },
                { label: "B", text: "哈里斯與厄爾曼多核心模式" },
                { label: "C", text: "邱念孤立國模式" },
                { label: "D", text: "單一首善港埠模式" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：題幹顯示都市存在舊市區、高鐵商辦、港口物流、大學生技等多個不同專業機能核心。",
                  "步驟 2：此為典型「多核心模式」，反映特定產業對區位需求差異及彼此排斥（如重工業遠離高級住宅）。"
                ],
                conceptBasis: "都市內部空間結構：多核心模式。",
                optionAnalysis: {
                  A: "錯誤原因：同心圓僅設單一 CBD 核心。",
                  B: "正確原因：多個專業機能副核心並存即為多核心模式特徵。",
                  C: "錯誤原因：邱念圈為農業區位理論，非都市內部結構。",
                  D: "錯誤原因：首善型描述國家層級都市人口規模分布，非單一都市內部結構。"
                }
              }
            },
            {
              id: "g2-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "泰國曼谷都會區人口超過千萬，而第二大城清邁或呵叻都會人口僅數十萬至百萬出頭，首要度遠高於 5。下列何者最可能是造成此種「首善型都市分布」的歷史與經濟因素？",
              options: [
                { label: "A", text: "國土極度廣闊且聯邦制各邦高度自治" },
                { label: "B", text: "歷史上長期未曾發展任何海外貿易" },
                { label: "C", text: "政治資源高度中央集權，加上單一河口港埠承接跨國貿易與外資集中投入" },
                { label: "D", text: "全國各地平均分配同等規模的國際機場與深水港" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：首善型都市多出現在面積相對較小、政治中央集權或具出口導向單一港埠歷史的國家。",
                  "步驟 2：曼谷位居昭披耶河河口，集首都、最大港埠、金融與工業中心於一身，產生強烈磁吸效應。"
                ],
                conceptBasis: "首善型都市形成背景（中央集權、港埠出口、外資集中）。",
                optionAnalysis: {
                  A: "錯誤原因：聯邦分權與廣大國土（如美、德）較易形成等級大小分布。",
                  B: "錯誤原因：曼谷正是因對外貿易港埠機能而高度膨脹。",
                  C: "正確原因：準確說明中央集權與單一港埠外資集中的雙重磁吸。",
                  D: "錯誤原因：基礎設施均衡配置會抑制首善現象。"
                }
              }
            },
            {
              id: "g2-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "在電子商務、外送平台與即時物流普及後，對傳統中地理論中的「商閾」與「商品圈」最可能產生何種空間影響？",
              options: [
                { label: "A", text: "實體店面商品圈必縮小為零，所有商圈完全消失" },
                { label: "B", text: "高級商品商閾無限擴大至全體地球人口" },
                { label: "C", text: "消費者購買高級商品皆改為徒步前往" },
                { label: "D", text: "部分實體店面透過網購打破實體距離限制，大幅擴大商品圈並重塑實體商圈機能（轉向體驗型消費）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：網購與物流降低消費者空間移動摩擦成本，讓偏遠或小眾商家得以觸及全國客群（擴大商品圈）。",
                  "步驟 2：實體商圈則由純商品交易轉型為餐飲、社交、體驗式消費。"
                ],
                conceptBasis: "資通訊與物流科技對中地理論假設的修正。",
                optionAnalysis: {
                  A: "錯誤原因：實體體驗型與即時餐飲商圈並未消失。",
                  B: "錯誤原因：敘述誇張不合事實。",
                  C: "錯誤原因：與現代物流趨勢完全相反。",
                  D: "正確原因：精準描述電商擴大商品圈與實體商圈體驗化轉型。"
                }
              }
            },
            {
              id: "g2-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科測驗",
              stem: "某舊城老舊社區在政府捷運通車與文化保存區計畫帶動下，老屋改建為精品咖啡館、文創旅店與高價住宅，治安改善且街景煥然一新，但原本在此租屋數十年的低所得家庭與傳統雜貨店卻因房租倍增而被迫遷離。此現象在都市地理學上稱為何？",
              options: [
                { label: "A", text: "仕紳化（Gentrification）" },
                { label: "B", text: "逆都市化（Counter-urbanization）" },
                { label: "C", text: "過度都市化（Over-urbanization）" },
                { label: "D", text: "產業空洞化（Deindustrialization）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：舊城區透過資本投入與環境翻新吸引高所得中產階級進駐，同時推升地價房租導致原弱勢居民被迫流離失所，即為「仕紳化」。"
                ],
                conceptBasis: "都市更新與仕紳化（Gentrification）之空間社會正義議題。",
                optionAnalysis: {
                  A: "正確原因：完全符合老社區翻新、高階進駐與原住民迫遷的仕紳化定義。",
                  B: "錯誤原因：逆都市化是指人口由都會區外遷至遠郊鄉鎮。",
                  C: "錯誤原因：過度都市化是指鄉村人口過度湧入都市形成貧民窟。",
                  D: "錯誤原因：產業空洞化是指製造業外移導致失業。"
                }
              }
            },
            {
              id: "g2-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科素養",
              stem: "[超綱延伸] 都市規劃導入「大眾運輸導向發展（TOD）」策略，與美國戰後盛行的低密度「汽車導向郊區蔓延（Urban Sprawl）」相比，TOD 最主要能帶來下列哪一項空間與環境效益？",
              options: [
                { label: "A", text: "鼓勵每戶擁有三輛私家車並加寬市區高架道路" },
                { label: "B", text: "將商業、住宅與辦公設施集中於軌道場站步行圈內，縮短通勤距離並降低私人運具碳排與農地蠶食" },
                { label: "C", text: "將所有住宅區與商業區嚴格隔離於數十公里之外" },
                { label: "D", text: "禁止場站周邊興建高樓，全面改建為單層獨棟別墅" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：TOD 強調在軌道車站 400~800 公尺步行圈內進行「高密度、土地混合使用」開發。",
                  "步驟 2：藉此提高大眾運輸分攤率、減少長途開車碳排，並保留外圍綠帶與農地免受低密度蔓延吞噬。"
                ],
                conceptBasis: "TOD（Transit-Oriented Development）與緊湊城市（Compact City）理念。",
                optionAnalysis: {
                  A: "錯誤原因：此為汽車導向思維，與 TOD 相反。",
                  B: "正確原因：精準點出軌道核心高密混用、減碳與抑制蔓延效益。",
                  C: "錯誤原因：TOD 倡導混合使用，反對僵化單一分區隔離。",
                  D: "錯誤原因：TOD 要求場站核心提高容積率與開發密度。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "g2-2",
      semesterLabel: "二下",
      bookTitle: "必修地理三：臺灣、東亞與世界區域地理",
      units: [
        {
          id: "g2-2-u1",
          gradeId: "g2",
          gradeLabel: "高二",
          semesterId: "g2-2",
          semesterLabel: "二下",
          bookLabel: "必修地理三",
          track: "必修",
          code: "Ch4",
          title: "臺灣與東亞文化圈區域發展",
          subtitle: "臺灣四大區域與國土計畫、中國大陸區域差異、日韓產業分工與人口挑戰",
          examTags: ["學測必考", "臺灣國土計畫", "中國區域差異", "東亞少子高齡化"],
          summary:
            "從臺灣四大區域與國土計畫功能分區出發，延伸剖析中國大陸東中西部經濟落差與一帶一路，並比較日本與南韓在東亞高科技供應鏈中的分工與超少子高齡化人口危機。",
          lessons: {
            basic: {
              focus: "認識臺灣四大區域特色、國土計畫四大功能分區與東亞文化圈共同特徵",
              keyPoints: [
                {
                  heading: "臺灣四大區域分工與國土計畫四大功能分區",
                  content:
                    "臺灣依自然與產業特徵分為北（金融科技與政經核心）、中（精密機械與農業重鎮）、南（重化鋼鐵、半導體南科與熱帶農業）、東（觀光生態與低度開發）四大區域。新制《國土計畫法》將土地劃分為「國土保育、海洋資源、農業發展、城鄉發展」四大功能分區，以落實防災與農地保護。",
                  formula: "國土計畫四大功能分區 ＝ 國土保育 ＋ 海洋資源 ＋ 農業發展 ＋ 城鄉發展",
                  svgCaption: "臺灣四大區域產業核心與國土計畫功能分區對照架構",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣四大區域與國土計畫分區圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="46" width="204" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="38" y="76" width="176" height="32" rx="5" fill="#dbeafe" stroke="#2563eb"/><rect x="38" y="114" width="176" height="32" rx="5" fill="#dcfce7" stroke="#16a34a"/><rect x="38" y="152" width="176" height="32" rx="5" fill="#fef3c7" stroke="#d97706"/><rect x="38" y="190" width="176" height="32" rx="5" fill="#f0fdfa" stroke="#0d9488"/><rect x="252" y="46" width="204" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="266" y="76" width="176" height="32" rx="5" fill="#ecfdf5" stroke="#059669"/><rect x="266" y="114" width="176" height="32" rx="5" fill="#e0f2fe" stroke="#0284c7"/><rect x="266" y="152" width="176" height="32" rx="5" fill="#fefce8" stroke="#ca8a04"/><rect x="266" y="190" width="176" height="32" rx="5" fill="#fee2e2" stroke="#dc2626"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">臺灣四大區域特色與國土計畫功能分區</text><text x="126" y="66" font-weight="700" fill="#1e293b">臺灣四大區域產業</text><text x="126" y="96" font-weight="700" fill="#1d4ed8">北部：金融、IC設計、竹科</text><text x="126" y="134" font-weight="700" fill="#15803d">中部：精密機械、農產</text><text x="126" y="172" font-weight="700" fill="#b45309">南部：鋼鐵石化、南科</text><text x="126" y="210" font-weight="700" fill="#0f766e">東部：生態保育、觀光</text><text x="354" y="66" font-weight="700" fill="#1e293b">國土計畫四大分區</text><text x="354" y="96" font-weight="700" fill="#047857">1. 國土保育（山林水源）</text><text x="354" y="134" font-weight="700" fill="#0369a1">2. 海洋資源（海域漁業）</text><text x="354" y="172" font-weight="700" fill="#a16207">3. 農業發展（優良農地）</text><text x="354" y="210" font-weight="700" fill="#b91c1c">4. 城鄉發展（住商工業）</text></g></svg>'
                },
                {
                  heading: "中國大陸自然分界與三大經濟帶落差",
                  content:
                    "中國地形呈西高東低三級階梯，胡煥庸線（黑河—騰衝線）劃分東南人口稠密農耕區（占 94% 人口）與西北乾燥畜牧區。經濟發展由東南沿海（長三角、珠三角、京津冀）向外資開放起飛，形成東部遠高於中、西部的區域差距。",
                  formula: "胡煥庸線（黑河—騰衝線）：東南 43% 面積承載約 94% 人口",
                  svgCaption: "中國大陸三大經濟帶空間梯度與產業資源互補流向",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中國三大經濟帶梯度與互補流向圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u1-b2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#1d4ed8"/></marker><marker id="geo-g2-2-u1-b2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#b45309"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="54" width="128" height="122" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="176" y="54" width="128" height="122" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><rect x="326" y="54" width="128" height="122" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><line x1="90" y1="202" x2="386" y2="202" stroke="#b45309" stroke-width="2" marker-end="url(#geo-g2-2-u1-b2-arr2)"/><line x1="390" y1="230" x2="94" y2="230" stroke="#1d4ed8" stroke-width="2" marker-end="url(#geo-g2-2-u1-b2-arr1)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">中國大陸東、中、西部經濟帶與資源互補</text><text x="90" y="80" font-weight="700" fill="#b45309">西部（資源基地）</text><text x="90" y="108" fill="#334155">油氣、水電、礦產</text><text x="90" y="136" fill="#334155">生態脆弱、人口疏</text><text x="90" y="162" font-size="10" fill="#92400e">西部大開發</text><text x="240" y="80" font-weight="700" fill="#15803d">中部（農工樞紐）</text><text x="240" y="108" fill="#334155">糧倉、內陸製造</text><text x="240" y="136" fill="#334155">勞動力輸出與承接</text><text x="240" y="162" font-size="10" fill="#166534">中部崛起</text><text x="390" y="80" font-weight="700" fill="#1d4ed8">東部（開放核心）</text><text x="390" y="108" fill="#334155">外資、航運、科技</text><text x="390" y="136" fill="#334155">長三角／珠三角</text><text x="390" y="162" font-size="10" fill="#1e40af">資金技術領先</text><text x="240" y="196" font-size="10.5" font-weight="700" fill="#b45309">西氣東輸、西電東送、內陸勞力東移 →</text><text x="240" y="246" font-size="10.5" font-weight="700" fill="#1d4ed8">← 資本、技術與傳統製造業向內陸擴散</text></g></svg>'
                }
              ],
              quickCheck:
                "臺灣南北與東西發展失衡，東部因中央山脈阻隔且平地狹小，交通成本高，故以生態觀光與特色農業為主。"
            },
            standard: {
              focus: "比較日本與南韓的臨海工業、財閥／中小企業結構差異，以及東亞少子高齡化衝擊",
              keyPoints: [
                {
                  heading: "日本與南韓的產業模式與東亞半導體三角分工",
                  content:
                    "日本缺乏礦產但掌握精密設備、化學材料（光阻劑、矽晶圓）與機器人技術，工業集中於太平洋岸「太平洋工業帶（東京—名古屋—大阪—北九州）」；南韓則以大型財閥（三星、SK 海力士、現代）垂直整合記憶體、面板、造船與汽車，高度集中於首都圈與東南沿海（釜山—蔚山）。",
                  formula: "東亞半導體互補：日本（材料設備） ＋ 臺灣（邏輯晶圓代工／封測） ＋ 南韓（記憶體／面板）",
                  svgCaption: "臺日韓東亞高科技供應鏈三角分工結構",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺日韓半導體供應鏈三角分工圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u1-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="160" y="42" width="160" height="64" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/><rect x="34" y="164" width="168" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="278" y="164" width="168" height="72" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/><line x1="196" y1="106" x2="132" y2="160" stroke="#475569" stroke-width="1.8" marker-end="url(#geo-g2-2-u1-s1-arr)"/><line x1="284" y1="106" x2="348" y2="160" stroke="#475569" stroke-width="1.8" marker-end="url(#geo-g2-2-u1-s1-arr)"/><line x1="202" y1="200" x2="274" y2="200" stroke="#475569" stroke-width="1.8" marker-end="url(#geo-g2-2-u1-s1-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">東亞高科技供應鏈：日、韓、臺分工協作</text><text x="240" y="68" font-weight="700" fill="#b91c1c">日本（上游關鍵基石）</text><text x="240" y="92" font-size="10" fill="#334155">矽晶圓、光阻劑、精密設備</text><text x="118" y="190" font-weight="700" fill="#1d4ed8">南韓（大型財閥整合）</text><text x="118" y="216" font-size="10" fill="#334155">DRAM/NAND記憶體、面板</text><text x="362" y="190" font-weight="700" fill="#15803d">臺灣（垂直專業分工）</text><text x="362" y="216" font-size="10" fill="#334155">先進邏輯晶圓代工與封測</text><text x="238" y="144" font-size="10" fill="#475569">關鍵材料與設備供應</text></g></svg>'
                },
                {
                  heading: "東亞共同危機：超少子化、超高齡化與區域空洞",
                  content:
                    "日本已進入超高齡社會（65 歲以上逾 29%），臺灣於 2025 年邁入超高齡社會（逾 20%），南韓總生育率更跌破 0.8 居全球最低，中國亦自 2022 年起人口負成長。東亞面臨勞動力萎縮、內需減弱、長照財政壓力與地方鄉鎮消滅（日本「地方創生」政策由來）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>老化指數</mtext><mo>=</mo><mfrac><mrow><mn>65</mn><mtext>歲以上人口</mtext></mrow><mrow><mn>0</mn><mo>–</mo><mn>14</mn><mtext>歲人口</mtext></mrow></mfrac><mo>×</mo><mn>100</mn><mo>%</mo></mrow></math>',
                  svgCaption: "東亞四地人口結構挑戰：少子化、高齡化與人口轉型壓力",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="東亞少子高齡化指標比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="66" y1="204" x2="440" y2="204" stroke="#334155" stroke-width="1.6"/><line x1="66" y1="48" x2="66" y2="204" stroke="#334155" stroke-width="1.6"/><line x1="66" y1="104" x2="440" y2="104" stroke="#dc2626" stroke-dasharray="4 3"/><rect x="96" y="60" width="52" height="144" rx="4" fill="#dc2626"/><rect x="186" y="102" width="52" height="102" rx="4" fill="#f59e0b"/><rect x="276" y="108" width="52" height="96" rx="4" fill="#2563eb"/><rect x="366" y="128" width="52" height="76" rx="4" fill="#0d9488"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">東亞主要經濟體 65 歲以上高齡人口占比示意</text><text x="56" y="108" text-anchor="end" font-size="10" fill="#dc2626">20%</text><text x="56" y="204" text-anchor="end" font-size="10" fill="#334155">0%</text><text x="122" y="52" font-weight="700" fill="#b91c1c">~29%</text><text x="212" y="94" font-weight="700" fill="#b45309">~20%</text><text x="302" y="100" font-weight="700" fill="#1d4ed8">~19%</text><text x="392" y="120" font-weight="700" fill="#0f766e">~15%</text><text x="122" y="224" font-weight="700" fill="#1e293b">日本</text><text x="212" y="224" font-weight="700" fill="#1e293b">臺灣</text><text x="302" y="224" font-weight="700" fill="#1e293b">南韓</text><text x="392" y="224" font-weight="700" fill="#1e293b">中國大陸</text><text x="252" y="246" font-size="10" fill="#dc2626">紅虛線：20%「超高齡社會」門檻；四地皆已面臨人口負成長風險</text></g></svg>'
                }
              ],
              quickCheck:
                "高齡化社會（65 歲以上 ≥ 7%）、高齡社會（≥ 14%）、超高齡社會（≥ 20%）。"
            },
            advanced: {
              focus: "運用區位商數（LQ）量化區域專業化，並延伸剖析中國內循環與東亞地緣經濟重塑",
              keyPoints: [
                {
                  heading: "區域專業化指標：區位商數（Location Quotient, LQ）",
                  content:
                    "區位商數用來衡量某區域特定產業的集中與專業化程度：分子為該產業占當地就業人口比例，分母為該產業占全國就業人口比例。若 LQ ＞ 1，表示該區域在此產業具專業優勢且為輸出型（基本部門）；LQ ＜ 1 則表示自給不足須向外輸入。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>LQ</mtext><mo>=</mo><mfrac><mrow><msub><mi>e</mi><mi>i</mi></msub><mo>/</mo><mi>e</mi></mrow><mrow><msub><mi>E</mi><mi>i</mi></msub><mo>/</mo><mi>E</mi></mrow></mfrac></mrow></math>',
                  isExtended: false,
                  svgCaption: "區位商數 LQ 判別區域產業專業化與輸出／輸入角色",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="區位商數LQ判讀尺規圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="40" y="94" width="150" height="44" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/><rect x="196" y="94" width="88" height="44" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.6"/><rect x="290" y="94" width="150" height="44" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/><rect x="40" y="166" width="400" height="62" rx="8" fill="#eff6ff" stroke="#93c5fd"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">區位商數（LQ）判讀與區域產業定位</text><text x="115" y="120" font-weight="700" fill="#b91c1c">LQ &lt; 1（低於全國）</text><text x="240" y="120" font-weight="700" fill="#a16207">LQ ＝ 1</text><text x="365" y="120" font-weight="700" fill="#15803d">LQ &gt; 1（高度專業）</text><text x="115" y="76" font-size="10.5" fill="#991b1b">非基本部門／需輸入</text><text x="240" y="76" font-size="10.5" fill="#854d0e">剛好自給</text><text x="365" y="76" font-size="10.5" fill="#166534">基本部門／外銷輸出</text><text x="240" y="190" font-weight="700" fill="#1d4ed8">臺灣實例對照</text><text x="240" y="214" font-size="10.5" fill="#334155">新竹電子業 LQ ≫ 1（輸出）｜臺北農業 LQ ≪ 1（輸入）</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 劉易斯拐點、中等收入陷阱與日本「再工業化」",
                  content:
                    "[超綱延伸] 當開發中經濟體農村剩餘勞動力轉移殆盡、工資迅速攀升，即跨越「劉易斯拐點（Lewis Turning Point）」。中國沿海跨過此拐點後須加速轉向電動車、再生能源與高階製造以避開「中等收入陷阱」；日本則在日圓貶值與供應鏈去風險化下，藉熊本台積電設廠與北海道晶圓計畫推動半導體「再工業化」。",
                  formula: "產業轉型關鍵：人口紅利消退（劉易斯拐點） → 須以全要素生產力與技術創新接棒",
                  isExtended: true,
                  svgCaption: "[超綱延伸] 劉易斯拐點工資轉折與東亞產業升級路徑",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="劉易斯拐點工資曲線示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u1-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="204" x2="436" y2="204" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-2-u1-a2-arr)"/><line x1="60" y1="204" x2="60" y2="40" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-2-u1-a2-arr)"/><polyline points="72,172 224,172 396,64" fill="none" stroke="#dc2626" stroke-width="2.8"/><line x1="224" y1="54" x2="224" y2="204" stroke="#2563eb" stroke-dasharray="4 3"/><circle cx="224" cy="172" r="5" fill="#2563eb"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">[超綱延伸] 劉易斯拐點與勞力密集產業轉型</text><text x="48" y="54" text-anchor="end" font-weight="700" fill="#334155">工資</text><text x="144" y="156" text-anchor="middle" font-weight="700" fill="#475569">農村剩餘勞力充沛</text><text x="144" y="192" text-anchor="middle" font-size="10" fill="#64748b">低薪代工優勢期</text><text x="224" y="226" text-anchor="middle" font-weight="700" fill="#1d4ed8">劉易斯拐點</text><text x="336" y="138" text-anchor="middle" font-weight="700" fill="#b91c1c">工資急升、缺工</text><text x="336" y="162" text-anchor="middle" font-size="10" fill="#991b1b">須升級自動化或外移</text><text x="436" y="226" text-anchor="end" font-size="10" fill="#475569">工業化進程</text></g></svg>'
                }
              ],
              quickCheck:
                "區位商數 LQ ＞ 1 代表該產業集中度高於全國平均，是帶動當地外匯或區際收入的「基本部門」。"
            }
          },
          confusions: [
            {
              title: "日本工業分布 vs. 南韓工業分布與企業結構",
              compareTable: {
                headers: ["比較項目", "日本", "南韓"],
                rows: [
                  ["核心工業帶", "太平洋工業帶（臨海，背靠狹小平原與良港）", "首都圈（研發金融）＋東南臨海帶（釜山蔚山重化）"],
                  ["企業組織特色", "大企業與眾多「隱形冠軍」中小精密零組件廠共生", "少數超級財閥（三星、現代、SK、LG）高度主導 GDP"],
                  ["對外貿易策略", "上游材料與設備出口＋海外直接投資設廠", "高度出口導向、積極簽署跨國 FTA（美歐中東協）"]
                ]
              },
              trapAlert:
                "日本與南韓雖皆屬臨海出口導向經濟，但日本在全球供應鏈的護城河在於「上游關鍵材料與精密設備」，南韓則強在「財閥主導的大規模垂直整合（記憶體、造船、汽車）」。"
            },
            {
              title: "臺灣《國土計畫法》與舊制區域計畫差異",
              compareTable: {
                headers: ["比較項目", "舊制（非都市土地分區）", "新制（國土計畫四大功能分區）"],
                rows: [
                  ["規劃思維", "個案申請變更為主，容易農地零星破碎化", "總量管制與適地適性，先畫定保育與優良農地"],
                  ["四大分區", "11 種使用分區與 19 種用地，管理繁雜", "國土保育、海洋資源、農業發展、城鄉發展"]
                ]
              },
              trapAlert:
                "國土計畫的「國土保育地區」以環境敏感與防災保育優先，並非只包含國家公園，也涵蓋水庫集水區與土石流高潛勢區。"
            }
          ],
          questions: [
            {
              id: "g2-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "依臺灣《國土計畫法》劃設之四大國土功能分區，下列哪一組分類完全正確？",
              options: [
                { label: "A", text: "北部區域、中部區域、南部區域、東部區域" },
                { label: "B", text: "都會區、工業區、風景區、保護區" },
                { label: "C", text: "國土保育地區、海洋資源地區、農業發展地區、城鄉發展地區" },
                { label: "D", text: "第一級產業區、第二級產業區、第三級產業區、第四級產業區" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：《國土計畫法》明定四大功能分區為：國土保育、海洋資源、農業發展、城鄉發展地區。"
                ],
                conceptBasis: "臺灣國土計畫法四大功能分區。",
                optionAnalysis: {
                  A: "錯誤原因：北中南東為舊制區域計畫之四大生活區域。",
                  B: "錯誤原因：非國土計畫法法定四大功能分區名稱。",
                  C: "正確原因：完全符合《國土計畫法》四大功能分區。",
                  D: "錯誤原因：產業分級非土地功能分區。"
                }
              }
            },
            {
              id: "g2-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "中國大陸的「胡煥庸線」（黑河—騰衝線）在地理上最主要呈現了哪一項顯著的空間對比？",
              options: [
                { label: "A", text: "東南側僅占約 43% 面積卻承載約 94% 人口，西北側地廣人稀" },
                { label: "B", text: "西北側為高密度水稻農耕區，東南側為乾燥游牧區" },
                { label: "C", text: "此線為長江與黃河流域的南北分水嶺" },
                { label: "D", text: "此線以北全為熱帶雨林氣候，以南為冰原氣候" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：黑河—騰衝線大致貼合年降水量 400 mm 等雨量線與地勢階梯過渡帶。",
                  "步驟 2：東南側季風氣候濕潤、平原廣布，人口極度稠密；西北側乾燥高寒，人口稀疏。"
                ],
                conceptBasis: "胡煥庸線與中國人口、自然環境空間分布。",
                optionAnalysis: {
                  A: "正確原因：精準描述東南稠密、西北稀疏的人口空間格局。",
                  B: "錯誤原因：方向完全顛倒。",
                  C: "錯誤原因：長江與黃河分水嶺為秦嶺—淮河一線（東西走向）。",
                  D: "錯誤原因：氣候敘述完全錯誤。"
                }
              }
            },
            {
              id: "g2-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "日本的重工業與大型煉鋼石化廠高度集中於「太平洋工業帶」（東京灣、伊勢灣、瀨戶內海至北九州），而非日本海沿岸，其最核心的地理區位原因為何？",
              options: [
                { label: "A", text: "太平洋沿岸蘊藏日本最豐富的鐵礦與焦煤礦藏" },
                { label: "B", text: "太平洋沿岸具備眾多深水良港、腹地平原較大且面向全球主要海運航道，便於進口原料與出口成品" },
                { label: "C", text: "日本海沿岸冬季完全無降雪且全年乾燥缺水" },
                { label: "D", text: "太平洋沿岸地質最穩定，歷史上從未發生地震或海嘯" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：日本天然資源貧乏，工業屬「加工貿易型（進口原料、出口工業品）」。",
                  "步驟 2：太平洋岸多沉降良港、沿海沖積平原（關東、濃尾、大阪）大且直接對接太平洋與馬六甲航線，運費最低。"
                ],
                conceptBasis: "日本太平洋工業帶之臨海加工貿易區位。",
                optionAnalysis: {
                  A: "錯誤原因：日本鐵礦與焦煤幾乎全數依賴進口。",
                  B: "正確原因：深水良港、大都會市場與國際海運航道構成臨海優勢。",
                  C: "錯誤原因：日本海沿岸冬季迎西北季風反而多豪雪。",
                  D: "錯誤原因：太平洋沿岸緊鄰海溝，地震與海嘯風險極高。"
                }
              }
            },
            {
              id: "g2-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "南韓經濟長期呈現「大型財閥高度主導」與「積極簽署多國自由貿易協定（FTA）」兩大特徵。此發展模式對南韓帶來的最顯著正面效益與潛在風險分別為何？",
              options: [
                { label: "A", text: "正面：農業自給率達 100%；風險：完全無法出口電子產品" },
                { label: "B", text: "正面：中小企業占出口總額 95%；風險：國內零失業率" },
                { label: "C", text: "正面：集中資本快速搶占全球半導體與汽車市占並降關稅；風險：經濟高度依賴少數財閥且貧富與城鄉差距擴大" },
                { label: "D", text: "正面：擺脫所有國際景氣波動影響；風險：過度依賴原油出口" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：南韓政府戰後扶植財閥（三星、現代、SK、LG）達成規模經濟，加上與美歐中簽署 FTA 擴大出口。",
                  "步驟 2：但同時造成中小企業空間受壓縮、財閥景氣牽動全國 GDP，且資源高度集中首爾首都圈。"
                ],
                conceptBasis: "南韓財閥經濟與外向型 FTA 貿易結構之雙面影響。",
                optionAnalysis: {
                  A: "錯誤原因：FTA 反而衝擊南韓農業，且南韓為電子出口大國。",
                  B: "錯誤原因：南韓出口高度集中於大財閥而非中小企業。",
                  C: "正確原因：完整點出規模競爭力、關稅優勢與財閥壟斷集中風險。",
                  D: "錯誤原因：高度出口導向更易受國際景氣波動影響，且南韓非產油國。"
                }
              }
            },
            {
              id: "g2-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "中國大陸推動「西氣東輸」與「西電東送」等大型跨區域基礎工程，最主要是在解決下列哪一項地理空間矛盾？",
              options: [
                { label: "A", text: "西部平原過多耕地過剩、東部高山阻隔" },
                { label: "B", text: "西部煤炭全數枯竭、東部油田產量過剩" },
                { label: "C", text: "東部人口急速外遷至新疆與西藏導致缺工" },
                { label: "D", text: "能源資源（天然氣、水電、風光電）高度集中於西部，而能源消費與工業核心高度集中於東部沿海" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：中國塔里木盆地富天然氣、西南橫斷山脈富水力、西北富風光電；但長三角、珠三角、京津冀能源缺口極大。",
                  "步驟 2：跨區管線與特高壓輸電將西部資源優勢轉化為經濟收益，同時緩解東部能源短缺與空污。"
                ],
                conceptBasis: "中國能源分布與經濟消費區空間錯配之跨區調度。",
                optionAnalysis: {
                  A: "錯誤原因：中國地形西高東低，平原主要在東部。",
                  B: "錯誤原因：中國煤炭與油氣資源多分布於中西部與東北。",
                  C: "錯誤原因：人口與勞動力長期仍以由中西部流向東部為主。",
                  D: "正確原因：準確指出資源產地（西）與消費核心（東）的空間錯配。"
                }
              }
            },
            {
              id: "g2-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "計算某縣市電子零組件業的區位商數（LQ）：該縣市電子業占當地總就業人口 24%，全國電子業占全國總就業人口 6%。則該縣市此產業的 LQ 值與空間定位為何？",
              options: [
                { label: "A", text: "LQ ＝ 4.0，屬高度專業化與外銷輸出型基本部門" },
                { label: "B", text: "LQ ＝ 0.25，屬供給不足須仰賴區外輸入部門" },
                { label: "C", text: "LQ ＝ 1.8，僅能勉強供應縣內自給自足" },
                { label: "D", text: "LQ ＝ 18.0，代表該縣市完全沒有農業與服務業" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：代入區位商數公式 LQ ＝ (當地產業占比) ÷ (全國產業占比) ＝ 24% ÷ 6% ＝ 4.0。",
                  "步驟 2：LQ ＝ 4.0 遠大於 1，代表高度專業聚集，產品主要銷往區外或海外（基本部門）。"
                ],
                conceptBasis: "區位商數 LQ ＝ (e_i/e) / (E_i/E) 之計算與判讀。",
                optionAnalysis: {
                  A: "正確原因：24% ÷ 6% ＝ 4.0 ＞ 1，具高度專業輸出優勢。",
                  B: "錯誤原因：分子分母倒置算成 6% ÷ 24% ＝ 0.25。",
                  C: "錯誤原因：數值錯誤，且 LQ ＞ 1 即具輸出能力。",
                  D: "錯誤原因：誤以相減（24 − 6 ＝ 18）計算 LQ。"
                }
              }
            },
            {
              id: "g2-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科測驗",
              stem: "日本自 2014 年起大力推動「地方創生」政策，臺灣亦於 2019 年啟動地方創生元年。兩地推動該政策所欲應對的共同核心地理結構問題為何？",
              options: [
                { label: "A", text: "農村出生率過高導致鄉村土地嚴重超載" },
                { label: "B", text: "青壯年人口過度單極集中於首都圈／大都會，造成地方鄉鎮超高齡化、產業凋零與面臨「地方消滅」危機" },
                { label: "C", text: "所有沿海港口均因冰封無法對外航運" },
                { label: "D", text: "傳統製造業過度湧入偏鄉山區造成嚴重交通癱瘓" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：日本東京單極集中與臺灣北部都會磁吸，導致地方鄉鎮青年外流、超高齡化、學校裁併與商業萎縮。",
                  "步驟 2：地方創生透過盤點在地特色（地、產、人）、導入數位與設計能量，創造青年返鄉留鄉誘因以均衡國土。"
                ],
                conceptBasis: "東亞單極都會化、超高齡社會與地方創生空間治理。",
                optionAnalysis: {
                  A: "錯誤原因：日臺農村皆面臨嚴重少子化而非出生率過高。",
                  B: "正確原因：精準扣合都會單極磁吸與鄉鎮空洞化／消滅危機。",
                  C: "錯誤原因：臺灣與日本太平洋岸均為不凍港。",
                  D: "錯誤原因：偏鄉面臨的是產業流失而非製造業過度擁擠。"
                }
              }
            },
            {
              id: "g2-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科素養",
              stem: "[超綱延伸] 近年中國大陸總人口開始負成長且農村青壯年剩餘勞力枯竭，經濟學家指出中國已跨過「劉易斯拐點」。此結構轉折對東亞及全球製造業空間分布最直接的長期影響為何？",
              options: [
                { label: "A", text: "中國沿海工資大幅暴跌，吸引歐美成衣廠全面回流中國" },
                { label: "B", text: "全球製造業全面停止自動化與機器人投資" },
                { label: "C", text: "東南亞勞動力全面北遷至中國農村從事水稻耕作" },
                { label: "D", text: "中國低薪人口紅利消退，迫使勞力密集產業轉移至東南亞與南亞，中國本土則加速工業機器人自動化與高附加價值轉型" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：跨過劉易斯拐點代表無限供給的廉價農村勞動力不再，製造業工資必然結構性上升。",
                  "步驟 2：低毛利勞力密集業外移至人口更年輕的越南、印度等地；中國則必須靠資本深化、自動化（工業機器人）與綠能／電動車等高階製造突圍。"
                ],
                conceptBasis: "劉易斯拐點（Lewis Turning Point）與區域產業梯度轉移。",
                optionAnalysis: {
                  A: "錯誤原因：跨過劉易斯拐點會使工資上漲而非暴跌。",
                  B: "錯誤原因：缺工與薪資上升反而加速自動化與機器人導入。",
                  C: "錯誤原因：不符實際跨國產業與人口流動趨勢。",
                  D: "正確原因：完整推演勞力密集外移與本土自動化升級的雙重空間效應。"
                }
              }
            }
          ]
        },
        {
          id: "g2-2-u2",
          gradeId: "g2",
          gradeLabel: "高二",
          semesterId: "g2-2",
          semesterLabel: "二下",
          bookLabel: "必修地理三",
          track: "必修",
          code: "Ch5",
          title: "東南亞、南亞與西亞北非",
          subtitle: "季風亞洲與東協整合、印度軟體與人口紅利、伊斯蘭世界、石油經濟與跨國水資源衝突",
          examTags: ["學測必考", "東協整合", "印度人口紅利", "石油與水資源衝突"],
          summary:
            "探索東南亞十字路口區位與東協（ASEAN）經濟整合，剖析南亞季風變率、印度人口紅利與資訊軟體崛起，並解析西亞北非乾燥環境、伊斯蘭文化、石油經濟轉型與跨國水資源地緣衝突。",
          lessons: {
            basic: {
              focus: "認識東南亞熱帶經濟與東協區域整合、南亞季風與印度產業特色",
              keyPoints: [
                {
                  heading: "東南亞戰略位置、熱帶物產與東協（ASEAN）",
                  content:
                    "東南亞控扼太平洋與印度洋咽喉（麻六甲海峽），涵蓋中南半島與南洋群島，受多元宗教（佛教、伊斯蘭教、天主教）與殖民歷史交織影響。東協十國透過關稅減免與「東協經濟共同體（AEC）」整合市場，搭配年輕勞力成為全球「中國加一」製造轉移核心。",
                  formula: "東南亞優勢 ＝ 麻六甲航運樞紐 ＋ 熱帶農礦 ＋ 年輕人口紅利 ＋ 東協免稅區",
                  svgCaption: "東南亞中南半島與南洋群島空間分工與東協經濟整合",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="東南亞區域特色與東協經濟整合圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="48" width="196" height="106" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/><rect x="260" y="48" width="196" height="106" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="24" y="172" width="432" height="66" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.6"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">東南亞兩大地理分區與東協整合核心</text><text x="122" y="74" font-weight="700" fill="#15803d">中南半島（陸域）</text><text x="122" y="100" fill="#334155">縱谷沖積平原、稻米出口</text><text x="122" y="124" fill="#334155">越泰電子與汽車製造基地</text><text x="122" y="144" font-size="10" fill="#166534">佛教文化為主</text><text x="358" y="74" font-weight="700" fill="#1d4ed8">南洋群島（海域）</text><text x="358" y="100" fill="#334155">火山肥土、油棕與鎳礦</text><text x="358" y="124" fill="#334155">新加坡航運金融轉運核心</text><text x="358" y="144" font-size="10" fill="#1e40af">伊斯蘭教與天主教(菲)</text><text x="240" y="198" font-weight="700" fill="#a16207">東協經濟共同體（AEC）與麻六甲海峽樞紐</text><text x="240" y="222" font-size="10.5" fill="#475569">區域內部降關稅、承接全球供應鏈轉移（越南電子、印尼電動車電池）</text></g></svg>'
                },
                {
                  heading: "南亞季風農業與印度軟體外包（BPO / IT）",
                  content:
                    "南亞受喜馬拉雅山阻擋冬季冷氣團，夏季西南季風帶來豐沛雨量但年際變率大（旱澇頻繁）。印度人口躍居全球第一且中位年齡低，具備龐大「人口紅利」；憑藉英語普及、數理人才與與歐美時差互補，在班加羅爾（印度矽谷）建立世界級軟體研發與企業流程外包（BPO）中心。",
                  formula: "印度 IT 崛起條件 ＝ 英語基礎 ＋ 龐大理工人才 ＋ 低薪成本 ＋ 與美歐時差 24h 接力",
                  svgCaption: "印度經濟雙核心：西南季風農業與班加羅爾 IT 服務外包",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="南亞季風與印度IT外包優勢示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="50" width="202" height="184" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/><rect x="252" y="50" width="202" height="184" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">南亞自然條件與印度經濟雙引擎</text><text x="127" y="76" font-weight="700" fill="#047857">季風氣候與農業格局</text><text x="127" y="106" fill="#334155">● 恆河下游多雨：水稻、黃麻</text><text x="127" y="134" fill="#334155">● 西北少雨：小麥（灌溉）</text><text x="127" y="162" fill="#334155">● 德干高原黑土：棉花</text><text x="127" y="194" font-size="10" fill="#b91c1c">挑戰：西南季風強弱變率大</text><text x="353" y="76" font-weight="700" fill="#1d4ed8">班加羅爾 IT 與人口紅利</text><text x="353" y="106" fill="#334155">● 全球第一人口大國（年輕）</text><text x="353" y="134" fill="#334155">● 殖民遺緒英語溝通優勢</text><text x="353" y="162" fill="#334155">● 與美西時差 ~12.5 小時接力</text><text x="353" y="194" font-size="10" fill="#1e40af">積極發展「印度製造」電子組裝</text></g></svg>'
                }
              ],
              quickCheck:
                "印度與美國矽谷時差約 12.5~13.5 小時，矽谷工程師下班時正好交棒給班加羅爾團隊接續開發，實現 24 小時不間斷運作。"
            },
            standard: {
              focus: "解析西亞北非乾燥地形與石油經濟轉型，以及跨國河流（尼羅河、兩河、約旦河）水資源衝突",
              keyPoints: [
                {
                  heading: "西亞北非乾燥氣候、綠洲坎兒井與石油經濟轉型",
                  content:
                    "西亞與北非受副熱帶高壓籠罩呈熱帶沙漠氣候，傳統依賴地下暗渠（伊朗坎兒井 Qanat）減少蒸發並發展綠洲灌溉（棗椰、棉花）。波斯灣蘊藏全球逾半石油儲量，OPEC 產油國（如沙烏地、阿聯）為因應全球淨零減碳與油藏枯竭，積極推動經濟多元化（杜拜航運金融觀光、沙國 2030 願景）。",
                  formula: "波斯灣產油國轉型：單一原油出口 → 主權基金投資 ＋ 航運觀光 ＋ 再生能源與綠氫",
                  svgCaption: "坎兒井地下暗渠引水原理與產油國經濟多元化路徑",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="西亞坎兒井結構與綠洲灌溉剖面圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u2-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M24,78 L140,78 L250,148 L456,158 L456,236 L24,236 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><path d="M68,140 Q110,136 144,160 L350,178" fill="none" stroke="#0284c7" stroke-width="4" marker-end="url(#geo-g2-2-u2-s1-arr)"/><line x1="120" y1="78" x2="120" y2="150" stroke="#475569" stroke-width="2"/><line x1="186" y1="108" x2="186" y2="164" stroke="#475569" stroke-width="2"/><line x1="252" y1="148" x2="252" y2="170" stroke="#475569" stroke-width="2"/><rect x="354" y="144" width="84" height="14" rx="4" fill="#16a34a"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">西亞乾燥區智慧水利：坎兒井（Qanat）剖面圖</text><text x="72" y="66" text-anchor="middle" font-weight="700" fill="#92400e">高山融雪含水層</text><text x="186" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">豎井（通風清淤）</text><text x="210" y="206" text-anchor="middle" font-weight="700" fill="#0369a1">地下暗渠（重力自流、大幅降低蒸發）</text><text x="396" y="134" text-anchor="middle" font-weight="700" fill="#15803d">綠洲農田與聚落</text></g></svg>'
                },
                {
                  heading: "西亞北非跨國河流與水資源地緣衝突",
                  content:
                    "乾燥區三大外流河跨越國界，上下游築壩引水屢引衝突：（1）幼發拉底河與底格里斯河：上游土耳其興建「東南安納托利亞計畫（GAP）」大壩，減少下游敘利亞、伊拉克水量；（2）尼羅河：上游衣索比亞興建「復興大壩」，威脅下游埃及 90% 以上淡水命脈；（3）約旦河：以色列與周邊國家爭奪水源並發展海水淡化與滴灌。",
                  formula: "水資源衝突核心 ＝ 氣候乾燥缺水 ＋ 跨國河流上游截水築壩 ＋ 人口快速成長",
                  svgCaption: "西亞北非三大跨國水系上下游國家衝突關係對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="西亞北非三大跨國河流衝突對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u2-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="48" width="432" height="56" rx="8" fill="#eff6ff" stroke="#93c5fd"/><rect x="24" y="116" width="432" height="56" rx="8" fill="#f0fdf4" stroke="#86efac"/><rect x="24" y="184" width="432" height="56" rx="8" fill="#fefce8" stroke="#fde047"/><line x1="210" y1="76" x2="264" y2="76" stroke="#0284c7" stroke-width="2" marker-end="url(#geo-g2-2-u2-s2-arr)"/><line x1="210" y1="144" x2="264" y2="144" stroke="#0284c7" stroke-width="2" marker-end="url(#geo-g2-2-u2-s2-arr)"/><line x1="210" y1="212" x2="264" y2="212" stroke="#0284c7" stroke-width="2" marker-end="url(#geo-g2-2-u2-s2-arr)"/><g class="svg-anno" font-size="11"><text x="240" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">西亞北非三大跨國河流水資源地緣衝突</text><text x="116" y="72" text-anchor="middle" font-weight="700" fill="#1d4ed8">兩河流域：土耳其(GAP壩)</text><text x="116" y="92" text-anchor="middle" font-size="10" fill="#475569">上游截水發電灌溉</text><text x="360" y="72" text-anchor="middle" font-weight="700" fill="#b91c1c">下游：敘利亞、伊拉克</text><text x="360" y="92" text-anchor="middle" font-size="10" fill="#475569">農業缺水與鹽化加劇</text><text x="116" y="140" text-anchor="middle" font-weight="700" fill="#15803d">尼羅河：衣索比亞(復興壩)</text><text x="116" y="160" text-anchor="middle" font-size="10" fill="#475569">青尼羅河水力發電</text><text x="360" y="140" text-anchor="middle" font-weight="700" fill="#b91c1c">下游：蘇丹、埃及</text><text x="360" y="160" text-anchor="middle" font-size="10" fill="#475569">威脅埃及淡水與耕地命脈</text><text x="116" y="208" text-anchor="middle" font-weight="700" fill="#a16207">約旦河：黎、敘、以色列</text><text x="116" y="228" text-anchor="middle" font-size="10" fill="#475569">水源稀少多方競用</text><text x="360" y="208" text-anchor="middle" font-weight="700" fill="#b91c1c">巴勒斯坦、約旦</text><text x="360" y="228" text-anchor="middle" font-size="10" fill="#475569">以色列發展滴灌與海淡突圍</text></g></svg>'
                }
              ],
              quickCheck:
                "阿聯杜拜雖位處波斯灣，但石油儲量遠少於阿布達比，因此最早成功轉型為亞歐非航空中轉（阿聯酋航空）、自由港與觀光中心。"
            },
            advanced: {
              focus: "深化剖析能源咽喉航道（荷姆茲、曼德海峽）與產油國儲採比、財政平衡油價",
              keyPoints: [
                {
                  heading: "能源地緣咽喉：荷姆茲海峽、蘇伊士運河與曼德海峽",
                  content:
                    "全球約五分之一海運石油須經波斯灣出口「荷姆茲海峽」，亞歐貨櫃與油輪命脈則經紅海「曼德海峽—蘇伊士運河」。一旦紅海爆發武裝襲船危機，船隻被迫繞道非洲南端好望角，航程增加約 10~14 天，立即推升全球運價與通膨風險。",
                  formula: "蘇伊士航線中斷 → 繞道好望角 → 亞歐航程增約 3,500 海里（+10~14 天）",
                  isExtended: false,
                  svgCaption: "西亞北非三大全球航運咽喉與繞道好望角衝擊示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="西亞北非全球航運咽喉示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u2-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="64" width="110" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="184" y="64" width="112" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><rect x="340" y="64" width="110" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><line x1="140" y1="93" x2="180" y2="93" stroke="#2563eb" stroke-width="2" marker-end="url(#geo-g2-2-u2-a1-arr)"/><line x1="296" y1="93" x2="336" y2="93" stroke="#2563eb" stroke-width="2" marker-end="url(#geo-g2-2-u2-a1-arr)"/><rect x="44" y="156" width="392" height="74" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">西亞北非能源與貿易三大關鍵航運咽喉</text><text x="85" y="88" font-weight="700" fill="#1d4ed8">蘇伊士運河</text><text x="85" y="108" font-size="10" fill="#334155">地中海 ↔ 紅海</text><text x="240" y="88" font-weight="700" fill="#b91c1c">曼德海峽</text><text x="240" y="108" font-size="10" fill="#334155">紅海 ↔ 亞丁灣</text><text x="395" y="88" font-weight="700" fill="#b45309">荷姆茲海峽</text><text x="395" y="108" font-size="10" fill="#334155">波斯灣原油出口</text><text x="240" y="182" font-weight="700" fill="#0f172a">咽喉受阻之全球經濟連鎖效應</text><text x="240" y="208" font-size="10.5" fill="#475569">繞行非洲好望角 → 船期拉長 10~14 天 → 運價保險飆升、供應鏈斷鏈</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 石油儲採比（R/P Ratio）與荷蘭病（Dutch Disease）",
                  content:
                    "[超綱延伸] 「儲採比（R/P Ratio ＝ 已探明儲量 ÷ 年開採量）」估算油田在現行開採速度下可維持的年數；但儲量會隨探勘技術與油價變動。部分高度依賴石油出口的國家出現「荷蘭病」：龐大油元匯入推升本國匯率與物價，反而削弱本土製造業與農業的出口競爭力，加劇經濟單一脆弱性。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>儲採比 (R/P)</mtext><mo>=</mo><mfrac><mtext>已探明剩餘儲量 (R)</mtext><mtext>當年開採量 (P)</mtext></mfrac></mrow></math>',
                  isExtended: true,
                  svgCaption: "[超綱延伸] 資源出口引發「荷蘭病」之匯率與去工業化傳導機制",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="荷蘭病傳導機制流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u2-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="28" y="64" width="114" height="72" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="182" y="64" width="116" height="72" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><rect x="338" y="64" width="114" height="72" rx="8" fill="#faf5ff" stroke="#7e22ce" stroke-width="1.6"/><line x1="142" y1="100" x2="178" y2="100" stroke="#dc2626" stroke-width="2" marker-end="url(#geo-g2-2-u2-a2-arr)"/><line x1="298" y1="100" x2="334" y2="100" stroke="#dc2626" stroke-width="2" marker-end="url(#geo-g2-2-u2-a2-arr)"/><rect x="44" y="168" width="392" height="64" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">[超綱延伸] 石油出口與「荷蘭病」經濟傳導鏈</text><text x="85" y="92" font-weight="700" fill="#b45309">原油暴利出口</text><text x="85" y="116" font-size="10" fill="#334155">外匯大量湧入</text><text x="240" y="92" font-weight="700" fill="#b91c1c">本幣大幅升值</text><text x="240" y="116" font-size="10" fill="#334155">工資與物價飆高</text><text x="395" y="92" font-weight="700" fill="#7e22ce">製造業萎縮</text><text x="395" y="116" font-size="10" fill="#334155">經濟單一極脆弱</text><text x="240" y="194" font-weight="700" fill="#15803d">解方：主權財富基金（如挪威、阿布達比）</text><text x="240" y="218" font-size="10.5" fill="#334155">將油元投資海外資產，避免本幣過熱並扶植非油多元產業</text></g></svg>'
                }
              ],
              quickCheck:
                "荷蘭病並非只發生在荷蘭（1960 年代北海天然氣得名），委內瑞拉與部分西亞產油國皆曾深陷其中。"
            }
          },
          confusions: [
            {
              title: "阿拉伯世界 vs. 伊斯蘭世界 vs. 中東（西亞北非）",
              compareTable: {
                headers: ["地理／文化名詞", "劃分依據", "常見誤區辨析"],
                rows: [
                  ["阿拉伯世界", "語言與民族（阿拉伯語為主）", "伊朗（波斯語）、土耳其（突厥語）非阿拉伯國家！"],
                  ["伊斯蘭世界", "宗教信仰（穆斯林為主）", "範圍最廣，含印尼（最多穆斯林）、巴基斯坦、中亞、伊朗、土耳其等"],
                  ["西亞北非（中東）", "地理區域（乾燥氣候與歷史連結）", "含非伊斯蘭的以色列，且屬歐洲中心視角舊稱（中東）"]
                ]
              },
              trapAlert:
                "學測超愛考：伊朗與土耳其是「伊斯蘭國家」，但「不是阿拉伯國家」；全世界穆斯林人口最多的國家是東南亞的「印尼」，而非沙烏地阿拉伯！"
            },
            {
              title: "印度恆河平原東段 vs. 西段農業與降水差異",
              compareTable: {
                headers: ["分區", "年降水量", "主要農作物"],
                rows: [
                  ["恆河下游與孟加拉（東段）", "極豐沛（＞2000 mm，西南季風迎風與地形雨）", "水稻、黃麻（喜濕熱）、茶葉（阿薩姆山坡）"],
                  ["恆河上游與旁遮普（西段）", "偏少（半乾燥，仰賴融雪與灌溉）", "小麥（喜涼爽少雨）、棉花"]
                ]
              },
              trapAlert:
                "同樣位於印度北部沖積平原，東濕種水稻黃麻、西乾種小麥，切勿誤以為整個印度只種水稻！"
            }
          ],
          questions: [
            {
              id: "g2-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "關於伊斯蘭世界與阿拉伯世界的區別，下列哪一組國家的分類敘述最正確？",
              options: [
                { label: "A", text: "伊朗與土耳其皆為阿拉伯語系國家" },
                { label: "B", text: "印尼為全球穆斯林人口最多的國家，屬於伊斯蘭世界但非阿拉伯世界" },
                { label: "C", text: "以色列屬於阿拉伯聯盟成員國" },
                { label: "D", text: "菲律賓全國以伊斯蘭教為主要宗教" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：印尼人口逾 2.7 億，超過 85% 信奉伊斯蘭教，是全球穆斯林人口最多的國家，屬南島語系非阿拉伯民族。"
                ],
                conceptBasis: "伊斯蘭世界（宗教）與阿拉伯世界（語言民族）的空間界線。",
                optionAnalysis: {
                  A: "錯誤原因：伊朗說波斯語、土耳其說土耳其語，皆非阿拉伯國家。",
                  B: "正確原因：印尼是全球最大穆斯林國家，但位於東南亞、非阿拉伯國家。",
                  C: "錯誤原因：以色列以猶太人與猶太教為主，非阿拉伯聯盟成員。",
                  D: "錯誤原因：菲律賓受西班牙殖民影響，以天主教為主。"
                }
              }
            },
            {
              id: "g2-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "印度南部大城班加羅爾被譽為「印度矽谷」，成為歐美跨國企業軟體研發與資訊服務外包重鎮，下列何者「不是」促成其崛起的主要區位優勢？",
              options: [
                { label: "A", text: "當地蘊藏全球最豐富的石油與天然氣礦藏" },
                { label: "B", text: "受英國殖民歷史影響，英語普及度高" },
                { label: "C", text: "印度高等教育培養大批數理與軟體工程人才且薪資具競爭力" },
                { label: "D", text: "與美國西岸矽谷約 12~13 小時時差，可實現 24 小時跨國接力開發" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：資訊軟體產業屬知識與技術密集型，與油氣礦藏無關，且印度為石油淨進口國。"
                ],
                conceptBasis: "印度班加羅爾 IT 產業區位條件。",
                optionAnalysis: {
                  A: "正確原因（本題選非）：印度並非產油大國，軟體業也不仰賴油氣礦藏。",
                  B: "錯誤原因：英語優勢是印度承接歐美 BPO/IT 外包的關鍵。",
                  C: "錯誤原因：高素質低成本理工人才為核心優勢。",
                  D: "錯誤原因：時差互補使美印得以日夜接力開發與客服。"
                }
              }
            },
            {
              id: "g2-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "伊朗高原與中國新疆吐魯番盆地等乾燥山麓地帶，傳統農民皆修築「坎兒井（Qanat）」引水灌溉。此水利設施採用地下暗渠而非地表明渠的最主要地理考量為何？",
              options: [
                { label: "A", text: "為了避開熱帶雨林的強烈洪水沖刷" },
                { label: "B", text: "利用地下水壓將河水逆向抽上高山山頂" },
                { label: "C", text: "利用山麓坡度重力自流，同時大幅減少乾燥高溫環境下的強烈日照蒸發損失" },
                { label: "D", text: "為了讓地表全部用來興建高速公路與鐵路" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：乾燥區氣溫高、濕度極低、蒸發旺盛，若開挖地表明渠，高山融雪水尚未流抵綠洲即大幅蒸發滲漏。",
                  "步驟 2：坎兒井順沖積扇地勢開鑿地下暗渠，既靠重力免動力自流，又能隔絕烈日減少蒸發。"
                ],
                conceptBasis: "乾燥區綠洲灌溉與坎兒井調適機制。",
                optionAnalysis: {
                  A: "錯誤原因：坎兒井分布於乾燥沙漠山麓，非熱帶雨林。",
                  B: "錯誤原因：坎兒井由高處向低處重力自流，非逆向抽水。",
                  C: "正確原因：準確對應重力自流與減少乾燥蒸發兩大核心原理。",
                  D: "錯誤原因：傳統坎兒井建於數千年前，與高速公路無關。"
                }
              }
            },
            {
              id: "g2-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "衣索比亞在青尼羅河上游興建非洲最大的「復興大壩（GERD）」蓄水發電，引發下游埃及政府強烈抗議與外交危機。埃及對此高度警戒的最關鍵地理原因為何？",
              options: [
                { label: "A", text: "埃及境內降水量極高，擔心大壩潰堤導致雨林淹沒" },
                { label: "B", text: "衣索比亞位於尼羅河出海口，封鎖了埃及的蘇伊士運河" },
                { label: "C", text: "埃及的石油儲量全數集中在衣索比亞高原上" },
                { label: "D", text: "埃及全境多屬沙漠氣候，超過 90% 民生與農業用水高度仰賴尼羅河，大壩蓄水恐導致下游水量銳減" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：尼羅河約 85% 河水源自衣索比亞高原的青尼羅河。",
                  "步驟 2：埃及地處撒哈拉沙漠東緣，幾乎全體人口與耕地集中在尼羅河谷與三角洲，上游蓄水與控流直接關乎國家存亡。"
                ],
                conceptBasis: "跨國水資源衝突（尼羅河流域衣索比亞 vs. 埃及）。",
                optionAnalysis: {
                  A: "錯誤原因：埃及屬熱帶沙漠氣候，極度乾燥而非多雨。",
                  B: "錯誤原因：衣索比亞為內陸上游國，埃及才是出海口下游國。",
                  C: "錯誤原因：衝突核心為淡水命脈而非石油。",
                  D: "正確原因：精準點出埃及沙漠氣候與對尼羅河水資源的極端依賴。"
                }
              }
            },
            {
              id: "g2-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "近年東南亞的印尼禁止「未加工鎳礦原礦」出口，強制外資赴印尼當地投資興建冶煉廠與電動車電池廠。此項資源政策背後的經濟地理戰略最主要是為了達成何種目標？",
              options: [
                { label: "A", text: "擺脫單純廉價初級礦產出口模式，強制技術移轉並在國內建立高附加價值的電動車供應鏈" },
                { label: "B", text: "因印尼鎳礦已完全枯竭，無法繼續開採" },
                { label: "C", text: "降低本國就業機會以減少國內工業用電" },
                { label: "D", text: "配合歐洲要求全面關閉東南亞所有金屬冶煉業" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：印尼擁有全球最大鎳礦儲量（電動車三元鋰電池關鍵原料）。",
                  "步驟 2：實施「原礦出口禁令（下游化政策）」可迫使跨國企業在當地設冶煉與電池廠，將利潤、稅收與就業留在印尼。"
                ],
                conceptBasis: "資源民族主義與東南亞產業升級（由原礦出口轉向加工製造）。",
                optionAnalysis: {
                  A: "正確原因：精準說明印尼以原礦禁令換取在地加工與高附加價值鏈。",
                  B: "錯誤原因：印尼鎳礦儲量與產量均居世界第一。",
                  C: "錯誤原因：在地建廠目的是增加就業與產值。",
                  D: "錯誤原因：政策反而促使金屬冶煉業大舉進駐印尼。"
                }
              }
            },
            {
              id: "g2-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "某艘滿載波斯灣原油的大型油輪自波斯灣出發，欲經最短海運航線駛往荷蘭鹿特丹港，依序必須經過哪三個關鍵海峽或運河？",
              options: [
                { label: "A", text: "麻六甲海峽 → 巴拿馬運河 → 直布羅陀海峽" },
                { label: "B", text: "荷姆茲海峽 → 曼德海峽 → 蘇伊士運河" },
                { label: "C", text: "白令海峽 → 蘇伊士運河 → 荷姆茲海峽" },
                { label: "D", text: "直布羅陀海峽 → 曼德海峽 → 荷姆茲海峽" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：出波斯灣必經「荷姆茲海峽」進入阿拉伯海。",
                  "步驟 2：北轉進入紅海必經「曼德海峽」，再經「蘇伊士運河」進入地中海，最後經直布羅陀海峽北上西歐。"
                ],
                conceptBasis: "西亞北非關鍵海運航道空間順序。",
                optionAnalysis: {
                  A: "錯誤原因：麻六甲在東南亞、巴拿馬在中美洲，路線完全錯誤。",
                  B: "正確原因：由波斯灣往歐洲依序為荷姆茲 → 曼德 → 蘇伊士。",
                  C: "錯誤原因：白令海峽在北太平洋與北極海間。",
                  D: "錯誤原因：順序完全顛倒（直布羅陀最接近歐洲）。"
                }
              }
            },
            {
              id: "g2-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科測驗",
              stem: "阿拉伯聯合大公國的杜拜（Dubai）位處波斯灣沿岸，其石油收入占 GDP 比重如今已降至 5% 以下，卻成為全球最繁忙的國際航空轉運與免稅貿易樞紐之一。促成其成功轉型的關鍵地理區位因素為何？",
              options: [
                { label: "A", text: "杜拜擁有大片肥沃黑土平原適合大規模農業出口" },
                { label: "B", text: "杜拜境內煤炭與鐵礦儲量居世界第一" },
                { label: "C", text: "位居亞、歐、非三洲航程中心點，以單次中轉即可銜接全球多數主要都會，加上自由貿易區低稅制與前瞻基礎建設" },
                { label: "D", text: "杜拜人口超過兩億，具備龐大本土內需市場" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：杜拜位於歐亞非幾何中心，從杜拜直飛 8 小時內可覆蓋全球約三分之二人口，極適合作為長程航空中轉樞紐（Hub-and-Spoke）。",
                  "步驟 2：搭配傑貝阿里自由港、免稅金融中心與高端觀光建設，成功擺脫石油依賴。"
                ],
                conceptBasis: "相對位置優勢（三洲中心）與產油國後石油時代經濟轉型。",
                optionAnalysis: {
                  A: "錯誤原因：杜拜為熱帶沙漠，幾無肥沃農田。",
                  B: "錯誤原因：杜拜缺乏煤鐵礦藏。",
                  C: "正確原因：三洲幾何中樞、自由港制度與航空樞紐策略為關鍵。",
                  D: "錯誤原因：阿聯全國人口約一千萬（且多為外籍移工），內需有限。"
                }
              }
            },
            {
              id: "g2-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科素養",
              stem: "[超綱延伸] 經濟地理學上的「荷蘭病（Dutch Disease）」常用以解釋許多石油出口國（如委內瑞拉、部分產油國）長期難以建立本土製造業的困境。下列何者最準確描述荷蘭病的傳導機制？",
              options: [
                { label: "A", text: "油價長期暴跌導致全國完全沒有外匯可買機器" },
                { label: "B", text: "所有農民皆因氣候變遷感染熱帶傳染病" },
                { label: "C", text: "政府強制禁止所有國民購買本國製造的商品" },
                { label: "D", text: "大量資源出口外匯湧入推升本國貨幣實質匯率與薪資物價，反而削弱本土製造業與農業的國際出口競爭力" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：資源熱潮帶來巨額外匯，推升本幣匯率與國內非貿易部門（房地產、服務業）物價工資。",
                  "步驟 2：結果造成本國製造品出口變貴、進口商品變便宜，本土製造業迅速萎縮，形成高度依賴單一資源的脆弱結構。"
                ],
                conceptBasis: "荷蘭病（Dutch Disease）之匯率升值與去工業化機制。",
                optionAnalysis: {
                  A: "錯誤原因：荷蘭病源於資源出口「暴利過熱」推升匯率，非油價暴跌。",
                  B: "錯誤原因：「荷蘭病」為經濟學隱喻，非醫學傳染病。",
                  C: "錯誤原因：非政府禁令，而是市場匯率與成本機制所致。",
                  D: "正確原因：準確描述外匯湧入 → 本幣升值 → 排擠製造業競爭力的核心機制。"
                }
              }
            }
          ]
        },
        {
          id: "g2-2-u3",
          gradeId: "g2",
          gradeLabel: "高二",
          semesterId: "g2-2",
          semesterLabel: "二下",
          bookLabel: "必修地理三",
          track: "必修",
          code: "Ch6",
          title: "歐洲、美洲、漠南非洲與大洋洲",
          subtitle: "歐盟統合與挑戰、北美製造帶與陽光帶、拉美過度都市化、非洲殖民經濟與資源詛咒",
          examTags: ["學測必考", "歐盟統合", "北美陽光帶", "拉美與非洲發展"],
          summary:
            "比較歐盟深度經濟統合與主權挑戰、北美鐵鏽帶衰退與陽光帶崛起、拉丁美洲大莊園遺緒與過度都市化、漠南非洲殖民單一經濟與資源詛咒，以及大洋洲澳紐農礦出口結構。",
          lessons: {
            basic: {
              focus: "掌握歐盟統合層級、北美製造帶轉移與澳紐農礦經濟特色",
              keyPoints: [
                {
                  heading: "歐洲聯盟（EU）區域統合與申根／歐元區差異",
                  content:
                    "歐盟由煤鋼共同體發展為當今整合度最高的區域組織，實現商品、資本、人員與服務四大自由流通。須注意「歐盟會員國（27國）」、「歐元區（使用歐元）」與「申根區（免邊境查驗）」三者範圍並不完全重合（如瑞典屬歐盟但不用歐元；挪威、瑞士非歐盟卻屬申根區）。",
                  formula: "區域整合五階段：自由貿易區 → 關稅同盟 → 共同市場 → 經濟貨幣同盟（歐元區） → 政治統合",
                  svgCaption: "歐盟、歐元區與申根區交集關係（文氏圖示意）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="歐盟歐元區與申根區交集文氏圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><ellipse cx="196" cy="142" rx="146" ry="86" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/><ellipse cx="298" cy="142" rx="136" ry="82" fill="#f0fdf4" fill-opacity="0.65" stroke="#16a34a" stroke-width="2"/><ellipse cx="226" cy="146" rx="74" ry="50" fill="#fef3c7" fill-opacity="0.85" stroke="#d97706" stroke-width="2"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="24" font-size="12.5" font-weight="700" fill="#0f172a">歐盟（EU）、歐元區與申根區範圍交集示意</text><text x="102" y="130" font-weight="700" fill="#1d4ed8">僅歐盟</text><text x="102" y="152" font-size="10" fill="#334155">愛爾蘭</text><text x="226" y="138" font-weight="700" fill="#b45309">歐盟＋歐元＋申根</text><text x="226" y="160" font-size="10" fill="#92400e">法、德、義、西、荷</text><text x="372" y="130" font-weight="700" fill="#15803d">非歐盟但申根</text><text x="372" y="152" font-size="10" fill="#334155">挪威、瑞士、冰島</text><text x="240" y="244" font-size="10.5" fill="#475569">瑞典、波蘭、捷克：屬歐盟與申根，但保留本國貨幣</text></g></svg>'
                },
                {
                  heading: "北美空間重組：東北「鐵鏽帶」vs. 南部「陽光帶」",
                  content:
                    "美國東北部與五大湖區早年憑煤鐵資源與水運成為「製造帶」（汽車、鋼鐵），1970 年代後因外國競爭、工資高昂與重工業外移衰退，被稱為「鐵鏽帶（Rust Belt）」。人口與新興科技、航太、石化產業大舉南移至氣候溫暖、稅負較低、非工會化程度高的南部與西南部「陽光帶（Sun Belt）」（加州矽谷、德州奧斯汀與休士頓）。",
                  formula: "美國人口與產業重心遷移：東北五大湖（鐵鏽帶） ──→ 南部與西南部（陽光帶）",
                  svgCaption: "北美鐵鏽帶衰落與陽光帶崛起之空間推拉力對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="北美鐵鏽帶與陽光帶遷移對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u3-b2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="28" y="52" width="184" height="176" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/><rect x="268" y="52" width="184" height="176" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/><line x1="212" y1="140" x2="262" y2="140" stroke="#dc2626" stroke-width="2.4" marker-end="url(#geo-g2-2-u3-b2-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">美國產業與人口空間轉移：鐵鏽帶 → 陽光帶</text><text x="120" y="78" font-weight="700" fill="#334155">東北五大湖（鐵鏽帶）</text><text x="120" y="108" fill="#475569">● 底特律、匹茲堡、克里夫蘭</text><text x="120" y="136" fill="#475569">● 傳統鋼鐵汽車外移衰落</text><text x="120" y="164" fill="#475569">● 冬季嚴寒、工會成本高</text><text x="120" y="196" font-size="10" fill="#1d4ed8">轉型：醫療生技與大學研發</text><text x="360" y="78" font-weight="700" fill="#c2410c">南部西南部（陽光帶）</text><text x="360" y="108" fill="#475569">● 矽谷、德州奧斯汀、休士頓</text><text x="360" y="136" fill="#475569">● 軟體、航太、油氣與退休移入</text><text x="360" y="164" fill="#475569">● 氣候溫暖、低稅負與地價低</text><text x="360" y="196" font-size="10" fill="#b91c1c">挑戰：水資源短缺與熱浪</text></g></svg>'
                }
              ],
              quickCheck:
                "英國已於 2020 年正式脫歐（Brexit），既非歐盟會員國亦不使用歐元、不屬申根區。"
            },
            standard: {
              focus: "剖析拉丁美洲殖民大莊園遺緒與過度都市化，以及漠南非洲單一初級出口與資源詛咒",
              keyPoints: [
                {
                  heading: "拉丁美洲：大莊園制度、貧富懸殊與過度都市化",
                  content:
                    "拉丁美洲受西葡殖民「大莊園制（Latifundia）」影響，土地高度集中於少數地主，大量失地農民湧入大都市（聖保羅、墨西哥城、布宜諾斯艾利斯）謀生。但都市工業吸納能力不足，形成高達 80% 以上的「過度都市化（假性都市化）」，伴隨大片山坡貧民窟（如巴西 Favela）、治安與非正式經濟問題。",
                  formula: "拉美過度都市化 ＝ 鄉村土地集中推力 ≫ 都市工業就業吸力 → 都市化率高但貧民窟廣布",
                  svgCaption: "拉丁美洲鄉村土地集中推動過度都市化與貧民窟之因果鏈",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉丁美洲過度都市化因果流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u3-s1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="64" width="120" height="74" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="180" y="64" width="120" height="74" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><rect x="336" y="64" width="120" height="74" rx="8" fill="#faf5ff" stroke="#7e22ce" stroke-width="1.6"/><line x1="144" y1="101" x2="176" y2="101" stroke="#475569" stroke-width="1.8" marker-end="url(#geo-g2-2-u3-s1-arr)"/><line x1="300" y1="101" x2="332" y2="101" stroke="#475569" stroke-width="1.8" marker-end="url(#geo-g2-2-u3-s1-arr)"/><rect x="36" y="168" width="408" height="66" rx="8" fill="#eff6ff" stroke="#93c5fd"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">拉丁美洲殖民遺緒與「過度都市化」成因</text><text x="84" y="92" font-weight="700" fill="#b45309">大莊園土地集中</text><text x="84" y="116" font-size="10" fill="#334155">農民失地貧困</text><text x="240" y="92" font-weight="700" fill="#b91c1c">大量湧入首善城</text><text x="240" y="116" font-size="10" fill="#334155">鄉村推力遠大吸力</text><text x="396" y="92" font-weight="700" fill="#7e22ce">過度都市化景觀</text><text x="396" y="116" font-size="10" fill="#334155">貧民窟與非正式經濟</text><text x="240" y="194" font-weight="700" fill="#1d4ed8">關鍵區分：拉美都市化率（~81%）高於亞洲，卻屬開發中區域</text><text x="240" y="218" font-size="10.5" fill="#475569">例：巴西里約山坡貧民窟（Favela）、墨西哥城人口過度膨脹</text></g></svg>'
                },
                {
                  heading: "漠南非洲：殖民直線疆界、單一經濟與資源詛咒",
                  content:
                    "歐洲列強 1884 年柏林會議依經緯線瓜分非洲，硬生生切割原有部族並將敵對族群併入同國，埋下獨立後內戰根源。經濟上長期淪為熱帶經濟作物（可可、咖啡）與礦產（銅、鈷、石油）的「單一初級出口」附庸，鐵路呈「由礦區直通港口的樹枝狀（無內陸橫向聯網）」，陷入「資源詛咒（Resource Curse）」。",
                  formula: "殖民空間結構 ＝ 筆直人為國界（族群衝突） ＋ 礦區直通港口鐵路 ＋ 單一初級出口",
                  svgCaption: "漠南非洲殖民樹枝狀交通網與單一經濟依賴結構",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="漠南非洲殖民鐵路網與資源詛咒圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u3-s2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="48" width="206" height="184" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><line x1="68" y1="60" x2="68" y2="220" stroke="#0284c7" stroke-width="3"/><line x1="196" y1="88" x2="74" y2="88" stroke="#dc2626" stroke-width="2" marker-end="url(#geo-g2-2-u3-s2-arr)"/><line x1="204" y1="140" x2="74" y2="140" stroke="#dc2626" stroke-width="2" marker-end="url(#geo-g2-2-u3-s2-arr)"/><line x1="196" y1="192" x2="74" y2="192" stroke="#dc2626" stroke-width="2" marker-end="url(#geo-g2-2-u3-s2-arr)"/><circle cx="196" cy="88" r="5" fill="#b45309"/><circle cx="204" cy="140" r="5" fill="#b45309"/><circle cx="196" cy="192" r="5" fill="#b45309"/><rect x="256" y="48" width="198" height="184" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="240" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">漠南非洲殖民交通格局與「資源詛咒」</text><text x="50" y="140" text-anchor="middle" font-weight="700" fill="#0369a1">港口</text><text x="196" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">可可莊園</text><text x="204" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">銅／鈷礦</text><text x="196" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">原油產區</text><text x="148" y="218" text-anchor="middle" font-size="10" fill="#b91c1c">缺乏內陸橫向聯繫</text><text x="355" y="76" text-anchor="middle" font-weight="700" fill="#0f172a">資源詛咒核心成因</text><text x="268" y="106" fill="#334155">1. 初級品價格波動劇烈</text><text x="268" y="134" fill="#334155">2. 利潤被跨國與權貴壟斷</text><text x="268" y="162" fill="#334155">3. 爭奪礦產引發武裝衝突</text><text x="268" y="190" fill="#334155">4. 忽視教育與基礎製造業</text><text x="268" y="216" font-size="10" fill="#15803d">破局：非洲自貿區(AfCFTA)</text></g></svg>'
                }
              ],
              quickCheck:
                "澳洲與紐西蘭雖也以農礦出口（鐵礦、煤炭、羊毛、乳製品）為主，但憑藉穩定法治、高教育水準與資本機械化成為高所得國家，證明資源豐富並非必然導致資源詛咒。"
            },
            advanced: {
              focus: "量化比較貿易條件惡化（Terms of Trade）與歐元區貨幣政策統一之結構性矛盾",
              keyPoints: [
                {
                  heading: "大洋洲澳紐經濟與亞太經濟重心轉移",
                  content:
                    "澳洲擁有世界級鐵礦、焦煤與鋰礦儲量，紐西蘭以溫帶海洋性氣候發展世界領先的草飼酪農與奇異果園藝。兩國早年高度依賴英國大英國協市場，英國 1973 年加入歐共體後，澳紐迅速轉向東亞（中國、日本、南韓）市場，呈現「文化屬西方、經貿高度融入亞太」的格局。",
                  formula: "澳紐經貿轉向：歐洲宗主國（英國） ──→ 東亞製造核心（中、日、韓）",
                  isExtended: false,
                  svgCaption: "澳洲與紐西蘭出口結構與市場重心由歐洲轉向亞太",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="澳紐經濟結構與市場轉向圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u3-a1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="28" y="54" width="180" height="172" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.6"/><rect x="272" y="54" width="180" height="172" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/><line x1="208" y1="140" x2="268" y2="140" stroke="#0d9488" stroke-width="2.4" marker-end="url(#geo-g2-2-u3-a1-arr)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">澳洲與紐西蘭核心出口與亞太經貿整合</text><text x="118" y="80" font-weight="700" fill="#a16207">澳紐優勢供給</text><text x="118" y="110" fill="#334155">● 澳洲：鐵礦、焦煤、鋰礦</text><text x="118" y="138" fill="#334155">● 澳洲：小麥、牛羊牧業</text><text x="118" y="166" fill="#334155">● 紐西蘭：乳製品、奇異果</text><text x="118" y="198" font-size="10" fill="#854d0e">機械化、高附加價值農礦</text><text x="362" y="80" font-weight="700" fill="#0f766e">東亞與亞太需求</text><text x="362" y="110" fill="#334155">● 中日韓鋼鐵與電池原料</text><text x="362" y="138" fill="#334155">● 亞太中產階級高質乳肉</text><text x="362" y="166" fill="#334155">● 加入 RCEP 與 CPTPP</text><text x="362" y="198" font-size="10" fill="#047857">文化西方、經貿深度亞太化</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 貿易條件（Terms of Trade）與歐元區「統一貨幣、分散財政」困境",
                  content:
                    "[超綱延伸] 貿易條件指數（TOT ＝ 出口價格指數 ÷ 進口價格指數 × 100）衡量一國單位出口能換取的進口商品量；初級產品出口國常因原物料跌價、進口工業品漲價而面臨「貿易條件惡化（TOT ＜ 100）」。此外，歐元區實行統一貨幣（歐洲央行利率一致）卻無統一財政，導致希臘、義大利等南歐國家在歐債危機時無法透過本幣貶值救出口，形成結構性失衡。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>貿易條件指數 (TOT)</mtext><mo>=</mo><mfrac><mtext>出口價格指數</mtext><mtext>進口價格指數</mtext></mfrac><mo>×</mo><mn>100</mn></mrow></math>',
                  isExtended: true,
                  svgCaption: "[超綱延伸] 貿易條件（TOT）剪刀差與初級出口國困境示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="貿易條件剪刀差示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="geo-g2-2-u3-a2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="204" x2="436" y2="204" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-2-u3-a2-arr)"/><line x1="60" y1="204" x2="60" y2="40" stroke="#334155" stroke-width="1.8" marker-end="url(#geo-g2-2-u3-a2-arr)"/><line x1="60" y1="126" x2="424" y2="126" stroke="#94a3b8" stroke-dasharray="4 3"/><polyline points="72,126 168,110 264,88 360,70 416,58" fill="none" stroke="#2563eb" stroke-width="2.6"/><polyline points="72,126 168,136 264,154 360,168 416,178" fill="none" stroke="#dc2626" stroke-width="2.6"/><g class="svg-anno" font-size="11"><text x="240" y="24" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">[超綱延伸] 工業製成品 vs. 初級農礦品貿易條件剪刀差</text><text x="48" y="130" text-anchor="end" font-size="10" fill="#64748b">100</text><text x="316" y="64" font-weight="700" fill="#1d4ed8">進口工業品價格指數</text><text x="316" y="190" font-weight="700" fill="#b91c1c">出口初級品價格指數</text><text x="240" y="232" text-anchor="middle" font-size="10.5" fill="#475569">TOT &lt; 100（貿易條件惡化）：須出口更多農礦才能換回同量機械</text></g></svg>'
                }
              ],
              quickCheck:
                "當 TOT ＞ 100 表示貿易條件改善（出口漲得比進口快）；TOT ＜ 100 則表示貿易條件惡化，對單一初級品出口國尤為不利。"
            }
          },
          confusions: [
            {
              title: "北美鐵鏽帶（Rust Belt）vs. 陽光帶（Sun Belt）",
              compareTable: {
                headers: ["比較項目", "鐵鏽帶（東北與五大湖）", "陽光帶（南部與西南部）"],
                rows: [
                  ["自然條件", "冬季寒冷、近煤鐵與五大湖水運", "氣候溫暖晴朗、冬季日照足、部分區缺水"],
                  ["代表產業", "傳統鋼鐵、汽車重工（衰退後轉型醫療教育）", "資通訊軟體（矽谷）、航太、石化、生技、觀光"],
                  ["勞工與稅制", "工會力量強、薪資與稅負偏高", "企業稅負較低、勞資彈性較大"]
                ]
              },
              trapAlert:
                "陽光帶並非只指氣候炎熱的沙漠！它橫跨加州矽谷、德州、佛羅里達至北卡研究三角，是美國戰後高成長與人口淨移入的核心走廊。"
            },
            {
              title: "歐盟（EU）vs. 歐元區（Eurozone）vs. 申根區（Schengen）",
              compareTable: {
                headers: ["組織／協定", "核心機能", "常見例外代表國家"],
                rows: [
                  ["歐盟（EU）", "單一市場、關稅同盟、共同農業與貿易政策", "挪威、瑞士、英國皆「非」歐盟會員國"],
                  ["歐元區", "共同貨幣歐元、由歐洲央行統一貨幣政策", "瑞典、丹麥、波蘭、捷克屬歐盟但「不用」歐元"],
                  ["申根區", "取消內部邊境護照查驗、人員自由通行", "愛爾蘭屬歐盟但「非」申根；瑞士、挪威非歐盟卻「屬」申根"]
                ]
              },
              trapAlert:
                "考題常問「持申根簽證是否可通行挪威／瑞士？」答案是「可以」，因為挪威與瑞士雖非歐盟會員國，卻皆為申根公約國！"
            }
          ],
          questions: [
            {
              id: "g2-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "關於歐洲聯盟（EU）、歐元區與申根區的成員關係，下列哪一項敘述正確？",
              options: [
                { label: "A", text: "所有歐盟會員國皆強制使用歐元作為唯一法定貨幣" },
                { label: "B", text: "挪威與瑞士雖非歐盟會員國，但皆加入申根區，人員可免邊境查驗自由往來" },
                { label: "C", text: "英國目前仍是歐元區與申根區的核心成員國" },
                { label: "D", text: "申根區的核心功能是統一全歐洲各國的所得稅稅率" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：挪威、瑞士、冰島非歐盟會員國，但透過協定加入申根區，實現人員免邊檢通行。"
                ],
                conceptBasis: "歐盟、歐元區與申根區之功能與成員差異。",
                optionAnalysis: {
                  A: "錯誤原因：瑞典、波蘭、丹麥、捷克等歐盟國皆保留本國貨幣。",
                  B: "正確原因：準確指出挪威、瑞士「非歐盟但屬申根」的關係。",
                  C: "錯誤原因：英國已於 2020 年脫歐，且從未加入歐元區或申根區。",
                  D: "錯誤原因：申根區功能為邊境免查驗，各國稅率仍由各國自訂。"
                }
              }
            },
            {
              id: "g2-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "美國 1970 年代以後，人口與新興高科技、航太及商業服務業大量由東北部五大湖區遷往南部與西南部，此一空間重組現象被稱為從「鐵鏽帶」轉向何處？",
              options: [
                { label: "A", text: "陽光帶（Sun Belt）" },
                { label: "B", text: "小麥帶（Wheat Belt）" },
                { label: "C", text: "乳酪帶（Dairy Belt）" },
                { label: "D", text: "極地凍原帶（Tundra Belt）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：美國南部與西南部（加州、德州、亞利桑那、佛州等）因氣候溫暖、稅負低與新興科技航太聚落崛起，稱為「陽光帶」。"
                ],
                conceptBasis: "美國鐵鏽帶與陽光帶之區域消長。",
                optionAnalysis: {
                  A: "正確原因：陽光帶為美國人口與新興產業淨移入重心。",
                  B: "錯誤原因：小麥帶位於大平原中央，屬粗放商業穀物農業區。",
                  C: "錯誤原因：乳酪帶位於五大湖周邊，與東北舊工業區重疊。",
                  D: "錯誤原因：極地凍原位於阿拉斯加北端，人口稀少。"
                }
              }
            },
            {
              id: "g2-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "拉丁美洲的都市化程度超過 80%，甚至高於許多亞洲新興工業國，但多數大都市周圍卻廣布缺乏水電與衛生設施的貧民窟（如巴西 Favela）。造成此種「過度都市化」的最核心結構原因為何？",
              options: [
                { label: "A", text: "拉美各國政府強制拆毀所有鄉村農舍" },
                { label: "B", text: "拉美製造業高度發達，薪資遠高於西歐各國" },
                { label: "C", text: "受殖民大莊園土地高度集中影響，失地農民被迫湧入都市，但都市工業吸納就業能力嚴重不足" },
                { label: "D", text: "拉美全境皆為冰河地形，無法從事任何農業活動" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：拉美土地集中於少數大莊園主，鄉村貧困推力極強，迫使大批農民遷往大城求生。",
                  "步驟 2：但都市第二級產業吸納力遠不及人口湧入速度，形成高都市化率與龐大貧民窟並存的「過度都市化」。"
                ],
                conceptBasis: "拉丁美洲大莊園制度與過度都市化（假性都市化）。",
                optionAnalysis: {
                  A: "錯誤原因：非政府強制拆毀農舍所致。",
                  B: "錯誤原因：拉美製造業吸納力不足才是貧民窟成因。",
                  C: "正確原因：精準點出鄉村推力過大與都市工業吸力不足的落差。",
                  D: "錯誤原因：拉美橫跨熱帶與溫帶，農牧資源極豐富。"
                }
              }
            },
            {
              id: "g2-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "觀察漠南非洲許多國家的鐵路網分布圖，常可見鐵路線呈「由內陸礦區或熱帶莊園筆直通往沿海港口，但內陸各城鎮之間幾乎沒有橫向連結」的樹枝狀格局。此交通形態最主要反映了下列哪一項歷史背景？",
              options: [
                { label: "A", text: "非洲內陸全數為大湖泊無法鋪設橫向鐵路" },
                { label: "B", text: "現代非洲國家刻意設計以促進內陸跨國區域貿易" },
                { label: "C", text: "非洲當地完全沒有任何城鎮與人口居住於內陸" },
                { label: "D", text: "歐洲殖民時期為了將內陸農礦資源以最短路徑掠奪運往港口出口至宗主國，而非服務殖民地內部整合" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：殖民母國投資鐵路的目的在於高效率抽取銅、鐵、咖啡、可可等初級資源運回歐洲。",
                  "步驟 2：故鐵路皆由產地直達海港，缺乏內陸橫向聯繫，導致非洲獨立後區域內部貿易整合困難。"
                ],
                conceptBasis: "漠南非洲殖民經濟之樹枝狀交通空間結構。",
                optionAnalysis: {
                  A: "錯誤原因：漠南非洲主體為古老高原，非全為湖泊。",
                  B: "錯誤原因：促進內部貿易需要網狀互聯，而非單向直通港口。",
                  C: "錯誤原因：東非高原與西非內陸有多個人口稠密都會。",
                  D: "正確原因：精準說明殖民掠奪導向的「產地→港口」單向設計。"
                }
              }
            },
            {
              id: "g2-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "1973 年英國加入歐洲經濟共同體後，澳洲與紐西蘭的出口貿易方向出現劇烈轉折，如今兩國最大貿易夥伴多集中於東亞（如中國、日本、南韓）。此貿易重心轉移反映出澳紐與東亞之間最核心的經濟關係為何？",
              options: [
                { label: "A", text: "高度互補：澳紐輸出優質鐵礦、煤炭、鋰礦與乳肉農產，東亞提供龐大製造業原料需求與消費市場" },
                { label: "B", text: "完全競爭：澳紐與東亞皆以大量廉價成衣代工為主" },
                { label: "C", text: "文化同源：澳紐全面改以漢字與東亞語言為官方語言" },
                { label: "D", text: "地理接壤：澳洲與中國之間已建成高速鐵路跨海大橋" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：英國加入歐共體使澳紐喪失原有英聯邦優惠關稅，被迫開拓鄰近且快速工業化的東亞市場。",
                  "步驟 2：澳紐地廣人稀富農礦資源，東亞地狹人稠工業發達，雙方形成高度資源與市場互補。"
                ],
                conceptBasis: "澳紐出口結構與亞太區域經濟互補。",
                optionAnalysis: {
                  A: "正確原因：精準點出澳紐農礦供給與東亞工業市場之互補關係。",
                  B: "錯誤原因：澳紐工資極高，非廉價成衣代工國。",
                  C: "錯誤原因：澳紐官方語言仍為英語（紐西蘭另含毛利語）。",
                  D: "錯誤原因：澳中隔海數千公里，仰賴海運與空運。"
                }
              }
            },
            {
              id: "g2-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "漠南非洲許多礦產與石油極度豐富的國家（如剛果民主共和國、奈及利亞），人均所得與人類發展指數卻長期落後於資源匱乏的東亞經濟體。此現象在地理與發展經濟學上被稱為「資源詛咒」，下列何者最可能是其關鍵成因？",
              options: [
                { label: "A", text: "當地礦產在國際市場完全沒有任何用途與買家" },
                { label: "B", text: "資源暴利容易滋生貪腐、武裝內戰與經濟單一化，並排擠教育投資與本土製造業發展" },
                { label: "C", text: "所有非洲國家皆全面禁止開採任何地下礦藏" },
                { label: "D", text: "開採礦產導致當地人口在十年內歸零" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：資源詛咒的核心在於制度治理薄弱：資源租金易引發尋租貪腐與派系武裝爭奪，同時因過度依賴單一出口而忽視人力資本與多元產業。"
                ],
                conceptBasis: "資源詛咒（Resource Curse）之制度與產業單一化機制。",
                optionAnalysis: {
                  A: "錯誤原因：鈷、銅、石油皆為全球高需求關鍵戰略資源。",
                  B: "正確原因：準確說明貪腐衝突、經濟單一與忽視人力資本等核心機制。",
                  C: "錯誤原因：非洲多國高度依賴礦產開採作為財政來源。",
                  D: "錯誤原因：漠南非洲反而是全球人口成長最快的區域。"
                }
              }
            },
            {
              id: "g2-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科測驗",
              stem: "2010 年代歐洲主權債務危機（歐債危機）爆發時，希臘、西班牙等南歐歐元區國家無法像非歐元區國家那樣透過「本國貨幣大幅貶值」來刺激出口與觀光復甦，最根本的制度結構原因為何？",
              options: [
                { label: "A", text: "南歐各國完全沒有任何觀光資源與港口設施" },
                { label: "B", text: "歐盟禁止南歐國家與歐洲以外任何國家貿易" },
                { label: "C", text: "歐元區採行統一貨幣與單一央行利率政策，但各國財政各自獨立，個別危機國已喪失獨立貨幣貶值工具" },
                { label: "D", text: "歐元匯率固定與黃金 1:1 掛鉤永遠無法變動" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：加入歐元區後，各國將貨幣發行權與利率政策移交給歐洲中央銀行（ECB）。",
                  "步驟 2：當德國經濟強勁而希臘陷入衰退時，歐元無法只為希臘單獨貶值，且歐盟缺乏統一跨國財政移轉，導致南歐被迫實施嚴酷財政緊縮。"
                ],
                conceptBasis: "歐元區「統一貨幣、分散財政」之結構性矛盾。",
                optionAnalysis: {
                  A: "錯誤原因：地中海沿岸為全球頂級觀光勝地。",
                  B: "錯誤原因：歐盟積極與全球簽署貿易協定，並無此禁令。",
                  C: "正確原因：精準點出單一貨幣喪失獨立匯率調節工具的核心矛盾。",
                  D: "錯誤原因：歐元採浮動匯率，不與黃金掛鉤。"
                }
              }
            },
            {
              id: "g2-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科素養",
              stem: "[超綱延伸] 某非洲初級農礦出口國在 2020 年（基期）的出口價格指數與進口價格指數皆為 100。至 2025 年，該國主力出口可可豆價格指數跌至 80，而進口機械設備價格指數漲至 125。則 2025 年該國的貿易條件指數（TOT）與經濟意涵為何？",
              options: [
                { label: "A", text: "TOT ＝ 156.3，貿易條件大幅改善" },
                { label: "B", text: "TOT ＝ 80.0，代表該國完全沒有通貨膨脹" },
                { label: "C", text: "TOT ＝ 100.0，貿易條件維持完全不變" },
                { label: "D", text: "TOT ＝ 64.0，貿易條件嚴重惡化，須出口更多農礦才能換回同量進口機械" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：代入貿易條件公式 TOT ＝ (出口價格指數 ÷ 進口價格指數) × 100。",
                  "步驟 2：TOT ＝ (80 ÷ 125) × 100 ＝ 0.64 × 100 ＝ 64.0。",
                  "步驟 3：因 TOT ＝ 64.0 遠低於基期 100，表示貿易條件惡化，每單位出口的國際購買力大幅縮水。"
                ],
                conceptBasis: "貿易條件指數（Terms of Trade）計算與初級出口國貿易惡化現象。",
                optionAnalysis: {
                  A: "錯誤原因：分子分母倒置算成 (125 ÷ 80) × 100 ＝ 156.25。",
                  B: "錯誤原因：僅看出口價格指數 80，未除以進口價格指數 125。",
                  C: "錯誤原因：進出口價格明顯背離，TOT 絕非 100。",
                  D: "正確原因：(80 ÷ 125) × 100 ＝ 64.0 ＜ 100，貿易條件惡化。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
