window.MATH_DATA_G1 = {
  gradeId: "m1",
  gradeLabel: "高一共同必修",
  semesters: [
    {
      semesterId: "m1-1",
      semesterLabel: "一上",
      bookTitle: "必修數學（第一冊）",
      units: [
        {
          id: "m1-1-u1",
          gradeId: "m1",
          gradeLabel: "高一",
          semesterId: "m1-1",
          semesterLabel: "一上",
          bookLabel: "必修數學一",
          track: "必修",
          code: "Ch1",
          title: "數與式",
          subtitle: "實數系、絕對值不等式、雙重根號、算幾不等式、指數與常用對數入門",
          examTags: ["學測必考", "108課綱必修", "數線距離", "指對數估算"],
          summary:
            "建立有理數與無理數構成的實數完備體系，結合數線距離理解絕對值不等式，並熟練雙重根號化簡、算幾不等式求最值，以及實數指數律與常用對數首數估算。",
          lessons: {
            basic: {
              focus: "辨識實數分類與循環小數化分數，並以數線幾何距離直觀解絕對值不等式",
              keyPoints: [
                {
                  heading: "實數系結構與循環小數化分數",
                  content:
                    "實數 ℝ 由「有理數 ℚ（可表為互質整數比 q/p，包含整數、有限小數與循環小數）」與「無理數 ℝ\\ℚ（無限不循環小數，如 √2、π）」構成，且與數線上的點一一對應。有理數對四則運算（除數不為 0）具封閉性。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>ℕ</mi><mo>⊂</mo><mi>ℤ</mi><mo>⊂</mo><mi>ℚ</mi><mo>⊂</mo><mi>ℝ</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mn>0.</mn><mi>a</mi><mover><mi>b</mi><mo>‾</mo></mover><mo>=</mo><mfrac><mrow><mo>(</mo><mn>10</mn><mi>a</mi><mo>+</mo><mi>b</mi><mo>)</mo><mo>−</mo><mi>a</mi></mrow><mn>90</mn></mfrac></mrow></math>',
                  svgCaption: "實數系巢狀包含關係與無理數補集在數線上的分布示意",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="實數系集合分類與數線示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u1-f1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="34" width="440" height="128" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><rect x="34" y="54" width="280" height="96" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/><rect x="48" y="76" width="182" height="62" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/><rect x="62" y="98" width="94" height="30" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/><rect x="328" y="54" width="118" height="96" rx="10" fill="#fdf2f8" stroke="#db2777" stroke-width="1.6" stroke-dasharray="5 3"/><line x1="36" y1="196" x2="444" y2="196" stroke="#334155" stroke-width="2" marker-end="url(#m1u1-f1-arr)"/><circle cx="110" cy="196" r="3.5" fill="#ca8a04"/><circle cx="192" cy="196" r="3.5" fill="#0d9488"/><circle cx="272" cy="196" r="3.5" fill="#db2777"/><circle cx="364" cy="196" r="3.5" fill="#db2777"/><g class="svg-anno" font-size="11.5"><text x="240" y="26" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e3a8a">實數系 ℝ ＝ 有理數 ℚ ∪ 無理數 (ℝ \\ ℚ)</text><text x="174" y="69" text-anchor="middle" font-weight="700" fill="#0f766e">有理數 ℚ（有限／循環小數）</text><text x="139" y="91" text-anchor="middle" font-weight="700" fill="#a16207">整數 ℤ (..., -1, 0, 1)</text><text x="109" y="117" text-anchor="middle" font-weight="700" fill="#c2410c">自然數 ℕ</text><text x="266" y="117" text-anchor="middle" font-size="11" fill="#0f766e">5/18, 0.27̄</text><text x="387" y="78" text-anchor="middle" font-weight="700" fill="#be185d">無理數 ℝ\\ℚ</text><text x="387" y="102" text-anchor="middle" font-size="11" fill="#9d174d">無限不循環小數</text><text x="387" y="124" text-anchor="middle" font-size="11" fill="#be185d">√2, √3, π, e</text><text x="110" y="216" text-anchor="middle" font-size="11" fill="#a16207">-1</text><text x="192" y="216" text-anchor="middle" font-size="11" fill="#0f766e">0.5</text><text x="272" y="216" text-anchor="middle" font-size="11" fill="#be185d">√2 ≈ 1.414</text><text x="364" y="216" text-anchor="middle" font-size="11" fill="#be185d">π ≈ 3.142</text></g></svg>'
                },
                {
                  heading: "絕對值幾何意義與不等式區間",
                  content:
                    "數線上 |x − a| 代表點 x 與定點 a 的距離。當 r ＞ 0 時，|x − a| ≤ r 表示距離不超過 r 的閉區間 [a − r, a + r]；|x − a| ≥ r 表示位於兩外側的射線區間 x ≤ a − r 或 x ≥ a + r。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>|</mo><mi>x</mi><mo>−</mo><mi>a</mi><mo>|</mo><mo>≤</mo><mi>r</mi><mo>⇔</mo><mi>a</mi><mo>−</mo><mi>r</mi><mo>≤</mo><mi>x</mi><mo>≤</mo><mi>a</mi><mo>+</mo><mi>r</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mo>|</mo><mi>x</mi><mo>−</mo><mi>a</mi><mo>|</mo><mo>≥</mo><mi>r</mi><mo>⇔</mo><mi>x</mi><mo>≤</mo><mi>a</mi><mo>−</mo><mi>r</mi><mtext> 或 </mtext><mi>x</mi><mo>≥</mo><mi>a</mi><mo>+</mo><mi>r</mi></mrow></math>',
                  svgCaption: "絕對值不等式在數線上的幾何距離解區間對照（夾中間 vs. 往兩側）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="絕對值不等式數線區間對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u1-f2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="m1u1-f2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="86" x2="444" y2="86" stroke="#94a3b8" stroke-width="2" marker-end="url(#m1u1-f2-arr)"/><line x1="150" y1="86" x2="330" y2="86" stroke="#2563eb" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="86" r="5" fill="#2563eb"/><circle cx="240" cy="86" r="4" fill="#0f172a"/><circle cx="330" cy="86" r="5" fill="#2563eb"/><path d="M150,70 Q195,54 240,70" fill="none" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3 2"/><path d="M240,70 Q285,54 330,70" fill="none" stroke="#2563eb" stroke-width="1.4" stroke-dasharray="3 2"/><line x1="36" y1="176" x2="444" y2="176" stroke="#94a3b8" stroke-width="2" marker-end="url(#m1u1-f2-arr)"/><line x1="150" y1="176" x2="46" y2="176" stroke="#e11d48" stroke-width="5" marker-end="url(#m1u1-f2-red)"/><line x1="330" y1="176" x2="434" y2="176" stroke="#e11d48" stroke-width="5" marker-end="url(#m1u1-f2-red)"/><circle cx="150" cy="176" r="5" fill="#e11d48"/><circle cx="240" cy="176" r="4" fill="#0f172a"/><circle cx="330" cy="176" r="5" fill="#e11d48"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="30" font-size="12.5" font-weight="700" fill="#1d4ed8">情境一：|x − a| ≤ r（到中心 a 距離不超過 r）</text><text x="195" y="54" font-size="11" fill="#1d4ed8">距 r</text><text x="285" y="54" font-size="11" fill="#1d4ed8">距 r</text><text x="150" y="108" font-weight="700" fill="#1d4ed8">a − r</text><text x="240" y="108" font-weight="700" fill="#0f172a">a</text><text x="330" y="108" font-weight="700" fill="#1d4ed8">a + r</text><text x="240" y="144" font-size="12.5" font-weight="700" fill="#be123c">情境二：|x − a| ≥ r（到中心 a 距離至少為 r）</text><text x="150" y="198" font-weight="700" fill="#be123c">a − r</text><text x="240" y="198" font-weight="700" fill="#0f172a">a</text><text x="330" y="198" font-weight="700" fill="#be123c">a + r</text><text x="240" y="220" font-size="11" fill="#475569">口訣：「小於夾中間，大於往兩邊」；中點即中心 a ＝ (左端＋右端)/2</text></g></svg>'
                }
              ],
              quickCheck:
                "循環小數化分數口訣「循環節幾位寫幾個 9、不循環幾位補幾個 0」；雙重根號先調出內層係數 2，再找和為外數、積為內數的兩正數。"
            },
            standard: {
              focus: "熟練雙重根號化簡、算幾不等式求極值，以及實數指數律變形",
              keyPoints: [
                {
                  heading: "算幾不等式與雙重根號化簡",
                  content:
                    "對任意正實數 a、b，算術平均數必大於或等於幾何平均數，等號成立若且唯若 a ＝ b。在幾何上可由直徑為 a ＋ b 的半圓直接看出：半徑 (a＋b)/2 恆不小於圓周垂線高 √(ab)。雙重根號則透過配成完全平方式化簡。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mn>2</mn></mfrac><mo>≥</mo><msqrt><mrow><mi>a</mi><mi>b</mi></mrow></msqrt><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msqrt><mrow><mo>(</mo><mi>x</mi><mo>+</mo><mi>y</mi><mo>)</mo><mo>±</mo><mn>2</mn><msqrt><mrow><mi>x</mi><mi>y</mi></mrow></msqrt></mrow></msqrt><mo>=</mo><msqrt><mi>x</mi></msqrt><mo>±</mo><msqrt><mi>y</mi></msqrt><mspace width="0.4em"/><mo>(</mo><mi>x</mi><mo>&gt;</mo><mi>y</mi><mo>&gt;</mo><mn>0</mn><mo>)</mo></mrow></math>',
                  svgCaption: "算幾不等式半圓幾何證明：半徑 AM ＝ (a+b)/2 恆大於等於垂線 GM ＝ √(ab)",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="算幾不等式半圓幾何證明圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M80,174 A160,160 0 0,1 400,174" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/><line x1="80" y1="174" x2="400" y2="174" stroke="#334155" stroke-width="2"/><line x1="240" y1="174" x2="240" y2="14" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="240" y1="174" x2="320" y2="35.4" stroke="#2563eb" stroke-width="2.2"/><line x1="320" y1="174" x2="320" y2="35.4" stroke="#e11d48" stroke-width="2.6"/><rect x="311" y="165" width="9" height="9" fill="none" stroke="#e11d48" stroke-width="1.4"/><line x1="80" y1="174" x2="320" y2="35.4" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="400" y1="174" x2="320" y2="35.4" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 3"/><circle cx="240" cy="174" r="4" fill="#2563eb"/><circle cx="320" cy="35.4" r="4.5" fill="#e11d48"/><circle cx="320" cy="174" r="3.5" fill="#334155"/><g class="svg-anno" font-size="11.5"><text x="240" y="218" text-anchor="middle" font-weight="700" fill="#0f172a">斜邊 (a+b)/2 ≥ 股 √(ab)，等號成立於 H 與圓心 O 重合（a ＝ b）</text><text x="200" y="194" text-anchor="middle" font-weight="700" fill="#1d4ed8">a</text><text x="360" y="194" text-anchor="middle" font-weight="700" fill="#0f766e">b</text><text x="240" y="194" text-anchor="middle" font-weight="700" fill="#2563eb">O</text><text x="320" y="194" text-anchor="middle" font-weight="700" fill="#334155">H</text><text x="334" y="34" font-weight="700" fill="#be123c">P</text><text x="256" y="106" text-anchor="end" font-weight="700" fill="#1d4ed8">半徑 (a+b)/2</text><text x="330" y="114" font-weight="700" fill="#be123c">高 √(ab)</text></g></svg>'
                }
              ],
              examTrend:
                "學測近年偏重「生活情境科學記號與常用對數數量級估算」（如地震規模、分貝、細菌倍增），以及「結合算幾不等式或絕對值距離求極值」。"
            },
            advanced: {
              focus: "掌握常用對數首尾數定位、配湊型算幾不等式與多節點絕對值折線最小值",
              keyPoints: [
                {
                  heading: "實數指數律與常用對數 log₁₀ 位數估算",
                  content:
                    "對正實數 x，定義常用對數 log x 為滿足 10^(log x) ＝ x 的實數。將 log x 寫成「整數首數 n ＋ 非負尾數 α（0 ≤ α ＜ 1）」：若 n ≥ 0，則 x 為 n ＋ 1 位數；若 n ＜ 0，則 x 自小數點後第 |n| 位起出現第一個非零數字。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>x</mi><mo>=</mo><mi>a</mi><mo>×</mo><msup><mn>10</mn><mi>n</mi></msup><mspace width="0.4em"/><mo>(</mo><mn>1</mn><mo>≤</mo><mi>a</mi><mo>&lt;</mo><mn>10</mn><mo>)</mo><mo>⇔</mo><msub><mi>log</mi><mn>10</mn></msub><mi>x</mi><mo>=</mo><mi>n</mi><mo>+</mo><msub><mi>log</mi><mn>10</mn></msub><mi>a</mi></mrow></math>',
                  isExtended: false,
                  svgCaption: "常用對數 10ˣ 尺度映射：線性對數值對應倍增的十進位數量級與位數",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="常用對數數量級與首尾數對應圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u1-f4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="40" y1="84" x2="444" y2="84" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m1u1-f4-arr)"/><line x1="40" y1="156" x2="444" y2="156" stroke="#0d9488" stroke-width="2.2" marker-end="url(#m1u1-f4-arr)"/><line x1="76" y1="84" x2="76" y2="156" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="176" y1="84" x2="176" y2="156" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="276" y1="84" x2="276" y2="156" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="376" y1="84" x2="376" y2="156" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="206" y1="84" x2="206" y2="156" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 2"/><circle cx="76" cy="84" r="4" fill="#2563eb"/><circle cx="176" cy="84" r="4" fill="#2563eb"/><circle cx="206" cy="84" r="4.5" fill="#e11d48"/><circle cx="276" cy="84" r="4" fill="#2563eb"/><circle cx="376" cy="84" r="4" fill="#2563eb"/><circle cx="76" cy="156" r="4" fill="#0d9488"/><circle cx="176" cy="156" r="4" fill="#0d9488"/><circle cx="206" cy="156" r="4.5" fill="#e11d48"/><circle cx="276" cy="156" r="4" fill="#0d9488"/><circle cx="376" cy="156" r="4" fill="#0d9488"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="28" font-size="12.5" font-weight="700" fill="#0f172a">對數尺度（等距）與實際數值（每格 ×10）對照</text><text x="24" y="54" text-anchor="start" font-weight="700" fill="#1d4ed8">log₁₀ x：</text><text x="76" y="74" fill="#1d4ed8">0</text><text x="176" y="74" fill="#1d4ed8">1</text><text x="224" y="66" font-weight="700" fill="#be123c">1.301</text><text x="276" y="74" fill="#1d4ed8">2</text><text x="376" y="74" fill="#1d4ed8">3</text><text x="24" y="138" text-anchor="start" font-weight="700" fill="#0f766e">數值 x：</text><text x="76" y="176" fill="#0f766e">1 (1位)</text><text x="176" y="176" fill="#0f766e">10 (2位)</text><text x="226" y="196" font-weight="700" fill="#be123c">20 ≈ 2×10¹</text><text x="276" y="176" fill="#0f766e">100 (3位)</text><text x="376" y="176" fill="#0f766e">1000 (4位)</text><text x="240" y="220" fill="#475569">常用近似：log 2 ≈ 0.3010 ｜ log 3 ≈ 0.4771 ｜ log 7 ≈ 0.8451</text></g></svg>'
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "多節點絕對值折線函數與中位數極值定理",
                  content:
                    "對連續絕對值總和 f(x) ＝ Σ|x − aᵢ|（其中 a₁ ≤ a₂ ≤ … ≤ aₙ），其圖形為下凸折線，每跨過一個節點斜率增加 2。當 n 為奇數時，最小值唯一發生在「中位數」x ＝ a_{(n+1)/2}；當 n 為偶數時，最小值發生在中間兩節點所夾的整段閉區間。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mo>|</mo><mi>x</mi><mo>−</mo><msub><mi>a</mi><mi>i</mi></msub><mo>|</mo><mspace width="0.6em"/><mo>⇒</mo><mspace width="0.6em"/><msub><mi>x</mi><mi>min</mi></msub><mo>=</mo><mtext>Median</mtext><mo>(</mo><msub><mi>a</mi><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mi>a</mi><mi>n</mi></msub><mo>)</mo></mrow></math>',
                  svgCaption: "f(x) = |x-1|+|x-4|+|x-8| 下凸折線：斜率依序 -3, -1, +1, +3，中位數 x=4 達最低",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多節點絕對值折線極值圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u1-f5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="48" y1="194" x2="444" y2="194" stroke="#64748b" stroke-width="1.6" marker-end="url(#m1u1-f5-arr)"/><line x1="80" y1="208" x2="80" y2="28" stroke="#64748b" stroke-width="1.6" marker-end="url(#m1u1-f5-arr)"/><polyline points="92,40 120,104 240,144 400,90.7 424,42" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linejoin="round"/><line x1="120" y1="104" x2="120" y2="194" stroke="#cbd5e1" stroke-dasharray="3 3"/><line x1="240" y1="144" x2="240" y2="194" stroke="#e11d48" stroke-dasharray="4 3"/><line x1="400" y1="90.7" x2="400" y2="194" stroke="#cbd5e1" stroke-dasharray="3 3"/><circle cx="120" cy="104" r="4" fill="#2563eb"/><circle cx="240" cy="144" r="5" fill="#e11d48"/><circle cx="400" cy="90.7" r="4" fill="#2563eb"/><g class="svg-anno" font-size="11"><text x="260" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">f(x) ＝ |x − 1| ＋ |x − 4| ＋ |x − 8| 折線圖</text><text x="120" y="212" text-anchor="middle" fill="#334155">x = 1</text><text x="240" y="212" text-anchor="middle" font-weight="700" fill="#be123c">x = 4 (中位數)</text><text x="400" y="212" text-anchor="middle" fill="#334155">x = 8</text><text x="180" y="114" text-anchor="middle" fill="#1d4ed8">斜率 −1</text><text x="320" y="106" text-anchor="middle" fill="#1d4ed8">斜率 ＋1</text><text x="240" y="164" text-anchor="middle" font-weight="700" fill="#be123c">最低點 (4, 7)</text></g></svg>'
                }
              ]
            }
          },
          confusions: [
            {
              title: "算幾不等式「一正、二定、三相等」檢核",
              compareTable: {
                headers: ["檢核條件", "正確應用要件", "常見致命陷阱"],
                rows: [
                  ["一正", "所有參與運算的項目必須皆為正數", "忽略 x ＜ 0 或 x ＜ 1 導致根號內為負或不等號反轉"],
                  ["二定", "和為定值求積最大，或積為定值求和最小", "兩項相乘未消去未知數卻強行當作定值最小值"],
                  ["三相等", "必須驗證 a ＝ b 時未知數落在定義域內", "多次獨立套用算幾不等式，卻無法同時滿足等號條件"]
                ]
              },
              trapAlert:
                "考題如「x ＞ 1 時求 x ＋ 4/(x−1) 最小值」，必須先改寫為 (x−1) ＋ 4/(x−1) ＋ 1 再套用算幾，否則無法消去 x 且無法構成定積！"
            },
            {
              title: "√(a²) 與 (√a)² 及雙重根號去根號正負",
              compareTable: {
                headers: ["算式形式", "定義域限制", "正確化簡結果"],
                rows: [
                  ["√(a²)", "任意實數 a ∈ ℝ", "|a|（當 a ＜ 0 時為 −a，不可直接寫 a）"],
                  ["(√a)²", "僅限非負實數 a ≥ 0", "a"],
                  ["√(a − 2√b)", "令 x ＋ y ＝ a、xy ＝ b 且 x ＞ y ＞ 0", "√x − √y（必為大減小，確保結果 ≥ 0）"]
                ]
              },
              trapAlert:
                "化簡 √(11 − 2√28) 時，結果必為非負實數 √7 − 2，切忌誤寫成 2 − √7（負數）！"
            }
          ],
          questions: [
            {
              id: "m1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "將混合循環小數 0.27̄（即 0.2777…）化為最簡分數，結果為何？",
              options: [
                { label: "A", text: "5/18" },
                { label: "B", text: "27/99" },
                { label: "C", text: "25/99" },
                { label: "D", text: "3/11" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：令 x ＝ 0.2777…，則 10x ＝ 2.777…，100x ＝ 27.777…。",
                  "步驟 2：兩式相減消去循環小數部分：90x ＝ 27 − 2 ＝ 25。",
                  "步驟 3：化為最簡分數：x ＝ 25/90 ＝ 5/18。"
                ],
                conceptBasis: "混合循環小數化分數公式：分母由「循環位數個 9 接上不循環位數個 0」構成，分子為「全部數字減去不循環部分」。",
                optionAnalysis: {
                  A: "正確原因：25/90 約分除以 5 得 5/18，實際除算 5 ÷ 18 ＝ 0.2777…。",
                  B: "錯誤原因：誤將 0.27̄ 當作純循環小數 0.2̄7̄ ＝ 27/99 ＝ 3/11。",
                  C: "錯誤原因：分子正確減去 2 得 25，但分母誤寫為 99 而非 90。",
                  D: "錯誤原因：3/11 ＝ 27/99 ＝ 0.2727…，與題目僅 7 循環不符。"
                }
              }
            },
            {
              id: "m1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "滿足絕對值不等式 |2x − 3| ≤ 5 的整數 x 共有幾個？",
              options: [
                { label: "A", text: "5 個" },
                { label: "B", text: "6 個" },
                { label: "C", text: "7 個" },
                { label: "D", text: "4 個" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：去絕對值得 −5 ≤ 2x − 3 ≤ 5。",
                  "步驟 2：三邊同加 3 得 −2 ≤ 2x ≤ 8，再同除以 2 得 −1 ≤ x ≤ 4。",
                  "步驟 3：列出範圍內所有整數：−1, 0, 1, 2, 3, 4，共 4 − (−1) ＋ 1 ＝ 6 個。"
                ],
                conceptBasis: "絕對值不等式 |A| ≤ r（r ≥ 0）等價於 −r ≤ A ≤ r；閉區間整數個數為「右端 − 左端 ＋ 1」。",
                optionAnalysis: {
                  A: "錯誤原因：計算整數個數時直接算 4 − (−1) ＝ 5，漏加端點 1 個。",
                  B: "正確原因：整數解為 −1, 0, 1, 2, 3, 4，總計 6 個。",
                  C: "錯誤原因：誤將 −5 ＋ 3 算成 −8 或誤算邊界導致多計 1 個整數。",
                  D: "錯誤原因：忘記不等式含等號（≤），把端點 −1 與 4 都剔除。"
                }
              }
            },
            {
              id: "m1-1-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "化簡雙重根號 √(11 − 2√28)，其結果與下列何者相等？",
              options: [
                { label: "A", text: "2 − √7" },
                { label: "B", text: "√7 ＋ 2" },
                { label: "C", text: "√7 − 2" },
                { label: "D", text: "√14 − √2" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：尋找兩正數 x ＞ y ＞ 0，使 x ＋ y ＝ 11 且 xy ＝ 28。",
                  "步驟 2：由 7 ＋ 4 ＝ 11 且 7 × 4 ＝ 28，可得 11 − 2√28 ＝ (√7 − √4)²。",
                  "步驟 3：因 √7 ＞ √4 ＝ 2，開平方取正值：√(11 − 2√28) ＝ √7 − 2。"
                ],
                conceptBasis: "雙重根號化簡公式 √((x+y) − 2√(xy)) ＝ √x − √y（要求 x ＞ y ＞ 0）。",
                optionAnalysis: {
                  A: "錯誤原因：因為 2 ＝ √4 ＜ √7，故 2 − √7 ＜ 0，違反算術平方根恆非負的定義。",
                  B: "錯誤原因：未注意原式中間為減號，誤套用加號形式。",
                  C: "正確原因：(√7 − 2)² ＝ 7 ＋ 4 − 4√7 ＝ 11 − 2√28，且 √7 − 2 ＞ 0。",
                  D: "錯誤原因：雖然 14 × 2 ＝ 28，但 14 ＋ 2 ＝ 16 ≠ 11，配對錯誤。"
                }
              }
            },
            {
              id: "m1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "已知正實數 x、y 滿足 2x ＋ 3y ＝ 12，求乘積 xy 的最大值為何？",
              options: [
                { label: "A", text: "36" },
                { label: "B", text: "12" },
                { label: "C", text: "9" },
                { label: "D", text: "6" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：因 2x ＞ 0、3y ＞ 0，對 2x 與 3y 套用算幾不等式：(2x ＋ 3y)/2 ≥ √(2x · 3y)。",
                  "步驟 2：代入 2x ＋ 3y ＝ 12 得 6 ≥ √(6xy)，兩邊平方得 36 ≥ 6xy。",
                  "步驟 3：同除以 6 得 xy ≤ 6；驗證等號成立於 2x ＝ 3y ＝ 6（即 x ＝ 3, y ＝ 2，皆為正數）。"
                ],
                conceptBasis: "算幾不等式求最值須對「已知和的兩正項」整體套用，最後須確認等號成立點符合正數前提。",
                optionAnalysis: {
                  A: "錯誤原因：平方得 6xy ≤ 36 後，忘記除以係數 6 而直接填 36。",
                  B: "錯誤原因：誤將 2x ＋ 3y ＝ 12 視為 x ＋ y ＝ 12，套用算幾漏除 2 與係數。",
                  C: "錯誤原因：誤令 x ＝ y 求解得 5x ＝ 12（x ＝ 2.4），或錯算 (6/2)² ＝ 9。",
                  D: "正確原因：6xy ≤ 36 得 xy ≤ 6，且在 (x, y) ＝ (3, 2) 達成最大值 6。"
                }
              }
            },
            {
              id: "m1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "已知常用對數近似值 log₁₀ 2 ≈ 0.3010，則 2⁵⁰ 展開後為幾位正整數？",
              options: [
                { label: "A", text: "16 位數" },
                { label: "B", text: "15 位數" },
                { label: "C", text: "17 位數" },
                { label: "D", text: "50 位數" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：取常用對數：log₁₀(2⁵⁰) ＝ 50 × log₁₀ 2 ≈ 50 × 0.3010 ＝ 15.05。",
                  "步驟 2：由此得 2⁵⁰ ≈ 10¹⁵.⁰⁵ ＝ 10⁰.⁰⁵ × 10¹⁵，其中 1 ＜ 10⁰.⁰⁵ ＜ 10。",
                  "步驟 3：首數為 15，代表科學記號為 a × 10¹⁵，因此共 15 ＋ 1 ＝ 16 位數。"
                ],
                conceptBasis: "若正數 N 滿足 n ≤ log₁₀ N ＜ n ＋ 1（n 為非負整數），則 N 為 (n ＋ 1) 位數。",
                optionAnalysis: {
                  A: "正確原因：首數為 15，故位數為 15 ＋ 1 ＝ 16 位（實值約 1.1259 × 10¹⁵）。",
                  B: "錯誤原因：直接把首數 15 當作位數，忘記 10¹⁵ 本身有 1 個 1 加 15 個 0 共 16 位。",
                  C: "錯誤原因：誤將 15.05 無條件進位成 16 後再加 1 得 17。",
                  D: "錯誤原因：將二進位指數 50 誤認為十進位位數。"
                }
              }
            },
            {
              id: "m1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考高頻",
              stem: "已知實數 x 滿足 3ˣ ＋ 3⁻ˣ ＝ 4，則 9ˣ ＋ 9⁻ˣ 之值為何？",
              options: [
                { label: "A", text: "16" },
                { label: "B", text: "14" },
                { label: "C", text: "12" },
                { label: "D", text: "18" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：觀察 9ˣ ＝ (3²)ˣ ＝ (3ˣ)²，將原式兩邊平方：(3ˣ ＋ 3⁻ˣ)² ＝ 4² ＝ 16。",
                  "步驟 2：依乘法公式展開：(3ˣ)² ＋ 2 · 3ˣ · 3⁻ˣ ＋ (3⁻ˣ)² ＝ 16。",
                  "步驟 3：因 3ˣ · 3⁻ˣ ＝ 3⁰ ＝ 1，故 9ˣ ＋ 2 ＋ 9⁻ˣ ＝ 16，移項得 9ˣ ＋ 9⁻ˣ ＝ 14。"
                ],
                conceptBasis: "指數律 (aˣ)² ＝ (a²)ˣ 且 aˣ · a⁻ˣ ＝ 1，搭配完全平方公式 (u ＋ v)² ＝ u² ＋ 2uv ＋ v²。",
                optionAnalysis: {
                  A: "錯誤原因：誤把 (3ˣ ＋ 3⁻ˣ)² 展開成 9ˣ ＋ 9⁻ˣ，漏掉交叉項 2 · 3ˣ · 3⁻ˣ ＝ 2。",
                  B: "正確原因：16 − 2 ＝ 14。",
                  C: "錯誤原因：誤將中間項 2 乘以 2 或多減一次 2 得 12。",
                  D: "錯誤原因：移項時把 ＋2 誤算為同加 2，得 16 ＋ 2 ＝ 18。"
                }
              }
            },
            {
              id: "m1-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測進階",
              stem: "若實數 x 使函數 f(x) ＝ |x ＋ 2| ＋ |x − 1| ＋ |x − 6| 達到最小值，則此最小值為何？",
              options: [
                { label: "A", text: "6" },
                { label: "B", text: "11" },
                { label: "C", text: "8" },
                { label: "D", text: "9" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：列出三個絕對值零點（節點）：x ＝ −2, 1, 6（由小到大排列）。",
                  "步驟 2：首尾兩項 |x ＋ 2| ＋ |x − 6| 在區間 [−2, 6] 上恆達最小值 6 − (−2) ＝ 8；中間項 |x − 1| ≥ 0 在 x ＝ 1 達最小值 0。",
                  "步驟 3：取中位數 x ＝ 1 同時滿足兩者最小，得最小值 f(1) ＝ |1＋2| ＋ |1−1| ＋ |1−6| ＝ 3 ＋ 0 ＋ 5 ＝ 8。"
                ],
                conceptBasis: "奇數個同權重絕對值之和 Σ|x − aᵢ| 的最小值必出現在節點之中位數處。",
                optionAnalysis: {
                  A: "錯誤原因：誤把第一個節點 1 與第三個節點 6 寫錯距離，或漏算 |1 ＋ 2|。",
                  B: "錯誤原因：誤代入端點 x ＝ −2 計算得 0 ＋ 3 ＋ 8 ＝ 11，並非最低點。",
                  C: "正確原因：中位數 x ＝ 1 代入得 3 ＋ 0 ＋ 5 ＝ 8，且任一其他實數皆大於 8。",
                  D: "錯誤原因：誤將三個節點取算術平均數 x ＝ (−2 ＋ 1 ＋ 6)/3 ＝ 5/3 代入計算得 11/3 ＋ 2/3 ＋ 13/3 ＝ 26/3 ≈ 8.67 並四捨五入為 9。"
                }
              }
            },
            {
              id: "m1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 算幾配湊思維",
              stem: "已知實數 x ＞ 1，求代數式 f(x) ＝ x ＋ 4/(x − 1) 的最小值為何？",
              options: [
                { label: "A", text: "4" },
                { label: "B", text: "6" },
                { label: "C", text: "3" },
                { label: "D", text: "5" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：因 x ＞ 1，故 x − 1 ＞ 0。為使乘積消去變數，將原式配湊為 f(x) ＝ (x − 1) ＋ 4/(x − 1) ＋ 1。",
                  "步驟 2：對前兩正項套用算幾不等式：(x − 1) ＋ 4/(x − 1) ≥ 2√[(x − 1) · 4/(x − 1)] ＝ 2 × 2 ＝ 4。",
                  "步驟 3：兩邊同加 1 得 f(x) ≥ 5；等號成立於 x − 1 ＝ 4/(x − 1)，即 x − 1 ＝ 2 ⇒ x ＝ 3（符合 x ＞ 1）。"
                ],
                conceptBasis: "配湊型算幾不等式：透過加 1 減 1 構造互為倒數結構的兩正項，確保積為常數且等號可達成。",
                optionAnalysis: {
                  A: "錯誤原因：算出 (x − 1) ＋ 4/(x − 1) ≥ 4 後，忘記加回補上的常數 ＋1。",
                  B: "錯誤原因：隨意代入整數 x ＝ 2（得 2 ＋ 4 ＝ 6）或 x ＝ 5（得 5 ＋ 1 ＝ 6），未找真正的極值點 x ＝ 3。",
                  C: "錯誤原因：錯用減 1 取代加 1，算出 4 − 1 ＝ 3。",
                  D: "正確原因：f(x) ≥ 4 ＋ 1 ＝ 5，且當 x ＝ 3 時 f(3) ＝ 3 ＋ 4/2 ＝ 5 確實可達。"
                }
              }
            }
          ]
        },
        {
          id: "m1-1-u2",
          gradeId: "m1",
          gradeLabel: "高一",
          semesterId: "m1-1",
          semesterLabel: "一上",
          bookLabel: "必修數學一",
          track: "必修",
          code: "Ch2",
          title: "直線與圓",
          subtitle: "斜率與直線方程式、點到直線距離、圓標準式／一般式、圓與直線相切相交關係",
          examTags: ["學測必考", "108課綱必修", "解析幾何", "圓與切線"],
          summary:
            "以坐標代數刻畫平面直線與圓形，掌握斜率平行垂直關係、點到直線距離與半平面，並透過圓心到直線距離 d 與半徑 r 的比較，完整解決截弦長與切線方程式問題。",
          lessons: {
            basic: {
              focus: "熟練直線四種表示法、平行垂直斜率關係，以及圓的標準式與一般式配方",
              keyPoints: [
                {
                  heading: "斜率定義與直線平行／垂直條件",
                  content:
                    "過相異兩點 (x₁, y₁) 與 (x₂, y₂)（x₁ ≠ x₂）的直線斜率為 m ＝ (y₂ − y₁)/(x₂ − x₁)。兩非鉛直直線平行若且唯若 m₁ ＝ m₂；兩非鉛直直線垂直若且唯若斜率乘積 m₁ · m₂ ＝ −1。鉛直線斜率不存在，與水平線（m ＝ 0）互相垂直。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>m</mi><mo>=</mo><mfrac><mrow><msub><mi>y</mi><mn>2</mn></msub><mo>−</mo><msub><mi>y</mi><mn>1</mn></msub></mrow><mrow><msub><mi>x</mi><mn>2</mn></msub><mo>−</mo><msub><mi>x</mi><mn>1</mn></msub></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>L</mi><mn>1</mn></msub><mo>∥</mo><msub><mi>L</mi><mn>2</mn></msub><mo>⇔</mo><msub><mi>m</mi><mn>1</mn></msub><mo>=</mo><msub><mi>m</mi><mn>2</mn></msub><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>L</mi><mn>1</mn></msub><mo>⊥</mo><msub><mi>L</mi><mn>2</mn></msub><mo>⇔</mo><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub><mo>=</mo><mo>−</mo><mn>1</mn></mrow></math>',
                  svgCaption: "斜率平行（同傾斜）與垂直（斜率乘積為 -1）之直角坐標幾何對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="直線斜率平行與垂直幾何圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u2-f1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="136" x2="296" y2="136" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u2-f1-arr)"/><line x1="156" y1="216" x2="156" y2="34" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u2-f1-arr)"/><line x1="106" y1="206" x2="206" y2="46" stroke="#2563eb" stroke-width="2.4"/><line x1="166" y1="206" x2="266" y2="46" stroke="#0d9488" stroke-width="2.2" stroke-dasharray="5 3"/><line x1="56" y1="68" x2="276" y2="178" stroke="#e11d48" stroke-width="2.4"/><path d="M167,108 L178,113.5 L172.5,124.5" fill="none" stroke="#be123c" stroke-width="1.5"/><rect x="312" y="38" width="148" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="156" y="26" text-anchor="middle" font-weight="700" fill="#475569">y</text><text x="302" y="140" font-weight="700" fill="#475569">x</text><text x="196" y="42" text-anchor="end" font-weight="700" fill="#1d4ed8">L₁ (m=2)</text><text x="268" y="42" font-weight="700" fill="#0f766e">L₃</text><text x="72" y="64" font-weight="700" fill="#be123c">L₂ (m=-1/2)</text><text x="386" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">斜率判別規則</text><text x="324" y="88" font-weight="700" fill="#1d4ed8">L₁ ∥ L₃：</text><text x="324" y="106" fill="#334155">m₁ ＝ m₃ ＝ 2</text><text x="324" y="134" font-weight="700" fill="#be123c">L₁ ⊥ L₂：</text><text x="324" y="152" fill="#334155">m₁·m₂ ＝ 2·(-½) ＝ -1</text><text x="324" y="182" font-size="10.5" fill="#64748b">一般式 ax+by+c=0</text><text x="324" y="196" font-size="10.5" fill="#64748b">斜率 m ＝ −a/b (b≠0)</text></g></svg>'
                },
                {
                  heading: "圓的標準式、一般式與點圓位置",
                  content:
                    "圓心 (h, k)、半徑 r（r ＞ 0）的圓標準式為 (x − h)² ＋ (y − k)² ＝ r²；展開得一般式 x² ＋ y² ＋ Dx ＋ Ey ＋ F ＝ 0，須以配方法還原圓心 (−D/2, −E/2) 並檢驗 D² ＋ E² − 4F ＞ 0 才代表實圓。將點 P 代入左式與 r² 比較可判別圓內、圓上、圓外。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mi>h</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mi>y</mi><mo>−</mo><mi>k</mi><mo>)</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>r</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><msqrt><mrow><msup><mi>D</mi><mn>2</mn></msup><mo>+</mo><msup><mi>E</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>F</mi></mrow></msqrt></mrow></math>',
                  svgCaption: "以圓心 O(h, k) 與半徑 r 判別點在圓內、圓上與圓外之三種位置",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓的標準式與點和圓位置關係圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="164" cy="126" r="68" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/><circle cx="164" cy="126" r="4" fill="#1e3a8a"/><line x1="164" y1="126" x2="212" y2="78" stroke="#2563eb" stroke-width="2"/><circle cx="212" cy="78" r="4.5" fill="#2563eb"/><circle cx="134" cy="102" r="4.5" fill="#0d9488"/><circle cx="256" cy="148" r="4.5" fill="#e11d48"/><line x1="164" y1="126" x2="134" y2="102" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="3 2"/><line x1="164" y1="126" x2="256" y2="148" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 3"/><rect x="292" y="38" width="168" height="164" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11.5"><text x="164" y="144" text-anchor="middle" font-weight="700" fill="#1e3a8a">O(h, k)</text><text x="196" y="106" font-weight="700" fill="#1d4ed8">r</text><text x="122" y="96" text-anchor="end" font-weight="700" fill="#0f766e">P₁</text><text x="220" y="74" font-weight="700" fill="#1d4ed8">P₂</text><text x="262" y="152" font-weight="700" fill="#be123c">P₃</text><text x="376" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">點與圓位置判別</text><text x="304" y="94" font-weight="700" fill="#0f766e">P₁ 圓內：OP₁ ＜ r</text><text x="304" y="114" font-size="10.5" fill="#475569">代入圓式 ＜ r²</text><text x="304" y="138" font-weight="700" fill="#1d4ed8">P₂ 圓上：OP₂ ＝ r</text><text x="304" y="158" font-size="10.5" fill="#475569">代入圓式 ＝ r²</text><text x="304" y="182" font-weight="700" fill="#be123c">P₃ 圓外：OP₃ ＞ r</text></g></svg>'
                }
              ],
              quickCheck:
                "看到兩平行線距離，先將兩線的 x、y 係數調成完全相同再套公式 |c₁ − c₂| / √(a² ＋ b²)；看到圓一般式，先配方並確認等號右邊 ＞ 0。"
            },
            standard: {
              focus: "以點到直線距離 d 與半徑 r 判定圓與直線位置，並求截弦長與圓上點切線",
              keyPoints: [
                {
                  heading: "圓與直線位置關係、點到直線距離與截弦長",
                  content:
                    "設圓心 O(x₀, y₀) 到直線 L: ax ＋ by ＋ c ＝ 0 的距離為 d ＝ |ax₀ ＋ by₀ ＋ c| / √(a² ＋ b²)。若 d ＜ r 則相交兩點，截弦長 AB ＝ 2√(r² − d²)；若 d ＝ r 則相切於一點，且半徑必垂直切線；若 d ＞ r 則相離無交點。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>d</mi><mo>=</mo><mfrac><mrow><mo>|</mo><mi>a</mi><msub><mi>x</mi><mn>0</mn></msub><mo>+</mo><mi>b</mi><msub><mi>y</mi><mn>0</mn></msub><mo>+</mo><mi>c</mi><mo>|</mo></mrow><msqrt><mrow><msup><mi>a</mi><mn>2</mn></msup><mo>+</mo><msup><mi>b</mi><mn>2</mn></msup></mrow></msqrt></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mover><mrow><mi>A</mi><mi>B</mi></mrow><mo>‾</mo></mover><mo>=</mo><mn>2</mn><msqrt><mrow><msup><mi>r</mi><mn>2</mn></msup><mo>−</mo><msup><mi>d</mi><mn>2</mn></msup></mrow></msqrt></mrow></math>',
                  svgCaption: "圓與直線三種位置關係（相交割線、相切、相離）與半弦長畢氏三角形",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓與直線三種位置關係與弦長圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="150" cy="120" r="64" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/><circle cx="150" cy="120" r="3.8" fill="#1e3a8a"/><line x1="186" y1="24" x2="186" y2="216" stroke="#0d9488" stroke-width="2.2"/><line x1="214" y1="24" x2="214" y2="216" stroke="#e11d48" stroke-width="2.2"/><line x1="248" y1="24" x2="248" y2="216" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/><line x1="150" y1="120" x2="186" y2="120" stroke="#0f766e" stroke-width="1.8"/><line x1="150" y1="120" x2="186" y2="67" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="3 2"/><rect x="178" y="112" width="8" height="8" fill="none" stroke="#0f766e" stroke-width="1.3"/><circle cx="186" cy="67" r="4" fill="#0d9488"/><circle cx="186" cy="173" r="4" fill="#0d9488"/><circle cx="214" cy="120" r="4.5" fill="#e11d48"/><rect x="278" y="34" width="184" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="142" y="136" text-anchor="end" font-weight="700" fill="#1e3a8a">O</text><text x="168" y="115" text-anchor="middle" font-weight="700" fill="#0f766e">d</text><text x="160" y="92" text-anchor="end" font-weight="700" fill="#1d4ed8">r</text><text x="193" y="65" font-weight="700" fill="#0f766e">A</text><text x="193" y="182" font-weight="700" fill="#0f766e">B</text><text x="370" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">距離 d 與半徑 r 比較</text><text x="290" y="86" font-weight="700" fill="#0f766e">1. 相交 (d ＜ r)：兩交點</text><text x="298" y="104" fill="#475569">弦長 AB ＝ 2√(r² − d²)</text><text x="290" y="132" font-weight="700" fill="#be123c">2. 相切 (d ＝ r)：唯一切點</text><text x="298" y="150" fill="#475569">圓心連切點 ⊥ 切線</text><text x="290" y="178" font-weight="700" fill="#64748b">3. 相離 (d ＞ r)：無交點</text><text x="298" y="196" fill="#475569">圓上點距線最近為 d − r</text></g></svg>'
                }
              ],
              examTrend:
                "學測極常考「由圓心到直線距離求弦長或圓上點到直線之最大／最小距離」，以及「過圓外一點求切線（含鉛直切線檢驗）」與「圓與區域可行解」。"
            },
            advanced: {
              focus: "熟練圓外點兩切線求法、切線段長公式與切點弦幾何應用",
              keyPoints: [
                {
                  heading: "圓外一點作切線、切線段長與鉛直切線檢查",
                  content:
                    "自圓外一點 P(x₀, y₀) 向圓作切線必有兩條，且切線段長 PT₁ ＝ PT₂ ＝ √(OP² − r²)。若以點斜式 y − y₀ ＝ m(x − x₀) 令圓心到直線距離等於 r 求解斜率 m，當一元二次方程退化為一次方程（只解出一個 m）時，另一條切線必為斜率不存在的鉛直線 x ＝ x₀！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mover><mrow><mi>P</mi><mi>T</mi></mrow><mo>‾</mo></mover><mo>=</mo><msqrt><mrow><msup><mover><mrow><mi>O</mi><mi>P</mi></mrow><mo>‾</mo></mover><mn>2</mn></msup><mo>−</mo><msup><mi>r</mi><mn>2</mn></msup></mrow></msqrt><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>若僅解出一斜率 </mtext><mi>m</mi><mo>⇒</mo><mtext>補上鉛直線 </mtext><mi>x</mi><mo>=</mo><msub><mi>x</mi><mn>0</mn></msub></mrow></math>',
                  isExtended: false,
                  svgCaption: "圓外點 P 作兩切線：ΔOPT 為直角三角形，切線段長 PT ＝ √(OP² - r²)",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓外點兩切線與切線段長圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="146" cy="124" r="64" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/><line x1="146" y1="124" x2="366" y2="124" stroke="#475569" stroke-width="1.8" stroke-dasharray="5 3"/><line x1="366" y1="124" x2="164.6" y2="62.8" stroke="#e11d48" stroke-width="2.2"/><line x1="366" y1="124" x2="164.6" y2="185.2" stroke="#e11d48" stroke-width="2.2"/><line x1="146" y1="124" x2="164.6" y2="62.8" stroke="#2563eb" stroke-width="2"/><line x1="146" y1="124" x2="164.6" y2="185.2" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="3 2"/><path d="M161.6,72.6 L171.4,75.6 L174.4,65.8" fill="none" stroke="#be123c" stroke-width="1.5"/><circle cx="146" cy="124" r="4" fill="#1e3a8a"/><circle cx="366" cy="124" r="4.5" fill="#be123c"/><circle cx="164.6" cy="62.8" r="4.5" fill="#e11d48"/><circle cx="164.6" cy="185.2" r="4.5" fill="#e11d48"/><g class="svg-anno" font-size="11.5"><text x="240" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">圓外一點 P 作兩切線：∠OT₁P ＝ 90°，PT₁ ＝ PT₂</text><text x="134" y="138" text-anchor="end" font-weight="700" fill="#1e3a8a">O</text><text x="164" y="52" text-anchor="middle" font-weight="700" fill="#be123c">T₁</text><text x="164" y="206" text-anchor="middle" font-weight="700" fill="#be123c">T₂</text><text x="380" y="128" font-weight="700" fill="#be123c">P(x₀, y₀)</text><text x="148" y="96" text-anchor="end" font-weight="700" fill="#1d4ed8">r</text><text x="274" y="84" text-anchor="middle" font-weight="700" fill="#be123c">PT₁ ＝ √(OP² − r²)</text><text x="266" y="142" text-anchor="middle" fill="#475569">OP ＝ d</text></g></svg>'
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "切點弦（極線）方程式與對稱代換技巧",
                  content:
                    "過圓 (x − h)² ＋ (y − k)² ＝ r² 外一點 P(x₀, y₀) 作兩切線，設兩切點為 A、B，則過 A、B 兩點的直線（切點弦）方程式可直接以「一半代入法」寫成 (x₀ − h)(x − h) ＋ (y₀ − k)(y − k) ＝ r²，且此線必垂直於 OP 並滿足 OH · OP ＝ r²。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><msup><mi>y</mi><mn>2</mn></msup><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup><mspace width="0.5em"/><mo>⇒</mo><mspace width="0.5em"/><mtext>切點弦 </mtext><msub><mi>x</mi><mn>0</mn></msub><mi>x</mi><mo>+</mo><msub><mi>y</mi><mn>0</mn></msub><mi>y</mi><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup><mspace width="0.5em"/><mo>(</mo><mover><mrow><mi>O</mi><mi>H</mi></mrow><mo>‾</mo></mover><mo>⋅</mo><mover><mrow><mi>O</mi><mi>P</mi></mrow><mo>‾</mo></mover><mo>=</mo><msup><mi>r</mi><mn>2</mn></msup><mo>)</mo></mrow></math>',
                  svgCaption: "圓外點 P 的兩切點連線（切點弦 AB）必垂直 OP 且滿足射影定理 OH·OP = r²",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="圓的切點弦極線幾何示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="140" cy="124" r="64" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/><line x1="140" y1="124" x2="360" y2="124" stroke="#475569" stroke-width="1.6"/><line x1="360" y1="124" x2="158.6" y2="62.8" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="360" y1="124" x2="158.6" y2="185.2" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="158.6" y1="42" x2="158.6" y2="206" stroke="#7c3aed" stroke-width="2.6"/><rect x="158.6" y="116" width="8" height="8" fill="none" stroke="#7c3aed" stroke-width="1.4"/><circle cx="140" cy="124" r="4" fill="#1e3a8a"/><circle cx="158.6" cy="124" r="4" fill="#7c3aed"/><circle cx="158.6" cy="62.8" r="4.5" fill="#7c3aed"/><circle cx="158.6" cy="185.2" r="4.5" fill="#7c3aed"/><circle cx="360" cy="124" r="4.5" fill="#be123c"/><g class="svg-anno" font-size="11.5"><text x="128" y="138" text-anchor="end" font-weight="700" fill="#1e3a8a">O</text><text x="174" y="140" font-weight="700" fill="#6d28d9">H</text><text x="170" y="56" font-weight="700" fill="#6d28d9">A</text><text x="170" y="198" font-weight="700" fill="#6d28d9">B</text><text x="372" y="128" font-weight="700" fill="#be123c">P(x₀, y₀)</text><text x="320" y="64" text-anchor="middle" font-weight="700" fill="#6d28d9">切點弦 AB：x₀x ＋ y₀y ＝ r²</text><text x="320" y="86" text-anchor="middle" fill="#475569">不需先求 A, B 座標即可直接寫出！</text><text x="320" y="174" text-anchor="middle" font-weight="700" fill="#0f172a">垂距公式：OH ＝ r² / OP</text></g></svg>'
                }
              ]
            }
          },
          confusions: [
            {
              title: "圓的一般式存在條件判別",
              compareTable: {
                headers: ["判別式 Δ ＝ D² ＋ E² − 4F", "配方後右端 r²", "坐標平面上的圖形"],
                rows: [
                  ["Δ ＞ 0", "r² ＝ Δ/4 ＞ 0", "實圓：圓心 (−D/2, −E/2)，半徑 √Δ / 2"],
                  ["Δ ＝ 0", "r² ＝ 0", "退化為單一點 (−D/2, −E/2)（點圓）"],
                  ["Δ ＜ 0", "r² ＜ 0", "無任何實數解（無圖形／虛圓）"]
                ]
              },
              trapAlert:
                "別忘記檢查 x² 與 y² 係數必須相等（且不為 0）並先同除化為 1，同時方程式不得含 xy 交叉項！"
            },
            {
              title: "過圓上點 vs. 過圓外點求切線",
              compareTable: {
                headers: ["比較項目", "點 P 在圓上", "點 P 在圓外"],
                rows: [
                  ["切線條數", "恰 1 條", "必有 2 條"],
                  ["最快解法", "利用圓心連線 OP 為法向量直接寫切線", "設點斜式令 d(O, L) ＝ r 解斜率 m"],
                  ["最大易錯點", "未先確認點 P 確實滿足圓方程式", "當只解出 1 個 m 時，漏寫鉛直切線 x ＝ x₀"]
                ]
              },
              trapAlert:
                "題目說「過點 P 作圓的切線」時，第一步永遠先將 P 代入圓式判別是在圓上（1 條）或圓外（2 條）！"
            }
          ],
          questions: [
            {
              id: "m1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "求過點 A(2, −1) 且與直線 L：2x − 3y ＋ 5 ＝ 0 垂直的直線方程式為何？",
              options: [
                { label: "A", text: "2x − 3y − 7 ＝ 0" },
                { label: "B", text: "3x ＋ 2y − 4 ＝ 0" },
                { label: "C", text: "3x − 2y − 8 ＝ 0" },
                { label: "D", text: "3x ＋ 2y ＋ 4 ＝ 0" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：直線 L：2x − 3y ＋ 5 ＝ 0 的法向量為 (2, −3)（斜率為 2/3），故與之垂直的直線可設為 3x ＋ 2y ＋ k ＝ 0。",
                  "步驟 2：將點 A(2, −1) 代入：3(2) ＋ 2(−1) ＋ k ＝ 0 ⇒ 6 − 2 ＋ k ＝ 0 ⇒ k ＝ −4。",
                  "步驟 3：所求垂直線方程式為 3x ＋ 2y − 4 ＝ 0。"
                ],
                conceptBasis: "與 ax ＋ by ＋ c ＝ 0 垂直的直線家族必為 bx − ay ＋ k ＝ 0（斜率乘積為 −1）。",
                optionAnalysis: {
                  A: "錯誤原因：此式為與 L「平行」且過 A(2, −1) 的直線，非垂直線。",
                  B: "正確原因：法向量 (3, 2) 與 (2, −3) 內積為 0，且代入 (2, −1) 得 6 − 2 − 4 ＝ 0。",
                  C: "錯誤原因：交換係數 2 與 3 後忘記將其中一項變號，斜率為 3/2 與 2/3 乘積為 ＋1 而非 −1。",
                  D: "錯誤原因：計算常數項移項變號錯誤，代入 (2, −1) 得 8 ≠ 0。"
                }
              }
            },
            {
              id: "m1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "求兩平行直線 L₁：3x − 4y ＋ 2 ＝ 0 與 L₂：6x − 8y − 16 ＝ 0 之間的距離為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "18/5" },
                { label: "C", text: "6/5" },
                { label: "D", text: "10" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：先將兩線的 x、y 係數化為相同：將 L₂ 兩邊同除以 2 得 3x − 4y − 8 ＝ 0。",
                  "步驟 2：套用平行線距離公式：d ＝ |2 − (−8)| / √(3² ＋ (−4)²) ＝ 10 / 5 ＝ 2。"
                ],
                conceptBasis: "兩平行線 ax ＋ by ＋ c₁ ＝ 0 與 ax ＋ by ＋ c₂ ＝ 0 的距離為 |c₁ − c₂| / √(a² ＋ b²)，使用前係數 (a, b) 必須一致。",
                optionAnalysis: {
                  A: "正確原因：化同係數後常數差為 |2 − (−8)| ＝ 10，除以 √(9＋16) ＝ 5 得 2。",
                  B: "錯誤原因：未將 L₂ 除以 2 統一係數，直接以 |2 − (−16)| / 5 ＝ 18/5 計算。",
                  C: "錯誤原因：常數項誤用相加 |2 ＋ (−8)| / 5 ＝ 6/5，而非相減。",
                  D: "錯誤原因：只計算了分子 |2 − (−8)| ＝ 10，忘記除以分母 √(3² ＋ 4²) ＝ 5。"
                }
              }
            },
            {
              id: "m1-1-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "已知圓 C 的一般式為 x² ＋ y² − 4x ＋ 6y − 3 ＝ 0，則圓 C 的圓心坐標與半徑分別為何？",
              options: [
                { label: "A", text: "圓心 (−2, 3)，半徑 4" },
                { label: "B", text: "圓心 (2, −3)，半徑 16" },
                { label: "C", text: "圓心 (2, −3)，半徑 √10" },
                { label: "D", text: "圓心 (2, −3)，半徑 4" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：對 x 與 y 分別配方：(x² − 4x ＋ 4) ＋ (y² ＋ 6y ＋ 9) ＝ 3 ＋ 4 ＋ 9。",
                  "步驟 2：整理為標準式：(x − 2)² ＋ (y ＋ 3)² ＝ 16 ＝ 4²。",
                  "步驟 3：讀出圓心為 (2, −3)，半徑 r ＝ 4。"
                ],
                conceptBasis: "標準式 (x − h)² ＋ (y − k)² ＝ r² 之圓心為 (h, k)、半徑為 r（開根號）。",
                optionAnalysis: {
                  A: "錯誤原因：讀取圓心坐標時將 (x − 2) 與 (y ＋ 3) 的正負號弄反。",
                  B: "錯誤原因：將標準式等號右邊的 r² ＝ 16 誤認為半徑 r，忘記開根號。",
                  C: "錯誤原因：移項時誤將 −3 留在右邊寫成 −3 ＋ 4 ＋ 9 ＝ 10，漏變正負號。",
                  D: "正確原因：配方得 (x − 2)² ＋ (y ＋ 3)² ＝ 4²，圓心 (2, −3)、半徑 4。"
                }
              }
            },
            {
              id: "m1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "直線 L：3x ＋ 4y ＋ 5 ＝ 0 與圓 C：(x − 2)² ＋ (y − 1)² ＝ 25 相交於 A、B 兩點，求截弦長 AB 為何？",
              options: [
                { label: "A", text: "4" },
                { label: "B", text: "6" },
                { label: "C", text: "8" },
                { label: "D", text: "2√19" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由圓 C 標準式讀出圓心 O(2, 1)，半徑 r ＝ 5。",
                  "步驟 2：計算圓心 O 到直線 L 的距離 d ＝ |3(2) ＋ 4(1) ＋ 5| / √(3² ＋ 4²) ＝ 15 / 5 ＝ 3。",
                  "步驟 3：由半弦長畢氏定理，AB ＝ 2√(r² − d²) ＝ 2√(25 − 9) ＝ 2 × 4 ＝ 8。"
                ],
                conceptBasis: "圓心對弦作垂線必平分該弦，半弦長、弦心距 d 與半徑 r 構成直角三角形。",
                optionAnalysis: {
                  A: "錯誤原因：只算出半弦長 √(5² − 3²) ＝ 4，忘記乘以 2。",
                  B: "錯誤原因：把弦心距 d ＝ 3 乘以 2 誤當作弦長。",
                  C: "正確原因：d ＝ 3、r ＝ 5，半弦長 4，完整弦長 AB ＝ 8。",
                  D: "錯誤原因：代入圓心坐標時將 (2, 1) 錯代為 (−2, −1)，算出 d ＝ 1 後得 2√24 或錯算 d ＝ √6。"
                }
              }
            },
            {
              id: "m1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考",
              stem: "已知點 P(4, −1) 在圓 C：(x − 1)² ＋ (y ＋ 2)² ＝ 10 上，求過點 P 的切線方程式為何？",
              options: [
                { label: "A", text: "3x ＋ y − 11 ＝ 0" },
                { label: "B", text: "x − 3y − 7 ＝ 0" },
                { label: "C", text: "3x − y − 13 ＝ 0" },
                { label: "D", text: "3x ＋ y ＋ 11 ＝ 0" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：驗證 P(4, −1) 在圓上：(4 − 1)² ＋ (−1 ＋ 2)² ＝ 9 ＋ 1 ＝ 10。",
                  "步驟 2：圓心為 O(1, −2)，向量 OP ＝ (4 − 1, −1 − (−2)) ＝ (3, 1) 垂直於切線，即為切線法向量。",
                  "步驟 3：切線為 3(x − 4) ＋ 1(y ＋ 1) ＝ 0，展開得 3x ＋ y − 11 ＝ 0。"
                ],
                conceptBasis: "圓上點切線垂直於過該點的半徑，故向量 OP 直接作為切線法向量。",
                optionAnalysis: {
                  A: "正確原因：過點 (4, −1) 且圓心 (1, −2) 到直線距離為 |3 − 2 − 11|/√10 ＝ √10 ＝ r。",
                  B: "錯誤原因：此線斜率 1/3 為「半徑 OP 所在直線（法線）」，非切線。",
                  C: "錯誤原因：計算 y 分量時誤算成 −1 − 2 ＝ −3，把 OP 當成 (3, −1)。",
                  D: "錯誤原因：展開 −12 ＋ 1 ＝ −11 時正負號寫反。"
                }
              }
            },
            {
              id: "m1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考高頻",
              stem: "自點 P(6, 5) 向圓 C：(x − 1)² ＋ (y ＋ 7)² ＝ 25 作切線，求切線段長為何？",
              options: [
                { label: "A", text: "13" },
                { label: "B", text: "8" },
                { label: "C", text: "√194" },
                { label: "D", text: "12" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：圓心 O(1, −7)，半徑 r ＝ 5。",
                  "步驟 2：計算圓心距 OP ＝ √[(6 − 1)² ＋ (5 − (−7))²] ＝ √(25 ＋ 144) ＝ 13。",
                  "步驟 3：由直角三角形 ΔOPT 得切線段長 PT ＝ √(OP² − r²) ＝ √(169 − 25) ＝ √144 ＝ 12。"
                ],
                conceptBasis: "切線段長 PT ＝ √(OP² − r²)，亦等於將點 P 代入標準式左邊減去 r² 後開根號。",
                optionAnalysis: {
                  A: "錯誤原因：13 是圓心 O 到點 P 的距離 OP，而非切線段長。",
                  B: "錯誤原因：誤以 OP − r ＝ 13 − 5 ＝ 8（點到圓的最短距離）當作切線段長。",
                  C: "錯誤原因：畢氏定理誤用加法 √(13² ＋ 5²) ＝ √194，忘記 OP 才是斜邊。",
                  D: "正確原因：5-12-13 直角三角形，切線段長為 12。"
                }
              }
            },
            {
              id: "m1-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測陷阱題",
              stem: "過圓外一點 P(3, 4) 作圓 C：x² ＋ y² ＝ 9 的兩條切線，則此兩切線方程式為何？",
              options: [
                { label: "A", text: "y ＝ 4 與 7x − 24y ＋ 75 ＝ 0" },
                { label: "B", text: "x ＝ 3 與 7x − 24y ＋ 75 ＝ 0" },
                { label: "C", text: "僅有一條切線 7x − 24y ＋ 75 ＝ 0" },
                { label: "D", text: "x ＝ 3 與 24x − 7y − 44 ＝ 0" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：設切線點斜式 y − 4 ＝ m(x − 3)，整理為 mx − y ＋ (4 − 3m) ＝ 0。",
                  "步驟 2：圓心 (0, 0) 到切線距離等於 r ＝ 3：|4 − 3m| / √(m² ＋ 1) ＝ 3。",
                  "步驟 3：兩邊平方得 16 − 24m ＋ 9m² ＝ 9m² ＋ 9 ⇒ 24m ＝ 7 ⇒ m ＝ 7/24，對應切線 7x − 24y ＋ 75 ＝ 0。",
                  "步驟 4：因 m² 項消去僅得一解，且 P 在圓外必有兩切線，故另一條為鉛直線 x ＝ 3（與圓心距恰為 3）。"
                ],
                conceptBasis: "圓外一點必可作兩條切線；點斜式若僅解出單一斜率，另一條必為斜率不存在的鉛直線 x ＝ x₀。",
                optionAnalysis: {
                  A: "錯誤原因：圓心 (0,0) 到水平線 y ＝ 4 距離為 4 ≠ 3，並不相切。",
                  B: "正確原因：x ＝ 3 距原點為 3，且 7x − 24y ＋ 75 ＝ 0 過 (3,4) 且距原點 75/25 ＝ 3。",
                  C: "錯誤原因：忽略點斜式無法表示鉛直線，漏掉 x ＝ 3。",
                  D: "錯誤原因：把斜率 7/24 顛倒代成 24/7，造成距離為 44/25 ≠ 3。"
                }
              }
            },
            {
              id: "m1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 切點弦幾何",
              stem: "自點 P(4, 3) 向圓 C：x² ＋ y² ＝ 5 作兩條切線，設切點分別為 A、B，則原點 O 到直線 AB（切點弦）的距離為何？",
              options: [
                { label: "A", text: "√5" },
                { label: "B", text: "5" },
                { label: "C", text: "1" },
                { label: "D", text: "√5/5" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由切點弦公式，圓 x² ＋ y² ＝ 5 對外點 P(4, 3) 的切點弦 AB 方程式為 4x ＋ 3y ＝ 5。",
                  "步驟 2：求原點 O(0, 0) 到直線 4x ＋ 3y − 5 ＝ 0 的距離：d ＝ |−5| / √(4² ＋ 3²) ＝ 5 / 5 ＝ 1。",
                  "步驟 3：另解驗證：OP ＝ √(4² ＋ 3²) ＝ 5，在直角 ΔOAP 中由射影定理 OH · OP ＝ OA² ＝ r² ＝ 5 ⇒ OH ＝ 5/5 ＝ 1。"
                ],
                conceptBasis: "圓 x² ＋ y² ＝ r² 外點 (x₀, y₀) 之切點弦方程式為 x₀x ＋ y₀y ＝ r²，亦可由直角三角形射影定理 OH ＝ r²/OP 快速求解。",
                optionAnalysis: {
                  A: "錯誤原因：√5 是圓半徑 OA，切點弦位於圓內故距圓心必小於半徑。",
                  B: "錯誤原因：5 是 OP 距離（且為 r²），忘記除以 √(4² ＋ 3²) ＝ 5。",
                  C: "正確原因：兩種方法（切點弦點線距與射影定理 r²/OP ＝ 5/5）皆得 1。",
                  D: "錯誤原因：射影定理誤寫成 r/OP ＝ √5/5，漏掉半徑平方。"
                }
              }
            }
          ]
        },
        {
          id: "m1-1-u3",
          gradeId: "m1",
          gradeLabel: "高一",
          semesterId: "m1-1",
          semesterLabel: "一上",
          bookLabel: "必修數學一",
          track: "必修",
          code: "Ch3",
          title: "多項式函數",
          subtitle: "除法原理、餘式與因式定理、二次與三次函數對稱中心圖形、多項式不等式",
          examTags: ["學測必考", "108課綱核心", "三次函數對稱", "多項式不等式"],
          summary:
            "從多項式除法原理出發掌握餘式與因式定理，進而分析二次函數判別式與 108 課綱核心「三次函數點對稱中心與一次近似」，並熟練高次多項式不等式解法。",
          lessons: {
            basic: {
              focus: "掌握餘式／因式定理與二次函數恆正恆負判別條件",
              keyPoints: [
                {
                  heading: "二次函數圖形與判別式 D ＝ b² − 4ac",
                  content:
                    "二次函數 f(x) ＝ ax² ＋ bx ＋ c（a ≠ 0）透過配方可寫為 a(x − h)² ＋ k，頂點為 (h, k)。當開口向上（a ＞ 0）時：D ＞ 0 與 x 軸交於兩點；D ＝ 0 相切於一點（恆大於等於 0）；D ＜ 0 無交點，代表 f(x) ＞ 0 對所有實數恆成立。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>a</mi><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><mi>b</mi><mi>x</mi><mo>+</mo><mi>c</mi><mo>&gt;</mo><mn>0</mn><mspace width="0.5em"/><mo>(</mo><mo>∀</mo><mi>x</mi><mo>∈</mo><mi>ℝ</mi><mo>)</mo><mo>⇔</mo><mi>a</mi><mo>&gt;</mo><mn>0</mn><mtext> 且 </mtext><msup><mi>b</mi><mn>2</mn></msup><mo>−</mo><mn>4</mn><mi>a</mi><mi>c</mi><mo>&lt;</mo><mn>0</mn></mrow></math>',
                  svgCaption: "a > 0 時判別式 D > 0、D = 0、D < 0 對應拋物線與 x 軸三種交點情形",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二次函數判別式與x軸交點圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u3-f1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="24" y1="150" x2="154" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u3-f1-arr)"/><path d="M44,64 Q89,220 134,64" fill="none" stroke="#2563eb" stroke-width="2.4"/><circle cx="67" cy="150" r="3.8" fill="#2563eb"/><circle cx="111" cy="150" r="3.8" fill="#2563eb"/><line x1="172" y1="150" x2="306" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u3-f1-arr)"/><path d="M194,64 Q239,236 284,64" fill="none" stroke="#0d9488" stroke-width="2.4"/><circle cx="239" cy="150" r="4" fill="#0d9488"/><line x1="324" y1="150" x2="458" y2="150" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u3-f1-arr)"/><path d="M346,56 Q391,184 436,56" fill="none" stroke="#e11d48" stroke-width="2.4"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="89" y="34" font-weight="700" fill="#1d4ed8">D ＞ 0（兩相異實根）</text><text x="239" y="34" font-weight="700" fill="#0f766e">D ＝ 0（重根相切）</text><text x="391" y="34" font-weight="700" fill="#be123c">D ＜ 0（無實根）</text><text x="89" y="196" fill="#334155">跨過 x 軸兩次</text><text x="89" y="216" font-size="11" fill="#1d4ed8">兩根之間 f(x) ＜ 0</text><text x="239" y="196" fill="#334155">頂點落在 x 軸上</text><text x="239" y="216" font-size="11" fill="#0f766e">恆滿足 f(x) ≥ 0</text><text x="391" y="196" fill="#334155">全圖位於 x 軸上方</text><text x="391" y="216" font-size="11" fill="#be123c">恆正 f(x) ＞ 0</text></g></svg>'
                },
                {
                  heading: "除法原理、餘式定理與因式定理",
                  content:
                    "對非零多項式 g(x)，存在唯一商式 q(x) 與餘式 r(x) 使 f(x) ＝ g(x)q(x) ＋ r(x)，其中 r(x) ＝ 0 或 deg r(x) ＜ deg g(x)。特例除式為一次式 x − a 時，餘式即常數 f(a)；若 f(a) ＝ 0 則 x − a 為 f(x) 之因式。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>g</mi><mo>(</mo><mi>x</mi><mo>)</mo><mi>q</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>+</mo><mi>r</mi><mo>(</mo><mi>x</mi><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>÷</mo><mo>(</mo><mi>a</mi><mi>x</mi><mo>−</mo><mi>b</mi><mo>)</mo><mtext> 之餘式為 </mtext><mi>f</mi><mo>(</mo><mfrac><mi>b</mi><mi>a</mi></mfrac><mo>)</mo></mrow></math>',
                  svgCaption: "多項式除法原理恆等式結構與特化為餘式／因式定理之邏輯鏈",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多項式除法原理與餘式因式定理架構圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u3-f2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="40" y="28" width="400" height="52" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><line x1="150" y1="80" x2="150" y2="112" stroke="#475569" stroke-width="1.8" marker-end="url(#m1u3-f2-arr)"/><line x1="330" y1="80" x2="330" y2="112" stroke="#475569" stroke-width="1.8" marker-end="url(#m1u3-f2-arr)"/><rect x="30" y="116" width="204" height="94" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/><rect x="246" y="116" width="204" height="94" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.8"/><g class="svg-anno" text-anchor="middle"><text x="240" y="50" font-size="13" font-weight="700" fill="#1e3a8a">除法原理：f(x) ＝ g(x)·q(x) ＋ r(x)</text><text x="240" y="70" font-size="11" fill="#334155">限制：r(x) ＝ 0 或 deg r(x) ＜ deg g(x)</text><text x="132" y="138" font-size="12" font-weight="700" fill="#0f766e">餘式定理</text><text x="132" y="160" font-size="11" fill="#334155">令 g(x) ＝ x − a，代入 x ＝ a</text><text x="132" y="180" font-size="11.5" font-weight="700" fill="#0f766e">f(a) ＝ 0·q(a) ＋ r ＝ r</text><text x="132" y="199" font-size="10.5" fill="#475569">不需長除法即可秒求常數餘式</text><text x="348" y="138" font-size="12" font-weight="700" fill="#be123c">因式定理</text><text x="348" y="160" font-size="11" fill="#334155">當餘式 r ＝ f(a) ＝ 0 時</text><text x="348" y="180" font-size="11.5" font-weight="700" fill="#be123c">(x − a) 整除 f(x)</text><text x="348" y="199" font-size="10.5" fill="#475569">尋找多項式根與因式分解核心</text></g></svg>'
                }
              ],
              quickCheck:
                "除式為二次式時，餘式最多一次式 ax ＋ b，直接代入除式兩根聯立解 a、b；除式為 (x − a)² 時，可用泰勒配展成 c(x − a)² ＋ d(x − a) ＋ e。"
            },
            standard: {
              focus: "掌握 108 課綱核心：三次函數標準化、點對稱中心 (h, k) 與局部一次近似",
              keyPoints: [
                {
                  heading: "三次函數標準化、對稱中心與一次近似",
                  content:
                    "任意三次函數 f(x) ＝ ax³ ＋ bx² ＋ cx ＋ d 皆可經由連續綜合除法配方為標準形式 f(x) ＝ a(x − h)³ ＋ p(x − h) ＋ k，其中 h ＝ −b/(3a)、k ＝ f(h)。圖形必對點 (h, k) 呈 180° 點對稱；在 x ＝ h 附近極小範圍內，圖形緊貼一次近似直線 y ＝ p(x − h) ＋ k。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>f</mi><mo>(</mo><mi>x</mi><mo>)</mo><mo>=</mo><mi>a</mi><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><mi>h</mi><mo>)</mo></mrow><mn>3</mn></msup><mo>+</mo><mi>p</mi><mo>(</mo><mi>x</mi><mo>−</mo><mi>h</mi><mo>)</mo><mo>+</mo><mi>k</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>h</mi><mo>=</mo><mo>−</mo><mfrac><mi>b</mi><mrow><mn>3</mn><mi>a</mi></mrow></mfrac></mrow></math>',
                  svgCaption: "三次函數（a>0）對照：p<0 具雙極值波形 vs. p≥0 嚴格遞增，皆繞 (h,k) 點對稱",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三次函數對稱中心與一次近似圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="34" width="212" height="170" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="248" y="34" width="212" height="170" rx="8" fill="#ffffff" stroke="#cbd5e1"/><line x1="36" y1="120" x2="216" y2="120" stroke="#e2e8f0" stroke-width="1.2"/><line x1="126" y1="46" x2="126" y2="192" stroke="#e2e8f0" stroke-width="1.2"/><path d="M56,192 C76,40 100,66 126,120 C152,174 176,200 196,48" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="88" y1="74" x2="164" y2="166" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/><circle cx="126" cy="120" r="4.5" fill="#e11d48"/><line x1="264" y1="120" x2="444" y2="120" stroke="#e2e8f0" stroke-width="1.2"/><line x1="354" y1="46" x2="354" y2="192" stroke="#e2e8f0" stroke-width="1.2"/><path d="M294,194 C318,144 334,132 354,120 C374,108 390,96 414,46" fill="none" stroke="#0d9488" stroke-width="2.5"/><line x1="308" y1="148" x2="400" y2="92" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/><circle cx="354" cy="120" r="4.5" fill="#d97706"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="126" y="26" font-size="12" font-weight="700" fill="#1d4ed8">a ＞ 0 且 p ＜ 0（具起伏極值）</text><text x="354" y="26" font-size="12" font-weight="700" fill="#0f766e">a ＞ 0 且 p ＞ 0（嚴格遞增）</text><text x="166" y="114" font-weight="700" fill="#be123c">(h, k)</text><text x="126" y="192" font-size="10.5" fill="#be123c">紅線：一次近似 y = p(x-h)+k</text><text x="394" y="128" font-weight="700" fill="#b45309">(h, k)</text><text x="354" y="192" font-size="10.5" fill="#b45309">橘線：一次近似斜率 p ＞ 0</text><text x="240" y="222" fill="#475569">口訣：a 與 p 異號有雙極值波浪；a 與 p 同號或 p ＝ 0 單調無極值</text></g></svg>'
                }
              ],
              examTrend:
                "「三次函數對稱中心 (h, k)、a 與 p 正負號判別圖形特徵、廣域與局部一次近似」幾乎年年出現在學測數 A／數 B，且常搭配多項式不等式出題。"
            },
            advanced: {
              focus: "熟練高次多項式不等式（含偶次重根與恆正二次因式）及高次餘式技巧",
              keyPoints: [
                {
                  heading: "高次多項式不等式「奇穿偶回」數線法",
                  content:
                    "先將首項係數化為正數並完成實係數因式分解：恆正二次因式（D ＜ 0）可直接約去不影響不等號；將所有實根標於數線上，自最右側「＋」號向左穿越各根——遇「奇次方因式」變號穿過，遇「偶次方因式」同號反彈！嚴格不等式（＞、＜）須剔除偶次重根，非嚴格（≥、≤）則須補回偶次重根單點。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mrow><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>r</mi><mn>1</mn></msub><mo>)</mo></mrow><mrow><mn>2</mn><mi>m</mi></mrow></msup><mo>≥</mo><mn>0</mn><mtext> 恆成立，過 </mtext><msub><mi>r</mi><mn>1</mn></msub><mtext> 不變號（偶回）</mtext></mrow></math>',
                  isExtended: false,
                  svgCaption: "(x+2)(x-1)²(x-3) 正負號數線波浪：x=3、-2 奇次穿過，x=1 偶次反彈不變號",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高次多項式不等式奇穿偶回数線圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u3-f4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="126" x2="444" y2="126" stroke="#475569" stroke-width="2" marker-end="url(#m1u3-f4-arr)"/><path d="M46,66 C66,86 84,106 104,126 C134,158 176,174 230,126 C276,172 318,162 354,126 C384,96 404,76 426,56" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="104" cy="126" r="5" fill="#2563eb"/><circle cx="230" cy="126" r="5.5" fill="#e11d48"/><circle cx="354" cy="126" r="5" fill="#2563eb"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="28" font-size="12.5" font-weight="700" fill="#0f172a">f(x) ＝ (x ＋ 2)(x − 1)²(x − 3) 正負號判定</text><text x="72" y="106" font-weight="700" fill="#0f766e">＋</text><text x="164" y="176" font-weight="700" fill="#be123c">−</text><text x="292" y="176" font-weight="700" fill="#be123c">−</text><text x="400" y="106" font-weight="700" fill="#0f766e">＋</text><text x="104" y="148" font-weight="700" fill="#1d4ed8">−2 (奇穿)</text><text x="230" y="110" font-weight="700" fill="#be123c">1 (偶回!)</text><text x="354" y="148" font-weight="700" fill="#1d4ed8">3 (奇穿)</text><text x="240" y="202" font-size="11" fill="#334155">解 f(x) ≥ 0：x ≤ −2 或 x ≥ 3「或 x ＝ 1（勿漏單點!）」</text><text x="240" y="221" font-size="11" fill="#64748b">解 f(x) ＜ 0：−2 ＜ x ＜ 3 且「x ≠ 1（須剔除零點!）」</text></g></svg>'
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "整係數一次因式檢驗法（有理根定理）與拉格朗日插值",
                  content:
                    "若整係數多項式 f(x) ＝ aₙxⁿ ＋ … ＋ a₀ 有既約有理根 q/p（gcd(p, q) ＝ 1），則必滿足 p 整除首項係數 aₙ 且 q 整除常數項 a₀。另若已知多項式過 n ＋ 1 個相異點，可由拉格朗日插值公式唯一構造出次數不超過 n 的多項式。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>f</mi><mo>(</mo><mfrac><mi>q</mi><mi>p</mi></mfrac><mo>)</mo><mo>=</mo><mn>0</mn><mspace width="0.4em"/><mo>(</mo><mi>gcd</mi><mo>(</mo><mi>p</mi><mo>,</mo><mi>q</mi><mo>)</mo><mo>=</mo><mn>1</mn><mo>)</mo><mo>⇒</mo><mi>p</mi><mo>∣</mo><msub><mi>a</mi><mi>n</mi></msub><mtext> 且 </mtext><mi>q</mi><mo>∣</mo><msub><mi>a</mi><mn>0</mn></msub></mrow></math>',
                  svgCaption: "拉格朗日二次插值：三個已知點唯一決定一條拋物線 y = f(x)",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉格朗日三點插值二次多項式示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u3-f5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="40" y1="184" x2="292" y2="184" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u3-f5-arr)"/><line x1="66" y1="202" x2="66" y2="34" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u3-f5-arr)"/><path d="M84,158 Q166,28 248,144" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="102" cy="134" r="4.5" fill="#e11d48"/><circle cx="166" cy="92" r="4.5" fill="#0d9488"/><circle cx="230" cy="122" r="4.5" fill="#7c3aed"/><rect x="304" y="42" width="156" height="154" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="166" y="26" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">三點唯一決定二次函數</text><text x="102" y="154" text-anchor="middle" font-weight="700" fill="#be123c">(x₁, y₁)</text><text x="166" y="78" text-anchor="middle" font-weight="700" fill="#0f766e">(x₂, y₂)</text><text x="230" y="142" text-anchor="middle" font-weight="700" fill="#6d28d9">(x₃, y₃)</text><text x="382" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">拉格朗日基底精神</text><text x="314" y="92" fill="#334155">L₁(x) 在 x₁ 為 1，</text><text x="314" y="110" fill="#334155">在 x₂, x₃ 皆為 0</text><text x="314" y="138" font-weight="700" fill="#1d4ed8">f(x) ＝ y₁L₁＋y₂L₂＋y₃L₃</text><text x="314" y="164" font-size="10.5" fill="#475569">不需解三元聯立方程</text><text x="314" y="182" font-size="10.5" fill="#475569">直接組出唯一插值式</text></g></svg>'
                }
              ]
            }
          },
          confusions: [
            {
              title: "除式為 ax − b（a ≠ 1）時綜合除法商與餘式差異",
              compareTable: {
                headers: ["項目", "用 x − b/a 做綜合除法結果", "轉回除式 ax − b 之正確值"],
                rows: [
                  ["商式", "q(x)", "q(x) ÷ a（商式必須除以 a！）"],
                  ["餘式", "r", "r（餘式維持不變，絕不除以 a！）"],
                  ["驗算恆等式", "f(x) ＝ (x − b/a)q(x) ＋ r", "f(x) ＝ (ax − b)[q(x)/a] ＋ r"]
                ]
              },
              trapAlert:
                "學生最常把商式忘記除以 a，或把餘式也跟著除以 a！記住「除式放大 a 倍，商式縮小 a 倍，餘式不動」。"
            },
            {
              title: "高次不等式偶次重根的「漏單點」與「忘剔除」",
              compareTable: {
                headers: ["不等式類型", "以 (x − 1)(x − 3)²(x − 5) 為例", "容易誤選的錯誤區間"],
                rows: [
                  ["嚴格不等式 ＜ 0", "1 ＜ x ＜ 5 且 x ≠ 3", "漏寫 x ≠ 3，把使左式為 0 的 3 算進去"],
                  ["非嚴格不等式 ≤ 0", "1 ≤ x ≤ 5（自動包含 x ＝ 3）", "正確包含"],
                  ["非嚴格 ≥ 0（外區間）", "x ≤ 1 或 x ≥ 5 或 x ＝ 3", "只寫兩外側區間，漏掉孤立單點 x ＝ 3"]
                ]
              },
              trapAlert:
                "解完高次不等式，最後務必花 3 秒把每個「偶次重根」單獨代回原題檢查等號是否成立！"
            }
          ],
          questions: [
            {
              id: "m1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "已知多項式 f(x) ＝ 2x³ − 5x² ＋ kx ＋ 3 除以 x − 2 的餘式為 5，求實數 k 之值為何？",
              options: [
                { label: "A", text: "3" },
                { label: "B", text: "2" },
                { label: "C", text: "−3" },
                { label: "D", text: "6" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：由餘式定理，f(x) 除以 x − 2 的餘式為 f(2) ＝ 5。",
                  "步驟 2：代入 x ＝ 2：2(2³) − 5(2²) ＋ 2k ＋ 3 ＝ 5。",
                  "步驟 3：化簡 16 − 20 ＋ 2k ＋ 3 ＝ 5 ⇒ 2k − 1 ＝ 5 ⇒ 2k ＝ 6 ⇒ k ＝ 3。"
                ],
                conceptBasis: "餘式定理：多項式 f(x) 除以一次式 x − a 的餘式為 f(a)。",
                optionAnalysis: {
                  A: "正確原因：代入 k ＝ 3 得 f(2) ＝ 16 − 20 ＋ 6 ＋ 3 ＝ 5。",
                  B: "錯誤原因：計算 16 − 20 ＋ 3 時誤算成 ＋1，解出 2k ＋ 1 ＝ 5 ⇒ k ＝ 2。",
                  C: "錯誤原因：誤將 x ＝ −2 代入（把 x − 2 的根看成 −2）。",
                  D: "錯誤原因：求得 2k ＝ 6 後忘記除以 2。"
                }
              }
            },
            {
              id: "m1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "若對所有實數 x，二次不等式 x² ＋ 2kx ＋ (k ＋ 6) ＞ 0 恆成立，求實數 k 的範圍為何？",
              options: [
                { label: "A", text: "−3 ＜ k ＜ 2" },
                { label: "B", text: "k ＜ −2 或 k ＞ 3" },
                { label: "C", text: "−2 ＜ k ＜ 3" },
                { label: "D", text: "−2 ≤ k ≤ 3" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：二次項係數 a ＝ 1 ＞ 0（開口向上），欲使函數值對所有實數恆正，須判別式 D ＜ 0。",
                  "步驟 2：D ＝ (2k)² − 4(1)(k ＋ 6) ＜ 0 ⇒ 4k² − 4k − 24 ＜ 0 ⇒ k² − k − 6 ＜ 0。",
                  "步驟 3：因式分解 (k − 3)(k ＋ 2) ＜ 0，解得 −2 ＜ k ＜ 3。"
                ],
                conceptBasis: "開口向上之二次函數恆大於 0 等價於無實根（D ＜ 0）。",
                optionAnalysis: {
                  A: "錯誤原因：因式分解 k² − k − 6 時正負號寫反成 (k ＋ 3)(k − 2)。",
                  B: "錯誤原因：誤把恆正條件寫成 D ＞ 0，求成外側區間。",
                  C: "正確原因：−2 ＜ k ＜ 3 確保 D ＜ 0，拋物線完全位於 x 軸上方。",
                  D: "錯誤原因：若 k ＝ −2 或 k ＝ 3 時 D ＝ 0，存在實數使原式等於 0，不滿足嚴格 ＞ 0。"
                }
              }
            },
            {
              id: "m1-1-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱核心",
              stem: "求三次函數 f(x) ＝ x³ − 6x² ＋ 9x ＋ 1 圖形的對稱中心坐標為何？",
              options: [
                { label: "A", text: "(−2, −49)" },
                { label: "B", text: "(3, 1)" },
                { label: "C", text: "(2, −3)" },
                { label: "D", text: "(2, 3)" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：對三次函數 ax³ ＋ bx² ＋ cx ＋ d，對稱中心橫坐標 h ＝ −b/(3a) ＝ −(−6)/(3 × 1) ＝ 2。",
                  "步驟 2：將 x ＝ 2 代入求縱坐標 k ＝ f(2) ＝ 2³ − 6(2²) ＋ 9(2) ＋ 1 ＝ 8 − 24 ＋ 18 ＋ 1 ＝ 3。",
                  "步驟 3：故對稱中心為 (2, 3)（標準式為 f(x) ＝ (x − 2)³ − 3(x − 2) ＋ 3）。"
                ],
                conceptBasis: "三次函數對稱中心橫坐標公式 h ＝ −b/(3a)，即二階導數為 0 之反曲點。",
                optionAnalysis: {
                  A: "錯誤原因：公式 h ＝ −b/(3a) 漏掉負號，錯算 h ＝ −2。",
                  B: "錯誤原因：誤把二次函數頂點公式 −b/(2a) 套用在三次函數，算出 6/2 ＝ 3。",
                  C: "錯誤原因：代入 f(2) 時正負計算錯誤，把 −24 ＋ 18 錯算後得 −3。",
                  D: "正確原因：展開 (x − 2)³ − 3(x − 2) ＋ 3 ＝ x³ − 6x² ＋ 9x ＋ 1，對稱中心確為 (2, 3)。"
                }
              }
            },
            {
              id: "m1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "已知多項式 f(x) 除以 x − 1 餘 4，除以 x ＋ 2 餘 −5，求 f(x) 除以 (x − 1)(x ＋ 2) 的餘式為何？",
              options: [
                { label: "A", text: "−3x ＋ 7" },
                { label: "B", text: "3x ＋ 1" },
                { label: "C", text: "x ＋ 3" },
                { label: "D", text: "3x − 1" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：由除法原理，設 f(x) ＝ (x − 1)(x ＋ 2)q(x) ＋ (ax ＋ b)，因除式為二次，餘式最高一次。",
                  "步驟 2：由餘式定理得 f(1) ＝ a ＋ b ＝ 4 且 f(−2) ＝ −2a ＋ b ＝ −5。",
                  "步驟 3：兩式相減得 3a ＝ 9 ⇒ a ＝ 3，代回得 b ＝ 1，故餘式為 3x ＋ 1。"
                ],
                conceptBasis: "除式為相異一次因式乘積時，設餘式 ax ＋ b 並代入兩根聯立求解。",
                optionAnalysis: {
                  A: "錯誤原因：兩式相減時算成 (a − (−2a)) ＝ 4 − 5 或正負顛倒得 a ＝ −3。",
                  B: "正確原因：r(1) ＝ 3(1) ＋ 1 ＝ 4 且 r(−2) ＝ 3(−2) ＋ 1 ＝ −5，兩條件皆滿足。",
                  C: "錯誤原因：聯立解方程誤用 4 ＋ (−5) 計算導致係數不符 f(−2) ＝ −5。",
                  D: "錯誤原因：代入 a ＝ 3 至 a ＋ b ＝ 4 時移項誤得 b ＝ −1。"
                }
              }
            },
            {
              id: "m1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "108課綱素養",
              stem: "已知三次函數 f(x) ＝ (x − 2)³ − 3(x − 2) ＋ 3，利用其在 x ＝ 2 附近的一次近似直線，估算 f(2.01) 的近似值為何？",
              options: [
                { label: "A", text: "2.97" },
                { label: "B", text: "3.03" },
                { label: "C", text: "2.99" },
                { label: "D", text: "3.01" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：當 x 極接近 2 時，(x − 2)³ ＝ (0.01)³ ＝ 0.000001 極小可忽略。",
                  "步驟 2：在 x ＝ 2 附近的一次近似直線為 y ＝ −3(x − 2) ＋ 3。",
                  "步驟 3：代入 x ＝ 2.01 得近似值 y ＝ −3(0.01) ＋ 3 ＝ 3 − 0.03 ＝ 2.97。"
                ],
                conceptBasis: "多項式在 x ＝ h 處展開成 Σ cₖ(x − h)ᵏ 時，截斷至一次項即得該點附近之最佳局部一次近似直線。",
                optionAnalysis: {
                  A: "正確原因：−3(0.01) ＋ 3 ＝ 2.97，與精確值 2.970001 誤差僅 10⁻⁶。",
                  B: "錯誤原因：把一次項係數 −3 的負號看漏，誤算成 3 ＋ 0.03 ＝ 3.03。",
                  C: "錯誤原因：忽略一次項係數 −3，直接算成 3 − 0.01 ＝ 2.99。",
                  D: "錯誤原因：把 x ＝ 2.01 誤算成 3 ＋ 0.01 ＝ 3.01。"
                }
              }
            },
            {
              id: "m1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測高頻陷阱",
              stem: "求高次多項式不等式 (x − 1)(x − 3)²(x − 5) ＜ 0 的整數解共有幾個？",
              options: [
                { label: "A", text: "3 個" },
                { label: "B", text: "4 個" },
                { label: "C", text: "2 個" },
                { label: "D", text: "5 個" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：因 (x − 3)² ≥ 0 恆成立，欲使整個乘積嚴格小於 0，必須滿足 (x − 3)² ＞ 0（即 x ≠ 3）且 (x − 1)(x − 5) ＜ 0。",
                  "步驟 2：由 (x − 1)(x − 5) ＜ 0 解得 1 ＜ x ＜ 5。",
                  "步驟 3：開區間 (1, 5) 內的整數為 2, 3, 4，扣除使原式為 0 的 x ＝ 3，僅剩 x ＝ 2 與 x ＝ 4，共 2 個。"
                ],
                conceptBasis: "嚴格不等式（＜ 或 ＞）不可包含任何使偶次因式為 0 的重根。",
                optionAnalysis: {
                  A: "錯誤原因：直接把 (x − 3)² 約掉卻忘記限制 x ≠ 3，誤把 x ＝ 3 計入（2, 3, 4 共 3 個）。",
                  B: "錯誤原因：把端點 1 或 5 也算入整數解，違反嚴格小於號。",
                  C: "正確原因：僅 x ＝ 2（左式為 −3）與 x ＝ 4（左式為 −3）滿足嚴格小於 0。",
                  D: "錯誤原因：誤解為閉區間 [1, 5] 內所有整數 1, 2, 3, 4, 5。"
                }
              }
            },
            {
              id: "m1-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測進階",
              stem: "已知多項式 f(x) 除以 (x − 1)² 的餘式為 2x ＋ 3，除以 x − 2 的餘式為 10，求 f(x) 除以 (x − 1)²(x − 2) 的餘式為何？",
              options: [
                { label: "A", text: "3x² − 6x ＋ 6" },
                { label: "B", text: "x² ＋ 3x ＋ 1" },
                { label: "C", text: "3x² − 4x ＋ 4" },
                { label: "D", text: "3x² − 4x ＋ 6" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：設 f(x) ＝ (x − 1)²(x − 2)q(x) ＋ r(x)，其中 r(x) 次數不超過 2。",
                  "步驟 2：因前項為 (x − 1)² 的倍式，故 r(x) 除以 (x − 1)² 的餘式也必須是 2x ＋ 3，可設 r(x) ＝ a(x − 1)² ＋ 2x ＋ 3。",
                  "步驟 3：利用 f(2) ＝ r(2) ＝ 10 代入：a(2 − 1)² ＋ 2(2) ＋ 3 ＝ 10 ⇒ a ＋ 7 ＝ 10 ⇒ a ＝ 3。",
                  "步驟 4：展開 r(x) ＝ 3(x² − 2x ＋ 1) ＋ 2x ＋ 3 ＝ 3x² − 4x ＋ 6。"
                ],
                conceptBasis: "降階餘式設法：若除式含高次因式 (x − c)²，可直接將餘式設為 a(x − c)² ＋ r₁(x)，將三個未知數簡化為單一參數 a。",
                optionAnalysis: {
                  A: "錯誤原因：展開 3(x² − 2x ＋ 1) 後漏加 2x 項，錯寫成 3x² − 6x ＋ 6。",
                  B: "錯誤原因：雖滿足 r(2) ＝ 11 或誤代 a ＝ 1，未能符合除 (x − 1)² 餘 2x ＋ 3 且 f(2) ＝ 10。",
                  C: "錯誤原因：展開常數項 3(1) ＋ 3 ＝ 6 時錯算成 4。",
                  D: "正確原因：3x² − 4x ＋ 6 ＝ 3(x − 1)² ＋ (2x ＋ 3)，且 r(2) ＝ 12 − 8 ＋ 6 ＝ 10。"
                }
              }
            },
            {
              id: "m1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 有理根定理",
              stem: "利用整係數一次因式檢驗法因式分解 f(x) ＝ 2x³ − 3x² − 8x − 3，求方程式 f(x) ＝ 0 所有有理根之和為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "3/2" },
                { label: "C", text: "−3/2" },
                { label: "D", text: "5/2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：由有理根定理，可能之既約有理根為 ±1, ±3, ±1/2, ±3/2。",
                  "步驟 2：檢驗 x ＝ −1/2：f(−1/2) ＝ 2(−1/8) − 3(1/4) − 8(−1/2) − 3 ＝ −1/4 − 3/4 ＋ 4 − 3 ＝ 0，故 2x ＋ 1 為因式。",
                  "步驟 3：除以 (2x ＋ 1) 得 f(x) ＝ (2x ＋ 1)(x² − 2x − 3) ＝ (2x ＋ 1)(x − 3)(x ＋ 1)。",
                  "步驟 4：三個根皆為有理根：−1/2, 3, −1，其和為 −1/2 ＋ 3 − 1 ＝ 3/2。"
                ],
                conceptBasis: "有理根定理找出既約有理根後降次分解，並可交叉驗證三次韋達定理「三根和 ＝ −b/a ＝ 3/2」。",
                optionAnalysis: {
                  A: "錯誤原因：只加總兩個整數根 3 ＋ (−1) ＝ 2，漏掉分數有理根 −1/2。",
                  B: "正確原因：三有理根為 −1/2、−1、3，總和為 3/2。",
                  C: "錯誤原因：套用韋達定理三根和 −b/a 時漏掉負號，算成 −3/2。",
                  D: "錯誤原因：誤把因式 2x ＋ 1 的根算成 ＋1/2，得出 1/2 ＋ 3 − 1 ＝ 5/2。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "m1-2",
      semesterLabel: "一下",
      bookTitle: "必修數學（第二冊）",
      units: [
        {
          id: "m1-2-u1",
          gradeId: "m1",
          gradeLabel: "高一",
          semesterId: "m1-2",
          semesterLabel: "一下",
          bookLabel: "必修數學二",
          track: "必修",
          code: "Ch1",
          title: "數列與級數",
          subtitle: "等差／等比數列、遞迴關係式、數學歸納法、Σ 級數求和",
          examTags: ["學測必考", "108課綱必修", "遞迴關係", "Σ 級數求和"],
          summary:
            "建立等差與等比數列級數的核心性質，掌握以遞迴式刻畫離散規律與數學歸納法嚴謹證明，並熟練 Σ 求和公式及分項對消技巧。",
          lessons: {
            basic: {
              focus: "區分等差（線性）與等比（指數）成長結構，並理解數學歸納法兩步驟邏輯",
              keyPoints: [
                {
                  heading: "等差數列與等比數列之通項與求和",
                  content:
                    "等差數列相鄰項差為定值 d（aₙ ＝ a₁ ＋ (n−1)d），圖形呈等距斜直線；等比數列相鄰項比為定值 r（aₙ ＝ a₁ · rⁿ⁻¹），當 r ＞ 1 時呈指數爆發。求和時等比級數須分 r ＝ 1（Sₙ ＝ n·a₁）與 r ≠ 1 兩種情況。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><mi>n</mi><mo>(</mo><msub><mi>a</mi><mn>1</mn></msub><mo>+</mo><msub><mi>a</mi><mi>n</mi></msub><mo>)</mo></mrow><mn>2</mn></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>S</mi><mi>n</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>a</mi><mn>1</mn></msub><mo>(</mo><mn>1</mn><mo>−</mo><msup><mi>r</mi><mi>n</mi></msup><mo>)</mo></mrow><mrow><mn>1</mn><mo>−</mo><mi>r</mi></mrow></mfrac><mspace width="0.4em"/><mo>(</mo><mi>r</mi><mo>≠</mo><mn>1</mn><mo>)</mo></mrow></math>',
                  svgCaption: "等差數列線性等距成長與等比數列倍數指數成長之視覺對照",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等差數列與等比數列成長對照圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="34" width="212" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="248" y="34" width="212" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1"/><line x1="40" y1="176" x2="216" y2="176" stroke="#64748b" stroke-width="1.5"/><rect x="52" y="160" width="22" height="16" rx="2" fill="#93c5fd"/><rect x="86" y="136" width="22" height="40" rx="2" fill="#60a5fa"/><rect x="120" y="112" width="22" height="64" rx="2" fill="#3b82f6"/><rect x="154" y="88" width="22" height="88" rx="2" fill="#2563eb"/><rect x="188" y="64" width="22" height="112" rx="2" fill="#1d4ed8"/><line x1="63" y1="160" x2="199" y2="64" stroke="#1e3a8a" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="268" y1="176" x2="444" y2="176" stroke="#64748b" stroke-width="1.5"/><rect x="280" y="168" width="22" height="8" rx="2" fill="#fda4af"/><rect x="314" y="160" width="22" height="16" rx="2" fill="#fb7185"/><rect x="348" y="144" width="22" height="32" rx="2" fill="#f43f5e"/><rect x="382" y="112" width="22" height="64" rx="2" fill="#e11d48"/><rect x="416" y="48" width="22" height="128" rx="2" fill="#be123c"/><path d="M291,168 Q366,154 427,48" fill="none" stroke="#881337" stroke-width="1.6" stroke-dasharray="4 3"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="126" y="26" font-size="12" font-weight="700" fill="#1d4ed8">等差數列：aₙ ＝ 2 ＋ 3(n−1)</text><text x="354" y="26" font-size="12" font-weight="700" fill="#be123c">等比數列：bₙ ＝ 1 · 2ⁿ⁻¹</text><text x="63" y="194" fill="#475569">2</text><text x="97" y="194" fill="#475569">5</text><text x="131" y="194" fill="#475569">8</text><text x="165" y="194" fill="#475569">11</text><text x="199" y="194" fill="#475569">14</text><text x="291" y="194" fill="#475569">1</text><text x="325" y="194" fill="#475569">2</text><text x="359" y="194" fill="#475569">4</text><text x="393" y="194" fill="#475569">8</text><text x="427" y="194" fill="#475569">16</text><text x="126" y="222" fill="#1d4ed8">固定公差 ＋3（斜率恆定）</text><text x="354" y="222" fill="#be123c">固定公比 ×2（後期指數陡升）</text></g></svg>'
                },
                {
                  heading: "數學歸納法兩步驟證明原理",
                  content:
                    "欲證明與正整數 n 有關的命題 P(n) 對所有 n ≥ n₀ 成立，必須同時完成兩步：(1) 奠基步驟：驗證初始值 P(n₀) 成立；(2) 歸納步驟：假設 n ＝ k 時 P(k) 成立，據此嚴謹推導出 n ＝ k ＋ 1 時 P(k ＋ 1) 亦成立。兩步驟缺一不可。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>(</mo><mn>1</mn><mo>)</mo><mtext> 為真</mtext><mspace width="0.6em"/><mo>∧</mo><mspace width="0.6em"/><mo>[</mo><mi>P</mi><mo>(</mo><mi>k</mi><mo>)</mo><mo>⇒</mo><mi>P</mi><mo>(</mo><mi>k</mi><mo>+</mo><mn>1</mn><mo>)</mo><mo>]</mo><mspace width="0.6em"/><mo>⇒</mo><mspace width="0.6em"/><mo>∀</mo><mi>n</mi><mo>∈</mo><mi>ℕ</mi><mo>,</mo><mspace width="0.3em"/><mi>P</mi><mo>(</mo><mi>n</mi><mo>)</mo><mtext> 為真</mtext></mrow></math>',
                  svgCaption: "數學歸納法骨牌推倒模型：初始骨牌倒下與連鎖傳遞規則缺一不可",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="數學歸納法骨牌效應原理圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u4-f2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="164" x2="444" y2="164" stroke="#64748b" stroke-width="2"/><rect x="74" y="88" width="20" height="72" rx="3" fill="#2563eb" transform="rotate(24 84 160)"/><rect x="132" y="88" width="20" height="72" rx="3" fill="#3b82f6" transform="rotate(18 142 160)"/><rect x="190" y="88" width="20" height="72" rx="3" fill="#60a5fa" transform="rotate(10 200 160)"/><rect x="280" y="88" width="20" height="72" rx="3" fill="#0d9488" transform="rotate(14 290 160)"/><rect x="344" y="88" width="20" height="72" rx="3" fill="#14b8a6"/><rect x="404" y="88" width="20" height="72" rx="3" fill="#99f6e4" stroke="#0d9488" stroke-dasharray="3 2"/><path d="M50,104 L76,112" stroke="#e11d48" stroke-width="2.4" marker-end="url(#m1u4-f2-arr)"/><path d="M294,76 Q324,56 350,76" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#m1u4-f2-arr)"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="28" font-size="12.5" font-weight="700" fill="#0f172a">數學歸納法：有限步驟證明無窮正整數命題</text><text x="88" y="64" font-weight="700" fill="#be123c">步驟 1：推倒 P(1)</text><text x="326" y="54" font-weight="700" fill="#1d4ed8">步驟 2：P(k) ⇒ P(k+1)</text><text x="84" y="186" font-weight="700" fill="#1d4ed8">n = 1</text><text x="142" y="186" fill="#334155">n = 2</text><text x="200" y="186" fill="#334155">n = 3</text><text x="244" y="140" font-size="14" font-weight="700" fill="#64748b">…</text><text x="290" y="186" font-weight="700" fill="#0f766e">n = k</text><text x="354" y="186" font-weight="700" fill="#0f766e">n = k+1</text><text x="414" y="186" fill="#64748b">…</text><text x="240" y="216" font-size="11" fill="#475569">若步幅為 P(k) ⇒ P(k+2) 且起點 P(1)，則僅推倒所有正奇數！</text></g></svg>'
                }
              ],
              quickCheck:
                "等差前 2m−1 項和必等於 (2m−1) × aₘ（項數乘以中間項）；等比數列連續等長片段和 Sₖ, S₂ₖ−Sₖ, S₃ₖ−S₂ₖ 亦成等比數列（公比 rᵏ）。"
            },
            standard: {
              focus: "熟練 Σ 級數線性運算、平方和／立方和公式，以及由前 n 項和 Sₙ 反求 aₙ",
              keyPoints: [
                {
                  heading: "Σ 級數求和性質與自然數冪次和公式",
                  content:
                    "求和符號 Σ 具線性性質（可拆加減、常數可提至 Σ 外），但「乘積與商不可直接拆 Σ」。三大必背冪次和公式：一次和 n(n＋1)/2、平方和 n(n＋1)(2n＋1)/6、立方和 [n(n＋1)/2]²。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><mi>k</mi><mo>=</mo><mfrac><mrow><mi>n</mi><mo>(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></mfrac><mspace width="0.7em"/><mo>;</mo><mspace width="0.7em"/><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mi>k</mi><mn>2</mn></msup><mo>=</mo><mfrac><mrow><mi>n</mi><mo>(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo>)</mo><mo>(</mo><mn>2</mn><mi>n</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>6</mn></mfrac><mspace width="0.7em"/><mo>;</mo><mspace width="0.7em"/><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mi>k</mi><mn>3</mn></msup><mo>=</mo><msup><mrow><mo>[</mo><mfrac><mrow><mi>n</mi><mo>(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></mfrac><mo>]</mo></mrow><mn>2</mn></msup></mrow></math>',
                  svgCaption: "階梯雙拼幾何證明：兩組 1+2+3+4+5 階梯互補拼出 5×6 矩形面積",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高斯階梯雙拼求和幾何圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g transform="translate(46,44)"><rect x="0" y="0" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="0" y="28" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="28" y="28" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="0" y="56" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="28" y="56" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="56" y="56" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="0" y="84" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="28" y="84" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="56" y="84" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="84" y="84" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="0" y="112" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="28" y="112" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="56" y="112" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="84" y="112" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="112" y="112" width="28" height="28" fill="#3b82f6" stroke="#ffffff"/><rect x="28" y="0" width="140" height="28" fill="#bae6fd" stroke="#ffffff"/><rect x="56" y="28" width="112" height="28" fill="#bae6fd" stroke="#ffffff"/><rect x="84" y="56" width="84" height="28" fill="#bae6fd" stroke="#ffffff"/><rect x="112" y="84" width="56" height="28" fill="#bae6fd" stroke="#ffffff"/><rect x="140" y="112" width="28" height="28" fill="#bae6fd" stroke="#ffffff"/><rect x="0" y="0" width="168" height="140" fill="none" stroke="#1e3a8a" stroke-width="2"/></g><rect x="244" y="42" width="214" height="144" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11.5"><text x="130" y="34" text-anchor="middle" font-weight="700" fill="#1e3a8a">寬 n ＋ 1 ＝ 6</text><text x="30" y="118" text-anchor="middle" font-weight="700" fill="#1e3a8a">n=5</text><text x="130" y="206" text-anchor="middle" font-size="11" fill="#334155">2 × (1+2+3+4+5) ＝ 5 × 6</text><text x="351" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Σ 運算重要提醒</text><text x="258" y="94" font-weight="700" fill="#1d4ed8">1. 常數求和：Σ c ＝ n·c</text><text x="258" y="116" font-weight="700" fill="#0f766e">2. 立方和 ＝ (一次和)²</text><text x="258" y="138" font-weight="700" fill="#be123c">3. Σ(aₖ·bₖ) ≠ (Σaₖ)(Σbₖ)</text><text x="258" y="164" font-size="10.5" fill="#475569">例：Σ k² (k=1..10) ＝ 385</text></g></svg>'
                }
              ],
              examTrend:
                "學測近年特別強調「由生活情境建立遞迴式（如定期定額複利、細胞繁殖、磚塊堆疊）」及「Sₙ 反推 aₙ 檢驗首項」。"
            },
            advanced: {
              focus: "掌握一階線性遞迴不動點法（轉化等比）、累加／累乘法與分項對消級數",
              keyPoints: [
                {
                  heading: "遞迴數列求解：累加法與一階線性不動點法",
                  content:
                    "差階型遞迴 aₙ₊₁ − aₙ ＝ f(n) 用「累加法」得 aₙ ＝ a₁ ＋ Σ_{k=1}^{n-1} f(k)。一階線性遞迴 aₙ₊₁ ＝ p·aₙ ＋ q（p ≠ 1）則解特徵不動點 α ＝ pα ＋ q ⇒ α ＝ q/(1 − p)，改寫為 (aₙ₊₁ − α) ＝ p(aₙ − α)，立刻化為公比 p 的等比數列！",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>a</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>=</mo><mi>p</mi><msub><mi>a</mi><mi>n</mi></msub><mo>+</mo><mi>q</mi><mspace width="0.5em"/><mo>⇒</mo><mspace width="0.5em"/><msub><mi>a</mi><mrow><mi>n</mi><mo>+</mo><mn>1</mn></mrow></msub><mo>−</mo><mi>α</mi><mo>=</mo><mi>p</mi><mo>(</mo><msub><mi>a</mi><mi>n</mi></msub><mo>−</mo><mi>α</mi><mo>)</mo><mspace width="0.5em"/><mo>(</mo><mi>α</mi><mo>=</mo><mfrac><mi>q</mi><mrow><mn>1</mn><mo>−</mo><mi>p</mi></mrow></mfrac><mo>)</mo></mrow></math>',
                  isExtended: false,
                  svgCaption: "一階線性遞迴透過平移不動點 α 轉化為純等比數列再還原的解題流程",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="一階線性遞迴不動點轉化流程圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u4-f4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="56" width="128" height="72" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><rect x="176" y="56" width="128" height="72" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/><rect x="332" y="56" width="128" height="72" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.8"/><line x1="150" y1="92" x2="172" y2="92" stroke="#334155" stroke-width="2" marker-end="url(#m1u4-f4-arr)"/><line x1="306" y1="92" x2="328" y2="92" stroke="#334155" stroke-width="2" marker-end="url(#m1u4-f4-arr)"/><rect x="30" y="152" width="420" height="62" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="240" y="34" font-size="12.5" font-weight="700" fill="#0f172a">aₙ₊₁ ＝ p·aₙ ＋ q 轉化等比數列三步驟</text><text x="84" y="82" font-weight="700" fill="#1d4ed8">1. 求不動點 α</text><text x="84" y="106" fill="#334155">令 α ＝ pα ＋ q</text><text x="240" y="82" font-weight="700" fill="#0f766e">2. 平移成等比</text><text x="240" y="106" fill="#334155">bₙ ＝ aₙ − α，公比 p</text><text x="396" y="82" font-weight="700" fill="#be123c">3. 寫通式還原</text><text x="396" y="106" fill="#334155">aₙ ＝ (a₁−α)pⁿ⁻¹＋α</text><text x="240" y="176" font-weight="700" fill="#0f172a">實例：a₁ ＝ 1，aₙ₊₁ ＝ 2aₙ ＋ 3 ⇒ 解 α ＝ 2α ＋ 3 得 α ＝ −3</text><text x="240" y="198" fill="#475569">改寫 aₙ₊₁ ＋ 3 ＝ 2(aₙ ＋ 3) ⇒ aₙ ＋ 3 ＝ 4·2ⁿ⁻¹ ⇒ aₙ ＝ 2ⁿ⁺¹ − 3</text></g></svg>'
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "分項對消（裂項相消）級數求和技巧",
                  content:
                    "當分母為等差兩項乘積 1 / [(ak ＋ b)(ak ＋ b ＋ d)] 時，可先拆成兩分式之差，乘上係數 1/d，加總時相鄰項的正負號會如望遠鏡般逐項抵消，最終僅留頭尾少數項，無須展開即可精確求和。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mn>1</mn><mrow><mo>(</mo><mn>2</mn><mi>k</mi><mo>−</mo><mn>1</mn><mo>)</mo><mo>(</mo><mn>2</mn><mi>k</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow></mfrac><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>(</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mi>k</mi><mo>−</mo><mn>1</mn></mrow></mfrac><mo>−</mo><mfrac><mn>1</mn><mrow><mn>2</mn><mi>k</mi><mo>+</mo><mn>1</mn></mrow></mfrac><mo>)</mo></mrow></math>',
                  svgCaption: "裂項相消連鎖抵消圖：中間正負分式成對消去，僅剩首項 1/1 與末項 -1/21",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分項對消裂項相消示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="70" width="60" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="96" y="70" width="60" height="44" rx="6" fill="#fee2e2" stroke="#e11d48"/><rect x="166" y="70" width="60" height="44" rx="6" fill="#fee2e2" stroke="#e11d48"/><rect x="236" y="70" width="60" height="44" rx="6" fill="#fee2e2" stroke="#e11d48"/><rect x="330" y="70" width="60" height="44" rx="6" fill="#fee2e2" stroke="#e11d48"/><rect x="398" y="70" width="60" height="44" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><line x1="100" y1="110" x2="152" y2="74" stroke="#be123c" stroke-width="2"/><line x1="170" y1="110" x2="222" y2="74" stroke="#be123c" stroke-width="2"/><line x1="240" y1="110" x2="292" y2="74" stroke="#be123c" stroke-width="2"/><line x1="334" y1="110" x2="386" y2="74" stroke="#be123c" stroke-width="2"/><path d="M126,118 Q161,138 196,118" fill="none" stroke="#be123c" stroke-width="1.6"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="34" font-size="12.5" font-weight="700" fill="#0f172a">裂項相消：頭尾留存，中間成對正負抵消</text><text x="56" y="96" font-weight="700" fill="#1d4ed8">+1/1</text><text x="126" y="96" fill="#9f1239">-1/3</text><text x="196" y="96" fill="#9f1239">+1/3</text><text x="266" y="96" fill="#9f1239">-1/5</text><text x="313" y="96" font-weight="700" fill="#64748b">…</text><text x="360" y="96" fill="#9f1239">+1/19</text><text x="428" y="96" font-weight="700" fill="#1d4ed8">-1/21</text><text x="161" y="152" font-size="11" font-weight="700" fill="#be123c">抵消為 0</text><text x="240" y="186" font-size="12" font-weight="700" fill="#1e3a8a">結果 ＝ ½ × (1 − 1/21) ＝ ½ × (20/21) ＝ 10/21</text><text x="240" y="210" font-size="11" fill="#475569">務必注意外層係數 1/d（此處分母差 2，外乘 1/2！）</text></g></svg>'
                }
              ]
            }
          },
          confusions: [
            {
              title: "由前 n 項和 Sₙ 反推一般項 aₙ 的首項檢查陷阱",
              compareTable: {
                headers: ["前 n 項和形式", "n ≥ 2 時的 aₙ ＝ Sₙ − Sₙ₋₁", "首項 a₁ ＝ S₁ 是否符合通式？"],
                rows: [
                  ["Sₙ ＝ n² ＋ 2n（無常數項）", "aₙ ＝ 2n ＋ 1", "a₁ ＝ S₁ ＝ 3，符合 2(1)＋1 ＝ 3（為等差數列）"],
                  ["Sₙ ＝ n² ＋ 2n ＋ 3（含常數項）", "aₙ ＝ 2n ＋ 1（僅限 n ≥ 2）", "a₁ ＝ S₁ ＝ 6 ≠ 3（不合通式！須分段寫）"]
                ]
              },
              trapAlert:
                "當 Sₙ 為 n 的二次式且常數項不為 0 時，該數列是從第 2 項起才成等差數列，直接把 n ＝ 1 代入 aₙ ＝ Sₙ − Sₙ₋₁ 必錯！"
            },
            {
              title: "等比級數 r ＝ 1 討論與 Σ 指標起點項數",
              compareTable: {
                headers: ["易錯情境", "錯誤作法", "正確處理"],
                rows: [
                  ["未知公比 r 的等比級數求和", "直接寫 a₁(1 − rⁿ)/(1 − r)", "先討論 r ＝ 1 時 Sₙ ＝ n·a₁，再寫 r ≠ 1 公式"],
                  ["Σ_{k=3}^{10} c（常數求和）", "誤算成 10c 或 7c", "項數 ＝ 10 − 3 ＋ 1 ＝ 8，結果為 8c"]
                ]
              },
              trapAlert:
                "凡見 Σ 指標不是從 1 開始（例如 k ＝ 0 或 k ＝ 3），務必立刻默念「項數 ＝ 上界 − 下界 ＋ 1」！"
            }
          ],
          questions: [
            {
              id: "m1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "已知一等差數列的前 9 項和 S₉ ＝ 108，求此數列的第 5 項 a₅ 之值為何？",
              options: [
                { label: "A", text: "12" },
                { label: "B", text: "24" },
                { label: "C", text: "10.8" },
                { label: "D", text: "9" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：在等差數列中，第 5 項 a₅ 為前 9 項的等差中項，滿足 a₁ ＋ a₉ ＝ 2a₅。",
                  "步驟 2：代入前 9 項和公式：S₉ ＝ 9(a₁ ＋ a₉)/2 ＝ 9 · a₅。",
                  "步驟 3：由 9a₅ ＝ 108 解得 a₅ ＝ 12。"
                ],
                conceptBasis: "奇數項等差級數和等於「項數 × 中央項」：S_{2m−1} ＝ (2m − 1)aₘ。",
                optionAnalysis: {
                  A: "正確原因：S₉ ＝ 9a₅ ＝ 108 ⇒ a₅ ＝ 12。",
                  B: "錯誤原因：誤將 S₉ 寫成 (9/2)a₅ 忘記 a₁ ＋ a₉ ＝ 2a₅，算出 108 × 2 / 9 ＝ 24。",
                  C: "錯誤原因：誤把 108 除以 10 而非除以 9。",
                  D: "錯誤原因：混淆項數 9 與數值 12。"
                }
              }
            },
            {
              id: "m1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "已知一正項等比數列的前 3 項和 S₃ ＝ 7，前 6 項和 S₆ ＝ 63，求此等比數列的公比 r 為何？",
              options: [
                { label: "A", text: "3" },
                { label: "B", text: "2" },
                { label: "C", text: "8" },
                { label: "D", text: "4" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：因正項等比數列 r ＞ 0，且 S₆ ＝ S₃ ＋ (a₄ ＋ a₅ ＋ a₆) ＝ S₃ ＋ r³ · S₃ ＝ S₃(1 ＋ r³)。",
                  "步驟 2：代入數據：63 ＝ 7(1 ＋ r³) ⇒ 1 ＋ r³ ＝ 9 ⇒ r³ ＝ 8。",
                  "步驟 3：開立方得實數公比 r ＝ 2。"
                ],
                conceptBasis: "等比數列前 2k 項和與前 k 項和滿足比值關係 S₂ₖ / Sₖ ＝ 1 ＋ rᵏ。",
                optionAnalysis: {
                  A: "錯誤原因：誤把 S₆ / S₃ ＝ 9 直接開平方根得 3，忽略應減 1 後再開立方。",
                  B: "正確原因：1 ＋ 2³ ＝ 9 且 7 × 9 ＝ 63（例如數列 1, 2, 4, 8, 16, 32）。",
                  C: "錯誤原因：求得 r³ ＝ 8 後忘記開立方根。",
                  D: "錯誤原因：算出 r³ ＝ 8 後誤除以 2 得 4。"
                }
              }
            },
            {
              id: "m1-2-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "求級數 Σ_{k=1}^{10} (3k² − 2k ＋ 1) 之總和為何？",
              options: [
                { label: "A", text: "1046" },
                { label: "B", text: "1265" },
                { label: "C", text: "1045" },
                { label: "D", text: "1055" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：利用 Σ 線性拆開：3 Σ_{k=1}^{10} k² − 2 Σ_{k=1}^{10} k ＋ Σ_{k=1}^{10} 1。",
                  "步驟 2：分別代公式：Σ k² ＝ 10×11×21/6 ＝ 385；Σ k ＝ 10×11/2 ＝ 55；Σ 1 ＝ 10。",
                  "步驟 3：計算總和：3(385) − 2(55) ＋ 10 ＝ 1155 − 110 ＋ 10 ＝ 1055。"
                ],
                conceptBasis: "Σ 線性性質與平方和、一次和、常數項求和（常數 1 累加 10 次得 10）。",
                optionAnalysis: {
                  A: "錯誤原因：最後常數項 Σ 1 忘記乘以項數 10，只加了 1（1155 − 110 ＋ 1 ＝ 1046）。",
                  B: "錯誤原因：把 −2 Σ k 的減號看成加號，算出 1155 ＋ 110 ＋ 10 ＝ 1275 或少加常數得 1265。",
                  C: "錯誤原因：完全漏算常數項 ＋1（1155 − 110 ＝ 1045）。",
                  D: "正確原因：1155 − 110 ＋ 10 ＝ 1055。"
                }
              }
            },
            {
              id: "m1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測陷阱題",
              stem: "已知數列 {aₙ} 的前 n 項和為 Sₙ ＝ n² ＋ 2n ＋ 3，求 a₁ ＋ a₄ 之值為何？",
              options: [
                { label: "A", text: "12" },
                { label: "B", text: "33" },
                { label: "C", text: "15" },
                { label: "D", text: "18" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：求首項必須直接代入 S₁：a₁ ＝ S₁ ＝ 1² ＋ 2(1) ＋ 3 ＝ 6。",
                  "步驟 2：求第 4 項用相鄰和之差：a₄ ＝ S₄ − S₃ ＝ (4² ＋ 8 ＋ 3) − (3² ＋ 6 ＋ 3) ＝ 27 − 18 ＝ 9。",
                  "步驟 3：相加得 a₁ ＋ a₄ ＝ 6 ＋ 9 ＝ 15。"
                ],
                conceptBasis: "一般項與前 n 項和關係為分段式：a₁ ＝ S₁；對 n ≥ 2 才有 aₙ ＝ Sₙ − Sₙ₋₁。",
                optionAnalysis: {
                  A: "錯誤原因：由 n ≥ 2 算出 aₙ ＝ 2n ＋ 1 後，未檢查首項直接把 n ＝ 1 代入得 a₁ ＝ 3，錯算出 3 ＋ 9 ＝ 12。",
                  B: "錯誤原因：誤求成 S₁ ＋ S₄ ＝ 6 ＋ 27 ＝ 33。",
                  C: "正確原因：a₁ ＝ S₁ ＝ 6 且 a₄ ＝ 27 − 18 ＝ 9，和為 15。",
                  D: "錯誤原因：把 S₃ ＝ 18 誤當作 a₁ ＋ a₄。"
                }
              }
            },
            {
              id: "m1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "已知數列 {aₙ} 滿足遞迴關係 a₁ ＝ 2，且對所有正整數 n 皆有 aₙ₊₁ ＝ aₙ ＋ 2n，求第 10 項 a₁₀ 之值為何？",
              options: [
                { label: "A", text: "112" },
                { label: "B", text: "92" },
                { label: "C", text: "90" },
                { label: "D", text: "110" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：寫出相鄰項差：a₂ − a₁ ＝ 2(1)、a₃ − a₂ ＝ 2(2)、…、a₁₀ − a₉ ＝ 2(9)。",
                  "步驟 2：將上述 9 式全部累加（左側連鎖對消）：a₁₀ − a₁ ＝ Σ_{k=1}^{9} 2k ＝ 2 × (9 × 10 / 2) ＝ 90。",
                  "步驟 3：移項加回首項：a₁₀ ＝ 2 ＋ 90 ＝ 92。"
                ],
                conceptBasis: "差階型遞迴 aₙ₊₁ − aₙ ＝ f(n) 以累加法求和，注意累加索引上限是 n − 1 而非 n。",
                optionAnalysis: {
                  A: "錯誤原因：累加索引上限誤寫成 10 而非 9，算出 2 ＋ 2(10×11/2) ＝ 112。",
                  B: "正確原因：通式為 n² − n ＋ 2，代入 n ＝ 10 得 100 − 10 ＋ 2 ＝ 92。",
                  C: "錯誤原因：算出差值和 90 後忘記加上首項 a₁ ＝ 2。",
                  D: "錯誤原因：累加至 k ＝ 10 得 110 且又漏加首項 a₁。"
                }
              }
            },
            {
              id: "m1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測邏輯素養",
              stem: "關於與正整數 n 有關的命題 P(n)，若已證得「P(1) 成立」且「對任意正整數 k，若 P(k) 成立則 P(k ＋ 2) 必成立」，則由此必然能推論下列何者成立？",
              options: [
                { label: "A", text: "對所有正奇數 n，P(n) 皆成立" },
                { label: "B", text: "對所有正整數 n，P(n) 皆成立" },
                { label: "C", text: "對所有正偶數 n，P(n) 皆成立" },
                { label: "D", text: "僅能確定 P(1) 與 P(3) 成立" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：由 P(1) 成立與傳遞規則 P(k) ⇒ P(k ＋ 2)，依序推出 P(1) ⇒ P(3) ⇒ P(5) ⇒ P(7) ⇒ …。",
                  "步驟 2：所有正奇數 2m − 1（m ∈ ℕ）皆被骨牌鏈涵蓋，故必成立。",
                  "步驟 3：因完全缺乏偶數起點（如 P(2)），故無法判定任何正偶數是否成立。"
                ],
                conceptBasis: "數學歸納法推論範圍取決於「初始起點」與「步幅遞推規則」共同生成的集合。",
                optionAnalysis: {
                  A: "正確原因：從 1 開始每次加 2，恰好覆蓋全體正奇數。",
                  B: "錯誤原因：缺少 P(2) 成立的條件，所有偶數均無法推得。",
                  C: "錯誤原因：正偶數完全未受 P(1) 觸發，無法推得任何偶數項成立。",
                  D: "錯誤原因：歸納步驟對「任意」正整數 k 有效，故不會在 P(3) 停止，而是無限延續至所有正奇數。"
                }
              }
            },
            {
              id: "m1-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "段考壓軸",
              stem: "已知數列 {aₙ} 滿足 a₁ ＝ 1 且 aₙ₊₁ ＝ 2aₙ ＋ 3（n ≥ 1），求第 6 項 a₆ 之值為何？",
              options: [
                { label: "A", text: "128" },
                { label: "B", text: "61" },
                { label: "C", text: "131" },
                { label: "D", text: "125" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：解不動點 α ＝ 2α ＋ 3 ⇒ α ＝ −3，將遞迴式兩邊同加 3 得 aₙ₊₁ ＋ 3 ＝ 2(aₙ ＋ 3)。",
                  "步驟 2：令 bₙ ＝ aₙ ＋ 3，則 {bₙ} 為首項 b₁ ＝ a₁ ＋ 3 ＝ 4、公比 r ＝ 2 的等比數列。",
                  "步驟 3：b₆ ＝ 4 × 2⁵ ＝ 4 × 32 ＝ 128，故 a₆ ＝ b₆ − 3 ＝ 125（逐項驗算：1, 5, 13, 29, 61, 125）。"
                ],
                conceptBasis: "一階線性遞迴 aₙ₊₁ ＝ p·aₙ ＋ q 透過平移常數化為純等比數列。",
                optionAnalysis: {
                  A: "錯誤原因：算出等比數列 b₆ ＝ 128 後，忘記減回平移量 3。",
                  B: "錯誤原因：指數次方錯代成 2⁴（算成了第 5 項 a₅ ＝ 61）。",
                  C: "錯誤原因：還原 a₆ 時把減 3 誤算成加 3（128 ＋ 3 ＝ 131）。",
                  D: "正確原因：b₆ ＝ 4 × 32 ＝ 128，a₆ ＝ 128 − 3 ＝ 125。"
                }
              }
            },
            {
              id: "m1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分項對消級數",
              stem: "求有限級數 Σ_{k=1}^{10} 1 / [(2k − 1)(2k ＋ 1)] 之精確總和為何？",
              options: [
                { label: "A", text: "20/21" },
                { label: "B", text: "10/19" },
                { label: "C", text: "10/21" },
                { label: "D", text: "9/19" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：裂項分解：1 / [(2k − 1)(2k ＋ 1)] ＝ (1/2) [ 1/(2k − 1) − 1/(2k ＋ 1) ]。",
                  "步驟 2：展開各項相鄰抵消：原式 ＝ (1/2) [ (1/1 − 1/3) ＋ (1/3 − 1/5) ＋ … ＋ (1/19 − 1/21) ]。",
                  "步驟 3：僅留首尾兩項：(1/2) (1 − 1/21) ＝ (1/2)(20/21) ＝ 10/21。"
                ],
                conceptBasis: "裂項相消公式 1/[A(A ＋ d)] ＝ (1/d)[1/A − 1/(A ＋ d)]。",
                optionAnalysis: {
                  A: "錯誤原因：裂項時忘記提出係數 1/2，直接算成 1 − 1/21 ＝ 20/21。",
                  B: "錯誤原因：將末項分母 2(10) ＋ 1 ＝ 21 錯算成 2(10) − 1 ＝ 19。",
                  C: "正確原因：(1/2) × (20/21) ＝ 10/21（且通式為 n/(2n ＋ 1)，n ＝ 10 得 10/21）。",
                  D: "錯誤原因：項數只加到 k ＝ 9（9/(18 ＋ 1) ＝ 9/19）。"
                }
              }
            }
          ]
        },
        {
          id: "m1-2-u2",
          gradeId: "m1",
          gradeLabel: "高一",
          semesterId: "m1-2",
          semesterLabel: "一下",
          bookLabel: "必修數學二",
          track: "必修",
          code: "Ch2",
          title: "排列組合與古典機率",
          subtitle: "計數原理、排列與重複排列、組合與二項式定理、樣本空間與事件機率",
          examTags: ["學測必考", "108課綱必修", "二項式定理", "古典機率"],
          summary:
            "建立分類加法與分步乘法計數架構，辨析排列、重複排列、不盡相異物排列與組合模型，掌握巴斯卡恆等式與二項式展開係數，進而連結樣本空間與古典機率計算。",
          lessons: {
            basic: {
              focus: "快速判定四大計數模型（有無順序、可否重複），並熟練古典機率與排容原理",
              keyPoints: [
                {
                  heading: "計數原理與四大排列組合模型決策",
                  content:
                    "解決計數問題先問兩個核心問題：(1)「選出的結果有沒有順序差別？」（有序為排列，無序為組合）；(2)「元素可不可以重複選取？」（不可重複用 P(n, k) 或 C(n, k)，可重複用 nᵏ 或重複組合 H(n, k)）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msubsup><mi>P</mi><mi>k</mi><mi>n</mi></msubsup><mo>=</mo><mfrac><mrow><mi>n</mi><mo>!</mo></mrow><mrow><mo>(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo>)</mo><mo>!</mo></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msubsup><mi>C</mi><mi>k</mi><mi>n</mi></msubsup><mo>=</mo><mfrac><mrow><mi>n</mi><mo>!</mo></mrow><mrow><mi>k</mi><mo>!</mo><mo>(</mo><mi>n</mi><mo>−</mo><mi>k</mi><mo>)</mo><mo>!</mo></mrow></mfrac></mrow></math>',
                  svgCaption: "四大計數模型 2×2 決策矩陣：依「有序／無序」與「可否重複」秒判公式",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="排列組合四大計數模型決策矩陣圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="128" y="54" width="156" height="74" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><rect x="298" y="54" width="156" height="74" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/><rect x="128" y="142" width="156" height="74" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/><rect x="298" y="142" width="156" height="74" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.8"/><g class="svg-anno" text-anchor="middle"><text x="206" y="40" font-size="12" font-weight="700" fill="#1e3a8a">不可重複</text><text x="376" y="40" font-size="12" font-weight="700" fill="#0f766e">可以重複</text><text x="72" y="96" font-size="12" font-weight="700" fill="#0f172a">講究順序</text><text x="72" y="184" font-size="12" font-weight="700" fill="#0f172a">不計順序</text><text x="206" y="82" font-size="12.5" font-weight="700" fill="#1d4ed8">直線排列 P(n, k)</text><text x="206" y="108" font-size="11" fill="#334155">例：選正副班長、排隊</text><text x="376" y="82" font-size="12.5" font-weight="700" fill="#0f766e">重複排列 nᵏ</text><text x="376" y="108" font-size="11" fill="#334155">例：k 封信投 n 個郵筒</text><text x="206" y="170" font-size="12.5" font-weight="700" fill="#b45309">組合 C(n, k)</text><text x="206" y="196" font-size="11" fill="#334155">例：任選 3 名代表</text><text x="376" y="170" font-size="12.5" font-weight="700" fill="#be185d">重複組合 H(n, k)</text><text x="376" y="196" font-size="11" fill="#334155">例：非負整數解組數</text></g></svg>'
                },
                {
                  heading: "古典機率定義、餘事件與排容原理",
                  content:
                    "若樣本空間 S 中每個基本事件發生機會均等，事件 A 的機率為 P(A) ＝ n(A)/n(S)，且 0 ≤ P(A) ≤ 1。遇「至少一個」常先算餘事件 1 − P(A')；兩事件聯集機率須扣除重複計算的交集：P(A ∪ B) ＝ P(A) ＋ P(B) − P(A ∩ B)。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>=</mo><mfrac><mrow><mi>n</mi><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mrow><mi>n</mi><mo>(</mo><mi>S</mi><mo>)</mo></mrow></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>P</mi><mo>(</mo><mi>A</mi><mo>∪</mo><mi>B</mi><mo>)</mo><mo>=</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>)</mo><mo>+</mo><mi>P</mi><mo>(</mo><mi>B</mi><mo>)</mo><mo>−</mo><mi>P</mi><mo>(</mo><mi>A</mi><mo>∩</mo><mi>B</mi><mo>)</mo></mrow></math>',
                  svgCaption: "樣本空間 S 內之事件文氏圖：聯集須扣交集 A∩B，外部為兩者皆不發生",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="古典機率樣本空間與排容文氏圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="34" width="248" height="172" rx="10" fill="#ffffff" stroke="#475569" stroke-width="1.8"/><circle cx="122" cy="122" r="56" fill="#3b82f6" fill-opacity="0.22" stroke="#2563eb" stroke-width="2"/><circle cx="178" cy="122" r="56" fill="#0d9488" fill-opacity="0.22" stroke="#0d9488" stroke-width="2"/><rect x="292" y="34" width="166" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11.5"><text x="42" y="56" font-weight="700" fill="#334155">樣本空間 S</text><text x="98" y="126" text-anchor="middle" font-weight="700" fill="#1d4ed8">僅 A</text><text x="150" y="126" text-anchor="middle" font-weight="700" fill="#7c3aed">A∩B</text><text x="202" y="126" text-anchor="middle" font-weight="700" fill="#0f766e">僅 B</text><text x="150" y="196" text-anchor="middle" font-size="11" fill="#64748b">外部：(A∪B)\' 皆不發生</text><text x="375" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">機率基本公理</text><text x="304" y="88" font-weight="700" fill="#1d4ed8">1. 餘事件：</text><text x="304" y="106" fill="#334155">P(A\') ＝ 1 − P(A)</text><text x="304" y="134" font-weight="700" fill="#7c3aed">2. 互斥事件：</text><text x="304" y="152" fill="#334155">A∩B ＝ ∅ ⇒ P(A∩B)＝0</text><text x="304" y="182" font-size="10.5" fill="#475569">古典機率務必確認</text><text x="304" y="196" font-size="10.5" fill="#475569">樣本點「等機率」!</text></g></svg>'
                }
              ],
              quickCheck:
                "不盡相異物排列（如 BANANA 排法）先當全相異算 n!，再除以每組相同物個數的階乘；兩顆同色骰子算機率時仍須視為「相異骰子」以確保 36 種等機率樣本點！"
            },
            standard: {
              focus: "熟練巴斯卡三角形恆等式與二項式定理一般項求特定冪次係數",
              keyPoints: [
                {
                  heading: "巴斯卡三角形與二項式定理展開",
                  content:
                    "(a ＋ b)ⁿ 展開式共有 n ＋ 1 項，第 k ＋ 1 項（一般項）為 C(n, k) aⁿ⁻ᵏ bᵏ。組合數滿足對稱性 C(n, k) ＝ C(n, n−k)、巴斯卡恆等式 C(n, k) ＝ C(n−1, k−1) ＋ C(n−1, k)，以及每列係數總和 Σ C(n, k) ＝ 2ⁿ。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mrow><mo>(</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>)</mo></mrow><mi>n</mi></msup><mo>=</mo><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mn>0</mn></mrow><mi>n</mi></munderover><msubsup><mi>C</mi><mi>k</mi><mi>n</mi></msubsup><msup><mi>a</mi><mrow><mi>n</mi><mo>−</mo><mi>k</mi></mrow></msup><msup><mi>b</mi><mi>k</mi></msup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msubsup><mi>C</mi><mi>k</mi><mi>n</mi></msubsup><mo>=</mo><msubsup><mi>C</mi><mrow><mi>k</mi><mo>−</mo><mn>1</mn></mrow><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup><mo>+</mo><msubsup><mi>C</mi><mi>k</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></math>',
                  svgCaption: "巴斯卡三角形第 0 至 5 列：相鄰兩數之和等於正下方數（4+6=10），列總和為 2ⁿ",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="巴斯卡三角形與二項式係數圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u5-f3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="132" y="144" width="32" height="24" rx="5" fill="#fee2e2" stroke="#e11d48" stroke-width="1.6"/><rect x="176" y="144" width="32" height="24" rx="5" fill="#fee2e2" stroke="#e11d48" stroke-width="1.6"/><rect x="154" y="178" width="32" height="24" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><line x1="152" y1="168" x2="164" y2="177" stroke="#e11d48" stroke-width="1.6" marker-end="url(#m1u5-f3-arr)"/><line x1="188" y1="168" x2="176" y2="177" stroke="#e11d48" stroke-width="1.6" marker-end="url(#m1u5-f3-arr)"/><g font-size="12" font-weight="700" text-anchor="middle" fill="#1e293b"><text x="192" y="42">1</text><text x="170" y="70">1</text><text x="214" y="70">1</text><text x="148" y="98">1</text><text x="192" y="98">2</text><text x="236" y="98">1</text><text x="126" y="126">1</text><text x="170" y="126">3</text><text x="214" y="126">3</text><text x="258" y="126">1</text><text x="104" y="160">1</text><text x="148" y="160" fill="#be123c">4</text><text x="192" y="160" fill="#be123c">6</text><text x="236" y="160">4</text><text x="280" y="160">1</text><text x="82" y="194">1</text><text x="126" y="194">5</text><text x="170" y="194" fill="#1d4ed8">10</text><text x="214" y="194">10</text><text x="258" y="194">5</text><text x="302" y="194">1</text></g><g class="svg-anno" font-size="11"><text x="36" y="42" fill="#64748b">n=0</text><text x="36" y="98" fill="#64748b">n=2</text><text x="36" y="160" fill="#64748b">n=4</text><text x="36" y="194" fill="#64748b">n=5</text><text x="342" y="42" font-weight="700" fill="#0f766e">列和 2⁰ = 1</text><text x="342" y="98" font-weight="700" fill="#0f766e">列和 2² = 4</text><text x="342" y="160" font-weight="700" fill="#0f766e">列和 2⁴ = 16</text><text x="342" y="194" font-weight="700" fill="#0f766e">列和 2⁵ = 32</text><text x="240" y="224" text-anchor="middle" font-weight="700" fill="#be123c">巴斯卡恆等式：C(4, 1) ＋ C(4, 2) ＝ 4 ＋ 6 ＝ 10 ＝ C(5, 2)</text></g></svg>'
                }
              ],
              examTrend:
                "學測高頻命題包含「二項式展開含負冪次（如 (2x − 1/x)⁶）求常數項或特定次方係數」、「相鄰捆綁／不相鄰插空排列」，以及「取球不放回古典機率」。"
            },
            advanced: {
              focus: "熟練相鄰捆綁 vs. 不相鄰插空法、組合取球機率與重複組合隔板法",
              keyPoints: [
                {
                  heading: "限制條件排列：相鄰捆綁法 vs. 不相鄰插空法",
                  content:
                    "「某些物件必須相鄰」採捆綁法：將相鄰物件綁成 1 個大單位與其餘物件排列，最後再乘上大單位內部的自排階乘。「某些物件完全不相鄰」採插空法：先排無限制的 m 個物件（m!），再從產生的 m ＋ 1 個空隙中選位插入 k 個物件（P(m＋1, k)）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>不相鄰（</mtext><mi>m</mi><mtext> 隔開 </mtext><mi>k</mi><mtext>）：</mtext><mi>m</mi><mo>!</mo><mo>×</mo><msubsup><mi>P</mi><mi>k</mi><mrow><mi>m</mi><mo>+</mo><mn>1</mn></mrow></msubsup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mtext>全相鄰（</mtext><mi>k</mi><mtext> 捆綁）：</mtext><mo>(</mo><mi>m</mi><mo>+</mo><mn>1</mn><mo>)</mo><mo>!</mo><mo>×</mo><mi>k</mi><mo>!</mo></mrow></math>',
                  isExtended: false,
                  svgCaption: "3 男 2 女限制排列對照：上為兩女相鄰捆綁法，下為兩女不相鄰插空法",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="相鄰捆綁法與不相鄰插空法示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="42" width="432" height="74" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="44" y="60" width="76" height="38" rx="19" fill="#fdf2f8" stroke="#db2777" stroke-width="2" stroke-dasharray="4 2"/><circle cx="66" cy="79" r="12" fill="#ec4899"/><circle cx="98" cy="79" r="12" fill="#ec4899"/><circle cx="152" cy="79" r="12" fill="#3b82f6"/><circle cx="192" cy="79" r="12" fill="#3b82f6"/><circle cx="232" cy="79" r="12" fill="#3b82f6"/><rect x="24" y="132" width="432" height="84" rx="8" fill="#ffffff" stroke="#cbd5e1"/><circle cx="96" cy="176" r="12" fill="#3b82f6"/><circle cx="152" cy="176" r="12" fill="#3b82f6"/><circle cx="208" cy="176" r="12" fill="#3b82f6"/><rect x="56" y="166" width="22" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-dasharray="3 2"/><rect x="113" y="166" width="22" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-dasharray="3 2"/><rect x="169" y="166" width="22" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-dasharray="3 2"/><rect x="225" y="166" width="22" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-dasharray="3 2"/><g class="svg-anno" font-size="11.5"><text x="240" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">3 男 (藍) 與 2 女 (粉) 排一列之兩大經典策略</text><text x="262" y="74" font-weight="700" fill="#be185d">相鄰捆綁法：4! × 2! ＝ 48 種</text><text x="262" y="96" font-size="11" fill="#475569">2 女綁 1 團共 4 單位，團內自排 2!</text><text x="262" y="168" font-weight="700" fill="#b45309">不相鄰插空法：3! × P(4,2) ＝ 72 種</text><text x="262" y="190" font-size="11" fill="#475569">3 男生出 4 黃格空隙，2 女任選 2 格</text></g></svg>'
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "重複組合 H(n, r) 與隔板法（非負／正整數解）",
                  content:
                    "從 n 類相異物件中可重複選取 r 件（不計順序），等價於求方程式 x₁ ＋ x₂ ＋ … ＋ xₙ ＝ r 的非負整數解組數。將 r 顆相同球與 n − 1 塊隔板排成一列，共有 H(n, r) ＝ C(n ＋ r − 1, r) 種方法；若要求正整數解（每箱至少 1 球），則先各發 1 球轉為 H(n, r − n) ＝ C(r − 1, n − 1)。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msubsup><mi>H</mi><mi>r</mi><mi>n</mi></msubsup><mo>=</mo><msubsup><mi>C</mi><mi>r</mi><mrow><mi>n</mi><mo>+</mo><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msubsup><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msub><mi>x</mi><mn>1</mn></msub><mo>+</mo><mo>⋯</mo><mo>+</mo><msub><mi>x</mi><mi>n</mi></msub><mo>=</mo><mi>r</mi><mspace width="0.3em"/><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>≥</mo><mn>1</mn><mo>)</mo><mo>⇒</mo><msubsup><mi>C</mi><mrow><mi>n</mi><mo>−</mo><mn>1</mn></mrow><mrow><mi>r</mi><mo>−</mo><mn>1</mn></mrow></msubsup></mrow></math>',
                  svgCaption: "隔板法示意：5 顆相同球與 2 塊隔板排列，對應 x+y+z=5 的一組非負整數解 (2,1,2)",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重複組合隔板法示意圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="64" width="412" height="74" rx="10" fill="#ffffff" stroke="#cbd5e1"/><circle cx="80" cy="101" r="14" fill="#3b82f6"/><circle cx="122" cy="101" r="14" fill="#3b82f6"/><rect x="164" y="76" width="8" height="50" rx="2" fill="#e11d48"/><circle cx="216" cy="101" r="14" fill="#3b82f6"/><rect x="260" y="76" width="8" height="50" rx="2" fill="#e11d48"/><circle cx="312" cy="101" r="14" fill="#3b82f6"/><circle cx="354" cy="101" r="14" fill="#3b82f6"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="34" font-size="12.5" font-weight="700" fill="#0f172a">重複組合隔板法：x ＋ y ＋ z ＝ 5（非負整數解）</text><text x="101" y="158" font-weight="700" fill="#1d4ed8">x ＝ 2</text><text x="168" y="158" font-weight="700" fill="#be123c">隔板 1</text><text x="216" y="158" font-weight="700" fill="#1d4ed8">y ＝ 1</text><text x="264" y="158" font-weight="700" fill="#be123c">隔板 2</text><text x="333" y="158" font-weight="700" fill="#1d4ed8">z ＝ 2</text><text x="412" y="105" font-weight="700" fill="#0f766e">共 7 格</text><text x="240" y="192" font-weight="700" fill="#0f172a">5 顆相同球 ＋ 2 塊隔板任意排列 ＝ C(5＋3−1, 2) ＝ C(7, 2) ＝ 21 組</text><text x="240" y="214" font-size="11" fill="#475569">口訣：若隔板相鄰代表該變數為 0；若要求正整數解則改在球間空隙插板！</text></g></svg>'
                }
              ]
            }
          },
          confusions: [
            {
              title: "重複排列「底數 vs. 指數」誰選誰（nᵏ vs. kⁿ）",
              compareTable: {
                headers: ["生活實例", "誰主動選擇（做幾次決策）", "正確算式"],
                rows: [
                  ["4 封不同信投入 3 個不同郵筒", "每封信（共 4 封）各有 3 個郵筒可選", "3⁴ ＝ 81（非 4³ ＝ 64）"],
                  ["5 位旅客住進 3 間不同房間", "每位旅客（共 5 位）各有 3 間房可選", "3⁵ ＝ 243（非 5³ ＝ 125）"],
                  ["3 張不同船票分給 4 人（可兼得）", "每張船票（共 3 張）各有 4 位得主可選", "4³ ＝ 64"]
                ]
              },
              trapAlert:
                "判斷黃金法則：「一物只能歸一處」！一封信只能進一個郵筒，但一個郵筒可收多封信，所以是「信選郵筒」→ (郵筒數)^(信封數)！"
            },
            {
              title: "分堆（無編號）vs. 分組（有編號）是否除以階乘",
              compareTable: {
                headers: ["題目敘述", "各堆人數相同時是否除階乘？", "6 人分成 2-2-2 之算式"],
                rows: [
                  ["平分成 3 堆（堆無差異）", "必須除以相同堆數的階乘 3!", "C(6,2)C(4,2)C(2,2) / 3! ＝ 15"],
                  ["平分到甲、乙、丙三班（有編號）", "不須除以 3!（或分堆後再乘 3!）", "C(6,2)C(4,2)C(2,2) ＝ 90"]
                ]
              },
              trapAlert:
                "只有「人數相等的無編號堆」才需要除以重複堆數的階乘！若分成 3 人、2 人、1 人三堆（人數各異），不須除任何階乘。"
            }
          ],
          questions: [
            {
              id: "m1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "將 4 封不同的信件任意投入 3 個不同的郵筒中（每個郵筒可投入多封信，也可為空），共有幾種不同的投法？",
              options: [
                { label: "A", text: "64 種" },
                { label: "B", text: "24 種" },
                { label: "C", text: "81 種" },
                { label: "D", text: "12 種" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：每封信件只能投入其中 1 個郵筒，因此對第 1 封信有 3 種郵筒可選。",
                  "步驟 2：第 2、3、4 封信各自獨立皆有 3 種郵筒可選。",
                  "步驟 3：由乘法原理，共有 3 × 3 × 3 × 3 ＝ 3⁴ ＝ 81 種投法。"
                ],
                conceptBasis: "重複排列：k 件不同物品獨立分配給 n 個不同對象（允許重複與空置），方法數為 nᵏ。",
                optionAnalysis: {
                  A: "錯誤原因：把底數與指數寫反成 4³ ＝ 64（誤成郵筒去選信，違反一信只能進一筒）。",
                  B: "錯誤原因：誤算成 4! ＝ 24。",
                  C: "正確原因：每封信 3 種選擇，共 3⁴ ＝ 81 種。",
                  D: "錯誤原因：誤用 4 × 3 ＝ 12，把乘法原理次方算成直接相乘。"
                }
              }
            },
            {
              id: "m1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "將英文單字 BANANA 的 6 個字母全部重新排列，共可排成幾種不同的字串？",
              options: [
                { label: "A", text: "60 種" },
                { label: "B", text: "720 種" },
                { label: "C", text: "120 種" },
                { label: "D", text: "30 種" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：統計各字母出現次數：B 有 1 個、A 有 3 個、N 有 2 個，共 6 個字母。",
                  "步驟 2：套用不盡相異物全排列公式：6! / (1! · 3! · 2!) ＝ 720 / (1 × 6 × 2) ＝ 60 種。"
                ],
                conceptBasis: "含 k 組相同物件（個數 n₁, n₂, …, nₖ）之全排列數為 n! / (n₁! n₂! … nₖ!)。",
                optionAnalysis: {
                  A: "正確原因：720 ÷ 12 ＝ 60（亦可用組合選位驗證：C(6,3)·C(3,2)·C(1,1) ＝ 20×3×1 ＝ 60）。",
                  B: "錯誤原因：未扣除重複字母 A、N 的相同排列，直接寫 6! ＝ 720。",
                  C: "錯誤原因：只除以 3!（A 的重複），漏掉除以 2!（N 的重複），算成 720/6 ＝ 120。",
                  D: "錯誤原因：誤將分母 3!·2! 算錯成 24，得 720/24 ＝ 30。"
                }
              }
            },
            {
              id: "m1-2-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "同時擲兩顆公正的六面骰子，求兩顆骰子點數之和恰好為 8 的機率為何？",
              options: [
                { label: "A", text: "1/6" },
                { label: "B", text: "5/36" },
                { label: "C", text: "1/12" },
                { label: "D", text: "1/9" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：將兩顆骰子視為相異（甲、乙），總等機率樣本數為 6 × 6 ＝ 36 種。",
                  "步驟 2：列舉點數和為 8 的有序數對：(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)，共 5 種。",
                  "步驟 3：所求機率為 5/36。"
                ],
                conceptBasis: "古典機率必須建立在等機率樣本空間上，擲兩骰子必區分順序（共 36 個樣本點）。",
                optionAnalysis: {
                  A: "錯誤原因：6/36 ＝ 1/6 是點數和為 7 的機率，誤把 (1, 7) 或多算一組計入。",
                  B: "正確原因：符合條件共 5 種有序數對，機率為 5/36。",
                  C: "錯誤原因：3/36 ＝ 1/12 漏掉把 (2,6)/(6,2) 與 (3,5)/(5,3) 視為不同有序結果，只算成 3 組。",
                  D: "錯誤原因：4/36 ＝ 1/9 漏算對稱的 (4, 4) 或誤計組數。"
                }
              }
            },
            {
              id: "m1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "將 3 名男生與 2 名女生排成一列，規定「兩名女生不可以相鄰」，共有幾種不同的排法？",
              options: [
                { label: "A", text: "48 種" },
                { label: "B", text: "36 種" },
                { label: "C", text: "120 種" },
                { label: "D", text: "72 種" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：採「不相鄰插空法」：先將 3 名男生排成一列，有 3! ＝ 6 種排法。",
                  "步驟 2：3 名男生之間與兩側共產生 4 個空隙，再將 2 名女生有序插入不同空隙，有 P(4, 2) ＝ 4 × 3 ＝ 12 種。",
                  "步驟 3：依乘法原理共有 6 × 12 ＝ 72 種（反面驗證：全排 5! − 兩女相鄰 4!×2! ＝ 120 − 48 ＝ 72）。"
                ],
                conceptBasis: "不相鄰問題用插空法；僅兩物件不相鄰時，亦可用「全體減去相鄰捆綁」快速雙重驗算。",
                optionAnalysis: {
                  A: "錯誤原因：4! × 2! ＝ 48 是兩名女生「相鄰」的排法數，恰與題意相反。",
                  B: "錯誤原因：插入 2 名女生時誤用組合 C(4, 2) ＝ 6 而忘記女生兩人相異需排列，算成 6 × 6 ＝ 36。",
                  C: "錯誤原因：5! ＝ 120 是完全無限制的總排法。",
                  D: "正確原因：插空法 3! × P(4, 2) ＝ 72，與反面扣除法 120 − 48 ＝ 72 完全一致。"
                }
              }
            },
            {
              id: "m1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考",
              stem: "求二項式 (2x − 1/x)⁶ 展開式中，x² 項的係數為何？",
              options: [
                { label: "A", text: "−240" },
                { label: "B", text: "15" },
                { label: "C", text: "240" },
                { label: "D", text: "60" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：寫出展開式一般項：T_{k+1} ＝ C(6, k) · (2x)⁶⁻ᵏ · (−x⁻¹)ᵏ ＝ C(6, k) · 2⁶⁻ᵏ · (−1)ᵏ · x⁶⁻²ᵏ。",
                  "步驟 2：令 x 的次方 6 − 2k ＝ 2 ⇒ 2k ＝ 4 ⇒ k ＝ 2。",
                  "步驟 3：代入 k ＝ 2 求係數：C(6, 2) · 2⁴ · (−1)² ＝ 15 × 16 × 1 ＝ 240。"
                ],
                conceptBasis: "二項式展開遇分數冪次時，務必先合併 x 的總指數再反解索引 k，並連同常數係數與負號次方一併計算。",
                optionAnalysis: {
                  A: "錯誤原因：忽略 (−1)² ＝ ＋1，把負號誤保留成 −240。",
                  B: "錯誤原因：只算組合數 C(6, 2) ＝ 15，漏乘 2⁴ ＝ 16。",
                  C: "正確原因：C(6, 2) × 2⁴ × (−1)² ＝ 15 × 16 ＝ 240。",
                  D: "錯誤原因：誤令 6 − k ＝ 2（忘記 1/x 亦含 −k 次方）或錯將 2⁴ 算成 2² ＝ 4 得 15 × 4 ＝ 60。"
                }
              }
            },
            {
              id: "m1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某班共有 40 名學生，調查發現喜歡數學的有 24 人、喜歡英文的有 20 人，而兩科都不喜歡的有 6 人。今從該班任選 1 名學生，求該生「兩科都喜歡」的機率為何？",
              options: [
                { label: "A", text: "1/4" },
                { label: "B", text: "1/10" },
                { label: "C", text: "3/10" },
                { label: "D", text: "17/20" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：至少喜歡一科的人數為 n(A ∪ B) ＝ 40 − 6 ＝ 34 人。",
                  "步驟 2：由排容原理：n(A ∩ B) ＝ n(A) ＋ n(B) − n(A ∪ B) ＝ 24 ＋ 20 − 34 ＝ 10 人。",
                  "步驟 3：所求機率為 10/40 ＝ 1/4。"
                ],
                conceptBasis: "排容原理：n(A ∪ B) ＝ n(A) ＋ n(B) − n(A ∩ B)，搭配樣本空間補集計算。",
                optionAnalysis: {
                  A: "正確原因：兩科都喜歡 10 人，佔全班 40 人的 10/40 ＝ 1/4。",
                  B: "錯誤原因：誤把 24 ＋ 20 − 40 ＝ 4 人當作交集，忘記扣除兩科都不喜歡的 6 人，算出 4/40 ＝ 1/10。",
                  C: "錯誤原因：計算交集時加減錯誤得 12/40 ＝ 3/10。",
                  D: "錯誤原因：34/40 ＝ 17/20 是「至少喜歡一科」的機率，非「兩科都喜歡」。"
                }
              }
            },
            {
              id: "m1-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測高頻",
              stem: "袋中有 4 顆紅球與 3 顆白球（每顆球皆視為相異），今自袋中一次任取 3 球，求「至少取到 2 顆紅球」的機率為何？",
              options: [
                { label: "A", text: "18/35" },
                { label: "B", text: "22/35" },
                { label: "C", text: "13/35" },
                { label: "D", text: "4/7" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：總取法為從 7 球任選 3 球：C(7, 3) ＝ (7×6×5)/(3×2×1) ＝ 35 種。",
                  "步驟 2：「至少 2 顆紅球」分兩類互斥情況：① 恰 2 紅 1 白：C(4, 2)·C(3, 1) ＝ 6 × 3 ＝ 18 種；② 3 紅 0 白：C(4, 3) ＝ 4 種。",
                  "步驟 3：合計 18 ＋ 4 ＝ 22 種，故機率為 22/35（反面驗算：1 − [C(3,3) ＋ C(4,1)C(3,2)]/35 ＝ 1 − 13/35 ＝ 22/35）。"
                ],
                conceptBasis: "一次取多球問題採組合計算（超幾何模型），依指定條件分類相加或用餘事件扣除。",
                optionAnalysis: {
                  A: "錯誤原因：18/35 僅算了「恰 2 紅 1 白」，漏算「3 顆皆紅球」的 4 種。",
                  B: "正確原因：(18 ＋ 4)/35 ＝ 22/35。",
                  C: "錯誤原因：13/35 是「最多 1 顆紅球」（餘事件）的機率。",
                  D: "錯誤原因：4/7 ＝ 20/35，組合數計算失誤。"
                }
              }
            },
            {
              id: "m1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 重複組合隔板法",
              stem: "求三元一次方程式 x ＋ y ＋ z ＝ 10 的「正整數解」共有幾組？",
              options: [
                { label: "A", text: "66 組" },
                { label: "B", text: "45 組" },
                { label: "C", text: "28 組" },
                { label: "D", text: "36 組" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：因要求正整數解（x, y, z ≥ 1），令 x' ＝ x − 1, y' ＝ y − 1, z' ＝ z − 1，皆為非負整數。",
                  "步驟 2：原式轉化為 x' ＋ y' ＋ z' ＝ 10 − 3 ＝ 7 的非負整數解問題。",
                  "步驟 3：由重複組合隔板法：H(3, 7) ＝ C(3 ＋ 7 − 1, 7) ＝ C(9, 7) ＝ C(9, 2) ＝ (9 × 8)/2 ＝ 36 組。"
                ],
                conceptBasis: "正整數解先對各變數預配 1 再套用 H(n, r − n) ＝ C(r − 1, n − 1)。",
                optionAnalysis: {
                  A: "錯誤原因：H(3, 10) ＝ C(12, 2) ＝ 66 是「非負整數解」（允許為 0）的組數，未先扣除各變數至少 1。",
                  B: "錯誤原因：誤用 C(10, 2) ＝ 45，把 10 顆球中間只有 9 個空隙錯算成 10 個。",
                  C: "錯誤原因：錯算成 C(8, 2) ＝ 28。",
                  D: "正確原因：10 顆球排成一列有 9 個內部空隙，插入 2 塊隔板分三非空堆，共 C(9, 2) ＝ 36 組。"
                }
              }
            }
          ]
        },
        {
          id: "m1-2-u3",
          gradeId: "m1",
          gradeLabel: "高一",
          semesterId: "m1-2",
          semesterLabel: "一下",
          bookLabel: "必修數學二",
          track: "必修",
          code: "Ch3",
          title: "數據分析與三角比",
          subtitle: "標準差與線性伸縮平移、相關係數與最小平方法迴歸直線、銳角／廣義角三角比、正餘弦定理",
          examTags: ["學測必考", "108課綱必修", "迴歸直線", "正餘弦定理"],
          summary:
            "統整一維與二維數據分析核心（標準差線性伸縮、相關係數與最小平方法迴歸直線），並由銳角三角比推展至廣義角單位圓及正弦定理、餘弦定理之幾何解三角形應用。",
          lessons: {
            basic: {
              focus: "掌握數據線性變換公式，以及廣義角單位圓定義與象限正負（ASTC）",
              keyPoints: [
                {
                  heading: "一維數據標準差與線性伸縮平移",
                  content:
                    "母體標準差 σₓ 衡量數據對平均數 μₓ 的離散程度。若全體數據經線性變換 yᵢ ＝ a·xᵢ ＋ b（a ≠ 0）：新平均數同時受伸縮與平移影響（μᵧ ＝ a·μₓ ＋ b）；但標準差僅衡量分散寬度，不受平移 b 影響且乘上 |a|（σᵧ ＝ |a|·σₓ）。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>σ</mi><mi>x</mi></msub><mo>=</mo><msqrt><mrow><mfrac><mn>1</mn><mi>n</mi></mfrac><munderover><mo>∑</mo><mrow><mi>i</mi><mo>=</mo><mn>1</mn></mrow><mi>n</mi></munderover><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>μ</mi><mi>x</mi></msub><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>y</mi><mo>=</mo><mi>a</mi><mi>x</mi><mo>+</mo><mi>b</mi><mo>⇒</mo><msub><mi>σ</mi><mi>y</mi></msub><mo>=</mo><mo>|</mo><mi>a</mi><mo>|</mo><msub><mi>σ</mi><mi>x</mi></msub></mrow></math>',
                  svgCaption: "數據經 y = 2x + 10 變換：中心整體右移且分布寬度拉伸 2 倍（平移不改變離散度）",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="數據線性伸縮平移對平均數與標準差影響圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u6-f1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="36" y1="88" x2="444" y2="88" stroke="#64748b" stroke-width="1.6" marker-end="url(#m1u6-f1-arr)"/><path d="M74,88 Q128,28 182,88" fill="#bfdbfe" fill-opacity="0.6" stroke="#2563eb" stroke-width="2"/><line x1="128" y1="54" x2="128" y2="88" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="98" y1="74" x2="158" y2="74" stroke="#1e3a8a" stroke-width="2"/><line x1="36" y1="184" x2="444" y2="184" stroke="#64748b" stroke-width="1.6" marker-end="url(#m1u6-f1-arr)"/><path d="M184,184 Q292,116 400,184" fill="#fecdd3" fill-opacity="0.6" stroke="#e11d48" stroke-width="2"/><line x1="292" y1="148" x2="292" y2="184" stroke="#be123c" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="232" y1="168" x2="352" y2="168" stroke="#881337" stroke-width="2"/><path d="M168,98 L244,132" stroke="#0d9488" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#m1u6-f1-arr)"/><g class="svg-anno" font-size="11.5" text-anchor="middle"><text x="240" y="26" font-size="12.5" font-weight="700" fill="#0f172a">線性變換 y ＝ a·x ＋ b 對平均數與標準差的幾何影響</text><text x="128" y="108" font-weight="700" fill="#1d4ed8">原始 μₓ（寬度 σₓ）</text><text x="274" y="116" font-weight="700" fill="#0f766e">伸縮 ×a ＋ 平移 ＋b</text><text x="292" y="204" font-weight="700" fill="#be123c">新 μᵧ ＝ a·μₓ ＋ b（寬度 |a|·σₓ）</text><text x="240" y="222" font-size="11" fill="#475569">口訣：「平均數全吃 (a, b)，標準差只吃 |a| 不理平移 b！」</text></g></svg>'
                },
                {
                  heading: "廣義角三角比與單位圓 ASTC 正負",
                  content:
                    "在坐標平面上，廣義角 θ 終邊上任一點 P(x, y)（距原點 r ＝ √(x² ＋ y²) ＞ 0），定義 sinθ ＝ y/r、cosθ ＝ x/r、tanθ ＝ y/x。當 r ＝ 1（單位圓）時，終邊交點坐標即 (cosθ, sinθ)，各象限正值依序為一全(All)、二正弦(Sin)、三正切(Tan)、四餘弦(Cos)。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>sin</mi><mi>θ</mi><mo>=</mo><mfrac><mi>y</mi><mi>r</mi></mfrac><mspace width="0.6em"/><mo>,</mo><mspace width="0.6em"/><mi>cos</mi><mi>θ</mi><mo>=</mo><mfrac><mi>x</mi><mi>r</mi></mfrac><mspace width="0.6em"/><mo>,</mo><mspace width="0.6em"/><mi>tan</mi><mi>θ</mi><mo>=</mo><mfrac><mi>y</mi><mi>x</mi></mfrac><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><msup><mi>sin</mi><mn>2</mn></msup><mi>θ</mi><mo>+</mo><msup><mi>cos</mi><mn>2</mn></msup><mi>θ</mi><mo>=</mo><mn>1</mn></mrow></math>',
                  svgCaption: "單位圓廣義角定義：終邊點坐標即 (cosθ, sinθ)，四象限正值口訣 ASTC",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="廣義角單位圓與ASTC象限正負圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u6-f2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="124" x2="276" y2="124" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u6-f2-arr)"/><line x1="166" y1="216" x2="166" y2="26" stroke="#64748b" stroke-width="1.5" marker-end="url(#m1u6-f2-arr)"/><circle cx="166" cy="124" r="72" fill="#eff6ff" fill-opacity="0.55" stroke="#2563eb" stroke-width="2.2"/><line x1="166" y1="124" x2="122.8" y2="66.4" stroke="#e11d48" stroke-width="2.4"/><line x1="122.8" y1="66.4" x2="122.8" y2="124" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="3 2"/><path d="M186,124 A20,20 0 0,0 154,108" fill="none" stroke="#e11d48" stroke-width="1.8"/><circle cx="122.8" cy="66.4" r="4.5" fill="#e11d48"/><rect x="294" y="34" width="166" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="116" y="54" text-anchor="end" font-weight="700" fill="#be123c">P(cosθ, sinθ)</text><text x="184" y="104" font-weight="700" fill="#be123c">θ</text><text x="206" y="84" text-anchor="middle" font-weight="700" fill="#1d4ed8">I: All (+)</text><text x="108" y="106" text-anchor="middle" font-weight="700" fill="#0f766e">II: Sin (+)</text><text x="122" y="166" text-anchor="middle" font-weight="700" fill="#b45309">III: Tan (+)</text><text x="210" y="166" text-anchor="middle" font-weight="700" fill="#7c3aed">IV: Cos (+)</text><text x="377" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">廣義角必備性質</text><text x="306" y="86" font-weight="700" fill="#1d4ed8">1. 補角關係：</text><text x="306" y="104" fill="#334155">sin(180°−θ) ＝ sinθ</text><text x="306" y="122" fill="#334155">cos(180°−θ) ＝ −cosθ</text><text x="306" y="150" font-weight="700" fill="#0f766e">2. 鈍角判別：</text><text x="306" y="168" fill="#334155">90°＜θ＜180° 時</text><text x="306" y="186" fill="#be123c">cosθ ＜ 0, sinθ ＞ 0</text></g></svg>'
                }
              ],
              quickCheck:
                "看到廣義角終邊過 P(x, y)，先算正距離 r ＝ √(x² ＋ y²)（r 永遠 ＞ 0！），再套 y/r、x/r；鈍角的 cos 值必為負，sin 值必為正。"
            },
            standard: {
              focus: "理解相關係數 r 的線性意義、最小平方法迴歸直線與標準化數據斜率關係",
              keyPoints: [
                {
                  heading: "相關係數 r 與最小平方法迴歸直線",
                  content:
                    "皮爾森相關係數 r 衡量兩變數「線性」相關方向與強度，滿足 −1 ≤ r ≤ 1 且不受平移與正倍數伸縮影響（若單變數乘以負數則 r 變號）。最小平方法迴歸直線使所有垂直殘差平方和 Σ(yᵢ − ŷᵢ)² 最小，必通過數據重心 (μₓ, μᵧ)，斜率為 m ＝ r · (σᵧ / σₓ)。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>y</mi><mo>−</mo><msub><mi>μ</mi><mi>y</mi></msub><mo>=</mo><mi>r</mi><mo>⋅</mo><mfrac><msub><mi>σ</mi><mi>y</mi></msub><msub><mi>σ</mi><mi>x</mi></msub></mfrac><mo>(</mo><mi>x</mi><mo>−</mo><msub><mi>μ</mi><mi>x</mi></msub><mo>)</mo><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>r</mi><mo>=</mo><mfrac><mrow><mo>∑</mo><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>μ</mi><mi>x</mi></msub><mo>)</mo><mo>(</mo><msub><mi>y</mi><mi>i</mi></msub><mo>−</mo><msub><mi>μ</mi><mi>y</mi></msub><mo>)</mo></mrow><mrow><msqrt><mrow><mo>∑</mo><msup><mrow><mo>(</mo><msub><mi>x</mi><mi>i</mi></msub><mo>−</mo><msub><mi>μ</mi><mi>x</mi></msub><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt><msqrt><mrow><mo>∑</mo><msup><mrow><mo>(</mo><msub><mi>y</mi><mi>i</mi></msub><mo>−</mo><msub><mi>μ</mi><mi>y</mi></msub><mo>)</mo></mrow><mn>2</mn></msup></mrow></msqrt></mrow></mfrac></mrow></math>',
                  svgCaption: "散佈圖與最小平方法迴歸直線：必過重心 (μₓ, μᵧ)，最小化垂直殘差 eᵢ 平方和",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="最小平方法迴歸直線與散佈圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><defs><marker id="m1u6-f3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="42" y1="196" x2="276" y2="196" stroke="#64748b" stroke-width="1.6" marker-end="url(#m1u6-f3-arr)"/><line x1="56" y1="208" x2="56" y2="30" stroke="#64748b" stroke-width="1.6" marker-end="url(#m1u6-f3-arr)"/><line x1="74" y1="176" x2="258" y2="54" stroke="#2563eb" stroke-width="2.4"/><line x1="94" y1="146" x2="94" y2="162.7" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="138" y1="152" x2="138" y2="133.6" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="204" y1="74" x2="204" y2="89.8" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="240" y1="86" x2="240" y2="65.9" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3 2"/><circle cx="94" cy="146" r="4" fill="#334155"/><circle cx="138" cy="152" r="4" fill="#334155"/><circle cx="166" cy="115" r="5.5" fill="#0d9488"/><circle cx="204" cy="74" r="4" fill="#334155"/><circle cx="240" cy="86" r="4" fill="#334155"/><rect x="292" y="34" width="168" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="166" y="136" font-weight="700" fill="#0f766e">重心 (μₓ, μᵧ)</text><text x="210" y="72" font-weight="700" fill="#be123c">殘差 eᵢ</text><text x="150" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">最小平方法迴歸直線</text><text x="376" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">迴歸三大核心性質</text><text x="304" y="86" font-weight="700" fill="#0f766e">1. 必過重心 (μₓ, μᵧ)</text><text x="304" y="112" font-weight="700" fill="#1d4ed8">2. 斜率 m ＝ r(σᵧ/σₓ)</text><text x="304" y="130" font-size="10.5" fill="#475569">標準化後斜率恰好 ＝ r</text><text x="304" y="158" font-weight="700" fill="#be123c">3. 最小化 Σ(yᵢ − ŷᵢ)²</text><text x="304" y="176" font-size="10.5" fill="#475569">注意：是「鉛直」距離平方和</text><text x="304" y="194" font-size="10.5" fill="#475569">且全部殘差總和 Σeᵢ ＝ 0</text></g></svg>'
                }
              ],
              examTrend:
                "學測每年必考「標準差與相關係數在線性調整下的變化判讀」、「迴歸直線斜率與預測值計算」以及「正餘弦定理測量與圓內接四邊形」。"
            },
            advanced: {
              focus: "熟練正弦定理（外接圓 2R）與餘弦定理跨幾何綜合應用（含圓內接四邊形）",
              keyPoints: [
                {
                  heading: "正弦定理與餘弦定理（解三角形核心引擎）",
                  content:
                    "正弦定理串聯三邊、對角正弦值與外接圓直徑 2R：a/sinA ＝ b/sinB ＝ c/sinC ＝ 2R，適用「兩角一邊（AAS/ASA）」或求外接圓半徑。餘弦定理推廣畢氏定理：a² ＝ b² ＋ c² − 2bc·cosA，適用「兩邊夾角（SAS）」或「三邊求角（SSS）」，亦是解圓內接四邊形（對角互補 cosD ＝ −cosB）的利器。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mfrac><mi>a</mi><mrow><mi>sin</mi><mi>A</mi></mrow></mfrac><mo>=</mo><mfrac><mi>b</mi><mrow><mi>sin</mi><mi>B</mi></mrow></mfrac><mo>=</mo><mfrac><mi>c</mi><mrow><mi>sin</mi><mi>C</mi></mrow></mfrac><mo>=</mo><mn>2</mn><mi>R</mi><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>cos</mi><mi>A</mi><mo>=</mo><mfrac><mrow><msup><mi>b</mi><mn>2</mn></msup><mo>+</mo><msup><mi>c</mi><mn>2</mn></msup><mo>−</mo><msup><mi>a</mi><mn>2</mn></msup></mrow><mrow><mn>2</mn><mi>b</mi><mi>c</mi></mrow></mfrac></mrow></math>',
                  isExtended: false,
                  svgCaption: "三角形外接圓與正餘弦定理對照：角與對邊比值恆為外接圓直徑 2R",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="正弦定理外接圓與餘弦定理幾何圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="144" cy="122" r="74" fill="#eff6ff" fill-opacity="0.5" stroke="#2563eb" stroke-width="2"/><polygon points="144,48 80,159 208,159" fill="#ffffff" fill-opacity="0.7" stroke="#0f172a" stroke-width="2.2"/><line x1="144" y1="122" x2="144" y2="48" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/><circle cx="144" cy="122" r="4" fill="#e11d48"/><circle cx="144" cy="48" r="3.5" fill="#0f172a"/><circle cx="80" cy="159" r="3.5" fill="#0f172a"/><circle cx="208" cy="159" r="3.5" fill="#0f172a"/><rect x="256" y="34" width="204" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11.5"><text x="144" y="38" text-anchor="middle" font-weight="700" fill="#0f172a">A</text><text x="68" y="168" text-anchor="end" font-weight="700" fill="#0f172a">B</text><text x="220" y="168" font-weight="700" fill="#0f172a">C</text><text x="154" y="92" font-weight="700" fill="#be123c">R</text><text x="144" y="176" text-anchor="middle" font-weight="700" fill="#1d4ed8">a</text><text x="104" y="102" text-anchor="end" font-weight="700" fill="#0f766e">c</text><text x="184" y="102" font-weight="700" fill="#0f766e">b</text><text x="358" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">解三角形選用策略</text><text x="268" y="88" font-weight="700" fill="#1d4ed8">正弦定理 (a/sinA ＝ 2R)</text><text x="268" y="106" font-size="10.5" fill="#475569">條件：兩角一邊、邊角對稱、外接圓</text><text x="268" y="136" font-weight="700" fill="#0f766e">餘弦定理 (a²＝b²+c²−2bc cosA)</text><text x="268" y="154" font-size="10.5" fill="#475569">條件：兩邊夾角 (SAS)、三邊求角 (SSS)</text><text x="268" y="184" font-weight="700" fill="#be123c">面積：Δ ＝ ½ bc sinA ＝ abc/(4R)</text></g></svg>'
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "海龍公式與三角形內切圓半徑 r ＝ Δ / s",
                  content:
                    "已知三角形三邊長 a, b, c，設半周長 s ＝ (a ＋ b ＋ c)/2，將 Δ ＝ (1/2)ab·sinC 配合 sin²C ＝ 1 − cos²C 與餘弦定理化簡，即得純邊長面積公式（海龍公式）Δ ＝ √[s(s−a)(s−b)(s−c)]。再由內心分割三小三角形面積和 Δ ＝ (1/2)(a＋b＋c)r ＝ s·r，立得內切圓半徑 r ＝ Δ / s。",
                  formula:
                    '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Δ</mi><mo>=</mo><msqrt><mrow><mi>s</mi><mo>(</mo><mi>s</mi><mo>−</mo><mi>a</mi><mo>)</mo><mo>(</mo><mi>s</mi><mo>−</mo><mi>b</mi><mo>)</mo><mo>(</mo><mi>s</mi><mo>−</mo><mi>c</mi><mo>)</mo></mrow></msqrt><mspace width="0.8em"/><mo>;</mo><mspace width="0.8em"/><mi>r</mi><mo>=</mo><mfrac><mi>Δ</mi><mi>s</mi></mfrac><mspace width="0.5em"/><mo>(</mo><mi>s</mi><mo>=</mo><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mo>+</mo><mi>c</mi></mrow><mn>2</mn></mfrac><mo>)</mo></mrow></math>',
                  svgCaption: "三角形內切圓幾何分割：三個高皆為 r 的小三角形總面積 Δ = r·s",
                  svgDiagram:
                    '<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="海龍公式與內切圓半徑面積分割圖" font-family="system-ui, -apple-system, \'Noto Sans TC\', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><polygon points="136,42 52,188 228,188" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.2"/><circle cx="138" cy="142" r="46" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="2"/><line x1="138" y1="142" x2="136" y2="42" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 3"/><line x1="138" y1="142" x2="52" y2="188" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 3"/><line x1="138" y1="142" x2="228" y2="188" stroke="#64748b" stroke-width="1.3" stroke-dasharray="3 3"/><line x1="138" y1="142" x2="138" y2="188" stroke="#e11d48" stroke-width="2.2"/><rect x="138" y="180" width="8" height="8" fill="none" stroke="#e11d48" stroke-width="1.4"/><circle cx="138" cy="142" r="3.8" fill="#d97706"/><rect x="256" y="34" width="204" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11.5"><text x="136" y="32" text-anchor="middle" font-weight="700" fill="#1e3a8a">A</text><text x="42" y="196" text-anchor="end" font-weight="700" fill="#1e3a8a">B</text><text x="238" y="196" font-weight="700" fill="#1e3a8a">C</text><text x="148" y="168" font-weight="700" fill="#be123c">r</text><text x="140" y="206" text-anchor="middle" font-weight="700" fill="#0f172a">a ＝ 14</text><text x="80" y="114" text-anchor="end" font-weight="700" fill="#0f172a">c ＝ 15</text><text x="196" y="114" font-weight="700" fill="#0f172a">b ＝ 13</text><text x="358" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">經典 13-14-15 實例</text><text x="268" y="88" font-weight="700" fill="#1d4ed8">1. 半周長 s ＝ 42/2 ＝ 21</text><text x="268" y="116" font-weight="700" fill="#0f766e">2. 海龍面積 Δ ＝ √(21·8·7·6)</text><text x="282" y="136" font-weight="700" fill="#0f766e">＝ 84</text><text x="268" y="166" font-weight="700" fill="#be123c">3. 內切圓半徑 r ＝ Δ/s ＝ 4</text><text x="268" y="190" font-size="10.5" fill="#475569">外接圓 R ＝ abc/(4Δ) ＝ 65/8</text></g></svg>'
                }
              ]
            }
          },
          confusions: [
            {
              title: "數據線性變換 y ＝ ax ＋ b 對三大統計量影響對比",
              compareTable: {
                headers: ["統計量", "變換後公式", "最常見失分點"],
                rows: [
                  ["平均數 μ", "μᵧ ＝ a·μₓ ＋ b", "唯一同時受伸縮 a 與平移 b 影響"],
                  ["標準差 σ", "σᵧ ＝ |a|·σₓ", "誤加平移項 b，或 a ＜ 0 時忘記取絕對值造成負標準差"],
                  ["相關係數 r(U,V)", "U＝aX＋b, V＝cY＋d ⇒ (ac/|ac|)·r", "誤以為 r 也會乘以 a 或 c 的倍數（r 其實無單位且只看符號！）"]
                ]
              },
              trapAlert:
                "當 U ＝ −2X ＋ 5、V ＝ 3Y − 7 時，相關係數 r(U, V) 絕不是 −6·r(X, Y)，而是只有正負號反轉：−r(X, Y)！"
            },
            {
              title: "相關係數 r vs. 迴歸直線斜率 m 的本質差異",
              compareTable: {
                headers: ["比較維度", "相關係數 r", "迴歸直線斜率 m ＝ r(σᵧ/σₓ)"],
                rows: [
                  ["數值範圍", "必介於 −1 與 ＋1 之間", "任意實數（可大於 1 或小於 −1）"],
                  ["單位與對稱性", "無單位；r(X, Y) ＝ r(Y, X)", "有單位（Y 單位 / X 單位）；交換 X, Y 斜率改變"],
                  ["r ＝ 0 的意義", "僅代表「無直線相關」", "不可推論「兩變數完全無關」（可能呈拋物線關係！）"]
                ]
              },
              trapAlert:
                "學測觀念題高頻陷阱：散佈圖呈現完美拋物線對稱點時，r ＝ 0，但 X 與 Y 仍有強烈的非線性關係！"
            }
          ],
          questions: [
            {
              id: "m1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "某次數學段考全班原始成績平均數為 50 分、標準差為 8 分。老師決定將每人原始成績 x 依線性公式 y ＝ 1.2x ＋ 10 調整，則調整後的平均數與標準差分別為何？",
              options: [
                { label: "A", text: "平均數 70 分，標準差 19.6 分" },
                { label: "B", text: "平均數 70 分，標準差 9.6 分" },
                { label: "C", text: "平均數 60 分，標準差 9.6 分" },
                { label: "D", text: "平均數 70 分，標準差 8 分" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：調整後平均數同時受伸縮與平移影響：μᵧ ＝ 1.2 × 50 ＋ 10 ＝ 60 ＋ 10 ＝ 70 分。",
                  "步驟 2：調整後標準差僅受伸縮絕對值影響，不受平移 ＋10 影響：σᵧ ＝ |1.2| × 8 ＝ 9.6 分。"
                ],
                conceptBasis: "線性變換 y ＝ ax ＋ b 之統計性質：μᵧ ＝ aμₓ ＋ b，σᵧ ＝ |a|σₓ。",
                optionAnalysis: {
                  A: "錯誤原因：計算標準差時誤把平移常數 ＋10 也加上去（9.6 ＋ 10 ＝ 19.6）。",
                  B: "正確原因：μᵧ ＝ 70 分、σᵧ ＝ 9.6 分。",
                  C: "錯誤原因：計算平均數時漏加平移常數 10（僅算 1.2 × 50 ＝ 60）。",
                  D: "錯誤原因：誤以為線性調整皆不改變標準差，漏乘伸縮倍率 1.2。"
                }
              }
            },
            {
              id: "m1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "學測基礎",
              stem: "已知標準位置廣義角 θ 的終邊通過直角坐標平面上點 P(−3, 4)，求 sinθ ＋ cosθ 之值為何？",
              options: [
                { label: "A", text: "7/5" },
                { label: "B", text: "−1/5" },
                { label: "C", text: "−7/5" },
                { label: "D", text: "1/5" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：計算點 P(−3, 4) 到原點的距離 r ＝ √[(−3)² ＋ 4²] ＝ √25 ＝ 5。",
                  "步驟 2：由廣義角三角比定義：sinθ ＝ y/r ＝ 4/5，cosθ ＝ x/r ＝ −3/5。",
                  "步驟 3：相加得 sinθ ＋ cosθ ＝ 4/5 ＋ (−3/5) ＝ 1/5。"
                ],
                conceptBasis: "廣義角終邊點 P(x, y) 對應 sinθ ＝ y/r、cosθ ＝ x/r（r ＞ 0）；第二象限 sin ＞ 0、cos ＜ 0。",
                optionAnalysis: {
                  A: "錯誤原因：忽略點 P 在第二象限 x ＝ −3 為負，誤將 cosθ 當成 ＋3/5 算出 7/5。",
                  B: "錯誤原因：把 sinθ 與 cosθ 的 x、y 定義對調，錯算成 −3/5 ＋ 4/5 之相反數。",
                  C: "錯誤原因：誤將 r 取成 −5 或把 sinθ 也當成負數。",
                  D: "正確原因：4/5 − 3/5 ＝ 1/5。"
                }
              }
            },
            {
              id: "m1-2-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考核心",
              stem: "在 ΔABC 中，已知 b ＝ 5、c ＝ 8 且夾角 ∠A ＝ 60°，求對邊長 a 為何？",
              options: [
                { label: "A", text: "7" },
                { label: "B", text: "√129" },
                { label: "C", text: "√49/2" },
                { label: "D", text: "√89" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：已知兩邊及夾角（SAS），直接套用餘弦定理：a² ＝ b² ＋ c² − 2bc·cosA。",
                  "步驟 2：代入 b ＝ 5, c ＝ 8, cos60° ＝ 1/2：a² ＝ 5² ＋ 8² − 2(5)(8)(1/2) ＝ 25 ＋ 64 − 40 ＝ 49。",
                  "步驟 3：因邊長為正數，開平方得 a ＝ 7。"
                ],
                conceptBasis: "餘弦定理 a² ＝ b² ＋ c² − 2bc·cosA；熟記 cos60° ＝ 1/2。",
                optionAnalysis: {
                  A: "正確原因：a² ＝ 25 ＋ 64 − 40 ＝ 49 ⇒ a ＝ 7（經典 5-7-8 夾 60° 三角形）。",
                  B: "錯誤原因：餘弦定理公式把減號誤寫成加號，算出 √(89 ＋ 40) ＝ √129。",
                  C: "錯誤原因：開根號與分數運算混淆錯誤。",
                  D: "錯誤原因：直接套用直角三角形畢氏定理 √(5² ＋ 8²) ＝ √89，忘記 ∠A ＝ 60° 非直角。"
                }
              }
            },
            {
              id: "m1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測必考",
              stem: "已知某組二維數據 (x, y) 滿足平均數 μₓ ＝ 10、μᵧ ＝ 20，標準差 σₓ ＝ 4、σᵧ ＝ 6，相關係數 r ＝ 0.8。利用 y 對 x 的最小平方法迴歸直線，預測當 x ＝ 15 時的 ŷ 值為何？",
              options: [
                { label: "A", text: "24" },
                { label: "B", text: "28" },
                { label: "C", text: "26" },
                { label: "D", text: "22.67" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算迴歸直線斜率：m ＝ r · (σᵧ / σₓ) ＝ 0.8 × (6 / 4) ＝ 1.2。",
                  "步驟 2：因迴歸直線必過重心 (10, 20)，點斜式為 ŷ − 20 ＝ 1.2(x − 10)，即 ŷ ＝ 1.2x ＋ 8。",
                  "步驟 3：代入 x ＝ 15：ŷ ＝ 1.2(15 − 10) ＋ 20 ＝ 6 ＋ 20 ＝ 26。"
                ],
                conceptBasis: "最小平方法迴歸直線方程式為 ŷ − μᵧ ＝ r(σᵧ/σₓ)(x − μₓ)。",
                optionAnalysis: {
                  A: "錯誤原因：誤直接拿相關係數 r ＝ 0.8 當作斜率（忘記乘 σᵧ/σₓ），算出 20 ＋ 0.8(5) ＝ 24。",
                  B: "錯誤原因：斜率漏乘相關係數 r，直接用 σᵧ/σₓ ＝ 1.5 算出 20 ＋ 1.5(5) ＝ 27.5 並近似或算錯成 28。",
                  C: "正確原因：m ＝ 1.2，代入 x ＝ 15 得 20 ＋ 1.2 × 5 ＝ 26。",
                  D: "錯誤原因：把標準差比值顛倒算成 r(σₓ/σᵧ) ＝ 0.8 × (4/6) ＝ 8/15，得出 20 ＋ 8/3 ≈ 22.67。"
                }
              }
            },
            {
              id: "m1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考",
              stem: "在 ΔABC 中，已知 ∠A ＝ 45°、∠B ＝ 75°，且邊長 c ＝ 6√3，求 ΔABC 的外接圓半徑 R 為何？",
              options: [
                { label: "A", text: "6" },
                { label: "B", text: "12" },
                { label: "C", text: "3√3" },
                { label: "D", text: "6√2" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：由三角形內角和 180° 求得第三角：∠C ＝ 180° − 45° − 75° ＝ 60°。",
                  "步驟 2：套用正弦定理 c / sinC ＝ 2R：6√3 / sin60° ＝ 2R。",
                  "步驟 3：代入 sin60° ＝ √3/2：6√3 ÷ (√3/2) ＝ 12 ＝ 2R ⇒ R ＝ 6。"
                ],
                conceptBasis: "正弦定理 c / sinC ＝ 2R，注意右邊是外接圓「直徑 2R」而非半徑 R。",
                optionAnalysis: {
                  A: "正確原因：2R ＝ 12，故外接圓半徑 R ＝ 6。",
                  B: "錯誤原因：算出 c / sinC ＝ 12 後忘記除以 2，把直徑 2R 當成半徑 R。",
                  C: "錯誤原因：誤乘 sin60° 而非除以 sin60°，算成 6√3 × (√3/2) / 2 ＝ 4.5 或誤記 cos60° ＝ 1/2。",
                  D: "錯誤原因：錯把已知邊 c 搭配成 ∠A ＝ 45° 來算正弦定理（6√3 / sin45°）。"
                }
              }
            },
            {
              id: "m1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測觀念必考",
              stem: "已知兩組數據 X 與 Y 的相關係數為 r(X, Y) ＝ 0.65。若定義新數據 U ＝ −2X ＋ 5 與 V ＝ 3Y − 7，求新數據 U 與 V 的相關係數 r(U, V) 為何？",
              options: [
                { label: "A", text: "0.65" },
                { label: "B", text: "−0.65" },
                { label: "C", text: "−3.90" },
                { label: "D", text: "−0.325" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：檢視兩個線性變換的伸縮係數：U 的係數為 a ＝ −2 ＜ 0，V 的係數為 c ＝ 3 ＞ 0。",
                  "步驟 2：因相關係數由標準化分數相乘而得，平移常數（＋5, −7）與伸縮大小（2, 3）皆完全消去，僅剩係數乘積的正負號。",
                  "步驟 3：a · c ＝ (−2)(3) ＜ 0，故相關係數變號：r(U, V) ＝ −r(X, Y) ＝ −0.65。"
                ],
                conceptBasis: "線性變換 U ＝ aX ＋ b、V ＝ cY ＋ d 之相關係數滿足 r(U, V) ＝ (ac/|ac|) · r(X, Y)。",
                optionAnalysis: {
                  A: "錯誤原因：忘記 U 的係數 −2 為負數會使方向反轉，誤以為相關係數在任何線性變換下皆不變。",
                  B: "正確原因：一負一正使相關方向反轉，強度維持 0.65，故為 −0.65。",
                  C: "錯誤原因：誤將 r 直接乘以係數乘積 (−2)(3) ＝ −6，算出 −3.90，已明顯違反 |r| ≤ 1。",
                  D: "錯誤原因：誤將相關係數除以係數大小 2。"
                }
              }
            },
            {
              id: "m1-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測經典幾何",
              stem: "已知圓內接四邊形 ABCD 的四邊長依序為 AB ＝ 5、BC ＝ 8、CD ＝ 3、DA ＝ 5，求對角線 AC 的長度為何？",
              options: [
                { label: "A", text: "8" },
                { label: "B", text: "√58" },
                { label: "C", text: "√61" },
                { label: "D", text: "7" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：因 ABCD 為圓內接四邊形，對角互補 ∠B ＋ ∠D ＝ 180°，故 cosD ＝ −cosB。",
                  "步驟 2：對 ΔABC 與 ΔADC 分別使用餘弦定理表示 AC²：AC² ＝ 5² ＋ 8² − 2(5)(8)cosB ＝ 89 − 80cosB；且 AC² ＝ 3² ＋ 5² − 2(3)(5)(−cosB) ＝ 34 ＋ 30cosB。",
                  "步驟 3：兩式相等解 cosB：89 − 80cosB ＝ 34 ＋ 30cosB ⇒ 110cosB ＝ 55 ⇒ cosB ＝ 1/2（即 ∠B ＝ 60°, ∠D ＝ 120°）。",
                  "步驟 4：代回求對角線：AC² ＝ 89 − 80(1/2) ＝ 49 ⇒ AC ＝ 7。"
                ],
                conceptBasis: "圓內接四邊形對角互補（cosD ＝ −cosB），透過共用對角線聯立兩次餘弦定理可解所有角度與對角線。",
                optionAnalysis: {
                  A: "錯誤原因：計算 89 − 40 時誤算成 64 後開根號得 8。",
                  B: "錯誤原因：忘記圓內接四邊形對角互補要變號，或代入 cosB ＝ 1/2 算成 34 ＋ 24 ＝ 58。",
                  C: "錯誤原因：將 110cosB ＝ 55 錯解成 cosB ＝ 7/20，代入得 AC² ＝ 89 − 28 ＝ 61。",
                  D: "正確原因：cosB ＝ 1/2 ⇒ AC² ＝ 89 − 40 ＝ 49，且於 ΔADC 驗證 34 ＋ 30(1/2) ＝ 49，故 AC ＝ 7。"
                }
              }
            },
            {
              id: "m1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 海龍與內切圓",
              stem: "已知 ΔABC 的三邊長分別為 a ＝ 13、b ＝ 14、c ＝ 15，求此三角形的內切圓半徑 r 為何？",
              options: [
                { label: "A", text: "8" },
                { label: "B", text: "2" },
                { label: "C", text: "4" },
                { label: "D", text: "65/8" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算半周長 s ＝ (13 ＋ 14 ＋ 15)/2 ＝ 42/2 ＝ 21。",
                  "步驟 2：套用海龍公式求面積 Δ ＝ √[21(21−13)(21−14)(21−15)] ＝ √(21 × 8 × 7 × 6) ＝ √(3·7 · 8 · 7 · 2·3) ＝ √(3² · 7² · 4²) ＝ 84。",
                  "步驟 3：由面積與內切圓半徑公式 Δ ＝ r · s，得 r ＝ Δ / s ＝ 84 / 21 ＝ 4。"
                ],
                conceptBasis: "海龍公式求已知三邊三角形面積，再結合 Δ ＝ r · s 秒求內切圓半徑。",
                optionAnalysis: {
                  A: "錯誤原因：誤將公式寫成 Δ ＝ (1/2)r · s 而多乘 2，算出 84 × 2 / 21 ＝ 8。",
                  B: "錯誤原因：誤將周長 42（而非半周長 21）代入 r ＝ Δ / 42 ＝ 2。",
                  C: "正確原因：面積 84 除以半周長 21 得內切圓半徑 r ＝ 4。",
                  D: "錯誤原因：65/8 ＝ (13×14×15)/(4×84) 是「外接圓半徑 R」，非內切圓半徑 r。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
