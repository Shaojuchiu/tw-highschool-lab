// 台灣高中化學全年級互動學習網 — 高二（選修化學 I～II）資料檔
// 108 課綱至最新分科／學測素養趨勢，採全域掛載以相容本機 file:// 開啟
window.CHEM_DATA_G2 = {
  gradeId: "g2",
  gradeLabel: "高二選修化學 I～II",
  semesters: [
    {
      semesterId: "g2-1",
      semesterLabel: "二上",
      bookTitle: "選修化學 I：物質與能量",
      units: [
        {
          id: "g2-1-u1",
          gradeId: "g2",
          gradeLabel: "高二",
          semesterId: "g2-1",
          semesterLabel: "二上",
          bookLabel: "選修化學 I",
          code: "二上 Ch1",
          title: "化學計量進階與反應熱",
          subtitle: "限量試劑與產率、焓變 ΔH、生成熱與燃燒熱、赫斯定律、鍵能估算",
          examTags: ["分科必考", "選修化學 I", "熱化學計算"],
          summary:
            "掌握限量試劑與百分產率計算，建立熱化學方程式與焓變 ΔH 的狀態函數觀念，並能靈活運用標準生成熱、燃燒熱、赫斯定律與鍵能估算反應熱。",
          lessons: {
            basic: {
              focus: "建立限量試劑判定、焓變符號與熱化學方程式的基本運算規則。",
              keyPoints: [
                {
                  heading: "限量試劑與百分產率",
                  content:
                    "比較各反應物「莫耳數 ÷ 化學計量係數」的比值，比值最小者即為限量試劑，決定理論產量；百分產率為實際產量與理論產量之比值。",
                  formula: "百分產率 (%) = (實際產量 / 理論產量) × 100%",
                  svgCaption: "以莫耳數除以係數判定限量試劑，並由理論產量求百分產率",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="限量試劑與百分產率示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="42" width="210" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="250" y="42" width="210" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="36" y1="184" x2="214" y2="184" stroke="#64748b" stroke-width="1.5"/><rect x="52" y="124" width="44" height="60" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="132" y="94" width="44" height="90" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><line x1="132" y1="124" x2="176" y2="124" stroke="#d97706" stroke-width="1.5" stroke-dasharray="4,3"/><line x1="268" y1="184" x2="444" y2="184" stroke="#64748b" stroke-width="1.5"/><rect x="284" y="84" width="52" height="100" rx="4" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/><rect x="366" y="104" width="52" height="80" rx="4" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><line x1="336" y1="84" x2="430" y2="84" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">N₂ + 3H₂ → 2NH₃：限量試劑與百分產率</text><text x="125" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">步驟 1：比較 n ÷ 係數</text><text x="74" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">1.0 ÷ 1</text><text x="74" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">限量</text><text x="154" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">4.5 ÷ 3</text><text x="154" y="114" text-anchor="middle" font-size="11" fill="#b45309">過量</text><text x="154" y="158" text-anchor="middle" font-size="11" fill="#92400e">耗 3.0</text><text x="74" y="202" text-anchor="middle" font-size="11" fill="#334155">N₂ (1.0)</text><text x="154" y="202" text-anchor="middle" font-size="11" fill="#334155">H₂ (1.5)</text><text x="355" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">步驟 2：產量與產率</text><text x="310" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">34.0 g</text><text x="310" y="156" text-anchor="middle" font-size="11" fill="#047857">100%</text><text x="392" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">27.2 g</text><text x="392" y="156" text-anchor="middle" font-size="11" fill="#6d28d9">80%</text><text x="310" y="202" text-anchor="middle" font-size="11" fill="#334155">理論產量</text><text x="392" y="202" text-anchor="middle" font-size="11" fill="#334155">實際產量</text></g></svg>`
                },
                {
                  heading: "反應熱（焓變 ΔH）與吸放熱判別",
                  content:
                    "定壓下的反應熱等於生成物總焓減去反應物總焓。ΔH < 0 為放熱反應（系統釋熱、環境升溫）；ΔH > 0 為吸熱反應（系統吸熱、環境降溫）。",
                  formula: "ΔH = H(生成物) - H(反應物)",
                  svgCaption: "放熱反應焓降（ΔH<0）與吸熱反應焓升（ΔH>0）能階對比",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="吸熱與放熱反應焓階圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k2-axis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="g2u1-k2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="g2u1-k2-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="38" width="214" height="184" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.4"/><rect x="248" y="38" width="214" height="184" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/><line x1="42" y1="198" x2="42" y2="66" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u1-k2-axis)"/><line x1="42" y1="198" x2="218" y2="198" stroke="#475569" stroke-width="1.5"/><line x1="56" y1="98" x2="122" y2="98" stroke="#2563eb" stroke-width="3"/><line x1="122" y1="98" x2="152" y2="98" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="142" y1="168" x2="208" y2="168" stroke="#059669" stroke-width="3"/><line x1="136" y1="102" x2="136" y2="164" stroke="#dc2626" stroke-width="2.4" marker-end="url(#g2u1-k2-red)"/><line x1="272" y1="198" x2="272" y2="66" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u1-k2-axis)"/><line x1="272" y1="198" x2="448" y2="198" stroke="#475569" stroke-width="1.5"/><line x1="286" y1="168" x2="352" y2="168" stroke="#2563eb" stroke-width="3"/><line x1="352" y1="168" x2="382" y2="168" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="372" y1="98" x2="438" y2="98" stroke="#059669" stroke-width="3"/><line x1="366" y1="164" x2="366" y2="102" stroke="#2563eb" stroke-width="2.4" marker-end="url(#g2u1-k2-blue)"/><text x="32" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">H</text><text x="262" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">H</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">焓變 ΔH = H(生成物) − H(反應物)</text><text x="125" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">放熱反應（ΔH &lt; 0）</text><text x="89" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">反應物</text><text x="175" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">生成物</text><text x="144" y="132" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">釋熱</text><text x="144" y="150" text-anchor="start" font-size="11" fill="#dc2626">環境升溫</text><text x="130" y="214" text-anchor="middle" font-size="11" fill="#64748b">反應進程</text><text x="355" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">吸熱反應（ΔH &gt; 0）</text><text x="319" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">反應物</text><text x="405" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">生成物</text><text x="374" y="132" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">吸熱</text><text x="374" y="150" text-anchor="start" font-size="11" fill="#2563eb">環境降溫</text><text x="360" y="214" text-anchor="middle" font-size="11" fill="#64748b">反應進程</text></g></svg>`
                },
                {
                  heading: "熱化學方程式的四項規則",
                  content:
                    "必須標明各物種的物理狀態（s、l、g、aq）；方程式係數乘以 n 倍時 ΔH 同步乘以 n 倍；方程式逆寫時 ΔH 正負號相反。",
                  formula: "n × [A → B, ΔH] ⇒ nA → nB, nΔH；逆反應：B → A, -ΔH",
                  svgCaption: "熱化學方程式倍乘、逆寫變號與相態改變（l→g）的焓階對照",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="熱化學方程式規則與物態焓階圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="g2u1-k3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u1-k3-amb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#d97706"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="36" y1="214" x2="36" y2="42" stroke="#475569" stroke-width="1.8"/><line x1="56" y1="62" x2="210" y2="62" stroke="#1e293b" stroke-width="2.8"/><line x1="56" y1="196" x2="210" y2="196" stroke="#059669" stroke-width="2.8"/><line x1="252" y1="62" x2="444" y2="62" stroke="#1e293b" stroke-width="2.8"/><line x1="252" y1="146" x2="444" y2="146" stroke="#d97706" stroke-width="2.6" stroke-dasharray="5,3"/><line x1="252" y1="196" x2="444" y2="196" stroke="#059669" stroke-width="2.8"/><line x1="100" y1="66" x2="100" y2="190" stroke="#dc2626" stroke-width="2.2" marker-end="url(#g2u1-k3-red)"/><line x1="168" y1="192" x2="168" y2="68" stroke="#2563eb" stroke-width="2.2" marker-end="url(#g2u1-k3-blue)"/><line x1="304" y1="66" x2="304" y2="141" stroke="#d97706" stroke-width="2.2" marker-end="url(#g2u1-k3-amb)"/><line x1="304" y1="192" x2="304" y2="152" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u1-k3-blue)"/><line x1="398" y1="66" x2="398" y2="190" stroke="#dc2626" stroke-width="2.2" marker-end="url(#g2u1-k3-red)"/><text x="24" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">H</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">係數倍乘、逆寫變號與相態差異</text><text x="133" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">2H₂(g) + O₂(g)</text><text x="133" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2H₂O(l)</text><text x="92" y="132" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">−572</text><text x="176" y="132" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">+572</text><text x="348" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">H₂(g) + ½O₂(g)（係數 ×½）</text><text x="348" y="139" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">H₂O(g)</text><text x="348" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">H₂O(l)</text><text x="296" y="108" text-anchor="end" font-size="11" font-weight="700" fill="#b45309">−242</text><text x="312" y="176" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">+44 汽化</text><text x="406" y="114" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">−286</text><text x="406" y="132" text-anchor="start" font-size="11" fill="#64748b">kJ</text></g></svg>`
                },
                {
                  heading: "標準莫耳生成熱（ΔHf°）與燃燒熱（ΔHc°）",
                  content:
                    "標準狀態（25°C、1 atm）下，由最安定元素生成 1 mol 化合物之焓變為 ΔHf°（最安定元素如 C(石墨)、O2(g) 之 ΔHf° = 0）；1 mol 物質完全燃燒之焓變為 ΔHc°。",
                  formula: "ΔH°rxn = Σ ΔHf°(生成物) - Σ ΔHf°(反應物)",
                  svgCaption: "以最安定元素（ΔHf°=0）為基準線推導生成熱公式：生減反",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="標準莫耳生成熱與反應熱能階圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u1-k4-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="g2u1-k4-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="40" y1="68" x2="444" y2="68" stroke="#475569" stroke-width="2.4" stroke-dasharray="6,4"/><rect x="64" y="116" width="128" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="288" y="176" width="140" height="32" rx="6" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/><line x1="128" y1="72" x2="128" y2="112" stroke="#2563eb" stroke-width="2.2" marker-end="url(#g2u1-k4-blue)"/><line x1="358" y1="72" x2="358" y2="172" stroke="#059669" stroke-width="2.2" marker-end="url(#g2u1-k4-grn)"/><path d="M 192 132 L 236 132 L 236 192 L 284 192" fill="none" stroke="#dc2626" stroke-width="2.4" marker-end="url(#g2u1-k4-red)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">由標準莫耳生成熱求 ΔH°rxn（生減反）</text><text x="242" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">最安定元素基準線（C石墨、O₂、H₂，ΔHf° = 0）</text><text x="128" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">反應物</text><text x="358" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">生成物</text><text x="118" y="96" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">ΣΔHf°(反)</text><text x="368" y="126" text-anchor="start" font-size="11" font-weight="700" fill="#059669">ΣΔHf°(生)</text><text x="244" y="156" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">ΔH°rxn</text><text x="148" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ΔH° = ΣΔHf°(生) − ΣΔHf°(反)</text></g></svg>`
                }
              ],
              quickCheck:
                "限量比「莫耳除係數」取最小；生成熱「生減反」，燃燒熱「反減生」，鍵能「斷減成」！看到石墨與 O2 記得生成熱為 0。"
            },
            standard: {
              focus: "整合赫斯定律的方程式加減策略、鍵能估算與混合物燃燒聯立計算。",
              keyPoints: [
                {
                  heading: "赫斯定律（Hess's Law）",
                  content:
                    "焓是狀態函數，化學反應的總反應熱只取決於始態與末態，與反應途徑或中間步驟無關。可透過將已知熱化學方程式倍乘、逆寫後加總求得未知 ΔH。",
                  formula: "ΔH總 = ΔH1 + ΔH2 + ΔH3 + ...",
                  svgCaption: "赫斯定律路徑循環：始末態相同時，直接路徑與分步路徑總焓變相等",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="赫斯定律能量循環路徑圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k5-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="g2u1-k5-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u1-k5-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="44" y="46" width="166" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="272" y="106" width="174" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><rect x="44" y="182" width="166" height="36" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="2"/><line x1="127" y1="84" x2="127" y2="177" stroke="#dc2626" stroke-width="2.8" marker-end="url(#g2u1-k5-red)"/><path d="M 212 64 Q 359 64 359 102" fill="none" stroke="#2563eb" stroke-width="2.4" marker-end="url(#g2u1-k5-blue)"/><path d="M 359 144 Q 359 200 216 200" fill="none" stroke="#059669" stroke-width="2.4" marker-end="url(#g2u1-k5-grn)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">赫斯定律：ΔH 與反應途徑無關</text><text x="127" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">C(石墨) + O₂(g)</text><text x="359" y="129" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">CO(g) + ½O₂(g)</text><text x="127" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">CO₂(g)</text><text x="118" y="124" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">直接路徑</text><text x="118" y="142" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">ΔH總 = −394</text><text x="322" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">步驟 1：ΔH₁ = −111 kJ</text><text x="334" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">步驟 2：ΔH₂ = −283 kJ</text><text x="334" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">ΔH總 = ΔH₁ + ΔH₂</text></g></svg>`
                },
                {
                  heading: "以莫耳燃燒熱求反應熱",
                  content:
                    "當題目提供反應物與生成物的燃燒熱時，因完全燃燒會得到相同氧化產物（CO2、H2O），經赫斯定律推導可得「反應物燃燒熱總和減去生成物燃燒熱總和」。",
                  formula: "ΔH°rxn = Σ ΔHc°(反應物) - Σ ΔHc°(生成物)",
                  svgCaption: "以相同完全燃燒產物為終點，推得反應熱等於反應物減生成物燃燒熱",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="以莫耳燃燒熱求反應熱循環圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k6-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="g2u1-k6-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u1-k6-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="34" y="54" width="144" height="36" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="302" y="54" width="144" height="36" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="2"/><rect x="144" y="182" width="192" height="36" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><line x1="180" y1="72" x2="296" y2="72" stroke="#1e293b" stroke-width="2.4" marker-end="url(#g2u1-k6-blue)"/><line x1="106" y1="92" x2="206" y2="178" stroke="#dc2626" stroke-width="2.2" marker-end="url(#g2u1-k6-red)"/><line x1="374" y1="92" x2="274" y2="178" stroke="#059669" stroke-width="2.2" marker-end="url(#g2u1-k6-grn)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">以莫耳燃燒熱 ΔHc° 求反應熱（反減生）</text><text x="106" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">反應物 (+ O₂)</text><text x="374" y="77" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">生成物 (+ O₂)</text><text x="240" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">相同燃燒產物 (CO₂ + H₂O)</text><text x="240" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">目標 ΔH°rxn</text><text x="130" y="148" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">ΣΔHc°(反)</text><text x="350" y="148" text-anchor="start" font-size="11" font-weight="700" fill="#059669">ΣΔHc°(生)</text><text x="240" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">ΔH° = ΣΔHc°(反) − ΣΔHc°(生)</text></g></svg>`
                },
                {
                  heading: "利用平均鍵能估算氣相反應熱",
                  content:
                    "化學反應可視為「打斷反應物舊鍵（吸熱）」與「形成生成物新鍵（放熱）」的淨能量變化。因使用平均鍵能且僅適用氣相，結果為估算值。",
                  formula: "ΔH ≈ Σ BE(反應物斷鍵) - Σ BE(生成物成鍵)",
                  svgCaption: "氣相反應熱估算：先斷反應物舊鍵（吸熱＋），再形成生成物新鍵（放熱−）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="斷鍵吸熱與成鍵放熱鍵能計算圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k7-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u1-k7-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="g2u1-k7-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="36" y1="216" x2="36" y2="42" stroke="#475569" stroke-width="1.8"/><line x1="172" y1="58" x2="312" y2="58" stroke="#d97706" stroke-width="3"/><line x1="56" y1="154" x2="178" y2="154" stroke="#2563eb" stroke-width="3"/><line x1="178" y1="154" x2="306" y2="154" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="306" y1="196" x2="444" y2="196" stroke="#059669" stroke-width="3"/><line x1="142" y1="150" x2="196" y2="64" stroke="#2563eb" stroke-width="2.4" marker-end="url(#g2u1-k7-blue)"/><line x1="286" y1="62" x2="342" y2="190" stroke="#059669" stroke-width="2.4" marker-end="url(#g2u1-k7-grn)"/><line x1="242" y1="158" x2="242" y2="192" stroke="#dc2626" stroke-width="2.4" marker-end="url(#g2u1-k7-red)"/><text x="24" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">H</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">鍵能估算：ΔH ≈ ΣBE(斷鍵) − ΣBE(成鍵)</text><text x="242" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">2H(g) + 2Cl(g)（氣態自由原子）</text><text x="116" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">H₂(g) + Cl₂(g)</text><text x="375" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">2HCl(g)</text><text x="148" y="96" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">斷鍵吸熱</text><text x="148" y="114" text-anchor="end" font-size="11" fill="#2563eb">+678 kJ</text><text x="332" y="106" text-anchor="start" font-size="11" font-weight="700" fill="#059669">成鍵放熱</text><text x="332" y="124" text-anchor="start" font-size="11" fill="#059669">−862 kJ</text><text x="250" y="182" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">ΔH = −184 kJ</text></g></svg>`
                }
              ],
              examTrend:
                "近年分科測驗與模考常將「混合烷烴／醇類燃燒放熱」結合二元一次聯立方程式，或考驗鍵能估算與實際 ΔH 差異（涉及液態水汽化熱或共振穩定能）。"
            },
            advanced: {
              focus: "深入探討彈卡計定容反應熱 ΔU 與定壓焓變 ΔH 的換算及共振穩定能。",
              keyPoints: [
                {
                  heading: "多步驟熱化學循環與狀態修正",
                  content:
                    "使用鍵能計算含液態或固態物質的反應熱時，須額外計入昇華熱、汽化熱等相變焓變，先將所有物種轉換至氣相後再進行斷鍵與成鍵能量計算。",
                  formula: "ΔH(g → l) = -ΔHvap；ΔH(s → g) = +ΔHsub",
                  isExtended: false,
                  svgCaption: "含固、液態物質使用鍵能時，須先計入昇華熱與汽化熱轉換至氣相",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鍵能計算相變修正熱化學循環" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k8-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u1-k8-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="g2u1-k8-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="34" y="164" width="144" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="34" y="54" width="144" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="302" y="54" width="144" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="302" y="164" width="144" height="40" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/><line x1="106" y1="162" x2="106" y2="99" stroke="#2563eb" stroke-width="2.2" marker-end="url(#g2u1-k8-arr)"/><line x1="180" y1="74" x2="296" y2="74" stroke="#d97706" stroke-width="2.4" marker-end="url(#g2u1-k8-arr)"/><line x1="374" y1="96" x2="374" y2="159" stroke="#059669" stroke-width="2.2" marker-end="url(#g2u1-k8-grn)"/><line x1="180" y1="184" x2="296" y2="184" stroke="#dc2626" stroke-width="2.6" marker-end="url(#g2u1-k8-red)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">鍵能計算的狀態修正循環</text><text x="106" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">固／液態反應物</text><text x="106" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">全氣態反應物</text><text x="374" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">全氣態生成物</text><text x="374" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">固／液態生成物</text><text x="116" y="134" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">+ΔHsub / +ΔHvap</text><text x="240" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">套用氣相鍵能</text><text x="364" y="134" text-anchor="end" font-size="11" font-weight="700" fill="#059669">−ΔHvap (凝結)</text><text x="240" y="174" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">實際總 ΔH</text></g></svg>`
                },
                {
                  heading: "鍵能推算與苯環共振能",
                  content:
                    "比較假想 1,3,5-環己三烯加氫放熱（3 × 環己烯加氫熱 ≈ -360 kJ/mol）與實際苯加氫放熱（-208 kJ/mol），差值約 152 kJ/mol 即為苯的共振穩定能。",
                  formula: "共振能 = |ΔH理論| - |ΔH實測| ≈ 152 kJ/mol",
                  isExtended: false,
                  svgCaption: "苯實際加氫放熱較假想環己三烯少 152 kJ/mol，即共振穩定能",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="苯環共振穩定能焓階比較圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-k9-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="g2u1-k9-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="g2u1-k9-pur" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="42" y1="212" x2="42" y2="40" stroke="#475569" stroke-width="1.8"/><line x1="68" y1="62" x2="246" y2="62" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="5,3"/><line x1="258" y1="122" x2="420" y2="122" stroke="#059669" stroke-width="3"/><line x1="68" y1="200" x2="420" y2="200" stroke="#1e293b" stroke-width="3"/><line x1="138" y1="66" x2="138" y2="195" stroke="#dc2626" stroke-width="2.2" marker-end="url(#g2u1-k9-red)"/><line x1="340" y1="126" x2="340" y2="195" stroke="#059669" stroke-width="2.2" marker-end="url(#g2u1-k9-grn)"/><line x1="252" y1="66" x2="252" y2="118" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#g2u1-k9-pur)"/><text x="28" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">H</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">苯環加氫焓階與共振穩定能</text><text x="157" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">假想 1,3,5-環己三烯 + 3H₂</text><text x="340" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">實際苯環 C₆H₆ + 3H₂</text><text x="244" y="218" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">環己烷 C₆H₁₂</text><text x="128" y="132" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">理論 −360</text><text x="128" y="150" text-anchor="end" font-size="11" fill="#dc2626">(3 × −120)</text><text x="350" y="164" text-anchor="start" font-size="11" font-weight="700" fill="#059669">實測 −208 kJ</text><text x="262" y="88" text-anchor="start" font-size="11" font-weight="700" fill="#7c3aed">共振能 152 kJ/mol</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "熱力學第一定律：焓變 ΔH 與內能變化 ΔU 之換算",
                  content:
                    "高中課內主要討論定壓反應熱（qP = ΔH），但實驗室彈卡計為定容（qV = ΔU）。對理想氣體參與的反應，兩者相差體積功 Δ(PV) = ΔngRT，課外／大學普化必考此轉換。",
                  formula: "ΔH = ΔU + ΔngRT（Δng 僅計入氣體莫耳數變化，R = 8.314 J/mol·K）",
                  svgCaption: "彈卡計定容測 ΔU，定壓反應則多計氣體體積功 ΔngRT 得 ΔH",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="定容彈卡計 ΔU 與定壓 ΔH 換算示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u1-e1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="26" y="44" width="196" height="174" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><rect x="258" y="44" width="196" height="174" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><rect x="78" y="86" width="92" height="84" rx="6" fill="#dbeafe" stroke="#1e293b" stroke-width="3"/><rect x="310" y="96" width="92" height="74" rx="2" fill="#d1fae5" stroke="#1e293b" stroke-width="2.4"/><rect x="310" y="84" width="92" height="12" fill="#64748b"/><line x1="356" y1="84" x2="356" y2="62" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#g2u1-e1-arr)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">定容 ΔU vs 定壓 ΔH：ΔH = ΔU + ΔngRT</text><text x="124" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">定容彈卡計（ΔV = 0）</text><text x="124" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">剛性密封壁</text><text x="124" y="144" text-anchor="middle" font-size="11" fill="#1e3a8a">無體積功 w=0</text><text x="124" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">qV = ΔU</text><text x="356" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">定壓活塞（P 固定）</text><text x="356" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">可動活塞</text><text x="356" y="150" text-anchor="middle" font-size="11" fill="#065f46">PΔV = ΔngRT</text><text x="356" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">qP = ΔH</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "克希荷夫定律（Kirchhoff's Law）：ΔH 隨溫度的微幅變化",
                  content:
                    "高中通常假設 ΔH 不隨溫度改變，實際上若生成物與反應物之定壓莫耳熱容量總和不同（ΔCp ≠ 0），反應熱會隨溫度線性微調。",
                  formula: "ΔH(T2) = ΔH(T1) + ∫ ΔCp dT ≈ ΔH(T1) + ΔCp(T2 - T1)"
                }
              ]
            }
          },
          confusions: [
            {
              title: "生成熱、燃燒熱與鍵能公式方向對比",
              compareTable: {
                headers: ["計算依據", "反應熱 ΔH 公式", "適用限制與常見陷阱"],
                rows: [
                  ["標準莫耳生成熱 ΔHf°", "Σ ΔHf°(生成物) - Σ ΔHf°(反應物)", "最安定元素（如石墨、O2）為 0；同素異形體（如鑽石、O3）不為 0"],
                  ["標準莫耳燃燒熱 ΔHc°", "Σ ΔHc°(反應物) - Σ ΔHc°(生成物)", "與生成熱方向相反！且必須留意燃燒產物水為液態或氣態"],
                  ["平均鍵能 BE", "Σ BE(反應物斷鍵) - Σ BE(生成物成鍵)", "鍵能皆為正值；僅適用全氣相反應，若有液／固體須先校正相變熱"]
                ]
              },
              trapAlert:
                "學生最常把「鍵能公式」誤寫成「生成物減反應物」，導致算出來的 ΔH 正負號完全相反！請牢記：斷鍵必吸熱（+）、成鍵必放熱（-），故為「斷減成」。"
            },
            {
              title: "標準生成熱定義的四大審核關卡",
              compareTable: {
                headers: ["審核項目", "符合 ΔHf° 定義", "不符合（常見考題陷阱）"],
                rows: [
                  ["生成物係數", "必須剛好為 1 mol 目標化合物", "係數為 2 mol（例如 2H2 + O2 → 2H2O）"],
                  ["反應物種類", "必須全為標準狀態下的元素", "含化合物（例如 CO + 1/2 O2 → CO2）"],
                  ["同素異形體", "必須是最安定形態（C(石墨)、S8(斜方)）", "使用 C(鑽石)、O3(g) 或單原子 O(g)"],
                  ["條件狀態", "25°C、1 atm（或 1 bar）", "未標明相態或物態錯誤（如 H2O(g) vs H2O(l)）"]
                ]
              },
              trapAlert:
                "碳的標準生成熱參考態是「石墨」，氧是「O2(g)」，溴是「Br2(l)」，碘是「I2(s)」，汞是「Hg(l)」，只要反應物不是該室溫最安定相態，該式 ΔH 就不是標準生成熱。"
            }
          ],
          questions: [
            {
              id: "g2-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎",
              stem: "依反應 N2(g) + 3H2(g) → 2NH3(g)，將 28.0 g 氮氣（分子量 28）與 9.0 g 氫氣（分子量 2.0）於適當條件下反應，實際收集到 27.2 g 氨氣（分子量 17）。試問此反應的百分產率為何？",
              options: [
                { label: "A", text: "60%" },
                { label: "B", text: "80%" },
                { label: "C", text: "53.3%" },
                { label: "D", text: "100%" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：換算各反應物莫耳數：n(N2) = 28.0 / 28 = 1.0 mol；n(H2) = 9.0 / 2.0 = 4.5 mol。",
                  "步驟 2：判定限量試劑：N2 與 H2 係數比為 1 : 3，1.0 mol N2 僅需 3.0 mol H2，故 N2 為限量試劑，H2 過量 1.5 mol。",
                  "步驟 3：計算理論產量：由限量試劑 N2 推算，理論生成 NH3 = 2 × 1.0 = 2.0 mol，理論質量 = 2.0 × 17 = 34.0 g。",
                  "步驟 4：計算百分產率 = (27.2 / 34.0) × 100% = 80%。"
                ],
                conceptBasis: "理論產量必由限量試劑決定；百分產率 = (實際產量 / 理論產量) × 100%。",
                optionAnalysis: {
                  A: "錯誤原因：27.2 / 34.0 = 0.80（80%），須實際收集到 20.4 g 才會對應 60% 產率。",
                  B: "正確原因：以限量試劑 N2 算出理論產量 34.0 g，實際 27.2 g 對應產率為 80%。",
                  C: "錯誤原因：誤用過量試劑 H2（4.5 mol）算出錯誤理論產量 51.0 g，導致 27.2 / 51.0 = 53.3%。",
                  D: "錯誤原因：實際產量 27.2 g 小於理論產量 34.0 g，產率不可能為 100%。"
                }
              }
            },
            {
              id: "g2-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "已知熱化學方程式 2H2(g) + O2(g) → 2H2O(l)，ΔH = -572 kJ。下列敘述何者正確？",
              options: [
                { label: "A", text: "此反應為吸熱反應，生成物的總焓高於反應物的總焓" },
                { label: "B", text: "若改寫為 H2(g) + 1/2 O2(g) → H2O(g)，其 ΔH 亦為 -286 kJ" },
                { label: "C", text: "反應 H2O(l) → H2(g) + 1/2 O2(g) 的反應熱 ΔH = +286 kJ" },
                { label: "D", text: "液態水的莫耳生成熱為 -572 kJ/mol" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：原反應 ΔH = -572 kJ < 0，屬於放熱反應，生成物總焓低於反應物。",
                  "步驟 2：將原方程式逆寫並將係數乘以 1/2，可得 H2O(l) → H2(g) + 1/2 O2(g)。",
                  "步驟 3：反應逆向時 ΔH 變號（+572 kJ），係數減半時 ΔH 減半，故 ΔH = +572 × 1/2 = +286 kJ。"
                ],
                conceptBasis: "熱化學方程式逆寫 ΔH 變號、係數倍乘 ΔH 同倍乘；且狀態改變（l → g）會伴隨汽化吸熱。",
                optionAnalysis: {
                  A: "錯誤原因：ΔH < 0 為放熱反應，生成物總焓應低於反應物總焓。",
                  B: "錯誤原因：液態水變為氣態水需吸收汽化熱（約 +44 kJ/mol），故生成 H2O(g) 放出熱量較少，ΔH 約為 -242 kJ 而非 -286 kJ。",
                  C: "正確原因：逆寫變號且係數減半，得 ΔH = +286 kJ。",
                  D: "錯誤原因：莫耳生成熱指生成 1 mol 化合物之焓變，原式生成 2 mol，故液態水莫耳生成熱應為 -286 kJ/mol。"
                }
              }
            },
            {
              id: "g2-1-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "在 25°C、1 atm 標準狀態下，下列哪一個反應式的 ΔH° 等於該生成物的標準莫耳生成熱（ΔHf°）？",
              options: [
                { label: "A", text: "C(石墨, s) + O2(g) → CO2(g)" },
                { label: "B", text: "C(鑽石, s) + O2(g) → CO2(g)" },
                { label: "C", text: "2H2(g) + O2(g) → 2H2O(l)" },
                { label: "D", text: "CO(g) + 1/2 O2(g) → CO2(g)" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：檢核標準莫耳生成熱定義：須由「標準狀態最安定元素」反應生成「1 mol」化合物。",
                  "步驟 2：C(石墨) 與 O2(g) 皆為 25°C、1 atm 下最安定元素形態，且生成物 CO2(g) 係數為 1，完全符合定義。"
                ],
                conceptBasis: "標準莫耳生成熱 ΔHf° 定義：標準狀態下由最安定元素合成 1 mol 化合物的反應熱。",
                optionAnalysis: {
                  A: "正確原因：反應物皆為標準狀態最安定元素，且生成 1 mol CO2(g)。",
                  B: "錯誤原因：碳在標準狀態下的最安定同素異形體為石墨，而非鑽石。",
                  C: "錯誤原因：生成物 H2O(l) 係數為 2 mol，非 1 mol，其 ΔH° 為液態水莫耳生成熱的 2 倍。",
                  D: "錯誤原因：反應物 CO(g) 屬於化合物而非元素，該式為 CO 的莫耳燃燒熱。"
                }
              }
            },
            {
              id: "g2-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "已知 25°C、1 atm 下各物質的標準莫耳生成熱（kJ/mol）為：C3H8(g) = -104、CO2(g) = -394、H2O(l) = -286。試計算丙烷完全燃燒 C3H8(g) + 5O2(g) → 3CO2(g) + 4H2O(l) 的標準莫耳燃燒熱 ΔHc°（kJ/mol）為何？",
              options: [
                { label: "A", text: "-2430" },
                { label: "B", text: "+2222" },
                { label: "C", text: "-576" },
                { label: "D", text: "-2222" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：套用生成熱求反應熱公式：ΔH° = Σ ΔHf°(生成物) - Σ ΔHf°(反應物)，並注意標準元素 O2(g) 之 ΔHf° = 0。",
                  "步驟 2：計算生成物總生成熱 = 3 × (-394) + 4 × (-286) = -1182 + (-1144) = -2326 kJ。",
                  "步驟 3：計算反應物總生成熱 = 1 × (-104) + 5 × 0 = -104 kJ。",
                  "步驟 4：ΔHc° = -2326 - (-104) = -2222 kJ/mol。"
                ],
                conceptBasis: "ΔH°rxn = Σ ΔHf°(生成物) - Σ ΔHf°(反應物)，最安定元素生成熱為 0。",
                optionAnalysis: {
                  A: "錯誤原因：減去負數時未變號，誤算成 -2326 - 104 = -2430。",
                  B: "錯誤原因：公式誤倒反成「反應物減生成物」，導致燃燒反應出現吸熱正號。",
                  C: "錯誤原因：忘記乘以平衡係數 3 與 4，誤算成 -394 - 286 - (-104) = -576。",
                  D: "正確原因：依平衡係數加權後「生減反」精確算得 -2222 kJ/mol。"
                }
              }
            },
            {
              id: "g2-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "已知 25°C、1 atm 下三個熱化學方程式：\n(1) C(石墨) + O2(g) → CO2(g)，ΔH1 = -394 kJ\n(2) H2(g) + 1/2 O2(g) → H2O(l)，ΔH2 = -286 kJ\n(3) C2H4(g) + 3O2(g) → 2CO2(g) + 2H2O(l)，ΔH3 = -1411 kJ\n試求乙烯 C2H4(g) 的標準莫耳生成熱（kJ/mol）為何？",
              options: [
                { label: "A", text: "-51" },
                { label: "B", text: "+51" },
                { label: "C", text: "+731" },
                { label: "D", text: "-2771" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：寫出目標反應式（乙烯莫耳生成熱）：2C(石墨) + 2H2(g) → C2H4(g)。",
                  "步驟 2：運用赫斯定律組合方程式：2 × (1) + 2 × (2) - (3)。",
                  "步驟 3：核對物種消去：左邊 O2 為 2 + 1 - 3 = 0，右邊 CO2 與 H2O 各為 2 - 2 = 0，僅剩 2C(石墨) + 2H2(g) → C2H4(g)。",
                  "步驟 4：計算 ΔH = 2(-394) + 2(-286) - (-1411) = -788 - 572 + 1411 = -1360 + 1411 = +51 kJ/mol。"
                ],
                conceptBasis: "赫斯定律：ΔH 具可加性，亦可視為 ΔH = Σ ΔHc°(反應物) - Σ ΔHc°(生成物)。",
                optionAnalysis: {
                  A: "錯誤原因：正負號顛倒；乙烯之標準莫耳生成熱實際為吸熱（+51 kJ/mol）。",
                  B: "正確原因：由 2ΔH1 + 2ΔH2 - ΔH3 = -1360 + 1411 = +51 kJ/mol。",
                  C: "錯誤原因：忘記將式 (1) 與式 (2) 乘以 2，誤算為 -394 - 286 + 1411 = +731。",
                  D: "錯誤原因：未將式 (3) 逆寫（未減去 ΔH3），誤算為 -1360 - 1411 = -2771。"
                }
              }
            },
            {
              id: "g2-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "已知氣態平均鍵能（kJ/mol）為：H-H = 436、Cl-Cl = 242、H-Cl = 431。試以此鍵能估算反應 H2(g) + Cl2(g) → 2HCl(g) 的反應熱 ΔH（kJ）為何？",
              options: [
                { label: "A", text: "+184" },
                { label: "B", text: "+247" },
                { label: "C", text: "-184" },
                { label: "D", text: "-247" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算反應物斷鍵所需吸收總能量：1 mol H-H + 1 mol Cl-Cl = 436 + 242 = 678 kJ。",
                  "步驟 2：計算生成物成鍵所釋放總能量：2 mol H-Cl = 2 × 431 = 862 kJ。",
                  "步驟 3：ΔH ≈ Σ BE(斷鍵) - Σ BE(成鍵) = 678 - 862 = -184 kJ。"
                ],
                conceptBasis: "鍵能估算反應熱公式：ΔH ≈ Σ BE(反應物斷鍵) - Σ BE(生成物成鍵)。",
                optionAnalysis: {
                  A: "錯誤原因：將鍵能公式誤套成生成熱方向（成鍵減斷鍵），導致符號完全相反。",
                  B: "錯誤原因：忘記生成 2 mol HCl 需乘以 2，誤算 678 - 431 = +247。",
                  C: "正確原因：斷鍵吸熱 678 kJ 減去成鍵放熱 862 kJ，淨放熱 184 kJ（ΔH = -184 kJ）。",
                  D: "錯誤原因：公式方向顛倒且同時忘記 H-Cl 係數乘以 2，誤算 431 - 678 = -247。"
                }
              }
            },
            {
              id: "g2-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "在 25°C、1 atm 下，將 1.00 mol 的甲烷（CH4）與乙烷（C2H6）混合氣體完全燃燒，共放出熱量 1158 kJ。已知 CH4(g) 與 C2H6(g) 的標準莫耳燃燒熱分別為 -890 kJ/mol 與 -1560 kJ/mol，試求原混合氣體中甲烷的莫耳分率為何？",
              options: [
                { label: "A", text: "0.60" },
                { label: "B", text: "0.40" },
                { label: "C", text: "0.50" },
                { label: "D", text: "0.75" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：設混合氣體中 CH4 為 x mol，則 C2H6 為 (1.00 - x) mol。",
                  "步驟 2：依燃燒總放熱量列式：890x + 1560(1.00 - x) = 1158。",
                  "步驟 3：展開化簡：1560 - 670x = 1158 ⇒ 670x = 402 ⇒ x = 0.60 mol。",
                  "步驟 4：因總莫耳數為 1.00 mol，故甲烷的莫耳分率 X(CH4) = 0.60 / 1.00 = 0.60。"
                ],
                conceptBasis: "混合物總反應熱具加和性：Q總 = n1|ΔHc1| + n2|ΔHc2|。",
                optionAnalysis: {
                  A: "正確原因：解聯立式得 CH4 為 0.60 mol，驗算 890×0.60 + 1560×0.40 = 534 + 624 = 1158 kJ 完全吻合。",
                  B: "錯誤原因：0.40 為乙烷（C2H6）的莫耳分率，題目所求為甲烷。",
                  C: "錯誤原因：若各半（0.50），總放熱應為 (890 + 1560)/2 = 1225 kJ，大於 1158 kJ。",
                  D: "錯誤原因：若甲烷為 0.75，總放熱為 890×0.75 + 1560×0.25 = 1057.5 kJ，與題意不符。"
                }
              }
            },
            {
              id: "g2-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科深化",
              stem: "[超綱延伸] 在 298 K 下，利用彈卡計（定容熱量計）測得 1 mol 固態萘 C10H8(s) 完全燃燒生成 CO2(g) 與 H2O(l) 的定容反應熱 qV = ΔU = -5150 kJ/mol。已知定壓焓變與內能變化之關係為 ΔH = ΔU + ΔngRT（R = 8.314 J/mol·K），試估算該反應在 298 K 下的 ΔH 約為多少 kJ/mol？",
              options: [
                { label: "A", text: "-5145" },
                { label: "B", text: "-5150" },
                { label: "C", text: "-5160" },
                { label: "D", text: "-5155" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：寫出平衡燃燒方程式：C10H8(s) + 12O2(g) → 10CO2(g) + 4H2O(l)。",
                  "步驟 2：計算氣體莫耳數變化 Δng（僅計氣態物種，固體與液態水不計）：Δng = 10 - 12 = -2 mol。",
                  "步驟 3：計算 ΔngRT = (-2) × 8.314 × 298 J ≈ -4955 J ≈ -5.0 kJ/mol。",
                  "步驟 4：代入 ΔH = ΔU + ΔngRT = -5150 + (-5.0) = -5155 kJ/mol。"
                ],
                conceptBasis: "定容反應熱為 ΔU，定壓反應熱為 ΔH，兩者關係 ΔH = ΔU + ΔngRT。",
                optionAnalysis: {
                  A: "錯誤原因：誤將液態水計入氣體（Δng = 14 - 12 = +2）或把 Δng 正負號搞反，算得 -5150 + 5 = -5145。",
                  B: "錯誤原因：忽略氣體莫耳數變化所做的體積功，誤認 ΔH = ΔU。",
                  C: "錯誤原因：錯算 Δng = -4，導致多扣了 5 kJ。",
                  D: "正確原因：氣體減少 2 mol（Δng = -2），ΔngRT ≈ -5.0 kJ/mol，故 ΔH ≈ -5155 kJ/mol。"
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
          bookLabel: "選修化學 I",
          code: "二上 Ch2",
          title: "氣體性質與理想氣體",
          subtitle: "氣體定律、理想氣體方程式、道耳頓分壓定律、氣體動力論、格銳目擴散",
          examTags: ["分科必考", "選修化學 I", "氣體計算"],
          summary:
            "統整波以耳、查理、亞佛加厥定律至理想氣體方程式 PV = nRT，熟練道耳頓分壓、排水集氣校正、氣體動力論速率與格銳目擴散計算。",
          lessons: {
            basic: {
              focus: "熟記氣體狀態變數換算、PV = nRT 變形與道耳頓分壓定律。",
              keyPoints: [
                {
                  heading: "理想氣體方程式與密度／分子量變形",
                  content:
                    "溫度必須換算為凱氏溫標（K = °C + 273）。使用 atm 與 L 時，氣體常數 R = 0.082 atm·L/(mol·K)；涉及能量（J）時取 R = 8.314 J/(mol·K)。",
                  formula: "PV = nRT = (w/M)RT ⇒ PM = dRT",
                  svgCaption: "理想氣體 P-V 等溫雙曲線與 V-T 等壓直線延伸至絕對零度",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="理想氣體 PV 與 VT 關係曲線組" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u2-k1-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="16" y="38" width="216" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="248" y="38" width="216" height="186" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="46" y1="196" x2="46" y2="68" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u2-k1-ax)"/><line x1="46" y1="196" x2="216" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u2-k1-ax)"/><path d="M 62 92 Q 86 160 198 184" fill="none" stroke="#2563eb" stroke-width="2.4"/><path d="M 86 78 Q 112 138 206 164" fill="none" stroke="#dc2626" stroke-width="2.4"/><line x1="360" y1="196" x2="360" y2="68" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u2-k1-ax)"/><line x1="262" y1="196" x2="452" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u2-k1-ax)"/><line x1="278" y1="196" x2="360" y2="128" stroke="#059669" stroke-width="1.8" stroke-dasharray="4,3"/><line x1="360" y1="128" x2="432" y2="68" stroke="#059669" stroke-width="2.4"/><line x1="278" y1="196" x2="360" y2="156" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4,3"/><line x1="360" y1="156" x2="442" y2="116" stroke="#7c3aed" stroke-width="2.4"/><circle cx="278" cy="196" r="3.5" fill="#dc2626"/><text x="34" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">P</text><text x="220" y="200" text-anchor="start" font-size="11" font-weight="700" fill="#475569">V</text><text x="348" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">V</text><text x="454" y="190" text-anchor="end" font-size="11" font-weight="700" fill="#475569">t(°C)</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">理想氣體 P-V 等溫線與 V-T 等壓線</text><text x="124" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">等溫雙曲線（PV = 定值）</text><text x="166" y="114" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">T₂（高溫）</text><text x="108" y="178" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">T₁（低溫）</text><text x="356" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">等壓直線（V ∝ T）</text><text x="434" y="88" text-anchor="end" font-size="11" font-weight="700" fill="#059669">P₁ 較低</text><text x="444" y="136" text-anchor="end" font-size="11" font-weight="700" fill="#7c3aed">P₂ 較高</text><text x="292" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">−273.15°C</text><text x="360" y="214" text-anchor="middle" font-size="11" fill="#475569">0°C</text></g></svg>`
                },
                {
                  heading: "道耳頓分壓定律（Dalton's Law）",
                  content:
                    "互不反應的混合理想氣體，其總壓等於各成分氣體分壓總和；單一氣體分壓與其莫耳分率成正比。",
                  formula: "P總 = P1 + P2 + ...；Pi = Xi × P總",
                  svgCaption: "道耳頓分壓定律：混合總壓為各成分分壓之和，分壓正比於莫耳分率",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="道耳頓分壓定律示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="26" y="64" width="110" height="114" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><rect x="180" y="64" width="110" height="114" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><rect x="338" y="64" width="116" height="114" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.2"/><circle cx="56" cy="96" r="6" fill="#2563eb"/><circle cx="102" cy="90" r="6" fill="#2563eb"/><circle cx="78" cy="126" r="6" fill="#2563eb"/><circle cx="50" cy="152" r="6" fill="#2563eb"/><circle cx="108" cy="148" r="6" fill="#2563eb"/><circle cx="82" cy="158" r="6" fill="#2563eb"/><circle cx="212" cy="98" r="6" fill="#dc2626"/><circle cx="256" cy="108" r="6" fill="#dc2626"/><circle cx="220" cy="146" r="6" fill="#dc2626"/><circle cx="262" cy="152" r="6" fill="#dc2626"/><circle cx="362" cy="92" r="5.5" fill="#2563eb"/><circle cx="408" cy="88" r="5.5" fill="#2563eb"/><circle cx="384" cy="118" r="5.5" fill="#2563eb"/><circle cx="356" cy="146" r="5.5" fill="#2563eb"/><circle cx="428" cy="138" r="5.5" fill="#2563eb"/><circle cx="394" cy="158" r="5.5" fill="#2563eb"/><circle cx="382" cy="94" r="5.5" fill="#dc2626"/><circle cx="430" cy="104" r="5.5" fill="#dc2626"/><circle cx="364" cy="126" r="5.5" fill="#dc2626"/><circle cx="412" cy="152" r="5.5" fill="#dc2626"/><text x="158" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">+</text><text x="314" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">=</text><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">道耳頓分壓定律（同溫同容混合）</text><text x="81" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">N₂（0.3 mol）</text><text x="235" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">O₂（0.2 mol）</text><text x="396" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">混合氣體（0.5 mol）</text><text x="81" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">P₁ = 1.5 atm</text><text x="81" y="216" text-anchor="middle" font-size="11" fill="#475569">X₁ = 0.60</text><text x="235" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">P₂ = 1.0 atm</text><text x="235" y="216" text-anchor="middle" font-size="11" fill="#475569">X₂ = 0.40</text><text x="396" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">P總 = 2.5 atm</text><text x="396" y="216" text-anchor="middle" font-size="11" fill="#475569">Pi = Xi × P總</text></g></svg>`
                },
                {
                  heading: "氣體動力論：平均動能與方均根速率",
                  content:
                    "理想氣體分子平均動能只與絕對溫度 T 成正比，與氣體種類無關；方均根速率則與 √(T/M) 成正比，分子量越小跑越快。",
                  formula: "Ek(每莫耳) = (3/2)RT；urms = √(3RT / M)",
                  svgCaption: "同溫下理想氣體平均動能相等，較輕分子方均根速率較快",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氣體動力論平均動能與方均根速率對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u2-k3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u2-k3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="22" y="46" width="204" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="246" y="46" width="212" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><polygon points="124,174 108,198 140,198" fill="#94a3b8"/><line x1="56" y1="150" x2="192" y2="150" stroke="#334155" stroke-width="3"/><circle cx="78" cy="132" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="170" cy="128" r="18" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle cx="282" cy="112" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><line x1="296" y1="112" x2="432" y2="112" stroke="#2563eb" stroke-width="3" marker-end="url(#g2u2-k3-blue)"/><circle cx="282" cy="172" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><line x1="302" y1="172" x2="368" y2="172" stroke="#dc2626" stroke-width="3" marker-end="url(#g2u2-k3-red)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">同溫下 He (M=4) 與 CH₄ (M=16) 運動比較</text><text x="124" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">平均動能 Ek = (3/2)RT</text><text x="78" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">He</text><text x="170" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">CH₄</text><text x="124" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">同溫完全相等（1 : 1）</text><text x="352" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">方均根速率 urms ∝ 1/√M</text><text x="364" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">He：速率 2 倍（輕跑快）</text><text x="364" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">CH₄：速率 1 倍</text><text x="352" y="204" text-anchor="middle" font-size="11" fill="#475569">√(16 / 4) = 2 : 1</text></g></svg>`
                },
                {
                  heading: "格銳目擴散與逸散定律（Graham's Law）",
                  content:
                    "同溫同壓下，氣體的擴散（或逸散）速率與其分子量（或密度）的平方根成反比。",
                  formula: "r1 / r2 = √(M2 / M1) = √(d2 / d1)",
                  svgCaption: "格銳目擴散定律：較輕的 NH₃ 擴散較快，白煙環靠近較重的 HCl 端",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NH3與HCl玻璃管擴散白煙環實驗圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u2-k4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u2-k4-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="44" y="96" width="392" height="44" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2.2"/><rect x="46" y="100" width="22" height="36" rx="4" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.4"/><rect x="412" y="100" width="22" height="36" rx="4" fill="#fecaca" stroke="#dc2626" stroke-width="1.4"/><rect x="266" y="98" width="12" height="40" fill="#e2e8f0" stroke="#64748b" stroke-width="1.4"/><line x1="78" y1="118" x2="256" y2="118" stroke="#2563eb" stroke-width="2.6" marker-end="url(#g2u2-k4-blue)"/><line x1="402" y1="118" x2="288" y2="118" stroke="#dc2626" stroke-width="2.6" marker-end="url(#g2u2-k4-red)"/><line x1="68" y1="158" x2="272" y2="158" stroke="#2563eb" stroke-width="1.6"/><line x1="272" y1="158" x2="412" y2="158" stroke="#dc2626" stroke-width="1.6"/><line x1="272" y1="146" x2="272" y2="168" stroke="#475569" stroke-width="1.5"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">格銳目擴散實驗：100 cm 玻璃管白煙環</text><text x="72" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">濃氨水 NH₃</text><text x="72" y="88" text-anchor="middle" font-size="11" fill="#475569">M = 17（較輕）</text><text x="408" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">濃鹽酸 HCl</text><text x="408" y="88" text-anchor="middle" font-size="11" fill="#475569">M = 36.5（較重）</text><text x="272" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">NH₄Cl(s) 白煙環</text><text x="170" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">約 59 cm（擴散快）</text><text x="342" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">約 41 cm</text><text x="240" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">d(NH₃) : d(HCl) = √(36.5 / 17) ≈ 1.47 : 1</text></g></svg>`
                }
              ],
              quickCheck:
                "算氣體必轉 K（+273）；同溫平均動能「人人平等」，速率與擴散看「分子量倒數開根號」！"
            },
            standard: {
              focus: "處理連通球混合、排水集氣蒸氣壓校正及反應性氣體混合的最終壓力計算。",
              keyPoints: [
                {
                  heading: "連通球（抽開活栓）混合模型",
                  content:
                    "定溫下兩容器連通且氣體不反應時，總體積為兩球相加，各氣體依波以耳定律分別稀釋，亦可用 PV 守恆直接求總壓。",
                  formula: "P總 = (P1V1 + P2V2) / (V1 + V2)",
                  svgCaption: "連通球抽開活栓前後：各氣體膨脹至總體積，依 PV 守恆求平衡總壓",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="道耳頓分壓連通閥前後混合示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u2-k5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><circle cx="118" cy="84" r="34" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="298" cy="84" r="40" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><line x1="152" y1="84" x2="258" y2="84" stroke="#475569" stroke-width="4"/><rect x="198" y="72" width="14" height="24" rx="2" fill="#dc2626"/><line x1="205" y1="108" x2="205" y2="140" stroke="#475569" stroke-width="2.2" marker-end="url(#g2u2-k5-arr)"/><circle cx="118" cy="184" r="34" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><circle cx="298" cy="184" r="40" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><line x1="152" y1="184" x2="258" y2="184" stroke="#7c3aed" stroke-width="4"/><rect x="193" y="178" width="24" height="12" rx="2" fill="#059669"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">連通球混合：P總 = (P₁V₁ + P₂V₂) / (V₁ + V₂)</text><text x="118" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">N₂</text><text x="118" y="96" text-anchor="middle" font-size="11" fill="#1d4ed8">2 L, 3 atm</text><text x="298" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Ar</text><text x="298" y="96" text-anchor="middle" font-size="11" fill="#b45309">3 L, 2 atm</text><text x="205" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">活栓關閉</text><text x="410" y="78" text-anchor="middle" font-size="11" fill="#334155">總 PV =</text><text x="410" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">6 + 6 = 12</text><text x="118" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">V總 = 5 L</text><text x="118" y="198" text-anchor="middle" font-size="11" fill="#6d28d9">均勻混合</text><text x="298" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">P(N₂)=1.2</text><text x="298" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">P(Ar)=1.2</text><text x="205" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">打開活栓</text><text x="410" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">P總 = 12 / 5</text><text x="410" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">= 2.4 atm</text></g></svg>`
                },
                {
                  heading: "排水集氣法的飽和蒸氣壓修正",
                  content:
                    "透過排水集氣收集到的氣體必混有水蒸氣。當瓶內水面與水槽水面等高時，瓶內總壓等於大氣壓，乾燥氣體分壓須扣除該溫度下水的飽和蒸氣壓。",
                  formula: "P乾燥氣體 = P大氣 - P飽和H2O（當內外水面等高）",
                  svgCaption: "排水集氣內外水面等高時，乾燥氣體分壓須扣除該溫度水的飽和蒸氣壓",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="排水集氣法飽和蒸氣壓校正圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u2-k6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="44" y="148" width="220" height="68" fill="#dbeafe" stroke="#475569" stroke-width="2"/><rect x="96" y="54" width="116" height="148" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2.4"/><rect x="98" y="148" width="112" height="52" fill="#bfdbfe"/><line x1="44" y1="148" x2="264" y2="148" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/><line x1="68" y1="108" x2="68" y2="142" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u2-k6-arr)"/><circle cx="132" cy="92" r="5" fill="#059669"/><circle cx="176" cy="108" r="5" fill="#059669"/><circle cx="152" cy="78" r="5" fill="#059669"/><circle cx="122" cy="122" r="5" fill="#dc2626"/><circle cx="164" cy="128" r="5" fill="#dc2626"/><rect x="284" y="64" width="176" height="136" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">排水集氣法：飽和蒸氣壓修正</text><text x="68" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">P大氣</text><text x="154" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">內外水面等高</text><text x="372" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">瓶內氣體組成</text><text x="300" y="114" text-anchor="start" font-size="11" font-weight="700" fill="#059669">● 乾燥目標氣體 P氣</text><text x="300" y="136" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">● 水蒸氣 P飽和H₂O</text><text x="372" y="164" text-anchor="middle" font-size="11" fill="#334155">P內 = P氣 + P水 = P大氣</text><text x="372" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">P氣 = P大氣 − P飽和H₂O</text></g></svg>`
                },
                {
                  heading: "反應性氣體混合（限量試劑結合 PV）",
                  content:
                    "定溫下 PV ∝ n。若混合氣體會發生反應（如 NH3 + HCl → NH4Cl(s) 或 2NO + O2 → 2NO2），須先用各氣體的 PV 值找出限量試劑與剩餘／生成氣體的 PV 總和，最後再除以總體積得最終壓力。",
                  formula: "P末 = Σ(反應後氣體之 PV) / V總",
                  svgCaption: "反應性氣體混合：先以 PV 值判定限量，固體產物不貢獻最終氣壓",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="反應性氣體混合PV限量計算圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u2-k7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="24" y="54" width="184" height="158" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><rect x="272" y="54" width="184" height="158" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><line x1="216" y1="132" x2="264" y2="132" stroke="#475569" stroke-width="2.6" marker-end="url(#g2u2-k7-arr)"/><rect x="44" y="96" width="60" height="72" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="128" y="96" width="60" height="72" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><rect x="296" y="96" width="136" height="72" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><rect x="304" y="150" width="120" height="16" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">NH₃(g) + HCl(g) → NH₄Cl(s) 氣壓計算</text><text x="116" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">反應前（定溫 PV ∝ n）</text><text x="74" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">NH₃</text><text x="74" y="144" text-anchor="middle" font-size="11" fill="#1d4ed8">PV = 6</text><text x="158" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">HCl</text><text x="158" y="144" text-anchor="middle" font-size="11" fill="#b91c1c">PV = 4</text><text x="116" y="194" text-anchor="middle" font-size="11" fill="#dc2626">HCl 限量（消耗 4）</text><text x="364" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">反應後（V總 = 5 L）</text><text x="364" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">剩餘 NH₃(g)</text><text x="364" y="138" text-anchor="middle" font-size="11" fill="#6d28d9">剩 PV = 6 − 4 = 2</text><text x="364" y="162" text-anchor="middle" font-size="11" fill="#475569">NH₄Cl(s) 固體無氣壓</text><text x="364" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">P末 = 2 / 5 = 0.4 atm</text></g></svg>`
                }
              ],
              examTrend:
                "近年分科測驗極愛將「連通球＋化學反應」或「NH3/HCl 玻璃管擴散相遇位置」包裝成實驗探究題，並搭配水銀柱液面高度差（mmHg）測壓。"
            },
            advanced: {
              focus: "理解馬克士威-波茲曼速率分布曲線與真實氣體偏離理想行為的微觀機制。",
              keyPoints: [
                {
                  heading: "馬克士威-波茲曼速率分布曲線",
                  content:
                    "曲線下面積代表總分子數（定值）。升高溫度或換成較輕氣體時，峰值向高速率右移且峰值高度下降、分布變寬，高能量分子比例大幅增加。",
                  formula: "最可能速率 vp < 平均速率 vavg < 方均根速率 urms",
                  isExtended: false,
                  svgCaption: "馬克士威-波茲曼速率分布：高溫峰值右移變寬，曲線下面積守恆",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="馬克士威波茲曼速率分布曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u2-k8-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="54" y1="196" x2="54" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u2-k8-ax)"/><line x1="54" y1="196" x2="452" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u2-k8-ax)"/><path d="M 54 196 C 92 194, 114 66, 152 66 C 192 66, 224 186, 330 195" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M 54 196 C 118 194, 174 112, 232 112 C 292 112, 344 182, 434 194" fill="none" stroke="#dc2626" stroke-width="2.6"/><line x1="152" y1="66" x2="152" y2="196" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="232" y1="112" x2="232" y2="196" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="262" y1="120" x2="262" y2="196" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="292" y1="138" x2="292" y2="196" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3,3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">馬克士威-波茲曼速率分布曲線（T₂ &gt; T₁）</text><text x="44" y="62" text-anchor="end" font-size="11" fill="#475569">分子</text><text x="44" y="80" text-anchor="end" font-size="11" fill="#475569">比例</text><text x="448" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">分子速率 v</text><text x="152" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">T₁（低溫：窄高）</text><text x="284" y="96" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">T₂（高溫：右移變寬）</text><text x="284" y="114" text-anchor="start" font-size="11" fill="#475569">曲線下面積相等</text><text x="232" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">vp</text><text x="262" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">vavg</text><text x="296" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">urms</text></g></svg>`
                },
                {
                  heading: "真實氣體趨近理想氣體的條件",
                  content:
                    "高溫（動能大，克服分子間引力）且低壓（體積大，分子本身體積可忽略）時，真實氣體最接近理想氣體；非極性小分子（如 He、H2）最接近理想行為。",
                  formula: "理想氣體極限：T → ∞，P → 0 時 Z = PV/(nRT) → 1",
                  isExtended: false,
                  svgCaption: "高溫低壓下分子間距大且動能高，真實氣體最趨近理想氣體",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真實氣體趨近理想氣體微觀條件對比" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="24" y="58" width="198" height="122" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="2"/><rect x="258" y="58" width="198" height="122" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle cx="62" cy="92" r="5" fill="#059669"/><circle cx="176" cy="86" r="5" fill="#059669"/><circle cx="118" cy="144" r="5" fill="#059669"/><circle cx="188" cy="154" r="5" fill="#059669"/><circle cx="292" cy="92" r="10" fill="#dc2626"/><circle cx="322" cy="100" r="10" fill="#dc2626"/><circle cx="358" cy="94" r="10" fill="#dc2626"/><circle cx="394" cy="104" r="10" fill="#dc2626"/><circle cx="304" cy="134" r="10" fill="#dc2626"/><circle cx="342" cy="142" r="10" fill="#dc2626"/><circle cx="380" cy="140" r="10" fill="#dc2626"/><circle cx="420" cy="128" r="10" fill="#dc2626"/><line x1="302" y1="95" x2="312" y2="98" stroke="#7f1d1d" stroke-width="1.5" stroke-dasharray="2,2"/><line x1="332" y1="98" x2="348" y2="95" stroke="#7f1d1d" stroke-width="1.5" stroke-dasharray="2,2"/><line x1="314" y1="136" x2="332" y2="140" stroke="#7f1d1d" stroke-width="1.5" stroke-dasharray="2,2"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">真實氣體偏離與趨近理想之微觀機制</text><text x="123" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">高溫、低壓（近理想 Z ≈ 1）</text><text x="357" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">低溫、高壓（顯著偏離）</text><text x="123" y="200" text-anchor="middle" font-size="11" fill="#065f46">體積佔比可忽略</text><text x="123" y="218" text-anchor="middle" font-size="11" fill="#065f46">動能大克服分子引力</text><text x="357" y="200" text-anchor="middle" font-size="11" fill="#991b1b">分子自身體積不可忽略</text><text x="357" y="218" text-anchor="middle" font-size="11" fill="#991b1b">分子間引力顯著（易液化）</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "凡得瓦方程式（van der Waals Equation）與壓縮因子 Z",
                  content:
                    "課內僅定性說明真實氣體偏差原因，大學普化以凡得瓦方程式定量修正：壓力項加 an²/V² 補償分子間引力（a 越大引力越強），體積項減 nb 扣除分子自身體積。中壓時引力主導使 Z < 1，極高壓時體積主導使 Z > 1。",
                  formula: "(P + an²/V²)(V - nb) = nRT；Z = PV / (nRT)",
                  svgCaption: "凡得瓦壓縮因子 Z-P 曲線：中壓引力使 Z<1，極高壓體積使 Z>1",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真實氣體壓縮因子Z對P曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u2-e1-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="60" y1="206" x2="60" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u2-e1-ax)"/><line x1="60" y1="206" x2="452" y2="206" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u2-e1-ax)"/><line x1="60" y1="128" x2="444" y2="128" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,4"/><path d="M 60 128 Q 220 118 420 96" fill="none" stroke="#059669" stroke-width="2.4"/><path d="M 60 128 C 122 162, 198 164, 272 128 C 330 100, 380 78, 424 56" fill="none" stroke="#2563eb" stroke-width="2.4"/><path d="M 60 128 C 106 190, 176 194, 238 152 C 296 112, 336 80, 368 48" fill="none" stroke="#dc2626" stroke-width="2.4"/><text x="52" y="132" text-anchor="end" font-size="11" font-weight="700" fill="#475569">1.0</text><text x="48" y="54" text-anchor="end" font-size="11" font-weight="700" fill="#475569">Z</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">壓縮因子 Z = PV/(nRT) 對壓力 P 曲線</text><text x="444" y="144" text-anchor="end" font-size="11" fill="#475569">理想氣體 Z = 1</text><text x="444" y="114" text-anchor="end" font-size="11" font-weight="700" fill="#059669">H₂ / He（體積 b 主導）</text><text x="444" y="54" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">CH₄</text><text x="156" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">CO₂（中壓引力 a 主導 Z&lt;1）</text><text x="260" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">高壓體積主導 Z&gt;1</text><text x="448" y="222" text-anchor="end" font-size="11" font-weight="700" fill="#475569">壓力 P</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "波以耳溫度（Boyle Temperature）",
                  content:
                    "對特定真實氣體而言，存在一個特定溫度 TB = a/(Rb)，在此溫度下低中壓區的引力負偏差與體積正偏差恰好互相抵銷，使 Z ≈ 1 維持相當寬的壓力範圍。",
                  formula: "TB = a / (Rb)"
                }
              ]
            }
          },
          confusions: [
            {
              title: "平均動能 vs 方均根速率的變因依賴",
              compareTable: {
                headers: ["比較項目", "分子平均動能（Ek）", "方均根速率（urms）"],
                rows: [
                  ["核心公式", "Ek = (3/2)kBT（單分子）或 (3/2)RT（每莫耳）", "urms = √(3RT / M)"],
                  ["與溫度關係", "與絕對溫度 T 成正比", "與 √T 成正比"],
                  ["與分子量關係", "無關！同溫下所有理想氣體皆相等", "與 1/√M 成反比，越輕跑越快"],
                  ["常用單位陷阱", "R 必須代入 8.314 J/(mol·K)", "R 代 8.314，且 M 必須換算為 kg/mol！"]
                ]
              },
              trapAlert:
                "計算 urms 絕對數值（m/s）時，最致命的錯誤是直接代入 g/mol 單位的分子量！M 必須換成 SI 制 kg/mol（例如 O2 為 0.032 kg/mol）；但若只算兩氣體速率「比值」，單位相消則可直接用 g/mol。"
            },
            {
              title: "排水集氣液面高低與乾燥氣體壓力校正",
              compareTable: {
                headers: ["集氣瓶內外液面關係", "瓶內總壓 P內", "乾燥氣體分壓 P氣"],
                rows: [
                  ["瓶內水面與水槽等高", "P內 = P大氣", "P氣 = P大氣 - P水蒸氣"],
                  ["瓶內水面高於水槽 h cm", "P內 = P大氣 - h/13.6 (cmHg)", "P氣 = P大氣 - h/13.6 - P水蒸氣"],
                  ["瓶內水面低於水槽 h cm", "P內 = P大氣 + h/13.6 (cmHg)", "P氣 = P大氣 + h/13.6 - P水蒸氣"]
                ]
              },
              trapAlert:
                "水柱高度不能直接與 mmHg 相加減！必須先除以水銀比重 13.6 換算成等壓水銀柱高，且無論液面高低，最後求「乾燥氣體」分壓時都一定要減去該溫度水的飽和蒸氣壓。"
            }
          ],
          questions: [
            {
              id: "g2-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎",
              stem: "在 27°C、1.0 atm 下，測得 1.23 L 某未知純氣體的質量為 2.20 g（已知 R = 0.082 atm·L/mol·K）。試求該氣體的分子量最接近下列何者？",
              options: [
                { label: "A", text: "28" },
                { label: "B", text: "32" },
                { label: "C", text: "44" },
                { label: "D", text: "64" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：將溫度換算為凱氏溫標：T = 27 + 273 = 300 K。",
                  "步驟 2：套用理想氣體分子量公式 M = (wRT) / (PV)。",
                  "步驟 3：代入數值：RT = 0.082 × 300 = 24.6；M = (2.20 × 24.6) / (1.0 × 1.23) = 2.20 × 20 = 44 g/mol。"
                ],
                conceptBasis: "理想氣體方程式 PV = (w/M)RT ⇒ M = wRT / (PV)。",
                optionAnalysis: {
                  A: "錯誤原因：若分子量為 28（如 N2），在 300 K、1.0 atm 下 2.20 g 氣體體積應為 (2.20/28) × 24.6 ≈ 1.93 L，與 1.23 L 不符。",
                  B: "錯誤原因：32 為 O2 分子量，2.20 g O2 在 300 K、1 atm 下體積約為 1.69 L。",
                  C: "正確原因：24.6 / 1.23 = 20，2.20 × 20 = 44 g/mol（如 CO2 或 C3H8）。",
                  D: "錯誤原因：64 為 SO2 分子量，2.20 g 在該條件下體積僅約 0.846 L。"
                }
              }
            },
            {
              id: "g2-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "在定溫定容的密閉容器中，充有 0.30 mol N2 與 0.20 mol O2（兩者不反應），測得混合氣體總壓為 2.5 atm。試求容器中 O2 的分壓為何？",
              options: [
                { label: "A", text: "1.0 atm" },
                { label: "B", text: "1.5 atm" },
                { label: "C", text: "0.50 atm" },
                { label: "D", text: "2.0 atm" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：計算混合氣體總莫耳數：n總 = 0.30 + 0.20 = 0.50 mol。",
                  "步驟 2：計算 O2 的莫耳分率：X(O2) = 0.20 / 0.50 = 0.40。",
                  "步驟 3：由道耳頓分壓定律得 P(O2) = X(O2) × P總 = 0.40 × 2.5 = 1.0 atm。"
                ],
                conceptBasis: "道耳頓分壓定律：Pi = Xi × P總。",
                optionAnalysis: {
                  A: "正確原因：O2 佔總莫耳數 40%，故分壓為 2.5 × 0.40 = 1.0 atm。",
                  B: "錯誤原因：1.5 atm 為 N2 的分壓（0.60 × 2.5），題目所求為 O2。",
                  C: "錯誤原因：誤將莫耳數 0.20 直接乘以總壓 2.5，未先除以總莫耳數 0.50。",
                  D: "錯誤原因：誤將 O2 莫耳分率錯算為 0.80（0.80 × 2.5 = 2.0 atm）；實際 X(O2) = 0.20 / 0.50 = 0.40，分壓應為 1.0 atm。"
                }
              }
            },
            {
              id: "g2-1-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "在同溫下，分別裝有 He（原子量 4）與 CH4（分子量 16）兩種理想氣體。下列關於兩氣體分子運動性質的敘述，何者正確？",
              options: [
                { label: "A", text: "兩者的方均根速率相等" },
                { label: "B", text: "He 的分子平均動能為 CH4 的 4 倍" },
                { label: "C", text: "CH4 的方均根速率為 He 的 2 倍" },
                { label: "D", text: "兩者的分子平均動能相等，且 He 的方均根速率為 CH4 的 2 倍" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：理想氣體分子平均動能 Ek = (3/2)kBT，只與絕對溫度有關，同溫下 He 與 CH4 平均動能比為 1 : 1。",
                  "步驟 2：方均根速率 urms = √(3RT/M) ∝ 1/√M。",
                  "步驟 3：urms(He) / urms(CH4) = √(16 / 4) = √4 = 2，故 He 速率為 CH4 的 2 倍。"
                ],
                conceptBasis: "氣體動力論：同溫下 Ek 相同；urms 與 √M 成反比。",
                optionAnalysis: {
                  A: "錯誤原因：兩者分子量不同，故方均根速率不相等。",
                  B: "錯誤原因：平均動能僅取決於絕對溫度，同溫下兩者相等，非 4 倍。",
                  C: "錯誤原因：分子量越大速率越慢，應為較輕的 He 速率為 CH4 的 2 倍。",
                  D: "正確原因：同溫平均動能相同，且 √(16/4) = 2，故 He 方均根速率為 CH4 的 2 倍。"
                }
              }
            },
            {
              id: "g2-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "定溫下，體積 2.0 L 的甲球裝有 3.0 atm 的 N2(g)，體積 3.0 L 的乙球裝有 2.0 atm 的 Ar(g)，兩球以體積可忽略的細管活栓相連。打開活栓達平衡後，容器內的總壓為多少 atm？",
              options: [
                { label: "A", text: "2.5 atm" },
                { label: "B", text: "2.4 atm" },
                { label: "C", text: "5.0 atm" },
                { label: "D", text: "1.2 atm" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：打開活栓後總體積 V總 = 2.0 + 3.0 = 5.0 L。",
                  "步驟 2：依波以耳定律分別計算平衡分壓：P(N2) = (3.0 × 2.0) / 5.0 = 1.2 atm；P(Ar) = (2.0 × 3.0) / 5.0 = 1.2 atm。",
                  "步驟 3：由道耳頓分壓定律求總壓：P總 = 1.2 + 1.2 = 2.4 atm。"
                ],
                conceptBasis: "連通球定溫混合（不反應）：P總 = (P1V1 + P2V2) / (V1 + V2)。",
                optionAnalysis: {
                  A: "錯誤原因：誤取算術平均 (3.0 + 2.0) / 2 = 2.5，未依兩球體積加權。",
                  B: "正確原因：(3.0×2.0 + 2.0×3.0) / (2.0 + 3.0) = 12.0 / 5.0 = 2.4 atm。",
                  C: "錯誤原因：誤將混合前兩球壓力直接相加（3.0 + 2.0），忽略體積膨脹稀釋效應。",
                  D: "錯誤原因：1.2 atm 僅為 N2 或 Ar 其中一種氣體的分壓，忘記將兩者分壓相加。"
                }
              }
            },
            {
              id: "g2-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗探究",
              stem: "在 27°C、大氣壓力 787 mmHg 下，以排水集氣法收集某難溶於水的氣體，待瓶內外水面等高後，測得收集體積為 246 mL。已知 27°C 水的飽和蒸氣壓為 27 mmHg，R = 0.082 atm·L/(mol·K)，則收集到的「乾燥氣體」分壓與莫耳數分別為何？",
              options: [
                { label: "A", text: "787 mmHg；0.0104 mol" },
                { label: "B", text: "814 mmHg；0.0107 mol" },
                { label: "C", text: "760 mmHg；0.010 mol" },
                { label: "D", text: "760 mmHg；0.10 mol" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：瓶內外水面等高代表 P瓶內 = P氣 + P水蒸氣 = 787 mmHg。",
                  "步驟 2：扣除水蒸氣壓得乾燥氣體分壓：P氣 = 787 - 27 = 760 mmHg = 1.00 atm。",
                  "步驟 3：換算體積與溫度：V = 246 mL = 0.246 L，T = 27 + 273 = 300 K。",
                  "步驟 4：由 PV = nRT 求莫耳數：n = (1.00 × 0.246) / (0.082 × 300) = 0.246 / 24.6 = 0.010 mol。"
                ],
                conceptBasis: "排水集氣必含水蒸氣，須扣除飽和蒸氣壓後方可代入 PV = nRT 計算乾燥氣體莫耳數。",
                optionAnalysis: {
                  A: "錯誤原因：忘記扣除 27°C 水的飽和蒸氣壓 27 mmHg。",
                  B: "錯誤原因：將水蒸氣壓誤加至大氣壓上（787 + 27），方向錯誤。",
                  C: "正確原因：乾燥氣體分壓 760 mmHg（1.00 atm），代入得 n = 0.010 mol。",
                  D: "錯誤原因：246 mL 換算為公升時小數點位移錯誤，誤當成 2.46 L。"
                }
              }
            },
            {
              id: "g2-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "在一支長 100 cm 的水平玻璃管兩端，同時置入沾有濃氨水（釋出 NH3，分子量 17）與濃鹽酸（釋出 HCl，分子量 36.5）的棉花，兩氣體向中央擴散並於相遇處產生 NH4Cl 白色煙環。試問白煙環最可能出現在距離 NH3 端約多少 cm 處？",
              options: [
                { label: "A", text: "59 cm" },
                { label: "B", text: "41 cm" },
                { label: "C", text: "50 cm" },
                { label: "D", text: "68 cm" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：依格銳目擴散定律，相同時間內兩氣體擴散距離比等於速率比：d(NH3) / d(HCl) = r(NH3) / r(HCl) = √(M(HCl) / M(NH3))。",
                  "步驟 2：代入分子量：√(36.5 / 17) ≈ √2.147 ≈ 1.465。",
                  "步驟 3：計算距 NH3 端距離：d(NH3) = 100 × [1.465 / (1 + 1.465)] = 100 × (1.465 / 2.465) ≈ 59.4 cm，最接近 59 cm。"
                ],
                conceptBasis: "格銳目擴散定律：同溫下擴散速率與分子量平方根成反比，較輕氣體跑得較遠。",
                optionAnalysis: {
                  A: "正確原因：NH3 較輕擴散較快，白煙偏向較重的 HCl 端，距 NH3 端約 59 cm。",
                  B: "錯誤原因：41 cm 是白煙距離 HCl 端的距離（100 - 59），或將分子量比放反。",
                  C: "錯誤原因：誤認兩氣體擴散速率相等而在正中央相遇。",
                  D: "錯誤原因：套用分子量比時忘記開平方根，誤算 100 × 36.5 / (36.5 + 17) ≈ 68 cm。"
                }
              }
            },
            {
              id: "g2-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科挑戰",
              stem: "定溫下，體積 2.0 L 的甲球裝有 3.0 atm 的 NH3(g)，體積 4.0 L 的乙球裝有 2.0 atm 的 HCl(g)。打開連通活栓後，兩氣體完全反應生成固體 NH4Cl(s)（固體體積可忽略）。達平衡並恢復原溫後，系統內的最終氣體壓力為多少 atm？",
              options: [
                { label: "A", text: "2.33 atm" },
                { label: "B", text: "1.00 atm" },
                { label: "C", text: "0.50 atm" },
                { label: "D", text: "0.33 atm" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：定溫下 PV ∝ n，計算反應前各氣體之 PV 值：PV(NH3) = 3.0 × 2.0 = 6.0 atm·L；PV(HCl) = 2.0 × 4.0 = 8.0 atm·L。",
                  "步驟 2：依反應 NH3(g) + HCl(g) → NH4Cl(s)（係數 1 : 1），NH3 為限量試劑完全耗盡，生成固體不貢獻氣體壓力。",
                  "步驟 3：剩餘 HCl(g) 的 PV = 8.0 - 6.0 = 2.0 atm·L。",
                  "步驟 4：最終氣體充滿整個連通空間（V總 = 2.0 + 4.0 = 6.0 L），故 P末 = 2.0 / 6.0 = 1/3 ≈ 0.33 atm。"
                ],
                conceptBasis: "定溫下以 PV 代表莫耳數進行限量試劑計量，反應後僅氣相物種貢獻最終壓力。",
                optionAnalysis: {
                  A: "錯誤原因：忽略 NH3 與 HCl 會反應生成固體，直接算成 (6.0 + 8.0) / 6.0 = 2.33 atm。",
                  B: "錯誤原因：誤將 NH3 耗盡的量 6.0 當作剩餘量並除以 6.0 L。",
                  C: "錯誤原因：算出剩餘 HCl 之 PV = 2.0 後，忘記活栓已打開，誤只除以原乙球體積 4.0 L。",
                  D: "正確原因：剩餘 HCl 之 PV 為 2.0 atm·L，均勻分布於 6.0 L 總體積中，壓力為 0.33 atm。"
                }
              }
            },
            {
              id: "g2-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科深化",
              stem: "[超綱延伸] 真實氣體遵循凡得瓦方程式 (P + an²/V²)(V - nb) = nRT，並定義壓縮因子 Z = PV/(nRT)。下列關於真實氣體偏離理想氣體行為的敘述，何者正確？",
              options: [
                { label: "A", text: "在極高壓下，分子間吸引力佔主導，故所有真實氣體的 Z 必小於 1" },
                { label: "B", text: "在適中壓力下，CO2 常出現 Z < 1 的負偏差，主因是分子間吸引力（參數 a）使其較理想氣體更易壓縮" },
                { label: "C", text: "因 He 原子半徑極小，其凡得瓦吸引力常數 a 遠大於 NH3" },
                { label: "D", text: "在低溫、高壓條件下，真實氣體最接近理想氣體行為" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：凡得瓦常數 a 反映分子間吸引力大小，b 反映分子自身所佔體積大小。",
                  "步驟 2：在中低壓下，分子間距適中，吸引力（a 項）使實際碰撞器壁壓力下降，導致 Z = PV/(nRT) < 1（負偏差）。",
                  "步驟 3：在極高壓下，分子緊密擠壓，分子本身體積（b 項）排斥效應主導，導致 Z > 1（正偏差）。"
                ],
                conceptBasis: "凡得瓦方程式：a 造成負偏差（中低壓顯著），b 造成正偏差（極高壓顯著）；高溫低壓最接近理想氣體。",
                optionAnalysis: {
                  A: "錯誤原因：極高壓下分子本身體積（b 項）佔主導，排斥力使氣體難壓縮，故 Z > 1。",
                  B: "正確原因：適中壓力時 CO2 分子間引力不可忽略，造成實測 PV 小於 nRT，呈 Z < 1 負偏差。",
                  C: "錯誤原因：NH3 具強氫鍵與偶極力，其吸引力常數 a 遠大於僅有微弱分散力的 He；He 較小的是體積常數 b 與 a。",
                  D: "錯誤原因：高溫、低壓才是真實氣體最趨近理想氣體的條件；低溫高壓偏差最大甚至液化。"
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
          bookLabel: "選修化學 I",
          code: "二上 Ch3",
          title: "液體、溶液與依數性質",
          subtitle: "蒸氣壓與相圖、拉午耳定律、沸點上升、凝固點下降、滲透壓與凡特荷夫因子 i",
          examTags: ["分科必考", "選修化學 I", "溶液依數性"],
          summary:
            "理解液體飽和蒸氣壓與相圖判讀，掌握拉午耳定律（非揮發與雙揮發溶質）、沸點上升、凝固點下降與滲透壓公式，並結合凡特荷夫因子 i 處理電解質與弱電解質解離問題。",
          lessons: {
            basic: {
              focus: "建立飽和蒸氣壓、拉午耳定律與四大依數性質公式的核心連結。",
              keyPoints: [
                {
                  heading: "飽和蒸氣壓與沸點",
                  content:
                    "純液體在密閉容器達氣液平衡時的蒸氣壓力，僅取決於「液體種類」與「溫度」，與容器體積或液體量無關。當飽和蒸氣壓等於外界大氣壓時即達沸點。",
                  formula: "正常沸點：P飽和蒸氣壓 = 1 atm (760 mmHg)",
                  svgCaption: "飽和蒸氣壓曲線與 1 atm 交點即正常沸點，引力越弱沸點越低",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="飽和蒸氣壓與正常沸點曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u3-k1-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="68" y1="196" x2="68" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u3-k1-ax)"/><line x1="68" y1="196" x2="452" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u3-k1-ax)"/><line x1="68" y1="86" x2="444" y2="86" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/><path d="M 88 186 Q 148 168 188 64" fill="none" stroke="#d97706" stroke-width="2.5"/><path d="M 116 190 Q 222 174 282 64" fill="none" stroke="#059669" stroke-width="2.5"/><path d="M 148 192 Q 292 182 368 64" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="178" cy="86" r="4" fill="#d97706"/><circle cx="270" cy="86" r="4" fill="#059669"/><circle cx="355" cy="86" r="4" fill="#2563eb"/><line x1="178" y1="86" x2="178" y2="196" stroke="#d97706" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="270" y1="86" x2="270" y2="196" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="355" y1="86" x2="355" y2="196" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">飽和蒸氣壓 P-T 曲線與正常沸點</text><text x="58" y="64" text-anchor="end" font-size="11" fill="#475569">蒸氣壓</text><text x="62" y="90" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">1 atm</text><text x="448" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">溫度 T (°C)</text><text x="150" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">乙醚</text><text x="252" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">乙醇</text><text x="386" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">純水</text><text x="178" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">35°C</text><text x="270" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">78°C</text><text x="355" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">100°C</text><text x="444" y="104" text-anchor="end" font-size="11" fill="#dc2626">760 mmHg</text></g></svg>`
                },
                {
                  heading: "拉午耳定律（Raoult's Law）",
                  content:
                    "加入非揮發性非電解質溶質會佔據液面並降低溶劑莫耳分率，使溶液蒸氣壓下降；蒸氣壓下降量與溶質莫耳分率成正比。",
                  formula: "P溶液 = X溶劑 · P°溶劑；ΔP = X溶質 · P°溶劑",
                  svgCaption: "加入非揮發溶質佔據液面並降低溶劑莫耳分率，使蒸氣壓成比例下降",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉午耳定律微觀液面蒸氣壓下降示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u3-k2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="34" y="60" width="186" height="136" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2"/><rect x="36" y="132" width="182" height="62" rx="6" fill="#dbeafe"/><rect x="260" y="60" width="186" height="136" rx="8" fill="#ffffff" stroke="#475569" stroke-width="2"/><rect x="262" y="132" width="182" height="62" rx="6" fill="#dbeafe"/><circle cx="58" cy="136" r="7" fill="#2563eb"/><circle cx="88" cy="136" r="7" fill="#2563eb"/><circle cx="118" cy="136" r="7" fill="#2563eb"/><circle cx="148" cy="136" r="7" fill="#2563eb"/><circle cx="178" cy="136" r="7" fill="#2563eb"/><circle cx="204" cy="136" r="7" fill="#2563eb"/><line x1="66" y1="124" x2="66" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u3-k2-arr)"/><line x1="106" y1="124" x2="106" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u3-k2-arr)"/><line x1="146" y1="124" x2="146" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u3-k2-arr)"/><line x1="186" y1="124" x2="186" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u3-k2-arr)"/><circle cx="284" cy="136" r="7" fill="#2563eb"/><circle cx="314" cy="136" r="8" fill="#d97706"/><circle cx="344" cy="136" r="7" fill="#2563eb"/><circle cx="374" cy="136" r="8" fill="#d97706"/><circle cx="404" cy="136" r="7" fill="#2563eb"/><circle cx="428" cy="136" r="8" fill="#d97706"/><circle cx="300" cy="166" r="8" fill="#d97706"/><circle cx="364" cy="170" r="8" fill="#d97706"/><line x1="284" y1="124" x2="284" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u3-k2-arr)"/><line x1="344" y1="124" x2="344" y2="96" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u3-k2-arr)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">拉午耳定律：P溶液 = X溶劑 · P°溶劑</text><text x="127" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">純溶劑（X溶劑 = 1）</text><text x="353" y="50" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">加入非揮發溶質（X溶劑 &lt; 1）</text><text x="127" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">逸出分子多（P°）</text><text x="353" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">溶質阻擋液面（P &lt; P°）</text><text x="127" y="216" text-anchor="middle" font-size="11" fill="#334155">● 藍球：揮發性溶劑</text><text x="353" y="216" text-anchor="middle" font-size="11" fill="#b45309">● 橘球：非揮發溶質</text></g></svg>`
                },
                {
                  heading: "沸點上升、凝固點下降與滲透壓",
                  content:
                    "依數性質僅取決於溶液中「溶質有效粒子總濃度」，而與粒子種類無關。沸點上升與凝固點下降採重量莫耳濃度 m，滲透壓採體積莫耳濃度 CM。",
                  formula: "ΔTb = i·Kb·m；ΔTf = i·Kf·m；π = i·CM·RT",
                  svgCaption: "U 型管半透膜滲透壓：溶劑由純溶劑側滲入溶液側，平衡時形成高度差 h",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="U型管半透膜滲透壓示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u3-k3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u3-k3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><path d="M 102 50 L 102 174 Q 102 204 148 204 L 222 204 Q 268 204 268 174 L 268 50" fill="none" stroke="#334155" stroke-width="2.4"/><path d="M 146 50 L 146 164 Q 146 174 162 174 L 208 174 Q 224 174 224 164 L 224 50" fill="none" stroke="#334155" stroke-width="2.4"/><path d="M 104 122 L 144 122 L 144 166 Q 144 176 162 176 L 184 176 L 184 202 L 148 202 Q 104 202 104 174 Z" fill="#dbeafe"/><path d="M 226 74 L 266 74 L 266 174 Q 266 202 222 202 L 186 202 L 186 176 L 208 176 Q 226 176 226 166 Z" fill="#fef3c7"/><line x1="185" y1="174" x2="185" y2="204" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="4,3"/><line x1="164" y1="189" x2="206" y2="189" stroke="#2563eb" stroke-width="2.4" marker-end="url(#g2u3-k3-arr)"/><line x1="146" y1="122" x2="306" y2="122" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/><line x1="268" y1="74" x2="306" y2="74" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4,3"/><line x1="294" y1="120" x2="294" y2="78" stroke="#dc2626" stroke-width="2" marker-end="url(#g2u3-k3-red)"/><circle cx="238" cy="102" r="4" fill="#d97706"/><circle cx="254" cy="122" r="4" fill="#d97706"/><circle cx="240" cy="148" r="4" fill="#d97706"/><circle cx="252" cy="170" r="4" fill="#d97706"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">U 型管滲透壓示意圖（π = i · CM · RT）</text><text x="64" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">純溶劑</text><text x="64" y="120" text-anchor="middle" font-size="11" fill="#475569">（低濃度）</text><text x="246" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">溶液（高濃度）</text><text x="312" y="96" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">液面差 h</text><text x="312" y="114" text-anchor="start" font-size="11" fill="#dc2626">對應滲透壓 π</text><text x="386" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">半透膜特性</text><text x="386" y="172" text-anchor="middle" font-size="11" fill="#2563eb">僅允許溶劑分子通過</text><text x="386" y="190" text-anchor="middle" font-size="11" fill="#b45309">阻擋溶質大分子</text><text x="185" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">半透膜（淨流向：純溶劑 → 溶液）</text></g></svg>`
                },
                {
                  heading: "凡特荷夫因子（van 't Hoff factor, i）",
                  content:
                    "表示每 1 mol 溶質溶於溶劑後實際產生的有效粒子總莫耳數。非電解質 i = 1；完全解離強電解質 i 等於離子總數（如 NaCl: 2、CaCl2: 3、Al2(SO4)3: 5）。",
                  formula: "i = 1 + (n - 1)α（n 為完全解離離子數，α 為解離度）",
                  svgCaption: "凡特荷夫因子 i：等莫耳濃度下，完全解離產生離子總數越多依數效應越強",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凡特荷夫因子i有效粒子數比較圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="136" y="50" width="54" height="28" rx="5" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/><rect x="136" y="92" width="108" height="28" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="136" y="134" width="162" height="28" rx="5" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/><rect x="136" y="176" width="270" height="28" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><line x1="190" y1="92" x2="190" y2="120" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="190" y1="134" x2="190" y2="162" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="244" y1="134" x2="244" y2="162" stroke="#059669" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="190" y1="176" x2="190" y2="204" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="244" y1="176" x2="244" y2="204" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="298" y1="176" x2="298" y2="204" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/><line x1="352" y1="176" x2="352" y2="204" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">完全解離之凡特荷夫因子 i（每 1 mol 有效粒子數）</text><text x="124" y="69" text-anchor="end" font-size="11" font-weight="700" fill="#334155">C₆H₁₂O₆</text><text x="124" y="111" text-anchor="end" font-size="11" font-weight="700" fill="#1d4ed8">NaCl</text><text x="124" y="153" text-anchor="end" font-size="11" font-weight="700" fill="#047857">CaCl₂</text><text x="124" y="195" text-anchor="end" font-size="11" font-weight="700" fill="#b91c1c">Al₂(SO₄)₃</text><text x="200" y="69" text-anchor="start" font-size="11" font-weight="700" fill="#475569">i = 1（非電解質）</text><text x="254" y="111" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">i = 2（Na⁺ + Cl⁻）</text><text x="308" y="153" text-anchor="start" font-size="11" font-weight="700" fill="#059669">i = 3（Ca²⁺ + 2Cl⁻）</text><text x="416" y="195" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">i = 5</text><text x="240" y="224" text-anchor="middle" font-size="11" fill="#475569">i · m 越大 ⇒ 沸點越高、凝固點越低、滲透壓越大</text></g></svg>`
                }
              ],
              quickCheck:
                "蒸氣壓只看「種類與溫度」；比沸點高低／凝固點高低／滲透壓大小，一律先算「i × 濃度」，越大則沸點越高、凝固點越低、滲透壓越大！"
            },
            standard: {
              focus: "精熟雙揮發性理想溶液的氣液組成計算、分子量測定及相圖曲線移動。",
              keyPoints: [
                {
                  heading: "雙揮發性理想溶液與氣相富集",
                  content:
                    "A、B 皆揮發時，總壓 P總 = XA·PA° + XB·PB°。平衡時氣相莫耳分率 YA = PA / P總，揮發性較高（P° 較大）的成分在氣相中的比例必高於液相（分餾原理）。",
                  formula: "P總 = XA·PA° + XB·PB°；YA = (XA·PA°) / P總",
                  svgCaption: "雙揮發性理想溶液蒸氣壓直線圖：總壓為兩分壓之和，氣相富集易揮發成分",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="雙揮發性理想溶液拉午耳定律P-X圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="76" y1="194" x2="76" y2="48" stroke="#475569" stroke-width="1.8"/><line x1="404" y1="194" x2="404" y2="48" stroke="#475569" stroke-width="1.8"/><line x1="76" y1="194" x2="404" y2="194" stroke="#475569" stroke-width="1.8"/><line x1="76" y1="144" x2="404" y2="194" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="5,3"/><line x1="76" y1="194" x2="404" y2="66" stroke="#059669" stroke-width="2.2" stroke-dasharray="5,3"/><line x1="76" y1="144" x2="404" y2="66" stroke="#dc2626" stroke-width="2.8"/><line x1="240" y1="105" x2="240" y2="194" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3,3"/><circle cx="240" cy="105" r="4" fill="#dc2626"/><circle cx="240" cy="130" r="3.5" fill="#059669"/><circle cx="240" cy="169" r="3.5" fill="#2563eb"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">雙揮發性理想溶液（PA°=100, PB°=300）</text><text x="68" y="148" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">PA°</text><text x="412" y="70" text-anchor="start" font-size="11" font-weight="700" fill="#059669">PB°</text><text x="240" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">P總 = PA + PB</text><text x="330" y="128" text-anchor="start" font-size="11" font-weight="700" fill="#059669">PB = XB·PB°</text><text x="150" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">PA = XA·PA°</text><text x="76" y="212" text-anchor="middle" font-size="11" fill="#334155">純 A (XB=0)</text><text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">XB=0.5 → YB=0.75</text><text x="404" y="212" text-anchor="middle" font-size="11" fill="#334155">純 B (XB=1)</text></g></svg>`
                },
                {
                  heading: "依數性質測定分子量（特別是高分子）",
                  content:
                    "由 ΔTf 可反推一般有機物分子量；但高分子或蛋白質莫耳濃度極低，ΔTb 與 ΔTf 變化微小難測，必須使用靈敏度極高的「滲透壓法（π = (w/MV)RT）」測定。",
                  formula: "M = (w·RT) / (π·V)（滲透壓法測巨分子分子量）",
                  svgCaption: "極稀高分子溶液 ΔTb/ΔTf 變化微小難測，滲透壓液柱高度明顯最靈敏",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="滲透壓與沸點凝固點測定高分子分子量靈敏度對比" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="48" y1="186" x2="432" y2="186" stroke="#475569" stroke-width="1.8"/><rect x="86" y="178" width="66" height="8" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1.4"/><rect x="206" y="170" width="66" height="16" rx="2" fill="#bfdbfe" stroke="#2563eb" stroke-width="1.6"/><rect x="326" y="64" width="66" height="122" rx="4" fill="#d1fae5" stroke="#059669" stroke-width="2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">0.002 M 蛋白質水溶液：測定靈敏度對比</text><text x="119" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">0.001°C</text><text x="119" y="170" text-anchor="middle" font-size="11" fill="#64748b">（極難測）</text><text x="239" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">0.0037°C</text><text x="239" y="162" text-anchor="middle" font-size="11" fill="#2563eb">（誤差大）</text><text x="359" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">0.049 atm</text><text x="359" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">≈ 50 cm</text><text x="359" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">水柱高！</text><text x="119" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">沸點上升 ΔTb</text><text x="239" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">凝固點下降 ΔTf</text><text x="359" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">滲透壓 π（首選）</text></g></svg>`
                },
                {
                  heading: "溶液相圖與水／二氧化碳相圖差異",
                  content:
                    "水的固液共存線斜率為負（加壓使冰熔點下降，因液態水密度大於冰）；多數物質（如 CO2）固液線斜率為正。加入非揮發溶質使液氣與固液線整體下移、液相區擴大。",
                  formula: "加入非揮發溶質 ⇒ 蒸氣壓↓、沸點↑、凝固點↓",
                  svgCaption: "純水與水溶液 P-T 相圖：蒸氣壓下降使液相擴大（ΔTf、ΔTb）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="純溶劑與溶液PT相圖比較沸點上升與凝固點下降" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u3-k7-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="g2u3-k7-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="g2u3-k7-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="64" y1="202" x2="64" y2="40" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u3-k7-ax)"/><line x1="64" y1="202" x2="452" y2="202" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u3-k7-ax)"/><line x1="64" y1="102" x2="440" y2="102" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/><path d="M 88 188 Q 146 176 192 154" fill="none" stroke="#1e293b" stroke-width="2.4"/><path d="M 192 154 L 166 56" fill="none" stroke="#2563eb" stroke-width="2.4"/><path d="M 192 154 Q 266 138 358 64" fill="none" stroke="#2563eb" stroke-width="2.4"/><path d="M 156 168 L 130 62" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,4"/><path d="M 156 168 Q 282 154 398 70" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,4"/><circle cx="192" cy="154" r="3.5" fill="#2563eb"/><circle cx="156" cy="168" r="3.5" fill="#dc2626"/><line x1="140" y1="102" x2="140" y2="202" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="178" y1="102" x2="178" y2="202" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="316" y1="102" x2="316" y2="202" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="358" y1="102" x2="358" y2="202" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/><line x1="174" y1="186" x2="144" y2="186" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u3-k7-blue)"/><line x1="320" y1="186" x2="354" y2="186" stroke="#dc2626" stroke-width="2" marker-end="url(#g2u3-k7-red)"/><text x="52" y="52" text-anchor="end" font-size="11" font-weight="700" fill="#475569">P</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">水與水溶液 P-T 相圖：ΔTf 與 ΔTb 一圖看懂</text><text x="58" y="106" text-anchor="end" font-size="11" font-weight="700" fill="#475569">1 atm</text><text x="98" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">固相</text><text x="246" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">液相（區域擴大）</text><text x="412" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">氣相</text><text x="356" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">純溶劑(實線)</text><text x="418" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">溶液(虛線)</text><text x="158" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">← ΔTf</text><text x="338" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">ΔTb →</text><text x="450" y="218" text-anchor="end" font-size="11" font-weight="700" fill="#475569">T</text></g></svg>`
                }
              ],
              examTrend:
                "分科測驗高頻命題包括：滲透壓計算蛋白質分子量、由 ΔTf 反推弱酸解離度 α，以及水相圖與拉午耳定律圖形之判讀。"
            },
            advanced: {
              focus: "分析弱電解質／締合溶質的實測 i 值與非理想溶液正負偏差行為。",
              keyPoints: [
                {
                  heading: "溶質解離與締合對 i 值的影響",
                  content:
                    "弱電解質部分解離時 1 < i < n；若溶質在非極性溶劑中形成二聚體（如醋酸溶於苯形成氫鍵雙聚體 2CH3COOH ⇌ (CH3COOH)2），則實測粒子數減半，0.5 ≤ i < 1。",
                  formula: "解離：i = 1 + (n - 1)α > 1；二聚締合：i = 1 - β/2 < 1",
                  isExtended: false,
                  svgCaption: "溶質解離使粒子數增加（i>1），二聚締合則使粒子數減少（i<1）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溶質解離與二聚締合對凡特荷夫因子i的影響" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="48" width="138" height="168" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.6"/><rect x="171" y="48" width="138" height="168" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/><rect x="322" y="48" width="138" height="168" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.6"/><circle cx="64" cy="116" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="114" cy="116" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle cx="240" cy="116" r="16" fill="#e2e8f0" stroke="#475569" stroke-width="2"/><rect x="342" y="98" width="40" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><rect x="400" y="98" width="40" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><line x1="382" y1="108" x2="400" y2="108" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/><line x1="382" y1="124" x2="400" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="3,2"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">解離 vs 締合對有效粒子數 i 的影響</text><text x="89" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">弱酸解離</text><text x="64" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">H⁺</text><text x="114" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">A⁻</text><text x="89" y="164" text-anchor="middle" font-size="11" fill="#334155">1 拆為 2</text><text x="89" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">1 &lt; i &lt; 2</text><text x="89" y="204" text-anchor="middle" font-size="11" fill="#475569">i = 1 + α</text><text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">非電解質</text><text x="240" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">M</text><text x="240" y="164" text-anchor="middle" font-size="11" fill="#334155">不解離不締合</text><text x="240" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">i = 1</text><text x="240" y="204" text-anchor="middle" font-size="11" fill="#475569">如葡萄糖水溶液</text><text x="391" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">氫鍵二聚締合</text><text x="362" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Ac</text><text x="420" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Ac</text><text x="391" y="164" text-anchor="middle" font-size="11" fill="#334155">2 合為 1（苯中）</text><text x="391" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#d97706">0.5 ≤ i &lt; 1</text><text x="391" y="204" text-anchor="middle" font-size="11" fill="#475569">i = 1 − β/2</text></g></svg>`
                },
                {
                  heading: "強電解質濃溶液的離子對效應",
                  content:
                    "實際強電解質水溶液中，正負離子間靜電吸引會形成短暫離子對，使實測 i 值略小於理論整數值（濃度越稀、電價越低，實測 i 越接近理論值）。",
                  formula: "實測 i(0.1 m MgSO4 ≈ 1.2) < 理論值 2（高電價離子對效應顯著）",
                  isExtended: false,
                  svgCaption: "濃溶液或高價離子易受靜電吸引形成離子對，使實測 i 值小於理論值",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="強電解質離子對效應示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="24" y="54" width="198" height="128" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="2"/><rect x="258" y="54" width="198" height="128" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><circle cx="64" cy="92" r="12" fill="#2563eb"/><circle cx="176" cy="94" r="12" fill="#dc2626"/><circle cx="88" cy="148" r="12" fill="#dc2626"/><circle cx="164" cy="150" r="12" fill="#2563eb"/><ellipse cx="320" cy="98" rx="34" ry="18" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4,2"/><circle cx="306" cy="98" r="12" fill="#2563eb"/><circle cx="334" cy="98" r="12" fill="#dc2626"/><ellipse cx="394" cy="146" rx="34" ry="18" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4,2"/><circle cx="380" cy="146" r="12" fill="#2563eb"/><circle cx="408" cy="146" r="12" fill="#dc2626"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">強電解質離子對效應（實測 i &lt; 理論值）</text><text x="123" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">極稀溶液／低電價</text><text x="357" y="46" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">濃溶液／高電價（MgSO₄）</text><text x="64" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">+</text><text x="176" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">−</text><text x="88" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">−</text><text x="164" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">+</text><text x="306" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2+</text><text x="334" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2−</text><text x="380" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2+</text><text x="408" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2−</text><text x="123" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">離子獨立運動：i實測 ≈ i理論</text><text x="357" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">靜電配對：0.1 m MgSO₄ i ≈ 1.2 &lt; 2</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "非理想溶液之正負偏差與共沸混合物（Azeotrope）",
                  content:
                    "高中課內聚焦於遵守拉午耳定律的理想溶液（ΔHmix = 0、ΔVmix = 0）。當異種分子引力小於同種引力（如乙醇＋環己烷破壞氫鍵）時，ΔHmix > 0 且蒸氣壓高於預測（正偏差），易形成「最低沸點共沸物」；反之（如氯仿＋丙酮形成新氫鍵）呈負偏差，易形成「最高沸點共沸物」。",
                  formula: "正偏差：P實 > P理（最低沸點共沸）；負偏差：P實 < P理（最高沸點共沸）",
                  svgCaption: "非理想溶液：正偏差總壓高於理想（最低沸點共沸），負偏差則低於理想",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉午耳定律非理想溶液正偏差與負偏差曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="38" width="214" height="184" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.4"/><rect x="248" y="38" width="214" height="184" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/><line x1="48" y1="190" x2="48" y2="70" stroke="#475569" stroke-width="1.6"/><line x1="204" y1="190" x2="204" y2="70" stroke="#475569" stroke-width="1.6"/><line x1="48" y1="190" x2="204" y2="190" stroke="#475569" stroke-width="1.6"/><line x1="48" y1="138" x2="204" y2="104" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/><path d="M 48 138 Q 126 62 204 104" fill="none" stroke="#dc2626" stroke-width="2.6"/><circle cx="126" cy="92" r="3.5" fill="#dc2626"/><line x1="278" y1="190" x2="278" y2="70" stroke="#475569" stroke-width="1.6"/><line x1="434" y1="190" x2="434" y2="70" stroke="#475569" stroke-width="1.6"/><line x1="278" y1="190" x2="434" y2="190" stroke="#475569" stroke-width="1.6"/><line x1="278" y1="108" x2="434" y2="128" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/><path d="M 278 108 Q 356 176 434 128" fill="none" stroke="#2563eb" stroke-width="2.6"/><circle cx="356" cy="147" r="3.5" fill="#2563eb"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">拉午耳定律偏差：正偏差 vs 負偏差</text><text x="125" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">正偏差（P實 &gt; P理）</text><text x="126" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">最高蒸氣壓</text><text x="126" y="156" text-anchor="middle" font-size="11" fill="#64748b">虛線：理想溶液</text><text x="126" y="208" text-anchor="middle" font-size="11" fill="#991b1b">ΔHmix&gt;0｜最低沸點共沸</text><text x="355" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">負偏差（P實 &lt; P理）</text><text x="356" y="96" text-anchor="middle" font-size="11" fill="#64748b">虛線：理想溶液</text><text x="356" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">最低蒸氣壓</text><text x="356" y="208" text-anchor="middle" font-size="11" fill="#1e3a8a">ΔHmix&lt;0｜最高沸點共沸</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "克勞修斯-克拉佩龍方程式（Clausius-Clapeyron Equation）",
                  content:
                    "定量描述純液體飽和蒸氣壓 P 與絕對溫度 T 的指數關係，以 ln P 對 1/T 作圖可得斜率為 -ΔHvap/R 的直線，常用於由兩溫度蒸氣壓反推液體莫耳汽化熱。",
                  formula: "ln(P2 / P1) = -(ΔHvap / R) × (1/T2 - 1/T1)"
                }
              ]
            }
          },
          confusions: [
            {
              title: "四大依數性質的濃度單位與溫度依賴對比",
              compareTable: {
                headers: ["依數性質", "公式", "使用濃度單位", "常見錯誤提醒"],
                rows: [
                  ["蒸氣壓下降", "ΔP = X溶質 · P°溶劑", "莫耳分率 X（需計入 i）", "題目問「溶液蒸氣壓 P」還是「下降量 ΔP」務必看清！"],
                  ["沸點上升", "ΔTb = i·Kb·m", "重量莫耳濃度 m（mol/kg 溶劑）", "分母是「溶劑公斤數」，不是溶液總重！"],
                  ["凝固點下降", "ΔTf = i·Kf·m", "重量莫耳濃度 m（mol/kg 溶劑）", "ΔTf 越大代表凝固點「越低」（負得越多）"],
                  ["滲透壓", "π = i·CM·RT", "體積莫耳濃度 CM（mol/L 溶液）", "與溫度 T 成正比，T 必用凱氏溫標 K"]
                ]
              },
              trapAlert:
                "最常踩雷兩點：(1) 算重量莫耳濃度 m 時忘記把「克」換成「公斤」，或誤除以「溶液質量」而非「純溶劑質量」；(2) 把「凝固點最低」誤選成 ΔTf 最小的選項。"
            },
            {
              title: "密閉容器中蒸氣壓變化：有剩液體 vs 全部汽化",
              compareTable: {
                headers: ["系統狀態（定溫下）", "體積增大為 2 倍時", "壓力的變化規律"],
                rows: [
                  ["底部仍有剩餘液體", "部分液體蒸發補充蒸氣", "壓力維持原飽和蒸氣壓不變（與體積無關）"],
                  ["液體已完全蒸發成純氣體", "轉為純氣體膨脹過程", "遵循波以耳定律 PV = 定值，壓力降為原本一半"]
                ]
              },
              trapAlert:
                "考題常故意問「若持續拉大活塞直到最後一滴液體蒸發後再拉大」，在最後一滴蒸發前壓力是水平線（定值），全部汽化後才開始呈現雙曲線下降！"
            }
          ],
          questions: [
            {
              id: "g2-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "密閉附活塞的容器內裝有適量純水，在 25°C 下達成氣液動態平衡。若維持定溫 25°C，將活塞向上拉使氣體空間體積增為原本的 2 倍（容器底部仍有液態水存在），重新達平衡後下列敘述何者正確？",
              options: [
                { label: "A", text: "水的平衡蒸氣壓降為原本的一半" },
                { label: "B", text: "水的平衡蒸氣壓不變，但容器內水蒸氣的莫耳數增加" },
                { label: "C", text: "水的平衡蒸氣壓不變，且液態水的質量亦維持不變" },
                { label: "D", text: "重新達平衡時，水的蒸發速率小於凝結速率" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：飽和蒸氣壓僅與液體種類及溫度有關，定溫下只要仍有液相存在，平衡蒸氣壓維持定值。",
                  "步驟 2：因氣體空間體積 V 增為 2 倍，由 PV = nRT（P、T 定值）可知水蒸氣莫耳數 n 須增為 2 倍，故有部分液態水蒸發為水蒸氣。"
                ],
                conceptBasis: "定溫下飽和蒸氣壓不隨容器體積改變，擴大體積會促使液體淨蒸發以維持飽和壓力。",
                optionAnalysis: {
                  A: "錯誤原因：只有全氣相（無液體剩餘）才遵守波以耳定律減半；尚有液態水時壓力維持飽和蒸氣壓。",
                  B: "正確原因：定溫且仍有液相，蒸氣壓不變；體積變大需要更多水蒸氣填滿，故水蒸氣莫耳數增加。",
                  C: "錯誤原因：因部分液態水蒸發補充氣相，液態水的質量會減少。",
                  D: "錯誤原因：任何動態平衡達成時，蒸發速率必等於凝結速率。"
                }
              }
            },
            {
              id: "g2-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎",
              stem: "已知 25°C 時純水的飽和蒸氣壓為 24.0 mmHg。今將 1.0 mol 葡萄糖（非揮發性非電解質）完全溶於 9.0 mol 水中形成理想溶液，試求此溶液在 25°C 的蒸氣壓為何？",
              options: [
                { label: "A", text: "21.6 mmHg" },
                { label: "B", text: "2.4 mmHg" },
                { label: "C", text: "24.0 mmHg" },
                { label: "D", text: "21.3 mmHg" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：計算溶劑（水）的莫耳分率：X水 = 9.0 / (9.0 + 1.0) = 0.90。",
                  "步驟 2：套用拉午耳定律：P溶液 = X水 × P°水 = 0.90 × 24.0 = 21.6 mmHg。"
                ],
                conceptBasis: "非揮發性非電解質溶液遵守拉午耳定律：P = X溶劑 · P°。",
                optionAnalysis: {
                  A: "正確原因：水的莫耳分率為 0.90，溶液蒸氣壓為 0.90 × 24.0 = 21.6 mmHg。",
                  B: "錯誤原因：2.4 mmHg 是蒸氣壓「下降量」ΔP（0.10 × 24.0），並非溶液的蒸氣壓。",
                  C: "錯誤原因：加入非揮發性溶質必使溶液蒸氣壓低於純溶劑。",
                  D: "錯誤原因：將溶質莫耳分率誤算為「溶質／溶劑莫耳比」1/9，進而算成 P = 24.0 × (1 - 1/9) = 24.0 × (8/9) ≈ 21.3 mmHg。"
                }
              }
            },
            {
              id: "g2-1-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "假設強電解質皆完全解離，下列四種水溶液在 1 atm 下何者的凝固點最低？",
              options: [
                { label: "A", text: "0.20 m 葡萄糖（C6H12O6）水溶液" },
                { label: "B", text: "0.15 m 氯化鈉（NaCl）水溶液" },
                { label: "C", text: "0.12 m 氯化鈣（CaCl2）水溶液" },
                { label: "D", text: "0.10 m 硫酸鋁（Al2(SO4)3）水溶液" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：凝固點下降 ΔTf = i·Kf·m，同一溶劑比較凝固點最低即找出有效粒子濃度（i × m）最大者。",
                  "步驟 2：逐項計算 i × m：",
                  "  (A) 葡萄糖（i = 1）：1 × 0.20 = 0.20 m；",
                  "  (B) NaCl（i = 2）：2 × 0.15 = 0.30 m；",
                  "  (C) CaCl2（i = 3）：3 × 0.12 = 0.36 m；",
                  "  (D) Al2(SO4)3 → 2Al³⁺ + 3SO4²⁻（i = 5）：5 × 0.10 = 0.50 m。",
                  "步驟 3：D 的有效粒子濃度 0.50 m 最大，ΔTf 最大，故凝固點最低。"
                ],
                conceptBasis: "依數性質取決於有效粒子總濃度 i·m；i·m 越大，凝固點越低。",
                optionAnalysis: {
                  A: "錯誤原因：葡萄糖為非電解質（i = 1），有效粒子濃度 0.20 m 最小，凝固點反而最高。",
                  B: "錯誤原因：i·m = 0.30 m，小於 C 與 D。",
                  C: "錯誤原因：i·m = 0.36 m，仍小於硫酸鋁水溶液的 0.50 m。",
                  D: "正確原因：每 1 mol 硫酸鋁完全解離產生 5 mol 離子，i·m = 0.50 m 最大，凝固點最低。"
                }
              }
            },
            {
              id: "g2-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "在某定溫下，純液體 A 與純液體 B 的飽和蒸氣壓分別為 PA° = 100 mmHg 與 PB° = 300 mmHg。若將 1.0 mol A 與 1.0 mol B 混合形成理想溶液，試求氣液平衡時「氣相中」B 的莫耳分率 YB 為何？",
              options: [
                { label: "A", text: "0.25" },
                { label: "B", text: "0.50" },
                { label: "C", text: "0.75" },
                { label: "D", text: "0.67" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算液相莫耳分率：XA = 1.0 / (1.0 + 1.0) = 0.50；XB = 0.50。",
                  "步驟 2：依拉午耳定律計算各成分蒸氣分壓：PA = 0.50 × 100 = 50 mmHg；PB = 0.50 × 300 = 150 mmHg。",
                  "步驟 3：計算總蒸氣壓：P總 = 50 + 150 = 200 mmHg。",
                  "步驟 4：由道耳頓分壓定律求氣相莫耳分率：YB = PB / P總 = 150 / 200 = 0.75。"
                ],
                conceptBasis: "雙揮發性理想溶液：Pi = Xi·Pi°；氣相莫耳分率 Yi = Pi / P總。",
                optionAnalysis: {
                  A: "錯誤原因：0.25 為氣相中 A 的莫耳分率 YA（50 / 200），題目所求為 YB。",
                  B: "錯誤原因：0.50 為「液相」中 B 的莫耳分率 XB，氣相會富集較易揮發的 B。",
                  C: "正確原因：PB = 150 mmHg 佔總壓 200 mmHg 的 75%，故 YB = 0.75。",
                  D: "錯誤原因：誤以總壓除以純 B 蒸氣壓（200 / 300），公式套用錯誤。"
                }
              }
            },
            {
              id: "g2-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "將 9.0 g 某非揮發性非電解質完全溶於 250 g 純水中，測得此水溶液在 1 atm 下的凝固點為 -0.372°C。已知水的莫耳凝固點下降常數 Kf = 1.86°C/m，試求該溶質的分子量為何？",
              options: [
                { label: "A", text: "90" },
                { label: "B", text: "180" },
                { label: "C", text: "45" },
                { label: "D", text: "360" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算凝固點下降量：ΔTf = 0 - (-0.372) = 0.372°C。",
                  "步驟 2：求重量莫耳濃度 m（非電解質 i = 1）：m = ΔTf / Kf = 0.372 / 1.86 = 0.20 m。",
                  "步驟 3：溶劑水質量為 250 g = 0.250 kg，故溶質莫耳數 n = m × 0.250 = 0.20 × 0.250 = 0.050 mol。",
                  "步驟 4：求分子量 M = w / n = 9.0 / 0.050 = 180 g/mol。"
                ],
                conceptBasis: "ΔTf = Kf · (w / M) / W溶劑(kg)，注意溶劑質量單位必為公斤。",
                optionAnalysis: {
                  A: "錯誤原因：誤將溶劑 250 g 當成 0.500 kg（或誤代強電解質 i = 2），算出 n = 0.10 mol 而得 M = 9.0 / 0.10 = 90。",
                  B: "正確原因：算得 n = 0.050 mol，M = 9.0 / 0.050 = 180 g/mol（與葡萄糖分子量相符）。",
                  C: "錯誤原因：計算重量莫耳濃度時把 0.250 kg 乘反（誤算成 9.0 / 0.20 = 45，未考慮 250 g 僅為 1/4 kg）。",
                  D: "錯誤原因：誤將重量莫耳濃度 m 錯算為 0.10 m（或誤將溶劑 250 g 當成 0.125 kg），算出 n = 0.025 mol 而得 M = 9.0 / 0.025 = 360。"
                }
              }
            },
            {
              id: "g2-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "在 27°C 下，將 2.0 g 某非電解質蛋白質溶於水並定容配成 500 mL 水溶液，測得其滲透壓為 0.0492 atm（R = 0.082 atm·L/mol·K）。試求該蛋白質的分子量為多少 g/mol？",
              options: [
                { label: "A", text: "2000" },
                { label: "B", text: "1000" },
                { label: "C", text: "4000" },
                { label: "D", text: "200" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：換算溫度與溶液體積：T = 27 + 273 = 300 K；V = 500 mL = 0.500 L。",
                  "步驟 2：由滲透壓公式 π = CM·RT = [w / (M·V)]·RT 移項得 M = (w·RT) / (π·V)。",
                  "步驟 3：代入數值：RT = 0.082 × 300 = 24.6；M = (2.0 × 24.6) / (0.0492 × 0.500) = 49.2 / 0.0246 = 2000 g/mol。"
                ],
                conceptBasis: "滲透壓法測高分子分子量：π = (w/MV)RT。",
                optionAnalysis: {
                  A: "正確原因：CM = 0.0492 / 24.6 = 0.0020 M，n = 0.0020 × 0.500 = 0.0010 mol，M = 2.0 / 0.0010 = 2000 g/mol。",
                  B: "錯誤原因：誤將體積當作 1.0 L 計算，漏除 0.500 L。",
                  C: "錯誤原因：誤將 500 mL 錯代為 0.250 L，算成 (2.0 × 24.6) / (0.0492 × 0.250) = 4000。",
                  D: "錯誤原因：處理 0.0492 小數點時位移少一位。"
                }
              }
            },
            {
              id: "g2-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科挑戰",
              stem: "測得某 0.10 m 單質子弱酸 HA 水溶液的凝固點為 -0.2046°C（已知水的 Kf = 1.86°C/m）。試求該弱酸在此濃度下的解離百分率（α）為何？",
              options: [
                { label: "A", text: "1.0%" },
                { label: "B", text: "5.0%" },
                { label: "C", text: "10%" },
                { label: "D", text: "20%" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：由 ΔTf = i·Kf·m 求實測凡特荷夫因子 i：0.2046 = i × 1.86 × 0.10 = 0.186i ⇒ i = 0.2046 / 0.186 = 1.10。",
                  "步驟 2：單質子弱酸解離式為 HA ⇌ H⁺ + A⁻（完全解離時 n = 2），故 i = 1 + (2 - 1)α = 1 + α。",
                  "步驟 3：1 + α = 1.10 ⇒ α = 0.10 = 10%。"
                ],
                conceptBasis: "弱電解質由依數性質先求實測 i，再由 i = 1 + (n - 1)α 求得解離度 α。",
                optionAnalysis: {
                  A: "錯誤原因：小數點換算錯誤，α = 0.10 應為 10% 而非 1.0%。",
                  B: "錯誤原因：誤套 i = 1 + 2α（把 n = 2 直接當成 n - 1），算出 0.10 / 2 = 5.0%。",
                  C: "正確原因：i = 1.10，對單質子酸 i = 1 + α，故解離百分率為 10%。",
                  D: "錯誤原因：誤將 α = 0.10 多乘以完全解離離子數 2 得 20%（對應 i = 1.20、凝固點 -0.2232°C，與題給 -0.2046°C 不符）。"
                }
              }
            },
            {
              id: "g2-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科深化",
              stem: "[超綱延伸] 將乙醇（C2H5OH）與非極性的環己烷（C6H12）混合時，環己烷分子會插入乙醇分子之間並破壞原有的分子間氫鍵，使混合過程呈吸熱（ΔHmix > 0）。關於此非理想溶液之蒸氣壓與分餾特性，下列敘述何者正確？",
              options: [
                { label: "A", text: "此溶液對拉午耳定律呈負偏差，實測總蒸氣壓低於理想溶液預測值" },
                { label: "B", text: "混合後總體積會顯著小於混合前兩純液體體積之和（ΔVmix < 0）" },
                { label: "C", text: "此混合液在特定組成下易形成「最高沸點共沸物」" },
                { label: "D", text: "此溶液對拉午耳定律呈正偏差，且在特定組成下可形成無法以常壓簡單分餾完全分離的最低沸點共沸物" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：環己烷破壞乙醇間的強氫鍵，使混合後平均分子間引力減弱（異種引力 < 同種引力），故混合吸熱（ΔHmix > 0）、體積略膨脹（ΔVmix > 0）。",
                  "步驟 2：分子間引力減弱使分子更易逸出液面，實測總蒸氣壓高於拉午耳定律預測值，稱為「正偏差」。",
                  "步驟 3：顯著正偏差系統會在特定比例出現蒸氣壓極大值（對應沸點極小值），形成「最低沸點共沸物」，此時氣液相組成相同，無法靠常壓簡單分餾分離出純物質。"
                ],
                conceptBasis: "非理想溶液正偏差：異種引力弱 → ΔHmix > 0、P實 > P理 → 形成最低沸點共沸物。",
                optionAnalysis: {
                  A: "錯誤原因：引力減弱使蒸氣壓升高，屬於正偏差而非負偏差。",
                  B: "錯誤原因：分子間束縛力減弱，分子間距略增，通常表現為 ΔVmix > 0。",
                  C: "錯誤原因：最高沸點共沸物出現在「負偏差」系統（異種分子間形成更強引力，如氯仿＋丙酮）。",
                  D: "正確原因：正偏差蒸氣壓高於理想值，對應形成最低沸點共沸物，常壓分餾無法突破共沸點。"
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
      bookTitle: "選修化學 II：物質構造、反應速率與化學平衡",
      units: [
        {
          id: "g2-2-u1",
          gradeId: "g2",
          gradeLabel: "高二",
          semesterId: "g2-2",
          semesterLabel: "二下",
          bookLabel: "選修化學 II",
          code: "二下 Ch1",
          title: "原子軌域、分子構造與分子間作用力",
          subtitle: "量子數、電子組態例外、VSEPR、混成軌域、分子極性與氫鍵／凡得瓦力",
          examTags: ["分科必考", "選修化學 II", "結構與極性"],
          summary:
            "從四個量子數與基態電子組態出發，結合 VSEPR 理論與 sp/sp²/sp³ 混成軌域預測分子幾何與極性，進而解析氫鍵與凡得瓦力對物質熔沸點及溶解度的影響。",
          lessons: {
            basic: {
              focus: "熟記四量子數取值規則、Cr/Cu 電子組態例外與 VSEPR 基礎幾何。",
              keyPoints: [
                {
                  heading: "四個量子數 (n, l, ml, ms) 限制規則",
                  content:
                    "主量子數 n = 1, 2, 3... 決定殼層與主能量；角動量量子數 l = 0 ~ (n-1) 決定軌域形狀（0=s, 1=p, 2=d, 3=f）；磁量子數 ml = -l ~ +l 決定空間方位；自旋量子數 ms = +1/2 或 -1/2。",
                  formula: "n ≥ 1；0 ≤ l ≤ n-1；-l ≤ ml ≤ +l；ms = ±1/2",
                  svgCaption: "量子數 l 決定軌域形狀：s 球形、p 啞鈴形、d 四葉梅花形",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="s與p與d原子軌域形狀示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="42" width="136" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="172" y="42" width="136" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="326" y="42" width="136" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><line x1="48" y1="126" x2="124" y2="126" stroke="#94a3b8" stroke-width="1.2"/><line x1="86" y1="88" x2="86" y2="164" stroke="#94a3b8" stroke-width="1.2"/><circle cx="86" cy="126" r="28" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/><line x1="200" y1="126" x2="280" y2="126" stroke="#94a3b8" stroke-width="1.2"/><line x1="240" y1="84" x2="240" y2="168" stroke="#94a3b8" stroke-width="1.2"/><ellipse cx="240" cy="104" rx="14" ry="22" fill="#d1fae5" stroke="#059669" stroke-width="2"/><ellipse cx="240" cy="148" rx="14" ry="22" fill="#a7f3d0" stroke="#059669" stroke-width="2"/><line x1="354" y1="126" x2="434" y2="126" stroke="#94a3b8" stroke-width="1.2"/><line x1="394" y1="84" x2="394" y2="168" stroke="#94a3b8" stroke-width="1.2"/><ellipse cx="378" cy="110" rx="11" ry="18" transform="rotate(-45 378 110)" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><ellipse cx="410" cy="142" rx="11" ry="18" transform="rotate(-45 410 142)" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><ellipse cx="410" cy="110" rx="11" ry="18" transform="rotate(45 410 110)" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.8"/><ellipse cx="378" cy="142" rx="11" ry="18" transform="rotate(45 378 142)" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">原子軌域形狀與角動量量子數 l、方位數</text><text x="86" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">s 軌域（l = 0）</text><text x="86" y="186" text-anchor="middle" font-size="11" fill="#334155">球形對稱</text><text x="86" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">ml = 0（1 方位）</text><text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">p 軌域（l = 1）</text><text x="240" y="186" text-anchor="middle" font-size="11" fill="#334155">啞鈴形 (px, py, pz)</text><text x="240" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">ml = −1,0,+1（3）</text><text x="394" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">d 軌域（l = 2）</text><text x="394" y="186" text-anchor="middle" font-size="11" fill="#334155">四葉梅花形（dxy 等）</text><text x="394" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">ml = −2~+2（5）</text></g></svg>`
                },
                {
                  heading: "電子填入三原則與 Cr、Cu 例外",
                  content:
                    "依遞建原理（n+l 規則）、包立不相容原理（同一原子無兩電子四量子數全同）與洪德定則填入。半滿（d⁵）與全滿（d¹⁰）具額外穩定性，且過渡金屬游離成陽離子時「先失 4s 再失 3d」。",
                  formula: "24Cr：[Ar] 3d⁵ 4s¹；29Cu：[Ar] 3d¹⁰ 4s¹；Cu²⁺：[Ar] 3d⁹",
                  svgCaption: "構築能階順序（4s 先於 3d）與 Cr 半滿、Cu 全滿例外電子組態",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="電子能階構築填滿順序與Cr及Cu例外圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u4-k2-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="36" y1="212" x2="36" y2="46" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u4-k2-ax)"/><line x1="56" y1="204" x2="96" y2="204" stroke="#2563eb" stroke-width="2.6"/><line x1="56" y1="176" x2="96" y2="176" stroke="#2563eb" stroke-width="2.6"/><line x1="112" y1="154" x2="188" y2="154" stroke="#059669" stroke-width="2.6"/><line x1="56" y1="132" x2="96" y2="132" stroke="#2563eb" stroke-width="2.6"/><line x1="112" y1="108" x2="188" y2="108" stroke="#059669" stroke-width="2.6"/><line x1="56" y1="86" x2="96" y2="86" stroke="#dc2626" stroke-width="2.8"/><line x1="112" y1="68" x2="210" y2="68" stroke="#7c3aed" stroke-width="2.8"/><rect x="234" y="54" width="228" height="74" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><rect x="234" y="140" width="228" height="74" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><rect x="248" y="88" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="272" y="88" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="296" y="88" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="320" y="88" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="344" y="88" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="394" y="88" width="24" height="24" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/><rect x="248" y="174" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="272" y="174" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="296" y="174" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="320" y="174" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="344" y="174" width="24" height="24" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.4"/><rect x="394" y="174" width="24" height="24" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4"/><text x="24" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">E</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">構築能階順序（n+l）與 Cr / Cu 半全滿例外</text><text x="76" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">1s</text><text x="76" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">2s</text><text x="150" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">2p</text><text x="76" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">3s</text><text x="150" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">3p</text><text x="76" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">4s(先填)</text><text x="160" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">3d(後填)</text><text x="348" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">24Cr：[Ar] 3d⁵ 4s¹（半滿穩定）</text><text x="260" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">↑</text><text x="284" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">↑</text><text x="308" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">↑</text><text x="332" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">↑</text><text x="356" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">↑</text><text x="406" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">↑</text><text x="438" y="104" text-anchor="middle" font-size="11" fill="#dc2626">4s¹</text><text x="348" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">29Cu：[Ar] 3d¹⁰ 4s¹（先失 4s）</text><text x="260" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">⇅</text><text x="284" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">⇅</text><text x="308" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">⇅</text><text x="332" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">⇅</text><text x="356" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">⇅</text><text x="406" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">↑</text><text x="438" y="190" text-anchor="middle" font-size="11" fill="#dc2626">4s¹</text></g></svg>`
                },
                {
                  heading: "VSEPR 與中心原子混成軌域",
                  content:
                    "依中心原子「立體數 SN = σ 鍵數 + 孤對電子數」決定混成軌域：SN = 2 為 sp（直線 180°）、SN = 3 為 sp²（平面三角 120°）、SN = 4 為 sp³（四面體 109.5°）。孤對電子斥力大於鍵結對，會壓縮鍵角。",
                  formula: "斥力：LP-LP > LP-BP > BP-BP ⇒ CH4(109.5°) > NH3(107°) > H2O(104.5°)",
                  svgCaption: "VSEPR 立體幾何：孤對電子數增加使 sp³ 鍵角依序壓縮",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="VSEPR分子立體幾何與孤對斥力鍵角對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="14" y="42" width="84" height="178" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="106" y="42" width="84" height="178" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="198" y="42" width="84" height="178" rx="6" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/><rect x="290" y="42" width="84" height="178" rx="6" fill="#ffffff" stroke="#fde68a" stroke-width="1.4"/><rect x="382" y="42" width="84" height="178" rx="6" fill="#ffffff" stroke="#fecaca" stroke-width="1.4"/><line x1="28" y1="116" x2="84" y2="116" stroke="#334155" stroke-width="2.4"/><circle cx="56" cy="116" r="8" fill="#2563eb"/><circle cx="28" cy="116" r="6" fill="#059669"/><circle cx="84" cy="116" r="6" fill="#059669"/><line x1="148" y1="116" x2="148" y2="86" stroke="#334155" stroke-width="2.2"/><line x1="148" y1="116" x2="122" y2="132" stroke="#334155" stroke-width="2.2"/><line x1="148" y1="116" x2="174" y2="132" stroke="#334155" stroke-width="2.2"/><circle cx="148" cy="116" r="8" fill="#2563eb"/><circle cx="148" cy="86" r="6" fill="#059669"/><circle cx="122" cy="132" r="6" fill="#059669"/><circle cx="174" cy="132" r="6" fill="#059669"/><line x1="240" y1="116" x2="240" y2="84" stroke="#334155" stroke-width="2.2"/><line x1="240" y1="116" x2="216" y2="132" stroke="#334155" stroke-width="2.2"/><line x1="240" y1="116" x2="266" y2="130" stroke="#334155" stroke-width="2.2"/><line x1="240" y1="116" x2="244" y2="144" stroke="#334155" stroke-width="2.2"/><circle cx="240" cy="116" r="8" fill="#2563eb"/><circle cx="240" cy="84" r="5.5" fill="#94a3b8"/><circle cx="216" cy="132" r="5.5" fill="#94a3b8"/><circle cx="266" cy="130" r="5.5" fill="#94a3b8"/><circle cx="244" cy="144" r="5.5" fill="#94a3b8"/><ellipse cx="332" cy="94" rx="12" ry="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/><circle cx="328" cy="90" r="2.2" fill="#d97706"/><circle cx="336" cy="90" r="2.2" fill="#d97706"/><line x1="332" y1="116" x2="308" y2="136" stroke="#334155" stroke-width="2.2"/><line x1="332" y1="116" x2="356" y2="136" stroke="#334155" stroke-width="2.2"/><line x1="332" y1="116" x2="332" y2="144" stroke="#334155" stroke-width="2.2"/><circle cx="332" cy="116" r="8" fill="#7c3aed"/><circle cx="308" cy="136" r="5.5" fill="#94a3b8"/><circle cx="356" cy="136" r="5.5" fill="#94a3b8"/><circle cx="332" cy="144" r="5.5" fill="#94a3b8"/><ellipse cx="412" cy="96" rx="9" ry="14" transform="rotate(-28 412 96)" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/><ellipse cx="436" cy="96" rx="9" ry="14" transform="rotate(28 436 96)" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/><line x1="424" y1="116" x2="404" y2="140" stroke="#334155" stroke-width="2.2"/><line x1="424" y1="116" x2="444" y2="140" stroke="#334155" stroke-width="2.2"/><circle cx="424" cy="116" r="8" fill="#dc2626"/><circle cx="404" cy="140" r="5.5" fill="#94a3b8"/><circle cx="444" cy="140" r="5.5" fill="#94a3b8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">VSEPR 立體幾何與孤對電子斥力（LP-LP &gt; LP-BP &gt; BP-BP）</text><text x="56" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">直線 sp</text><text x="56" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">180°</text><text x="56" y="196" text-anchor="middle" font-size="11" fill="#475569">BeCl₂</text><text x="148" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">平面三角 sp²</text><text x="148" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">120°</text><text x="148" y="196" text-anchor="middle" font-size="11" fill="#475569">BF₃</text><text x="240" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">四面體 sp³</text><text x="240" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">109.5°</text><text x="240" y="196" text-anchor="middle" font-size="11" fill="#475569">CH₄ (0 LP)</text><text x="332" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">三角錐 sp³</text><text x="332" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">107°</text><text x="332" y="196" text-anchor="middle" font-size="11" fill="#475569">NH₃ (1 LP)</text><text x="424" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">彎曲形 sp³</text><text x="424" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">104.5°</text><text x="424" y="196" text-anchor="middle" font-size="11" fill="#475569">H₂O (2 LP)</text></g></svg>`
                },
                {
                  heading: "分子極性與分子間作用力強度排序",
                  content:
                    "非極性分子需鍵偶極向量完全抵銷（如 CO2、BF3、CCl4）。分子間作用力包含氫鍵（H 直接鍵結於 F、O、N）與凡得瓦力（偶極-偶極力、倫敦分散力）。",
                  formula: "一般小分子引力：氫鍵 > 偶極-偶極力 > 倫敦分散力（分子量相近時）",
                  svgCaption: "鍵偶極向量和決定分子極性，小分子間作用力強度為氫鍵大於凡得瓦力",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分子極性向量抵銷與分子間作用力排序圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u4-k4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g2u4-k4-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="42" width="214" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="250" y="42" width="210" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><circle cx="62" cy="96" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="126" cy="96" r="10" fill="#e2e8f0" stroke="#334155" stroke-width="1.8"/><circle cx="190" cy="96" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><line x1="112" y1="96" x2="76" y2="96" stroke="#2563eb" stroke-width="2.2" marker-end="url(#g2u4-k4-blue)"/><line x1="140" y1="96" x2="176" y2="96" stroke="#2563eb" stroke-width="2.2" marker-end="url(#g2u4-k4-blue)"/><circle cx="126" cy="158" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="96" cy="186" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><circle cx="156" cy="186" r="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><line x1="102" y1="180" x2="118" y2="166" stroke="#dc2626" stroke-width="2"/><line x1="150" y1="180" x2="134" y2="166" stroke="#dc2626" stroke-width="2"/><line x1="126" y1="144" x2="126" y2="126" stroke="#dc2626" stroke-width="2.4" marker-end="url(#g2u4-k4-red)"/><rect x="272" y="76" width="166" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><rect x="272" y="122" width="166" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="272" y="168" width="166" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">分子極性向量和與分子間作用力排序</text><text x="127" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">偶極矩抵銷 vs 疊加</text><text x="126" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">C</text><text x="62" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">O</text><text x="190" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">O</text><text x="126" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">CO₂：向量抵銷（非極性）</text><text x="126" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">O</text><text x="126" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">H₂O：向上疊加（極性）</text><text x="355" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">小分子引力強度（由強到弱）</text><text x="355" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">1. 氫鍵（H 直接接 F/O/N）</text><text x="355" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">2. 偶極-偶極力（極性分子）</text><text x="355" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">3. 倫敦分散力（皆具有）</text></g></svg>`
                }
              ],
              quickCheck:
                "過渡金屬失電子「先 4s 後 3d」；數混成看「σ 鍵＋孤對」（π 鍵不佔混成軌域）；比氫鍵看「H 有沒有直接牽手 F、O、N」！"
            },
            standard: {
              focus: "掌握有機分子 σ/π 鍵與共平面判斷、擴充八隅體幾何及氫鍵反常沸點規律。",
              keyPoints: [
                {
                  heading: "多重鍵結構：σ 鍵與 π 鍵計數",
                  content:
                    "單鍵 = 1σ；雙鍵 = 1σ + 1π（sp² 碳，不可自由旋轉）；三鍵 = 1σ + 2π（sp 碳，直線構形）。非環狀分子的 σ 鍵總數恆等於「總原子數 - 1」。",
                  formula: "非環狀分子：σ 鍵數 = 總原子數 - 1；每雙鍵貢獻 1π、每三鍵貢獻 2π",
                  svgCaption: "丙烯腈 CH₂=CH-C≡N 含 6σ 與 3π 鍵，全分子共平面",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="丙烯腈多重鍵sigma與pi鍵計數圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="24" y="48" width="432" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><line x1="64" y1="82" x2="108" y2="112" stroke="#2563eb" stroke-width="2.4"/><line x1="64" y1="142" x2="108" y2="112" stroke="#2563eb" stroke-width="2.4"/><line x1="124" y1="107" x2="196" y2="107" stroke="#dc2626" stroke-width="2.4"/><line x1="124" y1="117" x2="196" y2="117" stroke="#2563eb" stroke-width="2.4"/><line x1="212" y1="112" x2="212" y2="74" stroke="#2563eb" stroke-width="2.4"/><line x1="228" y1="112" x2="296" y2="112" stroke="#2563eb" stroke-width="2.4"/><line x1="324" y1="103" x2="394" y2="103" stroke="#dc2626" stroke-width="2.4"/><line x1="324" y1="112" x2="394" y2="112" stroke="#2563eb" stroke-width="2.4"/><line x1="324" y1="121" x2="394" y2="121" stroke="#dc2626" stroke-width="2.4"/><circle cx="114" cy="112" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="212" cy="112" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><circle cx="310" cy="112" r="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><circle cx="408" cy="112" r="14" fill="#d1fae5" stroke="#059669" stroke-width="2"/><circle cx="56" cy="78" r="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/><circle cx="56" cy="146" r="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/><circle cx="212" cy="64" r="10" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">多重鍵計數：丙烯腈 CH₂=CH−C≡N</text><text x="56" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">H</text><text x="56" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">H</text><text x="212" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">H</text><text x="114" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">C₁</text><text x="212" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">C₂</text><text x="310" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">C₃</text><text x="408" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">N</text><text x="160" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">1σ + 1π</text><text x="359" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">1σ + 2π</text><text x="114" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">sp²</text><text x="212" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">sp²</text><text x="310" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">sp (直線)</text><text x="150" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">藍線 σ 鍵 = 原子數−1 = 6</text><text x="356" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">紅線 π 鍵 = 1 + 2 = 3</text><text x="240" y="220" text-anchor="middle" font-size="11" fill="#475569">全分子 7 個原子共平面</text></g></svg>`
                },
                {
                  heading: "擴充八隅體（SN = 5 與 SN = 6）的 VSEPR 形狀",
                  content:
                    "SN = 5（三角雙錐電子組態）時孤對電子必優先佔據空間較寬的「赤道位置（120°）」：1 LP 為蹺蹺板（SF4）、2 LP 為 T 字形（ClF3）、3 LP 為直線形（XeF2）。SN = 6 時 2 LP 佔對立軸向呈平面四方形（XeF4）。",
                  formula: "XeF2（2BP+3LP）直線非極性；XeF4（4BP+2LP）平面四方非極性",
                  svgCaption: "擴充八隅體 VSEPR：孤對優先佔赤道位或相對軸向減小斥力",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="擴充八隅體SN5與SN6分子幾何形狀圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="16" y="42" width="106" height="178" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="130" y="42" width="106" height="178" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/><rect x="244" y="42" width="106" height="178" rx="6" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/><rect x="358" y="42" width="106" height="178" rx="6" fill="#ffffff" stroke="#d8b4fe" stroke-width="1.4"/><line x1="69" y1="84" x2="69" y2="152" stroke="#334155" stroke-width="2.2"/><line x1="69" y1="118" x2="96" y2="104" stroke="#334155" stroke-width="2.2"/><line x1="69" y1="118" x2="96" y2="132" stroke="#334155" stroke-width="2.2"/><ellipse cx="46" cy="118" rx="12" ry="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/><circle cx="69" cy="118" r="8" fill="#d97706"/><circle cx="69" cy="84" r="5.5" fill="#059669"/><circle cx="69" cy="152" r="5.5" fill="#059669"/><circle cx="96" cy="104" r="5.5" fill="#059669"/><circle cx="96" cy="132" r="5.5" fill="#059669"/><line x1="183" y1="84" x2="183" y2="152" stroke="#334155" stroke-width="2.2"/><line x1="183" y1="118" x2="214" y2="118" stroke="#334155" stroke-width="2.2"/><ellipse cx="162" cy="106" rx="11" ry="8" transform="rotate(25 162 106)" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/><ellipse cx="162" cy="130" rx="11" ry="8" transform="rotate(-25 162 130)" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/><circle cx="183" cy="118" r="8" fill="#059669"/><circle cx="183" cy="84" r="5.5" fill="#2563eb"/><circle cx="183" cy="152" r="5.5" fill="#2563eb"/><circle cx="214" cy="118" r="5.5" fill="#2563eb"/><line x1="297" y1="84" x2="297" y2="152" stroke="#334155" stroke-width="2.2"/><ellipse cx="274" cy="118" rx="11" ry="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/><ellipse cx="320" cy="108" rx="11" ry="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/><ellipse cx="320" cy="128" rx="11" ry="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4" stroke-dasharray="3,2"/><circle cx="297" cy="118" r="8" fill="#2563eb"/><circle cx="297" cy="84" r="5.5" fill="#059669"/><circle cx="297" cy="152" r="5.5" fill="#059669"/><polygon points="384,118 411,104 438,118 411,132" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/><ellipse cx="411" cy="90" rx="9" ry="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/><ellipse cx="411" cy="146" rx="9" ry="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="3,2"/><circle cx="411" cy="118" r="8" fill="#7c3aed"/><circle cx="384" cy="118" r="5.5" fill="#059669"/><circle cx="438" cy="118" r="5.5" fill="#059669"/><circle cx="411" cy="104" r="5.5" fill="#059669"/><circle cx="411" cy="132" r="5.5" fill="#059669"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">擴充八隅體 VSEPR：孤對優先佔空間最大位</text><text x="69" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">SF₄ (1 LP)</text><text x="69" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">蹺蹺板形</text><text x="69" y="198" text-anchor="middle" font-size="11" fill="#dc2626">極性</text><text x="183" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">ClF₃ (2 LP)</text><text x="183" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">T 字形</text><text x="183" y="198" text-anchor="middle" font-size="11" fill="#dc2626">極性</text><text x="297" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">XeF₂ (3 LP)</text><text x="297" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">直線形</text><text x="297" y="198" text-anchor="middle" font-size="11" fill="#059669">非極性</text><text x="411" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">XeF₄ (SN=6)</text><text x="411" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">平面四方形</text><text x="411" y="198" text-anchor="middle" font-size="11" fill="#059669">非極性</text></g></svg>`
                },
                {
                  heading: "分子間氫鍵 vs 分子內氫鍵與沸點異常",
                  content:
                    "15~17 族氫化物中 NH3、H2O、HF 因具分子間氫鍵而沸點反常偏高（H2O > HF > NH3，因每分子平均氫鍵數水為 2 條最多）。分子內氫鍵（如鄰硝基酚、順丁烯二酸）會減少分子間引力，使沸點與溶解度反而低於對位／反式異構物。",
                  formula: "沸點：H2O (100°C) > HF (19.5°C) > NH3 (-33°C) > CH4 (-161°C)",
                  svgCaption: "鄰硝基酚分子內氫鍵（沸點低）vs 對硝基酚分子間氫鍵（沸點高）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鄰硝基酚分子內氫鍵與對硝基酚分子間氫鍵對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="18" y="40" width="212" height="182" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.4"/><rect x="246" y="40" width="216" height="182" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/><polygon points="88,112 114,127 114,155 88,170 62,155 62,127" fill="#fef3c7" stroke="#334155" stroke-width="2"/><circle cx="88" cy="141" r="14" fill="none" stroke="#334155" stroke-width="1.5" stroke-dasharray="4,2"/><line x1="88" y1="112" x2="88" y2="92" stroke="#334155" stroke-width="2"/><line x1="94" y1="88" x2="120" y2="88" stroke="#334155" stroke-width="2"/><line x1="114" y1="127" x2="138" y2="122" stroke="#334155" stroke-width="2"/><line x1="150" y1="112" x2="150" y2="96" stroke="#334155" stroke-width="2"/><line x1="128" y1="88" x2="144" y2="88" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="3,2"/><polygon points="282,114 304,126 304,150 282,162 260,150 260,126" fill="#dbeafe" stroke="#334155" stroke-width="1.8"/><circle cx="282" cy="138" r="11" fill="none" stroke="#334155" stroke-width="1.3" stroke-dasharray="3,2"/><line x1="304" y1="138" x2="324" y2="138" stroke="#334155" stroke-width="2"/><line x1="336" y1="138" x2="366" y2="138" stroke="#dc2626" stroke-width="2.8" stroke-dasharray="4,3"/><polygon points="416,114 438,126 438,150 416,162 394,150 394,126" fill="#dbeafe" stroke="#334155" stroke-width="1.8"/><circle cx="416" cy="138" r="11" fill="none" stroke="#334155" stroke-width="1.3" stroke-dasharray="3,2"/><line x1="376" y1="138" x2="394" y2="138" stroke="#334155" stroke-width="2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">鄰硝基酚（分子內氫鍵）vs 對硝基酚（分子間氫鍵）</text><text x="124" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">鄰硝基酚（分子內）</text><text x="84" y="88" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">O</text><text x="124" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">H</text><text x="158" y="92" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">O</text><text x="160" y="126" text-anchor="start" font-size="11" font-weight="700" fill="#334155">NO₂</text><text x="124" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">自行成環、分子間引力弱</text><text x="124" y="210" text-anchor="middle" font-size="11" fill="#475569">沸點較低（216°C）</text><text x="354" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">對硝基酚（分子間）</text><text x="328" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">O−H</text><text x="374" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">O₂N</text><text x="352" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">分子間氫鍵串聯</text><text x="354" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">分子間牽引力顯著增強</text><text x="354" y="210" text-anchor="middle" font-size="11" fill="#475569">沸點較高（279°C）</text></g></svg>`
                }
              ],
              examTrend:
                "分科測驗高頻結合「有機藥物分子結構圖」要求判讀 sp/sp²/sp³ 碳數、σ/π 鍵數、是否共平面，以及解釋同分異構物（如乙醇 vs 二甲醚、鄰 vs 對硝基酚）之沸點差異。"
            },
            advanced: {
              focus: "辨析形式電荷與共振結構穩定度、離域 π 鍵與分子軌域（MO）理論。",
              keyPoints: [
                {
                  heading: "形式電荷（Formal Charge）與最佳路易斯結構",
                  content:
                    "形式電荷 FC = 價電子數 - 孤對電子數 - (1/2)鍵結電子數。最穩定的路易斯結構應使各原子 FC 最接近 0，且負形式電荷優先落在電負度較大的原子上。",
                  formula: "FC = V - N孤對 - (1/2)B鍵結",
                  isExtended: false,
                  svgCaption: "形式電荷越接近 0 越穩定：CO₂ 雙雙鍵結構優於單三鍵電荷分離結構",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="形式電荷判定最佳路易斯結構對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="46" width="212" height="172" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.8"/><rect x="248" y="46" width="212" height="172" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.8"/><line x1="76" y1="118" x2="112" y2="118" stroke="#334155" stroke-width="2.2"/><line x1="76" y1="126" x2="112" y2="126" stroke="#334155" stroke-width="2.2"/><line x1="140" y1="118" x2="176" y2="118" stroke="#334155" stroke-width="2.2"/><line x1="140" y1="126" x2="176" y2="126" stroke="#334155" stroke-width="2.2"/><circle cx="62" cy="122" r="14" fill="#d1fae5" stroke="#059669" stroke-width="2"/><circle cx="126" cy="122" r="14" fill="#d1fae5" stroke="#059669" stroke-width="2"/><circle cx="190" cy="122" r="14" fill="#d1fae5" stroke="#059669" stroke-width="2"/><line x1="304" y1="122" x2="340" y2="122" stroke="#334155" stroke-width="2.2"/><line x1="368" y1="115" x2="404" y2="115" stroke="#334155" stroke-width="2"/><line x1="368" y1="122" x2="404" y2="122" stroke="#334155" stroke-width="2"/><line x1="368" y1="129" x2="404" y2="129" stroke="#334155" stroke-width="2"/><circle cx="290" cy="122" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><circle cx="354" cy="122" r="14" fill="#f1f5f9" stroke="#475569" stroke-width="2"/><circle cx="418" cy="122" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">形式電荷 FC = V − N孤對 − ½B鍵結</text><text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">最穩定結構（O=C=O）</text><text x="62" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">O</text><text x="126" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">C</text><text x="190" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#065f46">O</text><text x="62" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">FC=0</text><text x="126" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">FC=0</text><text x="190" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">FC=0</text><text x="126" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">各原子形式電荷皆為 0</text><text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">次要結構（O−C≡O）</text><text x="290" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">O</text><text x="354" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">C</text><text x="418" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">O</text><text x="290" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">FC=−1</text><text x="354" y="156" text-anchor="middle" font-size="11" fill="#475569">FC=0</text><text x="418" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">FC=+1</text><text x="354" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">正電荷落於高電負度 O 不穩</text></g></svg>`
                },
                {
                  heading: "共振與平均鍵級（CO3²⁻、NO3⁻、O3、C6H6）",
                  content:
                    "多個等價共振結構代表 π 電子離域分布於多個原子間，使所有等效鍵長完全相等並介於單鍵與雙鍵之間（如 CO3²⁻ 鍵級 4/3、O3 與苯鍵級 1.5）。",
                  formula: "平均鍵級 = 總共價鍵數 / 共振鍵位數",
                  isExtended: false,
                  svgCaption: "碳酸根 CO₃²⁻ 共振使 π 電子離域，三鍵等長（鍵級 4/3）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="碳酸根共振結構與平均鍵級混成體示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="54" width="276" height="122" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><rect x="322" y="54" width="138" height="122" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/><line x1="68" y1="118" x2="68" y2="82" stroke="#dc2626" stroke-width="2.2"/><line x1="74" y1="118" x2="74" y2="82" stroke="#334155" stroke-width="2.2"/><line x1="71" y1="118" x2="44" y2="142" stroke="#334155" stroke-width="2.2"/><line x1="71" y1="118" x2="98" y2="142" stroke="#334155" stroke-width="2.2"/><circle cx="71" cy="118" r="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/><line x1="160" y1="118" x2="160" y2="82" stroke="#334155" stroke-width="2.2"/><line x1="157" y1="116" x2="130" y2="140" stroke="#dc2626" stroke-width="2.2"/><line x1="163" y1="120" x2="136" y2="144" stroke="#334155" stroke-width="2.2"/><line x1="160" y1="118" x2="187" y2="142" stroke="#334155" stroke-width="2.2"/><circle cx="160" cy="118" r="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/><line x1="248" y1="118" x2="248" y2="82" stroke="#334155" stroke-width="2.2"/><line x1="248" y1="118" x2="221" y2="142" stroke="#334155" stroke-width="2.2"/><line x1="245" y1="120" x2="272" y2="144" stroke="#334155" stroke-width="2.2"/><line x1="251" y1="116" x2="278" y2="140" stroke="#dc2626" stroke-width="2.2"/><circle cx="248" cy="118" r="9" fill="#e2e8f0" stroke="#334155" stroke-width="1.6"/><line x1="391" y1="118" x2="391" y2="82" stroke="#334155" stroke-width="2.2"/><line x1="396" y1="118" x2="396" y2="82" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3,2"/><line x1="391" y1="118" x2="360" y2="142" stroke="#334155" stroke-width="2.2"/><line x1="387" y1="114" x2="356" y2="138" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3,2"/><line x1="391" y1="118" x2="422" y2="142" stroke="#334155" stroke-width="2.2"/><line x1="395" y1="114" x2="426" y2="138" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3,2"/><circle cx="391" cy="118" r="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">碳酸根 CO₃²⁻ 共振與平均鍵級（4/3）</text><text x="114" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">↔</text><text x="204" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">↔</text><text x="309" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">≡</text><text x="71" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">C</text><text x="160" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">C</text><text x="248" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">C</text><text x="391" y="122" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">C</text><text x="158" y="198" text-anchor="middle" font-size="11" fill="#334155">三個等價共振結構（雙鍵輪流分配）</text><text x="391" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">實際共振混成體</text><text x="391" y="216" text-anchor="middle" font-size="11" fill="#6d28d9">三鍵等長・鍵級 4/3</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "分子軌域理論（MO Theory）與 O2 順磁性之解釋",
                  content:
                    "路易斯與價鍵理論（VB）無法解釋實驗測得 O2 具順磁性。分子軌域理論將原子軌域線性組合成鍵結軌域（σ、π）與反鍵結軌域（σ*、π*），O2 的最後兩個電子分佔兩個簡併 π*2p 軌域形成 2 個未成對電子，完美解釋順磁性與 O2⁺/O2⁻ 鍵長變化。",
                  formula: "鍵級 BO = (鍵結電子數 - 反鍵結電子數) / 2；O2 之 BO = 2（2 未成對電子）",
                  svgCaption: "O₂ 分子軌域能階圖：π*2p 含兩個平行未成對電子，具順磁性",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="O2分子軌域MO能階圖與順磁性解釋" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u4-e1-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="36" y1="220" x2="36" y2="40" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u4-e1-ax)"/><line x1="56" y1="110" x2="104" y2="110" stroke="#64748b" stroke-width="2"/><line x1="322" y1="110" x2="370" y2="110" stroke="#64748b" stroke-width="2"/><line x1="56" y1="192" x2="104" y2="192" stroke="#64748b" stroke-width="2"/><line x1="322" y1="192" x2="370" y2="192" stroke="#64748b" stroke-width="2"/><line x1="176" y1="52" x2="224" y2="52" stroke="#94a3b8" stroke-width="2.2"/><rect x="148" y="68" width="104" height="26" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/><line x1="158" y1="86" x2="192" y2="86" stroke="#dc2626" stroke-width="2.4"/><line x1="208" y1="86" x2="242" y2="86" stroke="#dc2626" stroke-width="2.4"/><line x1="158" y1="126" x2="192" y2="126" stroke="#2563eb" stroke-width="2.4"/><line x1="208" y1="126" x2="242" y2="126" stroke="#2563eb" stroke-width="2.4"/><line x1="176" y1="152" x2="224" y2="152" stroke="#2563eb" stroke-width="2.4"/><line x1="176" y1="176" x2="224" y2="176" stroke="#d97706" stroke-width="2.2"/><line x1="176" y1="204" x2="224" y2="204" stroke="#059669" stroke-width="2.2"/><line x1="104" y1="110" x2="158" y2="86" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/><line x1="104" y1="110" x2="158" y2="126" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/><line x1="322" y1="110" x2="242" y2="86" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/><line x1="322" y1="110" x2="242" y2="126" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/><text x="24" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">E</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">O₂ 分子軌域（MO）能階圖（12 價電子）</text><text x="80" y="102" text-anchor="middle" font-size="11" fill="#475569">O (2p⁴)</text><text x="346" y="102" text-anchor="middle" font-size="11" fill="#475569">O (2p⁴)</text><text x="80" y="184" text-anchor="middle" font-size="11" fill="#475569">O (2s²)</text><text x="346" y="184" text-anchor="middle" font-size="11" fill="#475569">O (2s²)</text><text x="234" y="56" text-anchor="start" font-size="11" fill="#64748b">σ*2p</text><text x="175" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">↑</text><text x="225" y="83" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">↑</text><text x="258" y="80" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">π*2p (2未成對)</text><text x="175" y="123" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">⇅</text><text x="225" y="123" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">⇅</text><text x="252" y="130" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">π2p</text><text x="200" y="149" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">⇅</text><text x="234" y="156" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">σ2p</text><text x="200" y="173" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">⇅</text><text x="234" y="180" text-anchor="start" font-size="11" fill="#b45309">σ*2s</text><text x="200" y="201" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">⇅</text><text x="234" y="208" text-anchor="start" font-size="11" fill="#059669">σ2s</text><text x="424" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">順磁性！</text><text x="424" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">BO=(8−4)/2</text><text x="424" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">= 2 (雙鍵)</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "第二週期雙原子分子的 s-p 混成軌域能階反轉",
                  content:
                    "對 B2、C2、N2（Z ≤ 7），2s 與 2p 能階相近導致 σ2p 能量被推升至 π2p 之上（π2p < σ2p）；對 O2、F2（Z ≥ 8）則恢復正常能階（σ2p < π2p），故 B2 呈順磁性而 C2、N2 呈反磁性。",
                  formula: "Z ≤ 7：π2p < σ2p < π*2p < σ*2p；Z ≥ 8：σ2p < π2p < π*2p < σ*2p"
                }
              ]
            }
          },
          confusions: [
            {
              title: "電子組態幾何（電子對排列）vs 分子形狀（原子骨架）",
              compareTable: {
                headers: ["範例分子", "SN (BP+LP)", "中心混成", "電子對幾何", "分子實際形狀與極性"],
                rows: [
                  ["CH4 / NH3 / H2O", "4 (4+0 / 3+1 / 2+2)", "皆為 sp³", "皆為四面體", "正四面體(非極) / 三角錐(極) / 彎曲形(極)"],
                  ["BF3 / SO2", "3 (3+0 / 2+1)", "皆為 sp²", "皆為平面三角", "平面三角形(非極) / 彎曲形(極)"],
                  ["SF4 / ClF3 / XeF2", "5 (4+1 / 3+2 / 2+3)", "擴充八隅體", "皆為三角雙錐", "蹺蹺板(極) / T 字形(極) / 直線形(非極)"]
                ]
              },
              trapAlert:
                "常犯錯誤：看到 H2O 與 SO2 都是彎曲形，就誤以為兩者混成軌域相同！其實 H2O 的氧有 2 對孤對（SN = 4，sp³，104.5°），而 SO2 的硫僅有 1 對孤對（SN = 3，sp²，約 119°）。"
            },
            {
              title: "氫鍵形成條件與「分子間 vs 分子內氫鍵」對比",
              compareTable: {
                headers: ["比較類型", "形成條件／實例", "對沸點與水溶性之影響"],
                rows: [
                  ["無氫鍵（僅偶極／分散力）", "二甲醚 CH3OCH3、丙酮（純液體）、HCl", "分子內雖有 O 或 Cl，但 H 接在 C 上或 Cl 電負度／半徑不符，純液體間無氫鍵"],
                  ["分子間氫鍵", "H2O、HF、NH3、乙醇、對硝基酚、反丁烯二酸", "大幅強化分子間牽引力 ⇒ 沸點顯著升高、易溶於水"],
                  ["分子內氫鍵", "鄰硝基酚、水楊酸（鄰羥基苯甲酸）、順丁烯二酸", "分子自行首尾結合，減少與鄰近分子作用 ⇒ 沸點較對位／反式低、較易水蒸氣蒸餾"]
                ]
              },
              trapAlert:
                "純丙酮（CH3COCH3）分子之間「不能」形成氫鍵，但把丙酮溶於水時，丙酮的羰基氧可作為氫鍵受體與水分子的 H 形成「溶質-溶劑氫鍵」，故丙酮仍與水完全互溶！"
            }
          ],
          questions: [
            {
              id: "g2-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "下列哪一組四個量子數 (n, l, ml, ms) 在量子力學上是「合法允許」的電子狀態？",
              options: [
                { label: "A", text: "(2, 2, 0, +1/2)" },
                { label: "B", text: "(3, 1, -2, -1/2)" },
                { label: "C", text: "(3, 2, -2, +1/2)" },
                { label: "D", text: "(4, 0, 0, 0)" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：檢驗量子數限制條件：n 為正整數；0 ≤ l ≤ n - 1；-l ≤ ml ≤ +l；ms = +1/2 或 -1/2。",
                  "步驟 2：逐一檢查：(C) 中 n = 3，l = 2 ≤ 2（3d 軌域），ml = -2 介於 -2 ~ +2，ms = +1/2，全部合法。"
                ],
                conceptBasis: "量子數規則：l 最大為 n - 1，|ml| ≤ l，ms 僅可為 ±1/2。",
                optionAnalysis: {
                  A: "錯誤原因：當 n = 2 時，l 僅能為 0 或 1，不可能等於 2（不存在 2d 軌域）。",
                  B: "錯誤原因：當 l = 1（p 軌域）時，ml 僅能為 -1、0、+1，不可能為 -2。",
                  C: "正確原因：完全符合四個量子數的數學限制，對應 3d 軌域中的一個電子。",
                  D: "錯誤原因：自旋量子數 ms 僅能為 +1/2 或 -1/2，不能為 0。"
                }
              }
            },
            {
              id: "g2-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎",
              stem: "關於鉻（24Cr）與銅（29Cu）及其常見離子的基態電子組態，下列敘述何者正確？",
              options: [
                { label: "A", text: "Cr 原子基態電子組態為 [Ar] 3d⁴ 4s²" },
                { label: "B", text: "Cu²⁺ 離子基態電子組態為 [Ar] 3d⁹" },
                { label: "C", text: "Cr³⁺ 離子基態電子組態為 [Ar] 3d² 4s¹" },
                { label: "D", text: "Cu 原子在基態時具有 0 個未成對電子" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：Cr（24）採 d⁵ 半滿穩定組態：[Ar] 3d⁵ 4s¹；Cu（29）採 d¹⁰ 全滿穩定組態：[Ar] 3d¹⁰ 4s¹。",
                  "步驟 2：過渡金屬形成陽離子時必先失去最外層（主量子數較大）的 4s 電子，再失去 3d 電子。",
                  "步驟 3：Cu²⁺ 由 [Ar] 3d¹⁰ 4s¹ 失去 1 個 4s 與 1 個 3d 電子，故為 [Ar] 3d⁹。"
                ],
                conceptBasis: "半滿（3d⁵）／全滿（3d¹⁰）組態例外，及過渡金屬游離「先失 4s 再失 3d」原則。",
                optionAnalysis: {
                  A: "錯誤原因：Cr 為半滿例外，基態應為 [Ar] 3d⁵ 4s¹。",
                  B: "正確原因：Cu 先失去 4s¹ 再失去 1 個 3d 電子，形成 [Ar] 3d⁹。",
                  C: "錯誤原因：Cr³⁺ 應先失去 4s¹ 再失去 2 個 3d 電子，正確組態為 [Ar] 3d³。",
                  D: "錯誤原因：Cu 基態為 [Ar] 3d¹⁰ 4s¹，在 4s 軌域上有 1 個未成對電子。"
                }
              }
            },
            {
              id: "g2-2-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "比較 CH4、NH3、H2O 三個分子的中心原子混成軌域與鍵角大小，下列敘述何者正確？",
              options: [
                { label: "A", text: "三者中心原子皆採 sp³ 混成，鍵角大小順序為 CH4 > NH3 > H2O" },
                { label: "B", text: "三者中心原子皆採 sp³ 混成，故鍵角皆相等為 109.5°" },
                { label: "C", text: "H2O 為彎曲形，故其中心氧原子採 sp² 混成" },
                { label: "D", text: "NH3 為平面三角形，鍵角為 120°" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：計算三者中心原子立體數（σ 鍵數 + 孤對數）：CH4 = 4 + 0 = 4；NH3 = 3 + 1 = 4；H2O = 2 + 2 = 4，故皆採 sp³ 混成。",
                  "步驟 2：孤對電子（LP）電子雲較寬，斥力大小為 LP-LP > LP-BP > BP-BP。",
                  "步驟 3：孤對數越多，對鍵結對的擠壓越強，故鍵角：CH4 (109.5°) > NH3 (107°) > H2O (104.5°)。"
                ],
                conceptBasis: "VSEPR 理論：立體數決定混成軌域，孤對電子斥力壓縮鍵角。",
                optionAnalysis: {
                  A: "正確原因：三者皆為 SN = 4（sp³），隨孤對電子數由 0 → 1 → 2 增加，鍵角遞減。",
                  B: "錯誤原因：忽略孤對電子與鍵結對斥力不等，僅正四面體 CH4 為 109.5°。",
                  C: "錯誤原因：H2O 的氧原子有 2 鍵結對與 2 孤對（共 4 組電子對），屬於 sp³ 混成。",
                  D: "錯誤原因：NH3 有 1 對孤對電子，實際形狀為三角錐形（約 107°），非平面三角形。"
                }
              }
            },
            {
              id: "g2-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "下列哪一組物質中的兩個分子，皆屬於「分子內含有極性共價鍵，但分子整體為非極性分子」？",
              options: [
                { label: "A", text: "CO2 與 SO2" },
                { label: "B", text: "BF3 與 NH3" },
                { label: "C", text: "CCl4 與 CHCl3" },
                { label: "D", text: "BF3 與 CCl4" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：極性鍵指不同原子間電負度不同所形成之共價鍵；分子整體非極性需各鍵偶極向量和為零（幾何高度對稱）。",
                  "步驟 2：BF3 為對稱平面三角形（B-F 極性鍵互相抵銷）；CCl4 為對稱正四面體（C-Cl 極性鍵互相抵銷），兩者皆為非極性分子。"
                ],
                conceptBasis: "分子極性為各鍵偶極矩與孤對偶極的空間向量和；高度對稱且外圍原子相同者為非極性分子。",
                optionAnalysis: {
                  A: "錯誤原因：CO2 為直線形非極性分子，但 SO2 有 1 對孤對電子呈彎曲形，為極性分子。",
                  B: "錯誤原因：NH3 為三角錐形，鍵偶極無法抵銷，為極性分子。",
                  C: "錯誤原因：CHCl3（氯仿）四個鍵結原子不全相同，空間不對稱，為極性分子。",
                  D: "正確原因：BF3（平面三角）與 CCl4（正四面體）皆含極性鍵且幾何完全對稱，整體偶極矩為 0。"
                }
              }
            },
            {
              id: "g2-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "下列關於氫鍵與物質沸點高低的敘述，何者正確？",
              options: [
                { label: "A", text: "因電負度 F > O，單條 HF 氫鍵強於 H2O，故常壓下純 HF 的沸點高於純 H2O" },
                { label: "B", text: "二甲醚（CH3OCH3）因分子內同時含有氧原子與氫原子，純物質分子間可形成氫鍵" },
                { label: "C", text: "鄰硝基酚因容易形成分子內氫鍵，反而削弱分子間引力，故其沸點低於對硝基酚" },
                { label: "D", text: "第 14 族氫化物 CH4、SiH4、GeH4、SnH4 中，因 CH4 具有最強氫鍵故沸點最高" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：檢驗氫鍵條件：氫原子必須「直接鍵結」在 F、O、N 上。",
                  "步驟 2：鄰硝基酚的 -OH 與相鄰 -NO2 距離近，易自行形成「分子內氫鍵」，減少了分子與分子之間的交互作用；對硝基酚只能形成「分子間氫鍵」，因此鄰硝基酚沸點顯著較低。"
                ],
                conceptBasis: "分子間氫鍵提高沸點；分子內氫鍵降低分子間引力反而使沸點降低；水的立體氫鍵網絡使其沸點高於 HF。",
                optionAnalysis: {
                  A: "錯誤原因：雖然單條 H-F…H 氫鍵較強，但每個 H2O 平均可形成 2 條立體網狀氫鍵（HF 平均 1 條鏈狀），故 H2O 沸點（100°C）遠高於 HF（19.5°C）。",
                  B: "錯誤原因：二甲醚的所有 H 皆鍵結在 C 上而非 O 上，純二甲醚分子間無法形成氫鍵。",
                  C: "正確原因：分子內氫鍵降低了分子間作用力，故鄰硝基酚沸點低於形成分子間氫鍵的對硝基酚。",
                  D: "錯誤原因：第 14 族氫化物皆無氫鍵，僅靠倫敦分散力，分子量越大分散力越強，故 CH4 沸點最低、SnH4 最高。"
                }
              }
            },
            {
              id: "g2-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "丙烯腈（CH2=CH-C≡N）是製造合成纖維的重要單體。關於一個丙烯腈分子的共價鍵數目與混成軌域，下列敘述何者正確？",
              options: [
                { label: "A", text: "分子中共有 6 個 σ 鍵與 2 個 π 鍵" },
                { label: "B", text: "分子中共有 6 個 σ 鍵與 3 個 π 鍵，且三個碳原子包含 sp² 與 sp 兩種混成軌域" },
                { label: "C", text: "分子中共有 9 個 σ 鍵與 3 個 π 鍵" },
                { label: "D", text: "三個碳原子皆採 sp² 混成，且分子中所有原子無法共平面" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：寫出完整結構：H2C(1)=CH(2)-C(3)≡N，全分子共 3C + 3H + 1N = 7 個原子且無環狀結構。",
                  "步驟 2：計算 σ 鍵數 = 總原子數 - 1 = 7 - 1 = 6 個（3 個 C-H + 2 個 C-C + 1 個 C-N）。",
                  "步驟 3：計算 π 鍵數 = 雙鍵貢獻 1 個 + 三鍵貢獻 2 個 = 3 個。",
                  "步驟 4：判定碳原子混成：C(1) 與 C(2) 具雙鍵（各 3 個 σ 鍵）為 sp²；C(3) 具三鍵（2 個 σ 鍵）為 sp。因 sp² 平面與 sp 直線延伸共面，全分子 7 原子共平面。"
                ],
                conceptBasis: "非環分子 σ 鍵 = 原子數 - 1；雙鍵含 1σ+1π（sp²）、三鍵含 1σ+2π（sp）。",
                optionAnalysis: {
                  A: "錯誤原因：三鍵含有 2 個 π 鍵加上雙鍵 1 個 π 鍵，總計應為 3 個 π 鍵而非 2 個。",
                  B: "正確原因：共有 6 個 σ 鍵與 3 個 π 鍵，三個碳分別為 sp²、sp²、sp。",
                  C: "錯誤原因：9 是 σ 鍵與 π 鍵的總共價鍵數（6 + 3），不能全部算成 σ 鍵。",
                  D: "錯誤原因：氰基碳 C(3) 為 sp 混成而非 sp²，且全分子 7 個原子實際上完全共平面。"
                }
              }
            },
            {
              id: "g2-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科挑戰",
              stem: "依據 VSEPR 理論判斷下列擴充八隅體分子的孤對電子數、幾何形狀與極性，何者完全正確？",
              options: [
                { label: "A", text: "XeF2 中心原子具有 3 對孤對電子，幾何形狀為直線形，屬非極性分子" },
                { label: "B", text: "SF4 中心原子無孤對電子，幾何形狀為正四面體，屬非極性分子" },
                { label: "C", text: "ClF3 幾何形狀為平面三角形，屬非極性分子" },
                { label: "D", text: "XeF4 幾何形狀為正四面體，屬非極性分子" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：分析 XeF2：Xe 有 8 價電子，與 2 個 F 形成 2 鍵結對後剩 6 電子 = 3 對孤對（SN = 5，三角雙錐電子組態）。",
                  "步驟 2：SN = 5 時 3 對孤對全佔赤道位（互呈 120° 空間最大），2 個 F 佔上下軸向呈 180° 直線形，偶極完全抵銷故為非極性分子。",
                  "步驟 3：檢驗其餘選項：SF4（4BP+1LP）蹺蹺板形極性；ClF3（3BP+2LP）T 字形極性；XeF4（4BP+2LP）平面四方形非極性。"
                ],
                conceptBasis: "SN = 5 孤對優先佔赤道位；SN = 6 兩孤對佔相對軸向。",
                optionAnalysis: {
                  A: "正確原因：XeF2 為 2BP + 3LP，兩氟居軸向成直線形，整體對稱無偶極矩。",
                  B: "錯誤原因：S 有 6 價電子，接 4 個 F 後尚有 1 對孤對電子，形狀為蹺蹺板形且具極性。",
                  C: "錯誤原因：Cl 有 7 價電子，接 3 個 F 後尚有 2 對孤對電子，形狀為 T 字形且具極性。",
                  D: "錯誤原因：XeF4 有 2 對孤對電子（SN = 6），分子形狀為平面四方形，並非正四面體。"
                }
              }
            },
            {
              id: "g2-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科深化",
              stem: "[超綱延伸] 依據分子軌域理論（MO Theory），氧分子 O2 的 12 個價電子組態為 (σ2s)²(σ*2s)²(σ2p)²(π2p)⁴(π*2p)²。據此判斷下列關於 O2、O2⁻（超氧離子）與 O2²⁻（過氧離子）的敘述，何者正確？",
              options: [
                { label: "A", text: "O2 的鍵級為 2，且兩個 π*2p 電子成對排列而具反磁性" },
                { label: "B", text: "O2⁻ 的鍵級為 2.5，故其 O-O 鍵長比 O2 更短" },
                { label: "C", text: "O2²⁻ 的鍵級為 1，且具有 2 個未成對電子呈順磁性" },
                { label: "D", text: "O2 具有 2 個未成對電子呈順磁性；當獲得 1 個電子形成 O2⁻ 時，鍵級由 2 降為 1.5，鍵長變長" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：套用鍵級公式 BO = (鍵結電子數 - 反鍵結電子數) / 2。",
                  "步驟 2：O2 有 8 個鍵結電子（σ2s², σ2p², π2p⁴）與 4 個反鍵結電子（σ*2s², π*2p²），BO = (8 - 4)/2 = 2；依洪德定則，2 個電子分佔兩個簡併 π*2p 軌域，故有 2 個未成對電子（順磁性）。",
                  "步驟 3：O2⁻ 多得 1 個電子填入反鍵結軌域 π*2p，反鍵結電子增為 5，BO = (8 - 5)/2 = 1.5；鍵級減小導致鍵能變弱、鍵長變長。",
                  "步驟 4：O2²⁻ 之 π*2p 填滿 4 電子，BO = (8 - 6)/2 = 1，所有電子皆成對呈反磁性。"
                ],
                conceptBasis: "MO 理論：電子填入反鍵結軌域會降低鍵級、拉長鍵長；未成對電子產生順磁性。",
                optionAnalysis: {
                  A: "錯誤原因：兩個 π*2p 軌域能量相同（簡併），依洪德定則兩電子必分佔不同軌域且自旋平行，具順磁性。",
                  B: "錯誤原因：獲得電子進入反鍵結軌域使鍵級「下降」為 1.5、鍵長變長；鍵級 2.5 且鍵長較短的是失去電子的 O2⁺。",
                  C: "錯誤原因：O2²⁻ 的 π*2p 軌域全滿（4 電子），沒有未成對電子，屬反磁性。",
                  D: "正確原因：O2 具 2 未成對電子為順磁性，變為 O2⁻ 後鍵級由 2 降至 1.5，鍵長增長。"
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
          bookLabel: "選修化學 II",
          code: "二下 Ch2",
          title: "化學反應速率",
          subtitle: "反應速率定義、碰撞學說與活化能、初速率法推導速率定律、半生期與催化劑",
          examTags: ["分科必考", "選修化學 II", "動力學實驗"],
          summary:
            "建立反應速率與化學計量係數之比例關係，從碰撞學說與位能圖剖析溫度與催化劑對速率的影響，並熟練初速率實驗法、零／一／二級半生期及反應機構推導。",
          lessons: {
            basic: {
              focus: "掌握速率係數比、碰撞學說條件、活化能位能圖與速率常數 k 之單位。",
              keyPoints: [
                {
                  heading: "反應速率與化學計量係數關係",
                  content:
                    "對反應 aA + bB → cC + dD，同一時間內各物種之消耗或生成速率比等於其平衡係數比；定義統一反應速率 R 時須各自除以係數。",
                  formula: "R = -Δ[A]/(aΔt) = -Δ[B]/(bΔt) = +Δ[C]/(cΔt) = +Δ[D]/(dΔt)",
                  svgCaption: "各物種濃度變化斜率比等於平衡係數比（2 : 4 : 1）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="反應速率與化學計量係數濃度時間曲線" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-k1-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="60" y1="196" x2="60" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k1-ax)"/><line x1="60" y1="196" x2="448" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k1-ax)"/><path d="M 60 196 Q 170 86 380 62" fill="none" stroke="#dc2626" stroke-width="2.6"/><path d="M 60 112 Q 170 166 380 184" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M 60 196 Q 170 166 380 156" fill="none" stroke="#059669" stroke-width="2.6"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">2N₂O₅(g) → 4NO₂(g) + O₂(g) 速率係數比</text><text x="50" y="58" text-anchor="end" font-size="11" font-weight="700" fill="#475569">濃度</text><text x="50" y="76" text-anchor="end" font-size="11" fill="#475569">(M)</text><text x="446" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">時間 t</text><text x="386" y="66" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">NO₂ (+4x)</text><text x="386" y="160" text-anchor="start" font-size="11" font-weight="700" fill="#059669">O₂ (+1x)</text><text x="386" y="186" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">N₂O₅ (−2x)</text><text x="224" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R = −Δ[N₂O₅]/2Δt = +Δ[NO₂]/4Δt = +Δ[O₂]/Δt</text></g></svg>`
                },
                {
                  heading: "碰撞學說與有效碰撞兩大條件",
                  content:
                    "反應物分子發生有效碰撞須同時滿足：(1) 碰撞動能大於或等於低限能（活化能 Ea）；(2) 碰撞方位正確。活化錯合物位能最高、極不穩定。",
                  formula: "ΔH = Ea(正) - Ea(逆)",
                  svgCaption: "有效碰撞須同時滿足動能達活化能 Ea 與碰撞方位正確兩大條件",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="碰撞學說有效碰撞與無效碰撞對比示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-k2-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="g2u5-k2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="42" width="440" height="84" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.6"/><rect x="20" y="136" width="440" height="84" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.6"/><circle cx="88" cy="84" r="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><circle cx="110" cy="84" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="152" cy="84" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="174" cy="84" r="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><line x1="196" y1="84" x2="256" y2="84" stroke="#059669" stroke-width="2.4" marker-end="url(#g2u5-k2-grn)"/><circle cx="290" cy="74" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><circle cx="290" cy="96" r="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><circle cx="332" cy="74" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="332" cy="96" r="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="96" cy="178" r="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><circle cx="118" cy="178" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="158" cy="166" r="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><circle cx="158" cy="188" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><line x1="196" y1="178" x2="256" y2="178" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="4,3" marker-end="url(#g2u5-k2-red)"/><circle cx="292" cy="178" r="11" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><circle cx="314" cy="178" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">碰撞學說：有效碰撞 vs 無效碰撞</text><text x="226" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Ek ≥ Ea</text><text x="404" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">有效碰撞 ✓</text><text x="404" y="98" text-anchor="middle" font-size="11" fill="#065f46">方位正確→生成產物</text><text x="226" y="166" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">方位錯誤</text><text x="400" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">無效碰撞 ✕</text><text x="400" y="192" text-anchor="middle" font-size="11" fill="#991b1b">或 Ek &lt; Ea 彈回原物</text></g></svg>`
                },
                {
                  heading: "溫度與催化劑的影響機制差異",
                  content:
                    "升高溫度「不改變活化能」，而是增加分子平均動能與高能量分子比例；加入正催化劑「不改變平均動能與 ΔH」，而是改走新途徑等量降低 Ea(正) 與 Ea(逆)。",
                  formula: "催化劑：Ea(正)↓、Ea(逆)↓（降幅相等）、ΔH 不變、k(正) 與 k(逆) 皆↑",
                  svgCaption: "催化劑提供低活化能路徑（Ea'<Ea），始末能階與 ΔH 不變",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="反應速率能量障礙與催化劑活化能位能圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-k3-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="g2u5-k3-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker><marker id="g2u5-k3-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="g2u5-k3-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="56" y1="204" x2="56" y2="38" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k3-ax)"/><line x1="56" y1="204" x2="452" y2="204" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k3-ax)"/><line x1="68" y1="138" x2="366" y2="138" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="322" y1="184" x2="438" y2="184" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><path d="M 68 138 L 122 138 C 162 138, 184 56, 226 56 C 268 56, 294 184, 344 184 L 434 184" fill="none" stroke="#dc2626" stroke-width="2.6"/><path d="M 122 138 C 166 138, 188 98, 226 98 C 264 98, 292 184, 344 184" fill="none" stroke="#059669" stroke-width="2.6" stroke-dasharray="6,4"/><circle cx="226" cy="56" r="4" fill="#dc2626"/><circle cx="226" cy="98" r="4" fill="#059669"/><line x1="176" y1="138" x2="176" y2="60" stroke="#dc2626" stroke-width="2" marker-end="url(#g2u5-k3-red)"/><line x1="226" y1="138" x2="226" y2="103" stroke="#059669" stroke-width="2" marker-end="url(#g2u5-k3-grn)"/><line x1="360" y1="138" x2="360" y2="180" stroke="#2563eb" stroke-width="2.2" marker-end="url(#g2u5-k3-blue)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">催化劑活化能位能圖：Ea' &lt; Ea 且 ΔH 不變</text><text x="46" y="56" text-anchor="end" font-size="11" font-weight="700" fill="#475569">位能</text><text x="448" y="220" text-anchor="end" font-size="11" font-weight="700" fill="#475569">反應座標</text><text x="96" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">反應物</text><text x="414" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">產物</text><text x="240" y="52" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">無催化活化錯合物</text><text x="168" y="96" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">Ea</text><text x="234" y="124" text-anchor="start" font-size="11" font-weight="700" fill="#059669">Ea'（降）</text><text x="284" y="88" text-anchor="start" font-size="11" font-weight="700" fill="#059669">有催化路徑（虛線）</text><text x="368" y="156" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">ΔH 不變</text></g></svg>`
                },
                {
                  heading: "速率定律式與總級數、k 單位",
                  content:
                    "速率定律式 r = k[A]^m[B]^n 中的級數 m、n 必須由實驗決定，與總反應係數無必然相等關係。總反應級數 N = m + n，速率常數 k 的單位為 M^(1-N)·s⁻¹。",
                  formula: "r = k[A]^m[B]^n；k 之單位 = M^(1-N)·t⁻¹（N = m + n）",
                  svgCaption: "速率 r 對 [A] 作圖：零級水平線、一級斜直線、二級向上拋物線",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="零級一級二級反應速率對濃度關係圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-k4-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="56" y1="196" x2="56" y2="44" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k4-ax)"/><line x1="56" y1="196" x2="296" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k4-ax)"/><line x1="56" y1="156" x2="276" y2="156" stroke="#d97706" stroke-width="2.5"/><line x1="56" y1="196" x2="276" y2="82" stroke="#2563eb" stroke-width="2.5"/><path d="M 56 196 Q 176 192 248 56" fill="none" stroke="#dc2626" stroke-width="2.5"/><rect x="314" y="48" width="148" height="154" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><text x="44" y="54" text-anchor="end" font-size="11" font-weight="700" fill="#475569">r</text><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">速率定律式 r = k[A]^n 與 k 單位對照</text><text x="292" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">反應物濃度 [A]</text><text x="206" y="76" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">二級 r=k[A]²</text><text x="278" y="106" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">一級 r=k[A]</text><text x="276" y="148" text-anchor="end" font-size="11" font-weight="700" fill="#b45309">零級 r=k</text><text x="388" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">k 單位公式</text><text x="388" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">M^(1−N)·s⁻¹</text><text x="326" y="122" text-anchor="start" font-size="11" font-weight="700" fill="#b45309">0級：M·s⁻¹</text><text x="326" y="146" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">1級：s⁻¹</text><text x="326" y="170" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">2級：M⁻¹·s⁻¹</text><text x="326" y="192" text-anchor="start" font-size="11" fill="#475569">3級：M⁻²·s⁻¹</text></g></svg>`
                }
              ],
              quickCheck:
                "速率定律「只能做實驗求」，不能直接抄總式係數！催化劑只降山頭高度（Ea），不改起終點落差（ΔH）。"
            },
            standard: {
              focus: "精熟初速率數據推導級數、一級反應半生期計算與多步驟反應機構判讀。",
              keyPoints: [
                {
                  heading: "初速率法推導反應級數",
                  content:
                    "挑選僅單一反應物濃度改變的兩組實驗，比較「速率比 = (濃度比)^級數」。若某反應物濃度變倍而速率不變，代表對該物種為 0 級（不寫入速率式）。",
                  formula: "r2 / r1 = ([A]2 / [A]1)^m（其餘濃度固定）",
                  svgCaption: "初速率法控制變因：固定其餘濃度，由濃度倍數與速率倍數求反應級數",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="初速率法控制變因推導反應級數流程圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-k5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="48" width="214" height="128" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.6"/><rect x="246" y="48" width="214" height="128" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.6"/><rect x="84" y="190" width="312" height="34" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="1.8"/><line x1="127" y1="112" x2="127" y2="136" stroke="#2563eb" stroke-width="2" marker-end="url(#g2u5-k5-arr)"/><line x1="353" y1="112" x2="353" y2="136" stroke="#d97706" stroke-width="2" marker-end="url(#g2u5-k5-arr)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">初速率實驗法推導級數（控制變因）</text><text x="127" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">比對實驗 1 → 2（[B] 固定）</text><text x="127" y="96" text-anchor="middle" font-size="11" fill="#334155">[A] × 2 倍 ⇒ 初速率 r × 4 倍</text><text x="127" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">2^m = 4 ⇒ m = 2（二級）</text><text x="353" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">比對實驗 2 → 3（[A] 固定）</text><text x="353" y="96" text-anchor="middle" font-size="11" fill="#334155">[B] × 3 倍 ⇒ 初速率 r × 1 倍</text><text x="353" y="158" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">3^n = 1 ⇒ n = 0（零級）</text><text x="240" y="212" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">結論：r = k[A]²（與總反應係數無必然關係）</text></g></svg>`
                },
                {
                  heading: "零級、一級、二級反應半生期規律",
                  content:
                    "半生期 t1/2 是反應物消耗一半所需時間。僅「一級反應」的半生期為定值、與初濃度無關；零級半生期與初濃度成正比，二級半生期與初濃度成反比。",
                  formula: "零級：t1/2 = [A]0/(2k)；一級：t1/2 = 0.693/k；二級：t1/2 = 1/(k[A]0)",
                  svgCaption: "零、一、二級 [A]-t 曲線對比：連續半生期分別為減半、不變與加倍",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="零級一級二級反應濃度時間與半生期特徵曲線" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-k6-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="64" y1="196" x2="64" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k6-ax)"/><line x1="64" y1="196" x2="452" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k6-ax)"/><line x1="64" y1="126" x2="430" y2="126" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="64" y1="161" x2="430" y2="161" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="64" y1="56" x2="244" y2="196" stroke="#d97706" stroke-width="2.5"/><path d="M 64 56 C 102 104, 154 148, 244 168 C 314 182, 378 188, 434 191" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M 64 56 C 98 118, 154 142, 244 156 C 324 168, 384 174, 434 178" fill="none" stroke="#dc2626" stroke-width="2.5"/><circle cx="154" cy="126" r="4" fill="#0f172a"/><line x1="154" y1="126" x2="154" y2="196" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,3"/><rect x="252" y="44" width="194" height="72" rx="6" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">零級／一級／二級 [A]−t 曲線與連續半生期</text><text x="58" y="60" text-anchor="end" font-size="11" font-weight="700" fill="#334155">[A]₀</text><text x="58" y="130" text-anchor="end" font-size="11" fill="#475569">½[A]₀</text><text x="58" y="165" text-anchor="end" font-size="11" fill="#475569">¼[A]₀</text><text x="154" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">首個 t½</text><text x="448" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">時間 t</text><text x="262" y="64" text-anchor="start" font-size="11" font-weight="700" fill="#b45309">— 零級：直線（t½ 減半）</text><text x="262" y="84" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">— 一級：指數（t½ 不變）</text><text x="262" y="104" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">— 二級：拖尾（t½ 加倍）</text></g></svg>`
                },
                {
                  heading: "反應機構、速率決定步驟（RDS）與中間產物",
                  content:
                    "多步驟反應由活化能最高、速率最慢的「速率決定步驟（RDS）」控制總速率。基本反應（單一步驟）的級數等於其分子數；若 RDS 含中間產物，須利用前置快平衡消去中間產物。",
                  formula: "中間產物：先生成後消耗；催化劑：先消耗後再生",
                  svgCaption: "多步反應雙峰位能圖：最高能障為速率決定步驟（RDS），谷底為中間產物",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多步反應機構速率決定步驟RDS雙峰位能圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-k7-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="g2u5-k7-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="56" y1="204" x2="56" y2="38" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k7-ax)"/><line x1="56" y1="204" x2="452" y2="204" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k7-ax)"/><line x1="68" y1="156" x2="210" y2="156" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/><path d="M 68 156 L 106 156 C 136 156, 152 54, 186 54 C 218 54, 232 134, 260 134 C 288 134, 302 96, 330 96 C 358 96, 376 184, 404 184 L 438 184" fill="none" stroke="#2563eb" stroke-width="2.8"/><circle cx="186" cy="54" r="4.5" fill="#dc2626"/><circle cx="260" cy="134" r="4.5" fill="#d97706"/><circle cx="330" cy="96" r="4" fill="#059669"/><line x1="186" y1="156" x2="186" y2="60" stroke="#dc2626" stroke-width="2" marker-end="url(#g2u5-k7-red)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">多步驟反應位能圖：速率決定步驟（RDS）</text><text x="46" y="56" text-anchor="end" font-size="11" font-weight="700" fill="#475569">位能</text><text x="448" y="220" text-anchor="end" font-size="11" font-weight="700" fill="#475569">反應座標</text><text x="90" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">反應物</text><text x="422" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">產物</text><text x="196" y="50" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">步驟 1：高能障（慢＝RDS）</text><text x="178" y="114" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">Ea₁最大</text><text x="260" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">中間產物</text><text x="330" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">步驟 2（快）</text></g></svg>`
                }
              ],
              examTrend:
                "近年分科測驗常結合「濃度-時間實驗數據表」要求分辨零／一／二級反應，或給出多步驟反應位能圖要求判斷中間體個數、最高能障（RDS）與催化前後變化。"
            },
            advanced: {
              focus: "運用積分速率式與線性作圖判定級數，並掌握阿瑞尼士方程式定量計算。",
              keyPoints: [
                {
                  heading: "積分速率方程式與線性作圖",
                  content:
                    "對實驗數據作圖求直線斜率是判斷級數的嚴謹方法：零級以 [A] 對 t 作圖（斜率 -k）；一級以 ln[A] 對 t 作圖（斜率 -k）；二級以 1/[A] 對 t 作圖（斜率 +k）。",
                  formula: "0級：[A]=[A]0-kt；1級：ln[A]=ln[A]0-kt；2級：1/[A]=1/[A]0+kt",
                  isExtended: false,
                  svgCaption: "線性判級數：零級[A]-t、一級ln[A]-t、二級1/[A]-t",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="零級一級二級反應積分速率線性作圖三聯圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="16" y="42" width="142" height="178" rx="8" fill="#ffffff" stroke="#fde68a" stroke-width="1.4"/><rect x="169" y="42" width="142" height="178" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/><rect x="322" y="42" width="142" height="178" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.4"/><line x1="42" y1="172" x2="42" y2="82" stroke="#475569" stroke-width="1.6"/><line x1="42" y1="172" x2="144" y2="172" stroke="#475569" stroke-width="1.6"/><line x1="46" y1="92" x2="136" y2="162" stroke="#d97706" stroke-width="2.6"/><line x1="195" y1="172" x2="195" y2="82" stroke="#475569" stroke-width="1.6"/><line x1="195" y1="172" x2="297" y2="172" stroke="#475569" stroke-width="1.6"/><line x1="199" y1="92" x2="289" y2="162" stroke="#2563eb" stroke-width="2.6"/><line x1="348" y1="172" x2="348" y2="82" stroke="#475569" stroke-width="1.6"/><line x1="348" y1="172" x2="450" y2="172" stroke="#475569" stroke-width="1.6"/><line x1="352" y1="162" x2="442" y2="92" stroke="#dc2626" stroke-width="2.6"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">積分速率方程式：線性作圖判別級數</text><text x="87" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">零級：[A] vs t</text><text x="108" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">斜率 = −k</text><text x="87" y="196" text-anchor="middle" font-size="11" fill="#334155">[A] = [A]₀ − kt</text><text x="240" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">一級：ln[A] vs t</text><text x="261" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">斜率 = −k</text><text x="240" y="196" text-anchor="middle" font-size="11" fill="#334155">ln[A] = ln[A]₀ − kt</text><text x="393" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">二級：1/[A] vs t</text><text x="390" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">斜率 = +k</text><text x="393" y="196" text-anchor="middle" font-size="11" fill="#334155">1/[A] = 1/[A]₀ + kt</text></g></svg>`
                },
                {
                  heading: "擬一級反應（Pseudo-first-order）實驗設計",
                  content:
                    "對於雙反應物速率式 r = k[A][B]，實驗上常讓 [B] 大幅過量（例如 [B]0 ≫ [A]0），使反應全程 [B] 近似定值，速率式簡化為 r = k'[A]（k' = k[B]0），便於單獨測出 A 的級數。",
                  formula: "當 [B]0 ≫ [A]0：r ≈ k'[A]，k' = k[B]0",
                  isExtended: false,
                  svgCaption: "擬一級反應：令 [B] 大幅過量近似定值，單獨測定 [A] 級數",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="擬一級反應過量反應物濃度近似定值示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-k9-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="60" y1="196" x2="60" y2="44" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k9-ax)"/><line x1="60" y1="196" x2="448" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-k9-ax)"/><path d="M 60 66 Q 240 68 424 70" fill="none" stroke="#059669" stroke-width="2.8"/><path d="M 60 132 C 122 162, 200 184, 424 192" fill="none" stroke="#2563eb" stroke-width="2.8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">擬一級反應設計：讓 [B]₀ ≫ [A]₀</text><text x="50" y="64" text-anchor="end" font-size="11" font-weight="700" fill="#475569">濃度</text><text x="444" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">時間 t</text><text x="242" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">[B] 大量過量（全程近似定值 [B]₀）</text><text x="220" y="156" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">[A] 呈一級指數衰減</text><text x="240" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">r = k[A][B] ≈ (k[B]₀)[A] = k'[A]</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "阿瑞尼士方程式（Arrhenius Equation）與活化能計算",
                  content:
                    "高中課內定性說明升溫使 k 變大，大學普化以阿瑞尼士方程式定量描述 k 與絕對溫度 T 的指數關係。以 ln k 對 1/T 作圖得直線，斜率為 -Ea/R；實務上室溫每升溫 10 K 速率倍增約對應 Ea ≈ 53 kJ/mol。",
                  formula: "k = A·e^(-Ea/RT)；ln(k2/k1) = (Ea/R)(1/T1 - 1/T2)",
                  svgCaption: "阿瑞尼士作圖：ln k 對 1/T 得斜率 −Ea/R 的負斜率直線",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="阿瑞尼士方程式ln k對1/T線性作圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u5-e1-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="72" y1="196" x2="72" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-e1-ax)"/><line x1="72" y1="196" x2="448" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u5-e1-ax)"/><line x1="72" y1="64" x2="396" y2="178" stroke="#7c3aed" stroke-width="2.8"/><circle cx="72" cy="64" r="4" fill="#7c3aed"/><circle cx="162" cy="96" r="4" fill="#dc2626"/><circle cx="312" cy="148" r="4" fill="#2563eb"/><line x1="162" y1="96" x2="162" y2="148" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/><line x1="162" y1="148" x2="312" y2="148" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">阿瑞尼士作圖：ln k = ln A − (Ea/R)(1/T)</text><text x="64" y="68" text-anchor="end" font-size="11" font-weight="700" fill="#7c3aed">ln A</text><text x="58" y="48" text-anchor="end" font-size="11" font-weight="700" fill="#475569">ln k</text><text x="444" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">1/T (K⁻¹)</text><text x="172" y="88" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">高溫 T₂（k 大）</text><text x="322" y="144" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">低溫 T₁（k 小）</text><text x="236" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">斜率 = −Ea / R</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "穩態近似法（Steady-State Approximation）",
                  content:
                    "當反應機構的中間體極活潑、濃度極低且不滿足簡單快平衡條件時，假設中間體生成速率等於消耗速率（d[I]/dt ≈ 0），藉此推導複雜的米氏酵素動力學或鏈反應速率式。",
                  formula: "d[中間體] / dt ≈ 0 ⇒ r生成 = r消耗"
                }
              ]
            }
          },
          confusions: [
            {
              title: "零級、一級與二級反應特徵總對比",
              compareTable: {
                headers: ["比較項目", "零級反應", "一級反應", "二級反應"],
                rows: [
                  ["速率定律式", "r = k", "r = k[A]", "r = k[A]²"],
                  ["速率常數 k 單位", "M·s⁻¹", "s⁻¹", "M⁻¹·s⁻¹"],
                  ["半生期公式 t1/2", "[A]0 / (2k)", "ln2 / k ≈ 0.693 / k", "1 / (k[A]0)"],
                  ["連續半生期變化", "越變越短（減半：10 → 5 → 2.5）", "固定不變（10 → 10 → 10）", "越變越長（加倍：10 → 20 → 40）"],
                  ["線性作圖（縱軸 vs t）", "[A] vs t（斜率 -k）", "ln[A] vs t（斜率 -k）", "1/[A] vs t（斜率 +k）"]
                ]
              },
              trapAlert:
                "看數據表判級數超快口訣：連續消耗一半所需時間「減半＝零級、不變＝一級、加倍＝二級」！千萬不要只看第一個半生期就妄下結論。"
            },
            {
              title: "反應機構中「中間產物」vs「催化劑」辨析",
              compareTable: {
                headers: ["比較項目", "中間產物（Intermediate）", "催化劑（Catalyst）"],
                rows: [
                  ["出現在總反應式嗎？", "否（前後步驟抵銷）", "否（前後步驟抵銷，通常寫在箭頭上）"],
                  ["出現順序", "前步驟「生成」，後步驟「消耗」", "前步驟「消耗」，後步驟「再生」"],
                  ["可否出現在最終速率式？", "不可！須以反應物濃度代換消去", "可以！若參與 RDS，催化劑濃度會出現在速率式"]
                ]
              },
              trapAlert:
                "學生常搞混兩者，記住一句話：「催化劑一開始就丟進去（先耗後生），中間體是反應半路蹦出來的（先生後耗）」。"
            }
          ],
          questions: [
            {
              id: "g2-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "針對分解反應 2N2O5(g) → 4NO2(g) + O2(g)，在某時間區間內測得 NO2 的平均生成速率為 8.0 × 10⁻³ M/s。試問同一時間內 N2O5 的消耗速率與 O2 的生成速率分別為何？",
              options: [
                { label: "A", text: "1.6 × 10⁻² M/s；3.2 × 10⁻² M/s" },
                { label: "B", text: "4.0 × 10⁻³ M/s；2.0 × 10⁻³ M/s" },
                { label: "C", text: "8.0 × 10⁻³ M/s；8.0 × 10⁻³ M/s" },
                { label: "D", text: "2.0 × 10⁻³ M/s；4.0 × 10⁻³ M/s" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：同一時間內各物種反應速率比等於平衡係數比：r(N2O5) : r(NO2) : r(O2) = 2 : 4 : 1。",
                  "步驟 2：計算 N2O5 消耗速率 = (2/4) × 8.0 × 10⁻³ = 4.0 × 10⁻³ M/s。",
                  "步驟 3：計算 O2 生成速率 = (1/4) × 8.0 × 10⁻³ = 2.0 × 10⁻³ M/s。"
                ],
                conceptBasis: "速率係數關係：r(N2O5)/2 = r(NO2)/4 = r(O2)/1。",
                optionAnalysis: {
                  A: "錯誤原因：將係數比方向乘反（誤乘以 2 與 4）。",
                  B: "正確原因：依係數 2 : 4 : 1 換算，分別為 4.0 × 10⁻³ M/s 與 2.0 × 10⁻³ M/s。",
                  C: "錯誤原因：誤認所有參與物種的莫耳濃度變化速率皆相等。",
                  D: "錯誤原因：將 N2O5 與 O2 的速率數值互相對調。"
                }
              }
            },
            {
              id: "g2-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "關於在可逆反應中加入「正催化劑」後的影響，下列敘述何者正確？",
              options: [
                { label: "A", text: "同時等量降低正、逆反應的活化能，使正逆反應速率皆加快，但不改變反應熱 ΔH" },
                { label: "B", text: "僅降低正反應的活化能而不影響逆反應，藉此提高生成物的平衡產率" },
                { label: "C", text: "提高反應物分子的平均動能，使更多分子越過原有的活化能門檻" },
                { label: "D", text: "可使吸熱反應轉變為放熱反應，降低整體反應的 ΔH" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：正催化劑透過改變反應機構提供較低活化能（Ea）的替代路徑。",
                  "步驟 2：反應物與生成物的始末態焓值皆未改變，故 ΔH = Ea(正) - Ea(逆) 維持定值，代表 Ea(正) 與 Ea(逆) 必等量下降。",
                  "步驟 3：正、逆反應速率皆同幅加快，縮短達平衡時間，但不改變平衡位置與平衡常數 K。"
                ],
                conceptBasis: "催化劑等量降低正逆反應活化能、不改 ΔH、不改平衡常數與產率。",
                optionAnalysis: {
                  A: "正確原因：精準描述催化劑降低活化能且不改變 ΔH 的核心機制。",
                  B: "錯誤原因：催化劑必然同時等量降低正逆反應活化能，無法單獨加速正反應來改變平衡產率。",
                  C: "錯誤原因：增加分子平均動能是「升高溫度」的效果，催化劑不改變分子動能分布。",
                  D: "錯誤原因：ΔH 為狀態函數，與反應路徑（是否加催化劑）無關。"
                }
              }
            },
            {
              id: "g2-2-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "某化學反應經實驗測得速率定律式為 r = k[A]²[B]，其中濃度單位為 M、時間單位為 s。試問此反應的「總反應級數」與「速率常數 k 的單位」分別為何？",
              options: [
                { label: "A", text: "2 級；M⁻¹·s⁻¹" },
                { label: "B", text: "3 級；s⁻¹" },
                { label: "C", text: "3 級；M⁻³·s⁻¹" },
                { label: "D", text: "3 級；M⁻²·s⁻¹" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：總反應級數 N = A 的級數 + B 的級數 = 2 + 1 = 3 級。",
                  "步驟 2：由 r = k[A]²[B] 代入單位：M·s⁻¹ = (k 單位) × M² × M = (k 單位) × M³。",
                  "步驟 3：解得 k 的單位 = (M·s⁻¹) / M³ = M⁻²·s⁻¹（亦即 M^(1-N)·s⁻¹）。"
                ],
                conceptBasis: "總級數為各濃度項次方之和；N 級反應之 k 單位為 M^(1-N)·t⁻¹。",
                optionAnalysis: {
                  A: "錯誤原因：忽略 [B] 的隱藏 1 次方，誤把總級數當成 2 級。",
                  B: "錯誤原因：s⁻¹ 是一級反應的速率常數單位。",
                  C: "錯誤原因：忘記左邊反應速率 r 本身已含有 M¹，直接寫成 M⁻³·s⁻¹。",
                  D: "正確原因：總級數為 3 級，速率常數單位為 M⁻²·s⁻¹。"
                }
              }
            },
            {
              id: "g2-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "定溫下對反應 2A + B → C 進行三組初速率實驗：\n• 實驗 1：[A]0 = 0.10 M，[B]0 = 0.10 M，r0 = 2.0 × 10⁻³ M/s\n• 實驗 2：[A]0 = 0.20 M，[B]0 = 0.10 M，r0 = 8.0 × 10⁻³ M/s\n• 實驗 3：[A]0 = 0.20 M，[B]0 = 0.30 M，r0 = 8.0 × 10⁻³ M/s\n試求該反應的速率定律式與速率常數 k 值為何？",
              options: [
                { label: "A", text: "r = k[A]²[B]，k = 2.0 M⁻²·s⁻¹" },
                { label: "B", text: "r = k[A][B]，k = 0.20 M⁻¹·s⁻¹" },
                { label: "C", text: "r = k[A]²，k = 0.20 M⁻¹·s⁻¹" },
                { label: "D", text: "r = k[A]²，k = 0.020 M⁻¹·s⁻¹" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：比較實驗 1 與 2：[B] 固定，[A] 變為 2 倍，r0 變為 8.0/2.0 = 4 倍 = 2² ⇒ 對 A 為 2 級。",
                  "步驟 2：比較實驗 2 與 3：[A] 固定，[B] 變為 3 倍，r0 變為 8.0/8.0 = 1 倍 = 3⁰ ⇒ 對 B 為 0 級。",
                  "步驟 3：故速率定律式為 r = k[A]²（與 [B] 無關）。",
                  "步驟 4：代入實驗 1 數據求 k：2.0 × 10⁻³ = k × (0.10)² = 0.01k ⇒ k = 0.20 M⁻¹·s⁻¹。"
                ],
                conceptBasis: "控制變因初速率法：級數由實驗倍數變化決定，切忌直接套用總反應係數。",
                optionAnalysis: {
                  A: "錯誤原因：未經實驗分析，直接錯把反應係數 2 與 1 當作反應級數。",
                  B: "錯誤原因：實驗 1→2 速率變 4 倍而非 2 倍，且對 B 為 0 級而非 1 級。",
                  C: "正確原因：對 A 二級、對 B 零級，且 k = 2.0×10⁻³ / 0.01 = 0.20 M⁻¹·s⁻¹。",
                  D: "錯誤原因：除以 (0.10)² = 0.01 時小數點位移錯誤，少算一位。"
                }
              }
            },
            {
              id: "g2-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "氣體分解反應 A(g) → B(g) + C(g) 遵循一級反應動力學，其半生期為 20 分鐘。若初始濃度 [A]0 = 0.80 M，試問經過 60 分鐘後剩餘的 [A]，以及在反應進行至第 40 分鐘時的瞬時反應速率（以初始速率 r0 表示）分別為何？",
              options: [
                { label: "A", text: "0.10 M；(1/4)r0" },
                { label: "B", text: "0.10 M；(1/2)r0" },
                { label: "C", text: "0.20 M；(1/4)r0" },
                { label: "D", text: "0.00 M；0" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：一級反應半生期固定為 20 分鐘，與濃度無關。",
                  "步驟 2：經過 60 分鐘共歷經 60 / 20 = 3 個半生期，剩餘濃度 [A]60 = 0.80 × (1/2)³ = 0.80 × (1/8) = 0.10 M。",
                  "步驟 3：經過 40 分鐘歷經 2 個半生期，[A]40 = (1/2)²[A]0 = (1/4)[A]0。",
                  "步驟 4：一級反應 r = k[A] 與 [A] 成正比，故第 40 分鐘時 r40 = k·(1/4)[A]0 = (1/4)r0。"
                ],
                conceptBasis: "一級反應經 n 個半生期後，剩餘濃度與瞬時速率皆降為初始值的 (1/2)^n。",
                optionAnalysis: {
                  A: "正確原因：60 分鐘（3 個半生期）剩 0.10 M；40 分鐘（2 個半生期）速率為 (1/4)r0。",
                  B: "錯誤原因：40 分鐘為 2 個半生期，速率應降為 1/4 而非 1/2。",
                  C: "錯誤原因：60 分鐘為 3 個半生期，錯算成 2 個半生期才得 0.20 M。",
                  D: "錯誤原因：誤套零級等速消耗概念（以為 20 分鐘用掉一半、40 分鐘就全耗盡）。"
                }
              }
            },
            {
              id: "g2-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "反應 2NO(g) + O2(g) → 2NO2(g) 的實驗速率定律式為 r = k[NO]²[O2]。某研究提出以下兩步驟反應機構：\n• 步驟一（快、可逆平衡）：2NO(g) ⇌ N2O2(g)\n• 步驟二（慢）：N2O2(g) + O2(g) → 2NO2(g)\n下列關於此反應機構的敘述，何者正確？",
              options: [
                { label: "A", text: "N2O2 為此反應的催化劑，能降低總反應活化能" },
                { label: "B", text: "步驟一為速率決定步驟，因其反應速率最快" },
                { label: "C", text: "此機構顯示總反應是透過單一步驟三分子同時碰撞完成" },
                { label: "D", text: "N2O2 為中間產物，以步驟二為速率決定步驟並結合步驟一快平衡，可推得 r = k[NO]²[O2]" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：兩步驟相加得 2NO + O2 → 2NO2，符合總反應式；N2O2 先於步驟一生成、再於步驟二消耗，屬於「中間產物」。",
                  "步驟 2：最慢的步驟二為速率決定步驟（RDS），其基本反應速率式為 r = k2[N2O2][O2]。",
                  "步驟 3：由步驟一快速平衡 K1 = [N2O2] / [NO]² 得 [N2O2] = K1[NO]²，代入 RDS 得 r = k2K1[NO]²[O2] = k[NO]²[O2]，與實驗完全吻合。"
                ],
                conceptBasis: "總速率由最慢步驟（RDS）決定；若 RDS 含中間產物須由前置快平衡代換消去。",
                optionAnalysis: {
                  A: "錯誤原因：N2O2 是先生成後消耗的「中間產物」，而非先消耗後再生的催化劑。",
                  B: "錯誤原因：最「慢」（活化能最高）的步驟二才是速率決定步驟。",
                  C: "錯誤原因：三分子同時有效碰撞機率極低，此機構恰是以兩次雙分子碰撞避免三分子直接碰撞。",
                  D: "正確原因：正確辨識 N2O2 為中間產物，並透過前置快平衡成功推導出實驗速率式。"
                }
              }
            },
            {
              id: "g2-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "實驗探究",
              stem: "定溫下追蹤反應 A → 產物 的濃度隨時間變化，測得數據如下：\n• t = 0 min：[A] = 0.80 M\n• t = 10 min：[A] = 0.40 M\n• t = 30 min：[A] = 0.20 M\n• t = 70 min：[A] = 0.10 M\n試判斷該反應的級數與速率常數 k 值為何？",
              options: [
                { label: "A", text: "一級反應；k = 0.0693 min⁻¹" },
                { label: "B", text: "二級反應；k = 0.125 M⁻¹·min⁻¹" },
                { label: "C", text: "零級反應；k = 0.040 M·min⁻¹" },
                { label: "D", text: "二級反應；k = 0.250 M⁻¹·min⁻¹" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算連續三個半生期：0.80 → 0.40 M 費時 10 min；0.40 → 0.20 M 費時 30 - 10 = 20 min；0.20 → 0.10 M 費時 70 - 30 = 40 min。",
                  "步驟 2：濃度每減半，半生期變為 2 倍（10 → 20 → 40 min），符合 t1/2 ∝ 1/[A]0，故為「二級反應」。",
                  "步驟 3：代入二級半生期公式 t1/2 = 1 / (k[A]0)：10 = 1 / (k × 0.80) ⇒ k = 1 / 8.0 = 0.125 M⁻¹·min⁻¹。",
                  "步驟 4：以二級積分式 1/[A] - 1/[A]0 = kt 驗算 t = 70 min：1/0.10 - 1/0.80 = 10 - 1.25 = 8.75 = 0.125 × 70，完全精確。"
                ],
                conceptBasis: "連續半生期加倍為二級反應特徵；二級半生期公式 t1/2 = 1/(k[A]0)。",
                optionAnalysis: {
                  A: "錯誤原因：僅看前 10 分鐘就誤判一級反應；若為一級，半生期應恆為 10 min（t = 20 min 時即降至 0.20 M）。",
                  B: "正確原因：半生期呈 10 → 20 → 40 min 遞倍增長，確為二級反應，且 k = 0.125 M⁻¹·min⁻¹。",
                  C: "錯誤原因：零級反應半生期會隨濃度下降而減半（10 → 5 → 2.5 min），與數據相反。",
                  D: "錯誤原因：求第一個半生期 k 時誤代入 [A] = 0.40 M 而非初濃度 0.80 M。"
                }
              }
            },
            {
              id: "g2-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科深化",
              stem: "[超綱延伸] 速率常數 k 與絕對溫度 T 遵循阿瑞尼士方程式兩點式：ln(k2/k1) = (Ea/R)(1/T1 - 1/T2)。某反應溫度由 300 K 升至 310 K 時，速率常數恰好變為原來的 2 倍（已知 ln 2 ≈ 0.693，R = 8.314 J/mol·K）。試估算此反應的活化能 Ea 最接近下列何者？",
              options: [
                { label: "A", text: "23.3 kJ/mol" },
                { label: "B", text: "107 kJ/mol" },
                { label: "C", text: "53.6 kJ/mol" },
                { label: "D", text: "5.36 kJ/mol" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算倒數溫差：1/T1 - 1/T2 = 1/300 - 1/310 = 10 / (300 × 310) = 1 / 9300 K⁻¹。",
                  "步驟 2：代入阿瑞尼士方程式：ln(2) = (Ea / 8.314) × (1 / 9300)。",
                  "步驟 3：移項求解 Ea = 0.693 × 8.314 × 9300 J/mol ≈ 5.762 × 9300 J/mol ≈ 53583 J/mol ≈ 53.6 kJ/mol。"
                ],
                conceptBasis: "阿瑞尼士方程式：ln(k2/k1) = (Ea/R)(1/T1 - 1/T2)，注意 ln 與 log 差異及 J 與 kJ 單位換算。",
                optionAnalysis: {
                  A: "錯誤原因：誤將自然對數 ln 2（0.693）代成常用對數 log 2（0.301）而未乘 2.303，得 23.3 kJ/mol。",
                  B: "錯誤原因：將 ln(k2/k1) 誤代為 ln 4 ≈ 1.386（或將倒數溫差誤算成 1/4650 K⁻¹），算得 1.386 × 8.314 × 9300 ≈ 107 kJ/mol。",
                  C: "正確原因：精確計算得 53.6 kJ/mol，亦符合室溫升 10 K 速率倍增的典型活化能區間（50~55 kJ/mol）。",
                  D: "錯誤原因：將 J 換算為 kJ 時多除了 10 倍。"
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
          bookLabel: "選修化學 II",
          code: "二下 Ch3",
          title: "化學平衡與勒沙特列原理",
          subtitle: "動態平衡特徵、Kc 與 Kp 換算、反應商 Q、勒沙特列原理與定容／定壓惰性氣體擾動",
          examTags: ["分科必考", "選修化學 II", "平衡常數與擾動"],
          summary:
            "理解可逆反應動態平衡條件，熟練異相平衡常數寫法、Kc 與 Kp 換算、ICE 表計算、反應商 Q 判斷進行方向，以及勒沙特列原理對濃度、壓力、溫度與惰性氣體擾動的精準分析。",
          lessons: {
            basic: {
              focus: "建立動態平衡特徵、平衡常數書寫規則、Kc/Kp 換算與反應商 Q 判向。",
              keyPoints: [
                {
                  heading: "化學平衡特徵與平衡常數書寫規則",
                  content:
                    "達動態平衡時，正逆反應速率相等（r正 = r逆 ≠ 0）且各物種濃度維持定值。寫 Kc 或 Kp 時，「純固體（s）」與「純液體（l）」活性視為 1，不列入平衡常數式。",
                  formula: "CaCO3(s) ⇌ CaO(s) + CO2(g) ⇒ Kp = P(CO2)",
                  svgCaption: "動態平衡 r-t 圖：rf 遞減與 rr 遞增於 t_eq 交會相等",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="化學平衡正逆反應速率隨時間變化曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u6-k1-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="260" y="46" width="182" height="150" fill="#d1fae5" opacity="0.45"/><line x1="60" y1="196" x2="60" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-k1-ax)"/><line x1="60" y1="196" x2="452" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-k1-ax)"/><path d="M 60 66 Q 146 118 260 122 L 436 122" fill="none" stroke="#2563eb" stroke-width="2.8"/><path d="M 60 196 Q 146 126 260 122 L 436 122" fill="none" stroke="#dc2626" stroke-width="2.8"/><line x1="260" y1="46" x2="260" y2="196" stroke="#059669" stroke-width="1.6" stroke-dasharray="5,3"/><circle cx="260" cy="122" r="4.5" fill="#059669"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">化學平衡 r−t 圖：rf 遞減與 rr 遞增交會</text><text x="50" y="62" text-anchor="end" font-size="11" font-weight="700" fill="#475569">速率</text><text x="50" y="80" text-anchor="end" font-size="11" fill="#475569">(r)</text><text x="448" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">時間 t</text><text x="116" y="76" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">rf（正反應速率↓）</text><text x="116" y="176" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">rr（逆反應速率↑）</text><text x="260" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#047857">達平衡時刻 t_eq</text><text x="350" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">動態平衡區</text><text x="350" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">rf = rr ≠ 0（未停止）</text></g></svg>`
                },
                {
                  heading: "Kc 與 Kp 的換算關係",
                  content:
                    "對氣相反應，利用 P = (n/V)RT = [C]RT 推導可得 Kp 與 Kc 之關係，其中 Δng 為「生成物氣體係數和 − 反應物氣體係數和」，R = 0.082 atm·L/(mol·K)。",
                  formula: "Kp = Kc(RT)^(Δng)",
                  svgCaption: "Kp 與 Kc 換算取決於氣體係數差 Δng：Δng=0 時兩者相等",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kp與Kc換算關係與氣體莫耳係數變化對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="48" width="212" height="168" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.6"/><rect x="248" y="48" width="212" height="168" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.6"/><circle cx="60" cy="118" r="10" fill="#2563eb"/><circle cx="86" cy="118" r="8" fill="#93c5fd"/><circle cx="104" cy="118" r="8" fill="#93c5fd"/><circle cx="122" cy="118" r="8" fill="#93c5fd"/><circle cx="176" cy="118" r="11" fill="#dc2626"/><circle cx="204" cy="118" r="11" fill="#dc2626"/><circle cx="294" cy="118" r="10" fill="#059669"/><circle cx="320" cy="118" r="10" fill="#6ee7b7"/><circle cx="388" cy="118" r="10" fill="#047857"/><circle cx="414" cy="118" r="10" fill="#047857"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Kp = Kc(RT)^(Δng)（R = 0.082）</text><text x="126" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">N₂ + 3H₂ ⇌ 2NH₃</text><text x="148" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">⇌</text><text x="90" y="148" text-anchor="middle" font-size="11" fill="#2563eb">4 mol 氣體</text><text x="190" y="148" text-anchor="middle" font-size="11" fill="#dc2626">2 mol 氣體</text><text x="126" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">Δng = 2 − 4 = −2</text><text x="126" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Kp = Kc(RT)⁻²</text><text x="354" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">H₂ + I₂ ⇌ 2HI</text><text x="354" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">⇌</text><text x="307" y="148" text-anchor="middle" font-size="11" fill="#059669">2 mol 氣體</text><text x="401" y="148" text-anchor="middle" font-size="11" fill="#047857">2 mol 氣體</text><text x="354" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">Δng = 2 − 2 = 0</text><text x="354" y="198" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Kp = Kc</text></g></svg>`
                },
                {
                  heading: "平衡常數的運算規則",
                  content:
                    "平衡常數僅隨「溫度」改變。若將反應式逆寫，K 取倒數；係數乘以 n 倍，K 取 n 次方；兩反應式相加，總平衡常數為兩者相乘（與 ΔH 相加不同！）。",
                  formula: "逆寫：K' = 1/K；倍乘 n：K' = K^n；兩式相加：K總 = K1 × K2",
                  svgCaption: "平衡常數運算四規則：逆寫取倒數、倍乘取次方、減半開根號、相加改相乘",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="平衡常數K運算規則四宮格對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="42" width="214" height="84" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><rect x="246" y="42" width="214" height="84" rx="8" fill="#d1fae5" stroke="#059669" stroke-width="1.6"/><rect x="20" y="138" width="214" height="84" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="246" y="138" width="214" height="84" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.6"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">平衡常數 K 運算規則（與 ΔH 區分）</text><text x="127" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">1. 反應式逆寫</text><text x="127" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">K' = 1 / K</text><text x="127" y="112" text-anchor="middle" font-size="11" fill="#475569">（ΔH 則為變號 −ΔH）</text><text x="353" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">2. 係數乘以 n 倍</text><text x="353" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">K' = Kⁿ</text><text x="353" y="112" text-anchor="middle" font-size="11" fill="#475569">（ΔH 則為倍乘 nΔH）</text><text x="127" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">3. 係數減半（×½）</text><text x="127" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">K' = √K</text><text x="127" y="208" text-anchor="middle" font-size="11" fill="#475569">（切忌直接除以 2！）</text><text x="353" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#6d28d9">4. 兩反應式相加</text><text x="353" y="186" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">K總 = K₁ × K₂</text><text x="353" y="208" text-anchor="middle" font-size="11" fill="#475569">（ΔH 相加，K 用相乘）</text></g></svg>`
                },
                {
                  heading: "反應商 Q 判斷淨反應方向",
                  content:
                    "將任意時刻的濃度或分壓代入與 K 相同形式即得反應商 Q。Q < K 反應向右進行；Q = K 達平衡；Q > K 反應向左進行。",
                  formula: "Q < K（向右）；Q = K（平衡）；Q > K（向左）",
                  svgCaption: "反應商 Q 與 K 數線判別軸：Q<K 向右進行、Q>K 向左進行",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="反應商Q與平衡常數K數線判別軸" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u6-k4-grn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#059669"/></marker><marker id="g2u6-k4-org" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="28" y="64" width="184" height="126" rx="8" fill="#d1fae5" opacity="0.55" stroke="#059669" stroke-width="1.4"/><rect x="268" y="64" width="184" height="126" rx="8" fill="#ffedd5" opacity="0.7" stroke="#ea580c" stroke-width="1.4"/><line x1="36" y1="126" x2="444" y2="126" stroke="#334155" stroke-width="2.6"/><circle cx="240" cy="126" r="16" fill="#2563eb" stroke="#ffffff" stroke-width="2.4"/><line x1="70" y1="126" x2="196" y2="126" stroke="#059669" stroke-width="4" marker-end="url(#g2u6-k4-grn)"/><line x1="410" y1="126" x2="284" y2="126" stroke="#ea580c" stroke-width="4" marker-end="url(#g2u6-k4-org)"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">反應商 Q vs 平衡常數 K 方向判別軸</text><text x="240" y="131" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">K</text><text x="240" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Q = K（平衡）</text><text x="120" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">Q &lt; K</text><text x="120" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#065f46">正反應佔優（向右 →）</text><text x="120" y="176" text-anchor="middle" font-size="11" fill="#065f46">生成物增、反應物減</text><text x="360" y="92" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">Q &gt; K</text><text x="360" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">逆反應佔優（← 向左）</text><text x="360" y="176" text-anchor="middle" font-size="11" fill="#9a3412">反應物增、生成物減</text><text x="240" y="216" text-anchor="middle" font-size="11" fill="#475569">口訣：不等號開口指向反應淨移動方向</text></g></svg>`
                }
              ],
              quickCheck:
                "固體液體不進 K；改 K 只能靠「調溫度」；反應式相加「ΔH 用加的、K 用乘的」；係數減半「K 要開根號」！看到 Q 比 K 想像開口指向移動方向（Q < K 向右，Q > K 向左）。"
            },
            standard: {
              focus: "精熟 ICE 表定量計算、勒沙特列原理與定容／定壓充入惰性氣體之經典分科陷阱。",
              keyPoints: [
                {
                  heading: "ICE 表（初始、變化、平衡）定量解題法",
                  content:
                    "務必將題目給的「莫耳數」先除以「容器體積」換算為濃度（M），或直接以分壓（atm）列 ICE 表（定溫定容時 P ∝ n），依係數比例設變化量 x 後代入 Kc 或 Kp。",
                  formula: "Kc 必代莫耳濃度 [M] = n / V；Kp 必代分壓 P (atm)",
                  svgCaption: "濃度-時間平衡圖：達平衡後各物種濃度維持定值而非相等",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="化學平衡濃度對時間C-t變化圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u6-k5-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="268" y="44" width="174" height="152" fill="#dbeafe" opacity="0.35"/><line x1="66" y1="196" x2="66" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-k5-ax)"/><line x1="66" y1="196" x2="452" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-k5-ax)"/><path d="M 66 64 Q 158 92 268 94 L 434 94" fill="none" stroke="#2563eb" stroke-width="2.8"/><path d="M 66 196 Q 158 168 268 166 L 434 166" fill="none" stroke="#059669" stroke-width="2.8"/><line x1="268" y1="44" x2="268" y2="196" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">ICE 表對應濃度-時間圖（PCl₅ ⇌ PCl₃ + Cl₂）</text><text x="58" y="68" text-anchor="end" font-size="11" font-weight="700" fill="#2563eb">0.50 M</text><text x="58" y="98" text-anchor="end" font-size="11" fill="#2563eb">0.40</text><text x="58" y="170" text-anchor="end" font-size="11" fill="#059669">0.10</text><text x="352" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">[PCl₅] 平衡 = 0.40 M</text><text x="352" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">[PCl₃] = [Cl₂] = 0.10 M</text><text x="164" y="124" text-anchor="middle" font-size="11" fill="#475569">變化量 −x / +x</text><text x="268" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">達平衡 t_eq（維持定值）</text><text x="448" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">時間 t</text></g></svg>`
                },
                {
                  heading: "勒沙特列原理：濃度、壓力與溫度擾動",
                  content:
                    "加壓（減容）使平衡向「氣體係數和較小」方向移動；升溫使平衡向「吸熱」方向移動（吸熱反應升溫 K↑，放熱反應升溫 K↓）。濃度與壓力擾動均不改變 K 值。",
                  formula: "放熱（ΔH < 0）：T↑ ⇒ 向左且 K↓；吸熱（ΔH > 0）：T↑ ⇒ 向右且 K↑",
                  svgCaption: "擾動 r-t 突變：升溫吸熱側增較多、加壓係數大側增較多、觸媒等幅升",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="升溫加壓與催化劑擾動後正逆速率r-t突變趨勢三聯圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="14" y="42" width="144" height="178" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.4"/><rect x="168" y="42" width="144" height="178" rx="8" fill="#ffffff" stroke="#bfdbfe" stroke-width="1.4"/><rect x="322" y="42" width="144" height="178" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.4"/><line x1="30" y1="176" x2="30" y2="76" stroke="#475569" stroke-width="1.5"/><line x1="30" y1="176" x2="146" y2="176" stroke="#475569" stroke-width="1.5"/><line x1="68" y1="78" x2="68" y2="176" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/><path d="M 30 146 L 68 146 M 68 88 Q 100 108 142 112" fill="none" stroke="#dc2626" stroke-width="2.3"/><path d="M 30 146 L 68 146 M 68 124 Q 100 114 142 112" fill="none" stroke="#2563eb" stroke-width="2.3"/><line x1="184" y1="176" x2="184" y2="76" stroke="#475569" stroke-width="1.5"/><line x1="184" y1="176" x2="300" y2="176" stroke="#475569" stroke-width="1.5"/><line x1="222" y1="78" x2="222" y2="176" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/><path d="M 184 146 L 222 146 M 222 88 Q 254 108 296 112" fill="none" stroke="#2563eb" stroke-width="2.3"/><path d="M 184 146 L 222 146 M 222 124 Q 254 114 296 112" fill="none" stroke="#dc2626" stroke-width="2.3"/><line x1="338" y1="176" x2="338" y2="76" stroke="#475569" stroke-width="1.5"/><line x1="338" y1="176" x2="454" y2="176" stroke="#475569" stroke-width="1.5"/><line x1="376" y1="78" x2="376" y2="176" stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="3,2"/><path d="M 338 146 L 376 146 L 376 98 L 450 98" fill="none" stroke="#059669" stroke-width="2.6"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">外在擾動之 r−t 突變趨勢（放熱、氣體係數左&gt;右）</text><text x="86" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">升溫（皆跳升）</text><text x="114" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">rr(吸熱)</text><text x="114" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">rf</text><text x="86" y="194" text-anchor="middle" font-size="11" fill="#334155">rr &gt; rf ⇒ 向左</text><text x="86" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">K 變小</text><text x="240" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">加壓（皆跳升）</text><text x="268" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">rf(係數大)</text><text x="268" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">rr</text><text x="240" y="194" text-anchor="middle" font-size="11" fill="#334155">rf &gt; rr ⇒ 向右</text><text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">K 不變</text><text x="394" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">加催化劑</text><text x="414" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">rf = rr 等幅↑</text><text x="394" y="194" text-anchor="middle" font-size="11" fill="#334155">平衡不移動</text><text x="394" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">K 不變</text></g></svg>`
                },
                {
                  heading: "惰性氣體擾動：定容 vs 定壓的關鍵差異",
                  content:
                    "定溫「定容」通入惰性氣體（如 He、Ar），總壓上升但各反應氣體分壓與濃度完全未變，Q = K，平衡「不移動」；定溫「定壓」通入惰性氣體會使體積膨脹，各氣體分壓下降（等同減壓），平衡向「氣體係數和較大」側移動。",
                  formula: "定容加惰氣 ⇒ 不移動；定壓加惰氣 ⇒ 體積↑ ⇒ 向氣體係數較大側移動",
                  svgCaption: "定容加惰氣各反應分壓不變（不移動）；定壓加惰氣體積膨脹（向係數大側移）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="定容與定壓通入惰性氣體擾動對比示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u6-k7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><rect x="20" y="42" width="212" height="178" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/><rect x="248" y="42" width="212" height="178" rx="8" fill="#ffffff" stroke="#fecaca" stroke-width="1.4"/><rect x="72" y="88" width="108" height="74" rx="4" fill="#dbeafe" stroke="#1e293b" stroke-width="3"/><circle cx="96" cy="114" r="5" fill="#2563eb"/><circle cx="152" cy="116" r="5" fill="#2563eb"/><circle cx="122" cy="140" r="5" fill="#059669"/><circle cx="140" cy="134" r="4" fill="#94a3b8"/><circle cx="106" cy="144" r="4" fill="#94a3b8"/><rect x="300" y="82" width="108" height="80" rx="2" fill="#fee2e2" stroke="#1e293b" stroke-width="2.2"/><rect x="300" y="72" width="108" height="10" fill="#64748b"/><line x1="354" y1="72" x2="354" y2="54" stroke="#dc2626" stroke-width="2.2" marker-end="url(#g2u6-k7-arr)"/><line x1="300" y1="108" x2="408" y2="108" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/><circle cx="322" cy="100" r="5" fill="#2563eb"/><circle cx="386" cy="126" r="5" fill="#2563eb"/><circle cx="348" cy="142" r="5" fill="#059669"/><circle cx="364" cy="94" r="4" fill="#94a3b8"/><circle cx="324" cy="140" r="4" fill="#94a3b8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">通入惰性氣體（He）：定容 vs 定壓</text><text x="126" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">定容剛性容器（V 固定）</text><text x="126" y="186" text-anchor="middle" font-size="11" fill="#334155">各氣體分壓、濃度不變</text><text x="126" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Q = K ⇒ 平衡不移動</text><text x="354" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">定壓活塞容器（V ↑）</text><text x="354" y="186" text-anchor="middle" font-size="11" fill="#334155">體積膨脹⇒各分壓下降</text><text x="354" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">向氣體係數較大側移動</text></g></svg>`
                }
              ],
              examTrend:
                "分科測驗最常考「NO2/N2O4 紅棕色氣體壓縮與升溫顏色變化」、「定容 vs 定壓通入 He 氣」及「由平衡總壓反推解離度與 Kp」，務必畫清瞬間變化與重新平衡的濃度-時間圖。"
            },
            advanced: {
              focus: "解析多重平衡耦合、工業哈伯法條件權衡及凡特荷夫熱力學平衡方程式。",
              keyPoints: [
                {
                  heading: "工業製程的動力學與熱力學權衡（哈伯法製氨）",
                  content:
                    "N2 + 3H2 ⇌ 2NH3（ΔH = -92 kJ）依熱力學應採「低溫高壓」得最高產率，但低溫下反應速率過慢不具經濟效益，故工業採中溫（400~500°C）＋高壓（200~300 atm）＋鐵觸媒並即時液化移出 NH3。",
                  formula: "工業條件 = 速率（動力學）與產率（熱力學）之最佳折衷",
                  isExtended: false,
                  svgCaption: "哈伯法權衡速率與產率：採中溫、高壓與鐵觸媒達最佳工業效益",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="哈伯法製氨產率對壓力等溫曲線與工業條件圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u6-k8-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="60" y1="196" x2="60" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-k8-ax)"/><line x1="60" y1="196" x2="448" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-k8-ax)"/><rect x="200" y="96" width="96" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,3"/><path d="M 60 196 Q 134 78 396 58" fill="none" stroke="#2563eb" stroke-width="2.5"/><path d="M 60 196 Q 180 124 396 106" fill="none" stroke="#059669" stroke-width="2.6"/><path d="M 60 196 Q 220 166 396 154" fill="none" stroke="#dc2626" stroke-width="2.5"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">哈伯法 N₂+3H₂ ⇌ 2NH₃（ΔH&lt;0）工業權衡</text><text x="52" y="62" text-anchor="end" font-size="11" font-weight="700" fill="#475569">NH₃</text><text x="52" y="80" text-anchor="end" font-size="11" fill="#475569">產率%</text><text x="444" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">壓力 (atm)</text><text x="402" y="62" text-anchor="start" font-size="11" font-weight="700" fill="#2563eb">300°C(慢)</text><text x="402" y="110" text-anchor="start" font-size="11" font-weight="700" fill="#059669">450°C</text><text x="402" y="158" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">600°C(低)</text><text x="248" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">工業折衷區</text><text x="248" y="133" text-anchor="middle" font-size="11" fill="#92400e">200~300 atm+Fe</text></g></svg>`
                },
                {
                  heading: "異相平衡壓縮後分壓不變的微妙行為",
                  content:
                    "對 CaCO3(s) ⇌ CaO(s) + CO2(g) 等單一氣體異相平衡，定溫下 Kp = P(CO2) 為定值。若壓縮體積，CO2 瞬間分壓升高後會向左反應析出 CaCO3，直到重新達平衡時 P(CO2) 完全恢復原值（只要 CaO 與 CaCO3 皆未耗盡）。",
                  formula: "定溫下重新達平衡：P(CO2)末 = P(CO2)初 = Kp",
                  isExtended: false,
                  svgCaption: "異相平衡壓縮瞬間 P(CO₂) 跳高，再向左析出固體完全回到原 Kp",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="碳酸鈣異相平衡壓縮後CO2分壓恢復原值曲線" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u6-k9-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="66" y1="196" x2="66" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-k9-ax)"/><line x1="66" y1="196" x2="452" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-k9-ax)"/><line x1="66" y1="138" x2="438" y2="138" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5,3"/><path d="M 66 138 L 196 138 L 196 68 Q 252 136 320 138 L 434 138" fill="none" stroke="#dc2626" stroke-width="2.8"/><line x1="196" y1="54" x2="196" y2="196" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="4,3"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">CaCO₃(s) ⇌ CaO(s) + CO₂(g) 定溫壓縮</text><text x="58" y="142" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">Kp</text><text x="58" y="60" text-anchor="end" font-size="11" font-weight="700" fill="#475569">P(CO₂)</text><text x="196" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">t₁ 壓縮體積</text><text x="206" y="66" text-anchor="start" font-size="11" font-weight="700" fill="#dc2626">瞬間分壓跳升</text><text x="282" y="102" text-anchor="start" font-size="11" fill="#dc2626">向左析出 CaCO₃(s)</text><text x="376" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">重新平衡完全回原 Kp</text><text x="448" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">時間 t</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "標準自由能 ΔG° 與凡特荷夫方程式（van 't Hoff Equation）",
                  content:
                    "高中以勒沙特列原理定性判斷溫度對 K 的影響，熱力學則透過 ΔG° = -RT ln K 與 ΔG° = ΔH° - TΔS° 導出凡特荷夫方程式。以 ln K 對 1/T 作圖斜率為 -ΔH°/R：放熱反應斜率為正（升溫 K↓），吸熱反應斜率為負（升溫 K↑）。",
                  formula: "ΔG° = -RT ln K；ln K = -(ΔH°/R)(1/T) + ΔS°/R",
                  svgCaption: "凡特荷夫直線：放熱正斜率（升溫 K↓），吸熱負斜率（升溫 K↑）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="凡特荷夫方程式ln K對1/T吸放熱斜率對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g2u6-e1-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker><marker id="g2u6-e1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc"/><line x1="68" y1="196" x2="68" y2="42" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-e1-ax)"/><line x1="68" y1="196" x2="448" y2="196" stroke="#475569" stroke-width="1.8" marker-end="url(#g2u6-e1-ax)"/><line x1="108" y1="172" x2="396" y2="66" stroke="#dc2626" stroke-width="2.8"/><line x1="108" y1="66" x2="396" y2="172" stroke="#2563eb" stroke-width="2.8"/><line x1="330" y1="214" x2="170" y2="214" stroke="#7c3aed" stroke-width="2" marker-end="url(#g2u6-e1-arr)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">凡特荷夫方程式：ln K = −(ΔH°/R)(1/T) + ΔS°/R</text><text x="58" y="54" text-anchor="end" font-size="11" font-weight="700" fill="#475569">ln K</text><text x="444" y="214" text-anchor="end" font-size="11" font-weight="700" fill="#475569">1/T (K⁻¹)</text><text x="356" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">放熱 ΔH°&lt;0（正斜率）</text><text x="356" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">吸熱 ΔH°&gt;0（負斜率）</text><text x="164" y="60" text-anchor="middle" font-size="11" fill="#2563eb">升溫 K ↑</text><text x="150" y="186" text-anchor="middle" font-size="11" fill="#dc2626">升溫 K ↓</text><text x="250" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">← 溫度 T 升高方向</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "任意狀態反應自由能與自發判據 ΔG = RT ln(Q/K)",
                  content:
                    "結合 ΔG = ΔG° + RT ln Q 與 ΔG° = -RT ln K 可得 ΔG = RT ln(Q/K)，嚴格證明為何 Q < K 時 ΔG < 0（正反應自發向右）、Q > K 時 ΔG > 0（逆反應自發向左）。",
                  formula: "ΔG = RT ln(Q / K)"
                }
              ]
            }
          },
          confusions: [
            {
              title: "外在擾動對平衡移動、速率與平衡常數 K 的影響總表",
              compareTable: {
                headers: ["外在擾動操作", "平衡移動方向", "平衡常數 K", "達新平衡時速率"],
                rows: [
                  ["增加某反應物濃度", "向右移動", "不變", "r正 = r逆 > 原平衡速率"],
                  ["定溫壓縮體積（加壓）", "向氣體係數較小側移動", "不變", "各氣體濃度↑ ⇒ 速率皆↑"],
                  ["定溫定容通入惰性氣體", "不移動", "不變", "不變"],
                  ["定溫定壓通入惰性氣體", "向氣體係數較大側移動", "不變", "體積膨脹濃度↓ ⇒ 速率皆↓"],
                  ["升高溫度（吸熱 / 放熱）", "向吸熱側移動（右 / 左）", "改變（變大 / 變小）", "正逆速率皆↑（吸熱側增幅較大）"],
                  ["加入正催化劑", "不移動", "不變", "正逆速率皆等幅↑"]
                ]
              },
              trapAlert:
                "大考最常考的迷思：「加壓會使平衡移動，所以平衡常數 K 變大？」錯！只有「溫度」能改變 K 值；另外，升高溫度無論吸熱或放熱，正逆反應速率「兩者皆變快」，只是吸熱方向變快得更多！"
            },
            {
              title: "熱化學 ΔH 運算規則 vs 平衡常數 K 運算規則對比",
              compareTable: {
                headers: ["方程式操作", "反應熱 ΔH 的變化", "平衡常數 K 的變化"],
                rows: [
                  ["反應式逆寫", "變號：-ΔH", "取倒數：1 / K"],
                  ["反應式係數乘以 n 倍", "倍乘：n × ΔH", "取 n 次方：K^n"],
                  ["反應式係數除以 2（×1/2）", "除以 2：ΔH / 2", "開平方根：√K"],
                  ["兩反應式相加", "相加：ΔH1 + ΔH2", "相乘：K1 × K2"]
                ]
              },
              trapAlert:
                "因為 ΔG° = -RT ln K 具有對數關係，所以凡是熱力學能量（ΔH、ΔG）的加減與倍乘，套用到平衡常數 K 時都會升級為「乘除」與「次方／開根號」！"
            }
          ],
          questions: [
            {
              id: "g2-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "碳酸鈣在高溫密閉容器中熱分解達平衡：CaCO3(s) ⇌ CaO(s) + CO2(g)。關於此異相平衡系統，下列敘述何者正確？",
              options: [
                { label: "A", text: "Kp = P(CO2)，且定溫下若再加入少量 CaCO3(s)，容器內 CO2 的平衡分壓不變" },
                { label: "B", text: "Kp = [P(CaO)·P(CO2)] / P(CaCO3)，加入 CaCO3(s) 會使平衡向右移動" },
                { label: "C", text: "達平衡時，碳酸鈣分解的正反應與逆反應皆完全停止" },
                { label: "D", text: "定溫下若將容器體積壓縮為原來的一半，重新達平衡時 CO2 的平衡分壓將變為原來的 2 倍" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：異相平衡中純固體（CaCO3、CaO）濃度為定值、活性為 1，不列入平衡常數表示式，故 Kp = P(CO2)。",
                  "步驟 2：只要系統內固體尚未耗盡，增減固體量不影響平衡位置與 P(CO2)。",
                  "步驟 3：定溫壓縮體積時，瞬間 P(CO2) 升高促使平衡向左，CO2 與 CaO 結合為 CaCO3，直到重新達平衡時 P(CO2) 再次恢復原定值 Kp。"
                ],
                conceptBasis: "異相平衡純固／純液不列入 K；定溫下單氣體平衡壓 Kp 為定值。",
                optionAnalysis: {
                  A: "正確原因：Kp 僅含氣體 P(CO2)，且加入純固體 CaCO3 不影響平衡分壓。",
                  B: "錯誤原因：純固體不具氣體分壓，不可寫入 Kp 表示式，也不會推動平衡移動。",
                  C: "錯誤原因：化學平衡是動態平衡，正逆反應持續進行且速率相等（r正 = r逆 ≠ 0）。",
                  D: "錯誤原因：定溫下 Kp = P(CO2) 為定值，壓縮後部分 CO2 轉為 CaCO3，重新平衡時 P(CO2) 仍恢復原值而非變 2 倍。"
                }
              }
            },
            {
              id: "g2-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "段考基礎",
              stem: "針對哈伯法製氨反應 N2(g) + 3H2(g) ⇌ 2NH3(g)，在絕對溫度 T 下，其分壓平衡常數 Kp 與濃度平衡常數 Kc 之關係式為何？",
              options: [
                { label: "A", text: "Kp = Kc(RT)²" },
                { label: "B", text: "Kp = Kc(RT)⁻¹" },
                { label: "C", text: "Kp = Kc(RT)⁻²" },
                { label: "D", text: "Kp = Kc" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算氣體莫耳係數變化量 Δng = 生成物氣體係數和 - 反應物氣體係數和 = 2 - (1 + 3) = -2。",
                  "步驟 2：代入換算公式 Kp = Kc(RT)^(Δng)，得 Kp = Kc(RT)⁻²。"
                ],
                conceptBasis: "Kp = Kc(RT)^(Δng)，其中 Δng = Σn氣(生成物) - Σn氣(反應物)。",
                optionAnalysis: {
                  A: "錯誤原因：將 Δng 誤算成反應物減生成物（4 - 2 = +2），符號相反。",
                  B: "錯誤原因：錯把 N2 係數忽略或減錯，得到 Δng = -1。",
                  C: "正確原因：Δng = 2 - 4 = -2，故 Kp = Kc(RT)⁻²。",
                  D: "錯誤原因：只有當 Δng = 0（例如 H2 + I2 ⇌ 2HI）時才有 Kp = Kc。"
                }
              }
            },
            {
              id: "g2-2-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "某溫度下，可逆反應 H2(g) + I2(g) ⇌ 2HI(g) 的平衡常數 Kc = 50。今在 1.0 L 容器中同時置入 0.10 mol H2、0.20 mol I2 與 2.0 mol HI，則反應瞬間的反應商 Qc 與進行方向為何？",
              options: [
                { label: "A", text: "Qc = 100 > Kc，反應向右進行" },
                { label: "B", text: "Qc = 200 > Kc，反應向左進行，平衡時 [HI] 小於 2.0 M" },
                { label: "C", text: "Qc = 200 > Kc，反應向右進行，平衡時 [HI] 大於 2.0 M" },
                { label: "D", text: "Qc = 50 = Kc，系統已處於化學平衡狀態" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：容器體積 1.0 L，故各氣體初濃度為 [H2] = 0.10 M、[I2] = 0.20 M、[HI] = 2.0 M。",
                  "步驟 2：計算反應商 Qc = [HI]² / ([H2][I2]) = (2.0)² / (0.10 × 0.20) = 4.0 / 0.020 = 200。",
                  "步驟 3：因 Qc = 200 > Kc = 50，代表生成物 HI 過多，反應將向左（逆反應方向）進行，使 [HI] 減少直到 Qc = 50。"
                ],
                conceptBasis: "比較 Q 與 K：Q > K 時反應向左進行（消耗生成物）。",
                optionAnalysis: {
                  A: "錯誤原因：計算 Qc 時忘記將 [HI] 平方（算成 2.0 / 0.020 = 100），且 Q > K 方向判反。",
                  B: "正確原因：Qc = 200 > 50，系統向左移動，HI 被消耗故平衡時 [HI] < 2.0 M。",
                  C: "錯誤原因：Qc = 200 正確，但 Q > K 代表生成物太多，應向左而非向右移動。",
                  D: "錯誤原因：Qc 為 200 而非 50，系統尚未平衡。"
                }
              }
            },
            {
              id: "g2-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "某定溫下，將 1.00 mol 的 PCl5(g) 充入 2.00 L 密閉容器中發生分解平衡：PCl5(g) ⇌ PCl3(g) + Cl2(g)。達平衡時測得 PCl5 的分解百分率為 20%，試求此溫度下的濃度平衡常數 Kc 為何？",
              options: [
                { label: "A", text: "0.050" },
                { label: "B", text: "0.25" },
                { label: "C", text: "0.020" },
                { label: "D", text: "0.025" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：先換算初始濃度（切勿忘記除以容器體積 2.00 L）：[PCl5]0 = 1.00 / 2.00 = 0.50 M。",
                  "步驟 2：依 20% 分解率列 ICE 表：消耗量 x = 0.50 × 20% = 0.10 M。",
                  "步驟 3：平衡濃度：[PCl5] = 0.50 - 0.10 = 0.40 M；[PCl3] = 0.10 M；[Cl2] = 0.10 M。",
                  "步驟 4：代入 Kc = ([PCl3][Cl2]) / [PCl5] = (0.10 × 0.10) / 0.40 = 0.010 / 0.40 = 0.025。"
                ],
                conceptBasis: "Kc 計算必須代入平衡「體積莫耳濃度 M」，而非直接代入莫耳數（特別在 Δng ≠ 0 時）。",
                optionAnalysis: {
                  A: "錯誤原因：忘記除以體積 2.00 L，直接用莫耳數算成 (0.20 × 0.20) / 0.80 = 0.050（本題 Δng = +1，體積無法消去）。",
                  B: "錯誤原因：分子漏乘一個濃度項，誤算成 0.10 / 0.40 = 0.25。",
                  C: "錯誤原因：分母誤代入初始濃度 0.50 M 而非平衡濃度 0.40 M（0.010 / 0.50 = 0.020）。",
                  D: "正確原因：正確換算濃度並以 ICE 表解得 Kc = 0.010 / 0.40 = 0.025。"
                }
              }
            },
            {
              id: "g2-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "分科素養",
              stem: "已知放熱平衡系統 2SO2(g) + O2(g) ⇌ 2SO3(g)，ΔH < 0 在一附可移動活塞之密閉氣缸中達成平衡。下列各項外在擾動對平衡移動方向與 Kc 的影響，何者正確？",
              options: [
                { label: "A", text: "定溫定容下充入氦氣使總壓上升，平衡將向右移動" },
                { label: "B", text: "升高溫度使正反應速率加快，故平衡向右移動且 Kc 變大" },
                { label: "C", text: "定溫定壓下充入氦氣使容器體積膨脹，平衡將向左移動，但 Kc 維持不變" },
                { label: "D", text: "定溫下壓縮活塞縮小體積，平衡將向右移動且 Kc 變大" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：氣體係數和左邊為 2 + 1 = 3，右邊為 2（向左氣體係數和較大）。",
                  "步驟 2：定溫「定壓」下通入惰性氣體 He，為維持總壓不變，活塞外移、容器體積增大，各反應氣體分壓與濃度等比例下降，相當於減壓，平衡向氣體係數和較大的「左側」移動；因溫度未變，Kc 不變。",
                  "步驟 3：檢驗其餘選項：定容加 He 各氣體濃度不變故平衡不移動；放熱反應升溫向左且 Kc 變小；定溫壓縮 Kc 不變。"
                ],
                conceptBasis: "勒沙特列原理：定壓加惰氣等同減壓；定容加惰氣不影響平衡；唯獨溫度改變 K。",
                optionAnalysis: {
                  A: "錯誤原因：定溫定容下充入氦氣雖使總壓增加，但 SO2、O2、SO3 各自濃度與分壓完全沒變，平衡不移動。",
                  B: "錯誤原因：此反應為放熱反應（ΔH < 0），升溫時吸熱的逆反應加速幅度大於正反應，故平衡向左且 Kc 變小。",
                  C: "正確原因：定壓通入氦氣使體積膨脹、濃度稀釋，平衡向氣體係數和較大的左方移動，且定溫下 Kc 不變。",
                  D: "錯誤原因：壓縮體積確實使平衡右移，但定溫下 Kc 絕不因壓力改變而變大。"
                }
              }
            },
            {
              id: "g2-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考",
              stem: "同溫下已知下列兩個反應的平衡常數：\n(1) N2(g) + O2(g) ⇌ 2NO(g)，K1 = 4.0 × 10⁻⁴\n(2) 2NO(g) + O2(g) ⇌ 2NO2(g)，K2 = 2.5 × 10⁷\n試求反應 NO2(g) ⇌ 1/2 N2(g) + O2(g) 在同溫下的平衡常數 K3 為何？",
              options: [
                { label: "A", text: "1.0 × 10²" },
                { label: "B", text: "1.0 × 10⁻²" },
                { label: "C", text: "1.0 × 10⁻⁴" },
                { label: "D", text: "5.0 × 10⁻⁵" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：將式 (1) 與式 (2) 相加得：N2(g) + 2O2(g) ⇌ 2NO2(g)，其平衡常數 K合 = K1 × K2 = (4.0 × 10⁻⁴) × (2.5 × 10⁷) = 1.0 × 10⁴。",
                  "步驟 2：目標式 NO2(g) ⇌ 1/2 N2(g) + O2(g) 是將合併式「逆寫」並將係數「乘以 1/2」。",
                  "步驟 3：逆寫取倒數得 1 / (1.0 × 10⁴) = 1.0 × 10⁻⁴；係數乘以 1/2 須取 1/2 次方（開平方根）：K3 = √(1.0 × 10⁻⁴) = 1.0 × 10⁻²。"
                ],
                conceptBasis: "平衡常數運算規則：方程式相加 K 相乘；逆寫取倒數；係數乘以 n 取 n 次方。",
                optionAnalysis: {
                  A: "錯誤原因：對 K合 開根號卻忘記反應式已逆寫（忘記取倒數），算成 √(10⁴) = 10²。",
                  B: "正確原因：K3 = (K1 × K2)^(-1/2) = (1.0 × 10⁴)^(-1/2) = 1.0 × 10⁻²。",
                  C: "錯誤原因：僅逆寫取倒數得 1.0 × 10⁻⁴，忘記係數減半必須開平方根。",
                  D: "錯誤原因：誤套 ΔH 規則把倒數 1.0 × 10⁻⁴ 直接除以 2，而非開平方根。"
                }
              }
            },
            {
              id: "g2-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "分科計算",
              stem: "在 27°C 下，將純 N2O4(g) 充入定容真空容器中，測得初始壓力為 1.00 atm。發生分解平衡 N2O4(g) ⇌ 2NO2(g)，達平衡時測得容器內系統總壓為 1.20 atm。試求此溫度下的分壓平衡常數 Kp（atm）為何？",
              options: [
                { label: "A", text: "0.20" },
                { label: "B", text: "0.50" },
                { label: "C", text: "0.050" },
                { label: "D", text: "0.16" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：設 N2O4 分解使分壓減少 x atm，依係數 1 : 2 生成 NO2 分壓為 2x atm。",
                  "步驟 2：平衡分壓：P(N2O4) = 1.00 - x；P(NO2) = 2x。",
                  "步驟 3：由平衡總壓列式：P總 = (1.00 - x) + 2x = 1.00 + x = 1.20 ⇒ x = 0.20 atm。",
                  "步驟 4：求得平衡分壓 P(N2O4) = 0.80 atm、P(NO2) = 0.40 atm，代入 Kp = [P(NO2)]² / P(N2O4) = (0.40)² / 0.80 = 0.16 / 0.80 = 0.20 atm。"
                ],
                conceptBasis: "定溫定容氣體分解平衡：以分壓變化量 x 搭配總壓求平衡分壓，再代入 Kp。",
                optionAnalysis: {
                  A: "正確原因：解得 x = 0.20 atm，P(N2O4) = 0.80 atm、P(NO2) = 0.40 atm，Kp = 0.16 / 0.80 = 0.20 atm。",
                  B: "錯誤原因：套用 Kp 時忘記將 P(NO2) 平方，誤算 0.40 / 0.80 = 0.50。",
                  C: "錯誤原因：忘記 NO2 係數為 2，把 P(NO2) 錯算為 0.20 atm，得 (0.20)² / 0.80 = 0.050。",
                  D: "錯誤原因：分母忘記減去分解量 x，誤以初壓 1.00 atm 代入，得 0.16 / 1.00 = 0.16。"
                }
              }
            },
            {
              id: "g2-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科深化",
              stem: "[超綱延伸] 熱力學指出 ΔG° = -RT ln K，且平衡常數隨絕對溫度 T 之變化遵循凡特荷夫方程式：ln K = -(ΔH°/R)(1/T) + ΔS°/R。若某可逆反應以 ln K 對 1/T 作圖得到一條「斜率大於 0（正斜率）」的直線，且在 298 K 時測得 K = 100，下列敘述何者正確？",
              options: [
                { label: "A", text: "此反應為吸熱反應（ΔH° > 0），升高溫度會使 K 值變大" },
                { label: "B", text: "298 K 時因 K = 100 > 1，故此反應的標準自由能變化 ΔG° > 0" },
                { label: "C", text: "該直線的斜率數值等於 +ΔH°/R" },
                { label: "D", text: "此反應為放熱反應（ΔH° < 0），298 K 時 ΔG° < 0，且升高溫度會使平衡常數 K 變小" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "步驟 1：由凡特荷夫直線式 ln K = -(ΔH°/R)(1/T) + ΔS°/R 可知，ln K 對 1/T 作圖之斜率 m = -ΔH°/R。",
                  "步驟 2：題意斜率 m > 0，故 -ΔH°/R > 0 ⇒ ΔH° < 0，判定此反應為「放熱反應」。",
                  "步驟 3：升高溫度時 T 變大、1/T 變小，沿正斜率直線向左下移動，ln K 與 K 皆變小（與勒沙特列原理完全吻合）。",
                  "步驟 4：298 K 時 K = 100 > 1 ⇒ ln K > 0 ⇒ ΔG° = -RT ln K < 0。"
                ],
                conceptBasis: "凡特荷夫方程式斜率 m = -ΔH°/R；ΔG° = -RT ln K（K > 1 對應 ΔG° < 0）。",
                optionAnalysis: {
                  A: "錯誤原因：正斜率代表 -ΔH°/R > 0，即 ΔH° < 0（放熱反應），升溫會使 K 減小。",
                  B: "錯誤原因：忽略 ΔG° = -RT ln K 的負號，K > 1 時 ΔG° 必小於 0。",
                  C: "錯誤原因：直線斜率應為 -ΔH°/R（帶有負號），而非 +ΔH°/R。",
                  D: "正確原因：斜率為正推出 ΔH° < 0（放熱）、升溫 K 減小，且 K = 100 > 1 推出 ΔG° < 0。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
