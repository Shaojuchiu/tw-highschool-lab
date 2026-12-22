// 台灣高中生物全年級互動學習網 — 高二（選修生物 I & II）資料檔
// 108 課綱至最新分科／學測素養趨勢，採全域掛載以相容本機 file:// 開啟
window.BIO_DATA_G2 = {
  gradeId: "b2",
  gradeLabel: "高二選修生物 I & II",
  semesters: [
    {
      semesterId: "b2-1",
      semesterLabel: "二上",
      bookTitle: "選修生物 I：細胞代謝進階與分子遺傳",
      units: [
        // ==================== Ch1: b2-1-u1 ====================
        {
          id: "b2-1-u1",
          gradeId: "b2",
          gradeLabel: "高二",
          semesterId: "b2-1",
          semesterLabel: "二上",
          bookLabel: "選修生物I",
          track: "選修I",
          code: "Ch1",
          title: "酵素動力學與進階能量代謝",
          subtitle: "酵素催化與抑制機制、米氏動力學、C3/C4/CAM 光合途徑、化學滲透磷酸化",
          examTags: ["分科必考", "選修生物 I", "酵素動力學", "光合與呼吸"],
          summary:
            "深入解析酵素降低活化能與抑制劑調控的動力學特徵，比較 C3、C4 與 CAM 植物因應乾旱高溫的固碳策略，並從質子梯度角度理解粒線體與葉綠體的化學滲透磷酸化機制。",
          lessons: {
            basic: {
              focus: "建立酵素誘導契合催化觀念，並掌握溫度、pH 值與受質濃度對酵素反應速率的基本影響。",
              keyPoints: [
                {
                  heading: "酵素催化機制與活化能降低",
                  content:
                    "酵素（多數為蛋白質，少數為核酶 RNA）透過「誘導契合模型」與受質形成暫時性的酵素－受質複合體（ES），提供替代路徑以大幅降低反應活化能（Ea），加速達到平衡，但完全不改變反應物與生成物的自由能差（ΔG）與平衡常數。",
                  formula: "E + S ⇌ ES → E + P（Ea 降低，ΔG 與反應熱不變）",
                  svgCaption: "有無酵素參與時之反應自由能曲線對比：活化能降低但 ΔG 維持不變",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酵素降低活化能曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u1-k1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="bio-b2-1-u1-k1-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="bio-b2-1-u1-k1-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><line x1="54" y1="224" x2="54" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u1-k1-arr)"/><line x1="54" y1="224" x2="448" y2="224" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u1-k1-arr)"/><line x1="68" y1="150" x2="420" y2="150" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="330" y1="196" x2="420" y2="196" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><path d="M 68 150 C 130 150 160 56 218 56 C 276 56 300 196 360 196 L 418 196" fill="none" stroke="#dc2626" stroke-width="2.6"/><path d="M 68 150 C 136 150 170 106 218 106 C 266 106 296 196 360 196" fill="none" stroke="#059669" stroke-width="2.8"/><line x1="192" y1="148" x2="192" y2="60" stroke="#dc2626" stroke-width="1.8" marker-end="url(#bio-b2-1-u1-k1-red)"/><line x1="244" y1="148" x2="244" y2="110" stroke="#059669" stroke-width="1.8" marker-end="url(#bio-b2-1-u1-k1-grn)"/><line x1="392" y1="152" x2="392" y2="192" stroke="#2563eb" stroke-width="2.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">酵素降低活化能（Ea），但不改變 ΔG</text><text x="36" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">自由能</text><text x="36" y="70" text-anchor="middle" font-size="11" fill="#475569">G</text><text x="414" y="244" text-anchor="middle" font-size="11" fill="#475569">反應進程</text><text x="102" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">反應物 (S)</text><text x="360" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">生成物 (P)</text><text x="166" y="88" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">無酵素 Ea</text><text x="254" y="132" text-anchor="start" font-size="11" font-weight="700" fill="#059669">有酵素 Ea'</text><text x="296" y="74" text-anchor="start" font-size="11" fill="#dc2626">未催化路徑</text><text x="296" y="102" text-anchor="start" font-size="11" fill="#059669">酵素催化路徑</text><text x="404" y="176" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">ΔG 不變</text></g></svg>`
                },
                {
                  heading: "溫度、pH 與受質濃度對酵素活性的影響",
                  content:
                    "溫度升高初期會增加分子碰撞頻率使速率上升，但超過最適溫度後氫鍵斷裂導致蛋白質變性失活（不可逆）；低溫僅降低活性而不變性。每種酵素皆有特定最適 pH（如胃蛋白酶約 pH 2、胰蛋白酶約 pH 8）。固定酵素量下，提高受質濃度會使速率趨近飽和極大值。",
                  formula: "低溫：暫時抑活（可逆）｜高溫／極端 pH：構形變性（不可逆）",
                  svgCaption: "左：溫度對活性影響（不對稱鐘形）；右：胃蛋白酶與胰蛋白酶的最適 pH 對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溫度與pH對酵素活性影響圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u1-k2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="38" width="218" height="206" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="246" y="38" width="218" height="206" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="42" y1="208" x2="42" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b2-1-u1-k2-arr)"/><line x1="42" y1="208" x2="220" y2="208" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b2-1-u1-k2-arr)"/><path d="M 48 202 Q 112 186 146 94 Q 168 94 186 206" fill="none" stroke="#ea580c" stroke-width="2.6"/><line x1="152" y1="92" x2="152" y2="208" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="272" y1="208" x2="272" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b2-1-u1-k2-arr)"/><line x1="272" y1="208" x2="450" y2="208" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b2-1-u1-k2-arr)"/><path d="M 280 206 Q 306 88 332 206" fill="none" stroke="#dc2626" stroke-width="2.4"/><path d="M 358 206 Q 394 88 430 206" fill="none" stroke="#2563eb" stroke-width="2.4"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">環境因子對酵素催化速率的影響</text><text x="125" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">溫度效應（人體酵素）</text><text x="152" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">最適 37°C</text><text x="86" y="156" text-anchor="middle" font-size="10" fill="#64748b">低溫抑活</text><text x="196" y="156" text-anchor="middle" font-size="10" fill="#dc2626">高溫變性</text><text x="132" y="232" text-anchor="middle" font-size="11" fill="#475569">溫度 (°C)</text><text x="355" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">最適 pH 值差異</text><text x="306" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">胃蛋白酶</text><text x="306" y="224" text-anchor="middle" font-size="10" fill="#dc2626">pH 2</text><text x="396" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">胰蛋白酶</text><text x="396" y="224" text-anchor="middle" font-size="10" fill="#2563eb">pH 8</text><text x="352" y="238" text-anchor="middle" font-size="11" fill="#475569">pH 值</text></g></svg>`
                }
              ],
              quickCheck:
                "低溫冷藏不會破壞酵素結構，回溫即可恢復活性；酵素只加速反應，絕對不改變 ΔG 或平衡產物總量。"
            },
            standard: {
              focus: "區辨競爭性與非競爭性抑制劑的結合位置與動力學差異，並比較 C3、C4 與 CAM 植物的固碳適應策略。",
              keyPoints: [
                {
                  heading: "競爭性抑制與非競爭性抑制",
                  content:
                    "競爭性抑制劑結構與受質相似，直接搶佔酵素的「活性位」，可透過大幅提高受質濃度 [S] 來稀釋其抑制效果；非競爭性抑制劑結合於活性位以外的「異位點」，改變酵素三度空間構形使催化效率下降，即便增加 [S] 也無法完全恢復最大速率。",
                  formula: "競爭性：高 [S] 可逆轉（Vmax 不變）｜非競爭性：高 [S] 不可逆轉（Vmax 下降）",
                  svgCaption: "競爭性抑制劑佔據活性位 vs 非競爭性抑制劑結合異位點致構形改變",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="競爭性與非競爭性抑制機制比較圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u1-k3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="38" width="218" height="208" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/><rect x="246" y="38" width="218" height="208" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.4"/><path d="M 52 136 A 56 46 0 1 1 52 190 L 92 178 L 92 148 Z" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><polygon points="48,148 88,152 88,174 48,178" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"/><polygon points="40,94 80,98 80,118 40,122" fill="#10b981" stroke="#047857" stroke-width="1.5"/><line x1="62" y1="124" x2="62" y2="142" stroke="#475569" stroke-width="1.5" stroke-dasharray="3,2"/><path d="M 286 136 A 56 46 0 1 1 286 190 L 326 172 L 316 150 Z" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><rect x="366" y="152" width="26" height="24" rx="5" fill="#7c3aed" stroke="#5b21b6" stroke-width="1.5"/><polygon points="274,94 314,98 314,118 274,122" fill="#10b981" stroke="#047857" stroke-width="1.5"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">酵素抑制劑的結合位點與構形效應</text><text x="125" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">競爭性抑制</text><text x="148" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">受質 (S) 受阻</text><text x="150" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">酵素</text><text x="68" y="204" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">抑制劑搶活性位</text><text x="125" y="232" text-anchor="middle" font-size="10" fill="#334155">提高 [S] 可恢復 Vmax</text><text x="355" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">非競爭性抑制</text><text x="380" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">受質無法契合</text><text x="332" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">構形改變</text><text x="418" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">異位點</text><text x="355" y="232" text-anchor="middle" font-size="10" fill="#334155">提高 [S] 無法恢復 Vmax</text></g></svg>`
                },
                {
                  heading: "C3、C4 與 CAM 植物的光合固碳策略",
                  content:
                    "高溫乾旱時植物關閉氣孔使葉內 CO2 降低、O2 升高，C3 植物的 RuBisCO 會改與 O2 結合引發消耗能量的「光呼吸」。C4 植物（如玉米、甘蔗）利用葉肉細胞的 PEP 羧化酶先固碳為四碳化合物，再送入維管束鞘細胞行卡氏循環（空間隔離）；CAM 植物（如仙人掌、鳳梨）於夜間開氣孔固碳儲存為蘋果酸，白天關氣孔脫羧行卡氏循環（時間隔離）。",
                  formula: "C4：葉肉(PEP 羧化酶) → 維管束鞘(RuBisCO)｜CAM：夜間固碳 → 白天卡氏循環",
                  svgCaption: "C3、C4（空間隔離）與 CAM（時間隔離）植物固碳路徑與減少光呼吸機制對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="C3 C4 CAM 植物固碳策略對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u1-k4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="14" y="40" width="142" height="204" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><rect x="169" y="40" width="142" height="204" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/><rect x="324" y="40" width="142" height="204" rx="8" fill="#ffffff" stroke="#fcd34d" stroke-width="1.5"/><rect x="26" y="76" width="118" height="44" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/><rect x="26" y="148" width="118" height="44" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/><line x1="85" y1="122" x2="85" y2="144" stroke="#475569" stroke-width="1.6" marker-end="url(#bio-b2-1-u1-k4-arr)"/><rect x="181" y="76" width="118" height="44" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.2"/><rect x="181" y="148" width="118" height="44" rx="6" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/><line x1="240" y1="122" x2="240" y2="144" stroke="#475569" stroke-width="1.6" marker-end="url(#bio-b2-1-u1-k4-arr)"/><rect x="336" y="76" width="118" height="44" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/><rect x="336" y="148" width="118" height="44" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/><line x1="395" y1="122" x2="395" y2="144" stroke="#475569" stroke-width="1.6" marker-end="url(#bio-b2-1-u1-k4-arr)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">C3、C4 與 CAM 植物固碳與抑制光呼吸比較</text><text x="85" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">C3 植物（水稻）</text><text x="85" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">葉肉細胞</text><text x="85" y="112" text-anchor="middle" font-size="10" fill="#475569">RuBisCO 直接固碳</text><text x="85" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">乾熱易行光呼吸</text><text x="85" y="184" text-anchor="middle" font-size="10" fill="#b91c1c">產物：3-PGA (3C)</text><text x="85" y="226" text-anchor="middle" font-size="10" fill="#64748b">無隔離機制</text><text x="240" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">C4 植物（玉米）</text><text x="240" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">葉肉：PEP 羧化酶</text><text x="240" y="112" text-anchor="middle" font-size="10" fill="#166534">固碳成 C4 酸</text><text x="240" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">維管束鞘細胞</text><text x="240" y="184" text-anchor="middle" font-size="10" fill="#14532d">高 CO2 行卡氏循環</text><text x="240" y="226" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">空間隔離</text><text x="395" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">CAM（仙人掌）</text><text x="395" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">夜間開氣孔</text><text x="395" y="112" text-anchor="middle" font-size="10" fill="#92400e">液泡存蘋果酸</text><text x="395" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">白天關氣孔</text><text x="395" y="184" text-anchor="middle" font-size="10" fill="#92400e">脫羧行卡氏循環</text><text x="395" y="226" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">時間隔離</text></g></svg>`
                }
              ],
              quickCheck:
                "C4 與 CAM 植物最終仍必須在葉綠體中經由 RuBisCO 執行卡氏循環，只是先用對 CO2 親和力極高且不與 O2 結合的 PEP 羧化酶濃縮 CO2。"
            },
            advanced: {
              focus: "運用米氏動力學定量判讀 Km 與 Vmax 變化，並從質子動力觀點掌握化學滲透磷酸化機制。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 米氏動力學（Michaelis-Menten）定量分析",
                  content:
                    "米氏常數 Km 定義為反應速率達最大速率一半（½ Vmax）時的受質濃度，Km 越小代表酵素對受質的親和力越高。競爭性抑制會使表觀 Km' 增大但 Vmax 不變；純非競爭性抑制則使表觀 Vmax' 下降但 Km 不變。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>v</mi><mo>=</mo><mfrac><mrow><msub><mi>V</mi><mo>max</mo></msub><mo>[</mo><mi>S</mi><mo>]</mo></mrow><mrow><msub><mi>K</mi><mi>m</mi></msub><mo>+</mo><mo>[</mo><mi>S</mi><mo>]</mo></mrow></mfrac></math>`,
                  svgCaption: "米氏飽和曲線比較：無抑制（藍）、競爭性抑制（橙，Km 增大）與非競爭性抑制（紅，Vmax 降低）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="米氏動力學曲線與抑制劑對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u1-k5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><line x1="60" y1="220" x2="60" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u1-k5-arr)"/><line x1="60" y1="220" x2="450" y2="220" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u1-k5-arr)"/><line x1="60" y1="68" x2="432" y2="68" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5,3"/><line x1="60" y1="144" x2="210" y2="144" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="126" y1="144" x2="126" y2="220" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3,3"/><line x1="206" y1="144" x2="206" y2="220" stroke="#ea580c" stroke-width="1.3" stroke-dasharray="3,3"/><path d="M 60 220 C 86 140 120 88 210 76 C 290 70 360 69 430 69" fill="none" stroke="#2563eb" stroke-width="2.8"/><path d="M 60 220 C 110 176 170 124 260 94 C 325 78 380 73 430 72" fill="none" stroke="#ea580c" stroke-width="2.4" stroke-dasharray="6,3"/><path d="M 60 220 C 90 174 134 148 216 142 C 290 138 360 137 430 137" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="3,3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">米氏動力學（v 對 [S]）與抑制劑效應</text><text x="36" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Vmax</text><text x="34" y="148" text-anchor="middle" font-size="10" fill="#475569">½Vmax</text><text x="126" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">Km</text><text x="206" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">Km'</text><text x="418" y="242" text-anchor="middle" font-size="11" fill="#475569">受質 [S]</text><text x="344" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">無抑制劑</text><text x="344" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">競爭性（Km↑ Vmax不變）</text><text x="344" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">非競爭性（Vmax↓ Km不變）</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 化學滲透磷酸化與質子動力（PMF）",
                  content:
                    "在粒線體內膜上，NADH 與 FADH2 釋出的高能電子經複合體 I、III、IV 傳遞給最終電子接受者 O2 形成 H2O，同時將基質中的 H+ 主動泵入膜間腔，建立跨膜的電化學質子梯度（包含 ΔpH 與膜電位 ΔΨ）。H+ 順梯度流經 ATP 合成酶（F0F1 複合體）驅動 ADP + Pi 合成 ATP。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>PMF</mtext><mo>=</mo><mi>&#x394;</mi><mi>&#x3A8;</mi><mo>-</mo><mfrac><mrow><mn>2.3</mn><mi>R</mi><mi>T</mi></mrow><mi>F</mi></mfrac><mi>&#x394;</mi><mtext>pH</mtext></math>`,
                  svgCaption: "粒線體內膜電子傳遞鏈泵出 H+ 建立低 pH 膜間腔，經 ATP 合成酶進行氧化磷酸化",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="化學滲透磷酸化與粒線體內膜質子梯度圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u1-k6-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="bio-b2-1-u1-k6-blu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="bio-b2-1-u1-k6-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="42" width="448" height="58" rx="6" fill="#fee2e2" stroke="#fca5a5" stroke-width="1"/><rect x="16" y="100" width="448" height="44" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.2"/><rect x="16" y="144" width="448" height="100" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1"/><rect x="52" y="92" width="46" height="60" rx="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/><rect x="148" y="92" width="46" height="60" rx="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/><rect x="244" y="92" width="46" height="60" rx="8" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/><rect x="356" y="92" width="58" height="64" rx="10" fill="#10b981" stroke="#047857" stroke-width="1.8"/><line x1="75" y1="168" x2="75" y2="76" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b2-1-u1-k6-red)"/><line x1="171" y1="168" x2="171" y2="76" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b2-1-u1-k6-red)"/><line x1="267" y1="168" x2="267" y2="76" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b2-1-u1-k6-red)"/><path d="M 100 122 L 144 122 M 196 122 L 240 122" stroke="#1e293b" stroke-width="2" marker-end="url(#bio-b2-1-u1-k6-blu)"/><line x1="385" y1="74" x2="385" y2="176" stroke="#059669" stroke-width="2.6" marker-end="url(#bio-b2-1-u1-k6-grn)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">粒線體內膜：電子傳遞鏈與化學滲透磷酸化</text><text x="240" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">膜間腔：高 [H⁺]、低 pH（質子庫）</text><text x="75" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">I</text><text x="171" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">III</text><text x="267" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">IV</text><text x="385" y="118" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">ATP</text><text x="385" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">合成酶</text><text x="122" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">e⁻</text><text x="218" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">e⁻</text><text x="75" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">NADH→NAD⁺</text><text x="267" y="192" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">½O₂+2H⁺→H₂O</text><text x="385" y="202" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">ADP+Pi → ATP</text><text x="148" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">粒線體基質：低 [H⁺]、高 pH</text></g></svg>`
                }
              ],
              quickCheck:
                "加入解偶聯劑（如 DNP）會讓 H+ 繞過 ATP 合成酶直接漏回基質，導致電子傳遞加速耗氧、釋放大量熱能，但 ATP 產量暴跌。"
            }
          },
          confusions: [
            {
              title: "競爭性抑制 vs 非競爭性抑制 vs 異位回饋抑制",
              compareTable: {
                headers: ["比較項目", "競爭性抑制", "純非競爭性抑制", "終產物回饋抑制"],
                rows: [
                  ["結合位置", "活性位（與受質競爭）", "異位點（非活性位）", "代謝途徑首個酵素的異位點"],
                  ["表觀 Km 變化", "增大（親和力表觀下降）", "不變", "視異位調控類型而定（多上升）"],
                  ["表觀 Vmax 變化", "不變（高 [S] 可逆轉）", "下降（高 [S] 不可逆轉）", "多下降或呈現 S 形曲線右移"],
                  ["常見實例", "丙二酸抑制琥珀酸去氫酶", "重金屬離子（如 Hg²⁺）抑活", "異白胺酸抑制蘇胺酸去胺酶"]
                ]
              },
              trapAlert:
                "常考陷阱：競爭性抑制不是讓 Km 變小，而是需要「更高受質濃度」才能達到 ½Vmax，因此表觀 Km' 是變大的！"
            },
            {
              title: "C3、C4 與 CAM 植物光合作用關鍵差異",
              compareTable: {
                headers: ["比較項目", "C3 植物", "C4 植物", "CAM 植物"],
                rows: [
                  ["初次固碳酵素", "RuBisCO", "PEP 羧化酶", "PEP 羧化酶"],
                  ["初次固碳產物", "3-PGA（三碳）", "草醯乙酸 OAA（四碳）", "草醯乙酸→蘋果酸（四碳）"],
                  ["克服光呼吸策略", "無特殊濃縮機制", "空間隔離（葉肉→維管束鞘）", "時間隔離（夜間固碳→白天卡氏）"],
                  ["氣孔開啟時機", "白天開啟", "白天開啟（開度可較小）", "夜間開啟、白天關閉"]
                ]
              },
              trapAlert:
                "常考陷阱：C4 與 CAM 植物依然需要 RuBisCO 與卡氏循環！PEP 羧化酶只是先將 CO2 暫存濃縮，無法直接合成葡萄糖。"
            }
          ],
          questions: [
            {
              id: "bio-b2-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "關於酵素催化細胞內化學反應的特性，下列敘述何者正確？",
              options: [
                { label: "A", text: "酵素透過降低反應活化能加快速率，且不改變反應物與生成物的自由能差 ΔG" },
                { label: "B", text: "酵素能使原本 ΔG > 0 的非自發反應轉變為 ΔG < 0 的自發反應" },
                { label: "C", text: "將酵素置於 0°C 冰浴中會導致其三度空間結構永久變性而喪失活性" },
                { label: "D", text: "酵素在催化反應完成後會與受質一同消耗，無法重複使用" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：確認酵素為生物催化劑，僅降低過渡態活化能 Ea。",
                  "步驟 2：催化劑不影響始態與末態能量差 ΔG，亦不改變熱力學平衡常數。"
                ],
                conceptBasis: "酵素降低活化能加速達平衡，但反應前後結構復原可重複利用，低溫僅暫時抑制活性。",
                optionAnalysis: {
                  A: "正確原因：酵素提供較低活化能路徑，加速反應但不改變 ΔG。",
                  B: "錯誤原因：酵素無法改變反應的熱力學方向或 ΔG 正負號。",
                  C: "錯誤原因：低溫僅降低分子動能與碰撞頻率，不破壞蛋白質結構，回溫可恢復。",
                  D: "錯誤原因：酵素與受質形成暫時性 ES 複合體後會釋放產物並回復原狀，可重複催化。"
                }
              }
            },
            {
              id: "bio-b2-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "在固定酵素濃度、最適溫度與最適 pH 條件下，持續提高受質濃度 [S]，酵素催化速率最終趨於水平不再上升，其主要原因為何？",
              options: [
                { label: "A", text: "受質濃度過高導致酵素蛋白質發生不可逆變性" },
                { label: "B", text: "所有酵素分子的活性位皆已與受質結合達到飽和狀態" },
                { label: "C", text: "反應已完全停止且所有受質耗盡" },
                { label: "D", text: "過量受質直接轉化為非競爭性抑制劑" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：固定酵素總量時，活性位總數有限。",
                  "步驟 2：當 [S] 遠大於酵素量時，所有酵素均處於 ES 複合體狀態，速率達 Vmax。"
                ],
                conceptBasis: "固定酵素量下，受質飽和會使反應速率趨近極大速率 Vmax。",
                optionAnalysis: {
                  A: "錯誤原因：高濃度受質不會造成酵素變性，變性主因為高溫或極端 pH。",
                  B: "正確原因：酵素活性位全數被受質佔據飽和，速率受限於酵素轉換速率（kcat）與酵素總量。",
                  C: "錯誤原因：此時反應正以最大速率持續進行，並非停止。",
                  D: "錯誤原因：一般米氏飽和現象並非由受質轉化為抑制劑所致。"
                }
              }
            },
            {
              id: "bio-b2-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "若在酵素反應系統中加入一種與受質結構高度相似的抑制劑 X，實驗測得當受質濃度極高時，反應速率仍可逼近未加抑制劑時的最大速率。下列推論何者正確？",
              options: [
                { label: "A", text: "抑制劑 X 結合於酵素的異位點並永久破壞活性位" },
                { label: "B", text: "抑制劑 X 使酵素的 Km 數值明顯減小" },
                { label: "C", text: "抑制劑 X 屬於競爭性抑制劑，與受質爭奪同一活性位" },
                { label: "D", text: "提高酵素濃度無法減輕抑制劑 X 的影響" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：判斷特徵——結構似受質且高 [S] 可恢復 Vmax。",
                  "步驟 2：確認此為競爭性抑制劑的典型動力學表現。"
                ],
                conceptBasis: "競爭性抑制劑與受質競爭活性位，提高 [S] 可降低抑制劑結合機率，使 Vmax 維持不變。",
                optionAnalysis: {
                  A: "錯誤原因：結合異位點屬非競爭性抑制，無法靠提高 [S] 恢復 Vmax。",
                  B: "錯誤原因：競爭性抑制使達到 ½Vmax 所需受質濃度上升，表觀 Km 應增大而非減小。",
                  C: "正確原因：結構相似且高 [S] 可逆轉抑制，符合競爭性抑制劑定義。",
                  D: "錯誤原因：增加酵素總量可直接提高反應速率與最大速率 Vmax。"
                }
              }
            },
            {
              id: "bio-b2-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "在乾旱高溫的午後，玉米（C4 植物）仍能維持較高的光合作用淨產率且光呼吸極低，其關鍵生理機制為何？",
              options: [
                { label: "A", text: "玉米葉片缺乏 RuBisCO，全程僅靠 PEP 羧化酶直接合成葡萄糖" },
                { label: "B", text: "玉米於夜間開啟氣孔吸收 CO2 並儲存於液泡中" },
                { label: "C", text: "玉米在葉肉細胞行卡氏循環，在維管束鞘細胞行光反應" },
                { label: "D", text: "玉米以葉肉細胞的 PEP 羧化酶先固碳，再送至維管束鞘細胞釋放高濃度 CO2 供 RuBisCO 利用" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：C4 植物採「空間隔離」機制。",
                  "步驟 2：葉肉細胞 PEP 羧化酶對 CO2 親和力高且不結合 O2，固定為四碳有機酸後送入維管束鞘細胞脫羧。"
                ],
                conceptBasis: "C4 植物藉空間分工提高維管束鞘細胞內 CO2/O2 比值，有效抑制 RuBisCO 的光呼吸。",
                optionAnalysis: {
                  A: "錯誤原因：C4 植物在維管束鞘細胞仍需 RuBisCO 執行卡氏循環。",
                  B: "錯誤原因：夜間開氣孔、液泡存蘋果酸為 CAM 植物（時間隔離）特徵。",
                  C: "錯誤原因：位置顛倒，卡氏循環位於維管束鞘細胞而非葉肉細胞。",
                  D: "正確原因：空間隔離使維管束鞘細胞維持高 CO2 濃度，抑制光呼吸。"
                }
              }
            },
            {
              id: "bio-b2-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗判讀",
              stem: "測得某沙漠多肉植物葉肉細胞的液泡 pH 值呈現明顯日夜週期變化：清晨時 pH 值最低（最酸），傍晚時 pH 值最高。此現象最能說明該植物具備何種代謝特徵？",
              options: [
                { label: "A", text: "屬於 CAM 植物，夜間吸收 CO2 轉化為蘋果酸累積於液泡，白天脫羧消耗" },
                { label: "B", text: "屬於 C3 植物，夜間行大量無氧呼吸產生乳酸堆積於液泡" },
                { label: "C", text: "屬於 C4 植物，白天於液泡中大量合成草醯乙酸" },
                { label: "D", text: "清晨光反應尚未啟動，葉綠體無法消耗 H+ 導致液泡酸化" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：清晨 pH 最低代表整個夜晚持續累積酸性物質（蘋果酸）。",
                  "步驟 2：白天關閉氣孔並將蘋果酸脫羧釋出 CO2 供卡氏循環使用，酸度逐漸下降至傍晚最高 pH。"
                ],
                conceptBasis: "CAM 植物具「夜間固碳產酸、白天脫羧減酸」的日夜酸度節律。",
                optionAnalysis: {
                  A: "正確原因：CAM 植物夜間固碳累積蘋果酸使清晨最酸，白天消耗使傍晚 pH 回升。",
                  B: "錯誤原因：C3 植物不會在夜間將乳酸儲存於液泡作為常態日夜節律。",
                  C: "錯誤原因：C4 植物不依賴夜間開氣孔與液泡大量儲酸的時間隔離機制。",
                  D: "錯誤原因：液泡 pH 顯著日夜波動來自蘋果酸的夜間累積與白天消耗，而非葉綠體 H+ 滲漏。"
                }
              }
            },
            {
              id: "bio-b2-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "關於真核細胞有氧呼吸的糖解作用、檸檬酸循環與電子傳遞鏈，下列比較何者正確？",
              options: [
                { label: "A", text: "三者皆直接消耗 O2 作為最終電子接受者" },
                { label: "B", text: "糖解作用與檸檬酸循環主要透過受質階層磷酸化產生少量 ATP，絕大部分 ATP 來自氧化磷酸化" },
                { label: "C", text: "檸檬酸循環發生於粒線體內膜，電子傳遞鏈發生於粒線體基質" },
                { label: "D", text: "發酵作用可讓丙酮酸進入粒線體完成檸檬酸循環" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：糖解（細胞質液）淨得 2 ATP、檸檬酸循環（粒線體基質）得 2 ATP，皆屬受質階層磷酸化。",
                  "步驟 2：電子傳遞鏈（粒線體內膜）藉化學滲透氧化磷酸化產生約 26~28 ATP，且僅電子傳遞鏈末端需 O2。"
                ],
                conceptBasis: "有氧呼吸大部分能量由 NADH/FADH2 帶往內膜電子傳遞鏈經氧化磷酸化合成 ATP。",
                optionAnalysis: {
                  A: "錯誤原因：僅電子傳遞鏈複合體 IV 直接以 O2 作為最終電子接受者。",
                  B: "正確原因：前兩階段藉受質階層磷酸化產生少量 ATP，主要產能依賴氧化磷酸化。",
                  C: "錯誤原因：場所顛倒，檸檬酸循環在基質、電子傳遞鏈在內膜。",
                  D: "錯誤原因：發酵作用在無氧下於細胞質液進行，目的為再生 NAD+，不進入檸檬酸循環。"
                }
              }
            },
            {
              id: "bio-b2-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 動力學推導",
              stem: "[超綱延伸] 某酵素遵循米氏動力學，其 Vmax = 120 μmol/min、Km = 4.0 mM。若將受質濃度調至 [S] = 12.0 mM，則此時反應速率 v 應為多少 μmol/min？",
              options: [
                { label: "A", text: "60 μmol/min" },
                { label: "B", text: "80 μmol/min" },
                { label: "C", text: "90 μmol/min" },
                { label: "D", text: "100 μmol/min" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：寫出米氏方程式 v = Vmax × [S] / (Km + [S])。",
                  "步驟 2：代入數據：v = 120 × 12.0 / (4.0 + 12.0) = 1440 / 16 = 90 μmol/min。"
                ],
                conceptBasis: "當 [S] = 3 Km 時，v = (3/4) Vmax。",
                optionAnalysis: {
                  A: "錯誤原因：60 為 ½Vmax，對應 [S] = Km = 4.0 mM 而非 12.0 mM。",
                  B: "錯誤原因：80 對應 (2/3) Vmax，即 [S] = 2 Km = 8.0 mM。",
                  C: "正確原因：120 × 12 / (4 + 12) = 90 μmol/min。",
                  D: "錯誤原因：100 對應 (5/6) Vmax，需要 [S] = 5 Km = 20.0 mM。"
                }
              }
            },
            {
              id: "bio-b2-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 實驗推論",
              stem: "[超綱延伸] 將離體且功能完整的粒線體置於含足夠 NADH、ADP、Pi 與 O2 的緩衝液中，若於實驗中途加入質子解偶聯劑（如 2,4-DNP，可攜帶 H+ 自由穿透粒線體內膜），下列何種變化最可能立即發生？",
              options: [
                { label: "A", text: "耗氧速率停止，且 ATP 合成速率大幅上升" },
                { label: "B", text: "膜間腔 pH 值急劇下降，同時停止產生熱能" },
                { label: "C", text: "電子傳遞鏈立刻遭到阻斷，NADH 無法氧化" },
                { label: "D", text: "跨內膜質子梯度瓦解導致 ATP 合成大幅下降，但電子傳遞與耗氧速率上升並釋放大量熱能" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：解偶聯劑使膜間腔 H+ 繞過 ATP 合成酶直接滲漏回基質，消除質子動力（PMF）。",
                  "步驟 2：ATP 合成因缺乏梯度驅動而銳減；電子傳遞鏈不再受背壓限制，加速氧化 NADH 並耗氧，能量以熱能散失。"
                ],
                conceptBasis: "化學滲透學說中，電子傳遞與 ATP 合成靠質子梯度偶聯；解偶聯劑破壞梯度使兩者脫鉤。",
                optionAnalysis: {
                  A: "錯誤原因：質子梯度崩解會使 ATP 合成下降，而非上升，且耗氧會加快。",
                  B: "錯誤原因：H+ 漏回基質會使膜間腔 [H+] 下降（pH 上升），且能量轉為熱能釋放。",
                  C: "錯誤原因：解偶聯劑不抑制電子傳遞鏈複合體，反而因解除質子背壓而加速電子傳遞。",
                  D: "正確原因：梯度瓦解導致 ATP 合成銳減，電子傳遞加速耗氧且能量以熱能散失。"
                }
              }
            }
          ]
        },

        // ==================== Ch2: b2-1-u2 ====================
        {
          id: "b2-1-u2",
          gradeId: "b2",
          gradeLabel: "高二",
          semesterId: "b2-1",
          semesterLabel: "二上",
          bookLabel: "選修生物I",
          track: "選修I",
          code: "Ch2",
          title: "染色體連鎖、互換率與基因表現調控",
          subtitle: "果蠅性聯與連鎖互換、遺傳圖譜 cM、乳糖操縱組、表觀遺傳與 RNA 剪接",
          examTags: ["分科必考", "連鎖互換", "操縱組", "表觀遺傳"],
          summary:
            "從摩根果蠅實驗建立染色體遺傳學說，計算連鎖基因的互換率與圖距，並由原核生物乳糖操縱組延伸至真核生物的表觀遺傳修飾與選擇性剪接調控。",
          lessons: {
            basic: {
              focus: "理解摩根果蠅性聯遺傳實驗與同源染色體連鎖互換的基本機制。",
              keyPoints: [
                {
                  heading: "摩根果蠅實驗與性聯遺傳",
                  content:
                    "摩根以紅眼雌果蠅（X^R X^R）與白眼雄果蠅（X^r Y）雜交，F1 全為紅眼，F2 雖呈 3:1 但白眼全數出現在雄蠅；若行反交（白眼雌 × 紅眼雄）則 F1 即出現紅眼雌與白眼雄，證實眼色基因位於 X 染色體上，為染色體遺傳學說提供關鍵證據。",
                  formula: "正交 F2：紅眼雌(2) : 紅眼雄(1) : 白眼雄(1)｜反交 F1：紅眼雌 : 白眼雄 = 1 : 1",
                  svgCaption: "摩根果蠅紅眼/白眼正交與反交結果差異，證明基因位於 X 染色體",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="摩根果蠅性聯遺傳正反交示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u2-k1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="40" width="218" height="204" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.3"/><rect x="246" y="40" width="218" height="204" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.3"/><rect x="30" y="72" width="190" height="32" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/><rect x="30" y="126" width="190" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2"/><rect x="30" y="182" width="190" height="46" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/><line x1="125" y1="104" x2="125" y2="122" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b2-1-u2-k1-arr)"/><line x1="125" y1="158" x2="125" y2="178" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b2-1-u2-k1-arr)"/><rect x="260" y="72" width="190" height="32" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.2"/><rect x="260" y="126" width="190" height="38" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/><rect x="260" y="186" width="190" height="42" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.2"/><line x1="355" y1="104" x2="355" y2="122" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b2-1-u2-k1-arr)"/><line x1="355" y1="164" x2="355" y2="182" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b2-1-u2-k1-arr)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">摩根果蠅實驗：X 性聯遺傳正反交對照</text><text x="125" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">正交（紅眼雌 × 白眼雄）</text><text x="125" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">P：XᴿXᴿ × XʳY</text><text x="125" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">F1：全紅眼（XᴿXʳ、XᴿY）</text><text x="125" y="201" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">F2：紅雌2 : 紅雄1 : 白雄1</text><text x="125" y="218" text-anchor="middle" font-size="10" fill="#dc2626">白眼僅出現於雄蠅！</text><text x="355" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">反交（白眼雌 × 紅眼雄）</text><text x="355" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">P：XʳXʳ × XᴿY</text><text x="355" y="143" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">F1：紅眼雌 (XᴿXʳ)</text><text x="355" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">白眼雄 (XʳY) = 1 : 1</text><text x="355" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">正反交結果不同</text><text x="355" y="220" text-anchor="middle" font-size="10" fill="#2563eb">證實基因位於性染色體</text></g></svg>`
                },
                {
                  heading: "基因連鎖與減數分裂互換重組",
                  content:
                    "位於同一條染色體上的兩個基因稱為連鎖基因，減數分裂時傾向一起遺傳而偏離孟德爾獨立分配律（試交不再為 1:1:1:1）。在減數分裂第一前期（聯會），同源染色體的非姊妹染色分體若發生互換，便會產生少量的重組型配子，但重組型總比例恆不超過 50%。",
                  formula: "連鎖試交：親代型比例遠大於重組型（0% ≤ 互換率 ≤ 50%）",
                  svgCaption: "減數分裂四分體中非姊妹染色分體互換，產生親代型與重組型配子",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同源染色體連鎖與互換示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u2-k2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="34" y="68" width="12" height="140" rx="6" fill="#2563eb"/><rect x="54" y="68" width="12" height="140" rx="6" fill="#2563eb"/><rect x="86" y="68" width="12" height="140" rx="6" fill="#dc2626"/><rect x="106" y="68" width="12" height="140" rx="6" fill="#dc2626"/><line x1="136" y1="138" x2="176" y2="138" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-1-u2-k2-arr)"/><path d="M 196 68 L 196 208" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/><path d="M 216 68 L 216 140 L 244 166 L 244 208" fill="none" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/><path d="M 244 68 L 244 140 L 216 166 L 216 208" fill="none" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/><path d="M 264 68 L 264 208" stroke="#dc2626" stroke-width="9" stroke-linecap="round"/><line x1="286" y1="138" x2="322" y2="138" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-1-u2-k2-arr)"/><rect x="336" y="68" width="12" height="140" rx="6" fill="#2563eb"/><rect x="366" y="68" width="12" height="72" rx="5" fill="#2563eb"/><rect x="366" y="138" width="12" height="70" rx="5" fill="#dc2626"/><rect x="396" y="68" width="12" height="72" rx="5" fill="#dc2626"/><rect x="396" y="138" width="12" height="70" rx="5" fill="#2563eb"/><rect x="426" y="68" width="12" height="140" rx="6" fill="#dc2626"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">減數分裂聯會互換與重組型配子形成</text><text x="76" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">聯會四分體</text><text x="230" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">非姊妹分體互換</text><text x="387" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">4 種配子結果</text><text x="24" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">A</text><text x="24" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">B</text><text x="128" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">a</text><text x="128" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">b</text><text x="342" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">AB</text><text x="372" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">Ab</text><text x="402" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">aB</text><text x="432" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">ab</text><text x="387" y="244" text-anchor="middle" font-size="10" fill="#475569">中間兩者為重組型（比例較少）</text></g></svg>`
                }
              ],
              quickCheck:
                "一次減數分裂中若發生一次單互換，4 個配子中只有 2 個是重組型、另 2 個仍是親代型，因此兩基因間互換率上限為 50%。"
            },
            standard: {
              focus: "利用試交數據推算互換率與染色體遺傳圖譜，並掌握大腸桿菌乳糖操縱組的負回饋調控。",
              keyPoints: [
                {
                  heading: "互換率計算與染色體圖距（cM）",
                  content:
                    "將雙異型合子（AaBb）與雙隱性個體（aabb）進行試交，可直接由子代性狀比例讀出配子比例。定義互換率（RF）為重組型子代佔總子代的百分比；1% 的互換率定為 1 個圖譜單位（1 cM，厘摩）。當兩基因距離越遠，發生互換的機率越高。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mtext>RF</mtext><mo>(</mo><mo>%</mo><mo>)</mo><mo>=</mo><mfrac><mtext>重組型子代數</mtext><mtext>總子代數</mtext></mfrac><mo>&#xD7;</mo><mn>100</mn><mo>%</mo><mo>=</mo><mtext>圖距 (cM)</mtext></math>`,
                  svgCaption: "由兩兩基因間互換率（A-B=12%、B-C=8%、A-C=20%）建構線性染色體圖譜",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="染色體遺傳圖譜與圖距示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u2-k3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="34" y="114" width="412" height="16" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="88" cy="122" r="9" fill="#dc2626"/><circle cx="268" cy="122" r="9" fill="#059669"/><circle cx="388" cy="122" r="9" fill="#7c3aed"/><line x1="88" y1="90" x2="268" y2="90" stroke="#dc2626" stroke-width="2"/><line x1="88" y1="84" x2="88" y2="96" stroke="#dc2626" stroke-width="2"/><line x1="268" y1="84" x2="268" y2="96" stroke="#dc2626" stroke-width="2"/><line x1="268" y1="90" x2="388" y2="90" stroke="#059669" stroke-width="2"/><line x1="388" y1="84" x2="388" y2="96" stroke="#059669" stroke-width="2"/><line x1="88" y1="168" x2="388" y2="168" stroke="#7c3aed" stroke-width="2.2"/><line x1="88" y1="162" x2="88" y2="174" stroke="#7c3aed" stroke-width="2.2"/><line x1="388" y1="162" x2="388" y2="174" stroke="#7c3aed" stroke-width="2.2"/><rect x="44" y="198" width="392" height="44" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">染色體遺傳圖譜建構（1% 互換率 = 1 cM）</text><text x="88" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">基因 A</text><text x="268" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">基因 B</text><text x="388" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">基因 C</text><text x="178" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">12 cM (RF = 12%)</text><text x="328" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">8 cM (RF = 8%)</text><text x="238" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">總圖距 A–C = 20 cM（B 位於 A 與 C 之間）</text><text x="240" y="216" text-anchor="middle" font-size="11" fill="#334155">判定順序口訣：距離最大者（A、C）位居兩端，其餘基因依加總關係置中</text><text x="240" y="234" text-anchor="middle" font-size="10" fill="#64748b">註：若兩基因相距甚遠，實測互換率因雙互換抵銷而略小於兩段加總</text></g></svg>`
                },
                {
                  heading: "原核生物乳糖操縱組（Lac operon）調控",
                  content:
                    "大腸桿菌的乳糖操縱組包含啟動子（P）、操縱區（O）與三個結構基因（lacZ、lacY、lacA），由上游調節基因（lacI）持續表現抑制子蛋白。無乳糖時，具活性的抑制子緊密結合於操縱區，阻擋 RNA 聚合酶前進（關閉轉錄）；有乳糖時，異乳糖作為誘導物結合抑制子使其失活脫落，RNA 聚合酶得以轉錄分解乳糖的酵素群。",
                  formula: "無乳糖：抑制子結合 O 區（OFF）｜有乳糖：誘導物去活化抑制子（ON）",
                  svgCaption: "大腸桿菌乳糖操縱組在無乳糖（關閉）與有乳糖（開啟）時的分子開關示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="乳糖操縱組開關調控示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u2-k4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="38" width="448" height="98" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/><rect x="16" y="148" width="448" height="98" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.3"/><line x1="34" y1="100" x2="446" y2="100" stroke="#334155" stroke-width="3"/><rect x="44" y="88" width="46" height="24" rx="4" fill="#e2e8f0" stroke="#475569"/><rect x="112" y="88" width="42" height="24" rx="4" fill="#dbeafe" stroke="#2563eb"/><rect x="160" y="88" width="42" height="24" rx="4" fill="#fee2e2" stroke="#dc2626"/><rect x="208" y="88" width="186" height="24" rx="4" fill="#f1f5f9" stroke="#64748b"/><rect x="166" y="64" width="30" height="24" rx="6" fill="#dc2626"/><line x1="34" y1="208" x2="446" y2="208" stroke="#334155" stroke-width="3"/><rect x="44" y="196" width="46" height="24" rx="4" fill="#e2e8f0" stroke="#475569"/><rect x="112" y="196" width="42" height="24" rx="4" fill="#dbeafe" stroke="#2563eb"/><rect x="160" y="196" width="42" height="24" rx="4" fill="#dcfce7" stroke="#16a34a"/><rect x="208" y="196" width="186" height="24" rx="4" fill="#bbf7d0" stroke="#15803d"/><circle cx="133" cy="182" r="11" fill="#059669"/><line x1="146" y1="182" x2="376" y2="182" stroke="#059669" stroke-width="2.2" marker-end="url(#bio-b2-1-u2-k4-arr)"/><rect x="386" y="162" width="30" height="20" rx="6" fill="#94a3b8"/><circle cx="422" cy="172" r="6" fill="#f59e0b"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">原核生物乳糖操縱組（Lac operon）誘導調控</text><text x="84" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">無乳糖：關閉 (OFF)</text><text x="67" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">lacI</text><text x="133" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">P</text><text x="181" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">O</text><text x="301" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">lacZ / lacY / lacA（無轉錄）</text><text x="266" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">抑制子卡住 O 區，阻擋聚合酶</text><text x="84" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">有乳糖：開啟 (ON)</text><text x="67" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">lacI</text><text x="133" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">P</text><text x="181" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">O</text><text x="301" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">lacZ / lacY / lacA（轉錄 mRNA）</text><text x="268" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">RNA 聚合酶順利轉錄</text><text x="412" y="158" text-anchor="middle" font-size="9" fill="#b45309">異乳糖去活化</text></g></svg>`
                }
              ],
              quickCheck:
                "若 lacI 基因突變導致無法合成抑制子，或操縱區 O 突變使抑制子無法結合，則不論有無乳糖，乳糖操縱組都會持續開啟（組成型表現）。"
            },
            advanced: {
              focus: "掌握真核表觀遺傳與選擇性剪接調控層次，並運用三點測交分析雙互換與干擾係數。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 真核表觀遺傳與選擇性 RNA 剪接",
                  content:
                    "真核生物在不改變 DNA 鹼基序列的前提下，可透過「組蛋白乙醯化」（中和正電使染色質鬆散成為常染色質，促進轉錄）與「DNA 胞嘧啶甲基化」（招募抑制因子使染色質緊縮，關閉轉錄）進行表觀遺傳調控；轉錄後亦可藉「選擇性剪接」保留不同外顯子組合，使單一基因編碼多種蛋白質異構體。",
                  formula: "組蛋白乙醯化 → 轉錄活化｜DNA 甲基化 → 轉錄靜默｜單一基因 → 多種 mRNA",
                  svgCaption: "左：表觀遺傳染色質鬆緊開關；右：同一 pre-mRNA 經選擇性剪接產生兩種成熟 mRNA",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="表觀遺傳與選擇性剪接示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u2-k5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="40" width="218" height="204" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><rect x="246" y="40" width="218" height="204" rx="8" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.3"/><circle cx="72" cy="106" r="13" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/><circle cx="96" cy="106" r="13" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/><circle cx="120" cy="106" r="13" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/><line x1="48" y1="106" x2="146" y2="106" stroke="#7f1d1d" stroke-width="2"/><circle cx="62" cy="186" r="12" fill="#86efac" stroke="#16a34a" stroke-width="1.5"/><circle cx="118" cy="186" r="12" fill="#86efac" stroke="#16a34a" stroke-width="1.5"/><circle cx="174" cy="186" r="12" fill="#86efac" stroke="#16a34a" stroke-width="1.5"/><line x1="40" y1="186" x2="206" y2="186" stroke="#15803d" stroke-width="2"/><rect x="266" y="84" width="36" height="22" rx="3" fill="#2563eb"/><rect x="314" y="84" width="36" height="22" rx="3" fill="#16a34a"/><rect x="362" y="84" width="36" height="22" rx="3" fill="#ea580c"/><rect x="410" y="84" width="36" height="22" rx="3" fill="#7c3aed"/><line x1="302" y1="95" x2="314" y2="95" stroke="#475569" stroke-width="2"/><line x1="350" y1="95" x2="362" y2="95" stroke="#475569" stroke-width="2"/><line x1="398" y1="95" x2="410" y2="95" stroke="#475569" stroke-width="2"/><rect x="274" y="148" width="40" height="20" rx="3" fill="#2563eb"/><rect x="316" y="148" width="40" height="20" rx="3" fill="#16a34a"/><rect x="358" y="148" width="40" height="20" rx="3" fill="#7c3aed"/><rect x="274" y="198" width="40" height="20" rx="3" fill="#2563eb"/><rect x="316" y="198" width="40" height="20" rx="3" fill="#ea580c"/><rect x="358" y="198" width="40" height="20" rx="3" fill="#7c3aed"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">真核基因表現調控：表觀遺傳與選擇性剪接</text><text x="125" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">表觀遺傳修飾</text><text x="178" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">DNA 甲基化</text><text x="178" y="120" text-anchor="middle" font-size="10" fill="#b91c1c">緊縮關閉</text><text x="125" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">組蛋白乙醯化（染色質鬆散開啟）</text><text x="125" y="222" text-anchor="middle" font-size="10" fill="#475569">不改變 DNA 鹼基序列</text><text x="355" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">選擇性 RNA 剪接</text><text x="284" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">E1</text><text x="332" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">E2</text><text x="380" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">E3</text><text x="428" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">E4</text><text x="355" y="128" text-anchor="middle" font-size="10" fill="#475569">切除內含子並選留外顯子</text><text x="426" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">蛋白 A</text><text x="426" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">蛋白 B</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 三點測交、雙互換與染色體干擾",
                  content:
                    "對三對連鎖基因（如 A、B、C）行三點測交時，子代會分為 4 對互補表型：數量最多者為親代型，數量最少者為雙互換型（DCO）；將 DCO 與親代型比較，唯一被單獨翻轉的基因即位於中央。計算兩側圖距時必須將 DCO 納入兩側單互換中。若實測 DCO 頻率小於兩側 RF 相乘的期望值，稱具正干擾（I > 0）。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>C</mi><mo>=</mo><mfrac><msub><mtext>DCO</mtext><mtext>實測</mtext></msub><msub><mtext>DCO</mtext><mtext>期望</mtext></msub></mfrac><mo>,</mo><mspace width="0.8em"/><mi>I</mi><mo>=</mo><mn>1</mn><mo>-</mo><mi>C</mi></math>`,
                  svgCaption: "三點測交定位法則：比對親代型與數量最少的雙互換型，立即找出居中基因",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三點測交與雙互換定位圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u2-k6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="26" y="46" width="428" height="72" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><line x1="60" y1="74" x2="210" y2="74" stroke="#2563eb" stroke-width="4"/><line x1="60" y1="98" x2="210" y2="98" stroke="#dc2626" stroke-width="4"/><path d="M 104 74 L 116 98 M 116 74 L 104 98" stroke="#7c3aed" stroke-width="2"/><path d="M 164 74 L 176 98 M 176 74 L 164 98" stroke="#7c3aed" stroke-width="2"/><line x1="226" y1="86" x2="262" y2="86" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-1-u2-k6-arr)"/><line x1="278" y1="74" x2="322" y2="74" stroke="#2563eb" stroke-width="4"/><line x1="322" y1="74" x2="378" y2="74" stroke="#dc2626" stroke-width="4"/><line x1="378" y1="74" x2="424" y2="74" stroke="#2563eb" stroke-width="4"/><line x1="278" y1="98" x2="322" y2="98" stroke="#dc2626" stroke-width="4"/><line x1="322" y1="98" x2="378" y2="98" stroke="#2563eb" stroke-width="4"/><line x1="378" y1="98" x2="424" y2="98" stroke="#dc2626" stroke-width="4"/><rect x="26" y="136" width="428" height="106" rx="8" fill="#eff6ff" stroke="#93c5fd" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">三點測交：雙互換（DCO）翻轉中間基因</text><text x="80" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">A</text><text x="140" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">B</text><text x="196" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">C</text><text x="80" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">a</text><text x="140" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">b</text><text x="196" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">c</text><text x="300" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">A</text><text x="350" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">b</text><text x="402" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">C</text><text x="300" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">a</text><text x="350" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">B</text><text x="402" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">c</text><text x="240" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">三點測交計算規則</text><text x="240" y="182" text-anchor="middle" font-size="11" fill="#1e293b">1. 數量最少者（AbC / aBc）為雙互換，單獨變號的 B/b 必居中央</text><text x="240" y="204" text-anchor="middle" font-size="11" fill="#1e293b">2. RF(A-B) = (SCO₁ + DCO) / 總數；RF(B-C) = (SCO₂ + DCO) / 總數</text><text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">3. 期望 DCO = RF₁ × RF₂ × 總數；干擾值 I = 1 − (實測/期望)</text></g></svg>`
                }
              ],
              quickCheck:
                "三點測交算兩端點間距離時，直接相加兩段圖距（RF1 + RF2）比只看端點重組準確，因為雙互換會把端點基因換回親代組合而被漏算。"
            }
          },
          confusions: [
            {
              title: "獨立分配 vs 不完全連鎖 vs 完全連鎖（AaBb × aabb 試交）",
              compareTable: {
                headers: ["遺傳類型", "基因位置", "試交子代比例", "互換率 RF"],
                rows: [
                  ["獨立分配", "不同對同源染色體", "1 : 1 : 1 : 1", "表觀 50%"],
                  ["不完全連鎖", "同條染色體，相距適中", "兩多兩少（親代型 > 重組型）", "0% < RF < 50%"],
                  ["完全連鎖", "同條染色體且極為接近（或雄果蠅無互換）", "僅 2 種親代型（1 : 1）", "0%"]
                ]
              },
              trapAlert:
                "常考陷阱：若兩基因位於同一條染色體上但相距非常遙遠（≥ 50 cM），因多次互換使重組率趨近 50%，單靠兩點試交表現會與獨立分配無法區分！"
            },
            {
              title: "乳糖操縱組（誘導型）vs 色胺酸操縱組（抑制型）",
              compareTable: {
                headers: ["比較項目", "乳糖操縱組（Lac）", "色胺酸操縱組（Trp）"],
                rows: [
                  ["代謝類型", "分解代謝（異化作用）", "合成代謝（同化作用）"],
                  ["預設狀態", "關閉（抑制子天生具活性）", "開啟（抑制子天生無活性）"],
                  ["小分子效應物", "異乳糖（誘導物）使抑制子失活", "色胺酸（共同抑制子）活化抑制子"],
                  ["調控結果", "有受質才開啟分解", "終產物過多時關閉合成"]
                ]
              },
              trapAlert:
                "常考陷阱：兩者皆屬於「負調控」（抑制子結合 O 區即阻斷轉錄），差別在於小分子是讓抑制子「失活」還是「活化」。"
            }
          ],
          questions: [
            {
              id: "bio-b2-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "若果蠅白眼為 X 染色體隱性性狀，將純品系白眼雌果蠅與紅眼雄果蠅雜交，其 F1 子代的表型比例應為何？",
              options: [
                { label: "A", text: "雌雄皆全為紅眼" },
                { label: "B", text: "雌蠅全為紅眼，雄蠅全為白眼" },
                { label: "C", text: "雌蠅全為白眼，雄蠅全為紅眼" },
                { label: "D", text: "雌雄皆為紅眼與白眼各半" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：寫出親代基因型：白眼雌（X^r X^r）× 紅眼雄（X^R Y）。",
                  "步驟 2：雌子代得父本 X^R 與母本 X^r 為 X^R X^r（紅眼）；雄子代得母本 X^r 與父本 Y 為 X^r Y（白眼）。"
                ],
                conceptBasis: "性聯遺傳具交叉遺傳特性：母本隱性 X 必傳給所有兒子，父本顯性 X 必傳給所有女兒。",
                optionAnalysis: {
                  A: "錯誤原因：此為正交（紅眼雌 × 白眼雄）的 F1 結果，非本題反交結果。",
                  B: "正確原因：F1 雌蠅全為 X^R X^r 紅眼，雄蠅全為 X^r Y 白眼。",
                  C: "錯誤原因：將父母本性染色體傳遞對象顛倒。",
                  D: "錯誤原因：親代皆為同型合子／半合子，F1 不會出現同性別內分離。"
                }
              }
            },
            {
              id: "bio-b2-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "將某雙異型合子植物（AaBb）與雙隱性個體（aabb）進行試交，得到 1000 株子代：AaBb 420 株、aabb 420 株、Aabb 80 株、aaBb 80 株。請問 A 與 B 兩基因的互換率為何？",
              options: [
                { label: "A", text: "8%" },
                { label: "B", text: "16%" },
                { label: "C", text: "42%" },
                { label: "D", text: "84%" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：識別重組型為數量較少的 Aabb（80）與 aaBb（80），合計 160 株。",
                  "步驟 2：互換率 RF = (160 / 1000) × 100% = 16%。"
                ],
                conceptBasis: "互換率等於全部重組型子代數除以總子代數之百分比。",
                optionAnalysis: {
                  A: "錯誤原因：僅計入單一種重組型（80/1000），漏加另一互補重組型。",
                  B: "正確原因：(80 + 80) / 1000 × 100% = 16%，圖距為 16 cM。",
                  C: "錯誤原因：誤取單一種親代型比例 420/1000。",
                  D: "錯誤原因：84% 為親代型總比例而非重組型互換率。"
                }
              }
            },
            {
              id: "bio-b2-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "已知某生物同條染色體上三基因 P、Q、R 的兩兩互換率分別為：P–Q 為 14%、Q–R 為 6%、P–R 為 8%。則此三基因在染色體上的正確排列順序為何？",
              options: [
                { label: "A", text: "P — R — Q" },
                { label: "B", text: "P — Q — R" },
                { label: "C", text: "Q — P — R" },
                { label: "D", text: "無法從兩點互換率推斷順序" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：找出圖距最大者 P–Q = 14 cM，故 P 與 Q 位於兩端。",
                  "步驟 2：檢驗 8 cM (P–R) + 6 cM (R–Q) = 14 cM，故 R 位於 P 與 Q 之間。"
                ],
                conceptBasis: "線性染色體上三基因圖距滿足兩小段之和近似等於最大段距離。",
                optionAnalysis: {
                  A: "正確原因：P–R (8) + R–Q (6) = P–Q (14)，順序為 P—R—Q（或 Q—R—P）。",
                  B: "錯誤原因：若 Q 居中，則 P–R 應為 14 + 6 = 20%，與題意 8% 不符。",
                  C: "錯誤原因：若 P 居中，則 Q–R 應為 14 + 8 = 22%，與題意 6% 不符。",
                  D: "錯誤原因：三組兩兩圖距恰可唯一決定中間基因位置。"
                }
              }
            },
            {
              id: "bio-b2-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "在大腸桿菌的乳糖操縱組中，若培養基內「不含葡萄糖但富含乳糖」，此時操縱組的調控狀態為何？",
              options: [
                { label: "A", text: "抑制子緊密結合於操縱區，阻斷結構基因轉錄" },
                { label: "B", text: "異乳糖結合啟動子直接取代 RNA 聚合酶進行轉錄" },
                { label: "C", text: "異乳糖結合抑制子使其構形改變脫離操縱區，結構基因高效轉錄" },
                { label: "D", text: "調節基因 lacI 停止表現，不再轉錄抑制子 mRNA" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：乳糖進入細胞轉化為異乳糖，作為誘導物與抑制子結合。",
                  "步驟 2：抑制子失活脫離 O 區，且無葡萄糖時 cAMP-CAP 複合體促進啟動子活化，使轉錄高效進行。"
                ],
                conceptBasis: "乳糖操縱組在有乳糖時由異乳糖解除抑制子阻斷，啟動 lacZ/Y/A 轉錄。",
                optionAnalysis: {
                  A: "錯誤原因：抑制子結合 O 區阻斷轉錄是「無乳糖」時的狀態。",
                  B: "錯誤原因：異乳糖結合對象為抑制子蛋白，而非 DNA 啟動子，也不能取代聚合酶。",
                  C: "正確原因：異乳糖使抑制子失活脫落，解除對 RNA 聚合酶的阻擋。",
                  D: "錯誤原因：lacI 為組成型表現基因，無論有無乳糖皆持續產生抑制子蛋白。"
                }
              }
            },
            {
              id: "bio-b2-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "某大腸桿菌突變株無論培養基中是否加入乳糖，皆會持續大量表現 β-半乳糖苷酶（lacZ 產物）。下列何種突變最可能造成此現象？",
              options: [
                { label: "A", text: "啟動子（P）發生缺失突變，使 RNA 聚合酶無法結合" },
                { label: "B", text: "lacZ 結構基因發生無義突變，提早出現終止密碼子" },
                { label: "C", text: "抑制子蛋白突變導致其永遠無法與異乳糖結合" },
                { label: "D", text: "操縱區（O）發生突變，使抑制子蛋白無法與之結合" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：持續表現代表「煞車失靈」（抑制子無法卡住 O 區）。",
                  "步驟 2：操縱區突變（O^c）或 lacI 缺失導致抑制子無法結合 O 區，皆會造成組成型表現。"
                ],
                conceptBasis: "操縱區 O 喪失結合抑制子能力時，RNA 聚合酶將不受阻擋地持續轉錄。",
                optionAnalysis: {
                  A: "錯誤原因：啟動子失效會使基因「永遠無法表現」，而非持續表現。",
                  B: "錯誤原因：lacZ 提早終止只會產生截短無功能蛋白。",
                  C: "錯誤原因：抑制子無法結合異乳糖（超級抑制子）會使其永久鎖死 O 區，導致無法表現。",
                  D: "正確原因：抑制子無法結合突變的 O 區，使操縱組呈現組成型持續開啟。"
                }
              }
            },
            {
              id: "bio-b2-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "人體的肝細胞與神經細胞擁有完全相同的核 DNA 序列，卻合成截然不同的蛋白質並展現不同功能，其最主要原因為何？",
              options: [
                { label: "A", text: "細胞分化過程中，不同組織會永久刪除不需要的染色體片段" },
                { label: "B", text: "肝細胞僅保留原核型操縱組進行調控" },
                { label: "C", text: "不同組織細胞使用不同的遺傳密碼表進行轉譯" },
                { label: "D", text: "不同細胞內表現特定組合的轉錄因子與表觀遺傳修飾，導致基因差異性表現" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：多細胞生物體細胞一般保有完整基因組（基因組等效性）。",
                  "步驟 2：細胞分化源於特定轉錄因子、染色質修飾與轉錄後調控所造成的差異性基因表現。"
                ],
                conceptBasis: "相同基因組藉由精細的轉錄調控與表觀遺傳實現組織專一性表現。",
                optionAnalysis: {
                  A: "錯誤原因：絕大多數體細胞分化不刪除基因，複製羊實驗即證實核基因組完整。",
                  B: "錯誤原因：真核細胞不以原核操縱組方式調控多數基因。",
                  C: "錯誤原因：同一物種不同體細胞皆使用同一套通用遺傳密碼。",
                  D: "正確原因：特定轉錄因子與表觀修飾決定各細胞開啟或關閉哪些基因。"
                }
              }
            },
            {
              id: "bio-b2-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分子調控",
              stem: "[超綱延伸] 關於真核生物的表觀遺傳調控與轉錄後修飾，下列敘述何者正確？",
              options: [
                { label: "A", text: "組蛋白尾部乙醯化會中和離胺酸正電，使核小體與 DNA 結合變鬆散而促進轉錄" },
                { label: "B", text: "啟動子區 CpG 島的高度 DNA 甲基化通常會大幅活化該基因的轉錄" },
                { label: "C", text: "選擇性剪接會改變基因組 DNA 的鹼基序列以產生多種蛋白質" },
                { label: "D", text: "所有表觀遺傳標記皆無法在細胞有絲分裂過程中傳遞給子細胞" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：DNA 帶負電、組蛋白富含帶正電的離胺酸／精胺酸；乙醯化中和正電減弱靜電吸引，染色質開放。",
                  "步驟 2：CpG 島高度甲基化抑制轉錄；選擇性剪接僅作用於 pre-mRNA 不改 DNA。"
                ],
                conceptBasis: "組蛋白乙醯化（HAT）促轉錄，DNA 甲基化抑轉錄，且部分表觀標記可隨分裂維持。",
                optionAnalysis: {
                  A: "正確原因：乙醯化減弱組蛋白與 DNA 結合力，開放染色質利於轉錄因子結合。",
                  B: "錯誤原因：啟動子 CpG 島高度甲基化通常導致基因靜默（關閉轉錄）。",
                  C: "錯誤原因：選擇性剪接發生於 pre-mRNA 加工階段，不改變 DNA 序列。",
                  D: "錯誤原因：DNA 甲基化等表觀標記可經由維持型甲基轉移酶在有絲分裂中複製傳遞。"
                }
              }
            },
            {
              id: "bio-b2-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 三點測交",
              stem: "[超綱延伸] 某三點測交實驗（共 1000 隻子代）已確認基因順序為 A–B–C，其中 A–B 單互換合計 90 隻、B–C 單互換合計 190 隻、雙互換合計 10 隻，其餘 710 隻為親代型。請問該區段的染色體干擾值（I）為何？",
              options: [
                { label: "A", text: "0.0" },
                { label: "B", text: "0.2" },
                { label: "C", text: "0.5" },
                { label: "D", text: "0.8" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算兩區段互換率：RF(A–B) = (90 + 10) / 1000 = 0.10；RF(B–C) = (190 + 10) / 1000 = 0.20。",
                  "步驟 2：期望雙互換數 = 0.10 × 0.20 × 1000 = 20 隻。",
                  "步驟 3：併發係數 C = 實測 DCO / 期望 DCO = 10 / 20 = 0.5；干擾值 I = 1 − C = 1 − 0.5 = 0.5。"
                ],
                conceptBasis: "三點測交計算各段 RF 須加上 DCO，再由 C = 實測/期望 與 I = 1 − C 求干擾值。",
                optionAnalysis: {
                  A: "錯誤原因：I = 0 表示實測 DCO 等於期望 DCO（20 隻），與實測 10 隻不符。",
                  B: "錯誤原因：計算期望 DCO 時若漏加雙互換或誤算比例易得此誤值。",
                  C: "正確原因：期望 20 隻、實測 10 隻，C = 0.5，故 I = 1 − 0.5 = 0.5。",
                  D: "錯誤原因：誤將 C 當作 0.2（例如錯把期望 DCO 算成 50 隻）。"
                }
              }
            }
          ]
        },

        // ==================== Ch3: b2-1-u3 ====================
        {
          id: "b2-1-u3",
          gradeId: "b2",
          gradeLabel: "高二",
          semesterId: "b2-1",
          semesterLabel: "二上",
          bookLabel: "選修生物I",
          track: "選修I",
          code: "Ch3",
          title: "生物技術、基因編輯與現代分子醫學",
          subtitle: "限制酶與重組 DNA、PCR 擴增、電泳圖譜、CRISPR-Cas9、mRNA 疫苗與單株抗體",
          examTags: ["分科必考", "PCR 與電泳", "CRISPR", "現代生技"],
          summary:
            "掌握重組 DNA 操作工具（限制酶、載體、連接酶）、PCR 體外指數擴增與凝膠電泳判讀，並深入理解 CRISPR-Cas9 基因編輯、mRNA 疫苗及單株抗體等前沿分子醫學技術。",
          lessons: {
            basic: {
              focus: "認識限制酶切位與重組 DNA 流程，並掌握 PCR 三步驟溫度循環與指數擴增特性。",
              keyPoints: [
                {
                  heading: "限制酶、黏性末端與重組 DNA",
                  content:
                    "限制酶（限制性內切酶）原為細菌防禦噬菌體的工具，能辨識雙股 DNA 上特定的「迴文序列」（如 EcoRI 辨識 5'-GAATTC-3'）並切斷磷酸二酯鍵，常產生互補的單股「黏性末端」。以同一限制酶切割外源基因與細菌質體載體後，黏性末端藉氫鍵配對，再以 DNA 連接酶修補骨架缺口即成重組 DNA。",
                  formula: "同一限制酶切割（產生互補黏性末端）→ 氫鍵配對 → DNA 連接酶形成磷酸二酯鍵",
                  svgCaption: "限制酶切割迴文序列產生黏性末端，並以 DNA 連接酶接合目標基因與質體",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="限制酶切割與重組DNA示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u3-k1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="20" y="42" width="440" height="86" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="20" y="144" width="440" height="100" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.3"/><path d="M 102 68 L 102 88 L 164 88 L 164 114" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/><circle cx="100" cy="196" r="32" fill="none" stroke="#2563eb" stroke-width="6"/><path d="M 122 173 A 32 32 0 0 1 122 219" fill="none" stroke="#f8fafc" stroke-width="8"/><line x1="176" y1="196" x2="226" y2="196" stroke="#dc2626" stroke-width="6"/><line x1="252" y1="196" x2="292" y2="196" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-1-u3-k1-arr)"/><circle cx="358" cy="196" r="32" fill="none" stroke="#2563eb" stroke-width="6"/><path d="M 380 173 A 32 32 0 0 1 380 219" fill="none" stroke="#dc2626" stroke-width="6"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">限制酶迴文切位與重組質體建構</text><text x="134" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">5'-G | A A T T C-3'</text><text x="134" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">3'-C T T A A | G-5'</text><text x="330" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">EcoRI 切開產生互補黏性末端</text><text x="330" y="102" text-anchor="middle" font-size="10" fill="#475569">單股 5'-AATT-3' 可與另一片段配對</text><text x="100" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">切開質體載體</text><text x="201" y="180" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">外源基因</text><text x="272" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">連接酶</text><text x="358" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">重組質體</text><text x="358" y="238" text-anchor="middle" font-size="10" fill="#475569">送入宿主菌篩選表現</text></g></svg>`
                },
                {
                  heading: "聚合酶連鎖反應（PCR）三步驟循環",
                  content:
                    "PCR 能在試管內快速大量擴增特定 DNA 片段，原料包含模板 DNA、一對專一性 DNA 引子、四種 dNTP 與耐熱 Taq DNA 聚合酶。每輪循環依序為：① 變性（約 95°C，加熱打斷氫鍵分離雙股）；② 黏合（約 55°C，引子與模板互補結合）；③ 延長（約 72°C，Taq 聚合酶沿 5'→3' 方向合成新股）。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>N</mi><mi>n</mi></msub><mo>=</mo><msub><mi>N</mi><mn>0</mn></msub><mo>&#xD7;</mo><msup><mn>2</mn><mi>n</mi></msup></math>`,
                  svgCaption: "PCR 單輪溫度循環曲線（變性 95°C → 黏合 55°C → 延長 72°C）與指數擴增",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PCR溫度循環示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u3-k2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><line x1="56" y1="214" x2="56" y2="44" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u3-k2-arr)"/><line x1="56" y1="214" x2="452" y2="214" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u3-k2-arr)"/><polyline points="72,72 154,72 184,164 268,164 294,118 394,118 424,72" fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linejoin="round"/><circle cx="112" cy="72" r="5" fill="#dc2626"/><circle cx="226" cy="164" r="5" fill="#d97706"/><circle cx="344" cy="118" r="5" fill="#059669"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">PCR 單一循環溫度控制（無需解旋酶）</text><text x="34" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">95°C</text><text x="34" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">72°C</text><text x="34" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">55°C</text><text x="112" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">1. 變性</text><text x="112" y="92" text-anchor="middle" font-size="10" fill="#475569">雙股氫鍵斷裂</text><text x="226" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">2. 黏合</text><text x="226" y="186" text-anchor="middle" font-size="10" fill="#475569">DNA 引子配對</text><text x="344" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">3. 延長</text><text x="344" y="138" text-anchor="middle" font-size="10" fill="#475569">Taq 沿 5'→3' 合成</text><text x="256" y="238" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">每循環理論加倍：N = N₀ × 2ⁿ（30 循環可擴增約 10⁹ 倍）</text></g></svg>`
                }
              ],
              quickCheck:
                "PCR 不需要解旋酶（靠 95°C 加熱分離雙股），也不需要引子酶（人工直接加入一對專一性 DNA 引子，而非細胞內的 RNA 引子）。"
            },
            standard: {
              focus: "判讀瓊脂糖凝膠電泳圖譜與限制酶切割條帶，並理解 CRISPR-Cas9 基因編輯的精準定位機制。",
              keyPoints: [
                {
                  heading: "凝膠電泳分離原理與限制酶圖譜判讀",
                  content:
                    "DNA 骨架上的磷酸基在中性緩衝液中帶負電，通電後會從負極（點樣孔）向正極移動。凝膠網孔如同分子篩，片段越短阻力越小、移動距離越遠（越靠近正極）。透過對照已知長度的標準分子量標記（DNA Ladder）及比較單酶切、雙酶切條帶，即可推算質體切位數量與相對位置。",
                  formula: "環狀質體有 k 個切位 → 切出 k 段｜線性 DNA 有 k 個切位 → 切出 k + 1 段",
                  svgCaption: "凝膠電泳條帶分布：DNA 帶負電向正極移動，小片段跑得快位於下方",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="瓊脂糖凝膠電泳圖譜示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u3-k3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="70" y="46" width="276" height="194" rx="8" fill="#1e293b" stroke="#475569" stroke-width="1.5"/><rect x="92" y="56" width="38" height="10" rx="2" fill="#94a3b8"/><rect x="154" y="56" width="38" height="10" rx="2" fill="#94a3b8"/><rect x="216" y="56" width="38" height="10" rx="2" fill="#94a3b8"/><rect x="278" y="56" width="38" height="10" rx="2" fill="#94a3b8"/><rect x="92" y="88" width="38" height="6" rx="2" fill="#38bdf8"/><rect x="92" y="122" width="38" height="6" rx="2" fill="#38bdf8"/><rect x="92" y="158" width="38" height="6" rx="2" fill="#38bdf8"/><rect x="92" y="196" width="38" height="6" rx="2" fill="#38bdf8"/><rect x="154" y="88" width="38" height="7" rx="2" fill="#4ade80"/><rect x="216" y="122" width="38" height="7" rx="2" fill="#fbbf24"/><rect x="216" y="158" width="38" height="7" rx="2" fill="#fbbf24"/><rect x="278" y="158" width="38" height="7" rx="2" fill="#f87171"/><rect x="278" y="196" width="38" height="7" rx="2" fill="#f87171"/><line x1="42" y1="68" x2="42" y2="218" stroke="#2563eb" stroke-width="2.2" marker-end="url(#bio-b2-1-u3-k3-arr)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">瓊脂糖凝膠電泳（負極 → 正極，短片段跑得遠）</text><text x="42" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">−</text><text x="42" y="236" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">+</text><text x="111" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Marker</text><text x="173" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">單切(5k)</text><text x="235" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">雙切</text><text x="297" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">三切</text><text x="360" y="94" text-anchor="start" font-size="11" font-weight="700" fill="#0284c7">5.0 kb（大片段）</text><text x="360" y="128" text-anchor="start" font-size="11" font-weight="700" fill="#0284c7">3.0 kb</text><text x="360" y="164" text-anchor="start" font-size="11" font-weight="700" fill="#0284c7">2.0 kb</text><text x="360" y="202" text-anchor="start" font-size="11" font-weight="700" fill="#0284c7">1.0 kb（小片段）</text></g></svg>`
                },
                {
                  heading: "CRISPR-Cas9 精準基因編輯原理",
                  content:
                    "CRISPR-Cas9 源自細菌的適應性免疫系統。人工設計的引導 RNA（gRNA）與 Cas9 核酸內切酶結合後，透過鹼基互補配對定位至目標 DNA 序列（旁須緊鄰 PAM 序列如 5'-NGG-3'），由 Cas9 切斷 DNA 雙股。細胞隨後啟動非同源末端接合（NHEJ，易造成移碼突變而剔除基因）或同源導引修復（HDR，依外源模板精準替換序列）。",
                  formula: "gRNA（導航定位）+ Cas9（雙股剪刀）→ NHEJ（基因剔除）或 HDR（精準修復）",
                  svgCaption: "gRNA 導引 Cas9 辨識 PAM 並切開目標雙股 DNA，誘發 NHEJ 或 HDR 修復",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CRISPR-Cas9 基因編輯機制示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u3-k4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><ellipse cx="220" cy="112" rx="116" ry="52" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><line x1="36" y1="98" x2="444" y2="98" stroke="#1e293b" stroke-width="3.2"/><line x1="36" y1="126" x2="444" y2="126" stroke="#1e293b" stroke-width="3.2"/><rect x="284" y="90" width="44" height="16" rx="3" fill="#f59e0b"/><path d="M 148 112 L 266 112 Q 290 112 290 86" fill="none" stroke="#dc2626" stroke-width="3.2"/><line x1="254" y1="84" x2="254" y2="140" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/><line x1="172" y1="168" x2="128" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u3-k4-arr)"/><line x1="268" y1="168" x2="312" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u3-k4-arr)"/><rect x="30" y="200" width="186" height="44" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/><rect x="264" y="200" width="186" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">CRISPR-Cas9 基因編輯系統與修復途徑</text><text x="150" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#4338ca">Cas9 內切酶</text><text x="202" y="144" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">gRNA 互補配對</text><text x="306" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff">PAM</text><text x="254" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">雙股切口</text><text x="123" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">NHEJ（易錯接合）</text><text x="123" y="235" text-anchor="middle" font-size="10" fill="#7f1d1d">造成基因剔除（Knockout）</text><text x="357" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">HDR（提供修復模板）</text><text x="357" y="235" text-anchor="middle" font-size="10" fill="#14532d">精準置換或插入基因</text></g></svg>`
                }
              ],
              quickCheck:
                "同一條環狀質體被限制酶切 2 刀會得到 2 個片段；若原本是線性 DNA 切 2 刀則會得到 3 個片段，電泳判讀務必先確認分子拓撲形狀！"
            },
            advanced: {
              focus: "深入理解 mRNA 疫苗的分子免疫機制與融合瘤單株抗體的篩選原理。",
              keyPoints: [
                {
                  heading: "[超綱延伸] mRNA 疫苗作用機制與 LNP 遞送",
                  content:
                    "mRNA 疫苗將編碼病原體抗原（如病毒棘蛋白）並經核苷修飾（如 N1-甲基假尿苷，降低過度發炎與提高穩定度）的 mRNA 包覆於脂質奈米顆粒（LNP）內。進入人體細胞質後，由宿主核糖體轉譯為抗原蛋白，經 MHC-I 與 MHC-II 呈現，同時誘發抗體（體液免疫）與胞毒型 T 細胞（細胞免疫）；mRNA 不會進入細胞核亦不嵌入宿主基因組。",
                  formula: "LNP-mRNA → 細胞質轉譯抗原 → MHC 呈現 → 誘發 B/T 細胞免疫記憶",
                  svgCaption: "mRNA 疫苗經 LNP 進入細胞質轉譯抗原，全程不進入細胞核",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="mRNA疫苗作用機制示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u3-k5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="128" y="44" width="332" height="198" rx="20" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/><circle cx="60" cy="128" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><path d="M 48 128 Q 54 120 60 128 T 72 128" fill="none" stroke="#dc2626" stroke-width="2.5"/><line x1="88" y1="128" x2="146" y2="128" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-1-u3-k5-arr)"/><ellipse cx="212" cy="128" rx="34" ry="20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><line x1="250" y1="128" x2="292" y2="128" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-1-u3-k5-arr)"/><polygon points="318,110 338,144 298,144" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"/><line x1="344" y1="128" x2="386" y2="128" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-1-u3-k5-arr)"/><rect x="392" y="102" width="54" height="52" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/><circle cx="212" cy="204" r="24" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">mRNA 疫苗：細胞質轉譯抗原與免疫活化</text><text x="60" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">LNP 包覆 mRNA</text><text x="212" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">核糖體轉譯</text><text x="318" y="164" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">病毒抗原蛋白</text><text x="419" y="124" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">MHC 呈現</text><text x="419" y="140" text-anchor="middle" font-size="10" fill="#6d28d9">活化 B / T</text><text x="212" y="208" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">細胞核</text><text x="348" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">mRNA 不入核、不改變基因組</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 融合瘤技術與單株抗體製備",
                  content:
                    "單一 B 細胞只能分泌針對特定抗原決定位的抗體但體外無法久活；骨髓瘤細胞具無限分裂能力但不產抗體。將兩者融合形成「融合瘤細胞」，置於 HAT 選擇培養基中淘汰未融合的骨髓瘤細胞，而未融合 B 細胞自然死亡，再經有限稀釋篩選出單一細胞株，即可大量生產高度專一的單株抗體（應用於快篩試劑與標靶藥物）。",
                  formula: "免疫 B 細胞（產抗體）＋ 骨髓瘤細胞（無限增殖）→ HAT 篩選 → 單株抗體",
                  svgCaption: "融合瘤技術流程：細胞融合、HAT 選擇篩選與單株抗體量產",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="單株抗體融合瘤製備流程圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-1-u3-k6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="20" y="54" width="110" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><rect x="20" y="144" width="110" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><line x1="132" y1="84" x2="174" y2="118" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u3-k6-arr)"/><line x1="132" y1="172" x2="174" y2="138" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-1-u3-k6-arr)"/><rect x="178" y="96" width="112" height="64" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><line x1="292" y1="128" x2="332" y2="128" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-1-u3-k6-arr)"/><rect x="336" y="88" width="124" height="80" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">融合瘤（Hybridoma）與單株抗體製備</text><text x="75" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">免疫 B 細胞</text><text x="75" y="98" text-anchor="middle" font-size="10" fill="#334155">產專一抗體／壽命短</text><text x="75" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">骨髓瘤細胞</text><text x="75" y="188" text-anchor="middle" font-size="10" fill="#334155">無限分裂／不產抗體</text><text x="234" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">融合瘤細胞</text><text x="234" y="142" text-anchor="middle" font-size="10" fill="#5b21b6">HAT 培養基篩選</text><text x="398" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">單株抗體量產</text><text x="398" y="134" text-anchor="middle" font-size="10" fill="#14532d">高純度、單一表位</text><text x="398" y="152" text-anchor="middle" font-size="10" fill="#14532d">快篩／癌症標靶</text><text x="240" y="232" text-anchor="middle" font-size="10" fill="#475569">HAT 篩選關鍵：阻斷從頭合成途徑，僅含 B 細胞補救酶的融合瘤能存活</text></g></svg>`
                }
              ],
              quickCheck:
                "多株抗體來自多群不同 B 細胞、辨識多個抗原決定位；單株抗體由單一融合瘤選殖而來，只精準辨識單一抗原決定位，交叉反應極低。"
            }
          },
          confusions: [
            {
              title: "體外 PCR 擴增 vs 細胞內 DNA 複製",
              compareTable: {
                headers: ["比較項目", "PCR 體外擴增", "細胞內 DNA 複製"],
                rows: [
                  ["雙股分離方式", "95°C 高溫變性", "解旋酶（Helicase）催化"],
                  ["引子種類", "人工合成單股 DNA 引子", "引子酶合成短鏈 RNA 引子"],
                  ["聚合酶", "耐熱 Taq DNA 聚合酶（無需每次補加）", "一般 DNA 聚合酶（不耐熱）"],
                  ["複製範圍", "僅限兩引子之間的目標區段", "整條染色體 DNA 完整複製"]
                ]
              },
              trapAlert:
                "常考陷阱：PCR 使用的是「DNA 引子」而非 RNA 引子，因此反應結束後不需要另行切除引子與修補缺口。"
            },
            {
              title: "分子生物常用酵素功能對照",
              compareTable: {
                headers: ["酵素名稱", "催化反應", "主要用途"],
                rows: [
                  ["限制酶（內切酶）", "切斷特定迴文序列的磷酸二酯鍵", "剪下外源基因、切開質體載體"],
                  ["DNA 連接酶", "催化相鄰核苷酸間形成磷酸二酯鍵", "接合黏性／平鈍末端形成重組 DNA"],
                  ["反轉錄酶", "以 RNA 為模板合成互補 DNA（cDNA）", "製作不含內含子的真核基因 cDNA、RT-PCR"]
                ]
              },
              trapAlert:
                "常考陷阱：細菌缺乏真核剪接體，若要讓大腸桿菌表現人類胰島素，須使用反轉錄酶由成熟 mRNA 合成的 cDNA，而非直接切取含內含子的基因組 DNA！"
            }
          ],
          questions: [
            {
              id: "bio-b2-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "在建構重組質體的實驗中，科學家常以「同一種限制酶」分別切割外源基因與質體載體，其主要目的為何？",
              options: [
                { label: "A", text: "確保外源基因與質體產生互補的黏性末端以利配對接合" },
                { label: "B", text: "讓限制酶同時發揮 DNA 連接酶功能直接封合缺口" },
                { label: "C", text: "將外源基因內的所有內含子一併切除" },
                { label: "D", text: "使質體轉變為線性且永久無法在細菌內複製" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：同一限制酶辨識相同迴文序列並產生相同互補的單股黏性末端。",
                  "步驟 2：外源基因與質體的黏性末端可藉鹼基配對暫時結合，再由 DNA 連接酶形成共價鍵。"
                ],
                conceptBasis: "同一限制酶切割可產生互補黏性末端，大幅提高重組接合效率。",
                optionAnalysis: {
                  A: "正確原因：互補黏性末端可藉氫鍵配對，供後續 DNA 連接酶封合。",
                  B: "錯誤原因：限制酶僅負責切割磷酸二酯鍵，封合必須仰賴 DNA 連接酶。",
                  C: "錯誤原因：內含子切除由真核剪接體負責，非限制酶功能。",
                  D: "錯誤原因：重組後會再度閉合為環狀質體並保留複製起點 ori，可在菌內複製。"
                }
              }
            },
            {
              id: "bio-b2-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "進行聚合酶連鎖反應（PCR）時，反應管中「不需要」加入下列何種物質？",
              options: [
                { label: "A", text: "四種去氧核糖核苷三磷酸（dNTP）" },
                { label: "B", text: "解旋酶（Helicase）與引子酶（Primase）" },
                { label: "C", text: "一對針對目標序列設計的 DNA 引子" },
                { label: "D", text: "耐熱的 Taq DNA 聚合酶" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：PCR 靠 95°C 高溫直接打斷氫鍵，無需解旋酶。",
                  "步驟 2：PCR 直接加入人工合成 DNA 引子，無需引子酶。"
                ],
                conceptBasis: "PCR 試劑僅需模板 DNA、DNA 引子、dNTP、耐熱 DNA 聚合酶與緩衝液（含 Mg²⁺）。",
                optionAnalysis: {
                  A: "錯誤原因：dNTP 是合成新 DNA 股不可或缺的原料。",
                  B: "正確原因：高溫取代解旋酶，人工 DNA 引子取代引子酶，故皆不需加入。",
                  C: "錯誤原因：Taq DNA 聚合酶需要 3'-OH 起點，必須加入專一性引子。",
                  D: "錯誤原因：耐熱聚合酶可承受反覆 95°C 變性不失活，為 PCR 核心酵素。"
                }
              }
            },
            {
              id: "bio-b2-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗判讀",
              stem: "一個全長 6.0 kb 的環狀質體經限制酶 EcoRI 完全切割後，進行瓊脂糖凝膠電泳，結果在膠片上看到 4.0 kb 與 2.0 kb 兩條清晰的亮帶。若另取同一質體改用 EcoRI 與 HindIII 雙酶切，電泳結果顯示 3.0 kb、2.0 kb 與 1.0 kb 三條帶。下列推論何者正確？",
              options: [
                { label: "A", text: "該質體上共有 1 個 EcoRI 切位與 2 個 HindIII 切位" },
                { label: "B", text: "該質體上共有 2 個 EcoRI 切位，且 HindIII 切位位於 2.0 kb 片段內" },
                { label: "C", text: "該質體上共有 2 個 EcoRI 切位與 1 個 HindIII 切位，且 HindIII 將 4.0 kb 片段切為 3.0 kb 與 1.0 kb" },
                { label: "D", text: "電泳時 4.0 kb 片段比 1.0 kb 片段更靠近正極" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：環狀質體經 EcoRI 單切產生 2 段（4.0 kb + 2.0 kb = 6.0 kb），故有 2 個 EcoRI 切位。",
                  "步驟 2：加入 HindIII 後，2.0 kb 條帶維持不變，而 4.0 kb 條帶消失並拆成 3.0 kb 與 1.0 kb，代表有 1 個 HindIII 切位落在 4.0 kb 片段內。"
                ],
                conceptBasis: "環狀 DNA 切點數等於片段數；雙酶切比對消失與新增的條帶即可定位第二種限制酶。",
                optionAnalysis: {
                  A: "錯誤原因：環狀質體 1 個切位只會產生 1 條 6.0 kb 線性帶，不會有 2 條帶。",
                  B: "錯誤原因：雙酶切後 2.0 kb 帶仍在，消失的是 4.0 kb 帶，故 HindIII 切在 4.0 kb 區段內。",
                  C: "正確原因：2 個 EcoRI 切位與 1 個 HindIII 切位恰產生 3.0、2.0、1.0 kb 三段。",
                  D: "錯誤原因：片段越大阻力越大、跑越慢，4.0 kb 應比 1.0 kb 更靠近負極點樣孔。"
                }
              }
            },
            {
              id: "bio-b2-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "關於 CRISPR-Cas9 基因編輯系統的運作原理，下列敘述何者正確？",
              options: [
                { label: "A", text: "Cas9 蛋白本身能不靠 RNA 輔助即自動辨識任意目標基因序列" },
                { label: "B", text: "引導 RNA（gRNA）負責與目標 DNA 互補配對定位，Cas9 則執行雙股切割" },
                { label: "C", text: "NHEJ 修復途徑必須仰賴外源同源 DNA 模板才能完成修復" },
                { label: "D", text: "CRISPR-Cas9 系統最初是在人類免疫細胞中發現的抗病毒機制" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：gRNA 透過鹼基互補引導 Cas9 複合體至目標 DNA 與 PAM 序列處。",
                  "步驟 2：Cas9 切斷雙股後，NHEJ 直接接合（無需模板、易出錯），HDR 才需同源模板。"
                ],
                conceptBasis: "CRISPR-Cas9 源自原核生物免疫系統，由 gRNA 導航、Cas9 切割。",
                optionAnalysis: {
                  A: "錯誤原因：Cas9 的目標專一性完全取決於所攜帶的 gRNA 序列（外加 PAM 序列辨識）。",
                  B: "正確原因：gRNA 負責序列導航，Cas9 負責切開雙股 DNA。",
                  C: "錯誤原因：需要外源同源模板的是 HDR（同源導引修復），NHEJ 不需模板。",
                  D: "錯誤原因：CRISPR-Cas9 最初發現於細菌與古菌抵禦噬菌體的防禦機制。"
                }
              }
            },
            {
              id: "bio-b2-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "若欲利用大腸桿菌大量生產人類胰島素，科學家通常從人類胰島 β 細胞萃取成熟 mRNA，再以反轉錄酶合成 cDNA 後才接入質體，而不直接切取人類核基因組 DNA 接入質體。其最主要原因為何？",
              options: [
                { label: "A", text: "人類核 DNA 與細菌 DNA 的鹼基配對規則不同" },
                { label: "B", text: "大腸桿菌的核糖體無法辨識人類基因轉錄出的起始密碼子 AUG" },
                { label: "C", text: "大腸桿菌缺乏剪接體，無法切除真核基因組 DNA 中的內含子" },
                { label: "D", text: "cDNA 比核 DNA 更容易被大腸桿菌的限制酶完全降解" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：真核基因含內含子（introns），成熟 mRNA 已完成剪接僅剩外顯子。",
                  "步驟 2：大腸桿菌為原核生物，不具剪接體，唯有輸入無內含子的 cDNA 才能正確轉譯出人類蛋白。"
                ],
                conceptBasis: "原核宿主無法處理真核內含子，故跨物種表現真核蛋白須使用 cDNA。",
                optionAnalysis: {
                  A: "錯誤原因：所有生物的 DNA 鹼基配對規則（A-T、G-C）皆相同。",
                  B: "錯誤原因：遺傳密碼具通用性，大腸桿菌核糖體可辨識 AUG 並轉譯正確序列。",
                  C: "正確原因：大腸桿菌缺乏剪接體，若含內含子會轉譯出錯誤胺基酸序列。",
                  D: "錯誤原因：選用 cDNA 的目的是去除內含子，而非讓它被降解。"
                }
              }
            },
            {
              id: "bio-b2-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "若初始試管中僅有 5 個目標雙股 DNA 分子，經理想狀態下 6 個循環的 PCR 反應後，理論上目標 DNA 總分子數應為多少個？",
              options: [
                { label: "A", text: "30 個" },
                { label: "B", text: "64 個" },
                { label: "C", text: "160 個" },
                { label: "D", text: "320 個" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：套用 PCR 指數擴增公式 N = N0 × 2^n。",
                  "步驟 2：代入 N0 = 5、n = 6：N = 5 × 2^6 = 5 × 64 = 320 個。"
                ],
                conceptBasis: "PCR 每循環使雙股模板數加倍，呈現 2^n 指數成長。",
                optionAnalysis: {
                  A: "錯誤原因：誤用線性乘法 5 × 6 = 30。",
                  B: "錯誤原因：僅算出 2^6 = 64 而忘記乘以初始分子數 5。",
                  C: "錯誤原因：誤將循環數代成 n − 1 = 5，得出 5 × 32 = 160。",
                  D: "正確原因：5 × 2^6 = 5 × 64 = 320 個。"
                }
              }
            },
            {
              id: "bio-b2-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分子醫學",
              stem: "[超綱延伸] 關於現代 mRNA 疫苗（如新冠病毒棘蛋白 mRNA 疫苗）的設計與作用機制，下列敘述何者正確？",
              options: [
                { label: "A", text: "mRNA 須先進入人體細胞核反轉錄為 DNA 後，才能開始合成病毒抗原" },
                { label: "B", text: "mRNA 疫苗內含完整且具複製能力的減毒活病毒顆粒" },
                { label: "C", text: "注射 mRNA 疫苗僅能誘發 B 細胞產生抗體，完全無法活化 T 細胞免疫" },
                { label: "D", text: "以脂質奈米顆粒（LNP）包覆 mRNA 可避免其被體液 RNase 降解並協助進入細胞質" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：裸露 mRNA 極易被 RNase 分解且帶負電難穿透細胞膜，須仰賴 LNP 保護與遞送。",
                  "步驟 2：進入細胞質即直接轉譯抗原蛋白，不入核、不含活病毒，並同時刺激體液與細胞免疫。"
                ],
                conceptBasis: "LNP 遞送與核苷修飾是 mRNA 疫苗能安全穩定於細胞質表現抗原的關鍵。",
                optionAnalysis: {
                  A: "錯誤原因：mRNA 直接於細胞質由核糖體轉譯，不進入細胞核亦不反轉錄。",
                  B: "錯誤原因：mRNA 疫苗不含任何完整病毒，僅含單一抗原蛋白的編碼序列。",
                  C: "錯誤原因：細胞內生合成的抗原可經 MHC-I 呈現，有效活化胞毒型 T 細胞。",
                  D: "正確原因：LNP 保護 mRNA 免於降解並促進細胞內吞釋放至細胞質。"
                }
              }
            },
            {
              id: "bio-b2-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 單株抗體",
              stem: "[超綱延伸] 在單株抗體製備過程中，科學家將免疫小鼠的脾臟 B 細胞與骨髓瘤細胞融合後，置於 HAT 選擇培養基中培養。下列關於融合瘤與 HAT 篩選的敘述何者正確？",
              options: [
                { label: "A", text: "未融合的骨髓瘤細胞因缺乏核苷酸補救途徑酵素而在 HAT 培養基中死亡，僅融合瘤可存活增殖" },
                { label: "B", text: "未融合的 B 細胞在 HAT 培養基中能無限分裂並持續分泌抗體" },
                { label: "C", text: "單株抗體能同時辨識同一抗原分子上十餘種不同的抗原決定位" },
                { label: "D", text: "骨髓瘤細胞提供專一性抗體基因，B 細胞提供無限增殖能力" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：HAT 中的胺基蝶呤（Aminopterin）阻斷 DNA 從頭合成途徑；骨髓瘤細胞突變株缺乏補救途徑酵素（HGPRT⁻）故死亡。",
                  "步驟 2：融合瘤同時繼承 B 細胞的 HGPRT⁺（可在 HAT 存活）與骨髓瘤的無限增殖能力。"
                ],
                conceptBasis: "HAT 選擇培養基專門淘汰未融合骨髓瘤細胞，保留同時具備產抗體與無限分裂能力的融合瘤。",
                optionAnalysis: {
                  A: "正確原因：骨髓瘤細胞無法利用補救途徑而死，未融合 B 細胞自然老化死亡，唯有融合瘤存活。",
                  B: "錯誤原因：正常 B 細胞體外分裂次數有限，很快會自然凋亡。",
                  C: "錯誤原因：辨識多種抗原決定位是「多株抗體」，單株抗體只辨識單一決定位。",
                  D: "錯誤原因：角色顛倒，B 細胞提供抗體基因，骨髓瘤提供無限增殖能力。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "b2-2",
      semesterLabel: "二下",
      bookTitle: "選修生物 II：植物的構造、運輸、生殖與調控",
      units: [
        // ==================== Ch4: b2-2-u1 ====================
        {
          id: "b2-2-u1",
          gradeId: "b2",
          gradeLabel: "高二",
          semesterId: "b2-2",
          semesterLabel: "二下",
          bookLabel: "選修生物II",
          track: "選修II",
          code: "Ch4",
          title: "植物組織、根莖葉構造與次級生長",
          subtitle: "分生與基本組織、單雙子葉根莖葉解剖、維管束形成層、年輪與樹皮",
          examTags: ["分科必考", "選修生物 II", "植物解剖", "次級生長"],
          summary:
            "建立植物四大組織與功能分工，比較單雙子葉植物根莖葉的橫切解剖特徵，並深入掌握雙子葉木本植物維管束形成層與木栓形成層所驅動的次級生長與年輪形成。",
          lessons: {
            basic: {
              focus: "辨識植物主要組織類型與細胞特徵，並區分單子葉與雙子葉根莖維管束排列差異。",
              keyPoints: [
                {
                  heading: "植物組織系統與細胞結構特徵",
                  content:
                    "維管束植物由分生組織分化為三大組織系統：表皮組織（保護、具角質層與氣孔）、基本組織（薄壁細胞具光合與儲藏功能；厚角細胞具不均勻增厚初生壁支撐幼嫩器官；厚壁細胞成熟後死亡並具木質化次生壁）與維管束組織（木質部導管／假導管運水，成熟時死亡；韌皮部篩管與伴細胞為活細胞，運養分）。",
                  formula: "活細胞：薄壁、厚角、篩管（無核）、伴細胞｜死細胞：厚壁、導管、假導管、木栓",
                  svgCaption: "基本組織（薄壁、厚角、厚壁）與維管束（木質部導管、韌皮部篩管＋伴細胞）對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="植物主要組織與細胞結構示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u1-k1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="42" width="104" height="196" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.3"/><rect x="130" y="42" width="104" height="196" rx="8" fill="#ffffff" stroke="#fcd34d" stroke-width="1.3"/><rect x="244" y="42" width="104" height="196" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/><rect x="358" y="42" width="106" height="196" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/><polygon points="68,84 96,100 96,132 68,148 40,132 40,100" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><polygon points="182,84 210,100 210,132 182,148 154,132 154,100" fill="#fef3c7" stroke="#b45309" stroke-width="4.5"/><rect x="272" y="84" width="48" height="68" rx="4" fill="#fee2e2" stroke="#b91c1c" stroke-width="5"/><rect x="284" y="96" width="24" height="44" rx="2" fill="#ffffff"/><rect x="376" y="84" width="30" height="68" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="412" y="84" width="34" height="68" rx="4" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/><line x1="412" y1="118" x2="446" y2="118" stroke="#4f46e5" stroke-width="2" stroke-dasharray="3,2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">植物四大常見組織細胞壁與活死狀態對照</text><text x="68" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">薄壁細胞</text><text x="68" y="176" text-anchor="middle" font-size="10" fill="#334155">初生壁薄／活細胞</text><text x="68" y="196" text-anchor="middle" font-size="10" fill="#166534">光合、儲藏、癒合</text><text x="182" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">厚角細胞</text><text x="182" y="176" text-anchor="middle" font-size="10" fill="#334155">角落增厚／活細胞</text><text x="182" y="196" text-anchor="middle" font-size="10" fill="#92400e">支撐幼嫩莖葉柄</text><text x="296" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">厚壁細胞</text><text x="296" y="176" text-anchor="middle" font-size="10" fill="#334155">木質次生壁／死細胞</text><text x="296" y="196" text-anchor="middle" font-size="10" fill="#991b1b">堅硬支撐（纖維）</text><text x="411" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">維管束組織</text><text x="391" y="172" text-anchor="middle" font-size="10" fill="#1d4ed8">導管(死)</text><text x="430" y="172" text-anchor="middle" font-size="10" fill="#4338ca">篩管(活)</text><text x="411" y="196" text-anchor="middle" font-size="10" fill="#334155">運水／運養分</text><text x="240" y="226" text-anchor="middle" font-size="10" fill="#475569">篩管成熟後無細胞核，其代謝與裝載仰賴相鄰有核「伴細胞」協助</text></g></svg>`
                },
                {
                  heading: "單子葉與雙子葉植物根莖橫切解剖對比",
                  content:
                    "雙子葉根中央由初生木質部呈星狀（輻射狀）排列，無髓；單子葉根中央具明顯的髓，木質部與韌皮部相間環狀排列於中柱外圍。雙子葉莖的維管束呈單環排列（外韌內木，中間夾形成層）；單子葉莖的維管束則散生於基本組織中，無形成層且無皮層與髓之明確界線。",
                  formula: "雙子葉：根無髓（星狀木質部）、莖維管束環狀｜單子葉：根有髓、莖維管束散生",
                  svgCaption: "單子葉與雙子葉植物根部及莖部橫切面維管束排列對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="單雙子葉根莖橫切面比較圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u1-k2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="40" width="218" height="206" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.3"/><rect x="246" y="40" width="218" height="206" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/><circle cx="74" cy="134" r="44" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/><circle cx="74" cy="134" r="20" fill="#ffffff" stroke="#b45309" stroke-width="1.5"/><path d="M 74 118 L 74 150 M 58 134 L 90 134" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/><circle cx="176" cy="134" r="44" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/><circle cx="176" cy="104" r="6" fill="#dc2626"/><circle cx="176" cy="164" r="6" fill="#dc2626"/><circle cx="146" cy="134" r="6" fill="#dc2626"/><circle cx="206" cy="134" r="6" fill="#dc2626"/><circle cx="155" cy="113" r="6" fill="#dc2626"/><circle cx="197" cy="113" r="6" fill="#dc2626"/><circle cx="155" cy="155" r="6" fill="#dc2626"/><circle cx="197" cy="155" r="6" fill="#dc2626"/><circle cx="176" cy="134" r="28" fill="none" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="3,2"/><circle cx="304" cy="134" r="44" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><circle cx="304" cy="134" r="22" fill="#dbeafe" stroke="#b45309" stroke-width="1.5"/><circle cx="304" cy="118" r="4" fill="#dc2626"/><circle cx="304" cy="150" r="4" fill="#dc2626"/><circle cx="288" cy="134" r="4" fill="#dc2626"/><circle cx="320" cy="134" r="4" fill="#dc2626"/><circle cx="406" cy="134" r="44" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><circle cx="390" cy="116" r="4.5" fill="#dc2626"/><circle cx="420" cy="112" r="4.5" fill="#dc2626"/><circle cx="404" cy="136" r="4.5" fill="#dc2626"/><circle cx="384" cy="146" r="4.5" fill="#dc2626"/><circle cx="426" cy="144" r="4.5" fill="#dc2626"/><circle cx="406" cy="162" r="4.5" fill="#dc2626"/><circle cx="412" cy="122" r="4.5" fill="#dc2626"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">雙子葉與單子葉植物根、莖橫切面比較</text><text x="125" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">雙子葉植物</text><text x="74" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">雙子葉根</text><text x="74" y="216" text-anchor="middle" font-size="10" fill="#475569">木質部星狀、無髓</text><text x="176" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">雙子葉莖</text><text x="176" y="216" text-anchor="middle" font-size="10" fill="#475569">維管束環狀、具形成層</text><text x="355" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">單子葉植物</text><text x="304" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">單子葉根</text><text x="304" y="216" text-anchor="middle" font-size="10" fill="#475569">中央有髓、維管束環列</text><text x="406" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">單子葉莖</text><text x="406" y="216" text-anchor="middle" font-size="10" fill="#475569">維管束散生、無形成層</text></g></svg>`
                }
              ],
              quickCheck:
                "口訣記憶：「雙根無髓星木中，單根有髓環相間；雙莖環排具形成，單莖散生不分明」。"
            },
            standard: {
              focus: "掌握葉片剖面構造與維管束方向，並理解木本雙子葉植物維管束形成層與年輪成因。",
              keyPoints: [
                {
                  heading: "雙子葉植物葉片剖面與氣孔分布",
                  content:
                    "雙子葉葉片自上而下依序為：角質層、上表皮（多無葉綠體）、柵狀葉肉（排列緊密、葉綠體最多）、海綿葉肉（細胞間隙大，利於 CO2 與水氣擴散）、下表皮（氣孔與含葉綠體的保衛細胞較多）。葉脈維管束由莖延伸而來，故「上木質部、下韌皮部」。",
                  formula: "葉脈方向：上方為木質部、下方為韌皮部｜表皮細胞無葉綠體，保衛細胞有葉綠體",
                  svgCaption: "雙子葉植物葉片橫切面：柵狀／海綿葉肉、上木下韌葉脈與下表皮氣孔",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雙子葉植物葉片橫切面示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u1-k3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="34" y="48" width="290" height="8" rx="3" fill="#fde047"/><rect x="34" y="56" width="290" height="22" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/><rect x="42" y="78" width="28" height="54" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/><rect x="74" y="78" width="28" height="54" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/><rect x="106" y="78" width="28" height="54" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/><rect x="138" y="78" width="28" height="54" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/><rect x="260" y="78" width="28" height="54" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/><rect x="292" y="78" width="28" height="54" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="1.2"/><circle cx="212" cy="136" r="38" fill="#ffffff" stroke="#b45309" stroke-width="2"/><path d="M 184 134 A 28 28 0 0 1 240 134 Z" fill="#fca5a5" stroke="#dc2626" stroke-width="1.5"/><path d="M 184 138 A 28 28 0 0 0 240 138 Z" fill="#93c5fd" stroke="#2563eb" stroke-width="1.5"/><circle cx="64" cy="158" r="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/><circle cx="106" cy="170" r="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/><circle cx="148" cy="158" r="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/><circle cx="280" cy="166" r="14" fill="#bbf7d0" stroke="#15803d" stroke-width="1.2"/><rect x="34" y="196" width="102" height="22" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/><ellipse cx="146" cy="207" rx="10" ry="12" fill="#16a34a"/><ellipse cx="174" cy="207" rx="10" ry="12" fill="#16a34a"/><rect x="184" y="196" width="140" height="22" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">雙子葉植物葉片解剖構造（上木質部、下韌皮部）</text><text x="344" y="58" text-anchor="start" font-size="10" font-weight="700" fill="#b45309">角質層（防散水）</text><text x="344" y="76" text-anchor="start" font-size="10" fill="#334155">上表皮（無葉綠體）</text><text x="344" y="108" text-anchor="start" font-size="10" font-weight="700" fill="#15803d">柵狀葉肉（葉綠體多）</text><text x="344" y="140" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">葉脈：上木質／下韌皮</text><text x="344" y="172" text-anchor="start" font-size="10" font-weight="700" fill="#166534">海綿葉肉（氣室大）</text><text x="344" y="210" text-anchor="start" font-size="10" fill="#334155">下表皮與保衛細胞</text><text x="212" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">木質部</text><text x="212" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">韌皮部</text><text x="160" y="240" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">氣孔（保衛細胞具葉綠體）</text></g></svg>`
                },
                {
                  heading: "維管束形成層、次級生長與年輪",
                  content:
                    "木本雙子葉植物莖與根可藉由側生分生組織（維管束形成層）進行加粗的「次級生長」：形成層向內分裂產生次級木質部（構成木材），向外分裂產生次級韌皮部。春夏氣候溫暖濕潤時新生的「早材（春材）」細胞大、壁薄、色淺；秋冬乾冷時新生的「晚材（秋材）」細胞小、壁厚、色深，兩者交界形成明顯的年輪。",
                  formula: "莖由內而外：髓 → 初木 → 舊次木 → 新次木 → 維管束形成層 → 新次韌 → 舊次韌 → 皮層 → 周皮",
                  svgCaption: "木本雙子葉莖次級生長：早材（淺寬）與晚材（深窄）交替構成年輪",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="維管束形成層與年輪形成示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u1-k4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><circle cx="150" cy="142" r="96" fill="#78350f" stroke="#451a03" stroke-width="2"/><circle cx="150" cy="142" r="84" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.5"/><circle cx="150" cy="142" r="74" fill="#fef3c7" stroke="#16a34a" stroke-width="3"/><circle cx="150" cy="142" r="56" fill="#fde68a" stroke="#92400e" stroke-width="4"/><circle cx="150" cy="142" r="34" fill="#fef3c7" stroke="#92400e" stroke-width="4"/><circle cx="150" cy="142" r="14" fill="#d6d3d1" stroke="#78716c" stroke-width="1.5"/><line x1="224" y1="142" x2="278" y2="142" stroke="#16a34a" stroke-width="1.8"/><line x1="238" y1="108" x2="278" y2="108" stroke="#1d4ed8" stroke-width="1.5"/><line x1="240" y1="76" x2="278" y2="76" stroke="#78350f" stroke-width="1.5"/><line x1="202" y1="176" x2="278" y2="176" stroke="#92400e" stroke-width="1.5"/><line x1="162" y1="210" x2="278" y2="210" stroke="#78716c" stroke-width="1.5"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">木本雙子葉莖次級生長與年輪結構</text><text x="284" y="80" text-anchor="start" font-size="11" font-weight="700" fill="#78350f">周皮（木栓層＋木栓形成層）</text><text x="284" y="112" text-anchor="start" font-size="11" font-weight="700" fill="#1d4ed8">次級韌皮部（樹皮內層）</text><text x="284" y="146" text-anchor="start" font-size="11" font-weight="700" fill="#15803d">維管束形成層（內木外韌）</text><text x="284" y="180" text-anchor="start" font-size="11" font-weight="700" fill="#92400e">次級木質部（淺＝早材、深＝晚材）</text><text x="284" y="214" text-anchor="start" font-size="11" fill="#475569">越靠近形成層的次級木質部越年輕</text><text x="284" y="236" text-anchor="start" font-size="10" fill="#64748b">心材(老木不運水) vs 邊材(運水)</text></g></svg>`
                }
              ],
              quickCheck:
                "最年輕的次級木質部與最年輕的次級韌皮部都緊鄰「維管束形成層」；因此次級木質部是由內往外越來越年輕，次級韌皮部則是由外往內越來越年輕！"
            },
            advanced: {
              focus: "剖析根部內皮層卡氏帶的選擇性把關功能，以及樹皮組成與環狀剝皮致死的生理機制。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 根部內皮層卡氏帶與徑向運輸篩檢",
                  content:
                    "水分與無機鹽自根毛進入皮層可循兩條途徑：① 質體外途徑（經細胞壁與細胞間隙，速度快但無選擇性）；② 共質體途徑（穿過細胞膜與原生質絲，具選擇性）。當抵達內皮層時，細胞壁上的「卡氏帶」（含疏水性木栓質）完全封死質體外途徑，迫使所有水分與離子必須穿透內皮層細胞膜，實現根部對礦物質吸收的精準把關。",
                  formula: "皮層（質體外＋共質體）→ 內皮層卡氏帶阻斷質體外 → 強制改走共質體進入中柱木質部",
                  svgCaption: "根部徑向運輸路徑：卡氏帶（紅）阻斷質體外途徑，迫使溶質穿透內皮層細胞膜",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="根部卡氏帶與共質體質體外途徑圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u1-k5-blu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="bio-b2-2-u1-k5-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="26" y="64" width="64" height="130" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/><rect x="98" y="64" width="128" height="130" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><rect x="234" y="64" width="76" height="130" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="268" y="60" width="10" height="138" rx="3" fill="#dc2626"/><rect x="318" y="64" width="136" height="130" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><path d="M 38 92 L 262 92 L 262 128 L 418 128" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="6,3" marker-end="url(#bio-b2-2-u1-k5-blu)"/><path d="M 38 158 L 418 158" fill="none" stroke="#059669" stroke-width="2.8" marker-end="url(#bio-b2-2-u1-k5-grn)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">根部內皮層卡氏帶對徑向水分與離子吸收的把關</text><text x="58" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">表皮</text><text x="162" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">皮層細胞</text><text x="272" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">內皮層</text><text x="386" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">周鞘與木質部</text><text x="162" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">質體外途徑（細胞壁）</text><text x="162" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">共質體途徑（原生質絲）</text><text x="273" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">卡氏帶（木栓質阻隔）</text><text x="240" y="238" text-anchor="middle" font-size="10" fill="#475569">質體外途徑在卡氏帶被迫穿過細胞膜轉入共質體，同時防止中柱溶質逆漏</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 樹皮組成、木栓形成層與環狀剝皮",
                  content:
                    "植物學上「樹皮（Bark）」指維管束形成層以外的所有組織，包含次級韌皮部、皮層（若尚存）與周皮（木栓形成層向外產生的木栓層、向內產生的綠皮層）。對木本植物實施環狀剝皮（剝除至維管束形成層外側）會切斷韌皮部，使葉片光合產物無法運至根部，先在切口上方形成膨大癒傷瘤，最終因根部耗盡養分死亡而導致整株枯萎。",
                  formula: "樹皮 ＝ 次級韌皮部 ＋ 周皮（木栓層＋木栓形成層＋綠皮層）｜木材 ＝ 次級木質部",
                  svgCaption: "環狀剝皮切斷韌皮部導致養分累積於切口上方，木質部水分運輸初期仍可維持",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="環狀剝皮與樹皮構造示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u1-k6-blu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="bio-b2-2-u1-k6-org" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="86" y="46" width="84" height="196" rx="4" fill="#fde68a" stroke="#92400e" stroke-width="1.5"/><rect x="66" y="46" width="20" height="72" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/><rect x="170" y="46" width="20" height="72" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/><rect x="66" y="168" width="20" height="74" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/><rect x="170" y="168" width="20" height="74" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.2"/><ellipse cx="66" cy="112" rx="12" ry="14" fill="#fdba74" stroke="#ea580c" stroke-width="1.8"/><ellipse cx="190" cy="112" rx="12" ry="14" fill="#fdba74" stroke="#ea580c" stroke-width="1.8"/><line x1="128" y1="224" x2="128" y2="62" stroke="#2563eb" stroke-width="2.6" marker-end="url(#bio-b2-2-u1-k6-blu)"/><line x1="76" y1="56" x2="76" y2="96" stroke="#ea580c" stroke-width="2.2" marker-end="url(#bio-b2-2-u1-k6-org)"/><rect x="236" y="54" width="224" height="180" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">環狀剝皮（去樹皮與韌皮部）之生理效應</text><text x="128" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">木質部水分</text><text x="128" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">仍可向上運</text><text x="348" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">環狀剝皮時序變化</text><text x="250" y="108" text-anchor="start" font-size="10" font-weight="700" fill="#ea580c">1. 韌皮部中斷：蔗糖無法下行</text><text x="250" y="132" text-anchor="start" font-size="10" fill="#334155">2. 切口上方累積養分膨大成瘤</text><text x="250" y="156" text-anchor="start" font-size="10" fill="#1d4ed8">3. 初期葉片仍靠木質部得水存活</text><text x="250" y="180" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">4. 根部飢餓死亡 → 吸水停止</text><text x="250" y="204" text-anchor="start" font-size="10" font-weight="700" fill="#b91c1c">5. 最終整株缺水枯萎死亡</text></g></svg>`
                }
              ],
              quickCheck:
                "樹幹中心中空的百年老樹依然能存活，是因為中空處是已無運輸功能的「心材」，而外圍的「邊材（年輕次級木質部）」與「樹皮（次級韌皮部）」仍保持完整。"
            }
          },
          confusions: [
            {
              title: "單子葉植物 vs 雙子葉植物營養器官解剖對照",
              compareTable: {
                headers: ["構造部位", "雙子葉植物", "單子葉植物"],
                rows: [
                  ["根部中柱", "木質部星狀居中，無髓", "中央有明顯髓，木質與韌皮相間環列"],
                  ["莖部維管束", "環狀排列，具維管束形成層", "散生排列，無維管束形成層"],
                  ["葉脈與氣孔", "網狀脈；氣孔多集中於下表皮", "平行脈；上下表皮氣孔常分布均勻"],
                  ["次級生長", "木本種具顯著次級生長與年輪", "一般無典型次級生長與年輪"]
                ]
              },
              trapAlert:
                "常考陷阱：雙子葉「根」沒有髓，雙子葉「莖」才有髓；單子葉「根」有髓，單子葉「莖」反而無明確皮層與髓分界，切勿混淆！"
            },
            {
              title: "木質部（導管／假導管）vs 韌皮部（篩管＋伴細胞）",
              compareTable: {
                headers: ["比較項目", "木質部導管／假導管", "韌皮部篩管"],
                rows: [
                  ["成熟細胞狀態", "死細胞（僅留木質化次生壁）", "活細胞（無細胞核，具篩板與原生質）"],
                  ["伴隨輔助細胞", "無伴細胞", "緊鄰具核的伴細胞（負責裝載與代謝）"],
                  ["運輸物質與方向", "水分與無機鹽；單向向上", "蔗糖與胺基酸等有機物；雙向（供源→儲庫）"],
                  ["主要驅動力", "蒸散拉力（負壓張力）與根壓", "滲透壓差造成的壓力流（正壓）"]
                ]
              },
              trapAlert:
                "常考陷阱：篩管細胞雖然成熟後失去細胞核與液泡，但仍保有細胞膜與細胞質，屬於「活細胞」！"
            }
          ],
          questions: [
            {
              id: "bio-b2-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "在光學顯微鏡下觀察某植物器官的橫切面，發現維管束散生分布於整個橫切面中，且無明顯的維管束形成層與皮層分界。此標本最可能取自下列何者？",
              options: [
                { label: "A", text: "玉米（單子葉植物）的莖" },
                { label: "B", text: "玉米（單子葉植物）的根" },
                { label: "C", text: "向日葵（雙子葉植物）的莖" },
                { label: "D", text: "榕樹（雙子葉植物）的根" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：維管束散生且無形成層為單子葉植物「莖」的典型特徵。",
                  "步驟 2：玉米屬單子葉植物，故標本為玉米的莖。"
                ],
                conceptBasis: "單子葉莖維管束散生；雙子葉莖環狀；雙子葉根木質部星狀；單子葉根中央有髓且維管束環列。",
                optionAnalysis: {
                  A: "正確原因：單子葉植物莖的維管束散生於基本組織中，無形成層。",
                  B: "錯誤原因：單子葉根的維管束位於中柱呈環狀排列，並非散生。",
                  C: "錯誤原因：雙子葉莖的維管束呈單環排列且具形成層。",
                  D: "錯誤原因：雙子葉根的初生木質部位於中央呈星狀排列。"
                }
              }
            },
            {
              id: "bio-b2-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "關於被子植物成熟組織細胞的存活狀態與構造特徵，下列敘述何者正確？",
              options: [
                { label: "A", text: "木質部導管細胞成熟後仍保有細胞核，可主動運輸水分" },
                { label: "B", text: "韌皮部篩管細胞成熟後雖無細胞核，但仍為活細胞，需由伴細胞協助維持代謝" },
                { label: "C", text: "表皮細胞皆富含大量葉綠體以進行主要的光合作用" },
                { label: "D", text: "厚壁組織細胞成熟後為活細胞，僅具極薄初生細胞壁" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：木質部導管與厚壁細胞成熟後均為死細胞。",
                  "步驟 2：篩管成熟後退化細胞核但保留細胞膜與細胞質，屬活細胞並依賴伴細胞。"
                ],
                conceptBasis: "篩管為無核活細胞，導管與厚壁為木質化死細胞，一般表皮細胞不含葉綠體（僅保衛細胞含之）。",
                optionAnalysis: {
                  A: "錯誤原因：導管成熟後原生質分解成為中空死細胞，運輸水分不耗能。",
                  B: "正確原因：篩管為活細胞且藉原生質絲與有核伴細胞相連維持機能。",
                  C: "錯誤原因：陸生植物一般表皮細胞不含葉綠體，僅保衛細胞含葉綠體。",
                  D: "錯誤原因：厚壁細胞具木質化加厚次生壁且成熟後死亡。"
                }
              }
            },
            {
              id: "bio-b2-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "比較木本雙子葉植物莖橫切面的同心環構造，由「最外側」往「最內側」的正確排列順序為何？",
              options: [
                { label: "A", text: "木栓層 → 維管束形成層 → 次級韌皮部 → 次級木質部 → 髓" },
                { label: "B", text: "木栓層 → 次級木質部 → 維管束形成層 → 次級韌皮部 → 髓" },
                { label: "C", text: "木栓層 → 次級韌皮部 → 維管束形成層 → 次級木質部 → 髓" },
                { label: "D", text: "次級韌皮部 → 木栓層 → 維管束形成層 → 髓 → 次級木質部" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：最外層保護構造為周皮的木栓層。",
                  "步驟 2：維管束形成層向外產生次級韌皮部、向內產生次級木質部，最中央為髓。"
                ],
                conceptBasis: "木本雙子葉莖由外而內：木栓層 → 木栓形成層 → 次級韌皮部 → 維管束形成層 → 次級木質部 → 髓。",
                optionAnalysis: {
                  A: "錯誤原因：次級韌皮部應位於維管束形成層外側而非內側。",
                  B: "錯誤原因：木質部與韌皮部位置顛倒（莖為內木外韌）。",
                  C: "正確原因：完全符合由外而內的解剖層次。",
                  D: "錯誤原因：木栓層位於最外，髓位於最中央。"
                }
              }
            },
            {
              id: "bio-b2-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "關於溫帶地區多年生木本雙子葉植物樹幹「年輪」的形成與特性，下列敘述何者正確？",
              options: [
                { label: "A", text: "年輪主要由次級韌皮部隨季節交替形成" },
                { label: "B", text: "秋冬形成的晚材細胞體積大、細胞壁薄且顏色較淺" },
                { label: "C", text: "在熱帶雨林全年雨量與溫度均勻的環境中，樹木年輪通常最清晰" },
                { label: "D", text: "春夏形成的早材導管孔徑大、壁薄色淺，與前一年度秋冬深色晚材形成明顯交界" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：年輪位於「次級木質部」。",
                  "步驟 2：春夏生長旺（早材：大而薄、色淺）；秋冬生長緩（晚材：小而厚、色深）。"
                ],
                conceptBasis: "季節溫濕度差異造成維管束形成層所產次級木質部細胞大小與壁厚交替，形成年輪。",
                optionAnalysis: {
                  A: "錯誤原因：年輪是次級木質部（木材）的結構，非次級韌皮部。",
                  B: "錯誤原因：早材與晚材特徵顛倒，晚材應為細胞小、壁厚、色深。",
                  C: "錯誤原因：全年氣候無季節變化的熱帶雨林樹木往往缺乏明顯年輪。",
                  D: "正確原因：早材淺寬、晚材深窄交替，交界線即為肉眼所見年輪線。"
                }
              }
            },
            {
              id: "bio-b2-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗判讀",
              stem: "將一株雙子葉植物葉片進行徒手切片，於顯微鏡下觀察中肋（主葉脈）橫切面，下列觀察結果何者正確？",
              options: [
                { label: "A", text: "靠近上表皮一側為柵狀葉肉，葉脈中較靠近上表皮的是木質部" },
                { label: "B", text: "靠近上表皮一側為海綿葉肉，葉脈中較靠近上表皮的是韌皮部" },
                { label: "C", text: "上表皮與下表皮均佈滿葉綠體，且氣孔僅存在於上表皮" },
                { label: "D", text: "葉片維管束內含有極發達的木栓形成層" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：上表皮下方為排列緊密的柵狀葉肉，利於吸收直射陽光。",
                  "步驟 2：莖部「內木外韌」延伸入葉柄與葉片後，自然成為「上木下韌」。"
                ],
                conceptBasis: "雙子葉葉片自上而下為上表皮 → 柵狀葉肉 → 海綿葉肉 → 下表皮；葉脈為上木下韌。",
                optionAnalysis: {
                  A: "正確原因：柵狀葉肉近上表皮，葉脈亦為上木質部、下韌皮部。",
                  B: "錯誤原因：柵狀與海綿位置及木質部與韌皮部上下位置皆顛倒。",
                  C: "錯誤原因：一般表皮無葉綠體，且多數陸生雙子葉植物氣孔集中於下表皮以減少蒸散。",
                  D: "錯誤原因：葉片為初生構造，不具木栓形成層。"
                }
              }
            },
            {
              id: "bio-b2-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "果農有時會在果樹側枝進行適度的「環狀剝皮（剝除至維管束形成層外側）」以促使該枝條果實變大變甜，但若將主幹基部徹底環狀剝皮，整棵樹卻會在數週後枯死。其生理原因為何？",
              options: [
                { label: "A", text: "環狀剝皮立刻切斷木質部導管，使枝葉在數小時內因缺水萎凋" },
                { label: "B", text: "環狀剝皮切斷次級韌皮部，阻斷葉片有機養分運往根部，導致根部飢餓死亡後喪失吸水能力" },
                { label: "C", text: "環狀剝皮破壞髓部儲水組織，使樹幹無法支撐重量" },
                { label: "D", text: "環狀剝皮使木栓層過度增生堵塞所有氣孔" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：剝除樹皮（含次級韌皮部）會阻斷蔗糖向下運輸，但內側木質部尚未受損。",
                  "步驟 2：側枝適度環剝可將養分留在枝上供果實發育；主幹環剝則使根系斷糧死亡，進而導致全株缺水枯死。"
                ],
                conceptBasis: "樹皮含次級韌皮部；切斷主幹韌皮部先餓死根部，再因根死無水而全株枯萎。",
                optionAnalysis: {
                  A: "錯誤原因：環狀剝皮僅剝除形成層外側樹皮，未切斷內側木質部，不會立即缺水。",
                  B: "正確原因：主幹韌皮部中斷導致根部養分耗盡死亡，隨後喪失吸水功能而全株死亡。",
                  C: "錯誤原因：髓位於樹幹最中心，環狀剝皮完全未觸及髓。",
                  D: "錯誤原因：環狀剝皮與葉片氣孔堵塞無直接因果關係。"
                }
              }
            },
            {
              id: "bio-b2-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 根部運輸",
              stem: "[超綱延伸] 關於植物根部內皮層「卡氏帶（Casparian strip）」的化學成分與生理功能，下列敘述何者正確？",
              options: [
                { label: "A", text: "卡氏帶富含親水性纖維素，可加速質體外途徑的水分自由通過" },
                { label: "B", text: "卡氏帶阻斷共質體途徑，迫使所有礦物質改走細胞壁間隙進入木質部" },
                { label: "C", text: "卡氏帶含疏水性木栓質，阻斷質體外途徑並迫使水分與離子穿透內皮層細胞膜，且能防止中柱離子逆漏以維持根壓" },
                { label: "D", text: "卡氏帶位於根部最外層表皮細胞，負責分泌根毛吸收水分" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：卡氏帶位於內皮層細胞的徑向壁與橫向壁，主要成分為疏水性木栓質（Suberin）。",
                  "步驟 2：它封閉質體外途徑，強制溶質經細胞膜運輸蛋白篩檢，同時阻止中柱累積的離子倒流回皮層。"
                ],
                conceptBasis: "卡氏帶扮演「單向篩檢閘門」：阻斷質體外、強制過膜選擇、並鎖住中柱離子建立根壓。",
                optionAnalysis: {
                  A: "錯誤原因：卡氏帶為疏水性木栓質，功能是「阻斷」而非加速質體外途徑。",
                  B: "錯誤原因：阻斷的是質體外途徑，迫使溶質轉入共質體（穿透細胞膜）。",
                  C: "正確原因：精準描述卡氏帶成分（木栓質）、篩檢離子與維持根壓的雙重功能。",
                  D: "錯誤原因：卡氏帶位於皮層最內層的內皮層，不在表皮。"
                }
              }
            },
            {
              id: "bio-b2-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 解剖推論",
              stem: "[超綱延伸] 在一棵樹齡 10 年的溫帶雙子葉喬木樹幹高 1.5 公尺處釘入一枚鐵釘，使釘頭剛好露出樹皮外 2 公分。若該樹每年平均向上長高 0.5 公尺、半徑加粗 0.5 公分，經過 5 年後，此鐵釘的位置變化最可能為何？",
              options: [
                { label: "A", text: "離地高度升至 4.0 公尺，且釘頭露出長度變長" },
                { label: "B", text: "離地高度升至 4.0 公尺，且鐵釘被新長出的次級木質部完全包埋" },
                { label: "C", text: "離地高度維持約 1.5 公尺，且釘頭因新木質部推擠而露出更多" },
                { label: "D", text: "離地高度維持約 1.5 公尺，且鐵釘逐漸被新生成的次級組織包覆而露出變短或沒入樹幹" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：莖的加長生長僅由頂端分生組織（芽尖）負責，已分化木質化的樹幹不會向上拉伸，故鐵釘離地高度仍為 1.5 公尺。",
                  "步驟 2：維管束形成層持續向外增厚樹幹半徑（5 年增約 2.5 公分），因此樹幹表面向外推進並逐漸包覆鐵釘。"
                ],
                conceptBasis: "初生伸長僅發生於頂端分生組織，側生次級生長使樹幹向外加粗包覆固定物。",
                optionAnalysis: {
                  A: "錯誤原因：樹幹基部已停止伸長，高度不會隨樹高增加而上升。",
                  B: "錯誤原因：高度不會升至 4.0 公尺，頂端分生組織只在莖頂增加高度。",
                  C: "錯誤原因：次級生長向外推進樹皮，會把鐵釘包埋而非推出。",
                  D: "正確原因：離地高度維持 1.5 公尺不變，且因半徑加粗約 2.5 公分而將露出 2 公分的釘頭包覆沒入。"
                }
              }
            }
          ]
        },

        // ==================== Ch5: b2-2-u2 ====================
        {
          id: "b2-2-u2",
          gradeId: "b2",
          gradeLabel: "高二",
          semesterId: "b2-2",
          semesterLabel: "二下",
          bookLabel: "選修生物II",
          track: "選修II",
          code: "Ch5",
          title: "植物的水分與養分運輸",
          subtitle: "水勢公式、根壓與蒸散拉力、氣孔 K+ 與 ABA 調控、韌皮部壓力流學說",
          examTags: ["分科必考", "水勢計算", "蒸散拉力", "壓力流"],
          summary:
            "以水勢定量描述水分在土壤－植物－大氣連續系統中的移動方向，解析蒸散拉力、保衛細胞離子通道與 ABA 調控氣孔機制，並掌握韌皮部蔗糖主動裝載與壓力流學說。",
          lessons: {
            basic: {
              focus: "掌握木質部水分長距離運輸的蒸散拉力與根壓機制，並理解保衛細胞膨壓如何控制氣孔開閉。",
              keyPoints: [
                {
                  heading: "根壓、泌液現象與內聚力－張力學說",
                  content:
                    "高大喬木將水分送達數十公尺樹冠的主要動力為「蒸散作用」：水分自葉肉細胞壁蒸發經氣孔散失，在木質部導管內產生負壓（張力）；藉由水分子間氫鍵形成的「內聚力」及水與導管壁間的「附著力」，拉動連續水柱不斷上升。夜間蒸散極弱且土壤濕潤時，根部主動吸收無機鹽所建立的正壓「根壓」則可將水分推升，於低矮植物葉緣排水孔形成「泌液現象」。",
                  formula: "長距離主動力：蒸散拉力（負壓、不耗能）｜輔助動力：根壓（正壓、根耗能吸離子）",
                  svgCaption: "木質部水分運輸：葉片蒸散產生負壓張力，藉水分子內聚力拉動連續水柱上升",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒸散拉力與內聚力張力學說示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u2-k1-blu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="bio-b2-2-u2-k1-sky" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="112" y="94" width="38" height="114" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><ellipse cx="131" cy="70" rx="68" ry="26" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><rect x="64" y="208" width="134" height="34" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/><line x1="131" y1="202" x2="131" y2="98" stroke="#2563eb" stroke-width="3" marker-end="url(#bio-b2-2-u2-k1-blu)"/><line x1="100" y1="62" x2="72" y2="38" stroke="#0284c7" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#bio-b2-2-u2-k1-sky)"/><line x1="162" y1="62" x2="190" y2="38" stroke="#0284c7" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#bio-b2-2-u2-k1-sky)"/><rect x="234" y="46" width="228" height="196" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">內聚力－張力學說（蒸散拉力驅動連續水柱）</text><text x="131" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">葉片蒸散（負壓）</text><text x="131" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">根毛滲透吸水</text><text x="348" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">水勢梯度驅動（高 → 低）</text><text x="248" y="98" text-anchor="start" font-size="10" font-weight="700" fill="#0284c7">大氣：Ψ ≈ −100 MPa（最低）</text><text x="248" y="124" text-anchor="start" font-size="10" fill="#15803d">葉片氣室：Ψ ≈ −7.0 MPa</text><text x="248" y="150" text-anchor="start" font-size="10" fill="#1d4ed8">木質部導管：Ψ ≈ −0.8 MPa</text><text x="248" y="176" text-anchor="start" font-size="10" fill="#92400e">土壤溶液：Ψ ≈ −0.3 MPa（最高）</text><text x="248" y="206" text-anchor="start" font-size="10" font-weight="700" fill="#334155">水分子氫鍵（內聚力）＋壁附著力</text><text x="248" y="226" text-anchor="start" font-size="10" fill="#475569">確保水柱不斷裂，直接拉升至樹冠</text></g></svg>`
                },
                {
                  heading: "氣孔開閉與保衛細胞膨壓機制",
                  content:
                    "雙子葉植物一對半月形保衛細胞的內側細胞壁較厚、外側較薄，且纖維素微纖維呈輻射狀排列。當保衛細胞吸水膨脹（膨壓上升）時，薄的外壁向外大幅伸展並帶動厚內壁彎曲，使中央氣孔張開；失水萎縮（膨壓下降）時則恢復平直使氣孔關閉。",
                  formula: "保衛細胞吸水（膨壓↑）→ 氣孔張開｜保衛細胞失水（膨壓↓）→ 氣孔關閉",
                  svgCaption: "保衛細胞內壁厚、外壁薄的結構差異使吸水時氣孔張開、失水時關閉",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="保衛細胞膨壓與氣孔開閉示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u2-k2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="40" width="218" height="204" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.3"/><rect x="246" y="40" width="218" height="204" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/><path d="M 118 82 C 66 86 66 178 118 182 C 98 156 98 108 118 82 Z" fill="#86efac" stroke="#15803d" stroke-width="2.2"/><path d="M 132 82 C 184 86 184 178 132 182 C 152 156 152 108 132 82 Z" fill="#86efac" stroke="#15803d" stroke-width="2.2"/><ellipse cx="125" cy="132" rx="14" ry="30" fill="#eff6ff" stroke="#15803d" stroke-width="3"/><line x1="44" y1="132" x2="72" y2="132" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b2-2-u2-k2-arr)"/><line x1="206" y1="132" x2="178" y2="132" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b2-2-u2-k2-arr)"/><path d="M 353 84 C 318 88 318 176 353 180 L 353 84 Z" fill="#fecaca" stroke="#b91c1c" stroke-width="2.2"/><path d="M 357 84 C 392 88 392 176 357 180 L 357 84 Z" fill="#fecaca" stroke="#b91c1c" stroke-width="2.2"/><line x1="316" y1="132" x2="286" y2="132" stroke="#dc2626" stroke-width="2"/><line x1="394" y1="132" x2="424" y2="132" stroke="#dc2626" stroke-width="2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">保衛細胞膨壓變化控制氣孔開閉</text><text x="125" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">氣孔張開（吸水膨脹）</text><text x="58" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">H₂O 進入</text><text x="192" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">H₂O 進入</text><text x="125" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">K⁺ 累積 → Ψs 下降 → 吸水</text><text x="125" y="224" text-anchor="middle" font-size="10" fill="#475569">內壁厚、外壁薄向外彎曲</text><text x="355" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">氣孔關閉（失水萎縮）</text><text x="300" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">H₂O 流出</text><text x="410" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">H₂O 流出</text><text x="355" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">ABA 誘發 K⁺ 外流 → 失水</text><text x="355" y="224" text-anchor="middle" font-size="10" fill="#475569">膨壓下降，氣孔閉合保水</text></g></svg>`
                }
              ],
              quickCheck:
                "氣孔開啟的直接生理推手是保衛細胞「滲透吸水造成膨壓上升」，而滲透壓升高則是靠主動累積 K+ 等溶質（而不僅靠少量光合產糖）。"
            },
            standard: {
              focus: "理解保衛細胞 K+ 幫浦與 ABA 的分子調控，並完整掌握韌皮部壓力流學說。",
              keyPoints: [
                {
                  heading: "氣孔開閉調控：藍光 K+ 吸收 vs 乾旱 ABA 關閉",
                  content:
                    "白天藍光刺激保衛細胞膜上的質子幫浦（H+-ATPase）將 H+ 泵出細胞外，產生膜電位（內負外正），驅動 K+ 經通道大量湧入並累積於液泡，使細胞溶質勢下降而滲透吸水、氣孔張開。乾旱缺水時，根與葉合成離層酸（ABA），促使保衛細胞 Ca2+ 上升、陰離子與 K+ 通道開啟外流，細胞失水而迅速關閉氣孔保水。",
                  formula: "藍光 → H⁺ 泵出 → K⁺ 流入 → 吸水張開｜乾旱 → ABA → K⁺ 外流 → 失水關閉",
                  svgCaption: "藍光誘發質子幫浦吸 K+ 開氣孔，乾旱時離層酸（ABA）誘發 K+ 外流關氣孔",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氣孔K離子與ABA調控機制圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u2-k3-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#16a34a"/></marker><marker id="bio-b2-2-u2-k3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="42" width="218" height="202" rx="8" fill="#ffffff" stroke="#86efac" stroke-width="1.3"/><rect x="246" y="42" width="218" height="202" rx="8" fill="#ffffff" stroke="#fca5a5" stroke-width="1.3"/><rect x="36" y="76" width="178" height="30" rx="6" fill="#dbeafe" stroke="#2563eb"/><rect x="36" y="128" width="178" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/><rect x="36" y="182" width="178" height="44" rx="6" fill="#f0fdf4" stroke="#15803d"/><line x1="125" y1="106" x2="125" y2="124" stroke="#16a34a" stroke-width="2" marker-end="url(#bio-b2-2-u2-k3-grn)"/><line x1="125" y1="160" x2="125" y2="178" stroke="#16a34a" stroke-width="2" marker-end="url(#bio-b2-2-u2-k3-grn)"/><rect x="266" y="76" width="178" height="30" rx="6" fill="#fef3c7" stroke="#d97706"/><rect x="266" y="128" width="178" height="32" rx="6" fill="#fee2e2" stroke="#dc2626"/><rect x="266" y="182" width="178" height="44" rx="6" fill="#fef2f2" stroke="#b91c1c"/><line x1="355" y1="106" x2="355" y2="124" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b2-2-u2-k3-red)"/><line x1="355" y1="160" x2="355" y2="178" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b2-2-u2-k3-red)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">保衛細胞氣孔開閉的離子與激素調控</text><text x="125" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#15803d">開啟路徑（光照／低 CO₂）</text><text x="125" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">藍光活化質子幫浦（H⁺ 泵出）</text><text x="125" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">膜電位內負 → K⁺ 大量湧入</text><text x="125" y="201" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">溶質勢下降 → 滲透吸水</text><text x="125" y="218" text-anchor="middle" font-size="10" fill="#166534">膨壓上升 → 氣孔張開</text><text x="355" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">關閉路徑（乾旱／高溫）</text><text x="355" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">缺水促使離層酸（ABA）上升</text><text x="355" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">開啟通道 → K⁺、Cl⁻ 快速外流</text><text x="355" y="201" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">溶質勢上升 → 水分滲透流出</text><text x="355" y="218" text-anchor="middle" font-size="10" fill="#991b1b">膨壓下降 → 氣孔閉合保水</text></g></svg>`
                },
                {
                  heading: "韌皮部養分運輸：壓力流學說（Pressure-Flow）",
                  content:
                    "有機養分（主要以非還原性雙醣「蔗糖」形式）在韌皮部篩管中由供源（Source，如成熟葉片）運往儲庫（Sink，如根、果實、幼芽）。供源端消耗 ATP 將蔗糖主動裝載入篩管，使水勢降低，水分由相鄰木質部滲透進入篩管建立高膨壓；儲庫端卸載蔗糖使水勢回升、水分流回木質部，高壓差即推動汁液由供源流向儲庫。",
                  formula: "供源（主動裝載蔗糖→吸水→高膨壓）⟹ 壓力流 ⟹ 儲庫（卸載蔗糖→失水→低膨壓）",
                  svgCaption: "韌皮部壓力流學說：蔗糖裝載吸水建立正壓，推運汁液由供源流向儲庫並與木質部循環水分",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韌皮部壓力流學說示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u2-k4-blu" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="bio-b2-2-u2-k4-org" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="78" y="52" width="44" height="178" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="164" y="52" width="50" height="178" rx="4" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/><rect x="266" y="52" width="184" height="62" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/><rect x="266" y="168" width="184" height="62" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><line x1="100" y1="216" x2="100" y2="68" stroke="#2563eb" stroke-width="2.2" marker-end="url(#bio-b2-2-u2-k4-blu)"/><line x1="189" y1="68" x2="189" y2="216" stroke="#ea580c" stroke-width="2.6" marker-end="url(#bio-b2-2-u2-k4-org)"/><line x1="124" y1="84" x2="160" y2="84" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b2-2-u2-k4-blu)"/><line x1="162" y1="198" x2="126" y2="198" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b2-2-u2-k4-blu)"/><line x1="264" y1="84" x2="218" y2="84" stroke="#16a34a" stroke-width="2.2" marker-end="url(#bio-b2-2-u2-k4-org)"/><line x1="218" y1="198" x2="262" y2="198" stroke="#d97706" stroke-width="2.2" marker-end="url(#bio-b2-2-u2-k4-org)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">韌皮部壓力流學說（高膨壓供源 → 低膨壓儲庫）</text><text x="100" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">木質部</text><text x="189" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">韌皮部篩管</text><text x="142" y="76" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">H₂O</text><text x="142" y="190" text-anchor="middle" font-size="9" font-weight="700" fill="#2563eb">H₂O</text><text x="358" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">供源（Source：葉片）</text><text x="358" y="98" text-anchor="middle" font-size="10" fill="#166534">耗 ATP 裝載蔗糖 → 吸水高壓</text><text x="358" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">儲庫（Sink：根／果實）</text><text x="358" y="214" text-anchor="middle" font-size="10" fill="#92400e">卸載蔗糖 → 失水低壓</text><text x="358" y="144" text-anchor="middle" font-size="10" fill="#475569">春季發芽時，儲藏根可轉為「供源」向上輸糖</text></g></svg>`
                }
              ],
              quickCheck:
                "供源與儲庫並非固定不變的器官！例如馬鈴薯塊莖在夏季是儲存澱粉的「儲庫」，但隔年春季萌芽時則分解澱粉輸往新芽，轉變為「供源」。"
            },
            advanced: {
              focus: "運用水勢方程式定量預測植物細胞水分流動與質離現象，並理解蔗糖共運輸裝載與木質部氣穴栓塞。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 植物水勢公式（Ψ = Ψs + Ψp）定量判讀",
                  content:
                    "水勢（Ψ，單位 MPa）衡量水分自由能，純水在常壓下 Ψ = 0，水分永遠由高水勢往低水勢（較負值）淨移動。水勢為溶質勢（Ψs = −iCRT，必 ≤ 0）與壓力勢（Ψp，細胞壁膨壓多 ≥ 0，木質部張力時為負值）之和。當細胞放入高滲透壓溶液中，水分流出至細胞膜脫離細胞壁（質壁分離），此時 Ψp 降至 0。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mi>&#x3A8;</mi><mo>=</mo><msub><mi>&#x3A8;</mi><mi>s</mi></msub><mo>+</mo><msub><mi>&#x3A8;</mi><mi>p</mi></msub><mo>,</mo><mspace width="0.8em"/><msub><mi>&#x3A8;</mi><mi>s</mi></msub><mo>=</mo><mo>-</mo><mi>i</mi><mi>C</mi><mi>R</mi><mi>T</mi></math>`,
                  svgCaption: "相同溶質勢細胞置於純水（吸水達膨壓平衡）vs 高糖溶液（失水質壁分離）之水勢變化",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="植物細胞水勢與質壁分離示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u2-k5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="42" width="218" height="202" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/><rect x="246" y="42" width="218" height="202" rx="8" fill="#fef2f2" stroke="#ef4444" stroke-width="1.3"/><rect x="64" y="88" width="122" height="84" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="4"/><rect x="70" y="94" width="110" height="72" rx="6" fill="#86efac" stroke="#16a34a" stroke-width="1.5"/><rect x="294" y="88" width="122" height="84" rx="10" fill="#ffffff" stroke="#b91c1c" stroke-width="4"/><ellipse cx="355" cy="130" rx="34" ry="24" fill="#fca5a5" stroke="#dc2626" stroke-width="1.8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">植物水勢（Ψ = Ψs + Ψp）：膨脹平衡 vs 質壁分離</text><text x="125" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">置於純水（外界 Ψ = 0）</text><text x="125" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Ψs = −0.7</text><text x="125" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Ψp = +0.7</text><text x="125" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">平衡時 Ψ細胞 = 0 MPa</text><text x="125" y="220" text-anchor="middle" font-size="10" fill="#334155">細胞膨脹挺立（不脹破）</text><text x="355" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">置於高糖液（外界 Ψ = −1.2）</text><text x="355" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">Ψs = −1.2</text><text x="355" y="142" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">Ψp = 0</text><text x="355" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">失水至質壁分離（Ψp = 0）</text><text x="355" y="220" text-anchor="middle" font-size="10" fill="#334155">平衡時 Ψ細胞 = −1.2 MPa</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 蔗糖次級主動裝載與木質部氣穴栓塞",
                  content:
                    "伴細胞膜上的質子幫浦消耗 ATP 將 H+ 泵至細胞壁形成質子梯度，再經「H+－蔗糖共運輸蛋白」順 H+ 梯度將蔗糖逆濃度裝載入伴細胞與篩管（次級主動運輸）。另一方面，若極度乾旱或低溫結冰使木質部導管負壓過大，溶於水的氣體會析出氣泡截斷水柱，稱為「氣穴現象（Cavitation）」，植物可藉導管側壁紋孔膜阻擋氣泡蔓延至鄰管。",
                  formula: "蔗糖裝載：H⁺-ATPase 建立梯度 → H⁺/蔗糖同向共運輸（耗間接能量）",
                  svgCaption: "左：伴細胞質子幫浦與 H+/蔗糖共運輸裝載；右：木質部氣穴栓塞被紋孔膜隔離",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蔗糖共運輸裝載與木質部氣穴現象圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u2-k6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="16" y="42" width="218" height="202" rx="8" fill="#ffffff" stroke="#fdba74" stroke-width="1.3"/><rect x="246" y="42" width="218" height="202" rx="8" fill="#ffffff" stroke="#93c5fd" stroke-width="1.3"/><line x1="125" y1="74" x2="125" y2="214" stroke="#ea580c" stroke-width="4"/><rect x="108" y="96" width="34" height="26" rx="5" fill="#dc2626"/><rect x="108" y="156" width="34" height="26" rx="5" fill="#16a34a"/><line x1="158" y1="109" x2="86" y2="109" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b2-2-u2-k6-arr)"/><line x1="86" y1="169" x2="158" y2="169" stroke="#16a34a" stroke-width="2" marker-end="url(#bio-b2-2-u2-k6-arr)"/><rect x="284" y="80" width="44" height="140" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><ellipse cx="306" cy="148" rx="14" ry="34" fill="#ffffff" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/><rect x="342" y="80" width="44" height="140" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><line x1="364" y1="208" x2="364" y2="92" stroke="#2563eb" stroke-width="2.4" marker-end="url(#bio-b2-2-u2-k6-arr)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">韌皮部蔗糖共運輸裝載與木質部氣穴栓塞</text><text x="125" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#ea580c">次級主動裝載蔗糖</text><text x="58" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">H⁺ 泵出</text><text x="190" y="106" text-anchor="middle" font-size="10" fill="#475569">耗 ATP</text><text x="58" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">H⁺+蔗糖</text><text x="190" y="168" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">入伴細胞</text><text x="125" y="232" text-anchor="middle" font-size="10" fill="#475569">高濃度蔗糖再入篩管</text><text x="355" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">木質部氣穴栓塞隔離</text><text x="306" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">氣泡</text><text x="424" y="136" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">鄰近導管</text><text x="424" y="154" text-anchor="middle" font-size="10" fill="#334155">繞道運水</text><text x="355" y="234" text-anchor="middle" font-size="10" fill="#475569">紋孔膜阻擋氣泡擴散</text></g></svg>`
                }
              ],
              quickCheck:
                "水勢越「負」代表吸水力越強！只要記住水分永遠從數值較大（較接近 0）流向數值較小（較負）的一側，就能秒解所有水勢題。"
            }
          },
          confusions: [
            {
              title: "蒸散拉力（內聚力－張力）vs 根壓（泌液現象）",
              compareTable: {
                headers: ["比較項目", "蒸散拉力", "根壓"],
                rows: [
                  ["木質部內壓力性質", "負壓（張力，Ψp < 0）", "正壓（推力，Ψp > 0）"],
                  ["主要發生時段", "白天溫暖、乾燥、光照時", "夜間或清晨高濕度、蒸散弱時"],
                  ["抬升高度能力", "可達百公尺以上（喬木主動力）", "僅數十公分至數公尺"],
                  ["典型表現", "高蒸散速率、樹幹日間微幅收縮", "葉緣排水孔出現水珠（泌液）"]
                ]
              },
              trapAlert:
                "常考陷阱：葉緣「泌液現象」是經由排水孔排出（根壓造成），與夜晚水氣遇冷凝結於葉表的「露水」完全不同！"
            },
            {
              title: "木質部運輸 vs 韌皮部運輸關鍵差異",
              compareTable: {
                headers: ["比較項目", "木質部", "韌皮部"],
                rows: [
                  ["運輸物質", "水分與無機鹽", "蔗糖（為主）、胺基酸、激素"],
                  ["運輸方向", "永遠單向向上（根 → 莖 → 葉）", "雙向（由供源向儲庫，可上可下）"],
                  ["能量需求", "長距離運輸本身不耗 ATP", "供源裝載與部分卸載須消耗 ATP"],
                  ["管內壓力", "白天呈負壓（張力）", "呈正壓（高膨壓推動壓力流）"]
                ]
              },
              trapAlert:
                "常考陷阱：韌皮部運輸的主要糖類是雙醣「蔗糖」而非單醣葡萄糖（因蔗糖為非還原糖，化學性質較穩定不易中途被代謝）。"
            }
          ],
          questions: [
            {
              id: "bio-b2-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "高大紅檜與巨杉能將水分自土壤輸送至超過 50 公尺高的樹冠，其最主要的驅動力為何？",
              options: [
                { label: "A", text: "根壓將水分由下往上強力推升" },
                { label: "B", text: "葉片蒸散作用產生的負壓張力，配合水分子間內聚力拉動水柱上升" },
                { label: "C", text: "木質部導管活細胞消耗 ATP 主動幫浦水分向上" },
                { label: "D", text: "毛細現象單獨即可將水分抬升超過 50 公尺" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：根壓與毛細現象均只能抬升數十公分至數公尺，遠不足以支撐高大喬木。",
                  "步驟 2：蒸散拉力搭配水分子氫鍵內聚力是長距離輸水的主動力。"
                ],
                conceptBasis: "內聚力－張力學說解釋高大植物藉蒸散負壓不耗能拉升連續水柱。",
                optionAnalysis: {
                  A: "錯誤原因：根壓產生的正壓微弱，無法將水推至數十公尺高。",
                  B: "正確原因：蒸散拉力配合水分子內聚力與附著力為主要長距離輸水動力。",
                  C: "錯誤原因：成熟導管為死細胞，不會消耗 ATP 主動運水。",
                  D: "錯誤原因：導管管徑下的毛細上升高度遠低於 50 公尺。"
                }
              }
            },
            {
              id: "bio-b2-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "在晴朗的清晨，保衛細胞接受藍光刺激後開啟氣孔的正確生理順序為何？",
              options: [
                { label: "A", text: "K+ 大量進入保衛細胞 → 溶質勢下降 → 滲透吸水使膨壓上升 → 氣孔張開" },
                { label: "B", text: "K+ 大量流出保衛細胞 → 溶質勢上升 → 滲透吸水使膨壓上升 → 氣孔張開" },
                { label: "C", text: "ABA 濃度上升 → 保衛細胞失水 → 內側厚壁向外彎曲 → 氣孔張開" },
                { label: "D", text: "保衛細胞主動運輸水分子進入液泡 → 氣孔張開" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：藍光活化質子幫浦，驅動 K+ 進入保衛細胞使細胞內溶質濃度上升（溶質勢變負）。",
                  "步驟 2：水分因滲透作用進入，膨壓上升拉開氣孔。"
                ],
                conceptBasis: "氣孔張開依賴 K+ 累積降低水勢、滲透吸水提升膨壓。",
                optionAnalysis: {
                  A: "正確原因：K+ 進入 → 溶質勢降 → 滲透吸水 → 膨壓升 → 氣孔張開。",
                  B: "錯誤原因：K+ 流出会使水勢上升而失水關閉氣孔。",
                  C: "錯誤原因：ABA 上升會促使氣孔關閉而非張開。",
                  D: "錯誤原因：水分進出細胞皆採被動滲透（擴散），植物細胞無主動運輸水分子的幫浦。"
                }
              }
            },
            {
              id: "bio-b2-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "依據韌皮部「壓力流學說」，下列關於成熟葉片（供源）與正在發育的塊根（儲庫）之間運輸機制的敘述，何者正確？",
              options: [
                { label: "A", text: "供源端將蔗糖裝載入篩管後，篩管水勢上升並把水分擠回木質部" },
                { label: "B", text: "供源端篩管因蔗糖主動裝載而吸水建立高膨壓，儲庫端因卸載蔗糖而失水呈低膨壓，兩端壓差驅動汁液流動" },
                { label: "C", text: "韌皮部主要以澱粉顆粒形式進行長距離快速運輸" },
                { label: "D", text: "若以呼吸抑制劑毒殺伴細胞粒線體，篩管蔗糖裝載速率完全不受影響" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：供源伴細胞耗 ATP 裝載蔗糖 → 篩管水勢降低 → 由木質部吸水 → 膨壓升高。",
                  "步驟 2：儲庫卸載蔗糖 → 篩管水勢升高 → 水分流回木質部 → 膨壓降低，形成由供源往儲庫的壓力流。"
                ],
                conceptBasis: "壓力流學說由供源主動裝載與儲庫卸載所建立的靜水壓（膨壓）差推動。",
                optionAnalysis: {
                  A: "錯誤原因：蔗糖裝載會使篩管水勢「下降」，吸引木質部水分「進入」而非擠出。",
                  B: "正確原因：準確描述供源吸水高壓與儲庫失水低壓所建立的壓力流。",
                  C: "錯誤原因：澱粉不溶於水無法於篩管運輸，運輸形式主要為可溶性雙醣蔗糖。",
                  D: "錯誤原因：蔗糖主動裝載仰賴質子幫浦消耗 ATP，毒殺呼吸作用會嚴重阻斷裝載。"
                }
              }
            },
            {
              id: "bio-b2-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "在連續數日未澆水的乾旱土壤中，陸生植物葉片氣孔會迅速關閉以減少水分散失。此反應最直接的激素訊號與離子變化為何？",
              options: [
                { label: "A", text: "吉貝素（GA）上升，促使保衛細胞吸收大量 K+" },
                { label: "B", text: "生長素（IAA）上升，促使保衛細胞快速分解澱粉成葡萄糖" },
                { label: "C", text: "離層酸（ABA）上升，促使保衛細胞陰離子與 K+ 外流而失水" },
                { label: "D", text: "細胞分裂素（CK）上升，直接將氣孔孔隙以木栓封死" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：乾旱逆境下根與葉合成大量離層酸（ABA，逆境激素）。",
                  "步驟 2：ABA 結合保衛細胞受體，引發陰離子與 K+ 通道開啟外流，細胞失水降膨壓而關氣孔。"
                ],
                conceptBasis: "ABA 藉誘導保衛細胞 K+ 與陰離子外流快速關閉氣孔，為植物抗旱核心機制。",
                optionAnalysis: {
                  A: "錯誤原因：GA 主要促進莖伸長與種子發芽，非乾旱關氣孔主控激素。",
                  B: "錯誤原因：澱粉分解成糖會提高滲透壓吸水開氣孔，與乾旱閉合相反。",
                  C: "正確原因：ABA 誘發離子外流導致失水降膨壓，使氣孔迅速關閉。",
                  D: "錯誤原因：氣孔關閉屬可逆膨壓變化，並非以木栓封死。"
                }
              }
            },
            {
              id: "bio-b2-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗判讀",
              stem: "某生於高濕度、無風的凌晨觀察盆栽草莓幼葉，發現葉片邊緣鋸齒尖端掛著一排晶瑩水珠。若將該植物改移至乾燥強風且光照充足的陽台，葉緣水珠不再出現。此現象的合理解釋為何？",
              options: [
                { label: "A", text: "凌晨高濕度蒸散受抑，根壓將水自排水孔推出形成泌液；移至陽台後蒸散拉力轉強使木質部呈負壓，故不再泌液" },
                { label: "B", text: "凌晨水珠為韌皮部壓力流過大而從氣孔噴出的蔗糖液" },
                { label: "C", text: "移至陽台後光照使根部完全停止吸收水分" },
                { label: "D", text: "凌晨水珠全為空氣中水氣凝結的露水，與根部生理無關" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：葉緣鋸齒處排水孔出水為「泌液現象」，需木質部呈正壓（根壓大於蒸散）。",
                  "步驟 2：乾燥強風與光照使蒸散大增，木質部轉為負壓張力，水分以氣態散失而停止泌液。"
                ],
                conceptBasis: "泌液現象由根壓於低蒸散、高濕度時驅動，出口為葉緣排水孔。",
                optionAnalysis: {
                  A: "正確原因：清楚區分夜間根壓正壓泌液與日間蒸散負壓的轉變。",
                  B: "錯誤原因：泌液液體來自木質部導管末端排水孔，非韌皮部。",
                  C: "錯誤原因：光照乾燥時蒸散旺盛，根部吸水速率反而大幅增加。",
                  D: "錯誤原因：規則排列於葉緣鋸齒尖端排水孔處的水珠為生理泌液，非隨機凝結露水。"
                }
              }
            },
            {
              id: "bio-b2-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "關於植物體內水分由土壤流向大氣過程中各部位水勢（Ψ）大小的比較，下列排序何者正確（由高水勢至低水勢）？",
              options: [
                { label: "A", text: "乾燥大氣 > 葉肉細胞 > 莖木質部 > 濕潤土壤" },
                { label: "B", text: "莖木質部 > 濕潤土壤 > 葉肉細胞 > 乾燥大氣" },
                { label: "C", text: "濕潤土壤 > 葉肉細胞 > 莖木質部 > 乾燥大氣" },
                { label: "D", text: "濕潤土壤 > 莖木質部 > 葉肉細胞 > 乾燥大氣" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：水分自發淨移動方向永遠由高水勢流向低水勢。",
                  "步驟 2：水分路徑為 濕潤土壤 → 根 → 莖木質部 → 葉肉細胞 → 乾燥大氣，故水勢依序遞減。"
                ],
                conceptBasis: "土壤－植物－大氣連續體（SPAC）維持單向遞減的水勢梯度。",
                optionAnalysis: {
                  A: "錯誤原因：方向完全顛倒，大氣水勢最低（最負）。",
                  B: "錯誤原因：若木質部水勢高於土壤，水分會倒流回土壤。",
                  C: "錯誤原因：葉肉細胞與莖木質部順序顛倒，水分無法由莖進入葉。",
                  D: "正確原因：水勢由土壤向大氣逐級降低，驅動水分持續向上蒸散。"
                }
              }
            },
            {
              id: "bio-b2-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 水勢計算",
              stem: "[超綱延伸] 已知某植物薄壁細胞的初始溶質勢 Ψs = −0.85 MPa、壓力勢 Ψp = +0.35 MPa。若將此細胞浸入一溶質勢為 −0.70 MPa 的開放燒杯蔗糖溶液中，剛浸入瞬間水分淨流動方向為何？",
              options: [
                { label: "A", text: "水分由溶液淨流入細胞，細胞更形膨脹" },
                { label: "B", text: "水分進出達動態平衡，無淨流動" },
                { label: "C", text: "水分由細胞淨流出至溶液，細胞膨壓下降" },
                { label: "D", text: "蔗糖分子大量自由擴散入細胞使細胞脹破" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算細胞水勢 Ψ細胞 = Ψs + Ψp = −0.85 + 0.35 = −0.50 MPa。",
                  "步驟 2：開放燒杯溶液 Ψp = 0，故 Ψ溶液 = −0.70 MPa。",
                  "步驟 3：比較水勢：Ψ細胞 (−0.50) > Ψ溶液 (−0.70)，故水分由細胞流出至溶液。"
                ],
                conceptBasis: "比較總水勢 Ψ = Ψs + Ψp，而非只比較溶質勢 Ψs；水分從高水勢流向低水勢。",
                optionAnalysis: {
                  A: "錯誤原因：僅比較 Ψs（−0.85 < −0.70）而忽略細胞膨壓 Ψp = +0.35 導致誤判。",
                  B: "錯誤原因：兩側總水勢 −0.50 與 −0.70 不相等，尚未平衡。",
                  C: "正確原因：細胞總水勢 −0.50 MPa 高於外界 −0.70 MPa，水分淨流出。",
                  D: "錯誤原因：植物具堅韌細胞壁且細胞正在失水，絕不會脹破。"
                }
              }
            },
            {
              id: "bio-b2-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 生理推論",
              stem: "[超綱延伸] 在極度乾旱的夏季午後，部分木本植物木質部導管因負壓過大而發生「氣穴現象（Cavitation）」。下列關於氣穴現象的敘述何者正確？",
              options: [
                { label: "A", text: "氣穴現象一旦在單一導管發生，整棵樹所有木質部會瞬間全數栓塞死亡" },
                { label: "B", text: "氣穴現象只發生在韌皮部篩管，可大幅加速蔗糖的壓力流運輸" },
                { label: "C", text: "導管管徑越粗大者，越不容易發生氣穴現象" },
                { label: "D", text: "氣泡形成會截斷該導管的連續水柱，導致該導管暫時喪失輸水功能，但側壁紋孔膜可阻止氣泡蔓延至鄰近導管" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：極大負壓使空氣自紋孔抽入或溶氣析出形成氣泡（栓塞），破壞單一導管水柱連續性。",
                  "步驟 2：導管間的紋孔膜微孔極細，表面張力可攔截氣泡擴散，水分可繞道鄰近未栓塞導管續行。"
                ],
                conceptBasis: "氣穴栓塞截斷單一導管水柱，但紋孔膜與多導管並聯網路保障植物整體輸水安全。",
                optionAnalysis: {
                  A: "錯誤原因：由於紋孔膜隔離與眾多並聯導管分流，單管氣穴不會令全樹瞬間死亡。",
                  B: "錯誤原因：氣穴發生於呈負壓張力的木質部，而非正壓的韌皮部。",
                  C: "錯誤原因：粗導管雖輸水效率高，但通常比細假導管更容易發生氣穴與凍融栓塞。",
                  D: "正確原因：氣泡截斷單管水柱，但紋孔膜可有效隔離氣泡蔓延。"
                }
              }
            }
          ]
        },

        // ==================== Ch6: b2-2-u3 ====================
        {
          id: "b2-2-u3",
          gradeId: "b2",
          gradeLabel: "高二",
          semesterId: "b2-2",
          semesterLabel: "二下",
          bookLabel: "選修生物II",
          track: "選修II",
          code: "Ch6",
          title: "植物生殖、向性、光週期與植物激素",
          subtitle: "雙重受精與世代交替、光敏素 Pr/Pfr 與臨界夜長、五大植物激素、酸生長假說",
          examTags: ["分科必考", "雙重受精", "光週期", "植物激素"],
          summary:
            "掌握被子植物配子體發育與雙重受精的套數變化，剖析光敏素 Pr/Pfr 調控臨界夜長開花的實驗推論，並整合五大植物激素與酸生長假說的生理協同與拮抗機制。",
          lessons: {
            basic: {
              focus: "建立被子植物雙重受精與世代交替的套數觀念，並掌握生長素 IAA 在向光性與頂芽優勢中的作用。",
              keyPoints: [
                {
                  heading: "被子植物配子體發育與雙重受精",
                  content:
                    "被子植物具獨特的「雙重受精」：成熟花粉粒（雄配子體）萌發花粉管內含 2 個精核（n），進入胚珠內的胚囊（雌配子體，7 細胞 8 核）後，1 個精核與卵細胞（n）結合形成 2n 合子（發育為胚），另 1 個精核與中央細胞的 2 個極核（n + n）結合形成 3n 胚乳核（發育為胚乳）；珠被（母體 2n 組織）則發育為種皮，子房壁發育為果皮。",
                  formula: "精核(n) + 卵(n) → 胚(2n)｜精核(n) + 2極核(n+n) → 胚乳(3n)｜珠被(2n) → 種皮(2n)",
                  svgCaption: "被子植物雙重受精過程與果實、種皮、胚、胚乳的染色體套數來源",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="被子植物雙重受精與套數示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u3-k1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><ellipse cx="144" cy="144" rx="78" ry="86" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><ellipse cx="144" cy="144" rx="50" ry="62" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><circle cx="128" cy="100" r="6" fill="#64748b"/><circle cx="144" cy="96" r="6" fill="#64748b"/><circle cx="160" cy="100" r="6" fill="#64748b"/><circle cx="136" cy="142" r="8" fill="#7c3aed"/><circle cx="152" cy="142" r="8" fill="#7c3aed"/><circle cx="144" cy="186" r="10" fill="#dc2626"/><path d="M 144 42 L 144 74 C 208 74 210 218 144 218 L 144 198" fill="none" stroke="#2563eb" stroke-width="3" stroke-dasharray="4,2"/><circle cx="164" cy="206" r="5" fill="#2563eb"/><circle cx="176" cy="196" r="5" fill="#2563eb"/><rect x="248" y="48" width="214" height="190" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">被子植物雙重受精與組織套數來源</text><text x="144" y="128" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">2 極核 (n+n)</text><text x="144" y="172" text-anchor="middle" font-size="10" font-weight="700" fill="#b91c1c">卵 (n)</text><text x="92" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">珠被 (2n)</text><text x="355" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">受精後發育對照表</text><text x="260" y="98" text-anchor="start" font-size="10" font-weight="700" fill="#dc2626">• 精(n) + 卵(n) → 胚 (2n)</text><text x="260" y="124" text-anchor="start" font-size="10" font-weight="700" fill="#7c3aed">• 精(n) + 2極核 → 胚乳 (3n)</text><text x="260" y="150" text-anchor="start" font-size="10" font-weight="700" fill="#b45309">• 母體珠被 → 種皮 (2n, 同母)</text><text x="260" y="176" text-anchor="start" font-size="10" font-weight="700" fill="#15803d">• 母體子房壁 → 果皮 (2n, 同母)</text><text x="260" y="206" text-anchor="start" font-size="10" fill="#475569">註：胚乳基因型含 2 份母本＋1 份父本</text><text x="260" y="224" text-anchor="start" font-size="10" fill="#475569">故正反交時胚乳性狀可能不同</text></g></svg>`
                },
                {
                  heading: "生長素（IAA）與植物向光性、向地性",
                  content:
                    "單側光照使莖尖（胚芽鞘頂端）的生長素（IAA）向背光側橫向運輸，背光側 IAA 濃度較高，促進莖細胞伸長較快而向光彎曲（正向光性）。水平放置的植物因重力使 IAA 向下側累積：莖對 IAA 敏感度低，下側高濃度促進伸長而向上彎（負向地性）；根對 IAA 極敏感，下側高濃度反而「抑制」伸長，故上側長較快而向下彎（正向地性）。",
                  formula: "根與莖對 IAA 最適濃度不同：根約 10⁻¹⁰ M（極敏感）＜ 芽 ＜ 莖約 10⁻⁵ M",
                  svgCaption: "根、芽、莖對生長素（IAA）濃度的雙相反應曲線（低促高抑）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="根芽莖對生長素濃度反應曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u3-k2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><line x1="62" y1="224" x2="62" y2="44" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b2-2-u3-k2-arr)"/><line x1="62" y1="154" x2="450" y2="154" stroke="#475569" stroke-width="1.6" marker-end="url(#bio-b2-2-u3-k2-arr)"/><path d="M 76 154 Q 124 88 158 154 Q 178 196 206 210" fill="none" stroke="#b45309" stroke-width="2.6"/><path d="M 150 154 Q 214 78 264 154 Q 290 198 320 210" fill="none" stroke="#16a34a" stroke-width="2.6"/><path d="M 226 154 Q 312 60 380 154 Q 408 196 434 210" fill="none" stroke="#2563eb" stroke-width="2.6"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">根、芽、莖對生長素（IAA）濃度的敏感度曲線</text><text x="38" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">促進</text><text x="38" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">抑制</text><text x="124" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">根 (10⁻¹⁰M)</text><text x="214" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">芽 (10⁻⁸M)</text><text x="312" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">莖 (10⁻⁵M)</text><text x="256" y="242" text-anchor="middle" font-size="11" fill="#475569">IAA 濃度（低 → 高，對數刻度）</text><text x="394" y="138" text-anchor="middle" font-size="10" fill="#475569">零效應線</text></g></svg>`
                }
              ],
              quickCheck:
                "頂芽優勢是因為頂芽產生的 IAA 向下極性運輸至側芽，使側芽處 IAA 濃度過高而受抑制；摘除頂芽後側芽即解除抑制萌發。"
            },
            standard: {
              focus: "掌握光敏素 Pr/Pfr 轉換與臨界夜長開花判定，並整合五大植物激素的協同與拮抗調控。",
              keyPoints: [
                {
                  heading: "光敏素（Pr / Pfr）與光週期臨界夜長",
                  content:
                    "植物感知光週期開花的關鍵其實是「連續暗期長度（臨界夜長）」而非日照長度。光敏素有兩種可逆形式：Pr 吸收紅光（660 nm）轉為具生理活性的 Pfr；Pfr 吸收遠紅光（730 nm）或在黑暗中緩慢轉回 Pr。短日照植物（其實是「長夜植物」，如菊花）需連續暗期 ≥ 臨界夜長才開花，若暗期中段以紅光短暫閃照（轉為 Pfr）會抑制開花，但緊接著補照遠紅光（轉回 Pr）即可逆轉恢復開花！",
                  formula: "Pr ⇌(紅光 660nm → / ← 遠紅光 730nm 或暗返) Pfr｜開花與否取決於「最後一道閃光」",
                  svgCaption: "短日照（長夜）與長日照（短夜）植物在暗期紅光／遠紅光中斷實驗的開花對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="光週期臨界夜長與紅光遠紅光閃照實驗圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u3-k3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><line x1="218" y1="54" x2="218" y2="218" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/><rect x="34" y="66" width="120" height="24" fill="#fef08a" stroke="#ca8a04"/><rect x="154" y="66" width="150" height="24" fill="#1e293b"/><rect x="34" y="108" width="120" height="24" fill="#fef08a" stroke="#ca8a04"/><rect x="154" y="108" width="150" height="24" fill="#1e293b"/><rect x="224" y="108" width="10" height="24" fill="#ef4444"/><rect x="34" y="150" width="120" height="24" fill="#fef08a" stroke="#ca8a04"/><rect x="154" y="150" width="150" height="24" fill="#1e293b"/><rect x="218" y="150" width="9" height="24" fill="#ef4444"/><rect x="229" y="150" width="9" height="24" fill="#7f1d1d"/><rect x="34" y="192" width="210" height="24" fill="#fef08a" stroke="#ca8a04"/><rect x="244" y="192" width="60" height="24" fill="#1e293b"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">光週期臨界夜長與紅光(R)／遠紅光(FR)中斷實驗</text><text x="218" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">臨界夜長線</text><text x="352" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">短日照(長夜)</text><text x="434" y="54" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">長日照(短夜)</text><text x="352" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">開花 ✓</text><text x="434" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">不開 ✗</text><text x="352" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">不開 ✗ (R)</text><text x="434" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">開花 ✓ (R)</text><text x="352" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">開花 ✓ (R+FR)</text><text x="434" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">不開 ✗ (R+FR)</text><text x="352" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">不開 ✗</text><text x="434" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#16a34a">開花 ✓</text><text x="240" y="242" text-anchor="middle" font-size="10" fill="#475569">口訣：暗期中斷看最後一道光——紅光(R)算打破黑夜，遠紅光(FR)取消中斷</text></g></svg>`
                },
                {
                  heading: "五大植物激素生理功能與交互作用",
                  content:
                    "植物激素常透過「比例」與「拮抗」精細調控發育：① 組織培養中，高 IAA/CK 比值誘導生根，低 IAA/CK 比值誘導長芽；② 種子發芽時，吉貝素（GA）誘導糊粉層分泌澱粉酶促進萌發，與維持休眠的離層酸（ABA）互相拮抗；③ 乙烯（氣態）促進果實後熟（正回饋）與老化離層，與延緩老化的細胞分裂素（CK）拮抗。",
                  formula: "IAA/CK 高→生根、低→長芽｜GA(發芽) 拮抗 ABA(休眠)｜乙烯(催熟) 拮抗 CK(抗老)",
                  svgCaption: "五大植物激素核心功能與經典協同／拮抗交互關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="五大植物激素交互作用示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u3-k4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="20" y="48" width="132" height="58" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="328" y="48" width="132" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><rect x="20" y="132" width="132" height="58" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="328" y="132" width="132" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><rect x="166" y="198" width="148" height="46" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/><line x1="154" y1="77" x2="324" y2="77" stroke="#334155" stroke-width="2" stroke-dasharray="4,3"/><line x1="154" y1="161" x2="324" y2="161" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">五大植物激素核心功能與比例／拮抗關係</text><text x="86" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">生長素 (IAA)</text><text x="86" y="92" text-anchor="middle" font-size="10" fill="#334155">向性、頂芽優勢、生根</text><text x="394" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">細胞分裂素 (CK)</text><text x="394" y="92" text-anchor="middle" font-size="10" fill="#334155">分裂、側芽、延緩老化</text><text x="240" y="70" text-anchor="middle" font-size="10" font-weight="700" fill="#1e293b">組培比例調控</text><text x="240" y="94" text-anchor="middle" font-size="10" fill="#475569">高→根 ／ 低→芽</text><text x="86" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">吉貝素 (GA)</text><text x="86" y="176" text-anchor="middle" font-size="10" fill="#334155">莖節伸長、破休眠發芽</text><text x="394" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">離層酸 (ABA)</text><text x="394" y="176" text-anchor="middle" font-size="10" fill="#334155">維持休眠、乾旱關氣孔</text><text x="240" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">典型拮抗</text><text x="240" y="178" text-anchor="middle" font-size="10" fill="#475569">萌發 vs 休眠</text><text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">乙烯（唯一氣態激素）</text><text x="240" y="236" text-anchor="middle" font-size="10" fill="#5b21b6">果實催熟、落葉離層、三重反應</text></g></svg>`
                }
              ],
              quickCheck:
                "看到「蘋果與青香蕉放一起加速變黃」考的是氣態乙烯的正回饋催熟；看到「單一紅光閃照打破黑夜」記得看最後一道光是 R 還是 FR！"
            },
            advanced: {
              focus: "深入理解生長素驅動細胞伸長的酸生長假說，以及成花素 FT 與春化作用的分子開花調控。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 酸生長假說（Acid Growth Hypothesis）",
                  content:
                    "生長素（IAA）促進細胞快速伸長的分子機制稱為「酸生長假說」：IAA 活化細胞膜上的質子幫浦（H+-ATPase），將 H+ 泵入細胞壁使壁內 pH 值降至約 4.5~5.0；酸性環境活化細胞壁上的「擴張蛋白（Expansins）」，切斷纖維素微纖維與半纖維素間的氫鍵使細胞壁鬆弛，接著細胞滲透吸水在膨壓推動下不可逆伸長。",
                  formula: "IAA → 活化 H⁺-ATPase → 細胞壁酸化(pH↓) → 活化擴張蛋白鬆弛細胞壁 → 膨壓推動伸長",
                  svgCaption: "酸生長假說流程：IAA 啟動質子幫浦酸化細胞壁，活化擴張蛋白並藉膨壓伸長",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酸生長假說分子機制圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u3-k5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="20" y="64" width="94" height="120" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="136" y="64" width="96" height="120" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><rect x="254" y="64" width="96" height="120" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="372" y="64" width="88" height="120" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><line x1="114" y1="124" x2="132" y2="124" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-2-u3-k5-arr)"/><line x1="232" y1="124" x2="250" y2="124" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-2-u3-k5-arr)"/><line x1="350" y1="124" x2="368" y2="124" stroke="#475569" stroke-width="2" marker-end="url(#bio-b2-2-u3-k5-arr)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">酸生長假說（IAA 誘導細胞壁鬆弛與伸長）</text><text x="67" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">1. IAA 訊號</text><text x="67" y="128" text-anchor="middle" font-size="10" fill="#334155">活化細胞膜</text><text x="67" y="148" text-anchor="middle" font-size="10" fill="#334155">H⁺-ATPase</text><text x="184" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">2. 細胞壁酸化</text><text x="184" y="128" text-anchor="middle" font-size="10" fill="#334155">H⁺ 泵入細胞壁</text><text x="184" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">pH 降至 ~4.5</text><text x="302" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">3. 擴張蛋白</text><text x="302" y="128" text-anchor="middle" font-size="10" fill="#334155">切斷微纖維間</text><text x="302" y="148" text-anchor="middle" font-size="10" fill="#334155">氫鍵使壁鬆弛</text><text x="416" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">4. 膨壓伸長</text><text x="416" y="128" text-anchor="middle" font-size="10" fill="#334155">細胞滲透吸水</text><text x="416" y="148" text-anchor="middle" font-size="10" fill="#15803d">不可逆拉長</text><text x="240" y="218" text-anchor="middle" font-size="10" fill="#475569">實驗佐證：將去頂胚芽鞘置於 pH 4.5 酸性緩衝液中，無需加 IAA 即可快速伸長</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 成花素（FT 蛋白）移動與春化作用",
                  content:
                    "植物感知光週期的部位是「葉片」，但實際分化花芽的部位是「莖頂分生組織」。在適宜光週期下，葉片韌皮部伴細胞表現 FT 基因合成「成花素（FT 蛋白）」，經韌皮部篩管長距離運輸至莖頂分生組織，啟動開花基因轉錄。此外，冬小麥等植物需經歷長期低溫（春化作用），藉表觀遺傳（組蛋白甲基化）關閉開花抑制基因 FLC，方能於隔春順利開花。",
                  formula: "葉片感應光週期 → 合成 FT 蛋白 → 經韌皮部運至莖頂 → 誘導花芽分化",
                  svgCaption: "葉片感應光週期合成 FT 蛋白經韌皮部傳至莖頂；春化作用藉低溫表觀靜默開花抑制基因",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="成花素FT運輸與春化作用開花調控圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b2-2-u3-k6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc"/><rect x="24" y="148" width="144" height="68" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><rect x="172" y="54" width="136" height="58" rx="10" fill="#fce7f3" stroke="#db2777" stroke-width="1.8"/><path d="M 96 146 Q 96 84 168 84" fill="none" stroke="#7c3aed" stroke-width="2.8" marker-end="url(#bio-b2-2-u3-k6-arr)"/><rect x="322" y="128" width="136" height="88" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><path d="M 390 126 Q 390 84 312 84" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="5,3" marker-end="url(#bio-b2-2-u3-k6-arr)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">開花整合訊號：成花素（FT 蛋白）與春化作用</text><text x="96" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">成熟葉片（感光）</text><text x="96" y="196" text-anchor="middle" font-size="10" fill="#166534">光敏素啟動 FT 表現</text><text x="108" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#6d28d9">FT 蛋白經韌皮部上傳</text><text x="240" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">莖頂分生組織</text><text x="240" y="98" text-anchor="middle" font-size="10" fill="#9d174d">轉為花芽分生組織</text><text x="390" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">春化作用（低溫）</text><text x="390" y="176" text-anchor="middle" font-size="10" fill="#334155">表觀靜默抑制基因 FLC</text><text x="390" y="196" text-anchor="middle" font-size="10" fill="#1e40af">解除開花煞車</text><text x="240" y="242" text-anchor="middle" font-size="10" fill="#475569">嫁接實驗證實：只需將 1 片經適宜光週期誘導的葉片嫁接至未誘導植株，即可誘發開花</text></g></svg>`
                }
              ],
              quickCheck:
                "感知光週期的是「葉片」，但感受低溫春化作用的是「莖頂分生組織（或萌發胚）」；成花素 FT 是經由「韌皮部」而非木質部運輸。"
            }
          },
          confusions: [
            {
              title: "被子植物果實與種子各部位之染色體套數與遺傳來源",
              compareTable: {
                headers: ["部位名稱", "發育來源", "染色體套數", "遺傳基因型來源"],
                rows: [
                  ["胚（Embryo）", "受精卵（合子）", "2n", "父本 1n ＋ 母本 1n"],
                  ["胚乳（Endosperm）", "受精極核（三倍體核）", "3n", "母本 2n（兩個相同極核）＋ 父本 1n"],
                  ["種皮（Seed coat）", "母體胚珠之珠被", "2n", "100% 與母本相同"],
                  ["果皮（Pericarp）", "母體雌蕊之子房壁", "2n", "100% 與母本相同"]
                ]
              },
              trapAlert:
                "常考陷阱：若以基因型 aa 的母本與 AA 的父本雜交，所結種子的「種皮」與「果皮」基因型仍為母本的 aa，胚為 Aa，而胚乳為 Aaa（兩份母本 a + 一份父本 A）！"
            },
            {
              title: "短日照植物（SDP）vs 長日照植物（LDP）光週期判定",
              compareTable: {
                headers: ["比較項目", "短日照植物（實為長夜植物）", "長日照植物（實為短夜植物）"],
                rows: [
                  ["開花必要條件", "連續暗期 ≥ 臨界夜長", "連續暗期 ≤ 臨界夜長"],
                  ["暗期以紅光(R)中斷", "抑制開花（Pfr 升高）", "促進開花（Pfr 升高）"],
                  ["暗期 R 後緊接遠紅光(FR)", "恢復開花（Pfr 轉回 Pr）", "抑制開花（Pfr 轉回 Pr）"],
                  ["常見代表植物", "菊花、聖誕紅、水稻（秋冬開花）", "菠菜、鳶尾、小麥（春夏開花）"]
                ]
              },
              trapAlert:
                "常考陷阱：絕對不要直接用「日照是否大於 12 小時」來區分！應看「當連續暗期增長時開花與否」以及與該植物自身「臨界夜長」的比較。"
            }
          ],
          questions: [
            {
              id: "bio-b2-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "若以基因型為 aa 的純品系玉米作為母本，接受基因型為 AA 的純品系父本花粉進行授粉，則該次雜交所結出的玉米種子，其「種皮」、「胚」與「胚乳」的基因型依序為何？",
              options: [
                { label: "A", text: "種皮 aa、胚 Aa、胚乳 Aaa" },
                { label: "B", text: "種皮 Aa、胚 Aa、胚乳 AAa" },
                { label: "C", text: "種皮 aa、胚 Aa、胚乳 AAa" },
                { label: "D", text: "種皮 AA、胚 Aa、胚乳 Aaa" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：種皮由母體珠被發育，基因型完全同母本（aa）。",
                  "步驟 2：胚由精核基因 A ＋ 卵基因 a 結合，基因型為 Aa。",
                  "步驟 3：胚乳由精核基因 A ＋ 兩極核基因 a 與 a 結合，基因型為 Aaa。"
                ],
                conceptBasis: "種皮同母體；胚為父母各半；胚乳含兩份母本極核與一份父本精核。",
                optionAnalysis: {
                  A: "正確原因：種皮 aa（母本）、胚 Aa、胚乳 Aaa（2 母 1 父）。",
                  B: "錯誤原因：種皮不會因受精改變，且胚乳誤配成 2 父 1 母。",
                  C: "錯誤原因：胚乳誤將父本精核算成兩份（AAa）。",
                  D: "錯誤原因：種皮源自母本珠被而非父本。"
                }
              }
            },
            {
              id: "bio-b2-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "將一株盆栽雙子葉幼苗水平橫放於暗室中數日，結果莖部向上彎曲生長、根部向下彎曲生長。下列關於此現象的解釋何者正確？",
              options: [
                { label: "A", text: "重力使生長素聚集於莖與根的上側" },
                { label: "B", text: "重力使生長素聚集於莖與根的下側；下側高濃度生長素促進莖伸長，但抑制根伸長" },
                { label: "C", text: "根部不含生長素，其向下生長完全由乙烯控制" },
                { label: "D", text: "莖部因向光性向上彎曲，與重力無關" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：重力導致生長素 IAA 向根與莖的下側重新分布。",
                  "步驟 2：莖對 IAA 敏感度低，下側較高濃度促進伸長使莖上彎；根對 IAA 極敏感，下側高濃度反而抑制伸長使根下彎。"
                ],
                conceptBasis: "根與莖對生長素的最適濃度閾值不同，造成相同分布方向產生相反彎曲。",
                optionAnalysis: {
                  A: "錯誤原因：重力使 IAA 累積於「下側」而非上側。",
                  B: "正確原因：IAA 集中於下側，對莖為促進、對根為抑制。",
                  C: "錯誤原因：根部具 IAA 分布調控，向地性主要歸因於 IAA 濃度差異。",
                  D: "錯誤原因：實驗置於「暗室」中，排除光照影響，純屬重力向性。"
                }
              }
            },
            {
              id: "bio-b2-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "某短日照植物（長夜植物）的臨界夜長為 10 小時。若給予「12 小時光照 / 12 小時黑暗」的光週期，但在黑暗進行至第 6 小時時依序給予短暫閃光處理：先紅光（R）→ 再遠紅光（FR）→ 最後再紅光（R）。請問該植物最終是否會開花？",
              options: [
                { label: "A", text: "會開花，因為總黑暗時間仍達 12 小時" },
                { label: "B", text: "會開花，因為遠紅光已永久鎖定光敏素為 Pr 形式" },
                { label: "C", text: "不會開花，因為最後一道紅光將光敏素轉為 Pfr，打破了連續 10 小時以上的長夜" },
                { label: "D", text: "不會開花，因為短日照植物在 12 小時光照下永遠無法開花" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：Pr ⇌ Pfr 為完全可逆轉換，故閃光效應僅取決於「最後一道光」。",
                  "步驟 2：最後一道光為紅光（R），將 Pr 轉為 Pfr，相當於把 12 小時黑夜切斷成兩段各 6 小時（均小於臨界夜長 10 小時），故短日照植物不開花。"
                ],
                conceptBasis: "光敏素轉換可逆，暗期中斷判定看最後一道光：R 打破黑夜，FR 恢復黑夜。",
                optionAnalysis: {
                  A: "錯誤原因：重點是「連續」暗期而非總暗期，中斷後每段僅 6 小時不足 10 小時。",
                  B: "錯誤原因：遠紅光後的再次紅光已把 Pr 重新轉回 Pfr。",
                  C: "正確原因：最後一道紅光產生 Pfr 打斷長夜，抑制短日照植物開花。",
                  D: "錯誤原因：若無閃光中斷，12 小時連續暗期 ≥ 10 小時臨界夜長，原本會開花。"
                }
              }
            },
            {
              id: "bio-b2-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "進行植物組織培養時，若欲誘導菸草癒傷組織優先分化出「不定芽與嫩葉」而非不定根，培養基中植物激素的配方應如何調整？",
              options: [
                { label: "A", text: "大幅提高生長素（IAA）相對於細胞分裂素（CK）的濃度比值" },
                { label: "B", text: "大幅提高離層酸（ABA）與乙烯的濃度" },
                { label: "C", text: "僅加入高濃度吉貝素（GA）而不加任何生長素" },
                { label: "D", text: "提高細胞分裂素（CK）相對於生長素（IAA）的濃度比值" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：器官分化取決於 IAA 與 CK 的相對比例。",
                  "步驟 2：高 IAA/CK 誘導生根；低 IAA/CK（即高 CK/IAA）誘導長芽；兩者相當則維持未分化癒傷組織。"
                ],
                conceptBasis: "植物組織培養口訣：「高生長素生根，高細胞分裂素長芽」。",
                optionAnalysis: {
                  A: "錯誤原因：高 IAA/CK 比值會誘導「生根」而非長芽。",
                  B: "錯誤原因：ABA 與乙烯主要促進休眠、老化與離層，不誘導芽分化。",
                  C: "錯誤原因：GA 主要促莖伸長，不作為癒傷組織分化生芽的標準主控配方。",
                  D: "正確原因：高 CK/IAA 比例明確誘導癒傷組織分化出芽與葉。"
                }
              }
            },
            {
              id: "bio-b2-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "大麥種子吸水萌發時，胚會分泌特定激素擴散至包覆胚乳的「糊粉層」，誘導糊粉層細胞合成並分泌 α-澱粉酶以分解澱粉供胚生長。該激素為何？又何種激素會與之拮抗以維持種子休眠？",
              options: [
                { label: "A", text: "吉貝素（GA）誘導澱粉酶；離層酸（ABA）拮抗維持休眠" },
                { label: "B", text: "離層酸（ABA）誘導澱粉酶；吉貝素（GA）拮抗維持休眠" },
                { label: "C", text: "乙烯誘導澱粉酶；生長素（IAA）拮抗維持休眠" },
                { label: "D", text: "細胞分裂素（CK）誘導澱粉酶；乙烯拮抗維持休眠" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：種子吸水後胚分泌吉貝素（GA），啟動糊粉層轉錄 α-澱粉酶基因。",
                  "步驟 2：離層酸（ABA）則抑制澱粉酶合成並維持種子休眠，兩者比例決定萌發與否。"
                ],
                conceptBasis: "GA 打破種子休眠促進發芽，ABA 維持種子休眠，為經典激素拮抗配對。",
                optionAnalysis: {
                  A: "正確原因：GA 誘導糊粉層產 α-澱粉酶，ABA 拮抗抑制發芽。",
                  B: "錯誤原因：GA 與 ABA 的生理功能完全顛倒。",
                  C: "錯誤原因：大麥糊粉層澱粉酶誘導機制主控激素為 GA 與 ABA。",
                  D: "錯誤原因：CK 與乙烯並非此種子糊粉層反應的主導拮抗對。"
                }
              }
            },
            {
              id: "bio-b2-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "農民常在秋冬季夜晚於菊花田架設照明燈定時亮燈數十分鐘，以延後菊花開花期並精準配合春節市場需求。此農業應用的生理學原理為何？",
              options: [
                { label: "A", text: "菊花為長日照植物，夜間補光可促進其提早開花" },
                { label: "B", text: "菊花為短日照植物（長夜植物），夜間點燈打破連續長夜，延緩其開花" },
                { label: "C", text: "夜間補光可大幅提高氣溫以啟動春化作用" },
                { label: "D", text: "夜間照明能直接促使花田釋放大量乙烯催花" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：菊花屬典型短日照植物（長夜植物），秋冬夜晚變長原本會提早開花。",
                  "步驟 2：深夜短暫點燈（含紅光）將 Pr 轉為 Pfr 打破連續暗期，即可有效抑制花芽分化、控制花期。"
                ],
                conceptBasis: "電照菊係利用暗期中斷抑制短日照植物開花之經典光週期農業應用。",
                optionAnalysis: {
                  A: "錯誤原因：菊花是短日照植物，且點燈目的為「延後」而非提早開花。",
                  B: "正確原因：夜間閃照打斷連續長夜，抑制菊花提早開花。",
                  C: "錯誤原因：補光燈主要提供光敏素訊號而非升溫，且春化需要低溫。",
                  D: "錯誤原因：點燈是透過光敏素調控光週期，與乙烯無關。"
                }
              }
            },
            {
              id: "bio-b2-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分子生理",
              stem: "[超綱延伸] 依據解釋生長素（IAA）促進植物細胞伸長的「酸生長假說（Acid Growth Hypothesis）」，下列實驗預測何者最為合理？",
              options: [
                { label: "A", text: "將去頂燕麥胚芽鞘浸於 pH 8.5 的鹼性緩衝液中，能取代 IAA 引起劇烈細胞伸長" },
                { label: "B", text: "抑制細胞膜 H+-ATPase 活性後，加入外源 IAA 仍能正常使細胞壁酸化並快速伸長" },
                { label: "C", text: "將去頂胚芽鞘置於 pH 4.5 的酸性緩衝液中，即使未加 IAA 亦會活化擴張蛋白使細胞壁鬆弛並快速伸長" },
                { label: "D", text: "酸生長假說中的細胞伸長主要是靠細胞壁被強酸完全溶解消失所致" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：酸生長假說核心為：IAA → 活化 H+-ATPase → 細胞壁酸化（pH ~4.5）→ 活化擴張蛋白鬆弛纖維素氫鍵 → 膨壓拉長。",
                  "步驟 2：直接給予 pH 4.5 酸性環境可繞過 IAA 與質子幫浦，直接活化擴張蛋白引發伸長。"
                ],
                conceptBasis: "細胞壁酸化是 IAA 誘發細胞快速伸長的必要且充分中間步驟。",
                optionAnalysis: {
                  A: "錯誤原因：鹼性緩衝液會中和 H+，阻斷擴張蛋白活化而抑制伸長。",
                  B: "錯誤原因：抑制質子幫浦會使 IAA 無法酸化細胞壁，伸長受阻。",
                  C: "正確原因：pH 4.5 酸性環境直接活化擴張蛋白鬆弛細胞壁，印證酸生長假說。",
                  D: "錯誤原因：細胞壁並未溶解消失，而是氫鍵暫時鬆弛並在膨壓下拉伸重組。"
                }
              }
            },
            {
              id: "bio-b2-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 開花調控",
              stem: "[超綱延伸] 科學家將兩株同一品種的短日照植物 A、B 進行莖部嫁接（韌皮部相通），其中僅給予植株 A 的一片葉子適當的長夜誘導，植株 A 其餘部分與整株 B 皆維持於長日照（短夜）下，結果植株 B 竟然也順利開花。若在嫁接點下方將韌皮部環狀剝皮切斷，則植株 B 不再開花。此實驗最能支持下列何種結論？",
              options: [
                { label: "A", text: "感知光週期的部位為莖頂，並透過木質部將開花訊號運往葉片" },
                { label: "B", text: "短日照植物不需葉片即可直接靠根部完成光週期感應" },
                { label: "C", text: "光週期開花完全由氣態乙烯經空氣擴散傳遞至鄰株" },
                { label: "D", text: "葉片感知適宜光週期後會合成可移動的開花訊號（如成花素 FT 蛋白），並經由韌皮部傳遞至莖頂誘發開花" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：僅誘導 A 株單一葉片即可讓未受誘導的 B 株開花，證明葉片為感光部位且產生可跨株移動的開花物質。",
                  "步驟 2：切斷韌皮部即阻斷 B 株開花，證明該訊號（成花素 FT 蛋白）經由韌皮部運輸。"
                ],
                conceptBasis: "葉片感光產生 FT 蛋白，經韌皮部運至莖頂分生組織啟動開花轉錄程序。",
                optionAnalysis: {
                  A: "錯誤原因：感光部位是葉片而非莖頂，運輸途徑是韌皮部而非木質部。",
                  B: "錯誤原因：實驗中是葉片接受誘導，根部不負責光週期感應。",
                  C: "錯誤原因：若靠空氣氣態乙烯擴散，切斷韌皮部不會阻止 B 株開花。",
                  D: "正確原因：嫁接與環剝對照實驗完美驗證葉片產成花素並經韌皮部傳遞。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
