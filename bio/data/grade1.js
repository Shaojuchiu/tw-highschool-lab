window.BIO_DATA_G1 = {
  gradeId: "b1",
  gradeLabel: "高一必修生物",
  semesters: [
    {
      semesterId: "b1-1",
      semesterLabel: "一上",
      bookTitle: "必修生物上：細胞構造、能量代謝與細胞分裂",
      units: [
        {
          id: "b1-1-u1",
          gradeId: "b1",
          gradeLabel: "高一",
          semesterId: "b1-1",
          semesterLabel: "一上",
          bookLabel: "必修生物",
          track: "必修",
          code: "Ch1",
          title: "細胞的構造、胞器與物質運輸",
          subtitle: "原核／真核細胞、流體鑲嵌模型、滲透作用與主動運輸、顯微鏡測量",
          examTags: ["學測必考", "108課綱核心", "胞器功能", "跨膜運輸", "顯微鏡實驗"],
          summary:
            "從細胞學說出發，區分原核與真核細胞及動植物細胞構造差異，理解細胞膜流體鑲嵌模型如何調控被動與主動運輸，並熟練複式顯微鏡測微器換算與滲透壓實驗判讀。",
          lessons: {
            basic: {
              focus: "辨識原核與真核細胞核心差異、主要胞器功能與細胞膜基本結構",
              keyPoints: [
                {
                  heading: "原核細胞與真核細胞的構造對比",
                  content:
                    "所有細胞皆具有細胞膜、細胞質、核糖體與遺傳物質 DNA。原核細胞（如細菌、藍綠菌）缺乏核膜與膜狀胞器，遺傳物質為環狀 DNA 位於類核區；真核細胞（動、植物、真菌、原生生物）具核膜包覆的細胞核，並含粒線體、內質網、高基氏體等膜狀胞器，能進行區域化代謝分工。",
                  formula: "共同基本構造：細胞膜 ＋ 細胞質 ＋ 核糖體 ＋ DNA",
                  svgCaption: "原核細胞與真核細胞核心構造對比：核膜與膜狀胞器為關鍵分界",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="原核與真核細胞構造比較" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="38" width="212" height="162" rx="10" fill="#ffffff" stroke="#0d9488" stroke-width="1.8"/><rect x="250" y="38" width="212" height="162" rx="10" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/><rect x="52" y="76" width="144" height="82" rx="40" fill="#f0fdfa" stroke="#0f766e" stroke-width="3"/><rect x="59" y="83" width="130" height="68" rx="34" fill="#ccfbf1" stroke="#14b8a6" stroke-width="1.5"/><path d="M96,104 C112,92 138,100 132,118 C126,136 94,132 102,116 C108,106 124,114 118,124" fill="none" stroke="#be123c" stroke-width="2.2"/><circle cx="76" cy="112" r="2.8" fill="#334155"/><circle cx="154" cy="108" r="2.8" fill="#334155"/><circle cx="164" cy="126" r="2.8" fill="#334155"/><circle cx="84" cy="130" r="2.8" fill="#334155"/><path d="M196,117 Q214,108 222,120" fill="none" stroke="#0f766e" stroke-width="2"/><ellipse cx="356" cy="118" rx="84" ry="52" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/><circle cx="348" cy="114" r="24" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/><circle cx="352" cy="112" r="7" fill="#1e40af"/><ellipse cx="404" cy="102" rx="15" ry="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><path d="M393,102 Q399,98 404,102 Q409,106 415,102" fill="none" stroke="#d97706" stroke-width="1.2"/><path d="M312,96 Q304,114 314,134 M304,100 Q296,114 306,130" fill="none" stroke="#7c3aed" stroke-width="2"/><path d="M382,138 Q396,132 406,140 M384,145 Q396,139 404,147" fill="none" stroke="#059669" stroke-width="2"/><g class="svg-anno" text-anchor="middle"><text x="124" y="28" font-size="13" font-weight="700" fill="#0f766e">原核細胞（如細菌）</text><text x="356" y="28" font-size="13" font-weight="700" fill="#1d4ed8">真核細胞（如動物細胞）</text><text x="124" y="64" font-size="11" fill="#475569">無核膜・無膜狀胞器</text><text x="356" y="60" font-size="11" fill="#475569">具核膜・具多種膜狀胞器</text><text x="124" y="182" font-size="11" font-weight="600" fill="#be123c">環狀 DNA（類核）＋ 70S 核糖體</text><text x="356" y="182" font-size="11" font-weight="600" fill="#1d4ed8">線性 DNA（核內）＋ 粒線體/內質網</text><rect x="18" y="212" width="444" height="34" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/><text x="240" y="233" font-size="11.5" font-weight="600" fill="#1e293b">兩者皆具：細胞膜、細胞質、核糖體（無膜胞器）、遺傳物質 DNA</text></g></svg>`
                },
                {
                  heading: "細胞膜的流體鑲嵌模型",
                  content:
                    "細胞膜主要由「磷脂雙層」構成，親水性磷酸頭朝向膜內外水相，疏水性脂肪酸尾相對朝內。膜上鑲嵌多種蛋白質（通道蛋白、載體蛋白、受體蛋白與酵素），外側常接有醣類形成醣蛋白或醣脂負責細胞辨識；動物細胞膜中另含膽固醇以調節膜的流動性與穩定度。",
                  formula: "細胞膜核心成分 ＝ 磷脂雙層 ＋ 膜蛋白 ＋ 醣類（外側）＋ 膽固醇（動物）",
                  svgCaption: "流體鑲嵌模型：磷脂雙層具選擇通透性，膜蛋白執行運輸與訊號辨識",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="細胞膜流體鑲嵌模型示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="50" width="440" height="140" rx="8" fill="#ffffff" stroke="#e2e8f0"/><g fill="#f59e0b" stroke="#b45309" stroke-width="1.2"><circle cx="48" cy="96" r="8"/><circle cx="68" cy="96" r="8"/><circle cx="88" cy="96" r="8"/><circle cx="108" cy="96" r="8"/><circle cx="128" cy="96" r="8"/><circle cx="198" cy="96" r="8"/><circle cx="218" cy="96" r="8"/><circle cx="238" cy="96" r="8"/><circle cx="258" cy="96" r="8"/><circle cx="332" cy="96" r="8"/><circle cx="352" cy="96" r="8"/><circle cx="372" cy="96" r="8"/><circle cx="392" cy="96" r="8"/><circle cx="412" cy="96" r="8"/><circle cx="432" cy="96" r="8"/></g><g fill="#f59e0b" stroke="#b45309" stroke-width="1.2"><circle cx="48" cy="148" r="8"/><circle cx="68" cy="148" r="8"/><circle cx="88" cy="148" r="8"/><circle cx="108" cy="148" r="8"/><circle cx="128" cy="148" r="8"/><circle cx="198" cy="148" r="8"/><circle cx="218" cy="148" r="8"/><circle cx="238" cy="148" r="8"/><circle cx="258" cy="148" r="8"/><circle cx="332" cy="148" r="8"/><circle cx="352" cy="148" r="8"/><circle cx="372" cy="148" r="8"/><circle cx="392" cy="148" r="8"/><circle cx="412" cy="148" r="8"/><circle cx="432" cy="148" r="8"/></g><g stroke="#d97706" stroke-width="1.5"><line x1="45" y1="104" x2="45" y2="120"/><line x1="51" y1="104" x2="51" y2="120"/><line x1="65" y1="104" x2="65" y2="120"/><line x1="71" y1="104" x2="71" y2="120"/><line x1="85" y1="104" x2="85" y2="120"/><line x1="91" y1="104" x2="91" y2="120"/><line x1="105" y1="104" x2="105" y2="120"/><line x1="111" y1="104" x2="111" y2="120"/><line x1="125" y1="104" x2="125" y2="120"/><line x1="131" y1="104" x2="131" y2="120"/><line x1="195" y1="104" x2="195" y2="120"/><line x1="201" y1="104" x2="201" y2="120"/><line x1="215" y1="104" x2="215" y2="120"/><line x1="221" y1="104" x2="221" y2="120"/><line x1="235" y1="104" x2="235" y2="120"/><line x1="241" y1="104" x2="241" y2="120"/><line x1="255" y1="104" x2="255" y2="120"/><line x1="261" y1="104" x2="261" y2="120"/><line x1="329" y1="104" x2="329" y2="120"/><line x1="335" y1="104" x2="335" y2="120"/><line x1="349" y1="104" x2="349" y2="120"/><line x1="355" y1="104" x2="355" y2="120"/><line x1="369" y1="104" x2="369" y2="120"/><line x1="375" y1="104" x2="375" y2="120"/><line x1="389" y1="104" x2="389" y2="120"/><line x1="395" y1="104" x2="395" y2="120"/><line x1="409" y1="104" x2="409" y2="120"/><line x1="415" y1="104" x2="415" y2="120"/><line x1="429" y1="104" x2="429" y2="120"/><line x1="435" y1="104" x2="435" y2="120"/><line x1="45" y1="124" x2="45" y2="140"/><line x1="51" y1="124" x2="51" y2="140"/><line x1="65" y1="124" x2="65" y2="140"/><line x1="71" y1="124" x2="71" y2="140"/><line x1="85" y1="124" x2="85" y2="140"/><line x1="91" y1="124" x2="91" y2="140"/><line x1="105" y1="124" x2="105" y2="140"/><line x1="111" y1="124" x2="111" y2="140"/><line x1="125" y1="124" x2="125" y2="140"/><line x1="131" y1="124" x2="131" y2="140"/><line x1="195" y1="124" x2="195" y2="140"/><line x1="201" y1="124" x2="201" y2="140"/><line x1="215" y1="124" x2="215" y2="140"/><line x1="221" y1="124" x2="221" y2="140"/><line x1="235" y1="124" x2="235" y2="140"/><line x1="241" y1="124" x2="241" y2="140"/><line x1="255" y1="124" x2="255" y2="140"/><line x1="261" y1="124" x2="261" y2="140"/><line x1="329" y1="124" x2="329" y2="140"/><line x1="335" y1="124" x2="335" y2="140"/><line x1="349" y1="124" x2="349" y2="140"/><line x1="355" y1="124" x2="355" y2="140"/><line x1="369" y1="124" x2="369" y2="140"/><line x1="375" y1="124" x2="375" y2="140"/><line x1="389" y1="124" x2="389" y2="140"/><line x1="395" y1="124" x2="395" y2="140"/><line x1="409" y1="124" x2="409" y2="140"/><line x1="415" y1="124" x2="415" y2="140"/><line x1="429" y1="124" x2="429" y2="140"/><line x1="435" y1="124" x2="435" y2="140"/></g><rect x="144" y="80" width="16" height="84" rx="7" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/><rect x="166" y="80" width="16" height="84" rx="7" fill="#3b82f6" stroke="#1d4ed8" stroke-width="1.5"/><rect x="276" y="80" width="40" height="84" rx="12" fill="#8b5cf6" stroke="#6d28d9" stroke-width="1.6"/><polyline points="296,80 288,68 296,60 306,66" fill="none" stroke="#059669" stroke-width="2.2"/><circle cx="288" cy="68" r="3" fill="#10b981"/><circle cx="296" cy="60" r="3" fill="#10b981"/><circle cx="306" cy="66" r="3" fill="#10b981"/><polygon points="228,112 234,122 228,132 222,122" fill="#e11d48"/><g class="svg-anno" font-size="11"><text x="240" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">細胞膜流體鑲嵌模型（Fluid Mosaic Model）</text><text x="86" y="72" text-anchor="middle" font-weight="700" fill="#b45309">親水頭（朝外）</text><text x="163" y="72" text-anchor="middle" font-weight="700" fill="#1d4ed8">通道蛋白</text><text x="348" y="68" text-anchor="start" font-weight="700" fill="#059669">醣蛋白（細胞辨識）</text><text x="86" y="178" text-anchor="middle" fill="#475569">疏水尾（朝內）</text><text x="228" y="178" text-anchor="middle" font-weight="700" fill="#be123c">膽固醇（調控流動性）</text><text x="372" y="178" text-anchor="middle" font-weight="700" fill="#6d28d9">跨膜受體/載體蛋白</text><text x="240" y="218" text-anchor="middle" fill="#334155">上方：細胞外液（具醣鏈辨識標記）｜ 下方：細胞質側</text><text x="240" y="238" text-anchor="middle" fill="#64748b">磷脂與膜蛋白可在膜平面側向移動，呈現「流體」特性</text></g></svg>`
                }
              ],
              quickCheck:
                "快速記憶：無膜胞器為核糖體、中心粒；雙層膜胞器為細胞核、粒線體、葉綠體；單層膜胞器為內質網、高基氏體、溶體、液胞、過氧化體。"
            },
            standard: {
              focus: "掌握滲透作用對動植物細胞的影響，以及被動運輸、主動運輸與囊泡運輸的區別",
              keyPoints: [
                {
                  heading: "滲透作用與細胞膨壓／質離現象",
                  content:
                    "滲透作用指水分子經由半透膜，由溶質濃度低（水分子濃度高）往溶質濃度高（水分子濃度低）淨移動。動物細胞無細胞壁，在低張溶液中會吸水脹破，在高張溶液中會萎縮；植物細胞具細胞壁，在低張溶液中吸水產生「膨壓」維持堅挺不脹破，在高張溶液中則發生「質離」（細胞膜與細胞壁分離）。",
                  formula: "水分子淨移動方向：低張溶液（低溶質） → 高張溶液（高溶質）",
                  svgCaption: "動物細胞與植物細胞置於低張、等張、高張溶液中的形態變化",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="滲透作用對動植物細胞的影響" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="136" height="176" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/><rect x="172" y="42" width="136" height="176" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/><rect x="324" y="42" width="136" height="176" rx="8" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.5"/><circle cx="88" cy="86" r="22" fill="#fca5a5" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 3"/><ellipse cx="240" cy="86" rx="22" ry="15" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/><ellipse cx="240" cy="86" rx="9" ry="5" fill="#fecaca"/><path d="M372,86 Q378,72 392,76 Q404,68 412,82 Q418,96 402,98 Q388,104 378,94 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/><rect x="58" y="138" width="60" height="44" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/><rect x="63" y="143" width="50" height="34" rx="4" fill="#86efac" stroke="#16a34a" stroke-width="1.4"/><ellipse cx="88" cy="160" rx="18" ry="11" fill="#38bdf8" opacity="0.8"/><rect x="210" y="138" width="60" height="44" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/><rect x="216" y="144" width="48" height="32" rx="4" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.4"/><ellipse cx="240" cy="160" rx="12" ry="8" fill="#38bdf8" opacity="0.7"/><rect x="362" y="138" width="60" height="44" rx="6" fill="#fef2f2" stroke="#15803d" stroke-width="2.5"/><path d="M376,149 Q392,154 408,149 Q404,160 408,171 Q392,166 376,171 Q380,160 376,149 Z" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.5"/><ellipse cx="392" cy="160" rx="6" ry="4" fill="#38bdf8" opacity="0.8"/><g class="svg-anno" text-anchor="middle"><text x="88" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">低張溶液（水淨入）</text><text x="240" y="28" font-size="12.5" font-weight="700" fill="#15803d">等張溶液（動態平衡）</text><text x="392" y="28" font-size="12.5" font-weight="700" fill="#be123c">高張溶液（水淨出）</text><text x="88" y="124" font-size="11" font-weight="700" fill="#dc2626">紅血球：脹破</text><text x="240" y="124" font-size="11" font-weight="700" fill="#15803d">紅血球：雙凹圓盤</text><text x="392" y="124" font-size="11" font-weight="700" fill="#be123c">紅血球：萎縮皺縮</text><text x="88" y="204" font-size="11" font-weight="700" fill="#0369a1">植物：膨壓大（堅挺）</text><text x="240" y="204" font-size="11" font-weight="700" fill="#15803d">植物：鬆軟（無淨流）</text><text x="392" y="204" font-size="11" font-weight="700" fill="#be123c">植物：質離現象</text><text x="240" y="242" font-size="11.5" fill="#334155">等張時水分子仍雙向進出，只是進出速率相等，淨移動量為零</text></g></svg>`
                },
                {
                  heading: "跨膜物質運輸的四種主要機制",
                  content:
                    "依是否耗能（ATP）與運輸蛋白參與分類：1. 簡單擴散（O₂、CO₂、脂溶性小分子，順濃度、不耗能、不需蛋白）；2. 促進性擴散（葡萄糖、離子、水經通道／載體蛋白，順濃度、不耗能）；3. 主動運輸（如 Na⁺-K⁺ 幫浦、根毛吸收礦物質，逆濃度、耗 ATP、需幫浦蛋白）；4. 胞吞與胞吐（大分子或顆粒，需耗能並透過囊泡融合）。",
                  formula: "被動運輸（順濃度、不耗 ATP）vs. 主動運輸（逆濃度、耗 ATP）",
                  svgCaption: "四種跨膜運輸路徑比較：濃度梯度、運輸蛋白與 ATP 消耗對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="四種跨膜物質運輸機制對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u1-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0284c7"/></marker><marker id="bio-b1-1-u1-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="98" width="444" height="44" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.6"/><line x1="128" y1="36" x2="128" y2="210" stroke="#cbd5e1" stroke-dasharray="4 3"/><line x1="244" y1="36" x2="244" y2="210" stroke="#cbd5e1" stroke-dasharray="4 3"/><line x1="360" y1="36" x2="360" y2="210" stroke="#cbd5e1" stroke-dasharray="4 3"/><circle cx="62" cy="64" r="5" fill="#0284c7"/><circle cx="76" cy="58" r="5" fill="#0284c7"/><circle cx="88" cy="68" r="5" fill="#0284c7"/><line x1="74" y1="78" x2="74" y2="164" stroke="#0284c7" stroke-width="2.2" marker-end="url(#bio-b1-1-u1-arr1)"/><rect x="170" y="90" width="12" height="60" rx="5" fill="#3b82f6"/><rect x="190" y="90" width="12" height="60" rx="5" fill="#3b82f6"/><circle cx="176" cy="62" r="5" fill="#0284c7"/><circle cx="192" cy="66" r="5" fill="#0284c7"/><line x1="186" y1="76" x2="186" y2="164" stroke="#0284c7" stroke-width="2.2" marker-end="url(#bio-b1-1-u1-arr1)"/><rect x="284" y="90" width="36" height="60" rx="10" fill="#f43f5e"/><circle cx="302" cy="174" r="5" fill="#e11d48"/><line x1="302" y1="164" x2="302" y2="76" stroke="#e11d48" stroke-width="2.2" marker-end="url(#bio-b1-1-u1-arr2)"/><rect x="272" y="154" width="32" height="16" rx="4" fill="#fef08a" stroke="#ca8a04"/><circle cx="414" cy="70" r="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><circle cx="410" cy="68" r="3" fill="#7c3aed"/><circle cx="418" cy="72" r="3" fill="#7c3aed"/><circle cx="414" cy="166" r="14" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="414" y1="88" x2="414" y2="146" stroke="#7c3aed" stroke-width="2" marker-end="url(#bio-b1-1-u1-arr2)"/><g class="svg-anno" text-anchor="middle"><text x="74" y="30" font-size="12" font-weight="700" fill="#0369a1">簡單擴散</text><text x="186" y="30" font-size="12" font-weight="700" fill="#1d4ed8">促進性擴散</text><text x="302" y="30" font-size="12" font-weight="700" fill="#be123c">主動運輸</text><text x="414" y="30" font-size="12" font-weight="700" fill="#6d28d9">胞吞／胞吐</text><text x="288" y="166" font-size="9.5" font-weight="700" fill="#854d0e">ATP</text><text x="74" y="196" font-size="10.5" fill="#334155">O₂、CO₂</text><text x="186" y="196" font-size="10.5" fill="#334155">葡萄糖、離子</text><text x="302" y="196" font-size="10.5" fill="#be123c">逆濃度・耗ATP</text><text x="414" y="196" font-size="10.5" fill="#6d28d9">大分子・耗ATP</text><text x="130" y="232" font-size="11.5" font-weight="700" fill="#0369a1">← 被動運輸（順濃度・不耗能）→</text><text x="358" y="232" font-size="11.5" font-weight="700" fill="#be123c">← 耗能運輸（需 ATP）→</text></g></svg>`
                }
              ],
              quickCheck:
                "解題關鍵：看到「逆濃度梯度」、「幫浦（如 Na⁺-K⁺ 幫浦）」或「受呼吸抑制劑影響」，必屬耗能的主動運輸；促進性擴散具「飽和現象」但不耗 ATP。"
            },
            advanced: {
              focus: "[超綱延伸] 顯微鏡測微器定量校準、水勢計算與內膜系統分泌路徑",
              keyPoints: [
                {
                  heading: "[超綱延伸] 顯微鏡目鏡與物鏡測微器校準",
                  content:
                    "載物臺（物鏡）測微器每小格固定為 10 μm（0.01 mm），目鏡測微器刻度本身無固定長度，須在「特定物鏡倍率」下與物鏡測微器重疊對齊校準。當更換高倍物鏡時，總放大倍率變為 k 倍，目鏡測微器每小格代表的實際長度縮為原來的 1/k，且視野直徑亦縮為 1/k、視野面積與均勻分布細胞數縮為 1/k²。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>L</mi><mtext>目鏡每格</mtext></msub><mo>=</mo><mfrac><mrow><msub><mi>N</mi><mtext>物鏡格數</mtext></msub><mo>×</mo><mn>10</mn><mtext> μm</mtext></mrow><msub><mi>N</mi><mtext>目鏡格數</mtext></msub></mfrac></mrow></math>`,
                  isExtended: true,
                  svgCaption: "目鏡測微器與物鏡測微器重疊校準：讀取對齊區間換算每格實際長度",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="顯微鏡測微器校準示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="30" y="52" width="420" height="106" rx="8" fill="#ffffff" stroke="#cbd5e1"/><line x1="60" y1="96" x2="420" y2="96" stroke="#1d4ed8" stroke-width="2"/><line x1="60" y1="126" x2="420" y2="126" stroke="#be123c" stroke-width="2"/><g stroke="#1d4ed8" stroke-width="1.8"><line x1="80" y1="76" x2="80" y2="96"/><line x1="120" y1="84" x2="120" y2="96"/><line x1="160" y1="84" x2="160" y2="96"/><line x1="200" y1="84" x2="200" y2="96"/><line x1="240" y1="76" x2="240" y2="96"/><line x1="280" y1="84" x2="280" y2="96"/><line x1="320" y1="84" x2="320" y2="96"/><line x1="360" y1="84" x2="360" y2="96"/><line x1="400" y1="76" x2="400" y2="96"/></g><g stroke="#be123c" stroke-width="1.6"><line x1="80" y1="126" x2="80" y2="146"/><line x1="96" y1="126" x2="96" y2="138"/><line x1="112" y1="126" x2="112" y2="138"/><line x1="128" y1="126" x2="128" y2="138"/><line x1="144" y1="126" x2="144" y2="138"/><line x1="160" y1="126" x2="160" y2="144"/><line x1="176" y1="126" x2="176" y2="138"/><line x1="192" y1="126" x2="192" y2="138"/><line x1="208" y1="126" x2="208" y2="138"/><line x1="224" y1="126" x2="224" y2="138"/><line x1="240" y1="126" x2="240" y2="146"/><line x1="256" y1="126" x2="256" y2="138"/><line x1="272" y1="126" x2="272" y2="138"/><line x1="288" y1="126" x2="288" y2="138"/><line x1="304" y1="126" x2="304" y2="138"/><line x1="320" y1="126" x2="320" y2="144"/><line x1="336" y1="126" x2="336" y2="138"/><line x1="352" y1="126" x2="352" y2="138"/><line x1="368" y1="126" x2="368" y2="138"/><line x1="384" y1="126" x2="384" y2="138"/><line x1="400" y1="126" x2="400" y2="146"/></g><line x1="80" y1="96" x2="80" y2="126" stroke="#10b981" stroke-width="2" stroke-dasharray="3 2"/><line x1="240" y1="96" x2="240" y2="126" stroke="#10b981" stroke-width="2" stroke-dasharray="3 2"/><g class="svg-anno"><text x="240" y="30" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">測微器對齊校準範例（400× 視野）</text><text x="44" y="72" font-size="11" font-weight="700" fill="#1d4ed8">物鏡測微器（每格 = 10 μm）：4 格 = 40 μm</text><text x="44" y="152" font-size="11" font-weight="700" fill="#be123c">目鏡測微器（待校準）：10 格重疊對齊</text><rect x="30" y="172" width="420" height="68" rx="8" fill="#ecfdf5" stroke="#10b981"/><text x="240" y="196" text-anchor="middle" font-size="12" font-weight="700" fill="#047857">計算：目鏡每小格 ＝ (4 × 10 μm) ÷ 10 ＝ 4.0 μm</text><text x="240" y="218" text-anchor="middle" font-size="11" fill="#334155">倍率倍增 2 倍時，目鏡每格長度減半（2.0 μm），視野面積縮為 1/4</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 內膜系統分泌路徑與水勢（Ψ）概念",
                  content:
                    "分泌性蛋白質（如胰島素、消化酶）在附著於粗面內質網（RER）的核糖體合成後，經運輸囊泡送至高基氏體進行修飾、分類與包裝，再形成分泌囊泡與細胞膜融合胞吐出細胞。植物細胞吸水趨勢可由水勢 Ψ = Ψs + Ψp 定量描述，其中溶質勢 Ψs ≤ 0、壓力勢（膨壓）Ψp ≥ 0，水恆由高水勢流向低水勢。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>Ψ</mi><mo>=</mo><msub><mi>Ψ</mi><mi>s</mi></msub><mo>+</mo><msub><mi>Ψ</mi><mi>p</mi></msub><mtext>（純水在常壓下 </mtext><mi>Ψ</mi><mo>=</mo><mn>0</mn><mtext> MPa）</mtext></mrow></math>`,
                  isExtended: true,
                  svgCaption: "真核細胞內膜系統分泌蛋白路徑：核膜→粗面內質網→高基氏體→胞吐",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="內膜系統蛋白質分泌路徑" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u1-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="54" width="84" height="92" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="132" y="54" width="96" height="92" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.8"/><rect x="256" y="54" width="96" height="92" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="380" y="54" width="80" height="92" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><line x1="106" y1="100" x2="128" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#bio-b1-1-u1-arr3)"/><line x1="230" y1="100" x2="252" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#bio-b1-1-u1-arr3)"/><line x1="354" y1="100" x2="376" y2="100" stroke="#0f766e" stroke-width="2" marker-end="url(#bio-b1-1-u1-arr3)"/><circle cx="152" cy="78" r="2.5" fill="#4c1d95"/><circle cx="164" cy="78" r="2.5" fill="#4c1d95"/><circle cx="176" cy="78" r="2.5" fill="#4c1d95"/><circle cx="188" cy="78" r="2.5" fill="#4c1d95"/><g class="svg-anno" text-anchor="middle"><text x="240" y="30" font-size="13" font-weight="700" fill="#0f172a">內膜系統分泌蛋白路徑（脈衝追蹤實驗）</text><text x="62" y="96" font-size="12" font-weight="700" fill="#1d4ed8">細胞核</text><text x="62" y="116" font-size="10.5" fill="#334155">轉錄 mRNA</text><text x="180" y="102" font-size="12" font-weight="700" fill="#6d28d9">粗面內質網</text><text x="180" y="122" font-size="10.5" fill="#334155">合成・初級折疊</text><text x="304" y="96" font-size="12" font-weight="700" fill="#b45309">高基氏體</text><text x="304" y="116" font-size="10.5" fill="#334155">修飾・包裝分選</text><text x="420" y="96" font-size="12" font-weight="700" fill="#15803d">細胞膜</text><text x="420" y="116" font-size="10.5" fill="#334155">囊泡融合胞吐</text><rect x="20" y="168" width="440" height="70" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="192" font-size="11.5" font-weight="700" fill="#0f172a">放射性胺基酸出現順序：RER → 運輸囊泡 → 高基氏體 → 分泌囊泡 → 細胞外</text><text x="240" y="216" font-size="11" fill="#475569">水勢公式補充：Ψ = Ψs + Ψp，植物細胞達吸水動態平衡時 Ψ細胞 = Ψ外液</text></g></svg>`
                }
              ],
              quickCheck:
                "高分考點：高倍鏡下視野變暗、細胞變大但數量變少、景深變淺；水勢為負值時，數值越接近 0 代表水勢越高（水越容易流出）。"
            }
          },
          confusions: [
            {
              title: "原核細胞 vs. 真核植物細胞 vs. 真核動物細胞",
              compareTable: {
                headers: ["比較項目", "原核細胞（細菌）", "真核植物細胞", "真核動物細胞"],
                rows: [
                  ["核膜與核仁", "無", "有", "有"],
                  ["細胞壁成分", "肽聚醣（多數細菌）", "纖維素", "無"],
                  ["膜狀胞器", "無（僅核糖體）", "有（含葉綠體、大液胞）", "有（含溶體、中心粒）"],
                  ["DNA 形態", "環狀雙股（類核）", "線性（與組蛋白結合）", "線性（與組蛋白結合）"]
                ]
              },
              trapAlert: "易錯陷阱：細菌「沒有」粒線體與葉綠體，但仍可在細胞膜上進行呼吸作用或光合作用（如藍綠菌）；高等植物細胞一般不含中心粒，但仍可形成紡錘絲。"
            },
            {
              title: "促進性擴散 vs. 主動運輸",
              compareTable: {
                headers: ["比較項目", "促進性擴散", "主動運輸"],
                rows: [
                  ["移動方向", "順濃度梯度（高 → 低）", "逆濃度梯度（低 → 高）"],
                  ["是否消耗 ATP", "否（被動運輸）", "是（需 ATP 或電化學梯度）"],
                  ["膜蛋白需求", "需通道蛋白或載體蛋白", "需幫浦蛋白（載體）"],
                  ["運輸速率上限", "具飽和現象（受蛋白數限制）", "具飽和現象且受氧氣/呼吸影響"]
                ]
              },
              trapAlert: "易錯陷阱：促進性擴散與主動運輸「皆具有專一性與飽和曲線」，不能只看到飽和就誤判為主動運輸，必須核對是否逆濃度或耗能。"
            }
          ],
          questions: [
            {
              id: "bio-b1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "下列哪一種構造同時存在於大腸桿菌（原核細胞）與人類口腔皮膜細胞（真核細胞）中？",
              options: [
                { label: "A", text: "核糖體" },
                { label: "B", text: "粒線體" },
                { label: "C", text: "高基氏體" },
                { label: "D", text: "核膜" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "原核細胞缺乏核膜與所有膜狀胞器（粒線體、高基氏體、內質網等）。",
                  "核糖體屬於無膜胞器，負責蛋白質合成，是所有原核與真核細胞必備的基本構造。"
                ],
                conceptBasis: "原核與真核細胞共有：細胞膜、細胞質、核糖體與 DNA。",
                optionAnalysis: {
                  A: "正確。核糖體無膜包覆，原核與真核細胞皆需藉其轉譯合成蛋白質。",
                  B: "錯誤。粒線體為雙層膜胞器，僅存在於真核細胞。",
                  C: "錯誤。高基氏體為單層膜胞器，原核細胞不具膜狀胞器。",
                  D: "錯誤。核膜為真核細胞特徵，原核細胞的 DNA 裸露於類核區。"
                }
              }
            },
            {
              id: "bio-b1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "關於細胞膜流體鑲嵌模型的敘述，下列何者正確？",
              options: [
                { label: "A", text: "磷脂分子的疏水性尾部朝向細胞外液與細胞質" },
                { label: "B", text: "磷脂雙層與膜蛋白可在膜平面上側向移動" },
                { label: "C", text: "細胞膜內外側皆均勻分布大量醣蛋白以利辨識" },
                { label: "D", text: "所有小分子皆可自由穿透磷脂雙層而不需膜蛋白協助" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "磷脂雙層中親水頭朝向內外水相，疏水尾相對朝向膜中央。",
                  "膜上磷脂與多數蛋白質具有側向流動性，故稱為流體鑲嵌模型。"
                ],
                conceptBasis: "流體鑲嵌模型的兩大核心為「磷脂雙層具流動性」與「膜蛋白鑲嵌其中」。",
                optionAnalysis: {
                  A: "錯誤。親水性磷酸頭才朝向水相，疏水性脂肪酸尾朝向膜內部。",
                  B: "正確。磷脂分子與多數膜蛋白能進行側向移動，賦予細胞膜流動性。",
                  C: "錯誤。醣蛋白與醣脂僅位於細胞膜「外側」，呈現不對稱分布。",
                  D: "錯誤。帶電離子（如 Na⁺、K⁺）與極性大分子（如葡萄糖）無法直接穿透疏水核心，須藉由運輸蛋白。"
                }
              }
            },
            {
              id: "bio-b1-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "將新鮮紅血球與紫色洋蔥表皮細胞分別置入 0.1%（低張）與 10%（高張）食鹽水中，一段時間後以顯微鏡觀察，下列現象何者正確？",
              options: [
                { label: "A", text: "在 0.1% 食鹽水中，兩者皆因吸水過多而脹破" },
                { label: "B", text: "在 10% 食鹽水中，紅血球呈現雙凹圓盤狀且洋蔥細胞維持膨壓" },
                { label: "C", text: "在 0.1% 食鹽水中紅血球脹破，而在 10% 食鹽水中洋蔥細胞發生質離" },
                { label: "D", text: "在 10% 食鹽水中水分子僅單向由細胞內流向細胞外" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "0.1% 食鹽水對紅血球與洋蔥皆屬低張溶液：紅血球無細胞壁會吸水脹破；洋蔥具細胞壁產生膨壓而不脹破。",
                  "10% 食鹽水屬高張溶液：紅血球失水萎縮；洋蔥細胞液胞縮小、原生質收縮與細胞壁分離（質離）。"
                ],
                conceptBasis: "植物細胞壁具機械支撐力可防止低張脹破，但高張失水時會顯現質離現象。",
                optionAnalysis: {
                  A: "錯誤。洋蔥表皮細胞具有纖維素細胞壁保護，低張下只會膨脹緊繃不會脹破。",
                  B: "錯誤。10% 為高張溶液，紅血球會皺縮、洋蔥會失水喪失膨壓。",
                  C: "正確。符合動物細胞無壁脹破與植物細胞高張質離的滲透原理。",
                  D: "錯誤。水分子隨時雙向進出半透膜，高張下是「流出速率大於流入速率」造成淨流出。"
                }
              }
            },
            {
              id: "bio-b1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "小腸絨毛上皮細胞吸收腸腔內的葡萄糖時，即使細胞內葡萄糖濃度高於腸腔，仍可持續吸收；若加入抑制細胞呼吸的藥物，此吸收速率大幅下降。該運輸方式屬於下列何者？",
              options: [
                { label: "A", text: "簡單擴散" },
                { label: "B", text: "滲透作用" },
                { label: "C", text: "促進性擴散" },
                { label: "D", text: "主動運輸" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "由「細胞內濃度高於腸腔仍持續吸收」可知物質為逆濃度梯度運輸。",
                  "加入呼吸抑制劑會減少 ATP 供應，導致吸收速率下降，證實該過程需要消耗能量。"
                ],
                conceptBasis: "逆濃度梯度且依賴細胞呼吸提供 ATP 的跨膜運輸即為主動運輸。",
                optionAnalysis: {
                  A: "錯誤。簡單擴散順濃度梯度且不耗能。",
                  B: "錯誤。滲透作用專指水分子順水勢梯度的擴散。",
                  C: "錯誤。促進性擴散雖需膜蛋白，但順濃度梯度且不耗 ATP。",
                  D: "正確。逆濃度且受 ATP 供應量限制，符合主動運輸特徵。"
                }
              }
            },
            {
              id: "bio-b1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗題",
              stem: "使用複式顯微鏡觀察水蘊草葉片時，原先在 100×（10× 目鏡、10× 物鏡）下視野中單排可數出 16 個完整細胞。若將標本移至視野中央後直接切換為 400× 物鏡組合，理論上同一排約可見幾個完整細胞？",
              options: [
                { label: "A", text: "4 個" },
                { label: "B", text: "1 個" },
                { label: "C", text: "8 個" },
                { label: "D", text: "64 個" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "總放大倍率由 100× 增為 400×，倍率變為 4 倍。",
                  "單排細胞數與視野直徑成正比，與放大倍率成反比：16 ÷ 4 = 4 個。"
                ],
                conceptBasis: "視野直徑（一維長度）與放大倍率成反比；視野面積（二維）與放大倍率平方成反比。",
                optionAnalysis: {
                  A: "正確。題目問「同一排（一維）」，故 16 ÷ 4 = 4 個。",
                  B: "錯誤。16 ÷ 4² = 1 適用於「均勻鋪滿整個圓形視野面積」的二維題型，非單排。",
                  C: "錯誤。誤將倍率差當成 2 倍計算。",
                  D: "錯誤。放大倍率提高後視野變小，看到的細胞數應減少而非增加。"
                }
              }
            },
            {
              id: "bio-b1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某分泌性激素（蛋白質類）在胰臟細胞內合成並釋放至細胞外的過程中，下列哪一條胞器途徑最符合其先後順序？",
              options: [
                { label: "A", text: "高基氏體 → 粗面內質網 → 粒線體 → 細胞膜" },
                { label: "B", text: "粗面內質網 → 高基氏體 → 分泌囊泡 → 細胞膜" },
                { label: "C", text: "平滑內質網 → 溶體 → 核糖體 → 細胞膜" },
                { label: "D", text: "核糖體 → 葉綠體 → 高基氏體 → 細胞膜" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "分泌性蛋白質由附著在粗面內質網上的核糖體合成並進入內質網腔初級摺疊。",
                  "隨後以運輸囊泡送至高基氏體修飾與分選，最後包裝成分泌囊泡與細胞膜融合胞吐。"
                ],
                conceptBasis: "內膜系統分泌路徑：RER → 運輸囊泡 → 高基氏體 → 分泌囊泡 → 胞吐。",
                optionAnalysis: {
                  A: "錯誤。順序顛倒且粒線體不屬於內膜系統分泌途徑。",
                  B: "正確。完整呈現分泌性蛋白質經內膜系統修飾並胞吐的標準路徑。",
                  C: "錯誤。平滑內質網主要負責脂質合成與解毒，溶體負責胞內消化。",
                  D: "錯誤。胰臟為動物細胞不含葉綠體。"
                }
              }
            },
            {
              id: "bio-b1-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 實驗定量",
              stem: "[超綱延伸] 在 100× 複式顯微鏡下校準測微器，發現目鏡測微器 20 小格恰好對齊物鏡測微器 30 小格（每小格 10 μm）。若改用 400× 觀察某單細胞藻類，測得其直徑占目鏡測微器 16 小格，則該藻類實際直徑為多少 μm？",
              options: [
                { label: "A", text: "240 μm" },
                { label: "B", text: "120 μm" },
                { label: "C", text: "60 μm" },
                { label: "D", text: "15 μm" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "100× 下，物鏡 30 格 = 30 × 10 = 300 μm，對應目鏡 20 格，故 100× 時目鏡每格 = 300 ÷ 20 = 15 μm。",
                  "切換至 400×（倍率為 4 倍），目鏡每格代表實際長度縮為 15 ÷ 4 = 3.75 μm。",
                  "藻類直徑 = 16 × 3.75 = 60 μm。"
                ],
                conceptBasis: "目鏡測微器每格實際長度與物鏡放大倍率成反比。",
                optionAnalysis: {
                  A: "錯誤。誤直接以 100× 的每格 15 μm 乘以 16（15 × 16 = 240），未換算至 400×。",
                  B: "錯誤。誤將倍率比當作 2 倍（7.5 × 16 = 120）。",
                  C: "正確。400× 時每格 3.75 μm，16 格共 60 μm。",
                  D: "錯誤。15 μm 僅為 100× 下目鏡 1 小格的長度，未乘以 16 且未換算倍率。"
                }
              }
            },
            {
              id: "bio-b1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 某植物細胞的溶質勢 Ψs = −0.8 MPa、壓力勢 Ψp = +0.3 MPa，將其置入純水（Ψ = 0 MPa）中直到達吸水動態平衡。假設細胞體積變化極小使 Ψs 幾乎不變，則平衡時該細胞的壓力勢 Ψp 最接近下列何值？",
              options: [
                { label: "A", text: "−0.5 MPa" },
                { label: "B", text: "+0.3 MPa" },
                { label: "C", text: "+0.5 MPa" },
                { label: "D", text: "+0.8 MPa" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "初始細胞水勢 Ψ = Ψs + Ψp = −0.8 + 0.3 = −0.5 MPa，低於純水（0 MPa），故細胞吸水。",
                  "達動態平衡時，細胞總水勢須等於外界純水水勢 0 MPa。",
                  "由 0 = Ψs + Ψp = −0.8 + Ψp，解得平衡時 Ψp = +0.8 MPa。"
                ],
                conceptBasis: "水勢公式 Ψ = Ψs + Ψp；置入純水達平衡時總水勢為 0，膨壓抵銷溶質勢。",
                optionAnalysis: {
                  A: "錯誤。−0.5 MPa 是細胞放入純水前的初始總水勢，並非平衡後的壓力勢。",
                  B: "錯誤。+0.3 MPa 為初始壓力勢，吸水後膨壓必上升。",
                  C: "錯誤。+0.5 MPa 僅為壓力勢的「增加量」（0.8 − 0.3），非最終壓力勢。",
                  D: "正確。平衡時 Ψ = 0，故 Ψp = −Ψs = +0.8 MPa。"
                }
              }
            }
          ]
        },
        {
          id: "b1-1-u2",
          gradeId: "b1",
          gradeLabel: "高一",
          semesterId: "b1-1",
          semesterLabel: "一上",
          bookLabel: "必修生物",
          track: "必修",
          code: "Ch2",
          title: "細胞的能量代謝：光合作用與細胞呼吸",
          subtitle: "酵素特性與輔酶、ATP、光反應與卡爾文循環、糖解／克氏循環／電子傳遞鏈",
          examTags: ["學測必考", "酵素實驗", "光合作用", "細胞呼吸", "ATP能量流"],
          summary:
            "理解酵素降低活化能與專一性催化機制、ATP 作為細胞能量貨幣的循環角色，並從胞器微構造串聯葉綠體光合作用與粒線體細胞呼吸的物質與能量轉換。",
          lessons: {
            basic: {
              focus: "掌握酵素催化特性、影響酵素活性因子，以及 ATP–ADP 能量轉換循環",
              keyPoints: [
                {
                  heading: "酵素的本質、專一性與降低活化能",
                  content:
                    "酵素（酶）主要成分為蛋白質，具高度受質專一性（活性位與受質契合，誘導契合模型），可重複使用且不改變反應平衡點或總能量變化（ΔG），其核心功能為「降低化學反應所需的活化能（Ea）」以大幅加速反應。部分酵素須結合非蛋白質輔助因子（金屬離子或有機輔酶如 NAD⁺、維生素衍生物）才具活性。",
                  formula: "E（酵素）＋ S（受質） ⇌ ES 複合物 → E ＋ P（產物）",
                  svgCaption: "酵素催化降低反應活化能（Ea），但不改變反應物與產物總能量差（ΔG）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酵素降低活化能反應能量圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="64" y1="204" x2="438" y2="204" stroke="#334155" stroke-width="2"/><line x1="64" y1="204" x2="64" y2="34" stroke="#334155" stroke-width="2"/><path d="M84,126 L136,126 C176,126 196,46 232,46 C268,46 296,178 346,178 L412,178" fill="none" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="6 4"/><path d="M84,126 L136,126 C176,126 198,92 232,92 C266,92 296,178 346,178 L412,178" fill="none" stroke="#0d9488" stroke-width="3"/><line x1="136" y1="126" x2="360" y2="126" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="216" y1="48" x2="216" y2="124" stroke="#e11d48" stroke-width="1.6" marker-start="url(#bio-b1-1-u2-arr1)" marker-end="url(#bio-b1-1-u2-arr1)"/><line x1="248" y1="94" x2="248" y2="124" stroke="#0d9488" stroke-width="1.6" marker-start="url(#bio-b1-1-u2-arr1)" marker-end="url(#bio-b1-1-u2-arr1)"/><line x1="364" y1="128" x2="364" y2="176" stroke="#2563eb" stroke-width="1.8" marker-start="url(#bio-b1-1-u2-arr1)" marker-end="url(#bio-b1-1-u2-arr1)"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">酵素降低活化能（Ea）但不改變 ΔG</text><text x="48" y="44" text-anchor="end" font-size="11" font-weight="700" fill="#334155">能量</text><text x="430" y="220" text-anchor="end" font-size="11" font-weight="700" fill="#334155">反應進程 →</text><text x="108" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">反應物（受質）</text><text x="382" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">產物</text><text x="150" y="64" font-size="11" font-weight="700" fill="#be123c">無酵素 Ea</text><text x="266" y="108" font-size="11" font-weight="700" fill="#0f766e">有酵素 Ea（降低）</text><text x="374" y="156" font-size="11" font-weight="700" fill="#1d4ed8">ΔG 不變</text><text x="240" y="246" text-anchor="middle" font-size="11" fill="#475569">高溫使酵素變性永久失活；低溫僅抑制活性，回溫可恢復</text></g></svg>`
                },
                {
                  heading: "ATP（腺苷三磷酸）能量貨幣循環",
                  content:
                    "ATP 由腺嘌呤（含氮鹼基）、核糖（五碳糖）與三個磷酸基組成，其中第二與第三個磷酸基之間的鍵結為高能磷酸鍵。當細胞進行主動運輸、肌肉收縮或生合成（吸能反應）時，ATP 水解為 ADP 與無機磷酸（Pi）釋放能量；反之，細胞呼吸與光反應（放能反應）則將 ADP 與 Pi 重新磷酸化合成 ATP。",
                  formula: "ATP ＋ H₂O ⇌ ADP ＋ Pi ＋ 能量（約 7.3 kcal/mol）",
                  svgCaption: "ATP 分子構造與細胞內吸能／放能反應之能量偶聯循環",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ATP分子構造與能量循環圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#16a34a"/></marker><marker id="bio-b1-1-u2-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#e11d48"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="34" y="46" width="84" height="36" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><polygon points="140,48 184,48 194,68 162,84 130,68" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><circle cx="228" cy="64" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="274" cy="64" r="16" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><circle cx="320" cy="64" r="16" fill="#fecaca" stroke="#b91c1c" stroke-width="2.2"/><line x1="118" y1="64" x2="132" y2="64" stroke="#475569" stroke-width="2"/><line x1="192" y1="64" x2="212" y2="64" stroke="#475569" stroke-width="2"/><path d="M244,64 Q251,56 258,64" fill="none" stroke="#dc2626" stroke-width="2.5"/><path d="M290,64 Q297,56 304,64" fill="none" stroke="#dc2626" stroke-width="2.5"/><rect x="52" y="138" width="110" height="44" rx="10" fill="#fee2e2" stroke="#e11d48" stroke-width="2"/><rect x="318" y="138" width="110" height="44" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><path d="M168,148 Q240,114 312,148" fill="none" stroke="#e11d48" stroke-width="2.2" marker-end="url(#bio-b1-1-u2-arr3)"/><path d="M312,174 Q240,208 168,174" fill="none" stroke="#16a34a" stroke-width="2.2" marker-end="url(#bio-b1-1-u2-arr2)"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">ATP 構造（核糖核苷酸衍生物）與能量循環</text><text x="76" y="68" font-size="12" font-weight="700" fill="#1d4ed8">腺嘌呤</text><text x="162" y="69" font-size="11.5" font-weight="700" fill="#b45309">核糖</text><text x="228" y="69" font-size="12" font-weight="700" fill="#b91c1c">P</text><text x="274" y="69" font-size="12" font-weight="700" fill="#b91c1c">P</text><text x="320" y="69" font-size="12" font-weight="700" fill="#b91c1c">P</text><text x="406" y="68" font-size="11" font-weight="700" fill="#be123c">← 高能磷酸鍵</text><text x="107" y="165" font-size="13" font-weight="700" fill="#be123c">ATP</text><text x="373" y="165" font-size="13" font-weight="700" fill="#15803d">ADP ＋ Pi</text><text x="240" y="122" font-size="11" font-weight="700" fill="#be123c">水解供能（主動運輸、合成）</text><text x="240" y="212" font-size="11" font-weight="700" fill="#15803d">磷酸化儲能（細胞呼吸、光反應）</text><text x="240" y="242" font-size="11" fill="#475569">ATP 為細胞直接能量貨幣，非長期儲存物質（長期儲存為澱粉、肝醣、脂質）</text></g></svg>`
                }
              ],
              quickCheck:
                "關鍵辨析：ATP 是 RNA 的合成原料之一（核糖核苷酸衍生物），其五碳糖是「核糖」而非去氧核糖；酵素只能加快達平衡的速率，不能讓原本不自發的反應變自發。"
            },
            standard: {
              focus: "串聯葉綠體光合作用兩階段與細胞呼吸三階段的場所、原料與產物",
              keyPoints: [
                {
                  heading: "光合作用：光反應與卡爾文循環（固碳反應）",
                  content:
                    "光反應於葉綠體「類囊體膜」進行，葉綠素吸收光能將 H₂O 光解產生 O₂，並合成 ATP 與 NADPH；固碳反應（卡爾文循環）於葉綠體「基質」進行，不直接需光但依賴光反應提供的 ATP 與 NADPH，經 RuBisCO 酵素固定 CO₂ 還原合成三碳糖（G3P），再轉化為葡萄糖或澱粉。",
                  formula: "6 CO₂ ＋ 12 H₂O ＋ 光能 → C₆H₁₂O₆ ＋ 6 O₂ ＋ 6 H₂O",
                  svgCaption: "葉綠體內光反應（類囊體）與卡爾文循環（基質）的物質與能量偶聯",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="葉綠體光合作用兩階段示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u2-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#0f766e"/></marker><marker id="bio-b1-1-u2-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#d97706"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="38" width="440" height="176" rx="22" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/><rect x="44" y="66" width="134" height="122" rx="12" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/><rect x="64" y="92" width="44" height="14" rx="6" fill="#22c55e"/><rect x="64" y="110" width="44" height="14" rx="6" fill="#22c55e"/><rect x="64" y="128" width="44" height="14" rx="6" fill="#22c55e"/><rect x="64" y="146" width="44" height="14" rx="6" fill="#22c55e"/><circle cx="362" cy="128" r="52" fill="#fefce8" stroke="#ca8a04" stroke-width="2" stroke-dasharray="6 3"/><line x1="184" y1="102" x2="300" y2="102" stroke="#d97706" stroke-width="2.2" marker-end="url(#bio-b1-1-u2-arr5)"/><line x1="300" y1="154" x2="184" y2="154" stroke="#0f766e" stroke-width="2.2" marker-end="url(#bio-b1-1-u2-arr4)"/><g class="svg-anno" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#15803d">葉綠體雙階段偶聯：光反應 ⇄ 卡爾文循環</text><text x="111" y="84" font-size="12" font-weight="700" fill="#166534">光反應（類囊體）</text><text x="142" y="116" font-size="11" font-weight="700" fill="#0369a1">H₂O 進</text><text x="142" y="146" font-size="11" font-weight="700" fill="#dc2626">O₂ 出</text><text x="242" y="94" font-size="11" font-weight="700" fill="#b45309">ATP ＋ NADPH →</text><text x="242" y="172" font-size="11" font-weight="700" fill="#0f766e">← ADP ＋ NADP⁺</text><text x="362" y="118" font-size="12" font-weight="700" fill="#854d0e">卡爾文循環</text><text x="362" y="136" font-size="10.5" fill="#713f12">（葉綠體基質）</text><text x="362" y="64" font-size="11" font-weight="700" fill="#334155">CO₂ 進入固定 ↓</text><text x="362" y="202" font-size="11" font-weight="700" fill="#15803d">↓ 產出三碳糖（G3P → 糖類）</text><text x="240" y="240" font-size="11" fill="#475569">氧氣（O₂）全部來自 H₂O 的光解，並非來自 CO₂</text></g></svg>`
                },
                {
                  heading: "細胞呼吸：有氧呼吸三階段與發酵作用",
                  content:
                    "有氧呼吸分三階段：1. 糖解作用（細胞質液）：1 分子葡萄糖分解為 2 丙酮酸，淨得 2 ATP、2 NADH，不需氧；2. 丙酮酸氧化與克氏（檸檬酸）循環（粒線體基質）：徹底氧化釋放 CO₂，產 2 ATP 與大量 NADH/FADH₂；3. 電子傳遞鏈（粒線體內膜）：O₂ 為最終電子接受者形成 H₂O，產生約 26~28 ATP（總計約 30~32 ATP）。缺氧時則於細胞質液進行乳酸或酒精發酵，再生 NAD⁺ 維持糖解僅得 2 ATP。",
                  formula: "C₆H₁₂O₆ ＋ 6 O₂ → 6 CO₂ ＋ 6 H₂O ＋ 約 30~32 ATP",
                  svgCaption: "有氧呼吸三階段場所與能量產出分佈：電子傳遞鏈貢獻絕大部分 ATP",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="有氧呼吸三階段場所與產物圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u2-arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="122" height="148" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/><rect x="160" y="44" width="300" height="148" rx="18" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/><rect x="176" y="68" width="124" height="110" rx="10" fill="#ffedd5" stroke="#f97316" stroke-width="1.5"/><rect x="322" y="68" width="124" height="110" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="1.5"/><line x1="142" y1="118" x2="172" y2="118" stroke="#334155" stroke-width="2" marker-end="url(#bio-b1-1-u2-arr6)"/><line x1="300" y1="118" x2="318" y2="118" stroke="#334155" stroke-width="2" marker-end="url(#bio-b1-1-u2-arr6)"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">有氧呼吸三階段：細胞質液 → 粒線體基質 → 粒線體內膜</text><text x="81" y="68" font-size="12" font-weight="700" fill="#1d4ed8">1. 糖解作用</text><text x="81" y="88" font-size="10.5" fill="#475569">（細胞質液）</text><text x="81" y="114" font-size="11" fill="#1e293b">葡萄糖 → 2丙酮酸</text><text x="81" y="140" font-size="11" font-weight="700" fill="#059669">淨產 2 ATP</text><text x="81" y="162" font-size="10.5" fill="#334155">不需氧氣</text><text x="310" y="60" font-size="11" font-weight="700" fill="#c2410c">粒線體（雙層膜胞器）</text><text x="238" y="92" font-size="12" font-weight="700" fill="#c2410c">2. 克氏循環</text><text x="238" y="110" font-size="10.5" fill="#475569">（粒線體基質）</text><text x="238" y="134" font-size="11" fill="#1e293b">釋放 6 CO₂</text><text x="238" y="156" font-size="11" font-weight="700" fill="#059669">產 2 ATP＋NADH</text><text x="384" y="92" font-size="12" font-weight="700" fill="#b91c1c">3. 電子傳遞鏈</text><text x="384" y="110" font-size="10.5" fill="#475569">（粒線體內膜）</text><text x="384" y="134" font-size="11" fill="#1e293b">耗 O₂ → 產 H₂O</text><text x="384" y="156" font-size="11" font-weight="700" fill="#be123c">產約 26~28 ATP</text><rect x="20" y="206" width="440" height="36" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/><text x="240" y="229" font-size="11" font-weight="600" fill="#1e293b">發酵作用（缺氧）：僅於細胞質液進行，乳酸發酵不產 CO₂；酒精發酵產 2 CO₂＋2 酒精</text></g></svg>`
                }
              ],
              quickCheck:
                "高頻考點：動物肌肉缺氧進行乳酸發酵「不產生 CO₂」；酵母菌酒精發酵會產生乙醇與 CO₂；發酵的關鍵意義是將 NADH 氧化再生為 NAD⁺，讓糖解能持續產出 2 ATP。"
            },
            advanced: {
              focus: "[超綱延伸] 酵素抑制動力學（Km/Vmax）與化學滲透磷酸化／C4與CAM植物",
              keyPoints: [
                {
                  heading: "[超綱延伸] 酵素競爭性與非競爭性抑制動力學",
                  content:
                    "米氏常數 Km 為反應速率達最大速率一半（½ Vmax）時的受質濃度，Km 越小代表酵素對受質親和力越高。競爭性抑制劑結構類似受質，與受質競爭活性位，提高受質濃度可克服抑制，故 Vmax 不變但表觀 Km 變大；非競爭性抑制劑結合於異位區改變酵素構形，提高受質濃度無法恢復，故 Vmax 下降但 Km 不變。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>v</mi><mo>=</mo><mfrac><mrow><msub><mi>V</mi><mo>max</mo></msub><mo>[</mo><mi>S</mi><mo>]</mo></mrow><mrow><msub><mi>K</mi><mi>m</mi></msub><mo>+</mo><mo>[</mo><mi>S</mi><mo>]</mo></mrow></mfrac></mrow></math>`,
                  isExtended: true,
                  svgCaption: "米氏動力學曲線比較：正常酵素、競爭性抑制與非競爭性抑制對 Vmax 與 Km 的影響",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="酵素抑制劑米氏動力學曲線" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="66" y1="208" x2="430" y2="208" stroke="#334155" stroke-width="2"/><line x1="66" y1="208" x2="66" y2="38" stroke="#334155" stroke-width="2"/><line x1="66" y1="62" x2="420" y2="62" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="66" y1="126" x2="420" y2="126" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M66,208 C92,102 156,68 416,65" fill="none" stroke="#16a34a" stroke-width="2.6"/><path d="M66,208 C126,134 216,80 416,68" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M66,208 C100,152 168,132 416,129" fill="none" stroke="#e11d48" stroke-width="2.6"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">酵素抑制動力學：反應速率 v 與受質濃度 [S]</text><text x="54" y="48" text-anchor="end" font-size="11" font-weight="700" fill="#334155">v</text><text x="58" y="66" text-anchor="end" font-size="10.5" font-weight="700" fill="#15803d">Vmax</text><text x="58" y="130" text-anchor="end" font-size="10.5" font-weight="700" fill="#be123c">Vmax'</text><text x="430" y="226" text-anchor="end" font-size="11" font-weight="700" fill="#334155">受質濃度 [S] →</text><text x="260" y="54" font-size="11" font-weight="700" fill="#15803d">正常酵素</text><text x="260" y="96" font-size="11" font-weight="700" fill="#1d4ed8">競爭性抑制（Vmax 不變，Km 增）</text><text x="250" y="150" font-size="11" font-weight="700" fill="#be123c">非競爭性抑制（Vmax 降，Km 不變）</text><text x="240" y="246" text-anchor="middle" font-size="11" fill="#475569">競爭性抑制可藉由大幅提高 [S] 逼近原 Vmax；非競爭性則無法</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 化學滲透磷酸化與 C4／CAM 固碳適應",
                  content:
                    "粒線體內膜與葉綠體類囊體膜皆利用電子傳遞鏈釋放的能量主動泵出 H⁺ 建立跨膜質子梯度（pH 差），當 H⁺ 順梯度流回 ATP 合成酶時驅動 ADP 磷酸化生成 ATP，此稱化學滲透假說。高溫乾旱環境中，C4 植物（玉米、甘蔗）透過葉肉細胞與維管束鞘細胞「空間隔離」固碳，CAM 植物（仙人掌、鳳梨）透過夜間開氣孔固碳、白天行卡爾文循環「時間隔離」減少水分散失與光呼吸。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mtext>H</mtext><mo>+</mo></msup><mtext> 跨膜電化學梯度 </mtext><mover><mo>→</mo><mtext>ATP 合成酶</mtext></mover><mtext> ADP</mtext><mo>+</mo><msub><mtext>P</mtext><mi>i</mi></msub><mo>→</mo><mtext>ATP</mtext></mrow></math>`,
                  isExtended: true,
                  svgCaption: "化學滲透 H⁺ 梯度驅動 ATP 合成與 C3/C4/CAM 植物固碳適應對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="化學滲透與C4 CAM植物固碳對比" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u2-arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="218" height="162" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><rect x="26" y="102" width="202" height="24" rx="4" fill="#fef3c7" stroke="#f59e0b"/><rect x="52" y="94" width="38" height="40" rx="6" fill="#3b82f6"/><rect x="152" y="94" width="44" height="40" rx="10" fill="#10b981"/><line x1="71" y1="146" x2="71" y2="76" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b1-1-u2-arr7)"/><line x1="174" y1="76" x2="174" y2="152" stroke="#dc2626" stroke-width="2" marker-end="url(#bio-b1-1-u2-arr7)"/><rect x="248" y="42" width="214" height="162" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><rect x="260" y="76" width="190" height="36" rx="6" fill="#f0fdf4" stroke="#22c55e"/><rect x="260" y="120" width="190" height="36" rx="6" fill="#eff6ff" stroke="#3b82f6"/><rect x="260" y="164" width="190" height="32" rx="6" fill="#fef3c7" stroke="#d97706"/><g class="svg-anno" text-anchor="middle"><text x="127" y="28" font-size="12.5" font-weight="700" fill="#0f766e">化學滲透磷酸化</text><text x="355" y="28" font-size="12.5" font-weight="700" fill="#6d28d9">固碳途徑環境適應</text><text x="127" y="66" font-size="11" font-weight="700" fill="#be123c">高 [H⁺]（低 pH）</text><text x="71" y="118" font-size="10" font-weight="700" fill="#ffffff">ETC</text><text x="174" y="118" font-size="9.5" font-weight="700" fill="#ffffff">ATP酶</text><text x="174" y="172" font-size="10.5" font-weight="700" fill="#047857">ADP+Pi→ATP</text><text x="71" y="172" font-size="10.5" fill="#475569">低 [H⁺]</text><text x="355" y="64" font-size="10.5" fill="#475569">減少乾熱環境光呼吸</text><text x="355" y="98" font-size="11" font-weight="700" fill="#15803d">C3（稻、麥）：直接卡爾文循環</text><text x="355" y="142" font-size="11" font-weight="700" fill="#1d4ed8">C4（玉米）：空間隔離雙細胞</text><text x="355" y="184" font-size="11" font-weight="700" fill="#b45309">CAM（鳳梨）：夜間開氣孔固碳</text><text x="240" y="236" font-size="11" fill="#334155">粒線體高 [H⁺] 在膜間腔；葉綠體高 [H⁺] 在類囊體腔</text></g></svg>`
                }
              ],
              quickCheck:
                "極易考對照：粒線體電子傳遞鏈把 H⁺ 泵向「膜間腔」（向膜外泵），葉綠體把 H⁺ 泵向「類囊體腔」（向內泵），兩者最終都是讓 H⁺ 順梯度流回「基質」合成 ATP。"
            }
          },
          confusions: [
            {
              title: "光反應 vs. 固碳反應（卡爾文循環）",
              compareTable: {
                headers: ["比較項目", "光反應", "固碳反應（卡爾文循環）"],
                rows: [
                  ["進行場所", "葉綠體類囊體膜", "葉綠體基質"],
                  ["光照需求", "必須有光", "不直接需光，但需光反應產物"],
                  ["主要原料", "H₂O、ADP、NADP⁺", "CO₂、ATP、NADPH"],
                  ["主要產物", "O₂、ATP、NADPH", "三碳糖（G3P）、ADP、NADP⁺"]
                ]
              },
              trapAlert: "易錯陷阱：舊稱「暗反應」容易讓人誤以為只在晚上進行；事實上固碳反應極度依賴光反應提供的 ATP 與 NADPH，白天光照下速率最快。"
            },
            {
              title: "有氧呼吸 vs. 酒精發酵 vs. 乳酸發酵",
              compareTable: {
                headers: ["比較項目", "有氧呼吸", "酒精發酵（酵母菌）", "乳酸發酵（骨骼肌）"],
                rows: [
                  ["反應場所", "細胞質液＋粒線體", "僅細胞質液", "僅細胞質液"],
                  ["是否產生 CO₂", "是（6 CO₂ / 葡萄糖）", "是（2 CO₂ / 葡萄糖）", "否（0 CO₂）"],
                  ["最終有機產物", "無（徹底氧化為 CO₂、H₂O）", "2 乙醇（C₂H₅OH）", "2 乳酸（C₃H₆O₃）"],
                  ["每葡萄糖淨 ATP", "約 30~32 ATP", "2 ATP", "2 ATP"]
                ]
              },
              trapAlert: "易錯陷阱：發酵作用產生的 2 ATP 其實全部來自「糖解階段」，發酵後半段本身不產 ATP，其功能是消耗 NADH 再生 NAD⁺。"
            }
          ],
          questions: [
            {
              id: "bio-b1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "關於細胞內酵素催化化學反應的敘述，下列何者正確？",
              options: [
                { label: "A", text: "酵素催化後會隨受質一同消耗分解" },
                { label: "B", text: "酵素藉由降低反應所需的活化能來加速反應" },
                { label: "C", text: "低溫會破壞酵素的立體結構導致永久失去活性" },
                { label: "D", text: "酵素可改變反應的總自由能變化（ΔG）使吸能反應變放能" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "酵素為生物催化劑，反應前後自身結構與數量不變，可重複使用。",
                  "酵素透過穩定過渡態來降低活化能，但不改變反應物與產物的總能量差 ΔG。"
                ],
                conceptBasis: "酵素特性：專一性、重複使用性、降低活化能、對溫度與 pH 敏感。",
                optionAnalysis: {
                  A: "錯誤。酵素反應後可釋放產物並重複催化下一分子受質。",
                  B: "正確。降低活化能是所有催化劑加速反應的核心機制。",
                  C: "錯誤。低溫僅降低分子動能抑制活性，回溫可恢復；高溫才會使蛋白質變性永久失活。",
                  D: "錯誤。酵素不改變 ΔG 與反應平衡位置。"
                }
              }
            },
            {
              id: "bio-b1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "關於 ATP（腺苷三磷酸）分子構造與功能的敘述，下列何者正確？",
              options: [
                { label: "A", text: "由腺嘌呤、去氧核糖與三個磷酸基組成" },
                { label: "B", text: "是植物細胞用來長期儲存能量的主要大分子" },
                { label: "C", text: "水解斷裂末端高能磷酸鍵成為 ADP 與 Pi 時可釋放能量" },
                { label: "D", text: "僅在粒線體內才能合成，細胞質液無法產生 ATP" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "ATP 的五碳糖為「核糖」，屬於核糖核苷酸衍生物。",
                  "ATP 是細胞即時使用的能量貨幣，水解成 ADP + Pi 釋放能量供細胞做功。"
                ],
                conceptBasis: "ATP 組成：腺嘌呤 ＋ 核糖 ＋ 3 磷酸基；透過 ATP ⇌ ADP + Pi 偶聯放能與吸能反應。",
                optionAnalysis: {
                  A: "錯誤。ATP 含核糖而非去氧核糖。",
                  B: "錯誤。ATP 轉換速率極快，長期儲能分子為澱粉、肝醣與三酸甘油酯。",
                  C: "正確。末端磷酸鍵水解為 ADP 與 Pi 釋出能量供主動運輸與合成反應。",
                  D: "錯誤。細胞質液的糖解作用與葉綠體光反應皆可合成 ATP。"
                }
              }
            },
            {
              id: "bio-b1-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "科學家以含放射性同位素 ¹⁸O 的水（H₂¹⁸O）與一般二氧化碳（C¹⁶O₂）供給水蘊草進行光合作用，一段時間後檢測產物，最可能在哪一種產物中測得高比例的 ¹⁸O？",
              options: [
                { label: "A", text: "釋放出的氧氣（O₂）" },
                { label: "B", text: "卡爾文循環產生的葡萄糖（C₆H₁₂O₆）" },
                { label: "C", text: "光反應生成的 ATP" },
                { label: "D", text: "類囊體膜上的葉綠素 a" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "魯賓與卡門（Ruben & Kamen）同位素標記實驗證明光合作用釋放的 O₂ 全部源自 H₂O 的光解。",
                  "二氧化碳中的氧則進入有機糖類與新生成的水分子中。"
                ],
                conceptBasis: "光反應水光解：2 H₂O → O₂ + 4 H⁺ + 4 e⁻。",
                optionAnalysis: {
                  A: "正確。光反應將 H₂¹⁸O 分解，直接釋放出 ¹⁸O₂。",
                  B: "錯誤。葡萄糖中的氧原子源自 CO₂。",
                  C: "錯誤。ATP 由 ADP 與 Pi 磷酸化形成，不併入水光解的氧氣。",
                  D: "錯誤。葉綠素僅吸收光能傳遞電子，不直接併入水分子中的氧。"
                }
              }
            },
            {
              id: "bio-b1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "在有氧呼吸的完整過程中，哪一階段會消耗氧氣（O₂），且為細胞產生最多 ATP 的主要步驟？",
              options: [
                { label: "A", text: "細胞質液中的糖解作用" },
                { label: "B", text: "粒線體基質中的丙酮酸氧化" },
                { label: "C", text: "粒線體基質中的克氏（檸檬酸）循環" },
                { label: "D", text: "粒線體內膜上的電子傳遞鏈" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "糖解作用淨產 2 ATP，克氏循環產 2 ATP，兩者皆不直接消耗 O₂。",
                  "粒線體內膜上的電子傳遞鏈以 O₂ 為最終電子接受者形成 H₂O，並透過化學滲透產出約 26~28 ATP。"
                ],
                conceptBasis: "有氧呼吸三個階段中，僅電子傳遞鏈直接耗氧並貢獻近 90% 的 ATP。",
                optionAnalysis: {
                  A: "錯誤。糖解作用不需氧且僅淨產 2 ATP。",
                  B: "錯誤。丙酮酸氧化形成乙醯輔酶 A 與 CO₂，不直接產 ATP 亦不耗氧。",
                  C: "錯誤。克氏循環釋放 CO₂ 並僅直接產生 2 ATP（每分子葡萄糖）。",
                  D: "正確。粒線體內膜電子傳遞鏈耗氧生成水並產生最多 ATP。"
                }
              }
            },
            {
              id: "bio-b1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "人類進行劇烈短跑時，骨骼肌細胞因供氧不足而啟動發酵作用。關於此過程的敘述，下列何者正確？",
              options: [
                { label: "A", text: "每消耗 1 分子葡萄糖會產生 2 分子乳酸與 2 分子 CO₂" },
                { label: "B", text: "此反應全程在細胞質液中進行，每分子葡萄糖淨得 2 ATP" },
                { label: "C", text: "丙酮酸轉化為乳酸的步驟會額外產生大量 ATP" },
                { label: "D", text: "發酵作用會將 NAD⁺ 還原成 NADH 累積於細胞內" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "動物骨骼肌缺氧行乳酸發酵：1 葡萄糖 → 2 乳酸（C₃H₆O₃），碳數守恆故「不產生 CO₂」。",
                  "乳酸發酵全程於細胞質液進行，僅糖解階段淨得 2 ATP，後半段消耗 NADH 再生 NAD⁺。"
                ],
                conceptBasis: "乳酸發酵無 CO₂ 釋出，且 ATP 全數來自糖解作用。",
                optionAnalysis: {
                  A: "錯誤。乳酸為三碳化合物，1 分子六碳葡萄糖裂解為 2 分子乳酸，不產生 CO₂。",
                  B: "正確。場所為細胞質液，每分子葡萄糖淨獲 2 ATP。",
                  C: "錯誤。丙酮酸還原為乳酸不產生 ATP，僅再生 NAD⁺。",
                  D: "錯誤。發酵是將 NADH 氧化回 NAD⁺，而非累積 NADH。"
                }
              }
            },
            {
              id: "bio-b1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗題",
              stem: "將葉綠體懸浮液置於光照下進行光合作用，若突然中斷 CO₂ 供應（維持光照不變），短時間內葉綠體基質中哪兩種物質的含量會先上升？",
              options: [
                { label: "A", text: "ATP 與 NADPH" },
                { label: "B", text: "ADP 與 NADP⁺" },
                { label: "C", text: "三碳糖（G3P）與澱粉" },
                { label: "D", text: "丙酮酸與乳酸" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "中斷 CO₂ 供應使卡爾文循環受阻，對 ATP 與 NADPH 的消耗量驟減。",
                  "此時光照持續，類囊體光反應仍繼續生成 ATP 與 NADPH，導致兩者短時間累積上升。"
                ],
                conceptBasis: "光反應產出 ATP/NADPH，卡爾文循環消耗 ATP/NADPH 固定 CO₂。",
                optionAnalysis: {
                  A: "正確。消耗受阻而供應持續，ATP 與 NADPH 短期內濃度上升。",
                  B: "錯誤。因消耗減少，ADP 與 NADP⁺ 再生變少，濃度反而下降。",
                  C: "錯誤。缺乏 CO₂ 來源，三碳糖合成量會立刻下降。",
                  D: "錯誤。丙酮酸與乳酸為細胞質呼吸代謝物，非葉綠體卡爾文循環產物。"
                }
              }
            },
            {
              id: "bio-b1-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 酵素動力學",
              stem: "[超綱延伸] 某藥物 X 可與目標酵素的活性位以外之異位區結合，使酵素構形改變而降低催化效率，即使將受質濃度提高至極高仍無法恢復原本的最大反應速率（Vmax）。藥物 X 屬於哪種抑制劑？對 Km 與 Vmax 影響為何？",
              options: [
                { label: "A", text: "競爭性抑制劑；Vmax 不變、Km 變大" },
                { label: "B", text: "競爭性抑制劑；Vmax 變小、Km 變小" },
                { label: "C", text: "非競爭性抑制劑；Vmax 變小、Km 不變" },
                { label: "D", text: "非競爭性抑制劑；Vmax 不變、Km 變小" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "結合於活性位以外的異位區且無法靠提高受質濃度克服，符合「非競爭性抑制劑」定義。",
                  "非競爭性抑制降低有效活性酵素總量，故 Vmax 下降；但未結合抑制劑的酵素對受質親和力不變，故 Km 不變。"
                ],
                conceptBasis: "競爭性抑制：Vmax 不變、Km 增；非競爭性抑制：Vmax 降、Km 不變。",
                optionAnalysis: {
                  A: "錯誤。競爭性抑制劑結合於活性位，高受質濃度可恢復 Vmax。",
                  B: "錯誤。不符合競爭性抑制劑的動力學特徵。",
                  C: "正確。異位結合使有效酵素量下降（Vmax 變小），但剩餘酵素與受質親和力不變（Km 不變）。",
                  D: "錯誤。非競爭性抑制必使 Vmax 降低。"
                }
              }
            },
            {
              id: "bio-b1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 關於粒線體與葉綠體進行化學滲透磷酸化（Chemiosmosis）的比較，下列敘述何者正確？",
              options: [
                { label: "A", text: "粒線體將 H⁺ 主動泵入粒線體基質以建立梯度" },
                { label: "B", text: "葉綠體的 ATP 合成酶係讓 H⁺ 由葉綠體基質流向類囊體腔" },
                { label: "C", text: "兩者皆需直接消耗氧氣作為電子傳遞鏈的最終電子接受者" },
                { label: "D", text: "粒線體的高 [H⁺] 區為膜間腔，葉綠體的高 [H⁺] 區為類囊體腔" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "粒線體電子傳遞鏈將 H⁺ 由基質泵至「膜間腔」（高 [H⁺]、低 pH），再經 ATP 合成酶流回基質合成 ATP。",
                  "葉綠體電子傳遞鏈與水光解將 H⁺ 累積於「類囊體腔」（高 [H⁺]、低 pH），再流回葉綠體基質合成 ATP。"
                ],
                conceptBasis: "化學滲透皆依靠跨膜質子梯度驅動 ATP 合成酶，最終 ATP 皆合成於「基質」側。",
                optionAnalysis: {
                  A: "錯誤。粒線體是將 H⁺ 由基質泵向膜間腔，基質為低 [H⁺]。",
                  B: "錯誤。葉綠體中 H⁺ 是順梯度由「類囊體腔」流向「基質」。",
                  C: "錯誤。葉綠體光反應的最終電子接受者是 NADP⁺（生成 NADPH），並非 O₂。",
                  D: "正確。精準對應粒線體膜間腔與葉綠體類囊體腔兩個高質子濃度區域。"
                }
              }
            }
          ]
        },
        {
          id: "b1-1-u3",
          gradeId: "b1",
          gradeLabel: "高一",
          semesterId: "b1-1",
          semesterLabel: "一上",
          bookLabel: "必修生物",
          track: "必修",
          code: "Ch3",
          title: "細胞週期、有絲分裂與減數分裂",
          subtitle: "染色質與染色體、同源染色體聯會互換、染色體套數與 DNA 含量變化曲線",
          examTags: ["學測必考", "細胞分裂圖判讀", "DNA含量曲線", "遺傳變異來源"],
          summary:
            "掌握真核細胞週期各期變化與染色體濃縮狀態，清晰辨別有絲分裂與減數分裂中同源染色體與姊妹染色分體的分離時機，並能定量判讀染色體套數（2n/n）與相對 DNA 含量曲線。",
          lessons: {
            basic: {
              focus: "認識細胞週期分期（G1、S、G2、M）與有絲分裂四時期染色體行為",
              keyPoints: [
                {
                  heading: "細胞週期與間期（G1、S、G2）核心任務",
                  content:
                    "真核細胞由一次分裂完成到下一次分裂結束稱為一個細胞週期，包含佔時約 90% 的「間期（Interphase）」與約 10% 的「分裂期（M 期）」。間期細分為 G1 期（細胞生長、合成蛋白質與胞器）、S 期（DNA 複製，染色體由單條變為兩條姊妹染色分體相連）與 G2 期（合成紡錘絲蛋白等分裂準備）。",
                  formula: "細胞週期 ＝ 間期（G1 ＋ S ＋ G2） ＋ 分裂期（核分裂 ＋ 細胞質分裂）",
                  svgCaption: "真核細胞週期環狀示意圖：S 期完成 DNA 複製，M 期進行核與質分裂",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真核細胞週期分期圓環圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="164" cy="134" r="76" fill="none" stroke="#dbeafe" stroke-width="26"/><path d="M164,58 A76,76 0 0,1 236,158" fill="none" stroke="#3b82f6" stroke-width="26"/><path d="M236,158 A76,76 0 0,1 102,178" fill="none" stroke="#0d9488" stroke-width="26"/><path d="M102,178 A76,76 0 0,1 122,70" fill="none" stroke="#f59e0b" stroke-width="26"/><path d="M122,70 A76,76 0 0,1 164,58" fill="none" stroke="#e11d48" stroke-width="26"/><circle cx="164" cy="134" r="48" fill="#ffffff" stroke="#e2e8f0"/><rect x="278" y="48" width="180" height="172" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">真核細胞週期（Cell Cycle）</text><text x="164" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">間期約 90%</text><text x="164" y="148" text-anchor="middle" font-size="10.5" fill="#475569">G1 → S → G2</text><text x="228" y="96" font-size="12" font-weight="700" fill="#ffffff">G1</text><text x="168" y="214" font-size="12" font-weight="700" fill="#ffffff">S</text><text x="84" y="128" font-size="12" font-weight="700" fill="#ffffff">G2</text><text x="140" y="64" font-size="11" font-weight="700" fill="#ffffff">M</text><text x="292" y="74" font-size="11.5" font-weight="700" fill="#1d4ed8">■ G1 期：細胞生長與代謝</text><text x="292" y="102" font-size="11.5" font-weight="700" fill="#0f766e">■ S 期：DNA 複製（2C→4C）</text><text x="292" y="130" font-size="11.5" font-weight="700" fill="#b45309">■ G2 期：備妥分裂所需蛋白</text><text x="292" y="158" font-size="11.5" font-weight="700" fill="#be123c">■ M 期：有絲分裂＋質分裂</text><text x="292" y="190" font-size="10.5" fill="#475569">※ 神經元多停滯於 G0 期</text><text x="292" y="208" font-size="10.5" fill="#475569">※ 染色體套數在 S 期不變</text></g></svg>`
                },
                {
                  heading: "有絲分裂四階段（前、中、後、末期）",
                  content:
                    "有絲分裂維持母細胞與子細胞遺傳物質完全一致（2n → 2n）：前期（染色質濃縮成染色體、核膜核仁消失、紡錘絲形成）；中期（染色體排列於赤道板，最易觀察染色體數目與形態）；後期（中節分裂，姊妹染色分體分離拉向兩極）；末期（核膜重現、染色體解旋為染色質，搭配動物細胞膜內凹或植物細胞板形成完成細胞質分裂）。",
                  formula: "有絲分裂結果：1 個母細胞（2n） → 2 個遺傳相同子細胞（各 2n）",
                  svgCaption: "有絲分裂四時期（以 2n = 4 為例）：中期排赤道板、後期姊妹染色分體分離",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="有絲分裂四時期示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="16" y="44" width="104" height="154" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/><rect x="130" y="44" width="104" height="154" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.5"/><rect x="244" y="44" width="104" height="154" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/><rect x="358" y="44" width="106" height="154" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.5"/><circle cx="68" cy="118" r="36" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M52,106 L64,120 M64,106 L52,120 M74,114 L86,128 M86,114 L74,128" stroke="#be123c" stroke-width="2.5"/><circle cx="182" cy="118" r="36" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.6"/><line x1="182" y1="84" x2="182" y2="152" stroke="#94a3b8" stroke-dasharray="3 2"/><path d="M176,94 L188,104 M188,94 L176,104 M176,112 L188,122 M188,112 L176,122 M176,130 L188,140 M188,130 L176,140" stroke="#1d4ed8" stroke-width="2.3"/><ellipse cx="296" cy="118" rx="40" ry="34" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/><path d="M276,100 L268,108 L276,116 M276,122 L268,130 L276,138" fill="none" stroke="#be123c" stroke-width="2.3"/><path d="M316,100 L324,108 L316,116 M316,122 L324,130 L316,138" fill="none" stroke="#1d4ed8" stroke-width="2.3"/><circle cx="388" cy="118" r="22" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/><circle cx="434" cy="118" r="22" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/><line x1="411" y1="92" x2="411" y2="144" stroke="#7c3aed" stroke-width="2" stroke-dasharray="3 2"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">有絲分裂四時期（2n → 2n，無同源聯會）</text><text x="68" y="64" font-size="12" font-weight="700" fill="#1d4ed8">前期</text><text x="182" y="64" font-size="12" font-weight="700" fill="#0f766e">中期</text><text x="296" y="64" font-size="12" font-weight="700" fill="#b45309">後期</text><text x="411" y="64" font-size="12" font-weight="700" fill="#6d28d9">末期</text><text x="68" y="176" font-size="10.5" fill="#334155">濃縮・核膜消</text><text x="182" y="176" font-size="10.5" fill="#334155">單列排赤道板</text><text x="296" y="176" font-size="10.5" fill="#334155">姊妹分體分離</text><text x="411" y="176" font-size="10.5" fill="#334155">兩子細胞形成</text><text x="240" y="226" font-size="11" font-weight="600" fill="#1e293b">中期是進行染色體核型分析（Karyotype）的最佳時期</text><text x="240" y="244" font-size="10.5" fill="#475569">質分裂差異：動物細胞膜向內凹陷（分裂溝）；植物中央形成細胞板</text></g></svg>`
                }
              ],
              quickCheck:
                "計算原則：染色體數目永遠以「中節（著絲點）」個數計算！S 期 DNA 複製後中節數不變，故染色體數不變；有絲分裂後期中節一分為二，染色體數暫時加倍（4n）。"
            },
            standard: {
              focus: "區辨減數分裂 I 與 II 關鍵事件，並精通 DNA 含量與染色體套數變化曲線",
              keyPoints: [
                {
                  heading: "減數分裂 I 與 II：聯會、互換與配子多樣性",
                  content:
                    "減數分裂僅進行 1 次 DNA 複製、連續 2 次細胞分裂，產生 4 個單倍體（n）子細胞。減數分裂 I 前期發生同源染色體「聯會」形成四分體，非姊妹染色分體間可進行「互換（Crossing over）」產生基因重組；中期 I 成對同源染色體獨立排列於赤道板兩側（自由組合，提供 2ⁿ 種配子組合）；後期 I「同源染色體分離」使套數由 2n 減半為 n；減數分裂 II 則分離「姊妹染色分體」。",
                  formula: "無互換時配子染色體組合種數 ＝ 2ⁿ（人類 n ＝ 23 → 2²³ ≈ 8.4 × 10⁶ 種）",
                  svgCaption: "減數分裂兩次分裂核心差異：MI 分離同源染色體（2n→n），MII 分離姊妹染色分體",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="減數分裂I與II染色體分離圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><circle cx="72" cy="122" r="42" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/><path d="M56,104 L68,122 L56,140 M68,104 L56,122 L68,140" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M78,104 L90,122 L78,140 M90,104 L78,122 L90,140" fill="none" stroke="#e11d48" stroke-width="2.6"/><line x1="118" y1="122" x2="150" y2="122" stroke="#475569" stroke-width="2" marker-end="url(#bio-b1-1-u3-arr1)"/><circle cx="198" cy="122" r="42" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><path d="M174,106 L186,122 L174,138 M186,106 L174,122 L186,138" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="M210,106 L222,122 L210,138 M222,106 L210,122 L222,138" fill="none" stroke="#e11d48" stroke-width="2.6"/><line x1="198" y1="84" x2="198" y2="160" stroke="#94a3b8" stroke-dasharray="3 2"/><line x1="244" y1="104" x2="274" y2="88" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b1-1-u3-arr1)"/><line x1="244" y1="140" x2="274" y2="156" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b1-1-u3-arr1)"/><circle cx="308" cy="84" r="28" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/><path d="M302,72 L314,84 L302,96 M314,72 L302,84 L314,96" fill="none" stroke="#2563eb" stroke-width="2.4"/><circle cx="308" cy="160" r="28" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.6"/><path d="M302,148 L314,160 L302,172 M314,148 L302,160 L314,172" fill="none" stroke="#e11d48" stroke-width="2.4"/><line x1="340" y1="84" x2="368" y2="66" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b1-1-u3-arr1)"/><line x1="340" y1="84" x2="368" y2="100" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b1-1-u3-arr1)"/><line x1="340" y1="160" x2="368" y2="144" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b1-1-u3-arr1)"/><line x1="340" y1="160" x2="368" y2="178" stroke="#475569" stroke-width="1.5" marker-end="url(#bio-b1-1-u3-arr1)"/><circle cx="400" cy="64" r="15" fill="#dbeafe" stroke="#2563eb"/><line x1="400" y1="54" x2="400" y2="74" stroke="#2563eb" stroke-width="2.4"/><circle cx="400" cy="102" r="15" fill="#dbeafe" stroke="#2563eb"/><line x1="400" y1="92" x2="400" y2="112" stroke="#2563eb" stroke-width="2.4"/><circle cx="400" cy="142" r="15" fill="#ffe4e6" stroke="#e11d48"/><line x1="400" y1="132" x2="400" y2="152" stroke="#e11d48" stroke-width="2.4"/><circle cx="400" cy="180" r="15" fill="#ffe4e6" stroke="#e11d48"/><line x1="400" y1="170" x2="400" y2="190" stroke="#e11d48" stroke-width="2.4"/><g class="svg-anno" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">減數分裂關鍵階段：聯會互換 → 同源分離 → 姊妹分離</text><text x="72" y="182" font-size="11" font-weight="700" fill="#1d4ed8">前期 I：聯會</text><text x="72" y="198" font-size="10.5" fill="#475569">四分體・互換</text><text x="198" y="182" font-size="11" font-weight="700" fill="#b45309">中期 I：成對排列</text><text x="198" y="198" font-size="10.5" fill="#475569">自由組合</text><text x="308" y="206" font-size="11" font-weight="700" fill="#0f766e">MI 完（n, 2C）</text><text x="420" y="206" font-size="11" font-weight="700" fill="#be123c">4 配子（n, 1C）</text><text x="240" y="240" font-size="11" fill="#334155">有性生殖三大遺傳變異來源：聯會互換、非同源自由組合、受精隨機結合</text></g></svg>`
                },
                {
                  heading: "細胞核 DNA 含量與染色體套數變化曲線",
                  content:
                    "設正常二倍體體細胞（G1 期）染色體為 2n、核 DNA 含量為 2C。經 S 期複製後皆升為 4C（染色體仍 2n）。有絲分裂經一次分裂降回 2C（2n）；減數分裂則於 MI 結束降至 2C（但套數已降為 n），再於 MII 結束降至 1C（n）。圖表判讀時，「斜線上升」必為 S 期複製，「垂直驟降」必為細胞分裂完成。",
                  formula: "有絲：2C → 4C → 2C（2n→2n）｜ 減數：2C → 4C → 2C（n）→ 1C（n）",
                  svgCaption: "有絲分裂（藍虛線）與減數分裂（紅實線）單一細胞核相對 DNA 含量變化曲線",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="有絲與減數分裂DNA含量變化曲線" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="202" x2="444" y2="202" stroke="#334155" stroke-width="2"/><line x1="60" y1="202" x2="60" y2="42" stroke="#334155" stroke-width="2"/><line x1="60" y1="74" x2="436" y2="74" stroke="#e2e8f0" stroke-dasharray="4 3"/><line x1="60" y1="138" x2="436" y2="138" stroke="#e2e8f0" stroke-dasharray="4 3"/><line x1="60" y1="170" x2="436" y2="170" stroke="#e2e8f0" stroke-dasharray="4 3"/><polyline points="72,138 118,138 166,74 268,74 268,138 424,138" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-dasharray="7 4"/><polyline points="72,138 118,138 166,74 268,74 268,138 346,138 346,170 424,170" fill="none" stroke="#e11d48" stroke-width="2.8"/><g class="svg-anno"><text x="240" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">單一細胞核 DNA 相對含量變化（2C → 4C → 2C → 1C）</text><text x="52" y="78" text-anchor="end" font-size="11" font-weight="700" fill="#334155">4C</text><text x="52" y="142" text-anchor="end" font-size="11" font-weight="700" fill="#334155">2C</text><text x="52" y="174" text-anchor="end" font-size="11" font-weight="700" fill="#be123c">1C</text><text x="95" y="220" text-anchor="middle" font-size="10.5" fill="#475569">G1</text><text x="142" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">S期複製</text><text x="216" y="220" text-anchor="middle" font-size="10.5" fill="#475569">G2＋MI</text><text x="308" y="220" text-anchor="middle" font-size="10.5" fill="#475569">MII</text><text x="386" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">配子(n)</text><text x="356" y="128" font-size="11" font-weight="700" fill="#1d4ed8">── 有絲分裂（終點 2C）</text><text x="356" y="190" font-size="11" font-weight="700" fill="#be123c">── 減數分裂（終點 1C）</text><text x="240" y="244" text-anchor="middle" font-size="11" fill="#475569">若縱軸改為「每條染色體的 DNA 含量」，則僅在後期姊妹染色分體分離時驟降減半</text></g></svg>`
                }
              ],
              quickCheck:
                "秒殺圖題口訣：看到四分體成雙成對排在赤道板兩側＝減數中期 I；單列排在赤道板且有同源染色體＝有絲中期；單列排在赤道板但「無」同源染色體＝減數中期 II。"
            },
            advanced: {
              focus: "[超綱延伸] 減數分裂染色體無分離（Nondisjunction）與細胞週期檢核點癌化機制",
              keyPoints: [
                {
                  heading: "[超綱延伸] 減數分裂無分離與非整倍體遺傳病",
                  content:
                    "若減數分裂 I 同源染色體未能分離（MI 無分離），產生的 4 個配子「全數異常」（2 個 n+1、2 個 n−1）；若減數分裂 II 姊妹染色分體未能分離（MII 無分離），則產生 2 個正常配子（n）與 2 個異常配子（1 個 n+1、1 個 n−1）。此異常配子受精後會導致非整倍體，如唐氏症（第 21 對三體，2n+1=47）、透納氏症（XO，45）與克林菲特氏症（XXY，47）。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>MI 無分離：</mtext><mn>2</mn><mo>(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo>)</mo><mo>+</mo><mn>2</mn><mo>(</mo><mi>n</mi><mo>-</mo><mn>1</mn><mo>)</mo><mtext> ｜ MII 無分離：</mtext><mn>2</mn><mi>n</mi><mo>+</mo><mn>1</mn><mo>(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo>)</mo><mo>+</mo><mn>1</mn><mo>(</mo><mi>n</mi><mo>-</mo><mn>1</mn><mo>)</mo></mrow></math>`,
                  isExtended: true,
                  svgCaption: "減數分裂 I 與 II 無分離造成之配子染色體數異常比例對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="減數分裂無分離造成非整倍體配子圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="214" height="164" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/><rect x="248" y="42" width="214" height="164" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><circle cx="125" cy="84" r="20" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><circle cx="78" cy="134" r="18" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><circle cx="172" cy="134" r="18" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><circle cx="50" cy="182" r="14" fill="#fecdd3" stroke="#be123c"/><circle cx="96" cy="182" r="14" fill="#fecdd3" stroke="#be123c"/><circle cx="152" cy="182" r="14" fill="#fecdd3" stroke="#be123c"/><circle cx="198" cy="182" r="14" fill="#fecdd3" stroke="#be123c"/><circle cx="355" cy="84" r="20" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><circle cx="308" cy="134" r="18" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><circle cx="402" cy="134" r="18" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><circle cx="280" cy="182" r="14" fill="#fecdd3" stroke="#be123c"/><circle cx="326" cy="182" r="14" fill="#fecdd3" stroke="#be123c"/><circle cx="382" cy="182" r="14" fill="#dcfce7" stroke="#16a34a"/><circle cx="428" cy="182" r="14" fill="#dcfce7" stroke="#16a34a"/><g class="svg-anno" text-anchor="middle"><text x="125" y="28" font-size="12.5" font-weight="700" fill="#be123c">減數 I 無分離（100% 異常）</text><text x="355" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">減數 II 無分離（50% 異常）</text><text x="125" y="88" font-size="10.5" font-weight="700" fill="#be123c">同源未分</text><text x="78" y="138" font-size="10.5" fill="#be123c">n+1</text><text x="172" y="138" font-size="10.5" fill="#be123c">n-1</text><text x="50" y="186" font-size="10" font-weight="700" fill="#be123c">n+1</text><text x="96" y="186" font-size="10" font-weight="700" fill="#be123c">n+1</text><text x="152" y="186" font-size="10" font-weight="700" fill="#be123c">n-1</text><text x="198" y="186" font-size="10" font-weight="700" fill="#be123c">n-1</text><text x="355" y="88" font-size="10.5" font-weight="700" fill="#1d4ed8">MI 正常</text><text x="308" y="138" font-size="10" fill="#be123c">姊妹未分</text><text x="402" y="138" font-size="10.5" fill="#15803d">正常</text><text x="280" y="186" font-size="10" font-weight="700" fill="#be123c">n+1</text><text x="326" y="186" font-size="10" font-weight="700" fill="#be123c">n-1</text><text x="382" y="186" font-size="10.5" font-weight="700" fill="#15803d">n</text><text x="428" y="186" font-size="10.5" font-weight="700" fill="#15803d">n</text><text x="240" y="236" font-size="11" fill="#334155">實例：XYY 男性必由父親「減數 II」Y 染色體姊妹染色分體無分離產生 YY 精子所致</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 細胞週期檢核點與癌細胞失控機制",
                  content:
                    "細胞週期受週期素（Cyclin）與週期素依賴激酶（CDK）精密調控，並設有三道檢核點：G1 檢核點（檢查細胞大小、營養與 DNA 完整性）、G2 檢核點（確認 DNA 複製完成無誤）、M（紡錘體）檢核點（確認所有染色體皆正確附著於紡錘絲）。當「原致癌基因」突變過度活化（油門卡死）或「抑癌基因（如 p53）」突變失活（煞車失靈），細胞將脫離調控無限分裂並喪失接觸抑制，形成惡性腫瘤。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>原致癌基因過度活化（顯性）</mtext><mo>+</mo><mtext>抑癌基因失活（隱性）</mtext><mo>→</mo><mtext>細胞癌化</mtext></mrow></math>`,
                  isExtended: true,
                  svgCaption: "細胞週期三道檢核點與原致癌基因／抑癌基因調控示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="細胞週期檢核點與癌化調控圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-1-u3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="64" width="90" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="136" y="64" width="84" height="44" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/><rect x="246" y="64" width="90" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><rect x="362" y="64" width="96" height="44" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/><line x1="110" y1="86" x2="132" y2="86" stroke="#334155" stroke-width="2" marker-end="url(#bio-b1-1-u3-arr2)"/><line x1="220" y1="86" x2="242" y2="86" stroke="#334155" stroke-width="2" marker-end="url(#bio-b1-1-u3-arr2)"/><line x1="336" y1="86" x2="358" y2="86" stroke="#334155" stroke-width="2" marker-end="url(#bio-b1-1-u3-arr2)"/><rect x="106" y="124" width="44" height="22" rx="4" fill="#ef4444"/><rect x="328" y="124" width="44" height="22" rx="4" fill="#ef4444"/><rect x="404" y="124" width="44" height="22" rx="4" fill="#ef4444"/><rect x="20" y="166" width="212" height="68" rx="8" fill="#fff7ed" stroke="#f97316"/><rect x="248" y="166" width="212" height="68" rx="8" fill="#f0fdf4" stroke="#16a34a"/><g class="svg-anno" text-anchor="middle"><text x="240" y="28" font-size="13" font-weight="700" fill="#0f172a">細胞週期三道檢核點（Checkpoints）與基因調控</text><text x="65" y="90" font-size="12" font-weight="700" fill="#1d4ed8">G1 期</text><text x="178" y="90" font-size="12" font-weight="700" fill="#0f766e">S 期</text><text x="291" y="90" font-size="12" font-weight="700" fill="#b45309">G2 期</text><text x="410" y="90" font-size="12" font-weight="700" fill="#be123c">M 期</text><text x="128" y="139" font-size="10" font-weight="700" fill="#ffffff">G1 檢核</text><text x="350" y="139" font-size="10" font-weight="700" fill="#ffffff">G2 檢核</text><text x="426" y="139" font-size="10" font-weight="700" fill="#ffffff">M 檢核</text><text x="126" y="190" font-size="11.5" font-weight="700" fill="#c2410c">原致癌基因（油門）</text><text x="126" y="212" font-size="10.5" fill="#334155">突變過度表現 → 促細胞狂分裂</text><text x="354" y="190" font-size="11.5" font-weight="700" fill="#15803d">抑癌基因如 p53（煞車）</text><text x="354" y="212" font-size="10.5" fill="#334155">雙對偶皆失活 → 無法修復/凋亡</text></g></svg>`
                }
              ],
              quickCheck:
                "秒記癌化邏輯：原致癌基因只要 1 條突變就過度踩油門（似顯性）；抑癌基因（如 p53）通常要 2 條對偶基因都突變失活才會煞車失靈（似隱性）。"
            }
          },
          confusions: [
            {
              title: "有絲分裂 vs. 減數分裂核心比較",
              compareTable: {
                headers: ["比較項目", "有絲分裂", "減數分裂"],
                rows: [
                  ["DNA 複製次數 / 分裂次數", "1 次複製 / 1 次分裂", "1 次複製 / 2 次分裂"],
                  ["同源染色體聯會與互換", "無", "有（發生於減數前期 I）"],
                  ["子細胞數目與染色體套數", "2 個，各為 2n", "4 個，各為 n"],
                  ["子細胞遺傳組成", "與母細胞完全相同", "彼此互異且僅為母細胞一半"]
                ]
              },
              trapAlert: "易錯陷阱：染色體套數減半（2n → n）發生在「減數分裂 I 結束」，並非減數分裂 II；減數分裂 II 本質上與有絲分裂類似（分離姊妹染色分體）。"
            },
            {
              title: "同源染色體 vs. 姊妹染色分體",
              compareTable: {
                headers: ["比較項目", "同源染色體", "姊妹染色分體"],
                rows: [
                  ["來源", "一條來自父方、一條來自母方", "由同一條染色體於 S 期複製而來"],
                  ["基因組成", "相同基因座，但等位基因可能不同（如 A 與 a）", "未互換前基因序列完全相同"],
                  ["連接狀態", "平時分離，僅於減數前期 I 聯會", "由同一中節相連"],
                  ["分離時機", "減數分裂後期 I", "有絲分裂後期、減數分裂後期 II"]
                ]
              },
              trapAlert: "易錯陷阱：單倍體細胞（n）內沒有同源染色體，但只要經過 DNA 複製（例如減數中期 II），仍然含有姊妹染色分體！"
            }
          ],
          questions: [
            {
              id: "bio-b1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "在真核細胞的細胞週期中，細胞核內的 DNA 複製主要發生於哪一個時期？",
              options: [
                { label: "A", text: "G1 期" },
                { label: "B", text: "S 期" },
                { label: "C", text: "G2 期" },
                { label: "D", text: "M 期前期" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "間期分為 G1、S、G2 三階段。",
                  "S 期（Synthesis phase）為 DNA 合成複製期，核 DNA 含量由 2C 倍增至 4C。"
                ],
                conceptBasis: "S 期完成 DNA 複製與中心粒複製，使每條染色體具有兩條姊妹染色分體。",
                optionAnalysis: {
                  A: "錯誤。G1 期主要進行細胞生長與胞器增生，尚未開始 DNA 複製。",
                  B: "正確。S 期專司遺傳物質 DNA 的半保留複製。",
                  C: "錯誤。G2 期在 DNA 複製完成後，主要合成紡錘絲等分裂所需蛋白質。",
                  D: "錯誤。進入 M 期前期時 DNA 早已複製完畢，此時僅進行染色質濃縮。"
                }
              }
            },
            {
              id: "bio-b1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "進行人類染色體核型分析（觀察染色體數目與形態是否異常）時，最適合選用有絲分裂哪一時期的細胞？",
              options: [
                { label: "A", text: "間期" },
                { label: "B", text: "前期" },
                { label: "C", text: "中期" },
                { label: "D", text: "末期" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "有絲分裂中期時，染色體濃縮程度最高、形態最清晰，且整齊排列在赤道板上。",
                  "實驗上常加入秋水仙素抑制紡錘絲形成，使細胞停滯於中期以利顯微照相分析。"
                ],
                conceptBasis: "中期染色體高度濃縮且整齊排列於赤道板，最便於計數與辨識。",
                optionAnalysis: {
                  A: "錯誤。間期 DNA 呈細長絲狀染色質，無法分辨單條染色體。",
                  B: "錯誤。前期染色體仍在濃縮且分散於核內，易重疊。",
                  C: "正確。中期染色體最粗短清晰且集中於同一平面。",
                  D: "錯誤。末期染色體已開始解旋恢復成染色質。"
                }
              }
            },
            {
              id: "bio-b1-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某二倍體動物的體細胞具有 2n = 16 條染色體、核 DNA 含量為 2C。當其精母細胞進行減數分裂至「中期 I」時，該細胞內的染色體數、染色分體數與 DNA 含量依序為何？",
              options: [
                { label: "A", text: "16 條、32 條、4C" },
                { label: "B", text: "32 條、32 條、4C" },
                { label: "C", text: "8 條、16 條、2C" },
                { label: "D", text: "16 條、16 條、2C" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "進入減數分裂前已完成 S 期複製，核 DNA 含量由 2C 變為 4C。",
                  "中期 I 同源染色體尚未分離，中節數仍為 16，故染色體為 16 條，每條含 2 條姊妹染色分體共 32 條。"
                ],
                conceptBasis: "染色體數＝中節數；複製後未分離前，染色分體數＝2 × 染色體數。",
                optionAnalysis: {
                  A: "正確。16 條染色體（8 對四分體）、32 條染色分體、4C DNA。",
                  B: "錯誤。誤把複製後的染色分體數當成染色體數。",
                  C: "錯誤。8 條、16 分體、2C 是「減數中期 II」的數值。",
                  D: "錯誤。未反映 S 期 DNA 已複製加倍。"
                }
              }
            },
            {
              id: "bio-b1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "在減數分裂過程中，「同源染色體聯會互換」與「同源染色體彼此分離」分別發生於哪兩個時期？",
              options: [
                { label: "A", text: "前期 I、後期 II" },
                { label: "B", text: "中期 I、後期 I" },
                { label: "C", text: "前期 II、後期 II" },
                { label: "D", text: "前期 I、後期 I" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "同源染色體配對聯會形成四分體並發生非姊妹染色分體互換，發生於減數分裂前期 I。",
                  "紡錘絲將成對同源染色體拉向兩極分離，發生於減數分裂後期 I。"
                ],
                conceptBasis: "減數分裂 I 專司同源染色體行為（前期聯會互換、後期分離）。",
                optionAnalysis: {
                  A: "錯誤。後期 II 分離的是姊妹染色分體，而非同源染色體。",
                  B: "錯誤。聯會與互換發生在前期 I，中期 I 為四分體排列於赤道板兩側。",
                  C: "錯誤。進入減數分裂 II 時已無同源染色體存在。",
                  D: "正確。前期 I 聯會互換，後期 I 同源染色體分離。"
                }
              }
            },
            {
              id: "bio-b1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某二倍體生物的體細胞染色體數為 2n = 8，若不考慮聯會互換，該生物經減數分裂最多可產生幾種不同染色體組合的配子？",
              options: [
                { label: "A", text: "8 種" },
                { label: "B", text: "16 種" },
                { label: "C", text: "32 種" },
                { label: "D", text: "64 種" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "由 2n = 8 可知同源染色體對數 n = 4。",
                  "每對同源染色體在中期 I 有 2 種獨立排列方向，故總組合數為 2ⁿ = 2⁴ = 16 種。"
                ],
                conceptBasis: "非同源染色體自由組合提供 2ⁿ 種配子染色體組合。",
                optionAnalysis: {
                  A: "錯誤。誤算為 2 × 4 = 8。",
                  B: "正確。n = 4，2⁴ = 16 種。",
                  C: "錯誤。2⁵ = 32 對應 n = 5。",
                  D: "錯誤。誤將 4³ 或 8² 代入計算。"
                }
              }
            },
            {
              id: "bio-b1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗題",
              stem: "顯微鏡下觀察到一個正在分裂的動物細胞：染色體著絲點（中節）已分裂，姊妹染色分體正被拉向兩極，且移向單一極的 5 條染色體形態大小皆互不相同。該細胞最可能處於哪個時期？",
              options: [
                { label: "A", text: "有絲分裂後期（2n = 5）" },
                { label: "B", text: "減數分裂後期 I（2n = 10）" },
                { label: "C", text: "減數分裂後期 II（2n = 10）" },
                { label: "D", text: "減數分裂後期 II（2n = 5）" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "中節分裂且姊妹染色分體分離，僅見於有絲後期或減數後期 II。",
                  "移向單一極的 5 條染色體形態大小互異（無同源成對，且為奇數 5），代表單倍體 n = 5，故為減數後期 II，原本體細胞為 2n = 10。"
                ],
                conceptBasis: "減數後期 II 單極無同源染色體（n 條），且中節分裂。",
                optionAnalysis: {
                  A: "錯誤。二倍體 2n 必為偶數，不可能 2n = 5。",
                  B: "錯誤。減數後期 I 分離的是同源染色體，中節不分裂。",
                  C: "正確。單極為 n = 5 條非同源染色體且姊妹分體分離，為 2n = 10 生物的減數後期 II。",
                  D: "錯誤。2n 應為 10，而非 5。"
                }
              }
            },
            {
              id: "bio-b1-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分科進階",
              stem: "[超綱延伸] 一名染色體核型為 47, XYY 的男性，其異常性染色體組成最可能是由雙親哪一方在減數分裂哪一階段發生染色體無分離（Nondisjunction）所致？",
              options: [
                { label: "A", text: "父親，減數分裂 II" },
                { label: "B", text: "父親，減數分裂 I" },
                { label: "C", text: "母親，減數分裂 I" },
                { label: "D", text: "母親，減數分裂 II" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "母親為 XX 不含 Y 染色體，故兩條 Y 必來自父親的 YY 異常精子與母親正常 X 卵子結合。",
                  "父親體細胞為 XY，若 MI 無分離會產生 XY 精子；唯有 MII 時 Y 染色體的兩條姊妹染色分體未分離，才會產生 YY 精子。"
                ],
                conceptBasis: "MI 無分離使同源染色體（X 與 Y）同入一配子；MII 無分離使姊妹染色分體（Y 與 Y）同入一配子。",
                optionAnalysis: {
                  A: "正確。父親減數分裂 II 發生 Y 染色體姊妹染色分體無分離，形成 YY 精子。",
                  B: "錯誤。父親減數分裂 I 無分離會形成 XY 與無性染色體精子，受精後為 XXY 或 XO。",
                  C: "錯誤。母親無法提供 Y 染色體。",
                  D: "錯誤。母親無法提供 Y 染色體。"
                }
              }
            },
            {
              id: "bio-b1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 分子調控",
              stem: "[超綱延伸] 關於細胞週期檢核點與癌細胞形成機制的敘述，下列何者正確？",
              options: [
                { label: "A", text: "原致癌基因突變失去功能後，會使細胞停止分裂並癌化" },
                { label: "B", text: "G2 檢核點主要負責確認所有染色體已正確附著於紡錘絲上" },
                { label: "C", text: "癌細胞在培養皿中長滿單層後仍具有強烈的接觸抑制現象" },
                { label: "D", text: "抑癌基因 p53 正常功能為偵測 DNA 受損並暫停細胞週期以進行修復或凋亡" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "抑癌基因（如 p53）負責在 DNA 受損時踩煞車，啟動修復或細胞凋亡（Apoptosis）。",
                  "原致癌基因是突變「過度活化」而非失活；確認紡錘絲附著的是 M 檢核點；癌細胞喪失接觸抑制會堆疊生長。"
                ],
                conceptBasis: "正常細胞週期由原致癌基因（促進）與抑癌基因（抑制）共同平衡。",
                optionAnalysis: {
                  A: "錯誤。原致癌基因須「過度活化」成為致癌基因才會促進無限分裂。",
                  B: "錯誤。檢查染色體附著紡錘絲是「M（紡錘體）檢核點」，G2 檢核點確認 DNA 複製完整性。",
                  C: "錯誤。癌細胞喪失接觸抑制與錨定依賴性，會彼此重疊形成腫瘤塊。",
                  D: "正確。p53 被稱為基因體守護者，在 DNA 受損時阻滯細胞週期或誘發凋亡。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "b1-2",
      semesterLabel: "一下",
      bookTitle: "必修生物下：遺傳法則、分子生物與演化多樣性",
      units: [
        {
          id: "b1-2-u1",
          gradeId: "b1",
          gradeLabel: "高一",
          semesterId: "b1-2",
          semesterLabel: "一下",
          bookLabel: "必修生物",
          track: "必修",
          code: "Ch4",
          title: "孟德爾遺傳法則、性聯遺傳與譜系分析",
          subtitle: "單／雙性狀雜交、試交、不完全顯性／等顯性、複對偶基因 ABO、性聯遺傳",
          examTags: ["學測必考", "遺傳機率計算", "ABO血型", "性聯遺傳", "譜系分析"],
          summary:
            "從孟德爾分離律與自由配合律建立機率推理思維，延伸至不完全顯性、等顯性、複對偶基因（ABO 血型）與多基因遺傳，並熟練性聯遺傳與家族譜系圖判讀技巧。",
          lessons: {
            basic: {
              focus: "掌握孟德爾分離律、自由配合律與試交檢定之核心推論",
              keyPoints: [
                {
                  heading: "孟德爾分離律與單性狀雜交",
                  content:
                    "控制同一性狀的一對等位基因（如高莖 T 與矮莖 t）在形成配子時會彼此分離，各自進入不同配子（對應減數分裂後期 I 同源染色體分離）。異型合子（Tt）自交時，子代基因型比為 1 TT : 2 Tt : 1 tt；完全顯性下表型比為 3 顯性 : 1 隱性。",
                  formula: "Tt × Tt → 基因型 1 TT : 2 Tt : 1 tt ｜ 表型 3 : 1",
                  svgCaption: "單性狀雜交（Tt × Tt）龐氏方格與基因型／表型比例",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="孟德爾單性狀雜交龐氏方格" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="78" y="64" width="144" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/><line x1="150" y1="64" x2="150" y2="208" stroke="#94a3b8" stroke-width="1.5"/><line x1="78" y1="136" x2="222" y2="136" stroke="#94a3b8" stroke-width="1.5"/><rect x="80" y="66" width="68" height="68" fill="#dbeafe"/><rect x="152" y="66" width="68" height="68" fill="#eff6ff"/><rect x="80" y="138" width="68" height="68" fill="#eff6ff"/><rect x="152" y="138" width="68" height="68" fill="#fef3c7"/><rect x="256" y="64" width="202" height="144" rx="8" fill="#ffffff" stroke="#cbd5e1"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">孟德爾分離律：異型合子自交（Tt × Tt）</text><text x="114" y="54" font-size="13" font-weight="700" fill="#1d4ed8">T（½）</text><text x="186" y="54" font-size="13" font-weight="700" fill="#b45309">t（½）</text><text x="52" y="106" font-size="13" font-weight="700" fill="#1d4ed8">T</text><text x="52" y="178" font-size="13" font-weight="700" fill="#b45309">t</text><text x="114" y="106" font-size="16" font-weight="700" fill="#1e40af">TT</text><text x="186" y="106" font-size="16" font-weight="700" fill="#1d4ed8">Tt</text><text x="114" y="178" font-size="16" font-weight="700" fill="#1d4ed8">Tt</text><text x="186" y="178" font-size="16" font-weight="700" fill="#b45309">tt</text><text x="357" y="92" font-size="12" font-weight="700" fill="#0f172a">F2 統計結果</text><text x="357" y="122" font-size="11.5" font-weight="700" fill="#1d4ed8">基因型比 ＝ 1 TT : 2 Tt : 1 tt</text><text x="357" y="150" font-size="11.5" font-weight="700" fill="#0f766e">表型比 ＝ 3 高莖 : 1 矮莖</text><text x="357" y="182" font-size="10.5" fill="#475569">顯性個體中：TT 佔 1/3、Tt 佔 2/3</text><text x="240" y="238" font-size="11" fill="#334155">試交（Test cross）：未知顯性個體 × 隱性純品系（tt），若出現隱性子代必為 Tt</text></g></svg>`
                },
                {
                  heading: "自由配合律（雙性狀雜交）與機率乘法法則",
                  content:
                    "位於「不同對同源染色體」上的兩對等位基因，在形成配子時彼此獨立分配互不干擾（對應減數中期 I 非同源染色體自由組合）。計算多對獨立性狀雜交時，不需畫 16 格龐氏方格，只需將每對性狀拆開單獨計算機率再「相乘」即可（如 AaBb × AaBb 得 A_bb 機率 = 3/4 × 1/4 = 3/16）。",
                  formula: "AaBb × AaBb → 表型比 (3 : 1) × (3 : 1) ＝ 9 : 3 : 3 : 1",
                  svgCaption: "雙性狀獨立拆解法：將兩對獨立基因分別計算後應用機率乘法法則",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="自由配合律機率拆解法示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="44" width="136" height="152" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="172" y="44" width="136" height="152" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/><rect x="324" y="44" width="136" height="152" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">自由配合律速算：拆對單算再相乘（AaBb × AaBb）</text><text x="88" y="70" font-size="12" font-weight="700" fill="#1d4ed8">第一對：Aa × Aa</text><text x="88" y="102" font-size="11.5" fill="#1e293b">A_（顯性）＝ 3/4</text><text x="88" y="128" font-size="11.5" fill="#1e293b">aa（隱性）＝ 1/4</text><text x="88" y="162" font-size="10.5" fill="#475569">AA 1/4｜Aa 2/4</text><text x="240" y="70" font-size="12" font-weight="700" fill="#15803d">第二對：Bb × Bb</text><text x="240" y="102" font-size="11.5" fill="#1e293b">B_（顯性）＝ 3/4</text><text x="240" y="128" font-size="11.5" fill="#1e293b">bb（隱性）＝ 1/4</text><text x="240" y="162" font-size="10.5" fill="#475569">BB 1/4｜Bb 2/4</text><text x="392" y="70" font-size="12" font-weight="700" fill="#b45309">獨立事件相乘</text><text x="392" y="98" font-size="11" font-weight="700" fill="#0f172a">A_B_ ＝ 9/16</text><text x="392" y="122" font-size="11" fill="#334155">A_bb ＝ 3/16</text><text x="392" y="146" font-size="11" fill="#334155">aaB_ ＝ 3/16</text><text x="392" y="170" font-size="11" fill="#be123c">aabb ＝ 1/16</text><rect x="20" y="210" width="440" height="34" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/><text x="240" y="232" font-size="11.5" font-weight="600" fill="#1e293b">雙性狀試交（AaBb × aabb）→ 四種表型比例 1 : 1 : 1 : 1（自由配合檢定）</text></g></svg>`
                }
              ],
              quickCheck:
                "解題必備：看到多對獨立基因，永遠用「逐對拆解乘法法則」；注意條件機率陷阱——已知子代表現顯性（A_）時，其為異型合子（Aa）的機率是 2/3 而非 1/2！"
            },
            standard: {
              focus: "區辨不完全顯性、等顯性、ABO 複對偶基因與性聯遺傳系譜分析",
              keyPoints: [
                {
                  heading: "非完全顯性與複對偶基因（ABO 血型）",
                  content:
                    "1. 不完全顯性（中間型遺傳）：異型合子呈現雙親中間表型，如紫茉莉紅花（RR）× 白花（rr）得粉紅花（Rr），F2 表型比與基因型比皆為 1 : 2 : 1。2. 等顯性（共顯性）：兩等位基因同時完整表現（如人類 MN 血型與 ABO 中的 IᴬIᴮ）。3. 複對偶基因：族群中控制同一性狀的等位基因超過兩種，如人類 ABO 血型有 Iᴬ、Iᴮ、i 三種等位基因（但單一個體仍只攜帶 2 個），其中 Iᴬ 與 Iᴮ 為等顯性，兩者對 i 皆為完全顯性。",
                  formula: "ABO 血型：6 種基因型（IᴬIᴬ, Iᴬi, IᴮIᴮ, Iᴮi, IᴬIᴮ, ii）→ 4 種表型（A, B, AB, O）",
                  svgCaption: "不完全顯性（1:2:1）與人類 ABO 血型複對偶基因／等顯性關係對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="不完全顯性與ABO血型遺傳對照圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="206" height="172" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><circle cx="62" cy="108" r="18" fill="#e11d48"/><circle cx="121" cy="108" r="18" fill="#fda4af" stroke="#e11d48" stroke-width="1.5"/><circle cx="180" cy="108" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/><rect x="238" y="42" width="224" height="172" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="252" y="76" width="92" height="56" rx="6" fill="#eff6ff" stroke="#3b82f6"/><rect x="356" y="76" width="92" height="56" rx="6" fill="#f0fdf4" stroke="#22c55e"/><rect x="252" y="144" width="92" height="56" rx="6" fill="#fef3c7" stroke="#d97706"/><rect x="356" y="144" width="92" height="56" rx="6" fill="#f1f5f9" stroke="#64748b"/><g class="svg-anno" text-anchor="middle"><text x="121" y="28" font-size="12.5" font-weight="700" fill="#be123c">不完全顯性（紫茉莉）</text><text x="350" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">複對偶＋等顯性（ABO 血型）</text><text x="121" y="68" font-size="11" fill="#475569">F1 粉紅花（Rr）自交結果</text><text x="62" y="146" font-size="11.5" font-weight="700" fill="#be123c">RR (1)</text><text x="121" y="146" font-size="11.5" font-weight="700" fill="#e11d48">Rr (2)</text><text x="180" y="146" font-size="11.5" font-weight="700" fill="#475569">rr (1)</text><text x="121" y="176" font-size="11" font-weight="700" fill="#0f172a">表型比 ＝ 基因型比 ＝ 1:2:1</text><text x="121" y="198" font-size="10.5" fill="#475569">異型合子呈現中間表型</text><text x="298" y="98" font-size="12" font-weight="700" fill="#1d4ed8">A 型</text><text x="298" y="118" font-size="10.5" fill="#334155">IᴬIᴬ、Iᴬi</text><text x="402" y="98" font-size="12" font-weight="700" fill="#15803d">B 型</text><text x="402" y="118" font-size="10.5" fill="#334155">IᴮIᴮ、Iᴮi</text><text x="298" y="166" font-size="12" font-weight="700" fill="#b45309">AB 型（等顯）</text><text x="298" y="186" font-size="10.5" fill="#334155">IᴬIᴮ（雙抗原）</text><text x="402" y="166" font-size="12" font-weight="700" fill="#475569">O 型（隱性）</text><text x="402" y="186" font-size="10.5" fill="#334155">ii（無 A/B 抗原）</text><text x="240" y="240" font-size="11" fill="#334155">不完全顯性與等顯性皆仍遵守孟德爾分離律（僅是顯隱性表現形式不同）</text></g></svg>`
                },
                {
                  heading: "性聯遺傳與家族譜系圖判讀法則",
                  content:
                    "位於性染色體（主要為 X 染色體）上的基因表現出與性別相關的遺傳模式。常見 X 連鎖隱性遺傳（如紅綠色盲、A 型血友病）特徵為「男性患者顯著多於女性」、「交叉遺傳（外公→女兒帶因→外孫發病）」、「母患子必患，女患父必患」。譜系判讀口訣：「無中生有」必為隱性（若女兒患病則必為體染色體隱性）；「有中生無」必為顯性（若父親患病而女兒正常則必為體染色體顯性）。",
                  formula: "X 連鎖隱性必殺技：母患（XᵃXᵃ）→ 兒必患（XᵃY）；女患（XᵃXᵃ）→ 父必患（XᵃY）",
                  svgCaption: "家族譜系圖判讀口訣與 X 連鎖隱性遺傳（紅綠色盲）典型傳遞特徵",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="性聯遺傳與譜系圖判讀示意" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="208" height="172" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/><rect x="52" y="72" width="26" height="26" fill="#0f766e" stroke="#0f766e" stroke-width="1.8"/><circle cx="158" cy="85" r="14" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/><line x1="78" y1="85" x2="144" y2="85" stroke="#334155" stroke-width="1.8"/><line x1="111" y1="85" x2="111" y2="118" stroke="#334155" stroke-width="1.8"/><line x1="70" y1="118" x2="152" y2="118" stroke="#334155" stroke-width="1.8"/><line x1="70" y1="118" x2="70" y2="132" stroke="#334155" stroke-width="1.8"/><line x1="152" y1="118" x2="152" y2="132" stroke="#334155" stroke-width="1.8"/><circle cx="70" cy="146" r="14" fill="#ccfbf1" stroke="#0f766e" stroke-width="1.8"/><circle cx="70" cy="146" r="4" fill="#0f766e"/><rect x="139" y="133" width="26" height="26" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/><rect x="242" y="42" width="220" height="172" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="1.6"/><g class="svg-anno"><text x="122" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f766e">X 連鎖隱性交叉遺傳</text><text x="352" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#6d28d9">譜系圖四大秒殺判讀法</text><text x="65" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">XᵃY</text><text x="158" y="64" text-anchor="middle" font-size="10.5" fill="#475569">XᴬXᴬ</text><text x="70" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">帶因女 XᴬXᵃ</text><text x="152" y="178" text-anchor="middle" font-size="10.5" fill="#475569">正常男 XᴬY</text><text x="122" y="200" text-anchor="middle" font-size="10.5" fill="#be123c">父病不會直接傳兒子（男取 Y）</text><text x="256" y="72" font-size="11.5" font-weight="700" fill="#be123c">1. 無中生有 → 必為隱性</text><text x="266" y="92" font-size="10.5" fill="#334155">雙親正常生患病女 → 體隱</text><text x="256" y="122" font-size="11.5" font-weight="700" fill="#1d4ed8">2. 有中生無 → 必為顯性</text><text x="266" y="142" font-size="10.5" fill="#334155">患病父生正常女 → 體顯</text><text x="256" y="172" font-size="11.5" font-weight="700" fill="#0f766e">3. 限男傳男 → Y 連鎖</text><text x="256" y="198" font-size="11.5" font-weight="700" fill="#6d28d9">4. 母系全傳 → 粒線體遺傳</text><text x="240" y="240" text-anchor="middle" font-size="11" fill="#334155">圖例：□ 正常男、■ 患病男、○ 正常女、● 患病女、⊙ 帶因女</text></g></svg>`
                }
              ],
              quickCheck:
                "系譜反證最快：懷疑 X 隱性就找「正常父生患病女」或「患病母生正常兒」直接排除；懷疑 X 顯性就找「患病父生正常女」直接排除！"
            },
            advanced: {
              focus: "[超綱延伸] 基因連鎖互換率（染色體圖距）與多基因遺傳常態分布",
              keyPoints: [
                {
                  heading: "[超綱延伸] 基因連鎖、互換率（RF）與染色體定位",
                  content:
                    "位於「同一條染色體」上的兩對基因稱為連鎖基因，傾向一起進入同一配子，不遵守自由配合律。減數前期 I 同源染色體互換會產生少量重組型配子，重組率（RF）等於試交子代中重組型所佔百分比。兩基因距離越遠，互換率越高（上限為 50%，等同獨立分配）；1% 重組率定義為 1 互換單位（1 cM），可用於繪製基因連鎖圖譜。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>重組率 (RF)</mtext><mo>=</mo><mfrac><mtext>重組型子代數</mtext><mtext>總子代數</mtext></mfrac><mo>×</mo><mn>100</mn><mo>%</mo><mtext>（1% ＝ 1 cM）</mtext></mrow></math>`,
                  isExtended: true,
                  svgCaption: "連鎖基因試交（AB/ab × ab/ab）親代型與重組型比例及基因定位圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="基因連鎖與互換率定位示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="42" width="440" height="94" rx="8" fill="#ffffff" stroke="#cbd5e1"/><line x1="60" y1="88" x2="420" y2="88" stroke="#2563eb" stroke-width="5" stroke-linecap="round"/><circle cx="110" cy="88" r="8" fill="#e11d48"/><circle cx="250" cy="88" r="8" fill="#0d9488"/><circle cx="370" cy="88" r="8" fill="#d97706"/><line x1="110" y1="110" x2="250" y2="110" stroke="#475569" stroke-width="1.5"/><line x1="250" y1="110" x2="370" y2="110" stroke="#475569" stroke-width="1.5"/><rect x="20" y="152" width="440" height="86" rx="8" fill="#eff6ff" stroke="#3b82f6"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">連鎖基因圖距計算：1% 互換率 ＝ 1 cM（圖距單位）</text><text x="110" y="70" font-size="12" font-weight="700" fill="#be123c">基因 A</text><text x="250" y="70" font-size="12" font-weight="700" fill="#0f766e">基因 B</text><text x="370" y="70" font-size="12" font-weight="700" fill="#b45309">基因 C</text><text x="180" y="126" font-size="11" font-weight="700" fill="#334155">14 cM（RF = 14%）</text><text x="310" y="126" font-size="11" font-weight="700" fill="#334155">12 cM（RF = 12%）</text><text x="240" y="176" font-size="12" font-weight="700" fill="#1d4ed8">試交範例（AB/ab × ab/ab，共 1000 隻）：</text><text x="240" y="198" font-size="11.5" fill="#1e293b">親代型 AB 430、ab 430（86%）｜ 重組型 Ab 70、aB 70（14%）</text><text x="240" y="220" font-size="11" fill="#be123c">判定：親代型遠多於重組型 → 連鎖；若近 1:1:1:1（RF ≈ 50%）→ 獨立分配</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 多基因遺傳（數量性狀）與上位作用",
                  content:
                    "多基因遺傳由多對等位基因共同累加決定單一性狀（如人類身高、膚色、智商），表型呈現「連續變異」且在族群中呈鐘形常態分布，易受環境影響。設 n 對獨立累加基因（每顯性基因貢獻等量），全異型合子自交可產生 2n + 1 種表型，極端表型機率各為 (1/4)ⁿ。此外，若一對基因遮蔽另一對基因表現稱為「上位作用」（如毛色 9:3:4 變形比）。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>n</mi><mtext> 對累加基因自交：表型數</mtext><mo>=</mo><mn>2</mn><mi>n</mi><mo>+</mo><mn>1</mn><mtext>，極端表型機率</mtext><mo>=</mo><msup><mrow><mo>(</mo><mfrac><mn>1</mn><mn>4</mn></mfrac><mo>)</mo></mrow><mi>n</mi></msup></mrow></math>`,
                  isExtended: true,
                  svgCaption: "三對累加基因（AaBbCc × AaBbCc）子代表型呈 1:6:15:20:15:6:1 鐘形分布",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="多基因遺傳鐘形常態分布圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="48" y1="196" x2="432" y2="196" stroke="#334155" stroke-width="2"/><rect x="66" y="188" width="38" height="8" fill="#fde68a" stroke="#d97706"/><rect x="116" y="160" width="38" height="36" fill="#fcd34d" stroke="#d97706"/><rect x="166" y="106" width="38" height="90" fill="#fbbf24" stroke="#d97706"/><rect x="216" y="76" width="38" height="120" fill="#f59e0b" stroke="#b45309"/><rect x="266" y="106" width="38" height="90" fill="#d97706" stroke="#92400e"/><rect x="316" y="160" width="38" height="36" fill="#b45309" stroke="#78350f"/><rect x="366" y="188" width="38" height="8" fill="#78350f" stroke="#451a03"/><path d="M85,186 C140,180 185,72 235,72 C285,72 330,180 385,186" fill="none" stroke="#be123c" stroke-width="2.2" stroke-dasharray="5 3"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">多基因遺傳（n = 3 對累加基因，AaBbCc 自交）</text><text x="85" y="182" font-size="10" font-weight="700" fill="#334155">1/64</text><text x="135" y="154" font-size="10" font-weight="700" fill="#334155">6/64</text><text x="185" y="100" font-size="10" font-weight="700" fill="#334155">15/64</text><text x="235" y="66" font-size="10.5" font-weight="700" fill="#be123c">20/64</text><text x="285" y="100" font-size="10" font-weight="700" fill="#334155">15/64</text><text x="335" y="154" font-size="10" font-weight="700" fill="#334155">6/64</text><text x="385" y="182" font-size="10" font-weight="700" fill="#334155">1/64</text><text x="85" y="214" font-size="10.5" fill="#475569">0 顯</text><text x="135" y="214" font-size="10.5" fill="#475569">1 顯</text><text x="185" y="214" font-size="10.5" fill="#475569">2 顯</text><text x="235" y="214" font-size="10.5" font-weight="700" fill="#be123c">3 顯</text><text x="285" y="214" font-size="10.5" fill="#475569">4 顯</text><text x="335" y="214" font-size="10.5" fill="#475569">5 顯</text><text x="385" y="214" font-size="10.5" fill="#475569">6 顯</text><text x="240" y="242" font-size="11" fill="#334155">顯性對偶基因數呈二項分布 C(6, k)/64，隨基因對數增加趨近連續常態曲線</text></g></svg>`
                }
              ],
              quickCheck:
                "高分公式：看到兩親本雜交生出極端淺色（或極端矮）佔 1/64，直接反推 (1/4)³ = 1/64 → 由 3 對基因控制！"
            }
          },
          confusions: [
            {
              title: "不完全顯性 vs. 等顯性 vs. 複對偶基因",
              compareTable: {
                headers: ["遺傳模式", "核心定義", "經典實例"],
                rows: [
                  ["不完全顯性", "異型合子呈現雙親中間混合表型", "紫茉莉紅花 × 白花 → 粉紅花"],
                  ["等顯性（共顯性）", "兩等位基因在異型合子中同時完整各自表現", "人類 AB 型血（同時具 A、B 抗原）、MN 血型"],
                  ["複對偶基因", "族群中同一基因座存在 3 種以上等位基因", "人類 ABO 血型（Iᴬ、Iᴮ、i 三種）"]
                ]
              },
              trapAlert: "易錯陷阱：複對偶基因指「整個族群」有多種等位基因，但每個二倍體個體的同源染色體上最多仍只有「2 個」等位基因！"
            },
            {
              title: "體染色體遺傳 vs. X 連鎖隱性遺傳",
              compareTable: {
                headers: ["比較項目", "體染色體隱性（白化症）", "X 連鎖隱性（紅綠色盲）"],
                rows: [
                  ["男女發病比例", "男女機會均等（約 1 : 1）", "男性顯著高於女性（q vs. q²）"],
                  ["雙親正常生患病女兒", "可能（雙親皆為 Aa）", "不可能（女患父必患）"],
                  ["患病母親生正常兒子", "可能（母 aa、父 Aa）", "不可能（母患子必患）"],
                  ["父傳子現象", "可能", "絕對不可能（父僅給兒子 Y）"]
                ]
              },
              trapAlert: "易錯陷阱：計算「生出患病男孩」與「已知為男孩，其患病機率」不同！前者需乘 1/2 性別機率，後者為條件機率不需再乘 1/2。"
            }
          ],
          questions: [
            {
              id: "bio-b1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "豌豆高莖（T）對矮莖（t）為完全顯性。將兩株異型合子高莖豌豆（Tt × Tt）雜交，在子代所有「高莖」植株中，屬於異型合子（Tt）的機率為何？",
              options: [
                { label: "A", text: "1/4" },
                { label: "B", text: "1/2" },
                { label: "C", text: "2/3" },
                { label: "D", text: "3/4" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "Tt × Tt 子代基因型比例為 1 TT : 2 Tt : 1 tt。",
                  "題目限定「在所有高莖植株（TT 與 Tt，共佔 3 份）中」，Tt 佔 2 份，故條件機率為 2/3。"
                ],
                conceptBasis: "單性狀雜交顯性表型中，純品系占 1/3、異型合子占 2/3。",
                optionAnalysis: {
                  A: "錯誤。1/4 為全部子代中 TT 或 tt 的比例。",
                  B: "錯誤。1/2 為全部子代中 Tt 的比例，未扣除矮莖 tt。",
                  C: "正確。條件限定於高莖（TT + 2 Tt）共 3 份，其中 Tt 佔 2/3。",
                  D: "錯誤。3/4 為全部子代呈現高莖的總機率。"
                }
              }
            },
            {
              id: "bio-b1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "若欲鑑定一株表現為顯性圓形種子的豌豆其基因型是 RR 還是 Rr，最標準的實驗方法是將其與哪一種基因型的個體雜交（試交）？",
              options: [
                { label: "A", text: "rr" },
                { label: "B", text: "Rr" },
                { label: "C", text: "RR" },
                { label: "D", text: "任何顯性個體" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "試交（Test cross）係將待測顯性個體與隱性純品系（rr）雜交。",
                  "因 rr 僅能產生隱性配子 r，子代表型會直接反映待測個體的配子種類：全顯性為 RR，顯隱 1:1 則為 Rr。"
                ],
                conceptBasis: "試交定義：待測個體 × 隱性同型合子（rr）。",
                optionAnalysis: {
                  A: "正確。與 rr 雜交可直接由子代是否出現皺縮種子（rr）判定待測者基因型。",
                  B: "錯誤。與 Rr 雜交雖也可能生出 rr，但無法與試交標準定義混淆且 1:1 區辨力不如與 rr 雜交。",
                  C: "錯誤。與 RR 雜交不論待測者為何，子代全為顯性，完全無法區分。",
                  D: "錯誤。顯性個體可能帶 RR 遮蔽隱性等位基因。"
                }
              }
            },
            {
              id: "bio-b1-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "兩對位於不同染色體上的獨立基因進行雜交：AaBb × Aabb，請問子代基因型為 Aabb 的機率為何？",
              options: [
                { label: "A", text: "1/8" },
                { label: "B", text: "1/4" },
                { label: "C", text: "3/8" },
                { label: "D", text: "1/2" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "拆解第一對：Aa × Aa → 子代為 Aa 的機率 = 2/4 = 1/2。",
                  "拆解第二對：Bb × bb → 子代為 bb 的機率 = 1/2。",
                  "依自由配合律乘法法則：P(Aabb) = (1/2) × (1/2) = 1/4。"
                ],
                conceptBasis: "多對獨立基因計算：逐對計算基因型機率再相乘。",
                optionAnalysis: {
                  A: "錯誤。1/8 是 AAbb 或 aabb 的機率（1/4 × 1/2）。",
                  B: "正確。1/2 (Aa) × 1/2 (bb) = 1/4。",
                  C: "錯誤。3/8 是「表型」A_bb 的機率（3/4 × 1/2），題目問的是特定基因型 Aabb。",
                  D: "錯誤。1/2 僅計算了單對基因機率。"
                }
              }
            },
            {
              id: "bio-b1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "一對夫妻中，丈夫為 A 型血、妻子為 B 型血，兩人已育有一名 O 型血的女兒。若兩人計畫再生第二胎，請問第二胎為「AB 型血男孩」的機率為何？",
              options: [
                { label: "A", text: "1/2" },
                { label: "B", text: "1/4" },
                { label: "C", text: "1/16" },
                { label: "D", text: "1/8" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "由生出 O 型女兒（ii）反推，雙親必各帶一個 i，故丈夫為 Iᴬi、妻子為 Iᴮi。",
                  "Iᴬi × Iᴮi 子代為 AB 型（IᴬIᴮ）的機率為 1/4。",
                  "第二胎同時為男孩（1/2）且 AB 型（1/4）之機率 = 1/4 × 1/2 = 1/8。"
                ],
                conceptBasis: "ABO 血型基因型反推與性別獨立事件乘法法則。",
                optionAnalysis: {
                  A: "錯誤。1/2 僅為生男孩的機率。",
                  B: "錯誤。1/4 僅為生出 AB 型胎兒的機率，未乘以男孩機率 1/2。",
                  C: "錯誤。誤將兩胎機率相乘或重複乘 1/2。",
                  D: "正確。P(AB型) × P(男孩) = 1/4 × 1/2 = 1/8。"
                }
              }
            },
            {
              id: "bio-b1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "紅綠色盲為 X 連鎖隱性遺傳。一名色覺正常的女性，其父親為紅綠色盲患者；該女性與一名色覺正常的男性結婚，他們所生的「兒子」罹患紅綠色盲的機率為何？",
              options: [
                { label: "A", text: "1/2" },
                { label: "B", text: "1/4" },
                { label: "C", text: "0" },
                { label: "D", text: "1" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "女性色覺正常但父親為色盲（XᵃY），父親必傳 Xᵃ 給女兒，故該女性基因型必為帶因者 XᴬXᵃ。",
                  "丈夫色覺正常為 XᴬY。生出的兒子必取得父親的 Y，並各有 1/2 機率取得母親的 Xᴬ 或 Xᵃ。",
                  "題目已限定「所生的兒子」，故兒子患色盲（XᵃY）的機率為 1/2。"
                ],
                conceptBasis: "X 連鎖隱性遺傳中，帶因母親傳給兒子的 X 染色體有 1/2 機率為致病基因。",
                optionAnalysis: {
                  A: "正確。已限定為兒子，故直接看母親給予 Xᵃ 的機率 1/2。",
                  B: "錯誤。1/4 是「生出患色盲的兒子（尚未限定性別）」的總機率。",
                  C: "錯誤。母親為帶因者，兒子有發病風險。",
                  D: "錯誤。母親並非色盲患者（XᵃXᵃ），兒子並非 100% 患病。"
                }
              }
            },
            {
              id: "bio-b1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "譜系分析",
              stem: "某家族遺傳疾病譜系中，一對皆罹患該疾病的夫妻生下了一名「完全正常」的女兒與一名患病的兒子。根據此譜系資訊，該疾病最確定屬於哪一種遺傳模式？",
              options: [
                { label: "A", text: "體染色體隱性遺傳" },
                { label: "B", text: "體染色體顯性遺傳" },
                { label: "C", text: "X 連鎖顯性遺傳" },
                { label: "D", text: "X 連鎖隱性遺傳" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "患病雙親生出正常小孩（有中生無），必為「顯性遺傳」，且雙親皆攜帶隱性正常基因。",
                  "若為 X 連鎖顯性，患病父親（XᴬY）必將 Xᴬ 傳給所有女兒，女兒必 100% 患病，與「生下正常女兒」矛盾，故必為體染色體顯性遺傳。"
                ],
                conceptBasis: "「有中生無」判顯性；「患父生正常女」排除 X 顯性，鎖定體顯性。",
                optionAnalysis: {
                  A: "錯誤。隱性遺傳中兩名患病雙親（aa × aa）無法生出正常子女。",
                  B: "正確。Aa × Aa 可生出正常女兒（aa）與患病兒子（A_）。",
                  C: "錯誤。X 連鎖顯性中，患病父親的女兒必然患病。",
                  D: "錯誤。X 連鎖隱性中，兩名患病雙親（XᵃY × XᵃXᵃ）子女必全患病。"
                }
              }
            },
            {
              id: "bio-b1-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 連鎖互換",
              stem: "[超綱延伸] 果蠅灰身（B）對黑身（b）顯性，長翅（V）對殘翅（v）顯性，兩基因位於同一條染色體上。將異型合子雌蠅（BV/bv）與黑身殘翅雄蠅（bv/bv）試交，獲得子代：灰長 410 隻、黑殘 410 隻、灰殘 90 隻、黑長 90 隻。B 與 V 兩基因在染色體上的圖距為多少 cM？",
              options: [
                { label: "A", text: "9 cM" },
                { label: "B", text: "41 cM" },
                { label: "C", text: "18 cM" },
                { label: "D", text: "82 cM" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "總子代數 = 410 + 410 + 90 + 90 = 1000 隻。",
                  "重組型為數目較少的灰殘（Bv）與黑長（bV），合計 90 + 90 = 180 隻。",
                  "重組率 RF = (180 / 1000) × 100% = 18%，對應基因圖距 18 cM。"
                ],
                conceptBasis: "連鎖基因試交重組率 = (重組型總數 ÷ 總子代數) × 100%，1% = 1 cM。",
                optionAnalysis: {
                  A: "錯誤。9% 僅計算了單一種重組型（90/1000），漏計另一種重組型。",
                  B: "錯誤。41% 是單一種親代型的比例。",
                  C: "正確。(90 + 90) / 1000 = 18%，即 18 cM。",
                  D: "錯誤。82% 是親代型總比例，並非重組率。"
                }
              }
            },
            {
              id: "bio-b1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 多基因遺傳",
              stem: "[超綱延伸] 某植物的果實重量受 3 對獨立累加基因（A/a、B/b、C/c）控制，每個顯性基因增加相同重量。若將兩株基因型皆為 AaBbCc 的植株雜交，子代中具有「恰好 2 個顯性基因」的個體所佔比例為何？",
              options: [
                { label: "A", text: "1/64" },
                { label: "B", text: "6/64" },
                { label: "C", text: "20/64" },
                { label: "D", text: "15/64" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "AaBbCc × AaBbCc 共有 6 個等位基因位置，每個位置獨立獲得顯性或隱性基因的機率各為 1/2。",
                  "總組合數為 2⁶ = 64，恰好獲得 2 個顯性基因的組合數為 C(6, 2) = (6 × 5) / 2 = 15。",
                  "故所佔比例為 15/64。"
                ],
                conceptBasis: "n 對等位累加基因全異型合子自交，具 k 個顯性基因之比例為 C(2n, k) / 4ⁿ。",
                optionAnalysis: {
                  A: "錯誤。1/64 為 0 個或 6 個顯性基因（極端值）的比例。",
                  B: "錯誤。6/64 為 C(6, 1) = 6，對應 1 個或 5 個顯性基因。",
                  C: "錯誤。20/64 為 C(6, 3) = 20，對應 3 個顯性基因（中間值）。",
                  D: "正確。C(6, 2) / 64 = 15/64。"
                }
              }
            }
          ]
        },
        {
          id: "b1-2-u2",
          gradeId: "b1",
          gradeLabel: "高一",
          semesterId: "b1-2",
          semesterLabel: "一下",
          bookLabel: "必修生物",
          track: "必修",
          code: "Ch5",
          title: "核酸構造、中心法則與基因技術入門",
          subtitle: "DNA 雙股螺旋半保留複製、轉錄與轉譯、密碼子、重組 DNA 與 PCR 入門",
          examTags: ["學測必考", "查加夫法則", "中心法則", "密碼子判讀", "重組DNA與PCR"],
          summary:
            "解析 DNA 雙股螺旋與 RNA 的化學構造差異，理解半保留複製、轉錄與轉譯如何由基因序列決定蛋白質胺基酸序列，並認識限制酶、重組 DNA 與 PCR 等現代生物技術原理。",
          lessons: {
            basic: {
              focus: "熟練 DNA 與 RNA 構造差異、鹼基互補配對（查加夫法則）與中心法則流程",
              keyPoints: [
                {
                  heading: "DNA 雙股螺旋構造與查加夫法則",
                  content:
                    "DNA 由去氧核糖核苷酸聚合而成，單體包含磷酸基、去氧核糖與含氮鹼基（A、T、G、C）。兩股呈「反向平行（5'→3' 與 3'→5'）」纏繞成雙股螺旋，外側為磷酸-五碳糖骨架（共價鍵），內側以氫鍵進行專一互補配對：A 與 T 形成 2 條氫鍵、G 與 C 形成 3 條氫鍵。因此雙股 DNA 中恆有 A = T、G = C，且 (A+G)/(T+C) = 1（嘌呤總數等於嘧啶總數）。",
                  formula: "雙股 DNA：A ＝ T（2 氫鍵）、G ＝ C（3 氫鍵）；G+C 比例越高，熱穩定度越高",
                  svgCaption: "DNA 反向平行雙股螺旋：磷酸-五碳糖骨架與 A=T、G≡C 互補氫鍵",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNA雙股螺旋與鹼基配對圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="44" y="64" width="392" height="20" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="44" y="156" width="392" height="20" rx="10" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/><rect x="86" y="84" width="46" height="28" rx="4" fill="#3b82f6"/><rect x="86" y="128" width="46" height="28" rx="4" fill="#f59e0b"/><line x1="102" y1="112" x2="102" y2="128" stroke="#475569" stroke-width="2" stroke-dasharray="3 2"/><line x1="116" y1="112" x2="116" y2="128" stroke="#475569" stroke-width="2" stroke-dasharray="3 2"/><rect x="176" y="84" width="46" height="28" rx="4" fill="#10b981"/><rect x="176" y="128" width="46" height="28" rx="4" fill="#8b5cf6"/><line x1="189" y1="112" x2="189" y2="128" stroke="#475569" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="199" y1="112" x2="199" y2="128" stroke="#475569" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="209" y1="112" x2="209" y2="128" stroke="#475569" stroke-width="1.8" stroke-dasharray="3 2"/><rect x="266" y="84" width="46" height="28" rx="4" fill="#f59e0b"/><rect x="266" y="128" width="46" height="28" rx="4" fill="#3b82f6"/><line x1="282" y1="112" x2="282" y2="128" stroke="#475569" stroke-width="2" stroke-dasharray="3 2"/><line x1="296" y1="112" x2="296" y2="128" stroke="#475569" stroke-width="2" stroke-dasharray="3 2"/><rect x="356" y="84" width="46" height="28" rx="4" fill="#8b5cf6"/><rect x="356" y="128" width="46" height="28" rx="4" fill="#10b981"/><line x1="369" y1="112" x2="369" y2="128" stroke="#475569" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="379" y1="112" x2="379" y2="128" stroke="#475569" stroke-width="1.8" stroke-dasharray="3 2"/><line x1="389" y1="112" x2="389" y2="128" stroke="#475569" stroke-width="1.8" stroke-dasharray="3 2"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">DNA 反向平行雙股與查加夫法則（A=T, G≡C）</text><text x="26" y="78" font-size="12" font-weight="700" fill="#1d4ed8">5'</text><text x="454" y="78" font-size="12" font-weight="700" fill="#1d4ed8">3'</text><text x="26" y="170" font-size="12" font-weight="700" fill="#be123c">3'</text><text x="454" y="170" font-size="12" font-weight="700" fill="#be123c">5'</text><text x="109" y="102" font-size="12" font-weight="700" fill="#ffffff">A</text><text x="109" y="146" font-size="12" font-weight="700" fill="#ffffff">T</text><text x="199" y="102" font-size="12" font-weight="700" fill="#ffffff">G</text><text x="199" y="146" font-size="12" font-weight="700" fill="#ffffff">C</text><text x="289" y="102" font-size="12" font-weight="700" fill="#ffffff">T</text><text x="289" y="146" font-size="12" font-weight="700" fill="#ffffff">A</text><text x="379" y="102" font-size="12" font-weight="700" fill="#ffffff">C</text><text x="379" y="146" font-size="12" font-weight="700" fill="#ffffff">G</text><text x="240" y="54" font-size="11" fill="#1d4ed8">磷酸–去氧核糖骨架（共價磷酸二酯鍵）</text><text x="240" y="206" font-size="11.5" font-weight="700" fill="#0f172a">雙股 DNA：A% = T%、G% = C%、(A+G) = (T+C) = 50%</text><text x="240" y="232" font-size="11" fill="#475569">RNA 差異：單股、五碳糖為核糖、以尿嘧啶（U）取代胸腺嘧啶（T）</text></g></svg>`
                },
                {
                  heading: "分子生物學中心法則（Central Dogma）",
                  content:
                    "遺傳訊息在細胞內的標準流向為：DNA 經「複製（Replication）」傳遞給子代細胞；再以 DNA 一股為模板經「轉錄（Transcription）」合成 mRNA；mRNA 移至細胞質核糖體後，經「轉譯（Translation）」將核苷酸序列轉化為多肽鏈（蛋白質）表現性狀。部分反轉錄病毒（如 HIV）可利用反轉錄酶由 RNA 合成 DNA。",
                  formula: "DNA 複製 → DNA ──(轉錄)→ mRNA ──(轉譯)→ 多肽鏈（蛋白質）",
                  svgCaption: "真核細胞中心法則：細胞核內進行複製與轉錄，細胞質核糖體進行轉譯",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="分子生物學中心法則流程圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-2-u2-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="44" width="234" height="156" rx="12" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="6 3"/><rect x="266" y="44" width="196" height="156" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/><rect x="44" y="102" width="76" height="52" rx="8" fill="#1d4ed8"/><rect x="164" y="102" width="72" height="52" rx="8" fill="#0d9488"/><rect x="316" y="102" width="112" height="52" rx="8" fill="#d97706"/><path d="M58,100 C46,66 118,66 106,100" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#bio-b1-2-u2-arr1)"/><line x1="120" y1="128" x2="160" y2="128" stroke="#334155" stroke-width="2.2" marker-end="url(#bio-b1-2-u2-arr1)"/><line x1="236" y1="128" x2="312" y2="128" stroke="#334155" stroke-width="2.2" marker-end="url(#bio-b1-2-u2-arr1)"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">真核細胞中心法則與反應場所區隔</text><text x="135" y="62" font-size="11.5" font-weight="700" fill="#1d4ed8">細胞核內（核膜包覆）</text><text x="364" y="62" font-size="11.5" font-weight="700" fill="#15803d">細胞質（核糖體）</text><text x="82" y="132" font-size="13" font-weight="700" fill="#ffffff">DNA</text><text x="200" y="132" font-size="13" font-weight="700" fill="#ffffff">mRNA</text><text x="372" y="132" font-size="13" font-weight="700" fill="#ffffff">蛋白質</text><text x="82" y="88" font-size="10.5" font-weight="700" fill="#1d4ed8">複製</text><text x="140" y="118" font-size="10.5" font-weight="700" fill="#0f766e">轉錄</text><text x="276" y="118" font-size="10.5" font-weight="700" fill="#b45309">轉譯</text><text x="82" y="176" font-size="10.5" fill="#334155">DNA 聚合酶</text><text x="200" y="176" font-size="10.5" fill="#334155">RNA 聚合酶</text><text x="372" y="176" font-size="10.5" fill="#334155">tRNA ＋ 核糖體</text><text x="240" y="232" font-size="11" fill="#334155">原核細胞無核膜，轉錄與轉譯可在細胞質「同時同步」進行</text></g></svg>`
                }
              ],
              quickCheck:
                "方向黃金定律：無論是 DNA 複製還是 RNA 轉錄，聚合酶合成新股的方向永遠是「5' → 3'」（對應讀取模板股的 3' → 5' 方向）！"
            },
            standard: {
              focus: "理解 DNA 半保留複製實驗證據，以及遺傳密碼子與轉譯配對運算",
              keyPoints: [
                {
                  heading: "DNA 半保留複製與梅塞爾森–史塔爾實驗",
                  content:
                    "DNA 複製時，解旋酶解開雙股氫鍵，DNA 聚合酶分別以兩舊股為模板沿 5'→3' 方向合成新股（領先股連續合成、延遲股不連續合成岡崎片段再由連接酶接合）。每個子代 DNA 皆含「一條舊股與一條新股」，稱為半保留複製。梅塞爾森與史塔爾以 ¹⁵N 標記大腸桿菌 DNA 再移至 ¹⁴N 培養基，經氯化銫密度梯度離心：第 1 代全為中密度帶（¹⁵N/¹⁴N），第 2 代呈 1/2 中帶與 1/2 輕帶（¹⁴N/¹⁴N），直接證實半保留複製。",
                  formula: "經 n 代複製後，含原始標記舊股的 DNA 分子數恆為 2 條，比例 ＝ 2 / 2ⁿ ＝ 1 / 2ⁿ⁻¹",
                  svgCaption: "DNA 半保留複製與 ¹⁵N → ¹⁴N 密度梯度離心世代條帶變化",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNA半保留複製世代標記比例圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="24" y="52" width="120" height="148" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><rect x="180" y="52" width="120" height="148" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.6"/><rect x="336" y="52" width="120" height="148" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><line x1="64" y1="86" x2="104" y2="86" stroke="#e11d48" stroke-width="4"/><line x1="64" y1="96" x2="104" y2="96" stroke="#e11d48" stroke-width="4"/><line x1="210" y1="82" x2="270" y2="82" stroke="#e11d48" stroke-width="4"/><line x1="210" y1="90" x2="270" y2="90" stroke="#2563eb" stroke-width="4"/><line x1="210" y1="112" x2="270" y2="112" stroke="#e11d48" stroke-width="4"/><line x1="210" y1="120" x2="270" y2="120" stroke="#2563eb" stroke-width="4"/><line x1="366" y1="74" x2="426" y2="74" stroke="#e11d48" stroke-width="3.5"/><line x1="366" y1="81" x2="426" y2="81" stroke="#2563eb" stroke-width="3.5"/><line x1="366" y1="96" x2="426" y2="96" stroke="#2563eb" stroke-width="3.5"/><line x1="366" y1="103" x2="426" y2="103" stroke="#2563eb" stroke-width="3.5"/><line x1="366" y1="118" x2="426" y2="118" stroke="#2563eb" stroke-width="3.5"/><line x1="366" y1="125" x2="426" y2="125" stroke="#2563eb" stroke-width="3.5"/><line x1="366" y1="140" x2="426" y2="140" stroke="#e11d48" stroke-width="3.5"/><line x1="366" y1="147" x2="426" y2="147" stroke="#2563eb" stroke-width="3.5"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">DNA 半保留複製：¹⁵N（紅）轉入 ¹⁴N（藍）培養基</text><text x="84" y="72" font-size="11.5" font-weight="700" fill="#be123c">親代（第 0 代）</text><text x="84" y="144" font-size="11" font-weight="700" fill="#be123c">100% 重帶</text><text x="84" y="164" font-size="10.5" fill="#475569">（¹⁵N / ¹⁵N）</text><text x="240" y="72" font-size="11.5" font-weight="700" fill="#b45309">第 1 代（2 條）</text><text x="240" y="152" font-size="11" font-weight="700" fill="#b45309">100% 中帶</text><text x="240" y="172" font-size="10.5" fill="#475569">（¹⁵N / ¹⁴N）</text><text x="396" y="66" font-size="11.5" font-weight="700" fill="#1d4ed8">第 2 代（4 條）</text><text x="396" y="170" font-size="11" font-weight="700" fill="#1d4ed8">50% 中 ＋ 50% 輕</text><text x="396" y="188" font-size="10.5" fill="#475569">（2 條中、2 條輕）</text><text x="240" y="232" font-size="11" fill="#334155">第 3 代（8 條）：2 條中帶（25%）、6 條輕帶（75%）；無論幾代皆無重帶再現</text></g></svg>`
                },
                {
                  heading: "遺傳密碼子與轉譯（mRNA → 多肽鏈）",
                  content:
                    "mRNA 上每 3 個連續核糖核苷酸組成一個「密碼子（Codon）」，共 4³ = 64 種：包含 1 個起始密碼子 AUG（兼編碼甲硫胺酸 Met）、60 個一般胺基酸密碼子，以及 3 個終止密碼子（UAA、UAG、UGA，不編碼胺基酸）。轉譯時，tRNA 利用 3 個鹼基的「反密碼子」與 mRNA 密碼子互補配對，在核糖體催化下將胺基酸以肽鍵串聯。多種密碼子可對應同一胺基酸，稱遺傳密碼的「簡併性」。",
                  formula: "DNA 雙股鹼基數 : mRNA 鹼基數 : 胺基酸數 ≈ 6 : 3 : 1（未計終止密碼子與內含子）",
                  svgCaption: "核糖體轉譯過程：mRNA 密碼子與 tRNA 反密碼子互補配對串聯胺基酸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="核糖體轉譯與密碼子配對圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><ellipse cx="240" cy="116" rx="116" ry="62" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/><ellipse cx="240" cy="166" rx="92" ry="26" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="34" y="152" width="412" height="24" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/><rect x="164" y="88" width="48" height="48" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/><rect x="268" y="88" width="48" height="48" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.8"/><circle cx="188" cy="64" r="14" fill="#10b981"/><circle cx="152" cy="52" r="12" fill="#059669"/><line x1="163" y1="56" x2="175" y2="60" stroke="#334155" stroke-width="2"/><circle cx="292" cy="64" r="14" fill="#f43f5e"/><g class="svg-anno" text-anchor="middle"><text x="240" y="24" font-size="13" font-weight="700" fill="#0f172a">轉譯（Translation）：mRNA 密碼子 ⇄ tRNA 反密碼子</text><text x="50" y="168" font-size="11" font-weight="700" fill="#b45309">5'</text><text x="430" y="168" font-size="11" font-weight="700" fill="#b45309">3'</text><text x="116" y="168" font-size="11" font-weight="700" fill="#475569">AUG</text><text x="188" y="168" font-size="11.5" font-weight="700" fill="#0f766e">GCC</text><text x="292" y="168" font-size="11.5" font-weight="700" fill="#be123c">UUU</text><text x="366" y="168" font-size="11" font-weight="700" fill="#475569">UAA</text><text x="188" y="116" font-size="11" font-weight="700" fill="#0f766e">CGG</text><text x="292" y="116" font-size="11" font-weight="700" fill="#be123c">AAA</text><text x="188" y="68" font-size="10.5" font-weight="700" fill="#ffffff">Ala</text><text x="152" y="56" font-size="9.5" font-weight="700" fill="#ffffff">Met</text><text x="292" y="68" font-size="10.5" font-weight="700" fill="#ffffff">Phe</text><text x="240" y="214" font-size="11.5" font-weight="700" fill="#1d4ed8">起始密碼子：AUG（Met）｜ 終止密碼子：UAA、UAG、UGA</text><text x="240" y="238" font-size="11" fill="#475569">所有生物幾乎共用同一套遺傳密碼（通用性），成為跨物種基因轉殖之基礎</text></g></svg>`
                }
              ],
              quickCheck:
                "考題秒殺：若問「合成含 100 個胺基酸的多肽鏈，mRNA 編碼區（含終止密碼子）至少需幾個核苷酸？」答案為 (100 + 1) × 3 = 303 個；若不計終止密碼子則為 300 個，務必審題！"
            },
            advanced: {
              focus: "[超綱延伸] 真核 mRNA 選擇性剪接與重組 DNA／PCR 分子生物技術",
              keyPoints: [
                {
                  heading: "[超綱延伸] 真核基因修飾與選擇性剪接（Alternative Splicing）",
                  content:
                    "真核生物的基因多由「外顯子（Exon，編碼區）」與「內含子（Intron，非編碼區）」交替組成。初級轉錄本（pre-mRNA）須在細胞核內加上 5' 端帽、3' 多聚 A 尾，並由剪接體切除內含子、接合外顯子成為成熟 mRNA 才運出核孔。透過「選擇性剪接」，單一基因可依不同外顯子組合產生多種構造與功能各異的蛋白質，大幅擴增人類蛋白質體多樣性。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>pre-mRNA（外顯子＋內含子）</mtext><mover><mo>→</mo><mtext>剪接體切除內含子</mtext></mover><mtext>多種成熟 mRNA → 多種蛋白質</mtext></mrow></math>`,
                  isExtended: true,
                  svgCaption: "真核 pre-mRNA 選擇性剪接：單一基因組合不同外顯子產生多種蛋白質",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="真核mRNA選擇性剪接示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-2-u2-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="44" y="54" width="66" height="30" rx="4" fill="#2563eb"/><rect x="110" y="62" width="44" height="14" fill="#cbd5e1"/><rect x="154" y="54" width="66" height="30" rx="4" fill="#0d9488"/><rect x="220" y="62" width="44" height="14" fill="#cbd5e1"/><rect x="264" y="54" width="66" height="30" rx="4" fill="#d97706"/><rect x="330" y="62" width="44" height="14" fill="#cbd5e1"/><rect x="374" y="54" width="66" height="30" rx="4" fill="#7c3aed"/><line x1="180" y1="90" x2="132" y2="136" stroke="#475569" stroke-width="2" marker-end="url(#bio-b1-2-u2-arr2)"/><line x1="300" y1="90" x2="348" y2="136" stroke="#475569" stroke-width="2" marker-end="url(#bio-b1-2-u2-arr2)"/><rect x="34" y="146" width="60" height="28" rx="4" fill="#2563eb"/><rect x="94" y="146" width="60" height="28" rx="4" fill="#0d9488"/><rect x="154" y="146" width="60" height="28" rx="4" fill="#7c3aed"/><rect x="266" y="146" width="60" height="28" rx="4" fill="#2563eb"/><rect x="326" y="146" width="60" height="28" rx="4" fill="#d97706"/><rect x="386" y="146" width="60" height="28" rx="4" fill="#7c3aed"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">真核選擇性剪接（切除內含子、重組外顯子）</text><text x="77" y="73" font-size="11" font-weight="700" fill="#ffffff">外顯子1</text><text x="187" y="73" font-size="11" font-weight="700" fill="#ffffff">外顯子2</text><text x="297" y="73" font-size="11" font-weight="700" fill="#ffffff">外顯子3</text><text x="407" y="73" font-size="11" font-weight="700" fill="#ffffff">外顯子4</text><text x="240" y="106" font-size="10.5" fill="#64748b">灰段為內含子（Intron，剪接時切除）</text><text x="64" y="164" font-size="10.5" font-weight="700" fill="#ffffff">1</text><text x="124" y="164" font-size="10.5" font-weight="700" fill="#ffffff">2</text><text x="184" y="164" font-size="10.5" font-weight="700" fill="#ffffff">4</text><text x="296" y="164" font-size="10.5" font-weight="700" fill="#ffffff">1</text><text x="356" y="164" font-size="10.5" font-weight="700" fill="#ffffff">3</text><text x="416" y="164" font-size="10.5" font-weight="700" fill="#ffffff">4</text><text x="124" y="198" font-size="11.5" font-weight="700" fill="#0f766e">成熟 mRNA 甲 → 蛋白質甲</text><text x="356" y="198" font-size="11.5" font-weight="700" fill="#b45309">成熟 mRNA 乙 → 蛋白質乙</text><text x="240" y="236" font-size="11" fill="#334155">原核細胞基因一般無內含子，轉殖真核基因入細菌常需先轉為 cDNA</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 重組 DNA 與 PCR 聚合酶連鎖反應",
                  content:
                    "重組 DNA 技術以「同一種限制酶」切割目標基因與細菌質體（載體）產生互補黏性端，再以「DNA 連接酶」接合送入大腸桿菌表現（如人類胰島素量產）。PCR 則於體外透過「高溫變性（約 95°C，雙股分開）→ 低溫黏合（約 55°C，引子結合）→ 延長（約 72°C，耐熱 Taq DNA 聚合酶合成新股）」三步驟循環，經 n 循環可將目標 DNA 片段指數倍增至 2ⁿ 倍。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>PCR 擴增量</mtext><mo>=</mo><msub><mi>N</mi><mn>0</mn></msub><mo>×</mo><msup><mn>2</mn><mi>n</mi></msup><mtext>（</mtext><mi>n</mi><mtext> 為循環次數）</mtext></mrow></math>`,
                  isExtended: true,
                  svgCaption: "PCR 三段溫度循環（95°C 變性 → 55°C 黏合 → 72°C 延長）指數擴增示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PCR聚合酶連鎖反應溫度循環圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-2-u2-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#334155"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="20" y="48" width="132" height="122" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/><rect x="174" y="48" width="132" height="122" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/><rect x="328" y="48" width="132" height="122" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><line x1="152" y1="109" x2="170" y2="109" stroke="#334155" stroke-width="2" marker-end="url(#bio-b1-2-u2-arr3)"/><line x1="306" y1="109" x2="324" y2="109" stroke="#334155" stroke-width="2" marker-end="url(#bio-b1-2-u2-arr3)"/><line x1="44" y1="112" x2="128" y2="112" stroke="#dc2626" stroke-width="3"/><line x1="44" y1="138" x2="128" y2="138" stroke="#dc2626" stroke-width="3"/><line x1="198" y1="112" x2="282" y2="112" stroke="#334155" stroke-width="2.5"/><line x1="198" y1="120" x2="226" y2="120" stroke="#2563eb" stroke-width="3.5"/><line x1="198" y1="138" x2="282" y2="138" stroke="#334155" stroke-width="2.5"/><line x1="254" y1="130" x2="282" y2="130" stroke="#2563eb" stroke-width="3.5"/><line x1="352" y1="112" x2="436" y2="112" stroke="#334155" stroke-width="2.5"/><line x1="352" y1="120" x2="436" y2="120" stroke="#16a34a" stroke-width="3.5"/><line x1="352" y1="138" x2="436" y2="138" stroke="#334155" stroke-width="2.5"/><line x1="352" y1="130" x2="436" y2="130" stroke="#16a34a" stroke-width="3.5"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">PCR 聚合酶連鎖反應三步驟循環（Taq 耐熱酵素）</text><text x="86" y="72" font-size="12" font-weight="700" fill="#b91c1c">1. 變性（95°C）</text><text x="86" y="92" font-size="10.5" fill="#475569">斷開雙股氫鍵</text><text x="240" y="72" font-size="12" font-weight="700" fill="#1d4ed8">2. 黏合（55°C）</text><text x="240" y="92" font-size="10.5" fill="#475569">DNA 引子互補結合</text><text x="394" y="72" font-size="12" font-weight="700" fill="#15803d">3. 延長（72°C）</text><text x="394" y="92" font-size="10.5" fill="#475569">Taq 聚合酶合成</text><rect x="20" y="186" width="440" height="54" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="240" y="208" font-size="11.5" font-weight="700" fill="#0f172a">凝膠電泳原理：DNA 帶負電，由負極移向正極，片段越短移動越快</text><text x="240" y="228" font-size="11" fill="#475569">重組 DNA 必備兩大工具酵素：限制酶（分子剪刀）＋ DNA 連接酶（分子膠水）</text></g></svg>`
                }
              ],
              quickCheck:
                "生物技術秒記：限制酶辨識迴文序列剪出黏性端；PCR 不需要解旋酶（用 95°C 高溫取代），但需要「耐熱 DNA 聚合酶（Taq）」、「一對 DNA 引子」與「dNTP」。"
            }
          },
          confusions: [
            {
              title: "DNA vs. RNA 化學構造與功能對比",
              compareTable: {
                headers: ["比較項目", "DNA（去氧核糖核酸）", "RNA（核糖核酸）"],
                rows: [
                  ["五碳糖", "去氧核糖（2' 碳少一個氧）", "核糖"],
                  ["含氮鹼基", "A、T、G、C", "A、U、G、C"],
                  ["結構形態", "雙股螺旋（反向平行）", "多為單股（可局部折疊配對）"],
                  ["主要功能", "儲存與傳遞遺傳藍圖", "mRNA 訊息、tRNA 攜胺基酸、rRNA 核糖體"]
                ]
              },
              trapAlert: "易錯陷阱：單股 RNA 並不遵守 A = U、G = C 的查加夫法則！查加夫法則僅適用於「雙股 DNA」（或雙股 RNA 病毒）。"
            },
            {
              title: "DNA 複製 vs. 轉錄 vs. 轉譯",
              compareTable: {
                headers: ["比較項目", "DNA 複製", "轉錄", "轉譯"],
                rows: [
                  ["模板", "DNA 雙股皆為模板", "DNA 其中一股（模板股）", "mRNA"],
                  ["原料", "4 種 dNTP（含 T）", "4 種 NTP（含 U）", "20 種胺基酸"],
                  ["關鍵酵素/胞器", "DNA 聚合酶", "RNA 聚合酶", "核糖體（rRNA 催化肽鍵）"],
                  ["真核進行場所", "細胞核（及粒線體/葉綠體）", "細胞核（及粒線體/葉綠體）", "細胞質核糖體"]
                ]
              },
              trapAlert: "易錯陷阱：粒線體與葉綠體屬於半自主胞器，內部皆有環狀 DNA 與核糖體，可自行進行複製、轉錄與轉譯！"
            }
          ],
          questions: [
            {
              id: "bio-b1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "分析某段雙股 DNA 分子的鹼基組成，測得腺嘌呤（A）佔全部鹼基的 22%，則該段雙股 DNA 中胞嘧啶（C）所佔的百分比為何？",
              options: [
                { label: "A", text: "22%" },
                { label: "B", text: "28%" },
                { label: "C", text: "44%" },
                { label: "D", text: "56%" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "依查加夫法則，雙股 DNA 中 A = T 且 G = C，故 A + C = 50%。",
                  "已知 A = 22%，因此 C = 50% − 22% = 28%。"
                ],
                conceptBasis: "雙股 DNA 鹼基互補：A% = T%，G% = C%，且 A% + G% = A% + C% = 50%。",
                optionAnalysis: {
                  A: "錯誤。22% 為胸腺嘧啶（T）的比例。",
                  B: "正確。T = 22%，剩餘 G + C = 56%，故 G = C = 28%。",
                  C: "錯誤。44% 是 A + T 的總和。",
                  D: "錯誤。56% 是 G + C 的總和，未除以 2。"
                }
              }
            },
            {
              id: "bio-b1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "關於真核細胞內遺傳訊息傳遞（中心法則）的敘述，下列何者正確？",
              options: [
                { label: "A", text: "DNA 轉錄形成 mRNA 的過程主要發生在細胞質核糖體" },
                { label: "B", text: "mRNA 轉譯形成蛋白質的過程發生在細胞核內" },
                { label: "C", text: "DNA 複製與轉錄皆以去氧核糖核苷酸作為原料" },
                { label: "D", text: "轉錄時 RNA 聚合酶以 DNA 一股為模板，以 U 與模板股的 A 配對" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "真核細胞的複製與轉錄在細胞核內進行，轉譯在細胞質核糖體進行。",
                  "轉錄合成 RNA 使用含尿嘧啶（U）的核糖核苷酸，故模板股的 A 會與 RNA 的 U 配對。"
                ],
                conceptBasis: "轉錄配對規則：DNA 模板 A→U、T→A、G→C、C→G。",
                optionAnalysis: {
                  A: "錯誤。真核轉錄發生在細胞核內。",
                  B: "錯誤。轉譯發生在細胞質的核糖體。",
                  C: "錯誤。轉錄的原料為「核糖核苷酸（NTP）」，並非去氧核糖核苷酸。",
                  D: "正確。RNA 不含 T 而含 U，轉錄時模板股的 A 配對 U。"
                }
              }
            },
            {
              id: "bio-b1-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "某段 DNA 模板股的鹼基序列為 3'-TAC-GGA-CTT-5'，則由此模板股轉錄生成的 mRNA 序列為何？",
              options: [
                { label: "A", text: "5'-AUG-CCU-GAA-3'" },
                { label: "B", text: "5'-ATG-CCT-GAA-3'" },
                { label: "C", text: "3'-AUG-CCU-GAA-5'" },
                { label: "D", text: "5'-UAC-GGA-CUU-3'" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "轉錄合成的 mRNA 與 DNA 模板股呈「反向平行」且鹼基互補，故方向為 5'→3'。",
                  "逐一配對：3'-TAC→5'-AUG、GGA→CCU、CTT→GAA，得 5'-AUG-CCU-GAA-3'。"
                ],
                conceptBasis: "轉錄方向與模板股反向平行，且以 U 取代 T。",
                optionAnalysis: {
                  A: "正確。方向 5'→3' 且鹼基互補無誤。",
                  B: "錯誤。mRNA 中不應出現胸腺嘧啶（T）。",
                  C: "錯誤。方向標示顛倒，未遵守反向平行原則。",
                  D: "錯誤。直接抄寫模板股（僅 T 換 U），未進行互補配對。"
                }
              }
            },
            {
              id: "bio-b1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "實驗題",
              stem: "將 DNA 全以重氮（¹⁵N）標記的大腸桿菌移入僅含輕氮（¹⁴N）的培養基中，讓其連續進行 3 次 DNA 複製（共得 8 個子代 DNA 分子）。請問在這 8 個 DNA 分子中，含有 ¹⁵N 的分子佔幾分之幾？",
              options: [
                { label: "A", text: "1/8" },
                { label: "B", text: "1/2" },
                { label: "C", text: "1/4" },
                { label: "D", text: "3/4" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "依 DNA 半保留複製，原本親代 1 個 DNA 的 2 條 ¹⁵N 舊股不會被破壞，會永久分配在 2 個子代 DNA 分子中。",
                  "經 3 次複製總分子數為 2³ = 8 個，其中 2 個為 ¹⁵N/¹⁴N（中帶）、6 個為 ¹⁴N/¹⁴N（輕帶），故含 ¹⁵N 分子佔 2/8 = 1/4。"
                ],
                conceptBasis: "半保留複製 n 代後，含親代標記股之分子恆為 2 條，佔比 = 2 / 2ⁿ。",
                optionAnalysis: {
                  A: "錯誤。1/8 是誤以為原始兩條舊股合在同一條 DNA 內（全保留模型）。",
                  B: "錯誤。1/2 是複製 2 代後的比例。",
                  C: "正確。2 / 8 = 1/4。",
                  D: "錯誤。3/4（6/8）是「完全不含 ¹⁵N（純輕帶）」的分子比例。"
                }
              }
            },
            {
              id: "bio-b1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "已知某段成熟 mRNA 的編碼區由起始密碼子到終止密碼子共含 303 個核糖核苷酸（含最後 1 個終止密碼子）。請問由此段 mRNA 轉譯出的多肽鏈共含有多少個胺基酸？",
              options: [
                { label: "A", text: "100 個" },
                { label: "B", text: "101 個" },
                { label: "C", text: "300 個" },
                { label: "D", text: "909 個" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "每 3 個核糖核苷酸構成 1 個密碼子，故 303 ÷ 3 = 101 個密碼子。",
                  "其中最後 1 個為終止密碼子，不對應任何胺基酸，故實際轉譯出 101 − 1 = 100 個胺基酸。"
                ],
                conceptBasis: "終止密碼子（UAA、UAG、UGA）僅發送停止訊號，不編碼胺基酸。",
                optionAnalysis: {
                  A: "正確。(303 ÷ 3) − 1 = 100 個胺基酸。",
                  B: "錯誤。忘記扣除不編碼胺基酸的 1 個終止密碼子。",
                  C: "錯誤。300 為編碼胺基酸的核苷酸數，尚未除以 3。",
                  D: "錯誤。誤將 303 乘以 3。"
                }
              }
            },
            {
              id: "bio-b1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "利用基因轉殖技術讓大腸桿菌大量生產人類胰島素時，須將人類胰島素基因插入細菌質體形成重組 DNA。此過程最關鍵的兩類酵素依序為何？",
              options: [
                { label: "A", text: "解旋酶、RNA 聚合酶" },
                { label: "B", text: "限制酶、DNA 連接酶" },
                { label: "C", text: "DNA 聚合酶、反轉錄酶" },
                { label: "D", text: "蛋白酶、限制酶" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "先以同一種「限制酶（限制性內切酶）」切割目標基因與質體載體，產生互補黏性端。",
                  "再加入「DNA 連接酶」催化磷酸二酯鍵形成，將兩者共價接合成重組質體。"
                ],
                conceptBasis: "重組 DNA 核心工具：限制酶（剪裁）＋ DNA 連接酶（黏合）。",
                optionAnalysis: {
                  A: "錯誤。解旋酶與 RNA 聚合酶參與自然複製與轉錄，非體外剪接質體酵素。",
                  B: "正確。限制酶切出互補端，DNA 連接酶接合骨架。",
                  C: "錯誤。DNA 聚合酶與反轉錄酶負責合成核酸鏈，不負責切割與接合質體。",
                  D: "錯誤。蛋白酶分解蛋白質，不作用於 DNA。"
                }
              }
            },
            {
              id: "bio-b1-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] PCR技術",
              stem: "[超綱延伸] 進行聚合酶連鎖反應（PCR）以大量擴增特定 DNA 片段時，反應管中必須加入耐熱的 Taq DNA 聚合酶，但「不需要」加入下列哪一種成分？",
              options: [
                { label: "A", text: "模板 DNA" },
                { label: "B", text: "四種去氧核糖核苷三磷酸（dNTP）" },
                { label: "C", text: "特異性 DNA 引子（Primer）" },
                { label: "D", text: "解旋酶（Helicase）" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "PCR 必備五要素：模板 DNA、一對專一性引子、dNTP 原料、耐熱 Taq DNA 聚合酶與含 Mg²⁺ 緩衝液。",
                  "PCR 第一步直接加熱至約 95°C 破壞雙股間氫鍵使其變性分開，因此不需要解旋酶。"
                ],
                conceptBasis: "PCR 以 95°C 高溫熱變性取代細胞內的解旋酶。",
                optionAnalysis: {
                  A: "錯誤。必須有待擴增的模板 DNA。",
                  B: "錯誤。必須提供 dATP、dTTP、dGTP、dCTP 作為合成原料。",
                  C: "錯誤。DNA 聚合酶無法從頭合成，必須仰賴引子提供 3'-OH 端。",
                  D: "正確。高溫（95°C）即可使雙股解離，不需額外加入解旋酶。"
                }
              }
            },
            {
              id: "bio-b1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 基因調控",
              stem: "[超綱延伸] 人類基因體僅有約 2 萬個編碼蛋白質的基因，卻能合成超過 10 萬種結構與功能不同的蛋白質，最主要的分子機制為下列何者？",
              options: [
                { label: "A", text: "DNA 半保留複製時頻繁發生隨機突變" },
                { label: "B", text: "不同組織細胞各自丟棄不需要的染色體" },
                { label: "C", text: "真核 pre-mRNA 進行選擇性剪接（Alternative Splicing）與轉譯後修飾" },
                { label: "D", text: "核糖體在轉譯時隨機改變密碼子對應的胺基酸種類" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "真核基因含多段外顯子與內含子，不同組織可經選擇性剪接保留不同外顯子組合，使單一基因產出多種成熟 mRNA 與蛋白質異構體。",
                  "搭配轉譯後修飾（如磷酸化、醣化、切割）進一步擴增蛋白質功能多樣性。"
                ],
                conceptBasis: "選擇性剪接打破「一基因一多肽」舊假說，是真核蛋白質多樣性的主因。",
                optionAnalysis: {
                  A: "錯誤。DNA 複製具高保真校對機制，並非靠隨機突變產生正常功能蛋白。",
                  B: "錯誤。同一生物體的多數體細胞皆保有完全相同的基因體。",
                  C: "正確。選擇性剪接可由同一段 pre-mRNA 組合出多種成熟 mRNA。",
                  D: "錯誤。遺傳密碼具有專一性，單一密碼子不會隨機對應不同胺基酸。"
                }
              }
            }
          ]
        },
        {
          id: "b1-2-u3",
          gradeId: "b1",
          gradeLabel: "高一",
          semesterId: "b1-2",
          semesterLabel: "一下",
          bookLabel: "必修生物",
          track: "必修",
          code: "Ch6",
          title: "演化的證據、天擇機制與生物多樣性",
          subtitle: "拉馬克 vs 達爾文、現代綜合演化論、三域六界與親緣關係樹、保育生物學",
          examTags: ["學測必考", "天擇說", "親緣關係樹", "三域系統", "生物多樣性"],
          summary:
            "比較拉馬克與達爾文演化論的根本差異，統整化石、比較解剖與分子演化證據，認識現代綜合演化論對族群等位基因頻率變化的詮釋，並學會判讀親緣關係樹（支序圖）與生物多樣性保育層次。",
          lessons: {
            basic: {
              focus: "區辨拉馬克用進廢退說與達爾文天擇說，並掌握演化主要證據",
              keyPoints: [
                {
                  heading: "拉馬克用進廢退說 vs. 達爾文天擇說",
                  content:
                    "拉馬克主張環境改變誘發個體主動適應，器官「用進廢退」且「後天獲得性狀可遺傳」；達爾文天擇說（1859《物種起源》）則指出：族群內原本即存在「隨機個體變異」，因「過度繁殖」引發「生存競爭」，具較有利變異的個體較易存活並留下較多後代（「適者生存」），經世代累積使族群性狀改變。注意：環境是「篩選」已有變異，而非「誘發」定向突變。",
                  formula: "天擇四步驟：過度繁殖 ＋ 個體變異 → 生存競爭 → 適者生存與繁衍",
                  svgCaption: "長頸鹿頸部演化對比：拉馬克後天獲得遺傳 vs. 達爾文天擇篩選既有變異",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="拉馬克與達爾文演化觀點對比圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-2-u3-arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#475569"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="214" height="168" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/><rect x="248" y="42" width="214" height="168" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/><rect x="34" y="66" width="182" height="32" rx="6" fill="#ffffff" stroke="#fda4af"/><rect x="34" y="114" width="182" height="32" rx="6" fill="#ffffff" stroke="#fda4af"/><rect x="34" y="162" width="182" height="34" rx="6" fill="#ffe4e6" stroke="#e11d48"/><line x1="125" y1="98" x2="125" y2="110" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b1-2-u3-arr1)"/><line x1="125" y1="146" x2="125" y2="158" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b1-2-u3-arr1)"/><rect x="264" y="66" width="182" height="32" rx="6" fill="#ffffff" stroke="#86efac"/><rect x="264" y="114" width="182" height="32" rx="6" fill="#ffffff" stroke="#86efac"/><rect x="264" y="162" width="182" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/><line x1="355" y1="98" x2="355" y2="110" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b1-2-u3-arr1)"/><line x1="355" y1="146" x2="355" y2="158" stroke="#475569" stroke-width="1.8" marker-end="url(#bio-b1-2-u3-arr1)"/><g class="svg-anno" text-anchor="middle"><text x="125" y="28" font-size="12.5" font-weight="700" fill="#be123c">拉馬克：用進廢退說（已推翻）</text><text x="355" y="28" font-size="12.5" font-weight="700" fill="#15803d">達爾文：天擇說（現代基石）</text><text x="125" y="86" font-size="11" fill="#334155">原族群皆為短頸個體</text><text x="125" y="134" font-size="11" fill="#334155">用力伸長吃高葉→頸變長</text><text x="125" y="183" font-size="11" font-weight="700" fill="#be123c">後天長頸遺傳給子代</text><text x="355" y="86" font-size="11" fill="#334155">族群原本即有長短頸變異</text><text x="355" y="134" font-size="11" fill="#334155">高葉環境篩選→長頸存活多</text><text x="355" y="183" font-size="11" font-weight="700" fill="#15803d">長頸比例逐代升高</text><text x="240" y="238" font-size="11" fill="#334155">關鍵：抗藥性細菌亦非抗生素「誘導突變」，而是原本存在抗藥突變株被篩選出來</text></g></svg>`
                },
                {
                  heading: "演化的主要證據：同源構造、同功構造與分子證據",
                  content:
                    "1. 化石紀錄：呈現由簡單到複雜、水生到陸生的地層序列（如始祖鳥過渡化石）。2. 比較解剖學：同源構造（如人手、鯨鰭、蝙蝠翼）源自共同祖先，因適應不同環境發生「趨異演化」；同功構造（如鳥翼與昆蟲翅）來源不同但因相似環境壓力發生「趨同演化」。3. 分子生物學（最直接精確）：比對 DNA 或細胞色素 c 胺基酸序列，差異越少代表親緣關係越近、分歧時間越晚。",
                  formula: "同源構造 → 趨異演化（共祖不同功）｜ 同功構造 → 趨同演化（異祖同功）",
                  svgCaption: "比較解剖學與分子證據：同源構造（共祖趨異）vs. 同功構造（異祖趨同）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="同源構造與同功構造演化比較圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><defs><marker id="bio-b1-2-u3-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker><marker id="bio-b1-2-u3-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="#d97706"/></marker></defs><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="214" height="162" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="76" y="64" width="98" height="30" rx="6" fill="#2563eb"/><line x1="100" y1="94" x2="62" y2="146" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b1-2-u3-arr2)"/><line x1="125" y1="94" x2="125" y2="146" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b1-2-u3-arr2)"/><line x1="150" y1="94" x2="188" y2="146" stroke="#2563eb" stroke-width="2" marker-end="url(#bio-b1-2-u3-arr2)"/><rect x="30" y="152" width="56" height="30" rx="5" fill="#ffffff" stroke="#3b82f6"/><rect x="97" y="152" width="56" height="30" rx="5" fill="#ffffff" stroke="#3b82f6"/><rect x="164" y="152" width="56" height="30" rx="5" fill="#ffffff" stroke="#3b82f6"/><rect x="248" y="42" width="214" height="162" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/><rect x="266" y="64" width="76" height="30" rx="6" fill="#ffffff" stroke="#d97706"/><rect x="368" y="64" width="76" height="30" rx="6" fill="#ffffff" stroke="#d97706"/><line x1="304" y1="94" x2="342" y2="146" stroke="#d97706" stroke-width="2" marker-end="url(#bio-b1-2-u3-arr3)"/><line x1="406" y1="94" x2="368" y2="146" stroke="#d97706" stroke-width="2" marker-end="url(#bio-b1-2-u3-arr3)"/><rect x="292" y="152" width="126" height="30" rx="6" fill="#d97706"/><g class="svg-anno" text-anchor="middle"><text x="125" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">同源構造（趨異演化）</text><text x="355" y="28" font-size="12.5" font-weight="700" fill="#b45309">同功構造（趨同演化）</text><text x="125" y="83" font-size="11" font-weight="700" fill="#ffffff">共同祖先（前肢）</text><text x="58" y="171" font-size="10.5" font-weight="700" fill="#1d4ed8">人手抓握</text><text x="125" y="171" font-size="10.5" font-weight="700" fill="#1d4ed8">鯨鰭游泳</text><text x="192" y="171" font-size="10.5" font-weight="700" fill="#1d4ed8">蝙蝠飛行</text><text x="304" y="83" font-size="10.5" font-weight="700" fill="#b45309">脊椎動物鳥類</text><text x="406" y="83" font-size="10.5" font-weight="700" fill="#b45309">節肢動物昆蟲</text><text x="355" y="171" font-size="11" font-weight="700" fill="#ffffff">皆演化出飛行翅膀</text><text x="240" y="236" font-size="11" fill="#334155">痕跡構造（如鯨骨盆、人類闌尾）亦為同源證據；親緣重建須依據同源而非同功</text></g></svg>`
                }
              ],
              quickCheck:
                "核心觀念：演化的最小單位是「族群（Population）」而非「個體」！個體一生基因型不變，演化是指整個族群的等位基因頻率隨世代改變。"
            },
            standard: {
              focus: "掌握天擇三型態、三域六界親緣關係樹判讀與生物多樣性三層次",
              keyPoints: [
                {
                  heading: "天擇三型態（定向、穩定、分裂天擇）",
                  content:
                    "依據天擇對族群數量性狀分布的影響，可分為三型：1. 定向天擇（淘汰一側極端，平均值朝另一側移動，如工業黑化樺尺蛾、抗藥性細菌）；2. 穩定天擇（淘汰兩側極端，保留中間值使變異收窄，如人類新生兒出生體重）；3. 分裂天擇（淘汰中間值，保留兩端極端形成雙峰分布，如非洲黑腹裂籽雀大喙與小喙個體皆具優勢）。",
                  formula: "定向（均值平移）｜ 穩定（變異縮窄）｜ 分裂（雙峰分化，利於種化）",
                  svgCaption: "天擇三種模式對族群性狀分布曲線的改變（虛線：天擇前；實線：天擇後）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="定向穩定分裂三種天擇曲線圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="44" width="138" height="162" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/><rect x="171" y="44" width="138" height="162" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.5"/><rect x="324" y="44" width="138" height="162" rx="8" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/><line x1="30" y1="162" x2="144" y2="162" stroke="#475569" stroke-width="1.5"/><path d="M36,162 Q70,74 104,162" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/><path d="M68,162 Q102,74 136,162" fill="none" stroke="#2563eb" stroke-width="2.5"/><line x1="183" y1="162" x2="297" y2="162" stroke="#475569" stroke-width="1.5"/><path d="M192,162 Q240,94 288,162" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/><path d="M214,162 Q240,56 266,162" fill="none" stroke="#16a34a" stroke-width="2.5"/><line x1="336" y1="162" x2="450" y2="162" stroke="#475569" stroke-width="1.5"/><path d="M348,162 Q393,92 438,162" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/><path d="M342,162 Q364,86 382,144 Q393,156 404,144 Q422,86 444,162" fill="none" stroke="#d97706" stroke-width="2.5"/><g class="svg-anno" text-anchor="middle"><text x="240" y="26" font-size="13" font-weight="700" fill="#0f172a">天擇三型態（灰虛線：原本分布 → 彩實線：天擇後）</text><text x="87" y="66" font-size="12" font-weight="700" fill="#1d4ed8">定向天擇</text><text x="87" y="182" font-size="10.5" fill="#334155">均值單向偏移</text><text x="87" y="198" font-size="10" fill="#64748b">例：抗藥性細菌</text><text x="240" y="66" font-size="12" font-weight="700" fill="#15803d">穩定天擇</text><text x="240" y="182" font-size="10.5" fill="#334155">淘汰兩端極端</text><text x="240" y="198" font-size="10" fill="#64748b">例：新生兒體重</text><text x="393" y="66" font-size="12" font-weight="700" fill="#b45309">分裂天擇</text><text x="393" y="182" font-size="10.5" fill="#334155">保留兩端雙峰</text><text x="393" y="198" font-size="10" fill="#64748b">例：大小喙鳥類</text><text x="240" y="236" font-size="11" fill="#334155">性擇（如雄孔雀華麗尾羽）亦屬天擇特例，以提升交配成功率換取生存代價</text></g></svg>`
                },
                {
                  heading: "三域系統、親緣關係樹判讀與生物多樣性",
                  content:
                    "依據 16S/18S rRNA 序列，烏斯（Woese）將生物劃分為「三域」：細菌域（原核、具肽聚醣細胞壁）、古菌域（原核、無肽聚醣、轉錄與核糖體機制較接近真核生物）與真核域（原生生物、真菌、植物、動物）。判讀親緣關係樹時，親緣遠近取決於「最近共同祖先的分歧節點」，而非末端排列的左右距離（節點可自由旋轉）。生物多樣性包含遺傳多樣性、物種多樣性與生態系多樣性三層次。",
                  formula: "三域親緣關係：細菌域先分出；古菌域與真核域共享較晚近的共同祖先",
                  svgCaption: "三域系統親緣關係樹（支序圖）：古菌域與真核域親緣較近",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="三域系統親緣關係樹支序圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><line x1="60" y1="184" x2="128" y2="184" stroke="#334155" stroke-width="2.5"/><line x1="128" y1="184" x2="210" y2="68" stroke="#0d9488" stroke-width="2.5"/><line x1="128" y1="184" x2="220" y2="184" stroke="#334155" stroke-width="2.5"/><line x1="220" y1="184" x2="310" y2="96" stroke="#d97706" stroke-width="2.5"/><line x1="220" y1="184" x2="358" y2="184" stroke="#2563eb" stroke-width="2.5"/><line x1="300" y1="184" x2="354" y2="128" stroke="#2563eb" stroke-width="2.2"/><line x1="336" y1="184" x2="386" y2="148" stroke="#2563eb" stroke-width="2.2"/><circle cx="128" cy="184" r="5" fill="#be123c"/><circle cx="220" cy="184" r="5" fill="#7c3aed"/><circle cx="168" cy="126" r="4" fill="#0d9488"/><circle cx="272" cy="184" r="4" fill="#2563eb"/><g class="svg-anno"><text x="240" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">三域系統親緣關係樹（依 rRNA 分子證據）</text><text x="216" y="64" font-size="12" font-weight="700" fill="#0f766e">細菌域（Bacteria）</text><text x="316" y="92" font-size="12" font-weight="700" fill="#b45309">古菌域（Archaea）</text><text x="360" y="126" font-size="11" font-weight="700" fill="#1d4ed8">植物界</text><text x="392" y="148" font-size="11" font-weight="700" fill="#1d4ed8">真菌界</text><text x="364" y="188" font-size="11" font-weight="700" fill="#1d4ed8">動物界（真核域）</text><text x="128" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#be123c">LUCA 共祖</text><text x="220" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">古菌＋真核共祖</text><text x="126" y="122" text-anchor="end" font-size="10" fill="#0f766e">肽聚醣壁</text><text x="272" y="172" text-anchor="middle" font-size="10" fill="#1d4ed8">核膜・胞器</text><text x="240" y="238" text-anchor="middle" font-size="11" fill="#334155">重點：原核生物（細菌＋古菌）非單系群；古菌與真核親緣比與細菌更近</text></g></svg>`
                }
              ],
              quickCheck:
                "支序圖必避地雷：不要看兩個物種在圖表上方排得有多近！要往回追溯兩者相交的「最近共同祖先節點」，節點越晚近（越靠分枝末端），親緣關係越近。"
            },
            advanced: {
              focus: "[超綱延伸] 哈溫平衡定量計算、遺傳漂變與生殖隔離種化機制",
              keyPoints: [
                {
                  heading: "[超綱延伸] 哈溫平衡（Hardy-Weinberg Equilibrium）與遺傳漂變",
                  content:
                    "理想族群若滿足五大條件（族群極大、隨機交配、無突變、無遷入遷出、無天擇），則世代間等位基因頻率（p、q）與基因型頻率（p²、2pq、q²）維持恆定不變，稱為哈溫平衡。反之，只要等位基因頻率改變即發生微演化。小族群常受隨機事件影響造成等位基因頻率劇烈波動，稱「遺傳漂變」，典型案例如災難後的「瓶頸效應」與少數個體拓殖新地的「創始者效應」。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>p</mi><mo>+</mo><mi>q</mi><mo>=</mo><mn>1</mn><mtext> ｜ </mtext><msup><mi>p</mi><mn>2</mn></msup><mo>+</mo><mn>2</mn><mi>p</mi><mi>q</mi><mo>+</mo><msup><mi>q</mi><mn>2</mn></msup><mo>=</mo><mn>1</mn></mrow></math>`,
                  isExtended: true,
                  svgCaption: "哈溫平衡基因型頻率（p², 2pq, q²）與小族群瓶頸效應示意",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="哈溫平衡與遺傳漂變瓶頸效應圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="214" height="162" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/><rect x="38" y="76" width="174" height="26" rx="4" fill="#dbeafe" stroke="#3b82f6"/><rect x="38" y="110" width="174" height="26" rx="4" fill="#ccfbf1" stroke="#0d9488"/><rect x="38" y="144" width="174" height="26" rx="4" fill="#fef3c7" stroke="#d97706"/><rect x="248" y="42" width="214" height="162" rx="8" fill="#ffffff" stroke="#e11d48" stroke-width="1.6"/><circle cx="292" cy="112" r="32" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.6"/><circle cx="282" cy="102" r="5" fill="#2563eb"/><circle cx="298" cy="98" r="5" fill="#e11d48"/><circle cx="306" cy="116" r="5" fill="#16a34a"/><circle cx="284" cy="122" r="5" fill="#d97706"/><circle cx="294" cy="114" r="5" fill="#2563eb"/><path d="M332,102 L364,102 L364,122 L332,122" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/><circle cx="416" cy="112" r="32" fill="#fff1f2" stroke="#e11d48" stroke-width="1.6"/><circle cx="406" cy="102" r="5" fill="#2563eb"/><circle cx="422" cy="106" r="5" fill="#2563eb"/><circle cx="410" cy="122" r="5" fill="#2563eb"/><circle cx="426" cy="120" r="5" fill="#e11d48"/><g class="svg-anno" text-anchor="middle"><text x="125" y="28" font-size="12.5" font-weight="700" fill="#1d4ed8">哈溫平衡（例：q² = 0.04）</text><text x="355" y="28" font-size="12.5" font-weight="700" fill="#be123c">遺傳漂變：瓶頸效應</text><text x="125" y="93" font-size="11" font-weight="700" fill="#1d4ed8">q = √0.04 = 0.2｜p = 0.8</text><text x="125" y="127" font-size="11" font-weight="700" fill="#0f766e">帶因者 2pq = 2(0.8)(0.2) = 32%</text><text x="125" y="161" font-size="11" font-weight="700" fill="#b45309">AA (p²) = 64%｜aa (q²) = 4%</text><text x="125" y="192" font-size="10.5" fill="#475569">無天擇、無突變、隨機交配、大族群</text><text x="292" y="164" font-size="10.5" fill="#334155">原多樣族群</text><text x="348" y="138" font-size="10" font-weight="700" fill="#be123c">災難瓶頸</text><text x="416" y="164" font-size="10.5" fill="#be123c">多樣性銳減</text><text x="355" y="192" font-size="10.5" fill="#475569">非適應性隨機波動（基因喪失）</text><text x="240" y="236" font-size="11" fill="#334155">哈溫計算第一步：永遠先由「隱性表型比例 q²」開根號求 q，再求 p = 1 − q</text></g></svg>`
                },
                {
                  heading: "[超綱延伸] 生殖隔離與種化機制（異域 vs. 同域種化）",
                  content:
                    "依據生物種概念，自然狀態下能互相交配並產生「具生殖能力後代」的族群屬同一物種；新物種形成（種化）的關鍵在於建立「生殖隔離」。依發生時機分為「合子前隔離」（棲地、季節、行為、構造、配子隔離）與「合子後隔離」（雜種不活、雜種不育如騾、雜種衰敗）。由山脈海洋等地理障礙阻隔基因交流導致的種化稱「異域種化」；無地理隔離而因多倍體化或生態區位分化所致稱「同域種化」。",
                  formula: `<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mtext>地理隔離</mtext><mo>→</mo><mtext>基因流中斷＋獨立天擇/漂變</mtext><mo>→</mo><mtext>生殖隔離（新物種形成）</mtext></mrow></math>`,
                  isExtended: true,
                  svgCaption: "異域種化流程與合子前／合子後生殖隔離類型對照",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="生殖隔離與種化機制示意圖" font-family="system-ui, -apple-system, 'Noto Sans TC', sans-serif"><rect width="480" height="260" rx="10" fill="#f8fafc" stroke="#e2e8f0"/><rect x="18" y="42" width="214" height="162" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><rect x="248" y="42" width="214" height="162" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.6"/><g class="svg-anno"><text x="125" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">合子前隔離（受精前阻斷）</text><text x="355" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="#a16207">合子後隔離（受精後失敗）</text><text x="32" y="72" font-size="11" font-weight="700" fill="#1e40af">• 棲地隔離：水棲 vs 陸棲蛇</text><text x="32" y="98" font-size="11" font-weight="700" fill="#1e40af">• 時間隔離：繁殖季節不同</text><text x="32" y="124" font-size="11" font-weight="700" fill="#1e40af">• 行為隔離：求偶鳴聲/舞蹈異</text><text x="32" y="150" font-size="11" font-weight="700" fill="#1e40af">• 構造隔離：生殖器不契合</text><text x="32" y="176" font-size="11" font-weight="700" fill="#1e40af">• 配子隔離：精卵受體不結合</text><text x="262" y="78" font-size="11" font-weight="700" fill="#854d0e">• 雜種不活：胚胎早期死亡</text><text x="262" y="114" font-size="11" font-weight="700" fill="#854d0e">• 雜種不育：馬×驢→騾不育</text><text x="262" y="150" font-size="11" font-weight="700" fill="#854d0e">• 雜種衰敗：F2 弱化或不育</text><text x="262" y="186" font-size="10.5" fill="#475569">植物常因「多倍體化」行同域種化</text><text x="240" y="236" text-anchor="middle" font-size="11" fill="#334155">判定新物種的最終標準是「生殖隔離」，而非單純外觀差異或地理距離</text></g></svg>`
                }
              ],
              quickCheck:
                "哈溫平衡必考陷阱：題目給「隱性遺傳病發病率 1/10000」時，這是 q² = 0.0001 → q = 0.01，帶因者 2pq ≈ 2 × 0.99 × 0.01 ≈ 2%，千萬別忘記開根號！"
            }
          },
          confusions: [
            {
              title: "同源構造（趨異演化）vs. 同功構造（趨同演化）",
              compareTable: {
                headers: ["比較項目", "同源構造", "同功構造"],
                rows: [
                  ["演化起源", "源自相同共同祖先", "源自不同祖先"],
                  ["解剖構造與功能", "基本骨骼結構相似，功能常不同", "內部構造不同，但外觀與功能相似"],
                  ["演化模式", "趨異演化", "趨同演化"],
                  ["經典實例", "人類手臂、鯨魚胸鰭、蝙蝠翼", "鳥類翅膀、昆蟲翅膀；鯊魚與海豚流線型"]
                ]
              },
              trapAlert: "易錯陷阱：鳥翼與蝙蝠翼作為「脊椎動物前肢骨骼」屬於同源構造，但作為「飛行用的翅膀」則屬於趨同演化出的同功構造，審題須看比較層次！"
            },
            {
              title: "細菌域 vs. 古菌域 vs. 真核域",
              compareTable: {
                headers: ["比較項目", "細菌域（Bacteria）", "古菌域（Archaea）", "真核域（Eukarya）"],
                rows: [
                  ["核膜與膜狀胞器", "無", "無", "有"],
                  ["細胞壁含肽聚醣", "是（絕大多數）", "否", "否（纖維素或幾丁質）"],
                  ["組蛋白與基因內含子", "無組蛋白、極少內含子", "部分具組蛋白與內含子", "具組蛋白與內含子"],
                  ["親緣關係", "最早分歧", "與真核域親緣較近", "與古菌域共享較晚近共祖"]
                ]
              },
              trapAlert: "易錯陷阱：古菌雖然沒有細胞核（屬於原核細胞），但分子演化上古菌與「真核域」的親緣關係比與「細菌域」更近！"
            }
          ],
          questions: [
            {
              id: "bio-b1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "長期濫用某種抗生素後，醫院內出現對該抗生素具高度抗藥性的超級細菌。依據達爾文天擇說與現代演化論，下列哪一項解釋最正確？",
              options: [
                { label: "A", text: "抗生素誘導細菌產生定向突變以適應環境" },
                { label: "B", text: "細菌族群中原本即隨機存在少數抗藥突變株，抗生素將其篩選保留並大量繁衍" },
                { label: "C", text: "細菌在接觸抗生素後主動改變細胞壁成分並將後天性狀遺傳給子代" },
                { label: "D", text: "所有細菌皆因用進廢退而逐漸對抗生素免疫" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "基因突變是隨機且在接觸抗生素之前就可能已存在於龐大細菌族群中。",
                  "抗生素扮演環境天擇壓力，殺死無抗藥性個體，使原本具抗藥性的個體存活並大量繁殖。"
                ],
                conceptBasis: "天擇只負責「篩選」族群中既有的隨機變異，不會「誘導」定向有利突變。",
                optionAnalysis: {
                  A: "錯誤。環境壓力不會誘導特定方向的有利突變。",
                  B: "正確。精準呈現「先有隨機變異，再經環境天擇篩選」的核心原則。",
                  C: "錯誤。屬於已被推翻的拉馬克後天獲得性狀遺傳觀點。",
                  D: "錯誤。用進廢退說無法解釋抗藥性的分子遺傳機制。"
                }
              }
            },
            {
              id: "bio-b1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "基礎觀念",
              stem: "海豚（哺乳類）與鯊魚（軟骨魚類）親緣關係遙遠，但兩者皆演化出流線型體態與背鰭以適應水中高速游動。這種現象在演化生物學上稱為下列何者？",
              options: [
                { label: "A", text: "趨同演化，其流線型體態屬同功構造" },
                { label: "B", text: "趨異演化，其背鰭屬同源構造" },
                { label: "C", text: "共同演化，兩者彼此互利共生" },
                { label: "D", text: "遺傳漂變，純屬隨機突變巧合" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "海豚與鯊魚分屬不同綱且無近期共同水生祖先，因面臨相同的水流阻力環境壓力，各自獨立演化出相似外型。",
                  "此種「不同祖先因相似環境演化出相似特徵」稱為趨同演化，形成同功構造。"
                ],
                conceptBasis: "趨同演化產生同功構造；趨異演化產生同源構造。",
                optionAnalysis: {
                  A: "正確。符合不同祖先於相似環境下趨同演化之定義。",
                  B: "錯誤。趨異演化是共同祖先在不同環境下分化出不同形態。",
                  C: "錯誤。共同演化指兩物種間交互作用促使彼此演化（如花與授粉昆蟲）。",
                  D: "錯誤。流線型體態具明確適應優勢，屬天擇結果而非遺傳漂變。"
                }
              }
            },
            {
              id: "bio-b1-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "統計顯示人類新生兒的出生體重以約 3.2 公斤存活率最高，過輕（早產發育不全）或過重（難產風險高）的嬰兒死亡率皆顯著偏高。這種現象屬於哪一種天擇模式？",
              options: [
                { label: "A", text: "定向天擇" },
                { label: "B", text: "分裂天擇" },
                { label: "C", text: "穩定天擇" },
                { label: "D", text: "性擇" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "過輕與過重（兩端極端表型）皆受到淘汰，僅中間值（約 3.2 kg）具最高適存度。",
                  "淘汰兩側極端並保留中間平均值的天擇即為「穩定天擇」。"
                ],
                conceptBasis: "穩定天擇降低性狀變異度，使族群集中在最佳中間值。",
                optionAnalysis: {
                  A: "錯誤。定向天擇會使族群平均體重單向往極輕或極重移動。",
                  B: "錯誤。分裂天擇會淘汰中間值而保留極輕與極重兩端。",
                  C: "正確。中間表型最具優勢，為穩定天擇經典案例。",
                  D: "錯誤。性擇涉及配偶選擇與交配競爭，與新生兒體重無關。"
                }
              }
            },
            {
              id: "bio-b1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "段考精選",
              stem: "關於現代生物分類「三域系統（細菌域、古菌域、真核域）」的敘述，下列何者正確？",
              options: [
                { label: "A", text: "古菌域與細菌域皆無核膜，故兩者之間的親緣關係最為接近" },
                { label: "B", text: "細菌域與古菌域的細胞壁主要成分皆為肽聚醣" },
                { label: "C", text: "三域系統主要是依據細胞壁有無與營養方式（自營／異營）所劃分" },
                { label: "D", text: "真核域生物包含原生生物、真菌、植物與動物，皆具有核膜" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "三域系統是烏斯依據核糖體 RNA（rRNA）分子序列親緣分析所建立。",
                  "古菌域不含肽聚醣且分子演化上較接近真核域；真核域涵蓋原生生物、真菌、植物與動物，皆具核膜。"
                ],
                conceptBasis: "三域依 rRNA 序列分群，古菌與真核親緣較近。",
                optionAnalysis: {
                  A: "錯誤。古菌域在分子親緣上與真核域較近，而非與細菌域較近。",
                  B: "錯誤。古菌細胞壁「不含」肽聚醣。",
                  C: "錯誤。三域是依據 16S/18S rRNA 分子序列劃分，非傳統形態與營養方式。",
                  D: "正確。真核域四大類群皆具核膜與膜狀胞器。"
                }
              }
            },
            {
              id: "bio-b1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養",
              stem: "比對甲、乙、丙、丁四種脊椎動物的細胞色素 c 胺基酸序列，測得兩兩之間的胺基酸差異數如下：甲–乙差 2 個、甲–丙差 14 個、乙–丙差 15 個、甲–丁差 28 個。下列哪一項親緣推論最合理？",
              options: [
                { label: "A", text: "甲與丁的親緣關係最近，共享最晚近的共同祖先" },
                { label: "B", text: "丙與丁的親緣關係比甲與乙更近" },
                { label: "C", text: "甲與乙的親緣關係最近，分歧演化時間最晚" },
                { label: "D", text: "胺基酸差異數越多代表兩物種越晚分開演化" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分子演化鐘原則：物種分歧時間越久，累積的胺基酸／DNA 序列差異越多；反之差異越少代表親緣越近、分歧越晚。",
                  "四者中甲–乙差異僅 2 個最少，故甲與乙親緣最近。"
                ],
                conceptBasis: "同源蛋白質或 DNA 序列差異越少，代表親緣關係越接近。",
                optionAnalysis: {
                  A: "錯誤。甲與丁差異高達 28 個，親緣最遠。",
                  B: "錯誤。甲與乙僅差 2 個，為四者中親緣最近的一對。",
                  C: "正確。甲–乙差異最少（2 個），代表兩者最近才自共同祖先分歧。",
                  D: "錯誤。差異數越多代表分開演化時間越早（越久遠）。"
                }
              }
            },
            {
              id: "bio-b1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "保育素養",
              stem: "某保育區因興建高速公路將原本連貫的森林切割成多塊孤立小棲地，導致當地穿山甲族群數量銳減並出現近親交配。此棲地破碎化最直接衝擊生物多樣性的哪兩個層次？",
              options: [
                { label: "A", text: "僅影響個體體型，不影響生物多樣性" },
                { label: "B", text: "同時降低遺傳多樣性與生態系多樣性" },
                { label: "C", text: "使遺傳多樣性大幅提升以對抗環境變遷" },
                { label: "D", text: "促進不同亞種間的基因交流" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "棲地破碎化阻斷族群間基因交流並引發近親交配與遺傳漂變，直接導致「遺傳多樣性」下降。",
                  "同時破壞完整森林棲地結構與邊緣效應，損害「生態系多樣性」（長期亦危及物種多樣性）。"
                ],
                conceptBasis: "棲地破壞與破碎化是當代生物多樣性喪失的首要威脅，可透過生態廊道緩解。",
                optionAnalysis: {
                  A: "錯誤。棲地破碎化對生物多樣性具全面性負面衝擊。",
                  B: "正確。孤立小族群近交降遺傳多樣性，森林割裂損生態系多樣性。",
                  C: "錯誤。小族群近親交配會導致對偶基因流失，遺傳多樣性下降。",
                  D: "錯誤。道路阻隔會「阻斷」而非促進基因交流。"
                }
              }
            },
            {
              id: "bio-b1-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 哈溫平衡",
              stem: "[超綱延伸] 某大型隨機交配的野生動物族群處於哈溫平衡狀態，已知體染色體隱性白化症（aa）的發病個體佔整個族群的 1%（0.01）。請問該族群中表型正常但攜帶白化基因的異型合子帶因者（Aa）約佔多少百分比？",
              options: [
                { label: "A", text: "18%" },
                { label: "B", text: "9%" },
                { label: "C", text: "10%" },
                { label: "D", text: "81%" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "由隱性純品系頻率 q² = 0.01，開根號得隱性等位基因頻率 q = 0.1。",
                  "由 p + q = 1，得顯性等位基因頻率 p = 0.9。",
                  "異型合子帶因者（Aa）頻率 = 2pq = 2 × 0.9 × 0.1 = 0.18，即 18%。"
                ],
                conceptBasis: "哈溫平衡：先由 q² 求 q，再由 p = 1 − q 計算 2pq。",
                optionAnalysis: {
                  A: "正確。2pq = 2 × 0.9 × 0.1 = 18%。",
                  B: "錯誤。9% 為 pq，漏乘係數 2。",
                  C: "錯誤。10%（0.1）是隱性等位基因頻率 q，並非帶因者個體比例。",
                  D: "錯誤。81%（0.81）是顯性純品系 AA（p²）的比例。"
                }
              }
            },
            {
              id: "bio-b1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "[超綱延伸] 生殖隔離",
              stem: "[超綱延伸] 馬（2n = 64）與驢（2n = 62）交配後可生出健康強壯的騾（2n = 63），但騾在減數分裂時因染色體無法正常配對而幾乎完全無法產生具生殖力的配子。馬與驢之間的此種生殖隔離屬於下列何者？",
              options: [
                { label: "A", text: "合子前隔離中的行為隔離" },
                { label: "B", text: "合子前隔離中的配子隔離" },
                { label: "C", text: "合子後隔離中的雜種不活" },
                { label: "D", text: "合子後隔離中的雜種不育" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "馬與驢能順利交配受精並發育為健康的成體騾，代表已跨越所有合子前隔離且非雜種不活。",
                  "但雜種騾無法正常進行減數分裂產生可育配子，屬於「合子後隔離中的雜種不育（Hybrid sterility）」。"
                ],
                conceptBasis: "合子後隔離三型：雜種不活（發育死亡）、雜種不育（無法生殖）、雜種衰敗（F2 退化）。",
                optionAnalysis: {
                  A: "錯誤。馬與驢可以交配，非行為隔離。",
                  B: "錯誤。精卵可順利結合形成受精卵，非配子隔離。",
                  C: "錯誤。騾能健康存活至成年，非雜種不活。",
                  D: "正確。雜種能存活但無法繁衍後代，為雜種不育經典案例。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
