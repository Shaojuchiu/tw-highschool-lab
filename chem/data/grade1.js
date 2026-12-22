window.CHEM_DATA_G1 = {
  gradeId: "g1",
  gradeLabel: "高一必修化學",
  semesters: [
    {
      semesterId: "g1-1",
      semesterLabel: "一上",
      bookTitle: "必修化學（上）：物質組成、原子構造與化學鍵",
      units: [
        {
          id: "g1-1-u1",
          gradeId: "g1",
          gradeLabel: "高一",
          semesterId: "g1-1",
          semesterLabel: "一上",
          bookLabel: "必修化學",
          code: "一上 Ch1",
          title: "物質的組成與化學反應",
          subtitle: "純物質與混合物、分離純化、基本化學定律、原子量與莫耳計量",
          examTags: ["學測必考", "108課綱核心", "實驗分離", "化學計量"],
          summary:
            "建立物質分類與物理分離純化的實驗思維，並由質量守恆、定比、倍比與氣體反應體積定律出發，銜接原子量、莫耳概念與化學反應限量試劑計量。",
          lessons: {
            basic: {
              focus: "掌握純物質與混合物判別、常見分離操作原理及莫耳換算基礎",
              keyPoints: [
                {
                  heading: "物質分類：純物質 vs. 混合物",
                  content:
                    "純物質具有固定組成與一定熔沸點，分為「元素」（單一種原子組成，如 O₂、Fe）與「化合物」（兩種以上元素依固定比例化合，如 H₂O、NaCl）；混合物由兩種以上純物質混合而成，無固定熔沸點，保留各成分性質（如空氣、食鹽水、合金）。",
                  formula: "物質 → 純物質（元素、化合物）｜ 混合物（均相、非均相）",
                  svgCaption: "純物質（元素與化合物）與混合物的微觀粒子組成對比",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="純物質與混合物粒子模型對比" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="48" width="132" height="114" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.8"/><rect x="174" y="48" width="132" height="114" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.8"/><rect x="324" y="48" width="132" height="114" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.8"/><g><circle cx="62" cy="82" r="9" fill="#3b82f6"/><circle cx="77" cy="82" r="9" fill="#3b82f6"/><circle cx="114" cy="96" r="9" fill="#3b82f6"/><circle cx="129" cy="96" r="9" fill="#3b82f6"/><circle cx="58" cy="134" r="9" fill="#3b82f6"/><circle cx="73" cy="134" r="9" fill="#3b82f6"/><circle cx="110" cy="136" r="9" fill="#3b82f6"/><circle cx="125" cy="136" r="9" fill="#3b82f6"/></g><g><circle cx="212" cy="84" r="9" fill="#e11d48"/><circle cx="201" cy="94" r="5" fill="#94a3b8" stroke="#334155"/><circle cx="223" cy="94" r="5" fill="#94a3b8" stroke="#334155"/><circle cx="268" cy="82" r="9" fill="#e11d48"/><circle cx="257" cy="92" r="5" fill="#94a3b8" stroke="#334155"/><circle cx="279" cy="92" r="5" fill="#94a3b8" stroke="#334155"/><circle cx="216" cy="134" r="9" fill="#e11d48"/><circle cx="205" cy="144" r="5" fill="#94a3b8" stroke="#334155"/><circle cx="227" cy="144" r="5" fill="#94a3b8" stroke="#334155"/><circle cx="270" cy="132" r="9" fill="#e11d48"/><circle cx="259" cy="142" r="5" fill="#94a3b8" stroke="#334155"/><circle cx="281" cy="142" r="5" fill="#94a3b8" stroke="#334155"/></g><g><circle cx="354" cy="80" r="8" fill="#3b82f6"/><circle cx="368" cy="80" r="8" fill="#3b82f6"/><circle cx="418" cy="86" r="8" fill="#e11d48"/><circle cx="408" cy="95" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="428" cy="95" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="358" cy="132" r="8" fill="#10b981"/><circle cx="406" cy="134" r="8" fill="#3b82f6"/><circle cx="420" cy="134" r="8" fill="#3b82f6"/><circle cx="436" cy="120" r="7" fill="#10b981"/></g><g class="svg-anno" text-anchor="middle"><text x="90" y="34" font-size="13" font-weight="700" fill="#1d4ed8">純物質：元素 (O₂)</text><text x="240" y="34" font-size="13" font-weight="700" fill="#0f766e">純物質：化合物 (H₂O)</text><text x="390" y="34" font-size="13" font-weight="700" fill="#b45309">混合物 (多種粒子)</text><text x="90" y="186" font-size="11" fill="#334155">單一種原子構成</text><text x="90" y="206" font-size="11" font-weight="600" fill="#1d4ed8">固定熔沸點</text><text x="240" y="186" font-size="11" fill="#334155">固定比例化合</text><text x="240" y="206" font-size="11" font-weight="600" fill="#0f766e">固定熔沸點</text><text x="390" y="186" font-size="11" fill="#334155">兩種以上純物質混合</text><text x="390" y="206" font-size="11" font-weight="600" fill="#b45309">無固定熔沸點</text></g></svg>`
                },
                {
                  heading: "常見物理分離方法",
                  content:
                    "依混合物性質差異選擇分離技術：顆粒大小差異用「過濾」；沸點差異顯著用「蒸餾」，沸點相近液體混合用「分餾」；對不同溶劑溶解度差異用「萃取」；溶解度隨溫度變化差異用「再結晶」；對固定相與移動相吸附力差異用「層析法」。",
                  formula: "Rf ＝ 溶質移動距離 ÷ 展開液前沿移動距離（0 ＜ Rf ＜ 1）",
                  svgCaption: "標準蒸餾裝置：利用沸點差異分離液態混合物之關鍵細節",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="蒸餾分離實驗裝置示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u1-f2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M96,56 L96,120 A34,34 0 1,0 116,120 L116,92 L144,92" fill="none" stroke="#334155" stroke-width="2"/><path d="M74,158 A32,32 0 0,0 138,158 Z" fill="#93c5fd" opacity="0.75"/><circle cx="102" cy="176" r="2.5" fill="#475569"/><circle cx="110" cy="178" r="2.5" fill="#475569"/><line x1="106" y1="36" x2="106" y2="90" stroke="#e11d48" stroke-width="2.5"/><circle cx="106" cy="92" r="4" fill="#e11d48"/><path d="M96,204 Q106,184 116,204 Z" fill="#f97316"/><path d="M101,204 Q106,192 111,204 Z" fill="#fde047"/><rect x="88" y="204" width="36" height="8" rx="2" fill="#64748b"/><line x1="144" y1="92" x2="322" y2="152" stroke="#334155" stroke-width="2"/><path d="M168,88 L302,133 L294,155 L160,110 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6" opacity="0.85"/><line x1="286" y1="152" x2="286" y2="180" stroke="#0284c7" stroke-width="2" marker-start="url(#g1u1-f2-arr)"/><line x1="176" y1="90" x2="176" y2="62" stroke="#0284c7" stroke-width="2" marker-end="url(#g1u1-f2-arr)"/><path d="M320,151 L336,158 L336,168" fill="none" stroke="#334155" stroke-width="2"/><circle cx="336" cy="175" r="2.5" fill="#2563eb"/><path d="M324,158 L314,204 L366,204 L356,158" fill="none" stroke="#334155" stroke-width="2"/><path d="M317,190 L363,190 L365,203 L315,203 Z" fill="#60a5fa" opacity="0.7"/><g class="svg-anno" font-size="11" fill="#1e293b"><text x="106" y="28" text-anchor="middle" font-weight="700" fill="#be123c">溫度計水銀球對支管口</text><text x="176" y="52" text-anchor="middle" font-weight="600" fill="#0369a1">溫水上出</text><text x="286" y="198" text-anchor="middle" font-weight="600" fill="#0369a1">冷水下進</text><text x="235" y="102" text-anchor="middle" font-weight="600" fill="#0f172a">冷凝管</text><text x="398" y="182" text-anchor="start" font-weight="600" fill="#1d4ed8">餾出液</text><text x="398" y="200" text-anchor="start" fill="#475569">(低沸點)</text><text x="24" y="156" text-anchor="start" fill="#475569">蒸餾瓶</text><text x="24" y="174" text-anchor="start" fill="#475569">+ 沸石</text></g></svg>`
                },
                {
                  heading: "莫耳（mol）與亞佛加厥常數",
                  content:
                    "1 莫耳定義為含有 6.02 × 10²³ 個基本粒子（原子、分子或離子）的物質量。莫耳質量（M，單位 g/mol）在數值上等於原子量、分子量或式量，是連接「微觀粒子數」與「巨觀質量」的核心橋梁。",
                  formula: "n ＝ m / M ＝ N / NA（NA ≈ 6.02 × 10²³ mol⁻¹）",
                  svgCaption: "莫耳中心橋樑：串聯質量、粒子數與 STP 氣體體積之換算路徑",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="莫耳換算橋樑流程圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u1-f3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g1u1-f3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="22" y="88" width="104" height="58" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><rect x="184" y="84" width="112" height="66" rx="12" fill="#1d4ed8" stroke="#1e3a8a" stroke-width="2"/><rect x="352" y="34" width="106" height="54" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/><rect x="352" y="140" width="106" height="54" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/><text x="74" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">質量 m</text><text x="74" y="133" text-anchor="middle" font-size="11" fill="#3b82f6">(g)</text><text x="240" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">莫耳數 n</text><text x="240" y="134" text-anchor="middle" font-size="11" fill="#dbeafe">(mol)</text><text x="405" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">粒子數 N</text><text x="405" y="76" text-anchor="middle" font-size="11" fill="#0d9488">(個)</text><text x="405" y="164" text-anchor="middle" font-size="13" font-weight="700" fill="#b45309">氣體體積 V</text><text x="405" y="182" text-anchor="middle" font-size="11" fill="#d97706">(L, STP)</text><path d="M128,104 L180,104" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u1-f3-arr1)"/><path d="M182,130 L130,130" stroke="#0d9488" stroke-width="2" marker-end="url(#g1u1-f3-arr2)"/><path d="M298,98 L348,66" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u1-f3-arr1)"/><path d="M350,82 L300,112" stroke="#0d9488" stroke-width="2" marker-end="url(#g1u1-f3-arr2)"/><path d="M298,134 L348,162" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u1-f3-arr1)"/><path d="M350,178 L300,148" stroke="#0d9488" stroke-width="2" marker-end="url(#g1u1-f3-arr2)"/><g class="svg-anno" font-size="11" text-anchor="middle"><text x="155" y="96" font-weight="700" fill="#1d4ed8">÷ M</text><text x="155" y="148" font-weight="700" fill="#0f766e">× M</text><text x="315" y="68" font-weight="700" fill="#1d4ed8">× NA</text><text x="334" y="114" font-weight="700" fill="#0f766e">÷ NA</text><text x="336" y="146" font-weight="700" fill="#1d4ed8">× 22.4</text><text x="312" y="188" font-weight="700" fill="#0f766e">÷ 22.4</text><text x="240" y="218" fill="#475569">NA ＝ 6.02×10²³ mol⁻¹ ｜ M ＝ 莫耳質量 ｜ NTP 1 mol ≈ 24.5 L</text></g></svg>`
                },
                {
                  heading: "化學反應式係數的意義",
                  content:
                    "已平衡的化學反應式中，各物質係數比等於「分子數比」＝「莫耳數比」；若皆為同溫同壓下的氣體，係數比亦等於「氣體體積比」，但不等於「質量比」。",
                  formula: "aA ＋ bB → cC ＋ dD ｜ nA : nB : nC : nD ＝ a : b : c : d",
                  svgCaption: "以哈伯法合成氨示範反應式係數與分子數、莫耳數、體積比對應",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="化學反應式係數比例示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u1-f4-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><text x="72" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">1 N₂(g)</text><text x="128" y="88" text-anchor="middle" font-size="14" font-weight="700" fill="#475569">＋</text><text x="200" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">3 H₂(g)</text><line x1="274" y1="84" x2="314" y2="84" stroke="#334155" stroke-width="2.2" marker-end="url(#g1u1-f4-arr)"/><text x="392" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#7c3aed">2 NH₃(g)</text><circle cx="63" cy="84" r="11" fill="#3b82f6"/><circle cx="81" cy="84" r="11" fill="#3b82f6"/><circle cx="164" cy="68" r="7" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.8"/><circle cx="177" cy="68" r="7" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.8"/><circle cx="216" cy="68" r="7" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.8"/><circle cx="229" cy="68" r="7" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.8"/><circle cx="190" cy="100" r="7" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.8"/><circle cx="203" cy="100" r="7" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.8"/><circle cx="360" cy="80" r="11" fill="#3b82f6"/><circle cx="347" cy="94" r="6.5" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.6"/><circle cx="360" cy="98" r="6.5" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.6"/><circle cx="373" cy="94" r="6.5" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.6"/><circle cx="422" cy="80" r="11" fill="#3b82f6"/><circle cx="409" cy="94" r="6.5" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.6"/><circle cx="422" cy="98" r="6.5" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.6"/><circle cx="435" cy="94" r="6.5" fill="#e2e8f0" stroke="#0f766e" stroke-width="1.6"/><rect x="24" y="132" width="432" height="86" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11.5" fill="#1e293b"><text x="40" y="154" font-weight="700" fill="#1d4ed8">分子數比 ＝ 莫耳數比 ＝ 1 : 3 : 2</text><text x="40" y="178" font-weight="700" fill="#0f766e">同溫同壓氣體體積比 ＝ 1 : 3 : 2</text><text x="40" y="202" font-weight="700" fill="#be123c">質量比 ＝ 28 g : 6 g : 34 g（≠ 係數比！）</text><text x="442" y="178" text-anchor="end" fill="#475569">原子數守恆：</text><text x="442" y="202" text-anchor="end" fill="#475569">2 N ＋ 6 H</text></g></svg>`
                }
              ],
              quickCheck:
                "分離選法口訣：顆粒過濾、沸點蒸分餾、溶度萃取再結晶、吸附極性看層析；莫耳換算永遠「先轉莫耳，再比係數」。"
            },
            standard: {
              focus: "整合化學基本定律計算、層析極性判斷與限量試劑計量",
              keyPoints: [
                {
                  heading: "質量守恆、定比與倍比定律",
                  content:
                    "質量守恆定律指出封閉系統內反應前後總質量不變；定比定律指出同一純化合物中各元素質量比恆定；倍比定律指出若甲、乙兩種元素可形成兩種以上不同化合物，則固定甲元素質量時，與之結合的乙元素質量必成簡單整數比。",
                  formula: "例：CO 與 CO₂ 中，固定 12 g C，結合 O 質量比 ＝ 16 : 32 ＝ 1 : 2",
                  svgCaption: "倍比定律示意：固定碳質量 12 g，CO 與 CO₂ 含氧質量呈 1 : 2",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="倍比定律質量整數比示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="42" width="194" height="122" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="260" y="42" width="194" height="122" rx="8" fill="#ffffff" stroke="#cbd5e1"/><circle cx="96" cy="96" r="16" fill="#334155"/><circle cx="136" cy="96" r="14" fill="#e11d48"/><text x="96" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text><text x="136" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O</text><circle cx="357" cy="96" r="16" fill="#334155"/><circle cx="317" cy="96" r="14" fill="#e11d48"/><circle cx="397" cy="96" r="14" fill="#e11d48"/><text x="357" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text><text x="317" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O</text><text x="397" y="100" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">O</text><rect x="52" y="132" width="54" height="18" rx="4" fill="#475569"/><rect x="110" y="132" width="64" height="18" rx="4" fill="#f43f5e"/><rect x="282" y="132" width="54" height="18" rx="4" fill="#475569"/><rect x="340" y="132" width="96" height="18" rx="4" fill="#e11d48"/><g class="svg-anno" text-anchor="middle"><text x="123" y="64" font-size="13" font-weight="700" fill="#0f172a">一氧化碳 (CO)</text><text x="357" y="64" font-size="13" font-weight="700" fill="#0f172a">二氧化碳 (CO₂)</text><text x="79" y="145" font-size="11" fill="#ffffff">C 12 g</text><text x="142" y="145" font-size="11" fill="#ffffff">O 16 g</text><text x="309" y="145" font-size="11" fill="#ffffff">C 12 g</text><text x="388" y="145" font-size="11" fill="#ffffff">O 32 g (2倍)</text><rect x="54" y="178" width="372" height="38" rx="8" fill="#fef2f2" stroke="#fda4af"/><text x="240" y="194" font-size="12" font-weight="700" fill="#be123c">固定甲元素（C ＝ 12 g）→ 結合 O 質量比 ＝ 16 : 32 ＝ 1 : 2</text><text x="240" y="211" font-size="11" fill="#475569">同兩元素組成不同化合物時，另一元素質量成簡單整數比</text></g></svg>`
                },
                {
                  heading: "亞佛加厥定律與氣體計量",
                  content:
                    "同溫同壓下，同體積的任何氣體含有相同數目的分子。在標準狀態（STP：0°C、1 atm）下，1 mol 理想氣體體積約為 22.4 L；室溫常壓（NTP：25°C、1 atm）下約為 24.5 L。",
                  formula: "同溫同壓下：V₁ / n₁ ＝ V₂ / n₂ ｜ STP：V ＝ 22.4 × n (L)",
                  svgCaption: "STP（0°C、1 atm）下等體積 22.4 L 的不同氣體皆含 1 mol 分子",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="亞佛加厥定律同溫同壓等體積氣體示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="54" width="120" height="100" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><rect x="180" y="54" width="120" height="100" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/><rect x="330" y="54" width="120" height="100" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/><g fill="#3b82f6"><circle cx="62" cy="84" r="4.5"/><circle cx="71" cy="84" r="4.5"/><circle cx="114" cy="82" r="4.5"/><circle cx="123" cy="82" r="4.5"/><circle cx="66" cy="126" r="4.5"/><circle cx="75" cy="126" r="4.5"/><circle cx="112" cy="128" r="4.5"/><circle cx="121" cy="128" r="4.5"/></g><g fill="#0d9488"><circle cx="212" cy="84" r="6.5"/><circle cx="224" cy="84" r="6.5"/><circle cx="262" cy="84" r="6.5"/><circle cx="274" cy="84" r="6.5"/><circle cx="212" cy="128" r="6.5"/><circle cx="224" cy="128" r="6.5"/><circle cx="262" cy="128" r="6.5"/><circle cx="274" cy="128" r="6.5"/></g><g><circle cx="364" cy="84" r="6" fill="#334155"/><circle cx="353" cy="84" r="5" fill="#e11d48"/><circle cx="375" cy="84" r="5" fill="#e11d48"/><circle cx="418" cy="84" r="6" fill="#334155"/><circle cx="407" cy="84" r="5" fill="#e11d48"/><circle cx="429" cy="84" r="5" fill="#e11d48"/><circle cx="364" cy="128" r="6" fill="#334155"/><circle cx="353" cy="128" r="5" fill="#e11d48"/><circle cx="375" cy="128" r="5" fill="#e11d48"/><circle cx="418" cy="128" r="6" fill="#334155"/><circle cx="407" cy="128" r="5" fill="#e11d48"/><circle cx="429" cy="128" r="5" fill="#e11d48"/></g><g class="svg-anno" text-anchor="middle"><text x="240" y="34" font-size="12.5" font-weight="700" fill="#0f172a">STP（0°C、1 atm）等體積 V ＝ 22.4 L</text><text x="90" y="176" font-size="12" font-weight="700" fill="#1d4ed8">H₂ ：1 mol（2 g）</text><text x="240" y="176" font-size="12" font-weight="700" fill="#0f766e">O₂ ：1 mol（32 g）</text><text x="390" y="176" font-size="12" font-weight="700" fill="#b45309">CO₂ ：1 mol（44 g）</text><text x="240" y="200" font-size="11.5" fill="#334155">分子數完全相同（6.02×10²³ 個），但質量與密度：CO₂ ＞ O₂ ＞ H₂</text><text x="240" y="218" font-size="11" fill="#64748b">同溫同壓下：氣體體積比 ＝ 莫耳數比；密度比 ＝ 分子量比</text></g></svg>`
                },
                {
                  heading: "限量試劑與百分產率",
                  content:
                    "當同時給予兩種以上反應物的量時，須各自除以對應係數比較「反應莫耳數（n/係數）」，數值較小者為限量試劑，決定理論產量。實際實驗常有損耗，百分產率等於實際產量除以理論產量再乘以 100%。",
                  formula: "百分產率 ＝ (實際產量 ÷ 理論產量) × 100%",
                  svgCaption: "限量試劑決定理論產量，過量試劑留存於反應後系統中",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="限量試劑與百分產率示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u1-f7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="42" width="176" height="106" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.6"/><rect x="256" y="42" width="200" height="106" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><line x1="208" y1="95" x2="248" y2="95" stroke="#334155" stroke-width="2.2" marker-end="url(#g1u1-f7-arr)"/><g fill="#94a3b8" stroke="#334155"><circle cx="52" cy="70" r="5"/><circle cx="62" cy="70" r="5"/><circle cx="96" cy="70" r="5"/><circle cx="106" cy="70" r="5"/><circle cx="52" cy="96" r="5"/><circle cx="62" cy="96" r="5"/><circle cx="96" cy="96" r="5"/><circle cx="106" cy="96" r="5"/></g><g fill="#e11d48"><circle cx="148" cy="68" r="7"/><circle cx="162" cy="68" r="7"/><circle cx="148" cy="96" r="7"/><circle cx="162" cy="96" r="7"/><circle cx="148" cy="124" r="7"/><circle cx="162" cy="124" r="7"/></g><g><circle cx="290" cy="74" r="7.5" fill="#e11d48"/><circle cx="281" cy="83" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="299" cy="83" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="338" cy="74" r="7.5" fill="#e11d48"/><circle cx="329" cy="83" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="347" cy="83" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="290" cy="116" r="7.5" fill="#e11d48"/><circle cx="281" cy="125" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="299" cy="125" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="338" cy="116" r="7.5" fill="#e11d48"/><circle cx="329" cy="125" r="4.5" fill="#94a3b8" stroke="#334155"/><circle cx="347" cy="125" r="4.5" fill="#94a3b8" stroke="#334155"/></g><rect x="380" y="64" width="62" height="58" rx="6" fill="#fff1f2" stroke="#fb7185" stroke-dasharray="4 3"/><circle cx="404" cy="93" r="7" fill="#e11d48"/><circle cx="418" cy="93" r="7" fill="#e11d48"/><rect x="130" y="176" width="240" height="14" rx="4" fill="#e2e8f0"/><rect x="130" y="176" width="192" height="14" rx="4" fill="#10b981"/><g class="svg-anno" font-size="11"><text x="112" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">反應前：4 H₂ ＋ 3 O₂</text><text x="356" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">反應後：4 H₂O ＋ 1 O₂(剩餘)</text><text x="78" y="132" text-anchor="middle" font-weight="700" fill="#be123c">H₂ 限量(耗盡)</text><text x="411" y="136" text-anchor="middle" font-weight="600" fill="#be123c">O₂ 過量</text><text x="24" y="187" font-weight="700" fill="#334155">百分產率示例：</text><text x="378" y="187" font-weight="700" fill="#059669">80% (實際/理論)</text><text x="240" y="214" text-anchor="middle" fill="#475569">判斷口訣：各自「莫耳數 ÷ 係數」，較小者為限量試劑</text></g></svg>`
                },
                {
                  heading: "濾紙層析法實驗判讀",
                  content:
                    "濾紙纖維吸附的水分為極性「固定相」，展開液（如石油醚／丙酮）為極性較低的「移動相」。溶質極性越低，對移動相親和力越強、對固定相吸附力越弱，隨展開液移動越快，Rf 值越大。起始線必須高於展開液液面。",
                  formula: "極性低 → 隨低極性展開液跑得快 → Rf 值較大",
                  svgCaption: "濾紙層析裝置與 Rf 值判讀：極性較低溶質隨移動相跑得更遠",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="濾紙層析實驗與Rf判讀圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u1-f8-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="44" y="34" width="144" height="174" rx="6" fill="#ffffff" stroke="#334155" stroke-width="2"/><line x1="36" y1="34" x2="196" y2="34" stroke="#334155" stroke-width="4"/><rect x="46" y="186" width="140" height="20" fill="#bae6fd" opacity="0.8"/><rect x="78" y="42" width="76" height="156" fill="#fefce8" stroke="#94a3b8" stroke-width="1.5"/><line x1="78" y1="64" x2="154" y2="64" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 2"/><line x1="78" y1="172" x2="154" y2="172" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 3"/><ellipse cx="116" cy="91" rx="12" ry="7" fill="#f59e0b"/><ellipse cx="116" cy="140" rx="12" ry="7" fill="#10b981"/><line x1="208" y1="66" x2="208" y2="170" stroke="#475569" stroke-width="1.5" marker-start="url(#g1u1-f8-arr)" marker-end="url(#g1u1-f8-arr)"/><g class="svg-anno" font-size="11.5"><text x="220" y="68" font-weight="700" fill="#0369a1">展開液前沿（總距 10.0 cm）</text><text x="220" y="96" font-weight="700" fill="#b45309">色素甲：Rf ＝ 7.5/10 ＝ 0.75</text><text x="228" y="114" font-size="11" fill="#475569">極性低 → 親移動相（跑得快）</text><text x="220" y="144" font-weight="700" fill="#047857">色素乙：Rf ＝ 3.0/10 ＝ 0.30</text><text x="228" y="162" font-size="11" fill="#475569">極性高 → 親固定相（跑得慢）</text><text x="220" y="188" font-weight="700" fill="#be123c">起始線必須高於展開液液面！</text><text x="240" y="220" text-anchor="middle" font-size="11" fill="#64748b">固定相：濾紙吸附水分（極性大）｜ 移動相：有機展開液（極性小）</text></g></svg>`
                }
              ],
              examTrend:
                "近年學測高頻命題包含「生活情境物質分離流程（如咖啡因萃取、植物色素層析）」、「氣體燃燒前後體積變化推求分子式」及「結合表格數據驗證定比／倍比定律與限量試劑」。"
            },
            advanced: {
              focus: "多步驟連續反應產率計量、燃燒體積分析與質譜同位素分布推導",
              keyPoints: [
                {
                  heading: "氣態烴類燃燒體積變化法",
                  content:
                    "烴類 CxHy 完全燃燒：CxHy + (x + y/4)O₂ → xCO₂ + (y/2)H₂O。冷卻至室溫時水凝結為液體（體積忽略），通過濃 NaOH 吸收 CO₂ 減少的體積即為 V(CO₂)，可直接求得 x；再由消耗 O₂ 總體積反推 y。",
                  formula: "CxHy ＋ (x ＋ y/4)O₂ → xCO₂ ＋ (y/2)H₂O(l)",
                  isExtended: false,
                  svgCaption: "烴類燃燒體積變化分析流程：凝水與濃 NaOH 吸收法推求分子式",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氣態烴類燃燒體積分析流程圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u1-f9-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="54" width="118" height="92" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><rect x="180" y="54" width="120" height="92" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/><rect x="342" y="54" width="118" height="92" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/><line x1="140" y1="100" x2="176" y2="100" stroke="#475569" stroke-width="2" marker-end="url(#g1u1-f9-arr)"/><line x1="302" y1="100" x2="338" y2="100" stroke="#475569" stroke-width="2" marker-end="url(#g1u1-f9-arr)"/><text x="79" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">20 mL CxHy</text><text x="79" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">＋ 120 mL O₂</text><text x="79" y="130" text-anchor="middle" font-size="11" fill="#475569">初始總氣體 140</text><text x="240" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">剩餘 90 mL</text><text x="240" y="106" text-anchor="middle" font-size="11.5" fill="#1e293b">CO₂ ＋ 過量 O₂</text><text x="240" y="130" text-anchor="middle" font-size="11" fill="#0284c7">H₂O(l) 凝結忽略</text><text x="401" y="84" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">剩餘 30 mL</text><text x="401" y="106" text-anchor="middle" font-size="11.5" fill="#1e293b">僅餘過量 O₂</text><text x="401" y="130" text-anchor="middle" font-size="11" fill="#be123c">吸收 60 mL CO₂</text><g class="svg-anno" text-anchor="middle"><text x="158" y="44" font-size="11" font-weight="600" fill="#be123c">點火冷卻</text><text x="320" y="44" font-size="11" font-weight="600" fill="#7c3aed">濃 NaOH</text><rect x="28" y="166" width="424" height="52" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="186" font-size="12" font-weight="700" fill="#0f172a">步驟推導：x ＝ V(CO₂)/V(烴) ＝ 60/20 ＝ 3</text><text x="240" y="206" font-size="11.5" fill="#334155">耗 O₂ ＝ 120 − 30 ＝ 90 mL ⇒ x ＋ y/4 ＝ 4.5 ⇒ y ＝ 6（C₃H₆）</text></g></svg>`
                },
                {
                  heading: "多步驟連續反應與總產率計量",
                  content:
                    "工業製程常包含多道連續反應（如接觸法製硫酸、奧士華法製硝酸），可直接以「關鍵元素原子守恆」建立初始原料與最終產物的莫耳比，再連乘各步驟產率，省去中間體重複計算。",
                  formula: "n(最終產物) ＝ n(原料) × (理論計量比) × η₁ × η₂ × …",
                  isExtended: true,
                  svgCaption: "接觸法製硫酸三段連續反應：以硫原子守恆連乘各段產率",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多步驟連續反應與總產率計量流程圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u1-f10-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="66" width="84" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="142" y="66" width="80" height="54" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/><rect x="260" y="66" width="80" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><rect x="378" y="66" width="82" height="54" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><line x1="106" y1="93" x2="138" y2="93" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u1-f10-arr)"/><line x1="224" y1="93" x2="256" y2="93" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u1-f10-arr)"/><line x1="342" y1="93" x2="374" y2="93" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u1-f10-arr)"/><text x="62" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">FeS₂</text><text x="62" y="109" text-anchor="middle" font-size="11" fill="#b45309">1.0 mol</text><text x="182" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#0369a1">SO₂</text><text x="182" y="109" text-anchor="middle" font-size="11" fill="#0284c7">1.6 mol</text><text x="300" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#6d28d9">SO₃</text><text x="300" y="109" text-anchor="middle" font-size="11" fill="#7c3aed">1.2 mol</text><text x="419" y="90" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">H₂SO₄</text><text x="419" y="109" text-anchor="middle" font-size="11" fill="#16a34a">1.2 mol</text><path d="M62,130 L62,148 L419,148 L419,130" fill="none" stroke="#475569" stroke-width="1.5" stroke-dasharray="4 3"/><g class="svg-anno" text-anchor="middle"><text x="122" y="54" font-size="11" font-weight="700" fill="#be123c">η₁=80%</text><text x="240" y="54" font-size="11" font-weight="700" fill="#be123c">η₂=75%</text><text x="358" y="54" font-size="11" font-weight="700" fill="#15803d">η₃=100%</text><text x="240" y="172" font-size="12" font-weight="700" fill="#0f172a">關鍵元素 S 原子守恆：1 FeS₂ → 2 H₂SO₄（理論 2.0 mol）</text><text x="240" y="196" font-size="11.5" fill="#1d4ed8">實際產量 ＝ 2.0 × 80% × 75% × 100% ＝ 1.20 mol（總產率 60%）</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "質譜儀分子離子峰與同位素機率分布",
                  content:
                    "課內僅以加權平均計算平均原子量；進階質譜分析則利用雙原子分子（如 Cl₂、Br₂）不同同位素的排列組合機率預測波峰強度比。例如 ³⁵Cl 與 ³⁷Cl 存量比為 3:1，則 Cl₂⁺ 在 m/z = 70、72、74 的強度比為 (3/4)² : 2(3/4)(1/4) : (1/4)² = 9 : 6 : 1。",
                  formula: "P(A,A) : P(A,B) : P(B,B) ＝ p² : 2pq : q²（p ＋ q ＝ 1）",
                  svgCaption: "Cl₂⁺ 質譜分子離子峰呈現 9 : 6 : 1 的同位素機率分布",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氯氣質譜分子離子峰分布圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="64" y1="186" x2="292" y2="186" stroke="#334155" stroke-width="2"/><line x1="64" y1="42" x2="64" y2="186" stroke="#334155" stroke-width="2"/><rect x="96" y="66" width="32" height="120" rx="3" fill="#2563eb"/><rect x="166" y="106" width="32" height="80" rx="3" fill="#0d9488"/><rect x="236" y="172" width="32" height="14" rx="2" fill="#d97706"/><text x="112" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">70</text><text x="182" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">72</text><text x="252" y="206" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">74</text><rect x="304" y="48" width="154" height="138" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno"><text x="48" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">強度</text><text x="284" y="220" text-anchor="end" font-size="11" font-weight="600" fill="#475569">質荷比 m/z</text><text x="112" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">9</text><text x="182" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">6</text><text x="252" y="162" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">1</text><text x="381" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Cl₂⁺ 同位素組合</text><text x="316" y="98" font-size="11" fill="#1d4ed8">70：³⁵Cl–³⁵Cl (9/16)</text><text x="316" y="122" font-size="11" fill="#0f766e">72：³⁵Cl–³⁷Cl ×2 (6/16)</text><text x="316" y="146" font-size="11" fill="#b45309">74：³⁷Cl–³⁷Cl (1/16)</text><text x="381" y="172" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">存量比 ³⁵Cl:³⁷Cl ＝ 3:1</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "連續反應的總體原子守恆與多段產率",
                  content:
                    "相較課內單一反應式限量試劑，選修與分科測驗常將 3 步以上反應串聯並附帶各自產率或原料純度。作答時務必區分「原料純度（先乘）」與「各步轉化率／產率（逐段連乘）」，並確認中間步驟有無副反應損耗核心原子。",
                  formula: "m(產物) ＝ [m(粗料) × 純度 ÷ M(原料)] × 守恆係數比 × Πηi × M(產物)"
                }
              ]
            }
          },
          confusions: [
            {
              title: "純物質、混合物與同素異形體的界線",
              compareTable: {
                headers: ["比較項目", "純物質（元素／化合物）", "混合物（含同素異形體混合）"],
                rows: [
                  ["組成固定性", "具固定化學式與組成比例", "無固定比例，可依需求調配"],
                  ["熔沸點表現", "固定壓力下具定值熔、沸點", "無固定熔、沸點（呈溫度區間）"],
                  ["分離方式", "化合物須以化學方法分解", "可以物理方法（蒸餾、過濾等）分離"],
                  ["常見陷阱實例", "乾冰(CO₂)、冰水共存物(皆H₂O)、膽礬(CuSO₄·5H₂O)", "空氣、75%酒精、石墨與金剛石混合、雙氧水(H₂O₂水溶液)"]
                ]
              },
              trapAlert:
                "「只含一種元素」不一定是純物質！例如臭氧(O₃)與氧氣(O₂)混合、石墨與金剛石混合，雖都只含單一元素，但結構與性質不同，皆屬混合物；反之「冰水共存」只有 H₂O 一種成分，屬於純物質。"
            },
            {
              title: "常見物質分離技術對比",
              compareTable: {
                headers: ["分離方法", "依據性質差異", "典型適用例子", "操作注意事項"],
                rows: [
                  ["蒸餾／分餾", "沸點差異（蒸餾差異大；分餾差異小）", "海水淡化（蒸餾）、石油與液態空氣分離（分餾）", "冷凝管冷水「下進上出」；溫度計水銀球置於支管口"],
                  ["萃取", "溶質對兩種互不相溶溶劑的溶解度差異", "以正己烷自碘水中萃取出碘", "分液漏斗振盪後須適時排氣；下層液由下方放出、上層由上口倒出"],
                  ["層析法", "對固定相與移動相的吸附／親和力差異", "葉綠素與葉黃素分離、墨水色素分析", "起始線不可浸入展開液，否則樣品直接溶解失效"],
                  ["再結晶", "溶解度隨溫度變化幅度不同", "粗硝酸鉀（高溫溶度大增）與少量食鹽分離", "需「高溫溶解、趁熱過濾除不溶雜質、降溫析出」"]
                ]
              },
              trapAlert:
                "蒸餾與分餾的溫度計絕對不可插入液面下，必須對準蒸餾燒瓶側支管口，才能量到逸出蒸氣的沸點！"
            },
            {
              title: "定比定律 vs. 倍比定律",
              compareTable: {
                headers: ["比較項目", "定比定律（普魯斯特）", "倍比定律（道耳頓）"],
                rows: [
                  ["比較對象", "「同一種」純化合物（不論來源或製法）", "「同兩種元素」組成的兩種以上不同化合物"],
                  ["核心內容", "各組成元素的質量比恆為定值", "固定甲元素質量時，結合乙元素的質量成簡單整數比"],
                  ["經典範例", "無論燃燒碳或分解碳酸鈣所得 CO₂，C:O 質量比皆 3:8", "H₂O 與 H₂O₂；CO 與 CO₂；NO 與 NO₂"]
                ]
              },
              trapAlert:
                "倍比定律原定義針對「兩元素」所構成的不同化合物；若像 H₂SO₄ 與 H₂SO₃ 含三種元素，或 CO 與 CO₂ 若未固定其中一種元素的質量直接比較總重，皆易誤判。"
            }
          ],
          questions: [
            {
              id: "g1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱基礎",
              stem: "下列哪一種物質屬於「純物質」？",
              options: [
                { label: "A", text: "乾冰（固態二氧化碳）" },
                { label: "B", text: "潔淨的乾燥空氣" },
                { label: "C", text: "醫用 75% 消毒酒精" },
                { label: "D", text: "石墨與金剛石的混合粉末" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：判斷純物質的標準為「僅由單一種元素或單一種化合物組成，具固定組成與性質」。",
                  "步驟 2：乾冰為固態 CO₂，只含二氧化碳單一化合物，故為純物質。",
                  "步驟 3：其餘三項皆包含兩種以上不同成分或不同結構之同素異形體，皆屬混合物。"
                ],
                conceptBasis: "純物質（元素、化合物）與混合物之定義辨識。",
                optionAnalysis: {
                  A: "正確原因：乾冰為純固態 CO₂，具有固定化學組成與一定昇華點（-78.5°C，1 atm），屬於化合物（純物質）。",
                  B: "錯誤原因：乾燥空氣由 N₂、O₂、Ar、CO₂ 等多種氣體均勻混合而成，屬於均相混合物。",
                  C: "錯誤原因：75% 消毒酒精為乙醇與水混合而成的水溶液，無固定沸點，屬於均相混合物。",
                  D: "錯誤原因：石墨與金剛石雖同為碳元素，但晶體結構與性質截然不同，兩者混合後屬於非均相混合物。"
                }
              }
            },
            {
              id: "g1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "實驗操作基礎",
              stem: "實驗室欲分離「食鹽與細砂的固體混合物」，並回收乾燥的固體食鹽，最合理的連續操作順序為何？",
              options: [
                { label: "A", text: "溶解 → 過濾 → 蒸發結晶" },
                { label: "B", text: "過濾 → 蒸餾 → 萃取" },
                { label: "C", text: "蒸餾 → 層析 → 溶解" },
                { label: "D", text: "萃取 → 過濾 → 分餾" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：利用食鹽易溶於水、細砂（SiO₂）難溶於水的溶解度差異，先加水「溶解」。",
                  "步驟 2：以「過濾」攔截不溶的細砂於濾紙上，得澄清食鹽水濾液。",
                  "步驟 3：將食鹽水加熱「蒸發結晶」去除水分，即可回收固體食鹽。"
                ],
                conceptBasis: "混合物之物理分離流程設計（溶解度差異與沸點差異）。",
                optionAnalysis: {
                  A: "正確原因：溶解使食鹽進入水相，過濾除去細砂，最後蒸發水分即可得到乾燥食鹽晶體。",
                  B: "錯誤原因：未先加水溶解就直接過濾，兩種固體粉末無法依溶解性分離，且無需有機溶劑萃取。",
                  C: "錯誤原因：食鹽與細砂均為高熔沸點固體，直接蒸餾無法分離，層析法亦不適用於回收大量食鹽。",
                  D: "錯誤原因：萃取與分餾皆用於互溶或部分相溶之液相體系，不適合固體鹽砂分離。"
                }
              }
            },
            {
              id: "g1-1-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "莫耳計算基礎",
              stem: "已知原子量 H ＝ 1、O ＝ 16，亞佛加厥常數 NA ＝ 6.0 × 10²³ mol⁻¹。關於 9.0 g 的純水（H₂O），下列敘述何者正確？",
              options: [
                { label: "A", text: "含有 0.50 mol 水分子與 1.0 mol 氧原子" },
                { label: "B", text: "含有 3.0 × 10²³ 個水分子與 9.0 × 10²³ 個總原子" },
                { label: "C", text: "含有 6.0 × 10²³ 個水分子與 1.5 mol 氫原子" },
                { label: "D", text: "含有 1.5 mol 水分子與 3.0 × 10²³ 個氧原子" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算水的分子量 M(H₂O) ＝ 2×1 ＋ 16 ＝ 18 g/mol。",
                  "步驟 2：計算水分子莫耳數 n(H₂O) ＝ 9.0 ÷ 18 ＝ 0.50 mol；水分子個數 ＝ 0.50 × 6.0 × 10²³ ＝ 3.0 × 10²³ 個。",
                  "步驟 3：每個 H₂O 含 3 個原子（2 個 H、1 個 O），總原子莫耳數 ＝ 0.50 × 3 ＝ 1.50 mol，總原子個數 ＝ 1.50 × 6.0 × 10²³ ＝ 9.0 × 10²³ 個。"
                ],
                conceptBasis: "莫耳數與粒子數換算：n ＝ m / M，總原子數 ＝ 分子莫耳數 × 單分子原子數 × NA。",
                optionAnalysis: {
                  A: "錯誤原因：0.50 mol 水分子中含 0.50 mol 氧原子與 1.0 mol 氫原子，題幹誤將氧、氫莫耳數對調。",
                  B: "正確原因：0.50 mol 對應 3.0 × 10²³ 個水分子，乘以每分子 3 個原子得 9.0 × 10²³ 個總原子。",
                  C: "錯誤原因：水分子數應為 3.0 × 10²³ 個，氫原子為 1.0 mol（非 1.5 mol）。",
                  D: "錯誤原因：1.5 mol 是「總原子莫耳數」，而非水分子莫耳數（應為 0.50 mol）。"
                }
              }
            },
            {
              id: "g1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測常考定律",
              stem: "元素 X 與氧可形成甲、乙兩種氧化物。實驗測得：甲氧化物中含 X 的重量百分率為 50%，乙氧化物中含 X 的重量百分率為 40%。若已知甲的化學式為 XO₂，則乙的化學式應為何？",
              options: [
                { label: "A", text: "XO" },
                { label: "B", text: "X₂O₃" },
                { label: "C", text: "XO₃" },
                { label: "D", text: "X₂O₅" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：甲中 X 佔 50%、O 佔 50%，故每 1 g 的 X 結合 O 的質量 ＝ 50 ÷ 50 ＝ 1.0 g。",
                  "步驟 2：乙中 X 佔 40%、O 佔 60%，故每 1 g 的 X 結合 O 的質量 ＝ 60 ÷ 40 ＝ 1.5 g。",
                  "步驟 3：依倍比定律，固定 X 質量時，甲、乙所含 O 的質量比（亦即原子數比）＝ 1.0 : 1.5 ＝ 2 : 3。",
                  "步驟 4：因甲為 XO₂（1 個 X 配 2 個 O），故乙為 1 個 X 配 3 個 O，化學式為 XO₃（實例即 SO₂ 與 SO₃）。"
                ],
                conceptBasis: "倍比定律：固定單一元素質量後，另一元素之質量比等於原子個數比。",
                optionAnalysis: {
                  A: "錯誤原因：若為 XO，則固定 X 質量時甲與乙含氧質量比應為 2 : 1（乙含氧量應低於甲），與數據不符。",
                  B: "錯誤原因：X₂O₃ 相當於 XO₁.₅，每 1 個 X 配 1.5 個 O，含氧比例應低於 XO₂，與乙含氧 60% 高於甲的 50% 矛盾。",
                  C: "正確原因：固定同質量 X 時，甲、乙含氧質量比為 1.0 : 1.5 ＝ 2 : 3，故 XO₂ 對應 XO₃。",
                  D: "錯誤原因：X₂O₅ 相當於 XO₂.₅，甲與乙含氧比應為 2 : 2.5 ＝ 4 : 5，對應乙含氧約 55.6%，非 60%。"
                }
              }
            },
            {
              id: "g1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養實驗",
              stem: "某生以濾紙層析法分離植物色素甲與乙，使用極性較低的石油醚與丙酮混合液作為展開液（移動相），濾紙纖維吸附的水分作為固定相。展開完畢後，測得展開液前沿距離起始線 10.0 cm，色素甲移動 7.5 cm，色素乙移動 3.0 cm。下列敘述何者正確？",
              options: [
                { label: "A", text: "色素甲的 Rf 值為 0.75，其極性比色素乙大" },
                { label: "B", text: "色素乙的 Rf 值為 0.30，對固定相的吸附力比色素甲強" },
                { label: "C", text: "實驗開始時起始線應浸沒於展開液液面下，以利色素快速溶解展開" },
                { label: "D", text: "若延長展開時間使展開液前沿多走一倍距離，色素甲的 Rf 值亦將變為兩倍" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算 Rf 值：Rf(甲) ＝ 7.5 ÷ 10.0 ＝ 0.75；Rf(乙) ＝ 3.0 ÷ 10.0 ＝ 0.30。",
                  "步驟 2：展開液極性較低，色素甲跑得較遠，表示甲對低極性移動相親和力較大（極性較小），對極性固定相吸附力較小。",
                  "步驟 3：色素乙移動較慢，代表乙的極性較大、對固定相（濾紙水分）吸附力較強。"
                ],
                conceptBasis: "濾紙層析原理、Rf 定義與「相似相溶／吸附競爭」極性判別。",
                optionAnalysis: {
                  A: "錯誤原因：Rf(甲) ＝ 0.75 計算正確，但甲隨低極性展開液移動較遠，代表甲極性比乙「小」而非大。",
                  B: "正確原因：Rf(乙) ＝ 3.0 / 10.0 ＝ 0.30，移動距離較短，顯示其對極性固定相吸附力較強。",
                  C: "錯誤原因：起始線若浸沒於展開液中，點樣色素會直接溶散在展開液槽內，無法向上分離。",
                  D: "錯誤原因：在相同固定相、移動相與溫度下，同一物質的 Rf 值為定值，溶質與展開液移動距離等比例增加。"
                }
              }
            },
            {
              id: "g1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考核心計算",
              stem: "工業上利用鋁熱反應焊接鐵軌，反應式為：Fe₂O₃ ＋ 2Al → 2Fe ＋ Al₂O₃。今取 32.0 g 氧化鐵與 16.2 g 鋁粉在高溫下完全反應（原子量：O ＝ 16、Al ＝ 27、Fe ＝ 56），理論上最多可生成多少克鐵？",
              options: [
                { label: "A", text: "11.2 g" },
                { label: "B", text: "22.4 g" },
                { label: "C", text: "33.6 g" },
                { label: "D", text: "44.8 g" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算反應物莫耳數：M(Fe₂O₃) ＝ 2×56 ＋ 3×16 ＝ 160 g/mol，故 n(Fe₂O₃) ＝ 32.0 ÷ 160 ＝ 0.20 mol；n(Al) ＝ 16.2 ÷ 27 ＝ 0.60 mol。",
                  "步驟 2：判別限量試劑：Fe₂O₃ 與 Al 的係數比為 1 : 2，0.20 mol Fe₂O₃ 僅需 0.40 mol Al，而 Al 有 0.60 mol（過量 0.20 mol），故 Fe₂O₃ 為限量試劑。",
                  "步驟 3：由限量試劑求產物：n(Fe) ＝ 0.20 × 2 ＝ 0.40 mol；m(Fe) ＝ 0.40 × 56 ＝ 22.4 g。"
                ],
                conceptBasis: "限量試劑判別與化學反應式莫耳計量。",
                optionAnalysis: {
                  A: "錯誤原因：忘記將 Fe₂O₃ 莫耳數乘以係數 2（誤算為 0.20 × 56 ＝ 11.2 g）。",
                  B: "正確原因：限量試劑為 0.20 mol Fe₂O₃，生成 0.40 mol Fe，質量為 0.40 × 56 ＝ 22.4 g。",
                  C: "錯誤原因：誤將過量的 0.60 mol Al 當作限量試劑計算（0.60 × 56 ＝ 33.6 g）。",
                  D: "錯誤原因：誤將兩種反應物莫耳數直接相加當作生成鐵的莫耳數（(0.20 ＋ 0.60) × 56 ＝ 44.8 g），未判別限量試劑與係數比。"
                }
              }
            },
            {
              id: "g1-1-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測進階推導",
              stem: "取某未知氣態碳氫化合物 CxHy 20 mL 與過量氧氣 120 mL 混合點火完全燃燒後，冷卻回原室溫與常壓（此時水為液態，體積可忽略），測得剩餘氣體總體積為 90 mL；再將剩餘氣體通過濃 NaOH 溶液完全吸收 CO₂ 後，剩餘氣體體積變為 30 mL。則該碳氫化合物的分子式為何？",
              options: [
                { label: "A", text: "C₂H₆" },
                { label: "B", text: "C₃H₄" },
                { label: "C", text: "C₃H₆" },
                { label: "D", text: "C₃H₈" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：寫出燃燒反應式：CxHy ＋ (x ＋ y/4)O₂ → xCO₂ ＋ (y/2)H₂O(l)。",
                  "步驟 2：通過濃 NaOH 減少的體積即為生成的 CO₂ 體積：V(CO₂) ＝ 90 － 30 ＝ 60 mL。依同溫同壓體積比等於係數比：x ＝ 60 ÷ 20 ＝ 3。",
                  "步驟 3：吸收 CO₂ 後剩餘的 30 mL 為未反應的過量 O₂，故消耗的 O₂ 體積 ＝ 120 － 30 ＝ 90 mL。",
                  "步驟 4：由係數比得 x ＋ y/4 ＝ 90 ÷ 20 ＝ 4.5；代入 x ＝ 3，得 y/4 ＝ 1.5，解得 y ＝ 6，分子式為 C₃H₆。"
                ],
                conceptBasis: "亞佛加厥定律、氣體反應體積定律與有機物燃燒計量。",
                optionAnalysis: {
                  A: "錯誤原因：20 mL C₂H₆ 燃燒僅生成 40 mL CO₂，與測得 60 mL CO₂ 不符。",
                  B: "錯誤原因：20 mL C₃H₄ 需消耗 (3 ＋ 4/4) × 20 ＝ 80 mL O₂，剩餘 O₂ 應為 40 mL（非 30 mL）。",
                  C: "正確原因：20 mL C₃H₆ 消耗 90 mL O₂ 並生成 60 mL CO₂，剩餘 30 mL O₂，冷卻後總氣體 60 ＋ 30 ＝ 90 mL，完全吻合。",
                  D: "錯誤原因：20 mL C₃H₈ 需消耗 (3 ＋ 8/4) × 20 ＝ 100 mL O₂，剩餘 O₂ 應為 20 mL（非 30 mL）。"
                }
              }
            },
            {
              id: "g1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 連續反應產率",
              stem: "[超綱延伸] 工業由黃鐵礦（FeS₂）製硫酸的連續反應可簡化為三步：(1) 4FeS₂ ＋ 11O₂ → 2Fe₂O₃ ＋ 8SO₂（產率 80%）；(2) 2SO₂ ＋ O₂ → 2SO₃（產率 75%）；(3) SO₃ ＋ H₂O → H₂SO₄（產率 100%）。今取純 FeS₂ 120 g（原子量：H＝1、O＝16、S＝32、Fe＝56），依上述產率最多可製得多少克 H₂SO₄？",
              options: [
                { label: "A", text: "58.8 g" },
                { label: "B", text: "117.6 g" },
                { label: "C", text: "147.0 g" },
                { label: "D", text: "196.0 g" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算原料莫耳數：M(FeS₂) ＝ 56 ＋ 2×32 ＝ 120 g/mol，故 n(FeS₂) ＝ 120 ÷ 120 ＝ 1.0 mol。",
                  "步驟 2：依硫原子守恆，1 mol FeS₂ 含 2 mol S，理論上可生成 2.0 mol SO₂ → 2.0 mol SO₃ → 2.0 mol H₂SO₄。",
                  "步驟 3：計入各步驟產率：實際生成 n(H₂SO₄) ＝ 2.0 × 80% × 75% × 100% ＝ 2.0 × 0.60 ＝ 1.20 mol。",
                  "步驟 4：M(H₂SO₄) ＝ 2×1 ＋ 32 ＋ 4×16 ＝ 98 g/mol，故實際質量 ＝ 1.20 × 98 ＝ 117.6 g。"
                ],
                conceptBasis: "連續反應元素守恆法與多步驟百分產率連乘計算。",
                optionAnalysis: {
                  A: "錯誤原因：漏計 1 mol FeS₂ 含有 2 mol 硫原子，誤以 1:1 計算導致結果減半（0.60 × 98 ＝ 58.8 g）。",
                  B: "正確原因：2.0 mol 理論產量乘以總產率 0.80 × 0.75 ＝ 0.60 得 1.20 mol，乘以分子量 98 得 117.6 g。",
                  C: "錯誤原因：僅計入 75% 產率而遺漏第一步 80% 產率（2.0 × 0.75 × 98 ＝ 147.0 g）。",
                  D: "錯誤原因：完全未計入產率損耗，算出的為 100% 理論產量（2.0 × 98 ＝ 196.0 g）。"
                }
              }
            },
            {
              id: "g1-1-u1-q9",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 質譜與同位素",
              stem: "[超綱延伸] 某雙原子氣體元素 X₂ 在自然界只有兩種同位素 ³⁵X（質量 35.0 amu）與 ³⁷X（質量 37.0 amu），其自然存量比為 3 : 1。若將 X₂ 氣體送入質譜儀分析分子離子峰（X₂⁺），其出現的質量數波峰與對應強度比（由小到大）應為何？",
              options: [
                { label: "A", text: "兩個波峰（70、74），強度比 3 : 1" },
                { label: "B", text: "三個波峰（70、72、74），強度比 9 : 3 : 1" },
                { label: "C", text: "三個波峰（70、72、74），強度比 9 : 6 : 1" },
                { label: "D", text: "三個波峰（70、72、74），強度比 1 : 2 : 1" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：單一原子取到 ³⁵X 的機率 p ＝ 3/4，取到 ³⁷X 的機率 q ＝ 1/4。",
                  "步驟 2：雙原子分子 X₂ 的三種質量數組合與機率分別為：",
                  "步驟 3：m/z ＝ 70（³⁵X–³⁵X）：(3/4) × (3/4) ＝ 9/16；m/z ＝ 72（³⁵X–³⁷X 與 ³⁷X–³⁵X）：2 × (3/4) × (1/4) ＝ 6/16；m/z ＝ 74（³⁷X–³⁷X）：(1/4) × (1/4) ＝ 1/16。",
                  "步驟 4：通分得三波峰強度比為 9 : 6 : 1（此即自然界氯氣 Cl₂ 的真實質譜特徵）。"
                ],
                conceptBasis: "同位素自然存量與二項分布 (p ＋ q)² ＝ p² ＋ 2pq ＋ q² 在質譜分析的應用。",
                optionAnalysis: {
                  A: "錯誤原因：忽略了不同同位素互相結合形成 ³⁵X–³⁷X（質量數 72）的異核雙原子分子。",
                  B: "錯誤原因：計算質量數 72 時漏乘排列數 2（³⁵X–³⁷X 與 ³⁷X–³⁵X 為兩種等機率組合），故誤得 3 而非 6。",
                  C: "正確原因：依二項展開 (3/4 ＋ 1/4)² ＝ 9/16 ＋ 6/16 ＋ 1/16，得質量數 70、72、74 強度比為 9 : 6 : 1。",
                  D: "錯誤原因：1 : 2 : 1 僅適用於兩同位素存量比為 1 : 1 的元素（如 ⁷⁹Br 與 ⁸¹Br）。"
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
          bookLabel: "必修化學",
          code: "一上 Ch2",
          title: "原子構造與週期表",
          subtitle: "原子模型演進、次原子粒子與同位素、電子組態與週期表規律",
          examTags: ["學測必考", "108課綱核心", "科學史", "週期性"],
          summary:
            "追溯原子模型由實心球演進至核式與能階模型的實驗證據，精準掌握質子、中子、電子與同位素計算，並透過殼層電子排列解析週期表結構與元素性質週期性。",
          lessons: {
            basic: {
              focus: "熟記原子發現史關鍵實驗、次原子粒子符號計算與前 20 號元素殼層排列",
              keyPoints: [
                {
                  heading: "原子模型演進與五大關鍵科學家",
                  content:
                    "道耳頓提出不可分割原子說；湯姆森以陰極射線發現電子並測得荷質比（西瓜模型）；密立坎以油滴實驗測得基本電荷；拉塞福以 α 粒子金箔散射發現原子核與質子；查兌克以 α 粒子撞擊鈹靶發現中子；波耳由氫原子光譜提出量子化能階。",
                  formula: "道耳頓 → 湯姆森(e⁻) → 拉塞福(核/p⁺) → 波耳(能階) → 查兌克(n⁰)",
                  svgCaption: "五大原子模型演進史：由實心球至核式、量化能階與電子雲",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="原子模型演進示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u2-f1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#64748b"/></marker><radialGradient id="g1u2-f1-cloud" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="#3b82f6" stop-opacity="0.85"/><stop offset="55%" stop-color="#60a5fa" stop-opacity="0.35"/><stop offset="100%" stop-color="#93c5fd" stop-opacity="0.05"/></radialGradient></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="56" cy="108" r="24" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/><g><circle cx="148" cy="108" r="24" fill="#fecdd3" stroke="#e11d48" stroke-width="1.5"/><circle cx="138" cy="100" r="3" fill="#2563eb"/><circle cx="157" cy="99" r="3" fill="#2563eb"/><circle cx="148" cy="110" r="3" fill="#2563eb"/><circle cx="139" cy="118" r="3" fill="#2563eb"/><circle cx="158" cy="117" r="3" fill="#2563eb"/></g><g><ellipse cx="240" cy="108" rx="26" ry="10" fill="none" stroke="#64748b" stroke-width="1.2" transform="rotate(35 240 108)"/><ellipse cx="240" cy="108" rx="26" ry="10" fill="none" stroke="#64748b" stroke-width="1.2" transform="rotate(-35 240 108)"/><circle cx="240" cy="108" r="5" fill="#e11d48"/><circle cx="258" cy="94" r="2.8" fill="#2563eb"/><circle cx="222" cy="122" r="2.8" fill="#2563eb"/></g><g><circle cx="332" cy="108" r="24" fill="none" stroke="#0d9488" stroke-width="1.3"/><circle cx="332" cy="108" r="14" fill="none" stroke="#0d9488" stroke-width="1.3"/><circle cx="332" cy="108" r="4.5" fill="#e11d48"/><circle cx="346" cy="108" r="2.8" fill="#2563eb"/><circle cx="332" cy="84" r="2.8" fill="#2563eb"/><circle cx="308" cy="108" r="2.8" fill="#2563eb"/></g><g><circle cx="424" cy="108" r="26" fill="url(#g1u2-f1-cloud)"/><circle cx="424" cy="108" r="4" fill="#e11d48"/></g><line x1="84" y1="108" x2="118" y2="108" stroke="#64748b" stroke-width="1.6" marker-end="url(#g1u2-f1-arr)"/><line x1="176" y1="108" x2="208" y2="108" stroke="#64748b" stroke-width="1.6" marker-end="url(#g1u2-f1-arr)"/><line x1="270" y1="108" x2="302" y2="108" stroke="#64748b" stroke-width="1.6" marker-end="url(#g1u2-f1-arr)"/><line x1="360" y1="108" x2="392" y2="108" stroke="#64748b" stroke-width="1.6" marker-end="url(#g1u2-f1-arr)"/><g class="svg-anno" text-anchor="middle" font-size="11"><text x="56" y="64" font-weight="700" fill="#1e293b">1803 道耳頓</text><text x="148" y="64" font-weight="700" fill="#be123c">1897 湯姆森</text><text x="240" y="64" font-weight="700" fill="#b45309">1911 拉塞福</text><text x="332" y="64" font-weight="700" fill="#0f766e">1913 波耳</text><text x="424" y="64" font-weight="700" fill="#1d4ed8">1926 現代</text><text x="56" y="156" fill="#475569">不可分割</text><text x="56" y="174" fill="#475569">實心球</text><text x="148" y="156" fill="#475569">發現電子</text><text x="148" y="174" fill="#475569">西瓜模型</text><text x="240" y="156" fill="#475569">金箔散射</text><text x="240" y="174" fill="#475569">發現原子核</text><text x="332" y="156" fill="#475569">氫光譜</text><text x="332" y="174" fill="#475569">量化能階</text><text x="424" y="156" fill="#475569">量子力學</text><text x="424" y="174" fill="#475569">軌域電子雲</text><text x="240" y="210" font-weight="600" fill="#334155">補充：密立坎(1909)測電子電量 e ｜ 查兌克(1932)撞擊鈹靶發現中子 n⁰</text></g></svg>`
                },
                {
                  heading: "原子符號與次原子粒子計數",
                  content:
                    "核種符號 ᴬ_Z X^q 中，左下角 Z 為原子序（質子數），決定元素種類；左上角 A 為質量數（質子數 ＋ 中子數）；中性原子電子數等於 Z，陽離子失電子（Z － q），陰離子得電子（Z ＋ |q|）。",
                  formula: "Z ＝ p⁺ ｜ A ＝ p⁺ ＋ n⁰ ｜ e⁻ ＝ Z － (離子電荷)",
                  svgCaption: "核種符號解讀範例（²³₁₁Na⁺）：一次掌握質子、中子與電子計數",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="核種符號與次原子粒子計數圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="42" width="194" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/><text x="126" y="138" text-anchor="middle" font-size="44" font-weight="800" fill="#0f172a">Na</text><text x="86" y="96" text-anchor="end" font-size="22" font-weight="700" fill="#e11d48">23</text><text x="86" y="156" text-anchor="end" font-size="22" font-weight="700" fill="#2563eb">11</text><text x="164" y="96" text-anchor="start" font-size="22" font-weight="700" fill="#d97706">+</text><rect x="244" y="42" width="212" height="156" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/><circle cx="272" cy="80" r="10" fill="#2563eb"/><text x="272" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">p⁺</text><circle cx="272" cy="122" r="10" fill="#64748b"/><text x="272" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">n⁰</text><circle cx="272" cy="164" r="10" fill="#d97706"/><text x="272" y="168" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">e⁻</text><g class="svg-anno"><text x="64" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">質量數 A</text><text x="64" y="184" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1d4ed8">原子序 Z</text><text x="176" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">離子電荷 q</text><text x="292" y="78" font-size="12" font-weight="700" fill="#1d4ed8">質子數 ＝ Z ＝ 11</text><text x="292" y="95" font-size="11" fill="#475569">決定元素種類（必不變）</text><text x="292" y="120" font-size="12" font-weight="700" fill="#334155">中子數 ＝ A − Z ＝ 12</text><text x="292" y="137" font-size="11" fill="#475569">決定同位素與質量數</text><text x="292" y="162" font-size="12" font-weight="700" fill="#b45309">電子數 ＝ Z − q ＝ 10</text><text x="292" y="179" font-size="11" fill="#475569">陽離子失 e⁻；陰離子得 e⁻</text><text x="240" y="218" text-anchor="middle" font-size="11" fill="#475569">口訣：質子定身分、中子定同位素、價電子定化性</text></g></svg>`
                },
                {
                  heading: "同位素與平均原子量",
                  content:
                    "同位素具有相同質子數（同原子序）但不同中子數（不同質量數），因核外電子排列相同，故「化學性質幾乎相同」，但質量、密度與擴散速率等「物理性質略有差異」。元素週期表上的原子量為各同位素依自然存量的加權平均值。",
                  formula: "平均原子量 ＝ Σ(同位素原子量 × 自然存量百分率)",
                  svgCaption: "氫的三種同位素（氕、氘、氚）：同質子同化性、異中子異質量",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氫同位素結構對比示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g><circle cx="90" cy="102" r="34" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2"/><circle cx="90" cy="102" r="9" fill="#e11d48"/><circle cx="124" cy="102" r="4.5" fill="#2563eb"/></g><g><circle cx="240" cy="102" r="34" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2"/><circle cx="234" cy="102" r="9" fill="#e11d48"/><circle cx="247" cy="102" r="9" fill="#64748b"/><circle cx="274" cy="102" r="4.5" fill="#2563eb"/></g><g><circle cx="390" cy="102" r="34" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 2"/><circle cx="390" cy="95" r="9" fill="#e11d48"/><circle cx="382" cy="108" r="9" fill="#64748b"/><circle cx="398" cy="108" r="9" fill="#64748b"/><circle cx="424" cy="102" r="4.5" fill="#2563eb"/></g><g class="svg-anno" text-anchor="middle"><text x="90" y="38" font-size="13" font-weight="700" fill="#0f172a">¹₁H（氕）</text><text x="240" y="38" font-size="13" font-weight="700" fill="#0f172a">²₁H（氘 D）</text><text x="390" y="38" font-size="13" font-weight="700" fill="#0f172a">³₁H（氚 T）</text><text x="90" y="56" font-size="11" fill="#475569">1p⁺, 0n⁰, 1e⁻</text><text x="240" y="56" font-size="11" fill="#475569">1p⁺, 1n⁰, 1e⁻</text><text x="390" y="56" font-size="11" fill="#475569">1p⁺, 2n⁰, 1e⁻</text><rect x="26" y="152" width="428" height="66" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="174" font-size="12" font-weight="700" fill="#1d4ed8">紅球＝質子(相同) ｜ 灰球＝中子(不同) ｜ 藍點＝核外電子(相同)</text><text x="240" y="194" font-size="11.5" fill="#334155">化性幾乎相同，物理性質（質量、沸點、擴散速率）略有差異</text><text x="240" y="212" font-size="11" fill="#64748b">例：自然氯平均原子量 ＝ 35×75% ＋ 37×25% ＝ 35.5</text></g></svg>`
                },
                {
                  heading: "殼層電子排列與價電子",
                  content:
                    "電子由內而外填入 K(n=1)、L(n=2)、M(n=3)、N(n=4) 殼層，各層理論最大容量為 2n²，但最外層電子數最多不超過 8（1～20 號元素中，M 層填滿 8 個後第 19、20 個電子先填至 N 層）。最外層電子稱為「價電子」，決定元素主要化學性質。",
                  formula: "K(19)：2, 8, 8, 1 ｜ Ca(20)：2, 8, 8, 2",
                  svgCaption: "波耳殼層模型對比：Na（2,8,1）與 Ca（2,8,8,2）之價電子分布",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="波耳殼層電子組態圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g><circle cx="128" cy="112" r="60" fill="none" stroke="#94a3b8" stroke-width="1.4"/><circle cx="128" cy="112" r="42" fill="none" stroke="#94a3b8" stroke-width="1.4"/><circle cx="128" cy="112" r="24" fill="none" stroke="#94a3b8" stroke-width="1.4"/><circle cx="128" cy="112" r="13" fill="#fee2e2" stroke="#e11d48" stroke-width="1.5"/><text x="128" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">+11</text><circle cx="128" cy="88" r="3.5" fill="#2563eb"/><circle cx="128" cy="136" r="3.5" fill="#2563eb"/><circle cx="128" cy="70" r="3.5" fill="#2563eb"/><circle cx="128" cy="154" r="3.5" fill="#2563eb"/><circle cx="86" cy="112" r="3.5" fill="#2563eb"/><circle cx="170" cy="112" r="3.5" fill="#2563eb"/><circle cx="98" cy="82" r="3.5" fill="#2563eb"/><circle cx="158" cy="82" r="3.5" fill="#2563eb"/><circle cx="98" cy="142" r="3.5" fill="#2563eb"/><circle cx="158" cy="142" r="3.5" fill="#2563eb"/><circle cx="128" cy="52" r="5" fill="#ea580c"/></g><g><circle cx="348" cy="112" r="68" fill="none" stroke="#94a3b8" stroke-width="1.4"/><circle cx="348" cy="112" r="52" fill="none" stroke="#94a3b8" stroke-width="1.4"/><circle cx="348" cy="112" r="36" fill="none" stroke="#94a3b8" stroke-width="1.4"/><circle cx="348" cy="112" r="21" fill="none" stroke="#94a3b8" stroke-width="1.4"/><circle cx="348" cy="112" r="13" fill="#fee2e2" stroke="#e11d48" stroke-width="1.5"/><text x="348" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">+20</text><circle cx="348" cy="91" r="3.2" fill="#2563eb"/><circle cx="348" cy="133" r="3.2" fill="#2563eb"/><circle cx="348" cy="76" r="3.2" fill="#2563eb"/><circle cx="348" cy="148" r="3.2" fill="#2563eb"/><circle cx="312" cy="112" r="3.2" fill="#2563eb"/><circle cx="384" cy="112" r="3.2" fill="#2563eb"/><circle cx="323" cy="87" r="3.2" fill="#2563eb"/><circle cx="373" cy="87" r="3.2" fill="#2563eb"/><circle cx="323" cy="137" r="3.2" fill="#2563eb"/><circle cx="373" cy="137" r="3.2" fill="#2563eb"/><circle cx="348" cy="60" r="3.2" fill="#0d9488"/><circle cx="348" cy="164" r="3.2" fill="#0d9488"/><circle cx="296" cy="112" r="3.2" fill="#0d9488"/><circle cx="400" cy="112" r="3.2" fill="#0d9488"/><circle cx="311" cy="75" r="3.2" fill="#0d9488"/><circle cx="385" cy="75" r="3.2" fill="#0d9488"/><circle cx="311" cy="149" r="3.2" fill="#0d9488"/><circle cx="385" cy="149" r="3.2" fill="#0d9488"/><circle cx="348" cy="44" r="5" fill="#ea580c"/><circle cx="348" cy="180" r="5" fill="#ea580c"/></g><g class="svg-anno" text-anchor="middle"><text x="128" y="30" font-size="12.5" font-weight="700" fill="#1e293b">Na (Z=11)：K2, L8, M1</text><text x="348" y="30" font-size="12.5" font-weight="700" fill="#1e293b">Ca (Z=20)：K2, L8, M8, N2</text><text x="128" y="198" font-size="11.5" font-weight="700" fill="#c2410c">橘點＝最外層價電子（1 個）</text><text x="348" y="198" font-size="11.5" font-weight="700" fill="#c2410c">M 層滿 8 後先填 N 層（2 個價電子）</text><text x="240" y="220" font-size="11" fill="#475569">各殼層由內而外為 K(n=1)、L(n=2)、M(n=3)、N(n=4)，理論上限 2n²</text></g></svg>`
                }
              ],
              quickCheck:
                "粒子速記：質子定身分、中子定同位素、價電子定化性；陽離子減電子、陰離子加電子，千萬別算反！"
            },
            standard: {
              focus: "理解金箔散射推論、等電子體半徑比較與週期表性質規律",
              keyPoints: [
                {
                  heading: "拉塞福金箔散射實驗的定量推論",
                  content:
                    "絕大部分帶正電的 α 粒子直線穿過，證明原子內部絕大多數為空曠空間（原子直徑約 10⁻¹⁰ m，原子核僅約 10⁻¹⁵ m）；極少數發生大角度偏折甚至反彈，證明原子絕大部分質量與全部正電荷高度集中於極小的原子核內。",
                  formula: "原子半徑 ≈ 10⁵ × 原子核半徑",
                  svgCaption: "拉塞福 α 粒子金箔散射：多數直穿、少數偏折、極少數反彈",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉塞福金箔散射實驗示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u2-f5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g1u2-f5-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="76" width="52" height="82" rx="6" fill="#475569"/><text x="46" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">α 射源</text><text x="46" y="132" text-anchor="middle" font-size="11" fill="#cbd5e1">(He²⁺)</text><circle cx="204" cy="64" r="26" fill="#fef9c3" fill-opacity="0.55" stroke="#eab308" stroke-dasharray="3 2"/><circle cx="204" cy="64" r="5.5" fill="#e11d48"/><circle cx="204" cy="118" r="26" fill="#fef9c3" fill-opacity="0.55" stroke="#eab308" stroke-dasharray="3 2"/><circle cx="204" cy="118" r="5.5" fill="#e11d48"/><circle cx="204" cy="172" r="26" fill="#fef9c3" fill-opacity="0.55" stroke="#eab308" stroke-dasharray="3 2"/><circle cx="204" cy="172" r="5.5" fill="#e11d48"/><line x1="74" y1="90" x2="292" y2="90" stroke="#2563eb" stroke-width="1.8" marker-end="url(#g1u2-f5-arr)"/><line x1="74" y1="146" x2="292" y2="146" stroke="#2563eb" stroke-width="1.8" marker-end="url(#g1u2-f5-arr)"/><path d="M74,107 L190,107 Q204,107 224,78 L274,40" fill="none" stroke="#d97706" stroke-width="1.8" marker-end="url(#g1u2-f5-arr2)"/><path d="M74,118 L188,118 C196,118 194,128 164,132 L92,132" fill="none" stroke="#e11d48" stroke-width="2" marker-end="url(#g1u2-f5-arr2)"/><rect x="304" y="42" width="156" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno"><text x="204" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#a16207">金箔原子（紅點＝極小正電核）</text><text x="382" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">實驗證據與推論</text><text x="314" y="92" font-size="11" font-weight="700" fill="#1d4ed8">● 絕大多數直穿</text><text x="322" y="109" font-size="11" fill="#475569">原子內部幾乎空曠</text><text x="314" y="134" font-size="11" font-weight="700" fill="#b45309">● 少數大角度偏折</text><text x="322" y="151" font-size="11" fill="#475569">正電荷同性相斥</text><text x="314" y="176" font-size="11" font-weight="700" fill="#be123c">● 極少數反彈</text><text x="322" y="192" font-size="11" fill="#475569">質量集中極小核</text><text x="240" y="220" text-anchor="middle" font-size="11" fill="#475569">原子直徑 ≈ 10⁻¹⁰ m ｜ 原子核直徑 ≈ 10⁻¹⁵ m（相差 10⁵ 倍）</text></g></svg>`
                },
                {
                  heading: "週期表的編排原則與分區",
                  content:
                    "莫斯利透過 X 射線光譜確認應依「原子序」排列週期表。橫列為「週期」（1～7 週期，等於電子殼層數）；縱行為「族」（1～18 族，主族元素同族價電子數相同，化性相似）。常見特殊族名：1 族鹼金屬（不含 H）、2 族鹼土金屬、17 族鹵素、18 族惰性氣體。",
                  formula: "主族：週期數 ＝ 殼層數 ｜ 價電子數 ＝ 族數個位數（He 為 2）",
                  svgCaption: "週期表核心分區架構：橫列週期看殼層數、縱行主族看價電子數",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="週期表分區與結構示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u2-f6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="78" y="54" width="22" height="20" fill="#cbd5e1" stroke="#64748b"/><rect x="78" y="74" width="22" height="106" fill="#fecaca" stroke="#ef4444"/><rect x="100" y="74" width="22" height="106" fill="#fed7aa" stroke="#f97316"/><rect x="122" y="106" width="180" height="74" fill="#dbeafe" stroke="#3b82f6"/><rect x="302" y="74" width="90" height="106" fill="#dcfce7" stroke="#22c55e"/><rect x="392" y="74" width="24" height="106" fill="#f3e8ff" stroke="#a855f7"/><rect x="416" y="54" width="24" height="126" fill="#e0e7ff" stroke="#4f46e5"/><polyline points="302,74 322,74 322,96 342,96 342,118 362,118 362,140 382,140 382,180" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="62" y1="60" x2="62" y2="176" stroke="#334155" stroke-width="1.8" marker-end="url(#g1u2-f6-arr)"/><line x1="84" y1="40" x2="432" y2="40" stroke="#334155" stroke-width="1.8" marker-end="url(#g1u2-f6-arr)"/><text x="89" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">H</text><text x="428" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">He</text><g class="svg-anno" font-size="11" text-anchor="middle"><text x="258" y="30" font-weight="700" fill="#0f172a">縱行＝族（1～18 族，依原子序遞增）</text><text x="38" y="114" font-weight="700" fill="#0f172a">週期</text><text x="38" y="132" fill="#475569">1～7</text><text x="38" y="148" fill="#475569">(殼層)</text><text x="212" y="146" font-weight="700" fill="#1d4ed8">過渡金屬 (3～12 族)</text><text x="352" y="100" font-weight="700" fill="#15803d">非金屬</text><text x="328" y="160" font-weight="700" fill="#334155">類金屬線</text><text x="89" y="200" font-weight="700" fill="#dc2626">1A 鹼</text><text x="136" y="200" font-weight="700" fill="#ea580c">2A 鹼土</text><text x="386" y="200" font-weight="700" fill="#9333ea">17 鹵素</text><text x="418" y="218" font-weight="700" fill="#4338ca">18 惰性氣體</text><text x="220" y="220" fill="#475569">主族：價電子數＝族數個位數（He 為 2）</text></g></svg>`
                },
                {
                  heading: "原子半徑與等電子體離子半徑規律",
                  content:
                    "同族由上而下，殼層數增加，原子半徑遞增；同週期由左而右（不含惰性氣體），殼層數相同但核電荷增加、吸引力增強，原子半徑遞減。對於核外電子數相同的「等電子體」（如 O²⁻、F⁻、Na⁺、Mg²⁺ 皆 10 電子），質子數越多，半徑越小。",
                  formula: "等電子體（10 e⁻）半徑：N³⁻ ＞ O²⁻ ＞ F⁻ ＞ Na⁺ ＞ Mg²⁺ ＞ Al³⁺",
                  svgCaption: "週期表原子半徑趨勢（左下最大）與 10e⁻ 等電子體離子半徑比較",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="原子半徑趨勢與等電子體離子半徑比較圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u2-f7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="38" width="198" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="234" y="38" width="226" height="176" rx="8" fill="#ffffff" stroke="#cbd5e1"/><line x1="186" y1="68" x2="66" y2="68" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u2-f7-arr)"/><line x1="56" y1="80" x2="56" y2="176" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u2-f7-arr)"/><circle cx="180" cy="96" r="8" fill="#93c5fd"/><circle cx="136" cy="96" r="12" fill="#60a5fa"/><circle cx="92" cy="96" r="16" fill="#3b82f6"/><circle cx="92" cy="146" r="22" fill="#1d4ed8"/><circle cx="136" cy="146" r="16" fill="#3b82f6"/><circle cx="180" cy="146" r="11" fill="#60a5fa"/><circle cx="274" cy="122" r="24" fill="#fca5a5" stroke="#dc2626" stroke-width="1.6"/><circle cx="332" cy="122" r="19" fill="#fdba74" stroke="#ea580c" stroke-width="1.6"/><circle cx="382" cy="122" r="14" fill="#93c5fd" stroke="#2563eb" stroke-width="1.6"/><circle cx="426" cy="122" r="10" fill="#6ee7b7" stroke="#059669" stroke-width="1.6"/><text x="274" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">O²⁻</text><text x="332" y="126" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">F⁻</text><text x="382" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Na⁺</text><text x="426" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#065f46">Mg²⁺</text><g class="svg-anno" text-anchor="middle" font-size="11"><text x="119" y="56" font-size="12" font-weight="700" fill="#0f172a">原子半徑趨勢</text><text x="128" y="196" font-weight="700" fill="#1d4ed8">同週期右小、同族下大</text><text x="347" y="58" font-size="12" font-weight="700" fill="#0f172a">等電子體（皆 10 e⁻）半徑</text><text x="274" y="164" fill="#b91c1c">8p⁺</text><text x="332" y="164" fill="#c2410c">9p⁺</text><text x="382" y="164" fill="#1d4ed8">11p⁺</text><text x="426" y="164" fill="#047857">12p⁺</text><text x="347" y="190" font-weight="700" fill="#334155">電子數相同：質子越多 → 半徑越小</text><text x="347" y="206" fill="#64748b">O²⁻ ＞ F⁻ ＞ Na⁺ ＞ Mg²⁺</text></g></svg>`
                },
                {
                  heading: "金屬性、非金屬性與活性趨勢",
                  content:
                    "週期表左下角元素最易失電子、金屬性最強（如 Cs、Fr）；右上角非惰性氣體最易得電子、非金屬性最強（如 F）。類金屬（如 B、Si、Ge、As 等）位於階梯狀分界線附近，常具半導體特性。",
                  formula: "金屬性：左下強（↓、← 增）｜ 非金屬性：右上強（↑、→ 增）",
                  svgCaption: "週期表對角線活性趨勢：左下金屬性最強、右上非金屬性最強",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="週期表金屬性與非金屬性趨勢箭頭圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u2-f8-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker><marker id="g1u2-f8-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><linearGradient id="g1u2-f8-bg" x1="0%" y1="100%" x2="100%" y2="0%"><stop offset="0%" stop-color="#ffedd5"/><stop offset="55%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#dbeafe"/></linearGradient></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="46" y="42" width="388" height="148" rx="10" fill="url(#g1u2-f8-bg)" stroke="#94a3b8" stroke-width="1.6"/><polyline points="300,42 300,72 326,72 326,102 352,102 352,132 378,132 378,190" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="5 3"/><line x1="258" y1="106" x2="118" y2="162" stroke="#ea580c" stroke-width="3" marker-end="url(#g1u2-f8-arr1)"/><line x1="216" y1="126" x2="366" y2="66" stroke="#2563eb" stroke-width="3" marker-end="url(#g1u2-f8-arr2)"/><circle cx="84" cy="166" r="18" fill="#ea580c"/><text x="84" y="170" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">Cs</text><circle cx="394" cy="66" r="18" fill="#2563eb"/><text x="394" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">F</text><g class="svg-anno" font-size="11.5"><text x="148" y="88" font-weight="700" fill="#c2410c">金屬性增強（↓、←）</text><text x="148" y="106" font-size="11" fill="#7c2d12">易失去價電子 → 還原力強</text><text x="278" y="146" font-weight="700" fill="#1d4ed8">非金屬性增強（↑、→）</text><text x="278" y="164" font-size="11" fill="#1e3a8a">易獲得電子 → 氧化力強</text><text x="352" y="114" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">類金屬</text><text x="240" y="216" text-anchor="middle" font-size="11" fill="#475569">註：非金屬活性比較不含第 18 族惰性氣體；類金屬具半導體性質</text></g></svg>`
                }
              ],
              examTrend:
                "學測常以「未知代號元素 X、Y、Z 條件推理」考查週期表位置、半徑排序與化合物化學式，亦常結合科學史原始實驗圖表測驗證據與結論的對應邏輯。"
            },
            advanced: {
              focus: "由殼層銜接至 s/p/d/f 軌域電子組態、有效核電荷與游離能異常解析",
              keyPoints: [
                {
                  heading: "原子序推理與多維度性質交叉驗證",
                  content:
                    "面對前 20 號元素推理題，應先用「同族差 8（第 1→2 週期差 2 或 8；第 2→3 週期差 8；第 3→4 週期主族差 8 或 18）」鎖定原子序，再交叉核對氫化物沸點（留意 H₂O、NH₃、HF 氫鍵異常）與氧化物酸鹼性。",
                  formula: "第 2 週期非金屬氫化物沸點異常：H₂O ＞ HF ＞ NH₃ ≫ CH₄",
                  isExtended: false
                },
                {
                  heading: "軌域組態三大規則與過渡金屬特例",
                  content:
                    "電子填入軌域須遵守：(1) 遞建原理（由低能階 1s→2s→2p→3s→3p→4s→3d 填入）；(2) 包立不相容原理（每軌域最多 2 個自旋相反電子）；(3) 洪德定則（等能量軌域先各填 1 個自旋同向電子）。Cr(24) 與 Cu(29) 因 3d 半滿／全滿較穩定而出現特例。",
                  formula: "Cr(24)：[Ar]3d⁵4s¹ ｜ Cu(29)：[Ar]3d¹⁰4s¹",
                  isExtended: true,
                  svgCaption: "s 球形與 p 啞鈴形軌域空間幾何，及洪德定則自旋填入示範",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="s與p軌域形狀及洪德定則填入示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><radialGradient id="g1u2-f9-s" cx="35%" cy="35%" r="65%"><stop offset="0%" stop-color="#93c5fd"/><stop offset="100%" stop-color="#2563eb"/></radialGradient></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g><line x1="78" y1="42" x2="78" y2="122" stroke="#94a3b8" stroke-width="1.2"/><line x1="38" y1="82" x2="118" y2="82" stroke="#94a3b8" stroke-width="1.2"/><circle cx="78" cy="82" r="24" fill="url(#g1u2-f9-s)" opacity="0.88"/></g><g><line x1="196" y1="42" x2="196" y2="122" stroke="#94a3b8" stroke-width="1.2"/><line x1="146" y1="82" x2="246" y2="82" stroke="#94a3b8" stroke-width="1.2"/><ellipse cx="174" cy="82" rx="22" ry="12" fill="#0d9488" opacity="0.85"/><ellipse cx="218" cy="82" rx="22" ry="12" fill="#5eead4" stroke="#0d9488" stroke-width="1.4"/></g><g><line x1="306" y1="36" x2="306" y2="128" stroke="#94a3b8" stroke-width="1.2"/><line x1="266" y1="82" x2="346" y2="82" stroke="#94a3b8" stroke-width="1.2"/><ellipse cx="306" cy="60" rx="12" ry="22" fill="#d97706" opacity="0.85"/><ellipse cx="306" cy="104" rx="12" ry="22" fill="#fde68a" stroke="#d97706" stroke-width="1.4"/></g><g><line x1="414" y1="42" x2="414" y2="122" stroke="#94a3b8" stroke-width="1.2"/><line x1="374" y1="82" x2="454" y2="82" stroke="#94a3b8" stroke-width="1.2"/><ellipse cx="401" cy="95" rx="19" ry="11" fill="#7c3aed" opacity="0.85" transform="rotate(-45 401 95)"/><ellipse cx="427" cy="69" rx="19" ry="11" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.4" transform="rotate(-45 427 69)"/></g><rect x="28" y="152" width="424" height="66" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g fill="none" stroke="#334155" stroke-width="1.5"><rect x="116" y="168" width="28" height="24"/><rect x="148" y="168" width="28" height="24"/><rect x="180" y="168" width="28" height="24"/><rect x="302" y="168" width="28" height="24"/><rect x="334" y="168" width="28" height="24"/><rect x="366" y="168" width="28" height="24"/></g><g font-size="13" font-weight="700" text-anchor="middle"><text x="130" y="185" fill="#2563eb">↑</text><text x="162" y="185" fill="#2563eb">↑</text><text x="194" y="185" fill="#2563eb">↑</text><text x="316" y="185" fill="#e11d48">↑↓</text><text x="348" y="185" fill="#2563eb">↑</text><text x="380" y="185" fill="#2563eb">↑</text></g><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="78" y="140" font-weight="700" fill="#1d4ed8">s 軌域（球形）</text><text x="196" y="140" font-weight="700" fill="#0f766e">px 軌域</text><text x="306" y="140" font-weight="700" fill="#b45309">py 軌域</text><text x="414" y="140" font-weight="700" fill="#6d28d9">pz 軌域</text><text x="74" y="184" font-weight="700" fill="#0f172a">N (2p³)：</text><text x="260" y="184" font-weight="700" fill="#0f172a">O (2p⁴)：</text><text x="240" y="210" font-size="11" fill="#475569">洪德定則：等能軌域先各填 1 個同向自旋電子，再成對相反自旋</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "s、p、d、f 副殼層組態與過渡金屬陽離子失電子順序",
                  content:
                    "高一必修僅要求 K、L、M、N 殼層寫法；進階選修則細分 s(2)、p(6)、d(10)、f(14) 軌域。特別注意過渡金屬形成陽離子時，雖先填 4s 再填 3d，但失去電子時必先移去最外層的 4s 電子！例如 Fe([Ar]3d⁶4s²) 形成 Fe²⁺ 為 [Ar]3d⁶，Fe³⁺ 為 [Ar]3d⁵。",
                  formula: "Fe([Ar]3d⁶4s²) － 2e⁻ → Fe²⁺([Ar]3d⁶) － e⁻ → Fe³⁺([Ar]3d⁵)"
                },
                {
                  badge: "[超綱延伸]",
                  title: "第一游離能（IE₁）的鋸齒狀異常：2A ＞ 3A 與 5A ＞ 6A",
                  content:
                    "同週期由左而右有效核電荷 Zeff 增加，第一游離能整體上升，但在第 2 族與第 13 族（如 Be ＞ B、Mg ＞ Al）因 13 族移去能量較高的 p 電子而出現下降；在第 15 族與第 16 族（如 N ＞ O、P ＞ S）因 16 族 p 軌域出現首對成對電子、電子間排斥力增加，亦出現游離能微降。",
                  formula: "第二週期 IE₁：Li ＜ B ＜ Be ＜ C ＜ O ＜ N ＜ F ＜ Ne",
                  svgCaption: "第二週期第一游離能鋸齒折線：清楚標示 Be＞B 與 N＞O 異常波峰",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="第二週期第一游離能趨勢與異常波峰圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="194" x2="452" y2="194" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="36" x2="60" y2="194" stroke="#334155" stroke-width="1.8"/><line x1="60" y1="126" x2="446" y2="126" stroke="#e2e8f0" stroke-dasharray="3 3"/><line x1="60" y1="58" x2="446" y2="58" stroke="#e2e8f0" stroke-dasharray="3 3"/><polyline points="82,158 134,132 186,139 238,119 290,97 342,104 394,78 442,50" fill="none" stroke="#2563eb" stroke-width="2.5"/><circle cx="82" cy="158" r="4.5" fill="#2563eb"/><circle cx="134" cy="132" r="5.5" fill="#ea580c"/><circle cx="186" cy="139" r="4.5" fill="#2563eb"/><circle cx="238" cy="119" r="4.5" fill="#2563eb"/><circle cx="290" cy="97" r="5.5" fill="#e11d48"/><circle cx="342" cy="104" r="4.5" fill="#2563eb"/><circle cx="394" cy="78" r="4.5" fill="#2563eb"/><circle cx="442" cy="50" r="4.5" fill="#2563eb"/><g text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b"><text x="82" y="212">Li</text><text x="134" y="212" fill="#c2410c">Be</text><text x="186" y="212">B</text><text x="238" y="212">C</text><text x="290" y="212" fill="#be123c">N</text><text x="342" y="212">O</text><text x="394" y="212">F</text><text x="442" y="212">Ne</text></g><g class="svg-anno" font-size="11"><text x="52" y="30" text-anchor="middle" font-weight="700" fill="#475569">IE₁</text><text x="52" y="62" text-anchor="end" fill="#64748b">2000</text><text x="52" y="130" text-anchor="end" fill="#64748b">1000</text><rect x="74" y="72" width="128" height="36" rx="6" fill="#fff7ed" stroke="#fb923c"/><text x="138" y="86" text-anchor="middle" font-weight="700" fill="#c2410c">異常峰 Be ＞ B</text><text x="138" y="103" text-anchor="middle" font-size="10.5" fill="#7c2d12">Be 2s² 全滿 vs B 2p¹</text><line x1="134" y1="108" x2="134" y2="125" stroke="#ea580c" stroke-width="1.3"/><rect x="218" y="32" width="142" height="38" rx="6" fill="#fff1f2" stroke="#fb7185"/><text x="289" y="48" text-anchor="middle" font-weight="700" fill="#be123c">異常峰 N ＞ O</text><text x="289" y="65" text-anchor="middle" font-size="10.5" fill="#881337">N 2p³ 半滿 vs O 2p⁴ 斥力</text><line x1="290" y1="70" x2="290" y2="90" stroke="#e11d48" stroke-width="1.3"/><text x="418" y="182" text-anchor="end" fill="#475569">單位：kJ/mol</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "同位素 vs. 同素異形體 vs. 同分異構物",
              compareTable: {
                headers: ["名詞", "對象", "相同處", "相異處", "經典實例"],
                rows: [
                  ["同位素", "原子（核種）", "質子數（原子序）相同", "中子數（質量數）不同", "¹H、²H(D)、³H(T)；¹²C、¹⁴C"],
                  ["同素異形體", "元素單質", "組成元素種類相同", "原子排列方式或分子原子數不同", "O₂ 與 O₃；石墨、金剛石與 C₆₀"],
                  ["同分異構物", "化合物", "分子式（分子量）相同", "分子構造式（鍵結方式）不同", "乙醇(C₂H₅OH) 與二甲醚(CH₃OCH₃)"]
                ]
              },
              trapAlert:
                "三者極易混考！抓關鍵字：「位」＝週期表同位置（同質子不同中子）、「素」＝同元素單質不同形態、「分」＝同分子式化合物不同構造。"
            },
            {
              title: "次原子粒子發現史與實驗對應",
              compareTable: {
                headers: ["科學家", "關鍵實驗", "核心發現", "常見混淆點"],
                rows: [
                  ["湯姆森", "陰極射線管實驗", "發現電子，測得荷質比 e/m", "未單獨測出電子電量與質量"],
                  ["密立坎", "油滴實驗", "測得單一電子電量 e，配合 e/m 推算出電子質量", "常與湯姆森功績互換"],
                  ["拉塞福", "α 粒子金箔散射", "發現原子核（並後發現質子）", "尚未發現中子，未提出量化能階"],
                  ["查兌克", "α 粒子撞擊鈹靶", "發現不帶電的中子", "中子電中性，不因電場偏折，故最晚發現"]
                ]
              },
              trapAlert:
                "湯姆森只測出「荷質比 e/m」，是密立坎油滴實驗測出「電量 e」後，才真正算出電子質量！"
            }
          ],
          questions: [
            {
              id: "g1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "科學史基礎",
              stem: "下列關於原子構造發現史中，科學家與其關鍵實驗發現的配對，何者正確？",
              options: [
                { label: "A", text: "湯姆森：以 α 粒子撞擊金箔發現原子核" },
                { label: "B", text: "拉塞福：透過陰極射線實驗測得電子的荷質比" },
                { label: "C", text: "查兌克：以 α 粒子撞擊鈹（Be）靶發現電中性的中子" },
                { label: "D", text: "密立坎：解釋氫原子線狀光譜並提出電子量子化能階模型" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：回顧原子構造發現脈絡：電子（湯姆森）→ 電子電量（密立坎）→ 原子核（拉塞福）→ 量子化能階（波耳）→ 中子（查兌克）。",
                  "步驟 2：逐一核對選項，僅查兌克以 α 粒子撞擊鈹靶發現中子完全正確。"
                ],
                conceptBasis: "原子模型演進與經典物理化學實驗對應。",
                optionAnalysis: {
                  A: "錯誤原因：α 粒子撞擊金箔發現原子核為拉塞福的實驗，非湯姆森。",
                  B: "錯誤原因：陰極射線實驗發現電子並測得荷質比為湯姆森的貢獻，非拉塞福。",
                  C: "正確原因：1932 年查兌克以 α 粒子撞擊鈹靶，證實釋出的高穿透性電中性粒子即為中子。",
                  D: "錯誤原因：提出氫原子量子化能階模型為波耳；密立坎的貢獻為油滴實驗測得基本電荷。"
                }
              }
            },
            {
              id: "g1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "粒子計數基礎",
              stem: "關於硫離子 ³⁴₁₆S²⁻ 的次原子粒子組成，下列何者正確？",
              options: [
                { label: "A", text: "質子 16 個、中子 18 個、電子 14 個" },
                { label: "B", text: "質子 16 個、中子 18 個、電子 18 個" },
                { label: "C", text: "質子 18 個、中子 16 個、電子 16 個" },
                { label: "D", text: "質子 16 個、中子 34 個、電子 18 個" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：由左下角原子序 Z ＝ 16，得知質子數 p⁺ ＝ 16。",
                  "步驟 2：由左上角質量數 A ＝ 34，得知中子數 n⁰ ＝ A － Z ＝ 34 － 16 ＝ 18。",
                  "步驟 3：右上角電荷為 2⁻（陰離子獲得 2 個電子），故電子數 e⁻ ＝ 16 ＋ 2 ＝ 18。"
                ],
                conceptBasis: "核種符號 ᴬ_Z X^q 與質子、中子、電子數換算關係。",
                optionAnalysis: {
                  A: "錯誤原因：誤將 2⁻ 陰離子減去 2 個電子（16 － 2 ＝ 14），陰離子應是「得到」電子。",
                  B: "正確原因：質子 16、中子 34 － 16 ＝ 18、電子 16 ＋ 2 ＝ 18，三者全數正確。",
                  C: "錯誤原因：顛倒了質子數與中子數，且未計入離子所帶 2⁻ 電荷。",
                  D: "錯誤原因：誤將左上角質量數 34 直接當作中子數，未扣除質子數 16。"
                }
              }
            },
            {
              id: "g1-1-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "電子組態基礎",
              stem: "某中性原子的 K、L、M、N 殼層電子數依序為 2、8、8、2，則該元素位於週期表中的哪一週期與哪一族？",
              options: [
                { label: "A", text: "第 3 週期、第 2 族" },
                { label: "B", text: "第 4 週期、第 2 族" },
                { label: "C", text: "第 4 週期、第 12 族" },
                { label: "D", text: "第 2 週期、第 18 族" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：電子總數 ＝ 2 ＋ 8 ＋ 8 ＋ 2 ＝ 20，該元素為鈣（Ca，Z ＝ 20）。",
                  "步驟 2：電子共分布於 K、L、M、N 共 4 個殼層，故屬於第 4 週期。",
                  "步驟 3：最外層價電子數為 2，且為主族元素，故屬於第 2 族（鹼土金屬）。"
                ],
                conceptBasis: "前 20 號元素殼層電子組態與週期、族數之對應規則。",
                optionAnalysis: {
                  A: "錯誤原因：已填入第 4 層（N 殼層），應為第 4 週期而非第 3 週期（第 3 週期第 2 族為 Mg：2, 8, 2）。",
                  B: "正確原因：4 個電子殼層對應第 4 週期，2 個價電子對應第 2 族（鹼土金屬 Ca）。",
                  C: "錯誤原因：第 12 族（如 Zn，Z ＝ 30）為過渡元素，M 層填滿 18 個電子（2, 8, 18, 2），與題意不符。",
                  D: "錯誤原因：第 2 週期第 18 族為氖（Ne：2, 8），總電子數僅 10 個。"
                }
              }
            },
            {
              id: "g1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測探究實作",
              stem: "拉塞福以高速帶正電的 α 粒子撞擊極薄金箔，觀察到「絕大部分 α 粒子直線穿過，極少數大角度偏折，甚至極微少量幾乎沿原路反彈」。此實驗現象最直接支持下列哪一項推論？",
              options: [
                { label: "A", text: "原子內部絕大部分為空曠空間，正電荷與絕大部分質量集中在極小的原子核內" },
                { label: "B", text: "原子核內同時含有帶正電的質子與不帶電的中子" },
                { label: "C", text: "核外電子只能在特定能量的量子化軌道上繞核運轉" },
                { label: "D", text: "原子的正電荷與質量均勻分布於整個原子球體中" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：絕大部分 α 粒子直線穿過 → 原子內部極為空曠，原子核體積極小。",
                  "步驟 2：極少數大角度偏折或反彈 → 只有當 α 粒子正面極靠近一個質量遠大於它且帶高密度正電的核心時，才會因強烈靜電斥力大幅反彈。",
                  "步驟 3：綜合兩現象直接確立「核式原子模型」。"
                ],
                conceptBasis: "拉塞福 α 粒子金箔散射實驗證據與核式原子模型推論。",
                optionAnalysis: {
                  A: "正確原因：精準對應「多數直穿（空曠）」與「極少數反彈（質量與正電集中於極小核心）」兩大實驗結果。",
                  B: "錯誤原因：金箔散射僅證實帶正電原子核的存在，中子是 20 餘年後才由查兌克發現。",
                  C: "錯誤原因：電子量子化能階是由波耳根據氫原子線狀光譜提出，非金箔散射之推論。",
                  D: "錯誤原因：此為湯姆森的西瓜模型假設，若正電荷均勻分布則不會出現大角度反彈，該模型正被此實驗推翻。"
                }
              }
            },
            {
              id: "g1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考高頻題",
              stem: "已知原子序 O ＝ 8、F ＝ 9、Na ＝ 11、Mg ＝ 12。下列四種離子 O²⁻、F⁻、Na⁺、Mg²⁺ 皆具有 10 個核外電子，請將其離子半徑由大到小正確排列：",
              options: [
                { label: "A", text: "Mg²⁺ ＞ Na⁺ ＞ F⁻ ＞ O²⁻" },
                { label: "B", text: "O²⁻ ＞ F⁻ ＞ Na⁺ ＞ Mg²⁺" },
                { label: "C", text: "Na⁺ ＞ Mg²⁺ ＞ O²⁻ ＞ F⁻" },
                { label: "D", text: "O²⁻ ＝ F⁻ ＝ Na⁺ ＝ Mg²⁺" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：確認四者皆具 10 個電子（殼層組態均為 2, 8），屬於「等電子體」。",
                  "步驟 2：等電子體的電子殼層數相同，比較半徑須看原子核內的質子數（核電荷）：質子數越多，對相同數量電子的吸引力越強，離子半徑越小。",
                  "步驟 3：質子數 O(8) ＜ F(9) ＜ Na(11) ＜ Mg(12)，故半徑順序相反：O²⁻ ＞ F⁻ ＞ Na⁺ ＞ Mg²⁺。"
                ],
                conceptBasis: "等電子體（Isoelectronic species）離子半徑與核電荷反比規律。",
                optionAnalysis: {
                  A: "錯誤原因：將等電子體半徑與原子序誤判為正相關，實際上核電荷越大向內拉得越緊，半徑越小。",
                  B: "正確原因：四者均為 2 層 10 電子，質子數越少束縛越弱、半徑越大，順序為 O²⁻ ＞ F⁻ ＞ Na⁺ ＞ Mg²⁺。",
                  C: "錯誤原因：誤將中性原子的半徑大小（Na、Mg 有 3 層大於 O、F 的 2 層）直接套用到失去第 3 層後的陽離子。",
                  D: "錯誤原因：雖電子數相同，但原子核正電荷不同，造成電子雲收縮程度顯著不同，半徑絕非相等。"
                }
              }
            },
            {
              id: "g1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "同位素計量",
              stem: "硼（B）在自然界有兩種穩定同位素 ¹⁰B（原子量 10.0）與 ¹¹B（原子量 11.0）。若測得自然界硼的平均原子量為 10.8，則 ¹⁰B 與 ¹¹B 的原子個數比例為何？",
              options: [
                { label: "A", text: "1 : 4" },
                { label: "B", text: "4 : 1" },
                { label: "C", text: "1 : 3" },
                { label: "D", text: "2 : 3" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：設 ¹⁰B 的莫耳分率（存量比例）為 x，則 ¹¹B 為 (1 － x)。",
                  "步驟 2：列加權平均式：10.0x ＋ 11.0(1 － x) ＝ 10.8。",
                  "步驟 3：化簡得 11.0 － x ＝ 10.8，解得 x ＝ 0.20，故 1 － x ＝ 0.80。",
                  "步驟 4：¹⁰B : ¹¹B ＝ 0.20 : 0.80 ＝ 1 : 4。"
                ],
                conceptBasis: "平均原子量加權計算與同位素存量反推。",
                optionAnalysis: {
                  A: "正確原因：10.8 較接近 11.0，由加權平均算得 ¹⁰B 佔 20%、¹¹B 佔 80%，比例為 1 : 4。",
                  B: "錯誤原因：比例顛倒；若 ¹⁰B : ¹¹B ＝ 4 : 1，平均原子量應為 10.2 而非 10.8。",
                  C: "錯誤原因：若比例為 1 : 3，平均原子量 ＝ 10×0.25 ＋ 11×0.75 ＝ 10.75，非 10.8。",
                  D: "錯誤原因：若比例為 2 : 3，平均原子量 ＝ 10×0.4 ＋ 11×0.6 ＝ 10.6，非 10.8。"
                }
              }
            },
            {
              id: "g1-1-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測綜合推理",
              stem: "X、Y、Z 為原子序皆小於 20 的三種主族元素，已知：(1) X 與 Y 位於同一週期，且 Y 為該週期最活潑的非金屬元素（常形成 Y⁻ 離子）；(2) X 與 Z 位於同一族，且 Z 的電子殼層數比 X 多 1 層；(3) X 的中性原子具有 6 個價電子。下列敘述何者正確？",
              options: [
                { label: "A", text: "原子半徑大小順序為 Z ＞ X ＞ Y" },
                { label: "B", text: "X 為硫（S），Z 為硒（Se）" },
                { label: "C", text: "Y 為氯（Cl），與 Z 位於同一週期" },
                { label: "D", text: "常壓下氣態氫化物沸點：H₂Z ＞ H₂X" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：由條件 (3) 知 X 屬於第 16 族（氧族）；由條件 (2) 且原子序皆小於 20，推知 X 必為第 2 週期的氧（O，Z＝8），Z 為第 3 週期的硫（S，Z＝16）（若 X 為 S，則 Z 為 Se，Z＝34 超過 20 不合）。",
                  "步驟 2：由條件 (1) 知 Y 與 O 同屬第 2 週期且常形成 Y⁻，故 Y 為氟（F，Z＝9）。",
                  "步驟 3：比較原子半徑：S 有 3 個殼層最大；O 與 F 同為 2 層，同週期由左而右半徑遞減，故 O ＞ F，得 Z(S) ＞ X(O) ＞ Y(F)。"
                ],
                conceptBasis: "前 20 號元素週期表推論與原子半徑、氫化物性質綜合比較。",
                optionAnalysis: {
                  A: "正確原因：Z(S，3 層) ＞ X(O，2 層 Z=8) ＞ Y(F，2 層 Z=9)，完全符合週期性規律。",
                  B: "錯誤原因：硒（Se）的原子序為 34，違反題幹「原子序皆小於 20」的條件。",
                  C: "錯誤原因：Y 與 X（氧）同週期，故 Y 應為第 2 週期的氟（F），而非第 3 週期的氯（Cl）。",
                  D: "錯誤原因：H₂X 為水（H₂O，沸點 100°C），因具分子間氫鍵，沸點遠高於 H₂Z（H₂S，沸點 -60°C）。"
                }
              }
            },
            {
              id: "g1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 軌域電子組態",
              stem: "[超綱延伸] 依據遞建原理、包立不相容原理與洪德定則，下列關於基態原子或離子電子組態的敘述，何者正確？（原子序：N ＝ 7、Cr ＝ 24、Fe ＝ 26、Cu ＝ 29）",
              options: [
                { label: "A", text: "基態 Cr 原子的電子組態為 [Ar]3d⁴4s²" },
                { label: "B", text: "基態 Fe²⁺ 離子的電子組態為 [Ar]3d⁴4s²" },
                { label: "C", text: "基態 N 原子具有 3 個未成對電子，分別占據三個能量相等的 2p 軌域" },
                { label: "D", text: "基態 Cu 原子具有 2 個未成對電子" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：檢驗 N(7)：組態為 1s²2s²2p³，依洪德定則，3 個 2p 電子分別進入 2px、2py、2pz 且自旋同向，具 3 個未成對電子。",
                  "步驟 2：檢驗 Cr(24) 與 Cu(29) 特例：因 3d 半滿（d⁵）與全滿（d¹⁰）具額外穩定性，故 Cr 為 [Ar]3d⁵4s¹，Cu 為 [Ar]3d¹⁰4s¹（僅 1 個未成對電子）。",
                  "步驟 3：檢驗 Fe²⁺：基態 Fe 為 [Ar]3d⁶4s²，形成陽離子時先移去外層 4s 電子，故 Fe²⁺ 為 [Ar]3d⁶。"
                ],
                conceptBasis: "軌域電子組態填寫規則、半滿／全滿特例及過渡金屬陽離子失電子順序。",
                optionAnalysis: {
                  A: "錯誤原因：Cr(24) 為半滿穩定特例，正確組態為 [Ar]3d⁵4s¹。",
                  B: "錯誤原因：過渡金屬失電子先失最外層 4s 軌域電子，故 Fe²⁺ 應為 [Ar]3d⁶，非 [Ar]3d⁴4s²。",
                  C: "正確原因：N 的 2p³ 依洪德定則各半填滿一個 2p 軌域，確實具有 3 個未成對電子。",
                  D: "錯誤原因：Cu(29) 為全滿穩定特例 [Ar]3d¹⁰4s¹，3d 軌域全部成對，僅 4s 上有 1 個未成對電子。"
                }
              }
            },
            {
              id: "g1-1-u2-q9",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 游離能異常",
              stem: "[超綱延伸] 第二週期元素的第一游離能（IE₁）整體隨原子序增加而上升，但實驗測得 Be(Z＝4) ＞ B(Z＝5) 且 N(Z＝7) ＞ O(Z＝8)。下列關於此異常現象的解釋，何者正確？",
              options: [
                { label: "A", text: "B 的原子半徑比 Be 大，導致外層電子較容易失去" },
                { label: "B", text: "O 的 2p 軌域中開始出現成對電子，電子間排斥力增加，使其第一游離能略低於 2p 半滿的 N" },
                { label: "C", text: "N 的核電荷大於 O，對外層電子吸引力更強" },
                { label: "D", text: "兩組異常皆因 B 與 O 的價電子已進入第 3 殼層所致" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：寫出四者組態：Be(1s²2s²)、B(1s²2s²2p¹)、N(1s²2s²2p³)、O(1s²2s²2p⁴)。",
                  "步驟 2：Be ＞ B 是因為 B 移除的是能量較高且受 2s 內層遮蔽較強的 2p 電子，而 Be 移除的是全滿且較貼近原子核的 2s 電子。",
                  "步驟 3：N ＞ O 是因為 N 的 2p³ 每個軌域僅 1 個電子（半滿穩定），而 O 的 2p⁴ 在同一個 p 軌域出現首對成對電子，增加電子間排斥力，使移去第一個電子所需能量略低於 N。"
                ],
                conceptBasis: "有效核電荷、軌域能量差異與成對電子排斥力對第一游離能的影響。",
                optionAnalysis: {
                  A: "錯誤原因：同週期由左至右原子半徑遞減，B 的原子半徑小於 Be。",
                  B: "正確原因：準確點出 O 的 2p⁴ 成對電子排斥力增加導致 IE₁(O) ＜ IE₁(N)。",
                  C: "錯誤原因：N 的原子序為 7，小於 O 的 8，核電荷小於 O。",
                  D: "錯誤原因：Be、B、N、O 皆屬第 2 週期元素，價電子全數位於第 2 殼層（n ＝ 2）。"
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
          bookLabel: "必修化學",
          code: "一上 Ch3",
          title: "化學鍵與物質的構造",
          subtitle: "離子鍵、共價鍵與路易斯結構、金屬鍵與四大固體性質比較",
          examTags: ["學測必考", "108課綱核心", "路易斯結構", "晶體性質"],
          summary:
            "從八隅體規則出發，建立離子鍵、共價鍵與金屬鍵的形成機制與路易斯電子點式畫法，並系統化比較分子、離子、共價網狀與金屬四類固體的熔沸點、導電性與機械性質。",
          lessons: {
            basic: {
              focus: "辨識三大化學鍵成因、繪製基礎路易斯結構與記憶四類固體典型代表",
              keyPoints: [
                {
                  heading: "八隅體規則與三大化學鍵",
                  content:
                    "主族原子傾向藉由得失或共用價電子，使最外層達 8 個價電子（氫達 2 個）的穩定組態。金屬與非金屬間發生電子轉移形成「離子鍵」；非金屬之間共用電子對形成「共價鍵」；金屬原子釋出價電子形成陽離子與自由電子海間的「金屬鍵」。",
                  formula: "離子鍵：靜電引力 ｜ 共價鍵：共用電子對 ｜ 金屬鍵：陽離子＋自由電子海",
                  svgCaption: "三大化學鍵微觀形成機制：電子轉移、共用電子對與自由電子海",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三大化學鍵形成機制對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u3-f1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="138" height="134" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><rect x="171" y="44" width="138" height="134" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="322" y="44" width="138" height="134" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><g><circle cx="56" cy="112" r="18" fill="#fee2e2" stroke="#e11d48" stroke-width="1.5"/><text x="56" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#be123c">Na⁺</text><circle cx="122" cy="112" r="21" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/><text x="122" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">Cl⁻</text><path d="M62,90 Q88,68 112,86" fill="none" stroke="#e11d48" stroke-width="1.8" marker-end="url(#g1u3-f1-arr)"/><text x="89" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#e11d48">e⁻</text></g><g><circle cx="220" cy="112" r="26" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.6"/><circle cx="260" cy="112" r="26" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.6"/><text x="210" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Cl</text><text x="270" y="116" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Cl</text><circle cx="240" cy="106" r="3" fill="#e11d48"/><circle cx="240" cy="118" r="3" fill="#e11d48"/></g><g><rect x="334" y="68" width="114" height="86" rx="8" fill="#ccfbf1" opacity="0.65"/><circle cx="356" cy="92" r="10" fill="#0f766e"/><circle cx="391" cy="92" r="10" fill="#0f766e"/><circle cx="426" cy="92" r="10" fill="#0f766e"/><circle cx="356" cy="130" r="10" fill="#0f766e"/><circle cx="391" cy="130" r="10" fill="#0f766e"/><circle cx="426" cy="130" r="10" fill="#0f766e"/><g fill="#ffffff" font-size="11" font-weight="700" text-anchor="middle"><text x="356" y="96">+</text><text x="391" y="96">+</text><text x="426" y="96">+</text><text x="356" y="134">+</text><text x="391" y="134">+</text><text x="426" y="134">+</text></g><g fill="#2563eb"><circle cx="373" cy="80" r="2.8"/><circle cx="408" cy="108" r="2.8"/><circle cx="373" cy="115" r="2.8"/><circle cx="408" cy="144" r="2.8"/><circle cx="342" cy="112" r="2.8"/><circle cx="440" cy="110" r="2.8"/></g></g><g class="svg-anno" text-anchor="middle"><text x="89" y="34" font-size="13" font-weight="700" fill="#be123c">離子鍵</text><text x="240" y="34" font-size="13" font-weight="700" fill="#1d4ed8">共價鍵</text><text x="391" y="34" font-size="13" font-weight="700" fill="#0f766e">金屬鍵</text><text x="89" y="164" font-size="11" fill="#334155">電子轉移・靜電引力</text><text x="240" y="164" font-size="11" fill="#334155">非金屬共用電子對</text><text x="391" y="164" font-size="11" fill="#334155">陽離子＋自由電子海</text><text x="89" y="204" font-size="11" font-weight="600" fill="#be123c">金屬 ＋ 非金屬</text><text x="240" y="204" font-size="11" font-weight="600" fill="#1d4ed8">非金屬 ＋ 非金屬</text><text x="391" y="204" font-size="11" font-weight="600" fill="#0f766e">金屬晶體內部</text></g></svg>`
                },
                {
                  heading: "路易斯電子點式與單／雙／參鍵",
                  content:
                    "以點代表價電子、短線代表 1 對共用電子對（鍵結電子對），未參與鍵結的成對價電子稱為孤對電子（LP）。兩原子共用 1、2、3 對電子分別形成單鍵（如 Cl–Cl）、雙鍵（如 O＝O、CO₂）與參鍵（如 N≡N、HCN）。",
                  formula: "總價電子數 ＝ Σ(各原子價電子數) － (離子電荷)",
                  svgCaption: "常見分子路易斯結構：清楚標示紅點孤對電子（LP）與共用鍵結電子對",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="H2O與NH3與CO2與N2路易斯電子點式圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="34" width="104" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="132" y="34" width="104" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="244" y="34" width="104" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1"/><rect x="356" y="34" width="104" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g><text x="72" y="96" text-anchor="middle" font-size="17" font-weight="800" fill="#0f172a">O</text><line x1="62" y1="100" x2="46" y2="116" stroke="#2563eb" stroke-width="2.5"/><line x1="82" y1="100" x2="98" y2="116" stroke="#2563eb" stroke-width="2.5"/><text x="40" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">H</text><text x="104" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">H</text><circle cx="67" cy="76" r="2.6" fill="#e11d48"/><circle cx="77" cy="76" r="2.6" fill="#e11d48"/><circle cx="67" cy="110" r="2.6" fill="#e11d48"/><circle cx="77" cy="110" r="2.6" fill="#e11d48"/></g><g><text x="184" y="98" text-anchor="middle" font-size="17" font-weight="800" fill="#0f172a">N</text><line x1="174" y1="102" x2="156" y2="116" stroke="#2563eb" stroke-width="2.5"/><line x1="184" y1="106" x2="184" y2="122" stroke="#2563eb" stroke-width="2.5"/><line x1="194" y1="102" x2="212" y2="116" stroke="#2563eb" stroke-width="2.5"/><text x="148" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">H</text><text x="184" y="138" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">H</text><text x="220" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">H</text><circle cx="179" cy="76" r="2.6" fill="#e11d48"/><circle cx="189" cy="76" r="2.6" fill="#e11d48"/></g><g><text x="296" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">C</text><text x="262" y="106" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">O</text><text x="330" y="106" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">O</text><line x1="272" y1="97" x2="286" y2="97" stroke="#2563eb" stroke-width="2.2"/><line x1="272" y1="103" x2="286" y2="103" stroke="#2563eb" stroke-width="2.2"/><line x1="306" y1="97" x2="320" y2="97" stroke="#2563eb" stroke-width="2.2"/><line x1="306" y1="103" x2="320" y2="103" stroke="#2563eb" stroke-width="2.2"/><circle cx="258" cy="86" r="2.4" fill="#e11d48"/><circle cx="266" cy="86" r="2.4" fill="#e11d48"/><circle cx="258" cy="116" r="2.4" fill="#e11d48"/><circle cx="266" cy="116" r="2.4" fill="#e11d48"/><circle cx="326" cy="86" r="2.4" fill="#e11d48"/><circle cx="334" cy="86" r="2.4" fill="#e11d48"/><circle cx="326" cy="116" r="2.4" fill="#e11d48"/><circle cx="334" cy="116" r="2.4" fill="#e11d48"/></g><g><text x="386" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">N</text><text x="430" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">N</text><line x1="398" y1="94" x2="418" y2="94" stroke="#2563eb" stroke-width="2"/><line x1="398" y1="100" x2="418" y2="100" stroke="#2563eb" stroke-width="2"/><line x1="398" y1="106" x2="418" y2="106" stroke="#2563eb" stroke-width="2"/><circle cx="372" cy="96" r="2.5" fill="#e11d48"/><circle cx="372" cy="105" r="2.5" fill="#e11d48"/><circle cx="444" cy="96" r="2.5" fill="#e11d48"/><circle cx="444" cy="105" r="2.5" fill="#e11d48"/></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="72" y="54" font-size="12" font-weight="700" fill="#0f172a">H₂O（單鍵）</text><text x="184" y="54" font-size="12" font-weight="700" fill="#0f172a">NH₃（單鍵）</text><text x="296" y="54" font-size="12" font-weight="700" fill="#0f172a">CO₂（雙鍵）</text><text x="408" y="54" font-size="12" font-weight="700" fill="#0f172a">N₂（參鍵）</text><text x="72" y="164" font-weight="600" fill="#be123c">中心 O：2 對 LP</text><text x="184" y="164" font-weight="600" fill="#be123c">中心 N：1 對 LP</text><text x="296" y="164" font-weight="600" fill="#1d4ed8">中心 C：0 對 LP</text><text x="408" y="164" font-weight="600" fill="#0f766e">各 N：1 對 LP</text><rect x="44" y="190" width="392" height="30" rx="6" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="209" font-weight="600" fill="#334155">紅點 ＝ 孤對電子（LP）｜ 藍線 ＝ 共用鍵結電子對（1 線 ＝ 2 e⁻）</text></g></svg>`
                },
                {
                  heading: "四類晶體（固體）基本特徵",
                  content:
                    "離子晶體（NaCl）固態不導電、熔融與水溶液導電且質脆；金屬晶體（Cu、Fe）固液態皆導電且具延展性；共價網狀固體（金剛石、石英 SiO₂）熔點極高且堅硬；分子固體（乾冰、碘、蔗糖）熔沸點較低。",
                  formula: "導電速判：固態即導電 → 金屬或石墨；僅熔融／水溶液導電 → 離子晶體",
                  svgCaption: "四大類固體微觀結構與導電性、熔沸點判別四象限總覽",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四大類晶體結構與性質總覽圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="22" width="212" height="92" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><rect x="248" y="22" width="212" height="92" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><rect x="20" y="126" width="212" height="92" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="248" y="126" width="212" height="92" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><g><circle cx="48" cy="58" r="8" fill="#fca5a5" stroke="#dc2626"/><circle cx="72" cy="58" r="8" fill="#93c5fd" stroke="#2563eb"/><circle cx="48" cy="82" r="8" fill="#93c5fd" stroke="#2563eb"/><circle cx="72" cy="82" r="8" fill="#fca5a5" stroke="#dc2626"/></g><g><rect x="262" y="46" width="54" height="48" rx="5" fill="#ccfbf1"/><circle cx="277" cy="60" r="6" fill="#0f766e"/><circle cx="301" cy="60" r="6" fill="#0f766e"/><circle cx="277" cy="82" r="6" fill="#0f766e"/><circle cx="301" cy="82" r="6" fill="#0f766e"/><circle cx="289" cy="70" r="2.5" fill="#2563eb"/></g><g><line x1="46" y1="164" x2="66" y2="152" stroke="#1d4ed8" stroke-width="2"/><line x1="66" y1="152" x2="86" y2="164" stroke="#1d4ed8" stroke-width="2"/><line x1="66" y1="152" x2="66" y2="180" stroke="#1d4ed8" stroke-width="2"/><line x1="66" y1="180" x2="46" y2="192" stroke="#1d4ed8" stroke-width="2"/><line x1="66" y1="180" x2="86" y2="192" stroke="#1d4ed8" stroke-width="2"/><circle cx="66" cy="152" r="5" fill="#1e3a8a"/><circle cx="66" cy="180" r="5" fill="#1e3a8a"/><circle cx="46" cy="164" r="5" fill="#1e3a8a"/><circle cx="86" cy="164" r="5" fill="#1e3a8a"/><circle cx="46" cy="192" r="5" fill="#1e3a8a"/><circle cx="86" cy="192" r="5" fill="#1e3a8a"/></g><g><circle cx="274" cy="160" r="5.5" fill="#d97706"/><circle cx="285" cy="160" r="5.5" fill="#d97706"/><circle cx="302" cy="184" r="5.5" fill="#d97706"/><circle cx="313" cy="184" r="5.5" fill="#d97706"/><line x1="286" y1="166" x2="300" y2="178" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 2"/></g><g class="svg-anno" font-size="11"><text x="96" y="44" font-size="12" font-weight="700" fill="#be123c">離子晶體 (NaCl)</text><text x="96" y="64" fill="#334155">熔點高・質脆</text><text x="96" y="82" font-weight="600" fill="#be123c">固不導／熔融與液導</text><text x="328" y="44" font-size="12" font-weight="700" fill="#0f766e">金屬晶體 (Cu, Fe)</text><text x="328" y="64" fill="#334155">具延展性・光澤</text><text x="328" y="82" font-weight="600" fill="#0f766e">固態與液態皆導電</text><text x="96" y="148" font-size="12" font-weight="700" fill="#1d4ed8">共價網狀 (SiO₂, C)</text><text x="96" y="168" fill="#334155">熔點極高・極堅硬</text><text x="96" y="186" font-weight="600" fill="#1d4ed8">不導電（石墨例外）</text><text x="328" y="148" font-size="12" font-weight="700" fill="#b45309">分子固體 (I₂, CO₂)</text><text x="328" y="168" fill="#334155">熔沸點低・易揮發</text><text x="328" y="186" font-weight="600" fill="#b45309">固、液態皆不導電</text></g></svg>`
                }
              ],
              quickCheck:
                "路易斯結構速算：先算總價電子 → 連骨架單鍵 → 補外圍八隅體 → 剩餘放中心 → 中心不足改雙／參鍵！"
            },
            standard: {
              focus: "區分複合鍵結物質、解析石墨與金剛石構造差異及實驗鑑別四類固體",
              keyPoints: [
                {
                  heading: "離子鍵與共價鍵共存的化合物",
                  content:
                    "含有多原子離子（如 NH₄⁺、OH⁻、SO₄²⁻、CO₃²⁻、NO₃⁻）的鹽類或鹼類，其多原子離子內部以共價鍵結合，而陰陽離子之間以離子鍵結合。特別注意 NH₄Cl 雖全由非金屬元素組成，仍屬離子化合物！",
                  formula: "NH₄Cl ＝ [NH₄]⁺（內部 N–H 共價鍵）＋ Cl⁻（兩者間離子鍵）",
                  svgCaption: "NH₄Cl 複合鍵結結構：離子鍵、極性共價鍵與配位共價鍵並存",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氯化銨離子鍵極性共價鍵與配位共價鍵共存結構圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u3-f4-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker><marker id="g1u3-f4-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M84,42 L68,42 L68,162 L84,162" fill="none" stroke="#334155" stroke-width="2.2"/><path d="M214,42 L230,42 L230,162 L214,162" fill="none" stroke="#334155" stroke-width="2.2"/><text x="236" y="48" font-size="16" font-weight="800" fill="#e11d48">+</text><line x1="149" y1="90" x2="149" y2="66" stroke="#ea580c" stroke-width="2.6" marker-end="url(#g1u3-f4-arr1)"/><line x1="136" y1="102" x2="108" y2="102" stroke="#2563eb" stroke-width="2.6"/><line x1="162" y1="102" x2="190" y2="102" stroke="#2563eb" stroke-width="2.6"/><line x1="149" y1="115" x2="149" y2="138" stroke="#2563eb" stroke-width="2.6"/><circle cx="149" cy="102" r="14" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><text x="149" y="107" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">N</text><text x="149" y="60" text-anchor="middle" font-size="14" font-weight="700" fill="#c2410c">H</text><text x="96" y="107" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">H</text><text x="202" y="107" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">H</text><text x="149" y="154" text-anchor="middle" font-size="14" font-weight="700" fill="#334155">H</text><line x1="252" y1="102" x2="326" y2="102" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3" marker-start="url(#g1u3-f4-arr2)" marker-end="url(#g1u3-f4-arr2)"/><path d="M352,66 L340,66 L340,138 L352,138" fill="none" stroke="#334155" stroke-width="2.2"/><path d="M412,66 L424,66 L424,138 L412,138" fill="none" stroke="#334155" stroke-width="2.2"/><text x="430" y="72" font-size="18" font-weight="800" fill="#2563eb">−</text><circle cx="382" cy="102" r="20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><text x="382" y="107" text-anchor="middle" font-size="15" font-weight="800" fill="#14532d">Cl</text><g fill="#15803d"><circle cx="377" cy="76" r="2.2"/><circle cx="387" cy="76" r="2.2"/><circle cx="377" cy="128" r="2.2"/><circle cx="387" cy="128" r="2.2"/><circle cx="356" cy="97" r="2.2"/><circle cx="356" cy="107" r="2.2"/><circle cx="408" cy="97" r="2.2"/><circle cx="408" cy="107" r="2.2"/></g><g class="svg-anno" font-size="11"><text x="149" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#c2410c">配位共價鍵（N 單方提供孤對 e⁻ 給 H⁺）</text><text x="289" y="90" text-anchor="middle" font-weight="700" fill="#be123c">離子鍵</text><text x="289" y="122" text-anchor="middle" fill="#be123c">靜電引力</text><text x="382" y="156" text-anchor="middle" font-weight="700" fill="#15803d">氯離子 Cl⁻</text><rect x="28" y="178" width="424" height="42" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="196" text-anchor="middle" font-weight="700" fill="#0f172a">NH₄Cl 同時具備：極性共價鍵(藍) ＋ 配位共價鍵(橘) ＋ 離子鍵(紅虛線)</text><text x="240" y="213" text-anchor="middle" fill="#475569">雖全由非金屬組成，但因含 [NH₄]⁺ 與 Cl⁻，本質上屬於離子化合物！</text></g></svg>`
                },
                {
                  heading: "碳的同素異形體：金剛石 vs. 石墨",
                  content:
                    "兩者皆屬共價網狀固體且具超高熔點。金剛石中每個碳與 4 個碳以單鍵成正四面體三維網狀，極硬且不導電；石墨中每個碳與同平面 3 個碳鍵結成六角層狀，未定域電子可沿平面自由移動而導電，層間僅為微弱凡得瓦力，故質軟可作潤滑劑與鉛筆芯。",
                  formula: "金剛石：3D 網狀（4 配位、絕緣）｜ 石墨：2D 層狀（3 配位、可導電）",
                  svgCaption: "金剛石 3D 四面體網狀與石墨 2D 六角層狀（含離域 π 電子與凡得瓦力）對比",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="金剛石3D四面體網狀與石墨2D六角層狀結構對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="38" width="208" height="148" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="242" y="38" width="220" height="148" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><g stroke="#334155" stroke-width="2"><line x1="122" y1="64" x2="122" y2="96"/><line x1="122" y1="96" x2="78" y2="118"/><line x1="122" y1="96" x2="166" y2="118"/><line x1="122" y1="96" x2="114" y2="132"/><line x1="78" y1="118" x2="54" y2="148"/><line x1="78" y1="118" x2="94" y2="156"/><line x1="166" y1="118" x2="146" y2="156"/><line x1="166" y1="118" x2="192" y2="148"/><line x1="114" y1="132" x2="94" y2="156"/><line x1="114" y1="132" x2="146" y2="156"/></g><g fill="#1d4ed8"><circle cx="122" cy="64" r="6"/><circle cx="122" cy="96" r="7.5" fill="#2563eb" stroke="#0f172a" stroke-width="1.2"/><circle cx="78" cy="118" r="6.5"/><circle cx="166" cy="118" r="6.5"/><circle cx="114" cy="132" r="6.5"/><circle cx="54" cy="148" r="5.5"/><circle cx="94" cy="156" r="5.5"/><circle cx="146" cy="156" r="5.5"/><circle cx="192" cy="148" r="5.5"/></g><g><ellipse cx="352" cy="82" rx="88" ry="22" fill="#ccfbf1" opacity="0.6"/><polygon points="292,76 318,68 344,76 344,90 318,98 292,90" fill="none" stroke="#0f766e" stroke-width="2"/><polygon points="344,76 370,68 396,76 396,90 370,98 344,90" fill="none" stroke="#0f766e" stroke-width="2"/><g fill="#0f766e"><circle cx="292" cy="76" r="4"/><circle cx="318" cy="68" r="4"/><circle cx="344" cy="76" r="4.5"/><circle cx="344" cy="90" r="4.5"/><circle cx="318" cy="98" r="4"/><circle cx="292" cy="90" r="4"/><circle cx="370" cy="68" r="4"/><circle cx="396" cy="76" r="4"/><circle cx="396" cy="90" r="4"/><circle cx="370" cy="98" r="4"/></g><line x1="292" y1="95" x2="292" y2="138" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="3 3"/><line x1="344" y1="95" x2="344" y2="138" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="3 3"/><line x1="396" y1="95" x2="396" y2="138" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="3 3"/><ellipse cx="352" cy="148" rx="88" ry="22" fill="#ccfbf1" opacity="0.6"/><polygon points="292,142 318,134 344,142 344,156 318,164 292,156" fill="none" stroke="#0f766e" stroke-width="2"/><polygon points="344,142 370,134 396,142 396,156 370,164 344,156" fill="none" stroke="#0f766e" stroke-width="2"/><g fill="#0f766e"><circle cx="292" cy="142" r="4"/><circle cx="318" cy="134" r="4"/><circle cx="344" cy="142" r="4.5"/><circle cx="344" cy="156" r="4.5"/><circle cx="318" cy="164" r="4"/><circle cx="292" cy="156" r="4"/><circle cx="370" cy="134" r="4"/><circle cx="396" cy="142" r="4"/><circle cx="396" cy="156" r="4"/><circle cx="370" cy="164" r="4"/></g></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="122" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">金剛石：3D 正四面體網狀</text><text x="352" y="28" font-size="12.5" font-weight="700" fill="#0f766e">石墨：2D 六角網狀層</text><text x="352" y="121" font-weight="700" fill="#c2410c">層間微弱凡得瓦力（易滑動）</text><text x="414" y="60" font-size="10.5" font-weight="600" fill="#0284c7">離域 π 電子</text><text x="122" y="204" font-weight="700" fill="#1e3a8a">每 C 連 4 C（sp³）・極硬・絕緣</text><text x="352" y="204" font-weight="700" fill="#0f766e">每 C 連 3 C（sp²）・質軟・可導電</text><text x="240" y="222" fill="#475569">兩者皆為共價網狀固體、熔點皆極高，互為同素異形體</text></g></svg>`
                },
                {
                  heading: "CO₂ 與 SiO₂ 結構差異與物理性質",
                  content:
                    "雖 C 與 Si 同為第 14 族，但 CO₂ 為獨立線性分子（O＝C＝O），乾冰昇華只需克服微弱的分子間作用力；SiO₂（石英）則形成每個 Si 連 4 個 O、每個 O 連 2 個 Si 的三維共價網狀結構，熔化須打斷大量 Si–O 共價鍵，熔點超過 1700°C。",
                  formula: "乾冰昇華：斷分子間力（低溫）｜ 石英熔化：斷 Si–O 共價鍵（高溫）",
                  svgCaption: "乾冰獨立分子（分子間凡得瓦力）與石英三維 Si–O 共價網狀對比",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="二氧化碳與二氧化矽微觀結構對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="40" width="206" height="136" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><rect x="246" y="40" width="214" height="136" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><g><line x1="60" y1="76" x2="108" y2="76" stroke="#334155" stroke-width="2.5"/><circle cx="56" cy="76" r="8" fill="#e11d48"/><circle cx="84" cy="76" r="9" fill="#334155"/><circle cx="112" cy="76" r="8" fill="#e11d48"/><line x1="138" y1="128" x2="186" y2="128" stroke="#334155" stroke-width="2.5"/><circle cx="134" cy="128" r="8" fill="#e11d48"/><circle cx="162" cy="128" r="9" fill="#334155"/><circle cx="190" cy="128" r="8" fill="#e11d48"/><line x1="94" y1="86" x2="146" y2="118" stroke="#d97706" stroke-width="2" stroke-dasharray="4 3"/></g><g stroke="#334155" stroke-width="2"><line x1="286" y1="86" x2="352" y2="86"/><line x1="352" y1="86" x2="418" y2="86"/><line x1="286" y1="142" x2="352" y2="142"/><line x1="352" y1="142" x2="418" y2="142"/><line x1="286" y1="86" x2="286" y2="142"/><line x1="352" y1="86" x2="352" y2="142"/><line x1="418" y1="86" x2="418" y2="142"/></g><g><circle cx="286" cy="86" r="8.5" fill="#2563eb"/><circle cx="352" cy="86" r="8.5" fill="#2563eb"/><circle cx="418" cy="86" r="8.5" fill="#2563eb"/><circle cx="286" cy="142" r="8.5" fill="#2563eb"/><circle cx="352" cy="142" r="8.5" fill="#2563eb"/><circle cx="418" cy="142" r="8.5" fill="#2563eb"/><circle cx="319" cy="86" r="6" fill="#e11d48"/><circle cx="385" cy="86" r="6" fill="#e11d48"/><circle cx="319" cy="142" r="6" fill="#e11d48"/><circle cx="385" cy="142" r="6" fill="#e11d48"/><circle cx="286" cy="114" r="6" fill="#e11d48"/><circle cx="352" cy="114" r="6" fill="#e11d48"/><circle cx="418" cy="114" r="6" fill="#e11d48"/></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="123" y="28" font-size="12.5" font-weight="700" fill="#b45309">CO₂（獨立分子固體）</text><text x="353" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">SiO₂ 石英（3D 共價網狀）</text><text x="150" y="96" font-weight="700" fill="#b45309">凡得瓦力</text><text x="353" y="64" font-size="10.5" fill="#1e3a8a">藍＝Si(連 4 O) ｜ 紅＝O(連 2 Si)</text><text x="123" y="196" font-weight="700" fill="#b45309">昇華僅克服分子間力（−78.5°C）</text><text x="353" y="196" font-weight="700" fill="#1d4ed8">熔化須斷大量 Si–O 鍵（＞1700°C）</text><text x="240" y="218" fill="#475569">相變時：乾冰分子完好無缺，石英無獨立分子！</text></g></svg>`
                },
                {
                  heading: "金屬延展性 vs. 離子晶體脆性的微觀解釋",
                  content:
                    "金屬鍵無方向性，受力滑移時自由電子海仍包裹陽離子，故具延展性；離子晶體受力滑移時，同性離子正面相對產生強烈靜電斥力，導致晶體瞬間沿解理面碎裂。",
                  formula: "金屬滑移：電子海緩衝（延展）｜ 離子滑移：同電相斥（脆裂）",
                  svgCaption: "受力滑移微觀比較：金屬電子海緩衝延展 vs. 離子晶體同電相斥脆裂",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="金屬鍵延展性與離子晶體脆性微觀對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u3-f7-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker><marker id="g1u3-f7-rep" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="22" width="440" height="90" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><rect x="20" y="126" width="440" height="92" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><rect x="130" y="34" width="136" height="66" rx="8" fill="#ccfbf1" opacity="0.7"/><line x1="104" y1="52" x2="132" y2="52" stroke="#334155" stroke-width="2.5" marker-end="url(#g1u3-f7-arr)"/><g fill="#0f766e"><circle cx="164" cy="52" r="10"/><circle cx="198" cy="52" r="10"/><circle cx="232" cy="52" r="10"/><circle cx="148" cy="82" r="10"/><circle cx="182" cy="82" r="10"/><circle cx="216" cy="82" r="10"/></g><g fill="#ffffff" font-size="11" font-weight="700" text-anchor="middle"><text x="164" y="56">+</text><text x="198" y="56">+</text><text x="232" y="56">+</text><text x="148" y="86">+</text><text x="182" y="86">+</text><text x="216" y="86">+</text></g><g fill="#2563eb"><circle cx="150" cy="42" r="2.6"/><circle cx="181" cy="66" r="2.6"/><circle cx="215" cy="66" r="2.6"/><circle cx="246" cy="70" r="2.6"/><circle cx="166" cy="92" r="2.6"/></g><line x1="104" y1="154" x2="132" y2="154" stroke="#334155" stroke-width="2.5" marker-end="url(#g1u3-f7-arr)"/><g><circle cx="154" cy="154" r="10" fill="#fca5a5" stroke="#dc2626"/><circle cx="186" cy="154" r="10" fill="#93c5fd" stroke="#2563eb"/><circle cx="218" cy="154" r="10" fill="#fca5a5" stroke="#dc2626"/><circle cx="154" cy="194" r="10" fill="#fca5a5" stroke="#dc2626"/><circle cx="186" cy="194" r="10" fill="#93c5fd" stroke="#2563eb"/><circle cx="218" cy="194" r="10" fill="#fca5a5" stroke="#dc2626"/></g><g font-size="12" font-weight="800" text-anchor="middle"><text x="154" y="158" fill="#7f1d1d">+</text><text x="186" y="158" fill="#1e3a8a">−</text><text x="218" y="158" fill="#7f1d1d">+</text><text x="154" y="198" fill="#7f1d1d">+</text><text x="186" y="198" fill="#1e3a8a">−</text><text x="218" y="198" fill="#7f1d1d">+</text></g><line x1="154" y1="167" x2="154" y2="181" stroke="#e11d48" stroke-width="1.8" marker-start="url(#g1u3-f7-rep)" marker-end="url(#g1u3-f7-rep)"/><line x1="186" y1="167" x2="186" y2="181" stroke="#e11d48" stroke-width="1.8" marker-start="url(#g1u3-f7-rep)" marker-end="url(#g1u3-f7-rep)"/><line x1="218" y1="167" x2="218" y2="181" stroke="#e11d48" stroke-width="1.8" marker-start="url(#g1u3-f7-rep)" marker-end="url(#g1u3-f7-rep)"/><g class="svg-anno" font-size="11.5"><text x="34" y="54" font-weight="700" fill="#0f766e">金屬晶體</text><text x="34" y="74" font-size="11" fill="#475569">受力滑移 →</text><text x="282" y="56" font-weight="700" fill="#0f766e">電子海無方向性緩衝</text><text x="282" y="78" fill="#334155">陽離子不斷裂 → 具延展性</text><text x="34" y="160" font-weight="700" fill="#be123c">離子晶體</text><text x="34" y="180" font-size="11" fill="#475569">受力錯位 →</text><text x="282" y="162" font-weight="700" fill="#be123c">＋對＋、−對− 同電相斥</text><text x="282" y="184" fill="#334155">靜電斥力震開 → 瞬間脆裂</text></g></svg>`
                }
              ],
              examTrend:
                "學測極愛提供「未知固體甲乙丙丁的熔點、固／液／水溶液導電性與硬度表」要求推斷物質種類，或考查 CO₂／SiO₂、金剛石／石墨與 NH₄Cl 等經典特例。"
            },
            advanced: {
              focus: "探討八隅體規則三大例外、共振結構及分子間氫鍵對沸點之影響",
              keyPoints: [
                {
                  heading: "共價鍵鍵級、鍵長與鍵能關係",
                  content:
                    "同種兩原子間，共價鍵由單鍵 → 雙鍵 → 參鍵，共用電子對增多使鍵級上升，兩核吸引力增強，因此鍵長逐漸縮短、鍵能逐漸增大（例：C–C ＜ C＝C ＜ C≡C 鍵能遞增）。",
                  formula: "鍵級：單(1) ＜ 雙(2) ＜ 參(3) ｜ 鍵長：單 ＞ 雙 ＞ 參 ｜ 鍵能：單 ＜ 雙 ＜ 參",
                  isExtended: false,
                  svgCaption: "碳碳單鍵、雙鍵、參鍵之鍵長縮短與鍵能遞增定量比較",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="單鍵雙鍵參鍵鍵長與鍵能比較圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g><line x1="78" y1="68" x2="178" y2="68" stroke="#334155" stroke-width="3"/><circle cx="78" cy="68" r="13" fill="#334155"/><circle cx="178" cy="68" r="13" fill="#334155"/><text x="78" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text><text x="178" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text><rect x="260" y="58" width="76" height="20" rx="4" fill="#60a5fa"/></g><g><line x1="88" y1="118" x2="168" y2="118" stroke="#2563eb" stroke-width="2.5"/><line x1="88" y1="126" x2="168" y2="126" stroke="#2563eb" stroke-width="2.5"/><circle cx="88" cy="122" r="13" fill="#1d4ed8"/><circle cx="168" cy="122" r="13" fill="#1d4ed8"/><text x="88" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text><text x="168" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text><rect x="260" y="112" width="134" height="20" rx="4" fill="#2563eb"/></g><g><line x1="96" y1="168" x2="160" y2="168" stroke="#7c3aed" stroke-width="2.2"/><line x1="96" y1="176" x2="160" y2="176" stroke="#7c3aed" stroke-width="2.2"/><line x1="96" y1="184" x2="160" y2="184" stroke="#7c3aed" stroke-width="2.2"/><circle cx="96" cy="176" r="13" fill="#6d28d9"/><circle cx="160" cy="176" r="13" fill="#6d28d9"/><text x="96" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text><text x="160" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">C</text><rect x="260" y="166" width="184" height="20" rx="4" fill="#6d28d9"/></g><g class="svg-anno" font-size="11.5"><text x="128" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">鍵長（逐漸縮短）</text><text x="352" y="34" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">鍵能（逐漸增大）</text><text x="206" y="72" font-weight="600" fill="#334155">154 pm</text><text x="206" y="126" font-weight="600" fill="#1d4ed8">134 pm</text><text x="206" y="180" font-weight="600" fill="#6d28d9">120 pm</text><text x="344" y="72" font-weight="700" fill="#2563eb">347 kJ/mol</text><text x="327" y="126" text-anchor="middle" font-weight="700" fill="#ffffff">614 kJ/mol（雙鍵）</text><text x="352" y="180" text-anchor="middle" font-weight="700" fill="#ffffff">839 kJ/mol（參鍵）</text><text x="240" y="218" text-anchor="middle" font-size="11" fill="#475569">同種兩原子間：鍵級 1 → 2 → 3，兩核吸引力增強，鍵越短越牢固</text></g></svg>`
                },
                {
                  heading: "八隅體規則的三大例外類型",
                  content:
                    "(1) 缺電子分子：如 BeCl₂（Be 周圍 4 e⁻）、BF₃（B 周圍 6 e⁻）；(2) 奇數電子分子（自由基）：如 NO（11 價電子）、NO₂（17 價電子）；(3) 擴張八隅體：第 3 週期及以下中心原子可超過 8 個價電子，如 PCl₅（10 e⁻）、SF₆（12 e⁻）。",
                  formula: "缺電子：BF₃(6e⁻) ｜ 奇數：NO(11e⁻) ｜ 擴張：SF₆(12e⁻)",
                  isExtended: true,
                  svgCaption: "八隅體三大例外代表結構：缺電子 BF₃、奇數電子 NO 與擴張 SF₆",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="八隅體規則三大例外結構圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="138" height="140" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><rect x="171" y="42" width="138" height="140" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><rect x="322" y="42" width="138" height="140" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><g><line x1="89" y1="112" x2="89" y2="78" stroke="#334155" stroke-width="2.2"/><line x1="89" y1="112" x2="60" y2="132" stroke="#334155" stroke-width="2.2"/><line x1="89" y1="112" x2="118" y2="132" stroke="#334155" stroke-width="2.2"/><circle cx="89" cy="112" r="12" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="89" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#92400e">B</text><text x="89" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">F</text><text x="52" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">F</text><text x="126" y="142" text-anchor="middle" font-size="13" font-weight="700" fill="#0f766e">F</text></g><g><line x1="226" y1="108" x2="254" y2="108" stroke="#334155" stroke-width="2.2"/><line x1="226" y1="116" x2="254" y2="116" stroke="#334155" stroke-width="2.2"/><text x="214" y="117" text-anchor="middle" font-size="16" font-weight="800" fill="#be123c">N</text><text x="266" y="117" text-anchor="middle" font-size="16" font-weight="800" fill="#334155">O</text><circle cx="214" cy="94" r="3.5" fill="#e11d48"/><circle cx="200" cy="108" r="2.2" fill="#334155"/><circle cx="200" cy="116" r="2.2" fill="#334155"/><circle cx="262" cy="96" r="2.2" fill="#334155"/><circle cx="270" cy="96" r="2.2" fill="#334155"/><circle cx="262" cy="128" r="2.2" fill="#334155"/><circle cx="270" cy="128" r="2.2" fill="#334155"/></g><g><line x1="391" y1="104" x2="391" y2="70" stroke="#334155" stroke-width="2"/><line x1="391" y1="104" x2="391" y2="136" stroke="#334155" stroke-width="2"/><line x1="391" y1="104" x2="358" y2="88" stroke="#334155" stroke-width="2"/><line x1="391" y1="104" x2="424" y2="88" stroke="#334155" stroke-width="2"/><line x1="391" y1="104" x2="358" y2="120" stroke="#334155" stroke-width="2"/><line x1="391" y1="104" x2="424" y2="120" stroke="#334155" stroke-width="2"/><circle cx="391" cy="104" r="12" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/><text x="391" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">S</text><g font-size="12" font-weight="700" fill="#0f766e" text-anchor="middle"><text x="391" y="64">F</text><text x="391" y="150">F</text><text x="348" y="90">F</text><text x="434" y="90">F</text><text x="348" y="126">F</text><text x="434" y="126">F</text></g></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="89" y="30" font-size="12" font-weight="700" fill="#b45309">1. 缺電子分子</text><text x="240" y="30" font-size="12" font-weight="700" fill="#be123c">2. 奇數電子(自由基)</text><text x="391" y="30" font-size="12" font-weight="700" fill="#6d28d9">3. 擴張八隅體</text><text x="89" y="174" font-weight="700" fill="#92400e">BF₃：中心僅 6 e⁻</text><text x="240" y="174" font-weight="700" fill="#be123c">NO：11 e⁻(含單電子)</text><text x="391" y="174" font-weight="700" fill="#5b21b6">SF₆：中心 12 e⁻</text><text x="240" y="210" fill="#475569">擴張八隅體僅出現於第 3 週期及以下元素（如 PCl₅、SF₆）</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "共振結構（Resonance）與平均鍵級",
                  content:
                    "當單一路易斯結構無法描述真實電子分布時（如 O₃、CO₃²⁻、NO₃⁻、苯 C₆H₆），實際分子為多個等價共振結構的混成體，所有等效鍵的鍵長完全相等，介於單鍵與雙鍵之間。例如 CO₃²⁻ 三條 C–O 鍵等長，平均鍵級為 4/3 ≈ 1.33。",
                  formula: "CO₃²⁻ 平均鍵級 ＝ (1 雙鍵 ＋ 2 單鍵) ÷ 3 ＝ 4/3",
                  svgCaption: "碳酸根離子 CO₃²⁻ 三組等價共振式與平均鍵級 4/3 共振混成體",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="碳酸根離子共振結構與混成體示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g stroke="#334155" stroke-width="2"><line x1="65" y1="88" x2="65" y2="66" stroke="#e11d48"/><line x1="71" y1="88" x2="71" y2="66" stroke="#e11d48"/><line x1="68" y1="104" x2="46" y2="124"/><line x1="68" y1="104" x2="90" y2="124"/></g><g text-anchor="middle" font-size="13" font-weight="700"><text x="68" y="102" fill="#0f172a">C</text><text x="68" y="60" fill="#e11d48">O</text><text x="40" y="136" fill="#334155">O⁻</text><text x="96" y="136" fill="#334155">O⁻</text></g><text x="118" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="#64748b">⟷</text><g stroke="#334155" stroke-width="2"><line x1="168" y1="88" x2="168" y2="66"/><line x1="165" y1="102" x2="144" y2="122" stroke="#e11d48"/><line x1="170" y1="107" x2="149" y2="127" stroke="#e11d48"/><line x1="168" y1="104" x2="190" y2="124"/></g><g text-anchor="middle" font-size="13" font-weight="700"><text x="168" y="102" fill="#0f172a">C</text><text x="168" y="60" fill="#334155">O⁻</text><text x="140" y="136" fill="#e11d48">O</text><text x="196" y="136" fill="#334155">O⁻</text></g><text x="218" y="104" text-anchor="middle" font-size="15" font-weight="700" fill="#64748b">⟷</text><g stroke="#334155" stroke-width="2"><line x1="268" y1="88" x2="268" y2="66"/><line x1="268" y1="104" x2="246" y2="124"/><line x1="271" y1="102" x2="292" y2="122" stroke="#e11d48"/><line x1="266" y1="107" x2="287" y2="127" stroke="#e11d48"/></g><g text-anchor="middle" font-size="13" font-weight="700"><text x="268" y="102" fill="#0f172a">C</text><text x="268" y="60" fill="#334155">O⁻</text><text x="240" y="136" fill="#334155">O⁻</text><text x="296" y="136" fill="#e11d48">O</text></g><text x="328" y="104" text-anchor="middle" font-size="14" font-weight="700" fill="#2563eb">⇒</text><rect x="346" y="42" width="114" height="114" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><g stroke="#1d4ed8" stroke-width="2"><line x1="403" y1="90" x2="403" y2="66"/><line x1="403" y1="106" x2="381" y2="124"/><line x1="403" y1="106" x2="425" y2="124"/></g><g stroke="#e11d48" stroke-width="1.6" stroke-dasharray="3 2"><line x1="409" y1="90" x2="409" y2="68"/><line x1="398" y1="102" x2="378" y2="119"/><line x1="408" y1="102" x2="428" y2="119"/></g><g text-anchor="middle" font-size="13" font-weight="800"><text x="403" y="104" fill="#0f172a">C</text><text x="403" y="60" fill="#1d4ed8">O</text><text x="374" y="136" fill="#1d4ed8">O</text><text x="432" y="136" fill="#1d4ed8">O</text></g><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="168" y="30" font-size="12" font-weight="700" fill="#334155">三組等價路易斯共振結構</text><text x="403" y="30" font-size="12" font-weight="700" fill="#1d4ed8">真實共振混成體</text><rect x="28" y="170" width="424" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="190" font-weight="700" fill="#0f172a">π 電子均勻離域於三條 C–O 鍵 → 三鍵等長、等鍵能</text><text x="240" y="209" font-size="11" fill="#1d4ed8">CO₃²⁻ 平均鍵級 ＝ (2 ＋ 1 ＋ 1) ÷ 3 ＝ 4/3 ≈ 1.33（介於單鍵與雙鍵）</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "分子間作用力與氫鍵（Hydrogen Bond）",
                  content:
                    "分子固體與液體的熔沸點取決於分子間作用力，而非打斷分子內共價鍵。當 H 直接鍵結於電負度極大且半徑小的 F、O、N 原子時，可與鄰近分子的 F、O、N 孤對電子形成強烈「分子間氫鍵」，使 H₂O、HF、NH₃ 的沸點遠高於同族其餘氫化物。",
                  formula: "氫鍵條件：X–H ··· Y（X, Y ∈ {F, O, N}）｜ 沸點：H₂O ＞ H₂Te ＞ H₂Se ＞ H₂S",
                  svgCaption: "水分子間氫鍵示意與第 16 族氫化物沸點異常偏高曲線",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="水分子間氫鍵與第16族氫化物沸點折線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="38" width="200" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g><line x1="62" y1="112" x2="96" y2="112" stroke="#334155" stroke-width="2.5"/><line x1="62" y1="112" x2="46" y2="142" stroke="#334155" stroke-width="2.5"/><circle cx="62" cy="112" r="13" fill="#e11d48"/><circle cx="96" cy="112" r="8.5" fill="#cbd5e1" stroke="#334155"/><circle cx="46" cy="142" r="8.5" fill="#cbd5e1" stroke="#334155"/><text x="62" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text><text x="96" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">H</text><text x="46" y="146" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">H</text><line x1="108" y1="112" x2="152" y2="112" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="4 3"/><line x1="168" y1="112" x2="194" y2="86" stroke="#334155" stroke-width="2.5"/><line x1="168" y1="112" x2="194" y2="138" stroke="#334155" stroke-width="2.5"/><circle cx="168" cy="112" r="13" fill="#e11d48"/><circle cx="194" cy="86" r="8.5" fill="#cbd5e1" stroke="#334155"/><circle cx="194" cy="138" r="8.5" fill="#cbd5e1" stroke="#334155"/><text x="168" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">O</text><text x="194" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">H</text><text x="194" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">H</text></g><rect x="236" y="38" width="224" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/><line x1="274" y1="172" x2="444" y2="172" stroke="#334155" stroke-width="1.6"/><line x1="274" y1="54" x2="274" y2="172" stroke="#334155" stroke-width="1.6"/><line x1="274" y1="126" x2="440" y2="126" stroke="#cbd5e1" stroke-dasharray="3 3"/><polyline points="300,72 344,160 388,148 432,126" fill="none" stroke="#2563eb" stroke-width="2.2"/><circle cx="300" cy="72" r="5.5" fill="#e11d48"/><circle cx="344" cy="160" r="4.5" fill="#2563eb"/><circle cx="388" cy="148" r="4.5" fill="#2563eb"/><circle cx="432" cy="126" r="4.5" fill="#2563eb"/><g class="svg-anno" font-size="11"><text x="120" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">分子間氫鍵（虛線）</text><text x="348" y="28" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">第 16 族氫化物沸點</text><text x="130" y="98" text-anchor="middle" font-weight="700" fill="#1d4ed8">氫鍵</text><text x="96" y="136" text-anchor="middle" font-weight="700" fill="#be123c">δ⁺</text><text x="168" y="138" text-anchor="middle" font-weight="700" fill="#1d4ed8">δ⁻</text><text x="120" y="180" text-anchor="middle" fill="#475569">分子內共價鍵 ≫ 分子間氫鍵</text><text x="268" y="76" text-anchor="end" font-size="10" fill="#64748b">100</text><text x="268" y="130" text-anchor="end" font-size="10" fill="#64748b">0°C</text><text x="312" y="76" font-weight="700" fill="#be123c">H₂O (100°C 氫鍵異常)</text><text x="344" y="186" text-anchor="middle" font-size="10.5" fill="#334155">H₂S</text><text x="388" y="186" text-anchor="middle" font-size="10.5" fill="#334155">H₂Se</text><text x="432" y="186" text-anchor="middle" font-size="10.5" fill="#334155">H₂Te</text><text x="240" y="216" text-anchor="middle" fill="#475569">H 接 F、O、N 可成強氫鍵；其餘隨分子量增大、凡得瓦力增而沸點上升</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "四大類固體微觀結構與巨觀性質總比較",
              compareTable: {
                headers: ["比較項目", "離子晶體", "共價網狀固體", "金屬晶體", "分子固體"],
                rows: [
                  ["構成粒子", "陰、陽離子", "原子（全網共價鍵）", "金屬陽離子＋自由電子", "獨立分子"],
                  ["熔化破壞力", "離子鍵", "共價鍵", "金屬鍵", "分子間作用力（凡得瓦力／氫鍵）"],
                  ["熔沸點", "高（數百～上千°C）", "極高（多 ＞ 1500°C）", "差異大（Hg 低、W 極高）", "低（多 ＜ 300°C）"],
                  ["固態導電性", "不導電", "不導電（石墨例外）", "優良導電", "不導電"],
                  ["熔融導電性", "導電", "不導電", "優良導電", "不導電"],
                  ["機械性質", "硬而脆", "極硬而脆（石墨軟）", "具延展性", "軟、易揮發或昇華"]
                ]
              },
              trapAlert:
                "「水溶液能導電」不一定是離子化合物！例如 HCl、H₂SO₄、CH₃COOH 皆為共價分子化合物，純液態不導電，但溶於水後與水作用解離出離子而導電；判斷離子晶體最準確的依據是「熔融態可導電而固態不導電」。"
            },
            {
              title: "化學鍵與分子間作用力的破壞誤區",
              compareTable: {
                headers: ["物理／化學變化", "實際破壞的作用力", "常見錯誤觀念"],
                rows: [
                  ["水沸騰汽化（H₂O(l) → H₂O(g)）", "分子間氫鍵與凡得瓦力", "誤以為打斷分子內的 O–H 共價鍵"],
                  ["乾冰昇華（CO₂(s) → CO₂(g)）", "分子間凡得瓦力", "誤以為破壞了 C＝O 雙鍵"],
                  ["石英熔化（SiO₂(s) → SiO₂(l)）", "Si–O 共價鍵", "誤以為石英像乾冰一樣僅克服凡得瓦力"],
                  ["電解水（2H₂O → 2H₂ ＋ O₂）", "分子內 O–H 共價鍵（化學變化）", "混淆物理相變與化學鍵斷裂"]
                ]
              },
              trapAlert:
                "分子物質進行相變化（熔化、汽化、昇華）時，分子本身完好無缺，只克服「分子間作用力」；絕不能用共價鍵鍵能來比較分子物質的沸點！"
            }
          ],
          questions: [
            {
              id: "g1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "108課綱基礎",
              stem: "關於氯化鈉（NaCl）晶體的結構與物理性質，下列敘述何者正確？",
              options: [
                { label: "A", text: "固態氯化鈉含有可自由移動的離子，因此可直接導電" },
                { label: "B", text: "熔融態與水溶液中的氯化鈉均含可自由移動的 Na⁺ 與 Cl⁻，因此皆能導電" },
                { label: "C", text: "氯化鈉由獨立的 NaCl 分子構成，因此熔點極低" },
                { label: "D", text: "氯化鈉敲擊時具有優良延展性，可壓延成薄片" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：NaCl 為典型離子晶體，由 Na⁺ 與 Cl⁻ 透過強烈靜電引力交錯堆疊而成，無獨立分子。",
                  "步驟 2：固態時離子固定於晶格中不可移動，故不導電；熔融態或溶於水後離子可自由移動，故可導電。",
                  "步驟 3：受外力敲擊時同性離子相斥，表現出質脆易碎裂特性。"
                ],
                conceptBasis: "離子晶體之導電條件、熔點與脆性成因。",
                optionAnalysis: {
                  A: "錯誤原因：固態離子晶體的陰陽離子被束縛於固定晶格位置，無法自由移動，故不導電。",
                  B: "正確原因：熔融或溶於水皆可破壞晶格釋出自由移動的 Na⁺ 與 Cl⁻，成為優良導電體。",
                  C: "錯誤原因：離子化合物不存在獨立分子，NaCl 僅為最簡實驗式，且離子鍵強使其熔點高達 801°C。",
                  D: "錯誤原因：具延展性為金屬晶體特徵；離子晶體受力滑移會產生同電排斥而脆裂。"
                }
              }
            },
            {
              id: "g1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "路易斯結構基礎",
              stem: "下列常見分子的路易斯結構中，中心原子具有「2 對孤對電子」的是哪一個？",
              options: [
                { label: "A", text: "CH₄" },
                { label: "B", text: "NH₃" },
                { label: "C", text: "H₂O" },
                { label: "D", text: "CO₂" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：CH₄ 中心碳（4 價電子）與 4 個 H 形成 4 單鍵，孤對電子 ＝ 0 對。",
                  "步驟 2：NH₃ 中心氮（5 價電子）與 3 個 H 形成 3 單鍵，剩 2 個電子 ＝ 1 對孤對電子。",
                  "步驟 3：H₂O 中心氧（6 價電子）與 2 個 H 形成 2 單鍵，剩 4 個電子 ＝ 2 對孤對電子。",
                  "步驟 4：CO₂ 中心碳（4 價電子）與 2 個 O 形成 2 條雙鍵（O＝C＝O），中心碳孤對電子 ＝ 0 對。"
                ],
                conceptBasis: "路易斯電子點式繪製與中心原子孤對電子（LP）計算。",
                optionAnalysis: {
                  A: "錯誤原因：CH₄ 的中心碳原子 4 個價電子全數用於鍵結，具有 0 對孤對電子。",
                  B: "錯誤原因：NH₃ 的中心氮原子僅有 1 對孤對電子。",
                  C: "正確原因：H₂O 的中心氧原子有 2 對鍵結電子對與 2 對孤對電子，符合八隅體。",
                  D: "錯誤原因：CO₂ 的外圍氧原子各有 2 對孤對電子，但題目問的是「中心原子（碳）」，碳為 0 對孤對電子。"
                }
              }
            },
            {
              id: "g1-1-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "共價鍵多重鍵",
              stem: "下列哪一組分子中，兩個分子都含有「共價參鍵（三鍵）」？",
              options: [
                { label: "A", text: "O₂ 與 CO₂" },
                { label: "B", text: "N₂ 與 HCN" },
                { label: "C", text: "C₂H₄ 與 Cl₂" },
                { label: "D", text: "H₂O 與 NH₃" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：畫出各分子路易斯結構以判別鍵級：N₂ 為 N≡N（參鍵）；HCN 為 H–C≡N（參鍵）。",
                  "步驟 2：O₂（O＝O）、CO₂（O＝C＝O）、C₂H₄（H₂C＝CH₂）皆為雙鍵；Cl₂、H₂O、NH₃ 僅含單鍵。"
                ],
                conceptBasis: "共價單鍵、雙鍵與參鍵之路易斯結構判別。",
                optionAnalysis: {
                  A: "錯誤原因：O₂ 與 CO₂ 分子中皆含有共價雙鍵，無參鍵。",
                  B: "正確原因：N₂（N≡N）與 HCN（H–C≡N）皆具有共價參鍵，且 N 與 C 皆符合八隅體。",
                  C: "錯誤原因：C₂H₄（乙烯）含碳碳雙鍵，Cl₂ 僅含單鍵。",
                  D: "錯誤原因：H₂O 與 NH₃ 分子內皆只含共價單鍵。"
                }
              }
            },
            {
              id: "g1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測高頻鑑別",
              stem: "實驗室測得甲、乙、丙、丁四種純固體的物理性質如下：甲（熔點 1710°C，固態與熔融態皆不導電，不溶於水）；乙（熔點 801°C，固態不導電，熔融態與水溶液皆導電）；丙（熔點 1085°C，固態與熔融態皆優良導電，具延展性）；丁（熔點 114°C，易昇華，固態與熔融態皆不導電）。則甲、乙、丙、丁最可能依序為下列何者？",
              options: [
                { label: "A", text: "石英（SiO₂）、氯化鈉（NaCl）、銅（Cu）、碘（I₂）" },
                { label: "B", text: "氯化鈉（NaCl）、石英（SiO₂）、碘（I₂）、銅（Cu）" },
                { label: "C", text: "石墨（C）、氯化鈉（NaCl）、銅（Cu）、乾冰（CO₂）" },
                { label: "D", text: "石英（SiO₂）、蔗糖（C₁₂H₂₂O₁₁）、銅（Cu）、碘（I₂）" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：甲熔點極高且固、熔融態皆不導電 → 共價網狀固體（石英 SiO₂，熔點約 1710°C）。",
                  "步驟 2：乙固態不導電、熔融與水溶液導電 → 離子晶體（氯化鈉 NaCl，熔點 801°C）。",
                  "步驟 3：丙固液態皆導電且具延展性 → 金屬晶體（銅 Cu，熔點 1085°C）。",
                  "步驟 4：丁低熔點、易昇華且不導電 → 分子固體（碘 I₂，熔點約 114°C）。"
                ],
                conceptBasis: "依據熔點、導電性與延展性鑑別四大類晶體。",
                optionAnalysis: {
                  A: "正確原因：依序精準對應共價網狀（SiO₂）、離子（NaCl）、金屬（Cu）與分子固體（I₂）。",
                  B: "錯誤原因：四種晶體性質與物質配對全數錯置。",
                  C: "錯誤原因：石墨固態可導電（與甲不符），且乾冰 1 atm 昇華點為 -78.5°C（與丁 114°C 不符）。",
                  D: "錯誤原因：蔗糖為非電解質分子固體，水溶液與熔融態皆不導電，且熔點約 186°C 即焦化分解，與乙不符。"
                }
              }
            },
            {
              id: "g1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考陷阱題",
              stem: "下列哪一種純物質的晶體結構中，同時存在「離子鍵」與「共價鍵」？",
              options: [
                { label: "A", text: "氯化鈉（NaCl）" },
                { label: "B", text: "二氧化碳（CO₂）" },
                { label: "C", text: "氯化銨（NH₄Cl）" },
                { label: "D", text: "氧化鎂（MgO）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：檢查各物質是否含有「多原子離子」與對應的異性離子。",
                  "步驟 2：NH₄Cl 由銨根陽離子（NH₄⁺）與氯陰離子（Cl⁻）構成：NH₄⁺ 內部 N 與 H 以共價鍵結合，而 NH₄⁺ 與 Cl⁻ 之間以離子鍵結合。"
                ],
                conceptBasis: "含多原子離子之離子化合物的複合鍵結判別。",
                optionAnalysis: {
                  A: "錯誤原因：NaCl 由單原子離子 Na⁺ 與 Cl⁻ 構成，僅含離子鍵。",
                  B: "錯誤原因：CO₂ 為共價分子化合物，僅含 C＝O 共價鍵，無離子鍵。",
                  C: "正確原因：NH₄Cl 雖全由非金屬組成，但屬離子化合物，兼具 NH₄⁺ 內部的 N–H 共價鍵與 NH₄⁺、Cl⁻ 間的離子鍵。",
                  D: "錯誤原因：MgO 由單原子離子 Mg²⁺ 與 O²⁻ 構成，僅含離子鍵。"
                }
              }
            },
            {
              id: "g1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "同素異形體比較",
              stem: "金剛石與石墨皆由碳元素構成且同屬共價網狀固體，但物理性質差異顯著。下列敘述何者正確？",
              options: [
                { label: "A", text: "金剛石中每個碳與周圍 4 個碳以共價鍵相連，結構堅硬且具優良導電性" },
                { label: "B", text: "石墨為平面層狀網狀結構，每個碳與 3 個碳形成共價鍵，未定域電子可在層平面移動而導電" },
                { label: "C", text: "石墨的層與層之間以極強的共價鍵相連，因此質地柔軟易滑動" },
                { label: "D", text: "金剛石與石墨互為同位素，完全燃燒產物皆為 CO₂" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：金剛石為三維正四面體網狀，每個碳 4 個價電子全用於共價鍵，極硬但無自由電子（不導電）。",
                  "步驟 2：石墨為二維六角網狀層結構，每個碳與同層 3 個碳鍵結，多餘電子在層內形成離域電子可導電；層與層間僅靠微弱凡得瓦力維繫，故易滑動剝落。"
                ],
                conceptBasis: "金剛石與石墨微觀鍵結結構與巨觀硬度、導電性之關聯。",
                optionAnalysis: {
                  A: "錯誤原因：金剛石的價電子全部固定於共價鍵中，缺乏可移動電荷載體，屬於絕緣體（不導電）。",
                  B: "正確原因：石墨層內 3 配位鍵結留下可於層平面移動的 π 電子，使其成為少數能導電的非金屬網狀固體。",
                  C: "錯誤原因：石墨層與層之間是以「微弱的凡得瓦力」相吸，而非共價鍵，這正是其易滑動剝落的原因。",
                  D: "錯誤原因：兩者互為「同素異形體」，而非「同位素」（同位素指同質子不同中子之原子，如 ¹²C 與 ¹⁴C）。"
                }
              }
            },
            {
              id: "g1-1-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測觀念深究",
              stem: "碳與矽同屬週期表第 14 族，但常溫常壓下二氧化碳（CO₂）為氣體，而二氧化矽（SiO₂，石英）卻為熔點超過 1700°C 的堅硬固體。造成兩者物理性質天壤之別的根本原因為何？",
              options: [
                { label: "A", text: "Si–O 共價鍵的鍵能遠大於 C＝O 雙鍵鍵能，因此石英熔點極高" },
                { label: "B", text: "乾冰為分子固體，昇華僅需克服微弱的分子間作用力；石英為共價網狀固體，熔化須破壞大量 Si–O 共價鍵" },
                { label: "C", text: "石英屬於離子晶體，由 Si⁴⁺ 與 O²⁻ 之間的強烈靜電引力結合" },
                { label: "D", text: "SiO₂ 分子量遠大於 CO₂，因此分子間凡得瓦力遠強於乾冰" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：CO₂ 由獨立線性分子組成，固態（乾冰）靠微弱凡得瓦力聚集，昇華時 C＝O 鍵並不斷裂，僅克服分子間力。",
                  "步驟 2：SiO₂ 中每個 Si 與 4 個 O 形成單鍵、每個 O 與 2 個 Si 相連，構成無窮延伸的三維共價網狀晶體，熔化時必須打斷大量 Si–O 共價鍵，所需能量極高。"
                ],
                conceptBasis: "分子固體與共價網狀固體在相變時破壞作用力本質之差異。",
                optionAnalysis: {
                  A: "錯誤原因：事實上 C＝O 雙鍵鍵能（約 799 kJ/mol）反大於 Si–O 單鍵（約 452 kJ/mol），但 CO₂ 氣化並未打斷 C＝O 鍵。",
                  B: "正確原因：準確指出相變克服的作用力不同——乾冰克服分子間凡得瓦力，石英則須破壞共價網狀的共價鍵。",
                  C: "錯誤原因：SiO₂ 屬於共價網狀固體，非離子晶體（故熔融態亦不導電）。",
                  D: "錯誤原因：石英並無獨立的 SiO₂ 分子，其高熔點並非源於凡得瓦力。"
                }
              }
            },
            {
              id: "g1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 八隅體例外",
              stem: "[超綱延伸] 下列各分子或離子的路易斯結構中，哪一個的中心原子「不符合」八隅體規則？",
              options: [
                { label: "A", text: "CO₃²⁻" },
                { label: "B", text: "NH₄⁺" },
                { label: "C", text: "SF₆" },
                { label: "D", text: "O₃" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：CO₃²⁻ 中心碳形成 1 雙鍵與 2 單鍵（共振），周圍共 8 個價電子，符合八隅體。",
                  "步驟 2：NH₄⁺ 中心氮形成 4 條 N–H 單鍵，周圍共 8 個價電子，符合八隅體。",
                  "步驟 3：O₃ 中心氧形成 1 雙鍵、1 單鍵並帶 1 對孤對電子（共振），周圍共 8 個價電子，符合八隅體。",
                  "步驟 4：SF₆ 中心硫與 6 個氟形成 6 條 S–F 單鍵，周圍共有 12 個價電子，屬於「擴張八隅體」，不符合八隅體規則。"
                ],
                conceptBasis: "八隅體規則與第 3 週期以上非金屬的擴張八隅體例外。",
                optionAnalysis: {
                  A: "錯誤原因：CO₃²⁻ 中心碳原子具 4 對鍵結電子（8 個價電子），完全符合八隅體。",
                  B: "錯誤原因：NH₄⁺ 中心氮原子具 4 對鍵結電子（8 個價電子），完全符合八隅體。",
                  C: "正確原因：SF₆ 中心硫原子周圍有 6 對共用電子（12 個價電子），超過 8 個，屬於擴張八隅體例外。",
                  D: "錯誤原因：O₃ 中心氧原子具 3 對鍵結電子與 1 對孤對電子（共 8 個價電子），符合八隅體。"
                }
              }
            },
            {
              id: "g1-1-u3-q9",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 氫鍵與沸點",
              stem: "[超綱延伸] 第 16 族元素氫化物在 1 atm 下的沸點由高到低為：H₂O(100°C) ＞ H₂Te(-2°C) ＞ H₂Se(-41°C) ＞ H₂S(-60°C)。關於造成此沸點順序的解釋，下列何者正確？",
              options: [
                { label: "A", text: "H₂O 因分子內 O–H 共價鍵最強而沸點最高；其餘三者亦依共價鍵鍵能排序" },
                { label: "B", text: "H₂O 因分子間可形成強烈氫鍵而沸點異常高；H₂S 至 H₂Te 則隨分子量增大、分子間凡得瓦力增強而沸點遞增" },
                { label: "C", text: "四者皆具分子間氫鍵，但 H₂O 分子量最小故分子間距最緊密" },
                { label: "D", text: "H₂O 為離子化合物，其餘三者皆為共價分子化合物" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：沸騰屬於物理相變，決定沸點高低的是「分子間作用力」而非分子內共價鍵鍵能。",
                  "步驟 2：O 的電負度極大且半徑小，使 H₂O 分子間能形成強烈且高密度的氫鍵，導致沸點異常偏高（100°C）。",
                  "步驟 3：S、Se、Te 電負度不足以形成顯著氫鍵，H₂S → H₂Se → H₂Te 分子量（電子總數）依序增大，凡得瓦力（分散力）遞增，故沸點依次升高。"
                ],
                conceptBasis: "分子間氫鍵形成條件（H 接 F、O、N）與凡得瓦力隨分子量遞增規律。",
                optionAnalysis: {
                  A: "錯誤原因：液體沸騰並未打斷分子內共價鍵，且事實上共價鍵鍵能 O–H ＞ S–H ＞ Se–H ＞ Te–H，與後三者沸點順序完全相反。",
                  B: "正確原因：完整區分 H₂O 的「分子間氫鍵異常」與 H₂S～H₂Te 的「分子量／凡得瓦力趨勢」。",
                  C: "錯誤原因：H₂S、H₂Se、H₂Te 均不具顯著分子間氫鍵。",
                  D: "錯誤原因：四者全數為共價分子化合物，水並非離子化合物。"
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
      bookTitle: "必修化學（下）：水溶液反應、氧化還原與永續化學",
      units: [
        {
          id: "g1-2-u1",
          gradeId: "g1",
          gradeLabel: "高一",
          semesterId: "g1-2",
          semesterLabel: "一下",
          bookLabel: "必修化學",
          code: "一下 Ch1",
          title: "水溶液中的反應與酸鹼",
          subtitle: "濃度換算、溶解度曲線、電解質解離、酸鹼定義、pH 與中和滴定",
          examTags: ["學測必考", "108課綱核心", "濃度計量", "酸鹼pH"],
          summary:
            "統整重量百分率、ppm 與體積莫耳濃度換算與溶解度結晶計算，建立強弱電解質與沉澱淨離子反應式觀念，並深化水的解離、pH 計算與酸鹼中和滴定操作。",
          lessons: {
            basic: {
              focus: "熟練溶液濃度定義與稀釋公式、沉澱反應淨離子式及 25°C 下 pH 計算",
              keyPoints: [
                {
                  heading: "常見濃度表示法與稀釋定律",
                  content:
                    "重量百分率濃度 W% ＝ (溶質重 ÷ 溶液重) × 100%；百萬分點濃度 ppm 對稀薄水溶液近似為每公升含溶質毫克數（1 ppm ≈ 1 mg/L）；體積莫耳濃度 CM ＝ 溶質莫耳數 ÷ 溶液體積（L）。稀釋過程溶質莫耳數守恆：C₁V₁ ＝ C₂V₂。",
                  formula: "CM ＝ n / V(L) ｜ 稀釋：C₁V₁ ＝ C₂V₂ ｜ 稀水溶液：1 ppm ≈ 1 mg/L",
                  svgCaption: "稀釋過程僅增加溶劑體積，溶質總莫耳數守恆（C₁V₁ ＝ C₂V₂）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溶液稀釋莫耳數守恆示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u4-f1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M58,64 L58,166 L150,166 L150,64" fill="none" stroke="#334155" stroke-width="2.2"/><rect x="60" y="112" width="88" height="52" fill="#60a5fa" opacity="0.7"/><g fill="#e11d48"><circle cx="76" cy="126" r="4.5"/><circle cx="96" cy="130" r="4.5"/><circle cx="116" cy="124" r="4.5"/><circle cx="134" cy="132" r="4.5"/><circle cx="78" cy="148" r="4.5"/><circle cx="98" cy="152" r="4.5"/><circle cx="118" cy="146" r="4.5"/><circle cx="136" cy="152" r="4.5"/></g><line x1="170" y1="120" x2="262" y2="120" stroke="#0284c7" stroke-width="2.4" marker-end="url(#g1u4-f1-arr)"/><path d="M284,48 L284,166 L420,166 L420,48" fill="none" stroke="#334155" stroke-width="2.2"/><rect x="286" y="72" width="132" height="92" fill="#bae6fd" opacity="0.65"/><g fill="#e11d48"><circle cx="308" cy="92" r="4.5"/><circle cx="352" cy="88" r="4.5"/><circle cx="398" cy="96" r="4.5"/><circle cx="326" cy="120" r="4.5"/><circle cx="378" cy="124" r="4.5"/><circle cx="306" cy="148" r="4.5"/><circle cx="356" cy="150" r="4.5"/><circle cx="400" cy="146" r="4.5"/></g><g class="svg-anno" text-anchor="middle"><text x="104" y="42" font-size="12.5" font-weight="700" fill="#1d4ed8">稀釋前（濃溶液）</text><text x="352" y="34" font-size="12.5" font-weight="700" fill="#0369a1">稀釋後（稀溶液）</text><text x="216" y="106" font-size="11.5" font-weight="700" fill="#0284c7">加入純水</text><text x="216" y="142" font-size="11" fill="#475569">溶質紅點皆為 8 顆</text><text x="104" y="186" font-size="11.5" font-weight="700" fill="#334155">C₁ ＝ 2.0 M, V₁ ＝ 0.1 L</text><text x="352" y="186" font-size="11.5" font-weight="700" fill="#334155">C₂ ＝ 0.5 M, V₂ ＝ 0.4 L</text><rect x="64" y="198" width="352" height="28" rx="6" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="216" font-size="11.5" font-weight="700" fill="#be123c">溶質莫耳數守恆：n ＝ C₁V₁ ＝ C₂V₂ ＝ 0.20 mol</text></g></svg>`
                },
                {
                  heading: "電解質與水溶液沉澱反應",
                  content:
                    "溶於水能解離出離子而導電的化合物稱「電解質」；依解離程度分為強電解質（強酸、強鹼、多數鹽類，完全解離）與弱電解質（弱酸如醋酸、弱鹼如氨水，僅部分解離）。沉澱反應刪去前後未參與反應的旁觀離子，即得「淨離子反應式」。",
                  formula: "例：Ba²⁺(aq) ＋ SO₄²⁻(aq) → BaSO₄(s)（白色沉澱）",
                  svgCaption: "強電解質（NaCl 水合離子）、弱電解質（醋酸）與非電解質微觀對比",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="強電解質弱電解質與非電解質解離微觀對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="138" height="148" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="171" y="42" width="138" height="148" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><rect x="322" y="42" width="138" height="148" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.6"/><rect x="24" y="96" width="130" height="90" rx="6" fill="#eff6ff"/><rect x="175" y="96" width="130" height="90" rx="6" fill="#fffbeb"/><rect x="326" y="96" width="130" height="90" rx="6" fill="#f1f5f9"/><g><circle cx="89" cy="68" r="12" fill="#facc15" stroke="#ca8a04" stroke-width="1.5"/><line x1="89" y1="48" x2="89" y2="53" stroke="#eab308" stroke-width="2"/><line x1="69" y1="68" x2="74" y2="68" stroke="#eab308" stroke-width="2"/><line x1="104" y1="68" x2="109" y2="68" stroke="#eab308" stroke-width="2"/><line x1="74" y1="53" x2="78" y2="57" stroke="#eab308" stroke-width="2"/><line x1="100" y1="57" x2="104" y2="53" stroke="#eab308" stroke-width="2"/><circle cx="58" cy="126" r="14" fill="none" stroke="#93c5fd" stroke-dasharray="3 2"/><circle cx="58" cy="126" r="9" fill="#fca5a5" stroke="#dc2626"/><text x="58" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">Na⁺</text><circle cx="118" cy="126" r="14" fill="none" stroke="#93c5fd" stroke-dasharray="3 2"/><circle cx="118" cy="126" r="9.5" fill="#86efac" stroke="#16a34a"/><text x="118" y="130" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Cl⁻</text><circle cx="62" cy="164" r="9" fill="#86efac" stroke="#16a34a"/><text x="62" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Cl⁻</text><circle cx="116" cy="164" r="9" fill="#fca5a5" stroke="#dc2626"/><text x="116" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#7f1d1d">Na⁺</text></g><g><circle cx="240" cy="68" r="12" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/><rect x="188" y="110" width="38" height="20" rx="10" fill="#fde68a" stroke="#b45309"/><text x="207" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">HA</text><rect x="252" y="110" width="38" height="20" rx="10" fill="#fde68a" stroke="#b45309"/><text x="271" y="124" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">HA</text><rect x="192" y="150" width="38" height="20" rx="10" fill="#fde68a" stroke="#b45309"/><text x="211" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#78350f">HA</text><circle cx="256" cy="160" r="8" fill="#fca5a5" stroke="#dc2626"/><text x="256" y="164" text-anchor="middle" font-size="9" font-weight="700" fill="#7f1d1d">H⁺</text><circle cx="284" cy="160" r="9" fill="#93c5fd" stroke="#2563eb"/><text x="284" y="164" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">A⁻</text></g><g><circle cx="391" cy="68" r="12" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/><polygon points="354,116 368,116 374,126 368,136 354,136 348,126" fill="#cbd5e1" stroke="#475569"/><polygon points="410,116 424,116 430,126 424,136 410,136 404,126" fill="#cbd5e1" stroke="#475569"/><polygon points="354,152 368,152 374,162 368,172 354,172 348,162" fill="#cbd5e1" stroke="#475569"/><polygon points="410,152 424,152 430,162 424,172 410,172 404,162" fill="#cbd5e1" stroke="#475569"/></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="89" y="30" font-size="12" font-weight="700" fill="#1d4ed8">強電解質 (NaCl)</text><text x="240" y="30" font-size="12" font-weight="700" fill="#b45309">弱電解質 (CH₃COOH)</text><text x="391" y="30" font-size="12" font-weight="700" fill="#475569">非電解質 (蔗糖)</text><text x="89" y="208" font-weight="700" fill="#1d4ed8">100% 解離＋水合(強光)</text><text x="240" y="208" font-weight="700" fill="#b45309">部分解離・多分子(微光)</text><text x="391" y="208" font-weight="700" fill="#475569">不解離・無離子(不亮)</text></g></svg>`
                },
                {
                  heading: "阿瑞尼斯酸鹼與 25°C 下 pH 定義",
                  content:
                    "阿瑞尼斯定義：在水中解離出 H⁺ 者為酸、解離出 OH⁻ 者為鹼。純水自身微弱解離，25°C 時 Kw ＝ [H⁺][OH⁻] ＝ 1.0 × 10⁻¹⁴。定義 pH ＝ -log[H⁺]、pOH ＝ -log[OH⁻]，25°C 時 pH ＋ pOH ＝ 14，中性 pH ＝ 7、酸性 pH ＜ 7、鹼性 pH ＞ 7。",
                  formula: "Kw ＝ [H⁺][OH⁻] ＝ 1.0 × 10⁻¹⁴ (25°C) ｜ pH ＝ -log[H⁺] ｜ pH ＋ pOH ＝ 14",
                  svgCaption: "25°C 下 pH 0～14 色階尺、常見溶液酸鹼度與 [H⁺] 對應",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="25度C下pH色階與常見物質酸鹼度圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><linearGradient id="g1u4-f3-ph" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#dc2626"/><stop offset="18%" stop-color="#f97316"/><stop offset="36%" stop-color="#facc15"/><stop offset="50%" stop-color="#22c55e"/><stop offset="68%" stop-color="#0ea5e9"/><stop offset="85%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#7e22ce"/></linearGradient></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="96" width="420" height="32" rx="6" fill="url(#g1u4-f3-ph)" stroke="#334155" stroke-width="1.4"/><g stroke="#ffffff" stroke-width="1.4"><line x1="90" y1="96" x2="90" y2="128"/><line x1="150" y1="96" x2="150" y2="128"/><line x1="210" y1="96" x2="210" y2="128"/><line x1="240" y1="92" x2="240" y2="132" stroke="#0f172a" stroke-width="2.4"/><line x1="270" y1="96" x2="270" y2="128"/><line x1="330" y1="96" x2="330" y2="128"/><line x1="390" y1="96" x2="390" y2="128"/></g><g text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b"><text x="30" y="146">0</text><text x="90" y="146">2</text><text x="150" y="146">4</text><text x="240" y="148" fill="#15803d">7</text><text x="330" y="146">10</text><text x="390" y="146">12</text><text x="450" y="146">14</text></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="72" y="66" font-weight="700" fill="#b91c1c">胃酸 (1.5)</text><line x1="75" y1="72" x2="75" y2="94" stroke="#dc2626" stroke-width="1.3"/><text x="135" y="48" font-weight="700" fill="#c2410c">食醋 (3)</text><line x1="120" y1="54" x2="120" y2="94" stroke="#f97316" stroke-width="1.3"/><text x="240" y="48" font-weight="700" fill="#15803d">純水 中性 (7)</text><line x1="240" y1="54" x2="240" y2="90" stroke="#16a34a" stroke-width="1.6"/><text x="310" y="68" font-weight="700" fill="#0369a1">小蘇打 (8.5)</text><line x1="285" y1="74" x2="285" y2="94" stroke="#0284c7" stroke-width="1.3"/><text x="405" y="48" font-weight="700" fill="#6b21a8">氨水/NaOH (11~14)</text><line x1="390" y1="54" x2="390" y2="94" stroke="#7e22ce" stroke-width="1.3"/><text x="120" y="176" font-weight="700" fill="#dc2626">← 酸性增強（[H⁺] ＞ [OH⁻]）</text><text x="360" y="176" font-weight="700" fill="#6d28d9">鹼性增強（[OH⁻] ＞ [H⁺]）→</text><rect x="34" y="192" width="412" height="30" rx="6" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="211" font-weight="600" fill="#334155">[H⁺]：10⁰ M → 10⁻⁷ M → 10⁻¹⁴ M ｜ pH 每差 1，[H⁺] 相差 10 倍</text></g></svg>`
                },
                {
                  heading: "酸鹼中和反應與基本滴定",
                  content:
                    "強酸與強鹼中和的淨離子反應式皆為 H⁺(aq) ＋ OH⁻(aq) → H₂O(l)，屬放熱反應。達當量點時酸提供的 H⁺ 莫耳數等於鹼提供的 OH⁻ 莫耳數：a · C酸 · V酸 ＝ b · C鹼 · V鹼（a、b 為酸鹼價數）。",
                  formula: "n(H⁺) ＝ n(OH⁻) ｜ a · C酸 · V酸 ＝ b · C鹼 · V鹼",
                  svgCaption: "酸鹼中和滴定標準裝置：滴定管、錐形瓶與當量點計量核心",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酸鹼中和滴定實驗裝置示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="68" y1="26" x2="68" y2="212" stroke="#475569" stroke-width="4"/><rect x="44" y="208" width="136" height="8" rx="2" fill="#475569"/><line x1="68" y1="74" x2="122" y2="74" stroke="#64748b" stroke-width="3"/><rect x="122" y="30" width="16" height="90" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><rect x="124" y="48" width="12" height="70" fill="#bae6fd"/><g stroke="#334155" stroke-width="1"><line x1="122" y1="45" x2="128" y2="45"/><line x1="122" y1="60" x2="128" y2="60"/><line x1="122" y1="75" x2="128" y2="75"/><line x1="122" y1="90" x2="128" y2="90"/><line x1="122" y1="105" x2="128" y2="105"/></g><line x1="114" y1="124" x2="146" y2="124" stroke="#0284c7" stroke-width="3"/><polygon points="126,120 134,120 131,138 129,138" fill="#334155"/><circle cx="130" cy="146" r="2.5" fill="#0284c7"/><path d="M120,148 L120,162 L98,200 L162,200 L140,162 L140,148" fill="none" stroke="#334155" stroke-width="2"/><path d="M106,184 L154,184 L161,199 L99,199 Z" fill="#fbcfe8" opacity="0.85"/><rect x="92" y="201" width="76" height="6" fill="#ffffff" stroke="#cbd5e1"/><rect x="218" y="34" width="240" height="176" rx="10" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11.5"><text x="150" y="56" font-weight="700" fill="#0369a1">滴定管</text><text x="150" y="72" font-size="11" fill="#475569">(裝標準液)</text><text x="166" y="186" font-weight="700" fill="#be185d">錐形瓶</text><text x="166" y="202" font-size="11" fill="#475569">(待測＋指示劑)</text><text x="338" y="62" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">酸鹼滴定核心判讀</text><text x="234" y="90" font-weight="700" fill="#1d4ed8">1. 淨離子式（強酸＋強鹼）：</text><text x="246" y="109" fill="#334155">H⁺(aq) ＋ OH⁻(aq) → H₂O(l)（放熱）</text><text x="234" y="136" font-weight="700" fill="#be123c">2. 當量點計量公式：</text><text x="246" y="155" fill="#334155">a · C酸 · V酸 ＝ b · C鹼 · V鹼</text><text x="234" y="182" font-weight="700" fill="#0f766e">3. 終點觀察技巧：</text><text x="246" y="200" fill="#475569">瓶底墊白瓷磚，指示劑變色即停</text></g></svg>`
                }
              ],
              quickCheck:
                "濃度與 pH 速記：溶解度分母是「100 g 水」，W% 分母是「溶液總重」；算強鹼 pH 先算 [OH⁻] → pOH → 14 － pOH！"
            },
            standard: {
              focus: "精通溶解度曲線析出計量、密度與濃度互換及混合酸鹼剩餘 pH 計算",
              keyPoints: [
                {
                  heading: "溶解度曲線與降溫結晶計算",
                  content:
                    "溶解度 S 定義為定溫下每 100 g 水最多溶解之溶質克數。處理降溫析出題時，務必先從「飽和溶液總重」依比例 100 : S 拆解出「水的質量」與「原溶質質量」，再算出降溫後該份水最多能溶的溶質，兩者相減即為析出晶體重。",
                  formula: "飽和溶液 W% ＝ [S ÷ (100 ＋ S)] × 100%",
                  svgCaption: "溶解度曲線判讀：過飽和／飽和／未飽和區與 KNO₃ 降溫析出量 ΔS",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溶解度曲線與降溫析出示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u4-f5-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="66" y1="194" x2="318" y2="194" stroke="#334155" stroke-width="1.8"/><line x1="66" y1="32" x2="66" y2="194" stroke="#334155" stroke-width="1.8"/><path d="M66,178 Q170,158 232,102 T284,40" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M66,154 L292,148" fill="none" stroke="#16a34a" stroke-width="2.2"/><line x1="138" y1="194" x2="138" y2="159" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="256" y1="194" x2="256" y2="72" stroke="#94a3b8" stroke-dasharray="3 3"/><line x1="252" y1="72" x2="142" y2="72" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#g1u4-f5-arr)"/><line x1="138" y1="76" x2="138" y2="152" stroke="#e11d48" stroke-width="2.4" marker-end="url(#g1u4-f5-arr)"/><circle cx="256" cy="72" r="5" fill="#2563eb"/><circle cx="138" cy="72" r="4.5" fill="#e11d48"/><circle cx="138" cy="158" r="5" fill="#2563eb"/><rect x="330" y="38" width="132" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="66" y="26" text-anchor="middle" font-weight="700" fill="#334155">S (g/100g水)</text><text x="312" y="214" text-anchor="end" font-weight="700" fill="#334155">溫度 (°C)</text><text x="138" y="210" text-anchor="middle" fill="#475569">20°C</text><text x="256" y="210" text-anchor="middle" fill="#475569">60°C</text><text x="292" y="44" font-weight="700" fill="#1d4ed8">KNO₃</text><text x="294" y="144" font-weight="700" fill="#15803d">NaCl</text><text x="116" y="64" text-anchor="middle" font-weight="700" fill="#be123c">過飽和區</text><text x="200" y="64" text-anchor="middle" font-weight="600" fill="#be123c">降溫</text><text x="170" y="122" font-weight="700" fill="#be123c">析出 ΔS</text><text x="256" y="182" text-anchor="middle" fill="#475569">未飽和區</text><text x="396" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">三區域判讀</text><text x="340" y="88" font-weight="700" fill="#be123c">● 曲線上側：過飽和</text><text x="348" y="105" fill="#475569">不穩定→析出結晶</text><text x="340" y="130" font-weight="700" fill="#1d4ed8">● 曲線上：飽和溶液</text><text x="348" y="147" fill="#475569">達最大溶解度 S</text><text x="340" y="172" font-weight="700" fill="#0f766e">● 曲線下側：未飽和</text><text x="348" y="189" fill="#475569">仍可繼續溶解溶質</text></g></svg>`
                },
                {
                  heading: "重量百分率（W%）與體積莫耳濃度（CM）換算",
                  content:
                    "已知市售試劑的密度 d（g/cm³）、重量百分率 W%（純數值如 98）與溶質分子量 M，取 1 L（1000 cm³）溶液總重為 1000d g，其中溶質重 1000d × (W%/100) ＝ 10d·W% g，除以 M 即得 CM。",
                  formula: "CM ＝ (10 × d × W%) ÷ M",
                  svgCaption: "由 1 L 溶液出發四步推導 W%、密度 d 與體積莫耳濃度 CM 換算",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="重量百分率與體積莫耳濃度換算流程圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u4-f6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="68" width="90" height="64" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><rect x="138" y="68" width="94" height="64" rx="8" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/><rect x="262" y="68" width="94" height="64" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.8"/><rect x="386" y="68" width="76" height="64" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.8"/><line x1="110" y1="100" x2="134" y2="100" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u4-f6-arr)"/><line x1="234" y1="100" x2="258" y2="100" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u4-f6-arr)"/><line x1="358" y1="100" x2="382" y2="100" stroke="#2563eb" stroke-width="2" marker-end="url(#g1u4-f6-arr)"/><text x="63" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#1d4ed8">取 1 L 溶液</text><text x="63" y="114" text-anchor="middle" font-size="11" fill="#3b82f6">1000 cm³</text><text x="185" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#0f766e">溶液總重</text><text x="185" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0d9488">1000d g</text><text x="309" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">溶質質量</text><text x="309" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">10·d·W% g</text><text x="424" y="94" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">CM (M)</text><text x="424" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#db2777">10d·W%/M</text><g class="svg-anno" text-anchor="middle"><text x="122" y="54" font-size="11" font-weight="700" fill="#0f766e">× 密度 d</text><text x="246" y="54" font-size="11" font-weight="700" fill="#b45309">× W%/100</text><text x="370" y="54" font-size="11" font-weight="700" fill="#be185d">÷ M</text><rect x="28" y="156" width="424" height="56" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="178" font-size="12" font-weight="700" fill="#0f172a">實戰範例：濃硫酸 98%、d ＝ 1.84 g/cm³、M ＝ 98</text><text x="240" y="200" font-size="11.5" fill="#1d4ed8">CM ＝ (10 × 1.84 × 98) ÷ 98 ＝ 18.4 M（切記 W% 直接代 98，勿代 0.98）</text></g></svg>`
                },
                {
                  heading: "常見沉澱規則快速判斷",
                  content:
                    "鉀、鈉、銨鹽（K⁺、Na⁺、NH₄⁺）與硝酸鹽（NO₃⁻）幾乎全溶；氯化物（Cl⁻）遇 Ag⁺、Pb²⁺、Hg₂²⁺ 沉澱；硫酸鹽（SO₄²⁻）遇 Ba²⁺、Pb²⁺、Sr²⁺、Ca²⁺ 難溶或微溶；碳酸鹽（CO₃²⁻）除鹼金屬與 NH₄⁺ 外多為沉澱。",
                  formula: "必背白沉澱：AgCl、BaSO₄、CaCO₃ ｜ 黃沉澱：AgI、PbI₂",
                  svgCaption: "高一核心沉澱規則快查表：一眼區分全溶離子與常見沉澱物",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="常見離子沉澱規則矩陣圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="28" y="34" width="424" height="156" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g stroke="#e2e8f0" stroke-width="1.2"><line x1="148" y1="34" x2="148" y2="190"/><line x1="250" y1="34" x2="250" y2="190"/><line x1="352" y1="34" x2="352" y2="190"/><line x1="28" y1="68" x2="452" y2="68"/><line x1="28" y1="108" x2="452" y2="108"/><line x1="28" y1="148" x2="452" y2="148"/></g><g text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a"><text x="88" y="56">陽 ＼ 陰</text><text x="199" y="56">Cl⁻</text><text x="301" y="56">SO₄²⁻</text><text x="402" y="56">CO₃²⁻</text><text x="88" y="92">K⁺/Na⁺/NH₄⁺</text><text x="88" y="132">Ag⁺</text><text x="88" y="172">Ba²⁺ / Ca²⁺</text></g><g text-anchor="middle" font-size="11.5" font-weight="700"><rect x="166" y="76" width="66" height="22" rx="5" fill="#dcfce7"/><text x="199" y="91" fill="#15803d">全溶</text><rect x="268" y="76" width="66" height="22" rx="5" fill="#dcfce7"/><text x="301" y="91" fill="#15803d">全溶</text><rect x="369" y="76" width="66" height="22" rx="5" fill="#dcfce7"/><text x="402" y="91" fill="#15803d">全溶</text><rect x="160" y="116" width="78" height="22" rx="5" fill="#fee2e2" stroke="#f87171"/><text x="199" y="131" fill="#b91c1c">AgCl ↓白</text><rect x="264" y="116" width="74" height="22" rx="5" fill="#fef3c7"/><text x="301" y="131" fill="#b45309">微溶</text><rect x="364" y="116" width="76" height="22" rx="5" fill="#fee2e2" stroke="#f87171"/><text x="402" y="131" fill="#b91c1c">Ag₂CO₃↓</text><rect x="166" y="156" width="66" height="22" rx="5" fill="#dcfce7"/><text x="199" y="171" fill="#15803d">易溶</text><rect x="258" y="156" width="86" height="22" rx="5" fill="#fee2e2" stroke="#f87171"/><text x="301" y="171" fill="#b91c1c">BaSO₄ ↓白</text><rect x="360" y="156" width="84" height="22" rx="5" fill="#fee2e2" stroke="#f87171"/><text x="402" y="171" fill="#b91c1c">CaCO₃ ↓白</text></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="240" y="214" font-weight="600" fill="#334155">口訣：鉀鈉銨硝全溶；Cl⁻ 怕銀鉛亞汞；SO₄²⁻ 怕鋇鉛鍶鈣；AgI／PbI₂ 為黃沉澱</text></g></svg>`
                },
                {
                  heading: "強酸與強鹼非等當量混合 pH 計量",
                  content:
                    "先分別算出 n(H⁺) 與 n(OH⁻)（常用 mmol ＝ M × mL 簡化計算），相減求過量離子莫耳數，再除以「混合後總體積」得剩餘 [H⁺] 或 [OH⁻]，最後取負對數換算出 pH。",
                  formula: "剩餘 [H⁺] ＝ [n(H⁺) － n(OH⁻)] ÷ (V酸 ＋ V鹼)",
                  svgCaption: "強酸強鹼非等當量混合：先扣抵生成水，再由過量離子除以總體積求 pH",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="強酸強鹼混合過量pH計算圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="108" y="48" width="90" height="28" rx="4" fill="#94a3b8"/><rect x="198" y="48" width="180" height="28" rx="4" fill="#e11d48"/><rect x="108" y="94" width="90" height="28" rx="4" fill="#2563eb"/><line x1="198" y1="40" x2="198" y2="132" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="4 3"/><rect x="30" y="150" width="420" height="66" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11.5"><text x="98" y="66" text-anchor="end" font-weight="700" fill="#be123c">n(H⁺) 15</text><text x="98" y="112" text-anchor="end" font-weight="700" fill="#1d4ed8">n(OH⁻) 5</text><text x="153" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">中和 5</text><text x="288" y="66" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">過量 H⁺ ＝ 10 mmol</text><text x="153" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">耗盡 5</text><text x="288" y="112" text-anchor="middle" font-size="11" fill="#475569">單位：mmol（＝ M × mL）</text><text x="240" y="174" text-anchor="middle" font-weight="700" fill="#0f172a">範例：50 mL 0.3 M HCl ＋ 50 mL 0.1 M NaOH（總體積 ＝ 100 mL）</text><text x="240" y="198" text-anchor="middle" font-weight="700" fill="#be123c">剩餘 [H⁺] ＝ (15 − 5) ÷ 100 ＝ 0.10 M ⇒ pH ＝ 1.0</text></g></svg>`
                }
              ],
              examTrend:
                "學測高度偏好「飲用水／食安 ppm 檢測與莫耳濃度換算」、「市售濃酸標示換算」、「溶解度曲線圖表判讀」以及結合環境水質酸鹼滴定的實作情境題。"
            },
            advanced: {
              focus: "延伸至布忍斯特－洛瑞質子酸鹼理論、極稀強酸 pH 精算與溫度對 Kw 的影響",
              keyPoints: [
                {
                  heading: "溫度對水的解離常數（Kw）與中性 pH 之影響",
                  content:
                    "水的自身解離 H₂O(l) ⇌ H⁺(aq) ＋ OH⁻(aq) 為「吸熱反應」。溫度升高時，平衡向右移動，Kw 增大（如 100°C 時 Kw ≈ 10⁻¹²），此時純水 [H⁺] ＝ [OH⁻] ≈ 10⁻⁶ M，pH ＝ 6 但仍為「中性」！判斷酸鹼性本質須比較 [H⁺] 與 [OH⁻]，而非死背 pH ＝ 7。",
                  formula: "中性定義：[H⁺] ＝ [OH⁻]（僅在 25°C 時等價於 pH ＝ 7）",
                  isExtended: false,
                  svgCaption: "純水升溫至 100°C 時 Kw 增為 10⁻¹²、pH 降為 6，但 [H⁺]＝[OH⁻] 恆中性",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="溫度升高對Kw與純水中性pH影響對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="40" width="204" height="134" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><rect x="252" y="40" width="204" height="134" rx="8" fill="#ffffff" stroke="#ea580c" stroke-width="1.6"/><g><line x1="66" y1="116" x2="186" y2="116" stroke="#334155" stroke-width="3"/><polygon points="126,116 116,138 136,138" fill="#0d9488"/><rect x="64" y="88" width="44" height="24" rx="5" fill="#fee2e2" stroke="#e11d48"/><rect x="144" y="88" width="44" height="24" rx="5" fill="#dbeafe" stroke="#2563eb"/><text x="86" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">10⁻⁷</text><text x="166" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">10⁻⁷</text></g><g><line x1="294" y1="116" x2="414" y2="116" stroke="#334155" stroke-width="3"/><polygon points="354,116 344,138 364,138" fill="#ea580c"/><rect x="292" y="84" width="44" height="28" rx="5" fill="#fca5a5" stroke="#dc2626"/><rect x="372" y="84" width="44" height="28" rx="5" fill="#93c5fd" stroke="#1d4ed8"/><text x="314" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">10⁻⁶</text><text x="394" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">10⁻⁶</text></g><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="126" y="30" font-size="12.5" font-weight="700" fill="#0f766e">25°C 純水（Kw ＝ 10⁻¹⁴）</text><text x="354" y="30" font-size="12.5" font-weight="700" fill="#c2410c">100°C 純水（Kw ≈ 10⁻¹²）</text><text x="86" y="76" font-size="11" fill="#be123c">[H⁺]</text><text x="166" y="76" font-size="11" fill="#1d4ed8">[OH⁻]</text><text x="314" y="74" font-size="11" fill="#be123c">[H⁺] 變大</text><text x="394" y="74" font-size="11" fill="#1d4ed8">[OH⁻] 變大</text><text x="126" y="162" font-weight="700" fill="#0f766e">pH ＝ 7（中性）</text><text x="354" y="162" font-weight="700" fill="#c2410c">pH ＝ 6（依然中性！）</text><rect x="36" y="186" width="408" height="34" rx="6" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="207" font-weight="700" fill="#0f172a">水解離為吸熱反應：升溫 Kw 增大，但 [H⁺] ＝ [OH⁻] 故永為中性</text></g></svg>`
                },
                {
                  heading: "布忍斯特－洛瑞（Brønsted-Lowry）質子酸鹼理論",
                  content:
                    "突破阿瑞尼斯僅限水溶液的限制：凡能「給出質子（H⁺）」者稱質子酸，能「接受質子（H⁺）」者稱質子鹼。兩者相差一個 H⁺ 構成「共軛酸鹼對」；如 HCO₃⁻、H₂O 既可給又可收質子，稱兩性物質。",
                  formula: "酸₁ ＋ 鹼₂ ⇌ 鹼₁(共軛鹼) ＋ 酸₂(共軛酸)",
                  isExtended: true,
                  svgCaption: "質子轉移與共軛酸鹼對配對：酸失 H⁺ 成共軛鹼、鹼得 H⁺ 成共軛酸",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="布忍斯特洛瑞質子轉移與共軛酸鹼對示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u4-f10-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="22" y="88" width="96" height="44" rx="8" fill="#fee2e2" stroke="#e11d48" stroke-width="1.8"/><rect x="148" y="88" width="70" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="262" y="88" width="96" height="44" rx="8" fill="#fff1f2" stroke="#fb7185" stroke-width="1.8"/><rect x="388" y="88" width="70" height="44" rx="8" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.8"/><text x="70" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#9f1239">CH₃COOH</text><text x="133" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#475569">＋</text><text x="183" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">H₂O</text><text x="240" y="115" text-anchor="middle" font-size="16" font-weight="700" fill="#334155">⇌</text><text x="310" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#be123c">CH₃COO⁻</text><text x="373" y="115" text-anchor="middle" font-size="14" font-weight="700" fill="#475569">＋</text><text x="423" y="114" text-anchor="middle" font-size="13" font-weight="700" fill="#1d4ed8">H₃O⁺</text><path d="M74,84 Q128,44 178,82" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#g1u4-f10-arr)"/><path d="M70,136 L70,164 L310,164 L310,136" fill="none" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4 2"/><path d="M183,136 L183,190 L423,190 L423,136" fill="none" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 2"/><g class="svg-anno" text-anchor="middle" font-size="11"><text x="128" y="46" font-size="12" font-weight="700" fill="#be123c">轉移質子 H⁺</text><text x="70" y="76" font-weight="700" fill="#be123c">質子酸₁</text><text x="183" y="76" font-weight="700" fill="#1d4ed8">質子鹼₂</text><text x="310" y="76" font-weight="700" fill="#be123c">共軛鹼₁</text><text x="423" y="76" font-weight="700" fill="#1d4ed8">共軛酸₂</text><text x="190" y="158" font-weight="700" fill="#be123c">共軛酸鹼對 1（相差 1 個 H⁺）</text><text x="304" y="208" font-weight="700" fill="#1d4ed8">共軛酸鹼對 2（相差 1 個 H⁺）</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "極稀強酸水溶液的 pH 計算（不可忽略水的解離）",
                  content:
                    "當強酸濃度低至 10⁻⁷～10⁻⁸ M 時，不可直接寫 pH ＝ -log(C酸)，否則會算出 pH ＝ 8（強酸變鹼性的荒謬結果）。必須聯立水的自身解離平衡 (C酸 ＋ x) · x ＝ Kw 解一元二次方程式。例如 1.0 × 10⁻⁸ M HCl 在 25°C 下，[H⁺] ≈ 1.05 × 10⁻⁷ M，pH ≈ 6.98（仍略小於 7）。",
                  formula: "(C酸 ＋ x) · x ＝ 1.0 × 10⁻¹⁴ ｜ 25°C 強酸不論如何稀釋，pH 恆 ＜ 7",
                  svgCaption: "強酸無限稀釋 pH 漸近線：受水解離限制恆小於 7，絕不變鹼性",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="極稀強酸pH漸近曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="66" y1="194" x2="438" y2="194" stroke="#334155" stroke-width="1.8"/><line x1="66" y1="36" x2="66" y2="194" stroke="#334155" stroke-width="1.8"/><line x1="66" y1="88" x2="438" y2="88" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="6 4"/><line x1="110" y1="184" x2="390" y2="54" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 4"/><path d="M110,184 L290,104 Q326,90 364,89.5 L426,89.2" fill="none" stroke="#2563eb" stroke-width="2.8"/><circle cx="364" cy="90" r="4.5" fill="#2563eb"/><circle cx="364" cy="66" r="4.5" fill="#e11d48"/><g class="svg-anno" font-size="11"><text x="58" y="30" text-anchor="middle" font-weight="700" fill="#334155">pH</text><text x="56" y="92" text-anchor="end" font-weight="700" fill="#15803d">7.0</text><text x="56" y="186" text-anchor="end" fill="#475569">2.0</text><text x="110" y="212" text-anchor="middle" fill="#475569">10⁻²</text><text x="236" y="212" text-anchor="middle" fill="#475569">10⁻⁵</text><text x="364" y="212" text-anchor="middle" font-weight="700" fill="#1d4ed8">10⁻⁸ M</text><text x="442" y="184" text-anchor="end" fill="#475569">[HCl] 稀釋 →</text><text x="292" y="54" font-weight="700" fill="#be123c">✕ 誤算 pH＝8（忽略水解離）</text><text x="356" y="114" text-anchor="middle" font-weight="700" fill="#1d4ed8">正確：10⁻⁸ M → pH ≈ 6.98</text><text x="356" y="132" text-anchor="middle" fill="#15803d">漸近線 pH ＝ 7（強酸恆小於 7）</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "鹽類水溶液的酸鹼性預判（鹽類水解）",
                  content:
                    "酸鹼達當量點中和後，溶液不一定呈中性！強酸強鹼鹽（NaCl）呈中性；弱酸強鹼鹽（CH₃COONa、Na₂CO₃）因陰離子水解產生 OH⁻ 呈鹼性（滴定選酚酞）；強酸弱鹼鹽（NH₄Cl）因陽離子水解產生 H⁺ 呈酸性（滴定選甲基紅／甲基橙）。",
                  formula: "CH₃COO⁻ ＋ H₂O ⇌ CH₃COOH ＋ OH⁻（鹼性）｜ NH₄⁺ ＋ H₂O ⇌ NH₃ ＋ H₃O⁺（酸性）"
                }
              ]
            }
          },
          confusions: [
            {
              title: "溶解度（S）vs. 飽和溶液重量百分率（W%）",
              compareTable: {
                headers: ["比較項目", "溶解度（S）", "重量百分率濃度（W%）"],
                rows: [
                  ["定義基準（分母）", "每 100 g「溶劑（水）」", "每 100 g「溶液（溶質＋溶劑）」"],
                  ["單位寫法", "g / 100 g 水", "%（無因次百分比）"],
                  ["飽和溶液數值換算", "若 S ＝ 25 g / 100 g 水", "W% ＝ 25 ÷ (100 ＋ 25) × 100% ＝ 20%"],
                  ["常見陷阱", "取 200 g 飽和溶液直接當作含 200 g 水", "未把 S 加進分母，誤把 25 g/100 g 水寫成 25%"]
                ]
              },
              trapAlert:
                "遇到「取某溫度飽和溶液 m 克降溫析出結晶」時，切忌把 m 克直接當成水的質量！一定要先用 (100 ＋ S) 做總份數比例拆出溶劑與溶質。"
            },
            {
              title: "強弱電解質 vs. 溶解度大小（兩者無必然關係！）",
              compareTable: {
                headers: ["物質實例", "對水溶解度", "在水中的解離程度", "電解質分類"],
                rows: [
                  ["NaCl、HCl、NaOH", "極易溶", "幾乎 100% 完全解離", "強電解質"],
                  ["BaSO₄、CaCO₃、AgCl", "極難溶", "已溶解的極微量幾乎 100% 解離", "強電解質（常被誤認弱！）"],
                  ["CH₃COOH、NH₃", "極易溶（互溶）", "僅小部分解離（＜ 5%）", "弱電解質（常被誤認強！）"],
                  ["蔗糖、乙醇、尿素", "極易溶", "以分子存在，不解離出離子", "非電解質"]
                ]
              },
              trapAlert:
                "「強、弱電解質」看的是「溶解於水的部分解離百分比」，與「溶解度大小」完全是兩回事！BaSO₄ 難溶但是強電解質；醋酸與氨氣極易溶但是弱電解質。"
            },
            {
              title: "酸鹼稀釋與升溫對 pH 的迷思",
              compareTable: {
                headers: ["操作情境", "常見錯誤直覺", "正確化學結論"],
                rows: [
                  ["25°C 下將 pH＝5 的 HCl 稀釋 1000 倍", "pH ＝ 5 ＋ 3 ＝ 8（變鹼性）", "計入水的解離，pH 趨近但恆小於 7（約 6.96）"],
                  ["將純水由 25°C 加熱至 80°C", "pH 降為約 6.3，純水變酸性", "Kw 變大但 [H⁺] 仍等於 [OH⁻]，純水永遠呈中性"],
                  ["相同濃度的 0.1 M HCl 與 0.1 M CH₃COOH", "耗用相同體積 NaOH 代表兩者 pH 相同", "中和耗鹼量相同（皆單質子酸），但 HCl 初始 pH 遠低於醋酸"]
                ]
              },
              trapAlert:
                "判斷中性請永遠檢查「[H⁺] ＝ [OH⁻]」，且「強酸稀釋永遠不會變鹼性，強鹼稀釋永遠不會變酸性」！"
            }
          ],
          questions: [
            {
              id: "g1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "濃度稀釋基礎",
              stem: "實驗室欲將 6.0 M 鹽酸稀釋配製成 0.50 M 鹽酸 300 mL，則需量取原 6.0 M 鹽酸多少毫升？",
              options: [
                { label: "A", text: "15 mL" },
                { label: "B", text: "25 mL" },
                { label: "C", text: "50 mL" },
                { label: "D", text: "75 mL" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：稀釋前後溶質莫耳數不變，適用稀釋公式 C₁V₁ ＝ C₂V₂。",
                  "步驟 2：代入數值：6.0 × V₁ ＝ 0.50 × 300 ＝ 150。",
                  "步驟 3：解得 V₁ ＝ 150 ÷ 6.0 ＝ 25 mL。"
                ],
                conceptBasis: "溶液稀釋定律：C₁V₁ ＝ C₂V₂（溶質莫耳數守恆）。",
                optionAnalysis: {
                  A: "錯誤原因：15 mL × 6.0 M ＝ 90 mmol，配成 300 mL 後濃度僅 0.30 M。",
                  B: "正確原因：25 mL × 6.0 M ＝ 150 mmol，恰好等於 0.50 M × 300 mL。",
                  C: "錯誤原因：50 mL × 6.0 M ＝ 300 mmol，配成 300 mL 後濃度為 1.0 M（為目標兩倍）。",
                  D: "錯誤原因：75 mL × 6.0 M ＝ 450 mmol，配成 300 mL 後濃度為 1.5 M。"
                }
              }
            },
            {
              id: "g1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "淨離子式基礎",
              stem: "將氯化鋇水溶液（BaCl₂(aq)）與硫酸鈉水溶液（Na₂SO₄(aq)）混合後產生白色沉澱。此反應的淨離子反應式應為何？",
              options: [
                { label: "A", text: "Na⁺(aq) ＋ Cl⁻(aq) → NaCl(s)" },
                { label: "B", text: "Ba²⁺(aq) ＋ SO₄²⁻(aq) → BaSO₄(s)" },
                { label: "C", text: "BaCl₂(aq) ＋ SO₄²⁻(aq) → BaSO₄(s) ＋ 2Cl⁻(aq)" },
                { label: "D", text: "Ba⁺(aq) ＋ SO₄⁻(aq) → BaSO₄(s)" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：寫出全反應式：BaCl₂(aq) ＋ Na₂SO₄(aq) → BaSO₄(s) ＋ 2NaCl(aq)。",
                  "步驟 2：將可溶性強電解質拆成離子：Ba²⁺ ＋ 2Cl⁻ ＋ 2Na⁺ ＋ SO₄²⁻ → BaSO₄(s) ＋ 2Na⁺ ＋ 2Cl⁻。",
                  "步驟 3：消去兩側相同的旁觀離子 Na⁺ 與 Cl⁻，得淨離子式：Ba²⁺(aq) ＋ SO₄²⁻(aq) → BaSO₄(s)。"
                ],
                conceptBasis: "沉澱規則與淨離子反應式書寫規範。",
                optionAnalysis: {
                  A: "錯誤原因：NaCl 易溶於水，不會產生沉澱；Na⁺ 與 Cl⁻ 為旁觀離子。",
                  B: "正確原因：精準呈現生成白色難溶鹽 BaSO₄ 的實際參與離子與正確電荷。",
                  C: "錯誤原因：可溶性強電解質 BaCl₂(aq) 必須拆解為 Ba²⁺ 與 2Cl⁻，且應消去旁觀離子 Cl⁻。",
                  D: "錯誤原因：鋇屬第 2 族應為 Ba²⁺，硫酸根為 SO₄²⁻，兩者電荷數皆寫錯。"
                }
              }
            },
            {
              id: "g1-2-u1-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "pH 計算基礎",
              stem: "在 25°C 下，將 0.0050 mol 固體氫氧化鈣（Ca(OH)₂，視為完全解離）溶於水配成 1.0 L 水溶液，則該溶液的 pH 值為多少？",
              options: [
                { label: "A", text: "2" },
                { label: "B", text: "11.7" },
                { label: "C", text: "12" },
                { label: "D", text: "12.3" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算氫氧化鈣濃度：[Ca(OH)₂] ＝ 0.0050 mol ÷ 1.0 L ＝ 0.0050 M。",
                  "步驟 2：每 1 mol Ca(OH)₂ 完全解離產生 2 mol OH⁻，故 [OH⁻] ＝ 2 × 0.0050 ＝ 0.010 ＝ 10⁻² M。",
                  "步驟 3：計算 pOH ＝ -log(10⁻²) ＝ 2；在 25°C 下 pH ＝ 14 － pOH ＝ 14 － 2 ＝ 12。"
                ],
                conceptBasis: "二元強鹼完全解離計算 [OH⁻] 及 25°C 下 pH ＋ pOH ＝ 14。",
                optionAnalysis: {
                  A: "錯誤原因：2 是 pOH 的數值，誤將鹼性溶液的 pOH 當成 pH。",
                  B: "錯誤原因：忘記 Ca(OH)₂ 為二元鹼須乘以 2（誤算 [OH⁻] ＝ 0.0050 M → pOH ＝ 2.3 → pH ＝ 11.7）。",
                  C: "正確原因：[OH⁻] ＝ 2 × 0.0050 ＝ 10⁻² M，pOH ＝ 2，故 pH ＝ 14 － 2 ＝ 12。",
                  D: "錯誤原因：誤將 2 × 0.0050 錯算為 0.020 M（pOH ＝ 1.7），進而得出 pH ＝ 14 － 1.7 ＝ 12.3。"
                }
              }
            },
            {
              id: "g1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "溶解度曲線計算",
              stem: "硝酸鉀（KNO₃）在 60°C 時的溶解度為 110 g / 100 g 水，在 20°C 時的溶解度為 30 g / 100 g 水。今取 60°C 的 KNO₃ 飽和溶液 420 g，冷卻至 20°C（水分不蒸發），則最多可析出多少克 KNO₃ 晶體？",
              options: [
                { label: "A", text: "80 g" },
                { label: "B", text: "160 g" },
                { label: "C", text: "220 g" },
                { label: "D", text: "336 g" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：60°C 時每 100 g 水配 110 g KNO₃，構成 100 ＋ 110 ＝ 210 g 飽和溶液。",
                  "步驟 2：題目取 420 g 飽和溶液（恰為 2 倍），故其中含水 200 g、含 KNO₃ 220 g。",
                  "步驟 3：降溫至 20°C 時，每 100 g 水最多溶 30 g，故 200 g 水最多可溶 2 × 30 ＝ 60 g KNO₃。",
                  "步驟 4：析出晶體質量 ＝ 220 － 60 ＝ 160 g。"
                ],
                conceptBasis: "飽和溶液總重拆分（水重 vs. 溶質重）與降溫結晶計量。",
                optionAnalysis: {
                  A: "錯誤原因：80 g 是每「100 g 水（即 210 g 飽和溶液）」的析出量，忘記乘以 2 倍。",
                  B: "正確原因：420 g 飽和溶液含 200 g 水與 220 g 溶質，20°C 時僅能溶 60 g，析出 220 － 60 ＝ 160 g。",
                  C: "錯誤原因：220 g 為原溶液內所有的 KNO₃ 總質量，未扣除 20°C 仍溶解於水中的 60 g。",
                  D: "錯誤原因：誤將 420 g 飽和溶液直接當成 420 g 水計算（4.2 × 80 ＝ 336 g），掉入溶解度分母陷阱。"
                }
              }
            },
            {
              id: "g1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考必考換算",
              stem: "一瓶市售濃硫酸試劑瓶標示：重量百分率濃度 98%、密度 1.80 g/cm³（已知 H₂SO₄ 分子量 ＝ 98）。此瓶濃硫酸的體積莫耳濃度為多少 M？",
              options: [
                { label: "A", text: "9.0 M" },
                { label: "B", text: "10.0 M" },
                { label: "C", text: "18.0 M" },
                { label: "D", text: "36.0 M" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：假設取 1.0 L（1000 cm³）濃硫酸溶液，溶液總質量 ＝ 1000 cm³ × 1.80 g/cm³ ＝ 1800 g。",
                  "步驟 2：其中含純 H₂SO₄ 質量 ＝ 1800 × 98% ＝ 1764 g。",
                  "步驟 3：換算為莫耳數：n ＝ 1764 ÷ 98 ＝ 18.0 mol，故 CM ＝ 18.0 mol ÷ 1.0 L ＝ 18.0 M（亦可用公式 CM ＝ 10 × 1.80 × 98 ÷ 98 ＝ 18.0 M）。"
                ],
                conceptBasis: "重量百分率濃度與體積莫耳濃度換算：CM ＝ (10 × d × W%) ÷ M。",
                optionAnalysis: {
                  A: "錯誤原因：誤將濃度除以 2（可能是將 H₂SO₄ 的 2 個 H⁺ 誤用於求分子濃度）。",
                  B: "錯誤原因：忘記乘上溶液密度 1.80 g/cm³（誤當作 1.0 g/cm³ 算得 10.0 M）。",
                  C: "正確原因：CM ＝ (10 × 1.80 × 98) ÷ 98 ＝ 18.0 M，與常見市售濃硫酸濃度 18 M 完全一致。",
                  D: "錯誤原因：36.0 是氫離子當量濃度（N），而非 H₂SO₄ 的體積莫耳濃度（M）。"
                }
              }
            },
            {
              id: "g1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "酸鹼混合計量",
              stem: "在 25°C 下，將 0.20 M 鹽酸（HCl）60 mL 與 0.10 M 氫氧化鈉（NaOH）40 mL 充分混合（假設體積具加成性），混合後溶液的 pH 值最接近下列何者？（已知 log 2 ≈ 0.30）",
              options: [
                { label: "A", text: "0.90" },
                { label: "B", text: "1.10" },
                { label: "C", text: "1.70" },
                { label: "D", text: "2.00" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算酸、鹼莫耳數：n(H⁺) ＝ 0.20 M × 60 mL ＝ 12.0 mmol；n(OH⁻) ＝ 0.10 M × 40 mL ＝ 4.0 mmol。",
                  "步驟 2：中和後 H⁺ 過量，剩餘 n(H⁺) ＝ 12.0 － 4.0 ＝ 8.0 mmol。",
                  "步驟 3：混合總體積 V ＝ 60 ＋ 40 ＝ 100 mL，故剩餘 [H⁺] ＝ 8.0 mmol ÷ 100 mL ＝ 0.080 ＝ 8.0 × 10⁻² M。",
                  "步驟 4：pH ＝ -log(8 × 10⁻²) ＝ 2 － log 8 ＝ 2 － 3 log 2 ＝ 2 － 0.90 ＝ 1.10。"
                ],
                conceptBasis: "強酸與強鹼過量混合計量與對數 pH 換算。",
                optionAnalysis: {
                  A: "錯誤原因：誤將 3 log 2 ＝ 0.90 直接當成 pH，忘記用 2 減去 0.90。",
                  B: "正確原因：剩餘 [H⁺] ＝ 8.0 × 10⁻² M，pH ＝ 2 － 3(0.30) ＝ 1.10。",
                  C: "錯誤原因：誤將 HCl 濃度錯看為 0.10 M，算得剩餘 H⁺ ＝ 6.0 － 4.0 ＝ 2.0 mmol（[H⁺] ＝ 2.0 × 10⁻² M ⇒ pH ＝ 2 － 0.30 ＝ 1.70）。",
                  D: "錯誤原因：2.00 對應 [H⁺] ＝ 1.0 × 10⁻² M，忽略了係數 8 對 pH 的扣減。"
                }
              }
            },
            {
              id: "g1-2-u1-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測水質素養",
              stem: "台灣飲用水水質標準規定，水中氟離子（F⁻，原子量 ＝ 19）最大限值為 0.80 ppm（稀水溶液可視為 1 ppm ＝ 1 mg/L）。某社區抽驗 500 mL 飲用水樣本，檢出含 F⁻ 共 1.5 × 10⁻⁵ mol。關於此水樣的分析，下列何者正確？",
              options: [
                { label: "A", text: "樣本中 F⁻ 濃度為 0.285 ppm，符合飲用水標準" },
                { label: "B", text: "樣本中 F⁻ 濃度為 0.57 ppm，符合飲用水標準" },
                { label: "C", text: "樣本中 F⁻ 濃度為 1.14 ppm，超過飲用水標準" },
                { label: "D", text: "樣本中 F⁻ 的體積莫耳濃度為 1.5 × 10⁻⁵ M" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：計算 500 mL 樣本中 F⁻ 的質量：m ＝ (1.5 × 10⁻⁵ mol) × 19 g/mol ＝ 2.85 × 10⁻⁴ g ＝ 0.285 mg。",
                  "步驟 2：換算為每公升（1000 mL）含量（mg/L，即 ppm）：0.285 mg ÷ 0.50 L ＝ 0.57 mg/L ＝ 0.57 ppm。",
                  "步驟 3：0.57 ppm ＜ 0.80 ppm，符合台灣飲用水標準；其體積莫耳濃度為 (1.5 × 10⁻⁵ mol) ÷ 0.50 L ＝ 3.0 × 10⁻⁵ M。"
                ],
                conceptBasis: "ppm（mg/L）與莫耳數、體積莫耳濃度間的多步單位換算。",
                optionAnalysis: {
                  A: "錯誤原因：0.285 mg 是 500 mL 內的含量，忘記除以 0.50 L 換算成每公升含量（ppm）。",
                  B: "正確原因：0.285 mg ÷ 0.50 L ＝ 0.57 ppm，低於 0.80 ppm 上限，符合標準。",
                  C: "錯誤原因：將 500 mL 換算成 1 L 時誤乘兩次 2（0.285 × 4 ＝ 1.14 ppm），導致誤判超標。",
                  D: "錯誤原因：1.5 × 10⁻⁵ mol 溶於 0.50 L 中，體積莫耳濃度應為 3.0 × 10⁻⁵ M，而非 1.5 × 10⁻⁵ M。"
                }
              }
            },
            {
              id: "g1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 布忍斯特酸鹼",
              stem: "[超綱延伸] 在可逆反應 HCO₃⁻(aq) ＋ H₂O(l) ⇌ H₂CO₃(aq) ＋ OH⁻(aq) 中，依據布忍斯特－洛瑞（Brønsted-Lowry）酸鹼質子理論，下列敘述何者正確？",
              options: [
                { label: "A", text: "HCO₃⁻ 在此反應扮演質子酸的角色，其共軛鹼為 H₂CO₃" },
                { label: "B", text: "H₂O 在此反應扮演質子酸的角色，OH⁻ 為其共軛鹼" },
                { label: "C", text: "此反應中 H₂CO₃ 與 OH⁻ 互為共軛酸鹼對" },
                { label: "D", text: "依據阿瑞尼斯定義，氣態 NH₃ 與氣態 HCl 反應亦屬典型的酸鹼中和" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：追蹤質子（H⁺）流向：正反應中 H₂O 失去 1 個 H⁺ 變為 OH⁻，故 H₂O 為質子酸、OH⁻ 為其共軛鹼。",
                  "步驟 2：HCO₃⁻ 接受 1 個 H⁺ 變為 H₂CO₃，故 HCO₃⁻ 為質子鹼、H₂CO₃ 為其共軛酸。",
                  "步驟 3：兩組共軛酸鹼對分別為（H₂O / OH⁻）與（H₂CO₃ / HCO₃⁻），每對恰差一個 H⁺。"
                ],
                conceptBasis: "布忍斯特－洛瑞質子轉移定義與共軛酸鹼對判別。",
                optionAnalysis: {
                  A: "錯誤原因：此反應中 HCO₃⁻ 是「接受」質子形成 H₂CO₃，故扮演質子鹼，而 H₂CO₃ 是其共軛酸。",
                  B: "正確原因：H₂O 釋出 H⁺ 給 HCO₃⁻ 而成為 OH⁻，故 H₂O 為酸、OH⁻ 為其共軛鹼。",
                  C: "錯誤原因：共軛酸鹼對僅能相差一個 H⁺，H₂CO₃ 與 OH⁻ 組成完全不同，並非共軛對。",
                  D: "錯誤原因：阿瑞尼斯酸鹼定義僅限於「水溶液」系統；無水氣相反應 NH₃(g) ＋ HCl(g) → NH₄Cl(s) 需用布忍斯特－洛瑞或路易斯理論解釋。"
                }
              }
            },
            {
              id: "g1-2-u1-q9",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 極稀強酸 pH",
              stem: "[超綱延伸] 在 25°C 下，配製 1.0 × 10⁻⁸ M 的極稀鹽酸（HCl）水溶液（已知 25°C 時 Kw ＝ 1.0 × 10⁻¹⁴），此溶液的 pH 值最接近下列哪一個數值？",
              options: [
                { label: "A", text: "8.00" },
                { label: "B", text: "7.00" },
                { label: "C", text: "6.98" },
                { label: "D", text: "6.00" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：極稀強酸不可忽略水的自身解離，否則會得出 pH ＝ 8（強酸呈鹼性）的謬誤。",
                  "步驟 2：設水在此溶液中共解離出 x M 的 H⁺ 與 x M 的 OH⁻，則 [H⁺] ＝ 10⁻⁸ ＋ x，[OH⁻] ＝ x。",
                  "步驟 3：代入 Kw ＝ (10⁻⁸ ＋ x)x ＝ 1.0 × 10⁻¹⁴，化為 x² ＋ 10⁻⁸x － 10⁻¹⁴ ＝ 0，解得 x ≈ 9.51 × 10⁻⁸ M。",
                  "步驟 4：總 [H⁺] ＝ 1.0 × 10⁻⁸ ＋ 9.51 × 10⁻⁸ ＝ 1.051 × 10⁻⁷ M，故 pH ＝ -log(1.051 × 10⁻⁷) ≈ 7 － 0.02 ＝ 6.98。"
                ],
                conceptBasis: "極稀強酸溶液中計入水自身解離平衡（Kw）與電荷守恆的精確 pH 計算。",
                optionAnalysis: {
                  A: "錯誤原因：直接套用 -log(10⁻⁸) ＝ 8.00 忽略了水自身的解離，強酸水溶液在 25°C 下絕不可能呈鹼性。",
                  B: "錯誤原因：7.00 為純水的中性 pH，加入 HCl 後 [H⁺] 必然略大於 10⁻⁷ M，pH 必略小於 7。",
                  C: "正確原因：聯立水的解離平衡算得總 [H⁺] ≈ 1.05 × 10⁻⁷ M，對應 pH ≈ 6.98。",
                  D: "錯誤原因：pH ＝ 6.00 對應 [H⁺] ＝ 1.0 × 10⁻⁶ M，遠大於本題酸濃度與水解離之和。"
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
          bookLabel: "必修化學",
          code: "一下 Ch2",
          title: "氧化還原反應",
          subtitle: "氧化數判別、氧化劑與還原劑、係數平衡與生活電池應用",
          examTags: ["學測必考", "108課綱核心", "氧化數平衡", "電池素養"],
          summary:
            "建立以電子轉移與氧化數變化為核心的氧化還原觀念，熟練氧化數特例判定、氧化劑／還原劑辨識與氧化數法平衡，並連結金屬置換、高爐煉鐵與生活電池（鋅銅、鉛蓄電池）運作原理。",
          lessons: {
            basic: {
              focus: "掌握氧化數判定規則、氧化還原反應識別及氧化劑／還原劑角色區分",
              keyPoints: [
                {
                  heading: "氧化與還原的現代定義",
                  content:
                    "「氧化」是指物質失去電子、氧化數上升的過程；「還原」是指物質得到電子、氧化數下降的過程。兩者必然同時發生，且失去電子總數必等於得到電子總數（得失電子守恆）。",
                  formula: "氧化：失 e⁻、氧化數 ↑ ｜ 還原：得 e⁻、氧化數 ↓",
                  svgCaption: "氧化數數線對照：向右上升為失電子氧化、向左下降為得電子還原",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氧化數升降與電子得失定義圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f1-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="g1u5-f1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="40" y1="118" x2="440" y2="118" stroke="#334155" stroke-width="2.5"/><g stroke="#334155" stroke-width="2"><line x1="66" y1="112" x2="66" y2="124"/><line x1="124" y1="112" x2="124" y2="124"/><line x1="182" y1="110" x2="182" y2="126"/><line x1="240" y1="112" x2="240" y2="124"/><line x1="298" y1="112" x2="298" y2="124"/><line x1="356" y1="112" x2="356" y2="124"/><line x1="414" y1="112" x2="414" y2="124"/></g><g text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b"><text x="66" y="142">−2</text><text x="124" y="142">−1</text><text x="182" y="142" fill="#0f172a">0</text><text x="240" y="142">+1</text><text x="298" y="142">+2</text><text x="356" y="142">+3</text><text x="414" y="142">+4</text></g><path d="M124,102 Q240,46 352,98" fill="none" stroke="#e11d48" stroke-width="2.8" marker-end="url(#g1u5-f1-arr1)"/><path d="M356,150 Q240,196 128,152" fill="none" stroke="#2563eb" stroke-width="2.8" marker-end="url(#g1u5-f1-arr2)"/><g class="svg-anno" text-anchor="middle"><text x="240" y="42" font-size="13" font-weight="700" fill="#be123c">氧化反應：氧化數上升 ↑（失去 e⁻ → 當還原劑）</text><text x="240" y="196" font-size="13" font-weight="700" fill="#1d4ed8">還原反應：氧化數下降 ↓（獲得 e⁻ → 當氧化劑）</text><text x="240" y="218" font-size="11" font-weight="600" fill="#475569">口訣：「升失氧（還原劑）、降得還（氧化劑）」；總失電子 ＝ 總得電子</text></g></svg>`
                },
                {
                  heading: "氧化數基本判定規則",
                  content:
                    "(1) 元素單質氧化數恆為 0（如 O₂、S₈、Fe）；(2) 單原子離子氧化數等於電荷；(3) 化合物各原子氧化數總和為 0，多原子離子總和等於離子電荷；(4) 化合物中 F 恆為 -1、鹼金屬 +1、鹼土金屬 +2；H 多為 +1（金屬氫化物如 NaH 為 -1）；O 多為 -2（過氧化物如 H₂O₂ 為 -1、OF₂ 中為 +2）。",
                  formula: "例：H₂SO₄ 中 2(+1) ＋ S ＋ 4(-2) ＝ 0 ⇒ S ＝ +6",
                  svgCaption: "氧化數必考特例整理：氧與氫在不同化合物中的價態變化",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氧化數判定規則與特例對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="26" width="212" height="106" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><rect x="248" y="26" width="212" height="106" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="20" y="146" width="440" height="72" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><g text-anchor="middle" font-size="12" font-weight="700"><rect x="34" y="64" width="56" height="26" rx="5" fill="#fee2e2"/><text x="62" y="81" fill="#9f1239">H₂O</text><rect x="98" y="64" width="56" height="26" rx="5" fill="#fef3c7"/><text x="126" y="81" fill="#92400e">H₂O₂</text><rect x="162" y="64" width="56" height="26" rx="5" fill="#ede9fe"/><text x="190" y="81" fill="#5b21b6">OF₂</text><rect x="266" y="60" width="76" height="24" rx="5" fill="#dbeafe"/><text x="304" y="76" fill="#1e3a8a">HCl / H₂O</text><rect x="364" y="60" width="80" height="24" rx="5" fill="#fef3c7"/><text x="404" y="76" fill="#92400e">NaH / CaH₂</text></g><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="126" y="48" font-size="12.5" font-weight="700" fill="#be123c">氧（O）氧化數特例</text><text x="62" y="112" font-weight="700" fill="#be123c">O ＝ −2</text><text x="126" y="112" font-weight="700" fill="#b45309">O ＝ −1</text><text x="190" y="112" font-weight="700" fill="#6d28d9">O ＝ +2</text><text x="354" y="48" font-size="12.5" font-weight="700" fill="#1d4ed8">氫（H）氧化數特例</text><text x="304" y="104" font-weight="700" fill="#1d4ed8">H ＝ +1</text><text x="304" y="122" font-size="10.5" fill="#475569">(一般化合物)</text><text x="404" y="104" font-weight="700" fill="#b45309">H ＝ −1</text><text x="404" y="122" font-size="10.5" fill="#475569">(金屬氫化物)</text><text x="240" y="172" font-size="12" font-weight="700" fill="#0f766e">優先順位鐵律：單質恆 0（S₈＝0）｜ 化合物中 F 恆 −1、1A 恆 +1、2A 恆 +2</text><text x="240" y="198" fill="#334155">計算範例：Cr₂O₇²⁻ → 2Cr ＋ 7(−2) ＝ −2 ⇒ Cr ＝ +6</text></g></svg>`
                },
                {
                  heading: "氧化劑與還原劑",
                  content:
                    "在反應中搶走他人電子、使對方被氧化，而「自身獲得電子被還原（氧化數下降）」的反應物稱為「氧化劑」；反之提供電子使對方被還原，而「自身失去電子被氧化（氧化數上升）」的反應物稱為「還原劑」。",
                  formula: "還原劑 → 失電子被氧化（升）｜ 氧化劑 → 得電子被還原（降）",
                  svgCaption: "還原劑提供電子被氧化、氧化劑接收電子被還原之雙向對應",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氧化劑與還原劑電子轉移角色示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker><marker id="g1u5-f3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="44" y="54" width="128" height="54" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/><rect x="308" y="54" width="128" height="54" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><rect x="44" y="150" width="128" height="46" rx="10" fill="#ffffff" stroke="#fb923c" stroke-width="1.6"/><rect x="308" y="150" width="128" height="46" rx="10" fill="#ffffff" stroke="#60a5fa" stroke-width="1.6"/><text x="108" y="86" text-anchor="middle" font-size="14" font-weight="800" fill="#c2410c">Zn (0)</text><text x="372" y="86" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">Cu²⁺ (+2)</text><text x="108" y="178" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">Zn²⁺ (+2)</text><text x="372" y="178" text-anchor="middle" font-size="13" font-weight="700" fill="#1e40af">Cu (0)</text><line x1="174" y1="81" x2="302" y2="81" stroke="#ea580c" stroke-width="3" marker-end="url(#g1u5-f3-arr1)"/><line x1="108" y1="110" x2="108" y2="144" stroke="#475569" stroke-width="2" marker-end="url(#g1u5-f3-arr2)"/><line x1="372" y1="110" x2="372" y2="144" stroke="#475569" stroke-width="2" marker-end="url(#g1u5-f3-arr2)"/><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="108" y="42" font-size="12.5" font-weight="700" fill="#c2410c">還原劑（給電子）</text><text x="372" y="42" font-size="12.5" font-weight="700" fill="#1d4ed8">氧化劑（搶電子）</text><text x="238" y="70" font-weight="700" fill="#ea580c">轉移 2e⁻ →</text><text x="192" y="132" font-size="11" fill="#c2410c">自身失 e⁻ 被氧化</text><text x="288" y="132" font-size="11" fill="#1d4ed8">自身得 e⁻ 被還原</text><text x="108" y="214" font-size="11" font-weight="600" fill="#475569">氧化產物</text><text x="372" y="214" font-size="11" font-weight="600" fill="#475569">還原產物</text></g></svg>`
                },
                {
                  heading: "非氧化還原反應的快速排除",
                  content:
                    "反應前後若所有元素的氧化數均無變化，則不屬於氧化還原反應。常見的非氧化還原反應包含：酸鹼中和、沉澱反應、一般熱分解（如 CaCO₃ → CaO ＋ CO₂）與酯化反應。",
                  formula: "CaCO₃(+2,+4,-2) → CaO(+2,-2) ＋ CO₂(+4,-2)（非氧化還原）",
                  svgCaption: "判定關鍵：檢查反應前後各元素氧化數是否發生實質改變",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氧化還原與非氧化還原反應判定對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="34" width="212" height="174" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/><rect x="248" y="34" width="212" height="174" rx="8" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/><text x="126" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Zn ＋ 2HCl → ZnCl₂ ＋ H₂</text><text x="354" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">CaCO₃ → CaO ＋ CO₂</text><rect x="38" y="114" width="176" height="44" rx="6" fill="#dcfce7"/><rect x="266" y="114" width="176" height="44" rx="6" fill="#f1f5f9"/><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="126" y="60" font-size="12.5" font-weight="700" fill="#15803d">✓ 屬於氧化還原反應</text><text x="354" y="60" font-size="12.5" font-weight="700" fill="#475569">✕ 非氧化還原反應</text><text x="126" y="132" font-weight="700" fill="#be123c">Zn：0 → +2（升）</text><text x="126" y="150" font-weight="700" fill="#1d4ed8">H：+1 → 0（降）</text><text x="354" y="132" font-weight="700" fill="#334155">Ca(+2)、C(+4)、O(−2)</text><text x="354" y="150" fill="#475569">反應前後全數零變化</text><text x="126" y="186" font-size="11" fill="#15803d">訣竅：有單質參與／生成多為氧化還原</text><text x="354" y="186" font-size="11" fill="#475569">酸鹼中和、沉澱、酯化皆非氧化還原</text></g></svg>`
                }
              ],
              quickCheck:
                "黃金六字口訣：「升失氧（還原劑）、降得還（氧化劑）」——氧化數上升 → 失去電子 → 被氧化 → 當還原劑！"
            },
            standard: {
              focus: "熟練氧化數法平衡反應式、自身氧化還原判別及鋅銅／鉛蓄電池原理",
              keyPoints: [
                {
                  heading: "自身氧化還原反應（歧化反應）",
                  content:
                    "同一反應物中的同種元素，部分氧化數上升、部分氧化數下降，該物質同時扮演氧化劑與還原劑。經典實例包括氯氣通入鹼液製漂白水（Cl₂ → Cl⁻ ＋ ClO⁻）與雙氧水催化分解（2H₂O₂ → 2H₂O ＋ O₂）。",
                  formula: "Cl₂(0) ＋ 2NaOH → NaCl(-1) ＋ NaClO(+1) ＋ H₂O",
                  svgCaption: "漂白水製備歧化反應：Cl₂ 同時升至 +1 與降至 −1，每 mol 轉移 1 mol e⁻",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="氯氣歧化反應雙線橋示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f5-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="g1u5-f5-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g font-size="14" font-weight="800" text-anchor="middle"><text x="64" y="124" fill="#0f172a">Cl₂</text><text x="134" y="124" fill="#475569">＋ 2NaOH →</text><text x="234" y="124" fill="#1d4ed8">NaCl</text><text x="272" y="124" fill="#475569">＋</text><text x="324" y="124" fill="#be123c">NaClO</text><text x="404" y="124" fill="#475569">＋ H₂O</text></g><g font-size="11.5" font-weight="700" text-anchor="middle"><text x="64" y="102" fill="#0f172a">(0)</text><text x="234" y="144" fill="#1d4ed8">(−1)</text><text x="324" y="102" fill="#be123c">(+1)</text></g><path d="M64,86 L64,52 L324,52 L324,84" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#g1u5-f5-arr1)"/><path d="M64,138 L64,174 L234,174 L234,152" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#g1u5-f5-arr2)"/><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="194" y="42" font-weight="700" fill="#be123c">半數 Cl 升 1 價：失 1e⁻（被氧化，當還原劑）</text><text x="149" y="192" font-weight="700" fill="#1d4ed8">半數 Cl 降 1 價：得 1e⁻（被還原，當氧化劑）</text><text x="240" y="218" font-size="11" fill="#475569">常考陷阱：每消耗 1 mol Cl₂ 僅轉移 1 mol 電子（非 2 mol！）</text></g></svg>`
                },
                {
                  heading: "氧化數法平衡步驟",
                  content:
                    "Step 1：標出氧化數有變化的元素；Step 2：算出一單位反應物的總升價與總降價；Step 3：取最小公倍數配平氧化劑與還原劑（或其產物）係數，使總升 ＝ 總降；Step 4：依原子守恆補平未變價之酸／鹼與水（注意像稀硝酸兼作氧化劑與成鹽酸的角色！）。",
                  formula: "3Cu ＋ 8HNO₃(稀) → 3Cu(NO₃)₂ ＋ 2NO ＋ 4H₂O",
                  svgCaption: "Cu 與稀 HNO₃ 雙線橋平衡圖：得失 6e⁻ 守恆並補齊未變價硝酸根",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="銅與稀硝酸氧化還原雙線橋平衡圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f6-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="g1u5-f6-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g font-size="13.5" font-weight="800" text-anchor="middle"><text x="54" y="122" fill="#be123c">3Cu</text><text x="90" y="122" fill="#475569">＋</text><text x="136" y="122" fill="#1d4ed8">8HNO₃</text><text x="184" y="122" fill="#334155">→</text><text x="250" y="122" fill="#be123c">3Cu(NO₃)₂</text><text x="312" y="122" fill="#475569">＋</text><text x="348" y="122" fill="#1d4ed8">2NO</text><text x="384" y="122" fill="#475569">＋</text><text x="424" y="122" fill="#334155">4H₂O</text></g><g font-size="11" font-weight="700" text-anchor="middle"><text x="54" y="102" fill="#be123c">(0)</text><text x="236" y="102" fill="#be123c">(+2)</text><text x="136" y="142" fill="#1d4ed8">N(+5)</text><text x="348" y="142" fill="#1d4ed8">N(+2)</text></g><path d="M54,88 L54,50 L236,50 L236,84" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#g1u5-f6-arr1)"/><path d="M136,148 L136,178 L348,178 L348,150" fill="none" stroke="#2563eb" stroke-width="2.2" marker-end="url(#g1u5-f6-arr2)"/><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="145" y="40" font-weight="700" fill="#be123c">升 2 × 3 ＝ 失 6e⁻（氧化）</text><text x="242" y="196" font-weight="700" fill="#1d4ed8">降 3 × 2 ＝ 得 6e⁻（還原，僅 2 個 N 變價）</text><text x="240" y="218" font-size="11" fill="#475569">8 個 HNO₃ ＝ 2 個氧化劑（變 NO）＋ 6 個提供 NO₃⁻ 成鹽（未變價）</text></g></svg>`
                },
                {
                  heading: "丹尼爾（鋅銅）電池運作機制",
                  content:
                    "活性較大的金屬（Zn）作負極（陽極）發生氧化反應（Zn → Zn²⁺ ＋ 2e⁻），質量減輕；活性較小極（Cu）作正極（陰極），溶液中 Cu²⁺ 得電子還原析出銅（Cu²⁺ ＋ 2e⁻ → Cu），質量增加。外電路電子由負極流向正極；鹽橋中陰離子移向陽極（ZnSO₄）、陽離子移向陰極（CuSO₄）以維持電中性。",
                  formula: "總反應：Zn(s) ＋ Cu²⁺(aq) → Zn²⁺(aq) ＋ Cu(s) ｜ 陽氧陰還",
                  svgCaption: "鋅銅原電池完整裝置：外電路 e⁻ 流向、兩極反應與鹽橋離子遷移",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鋅銅原電池結構與鹽橋離子流向圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f7-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="g1u5-f7-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><path d="M46,112 L46,198 L182,198 L182,112" fill="none" stroke="#334155" stroke-width="2"/><rect x="48" y="132" width="132" height="64" fill="#e2e8f0" opacity="0.6"/><path d="M298,112 L298,198 L434,198 L434,112" fill="none" stroke="#334155" stroke-width="2"/><rect x="300" y="132" width="132" height="64" fill="#93c5fd" opacity="0.65"/><rect x="76" y="74" width="22" height="96" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.6"/><rect x="382" y="74" width="22" height="96" rx="2" fill="#d97706" stroke="#92400e" stroke-width="1.6"/><path d="M87,74 L87,42 L222,42" fill="none" stroke="#334155" stroke-width="2"/><path d="M258,42 L393,42 L393,74" fill="none" stroke="#334155" stroke-width="2"/><circle cx="240" cy="42" r="16" fill="#ffffff" stroke="#334155" stroke-width="2"/><text x="240" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">V</text><line x1="120" y1="42" x2="188" y2="42" stroke="#e11d48" stroke-width="2.4" marker-end="url(#g1u5-f7-arr1)"/><line x1="292" y1="42" x2="360" y2="42" stroke="#e11d48" stroke-width="2.4" marker-end="url(#g1u5-f7-arr1)"/><path d="M150,156 L150,98 Q150,86 164,86 L316,86 Q330,86 330,98 L330,156" fill="none" stroke="#cbd5e1" stroke-width="14" stroke-linecap="round"/><path d="M150,156 L150,98 Q150,86 164,86 L316,86 Q330,86 330,98 L330,156" fill="none" stroke="#475569" stroke-width="1.4" stroke-dasharray="1 0"/><line x1="226" y1="86" x2="176" y2="86" stroke="#0f766e" stroke-width="1.8" marker-end="url(#g1u5-f7-arr2)"/><line x1="254" y1="86" x2="304" y2="86" stroke="#0f766e" stroke-width="1.8" marker-end="url(#g1u5-f7-arr2)"/><text x="87" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Zn</text><text x="393" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">Cu</text><g class="svg-anno" font-size="11" text-anchor="middle"><text x="154" y="30" font-weight="700" fill="#be123c">e⁻ 電子流向 →</text><text x="326" y="30" font-weight="700" fill="#be123c">→ 流向正極</text><text x="240" y="75" font-weight="700" fill="#0f766e">鹽橋（← NO₃⁻ ｜ K⁺ →）</text><text x="114" y="188" font-weight="700" fill="#334155">ZnSO₄(aq)</text><text x="366" y="188" font-weight="700" fill="#1e3a8a">CuSO₄(aq)</text><text x="114" y="218" font-weight="700" fill="#be123c">負極(陽極)：Zn→Zn²⁺+2e⁻(減重)</text><text x="366" y="218" font-weight="700" fill="#1d4ed8">正極(陰極)：Cu²⁺+2e⁻→Cu(增重)</text></g></svg>`
                },
                {
                  heading: "鉛蓄電池（二次電池）放電特徵",
                  content:
                    "以 Pb 為負極（陽極，0 → +2）、PbO₂ 為正極（陰極，+4 → +2）、稀 H₂SO₄ 為電解液。放電時兩極均生成難溶固體 PbSO₄ 附著於極板，因此「兩極質量皆增加」；同時消耗 H₂SO₄ 並生成水，使電解液濃度下降、pH 值上升。",
                  formula: "Pb ＋ PbO₂ ＋ 2H₂SO₄ ⇌ 2PbSO₄ ＋ 2H₂O（向右放電、向左充電）",
                  svgCaption: "鉛蓄電池充放電雙向圖：放電兩極皆生成 PbSO₄ 增重、電解液 pH 上升",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鉛蓄電池結構與充放電方向圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f8-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#16a34a"/></marker><marker id="g1u5-f8-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="88" width="188" height="110" rx="6" fill="#e0f2fe" stroke="#334155" stroke-width="2"/><rect x="64" y="64" width="26" height="114" rx="3" fill="#64748b" stroke="#1e293b" stroke-width="1.6"/><rect x="166" y="64" width="26" height="114" rx="3" fill="#9a3412" stroke="#431407" stroke-width="1.6"/><path d="M77,64 L77,42 L179,42 L179,64" fill="none" stroke="#334155" stroke-width="2"/><line x1="90" y1="32" x2="162" y2="32" stroke="#16a34a" stroke-width="2.2" marker-end="url(#g1u5-f8-arr1)"/><line x1="166" y1="54" x2="94" y2="54" stroke="#ea580c" stroke-width="2.2" marker-end="url(#g1u5-f8-arr2)"/><text x="77" y="128" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">Pb</text><text x="179" y="128" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">PbO₂</text><rect x="240" y="34" width="220" height="170" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" font-size="11"><text x="128" y="27" text-anchor="middle" font-weight="700" fill="#15803d">放電 e⁻ →</text><text x="128" y="68" text-anchor="middle" font-weight="700" fill="#c2410c">← 充電 e⁻</text><text x="128" y="188" text-anchor="middle" font-weight="700" fill="#0369a1">稀 H₂SO₄(aq)</text><text x="77" y="216" text-anchor="middle" font-weight="700" fill="#334155">負極(−)</text><text x="179" y="216" text-anchor="middle" font-weight="700" fill="#9a3412">正極(+)</text><text x="350" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">放電核心特徵（必考！）</text><text x="252" y="84" font-weight="700" fill="#334155">● 負極：Pb(0) → PbSO₄(+2)</text><text x="262" y="100" fill="#15803d">附著固體 → 質量增加</text><text x="252" y="124" font-weight="700" fill="#9a3412">● 正極：PbO₂(+4) → PbSO₄(+2)</text><text x="262" y="140" fill="#15803d">附著固體 → 質量亦增加！</text><text x="252" y="164" font-weight="700" fill="#0369a1">● 電解液消耗 H₂SO₄ 生 H₂O</text><text x="262" y="182" fill="#be123c">酸度降、密度降、pH 上升</text><text x="252" y="198" fill="#c2410c">充電：外電源「負接負、正接正」</text></g></svg>`
                }
              ],
              examTrend:
                "學測常結合生活與工業情境出題，如「漂白水與鹽酸混用釋出有毒氯氣的氧化還原分析」、「酒測器重鉻酸鉀變色」、「電池充放電的極板質量與電解液 pH 變化」。"
            },
            advanced: {
              focus: "銜接酸性／鹼性環境離子半反應平衡與高錳酸鉀氧化還原滴定當量計量",
              keyPoints: [
                {
                  heading: "金屬活性序與氧化劑／還原劑強弱判斷",
                  content:
                    "自發氧化還原反應永遠由「強氧化劑 ＋ 強還原劑 → 弱還原劑 ＋ 弱氧化劑」進行。金屬活性越大越易失電子（還原力越強），但其對應陽離子的氧化力越弱（如 K 還原力極強，但 K⁺ 極難被還原）。",
                  formula: "還原力：Zn ＞ Fe ＞ Cu ＞ Ag ｜ 氧化力：Ag⁺ ＞ Cu²⁺ ＞ Fe²⁺ ＞ Zn²⁺",
                  isExtended: false,
                  svgCaption: "金屬還原力與對應陽離子氧化力呈嚴格反向消長關係",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="金屬還原力與陽離子氧化力反向對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f9-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#ea580c"/></marker><marker id="g1u5-f9-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="420" y1="54" x2="60" y2="54" stroke="#ea580c" stroke-width="2.6" marker-end="url(#g1u5-f9-arr1)"/><g text-anchor="middle" font-size="13" font-weight="800"><rect x="44" y="70" width="58" height="34" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="73" y="92" fill="#9a3412">K</text><rect x="128" y="70" width="58" height="34" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="157" y="92" fill="#9a3412">Zn</text><rect x="212" y="70" width="58" height="34" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="241" y="92" fill="#9a3412">Fe</text><rect x="296" y="70" width="58" height="34" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="325" y="92" fill="#9a3412">Cu</text><rect x="380" y="70" width="58" height="34" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="409" y="92" fill="#9a3412">Ag</text></g><g text-anchor="middle" font-size="13" font-weight="800"><rect x="44" y="132" width="58" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="73" y="154" fill="#1e3a8a">K⁺</text><rect x="128" y="132" width="58" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="157" y="154" fill="#1e3a8a">Zn²⁺</text><rect x="212" y="132" width="58" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="241" y="154" fill="#1e3a8a">Fe²⁺</text><rect x="296" y="132" width="58" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="325" y="154" fill="#1e3a8a">Cu²⁺</text><rect x="380" y="132" width="58" height="34" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="409" y="154" fill="#1e3a8a">Ag⁺</text></g><line x1="60" y1="184" x2="420" y2="184" stroke="#2563eb" stroke-width="2.6" marker-end="url(#g1u5-f9-arr2)"/><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="240" y="38" font-weight="700" fill="#c2410c">← 金屬活性大・易失 e⁻（還原力越強）</text><text x="240" y="206" font-weight="700" fill="#1d4ed8">陽離子易得 e⁻（氧化力越強）→</text><text x="240" y="222" font-size="11" fill="#475569">自發方向：強還原劑(左上) ＋ 強氧化劑(右下) → 弱氧化劑 ＋ 弱還原劑</text></g></svg>`
                },
                {
                  heading: "酸性與鹼性溶液中的離子反應式平衡",
                  content:
                    "在離子式平衡中，除了「氧化數總升 ＝ 總降」與「原子守恆」外，還必須滿足「左右兩側總電荷守恆」！酸性環境以 H⁺ 調電荷、H₂O 調氧氫；鹼性環境則以 OH⁻ 調電荷、H₂O 調氧氫。",
                  formula: "酸性：2MnO₄⁻ ＋ 5H₂C₂O₄ ＋ 6H⁺ → 2Mn²⁺ ＋ 10CO₂ ＋ 8H₂O",
                  isExtended: true,
                  svgCaption: "酸性 MnO₄⁻ 與草酸雙線橋平衡：電子、電荷與原子三重守恆",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="過錳酸根與草酸酸性氧化還原雙線橋平衡圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f10-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#7c3aed"/></marker><marker id="g1u5-f10-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><g font-size="13" font-weight="800" text-anchor="middle"><text x="58" y="122" fill="#6d28d9">2MnO₄⁻</text><text x="100" y="122" fill="#475569">＋</text><text x="148" y="122" fill="#be123c">5H₂C₂O₄</text><text x="208" y="122" fill="#0f766e">＋ 6H⁺</text><text x="248" y="122" fill="#334155">→</text><text x="292" y="122" fill="#6d28d9">2Mn²⁺</text><text x="330" y="122" fill="#475569">＋</text><text x="366" y="122" fill="#be123c">10CO₂</text><text x="426" y="122" fill="#334155">＋ 8H₂O</text></g><g font-size="11" font-weight="700" text-anchor="middle"><text x="58" y="102" fill="#6d28d9">Mn(+7)</text><text x="292" y="102" fill="#6d28d9">Mn(+2)</text><text x="148" y="142" fill="#be123c">C(+3)</text><text x="366" y="142" fill="#be123c">C(+4)</text></g><path d="M58,86 L58,50 L292,50 L292,84" fill="none" stroke="#7c3aed" stroke-width="2.2" marker-end="url(#g1u5-f10-arr1)"/><path d="M148,148 L148,176 L366,176 L366,150" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#g1u5-f10-arr2)"/><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="175" y="40" font-weight="700" fill="#6d28d9">降 5 × 2 ＝ 得 10e⁻（還原）</text><text x="257" y="194" font-weight="700" fill="#be123c">每分子 2C 共升 2 × 5 ＝ 失 10e⁻（氧化）</text><text x="240" y="218" font-size="11" fill="#0f766e">電荷守恆驗算：左 2(−1) ＋ 6(+1) ＝ +4 ｜ 右 2(+2) ＝ +4 ✓</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "KMnO₄ 在不同酸鹼環境下的還原產物與氧化還原滴定",
                  content:
                    "高錳酸鉀（紫紅色，Mn 為 +7）在強酸性中還原為幾乎無色的 Mn²⁺（降 5 價），常作「自身指示劑」進行滴定（終點呈現微粉紅色不褪）；在中性或弱鹼性中則還原為棕褐色沉澱 MnO₂（降 3 價）。滴定計量核心為「氧化劑得電子總莫耳數 ＝ 還原劑失電子總莫耳數」。",
                  formula: "n(氧化劑) × Δ(氧化數降) ＝ n(還原劑) × Δ(氧化數升)",
                  svgCaption: "高錳酸根在不同酸鹼環境的還原分流與自身指示劑滴定計量",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="高錳酸鉀酸鹼環境還原產物分流圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u5-f11-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#db2777"/></marker><marker id="g1u5-f11-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#92400e"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="26" y="76" width="118" height="66" rx="10" fill="#a21caf" stroke="#701a75" stroke-width="2"/><text x="85" y="106" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">MnO₄⁻</text><text x="85" y="128" text-anchor="middle" font-size="11" fill="#f5d0fe">Mn(+7) 紫紅色</text><path d="M146,96 L274,64" fill="none" stroke="#db2777" stroke-width="2.4" marker-end="url(#g1u5-f11-arr1)"/><path d="M146,122 L274,154" fill="none" stroke="#92400e" stroke-width="2.4" marker-end="url(#g1u5-f11-arr2)"/><rect x="280" y="34" width="176" height="58" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.8"/><rect x="280" y="126" width="176" height="58" rx="8" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/><text x="368" y="58" text-anchor="middle" font-size="13" font-weight="800" fill="#be185d">Mn²⁺（+2，無色）</text><text x="368" y="78" text-anchor="middle" font-size="11" fill="#831843">降 5 價（得 5e⁻）・自身指示劑</text><text x="368" y="150" text-anchor="middle" font-size="13" font-weight="800" fill="#78350f">MnO₂↓（+4，棕褐）</text><text x="368" y="170" text-anchor="middle" font-size="11" fill="#92400e">降 3 價（得 3e⁻）・固體沉澱</text><g class="svg-anno" text-anchor="middle" font-size="11.5"><text x="208" y="64" font-weight="700" fill="#be185d">強酸性 (H⁺)</text><text x="208" y="158" font-weight="700" fill="#92400e">中性／弱鹼性</text><text x="240" y="214" font-weight="700" fill="#334155">氧化還原滴定核心：n(氧化劑) × Δ降 ＝ n(還原劑) × Δ升</text></g></svg>`
                },
                {
                  badge: "[超綱延伸]",
                  title: "特殊化合物之平均氧化數與結構氧化數",
                  content:
                    "依公式算出的氧化數有時為分數，代表該元素在物質中存在兩種以上不同價態（平均氧化數）：如四氧化三鐵 Fe₃O₄ 中 Fe 平均為 +8/3（實為 1 個 Fe²⁺ ＋ 2 個 Fe³⁺）；硫代硫酸根 S₂O₃²⁻ 中 S 平均為 +2（中心 S 為 +6、端位 S 為 -2）；過氧單硫酸 H₂SO₅ 因含一個過氧鍵（–O–O–，O 為 -1），S 實際為 +6 而非 +8。",
                  formula: "Fe₃O₄ ＝ FeO · Fe₂O₃（Fe 平均 +8/3）｜ S₂O₃²⁻（S 平均 +2）"
                }
              ]
            }
          },
          confusions: [
            {
              title: "氧化劑、還原劑與「被氧化／被還原」對應表",
              compareTable: {
                headers: ["比較項目", "氧化劑（如 MnO₄⁻、Cl₂、O₂）", "還原劑（如 Zn、CO、H₂C₂O₄）"],
                rows: [
                  ["對電子行為", "搶奪（獲得）電子", "提供（失去）電子"],
                  ["自身氧化數變化", "下降（變小）", "上升（變大）"],
                  ["自身發生的反應", "還原反應（被還原）", "氧化反應（被氧化）"],
                  ["產物類型", "還原產物", "氧化產物"]
                ]
              },
              trapAlert:
                "學生最常把「氧化劑」與「被氧化」畫上等號！記住「劑」是指對「別人」的作用：氧化劑讓別人氧化，自己則「被還原」！"
            },
            {
              title: "氧化數特例高頻考點總整理",
              compareTable: {
                headers: ["物質化學式", "指定元素", "常見錯誤猜測", "正確氧化數與理由"],
                rows: [
                  ["H₂O₂、Na₂O₂", "氧（O）", "-2", "-1（過氧化物含 O–O 鍵）"],
                  ["OF₂", "氧（O）", "-2", "+2（氟電負度大於氧，F 恆為 -1）"],
                  ["NaH、CaH₂", "氫（H）", "+1", "-1（金屬氫化物中金屬為正價，故 H 為 -1）"],
                  ["Cr₂O₇²⁻ ⇌ CrO₄²⁻", "鉻（Cr）", "有變價", "兩者皆為 +6！此為酸鹼平衡，非氧化還原反應"]
                ]
              },
              trapAlert:
                "看到「顏色改變」別立刻認定是氧化還原！重鉻酸根（橘紅）與鉻酸根（黃）在酸鹼中互換，Cr 全程都是 +6，完全不是氧化還原反應。"
            }
          ],
          questions: [
            {
              id: "g1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "氧化數基礎",
              stem: "下列四種含硫物質中，硫（S）元素的氧化數由高到低排列，何者正確？ (甲) H₂S、(乙) SO₂、(丙) H₂SO₄、(丁) S₈",
              options: [
                { label: "A", text: "丙 ＞ 乙 ＞ 丁 ＞ 甲" },
                { label: "B", text: "丙 ＞ 乙 ＞ 甲 ＞ 丁" },
                { label: "C", text: "乙 ＞ 丙 ＞ 丁 ＞ 甲" },
                { label: "D", text: "丁 ＞ 丙 ＞ 乙 ＞ 甲" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：(甲) H₂S：2(+1) ＋ S ＝ 0 ⇒ S ＝ -2。",
                  "步驟 2：(乙) SO₂：S ＋ 2(-2) ＝ 0 ⇒ S ＝ +4。",
                  "步驟 3：(丙) H₂SO₄：2(+1) ＋ S ＋ 4(-2) ＝ 0 ⇒ S ＝ +6。",
                  "步驟 4：(丁) S₈ 為元素單質，S ＝ 0。故由高到低為：丙(+6) ＞ 乙(+4) ＞ 丁(0) ＞ 甲(-2)。"
                ],
                conceptBasis: "化合物與單質之氧化數基本計算規則。",
                optionAnalysis: {
                  A: "正確原因：依序為 +6 ＞ +4 ＞ 0 ＞ -2，排列完全正確。",
                  B: "錯誤原因：誤將負值 -2 排在 0 之前。",
                  C: "錯誤原因：誤認 SO₂ 中硫氧化數高於 H₂SO₄。",
                  D: "錯誤原因：誤將 S₈ 中的下標 8 當成氧化數 +8，單質氧化數恆為 0。"
                }
              }
            },
            {
              id: "g1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "反應類型辨識",
              stem: "下列四個化學反應中，哪一個「不屬於」氧化還原反應？",
              options: [
                { label: "A", text: "2Mg ＋ O₂ → 2MgO" },
                { label: "B", text: "Zn ＋ 2HCl → ZnCl₂ ＋ H₂" },
                { label: "C", text: "CaCO₃ → CaO ＋ CO₂（高溫熱分解）" },
                { label: "D", text: "Fe₂O₃ ＋ 3CO → 2Fe ＋ 3CO₂" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：檢驗各反應前後元素氧化數是否發生變化。",
                  "步驟 2：CaCO₃ → CaO ＋ CO₂ 中，Ca 恆為 +2、C 恆為 +4、O 恆為 -2，完全無氧化數改變，故非氧化還原反應。"
                ],
                conceptBasis: "氧化還原反應的充要條件：反應前後至少有元素發生氧化數改變。",
                optionAnalysis: {
                  A: "錯誤原因：Mg 由 0 升至 +2、O 由 0 降至 -2，屬於典型氧化還原反應。",
                  B: "錯誤原因：Zn 由 0 升至 +2、H 由 +1 降至 0，屬於金屬與酸的氧化還原置換反應。",
                  C: "正確原因：反應前後 Ca(+2)、C(+4)、O(-2) 氧化數均未改變，屬於非氧化還原之熱分解反應。",
                  D: "錯誤原因：Fe 由 +3 降至 0、C 由 +2 升至 +4，屬於高爐煉鐵的氧化還原反應。"
                }
              }
            },
            {
              id: "g1-2-u2-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "氧化劑與還原劑",
              stem: "在工業高爐煉鐵反應 Fe₂O₃ ＋ 3CO → 2Fe ＋ 3CO₂ 中，關於各反應物所扮演的角色，下列敘述何者正確？",
              options: [
                { label: "A", text: "Fe₂O₃ 失去電子被氧化，扮演還原劑" },
                { label: "B", text: "CO 失去電子被氧化，扮演還原劑" },
                { label: "C", text: "CO 中碳元素的氧化數由 +2 降為 0" },
                { label: "D", text: "Fe₂O₃ 獲得電子被氧化，扮演氧化劑" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：Fe₂O₃ → Fe：Fe 氧化數由 +3 降至 0（降、得電子、被還原），故 Fe₂O₃ 為「氧化劑」。",
                  "步驟 2：CO → CO₂：C 氧化數由 +2 升至 +4（升、失電子、被氧化），故 CO 為「還原劑」。"
                ],
                conceptBasis: "氧化數變化與「升失氧（還原劑）、降得還（氧化劑）」判別。",
                optionAnalysis: {
                  A: "錯誤原因：Fe₂O₃ 中的 Fe 氧化數下降，是獲得電子被還原，扮演氧化劑。",
                  B: "正確原因：CO 中的碳由 +2 升至 +4，失去電子被氧化，扮演還原劑。",
                  C: "錯誤原因：CO₂ 中碳的氧化數為 +4（非 0），氧化數是上升而非下降。",
                  D: "錯誤原因：獲得電子對應的是「被還原」，而非「被氧化」。"
                }
              }
            },
            {
              id: "g1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "歧化反應與生活素養",
              stem: "市售漂白水的主要製備反應為：Cl₂ ＋ 2NaOH → NaCl ＋ NaClO ＋ H₂O。下列關於此反應的敘述，何者正確？",
              options: [
                { label: "A", text: "NaOH 為此反應的還原劑" },
                { label: "B", text: "Cl₂ 同時扮演氧化劑與還原劑，且次氯酸鈉（NaClO）中氯的氧化數為 +1" },
                { label: "C", text: "每消耗 1 mol Cl₂，反應中總共轉移 2 mol 電子" },
                { label: "D", text: "次氯酸鈉（NaClO）中氧的氧化數為 -1" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：標出氯的氧化數：Cl₂ 中為 0；NaCl 中為 -1；NaClO 中因 Na(+1)、O(-2)，故 Cl ＝ +1。",
                  "步驟 2：Na(+1)、O(-2)、H(+1) 反應前後均未變價；唯有 Cl₂ 同時升至 +1（被氧化）與降至 -1（被還原），故 Cl₂ 兼具氧化劑與還原劑角色。",
                  "步驟 3：每 1 mol Cl₂ 含 2 mol Cl 原子：其中 1 mol Cl 升 1 價（失 1 mol e⁻），另 1 mol Cl 降 1 價（得 1 mol e⁻），故總電子轉移量為 1 mol。"
                ],
                conceptBasis: "自身氧化還原（歧化反應）判別與轉移電子莫耳數精算。",
                optionAnalysis: {
                  A: "錯誤原因：NaOH 中 Na、O、H 氧化數均無變化，既非氧化劑亦非還原劑。",
                  B: "正確原因：Cl₂ 同時發生 0 → +1 與 0 → -1，屬自身氧化還原反應，且 NaClO 中 Cl 確為 +1。",
                  C: "錯誤原因：每 1 mol Cl₂ 僅有「一半（1 mol）」氯原子氧化、另一半還原，各轉移 1 mol 電子，非 2 mol。",
                  D: "錯誤原因：NaClO 不是過氧化物，其中氧的氧化數為正常的 -2。"
                }
              }
            },
            {
              id: "g1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "氧化數法平衡",
              stem: "將銅片投入稀硝酸中發生反應：aCu ＋ bHNO₃ → cCu(NO₃)₂ ＋ dNO ＋ eH₂O。當平衡為最簡正整數係數時，係數總和（a ＋ b ＋ c ＋ d ＋ e）為何？",
              options: [
                { label: "A", text: "16" },
                { label: "B", text: "18" },
                { label: "C", text: "20" },
                { label: "D", text: "22" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：找出變價：Cu（0 → +2，升 2）；稀硝酸中被還原的 N（+5 → +2，降 3）。",
                  "步驟 2：取最小公倍數 6：配得 3Cu → 3Cu(NO₃)₂（a ＝ 3, c ＝ 3），與 2NO（d ＝ 2）。",
                  "步驟 3：由氮原子守恆：產物共有 3×2 ＋ 2 ＝ 8 個 N，故 b ＝ 8（其中 6 個提供 NO₃⁻ 成鹽、2 個被還原為 NO）。",
                  "步驟 4：由氫原子守恆：8 個 H 生成 4 個 H₂O（e ＝ 4）。驗算氧原子：左 8×3 ＝ 24，右 3×6 ＋ 2×1 ＋ 4×1 ＝ 24，吻合！總和 ＝ 3 ＋ 8 ＋ 3 ＋ 2 ＋ 4 ＝ 20。"
                ],
                conceptBasis: "氧化數法平衡「部分變價反應物」之反應式。",
                optionAnalysis: {
                  A: "錯誤原因：漏計部分提供 NO₃⁻ 成鹽的硝酸（誤配成 b ＝ 4：3 ＋ 4 ＋ 3 ＋ 2 ＋ 4 ＝ 16），導致左側僅 4 個 N 而右側有 8 個 N。",
                  B: "錯誤原因：未滿足氮原子守恆（誤配成 b ＝ 6：3 ＋ 6 ＋ 3 ＋ 2 ＋ 4 ＝ 18），左側 6 個 N 小於右側 8 個 N。",
                  C: "正確原因：正確平衡式為 3Cu ＋ 8HNO₃ → 3Cu(NO₃)₂ ＋ 2NO ＋ 4H₂O，係數總和 3＋8＋3＋2＋4 ＝ 20。",
                  D: "錯誤原因：誤將水係數配成 e ＝ 6（3 ＋ 8 ＋ 3 ＋ 2 ＋ 6 ＝ 22），導致右側有 12 個 H 與 26 個 O，違反原子守恆。"
                }
              }
            },
            {
              id: "g1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "鋅銅電池核心",
              stem: "在丹尼爾（鋅銅）電池 Zn(s) | ZnSO₄(aq) || CuSO₄(aq) | Cu(s) 正常放電時（已知活性 Zn ＞ Cu），下列敘述何者正確？",
              options: [
                { label: "A", text: "外電路電子由銅片流向鋅片，鋅片發生還原反應" },
                { label: "B", text: "鋅片為陽極發生氧化反應且質量減輕；鹽橋中陰離子移向 ZnSO₄ 水溶液" },
                { label: "C", text: "銅片為陽極發生氧化反應，使 CuSO₄ 水溶液藍色逐漸加深" },
                { label: "D", text: "若將鹽橋取出，電池仍可長期穩定持續輸出電流" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：Zn 活性大於 Cu，故 Zn 為負極（陽極）發生氧化：Zn → Zn²⁺ ＋ 2e⁻，鋅片逐漸溶解質量減輕。",
                  "步驟 2：Cu 為正極（陰極），電子經外電路自鋅片流向銅片，溶液中 Cu²⁺ 得電子還原析出銅（質量增加，溶液藍色變淡）。",
                  "步驟 3：ZnSO₄ 燒杯因不斷產生 Zn²⁺ 正電荷增加，鹽橋內陰離子（如 NO₃⁻）移向陽極燒杯以維持電中性。"
                ],
                conceptBasis: "原電池陽極（氧化）／陰極（還原）判別、電子流向與鹽橋離子遷移方向。",
                optionAnalysis: {
                  A: "錯誤原因：電子應由活性較大的鋅片（負極）流向銅片（正極），且鋅片發生氧化反應。",
                  B: "正確原因：鋅片氧化溶解質量減輕，鹽橋陰離子移向陽極（ZnSO₄ 燒杯）中和新增的 Zn²⁺。",
                  C: "錯誤原因：銅片為陰極發生還原反應，Cu²⁺ 濃度減少會使溶液藍色變「淡」。",
                  D: "錯誤原因：移除鹽橋後電路形成斷路且無法平衡兩燒杯電荷，電流會立刻降為零。"
                }
              }
            },
            {
              id: "g1-2-u2-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測電池素養",
              stem: "汽車常用鉛蓄電池放電時的總反應式為：Pb(s) ＋ PbO₂(s) ＋ 2H₂SO₄(aq) → 2PbSO₄(s) ＋ 2H₂O(l)。下列關於此電池「放電過程」的敘述，何者「錯誤」？",
              options: [
                { label: "A", text: "Pb 為負極（陽極）發生氧化反應，PbO₂ 為正極（陰極）發生還原反應" },
                { label: "B", text: "放電過程中不斷消耗 H₂SO₄ 並生成水，使電解液的 pH 值升高" },
                { label: "C", text: "放電時負極質量減輕，正極質量增加" },
                { label: "D", text: "每消耗 1 mol PbO₂，外電路共有 2 mol 電子流過" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：Pb（0 → +2，PbSO₄）發生氧化，為負極（陽極）；PbO₂（+4 → +2，PbSO₄）發生還原，為正極（陰極）。",
                  "步驟 2：檢視兩極質量變化：負極 Pb(207) 轉為固體 PbSO₄(303) 附著極板，每消耗 1 mol Pb 增重 96 g；正極 PbO₂(239) 轉為固體 PbSO₄(303) 附著極板，每消耗 1 mol PbO₂ 增重 64 g。兩極質量「皆增加」！",
                  "步驟 3：消耗 H₂SO₄ 使 [H⁺] 下降、pH 上升；每 1 mol PbO₂ 中 Pb 由 +4 降至 +2，確實轉移 2 mol 電子。"
                ],
                conceptBasis: "鉛蓄電池放電半反應、極板固體沉積質量變化與電解液 pH 變化。",
                optionAnalysis: {
                  A: "錯誤原因（此敘述正確，不符題目要求選錯誤）：Pb 氧化數上升為陽極、PbO₂ 氧化數下降為陰極。",
                  B: "錯誤原因（此敘述正確，不符題目要求選錯誤）：硫酸被消耗且生成水，酸度降低故 pH 升高。",
                  C: "正確原因（此敘述錯誤，為本題答案）：鉛蓄電池負極產物 PbSO₄ 難溶於水且附著於極板上，因此負極與正極質量「同時增加」，而非負極減輕。",
                  D: "錯誤原因（此敘述正確，不符題目要求選錯誤）：Pb 由 +4 降為 +2，每消耗 1 mol PbO₂ 確實轉移 2 mol 電子。"
                }
              }
            },
            {
              id: "g1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 離子反應平衡",
              stem: "[超綱延伸] 在酸性水溶液中，過錳酸根離子（MnO₄⁻）可將草酸（H₂C₂O₄）氧化為二氧化碳：aMnO₄⁻ ＋ bH₂C₂O₄ ＋ cH⁺ → dMn²⁺ ＋ eCO₂ ＋ fH₂O。平衡為最簡正整數係數後，下列哪一組係數完全正確？",
              options: [
                { label: "A", text: "a ＝ 2、b ＝ 5、c ＝ 6、f ＝ 8" },
                { label: "B", text: "a ＝ 2、b ＝ 5、c ＝ 16、f ＝ 8" },
                { label: "C", text: "a ＝ 1、b ＝ 5、c ＝ 8、f ＝ 4" },
                { label: "D", text: "a ＝ 2、b ＝ 3、c ＝ 6、f ＝ 6" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：求氧化數變化：MnO₄⁻ → Mn²⁺（Mn：+7 → +2，降 5）；H₂C₂O₄ → 2CO₂（每個 C 由 +3 → +4，每分子含 2 個 C，共升 2）。",
                  "步驟 2：取最小公倍數 10：得 a ＝ 2、d ＝ 2、b ＝ 5、e ＝ 10。",
                  "步驟 3：由電荷守恆求 c：左側總電荷 ＝ 2(-1) ＋ c(+1) ＝ c － 2；右側總電荷 ＝ 2(+2) ＝ +4，解得 c ＝ 6。",
                  "步驟 4：由氫原子守恆求 f：左側共 5×2 ＋ 6 ＝ 16 個 H，故 f ＝ 8。驗算氧原子：左 2×4 ＋ 5×4 ＝ 28，右 10×2 ＋ 8×1 ＝ 28，完全正確！"
                ],
                conceptBasis: "酸性環境氧化還原離子反應式平衡（電子守恆 ＋ 電荷守恆 ＋ 原子守恆）。",
                optionAnalysis: {
                  A: "正確原因：完整平衡式為 2MnO₄⁻ ＋ 5H₂C₂O₄ ＋ 6H⁺ → 2Mn²⁺ ＋ 10CO₂ ＋ 8H₂O，四係數全對。",
                  B: "錯誤原因：c ＝ 16 僅適用於以帶電的「草酸根 C₂O₄²⁻」書寫時（2MnO₄⁻ ＋ 5C₂O₄²⁻ ＋ 16H⁺），本題反應物為中性分子 H₂C₂O₄（已自帶 10 個 H⁺）。",
                  C: "錯誤原因：得失電子不守恆（1 個 MnO₄⁻ 僅降 5，而 5 個 H₂C₂O₄ 共升 10）。",
                  D: "錯誤原因：誤將草酸的碳氧化數變化當作每分子升 3 而錯配 b ＝ 3。"
                }
              }
            },
            {
              id: "g1-2-u2-q9",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 氧化還原滴定",
              stem: "[超綱延伸] 某實驗以 0.020 M 酸性 KMnO₄ 標準溶液滴定 25.0 mL 未知濃度的 FeSO₄ 水溶液，反應式為：MnO₄⁻ ＋ 5Fe²⁺ ＋ 8H⁺ → Mn²⁺ ＋ 5Fe³⁺ ＋ 4H₂O。當滴入 20.0 mL KMnO₄ 溶液時，錐形瓶溶液呈現微粉紅色且 30 秒內不褪色，達滴定終點。則原 FeSO₄ 水溶液的濃度為多少 M？",
              options: [
                { label: "A", text: "0.016 M" },
                { label: "B", text: "0.040 M" },
                { label: "C", text: "0.080 M" },
                { label: "D", text: "0.160 M" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "步驟 1：計算消耗的 MnO₄⁻ 莫耳數：n(MnO₄⁻) ＝ 0.020 M × 20.0 mL ＝ 0.40 mmol。",
                  "步驟 2：依反應式計量比 MnO₄⁻ : Fe²⁺ ＝ 1 : 5（即 Mn 降 5 價配 5 個 Fe 各升 1 價），得 n(Fe²⁺) ＝ 5 × 0.40 ＝ 2.00 mmol。",
                  "步驟 3：計算原 FeSO₄ 濃度：[FeSO₄] ＝ 2.00 mmol ÷ 25.0 mL ＝ 0.080 M。"
                ],
                conceptBasis: "高錳酸鉀自身指示劑滴定與得失電子當量計量（5 · C₁V₁ ＝ C₂V₂）。",
                optionAnalysis: {
                  A: "錯誤原因：忘記乘以計量比 5，直接用 0.40 ÷ 25.0 ＝ 0.016 M。",
                  B: "錯誤原因：誤把計量比當成 5/2（0.020 × 20 × 2.5 ÷ 25 ＝ 0.040 M），忽略 Fe²⁺ → Fe³⁺ 僅升 1 價而非 2 價。",
                  C: "正確原因：n(Fe²⁺) ＝ 5 × 0.020 × 20.0 ＝ 2.00 mmol，除以 25.0 mL 得 0.080 M。",
                  D: "錯誤原因：誤套用 2MnO₄⁻ 的總得電子數 10 而未除以 2（10 × 0.020 × 20.0 ÷ 25.0 ＝ 0.160 M）。"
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
          bookLabel: "必修化學",
          code: "一下 Ch3",
          title: "生活中的化學與永續發展",
          subtitle: "有機化合物與官能基、聚合物、潔淨能源與綠色化學素養",
          examTags: ["學測素養必考", "108課綱核心", "有機官能基", "永續綠色化學"],
          summary:
            "認識常見有機化合物官能基、同分異構物、皂化與酯化反應及合成／生物聚合物特性，並結合能源轉型（燃料電池、再生能源）、環境議題與綠色化學原子經濟培養永續素養。",
          lessons: {
            basic: {
              focus: "熟記常見有機官能基結構、肥皂乳化去污原理及主要環境議題成因",
              keyPoints: [
                {
                  heading: "常見有機化合物與官能基",
                  content:
                    "決定有機物主要化學性質的原子團稱「官能基」：烷烴（全碳碳單鍵）、烯烴（C＝C）、炔烴（C≡C）、醇類（羥基 –OH）、醚類（–O–）、醛類（末端 –CHO）、酮類（中間 –CO–）、羧酸（羧基 –COOH）、酯類（–COO–）、胺類（–NH₂）。",
                  formula: "醇：R–OH ｜ 羧酸：R–COOH ｜ 酯：R–COO–R' ｜ 醚：R–O–R'",
                  svgCaption: "四大核心有機官能基結構特徵：羥基、羧基、酯基與胺基",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="常見有機官能基結構特徵卡片圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="20" width="212" height="94" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="248" y="20" width="212" height="94" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><rect x="20" y="126" width="212" height="94" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><rect x="248" y="126" width="212" height="94" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><g stroke="#334155" stroke-width="2"><line x1="76" y1="74" x2="108" y2="74"/><line x1="130" y1="74" x2="154" y2="74" stroke="#2563eb"/></g><rect x="108" y="58" width="66" height="32" rx="6" fill="#dbeafe" opacity="0.65"/><g text-anchor="middle" font-size="14" font-weight="800"><text x="64" y="79" fill="#475569">R</text><text x="120" y="79" fill="#1d4ed8">O</text><text x="162" y="79" fill="#1d4ed8">H</text></g><g stroke="#334155" stroke-width="2"><line x1="292" y1="86" x2="318" y2="86"/><line x1="330" y1="76" x2="330" y2="62" stroke="#e11d48"/><line x1="336" y1="76" x2="336" y2="62" stroke="#e11d48"/><line x1="344" y1="86" x2="368" y2="86" stroke="#e11d48"/><line x1="390" y1="86" x2="410" y2="86" stroke="#e11d48"/></g><rect x="316" y="46" width="110" height="48" rx="6" fill="#fee2e2" opacity="0.55"/><g text-anchor="middle" font-size="13" font-weight="800"><text x="282" y="91" fill="#475569">R</text><text x="333" y="91" fill="#be123c">C</text><text x="333" y="59" fill="#be123c">O</text><text x="379" y="91" fill="#be123c">O</text><text x="418" y="91" fill="#be123c">H</text></g><g stroke="#334155" stroke-width="2"><line x1="60" y1="192" x2="86" y2="192"/><line x1="98" y1="182" x2="98" y2="168" stroke="#d97706"/><line x1="104" y1="182" x2="104" y2="168" stroke="#d97706"/><line x1="112" y1="192" x2="136" y2="192" stroke="#d97706"/><line x1="158" y1="192" x2="182" y2="192"/></g><rect x="86" y="152" width="76" height="48" rx="6" fill="#fef3c7" opacity="0.7"/><g text-anchor="middle" font-size="13" font-weight="800"><text x="50" y="197" fill="#475569">R</text><text x="101" y="197" fill="#b45309">C</text><text x="101" y="165" fill="#b45309">O</text><text x="147" y="197" fill="#b45309">O</text><text x="194" y="197" fill="#475569">R'</text></g><g stroke="#334155" stroke-width="2"><line x1="306" y1="180" x2="334" y2="180"/><line x1="354" y1="172" x2="376" y2="158" stroke="#0d9488"/><line x1="354" y1="186" x2="376" y2="198" stroke="#0d9488"/></g><rect x="332" y="146" width="66" height="62" rx="6" fill="#ccfbf1" opacity="0.65"/><g text-anchor="middle" font-size="13.5" font-weight="800"><text x="294" y="185" fill="#475569">R</text><text x="344" y="185" fill="#0f766e">N</text><text x="386" y="160" fill="#0f766e">H</text><text x="386" y="206" fill="#0f766e">H</text></g><g class="svg-anno" font-size="11.5"><text x="34" y="38" font-weight="700" fill="#1d4ed8">羥基 –OH（醇類）</text><text x="34" y="108" font-size="11" fill="#475569">具氫鍵、易溶於水</text><text x="262" y="36" font-weight="700" fill="#be123c">羧基 –COOH（羧酸）</text><text x="262" y="109" font-size="11" fill="#475569">弱酸性、可與醇酯化</text><text x="34" y="142" font-weight="700" fill="#b45309">酯基 –COO–（酯類）</text><text x="34" y="215" font-size="11" fill="#475569">具果香、難溶浮水面</text><text x="262" y="144" font-weight="700" fill="#0f766e">胺基 –NH₂（胺類）</text><text x="262" y="214" font-size="11" fill="#475569">帶孤對 e⁻、呈弱鹼性</text></g></svg>`
                },
                {
                  heading: "酯化反應與皂化反應",
                  content:
                    "羧酸與醇在濃硫酸催化加熱下脫水生成具果香、難溶於水且浮於水面的酯類（酯化）；油脂（三酸甘油酯）與強鹼（NaOH）共熱水解生成甘油與脂肪酸鈉（肥皂），稱為「皂化反應」。",
                  formula: "酯化：酸 ＋ 醇 ⇌ 酯 ＋ 水 ｜ 皂化：油脂 ＋ 3NaOH → 甘油 ＋ 3肥皂",
                  svgCaption: "酯化脫水反應（酸＋醇⇌酯＋水）與皂化鹼水解製肥皂流程對比",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酯化反應與皂化反應對比示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u6-f2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="22" width="440" height="90" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><rect x="20" y="126" width="440" height="92" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><g text-anchor="middle" font-size="12.5" font-weight="700"><rect x="34" y="54" width="90" height="30" rx="6" fill="#fee2e2"/><text x="79" y="73" fill="#be123c">R–CO–OH</text><text x="136" y="74" fill="#475569">＋</text><rect x="148" y="54" width="70" height="30" rx="6" fill="#dbeafe"/><text x="183" y="73" fill="#1d4ed8">H–O–R'</text><rect x="108" y="50" width="56" height="38" rx="6" fill="none" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="3 2"/><text x="256" y="75" font-size="16" fill="#334155">⇌</text><rect x="294" y="54" width="94" height="30" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="341" y="73" fill="#b45309">R–COO–R'</text><text x="402" y="74" fill="#475569">＋</text><rect x="414" y="54" width="36" height="30" rx="6" fill="#e0f2fe"/><text x="432" y="73" font-size="11.5" fill="#0369a1">H₂O</text></g><g text-anchor="middle" font-size="12" font-weight="700"><rect x="34" y="160" width="94" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/><text x="81" y="180" fill="#92400e">油脂(三酯)</text><text x="140" y="180" fill="#475569">＋</text><rect x="152" y="160" width="64" height="32" rx="6" fill="#ede9fe"/><text x="184" y="180" fill="#6d28d9">3NaOH</text><line x1="224" y1="176" x2="262" y2="176" stroke="#334155" stroke-width="2" marker-end="url(#g1u6-f2-arr)"/><rect x="272" y="160" width="66" height="32" rx="6" fill="#dbeafe"/><text x="305" y="180" fill="#1d4ed8">甘油</text><text x="350" y="180" fill="#475569">＋</text><rect x="362" y="160" width="88" height="32" rx="6" fill="#ccfbf1" stroke="#0d9488"/><text x="406" y="180" fill="#0f766e">3 RCOONa</text></g><g class="svg-anno" font-size="11"><text x="34" y="42" font-size="12" font-weight="700" fill="#b45309">1. 酯化反應（可逆脫水）</text><text x="256" y="56" text-anchor="middle" font-weight="600" fill="#be123c">濃 H₂SO₄ / Δ</text><text x="240" y="102" text-anchor="middle" fill="#475569">酸脫 –OH、醇脫 –H 生成 H₂O；酯類具果香且浮於水面</text><text x="34" y="148" font-size="12" font-weight="700" fill="#0f766e">2. 皂化反應（不可逆鹼水解）</text><text x="243" y="164" text-anchor="middle" font-weight="600" fill="#0f766e">共熱</text><text x="240" y="208" text-anchor="middle" fill="#475569">產物：丙三醇（甘油）＋ 脂肪酸鈉（肥皂，加飽和食鹽水「鹽析」析出）</text></g></svg>`
                },
                {
                  heading: "肥皂去污原理與硬水影響",
                  content:
                    "肥皂分子具「長碳鏈親油端」與「–COO⁻ 親水端」，在水中形成微胞包覆油污達成乳化去污。肥皂水溶液呈弱鹼性，在含 Ca²⁺、Mg²⁺ 的硬水中易產生不溶性脂肪酸鈣／鎂沉澱（皂垢）；合成清潔劑（如烷基苯磺酸鈉）在硬水中則不易沉澱。",
                  formula: "2RCOO⁻ ＋ Ca²⁺ → (RCOO)₂Ca(s)（肥皂在硬水中形成皂垢）",
                  svgCaption: "介面活性劑（親水頭／疏水尾）形成微胞包覆油汙乳化去汙機制",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="介面活性劑微胞去汙原理示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="38" width="184" height="142" rx="8" fill="#ffffff" stroke="#cbd5e1"/><polyline points="42,108 58,96 74,108 90,96 106,108 122,96 138,108" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="158" cy="108" r="18" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.6"/><text x="158" y="112" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">COO⁻</text><rect x="220" y="38" width="240" height="142" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/><circle cx="340" cy="108" r="24" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/><text x="340" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">油汙</text><g stroke="#ea580c" stroke-width="2.2"><line x1="340" y1="62" x2="340" y2="88"/><line x1="340" y1="128" x2="340" y2="154"/><line x1="294" y1="108" x2="320" y2="108"/><line x1="360" y1="108" x2="386" y2="108"/><line x1="308" y1="76" x2="326" y2="94"/><line x1="372" y1="76" x2="354" y2="94"/><line x1="308" y1="140" x2="326" y2="122"/><line x1="372" y1="140" x2="354" y2="122"/></g><g fill="#2563eb" stroke="#1e3a8a" stroke-width="1.2"><circle cx="340" cy="56" r="7.5"/><circle cx="340" cy="160" r="7.5"/><circle cx="288" cy="108" r="7.5"/><circle cx="392" cy="108" r="7.5"/><circle cx="303" cy="71" r="7.5"/><circle cx="377" cy="71" r="7.5"/><circle cx="303" cy="145" r="7.5"/><circle cx="377" cy="145" r="7.5"/></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="112" y="28" font-size="12" font-weight="700" fill="#0f172a">介面活性劑單體結構</text><text x="340" y="28" font-size="12" font-weight="700" fill="#1d4ed8">水中微胞（Micelle）去汙</text><text x="86" y="138" font-weight="700" fill="#c2410c">疏水親油尾</text><text x="86" y="156" fill="#475569">(長碳鏈非極性)</text><text x="164" y="142" font-weight="700" fill="#1d4ed8">親水頭</text><text x="164" y="158" fill="#475569">(極性端)</text><text x="428" y="64" font-weight="600" fill="#1d4ed8">水相</text><text x="428" y="80" font-size="10.5" fill="#475569">(親水向外)</text><rect x="24" y="192" width="432" height="30" rx="6" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="211" font-weight="600" fill="#334155">親油尾插入油汙、親水頭朝外乳化沖走；肥皂遇硬水 Ca²⁺/Mg²⁺ 易生皂垢</text></g></svg>`
                },
                {
                  heading: "全球環境議題與肇因氣體",
                  content:
                    "溫室效應加劇主因為 CO₂、CH₄、N₂O 等溫室氣體吸收地表紅外線；臭氧層破洞主因為氟氯碳化物（CFCs）釋出氯自由基催化分解 O₃；酸雨（pH ＜ 5.0）主因為燃煤與汽機車排放之 SOx 與 NOx；水體優養化主因為氮、磷營養鹽過量排入。",
                  formula: "溫室氣體：CO₂/CH₄ ｜ 臭氧破壞：CFCs ｜ 酸雨：SOx/NOx",
                  svgCaption: "三大全球環境議題與對應肇因氣體精準配對（切勿混淆）",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="全球暖化臭氧破洞與酸雨成因對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u6-f4-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="34" width="138" height="174" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><rect x="171" y="34" width="138" height="174" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><rect x="322" y="34" width="138" height="174" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><g><path d="M36,136 Q89,122 142,136 L142,148 L36,148 Z" fill="#86efac"/><path d="M36,78 Q89,64 142,78" fill="none" stroke="#f97316" stroke-width="3" stroke-dasharray="4 3"/><path d="M72,126 L88,84 L108,122" fill="none" stroke="#e11d48" stroke-width="2" marker-end="url(#g1u6-f4-arr1)"/></g><g><path d="M184,84 Q240,66 296,84" fill="none" stroke="#60a5fa" stroke-width="8" opacity="0.5"/><circle cx="240" cy="76" r="14" fill="#ffffff" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2"/><text x="240" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">O₃破洞</text><text x="240" y="122" text-anchor="middle" font-size="11.5" font-weight="700" fill="#be123c">Cl· 催化分解</text></g><g><ellipse cx="391" cy="80" rx="34" ry="14" fill="#94a3b8"/><g stroke="#d97706" stroke-width="2"><line x1="374" y1="100" x2="368" y2="122"/><line x1="391" y1="100" x2="385" y2="122"/><line x1="408" y1="100" x2="402" y2="122"/></g><text x="391" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">pH ＜ 5.0</text></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="89" y="54" font-size="12" font-weight="700" fill="#be123c">溫室效應加劇</text><text x="240" y="54" font-size="12" font-weight="700" fill="#6d28d9">臭氧層破洞</text><text x="391" y="54" font-size="12" font-weight="700" fill="#b45309">酸雨沉降</text><text x="89" y="172" font-weight="700" fill="#be123c">CO₂、CH₄、N₂O</text><text x="89" y="192" fill="#475569">截留地表紅外線</text><text x="240" y="172" font-weight="700" fill="#6d28d9">氟氯碳化物 CFCs</text><text x="240" y="192" fill="#475569">非 CO₂ 所造成！</text><text x="391" y="172" font-weight="700" fill="#b45309">SOx 與 NOx</text><text x="391" y="192" fill="#475569">溶水成硫酸／硝酸</text></g></svg>`
                }
              ],
              quickCheck:
                "官能基秒辨：–OH 醇、–COOH 酸、–COO– 酯、–O– 醚；環境配對切記「溫室 CO₂、破洞 CFCs、酸雨硫氮氧」別張冠李戴！"
            },
            standard: {
              focus: "區辨同分異構物物性差異、加成與縮合聚合機制及再生能源／燃料電池特徵",
              keyPoints: [
                {
                  heading: "同分異構物與氫鍵對物性之影響",
                  content:
                    "分子式相同但構造式不同的化合物稱同分異構物。例如乙醇（CH₃CH₂OH，沸點 78°C）與二甲醚（CH₃OCH₃，沸點 -24°C）分子式皆為 C₂H₆O，但乙醇具 –OH 可形成分子間氫鍵且能與水形成氫鍵，故沸點遠高於二甲醚且易溶於水，並可與金屬鈉反應產生 H₂。",
                  formula: "C₂H₆O：CH₃CH₂OH（有氫鍵、bp 78°C）vs. CH₃OCH₃（無氫鍵、bp -24°C）",
                  svgCaption: "C₂H₆O 同分異構物對比：乙醇因 –OH 具分子間氫鍵，沸點高出 102°C",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="乙醇與二甲醚同分異構物結構與沸點對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="38" width="212" height="162" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="248" y="38" width="212" height="162" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><g text-anchor="middle" font-size="13" font-weight="800"><text x="68" y="96" fill="#334155">CH₃–CH₂</text><line x1="102" y1="92" x2="122" y2="92" stroke="#334155" stroke-width="2"/><text x="134" y="96" fill="#e11d48">O</text><line x1="144" y1="92" x2="162" y2="92" stroke="#e11d48" stroke-width="2"/><text x="172" y="96" fill="#e11d48">H</text><line x1="184" y1="92" x2="210" y2="92" stroke="#2563eb" stroke-width="2.2" stroke-dasharray="3 2"/><text x="218" y="96" font-size="11" fill="#2563eb">O</text></g><g text-anchor="middle" font-size="13" font-weight="800"><text x="298" y="96" fill="#334155">CH₃</text><line x1="318" y1="92" x2="340" y2="92" stroke="#334155" stroke-width="2"/><text x="354" y="96" fill="#d97706">O</text><line x1="368" y1="92" x2="390" y2="92" stroke="#334155" stroke-width="2"/><text x="410" y="96" fill="#334155">CH₃</text></g><rect x="52" y="116" width="148" height="24" rx="5" fill="#dbeafe"/><rect x="280" y="116" width="148" height="24" rx="5" fill="#fef3c7"/><g class="svg-anno" text-anchor="middle" font-size="11"><text x="126" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">乙醇（C₂H₆O）</text><text x="354" y="28" font-size="12.5" font-weight="700" fill="#b45309">二甲醚（C₂H₆O）</text><text x="196" y="76" font-size="10.5" font-weight="700" fill="#2563eb">氫鍵</text><text x="126" y="132" font-weight="700" fill="#1d4ed8">沸點 ＝ 78°C（常溫液體）</text><text x="354" y="132" font-weight="700" fill="#b45309">沸點 ＝ −24°C（常溫氣體）</text><text x="126" y="160" fill="#334155">有 –OH → 具分子間氫鍵</text><text x="126" y="180" font-weight="600" fill="#15803d">易溶於水・遇 Na 產 H₂</text><text x="354" y="160" fill="#334155">無 O–H → 無分子間氫鍵</text><text x="354" y="180" font-weight="600" fill="#64748b">難溶於水・不與 Na 反應</text><text x="240" y="220" fill="#475569">同分異構物：分子式相同，官能基與構造不同導致物化性迥異</text></g></svg>`
                },
                {
                  heading: "加成聚合物 vs. 縮合聚合物",
                  content:
                    "加成聚合由含不飽和雙鍵（C＝C）單體打斷 π 鍵直接串連，無副產物（如 PE、PP、PVC、PS）；縮合聚合由具雙官能基單體彼此反應並「脫去小分子（多為 H₂O）」，如寶特瓶 PET（對苯二甲酸＋乙二醇）、耐綸 6,6（己二酸＋己二胺）、澱粉、纖維素與蛋白質。",
                  formula: "加成：n(CH₂＝CH₂) → –[CH₂–CH₂]n– ｜ 縮合：單體脫 H₂O 成酯鍵／醯胺鍵",
                  svgCaption: "加成聚合（雙鍵打開無副產物）與縮合聚合（雙官能基脫水）對比",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="加成聚合與縮合聚合機制對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u6-f6-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="22" width="440" height="90" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="20" y="126" width="440" height="92" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><g text-anchor="middle" font-size="12.5" font-weight="700"><text x="64" y="74" fill="#1d4ed8">CH₂＝CH₂</text><text x="114" y="74" fill="#64748b">＋</text><text x="164" y="74" fill="#1d4ed8">CH₂＝CH₂</text><line x1="214" y1="70" x2="254" y2="70" stroke="#334155" stroke-width="2" marker-end="url(#g1u6-f6-arr)"/><text x="358" y="74" fill="#0f172a">–[CH₂–CH₂–CH₂–CH₂]n–</text></g><g text-anchor="middle" font-size="11.5" font-weight="700"><rect x="34" y="156" width="66" height="28" rx="5" fill="#fee2e2" stroke="#e11d48"/><text x="67" y="174" fill="#be123c">HOOC–□</text><text x="112" y="174" fill="#64748b">＋</text><rect x="124" y="156" width="66" height="28" rx="5" fill="#dbeafe" stroke="#2563eb"/><text x="157" y="174" fill="#1d4ed8">HO–○–OH</text><line x1="202" y1="170" x2="244" y2="170" stroke="#334155" stroke-width="2" marker-end="url(#g1u6-f6-arr)"/><rect x="254" y="156" width="114" height="28" rx="5" fill="#ccfbf1" stroke="#0d9488"/><text x="311" y="174" fill="#0f766e">–[CO–□–COO–○]n–</text><text x="382" y="174" fill="#64748b">＋</text><rect x="394" y="156" width="54" height="28" rx="5" fill="#e0f2fe"/><text x="421" y="174" fill="#0369a1">n H₂O</text></g><g class="svg-anno" font-size="11"><text x="34" y="42" font-size="12" font-weight="700" fill="#1d4ed8">1. 加成聚合（PE、PP、PVC、PS）</text><text x="240" y="100" text-anchor="middle" fill="#475569">單體含 C＝C 雙鍵，直接打開串連 → 無副產物（原子經濟 100%）</text><text x="34" y="146" font-size="12" font-weight="700" fill="#0f766e">2. 縮合聚合（PET、耐綸 6,6、澱粉、蛋白質）</text><text x="240" y="206" text-anchor="middle" fill="#475569">雙官能基單體脫去小分子（H₂O）連接成鏈 → 實驗式與原單體不同</text></g></svg>`
                },
                {
                  heading: "生物巨分子：澱粉、纖維素與蛋白質",
                  content:
                    "澱粉與纖維素雖皆由葡萄糖縮合聚合而成，但鍵結立體構型不同（α-鍵結 vs. β-鍵結），人體僅具分解澱粉的酵素而無法消化纖維素。蛋白質由胺基酸縮合以「肽鍵（醯胺鍵）」連接，遇高溫、強酸鹼或重金屬會「變性」失去生物活性。",
                  formula: "澱粉／纖維素：(C₆H₁₀O₅)n ｜ 蛋白質：胺基酸縮合形成 –CONH– 肽鍵",
                  svgCaption: "α/β-葡萄糖鍵結決定澱粉與纖維素消化性，胺基酸脫水成肽鍵",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="澱粉纖維素與蛋白質肽鍵結構圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="34" width="212" height="170" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><rect x="248" y="34" width="212" height="170" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><g><polygon points="46,74 62,66 78,74 78,88 62,96 46,88" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><polygon points="102,84 118,76 134,84 134,98 118,106 102,98" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><polygon points="158,74 174,66 190,74 190,88 174,96 158,88" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><path d="M78,84 Q90,98 102,90" fill="none" stroke="#b45309" stroke-width="2"/><path d="M134,90 Q146,98 158,84" fill="none" stroke="#b45309" stroke-width="2"/></g><g><polygon points="46,144 62,136 78,144 78,158 62,166 46,158" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><polygon points="102,144 118,136 134,144 134,158 118,166 102,158" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><polygon points="158,144 174,136 190,144 190,158 174,166 158,158" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/><line x1="78" y1="151" x2="102" y2="151" stroke="#15803d" stroke-width="2.2"/><line x1="134" y1="151" x2="158" y2="151" stroke="#15803d" stroke-width="2.2"/></g><g><rect x="302" y="76" width="88" height="58" rx="6" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><text x="274" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">H₂N–CH–</text><text x="322" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">C</text><line x1="320" y1="103" x2="320" y2="88" stroke="#6d28d9" stroke-width="1.8"/><line x1="325" y1="103" x2="325" y2="88" stroke="#6d28d9" stroke-width="1.8"/><text x="322" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">O</text><line x1="332" y1="112" x2="350" y2="112" stroke="#6d28d9" stroke-width="2.2"/><text x="366" y="116" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">NH</text><text x="420" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">–CH–COOH</text></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="126" y="26" font-size="12" font-weight="700" fill="#b45309">多醣（同由葡萄糖縮合）</text><text x="354" y="26" font-size="12" font-weight="700" fill="#6d28d9">蛋白質（胺基酸縮合）</text><text x="126" y="122" font-weight="700" fill="#b45309">澱粉：α-鍵結（人體可消化）</text><text x="126" y="186" font-weight="700" fill="#15803d">纖維素：β-鍵結（人體無法消化）</text><text x="354" y="64" font-weight="700" fill="#6d28d9">肽鍵（醯胺鍵 –CONH–）</text><text x="354" y="160" fill="#334155">脫去 H₂O 串連成多肽長鏈</text><text x="354" y="182" font-weight="600" fill="#be123c">遇高溫／強酸鹼／重金屬會變性</text></g></svg>`
                },
                {
                  heading: "能源分類與氫氧燃料電池",
                  content:
                    "一次能源為自然界直接取得（煤、石油、太陽能、風力）；二次能源須經加工轉換（電力、汽油、氫氣）。氫氧燃料電池總反應 2H₂ ＋ O₂ → 2H₂O，將化學能直接轉化為電能（轉換效率高、產物僅水）；陽極通入 H₂ 氧化、陰極通入 O₂ 還原，每消耗 1 mol O₂ 轉移 4 mol 電子。",
                  formula: "2H₂(g) ＋ O₂(g) → 2H₂O(l)（1 mol O₂ ↔ 2 mol H₂ ↔ 4 mol e⁻）",
                  svgCaption: "質子交換膜燃料電池（PEMFC）：H⁺ 穿膜、e⁻ 走外電路，唯一產物為水",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="質子交換膜氫氧燃料電池PEMFC結構圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="g1u6-f8-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker><marker id="g1u6-f8-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="g1u6-f8-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker></defs><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="122" y="64" width="60" height="118" rx="4" fill="#fee2e2" stroke="#e11d48" stroke-width="1.6"/><rect x="182" y="64" width="28" height="118" fill="#475569"/><rect x="210" y="64" width="60" height="118" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/><rect x="270" y="64" width="28" height="118" fill="#475569"/><rect x="298" y="64" width="60" height="118" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><path d="M196,64 L196,38 L226,38" fill="none" stroke="#334155" stroke-width="2"/><path d="M254,38 L284,38 L284,64" fill="none" stroke="#334155" stroke-width="2"/><circle cx="240" cy="38" r="14" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8"/><text x="240" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">負載</text><line x1="202" y1="38" x2="222" y2="38" stroke="#e11d48" stroke-width="2.2" marker-end="url(#g1u6-f8-arr1)"/><line x1="258" y1="38" x2="278" y2="38" stroke="#e11d48" stroke-width="2.2" marker-end="url(#g1u6-f8-arr1)"/><line x1="68" y1="104" x2="118" y2="104" stroke="#e11d48" stroke-width="2.4" marker-end="url(#g1u6-f8-arr1)"/><line x1="412" y1="104" x2="362" y2="104" stroke="#2563eb" stroke-width="2.4" marker-end="url(#g1u6-f8-arr2)"/><line x1="362" y1="152" x2="412" y2="152" stroke="#0d9488" stroke-width="2.4" marker-end="url(#g1u6-f8-arr3)"/><line x1="204" y1="122" x2="274" y2="122" stroke="#0f766e" stroke-width="2.4" marker-end="url(#g1u6-f8-arr3)"/><text x="50" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">H₂</text><text x="430" y="108" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">O₂</text><text x="434" y="156" text-anchor="middle" font-size="13" font-weight="800" fill="#0f766e">H₂O</text><text x="240" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#0f766e">H⁺ →</text><g class="svg-anno" text-anchor="middle" font-size="11"><text x="150" y="34" font-weight="700" fill="#be123c">外電路 e⁻ →</text><text x="240" y="148" font-weight="700" fill="#0f766e">PEM</text><text x="240" y="164" font-size="10.5" fill="#0f766e">質子交換膜</text><text x="152" y="198" font-weight="700" fill="#be123c">陽極(−)：H₂→2H⁺+2e⁻</text><text x="330" y="198" font-weight="700" fill="#1d4ed8">陰極(+)：½O₂+2H⁺+2e⁻→H₂O</text><text x="240" y="220" fill="#475569">總反應：2H₂ ＋ O₂ → 2H₂O（每耗 1 mol O₂ 轉移 4 mol 電子）</text></g></svg>`
                }
              ],
              examTrend:
                "近五年學測自然科極度重視「綠色化學十二原則」、「碳中和與綠氫／藍氫／灰氫比較」、「塑膠分類回收標誌與生質可分解塑膠 PLA」等跨領域閱讀素養題。"
            },
            advanced: {
              focus: "以綠色化學「原子經濟」量化評估反應路徑，並剖析熱塑性／熱固性與可降解塑膠結構",
              keyPoints: [
                {
                  heading: "綠色化學十二原則核心精神",
                  content:
                    "主張「源頭減廢」勝於事後清理，強調提高原子經濟、使用安全無毒溶劑與原料、改用高效催化劑替代化學計量試劑、優先採用再生原料，以及設計使用後可在環境中安全降解的化學品。",
                  formula: "核心理念：防廢於未然（Prevention）＋ 催化優先 ＋ 可降解設計",
                  isExtended: false,
                  svgCaption: "綠色化學四大核心支柱：從源頭設計實現零廢棄與永續循環",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="綠色化學四大核心原則架構圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="172" y1="68" x2="210" y2="96" stroke="#16a34a" stroke-width="2"/><line x1="308" y1="68" x2="270" y2="96" stroke="#16a34a" stroke-width="2"/><line x1="172" y1="170" x2="210" y2="142" stroke="#16a34a" stroke-width="2"/><line x1="308" y1="170" x2="270" y2="142" stroke="#16a34a" stroke-width="2"/><circle cx="240" cy="118" r="44" fill="#16a34a" stroke="#15803d" stroke-width="2.2"/><text x="240" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">綠色化學</text><text x="240" y="132" text-anchor="middle" font-size="11" fill="#dcfce7">源頭減廢</text><rect x="24" y="34" width="152" height="62" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.6"/><rect x="304" y="34" width="152" height="62" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><rect x="24" y="142" width="152" height="62" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="304" y="142" width="152" height="62" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><g class="svg-anno" text-anchor="middle" font-size="11"><text x="100" y="58" font-size="12" font-weight="700" fill="#15803d">1. 預防廢棄物</text><text x="100" y="78" fill="#475569">防廢於未然勝過清理</text><text x="380" y="58" font-size="12" font-weight="700" fill="#0f766e">2. 高原子經濟</text><text x="380" y="78" fill="#475569">原料盡數進入主產物</text><text x="100" y="166" font-size="12" font-weight="700" fill="#1d4ed8">3. 催化與安全溶劑</text><text x="100" y="186" fill="#475569">高選擇性、減毒降能耗</text><text x="380" y="166" font-size="12" font-weight="700" fill="#b45309">4. 再生與可降解</text><text x="380" y="186" fill="#475569">生質原料與環境無害分解</text><text x="240" y="222" fill="#475569">核心精神：從分子與製程設計源頭降低環境衝擊</text></g></svg>`
                },
                {
                  heading: "原子經濟（Atom Economy）量化計算",
                  content:
                    "原子經濟衡量反應物總質量有多少比例真正進入「目標產物」，理想值為 100%（如加成反應、重排反應皆可達 100%）；取代與消去反應因伴隨副產物而原子經濟較低。注意：原子經濟由反應式化學計量決定，與實際實驗「產率」是兩個獨立指標！",
                  formula: "原子經濟(%) ＝ [目標產物係數×分子量 ÷ Σ(所有反應物係數×分子量)] × 100%",
                  isExtended: true,
                  svgCaption: "綠色化學原子經濟對比：直接氧化法 100% vs. 傳統氯醇法僅 25.4%",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="綠色化學原子經濟對比示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="60" width="412" height="32" rx="6" fill="#16a34a"/><rect x="34" y="138" width="105" height="32" rx="6" fill="#2563eb"/><rect x="142" y="138" width="304" height="32" rx="6" fill="#cbd5e1" stroke="#94a3b8"/><g class="svg-anno" font-size="11.5"><text x="34" y="48" font-size="12" font-weight="700" fill="#15803d">方案 A（綠色催化直接氧化）：2C₂H₄ ＋ O₂ → 2C₂H₄O</text><text x="240" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">目標產物 C₂H₄O：100%（副產物廢料 0%）</text><text x="34" y="126" font-size="12" font-weight="700" fill="#334155">方案 B（傳統氯醇法）：副產大量 CaCl₂ ＋ H₂O</text><text x="86" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">25.4%</text><text x="294" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">74.6% 無用副產物廢棄物（CaCl₂ 等）</text><rect x="34" y="186" width="412" height="36" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="208" text-anchor="middle" font-weight="700" fill="#be123c">關鍵區分：高產率 ≠ 高原子經濟（產率看損耗；原子經濟看反應式設計）</text></g></svg>`
                }
              ],
              extensions: [
                {
                  badge: "[超綱延伸]",
                  title: "原子經濟 vs. 百分產率的差異與工業路徑評估",
                  content:
                    "課內多定性介紹綠色化學；進階分析則須以原子經濟定量比較製程優劣。即使某反應實際「產率」高達 99%，若反應式本身產生大量無用副產物（如氯醇法製環氧乙烷副產 CaCl₂，原子經濟僅 25.4%），仍不符合綠色化學；反之銀催化直接氧化法（2C₂H₄ ＋ O₂ → 2C₂H₄O）原子經濟高達 100%。",
                  formula: "高產率 ≠ 高原子經濟（產率看操作損耗；原子經濟看反應式本質設計）"
                },
                {
                  badge: "[超綱延伸]",
                  title: "熱塑性塑膠 vs. 熱固性塑膠與聚乳酸（PLA）降解機制",
                  content:
                    "熱塑性塑膠（PE、PP、PET、PLA）為線性或微支鏈分子鏈，鏈間靠分子間作用力結合，加熱軟化熔融、可重複塑形回收；熱固性塑膠（酚醛樹脂電木、尿素甲醛樹脂美耐皿）具三維共價交聯網狀，耐熱不熔融但無法熔融重塑。PLA 屬生質縮合聚酯，其酯鍵可在適當溫濕度的工業堆肥條件下被微生物水解為乳酸並最終轉為 CO₂ 與水。",
                  formula: "熱塑性：線性鏈（可熔融回收）｜ 熱固性：3D 交聯網狀（不可重塑）",
                  svgCaption: "熱塑性線性分子鏈（可熔融重塑）與熱固性 3D 共價交聯網狀對比",
                  svgDiagram: `<svg viewBox="0 0 480 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="熱塑性與熱固性塑膠分子鏈結構對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="240" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="38" width="212" height="134" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="248" y="38" width="212" height="134" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><g fill="none" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"><path d="M40,74 Q82,60 126,74 T212,74"/><path d="M40,108 Q82,94 126,108 T212,108"/><path d="M40,142 Q82,128 126,142 T212,142"/></g><g stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 3"><line x1="90" y1="74" x2="90" y2="104"/><line x1="162" y1="108" x2="162" y2="138"/></g><g fill="none" stroke="#334155" stroke-width="3.2" stroke-linecap="round"><path d="M268,74 Q310,60 354,74 T440,74"/><path d="M268,108 Q310,94 354,108 T440,108"/><path d="M268,142 Q310,128 354,142 T440,142"/></g><g stroke="#e11d48" stroke-width="2.6"><line x1="298" y1="69" x2="298" y2="103"/><line x1="354" y1="74" x2="354" y2="108"/><line x1="410" y1="79" x2="410" y2="112"/><line x1="322" y1="103" x2="322" y2="137"/><line x1="382" y1="112" x2="382" y2="146"/></g><g class="svg-anno" text-anchor="middle" font-size="11"><text x="126" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">熱塑性塑膠（線性分子鏈）</text><text x="354" y="28" font-size="12.5" font-weight="700" fill="#be123c">熱固性塑膠（3D 交聯網狀）</text><text x="126" y="192" font-weight="700" fill="#1d4ed8">鏈間僅凡得瓦力 → 加熱軟化可回收</text><text x="126" y="212" fill="#475569">例：PE、PP、PET、生質可降解 PLA</text><text x="354" y="192" font-weight="700" fill="#be123c">紅線＝共價交聯 → 耐熱不可熔融重塑</text><text x="354" y="212" fill="#475569">例：電木（酚醛樹脂）、美耐皿</text></g></svg>`
                }
              ]
            }
          },
          confusions: [
            {
              title: "加成聚合物 vs. 縮合聚合物完整對照",
              compareTable: {
                headers: ["比較項目", "加成聚合物", "縮合聚合物"],
                rows: [
                  ["單體結構特徵", "含碳碳不飽和雙鍵（C＝C）", "單體兩端具雙官能基（如 –COOH、–OH、–NH₂）"],
                  ["聚合過程副產物", "無副產物（原子經濟 100%）", "脫去小分子（最常見為 H₂O 或 HCl）"],
                  ["聚合物與單體簡式", "兩者實驗式完全相同", "因脫去小分子，實驗式與原單體不同"],
                  ["常見代表實例", "PE、PP、PVC、PS、鐵氟龍(PTFE)", "PET(寶特瓶)、耐綸6,6、PLA、澱粉、蛋白質"]
                ]
              },
              trapAlert:
                "天然生物巨分子（澱粉、纖維素、蛋白質、核酸）幾乎全是「縮合聚合物」（脫水聚合），僅天然橡膠（聚異戊二烯）類似加成聚合！"
            },
            {
              title: "常考環保與能源概念迷思辨析",
              compareTable: {
                headers: ["易混淆概念組", "常見錯誤認知", "正確科學觀念"],
                rows: [
                  ["臭氧層破洞 vs. 溫室效應", "以為溫室氣體 CO₂ 會破壞臭氧層", "臭氧破洞主因是 CFCs 釋出氯自由基；全球暖化主因才是 CO₂／CH₄ 等溫室氣體"],
                  ["氫氣（一次 vs. 二次能源）", "以為氫氣開採自地底屬一次能源且絕對零碳", "氫氣是二次能源；由化石燃料製得為「灰氫」（有碳排），須由綠電電解水製得「綠氫」才低碳"],
                  ["肥皂 vs. 合成清潔劑", "以為肥皂天然所以在硬水中洗淨力更好", "肥皂在硬水易與 Ca²⁺/Mg²⁺ 沉澱成皂垢而失效；合成清潔劑在硬水中仍維持洗淨力"]
                ]
              },
              trapAlert:
                "「生質塑膠」不一定「可生物分解」，反之亦然！例如生質 PE 雖以甘蔗乙醇為原料，但結構與石化 PE 完全相同，仍無法自然生物分解；PLA 則同時兼具生質原料與工業堆肥可分解性。"
            }
          ],
          questions: [
            {
              id: "g1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "官能基基礎",
              stem: "下列常見有機化合物與其主要官能基的配對，何者正確？",
              options: [
                { label: "A", text: "乙醇（CH₃CH₂OH）— 羧基" },
                { label: "B", text: "乙酸（CH₃COOH）— 羧基" },
                { label: "C", text: "乙酸乙酯（CH₃COOCH₂CH₃）— 醚基" },
                { label: "D", text: "丙酮（CH₃COCH₃）— 醛基" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：對照各分子的官能基結構：乙醇含羥基（–OH）、乙酸含羧基（–COOH）、乙酸乙酯含酯基（–COO–）、丙酮含酮基（–CO–）。",
                  "步驟 2：核對選項，僅乙酸與羧基的配對完全正確。"
                ],
                conceptBasis: "常見有機化合物（醇、酸、酯、醛、酮、醚）官能基識別。",
                optionAnalysis: {
                  A: "錯誤原因：乙醇的官能基為羥基（–OH），屬於醇類，非羧基。",
                  B: "正確原因：乙酸（醋酸）結構為 CH₃COOH，含有羧基（–COOH），屬羧酸類。",
                  C: "錯誤原因：乙酸乙酯含酯基（–COO–），非醚基（–O–）。",
                  D: "錯誤原因：丙酮的羰基（C＝O）位於碳鏈中間兩碳之間，屬於酮基；醛基（–CHO）須位於碳鏈末端。"
                }
              }
            },
            {
              id: "g1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "生活化學基礎",
              stem: "關於傳統肥皂（如硬脂酸鈉 C₁₇H₃₅COONa）與合成清潔劑的比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "肥皂分子全身皆具高度親水性，故能直接將油污溶解於純水中" },
                { label: "B", text: "肥皂在硬水（含 Ca²⁺、Mg²⁺）中易形成不溶性皂垢，降低洗淨力" },
                { label: "C", text: "肥皂水溶液通常呈弱酸性，有助於中和皮膚鹼性分泌物" },
                { label: "D", text: "合成清潔劑在硬水中會比肥皂更迅速地產生大量白色沉澱" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：肥皂分子為兩親結構（親油長碳鏈 ＋ 親水 –COO⁻ 離子端），藉乳化形成微胞去除油污。",
                  "步驟 2：肥皂為強鹼弱酸鹽，水溶液呈弱鹼性；遇硬水中 Ca²⁺、Mg²⁺ 會生成難溶脂肪酸鈣／鎂沉澱（皂垢）。",
                  "步驟 3：合成清潔劑（如烷基苯磺酸鈉）之鈣、鎂鹽仍溶於水，故在硬水中不生皂垢。"
                ],
                conceptBasis: "肥皂與合成清潔劑的結構、酸鹼性及硬水適應性差異。",
                optionAnalysis: {
                  A: "錯誤原因：肥皂同時具有「親油端」與「親水端」，靠親油端插入油滴形成乳化微胞去污，並非全身親水。",
                  B: "正確原因：硬水中的 Ca²⁺、Mg²⁺ 會與脂肪酸根結合產生不溶沉澱（皂垢），大幅降低去污效果。",
                  C: "錯誤原因：肥皂（脂肪酸鈉）屬於弱酸強鹼鹽，水溶液呈「弱鹼性」，而非弱酸性。",
                  D: "錯誤原因：合成清潔劑的優勢正是在硬水中「不易」與 Ca²⁺、Mg²⁺ 沉澱。"
                }
              }
            },
            {
              id: "g1-2-u3-q3",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "環境永續基礎",
              stem: "下列重大環境問題與其主要肇因物質的配對，何者正確？",
              options: [
                { label: "A", text: "臭氧層破洞 — 二氧化碳（CO₂）" },
                { label: "B", text: "酸雨（雨水 pH ＜ 5.0）— 硫氧化物（SOx）與氮氧化物（NOx）" },
                { label: "C", text: "溫室效應加劇 — 氮氣（N₂）與氧氣（O₂）" },
                { label: "D", text: "河川水體優養化 — 惰性氣體氬（Ar）" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：正常雨水溶有 CO₂ 呈弱酸性（pH 約 5.6）；當空氣中 SOx（如 SO₂）與 NOx 溶於雨水生成硫酸與硝酸，使雨水 pH 低於 5.0 即稱酸雨。",
                  "步驟 2：其餘三項配對皆張冠李戴（破洞為 CFCs、溫室氣體為 CO₂/CH₄ 等、優養化為氮磷營養鹽）。"
                ],
                conceptBasis: "酸雨、臭氧層破壞、溫室效應與優養化之主要化學成因。",
                optionAnalysis: {
                  A: "錯誤原因：破壞臭氧層的主因是氟氯碳化物（CFCs）與海龍等含氯／溴化合物，非二氧化碳。",
                  B: "正確原因：SOx 與 NOx 在大氣中經氧化溶於水形成強酸（H₂SO₄、HNO₃），是酸雨的主要來源。",
                  C: "錯誤原因：N₂ 與 O₂ 幾乎不吸收地表紅外線，不屬於溫室氣體；主要溫室氣體為 CO₂、CH₄、N₂O 與水氣。",
                  D: "錯誤原因：水體優養化是由農業化肥、含磷清潔劑與生活污水中的「氮、磷」營養鹽過量造成，與惰性氣體無關。"
                }
              }
            },
            {
              id: "g1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "同分異構物比較",
              stem: "乙醇（CH₃CH₂OH）與二甲醚（CH₃OCH₃）的分子式皆為 C₂H₆O，但常溫下乙醇為液體（沸點 78°C）且與水互溶，二甲醚為氣體（沸點 -24°C）且難溶於水。下列敘述何者正確？",
              options: [
                { label: "A", text: "乙醇與二甲醚互為同素異形體" },
                { label: "B", text: "乙醇分子間可形成氫鍵，且能與水分子形成氫鍵，因此沸點較高且易溶於水" },
                { label: "C", text: "兩者的化學性質完全相同，皆能與金屬鈉劇烈反應產生氫氣" },
                { label: "D", text: "乙醇的分子量遠大於二甲醚，故分子間凡得瓦力較強而沸點較高" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：乙醇與二甲醚分子式相同（C₂H₆O，分子量皆 46）、構造式不同，互為「同分異構物」。",
                  "步驟 2：乙醇具 –OH 基團，氫直接接於高電負度氧上，分子間及與水分子間均可形成強烈氫鍵，大幅提升沸點與水溶性；二甲醚無 O–H 鍵，分子間無法自成氫鍵。",
                  "步驟 3：僅具活潑 –OH 的乙醇可與金屬鈉反應釋出 H₂，二甲醚不反應。"
                ],
                conceptBasis: "同分異構物定義、分子間氫鍵對沸點與溶解度的影響及官能基化性差異。",
                optionAnalysis: {
                  A: "錯誤原因：同素異形體專指同種元素的不同單質（如 O₂ 與 O₃）；乙醇與二甲醚為化合物，應稱「同分異構物」。",
                  B: "正確原因：乙醇的 –OH 使其能形成分子間氫鍵並與水互溶，完美解釋兩者沸點相差逾 100°C 的現象。",
                  C: "錯誤原因：兩者官能基不同，化學性質迥異；二甲醚不含 –OH，不與金屬鈉反應產生氫氣。",
                  D: "錯誤原因：兩者分子式皆為 C₂H₆O，分子量完全相同（均為 46）。"
                }
              }
            },
            {
              id: "g1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "聚合物分類高頻",
              stem: "日常生活中常見的塑膠與合成纖維各有不同聚合機制。下列哪一組聚合物「皆屬於縮合聚合物（聚合過程伴隨脫去小分子如 H₂O）」？",
              options: [
                { label: "A", text: "聚乙烯（PE）與聚氯乙烯（PVC）" },
                { label: "B", text: "聚對苯二甲酸乙二酯（PET）與耐綸 6,6（Nylon 6,6）" },
                { label: "C", text: "聚苯乙烯（PS）與澱粉" },
                { label: "D", text: "聚丙烯（PP）與蛋白質" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：分類常見加成聚合物（由含 C＝C 單體加成聚合，無副產物）：PE、PP、PVC、PS。",
                  "步驟 2：分類常見縮合聚合物（脫水縮合）：PET（對苯二甲酸 ＋ 乙二醇脫水成聚酯）、耐綸 6,6（己二酸 ＋ 己二胺脫水成聚醯胺）、澱粉、蛋白質。"
                ],
                conceptBasis: "加成聚合與縮合聚合之常見塑膠、纖維與生物巨分子代表判別。",
                optionAnalysis: {
                  A: "錯誤原因：PE（乙烯單體）與 PVC（氯乙烯單體）皆為加成聚合物。",
                  B: "正確原因：PET（寶特瓶）為聚酯縮合聚合物，耐綸 6,6 為聚醯胺縮合聚合物，兩者聚合皆脫水。",
                  C: "錯誤原因：澱粉屬縮合聚合物，但 PS（聚苯乙烯）為加成聚合物。",
                  D: "錯誤原因：蛋白質屬縮合聚合物，但 PP（聚丙烯）為加成聚合物。"
                }
              }
            },
            {
              id: "g1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "酯化實驗素養",
              stem: "實驗室將乙酸（CH₃COOH）與乙醇（CH₃CH₂OH）混合，加入數滴濃硫酸並隔水加熱，產生具水果香氣的乙酸乙酯。下列關於此實驗的敘述，何者正確？",
              options: [
                { label: "A", text: "濃硫酸在此反應中主要扮演氧化劑，使乙醇氧化成酯" },
                { label: "B", text: "生成的乙酸乙酯難溶於水且密度小於水，靜置分層後會浮於水溶液上層" },
                { label: "C", text: "此反應為不可逆的酸鹼中和反應，在室溫下瞬間完全反應" },
                { label: "D", text: "若改以乙酸與正丙醇反應，生成的酯類名稱為丙酸乙酯" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：酯化反應式：CH₃COOH ＋ C₂H₅OH ⇌ CH₃COOC₂H₅ ＋ H₂O（濃硫酸催化、加熱）。",
                  "步驟 2：濃硫酸扮演「催化劑（加速反應）」與「脫水劑（吸收生成的水，利於平衡右移）」，非氧化劑。",
                  "步驟 3：乙酸乙酯難溶於水且密度約 0.90 g/cm³ ＜ 1.0 g/cm³，會浮於水層上方。"
                ],
                conceptBasis: "酯化反應條件、催化劑角色、酯類物性與系統命名規則。",
                optionAnalysis: {
                  A: "錯誤原因：濃硫酸作為催化劑與脫水劑；酯化反應各元素氧化數不變，並非氧化還原反應。",
                  B: "正確原因：乙酸乙酯極性低難溶於水且密度小於水，常滴入飽和碳酸鈉溶液上方觀察油層浮出並聞果香。",
                  C: "錯誤原因：酯化反應為速率較慢的可逆縮合反應（非酸鹼中和），必須加熱與酸催化才具明顯速率。",
                  D: "錯誤原因：酯類命名為「某酸某酯」（酸在前、醇在後），乙酸與正丙醇反應應生成「乙酸丙酯」，非丙酸乙酯。"
                }
              }
            },
            {
              id: "g1-2-u3-q7",
              difficulty: "advanced",
              isExtended: false,
              sourceTag: "學測能源素養",
              stem: "某鹼性氫氧燃料電池的總反應為 2H₂(g) ＋ O₂(g) → 2H₂O(l)，運作時將氫氣通入負極（陽極）、氧氣通入正極（陰極）。關於此電池與氫能的敘述，何者正確？",
              options: [
                { label: "A", text: "氧氣通入負極發生氧化反應，氫氣通入正極發生還原反應" },
                { label: "B", text: "每消耗 1 mol O₂，外電路流過 4 mol 電子，且反應唯一產物為水" },
                { label: "C", text: "氫氣屬於自然界可直接大量開採的一次能源，因此使用氫能完全不具碳足跡" },
                { label: "D", text: "燃料電池的本質是先將化學能燃燒為熱能，再推動渦輪機發電" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：確認電極半反應：陽極（負極）H₂ 氧化（0 → +1）；陰極（正極）O₂ 還原（0 → -2）。",
                  "步驟 2：計算電子轉移：每 1 mol O₂ 含 2 mol O 原子，每個 O 降 2 價（0 → -2），共獲得 4 mol 電子（對應 2 mol H₂ 失去 4 mol 電子）。",
                  "步驟 3：能源屬性：氫氣須由天然氣重組（灰氫，有碳排）或再生電力電解水（綠氫）製得，屬於「二次能源」；燃料電池直接將化學能轉化為電能，不經燃燒與渦輪機。"
                ],
                conceptBasis: "氫氧燃料電池電化學計量與一次／二次能源、灰氫／綠氫永續觀念。",
                optionAnalysis: {
                  A: "錯誤原因：電極與反應完全顛倒，應為氫氣在負極（陽極）氧化、氧氣在正極（陰極）還原。",
                  B: "正確原因：1 mol O₂ 還原成 2 mol H₂O 轉移 4 mol 電子，且運作時末端排放僅為純水。",
                  C: "錯誤原因：地球自然界幾乎無游離態氫氣可開採，氫氣為二次能源；若由化石燃料製氫仍會產生顯著碳排放。",
                  D: "錯誤原因：燃料電池透過電化學反應「直接」將化學能轉化為電能，無須經燃燒熱機循環，故能源轉換效率高。"
                }
              }
            },
            {
              id: "g1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 綠色化學原子經濟",
              stem: "[超綱延伸] 綠色化學定義「原子經濟(%) ＝ [目標產物係數×分子量 ÷ 所有反應物總分子量] × 100%」。工業製備環氧乙烷（C₂H₄O，分子量 ＝ 44）有兩條路徑：路徑一（直接氧化法）：2C₂H₄ ＋ O₂ → 2C₂H₄O；路徑二（氯醇法）：C₂H₄ ＋ Cl₂ ＋ Ca(OH)₂ → C₂H₄O ＋ CaCl₂ ＋ H₂O。已知分子量 C₂H₄ ＝ 28、O₂ ＝ 32、Cl₂ ＝ 71、Ca(OH)₂ ＝ 74，則路徑一與路徑二的原子經濟分別約為何？",
              options: [
                { label: "A", text: "路徑一 100%，路徑二約 25.4%" },
                { label: "B", text: "路徑一 50%，路徑二約 50.8%" },
                { label: "C", text: "路徑一 100%，路徑二約 44.4%" },
                { label: "D", text: "路徑一 88%，路徑二約 44.0%" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "步驟 1：計算路徑一：所有反應物總質量 ＝ 2×28 ＋ 32 ＝ 88；目標產物 2C₂H₄O ＝ 2×44 ＝ 88。無任何副產物，原子經濟 ＝ (88 ÷ 88) × 100% ＝ 100%。",
                  "步驟 2：計算路徑二：所有反應物總質量 ＝ 28 ＋ 71 ＋ 74 ＝ 173（驗算產物：44 ＋ 111 ＋ 18 ＝ 173，質量守恆吻合）。",
                  "步驟 3：路徑二目標產物僅 1 mol C₂H₄O（44），故原子經濟 ＝ (44 ÷ 173) × 100% ≈ 25.4%。",
                  "步驟 4：路徑一大幅避免大量廢鹽 CaCl₂ 生成，明顯更符合綠色化學原則。"
                ],
                conceptBasis: "綠色化學原子經濟（Atom Economy）定量計算與工業製程永續評估。",
                optionAnalysis: {
                  A: "正確原因：路徑一無副產物達 100%，路徑二 44 ÷ 173 × 100% ≈ 25.4%，兩者完全準確。",
                  B: "錯誤原因：計算路徑一時忘記將產物分子量乘以係數 2（誤算 44 ÷ 88 ＝ 50%），路徑二亦錯乘 2 倍。",
                  C: "錯誤原因：路徑二分母漏計反應物 Ca(OH)₂（74），誤算為 44 ÷ (28 ＋ 71) × 100% ＝ 44.4%。",
                  D: "錯誤原因：誤將目標產物總分子量（路徑一 2×44 ＝ 88、路徑二 44）直接當成百分比數值，未除以反應物總重。"
                }
              }
            },
            {
              id: "g1-2-u3-q9",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 熱塑性與熱固性塑膠",
              stem: "[超綱延伸] 聚合物的熱性質取決於其分子鏈結構。關於「熱塑性塑膠（如 PE、PET、PLA）」與「熱固性塑膠（如電木酚醛樹脂、美耐皿）」的比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "熱固性塑膠為線性長鏈結構，因此加熱後容易軟化並重新塑形" },
                { label: "B", text: "熱塑性塑膠分子鏈間主要靠分子間作用力維繫，加熱可熔融重塑，較利於機械回收" },
                { label: "C", text: "電木（酚醛樹脂）屬於熱塑性塑膠，常用於製造一次性透明寶特瓶" },
                { label: "D", text: "聚乳酸（PLA）為加成聚合物，因不含酯鍵而可在室溫純水中瞬間分解" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "步驟 1：熱塑性塑膠（PE、PP、PET、PLA）由線性或微支鏈長鏈構成，鏈間以凡得瓦力或氫鍵結合，受熱克服分子間力而軟化熔融，冷卻再硬化，可重複回收塑形。",
                  "步驟 2：熱固性塑膠（電木、美耐皿）在加工時分子鏈間形成大量共價交聯成三維立體網狀，耐熱不熔融（過熱直接焦化分解），無法熔融重塑。",
                  "步驟 3：聚乳酸（PLA）由乳酸縮合聚合而成，主鏈含大量酯鍵，需在特定溫濕度的工業堆肥環境下由微生物水解分解，並非在常溫水中瞬間分解。"
                ],
                conceptBasis: "熱塑性與熱固性聚合物微觀網狀／鏈狀結構差異及 PLA 可降解條件。",
                optionAnalysis: {
                  A: "錯誤原因：熱固性塑膠為「三維立體共價交聯網狀」，加熱不軟化亦無法重塑。",
                  B: "正確原因：準確說明熱塑性塑膠因鏈間為分子間作用力而具可熔融重塑與機械回收特性。",
                  C: "錯誤原因：電木屬於耐熱絕緣的「熱固性塑膠」（用於電器開關、鍋具握把）；寶特瓶材質為熱塑性的 PET。",
                  D: "錯誤原因：PLA 屬於「縮合聚合物」且分子鏈富含酯鍵，一般室溫純水中穩定，須在工業堆肥（高溫高濕與微生物）下才能有效分解。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
