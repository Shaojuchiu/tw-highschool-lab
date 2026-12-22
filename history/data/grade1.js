/* 高一必修歷史（臺灣史）講義與題庫資料 — 108 課綱 */
window.HISTORY_DATA_G1 = {
  gradeId: "h1",
  gradeLabel: "高一必修歷史（臺灣史）",
  semesters: [
    {
      semesterId: "h1-1",
      semesterLabel: "一上",
      bookTitle: "必修臺灣史上：多元族群、海洋貿易與清領日治",
      units: [
        /* ==================== Unit 1: h1-1-u1 (Ch1) ==================== */
        {
          id: "h1-1-u1",
          gradeId: "h1",
          gradeLabel: "高一",
          semesterId: "h1-1",
          semesterLabel: "一上",
          bookLabel: "必修臺灣史",
          track: "臺灣史",
          code: "Ch1",
          title: "史前南島語族、大航海時代與荷西鄭氏",
          subtitle: "從史前文化層、原住民部落聯盟到十七世紀東亞海洋貿易網絡",
          examTags: ["南島語族", "史前文化層", "大肚王國", "荷蘭 VOC", "西班牙", "鄭氏政權"],
          summary:
            "本單元以「多元族群」與「海洋臺灣」雙重視角切入，梳理臺灣史前文化演進與南島語族擴散假說，並剖析十七世紀大航海時代臺灣如何納入全球白銀與轉口貿易體系，比較荷蘭東印度公司、西班牙與鄭氏政權的統治策略及與原住民社會的互動。",
          lessons: {
            basic: {
              focus: "掌握臺灣史前三大時代代表遺址、南島語族定位，以及荷、西、鄭時期的基本統治據點與更迭年代。",
              keyPoints: [
                {
                  heading: "臺灣史前文化層與南島語族",
                  content:
                    "臺灣史前時代依器物與生業可分為舊石器時代（以臺東長濱文化為代表，已知用火、打製石器、採集漁獵）、新石器時代（大坌坑文化為早期代表，具粗繩紋陶；圓山文化見貝塚與磨製石器；卑南文化以石板棺與玉器聞名）及金屬器時代（新北十三行文化為代表，已具煉鐵技術並出土中國銅錢與玻璃珠，顯示跨海貿易）。臺灣原住民族語言屬南島語系，語言學與考古學「出臺灣說」指出臺灣為南島語族向東南亞與太平洋擴散的關鍵起點之一。",
                  formula: "舊石器（長濱：打製石器） → 新石器（大坌坑→圓山／卑南：磨製石器、製陶、農耕） → 金屬器（十三行：煉鐵、外來貿易）",
                  svgCaption: "臺灣史前文化層演進與代表特徵圖解",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣史前文化層演進圖">
  <defs>
    <marker id="hist-h1-1-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">臺灣史前文化層與生業技術演進</text>
  <rect x="28" y="182" width="424" height="52" rx="6" fill="#e2e8f0" stroke="#64748b"/>
  <text x="42" y="203" font-size="12" font-weight="700" fill="#1e293b">舊石器時代（約 50000～5000 年前）</text>
  <text x="42" y="222" font-size="11" fill="#334155">長濱文化（臺東八仙洞）｜打製礫石器、用火、漁獵採集</text>
  <rect x="28" y="116" width="424" height="54" rx="6" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="42" y="137" font-size="12" font-weight="700" fill="#1e3a8a">新石器時代（約 7000～2000 年前）</text>
  <text x="42" y="156" font-size="11" fill="#1e40af">大坌坑（繩紋陶）→ 圓山（貝塚）／卑南（石板棺、玉器）</text>
  <rect x="28" y="50" width="424" height="54" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="42" y="71" font-size="12" font-weight="700" fill="#78350f">金屬器時代（約 2000～400 年前）</text>
  <text x="42" y="90" font-size="11" fill="#92400e">十三行文化（新北八里）｜煉鐵作坊、瑪瑙珠、中國銅錢</text>
  <g class="svg-anno">
    <line x1="432" y1="180" x2="432" y2="108" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m1)"/>
    <text x="420" y="137" text-anchor="end" font-size="10" font-weight="700" fill="#0f766e">地層由下而上＝由古至今</text>
    <text x="420" y="71" text-anchor="end" font-size="10" font-weight="700" fill="#b45309">跨海貿易證據</text>
  </g>
</svg>`
                },
                {
                  heading: "十七世紀荷蘭、西班牙與鄭氏政權更迭",
                  content:
                    "1624 年荷蘭東印度公司（VOC）自澎湖轉進大員（今臺南安平），築熱蘭遮城與普羅民遮城，以臺灣作為連結日本、中國與東南亞的轉口貿易基地。1626 年西班牙為抗衡荷蘭並拓展對日、對中貿易及傳教，占領雞籠（和平島）築聖薩爾瓦多城，後擴及淡水紅毛城，直到 1642 年遭荷蘭驅逐。1661 年鄭成功攻臺，1662 年荷蘭長官揆一投降，鄭氏政權建立承天府，至 1683 年施琅攻克澎湖、鄭克塽降清而結束。",
                  formula: "1624 荷入大員 → 1626 西占北臺 → 1642 荷逐西 → 1662 鄭成功逐荷 → 1683 施琅克臺入清",
                  svgCaption: "十七世紀臺灣政權據點與更迭時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="十七世紀荷西鄭政權更迭時間軸">
  <defs>
    <marker id="hist-h1-1-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="26" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">十七世紀臺灣政權更迭時間軸（1624–1683）</text>
  <line x1="30" y1="128" x2="446" y2="128" stroke="#334155" stroke-width="2" marker-end="url(#hist-h1-1-u1-m2)"/>
  <rect x="34" y="54" width="212" height="46" rx="6" fill="#ffedd5" stroke="#ea580c"/>
  <text x="140" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">荷蘭 VOC（1624–1662）</text>
  <text x="140" y="91" text-anchor="middle" font-size="10" fill="#7c2d12">熱蘭遮城・大員轉口貿易</text>
  <rect x="66" y="152" width="114" height="46" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="123" y="171" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">西班牙（1626–1642）</text>
  <text x="123" y="189" text-anchor="middle" font-size="10" fill="#7f1d1d">雞籠・淡水北臺據點</text>
  <rect x="262" y="54" width="176" height="46" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="350" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">鄭氏政權（1662–1683）</text>
  <text x="350" y="91" text-anchor="middle" font-size="10" fill="#14532d">承天府・軍屯拓墾與東亞走私</text>
  <circle cx="42" cy="128" r="4" fill="#ea580c"/>
  <circle cx="68" cy="128" r="4" fill="#dc2626"/>
  <circle cx="176" cy="128" r="4" fill="#dc2626"/>
  <circle cx="256" cy="128" r="4" fill="#16a34a"/>
  <circle cx="430" cy="128" r="4" fill="#1d4ed8"/>
  <g class="svg-anno">
    <text x="42" y="116" text-anchor="middle" font-size="10" fill="#0f172a">1624</text>
    <text x="68" y="144" text-anchor="middle" font-size="10" fill="#991b1b">1626</text>
    <text x="176" y="144" text-anchor="middle" font-size="10" fill="#991b1b">1642</text>
    <text x="256" y="116" text-anchor="middle" font-size="10" fill="#166534">1662</text>
    <text x="430" y="116" text-anchor="middle" font-size="10" fill="#1d4ed8">1683</text>
    <text x="350" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">澎湖海戰後納入清帝國（清領起點）</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" fill="#475569">關鍵轉折：從海上商站→漢人農業移民與屯墾基地</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "十三行文化為何能證明臺灣史前晚期已具對外海洋貿易？荷蘭與西班牙在臺灣的主要據點分別位於何處？"
            },
            standard: {
              focus: "分析荷蘭 VOC 的東亞轉口貿易結構、原住民番社統治（地方會議、贌社、新港文書）與鄭氏政權的軍屯與海洋貿易策略。",
              keyPoints: [
                {
                  heading: "荷蘭東印度公司（VOC）轉口貿易與殖民統治",
                  content:
                    "VOC 以大員為樞紐，串聯巴達維亞（香料、胡椒、白銀）、中國大陸（生絲、瓷器）與日本（白銀、銅），同時輸出臺灣本土的鹿皮（銷日製甲冑）與蔗糖（銷日、波斯）。在統治方面，為確保對原住民的控制與稅收，VOC 透過武力討伐麻豆社等建立威權，並召開「地方會議」分區冊封長老；經濟上推行「贌社」制度，將番社貿易專賣權標售予漢商；文化上由傳教士（如干治士、尤羅伯）以羅馬拼音拼寫西拉雅語，形成「新港文書」（番仔契），成為日後清代土地契約的重要見證。為發展農墾，VOC 亦招募漢人來臺，實施「王田制」（土地歸公司所有），苛重人頭稅引發 1652 年郭懷一事件。",
                  formula: "VOC 經濟＝東亞轉口貿易（絲・銀・糖・鹿皮）＋王田制農墾＋贌社包稅；文化＝新港文書",
                  svgCaption: "十七世紀大員（臺灣）東亞轉口貿易網絡圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="荷蘭VOC大員東亞轉口貿易網絡圖">
  <defs>
    <marker id="hist-h1-1-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">荷蘭 VOC 大員轉口貿易網絡</text>
  <rect x="176" y="102" width="128" height="52" rx="8" fill="#fed7aa" stroke="#ea580c" stroke-width="1.5"/>
  <text x="240" y="124" text-anchor="middle" font-size="13" font-weight="700" fill="#9a3412">大員（臺灣）</text>
  <text x="240" y="143" text-anchor="middle" font-size="10" fill="#7c2d12">本土產出：鹿皮、蔗糖</text>
  <rect x="24" y="48" width="112" height="44" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="80" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">中國大陸</text>
  <text x="80" y="83" text-anchor="middle" font-size="10" fill="#1e40af">生絲、瓷器、藥材</text>
  <rect x="344" y="48" width="112" height="44" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="400" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#831843">日本長崎</text>
  <text x="400" y="83" text-anchor="middle" font-size="10" fill="#9d174d">白銀、銅錠</text>
  <rect x="164" y="196" width="152" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">巴達維亞（爪哇總部）</text>
  <text x="240" y="231" text-anchor="middle" font-size="10" fill="#14532d">香料、胡椒、歐洲銀幣</text>
  <line x1="136" y1="80" x2="176" y2="112" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m3)"/>
  <line x1="304" y1="112" x2="344" y2="80" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m3)"/>
  <line x1="240" y1="196" x2="240" y2="156" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m3)"/>
  <g class="svg-anno">
    <text x="128" y="114" text-anchor="end" font-size="10" font-weight="700" fill="#0369a1">絲瓷→大員</text>
    <text x="352" y="114" text-anchor="start" font-size="10" font-weight="700" fill="#0369a1">絲糖鹿皮→日本</text>
    <text x="348" y="130" text-anchor="start" font-size="10" fill="#be185d">換回日本白銀</text>
    <text x="250" y="182" text-anchor="start" font-size="10" font-weight="700" fill="#15803d">香料・資本補給</text>
  </g>
</svg>`
                },
                {
                  heading: "鄭氏政權的軍屯拓墾、文教建設與反海禁貿易",
                  content:
                    "鄭氏時期為解決軍糧不足與反清復明需求，將荷蘭王田改為「官田」，並推行「軍屯」（營盤田，今日高雄前鎮、左營、臺南新營、柳營等地名皆源於此），另鼓勵宗室文武開墾「私田（文武官田）」，使漢人拓墾重心由嘉南平原逐步向南北延伸，亦與中臺灣「大肚王國」（拍瀑拉族等部落聯盟）爆發衝突。文教上，鄭經時期參軍陳永華建臺南孔廟（「全臺首學」）、設學校並推行科舉制度，奠定漢人儒學傳統。對外貿易方面，面對清廷「海禁」與「遷界令」，鄭氏透過英國東印度公司（1670 年簽訂通商條約）與日本、東南亞維持走私貿易，並由鄭經參與三藩之亂一度反攻閩粵。",
                  formula: "土地＝官田＋私田＋軍屯（營盤田）｜文教＝陳永華建孔廟｜對外＝突破清廷遷界令、通商英日南洋",
                  svgCaption: "鄭氏政權土地制度與對外貿易結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="鄭氏政權內政軍屯與外貿結構圖">
  <defs>
    <marker id="hist-h1-1-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">鄭氏政權（東寧王國）治理支柱</text>
  <rect x="24" y="48" width="136" height="148" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="92" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">土地與拓墾</text>
  <text x="34" y="94" font-size="11" fill="#14532d">• 官田（承接王田）</text>
  <text x="34" y="116" font-size="11" fill="#14532d">• 私田（宗室文武）</text>
  <text x="34" y="138" font-size="11" fill="#14532d">• 營盤田（寓兵於農）</text>
  <text x="34" y="160" font-size="10" fill="#166534">地名遺緒：左營・新營</text>
  <rect x="172" y="48" width="136" height="148" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="240" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">文教與法制</text>
  <text x="182" y="94" font-size="11" fill="#0c4a6e">• 承天府＋天興萬年</text>
  <text x="182" y="116" font-size="11" fill="#0c4a6e">• 陳永華建臺南孔廟</text>
  <text x="182" y="138" font-size="11" fill="#0c4a6e">• 設學校、推行科舉</text>
  <text x="182" y="160" font-size="10" fill="#0369a1">移殖明代儒學與制度</text>
  <rect x="320" y="48" width="136" height="148" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="388" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">反海禁貿易</text>
  <text x="330" y="94" font-size="11" fill="#78350f">• 因應清廷遷界令</text>
  <text x="330" y="116" font-size="11" fill="#78350f">• 與英國設商館通商</text>
  <text x="330" y="138" font-size="11" fill="#78350f">• 走私中國絲貨銷日</text>
  <text x="330" y="160" font-size="10" fill="#b45309">進口火藥鉛鐵軍需</text>
  <g class="svg-anno">
    <rect x="24" y="210" width="432" height="32" rx="6" fill="#f1f5f9" stroke="#94a3b8"/>
    <text x="240" y="230" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">原漢衝突焦點：軍屯北擴與中部「大肚王國」（拍瀑拉族等）發生武裝衝突</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "荷蘭時期的「贌社」制度與「新港文書」各自扮演什麼歷史角色？鄭氏軍屯對臺灣地名與原漢關係造成何種影響？"
            },
            advanced: {
              focus: "[超綱延伸] 探討大肚王國跨族群聯盟政治結構、荷鄭對原住民勞役與主權觀念差異，以及十七世紀白銀貿易波動與鄭氏興衰。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 大肚王國與原住民部落聯盟的政治韌性",
                  content:
                    "十七世紀臺灣中西部平原並非無主之地，而是存在以拍瀑拉族（Papora）為首，聯合巴布薩、巴宰、洪雅、道卡斯等平埔族群組成的跨部落聯盟，荷蘭文獻稱其首領為「白晝之王」（Quataong），學界稱為「大肚王國」（Kingdom of Middag）。面對荷蘭 VOC 欲打通南北陸路，大肚王國於 1644–1645 年遭荷軍征伐後雖名義上簽署和約，卻成功爭取「不接受基督教傳教」與維持內部自治的條件；鄭氏時期為解決軍糧北上屯墾，與沙轆社等大肚王國成員爆發慘烈衝突，顯示原住民族在殖民與屯墾壓力下展現的政治協商與武裝抵抗主體性。",
                  formula: "大肚王國（跨族群部落聯盟）⇄ 荷蘭（武力壓迫＋有條件自治和約）⇄ 鄭氏（軍屯衝突、北進受阻）",
                  svgCaption: "[超綱延伸] 大肚王國與外來政權互動結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="大肚王國與荷鄭互動關係圖">
  <defs>
    <marker id="hist-h1-1-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 大肚王國與荷、鄭互動模式</text>
  <rect x="160" y="44" width="160" height="54" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="240" y="66" text-anchor="middle" font-size="12" font-weight="700" fill="#5b21b6">大肚王國（白晝之王）</text>
  <text x="240" y="84" text-anchor="middle" font-size="10" fill="#6d28d9">拍瀑拉・巴布薩・巴宰・洪雅聯盟</text>
  <rect x="26" y="138" width="194" height="94" rx="8" fill="#ffedd5" stroke="#ea580c"/>
  <text x="123" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">荷蘭 VOC 互動（1644–1661）</text>
  <text x="36" y="180" font-size="10" fill="#7c2d12">• 目的：打通大員至淡水南北陸路</text>
  <text x="36" y="198" font-size="10" fill="#7c2d12">• 結果：武力征伐後簽訂有限和約</text>
  <text x="36" y="216" font-size="10" fill="#7c2d12">• 自主權：拒絕傳教士入駐、維持自治</text>
  <rect x="260" y="138" width="194" height="94" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="357" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">鄭氏政權互動（1661–1683）</text>
  <text x="270" y="180" font-size="10" fill="#14532d">• 目的：軍屯拓墾解決缺糧危機</text>
  <text x="270" y="198" font-size="10" fill="#14532d">• 結果：1670 沙轆社之役慘烈鎮壓</text>
  <text x="270" y="216" font-size="10" fill="#14532d">• 影響：族群內移，直至清代林爽文後瓦解</text>
  <g class="svg-anno">
    <line x1="196" y1="98" x2="140" y2="134" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m5)"/>
    <line x1="284" y1="98" x2="340" y2="134" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m5)"/>
    <text x="122" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#c2410c">談判與自治</text>
    <text x="358" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">土地資源爭奪</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 東亞白銀危機、小冰期與鄭氏海商帝國的結構困境",
                  content:
                    "從全球史視角觀察，十七世紀東亞面臨「小冰期」氣候異常與白銀供給波動：1630 年代日本德川幕府推行鎖國（僅留長崎出島與荷、中貿易），1668 年後更限制白銀出口改以銅替代；同時清廷自 1661 年厲行「遷界令」，內遷東南沿海居民三十至五十里，切斷鄭氏的生絲與糧食來源。鄭氏政權雖憑藉龐大商船隊（山五商、海五商網絡）與英國東印度公司合作，仍因三藩之亂戰費消耗與清廷收編施琅水師而陷入財政與軍事雙重困局。",
                  formula: "日本限銀出銅 ＋ 清廷遷界封鎖 ＋ 三藩戰費消耗 → 鄭氏海商財政萎縮（1683 降清）",
                  svgCaption: "[超綱延伸] 十七世紀東亞白銀與鄭氏貿易結構危機",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="十七世紀東亞白銀貿易與鄭氏結構困境圖">
  <defs>
    <marker id="hist-h1-1-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 鄭氏海商體系的外部衝擊（1660s–1680s）</text>
  <rect x="24" y="48" width="132" height="62" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="90" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">清廷海禁與遷界令</text>
  <text x="90" y="90" text-anchor="middle" font-size="10" fill="#7f1d1d">切斷生絲、糧食與人力</text>
  <rect x="174" y="48" width="132" height="62" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">日本長崎限銀出口</text>
  <text x="240" y="90" text-anchor="middle" font-size="10" fill="#78350f">1668 後改以銅錠交易</text>
  <rect x="324" y="48" width="132" height="62" rx="6" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="390" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">三藩之亂戰費消耗</text>
  <text x="390" y="90" text-anchor="middle" font-size="10" fill="#312e81">鄭經西征失利財政告急</text>
  <rect x="114" y="156" width="252" height="68" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="1.5"/>
  <text x="240" y="180" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">鄭氏財政萎縮與防務空虛</text>
  <text x="240" y="200" text-anchor="middle" font-size="10" fill="#334155">對外轉口利潤驟減 → 1683 澎湖海戰敗於施琅</text>
  <g class="svg-anno">
    <line x1="90" y1="110" x2="170" y2="152" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m6)"/>
    <line x1="240" y1="110" x2="240" y2="152" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m6)"/>
    <line x1="390" y1="110" x2="310" y2="152" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hist-h1-1-u1-m6)"/>
    <text x="240" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">全球史視角：區域政權興衰深受東亞貿易與貨幣流動牽動</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "荷蘭與鄭氏面對大肚王國的策略為何出現明顯差異？清廷遷界令與日本限銀政策如何共同削弱鄭氏政權？"
            }
          },
          confusions: [
            {
              title: "荷蘭 VOC 與西班牙在臺灣統治重點比較",
              compareTable: {
                headers: ["統治項目", "荷蘭東印度公司（1624–1662）", "西班牙（1626–1642）"],
                rows: [
                  ["主要據點", "南臺灣大員（熱蘭遮城、普羅民遮城）", "北臺灣雞籠（聖薩爾瓦多城）、淡水（聖多明哥城）"],
                  ["核心動機", "商業利潤最大化、東亞轉口貿易與農墾收稅", "防堵荷蘭切斷馬尼拉商路、拓展對中對日貿易與天主教傳教"],
                  ["原住民政策", "地方會議、贌社包稅、基督教新教教育與新港文書", "天主教傳教（道明會）、拉攏馬賽人進行硫磺與鹿皮交換"],
                  ["撤出原因", "1662 年鄭成功攻臺，揆一投降撤離", "馬尼拉殖民地兵力吃緊，1642 年遭荷蘭出兵驅逐"]
                ]
              },
              trapAlert: "常見誤區：誤以為淡水紅毛城最早由荷蘭人興建。其實 1628 年西班牙人先建聖多明哥城，1642 年荷蘭人擊退西班牙後才於原址重建磚石堡壘（安東尼堡），即今日紅毛城主堡。"
            },
            {
              title: "臺灣史前三大時代遺址與特徵辨析",
              compareTable: {
                headers: ["時代分期", "代表文化", "關鍵器物與生業特徵"],
                rows: [
                  ["舊石器時代", "長濱文化（臺東）", "打製礫石器、已知用火、無陶器與農耕，純採集漁獵"],
                  ["新石器時代", "大坌坑、圓山、卑南文化", "磨製石器、陶器（繩紋陶）、農耕定居、貝塚、石板棺與玉器"],
                  ["金屬器時代", "十三行文化（新北）", "煉鐵作坊、鐵器與玻璃珠、中國銅錢（跨海貿易確證）"]
                ]
              },
              trapAlert: "常見誤區：把「玉器」歸類為金屬器時代。臺灣史前玉器（如花蓮豐田玉製成的人獸形玉玦）主要興盛於新石器時代中晚期的卑南文化，並非金屬器時代才出現。"
            }
          ],
          questions: [
            {
              id: "hist-h1-1-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "考古學家在臺灣北部某處遺址發掘出煉鐵作坊遺構、瑪瑙珠、玻璃環以及唐宋時期的中國銅錢。該遺址最可能屬於下列哪一史前文化？",
              options: [
                { label: "A", text: "十三行文化" },
                { label: "B", text: "長濱文化" },
                { label: "C", text: "大坌坑文化" },
                { label: "D", text: "卑南文化" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識關鍵器物：煉鐵作坊代表已進入金屬器時代；中國銅錢與玻璃環反映跨海貿易交流。",
                  "對應臺灣史前文化：新北八里十三行文化為金屬器時代代表，具備煉鐵技術與豐富外來貿易品。"
                ],
                conceptBasis: "臺灣史前時代分期與代表遺址特徵。",
                optionAnalysis: {
                  A: "正確：十三行文化屬金屬器時代，出土煉鐵爐、鐵渣、玻璃珠與中國銅錢，與題幹完全吻合。",
                  B: "錯誤：長濱文化屬舊石器時代，僅使用打製礫石器，尚未出現陶器與金屬器。",
                  C: "錯誤：大坌坑文化屬新石器時代早期，以粗繩紋陶為代表，無煉鐵技術。",
                  D: "錯誤：卑南文化屬新石器時代晚期，以石板棺與玉器聞名，尚未進入煉鐵階段。"
                }
              }
            },
            {
              id: "hist-h1-1-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "1626 年西班牙艦隊登陸臺灣北部並興建聖薩爾瓦多城，其占領北臺灣的主要戰略動機為何？",
              options: [
                { label: "A", text: "協助明朝政府清剿鄭芝龍海商勢力" },
                { label: "B", text: "反制荷蘭在大員的商業威脅並拓展對日、對中貿易及傳教" },
                { label: "C", text: "開闢甘蔗與稻米大規模農場以供應馬尼拉軍糧" },
                { label: "D", text: "與大肚王國結盟夾擊駐守澎湖的明軍" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "回顧 1624 年荷蘭進駐大員後，威脅西班牙馬尼拉往來中國與日本的海上航線。",
                  "西班牙遂於 1626 年占領雞籠（和平島），兼具商業據點與天主教傳教跳板功能。"
                ],
                conceptBasis: "十七世紀大航海時代荷、西在東亞的商業與殖民競逐。",
                optionAnalysis: {
                  A: "錯誤：西班牙並未與明朝結盟清剿鄭芝龍，反而試圖與中國商船進行自由貿易。",
                  B: "正確：西班牙為避免荷蘭壟斷東亞航路並切斷馬尼拉商貿，故進占北臺作為貿易與傳教前哨。",
                  C: "錯誤：大規模招募漢人拓墾蔗糖與稻米的是南臺灣的荷蘭 VOC，非北臺西班牙。",
                  D: "錯誤：1626 年荷蘭已撤出澎湖，且西班牙並未與中部大肚王國結盟攻打明軍。"
                }
              }
            },
            {
              id: "hist-h1-1-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "荷蘭東印度公司在臺灣推行「贌社」制度，由漢商透過公開競標取得特定原住民部落的貿易專賣權。關於此制度對當時原住民社會的影響，下列敘述何者最為適切？",
              options: [
                { label: "A", text: "原住民因直接與荷蘭總部議價，鹿皮售價大幅提高" },
                { label: "B", text: "漢商為償還高額標金，常壓低收購價或高價售出日用品，加重原住民剝削" },
                { label: "C", text: "贌社促使原住民全面放棄狩獵，轉型為稻作定居農民" },
                { label: "D", text: "該制度僅實施於高山原住民部落，平埔族群並未納入" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "理解「贌社」機制：VOC 將番社貿易獨占權標售給出價最高的漢商（贌商），以坐收穩定包稅。",
                  "推論社會經濟後果：漢商承擔高昂標金風險，為賺取利潤往往以不平等條件交易，並促使鹿群過度獵捕。"
                ],
                conceptBasis: "荷蘭 VOC 贌社制度的運作機制與原漢經濟關係。",
                optionAnalysis: {
                  A: "錯誤：贌社屬於包稅獨占貿易，原住民無法自由議價，反而喪失議價空間。",
                  B: "正確：贌商須負擔高額競標金，遂以高價日常用品換取低價鹿皮，加劇對原住民的經濟剝削。",
                  C: "錯誤：贌社刺激鹿皮需求，短期內反而強化狩獵經濟而非促成全面稻作化。",
                  D: "錯誤：贌社主要施行於荷蘭統治力所及的西部平原平埔番社。"
                }
              }
            },
            {
              id: "hist-h1-1-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "臺南地區流傳多份清代土地買賣契約，契約上同時並列漢字與羅馬拼音文字（俗稱「番仔契」）。這種現象最能說明下列何項歷史事實？",
              options: [
                { label: "A", text: "清廷官方為便利徵稅，強制原住民學習拉丁文" },
                { label: "B", text: "鄭氏時期陳永華在孔廟推行雙語文字教育" },
                { label: "C", text: "荷蘭傳教士創製的新港文書在荷蘭撤離後仍長期被原住民用於立契維權" },
                { label: "D", text: "十九世紀開港通商後，西方傳教士首度為平埔族創製拼音文字" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識史料名稱：「漢字與羅馬拼音並列之土地契約」即「新港文書」（番仔契）。",
                  "追溯源流與延續性：荷蘭傳教士以羅馬字拼寫西拉雅語，荷蘭離臺後西拉雅族仍世代沿用至十九世紀初。"
                ],
                conceptBasis: "荷治時期文化遺緒與新港文書的歷史價值。",
                optionAnalysis: {
                  A: "錯誤：清廷並未推廣拉丁文，羅馬拼音源自荷蘭傳教士而非清朝官方。",
                  B: "錯誤：陳永華推行的是漢文儒學與科舉，與羅馬拼音無關。",
                  C: "正確：新港文書由荷蘭傳教士創製，清代西拉雅族人仍藉此與漢人訂定雙語地契，延續逾百年。",
                  D: "錯誤：平埔族羅馬拼音文字早在十七世紀荷治時期即已出現，遠早於 1860 年開港。"
                }
              }
            },
            {
              id: "hist-h1-1-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "鄭氏政權在臺灣實施「寓兵於農」的軍屯政策，今日臺灣南部許多地名（如左營、前鎮、新營、柳營）皆源於此。鄭氏採取此政策最直接的背景原因為何？",
              options: [
                { label: "A", text: "清廷實施海禁與遷界令，且大批軍民隨鄭軍渡臺導致糧食嚴重短缺" },
                { label: "B", text: "荷蘭撤離前焚毀全臺農田，迫使鄭軍重開水利" },
                { label: "C", text: "英國東印度公司要求鄭氏大量出口稻米換取火藥" },
                { label: "D", text: "原住民部落主動獻地請求鄭軍駐防" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視 1661–1662 年鄭軍攻臺初期處境：數萬軍民急需糧食，加上清廷厲行遷界令斷絕沿海補給。",
                  "連結政策目標：為求自給自足並維持戰力，遂推行營盤田軍屯制度。"
                ],
                conceptBasis: "鄭氏時期軍屯制度的背景與影響。",
                optionAnalysis: {
                  A: "正確：大量軍眷渡臺與清廷遷界封鎖引發嚴重糧荒，故推行軍屯以求糧食自給。",
                  B: "錯誤：荷蘭撤離時依約移交物資，並未焚毀全臺農田。",
                  C: "錯誤：鄭氏對外主要以蔗糖、鹿皮及轉口絲貨換取軍火，並非以稻米大量換火藥。",
                  D: "錯誤：鄭氏軍屯北進反而侵害原住民獵場與耕地，引發激烈原漢衝突。"
                }
              }
            },
            {
              id: "hist-h1-1-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "關於十七世紀荷蘭東印度公司與鄭氏政權統治臺灣的比較，下列敘述何者錯誤？",
              options: [
                { label: "A", text: "兩者皆將臺灣納入東亞海洋貿易網絡，並與日本長崎保持重要商貿往來" },
                { label: "B", text: "荷蘭以王田制掌控土地所有權，鄭氏則將王田改為官田並增設私田與營盤田" },
                { label: "C", text: "荷蘭透過地方會議冊封原住民長老，鄭氏則在臺南興建孔廟推廣儒學教育" },
                { label: "D", text: "荷蘭與鄭氏皆在臺灣實施全面性的科舉考試，並允許漢人自由購置私有土地" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "題目要求選出「錯誤」的敘述，須逐一核對荷、鄭兩政權的制度差異。",
                  "荷蘭 VOC 為商業公司，從未實施科舉考試，且在王田制下漢人僅為佃農，不具土地所有權。"
                ],
                conceptBasis: "荷治與鄭氏時期政治、土地與文教制度比較。",
                optionAnalysis: {
                  A: "不選（敘述正確）：荷蘭與鄭氏均高度依賴對日貿易，輸出蔗糖、鹿皮與中國絲貨。",
                  B: "不選（敘述正確）：鄭氏承接荷蘭王田改稱官田，並發展宗室文武私田與軍隊營盤田。",
                  C: "不選（敘述正確）：地方會議為荷蘭控制番社之舉，陳永華建孔廟為鄭氏文教建設。",
                  D: "正確（本敘述錯誤）：荷蘭時期並無科舉制度，且王田制下土地歸公司所有，漢人不得自由購置私有田產。"
                }
              }
            },
            {
              id: "hist-h1-1-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 荷蘭文獻記載，1645 年中部原住民聯盟「大肚王國」首領白晝之王在與荷蘭締結和約時，雖同意讓荷蘭人自由通行領地，卻堅決拒絕荷蘭傳教士進入其轄區傳教。此史實最能印證下列何種史學觀點？",
              options: [
                { label: "A", text: "荷蘭在臺灣全島建立絕對集權統治，原住民完全無力議價" },
                { label: "B", text: "大肚王國已先接受西班牙天主教洗禮，故排斥新教傳教士" },
                { label: "C", text: "原住民族部落聯盟具備政治主體性，能在武力失衡下進行有限度外交協商" },
                { label: "D", text: "荷蘭東印度公司因缺乏傳教意願，主動放棄中臺灣布道" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "解讀史料關鍵：大肚王國雖遭荷軍武力施壓而簽約，卻成功守住「拒絕傳教士入駐」與內部自治底線。",
                  "連結當代原住民族史觀：破除「原住民被動受治」刻板印象，看見其外交談判與自主韌性。"
                ],
                conceptBasis: "[超綱延伸] 大肚王國跨部落聯盟與殖民政權的協商關係。",
                optionAnalysis: {
                  A: "錯誤：荷蘭未能完全控制中部大肚王國的內部信仰與治理，並非絕對集權。",
                  B: "錯誤：西班牙勢力主要限於北臺雞籠與淡水，並未使中部大肚王國普遍改宗天主教。",
                  C: "正確：大肚王國以通行權換取宗教與內部自治，展現部落聯盟的政治主體性與外交彈性。",
                  D: "錯誤：荷蘭傳教士高度積極推動教化以鞏固統治，係因大肚王國堅持才未能進入。"
                }
              }
            },
            {
              id: "hist-h1-1-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 1670 年鄭經與英國東印度公司簽訂通商條約，允許英商在臺設立商館。從十七世紀後半葉的東亞經貿局勢觀察，鄭氏積極拉攏英國商人的最核心考量為何？",
              options: [
                { label: "A", text: "鄭氏欲藉英國艦隊攻打巴達維亞並奪取爪哇" },
                { label: "B", text: "英國已占領馬尼拉，掌握整個東南亞香料航線" },
                { label: "C", text: "日本德川幕府禁止鄭氏商船赴長崎，鄭氏改以倫敦為主要市場" },
                { label: "D", text: "清廷遷界令與荷蘭反撲使鄭氏急需火藥軍需與替代貿易管道" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "定位 1670 年時空背景：清廷實施海禁遷界令，且荷蘭與清朝一度聯手對抗鄭氏（清荷聯軍）。",
                  "分析鄭氏戰略需求：英國東印度公司正與荷蘭競爭，鄭氏藉引入英商取得火藥、鉛、鐵等戰略物資並擴展南洋市場。"
                ],
                conceptBasis: "[超綱延伸] 十七世紀東亞海權競逐與鄭英通商的戰略背景。",
                optionAnalysis: {
                  A: "錯誤：鄭氏並無遠征爪哇巴達維亞的計畫，戰略重心仍在反清與維持東亞商路。",
                  B: "錯誤：馬尼拉始終由西班牙統治，並非英國占領。",
                  C: "錯誤：德川幕府並未禁止鄭氏商船赴長崎，鄭氏仍持續與日本進行貿易。",
                  D: "正確：在清廷封鎖與荷蘭敵對下，鄭氏引進英國勢力以取得軍火物資並制衡荷蘭、開拓外貿。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 2: h1-1-u2 (Ch2) ==================== */
        {
          id: "h1-1-u2",
          gradeId: "h1",
          gradeLabel: "高一",
          semesterId: "h1-1",
          semesterLabel: "一上",
          bookLabel: "必修臺灣史",
          track: "臺灣史",
          code: "Ch2",
          title: "清代臺灣的統治變遷、農商社會與開港通商",
          subtitle: "從消極治臺、一田二主與郊商貿易，到 1860 開港轉型與建省自強",
          examTags: ["渡臺禁令", "一田二主", "分類械鬥", "郊商", "1860開港", "牡丹社事件", "劉銘傳"],
          summary:
            "清廷自 1683 年領臺後，政策歷經「消極防範（渡臺禁令、劃界封山）」到 1874 年牡丹社事件後的「積極治理（開山撫番、1885 建省）」。經濟上則由移墾社會的「一田二主」、水利興修與兩岸郊商貿易，於 1860 年開港後轉向國際市場的茶、糖、樟腦出口，重塑臺灣南北政經重心。",
          lessons: {
            basic: {
              focus: "掌握清初消極治臺政策、移墾社會特徵，以及 1860 年開港通商與牡丹社事件後的政策轉折。",
              keyPoints: [
                {
                  heading: "清初消極治臺、渡臺禁令與移墾社會",
                  content:
                    "1683 年施琅攻臺後力主留臺，清廷遂於 1684 年設臺灣府（隸屬福建省，下轄臺灣、鳳山、諸羅三縣）。為防範臺灣成為反清基地與原漢衝突，清廷推行「渡臺禁令」（須申請照單、禁攜家眷，導致男多女少的「羅漢腳」群體）與「劃界封山」（設土牛紅線區隔漢人與原住民界線）。移墾社會因水源、土地與祖籍利益競爭，常爆發「分類械鬥」（閩粵械鬥、漳泉械鬥）與民變（朱一貴、林爽文、戴潮春三大民變），並形成以原鄉神明為主的祭祀圈與唐山祖／開臺祖宗族組織。",
                  formula: "1684 臺灣府（隸福建）＋渡臺禁令（羅漢腳）＋劃界封山（土牛溝）→ 械鬥與民變頻仍",
                  svgCaption: "清代前中期治臺政策與移墾社會結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清初消極治臺與移墾社會關係圖">
  <defs>
    <marker id="hist-h1-1-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">清初消極治臺與移墾社會結構</text>
  <rect x="24" y="46" width="190" height="82" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="119" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">消極防範政策</text>
  <text x="34" y="88" font-size="10" fill="#1e40af">• 渡臺禁令：嚴禁攜眷、限渡</text>
  <text x="34" y="106" font-size="10" fill="#1e40af">• 劃界封山：立碑挖土牛溝</text>
  <text x="34" y="121" font-size="10" fill="#1e40af">• 班兵制度：駐軍三年一換</text>
  <rect x="266" y="46" width="190" height="82" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="361" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">移墾社會現象</text>
  <text x="276" y="88" font-size="10" fill="#78350f">• 男多女少：「羅漢腳」流動人口</text>
  <text x="276" y="106" font-size="10" fill="#78350f">• 社會衝突：閩粵／漳泉分類械鬥</text>
  <text x="276" y="121" font-size="10" fill="#78350f">• 三大民變：朱一貴、林爽文、戴潮春</text>
  <rect x="64" y="162" width="352" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="184" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">由「唐山化」走向「土著化（內地化）」</text>
  <text x="240" y="204" text-anchor="middle" font-size="10" fill="#14532d">十九世紀中葉後：原鄉神明→跨族群媽祖信仰｜唐山祖→開臺祖宗族</text>
  <text x="240" y="222" text-anchor="middle" font-size="10" fill="#15803d">科舉文風興盛、定居認同增強，械鬥漸減</text>
  <g class="svg-anno">
    <line x1="214" y1="87" x2="262" y2="87" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m1)"/>
    <line x1="361" y1="128" x2="310" y2="158" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m1)"/>
    <text x="238" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">誘發</text>
  </g>
</svg>`
                },
                {
                  heading: "1860 開港通商、牡丹社事件與建省自強",
                  content:
                    "1858 年《天津條約》與 1860 年《北京條約》後，臺灣正式開放四口通商（北部淡水、雞籠；南部安平、打狗），洋行進駐收購茶、糖、樟腦，西方傳教士（北部馬偕、南部馬雅各與巴克禮）亦帶來現代醫療與教育。1874 年日本藉口琉球漂民遇害發動「牡丹社事件」出兵屏東，震驚清廷。清廷派沈葆楨來臺，推動「廢除渡臺禁令、開山撫番、增設臺北府、築億載金城」；1884 年清法戰爭波及雞籠與淡水後，清廷於 1885 年正式建省，首任巡撫劉銘傳推動鐵路（基隆—新竹）、電報、郵政、新式學堂與清賦（土地丈量），成為臺灣現代化先聲。",
                  formula: "1860 四口開港（茶・糖・樟腦）→ 1874 牡丹社事件（沈葆楨積極治理）→ 1885 建省（劉銘傳現代化）",
                  svgCaption: "清末臺灣開港與積極治臺轉折時間軸",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清末開港與積極治理轉折圖">
  <defs>
    <marker id="hist-h1-1-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">清末臺灣政經轉折三大里程碑（1860–1891）</text>
  <rect x="24" y="48" width="132" height="142" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="90" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">1860 開港通商</text>
  <text x="34" y="90" font-size="10" fill="#0c4a6e">• 淡水、雞籠、安平、打狗</text>
  <text x="34" y="109" font-size="10" fill="#0c4a6e">• 茶與樟腦帶動北臺崛起</text>
  <text x="34" y="128" font-size="10" fill="#0c4a6e">• 蔗糖穩固南臺出口</text>
  <text x="34" y="147" font-size="10" fill="#0c4a6e">• 馬偕・馬雅各醫療傳教</text>
  <text x="34" y="168" font-size="10" font-weight="700" fill="#0369a1">經濟重心漸北移</text>
  <rect x="174" y="48" width="132" height="142" rx="8" fill="#ffedd5" stroke="#ea580c"/>
  <text x="240" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#9a3412">1874 牡丹社事件</text>
  <text x="184" y="90" font-size="10" fill="#7c2d12">• 日軍出兵屏東恆春</text>
  <text x="184" y="109" font-size="10" fill="#7c2d12">• 沈葆楨：廢渡臺禁令</text>
  <text x="184" y="128" font-size="10" fill="#7c2d12">• 推動開山撫番、築砲臺</text>
  <text x="184" y="147" font-size="10" fill="#7c2d12">• 奏設臺北府與恆春縣</text>
  <text x="184" y="168" font-size="10" font-weight="700" fill="#c2410c">消極 → 積極治臺</text>
  <rect x="324" y="48" width="132" height="142" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="390" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">1885 臺灣建省</text>
  <text x="334" y="90" font-size="10" fill="#14532d">• 清法戰爭後提升位階</text>
  <text x="334" y="109" font-size="10" fill="#14532d">• 劉銘傳任首任巡撫</text>
  <text x="334" y="128" font-size="10" fill="#14532d">• 築鐵路、電報、郵政</text>
  <text x="334" y="147" font-size="10" fill="#14532d">• 清賦丈量與減四留六</text>
  <text x="334" y="168" font-size="10" font-weight="700" fill="#15803d">現代化基礎啟蒙</text>
  <g class="svg-anno">
    <line x1="156" y1="118" x2="171" y2="118" stroke="#334155" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m2)"/>
    <line x1="306" y1="118" x2="321" y2="118" stroke="#334155" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m2)"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">外部危機（開港、牡丹社、清法戰爭）驅動清廷強化臺灣海防與建設</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "清廷為何在 1874 年牡丹社事件後改採積極治臺政策？沈葆楨與劉銘傳各自有哪些代表建設？"
            },
            standard: {
              focus: "剖析清代「一田二主」土地租佃關係、水利工程與郊商貿易，以及開港後茶、糖、樟腦對臺灣空間與社會結構的改變。",
              keyPoints: [
                {
                  heading: "一田二主（大小租制）、水利興修與郊商貿易",
                  content:
                    "清代臺灣拓墾多採「墾照制」：具財勢的「墾首（大租戶）」向官府請領墾照（或向原住民承墾番地），再招佃農（小租戶）開墾並收取「大租」；日後小租戶致富後又將田地轉租予實際耕作的「現耕佃人」收取「小租」，形成同一塊田同時存在大租權與小租權的「一田二主」制（至日治 1904 年才由總督府以公債收買大租權廢除）。水利方面，康熙至嘉慶年間由民間集資修築三大埤圳——彰化八堡圳（施世榜）、臺北瑠公圳（郭錫瑠）、高雄曹公圳（鳳山知縣曹謹督修），使米糖產量大增。商業上，乾隆至道光年間臺灣以「一府二鹿三艋舺」（臺南、鹿港、萬華）為對渡大陸核心港口，商人依貿易地區或貨品組成「郊」（如臺南三郊：北郊、南郊、糖郊），兼具商業同業公會與地方公益機能。",
                  formula: "墾首（大租戶，納正供）←大租← 佃戶（小租戶，實際田主）←小租← 現耕佃人",
                  svgCaption: "清代臺灣「一田二主」土地租佃層級圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清代一田二主大小租制結構圖">
  <defs>
    <marker id="hist-h1-1-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">清代臺灣「一田二主」大小租層級結構</text>
  <rect x="28" y="48" width="110" height="44" rx="6" fill="#e2e8f0" stroke="#475569"/>
  <text x="83" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">清朝官府</text>
  <text x="83" y="83" text-anchor="middle" font-size="10" fill="#334155">發給墾照・徵正供</text>
  <rect x="184" y="48" width="124" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="246" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">大租戶（墾首）</text>
  <text x="246" y="83" text-anchor="middle" font-size="10" fill="#78350f">名義業主・收大租</text>
  <rect x="184" y="122" width="124" height="44" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="246" y="141" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">小租戶（原佃）</text>
  <text x="246" y="157" text-anchor="middle" font-size="10" fill="#1e40af">實質田主・收小租</text>
  <rect x="184" y="196" width="124" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="246" y="215" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">現耕佃人</text>
  <text x="246" y="231" text-anchor="middle" font-size="10" fill="#14532d">實際耕作・繳小租</text>
  <line x1="184" y1="70" x2="142" y2="70" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m3)"/>
  <line x1="246" y1="122" x2="246" y2="96" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m3)"/>
  <line x1="246" y1="196" x2="246" y2="170" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m3)"/>
  <g class="svg-anno">
    <text x="163" y="62" text-anchor="middle" font-size="10" font-weight="700" fill="#0f766e">納正供</text>
    <text x="236" y="112" text-anchor="end" font-size="10" font-weight="700" fill="#0f766e">繳大租（約10%）</text>
    <text x="236" y="186" text-anchor="end" font-size="10" font-weight="700" fill="#0f766e">繳小租（約40–50%）</text>
    <rect x="330" y="114" width="132" height="84" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="396" y="135" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">後續演變</text>
    <text x="338" y="154" font-size="10" fill="#7f1d1d">• 劉銘傳：減四留六</text>
    <text x="338" y="170" font-size="10" fill="#7f1d1d">  改由小租戶納賦</text>
    <text x="338" y="188" font-size="10" fill="#7f1d1d">• 1904 日治徹底廢除</text>
  </g>
</svg>`
                },
                {
                  heading: "開港後茶、糖、樟腦出口與南北政經重心轉移",
                  content:
                    "1860 年開港通商後，臺灣經濟由傳統「對中國大陸的區域米糖貿易（郊商主導）」轉向「面向歐美日的國際商品經濟（洋行與買辦崛起）」。三大出口品中，蔗糖主要產於南部平原，仍占南臺出口大宗；茶葉（烏龍茶、包種茶）與樟腦則主要產於中北部丘陵山區（如桃竹苗與臺北盆地周邊），經淡水港出口，大稻埕取代泥沙淤積的艋舺成為北臺茶葉精製與商業中心。由於茶與樟腦出口值遠超蔗糖，加上樟腦開採深入淺山原住民領域引發激烈原漢衝突，促使清廷增設臺北府，並在劉銘傳時期推動臺北城建設，臺灣政治與經濟重心正式由南轉北。",
                  formula: "開港前：南米糖・郊商・一府二鹿三艋舺 → 開港後：北茶樟腦＋南蔗糖・洋行買辦・大稻埕與臺北崛起",
                  svgCaption: "1860 開港前後臺灣經濟結構與空間重心變化圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1860開港前後臺灣經濟與重心變化圖">
  <defs>
    <marker id="hist-h1-1-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1860 開港通商前後：商品結構與重心轉移</text>
  <rect x="24" y="48" width="192" height="156" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="120" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">開港前（1684–1859）</text>
  <text x="34" y="94" font-size="11" fill="#78350f">• 主力商品：稻米、蔗糖</text>
  <text x="34" y="116" font-size="11" fill="#78350f">• 貿易對象：中國大陸沿岸</text>
  <text x="34" y="138" font-size="11" fill="#78350f">• 商業組織：傳統「郊商」</text>
  <text x="34" y="160" font-size="11" fill="#78350f">• 核心港口：府城、鹿港、艋舺</text>
  <text x="34" y="184" font-size="11" font-weight="700" fill="#b45309">空間重心：中南部平原</text>
  <rect x="264" y="48" width="192" height="156" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="360" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">開港後（1860–1895）</text>
  <text x="274" y="94" font-size="11" fill="#1e40af">• 主力商品：茶、樟腦、蔗糖</text>
  <text x="274" y="116" font-size="11" fill="#1e40af">• 貿易對象：歐美、日本、南洋</text>
  <text x="274" y="138" font-size="11" fill="#1e40af">• 商業組織：洋行、買辦、茶館</text>
  <text x="274" y="160" font-size="11" fill="#1e40af">• 核心港口：淡水（大稻埕）、安平</text>
  <text x="274" y="184" font-size="11" font-weight="700" fill="#1d4ed8">空間重心：北部丘陵與臺北</text>
  <g class="svg-anno">
    <line x1="216" y1="126" x2="260" y2="126" stroke="#1d4ed8" stroke-width="2" marker-end="url(#hist-h1-1-u2-m4)"/>
    <text x="238" y="116" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">轉型</text>
    <text x="240" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">貿易長期呈現「出超」，加速淺山開墾與原漢衝突</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何說清代的「小租戶」才是土地的實質業主？開港後茶與樟腦的出口如何改寫臺灣南北政經格局？"
            },
            advanced: {
              focus: "[超綱延伸] 剖析劉銘傳「減四留六」清賦改革的財政與社會反彈（施九緞事件），以及「番大租」與平埔族群土地流失機制。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 劉銘傳清賦改革、「減四留六」與施九緞事件",
                  content:
                    "臺灣建省後，劉銘傳面臨龐大國防與鐵路建設開支，遂於 1886 年推行「清賦」（土地丈量與地籍清查），試圖清理大量未報稅的隱田，並改革「一田二主」下大租戶逃稅或收租困難的弊病。其核心方案為「減四留六」：裁減大租戶應收大租的四成，改由實質控制土地的小租戶直接向官府繳納田賦（正供），大租戶僅保留六成大租。然而清丈過程中因尺規標準爭議與官吏浮濫勒索，加上彰化一帶田賦驟增，引發 1888 年「施九緞事件」抗稅民變，反映晚清現代化改革在地方財政與社會承受力間的張力。",
                  formula: "清丈隱田 ＋ 減四留六（小租戶納賦、大租減40%）→ 財政倍增，但引發 1888 施九緞抗稅事件",
                  svgCaption: "[超綱延伸] 劉銘傳清賦「減四留六」稅制改革示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="劉銘傳減四留六清賦改革圖">
  <defs>
    <marker id="hist-h1-1-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 劉銘傳「減四留六」清賦改革（1886–1888）</text>
  <rect x="24" y="48" width="194" height="114" rx="8" fill="#f1f5f9" stroke="#64748b"/>
  <text x="121" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">改革前（舊制）</text>
  <text x="34" y="92" font-size="10" fill="#475569">• 納稅主體：大租戶向官府納正供</text>
  <text x="34" y="112" font-size="10" fill="#475569">• 弊端：大租戶沒落或移居大陸</text>
  <text x="34" y="130" font-size="10" fill="#475569">  導致官府追稅困難、隱田眾多</text>
  <text x="34" y="150" font-size="10" fill="#475569">• 小租戶繳 100% 大租給大租戶</text>
  <rect x="262" y="48" width="194" height="114" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="359" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">改革後（減四留六）</text>
  <text x="272" y="92" font-size="10" fill="#78350f">• 納稅主體：改由小租戶直接納賦</text>
  <text x="272" y="112" font-size="10" fill="#78350f">• 大租權：裁減 40%，僅留 60%</text>
  <text x="272" y="130" font-size="10" fill="#78350f">• 官府歲入：田賦自 18 萬兩增至</text>
  <text x="272" y="148" font-size="10" fill="#78350f">  逾 67 萬兩（財政大幅充實）</text>
  <g class="svg-anno">
    <line x1="218" y1="104" x2="258" y2="104" stroke="#b45309" stroke-width="2" marker-end="url(#hist-h1-1-u2-m5)"/>
    <rect x="24" y="182" width="432" height="54" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="203" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">地方反彈：1888 年彰化「施九緞事件」</text>
    <text x="240" y="222" text-anchor="middle" font-size="10" fill="#7f1d1d">清丈弊端與丈費苛徵激起農民抗稅，成為清末現代化改革受挫的縮影</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 番大租、熟番屯丁制與平埔族群土地流失",
                  content:
                    "清代為保護原住民（熟番）生計並防範其生變，一方面承認熟番對社地的所有權，允許漢人向番社承墾並繳納「番大租」，另一方面於乾隆五十三年（1788 年，林爽文事件後）仿四川屯練制設立「番屯制」，劃撥界外埔地養贍協助平亂的熟番屯丁。然而在漢人資本優勢、典當借貸（胎借）、高利貸與私下典賣下，許多熟番土地仍透過「贌耕」「典當」逐步流失，迫使部分西部平埔族群於十九世紀展開大規模集體遷徙（如遷往埔里盆地、宜蘭噶瑪蘭與花東縱谷）。",
                  formula: "清廷保護政策（番大租＋番屯制）× 漢人資本典當借貸 → 平埔族群土地流失與十九世紀跨區遷徙",
                  svgCaption: "[超綱延伸] 清代熟番地權流失與平埔族群遷徙脈絡",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="清代番大租與平埔族群遷徙圖">
  <defs>
    <marker id="hist-h1-1-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#6d28d9"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 清代熟番地權變遷與集體遷徙</text>
  <rect x="24" y="50" width="128" height="118" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="88" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">官府保護設計</text>
  <text x="34" y="96" font-size="10" fill="#4c1d95">• 劃界封山（土牛線）</text>
  <text x="34" y="116" font-size="10" fill="#4c1d95">• 承認「番大租」權</text>
  <text x="34" y="136" font-size="10" fill="#4c1d95">• 1788 設熟番屯丁制</text>
  <rect x="176" y="50" width="128" height="118" rx="8" fill="#ffedd5" stroke="#ea580c"/>
  <text x="240" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">土地流失機制</text>
  <text x="186" y="96" font-size="10" fill="#7c2d12">• 漢人招墾與永佃權</text>
  <text x="186" y="116" font-size="10" fill="#7c2d12">• 高利貸典當（胎借）</text>
  <text x="186" y="136" font-size="10" fill="#7c2d12">• 鹿場消失生計困窘</text>
  <rect x="328" y="50" width="128" height="118" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">十九世紀遷徙</text>
  <text x="338" y="96" font-size="10" fill="#14532d">• 中部→埔里盆地</text>
  <text x="338" y="116" font-size="10" fill="#14532d">• 西部→宜蘭噶瑪蘭</text>
  <text x="338" y="136" font-size="10" fill="#14532d">• 西南→花東縱谷</text>
  <g class="svg-anno">
    <line x1="152" y1="108" x2="173" y2="108" stroke="#6d28d9" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m6)"/>
    <line x1="304" y1="108" x2="325" y2="108" stroke="#6d28d9" stroke-width="1.5" marker-end="url(#hist-h1-1-u2-m6)"/>
    <text x="240" y="206" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">歷史意涵：平埔族群並非消失，而是透過跨區遷徙與文化調適延續族群生命</text>
    <text x="240" y="226" text-anchor="middle" font-size="10" fill="#64748b">例：西拉雅族移入屏東與花東、中部巴宰等族移入埔里</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "劉銘傳為何要推動「減四留六」？這項政策與清代「一田二主」制度有何關聯？"
            }
          },
          confusions: [
            {
              title: "清代沈葆楨與劉銘傳治臺建設比較",
              compareTable: {
                headers: ["對照項目", "沈葆楨（1874–1875 欽差大臣）", "劉銘傳（1885–1891 首任臺灣巡撫）"],
                rows: [
                  ["歷史契機", "1874 年牡丹社事件（日本出兵屏東）", "1884–1885 年清法戰爭後臺灣正式建省"],
                  ["行政區劃", "增設臺北府、恆春縣等（由一府增為二府）", "調整為三府一直隸州，以臺北為臨時省會"],
                  ["核心建設", "廢除渡臺禁令、開山撫番、築億載金城、建延平郡王祠", "修築基隆—新竹鐵路、架設電報線、創辦郵政、西學堂、清賦（減四留六）"]
                ]
              },
              trapAlert: "常見誤區：把「廢除渡臺禁令」記成劉銘傳，或把「興建鐵路」記成沈葆楨。口訣：牡丹社沈葆楨「開山廢禁築砲臺」，建省後劉銘傳「鐵路電報搞清賦」。"
            },
            {
              title: "清代「郊商」與 1860 開港後「洋行」比較",
              compareTable: {
                headers: ["對照項目", "郊商（乾隆～道光）", "洋行（1860 開港後）"],
                rows: [
                  ["資本與性質", "臺灣本地與福建華商合資之同業公會", "歐美外商企業（如德記、怡記、德忌利士洋行）"],
                  ["主要貨品", "輸出稻米、蔗糖；輸入大陸布匹、藥材", "輸出茶葉、樟腦、蔗糖；輸入鴉片、紡織品"],
                  ["活動重心", "府城、鹿港、艋舺（對渡大陸）", "淡水（大稻埕）、安平、打狗（接軌世界市場）"]
                ]
              },
              trapAlert: "常見誤區：誤以為開港後郊商立刻消失。其實郊商雖受洋行與輪船航運衝擊而衰微，但部分華商轉型為洋行「買辦」或經營茶館（如大稻埕李春生），在南北貨與兩岸帆船貿易仍維持一定影響力。"
            }
          ],
          questions: [
            {
              id: "hist-h1-1-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "清代前中期臺灣移墾社會流傳「一個某（妻子），恰贏三個天公祖」的俗諺，反映當時社會男多女少、成家不易。造成這種人口性別比嚴重失衡的最直接政策原因為何？",
              options: [
                { label: "A", text: "渡臺禁令嚴格禁止移民攜帶家眷來臺" },
                { label: "B", text: "清廷強制徵調臺灣女性至福建織布" },
                { label: "C", text: "荷蘭時期留下的王田制禁止農民結婚" },
                { label: "D", text: "開山撫番政策將女性移民全數遷往東部" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "連結俗諺背景：清初移墾社會男性單身漢（羅漢腳）眾多，性別比例極度懸殊。",
                  "對應政策：清廷頒布渡臺禁令，限制渡臺資格且禁止攜帶家眷，導致男多女少。"
                ],
                conceptBasis: "清初渡臺禁令與移墾社會人口結構。",
                optionAnalysis: {
                  A: "正確：渡臺禁令禁止攜眷，使來臺多為單身青壯男性，造成嚴重性別失衡。",
                  B: "錯誤：清廷從未徵調臺灣女性赴閩織布。",
                  C: "錯誤：王田制為荷治時期土地制度，並無禁止農民結婚之規定。",
                  D: "錯誤：開山撫番始於 1874 年，且並未強制將女性遷往東部。"
                }
              }
            },
            {
              id: "hist-h1-1-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "1874 年日本出兵臺灣南部後，清廷派遣欽差大臣沈葆楨來臺善後，開啟「積極治臺」的新階段。下列哪一項措施屬於沈葆楨任內所推動？",
              options: [
                { label: "A", text: "興建基隆至新竹的官辦鐵路" },
                { label: "B", text: "廢除渡臺禁令並推動開山撫番" },
                { label: "C", text: "宣布臺灣正式建省並出任首任巡撫" },
                { label: "D", text: "推行「減四留六」土地清賦改革" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "區分沈葆楨（1874–1875，牡丹社事件後）與劉銘傳（1885–1891，建省後）的政績。",
                  "沈葆楨主政重點為廢除渡臺禁令、開山撫番（開闢北中南三路通往後山）、增設臺北府與築億載金城。"
                ],
                conceptBasis: "牡丹社事件後沈葆楨的積極治臺措施。",
                optionAnalysis: {
                  A: "錯誤：基隆至新竹鐵路為首任巡撫劉銘傳於建省後所興建。",
                  B: "正確：沈葆楨為充實邊防與後山人口，奏請全面廢除渡臺禁令並推動開山撫番。",
                  C: "錯誤：臺灣於 1885 年清法戰爭後才建省，首任巡撫為劉銘傳。",
                  D: "錯誤：「減四留六」清賦改革是劉銘傳為籌措省政財源所推動。"
                }
              }
            },
            {
              id: "hist-h1-1-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "清代臺灣民間流傳「一府二鹿三艋舺」的說法，但到了十九世紀末期，臺北的商業核心卻由艋舺轉移至鄰近的大稻埕。促成大稻埕迅速崛起的最關鍵歷史因素為何？",
              options: [
                { label: "A", text: "施琅攻臺後將臺灣府城直接遷設於大稻埕" },
                { label: "B", text: "八堡圳完工使大稻埕成為全臺最大稻米產區" },
                { label: "C", text: "1860 年開港後淡水成為北臺出口港，加上艋舺河道淤積，大稻埕躍升為茶葉精製與洋行集散中心" },
                { label: "D", text: "清法戰爭期間法軍焚毀艋舺全城，迫使商民集體遷居大稻埕" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢視十九世紀後半葉北臺商業變遷：1853 年頂下郊拚後同安人移居大稻埕，1860 年淡水開港。",
                  "結合自然與經濟因素：艋舺河床逐漸淤淺，洋行與茶商進駐大稻埕，使大稻埕成為北臺茶葉加工與出口重鎮。"
                ],
                conceptBasis: "1860 開港通商、茶葉貿易與大稻埕的興起。",
                optionAnalysis: {
                  A: "錯誤：臺灣府城長期設於臺南，並非施琅遷至大稻埕。",
                  B: "錯誤：八堡圳位於彰化平原，與臺北大稻埕無關。",
                  C: "正確：淡水開港帶動北臺茶葉出口，配合艋舺河道淤積，大稻埕遂成為洋行與茶商聚集的新商貿中心。",
                  D: "錯誤：清法戰爭並未焚毀艋舺全城。"
                }
              }
            },
            {
              id: "hist-h1-1-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "學者研究清代臺灣農村經濟時指出：「同一筆耕地上，向官府登記繳納田賦者，往往不參與實際耕作，甚至不知田地所在；而真正擁有土地買賣與耕作處分權者，卻是名義上的承租人。」這段描述反映下列何種制度？",
              options: [
                { label: "A", text: "荷蘭時期的王田制" },
                { label: "B", text: "鄭氏時期的營盤田制" },
                { label: "C", text: "清代的一田二主（大小租）制" },
                { label: "D", text: "清代的班兵屯墾制" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "抓出關鍵特徵：「同一筆耕地」存在名義納賦者（大租戶）與實質處分者（小租戶）。",
                  "對應清代臺灣特有的土地權分離現象：一田二主（大租權與小租權並存）。"
                ],
                conceptBasis: "清代臺灣一田二主（大小租制）的權責結構。",
                optionAnalysis: {
                  A: "錯誤：王田制下土地全歸荷蘭東印度公司所有，不存在大小租雙重業主。",
                  B: "錯誤：營盤田為鄭氏軍隊寓兵於農之軍屯田，並非民間大小租分層。",
                  C: "正確：清代大租戶名義納正供、小租戶實質掌控田產並轉租現耕佃人，即典型一田二主制。",
                  D: "錯誤：清代臺灣駐防班兵三年輪調，嚴禁在臺置產墾田。"
                }
              }
            },
            {
              id: "hist-h1-1-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1860 年臺灣開港通商後，下列哪一組出口商品因主要產自中北部丘陵與淺山地區，不僅促使臺灣貿易長期呈現「出超」，也直接加速北臺灣的開發與政經重心北移？",
              options: [
                { label: "A", text: "鹿皮、硫磺" },
                { label: "B", text: "稻米、鴉片" },
                { label: "C", text: "蔗糖、鹽巴" },
                { label: "D", text: "茶葉、樟腦" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視開港後三大出口品（茶、糖、樟腦）的地理分布。",
                  "蔗糖集中於南部平原；茶葉（桃竹苗與臺北丘陵）與樟腦（中北部山區）則帶動淡水港與臺北盆地繁榮。"
                ],
                conceptBasis: "1860 開港後茶、糖、樟腦的空間分布與歷史影響。",
                optionAnalysis: {
                  A: "錯誤：鹿皮為十七世紀荷鄭時期主力出口品，清末鹿群已大減；硫磺非開港最大宗出口品。",
                  B: "錯誤：鴉片是開港後臺灣最大宗的「進口」商品，並非出口品。",
                  C: "錯誤：蔗糖主要產於南部平原，未能帶動北臺丘陵開發。",
                  D: "正確：茶葉與樟腦產自中北部丘陵淺山，出口值極高，使臺灣長期出超並促成政經重心北移。"
                }
              }
            },
            {
              id: "hist-h1-1-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "關於清代臺灣移墾社會「土著化（在地化）」趨勢的敘述，下列何者錯誤？",
              options: [
                { label: "A", text: "宗族祭祀逐漸由祭拜原鄉「唐山祖」轉為祭拜渡臺始祖「開臺祖」" },
                { label: "B", text: "跨越祖籍界線的媽祖、土地公等地域神明信仰日益普及" },
                { label: "C", text: "科舉功名人數增加，地方仕紳階層崛起並參與公益與文教" },
                { label: "D", text: "土著化完成後，閩粵與漳泉之間的分類械鬥反而比乾隆時期更加頻繁" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，須選出錯誤敘述。",
                  "土著化（陳其南提出）代表漢人移民在臺定居生根、對臺灣土地認同加深，原鄉祖籍對立隨之淡化，分類械鬥應是「減少」而非更頻繁。"
                ],
                conceptBasis: "清代漢人社會由移墾邁向定居（土著化／內地化）的轉變。",
                optionAnalysis: {
                  A: "不選（敘述正確）：以血緣與在臺定居為核心的「開臺祖」宗族取代契約集資的「唐山祖」。",
                  B: "不選（敘述正確）：超越原鄉神明的媽祖等信仰成為跨族群共同守護神。",
                  C: "不選（敘述正確）：文教發展促使本地科舉仕紳形成，成為穩定地方秩序的力量。",
                  D: "正確（本敘述錯誤）：隨著土著化與在地認同增強，十九世紀中後期祖籍分類械鬥其實顯著減少。"
                }
              }
            },
            {
              id: "hist-h1-1-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 1888 年彰化爆發「施九緞事件」，數千名民眾包圍彰化縣城要求焚毀丈量清冊。此事件的爆發與劉銘傳在臺推行的哪一項政策有最直接的因果關聯？",
              options: [
                { label: "A", text: "推動土地清賦與「減四留六」，但因丈量尺規爭議與官吏苛徵丈費激怒地方業主與農民" },
                { label: "B", text: "興辦西學堂引發傳統儒生強烈抵制" },
                { label: "C", text: "強徵樟腦專賣導致英國洋行煽動農民暴動" },
                { label: "D", text: "廢除熟番屯丁制引發平埔族群武裝起義" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "連結事件關鍵詞：「1888 年彰化」「施九緞」「要求焚毀丈量清冊」。",
                  "對應劉銘傳清賦改革：雖成功倍增田賦收入，卻因清丈尺度不一與地方官索取高額丈費引爆抗稅民變。"
                ],
                conceptBasis: "[超綱延伸] 劉銘傳清賦改革與施九緞事件的歷史背景。",
                optionAnalysis: {
                  A: "正確：清賦丈量雖立意整理隱田與改革大小租，但執行弊端與稅負遽增直接引爆施九緞抗稅事件。",
                  B: "錯誤：施九緞事件核心訴求為焚毀丈單、反對苛稅，與西學堂無直接關係。",
                  C: "錯誤：樟腦專賣糾紛主要涉及外商外交交涉，並非彰化農民圍城焚冊的主因。",
                  D: "錯誤：施九緞事件主體為彰化漢人業主與農民，並非熟番屯丁起義。"
                }
              }
            },
            {
              id: "hist-h1-1-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 清代乾隆末年設立「熟番屯丁制」並承認「番大租」，名義上保障平埔族群的土地權益；但到了十九世紀中葉，中西部許多平埔族群卻仍被迫集體遷往埔里、宜蘭或花東。造成制度保護失效的最關鍵經濟機制為何？",
              options: [
                { label: "A", text: "清廷於嘉慶年間下令沒收全臺番大租充作軍費" },
                { label: "B", text: "熟番因不諳漢人貨幣契約與面臨高利貸典當（胎借），導致土地實質控制權逐步轉移至漢人手中" },
                { label: "C", text: "荷蘭東印度公司重返臺灣收購平埔族番社土地" },
                { label: "D", text: "日本明治政府於 1850 年代派員至臺灣西部收購熟番地契" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "分析清代熟番土地流失的結構性因素：雖然官府禁止漢人直接買賣番地，卻難以防堵「贌耕」「典當」「胎借」等變相轉移。",
                  "在資本與契約不對等下，熟番逐漸喪失實質耕作權與生計，最終展開跨區遷徙。"
                ],
                conceptBasis: "[超綱延伸] 清代熟番地權流失與平埔族群跨區遷徙。",
                optionAnalysis: {
                  A: "錯誤：清廷並未於嘉慶年間沒收全臺番大租。",
                  B: "正確：漢人透過借貸典當（胎借）與永佃契約取得番地實質使用權，使官府禁令形同具文。",
                  C: "錯誤：荷蘭東印度公司早在 1662 年退出臺灣，並已於 1799 年解散。",
                  D: "錯誤：日本明治維新始於 1868 年，1850 年代並未赴臺收購地契。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 3: h1-1-u3 (Ch3) ==================== */
        {
          id: "h1-1-u3",
          gradeId: "h1",
          gradeLabel: "高一",
          semesterId: "h1-1",
          semesterLabel: "一上",
          bookLabel: "必修臺灣史",
          track: "臺灣史",
          code: "Ch3",
          title: "日治時期的殖民統治、基礎建設與社會文化運動",
          subtitle: "三大治臺時期、理蕃事業、嘉南大圳、臺灣文化協會與皇民化運動",
          examTags: ["六三法", "保甲制度", "霧社事件", "嘉南大圳", "臺灣文化協會", "皇民化運動"],
          summary:
            "1895 年《馬關條約》割臺後，日本在臺展開五十年的殖民統治，依國際與島內局勢歷經「無方針主義（武官總督）→內地延長主義（文官總督）→皇民化運動（南進基地）」三階段。總督府一方面以六三法、警察與保甲嚴密控管並推進「工業日本、農業臺灣」與基礎建設，另一方面也在現代教育與思潮衝擊下，激盪出 1920 年代波瀾壯闊的臺灣政治社會文化運動。",
          lessons: {
            basic: {
              focus: "掌握日治三大統治時期劃分、六三法與警察保甲體制，以及基礎建設與皇民化運動的核心內涵。",
              keyPoints: [
                {
                  heading: "日治三大統治時期與總督專制體制",
                  content:
                    "日本治臺可分三大時期：(1) 1895–1919 年前期武官總督（無方針主義）：以鎮壓武裝抗日（乙未抗戰、噍吧哖事件）與奠定統治基礎為先；1896 年日本帝國議會通過《六三法》，授權臺灣總督發布具法律效力之「律令」，集行政、立法、司法與軍事權於一身；民政長官後藤新平採取「生物學原則」，結合「警察政治」與傳統「保甲制度」（十戶一甲、十甲一保，採連坐法）及壯丁團嚴密控制基層社會。(2) 1919–1936 年文官總督（內地延長主義）：受一戰後民族自決思潮與朝鮮三一運動影響，改派文官總督（首任田健治郎），標榜「日臺合一」，實施新臺灣教育令（日臺共學）。(3) 1937–1945 年後期武官總督（皇民化運動）：中日戰爭爆發後，推行國語家庭、改日本姓氏、參拜神社、寺廟整理與志願兵／徵兵制，將臺灣打造為「南進基地」。",
                  formula: "1895–1919 無方針（六三法・保甲） → 1919–1936 內地延長（文官・同化） → 1937–1945 皇民化（南進・總動員）",
                  svgCaption: "日治時期三大統治階段與核心政策對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日治時期三大統治階段圖">
  <defs>
    <marker id="hist-h1-1-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">日治時期三大統治階段（1895–1945）</text>
  <rect x="20" y="46" width="136" height="152" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="88" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">一、無方針主義</text>
  <text x="88" y="82" text-anchor="middle" font-size="10" fill="#7f1d1d">1895–1919（武官）</text>
  <text x="28" y="104" font-size="10" fill="#7f1d1d">• 六三法：總督專權</text>
  <text x="28" y="122" font-size="10" fill="#7f1d1d">• 警察＋保甲連坐</text>
  <text x="28" y="140" font-size="10" fill="#7f1d1d">• 鎮壓武裝抗日</text>
  <text x="28" y="158" font-size="10" fill="#7f1d1d">• 後藤新平基礎建設</text>
  <text x="28" y="178" font-size="10" font-weight="700" fill="#b91c1c">隔離與高壓奠基</text>
  <rect x="172" y="46" width="136" height="152" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">二、內地延長主義</text>
  <text x="240" y="82" text-anchor="middle" font-size="10" fill="#1e40af">1919–1936（文官）</text>
  <text x="180" y="104" font-size="10" fill="#1e40af">• 民族自決思潮刺激</text>
  <text x="180" y="122" font-size="10" fill="#1e40af">• 田健治郎首任文官</text>
  <text x="180" y="140" font-size="10" fill="#1e40af">• 日臺共學、法三號</text>
  <text x="180" y="158" font-size="10" fill="#1e40af">• 文化協會・請願運動</text>
  <text x="180" y="178" font-size="10" font-weight="700" fill="#1d4ed8">溫和同化與社運勃興</text>
  <rect x="324" y="46" width="136" height="152" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">三、皇民化運動</text>
  <text x="392" y="82" text-anchor="middle" font-size="10" fill="#78350f">1937–1945（武官）</text>
  <text x="332" y="104" font-size="10" fill="#78350f">• 中日與太平洋戰爭</text>
  <text x="332" y="122" font-size="10" fill="#78350f">• 國語家庭・改姓名</text>
  <text x="332" y="140" font-size="10" fill="#78350f">• 參拜神社・志願兵</text>
  <text x="332" y="158" font-size="10" fill="#78350f">• 工業化與南進基地</text>
  <text x="332" y="178" font-size="10" font-weight="700" fill="#b45309">徹底同化與戰時動員</text>
  <g class="svg-anno">
    <line x1="156" y1="122" x2="169" y2="122" stroke="#334155" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m1)"/>
    <line x1="308" y1="122" x2="321" y2="122" stroke="#334155" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m1)"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">轉折點：1919 朝鮮三一運動後改文官；1937 蘆溝橋事變後全面戰時化</text>
  </g>
</svg>`
                },
                {
                  heading: "基礎建設、農業臺灣與工業化轉型",
                  content:
                    "後藤新平推動「土地調查、人口普查（戶口調查）、統一貨幣（臺灣銀行）與度量衡、專賣制度（鴉片、樟腦、鹽、菸、酒）、縱貫鐵路（1908 全線通車）與基隆高雄築港」，使臺灣財政於 1905 年達成獨立。經濟政策前期標榜「工業日本、農業臺灣」，大力發展米糖經濟：改良「蓬萊米」（磯永吉等）、扶植新式糖廠，並由技師八田與一於 1920–1930 年興建「嘉南大圳」與烏山頭水庫，實施「三年輪作制」（水稻、甘蔗、雜作輪替）。1930 年代為配合南進政策，於 1934 年完成「日月潭水力發電工程」，臺灣轉向「工業臺灣、農業南洋」，發展鋁業、化學與軍需工業。",
                  formula: "前期基礎（土調・縱貫鐵路・專賣）→ 農業臺灣（嘉南大圳・蓬萊米・新式糖廠）→ 1930s 工業化（日月潭電廠）",
                  svgCaption: "日治時期臺灣經濟政策轉型與關鍵建設圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日治時期基礎建設與經濟轉型圖">
  <defs>
    <marker id="hist-h1-1-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">日治時期經濟政策演進：從米糖到工業化</text>
  <rect x="24" y="48" width="132" height="136" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="90" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">基礎奠基（1898–1908）</text>
  <text x="34" y="92" font-size="10" fill="#0c4a6e">• 土地與人口調查</text>
  <text x="34" y="110" font-size="10" fill="#0c4a6e">• 廢除大租權（1904）</text>
  <text x="34" y="128" font-size="10" fill="#0c4a6e">• 臺灣銀行・專賣局</text>
  <text x="34" y="146" font-size="10" fill="#0c4a6e">• 1908 縱貫鐵路通車</text>
  <text x="34" y="166" font-size="10" font-weight="700" fill="#0369a1">1905 達成財政獨立</text>
  <rect x="174" y="48" width="132" height="136" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="240" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">農業臺灣（1910s–20s）</text>
  <text x="184" y="92" font-size="10" fill="#14532d">• 新式製糖會社壟斷</text>
  <text x="184" y="110" font-size="10" fill="#14532d">• 蓬萊米育成銷日</text>
  <text x="184" y="128" font-size="10" fill="#14532d">• 嘉南大圳（八田與一）</text>
  <text x="184" y="146" font-size="10" fill="#14532d">• 三年輪作給水制度</text>
  <text x="184" y="166" font-size="10" font-weight="700" fill="#15803d">米糖相剋與蔗農受制</text>
  <rect x="324" y="48" width="132" height="136" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="390" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">工業南進（1930s–45）</text>
  <text x="334" y="92" font-size="10" fill="#78350f">• 1934 日月潭電廠</text>
  <text x="334" y="110" font-size="10" fill="#78350f">• 煉鋁、肥料、化工</text>
  <text x="334" y="128" font-size="10" fill="#78350f">• 高雄港軍工重鎮</text>
  <text x="334" y="146" font-size="10" fill="#78350f">• 臺灣拓殖株式會社</text>
  <text x="334" y="166" font-size="10" font-weight="700" fill="#b45309">工業臺灣・農業南洋</text>
  <g class="svg-anno">
    <line x1="156" y1="116" x2="171" y2="116" stroke="#0284c7" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m2)"/>
    <line x1="306" y1="116" x2="321" y2="116" stroke="#0284c7" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m2)"/>
    <text x="240" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">殖民現代性雙面性：建設提升效率，但核心利潤服務母國日本帝國</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "《六三法》如何賦予臺灣總督極大權力？1934 年日月潭水力發電工程完工對臺灣經濟轉型有何關鍵意義？"
            },
            standard: {
              focus: "分析 1920 年代臺灣政治社會文化運動的脈絡與路線分化，以及日治「理蕃政策」與 1930 年霧社事件的歷史影響。",
              keyPoints: [
                {
                  heading: "1920 年代非武裝抗日與社會文化運動",
                  content:
                    "1915 年噍吧哖事件（西來庵事件）後，漢人武裝抗日告終，轉向受民族自決與大正民主啟發的非武裝體制內抗爭。1921 年林獻堂、蔣渭水等發起「臺灣議會設置請願運動」（1921–1934 共 15 次），要求設立民選議會監督總督府預算與律令；同年成立「臺灣文化協會」，透過文化演講、夏季學校與《臺灣民報》啟迪民智。1927 年文協因左右派路線分歧分裂：左派（連溫卿等）掌握新文協並偏向農工階級運動；蔣渭水等另組臺灣第一個合法政黨「臺灣民眾黨」（1931 年遭禁）；林獻堂、楊肇嘉等溫和派則於 1930 年成立「臺灣地方自治聯盟」，成功迫使總督府於 1935 年舉行臺灣史上首次有限度選舉（半數官派、半數民選之市會議員與街庄協議會員）。",
                  formula: "1921 議會請願＋臺灣文化協會 → 1927 分裂（左派新文協 vs 臺灣民眾黨）→ 1930 地方自治聯盟 → 1935 首次地方選舉",
                  svgCaption: "1920–1935 臺灣政治社會文化運動譜系圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日治1920年代社會文化運動譜系圖">
  <defs>
    <marker id="hist-h1-1-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1920 年代臺灣非武裝政治社會運動分化</text>
  <rect x="130" y="42" width="220" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="240" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">1921 臺灣文化協會（林獻堂・蔣渭水）</text>
  <text x="240" y="77" text-anchor="middle" font-size="10" fill="#1e40af">文化啟蒙・《臺灣民報》・議會請願運動</text>
  <rect x="20" y="122" width="136" height="62" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="88" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">左派：新文協（1927）</text>
  <text x="88" y="159" text-anchor="middle" font-size="10" fill="#7f1d1d">連溫卿・農民組合</text>
  <text x="88" y="174" text-anchor="middle" font-size="10" fill="#7f1d1d">階級鬥爭・反帝反資</text>
  <rect x="172" y="122" width="136" height="62" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">中間偏左：臺灣民眾黨</text>
  <text x="240" y="159" text-anchor="middle" font-size="10" fill="#78350f">蔣渭水（1927 創立）</text>
  <text x="240" y="174" text-anchor="middle" font-size="10" fill="#78350f">首個合法政黨・工農並重</text>
  <rect x="324" y="122" width="136" height="62" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="142" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">溫和右派：自治聯盟</text>
  <text x="392" y="159" text-anchor="middle" font-size="10" fill="#14532d">林獻堂・楊肇嘉（1930）</text>
  <text x="392" y="174" text-anchor="middle" font-size="10" fill="#14532d">單一訴求：地方自治</text>
  <line x1="185" y1="86" x2="104" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m3)"/>
  <line x1="240" y1="86" x2="240" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m3)"/>
  <line x1="295" y1="86" x2="376" y2="118" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m3)"/>
  <g class="svg-anno">
    <rect x="44" y="204" width="392" height="36" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">具體成果：1935 年臺灣史上首次地方議員選舉（限納稅資格、半數民選）</text>
  </g>
</svg>`
                },
                {
                  heading: "理蕃政策、集團移住與 1930 年霧社事件",
                  content:
                    "總督府為奪取山林樟腦與木材資源，在原住民山區（蕃地）採警察專責統治：第五任總督佐久間左馬太推行「五年理蕃計畫」（1910–1914），以隘勇線推進與武力討伐（如 1914 年太魯閣戰役）強迫繳械，隨後推動「集團移住」將高山部落遷往淺山便於監控，並設蕃童教育所。然而警察高壓歧視、強迫勞役（搬運木料薪資低廉）與文化壓迫累積深仇，1930 年賽德克族馬赫坡社頭目莫那・魯道率領六社於霧社公學校運動會發動「霧社事件」，震驚日本朝野。事後總督府以軍隊與催淚瓦斯鎮壓，並誘使敵對部落參與襲擊（保護蕃襲擊事件），同時被迫檢討理蕃政策，改稱原住民為「高砂族」並加強同化與皇民教育。",
                  formula: "佐久間五年理蕃（隘勇線・武力繳械）＋ 勞役歧視 → 1930 霧社事件（莫那・魯道）→ 集團移住・改稱高砂族",
                  svgCaption: "日治理蕃政策演進與 1930 霧社事件因果圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日治理蕃與霧社事件因果圖">
  <defs>
    <marker id="hist-h1-1-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">日治理蕃事業與 1930 霧社事件轉折</text>
  <rect x="22" y="48" width="134" height="128" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="89" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">武力理蕃（1910–14）</text>
  <text x="32" y="90" font-size="10" fill="#78350f">• 奪取樟腦與林業資源</text>
  <text x="32" y="109" font-size="10" fill="#78350f">• 隘勇線包圍・繳槍械</text>
  <text x="32" y="128" font-size="10" fill="#78350f">• 1914 太魯閣戰役</text>
  <text x="32" y="147" font-size="10" fill="#78350f">• 蕃地警察兼管教化</text>
  <rect x="174" y="48" width="132" height="128" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1930 霧社事件</text>
  <text x="184" y="90" font-size="10" fill="#7f1d1d">• 勞役壓榨、婚姻歧視</text>
  <text x="184" y="109" font-size="10" fill="#7f1d1d">• 莫那・魯道率六社起事</text>
  <text x="184" y="128" font-size="10" fill="#7f1d1d">• 軍警鎮壓與殘酷報復</text>
  <text x="184" y="147" font-size="10" fill="#7f1d1d">• 倖存者被迫遷川中島</text>
  <rect x="324" y="48" width="134" height="128" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="391" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">事件後政策調整</text>
  <text x="334" y="90" font-size="10" fill="#4c1d95">• 總督與高層引咎辭職</text>
  <text x="334" y="109" font-size="10" fill="#4c1d95">• 加速「集團移住」定耕</text>
  <text x="334" y="128" font-size="10" fill="#4c1d95">• 改稱「高砂族」</text>
  <text x="334" y="147" font-size="10" fill="#4c1d95">• 二戰動員高砂義勇隊</text>
  <g class="svg-anno">
    <line x1="156" y1="112" x2="171" y2="112" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m4)"/>
    <line x1="306" y1="112" x2="321" y2="112" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m4)"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">殖民矛盾：霧社原被視為「模範蕃地」，起事徹底揭露高壓理蕃的虛偽</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "1927 年臺灣文化協會分裂後形成哪三大政治路線？霧社事件如何改變日本總督府的理蕃策略？"
            },
            advanced: {
              focus: "[超綱延伸] 剖析「米糖相剋」與殖民資本剝削結構（第一憨種甘蔗給會社磅），以及日治時期現代性與差別待遇的雙重辯證。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 「米糖相剋」、原料採取區域制與農民運動",
                  content:
                    "日治時期新式製糖會社在總督府扶植下實施「原料採取區域制」，規定區域內蔗農所種甘蔗只能賣給指定糖廠，且過磅與收購價格全由糖廠單方決定，形成「第一憨，種甘蔗給會社磅」的剝削諺語。1920 年代「蓬萊米」育成後，因銷日利潤豐厚，農民傾向改種稻米而非甘蔗，引發糖廠與米商間的土地與水源爭奪，學界稱為「米糖相剋」（矢內原忠雄於《帝國主義下的臺灣》深入剖析）。嘉南大圳的「三年輪作制」雖提高灌區產量，卻也在某種程度上強制鎖定甘蔗耕作面積；而蔗農的不滿則直接催生了 1925 年「二林蔗農事件」與全臺「臺灣農民組合」的抗爭。",
                  formula: "原料採取區域制（糖廠壟斷）vs 蓬萊米高利潤 → 米糖相剋 → 1925 二林蔗農事件與農民組合",
                  svgCaption: "[超綱延伸] 日治時期米糖相剋與蔗農剝削結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日治米糖相剋與糖廠壟斷結構圖">
  <defs>
    <marker id="hist-h1-1-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 「米糖相剋」與原料採取區域制</text>
  <rect x="24" y="48" width="194" height="92" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="121" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">日資新式糖廠（糖業資本）</text>
  <text x="34" y="90" font-size="10" fill="#78350f">• 原料採取區域制：壟斷收購</text>
  <text x="34" y="108" font-size="10" fill="#78350f">• 單方定價與過磅（蔗農受制）</text>
  <text x="34" y="126" font-size="10" fill="#78350f">• 藉嘉南大圳輪作鎖定蔗田面積</text>
  <rect x="262" y="48" width="194" height="92" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="359" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">蓬萊米崛起（1920s）</text>
  <text x="272" y="90" font-size="10" fill="#14532d">• 適合日本人口味、銷日價高</text>
  <text x="272" y="108" font-size="10" fill="#14532d">• 本土米商與農民獲利空間大</text>
  <text x="272" y="126" font-size="10" fill="#14532d">• 農民棄蔗改稻，衝擊糖廠原料</text>
  <rect x="64" y="168" width="352" height="66" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">矛盾爆發：1925 二林蔗農事件 ＆ 臺灣農民組合</text>
  <text x="240" y="210" text-anchor="middle" font-size="10" fill="#7f1d1d">蔗農爭取公開過磅與合理收購價 → 促成社會運動向基層農工紮根</text>
  <g class="svg-anno">
    <line x1="218" y1="94" x2="258" y2="94" stroke="#b45309" stroke-width="1.5" marker-end="url(#hist-h1-1-u3-m5)"/>
    <text x="238" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">爭地</text>
    <text x="240" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">經濟史家矢內原忠雄：《帝國主義下的臺灣》核心分析</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 殖民現代性：差別教育、衛生規訓與守時觀念",
                  content:
                    "日治時期在臺灣建立了現代司法、西醫公衛（撲滅鼠疫瘧疾、下水道與臺北帝國大學醫學部）、標準時間（星期制與守時觀念）以及現代美術音樂（臺展三少年：陳進、林玉山、郭雪湖）。然而學者以「殖民現代性」指出，這些現代化並非基於公民平等，而是伴隨制度性的差別待遇：如教育採日人「小學校」、臺人「公學校」、原住民「蕃童教育所」分流；1922 年雖改制「日臺共學」，但高階中學與臺北帝大錄取率仍嚴重偏向日人，臺籍菁英多轉攻醫學（較無政治敏感且具社會地位）或赴日本留學，深刻塑造了戰前知識分子的認同與抗爭視野。",
                  formula: "殖民現代性 ＝ 現代建設（公衛・守時・西學）＋ 制度差別（小公學校分流・高教限額・參政剝奪）",
                  svgCaption: "[超綱延伸] 日治時期「殖民現代性」雙重結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="日治殖民現代性雙重結構圖">
  <defs>
    <marker id="hist-h1-1-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 日治時期「殖民現代性」的雙面結構</text>
  <rect x="24" y="48" width="204" height="126" rx="8" fill="#e0f2fe" stroke="#0284c7"/>
  <text x="126" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">現代化面向（工具理性）</text>
  <text x="34" y="92" font-size="10" fill="#0c4a6e">• 西醫公衛：自來水、下水道、防疫</text>
  <text x="34" y="112" font-size="10" fill="#0c4a6e">• 時間規訓：標準時間、星期休假制</text>
  <text x="34" y="132" font-size="10" fill="#0c4a6e">• 現代藝文：臺展三少年、新文學</text>
  <text x="34" y="152" font-size="10" fill="#0c4a6e">• 法治與交通：鐵路、郵電、登記制</text>
  <rect x="252" y="48" width="204" height="126" rx="8" fill="#fce7f3" stroke="#db2777"/>
  <text x="354" y="70" text-anchor="middle" font-size="12" font-weight="700" fill="#831843">殖民差別面向（權力不對等）</text>
  <text x="262" y="92" font-size="10" fill="#9d174d">• 教育分流：小學／公學／蕃童教育所</text>
  <text x="262" y="112" font-size="10" fill="#9d174d">• 高教瓶頸：臺北帝大以日生為主</text>
  <text x="262" y="132" font-size="10" fill="#9d174d">• 職位歧視：同工不同酬（加給制）</text>
  <text x="262" y="152" font-size="10" fill="#9d174d">• 政治無權：無帝國議會席次</text>
  <g class="svg-anno">
    <rect x="44" y="192" width="392" height="46" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">社會後果：臺籍菁英大量習醫或赴日留學</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#6d28d9">醫師（如蔣渭水、賴和）成為 1920 年代社會啟蒙與抗爭核心</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "何謂「米糖相剋」？為何日治時期醫師族群（如蔣渭水、賴和）會在社會文化運動中扮演核心角色？"
            }
          },
          confusions: [
            {
              title: "《六三法》與《法三號》的時代與意義辨析",
              compareTable: {
                headers: ["對照項目", "《六三法》（1896）", "《法三號》（1921）"],
                rows: [
                  ["所屬時期", "前期武官總督（無方針主義）", "文官總督（內地延長主義）"],
                  ["法律位階", "原則適用總督「律令」，日本內地法律為例外", "原則適用「日本內地法律」，總督律令改為補充例外"],
                  ["實質影響", "確立總督集大權於一身的委任立法專制", "形式縮小總督立法權，但總督仍保有廣泛律令與行政裁量權"]
                ]
              },
              trapAlert: "常見誤區：以為 1921 年《法三號》頒布後，臺灣總督就完全喪失律令權或臺灣人立刻獲得與日本人平等的參政權。事實上總督仍維持高度專權，故林獻堂等人仍持續推動臺灣議會設置請願運動。"
            },
            {
              title: "日治時期初等教育三軌分流比較",
              compareTable: {
                headers: ["學校類型", "主要招收對象", "主管機關與特色"],
                rows: [
                  ["小學校", "在臺日本人子弟（1922 後開放少數通日語臺童）", "學制與日本內地銜接，師資設備最優"],
                  ["公學校", "漢人與平埔族子弟", "修業年限與課程較簡易，重實用與日語教育"],
                  ["蕃童教育所", "山地原住民子弟", "由「蕃地警察」兼任教師，結合教化與治安控管"]
                ]
              },
              trapAlert: "常見誤區：將「蕃童教育所」與一般文教體系混淆。蕃童教育所是由警察系統設立並由駐在所警員授課，與文教部門主管的蕃人公學校有所不同。"
            }
          ],
          questions: [
            {
              id: "hist-h1-1-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "日治前期民政長官後藤新平推動多項基礎建設，並於 1905 年使臺灣總督府達成「財政獨立」，不再需要日本母國補貼。下列哪一項措施對增加總督府穩定稅收貢獻最為直接？",
              options: [
                { label: "A", text: "土地調查與實施鴉片、樟腦、鹽等專賣制度" },
                { label: "B", text: "興建日月潭水力發電工程發展煉鋁工業" },
                { label: "C", text: "推行皇民化運動與改日本姓氏" },
                { label: "D", text: "舉辦臺灣史上首次市會議員民選" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "鎖定時間點：1905 年達成財政獨立，屬後藤新平（1898–1906）任內政績。",
                  "連結財政來源：土地調查查出大量隱田使地租暴增，加上專賣制度（鴉片、鹽、樟腦等）提供龐大獨占收入。"
                ],
                conceptBasis: "日治初期後藤新平的基礎調查與財政獨立政策。",
                optionAnalysis: {
                  A: "正確：土地調查使田賦大幅增加，配合專賣制度收入，讓總督府於 1905 年提前財政獨立。",
                  B: "錯誤：日月潭水力發電廠完工於 1934 年，屬 1930 年代工業化建設。",
                  C: "錯誤：皇民化運動始於 1937 年中日戰爭爆發後。",
                  D: "錯誤：首次地方選舉舉行於 1935 年，並非財政獨立主因。"
                }
              }
            },
            {
              id: "hist-h1-1-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "1920 至 1930 年間由技師八田與一主持興建的哪一項大型水利工程，將原本「看天田」遍布的臺灣西南部平原轉變為實施「三年輪作制」的重要農業產區？",
              options: [
                { label: "A", text: "八堡圳" },
                { label: "B", text: "嘉南大圳" },
                { label: "C", text: "曹公圳" },
                { label: "D", text: "瑠公圳" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "鎖定關鍵人物與年代：1920–1930 年、八田與一、三年輪作制。",
                  "對應工程：嘉南大圳（含烏山頭水庫），灌溉面積達十五萬甲。"
                ],
                conceptBasis: "日治時期農業水利建設與嘉南大圳。",
                optionAnalysis: {
                  A: "錯誤：八堡圳為清康熙年間施世榜於彰化興修。",
                  B: "正確：八田與一興建嘉南大圳與烏山頭水庫，實施水稻、甘蔗、雜作三年輪作制。",
                  C: "錯誤：曹公圳為清道光年間鳳山知縣曹謹督修。",
                  D: "錯誤：瑠公圳為清乾隆年間郭錫瑠於臺北盆地修築。"
                }
              }
            },
            {
              id: "hist-h1-1-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1919 年日本政府改派首位文官總督田健治郎治臺，並改採「內地延長主義」。促成日本統治方針由高壓隔離轉向溫和同化的最主要國際與區域背景為何？",
              options: [
                { label: "A", text: "中日戰爭全面爆發，日本急需徵召臺灣青年赴南洋作戰" },
                { label: "B", text: "霧社事件爆發導致日本國會下令撤換所有武官總督" },
                { label: "C", text: "第一次世界大戰後「民族自決」思潮高漲，加上朝鮮爆發三一獨立運動震動日本朝野" },
                { label: "D", text: "1929 年世界經濟大恐慌迫使日本縮減殖民地軍費" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "定位 1919 年關鍵歷史背景：一戰剛結束，威爾遜提出民族自決原則，朝鮮於 1919 年 3 月爆發三一運動。",
                  "日本為避免殖民地獨立浪潮擴散，並配合國內「大正民主」風氣，遂改派文官總督推行內地延長主義。"
                ],
                conceptBasis: "日治中期「內地延長主義」的國際與區域背景。",
                optionAnalysis: {
                  A: "錯誤：中日戰爭爆發於 1937 年，對應的是第三時期「皇民化運動」。",
                  B: "錯誤：霧社事件發生於 1930 年，遠晚於 1919 年改派文官總督。",
                  C: "正確：一戰後民族自決思潮與 1919 朝鮮三一運動，促使日本調整為文官總督與同化政策。",
                  D: "錯誤：世界經濟大恐慌爆發於 1929 年，與 1919 年轉向無關。"
                }
              }
            },
            {
              id: "hist-h1-1-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1921 年起，林獻堂、蔣渭水等人連續十四年向日本帝國議會遞交請願書，推動「臺灣議會設置請願運動」。這場運動的核心政治訴求為何？",
              options: [
                { label: "A", text: "要求日本立刻無條件撤出臺灣，建立臺灣民主國" },
                { label: "B", text: "要求在臺灣設立由住民民選的議會，行使特別立法權與總督府預算審議權" },
                { label: "C", text: "要求廢除所有漢文報紙並全面實施日語家庭制度" },
                { label: "D", text: "要求日本政府將臺灣改由美國國際託管" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "理解臺灣議會設置請願運動的「合法體制內抗爭」性質。",
                  "其目標是針對《六三法》總督專制，爭取設立民選臺灣議會以制衡總督立法與預算權。"
                ],
                conceptBasis: "1920 年代臺灣議會設置請願運動的訴求與定位。",
                optionAnalysis: {
                  A: "錯誤：該運動採合法體制內請願路線，主張在帝國體制下爭取自治議會，非武裝獨立。",
                  B: "正確：請願書明確要求設立民選臺灣議會，審議適用於臺灣的特別法與總督府預算。",
                  C: "錯誤：該運動成員創辦《臺灣民報》提倡白話漢文與文化自覺，反對抹殺本土文化。",
                  D: "錯誤：當時並無要求美國國際託管的訴求。"
                }
              }
            },
            {
              id: "hist-h1-1-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1930 年賽德克族莫那・魯道領導爆發霧社事件。事後臺灣總督府在檢討報告中被迫調整理蕃方針，下列哪一項屬於霧社事件後的政策變化？",
              options: [
                { label: "A", text: "將山地原住民改稱為「高砂族」，加速推行集團移住與皇民化同化教育" },
                { label: "B", text: "撤出所有山地警察，恢復清代劃界封山互不干涉政策" },
                { label: "C", text: "發還全部獵槍並開放原住民自行設立自治議會" },
                { label: "D", text: "廢除蕃童教育所，全面禁止原住民學習日語" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "檢視 1930 年霧社事件後的統治調整：總督府一方面強迫霧社倖存者遷往川中島（清流部落），一方面強化集團移住與定耕農業。",
                  "名義上於 1935 年改稱「高砂族」以淡化「蕃」字歧視，並於二戰期間動員「高砂義勇隊」。"
                ],
                conceptBasis: "霧社事件對日治理蕃政策的衝擊與後續演變。",
                optionAnalysis: {
                  A: "正確：事件後總督府改稱原住民為「高砂族」，並積極以集團移住與同化教育強化掌控。",
                  B: "錯誤：總督府並未撤出山地警察，反而透過集團移住讓警察更便於監控部落。",
                  C: "錯誤：總督府持續嚴格控管槍械，並未開放原住民自治議會。",
                  D: "錯誤：總督府反而加強日語與皇民思想教育，並未禁止學習日語。"
                }
              }
            },
            {
              id: "hist-h1-1-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "關於 1937 年後總督府推動「皇民化運動」的相關敘述，下列何者錯誤？",
              options: [
                { label: "A", text: "推行「國語家庭」認證，通過者可在配給物資與升學上獲得優待" },
                { label: "B", text: "推動寺廟整理與神佛升天運動，鼓勵民眾參拜日本神社" },
                { label: "C", text: "隨太平洋戰爭吃緊，陸續實施陸海軍特別志願兵制度，並於戰爭末期實施徵兵制" },
                { label: "D", text: "皇民化運動期間，臺灣民眾黨與臺灣地方自治聯盟獲准擴大活動以協助抗戰" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，須找出錯誤敘述。",
                  "臺灣民眾黨早於 1931 年遭強制解散，地方自治聯盟亦於 1937 年戰爭爆發後被迫解散，皇民化時期嚴禁一切臺灣本土政治結社。"
                ],
                conceptBasis: "皇民化運動內容與戰時政治言論壓制。",
                optionAnalysis: {
                  A: "不選（敘述正確）：總督府以配給與就學優待作為誘因，鼓勵臺人成為國語家庭。",
                  B: "不選（敘述正確）：推行正廳改善、寺廟整理與崇敬神社，試圖以神道取代漢人傳統信仰。",
                  C: "不選（敘述正確）：1942 年起實施陸軍特別志願兵，1945 年正式實施全面徵兵制。",
                  D: "正確（本敘述錯誤）：戰時體制下總督府全面壓制本土政治運動，民眾黨早已遭禁，自治聯盟亦於 1937 年解散。"
                }
              }
            },
            {
              id: "hist-h1-1-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 1925 年彰化爆發「二林蔗農事件」，農民抗議林本源製糖會社未事前公布收購價即強行採收甘蔗。此衝突背後反映日治時期哪一項制度性問題？",
              options: [
                { label: "A", text: "清代一田二主制尚未廢除，大租戶拒絕減租" },
                { label: "B", text: "總督府禁止臺灣農民種植蓬萊米，強制全島只能種甘蔗" },
                { label: "C", text: "原料採取區域制賦予新式糖廠壟斷收購與單方定價權，使蔗農喪失議價空間" },
                { label: "D", text: "英國洋行壓低臺灣蔗糖出口關稅導致糖廠虧損" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "連結「二林蔗農事件」與「第一憨，種甘蔗給會社磅」的結構背景。",
                  "原料採取區域制規定指定區內蔗農不得將甘蔗賣給他廠，亦不得自行製糖，形成糖廠絕對買方壟斷。"
                ],
                conceptBasis: "[超綱延伸] 原料採取區域制、米糖相剋與日治農民抗爭。",
                optionAnalysis: {
                  A: "錯誤：大租權已於 1904 年由總督府以公債收買徹底廢除。",
                  B: "錯誤：總督府並未禁止種植蓬萊米，反而因蓬萊米利潤高引發「米糖相剋」。",
                  C: "正確：原料採取區域制造成糖廠單方壟斷收購價與過磅權，是引爆二林蔗農事件的制度根源。",
                  D: "錯誤：日治時期臺灣糖業已由日資新式會社主導，外商洋行勢力早被排擠出局。"
                }
              }
            },
            {
              id: "hist-h1-1-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 學者以「殖民現代性」詮釋日治時期臺灣社會的轉變。下列哪一組歷史現象最能同時展現「現代化建置」與「殖民差別待遇」的雙重特質？",
              options: [
                { label: "A", text: "建立縱貫鐵路與基隆港，且臺籍商人可自由免稅壟斷對日航運" },
                { label: "B", text: "推動日臺共學，使公學校與小學校完全合併且課程待遇毫無差異" },
                { label: "C", text: "引入星期制與標準時間，同時廢除保甲連坐與警察違警例" },
                { label: "D", text: "設立臺北帝國大學與現代西醫體系，但高教錄取嚴重偏向日人，臺籍菁英多受限轉攻醫學" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "把握「殖民現代性」核心：現代制度與殖民歧視並存。",
                  "臺北帝大與西醫體系屬現代化成就，但名額與文官升遷嚴重向日人傾斜，迫使臺籍菁英集中於醫學領域。"
                ],
                conceptBasis: "[超綱延伸] 殖民現代性與日治時期教育、職業結構的差別待遇。",
                optionAnalysis: {
                  A: "錯誤：日治時期遠洋航運與大宗進出口主要由日本大型商社（三井、三菱等）掌控，臺商並無免稅壟斷權。",
                  B: "錯誤：1922 年日臺共學僅限少數通日語的臺人進入小學校，小公學校分流與差距依然存在。",
                  C: "錯誤：日治時期並未廢除保甲連坐與警察違警例，反而持續藉此規訓社會。",
                  D: "正確：兼具現代高等教育／西醫建置與制度性錄取不平等，最精準體現殖民現代性的雙重性。"
                }
              }
            }
          ]
        }
      ]
    },
    {
      semesterId: "h1-2",
      semesterLabel: "一下",
      bookTitle: "必修臺灣史下：戰後威權、經濟民主轉型與多元社會",
      units: [
        /* ==================== Unit 4: h1-2-u1 (Ch4) ==================== */
        {
          id: "h1-2-u1",
          gradeId: "h1",
          gradeLabel: "高一",
          semesterId: "h1-2",
          semesterLabel: "一下",
          bookLabel: "必修臺灣史",
          track: "臺灣史",
          code: "Ch4",
          title: "戰後初期、二二八事件與冷戰威權體制",
          subtitle: "戰後接收衝突、戒嚴白色恐怖、韓戰美援防禦與三階段土地改革",
          examTags: ["二二八事件", "動員戡亂", "戒嚴白色恐怖", "韓戰與美援", "三七五減租", "耕者有其田"],
          summary:
            "1945 年二戰結束後，中華民國政府接收臺灣，卻因行政長官公署專權、經濟惡性通膨與文化隔閡引爆 1947 年二二八事件。1949 年國府遷臺並頒布戒嚴令，結合《動員戡亂時期臨時條款》與《懲治叛亂條例》形成長期威權與白色恐怖體制；同時 1950 年韓戰爆發將臺灣納入美國冷戰防線，美援與三階段土地改革為戰後經濟復甦奠定基石。",
          lessons: {
            basic: {
              focus: "掌握戰後接收與二二八事件成因、威權戒嚴法制架構、韓戰美援轉折以及土地改革三步驟。",
              keyPoints: [
                {
                  heading: "戰後接收、二二八事件與威權戒嚴體制",
                  content:
                    "1945 年國民政府設立「臺灣省行政長官公署」（陳儀任行政長官），集行政、立法、司法與軍事大權於一身，形同延續總督府體制；加以接收舞弊、專賣壟斷、將物資運往中國大陸支援國共內戰導致嚴重通膨與糧荒，以及省籍語言文化隔閡，終因 1947 年 2 月 27 日臺北查緝私菸衝突引爆全臺「二二八事件」，隨後軍隊登陸鎮壓與清鄉，造成大量臺灣菁英與民眾傷亡，留下深遠歷史創傷。1948 年國民大會通過《動員戡亂時期臨時條款》擴大總統緊急權力並凍結總統連任限制（1960 修訂）；1949 年 5 月臺灣省警備總司令部頒布《戒嚴令》（長達 38 年，至 1987 年解嚴），實施黨禁、報禁與言論審查，配合《懲治叛亂條例》形成肅殺的「白色恐怖」時期。",
                  formula: "1945 長官公署接收 → 1947 二二八事件 → 1948 臨時條款 ＋ 1949 戒嚴令 → 38 年威權與白色恐怖",
                  svgCaption: "戰後初期至威權戒嚴體制形成脈絡圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戰後接收二二八與戒嚴體制脈絡圖">
  <defs>
    <marker id="hist-h1-2-u1-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b91c1c"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">戰後接收、二二八事件與威權法制（1945–1949）</text>
  <rect x="20" y="48" width="136" height="136" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="88" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1945 戰後接收矛盾</text>
  <text x="28" y="90" font-size="10" fill="#78350f">• 行政長官公署集權</text>
  <text x="28" y="109" font-size="10" fill="#78350f">• 惡性通膨・糧食外運</text>
  <text x="28" y="128" font-size="10" fill="#78350f">• 貪腐舞弊・統制經濟</text>
  <text x="28" y="147" font-size="10" fill="#78350f">• 語言與現代化落差</text>
  <rect x="172" y="48" width="136" height="136" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="240" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1947 二二八事件</text>
  <text x="180" y="90" font-size="10" fill="#7f1d1d">• 2/27 查緝私菸引爆</text>
  <text x="180" y="109" font-size="10" fill="#7f1d1d">• 處委會提政治改革</text>
  <text x="180" y="128" font-size="10" fill="#7f1d1d">• 軍隊鎮壓與清鄉</text>
  <text x="180" y="147" font-size="10" fill="#7f1d1d">• 臺籍菁英折損重創</text>
  <rect x="324" y="48" width="136" height="136" rx="8" fill="#e2e8f0" stroke="#475569"/>
  <text x="392" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">1948–49 威權法制</text>
  <text x="332" y="90" font-size="10" fill="#334155">• 動員戡亂臨時條款</text>
  <text x="332" y="109" font-size="10" fill="#334155">• 1949/5/20 實施戒嚴</text>
  <text x="332" y="128" font-size="10" fill="#334155">• 黨禁・報禁・軍審</text>
  <text x="332" y="147" font-size="10" fill="#334155">• 懲治叛亂→白色恐怖</text>
  <g class="svg-anno">
    <line x1="156" y1="116" x2="169" y2="116" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m1)"/>
    <line x1="308" y1="116" x2="321" y2="116" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m1)"/>
    <text x="240" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">歷史影響：省籍隔閡加深、長期政治噤聲，直到 1987 解嚴才逐步平反</text>
  </g>
</svg>`
                },
                {
                  heading: "韓戰與美援、冷戰防線及土地改革三步驟",
                  content:
                    "1949 年底國府遷臺時局勢危急，美國一度發表《中美關係白皮書》採觀望態度。1950 年 6 月「韓戰」爆發，美國為圍堵共產勢力，派遣第七艦隊巡防臺灣海峽並恢復「美援」（1951–1965 年共約 15 億美元，涵蓋糧食、基礎建設與工業物資）；1954 年臺美更簽署《中美共同防禦條約》，臺灣成為西太平洋反共第一島鏈核心。內政方面，為穩定農村、消弭共黨滲透並提升農業產量，政府於 1949–1953 年溫和推動三階段土地改革：(1) 1949「三七五減租」（地租上限由五成降至正產物年收 37.5%）；(2) 1951「公地放領」（將接收日產公有耕地低價售予佃農）；(3) 1953「耕者有其田」（徵收地主超額耕地轉放佃農，並以土地實物債券及臺泥、臺紙、農林、工礦四大公營公司股票補償地主）。",
                  formula: "1950 韓戰 → 第七艦隊＋美援（1951–65）＋1954 共同防禦條約｜土改＝三七五減租 → 公地放領 → 耕者有其田",
                  svgCaption: "1950 年代臺灣外部安全（美援）與內部穩定（土改）雙支柱",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="韓戰美援與三階段土地改革圖">
  <defs>
    <marker id="hist-h1-2-u1-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1950 年代臺灣轉危為安的雙支柱</text>
  <rect x="22" y="46" width="210" height="148" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="127" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">外部：冷戰防線與美援</text>
  <text x="32" y="90" font-size="10" fill="#1e40af">• 1950 韓戰爆發：第七艦隊協防</text>
  <text x="32" y="110" font-size="10" fill="#1e40af">• 1951–65 美援：穩定財政物價</text>
  <text x="32" y="130" font-size="10" fill="#1e40af">  （麵粉、棉花、電力與水利建設）</text>
  <text x="32" y="150" font-size="10" fill="#1e40af">• 1954 臺美共同防禦條約</text>
  <text x="32" y="172" font-size="10" font-weight="700" fill="#1d4ed8">保障臺海安全與外匯缺口</text>
  <rect x="248" y="46" width="210" height="148" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="353" y="68" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">內部：三階段土地改革</text>
  <text x="258" y="90" font-size="10" fill="#14532d">• ① 1949 三七五減租（租率封頂）</text>
  <text x="258" y="110" font-size="10" fill="#14532d">• ② 1951 公地放領（日產公地售農）</text>
  <text x="258" y="130" font-size="10" fill="#14532d">• ③ 1953 耕者有其田（徵收放領）</text>
  <text x="258" y="150" font-size="10" fill="#14532d">• 補償：實物債券＋四大公司股票</text>
  <text x="258" y="172" font-size="10" font-weight="700" fill="#15803d">自耕農大增、地主轉向工商</text>
  <g class="svg-anno">
    <rect x="44" y="208" width="392" height="34" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="229" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">雙軌成果：穩定農村與通貨（1949 發行新臺幣），為 1960s 經濟起飛鋪路</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "1950 年韓戰爆發如何徹底扭轉美國對臺灣的戰略態度？三階段土地改革的實施順序與補償方式為何？"
            },
            standard: {
              focus: "深入分析白色恐怖代表案件（雷震《自由中國》案等）、萬年國會形成機制，以及「以農業培養工業」（肥料換穀）的結構影響。",
              keyPoints: [
                {
                  heading: "戒嚴體制、萬年國會與白色恐怖言論壓制",
                  content:
                    "政府遷臺後，以「大陸淪陷無法改選」為由，透過司法院大法官釋字第 31 號（1954）允許第一屆中央民意代表（國大代表、立法委員、監察委員）無限期留任，形成長達四十餘年的「萬年國會」，僅於地方層級開放縣市長與省議員選舉（地方派系藉此興起）。在思想與結社控制上，情治單位（如警備總部）以《懲治叛亂條例》等嚴厲整肅異議者與左翼／臺獨／自由派人士，代表案件包含 1950 年代鹿窟事件、孫立人案、1960 年雷震創辦《自由中國》籌組「中國民主黨」遭以「知匪不報」判刑十年、1964 年彭明敏《台灣人民自救運動宣言》案等，使反對運動長期陷入寒蟬效應。",
                  formula: "釋字 31 號（萬年國會）＋ 警總軍法審判（《懲治叛亂條例》）→ 1960 雷震案等白色恐怖",
                  svgCaption: "戰後威權體制政治結構與白色恐怖控管圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戰後威權體制與萬年國會控管圖">
  <defs>
    <marker id="hist-h1-2-u1-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">戰後黨國威權體制的三重控制架構</text>
  <rect x="130" y="42" width="220" height="42" rx="8" fill="#1e293b" stroke="#0f172a"/>
  <text x="240" y="61" text-anchor="middle" font-size="12" font-weight="700" fill="#f8fafc">動員戡亂體制（總統緊急權）</text>
  <text x="240" y="76" text-anchor="middle" font-size="10" fill="#cbd5e1">一黨專政・凍結憲法連任限制</text>
  <rect x="20" y="114" width="136" height="84" rx="6" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="88" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">中央：萬年國會</text>
  <text x="28" y="154" font-size="10" fill="#312e81">• 1954 釋字第 31 號</text>
  <text x="28" y="170" font-size="10" fill="#312e81">• 第一屆民代不改選</text>
  <text x="28" y="186" font-size="10" fill="#312e81">• 維持法統象徵</text>
  <rect x="172" y="114" width="136" height="84" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="240" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">社會：戒嚴與情治</text>
  <text x="180" y="154" font-size="10" fill="#7f1d1d">• 黨禁・報禁・海禁</text>
  <text x="180" y="170" font-size="10" fill="#7f1d1d">• 警總軍法審判平民</text>
  <text x="180" y="186" font-size="10" fill="#7f1d1d">• 1960 雷震案最具代表</text>
  <rect x="324" y="114" width="136" height="84" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="392" y="134" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">地方：有限選舉</text>
  <text x="332" y="154" font-size="10" fill="#78350f">• 1950 開放縣市長民選</text>
  <text x="332" y="170" font-size="10" fill="#78350f">• 恩庇侍從・地方派系</text>
  <text x="332" y="186" font-size="10" fill="#78350f">• 無黨籍人士參政縫隙</text>
  <g class="svg-anno">
    <line x1="185" y1="84" x2="104" y2="110" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m3)"/>
    <line x1="240" y1="84" x2="240" y2="110" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m3)"/>
    <line x1="295" y1="84" x2="376" y2="110" stroke="#475569" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m3)"/>
    <text x="240" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">地方選舉意外成為黨外反對勢力累積草根能量的唯一合法管道</text>
  </g>
</svg>`
                },
                {
                  heading: "土地改革的深層效應與「肥料換穀」政策",
                  content:
                    "1949–1953 年土地改革大幅提升自耕農比例（由約 36% 增至 55% 以上），並瓦解傳統鄉村大地主勢力；地主獲得的四大公營公司股票雖部分賤賣，但大型地主（如辜振甫、林燈等）成功轉型為現代工業資本家。然而政府在 1950–1960 年代同步推動「以農業培養工業」政策，透過「田賦徵實、隨賦徵購、肥料換穀」（農民須以高比例稻穀向糧食局交換國營臺肥生產的化學肥料）壓低米價與工業勞工生活成本，雖成功累積工業化初期資本，卻也導致農村所得長期偏低、青壯人口大量外移都市，直到 1973 年才正式廢除肥料換穀制度。",
                  formula: "土改（自耕農增・地主轉工商）＋ 肥料換穀（壓低米價補貼工業）→ 工業起飛但農村所得相對落後",
                  svgCaption: "1950–1960 年代「以農業培養工業」資金移轉機制圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="以農業培養工業與肥料換穀機制圖">
  <defs>
    <marker id="hist-h1-2-u1-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">戰後「以農業培養工業」與肥料換穀機制</text>
  <rect x="24" y="54" width="124" height="114" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="86" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">農村與自耕農</text>
  <text x="34" y="98" font-size="10" fill="#14532d">• 土改後生產意願高</text>
  <text x="34" y="116" font-size="10" fill="#14532d">• 繳交田賦徵實</text>
  <text x="34" y="134" font-size="10" fill="#14532d">• 高價穀物換取肥料</text>
  <text x="34" y="152" font-size="10" fill="#14532d">• 過剩勞力移往都市</text>
  <rect x="178" y="54" width="124" height="114" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">政府（糧食局）</text>
  <text x="188" y="98" font-size="10" fill="#78350f">• 壟斷肥料與稻穀</text>
  <text x="188" y="116" font-size="10" fill="#78350f">• 掌握低價軍公教糧</text>
  <text x="188" y="134" font-size="10" fill="#78350f">• 出口米糖賺取外匯</text>
  <text x="188" y="152" font-size="10" fill="#78350f">• 轉投工業原料設備</text>
  <rect x="332" y="54" width="124" height="114" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="394" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">新興輕工業</text>
  <text x="342" y="98" font-size="10" fill="#1e40af">• 享有低糧價低工資</text>
  <text x="342" y="116" font-size="10" fill="#1e40af">• 吸收農村剩餘勞力</text>
  <text x="342" y="134" font-size="10" fill="#1e40af">• 紡織・食品・塑膠</text>
  <text x="342" y="152" font-size="10" fill="#1e40af">• 邁向出口擴張期</text>
  <g class="svg-anno">
    <line x1="148" y1="110" x2="175" y2="110" stroke="#15803d" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m4)"/>
    <line x1="302" y1="110" x2="329" y2="110" stroke="#15803d" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m4)"/>
    <rect x="36" y="192" width="408" height="44" rx="6" fill="#fee2e2" stroke="#dc2626"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">雙刃劍效應：工業迅速累積資本，但農民長期承擔「隱形農稅」</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#7f1d1d">直至 1973 年政府廢除肥料換穀，農村剝削機制才正式告終</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "「萬年國會」是如何透過大法官釋字形成的？「肥料換穀」政策如何達成「以農業培養工業」的效果，又帶來何種負面後果？"
            },
            advanced: {
              focus: "[超綱延伸] 探討 1951《舊金山和約》與 1952《中日和約》的國際法爭議，以及美援對戰後臺灣飲食文化（麵食化）與經濟體制的深層塑造。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 《舊金山和約》、《中日和約》與冷戰外交定位",
                  content:
                    "二戰結束後，1943 年《開羅宣言》與 1945 年《波茨坦公告》曾提及日本應將臺灣歸還中華民國，但隨著 1949 年兩岸分治與 1950 年韓戰爆發，美英等國在 1951 年召開舊金山和會時，對邀請北京或臺北代表產生分歧，最終兩岸均未受邀。《舊金山和約》第 2 條僅載明「日本放棄對臺灣及澎湖群島之一切權利、權利名義與要求」，未明文指定歸屬國，成為日後「臺灣地位未定論」與兩岸主權爭議的法理源頭。隨後在美國斡旋下，中華民國與日本於 1952 年簽署《中日和約》（臺北和約），確認日本放棄臺澎主權並恢復邦交，至 1972 年日中建交時日方片面宣布失效。",
                  formula: "1943 開羅宣言 → 1951 舊金山和約（日放棄臺澎未明言歸屬）→ 1952 中日和約（臺北簽署）",
                  svgCaption: "[超綱延伸] 戰後臺灣國際法地位與冷戰和約演變圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="舊金山和約與中日和約演變圖">
  <defs>
    <marker id="hist-h1-2-u1-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 戰後和約與臺灣國際地位爭議脈絡</text>
  <rect x="22" y="48" width="132" height="122" rx="8" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="88" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">1943 開羅宣言</text>
  <text x="30" y="90" font-size="10" fill="#312e81">• 美英中三國聲明</text>
  <text x="30" y="109" font-size="10" fill="#312e81">• 提及臺澎歸還民國</text>
  <text x="30" y="128" font-size="10" fill="#312e81">• 屬戰時政治宣示</text>
  <text x="30" y="147" font-size="10" fill="#312e81">• 1945 國府代表接收</text>
  <rect x="174" y="48" width="132" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1951 舊金山和約</text>
  <text x="182" y="90" font-size="10" fill="#78350f">• 韓戰與兩岸分治影響</text>
  <text x="182" y="109" font-size="10" fill="#78350f">• 兩岸政權皆未受邀</text>
  <text x="182" y="128" font-size="10" fill="#78350f">• 僅載日本放棄臺澎</text>
  <text x="182" y="147" font-size="10" fill="#78350f">• 未明文指定接收國</text>
  <rect x="326" y="48" width="132" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">1952 中日和約</text>
  <text x="334" y="90" font-size="10" fill="#14532d">• 美國斡旋臺北簽署</text>
  <text x="334" y="109" font-size="10" fill="#14532d">• 承襲舊金山放棄條款</text>
  <text x="334" y="128" font-size="10" fill="#14532d">• 臺日正式恢復邦交</text>
  <text x="334" y="147" font-size="10" fill="#14532d">• 1972 日中建交失效</text>
  <g class="svg-anno">
    <line x1="154" y1="108" x2="171" y2="108" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m5)"/>
    <line x1="306" y1="108" x2="323" y2="108" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m5)"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">冷戰現實考量優先於法理定論，奠定後續數十年臺海主權詮釋分歧</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 美援的社會文化滲透：從「相對基金」到麵食與留美潮",
                  content:
                    "美援不僅是冷戰軍事防護傘，更深度改寫戰後臺灣的經濟制度與日常生活。美方透過「美援相對基金」（將美國剩餘農產品小麥、黃豆、棉花在臺出售所得新臺幣存入專戶，由臺美共同審核用於石門水庫、中橫公路、臺電擴建與民間企業貸款），有效抑制惡性通膨並迫使政府推動「十九點財經改革措施」（1960）走向自由市場與民營企業扶植。在生活文化上，政府配合大量美援小麥成立麵粉加工業與推廣「多吃麵食」（麵粉袋製成內褲的時代記憶），使原以稻米為主的臺灣飲食融入麵包、饅頭與牛肉麵文化；學術界亦掀起「留美潮」，美國價值與技術標準全面取代戰前日本影響。",
                  formula: "美援物資（小麥・棉花）→ 相對基金（基礎建設・民企融資）＋ 十九點財經改革 ＋ 飲食麵食化與留美文化",
                  svgCaption: "[超綱延伸] 美援「相對基金」運作與文化影響示意圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="美援相對基金運作與文化影響圖">
  <defs>
    <marker id="hist-h1-2-u1-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 美援「相對基金」與戰後社會轉型</text>
  <rect x="22" y="52" width="126" height="96" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="85" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">美國剩餘農工物資</text>
  <text x="32" y="96" font-size="10" fill="#1e40af">• 小麥・黃豆・棉花</text>
  <text x="32" y="114" font-size="10" fill="#1e40af">• 機械設備・原物料</text>
  <text x="32" y="132" font-size="10" fill="#1e40af">• 在臺以新臺幣出售</text>
  <rect x="176" y="52" width="128" height="96" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="240" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">美援相對基金專戶</text>
  <text x="186" y="96" font-size="10" fill="#78350f">• 回收市面游資抗通膨</text>
  <text x="186" y="114" font-size="10" fill="#78350f">• 臺美共同審核用途</text>
  <text x="186" y="132" font-size="10" fill="#78350f">• 促成 19 點財經改革</text>
  <rect x="332" y="52" width="126" height="96" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="395" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">投入建設與社會</text>
  <text x="342" y="96" font-size="10" fill="#14532d">• 石門水庫・中橫・電力</text>
  <text x="342" y="114" font-size="10" fill="#14532d">• 融資扶植民營企業</text>
  <text x="342" y="132" font-size="10" fill="#14532d">• 獎學金帶動留美潮</text>
  <g class="svg-anno">
    <line x1="148" y1="100" x2="173" y2="100" stroke="#0284c7" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m6)"/>
    <line x1="304" y1="100" x2="329" y2="100" stroke="#0284c7" stroke-width="1.5" marker-end="url(#hist-h1-2-u1-m6)"/>
    <rect x="36" y="176" width="408" height="54" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">日常生活變遷：從稻米社會走向「麵食普及」</text>
    <text x="240" y="218" text-anchor="middle" font-size="10" fill="#475569">美援麵粉袋衣褲、烘焙麵包與西式生活成為 1950–60 年代集體記憶</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何《舊金山和約》會成為日後臺灣國際法地位爭議的源頭？美援「相對基金」如何同時達成抑制通膨與推動基礎建設的效果？"
            }
          },
          confusions: [
            {
              title: "戰後三階段土地改革內容與對象比較",
              compareTable: {
                headers: ["階段與年份", "政策名稱", "核心做法與影響"],
                rows: [
                  ["第一階段（1949）", "三七五減租", "地租上限降至正產物年收 37.5%，租期至少六年，保障佃農耕作權"],
                  ["第二階段（1951）", "公地放領", "將接收自日本政府與日企之公有耕地，分期低價售予現耕農民"],
                  ["第三階段（1953）", "耕者有其田", "徵收地主保留額以外耕地放領佃農，以實物債券與四大公司股票補償地主"]
                ]
              },
              trapAlert: "常見誤區：把「三七五減租」誤解為「地主分 37.5%、佃農分 62.5% 是由政府發給地主股票」。發放四大公司股票與實物債券是在第三階段「耕者有其田」（1953）才實施的徵收補償方案。"
            },
            {
              title: "《動員戡亂時期臨時條款》與《戒嚴令》法制功能比較",
              compareTable: {
                headers: ["對照項目", "《動員戡亂時期臨時條款》（1948–1991）", "《臺灣省戒嚴令》（1949–1987）"],
                rows: [
                  ["法制位階", "國民大會制定，位階等同並凍結部分憲法條文", "由臺灣省警備總司令部頒布之軍事緊急狀態命令"],
                  ["核心效果", "擴大總統緊急處分權、解除連任限制、成為萬年國會與威權核心依據", "限制集會結社出版自由（黨禁、報禁），平民涉政治案須受軍事審判"],
                  ["終止時間", "1991 年由李登輝總統宣告終止動員戡亂時期並廢止", "1987 年 7 月 15 日由蔣經國總統宣布正式解嚴"]
                ]
              },
              trapAlert: "常見誤區：以為 1987 年解嚴後，動員戡亂時期也同時結束。其實 1987 年僅解除《戒嚴令》，《臨時條款》是直到 1991 年才正式廢止，國會全面改選則於 1991–1992 年完成。"
            }
          ],
          questions: [
            {
              id: "hist-h1-2-u1-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "1945 年二戰結束後，國民政府設立「臺灣省行政長官公署」統治臺灣，由陳儀出任長官。該機構因集行政、立法、司法與軍事大權於一身，被當時臺灣民眾譏為形同日治時期何種體制的延續？",
              options: [
                { label: "A", text: "臺灣總督府體制" },
                { label: "B", text: "荷蘭地方會議體制" },
                { label: "C", text: "清代臺灣巡撫衙門" },
                { label: "D", text: "戰後省議會自治體制" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "辨識行政長官公署的權力特徵：在中國大陸各省為省政府委員制，唯獨臺灣設集大權於一身的行政長官公署。",
                  "對照歷史經驗：與日治時期《六三法》下集大權的「臺灣總督府」高度相似，引發臺人強烈失落感。"
                ],
                conceptBasis: "戰後初期臺灣省行政長官公署的特殊集權體制。",
                optionAnalysis: {
                  A: "正確：行政長官公署集大權於一身，迥異於中國大陸一般省制，被臺人視為新總督府。",
                  B: "錯誤：地方會議為荷治時期冊封原住民長老之制度，與公署集權無關。",
                  C: "錯誤：清代臺灣巡撫受朝廷部院與閩浙總督牽制，並非此處比擬對象。",
                  D: "錯誤：戰後初期並無具實權的民選省議會自治體制。"
                }
              }
            },
            {
              id: "hist-h1-2-u1-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "1950 年 6 月哪一場區域戰爭爆發後，美國總統杜魯門立刻改變觀望態度，派遣第七艦隊巡防臺灣海峽並重新啟動對臺大規模經濟與軍事援助？",
              options: [
                { label: "A", text: "越南戰爭" },
                { label: "B", text: "韓戰" },
                { label: "C", text: "八二三砲戰" },
                { label: "D", text: "中印邊界戰爭" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "鎖定時間點：1950 年 6 月、杜魯門派第七艦隊協防臺海。",
                  "對應冷戰關鍵事件：1950 年 6 月 25 日北韓入侵南韓爆發「韓戰」，使臺灣戰略地位驟升。"
                ],
                conceptBasis: "1950 年韓戰爆發與美國對臺政策轉折。",
                optionAnalysis: {
                  A: "錯誤：美軍大規模介入越戰是在 1960 年代中期，晚於 1950 年。",
                  B: "正確：1950 年 6 月韓戰爆發，美國為圍堵共產陣營宣布臺海中立化並恢復對臺美援。",
                  C: "錯誤：八二三砲戰發生於 1958 年，當時第七艦隊與臺美共同防禦條約早已存在。",
                  D: "錯誤：中印邊界戰爭爆發於 1962 年，與 1950 年美援重啟無關。"
                }
              }
            },
            {
              id: "hist-h1-2-u1-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1953 年政府推動土地改革第三階段「耕者有其田」，徵收地主超過保留額的耕地放領給現耕佃農。政府對被徵收土地的地主採取何種補償方式，間接促成部分傳統地主轉型為工商業資本家？",
              options: [
                { label: "A", text: "全數發放黃金與美金現鈔" },
                { label: "B", text: "無償沒收土地，僅發給榮譽獎狀" },
                { label: "C", text: "以七成實物土地債券搭配三成四大公營公司（臺泥、臺紙、農林、工礦）股票補償" },
                { label: "D", text: "以澎湖與花東公有林地等面積交換" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "回憶 1953 年耕者有其田的補償設計：為避免印鈔引發惡性通膨，政府不發現金。",
                  "改以 70% 實物土地債券＋30% 四大公營公司股票（臺泥、臺紙、農林、工礦）補償，將土地資本引導至工業部門。"
                ],
                conceptBasis: "耕者有其田的補償機制與地主資本轉型。",
                optionAnalysis: {
                  A: "錯誤：當時國庫外匯與黃金吃緊，且發放巨額現金恐重燃惡性通膨，故未發現鈔。",
                  B: "錯誤：臺灣土改採溫和有償徵收，與中國大陸無償沒收鬥爭地主截然不同。",
                  C: "正確：以實物債券與四大公司股票補償地主，既避免通膨又促成部分地主轉型為工商企業家。",
                  D: "錯誤：政府並未以澎湖或花東林地交換西部耕地。"
                }
              }
            },
            {
              id: "hist-h1-2-u1-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1960 年自由派知識分子雷震在《自由中國》雜誌公開批判蔣中正三連任與一黨專政，並聯合臺籍地方政治人物（如李萬居、郭雨新）籌組「中國民主黨」，結果雷震隨即遭警備總部以「知匪不報」罪名判刑十年。此事件最能反映當時臺灣何種政治現實？",
              options: [
                { label: "A", text: "戒嚴時期僅壓制本省籍人士，對外省籍知識分子完全開放組黨" },
                { label: "B", text: "美國政府施壓要求臺灣立即取締所有自由派雜誌" },
                { label: "C", text: "當時臺灣已解除黨禁，雷震是因選舉賄選而入獄" },
                { label: "D", text: "威權體制嚴密防堵跨省籍反對黨成形，並藉軍法與國安罪名打擊和平組黨運動" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "剖析 1960 年雷震案關鍵意義：外省自由派（雷震）與本省地方政治菁英（李萬居、郭雨新等）首度嘗試跨省籍聯合組黨。",
                  "當局以戒嚴體制與軍法審判瓦解組黨計畫，展現黨國對「組織反對黨」的絕對紅線。"
                ],
                conceptBasis: "白色恐怖時期的《自由中國》與雷震案歷史意義。",
                optionAnalysis: {
                  A: "錯誤：雷震本人即為外省籍國民黨元老出身，顯示威權鎮壓對象不分省籍，凡觸及組黨紅線皆遭整肅。",
                  B: "錯誤：美國當時對雷震案反而頗有微詞，並非美方要求取締。",
                  C: "錯誤：臺灣直到 1987 年解嚴前後才逐步打破黨禁，雷震是以政治罪名（知匪不報）遭軍法判刑。",
                  D: "正確：雷震案充分體現戒嚴威權當局不容許跨省籍反對黨誕生，以軍法高壓扼殺民主化嘗試。"
                }
              }
            },
            {
              id: "hist-h1-2-u1-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1950 至 1960 年代臺灣推行「以農業培養工業」策略，其中「肥料換穀」制度規定農民必須以一定比例的稻穀向政府糧食局交換化學肥料。此制度對臺灣經濟與社會造成的雙重影響為何？",
              options: [
                { label: "A", text: "成功壓低糧價與工業勞工成本以累積工業資本，卻也形成隱形農稅使農村所得長期偏低" },
                { label: "B", text: "使農民稻米收入暴增十倍，導致都市工廠完全招不到工人" },
                { label: "C", text: "迫使臺灣全面放棄稻米種植，改種出口花卉與咖啡" },
                { label: "D", text: "讓民間肥料工廠壟斷農村金融，政府完全失去糧食調控權" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "理解「肥料換穀」的不等價交換本質：官定換穀比率偏高，使政府低成本取得大批稻穀。",
                  "推演雙重效應：一方面壓低軍公教糧與都市工資成本、出口米糖賺取外匯支持工業；另一方面剝奪農民利潤，造成農村經濟相對蕭條。"
                ],
                conceptBasis: "戰後「肥料換穀」與「以農業培養工業」的經濟結構。",
                optionAnalysis: {
                  A: "正確：肥料換穀透過不等價交換將農業剩餘移轉至工業部門，助力工業起飛但壓抑農民所得。",
                  B: "錯誤：該制度是壓低而非暴增農民收入，反倒促使農村青年大量湧入都市工廠。",
                  C: "錯誤：稻米仍是當時臺灣最主要的糧食作物，並未放棄種稻。",
                  D: "錯誤：肥料生產與換穀完全由公營臺肥與政府糧食局壟斷，非民間工廠主導。"
                }
              }
            },
            {
              id: "hist-h1-2-u1-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "關於戰後臺灣威權體制法制架構的敘述，下列何者錯誤？",
              options: [
                { label: "A", text: "《動員戡亂時期臨時條款》擴大總統緊急處分權並於 1960 年解除總統連任次數限制" },
                { label: "B", text: "1949 年頒布戒嚴令後，臺灣即同時停止舉辦縣市長與鄉鎮長等所有地方選舉" },
                { label: "C", text: "1954 年司法院大法官釋字第 31 號成為第一屆中央民意代表長期不改選的法理依據" },
                { label: "D", text: "戒嚴時期依據《懲治叛亂條例》等法令，一般平民涉犯政治案件須移送軍事審判" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "本題為反向題，須找出錯誤敘述。",
                  "戰後政府雖然凍結中央民代改選，但自 1950 年起即在臺灣實施地方自治，定期舉辦縣市長、縣市議員與鄉鎮長選舉。"
                ],
                conceptBasis: "戰後威權體制下「中央凍結、地方選舉」的雙軌特徵。",
                optionAnalysis: {
                  A: "不選（敘述正確）：臨時條款確實賦予總統緊急權並取消連任兩次之憲法限制。",
                  B: "正確（本敘述錯誤）：戒嚴期間政府並未停止地方選舉，1950 年起反而定期舉行縣市長與地方議員民選，用以吸納地方派系並展現自由中國形象。",
                  C: "不選（敘述正確）：釋字第 31 號使第一屆立監委繼續行使職權，形成萬年國會。",
                  D: "不選（敘述正確）：戒嚴體制下平民涉叛亂案須受軍事法庭審判，是白色恐怖冤錯假案叢生主因。"
                }
              }
            },
            {
              id: "hist-h1-2-u1-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 1951 年簽署的《舊金山和約》第 2 條規定「日本放棄對臺灣及澎湖群島之一切權利、權利名義與要求」，卻未明文寫出臺澎歸屬於哪一國家。造成此一條文措辭留白的最主要國際政治原因為何？",
              options: [
                { label: "A", text: "日本堅決拒絕放棄臺灣主權，迫使同盟國妥協" },
                { label: "B", text: "中華民國代表在舊金山會議上主動提議將臺灣交由聯合國永久託管" },
                { label: "C", text: "冷戰與兩岸分治格局下，美英等國對「誰代表中國」立場分歧且均未邀請兩岸與會，遂刻意模糊處理" },
                { label: "D", text: "蘇聯已占領澎湖群島，要求將臺澎劃歸共產國際" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "分析 1951 年舊金山和會的冷戰外交難題：英國已承認中華人民共和國，美國則仍承認在臺的中華民國，且韓戰正酣。",
                  "因美英對邀請哪一個中國政府無法達成共識，最終兩岸均未受邀，和約僅寫日本「放棄」臺澎而不指定受讓國。"
                ],
                conceptBasis: "[超綱延伸] 《舊金山和約》的冷戰外交背景與臺灣地位未定論源流。",
                optionAnalysis: {
                  A: "錯誤：戰敗國日本無權拒絕放棄臺澎，事實上和約已明確寫明日本放棄。",
                  B: "錯誤：中華民國並未受邀出席舊金山和會，亦未主動提議聯合國託管。",
                  C: "正確：美英對中國代表權分歧加上韓戰戰略考量，導致兩岸缺席且和約條文刻意留白。",
                  D: "錯誤：蘇聯從未占領澎湖群島，亦未簽署《舊金山和約》。"
                }
              }
            },
            {
              id: "hist-h1-2-u1-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 1951 至 1965 年間，美國透過「美援相對基金」機制協助臺灣經濟穩定。關於該基金的運作方式與歷史影響，下列敘述何者最為準確？",
              options: [
                { label: "A", text: "美方直接將美元現金存入臺灣農民個人帳戶，促成農村消費熱潮" },
                { label: "B", text: "相對基金僅能用於採購美國軍艦與戰機，嚴禁投入電力與水利工程" },
                { label: "C", text: "該基金完全由臺灣省議會單獨支配，美國顧問無權過問資金流向" },
                { label: "D", text: "政府將美援小麥與棉花等物資在臺售出，將收回的新臺幣存入專戶，既可收縮通貨又可投入石門水庫等基礎建設與民企貸款" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "理解美援「相對基金」（Counterpart Fund）設計：美國提供剩餘農工物資，臺灣政府於國內販售換取新臺幣並存入專戶。",
                  "檢視雙重效應：一方面吸收市面過多貨幣抑制通膨，另一方面由臺美共同審核運用於電力、水利（如石門水庫）、交通與扶植民營企業。"
                ],
                conceptBasis: "[超綱延伸] 美援相對基金的財政運作與戰後經濟建設。",
                optionAnalysis: {
                  A: "錯誤：美援並未直接發放美元現金給個別農民，而是以物資輸入與相對基金專戶運作。",
                  B: "錯誤：相對基金大量投入石門水庫、臺電擴建、中橫公路與民營企業融資，並非僅限軍購。",
                  C: "錯誤：相對基金動支須經臺美雙方共同審核（美援會與美方安全分署），美方藉此引導臺灣財經改革。",
                  D: "正確：透過在臺販售美援物資回籠新臺幣存入專戶，同時達成穩定物價與支應重大公共建設的雙重目標。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 5: h1-2-u2 (Ch5) ==================== */
        {
          id: "h1-2-u2",
          gradeId: "h1",
          gradeLabel: "高一",
          semesterId: "h1-2",
          semesterLabel: "一下",
          bookLabel: "必修臺灣史",
          track: "臺灣史",
          code: "Ch5",
          title: "經濟轉型、民主化歷程與公民社會興起",
          subtitle: "從進口替代、出口擴張、十大建設與竹科，到美麗島事件、解嚴與政黨輪替",
          examTags: ["進口替代", "出口擴張", "十大建設", "新竹科學園區", "美麗島事件", "1987解嚴", "總統直選"],
          summary:
            "戰後臺灣經濟在四十年間完成驚人躍升：1950 年代進口替代、1960 年代加工出口區帶動出口擴張、1970 年代十大建設強化重工業與交通基建、1980 年代新竹科學園區開啟半導體與高科技時代。伴隨中產階級崛起與外交受挫，黨外運動自 1970 年代匯流，歷經美麗島事件、1987 解嚴、野百合學運、國會全面改選與 1996 總統直選，最終於 2000 年完成首次政黨輪替。",
          lessons: {
            basic: {
              focus: "掌握戰後臺灣經濟發展四大階段，以及從美麗島事件、1987 解嚴到 2000 首次政黨輪替的民主化里程碑。",
              keyPoints: [
                {
                  heading: "戰後臺灣經濟轉型四大階段（臺灣奇蹟）",
                  content:
                    "戰後臺灣經濟依內外局勢歷經四次關鍵轉型：(1) 1950 年代「進口替代」：以高關稅與外匯管制保護本土民生輕工業（紡織、麵粉、水泥、塑膠），減少對外匯的消耗；(2) 1960 年代「出口擴張」：因內需飽和，政府推動《獎勵投資條例》並於 1966 年設立全球首座「高雄加工出口區」，結合廉價勤奮勞力（「客廳即工廠」）與代工模式，使臺灣躍居「亞洲四小龍」；(3) 1970 年代「十大建設」：因應 1973 第一次石油危機與交通瓶頸，行政院長蔣經國推動中山高速公路、鐵路電氣化、中正國際機場、核一廠及中鋼、中船、石化工業，奠定重化工業與基礎設施骨架；(4) 1980 年代起「產業升級與高科技化」：1980 年成立「新竹科學工業園區」，引進工研院與海外歸國人才，發展積體電路（IC，如台積電專業晶圓代工）與資訊電子產業。",
                  formula: "1950s 進口替代（保護輕工）→ 1960s 出口擴張（加工出口區）→ 1970s 十大建設（基建重工）→ 1980s 竹科（高科技 IC）",
                  svgCaption: "戰後臺灣經濟轉型四階段演進階梯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="戰後臺灣經濟發展四階段圖">
  <defs>
    <marker id="hist-h1-2-u2-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0369a1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">戰後臺灣經濟轉型四大階段（1950s–1980s+）</text>
  <rect x="20" y="168" width="104" height="62" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="72" y="187" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1950s 進口替代</text>
  <text x="72" y="204" text-anchor="middle" font-size="10" fill="#78350f">高關稅保護內需</text>
  <text x="72" y="219" text-anchor="middle" font-size="10" fill="#78350f">紡織・水泥・塑膠</text>
  <rect x="132" y="132" width="104" height="62" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="184" y="151" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">1960s 出口擴張</text>
  <text x="184" y="168" text-anchor="middle" font-size="10" fill="#14532d">1966 高雄加工區</text>
  <text x="184" y="183" text-anchor="middle" font-size="10" fill="#14532d">客廳即工廠・外銷</text>
  <rect x="244" y="92" width="104" height="62" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="296" y="111" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1970s 十大建設</text>
  <text x="296" y="128" text-anchor="middle" font-size="10" fill="#1e40af">因應石油危機</text>
  <text x="296" y="143" text-anchor="middle" font-size="10" fill="#1e40af">國道・中鋼・石化</text>
  <rect x="356" y="48" width="104" height="62" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="408" y="67" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">1980s 產業升級</text>
  <text x="408" y="84" text-anchor="middle" font-size="10" fill="#4c1d95">1980 新竹科學園區</text>
  <text x="408" y="99" text-anchor="middle" font-size="10" fill="#4c1d95">半導體・資訊電子</text>
  <g class="svg-anno">
    <line x1="72" y1="160" x2="178" y2="124" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m1)"/>
    <line x1="184" y1="124" x2="290" y2="84" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m1)"/>
    <line x1="296" y1="84" x2="352" y2="62" stroke="#0369a1" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m1)"/>
    <text x="304" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">轉型動力：勞力密集 → 資本密集 → 技術與知識密集</text>
  </g>
</svg>`
                },
                {
                  heading: "黨外運動、解嚴與臺灣民主化里程碑",
                  content:
                    "1970 年代中華民國面臨外交重大挫敗（1971 退出聯合國、1972 日中建交、1979 臺美斷交），加以教育普及與中產階級壯大，要求政治改革的「黨外運動」興起。1977 年爆發「中壢事件」（抗議作票），1979 年 12 月 10 日世界人權日高雄爆發「美麗島事件」，當局大舉逮捕黃信介、施明德等人並進行軍法大審，卻反而喚醒社會民主意識，辯護律師（如陳水扁、謝長廷等）與受難者家屬相繼投入選舉。1986 年民主進步黨突破黨禁宣布成立；1987 年 7 月 15 日蔣經國宣布「解嚴」，隨後開放報禁與大陸探親。1990 年「野百合學運」促成憲政改革，李登輝時期完成 1991 年終止動員戡亂、1991–1992 年國會全面改選，以及 1996 年首次總統公民直選；2000 年陳水扁當選總統，實現臺灣史上首次和平政黨輪替。",
                  formula: "1979 美麗島 → 1986 民進黨成立 → 1987 解嚴 → 1990 野百合 → 1992 國會改選 → 1996 總統直選 → 2000 政黨輪替",
                  svgCaption: "臺灣民主化關鍵里程碑時間軸（1979–2000）",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣民主化關鍵里程碑時間軸">
  <defs>
    <marker id="hist-h1-2-u2-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">臺灣「寧靜革命」民主化里程碑（1979–2000）</text>
  <line x1="28" y1="128" x2="450" y2="128" stroke="#15803d" stroke-width="2" marker-end="url(#hist-h1-2-u2-m2)"/>
  <circle cx="54" cy="128" r="5" fill="#dc2626"/>
  <circle cx="132" cy="128" r="5" fill="#ea580c"/>
  <circle cx="206" cy="128" r="5" fill="#d97706"/>
  <circle cx="280" cy="128" r="5" fill="#0284c7"/>
  <circle cx="354" cy="128" r="5" fill="#4f46e5"/>
  <circle cx="426" cy="128" r="5" fill="#16a34a"/>
  <text x="54" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1979</text>
  <text x="54" y="106" text-anchor="middle" font-size="10" fill="#7f1d1d">美麗島事件</text>
  <text x="132" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">1986–87</text>
  <text x="132" y="172" text-anchor="middle" font-size="10" fill="#7c2d12">民進黨・解嚴</text>
  <text x="206" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1990</text>
  <text x="206" y="106" text-anchor="middle" font-size="10" fill="#78350f">野百合學運</text>
  <text x="280" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">1991–92</text>
  <text x="280" y="172" text-anchor="middle" font-size="10" fill="#0c4a6e">廢臨時條款</text>
  <text x="280" y="187" text-anchor="middle" font-size="10" fill="#0c4a6e">國會全面改選</text>
  <text x="354" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">1996</text>
  <text x="354" y="106" text-anchor="middle" font-size="10" fill="#312e81">首次總統直選</text>
  <text x="426" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2000</text>
  <text x="426" y="172" text-anchor="middle" font-size="10" fill="#14532d">首次政黨輪替</text>
  <g class="svg-anno">
    <rect x="38" y="206" width="404" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="227" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">歷史特色：由下而上黨外與公民抗爭 × 由上而下憲政改革和平轉型</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "1960 年代臺灣為何能從「進口替代」順利轉向「出口擴張」？1987 年解嚴與 1991 年終止動員戡亂各自解除哪些威權限制？"
            },
            standard: {
              focus: "剖析 1970 年代外交衝擊與本土意識覺醒（鄉土文學論戰、校園民歌），以及 1980 年代多元公民社會運動的蓬勃興起。",
              keyPoints: [
                {
                  heading: "1970 年代外交危機與本土文化自覺",
                  content:
                    "1971 年聯合國大會通過第 2758 號決議，中華民國退出聯合國；1972 年日本與中共建交並與臺斷交；1979 年美國與中共建交並終止《中美共同防禦條約》（另訂《臺灣關係法》維持非官方安全與經貿關係）。一連串外交衝擊動搖了當局「反攻大陸、代表全中國」的正當性，卻意外激發臺灣知識界「回歸現實、關懷本土」的文化轉向：文學界爆發 1977–1978 年「鄉土文學論戰」（陳映真、黃春明、王拓等以臺灣農村與底層勞動者為題材，對抗現代主義西化風潮）；音樂界興起「校園民歌運動」（主張「唱自己的歌」，打破歐美西洋音樂壟斷）；美術與建築界亦展開本土攝影與古蹟保存風潮。",
                  formula: "1971 退聯 ＋ 1979 臺美斷交（《臺灣關係法》）→ 革新保臺 ＋ 鄉土文學論戰 ＋ 校園民歌本土覺醒",
                  svgCaption: "1970 年代外交挫敗與本土文化意識覺醒關聯圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1970年代外交挫敗與本土文化覺醒圖">
  <defs>
    <marker id="hist-h1-2-u2-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1970 年代外交衝擊與臺灣本土意識覺醒</text>
  <rect x="24" y="48" width="186" height="136" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="117" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">外交接連受挫</text>
  <text x="34" y="92" font-size="10" fill="#7f1d1d">• 1971 退出聯合國（2758決議）</text>
  <text x="34" y="112" font-size="10" fill="#7f1d1d">• 1972 日中建交、臺日斷交</text>
  <text x="34" y="132" font-size="10" fill="#7f1d1d">• 1979 臺美斷交（臺灣關係法）</text>
  <text x="34" y="156" font-size="10" font-weight="700" fill="#b91c1c">動搖「代表全中國」正當性</text>
  <rect x="270" y="48" width="186" height="136" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="363" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">社會與文化轉向</text>
  <text x="280" y="92" font-size="10" fill="#14532d">• 政治：黨外興起、吹臺青</text>
  <text x="280" y="112" font-size="10" fill="#14532d">• 文學：鄉土文學論戰（1977）</text>
  <text x="280" y="132" font-size="10" fill="#14532d">• 音樂：校園民歌「唱自己的歌」</text>
  <text x="280" y="156" font-size="10" font-weight="700" fill="#15803d">凝視臺灣土地與底層現實</text>
  <g class="svg-anno">
    <line x1="210" y1="116" x2="266" y2="116" stroke="#b45309" stroke-width="2" marker-end="url(#hist-h1-2-u2-m3)"/>
    <text x="238" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">激發</text>
    <rect x="44" y="204" width="392" height="36" rx="6" fill="#fef3c7" stroke="#d97706"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">雙軌回應：官方推「吹臺青」本土化，民間展開文化與民主啟蒙</text>
  </g>
</svg>`
                },
                {
                  heading: "1980 年代解嚴前後公民社會與多元社會運動",
                  content:
                    "快速工業化帶來嚴重環境汙染、勞資失衡與農村困境，伴隨 1987 年解嚴釋放集會結社能量，1980 年代成為臺灣公民社會運動爆發期：環保運動代表如 1986 年彰化「鹿港反杜邦運動」（臺灣首次由地方民眾成功阻擋大型跨國汙染設廠）；農民運動代表為 1988 年「五二〇農民運動」（反對美國農產品傾銷、爭取農保）；消費者權益有 1980 年成立之「消基會」；婦女運動由呂秀蓮、李元貞（《婦女新知》）推動，促成民法親屬編修法與性別平等；住房正義有 1989 年「無殼蝸牛運動」（夜宿忠孝東路）。此外，1987 年開放大陸探親後，兩岸經貿與民間交流重啟，1991 年雙方分別設立海基會與海協會處理事務性協商。",
                  formula: "解嚴鬆綁 ＋ 工業化副作用 → 環保（反杜邦）・農權（520）・婦運・勞運・無殼蝸牛 → 公民社會成熟",
                  svgCaption: "1980 年代臺灣多元公民社會運動星象圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1980年代臺灣公民社會運動圖">
  <defs>
    <marker id="hist-h1-2-u2-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">1980 年代臺灣公民社會運動大爆發</text>
  <rect x="172" y="102" width="136" height="52" rx="10" fill="#0f766e" stroke="#115e59"/>
  <text x="240" y="124" text-anchor="middle" font-size="12" font-weight="700" fill="#ffffff">1987 解嚴前後</text>
  <text x="240" y="142" text-anchor="middle" font-size="10" fill="#ccfbf1">多元公民社會崛起</text>
  <rect x="22" y="44" width="128" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="86" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">環保：鹿港反杜邦</text>
  <text x="86" y="79" text-anchor="middle" font-size="10" fill="#14532d">1986 反公害首勝</text>
  <rect x="330" y="44" width="128" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="394" y="63" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">農權：520 農運</text>
  <text x="394" y="79" text-anchor="middle" font-size="10" fill="#78350f">1988 爭農保反傾銷</text>
  <rect x="22" y="176" width="128" height="44" rx="6" fill="#fce7f3" stroke="#db2777"/>
  <text x="86" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">婦運：《婦女新知》</text>
  <text x="86" y="211" text-anchor="middle" font-size="10" fill="#9d174d">促民法親屬編平權</text>
  <rect x="330" y="176" width="128" height="44" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="394" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">居住：無殼蝸牛</text>
  <text x="394" y="211" text-anchor="middle" font-size="10" fill="#1e40af">1989 夜宿忠孝東路</text>
  <g class="svg-anno">
    <line x1="176" y1="108" x2="144" y2="90" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m4)"/>
    <line x1="304" y1="108" x2="336" y2="90" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m4)"/>
    <line x1="176" y1="148" x2="144" y2="174" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m4)"/>
    <line x1="304" y1="148" x2="336" y2="174" stroke="#0f766e" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m4)"/>
    <text x="240" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">尚含消基會（1980）、原住民還我土地（1988）與客家還我母語（1988）</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "1970 年代外交挫敗為何反而促成鄉土文學與校園民歌等本土文化覺醒？鹿港反杜邦運動在臺灣社運史上有何指標意義？"
            },
            advanced: {
              focus: "[超綱延伸] 剖析中小企業與「發展型國家」在臺灣經濟奇蹟中的角色，以及 1990 年代七次修憲對臺灣憲政體制（半總統制）的塑造。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 「發展型國家」與中小企業網絡的臺灣模式",
                  content:
                    "政治經濟學界常以「發展型國家」（Developmental State）解釋東亞經濟奇蹟：政府透過技術官僚（如尹仲容、李國鼎、孫運璿）主導產業政策、關稅保護、外匯調控與公營上游原料（中油、中鋼），有計畫地引導資源升級。不同於南韓刻意扶植財閥（Chaebol），戰後臺灣因政治考量（防範本土大資本挑戰黨國）與家族企業文化，形成「上游公營大廠＋下游靈活中小企業」的獨特分工結構。龐大的中小企業網絡（如鞋業、自行車、電腦零組件）具備高度彈性與快速接單能力，使臺灣在 1980 年代全球個人電腦與半導體浪潮中搶佔關鍵代工位置，並曾創造「高成長與低貧富差距並存」的罕見紀錄。",
                  formula: "技術官僚（李國鼎・孫運璿）＋ 上游公營（中鋼・工研院）× 下游中小企業彈性網絡 ＝ 臺灣經濟模式",
                  svgCaption: "[超綱延伸] 臺灣「發展型國家 × 中小企業」經濟結構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="臺灣發展型國家與中小企業分工結構圖">
  <defs>
    <marker id="hist-h1-2-u2-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 臺灣模式：發展型國家與中小企業網絡</text>
  <rect x="24" y="46" width="432" height="52" rx="8" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="240" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#3730a3">頂層引導：技術官僚與研發機構（尹仲容・李國鼎・孫運璿・工研院）</text>
  <text x="240" y="86" text-anchor="middle" font-size="10" fill="#312e81">租稅獎勵・加工出口區・技術移轉（RCA 計畫）・新竹科學園區</text>
  <rect x="24" y="124" width="204" height="72" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">上游：公營與大型基礎產業</text>
  <text x="34" y="166" font-size="10" fill="#78350f">• 臺電・中油・中鋼・公營銀行</text>
  <text x="34" y="184" font-size="10" fill="#78350f">• 穩定供應能源、石化與鋼材</text>
  <rect x="252" y="124" width="204" height="72" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="354" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">下游：靈活中小企業外銷網</text>
  <text x="262" y="166" font-size="10" fill="#14532d">• 家族協力廠・客廳即工廠</text>
  <text x="262" y="184" font-size="10" fill="#14532d">• 接單彈性高、遍布全球市場</text>
  <g class="svg-anno">
    <line x1="126" y1="98" x2="126" y2="121" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m5)"/>
    <line x1="354" y1="98" x2="354" y2="121" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m5)"/>
    <text x="240" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">對比南韓財閥模式：臺灣中小企業多、所得分配相對均勻且抗震性強</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 1990 年代修憲工程、寧靜革命與憲政轉軌",
                  content:
                    "1990 年野百合學運提出「解散國民大會、廢除臨時條款、召開國是會議、政經改革時間表」四大訴求後，李登輝政府透過 1991 至 2000 年間六次（加上 2005 年第七次）修訂《中華民國憲法增修條文》，以體制內修憲取代制憲，完成和平轉型（被譽為「寧靜革命」）。關鍵變革包含：(1) 1991 廢除臨時條款、確立中央民代定期全面改選；(2) 1994 確立總統由自由地區人民直接選舉；(3) 1997 第四次修憲「凍省」（精簡臺灣省政府）並取消立法院對行政院長的同意權，確立現行「半總統制（雙首長制）」；(4) 2005 年第七次修憲廢除任務型國民大會，並將修憲門檻提高至須經公民複決。",
                  formula: "1990 野百合 → 1991 終止動員戡亂 → 1994 確立總統直選 → 1997 凍省與半總統制 → 2005 廢國大與公投複決",
                  svgCaption: "[超綱延伸] 1991–2005 臺灣七次修憲核心變革圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="1991至2005臺灣修憲關鍵變革圖">
  <defs>
    <marker id="hist-h1-2-u2-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 1991–2005 憲政轉軌與關鍵修憲</text>
  <rect x="20" y="48" width="102" height="122" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="71" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1991 一次修憲</text>
  <text x="28" y="90" font-size="10" fill="#1e40af">• 廢臨時條款</text>
  <text x="28" y="108" font-size="10" fill="#1e40af">• 國會全面改選</text>
  <text x="28" y="126" font-size="10" fill="#1e40af">• 區分自由與</text>
  <text x="28" y="142" font-size="10" fill="#1e40af">  大陸地區</text>
  <rect x="132" y="48" width="102" height="122" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="183" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">1994 三次修憲</text>
  <text x="140" y="90" font-size="10" fill="#14532d">• 確立總統直選</text>
  <text x="140" y="108" font-size="10" fill="#14532d">• 原住民正名</text>
  <text x="140" y="126" font-size="10" fill="#14532d">  取代山胞入憲</text>
  <text x="140" y="142" font-size="10" fill="#14532d">• 1996 首次直選</text>
  <rect x="244" y="48" width="102" height="122" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="295" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">1997 四次修憲</text>
  <text x="252" y="90" font-size="10" fill="#78350f">• 精簡臺灣省府</text>
  <text x="252" y="108" font-size="10" fill="#78350f">• 總統直任閣揆</text>
  <text x="252" y="126" font-size="10" fill="#78350f">• 確立半總統制</text>
  <text x="252" y="142" font-size="10" fill="#78350f">• 增倒閣與解散</text>
  <rect x="356" y="48" width="104" height="122" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="408" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">2005 七次修憲</text>
  <text x="364" y="90" font-size="10" fill="#4c1d95">• 廢國民大會</text>
  <text x="364" y="108" font-size="10" fill="#4c1d95">• 立委減半並採</text>
  <text x="364" y="126" font-size="10" fill="#4c1d95">  單一選區兩票</text>
  <text x="364" y="142" font-size="10" fill="#4c1d95">• 修憲公民複決</text>
  <g class="svg-anno">
    <line x1="122" y1="108" x2="130" y2="108" stroke="#0284c7" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m6)"/>
    <line x1="234" y1="108" x2="242" y2="108" stroke="#0284c7" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m6)"/>
    <line x1="346" y1="108" x2="354" y2="108" stroke="#0284c7" stroke-width="1.5" marker-end="url(#hist-h1-2-u2-m6)"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">以修憲漸進取代制憲，避免劇烈流血衝突，完成憲政民主化</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "臺灣經濟奇蹟的「中小企業網絡」與南韓財閥模式有何不同？1997 年第四次修憲對臺灣中央政府體制帶來哪兩項重大改變？"
            }
          },
          confusions: [
            {
              title: "1950 年代「進口替代」與 1960 年代「出口擴張」比較",
              compareTable: {
                headers: ["對照項目", "進口替代（1950 年代）", "出口擴張（1960 年代）"],
                rows: [
                  ["核心目標", "減少進口消費品，節省稀缺外匯", "突破內需市場飽和，賺取大量外匯"],
                  ["政策工具", "高關稅、進口管制、複式匯率保護國內產業", "單一匯率、外銷退稅、《獎勵投資條例》、高雄加工出口區"],
                  ["代表產業", "紡織、麵粉、水泥、基本塑膠製品", "成衣、鞋類、雨傘、家電組裝與代工輕工業"]
                ]
              },
              trapAlert: "常見誤區：將「高雄加工出口區」（1966）誤歸為 1950 年代進口替代政策。加工出口區主打免關稅進口原料、加工後全數外銷，是 1960 年代「出口擴張」的最經典指標。"
            },
            {
              title: "1979 美麗島事件與 1990 野百合學運比較",
              compareTable: {
                headers: ["對照項目", "美麗島事件（1979）", "野百合學運（1990）"],
                rows: [
                  ["發生背景", "臺美斷交、黨外運動匯流但仍在戒嚴時期", "已解嚴（1987），但萬年國代仍企圖擴權自肥"],
                  ["主要參與者", "黨外雜誌核心人士與高雄抗議群眾", "數千名大學生靜坐中正紀念堂廣場"],
                  ["歷史影響", "軍法大審喚醒民主意識、催生辯護律師世代參政", "直接促成國是會議、1991 廢臨時條款與國會全面改選"]
                ]
              },
              trapAlert: "常見誤區：以為美麗島事件直接促成 1987 年解嚴。美麗島事件發生於 1979 年，當時反而引發一波政治逮捕寒冬，但它播下的民主種子與 1986 年民進黨成立、國際壓力共同促成 1987 年解嚴。"
            }
          ],
          questions: [
            {
              id: "hist-h1-2-u2-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "1966 年臺灣在高雄設立全球第一座「加工出口區」，允許外資免稅進口原料，在區內加工後全數外銷。這項政策標誌著臺灣經濟進入哪一個發展階段？",
              options: [
                { label: "A", text: "進口替代時期" },
                { label: "B", text: "十大建設時期" },
                { label: "C", text: "出口擴張時期" },
                { label: "D", text: "農業培養工業初期" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "辨識時間點與關鍵詞：1966 年、高雄加工出口區、全數外銷。",
                  "對應經濟分期：1960 年代臺灣由內需飽和的進口替代轉向以加工外銷為主的「出口擴張時期」。"
                ],
                conceptBasis: "1960 年代臺灣出口擴張與高雄加工出口區。",
                optionAnalysis: {
                  A: "錯誤：進口替代為 1950 年代以高關稅保護國內民生工業的階段。",
                  B: "錯誤：十大建設推動於 1970 年代，旨在因應石油危機與基建瓶頸。",
                  C: "正確：高雄加工出口區是 1960 年代出口擴張政策最具代表性的創舉。",
                  D: "錯誤：該階段主要指 1950 年代透過土改與肥料換穀累積初期資本。"
                }
              }
            },
            {
              id: "hist-h1-2-u2-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "1973 年第一次世界石油危機引發全球經濟衰退，時任行政院長蔣經國毅然推動「十大建設」，包含中山高速公路、鐵路電氣化、中鋼與石化工業等。此舉在當時最核心的經濟考量為何？",
              options: [
                { label: "A", text: "擴大公共投資以刺激景氣，並解決交通瓶頸與重工業上游原料不足問題" },
                { label: "B", text: "全面放棄工業發展，將臺灣轉型為純農業觀光島" },
                { label: "C", text: "籌建核能武器與航空母艦艦隊" },
                { label: "D", text: "取代新竹科學園區成為臺灣唯一高科技聚落" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "連結 1973 石油危機背景：出口受阻，經濟急需內需動能。",
                  "同時 1960 年代出口起飛後港口公路嚴重壅塞、鋼鐵石化仰賴進口，故藉十大建設一次補強基建與重化工業。"
                ],
                conceptBasis: "1970 年代十大建設的經濟背景與雙重目標。",
                optionAnalysis: {
                  A: "正確：透過大型公共投資抗衰退，並打通交通瓶頸與建立鋼鐵石化等重化工業基礎。",
                  B: "錯誤：十大建設大力推進重工業與交通建設，並非轉回純農業島。",
                  C: "錯誤：十大建設中的核一廠為民生發電設施，不含核武或航母。",
                  D: "錯誤：新竹科學園區成立於 1980 年，晚於 1970 年代十大建設。"
                }
              }
            },
            {
              id: "hist-h1-2-u2-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1979 年 12 月 10 日高雄爆發「美麗島事件」，當局逮捕大批黨外領袖並以叛亂罪進行軍法大審。出乎威權政府意料的是，公開審判反而對臺灣民主化產生何種關鍵轉折？",
              options: [
                { label: "A", text: "立法院隨即通過解除戒嚴並於隔年舉辦總統直選" },
                { label: "B", text: "黨外運動從此徹底瓦解，二十年間再無反對勢力參選" },
                { label: "C", text: "美國立刻恢復與中華民國的正式邦交關係" },
                { label: "D", text: "審判過程透過媒體報導喚醒民眾民主意識，辯護律師與受難者家屬接棒參政，壯大反對運動能量" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "檢視美麗島軍法大審的歷史反作用力：在國際人權壓力下當局公開審判。",
                  "結果受難者陳述理念與辯護律師團（陳水扁、謝長廷、蘇貞昌、張俊雄等）的高人氣，反而促成 1980 年代黨外勢力重整與民進黨成立。"
                ],
                conceptBasis: "1979 年美麗島事件對臺灣民主化的深遠影響。",
                optionAnalysis: {
                  A: "錯誤：解嚴是在 1987 年、總統直選在 1996 年，並非美麗島事件隔年。",
                  B: "錯誤：受難者家屬與辯護律師旋即投入 1980 年代選舉並屢獲高票，並未瓦解。",
                  C: "錯誤：臺美於 1979 年初斷交後並未恢復正式邦交。",
                  D: "正確：公開軍法大審反而成為民主啟蒙講臺，促成辯護律師世代崛起並推動後續組黨。"
                }
              }
            },
            {
              id: "hist-h1-2-u2-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1970 年代臺灣接連遭遇退出聯合國、臺日斷交與臺美斷交等重大外交打擊，但在同一時期臺灣文化界卻掀起「鄉土文學論戰」與「校園民歌運動」。這兩股文化浪潮的共同核心精神為何？",
              options: [
                { label: "A", text: "全面擁抱好萊塢與西洋搖滾樂，主張徹底西化" },
                { label: "B", text: "反思過度西化與脫離現實的風氣，轉而凝視臺灣本土土地、底層人民與自身文化主體性" },
                { label: "C", text: "要求全面恢復日治時期日語文學與演歌傳統" },
                { label: "D", text: "配合政府戒嚴政策，主張文學與音樂只能歌頌反攻大陸" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "抓出 1970 年代文化關鍵詞：鄉土文學（描寫臺灣農民、工人現實）、校園民歌（「唱自己的歌」）。",
                  "連結時代背景：外交孤立迫使臺灣社會重新審視「我們站在哪裡」，催生關懷本土的文化自覺。"
                ],
                conceptBasis: "1970 年代外交挫敗與臺灣本土文化覺醒。",
                optionAnalysis: {
                  A: "錯誤：校園民歌正是針對當時過度崇尚西洋熱門音樂而提出「唱自己的歌」。",
                  B: "正確：兩者皆擺脫脫離土地的西化模仿，轉而書寫與歌唱臺灣在地生活與社會現實。",
                  C: "錯誤：兩股運動皆以華語與臺語等在地現代經驗為核心，非恢復日語傳統。",
                  D: "錯誤：鄉土文學甚至曾遭保守文壇扣上「工農兵文學」紅帽，並非配合官方宣傳。"
                }
              }
            },
            {
              id: "hist-h1-2-u2-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1986 年彰化鹿港居民群起反對美國杜邦公司在彰濱工業區興建二氧化鈦廠，高喊「我愛鹿港，不要杜邦」，最終迫使杜邦宣布撤資。這場運動在臺灣當代社會史上具有何種指標意義？",
              options: [
                { label: "A", text: "成為臺灣首次由地方公民發起並成功阻擋大型跨國高汙染設廠的環保運動里程碑" },
                { label: "B", text: "導致美國宣布廢除《臺灣關係法》並中斷對臺軍售" },
                { label: "C", text: "促成臺灣全面關閉所有石化與電子工廠" },
                { label: "D", text: "直接引發 1987 年政府宣布重新實施戒嚴" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "定位 1986 年鹿港反杜邦運動：發生於解嚴前夕，突破過去「經濟成長至上、犧牲環境」的發展迷思。",
                  "確認其史學地位：臺灣首次未建先反、由地方居民與知識分子串聯成功的環保社運典範。"
                ],
                conceptBasis: "1980 年代臺灣公民社會與環保運動興起。",
                optionAnalysis: {
                  A: "正確：鹿港反杜邦首次成功阻擋跨國大型汙染投資案，開啟臺灣環境意識與地方公民自覺。",
                  B: "錯誤：《臺灣關係法》並未因單一外資設廠案受阻而廢除。",
                  C: "錯誤：臺灣並未關閉所有石化與電子工廠，而是逐步建立環境影響評估制度。",
                  D: "錯誤：臺灣是在 1987 年「解除」戒嚴，而非重新戒嚴。"
                }
              }
            },
            {
              id: "hist-h1-2-u2-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "關於 1987 至 2000 年間臺灣民主化進程的敘述，下列何者錯誤？",
              options: [
                { label: "A", text: "1987 年 7 月正式解嚴，隨後解除報禁並開放民眾赴中國大陸探親" },
                { label: "B", text: "1990 年野百合學運要求解散國民大會與廢除臨時條款，直接推動憲政改革" },
                { label: "C", text: "1996 年臺灣舉行中華民國史上首次總統公民直接選舉，由李登輝當選" },
                { label: "D", text: "2000 年首次政黨輪替係透過武裝政變完成，隨後重新實施動員戡亂時期臨時條款" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，須找出錯誤敘述。",
                  "2000 年臺灣透過民主選票和平完成首次政黨輪替（陳水扁當選總統），並未發生武裝政變，且臨時條款早於 1991 年廢止。"
                ],
                conceptBasis: "1987–2000 臺灣和平民主化與政黨輪替史實。",
                optionAnalysis: {
                  A: "不選（敘述正確）：1987 年解嚴與開放探親為蔣經國晚年重大轉折。",
                  B: "不選（敘述正確）：野百合學運四大訴求直接加速萬年國會退職與修憲進程。",
                  C: "不選（敘述正確）：1996 年首次民選總統由李登輝與連戰當選。",
                  D: "正確（本敘述錯誤）：2000 年首次政黨輪替是經由自由民主選舉和平完成，從未有武裝政變或恢復臨時條款。"
                }
              }
            },
            {
              id: "hist-h1-2-u2-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 比較戰後臺灣與南韓的經濟起飛模式，學者指出兩國皆屬「發展型國家」，但企業組織結構截然不同。下列哪一項最準確描述臺灣相較於南韓的獨特優勢結構？",
              options: [
                { label: "A", text: "臺灣完全放任自由市場，政府從未設立公營企業或制定產業政策" },
                { label: "B", text: "臺灣集中全國銀行貸款扶植五大超級財閥壟斷從造船到百貨的所有領域" },
                { label: "C", text: "臺灣採「上游公營基礎原料＋下游靈活中小企業外銷網絡」分工，接單彈性高且所得分配相對均勻" },
                { label: "D", text: "臺灣在 1980 年代即放棄製造業，完全依靠輸出天然氣與石油維持高成長" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "對比臺韓發展型國家差異：南韓以國家金融扶植大財閥（三星、現代等）；臺灣則以上游公營（中鋼、中油、臺電）＋工研院研發，結合下游龐大靈活的中小企業。",
                  "這使臺灣具備極高接單彈性，且在起飛期維持較低吉尼係數（貧富差距較小）。"
                ],
                conceptBasis: "[超綱延伸] 東亞發展型國家與臺灣中小企業網絡模式。",
                optionAnalysis: {
                  A: "錯誤：臺灣政府高度主導產業政策（十大建設、竹科、獎勵投資條例），並非完全放任。",
                  B: "錯誤：集中金融扶植超級財閥是「南韓」模式，而非臺灣模式。",
                  C: "正確：上游公營與技術官僚研發結合下游中小企業靈活代工網，是臺灣經濟奇蹟的核心特徵。",
                  D: "錯誤：臺灣缺乏石油與天然氣資源，1980 年代起以半導體與資通訊製造業為成長引擎。"
                }
              }
            },
            {
              id: "hist-h1-2-u2-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 1997 年臺灣進行第四次修憲，除了實施「凍省」（精簡臺灣省政府功能）以消除中央與省府高度重疊的「葉爾欽效應」疑慮外，還對中央政府體制做出哪一項關鍵調整？",
              options: [
                { label: "A", text: "改採美國式純總統制，廢除行政院與行政院長職位" },
                { label: "B", text: "取消立法院對行政院長的同意權，改由總統直接任命閣揆並增設倒閣與解散國會機制，確立半總統制" },
                { label: "C", text: "恢復第一屆國民大會代表終身職並由國大選舉總統" },
                { label: "D", text: "宣布廢除監察院、考試院與司法院，改行三權分立" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "檢視 1997 年第四次修憲兩大核心：一是「凍省」，二是取消立法院對行政院長任命之同意權。",
                  "從此總統可直接任命行政院長，立法院則獲不信任案（倒閣）權、總統獲被動解散立法院權，確立現行「半總統制（雙首長制）」。"
                ],
                conceptBasis: "[超綱延伸] 1997 年第四次修憲與臺灣半總統制成形。",
                optionAnalysis: {
                  A: "錯誤：行政院與行政院長依然保留，並未改採純總統制。",
                  B: "正確：第四次修憲取消立法院閣揆同意權，由總統直接任命，並配套倒閣與解散國會機制，定型為半總統制。",
                  C: "錯誤：萬年國代已於 1991 年底全面退職，總統直選亦已於 1994 年入憲。",
                  D: "錯誤：現行憲法仍維持五權架構，並未廢除監察、考試或司法院。"
                }
              }
            }
          ]
        },

        /* ==================== Unit 6: h1-2-u3 (Ch6) ==================== */
        {
          id: "h1-2-u3",
          gradeId: "h1",
          gradeLabel: "高一",
          semesterId: "h1-2",
          semesterLabel: "一下",
          bookLabel: "必修臺灣史",
          track: "臺灣史",
          code: "Ch6",
          title: "臺灣多元族群、原住民族正名與當代文化",
          subtitle: "原住民族還我土地與正名入憲、客家新住民文化與轉型正義公共記憶",
          examTags: ["原住民族正名", "還我土地", "客家運動", "新住民文化", "多元文化入憲", "轉型正義"],
          summary:
            "解嚴後的臺灣逐步擺脫單一「國語」與同化思維，邁向尊重差異的多元文化社會。本單元探討原住民族透過「還我土地」與「正名運動」於 1994 年寫入憲法並獲國家承認、客家「還我母語」與新住民文化融入，並深入反思當代臺灣如何透過轉型正義與公共歷史記憶面對過往威權與殖民傷痕。",
          lessons: {
            basic: {
              focus: "掌握原住民族正名入憲與還我土地運動、客家還我母語運動，以及當代新住民與多元文化政策。",
              keyPoints: [
                {
                  heading: "原住民族權利運動：還我土地與正名入憲",
                  content:
                    "戰後政府延續同化政策，稱呼原住民族為帶有邊陲色彩的「山胞」，並推行山地平地化與國語運動，導致原住民族語言快速流失、傳統領域遭開發與社會處境邊緣化。1984 年「臺灣原住民族權利促進會」（原權會）成立，揭開原運序幕；1988 年發起三次「還我土地運動」（要求歸還傳統領域與林地）並於 1989 年推倒嘉義吳鳳銅像（破除歧視性神話）。經持續抗爭，1994 年第三次修憲正式將「山胞」改稱「原住民」，1997 年第四次修憲更進一步正名為具集體權利意涵的「原住民族」，並確立多元文化入憲；1996 年成立中央級「原住民族委員會」、2005 年通過《原住民族基本法》，法定認定族群數由日治時期的 9 族逐步正名增至 16 族。",
                  formula: "1984 原權會 → 1988 還我土地 → 1994 正名「原住民」→ 1997 「原住民族」入憲 → 2005《原基法》（今 16 族）",
                  svgCaption: "原住民族權利運動與正名法制化里程碑",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="原住民族正名與法制化里程碑圖">
  <defs>
    <marker id="hist-h1-2-u3-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">臺灣原住民族正名與權利法制化進程</text>
  <line x1="28" y1="126" x2="450" y2="126" stroke="#7c3aed" stroke-width="2" marker-end="url(#hist-h1-2-u3-m1)"/>
  <circle cx="64" cy="126" r="5" fill="#dc2626"/>
  <circle cx="152" cy="126" r="5" fill="#ea580c"/>
  <circle cx="240" cy="126" r="5" fill="#0284c7"/>
  <circle cx="328" cy="126" r="5" fill="#4f46e5"/>
  <circle cx="416" cy="126" r="5" fill="#16a34a"/>
  <text x="64" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">1984</text>
  <text x="64" y="104" text-anchor="middle" font-size="10" fill="#7f1d1d">原權會成立</text>
  <text x="152" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">1988–89</text>
  <text x="152" y="170" text-anchor="middle" font-size="10" fill="#7c2d12">還我土地・拆吳鳳</text>
  <text x="240" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">1994</text>
  <text x="240" y="104" text-anchor="middle" font-size="10" fill="#0c4a6e">修憲正名原住民</text>
  <text x="328" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#3730a3">1996–97</text>
  <text x="328" y="170" text-anchor="middle" font-size="10" fill="#312e81">原民會・原住民族</text>
  <text x="416" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2005–今</text>
  <text x="416" y="104" text-anchor="middle" font-size="10" fill="#14532d">原基法・16 族</text>
  <g class="svg-anno">
    <rect x="34" y="200" width="412" height="38" rx="6" fill="#ede9fe" stroke="#7c3aed"/>
    <text x="240" y="223" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">名稱演變：番（清）→ 蕃／高砂族（日）→ 山胞（戰後）→ 原住民族（今）</text>
  </g>
</svg>`
                },
                {
                  heading: "客家文化復振、新住民融入與多元族群社會",
                  content:
                    "解嚴前政府長期推行獨尊華語的「國語運動」（限制方言廣電節目、校園罰講母語），造成臺語、客語與原住民族語嚴重斷層。1988 年 12 月 28 日客家群體發起「還我母語運動」大遊行，促成後續成立「客家委員會」（2001）、開播客家電視臺與原住民族電視臺，並於 2018 年通過《國家語言發展法》，正式承認臺灣各固有族群語言與臺灣手語皆為國家語言。同時自 1990 年代起，因跨國婚姻與產業移工需求，大量來自東南亞（越南、印尼、泰國、菲律賓等）與中國大陸的「新住民」與移工移入臺灣，不僅豐富了臺灣的飲食、節慶與語言景觀，政府亦於 108 課綱納入新住民語文選修，使臺灣由傳統「四大族群」邁向更具包容性的跨國多元社會。",
                  formula: "1988 客家還我母語 → 2001 客委會 → 2018《國家語言發展法》＋ 1990s 起東南亞／大陸新住民融入",
                  svgCaption: "當代臺灣多元族群與國家語言政策架構圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="當代臺灣多元族群與語言政策圖">
  <defs>
    <marker id="hist-h1-2-u3-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#0f766e"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">從單一國語同化到當代多元族群共存</text>
  <rect x="20" y="48" width="136" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="88" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">客家文化復振</text>
  <text x="28" y="90" font-size="10" fill="#78350f">• 1988 還我母語遊行</text>
  <text x="28" y="109" font-size="10" fill="#78350f">• 2001 設客家委員會</text>
  <text x="28" y="128" font-size="10" fill="#78350f">• 客家電視臺・客基法</text>
  <text x="28" y="147" font-size="10" fill="#78350f">• 扭轉「隱形族群」</text>
  <rect x="172" y="48" width="136" height="122" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="240" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#5b21b6">原住民與本土語言</text>
  <text x="180" y="90" font-size="10" fill="#4c1d95">• 1994/97 正名入憲</text>
  <text x="180" y="109" font-size="10" fill="#4c1d95">• 2005 原民臺開播</text>
  <text x="180" y="128" font-size="10" fill="#4c1d95">• 2018 國家語言法</text>
  <text x="180" y="147" font-size="10" fill="#4c1d95">• 含臺語、族語、手語</text>
  <rect x="324" y="48" width="136" height="122" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="392" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">新住民與移工社群</text>
  <text x="332" y="90" font-size="10" fill="#14532d">• 1990s 起跨國婚移</text>
  <text x="332" y="109" font-size="10" fill="#14532d">• 東南亞與大陸新住民</text>
  <text x="332" y="128" font-size="10" fill="#14532d">• 108 課綱納東南亞語</text>
  <text x="332" y="147" font-size="10" fill="#14532d">• 深化南向文化連結</text>
  <g class="svg-anno">
    <rect x="36" y="194" width="408" height="42" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="240" y="213" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">核心價值轉向：從「同化消弭差異」轉為「法制保障多元文化平權」</text>
    <text x="240" y="229" text-anchor="middle" font-size="10" fill="#0369a1">憲法增修條文第 10 條明定：國家肯定多元文化</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "為何原住民族在 1994 年正名為「原住民」後，還要於 1997 年進一步爭取改稱「原住民族」？2018 年《國家語言發展法》扭轉了過去哪一項語言政策？"
            },
            standard: {
              focus: "分析當代原住民族從「9 族」到「16 族」與平埔族群正名的歷史脈絡，以及影視流行文化與公民參與如何形塑臺灣文化主體性。",
              keyPoints: [
                {
                  heading: "原住民族自我認同深化：從九族到十六族與平埔正名",
                  content:
                    "日治時期人類學者（伊能嘉矩、鳥居龍藏等）將臺灣高山原住民分類為九族（泰雅、賽夏、布農、鄒、排灣、魯凱、卑南、阿美、達悟），戰後政府長期沿用此分類。然而 2000 年以後，許多過去被歸併於他族的社群展開自主考據與正名，陸續獲得行政院承認：包括邵族（2001）、噶瑪蘭族（2002）、太魯閣族（2004）、撒奇萊雅族（2007）、賽德克族（2008）、拉阿魯哇族與卡那卡那富族（2014），至今達 16 族。此外，西拉雅族等平埔族群長期爭取恢復法定原住民身分，2022 年憲法法庭作成「111 年憲判字第 17 號判決」，認定《原住民身分法》未涵蓋平埔族群違憲，要求立法機關限期修法保障平埔原住民族身分權，為臺灣族群史寫下重要新頁。",
                  formula: "日治九族分類 → 2001–2014 陸續正名至 16 族（邵・噶瑪蘭・太魯閣・賽德克等）→ 2022 憲判 17 號肯定平埔原住民身分權",
                  svgCaption: "臺灣法定原住民族群正名演進與憲判里程碑",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="原住民族從九族到十六族與平埔正名圖">
  <defs>
    <marker id="hist-h1-2-u3-m3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">原住民族群分類演變：由外部劃分到自我正名</text>
  <rect x="22" y="48" width="128" height="128" rx="8" fill="#e2e8f0" stroke="#64748b"/>
  <text x="86" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">日治～2000 年</text>
  <text x="86" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">傳統九族分類</text>
  <text x="32" y="108" font-size="10" fill="#334155">• 日治人類學者劃分</text>
  <text x="32" y="126" font-size="10" fill="#334155">• 戰後政府直接沿用</text>
  <text x="32" y="144" font-size="10" fill="#334155">• 忽略內部語言差異</text>
  <rect x="176" y="48" width="128" height="128" rx="8" fill="#dbeafe" stroke="#2563eb"/>
  <text x="240" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">2001–2014 年</text>
  <text x="240" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">正名擴增至 16 族</text>
  <text x="186" y="108" font-size="10" fill="#1e40af">• 邵・噶瑪蘭・太魯閣</text>
  <text x="186" y="126" font-size="10" fill="#1e40af">• 撒奇萊雅・賽德克</text>
  <text x="186" y="144" font-size="10" fill="#1e40af">• 拉阿魯哇・卡那卡那富</text>
  <rect x="330" y="48" width="128" height="128" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="394" y="69" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2022 年以後</text>
  <text x="394" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">平埔族群正名突破</text>
  <text x="340" y="108" font-size="10" fill="#14532d">• 西拉雅族長期訴訟</text>
  <text x="340" y="126" font-size="10" fill="#14532d">• 111年憲判字第17號</text>
  <text x="340" y="144" font-size="10" fill="#14532d">• 認定原民身分法違憲</text>
  <g class="svg-anno">
    <line x1="150" y1="112" x2="173" y2="112" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#hist-h1-2-u3-m3)"/>
    <line x1="304" y1="112" x2="327" y2="112" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#hist-h1-2-u3-m3)"/>
    <text x="240" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">核心精神：族群身分認定由「國家由上而下歸類」轉向「族群自我認同」</text>
  </g>
</svg>`
                },
                {
                  heading: "解嚴後當代臺灣文化、影視新電影與公民價值",
                  content:
                    "解嚴解除思想與創作禁錮後，臺灣當代文化展現強大生命力。電影方面，1980 年代「臺灣新電影」（侯孝賢、楊德昌等）以寫實鏡頭凝視歷史記憶與現代化失落，侯孝賢《悲情城市》（1989）首度正面觸碰二二八禁忌並勇奪威尼斯影展金獅獎；李安則以跨文化敘事登上奧斯卡殿堂。表演藝術如雲門舞集融合東西身體美學與臺灣歷史；流行音樂則成為華語圈創作重鎮，並結合臺語、客語與原住民族語跨界創新。同時，當代臺灣在言論自由、性別平權（2019 年成為亞洲第一個同性婚姻合法化國家）與公民參與（如 2014 年太陽花學運展現網路世代公共動員）上的發展，共同塑造出民主、多元且開放的當代臺灣認同。",
                  formula: "解嚴創作解放 → 臺灣新電影（《悲情城市》）・多語流行樂 ＋ 公民人權（2019 亞洲首個同婚合法）",
                  svgCaption: "解嚴後當代臺灣文化主體性與公民價值演進圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="解嚴後當代臺灣文化與公民價值圖">
  <defs>
    <marker id="hist-h1-2-u3-m4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#db2777"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">解嚴後當代臺灣文化創意與公民人權發展</text>
  <rect x="24" y="48" width="204" height="122" rx="8" fill="#fef3c7" stroke="#d97706"/>
  <text x="126" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">藝文與影視主體性</text>
  <text x="34" y="92" font-size="10" fill="#78350f">• 臺灣新電影：侯孝賢、楊德昌</text>
  <text x="34" y="110" font-size="10" fill="#78350f">• 1989《悲情城市》破二二八禁忌</text>
  <text x="34" y="128" font-size="10" fill="#78350f">• 雲門舞集・多語流行音樂創作</text>
  <text x="34" y="146" font-size="10" fill="#78350f">• 文化部與地方文史社區營造</text>
  <rect x="252" y="48" width="204" height="122" rx="8" fill="#fce7f3" stroke="#db2777"/>
  <text x="354" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#831843">公民人權與社會深化</text>
  <text x="262" y="92" font-size="10" fill="#9d174d">• 媒體開放與言論自由保障</text>
  <text x="262" y="110" font-size="10" fill="#9d174d">• 性別平權：2019 亞洲首個同婚法</text>
  <text x="262" y="128" font-size="10" fill="#9d174d">• 數位世代參與：2014 太陽花學運</text>
  <text x="262" y="146" font-size="10" fill="#9d174d">• 公民認同超越單一血緣族群</text>
  <g class="svg-anno">
    <rect x="44" y="192" width="392" height="44" rx="6" fill="#dcfce7" stroke="#16a34a"/>
    <text x="240" y="211" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">當代共識：以民主、人權與多元文化為核心的「公民民族主義」</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#14532d">不同世代與族群在共同生活經驗中形塑開放的臺灣社會</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "2022 年「111 年憲判字第 17 號」對平埔族群正名有何關鍵意義？侯孝賢《悲情城市》為何被視為解嚴後歷史記憶解禁的指標作品？"
            },
            advanced: {
              focus: "[超綱延伸] 深入探討「轉型正義」的四項核心面向（真相、究責、賠償、紀念）與臺灣實踐歷程，以及原住民族「歷史正義」的跨政權反思。",
              keyPoints: [
                {
                  heading: "[超綱延伸] 轉型正義的國際架構與臺灣實踐",
                  content:
                    "「轉型正義」（Transitional Justice）指民主化後的國家面對過往威權體制大規模侵害人權之作為，所進行的司法與社會修復工程，通常包含四大支柱：(1) 還原歷史真相（開放政治檔案、撰寫調查報告）；(2) 追究加害責任與撤銷不法判決；(3) 賠償與回復受難者名譽；(4) 清除威權象徵、保存不義遺址（如景美與綠島人權園區）以防重演。臺灣自 1995 年制定《二二八事件處理及補償條例》、李登輝總統代表政府道歉並設立二二八和平紀念日，到 1998 年成立戒嚴時期不當叛亂暨匪諜審判案件補償基金會，再到 2017 年通過《促進轉型正義條例》、設立促轉會平反數千件政治受難者刑事有罪判決，逐步從「金錢補償」深化為「真相揭露與制度反思」，但關於威權象徵去留與加害者責任認定，仍是當代社會持續對話的公共議題。",
                  formula: "轉型正義四大支柱＝真相調查（開放檔案）＋ 司法平反（撤銷有罪）＋ 補償復名 ＋ 記憶保存（不義遺址）",
                  svgCaption: "[超綱延伸] 轉型正義四大支柱與臺灣實踐歷程圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="轉型正義四大支柱與臺灣實踐圖">
  <defs>
    <marker id="hist-h1-2-u3-m5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 轉型正義四大支柱與臺灣實踐</text>
  <rect x="20" y="48" width="102" height="122" rx="6" fill="#dbeafe" stroke="#2563eb"/>
  <text x="71" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">① 還原真相</text>
  <text x="28" y="90" font-size="10" fill="#1e40af">• 政治檔案開放</text>
  <text x="28" y="108" font-size="10" fill="#1e40af">• 228 調查報告</text>
  <text x="28" y="126" font-size="10" fill="#1e40af">• 釐清監控與</text>
  <text x="28" y="142" font-size="10" fill="#1e40af">  審判決策鏈</text>
  <rect x="132" y="48" width="102" height="122" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="183" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">② 司法平反</text>
  <text x="140" y="90" font-size="10" fill="#7f1d1d">• 2017 促轉條例</text>
  <text x="140" y="108" font-size="10" fill="#7f1d1d">• 撤銷戒嚴時期</text>
  <text x="140" y="126" font-size="10" fill="#7f1d1d">  不法有罪判決</text>
  <text x="140" y="142" font-size="10" fill="#7f1d1d">• 反思加害結構</text>
  <rect x="244" y="48" width="102" height="122" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="295" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">③ 補償復名</text>
  <text x="252" y="90" font-size="10" fill="#78350f">• 1995 228 條例</text>
  <text x="252" y="108" font-size="10" fill="#78350f">• 1998 補償基金</text>
  <text x="252" y="126" font-size="10" fill="#78350f">• 國家元首道歉</text>
  <text x="252" y="142" font-size="10" fill="#78350f">• 返還不當沒收</text>
  <rect x="356" y="48" width="104" height="122" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="408" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">④ 公共記憶</text>
  <text x="364" y="90" font-size="10" fill="#14532d">• 國家人權博物館</text>
  <text x="364" y="108" font-size="10" fill="#14532d">• 景美・綠島園區</text>
  <text x="364" y="126" font-size="10" fill="#14532d">• 不義遺址標示</text>
  <text x="364" y="142" font-size="10" fill="#14532d">• 人權教育防重演</text>
  <g class="svg-anno">
    <rect x="36" y="194" width="408" height="40" rx="6" fill="#f1f5f9" stroke="#64748b"/>
    <text x="240" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">深化方向：從「有受害者、無加害者」的金錢補償走向真相與民主防禦</text>
    <text x="240" y="228" text-anchor="middle" font-size="10" fill="#475569">公共歷史記憶的反思有助於凝聚人權與法治底線</text>
  </g>
</svg>`
                },
                {
                  heading: "[超綱延伸] 原住民族「歷史正義」與跨四百年殖民結構反思",
                  content:
                    "不同於一般轉型正義主要聚焦於 1945–1992 年戰後威權體制，臺灣原住民族面臨的是橫跨荷西、鄭氏、清領、日治到戰後逾四百年的「殖民與土地剝奪史」。因此 2016 年 8 月 1 日（原住民族日）蔡英文總統代表政府向原住民族正式道歉，並設立「總統府原住民族歷史正義與轉型正義委員會」（原轉會），將檢視範圍拉長至四百年來的族群土地流失、語言消滅、蘭嶼核廢料存放與傳統領域諮商同意權等議題。此舉將臺灣史的反思從「國共內戰與威權」拓展至「移墾殖民與多元族群共存」的長時段視野。",
                  formula: "一般轉型正義（1945–1992 戰後威權）vs 原住民族歷史正義（跨四百年荷清日戰後殖民結構）",
                  svgCaption: "[超綱延伸] 戰後轉型正義與原住民族歷史正義範圍對照圖",
                  svgDiagram: `<svg viewBox="0 0 480 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="轉型正義與原住民族歷史正義時間軸對照圖">
  <defs>
    <marker id="hist-h1-2-u3-m6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 8 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="472" height="252" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="240" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#0f172a">[超綱延伸] 轉型正義 vs 原住民族歷史正義時間尺度</text>
  <rect x="24" y="54" width="432" height="62" rx="8" fill="#ede9fe" stroke="#7c3aed"/>
  <text x="36" y="75" font-size="12" font-weight="700" fill="#5b21b6">原住民族歷史正義（跨 400 年外來政權與殖民結構）</text>
  <text x="36" y="96" font-size="10" fill="#4c1d95">1624 荷西 → 鄭氏 → 清領劃界奪地 → 日治理蕃移住 → 戰後同化與土地爭議</text>
  <rect x="268" y="136" width="188" height="62" rx="8" fill="#fee2e2" stroke="#dc2626"/>
  <text x="362" y="157" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">戰後威權轉型正義</text>
  <text x="362" y="176" text-anchor="middle" font-size="10" fill="#7f1d1d">1945–1992（228 與戒嚴時期）</text>
  <rect x="24" y="136" width="228" height="62" rx="8" fill="#dcfce7" stroke="#16a34a"/>
  <text x="138" y="157" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">2016/8/1 總統代表國家道歉</text>
  <text x="138" y="176" text-anchor="middle" font-size="10" fill="#14532d">設原轉會：土地・語言・傳統領域</text>
  <g class="svg-anno">
    <line x1="240" y1="116" x2="240" y2="133" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#hist-h1-2-u3-m6)"/>
    <text x="240" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">雙重和解：唯有同時正視威權迫害與原漢殖民史，社會正義方能完整</text>
  </g>
</svg>`
                }
              ],
              quickCheck: "轉型正義的四大核心面向為何？為何原住民族的「歷史正義」不能僅限於處理 1945 年後的戰後威權時期？"
            }
          },
          confusions: [
            {
              title: "原住民族正名三階段用語差異辨析",
              compareTable: {
                headers: ["時期／里程碑", "官方稱呼", "背後的政治與人權意涵"],
                rows: [
                  ["戰後～1994 前", "山胞（山地同胞／平地山胞）", "以漢人中心與同化視角出發，隱含邊陲化與階序色彩"],
                  ["1994 第三次修憲", "原住民", "承認其為臺灣最早的原有居民，具個人身分正名意義"],
                  ["1997 第四次修憲", "原住民族", "加上「族」字，確立其作為民族集體之自治權、土地權與文化權"]
                ]
              },
              trapAlert: "常見誤區：忽略「原住民」與「原住民族」一字之差。在國際人權法（如聯合國《原住民族權利宣言》）中，加上「族」（Peoples）才象徵擁有集體自決權與傳統領域權，而非僅是個別公民。"
            },
            {
              title: "戰後「轉型正義」與原住民族「歷史正義」比較",
              compareTable: {
                headers: ["對照項目", "戰後威權轉型正義", "原住民族歷史正義"],
                rows: [
                  ["核心時間範圍", "1945 年 8 月 15 日至 1992 年 11 月 6 日（戰後威權時期）", "橫跨 1624 年荷西時期至今逾四百年外來政權統治史"],
                  ["主要處理對象", "二二八事件、白色恐怖軍法審判、黨國不當黨產與威權象徵", "歷代土地剝奪、強制移住、同化政策、語言流失與傳統領域權"],
                  ["代表機制", "《促轉條例》、國家人權博物館、撤銷不法有罪判決", "2016 總統代表政府道歉、原轉會、《原住民族基本法》"]
                ]
              },
              trapAlert: "常見誤區：以為轉型正義只等於「拆除銅像」或「發放賠償金」。國際轉型正義包含真相調查、司法平反、賠償復名與公共人權教育四大支柱，缺一不可。"
            }
          ],
          questions: [
            {
              id: "hist-h1-2-u3-q1",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "1988 年 12 月 28 日，上萬名民眾走上臺北街頭高舉「還我客話」標語，抗議當時廣電法限制方言節目與校園禁止講母語。這場「還我母語運動」主要是由哪一族群發起，並直接促成後續相關中央部會的設立？",
              options: [
                { label: "A", text: "新住民社群" },
                { label: "B", text: "客家族群" },
                { label: "C", text: "外省榮民社群" },
                { label: "D", text: "旅外僑胞社群" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "辨識時間與標語：1988 年 12 月 28 日、「還我母語運動」、「還我客話」。",
                  "對應歷史成果：客家族群發起該運動，促成 2001 年客家委員會成立與客家電視臺開播。"
                ],
                conceptBasis: "1988 年客家「還我母語運動」與多元語言政策。",
                optionAnalysis: {
                  A: "錯誤：東南亞與大陸新住民大規模移入是在 1990 年代之後。",
                  B: "正確：1988 年客家族群發起還我母語運動，打破「隱形族群」處境並促成客委會成立。",
                  C: "錯誤：該運動旨在反抗獨尊國語的方言壓制，由客家族群主導。",
                  D: "錯誤：該運動為臺灣本土族群語言平權運動，非旅外僑胞發起。"
                }
              }
            },
            {
              id: "hist-h1-2-u3-q2",
              difficulty: "basic",
              isExtended: false,
              sourceTag: "原創基礎",
              stem: "臺灣法定原住民族名稱從清代的「番」、日治後期的「高砂族」、戰後初期的「山胞」，演變至今日憲法上的「原住民族」。請問我國在哪一年修憲時首度將「山胞」正名為「原住民」？",
              options: [
                { label: "A", text: "1947 年" },
                { label: "B", text: "1979 年" },
                { label: "C", text: "1987 年" },
                { label: "D", text: "1994 年" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "回顧原住民族正名運動時間線：1984 原權會成立 → 1994 年 8 月 1 日第三次修憲正式將「山胞」改稱「原住民」（8 月 1 日亦定為原住民族日）。",
                  "1997 年第四次修憲再進一步改稱「原住民族」。"
                ],
                conceptBasis: "1994 年原住民正名入憲里程碑。",
                optionAnalysis: {
                  A: "錯誤：1947 年憲法施行時仍未採用「原住民」稱謂。",
                  B: "錯誤：1979 年仍在戒嚴時期，官方仍稱「山胞」。",
                  C: "錯誤：1987 年為解嚴年，尚未完成正名修憲。",
                  D: "正確：1994 年第三次修憲正式以「原住民」取代「山胞」，為原運重大里程碑。"
                }
              }
            },
            {
              id: "hist-h1-2-u3-q3",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "1994 年修憲已將「山胞」正名為「原住民」，但原住民族運動者仍於 1997 年第四次修憲時強力爭取加上一個字，改稱為「原住民族」。這「一字之差」背後最核心的法政意涵為何？",
              options: [
                { label: "A", text: "從強調「個人身分」提升為承認其作為「民族集體」的自決權、自治權與傳統領域權" },
                { label: "B", text: "為了讓原住民族不必繳納任何所得稅與營業稅" },
                { label: "C", text: "為了將所有原住民族強制合併為單一族群" },
                { label: "D", text: "配合日本政府要求恢復高砂族舊稱" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "區分「原住民」（Indigenous people，個人集合）與「原住民族」（Indigenous peoples，具備主體性的民族集體）。",
                  "連結國際人權規範：唯有確認「民族」集體地位，方能主張集體文化權、自然資源權與自治權。"
                ],
                conceptBasis: "1997 年修憲正名「原住民族」的集體人權意涵。",
                optionAnalysis: {
                  A: "正確：加上「族」字象徵國家承認原住民族的集體民族主體與傳統領域、自治等集體權利。",
                  B: "錯誤：正名入憲與免除一般國民納稅義務無關。",
                  C: "錯誤：相反地，正名後法定族群由 9 族陸續尊重差異正名為 16 族。",
                  D: "錯誤：正名運動旨在去殖民化，絕非恢復日治「高砂族」稱謂。"
                }
              }
            },
            {
              id: "hist-h1-2-u3-q4",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "2018 年立法院三讀通過《國家語言發展法》，明定臺灣各固有族群使用之自然語言及臺灣手語皆為「國家語言」，並保障其於教育與公共傳播的平等使用權。此法制變革最直接扭轉了戰後哪一項政策的長期後果？",
              options: [
                { label: "A", text: "三七五減租政策" },
                { label: "B", text: "十大建設政策" },
                { label: "C", text: "獨尊單一華語並壓抑母語的「國語運動」" },
                { label: "D", text: "開放大陸探親政策" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "檢視戰後語言政策變遷：1950–1980 年代政府推行強制「國語運動」，校園禁說方言、限制方言廣播電視。",
                  "《國家語言發展法》以法律明文平權，修復過去單一語言同化所造成的母語斷層。"
                ],
                conceptBasis: "從戰後「國語運動」到 2018 年《國家語言發展法》的語言政策轉向。",
                optionAnalysis: {
                  A: "錯誤：三七五減租為農業土地租佃改革，與語言政策無關。",
                  B: "錯誤：十大建設為交通與重工業建設。",
                  C: "正確：《國家語言發展法》正式終結單一語言優越論，平反過去國語運動對各族群母語的壓抑。",
                  D: "錯誤：1987 年開放探親為兩岸人員交流政策，與母語平權立法無直接因果。"
                }
              }
            },
            {
              id: "hist-h1-2-u3-q5",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "2022 年憲法法庭作成「111 年憲判字第 17 號判決」，針對西拉雅族多年來的身分訴訟做出歷史性宣判。該判決最主要的憲法意義為何？",
              options: [
                { label: "A", text: "裁定原住民族委員會應立即併入內政部" },
                { label: "B", text: "裁定臺灣法定原住民族應永遠凍結在九族不得增加" },
                { label: "C", text: "認定《原住民身分法》未涵蓋平埔族群違反憲法平等原則，要求立法機關限期修法保障其原住民身分權" },
                { label: "D", text: "宣布廢除 108 課綱中的本土語文選修課程" }
              ],
              answer: "C",
              explanation: {
                steps: [
                  "鎖定 2022 年「111 年憲判字第 17 號」主旨：西拉雅族爭取納入法定原住民身分。",
                  "憲法法庭肯定西拉雅等平埔族群亦屬憲法保障之原住民族，宣告現行法令漏未規範違憲並限期修法。"
                ],
                conceptBasis: "2022 年憲法法庭第 17 號判決與平埔族群正名運動。",
                optionAnalysis: {
                  A: "錯誤：該判決並未要求裁撤或合併原民會。",
                  B: "錯誤：臺灣早在 2001–2014 年間已增至 16 族，判決更進一步擴大保障平埔族群。",
                  C: "正確：該憲判認定現行法排除平埔族群違憲，成為平埔族群恢復法定原住民身分的重大里程碑。",
                  D: "錯誤：憲法判決與廢除課綱本土語文無關。"
                }
              }
            },
            {
              id: "hist-h1-2-u3-q6",
              difficulty: "standard",
              isExtended: false,
              sourceTag: "學測素養模擬",
              stem: "關於解嚴後當代臺灣多元族群與社會文化變遷的敘述，下列何者錯誤？",
              options: [
                { label: "A", text: "1989 年侯孝賢執導的《悲情城市》首度正面觸碰二二八事件禁忌並榮獲威尼斯影展金獅獎" },
                { label: "B", text: "1990 年代起大量東南亞與中國大陸新住民移入臺灣，108 課綱亦將新住民語文納入選修" },
                { label: "C", text: "2019 年臺灣通過同性婚姻專法，成為亞洲第一個同性婚姻合法化的國家" },
                { label: "D", text: "由於同化政策成效顯著，臺灣法定原住民族數目自 2000 年以來由十六族縮減為九族" }
              ],
              answer: "D",
              explanation: {
                steps: [
                  "本題為反向題，須選出錯誤敘述。",
                  "2000 年以來臺灣法定原住民族是由傳統「九族」陸續正名「增加」為「十六族」，而非縮減。"
                ],
                conceptBasis: "解嚴後當代臺灣多元文化與原住民族正名史實。",
                optionAnalysis: {
                  A: "不選（敘述正確）：《悲情城市》為臺灣新電影代表作，開啟解嚴後歷史記憶書寫。",
                  B: "不選（敘述正確）：新住民成為臺灣重要組成，108 課綱正式納入東南亞七國新住民語文。",
                  C: "不選（敘述正確）：2019 年《司法院釋字第七四八號解釋施行法》使臺灣成為亞洲首個同婚合法國。",
                  D: "正確（本敘述錯誤）：法定原住民族是因自主正名意識高漲，由 9 族「擴增」至 16 族，與選項敘述完全相反。"
                }
              }
            },
            {
              id: "hist-h1-2-u3-q7",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 臺灣自 1995 年起針對二二八事件與白色恐怖進行賠償，但學者指出過去二十多年長期存在「只有受害者、沒有加害者」的侷限。2017 年通過《促進轉型正義條例》後，為補足此缺口最強調哪些面向？",
              options: [
                { label: "A", text: "全面開放政治檔案還原決策真相、依法撤銷威權時期不法有罪判決，並保存不義遺址作為公共人權教育" },
                { label: "B", text: "永久封存所有戒嚴時期情治檔案以維護社會和諧" },
                { label: "C", text: "僅提高金錢補償標準，但維持受難者原有的叛亂罪刑事紀錄" },
                { label: "D", text: "要求所有受難者家屬簽署切結書不再追究歷史真相" }
              ],
              answer: "A",
              explanation: {
                steps: [
                  "剖析臺灣轉型正義從 1990 年代「補償為主」到 2017 年後「真相與平反並重」的深化。",
                  "《促轉條例》核心任務包含開放政治檔案、撤銷不法判決（回復名譽而非僅給補償金）、清除威權象徵與保存不義遺址。"
                ],
                conceptBasis: "[超綱延伸] 轉型正義四大支柱與 2017《促轉條例》的制度深化。",
                optionAnalysis: {
                  A: "正確：透過檔案開放、撤銷刑事有罪判決與保存不義遺址，將轉型正義從金錢補償提升至真相與制度反思。",
                  B: "錯誤：轉型正義強調「開放檔案、還原真相」，而非永久封存。",
                  C: "錯誤：促轉會依法直接公告撤銷數千件戒嚴時期不法有罪判決，正式平反名譽。",
                  D: "錯誤：切結書封口與轉型正義追求真相和解的精神背道而馳。"
                }
              }
            },
            {
              id: "hist-h1-2-u3-q8",
              difficulty: "advanced",
              isExtended: true,
              sourceTag: "分科進階 [超綱延伸]",
              stem: "[超綱延伸] 2016 年 8 月 1 日蔡英文總統代表政府向原住民族道歉，並設立「總統府原住民族歷史正義與轉型正義委員會」（原轉會）。為何原住民族的「歷史正義」無法直接套用處理二二八與白色恐怖的「戰後威權轉型正義」框架？",
              options: [
                { label: "A", text: "原住民族在戒嚴時期從未遭受任何國家暴力或土地限制" },
                { label: "B", text: "原住民族面臨的不義橫跨荷西、鄭氏、清領、日治至戰後逾四百年的移墾殖民與土地剝奪史，遠超出 1945–1992 年威權時段" },
                { label: "C", text: "原住民族已在 1953 年耕者有其田政策中取回全臺所有山林傳統領域" },
                { label: "D", text: "國際法明文禁止民主國家處理超過五十年的族群歷史爭議" }
              ],
              answer: "B",
              explanation: {
                steps: [
                  "比較兩者的時間尺度與結構差異：戰後轉型正義聚焦 1945–1992 年威權統治；原住民族歷史正義則須面對逾四百年不同外來政權層層疊加的殖民與土地剝奪。",
                  "因此需另設原轉會，從長時段移墾殖民史角度處理土地、語言與傳統領域和解。"
                ],
                conceptBasis: "[超綱延伸] 原住民族「歷史正義」與戰後「轉型正義」的結構差異。",
                optionAnalysis: {
                  A: "錯誤：原住民族在戰後亦遭受白色恐怖（如湯守仁、高一生案）與山地管制，但創傷更早始於十七世紀。",
                  B: "正確：原住民族的土地流失與文化同化歷經荷、鄭、清、日及戰後逾四百年，須以更宏觀的歷史正義架構處理。",
                  C: "錯誤：耕者有其田針對西部農地，並未將山林傳統領域歸還原住民族。",
                  D: "錯誤：國際上如加拿大、紐西蘭與澳洲均積極處理跨越數百年的原住民族歷史正義與和解。"
                }
              }
            }
          ]
        }
      ]
    }
  ]
};
