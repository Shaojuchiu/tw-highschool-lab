window.MATH_DATA_G3 = {
  gradeId: "m3",
  gradeLabel: "高三選修數甲／數乙",
  semesters: [
    {
      semesterId: "m3-1",
      semesterLabel: "三上",
      bookTitle: "選修數學甲（上）／含數乙交集",
      units: [
        {
          id: "m3-1-u1",
          gradeId: "m3",
          gradeLabel: "高三",
          semesterId: "m3-1",
          semesterLabel: "三上",
          bookLabel: "選修數甲（上）",
          track: "數甲・數乙交集",
          code: "Ch1",
          title: "數列與函數的極限",
          subtitle: "無窮等比級數、夾擠定理、函數左右極限與連續性、勘根與中間值定理",
          examTags: ["分科核心", "數甲數乙交集", "微積分基石"],
          summary:
            "建立無窮數列與級數收斂的嚴謹觀念，運用夾擠定理處理複雜極限，並連結函數極限、連續性與勘根定理，作為微分與積分的理論起點。",
          lessons: {
            basic: {
              focus: "掌握無窮等比級數收斂區間與求和公式，並釐清函數左極限、右極限與連續三條件",
              keyPoints: [
                {
                  heading: "無窮等比級數的收斂條件與幾何意義",
                  content:
                    "設無窮等比級數首項為 a（a ≠ 0）、公比為 r，前 n 項部分和 Sₙ = a(1 - rⁿ)/(1 - r)。若且唯若 |r| < 1（即 -1 < r < 1）時，lim rⁿ = 0，級數收斂且和為 a/(1 - r)；若 |r| ≥ 1 則級數發散（包含 r = -1 震盪發散與 r = 1 趨於無窮）。循環小數與碎形面積皆可直接化為無窮等比級數求和。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><munderover><mo>∑</mo><mrow><mi>n</mi><mo>=</mo><mn>1</mn></mrow><mo>∞</mo></munderover><mi>a</mi><msup><mi>r</mi><mrow><mi>n</mi><mo>-</mo><mn>1</mn></mrow></msup><mo>=</mo><mfrac><mi>a</mi><mrow><mn>1</mn><mo>-</mo><mi>r</mi></mrow></mfrac><mspace width=\"0.8em\"/><mo>(</mo><mrow><mo>|</mo><mi>r</mi><mo>|</mo><mo>&lt;</mo><mn>1</mn></mrow><mo>)</mo></mrow></math>",
                  svgCaption: "單位正方形二分面積和 1/2 + 1/4 + 1/8 + ... = 1 與公比收斂區間",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"無窮等比級數單位正方形面積分割與收斂區間圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u1-d1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"36\" y=\"48\" width=\"152\" height=\"152\" fill=\"#ffffff\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><rect x=\"36\" y=\"48\" width=\"76\" height=\"152\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><rect x=\"112\" y=\"48\" width=\"76\" height=\"76\" fill=\"#bfdbfe\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><rect x=\"112\" y=\"124\" width=\"38\" height=\"76\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><rect x=\"150\" y=\"124\" width=\"38\" height=\"38\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"1.2\"/><rect x=\"150\" y=\"162\" width=\"19\" height=\"38\" fill=\"#3b82f6\" stroke=\"#1e40af\" stroke-width=\"1\"/><rect x=\"169\" y=\"162\" width=\"19\" height=\"19\" fill=\"#2563eb\" stroke=\"#1e3a8a\" stroke-width=\"1\"/><rect x=\"236\" y=\"52\" width=\"222\" height=\"160\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/><line x1=\"256\" y1=\"130\" x2=\"438\" y2=\"130\" stroke=\"#334155\" stroke-width=\"1.8\" marker-end=\"url(#m3u1-d1-arr)\"/><line x1=\"294\" y1=\"130\" x2=\"396\" y2=\"130\" stroke=\"#16a34a\" stroke-width=\"4\"/><circle cx=\"294\" cy=\"130\" r=\"4.5\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"2\"/><circle cx=\"396\" cy=\"130\" r=\"4.5\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"2\"/><line x1=\"345\" y1=\"124\" x2=\"345\" y2=\"136\" stroke=\"#334155\" stroke-width=\"1.5\"/><text x=\"74\" y=\"129\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">1/2</text><text x=\"150\" y=\"91\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e3a8a\">1/4</text><text x=\"131\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">1/8</text><text x=\"169\" y=\"147\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#ffffff\">1/16</text><text x=\"294\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#15803d\">-1</text><text x=\"345\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">0</text><text x=\"396\" y=\"150\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#15803d\">1</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">無窮等比級數：面積逼近與收斂區間 |r| &lt; 1</text><text x=\"112\" y=\"218\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">總面積 = 1/2 + 1/4 + 1/8 + ... = 1</text><text x=\"347\" y=\"74\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">收斂充要條件（a ≠ 0）</text><text x=\"347\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">-1 &lt; r &lt; 1（不含端點 ±1）</text><text x=\"347\" y=\"116\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#15803d\">收斂區間</text><text x=\"278\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">r ≤ -1 發散</text><text x=\"416\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">r ≥ 1 發散</text><text x=\"347\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">收斂和 S = a / (1 - r)</text></g></svg>"
                },
                {
                  heading: "函數的左右極限與連續性三條件",
                  content:
                    "函數 f(x) 在 x = a 處極限存在，充要條件為左極限 lim(x→a⁻) f(x) 與右極限 lim(x→a⁺) f(x) 皆存在且相等，且極限值與 f(a) 是否定義無關。函數在 x = a 連續則須同時滿足三條件：① f(a) 有定義；② lim(x→a) f(x) 存在；③ lim(x→a) f(x) = f(a)。多項式函數處處連續，有理函數在分母不為零處皆連續。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><msup><mi>a</mi><mo>-</mo></msup></mrow></munder><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><msup><mi>a</mi><mo>+</mo></msup></mrow></munder><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>f</mi><mo>(</mo><mi>a</mi><mo>)</mo></mrow></math>",
                  svgCaption: "連續、可去間斷（空心洞）與跳躍間斷（左右極限不等）三類圖形對照",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"函數連續與可去間斷和跳躍間斷三種狀態對照圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"48\" width=\"140\" height=\"168\" rx=\"8\" fill=\"#ecfdf5\" stroke=\"#86efac\" stroke-width=\"1.4\"/><rect x=\"170\" y=\"48\" width=\"140\" height=\"168\" rx=\"8\" fill=\"#fffbeb\" stroke=\"#fcd34d\" stroke-width=\"1.4\"/><rect x=\"322\" y=\"48\" width=\"140\" height=\"168\" rx=\"8\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.4\"/><line x1=\"30\" y1=\"162\" x2=\"146\" y2=\"162\" stroke=\"#475569\" stroke-width=\"1.4\"/><line x1=\"88\" y1=\"162\" x2=\"88\" y2=\"86\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><path d=\"M 34 146 Q 88 94, 142 108\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.6\"/><circle cx=\"88\" cy=\"114\" r=\"4.5\" fill=\"#059669\"/><line x1=\"182\" y1=\"162\" x2=\"298\" y2=\"162\" stroke=\"#475569\" stroke-width=\"1.4\"/><line x1=\"240\" y1=\"162\" x2=\"240\" y2=\"86\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><path d=\"M 186 146 Q 240 94, 294 108\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.6\"/><circle cx=\"240\" cy=\"114\" r=\"4.5\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"88\" r=\"4\" fill=\"#d97706\"/><line x1=\"334\" y1=\"162\" x2=\"450\" y2=\"162\" stroke=\"#475569\" stroke-width=\"1.4\"/><line x1=\"392\" y1=\"162\" x2=\"392\" y2=\"86\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/><path d=\"M 338 148 Q 368 138, 392 134\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.6\"/><path d=\"M 392 98 Q 422 92, 446 96\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.6\"/><circle cx=\"392\" cy=\"134\" r=\"4.5\" fill=\"#fef2f2\" stroke=\"#dc2626\" stroke-width=\"2\"/><circle cx=\"392\" cy=\"98\" r=\"4.5\" fill=\"#dc2626\"/><text x=\"88\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">a</text><text x=\"240\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">a</text><text x=\"392\" y=\"177\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">a</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">函數在 x = a 處的極限存在性與連續三狀態</text><text x=\"88\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">連續函數</text><text x=\"88\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">極限存在 = f(a)</text><text x=\"88\" y=\"212\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">曲線無斷點</text><text x=\"240\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">可去間斷（空洞）</text><text x=\"240\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#92400e\">極限存在 ≠ f(a)</text><text x=\"240\" y=\"212\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">不連續但可補洞</text><text x=\"392\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">跳躍間斷</text><text x=\"392\" y=\"196\" text-anchor=\"middle\" font-size=\"11\" fill=\"#991b1b\">左極限 ≠ 右極限</text><text x=\"392\" y=\"212\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">極限不存在</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『極限看左右、不看那一點；連續三關過，左＝右＝函數值。』"
            },
            standard: {
              focus: "運用夾擠定理求振盪或不等式包夾極限，並以勘根定理與中間值定理判定實根區間",
              keyPoints: [
                {
                  heading: "夾擠定理（Squeeze Theorem）",
                  content:
                    "若在 x = a 附近（或當 n 夠大時）恆滿足 g(x) ≤ f(x) ≤ h(x)，且上下界極限相等 lim g(x) = lim h(x) = L，則必得 lim f(x) = L。常見應用包括含 sin(n)、(-1)ⁿ 等有界震盪項的分式極限，以及高斯符號 [nx]/n 的極限計算（利用 nx - 1 < [nx] ≤ nx 進行包夾）。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>≤</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>≤</mo><mi>h</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.5em\"/><mo>且</mo><mspace width=\"0.5em\"/><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mi>a</mi></mrow></munder><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mi>a</mi></mrow></munder><mi>h</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>L</mi><mo>⇒</mo><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mi>a</mi></mrow></munder><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>L</mi></mrow></math>",
                  svgCaption: "夾擠定理：上下界函數 g(x) 與 h(x) 在 x = a 交會於 L，迫使 f(x) 收斂於 L",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"夾擠定理上下界函數包夾中間震盪曲線收斂圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u1-d3-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"194\" x2=\"312\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u1-d3-arr)\"/><line x1=\"46\" y1=\"194\" x2=\"46\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u1-d3-arr)\"/><line x1=\"180\" y1=\"118\" x2=\"180\" y2=\"194\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"46\" y1=\"118\" x2=\"180\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><path d=\"M 56 58 Q 180 178, 304 58\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><path d=\"M 56 178 Q 180 58, 304 178\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><path d=\"M 62 118 Q 82 78, 102 132 T 140 108 T 164 123 T 180 118 T 196 113 T 220 128 T 258 104 T 298 118\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><circle cx=\"180\" cy=\"118\" r=\"5\" fill=\"#0f172a\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><rect x=\"324\" y=\"52\" width=\"140\" height=\"148\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/><line x1=\"336\" y1=\"80\" x2=\"360\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><line x1=\"336\" y1=\"104\" x2=\"360\" y2=\"104\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><line x1=\"336\" y1=\"128\" x2=\"360\" y2=\"128\" stroke=\"#059669\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/><text x=\"38\" y=\"122\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">L</text><text x=\"180\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">a</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">夾擠定理：上下界包夾迫使極限收斂於 L</text><text x=\"308\" y=\"210\" text-anchor=\"end\" font-size=\"11\" fill=\"#475569\">x</text><text x=\"32\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">y</text><text x=\"180\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">匯聚點 (a, L)</text><text x=\"366\" y=\"84\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">上界 h(x)</text><text x=\"366\" y=\"108\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">目標 f(x)</text><text x=\"366\" y=\"132\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">下界 g(x)</text><text x=\"394\" y=\"158\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">g(x) ≤ f(x) ≤ h(x)</text><text x=\"394\" y=\"178\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">同趨 L ⇒ lim f = L</text></g></svg>"
                },
                {
                  heading: "中間值定理與勘根定理",
                  content:
                    "若函數 f(x) 在閉區間 [a, b] 上連續，且 k 介於 f(a) 與 f(b) 之間，則開區間 (a, b) 內至少存在一點 c 使得 f(c) = k（中間值定理）。特例取 k = 0：若 f(a) · f(b) < 0，則 (a, b) 內至少存在一個實根（勘根定理）。注意：f(a)·f(b) > 0 並不代表沒有實根，可能存在偶數個實根或相切重根。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>f</mi><mo>在</mo><mo>[</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo>]</mo><mo>連續且</mo><mspace width=\"0.4em\"/><mi>f</mi><mo>(</mo><mi>a</mi><mo>)</mo><mo>·</mo><mi>f</mi><mo>(</mo><mi>b</mi><mo>)</mo><mo>&lt;</mo><mn>0</mn><mo>⇒</mo><mo>∃</mo><mi>c</mi><mo>∈</mo><mo>(</mo><mi>a</mi><mo>,</mo><mi>b</mi><mo>)</mo><mspace width=\"0.4em\"/><mo>使</mo><mspace width=\"0.4em\"/><mi>f</mi><mo>(</mo><mi>c</mi><mo>)</mo><mo>=</mo><mn>0</mn></mrow></math>",
                  svgCaption: "連續函數在區間端點異號時，圖形必至少穿越 x 軸一次（勘根定理）",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"勘根定理連續函數端點異號必交x軸示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u1-d4-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"42\" y1=\"132\" x2=\"306\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.8\" marker-end=\"url(#m3u1-d4-arr)\"/><line x1=\"74\" y1=\"210\" x2=\"74\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u1-d4-arr)\"/><line x1=\"104\" y1=\"132\" x2=\"104\" y2=\"184\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"268\" y1=\"132\" x2=\"268\" y2=\"72\" stroke=\"#059669\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><path d=\"M 92 192 C 136 168, 152 100, 186 132 C 216 158, 240 104, 278 64\" fill=\"none\" stroke=\"#4f46e5\" stroke-width=\"2.8\"/><circle cx=\"104\" cy=\"184\" r=\"4.5\" fill=\"#2563eb\"/><circle cx=\"268\" cy=\"72\" r=\"4.5\" fill=\"#059669\"/><circle cx=\"154\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/><circle cx=\"186\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/><circle cx=\"226\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/><rect x=\"320\" y=\"52\" width=\"144\" height=\"154\" rx=\"10\" fill=\"#eef2ff\" stroke=\"#a5b4fc\" stroke-width=\"1.4\"/><text x=\"104\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">a</text><text x=\"268\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">b</text><text x=\"154\" y=\"150\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">c₁</text><text x=\"186\" y=\"118\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">c₂</text><text x=\"226\" y=\"150\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">c₃</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">勘根定理：閉區間連續且端點異號必有實根</text><text x=\"104\" y=\"202\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">f(a) &lt; 0</text><text x=\"268\" y=\"62\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">f(b) &gt; 0</text><text x=\"392\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#3730a3\">關鍵判別重點</text><text x=\"392\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">1. f 在 [a,b] 須連續</text><text x=\"392\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\" font-weight=\"600\">2. 異號 ⇒ 至少 1 根</text><text x=\"392\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">（如圖共有 3 實根）</text><text x=\"392\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b45309\">3. 同號 ≠ 無實根！</text><text x=\"392\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">可能偶數根或切於 x 軸</text></g></svg>"
                }
              ],
              examTrend:
                "分科測驗與數甲數乙常考「有理化處理 ∞ - ∞ 不定型」、「由極限存在反推分子待定係數」、「分段函數連續條件聯立」，以及「搭配導數單調性結合勘根定理判定實根個數」。"
            },
            advanced: {
              focus: "處理根式不定型、重要三角極限 sin(x)/x → 1 與連續函數性質的深層推導",
              keyPoints: [
                {
                  heading: "重要三角極限 lim(x→0) sin(x)/x = 1 的幾何夾擠證明",
                  content:
                    "當 x ∈ (0, π/2)（必須使用弧度制！）時，比較單位圓上三塊面積：內接三角形 △OAB 面積 (1/2)sin x < 扇形 OAB 面積 (1/2)x < 外切直角三角形 △OAT 面積 (1/2)tan x。同除以 (1/2)sin x 並取倒數得 cos x < (sin x)/x < 1。因 lim(x→0) cos x = 1 且函數為偶函數，由夾擠定理即證得 lim(x→0) (sin x)/x = 1。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>sin</mi><mi>x</mi></mrow><mi>x</mi></mfrac><mo>=</mo><mn>1</mn><mspace width=\"0.8em\"/><mo>⇒</mo><mspace width=\"0.8em\"/><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mn>1</mn><mo>-</mo><mi>cos</mi><mi>x</mi></mrow><msup><mi>x</mi><mn>2</mn></msup></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac></mrow></math>",
                  isExtended: false,
                  svgCaption: "單位圓三面積不等式 △OAB < 扇形 OAB < △OAT 導出 cos x < sin x / x < 1",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"單位圓扇形與三角形面積夾擠證明sin x除以x極限為1圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><polygon points=\"70,192 210,192 210,78\" fill=\"#fef2f2\" stroke=\"#f87171\" stroke-width=\"1.4\"/><path d=\"M 70 192 L 210 192 A 140 140 0 0 0 177.2 102 Z\" fill=\"#dbeafe\" opacity=\"0.8\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><polygon points=\"70,192 210,192 177.2,102\" fill=\"#bbf7d0\" opacity=\"0.7\" stroke=\"#059669\" stroke-width=\"1.6\"/><line x1=\"70\" y1=\"192\" x2=\"210\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"1.8\"/><line x1=\"177.2\" y1=\"102\" x2=\"177.2\" y2=\"192\" stroke=\"#059669\" stroke-width=\"1.4\" stroke-dasharray=\"3,2\"/><path d=\"M 106 192 A 36 36 0 0 0 97.6 168.8\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"192\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"210\" cy=\"192\" r=\"3.5\" fill=\"#0f172a\"/><circle cx=\"177.2\" cy=\"102\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"210\" cy=\"78\" r=\"3.5\" fill=\"#dc2626\"/><rect x=\"258\" y=\"52\" width=\"204\" height=\"158\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/><text x=\"60\" y=\"208\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">O</text><text x=\"216\" y=\"208\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">A(1,0)</text><text x=\"166\" y=\"96\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">B</text><text x=\"222\" y=\"76\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">T</text><text x=\"116\" y=\"182\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">x</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">單位圓面積夾擠證明：lim(x→0) sin(x)/x = 1</text><text x=\"142\" y=\"212\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">半徑 r = 1（x 為弧度）</text><text x=\"360\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">面積大小關係</text><text x=\"360\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">△OAB = ½ sin x</text><text x=\"360\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">扇形 OAB = ½ x</text><text x=\"360\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#b91c1c\">△OAT = ½ tan x</text><text x=\"360\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">⇒ cos x &lt; sin(x)/x &lt; 1</text><text x=\"360\" y=\"194\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#4f46e5\">x→0 時夾逼收斂於 1</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "自然常數 e 的極限定義與等價無窮小替換",
                  content:
                    "自然常數 e 定義為 lim(n→∞) (1 + 1/n)ⁿ ≈ 2.71828，等價於 lim(x→0) (1 + x)^(1/x) = e。當 x → 0 時，sin x ~ x、tan x ~ x、1 - cos x ~ x²/2、eˣ - 1 ~ x、ln(1+x) ~ x 在乘除運算中可做等價無窮小替換，大幅加速分科難題化簡（注意：加減法中不可隨意替換以免抵消主階項）。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><munder><mo>lim</mo><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><msup><mrow><mo>(</mo><mn>1</mn><mo>+</mo><mfrac><mn>1</mn><mi>n</mi></mfrac><mo>)</mo></mrow><mi>n</mi></msup><mo>=</mo><mi>e</mi><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><msup><mi>e</mi><mi>x</mi></msup><mo>-</mo><mn>1</mn></mrow><mi>x</mi></mfrac><mo>=</mo><mn>1</mn></mrow></math>"
                }
              ]
            }
          },
          confusions: [
            {
              title: "「級數收斂」與「一般項趨近於 0」的充分必要關係",
              compareTable: {
                headers: ["比較維度", "級數 Σaₙ 收斂 ⇒ lim aₙ = 0", "lim aₙ = 0 ⇒ 級數 Σaₙ 收斂？"],
                rows: [
                  ["命題真假", "必為真（發散判別法之逆否命題）", "錯誤！僅為必要條件，非充分條件"],
                  ["經典案例", "等比級數 Σ(1/2)ⁿ 收斂，且 (1/2)ⁿ → 0", "調和級數 Σ(1/n)：1/n → 0 但級數發散至 ∞"],
                  ["解題用途", "若 lim aₙ ≠ 0，可直接秒判級數發散", "看到 lim aₙ = 0 不可直接斷定收斂"]
                ]
              },
              trapAlert: "極高頻觀念陷阱：若考題問「已知 lim(n→∞) aₙ = 0，則無窮級數 Σaₙ 必收斂」，務必選錯！調和級數 Σ(1/n) 與 Σ(1/√n) 是最佳反例。"
            },
            {
              title: "「極限存在」vs「函數連續」vs「勘根端點同號」",
              compareTable: {
                headers: ["比較維度", "函數在 x = a 極限存在", "函數在 x = a 連續"],
                rows: [
                  ["是否需 f(a) 有定義", "不需要（可為空心洞）", "必須有定義"],
                  ["核心條件", "左極限 ＝ 右極限（有限值）", "左極限 ＝ 右極限 ＝ f(a)"],
                  ["常見誤區", "誤把 ∞ 當成極限存在", "忽略分母為零之可去間斷點"]
                ]
              },
              trapAlert: "勘根定理只保證「連續且 f(a)·f(b) < 0 ⇒ 至少一實根（奇數個含重根）」；若 f(a)·f(b) > 0 仍有可能是偶數個實根，絕不能反推無實根。"
            }
          ],
          questions: [
            {
              id: "m3-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "求無窮級數 ∑(n=1 到 ∞) (2ⁿ⁻¹ + 3) / 5ⁿ 之總和為何？",
              options: [
                { label: "A", text: "11/12" },
                { label: "B", text: "13/12" },
                { label: "C", text: "17/12" },
                { label: "D", text: "23/12" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：將原級數拆解為兩個收斂無窮等比級數之和：∑(2ⁿ⁻¹/5ⁿ) + ∑(3/5ⁿ)。",
                  "步驟 2：第一項首項為 2⁰/5¹ = 1/5、公比為 2/5，其和為 (1/5) / (1 - 2/5) = 1/3。",
                  "步驟 3：第二項首項為 3/5、公比為 1/5，其和為 (3/5) / (1 - 1/5) = 3/4。",
                  "步驟 4：兩者相加得 1/3 + 3/4 = 13/12。"
                ],
                conceptBasis: "無窮等比級數收斂和公式 S = a / (1 - r)（|r| < 1）與收斂級數線性拆分性質。",
                optionAnalysis: {
                  A: "錯誤原因：誤將第一項首項寫成 1/10 或通分計算 4/12 + 7/12 得到 11/12。",
                  B: "正確原因：正確拆分兩組等比級數求和 1/3 + 3/4 = 13/12。",
                  C: "錯誤原因：誤將第一項分子 2ⁿ⁻¹ 當成 2ⁿ，使首項變為 2/5 而算出 2/3 + 3/4 = 17/12。",
                  D: "錯誤原因：誤把第二項公比當成 2/5，算出 1/3 + (3/5)/(3/5) = 4/3 或錯誤合併公式得 23/12。"
                }
              }
            },
            {
              id: "m3-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "求數列極限 lim(n→∞) (6n² - 5n + 1) / [(2n + 1)(n - 3)] 之值為何？",
              options: [
                { label: "A", text: "3" },
                { label: "B", text: "6" },
                { label: "C", text: "-2" },
                { label: "D", text: "0" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：展開分母得 (2n + 1)(n - 3) = 2n² - 5n - 3。",
                  "步驟 2：分子與分母同為 n 的二次多項式，同除以最高次項 n² 得 (6 - 5/n + 1/n²) / (2 - 5/n - 3/n²)。",
                  "步驟 3：當 n → ∞ 時，1/n 與 1/n² 均趨近於 0，故極限為 6 / 2 = 3。"
                ],
                conceptBasis: "有理分式數列當 n → ∞ 時，若分子分母次數相同，極限等於最高次項係數之比。",
                optionAnalysis: {
                  A: "正確原因：分子最高次項為 6n²，分母最高次項為 2n²，比值為 6/2 = 3。",
                  B: "錯誤原因：忽略分母 (2n+1) 的係數 2，誤以為分母最高次項係數為 1。",
                  C: "錯誤原因：誤把常數項相除或誤將分母展開成 -3n² 而得負值 -2。",
                  D: "錯誤原因：誤判分母次數高於分子而直接回答 0。"
                }
              }
            },
            {
              id: "m3-1-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "設函數 f(x) = (x² - 9) / (x - 3)（x ≠ 3）。若欲使 f(x) 在 x = 3 處連續，則 f(3) 應定義為何值？",
              options: [
                { label: "A", text: "0" },
                { label: "B", text: "3" },
                { label: "C", text: "-6" },
                { label: "D", text: "6" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：欲使 f(x) 在 x = 3 連續，須令 f(3) = lim(x→3) f(x)。",
                  "步驟 2：當 x ≠ 3 時，將分子因式分解並約去公因式 (x - 3)：(x - 3)(x + 3) / (x - 3) = x + 3。",
                  "步驟 3：求極限 lim(x→3) (x + 3) = 3 + 3 = 6，故應定義 f(3) = 6。"
                ],
                conceptBasis: "函數在一點連續的定義 lim(x→a) f(x) = f(a) 與 0/0 不定型因式分解約分法。",
                optionAnalysis: {
                  A: "錯誤原因：直接將 x = 3 代入分子得到 0，誤以為 0/0 的極限必為 0。",
                  B: "錯誤原因：約分後誤認為結果等於 x 而代入得 3。",
                  C: "錯誤原因：因式分解符號錯看成 (x - 3)(-x - 3)，導致極限差負號。",
                  D: "正確原因：約分後得 x + 3，當 x → 3 時極限為 6，定義 f(3) = 6 即可補齊可去間斷點。"
                }
              }
            },
            {
              id: "m3-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "設數列 ⟨aₙ⟩ 對所有正整數 n 皆滿足 (4n² - 3n)/(n² + 2) ≤ aₙ ≤ (4n² + 5n + 7)/(n² + 1)，求 lim(n→∞) (2aₙ + 1)/(aₙ - 1) 之值為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "5/2" },
                { label: "C", text: "3" },
                { label: "D", text: "4" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算下界極限 lim(n→∞) (4n² - 3n)/(n² + 2) = 4。",
                  "步驟 2：計算上界極限 lim(n→∞) (4n² + 5n + 7)/(n² + 1) = 4。",
                  "步驟 3：由夾擠定理可知 lim(n→∞) aₙ = 4。",
                  "步驟 4：因分母極限 4 - 1 = 3 ≠ 0，由極限四則運算得 (2×4 + 1)/(4 - 1) = 9/3 = 3。"
                ],
                conceptBasis: "數列夾擠定理與收斂數列的四則運算極限法則。",
                optionAnalysis: {
                  A: "錯誤原因：誤把 aₙ 看成趨近於 ∞，只取 2aₙ/aₙ = 2 而忘記 aₙ 收斂至常數 4。",
                  B: "錯誤原因：將分母誤算為 4 + 1 = 5 或分子少加 1 而得錯誤分數 5/2。",
                  C: "正確原因：由夾擠定理得 lim aₙ = 4，代入 (2·4+1)/(4-1) = 9/3 = 3。",
                  D: "錯誤原因：只算出 lim aₙ = 4 就直接作答，忘記代入題目所求的分式。"
                }
              }
            },
            {
              id: "m3-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "設分段函數 f(x) 在 x < 2 時為 ax + 5，在 x ≥ 2 時為 x² - ax + 3。已知 f(x) 在 x = 2 處連續，求實數 a 之值。",
              options: [
                { label: "A", text: "1/2" },
                { label: "B", text: "-1/2" },
                { label: "C", text: "1" },
                { label: "D", text: "2" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：求左極限 lim(x→2⁻) f(x) = lim(x→2⁻) (ax + 5) = 2a + 5。",
                  "步驟 2：求右極限與函數值 lim(x→2⁺) f(x) = f(2) = 2² - 2a + 3 = 7 - 2a。",
                  "步驟 3：因 f(x) 在 x = 2 連續，須滿足左極限＝右極限，即 2a + 5 = 7 - 2a。",
                  "步驟 4：移項得 4a = 2，解得 a = 1/2。"
                ],
                conceptBasis: "分段函數於分界點連續之充要條件：左極限等於右極限且等於該點函數值。",
                optionAnalysis: {
                  A: "正確原因：聯立 2a + 5 = 7 - 2a 解得 4a = 2，即 a = 1/2。",
                  B: "錯誤原因：移項時常數 7 - 5 誤算為 5 - 7 = -2，導致解出 a = -1/2。",
                  C: "錯誤原因：誤將 x² - ax + 3 中的 -ax 漏掉負號或代錯 2² 造成 2a = 2 得 a = 1。",
                  D: "錯誤原因：僅解得 4a = 2 後忘記除以 4，誤將分子 2 當作答案。"
                }
              }
            },
            {
              id: "m3-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "設多項式函數 f(x) = x³ - 3x - 1，根據勘根定理與函數性質，下列哪一個開區間內「必定」存在方程式 f(x) = 0 的實根？",
              options: [
                { label: "A", text: "(0, 1)" },
                { label: "B", text: "(2, 3)" },
                { label: "C", text: "(-3, -2)" },
                { label: "D", text: "(1, 2)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：多項式函數處處連續，依序計算各端點函數值。",
                  "步驟 2：f(-3) = -19、f(-2) = -3、f(0) = -1、f(1) = -3、f(2) = 1、f(3) = 17。",
                  "步驟 3：檢驗各區間端點乘積：僅 (1, 2) 滿足 f(1)·f(2) = (-3)(1) = -3 < 0。",
                  "步驟 4：由勘根定理得知，開區間 (1, 2) 內必存在至少一個實根（事實上另兩根在 (-2,-1) 與 (-1,0)）。"
                ],
                conceptBasis: "勘根定理：連續函數在閉區間 [a, b] 兩端異號（f(a)f(b) < 0）時，(a, b) 內必有實根。",
                optionAnalysis: {
                  A: "錯誤原因：f(0) = -1 < 0 且 f(1) = -3 < 0，且 f'(x) = 3x² - 3 ≤ 0 在 [0,1] 遞減，此區間恆負無實根。",
                  B: "錯誤原因：f(2) = 1 > 0 且 f(3) = 17 > 0，此區間嚴格遞增且恆正，無實根。",
                  C: "錯誤原因：f(-3) = -19 < 0 且 f(-2) = -3 < 0，此區間嚴格遞增但尚未達 0，無實根。",
                  D: "正確原因：f(1) = -3 < 0 且 f(2) = 1 > 0，端點異號故 (1, 2) 內必有實根。"
                }
              }
            },
            {
              id: "m3-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科進階",
              stem: "已知極限 lim(x→∞) [√(4x² + ax + 1) - 2x] = 3，求實數 a 之值為何？",
              options: [
                { label: "A", text: "6" },
                { label: "B", text: "12" },
                { label: "C", text: "24" },
                { label: "D", text: "3" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：此為 ∞ - ∞ 不定型，將原式分子有理化，上下同乘 [√(4x² + ax + 1) + 2x]。",
                  "步驟 2：化簡得 (4x² + ax + 1 - 4x²) / [√(4x² + ax + 1) + 2x] = (ax + 1) / [√(4x² + ax + 1) + 2x]。",
                  "步驟 3：因 x → +∞（x > 0），分子分母同除以 x 得 (a + 1/x) / [√(4 + a/x + 1/x²) + 2]。",
                  "步驟 4：取極限得 a / (√4 + 2) = a / 4 = 3，解得 a = 12。"
                ],
                conceptBasis: "根式 ∞ - ∞ 不定型的有理化技巧與最高次項係數比較。",
                optionAnalysis: {
                  A: "錯誤原因：分母漏加後面那項 + 2x（只寫成 a/2 = 3），誤解出 a = 6。",
                  B: "正確原因：有理化後分母首項為 √4 + 2 = 4，由 a/4 = 3 解得 a = 12。",
                  C: "錯誤原因：誤將分母 √4 當成 4 並計算 4 + 4 = 8，得 a/8 = 3 ⇒ a = 24。",
                  D: "錯誤原因：直接將 √(4x² + ax + 1) 錯拆成 2x + a 而誤認為極限就是 a = 3。"
                }
              }
            },
            {
              id: "m3-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "利用重要三角極限 lim(θ→0) (sin θ)/θ = 1，求 lim(x→0) [1 - cos(4x)] / [x sin(2x)] 之值為何？",
              options: [
                { label: "A", text: "1" },
                { label: "B", text: "2" },
                { label: "C", text: "4" },
                { label: "D", text: "8" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：利用半角／倍角恆等式 1 - cos(4x) = 2 sin²(2x)。",
                  "步驟 2：將原式改寫並約去一個 sin(2x)（當 x → 0 且 x ≠ 0 時 sin(2x) ≠ 0）：2 sin²(2x) / [x sin(2x)] = 2 sin(2x) / x。",
                  "步驟 3：配湊分母成 2x：2 · 2 · [sin(2x) / (2x)] = 4 · [sin(2x) / (2x)]。",
                  "步驟 4：令 θ = 2x → 0，得極限 4 × 1 = 4。"
                ],
                conceptBasis: "重要三角極限 lim(θ→0) (sin θ)/θ = 1、倍角公式 1 - cos(2α) = 2sin²α（或等價無窮小 1 - cos(4x) ~ 8x²）。",
                optionAnalysis: {
                  A: "錯誤原因：直接把 4x / (2x) 錯套成 1 或將兩個係數錯誤對消得 1。",
                  B: "錯誤原因：在 1 - cos(4x) = 2sin²(2x) 漏寫係數 2，或約分後忘記再乘以配湊因子 2 而得 2。",
                  C: "正確原因：化簡為 4 · [sin(2x)/(2x)]，當 x → 0 時極限為 4（亦可由 8x² / 2x² = 4 驗算）。",
                  D: "錯誤原因：只算出分子的等價無窮小 8x² 卻忘記除以分母 sin(2x) 的係數 2，誤答 8。"
                }
              }
            }
          ]
        },
        {
          id: "m3-1-u2",
          gradeId: "m3",
          gradeLabel: "高三",
          semesterId: "m3-1",
          semesterLabel: "三上",
          bookLabel: "選修數甲（上）",
          track: "數甲・數乙交集",
          code: "Ch2",
          title: "微分及其應用",
          subtitle: "導數定義與切線斜率、微分公式與連鎖律、極值凹凸性與最佳化應用",
          examTags: ["分科必考", "數甲數乙交集", "函數圖形分析"],
          summary:
            "從割線逼近切線建立導數概念，熟練多項式與合成函數微分法則，並透過一階與二階導數精準描繪函數升降、極值、凹凸性、反曲點及求解最佳化問題。",
          lessons: {
            basic: {
              focus: "理解導數作為瞬時變化率與切線斜率的定義，熟練冪次律、乘積律、商律與連鎖律",
              keyPoints: [
                {
                  heading: "導數定義與割線逼近切線",
                  content:
                    "函數 f(x) 在 x = a 處的導數 f'(a) 定義為差商極限 lim(h→0) [f(a+h) - f(a)]/h（等價於 lim(x→a) [f(x) - f(a)]/(x - a)）。幾何上代表動點 Q(a+h, f(a+h)) 沿曲線逼近定點 P(a, f(a)) 時，割線 PQ 斜率的極限，即點 P 處的切線斜率。注意：在 x = a 可微必連續，但連續不一定可微（如尖點 y = |x| 在 x = 0）。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><mi>a</mi><mo>)</mo><mo>=</mo><munder><mo>lim</mo><mrow><mi>h</mi><mo>→</mo><mn>0</mn></mrow></munder><mfrac><mrow><mi>f</mi><mo>(</mo><mi>a</mi><mo>+</mo><mi>h</mi><mo>)</mo><mo>-</mo><mi>f</mi><mo>(</mo><mi>a</mi><mo>)</mo></mrow><mi>h</mi></mfrac><mo>=</mo><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mi>a</mi></mrow></munder><mfrac><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>-</mo><mi>f</mi><mo>(</mo><mi>a</mi><mo>)</mo></mrow><mrow><mi>x</mi><mo>-</mo><mi>a</mi></mrow></mfrac></mrow></math>",
                  svgCaption: "當 h → 0 時，動點 Q 沿曲線逼近定點 P，割線 PQ 收斂為切線",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"割線隨h趨近於0逼近曲線切線幾何圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u2-d1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker><marker id=\"m3u2-d1-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"196\" x2=\"306\" y2=\"196\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u2-d1-arr)\"/><line x1=\"46\" y1=\"196\" x2=\"46\" y2=\"42\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u2-d1-arr)\"/><path d=\"M 62 184 Q 178 164, 274 58\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.6\"/><line x1=\"84\" y1=\"196\" x2=\"268\" y2=\"58\" stroke=\"#94a3b8\" stroke-width=\"1.6\" stroke-dasharray=\"5,3\"/><line x1=\"74\" y1=\"190\" x2=\"262\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><line x1=\"134\" y1=\"160\" x2=\"134\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><line x1=\"244\" y1=\"76\" x2=\"244\" y2=\"196\" stroke=\"#64748b\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><line x1=\"134\" y1=\"160\" x2=\"244\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><line x1=\"244\" y1=\"76\" x2=\"244\" y2=\"160\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><path d=\"M 232 94 Q 196 130, 152 152\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\" marker-end=\"url(#m3u2-d1-b)\"/><circle cx=\"134\" cy=\"160\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/><circle cx=\"244\" cy=\"76\" r=\"4.5\" fill=\"#2563eb\" stroke=\"#ffffff\" stroke-width=\"1.4\"/><rect x=\"316\" y=\"52\" width=\"148\" height=\"150\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/><text x=\"134\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">a</text><text x=\"244\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#2563eb\">a + h</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">導數的幾何意義：割線 PQ 逼近切線</text><text x=\"122\" y=\"152\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">P(a, f(a))</text><text x=\"236\" y=\"68\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">Q</text><text x=\"189\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1d4ed8\">Δx = h</text><text x=\"272\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1d4ed8\">Δy</text><text x=\"186\" y=\"114\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#2563eb\">h → 0</text><text x=\"390\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">變化率轉化</text><text x=\"390\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">虛線：割線斜率</text><text x=\"390\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">Δy / Δx（平均）</text><text x=\"390\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">紅線：切線斜率</text><text x=\"390\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">f'(a)（瞬時）</text><text x=\"390\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">可微必連續，反之未必</text></g></svg>"
                },
                {
                  heading: "基本微分法則與連鎖律（Chain Rule）",
                  content:
                    "冪次律：(xⁿ)' = nxⁿ⁻¹；乘積律：(fg)' = f'g + fg'；商律：(f/g)' = (f'g - fg')/g²。遇到合成函數 y = f(g(x)) 時，必須使用連鎖律：先對外層函數微分（內層照抄），再乘上內層函數的導數 g'(x)，即 dy/dx = (dy/du)·(du/dx)。常見易錯點是微分 [g(x)]ⁿ 時忘記補乘 g'(x)。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mi>f</mi><mo>(</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>)</mo><mo>=</mo><msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>)</mo><mo>·</mo><msup><mi>g</mi><mo>′</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>=</mo><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>u</mi></mrow></mfrac><mo>·</mo><mfrac><mrow><mi>d</mi><mi>u</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac></mrow></math>",
                  svgCaption: "連鎖律（Chain Rule）傳遞鏈：自變數 x 經 u = g(x) 傳遞至 y = f(u)",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"合成函數微分連鎖律變化率相乘示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u2-d2-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#4f46e5\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"26\" y=\"72\" width=\"96\" height=\"64\" rx=\"10\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><rect x=\"192\" y=\"72\" width=\"96\" height=\"64\" rx=\"10\" fill=\"#e0e7ff\" stroke=\"#4f46e5\" stroke-width=\"1.8\"/><rect x=\"358\" y=\"72\" width=\"96\" height=\"64\" rx=\"10\" fill=\"#ede9fe\" stroke=\"#7c3aed\" stroke-width=\"1.8\"/><line x1=\"124\" y1=\"104\" x2=\"188\" y2=\"104\" stroke=\"#4f46e5\" stroke-width=\"2.4\" marker-end=\"url(#m3u2-d2-arr)\"/><line x1=\"290\" y1=\"104\" x2=\"354\" y2=\"104\" stroke=\"#4f46e5\" stroke-width=\"2.4\" marker-end=\"url(#m3u2-d2-arr)\"/><rect x=\"42\" y=\"158\" width=\"396\" height=\"60\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#10b981\" stroke-width=\"1.5\"/><text x=\"74\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#1e3a8a\">輸入 x</text><text x=\"240\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#3730a3\">u = g(x)</text><text x=\"406\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#5b21b6\">y = f(u)</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">連鎖律（Chain Rule）：外層微分 × 內層微分</text><text x=\"74\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">微調 dx</text><text x=\"240\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">內層函數</text><text x=\"406\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">外層輸出</text><text x=\"156\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">× g'(x)</text><text x=\"156\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">du / dx</text><text x=\"322\" y=\"92\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">× f'(u)</text><text x=\"322\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">dy / du</text><text x=\"240\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">範例：[(x² - 1)³]' = 3(x² - 1)² · (2x) = 6x(x² - 1)²</text><text x=\"240\" y=\"204\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">口訣：先剝外殼（內層照抄），再補乘內層導數！</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『乘積前微後不微加前不微後微；商律分母平方放底下；合成函數必補乘內層微分。』"
            },
            standard: {
              focus: "以一階導數判斷遞增遞減與相對極值，以二階導數判斷凹凸性與反曲點，並求解幾何最佳化",
              keyPoints: [
                {
                  heading: "一階導數判別遞增遞減與相對極值",
                  content:
                    "在區間內 f'(x) > 0 則函數嚴格遞增，f'(x) < 0 則嚴格遞減。若 x = c 為可微函數的相對極值點，必有 f'(c) = 0（臨界點）；但反之不成立（如 y = x³ 在 x = 0 有 f'(0) = 0 卻非極值）。判定極值的充要條件為 f'(x) 在 c 左右兩側變號：左正右負為相對極大值，左負右正為相對極小值。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo><mo>：</mo><mo>+</mo><mo>→</mo><mn>0</mn><mo>→</mo><mo>-</mo><mspace width=\"0.4em\"/><mo>(</mo><mo>極大</mo><mo>)</mo><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mo>-</mo><mo>→</mo><mn>0</mn><mo>→</mo><mo>+</mo><mspace width=\"0.4em\"/><mo>(</mo><mo>極小</mo><mo>)</mo></mrow></math>",
                  svgCaption: "三次函數 f(x) 與一階導數 f'(x) 正負號切換對應極大與極小值",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"一階導數正負號變化判別函數遞增遞減與相對極值圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u2-d3-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"48\" y=\"52\" width=\"76\" height=\"140\" fill=\"#ecfdf5\" opacity=\"0.6\"/><rect x=\"124\" y=\"52\" width=\"108\" height=\"140\" fill=\"#fef2f2\" opacity=\"0.6\"/><rect x=\"232\" y=\"52\" width=\"76\" height=\"140\" fill=\"#ecfdf5\" opacity=\"0.6\"/><line x1=\"42\" y1=\"192\" x2=\"314\" y2=\"192\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u2-d3-arr)\"/><line x1=\"124\" y1=\"86\" x2=\"124\" y2=\"192\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"232\" y1=\"156\" x2=\"232\" y2=\"192\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><path d=\"M 56 178 C 82 142, 98 86, 124 86 C 156 86, 200 156, 232 156 C 258 156, 276 112, 298 68\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.8\"/><line x1=\"96\" y1=\"86\" x2=\"152\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"204\" y1=\"156\" x2=\"260\" y2=\"156\" stroke=\"#059669\" stroke-width=\"2\"/><circle cx=\"124\" cy=\"86\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/><circle cx=\"232\" cy=\"156\" r=\"4.5\" fill=\"#059669\" stroke=\"#ffffff\" stroke-width=\"1.4\"/><rect x=\"324\" y=\"52\" width=\"140\" height=\"150\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/><text x=\"124\" y=\"208\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">x₁</text><text x=\"232\" y=\"208\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#059669\">x₂</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">一階導數符號表：遞增遞減與相對極值判別</text><text x=\"86\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">f' &gt; 0 ↗</text><text x=\"178\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">f' &lt; 0 ↘</text><text x=\"270\" y=\"70\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">f' &gt; 0 ↗</text><text x=\"124\" y=\"106\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">相對極大</text><text x=\"232\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">相對極小</text><text x=\"394\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#0f172a\">極值檢驗流程</text><text x=\"394\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">1. 解 f'(x) = 0</text><text x=\"394\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">2. 檢驗左右正負</text><text x=\"394\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">+ 變 - ⇒ 極大值</text><text x=\"394\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#059669\">- 變 + ⇒ 極小值</text><text x=\"394\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#64748b\">閉區間再比端點值</text></g></svg>"
                },
                {
                  heading: "二階導數、凹凸性與反曲點",
                  content:
                    "f''(x) > 0 表示切線斜率遞增，曲線凹口向上（圖形在切線上方）；f''(x) < 0 表示切線斜率遞減，曲線凹口向下（圖形在切線下方）。曲線凹凸性發生改變的點稱為反曲點（f''(x) 由正變負或由負變正），且在反曲點處切線會穿過曲線本身。二階導數檢驗法：若 f'(c) = 0 且 f''(c) < 0 為相對極大；f''(c) > 0 為相對極小。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msup><mi>f</mi><mrow><mo>′</mo><mo>′</mo></mrow></msup><mo>(</mo><mi>x</mi><mo>)</mo><mo>&gt;</mo><mn>0</mn><mo>⇒</mo><mo>凹向上</mo><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><msup><mi>f</mi><mrow><mo>′</mo><mo>′</mo></mrow></msup><mo>(</mo><mi>x</mi><mo>)</mo><mo>&lt;</mo><mn>0</mn><mo>⇒</mo><mo>凹向下</mo></mrow></math>",
                  svgCaption: "反曲點處凹凸性翻轉（f'' 變號）且切線直接穿越曲線本體",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"二階導數判別函數凹向下與凹向上及反曲點切線穿過曲線圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"40\" y=\"52\" width=\"136\" height=\"150\" fill=\"#fef2f2\" opacity=\"0.6\"/><rect x=\"176\" y=\"52\" width=\"136\" height=\"150\" fill=\"#eff6ff\" opacity=\"0.6\"/><line x1=\"176\" y1=\"52\" x2=\"176\" y2=\"206\" stroke=\"#7c3aed\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><path d=\"M 52 178 C 82 88, 126 76, 176 128 C 226 180, 270 168, 300 78\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"122\" y1=\"74\" x2=\"230\" y2=\"182\" stroke=\"#7c3aed\" stroke-width=\"2\"/><circle cx=\"176\" cy=\"128\" r=\"5\" fill=\"#7c3aed\" stroke=\"#ffffff\" stroke-width=\"1.5\"/><rect x=\"324\" y=\"52\" width=\"140\" height=\"154\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">二階導數凹凸性與反曲點幾何特徵</text><text x=\"108\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">凹向下 (f'' &lt; 0)</text><text x=\"244\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">凹向上 (f'' &gt; 0)</text><text x=\"108\" y=\"194\" text-anchor=\"middle\" font-size=\"10\" fill=\"#991b1b\">圖形在切線下方</text><text x=\"244\" y=\"194\" text-anchor=\"middle\" font-size=\"10\" fill=\"#1e40af\">圖形在切線上方</text><text x=\"176\" y=\"218\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#6d28d9\">反曲點（切線穿過曲線）</text><text x=\"394\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#5b21b6\">三次函數對稱性</text><text x=\"394\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">反曲點即對稱中心</text><text x=\"394\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#6d28d9\">x = -b / (3a)</text><text x=\"394\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">二階判別極值：</text><text x=\"394\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" fill=\"#b91c1c\">f'=0, f''&lt;0 ⇒ 極大</text><text x=\"394\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1d4ed8\">f'=0, f''&gt;0 ⇒ 極小</text></g></svg>"
                }
              ],
              examTrend:
                "分科測驗與數甲數乙常考「過曲線外一點求切線條數」、「結合反曲點對稱性求三次函數係數」、「無蓋盒／圓柱罐最佳化極值問題」，以及「由 f'(x) 圖形反推原函數 f(x) 的極值與反曲點位置」。"
            },
            advanced: {
              focus: "掌握過曲線外一點求切線之參數法、均值定理與隱函數微分技巧",
              keyPoints: [
                {
                  heading: "均值定理（MVT）與過曲線外一點切線求法",
                  content:
                    "若 f(x) 在 [a, b] 連續且在 (a, b) 可微，則必存在 c ∈ (a, b) 使得 f'(c) = [f(b) - f(a)]/(b - a)，幾何上即區間內至少有一點的切線平行於兩端點連線（割線）。此外，求過曲線外一點 P(x₀, y₀) 的切線時，務必先假設未知切點 (t, f(t))，寫出切線方程式 y - f(t) = f'(t)(x - t) 後再代入 P 點解 t，切勿直接把 x₀ 代入 f'(x)！",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><mi>c</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>f</mi><mo>(</mo><mi>b</mi><mo>)</mo><mo>-</mo><mi>f</mi><mo>(</mo><mi>a</mi><mo>)</mo></mrow><mrow><mi>b</mi><mo>-</mo><mi>a</mi></mrow></mfrac><mspace width=\"0.8em\"/><mo>(</mo><mi>a</mi><mo>&lt;</mo><mi>c</mi><mo>&lt;</mo><mi>b</mi><mo>)</mo></mrow></math>",
                  isExtended: false,
                  svgCaption: "均值定理：在區間 (a, b) 內必存在切點 c，其切線與端點割線 AB 平行",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"微分均值定理割線AB與區間內點c切線平行示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u2-d5-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"196\" x2=\"306\" y2=\"196\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u2-d5-arr)\"/><line x1=\"46\" y1=\"196\" x2=\"46\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u2-d5-arr)\"/><path d=\"M 76 168 C 122 86, 206 68, 274 98\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.6\"/><line x1=\"76\" y1=\"168\" x2=\"274\" y2=\"98\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><line x1=\"104\" y1=\"113\" x2=\"234\" y2=\"67\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><line x1=\"76\" y1=\"168\" x2=\"76\" y2=\"196\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><line x1=\"169\" y1=\"90\" x2=\"169\" y2=\"196\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"274\" y1=\"98\" x2=\"274\" y2=\"196\" stroke=\"#94a3b8\" stroke-width=\"1.1\" stroke-dasharray=\"3,3\"/><circle cx=\"76\" cy=\"168\" r=\"4.5\" fill=\"#2563eb\"/><circle cx=\"274\" cy=\"98\" r=\"4.5\" fill=\"#2563eb\"/><circle cx=\"169\" cy=\"90\" r=\"4.5\" fill=\"#dc2626\" stroke=\"#ffffff\" stroke-width=\"1.4\"/><rect x=\"316\" y=\"52\" width=\"148\" height=\"150\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.4\"/><text x=\"76\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">a</text><text x=\"169\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">c</text><text x=\"274\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">b</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">均值定理（MVT）：必有一點切線平行於端點割線</text><text x=\"66\" y=\"160\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">A</text><text x=\"286\" y=\"96\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">B</text><text x=\"169\" y=\"74\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">切線 ∥ AB</text><text x=\"196\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">割線 AB</text><text x=\"390\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">定理條件與應用</text><text x=\"390\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">1. [a, b] 連續</text><text x=\"390\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">2. (a, b) 可微</text><text x=\"390\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">平均速率＝某刻瞬時</text><text x=\"390\" y=\"172\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">特例 f(a)=f(b)</text><text x=\"390\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">即羅爾定理 f'(c)=0</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "隱函數微分法與羅必達法則（L'Hôpital's Rule）",
                  content:
                    "當方程式 F(x, y) = 0 不易解成顯函數 y = f(x) 時（如圓、橢圓、斜交二次曲線），將 y 視為 x 的函數，兩邊同時對 x 微分並善用連鎖律 d(yⁿ)/dx = nyⁿ⁻¹·(dy/dx)，即可直接解出切線斜率 dy/dx。另對 0/0 或 ∞/∞ 型極限，若 lim f'(x)/g'(x) 存在，羅必達法則指出 lim f(x)/g(x) = lim f'(x)/g'(x)。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mo>(</mo><msup><mi>y</mi><mi>n</mi></msup><mo>)</mo><mo>=</mo><mi>n</mi><msup><mi>y</mi><mrow><mi>n</mi><mo>-</mo><mn>1</mn></mrow></msup><mfrac><mrow><mi>d</mi><mi>y</mi></mrow><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mi>a</mi></mrow></munder><mfrac><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow><mrow><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo></mrow></mfrac><mo>=</mo><munder><mo>lim</mo><mrow><mi>x</mi><mo>→</mo><mi>a</mi></mrow></munder><mfrac><mrow><msup><mi>f</mi><mo>′</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo></mrow><mrow><msup><mi>g</mi><mo>′</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo></mrow></mfrac></mrow></math>"
                }
              ]
            }
          },
          confusions: [
            {
              title: "臨界點 f'(c) = 0 與反曲點 f''(c) = 0 的「必要非充分」陷阱",
              compareTable: {
                headers: ["比較維度", "相對極值點判別", "反曲點判別"],
                rows: [
                  ["必要條件（可微）", "f'(c) = 0", "f''(c) = 0"],
                  ["充要條件", "f'(x) 在 c 左右兩側異號", "f''(x) 在 c 左右兩側異號"],
                  ["經典反例", "f(x) = x³ 在 x = 0：f'(0)=0 但無極值", "f(x) = x⁴ 在 x = 0：f''(0)=0 但恆凹向上非反曲點"]
                ]
              },
              trapAlert: "看到 f'(c) = 0 不可直接宣稱極值，看到 f''(c) = 0 也不可直接宣稱反曲點！務必檢查導函數在該點兩側是否真正變號。"
            },
            {
              title: "切線題「在曲線上一點」vs「過曲線外一點」",
              compareTable: {
                headers: ["題目敘述", "在曲線上點 P(a, f(a)) 的切線", "過曲線外點 P(x₀, y₀) 的切線"],
                rows: [
                  ["點 P 的身分", "就是切點（代入曲線必成立）", "不是切點（切點未知，須假設為 (t, f(t))）"],
                  ["斜率求法", "直接計算 m = f'(a)", "以斜率 f'(t) 寫切線，代入 P 解出 t"],
                  ["常見條數", "唯一一條切線", "依曲線次數可能 1～3 條（如三次曲線）"]
                ]
              },
              trapAlert: "做切線題第一步永遠是「把點代入原函數檢查是否在曲線上」！若不在曲線上卻直接算 f'(x₀)，整題會全錯。"
            }
          ],
          questions: [
            {
              id: "m3-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "設可微函數 f(x) 滿足 f'(2) = 5，求極限 lim(h→0) [f(2 + 3h) - f(2 - h)] / (2h) 之值為何？",
              options: [
                { label: "A", text: "10" },
                { label: "B", text: "5" },
                { label: "C", text: "15/2" },
                { label: "D", text: "20" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：分子補減並加回 f(2)：[f(2 + 3h) - f(2)] - [f(2 - h) - f(2)]。",
                  "步驟 2：拆分成兩個導數定義極限：(3/2)·[f(2+3h)-f(2)]/(3h) + (1/2)·[f(2-h)-f(2)]/(-h)。",
                  "步驟 3：當 h → 0 時，原式收斂於 (3/2)f'(2) + (1/2)f'(2) = 2f'(2) = 2 × 5 = 10。"
                ],
                conceptBasis: "導數定義 lim(Δx→0) [f(a + Δx) - f(a)] / Δx = f'(a) 與係數配湊。",
                optionAnalysis: {
                  A: "正確原因：分子兩點橫坐標差為 (2+3h) - (2-h) = 4h，除以分母 2h 得係數 2，故 2f'(2) = 10。",
                  B: "錯誤原因：誤將分子兩項相減算成 3h - h = 2h（忽略負負得正），得到 (2h/2h)f'(2) = 5。",
                  C: "錯誤原因：只考慮第一項 f(2+3h) 的係數 3/2，忘記處理 -f(2-h) 項而算出 15/2。",
                  D: "錯誤原因：算出橫坐標差 4h 後忘記除以分母的 2，誤算出 4f'(2) = 20。"
                }
              }
            },
            {
              id: "m3-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "求曲線 y = x³ - 2x² + 3 在其上一點 (2, 3) 處的切線方程式為何？",
              options: [
                { label: "A", text: "y = 4x + 5" },
                { label: "B", text: "y = 8x - 13" },
                { label: "C", text: "y = 4x - 5" },
                { label: "D", text: "y = 2x - 1" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：確認 (2, 3) 在曲線上：2³ - 2(2²) + 3 = 8 - 8 + 3 = 3，故為切點。",
                  "步驟 2：求導函數 y' = 3x² - 4x，代入 x = 2 得切線斜率 m = 3(4) - 4(2) = 4。",
                  "步驟 3：由點斜式得 y - 3 = 4(x - 2)，整理為 y = 4x - 5。"
                ],
                conceptBasis: "多項式微分公式與切線點斜式方程式 y - f(a) = f'(a)(x - a)。",
                optionAnalysis: {
                  A: "錯誤原因：整理點斜式 y - 3 = 4x - 8 時移項符號寫錯，算成 -3 + 8 = +5。",
                  B: "錯誤原因：微分 -2x² 時漏乘係數 2（誤微成 -2x），得出錯誤斜率 12 - 4 = 8。",
                  C: "正確原因：切線斜率 y'(2) = 4，過 (2, 3) 之直線為 y = 4x - 5。",
                  D: "錯誤原因：微分 x³ 漏掉次方係數或誤算 y'(2) = 2 而得 y = 2x - 1。"
                }
              }
            },
            {
              id: "m3-1-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "設函數 f(x) = (x² - 1)³，利用連鎖律求導數值 f'(2) 為何？",
              options: [
                { label: "A", text: "27" },
                { label: "B", text: "108" },
                { label: "C", text: "54" },
                { label: "D", text: "162" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：將 f(x) 視為外層 u³ 與內層 u = x² - 1 之合成函數。",
                  "步驟 2：由連鎖律微分：f'(x) = 3(x² - 1)² · (x² - 1)' = 3(x² - 1)² · (2x) = 6x(x² - 1)²。",
                  "步驟 3：代入 x = 2 得 f'(2) = 6(2)(4 - 1)² = 12 × 9 = 108。"
                ],
                conceptBasis: "合成函數微分連鎖律 [(g(x))ⁿ]' = n[g(x)]ⁿ⁻¹ · g'(x)。",
                optionAnalysis: {
                  A: "錯誤原因：忘記使用連鎖律補乘內層微分 2x，僅計算 3(2² - 1)² = 27。",
                  B: "正確原因：f'(x) = 6x(x² - 1)²，代入 x = 2 得 12 × 9 = 108。",
                  C: "錯誤原因：內層微分 (x² - 1)' 漏寫係數 2（只乘以 x），算成 3(2)(9) = 54。",
                  D: "錯誤原因：誤將 (x² - 1)³ 降次時仍保留 3 次方再計算係數，導致數值放大為 162。"
                }
              }
            },
            {
              id: "m3-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "設三次函數 f(x) = x³ - 3x² - 9x + 5，求此函數的相對極大值與相對極小值之差（極大值減極小值）為何？",
              options: [
                { label: "A", text: "12" },
                { label: "B", text: "22" },
                { label: "C", text: "27" },
                { label: "D", text: "32" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：求一階導數 f'(x) = 3x² - 6x - 9 = 3(x - 3)(x + 1)，令 f'(x) = 0 得臨界點 x = -1, 3。",
                  "步驟 2：由二階導數 f''(x) = 6x - 6 判別：f''(-1) = -12 < 0 為極大點；f''(3) = 12 > 0 為極小點。",
                  "步驟 3：代入原函數：極大值 f(-1) = -1 - 3 + 9 + 5 = 10；極小值 f(3) = 27 - 27 - 27 + 5 = -22。",
                  "步驟 4：兩者相減得 10 - (-22) = 32。"
                ],
                conceptBasis: "一階導數求臨界點與二階導數極值判別法。",
                optionAnalysis: {
                  A: "錯誤原因：計算 10 - (-22) 時漏掉負號，誤算成 |10 - 22| = 12。",
                  B: "錯誤原因：只算出極小值的絕對值 22，忘記加上極大值 10。",
                  C: "錯誤原因：代入 f(-1) 時常數項 +5 與 -9(-1) 符號算錯，得到極大值 5 而算出 5 - (-22) = 27。",
                  D: "正確原因：極大值 f(-1) = 10，極小值 f(3) = -22，差值為 10 - (-22) = 32。"
                }
              }
            },
            {
              id: "m3-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "設三次函數 f(x) = x³ - 6x² + 9x + 2，求此函數圖形的反曲點坐標與在反曲點處的切線斜率分別為何？",
              options: [
                { label: "A", text: "反曲點 (2, 4)，切線斜率 3" },
                { label: "B", text: "反曲點 (2, 4)，切線斜率 -3" },
                { label: "C", text: "反曲點 (2, 0)，切線斜率 -3" },
                { label: "D", text: "反曲點 (1, 6)，切線斜率 0" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：求一階與二階導數：f'(x) = 3x² - 12x + 9，f''(x) = 6x - 12。",
                  "步驟 2：令 f''(x) = 0 得 x = 2，且 x < 2 時 f'' < 0、x > 2 時 f'' > 0，故 x = 2 為反曲點。",
                  "步驟 3：計算反曲點縱坐標 f(2) = 8 - 24 + 18 + 2 = 4，即反曲點為 (2, 4)。",
                  "步驟 4：反曲點切線斜率為 f'(2) = 3(4) - 12(2) + 9 = -3。"
                ],
                conceptBasis: "二階導數變號求反曲點，及反曲點切線斜率為 f'(x₀)（亦為三次函數斜率極值）。",
                optionAnalysis: {
                  A: "錯誤原因：計算 f'(2) = 12 - 24 + 9 時將負號遺漏，誤答為正斜率 3。",
                  B: "正確原因：f''(2) = 0 且兩側變號，反曲點為 (2, 4)，切線斜率 f'(2) = -3。",
                  C: "錯誤原因：計算 f(2) 時將常數項與 18 抵消錯誤，誤以為反曲點落在 x 軸上 (2, 0)。",
                  D: "錯誤原因：誤將極大點 x = 1（f'(1) = 0）當作反曲點。"
                }
              }
            },
            {
              id: "m3-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "將一張邊長為 12 公分的正方形厚紙板，從四個角落各剪去一個邊長為 x 公分的小正方形後，向上摺起製成一個無蓋長方體盒子。此盒子所能達到的最大容積為多少立方公分？",
              options: [
                { label: "A", text: "128" },
                { label: "B", text: "144" },
                { label: "C", text: "108" },
                { label: "D", text: "216" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：摺成無蓋盒後，底面為邊長 (12 - 2x) 公分的正方形、高為 x 公分，定義域為 0 < x < 6。",
                  "步驟 2：容積函數 V(x) = x(12 - 2x)² = 4x³ - 48x² + 144x。",
                  "步驟 3：求導數 V'(x) = 12x² - 96x + 144 = 12(x - 2)(x - 6) = 0，在 (0, 6) 內唯一臨界點為 x = 2。",
                  "步驟 4：檢驗 x < 2 時 V' > 0、x > 2 時 V' < 0，故 x = 2 得最大容積 V(2) = 2 × (12 - 4)² = 128。"
                ],
                conceptBasis: "微分最佳化問題：依幾何限制定出定義域，再以一階導數求開區間極大值。",
                optionAnalysis: {
                  A: "正確原因：剪去邊長 x = 2 公分時，底面 8×8、高 2，容積達最大 128 立方公分。",
                  B: "錯誤原因：誤將底面邊長寫成 12 - x（忘記兩側各剪一個 x），或直接用 12×12 估算得 144。",
                  C: "錯誤原因：誤以為切去邊長 x = 3（總邊長 1/4）最大，代入得 3 × 6² = 108。",
                  D: "錯誤原因：未考慮容積與高度制約，直接套用邊長 6 的立方 6³ = 216。"
                }
              }
            },
            {
              id: "m3-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科進階",
              stem: "過曲線外一點 P(0, -2) 作三次曲線 y = x³ 的切線，則此切線與曲線的切點坐標為何？",
              options: [
                { label: "A", text: "(-1, -1)" },
                { label: "B", text: "(2, 8)" },
                { label: "C", text: "(0, 0)" },
                { label: "D", text: "(1, 1)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：因 0³ ≠ -2，點 P(0, -2) 不在曲線上，故先設未知切點為 Q(t, t³)。",
                  "步驟 2：曲線在 Q 處的切線斜率為 y'(t) = 3t²，切線方程式為 y - t³ = 3t²(x - t)，即 y = 3t²x - 2t³。",
                  "步驟 3：將切線所過點 P(0, -2) 代入：-2 = 3t²(0) - 2t³ ⇒ t³ = 1。",
                  "步驟 4：唯一實數解為 t = 1，故切點坐標為 (1, 1)（切線為 y = 3x - 2）。"
                ],
                conceptBasis: "過曲線外一點求切線的參數假設法：設切點 (t, f(t)) 再回代外點解 t。",
                optionAnalysis: {
                  A: "錯誤原因：解 t³ = 1 時誤將負號帶入寫成 t³ = -1 而得 (-1, -1)。",
                  B: "錯誤原因：誤以為切點在 x = 2，代入得切線 y = 12x - 16，不過 (0, -2)。",
                  C: "錯誤原因：直接拿 P 點的橫坐標 x = 0 當成切點橫坐標，違反點不在曲線上的前提。",
                  D: "正確原因：由 -2 = -2t³ 解得唯一實根 t = 1，切點為 (1, 1)。"
                }
              }
            },
            {
              id: "m3-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "設平面曲線滿足隱函數方程式 x² + xy + y² = 7，求此曲線在點 (1, 2) 處的切線斜率 dy/dx 為何？",
              options: [
                { label: "A", text: "-2/5" },
                { label: "B", text: "4/5" },
                { label: "C", text: "-4/5" },
                { label: "D", text: "-3/4" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：驗證點 (1, 2) 在曲線上：1² + (1)(2) + 2² = 7，成立。",
                  "步驟 2：方程式兩邊同時對 x 進行隱函數微分（注意 xy 須用乘積律、y² 須用連鎖律）：2x + (1·y + x·dy/dx) + 2y·(dy/dx) = 0。",
                  "步驟 3：代入 x = 1, y = 2：2(1) + 2 + (1 + 4)(dy/dx) = 0 ⇒ 4 + 5(dy/dx) = 0。",
                  "步驟 4：解得 dy/dx = -4/5。"
                ],
                conceptBasis: "隱函數微分法結合乘積律與連鎖律求非顯函數曲線之切線斜率。",
                optionAnalysis: {
                  A: "錯誤原因：對 xy 微分時遺漏 y（只寫出 x·dy/dx），導致 2 + 5(dy/dx) = 0 而得 -2/5。",
                  B: "錯誤原因：移項求解 4 + 5(dy/dx) = 0 時忘記變號，算出正值 4/5。",
                  C: "正確原因：2x + y + (x + 2y)y' = 0，代入 (1, 2) 得 y' = -4/5。",
                  D: "錯誤原因：將 y² 誤微成 y·y'（漏乘 2），導致 4 + 3y' = 0 或係數顛倒得 -3/4。"
                }
              }
            }
          ]
        },
        {
          id: "m3-1-u3",
          gradeId: "m3",
          gradeLabel: "高三",
          semesterId: "m3-1",
          semesterLabel: "三上",
          bookLabel: "選修數甲（上）",
          track: "數甲・數乙交集",
          code: "Ch3",
          title: "積分及其應用",
          subtitle: "黎曼和與定積分定義、微積分基本定理、兩曲線所圍面積與旋轉體體積",
          examTags: ["分科必考", "數甲數乙交集", "幾何面積體積"],
          summary:
            "由矩形分割逼近建立黎曼和與定積分，透過微積分基本定理連結微分與積分，並靈活應用定積分計算兩曲線圍成面積及旋轉體（圓盤法／墊圈法）體積。",
          lessons: {
            basic: {
              focus: "理解黎曼和上和下和夾逼定積分的觀念，並熟練微積分基本定理進行定積分計算",
              keyPoints: [
                {
                  heading: "黎曼和（Riemann Sum）與定積分定義",
                  content:
                    "將區間 [a, b] 等分成 n 份，每份寬度 Δx = (b - a)/n，在第 k 個子區間取代表點 xₖ* 作高 f(xₖ*)，加總矩形有號面積 ∑ f(xₖ*)Δx 稱為黎曼和。當 n → ∞ 時，若上和 Uₙ 與下和 Lₙ 收斂於同一極限，該值即定義為定積分 ∫[a→b] f(x) dx。注意：x 軸下方的區域在定積分中計為負值，稱為「有號面積」。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.2em\"/><mi>d</mi><mi>x</mi><mo>=</mo><munder><mo>lim</mo><mrow><mi>n</mi><mo>→</mo><mo>∞</mo></mrow></munder><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mi>f</mi><mo>(</mo><mi>a</mi><mo>+</mo><mfrac><mrow><mi>b</mi><mo>-</mo><mi>a</mi></mrow><mi>n</mi></mfrac><mi>k</mi><mo>)</mo><mo>·</mo><mfrac><mrow><mi>b</mi><mo>-</mo><mi>a</mi></mrow><mi>n</mi></mfrac></mrow></math>",
                  svgCaption: "黎曼和矩形逼近：上和 Uₙ 與下和 Lₙ 隨分割數 n 增大共同夾逼曲線下面積",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"黎曼和下和與上和矩形逼近曲線下面積圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u3-d1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"194\" x2=\"306\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u3-d1-arr)\"/><line x1=\"46\" y1=\"194\" x2=\"46\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u3-d1-arr)\"/><rect x=\"76\" y=\"158\" width=\"42\" height=\"36\" fill=\"#93c5fd\" opacity=\"0.6\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><rect x=\"118\" y=\"138\" width=\"42\" height=\"56\" fill=\"#93c5fd\" opacity=\"0.6\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><rect x=\"160\" y=\"110\" width=\"42\" height=\"84\" fill=\"#93c5fd\" opacity=\"0.6\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><rect x=\"202\" y=\"76\" width=\"42\" height=\"118\" fill=\"#93c5fd\" opacity=\"0.6\" stroke=\"#2563eb\" stroke-width=\"1.2\"/><rect x=\"244\" y=\"58\" width=\"42\" height=\"136\" fill=\"#bfdbfe\" opacity=\"0.4\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,2\"/><path d=\"M 64 166 Q 178 134, 288 54\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.6\"/><rect x=\"316\" y=\"52\" width=\"148\" height=\"150\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/><text x=\"76\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">a</text><text x=\"160\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" fill=\"#2563eb\">xₖ</text><text x=\"286\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">b</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">黎曼和逼近：矩形總和隨 n → ∞ 收斂為定積分</text><text x=\"139\" y=\"184\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#1e3a8a\">Δx</text><text x=\"210\" y=\"64\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">y = f(x)</text><text x=\"390\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">黎曼和轉積分步驟</text><text x=\"390\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">1. 找寬度 1/n → dx</text><text x=\"390\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">2. 找位置 k/n → x</text><text x=\"390\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">3. 上下限 0 到 1</text><text x=\"390\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">Lₙ ≤ 積分 ≤ Uₙ</text><text x=\"390\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">n → ∞ 兩者誤差歸零</text></g></svg>"
                },
                {
                  heading: "微積分基本定理（FTC）第一與第二部分",
                  content:
                    "微積分基本定理揭示「微分與積分互為逆運算」：①（累積面積的導數）若 f 在區間連續且定義 A(x) = ∫[a→x] f(t) dt，則 A'(x) = f(x)；結合連鎖律，對 ∫[a→g(x)] f(t) dt 微分得 f(g(x))·g'(x)。②（牛頓—萊布尼茲公式）若 F'(x) = f(x)（F 為反導函數），則 ∫[a→b] f(x) dx = F(b) - F(a)，無需再用黎曼和硬算。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mfrac><mi>d</mi><mrow><mi>d</mi><mi>x</mi></mrow></mfrac><msubsup><mo>∫</mo><mi>a</mi><mi>x</mi></msubsup><mi>f</mi><mo>(</mo><mi>t</mi><mo>)</mo><mspace width=\"0.2em\"/><mi>d</mi><mi>t</mi><mo>=</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.2em\"/><mi>d</mi><mi>x</mi><mo>=</mo><mi>F</mi><mo>(</mo><mi>b</mi><mo>)</mo><mo>-</mo><mi>F</mi><mo>(</mo><mi>a</mi><mo>)</mo></mrow></math>",
                  svgCaption: "面積函數 A(x) 的微小增量 dA ≈ f(x)dx，揭示 A'(x) = f(x) 之核心聯繫",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"微積分基本定理累積面積增量dA等於f(x)dx圖解\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u3-d2-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"194\" x2=\"306\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u3-d2-arr)\"/><line x1=\"46\" y1=\"194\" x2=\"46\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u3-d2-arr)\"/><path d=\"M 76 194 L 76 136 C 122 106, 174 88, 224 96 L 224 194 Z\" fill=\"#dbeafe\" stroke=\"none\"/><rect x=\"224\" y=\"96\" width=\"24\" height=\"98\" fill=\"#fecaca\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><path d=\"M 62 146 C 118 106, 178 86, 286 106\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.6\"/><line x1=\"76\" y1=\"136\" x2=\"76\" y2=\"194\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><rect x=\"316\" y=\"52\" width=\"148\" height=\"150\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#86efac\" stroke-width=\"1.4\"/><text x=\"76\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">a</text><text x=\"224\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">x</text><text x=\"256\" y=\"210\" text-anchor=\"middle\" font-size=\"10\" fill=\"#b91c1c\">x+dx</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">微積分基本定理：面積累積率即函數高度 f(x)</text><text x=\"150\" y=\"150\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">累積面積 A(x)</text><text x=\"236\" y=\"84\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">dA</text><text x=\"286\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">高 f(x)</text><text x=\"390\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">微分與積分互逆</text><text x=\"390\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">細條面積 dA ≈ f(x)dx</text><text x=\"390\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">⇒ dA/dx = f(x)</text><text x=\"390\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">反導函數 F'(x) = f(x)</text><text x=\"390\" y=\"174\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">∫[a→b] f = F(b)-F(a)</text><text x=\"390\" y=\"193\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">常數 C 相減自動消去</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『黎曼和轉積分，k/n 換 x、1/n 換 dx；定積分算有號面積，求真面積記得加絕對值。』"
            },
            standard: {
              focus: "計算兩曲線圍成區域的面積（分段上下界判別）與圓盤法求旋轉體體積",
              keyPoints: [
                {
                  heading: "兩曲線所圍面積與對稱性化簡",
                  content:
                    "兩曲線 y = f(x) 與 y = g(x) 在區間 [a, b] 所圍面積為 ∫[a→b] |f(x) - g(x)| dx。實作步驟：①解聯立 f(x) = g(x) 找所有交點；②在各分段區間判斷誰在上、誰在下，以「上曲線減下曲線」積分。若積分區間關於原點對稱 [-a, a]，奇函數積分為 0，偶函數可化為 2∫[0→a] f(x) dx 大幅簡化運算。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>A</mi><mo>=</mo><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mo>|</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>-</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>|</mo><mspace width=\"0.2em\"/><mi>d</mi><mi>x</mi><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mo>拋物線割線速算：</mo><mfrac><mrow><mo>|</mo><mi>a</mi><mo>|</mo></mrow><mn>6</mn></mfrac><msup><mrow><mo>(</mo><mi>β</mi><mo>-</mo><mi>α</mi><mo>)</mo></mrow><mn>3</mn></msup></mrow></math>",
                  svgCaption: "兩曲線交點分段積分：永遠以「上曲線減下曲線」確保面積恆正",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"兩曲線所圍封閉區域面積上減下積分示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u3-d3-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"194\" x2=\"306\" y2=\"194\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u3-d3-arr)\"/><line x1=\"116\" y1=\"210\" x2=\"116\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u3-d3-arr)\"/><path d=\"M 86 154 L 258 76 Q 172 222, 86 154 Z\" fill=\"#c7d2fe\" opacity=\"0.7\"/><path d=\"M 62 114 Q 172 262, 282 48\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><line x1=\"62\" y1=\"165\" x2=\"282\" y2=\"65\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><line x1=\"172\" y1=\"115\" x2=\"172\" y2=\"178\" stroke=\"#047857\" stroke-width=\"2.4\"/><line x1=\"86\" y1=\"154\" x2=\"86\" y2=\"194\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"258\" y1=\"76\" x2=\"258\" y2=\"194\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><circle cx=\"86\" cy=\"154\" r=\"4.5\" fill=\"#0f172a\"/><circle cx=\"258\" cy=\"76\" r=\"4.5\" fill=\"#0f172a\"/><rect x=\"316\" y=\"52\" width=\"148\" height=\"150\" rx=\"10\" fill=\"#eef2ff\" stroke=\"#a5b4fc\" stroke-width=\"1.4\"/><text x=\"86\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">α</text><text x=\"258\" y=\"210\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">β</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">兩曲線圍成面積：找交點並以「上減下」積分</text><text x=\"214\" y=\"72\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">上界 g(x)</text><text x=\"226\" y=\"174\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">下界 f(x)</text><text x=\"172\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">g - f</text><text x=\"390\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#3730a3\">面積計算三步</text><text x=\"390\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">1. 解 f(x) = g(x)</text><text x=\"390\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">2. 確認上下位置</text><text x=\"390\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">3. ∫[α→β](上-下)dx</text><text x=\"390\" y=\"170\" text-anchor=\"middle\" font-size=\"10\" fill=\"#4338ca\">二次線與直線特例</text><text x=\"390\" y=\"190\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e40af\">|a|/6 · (β - α)³</text></g></svg>"
                },
                {
                  heading: "旋轉體體積：圓盤法（Disc Method）",
                  content:
                    "將連續曲線 y = f(x)（f(x) ≥ 0）在區間 [a, b] 與 x 軸所圍區域繞 x 軸旋轉一週，在位置 x 處垂直切下一薄片，其截面為半徑 R = f(x)、厚度 dx 的圓盤，微體積 dV = π[f(x)]² dx。對全區間積分即得旋轉體體積 V = π ∫[a→b] [f(x)]² dx。同理，繞 y 軸旋轉則將 x 表為 g(y) 後積分 π ∫[c→d] [g(y)]² dy。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>V</mi><mo>=</mo><mi>π</mi><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><msup><mrow><mo>[</mo><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>]</mo></mrow><mn>2</mn></msup><mspace width=\"0.2em\"/><mi>d</mi><mi>x</mi></mrow></math>",
                  svgCaption: "圓盤法：垂直於旋轉軸切片得半徑 f(x) 之薄圓盤，累加 π[f(x)]²dx 成體積",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"旋轉體體積圓盤法繞x軸切片圓盤積分示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u3-d4-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 76 132 Q 146 66, 258 66 L 258 198 Q 146 198, 76 132 Z\" fill=\"#dbeafe\" opacity=\"0.6\"/><path d=\"M 76 132 Q 146 66, 258 66\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.6\"/><path d=\"M 76 132 Q 146 198, 258 198\" fill=\"none\" stroke=\"#60a5fa\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/><ellipse cx=\"258\" cy=\"132\" rx=\"18\" ry=\"66\" fill=\"#bfdbfe\" opacity=\"0.5\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><ellipse cx=\"178\" cy=\"132\" rx=\"13\" ry=\"48\" fill=\"#fca5a5\" opacity=\"0.7\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"46\" y1=\"132\" x2=\"304\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u3-d4-arr)\"/><line x1=\"178\" y1=\"132\" x2=\"178\" y2=\"84\" stroke=\"#b91c1c\" stroke-width=\"2\"/><circle cx=\"178\" cy=\"132\" r=\"3\" fill=\"#0f172a\"/><rect x=\"316\" y=\"52\" width=\"148\" height=\"150\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.4\"/><text x=\"72\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">a</text><text x=\"258\" y=\"214\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">b</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">旋轉體體積（圓盤法）：薄圓盤截面積積分</text><text x=\"178\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">y = f(x)</text><text x=\"212\" y=\"108\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#b91c1c\">R = f(x)</text><text x=\"178\" y=\"200\" text-anchor=\"middle\" font-size=\"11\" fill=\"#dc2626\">厚 dx 圓盤</text><text x=\"390\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">圓盤法公式</text><text x=\"390\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">截面半徑 R = f(x)</text><text x=\"390\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">截面積 A(x) = πR²</text><text x=\"390\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">V = π∫[a→b] [f(x)]²dx</text><text x=\"390\" y=\"174\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">特例：圓錐、球體體積</text><text x=\"390\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">皆可由此直接推導</text></g></svg>"
                }
              ],
              examTrend:
                "分科測驗高頻考「黎曼和極限還原定積分」、「對稱區間奇偶函數秒殺定積分」、「兩曲線交點面積與中空墊圈法旋轉體體積」，以及「微積分基本定理對變上限積分求導」。"
            },
            advanced: {
              focus: "熟練中空旋轉體墊圈法（Washer Method）與代換積分法求解複合函數定積分",
              keyPoints: [
                {
                  heading: "中空旋轉體：墊圈法（Washer Method）",
                  content:
                    "若由兩曲線 y = R(x)（外半徑）與 y = r(x)（內半徑，R(x) ≥ r(x) ≥ 0）所圍之區域繞 x 軸旋轉，垂直切片為中空圓環（墊圈），截面積為 π([R(x)]² - [r(x)]²)。務必警惕最高頻錯誤：體積是「外半徑平方減內半徑平方」π∫(R² - r²)dx，絕非「差值的平方」π∫(R - r)²dx！",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>V</mi><mo>=</mo><mi>π</mi><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mrow><mo>(</mo><msup><mrow><mo>[</mo><mi>R</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>]</mo></mrow><mn>2</mn></msup><mo>-</mo><msup><mrow><mo>[</mo><mi>r</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>]</mo></mrow><mn>2</mn></msup><mo>)</mo></mrow><mspace width=\"0.2em\"/><mi>d</mi><mi>x</mi></mrow></math>",
                  isExtended: false,
                  svgCaption: "墊圈法剖面：中空圓環截面積為 π(R² - r²)，注意不可誤寫成 π(R - r)²",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"墊圈法中空旋轉體外半徑R與內半徑r環形截面圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><circle cx=\"156\" cy=\"134\" r=\"68\" fill=\"#bfdbfe\" stroke=\"#1d4ed8\" stroke-width=\"2.4\"/><circle cx=\"156\" cy=\"134\" r=\"34\" fill=\"#f8fafc\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><circle cx=\"156\" cy=\"134\" r=\"3.5\" fill=\"#0f172a\"/><line x1=\"156\" y1=\"134\" x2=\"214\" y2=\"98\" stroke=\"#1d4ed8\" stroke-width=\"2\"/><line x1=\"156\" y1=\"134\" x2=\"156\" y2=\"168\" stroke=\"#dc2626\" stroke-width=\"2\"/><rect x=\"268\" y=\"52\" width=\"194\" height=\"154\" rx=\"10\" fill=\"#ffffff\" stroke=\"#cbd5e1\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">墊圈法（Washer Method）：中空環形截面體積</text><text x=\"196\" y=\"100\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">外半徑 R</text><text x=\"164\" y=\"156\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">內 r</text><text x=\"156\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">垂直旋轉軸之環形截面</text><text x=\"365\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">環形截面積公式</text><text x=\"365\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">✓ A(x) = π(R² - r²)</text><text x=\"365\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">✗ 絕非 π(R - r)²！</text><text x=\"365\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">範例：y = x 與 y = x²</text><text x=\"365\" y=\"172\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">在 [0, 1] 繞 x 軸旋轉</text><text x=\"365\" y=\"192\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#4f46e5\">V = π∫(x² - x⁴)dx = 2π/15</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "代換積分法（u-Substitution）與上下限同步變換",
                  content:
                    "代換積分法為連鎖律之逆運算：對 ∫[a→b] f(g(x))g'(x) dx，令 u = g(x) 則 du = g'(x)dx，同時務必將積分上下限 x = a, b 替換為 u = g(a), g(b)，轉化為 ∫[g(a)→g(b)] f(u) du，不需再代回 x 即可直接求值，既快且不易出錯。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msubsup><mo>∫</mo><mi>a</mi><mi>b</mi></msubsup><mi>f</mi><mo>(</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>)</mo><msup><mi>g</mi><mo>′</mo></msup><mo>(</mo><mi>x</mi><mo>)</mo><mspace width=\"0.2em\"/><mi>d</mi><mi>x</mi><mo>=</mo><msubsup><mo>∫</mo><mrow><mi>g</mi><mo>(</mo><mi>a</mi><mo>)</mo></mrow><mrow><mi>g</mi><mo>(</mo><mi>b</mi><mo>)</mo></mrow></msubsup><mi>f</mi><mo>(</mo><mi>u</mi><mo>)</mo><mspace width=\"0.2em\"/><mi>d</mi><mi>u</mi></mrow></math>"
                }
              ]
            }
          },
          confusions: [
            {
              title: "「定積分值（有號面積）」vs「幾何總面積」",
              compareTable: {
                headers: ["比較維度", "定積分 ∫[a→b] f(x) dx", "曲線與 x 軸所圍總面積"],
                rows: [
                  ["x 軸下方貢獻", "計為負值，會與上方正面積抵消", "取絕對值計為正值，絕不抵消"],
                  ["代表算例", "∫[-1→1] x dx = 0", "∫[-1→1] |x| dx = 1/2 + 1/2 = 1"],
                  ["解題處理", "直接求反導函數 F(b) - F(a)", "先找零點分段，加上絕對值分別積分"]
                ]
              },
              trapAlert: "題目問「所圍區域面積」時，必先檢查函數在區間內是否穿越 x 軸！若直接積分忘記變號，正負相消會算出遠小於真實面積甚至為負的荒謬答案。"
            },
            {
              title: "墊圈法 π(R² - r²) 與 誤用 π(R - r)² 的重大差異",
              compareTable: {
                headers: ["比較維度", "正確墊圈法 π∫(R² - r²) dx", "常見錯誤 π∫(R - r)² dx"],
                rows: [
                  ["幾何對應", "大圓面積減小圓面積（正確環形）", "將高度差 (R-r) 移到軸上旋轉（錯！）"],
                  ["以 R=x, r=x² 在 [0,1] 為例", "π∫(x² - x⁴)dx = 2π/15", "π∫(x - x²)²dx = π/30（小了 4 倍！）"],
                  ["何時相等", "僅當內半徑 r(x) = 0（退化為圓盤法）", "r(x) > 0 時永遠低估真實體積"]
                ]
              },
              trapAlert: "切記旋轉體體積與區域到旋轉軸的距離有關，不能先把兩曲線相減 (f - g) 後再平方！"
            }
          ],
          questions: [
            {
              id: "m3-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "求定積分 ∫[-1 到 2] (3x² - 4x + 1) dx 之值為何？",
              options: [
                { label: "A", text: "-2" },
                { label: "B", text: "4" },
                { label: "C", text: "6" },
                { label: "D", text: "10" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：求被積函數的反導函數 F(x) = x³ - 2x² + x。",
                  "步驟 2：代入上限 x = 2 得 F(2) = 8 - 8 + 2 = 2。",
                  "步驟 3：代入下限 x = -1 得 F(-1) = (-1) - 2(1) + (-1) = -4。",
                  "步驟 4：由微積分基本定理得 F(2) - F(-1) = 2 - (-4) = 6。"
                ],
                conceptBasis: "多項式反導函數公式 ∫ xⁿ dx = xⁿ⁺¹/(n+1) 與微積分基本定理 F(b) - F(a)。",
                optionAnalysis: {
                  A: "錯誤原因：計算 F(2) - F(-1) 時誤寫成 F(2) + F(-1) = 2 + (-4) = -2。",
                  B: "錯誤原因：計算 F(-1) 時誤將 (-1)³ 算成 +1，得出 F(-1) = -2 進而 2 - (-2) = 4。",
                  C: "正確原因：F(2) = 2、F(-1) = -4，相減得 2 - (-4) = 6。",
                  D: "錯誤原因：求反導函數時忘記把 -4x 除以 2（誤寫成 -4x²），造成數值錯亂得 10。"
                }
              }
            },
            {
              id: "m3-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "設函數 F(x) = ∫[1 到 x] (t² + 3t - 2) dt，求導數值 F'(3) 為何？",
              options: [
                { label: "A", text: "16" },
                { label: "B", text: "14" },
                { label: "C", text: "18" },
                { label: "D", text: "9" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：由微積分基本定理第一部分，對變上限積分函數微分得 F'(x) = x² + 3x - 2。",
                  "步驟 2：直接將 x = 3 代入得 F'(3) = 3² + 3(3) - 2 = 9 + 9 - 2 = 16。"
                ],
                conceptBasis: "微積分基本定理第一部分：d/dx ∫[a→x] f(t) dt = f(x)（與常數下限 a 無關）。",
                optionAnalysis: {
                  A: "正確原因：F'(x) = x² + 3x - 2，代入 x = 3 得 9 + 9 - 2 = 16。",
                  B: "錯誤原因：誤把下限 t = 1 也代入被積函數相減，算出 f(3) - f(1) = 16 - 2 = 14。",
                  C: "錯誤原因：代入時遺漏常數項 -2，算出 9 + 9 = 18。",
                  D: "錯誤原因：誤對被積函數再微分一次（算成 2x + 3 代 3 得 9）。"
                }
              }
            },
            {
              id: "m3-1-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "將黎曼和化為定積分，求極限 lim(n→∞) (1/n) ∑(k=1 到 n) (1 + k/n)² 之值為何？",
              options: [
                { label: "A", text: "4/3" },
                { label: "B", text: "2" },
                { label: "C", text: "8/3" },
                { label: "D", text: "7/3" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：令 x = k/n、dx = 1/n，當 k 從 1 到 n 時 x 從 0 變化到 1。",
                  "步驟 2：將原極限轉為定積分 ∫[0 到 1] (1 + x)² dx = ∫[0 到 1] (1 + 2x + x²) dx。",
                  "步驟 3：計算反導函數 [x + x² + x³/3] 從 0 到 1，得 1 + 1 + 1/3 - 0 = 7/3。"
                ],
                conceptBasis: "黎曼和轉定積分公式 lim(n→∞) (1/n) ∑ f(k/n) = ∫[0→1] f(x) dx。",
                optionAnalysis: {
                  A: "錯誤原因：展開 (1 + x)² 時漏寫交叉項 2x，僅積分 ∫(1 + x²)dx = 4/3。",
                  B: "錯誤原因：漏計 x² 項或把 [1, 2] 端點當成直線梯形中點近似而得 2。",
                  C: "錯誤原因：使用 [(1+x)³/3] 代入上限 1 得 8/3 後，忘記減去下限 x = 0 的值 1/3。",
                  D: "正確原因：∫[0→1] (1 + x)² dx = (2³ - 1³)/3 = 7/3。"
                }
              }
            },
            {
              id: "m3-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "求拋物線 y = x² 與直線 y = 2x + 3 所圍成封閉區域的面積為何？",
              options: [
                { label: "A", text: "16/3" },
                { label: "B", text: "32/3" },
                { label: "C", text: "28/3" },
                { label: "D", text: "16" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：解聯立方程式 x² = 2x + 3 ⇒ x² - 2x - 3 = 0 ⇒ (x - 3)(x + 1) = 0，得交點 x = -1 與 x = 3。",
                  "步驟 2：在 [-1, 3] 上直線位於拋物線上方，故面積為 ∫[-1 到 3] (2x + 3 - x²) dx。",
                  "步驟 3：計算 [x² + 3x - x³/3] 從 -1 到 3：(9 + 9 - 9) - (1 - 3 + 1/3) = 9 - (-5/3) = 32/3。"
                ],
                conceptBasis: "兩曲線所圍面積 ∫(上曲線 - 下曲線)dx（亦可用拋物線面積公式 |a|/6 · (β - α)³ = (1/6)·4³ = 32/3 驗算）。",
                optionAnalysis: {
                  A: "錯誤原因：積分下限誤用 x = 0 而非 x = -1，或公式係數多除以 2 而得 16/3。",
                  B: "正確原因：交點為 -1 與 3，積分得 9 - (-5/3) = 32/3。",
                  C: "錯誤原因：計算下限 F(-1) 時符號出錯（將 -(-1)³/3 算成 -1/3），導致 9 + 1/3 = 28/3。",
                  D: "錯誤原因：忘記將 x² 的積分除以 3 或將割線公式分母 6 錯記成 4，算出 64/4 = 16。"
                }
              }
            },
            {
              id: "m3-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "將曲線 y = √x、直線 x = 4 與 x 軸所圍成的區域繞 x 軸旋轉一週，所得旋轉體的體積為何？",
              options: [
                { label: "A", text: "4π" },
                { label: "B", text: "16π/3" },
                { label: "C", text: "16π" },
                { label: "D", text: "8π" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：曲線 y = √x 與 x 軸交於 x = 0，積分區間為 [0, 4]，切片圓盤半徑 R(x) = √x。",
                  "步驟 2：套用圓盤法公式 V = π ∫[0 到 4] (√x)² dx = π ∫[0 到 4] x dx。",
                  "步驟 3：計算得 π [x²/2] 從 0 到 4 = π (16/2 - 0) = 8π。"
                ],
                conceptBasis: "旋轉體體積圓盤法公式 V = π ∫[a→b] [f(x)]² dx。",
                optionAnalysis: {
                  A: "錯誤原因：誤以圓錐體積比例亂估或代入上限 x = 4 時寫成 4π。",
                  B: "錯誤原因：忘記對半徑 √x 平方，直接算 π ∫[0→4] √x dx = (16/3)π。",
                  C: "錯誤原因：積分 ∫ x dx 忘記除以 2，直接以 x² 代 4 算出 16π。",
                  D: "正確原因：V = π ∫[0→4] x dx = π · (4²/2) = 8π。"
                }
              }
            },
            {
              id: "m3-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "利用對稱區間奇偶函數性質，求定積分 ∫[-2 到 2] (x³ + |x|) dx 之值為何？",
              options: [
                { label: "A", text: "4" },
                { label: "B", text: "0" },
                { label: "C", text: "2" },
                { label: "D", text: "8" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：積分區間 [-2, 2] 關於原點對稱，將被積函數拆為奇函數 x³ 與偶函數 |x|。",
                  "步驟 2：奇函數在對稱區間定積分為零：∫[-2 到 2] x³ dx = 0。",
                  "步驟 3：偶函數在對稱區間定積分為右半部兩倍：∫[-2 到 2] |x| dx = 2 ∫[0 到 2] x dx = 2 [x²/2]₀² = 2 × 2 = 4。",
                  "步驟 4：兩者相加得 0 + 4 = 4。"
                ],
                conceptBasis: "對稱區間 [-a, a] 上奇函數積分為 0、偶函數積分為 2∫[0→a] f(x) dx。",
                optionAnalysis: {
                  A: "正確原因：x³ 奇函數積分歸零，|x| 偶函數積分為 2 × (2²/2) = 4。",
                  B: "錯誤原因：誤將 |x| 也當成奇函數 x 處理，算出 0 + 0 = 0。",
                  C: "錯誤原因：偶函數轉換時忘記乘以 2，只算出單側 ∫[0→2] x dx = 2。",
                  D: "錯誤原因：計算 2 ∫[0→2] x dx 時忘記除以 2，誤算出 2 × 2² = 8。"
                }
              }
            },
            {
              id: "m3-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科進階",
              stem: "將拋物線 y = x² 與直線 y = x 在第一象限所圍成的封閉區域繞 x 軸旋轉一週，所得中空旋轉體的體積為何？",
              options: [
                { label: "A", text: "π/6" },
                { label: "B", text: "π/15" },
                { label: "C", text: "2π/15" },
                { label: "D", text: "4π/15" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：解聯立 x² = x 得交點 x = 0 與 x = 1。在 [0, 1] 上滿足 x ≥ x² ≥ 0。",
                  "步驟 2：故外半徑 R(x) = x、內半徑 r(x) = x²，由墊圈法得 V = π ∫[0 到 1] (x² - (x²)²) dx = π ∫[0 到 1] (x² - x⁴) dx。",
                  "步驟 3：積分得 π [x³/3 - x⁵/5] 從 0 到 1 = π (1/3 - 1/5) = 2π/15。"
                ],
                conceptBasis: "中空旋轉體墊圈法公式 V = π ∫[a→b] (R² - r²) dx。",
                optionAnalysis: {
                  A: "錯誤原因：忘記將半徑平方，誤把兩曲線所圍面積 1/6 直接乘以 π 當成體積。",
                  B: "錯誤原因：計算 1/3 - 1/5 時分子減錯成 1，或誤把內半徑平方寫成 x³ 算出 1/12 再近似。",
                  C: "正確原因：V = π ∫[0→1] (x² - x⁴) dx = π(1/3 - 1/5) = 2π/15。",
                  D: "錯誤原因：誤將區間看成 [-1, 1] 並乘以 2 倍，得出 4π/15。"
                }
              }
            },
            {
              id: "m3-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "利用代換積分法，求定積分 ∫[0 到 4] x √(x² + 9) dx 之值為何？",
              options: [
                { label: "A", text: "196/3" },
                { label: "B", text: "98/3" },
                { label: "C", text: "64/3" },
                { label: "D", text: "49/3" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：令 u = x² + 9，兩邊微分得 du = 2x dx，故 x dx = (1/2) du。",
                  "步驟 2：同步變換積分上下限：當 x = 0 時 u = 9；當 x = 4 時 u = 4² + 9 = 25。",
                  "步驟 3：原式化為 (1/2) ∫[9 到 25] u^(1/2) du = (1/2) · (2/3) [u^(3/2)] 從 9 到 25。",
                  "步驟 4：代入上下限：(1/3) · (25^(3/2) - 9^(3/2)) = (1/3) · (125 - 27) = 98/3。"
                ],
                conceptBasis: "代換積分法（連鎖律逆運算）與變數變換同步更新上下限。",
                optionAnalysis: {
                  A: "錯誤原因：由 du = 2x dx 換成 x dx 時忘記乘以 1/2，算出 2 × 98/3 = 196/3。",
                  B: "正確原因：反導函數為 (1/3)(x² + 9)^(3/2)，代入 4 與 0 相減得 (125 - 27)/3 = 98/3。",
                  C: "錯誤原因：換元後忘記更新積分上下限，誤用 0 與 4 直接代入 u^(3/2) 或漏算常數 9。",
                  D: "錯誤原因：積分 u^(1/2) 時誤乘 (1/3) 再多乘一次 1/2，導致結果減半為 49/3。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "m3-2",
      semesterLabel: "三下",
      bookTitle: "選修數學甲（下）／含數乙交集",
      units: [
        {
          id: "m3-2-u1",
          gradeId: "m3",
          gradeLabel: "高三",
          semesterId: "m3-2",
          semesterLabel: "三下",
          bookLabel: "選修數甲（下）",
          track: "數甲・數乙交集",
          code: "Ch1",
          title: "機率分布與統計推論",
          subtitle: "離散隨機變數期望值與變異數、二項分布、幾何分布、常態分布與信賴區間",
          examTags: ["分科核心", "數甲數乙交集", "統計推論素養"],
          summary:
            "建立離散隨機變數的期望值與變異數線性運算，掌握二項分布與幾何分布的適用情境，並連結常態分布 68-95-99.7 經驗法則與 95% 信賴區間的統計素養判讀。",
          lessons: {
            basic: {
              focus: "熟練離散隨機變數期望值與變異數公式，並掌握二項分布 B(n, p) 的模型與參數",
              keyPoints: [
                {
                  heading: "離散隨機變數的期望值、變異數與線性變換",
                  content:
                    "設離散隨機變數 X 取值 xᵢ 的機率為 pᵢ（∑pᵢ = 1）。期望值 E(X) = ∑xᵢpᵢ 代表分布的長期平均與物理重心；變異數 Var(X) = E[(X - μ)²] = E(X²) - [E(X)]² 衡量離散程度，標準差 σ(X) = √Var(X)。對線性變換 Y = aX + b：E(aX + b) = aE(X) + b，Var(aX + b) = a²Var(X)，σ(aX + b) = |a|σ(X)（平移 b 不改變變異數與標準差）。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>E</mi><mo>(</mo><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi><mo>)</mo><mo>=</mo><mi>a</mi><mi>E</mi><mo>(</mo><mi>X</mi><mo>)</mo><mo>+</mo><mi>b</mi><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mi>Var</mi><mo>(</mo><mi>a</mi><mi>X</mi><mo>+</mo><mi>b</mi><mo>)</mo><mo>=</mo><msup><mi>a</mi><mn>2</mn></msup><mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo></mrow></math>",
                  svgCaption: "離散機率分布長條圖：期望值 E(X) 猶如槓桿平衡支點，標準差 σ 表分散寬度",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"離散隨機變數機率分布長條圖與期望值重心示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"182\" x2=\"298\" y2=\"182\" stroke=\"#334155\" stroke-width=\"2\"/><line x1=\"46\" y1=\"182\" x2=\"46\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.6\"/><rect x=\"74\" y=\"138\" width=\"36\" height=\"44\" rx=\"3\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><rect x=\"134\" y=\"72\" width=\"36\" height=\"110\" rx=\"3\" fill=\"#60a5fa\" stroke=\"#1d4ed8\" stroke-width=\"1.4\"/><rect x=\"224\" y=\"116\" width=\"36\" height=\"66\" rx=\"3\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"1.4\"/><polygon points=\"176,184 164,202 188,202\" fill=\"#dc2626\"/><line x1=\"176\" y1=\"60\" x2=\"176\" y2=\"182\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/><rect x=\"314\" y=\"52\" width=\"150\" height=\"152\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/><text x=\"92\" y=\"130\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">0.2</text><text x=\"152\" y=\"64\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">0.5</text><text x=\"242\" y=\"108\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1e40af\">0.3</text><text x=\"92\" y=\"197\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">1</text><text x=\"152\" y=\"197\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">2</text><text x=\"242\" y=\"197\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">4</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">離散隨機變數：期望值即分布之平衡重心</text><text x=\"176\" y=\"218\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">重心 μ = E(X) = 2.4</text><text x=\"389\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">線性變換 Y = aX + b</text><text x=\"389\" y=\"102\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">E(Y) = aE(X) + b</text><text x=\"389\" y=\"124\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">Var(Y) = a² Var(X)</text><text x=\"389\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">σ(Y) = |a| σ(X)</text><text x=\"389\" y=\"172\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">常數平移 +b 不改變</text><text x=\"389\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">資料的離散程度！</text></g></svg>"
                },
                {
                  heading: "二項分布 B(n, p) 的模型與公式",
                  content:
                    "進行 n 次獨立伯努利試驗，每次成功機率皆為 p、失敗機率 q = 1 - p，若 X 表 n 次試驗中的成功總次數，則稱 X 服從二項分布 B(n, p)。其機率質量函數為 P(X = k) = C(n, k) pᵏ (1 - p)ⁿ⁻ᵏ（k = 0, 1, ..., n），期望值 E(X) = np，變異數 Var(X) = np(1 - p)，標準差 σ(X) = √[np(1 - p)]。當 p = 0.5 時圖形左右對稱。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>P</mi><mo>(</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo>)</mo><mo>=</mo><msubsup><mi>C</mi><mi>k</mi><mi>n</mi></msubsup><msup><mi>p</mi><mi>k</mi></msup><msup><mrow><mo>(</mo><mn>1</mn><mo>-</mo><mi>p</mi><mo>)</mo></mrow><mrow><mi>n</mi><mo>-</mo><mi>k</mi></mrow></msup><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mi>E</mi><mo>(</mo><mi>X</mi><mo>)</mo><mo>=</mo><mi>n</mi><mi>p</mi><mspace width=\"0.4em\"/><mo>,</mo><mspace width=\"0.4em\"/><mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo><mo>=</mo><mi>n</mi><mi>p</mi><mo>(</mo><mn>1</mn><mo>-</mo><mi>p</mi><mo>)</mo></mrow></math>",
                  svgCaption: "二項分布 B(6, 0.5) 對稱鐘形長條 vs B(6, 0.2) 右偏長條分布對比",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"二項分布對稱p等於0.5與右偏p等於0.2長條圖對照\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"46\" width=\"214\" height=\"158\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/><rect x=\"248\" y=\"46\" width=\"214\" height=\"158\" rx=\"8\" fill=\"#fff7ed\" stroke=\"#fdba74\" stroke-width=\"1.4\"/><line x1=\"32\" y1=\"168\" x2=\"218\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"42\" y=\"163\" width=\"18\" height=\"5\" fill=\"#60a5fa\"/><rect x=\"66\" y=\"141\" width=\"18\" height=\"27\" fill=\"#60a5fa\"/><rect x=\"90\" y=\"99\" width=\"18\" height=\"69\" fill=\"#3b82f6\"/><rect x=\"114\" y=\"76\" width=\"18\" height=\"92\" fill=\"#1d4ed8\"/><rect x=\"138\" y=\"99\" width=\"18\" height=\"69\" fill=\"#3b82f6\"/><rect x=\"162\" y=\"141\" width=\"18\" height=\"27\" fill=\"#60a5fa\"/><rect x=\"186\" y=\"163\" width=\"18\" height=\"5\" fill=\"#60a5fa\"/><line x1=\"262\" y1=\"168\" x2=\"448\" y2=\"168\" stroke=\"#334155\" stroke-width=\"1.5\"/><rect x=\"272\" y=\"106\" width=\"18\" height=\"62\" fill=\"#fb923c\"/><rect x=\"296\" y=\"74\" width=\"18\" height=\"94\" fill=\"#ea580c\"/><rect x=\"320\" y=\"110\" width=\"18\" height=\"58\" fill=\"#fb923c\"/><rect x=\"344\" y=\"148\" width=\"18\" height=\"20\" fill=\"#fdba74\"/><rect x=\"368\" y=\"164\" width=\"18\" height=\"4\" fill=\"#fdba74\"/><rect x=\"392\" y=\"166\" width=\"18\" height=\"2\" fill=\"#fed7aa\"/><rect x=\"416\" y=\"167\" width=\"18\" height=\"1\" fill=\"#fed7aa\"/><text x=\"51\" y=\"182\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><text x=\"123\" y=\"182\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">3</text><text x=\"195\" y=\"182\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">6</text><text x=\"281\" y=\"182\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">0</text><text x=\"305\" y=\"182\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#c2410c\">1</text><text x=\"425\" y=\"182\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">6</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">二項分布 B(n, p) 形狀對比（n = 6）</text><text x=\"125\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">B(6, 0.5) 左右對稱</text><text x=\"125\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#1e3a8a\">E(X)=3，Var(X)=1.5</text><text x=\"355\" y=\"64\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#c2410c\">B(6, 0.2) 明顯右偏</text><text x=\"355\" y=\"198\" text-anchor=\"middle\" font-size=\"11\" fill=\"#9a3412\">E(X)=1.2，Var(X)=0.96</text><text x=\"240\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">條件：固定次數 n、各次獨立、每次成功機率皆為 p</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『二項固定做 n 次，期望 np 變異 npq；線性變換期望全照搬，變異只乘 a 平方。』"
            },
            standard: {
              focus: "掌握幾何分布無記憶性與等待期望值，並熟練常態分布 68-95-99.7 經驗法則與信賴區間",
              keyPoints: [
                {
                  heading: "幾何分布 G(p) 與無記憶性",
                  content:
                    "重複進行獨立伯努利試驗（成功機率 p）直到「首次成功」為止，設總試驗次數為 X，則 X 服從幾何分布 G(p)。機率為 P(X = k) = (1 - p)ᵏ⁻¹ p（k = 1, 2, 3, ...），尾端機率 P(X > m) = (1 - p)ᵐ，期望值 E(X) = 1/p。其最重要特徵為「無記憶性」：P(X > m + k | X > m) = P(X > k)，意即過去連續失敗並不會提高下一次成功的機率。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>P</mi><mo>(</mo><mi>X</mi><mo>=</mo><mi>k</mi><mo>)</mo><mo>=</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>-</mo><mi>p</mi><mo>)</mo></mrow><mrow><mi>k</mi><mo>-</mo><mn>1</mn></mrow></msup><mi>p</mi><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mi>E</mi><mo>(</mo><mi>X</mi><mo>)</mo><mo>=</mo><mfrac><mn>1</mn><mi>p</mi></mfrac><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mi>P</mi><mo>(</mo><mi>X</mi><mo>&gt;</mo><mi>m</mi><mo>)</mo><mo>=</mo><msup><mrow><mo>(</mo><mn>1</mn><mo>-</mo><mi>p</mi><mo>)</mo></mrow><mi>m</mi></msup></mrow></math>",
                  svgCaption: "幾何分布 G(0.4) 機率依公比 (1 - p) = 0.6 呈等比遞減，k = 1 機率最高",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"幾何分布機率等比遞減長條圖與無記憶性圖解\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"188\" x2=\"298\" y2=\"188\" stroke=\"#334155\" stroke-width=\"1.8\"/><line x1=\"46\" y1=\"188\" x2=\"46\" y2=\"48\" stroke=\"#334155\" stroke-width=\"1.6\"/><rect x=\"64\" y=\"68\" width=\"32\" height=\"120\" rx=\"3\" fill=\"#4f46e5\"/><rect x=\"108\" y=\"116\" width=\"32\" height=\"72\" rx=\"3\" fill=\"#6366f1\"/><rect x=\"152\" y=\"144.8\" width=\"32\" height=\"43.2\" rx=\"3\" fill=\"#818cf8\"/><rect x=\"196\" y=\"162.1\" width=\"32\" height=\"25.9\" rx=\"3\" fill=\"#a5b4fc\"/><rect x=\"240\" y=\"172.4\" width=\"32\" height=\"15.6\" rx=\"3\" fill=\"#c7d2fe\"/><rect x=\"314\" y=\"52\" width=\"150\" height=\"152\" rx=\"10\" fill=\"#eef2ff\" stroke=\"#a5b4fc\" stroke-width=\"1.4\"/><text x=\"80\" y=\"62\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#3730a3\">0.40</text><text x=\"124\" y=\"110\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#3730a3\">0.24</text><text x=\"168\" y=\"138\" text-anchor=\"middle\" font-size=\"10\" fill=\"#4338ca\">0.144</text><text x=\"212\" y=\"156\" text-anchor=\"middle\" font-size=\"10\" fill=\"#4338ca\">0.086</text><text x=\"256\" y=\"166\" text-anchor=\"middle\" font-size=\"10\" fill=\"#4338ca\">0.052</text><text x=\"80\" y=\"201\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">1</text><text x=\"124\" y=\"201\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">2</text><text x=\"168\" y=\"201\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">3</text><text x=\"212\" y=\"201\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">4</text><text x=\"256\" y=\"201\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">5</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">幾何分布 G(p)：等待首次成功的等比遞減分布</text><text x=\"170\" y=\"219\" text-anchor=\"middle\" font-size=\"11\" fill=\"#475569\">首次成功所在次數 k（p = 0.4）</text><text x=\"389\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#3730a3\">幾何分布核心性質</text><text x=\"389\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">相鄰比值恆為 (1-p)</text><text x=\"389\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#4f46e5\">期望等待 E(X) = 1/p</text><text x=\"389\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">無記憶性：</text><text x=\"389\" y=\"168\" text-anchor=\"middle\" font-size=\"10\" fill=\"#0f172a\">P(X&gt;m+k | X&gt;m)</text><text x=\"389\" y=\"188\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">= P(X &gt; k) = (1-p)ᵏ</text></g></svg>"
                },
                {
                  heading: "常態分布與 68-95-99.7 經驗法則",
                  content:
                    "連續型常態分布 N(μ, σ²) 呈現以平均數 μ 為對稱軸的鐘形曲線，總面積為 1，標準差 σ 決定曲線胖瘦（反曲點位於 μ ± σ）。依據 68-95-99.7 經驗法則：資料落在 [μ - σ, μ + σ] 內機率約 68%，落在 [μ - 2σ, μ + 2σ] 內約 95%，落在 [μ - 3σ, μ + 3σ] 內約 99.7%。計算單側或不對稱區間時，善用鐘形對稱性拆半相加即可。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>Z</mi><mo>=</mo><mfrac><mrow><mi>X</mi><mo>-</mo><mi>μ</mi></mrow><mi>σ</mi></mfrac><mo>∼</mo><mi>N</mi><mo>(</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo>)</mo><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mi>P</mi><mo>(</mo><mo>|</mo><mi>Z</mi><mo>|</mo><mo>≤</mo><mn>1</mn><mo>,</mo><mn>2</mn><mo>,</mo><mn>3</mn><mo>)</mo><mo>≈</mo><mn>68</mn><mo>%</mo><mo>,</mo><mspace width=\"0.3em\"/><mn>95</mn><mo>%</mo><mo>,</mo><mspace width=\"0.3em\"/><mn>99.7</mn><mo>%</mo></mrow></math>",
                  svgCaption: "常態分布鐘形曲線 68-95-99.7 分層面積比例（左右對稱拆半：34%、13.5%、2.35%）",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"常態分布68-95-99.7經驗法則鐘形曲線分層色帶圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><path d=\"M 60 184 L 120 184 L 120 165.8 C 102 177.2, 82 182.8, 60 184 Z\" fill=\"#e0e7ff\"/><path d=\"M 360 184 L 420 184 C 398 182.8, 378 177.2, 360 165.8 Z\" fill=\"#e0e7ff\"/><path d=\"M 120 184 L 180 184 L 180 105.2 C 158 134, 140 156, 120 165.8 Z\" fill=\"#bfdbfe\"/><path d=\"M 300 184 L 360 184 L 360 165.8 C 340 156, 322 134, 300 105.2 Z\" fill=\"#bfdbfe\"/><path d=\"M 180 184 L 300 184 L 300 105.2 C 280 76, 262 54, 240 54 C 218 54, 200 76, 180 105.2 Z\" fill=\"#93c5fd\"/><path d=\"M 36 184 C 80 184, 114 176, 146 148 C 178 120, 208 54, 240 54 C 272 54, 302 120, 334 148 C 366 176, 400 184, 444 184\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.6\"/><line x1=\"32\" y1=\"184\" x2=\"448\" y2=\"184\" stroke=\"#334155\" stroke-width=\"1.8\"/><line x1=\"240\" y1=\"54\" x2=\"240\" y2=\"184\" stroke=\"#1e40af\" stroke-width=\"1.4\" stroke-dasharray=\"4,3\"/><line x1=\"180\" y1=\"105.2\" x2=\"180\" y2=\"184\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"300\" y1=\"105.2\" x2=\"300\" y2=\"184\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"120\" y1=\"165.8\" x2=\"120\" y2=\"184\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"360\" y1=\"165.8\" x2=\"360\" y2=\"184\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"60\" y1=\"178\" x2=\"60\" y2=\"188\" stroke=\"#64748b\" stroke-width=\"1.2\"/><line x1=\"420\" y1=\"178\" x2=\"420\" y2=\"188\" stroke=\"#64748b\" stroke-width=\"1.2\"/><text x=\"60\" y=\"199\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">μ-3σ</text><text x=\"120\" y=\"199\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">μ-2σ</text><text x=\"180\" y=\"199\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#1d4ed8\">μ-σ</text><text x=\"240\" y=\"199\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">μ</text><text x=\"300\" y=\"199\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#1d4ed8\">μ+σ</text><text x=\"360\" y=\"199\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">μ+2σ</text><text x=\"420\" y=\"199\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">μ+3σ</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">常態分布 68-95-99.7 經驗法則鐘形曲線</text><text x=\"210\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">34%</text><text x=\"270\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1e3a8a\">34%</text><text x=\"150\" y=\"174\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#1d4ed8\">13.5%</text><text x=\"330\" y=\"174\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"600\" fill=\"#1d4ed8\">13.5%</text><text x=\"92\" y=\"160\" text-anchor=\"middle\" font-size=\"10\" fill=\"#4338ca\">2.35%</text><text x=\"388\" y=\"160\" text-anchor=\"middle\" font-size=\"10\" fill=\"#4338ca\">2.35%</text><text x=\"240\" y=\"219\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#0f172a\">±1σ：68%　｜　±2σ：95%　｜　±3σ：99.7%</text></g></svg>"
                }
              ],
              examTrend:
                "分科與素養題極愛考「二項與幾何分布情境辨別」、「不對稱常態區間（如 μ-σ 到 μ+2σ）面積拆解」、「95% 信賴區間正確統計詮釋（區間是隨機的，母體比例 p 是固定的）」及樣本數增為 4 倍使誤差減半的倍數關係。"
            },
            advanced: {
              focus: "精準判讀 95% 信賴區間的重複抽樣涵蓋率與幾何分布變異數推導",
              keyPoints: [
                {
                  heading: "95% 信賴區間與抽樣誤差（信心水準的正確意義）",
                  content:
                    "從母體隨機抽取樣本數 n，得樣本比例 p̂，在 95% 信心水準下母體比例 p 的信賴區間為 [p̂ - 2√(p̂(1-p̂)/n), p̂ + 2√(p̂(1-p̂)/n)]，其中抽樣誤差 E = 2√(p̂(1-p̂)/n)（保守最大誤差為 1/√n）。關鍵詮釋：母體真值 p 是「固定未知常數」，隨機變動的是每次抽樣算出的區間；重複抽樣 100 次，約有 95 個區間會涵蓋真值 p，絕非「p 有 95% 機率落在此單一區間內」。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mover><mi>p</mi><mo>^</mo></mover><mo>±</mo><mn>2</mn><msqrt><mfrac><mrow><mover><mi>p</mi><mo>^</mo></mover><mo>(</mo><mn>1</mn><mo>-</mo><mover><mi>p</mi><mo>^</mo></mover><mo>)</mo></mrow><mi>n</mi></mfrac></msqrt><mspace width=\"0.8em\"/><mo>（</mo><mo>欲誤差減半需</mo><mspace width=\"0.3em\"/><mi>n</mi><mspace width=\"0.3em\"/><mo>增為</mo><mspace width=\"0.3em\"/><mn>4</mn><mspace width=\"0.3em\"/><mo>倍）</mo></mrow></math>",
                  isExtended: false,
                  svgCaption: "重複抽樣之 95% 信賴區間涵蓋示意：真值 p 固定不動，約 95% 的隨機區間能涵蓋 p",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"95百分比信賴區間多次抽樣涵蓋固定母體比例p示意圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"166\" y1=\"50\" x2=\"166\" y2=\"202\" stroke=\"#0f172a\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><line x1=\"104\" y1=\"68\" x2=\"208\" y2=\"68\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><circle cx=\"156\" cy=\"68\" r=\"4\" fill=\"#2563eb\"/><line x1=\"124\" y1=\"92\" x2=\"228\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><circle cx=\"176\" cy=\"92\" r=\"4\" fill=\"#2563eb\"/><line x1=\"114\" y1=\"116\" x2=\"218\" y2=\"116\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><circle cx=\"166\" cy=\"116\" r=\"4\" fill=\"#2563eb\"/><line x1=\"188\" y1=\"140\" x2=\"286\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"2.6\"/><circle cx=\"237\" cy=\"140\" r=\"4\" fill=\"#dc2626\"/><line x1=\"90\" y1=\"164\" x2=\"194\" y2=\"164\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><circle cx=\"142\" cy=\"164\" r=\"4\" fill=\"#2563eb\"/><line x1=\"132\" y1=\"188\" x2=\"236\" y2=\"188\" stroke=\"#2563eb\" stroke-width=\"2.4\"/><circle cx=\"184\" cy=\"188\" r=\"4\" fill=\"#2563eb\"/><rect x=\"308\" y=\"52\" width=\"156\" height=\"152\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#86efac\" stroke-width=\"1.4\"/><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">95% 信賴區間的正確統計詮釋</text><text x=\"166\" y=\"220\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#0f172a\">固定母體真值 p</text><text x=\"66\" y=\"72\" text-anchor=\"end\" font-size=\"10\" fill=\"#1d4ed8\">抽樣 1 ✓</text><text x=\"66\" y=\"96\" text-anchor=\"end\" font-size=\"10\" fill=\"#1d4ed8\">抽樣 2 ✓</text><text x=\"66\" y=\"120\" text-anchor=\"end\" font-size=\"10\" fill=\"#1d4ed8\">抽樣 3 ✓</text><text x=\"66\" y=\"144\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">抽樣 4 ✗</text><text x=\"66\" y=\"168\" text-anchor=\"end\" font-size=\"10\" fill=\"#1d4ed8\">抽樣 5 ✓</text><text x=\"66\" y=\"192\" text-anchor=\"end\" font-size=\"10\" fill=\"#1d4ed8\">抽樣 6 ✓</text><text x=\"386\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">必考觀念辨析</text><text x=\"386\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">• 真值 p 是固定常數</text><text x=\"386\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">• 隨機的是信賴區間</text><text x=\"386\" y=\"146\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">• 約 95% 區間命中 p</text><text x=\"386\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">• 約 5% 失手（如紅線）</text><text x=\"386\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">樣本數 4 倍 ⇒ 寬度減半</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "幾何分布變異數推導與中央極限定理（CLT）",
                  content:
                    "利用冪級數微分可得幾何分布 X ~ G(p) 的二階矩 E(X²) = (2 - p)/p²，進而推導出變異數 Var(X) = E(X²) - [E(X)]² = (1 - p)/p²。此外，中央極限定理指出：無論原始母體分布為何，當樣本數 n 夠大時，樣本平均數 X̄（或二項分布樣本比例 p̂）的抽樣分布都會趨近於常態分布，這正是 95% 信賴區間使用 z ≈ 1.96（高中取 2）的理論基礎。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>X</mi><mo>∼</mo><mi>G</mi><mo>(</mo><mi>p</mi><mo>)</mo><mo>⇒</mo><mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mn>1</mn><mo>-</mo><mi>p</mi></mrow><msup><mi>p</mi><mn>2</mn></msup></mfrac><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mi>E</mi><mo>(</mo><msup><mi>X</mi><mn>2</mn></msup><mo>)</mo><mo>=</mo><mi>Var</mi><mo>(</mo><mi>X</mi><mo>)</mo><mo>+</mo><msup><mrow><mo>[</mo><mi>E</mi><mo>(</mo><mi>X</mi><mo>)</mo><mo>]</mo></mrow><mn>2</mn></msup></mrow></math>"
                }
              ]
            }
          },
          confusions: [
            {
              title: "二項分布 B(n, p) vs 幾何分布 G(p)",
              compareTable: {
                headers: ["比較維度", "二項分布 B(n, p)", "幾何分布 G(p)"],
                rows: [
                  ["隨機變數 X 意義", "固定 n 次試驗中的「成功總次數」", "做到「首次成功」所需的「總試驗次數」"],
                  ["取值範圍", "有限集 {0, 1, 2, ..., n}", "無窮集 {1, 2, 3, ...}"],
                  ["機率公式", "C(n, k) pᵏ (1 - p)ⁿ⁻ᵏ", "(1 - p)ᵏ⁻¹ p（無組合係數！）"],
                  ["期望值與變異數", "E = np，Var = np(1 - p)", "E = 1/p，Var = (1 - p)/p²"]
                ]
              },
              trapAlert: "最大陷阱：算幾何分布 P(X = k) 時千萬不要乘上 C(k, 1)！因為第 k 次「必須」成功且前 k-1 次「必須」全失敗，順序是唯一固定的。"
            },
            {
              title: "「95% 信心水準」的正確敘述 vs 常見錯誤詮釋",
              compareTable: {
                headers: ["判讀項目", "正確統計敘述", "常見錯誤說法（必考陷阱）"],
                rows: [
                  ["機率歸屬對象", "重複抽樣建立的所有區間，約 95% 會涵蓋真值 p", "某次算出的 [0.76, 0.84] 有 95% 機率包含 p（錯！）"],
                  ["真值 p 的狀態", "p 是固定未知常數，已定案不具隨機性", "誤把 p 當成會跳動的隨機變數"],
                  ["縮小區間寬度", "在相同信心水準下，樣本數增為 4 倍使寬度減半", "誤以為樣本數增為 2 倍寬度就減半"]
                ]
              },
              trapAlert: "單一已算出的數值區間要嘛已經涵蓋 p、要嘛沒有涵蓋 p，沒有「95% 機率包含 p」之說；95% 描述的是抽樣估計程序的長期可靠度。"
            }
          ],
          questions: [
            {
              id: "m3-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "設離散隨機變數 X 的機率分布為 P(X = 1) = 0.2、P(X = 2) = 0.5、P(X = 4) = 0.3。若令新隨機變數 Y = 3X - 2，求期望值 E(Y) 為何？",
              options: [
                { label: "A", text: "2.4" },
                { label: "B", text: "7.2" },
                { label: "C", text: "4.8" },
                { label: "D", text: "5.2" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：先算 X 的期望值 E(X) = 1(0.2) + 2(0.5) + 4(0.3) = 0.2 + 1.0 + 1.2 = 2.4。",
                  "步驟 2：套用期望值線性性質 E(3X - 2) = 3E(X) - 2 = 3(2.4) - 2 = 7.2 - 2 = 5.2。"
                ],
                conceptBasis: "離散隨機變數期望值定義 E(X) = ∑xᵢpᵢ 與線性性質 E(aX + b) = aE(X) + b。",
                optionAnalysis: {
                  A: "錯誤原因：只算出 E(X) = 2.4，忘記再做線性變換 Y = 3X - 2。",
                  B: "錯誤原因：算出 3E(X) = 7.2 後，誤以為常數平移 -2 與變異數一樣可忽略。",
                  C: "錯誤原因：誤算 3(2.4) - 2.4 = 4.8 或將 X=4 的權重寫錯。",
                  D: "正確原因：E(X) = 2.4，故 E(Y) = 3(2.4) - 2 = 5.2。"
                }
              }
            },
            {
              id: "m3-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "某射手每次射擊命中靶心的機率皆為 0.6，且各次射擊彼此獨立。若獨立射擊 25 次，設命中總次數為 X，求期望值 E(X) 與標準差 σ(X) 分別為何？",
              options: [
                { label: "A", text: "E(X) = 15，σ(X) = 6" },
                { label: "B", text: "E(X) = 15，σ(X) = √6" },
                { label: "C", text: "E(X) = 10，σ(X) = √6" },
                { label: "D", text: "E(X) = 15，σ(X) = 3" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：各次射擊獨立且成功機率固定，故命中次數 X ~ B(25, 0.6)。",
                  "步驟 2：期望值 E(X) = np = 25 × 0.6 = 15。",
                  "步驟 3：變異數 Var(X) = np(1 - p) = 25 × 0.6 × 0.4 = 6，取平方根得標準差 σ(X) = √6。"
                ],
                conceptBasis: "二項分布 B(n, p) 之期望值 np、變異數 np(1 - p) 與標準差 √[np(1 - p)]。",
                optionAnalysis: {
                  A: "錯誤原因：將變異數 Var(X) = 6 直接當成標準差，忘記開根號。",
                  B: "正確原因：E(X) = 25×0.6 = 15，Var(X) = 25×0.6×0.4 = 6 ⇒ σ(X) = √6。",
                  C: "錯誤原因：誤將失敗機率 0.4 代入期望值算出 25 × 0.4 = 10。",
                  D: "錯誤原因：誤算 Var(X) = 25 × 0.36 = 9（拿 p² 取代 p(1-p)），再開根號得 3。"
                }
              }
            },
            {
              id: "m3-2-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "選修基礎",
              stem: "連續投擲一顆公正六面骰子，直到首次出現 6 點為止。設投擲總次數為隨機變數 X，求 P(X = 3) 與期望值 E(X) 分別為何？",
              options: [
                { label: "A", text: "P(X = 3) = 25/216，E(X) = 6" },
                { label: "B", text: "P(X = 3) = 25/216，E(X) = 5" },
                { label: "C", text: "P(X = 3) = 1/216，E(X) = 6" },
                { label: "D", text: "P(X = 3) = 5/36，E(X) = 6" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：每次出現 6 點機率 p = 1/6，故等待次數 X 服從幾何分布 G(1/6)。",
                  "步驟 2：X = 3 表示前 2 次皆非 6 點且第 3 次為 6 點：P(X = 3) = (5/6)² · (1/6) = 25/216。",
                  "步驟 3：幾何分布期望值 E(X) = 1/p = 1/(1/6) = 6。"
                ],
                conceptBasis: "幾何分布 G(p) 機率公式 P(X = k) = (1 - p)ᵏ⁻¹ p 與期望值 E(X) = 1/p。",
                optionAnalysis: {
                  A: "正確原因：P(X=3) = (5/6)²(1/6) = 25/216，且 E(X) = 1/(1/6) = 6。",
                  B: "錯誤原因：誤把「首次成功前的失敗次數期望值」q/p = 5 當成總投擲次數期望值。",
                  C: "錯誤原因：將前 2 次失敗機率誤寫成 (1/6)² 而得出 (1/6)³ = 1/216。",
                  D: "錯誤原因：多乘了失敗次數比例或漏乘一次 5/6，算出 (5/6)(1/6) = 5/36。"
                }
              }
            },
            {
              id: "m3-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "設離散隨機變數 X 取值為 0、1、2，對應機率分別為 1/4、1/2、1/4。若令 Y = 4X + 5，求變異數 Var(Y) 為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "7" },
                { label: "C", text: "8" },
                { label: "D", text: "13" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算 E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1。",
                  "步驟 2：計算 E(X²) = 0²(1/4) + 1²(1/2) + 2²(1/4) = 1/2 + 1 = 3/2。",
                  "步驟 3：得 Var(X) = E(X²) - [E(X)]² = 3/2 - 1² = 1/2。",
                  "步驟 4：由變異數線性變換公式得 Var(4X + 5) = 4² Var(X) = 16 × (1/2) = 8。"
                ],
                conceptBasis: "變異數快捷公式 Var(X) = E(X²) - [E(X)]² 與線性變換 Var(aX + b) = a²Var(X)。",
                optionAnalysis: {
                  A: "錯誤原因：變異數縮放時忘記將係數 4 平方，誤算成 4 × (1/2) = 2。",
                  B: "錯誤原因：既忘記將係數 4 平方，又錯誤加上常數項 5，算出 4(1/2) + 5 = 7。",
                  C: "正確原因：Var(X) = 1/2，平移 +5 不影響變異數，故 Var(Y) = 16 × (1/2) = 8。",
                  D: "錯誤原因：算出 4²Var(X) = 8 後，誤把常數平移 +5 也加進去而得 13。"
                }
              }
            },
            {
              id: "m3-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "某次全國數學測驗成績呈常態分布，平均數 μ = 70 分、標準差 σ = 8 分。依據 68-95-99.7 經驗法則，成績介於 62 分至 86 分之間的考生比例約為多少？",
              options: [
                { label: "A", text: "68%" },
                { label: "B", text: "81.5%" },
                { label: "C", text: "83.85%" },
                { label: "D", text: "95%" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：將端點標準化：62 = 70 - 8 = μ - σ（z = -1）；86 = 70 + 16 = μ + 2σ（z = +2）。",
                  "步驟 2：利用鐘形曲線對稱性拆成左右兩半：P(μ - σ ≤ X ≤ μ) ≈ 68% / 2 = 34%。",
                  "步驟 3：右半部 P(μ ≤ X ≤ μ + 2σ) ≈ 95% / 2 = 47.5%。",
                  "步驟 4：兩者相加得總比例約為 34% + 47.5% = 81.5%。"
                ],
                conceptBasis: "常態分布對稱性與 68-95-99.7 經驗法則不對稱區間拆半加總法。",
                optionAnalysis: {
                  A: "錯誤原因：直接套用 ±1σ 的 68%，忽略右側其實延伸到 μ + 2σ。",
                  B: "正確原因：區間對應 [μ - σ, μ + 2σ]，由 34% + 47.5% = 81.5%。",
                  C: "錯誤原因：誤把右側 86 分當成 μ + 3σ，算出 34% + 49.85% = 83.85%。",
                  D: "錯誤原因：直接套用 ±2σ 的 95%，忽略左側僅到 μ - σ 而非 μ - 2σ。"
                }
              }
            },
            {
              id: "m3-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "某研究機構隨機抽訪 400 位民眾，其中有 320 位贊成新交通方案。在 95% 信心水準下（z 值取 2），該方案母體贊成率的信賴區間為何？",
              options: [
                { label: "A", text: "[0.78, 0.82]" },
                { label: "B", text: "[0.72, 0.88]" },
                { label: "C", text: "[0.74, 0.86]" },
                { label: "D", text: "[0.76, 0.84]" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算樣本贊成率 p̂ = 320 / 400 = 0.80，故 1 - p̂ = 0.20。",
                  "步驟 2：計算樣本比例標準誤 SE = √[p̂(1 - p̂)/n] = √[(0.8 × 0.2)/400] = √(0.16 / 400) = 0.4 / 20 = 0.02。",
                  "步驟 3：95% 信心水準抽樣誤差 E = 2 × SE = 2 × 0.02 = 0.04。",
                  "步驟 4：得信賴區間 [0.80 - 0.04, 0.80 + 0.04] = [0.76, 0.84]。"
                ],
                conceptBasis: "母體比例 95% 信賴區間公式 p̂ ± 2√[p̂(1 - p̂)/n]。",
                optionAnalysis: {
                  A: "錯誤原因：算出標準誤 0.02 後忘記乘以 95% 對應的倍數 2，誤把 ±0.02 當抽樣誤差。",
                  B: "錯誤原因：計算標準誤時將分子 0.16 開根號寫成 0.8 或誤乘倍數 4，得出誤差 ±0.08。",
                  C: "錯誤原因：誤用 99.7% 對應的 3 倍標準誤（±0.06），得出 [0.74, 0.86]。",
                  D: "正確原因：p̂ = 0.80，抽樣誤差 2 × 0.02 = 0.04，信賴區間為 [0.76, 0.84]。"
                }
              }
            },
            {
              id: "m3-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科進階",
              stem: "某台機台每次測試通過的機率為 1/4，且各次測試相互獨立。已知前 3 次測試皆未通過，求「至少要到第 6 次測試（含第 6 次）才首次通過」的條件機率為何？",
              options: [
                { label: "A", text: "9/16" },
                { label: "B", text: "27/64" },
                { label: "C", text: "9/64" },
                { label: "D", text: "3/4" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：設首次通過次數為 X ~ G(1/4)。題意所求為條件機率 P(X ≥ 6 | X > 3) = P(X > 5 | X > 3)。",
                  "步驟 2：直接利用幾何分布無記憶性：P(X > 3 + 2 | X > 3) = P(X > 2)。",
                  "步驟 3：P(X > 2) 表接下來連續 2 次（第 4、第 5 次）皆未通過，機率為 (3/4)² = 9/16。",
                  "步驟 4：驗算定義：P(X > 5)/P(X > 3) = (3/4)⁵ / (3/4)³ = (3/4)² = 9/16，完全一致。"
                ],
                conceptBasis: "幾何分布的無記憶性 P(X > m + k | X > m) = P(X > k) = (1 - p)ᵏ。",
                optionAnalysis: {
                  A: "正確原因：已知前 3 次失敗，至少第 6 次才成功等價於第 4、5 次也失敗，機率 (3/4)² = 9/16。",
                  B: "錯誤原因：誤把「至少第 6 次」算成還要再失敗 3 次（混淆 X > 6 與 X ≥ 6），得出 (3/4)³ = 27/64。",
                  C: "錯誤原因：算成「恰好在第 6 次首次通過」的條件機率 (3/4)²(1/4) = 9/64，忽略「至少」二字。",
                  D: "錯誤原因：僅計算單次失敗機率 3/4，漏掉第 5 次也須失敗的條件。"
                }
              }
            },
            {
              id: "m3-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "設隨機變數 X 服從成功機率 p = 1/3 的幾何分布 G(1/3)。已知幾何分布變異數公式為 Var(X) = (1 - p)/p²，求二階原點矩 E(X²) 之值為何？",
              options: [
                { label: "A", text: "6" },
                { label: "B", text: "9" },
                { label: "C", text: "15" },
                { label: "D", text: "18" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由幾何分布期望值公式得 E(X) = 1/p = 1/(1/3) = 3。",
                  "步驟 2：代入變異數公式得 Var(X) = (1 - 1/3) / (1/3)² = (2/3) / (1/9) = 6。",
                  "步驟 3：由變異數恆等式 Var(X) = E(X²) - [E(X)]² 移項得 E(X²) = Var(X) + [E(X)]² = 6 + 3² = 15。"
                ],
                conceptBasis: "幾何分布期望值與變異數公式，以及變異數展開式 E(X²) = Var(X) + [E(X)]²。",
                optionAnalysis: {
                  A: "錯誤原因：只算出變異數 Var(X) = 6，忘記加回 [E(X)]²。",
                  B: "錯誤原因：誤以為 E(X²) = [E(X)]² = 3² = 9（忽略變異數恆非負之差異）。",
                  C: "正確原因：Var(X) = 6 且 E(X) = 3，故 E(X²) = 6 + 9 = 15。",
                  D: "錯誤原因：計算 Var(X) 時分子誤寫為 1 而得 9，加上 3² 後得出 18。"
                }
              }
            }
          ]
        },
        {
          id: "m3-2-u2",
          gradeId: "m3",
          gradeLabel: "高三",
          semesterId: "m3-2",
          semesterLabel: "三下",
          bookLabel: "選修數甲（下）",
          track: "數甲",
          code: "Ch2",
          title: "複數平面與多項式方程式",
          subtitle: "高斯複數平面與極式、棣美弗定理、複數 n 次方根正多邊形與虛根成對",
          examTags: ["分科數甲核心", "複數幾何旋轉", "代數基本定理"],
          summary:
            "將複數對應至高斯平面，以極式揭示複數乘除的伸縮與旋轉幾何本質；熟練棣美弗定理求高次冪與 n 次方根正多邊形，並結合實係數多項式虛根成對定理求解方程式。",
          lessons: {
            basic: {
              focus: "掌握高斯複數平面、複數標準極式轉換，以及複數乘法對應的伸縮旋轉幾何意義",
              keyPoints: [
                {
                  heading: "高斯複數平面與標準極式",
                  content:
                    "複數 z = a + bi（a, b ∈ ℝ）對應複數平面（高斯平面）上的點 (a, b)，橫軸為實軸 Re、縱軸為虛軸 Im。向徑長度（模長）r = |z| = √(a² + b²)，與正向實軸的逆時針夾角 θ ∈ [0, 2π) 稱為主幅角 Arg(z)。標準極式寫為 z = r(cos θ + i sin θ)（要求 r ≥ 0、中間為加號且 cos 在前 sin 在後）；共軛複數 z̄ = a - bi 幾何上為關於實軸之對稱點。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mi>z</mi><mo>=</mo><mi>a</mi><mo>+</mo><mi>b</mi><mi>i</mi><mo>=</mo><mi>r</mi><mo>(</mo><mi>cos</mi><mi>θ</mi><mo>+</mo><mi>i</mi><mi>sin</mi><mi>θ</mi><mo>)</mo><mspace width=\"0.8em\"/><mo>，</mo><mspace width=\"0.4em\"/><mi>r</mi><mo>=</mo><msqrt><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></msqrt></mrow></math>",
                  svgCaption: "高斯複數平面：z = a + bi 的模長 r、主幅角 θ 與共軛複數 z̄ 關於實軸對稱",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"高斯複數平面極式模長r主幅角theta與共軛對稱圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u5-d1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"132\" x2=\"294\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u5-d1-arr)\"/><line x1=\"122\" y1=\"214\" x2=\"122\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u5-d1-arr)\"/><line x1=\"122\" y1=\"132\" x2=\"222\" y2=\"74\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><line x1=\"122\" y1=\"132\" x2=\"222\" y2=\"190\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/><line x1=\"222\" y1=\"74\" x2=\"222\" y2=\"190\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><path d=\"M 154 132 A 32 32 0 0 0 149.7 116\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><circle cx=\"222\" cy=\"74\" r=\"4.5\" fill=\"#2563eb\"/><circle cx=\"222\" cy=\"190\" r=\"4.5\" fill=\"#dc2626\"/><rect x=\"312\" y=\"52\" width=\"152\" height=\"154\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/><text x=\"290\" y=\"148\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Re</text><text x=\"108\" y=\"54\" text-anchor=\"end\" font-size=\"11\" font-weight=\"700\" fill=\"#334155\">Im</text><text x=\"164\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">θ</text><text x=\"164\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">r</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">高斯複數平面、極式與共軛複數對稱</text><text x=\"232\" y=\"72\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">z = a + bi</text><text x=\"232\" y=\"196\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">z̄ = a - bi</text><text x=\"208\" y=\"148\" text-anchor=\"end\" font-size=\"10\" fill=\"#475569\">a = r cosθ</text><text x=\"388\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">標準極式三檢查</text><text x=\"388\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">1. 模長 r &gt; 0</text><text x=\"388\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">2. 中間必為「+」</text><text x=\"388\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">3. cos 在前 sin 在後</text><text x=\"388\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">共軛 z̄ 與 z 對稱實軸</text><text x=\"388\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">z · z̄ = |z|² = a² + b²</text></g></svg>"
                },
                {
                  heading: "複數乘除的幾何意義：伸縮與旋轉",
                  content:
                    "設 z₁ = r₁(cos θ₁ + i sin θ₁)、z₂ = r₂(cos θ₂ + i sin θ₂)，由三角和差角公式可得：z₁z₂ = r₁r₂[cos(θ₁ + θ₂) + i sin(θ₁ + θ₂)]，且 z₁/z₂ = (r₁/r₂)[cos(θ₁ - θ₂) + i sin(θ₁ - θ₂)]。幾何上「乘以 z₂」等價於將向徑逆時針旋轉 θ₂ 且長度伸縮 r₂ 倍。特別地，乘以 i = cos 90° + i sin 90° 即為逆時針旋轉 90°。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msub><mi>z</mi><mn>1</mn></msub><msub><mi>z</mi><mn>2</mn></msub><mo>=</mo><msub><mi>r</mi><mn>1</mn></msub><msub><mi>r</mi><mn>2</mn></msub><mrow><mo>[</mo><mi>cos</mi><mo>(</mo><msub><mi>θ</mi><mn>1</mn></msub><mo>+</mo><msub><mi>θ</mi><mn>2</mn></msub><mo>)</mo><mo>+</mo><mi>i</mi><mi>sin</mi><mo>(</mo><msub><mi>θ</mi><mn>1</mn></msub><mo>+</mo><msub><mi>θ</mi><mn>2</mn></msub><mo>)</mo><mo>]</mo></mrow></mrow></math>",
                  svgCaption: "複數乘法 z₁z₂：向徑模長相乘 r₁r₂、幅角逆時針相加 θ₁ + θ₂",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"複數乘法伸縮與旋轉幾何意義圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u5-d2-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker><marker id=\"m3u5-d2-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker><marker id=\"m3u5-d2-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"44\" y1=\"188\" x2=\"294\" y2=\"188\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u5-d2-arr)\"/><line x1=\"84\" y1=\"214\" x2=\"84\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u5-d2-arr)\"/><line x1=\"84\" y1=\"188\" x2=\"188\" y2=\"150\" stroke=\"#2563eb\" stroke-width=\"2.6\" marker-end=\"url(#m3u5-d2-b)\"/><line x1=\"84\" y1=\"188\" x2=\"174\" y2=\"62\" stroke=\"#dc2626\" stroke-width=\"2.8\" marker-end=\"url(#m3u5-d2-r)\"/><path d=\"M 122 188 A 38 38 0 0 0 119.7 175\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.6\"/><path d=\"M 142 167 A 62 62 0 0 0 120 137\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"3,2\"/><rect x=\"312\" y=\"52\" width=\"152\" height=\"154\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.4\"/><text x=\"136\" y=\"182\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">θ₁</text><text x=\"148\" y=\"142\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">+θ₂</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">複數乘法幾何意義：模長相乘、幅角相加</text><text x=\"196\" y=\"154\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">z₁ (長 r₁)</text><text x=\"182\" y=\"66\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">z₁z₂ (長 r₁r₂)</text><text x=\"388\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">旋轉與伸縮口訣</text><text x=\"388\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">乘法：長相乘、角相加</text><text x=\"388\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">除法：長相除、角相減</text><text x=\"388\" y=\"148\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">× i ⇒ 逆時針轉 90°</text><text x=\"388\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">×(-i) ⇒ 順時針轉 90°</text><text x=\"388\" y=\"192\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">繞定點 z₀ 轉：(z-z₀)w+z₀</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『化極式先看象限找主幅角；複數相乘長相乘角相加，乘以 i 就是逆轉九十度。』"
            },
            standard: {
              focus: "運用棣美弗定理求複數高次冪與 1 的 n 次方根正多邊形，並結合虛根成對解實係數方程式",
              keyPoints: [
                {
                  heading: "棣美弗定理與 1 的 n 次方根（單位根正 n 邊形）",
                  content:
                    "棣美弗定理：對任意整數 n，[r(cos θ + i sin θ)]ⁿ = rⁿ(cos nθ + i sin nθ)。方程式 zⁿ = 1 的 n 個複數根為 ωₖ = cos(2kπ/n) + i sin(2kπ/n)（k = 0, 1, ..., n-1），均勻分布在單位圓 |z| = 1 上，依序連線構成內接於單位圓的正 n 邊形。核心恆等式：1 + ω + ω² + ... + ωⁿ⁻¹ = 0（幾何重心在原點）。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msub><mi>ω</mi><mi>k</mi></msub><mo>=</mo><mi>cos</mi><mfrac><mrow><mn>2</mn><mi>k</mi><mi>π</mi></mrow><mi>n</mi></mfrac><mo>+</mo><mi>i</mi><mi>sin</mi><mfrac><mrow><mn>2</mn><mi>k</mi><mi>π</mi></mrow><mi>n</mi></mfrac><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mn>1</mn><mo>+</mo><mi>ω</mi><mo>+</mo><msup><mi>ω</mi><mn>2</mn></msup><mo>+</mo><mo>⋯</mo><mo>+</mo><msup><mi>ω</mi><mrow><mi>n</mi><mo>-</mo><mn>1</mn></mrow></msup><mo>=</mo><mn>0</mn></mrow></math>",
                  svgCaption: "1 的 6 次方根 z⁶ = 1 在單位圓上等分 60° 構成內接正六邊形（面積 3√3/2）",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"1的6次方根在單位圓上構成正六邊形圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"62\" y1=\"132\" x2=\"262\" y2=\"132\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><line x1=\"162\" y1=\"46\" x2=\"162\" y2=\"218\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><circle cx=\"162\" cy=\"132\" r=\"68\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/><polygon points=\"230,132 196,73.1 128,73.1 94,132 128,190.9 196,190.9\" fill=\"#dbeafe\" opacity=\"0.6\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><line x1=\"162\" y1=\"132\" x2=\"230\" y2=\"132\" stroke=\"#4f46e5\" stroke-width=\"1.2\"/><line x1=\"162\" y1=\"132\" x2=\"196\" y2=\"73.1\" stroke=\"#4f46e5\" stroke-width=\"1.2\"/><circle cx=\"230\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"196\" cy=\"73.1\" r=\"4.5\" fill=\"#1d4ed8\"/><circle cx=\"128\" cy=\"73.1\" r=\"4.5\" fill=\"#1d4ed8\"/><circle cx=\"94\" cy=\"132\" r=\"4.5\" fill=\"#1d4ed8\"/><circle cx=\"128\" cy=\"190.9\" r=\"4.5\" fill=\"#1d4ed8\"/><circle cx=\"196\" cy=\"190.9\" r=\"4.5\" fill=\"#1d4ed8\"/><rect x=\"308\" y=\"52\" width=\"156\" height=\"154\" rx=\"10\" fill=\"#eef2ff\" stroke=\"#a5b4fc\" stroke-width=\"1.4\"/><text x=\"242\" y=\"126\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">ω₀=1</text><text x=\"204\" y=\"68\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">ω₁(60°)</text><text x=\"122\" y=\"68\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">ω₂(120°)</text><text x=\"86\" y=\"126\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">ω₃=-1</text><text x=\"122\" y=\"206\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">ω₄(240°)</text><text x=\"204\" y=\"206\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">ω₅(300°)</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">棣美弗定理與 1 的 6 次方根正六邊形</text><text x=\"186\" y=\"116\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#4f46e5\">60°</text><text x=\"386\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#3730a3\">z⁶ = 1 幾何特徵</text><text x=\"386\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">• 全在單位圓 |z| = 1</text><text x=\"386\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">• 相鄰幅角差 60°</text><text x=\"386\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">• 6 根總和 ＝ 0</text><text x=\"386\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">正六邊形面積 3√3/2</text><text x=\"386\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">z³=1：1 + ω + ω² = 0</text></g></svg>"
                },
                {
                  heading: "代數基本定理與實係數虛根成對定理",
                  content:
                    "代數基本定理保證 n 次複係數多項式方程式在複數系中恰有 n 個根（含重根）。若多項式所有係數皆為「實數」（實係數方程式），則當虛數 α = a + bi（b ≠ 0）為根時，其共軛複數 ᾱ = a - bi 必同時為根，且對應的實二次因式為 (x - α)(x - ᾱ) = x² - 2ax + (a² + b²)。由此推論：奇數次實係數方程式至少必有一個實根。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mo>(</mo><mi>x</mi><mo>-</mo><mo>(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mi>i</mi><mo>)</mo><mo>)</mo><mo>(</mo><mi>x</mi><mo>-</mo><mo>(</mo><mi>a</mi><mo>-</mo><mi>b</mi><mi>i</mi><mo>)</mo><mo>)</mo><mo>=</mo><msup><mi>x</mi><mn>2</mn></msup><mo>-</mo><mn>2</mn><mi>a</mi><mi>x</mi><mo>+</mo><mo>(</mo><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup><mo>)</mo></mrow></math>",
                  svgCaption: "實係數三次方程式在複數平面上的根分布：共軛虛根關於實軸對稱＋1 實根",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"實係數多項式方程式共軛虛根關於實軸成對對稱與實根分布圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u5-d4-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"132\" x2=\"292\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u5-d4-arr)\"/><line x1=\"112\" y1=\"214\" x2=\"112\" y2=\"44\" stroke=\"#334155\" stroke-width=\"1.6\" marker-end=\"url(#m3u5-d4-arr)\"/><line x1=\"162\" y1=\"76\" x2=\"162\" y2=\"188\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/><polygon points=\"162,76 162,188 242,132\" fill=\"#fef2f2\" opacity=\"0.7\" stroke=\"#f87171\" stroke-width=\"1.4\"/><circle cx=\"162\" cy=\"76\" r=\"5\" fill=\"#dc2626\"/><circle cx=\"162\" cy=\"188\" r=\"5\" fill=\"#dc2626\"/><circle cx=\"242\" cy=\"132\" r=\"5\" fill=\"#059669\"/><rect x=\"308\" y=\"52\" width=\"156\" height=\"154\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#86efac\" stroke-width=\"1.4\"/><text x=\"288\" y=\"148\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#334155\">Re</text><text x=\"102\" y=\"54\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#334155\">Im</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">實係數方程式：共軛虛根成對對稱於實軸</text><text x=\"170\" y=\"72\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">α = a + bi</text><text x=\"170\" y=\"200\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">ᾱ = a - bi</text><text x=\"242\" y=\"118\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">實根 r</text><text x=\"386\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">解題黃金法則</text><text x=\"386\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">前提：係數必全為實數</text><text x=\"386\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">α + ᾱ = 2a（實數）</text><text x=\"386\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">α · ᾱ = a²+b²（實數）</text><text x=\"386\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" fill=\"#065f46\">奇次方程式必有實根</text><text x=\"386\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">搭配根與係數秒殺參數</text></g></svg>"
                }
              ],
              examTrend:
                "數甲分科測驗高頻考「複數旋轉與正三角形／正方形頂點推算」、「1 的三次方根 ω 化簡高次多項式」、「實係數三次／四次方程式虛根成對搭配根與係數」，以及「複數絕對值 |z - z₀| = R 表圓或中垂線之軌跡題」。"
            },
            advanced: {
              focus: "求解一般複數 zⁿ = w 的 n 次方根幾何正多邊形與歐拉公式單位根恆等式",
              keyPoints: [
                {
                  heading: "一般複數的 n 次方根：zⁿ = R(cos φ + i sin φ)",
                  content:
                    "設 w = R(cos φ + i sin φ)（R > 0），則 zⁿ = w 共有 n 個相異複數根：zₖ = R^(1/n)[cos((φ + 2kπ)/n) + i sin((φ + 2kπ)/n)]（k = 0, 1, ..., n-1）。所有根均位於以原點為圓心、半徑 R^(1/n) 的圓上，相鄰兩根夾角皆為 2π/n，構成圓內接正 n 邊形。例如 z⁴ = -4 = 4(cos 180° + i sin 180°) 的四根為 ±1 ± i，在半徑 √2 的圓上構成邊長為 2 的正方形。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msub><mi>z</mi><mi>k</mi></msub><mo>=</mo><mroot><mi>R</mi><mi>n</mi></mroot><mrow><mo>[</mo><mi>cos</mi><mfrac><mrow><mi>φ</mi><mo>+</mo><mn>2</mn><mi>k</mi><mi>π</mi></mrow><mi>n</mi></mfrac><mo>+</mo><mi>i</mi><mi>sin</mi><mfrac><mrow><mi>φ</mi><mo>+</mo><mn>2</mn><mi>k</mi><mi>π</mi></mrow><mi>n</mi></mfrac><mo>]</mo></mrow></mrow></math>",
                  isExtended: false,
                  svgCaption: "方程式 z⁴ = -4 的四個複數根 ±1 ± i 位於半徑 √2 之圓上，構成邊長 2 的正方形",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"方程式z四次方等於負4的四個複數根構成正方形圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"62\" y1=\"132\" x2=\"262\" y2=\"132\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><line x1=\"162\" y1=\"46\" x2=\"162\" y2=\"218\" stroke=\"#94a3b8\" stroke-width=\"1.2\"/><circle cx=\"162\" cy=\"132\" r=\"62\" fill=\"none\" stroke=\"#93c5fd\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/><rect x=\"118.2\" y=\"88.2\" width=\"87.6\" height=\"87.6\" fill=\"#e0e7ff\" opacity=\"0.7\" stroke=\"#4f46e5\" stroke-width=\"2.2\"/><line x1=\"162\" y1=\"132\" x2=\"205.8\" y2=\"88.2\" stroke=\"#dc2626\" stroke-width=\"1.6\"/><circle cx=\"205.8\" cy=\"88.2\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"118.2\" cy=\"88.2\" r=\"4.5\" fill=\"#4f46e5\"/><circle cx=\"118.2\" cy=\"175.8\" r=\"4.5\" fill=\"#4f46e5\"/><circle cx=\"205.8\" cy=\"175.8\" r=\"4.5\" fill=\"#4f46e5\"/><rect x=\"308\" y=\"52\" width=\"156\" height=\"154\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.4\"/><text x=\"214\" y=\"84\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">1+i (45°)</text><text x=\"110\" y=\"84\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#4338ca\">-1+i</text><text x=\"110\" y=\"188\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#4338ca\">-1-i</text><text x=\"214\" y=\"188\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#4338ca\">1-i</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">一般複數 n 次方根：z⁴ = -4 的四頂點正方形</text><text x=\"186\" y=\"122\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">r=√2</text><text x=\"386\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#5b21b6\">z⁴ = 4 cis 180°</text><text x=\"386\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">模長 ⁴√4 = √2</text><text x=\"386\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">首角 180°/4 = 45°</text><text x=\"386\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">間隔 360°/4 = 90°</text><text x=\"386\" y=\"170\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">邊長 2、周長 8</text><text x=\"386\" y=\"190\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#4f46e5\">面積 2² = 4</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "歐拉公式 e^(iθ) = cos θ + i sin θ 與單位根分圓多項式乘積",
                  content:
                    "歐拉公式將極式優雅改寫為指數形式 z = re^(iθ)，使複數乘除與棣美弗定理直接等同於指數律 (e^(iθ))ⁿ = e^(inθ)，更導出數學最美恆等式 e^(iπ) + 1 = 0。此外，將 zⁿ - 1 = (z - 1)∏(k=1..n-1)(z - ωₖ) 兩邊同除以 (z - 1) 再代 z = 1，立得弦長乘積恆等式 ∏(k=1..n-1)(1 - ωₖ) = n。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msup><mi>e</mi><mrow><mi>i</mi><mi>θ</mi></mrow></msup><mo>=</mo><mi>cos</mi><mi>θ</mi><mo>+</mo><mi>i</mi><mi>sin</mi><mi>θ</mi><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><munderover><mo>∏</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mrow><mi>n</mi><mo>-</mo><mn>1</mn></mrow></munderover><mo>(</mo><mn>1</mn><mo>-</mo><msub><mi>ω</mi><mi>k</mi></msub><mo>)</mo><mo>=</mo><mi>n</mi></mrow></math>"
                }
              ]
            }
          },
          confusions: [
            {
              title: "「非標準極式」直接套用棣美弗定理的致命錯誤",
              compareTable: {
                headers: ["式子型態", "是否為標準極式", "正確化簡方向"],
                rows: [
                  ["2(cos 30° - i sin 30°)", "否（中間是減號！）", "改寫為 2(cos 330° + i sin 330°) 再乘次方"],
                  ["sin 40° + i cos 40°", "否（sin 與 cos 顛倒！）", "利用餘角化為 cos 50° + i sin 50°"],
                  ["-3(cos 60° + i sin 60°)", "否（模長 r = -3 < 0！）", "負號轉 +180° 化為 3(cos 240° + i sin 240°)"]
                ]
              },
              trapAlert: "套用棣美弗定理前，務必逐一檢查「r > 0、中間加號、cos 在前 sin 在後、兩角完全一致」四大條件，否則算出的幅角會錯在錯誤象限！"
            },
            {
              title: "「實係數方程式」vs「複係數方程式」之虛根成對條件",
              compareTable: {
                headers: ["比較維度", "實係數多項式方程式", "複係數多項式方程式（含 i 係數）"],
                rows: [
                  ["虛根成對定理", "必成立：a+bi 為根 ⇒ a-bi 必為根", "不成立！（如 x - i = 0 僅有一根 i）"],
                  ["有理根 vs 無理根", "若為有理係數，a+b√c 才成對", "實係數不保證無理根成對（如 x - √2 = 0）"],
                  ["奇次必有實根", "必成立（勘根＋成對虛根）", "不成立（如 (x - i)³ = 0 無實根）"]
                ]
              },
              trapAlert: "看題目時第一眼先圈出係數範圍：『實係數』保證虛根成對，『有理係數』才保證無理根 a ± b√c 成對！"
            }
          ],
          questions: [
            {
              id: "m3-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "數甲基礎",
              stem: "將複數 z = -1 + √3 i 化為標準極式 r(cos θ + i sin θ)（其中 r > 0 且 0° ≤ θ < 360°），求數對 (r, θ) 為何？",
              options: [
                { label: "A", text: "(2, 60°)" },
                { label: "B", text: "(2, 120°)" },
                { label: "C", text: "(2, 150°)" },
                { label: "D", text: "(2, 240°)" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算模長 r = |z| = √[(-1)² + (√3)²] = √(1 + 3) = 2。",
                  "步驟 2：提出模長 2 得 z = 2(-1/2 + (√3/2)i)，故 cos θ = -1/2、sin θ = √3/2。",
                  "步驟 3：因實部負、虛部正，點 (-1, √3) 位於第二象限，解得主幅角 θ = 120°。"
                ],
                conceptBasis: "複數標準極式轉換與依實部、虛部正負號判定主幅角所在象限。",
                optionAnalysis: {
                  A: "錯誤原因：忽略實部為 -1 的負號，誤判為第一象限角 60°。",
                  B: "正確原因：模長為 2，且 cos 120° = -1/2、sin 120° = √3/2，完全符合。",
                  C: "錯誤原因：將 cos 與 sin 的特角數值混淆（誤將 -√3/2 與 1/2 對應為 150°）。",
                  D: "錯誤原因：將第二象限 (-, +) 誤判為第三象限 (-, -) 而選出 240°。"
                }
              }
            },
            {
              id: "m3-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "數甲基礎",
              stem: "利用棣美弗定理，求複數 [(√3 + i) / 2]¹⁰ 之值為何？",
              options: [
                { label: "A", text: "(1/2) + (√3/2)i" },
                { label: "B", text: "-(1/2) + (√3/2)i" },
                { label: "C", text: "-(√3/2) - (1/2)i" },
                { label: "D", text: "(1/2) - (√3/2)i" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：先將底數化為標準極式：(√3 + i)/2 = (√3/2) + (1/2)i = cos 30° + i sin 30°。",
                  "步驟 2：套用棣美弗定理：[(√3 + i)/2]¹⁰ = cos(10 × 30°) + i sin(10 × 30°) = cos 300° + i sin 300°。",
                  "步驟 3：求三角函數值：cos 300° = 1/2，sin 300° = -√3/2，故答案為 (1/2) - (√3/2)i。"
                ],
                conceptBasis: "棣美弗定理 (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ) 與廣義角三角函數求值。",
                optionAnalysis: {
                  A: "錯誤原因：計算 sin 300° 時忘記第四象限正弦為負，誤寫成 +√3/2。",
                  B: "錯誤原因：將 300° 誤算成 120°（或正負號配反），得出 -(1/2) + (√3/2)i。",
                  C: "錯誤原因：一開始將 (√3/2) + (1/2)i 誤看成 60° 算出 600° ≡ 240°，或 210° 算錯得 -(√3/2) - (1/2)i。",
                  D: "正確原因：底數幅角 30°，10 次方後為 300°，即 (1/2) - (√3/2)i。"
                }
              }
            },
            {
              id: "m3-2-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "數甲基礎",
              stem: "已知 1 + 2i 為實係數三次方程式 x³ + ax² + bx - 15 = 0 的一根，求實數 a 之值為何？",
              options: [
                { label: "A", text: "5" },
                { label: "B", text: "-2" },
                { label: "C", text: "-5" },
                { label: "D", text: "11" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：因方程式為實係數，由虛根成對定理知共軛複數 1 - 2i 必同為方程式之根。",
                  "步驟 2：設第三實根為 r，由根與係數關係（三根乘積 = -d/a = 15）得 (1 + 2i)(1 - 2i)r = 15。",
                  "步驟 3：因 (1 + 2i)(1 - 2i) = 1² + 2² = 5，故 5r = 15 ⇒ r = 3。",
                  "步驟 4：再由三根之和 = -a 得 (1 + 2i) + (1 - 2i) + 3 = 5 = -a，解得 a = -5。"
                ],
                conceptBasis: "實係數多項式虛根成對定理與三次方程式根與係數關係（韋達定理）。",
                optionAnalysis: {
                  A: "錯誤原因：算出三根和為 5 後忘記加上負號（-a = 5），誤答 a = 5。",
                  B: "錯誤原因：只加總一對共軛虛根 (1+2i)+(1-2i) = 2 並取負號，遺漏第三實根 r = 3。",
                  C: "正確原因：三根為 1±2i 與 3，三根和為 5 = -a ⇒ a = -5。",
                  D: "錯誤原因：算出的是兩兩乘積和 b = 5 + 3(2) = 11，答非所問。"
                }
              }
            },
            {
              id: "m3-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "在複數平面上，將代表複數 z = 2 + 4i 的點以原點為中心逆時針旋轉 90° 後，再將其到原點的距離伸縮為原來的 1/2 倍，所得新複數為何？",
              options: [
                { label: "A", text: "-2 + i" },
                { label: "B", text: "2 - i" },
                { label: "C", text: "-4 + 2i" },
                { label: "D", text: "-1 + 2i" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：以原點為中心逆時針旋轉 90° 對應乘以複數 cos 90° + i sin 90° = i。",
                  "步驟 2：距離再伸縮為 1/2 倍，總變換相當於乘以 (1/2)i。",
                  "步驟 3：計算新複數 w = (1/2)i · (2 + 4i) = i + 2i² = -2 + i。"
                ],
                conceptBasis: "複數乘法的旋轉與伸縮幾何意義：逆時針轉 90° 即乘以 i。",
                optionAnalysis: {
                  A: "正確原因：w = (1/2)i(2 + 4i) = -2 + i。",
                  B: "錯誤原因：誤乘以 -i（變成順時針旋轉 90°），得出 -(1/2)i(2 + 4i) = 2 - i。",
                  C: "錯誤原因：只做逆時針旋轉 90° 得到 i(2 + 4i) = -4 + 2i，忘記再乘以伸縮倍率 1/2。",
                  D: "錯誤原因：將實部與虛部直接各除以 2 再把實部變號（誤做成關於虛軸鏡射）。"
                }
              }
            },
            {
              id: "m3-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "方程式 z⁶ = 1 在複數平面上的 6 個複數根依序連接構成一個正六邊形，求此正六邊形的面積為何？",
              options: [
                { label: "A", text: "3√3" },
                { label: "B", text: "3/2" },
                { label: "C", text: "3√3 / 2" },
                { label: "D", text: "2√3" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：z⁶ = 1 的 6 個根皆在單位圓 |z| = 1 上，相鄰兩根對原點的圓心角為 360°/6 = 60°。",
                  "步驟 2：此正六邊形可分割成 6 個腰長為 1、頂角 60° 的全等正三角形（邊長為 1）。",
                  "步驟 3：單一正三角形面積為 (1/2)·1·1·sin 60° = √3/4，故總面積為 6 × (√3/4) = 3√3 / 2。"
                ],
                conceptBasis: "1 的 n 次方根內接於單位圓構成正 n 邊形，面積公式 (n/2)·R²·sin(360°/n)。",
                optionAnalysis: {
                  A: "錯誤原因：計算三角形面積時漏乘 1/2，寫成 6 × sin 60° = 3√3。",
                  B: "錯誤原因：將 sin 60° 錯代成 sin 30° = 1/2，算出 6 × (1/2)(1/2) = 3/2。",
                  C: "正確原因：6 個邊長 1 的正三角形總面積為 6 × (√3/4) = 3√3 / 2。",
                  D: "錯誤原因：誤將單位圓半徑與直徑混淆或錯用外切正六邊形面積公式 2√3。"
                }
              }
            },
            {
              id: "m3-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "設 ω = cos 120° + i sin 120° 為方程式 z³ = 1 的非實數根，求 (1 + ω - ω²)(1 - ω + ω²) 之值為何？",
              options: [
                { label: "A", text: "1" },
                { label: "B", text: "4" },
                { label: "C", text: "-4" },
                { label: "D", text: "2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：因 ω 為 z³ = 1 的非實數根，滿足 ω³ = 1 且 1 + ω + ω² = 0。",
                  "步驟 2：移項替換兩括號：1 + ω = -ω²，故第一括號為 -ω² - ω² = -2ω²；又 1 + ω² = -ω，故第二括號為 -ω - ω = -2ω。",
                  "步驟 3：相乘得 (-2ω²)(-2ω) = 4ω³ = 4 × 1 = 4。"
                ],
                conceptBasis: "1 的三次方根核心性質：ω³ = 1 與 1 + ω + ω² = 0。",
                optionAnalysis: {
                  A: "錯誤原因：直接以平方差展開 1 - (ω - ω²)² 後誤把 (ω - ω²)² 算成 0 而得 1。",
                  B: "正確原因：兩括號分別化為 -2ω² 與 -2ω，相乘得 4ω³ = 4。",
                  C: "錯誤原因：(-2)(-2) 符號誤判為 -4，或誤以為 ω³ = -1。",
                  D: "錯誤原因：將 1 + ω - ω² 誤化簡為 -ω²（漏合併同類項），導致算出 2 或 1。"
                }
              }
            },
            {
              id: "m3-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科進階",
              stem: "方程式 z⁴ = -4 在複數平面上的四個複數根依序連接構成一個正方形，求此正方形的周長與面積分別為何？",
              options: [
                { label: "A", text: "周長 4√2，面積 2" },
                { label: "B", text: "周長 4√2，面積 4" },
                { label: "C", text: "周長 8，面積 2" },
                { label: "D", text: "周長 8，面積 4" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：將 -4 化為標準極式：-4 = 4(cos 180° + i sin 180°)。",
                  "步驟 2：求四個 4 次方根之模長 R = 4^(1/4) = √2，幅角分別為 45°, 135°, 225°, 315°。",
                  "步驟 3：四根即為 1 + i、-1 + i、-1 - i、1 - i，構成正方形對角線長為 2R = 2√2。",
                  "步驟 4：正方形邊長為 (2√2)/√2 = 2，故周長 = 4 × 2 = 8，面積 = 2² = 4。"
                ],
                conceptBasis: "一般複數 n 次方根極式求法與圓內接正方形邊長、周長、面積關係。",
                optionAnalysis: {
                  A: "錯誤原因：誤將外接圓半徑 √2 直接當成正方形邊長，算出周長 4√2、面積 2。",
                  B: "錯誤原因：面積算對為對角線乘積一半 (2√2)²/2 = 4，但周長卻誤以半徑 √2 × 4 計算。",
                  C: "錯誤原因：算對邊長 2 得周長 8，但面積錯套用半徑平方 (√2)² = 2。",
                  D: "正確原因：四頂點為 (±1, ±1)，邊長為 2，周長為 8、面積為 4。"
                }
              }
            },
            {
              id: "m3-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "設 ωₖ = cos(2kπ/5) + i sin(2kπ/5)（k = 1, 2, 3, 4）為方程式 z⁵ = 1 的四個非 1 複數根，求乘積 (1 - ω₁)(1 - ω₂)(1 - ω₃)(1 - ω₄) 之值為何？",
              options: [
                { label: "A", text: "5" },
                { label: "B", text: "1" },
                { label: "C", text: "4" },
                { label: "D", text: "0" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：因 z⁵ - 1 的五個根為 1, ω₁, ω₂, ω₃, ω₄，故可因式分解為 z⁵ - 1 = (z - 1)(z - ω₁)(z - ω₂)(z - ω₃)(z - ω₄)。",
                  "步驟 2：另一方面，由等比級數因式分解知 z⁵ - 1 = (z - 1)(z⁴ + z³ + z² + z + 1)。",
                  "步驟 3：兩邊消去 (z - 1) 得對所有複數皆成立的多項式恆等式：(z - ω₁)(z - ω₂)(z - ω₃)(z - ω₄) = z⁴ + z³ + z² + z + 1。",
                  "步驟 4：令 z = 1 代入，即得 (1 - ω₁)(1 - ω₂)(1 - ω₃)(1 - ω₄) = 1 + 1 + 1 + 1 + 1 = 5。"
                ],
                conceptBasis: "分圓多項式恆等式與單位根幾何弦長乘積性質 ∏(k=1..n-1)(1 - ωₖ) = n。",
                optionAnalysis: {
                  A: "正確原因：由分圓多項式恆等式代入 z = 1，得 1⁴ + 1³ + 1² + 1 + 1 = 5。",
                  B: "錯誤原因：誤把四個非 1 單位根的乘積 ω₁ω₂ω₃ω₄ = 1 當成 (1 - ωₖ) 的乘積。",
                  C: "錯誤原因：數錯項數（誤以為四次多項式只有 4 項相加），答成 4。",
                  D: "錯誤原因：忘記先消去 (z - 1)，直接把 z = 1 代入 z⁵ - 1 而得出 0。"
                }
              }
            }
          ]
        },
        {
          id: "m3-2-u3",
          gradeId: "m3",
          gradeLabel: "高三",
          semesterId: "m3-2",
          semesterLabel: "三下",
          bookLabel: "選修數甲（下）",
          track: "數甲",
          code: "Ch3",
          title: "二次曲線",
          subtitle: "拋物線焦點準線、橢圓兩焦點和定值、雙曲線漸近線與共軛軸、光學性質與切線",
          examTags: ["分科數甲必考", "圓錐曲線幾何", "光學反射與切線"],
          summary:
            "從幾何軌跡定義出發，掌握拋物線、橢圓與雙曲線的標準式、焦點、準線、漸近線與 a/b/c 關係，並深入應用二次曲線的光學反射性質、焦點三角形與切線公式。",
          lessons: {
            basic: {
              focus: "熟練拋物線的焦點準線等距定義與正焦弦長，以及橢圓的兩焦點距離和定值與 a² = b² + c²",
              keyPoints: [
                {
                  heading: "拋物線定義、標準式與焦點準線",
                  content:
                    "拋物線是平面上到定點（焦點 F）與到定直線（準線 L）距離相等之動點軌跡：d(P, F) = d(P, L)。頂點在原點、焦距參數 c 的標準式為 y² = 4cx（開口向右 c > 0 或向左 c < 0，焦點 (c, 0)，準線 x = -c）與 x² = 4cy（開口向上或向下）。過焦點垂直對稱軸的弦稱為正焦弦，其長度恆為 |4c|。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msup><mrow><mo>(</mo><mi>y</mi><mo>-</mo><mi>k</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><mn>4</mn><mi>c</mi><mo>(</mo><mi>x</mi><mo>-</mo><mi>h</mi><mo>)</mo><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mo>正焦弦長</mo><mo>=</mo><mo>|</mo><mn>4</mn><mi>c</mi><mo>|</mo></mrow></math>",
                  svgCaption: "拋物線 y² = 4cx：動點 P 到焦點 F 與準線 L 等距，正焦弦長 4|c|",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"拋物線頂點焦點準線等距定義與正焦弦長幾何圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u6-d1-arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#334155\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"62\" y1=\"132\" x2=\"294\" y2=\"132\" stroke=\"#334155\" stroke-width=\"1.5\" marker-end=\"url(#m3u6-d1-arr)\"/><line x1=\"104\" y1=\"50\" x2=\"104\" y2=\"204\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"5,3\"/><path d=\"M 264 56 Q 40 132, 264 208\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.6\"/><line x1=\"200\" y1=\"66\" x2=\"200\" y2=\"198\" stroke=\"#059669\" stroke-width=\"1.8\" stroke-dasharray=\"3,3\"/><line x1=\"104\" y1=\"76\" x2=\"226\" y2=\"76\" stroke=\"#7c3aed\" stroke-width=\"2\"/><line x1=\"226\" y1=\"76\" x2=\"200\" y2=\"132\" stroke=\"#7c3aed\" stroke-width=\"2\"/><circle cx=\"152\" cy=\"132\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"200\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"226\" cy=\"76\" r=\"4.5\" fill=\"#7c3aed\"/><circle cx=\"104\" cy=\"76\" r=\"3.5\" fill=\"#7c3aed\"/><rect x=\"308\" y=\"52\" width=\"156\" height=\"154\" rx=\"10\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/><text x=\"148\" y=\"148\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#0f172a\">V(0,0)</text><text x=\"208\" y=\"148\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">F(c,0)</text><text x=\"236\" y=\"76\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#7c3aed\">P</text><text x=\"96\" y=\"76\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#7c3aed\">H</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">拋物線定義：d(P, F) = d(P, L) 與正焦弦 4|c|</text><text x=\"104\" y=\"219\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">準線 x = -c</text><text x=\"164\" y=\"68\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#6d28d9\">PH = PF</text><text x=\"200\" y=\"214\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">正焦弦長 4c</text><text x=\"386\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1e40af\">拋物線四要素</text><text x=\"386\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">標準式 y² = 4cx</text><text x=\"386\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">頂點在 F 與 L 中點</text><text x=\"386\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">焦距 |VF| = |c|</text><text x=\"386\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#047857\">正焦弦長 = |4c|</text><text x=\"386\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">一次項定開口方向</text></g></svg>"
                },
                {
                  heading: "橢圓定義、標準式與 a、b、c 畢氏關係",
                  content:
                    "橢圓是平面上到兩定點（焦點 F₁、F₂）距離之和恆為定值 2a（2a > 2c = F₁F₂）的動點軌跡：PF₁ + PF₂ = 2a。長軸長 2a、短軸長 2b、焦距 2c，三者滿足 a² = b² + c²（a 最大！）。標準式 x²/a² + y²/b² = 1（左右型）或 x²/b² + y²/a² = 1（上下型），長軸永遠落在分母較大的變數軸上，正焦弦長為 2b²/a。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mfrac><msup><mi>x</mi><mn>2</mn></msup><msup><mi>a</mi><mn>2</mn></msup></mfrac><mo>+</mo><mfrac><msup><mi>y</mi><mn>2</mn></msup><msup><mi>b</mi><mn>2</mn></msup></mfrac><mo>=</mo><mn>1</mn><mspace width=\"0.8em\"/><mo>(</mo><mi>a</mi><mo>&gt;</mo><mi>b</mi><mo>&gt;</mo><mn>0</mn><mo>)</mo><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><msup><mi>a</mi><mn>2</mn></msup><mo>=</mo><msup><mi>b</mi><mn>2</mn></msup><mo>+</mo><msup><mi>c</mi><mn>2</mn></msup></mrow></math>",
                  svgCaption: "橢圓幾何結構：半長軸 a 為斜邊滿足 a² = b² + c²，且 PF₁ + PF₂ = 2a",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"橢圓長軸2a短軸2b焦距2c與兩焦點距離和定值圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"132\" x2=\"286\" y2=\"132\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/><line x1=\"166\" y1=\"52\" x2=\"166\" y2=\"212\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/><ellipse cx=\"166\" cy=\"132\" rx=\"102\" ry=\"62\" fill=\"#eff6ff\" opacity=\"0.7\" stroke=\"#2563eb\" stroke-width=\"2.6\"/><line x1=\"85\" y1=\"132\" x2=\"216\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"247\" y1=\"132\" x2=\"216\" y2=\"78\" stroke=\"#dc2626\" stroke-width=\"2\"/><line x1=\"166\" y1=\"70\" x2=\"247\" y2=\"132\" stroke=\"#059669\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/><circle cx=\"85\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"247\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"216\" cy=\"78\" r=\"4.5\" fill=\"#7c3aed\"/><circle cx=\"166\" cy=\"70\" r=\"3.5\" fill=\"#059669\"/><rect x=\"308\" y=\"52\" width=\"156\" height=\"154\" rx=\"10\" fill=\"#ecfdf5\" stroke=\"#86efac\" stroke-width=\"1.4\"/><text x=\"85\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">F₁(-c,0)</text><text x=\"247\" y=\"148\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">F₂(c,0)</text><text x=\"226\" y=\"72\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#7c3aed\">P</text><text x=\"158\" y=\"104\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">b</text><text x=\"208\" y=\"126\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#0f172a\">c</text><text x=\"202\" y=\"92\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#059669\">a</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">橢圓幾何性質：PF₁ + PF₂ = 2a 且 a² = b² + c²</text><text x=\"166\" y=\"212\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">長軸 2a（最大）、短軸 2b</text><text x=\"386\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#047857\">橢圓核心公式</text><text x=\"386\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">誰分母大誰當長軸</text><text x=\"386\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">a² = b² + c² (a最大)</text><text x=\"386\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">焦點三角形周長</text><text x=\"386\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#1d4ed8\">= 2a + 2c</text><text x=\"386\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">正焦弦長 = 2b² / a</text></g></svg>"
                }
              ],
              quickCheck:
                "口訣：『橢圓 a 最大（a² = b² + c²）、雙曲線 c 最大（c² = a² + b²）；橢圓看誰分母大，雙曲線看誰係數正。』"
            },
            standard: {
              focus: "掌握雙曲線漸近線與共軛軸幾何結構，並熟練拋物線與橢圓的光學反射性質",
              keyPoints: [
                {
                  heading: "雙曲線標準式、漸近線與共軛軸",
                  content:
                    "雙曲線是平面上到兩焦點距離之「差的絕對值」恆為定值 2a（0 < 2a < 2c）的動點軌跡：|PF₁ - PF₂| = 2a。三參數滿足 c² = a² + b²（c 最大，a 與 b 大小不限！）。貫軸長 2a、共軛軸長 2b，左右型標準式 x²/a² - y²/b² = 1，將右邊常數 1 改為 0 即速得兩條漸近線 y = ±(b/a)x（即 bx ± ay = 0）。若 a = b 稱為等軸雙曲線，兩漸近線互相垂直。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mfrac><msup><mi>x</mi><mn>2</mn></msup><msup><mi>a</mi><mn>2</mn></msup></mfrac><mo>-</mo><mfrac><msup><mi>y</mi><mn>2</mn></msup><msup><mi>b</mi><mn>2</mn></msup></mfrac><mo>=</mo><mn>1</mn><mspace width=\"0.8em\"/><mo>⇒</mo><mspace width=\"0.4em\"/><mo>漸近線</mo><mspace width=\"0.3em\"/><mi>y</mi><mo>=</mo><mo>±</mo><mfrac><mi>b</mi><mi>a</mi></mfrac><mi>x</mi><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><msup><mi>c</mi><mn>2</mn></msup><mo>=</mo><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></math>",
                  svgCaption: "雙曲線左右兩支、中心輔助矩形（2a×2b）對角線即為漸近線 y = ±(b/a)x",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"雙曲線左右兩支貫軸共軛軸輔助矩形與兩條漸近線圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"132\" x2=\"286\" y2=\"132\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/><line x1=\"166\" y1=\"48\" x2=\"166\" y2=\"216\" stroke=\"#94a3b8\" stroke-width=\"1.3\"/><rect x=\"122\" y=\"99\" width=\"88\" height=\"66\" fill=\"#fef3c7\" opacity=\"0.5\" stroke=\"#d97706\" stroke-width=\"1.3\" stroke-dasharray=\"3,2\"/><line x1=\"62\" y1=\"54\" x2=\"270\" y2=\"210\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"5,3\"/><line x1=\"62\" y1=\"210\" x2=\"270\" y2=\"54\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"5,3\"/><path d=\"M 264 62 Q 210 100, 210 132 Q 210 164, 264 202\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.6\"/><path d=\"M 68 62 Q 122 100, 122 132 Q 122 164, 68 202\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.6\"/><circle cx=\"111\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"221\" cy=\"132\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"122\" cy=\"132\" r=\"3.5\" fill=\"#1d4ed8\"/><circle cx=\"210\" cy=\"132\" r=\"3.5\" fill=\"#1d4ed8\"/><rect x=\"308\" y=\"52\" width=\"156\" height=\"154\" rx=\"10\" fill=\"#fef2f2\" stroke=\"#fca5a5\" stroke-width=\"1.4\"/><text x=\"102\" y=\"148\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">F₁</text><text x=\"230\" y=\"148\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">F₂</text><text x=\"188\" y=\"126\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#0f172a\">a</text><text x=\"158\" y=\"118\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#b45309\">b</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">雙曲線、輔助矩形與漸近線 y = ±(b/a)x</text><text x=\"258\" y=\"52\" text-anchor=\"end\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">漸近線</text><text x=\"166\" y=\"219\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">矩形對角線半長 = c = √(a²+b²)</text><text x=\"386\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b91c1c\">雙曲線速記要訣</text><text x=\"386\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">正係數項定貫軸方向</text><text x=\"386\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">c² = a² + b² (c最大)</text><text x=\"386\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">右邊 1 換 0 得漸近線</text><text x=\"386\" y=\"168\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">已知漸近線設方程：</text><text x=\"386\" y=\"188\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#4f46e5\">(bx-ay)(bx+ay) = k</text></g></svg>"
                },
                {
                  heading: "二次曲線的光學反射性質",
                  content:
                    "① 拋物線光學性質：平行於對稱軸入射的光線經拋物面反射後，必全部匯聚於焦點 F（衛星碟形天線、太陽能聚光器）；反之由焦點發出的光源經反射必成平行光束（汽車頭燈、手電筒）。② 橢圓光學性質：由一焦點 F₁ 發出的光線經橢圓面反射後，必精準通過另一焦點 F₂（體外震波碎石機、回音廊效應）。③ 雙曲線光學性質：瞄準一焦點入射的光線反射後看似由另一焦點射出。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mo>拋物線：平行軸</mo><mo>↔</mo><mo>焦點</mo><mspace width=\"0.3em\"/><mi>F</mi><mspace width=\"0.9em\"/><mo>；</mo><mspace width=\"0.9em\"/><mo>橢圓：</mo><msub><mi>F</mi><mn>1</mn></msub><mo>→</mo><mi>P</mi><mo>→</mo><msub><mi>F</mi><mn>2</mn></msub><mspace width=\"0.4em\"/><mo>(</mo><mo>法線平分</mo><mo>∠</mo><msub><mi>F</mi><mn>1</mn></msub><mi>P</mi><msub><mi>F</mi><mn>2</mn></msub><mo>)</mo></mrow></math>",
                  svgCaption: "左：拋物面平行入射光聚焦至焦點 F；右：橢圓由焦點 F₁ 發出光線反射直達 F₂",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"拋物線平行光聚焦與橢圓雙焦點反射光學性質對照圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><defs><marker id=\"m3u6-d4-r\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#dc2626\"/></marker><marker id=\"m3u6-d4-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2563eb\"/></marker></defs><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"48\" width=\"214\" height=\"168\" rx=\"8\" fill=\"#fffbeb\" stroke=\"#fcd34d\" stroke-width=\"1.4\"/><rect x=\"248\" y=\"48\" width=\"214\" height=\"168\" rx=\"8\" fill=\"#eff6ff\" stroke=\"#93c5fd\" stroke-width=\"1.4\"/><path d=\"M 190 78 Q 10 136, 190 194\" fill=\"none\" stroke=\"#b45309\" stroke-width=\"2.6\"/><line x1=\"46\" y1=\"136\" x2=\"214\" y2=\"136\" stroke=\"#94a3b8\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/><line x1=\"214\" y1=\"96\" x2=\"136\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"1.8\" marker-end=\"url(#m3u6-d4-r)\"/><line x1=\"136\" y1=\"96\" x2=\"144\" y2=\"132\" stroke=\"#dc2626\" stroke-width=\"1.8\" marker-end=\"url(#m3u6-d4-r)\"/><line x1=\"214\" y1=\"176\" x2=\"136\" y2=\"176\" stroke=\"#dc2626\" stroke-width=\"1.8\" marker-end=\"url(#m3u6-d4-r)\"/><line x1=\"136\" y1=\"176\" x2=\"144\" y2=\"140\" stroke=\"#dc2626\" stroke-width=\"1.8\" marker-end=\"url(#m3u6-d4-r)\"/><circle cx=\"145\" cy=\"136\" r=\"4.5\" fill=\"#dc2626\"/><ellipse cx=\"355\" cy=\"136\" rx=\"86\" ry=\"54\" fill=\"#ffffff\" stroke=\"#1d4ed8\" stroke-width=\"2.4\"/><line x1=\"298\" y1=\"136\" x2=\"382\" y2=\"86\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#m3u6-d4-b)\"/><line x1=\"382\" y1=\"86\" x2=\"410\" y2=\"131\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#m3u6-d4-b)\"/><line x1=\"298\" y1=\"136\" x2=\"344\" y2=\"189\" stroke=\"#059669\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><line x1=\"344\" y1=\"189\" x2=\"412\" y2=\"136\" stroke=\"#059669\" stroke-width=\"1.6\" stroke-dasharray=\"3,2\"/><circle cx=\"298\" cy=\"136\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"412\" cy=\"136\" r=\"4.5\" fill=\"#dc2626\"/><circle cx=\"382\" cy=\"86\" r=\"3.5\" fill=\"#2563eb\"/><text x=\"156\" y=\"148\" text-anchor=\"start\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">F</text><text x=\"298\" y=\"152\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">F₁</text><text x=\"412\" y=\"152\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">F₂</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">二次曲線光學反射性質：衛星天線與碎石機原理</text><text x=\"125\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#b45309\">拋物面：平行光聚於 F</text><text x=\"125\" y=\"208\" text-anchor=\"middle\" font-size=\"10\" fill=\"#92400e\">應用：衛星天線、汽車頭燈</text><text x=\"355\" y=\"68\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d4ed8\">橢圓面：F₁ 反射必達 F₂</text><text x=\"355\" y=\"208\" text-anchor=\"middle\" font-size=\"10\" fill=\"#1e40af\">應用：震波碎石機、回音廊</text></g></svg>"
                }
              ],
              examTrend:
                "分科測驗數甲必考「橢圓／雙曲線焦點三角形結合餘弦定理求面積」、「已知漸近線設 (bx-ay)(bx+ay)=k 求雙曲線」、「拋物線利用定義將 PF 轉成到準線水平距離求最短路徑」，以及「曲線上點之半代換切線公式」。"
            },
            advanced: {
              focus: "以離心率 e = c/a 統一三類圓錐曲線，並熟練半代換切線公式與光學法線角平分定理",
              keyPoints: [
                {
                  heading: "二次曲線切線公式（半代換）與離心率統一觀點",
                  content:
                    "點 P(x₀, y₀) 在標準二次曲線上時，其切線方程式可由「半代換法」瞬間寫出：將 x² 換成 x₀x、y² 換成 y₀y、x 換成 (x+x₀)/2、y 換成 (y+y₀)/2。例如橢圓 x²/a² + y²/b² = 1 在 (x₀, y₀) 的切線為 x₀x/a² + y₀y/b² = 1。此外，圓錐曲線可統一以離心率 e = d(P, F)/d(P, L) = c/a 分類：e = 0 為圓、0 < e < 1 為橢圓、e = 1 為拋物線、e > 1 為雙曲線。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><mfrac><mrow><msub><mi>x</mi><mn>0</mn></msub><mi>x</mi></mrow><msup><mi>a</mi><mn>2</mn></msup></mfrac><mo>±</mo><mfrac><mrow><msub><mi>y</mi><mn>0</mn></msub><mi>y</mi></mrow><msup><mi>b</mi><mn>2</mn></msup></mfrac><mo>=</mo><mn>1</mn><mspace width=\"0.8em\"/><mo>；</mo><mspace width=\"0.8em\"/><mi>e</mi><mo>=</mo><mfrac><mrow><mi>d</mi><mo>(</mo><mi>P</mi><mo>,</mo><mi>F</mi><mo>)</mo></mrow><mrow><mi>d</mi><mo>(</mo><mi>P</mi><mo>,</mo><mi>L</mi><mo>)</mo></mrow></mfrac><mo>=</mo><mfrac><mi>c</mi><mi>a</mi></mfrac></mrow></math>",
                  isExtended: false,
                  svgCaption: "橢圓在點 P 處的切線與法線平分 ∠F₁PF₂，右欄統整離心率 e 四類判別",
                  svgDiagram:
                    "<svg viewBox=\"0 0 480 240\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"橢圓切線與法線角平分幾何及離心率e統一分類圖\" font-family=\"system-ui, -apple-system, 'Noto Sans TC', 'Microsoft JhengHei', sans-serif\"><rect x=\"2\" y=\"2\" width=\"476\" height=\"236\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.5\"/><ellipse cx=\"162\" cy=\"144\" rx=\"94\" ry=\"56\" fill=\"#eef2ff\" opacity=\"0.6\" stroke=\"#4f46e5\" stroke-width=\"2.4\"/><line x1=\"90\" y1=\"144\" x2=\"214\" y2=\"97\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"234\" y1=\"144\" x2=\"214\" y2=\"97\" stroke=\"#2563eb\" stroke-width=\"1.8\"/><line x1=\"148\" y1=\"69\" x2=\"272\" y2=\"122\" stroke=\"#dc2626\" stroke-width=\"2.4\"/><line x1=\"214\" y1=\"97\" x2=\"184\" y2=\"168\" stroke=\"#059669\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/><circle cx=\"90\" cy=\"144\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"234\" cy=\"144\" r=\"4\" fill=\"#1d4ed8\"/><circle cx=\"214\" cy=\"97\" r=\"4.5\" fill=\"#dc2626\"/><rect x=\"302\" y=\"52\" width=\"162\" height=\"154\" rx=\"10\" fill=\"#f5f3ff\" stroke=\"#c4b5fd\" stroke-width=\"1.4\"/><text x=\"90\" y=\"160\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">F₁</text><text x=\"234\" y=\"160\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#1d4ed8\">F₂</text><text x=\"222\" y=\"90\" text-anchor=\"start\" font-size=\"11\" font-weight=\"700\" fill=\"#dc2626\">P(x₀,y₀)</text><g class=\"svg-anno\"><text x=\"240\" y=\"28\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"700\" fill=\"#0f172a\">切線與法線角平分性質及離心率 e 統一判別</text><text x=\"162\" y=\"64\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#dc2626\">切線 T</text><text x=\"176\" y=\"182\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"700\" fill=\"#047857\">法線 N (角平分)</text><text x=\"383\" y=\"76\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#5b21b6\">離心率 e = c / a</text><text x=\"383\" y=\"100\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0f172a\">• e = 0 ：圓</text><text x=\"383\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#1d4ed8\">• 0 &lt; e &lt; 1：橢圓</text><text x=\"383\" y=\"144\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#b45309\">• e = 1 ：拋物線</text><text x=\"383\" y=\"166\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"600\" fill=\"#dc2626\">• e &gt; 1 ：雙曲線</text><text x=\"383\" y=\"190\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">準線距中心 a²/c</text></g></svg>"
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "一般二元二次方程式判別式 Δ = B² - 4AC 與準線第二定義",
                  content:
                    "對含旋轉項的二元二次式 Ax² + Bxy + Cy² + Dx + Ey + F = 0，不需先旋轉座標軸即可由旋轉不變量判別式 B² - 4AC 快速判定非退化曲線類型：B² - 4AC < 0 為橢圓（或圓），B² - 4AC = 0 為拋物線，B² - 4AC > 0 為雙曲線。此外，橢圓與雙曲線亦各自擁有對應焦點 (±c, 0) 之準線 x = ±a²/c，滿足統一軌跡比值 d(P, F)/d(P, L) = e = c/a。",
                  formula:
                    "<math xmlns=\"http://www.w3.org/1998/Math/MathML\"><mrow><msup><mi>B</mi><mn>2</mn></msup><mo>-</mo><mn>4</mn><mi>A</mi><mi>C</mi><mo>：</mo><mo>&lt;</mo><mn>0</mn><mo>(</mo><mo>橢圓</mo><mo>)</mo><mspace width=\"0.5em\"/><mo>/</mo><mspace width=\"0.5em\"/><mo>=</mo><mn>0</mn><mo>(</mo><mo>拋物線</mo><mo>)</mo><mspace width=\"0.5em\"/><mo>/</mo><mspace width=\"0.5em\"/><mo>&gt;</mo><mn>0</mn><mo>(</mo><mo>雙曲線</mo><mo>)</mo></mrow></math>"
                }
              ]
            }
          },
          confusions: [
            {
              title: "橢圓 vs 雙曲線的四大易錯對比",
              compareTable: {
                headers: ["比較維度", "橢圓", "雙曲線"],
                rows: [
                  ["a, b, c 關係", "a² = b² + c²（a 永遠最大）", "c² = a² + b²（c 永遠最大，a 可小於 b）"],
                  ["焦點方向判別", "看誰的分母較大（與正負無關，皆正）", "看誰的係數為正（與分母大小無關！）"],
                  ["兩焦點距離關係", "PF₁ + PF₂ = 2a > 2c", "|PF₁ - PF₂| = 2a < 2c"],
                  ["離心率範圍", "0 < e = c/a < 1（愈近 0 愈圓）", "e = c/a > 1（愈大開口愈闊）"]
                ]
              },
              trapAlert: "雙曲線最高頻失分陷阱：看到 x²/9 - y²/16 = 1 時，千萬不要因為 16 > 9 就誤判焦點在 y 軸！雙曲線焦點永遠跟著「正號項」，這裡 x² 為正故貫軸與焦點皆在 x 軸（a=3, b=4, c=5）。"
            },
            {
              title: "拋物線正焦弦長 |4c| 與焦距 |c| 的倍數混淆",
              compareTable: {
                headers: ["項目", "幾何意義", "在 (y-k)² = 4c(x-h) 中數值"],
                rows: [
                  ["頂點到焦點距離", "焦距 |VF|", "|c|"],
                  ["焦點到準線距離", "d(F, L) = 2|VF|", "2|c|"],
                  ["正焦弦長", "過焦點垂直對稱軸的弦長", "|4c|（即一次項係數絕對值）"]
                ]
              },
              trapAlert: "標準式 (y - 2)² = -12(x + 1) 中，正焦弦長直接讀一次項係數絕對值 12，焦距參數則是 c = -12 / 4 = -3（不是 -12 也不是 -6）。"
            }
          ],
          questions: [
            {
              id: "m3-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "數甲基礎",
              stem: "已知拋物線方程式為 (y - 2)² = -12(x + 1)，求此拋物線的焦點坐標與正焦弦長分別為何？",
              options: [
                { label: "A", text: "焦點 (-4, 2)，正焦弦長 12" },
                { label: "B", text: "焦點 (2, 2)，正焦弦長 12" },
                { label: "C", text: "焦點 (-4, 2)，正焦弦長 6" },
                { label: "D", text: "焦點 (-1, -1)，正焦弦長 12" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：由標準式 (y - 2)² = -12(x + 1) 讀出頂點 V(-1, 2)，且 y 為平方項、x 為一次項故為左右開口。",
                  "步驟 2：由 4c = -12 解得 c = -3（開口向左），故焦點位於頂點左側 3 單位：F(-1 - 3, 2) = (-4, 2)。",
                  "步驟 3：正焦弦長等於 |4c| = |-12| = 12。"
                ],
                conceptBasis: "拋物線標準式 (y - k)² = 4c(x - h) 之頂點、焦點 (h + c, k) 與正焦弦長 |4c|。",
                optionAnalysis: {
                  A: "正確原因：頂點 (-1, 2) 向左移動 |c| = 3 單位得焦點 (-4, 2)，正焦弦長為 |4c| = 12。",
                  B: "錯誤原因：將頂點 (-1, 2) 向右加 3 得 (2, 2)，其實那是準線 x = 2 上的對稱點而非焦點。",
                  C: "錯誤原因：將正焦弦長誤記成 |2c| = 6 而非 |4c| = 12。",
                  D: "錯誤原因：搞錯開口方向，誤把拋物線當成開口向下而從 y 坐標減 3 得 (-1, -1)。"
                }
              }
            },
            {
              id: "m3-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "數甲基礎",
              stem: "已知橢圓 (x - 1)² / 25 + (y + 2)² / 9 = 1 的兩焦點為 F₁、F₂，若點 P 為此橢圓上任一點，求兩焦點距離 F₁F₂ 與距離和 PF₁ + PF₂ 分別為何？",
              options: [
                { label: "A", text: "4 與 5" },
                { label: "B", text: "6 與 10" },
                { label: "C", text: "8 與 10" },
                { label: "D", text: "8 與 25" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由分母較大者得 a² = 25 ⇒ a = 5，短軸平方 b² = 9 ⇒ b = 3。",
                  "步驟 2：由橢圓畢氏關係 c = √(a² - b²) = √(25 - 9) = 4。",
                  "步驟 3：兩焦點距離 F₁F₂ = 2c = 8；由橢圓定義，PF₁ + PF₂ = 2a = 10。"
                ],
                conceptBasis: "橢圓標準式參數 a² = b² + c²、焦距 2c 與定義 PF₁ + PF₂ = 2a。",
                optionAnalysis: {
                  A: "錯誤原因：分別答成了半焦距 c = 4 與半長軸 a = 5，兩者皆忘記乘以 2。",
                  B: "錯誤原因：誤將短軸長 2b = 6 當成兩焦點距離 2c。",
                  C: "正確原因：a = 5, b = 3, c = 4，故 F₁F₂ = 2c = 8 且 PF₁ + PF₂ = 2a = 10。",
                  D: "錯誤原因：忘記將 a² = 25 開根號乘 2，誤以為距離和為 a² = 25。"
                }
              }
            },
            {
              id: "m3-2-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "數甲基礎",
              stem: "已知雙曲線方程式為 x² / 9 - y² / 16 = 1，求其兩條漸近線方程式與兩焦點坐標分別為何？",
              options: [
                { label: "A", text: "y = ±(3/4)x，焦點 (±5, 0)" },
                { label: "B", text: "y = ±(4/3)x，焦點 (±√7, 0)" },
                { label: "C", text: "y = ±(4/3)x，焦點 (0, ±5)" },
                { label: "D", text: "y = ±(4/3)x，焦點 (±5, 0)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：x² 項係數為正，故為左右開口雙曲線（貫軸與焦點皆在 x 軸上），且 a² = 9 ⇒ a = 3、b² = 16 ⇒ b = 4。",
                  "步驟 2：由雙曲線關係 c = √(a² + b²) = √(9 + 16) = 5，故焦點坐標為 (±5, 0)。",
                  "步驟 3：將常數 1 改為 0 得漸近線 x²/9 - y²/16 = 0 ⇒ y = ±(4/3)x。"
                ],
                conceptBasis: "雙曲線標準式 c² = a² + b²、正係數項定焦點軸與漸近線 y = ±(b/a)x。",
                optionAnalysis: {
                  A: "錯誤原因：將漸近線斜率 b/a = 4/3 倒寫成 a/b = 3/4。",
                  B: "錯誤原因：誤套用橢圓公式 c = √(|a² - b²|) = √(16 - 9) = √7。",
                  C: "錯誤原因：受橢圓思維影響，誤以為分母 16 較大焦點就在 y 軸上。",
                  D: "正確原因：x² 為正項故焦點在 (±5, 0)，漸近線為 y = ±(4/3)x。"
                }
              }
            },
            {
              id: "m3-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "已知橢圓 x² / 25 + y² / 9 = 1 的兩焦點為 F₁、F₂，點 P 為此橢圓上一點且滿足 ∠F₁PF₂ = 90°，求焦點三角形 △PF₁F₂ 的面積為何？",
              options: [
                { label: "A", text: "18" },
                { label: "B", text: "9" },
                { label: "C", text: "12" },
                { label: "D", text: "16" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：由標準式得 a = 5、b = 3，故 c = √(25 - 9) = 4，焦距 F₁F₂ = 2c = 8（因 b < c，短軸頂點張角大於 90°，故直角點 P 必存在）。",
                  "步驟 2：設 r₁ = PF₁、r₂ = PF₂，由橢圓定義 r₁ + r₂ = 2a = 10；由直角畢氏定理 r₁² + r₂² = (2c)² = 64。",
                  "步驟 3：利用乘法公式 2r₁r₂ = (r₁ + r₂)² - (r₁² + r₂²) = 100 - 64 = 36 ⇒ r₁r₂ = 18。",
                  "步驟 4：直角三角形 △PF₁F₂ 面積 = (1/2) r₁r₂ = 9（亦可直接以通式 b² tan(θ/2) = 9 tan 45° = 9 驗算）。"
                ],
                conceptBasis: "橢圓焦點三角形定義 r₁ + r₂ = 2a 結合畢氏定理（或餘弦定理面積通式 b² tan(θ/2)）。",
                optionAnalysis: {
                  A: "錯誤原因：算出兩股乘積 r₁r₂ = 18 後忘記乘以三角形面積係數 1/2。",
                  B: "正確原因：r₁r₂ = 18，故直角三角形面積為 (1/2)(18) = 9。",
                  C: "錯誤原因：誤將點 P 當作短軸頂點 (0, 3)，算出 (1/2)(2c)(b) = (1/2)(8)(3) = 12（該處張角並非 90°）。",
                  D: "錯誤原因：誤把 c² = 16 代入通式（將 b² 與 c² 記反）。"
                }
              }
            },
            {
              id: "m3-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "有一座拋物面衛星天線，其軸截面為拋物線 y² = 8x。一束平行於對稱軸（x 軸）的電磁波射向天線內壁點 P(2, 4)，經反射後必直達焦點 F，求電磁波從 P 點反射至焦點 F 的直線距離 PF 為何？",
              options: [
                { label: "A", text: "4" },
                { label: "B", text: "2" },
                { label: "C", text: "6" },
                { label: "D", text: "8" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：驗證 P(2, 4) 在拋物線上：4² = 16 = 8(2)，成立。",
                  "步驟 2：由 4c = 8 得 c = 2，故焦點為 F(2, 0)、準線為 x = -2。",
                  "步驟 3：由拋物線定義 PF = d(P, 準線) = 2 - (-2) = 4（直接算兩點距離 √[(2-2)² + (4-0)²] = 4 亦吻合）。"
                ],
                conceptBasis: "拋物線光學反射性質與焦點準線等距定義 PF = x₀ + c。",
                optionAnalysis: {
                  A: "正確原因：焦點 F(2, 0) 與準線 x = -2，故 PF = 2 - (-2) = 4。",
                  B: "錯誤原因：只算出焦距 c = 2，誤以為焦距就是 PF 長度。",
                  C: "錯誤原因：誤把 c 當成 4（漏除以 2）算出 2 + 4 = 6。",
                  D: "錯誤原因：將正焦弦全長 4c = 8 直接當作半焦弦 PF 的長度。"
                }
              }
            },
            {
              id: "m3-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科標準",
              stem: "已知一雙曲線以 2x - y = 0 與 2x + y = 0 為兩條漸近線，且圖形通過點 (2, 2)，求此雙曲線的標準式為何？",
              options: [
                { label: "A", text: "y² / 12 - x² / 3 = 1" },
                { label: "B", text: "x² / 4 - y² / 16 = 1" },
                { label: "C", text: "x² / 3 - y² / 12 = 1" },
                { label: "D", text: "x² / 12 - y² / 3 = 1" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由兩條漸近線 2x - y = 0 與 2x + y = 0，直接假設雙曲線方程式為 (2x - y)(2x + y) = k（k ≠ 0），即 4x² - y² = k。",
                  "步驟 2：將通過點 (2, 2) 代入：4(2²) - 2² = 16 - 4 = 12，故 k = 12。",
                  "步驟 3：兩邊同除以 12 化為標準式：x²/3 - y²/12 = 1。"
                ],
                conceptBasis: "已知漸近線反求雙曲線族方程式 (L₁)(L₂) = k（k ≠ 0）。",
                optionAnalysis: {
                  A: "錯誤原因：代入點 (2, 2) 時正負顛倒成 y² - 4x² = 12，導致貫軸變成上下型（代入 (2,2) 得 -1 ≠ 1）。",
                  B: "錯誤原因：未代入點 (2, 2) 定出 k，直接把漸近線斜率 2 湊成 a=2, b=4 而錯寫分母 4 與 16。",
                  C: "正確原因：4x² - y² = 12 同除 12 得 x²/3 - y²/12 = 1，漸近線為 y = ±2x 且過 (2, 2)。",
                  D: "錯誤原因：兩邊同除以 12 時將 4x²/12 誤寫成 x²/12，且把分母 3 與 12 互換。"
                }
              }
            },
            {
              id: "m3-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科進階",
              stem: "求橢圓 x² / 8 + y² / 2 = 1 在其上一點 P(2, 1) 處的切線方程式為何？",
              options: [
                { label: "A", text: "2x + y = 5" },
                { label: "B", text: "x + 2y = 4" },
                { label: "C", text: "x - 2y = 0" },
                { label: "D", text: "x + 4y = 6" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：確認 P(2, 1) 確在橢圓上：2²/8 + 1²/2 = 4/8 + 1/2 = 1，故可直接用曲線上切線公式。",
                  "步驟 2：套用半代換公式 x₀x/8 + y₀y/2 = 1，代入 (x₀, y₀) = (2, 1) 得 2x/8 + y/2 = 1。",
                  "步驟 3：化簡為 x/4 + y/2 = 1，兩邊同乘 4 得切線方程式 x + 2y = 4。"
                ],
                conceptBasis: "二次曲線上點之半代換切線公式 x₀x/a² + y₀y/b² = 1（亦可由隱函數微分 y' = -1/2 驗算）。",
                optionAnalysis: {
                  A: "錯誤原因：寫切線時未除以各自對應分母 8 與 2，直接把點坐標寫成法向量 2x + y = 5。",
                  B: "正確原因：2x/8 + y/2 = 1 同乘 4 即得切線 x + 2y = 4。",
                  C: "錯誤原因：求切線斜率時忘記負號（誤算斜率 +1/2），寫出過原點的直線 x - 2y = 0。",
                  D: "錯誤原因：通分 x/4 + y/2 = 1 時誤將 y/2 乘以 8 卻將 x/4 只乘以 4，造成係數失衡。"
                }
              }
            },
            {
              id: "m3-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "已知平面上動點 P(x, y) 到定點 F(5, 0) 的距離與到定直線 L：x = 9/5 的距離之比值恆為定值 e = 5/3，則動點 P 的軌跡方程式為何？",
              options: [
                { label: "A", text: "x² / 25 + y² / 16 = 1" },
                { label: "B", text: "x² / 16 - y² / 9 = 1" },
                { label: "C", text: "y² / 9 - x² / 16 = 1" },
                { label: "D", text: "x² / 9 - y² / 16 = 1" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：由離心率 e = 5/3 > 1 立刻判知軌跡為雙曲線，焦點 F(5, 0) 表 c = 5 且貫軸在 x 軸。",
                  "步驟 2：由 e = c/a = 5/3 且 c = 5 解得 a = 3（檢驗準線 x = a²/c = 9/5，完全吻合！）。",
                  "步驟 3：再算 b² = c² - a² = 25 - 9 = 16，故標準式為 x²/9 - y²/16 = 1。",
                  "步驟 4：直接代數展開驗算：(x - 5)² + y² = (25/9)(x - 9/5)² ⇒ (16/9)x² - y² = 16 ⇒ x²/9 - y²/16 = 1。"
                ],
                conceptBasis: "圓錐曲線離心率第二定義 d(P, F)/d(P, L) = e = c/a 與準線位置 x = ±a²/c。",
                optionAnalysis: {
                  A: "錯誤原因：誤將離心率 e > 1 判別成橢圓，又錯以 c = 5 當成長軸半徑 a = 5。",
                  B: "錯誤原因：將 a² = 9 與 b² = 16 的位置對調，導致離心率變成 5/4 而非 5/3。",
                  C: "錯誤原因：焦點 F(5, 0) 在 x 軸上卻錯寫成上下型雙曲線（y² 為正項）。",
                  D: "正確原因：c = 5, a = 3, b = 4 且貫軸在 x 軸，軌跡為 x²/9 - y²/16 = 1。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
