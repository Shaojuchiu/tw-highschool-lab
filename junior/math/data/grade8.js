/* 國中數學八年級講義與題庫資料 — 108 課綱（會考精熟導向・八上＋八下） */
window.JH_MATH_DATA_G8 = {
  gradeId: "jh8",
  gradeLabel: "八年級數學",
  semesters: [
    {
      semesterId: "jh8-1",
      semesterLabel: "八上",
      bookTitle: "國中數學八上：乘法公式、平方根畢氏定理與一元二次方程式",
      units: [
        /* ==================== Unit 1: jh8-1-u1 (Ch1) ==================== */
        {
          id: "jh8-1-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-1",
          semesterLabel: "八上",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch1",
          title: "乘法公式與多項式運算",
          subtitle: "和差平方、平方差幾何拼圖、多項式四則與除法原理",
          examTags: ["和的平方", "差的平方", "平方差公式", "多項式四則", "長除法", "除法原理"],
          summary:
            "本單元透過幾何面積拼圖建立和平方、差平方與平方差三大乘法公式，並完整演練多項式的降冪排列、加減乘除與除法原理（被除式＝除式×商式＋餘式），同時銜接高中立方公式與餘式定理。",
          seniorBridge: {
            title: "高中銜接：多項式餘式定理、綜合除法與高次乘法公式",
            desc: "八上多項式除法原理與乘法公式是高中高一多項式函數、餘式定理、因式定理與插值多項式的直接基礎。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟記和平方、差平方與平方差公式，並掌握多項式的次數、係數與同類項合併。",
              quickCheck: "展開 (a − b)² 時，中間項為 −2ab 且尾項恆為 ＋b²；多項式未知數不可在分母或絕對值內。",
              keyPoints: [
                {
                  heading: "和平方與差平方公式的幾何面積意義",
                  content:
                    "將邊長為 (a ＋ b) 的大正方形切割成 4 塊：邊長 a 的正方形、邊長 b 的正方形，以及兩塊長 a 寬 b 的長方形，面積總和即為 a² ＋ 2ab ＋ b²。同理，(a − b)² 可由邊長 a 的大正方形扣去兩條寬 b 的長條，因角落 b² 被扣了兩次須補回一次，故得 a² − 2ab ＋ b²。善用這兩組公式可將 103² 拆成 (100 ＋ 3)² 或 98² 拆成 (100 − 2)² 快速心算。",
                  formula: "(a ＋ b)² ＝ a² ＋ 2ab ＋ b²　｜　(a − b)² ＝ a² − 2ab ＋ b²",
                  svgCaption: "和平方 (a＋b)² 幾何面積切割圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="和平方幾何面積切割圖">
  <defs>
    <marker id="jhm8-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">和平方公式 (a ＋ b)² ＝ a² ＋ 2ab ＋ b² 面積拼圖</text>
  <rect x="42" y="54" width="110" height="110" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <rect x="152" y="54" width="52" height="110" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <rect x="42" y="164" width="110" height="52" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <rect x="152" y="164" width="52" height="52" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="97" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">a</text>
  <text x="178" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">b</text>
  <text x="28" y="113" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">a</text>
  <text x="28" y="194" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">b</text>
  <g class="svg-anno">
    <text x="97" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="#1e3a8a">a²</text>
    <text x="178" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">ab</text>
    <text x="97" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">ab</text>
    <text x="178" y="195" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">b²</text>
  </g>
  <line x1="216" y1="135" x2="246" y2="135" stroke="#2563eb" stroke-width="2" marker-end="url(#jhm8-u1-m1)"/>
  <rect x="256" y="58" width="204" height="156" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="358" y="84" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">四塊面積加總驗證</text>
  <text x="270" y="112" font-size="11.5" fill="#1e40af">• 藍色大正方形 ＝ a²</text>
  <text x="270" y="136" font-size="11.5" fill="#b45309">• 兩塊橘色長方形 ＝ 2ab</text>
  <text x="270" y="160" font-size="11.5" fill="#15803d">• 綠色小正方形 ＝ b²</text>
  <text x="270" y="192" font-size="12" font-weight="700" fill="#dc2626">絕不可漏掉中間項 2ab！</text>
</svg>`
                },
                {
                  heading: "平方差公式與多項式基本判別",
                  content:
                    "平方差公式 (a ＋ b)(a − b) ＝ a² − b² 在幾何上代表：邊長 a 的正方形挖掉一角邊長 b 的小正方形後，將剩餘 L 形切開重拼，恰成為長 (a ＋ b)、寬 (a − b) 的長方形。另一方面，由數字與文字符號 x 經有限次加、減、乘運算構成的代數式稱為 x 的多項式；若 x 出現在分母（如 3/x）、根號內（如 √x）或絕對值內（如 |x|），皆非多項式。",
                  formula: "(a ＋ b)(a − b) ＝ a² − b²",
                  svgCaption: "平方差公式 L 形重拼為長方形示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平方差公式重拼示意圖">
  <defs>
    <marker id="jhm8-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">平方差公式 a² − b² ＝ (a ＋ b)(a − b) 剪拼圖</text>
  <rect x="34" y="56" width="130" height="130" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
  <rect x="120" y="142" width="44" height="44" fill="#f1f5f9" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
  <line x1="34" y1="142" x2="120" y2="142" stroke="#0f766e" stroke-width="1.4" stroke-dasharray="5 3"/>
  <text x="99" y="48" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">邊長 a</text>
  <text x="142" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">挖去 b²</text>
  <text x="77" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">區塊 I</text>
  <text x="77" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115e59">區塊 II</text>
  <line x1="178" y1="120" x2="218" y2="120" stroke="#0d9488" stroke-width="2" marker-end="url(#jhm8-u1-m2)"/>
  <text x="198" y="110" text-anchor="middle" font-size="10.5" fill="#0f766e">旋轉拼接</text>
  <rect x="230" y="78" width="130" height="86" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
  <rect x="360" y="78" width="86" height="86" fill="#99f6e4" stroke="#0d9488" stroke-width="1.6"/>
  <text x="295" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">區塊 I</text>
  <text x="403" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#115e59">區塊 II</text>
  <g class="svg-anno">
    <text x="338" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">新長 ＝ a ＋ b</text>
    <text x="338" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">新寬 ＝ a − b</text>
    <rect x="36" y="204" width="408" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">實戰速算：102 × 98 ＝ (100 ＋ 2)(100 − 2) ＝ 10000 − 4 ＝ 9996</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練多項式乘法分配律、直式長除法補零對齊，並靈活運用除法原理與反推未知多項式。",
              quickCheck: "長除法計算前務必先「降冪排列」並「缺項補 0」，餘式次數必嚴格小於除式次數（或餘式為 0）。",
              keyPoints: [
                {
                  heading: "多項式乘法與係數對應展開",
                  content:
                    "計算 (ax ＋ b)(cx ＋ d) 時，依分配律展開為 acx² ＋ (ad ＋ bc)x ＋ bd，其幾何意義如同將長方形分成四塊小區域分別求積。會考常見「只問特定次項係數」的題型：例如求 (2x² − 3x ＋ 5)(4x² ＋ x − 2) 的 x² 項係數，不必全數展開，只需配對乘積會產生 x² 的組合：(2)(−2) ＋ (−3)(1) ＋ (5)(4) ＝ −4 − 3 ＋ 20 ＝ 13，既省時又降低計算錯誤率。",
                  formula: "(ax ＋ b)(cx ＋ d) ＝ acx² ＋ (ad ＋ bc)x ＋ bd",
                  svgCaption: "多項式乘法十字配對與指定係數篩選圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多項式乘法係數配對圖">
  <defs>
    <marker id="jhm8-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">多項式乘法：精準提取 x² 項係數配對法</text>
  <rect x="26" y="44" width="428" height="44" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="240" y="71" text-anchor="middle" font-size="13.5" font-weight="700" fill="#4c1d95">( 2x²  −  3x  ＋  5 ) × ( 4x²  ＋  1x  −  2 )</text>
  <rect x="32" y="106" width="128" height="72" rx="7" fill="#dbeafe" stroke="#2563eb"/>
  <text x="96" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">x² × 常數</text>
  <text x="96" y="156" text-anchor="middle" font-size="12" fill="#1e3a8a">2 × (−2) ＝ −4</text>
  <rect x="176" y="106" width="128" height="72" rx="7" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">x × x</text>
  <text x="240" y="156" text-anchor="middle" font-size="12" fill="#78350f">(−3) × 1 ＝ −3</text>
  <rect x="320" y="106" width="128" height="72" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="384" y="130" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">常數 × x²</text>
  <text x="384" y="156" text-anchor="middle" font-size="12" fill="#14532d">5 × 4 ＝ ＋20</text>
  <g class="svg-anno">
    <rect x="52" y="196" width="376" height="44" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/>
    <text x="240" y="223" text-anchor="middle" font-size="12.5" font-weight="700" fill="#5b21b6">x² 項係數總和 ＝ (−4) ＋ (−3) ＋ 20 ＝ 13</text>
  </g>
</svg>`
                },
                {
                  heading: "多項式除法原理與分離係數法",
                  content:
                    "設被除式為 A(x)、非零除式為 B(x)，經長除法可得唯一商式 Q(x) 與餘式 R(x)，滿足除法原理 A(x) ＝ B(x)·Q(x) ＋ R(x)，且 R(x) ＝ 0 或 deg R(x) ＜ deg B(x)。使用分離係數法可大幅加速直式除法，但缺項一定要補 0！此外，若將除式改為 k·B(x)（k ≠ 0），則新商式變為 Q(x)/k，而餘式 R(x) 維持不變，這是會考高頻陷阱題。",
                  formula: "A(x) ＝ B(x)·Q(x) ＋ R(x)，且 R(x) ＝ 0 或 deg R ＜ deg B",
                  svgCaption: "多項式除法原理與除式伸縮對商、餘之影響",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多項式除法原理流程圖">
  <defs>
    <marker id="jhm8-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">多項式除法原理與除式縮放規律</text>
  <rect x="26" y="44" width="428" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="240" y="73" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0369a1">被除式 A ＝ 除式 B × 商式 Q ＋ 餘式 R</text>
  <rect x="26" y="112" width="204" height="76" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="128" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">步驟檢核（防失分）</text>
  <text x="38" y="157" font-size="11" fill="#334155">1. 被除式、除式皆降冪排列</text>
  <text x="38" y="177" font-size="11" fill="#334155">2. 缺項補 0；deg R ＜ deg B</text>
  <rect x="250" y="112" width="204" height="76" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <text x="352" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">除式變 2B 時的變化</text>
  <text x="262" y="157" font-size="11" fill="#7f1d1d">A ＝ (2B)·(Q/2) ＋ R</text>
  <text x="262" y="177" font-size="11" font-weight="700" fill="#b91c1c">商式減半 (Q/2)，餘式不變 (R)</text>
  <g class="svg-anno">
    <rect x="26" y="204" width="428" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">反推除式：B ＝ (A − R) ÷ Q（務必先扣掉餘式再除）</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中立方和差公式、完全立方公式，並先修一次除式的餘式定理與因式定理。",
              quickCheck: "[超綱延伸] 多項式 f(x) 除以 (x − a) 的餘式即為 f(a)；若 f(a) ＝ 0，則 (x − a) 為 f(x) 的因式。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 立方和、立方差與三項和平方公式",
                  content:
                    "在拔尖競賽與高中先修中，常將二項平方公式推廣至三項和平方與三次方公式：(a ＋ b ＋ c)² ＝ a² ＋ b² ＋ c² ＋ 2(ab ＋ bc ＋ ca)；立方和 a³ ＋ b³ ＝ (a ＋ b)(a² − ab ＋ b²)；立方差 a³ − b³ ＝ (a − b)(a² ＋ ab ＋ b²)。記憶口訣為「前括號同號、後括號中間異號且無係數 2」。搭配已知 x ＋ 1/x ＝ k，可迅速求得 x² ＋ 1/x² ＝ k² − 2 與 x³ ＋ 1/x³ ＝ k³ − 3k。",
                  formula: "a³ ± b³ ＝ (a ± b)(a² ∓ ab ＋ b²)　｜　(a ＋ b)³ ＝ a³ ＋ 3a²b ＋ 3ab² ＋ b³",
                  svgCaption: "[超綱延伸] 乘法公式從二次到三次的進階族譜",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="進階三次乘法公式族譜圖">
  <defs>
    <marker id="jhm8-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 高中先修：立方公式與倒數和代換</text>
  <rect x="24" y="44" width="208" height="86" rx="8" fill="#eef2ff" stroke="#4f46e5"/>
  <text x="128" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">立方和／立方差公式</text>
  <text x="36" y="92" font-size="11.5" fill="#1e1b4b">a³ ＋ b³ ＝ (a＋b)(a²−ab＋b²)</text>
  <text x="36" y="116" font-size="11.5" fill="#1e1b4b">a³ − b³ ＝ (a−b)(a²＋ab＋b²)</text>
  <rect x="248" y="44" width="208" height="86" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="352" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">完全立方公式</text>
  <text x="260" y="92" font-size="11.5" fill="#064e3b">(a＋b)³ ＝ a³＋3a²b＋3ab²＋b³</text>
  <text x="260" y="116" font-size="11.5" fill="#064e3b">(a−b)³ ＝ a³−3a²b＋3ab²−b³</text>
  <line x1="240" y1="134" x2="240" y2="156" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#jhm8-u1-m5)"/>
  <g class="svg-anno">
    <rect x="30" y="162" width="420" height="78" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
    <text x="240" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">資優高頻代換：已知 x ＋ 1/x ＝ k</text>
    <text x="240" y="208" text-anchor="middle" font-size="11.5" fill="#78350f">x² ＋ 1/x² ＝ k² − 2　｜　x³ ＋ 1/x³ ＝ k³ − 3k</text>
    <text x="240" y="229" text-anchor="middle" font-size="11" fill="#b45309">例：k ＝ 3 ⇒ x² ＋ 1/x² ＝ 7，x³ ＋ 1/x³ ＝ 27 − 9 ＝ 18</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 餘式定理與因式定理先修",
                  content:
                    "由多項式除法原理 f(x) ＝ (x − a)·Q(x) ＋ r（因除式為一次式，餘式必為常數 r），將 x ＝ a 代入兩邊，除式 (a − a) ＝ 0 直接消去商式，立刻得到 r ＝ f(a)，這就是高中核心「餘式定理」。推廣至除以 (ax − b) 時，令 ax − b ＝ 0 得 x ＝ b/a，故餘式為 f(b/a)。若餘式 f(a) ＝ 0，代表整除，即 (x − a) 為 f(x) 的因式（因式定理），可秒殺高次多項式求餘數問題。",
                  formula: "f(x) 除以 (ax − b) 的餘式 ＝ f(b/a)",
                  svgCaption: "[超綱延伸] 餘式定理代入消去商式推導圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="餘式定理推導圖">
  <defs>
    <marker id="jhm8-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#be123c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 餘式定理：一秒求一次除式的餘數</text>
  <rect x="34" y="46" width="412" height="44" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="240" y="73" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">f(x) ＝ (x − a) · Q(x) ＋ r</text>
  <line x1="240" y1="90" x2="240" y2="116" stroke="#be123c" stroke-width="2" marker-end="url(#jhm8-u1-m6)"/>
  <text x="322" y="108" font-size="11" font-weight="700" fill="#be123c">令 x ＝ a 代入</text>
  <rect x="34" y="120" width="412" height="48" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="240" y="149" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">f(a) ＝ 0 · Q(a) ＋ r　⇒　餘數 r ＝ f(a)</text>
  <g class="svg-anno">
    <rect x="34" y="186" width="412" height="54" rx="8" fill="#ecfdf5" stroke="#10b981"/>
    <text x="240" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">實戰：求 (2x³ − 5x ＋ 7) ÷ (x − 2) 的餘數</text>
    <text x="240" y="229" text-anchor="middle" font-size="11.5" fill="#047857">直接代入 x ＝ 2：r ＝ 2(8) − 5(2) ＋ 7 ＝ 16 − 10 ＋ 7 ＝ 13</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "乘法公式符號與缺項陷阱",
              subtitle: "和差平方展開最常出現的漏項與負號錯置",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["(a − b)² 展開", "誤寫成 a² − b²，直接漏掉中間交叉項", "(a − b)² ＝ a² − 2ab ＋ b²，尾項為 ＋b² 非 −b²"],
                ["−(x − 3)² 去括號", "先將負號乘進去變成 (−x ＋ 3)² 導致符號全錯", "先算次方再變號：−(x² − 6x ＋ 9) ＝ −x² ＋ 6x − 9"],
                ["(−a − b)² 化簡", "誤以為全是負號，展開成 −a² − 2ab − b²", "提出 (−1)² ＝ 1，故 (−a − b)² ＝ (a ＋ b)² ＝ a² ＋ 2ab ＋ b²"]
              ],
              tip: "記住運算優先順序：先乘方（展開括號平方），再處理括號外的負號與倍數！"
            },
            {
              title: "多項式判別與除法缺項易錯",
              subtitle: "判別多項式定義與長除法常犯失誤",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["多項式定義", "誤把 1/x ＋ 2 或 |x| − 5 當成一次多項式", "未知數不可在分母、根號或絕對值內；但 (1/2)x ＋ √3 是多項式"],
                ["長除法缺項", "計算 (x³ − 8) ÷ (x − 2) 直接寫係數 1, −8 未補零", "必須寫成 x³ ＋ 0x² ＋ 0x − 8，分離係數為 1, 0, 0, −8"],
                ["除式變倍數", "誤以為除式變 2 倍時，商式與餘式都減半", "A ＝ (2B)(Q/2) ＋ R，只有商式變 Q/2，餘式 R 保持不變"]
              ],
              tip: "檢查多項式長除法是否正確，最穩的方式是把「除式 × 商式 ＋ 餘式」乘回去驗算是否等於被除式。"
            }
          ],
          questions: [
            {
              id: "jh8-1-u1-q1",
              unitId: "jh8-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "乘法公式速算",
              stem: "利用乘法公式計算 203² − 197² 的值為何？",
              options: [
                { label: "A", text: "1200" },
                { label: "B", text: "2400" },
                { label: "C", text: "3600" },
                { label: "D", text: "4800" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "套用平方差公式 a² − b² ＝ (a ＋ b)(a − b)，令 a ＝ 203、b ＝ 197。",
                  "203² − 197² ＝ (203 ＋ 197)(203 − 197) ＝ 400 × 6 ＝ 2400。"
                ],
                conceptBasis: "平方差公式可將兩大數平方相減轉化為「和 × 差」快速計算。",
                formula: "a² − b² ＝ (a ＋ b)(a − b)",
                optionAnalysis: {
                  A: "錯誤：誤將 203 − 197 算成 3，得 400 × 3 ＝ 1200。",
                  B: "正確：(203 ＋ 197)(203 − 197) ＝ 400 × 6 ＝ 2400。",
                  C: "錯誤：誤算成 400 × 9 ＝ 3600。",
                  D: "錯誤：多乘以 2，得到 4800。"
                }
              }
            },
            {
              id: "jh8-1-u1-q2",
              unitId: "jh8-1-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "多項式加減運算",
              stem: "化簡多項式 (3x² − 5x ＋ 4) − (x² − 2x ＋ 7) 的結果為何？",
              options: [
                { label: "A", text: "2x² − 3x − 3" },
                { label: "B", text: "2x² − 7x ＋ 11" },
                { label: "C", text: "2x² − 3x ＋ 11" },
                { label: "D", text: "4x² − 7x − 3" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "去括號並將第二組括號內各項變號：3x² − 5x ＋ 4 − x² ＋ 2x − 7。",
                  "合併同類項：(3 − 1)x² ＋ (−5 ＋ 2)x ＋ (4 − 7) ＝ 2x² − 3x − 3。"
                ],
                conceptBasis: "多項式相減須注意括號前負號會使括號內每一項皆變號。",
                formula: "(a₁x² ＋ b₁x ＋ c₁) − (a₂x² ＋ b₂x ＋ c₂) ＝ (a₁ − a₂)x² ＋ (b₁ − b₂)x ＋ (c₁ − c₂)",
                optionAnalysis: {
                  A: "正確：各項同類項係數分別為 2、−3、−3。",
                  B: "錯誤：去括號時 −2x 與 ＋7 忘記變號，直接相加。",
                  C: "錯誤：常數項誤算為 4 ＋ 7 ＝ 11。",
                  D: "錯誤：二次項誤算為 3 ＋ 1 ＝ 4。"
                }
              }
            },
            {
              id: "jh8-1-u1-q3",
              unitId: "jh8-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "乘法公式變形求值",
              stem: "已知 a ＋ b ＝ 8、ab ＝ 12，則 (a − b)² 的值為何？",
              options: [
                { label: "A", text: "16" },
                { label: "B", text: "40" },
                { label: "C", text: "52" },
                { label: "D", text: "88" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "利用恆等式 (a − b)² ＝ (a ＋ b)² − 4ab。",
                  "代入 a ＋ b ＝ 8、ab ＝ 12，得 (a − b)² ＝ 8² − 4 × 12 ＝ 64 − 48 ＝ 16。"
                ],
                conceptBasis: "和平方與差平方之間相差 4ab：(a ＋ b)² − (a − b)² ＝ 4ab。",
                formula: "(a − b)² ＝ (a ＋ b)² − 4ab",
                optionAnalysis: {
                  A: "正確：64 − 48 ＝ 16。",
                  B: "錯誤：誤用 (a ＋ b)² − 2ab，算出的是 a² ＋ b² ＝ 64 − 24 ＝ 40。",
                  C: "錯誤：誤減 1 個 ab，算出 64 − 12 ＝ 52。",
                  D: "錯誤：將 −2ab 誤加為 ＋2ab，算出 64 ＋ 24 ＝ 88。"
                }
              }
            },
            {
              id: "jh8-1-u1-q4",
              unitId: "jh8-1-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "多項式除法原理",
              stem: "若多項式 A 除以 (2x − 1) 得商式為 (x ＋ 3)、餘式為 5，則多項式 A 除以 (x − 1/2) 的商式與餘式分別為何？",
              options: [
                { label: "A", text: "商式 2x ＋ 6，餘式 5" },
                { label: "B", text: "商式 2x ＋ 6，餘式 10" },
                { label: "C", text: "商式 (1/2)x ＋ 3/2，餘式 5" },
                { label: "D", text: "商式 (1/2)x ＋ 3/2，餘式 5/2" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "依除法原理寫出 A ＝ (2x − 1)(x ＋ 3) ＋ 5。",
                  "將 (2x − 1) 提出公因數 2 移給商式：A ＝ 2(x − 1/2)(x ＋ 3) ＋ 5 ＝ (x − 1/2)(2x ＋ 6) ＋ 5。",
                  "因此除式變為一半時，商式變為兩倍 (2x ＋ 6)，餘式仍為 5。"
                ],
                conceptBasis: "除法原理中，除式乘以 k 倍則商式除以 k，餘式不變。",
                formula: "A ＝ B·Q ＋ R ＝ (B/2)·(2Q) ＋ R",
                optionAnalysis: {
                  A: "正確：商式加倍為 2x ＋ 6，餘式維持 5。",
                  B: "錯誤：誤以為餘式也要跟著乘以 2。",
                  C: "錯誤：商式縮放方向相反，誤將商式也除以 2。",
                  D: "錯誤：將商式與餘式全部除以 2。"
                }
              }
            },
            {
              id: "jh8-1-u1-q5",
              unitId: "jh8-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "倒數立方和 [超綱延伸]",
              stem: "[超綱延伸] 已知實數 x 滿足 x ＋ 1/x ＝ 4，則 x³ ＋ 1/x³ 的值為何？",
              options: [
                { label: "A", text: "52" },
                { label: "B", text: "64" },
                { label: "C", text: "56" },
                { label: "D", text: "48" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "利用完全立方公式展開：(x ＋ 1/x)³ ＝ x³ ＋ 3x²(1/x) ＋ 3x(1/x²) ＋ 1/x³ ＝ (x³ ＋ 1/x³) ＋ 3(x ＋ 1/x)。",
                  "移項得 x³ ＋ 1/x³ ＝ (x ＋ 1/x)³ − 3(x ＋ 1/x)。",
                  "代入 x ＋ 1/x ＝ 4：4³ − 3 × 4 ＝ 64 − 12 ＝ 52。"
                ],
                conceptBasis: "[超綱延伸] 立方和恆等式：a³ ＋ b³ ＝ (a ＋ b)³ − 3ab(a ＋ b)，當 ab ＝ 1 時簡化為 k³ − 3k。",
                formula: "x³ ＋ 1/x³ ＝ (x ＋ 1/x)³ − 3(x ＋ 1/x)",
                optionAnalysis: {
                  A: "正確：64 − 12 ＝ 52。",
                  B: "錯誤：誤以為 (x ＋ 1/x)³ ＝ x³ ＋ 1/x³，直接算 4³ ＝ 64。",
                  C: "錯誤：誤減 2k（64 − 8 ＝ 56）。",
                  D: "錯誤：誤減 4k（64 − 16 ＝ 48）。"
                }
              }
            },
            {
              id: "jh8-1-u1-q6",
              unitId: "jh8-1-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "餘式定理先修 [超綱延伸]",
              stem: "[超綱延伸] 設多項式 f(x) ＝ x⁴ − 3x² ＋ kx − 5，若 f(x) 除以 (x − 2) 的餘式為 7，則常數 k 的值為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "4" },
                { label: "C", text: "6" },
                { label: "D", text: "−2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依餘式定理，f(x) 除以 (x − 2) 的餘式為 f(2)。",
                  "代入 x ＝ 2：f(2) ＝ 2⁴ − 3(2²) ＋ 2k − 5 ＝ 16 − 12 ＋ 2k − 5 ＝ 2k − 1。",
                  "令 2k − 1 ＝ 7，解得 2k ＝ 8，k ＝ 4。"
                ],
                conceptBasis: "[超綱延伸] 餘式定理：多項式 f(x) 除以 (x − a) 的餘數等於 f(a)。",
                formula: "f(2) ＝ 7",
                optionAnalysis: {
                  A: "錯誤：常數項正負算錯，解成 2k ＋ 3 ＝ 7 得 k ＝ 2。",
                  B: "正確：16 − 12 − 5 ＋ 2k ＝ 7 ⇒ 2k ＝ 8 ⇒ k ＝ 4。",
                  C: "錯誤：誤將 2⁴ 算成 8，得 8 − 12 − 5 ＋ 2k ＝ 7 ⇒ k ＝ 8（或餘數加減錯誤）。",
                  D: "錯誤：誤代入 x ＝ −2 導致符號相反。"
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
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch2",
          title: "平方根與畢氏定理",
          subtitle: "平方根與十分逼近、根式化簡與有理化、畢氏定理與平面兩點距離",
          examTags: ["平方根", "十分逼近法", "最簡根式", "分母有理化", "畢氏定理", "兩點距離公式"],
          summary:
            "本單元釐清「平方根（±√a）」與「算術平方根（√a）」的差異，學習十分逼近法估算無理數、根式四則與分母有理化，進而以畢氏定理串聯直角三角形邊長、平面兩點距離與立體表面最短路徑。",
          seniorBridge: {
            title: "高中銜接：實數系、雙重根號化簡與餘弦定理",
            desc: "八上根式有理化與畢氏定理是高中實數運算、雙重根號化簡、空間兩點距離及餘弦定理（廣義畢氏定理）的核心起點。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "區分 a 的平方根與 √a，掌握十分逼近法估算與畢氏定理基本邊長計算。",
              quickCheck: "正數 a 有兩個互為相反數的平方根 ±√a；符號 √a 專指非負的算術平方根，恆大於等於 0。",
              keyPoints: [
                {
                  heading: "平方根定義與十分逼近法",
                  content:
                    "若 x² ＝ a（a ≥ 0），則稱 x 為 a 的平方根：正數有 ±√a 兩根，0 的平方根為 0，負數在實數中無平方根。估計非完全平方數的根號值（如 √20）可用十分逼近法：先夾出整數範圍 4² ＝ 16 ＜ 20 ＜ 25 ＝ 5²，再逐次測試一位小數 4.4² ＝ 19.36 ＜ 20 ＜ 20.25 ＝ 4.5²，即可確定 √20 介於 4.4 與 4.5 之間。",
                  formula: "x² ＝ a (a ＞ 0) ⇔ x ＝ ±√a　｜　√(a²) ＝ |a|",
                  svgCaption: "十分逼近法在數線上夾逼 √20 示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="十分逼近法數線夾逼圖">
  <defs>
    <marker id="jhm8-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">十分逼近法估算 √20 的範圍</text>
  <line x1="36" y1="86" x2="444" y2="86" stroke="#334155" stroke-width="2" marker-end="url(#jhm8-u2-m1)"/>
  <line x1="80" y1="78" x2="80" y2="94" stroke="#334155" stroke-width="2"/>
  <text x="80" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">4 (4²＝16)</text>
  <line x1="400" y1="78" x2="400" y2="94" stroke="#334155" stroke-width="2"/>
  <text x="400" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">5 (5²＝25)</text>
  <rect x="208" y="80" width="32" height="12" rx="3" fill="#fde047" stroke="#ca8a04"/>
  <circle cx="231" cy="86" r="4.5" fill="#dc2626"/>
  <text x="231" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">√20 ≈ 4.47</text>
  <text x="195" y="132" text-anchor="middle" font-size="10.5" fill="#475569">4.4</text>
  <text x="262" y="132" text-anchor="middle" font-size="10.5" fill="#475569">4.5</text>
  <g class="svg-anno">
    <rect x="28" y="152" width="424" height="88" rx="8" fill="#ffffff" stroke="#94a3b8"/>
    <text x="42" y="176" font-size="11.5" font-weight="700" fill="#0f172a">兩階段夾逼驗證：</text>
    <text x="42" y="198" font-size="11" fill="#1e3a8a">• 整數層：4² ＝ 16 ＜ 20 ＜ 25 ＝ 5²　⇒　4 ＜ √20 ＜ 5</text>
    <text x="42" y="220" font-size="11" fill="#065f46">• 十分位：4.4² ＝ 19.36 ＜ 20 ＜ 20.25 ＝ 4.5²　⇒　4.4 ＜ √20 ＜ 4.5</text>
  </g>
</svg>`
                },
                {
                  heading: "畢氏定理（勾股定理）與常見畢氏數",
                  content:
                    "在任意直角三角形中，兩股長的平方和恆等於斜邊長的平方：a² ＋ b² ＝ c²（其中 c 為直角所對之最長邊「斜邊」）。記熟常見整數畢氏數組可大幅加速會考解題：(3, 4, 5)、(5, 12, 13)、(7, 24, 25)、(8, 15, 17) 與 (9, 40, 41)，以及它們的任意正倍數（如 6, 8, 10 或 15, 20, 25）。此外，直角三角形斜邊上的高 h ＝ ab/c（面積等價法）。",
                  formula: "a² ＋ b² ＝ c²　｜　斜邊上的高 h ＝ ab / c",
                  svgCaption: "畢氏定理三正方形面積等式與斜邊高圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="畢氏定理與斜邊高圖解">
  <defs>
    <marker id="jhm8-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">畢氏定理 a² ＋ b² ＝ c² 與斜邊高公式</text>
  <polygon points="74,186 194,186 74,96" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <rect x="74" y="172" width="14" height="14" fill="none" stroke="#2563eb" stroke-width="1.5"/>
  <line x1="74" y1="186" x2="117.2" y2="128.4" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="58" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">a</text>
  <text x="134" y="206" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">b</text>
  <text x="148" y="132" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">c</text>
  <text x="104" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">h</text>
  <rect x="234" y="54" width="222" height="168" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="345" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">會考必背畢氏數與面積等式</text>
  <text x="248" y="104" font-size="11.5" fill="#1e3a8a">• (3, 4, 5)　(5, 12, 13)</text>
  <text x="248" y="126" font-size="11.5" fill="#1e3a8a">• (7, 24, 25)　(8, 15, 17)</text>
  <text x="248" y="150" font-size="11.5" fill="#065f46">• 面積 ＝ (1/2)ab ＝ (1/2)ch</text>
  <g class="svg-anno">
    <rect x="246" y="166" width="198" height="42" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="345" y="191" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">斜邊上的高 h ＝ ab / c</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練最簡根式化簡、同類方根加減、分母有理化，以及座標兩點距離與立體展開最短路徑。",
              quickCheck: "有理化 1/(√a − √b) 須上下同乘共軛根式 (√a ＋ √b)，利用平方差消去分母根號。",
              keyPoints: [
                {
                  heading: "根式化簡與共軛分母有理化",
                  content:
                    "最簡根式須同時滿足三條件：(1) 根號內不含可開出的平方因數（如 √72 ＝ 6√2）；(2) 根號內不含分數；(3) 分母不含根號。進行根式加減前須先化為最簡根式，再合併「同類方根」（如 √12 ＋ √27 ＝ 2√3 ＋ 3√3 ＝ 5√3）。若分母為二項根式 (√a ± √b)，則分子分母同乘其共軛式 (√a ∓ √b)，透過平方差使分母化為整數 (a − b)。",
                  formula: "1 / (√a − √b) ＝ (√a ＋ √b) / (a − b)",
                  svgCaption: "根式化簡與共軛有理化操作流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="根式化簡與分母有理化流程圖">
  <defs>
    <marker id="jhm8-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">根式運算核心：化簡 → 同類合併 → 分母有理化</text>
  <rect x="24" y="48" width="132" height="74" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="90" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">1. 提平方因數</text>
  <text x="90" y="96" text-anchor="middle" font-size="11.5" fill="#1e3a8a">√72 ＝ √(36×2)</text>
  <text x="90" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">＝ 6√2</text>
  <line x1="156" y1="85" x2="174" y2="85" stroke="#0d9488" stroke-width="1.8" marker-end="url(#jhm8-u2-m3)"/>
  <rect x="176" y="48" width="128" height="74" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">2. 同類方根加減</text>
  <text x="240" y="96" text-anchor="middle" font-size="11.5" fill="#78350f">2√3 ＋ 3√3</text>
  <text x="240" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">＝ 5√3</text>
  <line x1="304" y1="85" x2="322" y2="85" stroke="#0d9488" stroke-width="1.8" marker-end="url(#jhm8-u2-m3)"/>
  <rect x="324" y="48" width="132" height="74" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="390" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">3. 共軛有理化</text>
  <text x="390" y="96" text-anchor="middle" font-size="11.5" fill="#14532d">2 / (√5 − √3)</text>
  <text x="390" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">＝ √5 ＋ √3</text>
  <g class="svg-anno">
    <rect x="28" y="144" width="424" height="92" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
    <text x="240" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">有理化關鍵推導：分母套用平方差</text>
    <text x="240" y="194" text-anchor="middle" font-size="12" fill="#1e293b">2 / (√5 − √3) ＝ [ 2(√5 ＋ √3) ] / [ (√5)² − (√3)² ]</text>
    <text x="240" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">＝ 2(√5 ＋ √3) / (5 − 3) ＝ √5 ＋ √3</text>
  </g>
</svg>`
                },
                {
                  heading: "平面兩點距離公式與立體展開最短路徑",
                  content:
                    "在直角座標平面上，兩點 A(x₁, y₁) 與 B(x₂, y₂) 可構造出水平股長 |x₂ − x₁|、鉛直股長 |y₂ − y₁| 的直角三角形，依畢氏定理得距離 AB ＝ √((x₂ − x₁)² ＋ (y₂ − y₁)²)。延伸至長方體表面（長 a、寬 b、高 c）從一頂點爬到對頂點的最短路徑，須將立體圖形「展開成平面」，使最大邊與另外兩邊之和組成兩股，最短距離為 √((a ＋ b)² ＋ c²)（其中 c 為最長邊，使展開平方和最小）。",
                  formula: "AB ＝ √((x₂ − x₁)² ＋ (y₂ − y₁)²)　｜　長方體表面最短＝√((較短兩邊和)² ＋ 最長邊²)",
                  svgCaption: "座標兩點距離構造與長方體表面展開最短路徑圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平面兩點距離與長方體展開最短路徑">
  <defs>
    <marker id="jhm8-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">畢氏定理應用：座標兩點距離與立體表面展開</text>
  <line x1="36" y1="204" x2="220" y2="204" stroke="#475569" stroke-width="1.6" marker-end="url(#jhm8-u2-m4)"/>
  <line x1="56" y1="220" x2="56" y2="50" stroke="#475569" stroke-width="1.6" marker-end="url(#jhm8-u2-m4)"/>
  <line x1="84" y1="176" x2="188" y2="176" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>
  <line x1="188" y1="176" x2="188" y2="86" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/>
  <line x1="84" y1="176" x2="188" y2="86" stroke="#dc2626" stroke-width="2.2"/>
  <circle cx="84" cy="176" r="3.8" fill="#1d4ed8"/>
  <circle cx="188" cy="86" r="3.8" fill="#1d4ed8"/>
  <text x="84" y="194" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">A(x₁, y₁)</text>
  <text x="188" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">B(x₂, y₂)</text>
  <text x="136" y="168" text-anchor="middle" font-size="10.5" fill="#2563eb">|x₂−x₁|</text>
  <text x="210" y="136" text-anchor="middle" font-size="10.5" fill="#2563eb">|y₂−y₁|</text>
  <rect x="256" y="64" width="194" height="106" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <line x1="352" y1="64" x2="352" y2="170" stroke="#059669" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="256" y1="170" x2="450" y2="64" stroke="#dc2626" stroke-width="2.2"/>
  <text x="304" y="188" text-anchor="middle" font-size="11" fill="#065f46">a</text>
  <text x="401" y="188" text-anchor="middle" font-size="11" fill="#065f46">b</text>
  <text x="462" y="120" text-anchor="middle" font-size="11" fill="#065f46">c</text>
  <g class="svg-anno">
    <rect x="252" y="200" width="206" height="40" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="355" y="224" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">展開策略：最短兩邊相加配最長邊</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 銜接高中雙重根號化簡，並由畢氏定理逆定理推廣至銳角、直角、鈍角三角形判別。",
              quickCheck: "[超綱延伸] √((a ＋ b) ± 2√(ab)) ＝ √a ± √b（a ＞ b ＞ 0）；若最大邊 c 滿足 a² ＋ b² ＜ c² 則為鈍角三角形。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 雙重根號化簡技巧",
                  content:
                    "高中數與式必考「雙重根號」：觀察 (√a ± √b)² ＝ (a ＋ b) ± 2√(ab)（設 a ＞ b ＞ 0），反過來當遇到 √(M ± 2√N) 時，只需尋找兩正數 a、b 滿足「相加為 M、相乘為 N」，即可直接去外層根號得到 √a ± √b。若內層根號前係數不是 2，須先提出或塞進根號內湊出 2（例如 √(4 ＋ √15) ＝ √((8 ＋ 2√15)/2) ＝ (√5 ＋ √3)/√2 ＝ (√10 ＋ √6)/2）。",
                  formula: "√((a ＋ b) ± 2√(ab)) ＝ √a ± √b　(a ＞ b ＞ 0)",
                  svgCaption: "[超綱延伸] 雙重根號拆解與係數湊 2 步驟圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雙重根號化簡步驟圖">
  <defs>
    <marker id="jhm8-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 雙重根號化簡：找和與積</text>
  <rect x="34" y="46" width="412" height="52" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="77" text-anchor="middle" font-size="14" font-weight="700" fill="#4c1d95">√( 8 − 2√15 )　→　找 a ＋ b ＝ 8 且 a × b ＝ 15</text>
  <line x1="240" y1="98" x2="240" y2="124" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhm8-u2-m5)"/>
  <rect x="34" y="128" width="412" height="44" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="240" y="155" text-anchor="middle" font-size="13" font-weight="700" fill="#065f46">a ＝ 5，b ＝ 3（大數在前確保值為正） ⇒ √5 − √3</text>
  <g class="svg-anno">
    <rect x="34" y="188" width="412" height="52" rx="8" fill="#fffbeb" stroke="#d97706"/>
    <text x="240" y="210" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">關鍵檢核：減號時務必「大數減小數」（√a − √b ＞ 0）</text>
    <text x="240" y="230" text-anchor="middle" font-size="11" fill="#78350f">若根號前無 2：先上下同乘 √2 湊出 2√N 再化簡</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 畢氏定理逆定理與三角形銳鈍角判別",
                  content:
                    "設三角形三邊長為 a ≤ b ≤ c（且滿足三角不等式 a ＋ b ＞ c）。比較兩短邊平方和 a² ＋ b² 與最長邊平方 c² 的大小，即可判別最大角 ∠C 的類型：(1) a² ＋ b² ＞ c² ⇔ ∠C ＜ 90°（銳角三角形）；(2) a² ＋ b² ＝ c² ⇔ ∠C ＝ 90°（直角三角形，畢氏定理逆定理）；(3) a² ＋ b² ＜ c² ⇔ ∠C ＞ 90°（鈍角三角形）。這正是高中餘弦定理 c² ＝ a² ＋ b² − 2ab cos C 中 cos C 正負號的直接體現。",
                  formula: "a² ＋ b² ＞ c²（銳角）｜ a² ＋ b² ＝ c²（直角）｜ a² ＋ b² ＜ c²（鈍角）",
                  svgCaption: "[超綱延伸] 三邊平方關係判別銳角、直角與鈍角三角形",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三邊平方判別三角形類型">
  <defs>
    <marker id="jhm8-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 以最大邊 c 判別三角形銳、直、鈍角</text>
  <rect x="20" y="44" width="138" height="136" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <polygon points="48,144 134,144 98,74" fill="#bbf7d0" stroke="#15803d" stroke-width="1.8"/>
  <text x="89" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">銳角三角形</text>
  <text x="89" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">a² ＋ b² ＞ c²</text>
  <rect x="171" y="44" width="138" height="136" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <polygon points="196,144 282,144 196,76" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>
  <text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">直角三角形</text>
  <text x="240" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">a² ＋ b² ＝ c²</text>
  <rect x="322" y="44" width="138" height="136" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <polygon points="340,144 442,144 366,86" fill="#fecaca" stroke="#b91c1c" stroke-width="1.8"/>
  <text x="391" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">鈍角三角形</text>
  <text x="391" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">a² ＋ b² ＜ c²</text>
  <g class="svg-anno">
    <rect x="24" y="196" width="432" height="44" rx="8" fill="#ffffff" stroke="#64748b"/>
    <text x="240" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">前提：必先確認 c 為最長邊，且滿足 a ＋ b ＞ c 才能圍成三角形！</text>
    <text x="240" y="234" text-anchor="middle" font-size="10.5" fill="#475569">高中銜接：c² ＝ a² ＋ b² − 2ab cos C</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "平方根與 √ 符號意義混淆",
              subtitle: "正負號遺漏與根號內平方化簡陷阱",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["√16 與 16 的平方根", "誤寫 √16 ＝ ±4", "√16 專指正平方根 ＝ 4；「16 的平方根」才是 ±4"],
                ["√((−5)²) 化簡", "直接根號與平方消掉寫成 −5", "√(a²) ＝ |a|，故 √((−5)²) ＝ |−5| ＝ 5"],
                ["√(a² ＋ b²) 拆開", "誤把 √(3² ＋ 4²) 拆成 3 ＋ 4 ＝ 7", "根號內加減不可拆開，須先算 9 ＋ 16 ＝ 25，再得 √25 ＝ 5"]
              ],
              tip: "看到 √ 符號，結果永遠 ≥ 0；文字寫「平方根」且對象為正數時，才會有正負兩個答案。"
            },
            {
              title: "畢氏定理未確認斜邊位置",
              subtitle: "題目給兩邊長未說明誰是斜邊時的漏解陷阱",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["已知兩邊 6 與 8", "直接認定第三邊只有 10", "若 8 為斜邊則第三邊為 √(8² − 6²) ＝ √28 ＝ 2√7，故有 10 與 2√7 兩解"],
                ["根式加減法", "誤把 √2 ＋ √3 寫成 √5", "不同類方根不可合併；乘法才可合併：√2 × √3 ＝ √6"],
                ["長方體表面展開", "隨意選兩面展開求斜邊", "須讓「較短兩邊相加」當一股、最長邊當另一股，展開路徑才會最短"]
              ],
              tip: "題目若只說「直角三角形兩邊長為 a、b」而未指明兩股，務必分「b 為股」與「b 為斜邊」兩種情況討論！"
            }
          ],
          questions: [
            {
              id: "jh8-1-u2-q1",
              unitId: "jh8-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "平方根定義辨析",
              stem: "下列關於平方根的敘述，何者正確？",
              options: [
                { label: "A", text: "√25 ＝ ±5" },
                { label: "B", text: "√((−7)²) ＝ −7" },
                { label: "C", text: "√81 的平方根為 ±3" },
                { label: "D", text: "−9 的平方根為 −3" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "先化簡 √81 ＝ 9。",
                  "題目問「√81 的平方根」即問「9 的平方根」，為 ±√9 ＝ ±3。"
                ],
                conceptBasis: "先算出 √81 的數值為 9，再求 9 的平方根 ±3。",
                formula: "√81 ＝ 9，9 的平方根 ＝ ±3",
                optionAnalysis: {
                  A: "錯誤：√25 僅代表正平方根，應為 5。",
                  B: "錯誤：√((−7)²) ＝ |−7| ＝ 7。",
                  C: "正確：√81 ＝ 9，9 的平方根為 ±3。",
                  D: "錯誤：負數在實數範圍內沒有平方根。"
                }
              }
            },
            {
              id: "jh8-1-u2-q2",
              unitId: "jh8-1-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "畢氏定理與斜邊高",
              stem: "一直角三角形兩股長分別為 9 公分與 12 公分，則其斜邊上的高為多少公分？",
              options: [
                { label: "A", text: "7.2 公分" },
                { label: "B", text: "7.5 公分" },
                { label: "C", text: "10.8 公分" },
                { label: "D", text: "15 公分" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "由畢氏定理（3-4-5 的 3 倍）得斜邊 c ＝ √(9² ＋ 12²) ＝ 15 公分。",
                  "由面積等式 (1/2) × 9 × 12 ＝ (1/2) × 15 × h，解得 h ＝ 108/15 ＝ 7.2 公分。"
                ],
                conceptBasis: "直角三角形斜邊上的高 h ＝ (兩股乘積) ÷ 斜邊。",
                formula: "h ＝ ab / c ＝ (9 × 12) / 15 ＝ 7.2",
                optionAnalysis: {
                  A: "正確：h ＝ 108 / 15 ＝ 7.2 公分。",
                  B: "錯誤：算出的是斜邊中線長 15/2 ＝ 7.5 公分。",
                  C: "錯誤：計算錯誤（將 108 除以 10）。",
                  D: "錯誤：15 公分是斜邊長，非斜邊上的高。"
                }
              }
            },
            {
              id: "jh8-1-u2-q3",
              unitId: "jh8-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "根式化簡與有理化",
              stem: "化簡 √48 − 6/√3 ＋ 2/(√3 − 1) 的結果為何？",
              options: [
                { label: "A", text: "3√3 ＋ 1" },
                { label: "B", text: "3√3 − 1" },
                { label: "C", text: "5√3 ＋ 1" },
                { label: "D", text: "√3 ＋ 1" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "逐項化簡：√48 ＝ 4√3；6/√3 ＝ 6√3/3 ＝ 2√3。",
                  "第三項共軛有理化：2/(√3 − 1) ＝ 2(√3 ＋ 1)/(3 − 1) ＝ √3 ＋ 1。",
                  "合併同類方根：4√3 − 2√3 ＋ √3 ＋ 1 ＝ 3√3 ＋ 1。"
                ],
                conceptBasis: "先將各項化為最簡根式並分母有理化，再合併同類方根。",
                formula: "4√3 − 2√3 ＋ (√3 ＋ 1) ＝ 3√3 ＋ 1",
                optionAnalysis: {
                  A: "正確：4√3 − 2√3 ＋ √3 ＋ 1 ＝ 3√3 ＋ 1。",
                  B: "錯誤：第三項有理化時誤乘 (√3 − 1) 導致常數變 −1。",
                  C: "錯誤：第二項符號誤減為加，算成 4√3 ＋ 2√3 − √3。",
                  D: "錯誤：第三項漏掉 √3 或合併係數失誤。"
                }
              }
            },
            {
              id: "jh8-1-u2-q4",
              unitId: "jh8-1-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "長方體展開最短路徑",
              stem: "一長方體木塊的長、寬、高分別為 6 公分、4 公分、3 公分。若一隻螞蟻從頂點 A 沿著木塊表面爬行到對頂點 G，則最短爬行距離為多少公分？",
              options: [
                { label: "A", text: "√85 公分" },
                { label: "B", text: "√109 公分" },
                { label: "C", text: "√117 公分" },
                { label: "D", text: "√61 公分" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "將長方體展開成平面長方形，三種展開方式的距離平方分別為：",
                  "(1) (4 ＋ 3)² ＋ 6² ＝ 49 ＋ 36 ＝ 85；(2) (6 ＋ 3)² ＋ 4² ＝ 81 ＋ 16 ＝ 97；(3) (6 ＋ 4)² ＋ 3² ＝ 100 ＋ 9 ＝ 109。",
                  "取最小值即為 √85 公分。"
                ],
                conceptBasis: "長方體表面最短路徑為將較短兩邊相加配最長邊構成直角三角形斜邊。",
                formula: "d ＝ √((3 ＋ 4)² ＋ 6²) ＝ √85",
                optionAnalysis: {
                  A: "正確：將較短兩邊 3、4 相加配最長邊 6，得 √(7² ＋ 6²) ＝ √85。",
                  B: "錯誤：選了 (6 ＋ 4)² ＋ 3² ＝ 109，為三種展開中最長者。",
                  C: "錯誤：計算平方和失誤。",
                  D: "錯誤：√(6² ＋ 4² ＋ 3²) ＝ √61 是穿過內部的空間對角線，非沿表面爬行。"
                }
              }
            },
            {
              id: "jh8-1-u2-q5",
              unitId: "jh8-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "雙重根號化簡 [超綱延伸]",
              stem: "[超綱延伸] 化簡雙重根號 √(11 − 2√24) ＋ √(7 ＋ 2√12) 的值為何？",
              options: [
                { label: "A", text: "2√2 ＋ 2" },
                { label: "B", text: "2√2 − 2" },
                { label: "C", text: "2√3 ＋ 2" },
                { label: "D", text: "2√3 − 2" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "第一項：找和為 11、積為 24 的兩數為 8 與 3，故 √(11 − 2√24) ＝ √8 − √3 ＝ 2√2 − √3。",
                  "第二項：找和為 7、積為 12 的兩數為 4 與 3，故 √(7 ＋ 2√12) ＝ √4 ＋ √3 ＝ 2 ＋ √3。",
                  "兩項相加：(2√2 − √3) ＋ (2 ＋ √3) ＝ 2√2 ＋ 2。"
                ],
                conceptBasis: "[超綱延伸] 雙重根號公式 √((a ＋ b) ± 2√(ab)) ＝ √a ± √b（a ＞ b ＞ 0）。",
                formula: "(√8 − √3) ＋ (√4 ＋ √3) ＝ 2√2 ＋ 2",
                optionAnalysis: {
                  A: "正確：−√3 與 ＋√3 抵消，剩 2√2 ＋ 2。",
                  B: "錯誤：第二項誤寫為 2 − √3。",
                  C: "錯誤：第一項誤將 √8 寫成 2√3。",
                  D: "錯誤：兩項根號值皆誤判。"
                }
              }
            },
            {
              id: "jh8-1-u2-q6",
              unitId: "jh8-1-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "鈍角三角形判別 [超綱延伸]",
              stem: "[超綱延伸] 已知一三角形的三邊長為 6、8、x，其中 x 為整數且此三角形為鈍角三角形，則 x 共有幾個可能的值？",
              options: [
                { label: "A", text: "4 個" },
                { label: "B", text: "5 個" },
                { label: "C", text: "6 個" },
                { label: "D", text: "7 個" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "先由三角不等式得 8 − 6 ＜ x ＜ 8 ＋ 6，即 2 ＜ x ＜ 14（整數 x ∈ {3, 4, ..., 13}）。",
                  "情況一（x 為最大邊，x ≥ 8）：鈍角條件 x² ＞ 6² ＋ 8² ＝ 100 ⇒ x ＞ 10，故 x ＝ 11, 12, 13（3 個）。",
                  "情況二（8 為最大邊，x ＜ 8）：鈍角條件 8² ＞ 6² ＋ x² ⇒ x² ＜ 28 ⇒ x ≤ 5，結合 x ＞ 2 得 x ＝ 3, 4, 5（3 個）。",
                  "合計共 3 ＋ 3 ＝ 6 個整數值。"
                ],
                conceptBasis: "[超綱延伸] 鈍角三角形須滿足「最大邊平方 ＞ 另外兩邊平方和」，且須分類討論最大邊。",
                formula: "x ∈ {3, 4, 5, 11, 12, 13}",
                optionAnalysis: {
                  A: "錯誤：漏算部分整數解。",
                  B: "錯誤：忘記三角不等式下界或漏算邊界值。",
                  C: "正確：x 可為 3, 4, 5, 11, 12, 13，共 6 個。",
                  D: "錯誤：誤把直角條件 x ＝ 10 或構成直線的 x ＝ 2 納入。"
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
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch3",
          title: "因式分解與一元二次方程式",
          subtitle: "提公因式、十字交乘、配方法、公式解與判別式 Δ 應用",
          examTags: ["提公因式", "十字交乘法", "配方法", "一元二次公式解", "判別式 Δ", "應用問題檢驗"],
          summary:
            "本單元系統整合提公因式、乘法公式法、十字交乘法三種因式分解策略，並完整推導一元二次方程式的配方法、公式解與判別式 Δ ＝ b² − 4ac，同時先修高中韋達定理（根與係數關係）。",
          seniorBridge: {
            title: "高中銜接：二次函數配方法頂點、韋達定理與一元二次不等式",
            desc: "八上因式分解、配方法與判別式 Δ 直接銜接高中二次函數圖形與 x 軸交點分析、根與係數關係及二次不等式求解。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練提公因式、乘法公式逆用與基礎十字交乘法進行多項式因式分解。",
              quickCheck: "因式分解第一步永遠是「先提公因式」，再依項數決定用公式法（2～3 項）或十字交乘法（3 項）。",
              keyPoints: [
                {
                  heading: "因式分解三步驟：提公因式與公式法",
                  content:
                    "因式分解是展開的逆運算，目標是將多項式寫成幾個非常數多項式的乘積。標準拆解順序：(1) 先檢查各項有無公因數或公因式（如 3x² − 12 ＝ 3(x² − 4)）；(2) 若剩兩項且為平方相減，用平方差分解為 3(x ＋ 2)(x − 2)；(3) 若為三項且首尾為平方項，檢驗中間項是否為 ±2ab（完全平方式）；(4) 若有四項則嘗試「兩兩分組」或「三一分組」再提公因式。",
                  formula: "一提（公因式）→ 二套（乘法公式）→ 三分組／十字交乘",
                  svgCaption: "因式分解標準決策流程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="因式分解標準決策流程圖">
  <defs>
    <marker id="jhm8-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">因式分解標準三步驟決策樹</text>
  <rect x="132" y="42" width="216" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="240" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">Step 1：先提公因數／公因式</text>
  <line x1="176" y1="82" x2="94" y2="114" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jhm8-u3-m1)"/>
  <line x1="240" y1="82" x2="240" y2="114" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jhm8-u3-m1)"/>
  <line x1="304" y1="82" x2="386" y2="114" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jhm8-u3-m1)"/>
  <rect x="20" y="118" width="136" height="68" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="88" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">剩 2 項</text>
  <text x="88" y="160" text-anchor="middle" font-size="11" fill="#14532d">平方差公式</text>
  <text x="88" y="177" text-anchor="middle" font-size="10.5" fill="#15803d">a²−b²＝(a+b)(a−b)</text>
  <rect x="172" y="118" width="136" height="68" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">剩 3 項</text>
  <text x="240" y="160" text-anchor="middle" font-size="11" fill="#78350f">完全平方／十字交乘</text>
  <text x="240" y="177" text-anchor="middle" font-size="10.5" fill="#b45309">ax² ＋ bx ＋ c</text>
  <rect x="324" y="118" width="136" height="68" rx="8" fill="#f3e8ff" stroke="#7c3aed"/>
  <text x="392" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#5b21b6">剩 4 項以上</text>
  <text x="392" y="160" text-anchor="middle" font-size="11" fill="#4c1d95">分組提公因式</text>
  <text x="392" y="177" text-anchor="middle" font-size="10.5" fill="#6d28d9">2＋2 或 3＋1 分組</text>
  <g class="svg-anno">
    <rect x="36" y="202" width="408" height="38" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">收尾必查：每個括號是否已分解到不能再分解？</text>
  </g>
</svg>`
                },
                {
                  heading: "十字交乘法與因式分解解方程式",
                  content:
                    "對於二次三項式 ax² ＋ bx ＋ c，將二次項係數拆成 p·r ＝ a、常數項拆成 q·s ＝ c，使交叉相乘之和 ps ＋ qr ＝ b，即分解為 (px ＋ q)(rx ＋ s)。解一元二次方程式 ax² ＋ bx ＋ c ＝ 0 時，若能成功因式分解為 (px ＋ q)(rx ＋ s) ＝ 0，由「兩數乘積為 0 則至少其一為 0」立刻得 x ＝ −q/p 或 x ＝ −s/r。切記：絕不可在方程式兩邊同除以含未知數的因式（如 x），否則會漏掉 x ＝ 0 的根！",
                  formula: "ax² ＋ bx ＋ c ＝ (px ＋ q)(rx ＋ s) ＝ 0 ⇒ x ＝ −q/p 或 −s/r",
                  svgCaption: "十字交乘法拆解 2x² − 5x − 12 示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="十字交乘法圖解">
  <defs>
    <marker id="jhm8-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">十字交乘法實例：2x² − 5x − 12 ＝ 0</text>
  <rect x="36" y="54" width="184" height="132" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/>
  <text x="74" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">2x</text>
  <text x="180" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">＋3</text>
  <text x="74" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">1x</text>
  <text x="180" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="#b45309">−4</text>
  <line x1="94" y1="88" x2="156" y2="148" stroke="#0d9488" stroke-width="1.8" marker-end="url(#jhm8-u3-m2)"/>
  <line x1="94" y1="150" x2="156" y2="90" stroke="#0d9488" stroke-width="1.8" marker-end="url(#jhm8-u3-m2)"/>
  <rect x="244" y="54" width="204" height="132" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="346" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">交叉驗算中間項</text>
  <text x="260" y="108" font-size="12" fill="#064e3b">• 2x × (−4) ＝ −8x</text>
  <text x="260" y="132" font-size="12" fill="#064e3b">• 1x × (＋3) ＝ ＋3x</text>
  <text x="260" y="160" font-size="12.5" font-weight="700" fill="#dc2626">相加 ＝ −5x（吻合！）</text>
  <g class="svg-anno">
    <rect x="36" y="202" width="412" height="40" rx="8" fill="#eff6ff" stroke="#2563eb"/>
    <text x="240" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">橫向寫括號：(2x ＋ 3)(x − 4) ＝ 0 ⇒ x ＝ −3/2 或 x ＝ 4</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "掌握配方法操作步驟、熟記一元二次公式解與判別式 Δ ＝ b² − 4ac 判斷根的性質。",
              quickCheck: "配方前須先把二次項係數化為 1，再於等號兩邊同加「一次項係數一半的平方」。",
              keyPoints: [
                {
                  heading: "配方法幾何意義與標準四步驟",
                  content:
                    "當方程式無法用整數十字交乘時，可用配方法化為 (x ＋ m)² ＝ n 直接開方求解。四步驟：(1) 移常數項至右邊；(2) 兩邊同除以二次項係數 a 使首項係數為 1；(3) 兩邊同加「一次項係數一半的平方」((b/2a)²)，將左邊配成完全平方式；(4) 兩邊開平方根（記得加 ±）再移項。幾何上如同在邊長 x 的正方形兩側貼上寬 (p/2) 的長條，再補上角落 (p/2)² 的小正方形使其完整。",
                  formula: "x² ＋ px ＋ (p/2)² ＝ (x ＋ p/2)²",
                  svgCaption: "配方法 x² ＋ px 補上角落正方形 (p/2)² 幾何圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="配方法幾何補正方形圖">
  <defs>
    <marker id="jhm8-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">配方法幾何直覺：補上角落 (p/2)² 變完整正方形</text>
  <rect x="48" y="54" width="104" height="104" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <rect x="152" y="54" width="44" height="104" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <rect x="48" y="158" width="104" height="44" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
  <rect x="152" y="158" width="44" height="44" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="100" y="110" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e3a8a">x²</text>
  <text x="174" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">(p/2)x</text>
  <text x="100" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">(p/2)x</text>
  <text x="174" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">(p/2)²</text>
  <rect x="230" y="54" width="226" height="148" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="343" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">範例：x² − 6x − 5 ＝ 0</text>
  <text x="244" y="104" font-size="11.5" fill="#334155">1. 移常數：x² − 6x ＝ 5</text>
  <text x="244" y="128" font-size="11.5" fill="#dc2626">2. 同加 (−3)²：x² − 6x ＋ 9 ＝ 5 ＋ 9</text>
  <text x="244" y="152" font-size="11.5" fill="#1e40af">3. 寫平方：(x − 3)² ＝ 14</text>
  <text x="244" y="176" font-size="11.5" font-weight="700" fill="#059669">4. 開方：x ＝ 3 ± √14</text>
  <g class="svg-anno">
    <text x="240" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">注意：若首項係數 a ≠ 1，必先全式同除以 a 再配方！</text>
  </g>
</svg>`
                },
                {
                  heading: "公式解與判別式 Δ ＝ b² − 4ac",
                  content:
                    "對一般式 ax² ＋ bx ＋ c ＝ 0（a ≠ 0）進行配方，可得萬用公式解 x ＝ (−b ± √(b² − 4ac)) / (2a)。根號內的 Δ ＝ b² − 4ac 稱為「判別式」，直接決定實數解的個數：(1) Δ ＞ 0 時有兩相異實根；(2) Δ ＝ 0 時有兩相等實根（重根，x ＝ −b/(2a)）；(3) Δ ＜ 0 時無實數解。若題目說「有解（或有實根）」，須包含兩相異根與重根，即 Δ ≥ 0！",
                  formula: "x ＝ (−b ± √(b² − 4ac)) / (2a)　｜　Δ ＝ b² − 4ac",
                  svgCaption: "判別式 Δ 與一元二次方程式解的個數對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="判別式與根的個數對照圖">
  <defs>
    <marker id="jhm8-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">公式解與判別式 Δ ＝ b² − 4ac 三種情況</text>
  <rect x="64" y="42" width="352" height="40" rx="8" fill="#eef2ff" stroke="#4f46e5"/>
  <text x="240" y="67" text-anchor="middle" font-size="13" font-weight="700" fill="#3730a3">ax² ＋ bx ＋ c ＝ 0 (a ≠ 0)　⇒　x ＝ (−b ± √Δ) / (2a)</text>
  <rect x="20" y="100" width="138" height="90" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="89" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#166534">Δ ＞ 0</text>
  <text x="89" y="148" text-anchor="middle" font-size="11.5" fill="#14532d">兩相異實根</text>
  <text x="89" y="172" text-anchor="middle" font-size="10.5" fill="#15803d">拋物線交 x 軸 2 點</text>
  <rect x="171" y="100" width="138" height="90" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#92400e">Δ ＝ 0</text>
  <text x="240" y="148" text-anchor="middle" font-size="11.5" fill="#78350f">重根（相等實根）</text>
  <text x="240" y="172" text-anchor="middle" font-size="10.5" fill="#b45309">x ＝ −b/(2a) 相切</text>
  <rect x="322" y="100" width="138" height="90" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="391" y="124" text-anchor="middle" font-size="12.5" font-weight="700" fill="#991b1b">Δ ＜ 0</text>
  <text x="391" y="148" text-anchor="middle" font-size="11.5" fill="#7f1d1d">無實數解</text>
  <text x="391" y="172" text-anchor="middle" font-size="10.5" fill="#b91c1c">與 x 軸無交點</text>
  <g class="svg-anno">
    <rect x="28" y="206" width="424" height="36" rx="6" fill="#ffffff" stroke="#dc2626"/>
    <text x="240" y="228" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b91c1c">考場陷阱：求參數範圍使方程式為「一元二次且有實根」須兼顧 a ≠ 0 與 Δ ≥ 0！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 先修高中韋達定理（根與係數關係），以及換元法求解高次／分式可化為二次之方程式。",
              quickCheck: "[超綱延伸] 若 α、β 為 ax² ＋ bx ＋ c ＝ 0 之兩根，則 α ＋ β ＝ −b/a、αβ ＝ c/a。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 韋達定理：根與係數關係",
                  content:
                    "設 α、β 為一元二次方程式 ax² ＋ bx ＋ c ＝ 0（a ≠ 0）的兩根，將公式解直接相加與相乘，可得高中核心「韋達定理」：兩根之和 α ＋ β ＝ −b/a，兩根之積 αβ ＝ c/a。善用此關係，不需解出根號即可迅速算出對稱式的值：例如 α² ＋ β² ＝ (α ＋ β)² − 2αβ、1/α ＋ 1/β ＝ (α ＋ β)/(αβ)、|α − β| ＝ √((α ＋ β)² − 4αβ)。",
                  formula: "α ＋ β ＝ −b/a　｜　αβ ＝ c/a",
                  svgCaption: "[超綱延伸] 韋達定理與對稱式求值應用圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韋達定理根與係數關係圖">
  <defs>
    <marker id="jhm8-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 韋達定理（根與係數關係）</text>
  <rect x="28" y="44" width="424" height="44" rx="8" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="240" y="71" text-anchor="middle" font-size="13" font-weight="700" fill="#115e59">ax² ＋ bx ＋ c ＝ a(x − α)(x − β) ⇒ α＋β ＝ −b/a，αβ ＝ c/a</text>
  <rect x="28" y="106" width="202" height="84" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="129" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">常見對稱式變形</text>
  <text x="40" y="152" font-size="11" fill="#334155">• α² ＋ β² ＝ (α＋β)² − 2αβ</text>
  <text x="40" y="174" font-size="11" fill="#334155">• 1/α ＋ 1/β ＝ (α＋β) / αβ</text>
  <rect x="250" y="106" width="202" height="84" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="351" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">由兩根反造方程式</text>
  <text x="262" y="152" font-size="11" fill="#334155">以 α, β 為兩根之首一式：</text>
  <text x="262" y="174" font-size="11.5" font-weight="700" fill="#92400e">x² − (α＋β)x ＋ αβ ＝ 0</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">範例：2x² − 6x ＋ 3 ＝ 0 ⇒ α＋β ＝ 3，αβ ＝ 3/2 ⇒ α²＋β² ＝ 9 − 3 ＝ 6</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 換元法與二次函數拋物線先修",
                  content:
                    "遇到雙二次方程式（如 x⁴ − 5x² ＋ 4 ＝ 0）或重複結構（如 (x² − 2x)² − 2(x² − 2x) − 3 ＝ 0），可令 t ＝ x² 或 t ＝ x² − 2x 降次為一元二次方程式，解出 t 後務必回代檢驗實數解（例如 t ＝ x² ≥ 0，負值須捨去）。此外，將 y ＝ ax² ＋ bx ＋ c 配方成 y ＝ a(x − h)² ＋ k，即可預見九年級與高中的拋物線頂點 (h, k) 與極值觀念。",
                  formula: "令 t ＝ x² (t ≥ 0) 降次求解　｜　y ＝ a(x − h)² ＋ k",
                  svgCaption: "[超綱延伸] 換元降次與二次配方法極值銜接圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="換元法與拋物線頂點先修圖">
  <defs>
    <marker id="jhm8-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 換元法降次與二次函數極值先修</text>
  <rect x="24" y="46" width="212" height="142" rx="8" fill="#ffffff" stroke="#2563eb"/>
  <text x="130" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">換元法降次（雙二次式）</text>
  <text x="36" y="96" font-size="11.5" fill="#334155">x⁴ − 3x² − 4 ＝ 0</text>
  <text x="36" y="118" font-size="11.5" fill="#0d9488">令 t ＝ x² (t ≥ 0)</text>
  <text x="36" y="140" font-size="11.5" fill="#334155">(t − 4)(t ＋ 1) ＝ 0</text>
  <text x="36" y="162" font-size="11.5" fill="#dc2626">t ＝ −1 不合；t ＝ 4 ⇒ x ＝ ±2</text>
  <rect x="252" y="46" width="204" height="142" rx="8" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="354" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">配方法預見拋物線頂點</text>
  <path d="M 284 94 Q 354 202 424 94" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <line x1="274" y1="138" x2="434" y2="138" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <circle cx="354" cy="148" r="4" fill="#dc2626"/>
  <text x="354" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">頂點 (h, k) 最小值</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="38" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">解應用題與換元題：最後務必回代檢驗「非負／邊長為正」的合理性！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "解一元二次方程式的三大失分點",
              subtitle: "同除未知數漏根、未整理成等於 0 與配方忘除首項係數",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["x² ＝ 5x 求解", "兩邊同除以 x，只寫出 x ＝ 5", "不可同除未知數！應移項 x(x − 5) ＝ 0，得 x ＝ 0 或 5"],
                ["(x − 2)(x − 3) ＝ 6", "直接令 x − 2 ＝ 6 或 x − 3 ＝ 6", "等號右邊必為 0 才能拆括號！須展開移項 x² − 5x ＝ 0 ⇒ x ＝ 0 或 5"],
                ["2x² ＋ 8x − 3 ＝ 0 配方", "直接兩邊同加 (8/2)² ＝ 16", "必先全式同除以 2 得 x² ＋ 4x ＝ 3/2，再兩邊同加 2² ＝ 4"]
              ],
              tip: "看到方程式兩邊有相同含 x 的括號（如 (x − 1)² ＝ 3(x − 1)），一律「移項提公因式」，嚴禁直接約分！"
            },
            {
              title: "判別式與二次項係數隱藏條件",
              subtitle: "含參數一元二次方程式的範圍陷阱",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["「有實根」條件", "只算 Δ ＞ 0，漏掉重根情況", "有實根（有解）包含重根，條件為 Δ ≥ 0"],
                ["kx² − 4x ＋ 1 ＝ 0 有兩相異實根", "只算 16 − 4k ＞ 0 得 k ＜ 4", "題目既為一元二次方程式，必暗含 k ≠ 0，故答案為 k ＜ 4 且 k ≠ 0"],
                ["幾何應用題負根", "算出兩個根後未檢查邊長是否為正", "邊長、人數、時間須 ＞ 0 且符合題意限制（如道路寬小於矩形寬）"]
              ],
              tip: "遇到首項係數含未知參數 k 的二次方程式，第一行就在旁邊標註「k ≠ 0」防呆！"
            }
          ],
          questions: [
            {
              id: "jh8-1-u3-q1",
              unitId: "jh8-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "十字交乘因式分解",
              stem: "將多項式 3x² − 11x − 4 因式分解，結果為何？",
              options: [
                { label: "A", text: "(3x ＋ 1)(x − 4)" },
                { label: "B", text: "(3x − 1)(x ＋ 4)" },
                { label: "C", text: "(3x − 4)(x ＋ 1)" },
                { label: "D", text: "(3x ＋ 4)(x − 1)" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "將 3x² 拆為 3x 與 x，−4 拆為 ＋1 與 −4。",
                  "交叉驗算：3x(−4) ＋ x(＋1) ＝ −12x ＋ x ＝ −11x，符合中間項。",
                  "故分解為 (3x ＋ 1)(x − 4)。"
                ],
                conceptBasis: "十字交乘法須同時滿足常數項乘積與交叉和等於一次項係數。",
                formula: "3x² − 11x − 4 ＝ (3x ＋ 1)(x − 4)",
                optionAnalysis: {
                  A: "正確：展開為 3x² − 12x ＋ x − 4 ＝ 3x² − 11x − 4。",
                  B: "錯誤：展開一次項為 ＋11x，符號相反。",
                  C: "錯誤：展開一次項為 −x。",
                  D: "錯誤：展開一次項為 ＋x。"
                }
              }
            },
            {
              id: "jh8-1-u3-q2",
              unitId: "jh8-1-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "移項提公因式防漏根",
              stem: "一元二次方程式 (x − 3)² ＝ 5(x − 3) 的所有解為何？",
              options: [
                { label: "A", text: "x ＝ 8" },
                { label: "B", text: "x ＝ 3 或 x ＝ 8" },
                { label: "C", text: "x ＝ 3 或 x ＝ 5" },
                { label: "D", text: "x ＝ −3 或 x ＝ 8" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "將右式移到左邊：(x − 3)² − 5(x − 3) ＝ 0。",
                  "提出公因式 (x − 3)：(x − 3)[(x − 3) − 5] ＝ 0 ⇒ (x − 3)(x − 8) ＝ 0。",
                  "得 x ＝ 3 或 x ＝ 8。"
                ],
                conceptBasis: "方程式兩邊不可同除以含未知數的因式 (x − 3)，應移項提公因式。",
                formula: "(x − 3)(x − 8) ＝ 0",
                optionAnalysis: {
                  A: "錯誤：直接兩邊同除以 (x − 3)，漏掉了 x ＝ 3 的根。",
                  B: "正確：兩根為 x ＝ 3 與 x ＝ 8。",
                  C: "錯誤：提公因式後忘記將 −3 與 −5 合併為 −8。",
                  D: "錯誤：解 x − 3 ＝ 0 時移項變號錯誤。"
                }
              }
            },
            {
              id: "jh8-1-u3-q3",
              unitId: "jh8-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "判別式與重根",
              stem: "若一元二次方程式 x² − 2(k ＋ 1)x ＋ k² ＋ 5 ＝ 0 有兩相等實根（重根），則常數 k 的值為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "−2" },
                { label: "C", text: "3" },
                { label: "D", text: "4" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "重根條件為判別式 Δ ＝ b² − 4ac ＝ 0。",
                  "代入 a ＝ 1、b ＝ −2(k ＋ 1)、c ＝ k² ＋ 5：Δ ＝ 4(k ＋ 1)² − 4(k² ＋ 5) ＝ 0。",
                  "兩邊同除以 4：(k² ＋ 2k ＋ 1) − (k² ＋ 5) ＝ 0 ⇒ 2k − 4 ＝ 0 ⇒ k ＝ 2。"
                ],
                conceptBasis: "一元二次方程式有重根 ⇔ 判別式 Δ ＝ b² − 4ac ＝ 0。",
                formula: "4(k ＋ 1)² − 4(k² ＋ 5) ＝ 0 ⇒ k ＝ 2",
                optionAnalysis: {
                  A: "正確：2k − 4 ＝ 0，解得 k ＝ 2。",
                  B: "錯誤：展開 (k ＋ 1)² 或移項符號錯誤。",
                  C: "錯誤：計算 (k ＋ 1)² 時漏掉 ＋1。",
                  D: "錯誤：忘記將 4 除以 2。"
                }
              }
            },
            {
              id: "jh8-1-u3-q4",
              unitId: "jh8-1-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "道路面積應用問題",
              stem: "有一塊長 20 公尺、寬 14 公尺的矩形花圃，今在內部開闢一條等寬的「十字形」步道（橫豎各一條，寬皆為 x 公尺），使剩餘花圃面積為 187 平方公尺，則步道寬 x 為多少公尺？",
              options: [
                { label: "A", text: "2 公尺" },
                { label: "B", text: "3 公尺" },
                { label: "C", text: "4 公尺" },
                { label: "D", text: "31 公尺" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "將十字步道平移至花圃邊緣，剩餘花圃拼成長 (20 − x)、寬 (14 − x) 的矩形。",
                  "列式 (20 − x)(14 − x) ＝ 187 ⇒ x² − 34x ＋ 280 ＝ 187 ⇒ x² − 34x ＋ 93 ＝ 0。",
                  "因式分解 (x − 3)(x − 31) ＝ 0，得 x ＝ 3 或 x ＝ 31（超過寬度 14 不合），故 x ＝ 3 公尺。"
                ],
                conceptBasis: "利用平移法簡化十字步道面積模型，並檢驗解的幾何合理性。",
                formula: "(20 − x)(14 − x) ＝ 187 ⇒ x ＝ 3",
                optionAnalysis: {
                  A: "錯誤：代入 x ＝ 2 得 18 × 12 ＝ 216 ≠ 187。",
                  B: "正確：(20 − 3)(14 − 3) ＝ 17 × 11 ＝ 187 平方公尺。",
                  C: "錯誤：代入 x ＝ 4 得 16 × 10 ＝ 160 ≠ 187。",
                  D: "錯誤：未捨去大於花圃寬度 14 的不合理解 x ＝ 31。"
                }
              }
            },
            {
              id: "jh8-1-u3-q5",
              unitId: "jh8-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "韋達定理應用 [超綱延伸]",
              stem: "[超綱延伸] 設 α、β 為一元二次方程式 2x² − 8x ＋ 3 ＝ 0 的兩實根，則 α² ＋ β² 的值為何？",
              options: [
                { label: "A", text: "13" },
                { label: "B", text: "16" },
                { label: "C", text: "19" },
                { label: "D", text: "10" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "由韋達定理得兩根之和 α ＋ β ＝ −(−8)/2 ＝ 4，兩根之積 αβ ＝ 3/2。",
                  "利用恆等式 α² ＋ β² ＝ (α ＋ β)² − 2αβ ＝ 4² − 2 × (3/2) ＝ 16 − 3 ＝ 13。"
                ],
                conceptBasis: "[超綱延伸] 韋達定理：α ＋ β ＝ −b/a、αβ ＝ c/a，搭配完全平方公式求對稱式。",
                formula: "α² ＋ β² ＝ (α ＋ β)² − 2αβ ＝ 13",
                optionAnalysis: {
                  A: "正確：16 − 3 ＝ 13。",
                  B: "錯誤：忘記減去 2αβ，直接算成 (α ＋ β)² ＝ 16。",
                  C: "錯誤：將 −2αβ 誤寫為 ＋2αβ，算成 16 ＋ 3 ＝ 19。",
                  D: "錯誤：誤算 αβ ＝ 3，未除以首項係數 2，得 16 − 6 ＝ 10。"
                }
              }
            },
            {
              id: "jh8-1-u3-q6",
              unitId: "jh8-1-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "換元法解高次方程 [超綱延伸]",
              stem: "[超綱延伸] 方程式 (x² − 2x)² − 5(x² − 2x) − 24 ＝ 0 的所有實數解之和為何？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "4" },
                { label: "C", text: "−2" },
                { label: "D", text: "0" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "令 t ＝ x² − 2x，原式化為 t² − 5t − 24 ＝ 0 ⇒ (t − 8)(t ＋ 3) ＝ 0，得 t ＝ 8 或 t ＝ −3。",
                  "當 t ＝ 8 時，x² − 2x − 8 ＝ 0 ⇒ (x − 4)(x ＋ 2) ＝ 0，有兩實根 x ＝ 4, −2（和為 2）。",
                  "當 t ＝ −3 時，x² − 2x ＋ 3 ＝ 0，判別式 Δ ＝ (−2)² − 12 ＝ −8 ＜ 0，無實數解。",
                  "因此所有實數解之和僅來自前式：4 ＋ (−2) ＝ 2。"
                ],
                conceptBasis: "[超綱延伸] 換元降次後，須對每個二次分枝分別檢查判別式 Δ ≥ 0 以確認是否為實根。",
                formula: "t ＝ 8 有兩實根和為 2；t ＝ −3 無實根",
                optionAnalysis: {
                  A: "正確：僅 t ＝ 8 產生實根 4 與 −2，和為 2。",
                  B: "錯誤：未檢查 t ＝ −3 無實根，誤把兩條二次式的根和 2 ＋ 2 ＝ 4 全加起來。",
                  C: "錯誤：韋達定理 −b/a 符號記錯，算成 −2。",
                  D: "錯誤：誤將實根誤算為 ±2。"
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
      bookTitle: "國中數學八下：數列級數、三角形全等與平行四邊形",
      units: [
        /* ==================== Unit 4: jh8-2-u1 (Ch4) ==================== */
        {
          id: "jh8-2-u1",
          gradeId: "jh8",
          gradeLabel: "八年級",
          semesterId: "jh8-2",
          semesterLabel: "八下",
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch4",
          title: "數列與級數",
          subtitle: "等差數列與中項、等差級數求和、等比數列與圖形規律推理",
          examTags: ["等差數列", "等差中項", "等差級數", "等比數列", "等比中項", "圖形規律"],
          summary:
            "本單元建立數列與級數的核心觀念：等差數列的一般項與對稱中項、等差級數的梯形求和與最大和問題、等比數列與等比中項，以及會考高頻的幾何火柴棒／點陣規律推理，並銜接高中等比級數與遞迴數列。",
          seniorBridge: {
            title: "高中銜接：等比級數求和、Σ 符號、遞迴數列與數學歸納法",
            desc: "八下等差／等比數列與圖形規律直接銜接高中高一數列與級數（Σ 求和、遞迴關係式與數學歸納法證明）。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練等差數列一般項 aₙ ＝ a₁ ＋ (n − 1)d、任兩項關係與等差中項性質。",
              quickCheck: "第 m 項與第 n 項之間相差 (m − n) 個公差：aₘ − aₙ ＝ (m − n)d。",
              keyPoints: [
                {
                  heading: "等差數列一般項與公差階梯",
                  content:
                    "若數列中相鄰兩項的差（後項減前項）皆為固定常數 d，稱為等差數列，d 為公差。從首項 a₁ 出發，每前進一項就加一個 d，因此第 n 項為 aₙ ＝ a₁ ＋ (n − 1)d。實戰中常不經由首項，直接利用任兩項關係 aₘ ＝ aₖ ＋ (m − k)d 求公差 d ＝ (aₘ − aₖ)/(m − k)，能大幅節省聯立解方程的時間。",
                  formula: "aₙ ＝ a₁ ＋ (n − 1)d　｜　aₘ − aₖ ＝ (m − k)d",
                  svgCaption: "等差數列公差等距階梯與一般項關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等差數列公差階梯圖">
  <defs>
    <marker id="jhm8-u4-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">等差數列一般項：每前進 1 項增加固定公差 d</text>
  <rect x="34" y="138" width="66" height="46" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="67" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">a₁</text>
  <rect x="128" y="114" width="66" height="70" rx="6" fill="#bfdbfe" stroke="#2563eb"/>
  <text x="161" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">a₂</text>
  <rect x="222" y="90" width="66" height="94" rx="6" fill="#93c5fd" stroke="#2563eb"/>
  <text x="255" y="142" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">a₃</text>
  <rect x="360" y="54" width="84" height="130" rx="6" fill="#60a5fa" stroke="#1d4ed8"/>
  <text x="402" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">aₙ</text>
  <text x="324" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#64748b">…</text>
  <path d="M 67 132 Q 114 96 155 108" fill="none" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jhm8-u4-m1)"/>
  <text x="112" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">＋d</text>
  <path d="M 161 108 Q 208 72 249 84" fill="none" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jhm8-u4-m1)"/>
  <text x="206" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">＋d</text>
  <g class="svg-anno">
    <rect x="34" y="198" width="410" height="42" rx="8" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="223" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">核心公式：aₙ ＝ a₁ ＋ (n − 1)d　｜　a₁₀ − a₄ ＝ 6d</text>
  </g>
</svg>`
                },
                {
                  heading: "等差中項與對稱項配對性質",
                  content:
                    "若三數 a、b、c 成等差數列，則中間項 b 稱為 a 與 c 的等差中項，滿足 b ＝ (a ＋ c)/2（即 2b ＝ a ＋ c）。推廣到整個等差數列，只要項數下標和相等（m ＋ n ＝ r ＋ s），其對應項之和必相等：aₘ ＋ aₙ ＝ aᵣ ＋ aₛ（例如 a₁ ＋ a₁₀ ＝ a₂ ＋ a₉ ＝ a₅ ＋ a₆）。設三數成等差時，建議設為 (a − d, a, a ＋ d)，總和直接消去 d 等於 3a，解題最俐落。",
                  formula: "2b ＝ a ＋ c　｜　若 m ＋ n ＝ r ＋ s，則 aₘ ＋ aₙ ＝ aᵣ ＋ aₛ",
                  svgCaption: "等差數列首尾對稱配對等和示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等差數列對稱配對示意圖">
  <defs>
    <marker id="jhm8-u4-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">等差中項與對稱配對：下標和相同，項和必相等</text>
  <circle cx="64" cy="126" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="64" y="131" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">a₁</text>
  <circle cx="152" cy="126" r="24" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
  <text x="152" y="131" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">a₂</text>
  <circle cx="240" cy="126" r="26" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
  <text x="240" y="131" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">a₃</text>
  <circle cx="328" cy="126" r="24" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
  <text x="328" y="131" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">a₄</text>
  <circle cx="416" cy="126" r="24" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="416" y="131" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e40af">a₅</text>
  <path d="M 64 100 Q 240 36 416 100" fill="none" stroke="#2563eb" stroke-width="1.8"/>
  <text x="240" y="58" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">a₁ ＋ a₅ ＝ 2a₃</text>
  <path d="M 152 100 Q 240 70 328 100" fill="none" stroke="#0d9488" stroke-width="1.8"/>
  <text x="240" y="84" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">a₂ ＋ a₄ ＝ 2a₃</text>
  <g class="svg-anno">
    <rect x="34" y="176" width="412" height="62" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
    <text x="240" y="200" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">奇數項等差級數秒殺法：S₅ ＝ a₁＋a₂＋a₃＋a₄＋a₅ ＝ 5 × a₃</text>
    <text x="240" y="224" text-anchor="middle" font-size="11" fill="#475569">同理，前 9 項和 S₉ ＝ 9 × a₅（項數 × 正中央項）</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "熟練等差級數兩種求和公式、前 n 項和極值問題，以及等比數列與圖形規律推理。",
              quickCheck: "等比中項 b² ＝ ac 在實數中必有正負兩解 b ＝ ±√(ac)，切勿只寫正值！",
              keyPoints: [
                {
                  heading: "等差級數求和公式（倒序相加梯形法）",
                  content:
                    "將等差級數 Sₙ ＝ a₁ ＋ a₂ ＋ … ＋ aₙ 倒過來再寫一次相加，每一對上下之和皆為 (a₁ ＋ aₙ)，共 n 對，故得 Sₙ ＝ n(a₁ ＋ aₙ)/2（如同梯形面積「(上底＋下底)×高÷2」）。將 aₙ ＝ a₁ ＋ (n − 1)d 代入即得第二式 Sₙ ＝ n[2a₁ ＋ (n − 1)d]/2。若求「首項為正、公差為負」的等差級數最大和，只需累加到最後一個非負項（令 aₙ ≥ 0）即可！",
                  formula: "Sₙ ＝ n(a₁ ＋ aₙ)/2 ＝ n[2a₁ ＋ (n − 1)d]/2",
                  svgCaption: "等差級數倒序相加拼成長方形推導圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等差級數倒序相加推導圖">
  <defs>
    <marker id="jhm8-u4-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">等差級數求和：兩個梯形倒扣拼成矩形</text>
  <polygon points="44,174 194,174 194,68 44,132" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <polygon points="44,132 194,68 44,68" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="119" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">正序 Sₙ</text>
  <text x="92" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">倒序 Sₙ</text>
  <text x="26" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">a₁＋aₙ</text>
  <text x="119" y="192" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">項數 n</text>
  <rect x="226" y="54" width="230" height="134" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="341" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">兩組公式選用策略</text>
  <text x="240" y="106" font-size="11.5" fill="#1e40af">• 已知首末項：n(a₁ ＋ aₙ) / 2</text>
  <text x="240" y="132" font-size="11.5" fill="#065f46">• 已知首項公差：n[2a₁＋(n−1)d]/2</text>
  <text x="240" y="158" font-size="11.5" fill="#dc2626">• 還原單項：aₙ ＝ Sₙ − Sₙ₋₁ (n≥2)</text>
  <g class="svg-anno">
    <rect x="34" y="204" width="412" height="36" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">極值口訣：若 a₁ ＞ 0, d ＜ 0，取最大 Sₙ 時只需找最後一個 aₙ ≥ 0！</text>
  </g>
</svg>`
                },
                {
                  heading: "等比數列一般項、等比中項與圖形規律",
                  content:
                    "若數列每項皆非 0，且後項除以前項為固定常數 r（公比），稱為等比數列，其一般項為 aₙ ＝ a₁ · rⁿ⁻¹，任兩項滿足 aₘ / aₖ ＝ rᵐ⁻ᵏ。若三數 a, b, c 成等比數列，則等比中項滿足 b² ＝ ac，亦即 b ＝ ±√(ac)（注意有正負兩解！）。會考常將等差／等比融入「火柴棒排三角形、磁磚鋪設、細胞分裂」圖形規律，解題步驟為：先列出前 3～4 項數值，檢驗差值是否固定（等差）或比值是否固定（等比）。",
                  formula: "aₙ ＝ a₁ · rⁿ⁻¹　｜　b² ＝ ac ⇒ b ＝ ±√(ac)",
                  svgCaption: "等差（線性）與等比（指數倍率）成長對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等差與等比數列成長對照圖">
  <defs>
    <marker id="jhm8-u4-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">等比數列倍率成長 vs. 等差數列等距成長</text>
  <line x1="50" y1="196" x2="246" y2="196" stroke="#334155" stroke-width="1.6" marker-end="url(#jhm8-u4-m4)"/>
  <line x1="50" y1="196" x2="50" y2="48" stroke="#334155" stroke-width="1.6" marker-end="url(#jhm8-u4-m4)"/>
  <polyline fill="none" stroke="#2563eb" stroke-width="2.2" points="72,180 112,162 152,144 192,126 232,108"/>
  <polyline fill="none" stroke="#dc2626" stroke-width="2.4" points="72,188 112,180 152,164 192,132 232,68"/>
  <circle cx="72" cy="188" r="3.5" fill="#dc2626"/>
  <circle cx="152" cy="164" r="3.5" fill="#dc2626"/>
  <circle cx="232" cy="68" r="3.5" fill="#dc2626"/>
  <text x="210" y="62" font-size="11" font-weight="700" fill="#dc2626">等比 r＝2</text>
  <text x="195" y="102" font-size="11" font-weight="700" fill="#2563eb">等差 d＝3</text>
  <rect x="266" y="54" width="192" height="146" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="362" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">等比數列三大鐵則</text>
  <text x="278" y="104" font-size="11.5" fill="#334155">1. 每項皆不可為 0</text>
  <text x="278" y="128" font-size="11.5" fill="#334155">2. 公比 r ＜ 0 時正負交替</text>
  <text x="278" y="152" font-size="11.5" fill="#dc2626">3. 等比中項 b ＝ ±√(ac)</text>
  <text x="278" y="176" font-size="11" fill="#475569">（同號兩數才有實等比中項）</text>
  <g class="svg-anno">
    <text x="240" y="232" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f766e">圖形規律判別：看相鄰兩圖「增量」是否固定，固定即為等差！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 先修高中等比級數求和（錯位相減法）與遞迴數列／階差數列一般項求法。",
              quickCheck: "[超綱延伸] 公比 r ≠ 1 的等比級數和 Sₙ ＝ a₁(rⁿ − 1)/(r − 1)；階差為等差數列可用逐項累加求一般項。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 等比級數求和與錯位相減法",
                  content:
                    "國中 108 課綱雖僅要求等比數列，但拔尖與高中高一立刻會學到等比級數前 n 項和 Sₙ ＝ a₁ ＋ a₁r ＋ … ＋ a₁rⁿ⁻¹。推導關鍵是「錯位相減法」：將 Sₙ 同乘公比 r 得 rSₙ ＝ a₁r ＋ a₁r² ＋ … ＋ a₁rⁿ，兩式相減使中間項全部抵消，得 (r − 1)Sₙ ＝ a₁(rⁿ − 1)，故 r ≠ 1 時 Sₙ ＝ a₁(rⁿ − 1)/(r − 1)（若 r ＝ 1 則 Sₙ ＝ na₁）。",
                  formula: "Sₙ ＝ a₁(rⁿ − 1) / (r − 1)　(r ≠ 1)",
                  svgCaption: "[超綱延伸] 等比級數錯位相減法消去中間項示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="等比級數錯位相減法示意圖">
  <defs>
    <marker id="jhm8-u4-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 等比級數求和：錯位相減法</text>
  <rect x="28" y="46" width="424" height="86" rx="8" fill="#ffffff" stroke="#64748b"/>
  <text x="44" y="74" font-size="12" fill="#1e40af">  Sₙ ＝ a₁ ＋  a₁r ＋ a₁r² ＋ … ＋ a₁rⁿ⁻¹</text>
  <text x="44" y="102" font-size="12" fill="#dc2626">rSₙ ＝        a₁r ＋ a₁r² ＋ … ＋ a₁rⁿ⁻¹ ＋ a₁rⁿ</text>
  <rect x="122" y="56" width="218" height="54" rx="4" fill="#fef3c7" opacity="0.5" stroke="#d97706" stroke-dasharray="4 3"/>
  <text x="231" y="124" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">中間項對齊相減全部抵消！</text>
  <line x1="240" y1="134" x2="240" y2="156" stroke="#7c3aed" stroke-width="2" marker-end="url(#jhm8-u4-m5)"/>
  <g class="svg-anno">
    <rect x="28" y="162" width="424" height="76" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
    <text x="240" y="188" text-anchor="middle" font-size="13" font-weight="700" fill="#4c1d95">(r − 1)Sₙ ＝ a₁(rⁿ − 1) ⇒ Sₙ ＝ a₁(rⁿ − 1) / (r − 1)</text>
    <text x="240" y="216" text-anchor="middle" font-size="11.5" fill="#5b21b6">例：1 ＋ 2 ＋ 4 ＋ … ＋ 2⁹ ＝ 1 × (2¹⁰ − 1)/(2 − 1) ＝ 1023</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 遞迴數列與階差數列累加求一般項",
                  content:
                    "當數列相鄰兩項的差不是定值，而是另一個有規律的數列（例如 1, 2, 4, 7, 11, …，相鄰差依序為 ＋1, ＋2, ＋3, ＋4），稱為「階差數列」，其遞迴式為 aₙ − aₙ₋₁ ＝ f(n − 1)。求一般項的方法是「逐項累加（望遠鏡相消法）」：將 (a₂ − a₁) ＋ (a₃ − a₂) ＋ … ＋ (aₙ − aₙ₋₁) 相加，左邊只剩 aₙ − a₁，右邊為等差級數和，即可快速求出 aₙ。",
                  formula: "aₙ ＝ a₁ ＋ (a₂ − a₁) ＋ (a₃ − a₂) ＋ … ＋ (aₙ − aₙ₋₁)",
                  svgCaption: "[超綱延伸] 階差數列逐項累加相消圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="階差數列累加圖解">
  <defs>
    <marker id="jhm8-u4-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 階差數列：從遞迴關係求第 n 項</text>
  <text x="72" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">1</text>
  <text x="156" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">2</text>
  <text x="240" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">4</text>
  <text x="324" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">7</text>
  <text x="408" y="76" text-anchor="middle" font-size="14" font-weight="700" fill="#1e40af">11</text>
  <text x="114" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">＋1</text>
  <text x="198" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">＋2</text>
  <text x="282" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">＋3</text>
  <text x="366" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">＋4</text>
  <line x1="78" y1="84" x2="106" y2="96" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="150" y1="84" x2="122" y2="96" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="162" y1="84" x2="190" y2="96" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="234" y1="84" x2="206" y2="96" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="246" y1="84" x2="274" y2="96" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="318" y1="84" x2="290" y2="96" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="330" y1="84" x2="358" y2="96" stroke="#dc2626" stroke-width="1.4"/>
  <line x1="402" y1="84" x2="374" y2="96" stroke="#dc2626" stroke-width="1.4"/>
  <g class="svg-anno">
    <rect x="34" y="136" width="412" height="102" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
    <text x="240" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">遞迴式：aₙ − aₙ₋₁ ＝ n − 1（階差形成等差數列）</text>
    <text x="240" y="188" text-anchor="middle" font-size="12" fill="#047857">aₙ ＝ a₁ ＋ [ 1 ＋ 2 ＋ … ＋ (n − 1) ]</text>
    <text x="240" y="216" text-anchor="middle" font-size="12.5" font-weight="700" fill="#064e3b">＝ 1 ＋ n(n − 1)/2　（例：n＝10 時 a₁₀ ＝ 1 ＋ 45 ＝ 46）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "等差與等比中項陷阱",
              subtitle: "正負兩解遺漏與異號無實等比中項",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["4 與 9 的等比中項", "只寫出 ＋6，漏掉負數", "b² ＝ 4 × 9 ＝ 36 ⇒ b ＝ ±6，有正負兩解"],
                ["−4 與 9 的等比中項", "硬寫 √(−36) 或 6", "兩數異號時乘積為負，實數範圍內不存在等比中項"],
                ["項數計算（m 到 n）", "直接用 n − m 當作項數", "從第 m 項到第 n 項共有 (n − m ＋ 1) 項（植樹問題加 1）"]
              ],
              tip: "等差中項永遠唯一（(a＋c)/2）；等比中項必須先看 a, c 是否同號，同號則必為 ±√(ac) 兩解！"
            },
            {
              title: "等差級數最大和與 Sₙ 還原 aₙ",
              subtitle: "誤把 aₙ ＝ 0 忽略或漏驗 a₁ ＝ S₁",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["a₁ ＞ 0, d ＜ 0 求最大 Sₙ", "看到某項 aₖ ＝ 0 只寫一個答案", "若恰好有 aₖ ＝ 0，則 Sₖ₋₁ ＝ Sₖ 同為最大值，有兩個 n 值"],
                ["由 Sₙ 公式求 a₁", "直接把 n ＝ 1 代入 Sₙ − Sₙ₋₁", "aₙ ＝ Sₙ − Sₙ₋₁ 僅適用 n ≥ 2；首項一律直接算 a₁ ＝ S₁"],
                ["第 n 項與公差倍數", "把 aₙ 寫成 a₁ ＋ nd", "從 a₁ 到 aₙ 只跳了 (n − 1) 步，故為 a₁ ＋ (n − 1)d"]
              ],
              tip: "檢查等差級數是否有「某項恰為 0」，只要有，最大和（或最小和）就會出現兩個連續的 n！"
            }
          ],
          questions: [
            {
              id: "jh8-2-u1-q1",
              unitId: "jh8-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "等差數列任兩項求值",
              stem: "已知一等差數列的第 4 項為 15，第 10 項為 39，則此數列的第 15 項為何？",
              options: [
                { label: "A", text: "55" },
                { label: "B", text: "59" },
                { label: "C", text: "63" },
                { label: "D", text: "49" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由 a₁₀ − a₄ ＝ 6d，得 6d ＝ 39 − 15 ＝ 24 ⇒ 公差 d ＝ 4。",
                  "a₁₅ ＝ a₁₀ ＋ 5d ＝ 39 ＋ 5 × 4 ＝ 59。"
                ],
                conceptBasis: "利用 aₘ − aₖ ＝ (m − k)d 直接求公差與目標項，無須先算首項。",
                formula: "d ＝ (39 − 15)/(10 − 4) ＝ 4，a₁₅ ＝ 39 ＋ 5 × 4 ＝ 59",
                optionAnalysis: {
                  A: "錯誤：多減了一個公差（算成 a₁₄ ＝ 55）。",
                  B: "正確：a₁₅ ＝ 39 ＋ 20 ＝ 59。",
                  C: "錯誤：多加了一個公差（算成 a₁₆ ＝ 63）。",
                  D: "錯誤：公差計算失誤。"
                }
              }
            },
            {
              id: "jh8-2-u1-q2",
              unitId: "jh8-2-u1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "等比中項雙解",
              stem: "若三數 3、x、27 成等比數列，則 x 的值為何？",
              options: [
                { label: "A", text: "9" },
                { label: "B", text: "±9" },
                { label: "C", text: "15" },
                { label: "D", text: "±15" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由等比中項性質得 x² ＝ 3 × 27 ＝ 81。",
                  "開平方根得 x ＝ ±9（公比為 3 時 x ＝ 9；公比為 −3 時 x ＝ −9）。"
                ],
                conceptBasis: "等比中項滿足 b² ＝ ac，當 a、c 同號時有正負兩解。",
                formula: "x ＝ ±√(3 × 27) ＝ ±9",
                optionAnalysis: {
                  A: "錯誤：漏掉公比為 −3 時的負解 −9。",
                  B: "正確：x² ＝ 81 ⇒ x ＝ ±9。",
                  C: "錯誤：15 是 3 與 27 的等差中項 (3 ＋ 27)/2。",
                  D: "錯誤：混淆等差中項與等比中項。"
                }
              }
            },
            {
              id: "jh8-2-u1-q3",
              unitId: "jh8-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "等差級數最大和",
              stem: "有一等差數列首項 a₁ ＝ 45，公差 d ＝ −4。試問此數列前幾項的和 Sₙ 會達到最大值，且該最大值為何？",
              options: [
                { label: "A", text: "前 11 項，最大值 275" },
                { label: "B", text: "前 12 項，最大值 276" },
                { label: "C", text: "前 12 項，最大值 270" },
                { label: "D", text: "前 13 項，最大值 273" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "令一般項 aₙ ＝ 45 ＋ (n − 1)(−4) ＝ 49 − 4n ≥ 0，解得 4n ≤ 49 ⇒ n ≤ 12.25。",
                  "故第 12 項為最後一個正項：a₁₂ ＝ 49 − 48 ＝ 1（第 13 項為 −3 開始變負）。",
                  "前 12 項和 S₁₂ ＝ 12 × (45 ＋ 1) / 2 ＝ 6 × 46 ＝ 276。"
                ],
                conceptBasis: "遞減等差級數累加至最後一個非負項時，前 n 項和達最大值。",
                formula: "a₁₂ ＝ 1 ＞ 0，S₁₂ ＝ 12(45 ＋ 1)/2 ＝ 276",
                optionAnalysis: {
                  A: "錯誤：漏加了仍為正數的第 12 項 a₁₂ ＝ 1（S₁₁ ＝ 275）。",
                  B: "正確：前 12 項皆為正，S₁₂ ＝ 276 為最大值。",
                  C: "錯誤：求和公式計算失誤。",
                  D: "錯誤：多加了負數項 a₁₃ ＝ −3，使總和降為 273。"
                }
              }
            },
            {
              id: "jh8-2-u1-q4",
              unitId: "jh8-2-u1",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "圖形規律與等差數列",
              stem: "用相同長度的火柴棒排出一連串相連的正六邊形：排 1 個正六邊形需要 6 根，排 2 個相連正六邊形需要 11 根，排 3 個需要 16 根，依此規律，排 20 個相連正六邊形共需要多少根火柴棒？",
              options: [
                { label: "A", text: "95 根" },
                { label: "B", text: "101 根" },
                { label: "C", text: "106 根" },
                { label: "D", text: "120 根" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "觀察前 3 項為 6, 11, 16，每增加 1 個相連正六邊形固定多用 5 根（共用 1 邊）。",
                  "形成首項 a₁ ＝ 6、公差 d ＝ 5 的等差數列。",
                  "a₂₀ ＝ 6 ＋ (20 − 1) × 5 ＝ 6 ＋ 95 ＝ 101 根。"
                ],
                conceptBasis: "建立等差數列模型 aₙ ＝ 5n ＋ 1 解決幾何圖形規律問題。",
                formula: "a₂₀ ＝ 6 ＋ 19 × 5 ＝ 101",
                optionAnalysis: {
                  A: "錯誤：只算了 19 × 5 ＝ 95，忘記加上首項 6。",
                  B: "正確：6 ＋ 19 × 5 ＝ 101 根。",
                  C: "錯誤：誤用 a₁ ＋ nd 算成 6 ＋ 20 × 5 ＝ 106。",
                  D: "錯誤：未扣除相鄰六邊形共用的邊，誤算 20 × 6 ＝ 120。"
                }
              }
            },
            {
              id: "jh8-2-u1-q5",
              unitId: "jh8-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "等比級數求和 [超綱延伸]",
              stem: "[超綱延伸] 計算等比級數 3 ＋ 6 ＋ 12 ＋ 24 ＋ … ＋ 384 的總和為何？",
              options: [
                { label: "A", text: "765" },
                { label: "B", text: "768" },
                { label: "C", text: "381" },
                { label: "D", text: "1533" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "首項 a₁ ＝ 3，公比 r ＝ 2；由末項 3 × 2ⁿ⁻¹ ＝ 384 得 2ⁿ⁻¹ ＝ 128 ＝ 2⁷ ⇒ 共 n ＝ 8 項。",
                  "套用等比級數求和公式 S₈ ＝ a₁(r⁸ − 1)/(r − 1) ＝ 3 × (2⁸ − 1)/(2 − 1) ＝ 3 × 255 ＝ 765。"
                ],
                conceptBasis: "[超綱延伸] 等比級數和公式 Sₙ ＝ a₁(rⁿ − 1)/(r − 1)（亦可用錯位相減 2S − S ＝ 768 − 3 ＝ 765）。",
                formula: "S₈ ＝ 3(2⁸ − 1)/(2 − 1) ＝ 765",
                optionAnalysis: {
                  A: "正確：3 × 255 ＝ 765。",
                  B: "錯誤：錯位相減後忘記減去首項 3，得 768。",
                  C: "錯誤：項數少算 1 項，算成 S₇ ＝ 381。",
                  D: "錯誤：項數多算 1 項，算成 S₉ ＝ 1533。"
                }
              }
            },
            {
              id: "jh8-2-u1-q6",
              unitId: "jh8-2-u1",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "階差數列遞迴 [超綱延伸]",
              stem: "[超綱延伸] 已知數列滿足 a₁ ＝ 2，且對所有正整數 n ≥ 2 皆有 aₙ − aₙ₋₁ ＝ 2n − 1（即 2, 5, 10, 17, …），則第 12 項 a₁₂ 的值為何？",
              options: [
                { label: "A", text: "122" },
                { label: "B", text: "145" },
                { label: "C", text: "144" },
                { label: "D", text: "170" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "將 n ＝ 2, 3, …, 12 的遞迴式累加：a₁₂ − a₁ ＝ 3 ＋ 5 ＋ 7 ＋ … ＋ 23。",
                  "右邊為首項 3、末項 23、共 11 項的等差級數，其和 ＝ 11 × (3 ＋ 23) / 2 ＝ 143。",
                  "故 a₁₂ ＝ a₁ ＋ 143 ＝ 2 ＋ 143 ＝ 145（亦可看出規律 aₙ ＝ n² ＋ 1 ⇒ 12² ＋ 1 ＝ 145）。"
                ],
                conceptBasis: "[超綱延伸] 階差數列逐項累加：aₙ ＝ a₁ ＋ Σ(aₖ − aₖ₋₁)。",
                formula: "a₁₂ ＝ 2 ＋ 11(3 ＋ 23)/2 ＝ 145",
                optionAnalysis: {
                  A: "錯誤：項數算成 10 項，得 a₁₁ ＝ 122。",
                  B: "正確：a₁₂ ＝ 12² ＋ 1 ＝ 145。",
                  C: "錯誤：算出 12² ＝ 144，忘記加上差值 1。",
                  D: "錯誤：項數多算 1 項，得 a₁₃ ＝ 170。"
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
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch5",
          title: "三角形的基本性質與全等",
          subtitle: "內外角和、尺規作圖、SSS/SAS/ASA/AAS/RHS 全等、中垂線角平分線與邊角不等關係",
          examTags: ["內角和與外角", "尺規作圖", "五大三角形全等", "中垂線性質", "角平分線性質", "大邊對大角"],
          summary:
            "本單元系統建構平面幾何推理能力：從多邊形內外角和、基礎尺規作圖出發，深入掌握 SSS/SAS/ASA/AAS/RHS 五大全等判別（並辨識 SSA/AAA 為何不能保證全等）、中垂線與角平分線性質，以及三角形邊角不等關係，同時先修高中正餘弦定理。",
          seniorBridge: {
            title: "高中銜接：三角比、正弦定理與餘弦定理（解三角形）",
            desc: "八下三角形全等條件（SAS/SSS/ASA/AAS）正是高中用正弦定理與餘弦定理唯一解出三角形所有邊角的幾何依據。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練多邊形內外角和公式、三角形外角定理，以及中垂線與角平分線的尺規作圖原理。",
              quickCheck: "任意凸 n 邊形內角和為 (n − 2) × 180°，外角和永遠固定為 360°（與邊數無關）。",
              keyPoints: [
                {
                  heading: "三角形內外角定理與多邊形內角和",
                  content:
                    "三角形三內角和為 180°，且「任一外角等於不相鄰兩內角之和」（飛鏢形／凹四邊形角和即由此推導：凹角等於三個銳尖角之和）。從凸 n 邊形單一頂點作對角線，可將其切割成 (n − 2) 個三角形，因此內角和為 (n − 2) × 180°；無論邊數為何，凸多邊形一組外角和恆為 360°。正 n 邊形每個外角為 360°/n，常比直接用內角公式更容易反求邊數 n。",
                  formula: "n 邊形內角和 ＝ (n − 2) × 180°　｜　凸多邊形外角和 ＝ 360°",
                  svgCaption: "三角形外角定理與正 n 邊形外角和 360° 圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形外角定理與多邊形內外角和">
  <defs>
    <marker id="jhm8-u5-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">三角形外角定理與多邊形內外角關係</text>
  <polygon points="44,174 176,174 126,74" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <line x1="176" y1="174" x2="236" y2="174" stroke="#2563eb" stroke-width="2"/>
  <text x="72" y="164" font-size="11.5" font-weight="700" fill="#1e40af">∠A</text>
  <text x="122" y="98" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">∠B</text>
  <text x="206" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">外角</text>
  <rect x="256" y="54" width="200" height="134" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="356" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">速記三大角度公式</text>
  <text x="270" y="106" font-size="11.5" fill="#dc2626">1. 外角 ＝ ∠A ＋ ∠B</text>
  <text x="270" y="132" font-size="11.5" fill="#1e40af">2. 內角和 ＝ (n−2)×180°</text>
  <text x="270" y="158" font-size="11.5" fill="#059669">3. 外角和恆為 360°</text>
  <g class="svg-anno">
    <rect x="34" y="202" width="412" height="38" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">解正多邊形必殺技：先求單一外角 ＝ 180° − 內角，再用 n ＝ 360° ÷ 外角！</text>
  </g>
</svg>`
                },
                {
                  heading: "基礎尺規作圖：中垂線與角平分線",
                  content:
                    "尺規作圖僅能使用「無刻度直尺」與「圓規」。作線段 AB 的中垂線時，分別以 A、B 為圓心，大於 (1/2)AB 的相同長度為半徑畫弧交於兩點，連線即得中垂線（若要做 1 : 3 分點，只需做兩次中垂線，不可做 3 等分）。作 ∠AOB 的角平分線時，以 O 為圓心畫弧交兩邊於 P、Q，再分別以 P、Q 為圓心等半徑畫弧交於 R，射線 OR 即平分 ∠AOB（利用 SSS 全等保證）。",
                  formula: "中垂線作圖半徑 r ＞ (1/2)AB　｜　n 次中垂線可將線段分為 2ⁿ 等分",
                  svgCaption: "中垂線與角平分線尺規作圖交弧示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中垂線與角平分線尺規作圖">
  <defs>
    <marker id="jhm8-u5-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">尺規作圖核心：中垂線作圖與角平分線作圖</text>
  <rect x="22" y="44" width="210" height="148" rx="8" fill="#ffffff" stroke="#2563eb"/>
  <text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">線段 AB 中垂線</text>
  <line x1="56" y1="126" x2="198" y2="126" stroke="#1e293b" stroke-width="2"/>
  <line x1="127" y1="74" x2="127" y2="178" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <path d="M 105 88 A 76 76 0 0 1 149 88" fill="none" stroke="#2563eb" stroke-width="1.3"/>
  <path d="M 105 164 A 76 76 0 0 0 149 164" fill="none" stroke="#2563eb" stroke-width="1.3"/>
  <text x="48" y="142" font-size="11.5" font-weight="700" fill="#0f172a">A</text>
  <text x="198" y="142" font-size="11.5" font-weight="700" fill="#0f172a">B</text>
  <rect x="248" y="44" width="210" height="148" rx="8" fill="#ffffff" stroke="#0d9488"/>
  <text x="353" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">∠O 角平分線</text>
  <line x1="274" y1="162" x2="432" y2="162" stroke="#1e293b" stroke-width="2"/>
  <line x1="274" y1="162" x2="394" y2="82" stroke="#1e293b" stroke-width="2"/>
  <line x1="274" y1="162" x2="424" y2="122" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <path d="M 332 162 A 58 58 0 0 0 322 130" fill="none" stroke="#0d9488" stroke-width="1.4"/>
  <circle cx="394" cy="130" r="3" fill="#dc2626"/>
  <text x="264" y="174" font-size="11.5" font-weight="700" fill="#0f172a">O</text>
  <text x="404" y="134" font-size="11" font-weight="700" fill="#dc2626">R</text>
  <g class="svg-anno">
    <rect x="22" y="204" width="436" height="36" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">會考常考：欲在線段 AB 上取 5 : 11 分點，因 5 ＋ 11 ＝ 16 ＝ 2⁴，至少需作 4 次中垂線！</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "精準判別 SSS/SAS/ASA/AAS/RHS 五大全等性質，並活用中垂線、角平分線與邊角不等關係。",
              quickCheck: "SSA（兩邊與非夾角）無法保證全等（唯獨直角三角形時變為 RHS 才保證全等）；AAA 只保證相似不全等。",
              keyPoints: [
                {
                  heading: "三角形五大全等性質與反例辨識",
                  content:
                    "判定兩個三角形全等（形狀大小完全相同）有五大準則：SSS（三邊對應相等）、SAS（兩邊及其夾角）、ASA（兩角及其夾邊）、AAS（兩角及其中一角對邊）以及直角三角形專用的 RHS（斜邊與一股對應相等）。切記：SSA 僅在「該角為直角（RHS）」或「已知邊長大於等於另一邊」時才唯一，一般銳角 SSA 會畫出兩種不同三角形（銳角與鈍角各一）；AAA 則僅保證相似，邊長可任意縮放。",
                  formula: "全等五大判別：SSS、SAS、ASA、AAS、RHS（禁用 SSA、AAA）",
                  svgCaption: "五大全等性質條件對應與 SSA 反例圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三角形五大全等性質對照圖">
  <defs>
    <marker id="jhm8-u5-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">三角形五大全等判別 vs. 兩大無效條件</text>
  <rect x="20" y="46" width="82" height="72" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="61" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">SSS</text>
  <text x="61" y="96" text-anchor="middle" font-size="10.5" fill="#14532d">三邊對應等</text>
  <rect x="110" y="46" width="82" height="72" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="151" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">SAS</text>
  <text x="151" y="96" text-anchor="middle" font-size="10.5" fill="#14532d">兩邊一夾角</text>
  <rect x="200" y="46" width="82" height="72" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="241" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">ASA</text>
  <text x="241" y="96" text-anchor="middle" font-size="10.5" fill="#14532d">兩角一夾邊</text>
  <rect x="290" y="46" width="82" height="72" rx="7" fill="#dcfce7" stroke="#16a34a"/>
  <text x="331" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">AAS</text>
  <text x="331" y="96" text-anchor="middle" font-size="10.5" fill="#14532d">兩角一對邊</text>
  <rect x="380" y="46" width="80" height="72" rx="7" fill="#dbeafe" stroke="#2563eb"/>
  <text x="420" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">RHS</text>
  <text x="420" y="96" text-anchor="middle" font-size="10.5" fill="#1e3a8a">直角斜邊股</text>
  <rect x="20" y="134" width="212" height="58" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="126" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">✗ SSA 不保證全等</text>
  <text x="126" y="180" text-anchor="middle" font-size="10.5" fill="#7f1d1d">同弧可交出銳角與鈍角兩解</text>
  <rect x="248" y="134" width="212" height="58" rx="7" fill="#fee2e2" stroke="#dc2626"/>
  <text x="354" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">✗ AAA 不保證全等</text>
  <text x="354" y="180" text-anchor="middle" font-size="10.5" fill="#7f1d1d">三角相等只保證「相似」</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="36" rx="6" fill="#fffbeb" stroke="#d97706"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">全等對應頂點順序必須一致：若 △ABC ≅ △DEF，則 ∠B ＝ ∠E、AC ＝ DF！</text>
  </g>
</svg>`
                },
                {
                  heading: "中垂線、角平分線性質與三角形邊角不等關係",
                  content:
                    "中垂線性質：「線段中垂線上任意一點，到線段兩端點等距離」（PA ＝ PB）；角平分線性質：「角平分線上任意一點，到角的兩邊垂直距離相等」（PD ＝ PE）。在單一三角形中，三邊滿足三角不等式「兩邊之和 ＞ 第三邊 ＞ 兩邊之差」，且邊角滿足「大邊對大角、大角對大邊」（例如 AB ＞ AC ⇔ ∠C ＞ ∠B）。若兩三角形有兩組邊對應相等，則夾角越大，所對第三邊越長（樞紐定理）。",
                  formula: "|a − b| ＜ c ＜ a ＋ b　｜　大邊對大角 ⇔ 大角對大邊",
                  svgCaption: "中垂線等距、角平分線等垂距與大邊對大角圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中垂線與角平分線與邊角不等圖">
  <defs>
    <marker id="jhm8-u5-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">中垂線等距・角平分線等垂距・邊角不等</text>
  <rect x="20" y="46" width="140" height="142" rx="8" fill="#eff6ff" stroke="#2563eb"/>
  <text x="90" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">中垂線性質</text>
  <line x1="42" y1="152" x2="138" y2="152" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="90" y1="80" x2="90" y2="164" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
  <line x1="90" y1="96" x2="42" y2="152" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="90" y1="96" x2="138" y2="152" stroke="#2563eb" stroke-width="1.8"/>
  <text x="90" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">PA ＝ PB</text>
  <rect x="170" y="46" width="140" height="142" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="240" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">角平分線性質</text>
  <line x1="186" y1="154" x2="294" y2="154" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="186" y1="154" x2="274" y2="86" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="186" y1="154" x2="292" y2="118" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3"/>
  <line x1="256" y1="130" x2="256" y2="154" stroke="#059669" stroke-width="1.8"/>
  <line x1="256" y1="130" x2="241" y2="111" stroke="#059669" stroke-width="1.8"/>
  <text x="240" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">到兩邊垂距相等</text>
  <rect x="320" y="46" width="140" height="142" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="390" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">大邊對大角</text>
  <polygon points="338,154 446,154 366,94" fill="#fde68a" stroke="#b45309" stroke-width="1.8"/>
  <text x="390" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">邊越長 ⇔ 對角越大</text>
  <g class="svg-anno">
    <rect x="20" y="204" width="440" height="36" rx="6" fill="#ffffff" stroke="#64748b"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">重要限制：「大邊對大角」必須在「同一個三角形」內才直接成立！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 掌握全等輔助線構造（倍長中線與截長補短），並先修高中正弦定理與餘弦定理。",
              quickCheck: "[超綱延伸] 餘弦定理 c² ＝ a² ＋ b² − 2ab cos C 把畢氏定理推廣到任意三角形；正弦定理 a/sin A ＝ 2R。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 幾何全等進階輔助線：倍長中線與截長補短",
                  content:
                    "拔尖幾何證明題常需主動添畫輔助線構造全等三角形。兩大經典模型：(1)「倍長中線法」：已知 AD 為 △ABC 中線（BD ＝ DC），延長 AD 至 E 使 DE ＝ AD，則 △ABD ≅ △ECD（SAS），可將分散的三邊條件（AB、AC、2AD）集中到 △ACE 中，立刻用三角不等式求中線長度範圍 |AB − AC|/2 ＜ AD ＜ (AB ＋ AC)/2；(2)「截長補短法」：欲證線段和差 a ＋ b ＝ c，可在長邊 c 上截出長度 a，再證剩餘段等於 b。",
                  formula: "中線長範圍：|AB − AC|/2 ＜ AD ＜ (AB ＋ AC)/2",
                  svgCaption: "[超綱延伸] 倍長中線法構造 SAS 全等模型圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="倍長中線法構造全等模型">
  <defs>
    <marker id="jhm8-u5-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 倍長中線法：構造 SAS 全等求中線範圍</text>
  <polygon points="104,58 50,144 196,144" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="104" y1="58" x2="142" y2="230" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5 3"/>
  <line x1="196" y1="144" x2="142" y2="230" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="5 3"/>
  <text x="104" y="50" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">A</text>
  <text x="38" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">B</text>
  <text x="208" y="148" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">C</text>
  <text x="136" y="138" font-size="11" font-weight="700" fill="#dc2626">D</text>
  <text x="142" y="244" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">E</text>
  <rect x="234" y="54" width="224" height="176" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="346" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">倍長中線三步推導</text>
  <text x="248" y="106" font-size="11.5" fill="#334155">1. 延長 AD 至 E 使 DE ＝ AD</text>
  <text x="248" y="132" font-size="11.5" fill="#7c3aed">2. △ABD ≅ △ECD (SAS)</text>
  <text x="248" y="156" font-size="11.5" fill="#1e40af">   ⇒ EC ＝ AB</text>
  <g class="svg-anno">
    <rect x="246" y="172" width="200" height="46" rx="6" fill="#f5f3ff" stroke="#7c3aed"/>
    <text x="346" y="192" text-anchor="middle" font-size="11" font-weight="700" fill="#4c1d95">在 △ACE 中套三角不等式：</text>
    <text x="346" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">|AB−AC| ＜ 2AD ＜ AB＋AC</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 高中解三角形先修：正弦定理與餘弦定理",
                  content:
                    "國中用全等判別知道「給定兩邊一夾角（SAS）就能唯一決定第三邊」，高中則進一步用「餘弦定理」精準算出第三邊長度：c² ＝ a² ＋ b² − 2ab cos C（當 ∠C ＝ 90° 時 cos 90° ＝ 0，正好退化為畢氏定理！）。而「大邊對大角」在高中則被精準量化為「正弦定理」：a/sin A ＝ b/sin B ＝ c/sin C ＝ 2R（R 為外接圓半徑），亦即三邊長之比等於對角正弦值之比。",
                  formula: "c² ＝ a² ＋ b² − 2ab cos C　｜　a / sin A ＝ b / sin B ＝ c / sin C ＝ 2R",
                  svgCaption: "[超綱延伸] 國中全等與高中正餘弦定理對應橋梁圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="國中全等與高中正餘弦定理銜接圖">
  <defs>
    <marker id="jhm8-u5-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 國中幾何 → 高中三角定理無縫銜接</text>
  <rect x="24" y="50" width="174" height="62" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="111" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">國中：大邊對大角</text>
  <text x="111" y="96" text-anchor="middle" font-size="11" fill="#1e3a8a">定性比較邊角大小</text>
  <line x1="198" y1="81" x2="236" y2="81" stroke="#0284c7" stroke-width="2" marker-end="url(#jhm8-u5-m6)"/>
  <rect x="242" y="50" width="214" height="62" rx="8" fill="#ecfdf5" stroke="#059669"/>
  <text x="349" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">高中：正弦定理</text>
  <text x="349" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#047857">a : b : c ＝ sin A : sin B : sin C</text>
  <rect x="24" y="130" width="174" height="62" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="111" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">國中：SAS 與畢氏定理</text>
  <text x="111" y="176" text-anchor="middle" font-size="11" fill="#78350f">直角限定 a² ＋ b² ＝ c²</text>
  <line x1="198" y1="161" x2="236" y2="161" stroke="#0284c7" stroke-width="2" marker-end="url(#jhm8-u5-m6)"/>
  <rect x="242" y="130" width="214" height="62" rx="8" fill="#f5f3ff" stroke="#7c3aed"/>
  <text x="349" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">高中：餘弦定理</text>
  <text x="349" y="176" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">c² ＝ a² ＋ b² − 2ab cos C</text>
  <g class="svg-anno">
    <rect x="24" y="206" width="432" height="34" rx="6" fill="#ffffff" stroke="#64748b"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">特殊角實戰：若 a＝5, b＝8, ∠C＝60°（cos 60°＝1/2），則 c² ＝ 25＋64−40 ＝ 49 ⇒ c ＝ 7！</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "全等判別 SSA 與對應順序陷阱",
              subtitle: "誤用 SSA 證明全等或對應頂點寫錯位置",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["SSA vs. RHS", "看到兩邊一角就直接寫全等", "除非該角是「夾角」(SAS) 或「直角且已知斜邊」(RHS)，否則 SSA 不能證全等"],
                ["ASA vs. AAS", "只要有兩角一邊就全寫 ASA", "邊在兩角之間才是 ASA；邊在其中一角對面則為 AAS"],
                ["跨三角形比邊角", "在兩個不同三角形間直接用大邊對大角", "大邊對大角僅限同一三角形內；兩不同三角形比邊需檢驗是否滿足樞紐定理"]
              ],
              tip: "檢查全等證明時，在圖上用筆標出已知的 S（邊）與 A（角），沿著三角形周界繞一圈讀順序，立刻分辨 SAS 與 SSA！"
            },
            {
              title: "尺規作圖等分次數與中垂線／角平分線混淆",
              subtitle: "到頂點等距與到兩邊等距的幾何意義辨析",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["中垂線 vs. 角平分線", "把「到兩邊等距」誤找成中垂線", "到兩「端點」等距 → 中垂線；到兩「邊（線）」等距 → 角平分線"],
                ["線段分成 3 : 5", "誤以為要做 3 次或 5 次中垂線", "總份數 3 ＋ 5 ＝ 8 ＝ 2³，至少作 3 次中垂線（若總份數非 2ⁿ 無法僅靠中垂線）"],
                ["多邊形內角和公式", "忘記減 2，誤算成 n × 180°", "從一頂點可切成 (n − 2) 個三角形，內角和 ＝ (n − 2) × 180°"]
              ],
              tip: "口訣記憶：「點對點找中垂，邊對邊找角平分」！這也是九年級外心與內心的核心前導觀念。"
            }
          ],
          questions: [
            {
              id: "jh8-2-u2-q1",
              unitId: "jh8-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "正多邊形內外角",
              stem: "若一正 n 邊形的每一個內角都是 150°，則 n 的值為何？",
              options: [
                { label: "A", text: "10" },
                { label: "B", text: "12" },
                { label: "C", text: "15" },
                { label: "D", text: "18" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "每一外角 ＝ 180° − 150° ＝ 30°。",
                  "因凸多邊形外角和恆為 360°，故邊數 n ＝ 360° ÷ 30° ＝ 12。"
                ],
                conceptBasis: "利用「每外角 ＝ 180° − 內角」搭配「外角和 ＝ 360°」可一秒求正多邊形邊數。",
                formula: "n ＝ 360° / (180° − 150°) ＝ 12",
                optionAnalysis: {
                  A: "錯誤：正十邊形內角為 144°。",
                  B: "正確：外角 30°，360° ÷ 30° ＝ 12 邊形。",
                  C: "錯誤：正十五邊形內角為 156°。",
                  D: "錯誤：正十八邊形內角為 160°。"
                }
              }
            },
            {
              id: "jh8-2-u2-q2",
              unitId: "jh8-2-u2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "三角形全等判別",
              stem: "在 △ABC 與 △DEF 中，已知 AB ＝ DE，AC ＝ DF，且 ∠B ＝ ∠E ＝ 50°，則下列敘述何者正確？",
              options: [
                { label: "A", text: "由 SAS 性質可確定 △ABC ≅ △DEF" },
                { label: "B", text: "由 RHS 性質可確定 △ABC ≅ △DEF" },
                { label: "C", text: "此為 SSA 條件，不一定全等" },
                { label: "D", text: "由 AAS 性質可確定 △ABC ≅ △DEF" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "兩已知邊為 AB 與 AC，其夾角應為 ∠A；但題目給的是非夾角 ∠B ＝ 50°。",
                  "構成 SSA（兩邊與一非夾銳角）條件，可能存在銳角與鈍角兩種不同三角形，故不一定全等。"
                ],
                conceptBasis: "SSA（非直角）無法保證兩三角形全等。",
                formula: "∠B 非 AB 與 AC 之夾角 ⇒ SSA 不保證全等",
                optionAnalysis: {
                  A: "錯誤：∠B 不是 AB 與 AC 的夾角，非 SAS。",
                  B: "錯誤：∠B ＝ 50° ≠ 90°，不適用 RHS。",
                  C: "正確：屬於一般銳角 SSA 條件，不一定全等。",
                  D: "錯誤：只已知一組角相等，非 AAS。"
                }
              }
            },
            {
              id: "jh8-2-u2-q3",
              unitId: "jh8-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "中垂線性質與周長轉換",
              stem: "在 △ABC 中，AB ＝ 10，AC ＝ 14，BC ＝ 12。若直線 L 為 AC 的中垂線且交 BC 於 D 點，則 △ABD 的周長為何？",
              options: [
                { label: "A", text: "22" },
                { label: "B", text: "24" },
                { label: "C", text: "26" },
                { label: "D", text: "36" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "因 D 點在 AC 的中垂線上，由中垂線性質得 DA ＝ DC。",
                  "△ABD 的周長 ＝ AB ＋ BD ＋ DA ＝ AB ＋ (BD ＋ DC) ＝ AB ＋ BC。",
                  "代入得 10 ＋ 12 ＝ 22。"
                ],
                conceptBasis: "利用中垂線上任意點到兩端點等距（DA ＝ DC），將折線周長轉化為已知兩邊之和。",
                formula: "周長(△ABD) ＝ AB ＋ BD ＋ DC ＝ AB ＋ BC ＝ 22",
                optionAnalysis: {
                  A: "正確：AB ＋ BC ＝ 10 ＋ 12 ＝ 22。",
                  B: "錯誤：誤算為 AB ＋ AC ＝ 10 ＋ 14 ＝ 24。",
                  C: "錯誤：誤算為 AC ＋ BC ＝ 14 ＋ 12 ＝ 26。",
                  D: "錯誤：算出的是整個 △ABC 的周長 36。"
                }
              }
            },
            {
              id: "jh8-2-u2-q4",
              unitId: "jh8-2-u2",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "角平分線與面積比",
              stem: "在 △ABC 中，∠B ＝ 90°，AD 為 ∠BAC 的角平分線交 BC 於 D 點。已知 AB ＝ 15，AC ＝ 25，BC ＝ 20，則 BD 的長度為何？",
              options: [
                { label: "A", text: "6" },
                { label: "B", text: "7.5" },
                { label: "C", text: "8" },
                { label: "D", text: "12.5" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "過 D 點作 DE ⊥ AC 於 E。因 AD 平分 ∠BAC，由角平分線性質得 DE ＝ DB ＝ x。",
                  "△ABC 面積 ＝ △ABD 面積 ＋ △ACD 面積：",
                  "(1/2) × 15 × 20 ＝ (1/2) × 15 × x ＋ (1/2) × 25 × x ⇒ 300 ＝ 40x ⇒ x ＝ 7.5。"
                ],
                conceptBasis: "角平分線到兩邊等垂距，可利用「總面積＝兩小三角形面積和」建立方程式求解。",
                formula: "(15 ＋ 25) · BD ＝ 15 × 20 ⇒ BD ＝ 7.5",
                optionAnalysis: {
                  A: "錯誤：比例分配計算失誤。",
                  B: "正確：BD ＝ 300 / 40 ＝ 7.5。",
                  C: "錯誤：誤算成 20 × 15 / (15 ＋ 20) 近似值。",
                  D: "錯誤：12.5 為 CD 的長度，非 BD。"
                }
              }
            },
            {
              id: "jh8-2-u2-q5",
              unitId: "jh8-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "倍長中線法 [超綱延伸]",
              stem: "[超綱延伸] 在 △ABC 中，已知 AB ＝ 8，AC ＝ 12，且 AD 為 BC 邊上的中線，則中線 AD 的長度必定介於哪兩個數之間？",
              options: [
                { label: "A", text: "2 ＜ AD ＜ 10" },
                { label: "B", text: "4 ＜ AD ＜ 20" },
                { label: "C", text: "4 ＜ AD ＜ 10" },
                { label: "D", text: "2 ＜ AD ＜ 20" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "延長 AD 至 E 使 DE ＝ AD（倍長中線），連接 CE。",
                  "因 BD ＝ CD、∠ADB ＝ ∠EDC、AD ＝ ED，故 △ABD ≅ △ECD（SAS），得 CE ＝ AB ＝ 8。",
                  "在 △ACE 中套用三角不等式：12 − 8 ＜ AE ＜ 12 ＋ 8 ⇒ 4 ＜ 2AD ＜ 20 ⇒ 2 ＜ AD ＜ 10。"
                ],
                conceptBasis: "[超綱延伸] 倍長中線法構造全等，得中線長範圍 |AB − AC|/2 ＜ AD ＜ (AB ＋ AC)/2。",
                formula: "(12 − 8)/2 ＜ AD ＜ (12 ＋ 8)/2 ⇒ 2 ＜ AD ＜ 10",
                optionAnalysis: {
                  A: "正確：2 ＜ AD ＜ 10。",
                  B: "錯誤：算出的是 2AD（即 AE）的範圍，忘記除以 2。",
                  C: "錯誤：下界忘記除以 2。",
                  D: "錯誤：上界忘記除以 2。"
                }
              }
            },
            {
              id: "jh8-2-u2-q6",
              unitId: "jh8-2-u2",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "餘弦定理先修 [超綱延伸]",
              stem: "[超綱延伸] 在 △ABC 中，已知 AB ＝ 6，AC ＝ 10，且 ∠A ＝ 60°（已知 cos 60° ＝ 1/2），則第三邊 BC 的長度為何？",
              options: [
                { label: "A", text: "2√19" },
                { label: "B", text: "2√34" },
                { label: "C", text: "8" },
                { label: "D", text: "14" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "套用餘弦定理 BC² ＝ AB² ＋ AC² − 2·AB·AC·cos A。",
                  "代入數值：BC² ＝ 6² ＋ 10² − 2 × 6 × 10 × (1/2) ＝ 36 ＋ 100 − 60 ＝ 76。",
                  "開方化簡：BC ＝ √76 ＝ 2√19（亦可由 B 作高至 AC，得兩段 3 與 7，高 3√3，由畢氏定理 √((3√3)² ＋ 7²) ＝ √76 ＝ 2√19）。"
                ],
                conceptBasis: "[超綱延伸] 餘弦定理 c² ＝ a² ＋ b² − 2ab cos C 精準計算 SAS 條件下的第三邊。",
                formula: "BC ＝ √(36 ＋ 100 − 60) ＝ √76 ＝ 2√19",
                optionAnalysis: {
                  A: "正確：√76 ＝ 2√19。",
                  B: "錯誤：誤用畢氏定理直接算 √(6² ＋ 10²) ＝ √136 ＝ 2√34。",
                  C: "錯誤：誤把 10 當斜邊算 √(10² − 6²) ＝ 8。",
                  D: "錯誤：公式減號誤寫成加號，算成 √(136 ＋ 60) ＝ √196 ＝ 14。"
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
          bookLabel: "國中數學",
          track: "部定必修",
          code: "Ch6",
          title: "平行線與四邊形",
          subtitle: "截角性質、平行四邊形判別、矩形／菱形／正方形／梯形中線與面積",
          examTags: ["平行線截角", "平行四邊形判別", "矩形與菱形", "正方形", "梯形兩腰中點連線", "等積變形"],
          summary:
            "本單元由平行線截角性質（同位角、內錯角相等，同側內角互補）切入，完整統整平行四邊形五大判別法、矩形／菱形／正方形的對角線特徵與包含關係、梯形兩腰中點連線與等積變形，並銜接高中瓦里尼翁中點四邊形與平面向量平行概念。",
          seniorBridge: {
            title: "高中銜接：平面向量平行與共線、平行四邊形加法法則",
            desc: "八下平行線與平行四邊形對邊平行相等的性質，直接成為高中平面向量平行（b⃗ ＝ t·a⃗）、向量加法平行四邊形法則與解析幾何的基石。",
            href: "../../math/index.html"
          },
          lessons: {
            basic: {
              focus: "熟練平行線三種截角關係（F、Z、C 字型），以及平行四邊形五大判別條件。",
              quickCheck: "「一組對邊平行，另一組對邊相等」無法保證是平行四邊形（反例：等腰梯形）！",
              keyPoints: [
                {
                  heading: "平行線截角性質與折線輔助線技巧",
                  content:
                    "當兩平行線 L₁ ∥ L₂ 被一直線 M 所截，必產生三組角度關係：(1) 同位角相等（F 字型）；(2) 內錯角相等（Z 字型）；(3) 同側內角互補（相加 180°，C 字型）。反之，只要滿足上述任一條件，即可判定 L₁ ∥ L₂。會考極常考兩平行線間夾著「鋸齒／折線」求角度，解題鐵律是「過每一個轉折點作平行線」，將每個轉角拆解成內錯角或同側內角之和（左開口角和 ＝ 右開口角和）。",
                  formula: "L₁ ∥ L₂ ⇔ 同位角相等 ⇔ 內錯角相等 ⇔ 同側內角和 ＝ 180°",
                  svgCaption: "平行線截角（F/Z/C）與鋸齒折線過轉折點作平行線",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行線截角與折線輔助線圖">
  <defs>
    <marker id="jhm8-u6-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">平行線截角性質與轉折點輔助線技巧</text>
  <line x1="28" y1="78" x2="218" y2="78" stroke="#1e293b" stroke-width="2"/>
  <line x1="28" y1="162" x2="218" y2="162" stroke="#1e293b" stroke-width="2"/>
  <line x1="168" y1="46" x2="86" y2="194" stroke="#2563eb" stroke-width="2"/>
  <text x="42" y="72" font-size="11" font-weight="700" fill="#0f172a">L₁</text>
  <text x="42" y="156" font-size="11" font-weight="700" fill="#0f172a">L₂</text>
  <text x="164" y="96" font-size="11.5" font-weight="700" fill="#dc2626">∠1</text>
  <text x="116" y="154" font-size="11.5" font-weight="700" fill="#dc2626">∠2</text>
  <text x="148" y="154" font-size="11.5" font-weight="700" fill="#059669">∠3</text>
  <line x1="254" y1="78" x2="452" y2="78" stroke="#1e293b" stroke-width="2"/>
  <line x1="254" y1="162" x2="452" y2="162" stroke="#1e293b" stroke-width="2"/>
  <polyline fill="none" stroke="#7c3aed" stroke-width="2.2" points="312,78 386,120 318,162"/>
  <line x1="268" y1="120" x2="442" y2="120" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="396" y="114" font-size="11" font-weight="700" fill="#dc2626">作平行輔助線</text>
  <text x="352" y="138" font-size="11" font-weight="700" fill="#7c3aed">∠P ＝ ∠a ＋ ∠b</text>
  <g class="svg-anno">
    <rect x="24" y="202" width="432" height="38" rx="6" fill="#eff6ff" stroke="#2563eb"/>
    <text x="240" y="225" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">左圖：∠1＝∠2（內錯角），∠1＋∠3＝180°（同側內角）；右圖：轉折角＝內錯角之和</text>
  </g>
</svg>`
                },
                {
                  heading: "平行四邊形性質與五大判別法",
                  content:
                    "平行四邊形具備四大核心性質：兩組對邊平行且相等、兩組對角相等（鄰角互補）、兩條對角線互相平分，且兩對角線將面積切成 4 塊等面積三角形。反之，要證明一四邊形是平行四邊形，只要滿足以下五大判別法之一：(1) 兩組對邊平行；(2) 兩組對邊相等；(3) 一組對邊平行且相等（必為同一組！）；(4) 兩組對角相等；(5) 對角線互相平分。",
                  formula: "判別關鍵：同一組對邊「平行且相等」✔｜不同組「一平行一相等」✗",
                  svgCaption: "平行四邊形對角線平分與等面積四等分圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行四邊形性質與五大判別圖">
  <defs>
    <marker id="jhm8-u6-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">平行四邊形核心性質與五大判別法</text>
  <polygon points="74,64 214,64 176,174 36,174" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
  <line x1="74" y1="64" x2="176" y2="174" stroke="#2563eb" stroke-width="1.6"/>
  <line x1="214" y1="64" x2="36" y2="174" stroke="#2563eb" stroke-width="1.6"/>
  <circle cx="125" cy="119" r="3.5" fill="#dc2626"/>
  <text x="125" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">S</text>
  <text x="125" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">S</text>
  <text x="82" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">S</text>
  <text x="168" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">S</text>
  <rect x="236" y="48" width="222" height="142" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="347" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">五大判別條件</text>
  <text x="250" y="94" font-size="11" fill="#334155">1. 兩組對邊分別平行</text>
  <text x="250" y="114" font-size="11" fill="#334155">2. 兩組對邊分別相等</text>
  <text x="250" y="134" font-size="11" font-weight="700" fill="#dc2626">3. 一組對邊平行且相等</text>
  <text x="250" y="154" font-size="11" fill="#334155">4. 兩組對角分別相等</text>
  <text x="250" y="174" font-size="11" fill="#334155">5. 兩對角線互相平分</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">內部任意點 P 性質：△PAB ＋ △PCD ＝ △PBC ＋ △PDA ＝ (1/2) 平行四邊形面積</text>
  </g>
</svg>`
                }
              ]
            },
            standard: {
              focus: "辨識矩形、菱形、正方形的對角線差異與包含關係，並熟練梯形兩腰中點連線與面積計算。",
              quickCheck: "凡是「對角線互相垂直」的四邊形（菱形、正方形、箏形），面積一律等於「對角線乘積 ÷ 2」。",
              keyPoints: [
                {
                  heading: "特殊四邊形家族包含關係與對角線判別",
                  content:
                    "矩形（長方形）、菱形與正方形都是特殊的平行四邊形，可透過「對角線」一眼區分：(1) 平行四邊形：互相平分；(2) 矩形：互相平分且「等長」；(3) 菱形：互相平分且「互相垂直」（四邊等長，面積 ＝ d₁·d₂/2）；(4) 正方形：同時具備矩形與菱形所有性質（對角線互相垂直、平分且等長）。箏形（鳶形）則有一條對角線垂直平分另一條，但並非平行四邊形。",
                  formula: "正方形 ＝ 矩形 ∩ 菱形　｜　對角線垂直四邊形面積 ＝ (1/2) × d₁ × d₂",
                  svgCaption: "平行四邊形、矩形、菱形與正方形家族集合關係圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="特殊四邊形家族集合關係圖">
  <defs>
    <marker id="jhm8-u6-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">特殊四邊形包含關係與對角線特徵</text>
  <rect x="26" y="42" width="428" height="150" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="240" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">平行四邊形（對角線互相平分）</text>
  <ellipse cx="176" cy="126" rx="116" ry="52" fill="#dbeafe" fill-opacity="0.72" stroke="#2563eb" stroke-width="1.6"/>
  <ellipse cx="304" cy="126" rx="116" ry="52" fill="#dcfce7" fill-opacity="0.72" stroke="#16a34a" stroke-width="1.6"/>
  <text x="118" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">矩形</text>
  <text x="118" y="140" text-anchor="middle" font-size="10.5" fill="#1e3a8a">對角線等長</text>
  <text x="362" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">菱形</text>
  <text x="362" y="140" text-anchor="middle" font-size="10.5" fill="#14532d">對角線垂直</text>
  <text x="240" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">正方形</text>
  <text x="240" y="140" text-anchor="middle" font-size="10.5" fill="#991b1b">等長且垂直</text>
  <g class="svg-anno">
    <rect x="26" y="204" width="428" height="36" rx="6" fill="#fffbeb" stroke="#d97706"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">幾何判別：菱形與箏形對角線皆垂直，面積皆為 (對角線乘積)/2！</text>
  </g>
</svg>`
                },
                {
                  heading: "梯形兩腰中點連線與等積變形",
                  content:
                    "梯形是指「只有一組對邊平行」的四邊形。連接梯形兩腰中點的線段（中線 MN）必平行於上下底，且長度為上下底的平均：MN ＝ (a ＋ b)/2，因此梯形面積可直接寫為「中線長 × 高」。若為等腰梯形，則兩底角相等、兩條對角線等長，常「過上底兩端作高」切成一矩形加兩全等直角三角形求解。此外，在平行線間「同底等高」的三角形面積相等（等積變形），可將梯形對角線切出的左右兩側三角形面積證明必相等！",
                  formula: "梯形中線 MN ＝ (上底 ＋ 下底) / 2　｜　梯形面積 ＝ 中線 × 高",
                  svgCaption: "梯形兩腰中點連線性質與對角線等積三角形圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="梯形中線與等積變形圖">
  <defs>
    <marker id="jhm8-u6-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">梯形兩腰中點連線與對角線等積性質</text>
  <polygon points="78,64 178,64 214,174 42,174" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <line x1="60" y1="119" x2="196" y2="119" stroke="#dc2626" stroke-width="2.2"/>
  <text x="128" y="56" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">上底 a</text>
  <text x="128" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">下底 b</text>
  <text x="128" y="112" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">中線 MN ＝ (a＋b)/2</text>
  <polygon points="292,64 388,64 434,174 252,174" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <line x1="292" y1="64" x2="434" y2="174" stroke="#0f766e" stroke-width="1.6"/>
  <line x1="388" y1="64" x2="252" y2="174" stroke="#0f766e" stroke-width="1.6"/>
  <text x="296" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">S₁</text>
  <text x="388" y="128" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">S₂</text>
  <text x="342" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">左右兩翼等積：S₁ ＝ S₂</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">進階補充：中線被兩對角線截出的中央線段長度 ＝ |b − a| / 2！</text>
  </g>
</svg>`
                }
              ]
            },
            advanced: {
              focus: "[超綱延伸] 掌握中點四邊形（瓦里尼翁定理）判別規律，並先修高中平面向量平行與平行四邊形座標公式。",
              quickCheck: "[超綱延伸] 任意四邊形四邊中點連線必為平行四邊形；原對角線相等⇒變菱形，原對角線垂直⇒變矩形。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 中點四邊形（瓦里尼翁定理）",
                  content:
                    "依序連接「任意四邊形 ABCD」四邊中點所形成的新四邊形 EFGH，稱為中點四邊形。由三角形兩邊中點連線平行第三邊且為其一半可知：EFGH 永遠是平行四邊形，其周長等於原四邊形兩對角線之和（AC ＋ BD），面積恰為原四邊形的一半！更進一步，EFGH 的形狀完全由原四邊形的「兩條對角線」決定：(1) 原對角線相等（矩形、等腰梯形）→ 中點四邊形為菱形；(2) 原對角線垂直（菱形、箏形）→ 中點四邊形為矩形；(3) 等長且垂直（正方形）→ 正方形。",
                  formula: "對角線相等 ⇒ 菱形｜對角線垂直 ⇒ 矩形｜面積 ＝ (1/2) 原面積",
                  svgCaption: "[超綱延伸] 任意四邊形之中點四邊形（瓦里尼翁定理）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="中點四邊形瓦里尼翁定理圖">
  <defs>
    <marker id="jhm8-u6-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 瓦里尼翁定理：四邊中點連線必為平行四邊形</text>
  <polygon points="64,62 194,48 218,176 42,162" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
  <line x1="64" y1="62" x2="218" y2="176" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="194" y1="48" x2="42" y2="162" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4 3"/>
  <polygon points="129,55 206,112 130,169 53,112" fill="#f3e8ff" fill-opacity="0.8" stroke="#7c3aed" stroke-width="2"/>
  <rect x="242" y="48" width="216" height="142" rx="8" fill="#ffffff" stroke="#7c3aed"/>
  <text x="350" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">原對角線 → 中點四邊形</text>
  <text x="254" y="96" font-size="11" fill="#334155">• 任意四邊形 → 平行四邊形</text>
  <text x="254" y="118" font-size="11" fill="#1e40af">• 對角線等長 → 菱形</text>
  <text x="254" y="140" font-size="11" fill="#059669">• 對角線垂直 → 矩形</text>
  <text x="254" y="162" font-size="11" fill="#dc2626">• 等長且垂直 → 正方形</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="36" rx="6" fill="#ecfdf5" stroke="#059669"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#065f46">經典考題：等腰梯形對角線等長，故其中點四邊形必為「菱形」！</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 平行四邊形座標頂點與平面向量平行先修",
                  content:
                    "在直角座標平面上，平行四邊形 ABCD 的兩對角線互相平分，代表對角線 AC 與 BD 的中點重合：((x(A) ＋ x(C))/2, (y(A) ＋ y(C))/2) ＝ ((x(B) ＋ x(D))/2, (y(B) ＋ y(D))/2)，立刻得出高中座標幾何必用公式「對頂點座標相加相等」：A ＋ C ＝ B ＋ D！用高中的平面向量角度來看，即位移向量 AB⃗ ＝ DC⃗（分量相等且平行），是高二平面向量加減與共線判別的核心起點。",
                  formula: "平行四邊形 ABCD 頂點座標：A ＋ C ＝ B ＋ D　｜　AB⃗ ＝ DC⃗",
                  svgCaption: "[超綱延伸] 平行四邊形對頂點座標和相等與向量平行圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平行四邊形座標公式與向量平行圖">
  <defs>
    <marker id="jhm8-u6-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">[超綱延伸] 平行四邊形座標和相等與向量平行</text>
  <polygon points="82,66 206,66 168,166 44,166" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
  <line x1="82" y1="66" x2="200" y2="66" stroke="#dc2626" stroke-width="2.4" marker-end="url(#jhm8-u6-m6)"/>
  <line x1="44" y1="166" x2="162" y2="166" stroke="#dc2626" stroke-width="2.4" marker-end="url(#jhm8-u6-m6)"/>
  <text x="72" y="58" font-size="11.5" font-weight="700" fill="#1e40af">A</text>
  <text x="210" y="58" font-size="11.5" font-weight="700" fill="#1e40af">B</text>
  <text x="174" y="182" font-size="11.5" font-weight="700" fill="#1e40af">C</text>
  <text x="34" y="182" font-size="11.5" font-weight="700" fill="#1e40af">D</text>
  <text x="142" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">AB⃗</text>
  <text x="104" y="184" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">DC⃗</text>
  <rect x="236" y="52" width="222" height="136" rx="8" fill="#ffffff" stroke="#94a3b8"/>
  <text x="347" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">已知三頂點求第四頂點</text>
  <text x="248" y="104" font-size="11.5" fill="#1e40af">• 固定順序 ABCD：</text>
  <text x="248" y="126" font-size="11.5" font-weight="700" fill="#dc2626">  D ＝ A ＋ C − B（唯一解）</text>
  <text x="248" y="152" font-size="11.5" fill="#059669">• 未指定順序時：</text>
  <text x="248" y="174" font-size="11" fill="#065f46">  共有 3 個可能頂點位置！</text>
  <g class="svg-anno">
    <rect x="28" y="204" width="424" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="226" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">高中銜接：兩非零向量 (x₁, y₁) ∥ (x₂, y₂) ⇔ x₁y₂ − x₂y₁ ＝ 0（比例相等）</text>
  </g>
</svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "平行四邊形判別與等腰梯形反例",
              subtitle: "誤把「一組平行、另一組相等」當成平行四邊形",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["AB ∥ CD 且 AD ＝ BC", "誤以為必為平行四邊形", "錯誤！等腰梯形也滿足一組對邊平行、另一組對邊相等"],
                ["對角線相等的四邊形", "誤以為必為矩形", "等腰梯形對角線也等長！須「互相平分且等長」才是矩形"],
                ["對角線互相垂直", "誤以為必為菱形", "箏形與任意兩垂直線段端點連線皆滿足；須「互相垂直平分」才是菱形"]
              ],
              tip: "驗證四邊形判別敘述時，腦中立刻拿「等腰梯形」和「箏形」當反例測試器，八成陷阱立刻破功！"
            },
            {
              title: "梯形中線、面積與平行線同側內角",
              subtitle: "混淆同側內角互補與內錯角相等",
              headers: ["比較項目", "常見迷思／陷阱", "正確觀念與解法"],
              rows: [
                ["同側內角關係", "誤以為兩平行線同側內角相等", "同側內角是「互補（相加 180°）」，內錯角與同位角才相等"],
                ["梯形對角線切出四塊面積", "誤以為四塊面積全相等", "只有「左右兩翼」相等；上下兩塊面積比為 (上底)² : (下底)²"],
                ["未知頂點順序求第四點", "只用 A ＋ C − B 寫出 1 個點", "若題目沒寫死 ABCD 順序，三點可分別輪流當對角頂點，共有 3 解"]
              ],
              tip: "平行四邊形對角線切出 4 塊等面積三角形；梯形對角線則只有左右兩側等面積，切勿混為一談！"
            }
          ],
          questions: [
            {
              id: "jh8-2-u3-q1",
              unitId: "jh8-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "平行線截角與折線",
              stem: "已知直線 L₁ ∥ L₂，一折線夾在兩平行線之間：折線與 L₁ 形成向右上方的銳角 35°，與 L₂ 形成向右下方的銳角 48°，則中間向左開口的轉折角 ∠P 為多少度？",
              options: [
                { label: "A", text: "73°" },
                { label: "B", text: "83°" },
                { label: "C", text: "97°" },
                { label: "D", text: "13°" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "過轉折點 P 作一條直線 L₃ 平行於 L₁ 與 L₂。",
                  "由內錯角相等，∠P 被 L₃ 分為上下兩部分，分別等於 35° 與 48°。",
                  "故 ∠P ＝ 35° ＋ 48° ＝ 83°。"
                ],
                conceptBasis: "過平行線間的轉折點作平行輔助線，將轉折角拆為兩個內錯角之和。",
                formula: "∠P ＝ 35° ＋ 48° ＝ 83°",
                optionAnalysis: {
                  A: "錯誤：加法進位計算失誤。",
                  B: "正確：35° ＋ 48° ＝ 83°。",
                  C: "錯誤：算出的是 ∠P 的補角 180° − 83° ＝ 97°。",
                  D: "錯誤：誤將兩內錯角相減（48° − 35° ＝ 13°）。"
                }
              }
            },
            {
              id: "jh8-2-u3-q2",
              unitId: "jh8-2-u3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "四邊形判別反例",
              stem: "下列哪一個條件「無法」保證四邊形 ABCD 一定是平行四邊形？",
              options: [
                { label: "A", text: "AB ＝ CD 且 AD ＝ BC" },
                { label: "B", text: "AB ∥ CD 且 AB ＝ CD" },
                { label: "C", text: "AB ∥ CD 且 AD ＝ BC" },
                { label: "D", text: "對角線 AC 與 BD 互相平分" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢查各選項是否符合平行四邊形五大判別法。",
                  "選項 C 為「一組對邊平行，另一組對邊相等」，反例為等腰梯形，故無法保證。"
                ],
                conceptBasis: "一組對邊平行且「同一組」對邊相等才能判定為平行四邊形。",
                formula: "AB ∥ CD 且 AD ＝ BC ⇒ 可能為等腰梯形",
                optionAnalysis: {
                  A: "錯誤：兩組對邊相等，必為平行四邊形。",
                  B: "錯誤：同一組對邊平行且相等，必為平行四邊形。",
                  C: "正確：一組平行、另一組相等可能是等腰梯形，無法保證。",
                  D: "錯誤：對角線互相平分，必為平行四邊形。"
                }
              }
            },
            {
              id: "jh8-2-u3-q3",
              unitId: "jh8-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "菱形對角線與周長",
              stem: "已知一菱形的兩條對角線長分別為 12 公分與 16 公分，則此菱形的周長與面積分別為何？",
              options: [
                { label: "A", text: "周長 40 公分，面積 96 平方公分" },
                { label: "B", text: "周長 40 公分，面積 192 平方公分" },
                { label: "C", text: "周長 56 公分，面積 96 平方公分" },
                { label: "D", text: "周長 80 公分，面積 96 平方公分" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "菱形兩對角線互相垂直平分，半對角線長為 6 公分與 8 公分。",
                  "由畢氏定理得邊長 ＝ √(6² ＋ 8²) ＝ 10 公分，故周長 ＝ 4 × 10 ＝ 40 公分。",
                  "面積 ＝ (1/2) × 12 × 16 ＝ 96 平方公分。"
                ],
                conceptBasis: "菱形對角線互相垂直平分，分成四個全等直角三角形；面積 ＝ (1/2)d₁d₂。",
                formula: "邊長 ＝ √(6² ＋ 8²) ＝ 10，面積 ＝ (12 × 16)/2 ＝ 96",
                optionAnalysis: {
                  A: "正確：周長 40 公分，面積 96 平方公分。",
                  B: "錯誤：面積忘記除以 2，算成 12 × 16 ＝ 192。",
                  C: "錯誤：誤將對角線長當邊長算成 2(12 ＋ 16) ＝ 56。",
                  D: "錯誤：未將對角線先除以 2，直接算邊長 √(12² ＋ 16²) ＝ 20 得周長 80。"
                }
              }
            },
            {
              id: "jh8-2-u3-q4",
              unitId: "jh8-2-u3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "等腰梯形與中線",
              stem: "一等腰梯形的上底為 8 公分、下底為 18 公分、腰長為 13 公分，則此梯形的兩腰中點連線長與面積分別為何？",
              options: [
                { label: "A", text: "中線 13 公分，面積 156 平方公分" },
                { label: "B", text: "中線 13 公分，面積 169 平方公分" },
                { label: "C", text: "中線 10 公分，面積 120 平方公分" },
                { label: "D", text: "中線 13 公分，面積 312 平方公分" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "中線長 ＝ (8 ＋ 18) / 2 ＝ 13 公分。",
                  "過上底兩端作高，下底兩側各切出 (18 − 8)/2 ＝ 5 公分，由 5-12-13 畢氏數得高 h ＝ 12 公分。",
                  "梯形面積 ＝ 中線 × 高 ＝ 13 × 12 ＝ 156 平方公分。"
                ],
                conceptBasis: "等腰梯形過上底兩端作高可求高 h，梯形面積 ＝ 中線長 × 高。",
                formula: "中線 ＝ 13，高 ＝ √(13² − 5²) ＝ 12，面積 ＝ 13 × 12 ＝ 156",
                optionAnalysis: {
                  A: "正確：中線 13 公分，高 12 公分，面積 156 平方公分。",
                  B: "錯誤：誤將腰長 13 直接當成高，算成 13 × 13 ＝ 169。",
                  C: "錯誤：將中線誤算成 (18 − 8) ＝ 10。",
                  D: "錯誤：計算 (上底 ＋ 下底) × 高 後忘記除以 2。"
                }
              }
            },
            {
              id: "jh8-2-u3-q5",
              unitId: "jh8-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "瓦里尼翁中點四邊形 [超綱延伸]",
              stem: "[超綱延伸] 若一四邊形 ABCD 的兩條對角線滿足 AC ＝ BD ＝ 14 公分，且 AC 與 BD 不垂直，則依序連接 ABCD 四邊中點所形成的中點四邊形 EFGH 必為下列何者，且其周長為何？",
              options: [
                { label: "A", text: "菱形，周長 28 公分" },
                { label: "B", text: "矩形，周長 28 公分" },
                { label: "C", text: "菱形，周長 14 公分" },
                { label: "D", text: "正方形，周長 28 公分" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "由三角形中點連線性質，EF ＝ GH ＝ (1/2)AC ＝ 7 公分，FG ＝ HE ＝ (1/2)BD ＝ 7 公分。",
                  "四邊皆等長（7 公分）且對角線不垂直，故 EFGH 必為「菱形」（非正方形）。",
                  "周長 ＝ 4 × 7 ＝ 28 公分（等於 AC ＋ BD）。"
                ],
                conceptBasis: "[超綱延伸] 瓦里尼翁定理：原四邊形對角線等長但不垂直 ⇒ 中點四邊形為菱形，周長 ＝ 兩對角線和。",
                formula: "EF ＝ FG ＝ GH ＝ HE ＝ 7 ⇒ 菱形，周長 ＝ 28",
                optionAnalysis: {
                  A: "正確：四邊皆為 7 公分且鄰邊不垂直，為周長 28 公分的菱形。",
                  B: "錯誤：混淆條件；原對角線「垂直」時中點四邊形才是矩形。",
                  C: "錯誤：周長少乘了 2（只算兩邊長之和）。",
                  D: "錯誤：因原對角線不垂直，中點四邊形內角非 90°，不是正方形。"
                }
              }
            },
            {
              id: "jh8-2-u3-q6",
              unitId: "jh8-2-u3",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "平行四邊形座標公式 [超綱延伸]",
              stem: "[超綱延伸] 座標平面上有三點 A(1, 2)、B(5, 3)、C(7, 8)，若四邊形 ABCD 依序為平行四邊形，則頂點 D 的座標為何？",
              options: [
                { label: "A", text: "(3, 7)" },
                { label: "B", text: "(11, 9)" },
                { label: "C", text: "(−1, −3)" },
                { label: "D", text: "(4, 5)" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "因 ABCD 依序為平行四邊形，對角線 AC 與 BD 中點重合，故 A ＋ C ＝ B ＋ D。",
                  "D ＝ A ＋ C − B ＝ (1 ＋ 7 − 5, 2 ＋ 8 − 3) ＝ (3, 7)。"
                ],
                conceptBasis: "[超綱延伸] 平行四邊形 ABCD 對頂點座標和相等：x(A) ＋ x(C) ＝ x(B) ＋ x(D)，y(A) ＋ y(C) ＝ y(B) ＋ y(D)。",
                formula: "D ＝ (1 ＋ 7 − 5, 2 ＋ 8 − 3) ＝ (3, 7)",
                optionAnalysis: {
                  A: "正確：D ＝ (3, 7)，且向量 AB⃗ ＝ (4, 1) ＝ DC⃗。",
                  B: "錯誤：算成 B ＋ C − A ＝ (11, 9)，對應順序為 ABDC。",
                  C: "錯誤：算成 A ＋ B − C ＝ (−1, −3)，對應順序為 ACBD。",
                  D: "錯誤：算出的是對角線 AC 的中點 (4, 5)。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
