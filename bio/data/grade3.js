/* eslint-disable max-len */
// 高三選修生物 III & IV（108 課綱）完整數位講義、SVG 教學圖解與題庫
// 非商業開源教材（程式碼 PolyForm Noncommercial 1.0.0；內容與圖解 CC BY-NC-SA 4.0）

window.BIO_DATA_G3 = {
  gradeId: "b3",
  gradeLabel: "高三選修生物 III & IV",
  semesters: [
    {
      semesterId: "b3-1",
      semesterLabel: "三上",
      bookTitle: "選修生物 III：動物生理與免疫防禦",
      units: [
        {
          id: "b3-1-u1",
          gradeId: "b3",
          gradeLabel: "高三",
          semesterId: "b3-1",
          semesterLabel: "三上",
          bookLabel: "選修生物III",
          track: "選修III",
          code: "Ch1",
          title: "動物的循環、呼吸與消化吸收",
          subtitle: "心動週期與 ECG、血紅素氧解離曲線與波爾效應、微血管史塔林力、消化吸收",
          examTags: ["分科核心", "選修生物III", "圖表判讀"],
          summary:
            "整合哺乳類閉鎖式雙循環的心動週期與心電圖波形、微血管靜水壓與滲透壓交換機制、血紅素協同結合與波爾效應氣體運輸，以及消化道分區酵素與小腸絨毛吸收路徑。",
          lessons: {
            basic: {
              focus: "掌握心動週期瓣膜開閉、心電圖 P-QRS-T 對應事件，以及消化道各區主要酵素與吸收路徑",
              keyPoints: [
                {
                  heading: "心動週期、心音與心電圖（ECG）對應",
                  content:
                    "一次完整心動週期約 0.8 秒（心率 75 次/分），依序為心房收縮期、心室收縮期與全心舒張期。心電圖 P 波代表心房去極化（觸發心房收縮），QRS 複合波代表心室去極化（心室收縮並伴隨房室瓣關閉產生第一心音「撲」），T 波代表心室再極化（心室舒張並伴隨半月瓣關閉產生第二心音「通」）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>CO</mi><mo>=</mo><mi>HR</mi><mo>×</mo><mi>SV</mi></mrow></math>（心輸出量＝心率 × 心搏量，約 75 × 70 mL ≈ 5.25 L/min）',
                  svgCaption: "心電圖 P-QRS-T 波形與心室收縮、第一／第二心音時間對應",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="心電圖P-QRS-T波形與心音時間對應圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u1-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2563eb"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="36" y1="146" x2="452" y2="146" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/><line x1="36" y1="210" x2="452" y2="210" stroke="#334155" stroke-width="1.6" marker-end="url(#bio-b3-1-u1-arr1)"/><path d="M 44 146 L 86 146 Q 102 122 118 146 L 146 146 L 154 162 L 168 62 L 182 174 L 192 146 L 244 146 Q 272 108 300 146 L 352 146 Q 368 122 384 146 L 414 146 L 422 162 L 436 66" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linejoin="round"/><rect x="150" y="182" width="144" height="20" rx="4" fill="#fee2e2" stroke="#f87171" stroke-width="1.2"/><rect x="298" y="182" width="114" height="20" rx="4" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.2"/><line x1="168" y1="62" x2="168" y2="182" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="300" y1="146" x2="300" y2="182" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,3"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">心電圖（ECG）波形與心動週期對應</text><text x="102" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">P 波</text><text x="102" y="96" text-anchor="middle" font-size="10.5" fill="#334155">心房去極化</text><text x="168" y="52" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">QRS 波</text><text x="240" y="76" text-anchor="middle" font-size="10.5" fill="#b91c1c">心室去極化（第一心音）</text><text x="272" y="110" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">T 波</text><text x="348" y="102" text-anchor="middle" font-size="10.5" fill="#1d4ed8">心室再極化（第二心音）</text><text x="222" y="196" text-anchor="middle" font-size="10.5" font-weight="600" fill="#991b1b">心室收縮期（房室瓣閉）</text><text x="355" y="196" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e40af">舒張期（半月瓣閉）</text><text x="240" y="238" text-anchor="middle" font-size="11" fill="#475569">時間 t（一次完整心動週期 ≈ 0.8 s，心率 75 次/分）</text></g></svg>'
                },
                {
                  heading: "消化道分區酵素與小腸絨毛吸收雙路徑",
                  content:
                    "澱粉於口腔（唾液澱粉酶）與小腸（胰澱粉酶）分解為雙醣，再由小腸黏膜雙醣酶分解為單醣；蛋白質於胃（胃蛋白酶，強酸 pH≈2）與小腸（胰蛋白酶、肽酶，弱鹼）分解為胺基酸；脂質經膽汁乳化（物理作用）再由胰脂酶分解為脂肪酸與單酸甘油酯。水溶性養分（單醣、胺基酸）入絨毛微血管經肝門靜脈入肝；脂溶性養分重組為乳糜微粒入乳糜管經淋巴回鎖骨下靜脈。",
                  formula: "水溶性養分 → 微血管 → 肝門靜脈 → 肝臟；脂溶性養分 → 乳糜管 → 胸管 → 左鎖骨下靜脈",
                  svgCaption: "小腸絨毛構造與水溶性／脂溶性養分雙吸收路徑對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="小腸絨毛水溶性與脂溶性養分雙路徑吸收圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#059669"/></marker><marker id="bio-b3-1-u1-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#d97706"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><path d="M 94 214 L 94 112 Q 94 58 148 58 Q 202 58 202 112 L 202 214 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><path d="M 114 214 L 114 116 Q 114 78 148 78 Q 182 78 182 116 L 182 214" fill="none" stroke="#dc2626" stroke-width="2.4"/><rect x="141" y="92" width="14" height="122" rx="7" fill="#a7f3d0" stroke="#059669" stroke-width="1.8"/><rect x="240" y="54" width="218" height="72" rx="9" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/><rect x="240" y="142" width="218" height="72" rx="9" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/><line x1="184" y1="96" x2="236" y2="88" stroke="#d97706" stroke-width="2" marker-end="url(#bio-b3-1-u1-arr3)"/><line x1="156" y1="168" x2="236" y2="176" stroke="#059669" stroke-width="2" marker-end="url(#bio-b3-1-u1-arr2)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">小腸絨毛構造與養分雙吸收路徑</text><text x="148" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">單層柱狀上皮（微絨毛）</text><text x="56" y="128" text-anchor="middle" font-size="10.5" fill="#b91c1c">微血管網</text><text x="148" y="234" text-anchor="middle" font-size="11" font-weight="600" fill="#047857">中央乳糜管</text><text x="349" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">水溶性路徑（微血管）</text><text x="349" y="96" text-anchor="middle" font-size="10.5" fill="#334155">單醣、胺基酸、水溶性維生素</text><text x="349" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#dc2626">→ 肝門靜脈 → 肝臟代謝調節</text><text x="349" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">脂溶性路徑（乳糜管）</text><text x="349" y="184" text-anchor="middle" font-size="10.5" fill="#334155">脂肪酸＋單酸甘油酯→乳糜微粒</text><text x="349" y="202" text-anchor="middle" font-size="10.5" font-weight="600" fill="#059669">→ 淋巴管 → 胸管 → 鎖骨下靜脈</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『P房去、QRS室去第一音、T室再第二音；水溶走肝門，脂溶乳糜入淋巴。』"
            },
            standard: {
              focus: "定量理解血紅素 S 型氧解離曲線、波爾效應右移機制，以及微血管動脈端與靜脈端的史塔林力平衡",
              keyPoints: [
                {
                  heading: "血紅素氧解離曲線與波爾效應（Bohr Effect）",
                  content:
                    "血紅素（Hb）具四級構造與四個血基質，呈現正協同結合使氧飽和曲線呈 S 型。當組織代謝旺盛時，PCO₂ 上升、H⁺ 濃度增加（pH 下降）且溫度升高，使血紅素對氧的親和力下降，氧解離曲線「向右移」（波爾效應），有利於在相同 PO₂ 下釋放更多 O₂ 供應活躍肌肉。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>CO</mi><mn>2</mn></msub><mo>+</mo><msub><mi>H</mi><mn>2</mn></msub><mi>O</mi><mo>⇌</mo><msub><mi>H</mi><mn>2</mn></msub><msub><mi>CO</mi><mn>3</mn></msub><mo>⇌</mo><msup><mi>H</mi><mo>+</mo></msup><mo>+</mo><msubsup><mi>HCO</mi><mn>3</mn><mo>-</mo></msubsup></mrow></math>（碳酸酐酶催化，H⁺ 促 HbO₂ 解離）',
                  svgCaption: "正常血紅素 vs pH 下降／運動時波爾效應右移之氧解離曲線",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="血紅素氧解離曲線與波爾效應右移圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u1-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="60" y1="210" x2="316" y2="210" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="210" x2="60" y2="48" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="130" x2="310" y2="130" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/><line x1="160" y1="54" x2="160" y2="210" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/><path d="M 60 210 C 86 206, 102 156, 134 106 C 166 64, 224 56, 306 54" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M 60 210 C 98 208, 128 176, 166 130 C 204 84, 252 64, 306 58" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6,3"/><line x1="126" y1="130" x2="162" y2="130" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-1-u1-arr4)"/><rect x="330" y="54" width="134" height="154" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><text x="52" y="58" text-anchor="end" font-size="10.5" fill="#334155">100</text><text x="52" y="134" text-anchor="end" font-size="10.5" fill="#334155">50</text><text x="52" y="213" text-anchor="end" font-size="10.5" fill="#334155">0</text><text x="160" y="226" text-anchor="middle" font-size="10.5" fill="#334155">40</text><text x="304" y="226" text-anchor="middle" font-size="10.5" fill="#334155">100</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">血紅素氧解離曲線與波爾效應（Bohr Effect）</text><text x="30" y="94" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">飽和度%</text><text x="188" y="244" text-anchor="middle" font-size="11" fill="#475569">氧分壓 PO₂ (mmHg)</text><text x="128" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">pH 7.4</text><text x="214" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">pH 7.2 右移</text><text x="397" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">右移促進釋氧</text><text x="397" y="100" text-anchor="middle" font-size="10.5" fill="#b91c1c">• PCO₂ 上升</text><text x="397" y="120" text-anchor="middle" font-size="10.5" fill="#b91c1c">• pH 下降（H⁺↑）</text><text x="397" y="140" text-anchor="middle" font-size="10.5" fill="#b91c1c">• 溫度升高</text><text x="397" y="164" text-anchor="middle" font-size="10.5" fill="#1e40af">P₅₀ 增大（親和↓）</text><text x="397" y="188" text-anchor="middle" font-size="10.5" font-weight="600" fill="#047857">組織獲得更多 O₂</text></g></svg>'
                },
                {
                  heading: "微血管物質交換：史塔林力（Starling Forces）",
                  content:
                    "微血管壁僅由單層內皮細胞構成。動脈端血壓（靜水壓 ≈ 35 mmHg）大於血漿膠體滲透壓（≈ 25 mmHg），產生淨濾出壓（+10 mmHg），將水分與小分子養分推入組織液；靜脈端血壓降至約 15 mmHg，小於滲透壓（25 mmHg），產生淨回收壓（-10 mmHg），約 90% 水分回流微血管，其餘約 10% 由微淋管回收以防水腫。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>P</mi><mi>net</mi></msub><mo>=</mo><msub><mi>P</mi><mi>c</mi></msub><mo>-</mo><msub><mi>π</mi><mi>c</mi></msub></mrow></math>（動脈端 +10 mmHg 濾出；靜脈端 -10 mmHg 回收）',
                  svgCaption: "微血管動脈端濾出、靜脈端回收與微淋管引流機制",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="微血管史塔林力濾出與回收示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><linearGradient id="bio-b3-1-u1-cap" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#ef4444"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient><marker id="bio-b3-1-u1-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker><marker id="bio-b3-1-u1-arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2563eb"/></marker><marker id="bio-b3-1-u1-arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#059669"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="44" y="106" width="392" height="32" rx="16" fill="url(#bio-b3-1-u1-cap)" opacity="0.88"/><line x1="120" y1="142" x2="120" y2="180" stroke="#dc2626" stroke-width="2.4" marker-end="url(#bio-b3-1-u1-arr5)"/><line x1="164" y1="142" x2="164" y2="174" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-1-u1-arr5)"/><line x1="316" y1="176" x2="316" y2="142" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b3-1-u1-arr6)"/><line x1="360" y1="180" x2="360" y2="142" stroke="#2563eb" stroke-width="2.4" marker-end="url(#bio-b3-1-u1-arr6)"/><rect x="176" y="196" width="128" height="28" rx="14" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/><line x1="240" y1="166" x2="240" y2="192" stroke="#059669" stroke-width="2" marker-end="url(#bio-b3-1-u1-arr7)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">微血管物質交換：靜水壓 vs 膠體滲透壓</text><text x="112" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">動脈端（淨濾出）</text><text x="112" y="90" text-anchor="middle" font-size="10.5" fill="#334155">血壓 35 &gt; 滲透壓 25</text><text x="368" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">靜脈端（淨回收）</text><text x="368" y="90" text-anchor="middle" font-size="10.5" fill="#334155">血壓 15 &lt; 滲透壓 25</text><text x="240" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">血流方向（動脈端 ──▶ 靜脈端）</text><text x="86" y="176" text-anchor="middle" font-size="10.5" fill="#b91c1c">水分＋養分出</text><text x="394" y="176" text-anchor="middle" font-size="10.5" fill="#1d4ed8">90% 回血漿</text><text x="240" y="214" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">微淋管回收約 10%</text><text x="240" y="244" text-anchor="middle" font-size="10.5" fill="#475569">血漿蛋白過低（滲透壓↓）或淋巴阻塞將引發組織水腫</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『運動酸熱高二氧化碳，曲線右移好放氧；動端壓高濾出來，靜端滲透收回去，剩一成進淋巴。』"
            },
            advanced: {
              focus: "深度解析紅血球氯轉移（Chloride Shift）、胎兒血紅素 HbF 與肺泡通氣／死腔量化分析 [超綱延伸]",
              keyPoints: [
                {
                  heading: "[超綱延伸] 紅血球氯轉移（Hamburger 現象）與 CO₂ 運輸",
                  content:
                    "血液中約 70% 的 CO₂ 以血漿 HCO₃⁻ 形式運輸。組織產生的 CO₂ 擴散入紅血球，經碳酸酐酶催化生成 H⁺ 與 HCO₃⁻；H⁺ 由去氧血紅素緩衝，而 HCO₃⁻ 順濃度梯度經膜上陰離子交換蛋白（Band 3）移出紅血球至血漿。為維持膜內外電中性，血漿中的 Cl⁻ 同步逆向進入紅血球，稱為氯轉移（Chloride shift）；到達肺泡微血管時全程逆轉。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msubsup><mi>HCO</mi><mn>3</mn><mo>-</mo></msubsup><mtext>(出紅血球)</mtext><mo>⇄</mo><msup><mi>Cl</mi><mo>-</mo></msup><mtext>(入紅血球)</mtext></mrow></math>（肺部方向相反）',
                  svgCaption: "[超綱延伸] 組織微血管紅血球內碳酸酐酶作用與氯轉移機制",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="紅血球碳酸酐酶作用與氯轉移機制圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u1-arr8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#7c3aed"/></marker><marker id="bio-b3-1-u1-arr9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#0891b2"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="18" y="54" width="110" height="156" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><rect x="158" y="48" width="176" height="168" rx="22" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><rect x="364" y="54" width="98" height="156" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><line x1="128" y1="116" x2="170" y2="116" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#bio-b3-1-u1-arr8)"/><line x1="306" y1="106" x2="368" y2="106" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#bio-b3-1-u1-arr8)"/><line x1="368" y1="166" x2="306" y2="166" stroke="#0891b2" stroke-width="2.2" marker-end="url(#bio-b3-1-u1-arr9)"/><rect x="322" y="92" width="24" height="88" rx="8" fill="#ffffff" stroke="#6366f1" stroke-width="1.8"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 組織微血管 CO₂ 運輸與氯轉移</text><text x="73" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">組織細胞</text><text x="73" y="138" text-anchor="middle" font-size="11" fill="#334155">呼吸產 CO₂</text><text x="240" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">紅血球（含碳酸酐酶）</text><text x="240" y="114" text-anchor="middle" font-size="10.5" fill="#0f172a">CO₂ + H₂O → H₂CO₃</text><text x="240" y="138" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7c3aed">→ H⁺ + HCO₃⁻</text><text x="240" y="164" text-anchor="middle" font-size="10.5" fill="#991b1b">H⁺ + HbO₂ → HHb + O₂</text><text x="240" y="190" text-anchor="middle" font-size="10" fill="#0e7490">Cl⁻ 入內維電中性</text><text x="413" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">血漿</text><text x="413" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c3aed">HCO₃⁻↑ (70%)</text><text x="413" y="170" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0891b2">Cl⁻ 進入</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">結果：靜脈紅血球內滲透壓微升、體積略大於動脈紅血球</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 胎兒血紅素（HbF）與肺泡通氣量計算",
                  content:
                    "胎兒血紅素（HbF，α₂γ₂）對 2,3-BPG 的結合力較成人血紅素（HbA，α₂β₂）弱，故其氧解離曲線「向左移」（P₅₀ 較小、對氧親和力較高），能在胎盤低 PO₂ 環境下自母體血奪取氧氣。另呼吸生理中，有效肺泡通氣量須扣除解剖死腔（約 150 mL），因此深慢呼吸比淺快呼吸在相同每分通氣量下具有更高的肺泡氣體交換效率。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mover><mi>V</mi><mo>˙</mo></mover><mi>A</mi></msub><mo>=</mo><mi>f</mi><mo>×</mo><mo>(</mo><msub><mi>V</mi><mi>T</mi></msub><mo>-</mo><msub><mi>V</mi><mi>D</mi></msub><mo>)</mo></mrow></math>（f：呼吸頻率，V_T：潮氣容積，V_D：死腔）',
                  svgCaption: "[超綱延伸] 成人 HbA、胎兒 HbF 與肌紅蛋白 Mb 氧解離曲線比較",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="肌紅蛋白、胎兒血紅素與成人血紅素氧解離曲線比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="60" y1="210" x2="318" y2="210" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="210" x2="60" y2="48" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="130" x2="314" y2="130" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/><path d="M 60 210 Q 70 76 112 62 T 308 52" fill="none" stroke="#059669" stroke-width="2.6"/><path d="M 60 210 C 82 198, 92 132, 122 92 C 154 60, 212 55, 308 54" fill="none" stroke="#7c3aed" stroke-width="2.6"/><path d="M 60 210 C 92 206, 114 156, 148 106 C 182 64, 232 58, 308 56" fill="none" stroke="#2563eb" stroke-width="2.6"/><rect x="330" y="52" width="134" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><text x="52" y="56" text-anchor="end" font-size="10.5" fill="#334155">100</text><text x="52" y="134" text-anchor="end" font-size="10.5" fill="#334155">50</text><text x="52" y="213" text-anchor="end" font-size="10.5" fill="#334155">0</text><text x="308" y="226" text-anchor="middle" font-size="10.5" fill="#334155">100</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] Mb、HbF 與 HbA 氧親和力比較</text><text x="30" y="96" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">飽和度%</text><text x="188" y="244" text-anchor="middle" font-size="11" fill="#475569">氧分壓 PO₂ (mmHg)</text><text x="86" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Mb</text><text x="136" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">HbF</text><text x="176" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">HbA</text><text x="397" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">Mb（雙曲線）</text><text x="397" y="94" text-anchor="middle" font-size="10" fill="#334155">單次單元，無協同</text><text x="397" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">HbF（左移）</text><text x="397" y="136" text-anchor="middle" font-size="10" fill="#334155">胎盤奪氧親和力高</text><text x="397" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">HbA（S 型）</text><text x="397" y="178" text-anchor="middle" font-size="10" fill="#334155">四次單元正協同</text><text x="397" y="198" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">親和力：Mb&gt;HbF&gt;HbA</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『組織 HCO₃⁻ 出、Cl⁻ 進；親和力肌紅大於胎兒大於成人；深慢呼吸少扣死腔。』"
            }
          },
          confusions: [
            {
              title: "血液中 CO₂ 運輸形式 vs 氧氣運輸形式",
              compareTable: {
                headers: ["比較項目", "氧氣（O₂）", "二氧化碳（CO₂）"],
                rows: [
                  ["最主要運輸形式", "與血紅素結合為 HbO₂（約 98.5%）", "血漿碳酸氫根離子 HCO₃⁻（約 70%）"],
                  ["與血紅素結合位點", "血基質中心二價鐵離子 Fe²⁺", "珠蛋白鏈胺基形成碳胺基血紅素（約 23%）"],
                  ["直接溶於血漿比例", "極少（約 1.5%）", "較多（約 7%）"]
                ]
              },
              trapAlert:
                "高頻陷阱：CO₂ 與 O₂ 並非競爭血紅素上同一個結合位點（O₂ 結合 Fe²⁺、CO₂ 結合球蛋白胺基），但 CO 會與 O₂ 競爭 Fe²⁺ 位點。"
            },
            {
              title: "膽汁乳化脂質 vs 胰脂酶水解脂質",
              compareTable: {
                headers: ["比較項目", "膽汁（膽鹽）", "胰脂酶"],
                rows: [
                  ["分泌來源", "肝臟分泌、膽囊儲存濃縮", "胰臟外分泌腺分泌"],
                  ["作用性質", "物理性乳化（增大表面積，無消化酵素）", "化學性水解（斷裂酯鍵）"],
                  ["產物變化", "大脂滴 → 微小脂滴（仍為三酸甘油酯）", "三酸甘油酯 → 脂肪酸 + 單酸甘油酯"]
                ]
              },
              trapAlert:
                "高頻陷阱：膽囊只負責儲存與濃縮膽汁而非製造膽汁；且膽汁不含任何消化酵素。"
            }
          ],
          questions: [
            {
              id: "bio-b3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "關於健康成人心電圖（ECG）各波形與心動週期之對應關係，下列敘述何者正確？",
              options: [
                { label: "A", text: "P 波代表心房去極化，緊接著引發心房收縮" },
                { label: "B", text: "QRS 複合波代表心房再極化並伴隨半月瓣關閉" },
                { label: "C", text: "T 波代表心室去極化並產生第一心音" },
                { label: "D", text: "全心舒張期時房室瓣與半月瓣同時維持開啟" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "竇房結（SA node）發出的電訊號擴布至心房引起去極化，紀錄為 P 波，隨後心房收縮將餘血壓入心室。",
                  "QRS 複合波對應心室去極化與收縮（房室瓣關閉產生第一心音）；T 波對應心室再極化與舒張（半月瓣關閉產生第二心音）。"
                ],
                conceptBasis: "心臟電傳導系統與心動週期瓣膜開閉機制。",
                optionAnalysis: {
                  A: "正確，P 波為心房去極化波，緊接其後為心房機械性收縮。",
                  B: "錯誤，QRS 波代表心室去極化，伴隨房室瓣關閉（第一心音），非心房再極化。",
                  C: "錯誤，T 波代表心室再極化，隨後心室舒張並伴隨半月瓣關閉（第二心音）。",
                  D: "錯誤，全心舒張期房室瓣開啟讓血液回流心室，半月瓣則因動脈壓較高而關閉防止逆流。"
                }
              }
            },
            {
              id: "bio-b3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "小腸上皮細胞吸收後的脂肪酸與單酸甘油酯，主要經由下列何種路徑進入體循環血液？",
              options: [
                { label: "A", text: "直接進入絨毛微血管，經肝門靜脈送往肝臟" },
                { label: "B", text: "於上皮細胞重組為三酸甘油酯並包裝成乳糜微粒，經中央乳糜管與淋巴系統匯入鎖骨下靜脈" },
                { label: "C", text: "經主動運輸進入小腸靜脈，再由下腔靜脈直接入右心房" },
                { label: "D", text: "於腸腔內直接由膽鹽運載穿透微血管壁進入肝動脈" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "長鏈脂肪酸與單酸甘油酯擴散入小腸上皮細胞後，於內質網重新合成三酸甘油酯，外包蛋白質形成乳糜微粒。",
                  "乳糜微粒體積較大，經胞吐作用進入中央乳糜管，隨淋巴液經胸管匯入左鎖骨下靜脈進入體循環。"
                ],
                conceptBasis: "小腸絨毛水溶性與脂溶性養分吸收雙路徑。",
                optionAnalysis: {
                  A: "錯誤，經微血管與肝門靜脈送往肝臟的是單醣、胺基酸等水溶性養分。",
                  B: "正確，脂溶性養分重組為乳糜微粒後走淋巴（乳糜管 → 胸管 → 鎖骨下靜脈）路徑。",
                  C: "錯誤，脂肪酸與單酸甘油酯先經簡單擴散入上皮細胞，且不走微血管—下腔靜脈路徑。",
                  D: "錯誤，膽鹽僅在腸腔乳化脂質與形成微膠粒，並不直接穿透微血管壁入肝動脈。"
                }
              }
            },
            {
              id: "bio-b3-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "劇烈運動時骨骼肌代謝率大幅上升，導致局部微血管血液環境改變。下列關於血紅素氧解離曲線變化的推論，何者正確？",
              options: [
                { label: "A", text: "血液 pH 上升使曲線左移，氧氣更難釋放至肌肉" },
                { label: "B", text: "PCO₂ 下降與溫度降低使曲線右移，P₅₀ 值減小" },
                { label: "C", text: "PCO₂ 上升、H⁺ 濃度增加與溫度升高使曲線右移（波爾效應），有利於氧氣釋放" },
                { label: "D", text: "血紅素與氧親和力增強，相同氧分壓下氧飽和度顯著提高" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "運動骨骼肌大量產熱並釋放 CO₂ 與乳酸，導致局部微血管 PCO₂↑、pH↓、溫度↑。",
                  "依據波爾效應，H⁺ 與 CO₂ 改變血紅素構型使其對氧親和力下降（P₅₀ 增大），曲線向右移，在相同 PO₂ 下釋出更多 O₂。"
                ],
                conceptBasis: "血紅素協同結合與波爾效應（Bohr effect）。",
                optionAnalysis: {
                  A: "錯誤，劇烈運動產生 CO₂ 與乳酸會使局部血液 pH 下降而非上升。",
                  B: "錯誤，運動時 PCO₂ 與溫度均升高，且曲線右移代表 P₅₀ 增大。",
                  C: "正確，CO₂、H⁺ 與高溫共同引發波爾效應右移，促進活躍組織獲得氧氣。",
                  D: "錯誤，波爾效應會降低血紅素對氧的親和力，使相同 PO₂ 下飽和度下降以利釋氧。"
                }
              }
            },
            {
              id: "bio-b3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "某病患因嚴重肝硬化導致血漿白蛋白合成大幅減少，臨床上出現明顯下肢組織水腫。以微血管史塔林力（Starling forces）分析，其最直接的生理機制為何？",
              options: [
                { label: "A", text: "微血管動脈端血壓驟降，使濾出液減少" },
                { label: "B", text: "血漿膠體滲透壓明顯下降，使靜脈端水分回收不足、組織液滯留" },
                { label: "C", text: "微血管壁對紅血球通透性增加，造成血漿滲透壓暴增" },
                { label: "D", text: "淋巴管主動將組織液逆向壓回微血管導致組織膨脹" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "血漿白蛋白是維持血漿膠體滲透壓（πc ≈ 25 mmHg）的主力。",
                  "當白蛋白不足時 πc 下降，動脈端淨濾出壓（Pc - πc）增大，靜脈端淨回收壓減弱，組織液生成遠大於回收遂造成水腫。"
                ],
                conceptBasis: "微血管靜水壓與血漿膠體滲透壓之動態平衡。",
                optionAnalysis: {
                  A: "錯誤，動脈端血壓驟降會減少濾出而非引起水腫。",
                  B: "正確，白蛋白減少使血漿膠體滲透壓降低，導致水分濾出過多且靜脈端回收不足。",
                  C: "錯誤，血漿白蛋白減少是讓滲透壓下降而非暴增，且紅血球不會正常穿出微血管。",
                  D: "錯誤，淋巴管具有瓣膜只能單向將組織液送回靜脈循環，不會逆向壓出。"
                }
              }
            },
            {
              id: "bio-b3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "關於人體消化液分泌調控與消化道酵素特性，下列敘述何者正確？",
              options: [
                { label: "A", text: "胃泌素經由胃腺導管分泌至胃腔，直接催化蛋白質水解" },
                { label: "B", text: "唾液澱粉酶進入胃後因胃酸活化而分解澱粉效率達到最高" },
                { label: "C", text: "胰泌素由小腸黏膜分泌入血，主要刺激胰臟分泌富含碳酸氫根離子的鹼性胰液" },
                { label: "D", text: "膽囊收縮素（CCK）主要抑制胰臟分泌消化酵素並使膽囊舒張" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "酸性食糜進入十二指腸時，刺激腸黏膜內分泌細胞分泌胰泌素（Secretin）進入血液。",
                  "胰泌素作用於胰臟導管細胞，促進分泌富含 HCO₃⁻ 的鹼性液以中和胃酸，保護腸壁並提供胰酵素適宜 pH。"
                ],
                conceptBasis: "消化道激素（胃泌素、胰泌素、膽囊收縮素）與酵素最適 pH。",
                optionAnalysis: {
                  A: "錯誤，胃泌素為內分泌激素，由血液運輸至胃壁細胞與主細胞刺激胃液分泌，本身非酵素。",
                  B: "錯誤，唾液澱粉酶最適 pH 約 7，進入強酸胃液（pH≈2）會變性失活。",
                  C: "正確，胰泌素經血液循環刺激胰臟分泌富含 HCO₃⁻ 的鹼性液中和食糜胃酸。",
                  D: "錯誤，膽囊收縮素（CCK）促進膽囊收縮排出膽汁，並促進胰臟分泌富含消化酵素的胰液。"
                }
              }
            },
            {
              id: "bio-b3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "關於哺乳類體循環中不同血管類型的血壓、總截面積與血流速度變化趨勢，下列何者正確？",
              options: [
                { label: "A", text: "主動脈總截面積最大，因此血流速度最慢" },
                { label: "B", text: "微血管血壓波動幅度最大，呈現明顯的脈搏跳動" },
                { label: "C", text: "靜脈血壓高於小動脈，因此血液能快速回流右心房" },
                { label: "D", text: "微血管總截面積最大，血流速度最慢，有利於充分進行物質交換" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "依連續方程式 Q = A × v（總血流量＝總截面積 × 平均流速），微血管分支極多使總截面積 A 達到最大。",
                  "因此微血管平均血流速度 v 降至最低，提供紅血球與組織液充足的交換時間。"
                ],
                conceptBasis: "循環系統血管總截面積、血流速與血壓梯度。",
                optionAnalysis: {
                  A: "錯誤，主動脈總截面積遠小於微血管網，因此主動脈血流速度最快。",
                  B: "錯誤，血壓脈動主要出現在大動脈，經小動脈阻力衰減後微血管已無明顯脈搏。",
                  C: "錯誤，血壓自大動脈 → 小動脈 → 微血管 → 靜脈遞減，靜脈血壓最低，靠骨骼肌幫浦與瓣膜回流。",
                  D: "正確，微血管總截面積最大導致流速最慢，利於氣體與養分擴散交換。"
                }
              }
            },
            {
              id: "bio-b3-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 當動脈血流入代謝活躍的骨骼肌微血管時，紅血球內會發生「氯轉移（Chloride shift）」。下列關於此過程的敘述何者正確？",
              options: [
                { label: "A", text: "紅血球內碳酸酐酶催化生成的 HCO₃⁻ 移出至血漿，血漿中 Cl⁻ 則逆向移入紅血球以維持電中性" },
                { label: "B", text: "血漿中的 HCO₃⁻ 主動運輸進入紅血球，同時將 Cl⁻ 排出至血漿" },
                { label: "C", text: "氯離子直接與血紅素 Fe²⁺ 結合以取代氧分子" },
                { label: "D", text: "血液到達肺泡微血管時，Cl⁻ 會持續大量湧入紅血球造成紅血球脹破" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "組織微血管中，CO₂ 進入紅血球經碳酸酐酶轉為 H⁺ 與 HCO₃⁻。",
                  "HCO₃⁻ 經陰離子交換蛋白送出至血漿運輸，為平衡負電荷流失，血漿 Cl⁻ 同步進入紅血球（氯轉移）；於肺部則反轉（HCO₃⁻ 進、Cl⁻ 出）。"
                ],
                conceptBasis: "紅血球碳酸酐酶作用與陰離子交換（Chloride shift）。",
                optionAnalysis: {
                  A: "正確，組織端 HCO₃⁻ 移出紅血球、Cl⁻ 進入紅血球維持跨膜電中性。",
                  B: "錯誤，方向寫反，HCO₃⁻ 進入紅血球是發生在肺泡微血管而非組織微血管。",
                  C: "錯誤，Cl⁻ 僅作離子電荷平衡與滲透調節，不與 Fe²⁺ 結合取代氧。",
                  D: "錯誤，肺泡微血管中方向反轉，Cl⁻ 移出紅血球、HCO₃⁻ 移入以釋出 CO₂ 呼出。"
                }
              }
            },
            {
              id: "bio-b3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 比較胎兒血紅素（HbF）、成人血紅素（HbA）與骨骼肌肌紅蛋白（Mb）的氧解離曲線與生理意義，下列何者錯誤？",
              options: [
                { label: "A", text: "Mb 僅含單一多肽鏈與一個血基質，曲線呈雙曲線且無正協同結合效應" },
                { label: "B", text: "HbF 因對 2,3-BPG 親和力較低，氧解離曲線位於 HbA 左側，利於自母體血奪氧" },
                { label: "C", text: "三者在相同低氧分壓（如 20 mmHg）下的氧飽和度順序為 Mb > HbF > HbA" },
                { label: "D", text: "HbF 的 P₅₀ 值大於 HbA，代表胎兒血紅素對氧的親和力低於母體血紅素" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "P₅₀ 為血紅素達 50% 氧飽和度所需之氧分壓；P₅₀ 愈小代表對氧親和力愈高（曲線愈左）。",
                  "三者親和力順序為 Mb > HbF > HbA，故 P₅₀ 大小應為 Mb < HbF < HbA。"
                ],
                conceptBasis: "HbF、HbA 與 Mb 之四級結構與氧親和力（P₅₀）判讀。",
                optionAnalysis: {
                  A: "不選（敘述正確）：Mb 為單體蛋白，不具次單元間協同效應，呈現雙曲線。",
                  B: "不選（敘述正確）：HbF（α₂γ₂）與 2,3-BPG 結合弱，曲線左移，在胎盤處可有效接收母體 HbA 釋出的氧。",
                  C: "不選（敘述正確）：曲線愈偏左在低 PO₂ 時飽和度愈高，故 Mb > HbF > HbA。",
                  D: "正確（此敘述錯誤）：HbF 親和力高於 HbA，因此其 P₅₀ 值應小於 HbA 而非大於。"
                }
              }
            }
          ]
        },
        {
          id: "b3-1-u2",
          gradeId: "b3",
          gradeLabel: "高三",
          semesterId: "b3-1",
          semesterLabel: "三上",
          bookLabel: "選修生物III",
          track: "選修III",
          code: "Ch2",
          title: "排泄、滲透調節與內分泌恆定",
          subtitle: "腎元尿液形成、亨耳氏套逆流倍增、ADH 與 RAAS、下視丘-腦垂腺軸線與血糖恆定",
          examTags: ["分科核心", "選修生物III", "回饋調控"],
          summary:
            "解析腎元過濾、再吸收與分泌三大作用、腎髓質逆流倍增濃縮尿液機制、抗利尿激素（ADH）與腎素-血管張力素-醛固酮系統（RAAS），以及內分泌負回饋軸線與血糖調節。",
          lessons: {
            basic: {
              focus: "認識腎元各段功能分工（過濾、再吸收、分泌）與胰島素／升糖素拮抗調控血糖",
              keyPoints: [
                {
                  heading: "腎元構造與尿液形成三大步驟",
                  content:
                    "腎元是腎臟功能基本單位，由腎小體（腎絲球＋鮑氏囊）與腎小管（近曲小管、亨耳氏套、遠曲小管）組成。尿液形成包含：①過濾作用（腎絲球高壓將水與小分子濾入鮑氏囊，血球與大分子蛋白留於血中）；②再吸收作用（近曲小管主動回收 100% 葡萄糖、胺基酸與大部分水分鹽類）；③分泌作用（遠曲小管主動分泌 H⁺、K⁺、NH₃ 與藥物代謝物入管腔）。",
                  formula: "尿液排泄量 ＝ 腎絲球濾過量 － 腎小管再吸收量 ＋ 腎小管分泌量",
                  svgCaption: "腎元各區段之過濾、再吸收與分泌作用位置示意圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="腎元構造與過濾再吸收分泌三大作用圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2563eb"/></marker><marker id="bio-b3-1-u2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#059669"/></marker><marker id="bio-b3-1-u2-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><circle cx="72" cy="96" r="26" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><path d="M 48 96 A 32 32 0 1 0 96 72" fill="none" stroke="#d97706" stroke-width="4"/><path d="M 102 96 L 164 96 L 182 96 L 182 204 Q 182 220 202 220 Q 222 220 222 204 L 222 96 L 316 96 L 316 218" fill="none" stroke="#f59e0b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><line x1="72" y1="96" x2="104" y2="96" stroke="#2563eb" stroke-width="2.2" marker-end="url(#bio-b3-1-u2-arr1)"/><line x1="146" y1="106" x2="146" y2="140" stroke="#059669" stroke-width="2.2" marker-end="url(#bio-b3-1-u2-arr2)"/><line x1="274" y1="138" x2="274" y2="106" stroke="#dc2626" stroke-width="2.2" marker-end="url(#bio-b3-1-u2-arr3)"/><rect x="342" y="54" width="122" height="164" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">腎元構造與尿液形成三大作用</text><text x="72" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">腎絲球＋鮑氏囊</text><text x="146" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">近曲小管</text><text x="146" y="156" text-anchor="middle" font-size="10" fill="#047857">再吸收(糖/胺基酸)</text><text x="202" y="242" text-anchor="middle" font-size="10.5" font-weight="600" fill="#92400e">亨耳氏套（濃縮）</text><text x="274" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">遠曲小管</text><text x="274" y="154" text-anchor="middle" font-size="10" fill="#b91c1c">分泌(H⁺/K⁺/毒物)</text><text x="316" y="238" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1d4ed8">集尿管</text><text x="403" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">① 過濾作用</text><text x="403" y="96" text-anchor="middle" font-size="10" fill="#334155">無選擇性(小分子)</text><text x="403" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">② 再吸收</text><text x="403" y="142" text-anchor="middle" font-size="10" fill="#334155">回收99%水與養分</text><text x="403" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">③ 分泌作用</text><text x="403" y="188" text-anchor="middle" font-size="10" fill="#334155">調節血漿 pH 離子</text></g></svg>'
                },
                {
                  heading: "血糖恆定：胰島素與升糖素的拮抗調節",
                  content:
                    "人體空腹血糖維持約 70–100 mg/dL。飯後血糖升高刺激胰島 β 細胞分泌胰島素，促進肝臟與骨骼肌攝取葡萄糖並合成肝醣，使血糖下降；飢餓或運動血糖降低時，胰島 α 細胞分泌升糖素，促進肝醣分解與糖質新生使血糖回升。緊急壓力時腎上腺素與皮質醇亦可協同升血糖。",
                  formula: "血糖↑ → 胰島 β 細胞 → 胰島素（降血糖）；血糖↓ → 胰島 α 細胞 → 升糖素（升血糖）",
                  svgCaption: "胰島素與升糖素雙向拮抗維持血糖恆定迴路",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="胰島素與升糖素拮抗調控血糖恆定圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u2-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2563eb"/></marker><marker id="bio-b3-1-u2-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="176" y="110" width="128" height="44" rx="22" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/><rect x="28" y="48" width="136" height="50" rx="10" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/><rect x="316" y="48" width="136" height="50" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><rect x="28" y="168" width="136" height="50" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/><rect x="316" y="168" width="136" height="50" rx="10" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/><path d="M 176 120 L 122 100" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr4)"/><line x1="164" y1="73" x2="312" y2="73" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr4)"/><path d="M 360 98 L 304 120" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr4)"/><path d="M 304 144 L 358 166" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr5)"/><line x1="316" y1="193" x2="168" y2="193" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr5)"/><path d="M 122 168 L 176 144" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr5)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">血糖恆定：胰島素 vs 升糖素負回饋</text><text x="240" y="129" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">正常血糖恆定</text><text x="240" y="145" text-anchor="middle" font-size="10" fill="#065f46">70–100 mg/dL</text><text x="96" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">飯後血糖升高</text><text x="96" y="87" text-anchor="middle" font-size="10" fill="#334155">胰島 β 細胞分泌胰島素</text><text x="384" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">細胞攝糖＋合成肝醣</text><text x="384" y="87" text-anchor="middle" font-size="10" fill="#334155">血糖下降回歸正常</text><text x="384" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">飢餓血糖降低</text><text x="384" y="207" text-anchor="middle" font-size="10" fill="#334155">胰島 α 細胞分泌升糖素</text><text x="96" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">肝醣分解＋糖質新生</text><text x="96" y="207" text-anchor="middle" font-size="10" fill="#334155">血糖上升回歸正常</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">第 1 型糖尿病：缺胰島素；第 2 型糖尿病：目標細胞對胰島素阻抗</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『近曲全收糖與胺，遠曲分泌酸與鉀；β 降糖 α 升糖，拮抗負回饋保恆定。』"
            },
            standard: {
              focus: "掌握亨耳氏套逆流倍增濃縮尿液、ADH 與 RAAS 調控滲透壓／血壓，以及下視丘-腦垂腺-甲狀腺軸線",
              keyPoints: [
                {
                  heading: "亨耳氏套逆流倍增與抗利尿激素（ADH）濃縮尿液",
                  content:
                    "亨耳氏套下行支只通透水而不通透鹽，濾液愈深滲透壓愈高（可達 1200 mOsm/L）；上行支粗段不通透水，但主動運輸將 Na⁺、Cl⁻ 泵入腎髓質間質，建立由皮質至髓質遞增的滲透壓梯度（逆流倍增）。當血漿滲透壓升高時，下視丘合成並由腦垂腺後葉釋放 ADH，使集尿管嵌入水通道蛋白（AQP2），水分順滲透壓梯度大量回流而排出濃縮尿。",
                  formula: "血漿滲透壓↑ → 下視丘滲透壓受器 → 腦垂腺後葉釋 ADH → 集尿管 AQP2↑ → 水分再吸收↑",
                  svgCaption: "腎髓質滲透壓梯度（300→1200 mOsm/L）與 ADH 集尿管濃縮作用",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="亨耳氏套逆流倍增與ADH集尿管濃縮尿液圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><linearGradient id="bio-b3-1-u2-grad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="100%" stop-color="#fde68a"/></linearGradient><marker id="bio-b3-1-u2-arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#0284c7"/></marker><marker id="bio-b3-1-u2-arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#d97706"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="26" y="50" width="318" height="176" rx="10" fill="url(#bio-b3-1-u2-grad)" stroke="#cbd5e1" stroke-width="1.2"/><line x1="26" y1="98" x2="344" y2="98" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/><path d="M 116 62 L 116 196 Q 116 214 146 214 Q 176 214 176 196 L 176 62" fill="none" stroke="#d97706" stroke-width="10" stroke-linecap="round"/><line x1="278" y1="62" x2="278" y2="216" stroke="#2563eb" stroke-width="12" stroke-linecap="round"/><line x1="108" y1="136" x2="78" y2="136" stroke="#0284c7" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr6)"/><line x1="184" y1="136" x2="216" y2="136" stroke="#d97706" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr7)"/><line x1="286" y1="170" x2="320" y2="170" stroke="#0284c7" stroke-width="2.2" marker-end="url(#bio-b3-1-u2-arr6)"/><rect x="356" y="50" width="108" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">亨耳氏套逆流倍增與 ADH 濃縮尿液</text><text x="58" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">皮質 300</text><text x="58" y="214" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">髓質 1200</text><text x="80" y="124" text-anchor="middle" font-size="10" fill="#0369a1">H₂O 滲出</text><text x="218" y="124" text-anchor="middle" font-size="10" fill="#b45309">主動泵 NaCl</text><text x="146" y="190" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">1200</text><text x="278" y="46" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">集尿管</text><text x="312" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">ADH→H₂O出</text><text x="410" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">滲透壓(mOsm)</text><text x="410" y="102" text-anchor="middle" font-size="10" fill="#0369a1">下行支：透水</text><text x="410" y="122" text-anchor="middle" font-size="10" fill="#b45309">上行支：不透水</text><text x="410" y="142" text-anchor="middle" font-size="10" fill="#b45309">主動泵 Na⁺/Cl⁻</text><text x="410" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">有 ADH：濃尿</text><text x="410" y="190" text-anchor="middle" font-size="10" fill="#475569">缺 ADH：尿崩</text><text x="240" y="244" text-anchor="middle" font-size="10.5" fill="#475569">ADH 由下視丘神經細胞合成、腦垂腺後葉儲存釋放</text></g></svg>'
                },
                {
                  heading: "下視丘—腦垂腺前葉—甲狀腺負回饋軸線（HPT Axis）",
                  content:
                    "低溫或代謝需求增加時，下視丘分泌甲釋素（TRH）經門脈系統作用於腦垂腺前葉，促使分泌促甲狀腺素（TSH）；TSH 刺激甲狀腺合成並分泌甲狀腺素（T₃/T₄），提升基礎代謝率與產熱。血液中 T₃/T₄ 濃度升高後，會對下視丘與腦垂腺前葉產生「負回饋抑制」，減少 TRH 與 TSH 分泌，維持激素濃度穩定。",
                  formula: "下視丘(TRH) → 腦垂腺前葉(TSH) → 甲狀腺(T₃/T₄) ──(負回饋抑制)──▶ 下視丘與腦垂腺前葉",
                  svgCaption: "下視丘-腦垂腺前葉-甲狀腺（HPT）階層分泌與負回饋抑制迴路",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="下視丘腦垂腺甲狀腺負回饋軸線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u2-arr8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#059669"/></marker><marker id="bio-b3-1-u2-arr9" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="136" y="44" width="160" height="38" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="136" y="114" width="160" height="38" rx="9" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/><rect x="136" y="184" width="160" height="38" rx="9" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/><line x1="216" y1="82" x2="216" y2="110" stroke="#059669" stroke-width="2.2" marker-end="url(#bio-b3-1-u2-arr8)"/><line x1="216" y1="152" x2="216" y2="180" stroke="#059669" stroke-width="2.2" marker-end="url(#bio-b3-1-u2-arr8)"/><path d="M 136 203 L 62 203 L 62 63 L 132 63" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#bio-b3-1-u2-arr9)"/><path d="M 62 133 L 132 133" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#bio-b3-1-u2-arr9)"/><rect x="322" y="64" width="142" height="142" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.4"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">下視丘—腦垂腺前葉—甲狀腺負回饋軸線</text><text x="216" y="67" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">下視丘（感測低溫）</text><text x="216" y="137" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">腦垂腺前葉</text><text x="216" y="207" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">甲狀腺（T₃ / T₄）</text><text x="248" y="101" text-anchor="start" font-size="10.5" font-weight="700" fill="#059669">TRH (+)</text><text x="248" y="171" text-anchor="start" font-size="10.5" font-weight="700" fill="#059669">TSH (+)</text><text x="38" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">負回饋 (-)</text><text x="393" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">臨床判讀關鍵</text><text x="393" y="112" text-anchor="middle" font-size="10" fill="#334155">缺碘→T₄↓→負回饋弱</text><text x="393" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">TSH 過高→甲狀腺腫</text><text x="393" y="160" text-anchor="middle" font-size="10" fill="#334155">甲亢（T₄↑）→負回饋強</text><text x="393" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">血液 TSH 顯著偏低</text><text x="240" y="244" text-anchor="middle" font-size="10.5" fill="#475569">甲狀腺素為胺類脂溶性激素，受器位於細胞核內調控基因轉錄</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『下行透水、上行泵鹽建梯度；缺碘 T₄ 低、TSH 高而腫大；甲亢 T₄ 高、TSH 反低。』"
            },
            advanced: {
              focus: "深度剖析 RAAS 腎素-血管張力素-醛固酮系統與類固醇／胜肽激素訊息傳遞差異 [超綱延伸]",
              keyPoints: [
                {
                  heading: "[超綱延伸] RAAS 系統與血壓／血量恆定調控",
                  content:
                    "當失血或脫水導致腎絲球入球小動脈血壓降低時，近腎絲球器（JGA）分泌蛋白酶「腎素（Renin）」，將肝臟合成的血管張力素原轉為血管張力素 I，再經肺部血管內皮的 ACE 轉為活性「血管張力素 II」。血管張力素 II 一方面強烈收縮小動脈提升血壓，另一方面刺激腎上腺皮質分泌「醛固酮（Aldosterone）」，促進遠曲小管與集尿管再吸收 Na⁺ 並排泄 K⁺，水分隨之滲透回收以恢復血量；心房利鈉肽（ANP）則拮抗 RAAS。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>血壓↓</mtext><mo>→</mo><mtext>腎素</mtext><mo>→</mo><mtext>Ang II</mtext><mo>→</mo><mtext>醛固酮</mtext><mo>→</mo><msup><mi>Na</mi><mo>+</mo></msup><mtext>與</mtext><msub><mi>H</mi><mn>2</mn></msub><mi>O</mi><mtext>再吸收↑</mtext></mrow></math>',
                  svgCaption: "[超綱延伸] 腎素-血管張力素-醛固酮系統（RAAS）與 ANP 拮抗調控",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="RAAS腎素血管張力素醛固酮系統調控血壓圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u2-arr10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#b45309"/></marker><marker id="bio-b3-1-u2-arr11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#059669"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="22" y="54" width="120" height="44" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><rect x="178" y="54" width="124" height="44" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><rect x="338" y="54" width="122" height="44" rx="9" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/><rect x="178" y="146" width="124" height="48" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><rect x="338" y="146" width="122" height="48" rx="9" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/><rect x="22" y="146" width="120" height="48" rx="9" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/><line x1="142" y1="76" x2="174" y2="76" stroke="#b45309" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr10)"/><line x1="302" y1="76" x2="334" y2="76" stroke="#b45309" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr10)"/><line x1="399" y1="98" x2="399" y2="142" stroke="#059669" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr11)"/><line x1="358" y1="98" x2="264" y2="142" stroke="#b45309" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr10)"/><line x1="142" y1="170" x2="174" y2="170" stroke="#0891b2" stroke-width="1.8" stroke-dasharray="4,2"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] RAAS 系統與血壓血量恆定</text><text x="82" y="73" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">血壓／血量↓</text><text x="82" y="89" text-anchor="middle" font-size="9.5" fill="#334155">JGA 釋放腎素</text><text x="240" y="73" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">血管張力素 I</text><text x="240" y="89" text-anchor="middle" font-size="9.5" fill="#334155">肺部 ACE 轉化</text><text x="399" y="73" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">血管張力素 II</text><text x="399" y="89" text-anchor="middle" font-size="9.5" fill="#334155">強效升壓核心</text><text x="240" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">腎上腺皮質醛固酮</text><text x="240" y="184" text-anchor="middle" font-size="9.5" fill="#334155">留 Na⁺、排 K⁺、保水</text><text x="399" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">小動脈收縮</text><text x="399" y="184" text-anchor="middle" font-size="9.5" fill="#334155">周邊阻力↑→血壓回升</text><text x="82" y="166" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0e7490">心房利鈉肽 ANP</text><text x="82" y="184" text-anchor="middle" font-size="9.5" fill="#334155">血壓高時拮抗 RAAS</text><text x="240" y="238" text-anchor="middle" font-size="10.5" fill="#475569">臨床降壓藥 ACEI 即藉由抑制 ACE 減少 Ang II 生成</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 水溶性激素（cAMP 二級訊使）vs 脂溶性激素作用機制",
                  content:
                    "水溶性激素（如腎上腺素、升糖素、ADH）無法穿過磷脂雙層，須結合細胞膜表面受器，活化 G 蛋白與腺苷酸環化酶將 ATP 轉為二級訊使 cAMP，啟動蛋白激酶級聯放大（反應快、持續時間短）。脂溶性激素（如醛固酮、皮質醇、性激素）則直接擴散穿過細胞膜，與胞質或核內受器結合形成複合物，直接調控特定基因轉錄出新蛋白質（反應慢、效果持久）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>P</mi><mi>net(GFR)</mi></msub><mo>=</mo><msub><mi>P</mi><mi>GC</mi></msub><mo>-</mo><mo>(</mo><msub><mi>P</mi><mi>BS</mi></msub><mo>+</mo><msub><mi>π</mi><mi>GC</mi></msub><mo>)</mo></mrow></math>（腎絲球淨過濾壓 ≈ 55 − (15 + 30) = 10 mmHg）',
                  svgCaption: "[超綱延伸] 水溶性激素膜受器 cAMP 級聯 vs 脂溶性激素核內轉錄調控",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="水溶性與脂溶性激素細胞訊息傳遞機制對比圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u2-arr12" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2563eb"/></marker><marker id="bio-b3-1-u2-arr13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#7c3aed"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="18" y="46" width="214" height="176" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/><rect x="248" y="46" width="214" height="176" rx="10" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="1.5"/><line x1="26" y1="98" x2="224" y2="98" stroke="#3b82f6" stroke-width="4"/><line x1="256" y1="98" x2="454" y2="98" stroke="#8b5cf6" stroke-width="4"/><rect x="108" y="88" width="34" height="20" rx="5" fill="#1d4ed8"/><circle cx="125" cy="74" r="8" fill="#f59e0b"/><line x1="125" y1="112" x2="125" y2="140" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr12)"/><line x1="125" y1="164" x2="125" y2="188" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr12)"/><circle cx="355" cy="74" r="8" fill="#10b981"/><line x1="355" y1="82" x2="355" y2="132" stroke="#7c3aed" stroke-width="2" marker-end="url(#bio-b3-1-u2-arr13)"/><ellipse cx="355" cy="182" rx="74" ry="28" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 水溶性 vs 脂溶性激素作用機制</text><text x="125" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">水溶性（胜肽／腎上腺素）</text><text x="125" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">G蛋白 → ATP → cAMP</text><text x="125" y="206" text-anchor="middle" font-size="10.5" fill="#334155">活化既有酵素（快、短效）</text><text x="355" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">脂溶性（類固醇／甲狀腺素）</text><text x="355" y="148" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">穿膜結合胞內／核受器</text><text x="355" y="186" text-anchor="middle" font-size="10.5" fill="#4c1d95">DNA → mRNA → 新蛋白</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">單一激素結合即可透過 cAMP 級聯放大產生數百萬個產物分子</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『RAAS 升壓留鈉排鉀，ANP 降壓排鈉利尿；水溶走膜 cAMP 快，脂溶入核調轉錄慢而久。』"
            }
          },
          confusions: [
            {
              title: "ADH（抗利尿激素）vs 醛固酮（Aldosterone）",
              compareTable: {
                headers: ["比較項目", "ADH（抗利尿激素）", "醛固酮（Aldosterone）"],
                rows: [
                  ["合成與分泌來源", "下視丘合成、腦垂腺後葉釋放", "腎上腺皮質分泌（受 RAAS 調控）"],
                  ["主要啟動刺激", "血漿滲透壓升高（口渴、脫水）", "血壓／血量下降或血鉀過高"],
                  ["作用目標與效應", "集尿管增加水通道蛋白，純粹再吸收水", "遠曲小管與集尿管留 Na⁺ 排 K⁺，水隨之回收"]
                ]
              },
              trapAlert:
                "高頻陷阱：ADH 主要調節「血漿滲透壓」且只回收水分；醛固酮主要調節「血壓與 Na⁺/K⁺ 平衡」，兩者作用機制與來源完全不同。"
            },
            {
              title: "腦垂腺前葉 vs 腦垂腺後葉之本質差異",
              compareTable: {
                headers: ["比較項目", "腦垂腺前葉（腺垂體）", "腦垂腺後葉（神經垂體）"],
                rows: [
                  ["組織來源", "內分泌上皮組織，自行合成激素", "下視丘神經元軸突末端延伸，不自行合成"],
                  ["調控通道", "下視丘釋素／抑素經垂體門脈運輸", "下視丘神經元直接產生動作電位觸發釋放"],
                  ["代表激素", "GH、TSH、ACTH、FSH、LH、泌乳素", "ADH（抗利尿激素）、催產素（Oxytocin）"]
                ]
              },
              trapAlert:
                "高頻陷阱：腦垂腺後葉只「儲存與釋放」ADH 和催產素，合成場所是「下視丘」的神經分泌細胞。"
            }
          ],
          questions: [
            {
              id: "bio-b3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "健康成年人腎元形成尿液的過程中，濾液中的葡萄糖主要在下列哪一區段被 100% 再吸收回血液？",
              options: [
                { label: "A", text: "腎絲球" },
                { label: "B", text: "近曲小管" },
                { label: "C", text: "亨耳氏套下行支" },
                { label: "D", text: "集尿管" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "葡萄糖分子小，於腎絲球自由過濾進入鮑氏囊濾液。",
                  "在近曲小管處，上皮細胞藉由 Na⁺-葡萄糖共同運輸蛋白將濾液中 100% 的葡萄糖與胺基酸主動再吸收回微血管。"
                ],
                conceptBasis: "腎元各區段再吸收分工。",
                optionAnalysis: {
                  A: "錯誤，腎絲球進行過濾作用而非再吸收。",
                  B: "正確，近曲小管具豐富微絨毛與粒線體，負責回收全部葡萄糖與胺基酸。",
                  C: "錯誤，亨耳氏套下行支主要對水分具高通透性，不負責回收葡萄糖。",
                  D: "錯誤，集尿管主要在 ADH 調控下進行最終水分再吸收以濃縮尿液。"
                }
              }
            },
            {
              id: "bio-b3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "下列關於抗利尿激素（ADH）之合成部位、釋放部位與生理功能的配對，何者正確？",
              options: [
                { label: "A", text: "下視丘合成、腦垂腺後葉釋放、增加集尿管對水分的通透性" },
                { label: "B", text: "腦垂腺後葉合成、腎上腺釋放、促進近曲小管分泌葡萄糖" },
                { label: "C", text: "腦垂腺前葉合成、腎臟釋放、抑制亨耳氏套主動運輸鈉離子" },
                { label: "D", text: "下視丘合成、腦垂腺前葉釋放、促使尿量大幅增加" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "ADH 由下視丘神經分泌細胞合成，經軸突運至腦垂腺後葉儲存並於血漿滲透壓升高時釋入血液。",
                  "ADH 促使集尿管細胞膜嵌入水通道蛋白（AQP2），增加水分再吸收、減少尿量。"
                ],
                conceptBasis: "ADH 的來源與水分恆定作用。",
                optionAnalysis: {
                  A: "正確，完全符合 ADH 合成、釋放部位與集尿管濃縮尿液功能。",
                  B: "錯誤，腦垂腺後葉不合成激素，且 ADH 不由腎上腺釋放亦不分泌葡萄糖。",
                  C: "錯誤，ADH 非腦垂腺前葉合成，亦不抑制亨耳氏套泵鈉。",
                  D: "錯誤，ADH 經由腦垂腺後葉釋放，且會減少尿量而非增加尿量。"
                }
              }
            },
            {
              id: "bio-b3-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "關於腎元亨耳氏套（Loop of Henle）逆流倍增機制的敘述，下列何者正確？",
              options: [
                { label: "A", text: "下行支對 NaCl 通透性高、對水不通透，使濾液滲透壓下降" },
                { label: "B", text: "上行支粗段對水不通透，但能主動運輸 Na⁺ 與 Cl⁻ 至髓質間質，維持髓質高滲透壓梯度" },
                { label: "C", text: "由腎皮質至腎髓質深處，組織間質的滲透壓呈現逐漸遞減的趨勢" },
                { label: "D", text: "沙漠哺乳動物為節約水分，其亨耳氏套通常演化得比水生哺乳動物更短" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "下行支只透水不透鹽，水分滲出使管內濾液愈往髓質深處愈濃（最高約 1200 mOsm/L）。",
                  "上行支粗段不透水但主動將 Na⁺/Cl⁻ 泵出至間質，建立皮質 300 → 髓質 1200 mOsm/L 的遞增梯度。"
                ],
                conceptBasis: "亨耳氏套結構通透性差異與逆流倍增原理。",
                optionAnalysis: {
                  A: "錯誤，下行支是對水高通透、對鹽不通透，濾液滲透壓會逐漸上升。",
                  B: "正確，上行支粗段不透水並主動泵出 NaCl，是建立腎髓質高滲透壓梯度的核心動力。",
                  C: "錯誤，皮質至髓質深處間質滲透壓是由 300 遞增至 1200 mOsm/L。",
                  D: "錯誤，沙漠哺乳動物（如更格盧鼠）演化出極長的亨耳氏套以建立更高滲透壓梯度並排出極濃尿液。"
                }
              }
            },
            {
              id: "bio-b3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "某患者飲食長期嚴重缺乏碘元素，導致頸部出現瀰漫性甲狀腺腫（大脖子病）。若抽血檢驗該患者體內的激素濃度，預期最可能出現何種結果？",
              options: [
                { label: "A", text: "甲狀腺素（T₄）過高、促甲狀腺素（TSH）過高" },
                { label: "B", text: "甲狀腺素（T₄）過高、促甲狀腺素（TSH）過低" },
                { label: "C", text: "甲狀腺素（T₄）過低、促甲狀腺素（TSH）過高" },
                { label: "D", text: "甲狀腺素（T₄）過低、促甲狀腺素（TSH）過低" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "碘是合成甲狀腺素（T₃/T₄）的必要原料，缺碘造成血液中 T₄ 濃度偏低。",
                  "T₄ 偏低使下視丘與腦垂腺前葉的負回饋抑制減弱，導致 TRH 與 TSH 大量分泌，持續刺激甲狀腺濾泡增生肥大。"
                ],
                conceptBasis: "下視丘—腦垂腺前葉—甲狀腺（HPT）負回饋調控。",
                optionAnalysis: {
                  A: "錯誤，缺碘無法合成足夠的甲狀腺素，故 T₄ 應偏低。",
                  B: "錯誤，T₄ 過高且 TSH 過低是原發性甲狀腺功能亢進的特徵，非缺碘所致。",
                  C: "正確，缺碘使 T₄ 偏低、負回饋解除，導致 TSH 過高並刺激甲狀腺代償腫大。",
                  D: "錯誤，T₄ 與 TSH 同時偏低屬於腦垂腺前葉或下視丘功能受損之繼發性低下。"
                }
              }
            },
            {
              id: "bio-b3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "健康人一次大量飲用 1500 mL 純水後 30 分鐘內，其體內滲透調節與排尿的生理變化順序，下列何者最合理？",
              options: [
                { label: "A", text: "血漿滲透壓降低 → 下視丘抑制 ADH 釋放 → 集尿管水通道減少 → 排出大量稀釋尿" },
                { label: "B", text: "血漿滲透壓升高 → ADH 分泌增加 → 集尿管水分再吸收增加 → 尿量減少" },
                { label: "C", text: "血漿滲透壓降低 → 腎素分泌劇增 → 醛固酮大量分泌 → 尿液高度濃縮" },
                { label: "D", text: "血漿滲透壓不變 → 腎絲球停止過濾 → 尿量維持恆定" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "大量飲用純水被腸道吸收後，血液被稀釋使血漿滲透壓下降。",
                  "下視丘滲透壓受器偵測後抑制腦垂腺後葉釋放 ADH，集尿管水通道蛋白內吞減少，水分留於管腔排出大量稀尿。"
                ],
                conceptBasis: "滲透壓受器與 ADH 負回饋水分恆定。",
                optionAnalysis: {
                  A: "正確，血漿滲透壓降低抑制 ADH 釋放，降低集尿管水通透性以排出多餘水分。",
                  B: "錯誤，大量飲用純水會使血漿滲透壓降低而非升高。",
                  C: "錯誤，大量飲水使血量微增而非下降，會抑制腎素與 RAAS 系統。",
                  D: "錯誤，腎絲球過濾不會停止，且飲水後尿量會顯著增加。"
                }
              }
            },
            {
              id: "bio-b3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "關於人體血糖調節與糖尿病的敘述，下列何者正確？",
              options: [
                { label: "A", text: "升糖素可促進骨骼肌細胞將肌肝醣直接分解為自由葡萄糖釋放入血液" },
                { label: "B", text: "交感神經興奮時會大量促進胰島素分泌以利緊急逃生" },
                { label: "C", text: "第 2 型糖尿病患者體內完全無法製造胰島素，且多發於幼年期" },
                { label: "D", text: "胰島素透過促進脂肪細胞與肌細胞膜上葡萄糖轉運蛋白（GLUT4）表現以加速攝糖" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "胰島素結合骨骼肌與脂肪細胞膜受器後，促使含 GLUT4 的囊泡與細胞膜融合，加速血液葡萄糖進入細胞。",
                  "骨骼肌缺乏葡萄糖-6-磷酸酶，故肌肝醣分解僅供肌肉自身耗能，無法直接釋放葡萄糖入血（由肝臟負責）。"
                ],
                conceptBasis: "胰島素、升糖素作用標的與糖尿病類型。",
                optionAnalysis: {
                  A: "錯誤，僅肝臟可將肝醣分解為葡萄糖釋放入血，骨骼肌無此酵素只能自用。",
                  B: "錯誤，交感神經興奮促使腎上腺素與升糖素升高、抑制胰島素，以快速提供血糖應急。",
                  C: "錯誤，完全缺乏胰島素且多發於青少年的是第 1 型（自體免疫破壞 β 細胞）；第 2 型主因為胰島素阻抗。",
                  D: "正確，胰島素促進目標細胞膜上 GLUT4 轉運蛋白增多並促肝醣合成，降低血糖。"
                }
              }
            },
            {
              id: "bio-b3-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 臨床上常使用血管張力素轉化酶抑制劑（ACEI）治療高血壓。下列關於服用 ACEI 後人體生理變化的推論，何者正確？",
              options: [
                { label: "A", text: "血管張力素 II 生成增加，導致全身小動脈劇烈收縮" },
                { label: "B", text: "腎上腺皮質分泌醛固酮增加，加速腎臟留鈉排鉀" },
                { label: "C", text: "血管張力素 II 與醛固酮濃度下降，使小動脈舒張且腎臟排鈉排水增加，進而降血壓" },
                { label: "D", text: "心房利鈉肽（ANP）完全失去作用而造成血量暴增" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "ACE 負責將無活性的血管張力素 I 轉化為強效升壓的血管張力素 II。",
                  "ACEI 抑制此轉化後，血管張力素 II 減少使周邊血管舒張，同時減少醛固酮分泌，降低 Na⁺ 與水分滯留而達成降壓效果。"
                ],
                conceptBasis: "RAAS 系統酵素轉化與臨床藥理調控。",
                optionAnalysis: {
                  A: "錯誤，ACEI 抑制血管張力素 II 生成，不會使其增加。",
                  B: "錯誤，血管張力素 II 減少會降低醛固酮分泌，而非增加。",
                  C: "正確，抑制 ACE 使 Ang II 與醛固酮雙雙減少，達成血管舒張與降血量降壓。",
                  D: "錯誤，ACEI 不會抑制 ANP，也不會導致血量暴增。"
                }
              }
            },
            {
              id: "bio-b3-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 比較水溶性激素（如腎上腺素）與脂溶性類固醇激素（如皮質醇）作用於目標細胞的分子機制，下列何者正確？",
              options: [
                { label: "A", text: "皮質醇受器位於細胞膜表面，須透過 cAMP 二級訊使級聯放大訊號" },
                { label: "B", text: "腎上腺素直接擴散穿過磷脂雙層進入細胞核調控 DNA 轉錄" },
                { label: "C", text: "兩者皆可透過相同膜受器直接打開細胞膜鈉離子通道" },
                { label: "D", text: "腎上腺素藉膜受器與二級訊使快速活化既有酵素；皮質醇則穿膜結合胞內受器調控基因表現，作用較慢但較持久" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "腎上腺素屬水溶性兒茶酚胺，與膜受器結合後經 G 蛋白與 cAMP 級聯快速修飾既有酵素活性。",
                  "皮質醇屬脂溶性類固醇，直接穿膜與胞內受器結合入核調控轉錄與轉譯，啟動較慢但生理效應持續較久。"
                ],
                conceptBasis: "水溶性與脂溶性激素之訊號傳遞動力學差異。",
                optionAnalysis: {
                  A: "錯誤，皮質醇為脂溶性激素，受器在細胞內，不依賴膜受器與 cAMP。",
                  B: "錯誤，腎上腺素為水溶性激素，無法直接穿透磷脂雙層入核。",
                  C: "錯誤，兩類激素化學性質與受器位置截然不同，非共用離子通道受器。",
                  D: "正確，精準區分水溶性（膜受器＋二級訊使＋快而短）與脂溶性（胞內受器＋基因轉錄＋慢而久）。"
                }
              }
            }
          ]
        },
        {
          id: "b3-1-u3",
          gradeId: "b3",
          gradeLabel: "高三",
          semesterId: "b3-1",
          semesterLabel: "三上",
          bookLabel: "選修生物III",
          track: "選修III",
          code: "Ch3",
          title: "神經系統、感覺受器與免疫防禦",
          subtitle: "動作電位離子通道、突觸與跳躍傳導、先天與後天體液／細胞免疫、MHC 與疫苗",
          examTags: ["分科核心", "選修生物III", "高頻必考"],
          summary:
            "掌握神經元靜止與動作電位的離子通道開關機制、化學突觸訊號整合與髓鞘跳躍傳導、三道防線先天與後天（體液／細胞）免疫協同，以及 MHC 抗原呈現與疫苗記憶原理。",
          lessons: {
            basic: {
              focus: "理解動作電位去極化／再極化離子流向，以及人體三道防線與專一性雙軌免疫分工",
              keyPoints: [
                {
                  heading: "神經元動作電位（Action Potential）與全有全無律",
                  content:
                    "神經元靜止膜電位約 −70 mV（膜內負、膜外正，由 Na⁺/K⁺ 幫浦與滲漏 K⁺ 通道維持）。刺激達閾值（約 −55 mV）時，電壓閘控 Na⁺ 通道大量開啟，Na⁺ 湧入引發「去極化」至 +30 mV；接著 Na⁺ 通道失活關閉、電壓閘控 K⁺ 通道開啟，K⁺ 流出造成「再極化」與短暫「過極化（不反應期）」，最後恢復靜止電位。動作電位幅度固定（全有全無律），刺激強度改以「衝動頻率」編碼。",
                  formula: "靜止(−70 mV) → 閾值(−55 mV) → Na⁺湧入去極化(+30 mV) → K⁺流出再極化 → 過極化 → 恢復",
                  svgCaption: "神經元動作電位膜電位曲線與 Na⁺／K⁺ 通道開閉時期對應",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="神經元動作電位曲線與離子通道開閉圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="64" y1="214" x2="444" y2="214" stroke="#334155" stroke-width="1.8"/><line x1="64" y1="214" x2="64" y2="44" stroke="#334155" stroke-width="1.8"/><line x1="64" y1="158" x2="438" y2="158" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/><line x1="64" y1="176" x2="438" y2="176" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2,2"/><path d="M 66 176 L 130 176 Q 146 174 156 158 L 194 60 L 240 198 Q 266 202 296 176 L 434 176" fill="none" stroke="#dc2626" stroke-width="2.8" stroke-linejoin="round"/><circle cx="156" cy="158" r="4" fill="#d97706"/><circle cx="194" cy="60" r="4" fill="#dc2626"/><circle cx="244" cy="198" r="4" fill="#2563eb"/><text x="56" y="64" text-anchor="end" font-size="10.5" fill="#334155">+30</text><text x="56" y="162" text-anchor="end" font-size="10.5" fill="#d97706">-55</text><text x="56" y="180" text-anchor="end" font-size="10.5" fill="#334155">-70</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">動作電位波形與 Na⁺ / K⁺ 電壓閘控通道</text><text x="32" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">mV</text><text x="114" y="148" text-anchor="middle" font-size="10" font-weight="600" fill="#b45309">閾值 -55</text><text x="130" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">去極化</text><text x="130" y="112" text-anchor="middle" font-size="10" fill="#dc2626">Na⁺ 大量湧入</text><text x="284" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">再極化</text><text x="284" y="112" text-anchor="middle" font-size="10" fill="#2563eb">K⁺ 大量流出</text><text x="348" y="156" text-anchor="middle" font-size="10.5" font-weight="600" fill="#047857">Na⁺/K⁺ 幫浦復位</text><text x="260" y="238" text-anchor="middle" font-size="10.5" fill="#475569">不反應期確保動作電位沿軸突單向傳遞（時間 ms）</text></g></svg>'
                },
                {
                  heading: "免疫系統三道防線與專一性雙軌防禦",
                  content:
                    "第一道防線為皮膜屏障（皮膚、黏膜、溶菌酶、胃酸）；第二道為非專一性防禦（吞噬細胞、自然殺手細胞 NK、發炎反應與干擾素）；第三道為後天專一性免疫，具專一性與記憶性：體液免疫由 B 細胞分化為漿細胞分泌抗體中和胞外病原體；細胞免疫由胞毒 T 細胞（Tc）直接辨識並誘導被病毒感染的體細胞或癌細胞凋亡；輔助 T 細胞（Th）分泌細胞激素同時活化 B 與 Tc 細胞。",
                  formula: "輔助 T 細胞（Th）→ 細胞激素 → 活化 B 細胞（抗體／體液免疫）＋ Tc 細胞（殺傷受感染細胞／細胞免疫）",
                  svgCaption: "後天專一性免疫中抗原呈現細胞、Th、B 與 Tc 細胞協同網",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="後天專一性體液免疫與細胞免疫協同示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#7c3aed"/></marker><marker id="bio-b3-1-u3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2563eb"/></marker><marker id="bio-b3-1-u3-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="20" y="96" width="106" height="64" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="160" y="96" width="106" height="64" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><rect x="306" y="48" width="154" height="72" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="306" y="140" width="154" height="72" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><line x1="126" y1="128" x2="156" y2="128" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#bio-b3-1-u3-arr1)"/><line x1="266" y1="112" x2="302" y2="88" stroke="#2563eb" stroke-width="2.2" marker-end="url(#bio-b3-1-u3-arr2)"/><line x1="266" y1="144" x2="302" y2="170" stroke="#dc2626" stroke-width="2.2" marker-end="url(#bio-b3-1-u3-arr3)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">後天專一性免疫：體液免疫 vs 細胞免疫</text><text x="73" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">抗原呈現細胞</text><text x="73" y="142" text-anchor="middle" font-size="10" fill="#334155">樹突細胞／巨噬</text><text x="213" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">輔助 T 細胞(Th)</text><text x="213" y="142" text-anchor="middle" font-size="10" fill="#6d28d9">分泌細胞激素</text><text x="383" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">體液免疫（B 細胞）</text><text x="383" y="90" text-anchor="middle" font-size="10" fill="#334155">漿細胞分泌抗體＋記憶 B</text><text x="383" y="108" text-anchor="middle" font-size="10" font-weight="600" fill="#2563eb">清除胞外病原與毒素</text><text x="383" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">細胞免疫（Tc 細胞）</text><text x="383" y="182" text-anchor="middle" font-size="10" fill="#334155">穿孔素／顆粒酶＋記憶 T</text><text x="383" y="200" text-anchor="middle" font-size="10" font-weight="600" fill="#dc2626">誘導受感染細胞凋亡</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">HIV 破壞 CD4⁺ 輔助 T 細胞，將導致體液與細胞免疫雙重癱瘓</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『去極納進、再極鉀出；Th 是總指揮，B 產抗體清胞外，Tc 穿孔清胞內。』"
            },
            standard: {
              focus: "掌握化學突觸傳導與跳躍傳導加速機制，以及初次／二次免疫反應抗體效價曲線判讀",
              keyPoints: [
                {
                  heading: "化學突觸傳導（Ca²⁺ 觸發）與有髓鞘跳躍傳導",
                  content:
                    "動作電位抵軸突末梢時，開啟電壓閘控 Ca²⁺ 通道，Ca²⁺ 流入促使突觸囊泡以胞吐作用釋放神經傳遞物（如乙醯膽鹼）至突觸間隙；傳遞物結合突觸後膜配體閘控離子通道，引發興奮性（EPSP，去極化）或抑制性（IPSP，過極化）突觸後電位。在有髓鞘軸突中，離子通道集中於蘭氏結，動作電位以「跳躍傳導」大幅提升傳導速率且節省 ATP。",
                  formula: "軸突末梢去極化 → Ca²⁺ 流入 → 囊泡胞吐神經傳遞物 → 突觸後膜受器開啟 → EPSP / IPSP 總和",
                  svgCaption: "化學突觸 Ca²⁺ 誘發囊泡釋放與蘭氏結跳躍傳導示意圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="化學突觸傳導與有髓鞘軸突跳躍傳導示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u3-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2563eb"/></marker><marker id="bio-b3-1-u3-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#059669"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="18" y="48" width="214" height="174" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><rect x="248" y="48" width="214" height="174" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><path d="M 68 62 L 68 112 Q 68 144 125 144 Q 182 144 182 112 L 182 62" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><circle cx="106" cy="116" r="10" fill="#fde68a" stroke="#b45309" stroke-width="1.3"/><circle cx="144" cy="118" r="10" fill="#fde68a" stroke="#b45309" stroke-width="1.3"/><rect x="52" y="168" width="146" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><line x1="125" y1="146" x2="125" y2="164" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b3-1-u3-arr4)"/><line x1="264" y1="142" x2="446" y2="142" stroke="#f59e0b" stroke-width="8"/><rect x="276" y="128" width="46" height="28" rx="8" fill="#a7f3d0" stroke="#059669" stroke-width="1.6"/><rect x="342" y="128" width="46" height="28" rx="8" fill="#a7f3d0" stroke="#059669" stroke-width="1.6"/><rect x="408" y="128" width="34" height="28" rx="8" fill="#a7f3d0" stroke="#059669" stroke-width="1.6"/><path d="M 270 124 Q 300 76 332 124" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#bio-b3-1-u3-arr5)"/><path d="M 334 124 Q 364 76 398 124" fill="none" stroke="#059669" stroke-width="2.2" marker-end="url(#bio-b3-1-u3-arr5)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">化學突觸傳導與髓鞘跳躍傳導</text><text x="125" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">突觸前末梢（Ca²⁺ 入）</text><text x="125" y="190" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">突觸後膜（受器開通道）</text><text x="125" y="216" text-anchor="middle" font-size="10" fill="#475569">單向傳遞：電→化→電</text><text x="355" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">跳躍傳導（速快省 ATP）</text><text x="332" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">蘭氏結（Na⁺通道密集）</text><text x="355" y="206" text-anchor="middle" font-size="10" fill="#047857">髓鞘絕緣（許旺／寡突細胞）</text><text x="240" y="244" text-anchor="middle" font-size="10.5" fill="#475569">多發性硬化症（MS）為中樞髓鞘受損，導致神經傳導大幅變慢</text></g></svg>'
                },
                {
                  heading: "初次免疫 vs 二次免疫反應與疫苗接種原理",
                  content:
                    "初次接觸抗原 A 時，需經約 7–14 天潛伏期才產生低濃度抗體（以 IgM 為主，後轉為 IgG），同時分化出長壽記憶 B／T 細胞。當日後再次遭遇同一抗原 A 時，記憶細胞迅速增殖分化為大量漿細胞，潛伏期極短（1–3 天）、抗體濃度暴增數十至數百倍（以高親和力 IgG 為主）且維持時間更長。疫苗即利用無致病力的抗原誘發初次免疫並建立主動免疫記憶。",
                  formula: "二次免疫特色：潛伏期更短、抗體峰值更高、持續時間更長、以高親和力 IgG 為主",
                  svgCaption: "初次接觸抗原 A 與二次接觸抗原 A＋新抗原 B 之抗體濃度對數曲線",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="初次免疫與二次免疫抗體濃度變化曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u3-arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="60" y1="208" x2="446" y2="208" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="208" x2="60" y2="48" stroke="#334155" stroke-width="1.8"/><line x1="94" y1="226" x2="94" y2="210" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-1-u3-arr6)"/><line x1="256" y1="226" x2="256" y2="210" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-1-u3-arr6)"/><path d="M 94 206 L 122 204 Q 152 142 182 162 Q 214 184 256 184 Q 272 62 308 62 Q 358 64 436 96" fill="none" stroke="#2563eb" stroke-width="2.8"/><path d="M 256 206 L 288 204 Q 320 144 352 164 Q 388 186 436 194" fill="none" stroke="#059669" stroke-width="2.4" stroke-dasharray="6,3"/><text x="52" y="64" text-anchor="end" font-size="10" fill="#334155">10⁴</text><text x="52" y="136" text-anchor="end" font-size="10" fill="#334155">10²</text><text x="52" y="208" text-anchor="end" font-size="10" fill="#334155">10⁰</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">初次免疫 vs 二次免疫抗體濃度變化（對數座標）</text><text x="30" y="102" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">抗體量</text><text x="164" y="132" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">抗 A 初次反應</text><text x="348" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">抗 A 二次反應（快、高、久）</text><text x="358" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">抗 B 初次反應</text><text x="94" y="242" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">第 0 天注射 A</text><text x="256" y="242" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">第 28 天注射 A+B</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『鈣進末梢吐遞質，髓鞘跳躍蘭氏結；二次免疫記舊敵，快高久穩 IgG。』"
            },
            advanced: {
              focus: "深入剖析 MHC I / II 抗原呈現專一性與第 I 型過敏（IgE／肥大細胞）機制 [超綱延伸]",
              keyPoints: [
                {
                  heading: "[超綱延伸] MHC I 與 MHC II 抗原呈現雙軌辨識",
                  content:
                    "主要組織相容性複合體（MHC）決定免疫細胞如何區分敵我。MHC I 分布於所有「有核體細胞」表面，專門呈現細胞內部合成的蛋白片段（如病毒蛋白或癌變蛋白），供 CD8⁺ 胞毒 T 細胞（Tc）辨識並啟動毒殺。MHC II 僅分布於專職抗原呈現細胞（樹突細胞、巨噬細胞、B 細胞），專門呈現吞噬分解後的外來病原片段，供 CD4⁺ 輔助 T 細胞（Th）辨識以啟動整體專一性免疫。",
                  formula: "有核細胞 MHC I → CD8⁺ Tc 細胞（殺胞內病毒）；APC 的 MHC II → CD4⁺ Th 細胞（啟動免疫網）",
                  svgCaption: "[超綱延伸] MHC I（CD8⁺ Tc）與 MHC II（CD4⁺ Th）雙軌抗原呈現對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MHC第一型與第二型抗原呈現雙軌辨識圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="18" y="48" width="214" height="174" rx="10" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/><rect x="248" y="48" width="214" height="174" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/><rect x="44" y="84" width="162" height="36" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><rect x="44" y="156" width="162" height="36" rx="8" fill="#ffffff" stroke="#b91c1c" stroke-width="1.5"/><rect x="114" y="120" width="22" height="18" rx="4" fill="#dc2626"/><circle cx="125" cy="142" r="6" fill="#f59e0b"/><rect x="274" y="84" width="162" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><rect x="274" y="156" width="162" height="36" rx="8" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.5"/><rect x="344" y="120" width="22" height="18" rx="4" fill="#2563eb"/><circle cx="355" cy="142" r="6" fill="#10b981"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] MHC I vs MHC II 抗原呈現雙軌</text><text x="125" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">MHC I 路徑（胞內抗原）</text><text x="125" y="106" text-anchor="middle" font-size="10.5" fill="#991b1b">所有有核體細胞</text><text x="125" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">CD8⁺ 胞毒 T 細胞 (Tc)</text><text x="125" y="210" text-anchor="middle" font-size="10" fill="#334155">直接誘導受感染細胞凋亡</text><text x="355" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">MHC II 路徑（胞外抗原）</text><text x="355" y="106" text-anchor="middle" font-size="10.5" fill="#1e40af">專職 APC（樹突／巨噬／B）</text><text x="355" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">CD4⁺ 輔助 T 細胞 (Th)</text><text x="355" y="210" text-anchor="middle" font-size="10" fill="#334155">分泌細胞激素活化全域免疫</text><text x="240" y="244" text-anchor="middle" font-size="10.5" fill="#475569">口訣：MHC I × CD8 = 8；MHC II × CD4 = 8（乘積恆為 8）</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 第 I 型立即過敏反應（IgE—肥大細胞去顆粒）",
                  content:
                    "過敏是免疫系統對無害環境物質（花粉、塵蟎、花生等過敏原）的過度專一性反應。初次致敏期：B 細胞分化產生大量 IgE 抗體並附著於肥大細胞與嗜鹼性球表面（此時無症狀）。再次接觸同一過敏原時，過敏原交聯肥大細胞表面相鄰 IgE，迅速觸發去顆粒作用釋出組織胺等介質，引起微血管擴張、通透性大增、平滑肌收縮，嚴重時導致過敏性休克（須緊急注射腎上腺素）。",
                  formula: "初次接觸 → 產生 IgE 結合肥大細胞（致敏）；再次接觸 → 交聯 IgE → 釋放組織胺 → 過敏症狀",
                  svgCaption: "[超綱延伸] 第 I 型過敏反應之致敏期與再次接觸釋放組織胺機制",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="第一型過敏反應IgE與肥大細胞釋放組織胺示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-1-u3-arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="20" y="54" width="196" height="162" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/><rect x="264" y="54" width="196" height="162" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><circle cx="118" cy="148" r="34" fill="#fde68a" stroke="#d97706" stroke-width="2"/><circle cx="362" cy="148" r="34" fill="#fecaca" stroke="#dc2626" stroke-width="2"/><circle cx="332" cy="112" r="5" fill="#7c3aed"/><circle cx="362" cy="106" r="5" fill="#7c3aed"/><circle cx="392" cy="112" r="5" fill="#7c3aed"/><circle cx="322" cy="176" r="4" fill="#dc2626"/><circle cx="348" cy="196" r="4" fill="#dc2626"/><circle cx="386" cy="192" r="4" fill="#dc2626"/><circle cx="408" cy="168" r="4" fill="#dc2626"/><line x1="216" y1="136" x2="260" y2="136" stroke="#dc2626" stroke-width="2.4" marker-end="url(#bio-b3-1-u3-arr7)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 第 I 型過敏反應（IgE 媒介）</text><text x="118" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">① 初次致敏期（無症狀）</text><text x="118" y="96" text-anchor="middle" font-size="10" fill="#334155">B 細胞產 IgE 附著膜面</text><text x="118" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">肥大細胞</text><text x="118" y="202" text-anchor="middle" font-size="10" fill="#92400e">內部儲存組織胺顆粒</text><text x="362" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">② 再次接觸過敏原</text><text x="362" y="96" text-anchor="middle" font-size="10" fill="#334155">交聯表面 IgE 觸發去顆粒</text><text x="362" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">釋放組織胺</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">組織胺使微血管擴張滲漏、支氣管收縮；抗組織胺可緩解症狀</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『MHC I 配 CD8 乘積 8，MHC II 配 CD4 乘積 8；過敏初次只致敏，再次交聯 IgE 爆組織胺。』"
            }
          },
          confusions: [
            {
              title: "主動免疫（疫苗）vs 被動免疫（抗血清）",
              compareTable: {
                headers: ["比較項目", "主動免疫（疫苗／自然感染）", "被動免疫（抗蛇毒血清／母乳抗體）"],
                rows: [
                  ["注射物質", "無致病力之抗原（或 mRNA）", "現成專一性抗體"],
                  ["生效速度", "較慢（需 1–2 週產生抗體）", "立即生效（用於緊急中和毒素）"],
                  ["保護持久度", "持久（產生記憶 B／T 細胞）", "短暫（數週至數月，無記憶細胞）"]
                ]
              },
              trapAlert:
                "高頻陷阱：被毒蛇咬傷或疑似破傷風急性暴露時，須立即施打「抗血清（被動免疫）」而非等疫苗慢慢產生抗體。"
            },
            {
              title: "神經元靜止膜電位維持 vs 動作電位產生",
              compareTable: {
                headers: ["比較項目", "靜止膜電位（−70 mV）", "動作電位（−70 → +30 mV）"],
                rows: [
                  ["主要參與蛋白", "Na⁺/K⁺ 幫浦＋滲漏型 K⁺ 通道", "電壓閘控 Na⁺ 通道與電壓閘控 K⁺ 通道"],
                  ["離子淨流向", "泵 3 Na⁺ 出、2 K⁺ 進，K⁺ 微量漏出", "去極化 Na⁺ 順梯度湧入；再極化 K⁺ 順梯度流出"],
                  ["能量需求", "Na⁺/K⁺ 幫浦直接消耗 ATP", "動作電位當下為促進性擴散，不直接耗 ATP"]
                ]
              },
              trapAlert:
                "高頻陷阱：去極化與再極化當下離子皆為「順電化學梯度」經通道擴散，並不直接耗能；ATP 是後續由 Na⁺/K⁺ 幫浦用來恢復濃度梯度。"
            }
          ],
          questions: [
            {
              id: "bio-b3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "神經元在產生動作電位的「去極化」階段，細胞膜電位由 −70 mV 迅速上升至 +30 mV 的直接原因為何？",
              options: [
                { label: "A", text: "電壓閘控 K⁺ 通道大量開啟，K⁺ 湧入細胞內" },
                { label: "B", text: "Na⁺/K⁺ 幫浦加速消耗 ATP 將 Na⁺ 泵入細胞內" },
                { label: "C", text: "電壓閘控 Na⁺ 通道大量開啟，Na⁺ 順濃度梯度湧入細胞內" },
                { label: "D", text: "Cl⁻ 離子通道關閉使膜內負電荷消失" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "刺激使膜電位達閾值（−55 mV）後，電壓閘控 Na⁺ 通道迅速打開。",
                  "細胞外 Na⁺ 濃度遠高於細胞內，Na⁺ 大量湧入使膜內轉正至約 +30 mV。"
                ],
                conceptBasis: "動作電位去極化階段之離子通道機制。",
                optionAnalysis: {
                  A: "錯誤，細胞內 K⁺ 濃度高於細胞外，K⁺ 通道開啟會造成 K⁺ 流出（再極化）。",
                  B: "錯誤，Na⁺/K⁺ 幫浦是將 Na⁺ 泵出細胞外、K⁺ 泵入細胞內。",
                  C: "正確，電壓閘控 Na⁺ 通道開啟使 Na⁺ 順梯度湧入引發快速去極化。",
                  D: "錯誤，去極化主導離子是 Na⁺ 湧入，而非 Cl⁻ 通道關閉。"
                }
              }
            },
            {
              id: "bio-b3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "在人體後天專一性免疫中，負責分泌抗體以中和細胞外細菌與毒素的細胞為下列何者？",
              options: [
                { label: "A", text: "胞毒 T 細胞（Tc）" },
                { label: "B", text: "自然殺手細胞（NK）" },
                { label: "C", text: "巨噬細胞" },
                { label: "D", text: "由 B 細胞分化而成的漿細胞" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "B 細胞辨識專一抗原並在輔助 T 細胞分泌的細胞激素刺激下，增殖分化為漿細胞與記憶 B 細胞。",
                  "漿細胞具發達粗糙內質網，專門大量合成並分泌專一性抗體。"
                ],
                conceptBasis: "體液免疫 B 細胞與漿細胞功能。",
                optionAnalysis: {
                  A: "錯誤，胞毒 T 細胞負責細胞免疫，分泌穿孔素與顆粒酶毒殺受感染體細胞，不分泌抗體。",
                  B: "錯誤，自然殺手細胞屬於第二道防線非專一性免疫，不分泌抗體。",
                  C: "錯誤，巨噬細胞負責吞噬病原與呈現抗原，不分泌抗體。",
                  D: "正確，漿細胞為 B 細胞活化後的效應細胞，專責分泌大量抗體。"
                }
              }
            },
            {
              id: "bio-b3-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "當動作電位傳導至化學突觸的軸突末梢時，若實驗中將細胞外液的 Ca²⁺ 完全移除，則最可能觀察到下列何種現象？",
              options: [
                { label: "A", text: "突觸前神經元無法在軸突上產生任何動作電位" },
                { label: "B", text: "突觸囊泡無法與突觸前膜融合，導致神經傳遞物釋放受阻" },
                { label: "C", text: "突觸後膜會自發性持續去極化且無法停止" },
                { label: "D", text: "神經傳遞物將改由電突觸縫隙連接大量流出" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "動作電位抵軸突末梢後會開啟電壓閘控 Ca²⁺ 通道，細胞外 Ca²⁺ 湧入是觸發突觸囊泡與突觸前膜融合（胞吐）的必要訊號。",
                  "移除細胞外 Ca²⁺ 後，動作電位仍可沿軸突傳至末梢，但無法觸發神經傳遞物釋放。"
                ],
                conceptBasis: "化學突觸 Ca²⁺ 依賴性胞吐機制。",
                optionAnalysis: {
                  A: "錯誤，軸突動作電位由 Na⁺ 與 K⁺ 主導，移除細胞外 Ca²⁺ 並不阻止軸突產生動作電位。",
                  B: "正確，缺乏 Ca²⁺ 流入使囊泡無法胞吐釋放神經傳遞物，突觸傳遞中斷。",
                  C: "錯誤，缺乏神經傳遞物刺激，突觸後膜不會持續去極化。",
                  D: "錯誤，化學突觸不具縫隙連接，不會改以電突觸釋放傳遞物。"
                }
              }
            },
            {
              id: "bio-b3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "動物在實驗第 0 天注射抗原 X，第 28 天同時注射抗原 X 與全新抗原 Y。下列關於第 28 天後血液中抗體變化的推論，何者正確？",
              options: [
                { label: "A", text: "抗 X 抗體潛伏期縮短且濃度遠高於初次反應；抗 Y 抗體則呈現初次免疫的較慢較低曲線" },
                { label: "B", text: "因先前記憶細胞干擾，抗 X 與抗 Y 抗體皆無法有效產生" },
                { label: "C", text: "記憶 B 細胞同時辨識 X 與 Y，使抗 Y 抗體也在 2 天內暴增" },
                { label: "D", text: "抗 X 抗體僅維持 1 天即完全消失，且濃度低於第 14 天水準" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "專一性免疫記憶僅針對曾經接觸過的特定抗原表位。",
                  "第 28 天對抗原 X 觸發二次免疫（快、高、久），對全新抗原 Y 則從頭啟動初次免疫（慢、低、短）。"
                ],
                conceptBasis: "初次免疫與二次免疫的專一性與記憶性。",
                optionAnalysis: {
                  A: "正確，抗 X 走二次免疫反應，抗 Y 走初次免疫反應，體現專一性與記憶性。",
                  B: "錯誤，不同抗原對應不同 B 細胞株，不會因記憶細胞存在而互相阻斷。",
                  C: "錯誤，針對 X 的記憶 B 細胞具高度專一性，不會辨識全新抗原 Y。",
                  D: "錯誤，二次免疫產生的抗體濃度遠高於初次且維持時間更長。"
                }
              }
            },
            {
              id: "bio-b3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "若對單一感覺神經元施加兩次皆高於閾值的機械刺激，其中第二次刺激強度為第一次的 3 倍，則神經纖維上所紀錄到的動作電位變化應為何？",
              options: [
                { label: "A", text: "動作電位峰值高度變為原本的 3 倍（達 +90 mV）" },
                { label: "B", text: "動作電位傳導速度變為原本的 3 倍" },
                { label: "C", text: "單一動作電位幅度維持不變，但單位時間內產生動作電位的「頻率」明顯提高" },
                { label: "D", text: "神經元因超過負荷而完全進入靜止狀態不再放電" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "動作電位遵守「全有全無律（All-or-none law）」，只要達閾值，每次動作電位幅度固定（約 +30 mV）。",
                  "神經系統藉由提高動作電位的發放頻率（每秒放電次數）與招募更多神經纖維來向大腦編碼較強的刺激。"
                ],
                conceptBasis: "動作電位全有全無律與刺激強度頻率編碼。",
                optionAnalysis: {
                  A: "錯誤，動作電位峰值固定，不會隨刺激強度成比例放大。",
                  B: "錯誤，傳導速度由軸突直徑與有無髓鞘決定，不受刺激強度改變。",
                  C: "正確，幅度遵守全有全無律不變，強度以動作電位發放頻率呈現。",
                  D: "錯誤，增強生理範圍內刺激會提高放電頻率而非直接停止放電。"
                }
              }
            },
            {
              id: "bio-b3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "關於自主神經系統（交感神經與副交感神經）對人體內臟器官的拮抗調控，下列配對何者正確？",
              options: [
                { label: "A", text: "交感神經興奮：心跳加快、支氣管舒張、腸胃蠕動受抑制" },
                { label: "B", text: "交感神經興奮：瞳孔縮小、唾液大量稀釋分泌、血糖下降" },
                { label: "C", text: "副交感神經興奮：心跳劇增、腎上腺髓質大量分泌腎上腺素" },
                { label: "D", text: "副交感神經興奮：支氣管大幅擴張、腸胃消化液分泌停止" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "交感神經主導「戰或逃（Fight or Flight）」反應：心跳加快、支氣管舒張、瞳孔放大、血糖升高、抑制消化。",
                  "副交感神經主導「休息與消化（Rest and Digest）」：心跳減慢、支氣管收縮、瞳孔縮小、促進腸胃蠕動與消化液分泌。"
                ],
                conceptBasis: "交感與副交感神經的生理拮抗效應。",
                optionAnalysis: {
                  A: "正確，完全符合交感神經應急動員的生理變化。",
                  B: "錯誤，瞳孔縮小與促進消化屬於副交感神經效應。",
                  C: "錯誤，心跳劇增與刺激腎上腺髓質分泌腎上腺素皆為交感神經作用。",
                  D: "錯誤，副交感神經會促進消化液分泌並使支氣管維持適度收縮。"
                }
              }
            },
            {
              id: "bio-b3-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 若某病毒演化出能阻斷受感染體細胞表現「MHC I」分子的蛋白，則人體免疫系統將出現下列何種變化？",
              options: [
                { label: "A", text: "CD4⁺ 輔助 T 細胞無法辨識所有體細胞表面的 MHC I" },
                { label: "B", text: "CD8⁺ 胞毒 T 細胞（Tc）難以辨識該受感染細胞，但自然殺手細胞（NK）會因偵測到「缺失 MHC I」而啟動毒殺" },
                { label: "C", text: "B 細胞將立即喪失分泌抗體的所有能力" },
                { label: "D", text: "紅血球表面因失去 MHC I 而立即發生溶血" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "CD8⁺ 胞毒 T 細胞須辨識體細胞表面的「MHC I＋病毒抗原肽」才能毒殺；若病毒下調 MHC I，Tc 便不易察覺。",
                  "然而先天免疫的自然殺手細胞（NK）具有抑制性受器專門偵測正常 MHC I，一旦目標細胞缺失 MHC I，抑制解除便會立即毒殺該細胞（Missing-self 假說）。"
                ],
                conceptBasis: "MHC I 抗原呈現與 NK 細胞之 Missing-self 監視機制。",
                optionAnalysis: {
                  A: "錯誤，CD4⁺ Th 細胞辨識的是專職抗原呈現細胞上的 MHC II，而非 MHC I。",
                  B: "正確，MHC I 下調可逃避 CD8⁺ Tc 細胞，但會觸發 NK 細胞毒殺，形成免疫雙重防線。",
                  C: "錯誤，B 細胞辨識抗原與分泌抗體不依賴受感染體細胞的 MHC I。",
                  D: "錯誤，成熟哺乳類紅血球無細胞核，原本就幾乎不表現 MHC I。"
                }
              }
            },
            {
              id: "bio-b3-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 關於第 I 型立即過敏反應（如花生嚴重過敏引發之過敏性休克），下列敘述何者錯誤？",
              options: [
                { label: "A", text: "初次接觸過敏原時，體內已產生專一性 IgE 並附著於肥大細胞膜上" },
                { label: "B", text: "再次接觸過敏原時，過敏原交聯表面 IgE 促使肥大細胞釋出大量組織胺" },
                { label: "C", text: "組織胺引發全身微血管擴張與滲漏，可能導致血壓驟降與氣道痙攣" },
                { label: "D", text: "急救時應立即注射大量高劑量組織胺以中和過敏原" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "第 I 型過敏的病理介質即為肥大細胞釋出的組織胺等發炎物質，過量組織胺會造成血壓驟降與支氣管收縮。",
                  "過敏性休克急救應立即肌肉注射「腎上腺素（Epinephrine）」以收縮血管回升血壓並舒張支氣管，絕不可注射組織胺。"
                ],
                conceptBasis: "第 I 型過敏反應機制與過敏性休克急救生理。",
                optionAnalysis: {
                  A: "不選（敘述正確）：初次致敏期產生 IgE 並結合肥大細胞，為後續反應預備。",
                  B: "不選（敘述正確）：過敏原交聯兩個相鄰 IgE 觸發去顆粒作用釋放組織胺。",
                  C: "不選（敘述正確）：大量組織胺使周邊血管擴張、通透性大增導致休克與支氣管收縮。",
                  D: "正確（此敘述錯誤）：組織胺是致病介質而非解藥，急救應注射腎上腺素（EpiPen）。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "b3-2",
      semesterLabel: "三下",
      bookTitle: "選修生物 IV：族群遺傳、演化與生態永續",
      units: [
        {
          id: "b3-2-u1",
          gradeId: "b3",
          gradeLabel: "高三",
          semesterId: "b3-2",
          semesterLabel: "三下",
          bookLabel: "選修生物IV",
          track: "選修IV",
          code: "Ch4",
          title: "哈溫平衡、族群遺傳與種化機制",
          subtitle: "哈溫定律計算、遺傳漂變（瓶頸與創始者）、天擇三模式、異域／同域種化與生殖隔離",
          examTags: ["分科核心", "選修生物IV", "高頻計算"],
          summary:
            "建立族群遺傳學的哈溫平衡（Hardy-Weinberg Equilibrium）模型與五大假設，剖析打破平衡的微演化力量（突變、基因流、遺傳漂變、天擇），以及生殖隔離與異域／同域種化形成新物種的機制。",
          lessons: {
            basic: {
              focus: "熟練哈溫平衡公式 p+q=1 與 p²+2pq+q²=1，並理解五大前提與遺傳漂變的兩大效應",
              keyPoints: [
                {
                  heading: "哈溫平衡（Hardy-Weinberg Equilibrium）與五大假設",
                  content:
                    "在沒有演化力干擾的理想族群中，等位基因頻率（p、q）與基因型頻率（p²、2pq、q²）世代維持不變，稱為哈溫平衡。達成哈溫平衡必須同時滿足五大前提：①族群極大（無遺傳漂變）、②完全隨機交配、③無淨突變、④無遷入與遷出（無基因流）、⑤無天擇（各基因型存活與繁殖力相等）。實際應用常由隱性表現型比例 q² 反推 q = √(q²)，再算出 p = 1 − q 與雜合子帶因率 2pq。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>p</mi><mo>+</mo><mi>q</mi><mo>=</mo><mn>1</mn><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msup><mi>p</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>p</mi><mi>q</mi><mo>+</mo><msup><mi>q</mi><mn>2</mn></msup><mo>=</mo><mn>1</mn></mrow></math>',
                  svgCaption: "哈溫平衡基因型頻率（p²、2pq、q²）隨等位基因頻率 p 變化曲線",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="哈溫平衡基因型頻率與等位基因頻率關係曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="60" y1="210" x2="320" y2="210" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="210" x2="60" y2="48" stroke="#334155" stroke-width="1.8"/><line x1="190" y1="54" x2="190" y2="210" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/><line x1="60" y1="132" x2="316" y2="132" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/><path d="M 60 210 Q 190 210 316 54" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M 60 54 Q 190 210 316 210" fill="none" stroke="#dc2626" stroke-width="2.6"/><path d="M 60 210 Q 190 54 316 210" fill="none" stroke="#059669" stroke-width="2.6"/><circle cx="190" cy="132" r="4.5" fill="#059669"/><rect x="332" y="54" width="132" height="154" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><text x="52" y="58" text-anchor="end" font-size="10.5" fill="#334155">1.0</text><text x="52" y="136" text-anchor="end" font-size="10.5" fill="#334155">0.5</text><text x="52" y="213" text-anchor="end" font-size="10.5" fill="#334155">0.0</text><text x="60" y="226" text-anchor="middle" font-size="10.5" fill="#334155">0</text><text x="190" y="226" text-anchor="middle" font-size="10.5" fill="#334155">0.5</text><text x="316" y="226" text-anchor="middle" font-size="10.5" fill="#334155">1.0</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">哈溫平衡：基因型頻率與等位基因頻率 p</text><text x="30" y="98" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">頻率</text><text x="188" y="244" text-anchor="middle" font-size="11" fill="#475569">顯性等位基因頻率 p（q = 1 − p）</text><text x="274" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">p² (AA)</text><text x="104" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">q² (aa)</text><text x="190" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2pq (Aa)</text><text x="398" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">關鍵性質</text><text x="398" y="102" text-anchor="middle" font-size="10" fill="#047857">p=q=0.5 時</text><text x="398" y="120" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">2pq 達最大 0.5</text><text x="398" y="148" text-anchor="middle" font-size="10" fill="#334155">罕見隱性遺傳病：</text><text x="398" y="168" text-anchor="middle" font-size="10" fill="#b91c1c">帶因者 2pq 遠多於</text><text x="398" y="188" text-anchor="middle" font-size="10" fill="#b91c1c">發病患者 q²</text></g></svg>'
                },
                {
                  heading: "遺傳漂變：瓶頸效應與創始者效應",
                  content:
                    "遺傳漂變是「小族群」因隨機抽樣誤差導致等位基因頻率無方向性劇烈波動的現象，會降低遺傳多樣性，且未必使族群更適應環境。常見兩種情境：①瓶頸效應：原族群遭天災、疫病或過度獵捕驟減，倖存少數個體的基因庫無法代表原族群（如獵豹、北象海豹）；②創始者效應：少數個體遷移至孤島或新棲地建立新族群，使某些原本罕見的等位基因在新族群頻率暴增。",
                  formula: "族群愈小 → 遺傳漂變愈強 → 基因隨機固定或遺失 → 遺傳多樣性下降",
                  svgCaption: "瓶頸效應（災難驟減）與創始者效應（少數拓殖）基因庫抽樣示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="遺傳漂變瓶頸效應與創始者效應示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-2-u1-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#475569"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><circle cx="88" cy="134" r="54" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/><circle cx="68" cy="116" r="7" fill="#dc2626"/><circle cx="92" cy="110" r="7" fill="#2563eb"/><circle cx="114" cy="122" r="7" fill="#059669"/><circle cx="72" cy="144" r="7" fill="#f59e0b"/><circle cx="98" cy="140" r="7" fill="#dc2626"/><circle cx="116" cy="150" r="7" fill="#2563eb"/><circle cx="84" cy="166" r="7" fill="#059669"/><circle cx="104" cy="168" r="7" fill="#f59e0b"/><rect x="196" y="106" width="84" height="56" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><circle cx="222" cy="134" r="7" fill="#2563eb"/><circle cx="242" cy="126" r="7" fill="#2563eb"/><circle cx="256" cy="144" r="7" fill="#dc2626"/><circle cx="392" cy="134" r="54" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><circle cx="372" cy="116" r="7" fill="#2563eb"/><circle cx="398" cy="112" r="7" fill="#2563eb"/><circle cx="418" cy="128" r="7" fill="#2563eb"/><circle cx="376" cy="146" r="7" fill="#2563eb"/><circle cx="404" cy="142" r="7" fill="#dc2626"/><circle cx="416" cy="158" r="7" fill="#2563eb"/><circle cx="388" cy="166" r="7" fill="#dc2626"/><line x1="146" y1="134" x2="192" y2="134" stroke="#475569" stroke-width="2.2" marker-end="url(#bio-b3-2-u1-arr1)"/><line x1="284" y1="134" x2="334" y2="134" stroke="#475569" stroke-width="2.2" marker-end="url(#bio-b3-2-u1-arr1)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">遺傳漂變：瓶頸效應與創始者效應</text><text x="88" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">原始大族群</text><text x="88" y="208" text-anchor="middle" font-size="10" fill="#475569">4 種等位基因均衡</text><text x="238" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">隨機抽樣瓶頸</text><text x="238" y="182" text-anchor="middle" font-size="10" fill="#92400e">僅少數個體倖存／遷出</text><text x="392" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">新族群／恢復後</text><text x="392" y="208" text-anchor="middle" font-size="10" font-weight="600" fill="#b91c1c">綠、黃基因永久遺失</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">遺傳漂變為隨機無方向，小族群中作用特別顯著</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『哈溫五大無：大族群、隨機配、無突變、無遷移、無天擇；漂變隨機小族群，瓶頸看災難、創始看遷移。』"
            },
            standard: {
              focus: "辨析天擇三模式（方向性、穩定性、分裂性）的表現型分布變化，以及生殖隔離與種化途徑",
              keyPoints: [
                {
                  heading: "天擇三模式：方向性、穩定性與分裂性天擇",
                  content:
                    "天擇是唯一能持續產生「適應性演化」的力量。①方向性天擇：偏向單一極端表現型，使族群平均值向該端移動（如工業黑化樺尺蛾、抗藥性細菌）；②穩定性天擇：淘汰兩端極端、偏好中間型，平均值不變但變異度縮小（如人類新生兒體重）；③分裂性天擇：淘汰中間型、同時偏好兩端極端，可能形成雙峰分布並促進同域種化（如非洲黑腹裂籽雀大喙與小喙）。",
                  formula: "方向性：均值偏移；穩定性：變異縮小、均值不變；分裂性：中間淘汰、雙峰分化",
                  svgCaption: "方向性、穩定性與分裂性天擇對族群表現型鐘形曲線的改變",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="方向性穩定性與分裂性天擇表現型分布變化圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="16" y="48" width="142" height="168" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><rect x="169" y="48" width="142" height="168" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><rect x="322" y="48" width="142" height="168" rx="9" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><line x1="28" y1="184" x2="146" y2="184" stroke="#64748b" stroke-width="1.4"/><path d="M 32 184 Q 76 88 120 184" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/><path d="M 56 184 Q 100 88 144 184" fill="none" stroke="#2563eb" stroke-width="2.6"/><line x1="181" y1="184" x2="299" y2="184" stroke="#64748b" stroke-width="1.4"/><path d="M 186 184 Q 240 104 294 184" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/><path d="M 208 184 Q 240 76 272 184" fill="none" stroke="#059669" stroke-width="2.6"/><line x1="334" y1="184" x2="452" y2="184" stroke="#64748b" stroke-width="1.4"/><path d="M 340 184 Q 393 102 446 184" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/><path d="M 338 184 Q 364 96 393 176 Q 422 96 448 184" fill="none" stroke="#dc2626" stroke-width="2.6"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">天擇三模式（虛線：原族群；實線：天擇後）</text><text x="87" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">方向性天擇</text><text x="87" y="204" text-anchor="middle" font-size="10" fill="#334155">平均值右移（抗藥性）</text><text x="240" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">穩定性天擇</text><text x="240" y="204" text-anchor="middle" font-size="10" fill="#334155">中間型優勢（嬰兒體重）</text><text x="393" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">分裂性天擇</text><text x="393" y="204" text-anchor="middle" font-size="10" fill="#334155">兩端雙峰（大／小喙）</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">天擇作用對象為「個體表現型」，演化最小單位為「族群」</text></g></svg>'
                },
                {
                  heading: "異域種化、同域種化與生殖隔離機制",
                  content:
                    "依生物種概念，能自然交配並產生具生殖力後代者屬同一物種；阻斷基因交流的「生殖隔離」是種化完成的標誌。生殖隔離分「合子前隔離」（棲地、時間、行為求偶、機械、配子隔離）與「合子後隔離」（雜交不活、雜交不孕如騾、雜交衰敗）。異域種化由地理阻隔（山脈、海峽）切斷基因流；同域種化則在相同地理區內藉由植物多倍體化、生態棲位分化或性擇達成生殖隔離。",
                  formula: "地理隔離／棲位分化 → 基因流中斷 → 突變＋漂變＋天擇累積差異 → 生殖隔離 → 新物種形成",
                  svgCaption: "異域種化（地理屏障）與同域種化（多倍體／棲位分化）對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="異域種化與同域種化流程比較圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-2-u1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#475569"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="18" y="48" width="214" height="174" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/><rect x="248" y="48" width="214" height="174" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/><ellipse cx="125" cy="96" rx="58" ry="18" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.4"/><line x1="125" y1="116" x2="125" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#bio-b3-2-u1-arr2)"/><ellipse cx="78" cy="174" rx="42" ry="20" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/><ellipse cx="172" cy="174" rx="42" ry="20" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/><rect x="121" y="144" width="8" height="60" rx="3" fill="#64748b"/><ellipse cx="355" cy="96" rx="58" ry="18" fill="#a7f3d0" stroke="#059669" stroke-width="1.4"/><line x1="355" y1="116" x2="355" y2="140" stroke="#475569" stroke-width="2" marker-end="url(#bio-b3-2-u1-arr2)"/><ellipse cx="355" cy="174" rx="68" ry="26" fill="#d1fae5" stroke="#059669" stroke-width="1.5"/><ellipse cx="355" cy="174" rx="28" ry="14" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">異域種化 vs 同域種化比較</text><text x="125" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">異域種化（地理隔離）</text><text x="125" y="100" text-anchor="middle" font-size="10" fill="#1e3a8a">原始單一族群</text><text x="78" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">物種 A</text><text x="172" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">物種 B</text><text x="125" y="212" text-anchor="middle" font-size="10" fill="#334155">山脈／海峽切斷基因流</text><text x="355" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">同域種化（無地理隔離）</text><text x="355" y="100" text-anchor="middle" font-size="10" fill="#065f46">同棲地原族群</text><text x="355" y="178" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">4n 多倍體</text><text x="355" y="212" text-anchor="middle" font-size="10" fill="#334155">多倍體／性擇／棲位分化</text><text x="240" y="244" text-anchor="middle" font-size="10.5" fill="#475569">無論何種途徑，唯有建立「生殖隔離」才算完成種化</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『合子前不讓碰面（棲時行機配），合子後生不順（不活不孕衰敗）；植物同域最愛多倍體。』"
            },
            advanced: {
              focus: "深入探討雜合子優勢（平衡天擇）維持有害等位基因與性連鎖哈溫平衡推算 [超綱延伸]",
              keyPoints: [
                {
                  heading: "[超綱延伸] 雜合子優勢（平衡天擇）與鐮刀型貧血",
                  content:
                    "為何會致死的隱性等位基因（如鐮刀型血紅素基因 HbS）未在演化中被天擇完全淘汰？在瘧疾流行地區，純合正常（HbA/HbA）易死於重症瘧疾，純合異常（HbS/HbS）易死於嚴重貧血，而雜合子（HbA/HbS）既無嚴重貧血又對瘧原蟲具高度抵抗力，適存度最高（雜合子優勢）。此「平衡天擇」使兩個等位基因在族群中長期共存並維持穩定頻率。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>W</mi><mi>Aa</mi></msub><mo>&gt;</mo><msub><mi>W</mi><mi>AA</mi></msub><mo>,</mo><msub><mi>W</mi><mi>aa</mi></msub></mrow></math>（雜合子適存度最高，平衡頻率 <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mi>q</mi><mo>^</mo></mover><mo>=</mo><mfrac><msub><mi>s</mi><mn>1</mn></msub><mrow><msub><mi>s</mi><mn>1</mn></msub><mo>+</mo><msub><mi>s</mi><mn>2</mn></msub></mrow></mfrac></mrow></math>）',
                  svgCaption: "[超綱延伸] 瘧疾流行區 HbA/HbS 雜合子優勢之適存度對比",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鐮刀型貧血雜合子優勢平衡天擇適存度柱狀圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="66" y1="202" x2="310" y2="202" stroke="#334155" stroke-width="1.8"/><line x1="66" y1="202" x2="66" y2="52" stroke="#334155" stroke-width="1.8"/><rect x="92" y="106" width="48" height="96" rx="6" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/><rect x="168" y="64" width="48" height="138" rx="6" fill="#6ee7b7" stroke="#059669" stroke-width="1.8"/><rect x="244" y="166" width="48" height="36" rx="6" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/><rect x="326" y="54" width="138" height="148" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><text x="58" y="68" text-anchor="end" font-size="10.5" fill="#334155">1.0</text><text x="58" y="136" text-anchor="end" font-size="10.5" fill="#334155">0.5</text><text x="58" y="205" text-anchor="end" font-size="10.5" fill="#334155">0.0</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 平衡天擇：雜合子優勢（瘧疾區）</text><text x="34" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">適存度</text><text x="116" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">0.70</text><text x="192" y="56" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">1.00</text><text x="268" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">0.25</text><text x="116" y="220" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e40af">HbA/HbA</text><text x="192" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">HbA/HbS</text><text x="268" y="220" text-anchor="middle" font-size="10.5" font-weight="600" fill="#b91c1c">HbS/HbS</text><text x="395" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">為何未淘汰？</text><text x="395" y="102" text-anchor="middle" font-size="10" fill="#1e40af">AA：易染重症瘧疾</text><text x="395" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">AS：抗瘧＋無重貧血</text><text x="395" y="150" text-anchor="middle" font-size="10" fill="#b91c1c">SS：重度鐮刀貧血</text><text x="395" y="182" text-anchor="middle" font-size="10" fill="#475569">兩等位基因長期共存</text><text x="240" y="244" text-anchor="middle" font-size="10.5" fill="#475569">若該區根除瘧疾，HbA/HbA 適存度轉為最高，q(HbS) 將逐代下降</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] X 染色體性連鎖隱性遺傳之哈溫平衡",
                  content:
                    "對於位於 X 染色體上的隱性性狀（如紅綠色盲、血友病），由於男性為半合子（XY，僅具一條 X），其表現型頻率即直接等於隱性等位基因頻率 q；女性（XX）則具兩條 X，發病頻率為 q²、帶因率為 2pq。因此當 q 很小時（如 q = 0.08），男性發病率（8%）遠高於女性發病率（0.64%，相差 1/q 倍）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>P</mi><mi>男患</mi></msub><mo>=</mo><mi>q</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>P</mi><mi>女患</mi></msub><mo>=</mo><msup><mi>q</mi><mn>2</mn></msup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>P</mi><mi>女帶因</mi></msub><mo>=</mo><mn>2</mn><mi>p</mi><mi>q</mi></mrow></math>',
                  svgCaption: "[超綱延伸] X 連鎖隱性性狀在男女族群中的哈溫頻率對照（q = 0.1）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="X連鎖隱性性狀男女哈溫平衡頻率對比圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="24" y="54" width="204" height="156" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/><rect x="252" y="54" width="204" height="156" rx="10" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="1.5"/><rect x="44" y="106" width="144" height="26" rx="5" fill="#93c5fd"/><rect x="188" y="106" width="20" height="26" rx="5" fill="#dc2626"/><rect x="272" y="106" width="132" height="26" rx="5" fill="#f9a8d4"/><rect x="404" y="106" width="28" height="26" rx="5" fill="#fbbf24"/><rect x="432" y="106" width="6" height="26" rx="3" fill="#dc2626"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] X 連鎖隱性性狀哈溫分布（設 q = 0.1）</text><text x="126" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">男性（XY 半合子）</text><text x="126" y="156" text-anchor="middle" font-size="10.5" fill="#1e40af">正常 XᴬY = p = 90%</text><text x="126" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">患病 XᵃY = q = 10%</text><text x="126" y="198" text-anchor="middle" font-size="10" fill="#475569">無帶因者狀態</text><text x="354" y="80" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be185d">女性（XX 二倍體）</text><text x="354" y="156" text-anchor="middle" font-size="10.5" fill="#9d174d">正常 XᴬXᴬ = p² = 81%</text><text x="354" y="178" text-anchor="middle" font-size="10.5" font-weight="600" fill="#b45309">帶因 XᴬXᵃ = 2pq = 18%</text><text x="354" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">患病 XᵃXᵃ = q² = 1%</text><text x="240" y="240" text-anchor="middle" font-size="10.5" fill="#475569">當 q = 0.1 時，男性發病率為女性的 1/q = 10 倍</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『雜合子優勢讓有害基因不下架；性連鎖隱性看男性就是 q，女性發病平方 q²。』"
            }
          },
          confusions: [
            {
              title: "基因流（Gene Flow）vs 遺傳漂變（Genetic Drift）",
              compareTable: {
                headers: ["比較項目", "基因流（遷移）", "遺傳漂變（隨機抽樣）"],
                rows: [
                  ["驅動機制", "個體或配子跨族群遷入／遷出", "小族群世代繁衍中的隨機抽樣誤差"],
                  ["對族群間差異影響", "縮小不同族群間遺傳差異（同質化）", "增大孤立族群間遺傳差異（分化）"],
                  ["對單一族群多樣性", "遷入新等位基因常增加多樣性", "易造成等位基因遺失、降低多樣性"]
                ]
              },
              trapAlert:
                "高頻陷阱：基因流會「阻礙」異域種化（把兩地族群拉回相似），而遺傳漂變與不同天擇壓力則會「加速」族群分化。"
            },
            {
              title: "同源構造（趨異演化）vs 同功構造（趨同演化）",
              compareTable: {
                headers: ["比較項目", "同源構造（Homologous）", "同功構造（Analogous）"],
                rows: [
                  ["演化起源", "源自共同祖先（構造基本架構相同）", "不同祖先獨立演化（構造來源不同）"],
                  ["功能與環境", "適應不同環境而分化出不同功能（趨異）", "適應相似環境壓力演化出相似功能（趨同）"],
                  ["經典實例", "人類手臂、鯨魚胸鰭、蝙蝠翼", "昆蟲翅膀 vs 鳥類翅膀；鯊魚與海豚流線體型"]
                ]
              },
              trapAlert:
                "高頻陷阱：親緣關係重建（系統分類學）應依據「共有衍徵（同源構造）」，絕不可拿「同功構造」當作近親證據。"
            }
          ],
          questions: [
            {
              id: "bio-b3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "某處於哈溫平衡的植物族群中，控制花色的顯性等位基因 A 頻率為 0.7，隱性等位基因 a 頻率為 0.3。則該族群中雜合子（Aa）的基因型頻率為何？",
              options: [
                { label: "A", text: "0.42" },
                { label: "B", text: "0.49" },
                { label: "C", text: "0.09" },
                { label: "D", text: "0.21" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "依哈溫平衡公式，三種基因型頻率分別為 AA = p²、Aa = 2pq、aa = q²。",
                  "代入 p = 0.7、q = 0.3，得 Aa = 2 × 0.7 × 0.3 = 0.42。"
                ],
                conceptBasis: "哈溫平衡基因型頻率公式 p² + 2pq + q² = 1。",
                optionAnalysis: {
                  A: "正確，2pq = 2 × 0.7 × 0.3 = 0.42。",
                  B: "錯誤，0.49 是 p²（純合顯性 AA）的頻率。",
                  C: "錯誤，0.09 是 q²（純合隱性 aa）的頻率。",
                  D: "錯誤，0.21 漏乘係數 2（僅算了 pq）。"
                }
              }
            },
            {
              id: "bio-b3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "19 世紀北象海豹因遭人類過度獵捕，全球數量曾驟降至僅剩約 20 隻；雖經保育恢復至數萬隻，其基因多樣性卻極度低落。此現象屬於下列何種演化機制？",
              options: [
                { label: "A", text: "基因流" },
                { label: "B", text: "瓶頸效應（遺傳漂變）" },
                { label: "C", text: "分裂性天擇" },
                { label: "D", text: "同域多倍體種化" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "原族群遭受災害或過度獵捕導致個體數驟減，僅極少數個體的等位基因得以傳給後代，稱為瓶頸效應。",
                  "瓶頸效應屬於遺傳漂變的一種，即使日後族群數量回升，已遺失的遺傳多樣性仍難以短期恢復。"
                ],
                conceptBasis: "遺傳漂變之瓶頸效應。",
                optionAnalysis: {
                  A: "錯誤，基因流是指不同族群間因遷移產生的等位基因交流。",
                  B: "正確，族群因人為捕殺驟減再恢復但遺傳多樣性大降，為典型瓶頸效應。",
                  C: "錯誤，分裂性天擇會同時保留兩端極端表現型，非族群數量驟減所致。",
                  D: "錯誤，北象海豹未發生染色體倍增與同域新種化。"
                }
              }
            },
            {
              id: "bio-b3-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "某滿足哈溫平衡的體染色體隱性遺傳疾病族群中，每 10,000 人有 1 人發病（aa）。則該族群中表現型正常但攜帶隱性等位基因的雜合子帶因者（Aa）比例最接近下列何者？",
              options: [
                { label: "A", text: "約 1 / 10,000" },
                { label: "B", text: "約 1 / 100" },
                { label: "C", text: "約 1 / 50（約 2%）" },
                { label: "D", text: "約 1 / 10（約 10%）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "發病率 q² = 1 / 10,000 = 0.0001，開根號得隱性基因頻率 q = 0.01。",
                  "顯性基因頻率 p = 1 − 0.01 = 0.99，故帶因者頻率 2pq = 2 × 0.99 × 0.01 = 0.0198 ≈ 0.02（即 1/50）。"
                ],
                conceptBasis: "由隱性表現型 q² 反推 q 與雜合子 2pq。",
                optionAnalysis: {
                  A: "錯誤，1 / 10,000 是純合隱性患者（q²）的比例。",
                  B: "錯誤，1 / 100 是隱性等位基因頻率 q，漏乘 2p。",
                  C: "正確，2pq = 2 × 0.99 × 0.01 ≈ 0.02，約每 50 人就有 1 位帶因者。",
                  D: "錯誤，高估了 5 倍，未正確對 0.0001 開平方根。"
                }
              }
            },
            {
              id: "bio-b3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "人類新生兒體重若過輕容易併發器官發育不全，過重則易造成難產，因此中等體重（約 3.0–3.5 kg）的新生兒存活率最高。此現象屬於下列哪一種天擇模式？",
              options: [
                { label: "A", text: "方向性天擇" },
                { label: "B", text: "分裂性天擇" },
                { label: "C", text: "人擇" },
                { label: "D", text: "穩定性天擇" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "穩定性天擇淘汰兩端極端表現型（過輕與過重），保留中間型（中等體重）。",
                  "長期結果使族群體重平均值維持不變，但分布變異度縮小、曲線變窄變高。"
                ],
                conceptBasis: "天擇三模式（方向性、穩定性、分裂性）辨析。",
                optionAnalysis: {
                  A: "錯誤，方向性天擇會讓平均體重單方向持續變大或變小。",
                  B: "錯誤，分裂性天擇會淘汰中間型、偏好過輕與過重兩端。",
                  C: "錯誤，新生兒存活率受自然生理極限篩選，非人類刻意育種的人擇。",
                  D: "正確，偏好中間型並壓縮極端變異是典型穩定性天擇。"
                }
              }
            },
            {
              id: "bio-b3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "馬（2n = 64）與驢（2n = 62）可交配產下健康的騾（2n = 63），但騾在減數分裂時因染色體無法正常聯會配對而幾乎無法產生可育配子。此種現象屬於何種生殖隔離？",
              options: [
                { label: "A", text: "合子後隔離中的「雜交不孕」" },
                { label: "B", text: "合子前隔離中的「機械隔離」" },
                { label: "C", text: "合子前隔離中的「配子隔離」" },
                { label: "D", text: "合子後隔離中的「雜交不活」" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "馬與驢已成功受精並發育為強健成體（騾），因此不屬於合子前隔離，也不屬於胚胎無法存活的雜交不活。",
                  "騾本身存活良好但不具生殖能力，屬於合子後隔離的「雜交不孕（Hybrid sterility）」。"
                ],
                conceptBasis: "合子前與合子後生殖隔離類型判斷。",
                optionAnalysis: {
                  A: "正確，已形成存活雜交成體但無法產生可育後代，為典型雜交不孕。",
                  B: "錯誤，機械隔離指生殖器構造不合無法交配，屬合子前隔離。",
                  C: "錯誤，配子隔離指精卵無法結合受精，屬合子前隔離。",
                  D: "錯誤，雜交不活指雜交合子或幼體在性成熟前即夭折，騾可健康存活多年。"
                }
              }
            },
            {
              id: "bio-b3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "關於植物界常見的「同域種化（Sympatric speciation）」機制，下列敘述何者正確？",
              options: [
                { label: "A", text: "必須先經過數百萬年的山脈隆起或海峽阻隔才能發生" },
                { label: "B", text: "常藉由減數分裂異常產生自體或異體多倍體，於數代內立即與親代建立生殖隔離" },
                { label: "C", text: "僅能發生於高度遷徙能力的候鳥與洄游魚類，植物不會發生" },
                { label: "D", text: "多倍體新種與原二倍體親代雜交可產生高度可育的三倍體後代" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "同域種化不需地理隔離。植物常因細胞分裂不分離產生四倍體（4n），4n 可自花授粉繁衍，但與原本 2n 親代雜交產生的三倍體（3n）因減數分裂紊亂而不孕。",
                  "因此 4n 與 2n 在同一棲地內即瞬間建立生殖隔離，形成新物種。"
                ],
                conceptBasis: "植物多倍體化與同域種化。",
                optionAnalysis: {
                  A: "錯誤，需要山脈或海峽阻隔的是異域種化而非同域種化。",
                  B: "正確，植物多倍體化是同域種化最快且最常見的機制。",
                  C: "錯誤，多倍體同域種化在被子植物中極為普遍（如小麥、棉花）。",
                  D: "錯誤，4n 與 2n 雜交所得 3n 三倍體染色體無法均分，通常不孕（正因如此才形成生殖隔離）。"
                }
              }
            },
            {
              id: "bio-b3-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 某孤立海島族群中，X 染色體隱性遺傳之紅綠色盲在男性中的發生率為 10%（q = 0.1）。若該族群處於哈溫平衡且男女比例 1:1，則該族群「女性」中紅綠色盲發病率與帶因率分別為何？",
              options: [
                { label: "A", text: "發病率 10%、帶因率 90%" },
                { label: "B", text: "發病率 5%、帶因率 10%" },
                { label: "C", text: "發病率 1%、帶因率 18%" },
                { label: "D", text: "發病率 0.1%、帶因率 9%" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "男性為半合子（XY），男性發病率直接等於隱性等位基因頻率 q = 0.1，故顯性等位基因頻率 p = 1 − 0.1 = 0.9。",
                  "女性為 XX，發病率為 q² = 0.1² = 0.01（1%），帶因率為 2pq = 2 × 0.9 × 0.1 = 0.18（18%）。"
                ],
                conceptBasis: "X 染色體性連鎖隱性性狀之哈溫平衡計算。",
                optionAnalysis: {
                  A: "錯誤，10% 與 90% 是男性患病（q）與男性正常（p）的比例。",
                  B: "錯誤，女性發病率須取平方 q² 而非除以 2。",
                  C: "正確，女性發病率 q² = 1%，帶因率 2pq = 18%。",
                  D: "錯誤，0.1² = 0.01（1%）而非 0.1%，且 2pq 漏乘 2。"
                }
              }
            },
            {
              id: "bio-b3-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 非洲部分瘧疾盛行區中，鐮刀型貧血等位基因 HbS 頻率長期維持在 10% 以上；若將相同族群遷移至完全無瘧疾的溫帶地區並歷經數十代，其 HbS 頻率變化最可能為何？",
              options: [
                { label: "A", text: "因雜合子優勢持續存在，HbS 頻率將上升至 50%" },
                { label: "B", text: "由於哈溫平衡自動啟動，HbS 頻率將永遠鎖定不變" },
                { label: "C", text: "HbS 基因會立即在第一代就完全歸零消失" },
                { label: "D", text: "因環境無瘧疾壓力，HbA/HbS 不再具適存度優勢，定向淘汰 HbS/HbS 使 HbS 頻率逐代下降" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "無瘧疾環境中，HbA/HbA 與 HbA/HbS 適存度相當（或 HbA/HbA 略高），而 HbS/HbS 仍受嚴重貧血淘汰。",
                  "失去平衡天擇支撐後，HbS 頻率會逐代緩慢下降；但因隱性基因隱藏於雜合子中，極難在單一代內歸零。"
                ],
                conceptBasis: "平衡天擇（雜合子優勢）對環境選擇壓力的依賴性。",
                optionAnalysis: {
                  A: "錯誤，離開瘧疾區後雜合子不再具有抗瘧相對優勢，HbS 不會上升。",
                  B: "錯誤，純合隱性仍受天擇淘汰，不符合「無天擇」假設，頻率不會鎖定不變。",
                  C: "錯誤，大量 HbS 隱藏在正常表現型的雜合子（2pq）中，不會在單一代歸零。",
                  D: "正確，失去瘧疾選擇壓後轉為淘汰隱性有害基因，HbS 頻率逐代下降。"
                }
              }
            }
          ]
        },
        {
          id: "b3-2-u2",
          gradeId: "b3",
          gradeLabel: "高三",
          semesterId: "b3-2",
          semesterLabel: "三下",
          bookLabel: "選修生物IV",
          track: "選修IV",
          code: "Ch5",
          title: "族群成長、群集交互作用與生態演替",
          subtitle: "J 型與 S 型羅吉斯成長、存活曲線 I/II/III、r/K 策略、競爭排斥與棲位、初級／次級演替",
          examTags: ["分科核心", "選修生物IV", "生態模型"],
          summary:
            "建立族群動態的指數與羅吉斯微分模型、存活曲線與 r/K 生活史策略、種間交互作用與高斯競爭排斥原理，以及群集由先驅種邁向顛峰群集的初級與次級生態演替。",
          lessons: {
            basic: {
              focus: "辨識 J 型指數成長與 S 型羅吉斯成長差異，以及三類存活曲線與 r/K 生活史策略",
              keyPoints: [
                {
                  heading: "J 型指數成長 vs S 型羅吉斯（Logistic）成長",
                  content:
                    "當資源無限且無天敵限制時，族群呈「J 型指數成長」（dN/dt = rN）。但在真實自然界中，食物、空間與疾病等「環境阻力」會設定環境負荷量（K），使族群呈現「S 型羅吉斯成長」。其瞬時成長速率在 N = K/2（負荷量一半）時達到最大值（最大永續漁獲量 MSY 的理論依據）；當 N 逼近 K 時，環境阻力增大，淨成長速率趨近於 0。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mrow><mi>d</mi><mi>N</mi></mrow><mrow><mi>d</mi><mi>t</mi></mrow></mfrac><mo>=</mo><mi>r</mi><mi>N</mi><mfenced><mfrac><mrow><mi>K</mi><mo>-</mo><mi>N</mi></mrow><mi>K</mi></mfrac></mfenced></mrow></math>（在 <math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>=</mo><mfrac><mi>K</mi><mn>2</mn></mfrac></mrow></math> 時成長速率最快）',
                  svgCaption: "J 型指數成長與 S 型羅吉斯成長曲線（標示環境負荷量 K 與 K/2 轉折點）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="J型指數成長與S型羅吉斯成長曲線對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="58" y1="212" x2="318" y2="212" stroke="#334155" stroke-width="1.8"/><line x1="58" y1="212" x2="58" y2="48" stroke="#334155" stroke-width="1.8"/><line x1="58" y1="78" x2="314" y2="78" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5,3"/><line x1="58" y1="145" x2="188" y2="145" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,3"/><path d="M 60 208 Q 146 204 196 52" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="6,3"/><path d="M 60 208 C 120 206, 152 184, 188 145 C 224 106, 254 82, 312 80" fill="none" stroke="#059669" stroke-width="2.8"/><circle cx="188" cy="145" r="5" fill="#059669" stroke="#ffffff" stroke-width="1.5"/><rect x="330" y="54" width="134" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><text x="50" y="82" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">K</text><text x="50" y="149" text-anchor="end" font-size="10.5" font-weight="600" fill="#059669">K/2</text><text x="50" y="215" text-anchor="end" font-size="10.5" fill="#334155">0</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">J 型指數成長 vs S 型羅吉斯成長</text><text x="30" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">族群N</text><text x="188" y="236" text-anchor="middle" font-size="11" fill="#475569">時間 t</text><text x="150" y="68" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">J 型（無限資源）</text><text x="266" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">S 型（受限於 K）</text><text x="397" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">羅吉斯要點</text><text x="397" y="102" text-anchor="middle" font-size="10" fill="#b91c1c">K：環境負荷量</text><text x="397" y="124" text-anchor="middle" font-size="10" fill="#047857">N = K/2 時：</text><text x="397" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">dN/dt 達最大值</text><text x="397" y="168" text-anchor="middle" font-size="10" fill="#334155">永續捕撈建議維持</text><text x="397" y="188" text-anchor="middle" font-size="10" fill="#1d4ed8">族群量於 K/2 附近</text></g></svg>'
                },
                {
                  heading: "三類存活曲線（Type I / II / III）與 r/K 選擇策略",
                  content:
                    "以對數刻度繪製存活個體數對相對年齡的曲線可分為三型：①第 I 型（凸型）：幼年存活率高、老年才大量死亡，多為產子少且親代撫育佳的 K 策略物種（如人類、大象）；②第 II 型（直線型）：各年齡層死亡率恆定（如松鼠、部分鳥類、水螅）；③第 III 型（凹型）：幼年死亡率極高，一旦度過幼期則存活率高，多為產卵極多、無親代撫育的 r 策略物種（如牡蠣、海龜、多數魚類與昆蟲）。",
                  formula: "I 型（凸，K 策略，高撫育）｜ II 型（直，恆定死亡率）｜ III 型（凹，r 策略，多產少撫育）",
                  svgCaption: "第 I、II、III 型存活曲線（縱軸對數尺度）與代表生物",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="第一第二第三型存活曲線對數圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="60" y1="210" x2="316" y2="210" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="210" x2="60" y2="48" stroke="#334155" stroke-width="1.8"/><path d="M 60 58 C 166 60, 246 72, 306 208" fill="none" stroke="#2563eb" stroke-width="2.8"/><line x1="60" y1="58" x2="306" y2="208" stroke="#059669" stroke-width="2.6"/><path d="M 60 58 C 72 162, 118 196, 306 208" fill="none" stroke="#dc2626" stroke-width="2.8"/><rect x="330" y="54" width="134" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><text x="52" y="62" text-anchor="end" font-size="10" fill="#334155">1000</text><text x="52" y="136" text-anchor="end" font-size="10" fill="#334155">100</text><text x="52" y="212" text-anchor="end" font-size="10" fill="#334155">1</text><text x="60" y="226" text-anchor="middle" font-size="10" fill="#334155">0%</text><text x="184" y="226" text-anchor="middle" font-size="10" fill="#334155">50%</text><text x="306" y="226" text-anchor="middle" font-size="10" fill="#334155">100%</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">三類存活曲線（縱軸：存活數對數）</text><text x="28" y="108" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">存活數</text><text x="184" y="244" text-anchor="middle" font-size="11" fill="#475569">相對壽命百分比</text><text x="236" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">I 型（凸）</text><text x="186" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">II 型（直）</text><text x="128" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">III 型（凹）</text><text x="397" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">I 型：人類、象</text><text x="397" y="96" text-anchor="middle" font-size="10" fill="#334155">K策略、低產高撫育</text><text x="397" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">II 型：鳥、松鼠</text><text x="397" y="142" text-anchor="middle" font-size="10" fill="#334155">各齡死亡率約恆定</text><text x="397" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">III 型：牡蠣、魚</text><text x="397" y="188" text-anchor="middle" font-size="10" fill="#334155">r策略、幼期高死亡</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『羅吉斯最快看 K/2；I 凸人象撫育好，II 直鳥鼠死亡均，III 凹牡蠣幼期死得多。』"
            },
            standard: {
              focus: "掌握競爭排斥原理與資源分配（基本棲位 vs 實現棲位），以及初級演替與次級演替的進程",
              keyPoints: [
                {
                  heading: "高斯競爭排斥原理、資源分配與基本／實現棲位",
                  content:
                    "高斯（Gause）以兩種草履蟲實驗提出「競爭排斥原理」：兩個生態棲位完全重疊的物種無法在同一有限資源環境中長期共存，競爭弱勢者終將被淘汰。物種若要共存，可透過「資源分配（Resource partitioning）」分化棲位（如不同樹層取食），使「基本棲位（無競爭時的潛在範圍）」縮小為「實現棲位（實際占據範圍）」，甚至演化出「性狀置換」。",
                  formula: "棲位完全重疊 → 競爭排斥（一方滅絕）；棲位分化（資源分配）→ 實現棲位縮小 → 穩定共存",
                  svgCaption: "基本棲位與種間競爭壓縮後之實現棲位（潮間帶藤壺經典實驗）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="潮間帶藤壺基本棲位與實現棲位競爭排斥圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="24" y="52" width="198" height="164" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/><rect x="258" y="52" width="198" height="164" rx="10" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="1.5"/><rect x="52" y="88" width="52" height="114" rx="6" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/><rect x="134" y="138" width="52" height="64" rx="6" fill="#fdba74" stroke="#ea580c" stroke-width="1.5"/><rect x="286" y="88" width="52" height="44" rx="6" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/><rect x="368" y="138" width="52" height="64" rx="6" fill="#fdba74" stroke="#ea580c" stroke-width="1.5"/><line x1="26" y1="135" x2="220" y2="135" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/><line x1="260" y1="135" x2="454" y2="135" stroke="#64748b" stroke-width="1" stroke-dasharray="4,3"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">基本棲位 vs 實現棲位（潮間帶藤壺實驗）</text><text x="123" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">單獨生存（基本棲位）</text><text x="78" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">小藤壺</text><text x="160" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">大藤壺</text><text x="357" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">兩者共存（實現棲位）</text><text x="312" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">小藤壺</text><text x="394" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">大藤壺</text><text x="312" y="168" text-anchor="middle" font-size="9.5" fill="#b91c1c">低潮帶被排擠</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">小藤壺高潮耐乾、低潮輸競爭；大藤壺高潮不耐乾、低潮勝競爭</text></g></svg>'
                },
                {
                  heading: "生態演替：初級演替 vs 次級演替與顛峰群集",
                  content:
                    "群集組成隨時間發生方向性更迭的過程稱為生態演替。①初級演替：始於完全無土壤與生物痕跡的裸地（如火山熔岩、冰川退縮裸岩），由地衣與苔蘚等「先驅種」風化岩石累積土壤，依序歷經草本 → 灌木 → 陽性樹林 → 陰性耐蔭樹林（顛峰群集），歷時數百年以上；②次級演替：發生於原有群集遭干擾破壞（火災、棄耕農地）但「保留土壤與種子庫」的區域，演替速率遠快於初級演替。",
                  formula: "初級演替（裸岩無土，慢）：地衣苔蘚 → 草本 → 灌木 → 森林；次級演替（有土有種子，快）",
                  svgCaption: "初級演替由裸岩先驅種至顛峰群集之物種多樣性與土壤厚度變化",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生態演替由裸岩先驅種至顛峰群集進程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-2-u2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#475569"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><path d="M 24 206 L 456 206 L 456 176 L 24 200 Z" fill="#a8a29e" opacity="0.55"/><rect x="34" y="186" width="54" height="14" rx="4" fill="#94a3b8"/><path d="M 118 194 L 124 166 L 130 194 M 136 194 L 144 160 L 152 194" fill="none" stroke="#65a30d" stroke-width="2.4"/><circle cx="222" cy="162" r="24" fill="#86efac" stroke="#16a34a" stroke-width="1.6"/><rect x="218" y="176" width="8" height="16" fill="#78350f"/><polygon points="312,96 286,166 338,166" fill="#22c55e" stroke="#15803d" stroke-width="1.6"/><rect x="307" y="166" width="10" height="22" fill="#78350f"/><circle cx="408" cy="112" r="36" fill="#15803d" stroke="#14532d" stroke-width="1.8"/><rect x="401" y="146" width="14" height="36" fill="#78350f"/><line x1="36" y1="224" x2="444" y2="224" stroke="#475569" stroke-width="2" marker-end="url(#bio-b3-2-u2-arr1)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">初級演替進程（土壤厚度與多樣性遞增）</text><text x="61" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">裸岩／地衣</text><text x="136" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#4d7c0f">草本階段</text><text x="222" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">灌木階段</text><text x="312" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">陽性喬木</text><text x="408" y="66" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">陰性顛峰群集</text><text x="240" y="244" text-anchor="middle" font-size="10.5" fill="#475569">時間推移 → 土壤增厚、微氣候穩定、食物網複雜度提高</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『棲位全疊必排斥，資源分配保共存；初級無土從頭來，次級有土恢復快。』"
            },
            advanced: {
              focus: "定量掌握捉放法（林肯指數）假設偏差分析與中度干擾假說（IDH）[超綱延伸]",
              keyPoints: [
                {
                  heading: "[超綱延伸] 捉放法（林肯指數）與估計值偏差判斷",
                  content:
                    "估算活動力強的動物族群量常用捉放法：先捕捉並標記 M 隻後釋放，待充分混勻後再捕捉 C 隻，若其中有 R 隻具標記，則估算族群總數 N = (M × C) / R。實務考題常考「違反假設時的偏差方向」：若標記脫落、標記使動物更易被天敵捕食、或標記動物學乖避開陷阱（R 偏小），則算出的 N 會「高估」；若陷阱放誘餌使標記個體重複受吸引（R 偏大），則算出的 N 會「低估」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>=</mo><mfrac><mrow><mi>M</mi><mo>×</mo><mi>C</mi></mrow><mi>R</mi></mfrac></mrow></math>（R 偏小 → N 高估；R 偏大 → N 低估）',
                  svgCaption: "[超綱延伸] 捉放法林肯指數模型與 R 值偏差對 N 估算之影響",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="捉放法林肯指數與偏差分析圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="20" y="52" width="210" height="164" rx="10" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.5"/><rect x="250" y="52" width="210" height="164" rx="10" fill="#fff7ed" stroke="#fdba74" stroke-width="1.5"/><circle cx="72" cy="118" r="14" fill="#dc2626"/><circle cx="114" cy="118" r="14" fill="#dc2626"/><circle cx="156" cy="118" r="14" fill="#94a3b8"/><circle cx="196" cy="118" r="14" fill="#94a3b8"/><circle cx="72" cy="162" r="14" fill="#94a3b8"/><circle cx="114" cy="162" r="14" fill="#dc2626"/><circle cx="156" cy="162" r="14" fill="#94a3b8"/><circle cx="196" cy="162" r="14" fill="#94a3b8"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 捉放法 N = (M × C) / R 偏差分析</text><text x="125" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">比例假設：M / N = R / C</text><text x="125" y="202" text-anchor="middle" font-size="10" fill="#334155">紅點：有標記個體；灰點：未標記</text><text x="355" y="76" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">分母 R 變化與誤差</text><text x="355" y="106" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">高估 N（R 偏小）：</text><text x="355" y="126" text-anchor="middle" font-size="10" fill="#334155">標記脫落、易被捕食、避開陷阱</text><text x="355" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">低估 N（R 偏大）：</text><text x="355" y="178" text-anchor="middle" font-size="10" fill="#334155">受誘餌吸引重複入網、未混勻</text><text x="240" y="242" text-anchor="middle" font-size="10.5" fill="#475569">前提：調查期間無明顯出生、死亡、遷入與遷出</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 中度干擾假說（Intermediate Disturbance Hypothesis）",
                  content:
                    "中度干擾假說指出，群集的物種多樣性通常在「中等強度或中等頻率」的干擾下達到最高。若干擾過於劇烈或頻繁，僅少數耐受性極強的先驅物種（r 策略）能存活；若長期完全無干擾，少數競爭力最強的優勢物種（K 策略）會藉由競爭排斥淘汰其他物種；唯有中度干擾能同時為先驅種與演替後期物種創造鑲嵌棲地而維持最高多樣性。",
                  formula: "極低干擾 → 優勢種壟斷（多樣性低）；中度干擾 → 鑲嵌共存（多樣性最高）；極高干擾 → 僅剩先驅種",
                  svgCaption: "[超綱延伸] 中度干擾假說：物種多樣性隨干擾強度呈現單峰曲線",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中度干擾假說物種多樣性單峰曲線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="60" y1="208" x2="438" y2="208" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="208" x2="60" y2="48" stroke="#334155" stroke-width="1.8"/><line x1="248" y1="68" x2="248" y2="208" stroke="#059669" stroke-width="1.3" stroke-dasharray="4,3"/><path d="M 70 186 Q 160 156 248 68 Q 336 156 428 192" fill="none" stroke="#059669" stroke-width="3"/><circle cx="248" cy="68" r="5" fill="#059669" stroke="#ffffff" stroke-width="1.5"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 中度干擾假說（IDH）</text><text x="32" y="108" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">多樣性</text><text x="116" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">低干擾</text><text x="116" y="160" text-anchor="middle" font-size="10" fill="#334155">優勢種競爭排斥</text><text x="248" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">中度干擾：多樣性最高</text><text x="380" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">高干擾</text><text x="380" y="160" text-anchor="middle" font-size="10" fill="#334155">僅耐逆先驅種存活</text><text x="248" y="236" text-anchor="middle" font-size="11" fill="#475569">干擾強度／頻率（低 ────▶ 高）</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『捉放分母 R 變小、總數 N 就被高估；中度干擾打破壟斷，多樣性衝上單峰頂點。』"
            }
          },
          confusions: [
            {
              title: "密度相依因子 vs 密度無關因子",
              compareTable: {
                headers: ["比較項目", "密度相依因子（生物因子為主）", "密度無關因子（非生物因子為主）"],
                rows: [
                  ["死亡率與密度關係", "族群密度愈高，死亡率愈高（或出生率愈低）", "不論族群密度高低，造成相似比例傷亡"],
                  ["代表實例", "食物競爭、傳染病、捕食、寄生、領域爭奪", "颱風、寒流、乾旱、火山爆發、森林大火"],
                  ["對族群調節角色", "具負回饋效應，維持族群量在 K 附近", "造成族群量劇烈震盪，無負回饋穩定能力"]
                ]
              },
              trapAlert:
                "高頻陷阱：寄生與傳染病屬於「密度相依」因子（高密度更易傳播）；極端氣候與天災屬於「密度無關」因子。"
            },
            {
              title: "片利共生（+, 0）vs 互利共生（+, +）vs 寄生（+, −）",
              compareTable: {
                headers: ["交互作用", "物種 A / B 獲益", "經典生態實例"],
                rows: [
                  ["互利共生", "(+, +) 雙方皆獲益", "根瘤菌與豆科植物、地衣（藻類＋真菌）、蜜蜂與花"],
                  ["片利共生", "(+, 0) 一方獲益、一方無明顯影響", "附生蘭花與喬木、鮣魚吸附鯊魚"],
                  ["寄生", "(+, −) 寄生者獲益、宿主受損但通常不立即死亡", "菟絲子與寄主植物、蛔蟲與哺乳類"]
                ]
              },
              trapAlert:
                "高頻陷阱：附生植物（如山蘇、蘭花）僅利用喬木枝幹獲得較佳光照而不吸取樹液，屬於「片利共生」而非寄生。"
            }
          ],
          questions: [
            {
              id: "bio-b3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "某湖泊魚類族群符合 S 型羅吉斯成長模型，環境負荷量 K = 2000 隻。若漁業管理目標為維持「最大永續漁獲量（MSY）」，應將該族群維持在約多少隻時瞬時成長速率（dN/dt）最快？",
              options: [
                { label: "A", text: "200 隻" },
                { label: "B", text: "1000 隻" },
                { label: "C", text: "2000 隻" },
                { label: "D", text: "2500 隻" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "羅吉斯成長方程式 dN/dt = rN(1 − N/K) 為 N 的開口向下拋物線，頂點位於 N = K/2。",
                  "代入 K = 2000，得 N = 2000 / 2 = 1000 隻時瞬時成長速率達最大值。"
                ],
                conceptBasis: "羅吉斯成長曲線轉折點（K/2）與最大永續漁獲量。",
                optionAnalysis: {
                  A: "錯誤，200 隻過低，雖然個體平均成長率高，但母體基數太小導致總增量不大。",
                  B: "正確，N = K/2 = 1000 隻時 dN/dt 達到最大峰值。",
                  C: "錯誤，N = K = 2000 隻時環境阻力達極限，淨成長速率 dN/dt = 0。",
                  D: "錯誤，超過環境負荷量 K 時 dN/dt 為負值，族群將縮減。"
                }
              }
            },
            {
              id: "bio-b3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "海龜每次產卵數百顆但不提供親代撫育，剛孵化的幼龜絕大多數在爬向大海或幼年期即遭天敵捕食，僅極少數能存活至成體。海龜的存活曲線與生活史策略最接近下列何者？",
              options: [
                { label: "A", text: "第 I 型存活曲線，偏向 K 策略" },
                { label: "B", text: "第 II 型存活曲線，死亡率各齡恆定" },
                { label: "C", text: "第 III 型存活曲線，幼期死亡率極高" },
                { label: "D", text: "直線上升曲線，壽命無限長" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "第 III 型（凹型）存活曲線特徵為大量產子、極少或無親代撫育、幼期死亡率極高，度過幼期後存活率大幅提升。",
                  "海龜、牡蠣與多數海洋硬骨魚類皆屬典型第 III 型存活曲線。"
                ],
                conceptBasis: "三類存活曲線（I / II / III）特徵與實例。",
                optionAnalysis: {
                  A: "錯誤，第 I 型特徵為低產子數、高親代撫育與幼期高存活率（如人類、大象）。",
                  B: "錯誤，第 II 型為各年齡層死亡率恆定，不會集中在幼期暴跌。",
                  C: "正確，高產卵、低撫育、幼期極高死亡率符合第 III 型（凹型）曲線。",
                  D: "錯誤，存活曲線隨年齡增長只會遞減或持平，不可能上升。"
                }
              }
            },
            {
              id: "bio-b3-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "生態學家康奈爾（Connell）研究蘇格蘭岩岸潮間帶兩種藤壺發現：單獨存在時小藤壺可分布於高潮帶至低潮帶，但與大藤壺共存時小藤壺僅見於高潮帶。下列推論何者正確？",
              options: [
                { label: "A", text: "小藤壺因與大藤壺種間競爭，其低潮帶棲地遭排擠，使實現棲位小於基本棲位" },
                { label: "B", text: "小藤壺與大藤壺為互利共生關係，故共同瓜分高潮帶" },
                { label: "C", text: "大藤壺耐乾燥能力優於小藤壺，因此將小藤壺趕至低潮帶" },
                { label: "D", text: "此實驗證明任何兩物種皆無法在同一潮間帶共存" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "移除大藤壺後小藤壺可擴展至低潮帶，證明小藤壺的基本棲位涵蓋高～低潮帶。",
                  "共存時大藤壺在低潮帶競爭空間勝出，將小藤壺壓縮至高潮帶（實現棲位小於基本棲位）。"
                ],
                conceptBasis: "基本棲位、實現棲位與競爭排斥。",
                optionAnalysis: {
                  A: "正確，種間競爭使小藤壺的實現棲位縮減為僅剩高潮帶。",
                  B: "錯誤，移除大藤壺對小藤壺有利，證明兩者為種間競爭而非互利共生。",
                  C: "錯誤，是小藤壺較耐乾燥（受非生物因子限制較小），大藤壺無法忍受高潮帶乾旱。",
                  D: "錯誤，兩者透過資源分配（高、低潮帶垂直分化）成功共存於同一潮間帶。"
                }
              }
            },
            {
              id: "bio-b3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "比較「初級演替」與「次級演替」的生態特徵，下列敘述何者正確？",
              options: [
                { label: "A", text: "森林大火後的燒毀林地因缺乏原有生物，屬於初級演替" },
                { label: "B", text: "初級演替起始環境已具肥沃表土，故到達顛峰群集所需時間較短" },
                { label: "C", text: "次級演替的先驅物種必為地衣，且不可能出現草本植物" },
                { label: "D", text: "次級演替因保留原有土壤與地下種子庫，恢復至森林群集的速度通常遠快於初級演替" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "區分初級與次級演替的核心標準是「起始環境是否保有土壤與生物殘留（種子、根系）」。",
                  "森林大火與棄耕農地均保留土壤與種子庫，屬次級演替，速率遠快於從無土裸岩開始的初級演替。"
                ],
                conceptBasis: "初級演替與次級演替定義與速度差異。",
                optionAnalysis: {
                  A: "錯誤，森林大火後土壤與種子庫仍在，屬於次級演替。",
                  B: "錯誤，初級演替始於無土壤的裸岩或新火山島，需漫長成土過程故速度極慢。",
                  C: "錯誤，地衣是初級演替裸岩先驅種；次級演替通常直接由一年生草本植物起步。",
                  D: "正確，保留土壤與種子庫省去漫長風化成土時間，故次級演替快得多。"
                }
              }
            },
            {
              id: "bio-b3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "下列哪一項環境因素屬於調節族群數量的「密度無關因子（Density-independent factor）」？",
              options: [
                { label: "A", text: "突如其來的強烈寒流與暴風雪造成昆蟲族群大量凍死" },
                { label: "B", text: "高密度鼠群中快速蔓延的病毒性傳染病" },
                { label: "C", text: "有限草原面積上草食動物對牧草的種內競爭" },
                { label: "D", text: "捕食者因獵物密度上升而增加對該獵物的捕食率" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "密度無關因子多為非生物的極端氣候或自然災害，其致死比例與族群密度無關。",
                  "傳染病、資源競爭與捕食效應皆隨族群密度升高而加劇，屬密度相依因子。"
                ],
                conceptBasis: "族群調節之密度相依與密度無關因子。",
                optionAnalysis: {
                  A: "正確，強烈寒流與暴風雪為非生物氣候災害，屬密度無關因子。",
                  B: "錯誤，族群愈擁擠傳染病傳播率愈高，屬密度相依因子。",
                  C: "錯誤，資源競爭隨密度增加而加劇，屬密度相依因子。",
                  D: "錯誤，捕食強度隨獵物密度提高而增加，屬密度相依因子。"
                }
              }
            },
            {
              id: "bio-b3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "台灣低海拔森林中常見的台灣山蘇花附生於大樹樹幹高處以爭取陽光，其根部並不侵入大樹維管束，亦不奪取大樹養分。山蘇花與大樹之間的種間關係屬於下列何者？",
              options: [
                { label: "A", text: "寄生（+, −）" },
                { label: "B", text: "片利共生（+, 0）" },
                { label: "C", text: "互利共生（+, +）" },
                { label: "D", text: "種間競爭（−, −）" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "山蘇花（附生蕨類）藉由攀附大樹獲得較高處光照與空氣水分（獲益 +）。",
                  "大樹本身未受寄生吸取養分，亦未獲得明顯回報（無明顯影響 0），屬於片利共生。"
                ],
                conceptBasis: "群集種間交互作用分類。",
                optionAnalysis: {
                  A: "錯誤，寄生植物（如菟絲子、桑寄生）會長出吸器侵入寄主維管束奪取養分。",
                  B: "正確，山蘇花受益而大樹無明顯利害，為典型片利共生。",
                  C: "錯誤，山蘇花未對大樹提供固氮或保護等顯著互惠利益。",
                  D: "錯誤，兩者未直接爭奪同一有限土壤資源而雙雙受損。"
                }
              }
            },
            {
              id: "bio-b3-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 研究員以捉放法估算山區野兔族群量：初次捕捉 60 隻標記後釋放，一週後再捕捉 80 隻，其中 12 隻帶有標記。若事後發現所貼標記極容易脫落，則此次計算出的估計值與真實族群數相比應為何？",
              options: [
                { label: "A", text: "計算值為 400 隻，且較真實族群數「低估」" },
                { label: "B", text: "計算值為 960 隻，且與真實族群數完全相等" },
                { label: "C", text: "計算值為 400 隻，且較真實族群數「高估」" },
                { label: "D", text: "計算值為 9 隻，且較真實族群數「低估」" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "代入林肯指數公式 N = (M × C) / R = (60 × 80) / 12 = 400 隻。",
                  "若標記容易脫落，第二次捕捉時原應有標記的野兔會被誤判為未標記，導致分母 R 偏小，因此算出的 N 會比真實族群量「高估」。"
                ],
                conceptBasis: "捉放法林肯指數計算與假設違反之誤差方向。",
                optionAnalysis: {
                  A: "錯誤，計算值雖為 400 隻，但標記脫落會使 R 偏小而導致高估而非低估。",
                  B: "錯誤，60 × 80 / 12 = 400 而非 960，且標記脫落會造成系統性偏差。",
                  C: "正確，N = 400 隻，標記脫落使分母 R 偏小進而高估真實數量。",
                  D: "錯誤，公式分子分母代錯（算成 12×60/80）。"
                }
              }
            },
            {
              id: "bio-b3-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 依據「中度干擾假說（Intermediate Disturbance Hypothesis）」，下列關於生態系干擾頻率與群集物種多樣性的敘述，何者正確？",
              options: [
                { label: "A", text: "完全杜絕一切自然干擾（如絕對零林火）必能使森林物種多樣性達到最高" },
                { label: "B", text: "極高強度的頻繁干擾可讓 K 策略競爭優勢種大量繁衍而提升多樣性" },
                { label: "C", text: "干擾強度與物種多樣性之間呈現完全無關的隨機水平線" },
                { label: "D", text: "中等頻率或強度的干擾能抑制少數優勢種的競爭排斥，同時保留先驅種與後期種而維持最高物種多樣性" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "低干擾環境下，少數強勢 K 策略物種會壟斷資源並透過競爭排斥降低多樣性。",
                  "高干擾環境下僅極少數耐受先驅種存活；中度干擾則創造出不同演替階段共存的鑲嵌棲地，使物種多樣性達單峰最大值。"
                ],
                conceptBasis: "中度干擾假說（IDH）與群集多樣性維持機制。",
                optionAnalysis: {
                  A: "錯誤，長期零干擾反而讓少數強勢種壟斷資源，導致多樣性下降。",
                  B: "錯誤，極高強度干擾下只有生長快、擴散強的 r 策略先驅種能存活，K 策略種會被清除。",
                  C: "錯誤，中度干擾假說預測物種多樣性對干擾強度呈明顯單峰曲線。",
                  D: "正確，中度干擾兼顧打破優勢種壟斷與容許後期種建立，故多樣性最高。"
                }
              }
            }
          ]
        },
        {
          id: "b3-2-u3",
          gradeId: "b3",
          gradeLabel: "高三",
          semesterId: "b3-2",
          semesterLabel: "三下",
          bookLabel: "選修生物IV",
          track: "選修IV",
          code: "Ch6",
          title: "生態系能量流、元素循環與生物多樣性永續",
          subtitle: "林德曼 10% 定律、能量塔與生物放大、碳氮磷循環、島嶼生物地理學平衡模型",
          examTags: ["分科核心", "選修生物IV", "永續素養"],
          summary:
            "統整生態系單向能量流動（林德曼 10% 定律、GPP/NPP）與物質循環（碳、氮、磷循環）的本質差異，解析持久性汙染物的生物放大作用，以及生物多樣性保育與島嶼生物地理學平衡模型。",
          lessons: {
            basic: {
              focus: "區分能量單向流動（林德曼 10% 定律）與物質循環，並掌握淨初級生產量 NPP = GPP − R",
              keyPoints: [
                {
                  heading: "生態系能量流：林德曼 10% 定律與生態金字塔",
                  content:
                    "生態系中「能量為單向流動、逐級遞減且不可循環」，「物質則可反覆循環利用」。生產者透過光合作用固定的總能量稱「總初級生產量（GPP）」，扣除自身呼吸消耗（R）後剩餘可供下一階層利用的稱「淨初級生產量（NPP = GPP − R）」。依林德曼十分之一定律，上一營養階層約僅 10% 的能量能轉移至下一營養階層，其餘約 90% 以呼吸熱能散失或進入分解者，因此食物鏈通常不超過 4–5 階，且「能量塔永遠為正立」。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>NPP</mi><mo>=</mo><mi>GPP</mi><mo>-</mo><mi>R</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>E</mi><mi>n</mi></msub><mo>=</mo><msub><mi>E</mi><mn>1</mn></msub><mo>×</mo><msup><mrow><mo>(</mo><mn>0.1</mn><mo>)</mo></mrow><mrow><mi>n</mi><mo>-</mo><mn>1</mn></mrow></msup></mrow></math>',
                  svgCaption: "四階營養階層能量金字塔（林德曼 10% 遞減與 90% 呼吸熱能散失）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生態系四階能量金字塔與林德曼百分之十定律圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-2-u3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="44" y="176" width="260" height="36" rx="6" fill="#86efac" stroke="#16a34a" stroke-width="1.6"/><rect x="78" y="134" width="192" height="36" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/><rect x="112" y="92" width="124" height="36" rx="6" fill="#fdba74" stroke="#ea580c" stroke-width="1.6"/><rect x="142" y="50" width="64" height="36" rx="6" fill="#fca5a5" stroke="#dc2626" stroke-width="1.6"/><line x1="308" y1="194" x2="366" y2="194" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-2-u3-arr1)"/><line x1="274" y1="152" x2="366" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-2-u3-arr1)"/><line x1="240" y1="110" x2="366" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-2-u3-arr1)"/><line x1="210" y1="68" x2="366" y2="68" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b3-2-u3-arr1)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">能量金字塔與林德曼 10% 能量傳遞</text><text x="174" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">生產者：10,000 kcal</text><text x="174" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">初級消費者：1,000 kcal</text><text x="174" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">次級：100 kcal</text><text x="174" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">三級：10</text><text x="414" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">約 90% 散失</text><text x="414" y="154" text-anchor="middle" font-size="10" fill="#475569">呼吸熱能＋未攝食</text><text x="240" y="238" text-anchor="middle" font-size="10.5" fill="#475569">能量塔永遠正立；數量塔（大樹→昆蟲）與海洋生物量塔則可能倒立</text></g></svg>'
                },
                {
                  heading: "生物放大作用（Biomagnification）與持久性汙染物",
                  content:
                    "重金屬（如甲基汞）與脂溶性持久性有機汙染物（如 DDT、多氯聯苯 PCB）難以被生物代謝分解或排出體外，易累積於脂肪組織（生物累積）。隨著食物鏈由低營養階層往高營養階層傳遞，由於能量逐級遞減、高階掠食者須攝食大量低階獵物，導致汙染物在體內的「濃度」呈現倒金字塔式倍數暴增，稱為生物放大作用，使頂級掠食者（如猛禽、大型鮪魚、人類）受害最深。",
                  formula: "能量流動：正金字塔（逐級遞減 10%）；脂溶性難分解毒素：倒金字塔（逐級倍增放大）",
                  svgCaption: "能量遞減（正立）vs DDT／甲基汞生物放大濃度暴增（倒立）對比",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="能量正金字塔與生物放大倒金字塔對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><polygon points="124,56 44,206 204,206" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.8"/><polygon points="274,56 434,56 354,206" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/><line x1="70" y1="156" x2="178" y2="156" stroke="#15803d" stroke-width="1.2"/><line x1="97" y1="106" x2="151" y2="106" stroke="#15803d" stroke-width="1.2"/><line x1="300" y1="106" x2="408" y2="106" stroke="#b91c1c" stroke-width="1.2"/><line x1="327" y1="156" x2="381" y2="156" stroke="#b91c1c" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">能量遞減 vs 生物放大作用（倒金字塔）</text><text x="124" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803d">能量流（逐級÷10）</text><text x="124" y="186" text-anchor="middle" font-size="10.5" fill="#14532d">浮游藻類 100%</text><text x="124" y="136" text-anchor="middle" font-size="10" fill="#14532d">小魚 10%</text><text x="124" y="92" text-anchor="middle" font-size="10" fill="#14532d">大魚 1%</text><text x="354" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">毒素濃度（逐級放大）</text><text x="354" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">魚鷹 25 ppm</text><text x="354" y="136" text-anchor="middle" font-size="10" fill="#991b1b">大魚 2 ppm</text><text x="354" y="182" text-anchor="middle" font-size="10" fill="#991b1b">藻類 0.04 ppm</text><text x="240" y="238" text-anchor="middle" font-size="10.5" fill="#475569">DDT 干擾鳥類鈣質代謝導致蛋殼變薄破裂，頂級猛禽首當其衝</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『能量單向不回頭，十傳九散正立塔；脂溶毒素排不掉，愈高階層濃度愈爆表。』"
            },
            standard: {
              focus: "精熟氮循環四大微生物步驟與碳／磷循環差異，以及生物多樣性三層次與棲地破碎化危機",
              keyPoints: [
                {
                  heading: "氮循環四大核心微生物步驟與碳、磷循環特色",
                  content:
                    "大氣中 N₂ 占 78% 但動植物無法直接使用，須依賴微生物推動氮循環：①固氮作用（根瘤菌、藍綠菌將 N₂ → NH₃/NH₄⁺）；②氨化作用（分解者將有機氮 → NH₄⁺）；③硝化作用（好氧亞硝化菌與硝化菌將 NH₄⁺ → NO₂⁻ → NO₃⁻，供植物根吸收）；④脫氮作用（厭氧脫氮菌將 NO₃⁻ 還原為 N₂ 返還大氣）。碳循環以大氣 CO₂ 與海洋／化石燃料為主要儲庫；磷循環則「無明顯氣態階段」，主要經岩石風化與沉積循環，過量氮磷流入水體會引發優養化。",
                  formula: "固氮(N₂→NH₄⁺) → 硝化(NH₄⁺→NO₂⁻→NO₃⁻，好氧) → 植物同化；脫氮(NO₃⁻→N₂，厭氧)",
                  svgCaption: "氮循環四大微生物反應（固氮、氨化、硝化、脫氮）路徑圖",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氮循環固氮氨化硝化與脫氮四大微生物步驟圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-2-u3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#2563eb"/></marker><marker id="bio-b3-2-u3-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#059669"/></marker><marker id="bio-b3-2-u3-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#dc2626"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="176" y="42" width="128" height="36" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="30" y="168" width="114" height="42" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="184" y="168" width="114" height="42" rx="9" fill="#dcfce7" stroke="#059669" stroke-width="1.6"/><rect x="338" y="168" width="114" height="42" rx="9" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/><path d="M 176 62 L 86 62 L 86 164" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#bio-b3-2-u3-arr2)"/><line x1="144" y1="189" x2="180" y2="189" stroke="#059669" stroke-width="2.2" marker-end="url(#bio-b3-2-u3-arr3)"/><line x1="298" y1="189" x2="334" y2="189" stroke="#059669" stroke-width="2.2" marker-end="url(#bio-b3-2-u3-arr3)"/><path d="M 395 168 L 395 62 L 308 62" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#bio-b3-2-u3-arr4)"/><path d="M 338 116 L 144 116 L 144 164" fill="none" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#bio-b3-2-u3-arr2)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">氮循環核心微生物步驟</text><text x="240" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">大氣氮氣 N₂ (78%)</text><text x="87" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">銨離子 NH₄⁺</text><text x="241" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">亞硝酸鹽 NO₂⁻</text><text x="395" y="193" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">硝酸鹽 NO₃⁻</text><text x="52" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">① 固氮</text><text x="240" y="108" text-anchor="middle" font-size="10.5" fill="#475569">② 動植物同化 → 遺體氨化</text><text x="240" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">③ 好氧硝化作用（NH₄⁺ → NO₂⁻ → NO₃⁻）</text><text x="434" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">④ 脫氮</text><text x="434" y="132" text-anchor="middle" font-size="9.5" fill="#b91c1c">（厭氧）</text></g></svg>'
                },
                {
                  heading: "生物多樣性三層次、邊緣效應與生態廊道保育",
                  content:
                    "生物多樣性涵蓋三個層次：①遺傳多樣性（同物種內基因變異，攸關演化適應力）、②物種多樣性（物種豐富度與均勻度）、③生態系多樣性（棲地與群集類型）。當棲地因道路開發而「破碎化」時，周長與面積比劇增，引發「邊緣效應（Edge effect）」，使森林內部微氣候改變、核心物種棲地縮減。興建「生態廊道」可重新連接孤立棲地、恢復基因流並降低近親交配與遺傳漂變風險。",
                  formula: "棲地破碎化 → 邊緣比例↑ → 核心棲地↓；生態廊道 → 恢復基因流、緩解遺傳漂變",
                  svgCaption: "單一完整棲地 vs 破碎化邊緣效應與生態廊道連接示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="棲地破碎化邊緣效應與生態廊道保育示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="28" y="66" width="112" height="112" rx="8" fill="#fde68a" stroke="#d97706" stroke-width="1.6"/><rect x="46" y="84" width="76" height="76" rx="5" fill="#16a34a"/><rect x="180" y="66" width="52" height="52" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/><rect x="192" y="78" width="28" height="28" rx="3" fill="#16a34a"/><rect x="240" y="66" width="52" height="52" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/><rect x="252" y="78" width="28" height="28" rx="3" fill="#16a34a"/><rect x="180" y="126" width="52" height="52" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/><rect x="192" y="138" width="28" height="28" rx="3" fill="#16a34a"/><rect x="240" y="126" width="52" height="52" rx="6" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/><rect x="252" y="138" width="28" height="28" rx="3" fill="#16a34a"/><rect x="330" y="88" width="50" height="72" rx="8" fill="#16a34a" stroke="#14532d" stroke-width="1.6"/><rect x="406" y="88" width="50" height="72" rx="8" fill="#16a34a" stroke="#14532d" stroke-width="1.6"/><rect x="378" y="114" width="30" height="20" fill="#4ade80" stroke="#15803d" stroke-width="1.4"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">棲地破碎化（邊緣效應）vs 生態廊道</text><text x="84" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">完整保護區</text><text x="84" y="198" text-anchor="middle" font-size="10" fill="#334155">深綠核心棲地面積大</text><text x="236" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">道路切割破碎化</text><text x="236" y="198" text-anchor="middle" font-size="10" fill="#b91c1c">黃色邊緣大增、核心萎縮</text><text x="393" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">生態廊道連接</text><text x="393" y="198" text-anchor="middle" font-size="10" fill="#047857">促進遷徙與基因交流</text><text x="240" y="238" text-anchor="middle" font-size="10.5" fill="#475569">保護區設計原則：面積愈大愈佳、形狀趨近圓形（低周長/面積比）、廊道相連</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『硝化要氧氣，脫氮要厭氧；磷循環不飛天；保護區大而圓，廊道通基因。』"
            },
            advanced: {
              focus: "解析島嶼生物地理學平衡模型（面積與距離效應）與水體優養化缺氧機制 [超綱延伸]",
              keyPoints: [
                {
                  heading: "[超綱延伸] 島嶼生物地理學平衡模型（MacArthur & Wilson）",
                  content:
                    "麥克阿瑟與威爾森提出島嶼物種數（S）由「遷入率（I，隨島上既有物種數增加而遞減）」與「滅絕率（E，隨島上物種數增加而遞增）」的動態平衡（I = E）決定。兩大核心效應：①距離效應：離大陸愈近的島嶼遷入率愈高，平衡物種數愈多；②面積效應：面積愈大的島嶼棲地多樣、族群較大而滅絕率愈低，平衡物種數愈多。故平衡物種數：近大島 > 近小島／遠大島 > 遠小島。",
                  formula: "動態平衡點：遷入率 I = 滅絕率 E（物種數 S 穩定，但物種組成仍持續更替）",
                  svgCaption: "[超綱延伸] 島嶼生物地理學平衡模型：近大島平衡物種數最高",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="島嶼生物地理學平衡模型遷入率與滅絕率交點圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><line x1="58" y1="210" x2="314" y2="210" stroke="#334155" stroke-width="1.8"/><line x1="58" y1="210" x2="58" y2="48" stroke="#334155" stroke-width="1.8"/><path d="M 62 66 Q 158 148 302 206" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M 62 122 Q 134 176 266 208" fill="none" stroke="#93c5fd" stroke-width="2.2" stroke-dasharray="5,3"/><path d="M 62 206 Q 192 174 302 66" fill="none" stroke="#dc2626" stroke-width="2.6"/><path d="M 62 206 Q 140 162 224 66" fill="none" stroke="#fca5a5" stroke-width="2.2" stroke-dasharray="5,3"/><circle cx="212" cy="148" r="4.5" fill="#059669"/><circle cx="132" cy="166" r="4.5" fill="#7c3aed"/><rect x="328" y="54" width="136" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 島嶼生物地理學平衡模型</text><text x="30" y="114" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">速率</text><text x="186" y="236" text-anchor="middle" font-size="11" fill="#475569">島上物種數 S</text><text x="94" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">近島遷入</text><text x="92" y="116" text-anchor="middle" font-size="10" fill="#3b82f6">遠島遷入</text><text x="210" y="64" text-anchor="middle" font-size="10" fill="#ef4444">小島滅絕</text><text x="286" y="64" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">大島滅絕</text><text x="396" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">平衡物種數判讀</text><text x="396" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">近＋大島：S 最高</text><text x="396" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">遠＋小島：S 最低</text><text x="396" y="156" text-anchor="middle" font-size="10" fill="#334155">應用於自然保護區：</text><text x="396" y="176" text-anchor="middle" font-size="10" fill="#1d4ed8">大面積＋鄰近種源</text><text x="396" y="196" text-anchor="middle" font-size="10" fill="#1d4ed8">最能降低滅絕率</text></g></svg>'
                },
                {
                  heading: "[超綱延伸] 水體優養化、藻華與溶氧（DO）崩跌連鎖反應",
                  content:
                    "農業肥料與家庭廢水將過量氮（NO₃⁻）、磷（PO₄³⁻）帶入湖泊或河口，引發浮游藻類暴增形成「藻華（Algal bloom）」。雖然藻華初期表層白天光合作用產氧，但表層遮蔽陽光使底層水草死亡，隨後大量藻類壽終沉底，好氧分解者（細菌）分解龐大有機屍體時消耗絕大部分水中溶氧（生化需氧量 BOD 暴增、溶氧 DO 劇降），導致魚蝦大規模窒息死亡，水體轉為厭氧惡臭死區。",
                  formula: "氮磷過量 → 藻華遮光 → 藻類大量死亡 → 好氧細菌分解耗氧（BOD↑）→ 溶氧 DO 崩跌 → 魚類窒息",
                  svgCaption: "[超綱延伸] 優養化過程中營養鹽、藻量、BOD 與溶氧 DO 之消長",
                  svgDiagram:
                    '<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="水體優養化與溶氧崩跌連鎖機制圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', \'Microsoft JhengHei\', sans-serif"><defs><marker id="bio-b3-2-u3-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9 z" fill="#475569"/></marker></defs><rect x="2" y="2" width="476" height="256" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><rect x="20" y="64" width="96" height="62" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><rect x="138" y="64" width="96" height="62" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><rect x="256" y="64" width="96" height="62" rx="9" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/><rect x="374" y="64" width="88" height="62" rx="9" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><line x1="116" y1="95" x2="134" y2="95" stroke="#475569" stroke-width="2" marker-end="url(#bio-b3-2-u3-arr5)"/><line x1="234" y1="95" x2="252" y2="95" stroke="#475569" stroke-width="2" marker-end="url(#bio-b3-2-u3-arr5)"/><line x1="352" y1="95" x2="370" y2="95" stroke="#475569" stroke-width="2" marker-end="url(#bio-b3-2-u3-arr5)"/><rect x="32" y="152" width="416" height="62" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><path d="M 56 170 Q 174 166 280 202 Q 350 204 426 174" fill="none" stroke="#2563eb" stroke-width="2.4"/><path d="M 56 202 Q 174 200 280 164 Q 350 166 426 198" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,3"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">[超綱延伸] 水體優養化與溶氧崩跌機制</text><text x="68" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">① 氮磷排入</text><text x="68" y="108" text-anchor="middle" font-size="9.5" fill="#334155">肥料／廢水</text><text x="186" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">② 藻華暴增</text><text x="186" y="108" text-anchor="middle" font-size="9.5" fill="#334155">遮光、藻死</text><text x="304" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">③ 細菌分解</text><text x="304" y="108" text-anchor="middle" font-size="9.5" fill="#334155">大量消耗氧氣</text><text x="418" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">④ 缺氧死區</text><text x="418" y="108" text-anchor="middle" font-size="9.5" fill="#334155">魚蝦窒息</text><text x="114" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">溶氧 DO（急降）</text><text x="280" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">生化需氧量 BOD（暴增）</text><text x="240" y="238" text-anchor="middle" font-size="10.5" fill="#475569">造成魚類大規模死亡的主因是「好氧分解者耗盡溶氧」，非藻類直接吃光氧氣</text></g></svg>'
                }
              ],
              quickCheck:
                "口訣：『島嶼近大物種多、遠小最少；優養化死魚的真兇是「好氧細菌分解藻屍耗盡溶氧」。』"
            }
          },
          confusions: [
            {
              title: "能量金字塔 vs 生物量金字塔 vs 數量金字塔",
              compareTable: {
                headers: ["金字塔類型", "能否出現倒立？", "倒立原因與實例"],
                rows: [
                  ["能量金字塔", "絕對不能倒立（永遠正立）", "受熱力學第二定律與 10% 傳遞限制，上層能量必小於下層"],
                  ["生物量金字塔", "偶爾可倒立", "海洋浮游藻類生命週期短、更新率極高，單一瞬間總重可小於浮游動物"],
                  ["數量金字塔", "常見倒立", "1 棵大榕樹養活數萬隻昆蟲，或 1 隻狗身上有數百隻跳蚤"]
                ]
              },
              trapAlert:
                "高頻陷阱：只有「能量金字塔」永遠不可能倒立；海洋生態系在單一時間點取樣時常出現倒立的「生物量金字塔」。"
            },
            {
              title: "固氮作用 vs 硝化作用 vs 脫氮作用",
              compareTable: {
                headers: ["反應名稱", "化學轉化方向", "代表微生物與氧氣需求"],
                rows: [
                  ["固氮作用", "N₂ → NH₃ / NH₄⁺", "根瘤菌（固氮酶怕氧，由豆血紅素隔氧）、藍綠菌"],
                  ["硝化作用", "NH₄⁺ → NO₂⁻ → NO₃⁻", "亞硝化菌與硝化菌（好氧化學自營菌，疏鬆透氣土壤佳）"],
                  ["脫氮作用", "NO₃⁻ → N₂", "脫氮菌（厭氧環境如積水農田易發生，流失肥力）"]
                ]
              },
              trapAlert:
                "高頻陷阱：農夫翻土鬆土可增加土壤含氧量，一方面「促進好氧硝化作用」增加 NO₃⁻，另一方面「抑制厭氧脫氮作用」防止氮肥流失。"
            }
          ],
          questions: [
            {
              id: "bio-b3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "某草原生態系中，生產者透過光合作用固定的淨初級生產量為 50,000 kcal/m²/yr。若各營養階層間能量傳遞效率皆為 10%，則「次級消費者」可獲得的能量約為何？",
              options: [
                { label: "A", text: "500 kcal/m²/yr" },
                { label: "B", text: "5,000 kcal/m²/yr" },
                { label: "C", text: "50 kcal/m²/yr" },
                { label: "D", text: "25,000 kcal/m²/yr" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "營養階層順序為：生產者（第 1 階）→ 初級消費者（第 2 階）→ 次級消費者（第 3 階）。",
                  "經過兩次 10% 傳遞：50,000 × 0.1 × 0.1 = 500 kcal/m²/yr。"
                ],
                conceptBasis: "林德曼 10% 能量傳遞定律。",
                optionAnalysis: {
                  A: "正確，次級消費者為第 3 營養階層，獲得 50,000 × 0.01 = 500 kcal/m²/yr。",
                  B: "錯誤，5,000 kcal/m²/yr 是初級消費者（第 2 階層）獲得的能量。",
                  C: "錯誤，50 kcal/m²/yr 是三級消費者（第 4 階層）獲得的能量。",
                  D: "錯誤，誤以 50% 傳遞計算。"
                }
              }
            },
            {
              id: "bio-b3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "高三基礎",
              stem: "比較碳循環、氮循環與磷循環三種生物地球化學循環，下列敘述何者正確？",
              options: [
                { label: "A", text: "三者皆以大氣中的氣態分子作為最主要的全球儲庫" },
                { label: "B", text: "磷循環缺乏顯著的氣態循環階段，主要源自含磷岩石風化與水體沉積" },
                { label: "C", text: "植物可直接經由氣孔吸收大氣中的氮氣（N₂）合成胺基酸" },
                { label: "D", text: "燃燒化石燃料與森林砍伐會顯著降低大氣中的二氧化碳濃度" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "碳循環（CO₂）與氮循環（N₂）均有龐大的大氣氣態庫；但磷在常溫常壓下無穩定氣態化合物，故磷循環主要侷限於岩石圈、土壤與水圈。",
                  "動植物皆無法直接利用大氣 N₂，須經微生物固氮或雷電轉為含氮離子後才可吸收。"
                ],
                conceptBasis: "碳、氮、磷循環之主要儲庫與路徑特徵。",
                optionAnalysis: {
                  A: "錯誤，磷循環沒有顯著氣態儲庫。",
                  B: "正確，磷循環屬沉積型循環，主要來自岩石風化釋放磷酸鹽。",
                  C: "錯誤，植物無法直接利用大氣 N₂，須吸收土壤中的 NH₄⁺ 或 NO₃⁻。",
                  D: "錯誤，燃燒化石燃料與砍伐森林會釋放大量 CO₂ 並減少固碳，使大氣 CO₂ 濃度升高。"
                }
              }
            },
            {
              id: "bio-b3-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "關於土壤中氮循環微生物的作用與農耕管理，農夫定期翻土鬆土以提高土壤通氣度，對土壤氮素保留的主要生理效應為何？",
              options: [
                { label: "A", text: "促進厭氧脫氮菌作用，將更多硝酸鹽轉回氮氣" },
                { label: "B", text: "完全殺死好氧硝化菌，使土壤累積大量有毒亞硝酸鹽" },
                { label: "C", text: "促進好氧硝化作用將銨鹽轉為硝酸鹽供作物吸收，並抑制厭氧脫氮作用減少氮肥流失" },
                { label: "D", text: "讓土壤直接行光合作用產生氮氣" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "硝化菌為好氧菌，增加土壤含氧量可促進 NH₄⁺ → NO₂⁻ → NO₃⁻，提供作物易吸收的硝酸鹽。",
                  "脫氮菌在缺氧（積水）環境下才會將 NO₃⁻ 還原為 N₂ 散失至大氣，翻土通氣可有效抑制脫氮。"
                ],
                conceptBasis: "硝化菌（好氧）與脫氮菌（厭氧）之代謝條件。",
                optionAnalysis: {
                  A: "錯誤，通氣提高含氧量會「抑制」而非促進厭氧脫氮菌。",
                  B: "錯誤，硝化菌為好氧菌，通氣會促進而非殺死硝化菌。",
                  C: "正確，通氣兼收促進好氧硝化與抑制厭氧脫氮流失之雙重效益。",
                  D: "錯誤，光合作用消耗 CO₂ 釋放 O₂，並不產生氮氣。"
                }
              }
            },
            {
              id: "bio-b3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "下列關於生態系中「能量金字塔、生物量金字塔與數量金字塔」的敘述，何者正確？",
              options: [
                { label: "A", text: "能量金字塔在某些高生產力海洋生態系中也會呈現倒立形狀" },
                { label: "B", text: "所有森林生態系的數量金字塔必然為正立形狀" },
                { label: "C", text: "生物放大作用的汙染物濃度分布與能量金字塔形狀完全一致（皆為正立）" },
                { label: "D", text: "能量金字塔受限於熱力學與能量傳遞損耗必然正立，但海洋生物量塔與大樹昆蟲數量塔皆可能倒立" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "能量流動每上升一階皆有約 90% 散失，因此能量金字塔在任何自然生態系中均「永遠正立」。",
                  "海洋浮游藻類因繁殖更新極快，單一時間點的現存生物量可能小於浮游動物（生物量塔倒立）；一棵大樹可支撐數萬隻昆蟲（數量塔倒立）。"
                ],
                conceptBasis: "三種生態金字塔的形狀限制與倒立條件。",
                optionAnalysis: {
                  A: "錯誤，能量金字塔絕對不可能倒立。",
                  B: "錯誤，一棵高大喬木可養活大量植食性昆蟲，森林數量金字塔常呈倒立。",
                  C: "錯誤，生物放大使高階消費者毒素濃度最高，呈倒立金字塔，與能量塔相反。",
                  D: "正確，準確區分永遠正立的能量塔與可倒立的生物量／數量塔。"
                }
              }
            },
            {
              id: "bio-b3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "某河口生態系受到脂溶性持久性有機汙染物（PCB）微量汙染，其食物鏈為：浮游藻類 → 浮游動物 → 小魚 → 大型掠食魚 → 魚鷹。下列哪一種生物體內單位脂肪重量的 PCB 濃度預期最高？",
              options: [
                { label: "A", text: "魚鷹" },
                { label: "B", text: "浮游藻類" },
                { label: "C", text: "浮游動物" },
                { label: "D", text: "小魚" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "PCB 為脂溶性且難分解的持久性有機汙染物，會隨食物鏈產生生物放大作用。",
                  "魚鷹位處此食物鏈最高營養階層（頂級掠食者），體內累積濃度最高。"
                ],
                conceptBasis: "生物放大作用（Biomagnification）。",
                optionAnalysis: {
                  A: "正確，魚鷹處於最高營養階層，經逐級生物放大後體內濃度最高。",
                  B: "錯誤，浮游藻類為生產者（第 1 階層），體內毒素濃度最低。",
                  C: "錯誤，浮游動物為初級消費者，濃度遠低於高階掠食者。",
                  D: "錯誤，小魚屬中低階層，濃度低於大型掠食魚與魚鷹。"
                }
              }
            },
            {
              id: "bio-b3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科模擬",
              stem: "在規劃野生動物自然保護區時，若遭遇高速公路將大片原始森林切割為多塊孤立小塊林地（棲地破碎化），下列保育對策何者最能有效緩解其負面衝擊？",
              options: [
                { label: "A", text: "將小塊林地改造成狹長條狀以最大化邊緣效應" },
                { label: "B", text: "興建跨越或穿越公路的「生態廊道（動物通道）」，重新連通棲地並恢復基因流" },
                { label: "C", text: "引進大量外來強勢物種以快速填補被切割的林緣空隙" },
                { label: "D", text: "將所有殘存林塊徹底隔離以防止任何動物跨區移動" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "棲地破碎化會造成邊緣效應擴大、核心棲地銳減與小族群遺傳漂變／近親交配。",
                  "興建生態廊道可串聯孤立棲地，降低路殺並恢復族群間的基因交流。"
                ],
                conceptBasis: "棲地破碎化、邊緣效應與生態廊道保育原則。",
                optionAnalysis: {
                  A: "錯誤，狹長形狀會大幅增加周長面積比，使邊緣效應惡化、核心棲地消失。",
                  B: "正確，生態廊道可重新連接破碎棲地、維持基因流並降低滅絕風險。",
                  C: "錯誤，引進外來強勢種會排擠原生種，嚴重破壞在地生物多樣性。",
                  D: "錯誤，徹底隔離會加劇小族群遺傳漂變與近交衰退，提高局域滅絕風險。"
                }
              }
            },
            {
              id: "bio-b3-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 依據麥克阿瑟與威爾森的「島嶼生物地理學平衡模型」，現有甲（大而近大陸）、乙（小而遠離大陸）兩座生態條件相似的海島，下列關於兩島平衡物種數與速率的推論何者正確？",
              options: [
                { label: "A", text: "甲島遷入率較低且滅絕率較高，故平衡物種數少於乙島" },
                { label: "B", text: "兩島只要歷經足夠長時間，平衡物種數終將完全相等" },
                { label: "C", text: "甲島遷入率較高且滅絕率較低，故平衡物種數顯著高於乙島" },
                { label: "D", text: "達到平衡點後，島上物種不再發生任何新遷入或滅絕事件" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "近大陸使物種擴散容易 → 遷入率 I 高；面積大提供多樣棲地與大族群量 → 滅絕率 E 低。",
                  "因此「大而近」的甲島平衡點交於較高物種數 S，「小而遠」的乙島平衡物種數最低；且平衡為動態平衡，物種仍持續更替。"
                ],
                conceptBasis: "島嶼生物地理學平衡模型（面積效應與距離效應）。",
                optionAnalysis: {
                  A: "錯誤，方向完全相反，近大陸遷入率高、面積大滅絕率低。",
                  B: "錯誤，不同面積與距離決定不同的 I 與 E 曲線交點，平衡物種數不相等。",
                  C: "正確，甲島兼具高遷入率與低滅絕率，平衡物種數最高。",
                  D: "錯誤，平衡點是指遷入率等於滅絕率（I = E）的動態平衡，物種組成仍持續周轉。"
                }
              }
            },
            {
              id: "bio-b3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階",
              stem: "[超綱延伸] 某封閉湖泊因上游農業磷肥大量排入而爆發嚴重優養化與藻華現象，隨後出現大批魚群翻肚暴斃。造成該湖泊魚群大規模死亡的最直接生理與生態原因為何？",
              options: [
                { label: "A", text: "磷肥在水中直接氧化所有氧氣生成固態五氧化二磷" },
                { label: "B", text: "藻類行光合作用釋放過量氧氣導致魚類氧氣中毒" },
                { label: "C", text: "藻類在湖底將全部水分子分解完畢導致湖泊乾涸" },
                { label: "D", text: "藻華死亡後大量有機屍體被好氧細菌分解，生化需氧量（BOD）暴增導致水中溶氧（DO）耗竭使魚群窒息" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "過量氮磷促發藻華，藻類遮蔽下層光照並大量死亡沉底。",
                  "好氧分解細菌分解大量藻類遺體時瘋狂消耗溶氧（BOD 劇增、DO 暴跌），使魚類與水生動物缺氧窒息。"
                ],
                conceptBasis: "水體優養化、生化需氧量（BOD）與溶氧（DO）崩跌機制。",
                optionAnalysis: {
                  A: "錯誤，水中磷酸鹽不會與溶氧反應生成五氧化二磷。",
                  B: "錯誤，優養化死魚是缺氧窒息而非氧氣中毒。",
                  C: "錯誤，藻類光合作用不可能讓湖泊乾涸。",
                  D: "正確，好氧分解者分解大量藻屍耗盡水中溶氧是優養化死魚的直接主因。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
