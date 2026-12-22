window.CHEM_DATA_G3 = {
  gradeId: "g3",
  gradeLabel: "高三選修化學 III～V",
  semesters: [
    {
      semesterId: "g3-1",
      semesterLabel: "三上",
      bookTitle: "選修化學 III：化學反應與平衡（二）",
      units: [
        {
          id: "g3-1-u1",
          gradeId: "g3",
          gradeLabel: "高三",
          semesterId: "g3-1",
          semesterLabel: "三上",
          bookLabel: "選修化學 III",
          code: "三上 Ch1",
          title: "酸鹼平衡、緩衝溶液與滴定曲線",
          subtitle: "Kw、Ka/Kb 與弱酸鹼 pH、鹽類水解、緩衝溶液與滴定指示劑",
          examTags: ["分科核心", "選修化學 III", "高頻計算"],
          summary:
            "掌握水與弱酸鹼的解離平衡、鹽類水解酸鹼性判定、緩衝溶液抗 pH 變化機制，以及酸鹼滴定曲線特徵點與指示劑選用。",
          lessons: {
            basic: {
              focus: "建立水的離子積 Kw、弱酸鹼解離常數 Ka/Kb 與鹽類水解的基礎定量觀念",
              keyPoints: [
                {
                  heading: "水的自身解離與溫度效應",
                  content:
                    "純水會進行微弱的自身解離：H₂O(l) ⇌ H⁺(aq) + OH⁻(aq)，ΔH > 0（吸熱）。25°C 時 Kw = [H⁺][OH⁻] = 1.0 × 10⁻¹⁴，pH + pOH = pKw = 14。溫度升高使平衡向右移動，Kw 增大，純水 [H⁺] = [OH⁻] > 10⁻⁷ M，pH < 7 但仍為中性。",
                  formula: "Kw = [H⁺][OH⁻]；pH + pOH = pKw（中性條件永遠為 [H⁺] = [OH⁻]）",
                  svgCaption: "純水 Kw 與中性 pH 隨溫度變化：升溫平衡右移，中性 pH < 7",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"純水自身解離與溫度對中性pH影響曲線圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u1-d1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"62\" y1=\"196\" x2=\"292\" y2=\"196\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"62\" y1=\"196\" x2=\"62\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"62\" y1=\"100\" x2=\"288\" y2=\"100\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/> <line x1=\"62\" y1=\"138\" x2=\"288\" y2=\"138\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/> <line x1=\"62\" y1=\"172\" x2=\"288\" y2=\"172\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"4,3\"/> <path d=\"M 66 66 Q 130 112, 199 138 T 286 166\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-linecap=\"round\"/> <line x1=\"119\" y1=\"100\" x2=\"119\" y2=\"196\" stroke=\"#059669\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/> <circle cx=\"119\" cy=\"100\" r=\"5\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"1.5\"/> <line x1=\"199\" y1=\"138\" x2=\"199\" y2=\"196\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/> <circle cx=\"199\" cy=\"138\" r=\"5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.5\"/> <rect x=\"310\" y=\"54\" width=\"152\" height=\"142\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.5\"/> <line x1=\"322\" y1=\"104\" x2=\"450\" y2=\"104\" stroke=\"#bfdbfe\" stroke-width=\"1.2\"/> <text x=\"54\" y=\"104\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">7.0</text> <text x=\"54\" y=\"142\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">6.5</text> <text x=\"54\" y=\"176\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">6.0</text> <text x=\"119\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" fill=\"#059669\" font-weight=\"600\">25°C</text> <text x=\"199\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"600\">60°C</text> <text x=\"282\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">100°C</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">純水自身解離（ΔH &gt; 0 吸熱）與中性 pH 變化</text> <text x=\"62\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">中性 pH</text> <text x=\"245\" y=\"227\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">溫度 T (°C)</text> <text x=\"128\" y=\"88\" font-size=\"11\" font-weight=\"600\" fill=\"#059669\">25°C：Kw=10⁻¹⁴</text> <text x=\"206\" y=\"128\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">60°C：Kw=10⁻¹³</text> <text x=\"386\" y=\"74\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">升溫平衡右移</text> <text x=\"386\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">H₂O ⇌ H⁺ + OH⁻</text> <text x=\"386\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">[H⁺] = [OH⁻] 增高</text> <text x=\"386\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"600\">pH &lt; 7 仍呈中性！</text> <text x=\"386\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">pH = pOH = ½pKw</text> <text x=\"386\" y=\"184\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">60°C 中性點 pH=6.5</text></g></svg>"
                },
                {
                  heading: "單質子弱酸與弱鹼的近似計算",
                  content:
                    "對初始濃度 C₀ 的單質子弱酸 HA（HA ⇌ H⁺ + A⁻），當解離度 α < 5%（通常 C₀ / Ka ≥ 400）時，可忽略分母解離量 x，快速求得 [H⁺] ≈ √(Ka × C₀)，解離度 α = [H⁺] / C₀ ≈ √(Ka / C₀)。弱鹼則以 Kb 與 [OH⁻] 類推。",
                  formula: "Ka = [H⁺][A⁻] / [HA] ≈ x² / C₀ ⇒ [H⁺] ≈ √(Ka · C₀)",
                  svgCaption: "強酸（100% 解離）vs 弱酸（α < 5% 部分解離）微觀粒子對比",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"強酸與弱酸解離度微觀粒子比較圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u1-d2-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#64748b\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"24\" y=\"54\" width=\"194\" height=\"134\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.8\"/> <rect x=\"262\" y=\"54\" width=\"194\" height=\"134\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.8\"/> <circle cx=\"58\" cy=\"96\" r=\"12\" fill=\"#dc2626\"/><text x=\"58\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">H⁺</text> <circle cx=\"102\" cy=\"116\" r=\"14\" fill=\"#fca5a5\" stroke=\"#b91c1c\" stroke-width=\"1.2\"/><text x=\"102\" y=\"120\" text-anchor=\"middle\" font-size=\"11\" fill=\"#7f1d1d\" font-weight=\"600\">Cl⁻</text> <circle cx=\"152\" cy=\"94\" r=\"12\" fill=\"#dc2626\"/><text x=\"152\" y=\"98\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">H⁺</text> <circle cx=\"190\" cy=\"118\" r=\"14\" fill=\"#fca5a5\" stroke=\"#b91c1c\" stroke-width=\"1.2\"/><text x=\"190\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#7f1d1d\" font-weight=\"600\">Cl⁻</text> <circle cx=\"64\" cy=\"154\" r=\"14\" fill=\"#fca5a5\" stroke=\"#b91c1c\" stroke-width=\"1.2\"/><text x=\"64\" y=\"158\" text-anchor=\"middle\" font-size=\"11\" fill=\"#7f1d1d\" font-weight=\"600\">Cl⁻</text> <circle cx=\"122\" cy=\"156\" r=\"12\" fill=\"#dc2626\"/><text x=\"122\" y=\"160\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">H⁺</text> <circle cx=\"174\" cy=\"158\" r=\"12\" fill=\"#dc2626\"/><text x=\"174\" y=\"162\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">H⁺</text> <rect x=\"280\" y=\"84\" width=\"34\" height=\"22\" rx=\"11\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"297\" y=\"99\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\" font-weight=\"600\">HA</text> <rect x=\"334\" y=\"86\" width=\"34\" height=\"22\" rx=\"11\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"351\" y=\"101\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\" font-weight=\"600\">HA</text> <rect x=\"392\" y=\"84\" width=\"34\" height=\"22\" rx=\"11\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"409\" y=\"99\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\" font-weight=\"600\">HA</text> <rect x=\"284\" y=\"122\" width=\"34\" height=\"22\" rx=\"11\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"301\" y=\"137\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\" font-weight=\"600\">HA</text> <rect x=\"396\" y=\"122\" width=\"34\" height=\"22\" rx=\"11\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"413\" y=\"137\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\" font-weight=\"600\">HA</text> <rect x=\"338\" y=\"156\" width=\"34\" height=\"22\" rx=\"11\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><text x=\"355\" y=\"171\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\" font-weight=\"600\">HA</text> <circle cx=\"352\" cy=\"130\" r=\"12\" fill=\"#dc2626\"/><text x=\"352\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">H⁺</text> <circle cx=\"298\" cy=\"166\" r=\"13\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><text x=\"298\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\" font-weight=\"600\">A⁻</text> <circle cx=\"240\" cy=\"120\" r=\"15\" fill=\"#e2e8f0\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/> <text x=\"240\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">VS</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">同濃度強酸 vs 弱酸微觀解離對比（0.10 M）</text> <text x=\"121\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">強酸 HCl（α = 100%）</text> <text x=\"359\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">弱酸 HA（α ≈ 1.3% &lt; 5%）</text> <text x=\"121\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" fill=\"#991b1b\">[H⁺] = C₀ = 0.10 M（pH = 1.0）</text> <text x=\"359\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e40af\">[H⁺] ≈ √(Ka·C₀)（多以分子存在）</text> <text x=\"240\" y=\"225\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">近似成立條件：C₀ / Ka ≥ 400（α &lt; 5% 可忽略分母 x）</text></g></svg>"
                },
                {
                  heading: "共軛酸鹼對與鹽類水解酸鹼性",
                  content:
                    "同一共軛酸鹼對在同溫下滿足 Ka × Kb = Kw。強酸弱鹼鹽（如 NH₄Cl）陽離子水解顯酸性；弱酸強鹼鹽（如 CH₃COONa）陰離子水解顯鹼性；強酸強鹼鹽（如 NaCl）不水解呈中性；弱酸弱鹼鹽則比較陽離子 Ka 與陰離子 Kb 大小決定酸鹼性。",
                  formula: "Ka × Kb = Kw（25°C 時為 1.0 × 10⁻¹⁴）",
                  svgCaption: "四類鹽類水解酸鹼性與 25°C pH 尺規（Ka×Kb=Kw）",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"四類鹽類水解酸鹼性與pH尺規對照圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><linearGradient id=\"g3u1-d3-ph\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\"> <stop offset=\"0%\" stop-color=\"#ef4444\"/> <stop offset=\"50%\" stop-color=\"#22c55e\"/> <stop offset=\"100%\" stop-color=\"#2563eb\"/> </linearGradient></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"34\" y=\"106\" width=\"412\" height=\"14\" rx=\"7\" fill=\"url(#g3u1-d3-ph)\"/> <line x1=\"110\" y1=\"96\" x2=\"110\" y2=\"128\" stroke=\"#b91c1c\" stroke-width=\"2\"/> <line x1=\"240\" y1=\"96\" x2=\"240\" y2=\"128\" stroke=\"#15803d\" stroke-width=\"2\"/> <line x1=\"370\" y1=\"96\" x2=\"370\" y2=\"128\" stroke=\"#1d4ed8\" stroke-width=\"2\"/> <rect x=\"24\" y=\"142\" width=\"136\" height=\"68\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.4\"/> <rect x=\"172\" y=\"142\" width=\"136\" height=\"68\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#86efac\" stroke-width=\"1.4\"/> <rect x=\"320\" y=\"142\" width=\"136\" height=\"68\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/> <text x=\"34\" y=\"98\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">0</text> <text x=\"240\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#15803d\">7</text> <text x=\"446\" y=\"98\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">14</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">鹽類水解酸鹼性與共軛關係（Ka × Kb = Kw）</text> <text x=\"110\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">酸性鹽（pH &lt; 7）</text> <text x=\"240\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#15803d\">中性鹽（pH = 7）</text> <text x=\"370\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">鹼性鹽（pH &gt; 7）</text> <text x=\"92\" y=\"162\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#991b1b\">強酸弱鹼鹽</text> <text x=\"92\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">如 NH₄Cl、FeCl₃</text> <text x=\"92\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">陽離子水解產 H⁺</text> <text x=\"240\" y=\"162\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#166534\">強酸強鹼鹽</text> <text x=\"240\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">如 NaCl、KNO₃</text> <text x=\"240\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#15803d\">陰陽離子皆不水解</text> <text x=\"388\" y=\"162\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">弱酸強鹼鹽</text> <text x=\"388\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">如 CH₃COONa</text> <text x=\"388\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1d4ed8\">陰離子水解產 OH⁻</text> <text x=\"240\" y=\"227\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">弱酸弱鹼鹽（如 NH₄CN）：比較陽離子 Ka 與陰離子 Kb 大小</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『誰強顯誰性，同強呈中性；弱酸弱鹼比大小，緩衝 pH 看 pKa 加對數比。』"
            },
            standard: {
              focus: "熟練緩衝溶液 Henderson-Hasselbalch 計算、多質子酸分步解離與滴定曲線判讀",
              keyPoints: [
                {
                  heading: "緩衝溶液組成與 Henderson-Hasselbalch 方程式",
                  content:
                    "緩衝溶液由濃度相近的共軛弱酸（HA）與共軛弱鹼（A⁻）組成（緩衝比例通常在 1/10 至 10 之間）。加入少量強酸或強鹼時，先計算完全中和後的莫耳數變化，再代入方程式求 pH。當 [HA] = [A⁻] 時，pH = pKa 且緩衝能力最強。",
                  formula: "pH = pKa + log([A⁻] / [HA]) = pKa + log(n(A⁻) / n(HA))",
                  svgCaption: "緩衝溶液抵抗外加少量強酸 H⁺ 或強鹼 OH⁻ 之微觀儲庫機制",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"緩衝溶液抵抗外加酸鹼之微觀機制圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u1-d4-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker><marker id=\"g3u1-d4-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"64\" width=\"128\" height=\"122\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.5\"/> <rect x=\"172\" y=\"52\" width=\"136\" height=\"146\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"2\"/> <rect x=\"334\" y=\"64\" width=\"128\" height=\"122\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.5\"/> <rect x=\"190\" y=\"114\" width=\"44\" height=\"60\" rx=\"6\" fill=\"#f59e0b\" opacity=\"0.85\"/> <rect x=\"246\" y=\"114\" width=\"44\" height=\"60\" rx=\"6\" fill=\"#0891b2\" opacity=\"0.85\"/> <text x=\"212\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">HA</text> <text x=\"268\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">A⁻</text> <line x1=\"146\" y1=\"125\" x2=\"170\" y2=\"125\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#g3u1-d4-r)\"/> <line x1=\"334\" y1=\"125\" x2=\"310\" y2=\"125\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#g3u1-d4-b)\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">緩衝溶液抗酸鹼機制（HA / A⁻ 雙向儲庫）</text> <text x=\"82\" y=\"86\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">加入少量 H⁺</text> <text x=\"82\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">由共軛鹼 A⁻ 吸收</text> <text x=\"82\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">A⁻ + H⁺ → HA</text> <text x=\"82\" y=\"154\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">A⁻ 略減、HA 略增</text> <text x=\"82\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#059669\">pH 僅微降</text> <text x=\"240\" y=\"74\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">共軛緩衝儲庫</text> <text x=\"240\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">[HA] ≈ [A⁻] 最佳</text> <text x=\"240\" y=\"191\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">pH = pKa</text> <text x=\"398\" y=\"86\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">加入少量 OH⁻</text> <text x=\"398\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">由弱酸 HA 中和</text> <text x=\"398\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#2563eb\">HA + OH⁻ → A⁻</text> <text x=\"398\" y=\"154\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">HA 略減、A⁻ 略增</text> <text x=\"398\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#059669\">pH 僅微升</text> <text x=\"240\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Henderson-Hasselbalch：pH = pKa + log([A⁻] / [HA])</text></g></svg>"
                },
                {
                  heading: "酸鹼滴定曲線的四大關鍵區域",
                  content:
                    "以強鹼滴定弱酸為例：①起點由弱酸 Ka 決定；②緩衝區包含半當量點（V = ½Veq，此時 pH = pKa）；③當量點只剩共軛弱鹼鹽水解，故 pH > 7（選酚酞 pH 8.2～10.0）；④過量區由過量強鹼濃度主導。強酸滴定弱鹼之當量點則 pH < 7（選甲基橙或甲基紅）。",
                  formula: "強鹼滴弱酸半當量點：pH = pKa；當量點：[OH⁻] ≈ √((Kw / Ka) · C鹽)",
                  svgCaption: "強酸強鹼（pH=7）vs 弱酸強鹼滴定曲線與指示劑變色區間",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"強酸強鹼與弱酸強鹼滴定pH曲線及指示劑變色區間對照圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u1-d5-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#7c3aed\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"54\" y=\"85\" width=\"260\" height=\"20\" fill=\"#f472b6\" opacity=\"0.22\"/> <rect x=\"54\" y=\"127\" width=\"260\" height=\"19\" fill=\"#fbbf24\" opacity=\"0.24\"/> <rect x=\"80\" y=\"131\" width=\"78\" height=\"30\" rx=\"6\" fill=\"#bbf7d0\" opacity=\"0.35\" stroke=\"#10b981\" stroke-width=\"1\" stroke-dasharray=\"3,2\"/> <line x1=\"54\" y1=\"194\" x2=\"318\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"54\" y1=\"194\" x2=\"54\" y2=\"38\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"119\" y1=\"118\" x2=\"119\" y2=\"194\" stroke=\"#059669\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/> <line x1=\"184\" y1=\"44\" x2=\"184\" y2=\"194\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/> <line x1=\"54\" y1=\"118\" x2=\"314\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/> <polyline points=\"54,183.1 67,182.2 86.5,180.7 119,178 151.5,174 171,169.3 177.5,165.9 180.8,162.5 182.7,158.2 183.7,151.6 184,118 184.3,84.4 185.3,77.9 187.3,73.6 190.5,70.4 197,67.2 216.5,63.2 249,60.4 281.5,59 314,58\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\"/> <polyline points=\"54,162.8 57.3,158.7 63.8,154.3 73.5,150.7 86.5,147.7 106,144.4 119,142.5 132,140.6 151.5,137.3 164.5,134.3 174.3,130.6 180.8,125.2 183,119.5 184,99.3 185,79.2 187.3,73.6 193.8,68.5 203.5,65.4 223,62.5 249,60.4 281.5,59 314,58\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.6\"/> <circle cx=\"184\" cy=\"118\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <circle cx=\"184\" cy=\"99\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <circle cx=\"119\" cy=\"143\" r=\"4.5\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <text x=\"48\" y=\"46\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">14</text> <text x=\"48\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">7</text> <text x=\"48\" y=\"197\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">0</text> <text x=\"119\" y=\"209\" text-anchor=\"middle\" font-size=\"11\" fill=\"#059669\">10</text> <text x=\"184\" y=\"209\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">20</text> <text x=\"310\" y=\"209\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">40</text> <rect x=\"326\" y=\"42\" width=\"138\" height=\"158\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.3\"/> <line x1=\"336\" y1=\"64\" x2=\"356\" y2=\"64\" stroke=\"#2563eb\" stroke-width=\"2.5\"/> <line x1=\"336\" y1=\"86\" x2=\"356\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"2.5\"/> <rect x=\"336\" y=\"104\" width=\"20\" height=\"10\" rx=\"2\" fill=\"#f472b6\" opacity=\"0.45\"/> <rect x=\"336\" y=\"126\" width=\"20\" height=\"10\" rx=\"2\" fill=\"#fbbf24\" opacity=\"0.5\"/> <circle cx=\"346\" cy=\"152\" r=\"4\" fill=\"#059669\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">強酸強鹼 vs 弱酸強鹼滴定曲線與指示劑</text> <text x=\"30\" y=\"88\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">pH</text> <text x=\"220\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">加入 0.10 M NaOH 體積 (mL)</text> <text x=\"192\" y=\"98\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">弱酸當量點 pH=8.7</text> <text x=\"192\" y=\"122\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">強酸當量點 pH=7.0</text> <text x=\"119\" y=\"112\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">緩衝區 (pKa)</text> <text x=\"362\" y=\"68\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">強酸+強鹼</text> <text x=\"362\" y=\"90\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">弱酸+強鹼</text> <text x=\"362\" y=\"113\" font-size=\"11\" fill=\"#9d174d\">酚酞 8.2–10.0</text> <text x=\"362\" y=\"135\" font-size=\"11\" fill=\"#92400e\">甲基紅 4.4–6.2</text> <text x=\"362\" y=\"156\" font-size=\"11\" fill=\"#047857\">半當量點 pKa</text> <text x=\"395\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">弱酸當量點選酚酞</text> <text x=\"395\" y=\"193\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">強酸強鹼兩者皆宜</text></g></svg>"
                },
                {
                  heading: "多質子酸與兩性鹽的酸鹼判定",
                  content:
                    "多質子酸（如 H₃PO₄、H₂CO₃）通常 Ka₁ >> Ka₂ >> Ka₃，純多質子酸水溶液的 [H⁺] 主要由第一級解離決定。配製特定 pH 緩衝液時，應選擇 pKa 最接近目標 pH 的共軛酸鹼對（如生理緩衝選 H₂PO₄⁻ / HPO₄²⁻，pKa₂ ≈ 7.21）。兩性鹽如 NaHCO₃ 需比較自身解離 Ka₂ 與水解 Kb = Kw/Ka₁。",
                  formula: "兩性離子 HA⁻：比較 Ka₂ 與 Kb = Kw / Ka₁（若 Kb > Ka₂ 則呈鹼性）",
                  svgCaption: "二質子酸（H₂A）雙當量點滴定曲線與兩緩衝區（pKa₁、pKa₂）特徵",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"二質子酸雙當量點滴定曲線圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"56\" y1=\"194\" x2=\"338\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"56\" y1=\"194\" x2=\"56\" y2=\"40\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"156\" y1=\"48\" x2=\"156\" y2=\"194\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/> <line x1=\"256\" y1=\"48\" x2=\"256\" y2=\"194\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/> <polyline points=\"56,172.6 66,169.4 81,166.7 106,161.9 131,156.7 146,151.1 153.5,143.6 156,135.1 158.5,125.4 166,119 181,113.4 206,108.3 231,103.1 246,97.6 253.5,90.1 256,80.4 258.5,71.9 266,67.6 281,64.4 306,61.1 331,59\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/> <circle cx=\"106\" cy=\"162\" r=\"4.5\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <circle cx=\"156\" cy=\"135\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <circle cx=\"206\" cy=\"108\" r=\"4.5\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <circle cx=\"256\" cy=\"80\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <text x=\"50\" y=\"48\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">14</text> <text x=\"50\" y=\"122\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">7</text> <text x=\"50\" y=\"197\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">0</text> <text x=\"156\" y=\"209\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">V₁</text> <text x=\"256\" y=\"209\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">2V₁</text> <rect x=\"346\" y=\"44\" width=\"120\" height=\"154\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">二質子酸（H₂A）雙當量點滴定曲線</text> <text x=\"32\" y=\"88\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">pH</text> <text x=\"205\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">加入 NaOH 體積 V</text> <text x=\"106\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">pKa₁</text> <text x=\"163\" y=\"140\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">第一當量點</text> <text x=\"206\" y=\"98\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">pKa₂</text> <text x=\"263\" y=\"84\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">第二當量點</text> <text x=\"406\" y=\"66\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5b21b6\">主導物種區間</text> <text x=\"406\" y=\"88\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">½V₁：H₂A / HA⁻</text> <text x=\"406\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">V₁：兩性鹽 HA⁻</text> <text x=\"406\" y=\"128\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">1.5V₁：HA⁻ / A²⁻</text> <text x=\"406\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">2V₁：正鹽 A²⁻</text> <text x=\"406\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">pH₁ ≈ ½(pKa₁+pKa₂)</text> <text x=\"406\" y=\"190\" text-anchor=\"middle\" font-size=\"11\" fill=\"#6d28d9\">選 pKa 近目標pH</text></g></svg>"
                }
              ],
              examTrend:
                "近年分科測驗極常結合『滴定曲線圖形判讀』考半當量點求 pKa、當量點稀釋後鹽濃度與水解 pH、指示劑選擇，以及利用多元酸各級 pKa 配製生物緩衝液的素養情境。"
            },
            advanced: {
              focus: "以電荷守恆、質量守恆與質子條件嚴格分析複雜酸鹼與極稀薄溶液系統",
              keyPoints: [
                {
                  heading: "電荷守恆、質量守恆與質子條件三式聯立",
                  content:
                    "對任意水溶液皆必成立電中性（電荷守恆：各陽離子濃度乘以價數總和＝各陰離子濃度乘以價數總和）與原子守恆（質量守恆）。以 0.10 M NaHCO₃ 為例：電荷守恆為 [Na⁺] + [H⁺] = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻]，質量守恆為 [Na⁺] = [H₂CO₃] + [HCO₃⁻] + [CO₃²⁻]，兩式相減得質子條件 [H⁺] + [H₂CO₃] = [CO₃²⁻] + [OH⁻]。",
                  formula: "[Na⁺] + [H⁺] = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻]；[H⁺] + [H₂CO₃] = [CO₃²⁻] + [OH⁻]",
                  isExtended: false,
                  svgCaption: "0.10 M NaHCO₃ 電荷守恆天平與質子條件聯立推導結構",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"碳酸氫鈉溶液電荷守恆與質子條件推導圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u1-d7-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#475569\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"24\" y=\"46\" width=\"206\" height=\"66\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.5\"/> <rect x=\"250\" y=\"46\" width=\"206\" height=\"66\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.5\"/> <circle cx=\"240\" cy=\"79\" r=\"13\" fill=\"#0f172a\"/> <text x=\"240\" y=\"83\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#ffffff\">=</text> <line x1=\"240\" y1=\"116\" x2=\"240\" y2=\"144\" stroke=\"#475569\" stroke-width=\"2\" marker-end=\"url(#g3u1-d7-arr)\"/> <rect x=\"34\" y=\"148\" width=\"412\" height=\"72\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.6\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">0.10 M NaHCO₃：電荷守恆與質量守恆聯立</text> <text x=\"127\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">正電荷總和（陽離子）</text> <text x=\"127\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">[Na⁺] + [H⁺]</text> <text x=\"353\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">負電荷總和（二價乘 2）</text> <text x=\"353\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#0f172a\">[HCO₃⁻] + 2[CO₃²⁻] + [OH⁻]</text> <text x=\"352\" y=\"135\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">減質量守恆：[Na⁺]=總含碳物種</text> <text x=\"240\" y=\"170\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">質子條件（Proton Balance）</text> <text x=\"240\" y=\"192\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">[H⁺] + [H₂CO₃] = [CO₃²⁻] + [OH⁻]</text> <text x=\"240\" y=\"211\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">得質子物種總和 ＝ 失質子物種總和（電中性必成立）</text></g></svg>"
                },
                {
                  heading: "兩性鹽精確 [H⁺] 推導與歧化微粒排序",
                  content:
                    "由 NaHCO₃ 質子條件聯立 Ka₁、Ka₂，當 C 夠大且 Ka₁C >> Kw 時，可導出 [H⁺] ≈ √(Ka₁·Ka₂)，即 pH ≈ (pKa₁ + pKa₂)/2，與濃度幾乎無關。此外因 2 HCO₃⁻ ⇌ H₂CO₃ + CO₃²⁻ 平衡，溶液中 [H₂CO₃] 與 [CO₃²⁻] 往往大於 [OH⁻] 數個數量級。",
                  formula: "[H⁺] ≈ √(Ka₁ · Ka₂) ⇒ pH ≈ (pKa₁ + pKa₂) / 2",
                  isExtended: true,
                  svgCaption: "兩性離子 HCO₃⁻ 水解與解離競爭及近似 pH 關係",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"兩性離子水解與解離競爭機制圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u1-d8-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker><marker id=\"g3u1-d8-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"182\" y=\"80\" width=\"116\" height=\"50\" rx=\"25\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"2\"/> <text x=\"240\" y=\"110\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#92400e\">HCO₃⁻</text> <line x1=\"180\" y1=\"105\" x2=\"128\" y2=\"105\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#g3u1-d8-b)\"/> <rect x=\"18\" y=\"64\" width=\"106\" height=\"82\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/> <line x1=\"300\" y1=\"105\" x2=\"352\" y2=\"105\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"4,2\" marker-end=\"url(#g3u1-d8-r)\"/> <rect x=\"356\" y=\"64\" width=\"106\" height=\"82\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.4\"/> <rect x=\"44\" y=\"166\" width=\"392\" height=\"54\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">兩性鹽（NaHCO₃）水解 vs 解離競爭分析</text> <text x=\"240\" y=\"66\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#b45309\">兩性核心物種</text> <text x=\"71\" y=\"86\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">水解（勝出！）</text> <text x=\"71\" y=\"106\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">H₂CO₃ + OH⁻</text> <text x=\"71\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#2563eb\">Kb ≈ 2.2×10⁻⁸</text> <text x=\"409\" y=\"86\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">解離（極弱）</text> <text x=\"409\" y=\"106\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">CO₃²⁻ + H⁺</text> <text x=\"409\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">Ka₂ = 4.7×10⁻¹¹</text> <text x=\"240\" y=\"188\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Kb &gt;&gt; Ka₂ ⇒ 呈弱鹼性（pH ≈ ½(pKa₁ + pKa₂) ≈ 8.34）</text> <text x=\"240\" y=\"209\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">濃度排序：[Na⁺] &gt; [HCO₃⁻] &gt; [H₂CO₃] &gt; [CO₃²⁻] &gt; [OH⁻] &gt; [H⁺]</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "超稀薄強酸（≤ 10⁻⁶ M）的水自身解離修正",
                  content:
                    "課內一般直接以 pH = -log C 計算強酸，但在濃度低至 10⁻⁷ M（如 1.0 × 10⁻⁷ M HCl）時，不可忽略水的自身解離，也不能單純將 10⁻⁷ 與 10⁻⁷ 相加（同離子效應會抑制水自解離）。必須由電荷守恆 [H⁺] = C + Kw/[H⁺] 解一元二次方程式，得出 [H⁺] = 1.618 × 10⁻⁷ M、pH ≈ 6.79。",
                  formula: "[H⁺]² - C[H⁺] - Kw = 0 ⇒ [H⁺] = (C + √(C² + 4Kw)) / 2"
                },
                {
                  badge: "[超綱延伸]",
                  title: "酸鹼滴定中的分布分率（α-fraction）圖譜",
                  content:
                    "課內只計算單點 pH，大學分析化學進一步以分布分率 α₀, α₁, α₂ 描繪多質子酸各型態隨 pH 變化的曲線：每當 pH = pKaₙ 時，相鄰兩共軛物種曲線相交且各占 50%，可直觀判斷任意 pH 下溶液中的優勢微粒。",
                  formula: "α(HA) = [H⁺] / ([H⁺] + Ka)；α(A⁻) = Ka / ([H⁺] + Ka)",
                  svgCaption: "[超綱延伸] 碳酸分布分率曲線：交點即 pKa₁ 與 pKa₂",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"碳酸分布分率隨pH變化曲線圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"56\" y1=\"194\" x2=\"362\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"56\" y1=\"194\" x2=\"56\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"56\" y1=\"124\" x2=\"356\" y2=\"124\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/> <line x1=\"165\" y1=\"54\" x2=\"165\" y2=\"194\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/> <line x1=\"264\" y1=\"54\" x2=\"264\" y2=\"194\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/> <polyline points=\"56,54 66,54 76,54 86,54.1 96,54.2 106,54.6 116,55.6 126,57.8 136,63.3 146,75.1 156,97.2 166,128 176,157.3 186,176.7 196,186.6 206,190.9 216,192.8 226,193.5 236,193.8 246,193.9 256,194 266,194 276,194 286,194 296,194 306,194 316,194 326,194 336,194 346,194\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/> <polyline points=\"56,194 66,194 76,194 86,193.9 96,193.8 106,193.4 116,192.4 126,190.2 136,184.7 146,172.9 156,150.8 166,120 176,90.7 186,71.4 196,61.7 206,57.7 216,56.8 226,58.5 236,63.8 246,76 256,98.6 266,129.6 276,158.6 286,177.4 296,186.9 306,191.1 316,192.8 326,193.5 336,193.8 346,193.9\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\"/> <polyline points=\"56,194 66,194 76,194 86,194 96,194 106,194 116,194 126,194 136,194 146,194 156,194 166,194 176,194 186,193.9 196,193.8 206,193.4 216,192.4 226,190 236,184.4 246,172 256,149.4 266,118.4 276,89.4 286,70.6 296,61.1 306,56.9 316,55.2 326,54.5 336,54.2 346,54.1\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/> <circle cx=\"165\" cy=\"124\" r=\"4.5\" fill=\"#0f172a\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <circle cx=\"264\" cy=\"124\" r=\"4.5\" fill=\"#0f172a\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <text x=\"48\" y=\"58\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">1.0</text> <text x=\"48\" y=\"128\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">0.5</text> <text x=\"48\" y=\"198\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">0</text> <text x=\"56\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">2</text> <text x=\"165\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">6.35</text> <text x=\"264\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">10.33</text> <text x=\"356\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">14</text> <rect x=\"370\" y=\"56\" width=\"96\" height=\"134\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.3\"/> <line x1=\"380\" y1=\"80\" x2=\"398\" y2=\"80\" stroke=\"#dc2626\" stroke-width=\"2.5\"/> <line x1=\"380\" y1=\"104\" x2=\"398\" y2=\"104\" stroke=\"#059669\" stroke-width=\"2.5\"/> <line x1=\"380\" y1=\"128\" x2=\"398\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">[超綱] 碳酸分布分率（α-fraction）隨 pH 變化</text> <text x=\"32\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">α</text> <text x=\"210\" y=\"227\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">溶液 pH 值（交點即 pKa₁、pKa₂）</text> <text x=\"102\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">H₂CO₃</text> <text x=\"214\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">HCO₃⁻</text> <text x=\"314\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">CO₃²⁻</text> <text x=\"404\" y=\"84\" font-size=\"11\" fill=\"#dc2626\">α₀ H₂CO₃</text> <text x=\"404\" y=\"108\" font-size=\"11\" fill=\"#059669\">α₁ HCO₃⁻</text> <text x=\"404\" y=\"132\" font-size=\"11\" fill=\"#2563eb\">α₂ CO₃²⁻</text> <text x=\"418\" y=\"158\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">交點各 50%</text> <text x=\"418\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">pH = pKaₙ</text></g></svg>"
                }
              ]
            }
          },
          confusions: [
            {
              title: "當量點（Equivalence Point）vs 滴定終點（Endpoint）vs 半當量點",
              compareTable: {
                headers: ["比較項目", "當量點", "滴定終點", "半當量點"],
                rows: [
                  ["定義", "酸與鹼恰按化學計量完全反應之理論點", "指示劑顏色發生明顯轉變之實驗停止點", "加入強鹼（或強酸）體積為當量點一半時"],
                  ["pH 特徵", "強酸強鹼 = 7；弱酸強鹼 > 7；強酸弱鹼 < 7", "取決於所選指示劑之變色 pH 範圍", "弱酸滴定時 pH = pKa（弱鹼時 pOH = pKb）"],
                  ["緩衝能力", "極弱（pH 劇烈突躍）", "理想應落於當量點突躍區內", "最強（[HA] = [A⁻]）"]
                ]
              },
              trapAlert:
                "防呆提醒：計算當量點鹽類水解 pH 時，切記總體積為『酸體積＋鹼體積』，鹽濃度必定被稀釋！例如 0.10 M 等體積中和後鹽濃度為 0.050 M 而非 0.10 M。"
            },
            {
              title: "稀釋效應對『弱酸解離度 α』與『[H⁺] 濃度』的影響",
              compareTable: {
                headers: ["比較項目", "弱酸加水稀釋", "緩衝溶液加水稀釋（適量）"],
                rows: [
                  ["平衡移動方向", "向右移動（離子總莫耳數增加）", "共軛酸與共軛鹼濃度等比例下降"],
                  ["解離度 α", "增大（α ≈ √(Ka/C)）", "微幅變動但 [A⁻]/[HA] 比值幾乎不變"],
                  ["[H⁺] 與 pH 變化", "[H⁺] 下降、pH 上升（稀釋效果大於解離增加）", "pH 幾乎維持不變，但『緩衝容量』下降"]
                ]
              },
              trapAlert:
                "常見迷思：誤以為弱酸稀釋後平衡向右，[H⁺] 就會上升！實際上體積變大的稀釋效應遠超過平衡右移增加的 H⁺ 莫耳數，因此 [H⁺] 必然下降、pH 必然上升。"
            }
          ],
          questions: [
            {
              id: "g3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "分科基礎",
              stem: "水的自身解離反應 H₂O(l) ⇌ H⁺(aq) + OH⁻(aq) 為吸熱反應。已知 25°C 時 Kw = 1.0 × 10⁻¹⁴，60°C 時 Kw = 1.0 × 10⁻¹³。關於 60°C 純水之性質敘述，下列何者正確？",
              options: [
                { label: "A", text: "因 pH = 6.5 < 7，故 60°C 的純水呈微酸性" },
                { label: "B", text: "因溫度升高使水分子不易解離，故 [H⁺] 小於 1.0 × 10⁻⁷ M" },
                { label: "C", text: "呈中性，且 [H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M" },
                { label: "D", text: "呈中性，且 pH = 6.5、pOH = 6.5" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：純水自身解離生成等莫耳的 H⁺ 與 OH⁻，故不論溫度高低皆滿足 [H⁺] = [OH⁻]，必然呈中性。",
                  "步驟 2：60°C 時 Kw = [H⁺][OH⁻] = [H⁺]² = 1.0 × 10⁻¹³，開根號得 [H⁺] = [OH⁻] = 10⁻⁶.⁵ ≈ 3.16 × 10⁻⁷ M。",
                  "步驟 3：取負對數得 pH = -log(10⁻⁶.⁵) = 6.5，pOH = 6.5，且 pH + pOH = pKw = 13。"
                ],
                conceptBasis: "中性定義為 [H⁺] = [OH⁻]（即 pH = pOH = ½ pKw），僅在 25°C 時中性恰為 pH = 7。",
                optionAnalysis: {
                  A: "錯誤原因：pH < 7 僅在 25°C 代表酸性；60°C 中性點為 pH = 6.5，純水仍呈中性。",
                  B: "錯誤原因：水自身解離為吸熱反應（ΔH > 0），升溫使平衡向右，Kw 與 [H⁺] 皆增大。",
                  C: "錯誤原因：60°C 時 [H⁺] = √(1.0 × 10⁻¹³) ≈ 3.16 × 10⁻⁷ M，大於 1.0 × 10⁻⁷ M。",
                  D: "正確原因：純水維持 [H⁺] = [OH⁻] 呈中性，且 pH = pOH = ½ pKw = 6.5。"
                }
              }
            },
            {
              id: "g3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "25°C 時，醋酸（CH₃COOH）的解離常數 Ka = 1.8 × 10⁻⁵。則 0.10 M 醋酸水溶液中的 [H⁺] 與解離度 α 分別約為何？（已知 √1.8 ≈ 1.34）",
              options: [
                { label: "A", text: "[H⁺] ≈ 1.34 × 10⁻³ M，解離度約 1.34%" },
                { label: "B", text: "[H⁺] ≈ 1.8 × 10⁻⁶ M，解離度約 0.0018%" },
                { label: "C", text: "[H⁺] ≈ 1.34 × 10⁻² M，解離度約 13.4%" },
                { label: "D", text: "[H⁺] ≈ 0.10 M，解離度為 100%" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：檢查近似條件 C₀ / Ka = 0.10 / (1.8 × 10⁻⁵) ≈ 5556 >> 400，可使用弱酸近似公式。",
                  "步驟 2：[H⁺] ≈ √(Ka × C₀) = √(1.8 × 10⁻⁵ × 0.10) = √(1.8 × 10⁻⁶) = 1.34 × 10⁻³ M。",
                  "步驟 3：解離度 α = [H⁺] / C₀ = (1.34 × 10⁻³) / 0.10 = 1.34 × 10⁻² = 1.34%（< 5%，確認近似有效）。"
                ],
                conceptBasis: "單質子弱酸解離平衡近似式：[H⁺] ≈ √(Ka · C₀)，α = [H⁺] / C₀。",
                optionAnalysis: {
                  A: "正確原因：代入弱酸近似式求得 [H⁺] ≈ 1.34 × 10⁻³ M、α ≈ 1.34%。",
                  B: "錯誤原因：直接計算 Ka × C₀ = 1.8 × 10⁻⁶ 而忘記開平方根。",
                  C: "錯誤原因：將 10⁻⁶ 開根號誤算為 10⁻²，正確應為 10⁻³。",
                  D: "錯誤原因：誤將弱酸醋酸當成強酸完全解離。"
                }
              }
            },
            {
              id: "g3-1-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "分科基礎",
              stem: "25°C 下，將下列四種鹽類分別配製成 0.10 M 水溶液，何者呈鹼性？",
              options: [
                { label: "A", text: "NH₄Cl" },
                { label: "B", text: "NaNO₃" },
                { label: "C", text: "CH₃COONa" },
                { label: "D", text: "FeCl₃" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：判斷各鹽類對應之酸鹼來源與離子是否會與水反應（水解）。",
                  "步驟 2：CH₃COONa 為弱酸（CH₃COOH）與強鹼（NaOH）所成之鹽，陰離子 CH₃COO⁻ 會發生水解：CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻。",
                  "步驟 3：生成多餘 OH⁻ 使 [OH⁻] > [H⁺]，故水溶液呈鹼性。"
                ],
                conceptBasis: "鹽類水解規律：弱酸強鹼鹽陰離子水解呈鹼性；強酸弱鹼鹽或高價金屬陽離子水解呈酸性。",
                optionAnalysis: {
                  A: "錯誤原因：NH₄Cl 為強酸弱鹼鹽，NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺，呈酸性。",
                  B: "錯誤原因：NaNO₃ 為強酸強鹼鹽，Na⁺ 與 NO₃⁻ 皆不水解，呈中性。",
                  C: "正確原因：CH₃COO⁻ 為弱酸共軛鹼，水解產生 OH⁻ 使溶液呈鹼性。",
                  D: "錯誤原因：Fe³⁺ 具高電荷密度，其水合離子 [Fe(H₂O)₆]³⁺ 易釋出 H⁺ 水解呈酸性。"
                }
              }
            },
            {
              id: "g3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "25°C 時，將 500 mL、0.20 M CH₃COOH(aq) 與 500 mL、0.20 M CH₃COONa(aq) 混合形成 1.0 L 緩衝溶液（已知 CH₃COOH 之 Ka = 1.8 × 10⁻⁵，log 1.8 ≈ 0.26，log 2 ≈ 0.30，log 3 ≈ 0.48）。若再加入 0.020 mol 固體 NaOH（忽略體積變化），則反應達平衡後溶液的 pH 約為多少？",
              options: [
                { label: "A", text: "4.56" },
                { label: "B", text: "4.74" },
                { label: "C", text: "4.92" },
                { label: "D", text: "12.30" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算混合後初始莫耳數：n(CH₃COOH) = 0.500 × 0.20 = 0.100 mol；n(CH₃COO⁻) = 0.500 × 0.20 = 0.100 mol。",
                  "步驟 2：加入 0.020 mol NaOH 會與弱酸完全中和：CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O。反應後 n(CH₃COOH) = 0.100 - 0.020 = 0.080 mol；n(CH₃COO⁻) = 0.100 + 0.020 = 0.120 mol。",
                  "步驟 3：計算 pKa = -log(1.8 × 10⁻⁵) = 5 - 0.26 = 4.74。",
                  "步驟 4：代入 Henderson-Hasselbalch 方程式：pH = 4.74 + log(0.120 / 0.080) = 4.74 + log(3/2) = 4.74 + (0.48 - 0.30) = 4.92。"
                ],
                conceptBasis: "緩衝溶液加入強鹼時，弱酸減少、共軛鹼等量增加，再代入 pH = pKa + log(n(A⁻)/n(HA))。",
                optionAnalysis: {
                  A: "錯誤原因：將對數內共軛鹼與弱酸比例倒置（算成 4.74 - 0.18 = 4.56），加入強鹼應使 pH 微升而非下降。",
                  B: "錯誤原因：4.74 為加入 NaOH 前的初始緩衝溶液 pH，未計入 NaOH 中和造成的比例變化。",
                  C: "正確原因：中和後 n(A⁻)/n(HA) = 0.120/0.080 = 1.5，pH = 4.74 + 0.18 = 4.92。",
                  D: "錯誤原因：忽略緩衝溶液的中和作用，直接將 0.020 mol NaOH 溶於 1 L 水中算得 pOH = 1.70、pH = 12.30。"
                }
              }
            },
            {
              id: "g3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科高頻",
              stem: "25°C 下，以 0.10 M NaOH(aq) 滴定 20.0 mL、0.10 M CH₃COOH(aq)（Ka = 1.8 × 10⁻⁵，pKa = 4.74）。下列關於此滴定過程的敘述，何者正確？",
              options: [
                { label: "A", text: "當量點時溶液 pH = 7.00，選用甲基橙或酚酞作為指示劑皆合適" },
                { label: "B", text: "加入 10.0 mL NaOH 時達半當量點，此時溶液 pH = 4.74 且緩衝能力最強" },
                { label: "C", text: "達當量點時，溶液中 [CH₃COO⁻] 等於 0.10 M" },
                { label: "D", text: "達當量點時，溶液中離子濃度滿足 [Na⁺] = [CH₃COO⁻]" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：達當量點需加入 0.10 M NaOH 體積為 20.0 mL，總體積變為 40.0 mL，生成 0.050 M CH₃COONa。",
                  "步驟 2：加入 10.0 mL NaOH 時恰中和一半醋酸（半當量點），此時 n(CH₃COOH) = n(CH₃COO⁻)，故 pH = pKa = 4.74，為最佳緩衝點。",
                  "步驟 3：當量點因 CH₃COO⁻ 水解（Kb = 5.56 × 10⁻¹⁰），[OH⁻] ≈ √(5.56 × 10⁻¹⁰ × 0.050) ≈ 5.3 × 10⁻⁶ M，pH ≈ 8.72 > 7，應選變色區在鹼性的酚酞（8.2～10.0）。",
                  "步驟 4：由電荷守恆 [Na⁺] + [H⁺] = [CH₃COO⁻] + [OH⁻]，當量點呈鹼性 [OH⁻] > [H⁺]，故 [Na⁺] > [CH₃COO⁻]。"
                ],
                conceptBasis: "強鹼滴定弱酸曲線：半當量點 pH = pKa；當量點鹽濃度減半且因陰離子水解 pH > 7。",
                optionAnalysis: {
                  A: "錯誤原因：當量點為 CH₃COONa 水溶液，水解呈鹼性（pH ≈ 8.72），不可選酸性區變色的甲基橙（3.1～4.4）。",
                  B: "正確原因：加入 10.0 mL NaOH 恰為當量點體積一半，[HA] = [A⁻]，故 pH = pKa = 4.74 且抗酸鹼緩衝能力最強。",
                  C: "錯誤原因：混合後總體積倍增為 40.0 mL，鹽的初始形式濃度稀釋為 0.050 M（而非 0.10 M）。",
                  D: "錯誤原因：當量點 [OH⁻] > [H⁺]，依電荷守恆可知 [Na⁺] > [CH₃COO⁻]（因部分 CH₃COO⁻ 水解轉為 CH₃COOH）。"
                }
              }
            },
            {
              id: "g3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "25°C 時，磷酸（H₃PO₄）的三級解離常數分別為 Ka₁ = 7.5 × 10⁻³（pKa₁ ≈ 2.12）、Ka₂ = 6.2 × 10⁻⁸（pKa₂ ≈ 7.21）、Ka₃ = 4.8 × 10⁻¹³（pKa₃ ≈ 12.32）。若要配製 pH = 7.21 的磷酸鹽生理緩衝溶液，應將下列哪一組物質以等莫耳比混合溶於水中？",
              options: [
                { label: "A", text: "H₃PO₄ 與 NaH₂PO₄" },
                { label: "B", text: "NaH₂PO₄ 與 Na₂HPO₄" },
                { label: "C", text: "Na₂HPO₄ 與 Na₃PO₄" },
                { label: "D", text: "H₃PO₄ 與 Na₂HPO₄" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：緩衝溶液以等莫耳比混合共軛酸鹼對時，pH = pKa + log(1) = pKa。",
                  "步驟 2：目標 pH = 7.21 對應磷酸第二級解離 pKa₂ = 7.21，其解離式為 H₂PO₄⁻ ⇌ H⁺ + HPO₄²⁻。",
                  "步驟 3：因此共軛酸為 H₂PO₄⁻（NaH₂PO₄）、共軛鹼為 HPO₄²⁻（Na₂HPO₄）。"
                ],
                conceptBasis: "多質子酸配製緩衝液時，須挑選 pKa 最接近目標 pH 的相鄰共軛酸鹼對。",
                optionAnalysis: {
                  A: "錯誤原因：H₃PO₄ / H₂PO₄⁻ 對應第一級解離，等莫耳混合 pH ≈ pKa₁ = 2.12。",
                  B: "正確原因：H₂PO₄⁻ / HPO₄²⁻ 對應第二級解離，等莫耳混合時 pH = pKa₂ = 7.21。",
                  C: "錯誤原因：HPO₄²⁻ / PO₄³⁻ 對應第三級解離，等莫耳混合 pH ≈ pKa₃ = 12.32。",
                  D: "錯誤原因：等莫耳 H₃PO₄ 與 HPO₄²⁻ 會先發生質子轉移反應（H₃PO₄ + HPO₄²⁻ → 2 H₂PO₄⁻），幾乎全部轉為兩性鹽 NaH₂PO₄，pH ≈ (2.12 + 7.21)/2 ≈ 4.67。"
                }
              }
            },
            {
              id: "g3-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科高階",
              stem: "25°C 時，已知碳酸（H₂CO₃）之 Ka₁ = 4.5 × 10⁻⁷、Ka₂ = 4.7 × 10⁻¹¹。針對 0.10 M 碳酸氫鈉（NaHCO₃）水溶液的平衡分析，下列敘述何者正確？",
              options: [
                { label: "A", text: "因 HCO₃⁻ 的水解常數 Kb（約 2.2 × 10⁻⁸）大於其解離常數 Ka₂（4.7 × 10⁻¹¹），故水溶液呈鹼性" },
                { label: "B", text: "依電荷守恆關係，溶液中必滿足 [Na⁺] + [H⁺] = [HCO₃⁻] + [CO₃²⁻] + [OH⁻]" },
                { label: "C", text: "依質量守恆關係，溶液中必滿足 [Na⁺] = [H₂CO₃] + [HCO₃⁻] + 2[CO₃²⁻]" },
                { label: "D", text: "若加水稀釋至 0.010 M，因 [OH⁻] 濃度降低，溶液將轉變為酸性" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：HCO₃⁻ 兼具酸鹼兩性：解離為酸的常數 Ka₂ = 4.7 × 10⁻¹¹；水解為鹼（HCO₃⁻ + H₂O ⇌ H₂CO₃ + OH⁻）之常數 Kb = Kw / Ka₁ = (1.0 × 10⁻¹⁴) / (4.5 × 10⁻⁷) ≈ 2.22 × 10⁻⁸。",
                  "步驟 2：比較 Kb (2.22 × 10⁻⁸) >> Ka₂ (4.7 × 10⁻¹¹)，水解傾向遠大於解離傾向，故 NaHCO₃ 水溶液呈弱鹼性（pH ≈ ½(pKa₁ + pKa₂) ≈ 8.34）。",
                  "步驟 3：核對守恆式：電荷守恆須對二價離子 CO₃²⁻ 乘以 2，即 [Na⁺] + [H⁺] = [HCO₃⁻] + 2[CO₃²⁻] + [OH⁻]；碳原子質量守恆每個含碳物種係數皆為 1，即 [Na⁺] = [H₂CO₃] + [HCO₃⁻] + [CO₃²⁻]。"
                ],
                conceptBasis: "兩性鹽酸鹼性由 Kb = Kw/Ka₁ 與 Ka₂ 大小決定；電荷守恆計入離子價數，質量守恆計入原子個數。",
                optionAnalysis: {
                  A: "正確原因：HCO₃⁻ 之水解常數 Kb ≈ 2.2 × 10⁻⁸ 遠大於解離常數 Ka₂，因此產生多餘 OH⁻ 使溶液呈鹼性。",
                  B: "錯誤原因：CO₃²⁻ 帶 2 單位負電，電荷守恆式中必須寫成 2[CO₃²⁻]。",
                  C: "錯誤原因：質量守恆依碳原子數計算，CO₃²⁻ 僅含 1 個碳原子，係數應為 1 而非 2。",
                  D: "錯誤原因：稀釋僅使溶液鹼性微弱趨近中性（pH 仍 > 7），絕不會由鹼轉酸。"
                }
              }
            },
            {
              id: "g3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 25°C 時，將極微量鹽酸溶於純水中，配製成濃度為 1.0 × 10⁻⁷ M 的 HCl(aq) 溶液。計入水的自身解離與同離子效應後，此溶液的精確 pH 值最接近下列何者？（已知 √5 ≈ 2.236，log 1.62 ≈ 0.21）",
              options: [
                { label: "A", text: "7.00，因鹽酸濃度恰等於純水中的 [H⁺]，呈現中性" },
                { label: "B", text: "6.70，因總 [H⁺] 等於 1.0 × 10⁻⁷ + 1.0 × 10⁻⁷ = 2.0 × 10⁻⁷ M" },
                { label: "C", text: "7.21，因極稀酸液引發水自解離反轉而呈微鹼性" },
                { label: "D", text: "6.79，由電荷守恆 [H⁺] = [Cl⁻] + Kw / [H⁺] 解得 [H⁺] ≈ 1.62 × 10⁻⁷ M" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：HCl 完全解離得 [Cl⁻] = 1.0 × 10⁻⁷ M，但因濃度與水自解離同數量級，不可忽略水的貢獻。",
                  "步驟 2：依電荷守恆 [H⁺] = [Cl⁻] + [OH⁻] = 1.0 × 10⁻⁷ + (1.0 × 10⁻¹⁴) / [H⁺]。",
                  "步驟 3：令 [H⁺] = x × 10⁻⁷ M，整理得 x² - x - 1 = 0，取正根 x = (1 + √5) / 2 ≈ 1.618，故 [H⁺] ≈ 1.62 × 10⁻⁷ M（此時水僅貢獻 [OH⁻] = 0.62 × 10⁻⁷ M）。",
                  "步驟 4：pH = -log(1.62 × 10⁻⁷) = 7 - 0.21 = 6.79。"
                ],
                conceptBasis: "[超綱延伸] 極稀薄強酸／強鹼須聯立電荷守恆與 Kw 解一元二次方程式，同時納入同離子效應對水自解離的抑制。",
                optionAnalysis: {
                  A: "錯誤原因：直接套用 pH = -log(10⁻⁷) = 7.00 忽略了水的自身解離；酸性溶液不論多稀，pH 必小於 7。",
                  B: "錯誤原因：直接將純水原來的 10⁻⁷ M 與鹽酸 10⁻⁷ M 相加，未考慮鹽酸釋出的 H⁺ 會依勒沙特列原理抑制水的解離。",
                  C: "錯誤原因：加入強酸不可能使溶液變成 pH > 7 的鹼性。",
                  D: "正確原因：聯立電荷守恆與 Kw 解出 [H⁺] = 1.618 × 10⁻⁷ M，取負對數得 pH ≈ 6.79。"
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
          bookLabel: "選修化學 III",
          code: "三上 Ch2",
          title: "難溶鹽的溶解度積 Ksp",
          subtitle: "Ksp 與莫耳溶解度 s 換算、沉澱生成 Q vs Ksp、同離子效應、酸鹼與錯合影響、分步沉澱",
          examTags: ["分科核心", "選修化學 III", "沉澱平衡"],
          summary:
            "理解難溶電解質的異相溶解平衡與 Ksp 意義，精準換算不同化學計量鹽類的莫耳溶解度，並運用 Q vs Ksp、同離子效應、pH 控制與分步沉澱解決分離問題。",
          lessons: {
            basic: {
              focus: "建立 Ksp 定義、各類鹽型 Ksp 與莫耳溶解度 s 的換算公式，以及離子積 Q 判別沉澱",
              keyPoints: [
                {
                  heading: "溶解度積常數 Ksp 與鹽型換算",
                  content:
                    "對難溶鹽 AₘBₙ(s) ⇌ m Aⁿ⁺(aq) + n Bᵐ⁻(aq)，平衡常數 Ksp = [Aⁿ⁺]ᵐ[Bᵐ⁻]ⁿ（純固體不列入），僅隨溫度改變。設純水中莫耳溶解度為 s mol/L，則 [Aⁿ⁺] = ms、[Bᵐ⁻] = ns，不同鹽型的 Ksp 公式截然不同，比較溶解度前必須先換算成 s。",
                  formula: "AB 型：Ksp = s²；AB₂ / A₂B 型：Ksp = 4s³；AB₃ 型：Ksp = 27s⁴；A₂B₃ 型：Ksp = 108s⁵",
                  svgCaption: "不同鹽型 Ksp 與溶解度：Ag₂CrO₄ 反大於 AgCl",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"不同鹽型Ksp與莫耳溶解度s比較圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"48\" width=\"212\" height=\"46\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/> <rect x=\"20\" y=\"102\" width=\"212\" height=\"46\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#fcd34d\" stroke-width=\"1.4\"/> <rect x=\"20\" y=\"156\" width=\"212\" height=\"46\" rx=\"8\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.4\"/> <rect x=\"248\" y=\"48\" width=\"214\" height=\"154\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/> <line x1=\"274\" y1=\"168\" x2=\"444\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.6\"/> <rect x=\"302\" y=\"152\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#2563eb\"/> <rect x=\"376\" y=\"94\" width=\"44\" height=\"74\" rx=\"4\" fill=\"#d97706\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">鹽型 Ksp 換算與高頻陷阱（AgCl vs Ag₂CrO₄）</text> <text x=\"126\" y=\"67\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">AB 型（AgCl）：Ksp = s²</text> <text x=\"126\" y=\"85\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Ksp = 1.8×10⁻¹⁰（較大）</text> <text x=\"126\" y=\"121\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">A₂B 型（Ag₂CrO₄）：4s³</text> <text x=\"126\" y=\"139\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Ksp = 1.2×10⁻¹²（較小）</text> <text x=\"126\" y=\"175\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#6d28d9\">AB₃ / A₂B₃：27s⁴ / 108s⁵</text> <text x=\"126\" y=\"193\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">不同鹽型須先換成 s 才可比較</text> <text x=\"355\" y=\"66\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">純水莫耳溶解度 s 實比</text> <text x=\"324\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">1.3×10⁻⁵</text> <text x=\"398\" y=\"87\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">6.7×10⁻⁵</text> <text x=\"324\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">AgCl</text> <text x=\"398\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">Ag₂CrO₄</text> <text x=\"240\" y=\"223\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"600\">陷阱：Ag₂CrO₄ 之 Ksp 雖小百倍，溶解度反為 AgCl 的 5 倍！</text></g></svg>"
                },
                {
                  heading: "離子積 Q 與沉澱生成判別",
                  content:
                    "將任意狀態下溶液的各離子濃度代入與 Ksp 同型的乘積式即得離子積 Q。若 Q < Ksp 為未飽和（無沉澱）；Q = Ksp 恰達飽和；Q > Ksp 為過飽和，將析出沉澱直至 Q = Ksp。兩溶液混合時，務必先依總體積重新計算稀釋後濃度！",
                  formula: "Q > Ksp（產生沉澱）；Q = Ksp（飽和平衡）；Q < Ksp（不產生沉澱）",
                  svgCaption: "溶解—沉澱動態平衡與離子積 Q vs Ksp 三大狀態區間判別",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"溶解沉澱動態平衡與Q對Ksp三區間圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u2-d2-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker><marker id=\"g3u2-d2-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"48\" width=\"138\" height=\"104\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <rect x=\"171\" y=\"48\" width=\"138\" height=\"104\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"2\"/> <rect x=\"322\" y=\"48\" width=\"138\" height=\"104\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.5\"/> <polygon points=\"348,142 358,128 368,142\" fill=\"#dc2626\" opacity=\"0.8\"/> <polygon points=\"374,142 386,124 398,142\" fill=\"#b91c1c\" opacity=\"0.85\"/> <polygon points=\"402,142 414,126 426,142\" fill=\"#dc2626\" opacity=\"0.8\"/> <line x1=\"200\" y1=\"120\" x2=\"280\" y2=\"120\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#g3u2-d2-g)\"/> <line x1=\"280\" y1=\"132\" x2=\"200\" y2=\"132\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#g3u2-d2-g)\"/> <line x1=\"36\" y1=\"184\" x2=\"444\" y2=\"184\" stroke=\"#334155\" stroke-width=\"2.2\"/> <circle cx=\"240\" cy=\"184\" r=\"6\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"1.5\"/> <line x1=\"140\" y1=\"184\" x2=\"226\" y2=\"184\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#g3u2-d2-g)\"/> <line x1=\"340\" y1=\"184\" x2=\"254\" y2=\"184\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#g3u2-d2-r)\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">離子積 Q vs 溶解度積 Ksp 沉澱判別</text> <text x=\"89\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">Q &lt; Ksp</text> <text x=\"89\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">未飽和溶液</text> <text x=\"89\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" fill=\"#2563eb\">不產生沉澱</text> <text x=\"89\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">固體持續溶解</text> <text x=\"240\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">Q = Ksp</text> <text x=\"240\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">飽和動態平衡</text> <text x=\"240\" y=\"112\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\">r(溶解) = r(沉澱)</text> <text x=\"391\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">Q &gt; Ksp</text> <text x=\"391\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">過飽和狀態</text> <text x=\"391\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">析出沉澱！</text> <text x=\"108\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1d4ed8\">溶解向右 →</text> <text x=\"240\" y=\"208\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">平衡點 Ksp</text> <text x=\"372\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">← 沉澱向左</text> <text x=\"240\" y=\"226\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">提醒：兩溶液混合算 Q 前，務必先依總體積稀釋濃度！</text></g></svg>"
                },
                {
                  heading: "同離子效應抑制溶解",
                  content:
                    "在飽和難溶鹽溶液中加入含共同離子的易溶鹽，依勒沙特列原理使溶解平衡向左移動，導致難溶鹽的莫耳溶解度顯著下降，但溫度不變時 Ksp 數值維持不變。",
                  formula: "例如 Ag₂CrO₄ 在 C M AgNO₃ 中：Ksp = (C + 2s')²(s') ≈ C² · s'",
                  svgCaption: "同離子效應：加入 NaCl 使 AgCl 平衡左移，溶解度銳減",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"同離子效應抑制AgCl溶解對比圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u2-d3-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"22\" y=\"54\" width=\"166\" height=\"134\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.6\"/> <rect x=\"52\" y=\"166\" width=\"106\" height=\"14\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#64748b\" stroke-width=\"1\"/> <circle cx=\"72\" cy=\"108\" r=\"13\" fill=\"#2563eb\"/><text x=\"72\" y=\"112\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">Ag⁺</text> <circle cx=\"136\" cy=\"118\" r=\"13\" fill=\"#059669\"/><text x=\"136\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">Cl⁻</text> <circle cx=\"104\" cy=\"142\" r=\"13\" fill=\"#2563eb\"/><text x=\"104\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">Ag⁺</text> <line x1=\"196\" y1=\"120\" x2=\"278\" y2=\"120\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#g3u2-d3-arr)\"/> <rect x=\"288\" y=\"54\" width=\"170\" height=\"134\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.6\"/> <rect x=\"312\" y=\"158\" width=\"122\" height=\"22\" rx=\"4\" fill=\"#94a3b8\" stroke=\"#475569\" stroke-width=\"1.2\"/> <circle cx=\"322\" cy=\"100\" r=\"12\" fill=\"#059669\"/><text x=\"322\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">Cl⁻</text> <circle cx=\"364\" cy=\"106\" r=\"12\" fill=\"#059669\"/><text x=\"364\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">Cl⁻</text> <circle cx=\"418\" cy=\"100\" r=\"12\" fill=\"#059669\"/><text x=\"418\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">Cl⁻</text> <circle cx=\"342\" cy=\"136\" r=\"12\" fill=\"#059669\"/><text x=\"342\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">Cl⁻</text> <circle cx=\"404\" cy=\"136\" r=\"12\" fill=\"#059669\"/><text x=\"404\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ffffff\" font-weight=\"700\">Cl⁻</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">同離子效應抑制溶解（AgCl 平衡左移）</text> <text x=\"105\" y=\"74\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">純水中飽和</text> <text x=\"105\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">AgCl(s)</text> <text x=\"237\" y=\"106\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">加入 NaCl</text> <text x=\"237\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">Cl⁻ 激增</text> <text x=\"237\" y=\"158\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">平衡左移</text> <text x=\"373\" y=\"74\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">0.10 M NaCl 中</text> <text x=\"373\" y=\"173\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">沉澱量增加</text> <text x=\"105\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1d4ed8\">s = 1.34×10⁻⁵ M</text> <text x=\"373\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">s' = 1.8×10⁻⁹ M</text> <text x=\"240\" y=\"225\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">溶解度銳減逾 7000 倍，但定溫下 Ksp 維持不變！</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『AB 平方、AB₂ 四三次、A₂B₃ 一百零八五次方；混合先稀釋再算 Q，同型才可直接比 Ksp！』"
            },
            standard: {
              focus: "掌握分步沉澱順序與殘留濃度計算、酸鹼與錯合反應對難溶鹽溶解度的影響",
              keyPoints: [
                {
                  heading: "分步沉澱（Fractional Precipitation）",
                  content:
                    "當混合溶液含多種可與同一沉澱劑反應的離子時，並非 Ksp 越小者就先沉澱，而是『開始沉澱所需沉澱劑濃度較小者』優先析出。計算第二種鹽剛要沉澱時的沉澱劑濃度，再代回第一種鹽的 Ksp，即可求得第一種離子的殘留濃度（如莫爾法以 CrO₄²⁻ 指示 Cl⁻ 滴定）。",
                  formula: "優先沉澱準則：比較各離子達飽和所需 [沉澱劑]，較小者先沉澱",
                  svgCaption: "莫爾法分步沉澱：先析白色 AgCl，終點再析磚紅 Ag₂CrO₄",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"分步沉澱莫爾法順序與殘留濃度圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u2-d4-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"130\" x2=\"444\" y2=\"130\" stroke=\"#334155\" stroke-width=\"2.2\" marker-end=\"url(#g3u2-d4-arr)\"/> <rect x=\"128\" y=\"114\" width=\"150\" height=\"32\" rx=\"6\" fill=\"#e2e8f0\" stroke=\"#64748b\" stroke-width=\"1.5\"/> <rect x=\"288\" y=\"114\" width=\"142\" height=\"32\" rx=\"6\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"1.5\"/> <circle cx=\"128\" cy=\"130\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.5\"/> <circle cx=\"288\" cy=\"130\" r=\"5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.5\"/> <rect x=\"24\" y=\"46\" width=\"196\" height=\"46\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.3\"/> <rect x=\"256\" y=\"46\" width=\"204\" height=\"46\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#fdba74\" stroke-width=\"1.3\"/> <line x1=\"128\" y1=\"92\" x2=\"128\" y2=\"114\" stroke=\"#2563eb\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/> <line x1=\"288\" y1=\"92\" x2=\"288\" y2=\"114\" stroke=\"#dc2626\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">分步沉澱：先比較「所需 [Ag⁺]」較小者優先析出</text> <text x=\"122\" y=\"65\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">① AgCl 先沉澱（白色）</text> <text x=\"122\" y=\"83\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">需 [Ag⁺] = 1.8×10⁻⁸ M</text> <text x=\"358\" y=\"65\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#c2410c\">② Ag₂CrO₄ 後沉澱（磚紅）</text> <text x=\"358\" y=\"83\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">需 [Ag⁺] = 1.1×10⁻⁵ M</text> <text x=\"203\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e293b\">僅 AgCl(s) 析出區</text> <text x=\"359\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#9a3412\">磚紅終點出現！</text> <text x=\"78\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">無沉澱</text> <text x=\"240\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">持續滴加 AgNO₃ → [Ag⁺] 逐步升高 →</text> <text x=\"240\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" font-weight=\"600\">當 Ag₂CrO₄ 剛沉澱時，[Cl⁻] 殘留僅 1.6×10⁻⁵ M（已幾乎沉澱完全）</text> <text x=\"240\" y=\"218\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">例：0.01 M Cl⁻ + 0.01 M CrO₄²⁻ 混合液（莫爾法滴定）</text></g></svg>"
                },
                {
                  heading: "pH 值對難溶鹽溶解度的影響",
                  content:
                    "若難溶鹽的陰離子為弱酸共軛鹼（如 OH⁻、CO₃²⁻、S²⁻、F⁻、PO₄³⁻、C₂O₄²⁻），加酸（降 pH）會與陰離子結合，消耗生成物使平衡向右、溶解度劇增；反之若陰離子為強酸共軛鹼（如 Cl⁻、Br⁻、I⁻），加稀酸對其溶解度幾乎無影響。",
                  formula: "CaCO₃(s) + 2 H⁺(aq) → Ca²⁺(aq) + H₂O(l) + CO₂(g)↑",
                  svgCaption: "加酸對溶解度影響：弱酸根鹽 CaCO₃ 溶解，AgCl 不溶",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"酸鹼pH對碳酸鈣與氯化銀溶解度影響對比圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u2-d5-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker><marker id=\"g3u2-d5-x\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#64748b\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"48\" width=\"212\" height=\"162\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.6\"/> <rect x=\"248\" y=\"48\" width=\"212\" height=\"162\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/> <circle cx=\"84\" cy=\"110\" r=\"6\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"1.4\"/> <circle cx=\"102\" cy=\"96\" r=\"8\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"1.4\"/> <circle cx=\"122\" cy=\"108\" r=\"5\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"1.4\"/> <line x1=\"142\" y1=\"120\" x2=\"196\" y2=\"120\" stroke=\"#059669\" stroke-width=\"2.2\" marker-end=\"url(#g3u2-d5-g)\"/> <rect x=\"292\" y=\"138\" width=\"124\" height=\"22\" rx=\"5\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.4\"/> <line x1=\"336\" y1=\"98\" x2=\"372\" y2=\"122\" stroke=\"#dc2626\" stroke-width=\"2.2\"/> <line x1=\"372\" y1=\"98\" x2=\"336\" y2=\"122\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">加稀酸（降 pH）對不同陰離子難溶鹽的影響</text> <text x=\"126\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">弱酸共軛鹼鹽（易溶於酸）</text> <text x=\"172\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">CO₂↑</text> <text x=\"126\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂</text> <text x=\"126\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">H⁺ 消耗 CO₃²⁻ ⇒ 平衡右移</text> <text x=\"126\" y=\"190\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">適用：OH⁻、CO₃²⁻、S²⁻、F⁻、PO₄³⁻</text> <text x=\"354\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#475569\">強酸共軛鹼鹽（不溶於酸）</text> <text x=\"354\" y=\"153\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e293b\">AgCl(s) / BaSO₄(s)</text> <text x=\"354\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">Cl⁻ 不與 H⁺ 結合 ⇒ 幾乎不溶</text> <text x=\"354\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">適用：Cl⁻、Br⁻、I⁻、SO₄²⁻</text></g></svg>"
                },
                {
                  heading: "錯離子形成促進難溶鹽溶解",
                  content:
                    "加入能與難溶鹽陽離子形成穩定錯離子的配位劑（如 NH₃、CN⁻、S₂O₃²⁻），會大幅降低自由金屬離子濃度而促使沉澱溶解。經典鹵化銀鑑別：AgCl 溶於稀氨水（形成 [Ag(NH₃)₂]⁺）、AgBr 溶於濃氨水、AgI 因 Ksp 極小而不溶於氨水（但可溶於硫代硫酸鈉定影液）。",
                  formula: "AgCl(s) + 2 NH₃(aq) ⇌ [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq)",
                  svgCaption: "鹵化銀氨水錯合溶解：AgCl 稀氨溶、AgBr 濃氨溶、AgI 不溶",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"鹵化銀與氨水錯合溶解性階梯對照圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u2-d6-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"22\" y=\"50\" width=\"136\" height=\"114\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.8\"/> <rect x=\"172\" y=\"50\" width=\"136\" height=\"114\" rx=\"10\" fill=\"#fefce8\" stroke=\"#eab308\" stroke-width=\"1.8\"/> <rect x=\"322\" y=\"50\" width=\"136\" height=\"114\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.8\"/> <rect x=\"22\" y=\"176\" width=\"436\" height=\"44\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.3\"/> <circle cx=\"90\" cy=\"96\" r=\"14\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/> <circle cx=\"240\" cy=\"96\" r=\"14\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.5\"/> <circle cx=\"390\" cy=\"96\" r=\"14\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"1.5\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">鹵化銀（AgX）錯合溶解鑑別對照</text> <text x=\"90\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">AgCl（白色）</text> <text x=\"90\" y=\"128\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Ksp = 1.8×10⁻¹⁰</text> <text x=\"90\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">溶於稀氨水 ✓</text> <text x=\"240\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#a16207\">AgBr（淡黃）</text> <text x=\"240\" y=\"128\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Ksp = 5.0×10⁻¹³</text> <text x=\"240\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#d97706\">僅溶於濃氨水 △</text> <text x=\"390\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">AgI（黃色）</text> <text x=\"390\" y=\"128\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Ksp = 8.5×10⁻¹⁷</text> <text x=\"390\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">不溶於氨水 ✕</text> <text x=\"240\" y=\"195\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">AgCl(s) + 2 NH₃(aq) ⇌ [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq)</text> <text x=\"240\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">配位劑降低自由 [Ag⁺] 拉動溶解；AgI 可溶於定影液 S₂O₃²⁻</text></g></svg>"
                }
              ],
              examTrend:
                "分科測驗高頻考法包含：①比較不同鹽型（如 AgCl vs Ag₂CrO₄）之溶解度與分步沉澱；②透過調整 pH 分離兩種金屬離子（如 Fe³⁺ 與 Mg²⁺/Cu²⁺）；③實驗題結合氨水與稀硝酸鑑別 AgCl、AgBr、AgI、BaSO₄、CaCO₃ 沉澱。"
            },
            advanced: {
              focus: "運用雙重條件選擇性沉澱控制 pH 區間，並整合 Ksp 與錯合形成常數 Kf 進行耦合平衡計算",
              keyPoints: [
                {
                  heading: "選擇性沉澱的精準 pH 窗口設計",
                  content:
                    "工業廢水除重金屬常利用金屬氫氧化物 Ksp 差異：以目標離子降至『完全沉澱標準（通常 ≤ 10⁻⁵ M）』求出最低允許 pH，再以共存離子『剛開始沉澱』求出最高允許 pH，兩者構成最佳操作 pH 區間。",
                  formula: "[OH⁻]下限 = (Ksp₁ / 10⁻⁵)^(1/n₁)；[OH⁻]上限 = (Ksp₂ / C₂)^(1/n₂)",
                  isExtended: false,
                  svgCaption: "金屬氫氧化物 pH 分步沉澱窗口：pH 3.2～9.4 除鐵留鎂",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"金屬氫氧化物隨pH分步沉澱窗口圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><linearGradient id=\"g3u2-d7-win\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\"> <stop offset=\"0%\" stop-color=\"#d1fae5\"/> <stop offset=\"100%\" stop-color=\"#a7f3d0\"/> </linearGradient></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"128\" y=\"64\" width=\"183\" height=\"104\" rx=\"8\" fill=\"url(#g3u2-d7-win)\" stroke=\"#059669\" stroke-width=\"1.8\" stroke-dasharray=\"5,3\"/> <rect x=\"93\" y=\"88\" width=\"35\" height=\"22\" rx=\"4\" fill=\"#fca5a5\" stroke=\"#dc2626\" stroke-width=\"1.4\"/> <rect x=\"128\" y=\"88\" width=\"318\" height=\"22\" rx=\"4\" fill=\"#dc2626\" opacity=\"0.18\"/> <rect x=\"311\" y=\"132\" width=\"44\" height=\"22\" rx=\"4\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.4\"/> <rect x=\"355\" y=\"132\" width=\"91\" height=\"22\" rx=\"4\" fill=\"#2563eb\" opacity=\"0.22\"/> <line x1=\"34\" y1=\"184\" x2=\"446\" y2=\"184\" stroke=\"#334155\" stroke-width=\"2\"/> <line x1=\"93\" y1=\"178\" x2=\"93\" y2=\"190\" stroke=\"#dc2626\" stroke-width=\"2\"/> <line x1=\"128\" y1=\"178\" x2=\"128\" y2=\"190\" stroke=\"#059669\" stroke-width=\"2\"/> <line x1=\"311\" y1=\"178\" x2=\"311\" y2=\"190\" stroke=\"#059669\" stroke-width=\"2\"/> <line x1=\"355\" y1=\"178\" x2=\"355\" y2=\"190\" stroke=\"#2563eb\" stroke-width=\"2\"/> <text x=\"34\" y=\"202\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">0</text> <text x=\"93\" y=\"202\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">2.0</text> <text x=\"128\" y=\"202\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">3.2</text> <text x=\"240\" y=\"202\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">7.0</text> <text x=\"311\" y=\"202\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">9.4</text> <text x=\"355\" y=\"202\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1d4ed8\">10.9</text> <text x=\"446\" y=\"202\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">14</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">金屬氫氧化物隨 pH 分步沉澱分離窗口</text> <text x=\"220\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">最佳分離 pH 窗口（3.2 ～ 9.4）</text> <text x=\"58\" y=\"103\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">Fe(OH)₃</text> <text x=\"220\" y=\"103\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#991b1b\">Fe³⁺ 已完全沉澱（≤ 10⁻⁵ M）</text> <text x=\"220\" y=\"147\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#065f46\">Mg²⁺ 仍完全留於溶液中</text> <text x=\"400\" y=\"147\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">Mg(OH)₂ 沉澱</text> <text x=\"240\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">0.01 M Fe³⁺/Mg²⁺ 混合液：調控 pH 3.2～9.4 可精準除鐵留鎂</text></g></svg>"
                },
                {
                  heading: "金屬硫化物在飽和 H₂S 中的酸度控管",
                  content:
                    "在飽和 H₂S 水溶液中（25°C 下 [H₂S] ≈ 0.10 M，Ka₁Ka₂ ≈ 1.0 × 10⁻²⁰），[S²⁻] 與 [H⁺]² 成反比（[S²⁻] ≈ 10⁻²¹ / [H⁺]²）。藉調整 pH 可精確調控 [S²⁻] 跨越十餘個數量級，在酸性下僅使極難溶的 CuS、HgS 沉澱，而將 ZnS、FeS 留於溶液中。",
                  formula: "H₂S(aq) ⇌ 2 H⁺(aq) + S²⁻(aq)；[S²⁻] = (Ka₁Ka₂[H₂S]) / [H⁺]²",
                  isExtended: true,
                  svgCaption: "飽和 H₂S 酸度控管 [S²⁻]：酸性沉澱 CuS、鹼性沉澱 ZnS",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"飽和硫化氫隨pH調控硫離子濃度與金屬硫化物分離圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u2-d8-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#7c3aed\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"62\" y1=\"194\" x2=\"304\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"62\" y1=\"194\" x2=\"62\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.8\"/> <rect x=\"62\" y=\"152\" width=\"110\" height=\"42\" fill=\"#fee2e2\" opacity=\"0.45\"/> <rect x=\"172\" y=\"54\" width=\"126\" height=\"140\" fill=\"#dbeafe\" opacity=\"0.35\"/> <line x1=\"62\" y1=\"194\" x2=\"298\" y2=\"54\" stroke=\"#7c3aed\" stroke-width=\"3\"/> <circle cx=\"109\" cy=\"166\" r=\"5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <circle cx=\"227\" cy=\"96\" r=\"5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <text x=\"56\" y=\"60\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">10⁻¹</text> <text x=\"56\" y=\"128\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">10⁻¹¹</text> <text x=\"56\" y=\"196\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">10⁻²¹</text> <text x=\"109\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">pH 2</text> <text x=\"227\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" fill=\"#2563eb\">pH 7</text> <rect x=\"316\" y=\"52\" width=\"148\" height=\"146\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">飽和 H₂S 酸度控管 [S²⁻] 分離金屬硫化物</text> <text x=\"34\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">[S²⁻]</text> <text x=\"180\" y=\"226\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">溶液 pH（斜率 +2，每升 1 pH 增百倍）</text> <text x=\"118\" y=\"182\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">酸性：僅 CuS↓</text> <text x=\"234\" y=\"114\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">中性／鹼：ZnS↓</text> <text x=\"390\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5b21b6\">核心控管公式</text> <text x=\"390\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">[S²⁻] ≈ 10⁻²¹/[H⁺]²</text> <text x=\"390\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">CuS Ksp=10⁻³⁶</text> <text x=\"390\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">強酸即沉澱</text> <text x=\"390\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1d4ed8\">ZnS Ksp=10⁻²⁴</text> <text x=\"390\" y=\"184\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">酸性留於溶液中</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "耦合平衡（Ksp × Kf）定量計算配位溶解度",
                  content:
                    "課內僅定性說明 AgCl 溶於氨水，進階分析將溶解平衡（Ksp）與錯合平衡（Kf）相加，總平衡常數 K = Ksp × Kf。以此可直接精算 AgCl 在 1.0 M 氨水中的溶解度達 0.050 M，較純水（1.34 × 10⁻⁵ M）暴增逾 3700 倍。",
                  formula: "K總 = Ksp × Kf = ([Ag(NH₃)₂⁺][Cl⁻]) / [NH₃]²",
                  svgCaption: "[超綱延伸] Ksp×Kf 耦合使 AgCl 溶解度增 3700 倍",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"耦合平衡Ksp乘以Kf促進AgCl配位溶解圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u2-d9-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"52\" width=\"194\" height=\"66\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.5\"/> <rect x=\"266\" y=\"52\" width=\"194\" height=\"66\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.5\"/> <text x=\"240\" y=\"92\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">+</text> <line x1=\"240\" y1=\"120\" x2=\"240\" y2=\"146\" stroke=\"#059669\" stroke-width=\"2.4\" marker-end=\"url(#g3u2-d9-arr)\"/> <rect x=\"34\" y=\"150\" width=\"412\" height=\"70\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.8\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">[超綱] 耦合平衡（K總 = Ksp × Kf）定量計算</text> <text x=\"117\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">① 溶解平衡（極小）</text> <text x=\"117\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">AgCl(s) ⇌ Ag⁺ + Cl⁻</text> <text x=\"117\" y=\"111\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">Ksp = 1.8 × 10⁻¹⁰</text> <text x=\"363\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">② 錯合平衡（極大）</text> <text x=\"363\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">Ag⁺ + 2NH₃ ⇌ [Ag(NH₃)₂]⁺</text> <text x=\"363\" y=\"111\" text-anchor=\"middle\" font-size=\"11\" fill=\"#2563eb\">Kf = 1.7 × 10⁷</text> <text x=\"240\" y=\"172\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">總反應：K總 = Ksp × Kf = 3.06 × 10⁻³</text> <text x=\"240\" y=\"193\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">1.0 M 氨水中 s = 0.050 M（純水中僅 1.34 × 10⁻⁵ M）</text> <text x=\"240\" y=\"211\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#059669\">錯合反應拉動溶解度暴增逾 3700 倍！</text></g></svg>"
                },
                {
                  badge: "[超綱延伸]",
                  title: "鹽效應（異離子效應）與活性係數修正",
                  content:
                    "課內假設加入不含共同離子的強電解質（如在 AgCl 中加入 KNO₃）不影響溶解度；實際上溶液中離子強度增加會使離子周圍形成離子氛，降低有效濃度（活性係數 γ < 1），反而使難溶鹽溶解度微幅上升，稱為鹽效應。",
                  formula: "Ksp(熱力學) = a(A⁺) · a(B⁻) = (γ₊[A⁺])(γ₋[B⁻])"
                }
              ]
            }
          },
          confusions: [
            {
              title: "Ksp 數值大小 vs 莫耳溶解度 s 大小",
              compareTable: {
                headers: ["比較項目", "AgCl（AB 型）", "Ag₂CrO₄（A₂B 型）"],
                rows: [
                  ["25°C 之 Ksp", "1.8 × 10⁻¹⁰（較大）", "1.2 × 10⁻¹²（較小）"],
                  ["Ksp 與 s 關係", "Ksp = s²", "Ksp = 4s³"],
                  ["純水莫耳溶解度 s", "√(1.8 × 10⁻¹⁰) ≈ 1.34 × 10⁻⁵ M（較小）", "∛(3.0 × 10⁻¹³) ≈ 6.69 × 10⁻⁵ M（較大）"]
                ]
              },
              trapAlert:
                "高頻地雷：Ksp 較小『不代表』溶解度較小！Ag₂CrO₄ 的 Ksp 比 AgCl 小了逾百倍，但因型態不同（4s³ vs s²），Ag₂CrO₄ 在純水中的莫耳溶解度反而是 AgCl 的 5 倍！"
            },
            {
              title: "鹵化銀與硫酸鋇、碳酸鈣對稀硝酸及氨水的溶解性對照",
              compareTable: {
                headers: ["白色／淡色沉澱", "加入稀 HNO₃(aq)", "加入氨水 NH₃(aq)"],
                rows: [
                  ["CaCO₃（白）", "劇烈冒泡溶解（產 CO₂）", "不溶"],
                  ["BaSO₄（白）", "不溶（經典檢驗 SO₄²⁻ 沉澱）", "不溶"],
                  ["AgCl（白）", "不溶", "易溶於稀氨水（形成 [Ag(NH₃)₂]⁺）"],
                  ["AgBr（淡黃）／AgI（黃）", "不溶", "AgBr 溶於濃氨水；AgI 不溶於氨水"]
                ]
              },
              trapAlert:
                "實驗必考陷阱：檢驗 Cl⁻ 或 SO₄²⁻ 時，必須先加『稀硝酸』酸化以排除 CO₃²⁻、SO₃²⁻、PO₄³⁻ 干擾（因 Ag₂CO₃、BaCO₃ 會溶於稀硝酸，而 AgCl、BaSO₄ 不溶）。"
            }
          ],
          questions: [
            {
              id: "g3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "25°C 時，測得氟化鈣（CaF₂）在純水中的莫耳溶解度為 s = 2.0 × 10⁻⁴ M。則 CaF₂ 之 Ksp 與 s 的關係式及其數值分別為何？",
              options: [
                { label: "A", text: "Ksp = s² = 4.0 × 10⁻⁸" },
                { label: "B", text: "Ksp = 2s³ = 1.6 × 10⁻¹¹" },
                { label: "C", text: "Ksp = 4s³ = 3.2 × 10⁻¹¹" },
                { label: "D", text: "Ksp = 4s² = 1.6 × 10⁻⁷" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：寫出解離平衡式：CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)。",
                  "步驟 2：飽和溶液中 [Ca²⁺] = s，[F⁻] = 2s。",
                  "步驟 3：代入溶解度積定義：Ksp = [Ca²⁺][F⁻]² = (s)(2s)² = 4s³。",
                  "步驟 4：將 s = 2.0 × 10⁻⁴ 代入：Ksp = 4 × (2.0 × 10⁻⁴)³ = 4 × 8.0 × 10⁻¹² = 3.2 × 10⁻¹¹。"
                ],
                conceptBasis: "AB₂ 型難溶鹽之 Ksp = (s)(2s)² = 4s³，係數 2 必須同時納入濃度倍數與次方。",
                optionAnalysis: {
                  A: "錯誤原因：誤套用 AB 型公式 Ksp = s²，忽略 F⁻ 係數為 2。",
                  B: "錯誤原因：寫出 (s)(2s²) = 2s³，漏將係數 2 一併平方。",
                  C: "正確原因：Ksp = (s)(2s)² = 4s³ = 4 × (2.0 × 10⁻⁴)³ = 3.2 × 10⁻¹¹。",
                  D: "錯誤原因：次方計算錯誤，總次數應為 1 + 2 = 3 次方而非 2 次方。"
                }
              }
            },
            {
              id: "g3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "分科基礎",
              stem: "某難溶鹽 A₂B₃(s) 溶於水後完全解離為 A³⁺ 與 B²⁻。若其在純水中的莫耳溶解度為 s M，則其溶解度積常數 Ksp 以 s 表示應為何者？",
              options: [
                { label: "A", text: "6s⁵" },
                { label: "B", text: "36s⁵" },
                { label: "C", text: "108s⁵" },
                { label: "D", text: "27s⁴" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：寫出平衡式：A₂B₃(s) ⇌ 2 A³⁺(aq) + 3 B²⁻(aq)。",
                  "步驟 2：平衡濃度 [A³⁺] = 2s，[B²⁻] = 3s。",
                  "步驟 3：Ksp = [A³⁺]²[B²⁻]³ = (2s)²(3s)³ = (4s²)(27s³) = 108s⁵。"
                ],
                conceptBasis: "一般型 AₘBₙ 之 Ksp = (ms)ᵐ(ns)ⁿ = mᵐ nⁿ sᵐ⁺ⁿ，對 A₂B₃ 為 2² × 3³ × s⁵ = 108s⁵。",
                optionAnalysis: {
                  A: "錯誤原因：直接將計量係數 2 × 3 = 6 作為前方係數，忘記取對應次方。",
                  B: "錯誤原因：將 3³ 誤算為 9（4 × 9 = 36），正確 3³ = 27。",
                  C: "正確原因：(2s)²(3s)³ = 4 × 27 × s⁵ = 108s⁵。",
                  D: "錯誤原因：27s⁴ 為 AB₃ 或 A₃B 型的 Ksp 公式，不適用於 A₂B₃。"
                }
              }
            },
            {
              id: "g3-1-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考陷阱",
              stem: "25°C 時，AgCl 的 Ksp = 1.8 × 10⁻¹⁰。今將 50 mL、2.0 × 10⁻⁵ M 的 AgNO₃(aq) 與 50 mL、2.0 × 10⁻⁵ M 的 NaCl(aq) 混合均勻，關於混合後離子積 Q 與沉澱結果的判斷，下列何者正確？",
              options: [
                { label: "A", text: "Q = 1.0 × 10⁻¹⁰ < Ksp，無 AgCl 沉澱生成" },
                { label: "B", text: "Q = 4.0 × 10⁻¹⁰ > Ksp，有 AgCl 白色沉澱生成" },
                { label: "C", text: "Q = 1.0 × 10⁻¹⁰ > Ksp，有 AgCl 白色沉澱生成" },
                { label: "D", text: "Q = 2.0 × 10⁻¹⁰ > Ksp，有 AgCl 白色沉澱生成" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：兩溶液等體積混合後，總體積由 50 mL 變為 100 mL，各離子濃度皆稀釋為原來的一半。",
                  "步驟 2：混合瞬間 [Ag⁺] = (2.0 × 10⁻⁵) / 2 = 1.0 × 10⁻⁵ M；[Cl⁻] = (2.0 × 10⁻⁵) / 2 = 1.0 × 10⁻⁵ M。",
                  "步驟 3：離子積 Q = [Ag⁺][Cl⁻] = (1.0 × 10⁻⁵)(1.0 × 10⁻⁵) = 1.0 × 10⁻¹⁰。",
                  "步驟 4：因 Q (1.0 × 10⁻¹⁰) < Ksp (1.8 × 10⁻¹⁰)，溶液未達飽和，不會產生沉澱。"
                ],
                conceptBasis: "計算混合溶液的離子積 Q 時，必須先依混合後總體積重新計算各離子濃度。",
                optionAnalysis: {
                  A: "正確原因：等體積稀釋後濃度各為 1.0 × 10⁻⁵ M，Q = 1.0 × 10⁻¹⁰ < Ksp，故無沉澱。",
                  B: "錯誤原因：忘記等體積混合的稀釋效應，直接以原濃度相乘誤得 4.0 × 10⁻¹⁰。",
                  C: "錯誤原因：Q 數值計算正確，但 1.0 × 10⁻¹⁰ 應小於而非大於 1.8 × 10⁻¹⁰。",
                  D: "錯誤原因：僅將其中一種離子濃度減半而漏除另一種離子。"
                }
              }
            },
            {
              id: "g3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "25°C 時，鉻酸銀（Ag₂CrO₄）之 Ksp = 1.2 × 10⁻¹²。求 Ag₂CrO₄ 在 0.010 M AgNO₃ 水溶液中的莫耳溶解度約為多少 M？",
              options: [
                { label: "A", text: "1.2 × 10⁻⁸ M" },
                { label: "B", text: "3.0 × 10⁻⁹ M" },
                { label: "C", text: "1.2 × 10⁻¹⁰ M" },
                { label: "D", text: "6.7 × 10⁻⁵ M" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：Ag₂CrO₄(s) ⇌ 2 Ag⁺(aq) + CrO₄²⁻(aq)。設在 0.010 M AgNO₃ 中的莫耳溶解度為 s'。",
                  "步驟 2：平衡時 [Ag⁺] = 0.010 + 2s' ≈ 0.010 M（因同離子效應使 s' 極小），[CrO₄²⁻] = s'。",
                  "步驟 3：代入 Ksp = [Ag⁺]²[CrO₄²⁻] ⇒ 1.2 × 10⁻¹² = (0.010)² × s' = 1.0 × 10⁻⁴ × s'。",
                  "步驟 4：解得 s' = 1.2 × 10⁻⁸ M（檢驗 2s' = 2.4 × 10⁻⁸ << 0.010，近似完全成立）。"
                ],
                conceptBasis: "同離子效應計算中，共同離子濃度直接由外加易溶電解質濃度代入，不可再乘以難溶鹽的計量係數。",
                optionAnalysis: {
                  A: "正確原因：以 [Ag⁺] ≈ 0.010 M 代入 (0.010)²·s' = 1.2 × 10⁻¹²，解得 s' = 1.2 × 10⁻⁸ M。",
                  B: "錯誤原因：誤將外加的 [Ag⁺] = 0.010 M 再乘以係數 2（寫成 (0.020)²·s'），多除了 4。",
                  C: "錯誤原因：忘記將 [Ag⁺] 取二次方，直接以 1.2 × 10⁻¹² / 0.010 計算。",
                  D: "錯誤原因：6.7 × 10⁻⁵ M 為 Ag₂CrO₄ 在純水中的莫耳溶解度 ∛(3.0 × 10⁻¹³)，未考慮同離子效應。"
                }
              }
            },
            {
              id: "g3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科高頻",
              stem: "某混合溶液同時含有 0.010 M Cl⁻ 與 0.010 M CrO₄²⁻。25°C 時，AgCl 的 Ksp = 1.8 × 10⁻¹⁰，Ag₂CrO₄ 的 Ksp = 1.2 × 10⁻¹²。若緩慢滴加 AgNO₃ 溶液（忽略體積變化），下列敘述何者正確？",
              options: [
                { label: "A", text: "因 Ksp(Ag₂CrO₄) 小於 Ksp(AgCl)，故磚紅色的 Ag₂CrO₄ 先析出" },
                { label: "B", text: "白色 AgCl 先析出，且當 Ag₂CrO₄ 開始沉澱時，溶液中殘餘 [Cl⁻] 約為 1.6 × 10⁻⁵ M" },
                { label: "C", text: "AgCl 開始沉澱時所需 [Ag⁺] 約為 1.1 × 10⁻⁵ M" },
                { label: "D", text: "當 Ag₂CrO₄ 開始沉澱的瞬間，溶液中 Cl⁻ 濃度已完全降為 0 M" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算使 AgCl 開始沉澱所需 [Ag⁺]₁ = Ksp(AgCl) / [Cl⁻] = (1.8 × 10⁻¹⁰) / 0.010 = 1.8 × 10⁻⁸ M。",
                  "步驟 2：計算使 Ag₂CrO₄ 開始沉澱所需 [Ag⁺]₂ = √(Ksp(Ag₂CrO₄) / [CrO₄²⁻]) = √(1.2 × 10⁻¹² / 0.010) = √(1.2 × 10⁻¹⁰) ≈ 1.10 × 10⁻⁵ M。",
                  "步驟 3：因 [Ag⁺]₁ (1.8 × 10⁻⁸ M) << [Ag⁺]₂ (1.10 × 10⁻⁵ M)，故白色 AgCl 優先沉澱。",
                  "步驟 4：當 [Ag⁺] 增至 1.10 × 10⁻⁵ M 使 Ag₂CrO₄ 剛開始沉澱時，由 AgCl 平衡得殘餘 [Cl⁻] = (1.8 × 10⁻¹⁰) / (1.10 × 10⁻⁵) ≈ 1.64 × 10⁻⁵ M（已沉澱逾 99.8%）。"
                ],
                conceptBasis: "分步沉澱須比較各離子達飽和所需的沉澱劑濃度，不同鹽型絕不可直接比 Ksp 大小。",
                optionAnalysis: {
                  A: "錯誤原因：AgCl 與 Ag₂CrO₄ 鹽型不同，直接比較 Ksp 大小會導致錯誤判斷。",
                  B: "正確原因：AgCl 僅需 1.8 × 10⁻⁸ M Ag⁺ 即先沉澱，且當 Ag₂CrO₄ 開始沉澱時殘餘 [Cl⁻] ≈ 1.6 × 10⁻⁵ M（莫爾法滴定原理）。",
                  C: "錯誤原因：1.1 × 10⁻⁵ M 為 Ag₂CrO₄ 開始沉澱所需的 [Ag⁺]，而非 AgCl。",
                  D: "錯誤原因：沉澱平衡為動態可逆平衡，殘留 [Cl⁻] 極小但絕不為 0。"
                }
              }
            },
            {
              id: "g3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗素養",
              stem: "25°C 下，將下列難溶鹽沉澱分別加入過量稀硝酸或氨水，關於其溶解行為與原理之敘述，何者正確？",
              options: [
                { label: "A", text: "AgCl 加入稀硝酸後，因 Cl⁻ 結合 H⁺ 生成 HCl 分子而完全溶解" },
                { label: "B", text: "AgCl 加入稀氨水後溶解，係因 Ag⁺ 與 NH₃ 形成穩定的錯離子 [Ag(NH₃)₂]⁺" },
                { label: "C", text: "AgI 因 Ksp 比 AgCl 小，故更容易溶於稀氨水中" },
                { label: "D", text: "CaCO₃ 加入稀硝酸後，因同離子效應而使溶解度大幅下降" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：HCl 為強酸在水中完全解離，Cl⁻ 極弱鹼性不易與 H⁺ 結合，故 AgCl 不溶於稀硝酸。",
                  "步驟 2：NH₃ 與 Ag⁺ 形成穩定的二氨銀錯離子 [Ag(NH₃)₂]⁺（Kf ≈ 1.7 × 10⁷），消耗游離 Ag⁺ 使 AgCl 溶解平衡右移而溶解。",
                  "步驟 3：AgI 的 Ksp（8.5 × 10⁻¹⁷）極小，[Ag(NH₃)₂]⁺ 的錯合力不足以克服其極低溶解度，故 AgI 不溶於氨水。"
                ],
                conceptBasis: "弱酸陰離子難溶鹽溶於酸；具配位能力之金屬鹽可藉形成穩定錯離子（Kf 大）而溶解。",
                optionAnalysis: {
                  A: "錯誤原因：HCl 為強酸，稀硝酸不會消耗 Cl⁻，AgCl 不溶於稀硝酸。",
                  B: "正確原因：AgCl(s) + 2 NH₃(aq) ⇌ [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq)，錯合反應促使 AgCl 溶解。",
                  C: "錯誤原因：Ksp 越小代表難溶鹽越穩定、越難溶解，AgI 即使在濃氨水中亦不溶解。",
                  D: "錯誤原因：H⁺ 與 CO₃²⁻ 反應生成 CO₂ 氣體逸出，消耗陰離子使 CaCO₃ 迅速溶解，與同離子效應無關。"
                }
              }
            },
            {
              id: "g3-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科高階",
              stem: "25°C 時，某工業廢水同時含 0.010 M Fe³⁺ 與 0.010 M Mg²⁺。已知 Fe(OH)₃ 之 Ksp = 1.0 × 10⁻³⁸，Mg(OH)₂ 之 Ksp = 1.0 × 10⁻¹¹。若以調整 pH 的方式使 Fe³⁺ 達完全沉澱標準（[Fe³⁺] ≤ 1.0 × 10⁻⁵ M），同時不使 Mg(OH)₂ 析出（忽略體積變化），則溶液 pH 應控制在何區間？",
              options: [
                { label: "A", text: "2.0 ≤ pH < 9.5" },
                { label: "B", text: "3.0 ≤ pH < 10.5" },
                { label: "C", text: "4.5 ≤ pH < 11.0" },
                { label: "D", text: "3.0 ≤ pH < 9.5" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：求 Fe³⁺ 降至 1.0 × 10⁻⁵ M 所需 [OH⁻] 下限：Ksp = [Fe³⁺][OH⁻]³ ⇒ (1.0 × 10⁻⁵)[OH⁻]³ = 1.0 × 10⁻³⁸ ⇒ [OH⁻]³ = 1.0 × 10⁻³³ ⇒ [OH⁻] = 1.0 × 10⁻¹¹ M，pOH = 11.0，故 pH 下限 = 14.0 - 11.0 = 3.0。",
                  "步驟 2：求 0.010 M Mg²⁺ 剛開始沉澱之 [OH⁻] 上限：Ksp = [Mg²⁺][OH⁻]² ⇒ (1.0 × 10⁻²)[OH⁻]² = 1.0 × 10⁻¹¹ ⇒ [OH⁻]² = 1.0 × 10⁻⁹ ⇒ [OH⁻] = 10⁻⁴.⁵ M，pOH = 4.5，故 pH 上限 = 14.0 - 4.5 = 9.5。",
                  "步驟 3：綜合兩條件，須將 pH 維持在 3.0 ≤ pH < 9.5 區間內。"
                ],
                conceptBasis: "選擇性沉澱金屬氫氧化物：以目標離子完全沉澱（10⁻⁵ M）定下限 pH，以共存離子起始沉澱定上限 pH。",
                optionAnalysis: {
                  A: "錯誤原因：pH = 2.0 僅是 0.010 M Fe³⁺ 剛開始沉澱的起始點，此時尚未降至 1.0 × 10⁻⁵ M。",
                  B: "錯誤原因：Mg(OH)₂ 起始沉澱點為 pH = 9.5，若調至 pH 10.5 早已產生大量 Mg(OH)₂ 沉澱。",
                  C: "錯誤原因：將 pOH（4.5 與 11.0）直接誤當作 pH 區間。",
                  D: "正確原因：pH ≥ 3.0 可確保 [Fe³⁺] ≤ 10⁻⁵ M，且 pH < 9.5 可避免 Mg(OH)₂ 析出。"
                }
              }
            },
            {
              id: "g3-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 25°C 時，AgCl 之 Ksp = 1.8 × 10⁻¹⁰，錯離子 [Ag(NH₃)₂]⁺ 之形成常數 Kf = 1.7 × 10⁷。藉由耦合平衡反應 AgCl(s) + 2 NH₃(aq) ⇌ [Ag(NH₃)₂]⁺(aq) + Cl⁻(aq)（總平衡常數 K = Ksp × Kf），求 AgCl 在 1.0 M NH₃(aq) 中的莫耳溶解度約為何？（已知 √(3.06 × 10⁻³) ≈ 0.0553）",
              options: [
                { label: "A", text: "1.3 × 10⁻⁵ M" },
                { label: "B", text: "3.1 × 10⁻³ M" },
                { label: "C", text: "5.0 × 10⁻¹ M" },
                { label: "D", text: "5.0 × 10⁻² M" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：求耦合反應總平衡常數：K = Ksp × Kf = (1.8 × 10⁻¹⁰) × (1.7 × 10⁷) = 3.06 × 10⁻³。",
                  "步驟 2：設 AgCl 在 1.0 M NH₃ 中的莫耳溶解度為 s M，因 Kf 極大，溶解的銀幾乎全以 [Ag(NH₃)₂]⁺ 存在，故平衡時 [Ag(NH₃)₂⁺] = s、[Cl⁻] = s、[NH₃] = 1.0 - 2s。",
                  "步驟 3：代入總平衡常數：s² / (1.0 - 2s)² = 3.06 × 10⁻³，兩邊開根號得 s / (1.0 - 2s) = 0.0553。",
                  "步驟 4：整理得 s = 0.0553 - 0.1106 s ⇒ 1.1106 s = 0.0553 ⇒ s ≈ 0.0498 ≈ 5.0 × 10⁻² M。"
                ],
                conceptBasis: "[超綱延伸] 難溶鹽溶於配位劑須將溶解平衡與錯合平衡相加，總平衡常數 K = Ksp × Kf，且須扣除消耗的配位劑 2s。",
                optionAnalysis: {
                  A: "錯誤原因：1.3 × 10⁻⁵ M 為 AgCl 在純水中的溶解度，未考慮氨水錯合效應。",
                  B: "錯誤原因：直接把總平衡常數 K = 3.06 × 10⁻³ 當成溶解度，未開根號求解平衡方程。",
                  C: "錯誤原因：誤以為 1.0 M 氨水完全反應完畢（1.0 / 2 = 0.50 M），忽略反應為可逆平衡（K < 1）。",
                  D: "正確原因：透過 K = Ksp × Kf = 3.06 × 10⁻³ 解方程 s / (1.0 - 2s) = 0.0553，精確得 s ≈ 5.0 × 10⁻² M。"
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
          bookLabel: "選修化學 III",
          code: "三上 Ch3",
          title: "氧化還原進階與電化學",
          subtitle: "半反應平衡法、氧化還原滴定、標準還原電位 E°、原電池與電解／法拉第定律",
          examTags: ["分科核心", "選修化學 III", "電化學"],
          summary:
            "精熟酸鹼環境下半反應平衡與氧化還原滴定計量，能以標準還原電位預測反應自發性與電池電動勢，並正確判斷水溶液電解產物與法拉第定量關係。",
          lessons: {
            basic: {
              focus: "熟練半反應平衡步驟、標準電池電動勢公式與法拉第電解基本計算",
              keyPoints: [
                {
                  heading: "酸鹼溶液中的半反應平衡法",
                  content:
                    "步驟：①拆成氧化與還原兩個半反應；②先平衡非 H、O 原子；③缺氧側補 H₂O；④酸性缺氫側補 H⁺（鹼性則於兩側同加 OH⁻ 抵消 H⁺ 成 H₂O）；⑤補 e⁻ 使兩側電荷相等；⑥取最小公倍數使兩半反應得失電子相等後相加。",
                  formula: "酸性常用：MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O；Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O",
                  svgCaption: "酸鹼溶液半反應平衡法六步驟流程與電子配平原則",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"半反應平衡法六步驟流程圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"50\" width=\"132\" height=\"58\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <rect x=\"174\" y=\"50\" width=\"132\" height=\"58\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <rect x=\"328\" y=\"50\" width=\"132\" height=\"58\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <line x1=\"152\" y1=\"79\" x2=\"172\" y2=\"79\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#g3u3-d1-arr)\"/> <line x1=\"306\" y1=\"79\" x2=\"326\" y2=\"79\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#g3u3-d1-arr)\"/> <path d=\"M 394 108 L 394 126 L 86 126 L 86 142\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#g3u3-d1-arr)\"/> <rect x=\"20\" y=\"144\" width=\"132\" height=\"58\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/> <rect x=\"174\" y=\"144\" width=\"132\" height=\"58\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/> <rect x=\"328\" y=\"144\" width=\"132\" height=\"58\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <line x1=\"152\" y1=\"173\" x2=\"172\" y2=\"173\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#g3u3-d1-arr)\"/> <line x1=\"306\" y1=\"173\" x2=\"326\" y2=\"173\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#g3u3-d1-arr)\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">酸鹼溶液半反應平衡六步驟流程</text> <text x=\"86\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">① 拆兩半反應</text> <text x=\"86\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">氧化＋還原分開</text> <text x=\"240\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">② 平衡非 H、O</text> <text x=\"240\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">先配平核心原子</text> <text x=\"394\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">③ 缺 O 補 H₂O</text> <text x=\"394\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">每少 1 O 加 1 H₂O</text> <text x=\"86\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">④ 缺 H 補 H⁺</text> <text x=\"86\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">鹼性再同加 OH⁻</text> <text x=\"240\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">⑤ 補 e⁻ 平電荷</text> <text x=\"240\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">兩側總電荷相等</text> <text x=\"394\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">⑥ 消 e⁻ 相加</text> <text x=\"394\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">得失電子數配平</text> <text x=\"240\" y=\"223\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">經典：MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O（終檢原子與電荷守恆）</text></g></svg>"
                },
                {
                  heading: "標準還原電位 E° 與原電池電動勢",
                  content:
                    "標準氫電極（SHE：2 H⁺(1 M) + 2 e⁻ → H₂(1 atm)，25°C）定為 E° = 0.00 V。E°red 越大者越易還原（氧化劑越強）；E°red 越小者其還原態越易氧化（還原劑越強）。標準電位為強度性質，半反應乘以係數時 E° 絕不倍乘！",
                  formula: "E°cell = E°red(陰極) - E°red(陽極)（E°cell > 0 表標準狀態下反應自發）",
                  svgCaption: "鋅銅伽凡尼電池：陽極 Zn 失 e⁻ 流向陰極 Cu 與鹽橋離子方向",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"鋅銅伽凡尼原電池完整裝置與離子電子流向圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d2-e\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker><marker id=\"g3u3-d2-an\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#7c3aed\"/></marker><marker id=\"g3u3-d2-cat\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 96 108 L 96 56 L 214 56\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/> <path d=\"M 266 56 L 384 56 L 384 108\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/> <line x1=\"124\" y1=\"48\" x2=\"188\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#g3u3-d2-e)\"/> <line x1=\"292\" y1=\"48\" x2=\"356\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#g3u3-d2-e)\"/> <circle cx=\"240\" cy=\"56\" r=\"22\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\"/> <text x=\"240\" y=\"60\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">+1.10V</text> <rect x=\"44\" y=\"122\" width=\"136\" height=\"82\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#64748b\" stroke-width=\"1.8\"/> <rect x=\"300\" y=\"122\" width=\"136\" height=\"82\" rx=\"6\" fill=\"#cffafe\" stroke=\"#0891b2\" stroke-width=\"1.8\"/> <rect x=\"84\" y=\"106\" width=\"24\" height=\"72\" rx=\"3\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"1.5\"/> <text x=\"96\" y=\"146\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">Zn</text> <rect x=\"372\" y=\"106\" width=\"24\" height=\"72\" rx=\"3\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"1.5\"/> <text x=\"384\" y=\"146\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">Cu</text> <path d=\"M 152 156 L 152 104 Q 152 92 168 92 L 312 92 Q 328 92 328 104 L 328 156\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"16\" stroke-linecap=\"round\"/> <path d=\"M 152 156 L 152 104 Q 152 92 168 92 L 312 92 Q 328 92 328 104 L 328 156\" fill=\"none\" stroke=\"#fef3c7\" stroke-width=\"12\" stroke-linecap=\"round\"/> <line x1=\"226\" y1=\"92\" x2=\"178\" y2=\"92\" stroke=\"#7c3aed\" stroke-width=\"2\" marker-end=\"url(#g3u3-d2-an)\"/> <line x1=\"254\" y1=\"92\" x2=\"302\" y2=\"92\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#g3u3-d2-cat)\"/><g class=\"svg-anno\"><text x=\"240\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">鋅銅伽凡尼電池（E°cell = +0.34 − (−0.76) = +1.10 V）</text> <text x=\"156\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">e⁻ 外電路流向</text> <text x=\"324\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">e⁻ 流入陰極</text> <text x=\"198\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">← NO₃⁻</text> <text x=\"282\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">K⁺ →</text> <text x=\"240\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#92400e\">KNO₃ 鹽橋</text> <text x=\"240\" y=\"156\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">維持電中性</text> <text x=\"112\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">ZnSO₄(aq)</text> <text x=\"368\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0e7490\">CuSO₄(aq)</text> <text x=\"112\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">陽極(−)：Zn → Zn²⁺ + 2e⁻</text> <text x=\"368\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">陰極(+)：Cu²⁺ + 2e⁻ → Cu</text></g></svg>"
                },
                {
                  heading: "法拉第電解定律",
                  content:
                    "每通過 1 莫耳電子（電量 1 法拉第 F ≈ 96500 C/mol），電極上氧化或還原之物質恰為 1 當量。串聯電解槽中，各槽通過的總電量與電子莫耳數完全相等。",
                  formula: "n(e⁻) = Q / F = (I × t) / 96500；析出莫耳數 n = n(e⁻) / (每莫耳物質轉移電子數)",
                  svgCaption: "法拉第電解定量換算與電鍍／串聯電解槽等電量流向圖",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"法拉第電解定律定量換算與電鍍流向圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d3-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"54\" width=\"94\" height=\"58\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.6\"/> <rect x=\"134\" y=\"54\" width=\"98\" height=\"58\" rx=\"8\" fill=\"#f5f3ff\" stroke=\"#8b5cf6\" stroke-width=\"1.6\"/> <rect x=\"254\" y=\"54\" width=\"96\" height=\"58\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.6\"/> <rect x=\"372\" y=\"54\" width=\"90\" height=\"58\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <line x1=\"112\" y1=\"83\" x2=\"132\" y2=\"83\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#g3u3-d3-arr)\"/> <line x1=\"232\" y1=\"83\" x2=\"252\" y2=\"83\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#g3u3-d3-arr)\"/> <line x1=\"350\" y1=\"83\" x2=\"370\" y2=\"83\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#g3u3-d3-arr)\"/> <rect x=\"24\" y=\"136\" width=\"432\" height=\"84\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/> <rect x=\"44\" y=\"156\" width=\"110\" height=\"44\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"1.4\"/> <rect x=\"182\" y=\"156\" width=\"110\" height=\"44\" rx=\"6\" fill=\"#cffafe\" stroke=\"#0891b2\" stroke-width=\"1.4\"/> <line x1=\"154\" y1=\"178\" x2=\"180\" y2=\"178\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#g3u3-d3-arr)\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">法拉第電解定律定量鏈（F ≈ 96500 C/mol）</text> <text x=\"65\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">電量 Q (C)</text> <text x=\"65\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Q = I × t</text> <text x=\"183\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">電子 n(e⁻)</text> <text x=\"183\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">÷ 96500</text> <text x=\"302\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">莫耳數 n</text> <text x=\"302\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">÷ 轉移 e⁻ 數 z</text> <text x=\"417\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">質量 / 體積</text> <text x=\"417\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">× M 或 22.4L</text> <text x=\"99\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">甲槽 Ag⁺ + e⁻</text> <text x=\"99\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">z=1 ⇒ 析 1 mol Ag</text> <text x=\"237\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0e7490\">乙槽 Cu²⁺ + 2e⁻</text> <text x=\"237\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0e7490\">z=2 ⇒ 析 ½ mol Cu</text> <text x=\"374\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">串聯電量相等！</text> <text x=\"374\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">各槽 n(e⁻) 相同</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『陽氧陰還永不變，電池陽負陰為正；電解陽正陰為負，E° 強度不乘係數！』"
            },
            standard: {
              focus: "整合氧化還原滴定當量計量、水溶液電解競爭放電順序與電鍍／金屬精煉應用",
              keyPoints: [
                {
                  heading: "氧化還原滴定與自身指示劑",
                  content:
                    "以標準 KMnO₄(aq) 在硫酸酸性下滴定 Fe²⁺、H₂O₂ 或草酸鹽（C₂O₄²⁻，需微熱加速）時，因 MnO₄⁻ 為深紫紅色、產物 Mn²⁺ 近無色，過量一滴即呈微粉紅色，故 KMnO₄ 可兼任自身指示劑。計算核心為『氧化劑得電子總莫耳數＝還原劑失電子總莫耳數』。",
                  formula: "n(氧化劑) × (得 e⁻ 數) = n(還原劑) × (失 e⁻ 數)",
                  svgCaption: "高錳酸鉀酸化滴定：深紫 MnO₄⁻ 兼任自身指示劑，終點呈微粉紅",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"高錳酸鉀氧化還原滴定自身指示劑變色示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d4-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9333ea\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"64\" y=\"50\" width=\"22\" height=\"72\" rx=\"4\" fill=\"#a855f7\" stroke=\"#6b21a8\" stroke-width=\"1.6\"/> <polygon points=\"69,122 81,122 75,138\" fill=\"#a855f7\" stroke=\"#6b21a8\" stroke-width=\"1.4\"/> <circle cx=\"75\" cy=\"148\" r=\"4\" fill=\"#a855f7\"/> <polygon points=\"58,158 92,158 112,206 38,206\" fill=\"#fce7f3\" stroke=\"#db2777\" stroke-width=\"1.8\"/> <rect x=\"148\" y=\"52\" width=\"312\" height=\"58\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#d8b4fe\" stroke-width=\"1.4\"/> <rect x=\"148\" y=\"124\" width=\"96\" height=\"82\" rx=\"8\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/> <rect x=\"256\" y=\"124\" width=\"96\" height=\"82\" rx=\"8\" fill=\"#fdf2f8\" stroke=\"#f472b6\" stroke-width=\"1.8\"/> <rect x=\"364\" y=\"124\" width=\"96\" height=\"82\" rx=\"8\" fill=\"#f3e8ff\" stroke=\"#9333ea\" stroke-width=\"1.5\"/> <circle cx=\"196\" cy=\"158\" r=\"14\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/> <circle cx=\"304\" cy=\"158\" r=\"14\" fill=\"#fbcfe8\" stroke=\"#db2777\" stroke-width=\"1.4\"/> <circle cx=\"412\" cy=\"158\" r=\"14\" fill=\"#9333ea\" stroke=\"#581c87\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">KMnO₄ 氧化還原滴定（自身指示劑）</text> <text x=\"116\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6b21a8\">KMnO₄</text> <text x=\"75\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#9d174d\">Fe²⁺/H⁺</text> <text x=\"304\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#581c87\">當量計量核心：n(氧)×得e⁻ = n(還)×失e⁻</text> <text x=\"304\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">MnO₄⁻(紫) + 5Fe²⁺ + 8H⁺ → Mn²⁺(無) + 5Fe³⁺ + 4H₂O</text> <text x=\"196\" y=\"190\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">終點前：無色</text> <text x=\"304\" y=\"190\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#be185d\">終點：微粉紅</text> <text x=\"412\" y=\"190\" text-anchor=\"middle\" font-size=\"11\" fill=\"#6b21a8\">過量：深紫紅</text> <text x=\"240\" y=\"225\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">酸化限用稀 H₂SO₄（禁用 HCl 免 Cl⁻ 被氧化產 Cl₂）</text></g></svg>"
                },
                {
                  heading: "水溶液電解產物判斷（惰性 vs 活性電極）",
                  content:
                    "使用惰性電極（Pt、石墨）時：①陰極比較陽離子與水（-0.83 V）之還原電位，故 K⁺、Na⁺、Ca²⁺、Mg²⁺、Al³⁺ 不還原而由水還原產 H₂ 與 OH⁻；Cu²⁺、Ag⁺ 則優先析出金屬。②陽極若為活性電極（Cu、Ag、Ni）則電極金屬自身先氧化溶解；若為惰性電極，鹵素離子（I⁻、Br⁻、濃 Cl⁻）優先於水氧化，而 F⁻、NO₃⁻、SO₄²⁻ 則由水氧化產 O₂ 與 H⁺。",
                  formula: "水陰極：2 H₂O + 2 e⁻ → H₂ + 2 OH⁻；水陽極：2 H₂O → O₂ + 4 H⁺ + 4 e⁻",
                  svgCaption: "原電池（陽負陰正）vs 電解槽（陽正陰負）極性與不變鐵律",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"原電池與電解槽電極極性與離子方向對照圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d5-e\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"46\" width=\"212\" height=\"144\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.6\"/> <rect x=\"44\" y=\"114\" width=\"24\" height=\"58\" rx=\"3\" fill=\"#64748b\"/> <rect x=\"180\" y=\"114\" width=\"24\" height=\"58\" rx=\"3\" fill=\"#d97706\"/> <path d=\"M 56 114 L 56 84 L 192 84 L 192 114\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"94\" y1=\"78\" x2=\"154\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#g3u3-d5-e)\"/> <text x=\"56\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">−</text> <text x=\"192\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">+</text> <rect x=\"250\" y=\"46\" width=\"212\" height=\"144\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.6\"/> <rect x=\"276\" y=\"114\" width=\"24\" height=\"58\" rx=\"3\" fill=\"#dc2626\"/> <rect x=\"412\" y=\"114\" width=\"24\" height=\"58\" rx=\"3\" fill=\"#2563eb\"/> <path d=\"M 288 114 L 288 84 L 336 84\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.8\"/> <path d=\"M 376 84 L 424 84 L 424 114\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.8\"/> <rect x=\"336\" y=\"72\" width=\"40\" height=\"24\" rx=\"4\" fill=\"#0f172a\"/> <text x=\"356\" y=\"88\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">+DC−</text> <text x=\"288\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">+</text> <text x=\"424\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">−</text> <rect x=\"24\" y=\"198\" width=\"432\" height=\"28\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">原電池 vs 電解槽：電極極性與不變鐵律</text> <text x=\"124\" y=\"65\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">原電池（化學能→電能）</text> <text x=\"124\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">e⁻ 自發流出</text> <text x=\"124\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">陽極(−) ｜ 陰極(+)</text> <text x=\"124\" y=\"156\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">氧化失e⁻ ｜ 還原得e⁻</text> <text x=\"356\" y=\"65\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">電解槽（電能→化學能）</text> <text x=\"356\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">陽極(+) ｜ 陰極(−)</text> <text x=\"356\" y=\"156\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e40af\">氧化失e⁻ ｜ 還原得e⁻</text> <text x=\"240\" y=\"216\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">跨系統永恆鐵律：陽極永遠氧化、陰極永遠還原；陰離子永遠移向陽極！</text></g></svg>"
                },
                {
                  heading: "常見電池與金屬防蝕（陰極保護法）",
                  content:
                    "鐵生鏽需水與氧氣共存（酸性或電解質加速）。防止鋼鐵鏽蝕可採『犧牲陽極法』，連接更活潑（E°red 更負）的金屬如 Mg、Zn（白鐵），迫使鐵成為陰極免受氧化；反之馬口鐵（鍍錫）刮傷後因 Fe 比 Sn 活潑，鐵反而加速腐蝕。",
                  formula: "犧牲陽極條件：E°red(保護金屬) < E°red(Fe²⁺/Fe = -0.44 V)",
                  svgCaption: "金屬防蝕對比：白鐵鍍鋅犧牲護鐵 vs 馬口鐵刮傷加速鏽蝕",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"白鐵鍍鋅犧牲陽極與馬口鐵鍍錫腐蝕對比圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d6-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker><marker id=\"g3u3-d6-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"48\" width=\"212\" height=\"162\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.6\"/> <rect x=\"44\" y=\"128\" width=\"160\" height=\"32\" fill=\"#64748b\"/> <rect x=\"44\" y=\"114\" width=\"66\" height=\"14\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1\"/> <rect x=\"138\" y=\"114\" width=\"66\" height=\"14\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1\"/> <path d=\"M 102 114 Q 124 88 146 114 Z\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.2\"/> <line x1=\"88\" y1=\"120\" x2=\"116\" y2=\"138\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#g3u3-d6-g)\"/> <rect x=\"250\" y=\"48\" width=\"212\" height=\"162\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.6\"/> <rect x=\"276\" y=\"128\" width=\"160\" height=\"32\" fill=\"#64748b\"/> <rect x=\"276\" y=\"114\" width=\"66\" height=\"14\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"1\"/> <rect x=\"370\" y=\"114\" width=\"66\" height=\"14\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"1\"/> <path d=\"M 334 114 Q 356 88 378 114 Z\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"1.2\"/> <line x1=\"350\" y1=\"138\" x2=\"322\" y2=\"120\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#g3u3-d6-r)\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">金屬防蝕：白鐵（犧牲陽極）vs 馬口鐵刮傷對比</text> <text x=\"124\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">白鐵（鍍鋅，Zn 較活潑）</text> <text x=\"124\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">E°: Zn(-0.76V) &lt; Fe(-0.44V)</text> <text x=\"77\" y=\"125\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">Zn</text> <text x=\"171\" y=\"125\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">Zn</text> <text x=\"124\" y=\"149\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">鐵 Fe（陰極受保護）</text> <text x=\"124\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#059669\">Zn 優先氧化供 e⁻ 護鐵</text> <text x=\"124\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">刮傷後鐵仍不易生鏽 ✓</text> <text x=\"356\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">馬口鐵（鍍錫，Fe 較活潑）</text> <text x=\"356\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">E°: Fe(-0.44V) &lt; Sn(-0.14V)</text> <text x=\"309\" y=\"125\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">Sn</text> <text x=\"403\" y=\"125\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">Sn</text> <text x=\"356\" y=\"149\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">鐵 Fe（陽極加速鏽蝕！）</text> <text x=\"356\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">Fe 優先失 e⁻ 生成 Fe²⁺</text> <text x=\"356\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">刮傷後生鏽比純鐵更快 ✕</text></g></svg>"
                }
              ],
              examTrend:
                "分科測驗特別喜愛考『串聯電解槽結合氣體體積／pH 變化』、『碘量法（I₂/S₂O₃²⁻）與過錳酸鉀氧化還原滴定』，以及比較原電池與電解池之電極極性與鹽橋離子流向。"
            },
            advanced: {
              focus: "連結熱力學自由能、平衡常數與非標準濃度電池電位（能斯特方程式）",
              keyPoints: [
                {
                  heading: "半反應合併時的自由能加成性（Latimer 電位換算）",
                  content:
                    "雖然單一半反應乘倍數不改變 E°，但將兩個不同電子數的半反應相加合成第三個半反應（如 Fe³⁺ + e⁻ → Fe²⁺ 與 Fe²⁺ + 2 e⁻ → Fe 合成 Fe³⁺ + 3 e⁻ → Fe）時，不可直接相加 E°，必須透過 ΔG° = -nFE° 的加成性求加權平均。",
                  formula: "n₃E°₃ = n₁E°₁ + n₂E°₂ ⇒ E°₃ = (n₁E°₁ + n₂E°₂) / n₃",
                  isExtended: true,
                  svgCaption: "半反應合併電位換算：透過 ΔG° = −nFE° 電子加權計算",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"自由能加成性與Latimer電位換算循環圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d7-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker><marker id=\"g3u3-d7-p\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#7c3aed\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"80\" cy=\"108\" r=\"28\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/> <circle cx=\"240\" cy=\"108\" r=\"28\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"2\"/> <circle cx=\"400\" cy=\"108\" r=\"28\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/> <text x=\"80\" y=\"112\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#92400e\">Fe³⁺</text> <text x=\"240\" y=\"112\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#065f46\">Fe²⁺</text> <text x=\"400\" y=\"112\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e293b\">Fe(s)</text> <line x1=\"112\" y1=\"108\" x2=\"208\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#g3u3-d7-b)\"/> <line x1=\"272\" y1=\"108\" x2=\"368\" y2=\"108\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#g3u3-d7-b)\"/> <path d=\"M 96 82 Q 240 28 384 82\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"2.4\" marker-end=\"url(#g3u3-d7-p)\"/> <rect x=\"30\" y=\"154\" width=\"420\" height=\"66\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"24\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">Latimer 電位換算：ΔG°₃ = ΔG°₁ + ΔG°₂</text> <text x=\"240\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">n₃ = 3e⁻，E°₃ = −0.037 V</text> <text x=\"160\" y=\"98\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">+1e⁻ (+0.77V)</text> <text x=\"320\" y=\"98\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">+2e⁻ (−0.44V)</text> <text x=\"240\" y=\"176\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">E°₃ = (n₁E°₁ + n₂E°₂) / n₃ = [1(0.77) + 2(−0.44)] / 3 = −0.037 V</text> <text x=\"240\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"600\">切忌直接 0.77 + (−0.44) = +0.33 V（電子數不同不可直接相加 E°！）</text></g></svg>"
                },
                {
                  heading: "濃差電池與過電位（超電位）現象",
                  content:
                    "由相同電極材料但不同離子濃度組成的『濃差電池』，E°cell = 0，完全由濃度差異驅動（低濃度半電池為陽極溶解、高濃度半電池為陰極析出），直至兩側濃度相等。另濃食鹽水陽極產 Cl₂ 而非熱力學較有利的 O₂，主因 O₂ 在電極表面有較高的動力學超電位（Overpotential）。",
                  formula: "濃差電池（25°C）：Ecell = (0.0592 / n) log(C高 / C低)",
                  isExtended: false,
                  svgCaption: "Cu²⁺ 濃差電池：低濃陽極溶解、高濃陰極析出至濃度相等",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"銅離子濃差電池工作原理圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d8-e\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 100 100 L 100 54 L 214 54\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/> <path d=\"M 266 54 L 380 54 L 380 100\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/> <line x1=\"128\" y1=\"47\" x2=\"188\" y2=\"47\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#g3u3-d8-e)\"/> <circle cx=\"240\" cy=\"54\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/> <text x=\"240\" y=\"58\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">+0.059V</text> <rect x=\"40\" y=\"114\" width=\"144\" height=\"72\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/> <rect x=\"296\" y=\"114\" width=\"144\" height=\"72\" rx=\"6\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"1.8\"/> <rect x=\"88\" y=\"98\" width=\"24\" height=\"62\" rx=\"3\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"1.5\"/> <text x=\"100\" y=\"134\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">Cu</text> <rect x=\"368\" y=\"98\" width=\"24\" height=\"62\" rx=\"3\" fill=\"#d97706\" stroke=\"#78350f\" stroke-width=\"1.5\"/> <text x=\"380\" y=\"134\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">Cu</text> <path d=\"M 156 140 L 156 98 Q 156 88 170 88 L 310 88 Q 324 88 324 98 L 324 140\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"14\" stroke-linecap=\"round\"/> <path d=\"M 156 140 L 156 98 Q 156 88 170 88 L 310 88 Q 324 88 324 98 L 324 140\" fill=\"none\" stroke=\"#f8fafc\" stroke-width=\"10\" stroke-linecap=\"round\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">Cu²⁺ 濃差電池（E°cell = 0，濃度差驅動）</text> <text x=\"156\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">e⁻ 低濃 → 高濃</text> <text x=\"240\" y=\"112\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">鹽橋</text> <text x=\"112\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0369a1\">0.01 M（低濃 ↑）</text> <text x=\"368\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0c4a6e\">1.0 M（高濃 ↓）</text> <text x=\"112\" y=\"205\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">陽極(−)：Cu 溶解補濃</text> <text x=\"368\" y=\"205\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">陰極(+)：Cu²⁺ 析出降濃</text> <text x=\"240\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">E = (0.0592/2) log(1.0/0.01) = +0.0592 V</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "能斯特方程式（Nernst Equation）與 ΔG° = -nFE°cell",
                  content:
                    "課內主要計算標準狀態（1 M、1 atm）下的 E°cell；實際電池放電過程中濃度持續改變，須以能斯特方程式計算即時電動勢 Ecell。當電池放電至平衡（死電）時 Ecell = 0、Q = K，可得標準電動勢與平衡常數的直接關係。",
                  formula: "Ecell = E°cell - (0.0592 / n) log Q（25°C）；ΔG° = -nFE°cell = -RT ln K",
                  svgCaption: "[超綱延伸] 能斯特方程：Ecell 隨 log Q 降至死電",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"能斯特方程式電動勢與logQ線性關係圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u3-d9-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"66\" y1=\"184\" x2=\"322\" y2=\"184\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"120\" y1=\"192\" x2=\"120\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"80\" y1=\"47\" x2=\"284\" y2=\"184\" stroke=\"#2563eb\" stroke-width=\"2.8\"/> <circle cx=\"120\" cy=\"74\" r=\"5\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"1.5\"/> <circle cx=\"164\" cy=\"104\" r=\"5\" fill=\"#d97706\" stroke=\"#ffffff\" stroke-width=\"1.5\"/> <circle cx=\"284\" cy=\"184\" r=\"5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.5\"/> <line x1=\"184\" y1=\"108\" x2=\"236\" y2=\"142\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#g3u3-d9-arr)\"/> <rect x=\"334\" y=\"48\" width=\"130\" height=\"148\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/> <text x=\"114\" y=\"78\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">E°</text> <text x=\"114\" y=\"188\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">0</text> <text x=\"120\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">0</text> <text x=\"284\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">log K</text><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">[超綱] 能斯特方程式：Ecell 隨放電進程下降</text> <text x=\"90\" y=\"56\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Ecell (V)</text> <text x=\"206\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">log Q（放電進行，Q 持續增大）</text> <text x=\"130\" y=\"72\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">標準點 Q=1</text> <text x=\"172\" y=\"99\" font-size=\"11\" font-weight=\"600\" fill=\"#b45309\">Q=100, E=1.04V</text> <text x=\"246\" y=\"174\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">平衡死電 E=0</text> <text x=\"399\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">25°C 核心式</text> <text x=\"399\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">E = E°−(0.0592/n)</text> <text x=\"399\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">× log Q</text> <text x=\"399\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">斜率 = −0.0592/n</text> <text x=\"399\" y=\"160\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">ΔG° = −nFE°cell</text> <text x=\"399\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">= −RT ln K</text></g></svg>"
                },
                {
                  badge: "[超綱延伸]",
                  title: "拉蒂默圖（Latimer Diagram）判斷物質自身歧化",
                  content:
                    "對具多氧化態的元素（如 Cu²⁺ → Cu⁺ → Cu 或 ClO⁻ → Cl₂ → Cl⁻），若右側還原電位 E°右 大於左側還原電位 E°左，則中間氧化態物種在熱力學上不穩定，會自發發生歧化反應（Disproportionation）。",
                  formula: "歧化條件：E°(中→低) > E°(高→中) ⇒ ΔE° > 0 自發歧化"
                }
              ]
            }
          },
          confusions: [
            {
              title: "原電池（伏打電池）vs 電解池之極性與離子流向",
              compareTable: {
                headers: ["比較項目", "原電池（自發放電）", "電解池（外加電源）"],
                rows: [
                  ["能量轉換", "化學能 → 電能（Ecell > 0）", "電能 → 化學能（驅動非自發反應）"],
                  ["陽極（發生氧化）", "負極（−），電子流出", "正極（+），接外電源正極"],
                  ["陰極（發生還原）", "正極（+），電子流入", "負極（−），接外電源負極"],
                  ["內部離子移動", "陰離子移向陽極、陽離子移向陰極", "陰離子移向陽極、陽離子移向陰極"]
                ]
              },
              trapAlert:
                "終極防呆：不要背『正極還原』，因為電解池的正極是陽極（氧化）！唯一跨原電池與電解池皆 100% 成立的鐵律是：『陽極永遠氧化、陰極永遠還原；內部溶液陰離子永遠向陽極移動』。"
            },
            {
              title: "以鉑電極 vs 銅電極電解 CuSO₄(aq) 的差異",
              compareTable: {
                headers: ["比較項目", "惰性鉑電極電解 CuSO₄(aq)", "活性銅電極電解 CuSO₄(aq)"],
                rows: [
                  ["陽極反應", "2 H₂O → O₂↑ + 4 H⁺ + 4 e⁻", "Cu(s) → Cu²⁺(aq) + 2 e⁻（銅棒溶解減重）"],
                  ["陰極反應", "Cu²⁺ + 2 e⁻ → Cu(s)（析出紅銅）", "Cu²⁺ + 2 e⁻ → Cu(s)（析出紅銅增重）"],
                  ["溶液 [Cu²⁺] 與 pH", "[Cu²⁺] 下降（藍色變淡）、pH 下降", "[Cu²⁺] 與 pH 幾乎維持不變（電鍍／精煉）"]
                ]
              },
              trapAlert:
                "大考陷阱：看到電解硫酸銅別反射性寫陽極產氧氣！一定要先看題幹電極材質——若是銅電極（或銀、鎳等活性陽極），陽極金屬本身就會優先氧化溶解。"
            }
          ],
          questions: [
            {
              id: "g3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "在酸性水溶液中，過錳酸根離子氧化亞鐵離子的離子方程式為：a MnO₄⁻ + b Fe²⁺ + c H⁺ → d Mn²⁺ + e Fe³⁺ + f H₂O。將其平衡為最簡整數係數後，b、c 與 f 之值依序為何？",
              options: [
                { label: "A", text: "b = 5、c = 8、f = 4" },
                { label: "B", text: "b = 3、c = 8、f = 4" },
                { label: "C", text: "b = 5、c = 4、f = 2" },
                { label: "D", text: "b = 2、c = 16、f = 8" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：寫出酸性還原半反應：MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O（Mn 由 +7 降至 +2，得 5 e⁻）。",
                  "步驟 2：寫出氧化半反應：Fe²⁺ → Fe³⁺ + e⁻（Fe 由 +2 升至 +3，失 1 e⁻），乘以 5 使其電子數相等。",
                  "步驟 3：兩半反應相加得總反應：1 MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → 1 Mn²⁺ + 5 Fe³⁺ + 4 H₂O。",
                  "步驟 4：驗算電荷守恆：左 = -1 + 10 + 8 = +17；右 = +2 + 15 = +17，完全平衡，故 b = 5、c = 8、f = 4。"
                ],
                conceptBasis: "半反應平衡法須同時滿足原子數守恆、得失電子數相等與總電荷守恆。",
                optionAnalysis: {
                  A: "正確原因：最簡整數平衡式為 MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O，故 b=5, c=8, f=4。",
                  B: "錯誤原因：誤以為 MnO₄⁻ 僅得 3 個電子（那是中性／鹼性生成 MnO₂ 的情形）。",
                  C: "錯誤原因：氧與氫原子數均未平衡（左側 4 個 O 須右側 4 個 H₂O 與左側 8 個 H⁺）。",
                  D: "錯誤原因：係數未化簡且電子轉移數完全不匹配。"
                }
              }
            },
            {
              id: "g3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "分科基礎",
              stem: "25°C 時，已知標準還原電位：Zn²⁺(aq) + 2 e⁻ → Zn(s)，E° = -0.76 V；Ag⁺(aq) + e⁻ → Ag(s)，E° = +0.80 V。將此兩半電池以鹽橋連接組成標準原電池 Zn(s) | Zn²⁺(1 M) || Ag⁺(1 M) | Ag(s)，下列敘述何者正確？",
              options: [
                { label: "A", text: "標準電動勢 E°cell = 2 × (+0.80) - (-0.76) = +2.36 V" },
                { label: "B", text: "標準電動勢 E°cell = +1.56 V，外電路電子由 Zn 極流向 Ag 極" },
                { label: "C", text: "Zn 電極為陰極，放電過程其質量逐漸增加" },
                { label: "D", text: "鹽橋中之陽離子向 Zn 半電池移動以維持電中性" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：比較標準還原電位：Ag⁺/Ag (+0.80 V) > Zn²⁺/Zn (-0.76 V)，故 Ag 極為陰極（還原），Zn 極為陽極（氧化）。",
                  "步驟 2：電位為強度性質，不隨係數倍增：E°cell = E°red(陰極) - E°red(陽極) = (+0.80) - (-0.76) = +1.56 V。",
                  "步驟 3：Zn 失去電子氧化為 Zn²⁺（質量減輕），電子經外電路自陽極（Zn）流向陰極（Ag）。",
                  "步驟 4：Zn 半電池因產生過多 Zn²⁺，由鹽橋中的陰離子流向 Zn 半電池中和正電荷。"
                ],
                conceptBasis: "E°cell = E°red(陰極) - E°red(陽極)，且電位為強度性質不乘以平衡係數。",
                optionAnalysis: {
                  A: "錯誤原因：將半反應乘以 2 時誤把 E° 也乘以 2，違反電位為強度性質的原則。",
                  B: "正確原因：E°cell = 0.80 - (-0.76) = +1.56 V，外電路電子由陽極 Zn 流向陰極 Ag。",
                  C: "錯誤原因：Zn 為陽極，發生氧化溶解（Zn → Zn²⁺ + 2 e⁻），質量逐漸減輕。",
                  D: "錯誤原因：鹽橋陰離子向陽極（Zn 半電池）移動，陽離子向陰極（Ag 半電池）移動。"
                }
              }
            },
            {
              id: "g3-1-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考計算",
              stem: "以 1.93 A 的穩定電流電解 CuSO₄(aq) 溶液 500 秒，若陰極僅發生 Cu²⁺ 還原析出金屬銅（原子量 Cu = 63.5，法拉第常數 F = 96500 C/mol），則陰極析出銅的質量約為多少克？",
              options: [
                { label: "A", text: "0.159 g" },
                { label: "B", text: "0.635 g" },
                { label: "C", text: "1.270 g" },
                { label: "D", text: "0.318 g" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算通過總電量 Q = I × t = 1.93 A × 500 s = 965 C。",
                  "步驟 2：換算電子莫耳數 n(e⁻) = Q / F = 965 / 96500 = 0.0100 mol。",
                  "步驟 3：陰極半反應為 Cu²⁺ + 2 e⁻ → Cu(s)，析出銅之莫耳數 n(Cu) = 0.0100 / 2 = 0.00500 mol。",
                  "步驟 4：析出質量 m(Cu) = 0.00500 mol × 63.5 g/mol = 0.3175 g ≈ 0.318 g。"
                ],
                conceptBasis: "法拉第電解定律：m = (I · t / F) × (M / n)，其中 Cu²⁺ 還原轉移電子數 n = 2。",
                optionAnalysis: {
                  A: "錯誤原因：誤將電子莫耳數除以 4 而非 2。",
                  B: "錯誤原因：漏除以 Cu²⁺ 還原所需的電子數 n = 2，直接以 0.0100 × 63.5 計算。",
                  C: "錯誤原因：反將 0.0100 mol 乘以 2 後再乘以原子量。",
                  D: "正確原因：n(e⁻) = 0.0100 mol ⇒ n(Cu) = 0.00500 mol ⇒ m = 0.3175 g ≈ 0.318 g。"
                }
              }
            },
            {
              id: "g3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "稱取 0.670 g 純草酸鈉（Na₂C₂O₄，式量 = 134）溶於水並加入過量稀硫酸酸化微熱，以未知濃度的 KMnO₄(aq) 溶液滴定，恰耗去 20.0 mL 達終點（溶液呈微粉紅色不褪）。已知反應為 2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O，則此 KMnO₄(aq) 的體積莫耳濃度為何？",
              options: [
                { label: "A", text: "0.050 M" },
                { label: "B", text: "0.100 M" },
                { label: "C", text: "0.250 M" },
                { label: "D", text: "0.625 M" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算草酸鈉莫耳數：n(C₂O₄²⁻) = 0.670 g / 134 g/mol = 0.00500 mol（5.00 mmol）。",
                  "步驟 2：由平衡計量比 MnO₄⁻ : C₂O₄²⁻ = 2 : 5（亦可用當量關係：5 × n(MnO₄⁻) = 2 × n(C₂O₄²⁻)）。",
                  "步驟 3：求得 n(MnO₄⁻) = (2 / 5) × 0.00500 = 0.00200 mol（2.00 mmol）。",
                  "步驟 4：體積莫耳濃度 [KMnO₄] = 0.00200 mol / 0.0200 L = 0.100 M。"
                ],
                conceptBasis: "氧化還原滴定依得失電子相等計算：Mn(+7→+2) 得 5e⁻，C₂O₄²⁻ 中兩個 C(+3→+4) 共失 2e⁻。",
                optionAnalysis: {
                  A: "錯誤原因：誤以 1 mol C₂O₄²⁻ 只失 1 mol 電子（忽略含兩個碳原子），算成正確值的一半。",
                  B: "正確原因：n(MnO₄⁻) = (2/5) × 0.00500 = 0.00200 mol，除以 0.0200 L 得 0.100 M。",
                  C: "錯誤原因：直接以 1 : 1 莫耳比計算（0.00500 / 0.0200 = 0.250 M）。",
                  D: "錯誤原因：將計量比 2 : 5 倒置成 5 : 2 計算。"
                }
              }
            },
            {
              id: "g3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科高頻",
              stem: "25°C 下進行下列四組水溶液電解實驗，關於電極主要產物與溶液變化的敘述，何者完全正確？",
              options: [
                { label: "A", text: "以石墨電極電解濃 NaCl(aq)，陰極析出金屬鈉，陽極產生氯氣" },
                { label: "B", text: "以銅電極電解 CuSO₄(aq)，陽極產生氧氣，陰極析出銅且 [Cu²⁺] 逐漸下降" },
                { label: "C", text: "以鉑電極電解 CuSO₄(aq)，陰極析出銅，陽極產生氧氣且溶液 pH 下降" },
                { label: "D", text: "以鉑電極電解稀 Na₂SO₄(aq)，陽極產生氫氣，陰極產生氧氣" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：檢驗鉑電極電解 CuSO₄(aq)：陰極 Cu²⁺ 還原電位 (+0.34 V) > 水 (-0.83 V)，故陰極析出 Cu(s)；陽極為惰性鉑且 SO₄²⁻ 不易氧化，由水氧化：2 H₂O → O₂(g) + 4 H⁺ + 4 e⁻。",
                  "步驟 2：因陽極產生 H⁺，故電解後溶液呈酸性、pH 下降，與選項 C 完全一致。",
                  "步驟 3：對照其他選項：濃食鹽水陰極產 H₂ 非 Na；銅電極屬活性陽極會自行氧化為 Cu²⁺；稀 Na₂SO₄ 相當於電解水，陰極產 H₂、陽極產 O₂。"
                ],
                conceptBasis: "水溶液電解須區分惰性與活性電極，並比較溶質離子與水之競爭氧化／還原優先順序。",
                optionAnalysis: {
                  A: "錯誤原因：Na⁺ 還原電位 (-2.71 V) 遠低於水，水溶液中陰極產生 H₂ 與 OH⁻ 而非金屬鈉。",
                  B: "錯誤原因：銅為活性電極，陽極發生 Cu → Cu²⁺ + 2 e⁻ 而非水氧化產氧，且溶液中 [Cu²⁺] 幾乎維持不變。",
                  C: "正確原因：惰性鉑電極電解 CuSO₄(aq)，陰極析出銅、陽極水氧化產 O₂ 與 H⁺，使溶液 pH 下降。",
                  D: "錯誤原因：電極氣體產物顛倒，應為陰極還原產生 H₂、陽極氧化產生 O₂。"
                }
              }
            },
            {
              id: "g3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科基礎",
              stem: "25°C 下已知四組標準還原電位：① Cl₂ + 2 e⁻ → 2 Cl⁻ (E° = +1.36 V)；② Fe³⁺ + e⁻ → Fe²⁺ (E° = +0.77 V)；③ I₂ + 2 e⁻ → 2 I⁻ (E° = +0.54 V)；④ Sn²⁺ + 2 e⁻ → Sn (E° = -0.14 V)。下列敘述何者正確？",
              options: [
                { label: "A", text: "標準狀態下，Fe³⁺ 可自發氧化 I⁻ 生成 Fe²⁺ 與 I₂，其 E°cell = +0.23 V" },
                { label: "B", text: "四組物種中，氧化力最強者為 Sn²⁺，還原力最強者為 Cl⁻" },
                { label: "C", text: "標準狀態下，I₂ 可自發氧化 Cl⁻ 生成 Cl₂" },
                { label: "D", text: "將金屬錫（Sn）放入 FeCl₃(aq) 中，因 E°cell < 0 故不發生反應" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：標準還原電位越高，左側氧化態的氧化力越強（Cl₂ > Fe³⁺ > I₂ > Sn²⁺）；右側還原態的還原力則相反（Sn > I⁻ > Fe²⁺ > Cl⁻）。",
                  "步驟 2：檢驗 2 Fe³⁺ + 2 I⁻ → 2 Fe²⁺ + I₂：E°cell = E°red(Fe³⁺/Fe²⁺) - E°red(I₂/I⁻) = 0.77 - 0.54 = +0.23 V > 0，可自發進行。",
                  "步驟 3：檢驗 Sn 與 Fe³⁺：E°cell = 0.77 - (-0.14) = +0.91 V > 0，會自發反應。"
                ],
                conceptBasis: "強氧化劑（高 E°red）可自發氧化強還原劑（低 E°red 對應的還原態），判據為 E°cell > 0。",
                optionAnalysis: {
                  A: "正確原因：E°cell = 0.77 - 0.54 = +0.23 V > 0，Fe³⁺ 可自發將 I⁻ 氧化為 I₂。",
                  B: "錯誤原因：氧化力與還原力強弱完全顛倒，氧化力最強為 Cl₂，還原力最強為 Sn。",
                  C: "錯誤原因：I₂ 氧化 Cl⁻ 的 E°cell = 0.54 - 1.36 = -0.82 V < 0，無法自發；反方向 Cl₂ 才可氧化 I⁻。",
                  D: "錯誤原因：Sn 與 Fe³⁺ 反應的 E°cell = 0.77 - (-0.14) = +0.91 V > 0，反應會自發進行。"
                }
              }
            },
            {
              id: "g3-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科高階",
              stem: "將甲槽（AgNO₃(aq)，白金電極）與乙槽（稀 H₂SO₄(aq)，白金電極）串聯通電一段時間，測得甲槽陰極析出 2.16 g 銀金屬（原子量 Ag = 108）。則同時在乙槽陽極所收集的乾燥氣體，於標準狀態（STP，氣體莫耳體積 22.4 L/mol）下為何種氣體且體積約多少 mL？",
              options: [
                { label: "A", text: "56 mL 氧氣" },
                { label: "B", text: "224 mL 氫氣" },
                { label: "C", text: "112 mL 氧氣" },
                { label: "D", text: "448 mL 氧氣" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：串聯電解槽通過相同電子莫耳數 n(e⁻)。甲槽陰極為 Ag⁺ + e⁻ → Ag(s)，n(Ag) = 2.16 / 108 = 0.0200 mol，故 n(e⁻) = 0.0200 mol。",
                  "步驟 2：乙槽（稀硫酸）以白金電極電解相當於電解水，其『陽極』發生氧化反應：2 H₂O → O₂(g) + 4 H⁺ + 4 e⁻。",
                  "步驟 3：每轉移 4 mol 電子生成 1 mol O₂，故 n(O₂) = 0.0200 / 4 = 0.00500 mol。",
                  "步驟 4：STP 下氧氣體積 V = 0.00500 mol × 22.4 L/mol = 0.112 L = 112 mL。"
                ],
                conceptBasis: "串聯電解槽各極轉移電子莫耳數相同；水陽極氧化生成 1 mol O₂ 須轉移 4 mol 電子。",
                optionAnalysis: {
                  A: "錯誤原因：計算過程多除以 2，誤將 0.00500 mol 算成 0.00250 mol。",
                  B: "錯誤原因：氫氣（224 mL）是產生在乙槽的『陰極』，題目問的是『陽極』產物。",
                  C: "正確原因：n(e⁻) = 0.0200 mol ⇒ 乙槽陽極產 O₂ = 0.00500 mol ⇒ STP 下體積為 112 mL。",
                  D: "錯誤原因：忘記每生成 1 mol O₂ 需 4 mol 電子，直接以 0.0200 × 22.4 = 448 mL 計算。"
                }
              }
            },
            {
              id: "g3-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 25°C 時，丹尼爾電池總反應為 Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)，其標準電動勢 E°cell = +1.10 V。已知能斯特方程式為 Ecell = E°cell - (0.0592 / n) log Q，若調整電池內濃度為 [Zn²⁺] = 1.0 M、[Cu²⁺] = 0.010 M，則此時電池電動勢 Ecell 約為多少 V？",
              options: [
                { label: "A", text: "1.16 V" },
                { label: "B", text: "1.10 V" },
                { label: "C", text: "0.98 V" },
                { label: "D", text: "1.04 V" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：確認此氧化還原總反應之轉移電子數 n = 2。",
                  "步驟 2：寫出反應商 Q（純固體不列入）：Q = [Zn²⁺] / [Cu²⁺] = 1.0 / 0.010 = 100 = 10²，故 log Q = 2。",
                  "步驟 3：代入能斯特方程式：Ecell = 1.10 - (0.0592 / 2) × 2 = 1.10 - 0.0592 = 1.0408 V ≈ 1.04 V。",
                  "步驟 4：定性驗算：反應物 [Cu²⁺] 降低使正反應趨勢減弱，故 Ecell 必低於 E°cell (1.10 V)，吻合結果。"
                ],
                conceptBasis: "[超綱延伸] 能斯特方程式定量描述非標準濃度下之電池電動勢：Ecell = E°cell - (0.0592/n) log Q。",
                optionAnalysis: {
                  A: "錯誤原因：將減號誤寫為加號或將 Q 分子分母顛倒，導致電動勢不降反升。",
                  B: "錯誤原因：誤以為濃度改變不影響電池電動勢，直接取標準值 1.10 V。",
                  C: "錯誤原因：代入時漏除以電子轉移數 n = 2（算成 1.10 - 0.0592 × 2 = 0.98 V）。",
                  D: "正確原因：n = 2、Q = 100、log Q = 2，代入得 Ecell = 1.10 - 0.0592 ≈ 1.04 V。"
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
      bookTitle: "選修化學 IV～V：有機化學、元素化學與永續發展",
      units: [
        {
          id: "g3-2-u1",
          gradeId: "g3",
          gradeLabel: "高三",
          semesterId: "g3-2",
          semesterLabel: "三下",
          bookLabel: "選修化學 IV",
          code: "三下 Ch1",
          title: "有機化學與官能基反應",
          subtitle: "烷烯炔與芳香烴、結構／幾何／光學異構物、醇醚醛酮酸酯胺醯胺反應與化學鑑別",
          examTags: ["分科核心", "選修化學 IV", "有機推論"],
          summary:
            "統整各類烴類與含氧、含氮官能基的命名、異構現象與物性差異，熟練重要有機轉化反應（氧化、還原、酯化、皂化、脫水）及經典鑑別試劑。",
          lessons: {
            basic: {
              focus: "認識各類有機官能基、同分異構物分類（結構、順反、光學）及沸點／溶解度規律",
              keyPoints: [
                {
                  heading: "不飽和度（IHD）與同分異構物系統分類",
                  content:
                    "對分子式 CₐHᵦOᵧNᵨXₑ，不飽和度 IHD = (2a + 2 + d - b - e) / 2，每增加 1 個 π 鍵或 1 個環即貢獻 1 個不飽和度。異構物分為『結構異構（碳鏈、位置、官能基）』與『立體異構（順反幾何異構、光學鏡像異構）』。",
                  formula: "IHD = (2C + 2 + N - H - X) / 2（氧原子不影響 IHD）",
                  svgCaption: "有機同分異構物分類樹（結構、順反幾何、光學異構）與 IHD",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"有機同分異構物系統分類樹狀圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"170\" y=\"42\" width=\"140\" height=\"30\" rx=\"8\" fill=\"#0f172a\"/> <line x1=\"205\" y1=\"72\" x2=\"120\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"1.8\"/> <line x1=\"275\" y1=\"72\" x2=\"360\" y2=\"96\" stroke=\"#64748b\" stroke-width=\"1.8\"/> <rect x=\"48\" y=\"96\" width=\"144\" height=\"28\" rx=\"7\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.5\"/> <rect x=\"288\" y=\"96\" width=\"144\" height=\"28\" rx=\"7\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/> <line x1=\"84\" y1=\"124\" x2=\"64\" y2=\"146\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <line x1=\"120\" y1=\"124\" x2=\"120\" y2=\"146\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <line x1=\"156\" y1=\"124\" x2=\"176\" y2=\"146\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <line x1=\"330\" y1=\"124\" x2=\"306\" y2=\"146\" stroke=\"#a78bfa\" stroke-width=\"1.5\"/> <line x1=\"390\" y1=\"124\" x2=\"414\" y2=\"146\" stroke=\"#a78bfa\" stroke-width=\"1.5\"/> <rect x=\"18\" y=\"146\" width=\"76\" height=\"44\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.3\"/> <rect x=\"98\" y=\"146\" width=\"76\" height=\"44\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.3\"/> <rect x=\"178\" y=\"146\" width=\"76\" height=\"44\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.3\"/> <rect x=\"266\" y=\"146\" width=\"92\" height=\"44\" rx=\"6\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.3\"/> <rect x=\"366\" y=\"146\" width=\"96\" height=\"44\" rx=\"6\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.3\"/> <rect x=\"24\" y=\"200\" width=\"432\" height=\"26\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.3\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">同分異構物分類與不飽和度（IHD）</text> <text x=\"240\" y=\"61\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">同分異構物</text> <text x=\"120\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">結構異構（鍵結不同）</text> <text x=\"360\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#6d28d9\">立體異構（空間不同）</text> <text x=\"56\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">碳鏈異構</text> <text x=\"56\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">正/異丁烷</text> <text x=\"136\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">位置異構</text> <text x=\"136\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">1/2-丙醇</text> <text x=\"216\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">官能基</text> <text x=\"216\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">乙醇/甲醚</text> <text x=\"312\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5b21b6\">順反幾何</text> <text x=\"312\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">2-丁烯雙鍵</text> <text x=\"414\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5b21b6\">光學鏡像</text> <text x=\"414\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">掌性碳四異</text> <text x=\"240\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">IHD = (2C + 2 + N − H − X) / 2（每個雙鍵或環 = 1，苯環 = 4）</text></g></svg>"
                },
                {
                  heading: "重要官能基異構配對與物性比較",
                  content:
                    "常見官能基異構配對：①飽和醇與醚（CₙH₂ₙ₊₂O）；②醛與酮（CₙH₂ₙO）；③羧酸與酯（CₙH₂ₙO₂）。相近分子量下，沸點排序通常為：醯胺 > 羧酸（雙聚體氫鍵）> 醇（氫鍵）> 醛／酮／酯（極性偶極力）> 醚 ≈ 烷（分散力）。",
                  formula: "沸點比較（同碳數附近）：RCONH₂ > RCOOH > ROH > RCHO ≈ R₂CO ≈ RCOOR' > ROR' > RH",
                  svgCaption: "八大有機官能基結構簡式、3D 楔形鍵與相近分子量沸點排序",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"八大常見有機官能基結構簡式與3D楔形鍵對照圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"44\" width=\"106\" height=\"70\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.4\"/> <rect x=\"130\" y=\"44\" width=\"106\" height=\"70\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/> <rect x=\"242\" y=\"44\" width=\"106\" height=\"70\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.4\"/> <rect x=\"354\" y=\"44\" width=\"106\" height=\"70\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#fb923c\" stroke-width=\"1.4\"/> <rect x=\"18\" y=\"122\" width=\"106\" height=\"70\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.4\"/> <rect x=\"130\" y=\"122\" width=\"106\" height=\"70\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#34d399\" stroke-width=\"1.4\"/> <rect x=\"242\" y=\"122\" width=\"106\" height=\"70\" rx=\"8\" fill=\"#cffafe\" stroke=\"#22d3ee\" stroke-width=\"1.4\"/> <rect x=\"354\" y=\"122\" width=\"106\" height=\"70\" rx=\"8\" fill=\"#f5f3ff\" stroke=\"#a78bfa\" stroke-width=\"1.4\"/> <polygon points=\"36,96 52,88 52,94\" fill=\"#1e40af\"/> <line x1=\"52\" y1=\"91\" x2=\"74\" y2=\"91\" stroke=\"#1e40af\" stroke-width=\"1.8\"/> <text x=\"89\" y=\"95\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">OH</text> <line x1=\"154\" y1=\"96\" x2=\"174\" y2=\"86\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"192\" y1=\"86\" x2=\"212\" y2=\"96\" stroke=\"#334155\" stroke-width=\"1.8\"/> <text x=\"183\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">O</text> <line x1=\"264\" y1=\"98\" x2=\"286\" y2=\"90\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"292\" y1=\"74\" x2=\"292\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"296\" y1=\"74\" x2=\"296\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"302\" y1=\"90\" x2=\"322\" y2=\"98\" stroke=\"#334155\" stroke-width=\"1.8\"/> <text x=\"294\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">O</text> <text x=\"294\" y=\"99\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text> <text x=\"330\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">H</text> <line x1=\"378\" y1=\"98\" x2=\"398\" y2=\"90\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"404\" y1=\"74\" x2=\"404\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"408\" y1=\"74\" x2=\"408\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"414\" y1=\"90\" x2=\"434\" y2=\"98\" stroke=\"#334155\" stroke-width=\"1.8\"/> <text x=\"406\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">O</text> <text x=\"406\" y=\"99\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text> <line x1=\"58\" y1=\"152\" x2=\"58\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"62\" y1=\"152\" x2=\"62\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"34\" y1=\"176\" x2=\"52\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"68\" y1=\"168\" x2=\"84\" y2=\"176\" stroke=\"#334155\" stroke-width=\"1.8\"/> <text x=\"60\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">O</text> <text x=\"60\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text> <text x=\"98\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">OH</text> <line x1=\"170\" y1=\"152\" x2=\"170\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"174\" y1=\"152\" x2=\"174\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"146\" y1=\"176\" x2=\"164\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"180\" y1=\"168\" x2=\"196\" y2=\"176\" stroke=\"#334155\" stroke-width=\"1.8\"/> <text x=\"172\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">O</text> <text x=\"172\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text> <text x=\"210\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">OR'</text> <line x1=\"264\" y1=\"168\" x2=\"286\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.8\"/> <polygon points=\"300,168 318,158 318,164\" fill=\"#0891b2\"/> <line x1=\"300\" y1=\"172\" x2=\"318\" y2=\"180\" stroke=\"#0891b2\" stroke-width=\"1.6\" stroke-dasharray=\"2,2\"/> <text x=\"293\" y=\"173\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0e7490\">N</text> <text x=\"328\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">H</text> <text x=\"328\" y=\"183\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">H</text> <line x1=\"392\" y1=\"152\" x2=\"392\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"396\" y1=\"152\" x2=\"396\" y2=\"164\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <line x1=\"368\" y1=\"176\" x2=\"386\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"402\" y1=\"168\" x2=\"418\" y2=\"176\" stroke=\"#334155\" stroke-width=\"1.8\"/> <text x=\"394\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">O</text> <text x=\"394\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">C</text> <text x=\"434\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">NH₂</text> <rect x=\"18\" y=\"200\" width=\"442\" height=\"26\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.3\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">八大有機官能基結構簡式與 3D 楔形鍵對照</text> <text x=\"71\" y=\"60\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">醇 −OH</text> <text x=\"183\" y=\"60\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#475569\">醚 −O−</text> <text x=\"295\" y=\"58\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">醛 −CHO</text> <text x=\"407\" y=\"58\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#c2410c\">酮 −CO−</text> <text x=\"71\" y=\"137\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">羧酸 −COOH</text> <text x=\"183\" y=\"137\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">酯 −COO−</text> <text x=\"295\" y=\"137\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0e7490\">胺 −NH₂</text> <text x=\"407\" y=\"137\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">醯胺 −CONH₂</text> <text x=\"240\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">同碳數沸點：醯胺 &gt; 羧酸 &gt; 醇 &gt; 醛／酮／酯 &gt; 醚 ≈ 烷（楔形=朝前、虛線=朝後）</text></g></svg>"
                },
                {
                  heading: "烴類代表反應差異",
                  content:
                    "烷類性質安定，主要在照光下進行自由基『取代反應』；烯、炔類含 π 鍵，易在室溫下進行『加成反應』（使 Br₂/CCl₄ 紅棕色迅速褪色、使冷稀鹼性 KMnO₄ 褪色並生成 MnO₂ 棕沉澱）；苯環具共振穩定性，不易加成而傾向在路易斯酸催化下進行『親電取代反應』。",
                  formula: "苯硝化：C₆H₆ + HNO₃ —(濃 H₂SO₄)→ C₆H₅NO₂ + H₂O",
                  svgCaption: "烴類三大代表反應對比：烷照光取代、烯炔室溫加成、苯環催化親電取代",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"烷烯苯三大烴類代表反應比較圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"48\" width=\"138\" height=\"164\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/> <rect x=\"171\" y=\"48\" width=\"138\" height=\"164\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.6\"/> <rect x=\"322\" y=\"48\" width=\"138\" height=\"164\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.6\"/> <line x1=\"60\" y1=\"108\" x2=\"118\" y2=\"108\" stroke=\"#334155\" stroke-width=\"2.4\"/> <circle cx=\"60\" cy=\"108\" r=\"7\" fill=\"#475569\"/><circle cx=\"118\" cy=\"108\" r=\"7\" fill=\"#475569\"/> <line x1=\"211\" y1=\"104\" x2=\"269\" y2=\"104\" stroke=\"#dc2626\" stroke-width=\"2.4\"/> <line x1=\"211\" y1=\"112\" x2=\"269\" y2=\"112\" stroke=\"#dc2626\" stroke-width=\"2.4\"/> <circle cx=\"211\" cy=\"108\" r=\"7\" fill=\"#b91c1c\"/><circle cx=\"269\" cy=\"108\" r=\"7\" fill=\"#b91c1c\"/> <polygon points=\"391,82 414,95 414,121 391,134 368,121 368,95\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/> <circle cx=\"391\" cy=\"108\" r=\"14\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\" stroke-dasharray=\"4,2\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">烷、烯炔、芳香烴之鍵結與反應類型對比</text> <text x=\"89\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#334155\">烷類（僅 σ 鍵）</text> <text x=\"89\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">自由基取代</text> <text x=\"89\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">需照光（UV）</text> <text x=\"89\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">不使 Br₂/KMnO₄ 褪色</text> <text x=\"240\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">烯／炔（含 π 鍵）</text> <text x=\"240\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">室溫加成反應</text> <text x=\"240\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">Br₂/CCl₄ 速褪色</text> <text x=\"240\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">冷稀 KMnO₄ 褪色</text> <text x=\"391\" y=\"70\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">苯環（共振穩定）</text> <text x=\"391\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">催化親電取代</text> <text x=\"391\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">需 FeBr₃ / 濃 H₂SO₄</text> <text x=\"391\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e40af\">保留芳香環不加成</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『烷取代、烯炔加成、苯愛取代；順反看雙鍵兩端各不相同，掌性碳四基全異。』"
            },
            standard: {
              focus: "精熟醇類級數氧化、酯化與阿斯匹靈合成，以及有機官能基鑑別試劑流程",
              keyPoints: [
                {
                  heading: "醇類級數與氧化／盧卡斯試劑鑑別",
                  content:
                    "①盧卡斯試劑（濃 HCl + 無水 ZnCl₂）將醇轉為難溶氯烷：三級醇立即混濁、二級醇約 5 分鐘混濁、一級醇室溫幾乎不反應。②酸化 K₂Cr₂O₇（橘紅→綠 Cr³⁺）：一級醇氧化為醛再成羧酸、二級醇氧化為酮、三級醇無 α-H 不易氧化。",
                  formula: "1°醇 → 醛 → 羧酸；2°醇 → 酮；3°醇 → 不反應（酸化 K₂Cr₂O₇）",
                  svgCaption: "醇類級數氧化階梯（1°→醛→酸、2°→酮）與盧卡斯速率對照",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"醇類級數氧化階梯與盧卡斯試劑反應速率圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u4-d4-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"20\" y=\"48\" width=\"96\" height=\"40\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/> <line x1=\"116\" y1=\"68\" x2=\"154\" y2=\"68\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#g3u4-d4-arr)\"/> <rect x=\"158\" y=\"48\" width=\"96\" height=\"40\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/> <line x1=\"254\" y1=\"68\" x2=\"292\" y2=\"68\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#g3u4-d4-arr)\"/> <rect x=\"296\" y=\"48\" width=\"96\" height=\"40\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#ef4444\" stroke-width=\"1.5\"/> <rect x=\"400\" y=\"48\" width=\"62\" height=\"40\" rx=\"8\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.3\"/> <rect x=\"20\" y=\"102\" width=\"96\" height=\"40\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.5\"/> <line x1=\"116\" y1=\"122\" x2=\"154\" y2=\"122\" stroke=\"#059669\" stroke-width=\"2\" marker-end=\"url(#g3u4-d4-arr)\"/> <rect x=\"158\" y=\"102\" width=\"96\" height=\"40\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#fb923c\" stroke-width=\"1.5\"/> <line x1=\"254\" y1=\"122\" x2=\"292\" y2=\"122\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"3,2\"/> <line x1=\"268\" y1=\"115\" x2=\"280\" y2=\"129\" stroke=\"#dc2626\" stroke-width=\"2\"/> <line x1=\"280\" y1=\"115\" x2=\"268\" y2=\"129\" stroke=\"#dc2626\" stroke-width=\"2\"/> <rect x=\"296\" y=\"102\" width=\"96\" height=\"40\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/> <rect x=\"400\" y=\"102\" width=\"62\" height=\"40\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.4\"/> <rect x=\"20\" y=\"156\" width=\"96\" height=\"40\" rx=\"8\" fill=\"#f5f3ff\" stroke=\"#8b5cf6\" stroke-width=\"1.5\"/> <line x1=\"116\" y1=\"176\" x2=\"154\" y2=\"176\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"3,2\"/> <line x1=\"130\" y1=\"169\" x2=\"142\" y2=\"183\" stroke=\"#dc2626\" stroke-width=\"2\"/> <line x1=\"142\" y1=\"169\" x2=\"130\" y2=\"183\" stroke=\"#dc2626\" stroke-width=\"2\"/> <rect x=\"158\" y=\"156\" width=\"234\" height=\"40\" rx=\"8\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/> <rect x=\"400\" y=\"156\" width=\"62\" height=\"40\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.6\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">醇類酸化氧化階梯（Cr₂O₇²⁻ 橘紅→綠）與盧卡斯速率</text> <text x=\"68\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">1° 醇 RCH₂OH</text> <text x=\"206\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">醛 RCHO</text> <text x=\"344\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">羧酸 RCOOH</text> <text x=\"431\" y=\"65\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#64748b\">盧卡斯</text> <text x=\"431\" y=\"81\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">極慢</text> <text x=\"68\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">2° 醇 R₂CHOH</text> <text x=\"206\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#c2410c\">酮 R₂CO</text> <text x=\"344\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">不易再氧化</text> <text x=\"431\" y=\"119\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">盧卡斯</text> <text x=\"431\" y=\"135\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b45309\">~5分鐘</text> <text x=\"68\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">3° 醇 R₃COH</text> <text x=\"275\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">無 α-H，酸化 K₂Cr₂O₇ 不反應（不變色）</text> <text x=\"431\" y=\"173\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">盧卡斯</text> <text x=\"431\" y=\"189\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">立即濁</text> <text x=\"240\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">口訣：氧化看 α-H（1°/2° 可氧化）；盧卡斯速率 3° &gt; 2° &gt; 1°</text></g></svg>"
                },
                {
                  heading: "醛酮與特殊結構的三大鑑別試劑",
                  content:
                    "①多侖試劑 [Ag(NH₃)₂]⁺（銀鏡反應）與斐林試劑（磚紅 Cu₂O 沉澱）：可鑑別醛類（含甲酸、甲酸酯與 α-羥基酮／果糖），一般酮類陰性。②碘仿反應（I₂ + NaOH）：具 CH₃CO-（乙醛、甲基酮）或 CH₃CH(OH)-（乙醇、2-醇）結構者產生黃色 CHI₃ 沉澱。③FeCl₃(aq)：酚類（含柳酸、冬青油）顯紫色，一般醇類與純阿斯匹靈不顯色。",
                  formula: "碘仿陽性基團：CH₃-C(=O)-R 或 CH₃-CH(OH)-R ⇒ CHI₃↓(黃)",
                  svgCaption: "有機四大鑑別路徑：多侖銀鏡、斐林磚紅、碘仿黃沉澱與 FeCl₃",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"多侖斐林碘仿氯化鐵四大有機鑑別路徑圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u4-d5-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#475569\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"46\" width=\"214\" height=\"76\" rx=\"10\" fill=\"#f1f5f9\" stroke=\"#64748b\" stroke-width=\"1.6\"/> <rect x=\"248\" y=\"46\" width=\"214\" height=\"76\" rx=\"10\" fill=\"#fff7ed\" stroke=\"#ea580c\" stroke-width=\"1.6\"/> <rect x=\"18\" y=\"134\" width=\"214\" height=\"78\" rx=\"10\" fill=\"#fefce8\" stroke=\"#ca8a04\" stroke-width=\"1.6\"/> <rect x=\"248\" y=\"134\" width=\"214\" height=\"78\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#9333ea\" stroke-width=\"1.6\"/> <circle cx=\"44\" cy=\"84\" r=\"14\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.8\"/> <circle cx=\"274\" cy=\"84\" r=\"14\" fill=\"#c2410c\" stroke=\"#7c2d12\" stroke-width=\"1.8\"/> <circle cx=\"44\" cy=\"173\" r=\"14\" fill=\"#facc15\" stroke=\"#a16207\" stroke-width=\"1.8\"/> <circle cx=\"274\" cy=\"173\" r=\"14\" fill=\"#7e22ce\" stroke=\"#581c87\" stroke-width=\"1.8\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">有機含氧官能基四大經典鑑別試劑</text> <text x=\"142\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e293b\">多侖試劑 [Ag(NH₃)₂]⁺</text> <text x=\"142\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">產物：光亮銀鏡 Ag(s)</text> <text x=\"142\" y=\"106\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\">陽性：醛、甲酸、果糖</text> <text x=\"372\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#9a3412\">斐林試劑 Cu²⁺/鹼</text> <text x=\"372\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">產物：磚紅 Cu₂O↓ 沉澱</text> <text x=\"372\" y=\"106\" text-anchor=\"middle\" font-size=\"11\" fill=\"#c2410c\">陽性：脂肪醛、還原糖</text> <text x=\"142\" y=\"155\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#854d0e\">碘仿反應 I₂ / NaOH</text> <text x=\"142\" y=\"175\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">產物：黃色 CHI₃↓ 沉澱</text> <text x=\"142\" y=\"195\" text-anchor=\"middle\" font-size=\"11\" fill=\"#a16207\">CH₃CO− 或 CH₃CH(OH)−</text> <text x=\"372\" y=\"155\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#6b21a8\">氯化鐵 FeCl₃(aq)</text> <text x=\"372\" y=\"175\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">產物：明顯紫色錯合物</text> <text x=\"372\" y=\"195\" text-anchor=\"middle\" font-size=\"11\" fill=\"#7e22ce\">專一鑑別酚羥基（冬青油✓）</text> <text x=\"240\" y=\"227\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">常考組合：丙酮（碘仿✓、多侖✕）vs 乙醛（兩者皆✓）</text></g></svg>"
                },
                {
                  heading: "羧酸衍生物：酯化、皂化、阿斯匹靈與醯胺",
                  content:
                    "羧酸＋醇在酸催化下可逆酯化（酸斷 C-O 鍵、醇斷 O-H 鍵）；酯在強鹼共熱下進行不可逆『皂化反應』生成羧酸鹽與醇。合成阿斯匹靈（乙醯柳酸）是柳酸的『酚羥基』與乙酸酐反應，保留羧基；合成冬青油（柳酸甲酯）則是柳酸的『羧基』與甲醇反應，保留酚羥基。",
                  formula: "柳酸 + 乙酸酐 —(H₂SO₄)→ 乙醯柳酸（阿斯匹靈）+ 乙酸",
                  svgCaption: "柳酸雙合成：阿斯匹靈保留羧基、冬青油保留酚羥基遇鐵變紫",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"柳酸合成阿斯匹靈與冬青油反應路徑對比圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u4-d6-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker><marker id=\"g3u4-d6-p\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#7c3aed\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"172\" y=\"78\" width=\"136\" height=\"86\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/> <polygon points=\"240,94 252,101 252,115 240,122 228,115 228,101\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"1.8\"/> <line x1=\"170\" y1=\"120\" x2=\"144\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#g3u4-d6-b)\"/> <line x1=\"310\" y1=\"120\" x2=\"336\" y2=\"120\" stroke=\"#7c3aed\" stroke-width=\"2.2\" marker-end=\"url(#g3u4-d6-p)\"/> <rect x=\"16\" y=\"54\" width=\"124\" height=\"140\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.6\"/> <rect x=\"340\" y=\"54\" width=\"124\" height=\"140\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#9333ea\" stroke-width=\"1.6\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">柳酸（鄰羥基苯甲酸）衍生雙合成與檢驗對照</text> <text x=\"240\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">起點：柳酸</text> <text x=\"240\" y=\"140\" text-anchor=\"middle\" font-size=\"11\" fill=\"#78350f\">同時含酚 −OH</text> <text x=\"240\" y=\"156\" text-anchor=\"middle\" font-size=\"11\" fill=\"#78350f\">與羧基 −COOH</text> <text x=\"78\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">阿斯匹靈</text> <text x=\"78\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">+ 乙酸酐</text> <text x=\"78\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e40af\">酯化「酚 −OH」</text> <text x=\"78\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">保留 −COOH</text> <text x=\"78\" y=\"160\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">FeCl₃ 不變紫 ✕</text> <text x=\"78\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" fill=\"#059669\">NaHCO₃ 冒泡 ✓</text> <text x=\"402\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#6b21a8\">冬青油</text> <text x=\"402\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">+ 甲醇 CH₃OH</text> <text x=\"402\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" fill=\"#6d28d9\">酯化「−COOH」</text> <text x=\"402\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#7e22ce\">保留酚 −OH</text> <text x=\"402\" y=\"160\" text-anchor=\"middle\" font-size=\"11\" fill=\"#7e22ce\">FeCl₃ 顯紫色 ✓</text> <text x=\"402\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">NaHCO₃ 不反應 ✕</text> <text x=\"240\" y=\"218\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">口訣：阿斯匹靈留酸不變紫，冬青油留酚遇氯化鐵變紫！</text></g></svg>"
                }
              ],
              examTrend:
                "分科測驗最常見『未知有機物結構推論題』：給定分子式（先算 IHD）＋ 3～4 項鑑別實驗（金屬鈉冒氣泡、NaHCO₃ 冒氣泡、多侖、碘仿、盧卡斯、FeCl₃），要求推出唯一結構或異構物總數。"
            },
            advanced: {
              focus: "深度判別立體異構（掌性中心與內消旋）、烯類加成區域選擇性與苯環定位效應",
              keyPoints: [
                {
                  heading: "掌性中心、對映異構物與光學活性",
                  content:
                    "當飽和碳原子連接四個完全不同的原子或基團時稱為掌性碳（Chiral center），該分子與其鏡像無法重疊，互為對映異構物（Enantiomers）。兩者在一般非掌性環境下熔沸點與溶解度完全相同，但對平面偏振光的旋轉方向相反（左旋／右旋），且與生物體內掌性酵素作用表現迥異。",
                  formula: "具 n 個掌性中心之最大立體異構物數 = 2ⁿ（若具內部對稱面則出現內消旋體而減少）",
                  isExtended: false,
                  svgCaption: "順反幾何異構（2-丁烯）與 3D 楔形鍵掌性碳鏡像對映體對照",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"順反幾何異構與掌性碳鏡像對映體立體結構圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"16\" y=\"44\" width=\"210\" height=\"174\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.5\"/> <line x1=\"94\" y1=\"96\" x2=\"146\" y2=\"96\" stroke=\"#1e40af\" stroke-width=\"2.2\"/> <line x1=\"94\" y1=\"102\" x2=\"146\" y2=\"102\" stroke=\"#1e40af\" stroke-width=\"2.2\"/> <line x1=\"94\" y1=\"98\" x2=\"72\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\"/> <line x1=\"146\" y1=\"98\" x2=\"168\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\"/> <line x1=\"94\" y1=\"100\" x2=\"74\" y2=\"116\" stroke=\"#64748b\" stroke-width=\"1.5\"/> <line x1=\"146\" y1=\"100\" x2=\"166\" y2=\"116\" stroke=\"#64748b\" stroke-width=\"1.5\"/> <text x=\"58\" y=\"80\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">CH₃</text> <text x=\"184\" y=\"80\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">CH₃</text> <text x=\"64\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">H</text> <text x=\"176\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">H</text> <line x1=\"94\" y1=\"168\" x2=\"146\" y2=\"168\" stroke=\"#1e40af\" stroke-width=\"2.2\"/> <line x1=\"94\" y1=\"174\" x2=\"146\" y2=\"174\" stroke=\"#1e40af\" stroke-width=\"2.2\"/> <line x1=\"94\" y1=\"170\" x2=\"72\" y2=\"150\" stroke=\"#dc2626\" stroke-width=\"2\"/> <line x1=\"146\" y1=\"172\" x2=\"168\" y2=\"192\" stroke=\"#dc2626\" stroke-width=\"2\"/> <line x1=\"94\" y1=\"172\" x2=\"74\" y2=\"188\" stroke=\"#64748b\" stroke-width=\"1.5\"/> <line x1=\"146\" y1=\"170\" x2=\"166\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.5\"/> <text x=\"58\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">CH₃</text> <text x=\"184\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">CH₃</text> <text x=\"64\" y=\"194\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">H</text> <text x=\"176\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">H</text> <rect x=\"238\" y=\"44\" width=\"226\" height=\"174\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#c4b5fd\" stroke-width=\"1.5\"/> <line x1=\"351\" y1=\"74\" x2=\"351\" y2=\"188\" stroke=\"#7c3aed\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/> <circle cx=\"296\" cy=\"130\" r=\"9\" fill=\"#7c3aed\"/> <text x=\"296\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">C*</text> <line x1=\"296\" y1=\"121\" x2=\"296\" y2=\"96\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"287\" y1=\"133\" x2=\"264\" y2=\"146\" stroke=\"#334155\" stroke-width=\"1.8\"/> <polygon points=\"302,136 322,158 314,162\" fill=\"#dc2626\"/> <line x1=\"291\" y1=\"138\" x2=\"278\" y2=\"164\" stroke=\"#059669\" stroke-width=\"2\" stroke-dasharray=\"3,2\"/> <text x=\"296\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">H</text> <text x=\"254\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">OH</text> <text x=\"328\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">CH₃</text> <text x=\"274\" y=\"178\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">Et</text> <circle cx=\"406\" cy=\"130\" r=\"9\" fill=\"#7c3aed\"/> <text x=\"406\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">C*</text> <line x1=\"406\" y1=\"121\" x2=\"406\" y2=\"96\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"415\" y1=\"133\" x2=\"438\" y2=\"146\" stroke=\"#334155\" stroke-width=\"1.8\"/> <polygon points=\"400,136 380,158 388,162\" fill=\"#dc2626\"/> <line x1=\"411\" y1=\"138\" x2=\"424\" y2=\"164\" stroke=\"#059669\" stroke-width=\"2\" stroke-dasharray=\"3,2\"/> <text x=\"406\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">H</text> <text x=\"448\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">OH</text> <text x=\"374\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">CH₃</text> <text x=\"428\" y=\"178\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">Et</text><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">順反幾何異構（2-丁烯）vs 鏡像掌性對映體（2-丁醇）</text> <text x=\"121\" y=\"62\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">順-2-丁烯（同側）</text> <text x=\"121\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">反-2-丁烯（對側）</text> <text x=\"351\" y=\"64\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">鏡面對映體（不可重疊）</text> <text x=\"351\" y=\"206\" text-anchor=\"middle\" font-size=\"11\" fill=\"#5b21b6\">掌性碳 C* 四基全異（左旋 / 右旋）</text></g></svg>"
                },
                {
                  heading: "不對稱烯類加成之馬氏規則（Markovnikov's Rule）",
                  content:
                    "不對稱烯類（如丙烯）與 HX 或 H₂O/H⁺ 進行親電加成時，質子 H⁺ 優先加到含氫較多的雙鍵碳上，以生成較穩定的多級碳陽離子中間體（穩定度：3° > 2° > 1°），使 X⁻ 或 OH⁻ 接在含氫較少的碳上成為主產物。",
                  formula: "CH₃-CH=CH₂ + HBr → CH₃-CHBr-CH₃（主產物，經由 2° 碳陽離子）",
                  isExtended: true,
                  svgCaption: "馬氏規則位能機制：丙烯加成優先經 2° 碳陽離子得主產物",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"馬氏規則碳陽離子中間體位能對比圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u4-d8-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"48\" y1=\"194\" x2=\"318\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"48\" y1=\"194\" x2=\"48\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"58\" y1=\"146\" x2=\"96\" y2=\"146\" stroke=\"#334155\" stroke-width=\"2.4\"/> <path d=\"M 96 146 Q 134 54 166 78 Q 198 62 238 158 L 298 158\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/> <path d=\"M 96 146 Q 134 86 166 112 Q 198 98 238 168 L 298 168\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.8\"/> <circle cx=\"166\" cy=\"78\" r=\"4\" fill=\"#dc2626\"/> <circle cx=\"166\" cy=\"112\" r=\"4.5\" fill=\"#059669\"/> <rect x=\"330\" y=\"50\" width=\"134\" height=\"148\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">馬氏規則：2° 碳陽離子活化能較低（主產物）</text> <text x=\"32\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">位能</text> <text x=\"184\" y=\"214\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">反應進程（丙烯 + HBr）</text> <text x=\"176\" y=\"68\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">1° 碳陽離子（不穩）</text> <text x=\"176\" y=\"130\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">2° 碳陽離子（較穩）</text> <text x=\"397\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">穩定度順序</text> <text x=\"397\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">3° &gt; 2° &gt; 1°</text> <text x=\"397\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">H⁺ 加在多氫碳</text> <text x=\"397\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">Br⁻ 接在少氫碳</text> <text x=\"397\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">主：2-溴丙烷</text> <text x=\"397\" y=\"184\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">副：1-溴丙烷</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "苯環親電取代之定位效應（鄰對位 vs 間位導向）",
                  content:
                    "課內僅學苯的單一取代反應；合成二取代苯時，既有取代基會決定下一個親電試劑進入的位置。推電子基（-NH₂, -OH, -OR, -R）為活化且『鄰、對位導向基』；拉電子基（-NO₂, -COOH, -CHO, -CN, -SO₃H）為去活化且『間位導向基』（鹵素例外：去活化但為鄰、對位導向）。因此合成順序會直接決定主產物異構體。",
                  formula: "甲苯 —(先氧化)→ 苯甲酸 —(再硝化)→ 間硝基苯甲酸（主產物）",
                  svgCaption: "[超綱延伸] 苯環定位效應：先氧化再硝化得間位、顛倒得鄰對位",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"苯環親電取代定位效應與合成順序對比圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u4-d9-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker><marker id=\"g3u4-d9-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"96\" width=\"84\" height=\"52\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <line x1=\"102\" y1=\"108\" x2=\"148\" y2=\"78\" stroke=\"#059669\" stroke-width=\"2.2\" marker-end=\"url(#g3u4-d9-g)\"/> <rect x=\"152\" y=\"50\" width=\"120\" height=\"54\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.6\"/> <line x1=\"272\" y1=\"77\" x2=\"314\" y2=\"77\" stroke=\"#059669\" stroke-width=\"2.2\" marker-end=\"url(#g3u4-d9-g)\"/> <rect x=\"318\" y=\"50\" width=\"144\" height=\"54\" rx=\"8\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"1.8\"/> <line x1=\"102\" y1=\"136\" x2=\"148\" y2=\"166\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#g3u4-d9-r)\"/> <rect x=\"152\" y=\"140\" width=\"120\" height=\"54\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.5\"/> <line x1=\"272\" y1=\"167\" x2=\"314\" y2=\"167\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#g3u4-d9-r)\"/> <rect x=\"318\" y=\"140\" width=\"144\" height=\"54\" rx=\"8\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"1.5\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">[超綱] 苯環定位效應：合成順序決定異構物位置</text> <text x=\"60\" y=\"118\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#92400e\">甲苯</text> <text x=\"60\" y=\"136\" text-anchor=\"middle\" font-size=\"11\" fill=\"#78350f\">−CH₃ 鄰對位</text> <text x=\"212\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">① 先氧化得苯甲酸</text> <text x=\"212\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">−COOH 為間位導向</text> <text x=\"390\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">② 再硝化（成功 ✓）</text> <text x=\"390\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">間硝基苯甲酸（1,3-）</text> <text x=\"212\" y=\"162\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">① 先硝化得鄰／對</text> <text x=\"212\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"#991b1b\">−CH₃ 導向 1,2 / 1,4</text> <text x=\"390\" y=\"162\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">② 再氧化（錯誤 ✕）</text> <text x=\"390\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" fill=\"#7f1d1d\">鄰／對硝基苯甲酸</text> <text x=\"240\" y=\"218\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">推電子基（−OH, −CH₃）→ 鄰對位；拉電子基（−COOH, −NO₂）→ 間位</text></g></svg>"
                },
                {
                  badge: "[超綱延伸]",
                  title: "SN1 與 SN2 親核取代反應機構對比",
                  content:
                    "盧卡斯試劑反應速率為何三級醇 > 二級醇 > 一級醇？主因三級醇走 SN1 單分子機構（先脫水形成穩定的三級碳陽離子，速率僅與受質有關）；而一級鹵烷或甲醇傾向走 SN2 雙分子協同機構（背面進攻、立體組態反轉，立體障礙越小越快）。",
                  formula: "SN1 速率 = k[RX]（3° > 2° >> 1°）；SN2 速率 = k[RX][Nu⁻]（甲基 > 1° > 2° >> 3°）"
                }
              ]
            }
          },
          confusions: [
            {
              title: "柳酸、阿斯匹靈（乙醯柳酸）與冬青油（柳酸甲酯）之官能基與檢驗比較",
              compareTable: {
                headers: ["化合物", "含酚羥基（-OH）", "含羧基（-COOH）", "遇 FeCl₃(aq)", "遇 NaHCO₃(aq)"],
                rows: [
                  ["柳酸（鄰羥基苯甲酸）", "有", "有", "呈紫色", "冒 CO₂ 氣泡"],
                  ["阿斯匹靈（乙醯柳酸）", "無（已酯化為 -OCOCH₃）", "有", "不顯紫色", "冒 CO₂ 氣泡"],
                  ["冬青油（柳酸甲酯）", "有", "無（已酯化為 -COOCH₃）", "呈紫色", "不反應"]
                ]
              },
              trapAlert:
                "極高頻陷阱：學生常搞混阿斯匹靈與冬青油誰會讓 FeCl₃ 變紫色！記法：『阿斯匹靈是止痛藥（酸 -COOH 留下來、酚 -OH 被蓋住），所以不變紫；冬青油是酸痛藥膏酯類（酸被酯化、酚留下來），所以會變紫！』"
            },
            {
              title: "羧酸、酚、醇與 Na / NaOH / NaHCO₃ 反應能力對照",
              compareTable: {
                headers: ["官能基類別", "與金屬 Na 反應", "與 NaOH(aq) 中和", "與 NaHCO₃(aq) 產 CO₂"],
                rows: [
                  ["羧酸（pKa ≈ 4～5）", "反應（產 H₂）", "反應（成鹽溶於水）", "反應（酸性強於 H₂CO₃）"],
                  ["酚類（pKa ≈ 10）", "反應（產 H₂）", "反應（成酚鈉溶於水）", "不反應（酸性弱於 H₂CO₃）"],
                  ["醇類（pKa ≈ 16）", "反應（產 H₂）", "不反應", "不反應"]
                ]
              },
              trapAlert:
                "分離提純必考：欲分離苯酚與苯甲酸的有機溶液，可先用 NaHCO₃(aq) 萃取——只有苯甲酸會成鹽進入水層，苯酚留在有機層，藉此達成精準分離。"
            }
          ],
          questions: [
            {
              id: "g3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "分科基礎",
              stem: "分子式為 C₄H₈ 的所有開鏈（非環狀）烯類異構物，若將順反幾何異構物分別計入，總共有幾種？",
              options: [
                { label: "A", text: "3 種" },
                { label: "B", text: "4 種" },
                { label: "C", text: "5 種" },
                { label: "D", text: "6 種" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：先列出 C₄H₈ 的所有開鏈烯類結構異構物：1-丁烯（CH₂=CHCH₂CH₃）、2-丁烯（CH₃CH=CHCH₃）、2-甲基丙烯（CH₂=C(CH₃)₂），共 3 種結構。",
                  "步驟 2：逐一檢查順反幾何異構（雙鍵兩端碳各自連接兩個不同基團）：1-丁烯與 2-甲基丙烯皆在 C1 接有兩個相同的 H，故無順反異構。",
                  "步驟 3：2-丁烯雙鍵兩端各接 1 個 -H 與 1 個 -CH₃，分為順-2-丁烯與反-2-丁烯兩種。",
                  "步驟 4：總計 1 + 2 + 1 = 4 種開鏈烯類異構物。"
                ],
                conceptBasis: "烯類具順反異構之必要條件為雙鍵兩個碳原子各自所接的兩個基團互不相同。",
                optionAnalysis: {
                  A: "錯誤原因：僅計入結構異構物，漏算 2-丁烯的順式與反式幾何異構。",
                  B: "正確原因：包含 1-丁烯、順-2-丁烯、反-2-丁烯與 2-甲基丙烯，共 4 種。",
                  C: "錯誤原因：誤將 1-丁烯或 2-甲基丙烯也當作具順反異構。",
                  D: "錯誤原因：6 種係誤將環丁烷與甲基環丙烷兩種『環烷類』納入開鏈烯類計算。"
                }
              }
            },
            {
              id: "g3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "關於分子式為 C₃H₆O₂ 的有機化合物及其異構物性質，下列敘述何者正確？",
              options: [
                { label: "A", text: "丙酸（CH₃CH₂COOH）與乙酸甲酯（CH₃COOCH₃）分子式皆為 C₃H₆O₂，互為官能基異構物" },
                { label: "B", text: "乙酸甲酯的沸點高於丙酸，因為酯基的分子間極性引力強於氫鍵" },
                { label: "C", text: "分子式 C₃H₆O₂ 僅能寫出 1 種酯類異構物" },
                { label: "D", text: "丙酸與乙酸甲酯皆可與 NaHCO₃(aq) 反應釋出 CO₂ 氣體" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：計算 C₃H₆O₂ 之不飽和度 IHD = (2×3 + 2 - 6) / 2 = 1，可對應飽和一元羧酸與酯類。",
                  "步驟 2：羧酸有丙酸（CH₃CH₂COOH）1 種；酯類有甲酸乙酯（HCOOCH₂CH₃）與乙酸甲酯（CH₃COOCH₃）2 種，羧酸與酯互為官能基異構物。",
                  "步驟 3：丙酸分子間可形成強氫鍵（沸點 141°C），遠高於無分子間氫鍵的乙酸甲酯（沸點 57°C）。"
                ],
                conceptBasis: "飽和一元羧酸與飽和一元酯通式皆為 CₙH₂ₙO₂，互為官能基異構物，但羧酸具分子間氫鍵與酸性。",
                optionAnalysis: {
                  A: "正確原因：兩者分子式同為 C₃H₆O₂ 而官能基分別為羧基與酯基，互為官能基異構物。",
                  B: "錯誤原因：丙酸分子間具強氫鍵（且易形成雙聚體），沸點遠高於乙酸甲酯。",
                  C: "錯誤原因：酯類共有甲酸乙酯與乙酸甲酯 2 種異構物。",
                  D: "錯誤原因：僅羧酸（丙酸）能與 NaHCO₃ 反應產生 CO₂，酯類為中性物質不與 NaHCO₃ 反應。"
                }
              }
            },
            {
              id: "g3-2-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "實驗基礎",
              stem: "某無色液體有機物的分子式為 C₃H₆O，在微熱條件下能還原多侖試劑（銀氨錯離子 [Ag(NH₃)₂]⁺）於試管內壁生成光亮銀鏡。此有機物應為下列何者？",
              options: [
                { label: "A", text: "丙酮（CH₃COCH₃）" },
                { label: "B", text: "1-丙醇（CH₃CH₂CH₂OH）" },
                { label: "C", text: "甲乙醚（CH₃OCH₂CH₃）" },
                { label: "D", text: "丙醛（CH₃CH₂CHO）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：先核對分子式 C₃H₆O（IHD = 1），排除分子式為 C₃H₈O 的 1-丙醇與甲乙醚。",
                  "步驟 2：在丙醛與丙酮中，僅含醛基（-CHO）的丙醛易被弱氧化劑多侖試劑氧化為丙酸根，同時將 Ag⁺ 還原為金屬銀（銀鏡反應）。"
                ],
                conceptBasis: "多侖試劑為溫和氧化劑，專門用於區分醛類（陽性，銀鏡）與酮類（陰性）。",
                optionAnalysis: {
                  A: "錯誤原因：丙酮為酮類，羰基碳上無氫原子，無法被多侖試劑氧化。",
                  B: "錯誤原因：1-丙醇分子式為 C₃H₈O，且醇類不與多侖試劑產生銀鏡。",
                  C: "錯誤原因：甲乙醚分子式為 C₃H₈O，且醚類化學性質安定無銀鏡反應。",
                  D: "正確原因：丙醛分子式為 C₃H₆O 且含醛基 -CHO，可發生銀鏡反應。"
                }
              }
            },
            {
              id: "g3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "有甲、乙、丙三種分子式皆為 C₄H₁₀O 的醇類異構物，進行兩項實驗得結果如下：①加入盧卡斯試劑（濃 HCl + 無水 ZnCl₂）：甲立即混濁分層；乙約 5 分鐘後混濁；丙室溫下幾乎無反應。②加入酸化 K₂Cr₂O₇(aq) 共熱：甲無明顯變色；乙與丙皆使溶液由橘紅色轉為綠色，且乙氧化後之有機產物無法發生銀鏡反應。試判斷甲、乙、丙依序為何？",
              options: [
                { label: "A", text: "甲＝2-甲基-2-丙醇、乙＝2-丁醇、丙＝1-丁醇" },
                { label: "B", text: "甲＝1-丁醇、乙＝2-丁醇、丙＝2-甲基-2-丙醇" },
                { label: "C", text: "甲＝2-甲基-2-丙醇、乙＝1-丁醇、丙＝2-丁醇" },
                { label: "D", text: "甲＝2-丁醇、乙＝2-甲基-2-丙醇、丙＝1-丁醇" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：盧卡斯試劑反應速率為 3° 醇（立即）> 2° 醇（數分鐘）> 1° 醇（室溫幾乎不反應），故甲為三級醇、乙為二級醇、丙為一級醇。",
                  "步驟 2：核對 K₂Cr₂O₇ 氧化結果：三級醇（甲）無法氧化不變色；二級醇（乙，2-丁醇）氧化生成丁酮（無銀鏡反應）；一級醇（丙，1-丁醇）氧化生成丁醛與丁酸。",
                  "步驟 3：C₄H₁₀O 的唯一三級醇為 2-甲基-2-丙醇，唯一二級醇為 2-丁醇，一級醇可為 1-丁醇（或 2-甲基-1-丙醇）。"
                ],
                conceptBasis: "盧卡斯試劑速率：3° > 2° > 1°；重鉻酸鉀氧化：1° 醇→醛/酸、2° 醇→酮、3° 醇不反應。",
                optionAnalysis: {
                  A: "正確原因：2-甲基-2-丙醇（3°）、2-丁醇（2°）、1-丁醇（1°）完全符合兩項實驗結果。",
                  B: "錯誤原因：將盧卡斯試劑的反應速率順序完全顛倒。",
                  C: "錯誤原因：乙與丙的二級醇、一級醇判定互換。",
                  D: "錯誤原因：2-甲基-2-丙醇為三級醇無法被重鉻酸鉀氧化，不可能是乙。"
                }
              }
            },
            {
              id: "g3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科高頻",
              stem: "下列哪一種化合物在室溫或微熱下，既能與「碘液＋氫氧化鈉水溶液（I₂ / NaOH）」反應生成黃色碘仿（CHI₃）沉澱，又「不會」與多侖試劑發生銀鏡反應？",
              options: [
                { label: "A", text: "乙醛（CH₃CHO）" },
                { label: "B", text: "3-戊酮（CH₃CH₂COCH₂CH₃）" },
                { label: "C", text: "丙酮（CH₃COCH₃）" },
                { label: "D", text: "甲酸（HCOOH）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：檢查碘仿反應陽性條件（需具 CH₃CO- 或 CH₃CH(OH)- 結構）：乙醛與丙酮皆符合，3-戊酮與甲酸不符合。",
                  "步驟 2：檢查多侖試劑（銀鏡反應）陰性條件：乙醛為醛類會呈陽性；甲酸因含類醛基 H-C(=O)-OH 亦會呈陽性；丙酮為酮類呈陰性。",
                  "步驟 3：同時滿足碘仿陽性與多侖陰性者唯獨丙酮。"
                ],
                conceptBasis: "碘仿反應專一偵測 CH₃CO- 或 CH₃CH(OH)- 結構；多侖試劑可與醛類及甲酸／甲酸酯反應。",
                optionAnalysis: {
                  A: "錯誤原因：乙醛雖可發生碘仿反應，但它也會與多侖試劑產生銀鏡，不符題意。",
                  B: "錯誤原因：3-戊酮兩側皆為乙基，不具 CH₃CO- 結構，無法進行碘仿反應。",
                  C: "正確原因：丙酮具 CH₃CO- 結構（碘仿陽性）且屬於酮類（多侖陰性）。",
                  D: "錯誤原因：甲酸無 CH₃CO-（碘仿陰性），且因其結構含類醛基反而能發生銀鏡反應（多侖陽性）。"
                }
              }
            },
            {
              id: "g3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗素養",
              stem: "實驗室以柳酸（鄰羥基苯甲酸）與乙酸酐在微量濃硫酸催化下合成阿斯匹靈（乙醯柳酸），並以氯化鐵水溶液（FeCl₃(aq)）檢驗產物純度。下列敘述何者正確？",
              options: [
                { label: "A", text: "反應中是柳酸的羧基（-COOH）與乙酸酐酯化，酚羥基保留未動" },
                { label: "B", text: "若產物加入 FeCl₃(aq) 後呈現明顯紫色，表示仍有未反應完全的柳酸殘留" },
                { label: "C", text: "純阿斯匹靈不含羧基，因此無法與 NaHCO₃(aq) 反應冒泡" },
                { label: "D", text: "以柳酸與甲醇合成的冬青油（柳酸甲酯）不含酚羥基，遇 FeCl₃(aq) 不顯紫色" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：柳酸同時具備酚羥基（-OH）與羧基（-COOH）；與乙酸酐反應時，是酚羥基進行乙醯化生成酯鍵（-OCOCH₃），而羧基保留。",
                  "步驟 2：FeCl₃(aq) 遇酚類（-OH 直接接於苯環）會錯合顯紫色；純阿斯匹靈已無酚羥基，故不顯紫色。若顯紫色即代表仍有柳酸雜質殘留。",
                  "步驟 3：冬青油（柳酸甲酯）則是羧基與甲醇酯化，保留酚羥基，故遇 FeCl₃(aq) 仍呈紫色。"
                ],
                conceptBasis: "阿斯匹靈保留 -COOH、酯化酚 -OH；冬青油保留酚 -OH、酯化 -COOH；FeCl₃ 專門檢驗酚羥基。",
                optionAnalysis: {
                  A: "錯誤原因：與乙酸酐反應的是酚羥基（-OH），羧基保留在阿斯匹靈分子上。",
                  B: "正確原因：純阿斯匹靈不含酚羥基不與 FeCl₃ 顯色，出現紫色表示有未反應的柳酸殘留。",
                  C: "錯誤原因：阿斯匹靈保留羧基（-COOH），可與 NaHCO₃ 反應生成 CO₂ 氣泡與水溶性鈉鹽。",
                  D: "錯誤原因：冬青油保留酚羥基，遇 FeCl₃(aq) 會呈現紫色。"
                }
              }
            },
            {
              id: "g3-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科高階",
              stem: "下列四種有機化合物中，何者分子內具有掌性碳原子（不對稱碳原子），因而具有光學異構物（對映異構物）？",
              options: [
                { label: "A", text: "2-丙醇（CH₃CH(OH)CH₃）" },
                { label: "B", text: "3-戊醇（CH₃CH₂CH(OH)CH₂CH₃）" },
                { label: "C", text: "2-丁醇（CH₃CH(OH)CH₂CH₃）" },
                { label: "D", text: "2-甲基丙酸（(CH₃)₂CHCOOH）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：檢查各分子中 sp³ 碳原子所接的四個原子或基團是否完全互異。",
                  "步驟 2：2-丁醇的 C2 碳原子分別連接 -H、-OH、-CH₃ 與 -CH₂CH₃ 四個完全不同的基團，為掌性碳原子，具有一對互為鏡像的對映異構物。",
                  "步驟 3：其餘三個分子中心碳皆接有兩個相同烷基（兩個甲基或兩個乙基），具對稱面，非掌性分子。"
                ],
                conceptBasis: "掌性碳（Chiral center）須為四面體 sp³ 碳且所接四個基團彼此皆不相同。",
                optionAnalysis: {
                  A: "錯誤原因：2-丙醇的 C2 接有兩個相同的甲基（-CH₃），不具掌性。",
                  B: "錯誤原因：3-戊醇的 C3 接有兩個相同的乙基（-CH₂CH₃），不具掌性。",
                  C: "正確原因：2-丁醇的 C2 連接 -H、-OH、-CH₃、-CH₂CH₃ 四個互異基團，具光學異構物。",
                  D: "錯誤原因：2-甲基丙酸的 C2 接有兩個相同的甲基（-CH₃），不具掌性。"
                }
              }
            },
            {
              id: "g3-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 在苯環親電取代反應中，推電子基（如 -CH₃）為鄰、對位導向基，拉電子基（如 -COOH）為間位導向基。若欲以甲苯為原料，經由「濃 HNO₃ / 濃 H₂SO₄ 硝化」與「熱酸性 KMnO₄ 氧化（將 -CH₃ 氧化為 -COOH）」兩步驟合成『間硝基苯甲酸』作為主產物，應採用何種合成順序？",
              options: [
                { label: "A", text: "先進行硝化反應，再以酸性 KMnO₄ 氧化，因 -CH₃ 會導引硝基進入間位" },
                { label: "B", text: "兩種順序所得主產物相同，取代先後不影響苯環上的相對位置" },
                { label: "C", text: "甲苯無法直接被酸性 KMnO₄ 氧化，必須先硝化破壞芳香性才能氧化" },
                { label: "D", text: "先以酸性 KMnO₄ 將甲苯氧化為苯甲酸，再進行硝化反應，利用 -COOH 的間位導向效應" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：分析目標產物『間硝基苯甲酸』，其 -COOH 與 -NO₂ 位於苯環的 1,3-（間）位。",
                  "步驟 2：若先氧化甲苯 → 得苯甲酸（-COOH 為間位導向基）→ 再硝化，硝基主要進入 -COOH 的間位，順利得間硝基苯甲酸。",
                  "步驟 3：若先硝化甲苯 → 因 -CH₃ 為鄰、對位導向基，主產物為鄰硝基甲苯與對硝基甲苯 → 氧化後得鄰／對硝基苯甲酸，而非間位產物。"
                ],
                conceptBasis: "[超綱延伸] 多步芳香族合成須依取代基的定位效應規劃反應順序，以控制鄰、間、對位區域選擇性。",
                optionAnalysis: {
                  A: "錯誤原因：-CH₃ 為鄰、對位導向基，先硝化會主要產生鄰／對位異構物而非間位。",
                  B: "錯誤原因：苯環既有取代基強烈左右後續取代位置，順序顛倒會得到完全不同的異構物。",
                  C: "錯誤原因：含苯甲位氫之烷基苯（如甲苯）可直接被熱酸性 KMnO₄ 氧化為苯甲酸，且苯環芳香性並未被破壞。",
                  D: "正確原因：先將 -CH₃ 氧化為間位導向基 -COOH，再硝化即可高選擇性得到間硝基苯甲酸。"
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
          bookLabel: "選修化學 IV～V",
          code: "三下 Ch2",
          title: "生物巨分子、聚合物與非金屬／過渡元素",
          subtitle: "醣類、蛋白質、核酸、加成與縮合聚合物、非金屬與過渡金屬錯合物",
          examTags: ["分科核心", "選修化學 IV～V", "生物化學與無機"],
          summary:
            "掌握四大生物分子結構與檢驗、合成聚合物分類與性質，並統整常見非金屬（鹵素、硫、氮）化學反應與過渡金屬錯合物之配位結構。",
          lessons: {
            basic: {
              focus: "認識醣類、胺基酸與蛋白質、核酸的基本單體與鍵結，以及加成與縮合聚合物區分",
              keyPoints: [
                {
                  heading: "醣類分類與還原糖判別",
                  content:
                    "單醣（C₆H₁₂O₆：葡萄糖為醛糖、果糖為酮糖、半乳糖）皆為還原糖；雙醣（C₁₂H₂₂O₁₁）中麥芽糖與乳糖為還原糖，唯獨蔗糖因葡萄糖 C1 與果糖 C2 縮合鎖住異頭碳而為『非還原糖』。多醣中澱粉（α-1,4 鍵）可被人體消化，纖維素（β-1,4 鍵）則無法被人體酵素水解。",
                  formula: "雙醣縮合：2 C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O；澱粉／纖維素：(C₆H₁₀O₅)ₙ",
                  svgCaption: "澱粉 α-1,4 與纖維素 β-1,4 結構及非還原糖判別",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"澱粉與纖維素糖苷鍵及還原糖對比圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"46\" width=\"214\" height=\"92\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <rect x=\"248\" y=\"46\" width=\"214\" height=\"92\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/> <polygon points=\"44,90 56,82 68,90 68,104 56,112 44,104\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.5\"/> <path d=\"M 68 104 Q 78 118 88 104\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/> <polygon points=\"88,90 100,82 112,90 112,104 100,112 88,104\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.5\"/> <path d=\"M 112 104 Q 122 118 132 104\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/> <polygon points=\"132,90 144,82 156,90 156,104 144,112 132,104\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.5\"/> <polygon points=\"274,90 286,82 298,90 298,104 286,112 274,104\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"1.5\"/> <line x1=\"298\" y1=\"92\" x2=\"318\" y2=\"104\" stroke=\"#059669\" stroke-width=\"2\"/> <polygon points=\"318,90 330,82 342,90 342,104 330,112 318,104\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"1.5\"/> <line x1=\"342\" y1=\"104\" x2=\"362\" y2=\"92\" stroke=\"#059669\" stroke-width=\"2\"/> <polygon points=\"362,90 374,82 386,90 386,104 374,112 362,104\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"1.5\"/> <rect x=\"18\" y=\"150\" width=\"444\" height=\"72\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">醣類糖苷鍵構形與還原糖判別</text> <text x=\"125\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">澱粉（α-1,4 鍵）</text> <text x=\"194\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#059669\">人體可消化</text> <text x=\"125\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">單體同向排列呈螺旋</text> <text x=\"355\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">纖維素（β-1,4 鍵）</text> <text x=\"424\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">無法消化</text> <text x=\"355\" y=\"130\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">單體翻轉成強韌直鏈</text> <text x=\"240\" y=\"172\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#92400e\">還原糖判別（能還原斐林／多侖試劑）</text> <text x=\"240\" y=\"193\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\" font-weight=\"600\">還原糖 ✓：所有單醣（葡萄糖、果糖）＋ 麥芽糖、乳糖</text> <text x=\"240\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\" font-weight=\"700\">非還原糖 ✕：蔗糖（C1 與 C2 異頭碳雙雙鎖死，無法開環）</text></g></svg>"
                },
                {
                  heading: "α-胺基酸兩性離子、胜肽鍵與蛋白質變性",
                  content:
                    "α-胺基酸在水溶液與固態以兩性離子（⁺H₃N-CHR-COO⁻）存在，熔點高且易溶於水。n 個胺基酸縮合成直鏈多肽形成 (n-1) 個胜肽鍵（-CONH-）並脫去 (n-1) 分子水。高溫、強酸鹼或重金屬引起的蛋白質『變性』係破壞二、三、四級立體結構，未打斷一級胜肽鍵。",
                  formula: "雙縮脲試劑（CuSO₄ + NaOH）檢驗多肽／蛋白質（≥ 2 個胜肽鍵）呈紫色",
                  svgCaption: "α-胺基酸兩性離子與脫水縮合形成胜肽鍵（-CONH-）機制",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"胺基酸兩性離子與胜肽鍵脫水縮合示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u5-d2-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"24\" y=\"42\" width=\"432\" height=\"46\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <rect x=\"20\" y=\"106\" width=\"114\" height=\"58\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/> <rect x=\"138\" y=\"114\" width=\"60\" height=\"42\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/> <rect x=\"202\" y=\"106\" width=\"84\" height=\"58\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.4\"/> <line x1=\"292\" y1=\"135\" x2=\"322\" y2=\"135\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#g3u5-d2-arr)\"/> <rect x=\"328\" y=\"106\" width=\"134\" height=\"58\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.8\"/> <rect x=\"364\" y=\"116\" width=\"62\" height=\"24\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/> <rect x=\"24\" y=\"182\" width=\"432\" height=\"40\" rx=\"8\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.3\"/><g class=\"svg-anno\"><text x=\"240\" y=\"24\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">α-胺基酸兩性離子與胜肽鍵縮合機制</text> <text x=\"240\" y=\"61\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">兩性離子內鹽：⁺H₃N − CH(R) − COO⁻</text> <text x=\"240\" y=\"80\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">分子內質子轉移 ⇒ 具類離子晶體高熔點、易溶於水</text> <text x=\"77\" y=\"131\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">H₂N−CH(R₁)−CO</text> <text x=\"77\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">胺基酸 1</text> <text x=\"168\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">−OH + H−</text> <text x=\"168\" y=\"149\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">脫去 H₂O</text> <text x=\"244\" y=\"131\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">NH−CH(R₂)…</text> <text x=\"244\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">胺基酸 2</text> <text x=\"395\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">−CONH−</text> <text x=\"395\" y=\"154\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">形成胜肽鍵 + H₂O</text> <text x=\"240\" y=\"199\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#5b21b6\">n 個胺基酸縮合成直鏈多肽：形成 (n−1) 個胜肽鍵、脫去 (n−1) H₂O</text> <text x=\"240\" y=\"216\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">蛋白質變性僅破壞二～四級立體構形，不斷裂一級胜肽鍵</text></g></svg>"
                },
                {
                  heading: "加成聚合物 vs 縮合聚合物",
                  content:
                    "加成聚合由含 C=C 雙鍵單體開鍵相連，無小分子脫去（如 PE、PP、PVC、PS、壓克力 PMMA、鐵氟龍 PTFE）。縮合聚合由具雙官能基單體反應並脫去 H₂O 等小分子，如耐綸-6,6（聚醯胺）、PET 寶特瓶（聚酯）、酚醛樹脂電木（網狀熱固性）。",
                  formula: "PET：對苯二甲酸 + 乙二醇 → 聚對苯二甲酸乙二酯 + H₂O",
                  svgCaption: "加成聚合（PE 無副產物）vs 縮合聚合（耐綸/PET 脫水）對比",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"加成聚合與縮合聚合反應結構對比圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u5-d3-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker><marker id=\"g3u5-d3-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"42\" width=\"444\" height=\"82\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.6\"/> <rect x=\"30\" y=\"68\" width=\"112\" height=\"36\" rx=\"6\" fill=\"#ffffff\" stroke=\"#60a5fa\" stroke-width=\"1.4\"/> <line x1=\"146\" y1=\"86\" x2=\"184\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#g3u5-d3-b)\"/> <rect x=\"188\" y=\"68\" width=\"152\" height=\"36\" rx=\"6\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.5\"/> <rect x=\"350\" y=\"68\" width=\"102\" height=\"36\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.3\"/> <rect x=\"18\" y=\"134\" width=\"444\" height=\"90\" rx=\"10\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <rect x=\"30\" y=\"162\" width=\"136\" height=\"44\" rx=\"6\" fill=\"#ffffff\" stroke=\"#fbbf24\" stroke-width=\"1.4\"/> <line x1=\"170\" y1=\"184\" x2=\"202\" y2=\"184\" stroke=\"#059669\" stroke-width=\"2.2\" marker-end=\"url(#g3u5-d3-g)\"/> <rect x=\"206\" y=\"162\" width=\"146\" height=\"44\" rx=\"6\" fill=\"#fde68a\" stroke=\"#d97706\" stroke-width=\"1.5\"/> <rect x=\"360\" y=\"162\" width=\"92\" height=\"44\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#ef4444\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"25\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">加成聚合（PE）vs 縮合聚合（耐綸-6,6 / PET）</text> <text x=\"148\" y=\"59\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">① 加成聚合（C=C 雙鍵開鍵相連）</text> <text x=\"86\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">n CH₂=CH₂</text> <text x=\"264\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">−[CH₂−CH₂]ₙ− (PE)</text> <text x=\"401\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">無副產物！</text> <text x=\"240\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">例：PE、PP、PVC、PS、鐵氟龍（原子經濟 100%）</text> <text x=\"164\" y=\"153\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">② 縮合聚合（雙官能基單體脫小分子）</text> <text x=\"98\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">己二胺 + 己二酸</text> <text x=\"98\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">或 對苯二甲酸+乙二醇</text> <text x=\"279\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">耐綸-6,6 (−CONH−)</text> <text x=\"279\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#92400e\">PET (−COO−)</text> <text x=\"406\" y=\"180\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">+ (2n−1)</text> <text x=\"406\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">H₂O 脫去</text> <text x=\"240\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" fill=\"#78350f\">提醒：耐綸-6,6 與 PET 雖為縮合聚合，但皆屬線狀「熱塑性」可重熔！</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『蔗糖非還原、果糖鹼中會還原；線狀熱塑可重熔、網狀熱固加熱硬。』"
            },
            standard: {
              focus: "掌握核酸鹼基互補配對、非金屬氧化還原反應，以及過渡金屬錯合物結構與異構",
              keyPoints: [
                {
                  heading: "核酸（DNA 與 RNA）結構與 Chargaff 定律",
                  content:
                    "核苷酸由磷酸基、五碳糖（DNA 為去氧核糖、RNA 為核糖）與含氮鹼基組成，單體間以『磷酸二酯鍵』相連。雙股 DNA 遵循鹼基互補配對：A=T（2 個氫鍵）、G≡C（3 個氫鍵），故必有 A = T、G = C 且 (A+G) = (T+C) = 50%。",
                  formula: "雙股 DNA：A = T、G = C；A + G = T + C = 50%（RNA 以 U 取代 T）",
                  svgCaption: "雙股 DNA 鹼基互補配對（A=T 雙氫鍵、G≡C 三氫鍵）",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"雙股DNA鹼基互補配對與氫鍵示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"54\" width=\"32\" height=\"146\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/> <rect x=\"260\" y=\"54\" width=\"32\" height=\"146\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/> <rect x=\"70\" y=\"72\" width=\"54\" height=\"28\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.5\"/> <rect x=\"206\" y=\"72\" width=\"54\" height=\"28\" rx=\"6\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"1.5\"/> <line x1=\"128\" y1=\"81\" x2=\"202\" y2=\"81\" stroke=\"#059669\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/> <line x1=\"128\" y1=\"91\" x2=\"202\" y2=\"91\" stroke=\"#059669\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/> <text x=\"97\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#92400e\">A</text> <text x=\"233\" y=\"90\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">T</text> <rect x=\"70\" y=\"138\" width=\"54\" height=\"28\" rx=\"6\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"1.5\"/> <rect x=\"206\" y=\"138\" width=\"54\" height=\"28\" rx=\"6\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.5\"/> <line x1=\"128\" y1=\"144\" x2=\"202\" y2=\"144\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/> <line x1=\"128\" y1=\"152\" x2=\"202\" y2=\"152\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/> <line x1=\"128\" y1=\"160\" x2=\"202\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/> <text x=\"97\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#065f46\">G</text> <text x=\"233\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#5b21b6\">C</text> <rect x=\"312\" y=\"54\" width=\"150\" height=\"146\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">雙股 DNA 互補配對與 Chargaff 定律</text> <text x=\"54\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">5'→3'</text> <text x=\"276\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">3'←5'</text> <text x=\"165\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">2 個氫鍵</text> <text x=\"165\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">3 個氫鍵</text> <text x=\"165\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">單股骨架：磷酸二酯鍵</text> <text x=\"387\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">Chargaff 定律</text> <text x=\"387\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">A = T ， G = C</text> <text x=\"387\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">A + G = T + C = 50%</text> <text x=\"387\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">DNA：去氧核糖 + T</text> <text x=\"387\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#7c3aed\">RNA：核糖 + U</text> <text x=\"387\" y=\"190\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">G≡C 比例越高越耐高溫</text> <text x=\"240\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">例：若雙股 DNA 中 A = 28%，則 T = 28%、G = C = 22%</text></g></svg>"
                },
                {
                  heading: "過渡金屬錯合物之氧化數、配位數與幾何異構",
                  content:
                    "過渡金屬離子（路易斯酸）接受配位基（路易斯鹼，如 NH₃、H₂O、Cl⁻、CN⁻、雙牙配位基 en）的孤對電子形成配位共價鍵。常見配位數與幾何：CN = 2 直線形（[Ag(NH₃)₂]⁺）、CN = 4 四面體或平面四方形（[Pt(NH₃)₂Cl₂] 順鉑具順反異構）、CN = 6 八面體（[Co(NH₃)₄Cl₂]⁺ 具順反異構）。內界配位基不隨溶解解離，外界抗衡離子則會解離。",
                  formula: "[Co(NH₃)₄Cl₂]Cl(s) —(H₂O)→ [Co(NH₃)₄Cl₂]⁺(aq) + Cl⁻(aq)（僅 1 mol 游離 Cl⁻）",
                  svgCaption: "八面體錯合物 [Co(NH₃)₄Cl₂]⁺ 順反幾何異構與內外界解離",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"過渡金屬八面體錯合物順反幾何異構圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"44\" width=\"206\" height=\"148\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <polygon points=\"115,98 165,118 115,138 65,118\" fill=\"#dbeafe\" opacity=\"0.55\" stroke=\"#93c5fd\" stroke-width=\"1.2\"/> <line x1=\"115\" y1=\"118\" x2=\"115\" y2=\"76\" stroke=\"#dc2626\" stroke-width=\"2.2\"/> <line x1=\"115\" y1=\"118\" x2=\"165\" y2=\"118\" stroke=\"#dc2626\" stroke-width=\"2.2\"/> <line x1=\"115\" y1=\"118\" x2=\"115\" y2=\"160\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"115\" y1=\"118\" x2=\"65\" y2=\"118\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"115\" y1=\"118\" x2=\"142\" y2=\"104\" stroke=\"#334155\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/> <line x1=\"115\" y1=\"118\" x2=\"88\" y2=\"132\" stroke=\"#334155\" stroke-width=\"2\"/> <path d=\"M 115 98 A 20 20 0 0 1 135 118\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/> <circle cx=\"115\" cy=\"118\" r=\"13\" fill=\"#2563eb\"/><text x=\"115\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">Co³⁺</text> <circle cx=\"115\" cy=\"74\" r=\"10\" fill=\"#dc2626\"/><text x=\"115\" y=\"78\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">Cl</text> <circle cx=\"168\" cy=\"118\" r=\"10\" fill=\"#dc2626\"/><text x=\"168\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">Cl</text> <text x=\"50\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">NH₃</text> <text x=\"115\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">NH₃</text> <text x=\"156\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">NH₃</text> <text x=\"72\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">NH₃</text> <rect x=\"256\" y=\"44\" width=\"206\" height=\"148\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/> <polygon points=\"358,98 408,118 358,138 308,118\" fill=\"#d1fae5\" opacity=\"0.55\" stroke=\"#6ee7b7\" stroke-width=\"1.2\"/> <line x1=\"358\" y1=\"118\" x2=\"358\" y2=\"76\" stroke=\"#dc2626\" stroke-width=\"2.2\"/> <line x1=\"358\" y1=\"118\" x2=\"358\" y2=\"160\" stroke=\"#dc2626\" stroke-width=\"2.2\"/> <line x1=\"358\" y1=\"118\" x2=\"408\" y2=\"118\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"358\" y1=\"118\" x2=\"308\" y2=\"118\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"358\" y1=\"118\" x2=\"385\" y2=\"104\" stroke=\"#334155\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/> <line x1=\"358\" y1=\"118\" x2=\"331\" y2=\"132\" stroke=\"#334155\" stroke-width=\"2\"/> <circle cx=\"358\" cy=\"118\" r=\"13\" fill=\"#059669\"/><text x=\"358\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">Co³⁺</text> <circle cx=\"358\" cy=\"74\" r=\"10\" fill=\"#dc2626\"/><text x=\"358\" y=\"78\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">Cl</text> <circle cx=\"358\" cy=\"162\" r=\"10\" fill=\"#dc2626\"/><text x=\"358\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">Cl</text> <text x=\"292\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">NH₃</text> <text x=\"424\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">NH₃</text> <text x=\"402\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">NH₃</text> <text x=\"314\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">NH₃</text> <rect x=\"20\" y=\"200\" width=\"440\" height=\"26\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.3\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">八面體錯合物 [Co(NH₃)₄Cl₂]⁺ 順反幾何異構（CN=6）</text> <text x=\"58\" y=\"62\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">順式（90°）</text> <text x=\"298\" y=\"62\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">反式（180°）</text> <text x=\"240\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#92400e\">內外界：[Co(NH₃)₄Cl₂]Cl 溶於水僅解離 1 mol 外界 Cl⁻（產 1 mol AgCl）</text></g></svg>"
                },
                {
                  heading: "重要非金屬元素（N、S、Cl）與過渡金屬氧化態特徵",
                  content:
                    "①濃硝酸與 Cu 產紅棕色 NO₂，稀硝酸與 Cu 產無色 NO；②Cl₂ 通冷稀 NaOH 發生歧化產 Cl⁻ 與 ClO⁻（漂白水）；③SO₂（還原漂白）與 Cl₂（氧化漂白）等莫耳混入水中互起氧化還原成 H₂SO₄ + 2 HCl，反而失去漂白力；④2 CrO₄²⁻(黃) + 2 H⁺ ⇌ Cr₂O₇²⁻(橘紅) + H₂O 非氧化還原（Cr 皆為 +6）。",
                  formula: "SO₂ + Cl₂ + 2 H₂O → H₂SO₄ + 2 HCl；Cu + 4 HNO₃(濃) → Cu(NO₃)₂ + 2 NO₂↑ + 2 H₂O",
                  svgCaption: "CrO₄²⁻/Cr₂O₇²⁻ 酸鹼平衡與銅遇濃／稀硝酸氣體產物對照",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"鉻酸根重鉻酸根酸鹼平衡與銅和濃稀硝酸反應圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u5-d6-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker><marker id=\"g3u5-d6-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"44\" width=\"444\" height=\"76\" rx=\"10\" fill=\"#fffbeb\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/> <rect x=\"34\" y=\"64\" width=\"124\" height=\"38\" rx=\"8\" fill=\"#fef08a\" stroke=\"#ca8a04\" stroke-width=\"1.6\"/> <rect x=\"322\" y=\"64\" width=\"124\" height=\"38\" rx=\"8\" fill=\"#fdba74\" stroke=\"#ea580c\" stroke-width=\"1.6\"/> <line x1=\"166\" y1=\"76\" x2=\"314\" y2=\"76\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#g3u5-d6-r)\"/> <line x1=\"314\" y1=\"92\" x2=\"166\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#g3u5-d6-b)\"/> <rect x=\"18\" y=\"132\" width=\"214\" height=\"86\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.5\"/> <rect x=\"248\" y=\"132\" width=\"214\" height=\"86\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">鉻酸根平衡（Cr 皆 +6）與銅／硝酸濃度效應</text> <text x=\"96\" y=\"87\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#854d0e\">2 CrO₄²⁻（黃）</text> <text x=\"384\" y=\"87\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#9a3412\">Cr₂O₇²⁻（橘紅）</text> <text x=\"240\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">+ 2 H⁺（加酸右移）</text> <text x=\"240\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">+ 2 OH⁻（加鹼左移）</text> <text x=\"125\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">Cu + 濃 HNO₃</text> <text x=\"125\" y=\"178\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#9a3412\">產紅棕色 NO₂↑</text> <text x=\"125\" y=\"200\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">N：+5 → +4（得 1e⁻）</text> <text x=\"355\" y=\"156\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">Cu + 稀 HNO₃</text> <text x=\"355\" y=\"178\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">產無色 NO↑（遇空氣變棕）</text> <text x=\"355\" y=\"200\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">N：+5 → +2（得 3e⁻）</text></g></svg>"
                }
              ],
              examTrend:
                "近年分科測驗跨章節整合度極高：常把『錯合物外界離子沉澱計量（AgCl）』結合幾何異構、將『順鉑抗癌機制』連結 DNA 鹼基配對，並考驗非金屬漂白與酸雨化學。"
            },
            advanced: {
              focus: "從螯合效應與晶體場理論深化理解過渡金屬錯合物的穩定度、磁性與顏色起源",
              keyPoints: [
                {
                  heading: "螯合效應（Chelate Effect）與 EDTA 應用",
                  content:
                    "多牙配位基（如乙二胺 en 雙牙、EDTA⁴⁻ 六牙）取代單牙配位基（如 H₂O、NH₃）形成環狀錯合物（螯合物）時，反應後溶液中自由分子總數大幅增加（系統亂度 ΔS° 顯著為正），因此螯合物通常具極高的熱力學穩定度（如 EDTA 滴定水硬度 Ca²⁺/Mg²⁺）。",
                  formula: "[M(H₂O)₆]²⁺ + EDTA⁴⁻ ⇌ [M(EDTA)]²⁻ + 6 H₂O（分子數由 2 增為 7，熵增驅動）",
                  isExtended: true,
                  svgCaption: "螯合效應：EDTA⁴⁻ 取代六水配基使粒子數增至 7（熵增）",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"EDTA六牙螯合效應熵增驅動示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u5-d7-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"48\" width=\"184\" height=\"120\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <circle cx=\"80\" cy=\"112\" r=\"14\" fill=\"#2563eb\"/><text x=\"80\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">M²⁺</text> <circle cx=\"80\" cy=\"84\" r=\"6\" fill=\"#38bdf8\"/><circle cx=\"80\" cy=\"140\" r=\"6\" fill=\"#38bdf8\"/> <circle cx=\"52\" cy=\"98\" r=\"6\" fill=\"#38bdf8\"/><circle cx=\"108\" cy=\"98\" r=\"6\" fill=\"#38bdf8\"/> <circle cx=\"52\" cy=\"126\" r=\"6\" fill=\"#38bdf8\"/><circle cx=\"108\" cy=\"126\" r=\"6\" fill=\"#38bdf8\"/> <path d=\"M 142 90 Q 178 112 142 134\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"5\" stroke-linecap=\"round\"/> <line x1=\"208\" y1=\"108\" x2=\"256\" y2=\"108\" stroke=\"#059669\" stroke-width=\"2.6\" marker-end=\"url(#g3u5-d7-g)\"/> <rect x=\"262\" y=\"48\" width=\"200\" height=\"120\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.8\"/> <circle cx=\"322\" cy=\"112\" r=\"24\" fill=\"none\" stroke=\"#7c3aed\" stroke-width=\"4\" stroke-dasharray=\"18,4\"/> <circle cx=\"322\" cy=\"112\" r=\"14\" fill=\"#2563eb\"/><text x=\"322\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">M²⁺</text> <circle cx=\"386\" cy=\"88\" r=\"7\" fill=\"#0ea5e9\"/><circle cx=\"412\" cy=\"84\" r=\"7\" fill=\"#0ea5e9\"/><circle cx=\"438\" cy=\"92\" r=\"7\" fill=\"#0ea5e9\"/> <circle cx=\"384\" cy=\"124\" r=\"7\" fill=\"#0ea5e9\"/><circle cx=\"414\" cy=\"128\" r=\"7\" fill=\"#0ea5e9\"/><circle cx=\"440\" cy=\"120\" r=\"7\" fill=\"#0ea5e9\"/> <rect x=\"24\" y=\"182\" width=\"432\" height=\"40\" rx=\"8\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.3\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">螯合效應（Chelate Effect）：熵增驅動高穩定度</text> <text x=\"110\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">反應前：僅 2 個粒子</text> <text x=\"160\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">EDTA⁴⁻</text> <text x=\"232\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">取代</text> <text x=\"362\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">反應後：7 個自由粒子！</text> <text x=\"412\" y=\"154\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0369a1\">+ 6 游離 H₂O</text> <text x=\"240\" y=\"200\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5b21b6\">ΔG° = ΔH° − TΔS°：自由分子數大增 ⇒ ΔS° &gt;&gt; 0 ⇒ 螯合物極穩定</text> <text x=\"240\" y=\"217\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">應用：EDTA 錯合滴定測水硬度（Ca²⁺、Mg²⁺）與重金屬解毒</text></g></svg>"
                },
                {
                  heading: "過渡金屬多變氧化態與電子組態規則",
                  content:
                    "第一列過渡金屬（Sc～Zn）填電子先填 4s 再填 3d（例外：Cr 為 [Ar]3d⁵4s¹、Cu 為 [Ar]3d¹⁰4s¹），但形成陽離子時『一律先失去 4s 電子』再失 3d 電子。因 3d 與 4s 能量相近，故常呈現多種氧化態並可作為優良催化劑。",
                  formula: "Ti (Z=22): [Ar]3d²4s² ⇒ Ti³⁺: [Ar]3d¹；Fe (Z=26): [Ar]3d⁶4s² ⇒ Fe³⁺: [Ar]3d⁵",
                  isExtended: false,
                  svgCaption: "過渡金屬離子化：Fe 先失 4s 成 Fe²⁺，再失 3d",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"過渡金屬鐵離子化先失4s電子規則圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u5-d8-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"114\" y=\"54\" width=\"28\" height=\"28\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/> <rect x=\"142\" y=\"54\" width=\"28\" height=\"28\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/> <rect x=\"170\" y=\"54\" width=\"28\" height=\"28\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/> <rect x=\"198\" y=\"54\" width=\"28\" height=\"28\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/> <rect x=\"226\" y=\"54\" width=\"28\" height=\"28\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.4\"/> <rect x=\"284\" y=\"54\" width=\"28\" height=\"28\" fill=\"#fee2e2\" stroke=\"#dc2626\" stroke-width=\"1.6\"/> <text x=\"128\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">↑↓</text> <text x=\"156\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">↑</text> <text x=\"184\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">↑</text> <text x=\"212\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">↑</text> <text x=\"240\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">↑</text> <text x=\"298\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">↑↓</text> <rect x=\"114\" y=\"106\" width=\"28\" height=\"28\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.4\"/> <rect x=\"142\" y=\"106\" width=\"28\" height=\"28\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.4\"/> <rect x=\"170\" y=\"106\" width=\"28\" height=\"28\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.4\"/> <rect x=\"198\" y=\"106\" width=\"28\" height=\"28\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.4\"/> <rect x=\"226\" y=\"106\" width=\"28\" height=\"28\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.4\"/> <rect x=\"284\" y=\"106\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/> <text x=\"128\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">↑↓</text> <text x=\"156\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">↑</text> <text x=\"184\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">↑</text> <text x=\"212\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">↑</text> <text x=\"240\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">↑</text> <rect x=\"114\" y=\"158\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <rect x=\"142\" y=\"158\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <rect x=\"170\" y=\"158\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <rect x=\"198\" y=\"158\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <rect x=\"226\" y=\"158\" width=\"28\" height=\"28\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <rect x=\"284\" y=\"158\" width=\"28\" height=\"28\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/> <text x=\"128\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">↑</text> <text x=\"156\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">↑</text> <text x=\"184\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">↑</text> <text x=\"212\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">↑</text> <text x=\"240\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">↑</text> <text x=\"184\" y=\"204\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">3d 軌域</text> <text x=\"298\" y=\"204\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">4s 軌域</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">過渡金屬離子化鐵律：一律先失去 4s 電子</text> <text x=\"64\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">Fe (Z=26)</text> <text x=\"394\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">[Ar] 3d⁶ 4s²</text> <text x=\"64\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">Fe²⁺ (−2e⁻)</text> <text x=\"394\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">先失 4s² → 3d⁶</text> <text x=\"64\" y=\"176\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">Fe³⁺ (−3e⁻)</text> <text x=\"394\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">3d⁵ 半滿極穩定！</text> <text x=\"240\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">中性例外記憶：Cr 為 [Ar]3d⁵4s¹、Cu 為 [Ar]3d¹⁰4s¹（半滿／全滿穩定）</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "晶體場理論（CFT）與錯合物呈色機制",
                  content:
                    "課內僅背誦常見金屬離子顏色，大學無機化學以晶體場理論解釋：八面體場中 5 個 d 軌域分裂為低能階 t₂g（dxy, dxz, dyz）與高能階 eg（dz², dx²-y²），能隙為 Δ₀。當未全滿的 d 電子吸收可見光能量（Δ₀ = hc/λ）由 t₂g 躍遷至 eg，溶液即呈現其『互補色』。d⁰（Sc³⁺）或 d¹⁰（Zn²⁺）無法發生 d-d 躍遷，故常呈無色。",
                  formula: "Δ₀ = hν = hc / λ；光譜化學序列：I⁻ < Cl⁻ < H₂O < NH₃ < en < CN⁻（強場 Δ₀ 大、吸收波長短）",
                  svgCaption: "[超綱延伸] 八面體晶體場 d 軌域分裂（t₂g/eg、Δ₀）與呈色",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"晶體場理論八面體d軌域分裂能階與互補色示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u5-d9-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#7c3aed\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"36\" y1=\"124\" x2=\"148\" y2=\"124\" stroke=\"#64748b\" stroke-width=\"2.6\"/> <line x1=\"148\" y1=\"124\" x2=\"210\" y2=\"78\" stroke=\"#94a3b8\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/> <line x1=\"148\" y1=\"124\" x2=\"210\" y2=\"160\" stroke=\"#94a3b8\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/> <line x1=\"148\" y1=\"124\" x2=\"318\" y2=\"124\" stroke=\"#cbd5e1\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/> <line x1=\"214\" y1=\"78\" x2=\"246\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2.8\"/> <line x1=\"258\" y1=\"78\" x2=\"290\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2.8\"/> <line x1=\"202\" y1=\"160\" x2=\"228\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2.8\"/> <line x1=\"238\" y1=\"160\" x2=\"264\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2.8\"/> <line x1=\"274\" y1=\"160\" x2=\"300\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2.8\"/> <text x=\"215\" y=\"155\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">↑</text> <line x1=\"306\" y1=\"156\" x2=\"306\" y2=\"82\" stroke=\"#7c3aed\" stroke-width=\"2.2\" marker-end=\"url(#g3u5-d9-arr)\"/> <rect x=\"336\" y=\"48\" width=\"128\" height=\"150\" rx=\"10\" fill=\"#faf5ff\" stroke=\"#c4b5fd\" stroke-width=\"1.5\"/> <circle cx=\"372\" cy=\"112\" r=\"11\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.4\"/> <line x1=\"386\" y1=\"112\" x2=\"410\" y2=\"112\" stroke=\"#7c3aed\" stroke-width=\"1.8\" marker-end=\"url(#g3u5-d9-arr)\"/> <circle cx=\"426\" cy=\"112\" r=\"11\" fill=\"#a855f7\" stroke=\"#6b21a8\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">[超綱] 八面體晶體場（CFT）d 軌域分裂能階</text> <text x=\"92\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#475569\">自由離子 5 個 d 軌域</text> <text x=\"92\" y=\"142\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">能量簡併（相同）</text> <text x=\"252\" y=\"64\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">eg (+0.6Δ₀)：dz², dx²−y²</text> <text x=\"252\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">t₂g (−0.4Δ₀)：dxy, dxz, dyz</text> <text x=\"320\" y=\"122\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#6d28d9\">Δ₀</text> <text x=\"400\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5b21b6\">[Ti(H₂O)₆]³⁺ (3d¹)</text> <text x=\"400\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">吸收綠光 → 現紫紅</text> <text x=\"400\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">Δ₀ = hc / λ</text> <text x=\"400\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">強場 CN⁻：Δ₀ 大</text> <text x=\"400\" y=\"184\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">d⁰/d¹⁰ 無法躍遷無色</text> <text x=\"240\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">光譜化學序列：I⁻ &lt; Cl⁻ &lt; H₂O &lt; NH₃ &lt; en &lt; CN⁻（越右 Δ₀ 越大、吸收 λ 越短）</text></g></svg>"
                },
                {
                  badge: "[超綱延伸]",
                  title: "蛋白質等電點（pI）與電泳分離",
                  content:
                    "胺基酸或蛋白質在特定 pH 下淨電荷為零，稱為等電點（pI）。在 pH < pI 的酸性緩衝液中帶正電，電泳時向負極移動；在 pH > pI 的鹼性緩衝液中帶負電，向正極移動；於 pH = pI 時溶解度最低且電泳靜止。",
                  formula: "中性側鏈胺基酸：pI = (pKa₁ + pKa₂) / 2"
                }
              ]
            }
          },
          confusions: [
            {
              title: "熱塑性聚合物 vs 熱固性聚合物結構與特性對比",
              compareTable: {
                headers: ["比較項目", "熱塑性聚合物（Thermoplastics）", "熱固性聚合物（Thermosets）"],
                rows: [
                  ["分子鏈結構", "線狀或支鏈狀（鏈間僅靠凡得瓦力或氫鍵）", "三維網狀共價交聯結構"],
                  ["受熱行為", "受熱軟化熔融、冷卻硬化，可重複塑形回收", "加熱固化後即不再熔化，高溫僅會碳化分解"],
                  ["代表實例", "PE、PP、PVC、PS、PET、耐綸-6,6", "酚醛樹脂（電木）、尿素甲醛樹脂、環氧樹脂"]
                ]
              },
              trapAlert:
                "常見誤區：不要把『縮合聚合』與『熱固性』劃上等號！耐綸-6,6 與 PET 寶特瓶都是『縮合聚合物』，但它們屬於線狀分子鏈，因此都是可回收再熔的『熱塑性』聚合物！"
            },
            {
              title: "平面四方形 vs 四面體四配位錯合物（CN = 4）的幾何異構判別",
              compareTable: {
                headers: ["比較項目", "平面四方形（如 [Pt(NH₃)₂Cl₂]）", "正四面體（如 [Zn(NH₃)₂Cl₂]）"],
                rows: [
                  ["鍵角關係", "相鄰 90°、相對 180°", "任兩配位基間夾角皆為 109.5°"],
                  ["MA₂B₂ 順反異構", "有（順鉑具抗癌活性，反鉑無效）", "無（四個頂點完全等價，無順反之分）"],
                  ["常見中心金屬", "d⁸ 離子（Pt²⁺、Pd²⁺、Ni(CN)₄²⁻）", "d¹⁰ 離子（Zn²⁺）或弱場四鹵離子（CoCl₄²⁻）"]
                ]
              },
              trapAlert:
                "高階陷阱：看到化學式 MA₂B₂ 不能直接斷言有順反異構！必須確認幾何形狀為『平面四方形』（如順鉑 [Pt(NH₃)₂Cl₂]）才有順反異構；若是正四面體則絕無順反異構。"
            }
          ],
          questions: [
            {
              id: "g3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "分科基礎",
              stem: "關於常見醣類（葡萄糖、果糖、蔗糖、麥芽糖、澱粉與纖維素）之性質比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "果糖屬於酮糖，因此在鹼性條件下完全無法還原斐林試劑" },
                { label: "B", text: "蔗糖與麥芽糖分子式皆為 C₁₂H₂₂O₁₁，其中蔗糖為非還原糖，麥芽糖為還原糖" },
                { label: "C", text: "澱粉與纖維素皆由葡萄糖聚合而成，人體消化道酵素皆可將兩者水解為葡萄糖" },
                { label: "D", text: "蔗糖在稀酸中加熱水解後，只會產生葡萄糖單一產物" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：蔗糖由 1 分子葡萄糖（C1）與 1 分子果糖（C2）脫水縮合，兩者異頭碳均鎖死無法開環產生醛基，故為非還原糖；麥芽糖仍保留自由半縮醛羥基，具還原性。",
                  "步驟 2：果糖雖為酮己糖，但在鹼性斐林／多侖試劑中可經烯二醇異構化為葡萄糖／甘露糖（醛糖），故亦屬還原糖。",
                  "步驟 3：人體僅具分解澱粉 α-1,4 糖苷鍵的澱粉酶，缺乏分解纖維素 β-1,4 糖苷鍵的纖維素酶。"
                ],
                conceptBasis: "單醣皆為還原糖；雙醣中蔗糖為非還原糖（水解產葡萄糖＋果糖），麥芽糖與乳糖為還原糖。",
                optionAnalysis: {
                  A: "錯誤原因：果糖在鹼性環境下可異構化為醛糖，能還原斐林試劑生成磚紅色 Cu₂O 沉澱。",
                  B: "正確原因：兩者互為雙醣異構物（C₁₂H₂₂O₁₁），蔗糖為非還原糖、麥芽糖為還原糖。",
                  C: "錯誤原因：人體無法消化纖維素的 β-1,4 鍵結，僅能作為膳食纖維。",
                  D: "錯誤原因：蔗糖水解生成等莫耳的葡萄糖與果糖（麥芽糖水解才只產葡萄糖）。"
                }
              }
            },
            {
              id: "g3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "關於 α-胺基酸與蛋白質的化學結構與性質，下列敘述何者正確？",
              options: [
                { label: "A", text: "α-胺基酸常溫下以非極性分子存在，故熔點極低且易溶於正己烷" },
                { label: "B", text: "10 個胺基酸脫水縮合成一條直鏈十肽，分子內共含有 10 個胜肽鍵" },
                { label: "C", text: "蛋白質受熱凝固變性時，主要破壞二、三級立體結構，而非打斷一級結構之胜肽鍵" },
                { label: "D", text: "蛋白質在酸或酵素催化下完全水解的最終產物為單醣與脂肪酸" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：α-胺基酸含酸性 -COOH 與鹼性 -NH₂，分子內質子轉移形成『兩性離子（⁺H₃N-CHR-COO⁻）』，具類離子晶體性質，熔點高、易溶於水。",
                  "步驟 2：蛋白質變性（加熱、酒精、重金屬）破壞維持折疊構形的氫鍵與雙硫鍵等非共價／側鏈作用，不打斷共價胜肽鍵。",
                  "步驟 3：n 個胺基酸縮合成直鏈多肽含 (n-1) 個胜肽鍵，故十肽含 9 個胜肽鍵。"
                ],
                conceptBasis: "胺基酸呈兩性離子；變性破壞高階構形而不斷胜肽鍵；水解才斷裂胜肽鍵生成胺基酸。",
                optionAnalysis: {
                  A: "錯誤原因：胺基酸以兩性離子內鹽存在，離子引力強，故熔點高且易溶於水而不溶於非極性己烷。",
                  B: "錯誤原因：直鏈十肽僅形成 10 - 1 = 9 個胜肽鍵並脫去 9 分子水。",
                  C: "正確原因：變性使蛋白質失去立體構形與生理活性，但胺基酸序列（一級結構之胜肽鍵）仍完整。",
                  D: "錯誤原因：蛋白質完全水解的最終產物為 α-胺基酸，非單醣或脂肪酸。"
                }
              }
            },
            {
              id: "g3-2-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測／分科基礎",
              stem: "下列哪一種常見合成聚合物，係經由「縮合聚合反應」（聚合過程中伴隨小分子如 H₂O 脫去）所製得？",
              options: [
                { label: "A", text: "聚乙烯（PE）" },
                { label: "B", text: "聚氯乙烯（PVC）" },
                { label: "C", text: "聚苯乙烯（PS）" },
                { label: "D", text: "聚對苯二甲酸乙二酯（PET，寶特瓶材質）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：PE（乙烯）、PVC（氯乙烯）、PS（苯乙烯）皆為含碳碳雙鍵（C=C）單體開鍵相連之加成聚合物，無小分子脫去。",
                  "步驟 2：PET 由對苯二甲酸（雙羧酸）與乙二醇（雙醇）進行酯化縮合聚合，每形成一個酯鍵即脫去 1 分子 H₂O，屬於縮合聚合物。"
                ],
                conceptBasis: "加成聚合（烯類雙鍵單體，無副產物）vs 縮合聚合（雙官能基單體，脫去 H₂O/HCl 等小分子）。",
                optionAnalysis: {
                  A: "錯誤原因：PE 由乙烯 CH₂=CH₂ 進行加成聚合製得。",
                  B: "錯誤原因：PVC 由氯乙烯 CH₂=CHCl 進行加成聚合製得。",
                  C: "錯誤原因：PS 由苯乙烯 C₆H₅CH=CH₂ 進行加成聚合製得。",
                  D: "正確原因：PET 由對苯二甲酸與乙二醇脫水縮合聚合形成聚酯，屬縮合聚合物。"
                }
              }
            },
            {
              id: "g3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "關於合成聚合物「耐綸-6,6（Nylon-6,6）」、「酚醛樹脂（電木）」與「寶特瓶（PET）」之單體結構與熱性質比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "耐綸-6,6 由己二胺與己二酸縮合聚合而成，含醯胺鍵且屬於線狀熱塑性聚合物" },
                { label: "B", text: "耐綸-6,6 由含雙鍵的單體加成聚合而成，屬於三維網狀熱固性聚合物" },
                { label: "C", text: "酚醛樹脂（電木）為線狀熱塑性塑膠，受熱軟化後可重複灌模回收" },
                { label: "D", text: "寶特瓶（PET）分子主鏈含醯胺鍵，屬於不可加熱再塑的熱固性聚醯胺" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：耐綸-6,6 由含 6 碳的己二胺（H₂N(CH₂)₆NH₂）與含 6 碳的己二酸（HOOC(CH₂)₄COOH）脫水縮合，主鏈含醯胺鍵（-CONH-），分子鏈間有強氫鍵，為線狀熱塑性纖維。",
                  "步驟 2：酚醛樹脂（電木）具三維網狀共價交聯結構，為耐熱不熔的熱固性聚合物。",
                  "步驟 3：PET 主鏈含酯鍵（-COO-），屬線狀熱塑性聚酯，可回收再製。"
                ],
                conceptBasis: "縮合聚合物亦可為熱塑性（如耐綸-6,6、PET），關鍵在於分子鏈為線狀抑或三維網狀交聯。",
                optionAnalysis: {
                  A: "正確原因：耐綸-6,6 由己二胺＋己二酸縮合製得，主鏈為醯胺鍵，屬線狀熱塑性聚合物。",
                  B: "錯誤原因：耐綸-6,6 係縮合聚合（非加成聚合），且為線狀熱塑性（非網狀熱固性）。",
                  C: "錯誤原因：酚醛樹脂（電木）為網狀熱固性聚合物，受熱不會軟化熔融。",
                  D: "錯誤原因：PET 含酯鍵屬聚酯類，且為可回收的熱塑性聚合物。"
                }
              }
            },
            {
              id: "g3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科跨科",
              stem: "某雙股螺旋 DNA 分子經鹼基組成分析，測得腺嘌呤（A）佔所有含氮鹼基總數的 28%。關於此 DNA 分子與 RNA 之結構敘述，下列何者正確？",
              options: [
                { label: "A", text: "此 DNA 分子中胞嘧啶（C）佔總鹼基數的 28%" },
                { label: "B", text: "此 DNA 分子中鳥嘌呤（G）佔總鹼基數的 22%，且 G 與 C 之間以 3 個氫鍵互補配對" },
                { label: "C", text: "DNA 與 RNA 的核苷酸皆含有去氧核糖與胸腺嘧啶（T）" },
                { label: "D", text: "單一核酸鏈中相鄰核苷酸之間，係透過胜肽鍵串聯成主鏈骨架" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：依雙股 DNA 之 Chargaff 互補配對定律：A = T、G = C，且 A + T + G + C = 100%。",
                  "步驟 2：已知 A = 28%，故 T = 28%，A + T = 56%；剩餘 G + C = 100% - 56% = 44%，因此 G = C = 22%。",
                  "步驟 3：鹼基配對氫鍵數為 A=T（2 個氫鍵）、G≡C（3 個氫鍵）。"
                ],
                conceptBasis: "雙股 DNA 滿足 A = T（2 氫鍵）、G = C（3 氫鍵），核苷酸間以磷酸二酯鍵連結。",
                optionAnalysis: {
                  A: "錯誤原因：與 A 等量的是 T（28%），C 應為 (100% - 56%) / 2 = 22%。",
                  B: "正確原因：G = C = 22%，且 G 與 C 之間形成 3 個氫鍵。",
                  C: "錯誤原因：RNA 含核糖（非去氧核糖）與尿嘧啶 U（不含胸腺嘧啶 T）。",
                  D: "錯誤原因：核苷酸間以『磷酸二酯鍵』連結，胜肽鍵存在於蛋白質中。"
                }
              }
            },
            {
              id: "g3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科高頻",
              stem: "某鈷錯合物的化學式為 [Co(NH₃)₄Cl₂]Cl（方括號內為錯離子內界，括號外為外界離子）。下列關於此錯合物之敘述，何者正確？",
              options: [
                { label: "A", text: "中心金屬鈷的氧化數為 +2，配位數為 4" },
                { label: "B", text: "1 mol 此錯合物溶於水後加入過量 AgNO₃(aq)，可立即生成 3 mol AgCl 沉澱" },
                { label: "C", text: "錯離子 [Co(NH₃)₄Cl₂]⁺ 呈八面體幾何形狀，且具有順式與反式兩種幾何異構物" },
                { label: "D", text: "配位基 NH₃ 在錯合物中扮演路易斯酸，接收來自 Co 離子的孤對電子" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：求 Co 氧化數 x：NH₃ 為電中性（0），共 3 個 Cl⁻（各 -1），故 x + 4(0) + 3(-1) = 0 ⇒ x = +3（Co³⁺）。",
                  "步驟 2：內界共接 4 個單牙 NH₃ 與 2 個單牙 Cl⁻，配位數 = 4 + 2 = 6，呈八面體幾何結構（MA₄B₂ 型）。",
                  "步驟 3：八面體 MA₄B₂ 依兩個 Cl⁻ 夾角為 90°（順式）或 180°（反式），具有兩種幾何異構物。",
                  "步驟 4：溶於水僅外界的 1 mol Cl⁻ 解離游離，故加過量 AgNO₃ 僅生成 1 mol AgCl 沉澱。"
                ],
                conceptBasis: "錯合物內界配位鍵穩定不直接解離；八面體 MA₄B₂ 具順反異構；配位基提供孤對電子為路易斯鹼。",
                optionAnalysis: {
                  A: "錯誤原因：Co 的氧化數應為 +3，且內界配位數為 4 + 2 = 6。",
                  B: "錯誤原因：內界 2 個 Cl⁻ 與 Co³⁺ 形成配位鍵不游離，僅外界 1 mol Cl⁻ 會與 Ag⁺ 生成 1 mol AgCl。",
                  C: "正確原因：配位數 6 呈八面體，兩個 Cl⁻ 可位於鄰位（90°，順式）或對位（180°，反式）。",
                  D: "錯誤原因：NH₃ 提供氮上的孤對電子為『路易斯鹼』，中心金屬 Co³⁺ 接受電子為『路易斯酸』。"
                }
              }
            },
            {
              id: "g3-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科高階",
              stem: "關於週期表中重要非金屬（N、S、Cl）與過渡金屬（Cr、Cu）的化學反應，下列敘述何者正確？",
              options: [
                { label: "A", text: "反應 2 CrO₄²⁻(黃) + 2 H⁺ ⇌ Cr₂O₇²⁻(橘紅) + H₂O 為氧化還原反應，Cr 氧化數由 +6 升至 +7" },
                { label: "B", text: "將等莫耳的 SO₂ 與 Cl₂ 氣體同時通入品紅水溶液中，因雙重漂白效應使褪色效果加倍" },
                { label: "C", text: "氯氣通入室溫稀 NaOH(aq) 製備漂白水時，氯氣只扮演氧化劑的角色" },
                { label: "D", text: "金屬銅與濃硝酸反應主要產生紅棕色 NO₂ 氣體，與稀硝酸反應主要產生無色 NO 氣體" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：核對銅與硝酸反應：濃硝酸氧化力強且動力學有利生成 NO₂（Cu + 4 HNO₃(濃) → Cu(NO₃)₂ + 2 NO₂↑ + 2 H₂O）；稀硝酸則主要生成無色 NO（3 Cu + 8 HNO₃(稀) → 3 Cu(NO₃)₂ + 2 NO↑ + 4 H₂O）。",
                  "步驟 2：核對鉻酸根平衡：CrO₄²⁻ 與 Cr₂O₇²⁻ 中 Cr 氧化數皆為 +6，僅為酸鹼平衡轉化而非氧化還原。",
                  "步驟 3：等莫耳 SO₂ 與 Cl₂ 在水中直接發生氧化還原 SO₂ + Cl₂ + 2 H₂O → H₂SO₄ + 2 HCl，兩種漂白物質互相抵消失效。",
                  "步驟 4：Cl₂ + 2 OH⁻ → Cl⁻ + ClO⁻ + H₂O 為自身氧化還原（歧化），Cl₂ 同時扮演氧化劑與還原劑。"
                ],
                conceptBasis: "非金屬元素氧化還原特徵（硝酸濃度效應、SO₂/Cl₂ 互消、鹵素歧化）與 Cr(+6) 酸鹼平衡。",
                optionAnalysis: {
                  A: "錯誤原因：反應前後 Cr 氧化數均為 +6，屬於非氧化還原的酸鹼縮合平衡。",
                  B: "錯誤原因：SO₂（還原性）與 Cl₂（氧化性）會反應生成無漂白力的 H₂SO₄ 與 HCl，使漂白效果消失。",
                  C: "錯誤原因：Cl₂ 由 0 價同時變為 -1（Cl⁻）與 +1（ClO⁻），同時作為氧化劑與還原劑。",
                  D: "正確原因：銅遇濃硝酸產紅棕色 NO₂，遇稀硝酸產無色 NO（遇空氣會再氧化成紅棕色 NO₂）。"
                }
              }
            },
            {
              id: "g3-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 依晶體場理論，過渡金屬離子在八面體配位場中，五個 d 軌域會分裂為能量較低的 t₂g 與能量較高的 eg，其能隙差為 Δ₀。已知 [Ti(H₂O)₆]³⁺（Ti 原子序 22）水溶液吸收波長約 500 nm 的綠光而呈紫紅色。下列敘述何者正確？",
              options: [
                { label: "A", text: "Ti³⁺ 價電子組態為 3d¹，吸收綠光使電子由 t₂g 躍遷至 eg 並透出互補色紫紅光；而 Zn²⁺（3d¹⁰）無法 d-d 躍遷故溶液無色" },
                { label: "B", text: "Ti³⁺ 價電子組態為 3d²4s¹，錯合物呈色係因 4s 電子躍遷至 4p 軌域所致" },
                { label: "C", text: "若將弱場配位基 H₂O 換成強場配位基 CN⁻，分裂能 Δ₀ 增大，吸收光波長 λ 會隨之變長" },
                { label: "D", text: "八面體場中 dxy、dxz、dyz 三個軌域因正對配位基排斥較強，能量高於 dz² 與 dx²-y²" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：寫出 Ti（Z = 22）組態為 [Ar]3d²4s²，形成陽離子先失去 4s 電子，故 Ti³⁺ 為 [Ar]3d¹。",
                  "步驟 2：3d¹ 電子吸收能量等於 Δ₀ = hc/λ 的綠光（~500 nm）由 t₂g 躍遷至 eg，未吸收的互補色紫紅光透出而顯紫紅色；Zn²⁺ 為 3d¹⁰（全滿）無空 d 軌域可供 d-d 躍遷，故無色。",
                  "步驟 3：強場配位基 CN⁻ 使 Δ₀ 增大，由 Δ₀ = hc/λ 可知吸收波長 λ 必變短（藍移）。",
                  "步驟 4：沿座標軸正對八面體 6 個配位基的是 dz² 與 dx²-y²（eg），排斥力較大故能量高於位在軸間的 t₂g（dxy, dxz, dyz）。"
                ],
                conceptBasis: "[超綱延伸] 晶體場分裂 Δ₀ = hc/λ 決定過渡金屬錯合物的 d-d 躍遷吸收光與呈現互補色。",
                optionAnalysis: {
                  A: "正確原因：Ti³⁺ 為 3d¹ 具 d-d 躍遷而呈互補色紫紅；Zn²⁺ 為 3d¹⁰ 全滿無法 d-d 躍遷故呈無色。",
                  B: "錯誤原因：過渡金屬離子化優先失去 4s 電子，Ti³⁺ 應為 3d¹ 而非 3d²4s¹。",
                  C: "錯誤原因：能量與波長成反比（Δ₀ = hc/λ），Δ₀ 變大時吸收光波長 λ 應變短而非變長。",
                  D: "錯誤原因：高低能階軌域顛倒，正對配位基、能量較高的是 eg（dz², dx²-y²）。"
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
          bookLabel: "選修化學 V",
          code: "三下 Ch3",
          title: "化學與永續發展及先進材料",
          subtitle: "綠色化學十二原則與原子經濟、碳捕捉 CCUS、鋰電池／燃料電池、奈米與半導體材料",
          examTags: ["分科核心", "選修化學 V", "新興科技素養"],
          summary:
            "結合綠色化學原子經濟指標與淨零碳捕捉技術，深入理解現代能源化學（燃料電池與鋰離子電池）及奈米材料、液晶與半導體摻雜之原理與應用。",
          lessons: {
            basic: {
              focus: "建立綠色化學十二原則、原子經濟公式、氫氧燃料電池與奈米尺度效應的基礎觀念",
              keyPoints: [
                {
                  heading: "綠色化學十二原則與原子經濟（Atom Economy）",
                  content:
                    "綠色化學強調『從源頭預防廢棄物』而非事後處理，核心策略包含：最大化原子經濟、使用催化劑取代計量試劑、採用無毒溶劑（如水或超臨界 CO₂）、設計可生物分解產物與提升能源效率。加成反應理論原子經濟為 100%，取代與脫去反應因產生副產物而較低。",
                  formula: "原子經濟(%) = (目標產物莫耳質量總和 / 所有反應物莫耳質量總和) × 100%",
                  svgCaption: "綠色化學原子經濟：加成 100% vs 脫去 71% 廢棄物",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"綠色化學原子經濟與廢棄物比較流程圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u6-d1-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker><marker id=\"g3u6-d1-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"46\" width=\"128\" height=\"46\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/> <line x1=\"146\" y1=\"69\" x2=\"188\" y2=\"69\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#g3u6-d1-g)\"/> <rect x=\"192\" y=\"46\" width=\"270\" height=\"46\" rx=\"8\" fill=\"#10b981\"/> <rect x=\"18\" y=\"122\" width=\"128\" height=\"58\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.5\"/> <line x1=\"146\" y1=\"151\" x2=\"188\" y2=\"151\" stroke=\"#dc2626\" stroke-width=\"2.4\" marker-end=\"url(#g3u6-d1-r)\"/> <rect x=\"192\" y=\"122\" width=\"78\" height=\"58\" rx=\"6\" fill=\"#10b981\"/> <rect x=\"274\" y=\"122\" width=\"188\" height=\"58\" rx=\"6\" fill=\"#ef4444\" opacity=\"0.85\"/> <rect x=\"18\" y=\"194\" width=\"444\" height=\"30\" rx=\"6\" fill=\"#f1f5f9\" stroke=\"#cbd5e1\" stroke-width=\"1.3\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">綠色化學原子經濟（Atom Economy）vs 廢棄物</text> <text x=\"82\" y=\"66\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">加成反應</text> <text x=\"82\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">C₂H₄ + H₂O</text> <text x=\"327\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">目標產物 C₂H₅OH：100%</text> <text x=\"327\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ecfdf5\">所有原子全數併入產物，零副產物！</text> <text x=\"82\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">傳統脫去</text> <text x=\"82\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">C₄H₉Br + KOH</text> <text x=\"231\" y=\"147\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">目標 29%</text> <text x=\"231\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#ecfdf5\">C₄H₈</text> <text x=\"368\" y=\"147\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#ffffff\">副產物廢棄物：71%</text> <text x=\"368\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" fill=\"#fef2f2\">KBr 廢鹽 + H₂O（137 g/mol）</text> <text x=\"240\" y=\"213\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#334155\">原子經濟(%) = (目標產物莫耳質量 / 所有反應物莫耳質量總和) × 100%</text></g></svg>"
                },
                {
                  heading: "氫氧燃料電池運作原理",
                  content:
                    "燃料電池屬持續供料發電裝置，直接將燃料化學能轉為電能（不受熱機卡諾效率限制）。質子交換膜燃料電池（PEMFC）以氫氣通陽極氧化（H₂ → 2 H⁺ + 2 e⁻）、氧氣通陰極還原（O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O），排放物僅為水。但生命週期碳排須檢視製氫來源（再生能源電解水之『綠氫』才近零碳排）。",
                  formula: "總反應：2 H₂(g) + O₂(g) → 2 H₂O(l)（陽極氧化氫、陰極還原氧）",
                  svgCaption: "質子交換膜燃料電池（PEMFC）：陽極氧化氫、陰極還原氧排水",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"質子交換膜氫氧燃料電池運作原理圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u6-d2-e\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker><marker id=\"g3u6-d2-h\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 150 92 L 150 52 L 214 52\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/> <path d=\"M 266 52 L 330 52 L 330 92\" fill=\"none\" stroke=\"#334155\" stroke-width=\"2\"/> <rect x=\"214\" y=\"42\" width=\"52\" height=\"20\" rx=\"5\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"1.5\"/> <text x=\"240\" y=\"56\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">負載</text> <line x1=\"162\" y1=\"46\" x2=\"206\" y2=\"46\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#g3u6-d2-e)\"/> <rect x=\"92\" y=\"92\" width=\"118\" height=\"106\" rx=\"6\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.6\"/> <rect x=\"210\" y=\"92\" width=\"60\" height=\"106\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/> <rect x=\"270\" y=\"92\" width=\"118\" height=\"106\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.6\"/> <line x1=\"186\" y1=\"130\" x2=\"294\" y2=\"130\" stroke=\"#059669\" stroke-width=\"2.2\" marker-end=\"url(#g3u6-d2-h)\"/> <line x1=\"186\" y1=\"164\" x2=\"294\" y2=\"164\" stroke=\"#059669\" stroke-width=\"2.2\" marker-end=\"url(#g3u6-d2-h)\"/> <line x1=\"34\" y1=\"124\" x2=\"88\" y2=\"124\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#g3u6-d2-h)\"/> <line x1=\"446\" y1=\"124\" x2=\"392\" y2=\"124\" stroke=\"#059669\" stroke-width=\"2.2\" marker-end=\"url(#g3u6-d2-h)\"/> <line x1=\"392\" y1=\"176\" x2=\"446\" y2=\"176\" stroke=\"#0891b2\" stroke-width=\"2.2\" marker-end=\"url(#g3u6-d2-h)\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">質子交換膜燃料電池（PEMFC：僅排放水）</text> <text x=\"182\" y=\"41\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">e⁻</text> <text x=\"58\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">通入 H₂</text> <text x=\"422\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">通入 O₂</text> <text x=\"422\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0e7490\">排出 H₂O</text> <text x=\"151\" y=\"112\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">陽極(−) 氧化</text> <text x=\"240\" y=\"112\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">PEM</text> <text x=\"240\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">H⁺ →</text> <text x=\"329\" y=\"112\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">陰極(+) 還原</text> <text x=\"151\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">H₂→2H⁺+2e⁻</text> <text x=\"329\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">O₂+4H⁺+4e⁻</text> <text x=\"240\" y=\"222\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">總反應：2H₂ + O₂ → 2H₂O（搭配再生能源「綠氫」方達淨零碳排）</text></g></svg>"
                },
                {
                  heading: "奈米材料尺度效應（1～100 nm）",
                  content:
                    "當粒子縮小至奈米尺度時，比表面積（S/V ∝ 1/L）呈倍數劇增，表面原子比例大幅提高，導致催化活性提升、熔點顯著下降（如奈米金熔點遠低於 1064°C 且呈酒紅色）。應用如蓮葉微奈米疏水結構（接觸角 > 150° 自潔效應）與 TiO₂ 紫外光觸媒殺菌除污。",
                  formula: "立方體比表面積：S / V = 6L² / L³ = 6 / L（粒徑越小，S/V 越大）",
                  svgCaption: "奈米比表面積 S/V=6/L 暴增與蓮葉超疏水效應",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"奈米比表面積暴增與蓮葉超疏水接觸角示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u6-d3-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"46\" width=\"222\" height=\"168\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#60a5fa\" stroke-width=\"1.5\"/> <rect x=\"40\" y=\"96\" width=\"48\" height=\"48\" fill=\"#93c5fd\" stroke=\"#1d4ed8\" stroke-width=\"1.8\"/> <line x1=\"96\" y1=\"120\" x2=\"132\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#g3u6-d3-arr)\"/> <rect x=\"142\" y=\"96\" width=\"48\" height=\"48\" fill=\"#bfdbfe\" stroke=\"#1d4ed8\" stroke-width=\"1.6\"/> <line x1=\"154\" y1=\"96\" x2=\"154\" y2=\"144\" stroke=\"#1d4ed8\" stroke-width=\"1\"/> <line x1=\"166\" y1=\"96\" x2=\"166\" y2=\"144\" stroke=\"#1d4ed8\" stroke-width=\"1\"/> <line x1=\"178\" y1=\"96\" x2=\"178\" y2=\"144\" stroke=\"#1d4ed8\" stroke-width=\"1\"/> <line x1=\"142\" y1=\"108\" x2=\"190\" y2=\"108\" stroke=\"#1d4ed8\" stroke-width=\"1\"/> <line x1=\"142\" y1=\"120\" x2=\"190\" y2=\"120\" stroke=\"#1d4ed8\" stroke-width=\"1\"/> <line x1=\"142\" y1=\"132\" x2=\"190\" y2=\"132\" stroke=\"#1d4ed8\" stroke-width=\"1\"/> <rect x=\"252\" y=\"46\" width=\"210\" height=\"168\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/> <path d=\"M 272 156 Q 282 142 292 156 Q 302 142 312 156 Q 322 142 332 156 Q 342 142 352 156 Q 362 142 372 156 Q 382 142 392 156 Q 402 142 412 156 Q 422 142 432 156 L 442 164 L 272 164 Z\" fill=\"#10b981\" stroke=\"#047857\" stroke-width=\"1.4\"/> <circle cx=\"357\" cy=\"122\" r=\"24\" fill=\"#38bdf8\" opacity=\"0.82\" stroke=\"#0284c7\" stroke-width=\"1.8\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">奈米尺度效應（1～100 nm）與仿生超疏水</text> <text x=\"129\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">比表面積 S/V = 6 / L</text> <text x=\"64\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">塊材 L</text> <text x=\"166\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">奈米 L/n</text> <text x=\"129\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">S/V 暴增 n 倍 ⇒ 活性高</text> <text x=\"129\" y=\"204\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">奈米金呈酒紅、熔點大降</text> <text x=\"357\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">蓮葉效應（自潔超疏水）</text> <text x=\"357\" y=\"90\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0369a1\">接觸角 θ &gt; 150°</text> <text x=\"357\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#ffffff\">水滴</text> <text x=\"357\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">微奈米粗糙結構＋疏水蠟質</text> <text x=\"357\" y=\"204\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">截留空氣層使水珠滾落除塵</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『加成經濟百分百、催化勝計量；燃料陽氫陰氧只排水，奈米縮小比表面積暴增。』"
            },
            standard: {
              focus: "熟練鋰離子電池嵌層充放電機制、半導體矽純化與 n/p 摻雜，以及碳捕捉 CCUS 化學",
              keyPoints: [
                {
                  heading: "鋰離子二次電池（搖椅式嵌層機制）",
                  content:
                    "鋰離子電池以石墨（C₆）為負極、金屬氧化物（如鈷酸鋰 LiCoO₂ 或磷酸鐵鋰 LiFePO₄）為正極。放電時負極（陽極）LiₓC₆ 氧化釋出 Li⁺ 移向正極嵌入 LiCoO₂；充電時逆向運作。因鋰還原電位極負（-3.04 V）遇水會劇烈產氫爆炸，必須採用無水有機碳酸酯電解液（搭配 LiPF₆ 鋰鹽），並避免充放電析出鋰金屬枝晶。",
                  formula: "充放電總式：Li₁₋ₓCoO₂ + LiₓC₆ ⇌(放電→ / ←充電) LiCoO₂ + C₆",
                  svgCaption: "鋰離子電池充放電：Li⁺ 於石墨負極與層狀 LiCoO₂ 正極嵌層",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"鋰離子電池充放電鋰離子嵌入與脫出示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u6-d4-dis\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker><marker id=\"g3u6-d4-chg\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 98 90 L 98 52 L 194 52\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.8\"/> <path d=\"M 286 52 L 382 52 L 382 90\" fill=\"none\" stroke=\"#334155\" stroke-width=\"1.8\"/> <rect x=\"194\" y=\"42\" width=\"92\" height=\"20\" rx=\"5\" fill=\"#ffffff\" stroke=\"#334155\" stroke-width=\"1.4\"/> <text x=\"240\" y=\"56\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">負載 / 電源</text> <line x1=\"112\" y1=\"46\" x2=\"178\" y2=\"46\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#g3u6-d4-dis)\"/> <line x1=\"368\" y1=\"59\" x2=\"302\" y2=\"59\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#g3u6-d4-chg)\"/> <rect x=\"34\" y=\"90\" width=\"128\" height=\"104\" rx=\"8\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"1.8\"/> <line x1=\"48\" y1=\"114\" x2=\"148\" y2=\"114\" stroke=\"#334155\" stroke-width=\"3\"/> <line x1=\"48\" y1=\"140\" x2=\"148\" y2=\"140\" stroke=\"#334155\" stroke-width=\"3\"/> <line x1=\"48\" y1=\"166\" x2=\"148\" y2=\"166\" stroke=\"#334155\" stroke-width=\"3\"/> <circle cx=\"76\" cy=\"127\" r=\"7\" fill=\"#dc2626\"/><circle cx=\"118\" cy=\"153\" r=\"7\" fill=\"#dc2626\"/> <rect x=\"162\" y=\"90\" width=\"156\" height=\"104\" fill=\"#fefce8\" stroke=\"#eab308\" stroke-width=\"1.4\"/> <line x1=\"240\" y1=\"92\" x2=\"240\" y2=\"192\" stroke=\"#94a3b8\" stroke-width=\"2.2\" stroke-dasharray=\"5,4\"/> <line x1=\"176\" y1=\"124\" x2=\"304\" y2=\"124\" stroke=\"#dc2626\" stroke-width=\"2.4\" marker-end=\"url(#g3u6-d4-dis)\"/> <line x1=\"304\" y1=\"160\" x2=\"176\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#g3u6-d4-chg)\"/> <rect x=\"318\" y=\"90\" width=\"128\" height=\"104\" rx=\"8\" fill=\"#cffafe\" stroke=\"#0891b2\" stroke-width=\"1.8\"/> <line x1=\"332\" y1=\"114\" x2=\"432\" y2=\"114\" stroke=\"#0e7490\" stroke-width=\"3\"/> <line x1=\"332\" y1=\"140\" x2=\"432\" y2=\"140\" stroke=\"#0e7490\" stroke-width=\"3\"/> <line x1=\"332\" y1=\"166\" x2=\"432\" y2=\"166\" stroke=\"#0e7490\" stroke-width=\"3\"/> <circle cx=\"362\" cy=\"127\" r=\"7\" fill=\"#2563eb\"/><circle cx=\"404\" cy=\"153\" r=\"7\" fill=\"#2563eb\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">鋰離子電池充放電：Li⁺ 搖椅式嵌入／脫出</text> <text x=\"145\" y=\"41\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">放電 e⁻ →</text> <text x=\"335\" y=\"75\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">← 充電 e⁻</text> <text x=\"98\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e293b\">石墨負極 (LiₓC₆)</text> <text x=\"382\" y=\"104\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0e7490\">正極 (LiCoO₂)</text> <text x=\"240\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">放電：Li⁺ 脫出嵌入 →</text> <text x=\"240\" y=\"176\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">← 充電：Li⁺ 返嵌石墨</text> <text x=\"98\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">放電為陽極(氧化)</text> <text x=\"382\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0e7490\">放電為陰極(還原)</text> <text x=\"240\" y=\"218\" text-anchor=\"middle\" font-size=\"11\" fill=\"#92400e\" font-weight=\"600\">須用無水有機電解液（LiPF₆）＋多孔隔膜，嚴禁碰水防產氫起火</text></g></svg>"
                },
                {
                  heading: "電子級矽純化與半導體 n/p 型摻雜",
                  content:
                    "石英砂（SiO₂）以碳還原得粗矽後，需經三氯矽烷（SiHCl₃）蒸餾與氫氣還原製得 9N 以上電子級高純度矽。本質半導體（純矽）升溫時自由載子劇增，故導電度隨溫度升高而增加（與金屬相反）。摻入第 15 族（P、As，5 價電子）形成以電子為主載子的『n 型半導體』；摻入第 13 族（B、Ga，3 價電子）形成以電洞為主載子的『p 型半導體』。",
                  formula: "Si + 3 HCl → SiHCl₃ + H₂（蒸餾純化）→ SiHCl₃ + H₂ → Si(高純度) + 3 HCl",
                  svgCaption: "半導體摻雜能帶對照：n 型（摻 P 電子）vs p 型（摻 B 電洞）",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"半導體n型與p型摻雜能帶圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u6-d5-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker><marker id=\"g3u6-d5-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"44\" width=\"212\" height=\"150\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#3b82f6\" stroke-width=\"1.6\"/> <rect x=\"38\" y=\"76\" width=\"172\" height=\"24\" rx=\"4\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.3\"/> <line x1=\"46\" y1=\"116\" x2=\"202\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/> <circle cx=\"88\" cy=\"116\" r=\"5\" fill=\"#dc2626\"/> <circle cx=\"130\" cy=\"116\" r=\"5\" fill=\"#dc2626\"/> <line x1=\"130\" y1=\"110\" x2=\"130\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"1.8\" marker-end=\"url(#g3u6-d5-r)\"/> <rect x=\"38\" y=\"150\" width=\"172\" height=\"24\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.3\"/> <rect x=\"250\" y=\"44\" width=\"212\" height=\"150\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.6\"/> <rect x=\"270\" y=\"76\" width=\"172\" height=\"24\" rx=\"4\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.3\"/> <line x1=\"278\" y1=\"134\" x2=\"434\" y2=\"134\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/> <circle cx=\"330\" cy=\"162\" r=\"5\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/> <circle cx=\"374\" cy=\"162\" r=\"5\" fill=\"#ffffff\" stroke=\"#dc2626\" stroke-width=\"2\"/> <line x1=\"374\" y1=\"156\" x2=\"374\" y2=\"138\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#g3u6-d5-b)\"/> <rect x=\"270\" y=\"150\" width=\"172\" height=\"24\" rx=\"4\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.3\"/> <rect x=\"20\" y=\"202\" width=\"440\" height=\"24\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"1.3\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">半導體摻雜能帶對照：n 型（摻 P）vs p 型（摻 B）</text> <text x=\"124\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">n 型（Si 摻第 15 族 P/As）</text> <text x=\"124\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">導帶（自由電子躍遷進入）</text> <text x=\"172\" y=\"134\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">施體能階</text> <text x=\"124\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">價帶（滿載電子）</text> <text x=\"124\" y=\"188\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">主載子：自由電子 (−)</text> <text x=\"356\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">p 型（Si 摻第 13 族 B/Ga）</text> <text x=\"356\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">導帶（空帶）</text> <text x=\"322\" y=\"126\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">受體能階</text> <text x=\"356\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">價帶（留下正電洞）</text> <text x=\"356\" y=\"188\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">主載子：電洞 (+)</text> <text x=\"240\" y=\"218\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#92400e\">重要陷阱：n 型與 p 型晶體整體皆保持「電中性」；升溫時半導體導電度上升！</text></g></svg>"
                },
                {
                  heading: "碳捕捉、封存與再利用（CCUS）與液晶顯示",
                  content:
                    "煙道氣捕碳常採弱鹼性單乙醇胺（MEA）水溶液或氧化鈣鈣迴路（CaO + CO₂ ⇌ CaCO₃，ΔH < 0）：低溫放熱吸收 CO₂，高溫吸熱解吸再生吸收劑並獲得高純度 CO₂。另液晶（Liquid Crystal）兼具液體流動性與晶體各向異性，藉外加電場改變棒狀分子排列方向，搭配偏光板控制光線透射。",
                  formula: "鈣迴路捕碳：CaO(s) + CO₂(g) ⇌ CaCO₃(s)，ΔH = -178 kJ/mol",
                  svgCaption: "鈣迴路捕碳：650°C 碳酸化吸收、900°C 煅燒再生",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"鈣迴路碳捕捉雙塔循環運作圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u6-d6-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#059669\"/></marker><marker id=\"g3u6-d6-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"64\" width=\"124\" height=\"114\" rx=\"12\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"2\"/> <rect x=\"304\" y=\"64\" width=\"124\" height=\"114\" rx=\"12\" fill=\"#fef2f2\" stroke=\"#ef4444\" stroke-width=\"2\"/> <path d=\"M 176 92 L 300 92\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.4\" marker-end=\"url(#g3u6-d6-r)\"/> <path d=\"M 304 150 L 180 150\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.4\" marker-end=\"url(#g3u6-d6-g)\"/> <line x1=\"16\" y1=\"120\" x2=\"50\" y2=\"120\" stroke=\"#64748b\" stroke-width=\"2.2\" marker-end=\"url(#g3u6-d6-g)\"/> <line x1=\"428\" y1=\"120\" x2=\"462\" y2=\"120\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#g3u6-d6-r)\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">碳捕捉鈣迴路（CaO + CO₂ ⇌ CaCO₃，ΔH = −178 kJ）</text> <text x=\"114\" y=\"88\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">碳酸化塔</text> <text x=\"114\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#065f46\">約 650°C（放熱）</text> <text x=\"114\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">CaO + CO₂</text> <text x=\"114\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">→ CaCO₃</text> <text x=\"114\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">吸收煙道氣 CO₂</text> <text x=\"366\" y=\"88\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">煅燒再生塔</text> <text x=\"366\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#991b1b\">約 900°C（吸熱）</text> <text x=\"366\" y=\"132\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">CaCO₃ 分解</text> <text x=\"366\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">→ CaO + CO₂↑</text> <text x=\"366\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">回收純 CO₂ 封存</text> <text x=\"240\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">送出 CaCO₃ →</text> <text x=\"240\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">← 再生 CaO 循環</text> <text x=\"240\" y=\"214\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">理論最高吸碳率：M(CO₂)/M(CaO) = 44/56 ≈ 78.6%（1 噸 CaO 捕 786 kg CO₂）</text></g></svg>"
                }
              ],
              examTrend:
                "近三年分科測驗與大考中心示範試題高度聚焦『淨零碳排與新能源』：常見鋰電池充放電電極反應判讀、原子經濟比較兩條工業路徑、半導體摻雜與光電材料閱讀素養題。"
            },
            advanced: {
              focus: "結合熱力學與量化指標評估綠色製程（E-因子），並銜接奈米量子侷限與固態電池前沿化學",
              keyPoints: [
                {
                  heading: "原子經濟 vs 實際產率 vs E-因子（環境因子）",
                  content:
                    "原子經濟僅反映理想化學計量，無法計入過量試劑、分離溶劑與實際反應收率；工業界進一步採用『E-因子（E-factor = 總廢棄物總質量 / 目標產物實際質量）』衡量真實環保表現。理想 E-因子趨近於 0，精細製藥業因多步合成與大量溶劑，E-因子常達 25～100 以上。",
                  formula: "E-factor = 廢棄物總質量 / 產品實際質量（越低越環保）",
                  isExtended: true,
                  svgCaption: "綠色化工指標：各產業 E-因子（廢棄物／產物比）對數對照",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"不同化工產業環境因子E-factor對比柱狀圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"138\" y1=\"50\" x2=\"138\" y2=\"184\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"138\" y1=\"184\" x2=\"450\" y2=\"184\" stroke=\"#334155\" stroke-width=\"1.8\"/> <rect x=\"138\" y=\"60\" width=\"24\" height=\"22\" rx=\"4\" fill=\"#10b981\"/> <rect x=\"138\" y=\"92\" width=\"88\" height=\"22\" rx=\"4\" fill=\"#3b82f6\"/> <rect x=\"138\" y=\"124\" width=\"178\" height=\"22\" rx=\"4\" fill=\"#f59e0b\"/> <rect x=\"138\" y=\"156\" width=\"248\" height=\"22\" rx=\"4\" fill=\"#ef4444\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">化工產業環境因子 E-factor = 廢棄物總重 / 產品實際重</text> <text x=\"130\" y=\"75\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">石化煉油</text> <text x=\"170\" y=\"75\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">&lt; 0.1（最接近理想 0）</text> <text x=\"130\" y=\"107\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">大宗化學品</text> <text x=\"234\" y=\"107\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">1 ～ 5</text> <text x=\"130\" y=\"139\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">特用化學品</text> <text x=\"324\" y=\"139\" font-size=\"11\" font-weight=\"700\" fill=\"#b45309\">5 ～ 50</text> <text x=\"130\" y=\"171\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">精細製藥業</text> <text x=\"394\" y=\"171\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">25～100+</text> <text x=\"294\" y=\"204\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">E-factor 越低越環保（含溶劑、過量試劑與純化損耗）</text> <text x=\"240\" y=\"224\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">完整評估：原子經濟（理論）＋ 實際產率（收率）＋ E-factor（真實廢棄）</text></g></svg>"
                },
                {
                  heading: "鈣迴路與化學捕碳之熱力學平衡調控",
                  content:
                    "捕碳材料必須兼顧『吸收容量（單位質量可結合 CO₂ 質量）』與『再生能耗』。以 CaO 理論吸收容量達 44/56 ≈ 78.6 wt% 為例，放熱反應在約 650°C 碳酸化捕碳、於約 900°C 煅燒再生；若能耗來源能改以綠電或太陽能集熱，即可大幅降低碳捕捉的二次碳排。",
                  formula: "理論吸碳率 = M(CO₂) / M(CaO) = 44 / 56 ≈ 78.6%",
                  isExtended: false,
                  svgCaption: "CaCO₃ 分解平衡曲線：650°C 捕碳區與 900°C 再生區",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"碳酸鈣分解平衡二氧化碳分壓與溫度曲線圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u6-d8-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"62\" y=\"50\" width=\"128\" height=\"144\" fill=\"#d1fae5\" opacity=\"0.32\"/> <rect x=\"246\" y=\"50\" width=\"80\" height=\"144\" fill=\"#fee2e2\" opacity=\"0.36\"/> <line x1=\"62\" y1=\"194\" x2=\"332\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"62\" y1=\"194\" x2=\"62\" y2=\"46\" stroke=\"#334155\" stroke-width=\"1.8\"/> <line x1=\"62\" y1=\"94\" x2=\"326\" y2=\"94\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/> <path d=\"M 68 193 C 160 192, 224 184, 272 94 Q 282 74 294 52\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.8\"/> <circle cx=\"141\" cy=\"172\" r=\"5\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <circle cx=\"272\" cy=\"94\" r=\"5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/> <text x=\"54\" y=\"98\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">1 atm</text> <text x=\"54\" y=\"197\" text-anchor=\"end\" font-size=\"11\" fill=\"#334155\">0</text> <text x=\"141\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">650°C</text> <text x=\"272\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">900°C</text> <rect x=\"342\" y=\"50\" width=\"122\" height=\"146\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">鈣迴路熱力學平衡：溫度控制吸收與再生</text> <text x=\"62\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">P(CO₂)</text> <text x=\"196\" y=\"226\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">反應器操作溫度 T (°C)</text> <text x=\"126\" y=\"76\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">捕碳吸收區</text> <text x=\"126\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">P實 &gt; P平</text> <text x=\"126\" y=\"156\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">650°C 捕碳</text> <text x=\"286\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">900°C 煅燒</text> <text x=\"286\" y=\"156\" text-anchor=\"middle\" font-size=\"11\" fill=\"#991b1b\">P平 ≥ 1 atm</text> <text x=\"403\" y=\"72\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">熱力學準則</text> <text x=\"403\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\">降溫：平衡偏</text> <text x=\"403\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" fill=\"#047857\">CaCO₃（捕碳）</text> <text x=\"403\" y=\"142\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">升溫：平衡偏</text> <text x=\"403\" y=\"160\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">CaO+CO₂(再生)</text> <text x=\"403\" y=\"186\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">綠電供熱降碳排</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "量子點（Quantum Dots）的量子侷限效應與能隙調控",
                  content:
                    "課內僅簡介奈米尺寸改變顏色；2023 年諾貝爾化學獎表彰的半導體量子點（如 CdSe 奈米晶）則展現明確的『量子侷限效應』：當晶體半徑 R 小於激子波耳半徑時，電子行為如三維箱中粒子，有效能隙 Eg ≈ Eg,bulk + C/R²。因此粒徑越小、能隙越大、發光波長越短（藍移）；粒徑越大、能隙越小、發光波長越長（紅移），可純靠尺寸精準調控全彩螢光。",
                  formula: "Eg(R) ≈ Eg,bulk + h² / (8 μ R²)；E = hc / λ（R 越小 ⇒ Eg 越大 ⇒ λ 越短）",
                  svgCaption: "[超綱延伸] 量子點粒徑縮小導致能隙 Eg 增大與發光波長藍移",
                  svgDiagram: "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"量子點粒徑縮小導致能隙增大與發光波長藍移圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"g3u6-d9-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker><marker id=\"g3u6-d9-g\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#16a34a\"/></marker><marker id=\"g3u6-d9-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"52\" y=\"52\" width=\"68\" height=\"16\" rx=\"3\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.3\"/> <rect x=\"52\" y=\"156\" width=\"68\" height=\"16\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.3\"/> <line x1=\"86\" y1=\"70\" x2=\"86\" y2=\"152\" stroke=\"#2563eb\" stroke-width=\"2.6\" marker-end=\"url(#g3u6-d9-b)\"/> <circle cx=\"86\" cy=\"196\" r=\"10\" fill=\"#2563eb\" stroke=\"#1e40af\" stroke-width=\"1.5\"/> <rect x=\"182\" y=\"72\" width=\"68\" height=\"16\" rx=\"3\" fill=\"#86efac\" stroke=\"#16a34a\" stroke-width=\"1.3\"/> <rect x=\"182\" y=\"144\" width=\"68\" height=\"16\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.3\"/> <line x1=\"216\" y1=\"90\" x2=\"216\" y2=\"140\" stroke=\"#16a34a\" stroke-width=\"2.6\" marker-end=\"url(#g3u6-d9-g)\"/> <circle cx=\"216\" cy=\"196\" r=\"14\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"1.5\"/> <rect x=\"312\" y=\"92\" width=\"68\" height=\"16\" rx=\"3\" fill=\"#fca5a5\" stroke=\"#dc2626\" stroke-width=\"1.3\"/> <rect x=\"312\" y=\"134\" width=\"68\" height=\"16\" rx=\"3\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"1.3\"/> <line x1=\"346\" y1=\"109\" x2=\"346\" y2=\"131\" stroke=\"#dc2626\" stroke-width=\"2.6\" marker-end=\"url(#g3u6-d9-r)\"/> <circle cx=\"346\" cy=\"196\" r=\"18\" fill=\"#ef4444\" stroke=\"#b91c1c\" stroke-width=\"1.5\"/> <rect x=\"394\" y=\"48\" width=\"72\" height=\"164\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"26\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">[超綱] 量子點粒徑縮小 → 能隙增大 → 波長藍移</text> <text x=\"86\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">Eg 最大</text> <text x=\"108\" y=\"114\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">450nm</text> <text x=\"86\" y=\"226\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">2.5 nm 藍光</text> <text x=\"216\" y=\"66\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#15803d\">Eg 中等</text> <text x=\"238\" y=\"118\" font-size=\"11\" font-weight=\"700\" fill=\"#16a34a\">530nm</text> <text x=\"216\" y=\"226\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#15803d\">4.0 nm 綠光</text> <text x=\"346\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">Eg 最小</text> <text x=\"364\" y=\"124\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">650</text> <text x=\"346\" y=\"226\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">6.0 nm 紅光</text> <text x=\"430\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#5b21b6\">量子侷限</text> <text x=\"430\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">R 越小</text> <text x=\"430\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">Eg ↑</text> <text x=\"430\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#7c3aed\">λ = hc/Eg</text> <text x=\"430\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">λ ↓ 藍移</text> <text x=\"430\" y=\"194\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">CdSe 晶</text></g></svg>"
                },
                {
                  badge: "[超綱延伸]",
                  title: "全固態鋰電池與次世代無鈷正極趨勢",
                  content:
                    "傳統液態有機碳酸酯電解液易燃且易受鋰枝晶刺穿隔膜引發熱失控。前沿固態電池改用硫化物或氧化物固態電解質（僅傳導 Li⁺、阻擋電子與枝晶），搭配高能量密度鋰金屬負極與低鈷／無鈷正極（如磷酸鐵鋰 LiFePO₄），同時兼顧高安全性與資源永續。",
                  formula: "固態電解質要求：高 Li⁺ 離子電導率（> 10⁻³ S/cm）且極低電子電導率"
                }
              ]
            }
          },
          confusions: [
            {
              title: "原子經濟（Atom Economy）vs 反應產率（Percent Yield）",
              compareTable: {
                headers: ["比較項目", "原子經濟（Atom Economy）", "反應產率（Percent Yield）"],
                rows: [
                  ["計算依據", "平衡方程式的『理論』莫耳質量比", "實際實驗所得產物質量 / 理論最大產物質量"],
                  ["是否受副產物影響", "強烈受影響（副產物越重，原子經濟越低）", "不直接反映副產物重量（即使 100% 產率仍可能產生大量廢鹽）"],
                  ["是否需實驗數據", "不需實驗，僅由平衡反應式即可計算", "必須透過實際實驗秤重測定"]
                ]
              },
              trapAlert:
                "核心考點：高產率不等於綠色製程！一條產率 99% 的取代反應若伴隨大量副產物廢鹽，其原子經濟可能只有 30%，依然不符合綠色化學的減廢精神。"
            },
            {
              title: "n 型半導體 vs p 型半導體 vs 金屬導體之導電機制",
              compareTable: {
                headers: ["比較項目", "n 型半導體（摻 P / As）", "p 型半導體（摻 B / Ga）", "典型金屬導體（如 Cu）"],
                rows: [
                  ["摻雜元素族別", "第 15 族（5 個價電子）", "第 13 族（3 個價電子）", "無需摻雜（自由電子海）"],
                  ["主要導電載子", "帶負電的自由電子", "帶正電的電洞", "自由電子"],
                  ["升溫對導電度影響", "導電度上升（載子激發劇增）", "導電度上升（載子激發劇增）", "導電度下降（晶格振動阻礙電子）"]
                ]
              },
              trapAlert:
                "必考提醒：別看到 n 型或 p 型就誤以為整塊半導體帶負電或正電！不論 n 型或 p 型半導體，整體晶體皆保持『電中性』（質子總數永遠等於電子總數）。"
            }
          ],
          questions: [
            {
              id: "g3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "分科基礎",
              stem: "綠色化學以「原子經濟（%）=（目標產物莫耳質量 / 所有反應物莫耳質量總和）× 100%」評估反應的永續性。工業上以乙烯直接水合製備乙醇：C₂H₄ + H₂O → C₂H₅OH（原子量 H = 1、C = 12、O = 16），其理論原子經濟為何？",
              options: [
                { label: "A", text: "100%，因加成反應將所有反應物原子完全併入目標產物，無副產物生成" },
                { label: "B", text: "60.9%，因僅計算乙烯的碳氫原子而排除水分子質量" },
                { label: "C", text: "50.0%，因兩種反應物結合後只得到一種產物" },
                { label: "D", text: "無法計算，必須先測得實驗實際產率才能求出原子經濟" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：計算所有反應物莫耳質量總和：C₂H₄（28 g/mol）+ H₂O（18 g/mol）= 46 g/mol。",
                  "步驟 2：計算目標產物乙醇 C₂H₅OH 莫耳質量：24 + 6 + 16 = 46 g/mol。",
                  "步驟 3：代入公式：原子經濟 = (46 / 46) × 100% = 100%。"
                ],
                conceptBasis: "無副產物的加成或重排反應，所有反應物原子全數進入目標產物，理論原子經濟必為 100%。",
                optionAnalysis: {
                  A: "正確原因：反應物總莫耳質量 46 g/mol 全部轉為目標產物 46 g/mol，原子經濟為 100%。",
                  B: "錯誤原因：28 / 46 = 60.9% 僅是乙烯佔比，分子應代入目標產物乙醇的完整莫耳質量 46。",
                  C: "錯誤原因：原子經濟按莫耳質量計算，而非按化學式物種個數比例計算。",
                  D: "錯誤原因：原子經濟屬於由平衡反應式決定的理論指標，不需實驗實際產率即可算出。"
                }
              }
            },
            {
              id: "g3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "關於質子交換膜氫氧燃料電池（PEMFC，電解質為酸性高分子膜）的運作原理與永續性評估，下列敘述何者正確？",
              options: [
                { label: "A", text: "氫氣通入陰極發生還原反應，氧氣通入陽極發生氧化反應" },
                { label: "B", text: "陽極半反應為 H₂ → 2 H⁺ + 2 e⁻，H⁺ 經質子交換膜移向陰極與 O₂ 結合生成水" },
                { label: "C", text: "燃料電池屬於一次電池，內部封裝燃料耗盡後即無法再補充使用" },
                { label: "D", text: "只要使用氫氧燃料電池，不論氫氣來源為何，整體生命週期皆為零碳排" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：PEMFC 陽極（負極）通入 H₂ 進行氧化：H₂ → 2 H⁺ + 2 e⁻；電子經外電路流向陰極，質子 H⁺ 穿透質子交換膜移向陰極。",
                  "步驟 2：陰極（正極）通入 O₂ 進行還原：O₂ + 4 H⁺ + 4 e⁻ → 2 H₂O。",
                  "步驟 3：檢視碳足跡：以化石燃料重組產製的『灰氫』會釋放大量 CO₂，唯有使用再生能源電解水製得的『綠氫』才趨近零碳排。"
                ],
                conceptBasis: "PEMFC 陽極氧化 H₂、陰極還原 O₂，持續從外部供料即可連續發電；永續評估須涵蓋氫氣製程碳排。",
                optionAnalysis: {
                  A: "錯誤原因：電極反應顛倒，氫氣氧化在陽極、氧氣還原在陰極。",
                  B: "正確原因：陽極 H₂ 氧化產生電子與 H⁺，H⁺ 透過質子交換膜至陰極與 O₂ 及電子生成水。",
                  C: "錯誤原因：燃料電池由外部連續供應燃料與氧化劑，不同於一次性封裝的乾電池。",
                  D: "錯誤原因：若氫氣係由天然氣蒸汽重組（灰氫）製得，製氫階段仍會排放大量 CO₂。"
                }
              }
            },
            {
              id: "g3-2-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "關於奈米尺度材料（1～100 nm）的物理化學性質與生活應用，下列敘述何者正確？",
              options: [
                { label: "A", text: "物質縮小至奈米尺度時，表面積與體積比值（S/V）會大幅下降" },
                { label: "B", text: "奈米金顆粒與塊狀金成分相同，故兩者皆呈現相同的金黃色與相同熔點" },
                { label: "C", text: "蓮葉表面因具備微奈米複合粗糙結構與疏水蠟質，使水滴接觸角大於 150° 而產生自潔效應" },
                { label: "D", text: "奈米二氧化鈦（TiO₂）光觸媒在完全黑暗的密閉環境下，仍能高效分解有機污染物" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：尺度縮小至奈米等級時，比表面積 S/V ∝ 1/L 劇增，使奈米金呈現酒紅色且熔點顯著低於塊狀金。",
                  "步驟 2：蓮葉表面的微米乳突與奈米蠟晶雙重粗糙結構可截留空氣層，使水滴接觸角 > 150°（超疏水），滾動時帶走汙垢。",
                  "步驟 3：TiO₂ 光觸媒必須吸收紫外光（或經改質吸收可見光）激發電子-電洞對，無法在完全黑暗中發揮光催化效應。"
                ],
                conceptBasis: "奈米材料因高比表面積與表面效應展現異於塊材的光學、熔點、超疏水與光催化特性。",
                optionAnalysis: {
                  A: "錯誤原因：比表面積 S/V 與粒徑 L 成反比，縮小至奈米尺度時 S/V 會大幅上升而非下降。",
                  B: "錯誤原因：奈米金因表面電漿共振效應常呈酒紅或紫紅色，且因表面原子比例高而熔點顯著降低。",
                  C: "正確原因：微奈米複合粗糙結構結合疏水性蠟質造就超疏水（接觸角 > 150°）蓮葉自潔效應。",
                  D: "錯誤原因：光觸媒需要適當波長光源提供能隙激發能量，黑暗中無法產生電子-電洞對。"
                }
              }
            },
            {
              id: "g3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "工業上製備 1-丁烯（C₄H₈，莫耳質量 56 g/mol）有下列兩條平衡路徑：\n路徑甲：C₄H₉Br（137 g/mol）+ KOH（56 g/mol）→ C₄H₈ + KBr + H₂O\n路徑乙：C₄H₉OH（74 g/mol）—(H₂SO₄ 催化)→ C₄H₈ + H₂O\n比較兩路徑之理論原子經濟（催化劑不計入反應物質量），下列何者正確？",
              options: [
                { label: "A", text: "路徑甲約 40.9%，路徑乙約 75.7%，因路徑甲不需計入 KOH 質量" },
                { label: "B", text: "路徑甲約 75.7%，路徑乙約 29.0%，路徑甲因反應劇烈而原子經濟較高" },
                { label: "C", text: "兩路徑皆屬於脫去反應，因此理論原子經濟必然同為 50.0%" },
                { label: "D", text: "路徑甲約 29.0%，路徑乙約 75.7%，路徑乙更符合高原子經濟與催化劑優先之綠色原則" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算路徑甲原子經濟：KOH 為計量消耗試劑須計入反應物，反應物總質量 = 137 + 56 = 193 g/mol；原子經濟(甲) = (56 / 193) × 100% ≈ 29.0%。",
                  "步驟 2：計算路徑乙原子經濟：H₂SO₄ 為催化劑理論上不消耗，反應物總質量 = 74 g/mol；原子經濟(乙) = (56 / 74) × 100% ≈ 75.7%。",
                  "步驟 3：路徑乙不僅原子經濟高出兩倍以上，且副產物僅為無毒的水而非大量鹽類廢棄物 KBr，更符合綠色化學原則。"
                ],
                conceptBasis: "計算原子經濟時，計量試劑必須列入分母，催化劑不列入分母；綠色化學優先選擇催化反應。",
                optionAnalysis: {
                  A: "錯誤原因：KOH 為計量反應物而非催化劑，必須計入反應物總質量（137 + 56 = 193）。",
                  B: "錯誤原因：將路徑甲與路徑乙的原子經濟數值完全顛倒。",
                  C: "錯誤原因：原子經濟取決於具體反應物與目標產物的莫耳質量比，並非所有脫去反應皆為 50%。",
                  D: "正確原因：路徑甲為 56/193 ≈ 29.0%、路徑乙為 56/74 ≈ 75.7%，路徑乙明顯更綠色。"
                }
              }
            },
            {
              id: "g3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科高頻",
              stem: "常見鋰離子二次電池以石墨（C₆）為負極、鈷酸鋰（LiCoO₂）為正極，充放電總反應可簡示為：Li₁₋ₓCoO₂ + LiₓC₆ ⇌(放電→ / ←充電) LiCoO₂ + C₆。關於此電池運作與材料安全之敘述，何者正確？",
              options: [
                { label: "A", text: "放電時，石墨電極為陽極發生氧化反應，Li⁺ 自石墨脫出並經無水有機電解液移向正極嵌入 LiCoO₂ 晶格" },
                { label: "B", text: "為提高導電度並降低成本，商業鋰離子電池皆採用稀硫酸水溶液作為電解液" },
                { label: "C", text: "充電時，外電路電子由石墨負極流向鈷酸鋰正極，使 Co 的氧化數降低" },
                { label: "D", text: "鋰離子電池正常放電過程中，金屬鋰會持續在正極表面還原析出成厚層鋰片" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：放電為原電池模式，反應向右：負極（陽極）發生氧化 LiₓC₆ → C₆ + x Li⁺ + x e⁻；正極（陰極）發生還原 Li₁₋ₓCoO₂ + x Li⁺ + x e⁻ → LiCoO₂。",
                  "步驟 2：內部 Li⁺ 由負極經非水有機碳酸酯電解液游向正極並嵌入晶格（搖椅式嵌層機制，避免析出金屬鋰枝晶）。",
                  "步驟 3：充電為電解池模式，反應向左，外電源迫使電子由正極（LiCoO₂，此時氧化使 Co 氧化數升高）流向負極（石墨）。"
                ],
                conceptBasis: "鋰離子電池採 Li⁺ 嵌層搖椅機制與無水有機電解液；放電陽負陰正，充電電子流向反轉。",
                optionAnalysis: {
                  A: "正確原因：放電時石墨負極氧化釋出電子與 Li⁺，Li⁺ 經非水電解液移至正極嵌入 LiCoO₂。",
                  B: "錯誤原因：鋰的標準還原電位極低（-3.04 V），若遇水溶液會劇烈反應產氫起火爆炸，嚴禁使用水溶液電解質。",
                  C: "錯誤原因：充電時外電源強迫電子由正極流向負極，正極發生氧化使 Co 氧化數升高而非降低。",
                  D: "錯誤原因：正常鋰離子電池依靠 Li⁺ 嵌入晶格運作，析出金屬鋰枝晶會刺穿隔膜引發短路起火。"
                }
              }
            },
            {
              id: "g3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "台灣半導體產業高度仰賴電子級高純度矽（Si）與精密摻雜技術。關於矽之純化與半導體摻雜機制，下列敘述何者正確？",
              options: [
                { label: "A", text: "純矽晶體中摻入微量第 13 族硼（B）原子，會形成以自由電子為主載子的 n 型半導體" },
                { label: "B", text: "純矽晶體中摻入微量第 15 族磷（P）原子可形成 n 型半導體；且本質半導體的導電度隨溫度升高而增加" },
                { label: "C", text: "本質半導體與金屬銅相同，溫度升高時因晶格振動劇烈而使導電度大幅下降" },
                { label: "D", text: "石英砂（SiO₂）與碳高溫還原所得之粗矽，不須進一步純化即可直接切片製造奈米製程晶片" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：矽為第 14 族（4 價電子）。摻入第 15 族元素（P、As，5 價電子）多出自由電子，形成 n 型半導體；摻入第 13 族元素（B、Ga，3 價電子）形成電洞，為 p 型半導體。",
                  "步驟 2：本質半導體在升溫時，更多價帶電子獲得熱能跨過能隙躍遷至導帶，自由載子濃度指數上升，故導電度隨溫度升高而增加。",
                  "步驟 3：粗矽純度僅約 98～99%，必須經 SiHCl₃ 蒸餾純化與氫氣還原至 99.9999999%（9N 以上）才可用於 IC 製造。"
                ],
                conceptBasis: "第 15 族摻矽 → n 型（電子）；第 13 族摻矽 → p 型（電洞）；本質半導體導電度隨升溫上升。",
                optionAnalysis: {
                  A: "錯誤原因：硼（第 13 族）僅有 3 個價電子，摻入矽中會形成帶正電的電洞，為 p 型半導體。",
                  B: "正確原因：磷（第 15 族）提供額外自由電子形成 n 型半導體，且本質半導體導電度隨溫度上升而增高。",
                  C: "錯誤原因：金屬升溫電阻增大（導電度下降），但本質半導體升溫載子大增、導電度上升，兩者趨勢相反。",
                  D: "錯誤原因：粗矽含大量雜質，必須經三氯矽烷法純化及長晶成單晶矽晶圓方能製造晶片。"
                }
              }
            },
            {
              id: "g3-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科高階",
              stem: "碳捕捉、封存與再利用（CCUS）是達成淨零排放的關鍵技術之一。其中「鈣迴路（Calcium Looping）」利用可逆反應 CaO(s) + CO₂(g) ⇌ CaCO₃(s)（ΔH = -178 kJ/mol）捕集電廠煙道氣中的 CO₂（式量：CaO = 56、CO₂ = 44）。關於此技術與碳循環之敘述，下列何者正確？",
              options: [
                { label: "A", text: "此反應為吸熱反應，故應在極高溫下進行碳酸化吸收 CO₂，並於低溫下再生 CaO" },
                { label: "B", text: "另一常見液體捕碳劑單乙醇胺（MEA，HOCH₂CH₂NH₂）係利用其強酸性羧基吸收 CO₂" },
                { label: "C", text: "1.0 公噸純 CaO 理論上最多可捕捉約 786 kg 的 CO₂，且高溫加熱 CaCO₃ 可釋出高純度 CO₂ 並再生 CaO" },
                { label: "D", text: "海洋吸收大氣中過量 CO₂ 會使海水 pH 值持續上升，有助於珊瑚礁碳酸鈣骨骼的鈣化沉積" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算 1.0 公噸（1000 kg）純 CaO 理論最大吸碳質量：依 1 : 1 莫耳比，m(CO₂) = 1000 kg × (44 / 56) ≈ 785.7 kg ≈ 786 kg。",
                  "步驟 2：判讀熱力學方向：ΔH = -178 kJ/mol < 0（放熱反應），故在相對較低溫有利正向吸收 CO₂，高溫煅燒有利逆向分解 CaCO₃ 釋放高純度 CO₂ 並再生 CaO。",
                  "步驟 3：核對其他敘述：MEA 含弱鹼性胺基（-NH₂）藉酸鹼反應吸收酸性氣體 CO₂；海洋吸收過量 CO₂ 生成碳酸使 pH 下降（海洋酸化），抑制珊瑚礁鈣化。"
                ],
                conceptBasis: "鈣迴路捕碳結合計量計算（44/56 ≈ 78.6%）與勒沙特列原理（放熱反應降溫吸收、升溫再生）。",
                optionAnalysis: {
                  A: "錯誤原因：ΔH = -178 kJ/mol 為放熱反應，應較低溫吸收、高溫煅燒分解再生 CaO。",
                  B: "錯誤原因：MEA 分子含鹼性胺基（-NH₂）與羥基（-OH），不含羧基，係以鹼性吸收酸性氣體 CO₂。",
                  C: "正確原因：1000 × (44/56) ≈ 786 kg，且升高溫度可使放熱反應逆行以再生 CaO 與回收高純度 CO₂。",
                  D: "錯誤原因：CO₂ 溶於海水形成 H₂CO₃ 解離 H⁺ 造成『海洋酸化』（pH 下降），並消耗 CO₃²⁻ 破壞珊瑚礁骨骼。"
                }
              }
            },
            {
              id: "g3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 2023 年諾貝爾化學獎表彰「量子點（Quantum Dots）」的發現與合成。當半導體奈米晶體（如 CdSe）縮小至數奈米尺度時，會出現量子侷限效應，其有效能隙 Eg 隨粒子半徑 R 縮小而增大（Eg ≈ Eg,bulk + C / R²）。現有甲（直徑 2.5 nm）與乙（直徑 6.0 nm）兩瓶同成分 CdSe 量子點溶液，受紫外光激發後分別發出藍光與紅光。下列判斷何者正確？",
              options: [
                { label: "A", text: "乙（6.0 nm）因粒徑較大，有效能隙 Eg 較大，激發後發出波長較短的藍光" },
                { label: "B", text: "甲與乙化學組成同為 CdSe，因此兩者能隙與發光波長必然完全相同" },
                { label: "C", text: "量子點發光係因原子核發生放射性衰變而持續釋放可見光" },
                { label: "D", text: "甲（2.5 nm）因粒徑較小，有效能隙 Eg 較大，激發後發出波長較短的藍光" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：由量子侷限效應關係式 Eg ≈ Eg,bulk + C / R² 可知，粒徑越小（R 越小），1/R² 項越大，有效能隙 Eg 越大。",
                  "步驟 2：受紫外光激發後電子由導帶躍遷回價帶釋放螢光光子，能量 E = Eg = hc / λ，因此能隙 Eg 越大者，發射光波長 λ 越短。",
                  "步驟 3：可見光波長藍光（~450 nm）短於紅光（~650 nm），故粒徑較小的甲（2.5 nm）發藍光，粒徑較大的乙（6.0 nm）發紅光。"
                ],
                conceptBasis: "[超綱延伸] 量子點因量子侷限效應呈現『粒徑越小 → 能隙越大 → 發光波長越短（藍移）』之規律。",
                optionAnalysis: {
                  A: "錯誤原因：粒徑較大的乙（6.0 nm）量子侷限較弱，能隙 Eg 較小，發出的是波長較長的紅光。",
                  B: "錯誤原因：量子點的光學能隙由『奈米粒徑尺寸』與化學組成共同決定，同成分不同粒徑發光顏色迥異。",
                  C: "錯誤原因：量子點發光屬於電子-電洞對再結合釋放光子的螢光現象，與核衰變無關。",
                  D: "正確原因：甲粒徑 2.5 nm 較小 ⇒ 有效能隙 Eg 較大 ⇒ 放光能量大、波長短，發出藍光。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
